# Sources & version notes / المصادر وملاحظات الإصدارات

**Reviewed for this release: 13 December 2026.** External organizations may update pages, move URLs, change product interfaces, or retire guidance. Check the current source before relying on it. A link is a reading recommendation, not a certification of all content on the destination page.

**مراجعة هذه النسخة: 13 ديسمبر 2026.** قد تحدث الجهات صفحاتها أو تنقل الروابط أو تغير واجهات المنتجات أو تسحب إرشاداتها. راجع المصدر الحالي قبل الاعتماد عليه. رابط القراءة لا يعني اعتماد كل ما في الصفحة.

**NIST SP 800-61 Rev. 3 status checked: 23 December 2026.** This specific publication record was verified against NIST; this date does not imply that every external link below was rechecked.

**تم التحقق من حالة NIST SP 800-61 Rev. 3 في 23 ديسمبر 2026.** روجعت صفحة هذا المنشور لدى NIST تحديدًا؛ ولا يعني ذلك إعادة فحص جميع الروابط الخارجية أدناه.

## Security, privacy, and risk

- [NIST Cybersecurity Framework (CSF) 2.0](https://www.nist.gov/cyberframework) — high-level cybersecurity risk outcomes and guidance; it does not prescribe one implementation.
- [NIST CSF 2.0 — official PDF](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf) — includes Govern, Identify, Protect, Detect, Respond, and Recover functions.
- [NIST Privacy Framework](https://www.nist.gov/privacy-framework) and [Privacy Framework 1.1 PDF](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf) — privacy risk management, including problems individuals may experience from data processing.
- [NIST SP 800-30 Rev. 1](https://csrc.nist.gov/pubs/sp/800/30/r1/final) — guidance on risk assessments; not a substitute for a context-specific assessment.
- [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) — final incident-response publication, issued April 2025; supersedes Rev. 2. Verified on 23 December 2026.
- [NIST glossary: Information Security](https://csrc.nist.gov/glossary/term/information_security), [Confidentiality](https://csrc.nist.gov/glossary/term/confidentiality), and [Cybersecurity Risk](https://csrc.nist.gov/glossary/term/cybersecurity_risk) — terminology references whose scope should be stated.

## Everyday security, accounts, and incident response

- [CISA Secure Our World](https://www.cisa.gov/secure-our-world) — current landing point for public awareness resources; check the specific linked page and its status.
- [CISA: Strong passwords](https://www.cisa.gov/secure-our-world/use-strong-passwords), [MFA](https://www.cisa.gov/secure-our-world/turn-mfa), and [phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing) — legacy awareness material useful for introductory principles. **The individual pages identify themselves as archived/possibly not current; do not present them as up-to-date operational policy.** For a current account or device problem, consult the service provider or responsible IT team.
- [Google Safety Center: Authentication](https://safety.google/intl/en_us/safety/authentication/) — product-specific descriptions of Google authentication features; do not generalize feature availability to every provider.
- [FTC: Recover a hacked email or social-media account](https://consumer.ftc.gov/articles/how-recover-your-hacked-email-or-social-media-account) — public consumer guidance from the U.S.; service recovery procedures differ.
- [CISA: Ransomware response](https://www.cisa.gov/stopransomware/ive-been-hit-ransomware) — organizational guidance. Do not apply enterprise response steps blindly to a personal device; seek appropriate help.
- [CISA: Incident Response Plan (IRP) Basics](https://www.cisa.gov/resources-tools/resources/incident-response-plan-irp-basics) — organizational planning guidance published by CISA; distinguish it from a personal account-recovery procedure.

## Networking and web foundations

- [RFC 1034: Domain Names—Concepts and Facilities](https://www.rfc-editor.org/rfc/rfc1034.html) — DNS naming concepts and resolution.
- [RFC 1122: Requirements for Internet Hosts—Communication Layers](https://www.rfc-editor.org/rfc/rfc1122.html) — host communication requirements and protocol-layer distinctions.
- [RFC 9293: Transmission Control Protocol (TCP)](https://www.rfc-editor.org/rfc/rfc9293.html) — TCP semantics, including an ordered reliable byte stream.
- [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html) — methods, status codes, and request/response semantics; transport details vary by HTTP version.
- [RFC 8446: TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446.html) — TLS 1.3 protocol properties. Encryption of a connection does not establish that a site's claims or intentions are trustworthy.
- [MDN: HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview), [cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies), and [authentication](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Authentication) — explanatory references for browser and application behavior.

## Web application security and learning labs

- [NIST SP 800-115: Technical Guide to Information Security Testing and Assessment](https://csrc.nist.gov/pubs/sp/800/115/final) — [official NIST PDF](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-115.pdf). Foundational guidance on planning tests, analyzing findings, and developing mitigations; **published September 2008**, so use it for enduring planning concepts, not as current operational policy. Current authorization and program scope take precedence.
- [OWASP Top 10:2025](https://top10.owasp.org/2025/en/) — the official awareness list for prominent web-application risks; not a complete audit checklist or proof that a particular application has a flaw.
- [OWASP Web Security Testing Guide 4.2](https://wstg.owasp.org/v4.2/) — stable testing guidance; use only in an explicitly authorized environment and note that a test guide cannot prove the absence of risk.
- [OWASP Injection (2025)](https://top10.owasp.org/2025/en/A05_2025-Injection/) — conceptual risk category and prevention direction.
- [MITRE CWE](https://cwe.mitre.org/about/index.html) — common weakness types; a CWE label is not automatically a confirmed vulnerability in one product.
- [PortSwigger Web Security Academy](https://portswigger.net/web-security/) — free educational materials and intentionally vulnerable labs designed for learning. Follow the platform terms and stay in its training environments.

## Bug bounty, disclosure, threat intelligence, and OSINT

- [HackerOne Safe Harbor overview and FAQ](https://docs.hackerone.com/en/articles/8494502-safe-harbor-overview-faq) — the protection described is constrained by program policy and scope; it does not itself expand scope.
- [NASA Vulnerability Disclosure Program policy on Bugcrowd](https://bugcrowd.com/engagements/nasa-vdp) — a concrete public policy example. It applies to that program only; read the current policy before any activity.
- [Bugcrowd glossary: Bug Bounty Program](https://www.bugcrowd.com/glossary/bug-bounty-program-bbp/) — general topical orientation; it is not permission to test any specific asset or a substitute for current program scope.
- [NIST SP 800-150: Guide to Cyber Threat Information Sharing](https://csrc.nist.gov/pubs/sp/800/150/final) — threat-information sharing considerations.
- [FIRST Traffic Light Protocol 2.0](https://www.first.org/tlp/) — TLP labels help communicate sharing boundaries. TLP is not a formal classification scheme; respect source instructions and do not broaden distribution without permission.
- [MITRE ATT&CK](https://attack.mitre.org/) — a knowledge base of observed adversary tactics and techniques, not a prediction that every actor follows a fixed sequence.
- [OHCHR Berkeley Protocol on Digital Open Source Investigations](https://www.ohchr.org/sites/default/files/2024-01/OHCHR_BerkeleyProtocol.pdf) — investigation principles including accuracy, data minimization, privacy, and dignity. Its full context and intended audience matter.

## How sources are used

The page uses short explanations and points to primary or established educational sources. It does not reproduce full proprietary material, program policies, or standards. Where guidance depends on a service, device, jurisdiction, version, or program, the lesson says so and directs the reader to the current owner source. External availability may vary by location.

Each lesson's selected-reference card identifies the source, its title and type, the part of the lesson it supports, and the date the page was last checked. The lesson's explanation appears first; the reference offers the primary wording, technical detail, or further study. A date is shown only after opening the source page directly. A search-result snippet alone is not treated as verification.
