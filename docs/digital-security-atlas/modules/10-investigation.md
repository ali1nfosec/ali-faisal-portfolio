# 10 — OSINT & cyber threat intelligence / استخبارات المصادر المفتوحة والتهديدات

**Stage:** 04 · Investigation
**Guiding question:** What does the evidence support, and what remains an inference?

## Core idea

OSINT analyzes publicly available or lawfully accessible information for a defined purpose. Public does not mean harmless to aggregate. Cyber threat intelligence organizes evaluated information about threats to support decisions. Separate observations from interpretations, record the source and date, corroborate important claims, describe confidence, and minimize identifying details. MITRE ATT&CK is a reference of observed tactics and techniques, not a prediction of one fixed attacker playbook.

تحلل استخبارات المصادر المفتوحة معلومات عامة أو متاحة قانونيًا لغرض محدد؛ لكن علنية المعلومة لا تجعل تجميعها بلا ضرر. وتنظم استخبارات التهديدات السيبرانية معلومات مقيمة لدعم القرار. افصل الملاحظة عن التفسير، وسجل المصدر والتاريخ، وابحث عن تأكيد للمعلومة المهمة، ووضح درجة الثقة، وقلل التفاصيل التعريفية. MITRE ATT&CK مرجع لتكتيكات وتقنيات مرصودة، لا وصفة ثابتة لكل مهاجم.

## Guided practice

Compare two public advisories about a fictional campaign. Record each claim, its source and date, an alternative explanation, and what cannot be established from the available material. Do not research a private person.

## Reflection

What is the legitimate purpose of this research? Which details can be removed without reducing its usefulness?

## References

[MITRE ATT&CK](https://attack.mitre.org/) · [NIST SP 800-150](https://csrc.nist.gov/pubs/sp/800/150/final) · [FIRST TLP 2.0](https://www.first.org/tlp/) · [Berkeley Protocol](https://www.ohchr.org/sites/default/files/2024-01/OHCHR_BerkeleyProtocol.pdf)

## Lesson enrichment / تعميق الدرس

### How it works / كيف تعمل الفكرة

**العربية:** موثوقية المصدر وموثوقية المعلومة حكمان منفصلان: قد يكون الناشر موثوقًا لكن الادعاء جديدًا ولم يتأكد بعد. وإذا أعادت صفحات عدة نشر الخبر نفسه عن مصدر واحد، فهذا تكرار لا تأكيد مستقل. في استخبارات التهديدات، يتيح تسجيل أصل كل معلومة وتاريخها تقدير الثقة قبل اتخاذ قرار.

**English:** A source’s reliability and a claim’s reliability are separate judgments: a trusted publisher may share a new claim that is not yet confirmed. If several pages repeat the same report from one origin, that is repetition, not independent corroboration. In threat intelligence, recording each item’s origin and date helps calibrate confidence before making a decision.

### Fictional example / مثال افتراضي

**العربية:** مثال افتراضي: تتلقى إدارة مدرسة تنبيهًا عامًا بأن رسالة نصية تنتحل اسم منصة تعليمية وتطلب كلمة المرور؛ ثم ترى التنبيه نفسه منقولًا في مجموعتين. قبل تعميمه، تسجل الإدارة أن المنشورين يرجعان إلى التنبيه ذاته، وتصف الادعاء بأنه غير مؤكد إلى أن يظهر تأييد مستقل.

**English:** Fictional example: A school office receives a public alert that a text impersonating an education platform asks for a password, then sees the same alert forwarded in two groups. Before sharing it widely, the office notes that both posts trace back to the same alert and keeps the claim unconfirmed until there is independent support.

### Try it / تطبيق آمن

**العربية:** على ورقة، اكتب الادعاء ومصدره وتاريخه، ثم ارسم سهمًا يبين إن كان مصدر آخر ينقله عن الأصل نفسه؛ ميّز ما لوحظ عما استُنتج، ولا ترفع الثقة بسبب التكرار وحده.

**English:** On paper, note a claim, its source, and its date, then draw an arrow if another source is repeating the same original. Separate what was observed from what was inferred, and do not raise confidence based on repetition alone.

### Common mix-up / التباس شائع

**العربية:** من الشائع اعتبار الخبر مؤكدًا لمجرد أن ناشرًا موثوقًا قاله أو أن صفحات كثيرة كررته. موثوقية المصدر لا تثبت كل ادعاء، والنقل عن أصل واحد لا يصنع تأكيدًا مستقلًا.

**English:** A common mistake is to treat a claim as confirmed because a trusted publisher shared it or many pages repeated it. A source’s reputation does not prove every claim, and copies of one original are not independent confirmation.

### Quick check / سؤال سريع

**العربية:** وصل تنبيه عن رابط مزيف إلى مجموعتين، وكلتاهما تنقله عن المنشور نفسه؛ ما القرار الأدق؟

A. اعتباره مؤكدًا لأن مجموعتين نشرتاه
B. اعتباره غير مؤكد وطلب تأييد مستقل
C. رفضه لأن تكراره يثبت أنه إشاعة

**English:** An alert about a fake link reaches two groups, but both copied the same original post. What is the soundest judgment?

A. Treat it as confirmed because two groups shared it
B. Keep it unconfirmed and seek independent support
C. Dismiss it because repetition proves it is a rumor

**Answer / الإجابة:** B. الخيار الثاني هو الأنسب: المجموعتان ليستا شاهدين مستقلين إذا كانتا تنقلان عن أصل واحد، لذا لا تزيدان قوة الدليل. إبقاء الثقة محدودة إلى أن يظهر تأييد مستقل يفصل بين انتشار الادعاء وصحته.

**Feedback:** The second choice is best: the groups are not independent sources if both copied one original, so they do not strengthen the evidence. Keeping confidence limited until independent support appears distinguishes a claim’s circulation from its truth.

### Selected reference / المرجع المختار

**Source Evaluation and Information Reliability** — FIRST.org CTI Special Interest Group

- **Type / النوع:** مادة تعليمية / Educational material
- **Why it supports this lesson / صلته بالدرس:** اخترته لأنه جزء من منهج مجموعة FIRST المعنية بالاستخبارات السيبرانية، ويشرح مباشرة الفصل بين موثوقية المصدر وموثوقية المعلومة، مع التنبيه إلى أهمية التأييد من مصادر مستقلة.
- **English:** I chose it because it is part of FIRST’s cyber threat intelligence curriculum and directly explains the distinction between source reliability and information reliability, including the role of independent corroboration.
- **Last directly checked / آخر تحقق مباشر:** 2026-12-12
- **Link:** [https://www.first.org/global/sigs/cti/curriculum/source-evaluation](https://www.first.org/global/sigs/cti/curriculum/source-evaluation)
