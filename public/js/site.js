/* BuildNReview — small progressive enhancements. The site works without JavaScript. */
(function () {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  /* ---------- mobile menu & dropdown ---------- */
  const menuBtn = $('[data-menu]');
  const nav = $('#site-nav');
  menuBtn?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('[data-dropdown]').forEach((dd) => {
    const btn = $('.dropdown-btn', dd);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dd.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (e) => {
      if (!dd.contains(e.target)) { dd.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    });
  });

  /* ---------- live search suggestions ---------- */
  $$('[data-search]').forEach((form) => {
    const input = $('input[type=search]', form);
    const list = $('.suggest', form);
    if (!input || !list) return;
    let timer = null;
    let active = -1;
    let ctrl = null;

    const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); active = -1; };
    const render = (q, items) => {
      if (!items.length) {
        list.innerHTML = `<li class="s-empty">No reviews match “${esc(q)}”.</li>`;
      } else {
        list.innerHTML = items.map((r, i) => `
          <li role="option" id="${list.id}-${i}" aria-selected="false">
            <a href="${esc(r.url)}"><span class="s-name">${esc(r.name)}</span><span class="s-meta">${esc(r.brand)} · ${esc(r.category)}</span><span class="s-score">${Number(r.score).toFixed(1)}</span></a>
          </li>`).join('') + `<li><a class="s-all" href="/en/search/?q=${encodeURIComponent(q)}">See all results</a></li>`;
      }
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    };
    input.addEventListener('input', () => {
      const q = input.value.trim();
      clearTimeout(timer);
      if (q.length < 2) return close();
      timer = setTimeout(async () => {
        ctrl?.abort();
        ctrl = new AbortController();
        try {
          const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: ctrl.signal });
          const data = await res.json();
          render(q, data.results || []);
        } catch (e) { /* aborted or offline */ }
      }, 160);
    });
    input.addEventListener('keydown', (e) => {
      const opts = $$('[role=option]', list);
      if (list.hidden || !opts.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        active = (active + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length;
        opts.forEach((o, i) => o.setAttribute('aria-selected', String(i === active)));
        input.setAttribute('aria-activedescendant', opts[active].id);
      } else if (e.key === 'Enter' && active >= 0) {
        e.preventDefault();
        location.href = $('a', opts[active]).href;
      } else if (e.key === 'Escape') close();
    });
    document.addEventListener('click', (e) => { if (!form.contains(e.target)) close(); });
  });

  /* ---------- compare tray (stored in this browser only) ---------- */
  const KEY = 'bnr-compare';
  const MAX = 4;
  const tray = $('[data-tray]');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const save = (items) => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* private mode */ } };
  let items = load();

  function syncCompare() {
    $$('[data-compare]').forEach((btn) => {
      const on = items.some((i) => i.slug === btn.dataset.compare);
      btn.setAttribute('aria-pressed', String(on));
      const label = $('[data-label]', btn);
      if (label) label.textContent = on ? 'Added to compare' : 'Add to compare';
    });
    if (!tray) return;
    tray.hidden = items.length === 0;
    document.body.style.paddingBottom = items.length ? `${tray.offsetHeight}px` : '';
    $('[data-tray-count]', tray).textContent = items.length;
    $('[data-tray-items]', tray).innerHTML = items.map((i) => `
      <li>${esc(i.name)}<button type="button" data-remove="${esc(i.slug)}" aria-label="Remove ${esc(i.name)}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></li>`).join('');
    const go = $('[data-tray-go]', tray);
    go.href = `/en/compare/?items=${items.map((i) => encodeURIComponent(i.slug)).join(',')}`;
    go.toggleAttribute('aria-disabled', items.length < 2);
    go.textContent = items.length < 2 ? 'Add one more' : 'Compare now';
  }
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-compare]');
    if (btn) {
      e.preventDefault();
      const slug = btn.dataset.compare;
      if (items.some((i) => i.slug === slug)) items = items.filter((i) => i.slug !== slug);
      else if (items.length < MAX) items.push({ slug, name: btn.dataset.name });
      else { alert('You can compare up to 4 products. Remove one first.'); return; }
      save(items); syncCompare();
      return;
    }
    const rm = e.target.closest('[data-remove]');
    if (rm) { items = items.filter((i) => i.slug !== rm.dataset.remove); save(items); syncCompare(); }
    if (e.target.closest('[data-tray-clear]')) { items = []; save(items); syncCompare(); }
    const go = e.target.closest('[data-tray-go][aria-disabled]');
    if (go) e.preventDefault();
  });
  window.addEventListener('storage', (e) => { if (e.key === KEY) { items = load(); syncCompare(); } });
  syncCompare();

  /* ---------- review gallery ---------- */
  $$('[data-gallery]').forEach((g) => {
    const main = $('.gallery-main img', g);
    $$('.thumb', g).forEach((t) => t.addEventListener('click', () => {
      if (!main) return;
      main.src = t.dataset.src;
      $$('.thumb', g).forEach((x) => x.setAttribute('aria-pressed', String(x === t)));
    }));
  });

  /* ---------- highlight current section in the table of contents ---------- */
  const tocLinks = $$('.toc a');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const map = new Map(tocLinks.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          tocLinks.forEach((a) => a.classList.remove('is-active'));
          map.get(en.target.id)?.classList.add('is-active');
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    map.forEach((a, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- Black Friday: countdown, filter and sort ---------- */
  const countdown = document.querySelector('[data-countdown]');
  if (countdown) {
    const target = Date.parse(countdown.dataset.countdown);
    const parts = [...countdown.querySelectorAll('[data-unit]')];
    const units = { days: 864e5, hours: 36e5, minutes: 6e4 };
    const tick = () => {
      let rest = target - Date.now();
      if (rest <= 0) { countdown.hidden = true; return false; }
      parts.forEach((el) => {
        const size = units[el.dataset.unit];
        el.textContent = String(Math.floor(rest / size)).padStart(2, '0');
        rest %= size;
      });
      return true;
    };
    if (tick()) setInterval(tick, 30000);
  }

  const dealGrid = document.querySelector('[data-deal-grid]');
  if (dealGrid) {
    const cards = [...dealGrid.children];
    const status = document.querySelector('[data-deal-status]');
    const chips = [...document.querySelectorAll('[data-deal-filter]')];
    const apply = (key) => {
      let shown = 0;
      cards.forEach((c) => {
        const on = key === 'all' || (key === 'drop' ? c.dataset.drop !== '0' : c.dataset.cat === key);
        c.hidden = !on;
        if (on) shown++;
      });
      chips.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.dealFilter === key)));
      status.textContent = `${shown} ${shown === 1 ? 'deal' : 'deals'}`;
    };
    chips.forEach((b) => b.addEventListener('click', () => apply(b.dataset.dealFilter)));
    document.querySelector('[data-deal-sort]').addEventListener('change', (e) => {
      const by = e.target.value;
      const num = (c, k) => Number(c.dataset[k]);
      [...cards]
        .sort((a, b) => (by === 'price' ? num(a, 'price') - num(b, 'price') : num(b, by) - num(a, by)))
        .forEach((c) => dealGrid.append(c));
    });
  }

  /* ---------- Google Ads conversion + Google Analytics (GA only when an ID is set in Admin > Settings) ---------- */
  const ADS_ID = 'AW-17948545545';
  const ADS_SEND_TO = ADS_ID + '/rRzqCOmOkMkdEImkxO5C';
  const ga = document.body.dataset.ga;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ADS_ID);
  if (ga) window.gtag('config', ga);
  else {
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ADS_ID;
    document.head.appendChild(tag);
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[rel~="sponsored"], a[href^="/go/"]');
    if (!a) return;
    window.gtag('event', 'conversion', { send_to: ADS_SEND_TO, value: 1.0, currency: 'VND' });
    if (ga) window.gtag('event', 'affiliate_click', { send_to: ga, link_url: a.getAttribute('href') });
  });
})();

