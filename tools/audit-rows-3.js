// Compare English and Spanish rows field by field, looking for real mismatches.
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'files', 'index.html'), 'utf8');
function grabArr(name) {
  const start = html.indexOf('const ' + name + ' = ');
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
const CH = grabArr('CHANNELS'), ES = grabArr('CH_ES');
const flat = s => String(s).replace(/[\u00A0\u2007\u202F]/g, ' ').replace(/\s+/g, ' ').trim();
const nums = s => (s.match(/\d+/g) || []).join(',');
const out = [];
const add = (i, name, kind, a, b) => out.push([i + 1, name, kind, a, b]);

CH.forEach((row, i) => {
  const name = flat(row[0]), en = flat(row[1]), es = flat(ES[i] || '');
  if (nums(en) !== nums(es)) add(i, name, 'numbers differ', nums(en), nums(es));
  const c = (s, re) => (s.match(re) || []).length;
  if (c(en, /\(aerial\)/g) !== c(es, /solo por antena/g)) add(i, name, 'aerial count', c(en, /\(aerial\)/g), c(es, /solo por antena/g));
  if (c(en, /streamed/g) !== c(es, /en streaming/g)) add(i, name, 'streamed count', c(en, /streamed/g), c(es, /en streaming/g));
  if (c(en, /Sky Glass\/Stream/g) !== c(es, /Sky Glass\/Stream/g)) add(i, name, 'Sky Glass count', c(en, /Sky Glass\/Stream/g), c(es, /Sky Glass\/Stream/g));
  if (c(en, /Freesat/g) !== c(es, /Freesat/g)) add(i, name, 'Freesat count', c(en, /Freesat/g), c(es, /Freesat/g));
  if (c(en, /Virgin/g) !== c(es, /Virgin/g)) add(i, name, 'Virgin count', c(en, /Virgin/g), c(es, /Virgin/g));
  if (c(en, /Freeview/g) !== c(es, /Freeview/g)) add(i, name, 'Freeview count', c(en, /Freeview/g), c(es, /Freeview/g));
  if (c(en, /Freely/g) !== c(es, /Freely/g)) add(i, name, 'Freely count', c(en, /Freely/g), c(es, /Freely/g));
  if (c(en, /Sky \d/g) !== c(es, /Sky \d/g)) add(i, name, 'Sky number count', c(en, /Sky \d/g), c(es, /Sky \d/g));
  if (/\be\.g\.\b|example/i.test(es)) add(i, name, 'english phrase in Spanish', es, '');
});
console.log('structure mismatches:', out.length);
for (const r of out) console.log(r.join('  |  '));
