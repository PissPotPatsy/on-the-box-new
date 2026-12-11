// On free rows, move a plain note in front of the tag so the line ends with
// "— free" / "— gratis". Rows where the channel is free only for part of the
// day or only on some platforms are left alone: a bare tag there would be wrong.
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'files', 'index.html');
const h = fs.readFileSync(file, 'utf8');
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
  return { data: new Function('return ' + h.slice(o, i + 1))(), start: o, end: i + 1 };
}
const norm = s => s.replace(/[\u00A0\u2007\u202F]/g, ' ').replace(/\\u00A0/g, ' ');

// keep these rows as they are: free only for part of the day or on some platforms
const limited = /^(by day|midnight|[0-9]|on Freeview and satellite)/;
const limitedEs = /^(de día|de medianoche|[0-9]|en Freeview y satélite)/;

function convert(detail, tag, isLimited) {
  const at = detail.lastIndexOf('— ' + tag);
  if (at < 0) return null;
  const head = detail.slice(0, at).replace(/\s+$/, '');
  const rest = detail.slice(at + ('— ' + tag).length);
  if (!rest.trim()) return null;               // already ends with the tag
  const tail = rest.replace(/^\s*,\s*/, '');
  if (isLimited.test(tail)) return null;       // free only in a window or on a platform
  if (/\bpay on\b|de pago en/.test(tail)) return null;
  const joined = tail.split('; ').join(' · ');
  return head + ' · ' + joined + ' — ' + tag;
}

const CH = grab('CHANNELS').data, ES = grab('CH_ES').data;
const enChanges = [], esChanges = [];
const skipped = [];
CH.forEach((row, i) => {
  const en = String(row[1]), es = String(ES[i]);
  const newEn = convert(en, 'free', limited);
  const newEs = convert(es, 'gratis', limitedEs);
  if (!newEn && !newEs) return;
  if (!newEn || !newEs) { skipped.push((i + 1) + ' ' + row[0] + ' (one side only)'); return; }
  // skip rows where the free window or the platform split is in the text before the tag
  if (/free by day|free, midnight/.test(en)) { skipped.push((i + 1) + ' ' + row[0] + ' (window)'); return; }
  enChanges.push([i + 1, row[0], en, newEn]);
  esChanges.push([i + 1, row[0], es, newEs]);
});

console.log('rows to change:', enChanges.length);
for (const c of enChanges) console.log(' ', c[0], c[1]);
console.log('skipped:', skipped.length);
for (const s of skipped) console.log(' ', s);

// write
let lines = h.split('\n');
let done = 0;
for (const [n, name, oldEn, newEn] of enChanges) {
  const idx = lines.findIndex(l => norm(l.trim()).startsWith('["' + name + '", "'));
  if (idx < 0) throw new Error('no English line for ' + name);
  const line = lines[idx];
  const q1 = line.indexOf('"', line.indexOf('"' + name + '"') + name.length + 2);
  const q2 = line.indexOf('",', q1);
  if (norm(line.slice(q1 + 1, q2)) !== norm(oldEn)) throw new Error('English text changed for ' + name);
  lines[idx] = line.slice(0, q1 + 1) + newEn + line.slice(q2);
}
for (const [n, name, oldEs, newEs] of esChanges) {
  const idx = lines.findIndex(l => norm(l.trim()) === '"' + norm(oldEs) + '",');
  if (idx < 0) throw new Error('no Spanish line for ' + name);
  const indent = lines[idx].slice(0, lines[idx].length - lines[idx].trimStart().length);
  lines[idx] = indent + '"' + newEs + '",';
  done++;
}
fs.writeFileSync(file, lines.join('\n'));
console.log('written — English:', enChanges.length, 'Spanish:', done);
