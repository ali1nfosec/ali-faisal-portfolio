# Learning References and Status Map

هذه الصفحة تكمل `learning.html`. كل مجموعة تربط المفاهيم بمراجع أصلية أو مهنية، وتوضح هل استُكشفت، أم ما زالت قيد الدراسة، أم طُبقت في أحد النموذجين. الروابط مراجع للتعلم وليست ادعاء اعتماد أو شراكة.

## Information Systems Engineering

| Concepts | Status | Reference |
|---|---|---|
| Information Systems; people, processes, data, technology; information management; reporting and decision support | Currently studying | [U.S. National Archives — Records Management](https://www.archives.gov/records-mgmt) |
| Systems Analysis and Design; requirements engineering; functional and non-functional requirements; stakeholder analysis; use cases; SDLC | Applied in project | [ISO/IEC/IEEE 29148 overview](https://www.iso.org/standard/72089.html) |
| Data Flow Diagrams; process modeling; UX and accessibility | Applied in project | [W3C Web Accessibility Initiative](https://www.w3.org/WAI/fundamentals/accessibility-intro/) |
| Database design; ERD; primary keys; foreign keys; normalization; SQL; CRUD | Applied in project | [PostgreSQL Documentation — Data Definition](https://www.postgresql.org/docs/current/ddl.html) |
| APIs and integration | Currently studying | [MDN — Web APIs](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Web_APIs) |

## Cybersecurity

| Concepts | Status | Reference |
|---|---|---|
| CIA Triad; vulnerabilities; risk; privacy by design; data minimization | Applied in project | [NIST Privacy Framework](https://www.nist.gov/privacy-framework) |
| Authentication; authorization; RBAC; least privilege; sessions and cookies | Currently studying; UI applied in Athar | [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) and [MDN Cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) |
| Hashing and encryption | Currently studying | [NIST Cryptographic Standards and Guidelines](https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines) |
| HTTP and HTTPS; requests and responses | Explored and applied in web projects | [MDN HTTP Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview) |
| XSS; SQL Injection; Broken Access Control; OWASP Top 10 | Applied as review boundaries, not an audit | [OWASP Top 10](https://owasp.org/projects/top-ten), [MDN XSS](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS), and [OWASP SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) |
| Threat modeling | Applied in documentation | [OWASP Threat Modeling Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) |
| Logging and monitoring | Applied as a small fictional audit log | [NIST Log Management](https://csrc.nist.gov/projects/log-management) |
| Backup and recovery | Currently studying; limitation documented | [CISA — Back Up Business Data](https://www.cisa.gov/stopransomware/backups) |
| Incident response | Explored in the Trust Lab safety guidance | [NIST Computer Security Incident Handling Guide](https://csrc.nist.gov/pubs/sp/800/61/r2/final) |

## Networking and Linux

| Concepts | Status | Reference |
|---|---|---|
| IP; DNS; TCP; UDP; ports; HTTP request and response | Explored | [IETF RFC Editor](https://www.rfc-editor.org/) and [MDN HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) |
| Linux filesystem; permissions; processes; services; environment variables; troubleshooting | Currently studying | [Linux man-pages project](https://man7.org/linux/man-pages/) |

## Artificial Intelligence

| Concepts | Status | Reference |
|---|---|---|
| AI; ML; deep learning; generative AI; LLMs | Currently studying | [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) |
| Prompting; hallucinations; verification | Currently studying | [OpenAI Model Spec](https://model-spec.openai.com/) |
| Responsible AI; privacy and AI; practical AI in information systems | Applied as design boundaries | [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework) and [NIST Generative AI Profile](https://www.nist.gov/itl/ai-risk-management-framework/ai-rmf-generative-artificial-intelligence-profile) |

## How to use the status labels

- **Concepts explored:** I can define the idea and recognize it in an example, but I do not present it as mastery.
- **Currently studying:** I understand the introductory model and need more practice, labs, or formal coursework.
- **Applied in project:** A visible design decision, document, test, or working feature demonstrates the concept in this portfolio. It does not mean the project is production-grade.

## Source integrity note

The references above are public learning sources. The projects do not claim endorsement, certification, partnership, or compliance with any referenced institution. OWASP describes its Top 10 as an awareness standard for critical web application risks, MDN documents browser security mechanisms and unsafe HTML sinks, NIST describes its AI RMF as a voluntary framework for incorporating trustworthiness into AI design and use, and GitHub Pages documents branch-based static publishing. These references informed learning and review; they are not audit certificates.
