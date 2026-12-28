# PaperMint · Task status

| Task | What the player gains | Priority share | Status | Resume at |
| --- | --- | ---: | --- | --- |
| 1 | Write findings without losing the evidence | 15% | Done | Verified in `ed8b8e1` |
| 2 | Follow clients through a career and verify the consequences | 30% | In progress | 2C · First four follow-on threads |
| 3 | Understand the score and learn from past decisions | 15% | Open | 3A |
| 4 | Face unfamiliar risks and genuinely uncertain replays | 30% | Open | 4A |
| 5 | Play the complete game comfortably by touch or keyboard | 10% | Open | 5A |

## Live checkpoint · Task 2 · 2026-12-28

**Next batch — 2C (first four follow-on threads + delivery support).** On `codex/gpt-suggested`, add delivery support for second-exchange threads (finite, dismissible, recoverable, once-only across reload/replay/tabs/restore, reachable at end of career) and write and verify the first four later threads (out of at least eight, covering both lengths). No blocker.

**Review text loads on demand.** The opening JS is about 421,260 bytes gzip, 3,379 above 2B.7. The drawer keeps each letter, its status and the client’s actions. The request, claim, evidence, replies and condition wording come from the case file when a letter opens. A failed download keeps the letter readable and offers a retry. All 34 original cases now ship interactive reviews.

### Verified on `aca08ed` with “Give four clients a latch, a disk, a drawer and a log to judge”

- 2.0, 2A and 2B.1 to 2B.8 complete. All 34 cases in the pool have letters and interactive reviews, both pilots included.
- 2B.8 updated `short14`, `case11`, `short01` and `short03`, pointed `ROW` in `tests/e2e/clientReviews.spec.ts` at the final row, and updated `other` in `tests/e2e/clientRegister.spec.ts` since no non-review aftermath cases remain. `short14`, `case11` and `short03` use the client’s own actions across all five routes (including rejection handovers/re-trials); `short01` uses a supplier-fix review across the four hired routes and leaves rejection with its letter alone. Original letters, findings, clauses and scoring are untouched.
- Focused ESLint passed across all six changed files. `npm run build` passed with the existing large chunk warning. `npx vitest run` passed 169 tests across 20 files, including every citation and decision on every route and clause across the 34-case pool. A search of `dist/` for phrases from the new reviews found none in plain text.
- Chrome passed 43 tests (35 + 8) across `clientReviews`, `remediation`, `clientRegister`, `delivery` and the mail tests in `realCase`. All four cases were played to a filed report and reviewed on every applicable route, by emulated touch at 320 × 568 and keyboard at 1280 × 720. WebKit and the full Chrome suite were not run.
- `npx playwright test <specs> --fully-parallel --workers=4` runs the row’s browser checks in under two minutes.
- Outstanding work includes 2C (two batches of four follow-on threads), 2D and final verification. Keep both pilots in regression runs.

## Historical handoffs

**2026-12-27 — Task 1 complete.** Both board views keep the writing controls in reach. Drafts show full quotes, offer source jumps and protect unfinished work. Searches and positions last for the session. With 26 pins, two selections and one click now start a finding without scrolling back or reopening list view for the next one. Verified two findings, an edit and a reload with distinct proof, a 40-pin board and a five-minute case at 320 × 568. Rebased onto `50c47ef`. Build, 118 unit tests, 157 Chrome tests and four focused WebKit runs passed. Lint passed excluding Git-ignored `.claude/` and `gameplay-test-logs-spoilers/`. Phones were emulated. No known regressions.

**2026-12-28 — Task 2.0 pilot complete under the original scope.** Rebased onto `699a8af`. The payroll and gorilla emails now offer optional reviews based on first-run advice. Drafts, citations and replies survive backups and replays without affecting scores or career progression. Verified both decisions, changed conditions, dismissal, reopening, old saves and failed writes. Build, 126 unit tests, 159 Chrome tests and four focused WebKit runs passed. Checked 1280 × 720 and emulated 320 × 568 and 390 × 844 phones. Lint passed on a clean copy with one existing InterviewRoom warning. Ignored local worktrees and playtest logs still fail in-place lint. No known gameplay regressions.

**2026-12-28 — Roadmap expanded.** Task 1 remains complete. The original Task 2 handoff above covers 2.0 only. The expanded task resumes at 2A. Checked the registry, email coverage, scoring, career notes and current tests. Added the short-prompt workflow in `AGENTS.md`. Planning only, with no game changes.

**2026-12-28 — Short sessions.** One prompt now covers one small batch. Resume Task 2 at 2A.1a. Keep the same completion criteria across model switches.

**2026-12-28 — Feature batches.** The short-session policy above is retired. A continuation now covers a feature, a row of four cases or the equivalent in the shared rules. The next section is 2A.2.
