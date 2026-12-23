// Opens every outside link once and lists the ones that look dead.
//   npm run links
// Some sites refuse robots (403, 429, 503 and so on). Those are listed apart: open them yourself.
import { load } from './build.mjs';

const { titles, channels, services, live } = load();
const links = new Map();
const add = (url, where) => { if (url) links.set(url, [...(links.get(url) || []), where]); };
for (const [n, s] of Object.entries(services)) for (const k of ['web', 'ios', 'android']) add(s[k], `${n} (${k})`);
for (const c of channels) { add(c.web, c.name.en); add(c.store?.android, c.name.en + ' (android)'); }
for (const [k, list] of Object.entries(live)) for (const x of list) for (const f of ['web', 'w', 'g']) add(x[f], `${k}: ${x.n?.en || x.n || x.name}`);
for (const t of titles) for (const u of Object.values(t.url || {})) add(u, t.t);

const dead = [], shy = [], queue = [...links];
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let item; (item = queue.shift());) {
    const [url, where] = item;
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0 (link check for On the Box)' } });
      if ([401, 403, 405, 418, 429, 503].includes(r.status)) shy.push([r.status, url, where]);
      else if (!r.ok) dead.push([r.status, url, where]);
      await r.body?.cancel();
    } catch (e) { dead.push([e.cause?.code || e.name, url, where]); }
  }
}));
const show = l => l.forEach(([s, u, w]) => console.log(`  ${s}  ${u}  <- ${w.slice(0, 3).join(', ')}`));
console.log(`${links.size} links. ${dead.length} look dead:`); show(dead);
console.log(`${shy.length} refuse robots, so open them yourself:`); show(shy);
process.exit(dead.length ? 1 : 0);
