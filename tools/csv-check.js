const fs = require('fs');
const t = fs.readFileSync('files/index.html', 'utf8');

function arr(name) {
  const s = t.indexOf('const ' + name + ' = [');
  const e = t.indexOf('\n];', s);
  return eval(t.slice(s + ('const ' + name + ' = ').length, e + 3));
}
const CH = arr('CHANNELS');
const ES = arr('CH_ES');

const cs = t.indexOf('    const WHERE =');
const ce = t.indexOf('    const lines = [head.map(cell)');
const body = t.slice(cs, ce);
const mk = Function('lang', body + '; return { nums, show };');

function cell(lang, where) {
  const { nums, show } = mk(lang);
  const n = nums(where);
  return [n.freeview.length ? show(n.freeview) : '',
    n.freely.length ? 'Freely ' + show(n.freely) : '']
    .filter(Boolean).join(' \u00b7 ') || '\u2014';
}

let bad = 0;
const freelyRows = [];
for (const [lang, list] of [['en', CH], ['es', ES]]) {
  list.forEach(row => {
    const where = String(row[1] || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
    if (!where) return;
    const out = cell(lang, where);
    for (const m of where.matchAll(/Freely\s+([\d\-\u2013]+)/g)) {
      freelyRows.push([lang, row[0], out]);
      if (!out.includes('Freely ' + m[1])) { bad++; console.log('LOST', lang, row[0], '->', out, '| want', m[1]); }
    }
    if (/XX|NaN|undefined/.test(out)) { bad++; console.log('BAD', lang, row[0], out); }
  });
}
console.log('rows:', CH.length, '/', ES.length, '| freely numbers found:', freelyRows.length, '| failures:', bad);
freelyRows.forEach(r => console.log('  ', r[0], '|', r[1], '->', r[2]));

const spot = [
  ['en', 'Freeview 41 \u00b7 Freely 38'],
  ['en', 'Sky 902 (24 hours) \u00b7 Freeview 671 & Freely 742 (aerial only, midnight\u20137am) \u2014 free \u00b7 not on Sky Glass/Stream \u00b7 18+'],
  ['es', 'Sky 902 (todo el d\u00eda) \u00b7 Freeview 671 y Freely 742 (solo por antena, medianoche\u20137:00) \u2014 gratis \u00b7 no est\u00e1 en Sky Glass/Stream \u00b7 18+'],
  ['en', 'Freeview 7 (Scotland) \u00b7 Sky 117 (Scotland) & 169 (England, Wales, NI) \u00b7 Sky Glass/Stream 121 (Scotland), 174 (England & Wales), 177 (NI) \u00b7 Virgin 161 (120 in Scotland) \u00b7 Freesat 109 \u2014 free, in Gaelic'],
  ['en', 'Freeview 279, inside the Purpose Media portal (streamed)'],
];
for (const [lang, w] of spot) console.log(lang, '|', cell(lang, w), '<=', w.slice(0, 34) + '...');
