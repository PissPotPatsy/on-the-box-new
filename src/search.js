/* Forgiving search. No page access here, so the tests can run it in Node. */
function norm(s) {
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/&/g, ' and ').replace(/['’`´]/g, '').replace(/[^a-z0-9+]+/g, ' ').trim();
}

const SMALL = new Set(['the', 'a', 'an', 'of', 'and', 'in', 'on', 'to', 'el', 'la', 'los', 'las', 'de', 'y']);
const squash = s => s.replace(/ /g, '');

// Is a within `max` single-letter mistakes of b? (add, drop, change, or swap two neighbours)
function near(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  let two = [], one = [], cur = [];
  for (let j = 0; j <= b.length; j++) one[j] = j;
  for (let i = 1; i <= a.length; i++) {
    cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1];
      cur[j] = Math.min(one[j] + 1, cur[j - 1] + 1, one[j - 1] + (same ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], two[j - 2] + 1);
      if (cur[j] < best) best = cur[j];
    }
    if (best > max) return false;
    two = one; one = cur;
  }
  return one[b.length] <= max;
}
const slips = n => (n < 4 ? 0 : n < 8 ? 1 : 2);

// name: what it is called. extra: other words that may match (genre, year, services).
function makeEntry(name, extra) {
  const n = norm(name);
  return { n, sq: squash(n), words: n.split(' '), extra: norm(extra || '').split(' ') };
}

// Short words and numbers must match a whole word, so "5" does not match every 1995 film.
function hits(token, words) {
  const whole = token.length < 3 || /^\d+$/.test(token);
  return words.some(w => (whole ? w === token : w.startsWith(token) || (token.length > 4 && w.indexOf(token) > 0)));
}

// Lower is better; -1 is no match; 9 and up means "close, not exact".
function score(entry, query) {
  const q = norm(query);
  if (!q) return 0;
  if (entry.n === q) return 0;
  if ((entry.n + ' ').startsWith(q + ' ')) return 1;
  const sq = squash(q);
  if (q.length > 2 && entry.n.startsWith(q)) return 1;
  if (sq.length > 2 && entry.sq.startsWith(sq)) return 2;
  let tokens = q.split(' ');
  const big = tokens.filter(t => !SMALL.has(t));
  if (big.length) tokens = big;
  if (tokens.every(t => hits(t, entry.words))) return 3;
  if (sq.length > 4 && entry.sq.indexOf(sq) > 0) return 4;
  if (tokens.every(t => hits(t, entry.words) || hits(t, entry.extra))) return tokens.some(t => hits(t, entry.words)) ? 5 : 6;
  if (near(sq, entry.sq, slips(sq.length))) return 9;
  if (tokens.every(t => entry.words.some(w => near(t, w, slips(t.length))))) return 10;
  return -1;
}

// Exact matches first. Near misses are only added when there are few exact ones.
function search(items, query, entryOf) {
  if (!norm(query)) return { list: items.slice(), close: false };
  const found = [];
  items.forEach((it, i) => { const s = score(entryOf(it), query); if (s >= 0) found.push([s, i, it]); });
  found.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const exact = found.filter(f => f[0] < 9);
  const use = exact.length < 3 ? found : exact;
  return { list: use.map(f => f[2]), close: exact.length === 0 && use.length > 0 };
}

if (typeof module !== 'undefined') module.exports = { norm, near, makeEntry, score, search };
