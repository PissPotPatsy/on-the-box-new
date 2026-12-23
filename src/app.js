/* On the Box: the page. Data comes from data/*.json, search from search.js. */
(function () {
  'use strict';
  const D = JSON.parse(document.getElementById('data').textContent);
  const $ = id => document.getElementById(id);
  const each = (sel, fn, root) => Array.prototype.forEach.call((root || document).querySelectorAll(sel), fn);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode: nothing is remembered */ } }
  };
  const session = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* asked again next time */ } }
  };
  const PAGE = 40;
  const TITLES = D.titles, CHANNELS = D.channels, LIVE = D.live;
  const CATS = ['main', 'films', 'kids', 'factual', 'sport', 'news', 'asian', 'faith', 'shopping'];
  const place = new Map(TITLES.map((it, i) => [it, i]));

  /* ---------- state ---------- */
  const BLANK = { q: '', type: 'all', genre: '', svc: '', era: '', age: '', free: false, women: false, family: false };
  const s = Object.assign({ tab: 'watch', sub: 'free', cat: '' }, BLANK);
  let shown = PAGE, results = [], sheetTitle = null;
  let lang = (store.get('otb-lang') || navigator.language || '').slice(0, 2).toLowerCase() === 'es' ? 'es' : 'en';
  let box = store.get('otb-box') || '';

  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const t = (k, v) => {
    let str = D.text[lang][k];
    if (str === undefined) str = D.text.en[k] || '';
    if (v) Object.keys(v).forEach(n => { str = str.split('{' + n + '}').join(v[n]); });
    return str;
  };
  const tx = v => (v && typeof v === 'object' ? v[lang] || v.en : v || '');       // a text that may have two languages
  const genre = g => D.text[lang].genres[g] || g;
  // `of` is read out after the visible words: "Watch live, BBC One"
  const also = of => (of ? `<span class="vh">, ${esc(of)}</span>` : '');
  const link = (href, cls, html, of) => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${html}${also(of)}</a>`;

  /* ---------- services ---------- */
  function service(name) {
    const own = D.services[name] || {};
    const app = own.app ? D.services[own.app] : own;
    return { name, kind: own.kind || 'sub', licence: own.licence, web: app.web, search: app.search, ios: app.ios, android: app.android };
  }
  const isFreeSvc = n => { const k = service(n).kind; return k === 'free' || k === 'ads'; };
  const isFree = it => it.s.some(isFreeSvc);
  const KIND = { free: 'kindFree', ads: 'kindAds', sub: 'kindSub', shop: 'kindShop' };
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(navigator.userAgent);

  // Every way in, side by side: the website, the App Store and Google Play.
  // The one that suits this device is filled in; the others are always there too.
  function ways(o) {
    const best = isIOS && o.ios ? 'ios' : isAndroid && o.android ? 'android' : o.web ? 'web' : o.ios ? 'ios' : 'android';
    const all = [
      ['web', o.web, t(o.found ? 'searchOnline' : 'watchOnline'), t('onlineSub')],
      ['ios', o.ios, t('appStore'), t('appStoreSub')],
      ['android', o.android, t('googlePlay'), t('googlePlaySub')]
    ].filter(w => w[1]);
    all.sort((a, b) => (b[0] === best) - (a[0] === best));
    return all.map(w => link(w[1], 'btn' + (w[0] === best ? ' main' : ''), `<span>${esc(w[2])}<small>${esc(w[3])}</small></span>`, o.name)).join('');
  }
  const appSearch = name => ({
    ios: 'https://apps.apple.com/gb/iphone/search?term=' + encodeURIComponent(name),
    android: 'https://play.google.com/store/search?q=' + encodeURIComponent(name) + '&c=apps&hl=en_GB&gl=GB'
  });

  /* ---------- search ---------- */
  const titleIdx = new Map(), chanIdx = new Map();
  function titleEntry(it) {
    let e = titleIdx.get(it);
    if (!e) {
      e = makeEntry(it.t, [it.g, D.text.es.genres[it.g], it.y, it.s.join(' '), it.k === 'movie' ? 'film pelicula' : 'series serie',
        isFree(it) ? 'free gratis' : ''].join(' '));
      titleIdx.set(it, e);
    }
    return e;
  }
  const NUMWORD = { one: '1', two: '2', three: '3', four: '4', five: '5' };
  function chanEntry(c) {
    let e = chanIdx.get(c);
    if (!e) {
      const names = c.name.en + ' ' + (c.name.es || '');
      const digits = norm(c.name.en).split(' ').map(w => NUMWORD[w] || w).join(' ');
      e = makeEntry(c.name.en, names + ' ' + digits + ' ' + (c.app || ''));
      e.sq2 = digits.replace(/ /g, '');
      chanIdx.set(c, e);
    }
    return e;
  }
  const findChannels = (list, q) => {
    const sq = norm(q).replace(/ /g, '');
    const first = sq.length > 2 ? list.filter(c => chanEntry(c).sq2.startsWith(sq)) : [];
    const rest = search(list, q, chanEntry);
    return first.concat(rest.close && first.length ? [] : rest.list.filter(c => first.indexOf(c) < 0));
  };

  /* ---------- which titles ---------- */
  const inEra = y => (s.era === 'old' ? y < 1990 : y >= +s.era && y < +s.era + 10);
  function pool(skip) {
    if (s.tab === 'kids') {
      return TITLES.filter(it => it.r !== 18 && !it.notFamily && (it.g === 'Kids' || (s.family && it.g === 'Animation')) && (!s.free || isFree(it)));
    }
    return TITLES.filter(it =>
      (skip === 'type' || s.type === 'all' || it.k === s.type) &&
      (skip === 'genre' || !s.genre || it.g === s.genre) &&
      (skip === 'svc' || !s.svc || it.s.indexOf(s.svc) >= 0) &&
      (!s.era || inEra(it.y)) &&
      (!s.age || (s.age === 'only' ? it.r === 18 : it.r !== 18)) &&
      (!s.free || isFree(it)) && (!s.women || it.w));
  }

  /* ---------- artwork: made from the title, never copied ---------- */
  const PAL = [['#5a1220', '#1a0a12'], ['#1f3a5f', '#0b1626'], ['#2d4a3e', '#0d1a15'], ['#5b3a1a', '#1c1108'], ['#3d2a5c', '#130c20'], ['#14474d', '#08191c'], ['#4d4318', '#191507'], ['#4a2438', '#170b12']];
  function hash(str) { let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; }
  function poster(it) {
    const h = hash('m' + it.y + it.t), c = PAL[hash(it.t) % PAL.length], r = k => (hash(it.t + '#' + k) % 997) / 997, ink = 'rgba(244,239,228,.16)';
    const p = [];
    if (h % 4 === 0) for (let k = 0; k < 5; k++) p.push(`<circle cx="${40 + r('a') * 60}" cy="${50 + r('b') * 80}" r="${14 + k * 20}" fill="none" stroke="${ink}" stroke-width="3"/>`);
    else if (h % 4 === 1) for (let k = 0; k < 7; k++) p.push(`<rect x="${-20 + k * 28}" y="-20" width="${5 + r(k) * 9}" height="240" fill="${ink}" transform="rotate(14 66 100)"/>`);
    else if (h % 4 === 2) p.push(`<circle cx="${40 + r('a') * 60}" cy="70" r="${22 + r('b') * 16}" fill="rgba(224,190,104,.35)"/><path d="M0 200V${130 + r('c') * 30}L60 ${90 + r('d') * 40}L132 ${130 + r('e') * 30}V200Z" fill="rgba(0,0,0,.35)"/>`);
    else for (let k = 0; k < 14; k++) p.push(`<circle cx="${r('x' + k) * 132}" cy="${r('y' + k) * 200}" r="${2 + r('z' + k) * 6}" fill="${ink}"/>`);
    const words = it.t.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean);
    const mono = ((words[0] || '?')[0] + (words[1] ? words[1][0] : '')).toUpperCase();
    return `<div class="poster" aria-hidden="true" style="background:linear-gradient(160deg,${c[0]},${c[1]})"><svg viewBox="0 0 132 200" preserveAspectRatio="xMidYMid slice">${p.join('')}</svg><b>${mono}</b></div>`;
  }

  /* ---------- title cards ---------- */
  const SHOP = { both: ['shopBoth', 'xBoth'], rent: ['shopRent', 'xRent'], buy: ['shopBuy', 'xBuy'] };
  function chips(it) {
    const names = it.s.slice().sort((a, b) => isFreeSvc(b) - isFreeSvc(a));
    return names.map(n => `<span class="chip ${isFreeSvc(n) ? 'free' : ''}">${esc(n)}</span>`).join('') +
      (it.shop ? `<span class="chip shop">${esc(t(SHOP[it.shop][0]))}</span>` : '') +
      (!names.length && !it.shop ? `<span class="chip none">${esc(t('noService'))}</span>` : '');
  }
  const sub = it => `${esc(t(it.k === 'movie' ? 'film' : 'series'))} · ${it.y} · ${esc(genre(it.g))}` +
    (it.r === 18 ? ` <span class="r18"><span aria-hidden="true">18</span><span class="vh">${esc(t('rated18'))}</span></span>` : '');
  const trailer = it => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(it.t + ' ' + it.y + ' trailer');
  function card(it) {
    const i = place.get(it);
    return `<article class="card">${poster(it)}<div class="info">
      <h2>${esc(it.t)}</h2><p class="sub">${sub(it)}</p><div class="chips">${chips(it)}</div>
      <p class="desc">${esc(tx(it.d))}</p>${it.n ? `<p class="cue">${esc(tx(it.n))}</p>` : ''}
      <div class="acts"><button type="button" class="btn main" data-title="${i}">${esc(t('whereToWatch'))}${also(it.t)}</button>
      ${link(trailer(it), 'btn quiet', esc(t('trailer')), it.t)}</div></div></article>`;
  }

  /* ---------- the where-to-watch chooser ---------- */
  function sheetHTML(it) {
    const q = encodeURIComponent(it.t);
    const rows = it.s.slice().sort((a, b) => isFreeSvc(b) - isFreeSvc(a)).map(n => {
      const v = service(n), own = it.url && it.url[n];
      const web = own || (v.search ? v.search + q : v.web);
      return `<div class="svc"><div class="svc-top"><h3>${esc(n)}</h3><span class="tag ${isFreeSvc(n) ? 'free' : ''}">${esc(t(KIND[v.kind]))}</span>${v.licence ? `<span class="tag">${esc(t('needLicence'))}</span>` : ''}</div>
        <div class="ways">${ways({ name: n, web, found: !own && !!v.search, ios: v.ios, android: v.android })}</div></div>`;
    }).join('');
    const x = it.shop ? t(SHOP[it.shop][1]) : '';
    const say = it.shop ? t(it.s.length ? 'shopLong' : 'shopOnlyLong', { x }) : it.s.length ? '' : t('noServiceLong');
    return `<div class="sheet-top"><div><h2 id="sheetTitle">${esc(it.t)}</h2><p class="sub">${sub(it)}</p></div>
      <button type="button" class="x" data-close aria-label="${esc(t('close'))}">×</button></div>
      ${rows ? `<p class="lead" style="margin:10px 0">${esc(t('pickHow'))}</p>${rows}` : ''}
      <div class="svc">${say ? `<p style="margin-bottom:10px">${esc(say)}</p>` : ''}
      ${link('https://www.justwatch.com/uk/search?q=' + q, 'btn' + (rows ? '' : ' main'), esc(t('checkToday')))}
      ${link(trailer(it), 'btn quiet', esc(t('trailer')))}
      <p class="why" style="margin-top:10px">${esc(t('rightsMove'))}</p></div>`;
  }
  // The chooser gets its own step in the history, so the phone's Back button closes it
  // and does not leave the site.
  const sheet = $('sheet');
  let opener = null, skipPop = false;
  const isSheet = st => !!st && st.sheet >= 0 && !!TITLES[st.sheet];
  function openSheet(it, from) {
    sheetTitle = it; opener = from || null;
    if (from) { keepPlace(); try { history.pushState(Object.assign({ sheet: place.get(it) }, where()), ''); } catch (e) { /* some file viewers refuse */ } }
    $('sheetBody').innerHTML = sheetHTML(it);
    if (sheet.showModal) sheet.showModal(); else sheet.setAttribute('open', '');
    sheet.scrollTop = 0;
  }
  function closeSheet() { if (sheet.close) sheet.close(); else { sheet.removeAttribute('open'); shut(); } }
  function shut() {
    sheetTitle = null;
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
    opener = null;
    if (isSheet(history.state)) { skipPop = true; history.back(); }
  }
  sheet.addEventListener('close', shut);
  sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('[data-close]')) closeSheet(); });

  /* ---------- channel cards ---------- */
  const BOXES = [['freeview', 'boxFreeview'], ['freely', 'boxFreely'], ['sky', 'boxSky'], ['glass', 'boxGlass'], ['virgin', 'boxVirgin'], ['freesat', 'boxFreesat']];
  const SHORT = { freeview: 'Freeview', freely: 'Freely', sky: 'Sky', glass: 'Glass/Stream', virgin: 'Virgin', freesat: 'Freesat' };
  // "7 (Scotland)" reads as a big number with a small note
  function num(v) {
    if (v === '✓') return esc(t('carried'));
    const m = /^([\d–\- &y,]+(?: HD)?)\s*(\(.*)?$/.exec(v);
    return m && m[2] ? `${esc(m[1].trim())}<small>${esc(m[2].replace(/^\(|\)$/g, ''))}</small>` : esc(v);
  }
  const grid = c => `<dl class="nums">` + BOXES.filter(b => c.nums[b[0]]).map(b => {
    const v = tx(c.nums[b[0]]);
    return `<div class="${v.length > 24 ? 'wide' : ''}"><dt>${SHORT[b[0]]}</dt><dd>${num(v)}</dd></div>`;
  }).join('') + '</dl>';

  function chanWays(c) {
    const o = { name: tx(c.name), web: c.web };
    if (c.app) { const v = service(c.app); o.ios = v.ios; o.android = v.android; }
    else if (c.store && c.store.android) { o.android = c.store.android; o.ios = appSearch(c.name.en.replace(/ \(.*/, '')).ios; }
    else if (c.store && c.store.name) { const a = appSearch(c.store.name); o.ios = a.ios; o.android = a.android; }
    if (!o.web && !o.ios && !o.android) return '';
    const web = o.web ? link(o.web, 'btn main', esc(c.live ? t('watchLive') : c.label ? t(c.label) || c.label : t('open')), o.name) : '';
    const ios = o.ios ? link(o.ios, 'btn', esc(t('appStore')), o.name) : '';
    const and = o.android ? link(o.android, 'btn', esc(t('googlePlay')), o.name) : '';
    return `<div class="acts">${web}${ios}${and}</div>`;
  }
  const cost = c => (c.cost ? `<span class="tag ${c.cost === 'free' ? 'free' : ''}">${esc(t(c.cost))}</span>` : '');
  function channel(c) {
    if (c.type === 'flagged') return flagged(c);
    const mine = box && c.nums && c.nums[box];
    let body = '';
    if (mine) {
      body = `<p class="bignum">${num(tx(mine)).replace('<small>', ' <small>')}</p>` +
        (Object.keys(c.nums).length > 1 ? `<details><summary>${esc(t('allNumbers'))}</summary>${grid(c)}</details>` : '');
    } else if (c.nums) body = grid(c);
    const w = chanWays(c);
    const why = c.why ? t(c.why) : w || c.type !== 'channel' ? '' : t(c.nums ? 'tvOnly' : 'noWatch');
    return `<article class="row"><div class="row-top"><h3>${esc(tx(c.name))}</h3>${c.type === 'notuk' ? `<span class="tag">${esc(t('notUkTag'))}</span>` : cost(c)}</div>
      ${body}${c.note && tx(c.note) ? `<p>${esc(tx(c.note))}</p>` : ''}${why ? `<p class="why">${esc(why)}</p>` : ''}${w}</article>`;
  }
  function flagged(c) {
    const bad = c.flag === 'unlicensed';
    return `<article class="row"><span class="stamp ${bad ? 'bad' : ''}">⚠ ${esc(t(bad ? 'flagUnlicensed' : 'flagUnclear'))}</span><h3>${esc(tx(c.name))}</h3>
      <p class="reason">${esc(tx(c.reason))}</p><details><summary>${esc(t('hAboutSite'))}</summary><p>${esc(tx(c.note))}</p></details>
      <div class="acts"><a class="btn risk" href="${esc(c.web)}" target="_blank" rel="noopener noreferrer nofollow">${esc(t('openAnyway'))}${also(tx(c.name))}</a></div></article>`;
  }
  const hazard = (inner, full) => `<div class="hazard"><div class="hazard-in">${full ? `<h2>⚠ ${esc(t('flagTitle'))}</h2><p class="warntext">${t('flagWarn')}</p><p class="warntext"><b>${esc(t('flagSafe'))}</b></p>` : ''}${inner}</div></div>`;
  const rows = list => `<div class="rows">${list.join('')}</div>`;
  const ofType = (type, list) => (list || CHANNELS).filter(c => c.type === type);

  /* ---------- draw: films, series, kids ---------- */
  function drawCount(close) {
    const n = results.length;
    $('count').textContent = (n === 1 ? t('oneTitle') : t('nTitles', { n: n.toLocaleString(lang === 'es' ? 'es-ES' : 'en-GB') })) +
      (s.q.trim() ? t('nFor', { q: s.q.trim() }) : '') + (shown < n ? t('nShown', { m: shown }) : '') + (close ? '. ' + t('close1') : '');
  }
  function drawTitles() {
    const kids = s.tab === 'kids';
    $('watchTools').hidden = kids; $('kidsTools').hidden = !kids;
    $('filters').hidden = kids || $('filterBtn').getAttribute('aria-expanded') !== 'true';
    $('titlesHeading').textContent = t(kids ? 'tabKids' : 'tabWatch');
    const found = search(pool(), s.q, titleEntry);
    results = found.list;
    const n = results.length, some = Math.min(shown, n);
    drawCount(found.close);
    $('grid').innerHTML = results.slice(0, some).map(card).join('');
    $('more').hidden = some >= n;
    $('more').textContent = t('more');

    // channels that match the same words; adult rows are never listed here
    let hit = [], risky = [];
    if (s.q.trim()) {
      const ok = CHANNELS.filter(c => c.type !== 'adult' && c.type !== 'adultsite' && (!kids || c.kids));
      const m = findChannels(ok, s.q);
      hit = m.filter(c => c.type !== 'flagged'); risky = m.filter(c => c.type === 'flagged');
    }
    const top = n ? 3 : 12;
    $('chanHits').innerHTML =
      (hit.length ? `<h2>${esc(t('chanHits'))}</h2>${rows(hit.slice(0, top).map(channel))}` +
        (hit.length > top && !kids ? `<p style="margin:10px 0 24px"><button type="button" class="btn" data-go="live/channels">${esc(t('chanAll'))} (${hit.length})</button></p>` : '<div style="height:24px"></div>') : '') +
      (risky.length ? hazard(`<h2>⚠ ${esc(t('flagHits'))}</h2><p class="warntext">${esc(t('flagSafe'))}</p>` + rows(risky.slice(0, 3).map(flagged))) + '<div style="height:24px"></div>' : '');

    $('empty').hidden = n > 0 || hit.length > 0 || risky.length > 0;
    if (!$('empty').hidden) {
      $('empty').innerHTML = `<strong>${esc(t('none'))}</strong>${esc(t('noneTip'))}<br>
        <button type="button" class="btn" data-clear>${esc(t('clearAll'))}</button>` +
        (s.q ? link('https://www.justwatch.com/uk/search?q=' + encodeURIComponent(s.q.trim()), 'btn', esc(t('noneJw'))) : '');
    }
    $('kidsChannels').innerHTML = kids && !s.q ? `<h2>${esc(t('kidsChannels'))}</h2><div style="height:8px"></div>` + rows(CHANNELS.filter(c => c.kids && c.type === 'channel').map(channel)) : '';
    drawFilters();
  }

  function options(id, list, value) {
    $(id).innerHTML = list.map(o => `<option value="${esc(o[0])}">${esc(o[1])}</option>`).join('');
    $(id).value = value;
  }
  const tally = (list, of) => { const m = {}; list.forEach(it => of(it).forEach(k => { m[k] = (m[k] || 0) + 1; })); return m; };
  function drawFilterLists() {          // counting every title takes time, so only while the panel is open
    const g = tally(pool('genre'), it => [it.g]), v = tally(pool('svc'), it => it.s);
    if (s.genre && !g[s.genre]) g[s.genre] = 0;
    if (s.svc && !v[s.svc]) v[s.svc] = 0;
    options('fGenre', [['', t('anyGenre')]].concat(Object.keys(g).sort((a, b) => genre(a).localeCompare(genre(b))).map(k => [k, `${genre(k)} (${g[k]})`])), s.genre);
    options('fService', [['', t('anyService')]].concat(Object.keys(v).sort((a, b) => a.localeCompare(b)).map(k => [k, `${k} (${v[k]})`])), s.svc);
    options('fWhen', [['', t('anyWhen')], ['old', t('eraOld')], ['1990', t('era90')], ['2000', t('era00')], ['2010', t('era10')], ['2020', t('era20')]], s.era);
    options('fAge', [['', t('ageAny')], ['hide', t('ageHide')], ['only', t('ageOnly')]], s.age);
    $('fWomen').checked = s.women;
  }
  function drawFilters() {
    each('[data-type]', b => b.setAttribute('aria-pressed', b.dataset.type === s.type));
    ['freeBtn', 'kidsFree', 'chanFree'].forEach(id => $(id).setAttribute('aria-pressed', s.free));
    $('kidsFamily').setAttribute('aria-pressed', s.family);
    if (!$('filters').hidden) drawFilterLists();
    const on = [];
    if (s.genre) on.push(['genre', genre(s.genre)]);
    if (s.svc) on.push(['svc', s.svc]);
    if (s.era) on.push(['era', t({ old: 'eraOld', 1990: 'era90', 2000: 'era00', 2010: 'era10', 2020: 'era20' }[s.era])]);
    if (s.age) on.push(['age', t('fAge') + ': ' + t(s.age === 'only' ? 'ageOnly' : 'ageHide')]);
    if (s.women) on.push(['women', t('fWomen')]);
    const kids = s.tab === 'kids';
    $('filterN').hidden = !on.length; $('filterN').textContent = on.length;
    $('active').hidden = kids || !on.length;
    $('active').innerHTML = on.map(o => `<button type="button" data-off="${o[0]}" aria-label="${esc(t('remove') + ': ' + o[1])}">${esc(o[1])} ×</button>`).join('') +
      `<button type="button" class="all" data-clear>${esc(t('clearAll'))}</button>`;
  }

  /* ---------- draw: live tv ---------- */
  const svcCard = (x, tag, free) => `<article class="row"><div class="row-top"><h3>${esc(x.n)}</h3><span class="tag ${free ? 'free' : ''}">${esc(tag)}</span></div>
    ${x.price ? `<p class="price">${esc(tx(x.price))}</p>` : ''}<p>${esc(tx(x.d))}</p>${svcWays(x)}</article>`;
  function svcWays(x) {
    const key = { 'Tubi UK': 'Tubi', 'Pluto TV UK': 'Pluto TV', 'YouTube films': 'YouTube', 'CBS on Pluto TV': 'Pluto TV', 'ITVX Premium': 'ITVX', 'Channel 4+': 'Channel 4' }[x.n] || x.n;
    const v = D.services[key] ? service(key) : {};
    return `<div class="acts">${link(x.web, 'btn main', esc(t(x.price ? 'seePrice' : 'open')), x.n)}${v.ios ? link(v.ios, 'btn', esc(t('appStore')), x.n) : ''}${v.android ? link(v.android, 'btn', esc(t('googlePlay')), x.n) : ''}</div>`;
  }
  const head = (k, lead) => `<h2>${esc(t(k))}</h2>${lead ? `<p class="lead">${esc(t(lead))}</p>` : '<div style="height:8px"></div>'}`;
  const listing = r => `<article class="row"><h3>${esc(tx(r.n))}</h3>${r.ch ? `<p class="why">${esc(r.ch)}</p>` : ''}<p>${esc(tx(r.s || r.d))}</p>
    <div class="acts">${r.w ? link(r.w, 'btn main', esc(t(r.wl || 'watchLive')), tx(r.n)) : ''}${r.g ? link(r.g, 'btn', esc(t(r.gl || r.t || (r.ch ? 'lateTonight' : 'listings'))), tx(r.n)) : ''}</div></article>`;
  const firstNum = c => { const m = /\d+/.exec(tx(c.nums[box])); return m ? +m[0] : 99999; };

  function drawLive() {
    each('[data-sub]', b => { if (b.dataset.sub === s.sub) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }, $('subs'));
    $('chanTools').hidden = s.sub !== 'channels' || !!s.q.trim();
    $('chanFree').setAttribute('aria-pressed', s.free);
    let html = '', count = '';
    if (s.q.trim()) {                                   // typing on Live TV searches every channel and service
      const m = findChannels(CHANNELS.filter(c => c.type !== 'adult' && c.type !== 'adultsite'), s.q);
      const ok = m.filter(c => c.type !== 'flagged'), risky = m.filter(c => c.type === 'flagged');
      count = ok.length === 1 ? t('oneChannel') : t('nChannels', { n: ok.length });
      count += t('nFor', { q: s.q.trim() });
      html = `<h2 class="vh">${esc(t('chanHits'))}</h2>` + rows(ok.map(channel)) + (risky.length ? hazard(`<h2>⚠ ${esc(t('flagHits'))}</h2><p class="warntext">${esc(t('flagSafe'))}</p>` + rows(risky.map(flagged))) : '');
      if (!m.length) html = `<div class="empty"><strong>${esc(t('none'))}</strong>${esc(t('noneTip'))}<br><button type="button" class="btn" data-clear>${esc(t('clearSearch'))}</button></div>`;
    } else if (s.sub === 'free') {
      html = head('nlTitle', 'nlSub') + rows(LIVE.noLogin.map(x => svcCard(x, t('noLogin'), true))) +
        head('freeTitle', 'freeSub') + rows(LIVE.free.map(x => svcCard(x, t(x.login ? 'freeAccount' : 'free'), true))) +
        head('sitesTitle', 'sitesSub') + rows(ofType('site').map(channel)) +
        head('boardTitle', 'boardSub') + rows(LIVE.boardGames.map(x => svcCard(x, t('free'), true)));
    } else if (s.sub === 'channels') {
      let list = ofType('channel').filter(c => (!s.cat || c.cat === s.cat) && (!s.free || c.cost === 'free'));
      if (box) list = list.filter(c => c.nums && c.nums[box]).sort((a, b) => firstNum(a) - firstNum(b));
      count = list.length === 1 ? t('oneChannel') : t('nChannels', { n: list.length });
      options('box', [['', t('boxAll')]].concat(BOXES.map(b => [b[0], t(b[1])])), box);
      options('cat', [['', t('cAll')], ['main', t('cMain')], ['films', t('cFilms')], ['kids', t('cKids')], ['factual', t('cFactual')], ['sport', t('cSport')], ['news', t('cNews')], ['asian', t('cAsian')], ['faith', t('cFaith')], ['shopping', t('cShopping')]], s.cat);
      html = `<h2 class="vh">${esc(t('subChannels'))}</h2>` + rows(list.map(channel)) + (box === 'sky' ? `<p class="lead" style="margin-top:14px">${esc(t('chanNote'))}</p>` : '');
      if (!s.cat && !box) {
        html += head('musicTitle', 'musicSub') + rows(LIVE.music.map(m => `<article class="row"><h3>${esc(m.name)}</h3><p>${esc(tx(m.where))}</p>${m.web ? `<div class="acts">${link(m.web, 'btn main', esc(t('open')), m.name)}</div>` : ''}</article>`));
      }
    } else if (s.sub === 'guide') {
      html = head('guideTitle', 'guideSub') + rows(LIVE.guide.map(listing)) + head('lateTitle', 'lateSub') + rows(LIVE.late.map(listing)) + `<p class="lead" style="margin-top:16px">${esc(t('lateAnime'))}</p>`;
    } else if (s.sub === 'pay') {
      const have = LIVE.pay.map(x => x.n);
      html = head('payTitle', 'paySub') + rows(LIVE.pay.map(x => svcCard(x, t('pay')))) +
        head('payOther') + rows(ofType('service').filter(c => !have.some(n => c.name.en === n || c.name.en.startsWith(n + ' ('))).map(channel));
    } else {
      const f = ofType('flagged');
      html = hazard(`<h2>${esc(t('flagA'))}</h2>${rows(f.filter(c => c.flag === 'unlicensed').map(flagged))}<h2>${esc(t('flagB'))}</h2>${rows(f.filter(c => c.flag !== 'unlicensed').map(flagged))}`, true);
    }
    $('liveCount').textContent = count; $('liveCount').hidden = !count;
    $('live').innerHTML = html;
  }

  /* ---------- draw: 18+ ---------- */
  const adultOff = () => store.get('otb-no-adult') === '1';
  let adultOk = session.get('otb-18') === '1';                 // lasts until the tab is closed
  function drawAdult() {
    let html;
    if (adultOff()) html = `<p class="notice">${esc(t('adultOff'))}</p>`;
    else if (!adultOk) {
      html = `<p class="notice">${esc(t('adultAsk'))}</p><div class="acts"><button type="button" class="btn main" data-go="watch">${esc(t('adultNo'))}</button><button type="button" class="btn" id="adultYes">${esc(t('adultYes'))}</button></div>`;
    } else {
      html = `<div class="acts"><button type="button" class="btn" id="adultShut">${esc(t('adultShut'))}</button></div><p class="notice">${esc(t('guide18Warn'))}</p>` +
        head('adultChannelsTitle') + rows(ofType('adult').map(channel)) + head('guide18Title') + rows(LIVE.guide18.map(listing)) +
        `<p class="lead" style="margin-top:12px"><a href="guides/adult-tv-guide.pdf">English (PDF)</a> · <a href="guides/adult-tv-guide-es.pdf">Español (PDF)</a></p>` +
        head('adultSitesTitle', 'adultSitesSub') + rows(ofType('adultsite').map(channel));
    }
    $('adult').innerHTML = html;
  }

  /* ---------- draw: help ---------- */
  const date = d => new Date(d + 'T12:00:00Z').toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const online = location.protocol === 'https:' && window.isSecureContext && 'serviceWorker' in navigator;
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let prompt = null, hint = '';
  function hintKey() {
    if (isIOS) return 'installHint';
    if (/SamsungBrowser/.test(navigator.userAgent)) return 'installHintSamsung';
    if (isAndroid) return /Chrome\/|CriOS\/|Edg/.test(navigator.userAgent) ? 'installHintMenu' : 'installHintChrome';
    return 'installHintDesktop';
  }
  function drawHelp() {
    const open = {}; each('#help details.h[open]', d => { open[d.id] = 1; });
    const sec = (id, title, inner) => `<details class="h" id="h-${id}"${open['h-' + id] ? ' open' : ''}><summary><h2>${esc(t(title))}</h2></summary><div class="in">${inner}</div></details>`;
    const p = k => `<p>${t(k)}</p>`;
    const file = (name, a) => `<li><b>${esc(name)}</b>${a.map(x => `<a href="${x[0]}">${esc(x[1])}</a>`).join('')}</li>`;
    const g = (n, web, phone) => [].concat(...['', '-es'].map(l => {
      const L = l ? 'Español' : 'English';
      return [[`guides/${n}${l}.pdf`, `${L}, ${t('gPrint')} (PDF)`]].concat(phone ? [[`guides/${n}-phone${l}.pdf`, `${L}, ${t('gPhone')} (PDF)`]] : [], web ? [[`guides/${n}${l}.html`, `${L}, ${t('gWeb')}`]] : []);
    }));
    $('help').innerHTML =
      sec('about', 'hAbout', p('about')) +
      sec('install', 'hInstall', !online ? p('installFileNote') : (standalone() ? '' : `<p><button type="button" class="btn main" id="install">${esc(t('installBtn'))}</button></p><p role="status">${hint ? t(hint) : ''}</p>`) + p('iosSteps') + p('chromeSteps') + p('samsungSteps')) +
      sec('tv', 'hTv', p('tvWatch') + p('tvSub') + p('tvSamsung') + p('tvLG') + p('tvAndroid') + p('tvVizio') + p('tvType') + p('tvMirror')) +
      sec('settings', 'hSettings', `<label class="set"><input type="checkbox" id="setTv"${document.documentElement.classList.contains('tv') ? ' checked' : ''}>${esc(t('setTv'))}</label><label class="set"><input type="checkbox" id="setAdult"${adultOff() ? ' checked' : ''}>${esc(t('setAdult'))}</label>`) +
      sec('lists', 'hGuides', `<p>${esc(t('guidesNote', { date: date(D.site.channelsChecked) }))}</p><ul class="files">${file(t('gLive'), g('live-tv-guide', true, true))}${file(t('gFree'), g('free-to-watch', true))}</ul>
        <div class="acts"><button type="button" class="btn" data-csv="all">${esc(t('csvTitles'))}</button><button type="button" class="btn" data-csv="now">${esc(t('csvNow'))}</button><button type="button" class="btn" data-csv="channels">${esc(t('csvChannels'))}</button></div>
        ${location.protocol === 'file:' ? '' : `<p style="margin-top:14px"><a href="on-the-box-site.zip" download>${esc(t('zip'))}</a><br>${esc(t('zipNote'))}</p>`}`) +
      sec('downloads', 'hDownloads', p('dlSub') + rows(LIVE.downloads.map(x => `<article class="row"><h3>${esc(x.n)}</h3><p>${esc(tx(x.d))}</p><div class="acts">${link(x.web, 'btn', esc(t('howItWorks')), x.n)}</div></article>`))) +
      sec('cast', 'hCast', t('casting')) + sec('sticks', 'hSticks', t('sticks')) + sec('licence', 'hLicence', p('licence')) +
      sec('parental', 'hParental', t('parental')) + sec('locks', 'hAdultLocks', t('adultLocks'));
  }

  /* ---------- spreadsheets ---------- */
  function save(name, head, lines) {
    const cell = v => '"' + String(v).replace(/"/g, '""') + '"';
    const text = '\ufeff' + [head.split(',')].concat(lines).map(l => l.map(cell).join(',')).join('\r\n') + '\r\n';
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
    a.download = name + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  function csv(kind) {
    if (kind === 'channels') {
      return save('on-the-box-channels', t('csvChanHead'), ofType('channel').map(c => [tx(c.name)].concat(BOXES.map(b => { const v = c.nums ? tx(c.nums[b[0]]) : ''; return v === '✓' ? t('carried') : v; }), c.cost ? t(c.cost) : '', c.note ? tx(c.note) : '')));
    }
    const list = kind === 'all' ? TITLES : results.length ? results : TITLES;
    save('on-the-box-' + (kind === 'all' ? 'all' : 'results'), t('csvHead'), list.map(it => [it.t, it.y, t(it.k === 'movie' ? 'film' : 'series'), genre(it.g), it.s.join(' / ') || (it.shop ? '' : t('noService')), isFree(it) ? t('yes') : '', it.shop ? t(SHOP[it.shop][0]) : '', it.r === 18 ? t('yes') : '']));
  }

  /* ---------- the address bar holds the state, so Back, reload and sharing work ---------- */
  function toHash() {
    const p = [];
    const add = (k, v) => { if (v) p.push(k + '=' + encodeURIComponent(v === true ? 1 : v)); };
    add('q', s.q.trim());
    if (s.tab === 'watch') { add('type', s.type === 'all' ? '' : s.type); add('genre', s.genre); add('on', s.svc); add('when', s.era); add('age', s.age); add('women', s.women); }
    if (s.tab === 'watch' || s.tab === 'kids' || (s.tab === 'live' && s.sub === 'channels')) add('free', s.free);
    if (s.tab === 'kids') add('family', s.family);
    if (s.tab === 'live' && s.sub === 'channels') add('cat', s.cat);
    return '#' + s.tab + (s.tab === 'live' ? '/' + s.sub : '') + (p.length ? '?' + p.join('&') : '');
  }
  function fromHash() {
    const m = /^#([a-z]+)(?:\/([a-z]+))?(?:\?(.*))?$/.exec(location.hash) || [];
    const p = {};
    (m[3] || '').split('&').forEach(x => { const i = x.indexOf('='); if (i > 0) { try { p[x.slice(0, i)] = decodeURIComponent(x.slice(i + 1)); } catch (e) { /* bad link: ignore that part */ } } });
    const pick = (v, ok, d) => (ok.indexOf(v) >= 0 ? v : d);
    Object.assign(s, BLANK, {
      tab: pick(m[1], ['watch', 'live', 'kids', 'help', 'adult'], 'watch'), sub: pick(m[2], ['free', 'channels', 'guide', 'pay', 'unlicensed'], 'free'),
      q: p.q || '', type: pick(p.type, ['movie', 'tv'], 'all'), genre: p.genre || '', svc: p.on || '',
      era: pick(p.when, ['old', '1990', '2000', '2010', '2020'], ''), age: pick(p.age, ['hide', 'only'], ''), cat: pick(p.cat, CATS, ''),
      free: p.free === '1', women: p.women === '1', family: p.family === '1'
    });
    shown = PAGE;
  }
  // Each step in the history also remembers how far down the page it was.
  let at = location.hash;
  try { history.scrollRestoration = 'manual'; } catch (e) { /* old browser: it does its own thing */ }
  const items = () => document.querySelectorAll('main .card, main .row');
  function where() {                                     // the first card in view, and how far down the screen it is
    const list = items(), bar = $('bar').getBoundingClientRect().bottom;
    if (scrollY > 0) for (let i = 0; i < list.length; i++) { const b = list[i].getBoundingClientRect(); if (b.bottom > bar) return { shown, y: scrollY, card: i, top: b.top }; }
    return { shown, y: scrollY };
  }
  function keepPlace() { try { history.replaceState(Object.assign({}, history.state, { card: undefined }, where()), ''); } catch (e) { /* not saved */ } }
  function put(push) {
    const h = toHash();
    if (h === location.hash) return;
    if (push) keepPlace();
    try { history[push ? 'pushState' : 'replaceState'](null, '', h); } catch (e) { /* some file viewers refuse: the page still works */ }
    at = location.hash;
  }
  function restore(st) {
    at = location.hash;
    fromHash();
    if (st && st.shown > PAGE) shown = Math.min(st.shown, TITLES.length);
    draw();
    backTo(st);
  }
  // Rows off the screen are not laid out until they are near, so their heights are guesses.
  // Going back to an exact place needs the real heights for a moment.
  function backTo(st) {
    const c = document.documentElement.classList;
    if (!st || !st.y) { scrollTo(0, 0); return; }
    c.add('exact'); scrollTo(0, st.y);
    const line = () => { const it = st.card >= 0 && items()[st.card]; if (it) scrollBy(0, it.getBoundingClientRect().top - st.top); };
    line();
    requestAnimationFrame(() => requestAnimationFrame(() => { c.remove('exact'); line(); }));
  }
  // New words in the search box: bring the first answer back into view.
  function toResults() {
    const y = $('main').offsetTop - $('bar').offsetHeight;
    if (scrollY > y) scrollTo(0, y);
  }

  function draw() {
    const v = { watch: 'viewTitles', kids: 'viewTitles', live: 'viewLive', help: 'viewHelp', adult: 'viewAdult' }[s.tab];
    ['viewTitles', 'viewLive', 'viewHelp', 'viewAdult'].forEach(id => { $(id).hidden = id !== v; });
    each('[data-tab]', b => { if (b.dataset.tab === s.tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    if ($('q').value !== s.q) $('q').value = s.q;
    $('qClear').hidden = !s.q;
    $('adultLink').hidden = s.tab === 'kids' || adultOff();
    if (v === 'viewTitles') drawTitles(); else if (v === 'viewLive') drawLive(); else if (v === 'viewHelp') drawHelp(); else drawAdult();
  }
  function go(where) {
    const w = where.split('/');
    const q = w[0] === 'live' && w[1] === 'channels' ? s.q : '';
    const was = s.tab;
    s.tab = w[0]; if (w[1]) s.sub = w[1];
    if (s.tab === 'help' || s.tab === 'adult') s.q = '';
    else if (was === 'help' || was === 'adult') s.q = q;
    put(true); shown = PAGE; draw(); scrollTo(0, 0);
  }
  function change(patch) { Object.assign(s, patch); shown = PAGE; put(false); draw(); }
  function reset() { const keep = s.tab; Object.assign(s, BLANK, { tab: keep, cat: '' }); shown = PAGE; put(false); draw(); }

  function applyLang() {
    document.documentElement.lang = lang === 'es' ? 'es' : 'en-GB';
    document.title = t('pageTitle');
    each('[data-t]', e => { e.textContent = t(e.dataset.t); });
    each('[data-t-label]', e => e.setAttribute('aria-label', t(e.dataset.tLabel)));
    $('q').placeholder = t('searchPh');
    each('[data-lang]', b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    $('updated').textContent = t('updated', { date: date(D.site.updated) });
    if (sheetTitle) $('sheetBody').innerHTML = sheetHTML(sheetTitle);
    draw();
  }

  /* ---------- events ---------- */
  let typing;
  $('q').addEventListener('input', () => {
    clearTimeout(typing);
    $('qClear').hidden = !$('q').value;
    typing = setTimeout(() => {
      const patch = { q: $('q').value };
      if (s.tab === 'help' || s.tab === 'adult') { patch.tab = 'watch'; }
      change(patch); toResults();
    }, 150);
  });
  $('searchForm').addEventListener('submit', e => { e.preventDefault(); clearTimeout(typing); change({ q: $('q').value, tab: s.tab === 'help' || s.tab === 'adult' ? 'watch' : s.tab }); toResults(); $('q').blur(); });
  $('qClear').addEventListener('click', () => { change({ q: '' }); toResults(); $('q').focus(); });
  $('home').addEventListener('click', e => { e.preventDefault(); Object.assign(s, BLANK, { cat: '' }); go('watch'); });
  $('adultLink').addEventListener('click', e => { e.preventDefault(); go('adult'); });
  $('more').addEventListener('click', () => {
    const from = shown; shown += PAGE;
    $('grid').insertAdjacentHTML('beforeend', results.slice(from, shown).map(card).join(''));
    $('more').hidden = shown >= results.length;
    drawCount();
    const next = $('grid').children[from]; if (next) next.querySelector('button').focus();
  });
  [['fGenre', 'genre'], ['fService', 'svc'], ['fWhen', 'era'], ['fAge', 'age'], ['cat', 'cat']].forEach(x => $(x[0]).addEventListener('change', e => change({ [x[1]]: e.target.value })));
  $('fWomen').addEventListener('change', e => change({ women: e.target.checked }));
  $('box').addEventListener('change', e => { box = e.target.value; store.set('otb-box', box); drawLive(); });
  ['freeBtn', 'kidsFree', 'chanFree'].forEach(id => $(id).addEventListener('click', () => change({ free: !s.free })));
  $('kidsFamily').addEventListener('click', () => change({ family: !s.family }));
  $('filterBtn').addEventListener('click', () => { const on = $('filterBtn').getAttribute('aria-expanded') !== 'true'; $('filterBtn').setAttribute('aria-expanded', on); $('filters').hidden = !on; if (on) drawFilterLists(); });

  document.addEventListener('click', e => {
    const b = e.target.closest('button,a'); if (!b) return;
    const d = b.dataset;
    if (d.title) openSheet(TITLES[+d.title], b);
    else if (d.tab) go(d.tab === 'live' ? 'live/' + s.sub : d.tab);
    else if (d.sub) { s.q = ''; go('live/' + d.sub); }
    else if (d.go) go(d.go);
    else if (d.type) change({ type: d.type });
    else if (d.lang) { lang = d.lang; store.set('otb-lang', lang); applyLang(); }
    else if (d.off) { change({ [d.off]: d.off === 'women' ? false : '' }); $('filterBtn').focus(); }
    else if (d.clear !== undefined) { reset(); $('q').focus(); }
    else if (d.csv) csv(d.csv);
    else if (b.id === 'adultYes') { adultOk = true; session.set('otb-18', '1'); drawAdult(); $('main').focus(); }
    else if (b.id === 'adultShut') { adultOk = false; session.set('otb-18', ''); go('watch'); }
    else if (b.id === 'install') install();
  });
  document.addEventListener('change', e => {
    if (e.target.id === 'setTv') { store.set('otb-tv', e.target.checked ? '1' : '0'); tvMode(e.target.checked); }
    if (e.target.id === 'setAdult') { store.set('otb-no-adult', e.target.checked ? '1' : ''); $('adultLink').hidden = e.target.checked; }
  });
  addEventListener('popstate', e => {
    const ours = skipPop; skipPop = false;
    if (ours && !isSheet(e.state) && location.hash === at) return;           // our own step back after the chooser was closed
    if (isSheet(e.state)) { restore(e.state); openSheet(TITLES[e.state.sheet]); return; }
    const same = sheet.open && location.hash === at;
    if (sheet.open) closeSheet();
    if (!same) restore(e.state);
  });
  addEventListener('hashchange', () => { if (location.hash !== at) restore(); });
  addEventListener('pagehide', keepPlace);

  let raf = 0;
  addEventListener('scroll', () => {
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; $('toTop').hidden = scrollY < 1200; });
  }, { passive: true });
  $('toTop').addEventListener('click', () => { scrollTo(0, 0); $('q').focus({ preventScroll: true }); });

  /* ---------- TV mode, install, offline ---------- */
  function tvMode(on) { document.documentElement.classList.toggle('tv', on); }
  const saved = store.get('otb-tv');
  tvMode(saved ? saved === '1' : /SMART-?TV|SmartTV|Tizen.*TV|Web0S|webOS.*TV|HbbTV|NetCast|BRAVIA|GoogleTV|Android TV|AFT[A-Z]|CrKey|VIZIO/i.test(navigator.userAgent));

  addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; });
  function install() {
    const say = () => { hint = hintKey(); drawHelp(); };
    if (!prompt) return say();
    const p = prompt; prompt = null;
    // some browsers never answer, so stop waiting after four seconds and show the steps
    Promise.race([Promise.resolve(p.prompt()).then(() => p.userChoice), new Promise(r => setTimeout(r, 4000))])
      .then(c => { if (!c || c.outcome !== 'accepted') say(); }, say);
  }
  if (online) addEventListener('load', () => { navigator.serviceWorker.register('service-worker.js').catch(() => {}); });

  const came = history.state;
  fromHash();
  if (came && came.shown > PAGE) shown = Math.min(came.shown, TITLES.length);
  applyLang();
  if (came && came.y) backTo(came);
  if (isSheet(came)) openSheet(TITLES[came.sheet]);
}());
