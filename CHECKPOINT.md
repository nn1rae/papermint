# PaperMint · Task status

| Task | What the player gains | Priority share | Status | Resume at |
| --- | --- | ---: | --- | --- |
| 1 | Write findings without losing the evidence | 15% | Done | Verified in `ed8b8e1` |
| 2 | Follow clients through a career and verify the consequences | 30% | In progress | 2B.1 · First four reviews |
| 3 | Understand the score and learn from past decisions | 15% | Open | 3A |
| 4 | Face unfamiliar risks and genuinely uncertain replays | 30% | Open | 4A |
| 5 | Play the complete game comfortably by touch or keyboard | 10% | Open | 5A |

## Live checkpoint · Task 2 · 2026-12-28

**Next batch — 2B.1 in full.** On `codex/gpt-suggested`, write, integrate and test `short15`, `case15`, `short13` and `case14` together under the 2B criteria. No known blocker.

### Verified on `27dfdc6` with “Keep pilot citations stable and retry unsaved client reviews”

- 2.0 and 2A.1–4 complete. Published pool unchanged at 34 cases, 33 letters and two pilot reviews. Delivery, independent enquiries and the searchable register are in place.
- 2A.4 retains version 1 evidence and decision IDs across validation, saving and backup. Refused edits and filing offer a focused retry. Tested both pilots by stem, older letters and drafts, reordered evidence, restored answers and changed replay verdicts. Skipped reviews are checked against every case and verdict without a fixed count.
- Focused `npx eslint` on changed TS/TSX and `npm run build` passed. Existing large chunk warning, opening JS +186 bytes gzip. `npm test -- tests/unit/{activeCase.test.tsx,remediation.test.ts,backup.test.ts,cleanSupplier.test.tsx}` passed 30 tests including built solution checks.
- `npm run test:e2e -- remediation.spec.ts delivery.spec.ts clientRegister.spec.ts --workers=2` passed 18 Chrome tests. Keyboard and mouse at 1280 × 720 and 1280 × 800, emulated touch at 320 × 568 and 360 × 800. Simulated refused writes and version 1 records. Synthetic independent enquiry and one synthetic letter in the full register.
- Outstanding work includes all eight 2B rows, 2C, 2D and final verification. Keep both pilots in regression runs as the pool grows.

## Historical handoffs

**2026-12-27 — Task 1 complete.** Both board views keep the writing controls in reach. Drafts show full quotes, offer source jumps and protect unfinished work. Searches and positions last for the session. With 26 pins, two selections and one click now start a finding without scrolling back or reopening list view for the next one. Verified two findings, an edit and a reload with distinct proof, a 40-pin board and a five-minute case at 320 × 568. Rebased onto `50c47ef`. Build, 118 unit tests, 157 Chrome tests and four focused WebKit runs passed. Lint passed excluding Git-ignored `.claude/` and `gameplay-test-logs-spoilers/`. Phones were emulated. No known regressions.

**2026-12-28 — Task 2.0 pilot complete under the original scope.** Rebased onto `699a8af`. The payroll and gorilla emails now offer optional reviews based on first-run advice. Drafts, citations and replies survive backups and replays without affecting scores or career progression. Verified both decisions, changed conditions, dismissal, reopening, old saves and failed writes. Build, 126 unit tests, 159 Chrome tests and four focused WebKit runs passed. Checked 1280 × 720 and emulated 320 × 568 and 390 × 844 phones. Lint passed on a clean copy with one existing InterviewRoom warning. Ignored local worktrees and playtest logs still fail in-place lint. No known gameplay regressions.

**2026-12-28 — Roadmap expanded.** Task 1 remains complete. The original Task 2 handoff above covers 2.0 only. The expanded task resumes at 2A. Checked the registry, email coverage, scoring, career notes and current tests. Added the short-prompt workflow in `AGENTS.md`. Planning only, with no game changes.

**2026-12-28 — Short sessions.** One prompt now covers one small batch. Resume Task 2 at 2A.1a. Keep the same completion criteria across model switches.

**2026-12-28 — Feature batches.** The short-session policy above is retired. A continuation now covers a feature, a row of four cases or the equivalent in the shared rules. The next section is 2A.2.
