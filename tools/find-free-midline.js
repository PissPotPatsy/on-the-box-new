// List channel rows where "free" / "gratis" appears but no "— free" / "— gratis" tag does.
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
const flat = s => String(s).replace(/[\u00A0\u2007\u202F]/g, ' ').replace(/\s+/g, ' ').trim();
let n = 0;
CH.forEach((row, i) => {
  const name = flat(row[0]), en = flat(row[1]), es = flat(ES[i] || '');
  const enNoTag = /\bfree\b/i.test(en) && !/— free/.test(en);
  const esNoTag = /\bgratis\b/i.test(es) && !/— gratis/.test(es);
  if (enNoTag || esNoTag) {
    n++;
    console.log((i + 1) + ' ' + name + (enNoTag === esNoTag ? '' : '   [one side only]'));
    if (enNoTag) console.log('  EN ' + en);
    if (esNoTag) console.log('  ES ' + es);
  }
});
console.log('\nrows:', n);
