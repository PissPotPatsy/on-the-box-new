// One-shot: adds the VHS Vault (BackWhen TV) row to files/index.html, in both languages.
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'files', 'index.html');
let s = fs.readFileSync(file, 'utf8');

if (s.includes("'vhsvault'")) throw new Error('vhsvault already added');

const EN_ROW = `  ["VHS Vault (BackWhen TV's video store)", "backwhentv.com · the retro video shop from BackWhen TV: 1980–2005 films and series on 3D video-tape shelves you flip with the remote · an Android app for TV, phone and tablet, put on with the free Downloader app (code 9638119) or the file from the site, and on Roku only by sideloading while it waits for the Roku store · on demand, not a live channel, so it has no Freeview or Sky number", 'vhsvault'],`;

const ES_ROW = `  "backwhentv.com · la tienda de vídeo retro de BackWhen TV: películas y series de 1980 a 2005 en estanterías de cintas de vídeo en 3D que se recorren con el mando · app de Android para tele, móvil y tableta, instalada con la app gratis Downloader (código 9638119) o con el archivo de la web, y en Roku solo por instalación manual mientras espera entrar en la tienda de Roku · es a la carta, no es un canal en directo, así que no tiene número en Freeview ni en Sky",`;

// 1. English row, right after Pokémon TV
const enAnchor = `  ["Pokémon TV", "Pluto TV · Samsung TV Plus · the free Pokémon channel from WildBrain and The Pokémon Company: 25 seasons of the original Ash and Pikachu series, on a schedule and with adverts · the old Pokémon TV app closed in March 2024, and full episodes now also run on the official Pokémon TV YouTube channel · not a broadcast channel, so it has no Freeview or Sky number", 'pokemon'],`;
if (!s.includes(enAnchor)) throw new Error('no EN anchor');
// index of the new row, read from the parsed list (indentation varies, so count rows properly)
function grabArray(src, name) {
  const st = src.indexOf('const ' + name + ' = ');
  const o = src.indexOf('[', st);
  let d = 0, i = o, q = null, e = false;
  for (; i < src.length; i++) {
    const c = src[i];
    if (q) { if (e) { e = false; continue; } if (c === '\\') { e = true; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '[') d++; else if (c === ']') { d--; if (d === 0) break; }
  }
  return new Function('return ' + src.slice(o, i + 1))();
}
const rowsBefore = grabArray(s, 'CHANNELS').findIndex(r => r[2] === 'pokemon');
if (rowsBefore < 0) throw new Error('no pokemon row');
const newIndex = rowsBefore + 1;
s = s.replace(enAnchor, enAnchor + '\n' + EN_ROW);

// 2. Spanish wording, right after the Pokémon one
const esAnchor = `  "Pluto TV · Samsung TV Plus · el canal gratis de Pokémon de WildBrain: 25 temporadas de Ash y Pikachu, con horario fijo y anuncios · la app Pokémon TV cerró en marzo de 2024 y los episodios están ahora en el canal oficial Pokémon TV de YouTube · sin número en Freeview ni en Sky",`;
if (!s.includes(esAnchor)) throw new Error('no ES anchor');
s = s.replace(esAnchor, esAnchor + '\n' + ES_ROW);

// 3. Watch link (its own page; the app is not in the Play Store)
const watchAnchor = `  pokemon: ['https://pluto.tv/uk/live-tv/6675c7868768aa0008d7f1c7', 'Pluto TV'],`;
s = s.replace(watchAnchor, watchAnchor + `\n  vhsvault: ['https://www.backwhentv.com/vhsvault', 'VHS Vault'],`);

// 4. no Play Store listing for it
s = s.replace(`const NO_ANDROID = new Set(['playlet', 'bcvhs', 'movy']);`,
              `const NO_ANDROID = new Set(['playlet', 'bcvhs', 'movy', 'vhsvault']);`);

// 5. Spanish name map: move every later key down one, then set the new one
const objStart = s.indexOf('const CH_NAME_ES = {');
const objEnd = s.indexOf('};', objStart);
let obj = s.slice(objStart, objEnd);
const lines = obj.split('\n').filter(l => /^\s+\d+: /.test(l));
const shifted = lines.map(l => {
  const m = l.match(/^(\s+)(\d+)(: .*)$/);
  const k = Number(m[2]);
  return k > rowsBefore ? `${m[1]}${k + 1}${m[3]}` : l;
});
shifted.push(`  ${newIndex}: "VHS Vault (la tienda de vídeo de BackWhen TV)",`);
// every entry keeps its comma (a trailing comma in an object literal is fine)
const comma = shifted.map(l => l.replace(/,$/, '') + ',');
comma.sort((a, b) => Number(a.trim().split(':')[0]) - Number(b.trim().split(':')[0]));
const newObj = 'const CH_NAME_ES = {\n' + comma.join('\n') + '\n';
s = s.slice(0, objStart) + newObj + s.slice(objEnd);

fs.writeFileSync(file, s);
console.log(`inserted VHS Vault at index ${newIndex}`);
