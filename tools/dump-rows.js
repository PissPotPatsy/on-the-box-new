// Print selected rows (1-based numbers from the command line) in both languages.
const fs = require('fs');
const path = require('path');
const h = fs.readFileSync(path.join(__dirname, '..', 'files', 'index.html'), 'utf8');
function grab(n) {
  const s = h.indexOf('const ' + n + ' = ');
  const o = h.indexOf('[', s);
  let d = 0, i = o, q = null, e = false;
  for (; i < h.length; i++) {
    const c = h[i];
    if (q) { if (e) { e = false; continue; } if (c === '\\') { e = true; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '[') d++; else if (c === ']') { d--; if (d === 0) break; }
  }
  return new Function('return ' + h.slice(o, i + 1))();
}
const CH = grab('CHANNELS'), ES = grab('CH_ES');
const idx = process.argv.slice(2).map(n => Number(n) - 1);
for (const i of idx) console.log((i + 1) + ' ' + CH[i][0] + '\n  EN ' + CH[i][1] + '\n  ES ' + ES[i] + '\n');
