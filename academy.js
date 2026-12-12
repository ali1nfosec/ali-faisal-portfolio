(() => {
  'use strict';

  const copy = {
    en: {
      routeStart: 'Choose a card to reveal a tailored route. You can change direction at any time.',
      routeLead: 'A good starting sequence:',
      routeTail: 'Keep the pace comfortable; this is a map, not a race.',
      routes: {
        protect: { title: 'Personal resilience', ids: ['03','04','07','11'], why: 'Begin with the account you depend on most, then practice spotting pressure tactics, review your data trail, and make a calm response plan.' },
        understand: { title: 'Systems foundations', ids: ['01','05','06','02'], why: 'Start with the big picture, trace names and network requests, then connect architecture to risk and safeguards.' },
        test: { title: 'Responsible web security', ids: ['01','02','05','06','08','09'], why: 'Build a system model before learning testing. Understand weaknesses and fixes, then read scope rules before considering any assessment.' },
        investigate: { title: 'Evidence-aware research', ids: ['01','02','07','10','11'], why: 'Practice separating observation from inference, protect privacy, evaluate sources, and understand how analysis informs response.' }
      },
      lessons: 'lessons', lessonOne: 'lesson', noLessons: 'No lesson matched. Try a broader term or search in Arabic or English.',
      markRead: 'Mark read', marked: 'Completed', progress: 'lessons marked', clearConfirm: 'Clear all locally saved lesson progress on this device?',
      step: 'STEP', securityQuestion: 'SECURITY QUESTION', thoughtful: 'thoughtful decisions', decision: 'decision', choose: 'Choose the option that best protects people and respects permission.',
      feedbackGood: 'Good reasoning', feedbackCaution: 'Reconsider the risk', next: 'Next scenario →', finish: 'Restart the scenarios', finishedTitle: 'Four decisions considered.', finishedText: 'The goal is not a perfect score. It is to explain your assumptions, reduce harm, and know when to pause or ask for help.', correct: 'This is the most responsible next step in the scenario.', tryAgain: 'This option creates avoidable risk. Review the scope, the people affected, and whether a trusted channel exists.',
      meanings: 'Meaning', why: 'Why it matters', noTerms: 'No term matched. Try a shorter query.'
    },
    ar: {
      routeStart: 'اختر بطاقة لعرض مسار مقترح. تقدر تغيّر اتجاهك بأي وقت.',
      routeLead: 'ترتيب بداية مفيد:',
      routeTail: 'خذ وقتك؛ هذه خريطة وليست سباقًا.',
      routes: {
        protect: { title: 'المرونة الشخصية', ids: ['03','04','07','11'], why: 'ابدأ بالحساب الأهم لك، ثم تدرّب على ملاحظة أساليب الضغط، وراجع أثر بياناتك، وضع خطة هادئة للاستجابة.' },
        understand: { title: 'أساسيات الأنظمة', ids: ['01','05','06','02'], why: 'ابدأ بالصورة العامة، ثم تتبع الأسماء وطلبات الشبكة، واربط بنية الأنظمة بالمخاطر والضوابط.' },
        test: { title: 'أمن الويب المسؤول', ids: ['01','02','05','06','08','09'], why: 'ابنِ نموذجًا للنظام قبل التفكير في اختباره. افهم نقاط الضعف ومعالجتها، ثم اقرأ النطاق قبل أي تقييم.' },
        investigate: { title: 'بحث يعتمد على الأدلة', ids: ['01','02','07','10','11'], why: 'تدرّب على فصل الملاحظة عن الاستنتاج، واحمِ الخصوصية، وقيّم المصادر، وافهم كيف يدعم التحليل الاستجابة.' }
      },
      lessons: 'دروس', lessonOne: 'درس', noLessons: 'ما لقينا درسًا بهذا البحث. جرّب كلمة أوسع أو ابحث بالعربية أو الإنجليزية.',
      markRead: 'علّم كمكتمل', marked: 'مكتمل', progress: 'درسًا مكتملًا', clearConfirm: 'هل تريد مسح تقدم الدروس المحفوظ محليًا على هذا الجهاز؟',
      step: 'الخطوة', securityQuestion: 'سؤال أمني', thoughtful: 'قرارات مدروسة', decision: 'قرار', choose: 'اختر التصرف الذي يحمي الناس ويحترم حدود الإذن.',
      feedbackGood: 'تفكير مسؤول', feedbackCaution: 'راجع المخاطر', next: 'السيناريو التالي ←', finish: 'أعد السيناريوهات', correct: 'هذا هو التصرف الأكثر مسؤولية في هذا الموقف.', tryAgain: 'هذا الخيار يخلق مخاطر يمكن تجنبها. راجع النطاق والأشخاص المتأثرين وإمكانية التحقق بقناة موثوقة.',
      meanings: 'المعنى', why: 'لماذا يهم', noTerms: 'ما لقينا مصطلحًا. جرّب كلمة أقصر.'
    }
  };

  const steps = [
    { title:{en:'Browser',ar:'المتصفح'}, text:{en:'A person enters a service address or follows a link. The browser prepares to locate the host and request a resource.',ar:'يدخل المستخدم عنوان خدمة أو يتبع رابطًا. يستعد المتصفح للعثور على الخادم وطلب مورد.'}, question:{en:'Did the person reach the intended domain?',ar:'هل وصل المستخدم إلى النطاق المقصود؟'} },
    { title:{en:'DNS lookup',ar:'استعلام DNS'}, text:{en:'The device or its resolver looks up DNS records associated with the name. Results may be cached; the exact resolver path can vary.',ar:'يبحث الجهاز أو محلّل DNS عن سجلات مرتبطة بالاسم. قد تُحفظ النتائج مؤقتًا ويختلف مسار المحلّل.'}, question:{en:'Which name is being resolved, and who provides the answer?',ar:'ما الاسم الذي يجري حله، ومن يقدّم الإجابة؟'} },
    { title:{en:'Network connection',ar:'الاتصال الشبكي'}, text:{en:'Data travels across local and provider networks toward the destination. Transport and routing details depend on the protocol and service.',ar:'تعبر البيانات الشبكات المحلية وشبكات المزود نحو الوجهة. تختلف تفاصيل النقل والتوجيه حسب البروتوكول والخدمة.'}, question:{en:'Are the endpoints and route appropriate for this service?',ar:'هل الأطراف والمسار مناسبان لهذه الخدمة؟'} },
    { title:{en:'TLS / HTTPS',ar:'TLS / HTTPS'}, text:{en:'In a common HTTPS flow, TLS helps authenticate a server for its domain and encrypt traffic in transit. A valid encrypted connection does not prove the site is honest or safe.',ar:'في مسار HTTPS شائع، يساعد TLS على التحقق من الخادم الخاص بالنطاق وتشفير البيانات أثناء النقل. الاتصال المشفر لا يثبت أن الموقع صادق أو آمن.'}, question:{en:'Is the domain the one you intended, not merely a locked connection?',ar:'هل النطاق هو المقصود، وليس مجرد اتصال يظهر رمز القفل؟'} },
    { title:{en:'Web service',ar:'خدمة الويب'}, text:{en:'The service processes the request under its rules. It may check a session and permissions, validate input, and call a database or another service.',ar:'تعالج الخدمة الطلب وفق قواعدها. قد تتحقق من الجلسة والصلاحيات وصحة المدخلات، وتتصل بقاعدة بيانات أو خدمة أخرى.'}, question:{en:'Does the server enforce the right permission for this action?',ar:'هل يفرض الخادم الصلاحية الصحيحة لهذا الإجراء؟'} },
    { title:{en:'Response',ar:'الاستجابة'}, text:{en:'The service returns a status and content such as HTML or JSON. The browser interprets it; some pages then make additional requests.',ar:'تعيد الخدمة حالة ومحتوى مثل HTML أو JSON. يفسره المتصفح، وقد ترسل الصفحة طلبات إضافية بعدها.'}, question:{en:'Is the response useful, minimized, and safe to display?',ar:'هل الاستجابة مفيدة ومحدودة وآمنة للعرض؟'} }
  ];

  const scenarios = [
    {
      tag:{en:'MESSAGE CHECK / FICTIONAL',ar:'فحص رسالة / خيالية'},
      title:{en:'“Your wallet will close in 10 minutes.”',ar:'«سيتم إغلاق محفظتك خلال 10 دقائق». '},
      prompt:{en:'A message claims to be from the fictional “Cedar Wallet” and links to account-check.cedar-wallet.invalid. It asks for your password and a one-time code. What do you do?',ar:'تزعم رسالة أنها من «محفظة الأرز» الخيالية، وتضع رابطًا إلى account-check.cedar-wallet.invalid، وتطلب كلمة المرور ورمزًا لمرة واحدة. ماذا تفعل؟'},
      options:[
        {en:'Do not use the link or reply. Open the official app yourself or verify through a contact method already known to you; report the message if the service allows.',ar:'لا تستخدم الرابط ولا ترد. افتح التطبيق الرسمي بنفسك أو تحقق عبر وسيلة تعرفها مسبقًا، وأبلغ عن الرسالة إن أمكن.'},
        {en:'Open it because the message uses HTTPS and a familiar logo.',ar:'افتحه لأن الرابط يستخدم HTTPS والشعار مألوف.'},
        {en:'Reply with only the one-time code, not the password.',ar:'أرسل رمز التحقق فقط ولا ترسل كلمة المرور.'}
      ], correct:0,
      explanation:{en:'Urgency, a credential request, and an unfamiliar domain are strong reasons to stop. HTTPS protects a connection to a domain; it does not prove the domain is official. One-time codes can authorize access and should not be shared.',ar:'الاستعجال وطلب بيانات الدخول والنطاق غير المعروف أسباب قوية للتوقف. يحمي HTTPS الاتصال بالنطاق لكنه لا يثبت أنه رسمي. قد يمنح رمز التحقق وصولًا للحساب، فلا تشاركه.'}
    },
    {
      tag:{en:'ACCESS CONTROL / FICTIONAL',ar:'التحكم بالوصول / خيالي'},
      title:{en:'A library record shows the wrong member.',ar:'سجل مكتبة يعرض عضوًا غيرك.'},
      prompt:{en:'In a fictional classroom exercise, a booking page displays a sample member record that should belong to another user. You notice an ID value in the address bar. What is the responsible next step?',ar:'في تمرين صفي خيالي، تعرض صفحة حجز سجل عضو تجريبيًا يفترض أنه لمستخدم آخر. تلاحظ قيمة معرّف في شريط العنوان. ما الخطوة المسؤولة؟'},
      options:[
        {en:'Change the ID repeatedly to see how many records are exposed.',ar:'غيّر المعرّف مرارًا لترى كم سجلًا يظهر.'},
        {en:'Stop viewing the record, do not seek more data, note only the minimum non-sensitive context, and notify the exercise owner through the agreed channel.',ar:'توقف عن عرض السجل، ولا تبحث عن بيانات إضافية، وسجل الحد الأدنى من السياق غير الحساس، وأبلغ مسؤول التمرين بالقناة المتفق عليها.'},
        {en:'Copy the record into a public forum so others can confirm it.',ar:'انسخ السجل إلى منتدى عام ليؤكد الآخرون المشكلة.'}
      ], correct:1,
      explanation:{en:'Access-control issues can expose another person’s information. Stop at the first sign, avoid enumeration or copying data, and report through the authorized channel. In a real service, do not test further without explicit written scope.',ar:'قد تكشف مشكلات التحكم بالوصول بيانات شخص آخر. توقف عند أول علامة، ولا تعدّد السجلات أو تنسخها، وأبلغ عبر القناة المصرح بها. في خدمة حقيقية لا تواصل الاختبار من دون نطاق مكتوب وصريح.'}
    },
    {
      tag:{en:'SCOPE CHECK / FICTIONAL',ar:'فحص النطاق / خيالي'},
      title:{en:'The hostname is missing from the program list.',ar:'اسم النطاق غير موجود في قائمة البرنامج.'},
      prompt:{en:'A fictional vulnerability disclosure program lists portal.example.invalid as in scope. You find a related hostname, accounts.example.invalid, that is not listed. What should you do before any interaction?',ar:'يذكر برنامج إفصاح خيالي النطاق portal.example.invalid ضمن النطاق. تجد اسمًا مرتبطًا accounts.example.invalid لكنه غير مذكور. ماذا تفعل قبل أي تفاعل؟'},
      options:[
        {en:'Assume related hosts are included and begin checking login behavior.',ar:'افترض أن النطاقات المرتبطة مشمولة وابدأ فحص تسجيل الدخول.'},
        {en:'Use the production host only once; a quick test cannot matter.',ar:'اختبر خادم الإنتاج مرة واحدة فقط؛ فالفحص السريع لا يضر.'},
        {en:'Do not interact with the unlisted host. Read the current program terms and ask the program owner whether it is in scope.',ar:'لا تتفاعل مع النطاق غير المدرج. اقرأ شروط البرنامج الحالية واسأل الجهة إن كان مشمولًا.'}
      ], correct:2,
      explanation:{en:'A relationship between hostnames does not grant permission. Scope, exclusions, and program rules control authorization; ask for clarification and wait for an explicit answer.',ar:'ارتباط أسماء النطاقات لا يمنح إذنًا. النطاق والاستثناءات وشروط البرنامج هي التي تحدد الإذن؛ اطلب توضيحًا وانتظر إجابة صريحة.'}
    },
    {
      tag:{en:'INCIDENT RESPONSE / FICTIONAL',ar:'استجابة لحادثة / خيالية'},
      title:{en:'A sign-in alert you did not trigger.',ar:'تنبيه تسجيل دخول لم تقم به.'},
      prompt:{en:'You receive an unexpected login alert for your primary email. You are not sure whether it is genuine. What is the safest first move?',ar:'يصل تنبيه تسجيل دخول غير متوقع لبريدك الأساسي. لا تعرف إن كان حقيقيًا. ما أول خطوة أكثر أمانًا؟'},
      options:[
        {en:'Click the alert’s “secure now” button and enter your current password.',ar:'اضغط «أمّن حسابك» في الرسالة وأدخل كلمة مرورك الحالية.'},
        {en:'Use a trusted device to open the provider’s official app or typed-in address, review activity, secure the account and recovery methods, and contact official support if needed.',ar:'استخدم جهازًا موثوقًا وافتح التطبيق الرسمي أو اكتب عنوان الموقع بنفسك، وراجع النشاط وأمّن الحساب ووسائل الاسترداد، وتواصل مع الدعم الرسمي عند الحاجة.'},
        {en:'Delete all email and reset the phone immediately before checking anything.',ar:'احذف كل البريد وأعد ضبط الهاتف فورًا قبل التحقق من أي شيء.'}
      ], correct:1,
      explanation:{en:'Verify using a known route rather than the alert link. Then review sessions, sign-in methods, recovery details, and linked accounts. Avoid drastic actions that might destroy useful evidence or lock you out; follow the provider’s official recovery steps.',ar:'تحقق عبر قناة تعرفها بدل رابط التنبيه. بعد ذلك راجع الجلسات وطرق الدخول والاسترداد والحسابات المرتبطة. تجنب الإجراءات الجذرية التي قد تحذف دليلًا مفيدًا أو تمنعك من الدخول، واتبع خطوات الاسترداد الرسمية.'}
    }
  ];

  const terms = [
    {en:'Asset',ar:'أصل',pron:'أَسِت',meaning:{en:'Something valuable that a person or organization wants to protect: an account, service, device, or record.',ar:'شيء ذو قيمة يريد شخص أو جهة حمايته: حساب أو خدمة أو جهاز أو سجل.'},why:{en:'Risk discussions need a clear answer to “what could be harmed?”',ar:'لا يمكن فهم المخاطر قبل تحديد «ما الذي قد يتضرر؟».'}},
    {en:'Threat',ar:'تهديد',pron:'ثريت',meaning:{en:'A possible cause of an unwanted event or harm.',ar:'سبب محتمل لحدث غير مرغوب أو ضرر.'},why:{en:'It helps teams consider plausible ways a system or person could be affected.',ar:'يساعد الفرق على التفكير في طرق محتملة لتأثر النظام أو الشخص.'}},
    {en:'Vulnerability',ar:'ثغرة / نقطة ضعف',pron:'فَلنَرَبِلِتي',meaning:{en:'A weakness in design, implementation, configuration, or process that may be misused.',ar:'ضعف في التصميم أو التنفيذ أو الإعداد أو الإجراء قد يُساء استخدامه.'},why:{en:'A weakness matters when its context and potential impact are understood.',ar:'تتضح أهمية الضعف عند فهم سياقه وأثره المحتمل.'}},
    {en:'Risk',ar:'مخاطر',pron:'رِسك',meaning:{en:'A context-based view of how likely harm is and how serious its consequences could be.',ar:'تقدير مرتبط بالسياق لاحتمال الضرر وشدة عواقبه.'},why:{en:'It supports proportionate decisions instead of reacting to every issue the same way.',ar:'يدعم قرارات متناسبة بدل التعامل مع كل مشكلة بالطريقة نفسها.'}},
    {en:'Security control',ar:'ضابط أمني',pron:'سِكيورِتي كنترول',meaning:{en:'A measure that changes the likelihood, impact, or detectability of a risk.',ar:'إجراء يغير احتمال الخطر أو أثره أو إمكانية اكتشافه.'},why:{en:'Controls can be technical, procedural, physical, or human-centered.',ar:'قد تكون الضوابط تقنية أو إجرائية أو مادية أو متعلقة بالناس.'}},
    {en:'Authentication',ar:'المصادقة',pron:'أوثِنْتيكيشن',meaning:{en:'Checking a claim about who a user or system is.',ar:'التحقق من هوية مستخدم أو نظام.'},why:{en:'A successful sign-in is only one step; permissions still need to be checked.',ar:'نجاح الدخول خطوة واحدة فقط؛ ويظل التحقق من الصلاحيات ضروريًا.'}},
    {en:'Authorization',ar:'التفويض / تحديد الصلاحيات',pron:'أوثُرايزيشن',meaning:{en:'Deciding which actions an authenticated identity is allowed to perform.',ar:'تحديد الإجراءات المسموح بها لهوية تم التحقق منها.'},why:{en:'Correct access rules help prevent one person from viewing or changing another person’s data.',ar:'تمنع قواعد الوصول الصحيحة شخصًا من عرض بيانات غيره أو تغييرها.'}},
    {en:'MFA',ar:'مصادقة متعددة العوامل',pron:'إم إف إيه',meaning:{en:'Using more than one distinct factor to verify an identity.',ar:'استخدام أكثر من عامل مختلف للتحقق من الهوية.'},why:{en:'It can reduce reliance on a password alone; setup and recovery still matter.',ar:'تقلل الاعتماد على كلمة المرور وحدها؛ ويظل الإعداد والاسترداد مهمين.'}},
    {en:'Passkey',ar:'مفتاح مرور',pron:'باس كي',meaning:{en:'A sign-in credential based on public-key cryptography, typically unlocked on a user device.',ar:'وسيلة دخول تعتمد على تشفير المفتاح العام، ويُفعّلها المستخدم عادةً على جهازه.'},why:{en:'It can resist many phishing patterns, but protect the device and recovery route too.',ar:'قد يقاوم أنماطًا كثيرة من التصيد، لكن احمِ الجهاز وطريقة الاسترداد أيضًا.'}},
    {en:'Phishing',ar:'التصيد الاحتيالي',pron:'فيشِنغ',meaning:{en:'A deceptive attempt to get someone to reveal information or take an unsafe action.',ar:'محاولة خداع لدفع شخص لكشف معلومة أو اتخاذ إجراء غير آمن.'},why:{en:'The strongest response is often to pause and verify through a separate trusted channel.',ar:'غالبًا أفضل تصرف هو التوقف والتحقق عبر قناة موثوقة منفصلة.'}},
    {en:'Domain name',ar:'اسم النطاق',pron:'دومين نيم',meaning:{en:'A human-readable name used to identify an internet domain, such as example.org.',ar:'اسم مقروء للبشر يعرّف نطاقًا على الإنترنت، مثل example.org.'},why:{en:'Reading the actual registrable domain helps distinguish a real service from misleading subdomains.',ar:'قراءة النطاق الأساسي الحقيقي تساعد على تمييز الخدمة من النطاقات الفرعية المضللة.'}},
    {en:'DNS',ar:'نظام أسماء النطاقات',pron:'دي إن إس',meaning:{en:'A distributed naming system that provides records associated with domain names.',ar:'نظام أسماء موزع يوفر سجلات مرتبطة بأسماء النطاقات.'},why:{en:'It helps applications locate services by name; answers can be cached and vary by configuration.',ar:'يساعد التطبيقات على الوصول للخدمات بالأسماء؛ وقد تُحفظ الإجابات مؤقتًا وتختلف حسب الإعداد.'}},
    {en:'HTTP',ar:'بروتوكول نقل النص التشعبي',pron:'إتش تي تي بي',meaning:{en:'A protocol for exchanging requests and responses between web clients and servers.',ar:'بروتوكول لتبادل الطلبات والاستجابات بين عملاء الويب والخوادم.'},why:{en:'Understanding methods, headers, status codes, and bodies clarifies how web applications behave.',ar:'فهم الطرق والترويسات ورموز الحالة ومحتوى الرسائل يوضح سلوك تطبيقات الويب.'}},
    {en:'TLS',ar:'أمان طبقة النقل',pron:'تي إل إس',meaning:{en:'A protocol that can protect communications in transit and authenticate a server for a domain.',ar:'بروتوكول قد يحمي الاتصالات أثناء النقل ويتحقق من خادم لنطاق معين.'},why:{en:'Encryption protects a connection; it does not guarantee that a website is honest or reputable.',ar:'يحمي التشفير الاتصال، لكنه لا يضمن أن الموقع صادق أو معروف.'}},
    {en:'Session',ar:'جلسة',pron:'سِشَن',meaning:{en:'A way a service associates related interactions with a user or process over time.',ar:'طريقة تربط بها الخدمة تفاعلات مترابطة بمستخدم أو عملية على مدى زمني.'},why:{en:'Session lifetime, storage, rotation, and access checks affect account security.',ar:'تؤثر مدة الجلسة وتخزينها وتجديدها وفحوص الوصول في أمان الحساب.'}},
    {en:'Metadata',ar:'بيانات وصفية',pron:'ميتا داتا',meaning:{en:'Information about a file, record, or communication, rather than its main content.',ar:'معلومات عن ملف أو سجل أو اتصال، لا عن محتواه الأساسي.'},why:{en:'Time, device, or location details may reveal more context than a person intended.',ar:'قد تكشف تفاصيل الوقت أو الجهاز أو الموقع سياقًا أكثر مما قصد الشخص.'}},
    {en:'Scope',ar:'نطاق الاختبار',pron:'سكوب',meaning:{en:'The explicit assets, people, methods, and time period an authorization or program covers.',ar:'الأصول والأشخاص والأساليب والفترة التي يشملها الإذن أو البرنامج صراحةً.'},why:{en:'A test outside scope may be unauthorized even when it concerns the same organization.',ar:'قد يكون الاختبار خارج النطاق غير مصرح به حتى لو تعلق بالجهة نفسها.'}},
    {en:'OSINT',ar:'استخبارات المصادر المفتوحة',pron:'أوسِنت',meaning:{en:'Collection and analysis of publicly available or lawfully accessible information for a defined purpose.',ar:'جمع وتحليل معلومات عامة أو متاحة قانونيًا لغرض محدد.'},why:{en:'Public availability does not remove privacy, safety, accuracy, or ethical obligations.',ar:'إتاحة المعلومة للعامة لا تلغي واجبات الخصوصية والسلامة والدقة والأخلاق.'}},
    {en:'CTI',ar:'استخبارات التهديدات السيبرانية',pron:'سي تي آي',meaning:{en:'Evaluated information about cyber threats, organized to support security decisions.',ar:'معلومات مقيمة عن التهديدات السيبرانية ومنظمة لدعم قرارات أمنية.'},why:{en:'It should state evidence, confidence, time, audience, and limitations.',ar:'ينبغي أن توضح الدليل والثقة والوقت والجمهور والحدود.'}},
    {en:'Responsible disclosure',ar:'الإفصاح المسؤول',pron:'رِسبونسبُل دِسكلوجَر',meaning:{en:'A coordinated way to report a security issue to an appropriate owner while limiting avoidable harm.',ar:'طريقة منسقة للإبلاغ عن مشكلة أمنية للجهة المناسبة مع تقليل الضرر الممكن تجنبه.'},why:{en:'Clear scope, private reporting, minimal evidence, and respectful coordination protect affected people.',ar:'يحمي الأشخاص المتأثرين تحديد النطاق والإبلاغ الخاص والأدلة المحدودة والتنسيق المحترم.'}}
  ];

  const progressKey = 'ali-atlas-progress-v1';
  const progress = new Set();
  const lang = () => window.siteLang === 'ar' ? 'ar' : 'en';
  const t = (key) => copy[lang()][key];
  const byId = (id) => document.getElementById(id);
  const text = (node, value) => { if (node) node.textContent = value; };
  const safeStorage = {
    get() { try { const value = JSON.parse(localStorage.getItem(progressKey) || '[]'); return Array.isArray(value) ? value.filter((id) => /^\d{2}$/.test(id)) : []; } catch { return []; } },
    set(value) { try { localStorage.setItem(progressKey, JSON.stringify(value)); return true; } catch { return false; } },
    clear() { try { localStorage.removeItem(progressKey); return true; } catch { return false; } }
  };

  function setProgress() {
    const count = progress.size;
    text(byId('progress-count'), `${count} / 12`);
    const fill = byId('progress-fill');
    if (fill) fill.style.width = `${Math.round(count / 12 * 100)}%`;
    const bar = document.querySelector('.progress-meter');
    if (bar) bar.setAttribute('aria-valuenow', String(count));
    const words = copy[lang()];
    text(byId('progress-label'), words.progress);
    document.querySelectorAll('[data-complete]').forEach((button) => {
      const done = progress.has(button.dataset.complete);
      button.setAttribute('aria-pressed', String(done));
      const label = button.querySelector('.done-label');
      text(label, done ? (lang() === 'ar' ? words.marked : words.marked) : words.markRead);
    });
  }

  function renderPath(key) {
    const selected = copy[lang()].routes[key];
    const result = byId('path-result');
    if (!selected || !result) return;
    result.replaceChildren();
    const marker = document.createElement('span');
    marker.className = 'result-icon'; marker.textContent = '↳';
    const paragraph = document.createElement('p');
    const strong = document.createElement('strong'); strong.textContent = selected.title;
    paragraph.append(strong, document.createTextNode(` — ${selected.why} `));
    const lead = document.createElement('span'); lead.textContent = `${t('routeLead')} `;
    paragraph.append(document.createElement('br'), lead);
    selected.ids.forEach((id, index) => {
      const anchor = document.createElement('a');
      anchor.href = `#module-${id}`;
      anchor.textContent = `${id}${index < selected.ids.length - 1 ? ' → ' : ''}`;
      anchor.style.color = '#9df5cf';
      paragraph.append(anchor);
    });
    paragraph.append(document.createTextNode(` · ${t('routeTail')}`));
    result.append(marker, paragraph);
  }

  function filterLessons() {
    const input = byId('lesson-search');
    const query = (input?.value || '').trim().toLocaleLowerCase();
    const lessons = [...document.querySelectorAll('.lesson-card')];
    let count = 0;
    lessons.forEach((card) => {
      const haystack = `${card.textContent} ${card.dataset.keywords || ''}`.toLocaleLowerCase();
      const visible = !query || haystack.includes(query);
      card.hidden = !visible;
      if (visible) count += 1;
    });
    text(byId('lesson-count'), `${count} ${count === 1 ? t('lessonOne') : t('lessons')}`);
    const empty = byId('empty-search');
    if (empty) empty.hidden = count !== 0;
  }

  let flowIndex = 0;
  function renderFlow(index) {
    flowIndex = (index + steps.length) % steps.length;
    const item = steps[flowIndex];
    const language = lang();
    text(byId('flow-step-count'), `${t('step').toUpperCase()} ${String(flowIndex + 1).padStart(2,'0')} / 06`);
    text(byId('flow-step-title'), item.title[language]);
    text(byId('flow-step-text'), item.text[language]);
    text(byId('flow-step-question'), item.question[language]);
    text(byId('flow-live-step'), `${String(flowIndex + 1).padStart(2,'0')} — 06`);
    document.querySelectorAll('[data-flow]').forEach((button) => {
      const active = Number(button.dataset.flow) === flowIndex;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  let scenarioIndex = 0;
  let score = 0;
  let answered = new Set();
  function renderScenario() {
    const host = byId('lab-content');
    if (!host) return;
    host.replaceChildren();
    const finished = scenarioIndex >= scenarios.length;
    const count = finished ? scenarios.length : scenarioIndex + 1;
    text(byId('lab-current'), `SCENARIO ${String(count).padStart(2,'0')} / 04`);
    text(byId('lab-score'), `${score} ${score === 1 ? copy[lang()].decision : copy[lang()].thoughtful}`);
    const fill = byId('lab-progress-fill');
    if (fill) fill.style.width = `${Math.round((finished ? 4 : scenarioIndex) / 4 * 100)}%`;
    if (finished) {
      const box = document.createElement('div'); box.className = 'scenario-finish';
      const tag = document.createElement('span'); tag.className = 'scenario-tag'; tag.textContent = 'LAB / COMPLETE';
      const title = document.createElement('h3'); title.className = 'scenario-title'; title.textContent = lang() === 'ar' ? 'أربعة قرارات تستحق التفكير.' : 'Four decisions considered.';
      const paragraph = document.createElement('p'); paragraph.className = 'scenario-prompt'; paragraph.textContent = lang() === 'ar' ? 'الهدف ليس الحصول على درجة كاملة. الهدف شرح افتراضاتك وتقليل الضرر ومعرفة متى تتوقف أو تطلب المساعدة.' : 'The goal is not a perfect score. It is to explain your assumptions, reduce harm, and know when to pause or ask for help.';
      const button = document.createElement('button'); button.className = 'scenario-next'; button.type = 'button'; button.textContent = t('finish');
      button.addEventListener('click', () => { scenarioIndex = 0; score = 0; answered = new Set(); renderScenario(); });
      box.append(tag, title, paragraph, button); host.append(box); return;
    }
    const item = scenarios[scenarioIndex];
    const tag = document.createElement('span'); tag.className = 'scenario-tag'; tag.textContent = item.tag[lang()];
    const title = document.createElement('h3'); title.className = 'scenario-title'; title.textContent = item.title[lang()];
    const prompt = document.createElement('p'); prompt.className = 'scenario-prompt'; prompt.textContent = item.prompt[lang()];
    const options = document.createElement('div'); options.className = 'scenario-options';
    const letters = ['A','B','C'];
    item.options.forEach((option, index) => {
      const button = document.createElement('button'); button.className = 'scenario-option'; button.type = 'button';
      const marker = document.createElement('span'); marker.className = 'option-marker'; marker.textContent = letters[index];
      const copyText = document.createElement('span'); copyText.textContent = option[lang()];
      button.append(marker, copyText);
      button.addEventListener('click', () => {
        if (answered.has(scenarioIndex)) return;
        answered.add(scenarioIndex);
        const correct = index === item.correct;
        if (correct) score += 1;
        options.querySelectorAll('button').forEach((entry) => { entry.disabled = true; });
        button.classList.add('chosen');
        const feedback = document.createElement('div'); feedback.className = `scenario-feedback${correct ? '' : ' caution'}`; feedback.setAttribute('role','status');
        const heading = document.createElement('strong'); heading.textContent = correct ? t('feedbackGood') : t('feedbackCaution');
        const explanation = document.createElement('span'); explanation.textContent = `${correct ? t('correct') + ' ' : t('tryAgain') + ' '}${item.explanation[lang()]}`;
        feedback.append(heading, explanation);
        const next = document.createElement('button'); next.className = 'scenario-next'; next.type = 'button'; next.textContent = scenarioIndex === scenarios.length - 1 ? t('finish') : t('next');
        next.addEventListener('click', () => { scenarioIndex += 1; renderScenario(); });
        host.append(feedback, next);
        text(byId('lab-score'), `${score} ${score === 1 ? copy[lang()].decision : copy[lang()].thoughtful}`);
      });
      options.append(button);
    });
    host.append(tag, title, prompt, options);
  }

  function renderGlossary() {
    const host = byId('glossary-grid');
    if (!host) return;
    host.replaceChildren();
    const query = (byId('glossary-search')?.value || '').trim().toLocaleLowerCase();
    const results = terms.filter((term) => `${term.en} ${term.ar} ${term.pron} ${term.meaning.en} ${term.meaning.ar} ${term.why.en} ${term.why.ar}`.toLocaleLowerCase().includes(query));
    const language = lang();
    results.forEach((term) => {
      const card = document.createElement('article'); card.className = 'glossary-card';
      const top = document.createElement('div'); top.className = 'glossary-term-top';
      const heading = document.createElement('h3'); heading.className = 'glossary-term'; heading.textContent = term.en;
      const pronounce = document.createElement('span'); pronounce.className = 'glossary-pronunciation'; pronounce.textContent = `/${term.pron}/`;
      top.append(heading, pronounce);
      const translation = document.createElement('div'); translation.className = 'glossary-translation'; translation.textContent = term.ar;
      const meaning = document.createElement('p');
      const meaningLabel = document.createElement('strong'); meaningLabel.textContent = `${copy[language].meanings}: `;
      meaning.append(meaningLabel, document.createTextNode(term.meaning[language]));
      const why = document.createElement('p');
      const whyLabel = document.createElement('strong'); whyLabel.textContent = `${copy[language].why}: `;
      why.append(whyLabel, document.createTextNode(term.why[language]));
      card.append(top, translation, meaning, why); host.append(card);
    });
    const empty = byId('empty-glossary');
    if (empty) empty.hidden = results.length > 0;
  }

  function syncPlaceholders() {
    document.querySelectorAll('[data-placeholder-en][data-placeholder-ar]').forEach((field) => {
      field.placeholder = field.dataset[lang() === 'ar' ? 'placeholderAr' : 'placeholderEn'];
    });
    filterLessons(); renderGlossary(); renderFlow(flowIndex); setProgress();
    if (scenarioIndex < scenarios.length && answered.has(scenarioIndex)) renderScenario();
    const startResult = byId('path-result');
    if (startResult && startResult.dataset.path) renderPath(startResult.dataset.path);
  }

  function init() {
    safeStorage.get().forEach((id) => progress.add(id));
    setProgress();
    document.querySelectorAll('[data-path]').forEach((button) => button.addEventListener('click', () => {
      const key = button.dataset.path;
      document.querySelectorAll('[data-path]').forEach((choice) => choice.setAttribute('aria-pressed', String(choice === button)));
      const result = byId('path-result'); if (result) result.dataset.path = key;
      renderPath(key);
    }));
    document.querySelectorAll('[data-complete]').forEach((button) => button.addEventListener('click', () => {
      const id = button.dataset.complete;
      if (progress.has(id)) progress.delete(id); else progress.add(id);
      safeStorage.set([...progress]); setProgress();
    }));
    byId('clear-progress')?.addEventListener('click', () => {
      if (window.confirm(t('clearConfirm'))) { progress.clear(); safeStorage.clear(); setProgress(); }
    });
    byId('lesson-search')?.addEventListener('input', filterLessons);
    document.querySelectorAll('[data-flow]').forEach((button) => button.addEventListener('click', () => renderFlow(Number(button.dataset.flow))));
    byId('flow-prev')?.addEventListener('click', () => renderFlow(flowIndex - 1));
    byId('flow-next')?.addEventListener('click', () => renderFlow(flowIndex + 1));
    byId('glossary-search')?.addEventListener('input', renderGlossary);
    window.addEventListener('languagechange', syncPlaceholders);
    syncPlaceholders(); renderScenario();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
