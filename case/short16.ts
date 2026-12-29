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
