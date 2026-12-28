# PaperMint improvements

**“Continue working on task 2” runs one small batch and stops.** Repeat the same prompt here or with another model in this project. “Do task N” and “resume task N” work the same way. Keep using the same number until the AI explicitly confirms the whole task is complete.

Aim for a game where you can defend an unpopular decision, remember the person it affected and find out months later whether your advice held up. Keep the pleasure of discovering a small, damning detail among entirely respectable papers. Sometimes the supplier deserves the contract.

## Current plan

| Task | What the player gains | Priority share | Status | Resume at |
| --- | --- | ---: | --- | --- |
| 1 | Write findings without losing the evidence | 15% | Done | Verified in `ed8b8e1` |
| 2 | Follow clients through a career and verify the consequences | 30% | In progress | 2A.2c · Review keyboard focus |
| 3 | Understand the score and learn from past decisions | 15% | Open | 3A |
| 4 | Face unfamiliar risks and genuinely uncertain replays | 30% | Open | 4A |
| 5 | Play the complete game comfortably by touch or keyboard | 10% | Open | 5A |

This table and the checklists below supersede earlier definitions of completion. The original two-case Task 2 is **2.0** below. The percentages describe design priorities. They do not measure progress or quota. Work on the number requested, even if another row is unfinished.

## Live checkpoint

Keep one current entry per unfinished task that has been started. Replace stale details as work advances. The table, checked boxes and checkpoint must agree. Keep finished history at the end.

### Active · Task 2 · 2026-12-28 · In progress

- **Verified · 2A.2b complete** — Local commit subject `Route independent client enquiries through the inbox` on `codex/gpt-suggested`, baseline `19d54e8`. 2A.1a–h passed final delivery, backlog, route audit (34 cases, 33 letters, 2 reviews), priority, Later, replay navigation, reload, stale tabs and interrupted writes.
- **Checks passed** — 2A.2a validated the new enquiry format. 2A.2b routed encoded summaries by verdict, preserving unknown terms and separate notes. Build (large chunk warning, opening JS +0.08 kB gzip), focused ESLint and 13 unit tests passed. Synthetic enquiry only, no published case changes. Existing Chrome pilots at emulated 320 × 568 and 1280 × 720 passed together on rerun.
- **Next batch · 2A.2c** — Investigate the intermittent desktop keyboard failure in remediation.spec.ts (optional review survives). On the first run Space on the second citation folded the review and File review disappeared at line 127. Isolated and paired reruns passed unchanged. Check deferred showReview focus in Remediation.tsx with a deterministic regression. Stop after this issue.
- **Remaining** — 2A.2 remains open for keyboard focus, enquiry-specific actions and wording, saving including rejection, and browser checks. Then 2A.3–4, 2B, 2C, 2D and final verification. No work in flight or known blocker.

## One prompt, one batch

1. **Resume cheaply.** Read the shared instructions above Task 1, the requested task, its checkpoint and relevant handoff. Run `git status --short --branch`, `git worktree list` and `git log -5 --oneline`. Work only on the existing **`codex/gpt-suggested`** branch. Use its existing worktree or switch safely with `git switch codex/gpt-suggested`. Stop if missing or switching risks overwriting work. Leave `main` untouched. Do not push, merge, deploy or open a pull request.
2. **Check for an interrupted batch first.** Inspect relevant staged, unstaged and untracked changes and recent commits. Trust verified code and test results over stale notes. Preserve unrelated work. If a model stopped mid-batch, finishing that batch is this run's limit. If it already committed and only the notes are stale, reconcile them before selecting the next unfinished batch.
3. **Choose one deliverable.** Announce the batch ID and stopping point. Write them into the live checkpoint before editing game files. Follow the limits below even if a checklist item describes several runs. Split large items into lettered parts such as 2A.1a and 2A.1b. Leave the parent unchecked until all its parts pass. Do not start a second batch, queue background work or use other agents to expand the run.
4. **Leave room for the handoff.** Aim for a short session of about 10 minutes or less, including checks. Reserve roughly the last third for verification, saving and reporting. This is a planning target. Quota varies by model and may be invisible. Never claim a guaranteed allowance. If usage looks low, the change grows, or a test will run too long, stop adding scope and checkpoint early. Prefer targeted reads, concise test output and small diffs. Avoid rereading unrelated cases, encoded blobs or long logs.
5. **Verify this batch.** Add and run focused regression tests for the change. For browser changes, build first and play the relevant flow from a fresh session at desktop and phone sizes. Record incomplete checks for a dedicated follow-up batch. Full-suite checks are reserved for final verification. Keep a failed or partial item open. Never hide failures to reach the stopping point.
6. **Save and stop.** Update the checkpoint as each meaningful step lands, before long checks and again before ending. Keep the table and ticks in sync. Commit a coherent, tested batch with this file locally. If interrupted mid-change, preserve the work on disk, identify uncommitted files and record how to resume. Do not commit broken code or claim an unverified result. End the turn even if there is spare capacity.

