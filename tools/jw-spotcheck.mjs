// Spot-check catalogue rows against JustWatch GB.
// Usage: node tools/jw-spotcheck.mjs [sampleSize]
// Results cached in tools/jw-spot-results.json so runs can resume.
import fs from 'fs';

const SAMPLE = Number(process.argv[2] || 80);
const CACHE = 'tools/jw-spot-results.json';
const html = fs.readFileSync('files/index.html', 'utf8');
const start = html.indexOf('const TITLES = [');
const end = html.indexOf('\n];', start);
const TITLES = new Function('return ' + html.slice(start + 'const TITLES = '.length, end + 2))();

// deterministic shuffle (mulberry32) so the sample is reproducible
function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(20261202);
const idx = TITLES.map((_, i) => i);
for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
const sample = idx.slice(0, SAMPLE).sort((a, b) => a - b).map(i => ({ i, ...TITLES[i] }));

let cache = {};
if (fs.existsSync(CACHE)) { try { cache = JSON.parse(fs.readFileSync(CACHE, 'utf8')); } catch { cache = {}; } }

const QUERY = `query($q:String!){popularTitles(country:GB,filter:{searchQuery:$q},first:4){edges{node{__typename ... on MovieOrShow{content(country:GB,language:"en"){title originalReleaseYear fullPath} offers(country:GB,platform:WEB){monetizationType package{clearName}}}}}}}`;

async function fetchOne(t) {
  const key = t.t;
  if (cache[key]) return;
  try {
    const res = await fetch('https://apis.justwatch.com/graphql', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36' },
      body: JSON.stringify({ query: QUERY, variables: { q: t.t } }),
      signal: AbortSignal.timeout(20000)
    });
    if (!res.ok) { cache[key] = { error: 'HTTP ' + res.status }; return; }
    const j = await res.json();
    const edges = j?.data?.popularTitles?.edges || [];
    cache[key] = { cands: edges.map(e => ({ type: e.node.__typename, title: e.node.content?.title, year: e.node.content?.originalReleaseYear, path: e.node.content?.fullPath, offers: (e.node.offers || []).map(o => ({ m: o.monetizationType, p: o.package?.clearName })) })) };
  } catch (e) { cache[key] = { error: String(e.message || e) }; }
}

const queue = sample.filter(t => !cache[t.t]);
console.log(`sample ${sample.length}, to fetch ${queue.length}`);
let done = 0;
const workers = Array.from({ length: 6 }, async (_, w) => {
  for (let k = w; k < queue.length; k += 6) {
    await fetchOne(queue[k]);
    done++;
    if (done % 20 === 0) { fs.writeFileSync(CACHE, JSON.stringify(cache)); console.log('fetched', done); }
    await new Promise(res => setTimeout(res, 80));
  }
});
await Promise.all(workers);
fs.writeFileSync(CACHE, JSON.stringify(cache));
const errs = sample.filter(t => !cache[t.t] || cache[t.t].error);
console.log('cached:', sample.filter(t => cache[t.t] && !cache[t.t].error).length, 'errors:', errs.length);
if (errs.length) console.log('errs:', errs.map(t => t.t + ':' + (cache[t.t]?.error || 'missing')).join(' ; '));
