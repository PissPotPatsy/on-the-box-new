// Adds a Freely number to the channel rows Freely carries, in both languages.
// Source: freely.co.uk/channels (channel numbers) and freely.co.uk FAQ (regions).
// An entry marked with * on Freely's list needs an aerial, so the row says so.
const fs = require('fs');
const path = 'files/index.html';
const lines = fs.readFileSync(path, 'utf8').split('\n');

const AER = ' (aerial)';
const AER_ES = ' (solo por antena)';
const NI = ' (Northern Ireland)';
const NI_ES = ' (Irlanda del Norte)';
const UK3 = ' (England, Wales, NI)';
const UK3_ES = ' (Inglaterra, Gales, Irlanda del Norte)';

// index in CHANNELS, English text after "Freely ", Spanish text
const M = [
  [0, '1', '1'], [1, '2', '2'], [2, '10', '10'], [3, '11', '11'],
  [4, '12 (Scotland), 58' + UK3, '12 (Escocia), 58' + UK3_ES],
  [5, '8 (Scotland), 53' + UK3, '8 (Escocia), 53' + UK3_ES],
  [6, '3', '3'], [7, '6', '6'], [8, '3', '3'], [9, '3', '3'],
  [10, '251' + AER, '251' + AER_ES],
  [11, '254' + AER, '254' + AER_ES],
  [12, '255' + AER, '255' + AER_ES],
  [13, '261' + AER, '261' + AER_ES],
  [14, '7', '7'], [15, '21', '21'], [16, '22', '22'],
  [17, '4 (8 in Wales)', '4 (8 en Gales)'],
  [18, '13', '13'],
  [19, '4 (Wales), 63 (England, Scotland, NI)', '4 (Gales), 63 (Inglaterra, Escocia, Irlanda del Norte)'],
  [20, '63', '63'],
  [21, '55' + NI, '55' + NI_ES], [22, '56' + NI, '56' + NI_ES], [23, '54' + NI, '54' + NI_ES],
  [26, '15', '15'], [27, '44' + AER, '44' + AER_ES], [28, '16', '16'],
  [29, '252' + AER, '252' + AER_ES], [30, '256' + AER, '256' + AER_ES],
  [32, '5', '5'], [33, '25', '25'], [34, '30', '30'], [35, '26', '26'], [36, '29', '29'],
  [37, '253' + AER, '253' + AER_ES],
  [51, '24' + AER, '24' + AER_ES],
  [75, '19', '19'], [76, '259', '259'], [77, '20', '20'],
  [80, '14', '14'], [81, '257' + AER, '257' + AER_ES], [82, '36', '36'], [83, '143', '143'],
  [85, '51', '51'], [86, '141', '141'],
  [87, '32' + AER, '32' + AER_ES], [88, '33' + AER, '33' + AER_ES],
  [89, '48' + AER, '48' + AER_ES], [90, '47' + AER, '47' + AER_ES],
  [91, '265' + AER, '265' + AER_ES], [92, '57' + AER, '57' + AER_ES],
  [93, '28', '28'], [94, '23' + AER, '23' + AER_ES], [95, '43' + AER, '43' + AER_ES],
  [96, '27', '27'], [97, '71', '71'], [98, '18', '18'], [99, '40', '40'], [100, '17', '17'],
  [102, '34', '34'], [105, '37', '37'], [106, '50', '50'], [107, '35', '35'], [108, '39', '39'],
  [115, '52' + AER, '52' + AER_ES], [116, '41', '41'],
  [139, '49', '49'], [140, '42' + AER, '42' + AER_ES],
  [141, '351', '351'], [142, '352', '352'],
  [154, '353' + AER, '353' + AER_ES], [155, '354' + AER, '354' + AER_ES],
  [156, '355' + AER, '355' + AER_ES], [157, '356' + AER, '356' + AER_ES],
  [158, '357' + AER, '357' + AER_ES],
  [160, '301', '301'], [161, '302', '302'],
  [162, '551' + AER, '551' + AER_ES], [163, '303' + AER, '303' + AER_ES],
  [165, '304', '304'],
  [171, '557' + AER, '557' + AER_ES], [172, '558' + AER, '558' + AER_ES],
  [173, '564' + AER, '564' + AER_ES], [174, '563' + AER, '563' + AER_ES],
  [175, '575' + AER, '575' + AER_ES],
  [189, '501' + AER, '501' + AER_ES], [191, '502' + AER, '502' + AER_ES],
  [192, '503', '503'], [193, '570' + AER, '570' + AER_ES],
  [195, '451', '451'], [196, '452' + AER, '452' + AER_ES],
  [197, '454', '454'], [198, '456', '456'],
  [199, '463' + AER, '463' + AER_ES], [200, '455' + AER, '455' + AER_ES],
];

function bounds(name) {
  const s = lines.findIndex(l => l.trim().startsWith('const ' + name + ' = ['));
  if (s < 0) throw new Error('no array ' + name);
  let e = s + 1;
  while (!/^\];/.test(lines[e].trim())) e++;
  return [s, e];
}

function rows(start, end, pick) {
  const out = [];
  for (let i = start + 1; i < end; i++) {
    const raw = lines[i].trim().replace(/,$/, '');
    if (!raw || raw.startsWith('//')) continue;
    let v;
    try { v = eval(raw);     } catch (err) { throw new Error('line ' + (i + 1) + ': ' + err.message); }
    if (v === undefined) throw new Error('undefined at line ' + (i + 1));
    out.push({ i, where: pick(v) });
  }
  return out;
}

const [cs, ce] = bounds('CHANNELS');
const [es0, ee] = bounds('CH_ES');
const enc = rows(cs, ce, v => v[1]);
const esp = rows(es0, ee, v => v);
if (enc.length !== 213 || esp.length !== 213) throw new Error('rows ' + enc.length + '/' + esp.length);

// put "· Freely N" at the end of the Freeview part of the row, in the raw line
function add(line, num) {
  let at = line.indexOf('Freeview');
  if (at < 0) {
    // no Freeview number in this row, so the Freely one goes at the end of the
    // platform list, before the note that starts with a dash
    const dash = line.indexOf(' \u2014 ');
    if (dash < 0) throw new Error('no dash: ' + line.slice(0, 60));
    return line.slice(0, dash) + ' \u00b7 Freely ' + num + line.slice(dash);
  }
  const tail = line.slice(at);
  let cut = tail.length;
  [' \u00b7 ', ' \u2014 ', '"', "'"].forEach(sep => {
    const k = tail.indexOf(sep);
    if (k >= 0 && k < cut) cut = k;
  });
  const at2 = at + cut;
  return line.slice(0, at2) + ' \u00b7 Freely ' + num + line.slice(at2);
}

const report = [];
M.forEach(([idx, en, es]) => {
  const a = enc[idx], b = esp[idx];
  if (/Freely/.test(a.where)) throw new Error('already has Freely: ' + idx);
  lines[a.i] = add(lines[a.i], en);
  lines[b.i] = add(lines[b.i], es);
  if (idx < 6 || idx === 17 || idx === 140) {
    report.push('  ' + idx + ' EN: ' + eval(lines[a.i].trim().replace(/,$/, ''))[1]);
    report.push('  ' + idx + ' ES: ' + eval(lines[b.i].trim().replace(/,$/, '')));
  }
});
fs.writeFileSync(path, lines.join('\n'));
console.log('rows changed:', M.length);
console.log(report.join('\n'));
