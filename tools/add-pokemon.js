// Adds the Pokémon TV row in both languages, after Scholastic TV.
// Run once: every step throws if its anchor is missing or already changed.
const fs = require('fs');
const p = 'files/index.html';
let s = fs.readFileSync(p, 'utf8');

if (s.includes("'pokemon'")) throw new Error('pokemon already added');

const EN_ROW = `  ["Pokémon TV", "Pluto TV · Samsung TV Plus · the free Pokémon channel from WildBrain and The Pokémon Company: 25 seasons of the original Ash and Pikachu series, on a schedule and with adverts · the old Pokémon TV app closed in March 2024, and full episodes now also run on the official Pokémon TV YouTube channel · not a broadcast channel, so it has no Freeview or Sky number", 'pokemon'],\n`;
const ES_ROW = `  "Pluto TV · Samsung TV Plus · el canal gratuito de Pokémon de WildBrain y The Pokémon Company: 25 temporadas de la serie original de Ash y Pikachu, con horario fijo y anuncios · la antigua app Pokémon TV cerró en marzo de 2024 y los episodios completos están ahora también en el canal oficial Pokémon TV de YouTube · no es un canal de emisión, así que no tiene número en Freeview ni en Sky",\n`;

function insertAfterLine(src, needle, line, label) {
  const lines = src.split('\n');
  const hits = lines.map((l, i) => (l.includes(needle) ? i : -1)).filter(i => i >= 0);
  if (hits.length !== 1) throw new Error(`${label}: expected 1 anchor line, found ${hits.length}`);
  lines.splice(hits[0] + 1, 0, line.replace(/\n$/, ''));
  return lines.join('\n');
}

// 1. English row, straight after Scholastic TV
s = insertAfterLine(s, '["Scholastic TV (shows from Scholastic books)"', EN_ROW, 'EN row');
// 2. Spanish row, same place in CH_ES
s = insertAfterLine(s, '"App Scholastic TV en Roku', ES_ROW, 'ES row');

// 3. watch link: the Pluto TV channel, and the Pluto TV app for Android
const watchOld = "  scholastic: ['https://www.scholastic.com/site/ScholasticTV.html', 'Scholastic TV'],\n";
if (s.split(watchOld).length !== 2) throw new Error('WATCH anchor missing');
s = s.replace(watchOld, watchOld +
  "  pokemon: ['https://pluto.tv/uk/live-tv/6675c7868768aa0008d7f1c7', 'Pluto TV'],\n");

// 4. a live channel, so the link says Watch live
const liveOld = "  'itv1','itv2','itv3','itv4','c5','c5star','c5action','c5drama','c5usa']);";
if (s.split(liveOld).length !== 2) throw new Error('LIVE_KEYS anchor missing');
s = s.replace(liveOld, "  'itv1','itv2','itv3','itv4','c5','c5star','c5action','c5drama','c5usa',\n  'pokemon']);");

// 5. shift CH_NAME_ES keys at or above the new row by one
const start = s.indexOf('const CH_NAME_ES = {');
const end = s.indexOf('};', start);
if (start < 0 || end < 0) throw new Error('CH_NAME_ES block not found');
const block = s.slice(start, end);
let shifted = 0;
const newBlock = block.replace(/^(\s*)(\d+)(: )/gm, (m, gap, num, sep) => {
  const n = Number(num);
  if (n < 63) return m;
  shifted++;
  return `${gap}${n + 1}${sep}`;
});
if (shifted !== 12) throw new Error(`expected 12 keys to shift, shifted ${shifted}`);
s = s.slice(0, start) + newBlock + s.slice(end);

fs.writeFileSync(p, s);
console.log('done');
