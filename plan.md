# Ali Faisal Portfolio — Implementation Plan

## Product direction

A calm, bilingual, evidence-first portfolio for Ali Faisal, a Yemeni secondary-school graduate preparing for university in Information Systems Engineering. The portfolio connects systems thinking, security and privacy, and technology for social impact through two working educational prototypes.

## Scope

- `index.html`: professional profile, academic interests, project evidence, and clear learning-stage positioning.
- `learning.html`: Arabic-first practical knowledge library with English technical terms, examples, beginner pitfalls, and project links.
- `athar.html`: working static prototype for volunteer operations using fictional demo data only.
- `digital-trust-lab.html`: working bilingual phishing and digital-safety quiz with ten scenarios, scoring, explanations, retry, and family/student guide.
- `docs/`: systems analysis, threat model, privacy boundary, testing evidence, and case studies.
- `README.md`: repository-level introduction and truthful contribution statement.

## Technical approach

The first release is deliberately dependency-light: semantic HTML, modern CSS, and vanilla JavaScript served by Python's standard HTTP server. This keeps the prototypes free to run, fast on weak connections, easy to inspect before interviews, and independent of paid APIs or secrets. Browser `localStorage` is used only for the Athar demo's fictional state; the interface explicitly states that it is not production authentication or a secure institutional database.

The Athar prototype includes a dashboard, fictional volunteer CRUD, skill display, task creation and status updates, hours logging, needs management, CSV export, role-aware UI demonstration, audit log, bilingual RTL/LTR presentation, reset-demo control, and security/privacy notes. The role selector demonstrates authorization concepts in the UI only; it does not claim server-side security.

The Digital Trust Lab is a self-contained educational experience. It contains ten fictional scenarios, answer selection, warning-sign selection, explanations, source-verification steps, safety actions, score, level, retry, bilingual content, and an offline-friendly safety guide. It does not inspect real messages or URLs and does not transmit user input.

## Design direction

### Three candidate styles

- **Editorial Civic Tech** (0.08): documentary layouts, paper-like surfaces, evidence tags, and restrained civic colors.
- **Quiet Systems Lab** (0.05): dark ink, signal blue, amber risk markers, technical diagrams, and focused panels.
- **Human Security Handbook** (0.07): warm neutral backgrounds, accessible cards, and workshop-style checklists.

### Chosen direction: Quiet Systems Lab

- **Design movement:** editorial systems dashboard blended with a civic-technology field notebook.
- **Core principles:** evidence before hype; calm over cyber theatrics; accessible by default; every interactive control must have a real outcome.
- **Color philosophy:** deep ink communicates seriousness, signal blue communicates dependable systems, mint indicates safe action, and amber marks caution without alarmism.
- **Layout paradigm:** asymmetrical editorial composition with a narrow evidence rail and wide content canvas instead of generic centered card grids.
- **Signature elements:** numbered section markers, small evidence labels, and thin connector lines that echo data flows.
- **Interaction philosophy:** controls explain themselves, progress is visible, destructive actions require clear intent, and demo boundaries are always close to the action.
- **Animation:** restrained 180–260ms fades and translated reveals only; no decorative motion that competes with reading or suggests false system activity.
- **Typography:** `Inter` for English UI and `Noto Sans Arabic` fallback for Arabic; large editorial headings, compact labels, readable body measure.
- **Brand essence:** practical systems that earn digital trust for people and communities. Personality: observant, responsible, useful.
- **Brand voice:** direct, honest, quietly ambitious. Example lines: “Build the system. Explain the boundary.” and “A prototype can be useful without pretending to be production.”
- **Wordmark/mark:** a split-square mark joining a data node with a human checkmark.
- **Signature brand color:** signal blue `#2f67ff`.

## Project structure

- Root HTML pages are independently openable and deployable.
- `styles.css` contains the shared visual system and responsive rules.
- `site.js` contains shared language/theme/navigation helpers.
- `athar.js` and `trust.js` own page-specific behavior and data.
- `docs/` contains the source documentation that supports the public-facing claims.
- `assets/mark.svg` is a lightweight original visual mark.
- `manus-routes.json` declares the navigable page set.

## Delivery and honesty rules

- No real personal or beneficiary data.
- No production-security claim for a browser-only prototype.
- No placeholder sections, fake testimonials, or future features presented as ready.
- Every visible feature in the demos must work or be removed.
- Public copy distinguishes explored concepts from demonstrated capability.
- GitHub connection and actual repository URLs are only added after the user authorizes the platform's GitHub confirmation flow and supplies/chooses the real account target.
