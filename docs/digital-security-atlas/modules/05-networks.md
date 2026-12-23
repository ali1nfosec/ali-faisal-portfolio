# 05 — Networks: names, routes & conversations / الشبكات: أسماء ومسارات ومحادثات

**Stage:** 02 · Systems foundations
**Guiding question:** How does a name become a request that can travel?

## Core idea

DNS returns records associated with names, and a resolver may answer from a valid cache or query a name server. IP addressing and packet delivery help data reach a destination, but do not guarantee application success. TCP provides a reliable, ordered byte stream; UDP sends datagrams without TCP’s built-in delivery guarantees, though an application or higher-level protocol can add its own mechanisms. TLS can protect a connection and authenticate a server for a domain when certificate validation succeeds; HTTPS is HTTP used over TLS. Neither transport success nor encryption establishes that the application’s response or content is correct. A home router commonly connects local devices to an internet provider; features and update processes vary by model.

يعيد DNS سجلات مرتبطة بالأسماء، وقد يجيب المحلّل من ذاكرة مؤقتة ما زال سجلها صالحًا أو يستعلم من خادم أسماء. تساعد عنونة IP ونقل الرزم البيانات على بلوغ وجهة، لكنهما لا يضمنان نجاح التطبيق. يقدم TCP تدفق بايتات مرتبًا وموثوقًا؛ ويرسل UDP مخططات بيانات من دون ضمانات التسليم المدمجة في TCP، مع إمكان إضافة آليات في التطبيق أو بروتوكول أعلى. يستطيع TLS حماية الاتصال ومصادقة الخادم للنطاق عند نجاح التحقق من الشهادة؛ ويستخدم HTTPS بروتوكول HTTP فوق TLS. لا يثبت نجاح النقل أو التشفير أن استجابة التطبيق أو محتواه صحيح. ويربط راوتر المنزل عادةً الأجهزة بمزود الإنترنت؛ وتختلف خصائصه وتحديثاته حسب الطراز.

## Guided practice

Explain a fictional request path aloud: a person enters a domain name, a resolver finds relevant records, the device communicates through networks, and an application handles the request. Add a note that caching and protocol versions can change the details.

For a router you own, read the manufacturer’s current manual before reviewing its administrator password, firmware updates, guest network, and Wi‑Fi security options. Do not scan other networks.

## Reflection

What does “reliable delivery” mean at the transport layer, and what does it not tell us about the application’s response?

## References

