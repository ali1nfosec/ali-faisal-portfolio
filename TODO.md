# Delivery Checklist

## Profile and portfolio

- [x] The home page identifies Ali Faisal as a 2025 Yemeni secondary-school graduate preparing for university.
- [x] The profile explains Information Systems Engineering, cybersecurity, AI, information management, digital transformation, privacy, and technology for social impact without claiming mastery.
- [x] The site presents completed evidence before future ambitions.
- [x] The site is bilingual with an English-first default and an Arabic RTL mode.
- [x] Contact information uses `ali.infosec01@gmail.com` and does not expose additional personal data.
- [x] The page is responsive at desktop and mobile widths.

## Learning Journey and Practical Knowledge

- [x] Information Systems Engineering concepts have Arabic explanations, English terms, real examples, beginner pitfalls, and links to Athar or Digital Trust Lab.
- [x] Security concepts include CIA, authentication/authorization, RBAC, least privilege, hashing/encryption, HTTP(S), cookies/sessions, validation, XSS, SQL injection, broken access control, OWASP, threat modeling, risk, logging, backups, privacy by design, minimization, incident response, MFA, and secure defaults.
- [x] Networking/Linux concepts include IP, DNS, TCP/UDP, ports, HTTP, Linux files, commands, permissions, processes, services, environment variables, and troubleshooting.
- [x] AI concepts distinguish AI/ML/deep learning, generative AI, LLMs, prompting, hallucinations, responsible AI, privacy, and information-system applications.
- [x] The copy distinguishes explored topics from concepts currently being learned.

## Athar Volunteer Operations System

- [x] The demo has a dashboard showing volunteers, active tasks, hours, needs, and recent activity.
- [x] Fictional volunteer records can be added, edited, deleted, searched, and reset.
- [x] Skills can be assigned/displayed for fictional volunteers.
- [x] Tasks can be created, assigned, and moved between visible statuses.
- [x] Volunteer hours can be logged and reflected in totals.
- [x] Needs can be added and moved through a simple workflow.
- [x] A CSV report can be exported from the current fictional demo state.
- [x] Arabic RTL and English LTR modes work.
- [x] The UI is responsive and contains a clear weak-connection/zero-backend boundary note.
- [x] Role selection changes available demo actions and is labelled as UI-only demonstration.
- [x] Audit events and a security/privacy panel are visible.
- [x] Documentation covers requirements, stakeholders, use cases, DFD, ERD, architecture, workflow, testing, and threat boundaries.

## Digital Trust Lab

- [x] Fourteen fictional scenarios exist: ten suspicious cases plus safe-looking and insufficient-information cases.
- [x] Each scenario supports three-way classification, correct and incorrect warning-sign options, explanation, verification guidance, and safety action.
- [x] The quiz has a clear progress indicator, score, final level, explanations, and retry.
- [x] Arabic and English modes work.
- [x] The experience is mobile-friendly and does not submit user content anywhere.
- [x] The family/student safety guide is present.
- [x] Documentation connects the experience to phishing, social engineering, identity impersonation, domain verification, password security, MFA, privacy, digital literacy, and risk awareness.

## Verification and release hygiene

- [x] The dev server starts on the configured port.
- [x] `manus-routes.json` matches the page set.
- [x] All internal links resolve.
- [x] No visible button is decorative-only.
- [x] Athar CSV export guards formula-like prefixes after whitespace/control characters.
- [x] Athar Volunteer role has an explicit fictional identity selector and edit action.
- [x] Trust Lab renders scenario content with safe DOM APIs rather than innerHTML.
- [x] GitHub Actions workflow checks syntax, routes, local links, scenario structure, and obvious secret material.
- [x] Arabic project explanation guide and official learning-reference matrix are present.
- [x] No console errors were observed during the direct interactive pass.
- [x] No API keys, passwords, real beneficiary data, or private tokens exist in the repository.
- [x] The repository README is truthful about authorship and tool-assisted development.
- [x] The managed project is saved to a checkpoint after validation.
- [x] GitHub account and the three public repositories are connected and source was uploaded.
- [ ] GitHub profile metadata, pinned repositories, and Pages settings require a GitHub token/browser permission that is not available to the current connector scope.