### Batch limits

| Work | Maximum for one prompt |
| --- | --- |
| Shared systems, feedback, navigation or polish | One independently testable behaviour or one small part of a checklist item |
| Task 2B | One case cell, working left to right. Each four-case row is a tracking group. |
| Task 2C | One delivery change or one client's second exchange |
| Task 4B or 4C | One stage of one case or replay version. Split writing, integration and playtesting as needed. Register a pair together only when both are ready. |
| Audits, fixes and final checks | One bounded audit, one regression fix or one verification batch below |

**Checkpoint format** — Keep a compact entry with date, task, batch ID, status, last verified commit, current commit subject or uncommitted paths, decisions, checks passed/failed/pending and the exact next action. Include any blocker and reproduction steps. Mark running checks pending until the result is known. Keep private logs and answers out. Use the previous commit as a baseline so a commit never has to contain its own hash.

### What to tell the user

- **Batch finished or paused** — Give the batch ID, result, tests, commit or uncommitted work, and next batch in a few lines. Report counts where meaningful, such as reviews verified out of 34. Say whether the handoff is saved and it is safe to switch models. End with **“To resume, say ‘Continue working on task 2’.”** Substitute the current task number. Stop without suggesting the next numbered task.
- **Whole task done** — Only after every requirement and final check passes, mark the task Done, retire its checkpoint, append a dated handoff and commit locally. Verify the commit and working tree. Report checks and limitations. End with **“Task 2 is fully complete. You can move to Task 3. Say ‘Continue working on task 3’.”** Substitute the actual numbers. After Task 5, say the roadmap is complete and ready for the user's review. Never start the next task automatically.

## Rules for all five tasks

- Preserve British English, dry humour, engraved artwork, paper desk, tactility, sound choices and difficulty. Write people with jobs, loyalties and something to lose. Let the funniest line be an ordinary detail somebody thought worth recording. Keep distress and consequences credible.
- Preserve published cases, original answers, scoring versions, links, first-run results, promotions, tools, souvenirs and saves. Keep the game local, playable without an account and free of external services. Never require a real-time wait, a daily visit or an optional activity to progress.
- Keep solutions and outcome-specific content encoded using the existing codec. No answers in this file, fixtures committed in plaintext, CSS, ID names, order, filters, asset names, accessible labels, network requests or pre-submission hints. Inspect the built game as well as the source. Keep cases separately loaded. Measure any growth in the opening download and avoid shipping a whole second case library in the drawer.
- Use existing components and engine rules where they fit. Protect slow devices, reduced motion and larger text. Add regression coverage with each change. Play the changed flow in a fresh browser on desktop and phone-sized layouts as you go. Try a plausible wrong decision as well as a good one.

### Final verification in separate batches

After implementation, track the following results in the live checkpoint for the same tested code revision. Use one prompt per row, except where a row specifies multiple runs. Record the command, result, test counts, browsers, sizes, input methods, emulation and warnings. A missing result stays pending. A progress-only Markdown commit does not invalidate prior checks. If implementation or tests change, rerun the sequence against the corrected revision.

| Batch | Required work |
| --- | --- |
| V1 | Review the task checklist against code and focused tests. Check registry counts where relevant, old saves and backup round trips. Split a large audit into smaller runs. |
| V2 | Run `npm run lint`, then `npm run build`, then `npm test`. Some tests read the build. If ignored worktrees or playtest logs break lint, repeat on a clean copy of the same project files and record both results. |
| V3 | Cover the entire Chrome suite in four prompts, one shard each. Run `npm run test:e2e -- --fully-parallel --shard=1/4`, then on later prompts use `2/4`, `3/4` and `4/4`. Track each result separately. Use the same build or rebuild the same revision if necessary. Never count one shard as the full suite. |
| V4 | Run focused WebKit checks for changed browser flows. Split by flow if needed. Review all recorded results, resolve outstanding issues and close the task only when everything passes. |

