# 05 — Networks: names, routes & conversations / الشبكات: أسماء ومسارات ومحادثات

**Stage:** 02 · Systems foundations
**Guiding question:** How does a name become a request that can travel?

## Core idea

DNS returns records associated with names. IP provides addressing and packet delivery, not guaranteed application success. TCP offers a reliable ordered byte stream; UDP sends datagrams without TCP’s built-in delivery guarantees. These are different layers and trade-offs. A home router commonly connects local devices to an internet provider; its interfaces, supported features, and update process vary by model.

يعيد DNS سجلات مرتبطة بالأسماء. ويوفر IP عنونة ونقلًا للرزم، لكنه لا يضمن نجاح التطبيق. يقدم TCP تدفق بايتات مرتبًا وموثوقًا، بينما يرسل UDP رزمًا دون ضمانات TCP نفسها. هذه طبقات ومفاضلات مختلفة. ويربط راوتر المنزل الأجهزة بمزود الإنترنت عادةً؛ وتختلف واجهاته وخصائصه وتحديثاته حسب الطراز.

## Guided practice

Explain a fictional request path aloud: a person enters a domain name, a resolver finds relevant records, the device communicates through networks, and an application handles the request. Add a note that caching and protocol versions can change the details.

For a router you own, read the manufacturer’s current manual before reviewing its administrator password, firmware updates, guest network, and Wi‑Fi security options. Do not scan other networks.

## Reflection

What does “reliable delivery” mean at the transport layer, and what does it not tell us about the application’s response?

## References

[RFC 1034: DNS concepts](https://www.rfc-editor.org/rfc/rfc1034.html) · [RFC 1122: communication layers](https://www.rfc-editor.org/rfc/rfc1122.html) · [RFC 9293: TCP](https://www.rfc-editor.org/rfc/rfc9293.html) · [MDN: HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)

## Lesson enrichment / تعميق الدرس

### How it works / كيف تعمل الفكرة

**العربية:** قد يجد محلّل DNS سجل الاسم في ذاكرته المؤقتة، فلا يحتاج إلى طلبه مجددًا من خادم أسماء بعيد. يحتفظ بالسجل للمدة المحددة في بياناته؛ وبعد انتهائها قد يستعلم عنه من جديد. هذا يسرّع العثور على العنوان ويخفف الطلبات، لكنه لا يخزّن صفحة الموقع نفسها.

**English:** A DNS resolver may find a name record in its cache, so it does not need to ask a remote name server again. It keeps the record for the period specified in its data; after that, it may look it up again. This speeds up address lookup and reduces queries, but it does not store the website itself.

### Fictional example / مثال افتراضي

**العربية:** مثال افتراضي: يفتح طالب بوابة المدرسة على هاتفه، ثم يعود إليها بعد دقائق. إذا بقي سجل عنوانها في ذاكرة محلّل DNS، فقد يُعثر على العنوان من الذاكرة بدل إجراء الاستعلام من جديد.

**English:** Fictional example: A student opens the school portal on a phone, then returns to it a few minutes later. If the DNS resolver still has the address record cached, it may retrieve the address from memory instead of making the lookup again.

### Try it / تطبيق آمن

**العربية:** تدرّب ذهنيًا على مسار فتح موقع: اسم النطاق ← محلّل DNS (قد يجيب من الذاكرة المؤقتة) ← عنوان IP ← طلب التطبيق. حدّد أين يمكن للذاكرة أن تختصر استعلامًا، وأين يبدأ طلب صفحة الموقع.

**English:** Mentally trace a website visit: domain name ← DNS resolver (which may answer from its cache) ← IP address ← application request. Identify where the cache can avoid a lookup and where the request for the webpage begins.

### Common mix-up / التباس شائع

**العربية:** قد يُظن أن ذاكرة DNS تحفظ الموقع لفتحه دون اتصال. هي تحفظ سجلات أسماء وعناوين مؤقتًا؛ أما جلب محتوى الموقع فيأتي عبر اتصال التطبيق بالخادم.

**English:** A common misconception is that the DNS cache saves a website for offline use. It temporarily stores name records, while the application fetches the site's content through a connection to the server.

### Quick check / سؤال سريع

**العربية:** فتحت بوابة المدرسة مرة أخرى بعد دقائق، وما زال سجل عنوانها صالحًا في ذاكرة محلّل DNS. ما الأرجح؟

A. يجيب المحلّل بالسجل المحفوظ دون استعلام جديد إلى خادم أسماء بعيد.
B. يرسل الراوتر صفحة الموقع كاملة من ذاكرته.
C. ينشئ DNS عنوان IP جديدًا عند كل فتح.

**English:** You reopen the school portal a few minutes later, and its address record is still valid in the DNS resolver's cache. What is most likely?

A. The resolver answers with the saved record without a new query to a remote name server.
B. The router sends the entire webpage from its cache.
C. DNS creates a new IP address every time the site opens.

**Answer / الإجابة:** A. الإجابة الأولى هي الأنسب: يستطيع المحلّل استخدام سجل DNS المخزّن ما دام صالحًا، فيقل زمن الاستعلام والطلبات إلى خوادم الأسماء. بعد ذلك يظل التطبيق بحاجة إلى الاتصال بعنوان IP لجلب محتوى البوابة.

**Feedback:** The first answer is best: while the cached DNS record is valid, the resolver can use it, reducing lookup time and queries to name servers. The application still needs to connect to the IP address to fetch the portal's content.

### Selected reference / المرجع المختار

**RFC 1034: Domain Names — Concepts and Facilities** — Paul Mockapetris / RFC Editor

- **Type / النوع:** وثيقة تقنية / Technical document
- **Why it supports this lesson / صلته بالدرس:** اخترت RFC 1034 لأنه يشرح وظيفة محلّل DNS، ويذكر أن الإجابة من الذاكرة المؤقتة تقلل تأخير الشبكة والضغط على خوادم الأسماء؛ وهذا يسند مباشرة فكرة الإضافة.
- **English:** RFC 1034 directly explains the DNS resolver and notes that answering from cache reduces network delay and name-server load, which supports the lesson's added concept.
- **Last directly checked / آخر تحقق مباشر:** 2026-12-12
- **Link:** [https://www.rfc-editor.org/rfc/rfc1034.html](https://www.rfc-editor.org/rfc/rfc1034.html)
