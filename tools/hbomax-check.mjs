// Check every catalogue row against HBO Max UK's own rights data.
// Step 1: JustWatch GB gives the HBO Max (UK) offer URL, which carries the HBO Max ID.
// Step 2: Fetch that hbomax.com/gb/en page and read pageLocales.windows["gb/en"],
//         the UK offering window embedded by HBO Max.
// Usage: node tools/hbomax-check.mjs
// Results cached in tools/hbomax-results.json so runs can resume.
import fs from 'fs';

const CACHE = 'tools/hbomax-results.json';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const TODAY = new Date().toISOString();

const html = fs.readFileSync('files/index.html', 'utf8');
const start = html.indexOf('const TITLES = [');
const end = html.indexOf('\n];', start);
const TITLES = new Function('return ' + html.slice(start + 'const TITLES = '.length, end + 2))();

let cache = {};
if (fs.existsSync(CACHE)) { try { cache = JSON.parse(fs.readFileSync(CACHE, 'utf8')); } catch { cache = {}; } }

const QUERY = `query($q:String!){popularTitles(country:GB,filter:{searchQuery:$q},first:4){edges{node{__typename ... on MovieOrShow{content(country:GB,language:"en"){title originalReleaseYear fullPath} offers(country:GB,platform:WEB){monetizationType standardWebURL package{clearName}}}}}}}`;

function pickNode(edges, t) {
  if (!edges.length) return null;
  const exact = edges.find(e => {
    const c = e.node.content || {};
    return c.title && c.title.toLowerCase() === t.t.toLowerCase() && Math.abs((c.originalReleaseYear || 0) - t.y) <= 2;
  });
  return exact || edges[0];
}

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
  const node = pickNode(edges, t);
  const content = node?.node?.content || {};
  const offers = (node?.node?.offers || []).filter(o => o.package?.clearName === 'HBO Max');
  return { matched: content.title, year: content.originalReleaseYear, path: content.fullPath, urls: [...new Set(offers.map(o => o.standardWebURL))] };
}

async function hbomaxWindow(url) {
  const res = await fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(30000) });
  const body = await res.text();
  if (!res.ok) return { error: 'HTTP ' + res.status };
  const m = body.match(/<script[^>]*id="__DOTCOM_GEO__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) return { error: 'no geo block' };
  let geo;
  try { geo = JSON.parse(m[1]); } catch { return { error: 'geo parse' }; }
  const w = geo?.pageLocales?.windows?.['gb/en'] || null;
  const title = (body.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  return { window: w, hbomaxTitle: title };
}

const queue = TITLES.filter(t => !cache[t.t]);
console.log(`catalogue ${TITLES.length}, to fetch ${queue.length}`);

let done = 0;
const workers = Array.from({ length: 5 }, async (_, w) => {
  for (let k = w; k < queue.length; k += 5) {
    const t = queue[k];
    try {
      const j = await jw(t);
      let out = { jw: j };
      if (j.urls.length) {
        const u = j.urls[0];
        out.hbomax = { url: u, ...(await hbomaxWindow(u)) };
        if (j.urls.length > 1) {
          out.alt = [];
          for (const extra of j.urls.slice(1)) out.alt.push({ url: extra, ...(await hbomaxWindow(extra)) });
        }
      }
      cache[t.t] = out;
    } catch (e) {
      cache[t.t] = { error: String(e.message || e) };
    }
    done++;
    if (done % 15 === 0) { fs.writeFileSync(CACHE, JSON.stringify(cache)); console.log('fetched', done); }
    await new Promise(r => setTimeout(r, 60));
  }
});
await Promise.all(workers);
fs.writeFileSync(CACHE, JSON.stringify(cache));

const rows = TITLES.map(t => ({ t, ...(cache[t.t] || {}) }));
const live = [], expired = [], noUrl = [], errs = [];
for (const r of rows) {
  if (r.error) { errs.push(r.t + ':' + r.error); continue; }
  const w = r.hbomax?.window;
  if (!w) { noUrl.push(r.t); continue; }
  const [a, b] = w;
  if (a <= TODAY && TODAY <= b) live.push(r.t); else expired.push(r.t + ' [' + a + '..' + b + ']');
}
console.log('\nLIVE on HBO Max UK today (' + live.length + '):');
console.log(live.join(' | '));
console.log('\nexpected in window (' + expired.length + '):');
console.log(expired.join(' | '));
console.log('\nno HBO Max offer link from JW (' + noUrl.length + ')');
console.log('errors (' + errs.length + '):', errs.join(' ; '));
