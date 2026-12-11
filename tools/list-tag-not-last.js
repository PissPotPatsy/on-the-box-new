// List rows where text follows the "— free" tag.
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
let n = 0;
CH.forEach((r, i) => {
  const m = String(r[1]).match(/— free(.*)$/);
  if (m && m[1].trim()) { n++; console.log((i + 1) + ' ' + r[0] + ' ||' + m[1]); }
});
console.log('rows with text after the tag:', n);

let k = 0;
ES.forEach((s, i) => {
  const m = String(s).match(/— gratis(.*)$/);
  if (m && m[1].trim()) { k++; }
});
console.log('Spanish rows with text after the tag:', k);
