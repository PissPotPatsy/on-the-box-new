// Checks on the data. Run with "npm test". Each one guards against a fault that was on the site before.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { load, build } from '../tools/build.mjs';

const { search, makeEntry } = createRequire(import.meta.url)('../src/search.js');
const { titles, channels, services, live, text, site } = load();
const none = (list, why) => assert.deepEqual(list, [], why);

test('every title has a name, year, type, genre and both descriptions', () => {
  none(titles.filter(x => !(x.t && x.y > 1900 && ['movie', 'tv'].includes(x.k) && x.g && x.d.en && x.d.es && Array.isArray(x.s))).map(x => x.t));
});
test('no title is listed twice', () => {
  const seen = new Set();
  none(titles.filter(x => { const k = x.t.toLowerCase() + x.y; const dup = seen.has(k); seen.add(k); return dup; }).map(x => x.t));
});
test('every service named on a title has a web address and at least one app', () => {
  const names = new Set(titles.flatMap(x => x.s));
  for (const n of names) {
    const s = services[n]; assert.ok(s, n + ' is missing from services.json');
    const app = s.app ? services[s.app] : s;
    assert.ok(app.web && (app.ios || app.android), n + ' needs a web address and an app link');
  }
});
test('app links go to the real stores', () => {
  for (const [n, s] of Object.entries(services)) {
    if (s.ios) assert.match(s.ios, /^https:\/\/apps\.apple\.com\/gb\/app\/[^/]+\/id\d+$/, n);
    if (s.android) assert.match(s.android, /^https:\/\/play\.google\.com\/store\/apps\/details\?id=[\w.]+$/, n);
  }
});
test('titles with nowhere to watch do not creep up', () => {
  // They show "No UK service confirmed". Lower this number as they are fixed; never raise it.
  assert.ok(titles.filter(x => !x.s.length && !x.shop).length <= 10);
});
test('well-known 18s carry the 18 badge, so "Hide 18s" can hide them', () => {
  const want = ['The Silence of the Lambs', 'Taxi Driver', 'A Clockwork Orange', 'Terrifier', 'Se7en', 'Fight Club', 'Reservoir Dogs'];
  none(titles.filter(x => want.includes(x.t) && x.r !== 18).map(x => x.t));
});
test('nothing for adults can reach Kids', () => {
  const kids = titles.filter(x => x.r !== 18 && !x.notFamily && ['Kids', 'Animation'].includes(x.g)).map(x => x.t);
  none(kids.filter(n => ['Family Guy', 'Archer', 'Rick and Morty', 'South Park', 'BoJack Horseman'].includes(n)));
  none(channels.filter(c => c.kids && c.type !== 'channel').map(c => c.name.en));
});
test('unlicensed and unofficial sites are marked, explained and kept apart', () => {
  const flagged = channels.filter(c => c.type === 'flagged');
  assert.ok(flagged.length >= 11);
  none(flagged.filter(c => !(c.web && c.reason.en && c.reason.es && ['unlicensed', 'unclear'].includes(c.flag))).map(c => c.name.en));
  none(channels.filter(c => c.flag && c.type !== 'flagged').map(c => c.name.en));
  assert.equal(channels.find(c => c.id.startsWith('movy')).flag, 'unlicensed');
  const names = new Set(flagged.map(c => c.name.en));
  none([...live.noLogin, ...live.free].filter(x => names.has(x.n)).map(x => x.n), 'also listed as a normal service');
});
test('channel ids are unique, and every channel has a type and category', () => {
  assert.equal(new Set(channels.map(c => c.id)).size, channels.length);
  none(channels.filter(c => !['channel', 'service', 'site', 'notuk', 'flagged', 'adult', 'adultsite'].includes(c.type)).map(c => c.id));
  none(channels.filter(c => c.type === 'channel' && !c.cat).map(c => c.id));
});
test('English and Spanish carry the same text keys and the same channel numbers', () => {
  assert.deepEqual(Object.keys(text.en).sort(), Object.keys(text.es).sort());
  for (const c of channels) for (const v of Object.values(c.nums || {})) {
    if (typeof v === 'object') assert.deepEqual((v.en.match(/\d+/g) || []).slice(0, 1), (v.es.match(/\d+/g) || []).slice(0, 1), c.id);
  }
  none(channels.filter(c => c.note && !!c.note.en !== !!c.note.es).map(c => c.id));
});
test('every link is a full https address', () => {
  const bad = [];
  JSON.stringify([titles, channels, services, live], (k, v) => { if (typeof v === 'string' && ['web', 'ios', 'android', 'search', 'w', 'g'].includes(k) && /[:/]/.test(v) && !v.startsWith('https://')) bad.push(v); return v; });
  none(bad);
});
test('the page never promises that everything is licensed', () => {
  none(Object.entries({ ...text.en, ...text.es }).filter(([, v]) => typeof v === 'string' && /no dodgy streams|legal streaming only|solo streaming legal|sin streams pirata/i.test(v)).map(x => x[0]));
});
test('search forgives spelling, accents, "&" and word order', () => {
  const idx = new Map(titles.map(x => [x, makeEntry(x.t, [x.g, x.y, x.s.join(' ')].join(' '))]));
  const top = (q, n = 3) => search(titles, q, x => idx.get(x)).list.slice(0, n).map(x => x.t);
  const want = [['spiderman', 'Spider-Man'], ['spider man', 'Spider-Man'], ['walle', 'WALL-E'], ['wall e', 'WALL-E'], ['pokemon', 'Pokémon'], ['starwars', 'Star Wars: A New Hope'],
    ['law and order', 'Law & Order: Special Victims Unit'], ['gavin and stacey', 'Gavin & Stacey'], ['dune netflix', 'Dune: Part Two'], ['oppenhiemer', 'Oppenheimer'], ['seven', 'Se7en'],
    ['lord of rings', 'The Lord of the Rings'], ['parasyte', 'Parasite'], ['godfather', 'The Godfather'], ['shawshank', 'The Shawshank Redemption'], ['breking bad', 'Breaking Bad']];
  for (const [q, t] of want) assert.ok(top(q, 5).includes(t), `"${q}" should find ${t}, got ${top(q, 5).join(', ')}`);
  assert.ok(search(titles, '5', x => idx.get(x)).list.length < 80, '"5" must not match every year with a 5 in it');
  assert.equal(search(titles, 'zzzzqqq', x => idx.get(x)).list.length, 0);
});
test('the page builds, and holds no unfilled gaps', () => {
  const { html, out } = build();
  assert.doesNotMatch(html, /\{\{(?!SITE)[A-Z]|\{\{t:/);
  assert.equal(html.split('{{SITE}}').length, 1);
  assert.ok(out.get('guides/live-tv-guide.html').includes(site.address));
});
test('the server file serves pages fresh and keeps errors as errors', async () => {
  const src = (await import('node:fs')).readFileSync(new URL('../site/worker.js', import.meta.url), 'utf8');
  const worker = (await import('data:text/javascript,' + encodeURIComponent(src))).default;
  const asked = [];
  const env = { ASSETS: { fetch: async r => { const u = new URL(r.url); asked.push(u.pathname); return new Response(u.pathname, { status: u.pathname === '/x' ? 404 : 200, headers: { etag: '"1"', 'content-type': u.pathname === '/' ? 'text/html' : 'application/json' } }); } } };
  const get = p => worker.fetch(new Request('https://a.test' + p), env);
  const home = await get('/index.html');
  assert.equal(asked[0], '/'); assert.equal(home.headers.get('cache-control'), 'no-cache'); assert.equal(home.headers.get('etag'), '"1"');
  assert.equal((await get('/app-manifest.json')).headers.get('content-type'), 'application/manifest+json');
  assert.equal((await get('/x')).status, 404);
});
