// Check every catalogue row's NOW UK availability.
// The page uses two labels: "NOW (Sky Cinema)" for the Sky Cinema membership
// and "NOW" for everything else on the service.
// JustWatch GB names them "Now TV Cinema" and "Now TV".
// Usage: node tools/now-check.mjs
// Results cached in tools/now-results.json so runs can resume.
import fs from 'fs';

const CACHE = 'tools/now-results.json';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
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
  const cands = edges.map(e => {
    const offs = (e.node.offers || []).filter(o => FLAT.has(o.monetizationType));
    return {
      type: e.node.__typename,
      title: e.node.content?.title,
      year: e.node.content?.originalReleaseYear,
      path: e.node.content?.fullPath,
      cinema: [...new Set(offs.filter(o => o.package?.clearName === 'Now TV Cinema').map(o => o.standardWebURL))],
      now: [...new Set(offs.filter(o => o.package?.clearName === 'Now TV').map(o => o.standardWebURL))]
    };
  });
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

const addCinema = [], addNow = [], dropCinema = [], dropNow = [], unclear = [];
for (const t of TITLES) {
  const c = cache[t.t] || {};
  if (c.error) { unclear.push(t.t + ':' + c.error); continue; }
  const ex = c.exact;
  const hasCinema = t.s.includes('NOW (Sky Cinema)');
  const hasNow = t.s.includes('NOW') && !hasCinema;
  if (ex && ex.cinema.length && !hasCinema) addCinema.push(t.t + ' -> ' + ex.cinema[0]);
  if (ex && !ex.cinema.length && hasCinema) dropCinema.push(t.t);
  if (ex && ex.now.length && !hasNow && !hasCinema) addNow.push(t.t + ' -> ' + ex.now[0]);
  if (t.s.includes('NOW') && ex && !ex.now.length && !hasCinema) dropNow.push(t.t);
}
console.log('\nADD NOW (Sky Cinema) (' + addCinema.length + '):\n' + addCinema.join('\n'));
console.log('\nADD NOW (' + addNow.length + '):\n' + addNow.join('\n'));
console.log('\nREMOVE NOW (Sky Cinema) (' + dropCinema.length + '):\n' + dropCinema.join('\n'));
console.log('\nREMOVE NOW (' + dropNow.length + '):\n' + dropNow.join('\n'));
console.log('\nunclear (' + unclear.length + '):\n' + unclear.join('\n'));
