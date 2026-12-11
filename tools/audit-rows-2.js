// Second pass: list only the things that could really read wrong.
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
    if (inS) { if (esc) { esc = false; continue; } if (c === '\\') { esc = true; continue; } if (c === inS) inS = null; continue; }
    if (c === '"' || c === "'" || c === '`') { inS = c; continue; }
    if (c === '[') depth++; else if (c === ']') { depth--; if (depth === 0) break; }
  }
  return new Function('return ' + html.slice(open, i + 1))();
}
const CH = grab('CHANNELS'), ES = grab('CH_ES');
const flat = s => String(s).replace(/[\u00A0\u2007\u202F]/g, ' ').replace(/\s+/g, ' ').trim();

let endsFree = 0, endsFreeShopping = 0, endsGratis = 0, endsCompras = 0;
const freeNoTag = [], gratisNoTag = [];
CH.forEach((row, i) => {
  const name = flat(row[0]), en = flat(row[1]), es = flat(ES[i] || '');
  if (/— free$/.test(en)) endsFree++;
  else if (/— free shopping/.test(en)) endsFreeShopping++;
  if (/— gratis$/.test(es)) endsGratis++;
  else if (/compras gratis/.test(es)) endsCompras++;
  // free rows whose tag is not at the very end
  const enFreeWord = /\bfree\b/.test(en), esFreeWord = /\bgratis\b/.test(es);
  if (enFreeWord && !/— free$/.test(en)) freeNoTag.push([i + 1, name, en]);
  if (esFreeWord && !/— gratis$/.test(es)) gratisNoTag.push([i + 1, name, es]);
});
console.log('English rows ending "— free":', endsFree, ' "— free shopping":', endsFreeShopping);
console.log('Spanish rows ending "— gratis":', endsGratis, ' "compras gratis":', endsCompras);
console.log('\nEnglish rows with the word free but no end tag:');
for (const r of freeNoTag) console.log(' ', r.join('  |  '));
console.log('\nSpanish rows with gratis but no end tag:');
for (const r of gratisNoTag) console.log(' ', r.join('  |  '));

// names that still hold English words in the Spanish name map
const NAME_ES = grab('CH_NAME_ES');
console.log('\nSpanish name overrides:');
for (const k of Object.keys(NAME_ES)) console.log(' ', k, CH[k] && flat(CH[k][0]), '=>', flat(NAME_ES[k]));
