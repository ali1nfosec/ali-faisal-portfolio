# 06 — The web request: browser to service and back / طلب الويب من المتصفح إلى الخدمة والعودة

**Stage:** 02 · Systems foundations
**Guiding question:** Which component should enforce each rule?

## Core idea

A browser sends an HTTP request and interprets a response. A web service applies application rules and may consult a database or another service. A cookie may carry a browser-side identifier; a server may associate it with a session. Authentication identifies an account; authorization checks allowed actions. Every sensitive server-side action should enforce an appropriate permission rather than trusting the interface alone.

يرسل المتصفح طلب HTTP ويفسر الاستجابة. تطبق خدمة الويب قواعد التطبيق وقد تتصل بقاعدة بيانات أو خدمة أخرى. وقد يحمل الـCookie معرّفًا في المتصفح يربطه الخادم بجلسة. تحدد المصادقة الحساب، أما التفويض فيحدد ما يجوز له فعله. يجب أن يفرض الخادم الصلاحيات المناسبة عند كل إجراء حساس، لا أن يثق بواجهة المستخدم فقط.

## Guided practice

Draw a fictional library-booking system with browser, application, session, permission check, and data store. Mark where input is validated and where the server decides whether a user may view or change a record.

## Reflection

If a button is hidden in the browser, does that prove the server blocks the action? What additional evidence would be needed in an authorized test environment?

## References

[MDN: HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) · [MDN: Cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) · [MDN: Authentication](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Authentication) · [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html)

## Lesson enrichment / تعميق الدرس

### How it works / كيف تعمل الفكرة

**العربية:** عندما يطلب المتصفح بيانات صفحة، يرسل طلب HTTP إلى خدمة الويب يحدد المورد أو الإجراء المطلوب. تتحقق الخدمة من الطلب والصلاحية، ثم قد تستعلم من قاعدة البيانات؛ فالقاعدة لا تتلقى عادةً طلب المتصفح مباشرة. تستخدم الخدمة النتيجة لصنع استجابة HTTP، ويعرض المتصفح ما تحتويه.

**English:** When a browser needs page data, it sends an HTTP request to a web service that identifies the requested resource or action. The service checks the request and permission, then may query a database; the database does not usually receive the browser’s request directly. The service uses the result to build an HTTP response, which the browser displays.

### Fictional example / مثال افتراضي

**العربية:** مثال افتراضي: يفتح طالب فهرس مكتبة المدرسة على هاتفه ويطلب معرفة ما إذا كان كتاب متاحًا. تستعلم الخدمة عن حالة الكتاب في قاعدة البيانات، ثم ترسل النتيجة إلى المتصفح ليعرضها.

**English:** Fictional example: A student opens the school library catalogue on a phone and asks whether a book is available. The service checks the book’s status in the database, then sends the result to the browser to display.

### Try it / تطبيق آمن

**العربية:** من دون فتح أي موقع، تصوّر طلبًا لعرض كتاب في فهرس مكتبة: تتبّع ذهنيًا انتقال الطلب من المتصفح إلى الخدمة، ثم احتمال استعلامها من قاعدة البيانات وعودة النتيجة. حدّد أين تُفحص صلاحية المستخدم قبل عرض سجل خاص.

**English:** Without opening a website, picture a request to view a book in a library catalogue: mentally trace it from the browser to the service, then a possible database query and the returning result. Identify where the user’s permission should be checked before showing a private record.

### Common mix-up / التباس شائع

**العربية:** قد يبدو أن المتصفح يتصل بقاعدة البيانات مباشرة، لكن غالبًا ترسل الخدمة الوسيطة الاستعلام وتفسر نتيجته. كما أن ظهور زر في الواجهة أو اختفاءه لا يثبت وحده أن الخدمة سمحت بالإجراء أو منعته.

**English:** It may seem that the browser talks directly to the database, but usually an intermediary service sends the query and interprets the result. A button appearing or disappearing in the interface alone does not show whether the service allowed or blocked the action.

### Quick check / سؤال سريع

**العربية:** طلب هاتف عرض توفر كتاب في فهرس المكتبة. أي تسلسل يصف دور المكوّنات على نحو أدق؟

A. المتصفح يطلب، والخدمة تستعلم عند الحاجة، ثم تعيد استجابة للمتصفح.
B. المتصفح يقرأ قاعدة البيانات مباشرة، ثم تطبع الخدمة ما قرأه.
C. قاعدة البيانات تبدأ الطلب، ثم يقرر المتصفح إن كان مسموحًا.

**English:** A phone requests a book’s availability in a library catalogue. Which sequence best describes the components’ roles?

A. The browser requests; the service queries if needed, then responds to the browser.
B. The browser reads the database directly; the service prints what it read.
C. The database starts the request; the browser decides whether it is allowed.

**Answer / الإجابة:** A. الخيار الأول يتبع مسار الطلب والاستجابة: يبدأ الطلب من المتصفح، وتنسق الخدمة مع قاعدة البيانات عند الحاجة، ثم ترسل النتيجة. بذلك تظل قواعد التطبيق وفحص الصلاحية ضمن مسؤولية الخدمة لا واجهة المتصفح.

**Feedback:** The first choice follows the request-response path: the browser starts the request, the service consults the database when needed, then sends back a result. Application rules and permission checks belong to the service, not the browser interface.

### Selected reference / المرجع المختار

**Overview of HTTP** — MDN Web Docs — Mozilla

- **Type / النوع:** مادة تعليمية / Educational resource
- **Why it supports this lesson / صلته بالدرس:** اخترته لأنه يشرح مباشرة نموذج العميل والخادم ورسائل الطلب والاستجابة، ويذكر كيف يمكن أن يعمل خادم الويب مع قاعدة بيانات. وهذا يساند تسلسل الدرس من دون اختزال النظام في المتصفح وحده.
- **English:** I chose it because it directly explains the client-server model and request-response messages, and describes how a web server may work with a database. This supports the lesson’s flow without reducing the system to the browser alone.
- **Last directly checked / آخر تحقق مباشر:** 2026-12-12
- **Link:** [https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