**Every local commit** — Run `git diff --check`, review changes and stage specific files only. Exclude build output, playtest notes, screenshots and unencoded answers. Review the staged diff and `git diff --cached --check`. Commit on `codex/gpt-suggested`. Confirm `git status --short --branch` and `git log -1 --oneline`. Keep unrelated changes intact.

## Task 1 — Make findings quicker to write

**Goal** — Keep the challenge in proving what happened. Reduce the work of locating the same evidence twice.

Full cases can offer 40 evidence strips for a single choice. The board already lets players select pins and start a finding, and the report already sorts pins by source and offers text search. Try both paths before changing them.

- Make the board’s existing “Write a finding” action easy to discover in both list and board views. Keep the selection count and action within reach when scrolling a long list.
- Carry selected pins into the draft and let players reread them while choosing claim, evidence and impact. Use a compact reference area on desktop and an accessible expandable view on phones. Avoid making players leave the draft to inspect a quote.
- Make long lists faster to navigate. Give players clear source headings or jumps for pins, preserve their place when they return, and keep text search and keyboard navigation useful. Let players choose the evidence themselves. Never rank choices by correctness.
- Protect unsaved work when starting a finding from the board. Keep editing, removing pins, returning to the desk and starting the next finding predictable.

**Done when** — In a full case with at least 20 pins, make two findings in succession, edit the first and reload. Confirm no selected proof is lost or silently duplicated, and that each saved finding keeps its own pins. Compare the steps needed before and after. Also finish a five-minute case on a narrow screen.

**Start with** `src/components/EvidenceBoard.tsx`, `FindingPage.tsx`, `Tray.tsx`, `FindingsAndVerdict.tsx`, `src/App.tsx`, `tests/unit/findingForm.test.tsx` and `tests/e2e/savedProgress.spec.ts`.

## Task 2 — Find out whether the advice held up

**Goal** — Every original client has a reason to write again. A player can follow a decision from the first report to a real consequence, judge fresh evidence and see what the client did next. Keep a five-minute case a five-minute case. Follow-ups are optional.

- [x] **2.0 · Original pilot.** `short18` and `case13` have playable evidence reviews. Preserve both, their first-run history and existing saved citations. Include them in the final audit.

### 2A — Give the player a way back to every client

- [x] **2A.1 · Delivery.** Audit all 34 cases and their existing email routes. Preserve the existing email queue, midweek priority, read states and Later action. Ensure the last case and a career with no fresh cases left can still receive outstanding post without starting a replay. Keep news out of an unsubmitted investigation of that same case. Test rapid navigation, reload, two tabs and interrupted saves.
- [ ] **2A.2 · Honest alternatives.** Support an email and a meaningful evidence question even when no original finding needs fixing. Today the validator expects a finding and matching clause for an aftermath. Add a distinct, validated route for follow-ups that need neither. Preserve the checks for existing finding-based emails. Never invent a fault, a contract after rejection, a selected condition, or an admission. Missing historical facts stay unknown. Free text can be quoted as the player's note, never interpreted as a signed term.
- [ ] **2A.3 · Client history.** Make an outstanding risk register available from the existing inbox. Let players find a case, see what awaits their judgement, resume a draft, follow a request for more work and revisit the reply. Show original advice, recorded conditions, the client's claim, cited evidence, decision and subsequent correspondence together. Distinguish unread mail from unfinished work and a player's decision from what the client actually did. Keep the drawer, active case and next-case action easy to reach even with 34 clients. Use the same saved record in the inbox and debrief.
- [ ] **2A.4 · Persistence and scale.** Keep stable identifiers for saved evidence. Preserve earlier review drafts, filed answers, first-run advice and prior letters after a replay, upgrade, backup or restore. A failed write must offer a retry without showing a false success. Keep skipped reviews available without reminders piling up. Demonstrate the path with both pilots before scaling the writing. Replace the test that expects exactly two reviews with coverage that grows with the pool and still checks both pilots.

### 2B — Give the other 32 clients individual stories

