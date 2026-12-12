# Washr OS — Cypress E2E Suite

![Cypress](https://github.com/daminaj/washr-cypress-tests/actions/workflows/cypress.yml/badge.svg)

Cypress tests for **Washr**, a business operating system for laundry businesses (React + Vite, Supabase auth). They focus on authentication journeys and on how the UI behaves when the server misbehaves, using **network stubbing**.

| | |
|---|---|
| **Stack** | Cypress 13, cypress-axe, cy.intercept, mocha-junit-reporter, GitHub Actions (cypress-io/github-action) |
| **Coverage** | 23 tests across sign-in, sign-up, password reset, theme, accessibility and mobile |
| **Found** | [DEF-006](https://github.com/daminaj/qa-leadership/blob/main/docs/06-bug-reports-and-triage.md#def-006--washr-network-failure-reported-as-wrong-credentials): a network failure is reported as "Invalid email or password" |
| **CI** | Chrome, Firefox and Edge in a matrix; the known-defect job runs separately and never blocks |

## Highlights
- **cy.intercept** stubs the auth service to test wrong credentials, 500 errors and network failure, all without a real account and without flakiness.
- Asserts the **request** as well as the UI: a malformed email never reaches the server; the typed email is what gets sent.
- **Data-driven password policy**: short, no uppercase, no lowercase, no number, no special character.
- **Accessibility**: axe scans on sign-in, sign-up and reset (no serious WCAG A/AA issues found).
- Theme preference persists across reloads; no horizontal scroll on iPhone-sized screens.

## Run it
```bash
npm ci
npm test                    # headless, all specs
npm run cy:open             # interactive runner
npm run test:known-defects  # reproduces DEF-006
```

Part of [Damilola Najeem's QA portfolio](https://daminaj.github.io).
