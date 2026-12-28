# PaperMint numbered tasks

“Continue working on task N”, “resume task N” and “do task N” mean one feature-sized batch on `codex/gpt-suggested`. Read only these roadmap documents, in order.

1. `CHECKPOINT.md` for status, current handoff and next action.
2. `docs/roadmap/RULES.md` for batch scope, checks and local commits.
3. `docs/roadmap/task-N.md` with N replaced by the requested number. Never load the other task files.

Inspect relevant code, tests and Git changes. Finish the section, four-case row, four exchanges, case pair or replay set specified by the rules. Update the checkpoint and active checklist once immediately before committing. Leave `main` untouched. Do not push, merge, deploy or open a pull request.

Report the batch, outcome, checks, commit or uncommitted work, and next step in a few lines. For unfinished tasks, identify any blocker and end with “To resume, say ‘Continue working on task N’.” Use the real number. Once the entire task passes final verification, say “Task N is fully complete. You can move to Task M. Say ‘Continue working on task M’.” Substitute the next number for M. After Task 5, report readiness for the user's review. Never start the next numbered task without confirmation.

For other requests, follow the user's stated scope.
