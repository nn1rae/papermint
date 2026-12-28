# PaperMint · Task status

| Task | What the player gains | Priority share | Status | Resume at |
| --- | --- | ---: | --- | --- |
| 1 | Write findings without losing the evidence | 15% | Done | Verified in `ed8b8e1` |
| 2 | Follow clients through a career and verify the consequences | 30% | In progress | 2B.4 · Next four reviews |
| 3 | Understand the score and learn from past decisions | 15% | Open | 3A |
| 4 | Face unfamiliar risks and genuinely uncertain replays | 30% | Open | 4A |
| 5 | Play the complete game comfortably by touch or keyboard | 10% | Open | 5A |

## Live checkpoint · Task 2 · 2026-12-28

**Next batch — 2B.4 in full.** On `codex/gpt-suggested`, write, integrate and test `short10`, `case16`, `short06` and `case08` together under the 2B criteria. Point `ROW` in `tests/e2e/clientReviews.spec.ts` at the new row. No blocker.

**Review text loads on demand.** The opening JS is 406,772 bytes gzip, down from 466,335 and 3,051 above 2A. The drawer keeps each letter, its status and the client’s actions. The request, claim, evidence, replies and condition wording come from the case file when a letter opens. A failed download keeps the letter readable and offers a retry. New rows now add only their no-terms letter and actions to the opening download.

### Verified on `485d866` with “Load client reviews when a letter is opened”

- 2.0, 2A and 2B.1 to 2B.3 complete. The pool is still 34 cases with 34 letters, and 14 are now interactive, both pilots included.
- 2B.3 changed only case content and the browser row. Its four reviews use the client’s own actions and ask on all five routes. Original letters, findings, clauses and scoring are untouched.
- Focused ESLint passed with the existing InterviewRoom warning. `npm run build` passed with the existing large chunk warning. `npx vitest run` passed 149 tests, including drawer and full letters agreeing on every route, and every citation and decision on every route and clause across the pool, and the built solution checks. A search of the build for phrases from the new reviews found none in plain text.
- Chrome passed 43 tests, one of them a refused download and retry, across `clientReviews`, `remediation`, `clientRegister`, `delivery` and the mail tests in `realCase`. All four cases were played to a filed report and reviewed on every route, by emulated touch at 320 × 568 and keyboard at 1280 × 720. WebKit and the full Chrome suite were not run.
- Outstanding work includes five 2B rows, 2C, 2D and final verification. Keep both pilots in regression runs as the pool grows.

## Historical handoffs

**2026-12-27 — Task 1 complete.** Both board views keep the writing controls in reach. Drafts show full quotes, offer source jumps and protect unfinished work. Searches and positions last for the session. With 26 pins, two selections and one click now start a finding without scrolling back or reopening list view for the next one. Verified two findings, an edit and a reload with distinct proof, a 40-pin board and a five-minute case at 320 × 568. Rebased onto `50c47ef`. Build, 118 unit tests, 157 Chrome tests and four focused WebKit runs passed. Lint passed excluding Git-ignored `.claude/` and `gameplay-test-logs-spoilers/`. Phones were emulated. No known regressions.

**2026-12-28 — Task 2.0 pilot complete under the original scope.** Rebased onto `699a8af`. The payroll and gorilla emails now offer optional reviews based on first-run advice. Drafts, citations and replies survive backups and replays without affecting scores or career progression. Verified both decisions, changed conditions, dismissal, reopening, old saves and failed writes. Build, 126 unit tests, 159 Chrome tests and four focused WebKit runs passed. Checked 1280 × 720 and emulated 320 × 568 and 390 × 844 phones. Lint passed on a clean copy with one existing InterviewRoom warning. Ignored local worktrees and playtest logs still fail in-place lint. No known gameplay regressions.

**2026-12-28 — Roadmap expanded.** Task 1 remains complete. The original Task 2 handoff above covers 2.0 only. The expanded task resumes at 2A. Checked the registry, email coverage, scoring, career notes and current tests. Added the short-prompt workflow in `AGENTS.md`. Planning only, with no game changes.

**2026-12-28 — Short sessions.** One prompt now covers one small batch. Resume Task 2 at 2A.1a. Keep the same completion criteria across model switches.

**2026-12-28 — Feature batches.** The short-session policy above is retired. A continuation now covers a feature, a row of four cases or the equivalent in the shared rules. The next section is 2A.2.
