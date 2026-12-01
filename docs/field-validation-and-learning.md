# Field Validation, Feedback, and Learning Log

## Why this document exists

The prototypes are ready for structured feedback, but no real beneficiary workshop or satisfaction study has been claimed. This document keeps that boundary explicit while providing a usable field-validation method for a future small, consented session.

## Current evidence status

- The current release contains implementation checks, accessibility review notes, and fictional-data demonstrations.
- It does **not** contain participant opinions, measured adoption, measured learning gains, or proof of community impact.
- No names, contact details, recordings, or beneficiary data should be collected for a casual portfolio review.
- If a future session is run, the results should be reported with method, date, participant count, task wording, limitations, and the exact change made afterward.

## Field-validation protocol

A lightweight session can be run with 3–5 consenting students, volunteers, or coordinators who are representative of the intended audience. Use fictional records only. Explain that the prototype is educational, that participation is optional, and that feedback can be withdrawn. Avoid collecting identity documents, real volunteer histories, real scam messages, or sensitive community cases.

### Athar tasks

1. Find the number of open tasks and explain what that number means.
2. Add a fictional volunteer with one skill.
3. Create a fictional task and assign it.
4. Record 1.5 fictional hours and locate the updated total.
5. Find the privacy boundary and explain why localStorage is not production security.

### Digital Trust Lab tasks

1. Classify a fictional message without opening any link.
2. Identify two warning signs.
3. Name one independent verification step.
4. Complete the fourteen-scenario flow, including one safe-looking and one insufficient-information scenario, and explain one lesson learned.
5. Switch language and describe whether the Arabic/English direction remains readable.

### Questions to ask after each task

- What did you expect to happen?
- What was confusing or slower than expected?
- Which label or explanation would you change?
- Did the interface encourage a safer or clearer decision? Why?
- What would be unsafe to add to a real version without authentication, access control, and a protected backend?

## Feedback record template

For each session, record only aggregated notes:

| Field | Example format |
|---|---|
| Date and version | `YYYY-MM-DD`, commit or release identifier |
| Participant context | `student`, `volunteer`, or `coordinator`; no name |
| Task | `Athar task 3` or `Trust Lab task 2` |
| Observed friction | Short factual observation |
| Participant suggestion | Paraphrase; do not publish identifying quotes without consent |
| Decision | `accept`, `defer`, or `reject` |
| Change made | File, UI label, rule, or documentation update |
| Reason | Safety, clarity, accessibility, or scope |
| Follow-up check | How the change was re-tested |

## Current improvement backlog based on self-review

These are engineering observations, not participant findings:

1. Keep the browser-only boundary visible wherever a user might mistake the role switcher for real authorization.
2. Keep fictional-data labels near exports and reset controls so a CSV is not mistaken for an institutional report.
3. Make the independent-verification step prominent in every Trust Lab scenario rather than relying on the final score.
4. Preserve Arabic RTL and English LTR checks whenever navigation labels or scenario content change.
5. Prefer small deterministic rules over adding AI when a safety explanation can be written and tested directly.

## Lessons learned so far

### Core learning axes

- **Systems thinking:** a useful screen depends on people, process, data, roles, and decision points. Athar made this visible through the task workflow, data model, and reports.
- **Security boundaries:** hiding a button is not server authorization; localStorage is not a secure database; a quiz is not a message scanner. Writing these limits improved the design more than adding decorative features.
- **Information quality:** a report is useful only when its source, meaning, and limitations are clear. Fictional records make demonstrations safe but cannot prove community impact.
- **Human-centered explanation:** Arabic explanations, English terms, independent verification steps, and low-bandwidth-friendly pages make the learning path more accessible to non-specialists.

### Complementary learning axes

- **Networking and Linux:** understanding DNS, HTTP, permissions, processes, and troubleshooting helps explain what sits beneath the interface and how to investigate failures without guessing.
- **AI literacy:** AI can help organize or explain information, but deterministic rules are preferable when they are easier to audit. Sensitive data should not be pasted into an unverified tool.
- **Accessibility and localization:** RTL/LTR, responsive tables, labels, focus states, and reduced motion are system requirements, not cosmetic extras.
- **Documentation and communication:** diagrams, use cases, threat models, test evidence, and honest contribution notes help another person inspect the work and continue it.

## How the learning helps in real settings

In a small volunteer initiative, the core axes help a coordinator see the difference between a task list and an accountable workflow: who owns a task, what state it is in, how hours are recorded, and what data should not be collected. In a school or community workshop, Digital Trust Lab turns abstract warnings into a repeatable decision pattern: pause, inspect, verify independently, and protect the account. In both settings, the complementary axes help keep the tool lightweight, understandable on a phone, and honest about what it cannot safely do.

## What would count as a responsible next release

A future release may claim field evidence only after a consented session is completed, the observations are recorded using the template above, changes are implemented, and the same tasks are re-tested. Until then, this portfolio presents the prototypes as tested educational work—not as validated production systems or proven impact programs.
