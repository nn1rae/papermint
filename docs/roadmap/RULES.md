# PaperMint workflow

Aim for a game where you can defend an unpopular decision, remember the person it affected and find out months later whether your advice held up. Keep the pleasure of discovering a small, damning detail among entirely respectable papers. Sometimes the supplier deserves the contract.

## Rules for all five tasks

- Preserve British English, dry humour, engraved artwork, paper desk, tactility, sound choices and difficulty. Write people with jobs, loyalties and something to lose. Let the funniest line be an ordinary detail somebody thought worth recording. Keep distress and consequences credible.
- Preserve published cases, original answers, scoring versions, links, first-run results, promotions, tools, souvenirs and saves. Keep the game local, playable without an account and free of external services. Never require a real-time wait, a daily visit or an optional activity to progress.
- Keep solutions and outcome-specific content encoded using the existing codec. Keep answers out of Markdown, plaintext fixtures, CSS, ID names, order, filters, asset names, accessible labels, network requests or pre-submission hints. Inspect the built game as well as the source. Keep cases separately loaded. Measure any growth in the opening download and avoid shipping a whole second case library in the drawer.
- Use existing components and engine rules where they fit. Protect slow devices, reduced motion and larger text. Add regression coverage with each change. Play the changed flow in a fresh browser on desktop and phone-sized layouts at UI milestones and completed rows. Try a plausible wrong decision as well as a good one.

## Resume on the task branch

Run `git status --short --branch`, `git worktree list` and `git log -5 --oneline`. Use the existing **`codex/gpt-suggested`** worktree. If needed, switch safely with `git switch codex/gpt-suggested`. Stop if the branch is missing or switching risks overwriting work. Preserve unrelated changes. Leave `main` untouched. Do not push, merge, deploy or open a pull request.

The status table, live checkpoint and requested task checklist supersede historical scope and workflow notes. Priority shares guide design. Follow the requested number. Inspect `git status`, `git diff`, `git diff --cached`, relevant untracked files and recent commits before resuming. These are the source of truth after an interruption. Reconcile them with the checkpoint, preserve usable work and finish the outstanding feature. Never assume a clean checkpoint means a clean working tree.

## One feature batch per prompt

Choose the next unfinished deliverable. Include implementation, tests and fixes together. Split a section only when it genuinely exceeds available context or quota. Use the specific writing safeguard below for 2B. Avoid unrelated reads, long logs and dumping encoded data. Never advance to a different numbered task without user confirmation.

| Work | Deliverable |
| --- | --- |
| 2A, 2D, 3A–C, 4A, 4C.1, 4C.4, 5A–E | One complete numbered section, including every related checkbox. For example, 2A.2 covers type, validator, routing, UI, saving and tests together. 2A.3 is a separate feature. |
| 2B | One full four-case row per prompt, eight rows total. Vary evidence types, failure modes and tone across all four. Stop after two with a clean checkpoint only for heavy context or repetitive writing. Resume that row before starting another. |
| 2C | Four client exchanges per prompt, two batches for eight. Include delivery support with the first four and verify the complete set with the second four. |
| 4B | One complete pair per prompt, including both cases, integration, pair interaction and playtesting. Register the pair together when ready. |
| 4C.2–3 | Two or three complete replay versions per prompt. Verify the first quick and full versions together before expanding to six. |
| Final verification | One batch normally, two at most. Combine the audit, full checks and close-out where possible. |

## Verification

- **Logic, validators or an individual case** — Run targeted Vitest tests and focused ESLint only. For example, use `npm test -- <test-files>` and `npx eslint <changed-files>` with the relevant paths. For an interrupted row, defer its browser checks until the row is complete.
- **UI milestones and completed case rows** — Include focused checks, then run `npm run build` and targeted browser checks once at the end of the batch. Exercise all four reviews in a finished 2B row. Apply the same principle to case pairs, client exchanges and replay sets. Resolve regressions and recheck affected paths.
- **Final task verification** — Audit every requirement against the code and recorded results, including registry counts where relevant, old saves and backup round trips. Reuse evidence from the task's closing audit. On the final implementation run `npm run lint`, `npm run build`, then `npm test` in order. Some tests read the build. If ignored local worktrees or playtest logs break lint, repeat on a clean copy of the same project files and record both results. Never weaken checks or ignore project errors.
- Run the full Chrome suite once with `npm run test:e2e` if the timeout permits. Otherwise give the user the exact terminal command `npm run test:e2e` and ask them to paste only failures or simply confirm success. Keep the task pending until the result is known. Run focused WebKit checks for changed browser flows. Use the second verification batch if needed for the returned results, fixes and close-out.
- Record commands, results, counts, browsers, dimensions, input methods, emulation, limitations and warnings for the same code revision. Missing or failed checks remain open. Markdown-only progress commits leave results valid. If implementation or tests change during final verification, rerun the sequence on the corrected revision.

## Once, immediately before the local commit

1. After testing, update `CHECKPOINT.md` and the active `docs/roadmap/task-N.md` checklist in one pass. Do not write progress before editing, between steps or before tests. Tick only verified items. Keep one compact live checkpoint with date, task, batch, last verified revision, current commit subject, decisions, results, blockers and the exact next action. Use the previous revision and current subject to avoid a self-referencing hash. Keep private logs and answers out.
2. If interrupted before commit, preserve the working tree for recovery via Git. Never commit broken code. On a clean partial handoff, describe what remains and keep unverified boxes open. Only mark Done when the entire task and final checks pass. At completion retire the live entry and append a compact dated handoff with scope, decisions, verification and outstanding issues. Preserve earlier handoffs and keep the checkpoint within 60 lines.
3. Run `git diff --check`, review the changes and stage specific files only. Exclude build output, private notes, screenshots and unencoded answers. Review `git diff --cached` and `git diff --cached --check`. Commit the coherent batch and updated progress together locally on `codex/gpt-suggested`. Confirm `git status --short --branch` and `git log -1 --oneline`. Leave unrelated work intact.
