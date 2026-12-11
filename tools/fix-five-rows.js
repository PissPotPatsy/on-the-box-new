// Fixes the five things that read wrong in the channel rows, in both
// languages: missing Freeview numbers, S4C order, Great! Mystery time,
// adult rows sharing one "aerial only", and English notes in Spanish names.
const fs = require('fs');

const INDEX = 'files/index.html';
const MIRRORS = ['files/on-the-box.html', 'site/public/index.html'];

let src = fs.readFileSync(INDEX, 'utf8');

// the rows mix em dash + no-break space with em dash + plain space, so a
// space in a pattern matches either one
function pattern(s) {
  const esc = s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '[ \\u00a0]');
  return new RegExp(esc, 'g');
}

function apply(oldStr, newStr) {
  const re = pattern(oldStr);
  const hits = src.match(re) || [];
  if (hits.length !== 1) {
    throw new Error('expected exactly 1 match, got ' + hits.length + ': ' + oldStr.slice(0, 70));
  }
  src = src.replace(re, () => newStr);
}

const edits = [
  // 1. Freely number but no Freeview number
  ['BBC iPlayer (free) · Freeview · Freely 1 · Sky · Virgin',
   'BBC iPlayer (free) · Freeview 1 · Freely 1 · Sky · Virgin'],
  ['BBC iPlayer (free) · Freeview · Freely 2 · Sky · Virgin',
   'BBC iPlayer (free) · Freeview 2 · Freely 2 · Sky · Virgin'],
  ['ITVX (free) · Freeview · Freely 3 · Sky · Virgin',
   'ITVX (free) · Freeview 3 · Freely 3 · Sky · Virgin'],
  ['ITVX (free) · Freeview · Freely 6 · Sky · Virgin',
   'ITVX (free) · Freeview 6 · Freely 6 · Sky · Virgin'],
  ['Channel 4 app (free) · Freeview · Freely 4 (8 in Wales) · Sky · Virgin',
   'Channel 4 app (free) · Freeview 4 (7 in Wales) · Freely 4 (8 in Wales) · Sky · Virgin'],
  ['Channel 4 app (free) · Freeview · Freely 13 · Sky · Virgin',
   'Channel 4 app (free) · Freeview 13 · Freely 13 · Sky · Virgin'],
  ['Channel 4 app (free) · Freeview · Freely 14"',
   'Channel 4 app (free) · Freeview 14 · Freely 14"'],

  ['BBC iPlayer (gratis) · Freeview · Freely 1 · Sky · Virgin',
   'BBC iPlayer (gratis) · Freeview 1 · Freely 1 · Sky · Virgin'],
  ['BBC iPlayer (gratis) · Freeview · Freely 2 · Sky · Virgin',
   'BBC iPlayer (gratis) · Freeview 2 · Freely 2 · Sky · Virgin'],
  ['ITVX (gratis) · Freeview · Freely 3 · Sky · Virgin',
   'ITVX (gratis) · Freeview 3 · Freely 3 · Sky · Virgin'],
  ['ITVX (gratis) · Freeview · Freely 6 · Sky · Virgin',
   'ITVX (gratis) · Freeview 6 · Freely 6 · Sky · Virgin'],
  ['app de Channel 4 (gratis) · Freeview · Freely 4 (8 en Gales) · Sky · Virgin',
   'app de Channel 4 (gratis) · Freeview 4 (7 en Gales) · Freely 4 (8 en Gales) · Sky · Virgin'],
  ['app de Channel 4 (gratis) · Freeview · Freely 13 · Sky · Virgin',
   'app de Channel 4 (gratis) · Freeview 13 · Freely 13 · Sky · Virgin'],
  ['app de Channel 4 (gratis) · Freeview · Freely 14"',
   'app de Channel 4 (gratis) · Freeview 14 · Freely 14"'],

  // 2. S4C (rest of the UK): Freely first, like the other rows
  ['Sky 134 (135 in Scotland) · Sky Glass/Stream 172 (175 in NI) · Virgin 164 · Freesat 120 · Freely 63 — free',
   'Freely 63 · Sky 134 (135 in Scotland) · Sky Glass/Stream 172 (175 in NI) · Virgin 164 · Freesat 120 — free'],
  ['Sky 134 (135 en Escocia) · Sky Glass/Stream 172 (175 en Irlanda del Norte) · Virgin 164 · Freesat 120 · Freely 63 — gratis',
   'Freely 63 · Sky 134 (135 en Escocia) · Sky Glass/Stream 172 (175 en Irlanda del Norte) · Virgin 164 · Freesat 120 — gratis'],

  // 3. Great! Mystery: the time in brackets, not after a comma
  ['Freeview 50, 5am–3am · Freely 48 (aerial)',
   'Freeview 50 (5am–3am) · Freely 48 (aerial)'],
  ['Freeview 50, de 5:00 a 3:00 · Freely 48 (solo por antena)',
   'Freeview 50 (de 5:00 a 3:00) · Freely 48 (solo por antena)'],

  // 4. adult rows: one word about reception for each number
  ['Sky 902 (24 hours) · Freeview 671 & Freely 742 (aerial only, midnight–7am) — free · not on Sky Glass/Stream · 18+',
   'Sky 902 (24 hours) · Freeview 671 (aerial) · Freely 742 (aerial) — free, midnight–7am · not on Sky Glass/Stream · 18+'],
  ['Freeview 674 & Freely 744 (aerial only, midnight–5am) · Sky 904 — free, but Sky hides the adult channels in its parental settings · not on Sky Glass/Stream · 18+',
   'Freeview 674 (aerial) · Freely 744 (aerial) · Sky 904 — free, midnight–5am, but Sky hides the adult channels in its parental settings · not on Sky Glass/Stream · 18+'],
  ['Freeview 673 & Freely 743 (aerial only, 10pm–5am) — free, and not on Sky · 18+',
   'Freeview 673 (aerial) · Freely 743 (aerial) — free, 10pm–5am, and not on Sky · 18+'],

  ['Sky 902 (todo el día) · Freeview 671 y Freely 742 (solo por antena, medianoche–7:00) — gratis · no está en Sky Glass/Stream · 18+',
   'Sky 902 (todo el día) · Freeview 671 (solo por antena) · Freely 742 (solo por antena) — gratis, de medianoche a 7:00 · no está en Sky Glass/Stream · 18+'],
  ['Freeview 674 y Freely 744 (solo por antena, medianoche–5:00) · Sky 904 — gratis, pero Sky esconde los canales para adultos en el control parental · no está en Sky Glass/Stream · 18+',
   'Freeview 674 (solo por antena) · Freely 744 (solo por antena) · Sky 904 — gratis, de medianoche a 5:00, pero Sky esconde los canales para adultos en el control parental · no está en Sky Glass/Stream · 18+'],
  ['Freeview 673 y Freely 743 (solo por antena, 22:00–5:00) — gratis, y no está en Sky · 18+',
   'Freeview 673 (solo por antena) · Freely 743 (solo por antena) — gratis, de 22:00 a 5:00, y no está en Sky · 18+'],

  // 5. Spanish names: the note in brackets now says it in Spanish
  ['const CH_NAME_ES = {\n',
   'const CH_NAME_ES = {\n  8: "STV (centro este, centro oeste y norte)",\n  20: "S4C (resto del Reino Unido)",\n'],
  ['  57: "Warhammer TV (animaciones e historias de Warhammer)",',
   '  56: "Shudder (terror y suspense)",\n  57: "Warhammer TV (animaciones e historias de Warhammer)",'],
  ['  166: "Noticias locales",',
   '  90: "Great! Christmas (antes Great! Romance)",\n  166: "Noticias locales",'],
];

for (const [oldStr, newStr] of edits) apply(oldStr, newStr);

fs.writeFileSync(INDEX, src);
for (const m of MIRRORS) fs.copyFileSync(INDEX, m);
console.log('edits applied:', edits.length);
