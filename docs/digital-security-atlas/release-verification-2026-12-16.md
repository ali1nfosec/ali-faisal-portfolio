# تقرير الإغلاق والتحقق — 16 ديسمبر 2026

> **تنبيه — تقرير تاريخي مستبدل:** يعكس هذا التقرير حالة 16 ديسمبر فقط. منذ 18 ديسمبر 2026 أصبح Netlify الموقع الرسمي، وGitHub Pages نسخة احتياطية مستقلة بلا تحويل أو ترويج عام. لا تستخدم روابط الاستضافة الواردة أدناه كمرجع للحالة الحالية؛ راجع [تقرير الاستقرار النهائي](../../FINAL-REPORT.md).

أصبح الموقع الأساسي منشورًا على [GitHub Pages](https://ali1nfosec.github.io/ali-faisal-portfolio/)، ويعيد نطاق Netlify القديم تحويلًا دائمًا إلى المسار المقابل. نجحت اختبارات الجودة ونشرا GitHub Pages وNetlify على الالتزام [b103575](https://github.com/ali1nfosec/ali-faisal-portfolio/commit/b103575c4c3a098d7d09fe0954dfe114ef0c1ed5). لم أُخفِ الشارة محليًا ولم أغيّر CSS أو JavaScript لهذا الغرض؛ لم يعد Netlify يقدّم صفحات الموقع للزوار.

**إعداد: Manus AI**  
**تاريخ الاختبار: 16 ديسمبر 2026**

## سبب الشارة وطريقة إزالتها

توضح وثائق Netlify أن الشارة تُحقن على حافة Netlify، ولا تأتي من ملفات الموقع أو بنائه. وتذكر أن مشاريع عامة جديدة على خطة Free منذ 19 أغسطس 2026 تبدأ والشارة مفعّلة، وأن إمكان تعطيلها يعتمد على الخطة وإعداد المشروع. كما أن إخفاءها من البطاقة يؤثر في متصفح الزائر وجهازه ونطاقه فقط، لا في بقية الزوار. [1]

تعذّر الوصول إلى إعدادات مشروع Netlify من هذه الجلسة: أعادت الواجهة `401`، ثم توقفت محاولة الدخول عند تحدي تحقق لم يكتمل. لذلك لم أتحقق من خطة المشروع ولم أغيّر إعداد الشارة داخل الحساب. لم أطلب كلمة مرور أو مفتاح API، ولم أجر ترقية أو تغيير فوترة.

استخدمت التفويض المتاح لنقل الأصل إلى GitHub Pages. يسلّم بناء Netlify الآن ملف `netlify/_redirects` إلى مجلد النشر، ويحوّل كل المسارات إلى المسار النظير على GitHub Pages برد `301` إلزامي. توثيق Netlify يؤكد أن ملف `_redirects` يعمل من مجلد النشر ويدعم الوجهات الخارجية والتحويلات الدائمة. [2]

في الاختبار الحي، أعادت صفحات الجذر والصفحات الست وملفات Sitemap وRobots والأصول المهمة رد `301` من نطاق Netlify إلى العنوان الصحيح على GitHub Pages. أُبقيت معاملات الاستعلام في التحويل أيضًا. صار المستخدم يتلقى HTML من GitHub Pages، لا صفحة Netlify؛ لذلك لا يوجد كود شارة Netlify في صفحات الموقع الأساسية.

## الخطة والتكلفة

لم تُستخدم خطة مدفوعة ولم تُجر أي دفعة. تُظهر صفحة Netlify العامة وقت التحقق Free بسعر `$0`، وPersonal بسعر `$9` شهريًا، وPro بسعر `$20` شهريًا، مع حزم أرصدة قد تضيف تكاليف حسب الاستخدام. هذه أسعار عامة وليست تحققًا من خطة المشروع أو عرضًا لحسابه؛ الخطة الفعلية لم تُعرف بسبب تعذر الدخول. [3]

تنشر GitHub Pages من خلال GitHub Actions، وتذكر وثائق GitHub أن الخدمة متاحة للمستودعات العامة على GitHub Free. المستودع الحالي عام، وسير عمل النشر إلى Pages مستخدم بالفعل. [4] [9]

## نتائج النشر والاختبار الحي

| الفحص | النتيجة المؤكدة |
|---|---|
| الصفحة الرئيسية وLearning وAtlas وGlossary وCV وRoadmap على GitHub Pages | `200` لكل صفحة؛ canonical وOpen Graph يشيران إلى المسار الصحيح على GitHub Pages؛ لا يظهر نص الشارة في HTML المسترجع. |
| Robots وSitemap وصورة Open Graph ومخطط الأطلس وPDF السيرة | `200` لكل مورد مختبر. يحتوي Sitemap على الصفحات الست فقط، وتاريخ `lastmod` فيها `2026-12-16`. |
| النطاق القديم `ali-faisal-portfolio.netlify.app` | `301` إلى النسخة النظيرة من الصفحة أو المورد على GitHub Pages. شمل الاختبار المسارات الستة، وSitemap وRobots، وملف PDF، وصورة المخطط، واستعلامًا على رابط الأطلس؛ حُفظ الاستعلام. |
| Playwright على الملفات محليًا | `11/11` اختبارًا ناجحًا بعد `npm ci`، ثم نجاح فحص المحتوى وSEO والبناء وفحوص JavaScript وJSON والأسرار. |
| Playwright على الموقع المنشور | `11/11` اختبارًا ناجحًا باستخدام `BASE_URL=https://ali1nfosec.github.io/ali-faisal-portfolio/` وسياق متصفح جديد بلا حالة محفوظة. |

شملت اختبارات المتصفح المسارات التعليمية الأربعة A–D وأسماء الدروس وترتيبها وروابطها وحالة الاختيار والتبديل بين المسارات واللغتين. كما اختبرت سيناريوهات المختبر الأربعة بالعربية والإنجليزية، وتغيير الإجابة قبل الانتقال، وبقاء التفسير وزر المتابعة، وصحة احتساب النقاط مرة واحدة. اختُبرت أسئلة الدروس بعد تبديل اللغة، وحفظ التقدم واستعادته ومسحه، والبحث في الدروس والقاموس، والتنقل أمامًا وخلفًا في مخطط طلب الويب، وزر بدء المسار والروابط التي تكشفها نتائج البحث.

اختُبرت نسخة سطح المكتب عند `1280×900` ومحاكاة هاتف عند `390×844`. في السياق النظيف، مر الاختبار على الصفحات الست في العرضين وفحص غياب إطار أو نص الشارة واتساع الصفحة. وعلى هاتف محاكى، اختير المسار D، ووُصل إلى آخر درس، وأثبت فحص `elementFromPoint` أن الرابط وزر بدء المسار هما العنصران اللذان يستقبلان النقر؛ فتح الرابط `#module-09` وفتح زر البدء `#module-01`. لم يُستخدم هاتف Android مادي أو متصفح حقيقي ثانٍ في هذا الاختبار؛ لذلك لا أصف النتيجة بأنها اختبار جهاز فعلي.

## SEO والعنوان الأساسي

العنوان الأساسي الوحيد الآن هو `https://ali1nfosec.github.io/ali-faisal-portfolio/`. جرى تحديث Canonical وOpen Graph وTwitter وJSON-LD والروابط في README وProfile README وCV وPDF السيرة و`robots.txt` و`sitemap.xml`. تحقق Playwright من البيانات الوصفية المميزة للصفحات الست، وتحقق HTTP من Sitemap وRobots وصورة Open Graph المنشورة. لم أضف مسارات `/ar/` أو `hreflang` شكليًا؛ صفحات الموقع الثنائية لم تُفصل إلى مسارات لغة مستقلة.

## سجل GitHub Actions

هذه التشغيلات مرتبطة بالالتزام `b103575c4c3a098d7d09fe0954dfe114ef0c1ed5` وانتهت جميعها بالحالة `success`:

- [Quality checks — run 49678257086](https://github.com/ali1nfosec/ali-faisal-portfolio/actions/runs/49678257086)
- [GitHub Pages — run 49678257087](https://github.com/ali1nfosec/ali-faisal-portfolio/actions/runs/49678257087)
- [Netlify redirect deployment — run 49678257088](https://github.com/ali1nfosec/ali-faisal-portfolio/actions/runs/49678257088)

يستخدم Workflow الجودة Node.js 24. يشغّل النشر إلى GitHub Pages تلقائيًا عند الدفع إلى `main`، كما يعيد Workflow Netlify بناء مجلد `dist` ونشر قاعدة التحويل تلقائيًا.

## مراجعة الروابط الخارجية

سجّل الفحص السابق في 15 ديسمبر سبعة ردود `403` وثلاثة `503`، ولم يسجّل `404`. في إعادة القياس بـ`curl` يوم 16 ديسمبر، بقيت ثمانية من الوجهات التي شملها الفحص تعيد `403`: سبعة روابط CISA ورابط شرح DNS لدى Cloudflare. لكن أداة استخراج محتوى الويب جلبت محتوى صفحات CISA MFA وSecure Our World وCloudflare DNS. لذلك لا أعدّ هذه الاستجابات دليلًا على أن الصفحات مكسورة؛ هي اختلاف وصول بين عميل الفحص ومصدر الصفحة. صفحة CISA MFA تعرّف محتواها بأنه مؤرشف.

عادت روابط مسرد NIST وSP 800-30 وSP 800-115 ونسخة PDF الرسمية بـ`200` في فحص HTTP الحالي. صفحة NIST لـSP 800-115 تعرض تاريخ النشر سبتمبر 2008 وغرض الدليل، وملف PDF الرسمي يعرض العنوان والمحتوى نفسيهما. بقيت صفحة CSRC الرابط الأساسي في الدرس، وأضيف رابط PDF الرسمي الموازي إلى قائمة المصادر. حُدّث تاريخ فحص مرجع الدرس إلى `2026-12-16`. [5] [6]

## Search Console والإجراء المتبقي

لم يُضف الموقع إلى Google Search Console، ولم تُثبت الملكية، ولم يُرسل Sitemap. لإكمال ذلك:

1. افتح [Google Search Console](https://search.google.com/search-console)، وأضف خاصية **URL prefix** بالرابط `https://ali1nfosec.github.io/ali-faisal-portfolio/`.
2. اختر طريقة إثبات الملكية التي يعرضها Google. يمكن استخدام وسم HTML بإضافة الرمز الذي يولده Google إلى `<head>` الصفحة الرئيسية ثم نشره، أو ملف HTML بإضافته إلى جذر المستودع ونشره. يجب أن يبقى رمز التحقق متاحًا كي تظل الملكية مثبتة. [7]
3. بعد التحقق، افتح تقرير **Sitemaps** وأرسل `https://ali1nfosec.github.io/ali-faisal-portfolio/sitemap.xml`. راجع حالة الجلب والقراءة في التقرير؛ إرسال الملف لا يعني أن كل عنوان سيُفهرس فورًا. [8]

## الروابط النهائية

- الموقع الأساسي: https://ali1nfosec.github.io/ali-faisal-portfolio/
- النطاق القديم الذي يحوّل إلى الأصل: https://ali-faisal-portfolio.netlify.app/
- الأطلس: https://ali1nfosec.github.io/ali-faisal-portfolio/academy.html
- السيرة المنشورة: https://ali1nfosec.github.io/ali-faisal-portfolio/cv.html
- Sitemap: https://ali1nfosec.github.io/ali-faisal-portfolio/sitemap.xml
- الالتزام: https://github.com/ali1nfosec/ali-faisal-portfolio/commit/b103575c4c3a098d7d09fe0954dfe114ef0c1ed5

## References

[1]: https://docs.netlify.com/manage/projects/powered-by-netlify-badge/ "Powered by Netlify badge"
[2]: https://docs.netlify.com/manage/routing/redirects/overview/ "Redirects and rewrites"
[3]: https://www.netlify.com/pricing/ "Netlify pricing"
[4]: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site "Configuring a publishing source for your GitHub Pages site"
[5]: https://csrc.nist.gov/pubs/sp/800/115/final "NIST SP 800-115"
[6]: https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-115.pdf "NIST SP 800-115 PDF"
[7]: https://support.google.com/webmasters/answer/9008080?hl=en "Verify your site ownership"
[8]: https://support.google.com/webmasters/answer/7451001?hl=en "Manage your sitemaps using the Sitemaps report"
[9]: https://docs.github.com/en/get-started/learning-about-github/githubs-plans "GitHub's plans"
