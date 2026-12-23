# 02 — Assets, threats, weaknesses & risk / الأصول والتهديدات ونقاط الضعف والمخاطر

**Stage:** 00 · Orientation
**Guiding question:** How could an event affect something people rely on?

## Core idea

An asset is something worth protecting. A threat is a possible cause of harm. A vulnerability is a weakness. Risk is a context-based view of potential likelihood and consequences. A weakness is not proof of compromise, and a threat is not proof that an event occurred. CIA names confidentiality, integrity, and availability as familiar security goals; privacy, safety, usability, and accountability also matter.

الأصل شيء ذو قيمة، والتهديد سبب محتمل للضرر، والثغرة نقطة ضعف. أما المخاطر فهي تقدير لاحتمال الضرر وعواقبه في سياق محدد. وجود ضعف لا يثبت وقوع اختراق، والتهديد لا يثبت وقوع حادثة. تشير CIA إلى السرية والسلامة/التكامل والتوافر؛ كما تهم الخصوصية والسلامة وسهولة الاستخدام والمساءلة.

## Guided practice

Use a fictional school-registration portal. Fill in one row of the risk table in [`PROJECT-WORKBOOK.md`](../PROJECT-WORKBOOK.md). State an assumption and a safeguard. Do not invent percentages or an exact severity score without evidence.

## Reflection

Could a privacy problem happen without a cyberattack? What evidence would change your view of likelihood or impact?

## References

[NIST SP 800-30 Rev. 1](https://csrc.nist.gov/pubs/sp/800/30/r1/final) · [NIST Cybersecurity Risk glossary](https://csrc.nist.gov/glossary/term/cybersecurity_risk) · [NIST Privacy Framework](https://www.nist.gov/privacy-framework)

## Lesson enrichment / تعميق الدرس

### How it works / كيف تعمل الفكرة

**العربية:** يصبح تقدير الخطر أوضح عندما نصل بين أصل وحدث محتمل ونقطة ضعف قد تسهّل وقوعه، ثم نسأل عن العواقب. في المثال الافتراضي، سجلات الطلاب هي الأصل، وتخمين كلمة مرور الحساب المشترك هو التهديد المحتمل، والحساب المشترك نقطة الضعف. إذا أدى ذلك إلى تغيير العناوين، تأثرت سلامة المعلومات. وجود الحساب لا يثبت أن التخمين حدث؛ ويتطلب تقدير الخطر معلومات عن الاحتمال والأثر.

**English:** Risk is easier to reason about when we connect an asset to a possible event, consider the weakness that could make it easier, and ask about the consequences. In the fictional example, student records are the asset, guessing the shared account’s password is the possible threat, and the shared account is the vulnerability. If that led to changed addresses, integrity would be affected. The shared account does not show that a guess occurred; assessing risk requires information about likelihood and impact.

### Fictional example / مثال افتراضي

**العربية:** مثال افتراضي: تستخدم مدرسة بوابة تسجيل تحفظ عناوين الطلاب، ويستخدم عدة موظفين الحساب نفسه. قد يحاول شخص تخمين كلمة المرور ثم يغيّر عنوانًا في السجلات. هنا السجلات هي الأصل، والتخمين هو التهديد المحتمل، والحساب المشترك نقطة الضعف، وتغيير العنوان أثر يمس سلامة المعلومات. هذا سيناريو للتفكير، لا وصف لحادثة وقعت.

**English:** Fictional example: A school registration portal stores students’ addresses, and several staff members share one account. Someone might guess its password and change an address in the records. The records are the asset, password guessing is the possible threat, and the shared account is a vulnerability; an altered address would affect integrity. This is a scenario to reason about, not a report of an incident.

### Try it / تطبيق آمن

**العربية:** اختر أصلًا واحدًا تعتمد عليه في البيت أو المدرسة، ثم اكتب بجانبه تهديدًا محتملًا ونقطة ضعف وأثرًا على السرية أو سلامة المعلومات أو التوافر؛ دوّن ما افترضته بدل اختراع تقدير رقمي.

**English:** Choose one asset you rely on at home or school, then note a possible threat, a vulnerability, and an effect on confidentiality, integrity, or availability; write down your assumptions instead of inventing a numerical rating.

### Common mix-up / التباس شائع

**العربية:** من الشائع اعتبار كل ثغرة خطرًا مرتفعًا بحد ذاتها. الثغرة عامل في تقدير الخطر، الذي يتطلب النظر أيضًا في احتمال التهديد والأثر المحتمل على الأصل.

**English:** A common mistake is to treat every vulnerability as a high risk by itself. A vulnerability is one factor; risk assessment also considers the threat’s likelihood and its potential impact on the asset.

### Quick check / سؤال سريع

**العربية:** في بوابة تسجيل مدرسية، قد يخمّن شخص كلمة مرور مشتركة ويغيّر عناوين الطلاب. أي عبارة تصف الخطر بأفضل صورة؟

A. كلمة المرور المشتركة هي الخطر كاملًا.
B. قد يستغل التخمين نقطة الضعف لتغيير السجلات، بما يضر سلامة المعلومات.
C. تغيير العناوين وقع بالفعل بمجرد وجود الحساب المشترك.

**English:** On a school registration portal, someone might guess a shared password and change students’ addresses. Which statement describes the risk best?

A. The shared password is the entire risk.
B. A guess could exploit the weakness to change records, harming their integrity.
C. The addresses have already been changed because the shared account exists.

**Answer / الإجابة:** B. الخيار الثاني يربط التهديد المحتمل، وهو تخمين كلمة المرور، بنقطة الضعف وبأثر محدد على أصل مهم هو سجلات الطلاب. هذا يصف سيناريو خطر دون الخلط بين احتمال الحادثة ووقوعها، ويربط أثر تغيير السجلات بسلامة المعلومات.

**Feedback:** The second choice links a possible threat—guessing the password—to a vulnerability and a specific impact on the valuable student records. It describes a risk scenario without confusing a possible event with one that has already happened, and identifies changed records as an integrity impact.

### Selected reference / المرجع المختار

**NIST SP 800-30 Rev. 1, Guide for Conducting Risk Assessments** — National Institute of Standards and Technology (NIST)

- **Type / النوع:** وثيقة تقنية / Technical document
- **Why it supports this lesson / صلته بالدرس:** اخترت دليل NIST لأنه يشرح مباشرة كيفية إجراء تقييمات المخاطر، ويذكر التهديدات والثغرات ضمن موضوعه؛ لذا يسند الربط بين سيناريو تهديد محتمل ونقطة ضعف وأثره عند تقدير الخطر.
- **English:** I chose this NIST guide because it directly addresses how to conduct risk assessments and explicitly covers threats and vulnerabilities. It supports connecting a possible threat scenario and a weakness to their potential impact when assessing risk.
- **Last directly checked / آخر تحقق مباشر:** 2026-12-12
- **Link:** [https://csrc.nist.gov/pubs/sp/800/30/r1/final](https://csrc.nist.gov/pubs/sp/800/30/r1/final)
