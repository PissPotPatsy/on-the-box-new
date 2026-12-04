// Look up UK (GB) streaming offers on JustWatch for a list of candidate titles.
import fs from 'fs';

const CANDIDATES = [
  ['Kill Bill: Vol. 1', 2003, 'movie'],
  ['The Silence of the Lambs', 1991, 'movie'],
  ['Erin Brockovich', 2000, 'movie'],
  ['Million Dollar Baby', 2004, 'movie'],
  ['The Devil Wears Prada', 2006, 'movie'],
  ['Legally Blonde', 2001, 'movie'],
  ['Mean Girls', 2004, 'movie'],
  ['Bridesmaids', 2011, 'movie'],
  ['Hidden Figures', 2016, 'movie'],
  ['Little Women', 2019, 'movie'],
  ['Lady Bird', 2017, 'movie'],
  ['Promising Young Woman', 2020, 'movie'],
  ['Nomadland', 2020, 'movie'],
  ['The Favourite', 2018, 'movie'],
  ['T\u00e1r', 2022, 'movie'],
  ['CODA', 2021, 'movie'],
];

const QUERY = `query($q:String!){popularTitles(country:GB,filter:{searchQuery:$q},first:8){edges{node{__typename ... on MovieOrShow{content(country:GB,language:"en"){title originalReleaseYear fullPath} offers(country:GB,platform:WEB){monetizationType package{clearName}}}}}}}`;

const norm = s => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');

async function look([title, year, kind]) {
  try {
    const res = await fetch('https://apis.justwatch.com/graphql', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
      },
      body: JSON.stringify({ query: QUERY, variables: { q: title } }),
      signal: AbortSignal.timeout(25000),
    });
    if (!res.ok) return { title, year, kind, error: 'HTTP ' + res.status };
    const j = await res.json();
    const edges = j?.data?.popularTitles?.edges || [];
    const want = kind === 'movie' ? 'Movie' : 'Show';
    const pick = edges.find(e => e.node.__typename === want && norm(e.node.content?.title) === norm(title) && e.node.content?.originalReleaseYear === year)
      || edges.find(e => e.node.__typename === want && norm(e.node.content?.title) === norm(title))
      || null;
    if (!pick) return { title, year, kind, error: 'no match', near: edges.slice(0, 5).map(e => e.node.__typename + ':' + e.node.content?.title + ' ' + e.node.content?.originalReleaseYear) };
    const offers = (pick.node.offers || []);
    const byType = {};
    for (const o of offers) {
      const p = o.package?.clearName || '?';
      (byType[o.monetizationType] = byType[o.monetizationType] || new Set()).add(p);
    }
    const out = {};
    for (const k of Object.keys(byType)) out[k] = [...byType[k]];
    return { title, year, kind, matched: pick.node.content?.title + ' ' + pick.node.content?.originalReleaseYear, path: pick.node.content?.fullPath, offers: out };
  } catch (e) {
    return { title, year, kind, error: String(e.message || e) };
  }
}

const results = [];
for (let i = 0; i < CANDIDATES.length; i += 4) {
  const batch = CANDIDATES.slice(i, i + 4);
  results.push(...await Promise.all(batch.map(look)));
  await new Promise(r => setTimeout(r, 120));
}
fs.writeFileSync('/tmp/jw-women1.json', JSON.stringify(results, null, 1));
for (const r of results) {
  if (r.error) { console.log(`\n${r.title} (${r.year}) :: ${r.error}` + (r.near ? ' | near: ' + r.near.join(' ; ') : '')); continue; }
  const sub = (r.offers.FLATRATE || []).join(', ');
  const ads = (r.offers.ADS || []).join(', ');
  const free = (r.offers.FREE || []).join(', ');
  const fast = (r.offers.FAST || []).join(', ');
  console.log(`\n${r.title} (${r.year}) [${r.kind}]`);
  console.log(`   subs: ${sub || '-'}`);
  if (ads) console.log(`   ads:  ${ads}`);
  if (free) console.log(`   free: ${free}`);
  if (fast) console.log(`   fast: ${fast}`);
}