Each stem below refers to `case/<stem>.ts`. Tick each case individually after its content, routes and playtest pass. Use a label such as `2B.1 / short15` for the handoff and local commit. Change the completed cell from `[ ]` to `[x]`, name the next cell in the checkpoint and stop. The two pilots plus these 32 must cover exactly the 34 original cases.

| Group | Case 1 | Case 2 | Case 3 | Case 4 |
| --- | --- | --- | --- | --- |
| 2B.1 | [ ] `short15` | [ ] `case15` | [ ] `short13` | [ ] `case14` |
| 2B.2 | [ ] `short05` | [ ] `case06` | [ ] `short07` | [ ] `case09` |
| 2B.3 | [ ] `short02` | [ ] `case05` | [ ] `short16` | [ ] `case07` |
| 2B.4 | [ ] `short10` | [ ] `case16` | [ ] `short06` | [ ] `case08` |
| 2B.5 | [ ] `short09` | [ ] `case10` | [ ] `short04` | [ ] `case04` |
| 2B.6 | [ ] `short12` | [ ] `case03` | [ ] `short08` | [ ] `case12` |
| 2B.7 | [ ] `short11` | [ ] `realCase` | [ ] `short17` | [ ] `case02` |
| 2B.8 | [ ] `short14` | [ ] `case11` | [ ] `short01` | [ ] `short03` |

**What earns a tick**

1. Read the original brief, relevant documents, people, dates, promises, clauses and endings. Keep each existing ending coherent. Give the client a concrete decision with a deadline or cost. Bring back a voice, object or small detail that belongs to that case. If swapping supplier names would let the letter work in another case, rewrite it.
2. Give every case at least one reachable, optional **interactive** follow-up. A letter alone is insufficient. Reflect approval, the actual conditions that covered or missed the problem, empty or unavailable terms and rejection as applicable. On routes where a review would be absurd, write a credible alternative outcome. A sound supplier may need assurance about a new change. A rejected supplier might leave a handover to verify. Never force a contract into existence.
3. Supply a concise claim and fresh inspectable records with source, scope and chronology. Usually three are enough. Mix extracts, logs, witness accounts, registers, minutes and correspondence. Vary the reasoning across clients. Include convincing repairs, partial fixes, tests on the wrong population, reassuring totals, justified exceptions and misleading coincidences. Sometimes the oddest detail is harmless. Vary where the strongest evidence appears. Avoid a repeated giveaway word, a fixed answer pattern or a trick that depends on unavailable knowledge.
4. Let players cite the decisive evidence and make a defensible choice. For repairs, close the issue or ask for more work. Use equally concrete actions for other questions. Explain the consequence of the decision **and** the strength of the citation. A good decision on weak evidence and an unhelpful decision based on a genuine observation deserve different replies. Allow more than one reasonable interpretation when the papers support it. No marks, salary changes, extra slots or required chores.
5. Exercise every applicable first-run route in tests, including conflicting findings and clauses. Check every decision and citation combination, and play the review through the browser. Verify a changed first verdict or clause changes what the client says where relevant. Record only case stems and coverage here. Keep the answers encoded.

### 2C — Let some decisions come back a second time

- [ ] Choose at least eight original cases, including at least three of each length, where a later development would change what the player understands. Record the chosen stems and progress here as you work. Keep the remaining stories satisfying in one exchange.
- [ ] Let a later letter depend on what the player actually filed. Show the benefit of a sound closure, the cost of unnecessary delay, useful work prompted by a challenge and an occasional premature closure that comes back to haunt the client. Avoid turning caution into an automatic win. Make the difference observable when replaying the same scenario with the other response in an isolated test.
- [ ] Deliver at a natural break after further play, with a way to see due post at the end of a career. Keep each thread finite, dismissible and recoverable. Never reward replay farming, require real days to pass or punish someone for leaving mail unopened. Verify delivery exactly once across reload, replay, multiple tabs and backup restore.

### 2D — Prove the whole career works

- [ ] Audit all 34 original cases for unique, reachable interactive reviews, all appropriate alternative outcomes and eight or more later threads. Require automated coverage of the full registry so a missing review fails the tests. Preserve the original cases, evidence, answers, scoring and existing read history.
- [ ] Play a mixed career with outstanding drafts, answered letters and unopened post. Also exercise a whole career that skips every review. Compare the same reports for score, salary, promotion, desk tools, souvenirs and availability of cases. Confirm no orphaned thread at the end. Restore a pre-review save, a pilot-era save and a current backup.
- [ ] Review the writing across batches for repetition, implausible timing, unearned certainty and predictable answers. Check a full inbox and long evidence on a phone, laptop and keyboard. Complete the common final checks. **Task 2 ends here only after 2A–2D are complete.**

