// Repair rows the automatic pass handled badly, and put the region note ahead
// of the +1 numbers on STV and UTV so the line ends with the tag.
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'files', 'index.html');
const text = fs.readFileSync(file, 'utf8');
const norm = s => s.replace(/[\u00A0\u2007\u202F]/g, ' ').replace(/\\u00A0/g, ' ');
const lines = text.split('\n');

const jobs = [
  ['Sky Arts',
    'Freeview 36 · Freely 24 (aerial) · Sky 122 · Sky Glass/Stream 112 · Virgin 123 · Freesat 143 ·  on Freeview and satellite · also on NOW Entertainment — free',
    'Freeview 36 · Freely 24 (aerial) · Sky 122 · Sky Glass/Stream 112 · Virgin 123 · Freesat 143 — free on Freeview and satellite · also on NOW Entertainment',
    'Freeview 36 · Freely 24 (solo por antena) · Sky 122 · Sky Glass/Stream 112 · Virgin 123 · Freesat 143 ·  en Freeview y satélite · también en NOW Entertainment — gratis',
    'Freeview 36 · Freely 24 (solo por antena) · Sky 122 · Sky Glass/Stream 112 · Virgin 123 · Freesat 143 — gratis en Freeview y satélite · también en NOW Entertainment'],
  ['Sky Mix',
    'Freeview 11 · Freely 23 (aerial) · Sky 151 · Sky Glass/Stream 158 · Virgin 156 · Freesat 141 ·  on Freeview and satellite — free',
    'Freeview 11 · Freely 23 (aerial) · Sky 151 · Sky Glass/Stream 158 · Virgin 156 · Freesat 141 — free on Freeview and satellite',
    'Freeview 11 · Freely 23 (solo por antena) · Sky 151 · Sky Glass/Stream 158 · Virgin 156 · Freesat 141 ·  en Freeview y satélite — gratis',
    'Freeview 11 · Freely 23 (solo por antena) · Sky 151 · Sky Glass/Stream 158 · Virgin 156 · Freesat 141 — gratis en Freeview y satélite'],
  ['wedotv Movies UK',
    'Freeview 98 · Freely 143 · streamed: a portal of free films and series — free',
    'Freeview 98 · Freely 143 · streamed: a portal of films and series — free',
    'Freeview 98 · Freely 143 · en streaming: un portal de películas y series gratis — gratis',
    'Freeview 98 · Freely 143 · en streaming: un portal de películas y series — gratis'],
  ['STV (Central East, Central West & North)',
    'Freeview 3 & 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 (111 in some areas) · STV+1 on Freeview 35 and Virgin 303 · Scotland only — free',
    'Freeview 3 & 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 (111 in some areas) · Scotland only · STV+1 on Freeview 35 and Virgin 303 — free',
    'Freeview 3 y 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 (111 en algunas zonas) · STV+1 en Freeview 35 y Virgin 303 · solo en Escocia — gratis',
    'Freeview 3 y 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 (111 en algunas zonas) · solo en Escocia · STV+1 en Freeview 35 y Virgin 303 — gratis'],
  ['UTV',
    'Freeview 3 & 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 · UTV+1 on Freeview 35 and Virgin 303 · Northern Ireland only — free',
    'Freeview 3 & 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 · Northern Ireland only · UTV+1 on Freeview 35 and Virgin 303 — free',
    'Freeview 3 y 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 · UTV+1 en Freeview 35 y Virgin 303 · solo en Irlanda del Norte — gratis',
    'Freeview 3 y 103 HD · Freely 3 · Sky 103 · Sky Glass/Stream 103 · Virgin 103 · Freesat 103 · solo en Irlanda del Norte · UTV+1 en Freeview 35 y Virgin 303 — gratis'],
];

for (const [name, oldEn, newEn, oldEs, newEs] of jobs) {
  const enIdx = lines.findIndex(l => norm(l.trim()).startsWith('["' + name + '", "'));
  if (enIdx < 0) throw new Error('no English line for ' + name);
  const line = lines[enIdx];
  const q1 = line.indexOf('"', line.indexOf('"' + name + '"') + name.length + 2);
  const q2 = line.indexOf('",', q1);
  if (norm(line.slice(q1 + 1, q2)) !== norm(oldEn)) throw new Error('English text differs for ' + name + ':\n' + norm(line.slice(q1 + 1, q2)));
  lines[enIdx] = line.slice(0, q1 + 1) + newEn + line.slice(q2);

  const esIdx = lines.findIndex(l => norm(l.trim()) === '"' + norm(oldEs) + '",');
  if (esIdx < 0) throw new Error('no Spanish line for ' + name);
  const indent = lines[esIdx].slice(0, lines[esIdx].length - lines[esIdx].trimStart().length);
  lines[esIdx] = indent + '"' + newEs + '",';
  console.log('ok', name);
}
fs.writeFileSync(file, lines.join('\n'));
console.log('fixed', jobs.length);
