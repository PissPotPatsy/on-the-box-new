// Dumps the channel + music rows for the printable guides: /tmp/ch-guide.json
const fs = require('fs');
const path = require('path');
const h = fs.readFileSync(path.join(__dirname, '..', 'files', 'index.html'), 'utf8');

function grabArray(name) {
  const s = h.indexOf('const ' + name + ' = ');
  if (s < 0) throw new Error('no ' + name);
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

function grabObject(name) {
  const s = h.indexOf('const ' + name + ' = ');
  if (s < 0) throw new Error('no ' + name);
  const o = h.indexOf('{', s);
  let d = 0, i = o, q = null, e = false;
  for (; i < h.length; i++) {
    const c = h[i];
    if (q) { if (e) { e = false; continue; } if (c === '\\') { e = true; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '{') d++; else if (c === '}') { d--; if (d === 0) break; }
  }
  return new Function('return ' + h.slice(o, i + 1))();
}

const ch = grabArray('CHANNELS');
const chEs = grabArray('CH_ES');
const music = grabArray('MUSIC');
const musicEs = grabArray('MUSIC_ES');
const namesEs = grabObject('CH_NAME_ES');
const guide18 = grabArray('GUIDE18');
const guide18Es = grabArray('GUIDE18_ES');

if (ch.length !== chEs.length) throw new Error('row count mismatch ' + ch.length + ' / ' + chEs.length);
if (music.length !== musicEs.length) throw new Error('music count mismatch');

fs.writeFileSync('/tmp/ch-guide.json', JSON.stringify({
  ch: ch.map(r => [r[0], r[1]]),
  chEs,
  music: music.map(r => [r[0], r[1]]),
  musicEs,
  namesEs,
  guide18,
  guide18Es,
}));
console.log(`rows: ${ch.length} channels, ${music.length} music, ${Object.keys(namesEs).length} Spanish names`);
