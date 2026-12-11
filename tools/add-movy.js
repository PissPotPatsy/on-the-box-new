// Adds the Movy (movy.sx) row in both languages, with an unlicensed warning.
// Run once: every step throws if its anchor is missing or already changed.
const fs = require('fs');
const p = 'files/index.html';
let s = fs.readFileSync(p, 'utf8');

if (s.includes("'movy'")) throw new Error('movy already added');

const EN_ROW = `  ["Movy (movy.sx)", "movy.sx · an unlicensed streaming site: films, TV and anime, free and with no account, but the rights holders have not agreed to it and some films are still in the cinema · a website only, so it has no Freeview or Sky number · use it at your own risk", 'movy'],\n`;
const ES_ROW = `  "movy.sx · una web de emisión sin licencia: películas, series y anime gratis y sin cuenta, pero sin el permiso de los titulares de los derechos y con películas que aún están en el cine · solo web, así que no tiene número en Freeview ni en Sky · úsala bajo tu responsabilidad",\n`;

function insertAfterLine(src, needle, line, label) {
  const lines = src.split('\n');
  const hits = lines.map((l, i) => (l.includes(needle) ? i : -1)).filter(i => i >= 0);
  if (hits.length !== 1) throw new Error(`${label}: expected 1 anchor line, found ${hits.length}`);
  lines.splice(hits[0] + 1, 0, line.replace(/\n$/, ''));
  return lines.join('\n');
}

// 1. English row, straight after BCVHS TV
s = insertAfterLine(s, '["BCVHS TV"', EN_ROW, 'EN row');
// 2. Spanish row, same place in CH_ES
s = insertAfterLine(s, '"bcvhs.tv · 56 canales gratis', ES_ROW, 'ES row');

// 3. watch link
const watchOld = "  bcvhs:   ['https://bcvhs.tv/', 'BCVHS TV'],\n";
if (s.split(watchOld).length !== 2) throw new Error('WATCH anchor missing');
s = s.replace(watchOld, watchOld + "  movy:    ['https://movy.sx/', 'Movy'],\n");

// 4. no phone app, so no Play Store search
const naOld = "const NO_ANDROID = new Set(['playlet', 'bcvhs']);";
if (s.split(naOld).length !== 2) throw new Error('NO_ANDROID anchor missing');
s = s.replace(naOld, "const NO_ANDROID = new Set(['playlet', 'bcvhs', 'movy']);");

// 5. shift CH_NAME_ES keys at or above the new row by one
const start = s.indexOf('const CH_NAME_ES = {');
const end = s.indexOf('};', start);
if (start < 0 || end < 0) throw new Error('CH_NAME_ES block not found');
const block = s.slice(start, end);
let shifted = 0;
const newBlock = block.replace(/^(\s*)(\d+)(: )/gm, (m, gap, num, sep) => {
  const n = Number(num);
  if (n < 62) return m;
  shifted++;
  return `${gap}${n + 1}${sep}`;
});
if (shifted !== 10) throw new Error(`expected 10 keys to shift, shifted ${shifted}`);
s = s.slice(0, start) + newBlock + s.slice(end);

// 6. the site-wide note must not claim every link is above board
const noteOld = 'Everything here points at the services themselves: no dodgy streams, no mirror sites.';
const noteNew = 'Everything here points at the services themselves: no dodgy streams, no mirror sites — apart from Movy, which the row marks as unlicensed.';
if (s.split(noteOld).length !== 3) throw new Error('EN note: expected 2 copies');
s = s.split(noteOld).join(noteNew);
const noteEsOld = 'Todo apunta a los propios servicios: sin streams pirata ni webs espejo.';
const noteEsNew = 'Todo apunta a los propios servicios: sin streams pirata ni webs espejo, salvo Movy, que la fila marca como sin licencia.';
if (s.split(noteEsOld).length !== 2) throw new Error('ES note: expected 1 copy');
s = s.split(noteEsOld).join(noteEsNew);

fs.writeFileSync(p, s);
console.log('done');
