# PaperMint

[![“Fully compliant. On paper. Prove it.” beside three cases, a museum with a cat on its payroll, a crazy golf course and a haunted house, drawn as postage stamps, each with a piece cut out](public/share.jpg)](https://nn1rae.github.io/papermint/)

**The certificate is valid. The questionnaire is perfect. Does it hold up?**

Every case starts with a supplier who wants a contract. Its paperwork looks clean. Some gaps can be fixed before anyone signs, and others mean walking away.

PaperMint is a single-player browser game about third-party cyber risk. You are the new analyst at PaperMint, a small UK firm that people hire before they sign with a supplier. For each client you have five working days (or just one, in the short cases) to read the evidence, question people and decide: approve, approve with conditions, or reject.

**[Play it in your browser](https://nn1rae.github.io/papermint/)**. There is nothing to install and no account.

![The opening brief for a case about a haunted house with one ghost too many, with its first files stacked beside it](docs/opening.png)

## How it plays

1. **Read.** Questionnaires, policies, emails, logs, network diagrams and certificates. Reading is free.
2. **Pin.** Any line, table row or diagram node can go on your evidence board.
3. **Spend time.** Extra documents and interviews cost time slots, and you cannot afford them all.
4. **Interview.** Ask questions, or put a pinned line on the table and see how they react. A paper that brings out nothing new costs a sip of their tea, and when the cup is empty they look at no more papers that day.
5. **Write findings.** Fill the gaps in a sentence with strips of paper, and clip at least two pins to it as proof. Then rate its risk, pick a NIST CSF 2.0 function and say how sure you are. Being certain pays more when you are right and costs more when you are wrong.
6. **Decide.** You submit your report once. The committee stamps your findings one at a time. The debrief then shows what you caught, what you missed, what you spotted but never wrote down, and what you got wrong. It also shows why each risk has its rating, and the closest ISO 27001 controls and UK GDPR rules.

You can also give each finding a treatment, an owner, a date and a residual risk. They are not scored, but they fill the risk register in the report that you can print or save as a PDF.

Words with a dotted underline explain themselves when you point at them. **Terms** lists them all.

The office starts each day in daylight and ends it by lamplight. **Settings** can keep it light or dark, and has the sound, the volume, the room atmosphere, less motion, simpler graphics for slow devices, larger text and a button that clears your saved data.

The game never hints that you missed something. Until the debrief, being observant is the only help you get.

![The desk with a planner for the week and nine unread files](docs/desk.png)

In a full case you can read two files side by side. Promotions bring more for your desk: a file search, then the side-by-side view in five-minute cases, then a timeline of every date. These tools only cover files you have already opened, so they save effort without giving hints.

Between cases there is **the intake tray**, an endless pile of one-page forms. Pass the good ones and select the line that breaks a house rule in the bad ones. A new rule arrives every four files, and three mistakes end the shift.

Start with **Kevin Is on Holiday** and follow **Next case** through seven five-minute cases and five full investigations. You can also pick any folder. The next recommendation returns to the earliest one you haven’t filed. The opening screen keeps your track record and names the mistakes you repeat. Only your first run of a case counts.

Each finished case brings a raise, a souvenir and, in time, a better job title, and past clients email you to say how your verdict turned out. Finishing all of them brings the last promotion and the key to the **Company Archive**, where the other forty-eight cases wait in deed boxes. Use Noor’s stamps to find office favourites, funny cases, extra paperwork, difficult cases or files to leave till last. You can also filter by length and hide finished cases.

The souvenirs open to show how each case turned out. They stand on a shelf where you can throw and stack them, and each one has a friend to find. The settings include a haunted house, a music festival, a whisky distillery and a pigeon racing union. Every company and person in them is fictional.

To send someone a case, select **Share a case** at the bottom of the case list and choose it. This copies its link. A link to an archive case opens it for anybody, even before the archive is unlocked. The [facilitator guide](docs/FACILITATOR_GUIDE.md) has a session plan and discussion questions for teachers and security teams.

> [!WARNING]
> **Spoilers:** the files in `case/` hold the full case text. The solutions are encoded so you don't read them by accident, but that is not security. Play first.

## Run it locally

You need Node.js 22.18 or newer.

```bash
git clone https://github.com/nn1rae/papermint.git
cd papermint
npm install
npm run dev
```

Progress is saved in your browser's `localStorage`. Settings can save it to a file and restore it. The game has no backend, analytics or external requests.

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
| `src/story/` | What your colleagues say over tea (spoilers) |
| `case/` | The playable cases (spoilers) |
| `tests/` | Vitest unit tests and Playwright playthroughs |

It is built with React, TypeScript, Vite and plain CSS.

## Add a definition

Add an entry to [src/glossary.ts](src/glossary.ts). The game then underlines the word wherever it appears and adds it to the **Terms** window. Say only what the word means, never what to look for.

## Add a case

1. Create `case/<name>.ts` that exports a `CaseDefinition` (see [src/engine/types.ts](src/engine/types.ts)). Every person in it needs a `look`, which is how the game draws them. Its `id` is part of the case's link, so give nothing away in it and never change it once it is live.
2. Encode its solution with `encodeCaseSolution` from [src/engine/codec.ts](src/engine/codec.ts), and paste the `dd1:...` string into `encodedSolution`. Do not commit the plain solution. Each finding needs a `likelihoodReason` and an `impactReason`, and its CSF subcategory needs an entry in [src/engine/frameworks.ts](src/engine/frameworks.ts).
3. Optional: give the solution an `aftermath`, an email with four endings that arrives during or after a later case.
4. For a five-minute case, set `isShort`: one day, four to six documents and up to one finding.
5. Add one line for the case to `ARCHIVE` in [case/index.ts](case/index.ts). Give it a primary stamp in [case/archiveIndex.ts](case/archiveIndex.ts) and shelve it with that group. To put it in the main game instead, add it to `MAIN_GAME` in recommended play order and move the outgoing case to `ARCHIVE` and the index. A unit test holds the main list to `MAIN_GAME_SIZE`. Nobody loses a job or the archive key when cases move. `LAST_CASE` in the same file is in neither list on purpose, so leave it there. Each place in the main game has one tea in `src/story/`, so change the teas too if the number of cases changes. The build makes the summary that the case list shows, and the rest downloads when a player opens the case. Also add a souvenir from it to [src/components/souvenirArt.tsx](src/components/souvenirArt.tsx). Choose something that could not have come from any other case, and let it show how the case turned out when it is opened. Souvenirs react in pairs, which are listed in [src/engine/friends.ts](src/engine/friends.ts).
6. Run the checks above. The validator tests the slot budget, evidence links and neutral IDs of every case in the pool.

## File a case in Noor’s index

In [case/archiveIndex.ts](case/archiveIndex.ts), find the title and fill in its `stamps` list. For example, `stamps: ['biscuits', 'laugh']` puts a box under both **The Good Biscuits** and **For a Laugh**. Add an optional `note` beside the list for a short, spoiler-free line from Noor. Add a colleague’s `reply` (with `from` set to `'Wilbur'` or `'Selwyn'` and a short `text`) to let the player turn the note over. The first stamp determines which group to put the box in on the shelf.

Players tick the staff loan slip for a quick case, a full case or either. They can also hide finished cases. Each stamp appears under **Reason for access** once there’s a matching box on the shelf. Noor translates the chosen reason for the minutes. **Just browsing** clears the stamp while keeping the other choices. The stamp key explains all five categories. The index leaves the order, case numbers and saved progress alone.

## Deployment

Each push to `main` runs [a GitHub Actions workflow](.github/workflows/deploy.yml) that lints, builds, runs the unit and browser tests, and publishes `dist/` to GitHub Pages. To host a fork, set **Settings → Pages → Source** to **GitHub Actions**. Asset paths are relative, so `dist/` works on any static host.

## Credits and licence

The code and cases are under the [MIT License](LICENSE). The fonts (Cabin, Courier Prime and Newsreader) are under the [SIL Open Font License](public/fonts-OFL.txt). The rain is [Rain on Window Loop](https://opengameart.org/content/rain-on-window-loop) by alxl, under CC0.

The first version's look started from the Verge-inspired reference in [awesome-design-md](https://github.com/VoltAgent/awesome-design-md).
