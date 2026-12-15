# تقرير التحقق من مرحلة مستكشف المسارات وتهيئة SEO — 14–15 ديسمبر 2026

أُنجزت توسعة مستكشف المسارات وتهيئة SEO على الالتزام `cc8138a`، ونُشرت التغييرات على Netlify وGitHub Pages. اجتازت الاختبارات الآلية العشرة النسختين الحيتين، لكن شارة Netlify حجبت جزءًا من نتيجة المسار على الهاتف، وما زالت ملكية Search Console وإرسال sitemap من إجراءات المستخدم.

## ما نُفذ

يعرض المستكشف المسارات الأربعة من بيانات الدروس المنشورة نفسها، مع سبب التوصية، وترتيب الدروس، وفائدة كل درس، ومتطلباته السابقة، وصلته بالدرس التالي، وروابط مباشرة إلى كل درس وزر للبدء بالأول. يمكن تبديل المسار من دون فقدان الاختيار عند تغيير اللغة. تحدّث `aria-pressed` على خيار المسار المحدد وحده.

على الهاتف، ينقل المستكشف النتيجة إلى مجال الرؤية عند الحاجة ويحترم `prefers-reduced-motion`. اختُبرت الروابط المباشرة وزر البدء بعد إخفاء الدرس ببحث سابق. شملت مراجعة العربية الصفحات الست المنشورة، مع بقاء النسخة الإنجليزية مستقلة.

أضيفت لكل صفحة من الصفحات الست عناوين ووصف فريدان، وcanonical إلى أصل Netlify، وبيانات Open Graph وTwitter، وصورة مشاركة، وJSON-LD يتضمن عنوان الصفحة الأساسي. أضيف `robots.txt` يسمح بالزحف ويشير إلى `sitemap.xml`، وتحصر خريطة الموقع روابطها في الصفحات الست المنشورة. يتحقق البناء من الملفات الناتجة أيضًا.

لم يُنشأ مسار `/ar/`: الموقع يبدّل اللغة على الصفحة نفسها، ولا توجد نسختان مستقلتان كاملتان يمكن وسمهما بـ`hreflang` متبادل. صُححت روابط Portfolio وCV وملفا README إلى مسار GitHub Pages الفعلي: `https://ali1nfosec.github.io/ali-faisal-portfolio/`. لم يبدأ تطوير المسارات التقنية الستة المؤجلة.

## الاختبارات الآلية والحية

ضبط CI على Node 24. يظل هذا الإصدار ضمن دعم LTS، كما أن Node 26 مدرج أيضًا ضمن LTS في جدول Node الرسمي؛ اختُبرت الحزمة محليًا على `v24.24.0`، وهو الإصدار المثبت للمشروع عند التنفيذ. [1]

نجحت الفحوص المحلية المذكورة في سجل العمل: `npm ci`، فحوص صياغة JavaScript، `tests/verify.mjs`، اختبارات Playwright العشرة، البناء إلى `dist/`، فحوص ملفات الإخراج وملف المسارات JSON، وفحص الأسرار. لم يجد `npm ci` ثغرات معلنة.

تغطي اختبارات Playwright السلوك الفعلي، لا صياغة الملفات فقط:

- السيناريوهات الأربعة باللغتين، وتغيير الإجابة قبل الانتقال، وحفظ التفسير بعد تغيير اللغة، وصحة النقاط.
- إجابة سؤال الدرس وتفسيرها بعد تبديل اللغة، وحفظ تقدم الدروس ومسحه.
- البحث الفعلي في الدروس والقاموس، والتنقل ذهابًا وإيابًا في مخطط طلب الويب.
- استخدام عناصر الواجهة على شاشة ضيقة، ومطابقة المسارات الأربعة لعناوين الدروس وروابطها وترتيبها، وثبات الاختيار عند تغيير اللغة.
- فتح الدرس من روابط المسار وزر البدء رغم التصفية السابقة، وسلوك الاختيار على الهاتف مع `prefers-reduced-motion`.
- تميّز بيانات SEO للصفحات الست، ووجود canonical وOpen Graph وTwitter وJSON-LD، وإتاحة `robots.txt` و`sitemap.xml`.

