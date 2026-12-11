// Read-only audit of every channel row in both languages.
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'files', 'index.html'), 'utf8');

function grab(name) {
  const start = html.indexOf('const ' + name + ' = ');
  if (start < 0) throw new Error('no ' + name);
  const open = html.indexOf('[', start);
  let depth = 0, i = open, inS = null, esc = false;
  for (; i < html.length; i++) {
    const c = html[i];
    if (inS) {
      if (esc) { esc = false; continue; }
      if (c === '\\') { esc = true; continue; }
      if (c === inS) inS = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') { inS = c; continue; }
    if (c === '[') depth++;
    else if (c === ']') { depth--; if (depth === 0) break; }
  }
  return new Function('return ' + html.slice(open, i + 1))();
}

const CH = grab('CHANNELS');
const ES = grab('CH_ES');
let NAME_ES = {};
try { NAME_ES = grab('CH_NAME_ES'); } catch (e) { NAME_ES = {}; }

const flat = s => String(s).replace(/[\u00A0\u2007\u202F]/g, ' ').replace(/\s+/g, ' ').trim();
const problems = [];
const note = (i, name, kind, text) => problems.push({ i: i + 1, name, kind, text: flat(text) });

console.log('CHANNELS rows:', CH.length, 'CH_ES rows:', ES.length, 'CH_NAME_ES keys:', Object.keys(NAME_ES).length);
if (CH.length !== ES.length) problems.push({ i: 0, name: '(all)', kind: 'row count differs', text: CH.length + ' vs ' + ES.length });

const seenEn = new Map(), seenEs = new Map();
CH.forEach((row, i) => {
  const name = flat(row[0]);
  const en = flat(row[1]);
  const es = ES[i] === undefined ? '' : flat(ES[i]);
  const esName = NAME_ES[i] ? flat(NAME_ES[i]) : '';

  if (!en) note(i, name, 'empty English detail', en);
  if (!es) note(i, name, 'empty Spanish detail', es);
  if (!/\d/.test(en)) note(i, name, 'no channel number in English', en);
  if (!/\d/.test(es)) note(i, name, 'no channel number in Spanish', es);

  // tag pairing
  const enFree = /(^|\s)—\s*free\b/.test(en), esFree = /—\s*gratis\b/.test(es);
  if (enFree !== esFree) note(i, name, 'free tag on one side only', en + ' || ' + es);
  const enPay = /pay TV|paid|de pago/.test(en), esPay = /de pago|pagado/.test(es);
  if (enPay && !esPay) note(i, name, 'pay on English side only', en + ' || ' + es);
  if (esPay && !enPay) note(i, name, 'pay on Spanish side only', en + ' || ' + es);

  // English words left in the Spanish detail
  const left = es.match(/\b(free|aerial|streamed|streaming null|inside the|watch\.|on demand|paid|pay TV|channel|also|only|not on)\b/gi);
  if (left) note(i, name, 'English left in Spanish', es);

  // Spanish words left in the English detail
  const leftEn = en.match(/\b(gratis|solo|antena|de pago|canal|también|no está)\b/gi);
  if (leftEn) note(i, name, 'Spanish left in English', en);

  // duplicate names
  if (seenEn.has(name)) note(i, name, 'duplicate English name (also row ' + seenEn.get(name) + ')', name);
  else seenEn.set(name, i + 1);
  const shownEs = esName || name;
  if (seenEs.has(shownEs)) note(i, name, 'duplicate Spanish name (also row ' + seenEs.get(shownEs) + ')', shownEs);
  else seenEs.set(shownEs, i + 1);

  // double transport words or doubled punctuation
  if (/·\s*·/.test(en) || /·\s*·/.test(es)) note(i, name, 'doubled separator', en + ' || ' + es);
  if (/—\s*—/.test(en) || /—\s*—/.test(es)) note(i, name, 'doubled dash', en + ' || ' + es);
  if (/,\s*$/.test(en) || /,\s*$/.test(es)) note(i, name, 'trailing comma', en + ' || ' + es);
  if (/\s{2,}/.test(en) || /\s{2,}/.test(es)) note(i, name, 'double space', en + ' || ' + es);
});

// report
if (!problems.length) console.log('no text problems found');
else {
  console.log('problems:', problems.length);
  for (const p of problems) console.log(`${p.i}\t${p.kind}\t${p.name}\t${p.text}`);
}
fs.writeFileSync('/tmp/row-audit.json', JSON.stringify(problems, null, 1));
