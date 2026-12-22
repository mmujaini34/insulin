(() => {
  'use strict';

  const root = document.getElementById('isoCats');
  if (!root) return;

  // ── i18n ───────────────────────────────────────────────────────────────
  // Active locale mirrors the main page (<html lang>). L() unwraps a bilingual
  // value ({ar,en}) or a bilingual list ({ar:[],en:[]}); plain values pass
  // through. t() reads a chrome (UI-label) string. A MutationObserver on
  // <html lang> re-renders the nav, orbit, and any open panel on switch.
  let LANG = document.documentElement.lang === 'en' ? 'en' : 'ar';
  const L = (v) => (v && typeof v === 'object' && !Array.isArray(v) && ('ar' in v || 'en' in v)) ? (v[LANG] != null ? v[LANG] : v.ar) : v;
  const T = {
    ar: {
      ctaFallback: 'عرض التفاصيل',
      calcTitle: 'حاسبة الأنسولين التوعوية',
      injTitle: 'خريطة الحقن', injAlt: 'خريطة مواضع الحقن: الذراع والبطن والفخذ',
      injHint: 'اضغط', injPrompt: 'اضغط على أي دائرة مضيئة لعرض تفاصيل المنطقة.',
      tfTitle: 'اختبر نفسك', tfTrue: 'صح', tfFalse: 'خطأ',
      tfCorrect: '✓ إجابة صحيحة — ', tfWrong: '✕ إجابة غير دقيقة — ',
      tfNext: 'السؤال التالي', tfFinish: 'إنهاء',
      tfDone: 'أحسنت! أنهيت الاختبار. راجع الشرح دائمًا عند الشك، واستشر المختص عند الحاجة.',
      cmpTitle: 'جدول مقارنة أنواع الأنسولين',
      colType: 'الفئة', colOnset: 'بداية المفعول', colDuration: 'مدة التأثير', colNote: 'ملاحظات',
      chartTitle: 'الخط الزمني التقريبي للمفعول', chartSpan: 'خلال 24 ساعة',
      chartAria: 'رسم توضيحي تقريبي لبداية المفعول ومدة التأثير لكل نوع',
      axisHours: '24 ساعة', legendOnset: 'بداية المفعول', legendDuration: 'مدة التأثير',
      cmpNote: 'الأرقام تقريبية لأغراض التوعية العامة فقط ولا تغني عن تعليمات الطبيب أو نشرة الدواء.',
      stTitle: 'إرشادات التخزين الذكية',
      stTemp: 'درجة الحرارة', stDuration: 'المدة العامة', stAvoid: 'تجنّب', stWatch: 'انتبه لـ',
      faqTitle: 'اسأل الصيدلانية',
      videoTitle: 'فيديو توضيحي', videoNote: 'فيديو توضيحي مبسّط عن آلية عمل الأنسولين داخل الجسم.',
      galTitle: 'خطوات مصورة', galHint: 'اضغط على الكرت لإظهار الصورة التعريفية',
      galNote: 'صور تعليمية عامة — اتبع دائمًا تعليمات الطبيب أو الصيدلي.',
      filesTitle: 'ملفات تعليمية',
      file1: 'دليل الاستخدام الكامل (PDF)', file2: 'ملخص التخزين والسلامة', file3: 'جدول متابعة الجرعات (قريبًا)',
      filesLink: 'فتح دليل الأنسولين (PDF)',
      exp28Title: 'محاكي صلاحية 28 يوم',
      exp28Rule: 'قاعدة تعليمية شائعة: كثير من الأقلام تُستخدم حتى 28 يومًا تقريبًا بعد فتحها.',
      exp28Warn: 'أدخل تاريخ فتح القلم أو بدء الاستخدام لمعرفة المدة التعليمية التقريبية المتبقية ضمن قاعدة 28 يوم.',
      exp28Label: 'تاريخ فتح القلم / بدء الاستخدام', exp28Submit: 'احسب المدة المتبقية',
      exp28Foot: 'هذه أداة توعوية تقريبية، وقد تختلف المدة حسب نوع الأنسولين وتعليمات الشركة.',
      exp28Empty: 'الرجاء اختيار تاريخ فتح القلم أولًا لعرض المدة التقريبية.',
      exp28Invalid: 'التاريخ غير صالح. اختر تاريخًا لا يتجاوز اليوم.',
      exp28Today: 'بدأت الاستخدام اليوم — المدة التعليمية التقريبية 28 يومًا.',
      exp28Remain: 'متبقٍ تقريبًا <b>{n}</b> يوم من أصل 28 يومًا.',
      exp28Boundary: 'اليوم هو اليوم 28 تقريبًا ضمن القاعدة التعليمية.',
      exp28Expired: 'انتهت المدة التعليمية التقريبية (28 يومًا) منذ نحو {n} يوم.',
      exp28NoteOk: 'إذا كانت نشرة قلمك تذكر مدة أقل من 28 يومًا فالتزم بها، أو اسأل الصيدلي.',
      exp28NoteWarn: 'تحقق من تعليمات المنتج، ولا تعتمد على هذه الأداة وحدها.',
      exp28Left: 'يوم متبقٍ',
      fqTitle: 'اختبر فهمك', fqSub: 'اختبار تعليمي من 10 أسئلة لقياس فهمك الأساسي لمفاهيم الأنسولين.',
      fqQuestion: 'السؤال {i} من {n}',
      fqCorrect: '✓ إجابة صحيحة — ', fqWrong: '✕ إجابة غير دقيقة — ',
      fqNext: 'السؤال التالي', fqResultBtn: 'عرض النتيجة',
      fqResultTitle: 'نتيجتك', fqScoreOf: 'من {n}', fqRestart: 'إعادة الاختبار'
    },
    en: {
      ctaFallback: 'View details',
      calcTitle: 'Educational insulin calculator',
      injTitle: 'Injection map', injAlt: 'Injection sites map: arm, abdomen, and thigh',
      injHint: 'Tap', injPrompt: 'Tap any glowing circle to view the area details.',
      tfTitle: 'Test yourself', tfTrue: 'True', tfFalse: 'False',
      tfCorrect: '✓ Correct — ', tfWrong: '✕ Not quite — ',
      tfNext: 'Next question', tfFinish: 'Finish',
      tfDone: 'Well done! You finished the quiz. Always review the explanations when in doubt, and consult a specialist when needed.',
      cmpTitle: 'Insulin types comparison table',
      colType: 'Type', colOnset: 'Onset', colDuration: 'Duration', colNote: 'Notes',
      chartTitle: 'Approximate action timeline', chartSpan: 'Over 24 hours',
      chartAria: 'Approximate illustration of onset and duration for each type',
      axisHours: '24 h', legendOnset: 'Onset', legendDuration: 'Duration',
      cmpNote: 'Figures are approximate, for general awareness only, and do not replace your doctor’s instructions or the medicine leaflet.',
      stTitle: 'Smart storage guidance',
      stTemp: 'Temperature', stDuration: 'General period', stAvoid: 'Avoid', stWatch: 'Watch for',
      faqTitle: 'Ask the pharmacist',
      videoTitle: 'Explainer video', videoNote: 'A simple explainer video on how insulin works inside the body.',
      galTitle: 'Illustrated steps', galHint: 'Tap a card to reveal its illustrative image',
      galNote: 'General educational images — always follow your doctor or pharmacist.',
      filesTitle: 'Learning files',
      file1: 'Full usage guide (PDF)', file2: 'Storage & safety summary', file3: 'Dose tracking sheet (soon)',
      filesLink: 'Open the insulin guide (PDF)',
      exp28Title: '28-Day Validity Simulator',
      exp28Rule: 'A common educational rule: many pens are used for up to about 28 days after opening.',
      exp28Warn: 'Enter the date the pen was opened or first used to see the approximate educational period remaining within the 28-day rule.',
      exp28Label: 'Pen opening / first-use date', exp28Submit: 'Calculate remaining period',
      exp28Foot: 'This is an approximate educational tool, and the period may vary by insulin type and manufacturer instructions.',
      exp28Empty: 'Please choose the pen opening date first to see the approximate period.',
      exp28Invalid: 'Invalid date. Choose a date no later than today.',
      exp28Today: 'You started today — the approximate educational period is 28 days.',
      exp28Remain: 'Approximately <b>{n}</b> day(s) remaining out of 28.',
      exp28Boundary: 'Today is approximately day 28 within the educational rule.',
      exp28Expired: 'The approximate 28-day educational period ended about {n} day(s) ago.',
      exp28NoteOk: 'If your pen leaflet gives a period shorter than 28 days, follow it, or ask your pharmacist.',
      exp28NoteWarn: 'Check the product instructions, and do not rely on this tool alone.',
      exp28Left: 'days left',
      fqTitle: 'Test Your Understanding', fqSub: 'A 10-question educational quiz to gauge your basic grasp of insulin concepts.',
      fqQuestion: 'Question {i} of {n}',
      fqCorrect: '✓ Correct — ', fqWrong: '✕ Not quite — ',
      fqNext: 'Next question', fqResultBtn: 'View result',
      fqResultTitle: 'Your result', fqScoreOf: 'of {n}', fqRestart: 'Retake the quiz'
    }
  };
  const t = (k) => (T[LANG] && T[LANG][k]) || T.ar[k] || k;
  const fill = (s, n) => s.replace('{n}', n).replace('{i}', n);

  const svg = (path) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;

  const ICONS = {
    moon: svg('<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z"/>'),
    info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><path d="M12 7.5h.01"/>'),
    layers: svg('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>'),
    pulse: svg('<path d="M3 12h4l2 7 4-14 2 7h6"/>'),
    q: svg('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.4 2.4 0 1 1 3.4 2.2c-.9.5-1.4 1-1.4 2"/><path d="M12 17h.01"/>'),
    check: svg('<rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="M9 12l2 2 4-4.5"/>'),
    drop: svg('<path d="M12 2.7l5.7 5.7a8 8 0 1 1-11.4 0z"/>'),
    pin: svg('<path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/>'),
    snow: svg('<path d="M12 2.5v19"/><path d="M4.5 6.5l15 11"/><path d="M19.5 6.5l-15 11"/>'),
    thermo: svg('<path d="M12 14.5V5a2 2 0 0 0-4 0v9.5a4 4 0 1 0 4 0z"/><path d="M10 8h2"/>'),
    calendar: svg('<rect x="3.5" y="4.5" width="17" height="16" rx="3"/><path d="M3.5 9.5h17"/><path d="M8 3v3"/><path d="M16 3v3"/>'),
    plane: svg('<path d="M2.5 16.2l19-7.7c1-.4 1.9.6 1.4 1.5l-3 5.6-6 2-1 5-2-1-.4-4.3-6-2.4z"/>'),
    alert: svg('<path d="M12 3.5L2.5 20h19z"/><path d="M12 9.5v4.5"/><path d="M12 17h.01"/>'),
    shield: svg('<path d="M12 3l7 3v5.5c0 5-3 8.3-7 9.5-4-1.2-7-4.5-7-9.5V6z"/><path d="M9.5 12l1.8 1.8L15 10"/>'),
    bell: svg('<path d="M6 9a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 13 6 9z"/><path d="M10 18a2 2 0 0 0 4 0"/>'),
    play: svg('<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>'),
    camera: svg('<rect x="3" y="6.5" width="14" height="12" rx="2.5"/><path d="M17 10l4-2.5v9L17 14"/>'),
    bulb: svg('<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.45 1 1.2 1 2.1h5c0-.9.4-1.65 1-2.1A6 6 0 0 0 12 3z"/>'),
    download: svg('<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 19h16"/>'),
    chat: svg('<path d="M21 11.5a8 8 0 0 1-8 8H4.5l2-2.6A8 8 0 1 1 21 11.5z"/><path d="M10.8 9.6a2 2 0 1 1 2.9 1.8c-.75.4-1.05.85-1.05 1.6"/><path d="M12.6 15.6h.01"/>'),
    consultpro: svg('<path d="M14.5 21a5.75 5.75 0 0 0-11.5 0"/><circle cx="8.75" cy="8" r="3.5"/><path d="M17.5 3.5v6"/><path d="M14.5 6.5h6"/>')
  };

  // 6 categories — each carries exactly the 4 topics. accent = liquid colour.
  const CATEGORIES = [
    { id: 'basics', label: { ar: 'الأساسيات', en: 'Basics' }, accent: '#3A35A8', icon: 'info', icons: ['what', 'howworks', 'types', 'faq'] },
    { id: 'usage', label: { ar: 'الاستخدام والحقن', en: 'Use & Injection' }, accent: '#AD4208', icon: 'drop', icons: ['usage', 'dose', 'sites', 'prep'] },
    { id: 'storage', label: { ar: 'التخزين', en: 'Storage' }, accent: '#07648A', icon: 'snow', icons: ['storage', 'temp', 'expiry', 'travel'] },
    { id: 'safety', label: { ar: 'السلامة', en: 'Safety' }, accent: '#AB1139', icon: 'shield', icons: ['mistakes', 'safety', 'reminders', 'consult'] },
    { id: 'tools', label: { ar: 'أدوات وتعلّم', en: 'Tools & Learning' }, accent: '#6A2C9C', icon: 'play', icons: ['video', 'photos', 'tips', 'files'] },
    { id: 'ramadan', label: { ar: 'رمضان', en: 'Ramadan' }, accent: '#0D6647', icon: 'moon', icons: ['ramadan_before', 'ramadan_meals', 'ramadan_check', 'ramadan_stop'] }
  ];

  const ITEMS = {
    what: { icon: 'info', accent: '#15c4bd', label: { ar: 'ما هو الأنسولين؟', en: 'What is insulin?' }, title: { ar: 'ما هو الأنسولين؟', en: 'What is insulin?' },
      desc: { ar: 'الأنسولين هرمون يفرزه البنكرياس وينظم مستوى السكر في الدم.', en: 'Insulin is a hormone made by the pancreas that regulates blood sugar.' },
      points: { ar: ['ينظم مستوى السكر', 'ينقل الجلوكوز إلى الخلايا', 'يفرزه البنكرياس طبيعيًا'], en: ['Regulates blood sugar', 'Moves glucose into cells', 'Naturally made by the pancreas'] } },
    howworks: { icon: 'pulse', accent: '#1bbcc7', label: { ar: 'كيف يعمل؟', en: 'How does it work?' }, title: { ar: 'كيف يعمل؟', en: 'How does it work?' },
      desc: { ar: 'يساعد الأنسولين الجسم على استخدام الجلوكوز كمصدر للطاقة.', en: 'Insulin helps the body use glucose as a source of energy.' },
      points: { ar: ['ينظم السكر بعد الوجبات', 'يفتح الخلايا لاستقبال الجلوكوز', 'نقصه يرفع مستوى السكر'], en: ['Regulates sugar after meals', 'Opens cells to take in glucose', 'A shortage raises blood sugar'] } },
    types: { icon: 'layers', accent: '#2563eb', label: { ar: 'أنواع الأنسولين', en: 'Insulin types' }, title: { ar: 'أنواع الأنسولين', en: 'Insulin types' },
      desc: { ar: 'تختلف أنواع الأنسولين حسب سرعة البداية ومدة التأثير، ويمكن مقارنتها بالتفصيل.', en: 'Insulin types differ by onset and duration, and can be compared in detail.' },
      points: { ar: ['سريع المفعول', 'متوسط المفعول', 'طويل المفعول'], en: ['Rapid-acting', 'Intermediate-acting', 'Long-acting'] }, ctaTool: 'compare', ctaLabel: { ar: 'عرض جدول المقارنة', en: 'View comparison table' } },
    faq: { icon: 'chat', accent: '#0891b2', label: { ar: 'الأسئلة الشائعة', en: 'FAQ' }, title: { ar: 'الأسئلة الشائعة', en: 'Frequently asked questions' },
      desc: { ar: 'إجابات مختصرة لأكثر الأسئلة تكرارًا حول الأنسولين.', en: 'Short answers to the most common questions about insulin.' },
      points: { ar: ['متى أستخدمه؟', 'كيف أحفظه؟', 'ماذا أفعل إذا نسيت الجرعة؟'], en: ['When do I use it?', 'How do I store it?', 'What if I miss a dose?'] }, ctaTool: 'faq', ctaLabel: { ar: 'اسأل الصيدلانية', en: 'Ask the pharmacist' } },

    usage: { icon: 'check', accent: '#2563eb', label: { ar: 'طريقة الاستخدام', en: 'How to use' }, title: { ar: 'طريقة الاستخدام', en: 'How to use' },
      desc: { ar: 'الاستخدام الصحيح يضمن جرعة دقيقة وآمنة في كل مرة.', en: 'Correct use ensures an accurate, safe dose every time.' },
      points: { ar: ['تحضير القلم قبل الحقن', 'تحديد الجرعة الصحيحة', 'خطوات الحقن الصحيحة'], en: ['Prepare the pen before injecting', 'Set the correct dose', 'Follow the right injection steps'] }, ctaTool: 'steps:usage', ctaLabel: { ar: 'عرض خطوات الاستخدام', en: 'View usage steps' } },
    dose: { icon: 'drop', accent: '#15c4bd', label: { ar: 'تحديد الجرعة', en: 'Dose guidance' }, title: { ar: 'تحديد الجرعة', en: 'Dose guidance' },
      desc: { ar: 'الجرعة يحددها الطبيب وتُعدَّل حسب القراءات ونمط الحياة.', en: 'The dose is set by your clinician and adjusted to readings and lifestyle.' },
      points: { ar: ['لا تُغيّر الجرعة دون استشارة', 'اضبط عداد الوحدات بدقة', 'سجّل جرعاتك بانتظام'], en: ['Do not change the dose without advice', 'Set the unit counter precisely', 'Log your doses regularly'] }, ctaTool: 'calculator', ctaLabel: { ar: 'افتح الحاسبة', en: 'Open the calculator' } },
    sites: { icon: 'pin', accent: '#7c3aed', label: { ar: 'أماكن الحقن', en: 'Injection sites' }, title: { ar: 'أماكن الحقن', en: 'Injection sites' },
      desc: { ar: 'اختيار المكان المناسب يقلل الألم ويحسّن الامتصاص.', en: 'Choosing the right site reduces pain and improves absorption.' },
      points: { ar: ['البطن والفخذ والذراع', 'بدّل المكان لتفادي التكتلات', 'ابتعد إصبعين عن آخر حقنة'], en: ['Abdomen, thigh and arm', 'Rotate sites to avoid lumps', 'Stay two fingers from the last spot'] }, ctaTool: 'injection', ctaLabel: { ar: 'عرض خريطة الحقن', en: 'View injection map' } },
    prep: { icon: 'check', accent: '#15c4bd', label: { ar: 'التحضير', en: 'Preparation' }, title: { ar: 'التحضير قبل الحقن', en: 'Preparation before injection' },
      desc: { ar: 'خطوات التحضير قبل الحقن تضمن الدقة والسلامة.', en: 'Preparation steps before injecting ensure accuracy and safety.' },
      points: { ar: ['تحقق من النوع وتاريخ الصلاحية', 'دوّر القلم بلطف إذا لزم', 'تخلص من الإبرة القديمة'], en: ['Check the type and expiry date', 'Gently roll the pen if needed', 'Dispose of the old needle'] }, ctaTool: 'steps:prep', ctaLabel: { ar: 'عرض خطوات التحضير', en: 'View preparation steps' } },

    storage: { icon: 'snow', accent: '#16a34a', label: { ar: 'التخزين الصحيح', en: 'Correct storage' }, title: { ar: 'التخزين الصحيح', en: 'Correct storage' },
      desc: { ar: 'يحفظ الأنسولين غير المفتوح عادة في الثلاجة بعيدًا عن التجميد.', en: 'Unopened insulin is usually kept in the fridge, away from freezing.' },
      points: { ar: ['بين 2 و8 درجات مئوية', 'تجنب التجميد المباشر', 'راقب تاريخ الصلاحية'], en: ['Between 2 and 8°C', 'Avoid direct freezing', 'Watch the expiry date'] }, ctaTool: 'storageAdvisor', ctaLabel: { ar: 'عرض إرشادات التخزين', en: 'View storage guidance' } },
    temp: { icon: 'thermo', accent: '#0d9488', label: { ar: 'درجة الحرارة', en: 'Temperature' }, title: { ar: 'درجة الحرارة', en: 'Temperature' },
      desc: { ar: 'الحرارة الزائدة أو البرودة الشديدة قد تتلف الأنسولين.', en: 'Excess heat or extreme cold can damage insulin.' },
      points: { ar: ['لا تتركه في السيارة', 'ابتعد عن أشعة الشمس المباشرة', 'استخدم حقيبة تبريد للسفر'], en: ['Do not leave it in the car', 'Keep away from direct sunlight', 'Use a cooling bag when travelling'] } },
    expiry: { icon: 'calendar', accent: '#0891b2', label: { ar: 'مدة الصلاحية', en: 'Validity period' }, title: { ar: 'مدة الصلاحية', en: 'Validity period' },
      desc: { ar: 'لكل قلم مدة صلاحية محددة بعد أول استخدام، وكثير من الأنواع تتبع قاعدة 28 يوم.', en: 'Each pen has a set period after first use, and many types follow the 28-day rule.' },
      points: { ar: ['راجع نشرة الدواء لمدة الصلاحية', 'اكتب تاريخ أول استخدام', 'لا تستخدمه بعد انتهاء المدة'], en: ['Check the leaflet for the period', 'Write the first-use date', 'Do not use it after the period ends'] }, ctaTool: 'expiry28', ctaLabel: { ar: 'محاكي صلاحية 28 يوم', en: '28-Day Validity Simulator' } },
    travel: { icon: 'plane', accent: '#4f46e5', label: { ar: 'السفر والتنقل', en: 'Travel & transport' }, title: { ar: 'السفر والتنقل', en: 'Travel & transport' },
      desc: { ar: 'يحتاج السفر بالأنسولين تخطيطًا بسيطًا للحفاظ عليه.', en: 'Travelling with insulin needs simple planning to keep it safe.' },
      points: { ar: ['احمله في حقيبة اليد لا الأمتعة', 'احمل وصفة أو تقريرًا طبيًا', 'استخدم حقيبة تبريد مناسبة'], en: ['Carry it in hand luggage, not checked', 'Carry a prescription or medical note', 'Use a suitable cooling bag'] } },

    mistakes: { icon: 'alert', accent: '#d97706', label: { ar: 'الأخطاء الشائعة', en: 'Common mistakes' }, title: { ar: 'الأخطاء الشائعة', en: 'Common mistakes' },
      desc: { ar: 'بعض العادات الخاطئة قد تقلل من فعالية العلاج.', en: 'Some wrong habits can reduce treatment effectiveness.' },
      points: { ar: ['تكرار الحقن في نفس المكان', 'حقن الأنسولين وهو بارد', 'استخدام إبرة أكثر من مرة'], en: ['Injecting repeatedly in the same spot', 'Injecting insulin while cold', 'Reusing a needle more than once'] }, ctaTool: 'quiz', ctaLabel: { ar: 'اختبر نفسك', en: 'Test yourself' } },
    safety: { icon: 'shield', accent: '#e11d48', label: { ar: 'السلامة والتحذيرات', en: 'Safety & warnings' }, title: { ar: 'السلامة والتحذيرات', en: 'Safety & warnings' },
      desc: { ar: 'قواعد بسيطة تحمي المستخدم ومن حوله.', en: 'Simple rules that protect the user and those around them.' },
      points: { ar: ['لا تشارك القلم مع أي شخص', 'تخلص من الإبر بحاوية آمنة', 'راقب أعراض هبوط أو ارتفاع السكر'], en: ['Never share the pen with anyone', 'Dispose of needles in a safe container', 'Watch for low or high blood sugar signs'] } },
    reminders: { icon: 'bell', accent: '#7c3aed', label: { ar: 'التذكيرات', en: 'Reminders' }, title: { ar: 'التذكيرات', en: 'Reminders' },
      desc: { ar: 'الانتظام في المواعيد يحافظ على استقرار مستوى السكر.', en: 'Keeping a regular schedule helps stabilize blood sugar.' },
      points: { ar: ['اضبط تنبيهًا يوميًا', 'اربط الجرعة بعادة يومية ثابتة', 'احتفظ بقلم احتياطي'], en: ['Set a daily reminder', 'Tie the dose to a fixed daily habit', 'Keep a spare pen'] } },
    consult: { icon: 'consultpro', accent: '#e11d48', label: { ar: 'متى تستشير المختص؟', en: 'When to consult' }, title: { ar: 'متى تستشير المختص؟', en: 'When to consult a specialist' },
      desc: { ar: 'بعض الحالات تستدعي التواصل الفوري مع الطبيب أو الصيدلي.', en: 'Some situations call for immediate contact with a doctor or pharmacist.' },
      points: { ar: ['أعراض هبوط أو ارتفاع حاد', 'تكرار نسيان الجرعات', 'أي تغيّر غير مفسَّر في الاستجابة'], en: ['Severe low or high symptoms', 'Frequently missing doses', 'Any unexplained change in response'] } },

    video: { icon: 'play', accent: '#4338ca', label: { ar: 'فيديو توضيحي', en: 'Explainer video' }, title: { ar: 'فيديو توضيحي', en: 'Explainer video' },
      desc: { ar: 'مقاطع قصيرة تشرح خطوات الاستخدام بصريًا.', en: 'Short clips that visually explain the usage steps.' },
      points: { ar: ['خطوات الحقن كاملة', 'كيفية ضبط الجرعة', 'تخزين ونقل الأنسولين'], en: ['Full injection steps', 'How to set the dose', 'Storing and transporting insulin'] }, ctaTool: 'video', ctaLabel: { ar: 'مشاهدة الفيديو', en: 'Watch the video' } },
    photos: { icon: 'camera', accent: '#15c4bd', label: { ar: 'خطوات مصورة', en: 'Illustrated steps' }, title: { ar: 'خطوات مصورة', en: 'Illustrated steps' },
      desc: { ar: 'صور توضيحية لكل خطوة من خطوات الاستخدام.', en: 'Illustrative images for each usage step.' },
      points: { ar: ['تحضير القلم', 'اختيار موقع الحقن', 'التخلص الآمن من الإبرة'], en: ['Prepare the pen', 'Choose the injection site', 'Dispose of the needle safely'] }, ctaTool: 'gallery', ctaLabel: { ar: 'عرض الخطوات المصورة', en: 'View illustrated steps' } },
    tips: { icon: 'bulb', accent: '#f59e0b', label: { ar: 'نصائح سريعة', en: 'Quick tips' }, title: { ar: 'نصائح سريعة', en: 'Quick tips' },
      desc: { ar: 'إرشادات مختصرة يسهل تذكرها يوميًا، ثم اختبر فهمك للمفاهيم الأساسية.', en: 'Short guidance that is easy to remember daily, then test your understanding of the basics.' },
      points: { ar: ['دوّن جرعتك يوميًا', 'احمل قلمك دائمًا معك', 'استشر عند أي شك'], en: ['Log your dose daily', 'Always carry your pen', 'Ask whenever in doubt'] }, ctaTool: 'fullquiz', ctaLabel: { ar: 'اختبر فهمك', en: 'Test Your Understanding' } },
    files: { icon: 'download', accent: '#2563eb', label: { ar: 'ملفات تعليمية', en: 'Learning files' }, title: { ar: 'ملفات تعليمية', en: 'Learning files' },
      desc: { ar: 'ملفات ونشرات تعليمية يمكن حفظها أو طباعتها.', en: 'Educational files and leaflets you can save or print.' },
      points: { ar: ['دليل الاستخدام الكامل', 'جدول متابعة الجرعات', 'ملصق تذكير للثلاجة'], en: ['Full usage guide', 'Dose tracking sheet', 'Fridge reminder sticker'] }, ctaTool: 'files', ctaLabel: { ar: 'عرض الملفات', en: 'View files' } },

    ramadan_before: { icon: 'consultpro', accent: '#15c4bd', label: { ar: 'قبل رمضان', en: 'Before Ramadan' }, title: { ar: 'قبل أن تصوم', en: 'Before you fast' },
      desc: { ar: 'راجع طبيبك قبل رمضان بستة إلى ثمانية أسابيع ليقيّم حالتك ويعدّل الخطة.', en: 'See your doctor 6 to 8 weeks before Ramadan to assess your risk and adjust the plan.' },
      points: { ar: ['اسأل: هل صيامي آمن؟', 'لا تعدّل جرعة الأنسولين بنفسك', 'جهّز جهاز القياس والأشرطة'], en: ['Ask whether fasting is safe for you', 'Do not adjust insulin yourself', 'Get your meter and strips ready'] }, ctaTool: 'steps:ramadanRisk', ctaLabel: { ar: 'من لا يُنصح له بالصيام؟', en: 'Who is advised not to fast?' } },
    ramadan_meals: { icon: 'bulb', accent: '#15c4bd', label: { ar: 'السحور والإفطار', en: 'Suhoor & Iftar' }, title: { ar: 'السحور والإفطار', en: 'Suhoor and Iftar' },
      desc: { ar: 'توزيع الأكل والماء يقلل الهبوط نهاراً والارتفاع بعد الإفطار.', en: 'Spreading food and water lowers the risk of daytime lows and highs after Iftar.' },
      points: { ar: ['لا تترك السحور، وأخّره قدر الإمكان', 'ابدأ الإفطار بكمية معتدلة وقلّل الحلويات', 'اشرب الماء بين الإفطار والسحور'], en: ['Do not skip Suhoor, and take it as late as possible', 'Start Iftar with a modest portion and limit sweets', 'Drink water between Iftar and Suhoor'] }, ctaTool: 'steps:ramadanMeals', ctaLabel: { ar: 'نصائح الوجبات', en: 'Meal tips' } },
    ramadan_check: { icon: 'calendar', accent: '#15c4bd', label: { ar: 'متى أقيس السكر؟', en: 'When to check' }, title: { ar: 'متى أقيس السكر في رمضان؟', en: 'When to check in Ramadan' },
      desc: { ar: 'قياس السكر بوخز الإصبع لا يُفطر، وهو أهم وسيلة لصيام آمن.', en: 'A finger-prick test does not break the fast, and it is the key to fasting safely.' },
      points: { ar: ['قبل السحور وفي الصباح', 'منتصف النهار وقبل الإفطار', 'فوراً عند أي أعراض'], en: ['Before Suhoor and in the morning', 'Midday and before Iftar', 'Right away with any symptoms'] }, ctaTool: 'steps:ramadanCheck', ctaLabel: { ar: 'جدول القياس', en: 'Testing schedule' } },
    ramadan_stop: { icon: 'alert', accent: '#e11d48', label: { ar: 'متى أفطر فوراً؟', en: 'When to break the fast' }, title: { ar: 'متى أفطر فوراً؟', en: 'Break the fast right away if' },
      desc: { ar: 'الإفطار عند الخطر حماية لحياتك. لا تنتظر المغرب.', en: 'Breaking the fast in danger protects your life. Do not wait for sunset.' },
      points: { ar: ['السكر أقل من 70 mg/dL ‏(3.9 mmol/L)', 'السكر أعلى من 300 mg/dL ‏(16.7 mmol/L)', 'أعراض هبوط أو ارتفاع أو جفاف أو مرض'], en: ['Sugar below 70 mg/dL (3.9 mmol/L)', 'Sugar above 300 mg/dL (16.7 mmol/L)', 'Symptoms of a low, a high, dehydration, or illness'] }, ctaTool: 'calculator', ctaLabel: { ar: 'افحص قراءتي الآن', en: 'Check my reading now' } }
  };

  const SAFE_LINE = { ar: 'استشر الطبيب أو الصيدلي عند الشك أو عند ظهور أعراض غير معتادة.', en: 'Consult your doctor or pharmacist if in doubt or if unusual symptoms appear.' };

  const INJECTION_SITES = {
    arm: { name: { ar: 'الذراع', en: 'Arm' }, x: 68.5, y: 41.5, tip: { ar: 'منطقة مناسبة لبعض الحالات. غيّر موضع الحقن بانتظام.', en: 'A suitable site for some cases. Change the injection spot regularly.' } },
    abdomen: { name: { ar: 'البطن', en: 'Abdomen' }, x: 50, y: 54, tip: { ar: 'من أكثر المواضع شيوعًا. تجنب تكرار نفس النقطة.', en: 'One of the most common sites. Avoid repeating the same point.' } },
    thigh: { name: { ar: 'الفخذ', en: 'Thigh' }, x: 41, y: 81.5, tip: { ar: 'موقع مناسب أيضًا، مع ضرورة تدوير مناطق الحقن.', en: 'Also a suitable site, with the need to rotate injection areas.' } }
  };
  const ROTATE_REMINDER = { ar: 'بدّل مواضع الحقن ولا تكرر نفس المكان باستمرار.', en: 'Rotate injection sites and do not keep using the same spot.' };

  const QUIZ_QUESTIONS = [
    { q: { ar: 'هل يمكن ترك الأنسولين في السيارة؟', en: 'Can insulin be left in the car?' }, a: false, explain: { ar: 'خطأ — الحرارة قد تؤثر على فعالية الأنسولين، فلا يُترك في السيارة.', en: 'False — heat can affect insulin effectiveness, so do not leave it in the car.' } },
    { q: { ar: 'هل يجب تغيير مكان الحقن؟', en: 'Should you change the injection site?' }, a: true, explain: { ar: 'صح — تبديل مكان الحقن يقلل التكتلات ويحسّن الامتصاص.', en: 'True — rotating the injection site reduces lumps and improves absorption.' } },
    { q: { ar: 'هل يمكن استخدام الإبرة أكثر من مرة؟', en: 'Can a needle be used more than once?' }, a: false, explain: { ar: 'خطأ — يُفضَّل استخدام إبرة جديدة في كل مرة لتقليل الألم وخطر العدوى.', en: 'False — a new needle each time is preferred to reduce pain and infection risk.' } }
  ];

  const COMPARE_ROWS = [
    { type: { ar: 'سريع المفعول', en: 'Rapid-acting' }, onset: { ar: 'خلال 10–20 دقيقة تقريبًا', en: 'About 10–20 minutes' }, duration: { ar: 'نحو 3–5 ساعات', en: 'About 3–5 hours' }, note: { ar: 'يؤخذ عادة قبل الوجبة مباشرة', en: 'Usually taken right before a meal' } },
    { type: { ar: 'قصير المفعول', en: 'Short-acting' }, onset: { ar: 'خلال نحو 30 دقيقة', en: 'About 30 minutes' }, duration: { ar: 'نحو 5–8 ساعات', en: 'About 5–8 hours' }, note: { ar: 'يحتاج توقيتًا دقيقًا قبل الأكل', en: 'Needs precise timing before eating' } },
    { type: { ar: 'متوسط المفعول', en: 'Intermediate-acting' }, onset: { ar: 'خلال 1–2 ساعة تقريبًا', en: 'About 1–2 hours' }, duration: { ar: 'نحو 12–18 ساعة', en: 'About 12–18 hours' }, note: { ar: 'قد يُستخدم مرتين يوميًا', en: 'May be used twice daily' } },
    { type: { ar: 'طويل المفعول', en: 'Long-acting' }, onset: { ar: 'تدريجي على مدى ساعات', en: 'Gradual over hours' }, duration: { ar: 'حتى 24 ساعة أو أكثر', en: 'Up to 24 hours or more' }, note: { ar: 'يوفر تغطية شبه ثابتة خلال اليوم', en: 'Provides near-steady coverage through the day' } }
  ];
  const COMPARE_CHART = [
    { type: { ar: 'سريع المفعول', en: 'Rapid-acting' }, s: 1, w: 19 },
    { type: { ar: 'قصير المفعول', en: 'Short-acting' }, s: 2, w: 31 },
    { type: { ar: 'متوسط المفعول', en: 'Intermediate-acting' }, s: 6, w: 69 },
    { type: { ar: 'طويل المفعول', en: 'Long-acting' }, s: 8, w: 92 }
  ];

  const STORAGE_TABS = [
    { id: 'before', label: { ar: 'قبل الفتح', en: 'Before opening' } },
    { id: 'after', label: { ar: 'بعد الفتح', en: 'After opening' } },
    { id: 'travel', label: { ar: 'أثناء السفر', en: 'While travelling' } }
  ];
  const STORAGE_STATES = {
    before: { temp: { ar: '2–8°م (داخل الثلاجة)', en: '2–8°C (in the fridge)' }, duration: { ar: 'حتى تاريخ الصلاحية المطبوع', en: 'Until the printed expiry date' }, avoid: { ar: 'التجميد المباشر', en: 'Direct freezing' }, watch: { ar: 'تغيّر اللون أو وجود شوائب', en: 'Colour change or particles' } },
    after: { temp: { ar: 'درجة حرارة الغرفة المعتدلة', en: 'Moderate room temperature' }, duration: { ar: 'مدة محدودة حسب نشرة الدواء', en: 'A limited period per the leaflet' }, avoid: { ar: 'أشعة الشمس ومصادر الحرارة المباشرة', en: 'Sunlight and direct heat sources' }, watch: { ar: 'انتهاء المدة المسموحة بعد الفتح', en: 'End of the allowed period after opening' } },
    travel: { temp: { ar: 'حقيبة تبريد معتدلة دون تلامس مباشر مع الثلج', en: 'A moderate cooling bag without direct ice contact' }, duration: { ar: 'حسب مدة الرحلة وتوصية الصيدلي', en: 'Depending on the trip and pharmacist advice' }, avoid: { ar: 'تركه في السيارة أو الأمتعة المسجّلة', en: 'Leaving it in the car or checked luggage' }, watch: { ar: 'التعرض لحرارة أو برودة شديدة أثناء التنقل', en: 'Exposure to extreme heat or cold while moving' } }
  };
  const STORAGE_REMINDERS = [
    { ar: 'لا تجمد الأنسولين', en: 'Do not freeze insulin' },
    { ar: 'تجنب الحرارة المباشرة', en: 'Avoid direct heat' },
    { ar: 'راقب تاريخ الصلاحية', en: 'Watch the expiry date' },
    { ar: 'اتبع تعليمات النشرة أو المختص', en: 'Follow the leaflet or a specialist' }
  ];

  const FAQ_ITEMS = [
    { q: { ar: 'ماذا أفعل إذا نسيت الجرعة؟', en: 'What should I do if I miss a dose?' }, a: { ar: 'لا تُضاعف الجرعة تعويضًا عن الفائتة. تواصل مع الطبيب أو الصيدلي لمعرفة الخطوة المناسبة لحالتك.', en: 'Do not double the dose to make up for the missed one. Contact your doctor or pharmacist for the right step for your case.' } },
    { q: { ar: 'هل أستخدم الأنسولين إذا تغيّر لونه؟', en: 'Should I use insulin if its colour changed?' }, a: { ar: 'لا يُنصح باستخدامه إذا تغيّر لونه أو ظهرت به شوائب أو تكتلات غير معتادة.', en: 'It is not advised to use it if its colour changed or it developed unusual particles or clumps.' } },
    { q: { ar: 'كيف أحفظ الأنسولين أثناء السفر؟', en: 'How do I store insulin while travelling?' }, a: { ar: 'استخدم حقيبة تبريد معتدلة، وتجنّب تركه في السيارة أو تعريضه لحرارة أو برودة شديدة.', en: 'Use a moderate cooling bag, and avoid leaving it in the car or exposing it to extreme heat or cold.' } },
    { q: { ar: 'متى أراجع الطبيب أو الصيدلي؟', en: 'When should I see my doctor or pharmacist?' }, a: { ar: 'عند تكرار ارتفاع أو انخفاض السكر، أو ظهور أعراض غير معتادة، أو عند أي شك في طريقة الاستخدام.', en: 'When blood sugar is repeatedly high or low, unusual symptoms appear, or you have any doubt about how to use it.' } }
  ];

  const STEP_SETS = {
    usage: { title: { ar: 'خطوات الاستخدام', en: 'Usage steps' }, steps: {
      ar: ['تحقّق من نوع القلم وتاريخ الصلاحية قبل البدء', 'دوّر القلم بلطف بين راحتي يديك إذا احتاج ذلك حسب نوعه', 'ركّب إبرة جديدة وتخلّص من الإبرة القديمة بأمان', 'اضبط عدد الوحدات كما أخبرك الطبيب', 'اختر موضع الحقن ونظّفه إن لزم', 'احقن ببطء وثبّت العدّ لعدة ثوانٍ قبل السحب'],
      en: ['Check the pen type and expiry date before starting', 'Gently roll the pen between your palms if its type requires it', 'Attach a new needle and safely dispose of the old one', 'Set the number of units as your doctor told you', 'Choose the injection site and clean it if needed', 'Inject slowly and hold the count for several seconds before withdrawing'] } },
    prep: { title: { ar: 'خطوات التحضير', en: 'Preparation steps' }, steps: {
      ar: ['تحقّق من اسم الدواء ونوعه قبل كل استخدام', 'راجع تاريخ الصلاحية وشكل السائل', 'تأكد أن الأنسولين بدرجة حرارة الغرفة قبل الحقن إن لزم', 'جهّز إبرة جديدة ومكان نظيف للحقن'],
      en: ['Check the medicine name and type before each use', 'Review the expiry date and the liquid appearance', 'Make sure insulin is at room temperature before injecting if needed', 'Prepare a new needle and a clean injection spot'] } },
    ramadanRisk: { title: { ar: 'من لا يُنصح له بالصيام غالباً؟', en: 'Who is usually advised not to fast?' }, steps: {
      ar: ['من أصيب بهبوط شديد أو حماض كيتوني خلال آخر 3 أشهر', 'من يتكرر عنده الهبوط أو لا يشعر بأعراضه', 'مريض السكري النوع الأول، خصوصاً غير المنتظم', 'الحامل المصابة بالسكري وتستخدم الأنسولين', 'المصاب بمرض كلوي متقدم أو مرض قلبي غير مستقر', 'كبير السن مع ضعف عام أو أمراض أخرى', 'القرار النهائي لطبيبك بعد تقييم حالتك'],
      en: ['Severe low blood sugar or ketoacidosis in the last 3 months', 'Repeated lows, or lows without warning symptoms', 'Type 1 diabetes, especially if poorly controlled', 'Pregnancy with diabetes treated with insulin', 'Advanced kidney disease or unstable heart disease', 'Older age with frailty or other illnesses', 'The final decision is your doctor’s, after assessing you'] } },
    ramadanMeals: { title: { ar: 'نصائح الوجبات في رمضان', en: 'Ramadan meal tips' }, steps: {
      ar: ['اختر في السحور حبوباً كاملة وبروتيناً وخضاراً لتشبع مدة أطول', 'أفطر على ماء وكمية قليلة من التمر ضمن حساب الكربوهيدرات', 'قسّم الأكل بدل وجبة واحدة كبيرة', 'قلّل المقليات والعصائر والحلويات', 'اشرب الماء بانتظام بين الإفطار والسحور', 'تجنّب الجهد القوي قبل الإفطار، واعتبر صلاة التراويح نشاطاً بدنياً'],
      en: ['At Suhoor choose whole grains, protein, and vegetables to stay full longer', 'Break the fast with water and a few dates, counted in your carbs', 'Split food instead of one large meal', 'Limit fried food, juice, and sweets', 'Drink water regularly between Iftar and Suhoor', 'Avoid hard effort before Iftar, and count Taraweeh prayers as activity'] } },
    ramadanCheck: { title: { ar: 'جدول قياس السكر في رمضان', en: 'Ramadan testing schedule' }, steps: {
      ar: ['قبل السحور', 'في الصباح', 'منتصف النهار', 'منتصف العصر', 'قبل الإفطار', 'بعد الإفطار بساعتين', 'في أي وقت تشعر فيه بأعراض أو تعب', 'إذا كانت القراءة قريبة من 70 فأعد القياس خلال ساعة'],
      en: ['Before Suhoor', 'In the morning', 'Midday', 'Mid-afternoon', 'Before Iftar', 'Two hours after Iftar', 'Any time you have symptoms or feel unwell', 'If the reading is close to 70, check again within an hour'] } }
  };

  // Full educational quiz (10 single-choice questions), bilingual.
  const FULL_QUIZ = [
    { q: { ar: 'ما هو الأنسولين؟', en: 'What is insulin?' }, opts: { ar: ['هرمون ينظّم دخول السكر إلى الخلايا', 'فيتامين يؤخذ مع الطعام', 'نوع من المضادات الحيوية', 'مسكّن للألم'], en: ['A hormone that regulates sugar entering cells', 'A vitamin taken with food', 'A type of antibiotic', 'A painkiller'] }, a: 0, ex: { ar: 'الأنسولين هرمون يفرزه البنكرياس ويساعد الجلوكوز على الدخول إلى الخلايا لاستخدامه كطاقة.', en: 'Insulin is a hormone made by the pancreas that helps glucose enter cells to be used as energy.' } },
    { q: { ar: 'كيف يعمل الأنسولين بشكل عام؟', en: 'How does insulin work in general?' }, opts: { ar: ['يرفع مستوى السكر في الدم', 'يمنع الأكل', 'يساعد الخلايا على امتصاص الجلوكوز من الدم', 'يوقف عمل الكبد نهائيًا'], en: ['It raises blood sugar', 'It prevents eating', 'It helps cells absorb glucose from the blood', 'It fully stops the liver'] }, a: 2, ex: { ar: 'يرتبط الأنسولين بمستقبلاته على الخلايا فينتقل الجلوكوز من الدم إلى داخل الخلية.', en: 'Insulin binds to its receptors on cells, so glucose moves from the blood into the cell.' } },
    { q: { ar: 'ما هو التخزين الصحيح للأنسولين غير المفتوح؟', en: 'What is the correct storage for unopened insulin?' }, opts: { ar: ['في الفريزر (التجميد)', 'تحت أشعة الشمس', 'داخل السيارة', 'في الثلاجة بين 2 و8 درجات مئوية'], en: ['In the freezer (frozen)', 'Under sunlight', 'Inside the car', 'In the fridge between 2 and 8°C'] }, a: 3, ex: { ar: 'يُحفظ الأنسولين غير المفتوح عادة في الثلاجة بين 2 و8 درجات مئوية بعيدًا عن التجميد.', en: 'Unopened insulin is usually kept in the fridge between 2 and 8°C, away from freezing.' } },
    { q: { ar: 'إلى ماذا تشير قاعدة "28 يوم" الشائعة؟', en: 'What does the common "28-day" rule refer to?' }, opts: { ar: ['مدة صلاحية العبوة قبل فتحها', 'مدة تعليمية تقريبية لاستخدام كثير من الأقلام بعد فتحها', 'عدد مرات الحقن يوميًا', 'مدة صلاحية الإبرة'], en: ['The pack shelf life before opening', 'An approximate educational period for using many pens after opening', 'The number of injections per day', 'The needle shelf life'] }, a: 1, ex: { ar: 'كثير من أنواع الأقلام تتبع قاعدة تقريبية بحدود 28 يوم بعد الفتح، مع اختلافها حسب النوع والنشرة.', en: 'Many pen types follow an approximate rule of about 28 days after opening, varying by type and leaflet.' } },
    { q: { ar: 'ماذا يحدث إذا تعرّض الأنسولين للتجميد أو الحرارة الشديدة؟', en: 'What happens if insulin is frozen or exposed to extreme heat?' }, opts: { ar: ['قد يفقد فعاليته', 'يصبح أقوى مفعولًا', 'لا يتأثر إطلاقًا', 'يتحول إلى فيتامين'], en: ['It may lose its effectiveness', 'It becomes more effective', 'It is not affected at all', 'It turns into a vitamin'] }, a: 0, ex: { ar: 'التجميد أو الحرارة الشديدة قد تُتلف الأنسولين وتُضعف فعاليته.', en: 'Freezing or extreme heat can damage insulin and weaken its effectiveness.' } },
    { q: { ar: 'لماذا يُنصح بتدوير أماكن الحقن؟', en: 'Why is rotating injection sites recommended?' }, opts: { ar: ['لتغيير لون الجلد', 'لزيادة الجرعة', 'لا فائدة من ذلك', 'لتفادي التكتلات وتحسين الامتصاص'], en: ['To change skin colour', 'To increase the dose', 'There is no benefit', 'To avoid lumps and improve absorption'] }, a: 3, ex: { ar: 'تكرار الحقن في نفس النقطة قد يسبب تكتلات دهنية تجعل الامتصاص غير منتظم.', en: 'Repeated injection in the same point can cause fatty lumps that make absorption irregular.' } },
    { q: { ar: 'أي مما يلي يُعدّ من الأخطاء الشائعة؟', en: 'Which of the following is a common mistake?' }, opts: { ar: ['استخدام إبرة جديدة كل مرة', 'تدوير مواضع الحقن', 'إعادة استخدام الإبرة أكثر من مرة', 'حفظ الأنسولين بعيدًا عن الحرارة'], en: ['Using a new needle each time', 'Rotating injection sites', 'Reusing the needle more than once', 'Keeping insulin away from heat'] }, a: 2, ex: { ar: 'إعادة استخدام الإبرة قد تزيد الألم وخطر العدوى وتؤثر على دقة الحقن.', en: 'Reusing the needle can increase pain and infection risk and affect injection accuracy.' } },
    { q: { ar: 'من قواعد السلامة المهمة:', en: 'Which is an important safety rule?' }, opts: { ar: ['مشاركة القلم مع أفراد العائلة', 'التخلص من الإبر في حاوية آمنة', 'رمي الإبر مع النفايات العادية', 'استخدام قلم شخص آخر عند الحاجة'], en: ['Sharing the pen with family members', 'Disposing of needles in a safe container', 'Throwing needles in regular trash', 'Using another person’s pen when needed'] }, a: 1, ex: { ar: 'لا يُشارك القلم مع أي شخص، ويجب التخلص من الإبر في حاوية آمنة مخصصة.', en: 'The pen must not be shared with anyone, and needles must be disposed of in a dedicated safe container.' } },
    { q: { ar: 'إذا لاحظت تغيّرًا في لون الأنسولين أو ظهور شوائب، ماذا تفعل؟', en: 'If you notice a change in insulin colour or particles, what do you do?' }, opts: { ar: ['تستخدمه بسرعة قبل أن يزداد التغير', 'تتجاهل الأمر تمامًا', 'ترجّه بقوة حتى يعود صافيًا', 'لا تستخدمه وتراجع الصيدلي'], en: ['Use it quickly before the change worsens', 'Ignore it completely', 'Shake it hard until it clears', 'Do not use it and consult the pharmacist'] }, a: 3, ex: { ar: 'تغيّر اللون أو وجود شوائب أو تكتلات غير معتادة علامة على عدم صلاحيته؛ لا يُستخدم ويُراجع المختص.', en: 'A colour change or unusual particles/clumps signal it is not valid; do not use it and consult a specialist.' } },
    { q: { ar: 'متى يجب الرجوع إلى الطبيب أو الصيدلي أو النشرة؟', en: 'When should you refer to the doctor, pharmacist, or leaflet?' }, opts: { ar: ['عند أي شك أو ظهور أعراض غير معتادة', 'فقط عند نفاد العبوة', 'لا داعي للرجوع أبدًا', 'فقط مرة واحدة سنويًا'], en: ['At any doubt or if unusual symptoms appear', 'Only when the pack runs out', 'Never', 'Only once a year'] }, a: 0, ex: { ar: 'عند أي شك في الاستخدام أو التخزين أو ظهور أعراض غير معتادة، راجع المختص أو النشرة.', en: 'At any doubt about use or storage, or if unusual symptoms appear, consult a specialist or the leaflet.' } }
  ];
  const QUIZ_LEVELS = [
    { min: 9, label: { ar: 'ممتاز', en: 'Excellent' }, msg: { ar: 'فهمك للمفاهيم الأساسية ممتاز. واصل المراجعة بين الحين والآخر.', en: 'Your grasp of the basics is excellent. Keep reviewing now and then.' } },
    { min: 7, label: { ar: 'جيد جدًا', en: 'Very good' }, msg: { ar: 'مستوى جيد جدًا. راجع النقاط التي أخطأت فيها لتثبيت المعلومة.', en: 'Very good level. Review the points you missed to reinforce them.' } },
    { min: 5, label: { ar: 'جيد', en: 'Good' }, msg: { ar: 'بداية جيدة. أعد قراءة أقسام التخزين والسلامة ثم أعد الاختبار.', en: 'A good start. Reread the storage and safety sections, then retake the test.' } },
    { min: 0, label: { ar: 'يحتاج مراجعة', en: 'Needs review' }, msg: { ar: 'ينصح بمراجعة المحتوى التعليمي ثم إعادة الاختبار. استشر المختص عند الحاجة.', en: 'It is recommended to review the educational content, then retake the test. Consult a specialist when needed.' } }
  ];

  const GALLERY_STEPS = [
    { img: './assets/img/insulin_pen.jpg', title: { ar: 'تحضير القلم', en: 'Prepare the pen' }, cap: { ar: 'تأكد من النوع وتاريخ الصلاحية وركّب إبرة جديدة.', en: 'Check the type and expiry date and attach a new needle.' } },
    { img: './assets/img/injection_sites.jpg', title: { ar: 'اختيار موقع الحقن', en: 'Choose the injection site' }, cap: { ar: 'البطن أو الفخذ أو الذراع، مع تبديل المواضع بانتظام.', en: 'Abdomen, thigh, or arm, rotating sites regularly.' } },
    { img: './assets/img/injection_abdomen.jpg', title: { ar: 'الحقن بطريقة صحيحة', en: 'Inject correctly' }, cap: { ar: 'احقن ببطء وثبّت العدّ لعدة ثوانٍ قبل سحب الإبرة.', en: 'Inject slowly and hold the count for several seconds before withdrawing the needle.' } },
    { img: './assets/img/insulin_syringe.jpg', title: { ar: 'التخلص الآمن من الإبرة', en: 'Dispose of the needle safely' }, cap: { ar: 'استخدم حاوية آمنة ولا تعد استخدام الإبرة.', en: 'Use a safe container and do not reuse the needle.' } }
  ];

  const track = (id) => { try { window.ANWAR.open('site', id); } catch (e) { /* offline */ } };
  const TOOL_TRACK = { calculator: 'calculator', supply: 'calculator', converter: 'converter', compare: 'compare', quiz: 'quiz', fullquiz: 'quiz' };
  let lastTrigger = null;

  let activeItemId = null;
  let panelView = 'info';
  let quizState = { index: 0 };
  let storageTabState = 'before';
  let fullQuizState = { index: 0, answers: [], done: false };

  // One pen per chapter; opening a pen shows its four topics.
  const wide = window.matchMedia('(min-width:900px)').matches;
  const openCats = new Set(wide ? CATEGORIES.map((c) => c.id) : [CATEGORIES[0].id]);
  const catOf = (itemId) => CATEGORIES.find((c) => c.icons.includes(itemId)) || CATEGORIES[0];

  function renderCats(refs) {
    refs.rack.innerHTML = CATEGORIES.map((c) => {
      const on = openCats.has(c.id);
      return `<section class="chap" style="--c:${c.accent}" data-cat="${c.id}">
        <h3><button type="button" class="pen" id="isoCat-${c.id}" aria-expanded="${on}" aria-controls="chap-${c.id}">
          <span class="pen-win" aria-hidden="true">${ICONS[c.icon]}</span><span class="pen-name">${L(c.label)}</span><span class="pen-tip" aria-hidden="true"></span><span class="pen-cap" aria-hidden="true"></span>
        </button></h3>
        <ul class="chap-list" id="chap-${c.id}"${on ? '' : ' hidden'}>${c.icons.map((id) => `<li><button type="button" class="iso-orbit-item" data-item="${id}">${ICONS[ITEMS[id].icon]}<span><b>${L(ITEMS[id].label)}</b><small>${L(ITEMS[id].desc)}</small></span></button></li>`).join('')}</ul>
      </section>`;
    }).join('');
  }

  function toggleCat(refs, id, force) {
    const on = force === undefined ? !openCats.has(id) : force;
    openCats[on ? 'add' : 'delete'](id);
    refs.rack.querySelector(`#isoCat-${id}`).setAttribute('aria-expanded', on);
    refs.rack.querySelector(`#chap-${id}`).hidden = !on;
  }

  // The page behind an open panel cannot be reached by keyboard or screen reader
  function showPanel(refs, itemId, back) {
    const c = catOf(itemId);
    refs.modalWrap.style.setProperty('--c', c.accent);
    refs.modalChap.textContent = L(c.label);
    refs.modalBack.hidden = !back;
    refs.modalWrap.classList.add('open');
    refs.page.inert = true;
    document.body.classList.add('locked');
    refs.modalBody.scrollTop = 0;
  }

  /* ---------------- Info view ---------------- */

  function infoViewHTML(item) {
    return `<h2 class="iso-modal-title" tabindex="-1">${L(item.title)}</h2>
      <p class="iso-modal-desc">${L(item.desc)}</p>
      <ul class="iso-modal-list">${L(item.points).map((p) => `<li>${p}</li>`).join('')}</ul>
      ${item.ctaTool ? `<button type="button" class="iso-cta" data-tool="${item.ctaTool}">${item.ctaLabel ? L(item.ctaLabel) : t('ctaFallback')}</button>` : ''}`;
  }

  /* ---------------- Tool views ---------------- */

  // Shared with the standalone calculator (assets/js/anwar-calc.js)
  function calculatorHTML(tab) {
    return `<div class="iso-tool"><h2 class="iso-tool-title">${t('calcTitle')}</h2>${window.AnwarCalc.html(LANG, tab)}</div>`;
  }

  function injectionHTML() {
    const spots = Object.keys(INJECTION_SITES).map((id) => {
      const s = INJECTION_SITES[id];
      return `<button type="button" class="iso-map-spot" data-spot="${id}" style="--x:${s.x}%;--y:${s.y}%" aria-label="${L(s.name)}"><span class="iso-map-hint">${t('injHint')}</span></button>`;
    }).join('');
    return `<div class="iso-tool">
      <h2 class="iso-tool-title">${t('injTitle')}</h2>
      <div class="iso-map-wrap">
        <img class="iso-map-img" src="./assets/img/injection-sites-premium-map.webp" alt="${t('injAlt')}" loading="lazy" decoding="async" />
        ${spots}
      </div>
      <div class="iso-tool-output" id="isoInjectionOutput">${t('injPrompt')}<br/>🔄 ${L(ROTATE_REMINDER)}</div>
    </div>`;
  }

  function quizQuestionHTML() {
    const total = QUIZ_QUESTIONS.length;
    const dots = QUIZ_QUESTIONS.map((_, i) => `<span class="iso-quiz-dot${i < quizState.index ? ' done' : ''}${i === quizState.index ? ' current' : ''}"></span>`).join('');
    if (quizState.index >= total) {
      return `<div class="iso-tool">
        <h2 class="iso-tool-title">${t('tfTitle')}</h2>
        <div class="iso-quiz-progress">${dots}</div>
        <div class="iso-tool-output">${t('tfDone')}</div>
      </div>`;
    }
    const current = QUIZ_QUESTIONS[quizState.index];
    let explainBlock = '';
    if (quizState.answered) {
      const correct = quizState.selected === current.a;
      const prefix = correct ? t('tfCorrect') : t('tfWrong');
      explainBlock = `<div class="iso-quiz-explain">${prefix}${L(current.explain)}</div><button type="button" class="iso-tool-btn iso-quiz-next">${quizState.index + 1 >= total ? t('tfFinish') : t('tfNext')}</button>`;
    }
    return `<div class="iso-tool">
      <h2 class="iso-tool-title">${t('tfTitle')}</h2>
      <div class="iso-quiz-progress">${dots}</div>
      <p class="iso-quiz-q">${L(current.q)}</p>
      <div class="iso-quiz-actions" data-answered="${quizState.answered ? '1' : '0'}">
        <button type="button" class="iso-quiz-btn" data-val="true">${t('tfTrue')}</button>
        <button type="button" class="iso-quiz-btn" data-val="false">${t('tfFalse')}</button>
      </div>
      ${explainBlock}
    </div>`;
  }

  function compareHTML() {
    return `<div class="iso-tool">
      <h2 class="iso-tool-title">${t('cmpTitle')}</h2>
      <div class="iso-table-wrap"><table class="iso-table">
        <thead><tr><th>${t('colType')}</th><th>${t('colOnset')}</th><th>${t('colDuration')}</th><th>${t('colNote')}</th></tr></thead>
        <tbody>${COMPARE_ROWS.map((r) => `<tr><td>${L(r.type)}</td><td>${L(r.onset)}</td><td>${L(r.duration)}</td><td>${L(r.note)}</td></tr>`).join('')}</tbody>
      </table></div>
      <div class="iso-chart" role="img" aria-label="${t('chartAria')}">
        <div class="iso-chart-head"><b>${t('chartTitle')}</b><span>${t('chartSpan')}</span></div>
        ${COMPARE_CHART.map((r) => `
          <div class="iso-chart-row">
            <span class="iso-chart-label">${L(r.type)}</span>
            <span class="iso-chart-track"><span class="iso-chart-bar" style="--s:${r.s}%;--w:${r.w}%"><i class="iso-chart-onset"></i></span></span>
          </div>`).join('')}
        <div class="iso-chart-axis"><span>0</span><span>6</span><span>12</span><span>18</span><span>${t('axisHours')}</span></div>
        <div class="iso-chart-legend"><span><i class="dot gold"></i> ${t('legendOnset')}</span><span><i class="dot teal"></i> ${t('legendDuration')}</span></div>
      </div>
      <p class="iso-placeholder">${t('cmpNote')}</p>
    </div>`;
  }

  function storageHTML() {
    const s = STORAGE_STATES[storageTabState];
    return `<div class="iso-tool">
      <h2 class="iso-tool-title">${t('stTitle')}</h2>
      <div class="iso-tabs">${STORAGE_TABS.map((tab) => `<button type="button" class="iso-tab${tab.id === storageTabState ? ' active' : ''}" data-state="${tab.id}">${L(tab.label)}</button>`).join('')}</div>
      <div class="iso-storage-grid">
        <div class="iso-storage-row"><b>${t('stTemp')}</b><span>${L(s.temp)}</span></div>
        <div class="iso-storage-row"><b>${t('stDuration')}</b><span>${L(s.duration)}</span></div>
        <div class="iso-storage-row"><b>${t('stAvoid')}</b><span>${L(s.avoid)}</span></div>
        <div class="iso-storage-row"><b>${t('stWatch')}</b><span>${L(s.watch)}</span></div>
      </div>
      <ul class="iso-reminders">${STORAGE_REMINDERS.map((r) => `<li>${L(r)}</li>`).join('')}</ul>
    </div>`;
  }

  function faqHTML() {
    return `<div class="iso-tool">
      <h2 class="iso-tool-title">${t('faqTitle')}</h2>
      ${FAQ_ITEMS.map((f, i) => `
        <div class="iso-faq-item" data-idx="${i}">
          <button type="button" class="iso-faq-q" aria-expanded="false">${L(f.q)}</button>
          <div class="iso-faq-a"><p>${L(f.a)}</p><p class="iso-faq-safe">${L(SAFE_LINE)}</p></div>
        </div>`).join('')}
    </div>`;
  }

  function stepsHTML(variant) {
    const set = STEP_SETS[variant] || STEP_SETS.usage;
    return `<div class="iso-tool">
      <h2 class="iso-tool-title">${L(set.title)}</h2>
      <ol class="iso-steps">${L(set.steps).map((s) => `<li>${s}</li>`).join('')}</ol>
    </div>`;
  }

  function videoHTML() {
    return `<div class="iso-tool">
      <h2 class="iso-tool-title">${t('videoTitle')}</h2>
      <div class="iso-video-frame">
        <video class="iso-video" controls playsinline preload="metadata" poster="./assets/cell_poster.jpg">
          <source src="./assets/cell_mechanism.mp4" type="video/mp4" />
        </video>
      </div>
      <p class="iso-placeholder">${t('videoNote')}</p>
    </div>`;
  }

  // Text-first steps: 4 compact cards; clicking one flips its image + caption
  // into a single reveal stage (one step at a time).
  function galleryHTML() {
    return `<div class="iso-tool">
      <h2 class="iso-tool-title">${t('galTitle')}</h2>
      <p class="iso-steps-hint">${t('galHint')}</p>
      <div class="iso-step-cards">
        ${GALLERY_STEPS.map((s, i) => `
          <button type="button" class="iso-step-card" data-step="${i}">
            <span class="iso-step-num">${i + 1}</span>
            <span class="iso-step-name">${L(s.title)}</span>
          </button>`).join('')}
      </div>
      <div class="iso-step-stage" id="isoStepStage" hidden></div>
      <p class="iso-placeholder">${t('galNote')}</p>
    </div>`;
  }

  function bindGallery(refs) {
    const stage = refs.modalBody.querySelector('#isoStepStage');
    const cards = refs.modalBody.querySelectorAll('.iso-step-card');
    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const idx = +card.dataset.step;
        const s = GALLERY_STEPS[idx];
        const wasActive = card.classList.contains('active');
        cards.forEach((c) => c.classList.remove('active'));
        if (wasActive) { stage.hidden = true; stage.innerHTML = ''; return; }
        card.classList.add('active');
        stage.innerHTML = `
          <figure class="iso-step-reveal">
            <span class="iso-gallery-num">${idx + 1}</span>
            <img src="${s.img}" alt="${L(s.title)}" loading="lazy" decoding="async" />
            <figcaption><b>${L(s.title)}</b><span>${L(s.cap)}</span></figcaption>
          </figure>`;
        stage.hidden = false;
        const fig = stage.querySelector('.iso-step-reveal');
        void fig.offsetWidth;
        fig.classList.add('in');
      });
    });
  }

  function filesHTML() {
    return `<div class="iso-tool">
      <h2 class="iso-tool-title">${t('filesTitle')}</h2>
      <ul class="iso-modal-list">
        <li>${t('file1')}</li>
        <li>${t('file2')}</li>
        <li>${t('file3')}</li>
      </ul>
      <p class="iso-placeholder"><a href="./insulin.pdf" target="_blank" rel="noopener">${t('filesLink')}</a></p>
    </div>`;
  }

  // ---- 28-day validity simulator (educational) ----
  function expiry28HTML() {
    const today = new Date().toLocaleDateString('en-CA');
    return `<div class="iso-tool">
      <h2 class="iso-tool-title">${t('exp28Title')}</h2>
      <div class="iso-rule28"><span class="iso-rule28-num">28</span><span class="iso-rule28-txt">${t('exp28Rule')}</span></div>
      <p class="iso-tool-warn">${t('exp28Warn')}</p>
      <div class="iso-tool-field"><label for="iso28Date">${t('exp28Label')}</label><input type="date" id="iso28Date" max="${today}" required aria-required="true" /></div>
      <button type="button" class="iso-tool-btn" id="iso28Submit">${t('exp28Submit')}</button>
      <div class="iso-28-result" id="iso28Result" hidden></div>
      <p class="iso-placeholder">${t('exp28Foot')}</p>
    </div>`;
  }

  // ---- Full 10-question educational quiz ----
  function fullQuizHTML() {
    const total = FULL_QUIZ.length;
    if (fullQuizState.done) {
      const score = fullQuizState.answers.reduce((n, ans, i) => n + (ans === FULL_QUIZ[i].a ? 1 : 0), 0);
      const level = QUIZ_LEVELS.find((l) => score >= l.min);
      const pct = Math.round((score / total) * 100);
      return `<div class="iso-tool">
        <h2 class="iso-tool-title">${t('fqResultTitle')}</h2>
        <div class="iso-quiz-score">
          <div class="iso-quiz-ring" style="--pct:${pct}"><div class="iso-quiz-ring-in"><strong>${score}</strong><span>${fill(t('fqScoreOf'), total)}</span></div></div>
          <div class="iso-quiz-level">${L(level.label)}</div>
          <p class="iso-quiz-msg">${L(level.msg)}</p>
        </div>
        <button type="button" class="iso-tool-btn iso-quiz-restart">${t('fqRestart')}</button>
      </div>`;
    }
    const i = fullQuizState.index;
    const q = FULL_QUIZ[i];
    const chosen = fullQuizState.answers[i];
    const opts = L(q.opts).map((o, j) => {
      const cls = chosen === undefined ? '' : (j === q.a ? ' correct' : (j === chosen ? ' wrong' : ''));
      return `<button type="button" class="iso-fq-opt${cls}" data-opt="${j}"${chosen !== undefined ? ' disabled' : ''}>${o}</button>`;
    }).join('');
    const answered = chosen !== undefined;
    const prog = t('fqQuestion').replace('{i}', i + 1).replace('{n}', total);
    return `<div class="iso-tool">
      <h2 class="iso-tool-title">${t('fqTitle')}</h2>
      <p class="iso-fq-sub">${t('fqSub')}</p>
      <div class="iso-fq-head"><span>${prog}</span><span class="iso-fq-bar"><i style="width:${((i + (answered ? 1 : 0)) / total) * 100}%"></i></span></div>
      <p class="iso-fq-q">${L(q.q)}</p>
      <div class="iso-fq-opts">${opts}</div>
      ${answered ? `<div class="iso-quiz-explain">${chosen === q.a ? t('fqCorrect') : t('fqWrong')}${L(q.ex)}</div>
        <button type="button" class="iso-tool-btn iso-fq-next">${i + 1 >= total ? t('fqResultBtn') : t('fqNext')}</button>` : ''}
    </div>`;
  }

  function toolHTML(key) {
    if (key === 'calculator') return calculatorHTML('check');
    if (key === 'converter') return calculatorHTML('convert');
    if (key === 'supply') return calculatorHTML('supply');
    if (key === 'expiry28') return expiry28HTML();
    if (key === 'fullquiz') return fullQuizHTML();
    if (key === 'injection') return injectionHTML();
    if (key === 'quiz') return quizQuestionHTML();
    if (key === 'compare') return compareHTML();
    if (key === 'storageAdvisor') return storageHTML();
    if (key === 'faq') return faqHTML();
    if (key === 'video') return videoHTML();
    if (key === 'gallery') return galleryHTML();
    if (key === 'files') return filesHTML();
    if (key.indexOf('steps:') === 0) return stepsHTML(key.split(':')[1]);
    return '';
  }

  /* ---------------- Panel orchestration ---------------- */

  function openInfoCard(refs, itemId) {
    const item = ITEMS[itemId];
    if (!item) return;
    stopVideo(refs);
    activeItemId = itemId;
    panelView = 'info';
    track(itemId);
    if (itemId.indexOf('ramadan') === 0) track('ramadan');
    refs.modalBody.innerHTML = infoViewHTML(item);
    refs.modalBody.dataset.tool = '';
    refs.modal.setAttribute('aria-label', L(item.title));
    showPanel(refs, itemId, false);
    refs.modalBody.querySelector('.iso-modal-title').focus({ preventScroll: true });
  }

  function stopVideo(refs) {
    const vid = refs.modalBody.querySelector('video');
    if (vid) { try { vid.pause(); } catch (e) { /* no-op */ } }
  }

  function openTool(refs, toolKey, back) {
    panelView = 'tool';
    if (TOOL_TRACK[toolKey]) track(TOOL_TRACK[toolKey]);
    if (toolKey === 'quiz') quizState = { index: 0, answered: false };
    if (toolKey === 'fullquiz') fullQuizState = { index: 0, answers: [], done: false };
    if (toolKey === 'storageAdvisor') storageTabState = 'before';
    refs.modalBody.innerHTML = toolHTML(toolKey);
    refs.modalBody.dataset.tool = toolKey;
    showPanel(refs, activeItemId, back);
    const heading = refs.modalBody.querySelector('.iso-tool-title');
    if (heading) { refs.modal.setAttribute('aria-label', heading.textContent); heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
  }

  function closeInfoCard(refs) {
    if (!refs.modalWrap.classList.contains('open')) return;
    stopVideo(refs);
    activeItemId = null;
    panelView = 'info';
    refs.modalWrap.classList.remove('open');
    refs.page.inert = false;
    document.body.classList.remove('locked');
    refs.modalBody.dataset.tool = '';
    refs.modalBody.innerHTML = '';
    if (lastTrigger && lastTrigger.isConnected) lastTrigger.focus({ preventScroll: true });
  }

  // Re-render everything in the newly active locale. Preserves category,
  // open panel (info or tool), and in-tool progress (state is module-level).
  function relocalize(refs) {
    const l = document.documentElement.lang === 'en' ? 'en' : 'ar';
    if (l === LANG) return;
    LANG = l;
    renderCats(refs);
  }

  function buildRefs() {
    const $ = (id) => document.getElementById(id);
    return { page: document.querySelector('.page'), rack: $('isoCats'), modalWrap: $('isoModalWrap'), modal: $('isoModal'), modalClose: $('isoModalClose'), modalBack: $('isoModalBack'), modalChap: $('isoModalChap'), modalBody: $('isoModalBody') };
  }

  function bindDoseCalculator(refs) {
    window.AnwarCalc.bind(refs.modalBody, (tab) => { if (tab === 'convert') track('converter'); });
  }

  function bindInjectionMap(refs) {
    refs.modalBody.querySelectorAll('.iso-map-spot').forEach((spot) => {
      spot.addEventListener('click', () => {
        refs.modalBody.querySelectorAll('.iso-map-spot').forEach((s) => s.classList.remove('active'));
        spot.classList.add('active');
        const site = INJECTION_SITES[spot.dataset.spot];
        const out = refs.modalBody.querySelector('#isoInjectionOutput');
        out.innerHTML = `<b>${L(site.name)}</b> — ${L(site.tip)}<br/>🔄 ${L(ROTATE_REMINDER)}`;
        out.classList.remove('flash');
        void out.offsetWidth;
        out.classList.add('flash');
      });
    });
  }

  function bindQuiz(refs) {
    refs.modalBody.querySelectorAll('.iso-quiz-btn').forEach((b) => {
      b.addEventListener('click', () => {
        if (quizState.answered) return;
        quizState.answered = true;
        quizState.selected = b.dataset.val === 'true';
        refs.modalBody.innerHTML = quizQuestionHTML();
        bindQuiz(refs);
        const n = refs.modalBody.querySelector('.iso-quiz-next,.iso-quiz-btn'); if (n) n.focus({ preventScroll: true });
      });
    });
    const next = refs.modalBody.querySelector('.iso-quiz-next');
    if (next) {
      next.addEventListener('click', () => {
        quizState.index += 1;
        quizState.answered = false;
        refs.modalBody.innerHTML = quizQuestionHTML();
        bindQuiz(refs);
        const n = refs.modalBody.querySelector('.iso-quiz-next,.iso-quiz-btn'); if (n) n.focus({ preventScroll: true });
      });
    }
  }

  function bindExpiry28(refs) {
    const btn = refs.modalBody.querySelector('#iso28Submit');
    if (!btn) return;
    const run = () => {
      const input = refs.modalBody.querySelector('#iso28Date');
      const out = refs.modalBody.querySelector('#iso28Result');
      out.className = 'iso-28-result';
      if (!input.value) {
        out.classList.add('empty');
        out.innerHTML = t('exp28Empty');
        out.hidden = false;
        return;
      }
      const start = new Date(input.value + 'T00:00:00');
      const now = new Date(); now.setHours(0, 0, 0, 0);
      const elapsed = Math.round((now - start) / 86400000);
      if (isNaN(elapsed) || elapsed < 0) {
        out.classList.add('empty');
        out.innerHTML = t('exp28Invalid');
        out.hidden = false;
        return;
      }
      const remaining = 28 - elapsed;
      const pct = Math.max(0, Math.min(100, Math.round((Math.min(elapsed, 28) / 28) * 100)));
      let head, note, cls;
      if (elapsed === 0) {
        cls = 'ok'; head = t('exp28Today'); note = t('exp28NoteOk');
      } else if (remaining > 0) {
        cls = 'ok'; head = fill(t('exp28Remain'), remaining); note = t('exp28NoteOk');
      } else if (remaining === 0) {
        cls = 'warn'; head = t('exp28Boundary'); note = t('exp28NoteWarn');
      } else {
        cls = 'warn'; head = fill(t('exp28Expired'), Math.abs(remaining)); note = t('exp28NoteWarn');
      }
      out.classList.add(cls);
      out.innerHTML = `<div class="iso-28-ring" style="--pct:${pct}"><div class="iso-28-ring-in"><strong>${Math.max(0, remaining)}</strong><span>${t('exp28Left')}</span></div></div>
        <div class="iso-28-copy"><p class="iso-28-head">${head}</p><p class="iso-28-note">${note}</p></div>`;
      out.hidden = false;
    };
    btn.addEventListener('click', run);
    const input = refs.modalBody.querySelector('#iso28Date');
    if (input) input.addEventListener('change', run);
  }

  function bindFullQuiz(refs) {
    const rerender = () => { refs.modalBody.innerHTML = fullQuizHTML(); bindFullQuiz(refs); const n = refs.modalBody.querySelector('.iso-fq-next,.iso-fq-opt,.iso-quiz-restart'); if (n) n.focus({ preventScroll: true }); };
    refs.modalBody.querySelectorAll('.iso-fq-opt').forEach((b) => {
      b.addEventListener('click', () => {
        if (fullQuizState.answers[fullQuizState.index] !== undefined) return;
        fullQuizState.answers[fullQuizState.index] = Number(b.dataset.opt);
        rerender();
      });
    });
    const next = refs.modalBody.querySelector('.iso-fq-next');
    if (next) next.addEventListener('click', () => {
      if (fullQuizState.index + 1 >= FULL_QUIZ.length) fullQuizState.done = true;
      else fullQuizState.index += 1;
      rerender();
    });
    const restart = refs.modalBody.querySelector('.iso-quiz-restart');
    if (restart) restart.addEventListener('click', () => { fullQuizState = { index: 0, answers: [], done: false }; rerender(); });
  }

  function bindStorageTabs(refs) {
    refs.modalBody.querySelectorAll('.iso-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        storageTabState = tab.dataset.state;
        refs.modalBody.innerHTML = storageHTML();
        bindStorageTabs(refs);
      });
    });
  }

  function bindFaq(refs) {
    refs.modalBody.querySelectorAll('.iso-faq-item').forEach((item) => {
      item.querySelector('.iso-faq-q').addEventListener('click', () => {
        const on = item.classList.toggle('open');
        item.querySelector('.iso-faq-q').setAttribute('aria-expanded', on ? 'true' : 'false');
      });
    });
  }

  function bindToolInteractions(refs, key) {
    if (key === 'calculator' || key === 'converter' || key === 'supply') bindDoseCalculator(refs);
    else if (key === 'injection') bindInjectionMap(refs);
    else if (key === 'quiz') bindQuiz(refs);
    else if (key === 'storageAdvisor') bindStorageTabs(refs);
    else if (key === 'faq') bindFaq(refs);
    else if (key === 'gallery') bindGallery(refs);
    else if (key === 'expiry28') bindExpiry28(refs);
    else if (key === 'fullquiz') bindFullQuiz(refs);
  }

  function bindEvents(refs) {
    refs.rack.addEventListener('click', (e) => {
      const pen = e.target.closest('.pen');
      if (pen) { toggleCat(refs, pen.closest('.chap').dataset.cat); return; }
      const btn = e.target.closest('.iso-orbit-item');
      if (btn) { lastTrigger = btn; openInfoCard(refs, btn.dataset.item); }
    });
    refs.modalClose.addEventListener('click', () => closeInfoCard(refs));
    refs.modalBack.addEventListener('click', () => openInfoCard(refs, activeItemId));
    refs.modalWrap.querySelector('.scrim').addEventListener('click', () => closeInfoCard(refs));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !document.querySelector('.sheet.open,.modal.open,.aw-gate')) closeInfoCard(refs);
    });
    refs.modalBody.addEventListener('click', (e) => {
      const cta = e.target.closest('.iso-cta[data-tool]');
      if (cta) { openTool(refs, cta.dataset.tool, true); bindToolInteractions(refs, cta.dataset.tool); }
    });
    new MutationObserver(() => relocalize(refs)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  function init() {
    const refs = buildRefs();
    renderCats(refs);
    bindEvents(refs);

    // Used by search and the shortcut buttons
    const strip = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' '); };
    const EXTRA = { expiry28: 'صلاحية 28 يوم تاريخ الفتح كم باقي expiry validity', injection: 'خريطة الحقن البطن الفخذ الذراع', fullquiz: 'اختبار أسئلة quiz test', quiz: 'صح خطأ quiz', files: 'pdf ملف تحميل download' };
    window.InsulinOrbit = {
      open(itemId, tool, trigger) {
        const cat = catOf(itemId);
        if (!openCats.has(cat.id) && !trigger) toggleCat(refs, cat.id, true);
        lastTrigger = trigger || refs.rack.querySelector(`[data-item="${itemId}"]`);
        if (tool) { activeItemId = itemId; openTool(refs, tool, false); bindToolInteractions(refs, tool); } else openInfoCard(refs, itemId);
      },
      index() {
        return CATEGORIES.flatMap((c) => c.icons.map((id) => {
          const it = ITEMS[id], both = (v) => [].concat(v.ar, v.en).join(' ');
          let tool = '';
          if (it.ctaTool && /^(steps|compare|storageAdvisor|faq)/.test(it.ctaTool)) tool = strip(toolHTML(it.ctaTool));
          return { id, title: L(it.title), sub: L(c.label), text: [both(it.title), both(it.label), both(it.desc), both(it.points), both(c.label), tool, EXTRA[it.ctaTool] || ''].join(' ') };
        }));
      }
    };
    document.dispatchEvent(new Event('insulin-orbit-ready'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
