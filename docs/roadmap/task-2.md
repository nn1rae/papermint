# Task 2 — Find out whether the advice held up

**Goal** — Every original client has a reason to write again. A player can follow a decision from the first report to a real consequence, judge fresh evidence and see what the client did next. Keep a five-minute case a five-minute case. Follow-ups are optional.

- [x] **2.0 · Original pilot.** `short18` and `case13` have playable evidence reviews. Preserve both, their first-run history and existing saved citations. Include them in the final audit.

## 2A — Give the player a way back to every client

- [x] **2A.1 · Delivery.** Audit all 34 cases and their existing email routes. Preserve the existing email queue, midweek priority, read states and Later action. Ensure the last case and a career with no fresh cases left can still receive outstanding post without starting a replay. Keep news out of an unsubmitted investigation of that same case. Test rapid navigation, reload, two tabs and interrupted saves.
- [x] **2A.2 · Honest alternatives.** Support an email and a meaningful evidence question even when no original finding needs fixing. A finding-based aftermath requires a finding and matching clause. Add a distinct, validated route for follow-ups that need neither. Preserve the checks for existing finding-based emails. Never invent a fault, a contract after rejection, a selected condition, or an admission. Missing historical facts stay unknown. Free text can be quoted as the player's note, never interpreted as a signed term.
- [x] **2A.3 · Client history.** Make an outstanding risk register available from the existing inbox. Let players find a case, see what awaits their judgement, resume a draft, follow a request for more work and revisit the reply. Show original advice, recorded conditions, the client's claim, cited evidence, decision and subsequent correspondence together. Distinguish unread mail from unfinished work and a player's decision from what the client actually did. Keep the drawer, active case and next-case action easy to reach even with 34 clients. Use the same saved record in the inbox and debrief.
- [x] **2A.4 · Persistence and scale.** Keep stable identifiers for saved evidence. Preserve earlier review drafts, filed answers, first-run advice and prior letters after a replay, upgrade, backup or restore. A failed write must offer a retry without showing a false success. Keep skipped reviews available without reminders piling up. Demonstrate the path with both pilots before scaling the writing. Replace the test that expects exactly two reviews with coverage that grows with the pool and still checks both pilots.

## 2B — Give the other 32 clients individual stories

Each stem below refers to `case/<stem>.ts`. One prompt covers a full four-case row. Vary evidence types, failure modes and tone across all four cases. Review them together for repetition before the row's browser checks. Stop after two cases with a clean checkpoint only if context gets heavy or the writing starts repeating. In that event record the two stems and pending browser checks, then finish the same row on the next prompt.

Tick each case individually at commit only after its content, routes and playtest pass. The two pilots plus these 32 must cover exactly the 34 original cases.

| Group | Case 1 | Case 2 | Case 3 | Case 4 |
| --- | --- | --- | --- | --- |
| 2B.1 | [x] `short15` | [x] `case15` | [x] `short13` | [x] `case14` |
| 2B.2 | [x] `short05` | [x] `case06` | [x] `short07` | [x] `case09` |
| 2B.3 | [x] `short02` | [x] `case05` | [x] `short16` | [x] `case07` |
| 2B.4 | [x] `short10` | [x] `case16` | [x] `short06` | [x] `case08` |
| 2B.5 | [x] `short09` | [x] `case10` | [x] `short04` | [x] `case04` |
| 2B.6 | [x] `short12` | [x] `case03` | [x] `short08` | [x] `case12` |
| 2B.7 | [x] `short11` | [x] `realCase` | [x] `short17` | [x] `case02` |
| 2B.8 | [x] `short14` | [x] `case11` | [x] `short01` | [x] `short03` |

**What earns a tick**

