# تقرير انتقال الحساب إلى Learning Portfolio

## القرار المنفذ

تحول الحساب العام من عرض نماذج برمجية لم يكن علي فيصل مرتاحًا لشرحها إلى سجل تعلم أكاديمي وتقني. أصبح التركيز على الاستعداد لدراسة Information Systems Engineering، مع اهتمام مركز بأمن تطبيقات الويب.

تم جعل مستودعي المشاريع السابقين Private عبر GitHub مع الحفاظ على تاريخ الـcommits والملفات. أزيلت روابطهما وصورهما وأزرارهما من Portfolio وProfile README.

## المحتوى العام الجديد

يحتوي `ali-faisal-portfolio` الآن على:

- صفحة تعريف تعكس التعليم والاتجاه الأكاديمي والمستوى الحقيقي.
- Learning Portfolio يشرح أمن الويب وهندسة نظم المعلومات والشبكات وLinux والأمن السيبراني والذكاء الاصطناعي.
- سيرة ذاتية من صفحة واحدة.
- قاموس عربي إنجليزي.
- خارطة طريق تطوعية للمبتدئين.
- ملاحظات عن أمن الويب ونظم المعلومات.
- مصادر HTB وPortSwigger وOWASP وMDN وNIST وW3C.
- فحوص آلية تتأكد من وجود الصفحات وعدم عودة روابط أو نصوص المشاريع الخاصة إلى النسخة العامة.
- ملفات مستقلة لأساسيات قواعد البيانات وSQL، Linux، الشبكات، البرمجة، تحليل وتصميم النظم، الأمن السيبراني، والذكاء الاصطناعي والتحول الرقمي.
- نسخة `CV.pdf` أكاديمية من صفحة واحدة، مع إبقاء `CV.md` كنص قابل للقراءة.

## الصياغة الدقيقة لمسار HTB

يظهر في الحساب العام:

`HTB Academy — Web Penetration Tester Job-Role Path`

تصف هذه العبارة مسارًا تدريبيًا أتممت دراسته وفق سجلي الشخصي. لا يظهر ادعاء `HTB CWES Certified`. صفحة HTB الرسمية تميز بين إكمال المسار وبين الاعتماد الذي يتطلب استكمال المسار ثم اختبارًا عمليًا وتقريرًا احترافيًا [1] [2].

## ما لم أضعه

لم أضع عددًا غير موثق لمختبرات PortSwigger، ولم أضف تقارير اختراق أو خبرات وظيفية أو شهادات لم تُرسل تفاصيلها. لم أصف نفسي كخبير Linux أو مطور Full-Stack أو مختبر اختراق محترف.

## حالة التحقق

المستودعان السابقان أصبحا خاصين، وبقي `ali-faisal-portfolio` و`ali1nfosec` عامين. commit المحتوى النهائي في Portfolio هو `eda9c9822fe65cf17618a0453966bb86808fc535`، وآخر commit في Portfolio هو `e24899fcd6a603301fb332abd315309684499d0b`. آخر commit في Profile README هو `3a96e65095dcae5ec819c2acc57a9c315c9028b5`.

أصبح GitHub Pages مفعّلًا بمصدر `GitHub Actions`. نجحت فحوص الجودة في run [48209974656](https://github.com/ali1nfosec/ali-faisal-portfolio/actions/runs/48209974656)، ونجح النشر في run [48209974682](https://github.com/ali1nfosec/ali-faisal-portfolio/actions/runs/48209974682). يفتح الموقع كزائر على [الرابط المنشور](https://ali1nfosec.github.io/ali-faisal-portfolio/) ويعيد `200` للصفحات الرئيسية و`CV.pdf` والملفات التعليمية. تم تحديث Actions إلى إصدارات Node.js 24 الحالية، ولم يعد تحذير Node.js 20 يظهر في آخر تشغيل.

## References

[1]: https://academy.hackthebox.com/path/preview/web-penetration-tester "HTB Web Penetration Tester Job Role Path"
[2]: https://academy.hackthebox.com/preview/certifications/htb-certified-web-exploitation-specialist "HTB Certified Web Exploitation Specialist"
[3]: https://portswigger.net/web-security/learning-paths "PortSwigger Web Security Academy Learning Paths"
[4]: https://owasp.org/www-project-web-security-testing-guide/ "OWASP Web Security Testing Guide"
[5]: https://www.nist.gov/cyberframework "NIST Cybersecurity Framework"
[6]: https://www.nist.gov/itl/ai-risk-management-framework "NIST AI Risk Management Framework"
