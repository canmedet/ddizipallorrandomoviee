/* ==========================================================================
   RandoMovie — arayüz davranışları (backend yok; her şey tarayıcıda taklit edilir)
   Ortak parçalar: üst menü, arama, alt bilgi, mobil menü + sayfa çizicileri.
   Sayfa türü <body data-page="..."> ile seçilir.
   ========================================================================== */
(function () {
  'use strict';
  const D = window.RM_DATA;
  const BRAND = 'RandoMovie';
  const LANG = (window.I18N && window.I18N.lang) || 'tr';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const qs = new URLSearchParams(location.search);
  const IMG = 'assets/img/';
  const poster = id => IMG + 'p-' + id + '.jpg';
  const backdrop = id => IMG + 'b-' + id + '.jpg';
  const allSeries = D.series;
  const series = D.series.filter(s => s.type === 'dizi');
  const anime = D.series.filter(s => s.type === 'anime');
  const movies = D.movies;
  const byId = id => allSeries.find(s => s.id === id) || movies.find(m => m.id === id);

  /* ---------- Yerel durum (localStorage) ---------- */
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem('rm_' + k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('rm_' + k, JSON.stringify(v)); } catch (e) {} }
  };
  const user = () => store.get('user', null);
  const isFollow = id => store.get('follow', []).includes(id);
  const toggleFollow = id => { let f = store.get('follow', []); f = f.includes(id) ? f.filter(x => x !== id) : f.concat(id); store.set('follow', f); return f.includes(id); };
  const watchedMap = () => store.get('watched', {});
  const isWatched = key => !!watchedMap()[key];
  const setWatched = (key, on) => { const w = watchedMap(); if (on) w[key] = Date.now(); else delete w[key]; store.set('watched', w); };

  /* ---------- İkonlar ---------- */
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    trend: '<rect x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M11 8.5h2v8" fill="none" stroke="currentColor" stroke-width="1.6"/>',
    tv: '<rect x="2.5" y="5.5" width="19" height="13" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="5" y="15" font-size="6.5" font-weight="700" fill="currentColor" font-family="Arial">TV</text><path d="M13 9.5h5M13 12h5M13 14.5h5" stroke="currentColor" stroke-width="1.2"/>',
    film: '<rect x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 8.5v7l5.5-3.5z" fill="currentColor"/>',
    anime: '<rect x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m12 7.5 1.3 2.8 3 .3-2.3 2 .7 3-2.7-1.6-2.7 1.6.7-3-2.3-2 3-.3z" fill="currentColor"/>',
    user: '<circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" fill="currentColor"/>',
    search: '<circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    left: '<path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    right: '<path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    down: '<path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    star: '<path d="m12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6L2.5 9.3l6.6-.8z" fill="currentColor"/>',
    heart: '<path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 6.6 4.5 4.5 0 0 1 20 9.5c0 6.1-8 11-8 11z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    heartf: '<path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 6.6 4.5 4.5 0 0 1 20 9.5c0 6.1-8 11-8 11z" fill="currentColor"/>',
    reply: '<path d="M4 12a8 8 0 1 1 3.3 6.5L4 20l1.2-3.6A8 8 0 0 1 4 12z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    alert: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5v5.5M12 16v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    box: '<rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>',
    boxc: '<rect x="4" y="4" width="16" height="16" rx="2" fill="currentColor"/><path d="m8 12 3 3 5-6" fill="none" stroke="#000" stroke-width="2.2"/>',
    play: '<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>',
    ff: '<path d="M3 5.5v13l9-6.5zM12 5.5v13l9-6.5z" fill="currentColor"/>',
    users: '<circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M15.5 5.2a3 3 0 0 1 0 5.8M18 13.8c1.8.7 3 2.5 3 5.2" fill="none" stroke="currentColor" stroke-width="1.7"/>',
    reel: '<rect x="3.5" y="4.5" width="17" height="15" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M7.5 4.5v15M16.5 4.5v15M3.5 9h4M3.5 15h4M16.5 9h4M16.5 15h4" stroke="currentColor" stroke-width="1.5"/>',
    comment: '<path d="M4 5h16v11H9l-5 4z" fill="currentColor"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    dots: '<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>',
    pause: '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/>',
    vol: '<path d="M4 9.5h4L13 5v14l-5-4.5H4z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2"/>'
  };
  const ic = (n, cls) => '<svg class="svg' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + P[n] + '</svg>';

  /* ---------- Yardımcılar ---------- */
  const ago = h => h < 24 ? h + ' saat önce' : Math.floor(h / 24) + ' gün önce';
  const fmtViews = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + 'm' : n >= 1e5 ? Math.round(n / 1e3) + 'b' : n >= 1e3 ? (n / 1e3).toFixed(1).replace('.0', '') + 'b' : String(n);
  const epCount = s => s.seasons.reduce((a, b) => a + b, 0);
  const lastEp = s => ({ s: s.seasons.length, e: s.seasons[s.seasons.length - 1] });
  const urlOf = x => x.type === 'film' ? 'film.html?id=' + x.id : 'dizi.html?id=' + x.id;
  const epUrl = (id, s, e) => 'bolum.html?id=' + id + '&s=' + s + '&e=' + e;
  const toast = msg => { let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); } t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200); };
  const topBy = (arr, key) => arr.slice().sort((a, b) => b[key] - a[key]);

  /* ---------- Ortak parçalar ---------- */
  const page = document.body.dataset.page || 'home';
  function header() {
    const navs = [['home', 'index.html', 'Anasayfa', 'home'], ['trend', 'trendler.html', 'Trend', 'trend'], ['diziler', 'diziler.html', 'Diziler', 'tv'], ['filmler', 'filmler.html', 'Filmler', 'film'], ['anime', 'anime.html', 'Anime', 'anime']];
    const act = { dizi: 'diziler', bolum: 'diziler', film: 'filmler' }[page] || page;
    const u = user();
    const av = u ? '<img src="' + IMG + 'u-' + (u.av || 1) + '.jpg" alt="">' : ic('user');
    return '<header class="hdr">' +
      '<a class="logo" href="index.html" aria-label="' + BRAND + ' ana sayfa"><img src="assets/logo.svg" alt="' + BRAND + '"></a>' +
      '<nav class="nav" aria-label="Ana menü">' + navs.map(n => '<a href="' + n[1] + '"' + (act === n[0] ? ' class="active"' : '') + '>' + ic(n[3]) + n[2] + '</a>').join('') +
      '<a class="avatar-btn" href="' + (u ? 'profil.html' : 'giris.html') + '" title="' + (u ? esc(u.name) : 'Giriş yap') + '" style="opacity:1">' + av + '</a></nav>' +
      '<div class="hdr-mobile"><a href="arama.html" aria-label="Ara">' + ic('search') + '</a></div></header>';
  }
  function searchBar(big) {
    return '<form class="search" role="search" action="arama.html">' +
      '<div class="type"><select name="t" aria-label="Tür"><option value="">Hepsi</option><option value="dizi">Diziler</option><option value="film">Filmler</option><option value="anime">Anime</option></select></div>' +
      '<input name="q" type="search" autocomplete="off" placeholder="Arama Yap..." aria-label="Arama"' + (big ? ' autofocus' : '') + '>' +
      '<div class="search-results" role="listbox"></div></form>';
  }
  function footer() {
    const tr = topBy(series, 'views').slice(0, 5);
    const nw = movies.slice().sort((a, b) => a.added - b.added).slice(0, 5);
    return '<div class="foot-bar"><span>' + BRAND + ' tarafından tasarlandı.</span><div class="foot-r"><div class="langsw" data-i18n-skip>' + ['tr', 'en'].map(l => '<button type="button" data-lang="' + l + '"' + (LANG === l ? ' class="on"' : '') + '>' + l.toUpperCase() + '</button>').join('') + '</div><small>© ' + new Date().getFullYear() + '</small></div></div>' +
      '<div class="foot-line"></div>' +
      '<footer class="foot"><div><a class="logo" href="index.html"><img src="assets/logo.svg" alt="' + BRAND + '"></a></div>' +
      '<div class="foot-cols"><div><h5>Trend Diziler</h5><ul>' + tr.map(s => '<li><a href="' + urlOf(s) + '">' + esc(s.title) + '</a></li>').join('') + '</ul></div>' +
      '<div><h5>Yeni Filmler</h5><ul>' + nw.map(s => '<li><a href="' + urlOf(s) + '">' + esc(s.title) + '</a></li>').join('') + '</ul></div>' +
      '<div><h5>Kısayollar</h5><ul><li><a href="yeni-bolumler.html">Yeni Bölümler</a></li><li><a href="trendler.html">Trendler</a></li><li><a href="arama.html">Arama</a></li><li><a href="giris.html">Giriş Yap</a></li><li><a href="kayit.html">Üye Ol</a></li></ul></div></div></footer>';
  }
  function mobileNav() {
    const items = [['home', 'index.html', 'Ana Sayfa', 'home'], ['arama', 'arama.html', 'Arama', 'search'], ['diziler', 'diziler.html', 'Diziler', 'tv'], ['filmler', 'filmler.html', 'Filmler', 'film'], ['profil', user() ? 'profil.html' : 'giris.html', 'Profil', 'user']];
    const act = { dizi: 'diziler', bolum: 'diziler', film: 'filmler', giris: 'profil', kayit: 'profil' }[page] || page;
    return '<nav class="mnav" aria-label="Mobil menü"><div class="in">' + items.map(i => '<a href="' + i[1] + '"' + (act === i[0] ? ' class="active"' : '') + '>' + ic(i[3]) + '<span>' + i[2] + '</span></a>').join('') + '</div></nav>';
  }

  /* ---------- Canlı arama ---------- */
  function searchIndex(q, t) {
    q = q.trim().toLocaleLowerCase('tr');
    if (q.length < 2) return [];
    const pool = (t === 'film' ? movies : t === 'dizi' ? series : t === 'anime' ? anime : allSeries.concat(movies));
    return pool.filter(x => (x.title + ' ' + x.orig + ' ' + x.genres.join(' ') + ' ' + x.year).toLocaleLowerCase('tr').includes(q)).slice(0, 12);
  }
  const typeLabel = x => x.type === 'film' ? 'Film' : x.type === 'anime' ? 'Anime' : 'Dizi';
  const srItem = x => '<a class="sr-item" href="' + urlOf(x) + '"><img src="' + poster(x.id) + '" alt="" loading="lazy"><div><b>' + esc(x.title) + '</b><small>' + typeLabel(x) + ' · ' + x.year + ' · ' + x.genres.slice(0, 2).join(', ') + '</small></div></a>';
  function wireSearch(form) {
    const inp = $('input', form), sel = $('select', form), box = $('.search-results', form);
    if (qs.get('q') && page === 'arama') { inp.value = qs.get('q'); sel.value = qs.get('t') || ''; }
    const run = () => {
      if (page === 'arama') return renderSearchPage(inp.value, sel.value);
      const r = searchIndex(inp.value, sel.value);
      if (inp.value.trim().length < 2) { box.classList.remove('open'); return; }
      box.innerHTML = r.length ? r.map(srItem).join('') : '<div class="sr-empty">“' + esc(inp.value) + '” için sonuç bulunamadı.</div>';
      box.classList.add('open');
    };
    inp.addEventListener('input', run); sel.addEventListener('change', run);
    inp.addEventListener('focus', run);
    document.addEventListener('click', e => { if (!form.contains(e.target)) box.classList.remove('open'); });
    form.addEventListener('keydown', e => {
      const items = $$('.sr-item', box); if (!items.length) return;
      let i = items.findIndex(x => x.classList.contains('focus'));
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (i > -1) items[i].classList.remove('focus'); i = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length; items[i].classList.add('focus'); items[i].scrollIntoView({ block: 'nearest' }); }
      if (e.key === 'Enter' && i > -1) { e.preventDefault(); location.href = items[i].href; }
      if (e.key === 'Escape') box.classList.remove('open');
    });
    if (page === 'arama') run();
  }
  function renderSearchPage(q, t) {
    const out = $('#results'); if (!out) return;
    const hint = $('.search-hint');
    if (q.trim().length < 2) { hint.style.display = ''; hint.textContent = 'Arama yapmak için yukarıdaki kutuya birkaç kelime yazabilirsiniz.'; out.innerHTML = ''; return; }
    const r = searchIndex(q, t);
    hint.textContent = r.length ? '“' + q + '” için ' + r.length + ' sonuç' : '“' + q + '” için sonuç bulunamadı.';
    out.innerHTML = r.length ? '<div class="mv-grid">' + r.map(mvCard).join('') + '</div>' : '';
    history.replaceState(null, '', 'arama.html?q=' + encodeURIComponent(q) + (t ? '&t=' + t : ''));
  }

  /* ---------- Kart şablonları ---------- */
  const topCard = (x, i) => '<a class="top-card" href="' + urlOf(x) + '" title="' + esc(x.title) + ' izle"><div class="pos"><span class="num">' + String(i + 1).padStart(2, '0') + '</span>' +
    '<img class="glow" src="' + poster(x.id) + '" alt="" loading="lazy"><img class="poster" src="' + poster(x.id) + '" alt="' + esc(x.title) + '" loading="lazy"></div></a>';
  const epCard = ep => { const s = byId(ep.sid); return '<a class="ep-card" href="' + epUrl(s.id, ep.s, ep.e) + '"><img src="' + backdrop(s.id) + '" alt="" loading="lazy"><div class="t"><h4>' + esc(s.title) + '</h4><p>' + ep.s + '. Sezon ' + ep.e + '. Bölüm</p><small>' + ago(ep.h) + '</small></div></a>'; };
  const mvCard = x => '<a class="mv-card" href="' + urlOf(x) + '"><div class="pos"><img src="' + poster(x.id) + '" alt="' + esc(x.title) + '" loading="lazy"><div class="badges">' +
    (x.type === 'film' ? (x.dub ? '<span class="badge">Dublaj</span>' : '') + (x.sub ? '<span class="badge">Altyazı</span>' : '') : '<span class="badge">' + typeLabel(x) + '</span>') +
    '</div><div class="meta"><span>' + x.year + '</span><b>' + ic('star') + x.imdb.toFixed(1) + '</b></div></div><h3>' + esc(x.title) + '</h3></a>';
  const aCard = x => '<a class="a-card" href="' + urlOf(x) + '"><div class="pos"><img src="' + backdrop(x.id) + '" alt="' + esc(x.title) + '" loading="lazy"><span class="imdb"><b>IMDb</b>' + x.imdb.toFixed(1) + '</span></div>' +
    '<h3>' + esc(x.title) + '</h3><p>' + esc(x.desc) + '</p><div class="tags">' + x.genres.map(g => '<span>' + g + '</span>').join('') + '<span>' + x.year + '</span></div></a>';
  const secHead = (eyebrow, title, extra) => '<div class="sec-head"><p class="eyebrow">' + eyebrow + '</p><div class="row"><h2>' + title + '</h2>' + (extra || '') + '</div></div>';
  const arrows = id => '<div class="arrows"><button class="round-btn" data-scroll="' + id + '" data-dir="-1" aria-label="Geri">' + ic('left') + '</button><button class="round-btn" data-scroll="' + id + '" data-dir="1" aria-label="İleri">' + ic('right') + '</button></div>';
  function wireArrows(root) { $$('[data-scroll]', root).forEach(b => b.addEventListener('click', () => { const el = document.getElementById(b.dataset.scroll); el.scrollBy({ left: b.dataset.dir * el.clientWidth * .8, behavior: 'smooth' }); })); }

  /* ---------- Sayfalar ---------- */
  const R = {};
  R.home = main => {
    const trS = topBy(series, 'views').slice(0, 10), trM = topBy(movies, 'views').slice(0, 10);
    const plats = ['Tümü'].concat(D.platforms);
    main.innerHTML =
      '<section class="sec"><div class="sec-pad">' + secHead('Trend Diziler', 'Bu Hafta En Çok İzlenenler', arrows('top-s')) + '</div>' +
      '<div class="top-row no-scrollbar" id="top-s">' + trS.map(topCard).join('') + '</div></section>' +
      '<section class="sec sec-pad">' + '<div class="sec-head"><p class="eyebrow">' + BRAND + '</p><div class="row"><h2>Güncel Bölümler</h2></div>' +
      '<div class="tabs no-scrollbar" role="tablist">' + plats.map((p, i) => '<button class="tab' + (i ? '' : ' active') + '" data-plat="' + p + '" role="tab">' + p + '</button>').join('') +
      '<a class="see-all" href="yeni-bolumler.html">Tümünü Gör</a></div></div><div class="ep-grid" id="eps"></div></section>' +
      '<div class="divider"></div>' +
      '<section class="sec"><div class="sec-pad">' + secHead('Trend Filmler', 'Bu Hafta En Çok İzlenenler', arrows('top-m')) + '</div>' +
      '<div class="top-row no-scrollbar" id="top-m">' + trM.map(topCard).join('') + '</div></section>' +
      '<div class="divider"></div>' +
      '<section class="sec sec-pad">' + secHead('Trend Filmler', 'Son Eklenen Filmler') + '<div class="mv-grid">' + movies.slice().sort((a, b) => a.added - b.added).slice(0, 12).map(mvCard).join('') + '</div></section>' +
      '<div class="divider"></div>' +
      '<section class="about"><h1>' + BRAND + ' ile izlemek, bir ayrıcalıktır!</h1><p><a href="index.html">' + BRAND + '</a>, film ve dizi arşivini sade ve hızlı bir arayüzle sunan örnek bir platform şablonudur. Bu metin alanı, sitenizi tanıtan kısa bir açıklama veya duyuru için ayrılmıştır; kendi içeriğinizle değiştirebilir, arama motorları için anahtar kelimelerinizi burada kullanabilirsiniz.</p></section>';
    const draw = plat => { const list = D.episodes.filter(e => plat === 'Tümü' || byId(e.sid).platform === plat).slice(0, 18); $('#eps').innerHTML = list.length ? list.map(epCard).join('') : '<div class="empty" style="grid-column:1/-1">Bu platformda yeni bölüm yok.</div>'; };
    draw('Tümü');
    $$('.tab', main).forEach(b => b.addEventListener('click', () => { $$('.tab', main).forEach(x => x.classList.toggle('active', x === b)); draw(b.dataset.plat); $('.see-all').href = 'yeni-bolumler.html' + (b.dataset.plat === 'Tümü' ? '' : '?platform=' + encodeURIComponent(b.dataset.plat)); }));
    wireArrows(main);
  };

  R.trend = main => {
    const today = topBy(series, 'follow').slice(0, 4);
    const month = topBy(allSeries, 'views').slice(0, 22);
    main.innerHTML = '<div class="trend-page"><h2>Bugünkü Trendler</h2></div><div class="today">' + today.map(s => '<a href="' + urlOf(s) + '"><img src="' + poster(s.id) + '" alt="' + esc(s.title) + '" loading="lazy"><b>' + esc(s.title) + '</b><small>' + s.seasons.length + ' sezon • ' + epCount(s) + ' bölüm</small></a>').join('') + '</div>' +
      '<div class="divider" style="margin-top:0"></div><div class="trend-page" style="padding-top:16px"><h2>Bu Ayki Trendler</h2></div><div class="rank">' +
      month.map((s, i) => '<a href="' + urlOf(s) + '"><span class="no">' + (i + 1) + '</span><img src="' + poster(s.id) + '" alt="" loading="lazy"><div class="t"><b>' + esc(s.title) + '</b><small>' + s.genres.join(' - ') + '</small></div><div class="st"><span>' + ic('comment') + s.comments + '</span><span>' + ic('star') + s.imdb + '</span></div></a>').join('') + '</div>';
  };

  R.list = main => {
    const plat = qs.get('platform');
    const list = D.episodes.filter(e => !plat || byId(e.sid).platform === plat);
    const per = 24; let pg = Math.max(1, +qs.get('p') || 1);
    const draw = () => {
      const pages = Math.max(1, Math.ceil(list.length / per)); pg = Math.min(pg, pages);
      main.innerHTML = '<div class="list-page"><h1>Yeni Eklenen Bölümler' + (plat ? ' · ' + esc(plat) : '') + '</h1><div class="ep-grid">' + list.slice((pg - 1) * per, pg * per).map(epCard).join('') + '</div>' + pager(pg, pages) + '</div>';
      wirePager(main, p => { pg = p; draw(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    };
    draw();
  };
  function pager(pg, pages) {
    if (pages < 2) return '';
    let h = '<div class="pager">' + (pg > 1 ? '<button data-p="' + (pg - 1) + '">Önceki</button>' : '');
    for (let i = 1; i <= pages; i++) h += '<button data-p="' + i + '"' + (i === pg ? ' class="active"' : '') + '>' + i + '</button>';
    return h + (pg < pages ? '<button data-p="' + (pg + 1) + '">Sonraki</button>' : '') + '</div>';
  }
  function wirePager(root, cb) { $$('.pager button', root).forEach(b => b.addEventListener('click', () => cb(+b.dataset.p))); }

  /* Arşiv: diziler / filmler / anime */
  function archive(main, kind) {
    const pool = kind === 'film' ? movies : kind === 'anime' ? anime : series;
    const title = kind === 'film' ? 'Filmler' : kind === 'anime' ? 'Anime' : 'Diziler';
    const label = kind === 'film' ? 'Film Arşivi' : kind === 'anime' ? 'Anime Arşivi' : 'Dizi Arşivi';
    const countries = [...new Set(pool.map(x => x.country))].sort();
    const genres = [...new Set(pool.flatMap(x => x.genres))].sort((a, b) => a.localeCompare(b, 'tr'));
    const langs = kind === 'film' ? ['Dublaj', 'Altyazı'] : [...new Set(pool.map(x => x.lang))].sort();
    const st = { q: '', c: [], g: qs.get('tur') ? [qs.get('tur')] : [], y1: '', y2: '', imdb: 0, l: [], sort: 'added', dir: 'desc', p: 1 };
    const acc = (id, name, body) => '<div class="acc" data-acc="' + id + '"><button type="button">' + ic('right') + name + '</button><div class="opts">' + body + '</div></div>';
    const checks = (key, arr) => arr.map(v => '<label><input type="checkbox" data-k="' + key + '" value="' + esc(v) + '"' + (st[key].includes(v) ? ' checked' : '') + '>' + esc(v) + '</label>').join('');
    main.innerHTML = '<div class="archive"><aside class="filters"><h4>' + label + '</h4><input type="search" id="f-q" placeholder="' + (kind === 'film' ? 'Film' : 'Dizi') + ' Adı, imdb..">' +
      acc('c', 'Ülke Seçimi', checks('c', countries)) + acc('g', 'Kategori Seçimi', checks('g', genres)) +
      acc('y', 'Yıl Aralığı', '<div class="range"><input id="f-y1" type="number" placeholder="1990" min="1900" max="2100"><input id="f-y2" type="number" placeholder="2026" min="1900" max="2100"></div>') +
      acc('i', 'IMDb', [0, 6, 7, 8].map(v => '<label><input type="radio" name="imdb" value="' + v + '"' + (v ? '' : ' checked') + '>' + (v ? v + '+ puan' : 'Hepsi') + '</label>').join('')) +
      acc('l', kind === 'film' ? 'Dil Seçeneği' : 'Dil', checks('l', langs)) +
      '<button class="btn btn-gray" id="f-go" type="button">Seçimleri Filtrele</button></aside>' +
      '<section><div class="arch-head"><h1>' + title + '</h1><span class="count" id="f-count"></span>' +
      '<div class="wsel"><select id="f-sort" aria-label="Sıralama"><option value="added">Sıralama</option><option value="imdb">IMDb Puanı</option><option value="year">Yıl</option><option value="views">İzlenme</option><option value="title">İsim</option></select></div>' +
      '<div class="wsel"><select id="f-dir" aria-label="Sıralama tipi"><option value="desc">Sıralama Tipi</option><option value="desc">Azalan</option><option value="asc">Artan</option></select></div>' +
      '<button class="btn-wo" id="f-go2" type="button">Seçimi<br>Filtrele</button></div><div id="f-out"></div></section></div>';
    if (st.g.length) $('[data-acc=g]').classList.add('open');
    $$('.acc>button', main).forEach(b => b.addEventListener('click', () => b.parentElement.classList.toggle('open')));
    const read = () => {
      st.q = $('#f-q').value.trim().toLocaleLowerCase('tr');
      ['c', 'g', 'l'].forEach(k => st[k] = $$('input[data-k=' + k + ']:checked', main).map(i => i.value));
      st.y1 = +$('#f-y1').value || 0; st.y2 = +$('#f-y2').value || 9999;
      st.imdb = +($('input[name=imdb]:checked', main) || {}).value || 0;
      st.sort = $('#f-sort').value; st.dir = $('#f-dir').value;
    };
    const draw = () => {
      let r = pool.filter(x => (!st.q || (x.title + ' ' + x.orig + ' ' + x.imdb).toLocaleLowerCase('tr').includes(st.q)) &&
        (!st.c.length || st.c.includes(x.country)) && (!st.g.length || st.g.some(g => x.genres.includes(g))) &&
        x.year >= (st.y1 || 0) && x.year <= (st.y2 || 9999) && x.imdb >= st.imdb &&
        (!st.l.length || (kind === 'film' ? st.l.some(l => (l === 'Dublaj' && x.dub) || (l === 'Altyazı' && x.sub)) : st.l.includes(x.lang))));
      const k = st.sort, m = st.dir === 'asc' ? 1 : -1;
      r.sort((a, b) => k === 'title' ? m * a.title.localeCompare(b.title, 'tr') : k === 'added' ? -m * (a.added - b.added) : m * (a[k] - b[k]));
      const per = 12, pages = Math.max(1, Math.ceil(r.length / per)); st.p = Math.min(st.p, pages);
      $('#f-count').textContent = r.length + ' içerik';
      $('#f-out').innerHTML = r.length ? '<div class="arch-grid">' + r.slice((st.p - 1) * per, st.p * per).map(aCard).join('') + '</div>' + pager(st.p, pages) : '<div class="empty">Seçimlerinize uygun içerik bulunamadı.</div>';
      wirePager($('#f-out'), p => { st.p = p; draw(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    };
    const go = () => { read(); st.p = 1; draw(); };
    $('#f-go').addEventListener('click', go); $('#f-go2').addEventListener('click', go);
    $('#f-q').addEventListener('input', go); $('#f-sort').addEventListener('change', go); $('#f-dir').addEventListener('change', go);
    read(); draw();
  }
  R.diziler = m => archive(m, 'dizi');
  R.filmler = m => archive(m, 'film');
  R.anime = m => archive(m, 'anime');

  /* Dizi detay */
  R.dizi = main => {
    const s = allSeries.find(x => x.id === qs.get('id')) || series[0];
    document.title = s.title + ' izle | ' + BRAND;
    const le = lastEp(s);
    let season = +qs.get('sezon') || 1;
    main.innerHTML = '<section class="hero"><img class="bd" src="' + backdrop(s.id) + '" alt=""><div class="in"><a class="ps" href="' + epUrl(s.id, 1, 1) + '"><img src="' + poster(s.id) + '" alt="' + esc(s.title) + '">' + ic('play') + '</a>' +
      '<div><h1>' + esc(s.title) + '</h1><div class="m"><span>' + s.year + '</span><i></i><span>' + s.seasons.length + ' Sezon</span><i></i><span style="display:flex;gap:4px;align-items:center">' + ic('star') + s.imdb.toFixed(1) + '</span></div>' +
      '<div class="acts"><a class="btn btn-white" href="' + epUrl(s.id, 1, 1) + '">' + ic('play') + 'İlk Bölümü İzle</a><a class="btn btn-red" href="' + epUrl(s.id, le.s, le.e) + '">' + ic('ff') + 'Son Bölüm İzle</a>' +
      '<button class="btn btn-outline' + (isFollow(s.id) ? ' on' : '') + '" id="follow">' + ic(isFollow(s.id) ? 'heartf' : 'heart') + '<span>' + (isFollow(s.id) ? 'Takip Ediliyor' : 'Takip Et') + '</span></button></div></div></div></section>' +
      '<div class="detail"><div><h3>' + (s.type === 'anime' ? 'Anime' : 'Dizi') + ' Hakkında</h3><div class="about-box"><p>' + esc(s.desc) + '</p><div class="facts"><div><small>Tür</small><b>' + s.genres.join(' ') + '</b></div><div><small>İlk Yayın</small><b>' + s.year + '</b></div><div><small>Dil</small><b>' + s.lang + '</b></div><div><small>Ülke</small><b>' + s.country + '</b></div><div><small>Platform</small><b>' + s.platform + '</b></div><div><small>Takipçi</small><b>' + s.follow.toLocaleString('tr') + '</b></div></div></div>' +
      '<div class="eps-head"><h2>Bölümler</h2><div class="sel"><select id="season" aria-label="Sezon">' + s.seasons.map((n, i) => '<option value="' + (i + 1) + '"' + (i + 1 === season ? ' selected' : '') + '>' + (i + 1) + '. Sezon</option>').join('') + '</select></div></div><div class="ep-boxes" id="ep-boxes"></div></div>' +
      '<aside><h3>Oyuncular</h3><div class="cast">' + s.cast.map(c => '<a href="arama.html?q=' + encodeURIComponent(c[1]) + '"><img src="' + IMG + 'a-' + c[0] + '.jpg" alt="" loading="lazy"><div><b>' + esc(c[1]) + '</b><small>' + esc(c[2]) + '</small></div></a>').join('') + '</div></aside></div>';
    const drawEps = () => { const n = s.seasons[season - 1]; let h = ''; for (let e = 1; e <= n; e++) h += '<a class="ep-box' + (isWatched(s.id + ':' + season + ':' + e) ? ' watched' : '') + '" href="' + epUrl(s.id, season, e) + '"><span class="n">' + e + '</span><span><b>' + esc(s.title) + '</b>' + season + '. Sezon ' + e + '. Bölüm</span></a>'; $('#ep-boxes').innerHTML = h; };
    drawEps();
    $('#season').addEventListener('change', e => { season = +e.target.value; drawEps(); });
    $('#follow').addEventListener('click', e => { const on = toggleFollow(s.id); const b = e.currentTarget; b.classList.toggle('on', on); b.innerHTML = ic(on ? 'heartf' : 'heart') + '<span>' + (on ? 'Takip Ediliyor' : 'Takip Et') + '</span>'; toast(on ? s.title + ' takip listene eklendi.' : 'Takipten çıkarıldı.'); });
  };

  /* Oynatıcı (yer tutucu) */
  function player(id, label) {
    return '<div class="player" id="player"><img class="bg" src="' + backdrop(id) + '" alt=""><button class="play" aria-label="Oynat">' + ic('play') + '</button>' +
      '<div class="msg">Bu bir arayüz şablonudur — oynatıcı yer tutucudur.</div>' +
      '<div class="ctrl"><button class="pp" aria-label="Duraklat">' + ic('pause') + '</button><span class="tm">00:00</span><div class="bar"><i></i></div><span>' + label + '</span>' + ic('vol') + ic('full') + '</div></div>';
  }
  function wirePlayer() {
    const p = $('#player'); if (!p) return; let t = 0, h = null;
    const tick = () => { t++; $('.tm', p).textContent = String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); $('.bar i', p).style.width = Math.min(100, t / 2400 * 100) + '%'; };
    const start = () => { p.classList.add('started'); $('.play', p).style.display = 'none'; if (!h) h = setInterval(tick, 1000); };
    $('.play', p).addEventListener('click', start);
    $('.pp', p).addEventListener('click', () => { if (h) { clearInterval(h); h = null; $('.pp', p).innerHTML = ic('play'); } else { h = setInterval(tick, 1000); $('.pp', p).innerHTML = ic('pause'); } });
  }
  function reportModal() {
    if ($('#report')) return $('#report');
    const m = document.createElement('div'); m.className = 'modal'; m.id = 'report';
    m.innerHTML = '<div class="m-box" role="dialog" aria-modal="true" aria-label="Sorun bildir"><h3>Sorun Bildir</h3>' + ['Video açılmıyor', 'Ses / görüntü senkron değil', 'Altyazı hatalı', 'Yanlış bölüm', 'Diğer'].map((r, i) => '<label><input type="radio" name="r"' + (i ? '' : ' checked') + '>' + r + '</label>').join('') +
      '<textarea placeholder="İsterseniz detay yazın..."></textarea><div class="row"><button class="btn btn-gray" data-x>Vazgeç</button><button class="btn btn-red" data-send>Gönder</button></div></div>';
    document.body.appendChild(m);
    m.addEventListener('click', e => { if (e.target === m || e.target.hasAttribute('data-x')) m.classList.remove('open'); if (e.target.hasAttribute('data-send')) { m.classList.remove('open'); toast('Bildiriminiz alındı, teşekkürler.'); } });
    return m;
  }

  /* Yorumlar */
  function comments(key, count) {
    const base = count ? D.comments.slice(0, Math.min(count, D.comments.length)) : [];
    const extra = store.get('c_' + key, []);
    const all = extra.concat(base.map((c, i) => ({ u: c[0], t: c[1], l: c[2], h: (i + 1) * 3 + 16, av: (i % 8) + 1 })));
    const u = user();
    return '<div class="comments"><div class="c-top"><span><span id="c-count">' + all.length + '</span> Yorum</span><button aria-label="Seçenekler">' + ic('dots') + '</button></div>' +
      (u ? '<div class="c-form show"><textarea id="c-text" placeholder="Yorumunu yaz, ' + esc(u.name) + '..." maxlength="500"></textarea><div class="row"><label><input type="checkbox" id="c-sp">Spoiler içeriyor</label><button class="btn btn-red" id="c-send">Gönder</button></div></div>'
        : '<div class="c-gate"><span>Yorumlarınızı saygı çerçevesinde yapınız.Yorum yapabilmek için üye olmalısın.</span><a class="btn btn-gray" href="giris.html">Giriş Yap</a></div>') +
      '<div id="c-list">' + (all.length ? all.map((c, i) => cItem(c, i >= 6)).join('') : '<div class="c-empty">Burada hiç yorum yok</div>') + '</div>' +
      (all.length > 6 ? '<button class="c-more" id="c-more">' + ic('down') + 'Daha Fazla Yorum Yükle</button>' : '') + '</div>';
  }
  function cItem(c, hidden) {
    const long = c.t.length > 140;
    const txt = long ? esc(c.t.slice(0, 140)) + '... <span class="more">Devamını gör..</span>' : esc(c.t);
    return '<div class="c-item"' + (hidden ? ' hidden' : '') + ' data-full="' + esc(c.t) + '"><img src="' + IMG + 'u-' + (c.av || 1) + '.jpg" alt=""><div class="b"><div class="h"><span>' + esc(c.u) + '</span><small>' + (c.h ? ago(c.h) : 'az önce') + '</small></div>' +
      '<p' + (c.sp ? ' class="spoiler" title="Spoiler — görmek için tıkla"' : '') + '>' + txt + '</p><div class="c-acts"><button class="like" aria-label="Beğen">' + ic('heart') + '</button><button class="rep" aria-label="Yanıtla">' + ic('reply') + '</button></div><div class="c-likes"><span>' + (c.l || 0) + '</span> beğenme</div></div></div>';
  }
  function wireComments(key) {
    const list = $('#c-list'); if (!list) return;
    list.addEventListener('click', e => {
      const more = e.target.closest('.more'); if (more) { const it = more.closest('.c-item'); more.parentElement.textContent = it.dataset.full; return; }
      const sp = e.target.closest('.spoiler'); if (sp) { sp.classList.remove('spoiler'); return; }
      const lk = e.target.closest('.like'); if (lk) { if (!user()) return toast('Beğenmek için giriş yapmalısın.'); const n = lk.closest('.b').querySelector('.c-likes span'); const on = !lk.classList.contains('on'); lk.classList.toggle('on', on); lk.innerHTML = ic(on ? 'heartf' : 'heart'); n.textContent = +n.textContent + (on ? 1 : -1); return; }
      if (e.target.closest('.rep')) { if (!user()) return toast('Yanıtlamak için giriş yapmalısın.'); const t = $('#c-text'); t.value = '@' + e.target.closest('.c-item').querySelector('.h span').textContent + ' '; t.focus(); }
    });
    const m = $('#c-more'); if (m) m.addEventListener('click', () => { $$('.c-item[hidden]', list).slice(0, 6).forEach(x => x.hidden = false); if (!$('.c-item[hidden]', list)) m.remove(); });
    const send = $('#c-send'); if (send) send.addEventListener('click', () => {
      const t = $('#c-text').value.trim(); if (t.length < 2) return toast('Yorum çok kısa.');
      const u = user(), c = { u: u.name, t, l: 0, av: u.av || 1, sp: $('#c-sp').checked };
      const arr = store.get('c_' + key, []); arr.unshift(c); store.set('c_' + key, arr);
      const em = $('.c-empty', list); if (em) em.remove();
      list.insertAdjacentHTML('afterbegin', cItem(c)); $('#c-text').value = ''; $('#c-count').textContent = +$('#c-count').textContent + 1; toast('Yorumun eklendi.');
    });
  }

  /* Bölüm izleme */
  R.bolum = main => {
    const s = allSeries.find(x => x.id === qs.get('id')) || series[0];
    let sn = Math.min(Math.max(1, +qs.get('s') || 1), s.seasons.length);
    const en = Math.min(Math.max(1, +qs.get('e') || 1), s.seasons[sn - 1]);
    const key = s.id + ':' + sn + ':' + en;
    document.title = s.title + ' ' + sn + '. Sezon ' + en + '. Bölüm izle | ' + BRAND;
    const prev = en > 1 ? [sn, en - 1] : sn > 1 ? [sn - 1, s.seasons[sn - 2]] : null;
    const next = en < s.seasons[sn - 1] ? [sn, en + 1] : sn < s.seasons.length ? [sn + 1, 1] : null;
    const cnt = (s.comments + sn * 3 + en) % 36;
    main.innerHTML = '<div class="watch"><div style="display:grid;gap:18px;min-width:0"><div class="box"><div class="box-head"><h1><b>' + esc(s.title) + '</b> ' + sn + '. Sezon ' + en + '. Bölüm</h1><button class="btn btn-gray" id="rep">' + ic('alert') + 'Sorun Bildir</button></div>' +
      '<div class="box-tools"><button class="btn btn-gray' + (isWatched(key) ? ' on' : '') + '" id="wch">' + ic(isWatched(key) ? 'boxc' : 'box') + '<span>' + (isWatched(key) ? 'İzlendi' : 'Bölümü İzledim') + '</span></button></div>' +
      '<div class="notice-bar">DUYURU ALANI — KENDİ METNİNİZ VEYA BANNER’INIZ</div>' + player(s.id, sn + 'x' + String(en).padStart(2, '0')) + '</div>' +
      '<div class="box"><div class="box-head"><h1>Yorumlar</h1></div>' + comments(key, cnt) + '</div></div>' +
      '<aside class="side-card"><a class="side-serie" href="' + urlOf(s) + '"><img src="' + poster(s.id) + '" alt=""><div><b>' + esc(s.title) + '</b><small>' + (s.type === 'anime' ? 'Anime' : 'Dizi') + ' Sayfasına Git</small></div></a>' +
      '<div class="season-select"><select id="ss" aria-label="Sezon">' + s.seasons.map((n, i) => '<option value="' + (i + 1) + '"' + (i + 1 === sn ? ' selected' : '') + '>' + (i + 1) + '. Sezon</option>').join('') + '</select></div><ul class="ep-list" id="el"></ul>' +
      '<div class="nav-eps">' + (prev ? '<a class="btn btn-gray" href="' + epUrl(s.id, prev[0], prev[1]) + '">' + ic('left') + 'Önceki</a>' : '') + (next ? '<a class="btn btn-gray" href="' + epUrl(s.id, next[0], next[1]) + '">Sonraki' + ic('right') + '</a>' : '') + '</div></aside></div>';
    const drawList = ss => { let h = ''; for (let e = 1; e <= s.seasons[ss - 1]; e++) { const k = s.id + ':' + ss + ':' + e; h += '<li><a href="' + epUrl(s.id, ss, e) + '" class="' + (ss === sn && e === en ? 'active ' : '') + (isWatched(k) ? 'watched' : '') + '"><span class="dot"></span>' + ss + '. Sezon ' + e + '. Bölüm</a></li>'; } $('#el').innerHTML = h; };
    drawList(sn);
    $('#ss').addEventListener('change', e => drawList(+e.target.value));
    $('#wch').addEventListener('click', e => { const on = !isWatched(key); setWatched(key, on); const b = e.currentTarget; b.classList.toggle('on', on); b.innerHTML = ic(on ? 'boxc' : 'box') + '<span>' + (on ? 'İzlendi' : 'Bölümü İzledim') + '</span>'; drawList(+$('#ss').value); toast(on ? 'Bölüm izlendi olarak işaretlendi.' : 'İşaret kaldırıldı.'); });
    $('#rep').addEventListener('click', () => reportModal().classList.add('open'));
    wirePlayer(); wireComments(key);
  };

  /* Film izleme */
  R.film = main => {
    const f = movies.find(x => x.id === qs.get('id')) || movies[0];
    document.title = f.title + ' izle | ' + BRAND;
    const cnt = f.comments % 12;
    main.innerHTML = '<div class="watch"><div style="display:grid;gap:18px;min-width:0"><div class="box"><div class="box-head"><h1>' + esc(f.title) + ' (' + esc(f.orig) + ' ' + f.year + ') izle</h1></div>' +
      '<div class="box-tools"><button class="btn btn-gray" id="rep">' + ic('alert') + 'Sorun</button><button class="btn btn-gray' + (isWatched(f.id) ? ' on' : '') + '" id="wch">' + ic(isWatched(f.id) ? 'boxc' : 'box') + '<span>' + (isWatched(f.id) ? 'İzlendi' : 'İzledim') + '</span></button></div>' +
      '<div class="notice-bar">DUYURU ALANI — KENDİ METNİNİZ VEYA BANNER’INIZ</div>' + player(f.id, (f.dub ? 'Dublaj' : 'Altyazı') + ' · 1080p') + '</div>' +
      '<div class="box"><div class="box-tabs" role="tablist"><button class="active" data-t="c">' + ic('users') + 'Yorumlar</button><button data-t="i">' + ic('reel') + 'Film Bilgileri</button></div>' +
      '<div data-p="c">' + comments(f.id, cnt) + '</div><div data-p="i" hidden><div class="film-info"><p>' + esc(f.desc) + '</p><dl><dt>Orijinal Ad</dt><dd>' + esc(f.orig) + '</dd><dt>Ülke</dt><dd>' + f.country + '</dd><dt>Tür</dt><dd>' + f.genres.join(', ') + '</dd><dt>Dil</dt><dd>' + [f.dub ? 'Türkçe Dublaj' : '', f.sub ? 'Türkçe Altyazı' : ''].filter(Boolean).join(' · ') + '</dd><dt>Oyuncular</dt><dd>' + f.cast.map(c => esc(c[1])).join(', ') + '</dd></dl></div></div></div></div>' +
      '<aside class="side-card"><img class="info-poster" src="' + poster(f.id) + '" alt="' + esc(f.title) + '"><ul class="info-list"><li><span>' + f.genres.join(' · ') + '</span></li><li><span>' + BRAND + ' Puanı:</span><span>' + Math.round(f.imdb / 2) + '</span></li><li><span>IMDb:</span><span>' + f.imdb.toFixed(1) + '</span></li><li><span>Yıl:</span><span>' + f.year + '</span></li><li><span>İzlenme:</span><span>' + fmtViews(f.views) + '</span></li><li><span>Süre:</span><span>' + f.duration + ' dk</span></li></ul></aside></div>';
    $$('.box-tabs button', main).forEach(b => b.addEventListener('click', () => { $$('.box-tabs button', main).forEach(x => x.classList.toggle('active', x === b)); $$('[data-p]', main).forEach(p => p.hidden = p.dataset.p !== b.dataset.t); }));
    $('#wch').addEventListener('click', e => { const on = !isWatched(f.id); setWatched(f.id, on); const b = e.currentTarget; b.classList.toggle('on', on); b.innerHTML = ic(on ? 'boxc' : 'box') + '<span>' + (on ? 'İzlendi' : 'İzledim') + '</span>'; });
    $('#rep').addEventListener('click', () => reportModal().classList.add('open'));
    wirePlayer(); wireComments(f.id);
  };

  R.arama = main => {
    main.innerHTML = '<div class="search-page">' + searchBar(true) + '<div class="search-hint">Arama yapmak için yukarıdaki kutuya birkaç kelime yazabilirsiniz.</div><div class="grid-results" id="results"></div></div>';
  };

  function authPage(main, reg) {
    main.innerHTML = '<div class="auth"><form class="auth-card" novalidate><h1>' + (reg ? 'Aramıza katıl.' : 'Tekrar hoşgeldin.') + '</h1>' +
      (reg ? '<div class="field"><label for="f-u">Kullanıcı Adı</label><input id="f-u" placeholder="kullanici_adi" autocomplete="username"></div><div class="field"><label for="f-m">Mail Adresi</label><input id="f-m" type="email" placeholder="sen@gmail.com" autocomplete="email"></div>'
        : '<div class="field"><label for="f-u">Kullanıcı Adın veya Mail Adresin</label><input id="f-u" placeholder="sen@gmail.com" autocomplete="username"></div>') +
      '<div class="field"><label for="f-p"><span>Şifren</span>' + (reg ? '' : '<a href="#" id="forgot">Şifremi unuttum?</a>') + '</label><input id="f-p" type="password" placeholder="En az 4 karakter" autocomplete="' + (reg ? 'new' : 'current') + '-password"></div>' +
      (reg ? '<label class="check"><input type="checkbox" id="f-ok">Kullanım koşullarını ve gizlilik politikasını okudum, kabul ediyorum.</label>' : '') +
      '<button class="submit" type="submit">' + (reg ? 'Üye Ol' : 'Giriş') + '</button><div class="form-msg" id="f-msg"></div></form>' +
      '<a class="auth-alt" href="' + (reg ? 'giris.html">Zaten üye misin? Giriş yap' : 'kayit.html">Üye ol') + '</a></div>';
    const msg = (t, ok) => { const m = $('#f-msg'); m.textContent = t; m.className = 'form-msg ' + (ok ? 'ok' : 'err'); };
    $('form', main).addEventListener('submit', e => {
      e.preventDefault();
      const u = $('#f-u').value.trim(), p = $('#f-p').value;
      if (u.length < 3) return msg('Kullanıcı adı en az 3 karakter olmalı.');
      if (reg && !/^\S+@\S+\.\S+$/.test($('#f-m').value)) return msg('Geçerli bir mail adresi gir.');
      if (p.length < 4) return msg('Şifre en az 4 karakter olmalı.');
      if (reg && !$('#f-ok').checked) return msg('Devam etmek için koşulları kabul et.');
      const name = u.includes('@') ? u.split('@')[0] : u;
      store.set('user', { name, av: 1 + (name.length % 8), since: Date.now() });
      msg(reg ? 'Hesabın oluşturuldu! Yönlendiriliyorsun...' : 'Giriş başarılı! Yönlendiriliyorsun...', true);
      setTimeout(() => location.href = 'profil.html', 700);
    });
    const fg = $('#forgot'); if (fg) fg.addEventListener('click', e => { e.preventDefault(); toast('Şifre sıfırlama bağlantısı mail adresine gönderildi (örnek).'); });
  }
  R.giris = m => authPage(m, false);
  R.kayit = m => authPage(m, true);

  R.profil = main => {
    const u = user();
    if (!u) { main.innerHTML = '<div class="nf"><h1 style="font-size:28px">Profilini görmek için giriş yap</h1><p style="margin-top:8px;color:#bbb">Takip ettiğin diziler ve izlediklerin burada listelenir.</p><a class="btn btn-red" href="giris.html">Giriş Yap</a></div>'; return; }
    const fol = store.get('follow', []).map(byId).filter(Boolean);
    const w = watchedMap(); const wk = Object.keys(w).sort((a, b) => w[b] - w[a]);
    const watchedItems = wk.map(k => { const [id, s, e] = k.split(':'); const x = byId(id); return x ? { x, s, e } : null; }).filter(Boolean);
    main.innerHTML = '<div class="profile"><div class="p-card"><img src="' + IMG + 'u-' + u.av + '.jpg" alt=""><div><h1>' + esc(u.name) + '</h1><small>Üyelik: ' + new Date(u.since || Date.now()).toLocaleDateString('tr-TR') + '</small></div>' +
      '<div class="p-stats"><div><b>' + fol.length + '</b><span>Takip</span></div><div><b>' + watchedItems.length + '</b><span>İzlenen</span></div><div><b>' + Object.keys(localStorage).filter(k => k.startsWith('rm_c_')).length + '</b><span>Yorum</span></div></div>' +
      '<button class="btn btn-gray" id="logout">Çıkış Yap</button></div>' +
      '<div class="p-tabs"><button class="tab active" data-t="f">Takip Ettiklerim</button><button class="tab" data-t="w">İzlediklerim</button></div><div id="p-out"></div></div>';
    const draw = t => {
      $('#p-out').innerHTML = t === 'f' ? (fol.length ? '<div class="mv-grid">' + fol.map(mvCard).join('') + '</div>' : '<div class="empty">Henüz takip ettiğin bir içerik yok. Dizi sayfalarındaki “Takip Et” düğmesini kullan.</div>')
        : (watchedItems.length ? '<div class="ep-grid">' + watchedItems.map(o => o.x.type === 'film' ? '<a class="ep-card" href="' + urlOf(o.x) + '"><img src="' + backdrop(o.x.id) + '" alt=""><div class="t"><h4>' + esc(o.x.title) + '</h4><p>Film · ' + o.x.year + '</p><small>izlendi</small></div></a>' : epCard({ sid: o.x.id, s: o.s, e: o.e, h: 1 }).replace('1 saat önce', 'izlendi')).join('') + '</div>' : '<div class="empty">İzlediğin bölümleri “Bölümü İzledim” ile işaretlediğinde burada görünür.</div>');
    };
    draw('f');
    $$('.p-tabs .tab', main).forEach(b => b.addEventListener('click', () => { $$('.p-tabs .tab', main).forEach(x => x.classList.toggle('active', x === b)); draw(b.dataset.t); }));
    $('#logout').addEventListener('click', () => { store.set('user', null); location.href = 'index.html'; });
  };

  R['404'] = main => { main.innerHTML = '<div class="nf"><h1>404</h1><p>Ama üzülmeyin size hala yardımcı olabiliriz.</p><a class="btn btn-red" href="index.html">' + ic('home') + 'Ana sayfaya dön</a></div>'; };

  /* ---------- Başlat ---------- */
  function boot() {
    const root = $('#app');
    const showSearch = page === 'home';
    root.innerHTML = '<div class="shell"><div class="frame">' + header() +
      (showSearch ? '<div class="announce">' + BRAND + ' ile dizi film izlemek, bir ayrıcalıktır.</div><div class="search-wrap">' + searchBar() + '</div>' : '') +
      '<main id="main"></main>' + footer() + '</div></div>' + mobileNav();
    const main = $('#main');
    (R[page] || R['404'])(main);
    $$('form.search').forEach(wireSearch);
    document.addEventListener('click', e => { const l = e.target.closest('[data-lang]'); if (l && window.I18N && window.I18N.set) window.I18N.set(l.getAttribute('data-lang')); });
    if (window.I18N && window.I18N.ready) window.I18N.ready();
  }
  boot();
})();
