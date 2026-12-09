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

## الصياغة الدقيقة لمسار HTB

يظهر في الحساب العام:

`HTB Academy — Web Penetration Tester Job-Role Path`

تصف هذه العبارة مسارًا تدريبيًا أتممت دراسته وفق سجلي الشخصي. لا يظهر ادعاء `HTB CWES Certified`. صفحة HTB الرسمية تميز بين إكمال المسار وبين الاعتماد الذي يتطلب استكمال المسار ثم اختبارًا عمليًا وتقريرًا احترافيًا [1] [2].

## ما لم أضعه

لم أضع عددًا غير موثق لمختبرات PortSwigger، ولم أضف تقارير اختراق أو خبرات وظيفية أو شهادات لم تُرسل تفاصيلها. لم أصف نفسي كخبير Linux أو مطور Full-Stack أو مختبر اختراق محترف.

## حالة التحقق

المستودعان السابقان أصبحا خاصين، وبقي `ali-faisal-portfolio` و`ali1nfosec` عامين. رُفعت إعادة بناء Portfolio في commit `12d1fa83f8629a3a59249ee7a1da52388d2967c9`، ثم سُجلت حالة النشر في commit `9d8d7cec28912da99f6b48feda3afb2113c5f703`. رُفع Profile README في commit `d14e8ad4d556688ea5b35f68c9c0fa2cbb404a9f`.

نجحت فحوص الجودة في GitHub Actions في run [48203157816](https://github.com/ali1nfosec/ali-faisal-portfolio/actions/runs/48203157816). لم يُنشر GitHub Pages لأن صلاحية GitHub Actions الحالية لا تسمح بإنشاء Pages site؛ فشل run [48203157871](https://github.com/ali1nfosec/ali-faisal-portfolio/actions/runs/48203157871) عند `Configure Pages` برسالة `Resource not accessible by integration`. واختبار الرابط العام أعاد `404`. لذلك لا أصف الموقع بأنه منشور.

## References

[1]: https://academy.hackthebox.com/path/preview/web-penetration-tester "HTB Web Penetration Tester Job Role Path"
[2]: https://academy.hackthebox.com/preview/certifications/htb-certified-web-exploitation-specialist "HTB Certified Web Exploitation Specialist"
[3]: https://portswigger.net/web-security/learning-paths "PortSwigger Web Security Academy Learning Paths"
[4]: https://owasp.org/www-project-web-security-testing-guide/ "OWASP Web Security Testing Guide"
[5]: https://www.nist.gov/cyberframework "NIST Cybersecurity Framework"
[6]: https://www.nist.gov/itl/ai-risk-management-framework "NIST AI Risk Management Framework"
