// Make the free tag the last part of the line on the rows that still put
// "free" / "gratis" in the middle. Each new line is written whole, so the check
// is: the old line must be found exactly once.
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'files', 'index.html');
let text = fs.readFileSync(file, 'utf8');

const jobs = [
  // [row name, old English detail, new English detail, old Spanish detail, new Spanish detail]
  ['STV (Central East, Central West & North)',
    'Freeview 3 & 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 (111 in some areas) — Scotland only, free; STV+1 on Freeview 35 and Virgin 303',
    'Freeview 3 & 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 (111 in some areas) · STV+1 on Freeview 35 and Virgin 303 — free, Scotland only',
    'Freeview 3 y 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 (111 en algunas zonas) — solo en Escocia, gratis; STV+1 en Freeview 35 y Virgin 303',
    'Freeview 3 y 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 (111 en algunas zonas) · STV+1 en Freeview 35 y Virgin 303 — gratis, solo en Escocia'],
  ['UTV',
    'Freeview 3 & 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 — Northern Ireland only, free; UTV+1 on Freeview 35 and Virgin 303',
    'Freeview 3 & 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 · UTV+1 on Freeview 35 and Virgin 303 — free, Northern Ireland only',
    'Freeview 3 y 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 — solo en Irlanda del Norte, gratis; UTV+1 en Freeview 35 y Virgin 303',
    'Freeview 3 y 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 · UTV+1 en Freeview 35 y Virgin 303 — gratis, solo en Irlanda del Norte'],
  ['U&Dave',
    'Freeview 19 · Freely 19 · Sky 111 · Sky Glass/Stream 130 · Virgin 127 · Freesat 157 — free · U app',
    'Freeview 19 · Freely 19 · Sky 111 · Sky Glass/Stream 130 · Virgin 127 · Freesat 157 · U app — free',
    'Freeview 19 · Freely 19 · Sky 111 · Sky Glass/Stream 130 · Virgin 127 · Freesat 157 — gratis · app U',
    'Freeview 19 · Freely 19 · Sky 111 · Sky Glass/Stream 130 · Virgin 127 · Freesat 157 · app\u00A0U — gratis'],
  ['U&DaveJaVu',
    'Freeview 74 (not every transmitter carries it) · Freely 259 · Sky 211 (212 in Wales) · Virgin 327 — free; not on Sky Glass/Stream or Freesat',
    'Freeview 74 (not every transmitter carries it) · Freely 259 · Sky 211 (212 in Wales) · Virgin 327 · not on Sky Glass/Stream or Freesat — free',
    'Freeview 74 (no en todas las zonas) · Freely 259 · Sky 211 (212 en Gales) · Virgin 327 — gratis; no está en Sky Glass/Stream ni en Freesat',
    'Freeview 74 (no en todas las zonas) · Freely 259 · Sky 211 (212 en Gales) · Virgin 327 · no está en Sky Glass/Stream ni en Freesat — gratis'],
  ['U&Drama',
    'Freeview 20 · Freely 20 · Sky 143 · Freesat 158 · Virgin 116 — free · U app',
    'Freeview 20 · Freely 20 · Sky 143 · Freesat 158 · Virgin 116 · U app — free',
    'Freeview 20 · Freely 20 · Sky 143 · Freesat 158 · Virgin 116 — gratis · app U',
    'Freeview 20 · Freely 20 · Sky 143 · Freesat 158 · Virgin 116 · app\u00A0U — gratis'],
  ['U&W',
    'Freeview 25 · Freely 28 · Sky 132 (133 in Scotland) · Sky Glass/Stream 131 · Virgin 125 · Freesat 156 — free · U app',
    'Freeview 25 · Freely 28 · Sky 132 (133 in Scotland) · Sky Glass/Stream 131 · Virgin 125 · Freesat 156 · U app — free',
    'Freeview 25 · Freely 28 · Sky 132 (133 en Escocia) · Sky Glass/Stream 131 · Virgin 125 · Freesat 156 — gratis · app U',
    'Freeview 25 · Freely 28 · Sky 132 (133 en Escocia) · Sky Glass/Stream 131 · Virgin 125 · Freesat 156 · app\u00A0U — gratis'],
  ['U&Yesterday',
    'Freeview 27 · Freely 27 · Sky 155 · Sky Glass/Stream 133 (161 in Scotland) · Virgin 129 · Freesat 159 — free · U app',
    'Freeview 27 · Freely 27 · Sky 155 · Sky Glass/Stream 133 (161 in Scotland) · Virgin 129 · Freesat 159 · U app — free',
    'Freeview 27 · Freely 27 · Sky 155 · Sky Glass/Stream 133 (161 en Escocia) · Virgin 129 · Freesat 159 — gratis · app U',
    'Freeview 27 · Freely 27 · Sky 155 · Sky Glass/Stream 133 (161 en Escocia) · Virgin 129 · Freesat 159 · app\u00A0U — gratis'],
  ['QVC',
    'Freeview 16 · Freely 451 · Sky 660 · Sky Glass/Stream 601 · Virgin 740 · Freesat 800 — free shopping; QVC Beauty on 663, 603, 741 and 801, QVC Style on 664, 602, 742 and 803',
    'Freeview 16 · Freely 451 · Sky 660 · Sky Glass/Stream 601 · Virgin 740 · Freesat 800 · QVC Beauty on 663, 603, 741 and 801, QVC Style on 664, 602, 742 and 803 · shopping channel — free',
    'Freeview 16 · Freely 451 · Sky 660 · Sky Glass/Stream 601 · Virgin 740 · Freesat 800 — compras gratis; QVC Beauty en 663, 603, 741 y 801, QVC Style en 664, 602, 742 y 803',
    'Freeview 16 · Freely 451 · Sky 660 · Sky Glass/Stream 601 · Virgin 740 · Freesat 800 · QVC Beauty en 663, 603, 741 y 801, QVC Style en 664, 602, 742 y 803 · canal de compras — gratis'],
  ['TJC',
    'Freeview 22 · Freely 452 (aerial) · Sky 662 · Virgin 757 · Freesat 809 — free shopping',
    'Freeview 22 · Freely 452 (aerial) · Sky 662 · Virgin 757 · Freesat 809 · shopping channel — free',
    'Freeview 22 · Freely 452 (solo por antena) · Sky 662 · Virgin 757 · Freesat 809 — compras gratis',
    'Freeview 22 · Freely 452 (solo por antena) · Sky 662 · Virgin 757 · Freesat 809 · canal de compras — gratis'],
  ['Gemporia',
    'Freeview 45 · Freely 454 · Sky 665 · Virgin 755 · Freesat 805 — free shopping',
    'Freeview 45 · Freely 454 · Sky 665 · Virgin 755 · Freesat 805 · shopping channel — free',
    'Freeview 45 · Freely 454 · Sky 665 · Virgin 755 · Freesat 805 — compras gratis',
    'Freeview 45 · Freely 454 · Sky 665 · Virgin 755 · Freesat 805 · canal de compras — gratis'],
  ['HobbyMaker',
    'Freeview 73 · Freely 456 · Sky 670 · Virgin 754 · Freesat 806 — free shopping',
    'Freeview 73 · Freely 456 · Sky 670 · Virgin 754 · Freesat 806 · shopping channel — free',
    'Freeview 73 · Freely 456 · Sky 670 · Virgin 754 · Freesat 806 — compras gratis',
    'Freeview 73 · Freely 456 · Sky 670 · Virgin 754 · Freesat 806 · canal de compras — gratis'],
  ['Must Have Ideas',
    'Freeview 96 · Freely 463 (aerial) · Sky 661 · Freesat 814 — free shopping',
    'Freeview 96 · Freely 463 (aerial) · Sky 661 · Freesat 814 · shopping channel — free',
    'Freeview 96 · Freely 463 (solo por antena) · Sky 661 · Freesat 814 — compras gratis',
    'Freeview 96 · Freely 463 (solo por antena) · Sky 661 · Freesat 814 · canal de compras — gratis'],
  ['Ideal World',
    'Freeview 51 (7am–midnight only) · Freely 455 (aerial) · Sky 668 · Freesat 810 — free shopping',
    'Freeview 51 (7am–midnight only) · Freely 455 (aerial) · Sky 668 · Freesat 810 · shopping channel — free',
    'Freeview 51 (solo de 7:00 a medianoche) · Freely 455 (solo por antena) · Sky 668 · Freesat 810 — compras gratis',
    'Freeview 51 (solo de 7:00 a medianoche) · Freely 455 (solo por antena) · Sky 668 · Freesat 810 · canal de compras — gratis'],
];

