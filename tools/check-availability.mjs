// Compares the services and 18 ratings on each title with JustWatch UK and prints what differs.
// Shops (Apple TV Store, Rakuten TV) are only suggested when a title has nowhere else.
// It never changes the data. JustWatch misses things (it once "lost" The Chase, which
// ITVX was still showing), so check the service's own site before you remove anything.
//
//   npm run availability                      every title
//   npm run availability -- "Dune" "Heat"     only these
import { load } from './build.mjs';

const QUERY = `query($q:String!){popularTitles(country:GB,filter:{searchQuery:$q},first:8){edges{node{__typename ... on MovieOrShow{content(country:GB,language:"en"){title originalReleaseYear ageCertification} offers(country:GB,platform:WEB){monetizationType package{clearName}}}}}}}`;
const NAMES = {
  'BBC iPlayer': ['BBC iPlayer'], 'ITVX': ['ITVX'], 'Channel 4': ['Channel 4'], '5': ['Channel 5', 'My5', '5'], 'U': ['U', 'UKTV Play'],
  'Tubi': ['Tubi TV'], 'Plex': ['Plex'], 'Pluto TV': ['Pluto TV'], 'YouTube': ['YouTube', 'YouTube Free'], 'Prime Video Free': ['Amazon Prime Video Free with Ads'],
  'Prime Video': ['Amazon Prime Video', 'Amazon Prime Video with Ads'], 'Netflix': ['Netflix', 'Netflix Standard with Ads', 'Netflix Kids'], 'Disney+': ['Disney Plus'],
  'HBO Max': ['HBO Max'], 'NOW': ['Now TV', 'NOW'], 'NOW (Sky Cinema)': ['Now TV Cinema', 'NOW Cinema'], 'Paramount+': ['Paramount Plus', 'Paramount Plus Premium', 'Paramount Plus Basic with Ads'],
  'Apple TV': ['Apple TV', 'Apple TV Plus'], 'Apple TV Store': ['Apple TV Store'], 'Rakuten TV': ['Rakuten TV'], 'MUBI': ['MUBI'], 'BFI Player': ['BFI Player'], 'Crunchyroll': ['Crunchyroll'], 'Shudder': ['Shudder']
};
const label = {};
for (const [ours, theirs] of Object.entries(NAMES)) for (const n of theirs) label[n.toLowerCase()] = ours;
const plain = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

async function look(title) {
  const res = await fetch('https://apis.justwatch.com/graphql', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ query: QUERY, variables: { q: title.t } }), signal: AbortSignal.timeout(20000)
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const edges = (await res.json())?.data?.popularTitles?.edges || [];
  const type = title.k === 'movie' ? 'Movie' : 'Show';
  const hit = edges.map(e => e.node).find(n => n.__typename === type && plain(n.content?.title) === plain(title.t) && Math.abs((n.content?.originalReleaseYear || 0) - title.y) <= 1);
  if (!hit) return null;
  const names = l => [...new Set(l.map(o => label[(o.package?.clearName || '').toLowerCase()]).filter(Boolean))];
  const all = names(hit.offers || []), stream = names((hit.offers || []).filter(o => ['FLATRATE', 'FREE', 'ADS'].includes(o.monetizationType)));
  return { all, stream, age: hit.content.ageCertification };
}

const only = process.argv.slice(2).map(plain);
const list = load().titles.filter(t => !only.length || only.includes(plain(t.t)));
let asked = 0, failed = 0;
const queue = list.slice();
await Promise.all([1, 2, 3].map(async () => {
  for (let t; (t = queue.shift());) {
    try {
      const found = await look(t), name = `${t.t} (${t.y})`;
      if (!found) console.log(`?  ${name}: not found on JustWatch`);
      else {
        const add = (t.s.length ? found.stream : found.all).filter(n => !t.s.includes(n)), gone = t.s.filter(n => !found.all.includes(n));
        if (add.length) console.log(`+  ${name}: may also be on ${add.join(', ')}`);
        if (gone.length) console.log(`-  ${name}: not listed on ${gone.join(', ')}${gone.length === t.s.length ? '  << its only service: check by hand' : ''}`);
        if (found.age === '18' && t.r !== 18) console.log(`18 ${name}: rated 18 there, no 18 badge here`);
      }
      asked++;
    } catch (e) { failed++; console.log(`!  ${t.t}: ${e.message}`); if (failed > 5 && !asked) { console.error('JustWatch is not answering.'); process.exit(1); } }
    await new Promise(r => setTimeout(r, 500));
  }
}));
console.log(`\nchecked ${asked} of ${list.length}. Nothing was changed.`);
