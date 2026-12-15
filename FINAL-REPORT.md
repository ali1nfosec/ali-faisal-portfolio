# التقرير النهائي لجولة التدقيق والإصلاح

> **تحديث الحالة — 16 ديسمبر 2026:** كان Netlify هو الأصل في هذا التقرير التاريخي. بعد تعذّر الوصول إلى إعداد الشارة من الجلسة، انتقل الأصل الحالي إلى GitHub Pages: <https://ali1nfosec.github.io/ali-faisal-portfolio/>. ينشر Netlify الآن تحويلًا دائمًا لكل المسارات إلى الصفحة النظيرة على GitHub Pages؛ لذلك لا تُعرض صفحات المشروع من نطاق Netlify. راجع [تقرير التحقق والتسليم الأحدث](docs/digital-security-atlas/release-verification-2026-12-16.md).

## الحالة الحالية

الرابط الرسمي هو:

<https://ali-faisal-portfolio.netlify.app/>

تم اعتماد اسم موقع Netlify `ali-faisal-portfolio`، وأصبح الموقع العام داخل فريق Netlify `malek-0x` الظاهر في جلسة الحساب الحالية. لم يتم شراء نطاق أو تفعيل خطة مدفوعة.

GitHub هو مصدر الملفات الأساسي:

- Portfolio: <https://github.com/ali1nfosec/ali-faisal-portfolio>
- Profile: <https://github.com/ali1nfosec>

## الإصلاحات المنفذة

- استكمال علامات الترجمة في الصفحات `index.html` و`learning.html` و`cv.html` و`roadmap.html` و`glossary.html`.
- ترجمة البطاقات والحالات والفقرات والأزرار والروابط وتعريفات Glossary نفسها.
- إضافة ترجمة لعناوين المتصفح، وتسميات زر اللغة وقائمة الهاتف.
- استمرار اللغة المختارة عبر الصفحات باستخدام `localStorage` مع ضبط `RTL/LTR`.
- تحديث رابط Portfolio داخل `CV.md` إلى الرابط الرسمي الجديد.
- إنشاء `CV.pdf` جديد بالرابط الرسمي الجديد. الملف صفحة واحدة بمقاس A4.
- إبقاء ملفات Markdown التعليمية English-first مع ترجمة واجهة الموقع، حتى لا توحي الواجهة بوجود ترجمة كاملة لمحتوى لم يُترجم كاملًا.
- إبقاء المستودعين السابقين وملفاتهما وتاريخهما دون حذف.

## إعداد Netlify وGitHub

تم ضبط موقع Netlify بالبيانات التالية:

- Site name: `ali-faisal-portfolio`
- Site URL: <https://ali-faisal-portfolio.netlify.app/>
- Git provider: GitHub
- Repository: `ali1nfosec/ali-faisal-portfolio`
- Production branch: `main`
- Build command: `bash build-static.sh`
- Publish directory: `dist`
- Team/account shown by Netlify API: `malek-0x`

إعداد الربط موجود داخل إعدادات الموقع، وليس داخل ملفات المشروع أو README. لم تُكتب أي رموز وصول داخل Git أو الملفات. تم اختبار النشر التلقائي عبر GitHub Actions. Workflow `Deploy to Netlify` نجح للـcommit `b8cd638ef14f9f43098028c2e4a2c8a2cde09269`، ورفع مجلد `dist` إلى موقع Netlify نفسه.

## نتائج الفحوص المحلية

- `node --check site.js`: نجح.
- `node tests/verify.mjs`: نجح.
- `git diff --check`: نجح.
- `./build-static.sh`: نجح.
- `CV.pdf`: صفحة واحدة A4، والرابط الموجود داخله هو `https://ali-faisal-portfolio.netlify.app/`.
- جميع مسارات الموقع العامة أعادت HTTP 200 بعد النشر.
- GitHub Actions: Workflow النشر إلى Netlify نجح للـcommit `b8cd638`.
- لا توجد روابط نشر إلى نطاق GitHub Pages أو Manus في الملفات الرسمية المعدلة.
- المستودعان `athar-volunteer-operations` و`digital-trust-lab` بقيا Private.
- مستودعا Portfolio وProfile بقيا Public.

## مسارات الاختبار العامة

- <https://ali-faisal-portfolio.netlify.app/>
- <https://ali-faisal-portfolio.netlify.app/learning.html>
- <https://ali-faisal-portfolio.netlify.app/cv.html>
- <https://ali-faisal-portfolio.netlify.app/roadmap.html>
- <https://ali-faisal-portfolio.netlify.app/glossary.html>
- <https://ali-faisal-portfolio.netlify.app/CV.pdf>
- <https://ali-faisal-portfolio.netlify.app/CV.md>
- <https://ali-faisal-portfolio.netlify.app/docs/learning-status.md>
- <https://ali-faisal-portfolio.netlify.app/docs/glossary.md>

يجب فتح هذه الروابط في نافذة خاصة أو دون تسجيل دخول. اختبار الوصول الخارجي لا يثبت الوصول من شبكة يمنية.

## اختبار اللغة

في كل صفحة، اضغط زر `العربية` ثم انتقل إلى صفحة أخرى. يجب أن تبقى العربية مفعلة، وأن يتغير اتجاه الصفحة إلى RTL. اضغط `English` للعودة إلى LTR. تم دعم عناوين الصفحات وتسميات قائمة الهاتف ضمن نفس منطق اللغة.

## الوصول من اليمن

لم يُنفذ اختبار فعلي من شبكة يمنية دون VPN. لا أصف الوصول من اليمن بأنه مثبت. للاختبار، افتح الرابط الرسمي من هاتف داخل اليمن بعد إيقاف VPN، باستخدام بيانات الهاتف أو Wi‑Fi المحلي، ثم سجّل الصفحة التي فشلت ووقت الاختبار واسم الشبكة ونوع الخطأ.

## ملاحظات الملكية

يظهر الموقع في فريق Netlify `malek-0x` داخل الجلسة التي تم بها إنشاء الحساب ونشر الموقع. يمكن تأكيد الملكية يدويًا بفتح Netlify Dashboard ثم Teams ثم `malek-0x`، وفتح مشروع `ali-faisal-portfolio` ومراجعة Repository وDeploys وAccess. لا ينبغي مشاركة أي رمز وصول أو كلمة مرور.
