/* Search, shortcuts, first-visit welcome, install + offline. */
(() => {
  'use strict';
  const A = window.ANWAR, $ = (s, r = document) => r.querySelector(s);
  const lang = () => document.documentElement.lang === 'en' ? 'en' : 'ar';
  const TX = {
    ar: { ph: 'ابحث: الحقن، التخزين، رمضان…', label: 'ابحث في الموسوعة', clear: 'مسح البحث', none: 'لا توجد نتائج. جرّب كلمة أقصر.', count: (n) => `${n} نتيجة`,
      calc: 'الحاسبة', conv: 'محوّل mg/dL ↔ mmol/L', ram: 'دليل رمضان', gateT: 'مرحباً بك في موسوعة الأنسولين', gateP: 'مشروع توعوي من إعداد الصيدلانية أنوار اللواتي. اكتب اسمك لنرحّب بك، أو ادخل مباشرة.',
      t: 'اللقب (اختياري)', n: 'الاسم (اختياري)', go: 'دخول', skip: 'دخول بدون اسم', priv: 'اسمك يبقى في جهازك ولا يُرسل. نحسب فقط عدد الزيارات والأقسام الأكثر دخولاً، بدون أسماء.',
      titles: { none: 'بدون', mr: 'السيد', mrs: 'السيدة', dr_m: 'دكتور', dr_f: 'دكتورة' }, hi: 'مرحباً', back: 'أهلاً بعودتك', edit: 'تغيير الاسم', install: 'ثبّت التطبيق', off: 'أنت بدون إنترنت. المحتوى والحاسبة يعملان، أما الفيديو والتقييم فيحتاجان اتصالاً.', iosT: 'لتثبيت التطبيق على الآيفون: اضغط زر المشاركة في Safari، ثم «إضافة إلى الشاشة الرئيسية».', calcApp: 'حاسبة الأنسولين المستقلة', admin: 'الإدارة' },
    en: { ph: 'Search: injection, storage, Ramadan…', label: 'Search the guide', clear: 'Clear search', none: 'No results. Try a shorter word.', count: (n) => `${n} result${n === 1 ? '' : 's'}`,
      calc: 'Calculator', conv: 'mg/dL ↔ mmol/L converter', ram: 'Ramadan guide', gateT: 'Welcome to the Insulin Guide', gateP: 'An awareness project by Pharmacist Anwar Al Lawati. Enter your name for a personal welcome, or go straight in.',
      t: 'Title (optional)', n: 'Name (optional)', go: 'Enter', skip: 'Enter without a name', priv: 'Your name stays on your device and is never sent. We only count visits and the most opened sections, without names.',
      titles: { none: 'None', mr: 'Mr.', mrs: 'Ms.', dr_m: 'Dr.', dr_f: 'Dr.' }, hi: 'Welcome', back: 'Welcome back', edit: 'Change name', install: 'Install the app', off: 'You are offline. The content and calculator work. Video and ratings need a connection.', iosT: 'To install on iPhone: tap Share in Safari, then “Add to Home Screen”.', calcApp: 'Standalone insulin calculator', admin: 'Admin' }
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

  /* ---------- welcome ---------- */
  const who = () => { const n = A.store.get('anwar_name') || '', k = A.title(); return n ? [k === 'none' ? '' : t().titles[k], n].filter(Boolean).join(' ') : (k === 'none' ? '' : t().titles[k]); };
  function greet(first) {
    let g = $('#awHi'); if (!g) { g = document.createElement('p'); g.id = 'awHi'; g.className = 'aw-hi'; $('.hero-copy h1').before(g); }
    const w = who(); g.innerHTML = w ? `<span>${first ? t().hi : t().back}، <b>${esc(w)}</b></span> <button type="button">${t().edit}</button>`.replace('،', lang() === 'en' ? ',' : '،') : ''; g.hidden = !w;
    const b = $('button', g); if (b) b.addEventListener('click', gate);
  }
  function gate() {
    if ($('.aw-gate')) return;
    const x = t(), prev = document.activeElement, g = document.createElement('div'), k = A.title();
    g.className = 'aw-gate';
    g.innerHTML = `<form class="aw-card" role="dialog" aria-modal="true" aria-labelledby="awGT" dir="${lang() === 'en' ? 'ltr' : 'rtl'}"><div class="aw-lang" role="group" aria-label="Language"><button type="button" data-l="ar" aria-pressed="${lang() === 'ar'}">العربية</button><button type="button" data-l="en" aria-pressed="${lang() === 'en'}">English</button></div>
      <h2 id="awGT" tabindex="-1">${x.gateT}</h2><p>${x.gateP}</p>
      <fieldset><legend>${x.t}</legend><div class="aw-titles">${Object.entries(x.titles).filter(([v]) => !(lang() === 'en' && v === 'dr_f')).map(([v, l]) => `<label><input type="radio" name="awT" value="${v}" ${v === k || (lang() === 'en' && k === 'dr_f' && v === 'dr_m') ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div></fieldset>
      <label class="aw-name" for="awN">${x.n}</label><input id="awN" type="text" maxlength="40" autocomplete="name" value="${esc(A.store.get('anwar_name') || '')}">
      <button type="submit" class="aw-go">${x.go}</button><button type="button" class="aw-skip">${x.skip}</button><p class="aw-priv">${x.priv}</p></form>`;
    document.body.appendChild(g); document.body.classList.add('locked'); const page = $('.page'); page.inert = true; $('#awGT').focus();
    const done = (save) => {
      if (save) { A.store.set('anwar_name', $('#awN', g).value.trim()); A.store.set('anwar_title', ($('[name=awT]:checked', g) || {}).value || 'none'); }
      A.store.set('anwar_seen', '1'); g.remove(); page.inert = false; document.body.classList.remove('locked'); greet(true); A.visit('site');
      if (prev && prev !== document.body && prev.isConnected) prev.focus(); else { const m = $('.lang-btn.active'); if (m) m.focus({ preventScroll: true }); }
    };
    $('form', g).addEventListener('submit', (e) => { e.preventDefault(); done(true); });
    $('.aw-skip', g).addEventListener('click', () => { A.store.set('anwar_name', ''); A.store.set('anwar_title', 'none'); done(false); });
    g.querySelectorAll('[data-l]').forEach((b) => b.addEventListener('click', () => { const n = $('#awN', g).value, v = ($('[name=awT]:checked', g) || {}).value; g.remove(); page.inert = false; $(`.lang-btn[data-lang="${b.dataset.l}"]`).click(); gate(); $('#awN').value = n; const r = $(`[name=awT][value="${v}"]`); if (r) r.checked = true; }));
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); done(false); }
      if (e.key === 'Tab') { const f = [...g.querySelectorAll('button,input')].filter((n) => n.type !== 'radio' || n.checked || !$('[name=awT]:checked', g)); if (e.shiftKey && (document.activeElement === f[0] || document.activeElement.id === 'awGT')) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
    });
  }

  /* ---------- install + offline ---------- */
  let prompt = null; const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  function installButton() { const b = $('#awInstall'); if (!b) return; b.hidden = standalone || !(prompt || ios); b.onclick = async () => { if (prompt) { prompt.prompt(); await prompt.userChoice; prompt = null; installButton(); } else note(t().iosT); }; }
  function note(m) { let n = $('.aw-note'); if (!n) { n = document.createElement('div'); n.className = 'aw-note'; n.setAttribute('role', 'status'); document.body.appendChild(n); } n.textContent = m; n.hidden = false; clearTimeout(note.t); note.t = setTimeout(() => { n.hidden = true; }, 9000); }
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); prompt = e; installButton(); });
  addEventListener('offline', () => note(t().off)); if (navigator.onLine === false) note(t().off);
  addEventListener('online', () => { const n = $('.aw-note'); if (n) n.hidden = true; });
  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));

  function start() {
    const all = () => { build(); tools(); if (A.store.get('anwar_seen')) greet(false); $('[data-aw=calcApp]').textContent = t().calcApp; $('[data-aw=admin]').textContent = t().admin; };
    all(); meter();
    new MutationObserver(() => setTimeout(all, 0)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    document.querySelectorAll('a[href$="insulin.pdf"]').forEach((a) => a.addEventListener('click', () => A.open('site', 'pdf')));
    if (A.store.get('anwar_seen')) A.visit('site'); else gate();
  }
  if (window.InsulinOrbit && window.InsulinTopics) start(); else document.addEventListener('insulin-orbit-ready', () => setTimeout(start, 0), { once: true });
})();
