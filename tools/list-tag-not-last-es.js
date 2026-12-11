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
console.log('--- English: text after the tag');
CH.forEach((r, i) => { const m = String(r[1]).match(/— free(.*)$/); if (m && m[1].trim()) console.log((i + 1) + ' ' + r[0] + ' ||' + m[1]); });
console.log('--- Spanish: text after the tag');
ES.forEach((s, i) => { const m = String(s).match(/— gratis(.*)$/); if (m && m[1].trim()) console.log((i + 1) + ' ' + CH[i][0] + ' ||' + m[1]); });
console.log('--- rows 85, 86, 99');
for (const i of [84, 85, 98]) console.log((i + 1) + ' ' + CH[i][0] + '\n  EN ' + CH[i][1] + '\n  ES ' + ES[i]);