[RFC 1034: DNS concepts](https://www.rfc-editor.org/rfc/rfc1034.html) · [RFC 1122: communication layers](https://www.rfc-editor.org/rfc/rfc1122.html) · [RFC 9293: TCP](https://www.rfc-editor.org/rfc/rfc9293.html) · [MDN: HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)

## Lesson enrichment / تعميق الدرس

### How it works / كيف تعمل الفكرة

**العربية:** قد يجيب محلّل DNS من الذاكرة المؤقتة ما دام السجل المرتبط بالاسم صالحًا؛ وإلا فقد يحتاج إلى الاستعلام من خادم أسماء. قد يختصر التخزين المؤقت استعلامًا، لكنه لا يحفظ صفحة الموقع ولا يضمن توافر الخدمة.

**English:** A DNS resolver may answer from cache while the relevant record remains valid; otherwise, it may need to query a name server. Caching can avoid a lookup, but does not store the website page or guarantee that the service is available.

### Fictional example / مثال افتراضي

**العربية:** مثال افتراضي: يفتح طالب بوابة المدرسة على هاتفه، ثم يعود إليها بعد دقائق. إذا كان المحلّل الذي يستخدمه ما يزال يحتفظ بسجل عنوان صالح، فقد يجيب من الذاكرة بدل طلب السجل من خادم أسماء. هذا لا يعني أن صفحة البوابة محفوظة على الهاتف أو أن الاتصال بالخدمة غير مطلوب.

**English:** Fictional example: A student opens the school portal on a phone, then returns a few minutes later. If the resolver in use still has a valid address record, it may answer from cache instead of asking a name server. This does not mean the portal page is stored on the phone or that a connection to the service is unnecessary.

### Try it / تطبيق آمن

**العربية:** تتبّع ذهنيًا زيارة موقع: اسم النطاق ← محلّل DNS (وقد يجيب من الذاكرة المؤقتة) ← عنوان IP ← اتصال التطبيق بالخدمة وطلبه. حدّد ما يجيب عن سؤال «أين الخدمة؟» وما ينقل طلب التطبيق. لا تستنتج من هذا المسار أن سجلًا بعينه مخزّن فعليًا في جهازك.

**English:** Mentally trace a website visit: domain name → DNS resolver (which may answer from cache) → IP address → the application’s connection and request. Identify which step answers “where is the service?” and which carries the application’s request. This model does not establish that a particular record is actually cached on your device.

### Common mix-up / التباس شائع

**العربية:** قد تختصر ذاكرة DNS البحث عن سجل الاسم، لكنها لا تحفظ صفحة الموقع. كذلك تعني موثوقية TCP ترتيب تدفق البيانات وتسليمها وفق آليته، ولا تثبت توافر الخدمة أو فهم التطبيق للطلب أو صحة النتيجة. أما UDP فلا يتضمن ضمانات تسليم TCP نفسها، وقد تضيف الطبقات الأعلى آليات أخرى.

**English:** DNS caching can avoid another lookup for a name record, but it does not store the webpage. TCP’s reliability concerns delivery and ordering of its byte stream; it does not prove that a service is available, that an application understood a request, or that the result is correct. UDP lacks TCP’s built-in delivery guarantees, though higher layers may add mechanisms of their own.

### Quick check / سؤال سريع

**العربية:** فتحت بوابة المدرسة مرة أخرى بعد دقائق، وما زال سجل عنوانها صالحًا في ذاكرة محلّل DNS. ما الأرجح؟

A. يجيب المحلّل بالسجل المحفوظ دون استعلام جديد إلى خادم أسماء بعيد.
B. يرسل الراوتر صفحة الموقع كاملة من ذاكرته.
C. ينشئ DNS عنوان IP جديدًا عند كل فتح.

**English:** You reopen the school portal a few minutes later, and its address record is still valid in the DNS resolver's cache. What is most likely?

A. The resolver answers with the saved record without a new query to a remote name server.
B. The router sends the entire webpage from its cache.
C. DNS creates a new IP address every time the site opens.

**Answer / الإجابة:** A. يستطيع المحلّل استخدام السجل المخزّن ما دام صالحًا، بدل طلبه مجددًا من خادم أسماء. بعد ذلك يظل على التطبيق الاتصال بالخدمة عبر عنوان الشبكة لجلب المحتوى؛ فذاكرة DNS لا تخزّن الصفحة.

**Feedback:** The resolver can use the cached record while it remains valid instead of asking a name server again. The application still needs to connect to the service at its network address to fetch the content; DNS caching does not store the page.

### Selected reference / المرجع المختار

**RFC 1034: Domain Names — Concepts and Facilities** — Paul Mockapetris / RFC Editor

- **Type / النوع:** وثيقة تقنية / Technical document
- **Why it supports this lesson / صلته بالدرس:** اخترت RFC 1034 لأنه يشرح وظيفة محلّل DNS، ويذكر أن الإجابة من الذاكرة المؤقتة تقلل تأخير الشبكة والضغط على خوادم الأسماء؛ وهذا يسند مباشرة فكرة الإضافة.
- **English:** RFC 1034 directly explains the DNS resolver and notes that answering from cache reduces network delay and name-server load, which supports the lesson's added concept.
- **Last directly checked / آخر تحقق مباشر:** 2026-12-12
- **Link:** [https://www.rfc-editor.org/rfc/rfc1034.html](https://www.rfc-editor.org/rfc/rfc1034.html)
