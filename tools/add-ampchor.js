// One-shot: adds the Ampchor row to site/public/index.html, in both languages.
const fs = require('fs');
const file = 'site/public/index.html';
let s = fs.readFileSync(file, 'utf8');

if (s.includes("'ampchor'")) throw new Error('ampchor already added');

const EN_ROW = `  ["Ampchor (your own films on your phone and TV)", "ampchor.com · an app for your Mac, Windows or Linux computer that turns your own films, shows and music into a private streaming service on your phone, tablet and TV · free at home on your own wifi, with no account, no ads and no tracking; Ampchor Pro is $49.50 once (usually $99), in US dollars, and adds watching away from home, sharing with family and friends and unlimited devices · AmpTV makes channels from your own films and shows and adds your own IPTV, so it makes no programmes of its own and has no Freeview or Sky number · apps for iPhone, iPad, Apple TV, Android, Google TV, Android TV and Fire TV; Samsung and LG TV apps are coming soon · in beta", 'ampchor'],`;
const ES_ROW = `  "ampchor.com · una app para tu ordenador Mac, Windows o Linux que convierte tus propias películas, series y música en un servicio privado de emisión en el móvil, la tableta y la tele · gratis en casa, en tu propia wifi, sin cuenta, sin anuncios y sin rastreo; Ampchor Pro cuesta 49,50 $ una sola vez (normalmente 99 $), en dólares estadounidenses, y añade verlo fuera de casa, compartirlo con familia y amigos y aparatos ilimitados · AmpTV crea canales con tus propias películas y series y añade tu propio IPTV, así que no hace programas propios y no tiene número en Freeview ni en Sky · apps para iPhone, iPad, Apple TV, Android, Google TV, Android TV y Fire TV; las apps para tele Samsung y LG llegarán pronto · en beta",`;

// 1. English row, right after VHS.bar
const enAnchor = `  ["VHS.bar (a 3D VCR in the browser)", "vcr.bar · a free 3D living room in the browser with a CRT television, a VCR and a shelf of 12 tapes: power the TV and the deck, put a tape in and watch it play with snow, deck buttons and all · a nostalgia toy made by one person, not a film library · free, with no account and no subscription · a website only, so it has no Freeview or Sky number · on a phone, turn it sideways for the best view", 'vhsbar'],`;
if (!s.includes(enAnchor)) throw new Error('no EN anchor');
s = s.replace(enAnchor, enAnchor + '\n' + EN_ROW);

// 2. Spanish wording, right after the VHS.bar one
const esAnchor = `  "vcr.bar · un salón 3D gratis en el navegador con una tele de tubo, un vídeo y una estantería con 12 cintas: enciende la tele y el vídeo, mete una cinta y mírala con nieve, botones del vídeo y todo · un juguete nostálgico hecho por una persona, no es una filmoteca · gratis, sin cuenta y sin suscripción · solo web, así que no tiene número en Freeview ni en Sky · en el móvil, ponlo en horizontal para verlo mejor",`;
if (!s.includes(esAnchor)) throw new Error('no ES anchor');
s = s.replace(esAnchor, esAnchor + '\n' + ES_ROW);

// 3. Watch link and Android app
const watchAnchor = `  vhsbar: ['https://vcr.bar/', 'VHS.bar'],`;
if (!s.includes(watchAnchor)) throw new Error('no watch anchor');
s = s.replace(watchAnchor, watchAnchor + `\n  ampchor: ['https://ampchor.com/', 'https://play.google.com/store/apps/details?id=com.ampchor.mobile'],`);

// 4. Spanish name map: move every later key down one, then set the new one
const rowsBefore = 76; // VHS.bar index; new row sits at 77
const newIndex = rowsBefore + 1;
const objStart = s.indexOf('const CH_NAME_ES = {');
const objEnd = s.indexOf('};', objStart);
let obj = s.slice(objStart, objEnd);
const lines = obj.split('\n').filter(l => /^\s+\d+: /.test(l));
const shifted = lines.map(l => {
  const m = l.match(/^(\s+)(\d+)(: .*)$/);
  const k = Number(m[2]);
  return k >= newIndex ? `${m[1]}${k + 1}${m[3]}` : l;
});
shifted.push(`  ${newIndex}: "Ampchor (tus propias películas en el móvil y la tele)",`);
const comma = shifted.map(l => l.replace(/,$/, '') + ',');
comma.sort((a, b) => Number(a.trim().split(':')[0]) - Number(b.trim().split(':')[0]));
const newObj = 'const CH_NAME_ES = {\n' + comma.join('\n') + '\n';
s = s.slice(0, objStart) + newObj + s.slice(objEnd);

fs.writeFileSync(file, s);
console.log(`inserted Ampchor at index ${newIndex}`);
