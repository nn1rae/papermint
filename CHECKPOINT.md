# PaperMint · Task status

| Task | What the player gains | Priority share | Status | Resume at |
| --- | --- | ---: | --- | --- |
| 1 | Write findings without losing the evidence | 15% | Done | Verified in `ed8b8e1` |
| 2 | Follow clients through a career and verify the consequences | 30% | In progress | 2A.2 · Honest alternatives |
| 3 | Understand the score and learn from past decisions | 15% | Open | 3A |
| 4 | Face unfamiliar risks and genuinely uncertain replays | 30% | Open | 4A |
| 5 | Play the complete game comfortably by touch or keyboard | 10% | Open | 5A |

## Live checkpoint · Task 2 · 2026-12-28

**Next batch — 2A.2 in full.** Finish honest alternatives on `codex/gpt-suggested`.
The section is open. Two earlier commits already cover part of it. No uncommitted game work or known blocker.

### Verified at `032bd26`

- **2.0** — Two pilots delivered in `3add386`. The original pool has 34 cases, 33 client letters and two interactive reviews.
- **2A.1 complete** — Delivery through `c640331`, recovery checks in `2edbcfe`. Final delivery, backlog, route audit, priority, Later, rapid replay navigation, reload, stale tabs and interrupted writes passed.
- Six Chrome delivery tests passed at 360 × 800 touch emulation and 1280 × 800. Refused writes recovered once and retained read receipts.
- **2A.2 partial** — `19d54e8` validated the independent enquiry format. `032bd26` routed encoded summaries through the inbox by first verdict, preserving unknown terms and separate notes.
- Synthetic enquiry only. No published cases changed. Build, focused ESLint and 13 unit tests passed. Large chunk warning, opening JS +0.08 kB gzip.
- Chrome pilots passed together on rerun at emulated 320 × 568 and 1280 × 720. The initial keyboard failure remains open.

### Finish in the next batch

- Reproduce the intermittent desktop failure in `tests/e2e/remediation.spec.ts` (“optional review survives”, previously line 127).
- Space on the second citation folded the review and hid File review. Isolated and paired reruns passed unchanged.
- Check deferred `showReview` focus in `Remediation.tsx` with a deterministic regression.
- Verify the existing type, validator and routing. Complete enquiry-specific actions and wording, saving including rejection, unit coverage and browser checks together.
- Then resume at 2A.3 on a new prompt. Still outstanding are 2A.3–4, all eight 2B rows, 2C, 2D and final verification.

## Historical handoffs

**2026-12-27 — Task 1 complete.** Both board views keep the writing controls in reach. Drafts show full quotes, offer source jumps and protect unfinished work. Searches and positions last for the session. With 26 pins, two selections and one click now start a finding without scrolling back or reopening list view for the next one. Verified two findings, an edit and a reload with distinct proof, a 40-pin board and a five-minute case at 320 × 568. Rebased onto `50c47ef`. Build, 118 unit tests, 157 Chrome tests and four focused WebKit runs passed. Lint passed excluding Git-ignored `.claude/` and `gameplay-test-logs-spoilers/`. Phones were emulated. No known regressions.

**2026-12-28 — Task 2.0 pilot complete under the original scope.** Rebased onto `699a8af`. The payroll and gorilla emails now offer optional reviews based on first-run advice. Drafts, citations and replies survive backups and replays without affecting scores or career progression. Verified both decisions, changed conditions, dismissal, reopening, old saves and failed writes. Build, 126 unit tests, 159 Chrome tests and four focused WebKit runs passed. Checked 1280 × 720 and emulated 320 × 568 and 390 × 844 phones. Lint passed on a clean copy with one existing InterviewRoom warning. Ignored local worktrees and playtest logs still fail in-place lint. No known gameplay regressions.

**2026-12-28 — Roadmap expanded.** Task 1 remains complete. The original Task 2 handoff above covers 2.0 only. The expanded task resumes at 2A. Checked the registry, email coverage, scoring, career notes and current tests. Added the short-prompt workflow in `AGENTS.md`. Planning only, with no game changes.

**2026-12-28 — Short sessions.** One prompt now covers one small batch. Resume Task 2 at 2A.1a. Keep the same completion criteria across model switches.

**2026-12-28 — Feature batches.** The short-session policy above is retired. A continuation now covers a feature, a row of four cases or the equivalent in the shared rules. The next section is 2A.2.