/* Affiliate source codes: tag each affiliate click with traffic source + page,
   shown as Click Reference in Awin and SubId1 in Impact. */
(function () {
  'use strict';
  const KEY = 'bnr_src';
  const clean = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 20);
  function detect() {
    const q = new URLSearchParams(location.search);
    if (q.get('gclid') || q.get('gbraid') || q.get('wbraid')) return 'gads';
    if (q.get('utm_source')) return clean(q.get('utm_source') + (q.get('utm_medium') === 'cpc' ? '-ads' : ''));
    let host = '';
    try { host = new URL(document.referrer).hostname.replace(/^www\./, ''); } catch (e) { return 'direct'; }
    if (host === location.hostname.replace(/^www\./, '')) return '';
    if (/(^|\.)(google|bing|duckduckgo|yahoo)\./.test(host)) return 'seo';
    if (/(^|\.)facebook\.com$|(^|\.)fb\.com$/.test(host)) return 'facebook';
    if (/instagram|pinterest|youtube|reddit|tiktok/.test(host)) return clean(host.match(/instagram|pinterest|youtube|reddit|tiktok/)[0]);
    return 'ref';
  }
  // Keep the source for the rest of this visit (this tab only).
  let source = detect();
  try {
    if (source && (source !== 'direct' || !sessionStorage.getItem(KEY))) sessionStorage.setItem(KEY, source);
    source = sessionStorage.getItem(KEY) || source;
  } catch (e) { /* storage blocked: use what this page shows */ }
  const last = location.pathname.split('/').filter(Boolean).pop();
  const page = clean(!last || last === 'en' ? 'home' : last);
  const code = ((source || 'direct') + '_' + page).slice(0, 40);

  function tag(e) {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    let url;
    try { url = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
    let param = '';
    if (url.origin === location.origin && url.pathname.startsWith('/go/')) param = 'c';
    else if (url.hostname === 'www.awin1.com') param = 'clickref';
    else if (/\.(sjv\.io|pxf\.io)$/.test(url.hostname)) param = 'subId1';
    if (!param || url.searchParams.has(param)) return;
    url.searchParams.set(param, code);
    a.setAttribute('href', url.origin === location.origin ? url.pathname + url.search : url.href);
  }
  // mousedown/auxclick cover new-tab clicks; click covers touch and keyboard.
  ['mousedown', 'auxclick', 'click'].forEach((t) => document.addEventListener(t, tag, true));
})();
