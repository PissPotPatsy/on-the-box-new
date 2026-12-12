// One-off: add the Christmas 24 (was Movies 24) row after Talking Pictures TV.
const fs = require('fs');

const NAME = 'Christmas 24 (was Movies 24)';
const WHERE_EN = "Sky 312 · Sky Glass/Stream 313 · Virgin 419 · +1 on Sky 315, Sky Glass/Stream 314 and Virgin 420 — pay TV, included with Sky and Virgin packages at no extra charge, not on Freeview · the winter name of Movies 24, from October to early January";
const WHERE_ES = "Sky 312 · Sky Glass/Stream 313 · Virgin 419 · +1 en Sky 315, Sky Glass/Stream 314 y Virgin 420 — de pago, incluido sin coste extra en los paquetes de Sky y Virgin, no está en Freeview · es el nombre de invierno de Movies 24, de octubre a principios de enero";
const NAME_ES = 'Christmas 24 (antes Movies 24)';

for (const file of ['files/index.html', 'files/on-the-box.html']) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  if (lines.some(l => l.includes(NAME))) throw new Error(file + ' already has the row');

  const chIdx = lines.findIndex(l => l.includes('["Talking Pictures TV"'));
  const esIdx = lines.findIndex(l => l.includes('"Freeview 82') && l.includes('gratis'));
  if (chIdx < 0 || esIdx < 0) throw new Error(file + ' anchor not found');

  // index of the anchor row inside CHANNELS
  const chStart = lines.findIndex(l => l.startsWith('const CHANNELS = ['));
  const idx = lines.slice(chStart + 1, chIdx + 1).filter(l => /^\s*\["/.test(l)).length - 1;

  lines.splice(chIdx + 1, 0, `  ["${NAME}", "${WHERE_EN}", null, 'noAppCable'],`);
  lines.splice(esIdx + 2, 0, `  "${WHERE_ES}",`);

  // shift CH_NAME_ES keys above the insertion point, then add the new one
  const nStart = lines.findIndex(l => l.startsWith('const CH_NAME_ES = {'));
  const nEnd = lines.findIndex((l, i) => i > nStart && l.trim() === '};');
  const body = [];
  for (let i = nStart + 1; i < nEnd; i++) {
    const m = lines[i].match(/^(\s*)(\d+)(:.*)$/);
    if (!m) continue;
    const n = Number(m[2]);
    body.push([n > idx ? n + 1 : n, `${m[1]}${n > idx ? n + 1 : n}${m[3]}`]);
  }
  body.push([idx, `  ${idx}: "${NAME_ES}"`]);
  body.sort((a, b) => a[0] - b[0]);
  const newBody = body.map(b => b[1]);
  lines.splice(nStart + 1, nEnd - nStart - 1, ...newBody.map((l, i) => i === newBody.length - 1 ? l : l.replace(/,?$/, ',')));

  fs.writeFileSync(file, lines.join('\n'));
  console.log(file, 'inserted at index', idx, '| keys:', body.length);
}
