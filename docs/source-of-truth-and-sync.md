# Source of truth and synchronization

## Purpose

Ali Faisal's work is presented in four public repositories: the profile repository, the portfolio repository, `athar-volunteer-operations`, and `digital-trust-lab`. The same demos appear in the portfolio so that a reviewer can try them without leaving the main page, while the independent repositories provide focused project context and source code.

## Current source of truth

During development, `/home/ubuntu/alifaisal` is the working source of truth for the portfolio and the two embedded demos. The independent repositories are release mirrors with project-specific README files and documentation. A copy is not considered synchronized merely because it has the same filename: the JavaScript behavior, HTML entry point, documentation, tests, and workflows must be updated together.

After a public GitHub release, the corresponding repository's `main` branch becomes the externally reviewable release snapshot. GitHub access limitations are recorded in the final report; no claim of synchronization is made until the remote tree is checked.

## Mapping

| Working file | Portfolio repository | Independent repository |
|---|---|---|
| `athar.html`, `athar.js` | `ali-faisal-portfolio` | `athar-volunteer-operations` |
| `digital-trust-lab.html`, `trust.js` | `ali-faisal-portfolio` | `digital-trust-lab` |
| shared `styles.css`, `site.js`, `assets/` | `ali-faisal-portfolio` | copied where needed by each standalone demo |
| `docs/testing-evidence.md` and security notes | `ali-faisal-portfolio` | project-specific extracts and links |
| `PROJECT-EXPLANATION-GUIDE-AR.md`, learning references | `ali-faisal-portfolio` | linked as portfolio learning material |

## Release checklist

1. Run the local syntax, JSON, automated, link, and security-boundary checks.
2. Run the browser smoke pass for both demos in English and Arabic, recording only observed results.
3. Build the static directory with `build-static.sh` and inspect the generated tree.
4. Copy the exact current `athar.html`/`athar.js` pair to the Athar repository and the exact current `digital-trust-lab.html`/`trust.js` pair to the Trust Lab repository.
5. Copy the shared assets and only the documentation required for that standalone repository.
6. Update READMEs with the current scenario count, browser-only boundary, data-fiction disclaimer, and source link.
7. Commit with a focused message, push to `main`, and compare the remote file hashes or contents with the working release.
8. Update the portfolio and profile links only after the target remote URLs have been checked.

## What must never be claimed

The projects must not be described as production systems, server-authenticated role systems, institutional databases, or evidence of participant impact. The demos contain fictional data and local browser state. A GitHub Pages URL is not described as live until the workflow succeeds and the URL is opened as a logged-out visitor with the pages and interactions checked.
