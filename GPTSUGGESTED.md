# PaperMint improvements

In a new chat, say **“Open GPTSUGGESTED.md and do task 1.”** Replace 1 with the task number you want. Each request means implement, test and commit that task locally. The five tasks share one branch. You can do them in any order.

| Task | What to improve | Suggested share of effort | Status |
| --- | --- | ---: | --- |
| 1 | Make findings quicker to write | 35% | Done |
| 2 | Let players verify what happened after their verdict | 25% | Done |
| 3 | Explain the result on the first debrief screen | 20% | Open |
| 4 | Make repeat play less predictable | 12% | Open |
| 5 | Improve mobile and keyboard play | 8% | Open |

## Instructions for every chat

1. Read the requested section, the handoff notes at the end and the current code. Work only on the requested task. The percentages indicate priorities, not token quotas.
2. Run `git status --short --branch` and `git worktree list`. Work on **`codex/gpt-suggested`**, created from `main` at `f963506`. If necessary, switch to that existing branch with `git switch codex/gpt-suggested`. If it is already checked out elsewhere, use that worktree. Preserve unrelated work. If the branch is missing or switching would overwrite work, stop and explain the issue.
3. Keep all five tasks on this branch. **Leave `main` untouched. Do not push, merge, deploy or open a pull request unless the user explicitly requests it.** A push to `main` deploys the game. After task 5 the user still decides when to merge.
4. Preserve PaperMint’s British English, dry humour, engraved artwork and paper desk. Keep the game local and playable without an account. Preserve existing saves, first-run results, case links and scoring unless a task specifically calls for a change. Never expose solutions through labels, ordering, IDs, filters or pre-submission hints.
5. Add regression coverage for the behaviour you change. Run `npm run lint`, `npm run build`, `npm test` and `npm run test:e2e` in that order. Some tests read the build output. Play the changed flow in a fresh local browser session. Record any checks you could not complete and why.
6. Review the diff, update only the relevant status above and add a short dated handoff note below. Commit the requested work and this file together on `codex/gpt-suggested`. Stage specific files, excluding unrelated changes, local playtest notes, generated output and unencoded answers. Report the branch, commit, checks and any remaining issues. If the task is already done, verify the existing work before deciding whether anything remains.

## Task 1 — Make findings quicker to write

**Goal** — Keep the challenge in proving what happened. Reduce the work of locating the same evidence twice.

Full cases can offer 40 evidence strips for a single choice. The board already lets players select pins and start a finding, and the report already sorts pins by source and offers text search. Try both paths before changing them.

- Make the board’s existing “Write a finding” action easy to discover in both list and board views. Keep the selection count and action within reach when scrolling a long list.
- Carry selected pins into the draft and let players reread them while choosing claim, evidence and impact. Use a compact reference area on desktop and an accessible expandable view on phones. Avoid making players leave the draft to inspect a quote.
- Make long lists faster to navigate. Give players clear source headings or jumps for pins, preserve their place when they return, and keep text search and keyboard navigation useful. Let players choose the evidence themselves. Never rank choices by correctness.
- Protect unsaved work when starting a finding from the board. Keep editing, removing pins, returning to the desk and starting the next finding predictable.

**Done when** — In a full case with at least 20 pins, make two findings in succession, edit the first and reload. Confirm no selected proof is lost or silently duplicated, and that each saved finding keeps its own pins. Compare the steps needed before and after. Also finish a five-minute case on a narrow screen.

**Start with** `src/components/EvidenceBoard.tsx`, `FindingPage.tsx`, `Tray.tsx`, `FindingsAndVerdict.tsx`, `src/App.tsx`, `tests/unit/findingForm.test.tsx` and `tests/e2e/savedProgress.spec.ts`.

## Task 2 — Let players verify what happened after their verdict

**Goal** — Let the player experience the next part of supplier risk work. A supplier says it has fixed a problem. Can the client rely on that promise?

The existing aftermath emails already respond to verdicts and selected conditions. Build on that system. Start with **The Cat Is on the Payroll** and one full case with a suitable supplier and follow-up email. Deliver two complete, distinct examples.

- Have a past client return with a short, optional remediation review. Refer to the player’s actual first-run advice and conditions. Give the client a credible reason to challenge that advice or ask for reassurance.
- Supply a brief claim and fresh evidence the player can inspect. Include a convincing fix in one review and an incomplete fix in the other. Let the player decide whether to close the issue or ask for more work, and cite the evidence behind that decision.
- Show the client’s response and explain what the evidence established. Make that decision visible later in the case history or inbox. If the original verdict or conditions make a review inappropriate, use a coherent alternative outcome without inventing an agreement.
- Keep reviews optional and separate from the original score, salary and promotion. Preserve existing email delivery, avoid duplicate reviews on replay or reload, and include progress in save export and restore. Old saves with missing details must still load.

**Done when** — Play through the two reviews, test both decisions, and verify that changing the original advice changes the follow-up appropriately. Check returning later, dismissing, reopening, reloading and restoring a backup. A player who skips every review can still play all cases.

**Start with** `src/engine/aftermath.ts`, `caseSelector.ts`, `storage.ts`, `backup.ts`, `types.ts`, `src/components/AftermathEmail.tsx`, `CaseSelect.tsx`, `src/App.tsx` and `tests/unit/loops.test.ts`.

## Task 3 — Explain the result on the first debrief screen

**Goal** — A player should understand the most important reason for their score before choosing “Next case”.

In the opening playthrough, a correct finding and matching verdict earned 94/100. The explanation for the missing points was several sections below the score.

