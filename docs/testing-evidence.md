# Testing Evidence

This document records the checks intended for the first static release. It is deliberately separated from user testimonials: no invented satisfaction results are presented.

## Automated/static checks

- Every HTML document includes a viewport, title, description, shared stylesheet, and shared site script.
- The application uses no external API key, password, or real beneficiary dataset.
- The demo scripts namespace browser storage keys and escape displayed user-entered values before rendering table cells.
- Required form fields and numeric ranges are declared in HTML and checked again in JavaScript before state changes.
- The visible project pages are declared in `manus-routes.json`.

## Functional checks

### Athar

1. Load the page and confirm seed stats show volunteers, open tasks, hours, and needs.
2. Add a fictional volunteer and confirm it appears in the directory and select menus.
3. Delete the fictional record and confirm it disappears.
4. Create a task with and without an assignee and confirm the initial state differs.
5. Move a task through its visible workflow and confirm the activity log updates.
6. Log hours and confirm dashboard/report totals update.
7. Add an initiative need and mark it received.
8. Export the CSV and confirm the file name is `athar-fictional-report.csv`.
9. Change role and confirm coordinator-only forms are hidden for volunteer/viewer roles.
10. Reset the demo and confirm the fictional seed state returns.

### Digital Trust Lab

1. Start a quiz and confirm progress begins at scenario 1 of 14.
2. Select each of the three classifications and confirm feedback explains the expected classification.
3. Select correct, incorrect, and mixed warning signs and confirm the warning score changes accordingly.
4. Continue through all fourteen scenarios and confirm classification accuracy, warning quality, final level, and retry appear.
5. Retry and confirm the score state resets.
6. Switch language and confirm page copy changes direction and scenario content remains readable.

## Responsive and accessibility review

The layout includes mobile breakpoints, responsive tables with horizontal overflow, visible focus styling, semantic headings, labelled forms, button text, and reduced-motion handling. A final browser pass should be run at a desktop width and a narrow mobile width before a public release.

## Security-focused checks

- Athar's CSV guard prefixes values that begin with `=`, `+`, `-`, or `@` after whitespace/control characters before quoting the cell.
- Athar exposes an explicit fictional volunteer identity selector instead of silently coupling the Volunteer role to the first record.
- Digital Trust Lab does not use `innerHTML`; scenario content is created with DOM nodes and `textContent`.
- The automated `tests/verify.mjs` check confirms scenario count, safe/uncertain classifications, incorrect warning options, CSV guard presence, role selector presence, and local links.

## Release hygiene

No production security claim is made. No real user testing outcome is claimed until a consented workshop or usability session is actually run and recorded with method, participant count, and limitations.

## Executed verification in this release

The local HTTP smoke check returned `200` for `digital-trust-lab.html` and `athar.html`. The static checker inspected the portfolio, Trust Lab, Athar, security-boundary, and local references and passed. `node --check` passed for `site.js`, `athar.js`, and `trust.js`; JSON parsing passed for `manus-routes.json`; and `tests/verify.mjs` passed the 14-scenario, three-classification, DOM-safety, CSV-guard, role-selector, and local-link checks.

The interactive Trust Lab browser pass displayed all 14 scenarios, answered scenario 1 with a correct suspicious classification and three warning signals, and displayed the breakdown `3 correct, 0 incorrect, 0 missed` with the explanation and next action. The browser pass switched to Arabic and rendered the RTL layout; English mode was also restored during the test. A real screenshot was saved under `docs/evidence/digital-trust-lab-arabic-rtl.webp`.

The interactive Athar browser pass displayed the explicit fictional volunteer selector, changed the demo role and selected Omar Saleh by ID, opened the volunteer management view, and added a fictional test volunteer as Coordinator. The test confirmed the new volunteer appeared in the selector and that edit/delete controls were rendered. The browser session became unavailable during the final confirmation step, so the complete edit-delete-reset sequence is not claimed as fully browser-verified in this release. A real screenshot was saved under `docs/evidence/athar-interactive-demo.webp`.

The CSV guard was also executed directly against the implementation with `=1+1`, `+cmd`, `-10+20`, `@SUM(A1)`, and `  =1+1`; every output received the required leading apostrophe. These are implementation checks, not participant satisfaction results. No real user-testing claim is made.