نجح فحص GitHub Actions `Quality checks` للالتزام `cc8138a`، متضمنًا اختبارات المتصفح والبناء وفحوص الأمان والملفات المبنية. [2] نجح نشر Netlify ونشر GitHub Pages للالتزام نفسه. [3] [4]

على Netlify، نجح في المحاولة الأولى 9 من 10 اختبارات؛ تجاوز اختبار السيناريوهات الشامل مهلة الثلاثين ثانية. أُعيدت المجموعة كاملة بمهلة اختبار 60 ثانية ونجحت `10/10`. نجحت اختبارات المتصفح `10/10` على GitHub Pages أيضًا. يغطي اختبار SEO الصفحات الست على كل أصل منشور، كما يتحقق من استجابات ملفات `robots.txt` و`sitemap.xml`.

## حالة النسختين المنشورتين

| الأصل | الصفحات المنشورة | اختبارات Playwright الحية | نشر GitHub Actions |
|---|---:|---:|---|
| [Netlify](https://ali-faisal-portfolio.netlify.app/) | الصفحات الست أعادت HTTP 200 | 10/10 | نجاح، تشغيل 49175014874 |
| [GitHub Pages](https://ali1nfosec.github.io/ali-faisal-portfolio/) | الصفحات الست أعادت HTTP 200 | 10/10 | نجاح، تشغيل 49175014920 |

روابط سجلات التشغيل: [فحوص الجودة](https://github.com/ali1nfosec/ali-faisal-portfolio/actions/runs/49175014888)، [نشر Netlify](https://github.com/ali1nfosec/ali-faisal-portfolio/actions/runs/49175014874)، [نشر GitHub Pages](https://github.com/ali1nfosec/ali-faisal-portfolio/actions/runs/49175014920). تشير اختبارات SEO إلى أن Netlify هو الأصل canonical حتى عند فتح النسخة المكررة على GitHub Pages.

## تدقيق الروابط والمراجع

في 15 ديسمبر 2026، جُمعت الوجهات الخارجية من روابط الصفحات الست، وروابط README وProfile README، ومراجع الدروس الاثني عشر. بلغ العدد 49 وجهة فريدة: أعادت 39 منها HTTP 200، وأعادت 7 HTTP 403، وأعادت 3 HTTP 503. لم تُسجل 404 أو أخطاء اتصال في هذا الفحص. استجابة 403 تعني أن الخادم رفض طلب بيئة التدقيق؛ ولا تكفي وحدها لتصنيف الوجهة كرابط مكسور. استجابة 503 خطأ خادم مؤقت أو خدمة غير متاحة في لحظة القياس، وليست 404.

الوجهات التي أعادت 403 هي [CISA MFA](https://www.cisa.gov/mfa)، و[تنبيهات CISA](https://www.cisa.gov/news-events/cybersecurity-advisories)، و[أساسيات خطة الاستجابة للحوادث لدى CISA](https://www.cisa.gov/resources-tools/resources/incident-response-plan-irp-basics)، و[Secure Our World](https://www.cisa.gov/secure-our-world)، و[التعرف على التصيد والإبلاغ عنه](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing)، و[كلمات المرور القوية](https://www.cisa.gov/secure-our-world/use-strong-passwords)، و[شرح DNS لدى Cloudflare](https://www.cloudflare.com/learning/dns/what-is-dns/).

الوجهات الثلاث التي أعادت 503 هي [مسرد NIST لأمن المعلومات](https://csrc.nist.gov/glossary/term/information_security)، و[NIST SP 800-30 Rev. 1](https://csrc.nist.gov/pubs/sp/800/30/r1/final)، و[NIST SP 800-115](https://csrc.nist.gov/pubs/sp/800/115/final). كان محتوى هذه المراجع قد قُرئ في مراجعة 13 ديسمبر؛ لذلك يُفصل هنا بين مطابقة المحتوى التي وثقتها المراجعة السابقة، واستجابة HTTP التي لوحظت في الفحص الأحدث. أعاد رابطا FTC اللذان ظهرا محجوبين في فحص 14 ديسمبر استجابة HTTP 200 عند إعادتهما في 15 ديسمبر.

رُوجع محتوى المراجع الاثني عشر، وعناوينها وأنواعها وصلتها بالدروس، وسُجل تاريخ المراجعة في بيانات الدروس بتاريخ 13 ديسمبر. عادت ثلاث صفحات بمحتوى مقروء مع اقتطاع جزئي من أداة الاستخراج، ولم يُسجل ذلك على أنه منع وصول. تفاصيل المراجعة في [المراجع 01–03](reference-checks/01-refs-01-03.md)، و[04–06](reference-checks/02-refs-04-06.md)، و[07–09](reference-checks/03-refs-07-09.md)، و[10–12](reference-checks/04-refs-10-12.md).

## ملاحظة بصرية: شارة Netlify

أُخذت لقطة فعلية لصفحة الأطلس المنشورة في نافذة `390×844` بكسل بعد اختيار مسار. ظهر إطار الشارة `nl-badge-frame` مثبتًا أسفل اليمين، بمقاس يقارب `194×64` بكسل، وتداخل بصريًا مع نص بطاقة الدرس الظاهرة. لذلك لا أصف العرض على الهاتف بأنه خالٍ من الحجب.

لم يظهر مصدر الشارة في ملفات الموقع؛ وتوضح وثائق Netlify أنها تُحقن من طرف المنصة، وأن إخفاءها عن جميع الزوار يتم من إعداد المشروع إذا كانت الخطة تسمح بذلك. مسار الإعداد هو **Project configuration → General → Powered by Netlify badge**. يمكن للزائر إخفاؤها محليًا من البطاقة، لكن ذلك يخص ذلك المتصفح والنطاق ولا يزيلها عن بقية الزوار. [8] لم يتوفر تسجيل دخول إلى لوحة Netlify في جلسة التحقق، لذلك بقي هذا التغيير غير منفذ ويحتاج إلى مالك الحساب.

## Search Console: ما جُهز وما يتطلب الحساب

ملفات SEO جاهزة، وملف `sitemap.xml` الحي يعرض الصفحات الست canonical على Netlify. لم أسجل الدخول إلى Google Search Console، ولم أضف ملكية أو أتحقق منها، ولم أرسل sitemap أو أطلب فهرسة أي عنوان.

بعد تسجيل الدخول إلى [Google Search Console](https://search.google.com/search-console)، أضف خاصية **URL-prefix** بعنوان `https://ali-faisal-portfolio.netlify.app/`، ثم أكمل إحدى وسائل إثبات الملكية التي يعرضها Google. يتطلب إرسال sitemap من تقرير Sitemaps أن تكون لديك صلاحية مالك للخاصية. [5] [6]

بعد التحقق، افتح تقرير **Sitemaps** وأرسل العنوان الكامل `https://ali-faisal-portfolio.netlify.app/sitemap.xml`. راجع حالة المعالجة والأخطاء في التقرير. إرسال الخريطة إشارة إلى Google وليس ضمانًا لجلبها أو زحف كل صفحاتها أو فهرستها، ولا يضمن ظهورًا فوريًا في نتائج البحث. [6] [7]

## ما بقي

يلزم مالك حساب Netlify إيقاف الشارة من إعداد المشروع إذا كان الخيار متاحًا في الخطة؛ وهذا يعالج التداخل الذي ظهر في لقطة الهاتف. ويلزم مالك الموقع تنفيذ التحقق من Search Console وإرسال sitemap. لم يُنفذ أي من هذين الإجراءين من هذه الجلسة. لم تُطور المسارات المستقبلية الستة، كما طلب المستخدم.

## المراجع

[1]: https://nodejs.org/en/about/previous-releases "Node.js release schedule and lifecycle statuses"
[2]: https://github.com/ali1nfosec/ali-faisal-portfolio/actions/runs/49175014888 "Quality checks for commit cc8138a"
[3]: https://github.com/ali1nfosec/ali-faisal-portfolio/actions/runs/49175014874 "Netlify deployment for commit cc8138a"
[4]: https://github.com/ali1nfosec/ali-faisal-portfolio/actions/runs/49175014920 "GitHub Pages deployment for commit cc8138a"
[5]: https://support.google.com/webmasters/answer/9008080?hl=en "Verify site ownership in Search Console"
[6]: https://support.google.com/webmasters/answer/7451001?hl=en "Search Console Sitemaps report"
[7]: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap "Build and submit a sitemap"
[8]: https://docs.netlify.com/manage/projects/powered-by-netlify-badge/ "Powered by Netlify badge settings"
