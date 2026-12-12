# Digital Security Atlas / أطلس الأمن الرقمي

**A bilingual, source-led learning guide from everyday digital safety to responsible security practice.**  
**دليل تعلّم ثنائي اللغة يبدأ من الأمان الرقمي اليومي ويصل إلى الممارسة الأمنية المسؤولة.**

The Atlas is a public learning resource within Ali Faisal’s academic portfolio. It is not a certification, security audit, claim of professional expertise, or a promise that any product or user is perfectly protected. Its purpose is to make the field easier to understand, practice, and discuss with care.

الأطلس مورد تعليمي عام ضمن ملف علي فيصل الأكاديمي. لا يمثل شهادة أو تدقيقًا أمنيًا أو ادعاءً بالخبرة المهنية أو ضمانًا للحماية الكاملة. هدفه توضيح المجال ومفاهيمه وتشجيع التعلم المسؤول.

## Start

- **Interactive web guide:** [`academy.html`](../../academy.html)
- **Curriculum map:** [`CURRICULUM.md`](CURRICULUM.md)
- **Ethics and safety:** [`ethics-and-safety.md`](ethics-and-safety.md)
- **Project workbook:** [`PROJECT-WORKBOOK.md`](PROJECT-WORKBOOK.md)
- **Bilingual glossary:** [`glossary.md`](glossary.md)
- **Sources, versions, and caveats:** [`sources.md`](sources.md)
- **Twelve lesson briefs:** [`modules/`](modules/)
- **Original system map:** [`../../assets/atlas/system-map.svg`](../../assets/atlas/system-map.svg)
- **Web-request sequence source:** [`diagrams/web-request.mmd`](diagrams/web-request.mmd) · [rendered PNG](../../assets/atlas/web-request.png)

## What learners can do

By working through the material, a beginner should be able to explain core security ideas in plain language; distinguish a threat, weakness, incident, and risk; make a reasoned choice when a digital interaction feels suspicious; describe a simplified web request; recognize why authentication and authorization are different; identify when testing requires explicit scope; evaluate public-source claims without overstating certainty; and sketch a small, privacy-aware system with reasonable safeguards.

These are learning outcomes, not a guarantee of mastery. The guide deliberately asks learners to record uncertainty and evidence rather than claim a skill they have not demonstrated.

## How to use the web page

The page works as a static site and needs no account, backend, analytics, or third-party JavaScript. Its route explorer and scenario drills run locally in the browser. Lesson completion is saved in local storage on the current device only; it is not transmitted. Learners can clear it at any time. The page supports Arabic and English through the portfolio language switch.

To preview locally from the repository root:

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:3000/academy.html`.

## Content design

Each lesson connects a guiding question, a plain-language model, a real-world consequence, a safe exercise, and references. The 12 lessons form five stages: orientation; everyday resilience; systems foundations; secure design and authorized testing; investigation, response, and a capstone. The page is a guide, not a linear exam: learners may choose a practical starting route and return to foundations whenever needed.

## Safety boundary

Only practice on systems you own or are explicitly authorized to test, within the current written scope and applicable law. Do not use the examples to probe public sites, access other people’s accounts or data, bypass controls, disrupt services, or publish personal information. If an unexpected sensitive record appears during an authorized activity, stop, minimize access, preserve only what the program requests, and report privately through the designated channel. See [`ethics-and-safety.md`](ethics-and-safety.md).

## Maintenance

- Review external references periodically; organizations, policies, and program scopes change.
- Check the source version and the note about archived CISA awareness pages in [`sources.md`](sources.md).
- Keep examples fictional, non-clickable when they resemble a suspicious link, and free of personal data.
- Do not add claims about completion, impact, statistics, credentials, or experience unless Ali can substantiate them.
- Update both Arabic and English together when a concept changes, preserving meaning rather than translating word for word.

## License

This addition is distributed under the repository’s MIT License. External references, marks, and linked resources remain subject to their own owners’ terms. The Atlas’s diagram is an original project asset; see [`../../assets/atlas/system-map.svg`](../../assets/atlas/system-map.svg).
