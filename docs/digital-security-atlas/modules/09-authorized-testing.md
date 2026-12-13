# 09 — Authorized testing & bug bounty / الاختبار المصرّح وصيد الثغرات

**Stage:** 03 · Authorized testing
**Guiding question:** Who authorized this work, and exactly what did they authorize?

## Core idea

A penetration test is a bounded assessment performed under an agreement. A bug-bounty or vulnerability-disclosure program publishes its own scope, eligibility rules, prohibited activities, reporting channel, and disclosure expectations. Permission is not inferred from a public website or a brand name. Scope may be limited to named domains, dates, accounts, or methods; ask before interacting with an ambiguous asset.

اختبار الاختراق تقييم محدود يجري بموجب اتفاق. ينشر برنامج صيد الثغرات أو الإفصاح نطاقه وشروط الأهلية والأنشطة الممنوعة وقناة الإبلاغ وتوقعات الإفصاح. لا يُستنتج الإذن من ظهور الموقع للعامة أو اسم العلامة. قد يقتصر النطاق على نطاقات أو تواريخ أو حسابات أو أساليب مسماة؛ اسأل قبل التعامل مع أصل غير واضح.

## Guided practice

Read a program policy without touching its target. Write the in-scope assets, exclusions, allowed process, stop conditions, and reporting route. Cite the policy date or version. Treat any uncertainty as a reason to pause.

## Reflection

What would you do if a test unexpectedly revealed another person’s data? How could a report prove the issue without copying sensitive records?

## References

[HackerOne Safe Harbor FAQ](https://docs.hackerone.com/en/articles/8494502-safe-harbor-overview-faq) · [NASA VDP example](https://bugcrowd.com/engagements/nasa-vdp) · [OWASP WSTG](https://wstg.owasp.org/v4.2/)

## Lesson enrichment / تعميق الدرس

### How it works / كيف تعمل الفكرة

**العربية:** يرتبط الإذن بأصل محدد وبالطريقة والوقت اللذين تسمح بهما السياسة؛ لذلك لا ينتقل تلقائيًا إلى نطاق فرعي أو حساب آخر لمجرد ارتباطه بالموقع نفسه. تدوين هذه الحدود قبل الاختبار يوضح متى يجب التوقف، ويجعل التقرير قابلًا للمراجعة من دون تجاوز ما أُذن به.

**English:** Authorization applies to the named asset and to the methods and time window the policy allows; it does not automatically extend to a related subdomain or another account. Writing those limits down before testing makes the stop point clear and keeps the report within the permission granted.

### Fictional example / مثال افتراضي

**العربية:** مثال افتراضي: تسمح سياسة متجر إلكتروني بفحص صفحة كتالوج محددة، وتستثني نطاقًا فرعيًا آخر. إذا ظهر رابط إلى ذلك النطاق أثناء القراءة، يتوقف المتعلم ويسأل عن النطاق بدل أن يفترض أن الرابط يوسّع الإذن.

**English:** Fictional example: An online shop’s policy allows testing a named catalog page but excludes another subdomain. When a link to that subdomain appears, the learner pauses and asks whether it is covered instead of treating the link as added permission.

### Try it / تطبيق آمن

**العربية:** على ورقة، دوّن من سياسة تدريبية أو منشورة: الأصل المسموح، وما يُستثنى، وطريقة الإبلاغ. ضع علامة بجانب أي أصل غير واضح، واكتب سؤالًا لتوضيحه من دون فتحه أو اختباره.

**English:** On paper, note the allowed asset, exclusions, and reporting route from a sample or published policy. Mark any unclear asset and write a question to clarify it without opening or testing it.

### Common mix-up / التباس شائع

**العربية:** شيوع الموقع أو ظهور صفحة للعامة لا يجعلها ضمن النطاق. الذي يحدد الإذن هو الأصل والشروط المذكورة في سياسة البرنامج.

**English:** A well-known brand or publicly visible page is not automatically in scope. The program policy defines which assets and conditions are authorized.

### Quick check / سؤال سريع

**العربية:** تسمح السياسة بفحص صفحة كتالوج مسماة، لكنها لا تذكر نطاقًا فرعيًا يظهر رابطُه فيها. ما الخطوة الأنسب؟

A. فحص النطاق الفرعي لأن الرابط يقود إليه.
B. التوقف وطلب توضيح إدراجه في النطاق.
C. اختيار صفحة أخرى على النطاق الفرعي.

**English:** A policy allows testing a named catalog page but does not mention a subdomain linked from it. What is the best next step?

A. Test the subdomain because the link points to it.
B. Pause and ask whether it is in scope.
C. Choose another page on that subdomain.

**Answer / الإجابة:** B. طلب التوضيح هو الأنسب لأن الرابط لا يضيف أصلًا جديدًا إلى التفويض. المبدأ هو أن حدود النطاق تُحدَّد بالسياسة، لا بالعلاقة التقنية أو البصرية بين الصفحات.

**Feedback:** Asking for clarification is best because a link does not add a new asset to the authorization. Scope comes from the policy, not from a technical or visual connection between pages.

### Selected reference / المرجع المختار

**NIST SP 800-115: Technical Guide to Information Security Testing and Assessment** — المعهد الوطني الأمريكي للمعايير والتقنية (NIST)

- **Type / النوع:** دليل عملي / Practical guide
- **Why it supports this lesson / صلته بالدرس:** هذا دليل NIST لتخطيط اختبارات أمن المعلومات وتحليل نتائجها ووضع المعالجات، لكنه نُشر في سبتمبر 2008. أستخدمه هنا مرجعًا تأسيسيًا لفكرة التخطيط وتحديد النطاق والتقرير، لا كتعليمات تشغيلية حديثة؛ وتظل سياسة البرنامج الحالية وشروط التفويض هي المرجع عند أي اختبار.
- **English:** This NIST guide covers planning information security tests, analyzing findings, and developing mitigations, but it was published in September 2008. It is used here as a foundational reference for planning, scope, and reporting—not as current operational instructions; a program’s current policy and explicit authorization govern any test.
- **Last directly checked / آخر تحقق مباشر:** 2026-12-12
- **Link:** [https://csrc.nist.gov/pubs/sp/800/115/final](https://csrc.nist.gov/pubs/sp/800/115/final)
