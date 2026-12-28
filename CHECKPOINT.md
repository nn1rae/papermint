# PaperMint · Task status

| Task | What the player gains | Priority share | Status | Resume at |
| --- | --- | ---: | --- | --- |
| 1 | Write findings without losing the evidence | 15% | Done | Verified in `ed8b8e1` |
| 2 | Follow clients through a career and verify the consequences | 30% | In progress | 2A.3 · Client history |
| 3 | Understand the score and learn from past decisions | 15% | Open | 3A |
| 4 | Face unfamiliar risks and genuinely uncertain replays | 30% | Open | 4A |
| 5 | Play the complete game comfortably by touch or keyboard | 10% | Open | 5A |

## Live checkpoint · Task 2 · 2026-12-28

**Next batch — 2A.3 in full.** Build the outstanding risk register from the inbox and share client history with the debrief on `codex/gpt-suggested`. No known blocker.

### Verified on `3f16fe2` with “Support independent client decisions and keep keyboard focus on evidence”

- 2.0 and 2A.1 complete through `2edbcfe`. Original pool of 34 cases, 33 letters and two pilot reviews unchanged.
- 2A.2 complete. Verified the validator and first-verdict routing from `19d54e8` and `032bd26`. Enquiries show their own actions and save only for delivered questions, including after rejection. Notes stay separate from selected clauses.
- Reproduced delayed focus stealing the second citation before the fix. Focus now moves at render. Both pilots passed dismissal, backup, replay and both decisions.
- Focused `npx eslint` on changed TS/TSX passed. `npm test -- tests/unit/{cleanSupplier.test.tsx,remediation.test.ts}` and `npm test -- tests/unit/activeCase.test.tsx` passed 19 tests including built solution checks. `npm run build` passed with existing large chunk warning, opening JS +87 bytes gzip.
- `npm run test:e2e -- remediation.spec.ts` passed 8 Chrome tests at emulated 320 × 568 touch and 1280 × 720 keyboard and mouse, reduced motion. Independent enquiry synthetic only. All six rejection combinations covered in unit tests.
- Remaining after client history are 2A.4, eight 2B rows, 2C, 2D and final verification.

## Historical handoffs

**2026-12-27 — Task 1 complete.** Both board views keep the writing controls in reach. Drafts show full quotes, offer source jumps and protect unfinished work. Searches and positions last for the session. With 26 pins, two selections and one click now start a finding without scrolling back or reopening list view for the next one. Verified two findings, an edit and a reload with distinct proof, a 40-pin board and a five-minute case at 320 × 568. Rebased onto `50c47ef`. Build, 118 unit tests, 157 Chrome tests and four focused WebKit runs passed. Lint passed excluding Git-ignored `.claude/` and `gameplay-test-logs-spoilers/`. Phones were emulated. No known regressions.

**2026-12-28 — Task 2.0 pilot complete under the original scope.** Rebased onto `699a8af`. The payroll and gorilla emails now offer optional reviews based on first-run advice. Drafts, citations and replies survive backups and replays without affecting scores or career progression. Verified both decisions, changed conditions, dismissal, reopening, old saves and failed writes. Build, 126 unit tests, 159 Chrome tests and four focused WebKit runs passed. Checked 1280 × 720 and emulated 320 × 568 and 390 × 844 phones. Lint passed on a clean copy with one existing InterviewRoom warning. Ignored local worktrees and playtest logs still fail in-place lint. No known gameplay regressions.

**2026-12-28 — Roadmap expanded.** Task 1 remains complete. The original Task 2 handoff above covers 2.0 only. The expanded task resumes at 2A. Checked the registry, email coverage, scoring, career notes and current tests. Added the short-prompt workflow in `AGENTS.md`. Planning only, with no game changes.

**2026-12-28 — Short sessions.** One prompt now covers one small batch. Resume Task 2 at 2A.1a. Keep the same completion criteria across model switches.

**2026-12-28 — Feature batches.** The short-session policy above is retired. A continuation now covers a feature, a row of four cases or the equivalent in the shared rules. The next section is 2A.2.
