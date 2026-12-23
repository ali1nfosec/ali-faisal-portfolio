const copy = {
  en: {
    modeWeak: 'This fictional weak-rule scenario illustrates a design flaw by treating browser-supplied values as trusted; it changes no real system.',
    modeSecure: 'This local simulation illustrates how proposed defensive rules could treat fictional values; no server-side check or real system rule runs.',
    storeWeakTitle: 'Illustrative weak-rule scenario', storeSecureTitle: 'Illustrative defensive-rule scenario',
    accepted: 'Example outcome: accepted', rejected: 'Example outcome: rejected',
    weakStore: (qty, price, subtotal, discount, total, claim, coupon) => `Fictional weak-rule example (local simulation): it accepts quantity ${qty} and the client-supplied unit price ${money(price)}. Example subtotal ${money(subtotal)}; example coupon discount ${money(discount)}; simulated total ${money(total)}. ${claim} ${coupon}`,
    secureStoreInvalidQty: 'The local illustration marks this fictional value as rejected: quantity must be a whole number greater than zero.',
    secureStoreOver: (qty, stock) => `The local illustration marks ${qty} units as rejected against fictional browser-local inventory of ${stock}.`,
    secureStore: (qty, price, subtotal, discount, total, claim, coupon) => `In this local illustration, ${qty} × ${money(price)} passes the fictional defensive rules. Example subtotal ${money(subtotal)}; example coupon discount ${money(discount)}; simulated total ${money(total)}. ${claim} ${coupon}`,
    clientClaims: 'The fictional client claims customer pricing.', serverGuest: 'In this local example, the fictional account is a guest, so the customer-only price is not used.', serverRegular: 'In this local example, the fictional account is a guest; the regular example price applies.',
    noCoupon: 'No coupon discount appears in this example.', weakCoupon: 'The fictional weak-rule example gives a SAVE10 discount without checking its conditions.', couponEligible: 'Example rule conditions pass (at least 2 units and a $40 example subtotal).', couponNotEligible: 'The fictional example treats SAVE10 as ineligible: it requires at least 2 units and a $40 example subtotal.',
    bookingAt: (step) => `Current step: ${['Not started', 'Details complete', 'Time selected', 'Confirmed'][step]}.`,
    stepNames: ['Details', 'Choose time', 'Confirm'],
    stepAccepted: (step) => `The local example accepts step ${step}; its fictional booking value is now “${['', 'Details complete', 'Time selected', 'Confirmed'][step]}”.`,
    stepBlocked: (step, current) => `The local simulation blocks step ${step}: its fictional booking value is ${current}. This example allows only the next step (${current + 1}).`,
    stepJump: (step) => `Fictional weak-rule example accepts step ${step} locally without checking earlier steps.`,
    stepRepeated: (step) => `The fictional weak-rule example locally moved its simulated state back to step ${step}.`,
    stepRewind: (step) => `Fictional weak-rule example accepts a local rewind to step ${step}; it does not enforce a one-way workflow.`,
    bookingReset: 'The fictional booking example was reset to the beginning.',
    concurrencyWeak: (n) => `Weak-rule thought experiment: if ${n} requests read one stale unit before updates, the model illustrates up to ${n} claims and coupon uses. No concurrent requests run here.`,
    concurrencyProtected: (n) => `Defensive-rule concept: a real conditional stock update could allow one claim and reject ${Math.max(0,n-1)} others. This page only illustrates that outcome with fictional values; no transaction runs here.`,
    atomicWeak: (n) => `Weak-rule thought experiment: up to ${n} hypothetical requests pass the same stale one-unit check; this illustrates how a real design could over-claim stock.`,
    atomicSecure: (n) => `Defensive-rule example (conceptual only): a real conditional atomic update could reserve the only unit and reject ${Math.max(0,n-1)} others. This page illustrates the hypothetical outcome; no database update runs here.`,
    idemWeak: (n) => `${n} deliveries treated as separate operations in the weak model; no stable retry key is enforced.`,
    idemSecure: (n) => `Idempotency concept: ${n} hypothetical deliveries share key LT-7; a real idempotency store could process one operation and return its saved result for ${Math.max(0,n-1)} retries. This page sends no requests and stores no results.`,
    timelineEmpty: 'Run the simulation to create a request timeline.',
    timelineAtomicPass: (i) => `Illustration · request ${i}: a conditional stock update could reserve one unit in a real implementation; nothing is updated here.`,
    timelineAtomicFail: (i) => `Illustration · request ${i}: a real conditional update could reject this claim if no unit remained; no request runs here.`,
    timelineAtomicRace: (i) => `Thought experiment · request ${i}: if it read stale stock = 1 before a write, a duplicate claim could be possible.`,
    timelineIdemFirst: 'Illustration · key LT-7: a real idempotency store could save one operation result and apply its side effect once; this page stores nothing.',
    timelineIdemReplay: (i) => `Illustration · retry ${i} (key LT-7): a real idempotency store could return a saved response without repeating the side effect; this page stores nothing.`,
    timelineIdemWeak: (i) => `Weak · request ${i}: no retry key; treated as another operation and coupon use.`,
    inspect: {
      store: [['Client input', (v) => `Fictional local values: quantity ${v.qty}; claimed unit price ${money(v.clientPrice)}; coupon “${v.coupon || '—'}”.`], ['Trusted-state assumption', 'The weak example assumes the submitted price, quantity, stock, customer status, and coupon eligibility are trustworthy.'], ['Flaw', 'A caller can change request data; client-calculated totals do not prove inventory, identity, or discount eligibility.'], ['Design rule for a real service', 'A real service should recompute price and total from trusted records, check stock and identity, and verify coupon conditions on its server.']],
      booking: [['Client input', (v) => `Fictional local values: requested booking step ${v.bookingTarget}; current simulated step ${v.bookingCurrent}.`], ['Trusted-state assumption', 'The weak example treats the step number sent by the browser as proof that prior steps are complete.'], ['Flaw', 'A direct or repeated request can skip, repeat, or rewind a workflow if only the interface enforces its order.'], ['Design rule for a real service', 'A real service should load the booking state from trusted storage and allow only its next valid transition.']],
      race: [['Client input', (v) => `Fictional thought experiment: ${v.requests} requests for one item; retry key ${v.mode === 'secure' ? 'LT-7' : 'not enforced'}.`], ['Trusted-state assumption', 'The example assumes each handler reads a remaining unit before other concurrent handlers finish updating it.'], ['Flaw', 'Check-then-write races can oversell; retries can repeat side effects such as coupon consumption.'], ['Design rule for a real service', 'A real service may combine a conditional atomic inventory update with a stable idempotency key; this page does not implement either control.']]
    },
    inspectLabels: ['Client Input', 'Illustrative trusted-state assumption', 'Flaw', 'Design rule to consider'],
    challengeMissing: 'Choose an answer for all three situations to receive complete feedback.',
    challengeHeader: 'Design-rule feedback',
    challenge: {
      store: {
        ui: ['Not sufficient. Hiding a field can improve usability, but it does not validate a request sent directly to the server.', 'Keep it as a usability measure only; apply the server-side validation rule as well.'],
        server: ['Best fit. The server can verify quantity, inventory, identity, authoritative price, and coupon conditions before calculating the total.', 'Suggested design rule: validate positive integer quantity and stock; derive price from trusted state; check identity and coupon eligibility; calculate the total server-side.'],
        trust: ['Unsafe. A displayed total is controlled by the client and is not evidence of the amount owed.', 'Suggested design rule instead: calculate the payable amount from trusted server-side price and eligibility records.']
      },
      booking: {
        ui: ['Not sufficient alone. A disabled button is a client-side convenience that can be bypassed.', 'Suggested design rule instead: validate the booking’s current state and allow only its next transition.'],
        server: ['Best fit. A server-side state machine can reject skipped or repeated transitions regardless of the interface.', 'Suggested design rule: load current booking state and accept only the allowed next transition.'],
        trust: ['Unsafe. A client-supplied step number does not establish that required earlier steps occurred.', 'Suggested design rule instead: derive workflow progress from trusted booking state.']
      },
      race: {
        delay: ['Not a guarantee. Timing changes do not make a shared stock check atomic.', 'Suggested design rule instead: update stock conditionally and atomically; use a stable retry key for repeated delivery.'],
        'atomic-idem': ['Best fit. Atomicity arbitrates distinct requests for one unit; idempotency prevents the same operation’s retry from applying twice.', 'Suggested design concepts: conditional atomic stock update plus a stable idempotency key for retries.'],
        'idem-only': ['Incomplete. Idempotency deduplicates the same key, but distinct keys still represent separate requests and can race for stock.', 'Suggested design rule instead: combine idempotency for retries with a conditional atomic stock update.']
      }
    },
    challengeResult: (correct, total) => `${correct} of ${total} strongest control choices. Each rationale and applicable rule is shown below.`,
    selected: 'Your choice', applied: 'Suggested design rule',
    noAnswers: 'No answers selected.',
    bookingState: ['Not started', 'Details complete', 'Time selected', 'Confirmed']
  },
  ar: {
    modeWeak: 'يوضح هذا السيناريو الخيالي خللًا في التصميم إذ يعامل قيم المتصفح كأنها موثوقة؛ ولا يغيّر أي نظام حقيقي.',
    modeSecure: 'توضح هذه المحاكاة المحلية قواعد مقترحة للدفاع عن نظام حقيقي عند تطبيقها، من خلال قيم خيالية فقط؛ ولا يجري تحقق على خادم أو تطبيق فعلي للقواعد.',
    storeWeakTitle: 'سيناريو توضيحي لقاعدة ضعيفة', storeSecureTitle: 'سيناريو توضيحي لقاعدة دفاعية',
    accepted: 'نتيجة المثال: مقبول', rejected: 'نتيجة المثال: مرفوض',
    weakStore: (qty, price, subtotal, discount, total, claim, coupon) => `مثال خيالي على قاعدة ضعيفة (محاكاة محلية): يقبل الكمية ${qty} وسعر الوحدة المرسل من العميل ${money(price)}. الإجمالي الفرعي في المثال ${money(subtotal)}؛ وخصم القسيمة ${money(discount)}؛ والإجمالي المحاكى ${money(total)}. ${claim} ${coupon}`,
    secureStoreInvalidQty: 'تُظهر المحاكاة المحلية رفض هذه القيمة الخيالية: يجب أن تكون الكمية عددًا صحيحًا أكبر من صفر.',
    secureStoreOver: (qty, stock) => `تُظهر المحاكاة المحلية رفض ${qty} وحدات مقارنة بمخزون خيالي في المتصفح مقداره ${stock}.`,
    secureStore: (qty, price, subtotal, discount, total, claim, coupon) => `في هذه المحاكاة المحلية، تجتاز ${qty} × ${money(price)} القواعد الدفاعية الخيالية. الإجمالي الفرعي في المثال ${money(subtotal)}؛ والخصم ${money(discount)}؛ والإجمالي المحاكى ${money(total)}. ${claim} ${coupon}`,
    clientClaims: 'يدّعي العميل الخيالي أهلية سعر العميل.', serverGuest: 'في هذا المثال المحلي، الحساب الخيالي زائر؛ لذلك لا يستخدم سعر العميل فقط.', serverRegular: 'في هذا المثال المحلي، الحساب الخيالي زائر؛ لذلك يستخدم السعر العادي.',
    noCoupon: 'لا يظهر خصم قسيمة في هذا المثال.', weakCoupon: 'يعرض المثال الخيالي للقاعدة الضعيفة خصم SAVE10 دون التحقق من شروطه.', couponEligible: 'تتحقق شروط القاعدة المثالّية (وحدتان على الأقل وإجمالي مثال قدره 40$).', couponNotEligible: 'تعدّ المحاكاة SAVE10 غير مستحقة؛ فهي تتطلب وحدتين على الأقل وإجماليًا خياليًا قدره 40$.',
    bookingAt: (step) => `الخطوة الحالية: ${['لم يبدأ', 'اكتملت التفاصيل', 'اختير الموعد', 'تم التأكيد'][step]}.`,
    stepNames: ['التفاصيل', 'اختيار الوقت', 'التأكيد'],
    stepAccepted: (step) => `يقبل المثال المحلي الخطوة ${step}؛ وأصبحت قيمة الحجز الخيالي «${['', 'اكتملت التفاصيل', 'اختير الموعد', 'تم التأكيد'][step]}».`,
    stepBlocked: (step, current) => `تحجب المحاكاة المحلية الخطوة ${step}: قيمة الحجز الخيالي ${current}. لا يسمح هذا المثال إلا بالخطوة التالية (${current + 1}).`,
    stepJump: (step) => `يقبل المثال الخيالي للقاعدة الضعيفة محليًا الخطوة ${step} دون فحص الخطوات السابقة.`,
    stepRepeated: (step) => `أعاد المثال الخيالي للقاعدة الضعيفة حالته المحلية إلى الخطوة ${step}.`,
    stepRewind: (step) => `يقبل المثال الخيالي للقاعدة الضعيفة محليًا الرجوع إلى الخطوة ${step}؛ ولا يفرض سيرًا أحادي الاتجاه.`,
    bookingReset: 'أعيد مثال الحجز الخيالي إلى البداية.',
    concurrencyWeak: (n) => `فكرة توضيحية لقاعدة ضعيفة: إذا قرأت ${n} طلبات خيالية وحدة قديمة قبل تحديثها، فقد يوضح النموذج حتى ${n} مطالبات واستخدامات للقسيمة. لا تعمل طلبات متزامنة هنا.`,
    concurrencyProtected: (n) => `مفهوم دفاعي: قد يسمح تحديث مخزون مشروط حقيقي بمطالبة واحدة ويرفض ${Math.max(0,n-1)} غيرها. توضح الصفحة هذه النتيجة بقيم خيالية فقط؛ ولا تعمل فيها أي معاملة.`,
    atomicWeak: (n) => `فكرة توضيحية لقاعدة ضعيفة: قد تجتاز ${n} طلبات خيالية فحصًا واحدًا لمخزون قديم؛ وهذا يوضح كيف قد يتجاوز تصميم حقيقي المخزون.` ,
    atomicSecure: (n) => `مثال على قاعدة دفاعية (توضيح مفاهيمي فقط): قد يحجز تحديث ذري مشروط حقيقي القطعة ويرفض ${Math.max(0,n-1)} طلبات. توضح الصفحة النتيجة افتراضيًا؛ ولا يجري فيها تحديث لقاعدة بيانات.`,
    idemWeak: (n) => `تُعامل الإرسالات ${n} كعمليات مستقلة في النموذج الضعيف؛ ولا يفرض مفتاح ثابت لإعادة المحاولة.`,
    idemSecure: (n) => `مفهوم منع التكرار: تشترك ${n} إرسالات خيالية في LT-7؛ وقد يعيد مخزن حقيقي النتيجة المحفوظة للمحاولات ${Math.max(0,n-1)}. لا ترسل الصفحة طلبات ولا تحفظ نتائج.`,
    timelineEmpty: 'شغّل المحاكاة لإنشاء خط زمني للطلبات.',
    timelineAtomicPass: (i) => `توضيح · الطلب ${i}: قد يحجز تحديث مشروط حقيقي قطعة واحدة في تنفيذ فعلي؛ ولا يجري أي تحديث هنا.`,
    timelineAtomicFail: (i) => `توضيح · الطلب ${i}: قد يرفض تحديث مشروط حقيقي المطالبة إذا نفد المخزون؛ ولا ينفذ الطلب هنا.`,
    timelineAtomicRace: (i) => `فكرة توضيحية · الطلب ${i}: إذا قرأ مخزونًا قديمًا = 1 قبل الكتابة، فقد تحدث مطالبة مكررة.`,
    timelineIdemFirst: 'توضيح · المفتاح LT-7: قد يحفظ مخزن حقيقي نتيجة عملية ويطبق أثرها مرة واحدة؛ ولا تحفظ الصفحة شيئًا.',
    timelineIdemReplay: (i) => `توضيح · المحاولة ${i} (LT-7): قد يعيد مخزن حقيقي الرد المحفوظ دون تكرار الأثر؛ ولا تحفظ الصفحة شيئًا.`,
    timelineIdemWeak: (i) => `ضعيف · الطلب ${i}: لا يوجد مفتاح لإعادة المحاولة؛ عومل كعملية واستخدام قسيمة جديدين.`,
    inspect: {
      store: [['مدخل العميل', (v) => `قيم محلية خيالية: الكمية ${v.qty}؛ سعر الوحدة المزعوم ${money(v.clientPrice)}؛ القسيمة «${v.coupon || '—'}».`], ['افتراض الحالة الموثوقة', 'يفترض المثال الضعيف أن السعر والكمية والمخزون وحالة العميل وأهلية القسيمة المرسلة موثوقة.'], ['موضع الخلل', 'يمكن تغيير بيانات الطلب؛ ولا يثبت الإجمالي الذي يحسبه العميل المخزون أو الهوية أو استحقاق الخصم.'], ['قاعدة تصميم لخدمة حقيقية', 'ينبغي لخدمة حقيقية إعادة حساب السعر والإجمالي من سجلات موثوقة والتحقق من المخزون والهوية وشروط القسيمة على خادمها.']],
      booking: [['مدخل العميل', (v) => `قيم محلية خيالية: الخطوة المطلوبة ${v.bookingTarget}؛ والخطوة الافتراضية الحالية ${v.bookingCurrent}.`], ['افتراض الحالة الموثوقة', 'يعامل المثال الضعيف رقم الخطوة المرسل من المتصفح كدليل على اكتمال الخطوات السابقة.'], ['موضع الخلل', 'قد يتخطى الطلب المباشر الخطوات أو يكررها أو يعيدها إذا كانت الواجهة وحدها تفرض الترتيب.'], ['قاعدة تصميم لخدمة حقيقية', 'ينبغي لخدمة حقيقية تحميل حالة الحجز من تخزين موثوق والسماح بانتقاله الصحيح التالي فقط.']],
      race: [['مدخل العميل', (v) => `فكرة خيالية: ${v.requests} طلبات على قطعة واحدة؛ مفتاح الإعادة ${v.mode === 'secure' ? 'LT-7' : 'غير مفروض'}.`], ['افتراض الحالة الموثوقة', 'يفترض المثال أن كل معالج يقرأ وجود قطعة قبل انتهاء المعالجات المتزامنة الأخرى من تحديث المخزون.'], ['موضع الخلل', 'قد يؤدي سباق الفحص ثم الكتابة إلى بيع زائد؛ وقد تكرر الإعادة آثارًا جانبية كاستهلاك القسيمة.'], ['قاعدة تصميم لخدمة حقيقية', 'قد تجمع خدمة حقيقية بين تحديث ذري مشروط للمخزون ومفتاح ثابت لمنع التكرار؛ ولا تنفذ الصفحة أيًا منهما.']]
    },
    inspectLabels: ['مدخل العميل', 'افتراض توضيحي للحالة الموثوقة', 'موضع الخلل', 'قاعدة تصميم للنظر فيها'],
    challengeMissing: 'اختر إجابة للحالات الثلاث للحصول على شرح كامل.',
    challengeHeader: 'ملاحظات على التصميم',
    challenge: {
      store: {
        ui: ['غير كافٍ. إخفاء حقل قد يحسن الاستخدام، لكنه لا يتحقق من طلب يرسل مباشرة إلى الخادم.', 'أبقِه لتسهيل الاستخدام فقط، وطبّق قاعدة التحقق على الخادم أيضًا.'],
        server: ['الاختيار الأنسب. يستطيع الخادم التحقق من الكمية والمخزون والهوية والسعر الموثوق وشروط القسيمة قبل حساب الإجمالي.', 'مقترح تصميمي: تحقّق من كمية صحيحة موجبة ومخزون كافٍ؛ واشتق السعر من الحالة الموثوقة؛ وافحص الهوية وأهلية القسيمة؛ واحسب الإجمالي على الخادم.'],
        trust: ['غير آمن. يتحكم العميل بالإجمالي المعروض، ولا يثبت المبلغ المستحق.', 'القاعدة المقترحة بدلًا منه: احسب المبلغ من سجلات السعر والاستحقاق الموثوقة على الخادم.']
      },
      booking: {
        ui: ['غير كافٍ وحده. تعطيل الزر تسهيل في الواجهة ويمكن تجاوزه.', 'القاعدة المقترحة بدلًا منه: تحقق من حالة الحجز الحالية واسمح بالانتقال التالي فقط.'],
        server: ['الاختيار الأنسب. تستطيع آلة حالات على الخادم رفض التخطي أو التكرار بصرف النظر عن الواجهة.', 'مقترح تصميمي: حمّل حالة الحجز الحالية واقبل الانتقال التالي المسموح فقط.'],
        trust: ['غير آمن. رقم الخطوة الذي يرسله العميل لا يثبت حدوث الخطوات السابقة المطلوبة.', 'القاعدة المقترحة بدلًا منه: اشتق تقدم سير العمل من حالة الحجز الموثوقة.']
      },
      race: {
        delay: ['ليس ضمانًا. تغيير التوقيت لا يجعل فحص المخزون المشترك ذريًا.', 'القاعدة المقترحة بدلًا منه: حدّث المخزون ذريًا وبشرط؛ واستخدم مفتاحًا ثابتًا لمنع تكرار الطلبات المعادة.'],
        'atomic-idem': ['الاختيار الأنسب. الذرّية تفصل بين الطلبات المختلفة على قطعة واحدة؛ ومنع التكرار يمنع تطبيق أثر المحاولة نفسها مرتين.', 'مقترحان تصميميان: تحديث ذري مشروط للمخزون ومفتاح ثابت لمنع تكرار المحاولة.'],
        'idem-only': ['غير مكتمل. يمنع مفتاح التكرار نفسه، لكن المفاتيح المختلفة طلبات مستقلة قد تتسابق على المخزون.', 'القاعدة المقترحة بدلًا منه: اجمع منع التكرار للمحاولات مع تحديث ذري مشروط للمخزون.']
      }
    },
    challengeResult: (correct, total) => `اخترت ${correct} من ${total} من أقوى الضوابط. ستجد شرح كل اختيار والقاعدة المناسبة أدناه.`,
    selected: 'اختيارك', applied: 'قاعدة تصميم مقترحة', noAnswers: 'لم تختر إجابات.',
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
  const ruleHeading = document.createElement('strong'); ruleHeading.textContent = language() === 'ar' ? 'مفاهيم التصميم المقترحة' : 'Suggested design concepts';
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
