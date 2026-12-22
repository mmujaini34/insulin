/* How to install on each device. Shared by the encyclopedia and the standalone calculator. */
(() => {
  'use strict';
  const I = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, K = (d) => `<span class="k">${I(d)}</span>`;
  const share = K('<path d="M12 15V3M8 6.500 12 3l4 3.500M7 10H5v11h14V10h-2"/>'), dots = K('<path d="M12 5v.01M12 12v.01M12 19v.01" stroke-width="3.500"/>'), hdots = K('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.500"/>'), bars = K('<path d="M4 6h16M4 12h16M4 18h16"/>'), inst = K('<path d="M12 4v9M8.500 10l3.500 3.500 3.500-3.500M8 4H3v13h18V4h-5M8 21h8"/>');
  const ICON = { iphone: I('<rect x="6.500" y="2" width="11" height="20" rx="2.800"/><path d="M10.500 4.500h3"/>'), android: I('<rect x="6.500" y="2" width="11" height="20" rx="1.600"/><path d="M12 4.800v.01M9 19.500h6"/>'), tablet: I('<rect x="3.500" y="2.500" width="17" height="19" rx="2"/><path d="M10.500 19h3"/>'), computer: I('<rect x="2.500" y="4" width="19" height="12.500" rx="1.500"/><path d="M8.500 21h7M12 16.500V21"/>') };
  const e = (s) => `<bdi dir="ltr">${s}</bdi>`;
  const apple = (ar) => ar ? [`افتح الرابط في متصفح <b>${e('Safari')}</b>.<small>إذا فتح داخل واتساب أو إنستغرام، انسخ الرابط والصقه في Safari.</small>`, `اضغط زر المشاركة ${share}<small>إذا لم يظهر، اضغط ${hdots} بجانب العنوان، ثم «مشاركة».</small>`, `انزل في القائمة واختر <b>«إضافة إلى الشاشة الرئيسية»</b>.<small>${e('Add to Home Screen')}</small>`, `اترك خيار ${e('Open as Web App')} مفعّلاً إن ظهر، واضغط <b>«إضافة»</b>.`]
    : [`Open the link in <b>Safari</b>.<small>If it opened inside WhatsApp or Instagram, copy the link and paste it in Safari.</small>`, `Tap Share ${share}<small>If you do not see it, tap ${hdots} next to the address, then Share.</small>`, `Scroll down and choose <b>Add to Home Screen</b>.`, `Leave <b>Open as Web App</b> on if it appears, then tap <b>Add</b>.`];
  const droid = (ar) => ar ? [`افتح الرابط في متصفح <b>${e('Chrome')}</b>.<small>إذا فتح داخل واتساب أو إنستغرام، انسخ الرابط والصقه في Chrome.</small>`, `اضغط النقاط الثلاث ${dots} أعلى الشاشة.`, `اختر <b>«إضافة إلى الشاشة الرئيسية»</b> أو <b>«تثبيت التطبيق»</b>.<small>${e('Add to Home screen / Install app')}</small>`, `اضغط <b>«تثبيت»</b>، وتظهر الأيقونة بين تطبيقاتك.`]
    : [`Open the link in <b>Chrome</b>.<small>If it opened inside WhatsApp or Instagram, copy the link and paste it in Chrome.</small>`, `Tap the three dots ${dots} at the top.`, `Choose <b>Add to Home screen</b> or <b>Install app</b>.`, `Tap <b>Install</b>. The icon appears with your apps.`];
  const list = (a) => `<ol>${a.map((x) => `<li><div>${x}</div></li>`).join('')}</ol>`;
  const TX = {
    ar: { t: 'تثبيت التطبيق', x: 'إغلاق', now: 'ثبّت الآن على هذا الجهاز', dev: 'نوع الجهاز', iphone: 'آيفون', android: 'أندرويد', tablet: 'تابلت', computer: 'كمبيوتر', sam: 'متصفح سامسونج', ipad: 'آيباد', at: 'تابلت أندرويد', edge: 'Edge على ويندوز', chrome: 'Chrome على ويندوز أو ماك', mac: 'Safari على ماك',
      tip: 'بعد التثبيت، افتح التطبيق مرة واحدة وأنت متصل بالإنترنت. بعدها يعمل المحتوى والحاسبة بدون إنترنت.', both: 'تريد التطبيقين معاً؟ ثبّت الحاسبة أولاً، ثم الموسوعة.' },
    en: { t: 'Install the app', x: 'Close', now: 'Install on this device now', dev: 'Device', iphone: 'iPhone', android: 'Android', tablet: 'Tablet', computer: 'Computer', sam: 'Samsung Internet', ipad: 'iPad', at: 'Android tablet', edge: 'Edge on Windows', chrome: 'Chrome on Windows or Mac', mac: 'Safari on Mac',
      tip: 'After installing, open the app once while you are online. The content and calculator then work offline.', both: 'Want both apps? Install the calculator first, then the encyclopedia.' }
  };
  function steps(k, l) {
    const ar = l === 'ar', x = TX[l], h = (s) => `<h3>${s}</h3>`;
    if (k === 'iphone') return list(apple(ar));
    const sam = h(x.sam) + list(ar ? [`اضغط القائمة ${bars} أسفل الشاشة.`, `اختر <b>«إضافة الصفحة إلى»</b> ثم <b>«الشاشة الرئيسية»</b>.<small>${e('Add page to › Home screen')}</small>`] : [`Tap the menu ${bars} at the bottom.`, 'Choose <b>Add page to</b>, then <b>Home screen</b>.']);
    if (k === 'android') return h('Chrome') + list(droid(ar)) + sam;
    if (k === 'tablet') return h(x.ipad) + list(apple(ar)) + h(x.at) + list(droid(ar));
    return h(x.chrome) + list(ar ? [`افتح الرابط، واضغط أيقونة التثبيت ${inst} في شريط العنوان.<small>إذا لم تظهر: ${dots} ثم ${e('Cast, save, and share')} ثم ${e('Install page as app')}</small>`, 'اضغط <b>«تثبيت»</b>.'] : [`Open the link and click the install icon ${inst} in the address bar.<small>Not there? ${dots} then Cast, save, and share, then Install page as app.</small>`, 'Click <b>Install</b>.'])
      + h(x.edge) + list(ar ? [`اضغط ${hdots} أعلى المتصفح، ثم <b>«التطبيقات»</b>.<small>${e('Apps')}</small>`, `اختر <b>«تثبيت هذا الموقع كتطبيق»</b>.<small>${e('Install this site as an app')}</small>`] : [`Click ${hdots} at the top, then <b>Apps</b>.`, 'Choose <b>Install this site as an app</b>.'])
      + h(x.mac) + list(ar ? [`اضغط زر المشاركة ${share} أعلى المتصفح.`, `اختر <b>${e('Add to Dock')}</b> ثم <b>«إضافة»</b>.`] : [`Click Share ${share} in the toolbar.`, 'Choose <b>Add to Dock</b>, then <b>Add</b>.']);
  }
  function device() {
    const u = navigator.userAgent, touch = navigator.maxTouchPoints > 1;
    if (/iphone|ipod/i.test(u)) return 'iphone';
    if (/ipad/i.test(u) || (/macintosh/i.test(u) && touch)) return 'tablet';
    if (/android/i.test(u)) return /mobile/i.test(u) ? 'android' : 'tablet';
    return 'computer';
  }
  let ready = null, dlg = null, cur = null, lang = 'ar';
  addEventListener('beforeinstallprompt', (ev) => { ev.preventDefault(); ready = ev; if (dlg && dlg.open) draw(); });
  addEventListener('appinstalled', () => { ready = null; if (dlg && dlg.open) dlg.close(); });
  function draw() {
    const x = TX[lang];
    dlg.lang = lang; dlg.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dlg.innerHTML = `<div class="ai-top"><h2 id="aiT" tabindex="-1">${x.t}</h2><button type="button" class="ai-x">${x.x}</button></div>
      <div class="ai-tabs" role="tablist" aria-label="${x.dev}">${Object.keys(ICON).map((k) => `<button type="button" role="tab" id="ai-${k}" data-dev="${k}" aria-controls="aiB" aria-selected="${k === cur}" tabindex="${k === cur ? 0 : -1}">${ICON[k]}${x[k]}</button>`).join('')}</div>
      <div class="ai-body" id="aiB" role="tabpanel" aria-labelledby="ai-${cur}">${ready && cur === device() ? `<button type="button" class="ai-now">${x.now}</button>` : ''}${steps(cur, lang)}<p class="ai-tip">${x.tip}${cur === 'iphone' ? '' : ' ' + x.both}</p></div>`;
  }
  function open(l) {
    lang = l === 'en' ? 'en' : 'ar'; cur = device();
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.className = 'ai'; dlg.setAttribute('aria-labelledby', 'aiT'); document.body.appendChild(dlg);
      const go = (k) => { cur = k; draw(); dlg.querySelector('[aria-selected=true]').focus(); };
      dlg.addEventListener('click', async (ev) => {
        if (ev.target === dlg || ev.target.closest('.ai-x')) return dlg.close();
        const d = ev.target.closest('[data-dev]'); if (d) return go(d.dataset.dev);
        if (ev.target.closest('.ai-now') && ready) { const p = ready; ready = null; p.prompt(); await p.userChoice; if (dlg.open) draw(); }
      });
      dlg.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape') ev.stopPropagation();
        if (!ev.target.closest('[role=tab]') || !/^Arrow(Left|Right)$/.test(ev.key)) return;
        const ks = Object.keys(ICON), s = (ev.key === 'ArrowRight') === (lang === 'en') ? 1 : -1; ev.preventDefault(); go(ks[(ks.indexOf(cur) + s + ks.length) % ks.length]);
      });
    }
    draw(); dlg.showModal(); dlg.scrollTop = 0; dlg.querySelector('#aiT').focus();
  }
  window.AnwarInstall = { open, steps, TX };
})();
