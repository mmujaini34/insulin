/* Shared by the encyclopedia and the standalone calculator — edit once, used by both.
   Thresholds (mg/dL): <54 emergency low · 54–69 low · 250–299 high · >=300 emergency high
   Sources: ADA (70 / 54), CDC DKA page (ketones from 250, emergency if it stays at 300+). */
(() => {
  'use strict';
  const K = 18.0182, LOW2 = 54, LOW1 = 70, HIGH1 = 250, HIGH2 = 300;
  const X = {
    ar: {
      tabs: ['فحص السكر', 'محوّل الوحدات', 'احتياج الشهر'], tabsAria: 'أدوات الحاسبة',
      warn: 'أداة توعوية لا تحدد جرعة أنسولين. الجرعة يحددها الطبيب فقط.',
      reading: 'قراءة السكر الآن', unit: 'وحدة القياس', timing: 'وقت القياس', before: 'قبل الأكل', after: 'بعد الأكل بساعتين',
      sym: 'هل توجد أعراض؟', symO: ['لا توجد أعراض', 'رجفة، تعرّق، جوع، دوخة', 'تشوّش شديد، تشنّج، صعوبة بلع، فقدان وعي', 'قيء، ألم بطن، تنفّس سريع، رائحة فم كالفواكه، كيتونات'],
      go: 'اعرض النتيجة', empty: 'اكتب قراءة السكر أولاً.', bad: 'القراءة غير صحيحة. تأكد من الرقم ومن وحدة القياس.',
      isMmol: 'هذا الرقم يبدو بوحدة mmol/L وليس mg/dL. غيّر الوحدة ثم أعد المحاولة. وإذا كان جهازك يعرض فعلاً أقل من 20 mg/dL أو كلمة LO فهذه حالة طارئة: اتصل 9999.',
      isMg: 'هذا الرقم يبدو بوحدة mg/dL وليس mmol/L. غيّر الوحدة ثم أعد المحاولة. وإذا كان جهازك يعرض كلمة HI فاذهب إلى الطوارئ.',
      call: 'اتصل بالإسعاف 9999', emergency: 'تحذير طارئ', medium: 'تحذير متوسط',
      foot: 'الحدود مبنية على إرشادات ADA وCDC. إذا أعطاك طبيبك حدوداً أو خطة مختلفة فاتبع خطته.',
      L2: ['هبوط شديد في السكر', ['إذا كان الشخص فاقد الوعي أو يتشنّج أو لا يستطيع البلع: اتصل 9999 فوراً، ضعه على جنبه، ولا تعطه أي طعام أو شراب بالفم.', 'إذا كان واعياً ويبلع: 15 غراماً من سكر سريع الآن، مثل نصف كوب عصير (120 مل) أو ملعقة كبيرة من السكر أو العسل.', 'أعد القياس بعد 15 دقيقة، وكرّر إذا بقي أقل من 70.', 'إذا لم يرتفع بعد 3 محاولات أو ساءت الحالة: اتصل 9999 أو اذهب إلى الطوارئ.', 'لا تأخذ أنسولين الآن، ولا تقد السيارة، ولا تبقَ وحدك.', 'بعد التحسّن تناول وجبة خفيفة، وتواصل مع طبيبك في نفس اليوم.']],
      L1: ['هبوط في السكر', ['تناول 15 غراماً من سكر سريع: نصف كوب عصير (120 مل) أو ملعقة كبيرة من السكر أو العسل.', 'أعد القياس بعد 15 دقيقة، وكرّر إذا بقي أقل من 70.', 'بعد أن يصبح 70 أو أكثر تناول وجبة خفيفة.', 'لا تأخذ أنسولين ولا تقد السيارة حتى يرتفع السكر.', 'إذا لم يرتفع بعد 3 محاولات، أو ظهر تشوّش أو نعاس شديد: اتصل 9999.', 'إذا تكرّر الهبوط فأخبر طبيبك لمراجعة الخطة.']],
      H1: ['ارتفاع في السكر', ['اشرب الماء، وابتعد عن العصير والمشروبات المحلّاة.', 'افحص الكيتونات إذا كان الشريط متوفراً. إذا كانت متوسطة أو عالية فاذهب إلى المستشفى.', 'لا تأخذ جرعة إضافية من نفسك. اتبع خطة طبيبك فقط، ولا توقف الأنسولين القاعدي.', 'أعد القياس كل 4 إلى 6 ساعات.', 'تجنّب الرياضة القوية حتى ينخفض السكر وتتأكد من عدم وجود كيتونات.', 'تواصل مع طبيبك إذا استمر الارتفاع. وإذا ظهر قيء أو صعوبة تنفّس فاذهب إلى الطوارئ.']],
      H2: ['ارتفاع شديد في السكر', ['اذهب إلى الطوارئ أو اتصل 9999 فوراً إذا وُجد: قيء، تنفّس سريع أو صعب، ألم بطن، رائحة فم كالفواكه، تشوّش أو نعاس شديد، أو كيتونات.', 'بدون هذه الأعراض: اغسل يديك وأعد القياس الآن. إذا بقي 300 أو أكثر فاذهب إلى الطوارئ.', 'اشرب الماء إذا كنت واعياً ولا تتقيأ.', 'لا تأخذ جرعة إضافية من نفسك، ولا توقف الأنسولين القاعدي.', 'لا تقد السيارة بنفسك، واطلب من شخص أن يرافقك.', 'خذ معك أدويتك وجهاز القياس.']],
      SEV: ['أعراض خطيرة', ['اتصل 9999 الآن، حتى لو كانت قراءة السكر طبيعية.', 'إذا كان الشخص فاقد الوعي أو لا يستطيع البلع: ضعه على جنبه، ولا تعطه أي طعام أو شراب بالفم.', 'لا تعطه أنسولين.', 'ابقَ معه حتى يصل الإسعاف، وأخبرهم بقراءة السكر.']],
      KET: ['أعراض قد تدل على الحماض الكيتوني', ['اذهب إلى الطوارئ الآن أو اتصل 9999، حتى لو لم يكن السكر مرتفعاً جداً.', 'لا توقف الأنسولين القاعدي، ولا تأخذ جرعة إضافية من نفسك.', 'اشرب الماء على رشفات إذا كنت تستطيع.', 'لا تقد السيارة بنفسك، وخذ معك أدويتك وجهاز القياس.']],
      SYM: ['أعراض هبوط والقراءة ليست منخفضة', ['اغسل يديك وأعد القياس الآن، فقد تكون القراءة غير دقيقة أو السكر ينزل بسرعة.', 'إذا كانت القراءة الجديدة أقل من 70 فعالجها كهبوط: 15 غراماً من سكر سريع ثم قياس بعد 15 دقيقة.', 'إذا استمرت الأعراض فتواصل مع طبيبك.']],
      ok: ['ضمن المدى المعتاد', 'استمر على خطتك وسجّل القراءة.'], near: ['قريب من الحد الأدنى', 'راقب نفسك وأعد القياس خلال 15 إلى 30 دقيقة، خصوصاً قبل القيادة أو الرياضة أو النوم.'],
      above: ['أعلى من الهدف المعتاد', 'اشرب الماء وسجّل القراءة، وأعد القياس لاحقاً. إذا تكرّر ذلك فراجع طبيبك. لا تعدّل الجرعة بنفسك.'],
      target: { before: 'الهدف المعتاد قبل الأكل: 80–130 mg/dL ‏(4.4–7.2 mmol/L)', after: 'الهدف المعتاد بعد الأكل: أقل من 180 mg/dL ‏(10 mmol/L)' },
      convT: 'اكتب في أي خانة، والثانية تتحوّل مباشرة.', convF: 'القاعدة: mg/dL ÷ 18 = mmol/L', refs: [['هبوط شديد', '54', '3.0'], ['هبوط', '70', '3.9'], ['ارتفاع يحتاج فحص كيتونات', '250', '13.9'], ['ارتفاع طارئ', '300', '16.7']], refH: ['الحالة', 'mg/dL', 'mmol/L'],
      supT: 'يحسب عدد العبوات من جرعات وصفها طبيبك مسبقاً. لا يقترح جرعة.', sup: ['جرعة الصباح', 'جرعة الظهر', 'جرعة المساء', 'جرعة النوم', 'عدد الأيام', 'الوحدات في العبوة', 'نسبة الاحتياط %'], supGo: 'احسب العبوات', supEmpty: 'اكتب جرعة واحدة على الأقل.', supOut: (d, t, p) => `مجموع اليوم <b>${d}</b> وحدة · الإجمالي مع الاحتياط <b>${t}</b> وحدة<br>تحتاج <strong>${p}</strong> عبوة`
    },
    en: {
      tabs: ['Sugar check', 'Unit converter', 'Monthly supply'], tabsAria: 'Calculator tools',
      warn: 'Educational tool. It does not set an insulin dose. Only your doctor does.',
      reading: 'Blood sugar now', unit: 'Unit', timing: 'When measured', before: 'Before a meal', after: '2 hours after a meal',
      sym: 'Any symptoms?', symO: ['No symptoms', 'Shaking, sweating, hunger, dizziness', 'Severe confusion, seizure, trouble swallowing, unconscious', 'Vomiting, belly pain, fast breathing, fruity breath, ketones'],
      go: 'Show result', empty: 'Enter the blood sugar reading first.', bad: 'That reading is not valid. Check the number and the unit.',
      isMmol: 'This number looks like mmol/L, not mg/dL. Change the unit and try again. If your meter really shows under 20 mg/dL or LO, this is an emergency: call 9999.',
      isMg: 'This number looks like mg/dL, not mmol/L. Change the unit and try again. If your meter shows HI, go to the emergency department.',
      call: 'Call an ambulance: 9999', emergency: 'Emergency warning', medium: 'Moderate warning',
      foot: 'Limits follow ADA and CDC guidance. If your doctor gave you different limits or a plan, follow that plan.',
      L2: ['Severe low blood sugar', ['If the person is unconscious, having a seizure, or cannot swallow: call 9999 now, lay them on their side, and give nothing by mouth.', 'If awake and able to swallow: take 15 g of fast sugar now, such as half a cup of juice (120 ml) or one tablespoon of sugar or honey.', 'Check again after 15 minutes. Repeat if still below 70.', 'If it has not risen after 3 rounds, or things get worse: call 9999 or go to the emergency department.', 'Do not take insulin now, do not drive, and do not stay alone.', 'Once better, eat a snack and contact your doctor the same day.']],
      L1: ['Low blood sugar', ['Take 15 g of fast sugar: half a cup of juice (120 ml) or one tablespoon of sugar or honey.', 'Check again after 15 minutes. Repeat if still below 70.', 'Once it is 70 or above, eat a snack.', 'Do not take insulin or drive until it has risen.', 'If it has not risen after 3 rounds, or there is confusion or marked drowsiness: call 9999.', 'If lows keep happening, tell your doctor so the plan can be reviewed.']],
      H1: ['High blood sugar', ['Drink water, and avoid juice and sweet drinks.', 'Check ketones if you have strips. If moderate or high, go to hospital.', 'Do not take extra insulin on your own. Follow your doctor’s plan only, and do not stop basal insulin.', 'Check again every 4 to 6 hours.', 'Avoid hard exercise until sugar falls and you know there are no ketones.', 'Contact your doctor if it stays high. If vomiting or trouble breathing starts, go to the emergency department.']],
      H2: ['Very high blood sugar', ['Go to the emergency department or call 9999 now if there is vomiting, fast or difficult breathing, belly pain, fruity breath, confusion, marked drowsiness, or ketones.', 'Without these symptoms: wash your hands and check again now. If it is still 300 or above, go to the emergency department.', 'Drink water if you are awake and not vomiting.', 'Do not take extra insulin on your own, and do not stop basal insulin.', 'Do not drive yourself. Ask someone to go with you.', 'Take your medicines and meter with you.']],
      SEV: ['Dangerous symptoms', ['Call 9999 now, even if the sugar reading is normal.', 'If the person is unconscious or cannot swallow: lay them on their side and give nothing by mouth.', 'Do not give insulin.', 'Stay with them until the ambulance arrives, and tell the crew the reading.']],
      KET: ['Possible ketoacidosis symptoms', ['Go to the emergency department now or call 9999, even if sugar is not very high.', 'Do not stop basal insulin, and do not take extra insulin on your own.', 'Sip water if you can.', 'Do not drive yourself. Take your medicines and meter.']],
      SYM: ['Low symptoms, but the reading is not low', ['Wash your hands and check again now. The reading may be wrong, or sugar may be dropping fast.', 'If the new reading is below 70, treat it as a low: 15 g of fast sugar, then check after 15 minutes.', 'If symptoms continue, contact your doctor.']],
      ok: ['Within the usual range', 'Keep to your plan and log the reading.'], near: ['Close to the lower limit', 'Watch how you feel and check again in 15 to 30 minutes, especially before driving, exercise, or sleep.'],
      above: ['Above the usual target', 'Drink water, log the reading, and check again later. If this keeps happening, see your doctor. Do not change the dose yourself.'],
      target: { before: 'Usual target before meals: 80–130 mg/dL (4.4–7.2 mmol/L)', after: 'Usual target after meals: under 180 mg/dL (10 mmol/L)' },
      convT: 'Type in either box. The other one updates.', convF: 'Rule: mg/dL ÷ 18 = mmol/L', refs: [['Severe low', '54', '3.0'], ['Low', '70', '3.9'], ['High, check ketones', '250', '13.9'], ['Emergency high', '300', '16.7']], refH: ['State', 'mg/dL', 'mmol/L'],
      supT: 'Works out packs from doses your doctor already prescribed. It does not suggest a dose.', sup: ['Morning dose', 'Noon dose', 'Evening dose', 'Bedtime dose', 'Number of days', 'Units per pack', 'Reserve %'], supGo: 'Calculate packs', supEmpty: 'Enter at least one dose.', supOut: (d, t, p) => `Daily total <b>${d}</b> units · total with reserve <b>${t}</b> units<br>You need <strong>${p}</strong> pack(s)`
    }
  };
  const num = (s) => { // accepts Arabic-Indic digits and comma decimals
    const v = String(s == null ? '' : s).trim().replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,]/g, '.');
    return v === '' ? NaN : (/^\d+(\.\d+)?$/.test(v) ? Number(v) : NaN);
  };
  const toMg = (v, u) => u === 'mmol' ? v * K : v;

  // Pure decision function: returns {key, level}. level: emergency | medium | info
  function assess(value, unit, timing, symptoms) {
    if (symptoms === 'severe') return { key: 'SEV', level: 'emergency' };
    const mg = toMg(value, unit);
    if (!(value > 0) || mg > 1500) {
      if (symptoms === 'ketone') return { key: 'KET', level: 'emergency' };
      return { error: unit === 'mmol' && value > 83 ? 'isMg' : 'bad' };
    }
    if (unit === 'mg' && value < 20) return { error: 'isMmol' };
    if (unit === 'mmol' && value >= 40) return { error: 'isMg' };
    if (mg < LOW2) return { key: 'L2', level: 'emergency', mg };
    if (mg < LOW1) return { key: 'L1', level: 'medium', mg };
    if (symptoms === 'ketone') return { key: mg >= HIGH2 ? 'H2' : 'KET', level: 'emergency', mg };
    if (mg >= HIGH2) return { key: 'H2', level: 'emergency', mg };
    if (mg >= HIGH1) return { key: 'H1', level: 'medium', mg };
    if (symptoms === 'low') return { key: 'SYM', level: 'medium', mg };
    if (mg < 80) return { key: 'near', level: 'info', mg };
    if (mg > (timing === 'after' ? 180 : 130)) return { key: 'above', level: 'info', mg };
    return { key: 'ok', level: 'info', mg };
  }

  const TABS = ['check', 'convert', 'supply'];
  function html(lang, tab) {
    const t = X[lang === 'en' ? 'en' : 'ar'];
    tab = TABS.includes(tab) ? tab : 'check';
    const f = (id, label, ctl) => `<div class="ac-field"><label for="${id}">${label}</label>${ctl}</div>`;
    return `<div class="ac" data-lang="${lang === 'en' ? 'en' : 'ar'}">
      <div class="ac-tabs" role="tablist" aria-label="${t.tabsAria}">${TABS.map((k, i) => `<button type="button" role="tab" id="acTab-${k}" aria-controls="acPane-${k}" aria-selected="${k === tab}" tabindex="${k === tab ? 0 : -1}" data-actab="${k}">${t.tabs[i]}</button>`).join('')}</div>
      <div class="ac-pane" id="acPane-check" role="tabpanel" aria-labelledby="acTab-check" ${tab === 'check' ? '' : 'hidden'}><form novalidate>
        <p class="ac-warn">${t.warn}</p>
        <div class="ac-row">${f('acVal', t.reading, `<input id="acVal" class="ac-big" type="text" inputmode="decimal" autocomplete="off" maxlength="6" dir="ltr" placeholder="120">`)}
        <fieldset class="ac-field ac-unit"><legend>${t.unit}</legend><div class="ac-seg" dir="ltr"><label><input type="radio" name="acUnit" value="mg" checked><span>mg/dL</span></label><label><input type="radio" name="acUnit" value="mmol"><span>mmol/L</span></label></div></fieldset></div>
        ${f('acTime', t.timing, `<select id="acTime"><option value="before">${t.before}</option><option value="after">${t.after}</option></select>`)}
        ${f('acSym', t.sym, `<select id="acSym">${['none', 'low', 'severe', 'ketone'].map((v, i) => `<option value="${v}">${t.symO[i]}</option>`).join('')}</select>`)}
        <button type="submit" class="ac-btn">${t.go}</button>
        <div class="ac-out" id="acOut" role="status" aria-live="assertive" tabindex="-1" hidden></div>
        <p class="ac-foot">${t.foot}</p>
      </form></div>
      <div class="ac-pane" id="acPane-convert" role="tabpanel" aria-labelledby="acTab-convert" ${tab === 'convert' ? '' : 'hidden'}>
        <p class="ac-warn">${t.convT}</p>
        <div class="ac-conv" dir="ltr">${f('acMg', 'mg/dL', '<input id="acMg" class="ac-big" type="text" inputmode="decimal" autocomplete="off" maxlength="6" placeholder="180">')}<span aria-hidden="true">⇄</span>${f('acMmol', 'mmol/L', '<input id="acMmol" class="ac-big" type="text" inputmode="decimal" autocomplete="off" maxlength="6" placeholder="10.0">')}</div>
        <table class="ac-table"><thead><tr>${t.refH.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${t.refs.map((r) => `<tr><th scope="row">${r[0]}</th><td dir="ltr">${r[1]}</td><td dir="ltr">${r[2]}</td></tr>`).join('')}</tbody></table>
        <p class="ac-foot">${t.convF}</p>
      </div>
      <div class="ac-pane" id="acPane-supply" role="tabpanel" aria-labelledby="acTab-supply" ${tab === 'supply' ? '' : 'hidden'}><form novalidate>
        <p class="ac-warn">${t.supT}</p>
        <div class="ac-grid">${t.sup.map((l, i) => f('acS' + i, l, `<input id="acS${i}" type="text" inputmode="decimal" autocomplete="off" maxlength="5" dir="ltr" value="${['', '', '', '', '30', '300', '10'][i]}">`)).join('')}</div>
        <button type="submit" class="ac-btn">${t.supGo}</button>
        <div class="ac-out" id="acSupOut" role="status" aria-live="polite" hidden></div>
      </form></div></div>`;
  }

  function resultHTML(r, t, timing) {
    if (r.level === 'info') return `<h2>${t[r.key][0]}</h2><p>${t[r.key][1]}</p><p class="ac-target">${t.target[timing]}</p>`;
    const [title, steps] = t[r.key];
    return `<span class="ac-badge">${r.level === 'emergency' ? t.emergency : t.medium}</span><h2>${title}</h2>
      ${r.level === 'emergency' ? `<a class="ac-call" href="tel:9999">${t.call}</a>` : ''}<ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol>`;
  }

  function bind(root, onTab) {
    const $ = (s) => root.querySelector(s), t = X[$('.ac').dataset.lang];
    const tabs = [...root.querySelectorAll('[data-actab]')];
    const show = (k, focus) => { tabs.forEach((b) => { const on = b.dataset.actab === k; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); $('#acPane-' + b.dataset.actab).hidden = !on; }); onTab && onTab(k); };
    tabs.forEach((b, i) => {
      b.addEventListener('click', () => show(b.dataset.actab));
      b.addEventListener('keydown', (e) => { const rtl = getComputedStyle(b).direction === 'rtl', d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); show(tabs[(i + (rtl ? -d : d) + tabs.length) % tabs.length].dataset.actab, true); } });
    });
    const out = $('#acOut'), clear = () => { out.hidden = true; out.innerHTML = ''; }; // never leave an old result beside a new number
    $('#acPane-check').addEventListener('input', clear);
    $('#acPane-check').addEventListener('change', clear);
    $('#acPane-check').addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = $('#acVal').value, unit = $('[name=acUnit]:checked').value, timing = $('#acTime').value, sym = $('#acSym').value;
      let r;
      if (raw.trim() === '' && sym !== 'severe' && sym !== 'ketone') r = { error: 'empty' };
      else r = assess(num(raw), unit, timing, sym);
      out.className = 'ac-out ' + (r.error ? 'is-error' : 'is-' + r.level + (/^L/.test(r.key) ? ' is-low' : ''));
      out.innerHTML = r.error ? `<p>${t[r.error]}</p>` : resultHTML(r, t, timing);
      out.hidden = false;
      out.scrollIntoView({ block: 'nearest' });
    });
    const mg = $('#acMg'), mm = $('#acMmol');
    mg.addEventListener('input', () => { const v = num(mg.value); mm.value = v >= 0 ? (v / K).toFixed(1) : ''; });
    mm.addEventListener('input', () => { const v = num(mm.value); mg.value = v >= 0 ? String(Math.round(v * K)) : ''; });
    $('#acPane-supply').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = [0, 1, 2, 3, 4, 5, 6].map((i) => num($('#acS' + i).value)), o = $('#acSupOut');
      const day = v.slice(0, 4).reduce((s, x) => s + (x || 0), 0), days = v[4] || 30, pack = v[5] || 300, res = v[6] >= 0 ? v[6] : 0;
      const total = Math.ceil(day * days * (1 + res / 100) - 1e-9);
      o.className = 'ac-out ' + (day > 0 ? 'is-info' : 'is-error');
      o.innerHTML = day > 0 ? `<p>${t.supOut(day, total, Math.ceil(total / pack))}</p>` : `<p>${t.supEmpty}</p>`;
      o.hidden = false;
    });
  }
  window.AnwarCalc = { html, bind, assess };
})();
