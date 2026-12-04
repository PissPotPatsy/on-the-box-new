// Check every catalogue row's Prime Video UK availability (included with Prime,
// not rent/buy - rentals are listed on the page as "Amazon Video").
// Netflix-style: Prime gives no public per-country rights window, so this uses
// JustWatch GB (the page's cited source) and records each mismatch for a
// manual second look.
// Usage: node tools/prime-check.mjs
// Results cached in tools/prime-results.json so runs can resume.
import fs from 'fs';

const CACHE = 'tools/prime-results.json';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const PRIME_PKGS = new Set(['Amazon Prime Video', 'Amazon Prime Video with Ads']);
const FLAT = new Set(['FLATRATE', 'FREE', 'ADS']);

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
    prime: [...new Set((e.node.offers || []).filter(o => PRIME_PKGS.has(o.package?.clearName) && FLAT.has(o.monetizationType)).map(o => o.standardWebURL))],
    amazonRent: (e.node.offers || []).some(o => o.package?.clearName === 'Amazon Video' && !FLAT.has(o.monetizationType))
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

const add = [], remove = [], unclear = [];
for (const t of TITLES) {
  const c = cache[t.t] || {};
  if (c.error) { unclear.push(t.t + ':' + c.error); continue; }
  const has = t.s.includes('Prime Video');
  const nf = c.exact ? c.exact.prime : [];
  if (nf.length && !has) add.push(t.t + ' -> ' + nf[0]);
  if (!nf.length && has) remove.push(t.t + ' (' + (c.exact ? c.exact.title + ' ' + c.exact.year : 'no match') + ')');
}
console.log('\nADD Prime Video (' + add.length + '):\n' + add.join('\n'));
console.log('\nREMOVE Prime Video (' + remove.length + '):\n' + remove.join('\n'));
console.log('\nunclear (' + unclear.length + '):\n' + unclear.join('\n'));
