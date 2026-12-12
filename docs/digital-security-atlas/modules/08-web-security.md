# 08 — Web weaknesses & secure design / نقاط ضعف الويب والتصميم الآمن

**Stage:** 03 · Secure design  
**Guiding question:** What design choice allowed a weakness, and what change removes the cause?

## Core idea

OWASP Top 10:2025 is an awareness list of prominent web application risk categories; it is not a test report or complete audit checklist. Common themes include access-control failures, insecure configuration, software-supply-chain weaknesses, cryptographic failures, injection, insecure design, authentication failures, integrity failures, logging/alerting failures, and mishandling exceptional conditions. A category name is not evidence that one specific application is vulnerable.

قائمة OWASP Top 10:2025 توعوية بفئات بارزة من مخاطر تطبيقات الويب؛ وليست تقرير اختبار أو قائمة تدقيق كاملة. من موضوعاتها خلل التحكم بالوصول، والإعداد غير الآمن، ومشكلات سلسلة توريد البرمجيات، والإخفاقات التشفيرية، والحقن، والتصميم غير الآمن، وإخفاقات المصادقة والتكامل والتسجيل والتنبيه ومعالجة الحالات الاستثنائية. اسم الفئة ليس دليلًا على ثغرة في تطبيق بعينه.

## Guided practice

For a fictional appointment app, identify where the server should enforce ownership of a record. Describe a defensive design: explicit authorization on the server, input validation at trust boundaries, safe APIs, limited data, and a regression check after a fix.

## Reflection

What is the difference between an observation, a confirmed weakness in an authorized environment, and a demonstrated impact?

## References

[OWASP Top 10:2025](https://top10.owasp.org/2025/en/) · [OWASP WSTG 4.2](https://wstg.owasp.org/v4.2/) · [OWASP Injection](https://top10.owasp.org/2025/en/A05_2025-Injection/) · [CWE](https://cwe.mitre.org/about/index.html) · [PortSwigger Academy](https://portswigger.net/web-security/)
