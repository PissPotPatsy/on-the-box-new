// Look up UK (GB) streaming offers on JustWatch for women-led series candidates.
import fs from 'fs';

const CANDIDATES = [
  ['Mare of Easttown', 2021, 'tv'],
  ['Big Little Lies', 2017, 'tv'],
  ['Sharp Objects', 2018, 'tv'],
  ['Unbelievable', 2019, 'tv'],
  ['Dead to Me', 2019, 'tv'],
  ['Russian Doll', 2019, 'tv'],
  ['Bad Sisters', 2022, 'tv'],
  ['The Marvelous Mrs. Maisel', 2017, 'tv'],
  ['I May Destroy You', 2020, 'tv'],
  ['Hacks', 2021, 'tv'],
  ['The Diplomat', 2023, 'tv'],
  ['Orange Is the New Black', 2013, 'tv'],
  ['Call the Midwife', 2012, 'tv'],
  ['Gilmore Girls', 2000, 'tv'],
  ['Sex and the City', 1998, 'tv'],
  ['The Good Wife', 2009, 'tv'],
  ['Homeland', 2011, 'tv'],
  ['Orphan Black', 2013, 'tv'],
  ['Grace and Frankie', 2015, 'tv'],
  ['Good Girls', 2018, 'tv'],
  ['Starstruck', 2021, 'tv'],
  ['Abbott Elementary', 2021, 'tv'],
  ['Poker Face', 2023, 'tv'],
  ['Ginny & Georgia', 2021, 'tv'],
  ['The Split', 2018, 'tv'],
  ['Prime Suspect', 1991, 'tv'],
  ['Top of the Lake', 2013, 'tv'],
  ['Insecure', 2016, 'tv'],
  ['The Killing', 2007, 'tv'],
  ['Mrs America', 2020, 'tv'],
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
    if (!pick) return { title, year, kind, error: 'no match', near: edges.slice(0, 6).map(e => e.node.__typename + ':' + e.node.content?.title + ' ' + e.node.content?.originalReleaseYear) };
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
fs.writeFileSync('/tmp/jw-series-women.json', JSON.stringify(results, null, 1));
for (const r of results) {
  if (r.error) { console.log(`\n${r.title} (${r.year}) :: ${r.error}` + (r.near ? ' | near: ' + r.near.join(' ; ') : '')); continue; }
  const sub = (r.offers.FLATRATE || []).join(', ');
  const ads = (r.offers.ADS || []).join(', ');
  const free = (r.offers.FREE || []).join(', ');
  const fast = (r.offers.FAST || []).join(', ');
  console.log(`\n${r.title} (${r.year}) [${r.kind}] -> ${r.matched}`);
  console.log(`   subs: ${sub || '-'}`);
  if (ads) console.log(`   ads:  ${ads}`);
  if (free) console.log(`   free: ${free}`);
  if (fast) console.log(`   fast: ${fast}`);
}
