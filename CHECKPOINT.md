# PaperMint · Task status

| Task | What the player gains | Priority share | Status | Resume at |
| --- | --- | ---: | --- | --- |
| 1 | Write findings without losing the evidence | 15% | Done | Verified in `ed8b8e1` |
| 2 | Follow clients through a career and verify the consequences | 30% | Done | Verified from `bd9578b` with 2D close-out |
| 3 | Understand the score and learn from past decisions | 15% | Open | 3A |
| 4 | Face unfamiliar risks and genuinely uncertain replays | 30% | Open | 4A |
| 5 | Play the complete game comfortably by touch or keyboard | 10% | Open | 5A |

## Live checkpoint · Ready for Task 3 · 2026-12-28

**Task 2 is complete (2.0 and 2A–2D).** Next numbered task is Task 3 (`3A`), pending user confirmation. No blocker.

## Historical handoffs

**2026-12-27 — Task 1 complete.** Both board views keep the writing controls in reach. Drafts show full quotes, offer source jumps and protect unfinished work. Searches and positions last for the session. With 26 pins, two selections and one click now start a finding without scrolling back or reopening list view for the next one. Verified two findings, an edit and a reload with distinct proof, a 40-pin board and a five-minute case at 320 × 568. Rebased onto `50c47ef`. Build, 118 unit tests, 157 Chrome tests and four focused WebKit runs passed. Lint passed excluding Git-ignored `.claude/` and `gameplay-test-logs-spoilers/`. Phones were emulated. No known regressions.

**2026-12-28 — Task 2.0 pilot complete under the original scope.** Rebased onto `699a8af`. The payroll and gorilla emails now offer optional reviews based on first-run advice. Drafts, citations and replies survive backups and replays without affecting scores or career progression. Verified both decisions, changed conditions, dismissal, reopening, old saves and failed writes. Build, 126 unit tests, 159 Chrome tests and four focused WebKit runs passed. Checked 1280 × 720 and emulated 320 × 568 and 390 × 844 phones. Lint passed on a clean copy with one existing InterviewRoom warning. Ignored local worktrees and playtest logs still fail in-place lint. No known gameplay regressions.

**2026-12-28 — Roadmap expanded.** Task 1 remains complete. The original Task 2 handoff above covers 2.0 only. The expanded task resumes at 2A. Checked the registry, email coverage, scoring, career notes and current tests. Added the short-prompt workflow in `AGENTS.md`. Planning only, with no game changes.

**2026-12-28 — Short sessions.** One prompt now covers one small batch. Resume Task 2 at 2A.1a. Keep the same completion criteria across model switches.

**2026-12-28 — Feature batches.** The short-session policy above is retired. A continuation now covers a feature, a row of four cases or the equivalent in the shared rules. The next section is 2A.2.

**2026-12-28 — Task 2 complete (2A–2D).** Verified from `bd9578b` with “Complete Task 2 whole-career verification and audit (2D)”. All 34 original cases (18 short, 16 full) have unique, validated, reachable interactive reviews (`aftermath.review`, `+rejectQ` or `enquiry.question`), honest alternative outcomes and 8 second-exchange threads (`case13`, `short18`, `realCase`, `short15`, `case04`, `case12`, `short01`, `short06`). Confirmed 0 diffs against `main` in original briefs, documents, clauses, scoring, career rules and original endings; audited writing balance (17 close / 18 more across 35 questions; decisive records balanced A/B/C; 0 US spellings; plausible chronology). Added full-registry enforcement, mixed vs skip-all career equivalence (score, salary, Managing Partner promotion, tools, souvenirs, case availability, zero orphaned threads), pre-review/pilot/current save restores and full-inbox/long-evidence coverage (`tests/unit/remediation.test.ts`, `tests/e2e/wholeCareer.spec.ts`); updated lazy-chunk assertion in `tests/e2e/realCase.spec.ts` and WebKit `addInitScript` order in `tests/e2e/delivery.spec.ts`. Final checks on the frozen revision: in-place `npm run lint` fails only on ignored `.claude/` worktrees and playtest logs; clean-copy `npm run lint` passed (0 errors, 1 existing `InterviewRoom.tsx:241` warning); `npm run build` passed (opening JS `423,298` bytes gzip, 34 separate case chunks, 0 plaintext leaks, existing large-chunk warning); `npm test` passed 184/184 across 20 files; full Chrome `npm run test:e2e` passed 203/204 with 1 untouched phone scroll test (`realCase.spec.ts:536`) hitting a Chromium `0.99999976` subpixel ratio flake that passed 3/3 on immediate rerun; focused WebKit (`wholeCareer`, `followUps`, `remediation`, `clientRegister`, `delivery`) passed 58/58 across `webkit-desktop` and emulated `webkit-phone` (`iPhone 13`). Checked emulated touch `320 × 568` / `360 × 800` and keyboard `1280 × 720` / `1280 × 800`. No known regressions.
