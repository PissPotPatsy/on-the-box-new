// Adds the paid Crunchyroll row and rewrites the anime note, in both languages.
const fs = require('fs');
const p = 'files/index.html';
let s = fs.readFileSync(p, 'utf8');

if (s.includes("'crunchyroll'")) throw new Error('crunchyroll already added');

const EN_ROW = `  ["Crunchyroll (anime, paid)", "Crunchyroll app · Sky Glass and Sky Stream · phones, tablets and smart TVs · from £5.99/mo, and no free tier since 31 December 2025 · not a broadcast channel, so it has no Freeview or Sky number", 'crunchyroll'],`;
const ES_ROW = `  "App de Crunchyroll · Sky Glass y Sky Stream · móviles, tabletas y teles inteligentes · desde 5,99 £/mes, y sin plan gratis desde el 31 de diciembre de 2025 · no es un canal de emisión, así que no tiene número en Freeview ni en Sky",`;

const EN_NOTE = 'Anime on UK telly: Cartoon Network has no anime block here — Toonami runs on Cartoon Network in the US only, and E4’s Adult Swim block ended in October 2025. What is left is children’s telly and on demand: CBBC (Freeview 201) shows Pokémon Horizons at weekends, and BBC iPlayer has every series plus ten arcs of One Piece. A TV licence covers both. Crunchyroll, the big anime service, has had no free tier since 31 December 2025 and costs from £5.99 a month.';
const ES_NOTE = 'Anime en la tele británica: Cartoon Network no tiene bloque de anime aquí — Toonami va en Cartoon Network solo en EE. UU., y el bloque Adult Swim de E4 terminó en octubre de 2025. Quedan la tele infantil y la carta: CBBC (Freeview 201) emite Pokémon Horizons los fines de semana, y BBC iPlayer tiene todas las series y diez sagas de One Piece. Hace falta licencia de televisión para las dos. Crunchyroll, el gran servicio de anime, no tiene plan gratis desde el 31 de diciembre de 2025 y cuesta desde 5,99 £ al mes.';

function insertAfter(src, needle, line, label) {
  const lines = src.split('\n');
  const hits = lines.map((l, i) => (l.includes(needle) ? i : -1)).filter(i => i >= 0);
  if (hits.length !== 1) throw new Error(`${label}: ${hits.length} anchors`);
  lines.splice(hits[0] + 1, 0, line);
  return lines.join('\n');
}

// 1. the two rows, straight after Movy
s = insertAfter(s, '["Movy (movy.sx)"', EN_ROW, 'EN row');
s = insertAfter(s, '"movy.sx · una web de emisión sin licencia', ES_ROW, 'ES row');

// 2. watch link
const w = "  movy:    ['https://movy.sx/', 'Movy'],\n";
if (s.split(w).length !== 2) throw new Error('WATCH anchor missing');
s = s.replace(w, w + "  crunchyroll: ['https://www.crunchyroll.com/', 'Crunchyroll'],\n");

// 3. shift CH_NAME_ES keys at or above 63 (the new row's index)
const a = s.indexOf('const CH_NAME_ES = {');
const b = s.indexOf('};', a);
let n = 0;
const block = s.slice(a, b).replace(/^(\s*)(\d+)(: )/gm, (m, gap, num, sep) => {
  if (Number(num) < 63) return m;
  n++;
  return `${gap}${Number(num) + 1}${sep}`;
});
if (n !== 10) throw new Error(`expected 10 keys to shift, got ${n}`);
s = s.slice(0, a) + block + s.slice(b);

// 4. the anime note: the page markup and both language copies
const oldMarkup = 'Anime after 10pm: there is no regular late-night anime slot on UK telly right now — it went with E4’s Adult Swim block in October 2025. Free anime is on demand: One Piece and Pokémon Horizons on BBC iPlayer.';
if (s.split(oldMarkup).length !== 2) throw new Error('markup note: not exactly one copy');
s = s.replace(oldMarkup, EN_NOTE);

const oldEn = "lateAnime: 'Anime after 10pm: there is no regular late-night anime slot on UK telly right now \\u2014 it went with E4\\u2019s Adult Swim block in October 2025. Free anime is on demand: One Piece and Pok\\u00e9mon Horizons on BBC iPlayer.',";
if (s.split(oldEn).length !== 2) throw new Error('EN dict note missing');
s = s.replace(oldEn, `lateAnime: '${EN_NOTE}',`);

const oldEs = "lateAnime: 'Anime después de las 10: ahora mismo ningún canal británico tiene un hueco fijo de anime de madrugada; se fue con el bloque Adult Swim de E4 en octubre de 2025. El anime gratis está bajo demanda: One Piece y Pok\\u00e9mon Horizons en BBC iPlayer.',";
if (s.split(oldEs).length !== 2) throw new Error('ES dict note missing');
s = s.replace(oldEs, `lateAnime: '${ES_NOTE}',`);

fs.writeFileSync(p, s);
console.log('done');
