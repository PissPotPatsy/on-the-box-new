// Look up UK (GB) streaming offers on JustWatch for a list of candidate titles.
import fs from 'fs';

const CANDIDATES = [
  // action / adventure films
  ['John Wick', 2014, 'movie'],
  ['Mission: Impossible - Fallout', 2018, 'movie'],
  ['The Batman', 2022, 'movie'],
  ['Casino Royale', 2006, 'movie'],
  ['Heat', 1995, 'movie'],
  ['Baby Driver', 2017, 'movie'],
  // sci-fi
  ['Blade Runner 2049', 2017, 'movie'],
  ['Ex Machina', 2014, 'movie'],
  ['The Martian', 2015, 'movie'],
  ['Children of Men', 2006, 'movie'],
  ['Tenet', 2020, 'movie'],
  ['Under the Skin', 2013, 'movie'],
  ['The Expanse', 2015, 'tv'],
  ['Fallout', 2024, 'tv'],
  ['Foundation', 2021, 'tv'],
  ['Westworld', 2016, 'tv'],
  ['Altered Carbon', 2018, 'tv'],
  // anime
  ['Vinland Saga', 2019, 'tv'],
  ['Solo Leveling', 2024, 'tv'],
  ['Dandadan', 2024, 'tv'],
  ['Delicious in Dungeon', 2024, 'tv'],
  ['Mob Psycho 100', 2016, 'tv'],
  ['Blue Lock', 2022, 'tv'],
  // women-led
  ['Wicked', 2024, 'movie'],
  ['Poor Things', 2023, 'movie'],
  ['The Substance', 2024, 'movie'],
  ['Anatomy of a Fall', 2023, 'movie'],
  ['The Handmaid\'s Tale', 2017, 'tv'],
  ['The Queen\'s Gambit', 2020, 'tv'],
  ['Maid', 2021, 'tv'],
  ['Big Little Lies', 2017, 'tv'],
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
fs.writeFileSync('/tmp/jw-candidates.json', JSON.stringify(results, null, 1));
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
