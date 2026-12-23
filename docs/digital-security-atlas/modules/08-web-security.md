# 08 — Web weaknesses & secure design / نقاط ضعف الويب والتصميم الآمن

**Stage:** 03 · Secure design
**Guiding question:** What design choice allowed a weakness, and what change removes the cause?

## Core idea

OWASP Top 10:2025 is an awareness list of prominent web application risk categories; it is not a test report or complete audit checklist. Common themes include access-control failures, insecure configuration, software-supply-chain weaknesses, cryptographic failures, injection, insecure design, authentication failures, integrity failures, logging/alerting failures, and mishandling exceptional conditions. A category name is not evidence that one specific application is vulnerable.

قائمة OWASP Top 10:2025 توعوية بفئات بارزة من مخاطر تطبيقات الويب؛ وليست تقرير اختبار أو قائمة تدقيق كاملة. من موضوعاتها خلل التحكم بالوصول، والإعداد غير الآمن، ومشكلات سلسلة توريد البرمجيات، والإخفاقات التشفيرية، والحقن، والتصميم غير الآمن، وإخفاقات المصادقة والتكامل والتسجيل والتنبيه ومعالجة الحالات الاستثنائية. اسم الفئة ليس دليلًا على ثغرة في تطبيق بعينه.

## Guided practice

For a fictional appointment app, identify where the server should enforce ownership of a record. Describe a defensive design: explicit authorization on the server, input validation at trust boundaries, safe APIs, limited data, and a regression check after a fix.

## Reflection

How do you separate what you observed, what an authorized validation established, the impact supported by evidence, and remediation proposed or verified?

## References

[OWASP Top 10:2025](https://top10.owasp.org/2025/en/) · [OWASP WSTG 4.2](https://wstg.owasp.org/v4.2/) · [OWASP Injection](https://top10.owasp.org/2025/en/A05_2025-Injection/) · [CWE](https://cwe.mitre.org/about/index.html) · [PortSwigger Academy](https://portswigger.net/web-security/)

## Lesson enrichment / تعميق الدرس

### How it works / كيف تعمل الفكرة

**العربية:** إخفاء زرّ في الصفحة لا يمنع الطلب إلى التطبيق؛ فواجهة المتصفح تعرض الخيارات، لكنها ليست جهة موثوقة لاتخاذ قرار الصلاحية. لذلك يفحص الخادم، عند كل طلب، هوية المستخدم وما إذا كان مسموحًا له بتنفيذ هذا الإجراء على هذا المورد، ويرفض الطلب ما لم توجد صلاحية واضحة. بهذه الطريقة لا يكفي تجاوز الواجهة للوصول إلى وظيفة محمية.

**English:** Hiding a button does not prevent a request from reaching the application: the browser presents options, but it is not a trusted place to make the authorization decision. On every request, the server should check who is asking and whether that person may perform that action on that resource; if permission is not explicitly established, it should deny access. Then bypassing the interface alone cannot unlock a protected feature.

### Fictional example / مثال افتراضي

**العربية:** مثال افتراضي: في بوابة مدرسية، لا يظهر للطالب رابط تقرير الحضور المخصص للمعلمين. إذا حاولت الواجهة تحميل التقرير بطلب مباشر، يتحقق الخادم من دور المستخدم قبل إرجاع البيانات، بدل الاعتماد على اختفاء الرابط.

**English:** Fictional example: In a school portal, a student does not see the link to a teachers-only attendance report. If the interface tries to load the report directly, the server checks the user's role before returning data instead of relying on the link being hidden.

### Try it / تطبيق آمن

**العربية:** على ورقة، ارسم جدولًا صغيرًا بالأدوار والموارد والإجراءات، مثل: طالب / تقرير صفّي / قراءة. حدّد ما ينبغي السماح به وما ينبغي رفضه، ثم تحقّق في تصميم التطبيق من أن الخادم يطبّق القرار عند كل طلب.

**English:** On paper, sketch a small table of roles, resources, and actions—for example: student / class report / read. Mark what should be allowed and denied, then check that the application design has the server enforce that decision on every request.

### Common mix-up / التباس شائع

**العربية:** من الشائع اعتبار إخفاء الصفحة أو الزر حماية كافية. هذا يغيّر ما يظهر للمستخدم، لا ما يستطيع الخادم إرجاعه؛ قرار الصلاحية يجب أن يُفرض في جهة موثوقة.

**English:** A common misconception is that hiding a page or button is sufficient protection. That changes what the user sees, not what the server can return; authorization must be enforced in a trusted part of the system.

### Quick check / سؤال سريع

**العربية:** تطبيق مدرسي يخفي تقريرًا خاصًا بالمعلمين عن الطلاب. ما القرار التصميمي الأفضل لحماية بيانات التقرير؟

A. إخفاء رابط التقرير في واجهة الطالب
B. فحص الخادم صلاحية كل طلب للتقرير
C. إظهار التقرير لكل من سجّل الدخول

**English:** A school application hides a teachers-only report from students. Which design decision best protects the report's data?

A. Hide the report link in the student interface
B. Have the server check permission on every report request
C. Show the report to everyone who has signed in

**Answer / الإجابة:** B. فحص الخادم لكل طلب هو الأنسب لأن الواجهة لا تضمن أن الطلب لن يُرسل من مسار آخر. يطبّق هذا مبدأ التفويض عند نقطة موثوقة، مع السماح فقط لمن يملك الصلاحية بالوصول إلى التقرير.

**Feedback:** Checking every request on the server is best because the interface cannot guarantee that a request will not arrive by another route. This enforces authorization at a trusted point and lets only permitted users access the report.

### Selected reference / المرجع المختار

**Authorization Cheat Sheet** — OWASP Cheat Sheet Series

- **Type / النوع:** دليل عملي / Practical guide
- **Why it supports this lesson / صلته بالدرس:** اخترته لأنه يتناول مباشرة تصميم التفويض، ويوصي بالمنع الافتراضي والتحقق من الصلاحيات في كل طلب، وبإجراء الفحص في جهة الخادم لا في الواجهة وحدها.
- **English:** This source directly addresses authorization design. It recommends denying by default, checking permissions on every request, and enforcing checks server-side rather than relying on the interface alone.
- **Last directly checked / آخر تحقق مباشر:** 2026-12-12
- **Link:** [https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
