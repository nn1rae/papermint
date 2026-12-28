# PaperMint · Task status

| Task | What the player gains | Priority share | Status | Resume at |
| --- | --- | ---: | --- | --- |
| 1 | Write findings without losing the evidence | 15% | Done | Verified in `ed8b8e1` |
| 2 | Follow clients through a career and verify the consequences | 30% | In progress | 2C · Second four follow-on threads |
| 3 | Understand the score and learn from past decisions | 15% | Open | 3A |
| 4 | Face unfamiliar risks and genuinely uncertain replays | 30% | Open | 4A |
| 5 | Play the complete game comfortably by touch or keyboard | 10% | Open | 5A |

## Live checkpoint · Task 2 · 2026-12-28

**Next batch — 2C (second four follow-on threads).** On `codex/gpt-suggested`, add four more second-exchange threads (e.g. 2 full + 2 short to reach 8 total with 4 of each length), verify the complete eight-thread set across both decisions and routes, and close out 2C before moving to 2D. No blocker.

**Follow-on bodies load on demand.** Opening JS is 422,642 bytes gzip (+1,382 above 2B.8). `withoutReviewText` keeps only follow-on subjects in the drawer summary for the toast bar and inbox; full follow-on bodies fetch from the case file on open and offer retry if download fails.

### Verified on `84a2a23` with “Add follow-on mail delivery and four second-exchange threads”

- 2.0, 2A, 2B.1–2B.8 and 2C delivery + first four follow-on threads complete (`case13`, `short18`, `realCase`, `short15` — 2 full, 2 short, covering both `aftermath.review` and `enquiry.question`).
- Delivery (`aftermath.ts`, `App.tsx`, `AftermathEmail.tsx`, `ClientRegister.tsx`, `caseSummary.ts`, `validator.ts`, `backup.ts`) delivers each follow-on once after further play or at end of career on inbox close/visit, renders newest letter on top above earlier correspondence and review, adds the `Follow-ups` filter, and survives reload, dismissal, replay, two tabs, backup restore and v1 pilot upgrades without affecting scores or career.
- Both decisions produce distinct, credible outcomes across all four shapes: sound closure rewarded (`short18`, `short15`), cost of unnecessary delay (`short18`, `short15`), useful challenge catching real gaps (`case13`, `realCase`, `short15` reject), and premature closure coming back to haunt (`case13`, `realCase`, `short15` reject). Original letters, findings, clauses and scoring are untouched.
- Focused ESLint passed with 0 errors across all 15 changed files. `npm run build` passed with the existing large chunk warning. `npx vitest run` passed 176 tests across 20 files. A search of `dist/assets` for phrases from the new follow-on letters found none in plain text.
- Chrome passed 50 tests (42 + 8) across `followUps`, `remediation`, `delivery`, `clientRegister`, `clientReviews` and `realCase` mail tests, at emulated touch `320 × 568` / `360 × 800` and keyboard `1280 × 720` / `1280 × 800`. WebKit and the full Chrome suite were not run.
- Outstanding work: 2C second batch (four more threads), 2D and final verification. Keep both pilots in regression runs.

## Historical handoffs

**2026-12-27 — Task 1 complete.** Both board views keep the writing controls in reach. Drafts show full quotes, offer source jumps and protect unfinished work. Searches and positions last for the session. With 26 pins, two selections and one click now start a finding without scrolling back or reopening list view for the next one. Verified two findings, an edit and a reload with distinct proof, a 40-pin board and a five-minute case at 320 × 568. Rebased onto `50c47ef`. Build, 118 unit tests, 157 Chrome tests and four focused WebKit runs passed. Lint passed excluding Git-ignored `.claude/` and `gameplay-test-logs-spoilers/`. Phones were emulated. No known regressions.

**2026-12-28 — Task 2.0 pilot complete under the original scope.** Rebased onto `699a8af`. The payroll and gorilla emails now offer optional reviews based on first-run advice. Drafts, citations and replies survive backups and replays without affecting scores or career progression. Verified both decisions, changed conditions, dismissal, reopening, old saves and failed writes. Build, 126 unit tests, 159 Chrome tests and four focused WebKit runs passed. Checked 1280 × 720 and emulated 320 × 568 and 390 × 844 phones. Lint passed on a clean copy with one existing InterviewRoom warning. Ignored local worktrees and playtest logs still fail in-place lint. No known gameplay regressions.

**2026-12-28 — Roadmap expanded.** Task 1 remains complete. The original Task 2 handoff above covers 2.0 only. The expanded task resumes at 2A. Checked the registry, email coverage, scoring, career notes and current tests. Added the short-prompt workflow in `AGENTS.md`. Planning only, with no game changes.

**2026-12-28 — Short sessions.** One prompt now covers one small batch. Resume Task 2 at 2A.1a. Keep the same completion criteria across model switches.

**2026-12-28 — Feature batches.** The short-session policy above is retired. A continuation now covers a feature, a row of four cases or the equivalent in the shared rules. The next section is 2A.2.