1. Read the original brief, relevant documents, people, dates, promises, clauses and endings. Keep each existing ending coherent. Give the client a concrete decision with a deadline or cost. Bring back a voice, object or small detail that belongs to that case. If swapping supplier names would let the letter work in another case, rewrite it.
2. Give every case at least one reachable, optional **interactive** follow-up. A letter alone is insufficient. Reflect approval, the actual conditions that covered or missed the problem, empty or unavailable terms and rejection as applicable. On routes where a review would be absurd, write a credible alternative outcome. A sound supplier may need assurance about a new change. A rejected supplier might leave a handover to verify. Never force a contract into existence.
3. Supply a concise claim and fresh inspectable records with source, scope and chronology. Usually three are enough. Mix extracts, logs, witness accounts, registers, minutes and correspondence. Vary the reasoning across clients. Include convincing repairs, partial fixes, tests on the wrong population, reassuring totals, justified exceptions and misleading coincidences. Sometimes the oddest detail is harmless. Vary where the strongest evidence appears. Avoid a repeated giveaway word, a fixed answer pattern or a trick that depends on unavailable knowledge.
4. Let players cite the decisive evidence and make a defensible choice. For repairs, close the issue or ask for more work. Use equally concrete actions for other questions. Explain the consequence of the decision **and** the strength of the citation. A good decision on weak evidence and an unhelpful decision based on a genuine observation deserve different replies. Allow more than one reasonable interpretation when the papers support it. No marks, salary changes, extra slots or required chores.
5. Exercise every applicable first-run route in tests, including conflicting findings and clauses. Check every decision and citation combination, and play the review through the browser. Verify a changed first verdict or clause changes what the client says where relevant. Record only case stems and coverage here. Keep the answers encoded.

## 2C — Let some decisions come back a second time

- [x] Choose at least eight original cases, including at least three of each length, where a later development would change what the player understands. Record the chosen stems and progress here at commit, four exchanges per batch. Keep the remaining stories satisfying in one exchange.
  - Batch 1 (verified): `case13`, `short18`, `realCase`, `short15` (2 full, 2 short; covers both `aftermath.review` and `enquiry.question`).
  - Batch 2 (verified): `case04`, `case12`, `short01`, `short06` (2 full, 2 short; 8 total with 4 full + 4 short, covering `aftermath.review`, `+rejectQ` custom actions and `enquiry.question`).
- [x] Let a later letter depend on what the player actually filed. Show the benefit of a sound closure, the cost of unnecessary delay, useful work prompted by a challenge and an occasional premature closure that comes back to haunt the client. Avoid turning caution into an automatic win. Make the difference observable when replaying the same scenario with the other response in an isolated test.
- [x] Deliver at a natural break after further play, with a way to see due post at the end of a career. Keep each thread finite, dismissible and recoverable. Never reward replay farming, require real days to pass or punish someone for leaving mail unopened. Verify delivery exactly once across reload, replay, multiple tabs and backup restore.

## 2D — Prove the whole career works

- [x] Audit all 34 original cases for unique, reachable interactive reviews, all appropriate alternative outcomes and eight or more later threads. Require automated coverage of the full registry so a missing review fails the tests. Preserve the original cases, evidence, answers, scoring and existing read history.
- [x] Play a mixed career with outstanding drafts, answered letters and unopened post. Also exercise a whole career that skips every review. Compare the same reports for score, salary, promotion, desk tools, souvenirs and availability of cases. Confirm no orphaned thread at the end. Restore a pre-review save, a pilot-era save and a current backup.
- [x] Review the writing across batches for repetition, implausible timing, unearned certainty and predictable answers. Check a full inbox and long evidence on a phone, laptop and keyboard. Complete the common final checks. **Task 2 ends here only after 2A–2D are complete.**

**Start with** `src/engine/aftermath.ts`, `caseSummary.ts`, `caseSelector.ts`, `validator.ts`, `types.ts`, `storage.ts`, `backup.ts`, `src/components/AftermathEmail.tsx`, `Remediation.tsx`, `CaseSelect.tsx`, `DebriefScreen.tsx`, `src/App.tsx`, `tests/unit/remediation.test.ts` and `tests/e2e/remediation.spec.ts`.
