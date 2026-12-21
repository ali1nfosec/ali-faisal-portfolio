const copy = {
  en: {
    modeWeak: 'The browser-supplied values are treated as if they were authoritative.',
    modeSecure: 'The simulation re-checks fictional trusted state and allowed transitions.',
    storeWeakTitle: 'Weak result', storeSecureTitle: 'Protected result',
    accepted: 'Accepted', rejected: 'Rejected',
    weakStore: (qty, price, subtotal, discount, total, claim, coupon) => `Accepted by the weak model: quantity ${qty}; client-supplied unit price ${money(price)}. Subtotal ${money(subtotal)}; coupon discount ${money(discount)}; simulated total ${money(total)}. ${claim} ${coupon}`,
    secureStoreInvalidQty: 'Rejected: quantity must be a whole number greater than zero.',
    secureStoreOver: (qty, stock) => `Rejected: ${qty} units requested, but fictional server inventory is ${stock}.`,
    secureStore: (qty, price, subtotal, discount, total, claim, coupon) => `Accepted after server-state checks: ${qty} × ${money(price)}. Verified subtotal ${money(subtotal)}; eligible coupon discount ${money(discount)}; server-calculated total ${money(total)}. ${claim} ${coupon}`,
    clientClaims: 'The client claims customer pricing.', serverGuest: 'Fictional server profile is a guest, so the customer-only price is not used.', serverRegular: 'Fictional server profile is a guest; the regular server price applies.',
    noCoupon: 'No coupon discount applied.', weakCoupon: 'The weak model applies SAVE10 without checking its conditions.', couponEligible: 'SAVE10 conditions passed (at least 2 units and $40 verified subtotal).', couponNotEligible: 'SAVE10 rejected: requires at least 2 units and $40 verified subtotal.',
    bookingAt: (step) => `Current step: ${['Not started', 'Details complete', 'Time selected', 'Confirmed'][step]}.`,
    stepNames: ['Details', 'Choose time', 'Confirm'],
    stepAccepted: (step) => `Step ${step} accepted. The simulated booking is now at “${['', 'Details complete', 'Time selected', 'Confirmed'][step]}”.`,
    stepBlocked: (step, current) => `Step ${step} blocked: the booking is at step ${current}. Only the next step (${current + 1}) is allowed.`,
    stepJump: (step) => `Weak model accepted step ${step} directly. Earlier steps were not checked.`,
    stepRepeated: (step) => `The weak model moved the simulated state back to step ${step}.`,
    stepRewind: (step) => `Weak model accepted a rewind to step ${step}; it does not enforce a one-way workflow.`,
    bookingReset: 'Booking reset to the beginning.',
    concurrencyWeak: (n) => `Weak check-then-update simulation: ${n} overlapping request${n === 1 ? '' : 's'} can all see one unit before any update. Potential claims: ${n}; coupon uses: ${n}.`,
    concurrencyProtected: (n) => `Protected simulation: an atomic conditional stock update permits one claim; ${Math.max(0,n-1)} other request${n === 2 ? '' : 's'} see no stock. Coupon is consumed only for the accepted claim.`,
    atomicWeak: (n) => `Non-atomic check then write: up to ${n} requests pass the same stale one-unit check; stock could be over-claimed.`,
    atomicSecure: (n) => `One conditional atomic update reserves the only unit; ${Math.max(0,n-1)} request${n === 2 ? '' : 's'} rejected. Coupon uses: 1.`,
    idemWeak: (n) => `${n} deliveries treated as separate operations in the weak model; no stable retry key is enforced.`,
    idemSecure: (n) => `${n} deliveries share key LT-7: one operation is applied; ${Math.max(0,n-1)} replay${n === 2 ? '' : 's'} return its stored result without consuming the coupon again.`,
    timelineEmpty: 'Run the simulation to create a request timeline.',
    timelineAtomicPass: (i) => `Atomic · request ${i}: conditional stock update succeeds; one unit reserved.`,
    timelineAtomicFail: (i) => `Atomic · request ${i}: conditional update finds no remaining unit; rejected.`,
    timelineAtomicRace: (i) => `Weak · request ${i}: reads stale stock = 1 before writes; possible duplicate claim.`,
    timelineIdemFirst: 'Idempotency · request 1 (key LT-7): operation stored and coupon consumed once.',
    timelineIdemReplay: (i) => `Idempotency · request ${i} (key LT-7): replay detected; return stored response; no second effect.`,
    timelineIdemWeak: (i) => `Weak · request ${i}: no retry key; treated as another operation and coupon use.`,
    inspect: {
      store: [['Client input', (v) => `Quantity ${v.qty}; claimed unit price ${money(v.clientPrice)}; coupon “${v.coupon || '—'}”.`], ['Server-state assumption', 'The weak path assumes the submitted price, quantity, stock, customer status, and coupon eligibility are trustworthy.'], ['Flaw', 'A caller can change request data; client-calculated totals do not prove inventory, identity, or discount eligibility.'], ['Patched rule', 'Recompute price and total from trusted records; require a positive integer within stock; verify identity and coupon conditions server-side.']],
      booking: [['Client input', (v) => `Requested booking step ${v.bookingTarget}; current simulated step ${v.bookingCurrent}.`], ['Server-state assumption', 'The weak path treats the step number sent by the browser as proof that prior steps are complete.'], ['Flaw', 'A direct or repeated request can skip, repeat, or rewind a workflow if only the interface enforces its order.'], ['Patched rule', 'Load the booking state on the server and allow only the next valid state transition for that booking.']],
      race: [['Client input', (v) => `${v.requests} overlapping requests for one item; retry key ${v.mode === 'secure' ? 'LT-7' : 'not enforced'}.`], ['Server-state assumption', 'Each handler reads a remaining unit before other concurrent handlers finish updating it.'], ['Flaw', 'Check-then-write races can oversell; retries can repeat side effects such as coupon consumption.'], ['Patched rule', 'Use a conditional atomic inventory update and a stable idempotency key; treat them as complementary controls.']]
    },
    inspectLabels: ['Client Input', 'Server State Assumption', 'Flaw', 'Patched Rule'],
    challengeMissing: 'Choose an answer for all three situations to receive complete feedback.',
    challengeHeader: 'Defensive feedback',
    challenge: {
      store: {
        ui: ['Not sufficient. Hiding a field can improve usability, but it does not validate a request sent directly to the server.', 'Keep it as a usability measure only; apply the server-side validation rule as well.'],
        server: ['Best fit. The server can verify quantity, inventory, identity, authoritative price, and coupon conditions before calculating the total.', 'Rule applied: validate positive integer quantity and stock; derive price from trusted state; check identity and coupon eligibility; calculate the total server-side.'],
        trust: ['Unsafe. A displayed total is controlled by the client and is not evidence of the amount owed.', 'Rule applied instead: calculate the payable amount from trusted server-side price and eligibility records.']
      },
      booking: {
        ui: ['Not sufficient alone. A disabled button is a client-side convenience that can be bypassed.', 'Rule applied instead: validate the booking’s current state and allow only its next transition.'],
        server: ['Best fit. A server-side state machine can reject skipped or repeated transitions regardless of the interface.', 'Rule applied: load current booking state and accept only the allowed next transition.'],
        trust: ['Unsafe. A client-supplied step number does not establish that required earlier steps occurred.', 'Rule applied instead: derive workflow progress from trusted booking state.']
      },
      race: {
        delay: ['Not a guarantee. Timing changes do not make a shared stock check atomic.', 'Rule applied instead: update stock conditionally and atomically; use a stable retry key for repeated delivery.'],
        'atomic-idem': ['Best fit. Atomicity arbitrates distinct requests for one unit; idempotency prevents the same operation’s retry from applying twice.', 'Rules applied: conditional atomic stock update plus a stable idempotency key for retries.'],
        'idem-only': ['Incomplete. Idempotency deduplicates the same key, but distinct keys still represent separate requests and can race for stock.', 'Rule applied instead: combine idempotency for retries with a conditional atomic stock update.']
      }
    },
    challengeResult: (correct, total) => `${correct} of ${total} strongest control choices. Each rationale and applicable rule is shown below.`,
    selected: 'Your choice', applied: 'Rule applied',
    noAnswers: 'No answers selected.',
    bookingState: ['Not started', 'Details complete', 'Time selected', 'Confirmed']
  },
  ar: {
    modeWeak: 'يتعامل النموذج مع القيم المرسلة من المتصفح كما لو كانت مرجعًا موثوقًا.',
    modeSecure: 'يعيد النموذج التحقق من حالة موثوقة افتراضية والانتقالات المسموحة.',
    storeWeakTitle: 'نتيجة ضعيفة', storeSecureTitle: 'نتيجة مؤمّنة',
    accepted: 'مقبول', rejected: 'مرفوض',
    weakStore: (qty, price, subtotal, discount, total, claim, coupon) => `قبله النموذج الضعيف: الكمية ${qty}؛ وسعر الوحدة المرسل من العميل ${money(price)}. الإجمالي الفرعي ${money(subtotal)}؛ خصم القسيمة ${money(discount)}؛ الإجمالي الافتراضي ${money(total)}. ${claim} ${coupon}`,
    secureStoreInvalidQty: 'مرفوض: يجب أن تكون الكمية عددًا صحيحًا أكبر من صفر.',
    secureStoreOver: (qty, stock) => `مرفوض: طُلبت ${qty} وحدات، بينما المخزون الافتراضي الموثوق ${stock}.`,
    secureStore: (qty, price, subtotal, discount, total, claim, coupon) => `قُبل بعد التحقق من حالة الخادم: ${qty} × ${money(price)}. الإجمالي الفرعي الموثوق ${money(subtotal)}؛ خصم القسيمة المستحق ${money(discount)}؛ الإجمالي الذي حسبه الخادم ${money(total)}. ${claim} ${coupon}`,
    clientClaims: 'يدّعي العميل أهلية سعر العميل.', serverGuest: 'ملف الخادم الافتراضي زائر، لذا لا يطبق سعر العميل فقط.', serverRegular: 'ملف الخادم الافتراضي زائر؛ لذا يطبق سعر الخادم العادي.',
    noCoupon: 'لم يطبق أي خصم للقسيمة.', weakCoupon: 'يطبق النموذج الضعيف SAVE10 دون التحقق من شروطها.', couponEligible: 'تحققت شروط SAVE10 (وحدتان على الأقل وإجمالي فرعي موثوق 40$).', couponNotEligible: 'رُفضت SAVE10: تتطلب وحدتين على الأقل وإجماليًا فرعيًا موثوقًا 40$.',
    bookingAt: (step) => `الخطوة الحالية: ${['لم يبدأ', 'اكتملت التفاصيل', 'اختير الموعد', 'تم التأكيد'][step]}.`,
    stepNames: ['التفاصيل', 'اختيار الوقت', 'التأكيد'],
    stepAccepted: (step) => `قُبلت الخطوة ${step}. حالة الحجز الافتراضي الآن «${['', 'اكتملت التفاصيل', 'اختير الموعد', 'تم التأكيد'][step]}».`,
    stepBlocked: (step, current) => `رُفضت الخطوة ${step}: الحجز عند الخطوة ${current}. المسموح هو الخطوة التالية فقط (${current + 1}).`,
    stepJump: (step) => `قبل النموذج الضعيف الخطوة ${step} مباشرةً دون فحص الخطوات السابقة.`,
    stepRepeated: (step) => `أعاد النموذج الضعيف الحالة الافتراضية إلى الخطوة ${step}.`,
    stepRewind: (step) => `قبل النموذج الضعيف الرجوع إلى الخطوة ${step}؛ فهو لا يفرض سيرًا أحادي الاتجاه.`,
    bookingReset: 'أعيد الحجز إلى البداية.',
    concurrencyWeak: (n) => `محاكاة الفحص ثم التحديث الضعيفة: قد ترى الطلبات المتزامنة وعددها ${n} الوحدة المتبقية قبل تحديث أي منها. المطالبات المحتملة: ${n}؛ استخدامات القسيمة: ${n}.`,
    concurrencyProtected: (n) => `المحاكاة المؤمّنة: يسمح تحديث ذري مشروط بمطالبة واحدة؛ وترى ${Math.max(0,n-1)} طلبات أخرى نفاد المخزون. لا تستهلك القسيمة إلا للطلب المقبول.`,
    atomicWeak: (n) => `فحص ثم كتابة غير ذرّيين: قد تجتاز الطلبات ${n} الفحص نفسه لمخزون قديم مقداره قطعة واحدة؛ ويمكن تجاوز المخزون.` ,
    atomicSecure: (n) => `يحجز تحديث ذري مشروط القطعة الوحيدة؛ وتُرفض ${Math.max(0,n-1)} طلبات. استخدامات القسيمة: 1.`,
    idemWeak: (n) => `تُعامل الإرسالات ${n} كعمليات مستقلة في النموذج الضعيف؛ ولا يفرض مفتاح ثابت لإعادة المحاولة.`,
    idemSecure: (n) => `تشترك الإرسالات ${n} في المفتاح LT-7: تطبق عملية واحدة؛ وتعيد ${Math.max(0,n-1)} إعادات النتيجة المخزنة دون استهلاك القسيمة مرة أخرى.`,
    timelineEmpty: 'شغّل المحاكاة لإنشاء خط زمني للطلبات.',
    timelineAtomicPass: (i) => `ذرّي · الطلب ${i}: نجح تحديث المخزون المشروط؛ حُجزت قطعة واحدة.`,
    timelineAtomicFail: (i) => `ذرّي · الطلب ${i}: لم يجد التحديث المشروط مخزونًا متبقيًا؛ رُفض.`,
    timelineAtomicRace: (i) => `ضعيف · الطلب ${i}: قرأ مخزونًا قديمًا = 1 قبل الكتابة؛ مطالبة مكررة محتملة.`,
    timelineIdemFirst: 'منع التكرار · الطلب 1 (المفتاح LT-7): خُزنت العملية واستهلكت القسيمة مرة واحدة.',
    timelineIdemReplay: (i) => `منع التكرار · الطلب ${i} (المفتاح LT-7): اكتُشفت الإعادة؛ أُعيد الرد المخزن دون أثر ثانٍ.`,
    timelineIdemWeak: (i) => `ضعيف · الطلب ${i}: لا يوجد مفتاح لإعادة المحاولة؛ عومل كعملية واستخدام قسيمة جديدين.`,
    inspect: {
      store: [['مدخل العميل', (v) => `الكمية ${v.qty}؛ سعر الوحدة المزعوم ${money(v.clientPrice)}؛ القسيمة «${v.coupon || '—'}».`], ['افتراض حالة الخادم', 'يفترض المسار الضعيف أن السعر والكمية والمخزون وحالة العميل وأهلية القسيمة المرسلة موثوقة.'], ['موضع الخلل', 'يمكن تغيير بيانات الطلب؛ ولا يثبت الإجمالي الذي يحسبه العميل المخزون أو الهوية أو استحقاق الخصم.'], ['القاعدة المعالجة', 'أعد حساب السعر والإجمالي من سجلات موثوقة؛ واشترط عددًا صحيحًا موجبًا ضمن المخزون؛ وتحقق من الهوية وشروط القسيمة على الخادم.']],
      booking: [['مدخل العميل', (v) => `الخطوة المطلوبة ${v.bookingTarget}؛ والخطوة الافتراضية الحالية ${v.bookingCurrent}.`], ['افتراض حالة الخادم', 'يعامل المسار الضعيف رقم الخطوة المرسل من المتصفح كدليل على اكتمال الخطوات السابقة.'], ['موضع الخلل', 'قد يتخطى الطلب المباشر الخطوات أو يكررها أو يعيدها إذا كانت الواجهة وحدها تفرض الترتيب.'], ['القاعدة المعالجة', 'حمّل حالة الحجز على الخادم ولا تسمح إلا بالانتقال الصحيح التالي لذلك الحجز.']],
      race: [['مدخل العميل', (v) => `${v.requests} طلبات متزامنة لقطعة واحدة؛ مفتاح الإعادة ${v.mode === 'secure' ? 'LT-7' : 'غير مفروض'}.`], ['افتراض حالة الخادم', 'يقرأ كل معالج وجود قطعة قبل انتهاء المعالجات المتزامنة الأخرى من تحديث المخزون.'], ['موضع الخلل', 'قد يؤدي سباق الفحص ثم الكتابة إلى بيع زائد؛ وقد تكرر الإعادة آثارًا جانبية كاستهلاك القسيمة.'], ['القاعدة المعالجة', 'استخدم تحديثًا ذريًا مشروطًا للمخزون ومفتاحًا ثابتًا لمنع التكرار؛ فهما قاعدتان متكاملتان.']]
    },
    inspectLabels: ['مدخل العميل', 'افتراض حالة الخادم', 'موضع الخلل', 'القاعدة المعالجة'],
    challengeMissing: 'اختر إجابة للحالات الثلاث للحصول على شرح كامل.',
    challengeHeader: 'ملاحظات دفاعية',
    challenge: {
      store: {
        ui: ['غير كافٍ. إخفاء حقل قد يحسن الاستخدام، لكنه لا يتحقق من طلب يرسل مباشرة إلى الخادم.', 'أبقِه لتسهيل الاستخدام فقط، وطبّق قاعدة التحقق على الخادم أيضًا.'],
        server: ['الاختيار الأنسب. يستطيع الخادم التحقق من الكمية والمخزون والهوية والسعر الموثوق وشروط القسيمة قبل حساب الإجمالي.', 'القاعدة المطبقة: تحقق من كمية صحيحة موجبة ومخزون كافٍ؛ اشتق السعر من الحالة الموثوقة؛ وافحص الهوية وأهلية القسيمة؛ واحسب الإجمالي على الخادم.'],
        trust: ['غير آمن. يتحكم العميل بالإجمالي المعروض، ولا يثبت المبلغ المستحق.', 'القاعدة المطبقة بدلًا منه: احسب المبلغ من سجلات السعر والاستحقاق الموثوقة على الخادم.']
      },
      booking: {
        ui: ['غير كافٍ وحده. تعطيل الزر تسهيل في الواجهة ويمكن تجاوزه.', 'القاعدة المطبقة بدلًا منه: تحقق من حالة الحجز الحالية واسمح بالانتقال التالي فقط.'],
        server: ['الاختيار الأنسب. تستطيع آلة حالات على الخادم رفض التخطي أو التكرار بصرف النظر عن الواجهة.', 'القاعدة المطبقة: حمّل حالة الحجز الحالية واقبل الانتقال التالي المسموح فقط.'],
        trust: ['غير آمن. رقم الخطوة الذي يرسله العميل لا يثبت حدوث الخطوات السابقة المطلوبة.', 'القاعدة المطبقة بدلًا منه: اشتق تقدم سير العمل من حالة الحجز الموثوقة.']
      },
      race: {
        delay: ['ليس ضمانًا. تغيير التوقيت لا يجعل فحص المخزون المشترك ذريًا.', 'القاعدة المطبقة بدلًا منه: حدّث المخزون ذريًا وبشرط؛ واستخدم مفتاح إعادة ثابتًا للطلبات المعادة.'],
        'atomic-idem': ['الاختيار الأنسب. الذرّية تفصل بين الطلبات المختلفة على قطعة واحدة؛ ومنع التكرار يمنع تطبيق أثر المحاولة نفسها مرتين.', 'القواعد المطبقة: تحديث ذري مشروط للمخزون بالإضافة إلى مفتاح ثابت لمنع تكرار المحاولة.'],
        'idem-only': ['غير مكتمل. يمنع مفتاح التكرار نفسه، لكن المفاتيح المختلفة طلبات مستقلة قد تتسابق على المخزون.', 'القاعدة المطبقة بدلًا منه: اجمع منع التكرار للمحاولات مع تحديث ذري مشروط للمخزون.']
      }
    },
    challengeResult: (correct, total) => `اخترت ${correct} من ${total} من أقوى الضوابط. ستجد شرح كل اختيار والقاعدة المناسبة أدناه.`,
    selected: 'اختيارك', applied: 'القاعدة المطبقة', noAnswers: 'لم تختر إجابات.',
    bookingState: ['لم يبدأ', 'اكتملت التفاصيل', 'اختير الموعد', 'تم التأكيد']
  }
};

