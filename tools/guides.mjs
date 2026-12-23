// The lists to print, made from the same data as the site so they cannot disagree.
const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const BOXES = ['freeview', 'freely', 'sky', 'glass', 'virgin', 'freesat'];
const HEAD = { freeview: 'Freeview', freely: 'Freely', sky: 'Sky', glass: 'Glass / Stream', virgin: 'Virgin', freesat: 'Freesat' };

const CSS = `
*{box-sizing:border-box}body{font:10.5pt/1.4 -apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#14161a;margin:0 auto;padding:24px;max-width:1000px;background:#fff}
h1{font:700 24pt/1.1 Georgia,serif;margin:0 0 4px;border-top:6px solid #b3122c;padding-top:12px}h2{font-size:14pt;margin:22px 0 6px;border-bottom:2px solid #b3122c;padding-bottom:3px;break-after:avoid}
p{margin:4px 0}.muted{color:#565d68}a{color:#8f0e23}
table{width:100%;border-collapse:collapse;font-size:9.5pt}th{text-align:left;font-size:8.5pt;color:#565d68;border-bottom:1px solid #14161a;padding:3px 5px}
td{border-bottom:1px solid #d8d4c8;padding:4px 5px;vertical-align:top}tr{break-inside:avoid}td:first-child{font-weight:700}td small{display:block;font-weight:400;color:#565d68;font-size:8.5pt}
.c td:first-child{width:28%}.c td:last-child{width:22%}
.items{columns:2;column-gap:28px;padding:0;margin:8px 0;list-style:none}.items li{break-inside:avoid;padding:3px 0;border-bottom:1px solid #e6e2d8}.items span{color:#565d68}
.box{border:2px solid #b36b00;background:#fff6e2;padding:10px 14px;margin:10px 0;border-radius:6px;break-inside:avoid}
@media (max-width:640px){body{padding:14px}.items{columns:1}thead{display:none}tr{display:block;border-bottom:1px solid #b9b3a3;padding:7px 0}td{display:inline-block;border:0;padding:1px 10px 1px 0}td:first-child,td:last-child{display:block;width:auto!important}td[data-h]:not(:empty)::before{content:attr(data-h) " ";color:#565d68;font-weight:400;font-size:8.5pt}td:empty{display:none}}
@media print{body{padding:0;max-width:none}a{color:inherit;text-decoration:none}}`;

const when = (d, lang) => new Date(d + 'T12:00:00Z').toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const shell = (lang, title, sub, body, site) => `<!doctype html>
<html lang="${lang === 'es' ? 'es' : 'en-GB'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>${CSS}</style></head>
<body><h1>${esc(title)}</h1><p class="muted">${esc(sub)} <a href="https://${site}">${site}</a></p>
${body}
</body></html>
`;
const tx = (v, lang) => (v && typeof v === 'object' ? v[lang] || v.en : v || '');

function table(list, lang, t) {
  const rows = list.map(c => {
    const cells = BOXES.map(b => { const v = c.nums ? tx(c.nums[b], lang) : ''; return `<td data-h="${HEAD[b]}">${esc(v === '✓' ? t.carried : v)}</td>`; }).join('');
    return `<tr><td>${esc(tx(c.name, lang))}<small>${esc(c.cost ? t[c.cost] : '')}</small></td>${cells}<td><small>${esc(tx(c.note, lang))}</small></td></tr>`;
  }).join('\n');
  return `<table class="c"><thead><tr><th></th>${BOXES.map(b => `<th>${HEAD[b]}</th>`).join('')}<th></th></tr></thead><tbody>\n${rows}\n</tbody></table>`;
}
const items = list => `<ul class="items">${list.map(x => `<li><b>${esc(x[0])}</b> <span>${esc(x[1])}</span></li>`).join('\n')}</ul>`;

export function liveGuide(d, lang) {
  const t = d.text[lang], es = lang === 'es';
  const chan = d.channels.filter(c => c.type === 'channel');
  const cats = [['main', 'cMain'], ['films', 'cFilms'], ['kids', 'cKids'], ['factual', 'cFactual'], ['sport', 'cSport'], ['news', 'cNews'], ['asian', 'cAsian'], ['faith', 'cFaith'], ['shopping', 'cShopping']];
  const host = u => (u || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const flagged = d.channels.filter(c => c.type === 'flagged');
  return shell(lang, es ? 'On the Box — TV en directo' : 'On the Box — Live TV', t.guidesNote.replace('{date}', when(d.site.channelsChecked, lang)),
    cats.map(([k, h]) => `<h2>${esc(t[h])}</h2>${table(chan.filter(c => c.cat === k), lang, t)}`).join('\n') +
    `<h2>${esc(t.musicTitle)}</h2>${items(d.live.music.map(m => [m.name, tx(m.where, lang)]))}` +
    `<h2>${esc(t.nlTitle)}</h2>${items(d.live.noLogin.map(x => [x.n, host(x.web)]))}` +
    `<h2>${esc(t.sitesTitle)}</h2>${items(d.channels.filter(c => c.type === 'site').map(c => [tx(c.name, lang), host(c.web)]))}` +
    `<h2>${esc(t.boardTitle)}</h2>${items(d.live.boardGames.map(x => [x.n, host(x.web)]))}` +
    `<div class="box"><h2>⚠ ${esc(t.flagTitle)}</h2><p>${t.flagWarn}</p><p><b>${esc(t.flagSafe)}</b></p>${items(flagged.map(c => [tx(c.name, lang), tx(c.reason, lang)]))}</div>`, d.site.address);
}

export function freeGuide(d, lang) {
  const t = d.text[lang], es = lang === 'es';
  const free = n => ['free', 'ads'].includes((d.services[n] || {}).kind);
  const list = d.titles.filter(x => x.s.some(free));
  const part = (k, h) => {
    const l = list.filter(x => x.k === k).sort((a, b) => a.t.localeCompare(b.t, 'en', { numeric: true }));
    return `<h2>${esc(t[h])} (${l.length})</h2>${items(l.map(x => [x.t, `${x.y}${x.r === 18 ? ' · 18' : ''} · ${x.s.filter(free).join(', ')}`]))}`;
  };
  return shell(lang, es ? 'On the Box — cine y series gratis' : 'On the Box — free films and series', t.updated.replace('{date}', when(d.site.updated, lang)),
    `<p>${esc(t.footer)}</p>` + part('movie', 'typeFilm') + part('tv', 'typeTv'), d.site.address);
}

export function adultGuide(d, lang) {
  const t = d.text[lang];
  return shell(lang, t.adultTitle.replace(/^/, 'On the Box — '), t.guidesNote.replace('{date}', when(d.site.channelsChecked, lang)),
    `<div class="box"><p>${esc(t.guide18Warn)}</p></div><h2>${esc(t.adultChannelsTitle)}</h2>${table(d.channels.filter(c => c.type === 'adult'), lang, t)}` +
    `<h2>${esc(t.guide18Title)}</h2>${items(d.live.guide18.map(r => [tx(r.n, lang), tx(r.s, lang) + (r.w ? ' · ' + r.w : '')]))}`, d.site.address);
}
