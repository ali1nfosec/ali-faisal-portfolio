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

1. Start a quiz and confirm progress begins at scenario 1 of 10.
2. Select a classification and warning signs, submit, and confirm feedback appears.
3. Continue through all ten scenarios and confirm a final score and level appear.
4. Retry and confirm the score state resets.
5. Switch language and confirm page copy changes direction and scenario content remains readable.

## Responsive and accessibility review

The layout includes mobile breakpoints, responsive tables with horizontal overflow, visible focus styling, semantic headings, labelled forms, button text, and reduced-motion handling. A final browser pass should be run at a desktop width and a narrow mobile width before a public release.

## Release hygiene

No production security claim is made. No real user testing outcome is claimed until a consented workshop or usability session is actually run and recorded with method, participant count, and limitations.

## Executed verification in the first release

The static HTTP smoke check returned `200` for the root, all four HTML pages, shared scripts/styles, the route manifest, the main documentation file, and the visual mark. The local-reference checker inspected 60 `href`/`src` references and found no missing local target. `node --check` passed for `site.js`, `athar.js`, and `trust.js`; JSON parsing passed for `manus-routes.json`; and a repository scan found no API keys, private keys, bearer tokens, passwords, or real beneficiary data.

A direct interactive browser pass added a fictional volunteer, created a fictional task, logged 1.5 fictional hours, and observed 4 volunteer rows, 4 task rows, 4 hour rows, and an updated 8.5-hour total. The demo was then reset and returned to 3 volunteers, 3 tasks, 3 hours rows, and 7.0 seed hours.

A second browser pass selected the suspicious classification and warning signs for all ten Digital Trust Lab scenarios. Feedback appeared for all ten scenarios and the final result view appeared at 100%. The language pass switched Athar to `ar` with `rtl`, produced the Arabic heading `لوحة عمليات أثر`, and restored the default English `ltr` mode.

These are implementation checks, not participant satisfaction results. No real user-testing claim is made.
