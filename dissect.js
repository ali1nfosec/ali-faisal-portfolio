(() => {
  'use strict';

  const UI = {
    en: {
      kicker:'PATH LAB / LOCAL ANALYSIS', title:'Dissect | تشريح', lead:'A careful first look at a message or URL—without opening it, following redirects, or sending anything anywhere.', localNote:'Runs in this page only. Your input stays in your browser; no network lookups are made.', step1:'01 / INPUT', inputHeading:'Paste a message or one or more links', privateTag:'LOCAL ONLY', messageLabel:'Message or URL(s)', inputPlaceholder:'https://account.example.test/sign-in?next=%2Fhome\nOr paste the message text here…', extractHint:'Links matching limited text patterns are extracted locally; at most 10 are reviewed and none are clickable here.', analyzeMessage:'Also check message wording (English/Arabic)', analyzeButton:'Review locally', clearButton:'Clear', exampleButton:'Load reserved example', step2:'02 / OBSERVATIONS', resultsHeading:'What this limited review noticed', gradeCaveat:'The displayed score uses simple advisory thresholds; it is uncalibrated, not a probability or safety verdict. Few signals do not prove safety; concerns do not prove malicious intent.', reportSummary:'Private-by-default reports', reportExplain:'Reports hide the full input, hostname, path, query-key names and values, and fragment by default. Use the explicit option below only if you intend to include the original text and URLs.', includeFull:'I explicitly want full input included in copied reports', fullWarning:'Full text may contain passwords, tokens, personal details or private links. Review before sharing.', copyText:'Copy text report', copyJson:'Copy JSON report', reverseKicker:'LEARN / REVERSE TRAP', reverseTitle:'A clean-looking URL can still be a trap', reverseBody:'A familiar brand word placed inside someone else’s hostname can mislead. For example, ', reverseLimit:'Reverse-trap lesson: neither polished wording nor a reassuring first impression establishes ownership or destination. This example never connects to a host.', appKicker:'APP CHECK / PERMISSION FIT', appTitle:'Do permissions fit the app’s stated job?', appIntro:'A small word-matching prompt, not an app scanner. Enter the stated purpose and permission names; no app package, code, or behavior is inspected.', purposeLabel:'Stated app purpose', purposePlaceholder:'e.g. offline photo editor', permissionsLabel:'Requested permissions', permissionsPlaceholder:'e.g. camera, microphone, location', appReview:'Check relevance', appDefault:'Add details to get a cautious relevance prompt.', appLimit:'This compares only the words you provide. It cannot inspect an app package or behavior, or determine whether an app is malware; word matches are not proof.', limitsTitle:'What this page can—and cannot—say', limitsBody:'It never opens URLs or follows redirects. It parses URL structure with the browser URL API and a bundled local Public Suffix List snapshot to identify registrable-domain context; the snapshot may become outdated. Similarity hints are not proof of impersonation, ownership, safety or harm. There is no DNS, reputation, certificate, destination, content, attachment or malware check.', footer:'Ali Faisal · Path Lab · Educational use; verify important claims independently.',
      grade0:'Few signals found in this limited review', grade1:'Some details deserve a closer look', grade2:'Several caution signals found', grade3:'Elevated concern from multiple signals', noUrl:'No recognizable URL was found. The message was not checked unless wording analysis was selected.', urlCount:'URL(s) reviewed locally:', oneUrl:'URL structure reviewed locally', malformed:'This text did not parse as a valid HTTP(S) URL.', host:'Hostname', scheme:'Scheme', port:'Non-default port present', username:'URL contains user information before the hostname.', ip:'The destination is an IP address rather than an ordinary hostname.', shortener:'This hostname matches a commonly used URL-shortening service; the final destination is unknown.', punycode:'Internationalized/punycode hostname detected. This alone does not indicate deception.', lookalike:'A familiar brand-like label appears outside its matching brand hostname. This is a resemblance clue only—not proof of impersonation.', encoded:'Percent-encoded characters appear in the URL. Encoding is common; inspect context.', encodedControl:'Encoded control characters appear in the URL; review carefully.', badEncoding:'Malformed percent-encoding appears in the URL.', redirect:'Redirect-style query key(s) found:', sensitive:'Sensitive-looking query key(s) found; their values are hidden:', labels:'Hostname labels (not a registrable-domain calculation)', userinfoNote:'User information is removed from the display.', pathHidden:'The path and fragment are shown as text; query values stay hidden by default.', noIndicators:'No listed structural signal was found. This cannot establish safety or ownership.', messageCheck:'Message wording cues', noMessageCues:'No listed wording cue was found. This is not a language, context or intent assessment.', urgency:'Urgency or pressure language', credential:'Request for credentials or sign-in', payment:'Payment or financial-action wording', prize:'Prize or unexpected-reward wording', verify:'An instruction to verify, restore or unlock an account', attachment:'An attachment or download prompt', messageCaveat:'These are broad phrase matches. Context, negation, quoted text, dialect and translation can produce misses or false alarms.', reportTitle:'Dissect | Path Lab — local review', reportDisclaimer:'Uncalibrated heuristic observations only; not a probability, safety verdict, or malware finding.', copied:'Report copied. Check the destination before sharing.', copyFailed:'Clipboard access is unavailable; select and copy manually.', appNoInfo:'Add an app purpose and at least one permission name.', appNeutral:'No obvious mismatch was found by this small word check. That does not verify the app.', appMismatch:'Some permission names may not obviously match the stated purpose. Ask why they are needed; this is not proof of wrongdoing.', appUnknown:'One or more permission names were not recognized by this small local check. Review the app’s explanation and platform settings.', permissionCamera:'camera', permissionMic:'microphone', permissionLocation:'location', permissionContacts:'contacts', permissionSms:'SMS', permissionAccessibility:'accessibility service', permissionFiles:'file/media access', purposeFit:'A listed permission has an apparent purpose-word match.', exampleText:'Your account will be locked today. Verify your password now: https://signin.example.test/session?next=%2Fhome&token=sample-secret', appResultPrefix:'Permission relevance prompt:'
    },
    ar: {
      kicker:'مختبر المسارات / تحليل محلي', title:'تشريح | Dissect', lead:'نظرة أولية متأنية على رسالة أو رابط، دون فتحه أو اتباع التحويلات أو إرسال أي شيء.', localNote:'يعمل داخل هذه الصفحة فقط. يبقى الإدخال في متصفحك ولا نجري استعلامات شبكية.', step1:'01 / الإدخال', inputHeading:'ألصق رسالة أو رابطًا أو عدة روابط', privateTag:'محلي فقط', messageLabel:'الرسالة أو الروابط', inputPlaceholder:'https://account.example.test/sign-in?next=%2Fhome\nأو ألصق نص الرسالة هنا…', extractHint:'تُستخرج محليًا الروابط المطابقة لأنماط نصية محدودة؛ وتُراجع 10 روابط كحد أقصى ولا يمكن النقر عليها هنا.', analyzeMessage:'حلّل صياغة الرسالة أيضًا (عربي/إنجليزي)', analyzeButton:'حلّل محليًا', clearButton:'مسح', exampleButton:'تحميل عينة محجوزة', step2:'02 / الملاحظات', resultsHeading:'ما لاحظه هذا الفحص المحدود', gradeCaveat:'تستخدم الدرجة المعروضة عتبات إرشادية بسيطة؛ وهي غير معايرة وليست احتمالًا أو حكمًا على السلامة. قلة المؤشرات لا تثبت السلامة، والملاحظات لا تثبت نية ضارة.', reportSummary:'تقارير محجوبة افتراضيًا', reportExplain:'تحجب التقارير افتراضيًا الإدخال الكامل واسم المضيف والمسار وأسماء مفاتيح الاستعلام وقيمها والجزء بعد #. لا تفعّل الخيار التالي إلا إذا أردت تضمين النص والروابط الأصلية.', includeFull:'أوافق صراحةً على تضمين الإدخال الكامل في التقارير المنسوخة', fullWarning:'قد يتضمن النص الكامل كلمات مرور أو رموز وصول أو معلومات شخصية أو روابط خاصة. راجعه قبل مشاركته.', copyText:'نسخ التقرير النصي', copyJson:'نسخ تقرير JSON', reverseKicker:'تعلّم / فخ عكسي', reverseTitle:'قد يخفي الرابط ذو المظهر المطمئن فخًا', reverseBody:'قد يضلل وضع كلمة علامة معروفة داخل اسم مضيف يخص جهة أخرى. مثال: ', reverseLimit:'درس الفخ العكسي: لا الصياغة المرتبة ولا الانطباع المطمئن يثبتان الملكية أو الوجهة. هذا المثال لا يتصل بأي مضيف.', appKicker:'فحص التطبيق / ملاءمة الصلاحيات', appTitle:'هل تلائم الصلاحيات الوظيفة المعلنة للتطبيق؟', appIntro:'مقارنة كلمات محدودة وليست فاحصًا للتطبيق. أدخل الغرض وأسماء الصلاحيات؛ ولا يجري فحص حزمة التطبيق أو رمزه أو سلوكه.', purposeLabel:'الغرض المعلن للتطبيق', purposePlaceholder:'مثال: محرر صور يعمل دون اتصال', permissionsLabel:'الصلاحيات المطلوبة', permissionsPlaceholder:'مثال: الكاميرا، الميكروفون، الموقع', appReview:'مراجعة الصلة', appDefault:'أدخل التفاصيل للحصول على ملاحظة أولية حول الصلة.', appLimit:'يقارن هذا الكلمات التي تدخلها فقط. لا يفحص حزمة التطبيق أو سلوكه ولا يحدد إن كان خبيثًا؛ ومطابقة الكلمات ليست دليلًا.', limitsTitle:'ما الذي تستطيع الصفحة قوله وما لا تستطيع', limitsBody:'لا تفتح الصفحة الروابط ولا تتبع التحويلات. تحلل بنية URL باستخدام URL API في المتصفح ونسخة محلية مضمّنة من Public Suffix List لتحديد سياق النطاق القابل للتسجيل؛ وقد تصبح النسخة قديمة. مؤشرات التشابه ليست إثباتًا للانتحال أو الملكية أو السلامة أو الضرر. لا يوجد فحص DNS أو سمعة أو شهادة أو وجهة نهائية أو محتوى أو مرفقات أو برمجيات خبيثة.', footer:'علي فيصل · Path Lab · للاستخدام التعليمي؛ تحقّق من الادعاءات المهمة بصورة مستقلة.',
      grade0:'إشارات قليلة في هذا الفحص المحدود', grade1:'بعض التفاصيل تستحق مراجعة إضافية', grade2:'ظهرت عدة مؤشرات تستدعي الحذر', grade3:'مستوى قلق أعلى بسبب تعدد المؤشرات', noUrl:'لم يُعثر على رابط معروف الصيغة. لم تُحلل صياغة الرسالة ما لم تختر ذلك.', urlCount:'عدد الروابط التي فُحصت محليًا:', oneUrl:'تحليل بنية الرابط محليًا', malformed:'تعذر تحليل النص كرابط HTTP(S) صالح.', host:'اسم المضيف', scheme:'البروتوكول', port:'يوجد منفذ غير افتراضي', username:'يحتوي الرابط على معلومات مستخدم قبل اسم المضيف.', ip:'الوجهة عنوان IP وليست اسم مضيف اعتياديًا.', shortener:'يطابق اسم المضيف خدمة شائعة لاختصار الروابط؛ الوجهة النهائية غير معروفة.', punycode:'رُصد اسم مضيف دولي/بترميز Punycode. هذا وحده لا يدل على الخداع.', lookalike:'تظهر تسمية شبيهة بعلامة معروفة خارج اسم مضيفها المطابق. هذا تشابه فقط، وليس دليل انتحال.', encoded:'توجد محارف مشفرة بترميز النسبة المئوية. هذا شائع؛ راجع السياق.', encodedControl:'تظهر محارف تحكم مشفرة في الرابط؛ راجعه بعناية.', badEncoding:'يوجد ترميز نسبة مئوية غير سليم.', redirect:'مفاتيح شبيهة بمفاتيح التحويل:', sensitive:'مفاتيح قد تحمل بيانات حساسة؛ القيم مخفية:', labels:'تسميات اسم المضيف (لا تحسب النطاق القابل للتسجيل)', userinfoNote:'أُزيلت معلومات المستخدم من العرض.', pathHidden:'يُعرض المسار والجزء بعد # كنص؛ وتبقى قيم الاستعلام مخفية افتراضيًا.', noIndicators:'لم يظهر مؤشر بنيوي من القائمة. لا يثبت ذلك السلامة أو الملكية.', messageCheck:'مؤشرات في صياغة الرسالة', noMessageCues:'لم يظهر مؤشر صياغي من القائمة. هذا ليس تقييمًا للغة أو السياق أو النية.', urgency:'لغة استعجال أو ضغط', credential:'طلب بيانات دخول أو تسجيل الدخول', payment:'صياغة تطلب دفعًا أو إجراءً ماليًا', prize:'حديث عن جائزة أو مكافأة غير متوقعة', verify:'طلب التحقق من حساب أو استعادته أو فتحه', attachment:'طلب تنزيل أو فتح مرفق', messageCaveat:'هذه مطابقة لعبارات عامة؛ قد يؤدي السياق أو النفي أو الاقتباس أو اللهجة أو الترجمة إلى نتائج فائتة أو إنذارات كاذبة.', reportTitle:'تشريح | Path Lab — مراجعة محلية', reportDisclaimer:'ملاحظات تقريبية غير معايرة؛ ليست احتمالًا أو حكم سلامة أو إثباتًا على وجود برمجية خبيثة.', copied:'نُسخ التقرير. راجع وجهته قبل المشاركة.', copyFailed:'تعذر الوصول إلى الحافظة؛ حدّد النص وانسخه يدويًا.', appNoInfo:'أدخل غرض التطبيق واسم صلاحية واحدة على الأقل.', appNeutral:'لم يظهر تعارض واضح وفق فحص الكلمات المحدود. هذا لا يتحقق من التطبيق.', appMismatch:'قد لا تتصل بعض الصلاحيات بوضوح بالغرض المعلن. اسأل عن سبب الحاجة إليها؛ وهذا لا يثبت مخالفة.', appUnknown:'لم يتعرف هذا الفحص المحلي المحدود إلى اسم صلاحية أو أكثر. راجع شرح التطبيق وإعدادات المنصة.', permissionCamera:'الكاميرا', permissionMic:'الميكروفون', permissionLocation:'الموقع', permissionContacts:'جهات الاتصال', permissionSms:'الرسائل النصية SMS', permissionAccessibility:'خدمة إمكانية الوصول', permissionFiles:'الملفات/الوسائط', purposeFit:'توجد كلمات في الغرض تبدو مرتبطة بإحدى الصلاحيات.', exampleText:'سيُقفل حسابك اليوم. تحقّق من كلمة المرور الآن: https://signin.example.test/session?next=%2Fhome&token=sample-secret', appResultPrefix:'ملاحظة ملاءمة الصلاحيات:'
    }
  };
  UI.en.reverseAfter = ' uses reserved example domains only. The redirect parameter is a clue to inspect—not proof of abuse.';
  UI.ar.reverseAfter = ' ويستخدم نطاقات أمثلة محجوزة فقط. معامل التحويل إشارة تستحق المراجعة، وليس دليلًا على إساءة الاستخدام.';
  Object.assign(UI.en, {
    extractHint:'Links matching limited text patterns are extracted locally and are never clickable. If more than 10 are found, only the first 10 are reviewed.',
    gradeInvalid:'Incomplete or invalid URL',
    limitsBody:'It never opens URLs or follows redirects. It parses URL structure with the browser URL API and a bundled local Public Suffix List (PSL) snapshot to identify registrable-domain context; the snapshot may become outdated. Similarity hints are not proof of impersonation, ownership, safety or harm. There is no DNS, reputation, certificate, destination, content, attachment or malware check.',
    anatomySummary:'Show the URL piece by piece', schemePart:'Scheme', userinfoPart:'User information', hostnamePart:'Hostname', subdomainPart:'Subdomain', registeredDomainPart:'Registrable domain (eTLD+1)', portPart:'Port', pathPart:'Path', queryPart:'Query parameters (values are text, never links)', fragmentPart:'Fragment', noRegisteredDomain:'No registrable domain identified for this host', noSubdomain:'None', presentHidden:'Present · hidden', absent:'Not present', sensitiveValueHidden:'[query value hidden]', revealQueryValues:'Temporarily reveal all query values on this page', queryValuesWarning:'Query values may contain tokens, personal or private data. All values are hidden by default; revealing them is temporary and limited to this page.',
    tooManyUrls:'More than 10 links were found; only the first 10 are reviewed.',
    trapQuestion:'Which is the registrable domain of the visible URL?', trapChoose:'Choose an answer', trapCheck:'Check', trapRight:'Correct: example.test is the registrable domain; signin is its subdomain. A redirect parameter can name another host, but this page does not follow it.', trapWrong:'Not quite. In the visible hostname signin.example.test, example.test is the registrable domain. The encoded next value is separate and is never followed.',
    autoHint:'Local review starts shortly after you pause typing.', trapEmpty:'Choose the domain first.', labels:'Hostname labels'
  });
  Object.assign(UI.ar, {
    extractHint:'تُستخرج محليًا الروابط المطابقة لأنماط نصية محدودة ولا تكون قابلة للنقر. إذا زاد عددها على 10، تُراجع أول عشرة فقط.',
    gradeInvalid:'الرابط غير مكتمل أو غير صالح',
    limitsBody:'لا تفتح الصفحة الروابط ولا تتبع التحويلات. تحلل بنية URL باستخدام URL API في المتصفح ونسخة محلية مضمّنة من Public Suffix List (PSL) لتحديد سياق النطاق القابل للتسجيل؛ وقد تصبح النسخة قديمة. مؤشرات التشابه ليست إثباتًا للانتحال أو الملكية أو السلامة أو الضرر. لا يوجد فحص DNS أو سمعة أو شهادة أو وجهة نهائية أو محتوى أو مرفقات أو برمجيات خبيثة.',
    anatomySummary:'اعرض أجزاء الرابط واحدًا واحدًا', schemePart:'المخطط', userinfoPart:'معلومات المستخدم', hostnamePart:'اسم المضيف', subdomainPart:'النطاق الفرعي', registeredDomainPart:'النطاق القابل للتسجيل (eTLD+1)', portPart:'المنفذ', pathPart:'المسار', queryPart:'معاملات الاستعلام (قيمها نص وليست روابط)', fragmentPart:'الجزء بعد #', noRegisteredDomain:'لم يُحدد نطاق قابل للتسجيل لهذا المضيف', noSubdomain:'لا يوجد', presentHidden:'موجودة · مخفية', absent:'غير موجودة', sensitiveValueHidden:'[قيمة استعلام مخفية]', revealQueryValues:'أظهر مؤقتًا كل قيم الاستعلام في هذه الصفحة', queryValuesWarning:'قد تحتوي قيم الاستعلام رموز وصول أو بيانات شخصية أو خاصة. تُحجب كلها افتراضيًا؛ وكشفها مؤقت ومحصور بهذه الصفحة.',
    tooManyUrls:'عُثر على أكثر من 10 روابط؛ تُراجع أول عشرة فقط.',
    trapQuestion:'ما النطاق القابل للتسجيل في الرابط الظاهر؟', trapChoose:'اختر إجابة', trapCheck:'تحقق', trapRight:'صحيح: example.test هو النطاق القابل للتسجيل، وsignin نطاق فرعي له. قد يشير معامل التحويل إلى مضيف آخر، لكن الصفحة لا تتبعه.', trapWrong:'ليس تمامًا. في اسم المضيف الظاهر signin.example.test، النطاق القابل للتسجيل هو example.test. قيمة next المشفرة منفصلة ولا نتبعها.',
    autoHint:'يُجرى التحليل المحلي بعد توقفك قليلًا عن الكتابة.', trapEmpty:'اختر النطاق أولًا.', labels:'تسميات اسم المضيف'
  });

  const SHORTENERS = new Set(['bit.ly','t.co','tinyurl.com','is.gd','ow.ly','buff.ly','rebrand.ly','cutt.ly','lnkd.in','shorturl.at']);
  const BRANDS = ['google.com','microsoft.com','apple.com','paypal.com','amazon.com','facebook.com','instagram.com','whatsapp.com','github.com'];
  const REDIRECT_KEYS = new Set(['url','u','next','redirect','redirect_uri','return','returnto','continue','target','dest','destination','goto','callback']);
  const SENSITIVE_KEYS = new Set(['token','access_token','auth','authorization','key','api_key','apikey','secret','password','passwd','session','sessionid','code','otp','email','phone']);
  const CUES = {
    urgency: /\b(urgent|immediately|today|now|final notice|act fast|within \d+ hours|account will be (?:locked|closed))\b|عاجل|فورًا|حالًا|اليوم|سيتم.{0,12}(?:إيقاف|قفل|تعليق)|خلال.{0,8}ساعة/iu,
    credential: /\b(password|passcode|sign[ -]?in|log[ -]?in|credentials|verify your account)\b|كلمة المرور|رمز الدخول|بيانات الدخول|سجّل الدخول|تحقق من حسابك/iu,
    payment: /\b(payment|pay now|invoice|bank|credit card|wire transfer|refund)\b|ادفع|الدفع|فاتورة|بطاقة ائتمان|تحويل بنكي|استرداد مالي/iu,
    prize: /\b(prize|winner|won|reward|claim your)\b|جائزة|فزت|رابح|مكافأة|استلم جائزتك/iu,
    verify: /\b(verify|restore|unlock|suspend(?:ed)?)\b|تحقق|استعد حسابك|افتح حسابك|تعليق حساب/iu,
    attachment: /\b(attachment|download|open the file|install this)\b|مرفق|نزّل|حمّل الملف|افتح الملف|ثبّت هذا/iu
  };

  const PSL = (() => {
    const exact = new Set();
    const wildcard = new Set();
    const exceptions = new Set();
    const source = globalThis.DissectPslRules;
    if (typeof source === 'string') {
      for (const rule of source.split('\n')) {
        if (rule.startsWith('!')) exceptions.add(rule.slice(1));
        else if (rule.startsWith('*.')) wildcard.add(rule.slice(2));
        else if (rule) exact.add(rule);
      }
    }
    return { exact, wildcard, exceptions, available: exact.size + wildcard.size + exceptions.size > 0 };
  })();

  function registrableDomain(hostname) {
    const host = String(hostname || '').toLowerCase().replace(/\.$/, '');
    if (!PSL.available || !host || host.startsWith('[') || /^(?:\d{1,3}\.){3}\d{1,3}$/.test(host) || !host.includes('.')) return '';
    const labels = host.split('.');
    let suffixLength = 1;
    let exceptionLength = 0;
    for (let start = 0; start < labels.length; start += 1) {
      const candidate = labels.slice(start).join('.');
      if (PSL.exceptions.has(candidate)) {
        exceptionLength = labels.length - start - 1;
        break;
      }
      if (PSL.exact.has(candidate)) suffixLength = Math.max(suffixLength, labels.length - start);
      if (PSL.wildcard.has(labels.slice(start + 1).join('.'))) suffixLength = Math.max(suffixLength, labels.length - start);
    }
    if (exceptionLength) suffixLength = exceptionLength;
    return labels.length > suffixLength ? labels.slice(-(suffixLength + 1)).join('.') : '';
  }

  function editDistanceAtMostOne(left, right) {
    if (Math.abs(left.length - right.length) > 1) return false;
    let i = 0; let j = 0; let edits = 0;
    while (i < left.length && j < right.length) {
      if (left[i] === right[j]) { i += 1; j += 1; continue; }
      edits += 1;
      if (edits > 1) return false;
      if (left.length > right.length) i += 1;
      else if (right.length > left.length) j += 1;
      else { i += 1; j += 1; }
    }
    if (i < left.length || j < right.length) edits += 1;
    return edits <= 1;
  }

  const Core = {
    extractUrls(text, limit = 10) {
      const pattern = /(?:https?:\/\/|\/\/|www\.)[^\s<>"'`]+|(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,61}[\p{L}\p{N}])?\.)+[\p{L}]{2,63}(?::\d{1,5})?(?:\/[^\s<>"'`]*|\?[^\s<>"'`]*|#[^\s<>"'`]*)?/giu;
      const found = [];
      for (const match of String(text || '').matchAll(pattern)) {
        let candidate = match[0].replace(/[.,!?;:،؛)\]}»"'`]+$/u, '');
        candidate = candidate.replace(/^[(\[{«]+/u, '');
        if (candidate && !found.includes(candidate)) found.push(candidate);
        if (found.length >= limit) break;
      }
      return found;
    },
    analyzeUrl(input) {
      const raw = String(input || '').trim();
      const normalized = /^(?:https?:)?\/\//i.test(raw) ? (raw.startsWith('//') ? `https:${raw}` : raw) : `https://${raw}`;
      let url;
      try { url = new URL(normalized); } catch { return { valid:false, raw, score:0, flags:['malformed'] }; }
      if (!['http:','https:'].includes(url.protocol) || !url.hostname) return { valid:false, raw, score:0, flags:['malformed'] };
      const host = url.hostname.toLowerCase();
      const rootDomain = registrableDomain(host);
      const subdomain = rootDomain && host.endsWith(`.${rootDomain}`) ? host.slice(0, -(rootDomain.length + 1)) : '';
      const flags = [];
      let score = 0;
      const add = (flag, points) => { flags.push(flag); score += points; };
      if (url.username || url.password) add('userinfo', 3);
      const ipv4 = /^(?:\d{1,3}\.){3}\d{1,3}$/.test(host) && host.split('.').every(n => Number(n) <= 255);
      const ip = ipv4 || (host.startsWith('[') && host.endsWith(']'));
      if (ip) add('ip', 2);
      if (SHORTENERS.has(host)) add('shortener', 2);
      if (host.startsWith('xn--') || host.split('.').some(part => part.startsWith('xn--'))) add('punycode', 1);
      const brandMatch = BRANDS.find(root => {
        const brand = root.split('.')[0];
        const ownsHost = host === root || host.endsWith(`.${root}`);
        const registrableLabels = rootDomain.split('.');
        const brandSuffix = root.split('.').slice(1).join('.');
        const sameSuffix = registrableLabels.length > 1 && registrableLabels.slice(1).join('.') === brandSuffix;
        const candidate = (registrableLabels[0] || '').replace(/[0135]/g, digit => ({ '0':'o','1':'l','3':'e','5':'s' })[digit]);
        const labelClue = host.split('.').some(label => label === brand || label.startsWith(`${brand}-`) || label.endsWith(`-${brand}`));
        const typoClue = sameSuffix && candidate.length >= 4 && editDistanceAtMostOne(candidate, brand);
        return !ownsHost && (labelClue || typoClue);
      });
      if (brandMatch) add('lookalike', 2);
      const percentStrings = `${url.pathname}${url.search}${url.hash}`;
      if (/%(?:0[0-9a-f]|1[0-9a-f]|7f)/i.test(percentStrings)) add('encodedControl', 2);
      else if (/%(?![0-9a-f]{2})/i.test(raw)) add('badEncoding', 2);
      else if (/%[0-9a-f]{2}/i.test(percentStrings)) add('encoded', 1);
      const query = [...url.searchParams.keys()].map(key => key.toLowerCase());
      const redirects = [...new Set(query.filter(key => REDIRECT_KEYS.has(key)))];
      const sensitive = [...new Set(query.filter(key => SENSITIVE_KEYS.has(key)))];
      if (redirects.length) add('redirect', 1);
      if (sensitive.length) add('sensitive', 2);
      const defaultPort = (url.protocol === 'https:' && url.port === '443') || (url.protocol === 'http:' && url.port === '80');
      return { valid:true, raw, host, rootDomain, subdomain, scheme:url.protocol.slice(0,-1), port: url.port && !defaultPort ? url.port : '', username:!!(url.username || url.password), ip, shortener:SHORTENERS.has(host), punycode:host.startsWith('xn--') || host.split('.').some(part => part.startsWith('xn--')), brandMatch:brandMatch || '', encoded:flags.includes('encoded'), encodedControl:flags.includes('encodedControl'), badEncoding:flags.includes('badEncoding'), redirects, sensitive, labels:host.replace(/^\[|\]$/g,'').split('.').length, score, flags, originalHost:host };
    },
    analyzeMessage(text) {
      const message = String(text || '');
      return Object.entries(CUES).filter(([, regex]) => regex.test(message)).map(([key]) => key);
    },
    grade(score) { return score >= 6 ? 3 : score >= 3 ? 2 : score >= 1 ? 1 : 0; },
    redactUrl(input) {
      const result = Core.analyzeUrl(input);
      if (!result.valid) return '[URL omitted]';
      let url;
      try { url = new URL(/^(?:https?:)?\/\//i.test(input) ? (input.startsWith('//') ? `https:${input}` : input) : `https://${input}`); } catch { return '[URL omitted]'; }
      url.username = ''; url.password = '';
      const pathPart = url.pathname === '/' ? '/' : '/[path hidden]';
      const queryPart = [...url.searchParams.keys()].length ? '?[query values hidden]' : '';
      const fragmentPart = url.hash ? '#[fragment hidden]' : '';
      return '[URL omitted: hostname, path, query names and values, and fragment redacted]';
    }
  };
  globalThis.DissectCore = Core;
  if (typeof module !== 'undefined' && module.exports) module.exports = Core;

  if (typeof document === 'undefined') return;
  const $ = selector => document.querySelector(selector);
  const lang = () => window.siteLang === 'ar' ? 'ar' : 'en';
  const tr = key => (UI[lang()][key] || UI.en[key] || key);
  let lastInput = '';
  let lastUrls = [];
  let lastUrlAnalyses = [];
  let lastMessageFlags = [];
  let analysisTimer = 0;
  let trapAnswerState = '';

  function applyDxLanguage() {
    const current = lang();
    document.querySelectorAll('[data-dx]').forEach(el => {
      const value = UI[current][el.dataset.dx] || UI.en[el.dataset.dx];
      if (value) el.textContent = value;
    });
    document.querySelectorAll('[data-dx-placeholder]').forEach(el => {
      const value = UI[current][el.dataset.dxPlaceholder] || UI.en[el.dataset.dxPlaceholder];
      if (value) el.setAttribute('placeholder', value);
    });
    document.documentElement.lang = current;
    document.documentElement.dir = current === 'ar' ? 'rtl' : 'ltr';
    if (lastInput) renderResults();
  }
  function addFinding(list, label, detail = '') {
    const li = document.createElement('li');
    li.className = 'dx-finding';
    const title = document.createElement('strong'); title.textContent = label; li.append(title);
    if (detail) { const note = document.createElement('span'); note.textContent = detail; li.append(note); }
    list.append(li);
  }
  function renderAnatomy(analysis, raw) {
    const details = document.createElement('details'); details.className = 'dx-anatomy';
    const summary = document.createElement('summary'); summary.textContent = tr('anatomySummary'); details.append(summary);
    if (!analysis.valid) return details;
    let url;
    try {
      const input = /^(?:https?:)?\/\//i.test(raw) ? (raw.startsWith('//') ? `https:${raw}` : raw) : `https://${raw}`;
      url = new URL(input);
    } catch { return details; }
    const list = document.createElement('dl'); list.className = 'dx-parts';
    const part = (label, value, code = true) => {
      const term = document.createElement('dt'); term.textContent = label;
      const description = document.createElement('dd');
      if (code) { const bdi = document.createElement('bdi'); bdi.dir = 'ltr'; bdi.className = 'dx-code'; bdi.textContent = value; description.append(bdi); }
      else description.textContent = value;
      list.append(term, description);
    };
    part(tr('schemePart'), `${url.protocol}//`);
    part(tr('userinfoPart'), analysis.username ? tr('presentHidden') : tr('absent'), false);
    part(tr('hostnamePart'), analysis.host);
    part(tr('subdomainPart'), analysis.subdomain || tr('noSubdomain'));
    part(tr('registeredDomainPart'), analysis.rootDomain || tr('noRegisteredDomain'));
    part(tr('portPart'), url.port || tr('absent'));
    part(tr('pathPart'), url.pathname || '/');
    const queryTerm = document.createElement('dt'); queryTerm.textContent = tr('queryPart');
    const queryDescription = document.createElement('dd');
    const queryItems = document.createElement('ul'); queryItems.className = 'dx-query-parts';
    const revealSensitive = $('#dx-reveal-query-values')?.checked === true;
    for (const [key, value] of url.searchParams.entries()) {
      const item = document.createElement('li');
      const keyNode = document.createElement('bdi'); keyNode.dir = 'ltr'; keyNode.className = 'dx-code'; keyNode.textContent = key;
      const valueNode = document.createElement('bdi'); valueNode.dir = 'ltr'; valueNode.className = 'dx-code';
      valueNode.textContent = !revealSensitive ? tr('sensitiveValueHidden') : value;
      item.append(keyNode, document.createTextNode(' = '), valueNode); queryItems.append(item);
    }
    if (queryItems.childElementCount) queryDescription.append(queryItems);
    else queryDescription.textContent = tr('absent');
    list.append(queryTerm, queryDescription);
    part(tr('fragmentPart'), url.hash || tr('absent'));
    details.append(list);
    return details;
  }
  function findingText(key, analysis) {
    const details = {
      redirect: `${tr('redirect')} ${analysis.redirects.join(', ')}`,
      sensitive: `${tr('sensitive')} ${analysis.sensitive.join(', ')}`,
      lookalike: `${tr('lookalike')} (${analysis.brandMatch})`
    };
    return details[key] || tr(key);
  }
  function renderResults() {
    const out = $('#dx-url-results'); out.replaceChildren();
    const allSignals = lastUrlAnalyses.reduce((sum, item) => sum + (item.valid ? item.score : 0), 0) + lastMessageFlags.length;
    const gradeIndex = Core.grade(allSignals);
    const invalidUrl = lastUrlAnalyses.some(item => !item.valid);
    const gradeBox = $('#dx-grade'); gradeBox.className = `dx-grade ${invalidUrl ? 'grade-invalid' : `grade-${gradeIndex}`}`;
    gradeBox.replaceChildren();
    const gradeLabel = document.createElement('strong'); gradeLabel.textContent = tr(invalidUrl ? 'gradeInvalid' : `grade${gradeIndex}`); gradeBox.append(gradeLabel);
    const gradeMeta = document.createElement('span'); gradeMeta.textContent = `${tr('urlCount')} ${lastUrlAnalyses.length}`; gradeBox.append(gradeMeta);
    if (!lastUrlAnalyses.length) {
      const p = document.createElement('p'); p.className = 'dx-muted'; p.textContent = tr('noUrl'); out.append(p);
    }
    lastUrlAnalyses.forEach((analysis, index) => {
      const article = document.createElement('article'); article.className = 'dx-url-card';
      const title = document.createElement('h3'); title.textContent = `${tr('oneUrl')} ${lastUrlAnalyses.length > 1 ? `#${index + 1}` : ''}`; article.append(title);
      const hostRow = document.createElement('p'); hostRow.className = 'dx-host-row';
      const hostLabel = document.createElement('span'); hostLabel.textContent = `${tr('host')}: `;
      const hostCode = document.createElement('bdi'); hostCode.dir = 'ltr'; hostCode.className = 'dx-code'; hostCode.textContent = analysis.valid ? analysis.host : tr('malformed');
      hostRow.append(hostLabel, hostCode); article.append(hostRow);
      article.append(renderAnatomy(analysis, lastUrls[index]));
      const list = document.createElement('ul'); list.className = 'dx-findings';
      if (!analysis.valid) addFinding(list, tr('malformed'));
      else {
        const flags = analysis.flags;
        if (analysis.username) addFinding(list, tr('username'), tr('userinfoNote'));
        if (analysis.ip) addFinding(list, tr('ip'));
        if (analysis.shortener) addFinding(list, tr('shortener'));
        if (analysis.punycode) addFinding(list, tr('punycode'));
        if (analysis.brandMatch) addFinding(list, findingText('lookalike', analysis));
        if (analysis.port) addFinding(list, tr('port'), analysis.port);
        if (analysis.encoded) addFinding(list, tr('encoded'));
        if (analysis.encodedControl) addFinding(list, tr('encodedControl'));
        if (analysis.badEncoding) addFinding(list, tr('badEncoding'));
        if (analysis.redirects.length) addFinding(list, findingText('redirect', analysis));
        if (analysis.sensitive.length) addFinding(list, findingText('sensitive', analysis));
        if (!flags.length) addFinding(list, tr('noIndicators'));
        addFinding(list, `${tr('scheme')}: ${analysis.scheme}`, `${tr('labels')}: ${analysis.labels}.`);
        addFinding(list, tr('pathHidden'));
      }
      article.append(list); out.append(article);
    });
    const messageBox = $('#dx-message-results'); messageBox.replaceChildren();
    if ($('#dx-message-analysis').checked && lastMessageFlags.length) {
      messageBox.hidden = false;
      const h = document.createElement('h3'); h.textContent = tr('messageCheck'); messageBox.append(h);
      const ul = document.createElement('ul'); ul.className = 'dx-findings';
      lastMessageFlags.forEach(flag => addFinding(ul, tr(flag)));
      const caveat = document.createElement('p'); caveat.className = 'dx-muted'; caveat.textContent = tr('messageCaveat');
      messageBox.append(ul, caveat);
    } else if ($('#dx-message-analysis').checked && !lastMessageFlags.length && lastInput) {
      messageBox.hidden = false;
      const h = document.createElement('h3'); h.textContent = tr('messageCheck'); messageBox.append(h);
      const p = document.createElement('p'); p.className = 'dx-muted'; p.textContent = tr('noMessageCues'); messageBox.append(p);
    } else messageBox.hidden = true;
    $('#dx-results').hidden = false;
  }
  function doAnalyze() {
    clearTimeout(analysisTimer);
    lastInput = $('#dx-message').value.trim();
    if (!lastInput) { $('#dx-status').textContent = lang() === 'ar' ? 'أدخل رسالة أو رابطًا أولًا.' : 'Enter a message or URL first.'; $('#dx-results').hidden = true; return; }
    const extracted = Core.extractUrls(lastInput, 11);
    const exceededLinkLimit = extracted.length > 10;
    lastUrls = extracted.slice(0, 10);
    lastUrlAnalyses = lastUrls.map(url => Core.analyzeUrl(url));
    lastMessageFlags = $('#dx-message-analysis').checked ? Core.analyzeMessage(lastInput) : [];
    $('#dx-status').textContent = exceededLinkLimit ? tr('tooManyUrls') : '';
    renderResults();
  }
  function scheduleAnalysis() {
    clearTimeout(analysisTimer);
    const value = $('#dx-message').value.trim();
    if (!value) { lastInput=''; lastUrls=[]; lastUrlAnalyses=[]; lastMessageFlags=[]; $('#dx-status').textContent=''; $('#dx-results').hidden = true; return; }
    $('#dx-results').hidden = true;
    analysisTimer = window.setTimeout(doAnalyze, 450);
  }
  function renderTrapFeedback() {
    const output = $('#dx-trap-feedback');
    if (!output || !trapAnswerState) return;
    output.textContent = trapAnswerState === 'empty' ? tr('trapEmpty') : tr(trapAnswerState === 'right' ? 'trapRight' : 'trapWrong');
    output.className = `dx-app-output ${trapAnswerState === 'right' ? 'is-neutral' : 'is-caution'}`;
  }
  function reportData(full) {
    const analyses = lastUrlAnalyses.map((analysis, index) => ({
      url: full ? lastUrls[index] : '[URL omitted: hostname, path, query names and values, and fragment redacted]',
      host: full && analysis.valid ? analysis.host : null,
      valid: analysis.valid,
      indicators: analysis.flags.map(key => key),
      redirect_parameter_count: (analysis.redirects || []).length,
      sensitive_parameter_count: (analysis.sensitive || []).length,
      note: 'Uncalibrated heuristics only; no reputation, redirect, ownership, safety or malware verification.'
    }));
    const report = { schema_version:'1.1', title:tr('reportTitle'), generated_at:new Date().toISOString(), language:lang(), grade:Core.grade(lastUrlAnalyses.reduce((n,a)=>n+(a.valid?a.score:0),0)+lastMessageFlags.length), urls:analyses, message_cues:lastMessageFlags, disclaimer:tr('reportDisclaimer') };
    if (full) report.original_input = lastInput;
    return report;
  }
  async function copyReport(kind) {
    const report = reportData($('#dx-include-full').checked);
    const text = kind === 'json' ? JSON.stringify(report, null, 2) : `${report.title}\n${report.disclaimer}\n${JSON.stringify(report, null, 2)}`;
    try { await navigator.clipboard.writeText(text); $('#dx-copy-status').textContent = tr('copied'); }
    catch { $('#dx-copy-status').textContent = tr('copyFailed'); }
  }
  function appReview() {
    const purpose = $('#dx-app-purpose').value.trim().toLowerCase();
    const rawPerms = $('#dx-app-permissions').value.trim();
    const output = $('#dx-app-output');
    if (!purpose || !rawPerms) { output.textContent = tr('appNoInfo'); output.className = 'dx-app-output is-neutral'; return; }
    const permTokens = rawPerms.split(/[,;\n،؛]+/u).map(s => s.trim()).filter(Boolean);
    const rules = [
      {label:'permissionCamera', permission:/camera|photos?|video|كاميرا|تصوير|صور/u, fit:/camera|photo|video|image|كاميرا|تصوير|صور/u},
      {label:'permissionMic', permission:/microphone|mic|audio|record|ميكروفون|صوت|تسجيل/u, fit:/audio|voice|record|call|podcast|صوت|تسجيل|مكالمة/u},
      {label:'permissionLocation', permission:/location|gps|موقع|الموقع|إحداثيات/u, fit:/map|navigation|delivery|weather|location|خرائط|ملاحة|توصيل|طقس|موقع/u},
      {label:'permissionContacts', permission:/contacts?|جهات الاتصال|الأسماء/u, fit:/contacts?|address book|messag|call|جهات الاتصال|رسائل|مكالمات/u},
      {label:'permissionSms', permission:/sms|text messages?|رسائل نصية|الرسائل/u, fit:/sms|message|text|otp|رسائل|رمز تحقق/u},
      {label:'permissionAccessibility', permission:/accessibility|إمكانية الوصول|إتاحة/u, fit:/accessibility|assistive|screen reader|إمكانية الوصول|مساعدة/u},
      {label:'permissionFiles', permission:/files?|storage|media|التخزين|الملفات|وسائط/u, fit:/file|storage|photo|document|backup|ملف|تخزين|صور|مستند|نسخ احتياطي/u}
    ];
    const recognized = new Set(); let mismatch = false;
    permTokens.forEach(token => rules.forEach(rule => { if (rule.permission.test(token)) { recognized.add(rule.label); if (!rule.fit.test(purpose)) mismatch = true; } }));
    const unknown = permTokens.some(token => !rules.some(rule => rule.permission.test(token)));
    const known = [...recognized].map(k => tr(k));
    let text = `${tr('appResultPrefix')} ${known.length ? known.join(', ') : (lang()==='ar'?'لم تُطابق أسماء معروفة':'No recognized names matched')}. `;
    text += mismatch ? tr('appMismatch') : (known.length ? tr('appNeutral') : tr('appUnknown'));
    if (unknown && known.length) text += ` ${tr('appUnknown')}`;
    output.textContent = text;
    output.className = `dx-app-output ${mismatch || unknown ? 'is-caution' : 'is-neutral'}`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyDxLanguage();
    $('#dx-message').addEventListener('input', () => {
      $('#dx-char-count').textContent = `${$('#dx-message').value.length.toLocaleString(lang())} / 12,000`;
      scheduleAnalysis();
    });
    $('#dx-analyze').addEventListener('click', doAnalyze);
    $('#dx-clear').addEventListener('click', () => {
      clearTimeout(analysisTimer); $('#dx-message').value=''; $('#dx-message-analysis').checked=false; $('#dx-reveal-query-values').checked=false; $('#dx-include-full').checked=false; $('#dx-results').hidden=true;
      $('#dx-status').textContent=''; $('#dx-copy-status').textContent=''; $('#dx-char-count').textContent=`0 / 12,000`; lastInput=''; lastUrls=[]; lastUrlAnalyses=[]; lastMessageFlags=[];
      $('#dx-url-results').replaceChildren(); $('#dx-message-results').replaceChildren(); $('#dx-message-results').hidden=true;
      $('#dx-grade').className='dx-grade'; $('#dx-grade').replaceChildren();
      $('#dx-trap-answer').value=''; trapAnswerState=''; $('#dx-trap-feedback').textContent=''; $('#dx-trap-feedback').className='dx-app-output';
      $('#dx-app-purpose').value=''; $('#dx-app-permissions').value=''; $('#dx-app-output').textContent=tr('appDefault'); $('#dx-app-output').className='dx-app-output';
    });
    $('#dx-example').addEventListener('click', () => { $('#dx-message').value=tr('exampleText'); $('#dx-char-count').textContent=`${$('#dx-message').value.length} / 12,000`; $('#dx-message-analysis').checked=true; doAnalyze(); });
    $('#dx-copy-text').addEventListener('click', () => copyReport('text'));
    $('#dx-copy-json').addEventListener('click', () => copyReport('json'));
    $('#dx-app-review').addEventListener('click', appReview);
    $('#dx-reveal-query-values').addEventListener('change', renderResults);
    $('#dx-trap-check').addEventListener('click', () => {
      const answer = $('#dx-trap-answer').value;
      trapAnswerState = !answer ? 'empty' : answer === 'example.test' ? 'right' : 'wrong';
      renderTrapFeedback();
    });
  });
  window.addEventListener('languagechange', () => { applyDxLanguage(); renderTrapFeedback(); });
})();