function money(value) {
  const numeric = Number(value);
  const safe = Number.isFinite(numeric) ? numeric : 0;
  return `${safe < 0 ? '-' : ''}$${Math.abs(safe).toFixed(2)}`;
}

export function calculateStore({ quantity, claimCustomerPrice, couponCode, mode = 'weak', stock = 5, standardPrice = 25, customerPrice = 8, customerEligible = false }) {
  const qty = Number(quantity);
  const clientPrice = claimCustomerPrice ? customerPrice : standardPrice;
  const code = String(couponCode ?? '').trim().toUpperCase();
  if (mode === 'weak') {
    const subtotal = qty * clientPrice;
    const discount = code === 'SAVE10' ? subtotal * 0.1 : 0;
    return { accepted: true, quantity: qty, unitPrice: clientPrice, subtotal, discount, total: subtotal - discount, customerEligible: Boolean(claimCustomerPrice), couponEligible: code === 'SAVE10', reason: 'client-trusted' };
  }
  if (!Number.isInteger(qty) || qty <= 0) return { accepted: false, reason: 'invalid-quantity', quantity: qty };
  if (qty > stock) return { accepted: false, reason: 'over-stock', quantity: qty, stock };
  const unitPrice = claimCustomerPrice && customerEligible ? customerPrice : standardPrice;
  const subtotal = qty * unitPrice;
  const couponEligible = code === 'SAVE10' && qty >= 2 && subtotal >= 40;
  const discount = couponEligible ? subtotal * 0.1 : 0;
  return { accepted: true, quantity: qty, unitPrice, subtotal, discount, total: subtotal - discount, customerEligible: Boolean(customerEligible), couponEligible, reason: 'server-checked' };
}

