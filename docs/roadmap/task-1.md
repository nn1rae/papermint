# Task 1 — Make findings quicker to write

**Goal** — Keep the challenge in proving what happened. Reduce the work of locating the same evidence twice.

Full cases can offer 40 evidence strips for a single choice. The board already lets players select pins and start a finding, and the report already sorts pins by source and offers text search. Try both paths before changing them.

- Make the board’s existing “Write a finding” action easy to discover in both list and board views. Keep the selection count and action within reach when scrolling a long list.
- Carry selected pins into the draft and let players reread them while choosing claim, evidence and impact. Use a compact reference area on desktop and an accessible expandable view on phones. Avoid making players leave the draft to inspect a quote.
- Make long lists faster to navigate. Give players clear source headings or jumps for pins, preserve their place when they return, and keep text search and keyboard navigation useful. Let players choose the evidence themselves. Never rank choices by correctness.
- Protect unsaved work when starting a finding from the board. Keep editing, removing pins, returning to the desk and starting the next finding predictable.

**Done when** — In a full case with at least 20 pins, make two findings in succession, edit the first and reload. Confirm no selected proof is lost or silently duplicated, and that each saved finding keeps its own pins. Compare the steps needed before and after. Also finish a five-minute case on a narrow screen.

**Start with** `src/components/EvidenceBoard.tsx`, `FindingPage.tsx`, `Tray.tsx`, `FindingsAndVerdict.tsx`, `src/App.tsx`, `tests/unit/findingForm.test.tsx` and `tests/e2e/savedProgress.spec.ts`.
