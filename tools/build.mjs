// Builds the site from data/ and src/. No packages needed.
//   npm run build          writes site/public/
//   npm run check          fails if site/public/ is not up to date
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { zip } from './zip.mjs';
import { liveGuide, freeGuide, adultGuide } from './guides.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const json = f => JSON.parse(read('data/' + f));

export function load() {
  return { site: json('site.json'), titles: json('titles.json'), channels: json('channels.json'), services: json('services.json'), live: json('live.json'), text: json('text.json') };
}

export function page(data) {
  const esc = v => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const parts = {
    STYLES: read('src/styles.css').trim(),
    DATA: JSON.stringify(data).replace(/</g, '\\u003c'),
    SCRIPT: (read('src/search.js') + '\n' + read('src/app.js')).trim()
  };
  return read('src/index.html')
    .replace(/\{\{t:(\w+)\}\}/g, (m, k) => { if (!data.text.en[k]) throw new Error('no text for ' + k); return esc(data.text.en[k]); })
    .replace(/\{\{(STYLES|DATA|SCRIPT)\}\}/g, (m, k) => parts[k])
    .split('{{SITE}}').join(data.site.address);
}

export function build() {
  const data = load();
  const out = new Map();
  const html = page(data);
  out.set('index.html', html);
  for (const [lang, end] of [['en', ''], ['es', '-es']]) {
    out.set(`guides/live-tv-guide${end}.html`, liveGuide(data, lang));
    out.set(`guides/free-to-watch${end}.html`, freeGuide(data, lang));
  }
  return { data, out, html };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const PUB = path.join(ROOT, 'site/public');
  const { data, out, html } = build();
  if (process.argv.includes('--check')) {
    const old = [...out].filter(([f, s]) => !fs.existsSync(path.join(PUB, f)) || fs.readFileSync(path.join(PUB, f), 'utf8') !== s).map(x => x[0]);
    if (old.length) { console.error('Out of date, run "npm run build": ' + old.join(', ')); process.exit(1); }
    console.log('site/public is up to date');
  } else {
    fs.mkdirSync(path.join(PUB, 'guides'), { recursive: true });
    for (const [f, s] of out) fs.writeFileSync(path.join(PUB, f), s);
    // only used by tools/print-guides.py to make the PDF
    fs.mkdirSync(path.join(ROOT, 'build'), { recursive: true });
    for (const lang of ['en', 'es']) fs.writeFileSync(path.join(ROOT, `build/adult-tv-guide${lang === 'es' ? '-es' : ''}.html`), adultGuide(data, lang));

    const files = [['on-the-box.html', html], ['README.txt', read('src/zip-readme.txt').split('{{SITE}}').join(data.site.address)]];
    for (const f of ['app-manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png']) files.push([f, fs.readFileSync(path.join(PUB, f))]);
    for (const f of fs.readdirSync(path.join(PUB, 'guides')).sort()) files.push(['guides/' + f, fs.readFileSync(path.join(PUB, 'guides', f))]);
    fs.writeFileSync(path.join(PUB, 'on-the-box-site.zip'), zip(files, data.site.updated));
    console.log(`built: ${data.titles.length} titles, ${data.channels.length} channels, page ${(html.length / 1024).toFixed(0)} KB`);
  }
}