- Put a short committee note beside or directly under the score, before the next-case action. Say what the player got right, what mattered most to the result and one practical lesson to carry into the next case.
- Use the actual evaluation and existing explanations. Distinguish a missed issue from weak proof, a false alarm, a rating error, a missed condition or a verdict cap. Account for rounding and the difference between raw points and the displayed score.
- Link the note to the relevant marked finding or verdict. Keep the complete breakdown, model answer, exports, career rewards and next-case action available.
- Handle perfect reports, zero scores and sound suppliers naturally. Never invent a mistake or praise. Keep the summary short enough to read on a phone.

**Done when** — Cover a perfect run, an omitted condition, a wrong rating, a false alarm, a capped score and a justified report with no findings. Verify the note matches the detailed marks and opens the right explanation. Existing scores must stay identical.

**Start with** `src/components/DebriefScreen.tsx`, `CommitteeReview.tsx`, `src/engine/evaluator.ts`, `weakSpots.ts`, `tests/unit/debriefVerdict.test.tsx` and `tests/unit/cleanSupplier.test.tsx`.

## Task 4 — Make repeat play less predictable

**Goal** — Reward judgement, including the confidence to approve a sound supplier. Keep the correct verdict uncertain from case to case.

At the planning baseline, 15 of 18 quick cases recommended approval with conditions. The drawer promises that something is missing in every case, even though the engine already supports a sound supplier.

- Review the current verdict mix before editing. Replace universal promises of wrongdoing with neutral copy throughout the drawer, opening and first-case guidance. Preserve the mystery and the missing-piece stamp motif.
- Add a small pair of five-minute cases that broaden the mix. Give one a genuinely sound supplier with a suspicious detail that can be explained. Give the other a material problem that makes rejection defensible. Use fresh settings and original evidence. Make both look equally plausible from the drawer.
- Keep the existing first review and all published case IDs and answers stable. Follow the current case authoring conventions in `README.md` and the local `LEVEL_AUTHORING_GUIDE.md` if present. Include the usual artwork, souvenirs, pair interaction, case links, debrief and appropriate client follow-up. Keep solutions encoded.
- Check the route from a quick case into the next recommendation. Offer variety without revealing verdicts or establishing a predictable pattern. Preserve first-run career credit and existing unlocks.

**Done when** — Play both new cases from the drawer and direct links. Verify fair scoring for an empty report and for an unsupported accusation. Check that a player can reach the intended verdict from available evidence within the slot budget. Validate the entire pool and check that old saves still show the same history.

**Start with** `case/index.ts`, `src/components/CaseSelect.tsx`, `OpeningCurtain.tsx`, `souvenirArt.tsx`, `src/engine/caseSelector.ts`, `friends.ts`, `validator.ts` and `tests/unit/domNeutrality.test.tsx`.

## Task 5 — Improve mobile and keyboard play

**Goal** — Complete an investigation comfortably with touch, keyboard alone or larger text. Fix the issues you reproduce and keep the existing visual style.

- Test a small phone, a larger phone and a laptop. Suggested viewport sizes are 320 × 568, 390 × 844 and 1280 × 720. Try larger text, reduced motion and both light and dark settings.
- Play a quick case from opening to debrief. In a full case, inspect a wide table or diagram, pin evidence, interview someone, present a pin, organise the board and edit a finding with a long list of choices. Include any new flows already implemented on this branch.
- Fix clipped controls, obscured actions, accidental taps, hard-to-read text, unnecessary horizontal page scrolling and loss of position where observed. Keep wide documents readable inside their own scroll area.
- Check visible focus, sensible tab order, dialog focus return, Escape, accessible names and feedback after pinning or filing. Ensure every essential drag or hover action has a touch and keyboard alternative.

**Done when** — Finish the quick case by keyboard alone and with a phone-sized touch layout. Add regression tests for the most consequential fixes. Record browsers, sizes, input methods and limitations, distinguishing emulation from real-device testing.

**Start with** `tests/e2e/accessibility.spec.ts`, `hover.spec.ts`, `realCase.spec.ts`, `src/styles/`, `src/components/useCardDialog.ts` and `useScreenFocus.ts`.

## Handoff notes

Append one short entry per task with the date, task number, changes, checks and outstanding issues. Keep case solutions out of this log.

**2026-12-27 — Task 1 complete.** Both board views keep the writing controls in reach. Drafts show full quotes, offer source jumps and protect unfinished work. Searches and positions last for the session. With 26 pins, two selections and one click now start a finding without scrolling back or reopening list view for the next one. Verified two findings, an edit and a reload with distinct proof, a 40-pin board and a five-minute case at 320 × 568. Rebased onto `50c47ef`. Build, 118 unit tests, 157 Chrome tests and four focused WebKit runs passed. Lint passed excluding Git-ignored `.claude/` and `gameplay-test-logs-spoilers/`. Phones were emulated. No known regressions.

**2026-12-28 — Task 2 complete.** Rebased onto `699a8af`. The payroll and gorilla emails now offer optional reviews based on first-run advice. Drafts, citations and replies survive backups and replays without affecting scores or career progression. Verified both decisions, changed conditions, dismissal, reopening, old saves and failed writes. Build, 126 unit tests, 159 Chrome tests and four focused WebKit runs passed. Checked 1280 × 720 and emulated 320 × 568 and 390 × 844 phones. Lint passed on a clean copy with one existing InterviewRoom warning. Ignored local worktrees and playtest logs still fail in-place lint. No known gameplay regressions.
