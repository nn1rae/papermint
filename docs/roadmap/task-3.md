# Task 3 — A committee that explains its judgement and remembers yours

**Goal** — Before choosing “Next case”, a player can explain why the committee gave that mark and what they would do differently. The opening playthrough earned 94/100 with the correct finding and verdict. Find the real reason in the evaluation. Never hard-code that example.

## 3A — Make the first screen earn its place

- [ ] Put a short, specific committee note beside or directly below the score, before the next-case action. Aim for two or three sentences. Say what held up, what mattered most and one practical lesson, only where supported. Keep “Next case” prominent on a phone. Let the player open the exact marked finding, missed issue or verdict explanation and return without losing their place.
- [ ] Derive reasons from the same evaluation that awarded the score. Distinguish missed issues, weak or incomplete proof, unsupported accusations, confidence stakes, likelihood, impact, control classification, arguable verdicts, missing or weak conditions, unsupported verdict credit and an applied cap. Recognise cost-free duplicates. Handle rounding, zero floors and older scoring versions. Where losses interact, explain the main reason without claiming an exact point recovery you cannot prove.
- [ ] Preserve committee stamps and skip, full breakdown, model answer, exports, rewards and next case. Support a justified empty report, a perfect score, no correct findings, a zero score, a defensible alternative and a replay whose result differs from the first run. Never treat an unscored treatment plan or optional note as a lost mark.

## 3B — Give colleagues distinct memories

- [ ] Build on Selwyn, Noor and Wilbur and the existing career notes. Let one person speak when they have something relevant to add. Selwyn can ask what the report proves, Noor what the client can practically do, Wilbur what he once got wrong himself. Keep professional disagreement possible without contradicting the marks. Vary delivery and avoid showing the same lesson on three surfaces.
- [ ] Use only the player's earlier first-run results to identify repeated habits. Require at least two comparable prior opportunities for a pattern and sufficient subsequent evidence for a claim of improvement. A report with no relevant issue supplies no evidence of improvement. Test sparse histories, changed case order, old saves and replays. Keep past feedback stable when later results arrive.
- [ ] After relevant client post has actually arrived, offer an optional comparison of original advice, evidence and eventual outcome in case history. Make clear what was knowable at the time. A good decision can have an unlucky outcome. Never rescore with hindsight, reveal undelivered mail or confuse a replay with the first report.

## 3C — Check the teaching against the marks

- [ ] Cover each scoring reason above, mixed causes, ties, the opening example and every supported scoring version with fixed regression examples. Compare the score before and after the change across the pool. Verify desktop and phone links, keyboard focus, optional detail and exports.
- [ ] Play a sequence with a repeat mistake, improvement, an unrelated case and a replay. Check that the colleague's words remain true in each. Complete the common final checks.

**Start with** `src/components/DebriefScreen.tsx`, `CommitteeReview.tsx`, `ColleagueQuote.tsx`, `src/engine/evaluator.ts`, `career.ts`, `weakSpots.ts`, `aftermath.ts`, `tests/unit/debriefVerdict.test.tsx` and `tests/unit/cleanSupplier.test.tsx`.
