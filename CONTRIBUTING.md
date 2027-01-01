# Working on PaperMint

> [!WARNING]
> **Spoilers:** `case/` and `src/story/` give away the cases and the story. Play first.

To run the game, see the [README](README.md#run-it-locally).

## Checks

```bash
npm run lint
npm run build
npm test
npm run test:e2e
```

Run the build before the tests, because they check the built files. `npm run test:e2e` plays through every case and needs Google Chrome installed.

## Project layout

| Path | What it holds |
|---|---|
| `src/engine/` | Case types, scoring, saving, validation and sound |
| `src/components/` | The React interface |
| `src/demoCase/` | A small case used by the tests |
| `src/story/` | What your colleagues say over tea, and who comes to the door (spoilers) |
| `case/` | The playable cases (spoilers) |
| `scripts/` | Makes the pictures that shared links show |
| `tests/` | Vitest unit tests and Playwright playthroughs |

## Add a definition

Add an entry to [src/glossary.ts](src/glossary.ts). The game then underlines the word wherever it appears and adds it to the **Terms** window. Say only what the word means, never what to look for.

## Add a case

1. Create `case/<name>.ts` that exports a `CaseDefinition` (see [src/engine/types.ts](src/engine/types.ts)). Every person in it needs a `look`, which is how the game draws them. Its `id` is part of the case's link, so give nothing away in it and never change it once it is live.
2. Encode its solution with `encodeCaseSolution` from [src/engine/codec.ts](src/engine/codec.ts), and paste the `dd1:...` string into `encodedSolution`. Do not commit the plain solution. Each finding needs a `likelihoodReason` and an `impactReason`, and its CSF subcategory needs an entry in [src/engine/frameworks.ts](src/engine/frameworks.ts).
   The `proof` of a finding lists the facts to show and every line that shows each one. Take each line that states the fact on its own, and an admission in an interview as readily as the paper it admits to. Leave out a line that only hints. A line that you accept later goes in `added`, with `from` set to the scoring version of the day, so that filed reports keep their scores.
   In a main case, a fact can also be proved by lines that only point at it. Then give that fact an `outright`: the lines that state it in so many words, and `otherwise`, one sentence on what else could explain the rest. That sentence must be true of every other route. “Certain” pays in full only with a line that states the fact, so never mark a fact that no line in the case states.
3. Optional: give the solution an `aftermath`, an email with four endings that arrives during or after a later case.
   A clean supplier has no findings, so its `workingControls` are what the player has to establish. The points for the blank page are shared between them, and a control counts when the player’s board has its `relatedPinIds` from two sources. List only lines that a fair player would pin to show that control at work.
4. For a five-minute case, set `isShort`: one day, four to six documents and up to one finding.
   In a case with several problems, the player reads their debrief stories one after another. Let each lesson use something from its own story, give each a different shape, and stop at the story when it has already made the point. “At work, …” may open one lesson in a case, and a unit test checks this. In one story, a colleague at PaperMint may try the lesson on our own office.
5. Put it on a shelf, in one of two places:
   - **The archive.** Add one line to `ARCHIVE` in [case/index.ts](case/index.ts), give it a primary stamp in [case/archiveIndex.ts](case/archiveIndex.ts) and shelve it with that group.
   - **The main game.** Add it to `MAIN_GAME` in recommended play order, and move the outgoing case to `ARCHIVE` and the index. A unit test holds the list to `MAIN_GAME_SIZE`. Each place has one tea in `src/story/`, so change the teas too if the number of cases changes. Each tea also has an invitation, and a picture of it in [src/components/teaArt.ts](src/components/teaArt.ts). Some teas bring up what the player said at an earlier one, so keep those in order. Nobody loses a job or the archive key when cases move.
     A main case also sets `asksForLine`. Its solution then lists `verdict.lines`: for Approve and Reject, if they can be defended, the lines that carry them and one plain sentence on why. A line carries Reject when it shows something that a condition cannot mend, such as a refusal, a lie or harm that cannot be undone. A line carries Approve when it shows the control at work. List every line that a fair player could choose for the same reason, and not only the best one. Conditions need no line, because their clauses are the test. Where a second rating can be defended, give the finding `alsoStands` with the pins that carry it. It can go down as well as up. The `why` must be true of each of those pins, because the debrief can show any of them to somebody who missed it. Rate impact by the harm to the client and to anybody else who could be hurt or lose by it, never by how badly the product fails. High means people in danger, a loss that cannot be undone, or a client that cannot do its main job. If the `impactReason` for a Medium has to admit one of those, accept High too with `alsoStands`, in the archive as well. The committee asks about one rating that is off, whether or not it can be defended. A second rating or a second CSF function that you add to a case that is already live needs `from`, with the scoring version of the day, so that filed reports keep their scores. A case that moves to the archive loses the flag and the lines.
     Where a main case has more strong clauses than places, give one or two of them a `without`: what still happens if it is left out. Each problem that has no such clause then needs a `livedWith`: what the client does about it, in the client’s own words, when no condition covers it. The debrief can show it beside any other picks and before any ending of the `aftermath`, so it must be true with all of them. A proved problem that is high for both ratings must not be left open while a place is free or goes to a smaller one. Check that three places can hold every essential clause and the worst problems too, or that any three of the worst will do.

   Leave `LAST_CASE` where it is. It is in neither list on purpose.
6. Add a souvenir to [src/components/souvenirArt.tsx](src/components/souvenirArt.tsx). Choose something that could not have come from any other case, and let it show how the case turned out when it is opened. Souvenirs react in pairs, which are listed in [src/engine/friends.ts](src/engine/friends.ts).
7. Make the envelope that people see when somebody shares the case: `npm run envelopes -- <id>`. It needs Google Chrome, and it reads the client, the town and the deadline from the case. If the first place in the case is a street or a journey, add its town to `TOWNS` in [scripts/envelopes.ts](scripts/envelopes.ts). Run it again if the title, the client, the deadline or the picture changes.
8. Run the checks above. The validator tests the slot budget, evidence links and neutral IDs of every case in the pool.

The build makes the summary that the case list shows. The rest downloads when a player opens the case.

## Write the evidence

Write supplier paperwork in the language of the person responsible for the record. A questionnaire gives a scope, an answer and a checkable detail. A contract says who may do what, on which terms and for how long. Keep the same tone for payment dates, rights to customer material and onward transfers. Leave the jokes to the people writing letters, keeping diaries or answering questions. One odd detail can carry an otherwise ordinary page.

Show what a normal day looks like. In a log, use the same fields for routine traffic and exceptions. In a settings sheet, put the disputed value beside working settings from the same installation. Keep the times, totals and query window consistent. Give rows neutral labels, including on the board.

Before charging a slot, name the fact a player can check and the other paper or conversation they can check it against. Ruling out a plausible explanation counts. When revising a paper, keep its pin IDs and check the exact words quoted in interviews, findings and the debrief.

## File a case in Noor’s index

In [case/archiveIndex.ts](case/archiveIndex.ts), find the title and fill in its `stamps` list. For example, `stamps: ['biscuits', 'laugh']` puts a box under both **The Good Biscuits** and **For a Laugh**. Add an optional `note` beside the list for a short, spoiler-free line from Noor. Add a colleague’s `reply` (with `from` set to `'Wilbur'` or `'Selwyn'` and a short `text`) to let the player turn the note over. The first stamp determines which group to put the box in on the shelf.

Players tick the staff loan slip for a quick case, a full case or either. They can also hide finished cases. Each stamp appears under **Reason for access** once there’s a matching box on the shelf. Noor translates the chosen reason for the minutes. **Just browsing** clears the stamp while keeping the other choices. The stamp key explains all five categories. The index leaves the order, case numbers and saved progress alone.

## Deployment

Each push to `main` runs [a GitHub Actions workflow](.github/workflows/deploy.yml) that lints, builds, runs the unit and browser tests, and publishes `dist/` to GitHub Pages. To host a fork, set **Settings → Pages → Source** to **GitHub Actions**. Asset paths are relative, so `dist/` works on any static host.
