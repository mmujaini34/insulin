/* Search, shortcuts, install + offline. */
(() => {
  'use strict';
  const A = window.ANWAR, $ = (s, r = document) => r.querySelector(s);
  const lang = () => document.documentElement.lang === 'en' ? 'en' : 'ar';
  const TX = {
    ar: { ph: 'ابحث: الحقن، التخزين، رمضان…', label: 'ابحث في الموسوعة', clear: 'مسح البحث', none: 'لا توجد نتائج. جرّب كلمة أقصر.', count: (n) => `${n} نتيجة`,
      calc: 'الحاسبة', conv: 'محوّل mg/dL ↔ mmol/L', ram: 'دليل رمضان', priv: 'نحسب فقط عدد الزيارات والأقسام الأكثر دخولاً، بدون أسماء.', install: 'ثبّت التطبيق', off: 'أنت بدون إنترنت. المحتوى والحاسبة يعملان، أما الفيديو والتقييم فيحتاجان اتصالاً.', calcApp: 'حاسبة الأنسولين المستقلة', admin: 'الإدارة' },
    en: { ph: 'Search: injection, storage, Ramadan…', label: 'Search the guide', clear: 'Clear search', none: 'No results. Try a shorter word.', count: (n) => `${n} result${n === 1 ? '' : 's'}`,
      calc: 'Calculator', conv: 'mg/dL ↔ mmol/L converter', ram: 'Ramadan guide', priv: 'We only count visits and the most opened sections, without names.', install: 'Install the app', off: 'You are offline. The content and calculator work. Video and ratings need a connection.', calcApp: 'Standalone insulin calculator', admin: 'Admin' }
  };
  const t = () => TX[lang()];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- search ---------- */
  // Same letter however it is typed: أ إ آ ا, ى ي, ة ه, without diacritics, with Latin digits
  const norm = (s) => String(s).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\p{L}\p{N}/.]+/gu, ' ').trim();
  const stem = (w) => w.length > 4 ? w.replace(/^(وال|بال|لل|ال)/, '') : w;
  let idx = [];
  function build() {
    const orb = window.InsulinOrbit, top = window.InsulinTopics, x = t();
    if (!orb || !top) return;
    idx = [
      { title: x.calc, sub: 'mg/dL · mmol/L', text: 'حاسبة الأنسولين حساب جرعة سكر هبوط ارتفاع طوارئ 9999 calculator sugar low high emergency', open: (b) => orb.open('dose', 'calculator', b) },
      { title: x.conv, sub: x.calc, text: 'محول تحويل وحدات mg/dl mmol/l convert unit', open: (b) => orb.open('dose', 'converter', b) },
      { title: lang() === 'en' ? 'Monthly supply' : 'احتياج الشهر', sub: x.calc, text: 'احتياج شهري عدد اقلام عبوات monthly supply pens packs', open: (b) => orb.open('dose', 'supply', b) },
      ...orb.index().map((e) => ({ ...e, open: (b) => orb.open(e.id, null, b) })),
      ...top.list().map((e) => ({ ...e, open: (b) => top.open(e.id, b) }))
    ].map((e) => ({ ...e, nt: norm(e.title), nx: norm(e.title + ' ' + e.sub + ' ' + e.text) }));
  }
  function find(q) {
    const words = norm(q).split(' ').filter(Boolean).map(stem); if (!words.length) return [];
    return idx.map((e) => ({ e, s: words.every((w) => e.nx.includes(w)) ? words.reduce((s, w) => s + (e.nt.includes(w) ? 10 : 1), 0) : 0 })).filter((r) => r.s).sort((a, b) => b.s - a.s).slice(0, 12).map((r) => r.e);
  }
  function tools() {
    const box = $('#awTools'), x = t(), old = $('#awQ') ? $('#awQ').value : '';
    box.className = 'aw-tools';
    box.innerHTML = `<div class="aw-search" role="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
      <input id="awQ" type="search" autocomplete="off" enterkeyhint="search" aria-label="${x.label}" aria-controls="awR" placeholder="${x.ph}"><button type="button" id="awX" aria-label="${x.clear}" hidden>×</button></div>
      <p class="aw-sr" id="awC" role="status"></p><ul id="awR" class="aw-results" hidden></ul>
      <div class="aw-quick"><button type="button" data-go="calculator">${x.calc}</button><button type="button" data-go="converter">${x.conv}</button><button type="button" data-go="ramadan">${x.ram}</button><button type="button" id="awInstall" hidden>${x.install}</button></div>`;
    const q = $('#awQ'), r = $('#awR'); let hits = [];
    const run = () => {
      const v = q.value.trim(); $('#awX').hidden = !v; hits = v ? find(v) : [];
      r.hidden = !v; $('#awC').textContent = v ? (hits.length ? x.count(hits.length) : x.none) : '';
      r.innerHTML = !v ? '' : hits.length ? hits.map((h, i) => `<li><button type="button" data-i="${i}"><b>${esc(h.title)}</b><span>${esc(h.sub)}</span></button></li>`).join('') : `<li class="aw-none">${x.none}</li>`;
    };
    q.value = old; run();
    q.addEventListener('input', run);
    q.addEventListener('focus', () => { if (innerWidth < 900) box.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
    q.addEventListener('keydown', (e) => { if (e.key === 'Escape' && q.value) { e.stopPropagation(); q.value = ''; run(); } if (e.key === 'Enter') { e.preventDefault(); if (hits[0]) pick(0); } if (e.key === 'ArrowDown') { const b = $('button', r); if (b) { e.preventDefault(); b.focus(); } } });
    $('#awX').addEventListener('click', () => { q.value = ''; run(); q.focus(); });
    const pick = (i) => { const h = hits[i]; A.open('site', 'search'); r.hidden = true; h.open(q); };
    r.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) pick(+b.dataset.i); });
    r.addEventListener('keydown', (e) => { const l = [...r.querySelectorAll('button')], i = l.indexOf(document.activeElement); if (e.key === 'ArrowDown' && l[i + 1]) { e.preventDefault(); l[i + 1].focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); (l[i - 1] || q).focus(); } if (e.key === 'Escape') { e.stopPropagation(); q.value = ''; run(); q.focus(); } });
    box.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => b.dataset.go === 'ramadan' ? window.InsulinOrbit.open('ramadan_stop', null, b) : window.InsulinOrbit.open('dose', b.dataset.go, b)));
    installButton();
  }
  // The meter on the first screen hands its reading to the calculator
  function meter() {
    const f = $('#meter'); if (!f) return;
    f.addEventListener('submit', (e) => {
      e.preventDefault(); const v = $('#mVal').value, u = $('[name=mUnit]:checked').value;
      window.InsulinOrbit.open('dose', 'calculator', $('#mVal'));
      $('#acVal').value = v; $(`[name=acUnit][value=${u}]`).checked = true; $('#mVal').value = '';
      if (v.trim()) $('#acPane-check .ac-btn').click(); else $('#acVal').focus();
    });
  }

  /* ---------- install + offline ---------- */ const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  function installButton() { document.querySelectorAll('#awInstall,[data-aw=install]').forEach((b) => { b.hidden = standalone; b.textContent = t().install; b.onclick = () => window.AnwarInstall.open(lang(), 'site'); }); }
  function note(m) { let n = $('.aw-note'); if (!n) { n = document.createElement('div'); n.className = 'aw-note'; n.setAttribute('role', 'status'); document.body.appendChild(n); } n.textContent = m; n.hidden = false; clearTimeout(note.t); note.t = setTimeout(() => { n.hidden = true; }, 9000); }
  addEventListener('offline', () => note(t().off)); if (navigator.onLine === false) note(t().off);
  addEventListener('online', () => { const n = $('.aw-note'); if (n) n.hidden = true; });
  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));

  function start() {
    const all = () => { build(); tools(); $('#awPriv').textContent = t().priv; $('[data-aw=calcApp]').textContent = t().calcApp; $('[data-aw=admin]').textContent = t().admin; };
    all(); meter();
    new MutationObserver(() => setTimeout(all, 0)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    document.querySelectorAll('a[href$="insulin.pdf"]').forEach((a) => a.addEventListener('click', () => A.open('site', 'pdf')));
    A.visit('site');
    // Links such as …/#rating arrive before the page is filled in
    if (location.hash.length > 1) requestAnimationFrame(() => { const h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView({ behavior: 'instant' }); });
  }
  if (window.InsulinOrbit && window.InsulinTopics) start(); else document.addEventListener('insulin-orbit-ready', () => setTimeout(start, 0), { once: true });
})();