**Start with** `src/engine/aftermath.ts`, `caseSummary.ts`, `caseSelector.ts`, `validator.ts`, `types.ts`, `storage.ts`, `backup.ts`, `src/components/AftermathEmail.tsx`, `Remediation.tsx`, `CaseSelect.tsx`, `DebriefScreen.tsx`, `src/App.tsx`, `tests/unit/remediation.test.ts` and `tests/e2e/remediation.spec.ts`.

## Task 3 — A committee that explains its judgement and remembers yours

**Goal** — Before choosing “Next case”, a player can explain why the committee gave that mark and what they would do differently. The opening playthrough earned 94/100 with the correct finding and verdict. Find the real reason in the evaluation. Never hard-code that example.

### 3A — Make the first screen earn its place

- [ ] Put a short, specific committee note beside or directly below the score, before the next-case action. Aim for two or three sentences. Say what held up, what mattered most and one practical lesson, only where supported. Keep “Next case” prominent on a phone. Let the player open the exact marked finding, missed issue or verdict explanation and return without losing their place.
- [ ] Derive reasons from the same evaluation that awarded the score. Distinguish missed issues, weak or incomplete proof, unsupported accusations, confidence stakes, likelihood, impact, control classification, arguable verdicts, missing or weak conditions, unsupported verdict credit and an applied cap. Recognise cost-free duplicates. Handle rounding, zero floors and older scoring versions. Where losses interact, explain the main reason without claiming an exact point recovery you cannot prove.
- [ ] Preserve committee stamps and skip, full breakdown, model answer, exports, rewards and next case. Support a justified empty report, a perfect score, no correct findings, a zero score, a defensible alternative and a replay whose result differs from the first run. Never treat an unscored treatment plan or optional note as a lost mark.

### 3B — Give colleagues distinct memories

- [ ] Build on Selwyn, Noor and Wilbur and the existing career notes. Let one person speak when they have something relevant to add. Selwyn can ask what the report proves, Noor what the client can practically do, Wilbur what he once got wrong himself. Keep professional disagreement possible without contradicting the marks. Vary delivery and avoid showing the same lesson on three surfaces.
- [ ] Use only the player's earlier first-run results to identify repeated habits. Require at least two comparable prior opportunities for a pattern and sufficient subsequent evidence for a claim of improvement. A report with no relevant issue supplies no evidence of improvement. Test sparse histories, changed case order, old saves and replays. Keep past feedback stable when later results arrive.
- [ ] After relevant client post has actually arrived, offer an optional comparison of original advice, evidence and eventual outcome in case history. Make clear what was knowable at the time. A good decision can have an unlucky outcome. Never rescore with hindsight, reveal undelivered mail or confuse a replay with the first report.

### 3C — Check the teaching against the marks

- [ ] Cover each scoring reason above, mixed causes, ties, the opening example and every supported scoring version with fixed regression examples. Compare the score before and after the change across the pool. Verify desktop and phone links, keyboard focus, optional detail and exports.
- [ ] Play a sequence with a repeat mistake, improvement, an unrelated case and a replay. Check that the colleague's words remain true in each. Complete the common final checks.

**Start with** `src/components/DebriefScreen.tsx`, `CommitteeReview.tsx`, `ColleagueQuote.tsx`, `src/engine/evaluator.ts`, `career.ts`, `weakSpots.ts`, `aftermath.ts`, `tests/unit/debriefVerdict.test.tsx` and `tests/unit/cleanSupplier.test.tsx`.

## Task 4 — Make judgement matter on every playthrough

**Goal** — Even an experienced analyst should need to read this week's evidence. A meticulous supplier can be sound. A personable one can be impossible to recommend. A worrying document can have an innocent explanation. Keep the most interesting decisions open to reasoned disagreement.

### 4A — Remove the tells

