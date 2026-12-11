// Tidies the three channel rows flagged in review, in both languages.
const fs = require('fs');
const path = 'files/index.html';
const lines = fs.readFileSync(path, 'utf8').split('\n');

function bounds(name) {
  const s = lines.findIndex(l => l.trim().startsWith('const ' + name + ' = ['));
  if (s < 0) throw new Error('no array ' + name);
  let e = s + 1;
  while (!/^\];/.test(lines[e].trim())) e++;
  return [s, e];
}

function rowLines(start, end) {
  const out = [];
  for (let i = start + 1; i < end; i++) {
    const raw = lines[i].trim().replace(/,$/, '');
    if (!raw || raw.startsWith('//')) continue;
    out.push(i);
  }
  return out;
}

const [cs, ce] = bounds('CHANNELS');
const [es0, ee] = bounds('CH_ES');
const encLines = rowLines(cs, ce);
const esLines = rowLines(es0, ee);
if (encLines.length !== 213 || esLines.length !== 213) throw new Error('rows ' + encLines.length + '/' + esLines.length);

// 1. children's channels: "streamed" belongs to the Freeview number, not the Freely one
const KIDS = [154, 155, 156, 157, 158];
// 2. That's TV: the note already says "aerial only", so the number does not repeat it
const THATS = 140;
// 3. NHK World Japan and SonLife: the Freely number goes next to the Freeview one
const LATE = [175, 191];

const rules = [];
KIDS.forEach(i => {
  rules.push([encLines[i], /Freeview (\d+) · Freely (\d+) \(aerial\) — free, streamed/,
    'Freeview $1 (streamed) · Freely $2 (aerial) — free']);
  rules.push([esLines[i], /Freeview (\d+) · Freely (\d+) \(solo por antena\) — gratis, en streaming/,
    'Freeview $1 (en streaming) · Freely $2 (solo por antena) — gratis']);
});
rules.push([encLines[THATS], / · Freely 42 \(aerial\) — free, aerial only/,
  ' · Freely 42 — free, aerial only']);
rules.push([esLines[THATS], / · Freely 42 \(solo por antena\) — gratis, solo por antena/,
  ' · Freely 42 — gratis, solo por antena']);
[175, 191].forEach(i => {
  rules.push([encLines[i], /Freeview (\d+)([^·—]*)—\s*free\s*·\s*Freely (\d+) \(aerial\)/,
    'Freeview $1$2· Freely $3 (aerial) — free']);
  rules.push([esLines[i], /Freeview (\d+)([^·—]*)—\s*gratis\s*·\s*Freely (\d+) \(solo por antena\)/,
    'Freeview $1$2· Freely $3 (solo por antena) — gratis']);
});

rules.forEach(([n, re, to]) => {
  const before = lines[n];
  const hits = before.match(new RegExp(re.source, re.flags + 'g')) || [];
  if (hits.length !== 1) throw new Error('line ' + (n + 1) + ': ' + hits.length + ' matches: ' + before.trim());
  lines[n] = before.replace(re, (...m) => {
    // keep the picked arguments, drop the extra match metadata
    const args = m.slice(0, m.length - 2);
    return to.replace(/\$(\d)/g, (s, d) => args[Number(d)]);
  });
});

fs.writeFileSync(path, lines.join('\n'));
console.log('lines fixed:', rules.length);
