import type { CaseDefinition } from '../src/engine/types';

export const SHORT_16: CaseDefinition = {
  "isShort": true,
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
      "sourceHeading": "Phone",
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
      "look": { "skin": 1, "hair": "short", "tone": "blond", "top": "jumper", "colour": "green", "face": "long" },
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
