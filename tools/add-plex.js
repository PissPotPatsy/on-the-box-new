// Adds the Plex row (free films, TV and live channels) in both languages, after Famelack.
// Run once: every step throws if its anchor is missing or already changed.
const fs = require('fs');
const p = 'site/public/index.html';
let s = fs.readFileSync(p, 'utf8');

if (s.includes("'plex'")) throw new Error('plex already added');

const EN_ROW = `  ["Plex (free films, TV and live channels)", "plex.tv · free films, TV series and 600+ live channels, with adverts: films from the 1970s to today, plus channels for news, sport, kids and reality shows · free, but it asks for a free Plex account · on the web at watch.plex.tv, phones, tablets, smart TVs, Fire TV, Roku, Apple TV, Chromecast, PlayStation, Xbox and computers · not a broadcast channel, so it has no Freeview or Sky number", 'plex'],`;
const ES_ROW = `  "plex.tv · películas, series y más de 600 canales en directo gratis, con anuncios: películas de los años 70 a hoy, además de canales de noticias, deportes, niños y realities · es gratis, pero pide una cuenta gratuita de Plex · en la web watch.plex.tv, móviles, tabletas, teles inteligentes, Fire TV, Roku, Apple TV, Chromecast, PlayStation, Xbox y ordenadores · no es un canal de emisión, así que no tiene número en Freeview ni en Sky",`;

function insertAfterLine(src, needle, line, label) {
  const lines = src.split('\n');
  const hits = lines.map((l, i) => (l.includes(needle) ? i : -1)).filter(i => i >= 0);
  if (hits.length !== 1) throw new Error(`${label}: expected 1 anchor line, found ${hits.length}`);
  lines.splice(hits[0] + 1, 0, line);
  return lines.join('\n');
}

// 1. English row, straight after Famelack
s = insertAfterLine(s, '["Famelack (was TV Garden)"', EN_ROW, 'EN row');
// 2. Spanish row, straight after Famelack in CH_ES
s = insertAfterLine(s, '"famelack.com · la web de TV en directo', ES_ROW, 'ES row');

// 3. watch link: the free films and live TV on the web, plus the Android app
const watchOld = "  famelack: ['https://famelack.com/', 'https://play.google.com/store/apps/details?id=com.famelack.app'],\n";
if (s.split(watchOld).length !== 2) throw new Error('WATCH anchor missing');
s = s.replace(watchOld, watchOld + "  plex:    ['https://watch.plex.tv/', 'https://play.google.com/store/apps/details?id=com.plexapp.android'],\n");

// 4. Android button wording
const anOld = "const APP_NAMES = {stvp: 'Samsung TV Plus', mutv: 'MUTV', lfctv: 'LFCTV', classix: 'Classix', famelack: 'Famelack'};";
if (s.split(anOld).length !== 2) throw new Error('APP_NAMES anchor missing');
s = s.replace(anOld, "const APP_NAMES = {stvp: 'Samsung TV Plus', mutv: 'MUTV', lfctv: 'LFCTV', classix: 'Classix', famelack: 'Famelack', plex: 'Plex'};");

// 5. shift CH_NAME_ES keys at or above the new row by one
const start = s.indexOf('const CH_NAME_ES = {');
const end = s.indexOf('};', start);
if (start < 0 || end < 0) throw new Error('CH_NAME_ES block not found');
const block = s.slice(start, end);
let shifted = 0;
let newBlock = block.replace(/^(\s*)(\d+)(: )/gm, (m, gap, num, sep) => {
  const n = Number(num);
  if (n < 84) return m;
  shifted++;
  return `${gap}${n + 1}${sep}`;
});
if (shifted !== 12) throw new Error(`expected 12 keys to shift, shifted ${shifted}`);
newBlock = newBlock.replace(/( \d+: "Famelack \(antes TV Garden\)",\n)/, '$1 84: "Plex (películas, series y canales en directo gratis)",\n');
if (!newBlock.includes(' 84: "Plex')) throw new Error('new Spanish name not added');
s = s.slice(0, start) + newBlock + s.slice(end);

fs.writeFileSync(p, s);
console.log('done');
