// Audit the remaining services on every catalogue row against JustWatch GB.
// Fetches all UK offers once per title, then compares each page label.
// Usage: node tools/services-check.mjs
// Results cached in tools/services-results.json so runs can resume.
import fs from 'fs';

const CACHE = 'tools/services-results.json';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const BUY = new Set(['BUY', 'RENT']);

// page label -> predicate on a JustWatch offer
const MAP = {
  'BBC iPlayer': o => o.p === 'BBC iPlayer',
  'ITVX': o => o.p === 'ITVX',
  'Paramount+': o => ['Paramount Plus', 'Paramount Plus Premium', 'Paramount Plus Basic with Ads'].includes(o.p),
  'Apple TV': o => o.p === 'Apple TV',
  'Apple TV Store': o => o.p === 'Apple TV Store' && BUY.has(o.m),
  'Amazon Video': o => o.p === 'Amazon Video' && BUY.has(o.m),
  'Tubi': o => o.p === 'Tubi TV',
  'Plex': o => o.p === 'Plex',
  'Pluto TV': o => o.p === 'Pluto TV',
  'Rakuten TV': o => o.p === 'Rakuten TV',
  'YouTube': o => /^YouTube/.test(o.p || ''),
  'BFI Player': o => o.p === 'BFI Player',
  'MUBI': o => o.p === 'MUBI',
  'Crunchyroll': o => o.p === 'Crunchyroll',
  'Prime Video Free': o => o.p === 'Amazon Prime Video Free with Ads'
};

const html = fs.readFileSync('files/index.html', 'utf8');
const start = html.indexOf('const TITLES = [');
const end = html.indexOf('\n];', start);
const TITLES = new Function('return ' + html.slice(start + 'const TITLES = '.length, end + 2))();

let cache = {};
if (fs.existsSync(CACHE)) { try { cache = JSON.parse(fs.readFileSync(CACHE, 'utf8')); } catch { cache = {}; } }

const QUERY = `query($q:String!){popularTitles(country:GB,filter:{searchQuery:$q},first:8){edges{node{__typename ... on MovieOrShow{content(country:GB,language:"en"){title originalReleaseYear fullPath} offers(country:GB,platform:WEB){monetizationType standardWebURL package{clearName}}}}}}}`;

async function jw(t) {
  const res = await fetch('https://apis.justwatch.com/graphql', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'user-agent': UA },
    body: JSON.stringify({ query: QUERY, variables: { q: t.t } }),
    signal: AbortSignal.timeout(20000)
  });
  if (!res.ok) throw new Error('JW HTTP ' + res.status);
  const j = await res.json();
  const edges = j?.data?.popularTitles?.edges || [];
  const cands = edges.map(e => ({
    type: e.node.__typename,
    title: e.node.content?.title,
    year: e.node.content?.originalReleaseYear,
    path: e.node.content?.fullPath,
    offers: [...new Set((e.node.offers || []).map(o => o.package?.clearName + '|' + o.monetizationType + '|' + (o.standardWebURL || '')))]
  }));
  const exact = cands.find(c => c.title && c.title.toLowerCase() === t.t.toLowerCase() && Math.abs((c.year || 0) - t.y) <= 2);
  return { cands, exact };
}

const queue = TITLES.filter(t => !cache[t.t]);
console.log(`catalogue ${TITLES.length}, to fetch ${queue.length}`);

let done = 0;
const workers = Array.from({ length: 5 }, async (_, w) => {
  for (let k = w; k < queue.length; k += 5) {
    const t = queue[k];
    try { cache[t.t] = await jw(t); }
    catch (e) { cache[t.t] = { error: String(e.message || e) }; }
    done++;
    if (done % 25 === 0) { fs.writeFileSync(CACHE, JSON.stringify(cache)); console.log('fetched', done); }
    await new Promise(r => setTimeout(r, 60));
  }
});
await Promise.all(workers);
fs.writeFileSync(CACHE, JSON.stringify(cache));

const parse = ex => (ex ? ex.offers.map(s => { const [p, m, u] = s.split('|'); return { p, m, u }; }) : []);

for (const [label, pred] of Object.entries(MAP)) {
  const add = [], rem = [];
  for (const t of TITLES) {
    const c = cache[t.t] || {};
    if (c.error) continue;
    const offers = parse(c.exact);
    const has = t.s.some(x => x === label || (label === 'Channel 4' && x.startsWith('Channel 4')));
    const hits = offers.filter(pred);
    if (hits.length && !has) add.push(t.t);
    if (!hits.length && has) rem.push(t.t + ' (' + (c.exact ? c.exact.title + ' ' + c.exact.year : 'no match') + ')');
  }
  console.log(`\n=== ${label}: ${add.length} to add, ${rem.length} to remove`);
  if (add.length) console.log('  ADD: ' + add.join(' | '));
  if (rem.length) console.log('  REMOVE: ' + rem.join(' | '));
}
