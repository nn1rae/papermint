# PaperMint

[!["Fully compliant. On paper. Prove it." beside three cases, a museum with a cat on its payroll, a crazy golf course and a haunted house, drawn as postage stamps, each with a piece cut out](public/share.jpg)](https://nn1rae.github.io/papermint/)

**The certificate is valid. The questionnaire is perfect. Does it hold up?**

PaperMint is a free browser game about third-party risk, the part of GRC (governance, risk and compliance) where somebody has to check a supplier before the contract is signed. You are that somebody. Read the evidence, question people, write up what you find, then approve, approve with conditions, or reject.

**[Play it in your browser](https://nn1rae.github.io/papermint/)**. There is nothing to install and no account. Start with **Kevin Is on Holiday**.

![Three pinned lines from Kevin's case, tied with string: when you write to Kevin, you get Kevin; Kevin is on a boat in Norway; Kevin can fix the till from here](docs/board.png)

*Kevin is on a boat in Norway. So who just fixed the till?*

## How it plays

1. **Read.** Questionnaires, policies, emails, logs, network diagrams and certificates. Reading is free.
2. **Pin.** Any line, table row or diagram node can go on your evidence board.
3. **Spend time.** Extra documents and interviews cost time slots, and you cannot afford them all.
4. **Interview.** Ask questions, or put a pinned line on the table and see how they react. A paper that brings out nothing new costs a sip of their tea, and when the cup is empty they look at no more papers that day.
5. **Write findings.** In a full case you can keep several pages open, and put a line on one of them as you pin it. Pencil in a name for each, and turn face down the explanations that you have ruled out. The committee reads three findings in full, and any more go in brief. Clip at least two pins to each finding as proof. Pick a word on a card or choose **Whole line**. The drawer opens to statements with matching or similar words, unless you turn out the whole drawer. When strips read almost alike, the drawer highlights the words that differ. Underline the part of a long pin that matters, and the report quotes only that. Say how sure you are. A full page also needs a risk rating and a NIST CSF 2.0 function. Being certain pays more when you are right and costs more when you are wrong. In the main cases it also takes a line that says so outright, and the committee may ask you which one.
6. **Decide.** You submit your report once. The debrief shows what you caught, missed and got wrong, with the closest ISO 27001 controls and UK GDPR rules.

The game never hints that you missed something. Until the debrief, being observant is the only help you get.

There are sixty cases: twelve in the main game, and forty-eight in an archive you earn the key to. Every company and person in them is fictional, including the ghosts.

Teaching with it? The [facilitator guide](docs/FACILITATOR_GUIDE.md) has a session plan and discussion questions, without spoilers.

## Don't take my word for it

A game about checking claims should survive its own review. So here is PaperMint, reviewed as a supplier.

| It claims | The evidence | Verdict |
|---|---|---|
| Nothing goes live untested | [The deploy workflow](.github/workflows/deploy.yml) publishes only after the unit tests and full browser playthroughs pass | Holds up |
| It does not track you | It has no backend and no analytics. Progress stays in your browser. Open the network tab and look | Holds up |
| The solutions are hidden | They are encoded, not encrypted, and the decoder is in this repository | On paper only |
| A "five-minute case" takes five minutes | Nobody has timed one | Not proven |

**Recommendation:** approve, with conditions. Play before you read `case/`, and allow 20 minutes for your first five-minute case.

## Why I made it

I'm Igor, a second-year Cyber Security student at Manchester Metropolitan University. On paper, GRC looks like ticking boxes. In practice, it is designing security around people, not just systems. I made PaperMint so you don't have to wait for a job in GRC to see what makes it interesting.

I'm looking for a 12-month placement in GRC or cyber risk, from summer 2027. The best way to reach me is [LinkedIn](https://www.linkedin.com/in/igor-agibaylov).

## Run it locally

You need Node.js 22.18 or newer.

```bash
git clone https://github.com/nn1rae/papermint.git
cd papermint
npm install
npm run dev
```

It is built with React, TypeScript, Vite and plain CSS. [CONTRIBUTING.md](CONTRIBUTING.md) covers the tests, the project layout and how to add a case.

> [!WARNING]
> **Spoilers:** the files in `case/` hold the full case text. Play first.

## Credits and licence

The code and cases are under the [MIT License](LICENSE). The fonts (Cabin, Courier Prime and Newsreader) are under the [SIL Open Font License](public/fonts-OFL.txt). The rain is [Rain on Window Loop](https://opengameart.org/content/rain-on-window-loop) by alxl, under CC0. The first version's look started from the Verge-inspired reference in [awesome-design-md](https://github.com/VoltAgent/awesome-design-md).