export function transitionBooking(current, target, mode = 'weak') {
  const from = Math.max(0, Math.min(3, Number(current) || 0));
  const to = Math.max(1, Math.min(3, Number(target) || 1));
  if (mode === 'weak') return { accepted: true, current: to, previous: from, target: to, reason: to === from ? 'repeated' : (to > from + 1 ? 'skipped' : (to < from ? 'rewind' : 'accepted')) };
  if (to !== from + 1) return { accepted: false, current: from, previous: from, target: to, reason: 'invalid-transition' };
  return { accepted: true, current: to, previous: from, target: to, reason: 'accepted' };
}

export function simulateRequests(count, mode = 'weak') {
  const n = Math.max(1, Math.min(3, Math.trunc(Number(count) || 1)));
  const acceptedAtomic = mode === 'weak' ? n : Math.min(n, 1);
  const acceptedIdempotent = mode === 'weak' ? n : 1;
  return { count: n, mode, acceptedAtomic, rejectedAtomic: n - acceptedAtomic, couponUsesAtomic: acceptedAtomic, acceptedIdempotent, replayedIdempotent: n - acceptedIdempotent, couponUsesIdempotent: acceptedIdempotent };
}

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
let bookingStep = 0;
let lastRequestCount = 2;
let lastBookingTarget = 3;

