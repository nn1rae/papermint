# PaperMint · Task status

| Task | What the player gains | Priority share | Status | Resume at |
| --- | --- | ---: | --- | --- |
| 1 | Write findings without losing the evidence | 15% | Done | Verified in `ed8b8e1` |
| 2 | Follow clients through a career and verify the consequences | 30% | In progress | 2D · Whole-career verification and audit |
| 3 | Understand the score and learn from past decisions | 15% | Open | 3A |
| 4 | Face unfamiliar risks and genuinely uncertain replays | 30% | Open | 4A |
| 5 | Play the complete game comfortably by touch or keyboard | 10% | Open | 5A |

## Live checkpoint · Task 2 · 2026-12-28

**Next batch — 2D (prove the whole career works).** On `codex/gpt-suggested`, audit all 34 original cases for unique reachable interactive reviews, alternative outcomes and 8+ later threads, add full-registry automated coverage, play mixed and skip-all careers, check pre-review/pilot/current save restores, audit writing and phone/laptop/keyboard layouts, and run final Task 2 verification. No blocker.

**Eight follow-on threads complete (4 full, 4 short).** Opening JS is 423,316 bytes gzip (+674 above 2C Batch 1; only follow-on subjects sit in the drawer summary while full bodies load on demand from case chunks).

### Verified on `193aae2` with “Add second four follow-on threads to complete 2C”

- 2.0, 2A, 2B.1–2B.8 and 2C complete: 8 second-exchange threads total — Batch 1 (`case13`, `short18`, `realCase`, `short15`) and Batch 2 (`case04`, `case12`, `short01`, `short06`) — 4 full and 4 short, spanning standard `aftermath.review`, `+rejectQ` reviews with custom actions, and `enquiry.question`.
- Balanced outcomes across all eight threads so caution is not an automatic win: sound closure rewarded and cost of unnecessary delay/caution (`case04`, `case12`, `short18`, `short15` approve/conditions), alongside useful challenge and premature closure coming back to haunt (`case13`, `realCase`, `short01`, `short06`, `short15` reject). Original letters, findings, clauses and scoring are untouched.
- Expanded `tests/unit/remediation.test.ts` (asserting ≥ 8 threads, ≥ 3 of each length, unique subjects, and all verdict routes including `reject` for `+rejectQ` threads) and `tests/e2e/followUps.spec.ts` (all 8 threads for `close` vs `more`, plus end-of-career filing on `reject` route).
- Focused ESLint passed with 0 errors across all 6 changed files. `npm run build` passed with the existing large chunk warning. `npx vitest run` passed 181 tests across 20 files. A search of `dist/assets` for phrases from the four new follow-on letters found none in plain text.
- Chrome passed 42 targeted tests across `followUps`, `remediation`, `delivery`, `clientRegister`, `clientReviews` and `realCase` mail specs plus all 11 tests in `remediation.spec.ts` (both pilots), at emulated touch `320 × 568` / `360 × 800` and keyboard `1280 × 720` / `1280 × 800`. WebKit and the full Chrome suite were not run.
- Outstanding work: 2D and final Task 2 verification. Keep both pilots in regression runs.

## Historical handoffs

**2026-12-27 — Task 1 complete.** Both board views keep the writing controls in reach. Drafts show full quotes, offer source jumps and protect unfinished work. Searches and positions last for the session. With 26 pins, two selections and one click now start a finding without scrolling back or reopening list view for the next one. Verified two findings, an edit and a reload with distinct proof, a 40-pin board and a five-minute case at 320 × 568. Rebased onto `50c47ef`. Build, 118 unit tests, 157 Chrome tests and four focused WebKit runs passed. Lint passed excluding Git-ignored `.claude/` and `gameplay-test-logs-spoilers/`. Phones were emulated. No known regressions.

**2026-12-28 — Task 2.0 pilot complete under the original scope.** Rebased onto `699a8af`. The payroll and gorilla emails now offer optional reviews based on first-run advice. Drafts, citations and replies survive backups and replays without affecting scores or career progression. Verified both decisions, changed conditions, dismissal, reopening, old saves and failed writes. Build, 126 unit tests, 159 Chrome tests and four focused WebKit runs passed. Checked 1280 × 720 and emulated 320 × 568 and 390 × 844 phones. Lint passed on a clean copy with one existing InterviewRoom warning. Ignored local worktrees and playtest logs still fail in-place lint. No known gameplay regressions.

**2026-12-28 — Roadmap expanded.** Task 1 remains complete. The original Task 2 handoff above covers 2.0 only. The expanded task resumes at 2A. Checked the registry, email coverage, scoring, career notes and current tests. Added the short-prompt workflow in `AGENTS.md`. Planning only, with no game changes.

**2026-12-28 — Short sessions.** One prompt now covers one small batch. Resume Task 2 at 2A.1a. Keep the same completion criteria across model switches.

**2026-12-28 — Feature batches.** The short-session policy above is retired. A continuation now covers a feature, a row of four cases or the equivalent in the shared rules. The next section is 2A.2.
