# Athar Volunteer Operations System — System Design Notes

## Problem statement

Small volunteer initiatives often coordinate people, tasks, hours, needs, and reporting through a mixture of spreadsheets, messages, and memory. The issue is not simply that there is no application. The issue is that the workflow is fragmented: a coordinator cannot quickly see who has which skill, which task is blocked, how many hours were contributed, or what resource is urgent.

Athar is a browser-only educational prototype that makes that workflow visible. It uses fictional records so a visitor can try the operations without exposing a real person.

## Stakeholders

| Stakeholder | Goal | Concern | Prototype response |
|---|---|---|---|
| Coordinator | Organize people, tasks, needs, and reports | Time, errors, unnecessary exposure | Dashboard, CRUD forms, statuses, CSV report |
| Volunteer | Know assigned work and log effort | Clarity, fairness, ease of use | Task board, hours form, role-aware demo |
| Initiative lead | Understand activity and resource gaps | Decision quality | Summary stats and export |
| Beneficiary | Receive help without unnecessary exposure | Privacy and dignity | Fictional data boundary; no case-data module |
| Reviewer/student | Understand the system design | Explainability | Public docs, diagrams, and limitations |

## Functional requirements

The prototype supports a dashboard, fictional volunteer records, skills, tasks, task status transitions, hours, initiative needs, summary statistics, CSV export, bilingual presentation, responsive layout, and a reset-demo action. Each visible control has a working outcome.

## Non-functional requirements

The prototype is lightweight, opens without a build dependency, supports desktop and mobile layouts, uses clear labels, offers Arabic RTL and English LTR presentation, works with a weak-connection mindset, keeps data fictional, and exposes its security boundary near the interactive surface.

## Use cases

1. A coordinator adds a fictional volunteer with an area and skills.
2. A coordinator creates a task and assigns it to a volunteer.
3. A volunteer or coordinator advances a task through its visible workflow.
4. A permitted user logs volunteer hours.
5. A coordinator records an initiative resource need.
6. A coordinator exports the current demo state as CSV.
7. A reviewer selects a demo role and observes the UI boundary.

## Architecture

The first release is a static client application. HTML provides the page structure, CSS provides the responsive design system, and JavaScript provides deterministic state transitions. The browser stores the fictional state in `localStorage` under a namespaced key. There is no server, database, external API, authentication provider, or secret.

A production implementation would replace local state with a server API, an authenticated session, server-side authorization, a relational database, protected logging, and tested backups. The current prototype intentionally does not imply those controls exist.

## Workflow

```mermaid
flowchart LR
  Need[Initiative need] --> Req[Requirements]
  Req --> Model[Data model]
  Model --> UI[Accessible interface]
  UI --> Action[Volunteer/task/hour action]
  Action --> State[Validated demo state]
  State --> Report[Summary and CSV report]
  State --> Audit[Minimal audit event]
```

## Data structure

Entities represented in the demo are `Volunteer`, `Task`, `HourLog`, `Need`, and `AuditEvent`. Volunteers can own many hours and can be assigned many tasks. A task has one optional assignee. Needs have a priority and a simple received/open state. In a relational implementation, skills would be normalized into a separate table and connected through a junction table.

See `docs/diagrams/athar-erd.mmd` and `docs/diagrams/athar-data-flow.mmd` for source diagrams.

## Design decisions

The first release uses fiction rather than anonymized real records because even a small dataset can be identifying in a local community. It uses client-side `textContent`/escaped rendering for display values and validates required fields, lengths, and numeric ranges. These are educational safeguards, not a complete web security review.