- [ ] Recount the current pool privately. At the original baseline 15 of 18 five-minute cases recommended the same verdict. Audit drawer copy, welcome, opening, guidance, empty states, stamps, share text and player-facing documentation. Remove universal promises of wrongdoing. Preserve the missing-piece motif, opening case and sense of mystery. Check reading order, accessibility text, folder colours, clause counts, recommendation patterns and file names for accidental hints.
- [ ] Keep the existing quick start and easy access to any case. Diversify “Next case” and “Pick one for me” using public traits such as length, setting and recent play. Preserve the gentler route after a difficult report and the preference for unfinished cases. Do not use hidden verdicts to pick the next folder. Test small pools, one remaining case, direct links and a completed drawer. Never reroll a case just because the page refreshed.

### 4B — Eight new original investigations

Create six five-minute cases and two full cases in four independently playable pairs. Name each new stem in the checkpoint as soon as it is chosen. Check off each pair only when both cases have the full treatment below. Mix the outcomes across releases. Keep answers and the mapping between cases and outcomes out of this file.

- [ ] **4B.1** — Two five-minute investigations. Establish the quality bar with one genuinely sound supplier and one where rejection is well supported. Make both equally plausible in the drawer.
- [ ] **4B.2** — Two more five-minute investigations with different types of evidence and different human stakes.
- [ ] **4B.3** — A final quick pair. Across the six, include at least three genuinely sound suppliers and at least two strong grounds for rejection in separate cases. Include a plausible accusation that fails when two sources are read together. Do not simply alternate the right answer.
- [ ] **4B.4** — Two full investigations. Give each a different difficult trade-off involving the cost of delay, resilience, privacy, dependence on another firm or an expiring alternative. Make at least one defensible alternative verdict turn on a real trade-off. A condition must be specific, feasible and checkable. Preserve the value of interviews, spending slots wisely and knowing when to stop.

**Every new case** needs an original setting, a memorable client, internally consistent dates and arithmetic, independent proof, believable distractions, a fair route within the slot budget, neutral IDs, encoded solutions, original engraved artwork, a souvenir and pair interaction, direct links, export, debrief and a bespoke interactive client return at the Task 2 standard. Follow `README.md` and `LEVEL_AUTHORING_GUIDE.md` if present. Read the current validator and examples first. If the guide assumes a fault in every case, follow the engine's sound-supplier rules. Preserve all published IDs, evidence, answers, previous pairings and earned career benefits. If Task 2 is unfinished, record the integration dependency and avoid a parallel email system.

**Playtest every pair** from the drawer and through links. Solve from the available papers before checking the encoded answer where possible. Try a careful report, a plausible competing explanation, an empty report and an unsupported accusation. A sound supplier should reward justified restraint. Explain why a suspect detail is harmless in the debrief. Confirm that no file count, interface state or choice position betrays the answer.

### 4C — Replays worth investigating

- [ ] **4C.1 · Save model.** Offer an explicitly chosen fresh version after a first completion and keep an ordinary replay available. Original visits and existing case links retain the published case. Freeze the selected version when started. Preserve it with its drafts, pins, interviews, evidence links, scoring, export and restore. Keep old saves on the original. Continuing a saved game must never silently replace a different version. Preserve first-run career history and original client correspondence. No repeat salary, promotions, mail or souvenirs.
- [ ] **4C.2 · First two versions.** Author one additional version each for a quick and a full case. Change a material fact and follow it through every relevant document, interview, response, feasible route and explanation. Let the player discover the difference through evidence. Avoid automatic number shuffles, hidden dice rolls and labels that imply which decision changed. Verify the design before adding more.
- [ ] **4C.3 · Four further versions.** Reach six distinct cases with one additional version each, four quick and two full in total. Include versions where the best verdict changes and others where it stands for a different reason. Never train players to reverse the original verdict. Record completed stems here without identifying outcomes.
- [ ] **4C.4 · Whole-pool audit.** Validate every original, new case and additional version. Check role and slot constraints, chronology, links, cached or interrupted loading, saved-version recovery and neutrality in the built UI. Verify 42 original investigations plus six separate replay versions against the current registry, accounting for any later additions. Test previously completed careers, the last folder, new content after promotion and existing souvenir pairs. Compare the quick-case mix with the baseline in aggregate. Complete the common checks.

**Start with** `case/index.ts`, `case/all.ts`, `src/activeCase.ts`, `src/components/CaseSelect.tsx`, `OpeningCurtain.tsx`, `Welcome.tsx`, `souvenirArt.tsx`, `src/engine/caseSelector.ts`, `caseLink.ts`, `caseSummary.ts`, `friends.ts`, `validator.ts`, `tests/unit/domNeutrality.test.tsx` and `tests/e2e/caseLinks.spec.ts`.