const norm = s => s.replace(/[\u00A0\u2007\u202F]/g, ' ').replace(/\\u00A0/g, ' ');

const lines = text.split('\n');
for (const [name, oldEn, newEn, oldEs, newEs] of jobs) {
  const enPrefix = '["' + name + '", "';
  const enIdx = lines.findIndex(l => norm(l.trim()).startsWith(enPrefix));
  if (enIdx < 0) throw new Error('English line missing for ' + name);
  const enLine = lines[enIdx];
  const openAt = enLine.indexOf('"', enLine.indexOf('"' + name + '"') + name.length + 2);
  const closeAt = enLine.indexOf('",', openAt);
  if (closeAt < 0) throw new Error('English closing quote missing for ' + name);
  const oldEnInFile = norm(enLine.slice(openAt + 1, closeAt));
  if (oldEnInFile !== norm(oldEn)) throw new Error('English text differs for ' + name + ':\n  file: ' + oldEnInFile);
  lines[enIdx] = enLine.slice(0, openAt + 1) + newEn + enLine.slice(closeAt);

  const esNeedle = norm(oldEs);
  const esIdx = lines.findIndex(l => {
    const t = norm(l.trim());
    return (t === '"' + esNeedle + '",' || t === '"' + esNeedle + '"');
  });
  if (esIdx < 0) throw new Error('Spanish line missing for ' + name);
  const esIndent = lines[esIdx].slice(0, lines[esIdx].length - lines[esIdx].trimStart().length);
  lines[esIdx] = esIndent + '"' + newEs + '",';
  console.log('ok', name);
}
fs.writeFileSync(file, lines.join('\n'));
console.log('rows changed:', jobs.length);
