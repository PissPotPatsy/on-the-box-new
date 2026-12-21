// Adds the Pluto TV row (free live channels, films and TV, no account needed) in both languages, after Plex.
// Run once: every step throws if its anchor is missing or already changed.
const fs = require('fs');
const p = 'site/public/index.html';
let s = fs.readFileSync(p, 'utf8');

if (s.includes("'plutotv'")) throw new Error('plutotv already added');

const EN_ROW = `  ["Pluto TV (free live channels, films and TV)", "pluto.tv · 100s of free live channels, plus films and series on demand, with adverts: news, sport, crime, comedy, reality and channels built around single shows · free, and no account is needed to watch (a free account only saves favourites) · owned by Paramount · on the web at pluto.tv, phones, tablets, smart TVs, Fire TV, Roku, Apple TV, Chromecast, PlayStation, Xbox and computers · not a broadcast channel, so it has no Freeview or Sky number", 'plutotv'],`;
const ES_ROW = `  "pluto.tv · cientos de canales en directo gratis, además de películas y series a la carta, con anuncios: noticias, deportes, crímenes, comedia, realities y canales dedicados a una sola serie · es gratis y no hace falta cuenta para verlo (una cuenta gratis solo guarda favoritos) · es de Paramount · en la web pluto.tv, móviles, tabletas, teles inteligentes, Fire TV, Roku, Apple TV, Chromecast, PlayStation, Xbox y ordenadores · no es un canal de emisión, así que no tiene número en Freeview ni en Sky",`;

function insertAfterLine(src, needle, line, label) {
  const lines = src.split('\n');
  const hits = lines.map((l, i) => (l.includes(needle) ? i : -1)).filter(i => i >= 0);
  if (hits.length !== 1) throw new Error(`${label}: expected 1 anchor line, found ${hits.length}`);
  lines.splice(hits[0] + 1, 0, line);
  return lines.join('\n');
}

// 1. English row, straight after Plex
s = insertAfterLine(s, '["Plex (free films, TV and live channels)"', EN_ROW, 'EN row');
// 2. Spanish row, straight after Plex in CH_ES
s = insertAfterLine(s, '"plex.tv · películas, series y más de 600 canales en directo gratis', ES_ROW, 'ES row');

// 3. watch link: the UK site, plus the Android app
const watchOld = "  plex:    ['https://watch.plex.tv/', 'https://play.google.com/store/apps/details?id=com.plexapp.android'],\n";
if (s.split(watchOld).length !== 2) throw new Error('WATCH anchor missing');
s = s.replace(watchOld, watchOld + "  plutotv: ['https://pluto.tv/gb/', 'https://play.google.com/store/apps/details?id=tv.pluto.android'],\n");

// 4. Android button wording
const anOld = "plex: 'Plex'};";
if (s.split(anOld).length !== 2) throw new Error('APP_NAMES anchor missing');
s = s.replace(anOld, "plex: 'Plex', plutotv: 'Pluto TV'};");

// 5. shift CH_NAME_ES keys at or above the new row by one
const start = s.indexOf('const CH_NAME_ES = {');
const end = s.indexOf('};', start);
if (start < 0 || end < 0) throw new Error('CH_NAME_ES block not found');
const block = s.slice(start, end);
let shifted = 0;
let newBlock = block.replace(/^(\s*)(\d+)(: )/gm, (m, gap, num, sep) => {
  const n = Number(num);
  if (n < 85) return m;
  shifted++;
  return `${gap}${n + 1}${sep}`;
});
if (shifted !== 12) throw new Error(`expected 12 keys to shift, shifted ${shifted}`);
newBlock = newBlock.replace(/( 84: "Plex \(películas, series y canales en directo gratis\)",\n)/, '$1 85: "Pluto TV (canales en directo, películas y series gratis)",\n');
if (!newBlock.includes(' 85: "Pluto TV')) throw new Error('new Spanish name not added');
s = s.slice(0, start) + newBlock + s.slice(end);

fs.writeFileSync(p, s);
console.log('done');