## Task 5 — Make the complete desk comfortable to use

**Goal** — The player should struggle with the evidence. The controls should feel familiar after one case. Preserve the paper, light, sound and character of the room.

- [ ] **5A · Baseline.** Reproduce problems before changing the interface. Check 320 × 568, 390 × 844 and 1280 × 720, Chrome and WebKit, touch, pointer, keyboard alone, larger text, reduced motion, low graphics, sound off and both light settings. Include rotation, zoom and a phone keyboard where available. Track failures by screen, input and size. Distinguish emulation from real hardware.
- [ ] **5B · Investigation.** Finish a quick case by touch and again by keyboard alone. In a full case inspect a wide table and diagram, pin and unpin, request evidence, interview someone, present a pin, organise the board, make and edit two findings with a long proof list, choose conditions and file. Check slot costs, unsaved drafts, scroll position and focus after returning from each step.
- [ ] **5C · Beyond the desk.** Follow committee feedback to the marked evidence, open a client email while working, dismiss it, resume a review from the register, cite evidence, file and revisit a reply. Test a full inbox, returning clients, a new investigation, a replay version, a case link, export and backup restore. Include any other player paths added on this branch. Check play without unlocking tools and again with a mature career.
- [ ] **5D · Fix and verify.** Resolve clipped or obscured actions, accidental taps, lost position, unreadable text and unwanted horizontal page scrolling. Keep wide papers scrollable in their own area. Check contrast, visible focus, tab order, Escape, dialog focus return, names, status announcements and alternatives to drag and hover. Use short regression tests for the most consequential failures. Check input responsiveness and opening download size against the baseline. Preserve intentional animation and audio when enabled.
- [ ] **5E · Final playthrough.** Play from a fresh profile and a restored older career. Check that a newcomer can discover how to pin, cite, file and leave a review for later without answer hints. If a genuine first-time player is available, record where they hesitated without coaching them. Label simulated checks honestly. Complete the common final checks, list remaining limitations and leave release to the user.

**Start with** `tests/e2e/accessibility.spec.ts`, `hover.spec.ts`, `realCase.spec.ts`, `findings.spec.ts`, `remediation.spec.ts`, `savedProgress.spec.ts`, `src/styles/`, `src/components/useCardDialog.ts` and `useScreenFocus.ts`.

## Handoff notes

Keep these historical entries. Use the live checkpoint and checklist between batches. Append a brief dated note when a whole task finishes with scope, decisions, verification and outstanding issues. Keep this history short enough for the next AI to read in full.

**2026-12-27 — Task 1 complete.** Both board views keep the writing controls in reach. Drafts show full quotes, offer source jumps and protect unfinished work. Searches and positions last for the session. With 26 pins, two selections and one click now start a finding without scrolling back or reopening list view for the next one. Verified two findings, an edit and a reload with distinct proof, a 40-pin board and a five-minute case at 320 × 568. Rebased onto `50c47ef`. Build, 118 unit tests, 157 Chrome tests and four focused WebKit runs passed. Lint passed excluding Git-ignored `.claude/` and `gameplay-test-logs-spoilers/`. Phones were emulated. No known regressions.

**2026-12-28 — Task 2.0 pilot complete under the original scope.** Rebased onto `699a8af`. The payroll and gorilla emails now offer optional reviews based on first-run advice. Drafts, citations and replies survive backups and replays without affecting scores or career progression. Verified both decisions, changed conditions, dismissal, reopening, old saves and failed writes. Build, 126 unit tests, 159 Chrome tests and four focused WebKit runs passed. Checked 1280 × 720 and emulated 320 × 568 and 390 × 844 phones. Lint passed on a clean copy with one existing InterviewRoom warning. Ignored local worktrees and playtest logs still fail in-place lint. No known gameplay regressions.

**2026-12-28 — Roadmap expanded.** Task 1 remains complete. The original Task 2 handoff above covers 2.0 only. The expanded task resumes at 2A. Checked the registry, email coverage, scoring, career notes and current tests. Added the short-prompt workflow in `AGENTS.md`. Planning only, with no game changes.

**2026-12-28 — Short sessions.** One prompt now covers one small batch. Resume Task 2 at 2A.1a. Keep the same completion criteria across model switches.
