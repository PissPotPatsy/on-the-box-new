// Check every catalogue row's Netflix UK availability.
// Netflix does not publish per-country rights windows (its title pages are
// IP-gated and report "not available" from outside the UK), so this uses
// JustWatch GB - the page's cited source - and records the netflix.com id
// so each mismatch can be checked individually.
// Usage: node tools/netflix-check.mjs
// Results cached in tools/netflix-results.json so runs can resume.
import fs from 'fs';

const CACHE = 'tools/netflix-results.json';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const NETFLIX_PKGS = new Set(['Netflix', 'Netflix Standard with Ads', 'Netflix Kids']);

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
    netflix: [...new Set((e.node.offers || []).filter(o => NETFLIX_PKGS.has(o.package?.clearName)).map(o => o.standardWebURL))]
  }));
  const want = t.k === 'tv' ? 'Show' : 'Movie';
  const exact = cands.find(c => c.title && c.title.toLowerCase() === t.t.toLowerCase() && Math.abs((c.year || 0) - t.y) <= 2 && (want === 'Movie' ? c.type !== 'Show' : true));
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
const rows = TITLES.map(t => ({ t, has: t.s.includes('Netflix'), c: cache[t.t] || {} }));
for (const r of rows) {
  if (r.c.error) { unclear.push(r.t.t + ':' + r.c.error); continue; }
  const exact = r.c.exact;
  const nf = exact ? exact.netflix : [];
  if (nf.length && !r.has) add.push(r.t.t + ' -> ' + nf[0]);
  if (!nf.length && r.has) remove.push(r.t.t + ' (' + (exact ? exact.title + ' ' + exact.year : 'no match') + ')');
}
console.log('\nADD Netflix (' + add.length + '):\n' + add.join('\n'));
console.log('\nREMOVE Netflix (' + remove.length + '):\n' + remove.join('\n'));
console.log('\nunclear (' + unclear.length + '):\n' + unclear.join('\n'));
