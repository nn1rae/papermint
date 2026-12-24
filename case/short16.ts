import type { CaseDefinition } from '../src/engine/types';

export const SHORT_16: CaseDefinition = {
  "isShort": true,
  "isFunny": true,
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03"
  ],
  "schedule": {
    "days": [
      "FRIDAY"
    ],
    "slotsPerDay": 2,
    "slotLabels": [
      "MORNING",
      "AFTERNOON"
    ]
  },
  "id": "tuftally-2028",
  "title": "The Worms Were Not Consulted",
  "clientOrganisation": "Twanley Green Worm Charming Championship",
  "clientSector": "Worm charming, once a year, on a village green",
  "supplierName": "Larkstile Scoring Ltd",
  "proposedService": "Tuftally: phones for the tellers, and a live scoreboard on the green",
  "dataHeldSummary": "Forty scores, cup by cup, and the names of six tellers",
  "contractValueSummary": "£340 a year, with the phones",
  "decisionDeadlineSummary": "Friday 9 June 2028, 17:00",
  "briefLeadText": "You twang a garden fork in the grass, the worms come up, and the most worms wins. Last June, two sisters who had never done it beat Selina Hobkirk, who keeps the shop and has won seven times. The village says that they brought worms in a flask. They have not bought a stamp since, and there are notices in the shop window about cheese. We held a review. The teller, the supplier and the Vicar were consulted, and the result stands. We had the scoring on free trial last year, and now we must pay for it. We charm on Saturday 24 June, on one whistle, and last year’s papers are in the toffee tin. Shall I sign?",
  "managerName": "Rowena Whistlecraft",
  "managerRole": "Worm Marshal",
  "places": [
    {
      "id": "place-01",
      "name": "Twanley Green",
      "kindLabel": "VILLAGE GREEN · 40 PLOTS",
      "city": "Twanley Green",
      "summary": "Clay, clover and bruised grass. A yew, a tea urn, and a shop that hears everything.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Larkstile Scoring",
      "kindLabel": "SUPPLIER · FOUR PEOPLE",
      "city": "Bromyard",
      "summary": "Live scores for duck races, marrow shows and one regatta.",
      "tileAccent": "white"
    }
  ],
  "documents": [
    {
      "kind": "notes",
      "id": "doc-01",
      "code": "MIN-01",
      "title": "Committee Minutes",
      "subtitle": "After last year’s championship",
      "categoryLabel": "MINUTES",
      "date": "13 July 2027",
      "author": "Hepzibah Postlewhite, Secretary",
      "meetingLocation": "The back room of the shop, between the paraffin and the Stilton",
      "attendeesPin": {
        "pinId": "d01-who",
        "contextLabel": "MIN-01 · Present",
        "text": "Rowena Whistlecraft, Worm Marshal, in the chair. Selina Hobkirk. Reg Dewsnap. The Vicar. Hepzibah Postlewhite, writing this down."
      },
      "agendaItems": [
        {
          "heading": "The day",
          "entries": [
            {
              "pinId": "d01-n01",
              "contextLabel": "MIN-01 · The day, Line 1",
              "text": "Saturday 26 June 2027. Forty plots, and 2,334 worms on the board: 1,268 from Tent A and 1,066 from Tent B. It is a record for the green."
            },
            {
              "pinId": "d01-n02",
              "contextLabel": "MIN-01 · The day, Line 2",
              "text": "Tuftally was on free trial. People stood on the clover and watched the numbers go up. There was cheering, which the Marshal will look into."
            },
            {
              "pinId": "d01-n03",
              "contextLabel": "MIN-01 · The day, Line 3",
              "text": "Tent B had been moved into the dip by the church wall, to keep the wind off the worms. The bassoon could still be heard."
            }
          ]
        },
        {
          "heading": "The result",
          "entries": [
            {
              "pinId": "d01-n04",
              "contextLabel": "MIN-01 · The result, Line 1",
              "text": "First, Plot 14, Merle and Phyllis Tapsworth, 186. Second, Plot 9, Selina Hobkirk, 171. Selina wished it to be written down that she had no complaint."
            },
            {
              "pinId": "d01-n05",
              "contextLabel": "MIN-01 · The result, Line 2",
              "text": "There has been talk of a tartan flask. The sisters’ letter was read out. “We brought soup, and no worms (Merle). It was very good soup (Phyllis). It was not (Merle). We do not know how we did it, and we should like to (both).”"
            },
            {
              "pinId": "d01-n06",
              "contextLabel": "MIN-01 · The result, Line 3",
              "text": "The notice in the shop window was read out. “A cheese weighs what it weighs. If the scales say more, do not blame the cheese.” Selina said that it was about cheese."
            }
          ]
        },
        {
          "heading": "The review",
          "entries": [
            {
              "pinId": "d01-n07",
              "contextLabel": "MIN-01 · The review, Line 1",
              "text": "The teller for Plot 14, the supplier and the Vicar were consulted."
            },
            {
              "pinId": "d01-n08",
              "contextLabel": "MIN-01 · The review, Line 2",
              "text": "Tolly Gathercrake said that he had counted right. He asked whether the worms were well."
            },
            {
              "pinId": "d01-n09",
              "contextLabel": "MIN-01 · The review, Line 3",
              "text": "Mr Upsall of Larkstile said, by telephone, that nothing is ever lost, and that the board shows what the tellers count."
            },
            {
              "pinId": "d01-n10",
              "contextLabel": "MIN-01 · The review, Line 4",
              "text": "The Vicar had been at the next table, sharing a pot with Hepzibah, as the rules allow. He had noticed a smell of peat, and nothing else."
            },
            {
              "pinId": "d01-n11",
              "contextLabel": "MIN-01 · The review, Line 5",
              "text": "The result stands. Reg’s release sheet was received with thanks, and put in the toffee tin."
            }
          ]
        },
        {
          "heading": "Any other business",
          "entries": [
            {
              "pinId": "d01-n12",
              "contextLabel": "MIN-01 · Any other business, Line 1",
              "text": "That the bassoon is an instrument of vibration. Carried, by four votes to one. The Vicar, who plays the oboe, was against."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d01-a01",
          "contextLabel": "MIN-01 · Action 1",
          "text": "Marshal to have Tuftally looked into before we pay for it."
        },
        {
          "pinId": "d01-a02",
          "contextLabel": "MIN-01 · Action 2",
          "text": "The gentleman on Plot 27 to sand his plank."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-02",
      "code": "LOG-02",
      "title": "Score Log, Tent B",
      "subtitle": "Saturday 26 June 2027",
      "categoryLabel": "SCORE LOG",
      "date": "26 June 2027",
      "author": "Larkstile Scoring Ltd",
      "systemName": "Tuftally",
      "queryWindowPin": {
        "pinId": "d02-qw",
        "contextLabel": "LOG-02 · What This Covers",
        "text": "Tent B, plots 11 to 30. All the cups from 14:50 to 14:57, and then the other entries for the day. Times are by the church clock."
      },
      "entries": [
        {
          "pinId": "d02-e01",
          "contextLabel": "LOG-02 · Row 01",
          "timestamp": "14:50:09",
          "actor": "t.gathercrake",
          "sourceIp": "Phone B1",
          "action": "CUP",
          "target": "Plot 14",
          "outcome": "ADDED",
          "detail": "10 worms. Plot 14 now has 110."
        },
        {
          "pinId": "d02-e02",
          "contextLabel": "LOG-02 · Row 02",
          "timestamp": "14:50:41",
          "actor": "h.postlewhite",
          "sourceIp": "Phone B2",
          "action": "CUP",
          "target": "Plot 27",
          "outcome": "ADDED",
          "detail": "10 worms. Plot 27 now has 80."
        },
        {
          "pinId": "d02-e03",
          "contextLabel": "LOG-02 · Row 03",
          "timestamp": "14:51:02",
          "actor": "the.vicar",
          "sourceIp": "Phone B3",
          "action": "CUP",
          "target": "Plot 18",
          "outcome": "ADDED",
          "detail": "10 worms. Plot 18 now has 40."
        },
        {
          "pinId": "d02-e04",
          "contextLabel": "LOG-02 · Row 04",
          "timestamp": "14:51:13",
          "actor": "t.gathercrake",
          "sourceIp": "Phone B1",
          "action": "CUP",
          "target": "Plot 14",
          "outcome": "ADDED",
          "detail": "10 worms. Plot 14 now has 120."
        },
        {
          "pinId": "d02-e05",
          "contextLabel": "LOG-02 · Row 05",
          "timestamp": "14:51:50",
          "actor": "h.postlewhite",
          "sourceIp": "Phone B2",
          "action": "CUP",
          "target": "Plot 27",
          "outcome": "ADDED",
          "detail": "10 worms. Plot 27 now has 90."
        },
        {
          "pinId": "d02-e06",
          "contextLabel": "LOG-02 · Row 06",
          "timestamp": "14:52:06",
          "actor": "t.gathercrake",
          "sourceIp": "Phone B1",
          "action": "CUP",
          "target": "Plot 14",
          "outcome": "ADDED",
          "detail": "10 worms. Plot 14 now has 130."
        },
        {
          "pinId": "d02-e07",
          "contextLabel": "LOG-02 · Row 07",
          "timestamp": "14:52:19",
          "actor": "the.vicar",
          "sourceIp": "Phone B3",
          "action": "CUP",
          "target": "Plot 18",
          "outcome": "ADDED",
          "detail": "7 worms. Plot 18 finished on 47."
        },
        {
          "pinId": "d02-e08",
          "contextLabel": "LOG-02 · Row 08",
          "timestamp": "14:52:36",
          "actor": "t.gathercrake",
          "sourceIp": "Phone B1",
          "action": "CUP",
          "target": "Plot 14",
          "outcome": "ADDED",
          "detail": "10 worms. Plot 14 now has 140."
        },
        {
          "pinId": "d02-e09",
          "contextLabel": "LOG-02 · Row 09",
          "timestamp": "14:53:01",
          "actor": "h.postlewhite",
          "sourceIp": "Phone B2",
          "action": "CUP",
          "target": "Plot 27",
          "outcome": "ADDED",
          "detail": "4 worms. Plot 27 finished on 94."
        },
        {
          "pinId": "d02-e10",
          "contextLabel": "LOG-02 · Row 10",
          "timestamp": "14:53:06",
          "actor": "t.gathercrake",
          "sourceIp": "Phone B1",
          "action": "CUP",
          "target": "Plot 14",
          "outcome": "ADDED",
          "detail": "10 worms. Plot 14 now has 150."
        },
        {
          "pinId": "d02-e11",
          "contextLabel": "LOG-02 · Row 11",
          "timestamp": "14:53:36",
          "actor": "t.gathercrake",
          "sourceIp": "Phone B1",
          "action": "CUP",
          "target": "Plot 14",
          "outcome": "ADDED",
          "detail": "10 worms. Plot 14 now has 160."
        },
        {
          "pinId": "d02-e12",
          "contextLabel": "LOG-02 · Row 12",
          "timestamp": "14:53:52",
          "actor": "h.postlewhite",
          "sourceIp": "Phone B2",
          "action": "CUP",
          "target": "Plot 22",
          "outcome": "ADDED",
          "detail": "10 worms. Plot 22 now has 10."
        },
        {
          "pinId": "d02-e13",
          "contextLabel": "LOG-02 · Row 13",
          "timestamp": "14:54:03",
          "actor": "the.vicar",
          "sourceIp": "Phone B3",
          "action": "CUP",
          "target": "Plot 22",
          "outcome": "ADDED",
          "detail": "10 worms. Plot 22 now has 20."
        },
        {
          "pinId": "d02-e14",
          "contextLabel": "LOG-02 · Row 14",
          "timestamp": "14:54:40",
          "actor": "t.gathercrake",
          "sourceIp": "Phone B1",
          "action": "CUP",
          "target": "Plot 14",
          "outcome": "ADDED",
          "detail": "10 worms. Plot 14 now has 170."
        },
        {
          "pinId": "d02-e15",
          "contextLabel": "LOG-02 · Row 15",
          "timestamp": "14:55:01",
          "actor": "h.postlewhite",
          "sourceIp": "Phone B2",
          "action": "CUP",
          "target": "Plot 22",
          "outcome": "ADDED",
          "detail": "10 worms. Plot 22 now has 30."
        },
        {
          "pinId": "d02-e16",
          "contextLabel": "LOG-02 · Row 16",
          "timestamp": "14:55:20",
          "actor": "the.vicar",
          "sourceIp": "Phone B3",
          "action": "CUP",
          "target": "Plot 22",
          "outcome": "ADDED",
          "detail": "10 worms. Plot 22 now has 40."
        },
        {
          "pinId": "d02-e17",
          "contextLabel": "LOG-02 · Row 17",
          "timestamp": "14:55:46",
          "actor": "t.gathercrake",
          "sourceIp": "Phone B1",
          "action": "CUP",
          "target": "Plot 14",
          "outcome": "ADDED",
          "detail": "10 worms. Plot 14 now has 180."
        },
        {
          "pinId": "d02-e18",
          "contextLabel": "LOG-02 · Row 18",
          "timestamp": "14:55:58",
          "actor": "h.postlewhite",
          "sourceIp": "Phone B2",
          "action": "CUP",
          "target": "Plot 22",
          "outcome": "ADDED",
          "detail": "3 worms. Plot 22 finished on 43."
        },
        {
          "pinId": "d02-e19",
          "contextLabel": "LOG-02 · Row 19",
          "timestamp": "14:56:24",
          "actor": "t.gathercrake",
          "sourceIp": "Phone B1",
          "action": "CUP",
          "target": "Plot 14",
          "outcome": "ADDED",
          "detail": "6 worms. Plot 14 finished on 186."
        },
        {
          "pinId": "d02-e20",
          "contextLabel": "LOG-02 · Row 20",
          "timestamp": "15:01:44",
          "actor": "not known",
          "sourceIp": "A visitor’s phone",
          "action": "CUP",
          "target": "Plot 26",
          "outcome": "REFUSED",
          "detail": "5,000 worms. This phone was not handed out this morning."
        },
        {
          "pinId": "d02-e21",
          "contextLabel": "LOG-02 · Row 21",
          "timestamp": "15:06:10",
          "actor": "h.postlewhite",
          "sourceIp": "Phone B2",
          "action": "CHANGE",
          "target": "Plot 27",
          "outcome": "DONE",
          "detail": "From 94 to 93. Reason: one worm, two halves. Initials: H.P. and T.G."
        },
        {
          "pinId": "d02-e22",
          "contextLabel": "LOG-02 · Row 22",
          "timestamp": "15:09:50",
          "actor": "h.postlewhite",
          "sourceIp": "Phone B2",
          "action": "CLOSE",
          "target": "Tent B",
          "outcome": "DONE",
          "detail": "All 20 plots in."
        },
        {
          "pinId": "d02-e23",
          "contextLabel": "LOG-02 · Row 23",
          "timestamp": "22:58:12",
          "actor": "r.dewsnap",
          "sourceIp": "Phone B3",
          "action": "RELEASE",
          "target": "Both tents",
          "outcome": "DONE",
          "detail": "All pots empty."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-03",
      "code": "SHEET-03",
      "title": "Release Sheet",
      "subtitle": "Putting them back",
      "categoryLabel": "RELEASE SHEET",
      "date": "26 June 2027",
      "author": "Reg Dewsnap, Release Steward",
      "headerNotePin": {
        "pinId": "d03-head",
        "contextLabel": "SHEET-03 · Heading",
        "text": "Lids on from the tents until now. The birds had gone to roost by ten past ten, all but one. Six of us, on our knees, with red torches. Counted by hand, out of the pot and into the grass."
      },
      "columns": [
        "Pots",
        "Time",
        "Worms",
        "How they went"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d03-w01-c1",
              "contextLabel": "SHEET-03 · Row 01 Pots",
              "text": "Tent A, all 20 pots"
            },
            {
              "pinId": "d03-w01-c2",
              "contextLabel": "SHEET-03 · Row 01 Time",
              "text": "22:10 to 22:32"
            },
            {
              "pinId": "d03-w01-c3",
              "contextLabel": "SHEET-03 · Row 01 Worms",
              "text": "1,268"
            },
            {
              "pinId": "d03-w01-c4",
              "contextLabel": "SHEET-03 · Row 01 How they went",
              "text": "Settled. They smelt of rain, and so by then did we."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d03-w02-c1",
              "contextLabel": "SHEET-03 · Row 02 Pots",
              "text": "Pot 9, from Tent A"
            },
            {
              "pinId": "d03-w02-c2",
              "contextLabel": "SHEET-03 · Row 02 Time",
              "text": "22:18"
            },
            {
              "pinId": "d03-w02-c3",
              "contextLabel": "SHEET-03 · Row 02 Worms",
              "text": "In the 1,268"
            },
            {
              "pinId": "d03-w02-c4",
              "contextLabel": "SHEET-03 · Row 02 How they went",
              "text": "Dignified. Selina has charmed that corner for years, and I think that they know her."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d03-w03-c1",
              "contextLabel": "SHEET-03 · Row 03 Pots",
              "text": "Tent B, pots 11 to 20"
            },
            {
              "pinId": "d03-w03-c2",
              "contextLabel": "SHEET-03 · Row 03 Time",
              "text": "22:33 to 22:43"
            },
            {
              "pinId": "d03-w03-c3",
              "contextLabel": "SHEET-03 · Row 03 Worms",
              "text": "612"
            },
            {
              "pinId": "d03-w03-c4",
              "contextLabel": "SHEET-03 · Row 03 How they went",
              "text": "Restless at first. Most of them had never been in a tent."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d03-w04-c1",
              "contextLabel": "SHEET-03 · Row 04 Pots",
              "text": "Pot 14, from Tent B"
            },
            {
              "pinId": "d03-w04-c2",
              "contextLabel": "SHEET-03 · Row 04 Time",
              "text": "22:39"
            },
            {
              "pinId": "d03-w04-c3",
              "contextLabel": "SHEET-03 · Row 04 Worms",
              "text": "In the 612"
            },
            {
              "pinId": "d03-w04-c4",
              "contextLabel": "SHEET-03 · Row 04 How they went",
              "text": "Lively. I sang to them. They went straight down, like people who know their own stairs."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d03-w05-c1",
              "contextLabel": "SHEET-03 · Row 05 Pots",
              "text": "Tent B, pots 21 to 30"
            },
            {
              "pinId": "d03-w05-c2",
              "contextLabel": "SHEET-03 · Row 05 Time",
              "text": "22:43 to 22:50"
            },
            {
              "pinId": "d03-w05-c3",
              "contextLabel": "SHEET-03 · Row 05 Worms",
              "text": "424"
            },
            {
              "pinId": "d03-w05-c4",
              "contextLabel": "SHEET-03 · Row 05 How they went",
              "text": "Sleepy. It had got late, and they had had a day."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d03-w06-c1",
              "contextLabel": "SHEET-03 · Row 06 Pots",
              "text": "Pot 27, from Tent B"
            },
            {
              "pinId": "d03-w06-c2",
              "contextLabel": "SHEET-03 · Row 06 Time",
              "text": "22:45"
            },
            {
              "pinId": "d03-w06-c3",
              "contextLabel": "SHEET-03 · Row 06 Worms",
              "text": "In the 424"
            },
            {
              "pinId": "d03-w06-c4",
              "contextLabel": "SHEET-03 · Row 06 How they went",
              "text": "One in two halves. Put down as one, side by side. I said a few words."
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d03-w07-c1",
              "contextLabel": "SHEET-03 · Row 07 Pots",
              "text": "Both tents"
            },
            {
              "pinId": "d03-w07-c2",
              "contextLabel": "SHEET-03 · Row 07 Time",
              "text": "22:50"
            },
            {
              "pinId": "d03-w07-c3",
              "contextLabel": "SHEET-03 · Row 07 Worms",
              "text": "2,304"
            },
            {
              "pinId": "d03-w07-c4",
              "contextLabel": "SHEET-03 · Row 07 How they went",
              "text": "None dead, none lost, none kept. One owl. I had a word with it."
            }
          ]
        },
        {
          "rowId": "row-08",
          "cells": [
            {
              "pinId": "d03-w08-c1",
              "contextLabel": "SHEET-03 · Row 08 Pots",
              "text": "The telephone"
            },
            {
              "pinId": "d03-w08-c2",
              "contextLabel": "SHEET-03 · Row 08 Time",
              "text": "22:58"
            },
            {
              "pinId": "d03-w08-c3",
              "contextLabel": "SHEET-03 · Row 08 Worms",
              "text": "–"
            },
            {
              "pinId": "d03-w08-c4",
              "contextLabel": "SHEET-03 · Row 08 How they went",
              "text": "I walked it up out of the dip, where it is happier, and pressed DONE. It did not ask me anything."
            }
          ]
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-04",
      "code": "ASK-04",
      "title": "Questions for Tuftally",
      "subtitle": "Asked by the Marshal, answered by hand",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "2 June 2028",
      "author": "Quentin Upsall",
      "respondentOrg": "Larkstile Scoring Ltd",
      "attestationPin": {
        "pinId": "d04-sign",
        "contextLabel": "ASK-04 · Signature",
        "text": "All true, as far as I know, and I have pressed every button myself. Quentin Upsall, Larkstile Scoring Ltd."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "The cup",
          "questionPin": {
            "pinId": "d04-r01-q",
            "contextLabel": "ASK-04 · Q1 Question",
            "text": "What does a teller do?"
          },
          "answerPin": {
            "pinId": "d04-r01-a",
            "contextLabel": "ASK-04 · Q1 Answer",
            "text": "Ten at a time"
          },
          "commentaryPin": {
            "pinId": "d04-r01-c",
            "contextLabel": "ASK-04 · Q1 Comment",
            "text": "They count ten worms into a cup, type 10 and press Send. A little wheel turns until the board has answered. My daughter drew the wheel."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "The signal",
          "questionPin": {
            "pinId": "d04-r02-q",
            "contextLabel": "ASK-04 · Q2 Question",
            "text": "What if the signal is poor?"
          },
          "answerPin": {
            "pinId": "d04-r02-a",
            "contextLabel": "ASK-04 · Q2 Answer",
            "text": "No matter"
          },
          "commentaryPin": {
            "pinId": "d04-r02-c",
            "contextLabel": "ASK-04 · Q2 Comment",
            "text": "If no answer comes, the phone sees to it by itself, every 30 seconds, until one does. The teller need not do a thing. Nothing is ever lost. We lost a whole duck race once, in 2019. I drove home and wrote this the same night."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "The board",
          "questionPin": {
            "pinId": "d04-r03-q",
            "contextLabel": "ASK-04 · Q3 Question",
            "text": "How does the board add up?"
          },
          "answerPin": {
            "pinId": "d04-r03-a",
            "contextLabel": "ASK-04 · Q3 Answer",
            "text": "Cup by cup"
          },
          "commentaryPin": {
            "pinId": "d04-r03-c",
            "contextLabel": "ASK-04 · Q3 Comment",
            "text": "It adds each cup as it comes in. The board shows what the tellers count. We try everything in our own car park, which is on a hill, and the signal is lovely."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "Changes",
          "questionPin": {
            "pinId": "d04-r04-q",
            "contextLabel": "ASK-04 · Q4 Question",
            "text": "Can a score be changed?"
          },
          "answerPin": {
            "pinId": "d04-r04-a",
            "contextLabel": "ASK-04 · Q4 Answer",
            "text": "With care"
          },
          "commentaryPin": {
            "pinId": "d04-r04-c",
            "contextLabel": "ASK-04 · Q4 Comment",
            "text": "It takes a reason and two sets of initials, and the old score is kept beside the new one. You did it once last year. I was sorry to hear about the worm."
          }
        },
        {
          "rowId": "row-05",
          "refCode": "Q5",
          "domain": "Phones",
          "questionPin": {
            "pinId": "d04-r05-q",
            "contextLabel": "ASK-04 · Q5 Question",
            "text": "Who can send a score?"
          },
          "answerPin": {
            "pinId": "d04-r05-a",
            "contextLabel": "ASK-04 · Q5 Answer",
            "text": "Tellers only"
          },
          "commentaryPin": {
            "pinId": "d04-r05-c",
            "contextLabel": "ASK-04 · Q5 Comment",
            "text": "Only the phones that you hand out that morning. Somebody sent 5,000 worms from another one last year. I rather hoped that it was true."
          }
        },
        {
          "rowId": "row-06",
          "refCode": "Q6",
          "domain": "Repairs",
          "questionPin": {
            "pinId": "d04-r06-q",
            "contextLabel": "ASK-04 · Q6 Question",
            "text": "How soon could you change something for us?"
          },
          "answerPin": {
            "pinId": "d04-r06-a",
            "contextLabel": "ASK-04 · Q6 Answer",
            "text": "Two days"
          },
          "commentaryPin": {
            "pinId": "d04-r06-c",
            "contextLabel": "ASK-04 · Q6 Comment",
            "text": "I would bring it over myself and try it on your green. I have never seen the green. I think about it quite often."
          }
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-05",
      "code": "RULES-05",
      "title": "The Eighteen Rules",
      "subtitle": "Read aloud before the first whistle",
      "categoryLabel": "RULES",
      "date": "1 May 2027",
      "author": "Rowena Whistlecraft",
      "docControl": {
        "versionPin": {
          "pinId": "d05-dc1",
          "contextLabel": "RULES-05 · Version",
          "text": "Thirty-first printing, 1 May 2027"
        },
        "ownerPin": {
          "pinId": "d05-dc2",
          "contextLabel": "RULES-05 · Owner",
          "text": "The Worm Marshal"
        },
        "reviewCyclePin": {
          "pinId": "d05-dc3",
          "contextLabel": "RULES-05 · Review",
          "text": "Every May. There are to be eighteen"
        },
        "classificationPin": {
          "pinId": "d05-dc4",
          "contextLabel": "RULES-05 · Who They Are For",
          "text": "Everybody on the green, and their dogs"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "The green",
          "clauses": [
            {
              "pinId": "d05-s01",
              "contextLabel": "RULES-05 · Rule 01",
              "text": "1. A plot is three metres square. Stay in it."
            },
            {
              "pinId": "d05-s02",
              "contextLabel": "RULES-05 · Rule 02",
              "text": "2. One whistle: begin. Two: forks out. Three: stand still, somebody has dropped a pot."
            },
            {
              "pinId": "d05-s03",
              "contextLabel": "RULES-05 · Rule 03",
              "text": "3. Charming lasts thirty minutes."
            },
            {
              "pinId": "d05-s04",
              "contextLabel": "RULES-05 · Rule 04",
              "text": "4. Worms are brought up by vibration. Twang a fork, play to them, or dance on a plank."
            },
            {
              "pinId": "d05-s05",
              "contextLabel": "RULES-05 · Rule 05",
              "text": "5. No digging. No water, no soap, no tea."
            },
            {
              "pinId": "d05-s06",
              "contextLabel": "RULES-05 · Rule 06",
              "text": "6. Every bag, tin and flask is opened at the bag table before the first whistle."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "The worms",
          "clauses": [
            {
              "pinId": "d05-s07",
              "contextLabel": "RULES-05 · Rule 07",
              "text": "7. If you would rather not touch a worm, bring a gillie, who will do it for you."
            },
            {
              "pinId": "d05-s08",
              "contextLabel": "RULES-05 · Rule 08",
              "text": "8. Do not pull. A worm that is holding on has not made up its mind."
            },
            {
              "pinId": "d05-s09",
              "contextLabel": "RULES-05 · Rule 09",
              "text": "9. Worms wait in damp peat, in the shade, with the lid on."
            },
            {
              "pinId": "d05-s10",
              "contextLabel": "RULES-05 · Rule 10",
              "text": "10. No worm is to be painted or kissed."
            },
            {
              "pinId": "d05-s11",
              "contextLabel": "RULES-05 · Rule 11",
              "text": "11. A worm in two halves counts as one."
            },
            {
              "pinId": "d05-s12",
              "contextLabel": "RULES-05 · Rule 12",
              "text": "12. Worms go home when the birds have gone to roost, by hand and by red torch."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "The count",
          "clauses": [
            {
              "pinId": "d05-s13",
              "contextLabel": "RULES-05 · Rule 13",
              "text": "13. Pots go straight to the tents. Only tellers go behind the rope."
            },
            {
              "pinId": "d05-s14",
              "contextLabel": "RULES-05 · Rule 14",
              "text": "14. Tellers count in cups of ten, and send each cup when it is full."
            },
            {
              "pinId": "d05-s15",
              "contextLabel": "RULES-05 · Rule 15",
              "text": "15. Two tellers may share a full pot, each with a cup and a phone."
            },
            {
              "pinId": "d05-s16",
              "contextLabel": "RULES-05 · Rule 16",
              "text": "16. A score is changed only with a reason and two sets of initials."
            },
            {
              "pinId": "d05-s17",
              "contextLabel": "RULES-05 · Rule 17",
              "text": "17. A tie is settled by five more minutes."
            },
            {
              "pinId": "d05-s18",
              "contextLabel": "RULES-05 · Rule 18",
              "text": "18. The worms are to be thanked."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d05-v01",
          "contextLabel": "RULES-05 · History",
          "text": "Thirty-first printing: “or kissed” added to rule 10."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-06",
      "code": "BAGS-06",
      "title": "Bag Table List",
      "subtitle": "Seven bags of note",
      "categoryLabel": "BAG LIST",
      "date": "26 June 2027",
      "author": "Nurse Bridget Rumbelow",
      "headerNotePin": {
        "pinId": "d06-head",
        "contextLabel": "BAGS-06 · Heading",
        "text": "Everything was opened on the table from 13:00 to 13:45. Flasks and tins had a paper seal put on. I looked at the seals when charming stopped, at 14:30."
      },
      "columns": [
        "Plot",
        "In the bag",
        "Nurse’s note"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d06-w01-c1",
              "contextLabel": "BAGS-06 · Row 01 Plot",
              "text": "3"
            },
            {
              "pinId": "d06-w01-c2",
              "contextLabel": "BAGS-06 · Row 01 In the bag",
              "text": "Bassoon. Second bassoon"
            },
            {
              "pinId": "d06-w01-c3",
              "contextLabel": "BAGS-06 · Row 01 Nurse’s note",
              "text": "In case of the first."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d06-w02-c1",
              "contextLabel": "BAGS-06 · Row 02 Plot",
              "text": "9"
            },
            {
              "pinId": "d06-w02-c2",
              "contextLabel": "BAGS-06 · Row 02 In the bag",
              "text": "Fork, very old. Kneeling mat. Stilton"
            },
            {
              "pinId": "d06-w02-c3",
              "contextLabel": "BAGS-06 · Row 02 Nurse’s note",
              "text": "The Stilton is for afterwards. I could smell it from the yew."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d06-w03-c1",
              "contextLabel": "BAGS-06 · Row 03 Plot",
              "text": "14"
            },
            {
              "pinId": "d06-w03-c2",
              "contextLabel": "BAGS-06 · Row 03 In the bag",
              "text": "Flask, tartan. Oxtail soup"
            },
            {
              "pinId": "d06-w03-c3",
              "contextLabel": "BAGS-06 · Row 03 Nurse’s note",
              "text": "Tasted. Needs salt. Seal whole at 14:30."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d06-w04-c1",
              "contextLabel": "BAGS-06 · Row 04 Plot",
              "text": "21"
            },
            {
              "pinId": "d06-w04-c2",
              "contextLabel": "BAGS-06 · Row 04 In the bag",
              "text": "Washing-up liquid"
            },
            {
              "pinId": "d06-w04-c3",
              "contextLabel": "BAGS-06 · Row 04 Nurse’s note",
              "text": "Kept on the table under rule 5. He says that it was for his hands."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d06-w05-c1",
              "contextLabel": "BAGS-06 · Row 05 Plot",
              "text": "27"
            },
            {
              "pinId": "d06-w05-c2",
              "contextLabel": "BAGS-06 · Row 05 In the bag",
              "text": "Tap shoes. Plank"
            },
            {
              "pinId": "d06-w05-c3",
              "contextLabel": "BAGS-06 · Row 05 Nurse’s note",
              "text": "Splinter. Dealt with."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d06-w06-c1",
              "contextLabel": "BAGS-06 · Row 06 Plot",
              "text": "31"
            },
            {
              "pinId": "d06-w06-c2",
              "contextLabel": "BAGS-06 · Row 06 In the bag",
              "text": "Mole, knitted"
            },
            {
              "pinId": "d06-w06-c3",
              "contextLabel": "BAGS-06 · Row 06 Nurse’s note",
              "text": "To frighten them up. Allowed. Nobody could think of a rule."
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d06-w07-c1",
              "contextLabel": "BAGS-06 · Row 07 Plot",
              "text": "38"
            },
            {
              "pinId": "d06-w07-c2",
              "contextLabel": "BAGS-06 · Row 07 In the bag",
              "text": "Baby"
            },
            {
              "pinId": "d06-w07-c3",
              "contextLabel": "BAGS-06 · Row 07 Nurse’s note",
              "text": "Not sealed."
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Answers from Larkstile",
      "providerName": "Larkstile Scoring Ltd",
      "description": "Six questions from the Marshal, and what Quentin Upsall wrote back.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "The rules of the day",
      "providerName": "The Worm Marshal",
      "description": "All eighteen: what is allowed, and how worms are counted.",
      "slotCost": 1
    },
    {
      "id": "req-03",
      "documentId": "doc-06",
      "title": "Bag table list",
      "providerName": "Nurse Rumbelow",
      "description": "What people brought last year. Every bag was opened, and one flask.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Tolly Gathercrake",
      "role": "Teller, Tent B",
      "organisation": "Twanley Green Worm Charming Championship",
      "location": "On the church wall, by the dip",
      "tileAccent": "amber",
      "portraitVariant": 4,
      "bio": "Nineteen. Counts under his breath, and says sorry to worms. Last year’s winning plot was his to count.",
      "openingLine": "Hello. Sorry. Is it about Plot 14? Mind the worm casts, you are standing on somebody’s roof.",
      "defaultPinReaction": "Sorry. I have nothing to say about that one. Sorry.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What happens when you press Send?",
          "response": "I press it, and a little wheel goes round until the board answers. It is a second, as a rule. I had the table hard up against the church wall, and that day it went round for a good while. I said sorry to the worms for the wait.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Tolly Gathercrake on Pressing Send"
        },
        {
          "id": "p01-q02",
          "prompt": "How did you count Plot 14?",
          "response": "Ten to a cup, out loud. It takes me about a minute, because I say sorry to each of them. I never start the next ten until the wheel has stopped. They are cold, and they smell like the inside of a flowerpot. You cannot rush them.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Tolly Gathercrake on Counting Plot 14"
        },
        {
          "id": "p01-q03",
          "prompt": "What did the committee ask you?",
          "response": "If I had counted right. I said yes. Then they thanked me, very kindly, and I have not liked to go in the shop since.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Tolly Gathercrake on the Committee"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d02-e06",
            "d02-e08",
            "d02-e10",
            "d02-e11",
            "d04-r02-c",
            "d04-r02-a"
          ],
          "reaction": "Every half a minute? I cannot say sorry to ten worms in half a minute. I was only standing there, watching the wheel. I pressed it the once.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Tolly Gathercrake shown the Half Minutes",
          "early": {
            "questionId": "p01-q01",
            "reaction": "I counted right. I always count right. Sorry. Could we talk about something else?",
            "reactionPinId": "p01-r01-early",
            "reactionContextLabel": "INT · Tolly Gathercrake, Asked Too Soon"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d02-e21",
            "d03-w06-c1",
            "d03-w06-c4",
            "d05-s11"
          ],
          "reaction": "That was one of Hepzibah’s. It was in two halves, and she had counted both. We signed for it together. Then I went and sat under the yew.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Tolly Gathercrake shown the Two Halves"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d01-n05",
            "d06-w03-c1",
            "d06-w03-c2",
            "d06-w03-c3"
          ],
          "reaction": "It was soup. They gave me some, afterwards. Please do not tell Phyllis, but I put salt in it.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Tolly Gathercrake shown the Flask"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d03-w03-c3",
            "d03-w05-c3",
            "d03-w07-c3",
            "d03-w04-c4",
            "d03-head",
            "d01-n11"
          ],
          "reaction": "Reg counts them all home. He does it out loud, so I do it with him. He has never said what it came to. I do not think that anybody asked.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Tolly Gathercrake shown the Release Sheet"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that a score cannot be changed without a reason and two sets of initials."
      },
      {
        "id": "c-02",
        "text": "The supplier says that nothing a teller sends is ever lost."
      },
      {
        "id": "c-03",
        "text": "The supplier says that only the phones handed out that morning can send scores."
      },
      {
        "id": "c-04",
        "text": "The supplier says that the board shows what the tellers count."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "One cup was added to a score more than once."
      },
      {
        "id": "e-02",
        "text": "One pot was filled up with worms from a flask."
      },
      {
        "id": "e-03",
        "text": "One score was lowered after the whistle, and nobody said why."
      },
      {
        "id": "e-04",
        "text": "One teller hurried, and sent cups that were not full."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A visitor could put worms on the board from the tea tent."
      },
      {
        "id": "m-02",
        "text": "Scores could be missing when the result is read out."
      },
      {
        "id": "m-03",
        "text": "The trophy can go to the wrong plot."
      },
      {
        "id": "m-04",
        "text": "Worms could be left in their pots all night."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Before 24 June, every cup has its own number, and the board adds each number once. We test it on our own green, in both tents."
    },
    {
      "id": "k-02",
      "text": "From 24 June, the phone shows the teller the plot’s score on the board after every cup."
    },
    {
      "id": "k-03",
      "text": "Larkstile does all that it can to make the scoring more reliable this year."
    },
    {
      "id": "k-04",
      "text": "No flask comes onto the green on 24 June, with a seal or without one."
    },
    {
      "id": "k-05",
      "text": "No result is read out until each teller’s paper tally matches the board."
    },
    {
      "id": "k-06",
      "text": "The board locks at 17:00 on the day, and nobody can enter anything after that."
    }
  ],
  "encodedSolution": "dd1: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"
};