function language() { return window.siteLang === 'ar' ? 'ar' : 'en'; }
function t() { return copy[language()]; }
function currentMode() { return $('input[name="mode"]:checked')?.value || 'weak'; }
function readStore() {
  return calculateStore({ quantity: $('#store-quantity').value, claimCustomerPrice: $('#customer-price').checked, couponCode: $('#coupon-code').value, mode: currentMode() });
}
function safeText(node, value) { if (node) node.textContent = value; }
function renderStore() {
  const c = t();
  const result = readStore();
  const box = $('#store-result');
  box.classList.toggle('is-rejected', !result.accepted);
  box.classList.toggle('is-accepted', result.accepted);
  let message;
  if (!result.accepted) message = result.reason === 'invalid-quantity' ? c.secureStoreInvalidQty : c.secureStoreOver(result.quantity, result.stock);
  else if (currentMode() === 'weak') {
    const claim = result.customerEligible ? c.clientClaims : '';
    const coupon = result.couponEligible ? c.weakCoupon : c.noCoupon;
    message = c.weakStore(result.quantity, result.unitPrice, result.subtotal, result.discount, result.total, claim, coupon);
  } else {
    const claim = $('#customer-price').checked ? c.serverGuest : c.serverRegular;
    const coupon = $('#coupon-code').value.trim().toUpperCase() === 'SAVE10' ? (result.couponEligible ? c.couponEligible : c.couponNotEligible) : c.noCoupon;
    message = c.secureStore(result.quantity, result.unitPrice, result.subtotal, result.discount, result.total, claim, coupon);
  }
  box.innerHTML = `<strong>${result.accepted ? c.accepted : c.rejected}</strong><p>${escapeHtml(message)}</p>`;
  updateInspect();
}
function renderMode() {
  safeText($('#mode-caption'), currentMode() === 'weak' ? t().modeWeak : t().modeSecure);
  renderStore();
  renderBookingLabel();
  if ($('#concurrency-summary').dataset.ran === 'true') renderConcurrency(lastRequestCount);
}
function renderBookingLabel() {
  const c = t();
  safeText($('#booking-state'), c.bookingAt(bookingStep));
  $('#booking-steps').querySelectorAll('[data-step]').forEach((button) => {
    const step = Number(button.dataset.step);
    button.classList.toggle('is-complete', step <= bookingStep);
    button.setAttribute('aria-current', step === bookingStep + 1 ? 'step' : 'false');
  });
}
function attemptBooking(target) {
  const wasAt = bookingStep;
  const result = transitionBooking(bookingStep, target, currentMode());
  if (result.accepted) bookingStep = result.current;
  lastBookingTarget = target;
  renderBookingLabel();
  const c = t();
  let message;
  if (!result.accepted) message = c.stepBlocked(target, wasAt);
  else if (currentMode() === 'weak' && result.reason === 'skipped') message = c.stepJump(target);
  else if (currentMode() === 'weak' && result.reason === 'repeated') message = c.stepRepeated(target);
  else if (currentMode() === 'weak' && result.reason === 'rewind') message = c.stepRewind(target);
  else message = c.stepAccepted(target);
  const box = $('#booking-result');
  box.className = `lt-result ${result.accepted ? 'is-accepted' : 'is-rejected'}`;
  box.textContent = message;
  updateInspect();
}
function renderConcurrency(count) {
  const c = t();
  const result = simulateRequests(count, currentMode());
  const summary = $('#concurrency-summary');
  summary.dataset.ran = 'true';
  summary.className = `lt-result ${currentMode() === 'weak' ? 'is-rejected' : 'is-accepted'}`;
  summary.textContent = currentMode() === 'weak' ? c.concurrencyWeak(result.count) : c.concurrencyProtected(result.count);
  $('#atomic-result').textContent = currentMode() === 'weak' ? c.atomicWeak(result.count) : c.atomicSecure(result.count);
  $('#idempotency-result').textContent = currentMode() === 'weak' ? c.idemWeak(result.count) : c.idemSecure(result.count);
  const timeline = $('#request-timeline');
  timeline.replaceChildren();
  for (let i = 1; i <= result.count; i += 1) {
    const atomic = document.createElement('li');
    atomic.textContent = currentMode() === 'weak' ? c.timelineAtomicRace(i) : (i === 1 ? c.timelineAtomicPass(i) : c.timelineAtomicFail(i));
    timeline.append(atomic);
    const idem = document.createElement('li');
    idem.textContent = currentMode() === 'weak' ? c.timelineIdemWeak(i) : (i === 1 ? c.timelineIdemFirst : c.timelineIdemReplay(i));
    timeline.append(idem);
  }
  updateInspect();
}
function inspectValues() {
  const store = readStore();
  return { qty: $('#store-quantity').value, clientPrice: $('#customer-price').checked ? 8 : 25, coupon: $('#coupon-code').value.trim().toUpperCase(), requests: lastRequestCount, bookingTarget: lastBookingTarget, bookingCurrent: bookingStep, mode: currentMode(), storeResult: store };
}
function updateInspect() {
  const id = $('#inspect-scenario')?.value || 'store';
  const c = t();
  const steps = c.inspect[id];
  const values = inspectValues();
  const list = $('#inspect-flow');
  if (!list) return;
  list.replaceChildren();
  steps.forEach(([label, detail], index) => {
    const li = document.createElement('li');
    li.className = `lt-inspect-step lt-inspect-${index + 1}`;
    const title = document.createElement('strong'); title.textContent = c.inspectLabels[index];
    const body = document.createElement('p'); body.textContent = typeof detail === 'function' ? detail(values) : detail;
    li.append(title, body); list.append(li);
  });
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function choice(name) { return $(`input[name="${name}"]:checked`)?.value || ''; }
function checkChallenge() {
  const c = t();
  const answers = [choice('defense-store'), choice('defense-booking'), choice('defense-race')];
  const output = $('#challenge-feedback');
  const rules = $('#applied-rules');
  rules.hidden = true;
  if (answers.some((answer) => !answer)) { output.textContent = c.challengeMissing; return; }
  const keys = ['store', 'booking', 'race'];
  const correctKeys = ['server', 'server', 'atomic-idem'];
  const feedback = document.createElement('div');
  feedback.innerHTML = `<strong class="lt-feedback-heading">${escapeHtml(c.challengeHeader)} · ${escapeHtml(c.challengeResult(answers.filter((answer, i) => answer === correctKeys[i]).length, 3))}</strong>`;
  const applied = [];
  keys.forEach((key, index) => {
    const [reason, rule] = c.challenge[key][answers[index]];
    const article = document.createElement('article');
    const heading = document.createElement('h3'); heading.textContent = `${String(index + 1).padStart(2, '0')} · ${c.selected}: ${answerLabel(key, answers[index])}`;
    const explanation = document.createElement('p'); explanation.textContent = reason;
    const patch = document.createElement('p'); patch.className = 'lt-feedback-rule'; patch.innerHTML = `<strong>${escapeHtml(c.applied)}:</strong> ${escapeHtml(rule)}`;
    article.append(heading, explanation, patch); feedback.append(article);
    applied.push(rule);
  });
  output.replaceChildren(feedback);
  const ruleHeading = document.createElement('strong'); ruleHeading.textContent = language() === 'ar' ? 'القواعد التي جرى اختيارها' : 'Selected rules';
  const list = document.createElement('ul');
  applied.forEach((rule) => { const li = document.createElement('li'); li.textContent = rule; list.append(li); });
  rules.replaceChildren(ruleHeading, list); rules.hidden = false;
}
function answerLabel(key, value) {
  const labels = language() === 'ar' ? {
    store: { ui: 'إخفاء الحقول', server: 'التحقق على الخادم', trust: 'قبول إجمالي العميل' },
    booking: { ui: 'تعطيل الزر', server: 'التحقق من انتقال الحالة', trust: 'الوثوق برقم الخطوة' },
    race: { delay: 'إضافة تأخير', 'atomic-idem': 'ذرّية ومنع التكرار', 'idem-only': 'منع التكرار وحده' }
  } : {
    store: { ui: 'Hide fields', server: 'Validate on server', trust: 'Trust client total' },
    booking: { ui: 'Disable button', server: 'Validate state transition', trust: 'Trust step number' },
    race: { delay: 'Add a delay', 'atomic-idem': 'Atomicity and idempotency', 'idem-only': 'Idempotency alone' }
  };
  return labels[key][value];
}
function clearChallenge() {
  $$('input[name^="defense-"]').forEach((input) => { input.checked = false; });
  $('#challenge-feedback').replaceChildren();
  $('#applied-rules').replaceChildren();
  $('#applied-rules').hidden = true;
}

function init() {
  $('#store-quantity').addEventListener('input', renderStore);
  $('#customer-price').addEventListener('change', renderStore);
  $('#coupon-code').addEventListener('input', renderStore);
  $$('input[name="mode"]').forEach((input) => input.addEventListener('change', renderMode));
  $('#booking-steps').addEventListener('click', (event) => {
    const button = event.target.closest('[data-step]');
    if (button) attemptBooking(Number(button.dataset.step));
  });
  $('#booking-reset').addEventListener('click', () => {
    bookingStep = 0; lastBookingTarget = 1; renderBookingLabel();
    const result = $('#booking-result'); result.className = 'lt-result'; result.textContent = t().bookingReset; updateInspect();
  });
  $('#booking-skip').addEventListener('click', () => attemptBooking(3));
  $('#run-requests').addEventListener('click', () => {
    lastRequestCount = Number($('#request-count').value);
    renderConcurrency(lastRequestCount);
  });
  $('#inspect-scenario').addEventListener('change', updateInspect);
  $('#check-challenge').addEventListener('click', checkChallenge);
  $('#reset-challenge').addEventListener('click', clearChallenge);
  window.addEventListener('languagechange', () => {
    renderMode(); renderBookingLabel(); updateInspect();
    if ($('#challenge-feedback').childElementCount) checkChallenge();
  });
  renderMode(); renderBookingLabel();
  $('#request-timeline').innerHTML = `<li>${escapeHtml(t().timelineEmpty)}</li>`;
  updateInspect();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
}
