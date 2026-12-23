(() => {
  'use strict';

  const copy = {
    en: {
      routeStart: 'Choose a question to see the lessons that fit it. You can switch routes whenever you like.',
      routeLead: 'Suggested lessons',
      routeTail: 'Open any lesson directly, or start with the first one.',
      routeResult: 'Suggested learning route', routeBenefit: 'What this lesson helps you understand',
      routePrerequisites: 'Useful background', noPrerequisites: 'No prior lesson is needed.',
      routeOptional: 'These are recommendations, not entry requirements.', routeNext: 'How it leads to the next lesson',
      routeBegin: 'Start with the first lesson', routeChange: 'Choose another route at any time.',
      routes: {
        protect: { title: 'Account and digital-life protection', ids: ['03','04','07','11'], why: 'Start with account security, then learn how deception targets it, review what your data can reveal, and consider how to respond when an alert or problem appears.' },
        understand: { title: 'How networks and the web work', ids: ['01','05','06','02'], why: 'Begin with the core ideas, trace a request from a domain name to a web service, and use that model to reason about risk.' },
        test: { title: 'Understanding weaknesses and authorized testing', ids: ['01','02','05','06','08','09'], why: 'First understand the system and its risks. Then study access control and the limits of authorized testing.' },
        investigate: { title: 'Researching threats and evidence', ids: ['01','02','03','04','07','10','11'], why: 'Begin with assets and risk, then consider accounts, deception, and privacy before evaluating information and responding to what it reveals.' }
      },
      lessons: 'lessons', lessonOne: 'lesson', noLessons: 'No lesson matched. Try a broader term or search in Arabic or English.',
      markRead: 'Click to mark complete (saved locally in this browser)', marked: 'Completed (saved locally in this browser)', progress: 'lessons marked', clearConfirm: 'Clear all lesson progress saved locally in this browser?',
      step: 'STEP', securityQuestion: 'SECURITY QUESTION', thoughtful: 'thoughtful decisions', decision: 'decision', choose: 'Choose the option that best protects people and respects permission.',
      feedbackGood: 'Reasoning feedback · answers are not saved and disappear when you leave or reload this page', feedbackCaution: 'Reasoning feedback · answers are not saved and disappear when you leave or reload this page', next: 'Next scenario →', finish: 'Restart the scenarios', finishedTitle: 'Four decisions considered.', finishedText: 'The goal is not a perfect score. It is to explain your assumptions, reduce harm, and know when to pause or ask for help. Scenario answers are not saved and are lost when you leave or reload this page.', correct: 'This is the most responsible next step in the scenario.', tryAgain: 'This option creates avoidable risk. Review the scope, the people affected, and whether a trusted channel exists.',
      meanings: 'Meaning', why: 'Why it matters', noTerms: 'No term matched. Try a shorter query.'
    },
    ar: {
      routeStart: 'اختر السؤال الأقرب إلى اهتمامك لعرض الدروس المناسبة. يمكنك الانتقال إلى مسار آخر متى شئت.',
      routeLead: 'الدروس المقترحة',
      routeTail: 'افتح أي درس مباشرة، أو ابدأ بالدرس الأول.',
      routeResult: 'مسار التعلم المقترح', routeBenefit: 'ما الذي ستفهمه من هذا الدرس؟',
      routePrerequisites: 'معرفة سابقة مفيدة', noPrerequisites: 'لا يلزمك درس سابق.',
      routeOptional: 'هذه توصيات تساعد على الفهم، وليست شروطًا للبدء.', routeNext: 'كيف يمهّد للدرس التالي',
      routeBegin: 'ابدأ بالدرس الأول', routeChange: 'يمكنك اختيار مسار آخر في أي وقت.',
      routes: {
        protect: { title: 'حماية الحسابات والحياة الرقمية', ids: ['03','04','07','11'], why: 'ابدأ بتأمين حساباتك، ثم تعرّف إلى الخداع الذي يستهدفها، وراجع ما تكشفه بياناتك، وتعلّم كيف تتصرف عند ظهور تنبيه أو مشكلة.' },
        understand: { title: 'فهم الشبكات والويب', ids: ['01','05','06','02'], why: 'ابدأ بالمفاهيم الأساسية، ثم تتبّع انتقال الطلب من اسم النطاق إلى خدمة الويب، واستخدم هذا الفهم لتقدير المخاطر.' },
        test: { title: 'فهم نقاط الضعف واختبارها بإذن', ids: ['01','02','05','06','08','09'], why: 'افهم مكونات النظام والمخاطر أولًا، ثم تعرّف إلى التحكم بالوصول وحدود الاختبار المصرح به.' },
        investigate: { title: 'البحث في التهديدات والأدلة', ids: ['01','02','03','04','07','10','11'], why: 'ابدأ بتحديد الأصول والمخاطر، ثم راجع الحسابات وأساليب الخداع والخصوصية قبل تقييم المعلومات والاستجابة لما تكشفه.' }
      },
      lessons: 'دروس', lessonOne: 'درس', noLessons: 'لم نعثر على درس يطابق بحثك. جرّب كلمة أوسع أو ابحث بالعربية أو الإنجليزية.',
      markRead: 'اضغط على الزر بنفسك لتعليم الدرس كمكتمل (يُحفظ محليًا في هذا المتصفح)', marked: 'مكتمل (محفوظ محليًا في هذا المتصفح)', progress: 'درسًا مكتملًا', clearConfirm: 'هل تريد مسح التقدم المحفوظ للدروس محليًا في هذا المتصفح؟',
      step: 'الخطوة', securityQuestion: 'سؤال أمني', thoughtful: 'قرارات مدروسة', decision: 'قرار', choose: 'اختر التصرف الذي يحمي الناس ويحترم حدود الإذن.',
      feedbackGood: 'تغذية راجعة للتفكير · لا تُحفظ الإجابات وتختفي عند مغادرة الصفحة أو إعادة تحميلها', feedbackCaution: 'تغذية راجعة للتفكير · لا تُحفظ الإجابات وتختفي عند مغادرة الصفحة أو إعادة تحميلها', next: 'السيناريو التالي ←', finish: 'أعد السيناريوهات', finishedTitle: 'أربعة قرارات تستحق التفكير.', finishedText: 'لا يهم أن تحقق درجة كاملة. اشرح افتراضاتك، وقلّل الضرر، واعرف متى تتوقف أو تطلب المساعدة. لا تُحفظ إجابات السيناريوهات وتُفقد عند مغادرة هذه الصفحة أو إعادة تحميلها.', correct: 'هذا هو التصرف الأكثر مسؤولية في هذا الموقف.', tryAgain: 'هذا الخيار يخلق مخاطر يمكن تجنبها. راجع النطاق والأشخاص المتأثرين وإمكانية التحقق بقناة موثوقة.',
      meanings: 'المعنى', why: 'لماذا يهم', noTerms: 'لم نعثر على مصطلح. جرّب كلمة أقصر.'
    }
  };

  const lessonPrerequisites = {
    '01': [], '02': ['01'], '03': [], '04': ['03'], '05': ['01'], '06': ['05'],
    '07': ['03'], '08': ['01','02','06'], '09': ['01','02','06','08'],
    '10': ['01','02','07'], '11': ['03','04','07'], '12': ['01','02','06','08','10','11']
  };

  const pathTransitions = {
    protect: {
      en: ['Account safeguards help you recognize when a message is trying to bypass them.', 'Once you know what an attacker may seek, review the information your accounts and devices can reveal.', 'Privacy habits give you a sound starting point for handling an unexpected warning or incident.'],
      ar: ['بعد تعلّم حماية الحساب، تعرّف إلى الرسائل التي تحاول تجاوز هذه الحماية.', 'معرفة ما قد يستهدفه المحتال تساعدك على مراجعة المعلومات التي تكشفها حساباتك وأجهزتك.', 'تمنحك عادات الخصوصية أساسًا مناسبًا للتصرف عند ظهور تنبيه أو حادثة.']
    },
    understand: {
      en: ['The overview gives context for how a domain name helps locate a service.', 'Once DNS resolves a name, follow how the browser connects and sends its request.', 'With the request path in view, identify assets, threats, weaknesses, and possible impact.'],
      ar: ['تضعك الصورة العامة في سياق فهم دور اسم النطاق في الوصول إلى الخدمة.', 'بعد تعرّف كيفية العثور على عنوان الخدمة عبر DNS، تتبّع اتصال المتصفح وطلبه.', 'بعد فهم مسار الطلب، اربط الأصول بالتهديدات ونقاط الضعف والأثر المحتمل.']
    },
    test: {
      en: ['Risk concepts help you ask what a weakness could affect before looking at a system component.', 'DNS and network basics explain where a browser sends a request.', 'Tracing that request shows where the service should apply its rules.', 'The request path makes it easier to locate where permissions must be checked.', 'Once you understand access control, learn what written authorization allows—and what it does not.'],
      ar: ['يساعدك فهم المخاطر على تحديد ما قد يتأثر قبل دراسة مكونات النظام.', 'توضح أساسيات DNS والشبكات الوجهة التي يرسل إليها المتصفح طلبه.', 'يكشف تتبّع الطلب الموضع الذي ينبغي أن تطبّق فيه الخدمة قواعدها.', 'يساعدك فهم مسار الطلب على تحديد الموضع الذي يجب أن تُفحص فيه الصلاحيات.', 'بعد فهم التحكم بالوصول، تعرّف إلى ما يسمح به الإذن المكتوب وما لا يشمله.']
    },
    investigate: {
      en: ['Risk analysis helps frame why account and identity information may matter.', 'Account protection provides context for recognizing attempts to manipulate a person.', 'Recognizing those tactics leads naturally to a closer look at privacy and data trails.', 'Privacy boundaries help you decide what information is necessary to collect and share.', 'With the scope of information clear, evaluate sources and separate evidence from inference.', 'A careful assessment can then support a proportionate response.'],
      ar: ['يساعدك فهم المخاطر على إدراك أهمية حماية الحسابات والهوية.', 'تمنحك حماية الحسابات سياقًا للتعرف إلى محاولات التأثير على المستخدم.', 'بعد معرفة أساليب الخداع، راجع أثر بياناتك وحدود الخصوصية.', 'تساعدك معرفة حدود الخصوصية على تقرير ما يلزم جمعه أو مشاركته.', 'بعد تحديد ما تحتاج إليه من معلومات، قيّم المصادر وافصل الدليل عن الاستنتاج.', 'يساعدك التقييم المنضبط على اختيار استجابة متناسبة.']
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
    {en:'Risk',ar:'المخاطر',pron:'رِسك',meaning:{en:'A context-based view of how likely harm is and how serious its consequences could be.',ar:'تقدير مرتبط بالسياق لاحتمال الضرر وشدة عواقبه.'},why:{en:'It supports proportionate decisions instead of reacting to every issue the same way.',ar:'يدعم قرارات متناسبة بدل التعامل مع كل مشكلة بالطريقة نفسها.'}},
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

  function lessonTitle(id, language) {
    const heading = document.querySelector(`#module-${id} .lesson-main h3`);
    return heading?.dataset[language] || heading?.textContent?.trim() || id;
  }

  function openLesson(id) {
    const card = byId(`module-${id}`);
    if (!card) return;
    if (card.hidden) {
      const search = byId('lesson-search');
      if (search) { search.value = ''; filterLessons(); }
    }
    const details = card.querySelector('.lesson-main > details');
    if (details) details.open = true;
  }

  function lessonLink(id, language, className = '') {
    const anchor = document.createElement('a');
    anchor.href = `#module-${id}`;
    anchor.className = className;
    anchor.textContent = lessonTitle(id, language);
    anchor.addEventListener('click', () => openLesson(id));
    return anchor;
  }

  function renderPath(key) {
    const language = lang();
    const selected = copy[language].routes[key];
    const result = byId('path-result');
    if (!selected || !result) return;
    result.replaceChildren();
    result.dataset.path = key;
    result.setAttribute('aria-label', t('routeResult'));

    const header = document.createElement('div'); header.className = 'path-result-heading';
    const marker = document.createElement('span'); marker.className = 'result-icon'; marker.textContent = '↳';
    const headingGroup = document.createElement('div');
    const eyebrow = document.createElement('span'); eyebrow.className = 'path-result-label'; eyebrow.textContent = t('routeResult');
    const title = document.createElement('h3'); title.className = 'path-result-title'; title.textContent = selected.title;
    const why = document.createElement('p'); why.className = 'path-result-why'; why.textContent = selected.why;
    headingGroup.append(eyebrow, title, why); header.append(marker, headingGroup); result.append(header);

    const list = document.createElement('ol'); list.className = 'path-step-list';
    const notes = new Map((window.ATLAS_LESSON_NOTES || []).map((note) => [String(note.id).padStart(2, '0'), note]));
    selected.ids.forEach((id, index) => {
      const item = document.createElement('li'); item.className = 'path-step'; item.dataset.module = id;
      const number = document.createElement('span'); number.className = 'path-step-number'; number.textContent = String(index + 1).padStart(2, '0');
      const body = document.createElement('div'); body.className = 'path-step-body';
      const link = lessonLink(id, language, 'path-lesson-link');
      const benefitLabel = document.createElement('strong'); benefitLabel.className = 'path-field-label'; benefitLabel.textContent = t('routeBenefit');
      const benefit = document.createElement('p'); benefit.className = 'path-benefit';
      const note = notes.get(id);
      benefit.textContent = note?.[`walkthrough_${language}`] || '';

      const prerequisites = document.createElement('p'); prerequisites.className = 'path-prerequisites';
      const prerequisiteLabel = document.createElement('strong'); prerequisiteLabel.className = 'path-field-label';
      prerequisiteLabel.textContent = `${t('routePrerequisites')}: `;
      prerequisites.append(prerequisiteLabel);
      const prerequisiteIds = lessonPrerequisites[id] || [];
      if (prerequisiteIds.length) {
        prerequisiteIds.forEach((required, requiredIndex) => {
          prerequisites.append(lessonLink(required, language, 'path-prerequisite-link'));
          if (requiredIndex < prerequisiteIds.length - 1) prerequisites.append(document.createTextNode(' · '));
        });
        const optional = document.createElement('span'); optional.className = 'path-optional';
        optional.textContent = ` (${t('routeOptional')})`; prerequisites.append(optional);
      } else {
        prerequisites.append(document.createTextNode(t('noPrerequisites')));
      }
      body.append(link, benefitLabel, benefit, prerequisites);
      item.append(number, body); list.append(item);

      const transitionText = pathTransitions[key]?.[language]?.[index];
      if (transitionText) {
        const transition = document.createElement('li'); transition.className = 'path-transition';
        const transitionLabel = document.createElement('strong'); transitionLabel.textContent = `${t('routeNext')}: `;
        transition.append(transitionLabel, document.createTextNode(transitionText)); list.append(transition);
      }
    });
    result.append(list);

    const footer = document.createElement('div'); footer.className = 'path-result-footer';
    const start = document.createElement('a'); start.className = 'atlas-button bright path-start';
    start.href = `#module-${selected.ids[0]}`;
    start.addEventListener('click', () => openLesson(selected.ids[0]));
    start.append(document.createTextNode(`${t('routeBegin')}: `), document.createTextNode(lessonTitle(selected.ids[0], language)));
    const change = document.createElement('span'); change.className = 'path-change-note'; change.textContent = t('routeChange');
    footer.append(start, change); result.append(footer);

    if (window.matchMedia('(max-width: 700px)').matches) {
      window.requestAnimationFrame(() => {
        const rect = result.getBoundingClientRect();
        if (rect.bottom > window.innerHeight || rect.top < 0) {
          const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          result.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
        }
      });
    }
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
  let scenarioAnswers = new Map();
  function renderScenario(focusMode = null) {
    const host = byId('lab-content');
    if (!host) return;
    host.replaceChildren();
    const finished = scenarioIndex >= scenarios.length;
    const count = finished ? scenarios.length : scenarioIndex + 1;
    const formattedCount = String(count).padStart(2, '0');
    const formattedTotal = String(scenarios.length).padStart(2, '0');
    const scenarioStatus = lang() === 'ar'
      ? `السيناريو ${formattedCount} من ${formattedTotal}`
      : `SCENARIO ${formattedCount} / ${formattedTotal}`;
    text(byId('lab-current'), scenarioStatus);
    text(byId('lab-score'), `${score} ${score === 1 ? copy[lang()].decision : copy[lang()].thoughtful}`);
    const fill = byId('lab-progress-fill');
    if (fill) fill.style.width = `${Math.round((finished ? 4 : scenarioIndex) / 4 * 100)}%`;
    if (finished) {
      const box = document.createElement('div'); box.className = 'scenario-finish';
      const tag = document.createElement('span'); tag.className = 'scenario-tag'; tag.textContent = 'LAB / COMPLETE';
      const title = document.createElement('h3'); title.className = 'scenario-title'; title.tabIndex = -1; title.textContent = t('finishedTitle');
      const paragraph = document.createElement('p'); paragraph.className = 'scenario-prompt'; paragraph.textContent = t('finishedText');
      const button = document.createElement('button'); button.className = 'scenario-next'; button.type = 'button'; button.textContent = t('finish');
      button.addEventListener('click', () => { scenarioIndex = 0; score = 0; scenarioAnswers = new Map(); renderScenario('title'); });
      box.append(tag, title, paragraph, button); host.append(box);
      if (focusMode === 'title') title.focus({ preventScroll: true });
      return;
    }
    const item = scenarios[scenarioIndex];
    const selected = scenarioAnswers.get(scenarioIndex);
    const tag = document.createElement('span'); tag.className = 'scenario-tag'; tag.textContent = item.tag[lang()];
    const title = document.createElement('h3'); title.className = 'scenario-title'; title.tabIndex = -1; title.textContent = item.title[lang()];
    const prompt = document.createElement('p'); prompt.className = 'scenario-prompt'; prompt.textContent = item.prompt[lang()];
    const options = document.createElement('div'); options.className = 'scenario-options';
    options.setAttribute('role', 'group');
    options.setAttribute('aria-label', t('choose'));
    const letters = ['A','B','C'];
    item.options.forEach((option, index) => {
      const button = document.createElement('button'); button.className = 'scenario-option'; button.type = 'button';
      button.setAttribute('aria-pressed', String(index === selected));
      if (index === selected) button.classList.add('chosen');
      const marker = document.createElement('span'); marker.className = 'option-marker'; marker.textContent = letters[index];
      const copyText = document.createElement('span'); copyText.textContent = option[lang()];
      button.append(marker, copyText);
      button.addEventListener('click', () => {
        scenarioAnswers.set(scenarioIndex, index);
        score = [...scenarioAnswers].filter(([number, answer]) => answer === scenarios[number].correct).length;
        renderScenario('answer');
      });
      options.append(button);
    });
    host.append(tag, title, prompt, options);
    if (selected !== undefined) {
      const correct = selected === item.correct;
      const feedback = document.createElement('div'); feedback.className = `scenario-feedback${correct ? '' : ' caution'}`; feedback.setAttribute('role','status');
      const heading = document.createElement('strong'); heading.textContent = correct ? t('feedbackGood') : t('feedbackCaution');
      const explanation = document.createElement('span'); explanation.textContent = `${correct ? t('correct') + ' ' : t('tryAgain') + ' '}${item.explanation[lang()]}`;
      feedback.append(heading, explanation);
      const next = document.createElement('button'); next.className = 'scenario-next'; next.type = 'button'; next.textContent = scenarioIndex === scenarios.length - 1 ? t('finish') : t('next');
      next.addEventListener('click', () => { scenarioIndex += 1; renderScenario('title'); });
      host.append(feedback, next);
    }
    if (focusMode === 'answer' && selected !== undefined) {
      options.querySelectorAll('button')[selected]?.focus({ preventScroll: true });
    } else if (focusMode === 'title') {
      title.focus({ preventScroll: true });
    }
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
    filterLessons(); renderGlossary(); renderFlow(flowIndex); setProgress(); renderScenario();
    const startResult = byId('path-result');
    if (startResult && startResult.dataset.path) renderPath(startResult.dataset.path);
  }

  function init() {
    safeStorage.get().forEach((id) => progress.add(id));
    setProgress();
    document.querySelectorAll('.path-choice').forEach((button) => button.addEventListener('click', () => {
      const key = button.dataset.path;
      document.querySelectorAll('.path-choice').forEach((choice) => choice.setAttribute('aria-pressed', String(choice === button)));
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
    window.addEventListener('hashchange', () => {
      const module = window.location.hash.match(/^#module-(\d{2})$/);
      if (module) openLesson(module[1]);
    });
    window.addEventListener('languagechange', syncPlaceholders);
    syncPlaceholders(); renderScenario();
    const initialModule = window.location.hash.match(/^#module-(\d{2})$/);
    if (initialModule) openLesson(initialModule[1]);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
