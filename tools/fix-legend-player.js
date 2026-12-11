// Adds the missing Freely number for Legend and stops the Great! Player row
// saying "(aerial)" and "streamed" together. Both languages.
// Some rows have a no-break space after the em dash and some have a plain
// space, so the patterns accept either.
const fs = require('fs');

const SRC = 'files/index.html';
let html = fs.readFileSync(SRC, 'utf8');

const D = '\u2014[ \u00a0]'; // em dash + either kind of space

const edits = [
  // Legend: has no Freely number at all (38 on freely.co.uk)
  {
    from: /"Legend", "Freeview 41 · Sky 148/g,
    to: '"Legend", "Freeview 41 · Freely 38 · Sky 148',
  },
  {
    from: new RegExp('Freeview 41 · Sky 148 · Sky Glass/Stream 156 · Virgin 149 · Freesat 137 ' + D + 'gratis', 'g'),
    to: 'Freeview 41 · Freely 38 · Sky 148 · Sky Glass/Stream 156 · Virgin 149 · Freesat 137 \u2014\u00a0gratis',
  },
  // Great! Player: aerial and streamed on the same line
  {
    from: new RegExp('Freeview 62 · Freely 265 \\(aerial\\) ' + D + 'free, streamed: catch-up and box sets', 'g'),
    to: 'Freeview 62 (streamed) · Freely 265 (aerial) \u2014 free, catch-up and box sets',
  },
  {
    from: new RegExp('Freeview 62 · Freely 265 \\(solo por antena\\) ' + D + 'gratis, en streaming: programas ya emitidos y series completas', 'g'),
    to: 'Freeview 62 (en streaming) · Freely 265 (solo por antena) \u2014 gratis, programas ya emitidos y series completas',
  },
];

for (const { from, to } of edits) {
  const hits = html.match(from);
  const n = hits ? hits.length : 0;
  if (n !== 1) {
    console.error('FAIL:', n, 'matches for', from);
    process.exit(1);
  }
  html = html.replace(from, to);
}

fs.writeFileSync(SRC, html);
for (const p of ['files/on-the-box.html', 'site/public/index.html']) {
  fs.writeFileSync(p, html);
}

// changelog
const en = [
  '- Legend now shows its Freely number, 38.',
  '- The Great! Player row no longer says aerial and streamed on one line.',
];
const enTxt = fs.readFileSync('site/README.txt', 'utf8').replace(/\s*$/, '\n');
fs.writeFileSync('site/README.txt', enTxt + en.join('\n') + '\n');

const es = [
  '- Legend ya muestra su número de Freely: el 38.',
  '- La fila de Great! Player ya no dice «solo por antena» y streaming a la vez.',
];
const esTxt = fs.readFileSync('site/README-es.txt', 'utf8').replace(/\s*$/, '\n');
fs.writeFileSync('site/README-es.txt', esTxt + es.join('\n') + '\n');

console.log('ok');
