# 12 — Capstone: a safer community service / مشروع تكاملي: خدمة مجتمعية أكثر أمانًا

**Stage:** 04 · Capstone
**Guiding question:** Can I explain the system, its risks, my evidence, and my limitations?

## Project brief

Design a fictional community service such as a school-club registration page, a library-booking flow, or a clinic appointment form. Use synthetic records. Do not clone a real sign-in page, collect real personal data, or test the live systems of an organization.

صمّم خدمة مجتمعية خيالية مثل تسجيل نادٍ مدرسي أو حجز كتب مكتبة أو نموذج مواعيد عيادة. استخدم سجلات اصطناعية. لا تنسخ صفحة دخول حقيقية ولا تجمع بيانات شخصية فعلية ولا تختبر أنظمة جهة مباشرة.

## Six learning artifacts

1. A plain-language purpose and stakeholder map.
2. A high-level system and data-flow diagram with trust boundaries.
3. An asset / threat / assumption / impact / safeguard table.
4. Privacy, authentication, authorization, and recovery choices.
5. A safe scenario test plan for local toy code or an established authorized lab.
6. A short report stating sources and evidence, and separating direct observations, checks actually performed, evidence-supported potential impacts, proposed remediation, and open questions.

## Review questions

Can a reader understand the system without you present? Are personal data and secrets absent? Is every test in an authorized environment? Do you separate an observation from a validated finding, an evidence-supported impact, and proposed remediation? Can you explain a practical safeguard? Are your sources attributed?

## Portfolio framing

Describe this as a learning artifact or design exercise unless and until a system is implemented and independently verified. A modest, well-scoped project with honest limitations is stronger than claims of impact or expertise that cannot be substantiated.

Use the full template in [`../PROJECT-WORKBOOK.md`](../PROJECT-WORKBOOK.md).

## Lesson enrichment / تعميق الدرس

### How it works / كيف تعمل الفكرة

**العربية:** ارسم الخدمة وتدفق البيانات قبل اختيار الضوابط. يوضح الرسم أين تدخل البيانات وأين تحفظ ومن يستطيع التعامل معها. بعد ذلك صِل كل خطر محتمل بجزء محدد من التصميم وبافتراضاته وأثره وضابط مقترح. لا تعرض التصميم الورقي أو الضابط المقترح كأنه تنفيذ أو اختبار ناجح.

**English:** Map the service and its data flows before choosing safeguards. The diagram shows where information enters, where it is stored, and who can handle it. Then connect each potential risk to a specific part of the design, its assumptions, its possible impact, and a proposed safeguard. Do not present a paper design or proposed safeguard as an implemented or successful test.

### Fictional example / مثال افتراضي

**العربية:** مثال افتراضي: يصمم طالب نموذجًا خياليًا لتسجيل أعضاء نادٍ مدرسي، وتصل الطلبات إلى مشرف النادي للمراجعة. يبيّن مخطط التدفق أن بيانات التواصل تعبر من جهاز الطالب إلى قائمة يراها المشرف، فيسأل المصمم من يحتاج إلى رؤية كل حقل قبل أن يقرر ما يُجمع.

**English:** Fictional example: A student designs a fictional form for joining a school club, with submissions sent to the club supervisor for review. A flow diagram shows contact details moving from a student’s device to a list the supervisor can see, prompting the designer to decide who needs each field before deciding what to collect.

### Try it / تطبيق آمن

**العربية:** على ورقة، ارسم المستخدم والخدمة ومكان حفظ السجلات ومن يراجعها، ثم صِل بينها بأسهم وعلّم مواضع انتقال البيانات. اختر حقلًا واحدًا واسأل: من يحتاج إليه، وأين يظهر؟ استخدم أسماء وبيانات اصطناعية فقط.

**English:** On paper, draw the user, the service, where records are kept, and who reviews them; connect them with arrows and mark each point where data changes hands. Pick one field and ask who needs it and where it appears. Use synthetic names and data only.

### Common mix-up / التباس شائع

**العربية:** سوء فهم شائع: نمذجة التهديدات تعني اختبار نظام حقيقي بحثًا عن ثغرات. هي تبدأ بفهم تصميم الخدمة لتحديد المخاطر والضوابط، ويمكن إنجاز هذا التمرين على تصميم خيالي من دون لمس نظام فعلي.

**English:** A common misconception is that threat modeling means probing a real system for weaknesses. It starts by understanding a service’s design so risks and safeguards can be identified; this exercise can use a fictional design without touching a live system.

### Quick check / سؤال سريع

**العربية:** في تصميم خيالي لحجز كتب مكتبة، يصل طلب الحجز من نموذج عام إلى موظف يوافق عليه. ما أول خطوة تساعد على تحديد ضوابط مناسبة؟

A. رسم مسار الطلب وتحديد حدّ الثقة ومن يرى بياناته
B. اختيار كلمة مرور قوية لحساب الموظف فقط
C. تجربة إرسال طلبات إلى نظام المكتبة الحقيقي

**English:** In a fictional library-booking design, a request moves from a public form to a staff member who approves it. What first step helps identify suitable safeguards?

A. Map the request flow, trust boundary, and who can see its data
B. Choose a strong password for the staff account only
C. Try sending requests to the real library system

**Answer / الإجابة:** A. رسم مسار الطلب يكشف أين تنتقل البيانات ومن يتعامل معها، فتستطيع ربط المخاطر بضوابط تخص التصميم، مثل تقليل ما يظهر لكل دور. كلمة المرور وحدها لا تعالج بقية التدفق، وتجربة النظام الحقيقي خارج نطاق هذا المشروع.

**Feedback:** Mapping the request flow reveals where data moves and who handles it, letting you connect risks to design-specific safeguards, such as limiting what each role can see. A password alone does not address the rest of the flow, and trying the real system is outside this project’s scope.

### Selected reference / المرجع المختار

**Threat Modeling Cheat Sheet** — OWASP Cheat Sheet Series

- **Type / النوع:** دليل عملي / Practical guide
- **Why it supports this lesson / صلته بالدرس:** اخترته لأنه يشرح نمذجة النظام بتدفقات البيانات وحدود الثقة، ثم تحديد التهديدات والاستجابات ومراجعة التصميم؛ وهذه هي صلة مباشرة بمخططات المشروع وجدول التهديدات والضوابط.
- **English:** This practical guide explains how to model a system’s data flows and trust boundaries, then identify threats, responses, and design-review steps. That directly supports this lesson’s system diagrams and threat-and-safeguard table.
- **Last directly checked / آخر تحقق مباشر:** 2026-12-12
- **Link:** [https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html)
