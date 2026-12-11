// Add the end-of-row "— free" / "— gratis" tag to the seven free rows that ended bare.
// Exact-match checks: a target line must start with its expected text, and the tag
// must not already be there. Throws on any surprise.
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'files', 'index.html');
const lines = fs.readFileSync(file, 'utf8').split('\n');

const jobs = [
  // English detail strings in CHANNELS
  { n: 2079, start: '["CBBC", "',                     tag: ' — free' },
  { n: 2080, start: '["CBeebies", "',                 tag: ' — free' },
  { n: 2098, start: '["BBC News", "',                 tag: ' — free', yt: true },
  { n: 2127, start: '["TBN UK", "',                   tag: ' — free' },
  { n: 2130, start: '["Daystar", "',                  tag: ' — free' },
  { n: 2131, start: '["Revelation", "',               tag: ' — free' },
  { n: 2132, start: '["bctv (Being Catholic TV)", "', tag: ' — free' },
  // Spanish detail strings in CH_ES
  { n: 2300, start: '"BBC iPlayer (gratis) · Freeview 201–204 · Freely 351', tag: ' — gratis' },
  { n: 2301, start: '"BBC iPlayer (gratis) · Freeview 201–204 · Freely 352', tag: ' — gratis' },
  { n: 2319, start: '"iPlayer · Freeview 231 · Freely 301 · Freesat 200 · YouTube', tag: ' — gratis', yt: true },
  { n: 2348, start: '"Freeview 66 · Freely 501 (solo por antena) · Sky 582 · watch.tbn.uk', tag: ' — gratis' },
  { n: 2351, start: '"Sky 583 · Freesat 691 · Freeview 279, dentro del portal Purpose Media', tag: ' — gratis' },
  { n: 2352, start: '"Sky 581 · Freesat 692 · Freeview 266', tag: ' — gratis' },
  { n: 2353, start: '"Freeview 279, dentro del portal Purpose Media', tag: ' — gratis' },
];

for (const job of jobs) {
  const i = job.n - 1;
  const line = lines[i];
  if (line === undefined) throw new Error(`line ${job.n} missing`);
  const trimmed = line.trim();
  if (!trimmed.startsWith(job.start)) {
    throw new Error(`line ${job.n} does not start with ${JSON.stringify(job.start)}: ${trimmed}`);
  }
  if (trimmed.includes(job.tag.trim())) {
    throw new Error(`line ${job.n} already has the tag: ${trimmed}`);
  }
  if (job.yt) {
    // the row already ends with "YouTube (free)": turn that into the end tag
    const next = trimmed
      .replace(/YouTube(\\u00A0| |\u00A0)\(free\)/, 'YouTube — free')
      .replace(/YouTube(\\u00A0| |\u00A0)\(gratis\)/, 'YouTube — gratis');
    if (next === trimmed) throw new Error(`line ${job.n}: YouTube (free) not found`);
    lines[i] = line.slice(0, line.length - trimmed.length) + next;
    continue;
  }
  // insert the tag just before the quote that ends the detail string
  const idx = trimmed.indexOf('"', job.start.length);
  if (idx < 0) throw new Error(`line ${job.n}: no closing quote: ${trimmed}`);
  const next = trimmed.slice(0, idx) + job.tag + trimmed.slice(idx);
  lines[i] = line.slice(0, line.length - trimmed.length) + next;
}

fs.writeFileSync(file, lines.join('\n'));
console.log('ok: 14 rows tagged');
for (const job of jobs) console.log(job.n, lines[job.n - 1].trim());
