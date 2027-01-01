import type { CaseDefinition } from '../src/engine/types';

export const CASE_23: CaseDefinition = {
  "id": "tattlesea-evensheet-2030",
  "title": "Nobody Has Died Since Pancake Day",
  "clientOrganisation": "The Tattlesea Intelligencer",
  "clientSector": "A seaside newspaper, out every Thursday since 1851",
  "supplierName": "Quoinhurst Ltd",
  "proposedService": "Evensheet: takes in the notices, makes up the pages and sends them to the printer",
  "dataHeldSummary": "Everybody’s births, marriages, deaths, lost gloves and letters to Dear Marjorie",
  "contractValueSummary": "£26,400 over three years",
  "decisionDeadlineSummary": "Friday 12 April 2030, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "In Tattlesea nobody has died since Pancake Day. It says so in the paper, which has never been wrong about it before. The Mayor thinks that it is the sea air. Eleven coaches have come to breathe it. The undertaker will not say anything at all. One small village has vanished from the news as well, and it is not pleased. The new system that makes up the pages is to be signed for on Friday, and somebody has put the word IMMORTAL on a tea towel.",
  "managerName": "Octavia Quantrill",
  "managerRole": "Owner and editor",
  "schedule": {
    "days": [
      "MONDAY",
      "TUESDAY",
      "WEDNESDAY",
      "THURSDAY",
      "FRIDAY"
    ],
    "slotsPerDay": 3,
    "slotLabels": [
      "09:00 COUNTER",
      "12:30 PROOFS",
      "16:00 LAST POST"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "The page room",
      "kindLabel": "NEWSPAPER · 1851",
      "city": "Chapel Row",
      "summary": "One old press, one old computer in a tea cosy, and a good many empty shelves.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "The counter",
      "kindLabel": "NOTICES",
      "city": "Chapel Row",
      "summary": "A till, a biscuit tin and a good chair. There are lilies on the sill.",
      "tileAccent": "amber"
    },
    {
      "id": "place-03",
      "name": "Harbour Steps",
      "kindLabel": "UNDERTAKER AND NEIGHBOURS",
      "city": "Tattlesea",
      "summary": "A new hearse, some dominoes, and a smell of oranges from one of the doors.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-04",
      "name": "Quoinhurst Ltd",
      "kindLabel": "SUPPLIER",
      "city": "Leicester",
      "summary": "Screens and notices, in 1,400 places. There is a gift shop.",
      "tileAccent": "coral"
    }
  ],
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03",
    "doc-04",
    "doc-05",
    "doc-06",
    "doc-07",
    "doc-08",
    "doc-09",
    "doc-10"
  ],
  "documents": [
    {
      "kind": "brief",
      "id": "doc-01",
      "code": "MEMO-01",
      "title": "Good News",
      "subtitle": "From the editor. Tea towels are £6",
      "categoryLabel": "INTERNAL MEMO",
      "date": "8 Apr 2030",
      "author": "Octavia Quantrill",
      "fromRole": "Octavia Quantrill, owner and editor",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Quoinhurst Ltd, Leicester"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Evensheet: takes in the notices, makes up the pages and sends them to the printer"
          }
        },
        {
          "label": "Value",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Value",
            "text": "£26,400 over three years"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 12 April 2030, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The paper",
          "text": "We have come out every Thursday since 1851. People here buy us to find out who has been born, who has been married and who has been fined, and whether they are in it. My aunt ran the paper for forty years, and she left it to me with a bad roof."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The trial",
          "text": "On Pancake Day, 5 March, we began a trial of Evensheet. It takes in every notice, sorts it, finds a place for it and makes up the page. This used to take four people until midnight. It takes Evensheet nine seconds, and it does not need a sandwich."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · The news",
          "text": "Since that day nobody has died. It is on page 14 every Thursday, under Deaths: “None.” I noticed in the second week. In the third week the Mayor noticed. In the fourth we had a coach from Kettering."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The coaches",
          "text": "We have now had eleven coaches. They walk up and down the front, breathing in. We have sold out four times, and I have ordered another 400 tea towels."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · The undertaker",
          "text": "I did ask Mr Gathergood how he was finding things. He looked at me for some time and then said that he could not discuss his customers."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Memo · The village",
          "text": "There is one other thing, and it is small. Nether Bumstead is a village four miles away, with a duck pond and a temper. It has not been in the paper for five weeks either. I expect that nothing has happened there. Nothing usually does."
        },
        {
          "pinId": "d01-p11",
          "contextLabel": "Memo · The deadline",
          "text": "There is no paper this Thursday, because it is the week when the printer cleans the press. The next one is on Thursday 18 April. Mr Amory of Quoinhurst is coming on Friday at five with the agreement, and with a van for our old computer."
        },
        {
          "pinId": "d01-p12",
          "contextLabel": "Memo · What I want",
          "text": "I should like to know what the dead and Nether Bumstead have in common. Then tell me whether I should sign."
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-02",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Evensheet",
      "subtitle": "Answers from Quoinhurst Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "1 Apr 2030",
      "author": "Rollo Amory",
      "respondentOrg": "Quoinhurst Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Rollo Amory, managing director, on 1 April 2030. I noticed the date as well. I meant every word."
      },
      "rows": [
        {
          "rowId": "q-01",
          "refCode": "IN-01",
          "domain": "Notices",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · IN-01 question",
            "text": "What happens to a notice when it comes in?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · IN-01 response",
            "text": "Every notice that is in by noon on Tuesday is dealt with before Thursday."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · IN-01 notes",
            "text": "We have never had a complaint from a notice."
          }
        },
        {
          "rowId": "q-02",
          "refCode": "IN-02",
          "domain": "Notices",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · IN-02 question",
            "text": "Where do the notices come from?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · IN-02 response",
            "text": "Only from your readers. We would not know what to say."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · IN-02 notes",
            "text": "They pay at your counter, or on the form."
          }
        },
        {
          "rowId": "q-03",
          "refCode": "PAGE-01",
          "domain": "Pages",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · PAGE-01 question",
            "text": "What if there is too much for the page?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · PAGE-01 response",
            "text": "Everybody gets in. Every notice is printed in full, for everybody to read."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · PAGE-01 notes",
            "text": "In five weeks nobody has been left out for being too long. I am told that people used to cry."
          }
        },
        {
          "rowId": "q-04",
          "refCode": "NAME-01",
          "domain": "Names",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · NAME-01 question",
            "text": "How do you hide a name?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · NAME-01 response",
            "text": "Evensheet puts a black bar over it before the page leaves the building. Nobody can read a name through a black bar."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · NAME-01 notes",
            "text": "I have tried it myself, with a torch."
          }
        },
        {
          "rowId": "q-05",
          "refCode": "SAY-01",
          "domain": "Pages",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · SAY-01 question",
            "text": "Who decides what goes into the paper?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · SAY-01 response",
            "text": "You do. Nobody outside the paper has a say in it."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · SAY-01 notes",
            "text": "It is your name on the front."
          }
        },
        {
          "rowId": "q-06",
          "refCode": "STOP-01",
          "domain": "Stopping",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · STOP-01 question",
            "text": "What do we do if Evensheet stops?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · STOP-01 response",
            "text": "You set one sheet by hand, as you have done since 1851. We tried it with your Mr Catchpole on 28 March, and it took him eleven minutes."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · STOP-01 notes",
            "text": "He was very quiet about it. I think that he was moved."
          }
        },
        {
          "rowId": "q-07",
          "refCode": "COPY-01",
          "domain": "Copies",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · COPY-01 question",
            "text": "What if a page is lost?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · COPY-01 response",
            "text": "Every page is copied at midnight. We have put one back for you already, on 19 March."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · COPY-01 notes",
            "text": "It was coffee."
          }
        },
        {
          "rowId": "q-08",
          "refCode": "CARD-01",
          "domain": "Money",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · CARD-01 question",
            "text": "What do you do with card numbers?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · CARD-01 response",
            "text": "We never see one. The card company takes the money on its own page, and tells the till that it has been paid."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · CARD-01 notes",
            "text": "We have enough to worry about."
          }
        },
        {
          "rowId": "q-09",
          "refCode": "SIGN-01",
          "domain": "People",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · SIGN-01 question",
            "text": "Who can sign in?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · SIGN-01 response",
            "text": "Only people with a name on the list, a password, and a code that is sent to their telephone."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · SIGN-01 notes",
            "text": "There are six names on your list. One of them is Marjorie."
          }
        },
        {
          "rowId": "q-10",
          "refCode": "LEAVE-01",
          "domain": "Leaving",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · LEAVE-01 question",
            "text": "What if we want to leave?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · LEAVE-01 response",
            "text": "Six months’ notice, in writing. There is nothing more to pay."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · LEAVE-01 notes",
            "text": "Nobody has, although a lift did once stop answering us."
          }
        }
      ]
    },
    {
      "kind": "diagram",
      "id": "doc-03",
      "code": "PLAN-03",
      "title": "From the Counter to the Printer",
      "subtitle": "Evensheet at the Intelligencer",
      "categoryLabel": "SYSTEM PLAN",
      "date": "1 Mar 2030",
      "author": "Meera Tolliver",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "Evensheet at The Tattlesea Intelligencer, 4 Chapel Row. Drawn by M. Tolliver, 1 March 2030, on the back of a page about a dog show."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 628,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone THE PAPER",
          "label": "THE PAPER",
          "sublabel": "Chapel Row, and a kettle",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 592
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone EVENSHEET",
          "label": "EVENSHEET",
          "sublabel": "Quoinhurst’s computer, 10.44.0.10",
          "x": 372,
          "y": 20,
          "width": 232,
          "height": 592
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Plan · Zone OUTSIDE",
          "label": "OUTSIDE",
          "sublabel": "Everybody else",
          "x": 742,
          "y": 20,
          "width": 222,
          "height": 592
        }
      ],
      "nodes": [
        {
          "id": "n-a1",
          "pinId": "d03-p05",
          "contextLabel": "Plan · Box The counter",
          "label": "The counter",
          "sublabel": "Notices, and people",
          "nodeType": "client",
          "x": 30,
          "y": 74,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a2",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Gardening",
          "label": "Gardening",
          "sublabel": "Dorcas Whybrow",
          "nodeType": "client",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a3",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Sport and crossword",
          "label": "Sport and crossword",
          "sublabel": "Winston Ablett",
          "nodeType": "client",
          "x": 30,
          "y": 254,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a4",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box Dear Marjorie",
          "label": "Dear Marjorie",
          "sublabel": "A drawer with a lock",
          "nodeType": "client",
          "x": 30,
          "y": 344,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a5",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Old page computer",
          "label": "Old page computer",
          "sublabel": "Beige, under a tea cosy",
          "nodeType": "ops",
          "x": 30,
          "y": 434,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a6",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box Agnes",
          "label": "Agnes",
          "sublabel": "The old press, 1868",
          "nodeType": "ops",
          "x": 30,
          "y": 524,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-b1",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box In-tray",
          "label": "In-tray",
          "sublabel": "Reads everything",
          "nodeType": "compute",
          "x": 386,
          "y": 74,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b2",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box Later",
          "label": "Later",
          "sublabel": "For looking at later",
          "nodeType": "data",
          "x": 386,
          "y": 164,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b3",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box Page maker",
          "label": "Page maker",
          "sublabel": "Moves things until they fit",
          "nodeType": "compute",
          "x": 386,
          "y": 254,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b4",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box Black bars",
          "label": "Black bars",
          "sublabel": "For names",
          "nodeType": "compute",
          "x": 386,
          "y": 344,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b5",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Partner page",
          "label": "Partner page",
          "sublabel": "Things from partners",
          "nodeType": "compute",
          "x": 386,
          "y": 434,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b6",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Midnight copy",
          "label": "Midnight copy",
          "sublabel": "Every page",
          "nodeType": "data",
          "x": 386,
          "y": 524,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-c1",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Box Readers at home",
          "label": "Readers at home",
          "sublabel": "The online form",
          "nodeType": "external",
          "x": 756,
          "y": 74,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c2",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Box Word list",
          "label": "Word list",
          "sublabel": "One list for all customers",
          "nodeType": "external",
          "x": 756,
          "y": 164,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c3",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Box The printer",
          "label": "The printer",
          "sublabel": "Wexcombe, Wednesdays",
          "nodeType": "external",
          "x": 756,
          "y": 254,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c4",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Box Larkvoice Ltd",
          "label": "Larkvoice Ltd",
          "sublabel": "The talking edition",
          "nodeType": "external",
          "x": 756,
          "y": 344,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c5",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Box Partners",
          "label": "Partners",
          "sublabel": "Mondays",
          "nodeType": "external",
          "x": 756,
          "y": 434,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c6",
          "pinId": "d03-p22",
          "contextLabel": "Plan · Box Copy store",
          "label": "Copy store",
          "sublabel": "Leicester",
          "nodeType": "external",
          "x": 756,
          "y": 524,
          "width": 194,
          "height": 70
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p23",
          "contextLabel": "Plan · Line Notices",
          "fromNodeId": "n-a1",
          "toNodeId": "n-b1",
          "label": "Notices",
          "protocol": "Keyboard"
        },
        {
          "id": "e-02",
          "pinId": "d03-p24",
          "contextLabel": "Plan · Line Notices, paid",
          "fromNodeId": "n-c1",
          "toNodeId": "n-b1",
          "label": "Notices, paid",
          "protocol": "Internet"
        },
        {
          "id": "e-03",
          "pinId": "d03-p25",
          "contextLabel": "Plan · Line Words",
          "fromNodeId": "n-c2",
          "toNodeId": "n-b2",
          "label": "Words",
          "protocol": "Internet"
        },
        {
          "id": "e-04",
          "pinId": "d03-p26",
          "contextLabel": "Plan · Line Grid and scores",
          "fromNodeId": "n-a3",
          "toNodeId": "n-b3",
          "label": "Grid and scores",
          "protocol": "Network"
        },
        {
          "id": "e-05",
          "pinId": "d03-p27",
          "contextLabel": "Plan · Line Pages",
          "fromNodeId": "n-b3",
          "toNodeId": "n-c3",
          "label": "Pages",
          "protocol": "Internet"
        },
        {
          "id": "e-06",
          "pinId": "d03-p28",
          "contextLabel": "Plan · Line Letters",
          "fromNodeId": "n-a4",
          "toNodeId": "n-b4",
          "label": "Letters",
          "protocol": "Network"
        },
        {
          "id": "e-07",
          "pinId": "d03-p29",
          "contextLabel": "Plan · Line Page, as it is",
          "fromNodeId": "n-b4",
          "toNodeId": "n-c4",
          "label": "Page, as it is",
          "protocol": "Internet"
        },
        {
          "id": "e-08",
          "pinId": "d03-p30",
          "contextLabel": "Plan · Line Suggestions",
          "fromNodeId": "n-c5",
          "toNodeId": "n-b5",
          "label": "Suggestions",
          "protocol": "Internet"
        },
        {
          "id": "e-09",
          "pinId": "d03-p31",
          "contextLabel": "Plan · Line Pages at midnight",
          "fromNodeId": "n-b6",
          "toNodeId": "n-c6",
          "label": "Pages at midnight",
          "protocol": "Internet"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p32",
          "contextLabel": "Plan · Note on the tea cosy",
          "text": "The old page computer is not joined to anything. It still works. It hums, and somebody has put a tea cosy on it."
        },
        {
          "pinId": "d03-p33",
          "contextLabel": "Plan · Note on Gardening",
          "text": "I have not drawn a line to Gardening. Nobody asked me for one."
        },
        {
          "pinId": "d03-p34",
          "contextLabel": "Plan · Note on the till",
          "text": "The till is not on this plan. It takes the money and Evensheet takes the words, and they do not talk to each other."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "PAGE-14",
      "title": "Page 14, as Printed",
      "subtitle": "The Tattlesea Intelligencer, Thursday 4 April 2030",
      "categoryLabel": "NEWSPAPER PAGE",
      "date": "4 Apr 2030",
      "author": "The Tattlesea Intelligencer",
      "headerNotePin": {
        "pinId": "d04-p01",
        "contextLabel": "Page 14 · Heading",
        "text": "Page 14 of 16: births, deaths, things for sale, and what is left over. Copied out from the top of the page to the bottom."
      },
      "columns": [
        "Under",
        "What it says"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d04-p02",
              "contextLabel": "Page 14 · Row 01, Under",
              "text": "DEATHS"
            },
            {
              "pinId": "d04-p03",
              "contextLabel": "Page 14 · Row 01, What it says",
              "text": "None."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d04-p04",
              "contextLabel": "Page 14 · Row 02, Under",
              "text": "REMOVALS"
            },
            {
              "pinId": "d04-p05",
              "contextLabel": "Page 14 · Row 02, What it says",
              "text": "FRITH, Walter. Has gone to a better place. The house will be cleared on the 30th."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d04-p06",
              "contextLabel": "Page 14 · Row 03, Under",
              "text": "MUSIC AND SINGING"
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "Page 14 · Row 03, What it says",
              "text": "COLLIS, Edna. Has joined the heavenly choir. St Olave’s, Wednesday the 10th at eleven. All are welcome."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d04-p08",
              "contextLabel": "Page 14 · Row 04, Under",
              "text": "BEDS AND BEDDING"
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "Page 14 · Row 04, What it says",
              "text": "PRIOR, George. Fell asleep on Sunday, in his own chair. The family would like to thank everybody."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d04-p10",
              "contextLabel": "Page 14 · Row 05, Under",
              "text": "LIVESTOCK"
            },
            {
              "pinId": "d04-p11",
              "contextLabel": "Page 14 · Row 05, What it says",
              "text": "DONKEY for sale. £40. Good with children. Call any evening at 9 Tanner’s Row."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d04-p12",
              "contextLabel": "Page 14 · Row 06, Under",
              "text": "CHEMISTS"
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "Page 14 · Row 06, What it says",
              "text": "OPEN SUNDAYS, ten till two. 31 Market Street. Bring your prescription."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d04-p14",
              "contextLabel": "Page 14 · Row 07, Under",
              "text": "PERSONAL"
            },
            {
              "pinId": "d04-p15",
              "contextLabel": "Page 14 · Row 07, What it says",
              "text": "The heron flies at six. Bring the tin."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d04-p16",
              "contextLabel": "Page 14 · Row 08, Under",
              "text": "YOUR STARS, BY MADAME ZORA"
            },
            {
              "pinId": "d04-p17",
              "contextLabel": "Page 14 · Row 08, What it says",
              "text": "Capricorn. Mind the chimney this week. Do not put it off until Saturday."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d04-p18",
              "contextLabel": "Page 14 · Row 09, Under",
              "text": "CROSSWORD"
            },
            {
              "pinId": "d04-p19",
              "contextLabel": "Page 14 · Row 09, What it says",
              "text": "3 across. You will be glad of it when it is built (6)."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d04-p20",
              "contextLabel": "Page 14 · Row 10, Under",
              "text": "LAST WEEK’S ANSWERS"
            },
            {
              "pinId": "d04-p21",
              "contextLabel": "Page 14 · Row 10, What it says",
              "text": "3 across, MARINA. 4 down, MTAMP. We are sorry about 4 down."
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d04-p22",
              "contextLabel": "Page 14 · Row 11, Under",
              "text": "BELOW THE CROSSWORD"
            },
            {
              "pinId": "d04-p23",
              "contextLabel": "Page 14 · Row 11, What it says",
              "text": "A thin black line, nine inches long."
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d04-p24",
              "contextLabel": "Page 14 · Row 12, Under",
              "text": "FOOT OF THE PAGE"
            },
            {
              "pinId": "d04-p25",
              "contextLabel": "Page 14 · Row 12, What it says",
              "text": "Nobody has been left out of this page."
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-05",
      "code": "POST-05",
      "title": "Letters to the Editor",
      "subtitle": "Five that were not printed",
      "categoryLabel": "LETTERS",
      "date": "5 Apr 2030",
      "author": "Several hands",
      "messages": [
        {
          "messageId": "m-01",
          "sentAt": "2 April 2030",
          "from": "Stanley Mobbs, 17 Harbour Steps",
          "to": "The Editor",
          "subject": "Bert Noy",
          "headerPin": {
            "pinId": "d05-p01",
            "contextLabel": "Post · Mr Mobbs, Heading",
            "text": "From Stanley Mobbs, 17 Harbour Steps, 2 April 2030"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p02",
              "contextLabel": "Post · Mr Mobbs, The dominoes",
              "text": "I am glad to see that nobody has died again. I had begun to wonder about Bert Noy. He has not come to dominoes for three Tuesdays, and he has got the double six. He put it in his pocket on the 12th. It was only a joke, but I said something about it."
            },
            {
              "pinId": "d05-p03",
              "contextLabel": "Post · Mr Mobbs, The message",
              "text": "His telephone rings and he does not pick it up. If he is cross with me, he could say so. Would you print that I am not cross with him? He reads the paper. He would see it there."
            }
          ]
        },
        {
          "messageId": "m-02",
          "sentAt": "27 March 2030",
          "from": "Hubert Larter, 9 Tanner’s Row",
          "to": "The Editor",
          "subject": "The donkey",
          "headerPin": {
            "pinId": "d05-p04",
            "contextLabel": "Post · Mr Larter, Heading",
            "text": "From Hubert Larter, 9 Tanner’s Row, 27 March 2030"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p05",
              "contextLabel": "Post · Mr Larter, The callers",
              "text": "I have not got a donkey for sale. I have never had a donkey. I grow leeks. Since the middle of March thirty-one people have come to my door in the evening to ask how old it is, and several of them had brought a carrot."
            },
            {
              "pinId": "d05-p06",
              "contextLabel": "Post · Mr Larter, What he did",
              "text": "I told them the truth, and they looked past me into the hall. One little girl cried. On Saturday I went to Wexcombe and bought one. It was easier."
            }
          ]
        },
        {
          "messageId": "m-03",
          "sentAt": "1 April 2030",
          "from": "Nancy Treloar, Treloar’s Wools, 31 Market Street",
          "to": "The Editor",
          "subject": "My step",
          "headerPin": {
            "pinId": "d05-p07",
            "contextLabel": "Post · Miss Treloar, Heading",
            "text": "From Nancy Treloar, Treloar’s Wools, 31 Market Street, 1 April 2030"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p08",
              "contextLabel": "Post · Miss Treloar, The gentleman",
              "text": "I live over my shop. Yesterday, which was Sunday, there was a gentleman on the step from ten o’clock with a prescription for his heart. He had your page 14 with him. He was very sure of it. I have sold wool at number 31 since 1998."
            },
            {
              "pinId": "d05-p09",
              "contextLabel": "Post · Miss Treloar, What she did",
              "text": "I drove him to Wexcombe, to a chemist with some tablets in it. He bought two balls of double knitting on the way out, out of politeness."
            }
          ]
        },
        {
          "messageId": "m-04",
          "sentAt": "3 April 2030",
          "from": "Worried, no address",
          "to": "Dear Marjorie",
          "subject": "Marmalade",
          "headerPin": {
            "pinId": "d05-p10",
            "contextLabel": "Post · Worried, Heading",
            "text": "From Worried, no address, 3 April 2030"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p11",
              "contextLabel": "Post · Worried, The jar",
              "text": "I wrote to you about something private, and you put a black bar over my name, and I was grateful. On Saturday there was a jar of marmalade on my doorstep. There was no message, only a label with rows of little bumps on it, as if the paper were cold."
            },
            {
              "pinId": "d05-p12",
              "contextLabel": "Post · Worried, The question",
              "text": "It is very good marmalade. But who knows that I need any? My sister thinks that I am imagining it. Her friend wrote to you in March about being engaged, and she has had a jar as well."
            }
          ]
        },
        {
          "messageId": "m-05",
          "sentAt": "4 April 2030",
          "from": "Barnaby Utting, Parish Clerk, Nether Bumstead",
          "to": "The Editor",
          "subject": "We are still here",
          "headerPin": {
            "pinId": "d05-p13",
            "contextLabel": "Post · Mr Utting, Heading",
            "text": "From Barnaby Utting, Parish Clerk, Nether Bumstead, 4 April 2030"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p14",
              "contextLabel": "Post · Mr Utting, The footbridge",
              "text": "Our footbridge was taken away on 12 March to be mended. We sent you a notice. We sent you another. It has not been in, and eleven people have now walked into the river, one of them twice."
            },
            {
              "pinId": "d05-p15",
              "contextLabel": "Post · Mr Utting, The snub",
              "text": "Our whist drive has not been in. Our jumble sale has not been in. The parish council met on Monday and resolved that you are doing it on purpose. We are going to have a newspaper of our own. It will be called “The Truth About Tattlesea”."
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-06",
      "code": "NOTE-06",
      "title": "Five Weeks Without a Death",
      "subtitle": "Two from Leicester",
      "categoryLabel": "LETTERS",
      "date": "5 Apr 2030",
      "author": "Rollo Amory",
      "messages": [
        {
          "messageId": "m-01",
          "sentAt": "15 March 2030",
          "from": "Rollo Amory, Quoinhurst Ltd",
          "to": "Octavia Quantrill",
          "subject": "Many congratulations",
          "headerPin": {
            "pinId": "d06-p01",
            "contextLabel": "Quoinhurst letters · First letter, Heading",
            "text": "From Rollo Amory, Quoinhurst Ltd, 15 March 2030"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Quoinhurst letters · First letter, The figure",
              "text": "Not one death in a fortnight! I do not say that it is our doing. I only say that you had them before we came, and that you have not had any since."
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Quoinhurst letters · First letter, The customers",
              "text": "You are our first newspaper. Evensheet is trusted in 1,400 places, by people who have only four floors to read it in. If they can take in a page before the doors open, so can Tattlesea."
            }
          ]
        },
        {
          "messageId": "m-02",
          "sentAt": "5 April 2030",
          "from": "Rollo Amory, Quoinhurst Ltd",
          "to": "Octavia Quantrill",
          "subject": "Friday",
          "headerPin": {
            "pinId": "d06-p04",
            "contextLabel": "Quoinhurst letters · Second letter, Heading",
            "text": "From Rollo Amory, Quoinhurst Ltd, 5 April 2030"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p05",
              "contextLabel": "Quoinhurst letters · Second letter, The brochure",
              "text": "Five weeks! We should like to put you in our brochure, with a photograph of somebody very old. I leave the choice of person to you."
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Quoinhurst letters · Second letter, The van",
              "text": "I shall be with you on Friday at five. As soon as you have signed, my van will take away your old computer. You will not want it again. I am told that it has a hat on."
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-07",
      "code": "RULE-07",
      "title": "Rules of the Intelligencer",
      "subtitle": "On a card above the kettle",
      "categoryLabel": "HOUSE RULES",
      "date": "6 Jan 1974",
      "author": "Miss Lavinia Quantrill",
      "docControl": {
        "versionPin": {
          "pinId": "d07-p01",
          "contextLabel": "House rules · Version",
          "text": "Seventh card. The sixth was used to light the stove"
        },
        "ownerPin": {
          "pinId": "d07-p02",
          "contextLabel": "House rules · Owner",
          "text": "The editor"
        },
        "reviewCyclePin": {
          "pinId": "d07-p03",
          "contextLabel": "House rules · Review",
          "text": "Whenever somebody breaks one"
        },
        "classificationPin": {
          "pinId": "d07-p04",
          "contextLabel": "House rules · Readers",
          "text": "Everybody who works here, and the cat"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "People",
          "clauses": [
            {
              "pinId": "d07-p05",
              "contextLabel": "House rules · 1.1",
              "text": "Everybody gets into this paper at least twice, once when they arrive and once when they go. Spell it right both times."
            },
            {
              "pinId": "d07-p06",
              "contextLabel": "House rules · 1.2",
              "text": "A death that is paid for by Tuesday noon is in on Thursday. Nobody is to be clever about the wording."
            },
            {
              "pinId": "d07-p07",
              "contextLabel": "House rules · 1.3",
              "text": "What people tell Dear Marjorie is between them and Dear Marjorie. If you find out who wrote, forget it. If you find out who she is, forget that too."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "The truth",
          "clauses": [
            {
              "pinId": "d07-p08",
              "contextLabel": "House rules · 2.1",
              "text": "We do not make things up. The sea serpent was in 1893, and it has been dealt with."
            },
            {
              "pinId": "d07-p09",
              "contextLabel": "House rules · 2.2",
              "text": "If somebody has paid to say a thing, or wants something out of it, the reader is told so."
            },
            {
              "pinId": "d07-p10",
              "contextLabel": "House rules · 2.3",
              "text": "If we get it wrong, we say so in the next paper, on the same page and in the same size."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "The page",
          "clauses": [
            {
              "pinId": "d07-p11",
              "contextLabel": "House rules · 3.1",
              "text": "Nothing is set smaller than seven point. If it does not fit, cut the football."
            },
            {
              "pinId": "d07-p12",
              "contextLabel": "House rules · 3.2",
              "text": "We do not miss a Thursday. If everything else stops, one sheet is set by hand and printed on Agnes, and we give it away."
            }
          ]
        }
      ]
    },
    {
      "kind": "orgchart",
      "id": "doc-08",
      "code": "WHO-08",
      "title": "Who Does What",
      "subtitle": "Please ask the right person",
      "categoryLabel": "STAFF CHART",
      "date": "11 Mar 2030",
      "author": "Octavia Quantrill",
      "entityHeaderPin": {
        "pinId": "d08-p01",
        "contextLabel": "Who does what · Heading",
        "text": "The Tattlesea Intelligencer, 4 Chapel Row. The counter opens at nine. The cat is called Deadline."
      },
      "nodes": [
        {
          "id": "o-1",
          "pinId": "d08-p02",
          "contextLabel": "Who does what · Post Owner and editor",
          "roleTitle": "Owner and editor",
          "holderName": "Octavia Quantrill",
          "department": "Upstairs",
          "meta": "Also tea towels",
          "tier": 0
        },
        {
          "id": "o-2",
          "pinId": "d08-p03",
          "contextLabel": "Who does what · Post Compositor",
          "roleTitle": "Compositor",
          "holderName": "Reuben Catchpole",
          "department": "Page room",
          "meta": "Between pages, at present",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-3",
          "pinId": "d08-p04",
          "contextLabel": "Who does what · Post Gardening",
          "roleTitle": "Gardening",
          "holderName": "Dorcas Whybrow",
          "department": "Ground floor",
          "meta": "Was Deaths, until 11 March",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-4",
          "pinId": "d08-p05",
          "contextLabel": "Who does what · Post Sport and crossword",
          "roleTitle": "Sport and crossword",
          "holderName": "Winston Ablett",
          "department": "Ground floor",
          "meta": "And anything heavy",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-5",
          "pinId": "d08-p06",
          "contextLabel": "Who does what · Post Dear Marjorie",
          "roleTitle": "Dear Marjorie",
          "holderName": "Nobody knows",
          "department": "A locked drawer",
          "meta": "Do not ask",
          "parentId": "o-4",
          "tier": 2
        },
        {
          "id": "o-6",
          "pinId": "d08-p07",
          "contextLabel": "Who does what · Post Your stars",
          "roleTitle": "Your stars",
          "holderName": "Madame Zora",
          "department": "By post",
          "meta": "Chimneys on weekdays",
          "parentId": "o-3",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d08-p08",
          "contextLabel": "Who does what · Footnote 1",
          "text": "If you come in before seven on a Thursday, there will be people outside Dorcas’s window in Chapel Row, some of them with candles. Please do not disturb them. I have not liked to ask."
        },
        {
          "pinId": "d08-p09",
          "contextLabel": "Who does what · Footnote 2",
          "text": "The page room is locked at six. If there is a light on in there at three in the morning, leave it alone."
        },
        {
          "pinId": "d08-p10",
          "contextLabel": "Who does what · Footnote 3",
          "text": "Agnes is not to be leaned on."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-09",
      "code": "TERMS-09",
      "title": "Draft Agreement",
      "subtitle": "Three years of Evensheet",
      "categoryLabel": "DRAFT AGREEMENT",
      "date": "1 Apr 2030",
      "author": "Quoinhurst Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d09-p01",
          "contextLabel": "Draft · Version",
          "text": "Draft 3, 1 April 2030"
        },
        "ownerPin": {
          "pinId": "d09-p02",
          "contextLabel": "Draft · Owner",
          "text": "Quoinhurst Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d09-p03",
          "contextLabel": "Draft · Review",
          "text": "Every January"
        },
        "classificationPin": {
          "pinId": "d09-p04",
          "contextLabel": "Draft · Readers",
          "text": "Both sides, and their solicitors"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "The pages",
          "clauses": [
            {
              "pinId": "d09-p05",
              "contextLabel": "Draft · 1.1",
              "text": "Evensheet works in the same way for every customer. Good Manners, No Holes and Room for Everybody are part of it, and they stay on."
            },
            {
              "pinId": "d09-p06",
              "contextLabel": "Draft · 1.2",
              "text": "The word list is the same for every customer. Quoinhurst looks at it once a year, in January."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "The partner page",
          "clauses": [
            {
              "pinId": "d09-p07",
              "contextLabel": "Draft · 2.1",
              "text": "The Intelligencer keeps some space for partners of Quoinhurst for as long as this agreement lasts. The space is small and in good taste."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Changes",
          "clauses": [
            {
              "pinId": "d09-p08",
              "contextLabel": "Draft · 3.1",
              "text": "If the Intelligencer asks for a change, Quoinhurst answers within ten working days. The answer may be no."
            }
          ]
        },
        {
          "number": "4.",
          "heading": "The old equipment",
          "clauses": [
            {
              "pinId": "d09-p09",
              "contextLabel": "Draft · 4.1",
              "text": "When this is signed, the old page computer belongs to Quoinhurst and is taken away the same day."
            },
            {
              "pinId": "d09-p10",
              "contextLabel": "Draft · 4.2",
              "text": "£1,850 has been taken off the first year for goods already received from the page room."
            }
          ]
        },
        {
          "number": "5.",
          "heading": "Money and leaving",
          "clauses": [
            {
              "pinId": "d09-p11",
              "contextLabel": "Draft · 5.1",
              "text": "£26,400 over three years, paid by the quarter. Either side may leave on six months’ notice."
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-10",
      "code": "AGONY-10",
      "title": "Dear Marjorie",
      "subtitle": "Page 9, Thursday 28 March 2030",
      "categoryLabel": "NEWSPAPER PAGE",
      "date": "28 Mar 2030",
      "author": "Dear Marjorie",
      "headerNotePin": {
        "pinId": "d10-p01",
        "contextLabel": "Dear Marjorie · Heading",
        "text": "Write to Marjorie in confidence, at the Intelligencer. Sign your own name, so that she knows that you mean it. Nobody else will ever see it."
      },
      "columns": [
        "The letter",
        "Signed",
        "Marjorie says"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d10-p02",
              "contextLabel": "Dear Marjorie · Row 01, The letter",
              "text": "My husband has started to whistle in the night. It is always the same tune, and he did not learn it from me."
            },
            {
              "pinId": "d10-p03",
              "contextLabel": "Dear Marjorie · Row 01, Signed",
              "text": "██████████, ██████"
            },
            {
              "pinId": "d10-p04",
              "contextLabel": "Dear Marjorie · Row 01, Marjorie says",
              "text": "Learn the words. Then join in."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d10-p05",
              "contextLabel": "Dear Marjorie · Row 02, The letter",
              "text": "I have been engaged for nineteen years. Is it too soon to mention it?"
            },
            {
              "pinId": "d10-p06",
              "contextLabel": "Dear Marjorie · Row 02, Signed",
              "text": "██████████, ██████"
            },
            {
              "pinId": "d10-p07",
              "contextLabel": "Dear Marjorie · Row 02, Marjorie says",
              "text": "Ask him on a staircase, and stand below him."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d10-p08",
              "contextLabel": "Dear Marjorie · Row 03, The letter",
              "text": "I have told my family for ten years that I can play the piano. My mother is ninety in May, and she has asked for something."
            },
            {
              "pinId": "d10-p09",
              "contextLabel": "Dear Marjorie · Row 03, Signed",
              "text": "██████████, ██████"
            },
            {
              "pinId": "d10-p10",
              "contextLabel": "Dear Marjorie · Row 03, Marjorie says",
              "text": "You have six weeks and two hands. Learn one tune, and then be too upset to play another."
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-11",
      "code": "BOOK-11",
      "title": "Mr Gathergood’s Book",
      "subtitle": "February to April 2030",
      "categoryLabel": "UNDERTAKER’S BOOK",
      "date": "8 Apr 2030",
      "author": "Eustace Gathergood",
      "headerNotePin": {
        "pinId": "d11-p01",
        "contextLabel": "Undertaker’s book · Heading",
        "text": "Eustace Gathergood, Funeral Director, Harbour Steps. A few lines from each month. “Came” is how many people were there, not counting me."
      },
      "columns": [
        "Day",
        "Name",
        "Came",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d11-p02",
              "contextLabel": "Undertaker’s book · Row 01, Day",
              "text": "Tue 19 February"
            },
            {
              "pinId": "d11-p03",
              "contextLabel": "Undertaker’s book · Row 01, Name",
              "text": "Commander Fitch, 90"
            },
            {
              "pinId": "d11-p04",
              "contextLabel": "Undertaker’s book · Row 01, Came",
              "text": "112"
            },
            {
              "pinId": "d11-p05",
              "contextLabel": "Undertaker’s book · Row 01, Remarks",
              "text": "Standing at the back. Two flags"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d11-p06",
              "contextLabel": "Undertaker’s book · Row 02, Day",
              "text": "Wed 27 February"
            },
            {
              "pinId": "d11-p07",
              "contextLabel": "Undertaker’s book · Row 02, Name",
              "text": "Mrs Pearl Lacey, 84"
            },
            {
              "pinId": "d11-p08",
              "contextLabel": "Undertaker’s book · Row 02, Came",
              "text": "63"
            },
            {
              "pinId": "d11-p09",
              "contextLabel": "Undertaker’s book · Row 02, Remarks",
              "text": "Rain. They came anyway"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d11-p10",
              "contextLabel": "Undertaker’s book · Row 03, Day",
              "text": "Tue 12 March"
            },
            {
              "pinId": "d11-p11",
              "contextLabel": "Undertaker’s book · Row 03, Name",
              "text": "Miss Olive Tarrant, 88"
            },
            {
              "pinId": "d11-p12",
              "contextLabel": "Undertaker’s book · Row 03, Came",
              "text": "5"
            },
            {
              "pinId": "d11-p13",
              "contextLabel": "Undertaker’s book · Row 03, Remarks",
              "text": "She taught half the town to swim"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d11-p14",
              "contextLabel": "Undertaker’s book · Row 04, Day",
              "text": "Tue 19 March"
            },
            {
              "pinId": "d11-p15",
              "contextLabel": "Undertaker’s book · Row 04, Name",
              "text": "Mrs Joan Hallam, 77"
            },
            {
              "pinId": "d11-p16",
              "contextLabel": "Undertaker’s book · Row 04, Came",
              "text": "4"
            },
            {
              "pinId": "d11-p17",
              "contextLabel": "Undertaker’s book · Row 04, Remarks",
              "text": "Ordered forty hymn sheets. Kept thirty-six"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d11-p18",
              "contextLabel": "Undertaker’s book · Row 05, Day",
              "text": "Tue 26 March"
            },
            {
              "pinId": "d11-p19",
              "contextLabel": "Undertaker’s book · Row 05, Name",
              "text": "Albert Noy, 79, of Nether Bumstead"
            },
            {
              "pinId": "d11-p20",
              "contextLabel": "Undertaker’s book · Row 05, Came",
              "text": "2"
            },
            {
              "pinId": "d11-p21",
              "contextLabel": "Undertaker’s book · Row 05, Remarks",
              "text": "The vicar and a dog. Nobody knew whose friend to ring"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d11-p22",
              "contextLabel": "Undertaker’s book · Row 06, Day",
              "text": "Tue 2 April"
            },
            {
              "pinId": "d11-p23",
              "contextLabel": "Undertaker’s book · Row 06, Name",
              "text": "Arthur Spurling, 91"
            },
            {
              "pinId": "d11-p24",
              "contextLabel": "Undertaker’s book · Row 06, Came",
              "text": "6"
            },
            {
              "pinId": "d11-p25",
              "contextLabel": "Undertaker’s book · Row 06, Remarks",
              "text": "Four of them were lost, and stayed"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d11-p26",
              "contextLabel": "Undertaker’s book · Row 07, Day",
              "text": "Wed 10 April"
            },
            {
              "pinId": "d11-p27",
              "contextLabel": "Undertaker’s book · Row 07, Name",
              "text": "Mrs Edna Collis, 86"
            },
            {
              "pinId": "d11-p28",
              "contextLabel": "Undertaker’s book · Row 07, Came",
              "text": ""
            },
            {
              "pinId": "d11-p29",
              "contextLabel": "Undertaker’s book · Row 07, Remarks",
              "text": "The choir has been asked by telephone"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d11-p30",
              "contextLabel": "Undertaker’s book · Row 08, Day",
              "text": "Tue 23 April"
            },
            {
              "pinId": "d11-p31",
              "contextLabel": "Undertaker’s book · Row 08, Name",
              "text": "Miss Ivy Plowright, 81"
            },
            {
              "pinId": "d11-p32",
              "contextLabel": "Undertaker’s book · Row 08, Came",
              "text": ""
            },
            {
              "pinId": "d11-p33",
              "contextLabel": "Undertaker’s book · Row 08, Remarks",
              "text": "Lollipop lady, Marine Parade, 52 years. She never retired. Two hundred hymn sheets? Or twenty?"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-12",
      "code": "TILL-12",
      "title": "What the Till Took",
      "subtitle": "Notices, by the Thursday that they were paid for",
      "categoryLabel": "TILL ROLL",
      "date": "5 Apr 2030",
      "author": "The till",
      "headerNotePin": {
        "pinId": "d12-p01",
        "contextLabel": "Till · Heading",
        "text": "Death notices are £38 each. Notices under Livestock are £9, and under Chemists £14. The till does not know what is printed. It knows who paid."
      },
      "columns": [
        "Thursday",
        "Deaths",
        "Livestock",
        "Chemists",
        "Everything else"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d12-p02",
              "contextLabel": "Till · Row 01, Thursday",
              "text": "14 February"
            },
            {
              "pinId": "d12-p03",
              "contextLabel": "Till · Row 01, Deaths",
              "text": "8"
            },
            {
              "pinId": "d12-p04",
              "contextLabel": "Till · Row 01, Livestock",
              "text": "2"
            },
            {
              "pinId": "d12-p05",
              "contextLabel": "Till · Row 01, Chemists",
              "text": "1"
            },
            {
              "pinId": "d12-p06",
              "contextLabel": "Till · Row 01, Everything else",
              "text": "£611"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d12-p07",
              "contextLabel": "Till · Row 02, Thursday",
              "text": "21 February"
            },
            {
              "pinId": "d12-p08",
              "contextLabel": "Till · Row 02, Deaths",
              "text": "9"
            },
            {
              "pinId": "d12-p09",
              "contextLabel": "Till · Row 02, Livestock",
              "text": "0"
            },
            {
              "pinId": "d12-p10",
              "contextLabel": "Till · Row 02, Chemists",
              "text": "1"
            },
            {
              "pinId": "d12-p11",
              "contextLabel": "Till · Row 02, Everything else",
              "text": "£587"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d12-p12",
              "contextLabel": "Till · Row 03, Thursday",
              "text": "28 February"
            },
            {
              "pinId": "d12-p13",
              "contextLabel": "Till · Row 03, Deaths",
              "text": "7"
            },
            {
              "pinId": "d12-p14",
              "contextLabel": "Till · Row 03, Livestock",
              "text": "1"
            },
            {
              "pinId": "d12-p15",
              "contextLabel": "Till · Row 03, Chemists",
              "text": "1"
            },
            {
              "pinId": "d12-p16",
              "contextLabel": "Till · Row 03, Everything else",
              "text": "£602"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d12-p17",
              "contextLabel": "Till · Row 04, Thursday",
              "text": "7 March"
            },
            {
              "pinId": "d12-p18",
              "contextLabel": "Till · Row 04, Deaths",
              "text": "8"
            },
            {
              "pinId": "d12-p19",
              "contextLabel": "Till · Row 04, Livestock",
              "text": "0"
            },
            {
              "pinId": "d12-p20",
              "contextLabel": "Till · Row 04, Chemists",
              "text": "0"
            },
            {
              "pinId": "d12-p21",
              "contextLabel": "Till · Row 04, Everything else",
              "text": "£640"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d12-p22",
              "contextLabel": "Till · Row 05, Thursday",
              "text": "14 March"
            },
            {
              "pinId": "d12-p23",
              "contextLabel": "Till · Row 05, Deaths",
              "text": "9"
            },
            {
              "pinId": "d12-p24",
              "contextLabel": "Till · Row 05, Livestock",
              "text": "0"
            },
            {
              "pinId": "d12-p25",
              "contextLabel": "Till · Row 05, Chemists",
              "text": "0"
            },
            {
              "pinId": "d12-p26",
              "contextLabel": "Till · Row 05, Everything else",
              "text": "£655"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d12-p27",
              "contextLabel": "Till · Row 06, Thursday",
              "text": "21 March"
            },
            {
              "pinId": "d12-p28",
              "contextLabel": "Till · Row 06, Deaths",
              "text": "7"
            },
            {
              "pinId": "d12-p29",
              "contextLabel": "Till · Row 06, Livestock",
              "text": "0"
            },
            {
              "pinId": "d12-p30",
              "contextLabel": "Till · Row 06, Chemists",
              "text": "0"
            },
            {
              "pinId": "d12-p31",
              "contextLabel": "Till · Row 06, Everything else",
              "text": "£598"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d12-p32",
              "contextLabel": "Till · Row 07, Thursday",
              "text": "28 March"
            },
            {
              "pinId": "d12-p33",
              "contextLabel": "Till · Row 07, Deaths",
              "text": "8"
            },
            {
              "pinId": "d12-p34",
              "contextLabel": "Till · Row 07, Livestock",
              "text": "0"
            },
            {
              "pinId": "d12-p35",
              "contextLabel": "Till · Row 07, Chemists",
              "text": "0"
            },
            {
              "pinId": "d12-p36",
              "contextLabel": "Till · Row 07, Everything else",
              "text": "£671"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d12-p37",
              "contextLabel": "Till · Row 08, Thursday",
              "text": "4 April"
            },
            {
              "pinId": "d12-p38",
              "contextLabel": "Till · Row 08, Deaths",
              "text": "9"
            },
            {
              "pinId": "d12-p39",
              "contextLabel": "Till · Row 08, Livestock",
              "text": "0"
            },
            {
              "pinId": "d12-p40",
              "contextLabel": "Till · Row 08, Chemists",
              "text": "0"
            },
            {
              "pinId": "d12-p41",
              "contextLabel": "Till · Row 08, Everything else",
              "text": "£702"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-13",
      "code": "TRAY-13",
      "title": "Later",
      "subtitle": "What has been put in it since 5 March",
      "categoryLabel": "SYSTEM LOG",
      "date": "10 Apr 2030",
      "author": "Printed by Meera Tolliver",
      "systemName": "EVENSHEET · LATER",
      "queryWindowPin": {
        "pinId": "d13-p01",
        "contextLabel": "Later · Range",
        "text": "Asked for by the analyst: everything put in Later since 5 March. There are 94 notices, 39 of them deaths. These are some of each."
      },
      "sourceHeading": "Came in by",
      "entries": [
        {
          "pinId": "d13-p02",
          "contextLabel": "Later · Line 01",
          "timestamp": "Tue 5 Mar 2030 10:14:09",
          "actor": "Death notice",
          "sourceIp": "Counter",
          "action": "Put in Later",
          "target": "TARRANT, Olive",
          "outcome": "NOT OPENED",
          "detail": "Found: “died”"
        },
        {
          "pinId": "d13-p03",
          "contextLabel": "Later · Line 02",
          "timestamp": "Tue 5 Mar 2030 11:02:44",
          "actor": "Butcher",
          "sourceIp": "Online form",
          "action": "Put in Later",
          "target": "Two chicken breasts, £5",
          "outcome": "NOT OPENED",
          "detail": "Found: “breast”"
        },
        {
          "pinId": "d13-p04",
          "contextLabel": "Later · Line 03",
          "timestamp": "Mon 11 Mar 2030 15:40:12",
          "actor": "Parish notice",
          "sourceIp": "Online form",
          "action": "Put in Later",
          "target": "Whist drive, Nether Bumstead",
          "outcome": "NOT OPENED",
          "detail": "Found: “bum”"
        },
        {
          "pinId": "d13-p05",
          "contextLabel": "Later · Line 04",
          "timestamp": "Tue 12 Mar 2030 09:05:30",
          "actor": "Parish notice",
          "sourceIp": "Online form",
          "action": "Put in Later",
          "target": "Footbridge closed, Nether Bumstead",
          "outcome": "NOT OPENED",
          "detail": "Found: “bum”"
        },
        {
          "pinId": "d13-p06",
          "contextLabel": "Later · Line 05",
          "timestamp": "Tue 12 Mar 2030 09:31:18",
          "actor": "Death notice",
          "sourceIp": "Online form",
          "action": "Put in Later",
          "target": "HALLAM, Joan",
          "outcome": "NOT OPENED",
          "detail": "Found: “passed away”"
        },
        {
          "pinId": "d13-p07",
          "contextLabel": "Later · Line 06",
          "timestamp": "Mon 18 Mar 2030 10:20:51",
          "actor": "Death notice",
          "sourceIp": "Counter",
          "action": "Put in Later",
          "target": "NOY, Albert, of Nether Bumstead",
          "outcome": "NOT OPENED",
          "detail": "Found: “died”, “funeral”, “bum”"
        },
        {
          "pinId": "d13-p08",
          "contextLabel": "Later · Line 07",
          "timestamp": "Tue 19 Mar 2030 08:47:03",
          "actor": "Garden centre",
          "sourceIp": "Online form",
          "action": "Put in Later",
          "target": "Weedkiller, half price",
          "outcome": "NOT OPENED",
          "detail": "Found: “kill”"
        },
        {
          "pinId": "d13-p09",
          "contextLabel": "Later · Line 08",
          "timestamp": "Mon 25 Mar 2030 16:12:37",
          "actor": "St Olave’s",
          "sourceIp": "Counter",
          "action": "Put in Later",
          "target": "The St Matthew Passion, Good Friday",
          "outcome": "NOT OPENED",
          "detail": "Found: “passion”"
        },
        {
          "pinId": "d13-p10",
          "contextLabel": "Later · Line 09",
          "timestamp": "Tue 26 Mar 2030 09:58:20",
          "actor": "Death notice",
          "sourceIp": "Online form",
          "action": "Put in Later",
          "target": "SPURLING, Arthur",
          "outcome": "NOT OPENED",
          "detail": "Found: “funeral”"
        },
        {
          "pinId": "d13-p11",
          "contextLabel": "Later · Line 10",
          "timestamp": "Mon 1 Apr 2030 13:25:46",
          "actor": "Bird club",
          "sourceIp": "Online form",
          "action": "Put in Later",
          "target": "A walk to see the blue tits",
          "outcome": "NOT OPENED",
          "detail": "Found: “tit”"
        },
        {
          "pinId": "d13-p12",
          "contextLabel": "Later · Line 11",
          "timestamp": "Tue 2 Apr 2030 08:58:02",
          "actor": "Death notice",
          "sourceIp": "Counter",
          "action": "Put in Later",
          "target": "GOSS, Winifred",
          "outcome": "NOT OPENED",
          "detail": "Found: “the late”"
        },
        {
          "pinId": "d13-p13",
          "contextLabel": "Later · Line 12",
          "timestamp": "Tue 9 Apr 2030 09:20:15",
          "actor": "Death notice",
          "sourceIp": "Online form",
          "action": "Put in Later",
          "target": "PLOWRIGHT, Ivy, funeral 23 April",
          "outcome": "NOT OPENED",
          "detail": "Found: “died”, “funeral”"
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-14",
      "code": "PAGE-LOG-14",
      "title": "How Page 14 Was Made",
      "subtitle": "Nine seconds on Wednesday 3 April",
      "categoryLabel": "SYSTEM LOG",
      "date": "3 Apr 2030",
      "author": "Evensheet",
      "systemName": "EVENSHEET · PAGE MAKER",
      "queryWindowPin": {
        "pinId": "d14-p01",
        "contextLabel": "Page log · Range",
        "text": "Asked for by the analyst: page 14 for Thursday 4 April, from the first notice to the last. Ordinary type is 9 point."
      },
      "sourceHeading": "Came from",
      "entries": [
        {
          "pinId": "d14-p02",
          "contextLabel": "Page log · Line 01",
          "timestamp": "Wed 3 Apr 2030 14:02:10",
          "actor": "Deaths",
          "sourceIp": "In-tray",
          "action": "Counted",
          "target": "0 notices",
          "outcome": "COLUMN SHORT",
          "detail": "11 cm to fill"
        },
        {
          "pinId": "d14-p03",
          "contextLabel": "Page log · Line 02",
          "timestamp": "Wed 3 Apr 2030 14:02:11",
          "actor": "Livestock",
          "sourceIp": "No Holes",
          "action": "Wrote",
          "target": "Donkey, £40",
          "outcome": "FILLED",
          "detail": "5 cm. Used 3 times before"
        },
        {
          "pinId": "d14-p04",
          "contextLabel": "Page log · Line 03",
          "timestamp": "Wed 3 Apr 2030 14:02:12",
          "actor": "Chemists",
          "sourceIp": "No Holes",
          "action": "Wrote",
          "target": "Open Sundays",
          "outcome": "FILLED",
          "detail": "6 cm. Used once before"
        },
        {
          "pinId": "d14-p05",
          "contextLabel": "Page log · Line 04",
          "timestamp": "Wed 3 Apr 2030 14:02:13",
          "actor": "Jam competition",
          "sourceIp": "Online form",
          "action": "Placed",
          "target": "61 words",
          "outcome": "FITTED",
          "detail": "9 point, printed at 4.5"
        },
        {
          "pinId": "d14-p06",
          "contextLabel": "Page log · Line 05",
          "timestamp": "Wed 3 Apr 2030 14:02:14",
          "actor": "Lost glove",
          "sourceIp": "Counter",
          "action": "Placed",
          "target": "12 words",
          "outcome": "FITTED",
          "detail": "9 point, printed at 7"
        },
        {
          "pinId": "d14-p07",
          "contextLabel": "Page log · Line 06",
          "timestamp": "Wed 3 Apr 2030 14:02:15",
          "actor": "Lifeboat supper",
          "sourceIp": "Counter",
          "action": "Placed",
          "target": "48 words",
          "outcome": "FITTED",
          "detail": "9 point, printed at 5"
        },
        {
          "pinId": "d14-p08",
          "contextLabel": "Page log · Line 07",
          "timestamp": "Wed 3 Apr 2030 14:02:16",
          "actor": "Planning notice",
          "sourceIp": "Online form",
          "action": "Placed",
          "target": "214 words",
          "outcome": "FITTED",
          "detail": "9 point, printed at 1"
        },
        {
          "pinId": "d14-p09",
          "contextLabel": "Page log · Line 08",
          "timestamp": "Wed 3 Apr 2030 14:02:17",
          "actor": "Crossword",
          "sourceIp": "Partner page",
          "action": "Changed",
          "target": "3 across",
          "outcome": "DONE",
          "detail": "One clue, one answer"
        },
        {
          "pinId": "d14-p10",
          "contextLabel": "Page log · Line 09",
          "timestamp": "Wed 3 Apr 2030 14:02:18",
          "actor": "Page 14",
          "sourceIp": "Page maker",
          "action": "Sent",
          "target": "To the printer",
          "outcome": "DONE",
          "detail": "No holes"
        },
        {
          "pinId": "d14-p11",
          "contextLabel": "Page log · Line 10",
          "timestamp": "Wed 3 Apr 2030 14:02:19",
          "actor": "Page 14",
          "sourceIp": "Page maker",
          "action": "Sent",
          "target": "To Larkvoice",
          "outcome": "DONE",
          "detail": "As it is"
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-15",
      "code": "SET-15",
      "title": "How Evensheet Is Set",
      "subtitle": "Three things that it does by itself",
      "categoryLabel": "SETTINGS",
      "date": "5 Mar 2030",
      "author": "Meera Tolliver",
      "docControl": {
        "versionPin": {
          "pinId": "d15-p01",
          "contextLabel": "Settings · Version",
          "text": "As it was on the first day. Nothing has been changed since"
        },
        "ownerPin": {
          "pinId": "d15-p02",
          "contextLabel": "Settings · Owner",
          "text": "Quoinhurst Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d15-p03",
          "contextLabel": "Settings · Review",
          "text": "Every January"
        },
        "classificationPin": {
          "pinId": "d15-p04",
          "contextLabel": "Settings · Readers",
          "text": "Fitters"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Good Manners",
          "clauses": [
            {
              "pinId": "d15-p05",
              "contextLabel": "Settings · 1.1",
              "text": "On. Evensheet looks for anything on the word list, even inside another word. A notice that has one goes into a tray called Later and stays there. The list is in six groups: rudeness, drink, illness, death, politics and wasps."
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "Settings · 1.2",
              "text": "Tell somebody when a notice goes into Later: Off."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "No Holes",
          "clauses": [
            {
              "pinId": "d15-p07",
              "contextLabel": "Settings · 2.1",
              "text": "On. If a column is short, Evensheet writes something to fill it. It writes what people in a place of that size usually put in."
            },
            {
              "pinId": "d15-p08",
              "contextLabel": "Settings · 2.2",
              "text": "Mark what Evensheet wrote: Off."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Room for Everybody",
          "clauses": [
            {
              "pinId": "d15-p09",
              "contextLabel": "Settings · 3.1",
              "text": "On. If something does not fit, it is made smaller until it does. Smallest size: none given."
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-16",
      "code": "VOICE-16",
      "title": "The Talking Edition",
      "subtitle": "What the voice was given to read",
      "categoryLabel": "SCRIPT",
      "date": "4 Apr 2030",
      "author": "Larkvoice Ltd",
      "meetingLocation": "Read by a machine",
      "attendeesPin": {
        "pinId": "d16-p01",
        "contextLabel": "Talking edition · Heading",
        "text": "For 61 listeners in Tattlesea who cannot see to read. Larkvoice is sent each page, and the voice reads what is in it, from the top to the bottom. Nobody at Larkvoice listens to it as well."
      },
      "agendaItems": [
        {
          "heading": "Thursday 28 March, page 9",
          "entries": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Talking edition · Page 9, first letter",
              "text": "“It is always the same tune, and he did not learn it from me. Signed. Black rectangle. Mrs Enid Garrity, Dock Road. Black rectangle. Marjorie says. Learn the words.”"
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Talking edition · Page 9, second letter",
              "text": "“Is it too soon to mention it? Signed. Black rectangle. Miss Clemency Dunt, the Lighthouse. Black rectangle.”"
            },
            {
              "pinId": "d16-p04",
              "contextLabel": "Talking edition · Page 9, third letter",
              "text": "“She has asked for something. Signed. Black rectangle. Julian Orme, Fish Street. Black rectangle.”"
            }
          ]
        },
        {
          "heading": "Thursday 4 April, page 14",
          "entries": [
            {
              "pinId": "d16-p05",
              "contextLabel": "Talking edition · Page 14, deaths",
              "text": "“Deaths. None. Removals.”"
            },
            {
              "pinId": "d16-p06",
              "contextLabel": "Talking edition · Page 14, below the crossword",
              "text": "“Line. Town and Country Planning. Notice is given that Halverdale Marinas Limited has applied to build two hundred and twelve berths, on the bowling green and the bathing steps.” It goes on for a minute and a half."
            },
            {
              "pinId": "d16-p07",
              "contextLabel": "Talking edition · Page 14, the end",
              "text": "“Nobody has been left out of this page. End of page.”"
            }
          ]
        }
      ],
      "actionItems": []
    },
    {
      "kind": "certificate",
      "id": "doc-17",
      "code": "TEST-17",
      "title": "Tests at Chapel Row",
      "subtitle": "Four tests, four passes",
      "categoryLabel": "TEST CERTIFICATE",
      "date": "28 Mar 2030",
      "author": "Rollo Amory",
      "issuerName": "Quoinhurst Ltd",
      "standardTitle": "Tests at a customer’s premises",
      "certificateNumberPin": {
        "pinId": "d17-p01",
        "contextLabel": "Tests · Number",
        "text": "Test sheet 31, Thursday 28 March 2030"
      },
      "registeredEntityPin": {
        "pinId": "d17-p02",
        "contextLabel": "Tests · Customer",
        "text": "The Tattlesea Intelligencer, 4 Chapel Row"
      },
      "scopeStatementPin": {
        "pinId": "d17-p03",
        "contextLabel": "Tests · Setting a sheet by hand",
        "text": "PASS, in eleven minutes. Mr Catchpole chose the words and set them: “LOST. Small tabby cat, black paws, from Dock Road, on Sunday. Fond of ham. Will not scratch if you sing to him. Bring him back for two pounds and a thank-you.”"
      },
      "coveredLocationsPin": {
        "pinId": "d17-p04",
        "contextLabel": "Tests · Covering a name",
        "text": "PASS. A bar was put over a name and the page was printed. We held the paper up to the window and saw nothing. If you change your mind, take the bar off, and the name is still there."
      },
      "validityDatesPin": {
        "pinId": "d17-p05",
        "contextLabel": "Tests · Putting a page back",
        "text": "PASS. On 19 March page 6 was lost to a cup of coffee. The midnight copy was put back in four minutes, and the bowls results were right."
      },
      "accreditationNotePin": {
        "pinId": "d17-p06",
        "contextLabel": "Tests · Stopping the page",
        "text": "PASS. Miss Quantrill pressed Hold with the page half sent. It stopped at once, and the printer rang to ask whether somebody had died."
      },
      "signatory": "Rollo Amory"
    },
    {
      "kind": "register",
      "id": "doc-18",
      "code": "SHOP-18",
      "title": "Worn with Character",
      "subtitle": "Quoinhurst’s gift shop, 21 February to 5 April",
      "categoryLabel": "SALES LIST",
      "date": "5 Apr 2030",
      "author": "Quoinhurst Ltd",
      "headerNotePin": {
        "pinId": "d18-p01",
        "contextLabel": "Gift shop · Heading",
        "text": "Real metal letters from a real newspaper, on a chain. Fourteen cases, collected from the page room at Chapel Row on 21 February and allowed for at £1,850."
      },
      "columns": [
        "Letter",
        "Sold",
        "Mostly bought by"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Gift shop · Row 01, Letter",
              "text": "e"
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Gift shop · Row 01, Sold",
              "text": "489"
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Gift shop · Row 01, Mostly bought by",
              "text": "Everybody. We have run out"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d18-p05",
              "contextLabel": "Gift shop · Row 02, Letter",
              "text": "x"
            },
            {
              "pinId": "d18-p06",
              "contextLabel": "Gift shop · Row 02, Sold",
              "text": "212"
            },
            {
              "pinId": "d18-p07",
              "contextLabel": "Gift shop · Row 02, Mostly bought by",
              "text": "People in love"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d18-p08",
              "contextLabel": "Gift shop · Row 03, Letter",
              "text": "&"
            },
            {
              "pinId": "d18-p09",
              "contextLabel": "Gift shop · Row 03, Sold",
              "text": "96"
            },
            {
              "pinId": "d18-p10",
              "contextLabel": "Gift shop · Row 03, Mostly bought by",
              "text": "Couples. One has been sent back"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d18-p11",
              "contextLabel": "Gift shop · Row 04, Letter",
              "text": "O"
            },
            {
              "pinId": "d18-p12",
              "contextLabel": "Gift shop · Row 04, Sold",
              "text": "61"
            },
            {
              "pinId": "d18-p13",
              "contextLabel": "Gift shop · Row 04, Mostly bought by",
              "text": "The owner of the newspaper has one"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d18-p14",
              "contextLabel": "Gift shop · Row 05, Letter",
              "text": "Q"
            },
            {
              "pinId": "d18-p15",
              "contextLabel": "Gift shop · Row 05, Sold",
              "text": "9"
            },
            {
              "pinId": "d18-p16",
              "contextLabel": "Gift shop · Row 05, Mostly bought by",
              "text": "Quizmasters"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d18-p17",
              "contextLabel": "Gift shop · Row 06, Letter",
              "text": ";"
            },
            {
              "pinId": "d18-p18",
              "contextLabel": "Gift shop · Row 06, Sold",
              "text": "2"
            },
            {
              "pinId": "d18-p19",
              "contextLabel": "Gift shop · Row 06, Mostly bought by",
              "text": "The same man, twice"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d18-p20",
              "contextLabel": "Gift shop · Row 07, Letter",
              "text": "All the rest"
            },
            {
              "pinId": "d18-p21",
              "contextLabel": "Gift shop · Row 07, Sold",
              "text": "6,120"
            },
            {
              "pinId": "d18-p22",
              "contextLabel": "Gift shop · Row 07, Mostly bought by",
              "text": "A hotel. They are in a lampshade"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-19",
      "code": "CLUE-19",
      "title": "Changes to the Crossword",
      "subtitle": "What was sent in, and what was printed",
      "categoryLabel": "CHANGE LIST",
      "date": "5 Apr 2030",
      "author": "Printed by Evensheet",
      "headerNotePin": {
        "pinId": "d19-p01",
        "contextLabel": "Crossword changes · Heading",
        "text": "The partner page, 5 March to 5 April. Changes made to 3 across after the crossword was sent in. The rest of the crossword was not changed to match."
      },
      "columns": [
        "Thursday",
        "Mr Ablett wrote",
        "Evensheet printed",
        "Suggested by"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Crossword changes · Row 01, Thursday",
              "text": "14 March"
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Crossword changes · Row 01, Mr Ablett wrote",
              "text": "It has a crown, and no country (6)"
            },
            {
              "pinId": "d19-p04",
              "contextLabel": "Crossword changes · Row 01, Evensheet printed",
              "text": "A fine thing for any town (6)"
            },
            {
              "pinId": "d19-p05",
              "contextLabel": "Crossword changes · Row 01, Suggested by",
              "text": "Halverdale Marinas"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d19-p06",
              "contextLabel": "Crossword changes · Row 02, Thursday",
              "text": "21 March"
            },
            {
              "pinId": "d19-p07",
              "contextLabel": "Crossword changes · Row 02, Mr Ablett wrote",
              "text": "Of no importance, with custard (6)"
            },
            {
              "pinId": "d19-p08",
              "contextLabel": "Crossword changes · Row 02, Evensheet printed",
              "text": "What a harbour wants to be when it grows up (6)"
            },
            {
              "pinId": "d19-p09",
              "contextLabel": "Crossword changes · Row 02, Suggested by",
              "text": "Halverdale Marinas"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d19-p10",
              "contextLabel": "Crossword changes · Row 03, Thursday",
              "text": "28 March"
            },
            {
              "pinId": "d19-p11",
              "contextLabel": "Crossword changes · Row 03, Mr Ablett wrote",
              "text": "Swims home to be eaten (6)"
            },
            {
              "pinId": "d19-p12",
              "contextLabel": "Crossword changes · Row 03, Evensheet printed",
              "text": "Jobs, boats and sunshine (6)"
            },
            {
              "pinId": "d19-p13",
              "contextLabel": "Crossword changes · Row 03, Suggested by",
              "text": "Halverdale Marinas"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d19-p14",
              "contextLabel": "Crossword changes · Row 04, Thursday",
              "text": "4 April"
            },
            {
              "pinId": "d19-p15",
              "contextLabel": "Crossword changes · Row 04, Mr Ablett wrote",
              "text": "First boat that most of us are put in (6)"
            },
            {
              "pinId": "d19-p16",
              "contextLabel": "Crossword changes · Row 04, Evensheet printed",
              "text": "You will be glad of it when it is built (6)"
            },
            {
              "pinId": "d19-p17",
              "contextLabel": "Crossword changes · Row 04, Suggested by",
              "text": "Halverdale Marinas"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-20",
      "code": "FILE-20",
      "title": "Who Owns Quoinhurst",
      "subtitle": "From the public register of companies",
      "categoryLabel": "COMPANY FILE",
      "date": "8 Apr 2030",
      "author": "Public register",
      "headerNotePin": {
        "pinId": "d20-p01",
        "contextLabel": "Company file · Heading",
        "text": "Quoinhurst Ltd, Leicester. Screens and notices. 100 shares."
      },
      "columns": [
        "Who",
        "Shares",
        "Since",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d20-p02",
              "contextLabel": "Company file · Row 01, Who",
              "text": "Halverdale Marinas Ltd"
            },
            {
              "pinId": "d20-p03",
              "contextLabel": "Company file · Row 01, Shares",
              "text": "71"
            },
            {
              "pinId": "d20-p04",
              "contextLabel": "Company file · Row 01, Since",
              "text": "November 2029"
            },
            {
              "pinId": "d20-p05",
              "contextLabel": "Company file · Row 01, Remarks",
              "text": "May appoint most of the directors"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d20-p06",
              "contextLabel": "Company file · Row 02, Who",
              "text": "Rollo Amory"
            },
            {
              "pinId": "d20-p07",
              "contextLabel": "Company file · Row 02, Shares",
              "text": "20"
            },
            {
              "pinId": "d20-p08",
              "contextLabel": "Company file · Row 02, Since",
              "text": "2016"
            },
            {
              "pinId": "d20-p09",
              "contextLabel": "Company file · Row 02, Remarks",
              "text": "Managing director"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d20-p10",
              "contextLabel": "Company file · Row 03, Who",
              "text": "Four members of staff"
            },
            {
              "pinId": "d20-p11",
              "contextLabel": "Company file · Row 03, Shares",
              "text": "8"
            },
            {
              "pinId": "d20-p12",
              "contextLabel": "Company file · Row 03, Since",
              "text": "2021"
            },
            {
              "pinId": "d20-p13",
              "contextLabel": "Company file · Row 03, Remarks",
              "text": "Two each"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d20-p14",
              "contextLabel": "Company file · Row 04, Who",
              "text": "Mrs Beatrix Amory"
            },
            {
              "pinId": "d20-p15",
              "contextLabel": "Company file · Row 04, Shares",
              "text": "1"
            },
            {
              "pinId": "d20-p16",
              "contextLabel": "Company file · Row 04, Since",
              "text": "2016"
            },
            {
              "pinId": "d20-p17",
              "contextLabel": "Company file · Row 04, Remarks",
              "text": "His mother. It was her garage"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-21",
      "code": "COUNCIL-21",
      "title": "A Notice of 214 Words",
      "subtitle": "From the planning office",
      "categoryLabel": "LETTERS",
      "date": "5 Apr 2030",
      "author": "Tamsin Orde",
      "messages": [
        {
          "messageId": "m-01",
          "sentAt": "5 April 2030",
          "from": "Tamsin Orde, Tattlesea Borough Council",
          "to": "The Intelligencer, notices",
          "subject": "Have I missed it?",
          "headerPin": {
            "pinId": "d21-p01",
            "contextLabel": "Planning office · To the paper, Heading",
            "text": "From Tamsin Orde, Tattlesea Borough Council, 5 April 2030"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p02",
              "contextLabel": "Planning office · To the paper, The notice",
              "text": "We sent you a planning notice for 4 April and paid £190 for it. It is 214 words, and it is about 212 berths for boats, on the bowling green and the bathing steps. I have been through the paper four times, and I cannot find it. I found a donkey."
            },
            {
              "pinId": "d21-p03",
              "contextLabel": "Planning office · To the paper, The date",
              "text": "The law gives people fourteen days from the day that it is in the paper. If it was in on the 4th, they have until Wednesday 17 April. If it was not in, I must start again."
            },
            {
              "pinId": "d21-p04",
              "contextLabel": "Planning office · To the paper, The other notice",
              "text": "There is another copy on a post at the bathing steps, because the law likes one there too. It went up on 27 March. It is under water twice a day. So far nobody has objected. For a marina, that is a record."
            }
          ]
        },
        {
          "messageId": "m-02",
          "sentAt": "5 April 2030",
          "from": "Evensheet, for The Intelligencer",
          "to": "Tamsin Orde",
          "subject": "Re: Have I missed it?",
          "headerPin": {
            "pinId": "d21-p05",
            "contextLabel": "Planning office · The answer, Heading",
            "text": "From Evensheet, for The Intelligencer, 5 April 2030"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p06",
              "contextLabel": "Planning office · The answer, What it said",
              "text": "Thank you for your notice of 214 words. 214 words were printed. Have a nice day."
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-22",
      "code": "WINDOW-22",
      "title": "In the Window",
      "subtitle": "A sheet of paper, 2 Chapel Row",
      "categoryLabel": "HANDWRITTEN",
      "date": "4 Apr 2030",
      "author": "Dorcas Whybrow",
      "meetingLocation": "Ground floor window",
      "attendeesPin": {
        "pinId": "d22-p01",
        "contextLabel": "Window · Heading",
        "text": "Copied down as it was on Thursday 4 April. It is in blue ink, with a ruler. A new one goes up every Thursday, some time before six in the morning."
      },
      "agendaItems": [
        {
          "heading": "These have died",
          "entries": [
            {
              "pinId": "d22-p02",
              "contextLabel": "Window · The names",
              "text": "Walter Frith. Edna Collis. George Prior. Winifred Goss. Cyril Banks. Mrs Hope Ellery. Thomas Ide. Little Mr Pask from the ferry. Father Dominic. All of them were paid for by Tuesday."
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "Window · The spelling",
              "text": "If I have spelled anybody wrong, please knock."
            }
          ]
        },
        {
          "heading": "And",
          "entries": [
            {
              "pinId": "d22-p04",
              "contextLabel": "Window · The rest of it",
              "text": "I do not know why they are not in the paper. I am sorry. The candles are kind, but please take them home with you. It is a wooden building."
            }
          ]
        }
      ],
      "actionItems": []
    },
    {
      "kind": "register",
      "id": "doc-23",
      "code": "CASH-23",
      "title": "The Biscuit Tin",
      "subtitle": "Money in and out, March and April",
      "categoryLabel": "PETTY CASH",
      "date": "5 Apr 2030",
      "author": "Dorcas Whybrow",
      "headerNotePin": {
        "pinId": "d23-p01",
        "contextLabel": "Petty cash · Heading",
        "text": "Kept in the biscuit tin. The biscuits are kept in the safe."
      },
      "columns": [
        "Day",
        "Who",
        "What",
        "How much"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d23-p02",
              "contextLabel": "Petty cash · Row 01, Day",
              "text": "Fri 8 March"
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "Petty cash · Row 01, Who",
              "text": "E.G., undertaker"
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "Petty cash · Row 01, What",
              "text": "To keep it out of the paper"
            },
            {
              "pinId": "d23-p05",
              "contextLabel": "Petty cash · Row 01, How much",
              "text": "£5 in"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d23-p06",
              "contextLabel": "Petty cash · Row 02, Day",
              "text": "Mon 11 March"
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "Petty cash · Row 02, Who",
              "text": "R.C."
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "Petty cash · Row 02, What",
              "text": "Wool, for a tea cosy, large"
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "Petty cash · Row 02, How much",
              "text": "£7 out"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d23-p10",
              "contextLabel": "Petty cash · Row 03, Day",
              "text": "Fri 15 March"
            },
            {
              "pinId": "d23-p11",
              "contextLabel": "Petty cash · Row 03, Who",
              "text": "E.G., undertaker"
            },
            {
              "pinId": "d23-p12",
              "contextLabel": "Petty cash · Row 03, What",
              "text": "To keep it out of the paper, as usual"
            },
            {
              "pinId": "d23-p13",
              "contextLabel": "Petty cash · Row 03, How much",
              "text": "£5 in"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d23-p14",
              "contextLabel": "Petty cash · Row 04, Day",
              "text": "Mon 18 March"
            },
            {
              "pinId": "d23-p15",
              "contextLabel": "Petty cash · Row 04, Who",
              "text": "Mrs Speight"
            },
            {
              "pinId": "d23-p16",
              "contextLabel": "Petty cash · Row 04, What",
              "text": "The heron, four weeks"
            },
            {
              "pinId": "d23-p17",
              "contextLabel": "Petty cash · Row 04, How much",
              "text": "£12 in"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d23-p18",
              "contextLabel": "Petty cash · Row 05, Day",
              "text": "Tue 26 March"
            },
            {
              "pinId": "d23-p19",
              "contextLabel": "Petty cash · Row 05, Who",
              "text": "O.Q."
            },
            {
              "pinId": "d23-p20",
              "contextLabel": "Petty cash · Row 05, What",
              "text": "Tea towels that say IMMORTAL. One spelled wrong"
            },
            {
              "pinId": "d23-p21",
              "contextLabel": "Petty cash · Row 05, How much",
              "text": "£310 out"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d23-p22",
              "contextLabel": "Petty cash · Row 06, Day",
              "text": "Fri 29 March"
            },
            {
              "pinId": "d23-p23",
              "contextLabel": "Petty cash · Row 06, Who",
              "text": "E.G., undertaker"
            },
            {
              "pinId": "d23-p24",
              "contextLabel": "Petty cash · Row 06, What",
              "text": "To keep it out. He says that this week was very bad"
            },
            {
              "pinId": "d23-p25",
              "contextLabel": "Petty cash · Row 06, How much",
              "text": "£10 in"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d23-p26",
              "contextLabel": "Petty cash · Row 07, Day",
              "text": "Wed 3 April"
            },
            {
              "pinId": "d23-p27",
              "contextLabel": "Petty cash · Row 07, Who",
              "text": "W.A."
            },
            {
              "pinId": "d23-p28",
              "contextLabel": "Petty cash · Row 07, What",
              "text": "Stamps. He will not say what for"
            },
            {
              "pinId": "d23-p29",
              "contextLabel": "Petty cash · Row 07, How much",
              "text": "£16 out"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-24",
      "code": "SIGN-24",
      "title": "Who Was Here",
      "subtitle": "Sign-ins, March and April",
      "categoryLabel": "SYSTEM LOG",
      "date": "5 Apr 2030",
      "author": "Evensheet",
      "systemName": "EVENSHEET · SIGN-INS",
      "queryWindowPin": {
        "pinId": "d24-p01",
        "contextLabel": "Sign-ins · Range",
        "text": "Asked for by the analyst: a few ordinary sign-ins, and everything after midnight."
      },
      "entries": [
        {
          "pinId": "d24-p02",
          "contextLabel": "Sign-ins · Line 01",
          "timestamp": "Tue 5 Mar 2030 09:01:12",
          "actor": "o.quantrill",
          "sourceIp": "10.44.0.21",
          "action": "Signed in",
          "target": "Page 1",
          "outcome": "ALLOWED",
          "detail": "Code sent to telephone"
        },
        {
          "pinId": "d24-p03",
          "contextLabel": "Sign-ins · Line 02",
          "timestamp": "Tue 12 Mar 2030 03:04:40",
          "actor": "marjorie",
          "sourceIp": "10.44.0.27",
          "action": "Signed in",
          "target": "Page 9",
          "outcome": "ALLOWED",
          "detail": "Code sent to telephone. Page room"
        },
        {
          "pinId": "d24-p04",
          "contextLabel": "Sign-ins · Line 03",
          "timestamp": "Tue 12 Mar 2030 03:51:09",
          "actor": "marjorie",
          "sourceIp": "10.44.0.27",
          "action": "Put on bars",
          "target": "Page 9",
          "outcome": "DONE",
          "detail": "3 names"
        },
        {
          "pinId": "d24-p05",
          "contextLabel": "Sign-ins · Line 04",
          "timestamp": "Tue 19 Mar 2030 10:22:55",
          "actor": "m.tolliver",
          "sourceIp": "10.44.0.25",
          "action": "Put back",
          "target": "Page 6",
          "outcome": "DONE",
          "detail": "From the midnight copy"
        },
        {
          "pinId": "d24-p06",
          "contextLabel": "Sign-ins · Line 05",
          "timestamp": "Tue 26 Mar 2030 03:02:17",
          "actor": "marjorie",
          "sourceIp": "10.44.0.27",
          "action": "Signed in",
          "target": "Page 9",
          "outcome": "ALLOWED",
          "detail": "Code sent to telephone. Page room"
        },
        {
          "pinId": "d24-p07",
          "contextLabel": "Sign-ins · Line 06",
          "timestamp": "Tue 26 Mar 2030 04:10:33",
          "actor": "marjorie",
          "sourceIp": "10.44.0.27",
          "action": "Put on bars",
          "target": "Page 9",
          "outcome": "DONE",
          "detail": "3 names"
        },
        {
          "pinId": "d24-p08",
          "contextLabel": "Sign-ins · Line 07",
          "timestamp": "Sat 30 Mar 2030 02:15:08",
          "actor": "r.amory",
          "sourceIp": "203.0.113.88",
          "action": "Signed in",
          "target": "Page 14",
          "outcome": "REFUSED",
          "detail": "Not on the list"
        },
        {
          "pinId": "d24-p09",
          "contextLabel": "Sign-ins · Line 08",
          "timestamp": "Tue 2 Apr 2030 03:07:51",
          "actor": "marjorie",
          "sourceIp": "10.44.0.27",
          "action": "Signed in",
          "target": "Page 9",
          "outcome": "ALLOWED",
          "detail": "Code sent to telephone. Page room"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-25",
      "code": "NEWS-25",
      "title": "Public Search: News and notices",
      "subtitle": "Results for “Quoinhurst” and “Tattlesea”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "8 Apr 2030",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d25-p01",
        "contextLabel": "NEWS-25 · News and notices · Heading",
        "text": "Every result, newest first."
      },
      "columns": [
        "Headline",
        "Extract",
        "Source",
        "Published"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d25-p02",
              "contextLabel": "NEWS-25 · Chimney fire in Fish Street · Headline",
              "text": "Chimney fire in Fish Street"
            },
            {
              "pinId": "d25-p03",
              "contextLabel": "NEWS-25 · Chimney fire in Fish Street · Extract",
              "text": "Nobody was hurt on Saturday when a chimney caught fire. The owner, who will be sixty in January, said that he had been told to have it swept and had put it off."
            },
            {
              "pinId": "d25-p04",
              "contextLabel": "NEWS-25 · Chimney fire in Fish Street · Source",
              "text": "The Wexcombe Mercury"
            },
            {
              "pinId": "d25-p05",
              "contextLabel": "NEWS-25 · Chimney fire in Fish Street · Published",
              "text": "8 Apr 2030"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d25-p06",
              "contextLabel": "NEWS-25 · Is it the air? · Headline",
              "text": "Is it the air?"
            },
            {
              "pinId": "d25-p07",
              "contextLabel": "NEWS-25 · Is it the air? · Extract",
              "text": "Tattlesea has had no deaths since Shrove Tuesday, according to its newspaper. A doctor there said, “I beg your pardon?”"
            },
            {
              "pinId": "d25-p08",
              "contextLabel": "NEWS-25 · Is it the air? · Source",
              "text": "Coast and County"
            },
            {
              "pinId": "d25-p09",
              "contextLabel": "NEWS-25 · Is it the air? · Published",
              "text": "27 Mar 2030"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d25-p10",
              "contextLabel": "NEWS-25 · Marina firm buys into screens · Headline",
              "text": "Marina firm buys into screens"
            },
            {
              "pinId": "d25-p11",
              "contextLabel": "NEWS-25 · Marina firm buys into screens · Extract",
              "text": "Halverdale Marinas now holds 71 of the 100 shares in Quoinhurst. “People believe what is in their own local paper,” said a director."
            },
            {
              "pinId": "d25-p12",
              "contextLabel": "NEWS-25 · Marina firm buys into screens · Source",
              "text": "Harbour Trade Weekly"
            },
            {
              "pinId": "d25-p13",
              "contextLabel": "NEWS-25 · Marina firm buys into screens · Published",
              "text": "30 Nov 2029"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d25-p14",
              "contextLabel": "NEWS-25 · The polite way to fill a wall · Headline",
              "text": "The polite way to fill a wall"
            },
            {
              "pinId": "d25-p15",
              "contextLabel": "NEWS-25 · The polite way to fill a wall · Extract",
              "text": "Evensheet was made for lifts and dentists’ waiting rooms. “Nobody wants to be upset between the second floor and the third,” says Rollo Amory. Issued by Quoinhurst Ltd."
            },
            {
              "pinId": "d25-p16",
              "contextLabel": "NEWS-25 · The polite way to fill a wall · Source",
              "text": "Lift and Lobby"
            },
            {
              "pinId": "d25-p17",
              "contextLabel": "NEWS-25 · The polite way to fill a wall · Published",
              "text": "4 Jun 2028"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d25-p18",
              "contextLabel": "NEWS-25 · Mayor hurt by wall · Headline",
              "text": "Mayor hurt by wall"
            },
            {
              "pinId": "d25-p19",
              "contextLabel": "NEWS-25 · Mayor hurt by wall · Extract",
              "text": "A garden wall put up by Quoinhurst Walling fell on the Mayor of Aldersby as he was opening it. He finished his speech from underneath."
            },
            {
              "pinId": "d25-p20",
              "contextLabel": "NEWS-25 · Mayor hurt by wall · Source",
              "text": "The Aldersby Post"
            },
            {
              "pinId": "d25-p21",
              "contextLabel": "NEWS-25 · Mayor hurt by wall · Published",
              "text": "19 Sep 2027"
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-11",
      "title": "Mr Gathergood’s book",
      "providerName": "Eustace Gathergood",
      "description": "Who, when, and how many people came.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "The till roll",
      "providerName": "Dorcas Whybrow",
      "description": "What people have paid for since February.",
      "slotCost": 1
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "A file called Later",
      "providerName": "Meera Tolliver",
      "description": "What is in it, and when it went in.",
      "slotCost": 1
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "How page 14 was made",
      "providerName": "Meera Tolliver",
      "description": "Nine seconds on a Wednesday, line by line.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "The settings sheet",
      "providerName": "Meera Tolliver",
      "description": "What Evensheet does without being asked.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "What the voice reads",
      "providerName": "Larkvoice Ltd",
      "description": "The talking edition, for people who cannot see to read.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "The test certificate",
      "providerName": "Rollo Amory",
      "description": "Four tests, done at Chapel Row in March.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "The gift shop list",
      "providerName": "Quoinhurst Ltd",
      "description": "What the supplier’s shop has sold since February.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "Changes to the crossword",
      "providerName": "Meera Tolliver",
      "description": "What was sent in, and what was printed.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "The company file",
      "providerName": "Public register",
      "description": "Who holds the shares in Quoinhurst.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "A letter from the planners",
      "providerName": "Tamsin Orde",
      "description": "She has a question about last Thursday.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "The sheet in the window",
      "providerName": "Dorcas Whybrow",
      "description": "What people in Chapel Row stop to read.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-23",
      "title": "The biscuit tin",
      "providerName": "Dorcas Whybrow",
      "description": "Petty cash, in and out.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "The sign-in list",
      "providerName": "Meera Tolliver",
      "description": "Who was here, and at what time.",
      "slotCost": 1
    },
    {
      "id": "req-15",
      "documentId": "doc-25",
      "title": "News and notices",
      "providerName": "Public sources",
      "description": "Press and trade stories that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Octavia Quantrill",
      "role": "Owner and editor",
      "organisation": "The Tattlesea Intelligencer",
      "location": "Upstairs, Chapel Row",
      "look": {
        "skin": 2,
        "hair": "bob",
        "tone": "auburn",
        "top": "blazer",
        "colour": "red",
        "extra": "pendant"
      },
      "slotCost": 2,
      "bio": "Fifty-one. Was left a newspaper by her aunt. Has a cupboard full of tea towels, and does not open it while people are looking.",
      "openingLine": "Sit anywhere that isn’t tea towels. If you’ve come to spoil it, spoil it quickly. There’s a coach at eleven.",
      "defaultPinReaction": "I couldn’t tell you. I’ve been downstairs with a coach party.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-01",
          "doc-08"
        ],
        "reaction": "Yes, I wrote that. I thought that it was rather well put."
      },
      "questions": [
        {
          "id": "i01-q1",
          "prompt": "What have these five weeks been like?",
          "response": "We have sold out four times. My aunt never sold out in forty years, except when the pier burned down. People stop me in the street and shake my hand, as though I’d done it.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Octavia · Answer 1"
        },
        {
          "id": "i01-q2",
          "prompt": "Did nobody think that it was odd?",
          "response": "The Mayor thought that it was the air. I’m not a doctor. If you’re a newspaper and somebody hands you good news, you don’t turn it over to see what’s underneath.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Octavia · Answer 2"
        },
        {
          "id": "i01-q3",
          "prompt": "Why did you move Dorcas to Gardening?",
          "response": "There was nothing for her to do. You can’t have somebody sitting under a sign that says DEATHS in a week when nobody has. The coach parties kept looking at her.",
          "responsePinId": "i01-p03",
          "responseContextLabel": "Octavia · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i01-r1",
          "triggerPinIds": [
            "d13-p02",
            "d13-p06",
            "d13-p07",
            "d13-p10",
            "d13-p12",
            "d13-p13",
            "d13-p01",
            "d12-p17",
            "d12-p22",
            "d12-p27",
            "d12-p32",
            "d12-p37",
            "d22-p02",
            "d22-p04",
            "d11-p01",
            "d11-p18"
          ],
          "reaction": "She told me. It was the eighth of March, and she had it on a piece of paper: eight names. I said, “Let’s not be morbid, Dorcas.” I’d just paid for the tea towels.",
          "reactionPinId": "i01-p04",
          "reactionContextLabel": "Octavia · Reply 01",
          "early": {
            "questionId": "i01-q3",
            "reaction": "That looks like one of Dorcas’s lists, or something like it. She does love a list.",
            "reactionPinId": "i01-p05",
            "reactionContextLabel": "Octavia · First reply 01"
          }
        },
        {
          "id": "i01-r2",
          "triggerPinIds": [
            "d05-p05",
            "d05-p06",
            "d05-p08",
            "d14-p03",
            "d14-p04",
            "d15-p07",
            "d15-p08",
            "d04-p10",
            "d04-p12"
          ],
          "reaction": "But we don’t make things up. We made one thing up, in 1893. It had scales, and we’re still sorry.",
          "reactionPinId": "i01-p06",
          "reactionContextLabel": "Octavia · Reply 02"
        },
        {
          "id": "i01-r3",
          "triggerPinIds": [
            "d19-p01",
            "d19-p02",
            "d19-p06",
            "d19-p10",
            "d19-p14",
            "d20-p02",
            "d25-p10"
          ],
          "reaction": "Halverdale? I’ve had lunch with them. They never said a word about the crossword. They asked me whether I liked crab. I had it twice.",
          "reactionPinId": "i01-p07",
          "reactionContextLabel": "Octavia · Reply 03"
        },
        {
          "id": "i01-r4",
          "triggerPinIds": [
            "d18-p01",
            "d18-p02",
            "d18-p05",
            "d18-p08",
            "d18-p11",
            "d18-p14",
            "d18-p17",
            "d18-p20",
            "d09-p10"
          ],
          "reaction": "It was only old metal, and Mr Amory gave me £1,850 for it. He gave me this as well. It’s an O. I suppose that you’d better tell me where it came from. No. I know where it came from.",
          "reactionPinId": "i01-p08",
          "reactionContextLabel": "Octavia · Reply 04"
        },
        {
          "id": "i01-r5",
          "triggerPinIds": [
            "d04-p22",
            "d14-p08",
            "d16-p06",
            "d21-p02",
            "d21-p03"
          ],
          "reaction": "The bowling green? They can’t have the bowling green. My aunt is on the bowling green. We waited for a day with no wind, and nobody told the groundsman.",
          "reactionPinId": "i01-p09",
          "reactionContextLabel": "Octavia · Reply 05"
        },
        {
          "id": "i01-r6",
          "triggerPinIds": [
            "d05-p11",
            "d16-p02",
            "d16-p03",
            "d16-p04",
            "d16-p01"
          ],
          "reaction": "I’ve had three jars. I thought that they were from a reader. No, I wrote in about something. It doesn’t matter what it was. It was good advice.",
          "reactionPinId": "i01-p10",
          "reactionContextLabel": "Octavia · Reply 06"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Dorcas Whybrow",
      "role": "Gardening, formerly Deaths",
      "organisation": "The Tattlesea Intelligencer",
      "location": "Ground floor, Chapel Row",
      "look": {
        "skin": 1,
        "hair": "bun",
        "tone": "grey",
        "top": "cardigan",
        "colour": "green",
        "specs": "round",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Sixty-three. Was Deaths for thirty-one years. Has been Gardening for four weeks, and there are lilies on every sill.",
      "openingLine": "Mind the seedlings. I’m Gardening now. I’ve got a hat.",
      "defaultPinReaction": "That isn’t one of mine, dear. I’d have used a ruler.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-22",
          "doc-23"
        ],
        "reaction": "That’s my writing. I like a thing to be written down where people can see it."
      },
      "questions": [
        {
          "id": "i02-q1",
          "prompt": "What did you do before Gardening?",
          "response": "Deaths. They came to the counter and I gave them the good chair. You have to get the spelling right, because they cut it out and keep it. I’ve been in more family Bibles than Moses.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Dorcas · Answer 1"
        },
        {
          "id": "i02-q2",
          "prompt": "When did the death notices stop coming?",
          "response": "They haven’t stopped. People don’t read the paper first to see whether it’s allowed. They still come to me, because you can’t send a widow to Sport. I type it in, and I say that I’m sorry, and on Thursday it isn’t there.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Dorcas · Answer 2"
        },
        {
          "id": "i02-q3",
          "prompt": "What should people plant in April?",
          "response": "Lilies. I don’t know. I’ve only ever had to do with lilies. A man asked me about his beans, and I told him that they’d had a good long life.",
          "responsePinId": "i02-p03",
          "responseContextLabel": "Dorcas · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i02-r1",
          "triggerPinIds": [
            "d08-p08",
            "d22-p01",
            "d22-p02",
            "d22-p04"
          ],
          "reaction": "Somebody ought to put it somewhere. They come at six, on their way to work, and they read it, and they don’t say much. Last week somebody brought a flask. I stay behind the curtain.",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Dorcas · Reply 01",
          "early": {
            "questionId": "i02-q2",
            "reaction": "Oh, people do stand about. It’s a very nice window.",
            "reactionPinId": "i02-p05",
            "reactionContextLabel": "Dorcas · First reply 01"
          }
        },
        {
          "id": "i02-r2",
          "triggerPinIds": [
            "d13-p02",
            "d13-p06",
            "d13-p07",
            "d13-p10",
            "d13-p12",
            "d13-p13",
            "d13-p01"
          ],
          "reaction": "There they are. Oh, look at them all. That’s my Mr Noy. I put “died peacefully”. Is that rude? I’ve been saying it to people for thirty-one years.",
          "reactionPinId": "i02-p06",
          "reactionContextLabel": "Dorcas · Reply 02"
        },
        {
          "id": "i02-r3",
          "triggerPinIds": [
            "d04-p04",
            "d04-p06",
            "d04-p08"
          ],
          "reaction": "Mrs Frith wanted “gone to a better place”, and it got in. I was so pleased. I thought, well, that’s one. Then I saw what it was under. Two men rang her about a van.",
          "reactionPinId": "i02-p07",
          "reactionContextLabel": "Dorcas · Reply 03"
        },
        {
          "id": "i02-r4",
          "triggerPinIds": [
            "d05-p02",
            "d05-p03",
            "d11-p18"
          ],
          "reaction": "Oh, Stanley. Nobody’s told him. How would they? They’d think that he’d seen it in the paper. That’s what we’re for.",
          "reactionPinId": "i02-p08",
          "reactionContextLabel": "Dorcas · Reply 04"
        },
        {
          "id": "i02-r5",
          "triggerPinIds": [
            "d04-p14",
            "d23-p14"
          ],
          "reaction": "That’s the Speights. She’s taken it every week since 1989. He’s on nights at the ice works, and they’re never in at the same time. The heron’s the kettle. The tin has his supper in it.",
          "reactionPinId": "i02-p09",
          "reactionContextLabel": "Dorcas · Reply 05"
        },
        {
          "id": "i02-r6",
          "triggerPinIds": [
            "d04-p16",
            "d25-p02",
            "d08-p07"
          ],
          "reaction": "That’s Zora. She sweeps chimneys. She did his in February and told him that it wanted doing again, and he said that he’d leave it. She thought that he might listen to Capricorn.",
          "reactionPinId": "i02-p10",
          "reactionContextLabel": "Dorcas · Reply 06"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Eustace Gathergood",
      "role": "Funeral director",
      "organisation": "Gathergood’s",
      "location": "Harbour Steps",
      "look": {
        "skin": 4,
        "hair": "side",
        "tone": "black",
        "top": "suit",
        "colour": "black",
        "face": "long",
        "beard": "moustache"
      },
      "slotCost": 1,
      "bio": "Fifty-eight. Has buried most of the people who taught him at school. Has a new hearse, and is worried about the colour.",
      "openingLine": "Do sit down. Not that one. That one is for customers.",
      "defaultPinReaction": "I should not like to say. In my trade the ones who talk do not last.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-11"
        ],
        "reaction": "That is from my book. I count them from the front. It is hard to count and look sorry at the same time."
      },
      "questions": [
        {
          "id": "i03-q1",
          "prompt": "Has it been quiet since Pancake Day?",
          "response": "Quiet? It has been very quiet at the back of the chapel. At the front it has been much as usual. I do not think that I should say any more. They are entitled to their privacy.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Eustace · Answer 1"
        },
        {
          "id": "i03-q2",
          "prompt": "Why do so few people come now?",
          "response": "I have asked myself. I changed the hymn books in February. And I bought a hearse. It was called Midnight in the catalogue, and when it came it was blue. I believe that people are too kind to mention it.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Eustace · Answer 2"
        },
        {
          "id": "i03-q3",
          "prompt": "How do your notices get to the paper?",
          "response": "The family writes it, and I send it on the form, before noon on Tuesday, with the money. If they would rather go to Miss Whybrow, I walk them round. Either way it is paid for, every week. I do not look for it afterwards. It would feel like reading my own reviews.",
          "responsePinId": "i03-p03",
          "responseContextLabel": "Eustace · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i03-r1",
          "triggerPinIds": [
            "d23-p02",
            "d23-p10",
            "d23-p22"
          ],
          "reaction": "Ah. Yes. That is my golf. The club sends its scores to Mr Ablett every Friday. There are forty-one members, and I am the forty-first. I pay him to leave me off. In the bad weeks I pay him double.",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Eustace · Reply 01"
        },
        {
          "id": "i03-r2",
          "triggerPinIds": [
            "d04-p02",
            "d01-p07",
            "d13-p02",
            "d13-p06",
            "d13-p07",
            "d13-p10",
            "d13-p12",
            "d16-p05",
            "d13-p01"
          ],
          "reaction": "None? But I have sent them in every week. I had not looked. I thought that nobody was coming because of the hearse. Then it was not the hearse.",
          "reactionPinId": "i03-p05",
          "reactionContextLabel": "Eustace · Reply 02"
        },
        {
          "id": "i03-r3",
          "triggerPinIds": [
            "d05-p02",
            "d05-p03",
            "d11-p18"
          ],
          "reaction": "There was a dog. It sat in the second row and behaved better than I did. If I had known that there was a friend, I would have fetched him myself. The vicar has the dog. It cries at dominoes. He had them out for the youth club.",
          "reactionPinId": "i03-p06",
          "reactionContextLabel": "Eustace · Reply 03",
          "early": {
            "questionId": "i03-q2",
            "reaction": "I do not discuss who came. It would be unkind to those who did not.",
            "reactionPinId": "i03-p07",
            "reactionContextLabel": "Eustace · First reply 01"
          }
        },
        {
          "id": "i03-r4",
          "triggerPinIds": [
            "d11-p30",
            "d13-p13"
          ],
          "reaction": "She saw me across the road every morning until I was eleven, and I was afraid of her until I was forty. I have been to look at the chapel. If I put out twenty chairs it looks like enough. That is the kind of thing that I have started to do.",
          "reactionPinId": "i03-p08",
          "reactionContextLabel": "Eustace · Reply 04"
        },
        {
          "id": "i03-r5",
          "triggerPinIds": [
            "d22-p02",
            "d22-p04",
            "d08-p08"
          ],
          "reaction": "I had wondered who was telling the few that came. All of them had wax on their coats.",
          "reactionPinId": "i03-p09",
          "reactionContextLabel": "Eustace · Reply 05"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Reuben Catchpole",
      "role": "Compositor",
      "organisation": "The Tattlesea Intelligencer",
      "location": "The page room, Chapel Row",
      "look": {
        "skin": 5,
        "hair": "bald",
        "top": "apron",
        "colour": "blue",
        "specs": "half",
        "beard": "full",
        "tone": "white",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Sixty-eight. Has put this paper together since he was fifteen. Reads upside down, and finds it hard to stop. Knitted the tea cosy.",
      "openingLine": "You’re standing where the Qs were.",
      "defaultPinReaction": "It’s nicely laid out, whatever it is. That’s all I can tell you.",
      "questions": [
        {
          "id": "i04-q1",
          "prompt": "What do you do all day now?",
          "response": "I look at the pages and see whether they’re straight. They are. They were straight yesterday. I started here when I was fifteen, and they’ve given me a chair.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Reuben · Answer 1"
        },
        {
          "id": "i04-q2",
          "prompt": "Could you still set a sheet by hand?",
          "response": "My hands know how. In the storm in 1987 I did one by candle, in four hours, with the roof coming in. My hands would know how in the dark.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Reuben · Answer 2"
        },
        {
          "id": "i04-q3",
          "prompt": "How did the test on 28 March go?",
          "response": "It passed. You’ll have seen that it passed. It was only a short notice. I wrote it myself, the night before. It took me most of the night.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "Reuben · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i04-r1",
          "triggerPinIds": [
            "d07-p12",
            "d02-p18",
            "d02-p19",
            "d18-p02"
          ],
          "reaction": "I’ll show you something. It’s a cough sweet tin. Go on, count them. Eleven. Eleven small e’s, and they’d rolled under the bench. A sheet wants about five hundred. With eleven you could just about say “sleeplessness” twice, and then you’d have to stop.",
          "reactionPinId": "i04-p04",
          "reactionContextLabel": "Reuben · Reply 01"
        },
        {
          "id": "i04-r2",
          "triggerPinIds": [
            "d17-p03"
          ],
          "reaction": "Read me the bit about the cat. Now tell me which letter isn’t in it. I was up until four. I wanted it to pass. That young woman had been so nice about my chair.",
          "reactionPinId": "i04-p05",
          "reactionContextLabel": "Reuben · Reply 02"
        },
        {
          "id": "i04-r3",
          "triggerPinIds": [
            "d04-p22",
            "d14-p08",
            "d21-p02"
          ],
          "reaction": "That isn’t a line. I’ve set lines. A line’s got straight edges. Wait, I’ve a glass for counting threads. “Town and Country Planning.” It’s words. It’s one point. I’ve never seen one point. I didn’t know there was one.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "Reuben · Reply 03"
        },
        {
          "id": "i04-r4",
          "triggerPinIds": [
            "d18-p01",
            "d18-p05",
            "d18-p08",
            "d18-p11",
            "d18-p14",
            "d18-p17",
            "d18-p20",
            "d09-p10"
          ],
          "reaction": "My daughter-in-law’s got a pair of earrings. She asked me whether I liked them. I said that they were very legible.",
          "reactionPinId": "i04-p07",
          "reactionContextLabel": "Reuben · Reply 04"
        },
        {
          "id": "i04-r5",
          "triggerPinIds": [
            "d14-p02",
            "d14-p03",
            "d14-p04",
            "d15-p07",
            "d05-p05"
          ],
          "reaction": "We had holes. Every week we had holes. You put in a drawing of a hat. Everybody knew that it meant we’d got a hole, and nobody ever came round to buy the hat.",
          "reactionPinId": "i04-p08",
          "reactionContextLabel": "Reuben · Reply 05"
        },
        {
          "id": "i04-r6",
          "triggerPinIds": [
            "d07-p11",
            "d15-p09",
            "d14-p05",
            "d14-p07",
            "d14-p06"
          ],
          "reaction": "Four and a half point, for jam. The Lifeboat supper’s at five. Two people went, and they were both watchmakers.",
          "reactionPinId": "i04-p09",
          "reactionContextLabel": "Reuben · Reply 06"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Percival Luckhurst",
      "role": "Piano tuner, retired",
      "organisation": "Tattlesea",
      "location": "Harbour Steps",
      "look": {
        "skin": 3,
        "hair": "waves",
        "tone": "white",
        "top": "waistcoat",
        "colour": "mustard",
        "specs": "square",
        "bowTie": true,
        "lines": true
      },
      "slotCost": 1,
      "bio": "Seventy-four. Blind since he was nine. Tuned every piano in Tattlesea for forty-four years, and knows which of them are played.",
      "openingLine": "Come in. Those are new shoes, and you don’t like them.",
      "defaultPinReaction": "Read it to me again? No. Nothing. And you mumbled the end, so I expect that you knew.",
      "questions": [
        {
          "id": "i05-q1",
          "prompt": "How do you follow the news?",
          "response": "A lady reads me the paper on Thursdays. She’s a machine, so she has no idea when to breathe. I have every page of it, right down to the bottom. I should think that I’m the best-informed man in Tattlesea.",
          "responsePinId": "i05-p01",
          "responseContextLabel": "Percival · Answer 1"
        },
        {
          "id": "i05-q2",
          "prompt": "How well do you know people in this town?",
          "response": "I’ve had my head inside all their pianos. I couldn’t tell you what anybody looks like. But I know who has damp, and who has moths, and who keeps a bottle behind the bass strings.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "Percival · Answer 2"
        },
        {
          "id": "i05-q3",
          "prompt": "What do you do with yourself these days?",
          "response": "I make marmalade. It’s only me here, and you can’t make it for one. The recipe won’t have it. So then there are forty jars, and one looks about for a reason.",
          "responsePinId": "i05-p03",
          "responseContextLabel": "Percival · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i05-r1",
          "triggerPinIds": [
            "d05-p11",
            "d05-p12",
            "d10-p02",
            "d10-p05",
            "d02-p12",
            "d02-p13",
            "d16-p02",
            "d16-p03",
            "d16-p01",
            "d17-p04"
          ],
          "reaction": "Was it not welcome? She reads out who they are, you see. “Black rectangle. Mrs Enid Garrity, Dock Road. Black rectangle.” I took it for a title, like Lady. I thought that if people gave their names, they must be hoping that somebody would call.",
          "reactionPinId": "i05-p04",
          "reactionContextLabel": "Percival · Reply 01"
        },
        {
          "id": "i05-r2",
          "triggerPinIds": [
            "d04-p22",
            "d14-p08",
            "d16-p06",
            "d21-p02",
            "d21-p04"
          ],
          "reaction": "Below the crossword? But that’s the marina. Two hundred and twelve boats, on the bowling green. It takes her a minute and a half. I’ve been waiting for the row. I thought that everybody was being wonderfully calm.",
          "reactionPinId": "i05-p05",
          "reactionContextLabel": "Percival · Reply 02"
        },
        {
          "id": "i05-r3",
          "triggerPinIds": [
            "d04-p06",
            "d04-p02",
            "d16-p05"
          ],
          "reaction": "She says, “Deaths. None,” and off she goes to Removals. Then she told me that Edna Collis had joined a choir. I tuned for Edna for thirty years. I thought, somebody must have been very desperate for an alto.",
          "reactionPinId": "i05-p06",
          "reactionContextLabel": "Percival · Reply 03"
        },
        {
          "id": "i05-r4",
          "triggerPinIds": [
            "d10-p08",
            "d16-p04"
          ],
          "reaction": "Julian Orme. The felts in that piano are like new. I’ve been tuning it for ten years and I’ve never said a word. I sent him two jars, and a tune with four notes in it.",
          "reactionPinId": "i05-p07",
          "reactionContextLabel": "Percival · Reply 04"
        },
        {
          "id": "i05-r5",
          "triggerPinIds": [
            "d04-p10",
            "d05-p05",
            "d05-p06"
          ],
          "reaction": "I went to see it. My niece took me. There was no donkey, but there was a smell of leeks. When we went back last week there was one, and it stood on my foot.",
          "reactionPinId": "i05-p08",
          "reactionContextLabel": "Percival · Reply 05"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Winston Ablett",
      "role": "Sport and crossword",
      "organisation": "The Tattlesea Intelligencer",
      "location": "Ground floor, Chapel Row",
      "look": {
        "skin": 6,
        "hair": "crop",
        "tone": "grey",
        "top": "jumper",
        "colour": "navy",
        "face": "square",
        "beard": "stubble"
      },
      "slotCost": 1,
      "bio": "Fifty-eight. Played rugby for the county until his ears gave out. Is asked to move the furniture. Has very neat handwriting.",
      "openingLine": "Sport, crossword, anything heavy. Which is it?",
      "defaultPinReaction": "Couldn’t say. Ask me about Saturday.",
      "questions": [
        {
          "id": "i06-q1",
          "prompt": "Who would be here at three in the morning?",
          "response": "Three? Could be anybody. Could be the pipes. There’s rugby on from New Zealand about then. I’m not saying that it’s me. I’m saying that there’s rugby.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "Winston · Answer 1"
        },
        {
          "id": "i06-q2",
          "prompt": "What do you know about Dear Marjorie?",
          "response": "Nothing. Nobody does. I’m told that she’s very wise. I’m told that she gets about thirty letters a week and reads every one of them twice.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Winston · Answer 2"
        },
        {
          "id": "i06-q3",
          "prompt": "What has gone wrong with your crossword?",
          "response": "Somebody’s at it. I send it in on Monday and it works. By Thursday 3 across is MARINA and 4 down is MTAMP. I’ve had fifty-two letters. One was from a bishop. I’ve never put a marina in a crossword in my life.",
          "responsePinId": "i06-p03",
          "responseContextLabel": "Winston · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i06-r1",
          "triggerPinIds": [
            "d24-p03",
            "d24-p04",
            "d24-p06",
            "d24-p07",
            "d24-p09",
            "d23-p26",
            "d08-p06"
          ],
          "reaction": "All right. Shut the door. My wife was Marjorie for twenty-six years. When she died, the letters kept coming, and I couldn’t just leave them there. I do it at night because I can’t type with people looking. If this gets to the rugby club I’m finished.",
          "reactionPinId": "i06-p04",
          "reactionContextLabel": "Winston · Reply 01",
          "early": {
            "questionId": "i06-q2",
            "reaction": "I’ve told you, nobody knows. I’d let it lie. She sounds like a very private woman.",
            "reactionPinId": "i06-p05",
            "reactionContextLabel": "Winston · First reply 01"
          }
        },
        {
          "id": "i06-r2",
          "triggerPinIds": [
            "d16-p02",
            "d16-p03",
            "d16-p04",
            "d16-p01",
            "d05-p11",
            "d05-p12",
            "d10-p02",
            "d10-p05",
            "d10-p08",
            "d17-p04"
          ],
          "reaction": "They sign their names because Marjorie tells them to. She promised them. I put those bars on myself. You click, it goes black, and you think that you’ve looked after somebody.",
          "reactionPinId": "i06-p06",
          "reactionContextLabel": "Winston · Reply 02"
        },
        {
          "id": "i06-r3",
          "triggerPinIds": [
            "d04-p10",
            "d05-p05",
            "d05-p06",
            "d14-p03"
          ],
          "reaction": "I went round there for the paper. No donkey. Hubert showed me an empty shed and nearly cried. I went back last week to see how he was, and there was a donkey in it. He’s called it Advert.",
          "reactionPinId": "i06-p07",
          "reactionContextLabel": "Winston · Reply 03"
        },
        {
          "id": "i06-r4",
          "triggerPinIds": [
            "d19-p01",
            "d19-p02",
            "d19-p06",
            "d19-p10",
            "d19-p14",
            "d20-p02",
            "d25-p10",
            "d04-p18",
            "d04-p20"
          ],
          "reaction": "Halverdale? They offered to buy the club a scoreboard. We said no, because we’d have had to look at it. So now they’re in my crossword.",
          "reactionPinId": "i06-p08",
          "reactionContextLabel": "Winston · Reply 04"
        },
        {
          "id": "i06-r5",
          "triggerPinIds": [
            "d23-p02",
            "d23-p10",
            "d23-p22"
          ],
          "reaction": "That goes in the biscuit tin and that’s the end of it. I made the man a promise. He took a nine at the short hole and hit a gull, and that’s all you’re getting out of me.",
          "reactionPinId": "i06-p09",
          "reactionContextLabel": "Winston · Reply 05"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Meera Tolliver",
      "role": "Fitter",
      "organisation": "Quoinhurst Ltd",
      "location": "The page room, Chapel Row",
      "look": {
        "skin": 4,
        "hair": "plait",
        "tone": "black",
        "top": "polo",
        "colour": "mint",
        "extra": "lanyard"
      },
      "slotCost": 2,
      "bio": "Twenty-nine. Puts Evensheet into buildings. Has spent a good deal of her life in lifts, on purpose. Has been trying to get a signature since March.",
      "openingLine": "Is it the crossword? It’s usually the crossword.",
      "defaultPinReaction": "Don’t look at me. I only do the inside of the box, and nobody thanks me for that.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "doc-15"
        ],
        "reaction": "I did that one. It says what’s there. Nobody’s ever asked me whether it ought to be, so I stopped waiting."
      },
      "questions": [
        {
          "id": "i07-q1",
          "prompt": "Where else do people use Evensheet?",
          "response": "Lifts, mostly, and dentists. There was a crematorium, but it wasn’t a happy fit. It goes on screens on walls. You’re the first people who’ve ever wanted to keep it.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Meera · Answer 1"
        },
        {
          "id": "i07-q2",
          "prompt": "What does Evensheet do with a rude word?",
          "response": "That’s Good Manners. It isn’t only rude ones. It’s anything that might spoil somebody’s day. If you’re going up to the fourth floor you don’t want to read “died”. So a notice like that goes in a tray called Later. It’s quite tactful, in a lift.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Meera · Answer 2"
        },
        {
          "id": "i07-q3",
          "prompt": "What happens when a column is short?",
          "response": "No Holes writes something. It’s quite good. If there’s a gap on the wall in a lift, people start looking at each other. So it puts in a donkey, or a chemist. Whatever you’d expect. It doesn’t have to be there.",
          "responsePinId": "i07-p03",
          "responseContextLabel": "Meera · Answer 3"
        },
        {
          "id": "i07-q4",
          "prompt": "And if there is too much for the page?",
          "response": "Room for Everybody. It makes the thing smaller until it goes in. There’s a box for the smallest size and it’s empty. On a screen you’d see that it was silly and ring us up. I don’t suppose that you can ring anybody about a newspaper.",
          "responsePinId": "i07-p04",
          "responseContextLabel": "Meera · Answer 4"
        }
      ],
      "pinReactions": [
        {
          "id": "i07-r1",
          "triggerPinIds": [
            "d03-p12",
            "d03-p33",
            "d13-p02",
            "d13-p06",
            "d13-p07",
            "d13-p10",
            "d13-p12",
            "d13-p13",
            "d13-p01",
            "d13-p05",
            "d13-p04",
            "d12-p17",
            "d12-p22",
            "d12-p27",
            "d12-p32",
            "d12-p37",
            "d02-p03",
            "d02-p04"
          ],
          "reaction": "Nobody’s opened it? No, it wouldn’t say anything. There’s a box for “tell somebody”, and it’s off, because in a lift there’s nobody to tell. I just thought that you’d all gone in and had a look.",
          "reactionPinId": "i07-p05",
          "reactionContextLabel": "Meera · Reply 01"
        },
        {
          "id": "i07-r2",
          "triggerPinIds": [
            "d02-p12",
            "d02-p13",
            "d10-p02",
            "d10-p05",
            "d10-p08",
            "d17-p04"
          ],
          "reaction": "The bar goes on top. The name’s still underneath it, in case you change your mind. We were rather proud of that. Why, who’s been looking underneath?",
          "reactionPinId": "i07-p06",
          "reactionContextLabel": "Meera · Reply 02"
        },
        {
          "id": "i07-r3",
          "triggerPinIds": [
            "d19-p01",
            "d19-p02",
            "d19-p06",
            "d19-p10",
            "d19-p14",
            "d14-p09",
            "d04-p18",
            "d04-p20",
            "d03-p15",
            "d03-p30"
          ],
          "reaction": "That’s the partner page. Halverdale send me their words on a Monday and I put them in. I was told that the paper knew. You did know?",
          "reactionPinId": "i07-p07",
          "reactionContextLabel": "Meera · Reply 03"
        },
        {
          "id": "i07-r4",
          "triggerPinIds": [
            "d09-p05",
            "d09-p06",
            "d09-p08"
          ],
          "reaction": "I could change it all in an afternoon, if I was allowed to. The list, the size, the lot. I’m not. It goes to Leicester on a form, and they look at the forms in January. I’ve sent four since the first week, one of them on a birthday card.",
          "reactionPinId": "i07-p08",
          "reactionContextLabel": "Meera · Reply 04"
        },
        {
          "id": "i07-r5",
          "triggerPinIds": [
            "d05-p05",
            "d05-p06",
            "d05-p08",
            "d05-p09"
          ],
          "reaction": "Somebody went to see it? But it’s only there to fill the gap. Nobody’s ever gone to see one. They just get out at their floor.",
          "reactionPinId": "i07-p09",
          "reactionContextLabel": "Meera · Reply 05"
        },
        {
          "id": "i07-r6",
          "triggerPinIds": [
            "d18-p01",
            "d18-p02",
            "d18-p20",
            "d09-p10"
          ],
          "reaction": "I drove the van. He carried every case down himself, and he wouldn’t let me help. I thought that they must be heavy.",
          "reactionPinId": "i07-p10",
          "reactionContextLabel": "Meera · Reply 06"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "A newspaper says that a wall by Quoinhurst Walling fell on a mayor."
      },
      {
        "id": "c-02",
        "text": "The editor says that eleven coaches have come to breathe the air."
      },
      {
        "id": "c-03",
        "text": "The paper says that nobody has died since Pancake Day."
      },
      {
        "id": "c-04",
        "text": "The personal column says that the heron flies at six."
      },
      {
        "id": "c-05",
        "text": "The petty cash book says that an undertaker pays £5 a week to keep something out of the paper."
      },
      {
        "id": "c-06",
        "text": "The sign-in log shows somebody at work at three in the morning."
      },
      {
        "id": "c-07",
        "text": "The staff chart says that people with candles stand outside a window in Chapel Row."
      },
      {
        "id": "c-08",
        "text": "The stars told Capricorns to mind the chimney."
      },
      {
        "id": "c-09",
        "text": "The supplier says that Evensheet is trusted in 1,400 places."
      },
      {
        "id": "c-10",
        "text": "The supplier says that every notice in by noon on Tuesday is dealt with before Thursday."
      },
      {
        "id": "c-11",
        "text": "The supplier says that every notice is printed in full, for everybody to read."
      },
      {
        "id": "c-12",
        "text": "The supplier says that every page is copied at midnight."
      },
      {
        "id": "c-13",
        "text": "The supplier says that if Evensheet stops, one sheet can be set by hand."
      },
      {
        "id": "c-14",
        "text": "The supplier says that it never sees a card number."
      },
      {
        "id": "c-15",
        "text": "The supplier says that nobody can read a name through a black bar."
      },
      {
        "id": "c-16",
        "text": "The supplier says that nobody outside the paper has a say in it."
      },
      {
        "id": "c-17",
        "text": "The supplier says that notices come only from the paper’s readers."
      },
      {
        "id": "c-18",
        "text": "The supplier says that only named people with a code can sign in."
      },
      {
        "id": "c-19",
        "text": "The supplier says that there is nothing more to pay on leaving."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Somebody is holding séances in Chapel Row, before it gets light."
      },
      {
        "id": "e-02",
        "text": "Somebody is paying to keep a death out of the paper."
      },
      {
        "id": "e-03",
        "text": "Somebody is using the personal column to run a gang of smugglers."
      },
      {
        "id": "e-04",
        "text": "Somebody knew about a chimney fire before it happened."
      },
      {
        "id": "e-05",
        "text": "Somebody signs in at night and takes the deaths off the page."
      },
      {
        "id": "e-06",
        "text": "The crossword clues are changed at the printer’s, because the page does not fit."
      },
      {
        "id": "e-07",
        "text": "The crossword clues are changed by Evensheet itself, whenever it finds an unkind word."
      },
      {
        "id": "e-08",
        "text": "The crossword clues are changed by the man who writes them, because he wants a marina."
      },
      {
        "id": "e-09",
        "text": "The crossword clues are changed for a marina company, which owns most of the supplier."
      },
      {
        "id": "e-10",
        "text": "The crossword clues are changed for the editor, in return for a lunch."
      },
      {
        "id": "e-11",
        "text": "The death notices are held back by the editor, because good news sells more papers."
      },
      {
        "id": "e-12",
        "text": "The death notices are lost on the way from the undertaker, who sends them on the wrong day."
      },
      {
        "id": "e-13",
        "text": "The death notices are printed, but on a page that is left out of the paper."
      },
      {
        "id": "e-14",
        "text": "The death notices are taken out by the council, to bring in the coaches."
      },
      {
        "id": "e-15",
        "text": "The death notices have stopped coming, because people now read them in a window instead."
      },
      {
        "id": "e-16",
        "text": "The death notices still come in, and Evensheet puts them in a tray for unkind words without telling anybody."
      },
      {
        "id": "e-17",
        "text": "The false notices on page 14 were made up by Evensheet to fill a short column."
      },
      {
        "id": "e-18",
        "text": "The false notices on page 14 were meant for another town, and were put in the wrong paper."
      },
      {
        "id": "e-19",
        "text": "The false notices on page 14 were old ones, put back from a midnight copy."
      },
      {
        "id": "e-20",
        "text": "The false notices on page 14 were sent in as a joke by Nether Bumstead."
      },
      {
        "id": "e-21",
        "text": "The false notices on page 14 were typed with the wrong address at the counter."
      },
      {
        "id": "e-22",
        "text": "The hand-set sheet can be made, but it would take longer than a day."
      },
      {
        "id": "e-23",
        "text": "The hand-set sheet cannot be made, because Agnes has been sold as well."
      },
      {
        "id": "e-24",
        "text": "The hand-set sheet cannot be made, because the compositor has forgotten how."
      },
      {
        "id": "e-25",
        "text": "The hand-set sheet cannot be made, because the metal letters have been sold and only a few e’s are left."
      },
      {
        "id": "e-26",
        "text": "The hand-set sheet has never been tested by anybody."
      },
      {
        "id": "e-27",
        "text": "The line below the crossword is a mark left by the press, which needs cleaning."
      },
      {
        "id": "e-28",
        "text": "The line below the crossword is the planning notice, made small on purpose by a marina company."
      },
      {
        "id": "e-29",
        "text": "The line below the crossword is the planning notice, made smaller and smaller because Evensheet has no smallest size."
      },
      {
        "id": "e-30",
        "text": "The line below the crossword is there to fill a hole at the bottom of the page."
      },
      {
        "id": "e-31",
        "text": "The line below the crossword is what is left of the deaths, after they were cut out."
      },
      {
        "id": "e-32",
        "text": "The names in Dear Marjorie are passed on by whoever answers the letters at night."
      },
      {
        "id": "e-33",
        "text": "The names in Dear Marjorie are sold by the supplier to a firm that makes marmalade."
      },
      {
        "id": "e-34",
        "text": "The names in Dear Marjorie are still there under the black bars, and the talking edition reads them out."
      },
      {
        "id": "e-35",
        "text": "The names in Dear Marjorie can be seen if the page is held up to a window."
      },
      {
        "id": "e-36",
        "text": "The names in Dear Marjorie were left off the list of names to be covered."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A bishop could write to complain about the crossword again."
      },
      {
        "id": "m-02",
        "text": "A mayor could be hit by another wall."
      },
      {
        "id": "m-03",
        "text": "A person could be buried without their friends being told."
      },
      {
        "id": "m-04",
        "text": "A person who asked for advice in private could be recognised by the whole town."
      },
      {
        "id": "m-05",
        "text": "A wooden building could be set on fire by a candle."
      },
      {
        "id": "m-06",
        "text": "An ill person could take a prescription to a chemist that is not there."
      },
      {
        "id": "m-07",
        "text": "An undertaker could be asked to leave the golf club."
      },
      {
        "id": "m-08",
        "text": "Card numbers could be stolen from the till."
      },
      {
        "id": "m-09",
        "text": "Coach parties could stop coming when the air changes."
      },
      {
        "id": "m-10",
        "text": "People could lose their chance to object to a plan, because none of them could read about it."
      },
      {
        "id": "m-11",
        "text": "Readers could be sold a scheme without being told who is behind it."
      },
      {
        "id": "m-12",
        "text": "Smugglers could be warned that the police are coming."
      },
      {
        "id": "m-13",
        "text": "The editor could be left with four hundred tea towels."
      },
      {
        "id": "m-14",
        "text": "The old computer could overheat under its tea cosy."
      },
      {
        "id": "m-15",
        "text": "The paper could have to pay a large sum in order to leave."
      },
      {
        "id": "m-16",
        "text": "The paper could miss a Thursday, for the first time since 1851."
      },
      {
        "id": "m-17",
        "text": "The printer could be sent the same page twice."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A name is taken out of the page altogether before the page is sent anywhere. We prove it by listening to the talking edition, all the way through."
    },
    {
      "id": "k-02",
      "text": "Death never goes into Later. Anything else that is held is printed on paper and handed to Dorcas Whybrow within the hour. Before anybody signs, the 38 notices are put through again and she counts them on the page."
    },
    {
      "id": "k-03",
      "text": "Evensheet does its best to treat every notice with respect."
    },
    {
      "id": "k-04",
      "text": "No Holes is turned off today. A short column gets a drawing of a hat, as it always did."
    },
    {
      "id": "k-05",
      "text": "Nothing is printed smaller than seven point. What does not fit is sent back to a person. The council is told today that its notice could not be read."
    },
    {
      "id": "k-06",
      "text": "Quoinhurst sends flowers to anybody who has been upset, up to £20 each."
    },
    {
      "id": "k-07",
      "text": "The old computer stays until Quoinhurst has bought back enough metal letters for a full sheet, and Mr Catchpole has set that week’s front page by hand, with the letter e in it."
    },
    {
      "id": "k-08",
      "text": "The police read the personal column every week, before it is printed."
    }
  ],
  "deskObject": {
    "id": "obj-01",
    "art": "jar",
    "code": "JAR",
    "name": "jar of marmalade",
    "note": "Handed in at the counter by “Worried”, who would like to know who to thank.",
    "replies": {
      "person-01": "Is that for us? People do leave me things. That’s the first one that isn’t a tea towel.",
      "person-02": "Not one of mine, dear. I’d have used raffia.",
      "person-03": "Not one of mine. I never put a name on anything until I am sure.",
      "person-04": "I never set those. That’s a whole label, and I can’t read a word of it, either way up.",
      "person-05": "That’s the bottom A off the Methodists’ upright. I never could throw a string away. Is it empty? No? Then she didn’t care for it. Leave it with me. I’ll try her with the lemon.",
      "person-06": "That isn’t string. That’s wire, with more wire round it. Somebody has strong thumbs.",
      "person-07": "I know those bumps. I put them on lift buttons, so that you can find your floor with a finger. I only know the ones up to six."
    },
    "keptBy": "person-05"
  },
  "midweek": {
    "kind": "late_file",
    "requestId": "req-03",
    "email": {
      "subject": "There is another file",
      "body": [
        "Ms Tolliver has come across a file that is not on the list we gave you. It is called Later. She has not looked inside, and she would have to print it.",
        "You can ask for it from now on, and it takes one slot, like the others. If you would sooner get on with something else, nothing changes."
      ]
    }
  },
  "asksForLine": true,
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G5DQWOEGjmevTOhp0DKeO7YYuAXhAvt6llywTBSeBpLa8+jAdcxTq3fTXIx9oQLWW6cwpEjYB/or5wzN7IzHFkKP/gGJQdR3uwrqacwl3SLuD7Ms7JGxOvbzmmAwxFXr1/NmumjsbYF6xjMbQPhVIW+TYqtN5XS8L+cD7tVB1B1BLuY798zoEXF65n/z8IBNrb6abvI4WXmoY8snUjhw1ZWlYp4jm1zITd3m6hcnXKBtjTKubxMwuHVxGqbTJi2pISHpBu5fmxD4QdFOQgPXoMhZjS6qk7M49PGZJlKmrimhoF2tTt5r51z0XchP2w+nWIQoqEvaE8dk0AW50ibKfzc0zQDQQtYP59C0YcliojvGEeEpace/Qq9YxHCUm0vTl/t4lF2BPmZuwgnQ1SQ+AuquSflw4D7+a8/EvdBAxw4GN9NAhJnNIq9CilBgCZ06ti+PcNxtjHKabottSZRUlt6/b5843GGRM8pHlkTwTbkmvhu3adBlzCbSX7r5cYh5eT7/C68Y3FnkSuZj1jDUOcEqxyrKWLg9vZ6ebhbxeNT4of6eM99UkUzJas5Lt1DIaJme+m/reNAxwVvr9nbVARAt5Ta2GttUpF2pP8YLu1TYFZwiqnOzIaRx2Gt72nLNoahpsXPKB4tAmHTZYuMHl0DEMJB61g/iJIQ12MpP+mMbFPxs4Rb6fv9E3A31I4YXwhiMGZ0CllefSYhsUPMXjpOPPbFo+FLGc8d0mBWlFgozggHIlbw+/mvPkL3gQJN6LhLmYeiJEEvPQ6tMwH25P/dyg+CwbeVmqga6aVHYTNrG5nqLMOhMwUb2M/9IpEiFIo5DtnjwIcE31gOP2UjAEQV6vi/bVdgR3U6zW5s0yQXJHpo2+0iIOKVmrnIKgHDdlZF/ilv3UPxtrGLWZ7c8mGmICoYq0yzMbNUP6+JanRBQLa0eq3LTNAl46WriH5M02Dm1Huqbo3ToabBiMsbi+IyJBIlGm1vjeIVh+ULyR5NEjBihbooju0HUVfzPYsITNxDgHOAf2vf7AOx49DKCP+4Y2AHsUupP70WIWHyDEt+35mywXZha8kP3TMxUsQLXf58UpF3oNqYfhyzY2OTHZkYvp23ZQOhK2n+jXMhhTRL6V7cZ8Ti90oJLqgBZyUDmrvpLh3XICeF6m2P/CbA1gS6PC6986A3Nd9YD/9kNlAwRYsoXwxnhQS1q91vfZLwRtR67I9tU+XGtQp5TY8Rw1YXxSpp381TU4YFejgf+DeyR9ALuR4d8/DFxG+KzRtFgHRyoR+t60wDYcUVKizrv6fQIzG/OEvYtrWSBeh6Ddp3R4WS4atsejkiJIIBPgw+WOdU94D+TPsIsxUyl7w6HFhoZ5BikB+4CugXorPQ6kme/KIwZ/QKST55d4WCI71bfg79o2EDJYv4v72zMCLECzmqbLJl5gRbnJ4dA7b19w2IqPu8M+BnNC/5P22SUEZFPzxufJPRwtS6CB6ppCexV3s6WJ5pgmHnFL8ojjxWwIdR+yiu3MMUM8Z7qM//ZbcQQESL6H9pI5AHpcvZK/jjxNZASxh+vGLhlAUeDA1LdfdCk7DuDUsMY5EVtcpdO2+mMbNxfljqSbfkU3Ruuj3qAHUUhGDvqX7sAzE3ZXpYXuz31cIG+xm+mcBBRsVNPhg/csJRdmS/KX/sYmEH9fq8H21jIKKF/0mvPbMUJ8JNz9183eKEJ0W6WEs5I5GHUMpYT+0ipId0ftk+fQYhUQc8T/4arIKwAyUaKQ58glXyzDQWPSxyQSNF6zhPDANXIKsjd5yvLReB1wVvHQ5ZoqTnJOqpThzRcQLwbrnOzOU2EGPqG9wfLdIAV/Uf/IoZNgQ3FWqKvszXZXRwu80q37QyBCBgb5i6iFewAvAPqrvY4kGW9Ko4b/wCQTZxf42KK7VTdiY0+2neCWOxF9T6XR+8kgCyZWoJu02S4IbAKz5dO2WBZKeky80uLYPgY4X6XM8tU+H3EIr4Hk2T1VY1jZ5oT3LT5VImu6k7DLOhdjVqSVocsuA3wep4LxzDcNfi+T55bXijcNd1m/nviSMRhiRaWEsYQ/RGUWvpP8xyEfPzeSrabu1CFVIwTy07DIPx9FRbLdvPlqGiUf8ZmmlXg6UTSG1sfrkWpQOhK7w6qbIV42A/PE5plsWX0O+9eumFIiQnq0+8yg5X5UdUeilPffLRVoUKjAspwABXkJoYv2uhNkGEtB+4PrkjsRcUv4kvTNNQk/SK2c99coDylcrNq7skJ0bCpasdj7wnAbe1z2mOKBBxpkUL2f5tRmSSET+v+d8FENHH4Cr5fz2yxcOkv9l6PSMBNwS7u96Z5zV2tUwvaCoS0vDDhIt4Tj0DxVJgPuzaPPLwxBWqfPpvJ3CypknuDHlogGTjpXroDz0zYXZUWuj72cYCxxRq6d+pU2AwY2w7fw4t4vWHtY/N/z1jJRY0/hq+7XOg1wTKXJ4co/b1MxxYHK9c0sUmJYuoD9mHMRLVr9le3dLBdoda3XuJhffQQytryS589oBnVNoZf4nHxSIxPkkuHQHQlvC++5uL8DI1pUGujAxZ50FWdCtJf/zTUIcEjg0rzgJRkpQKyek6FEdm9vSeKQ88VwDHdWotHtzyVfdkOhmrTLMxs1VrLznvBSEg9pW/iF89U0XDpL/Zej0jATcEu7vemec1dmVdW+wuVmZllyUby/9MxwQk0TqNOzkjZSOhyJwb7MLRJ2N93xg83FNUAiEJiZ8dd4BnRDsY36imIJcljtjOjcJloQPMK35vObFg13RbSe65R2HmIBoN/1yi0bYA2zj7XSO2YWIpeNhLvDeAV/Xrud75hzEVwN/ZbwxzESLwaSjqDJXnwHJObw2ezXJh9zWqHY+ddsBWResor7niMIbkz1ke6/X3xXR0W2i/bVdhlxEPTU48M0FXpV4NLF7xZebQTw14bgBzUoKF/zyr/GY00wFPSVvZNsDzQV6tK2yW1bOFLopNH8FQBbKQ+ow6GSc1BxBuPB8ZFtRC4Kt8S+kTlFMRiasZTmd2cLMg/w2rLbY0s7QfzTo5NkBjkN+Z2sn3dOODKCo9rUm2tANBCywayfKEcjDu3D+5dxRW4F/t6llyZIRH7Ap7ao5h8lPhS8mvPcdEsudamaptIpGXENr4js0Xr088z5i4T+QNjvOBCZm/bScR9uTLqE7cwnWC1Tu9Xx1Vt2BD+tpJyumCYecUvyjPfaKRIhS66HqNA7GXVKsJG6v108V0VEv8Lr1zNQaFq9gvnJM0FrTqeRvtwsCmwVsY6Zo0ByYCQZ7trz0jQadhrsiq7HMxBrAPLPoYF+G3pXrvOA8g0/MUAAscKknS9CLhSMsa36BERrGO3Z/Yx8V19n6+6N+z9oCGpXpYWyhXAMflS1wfbaNAcoTqGZvMA7Qnt2x+KW3Yo9DWoSo5702zYSMVuuk/vVYEQ8UKSP6to0HwQqkq3w+M4nVDBEv4rm3SVTNnqapKTGeU05Xezet454ckJjmpTaqYB0UHIB7N/ohmdOLQO717GFLkU9HuXX5osFPgBm9ujXoNxjRT1P48u0nW4FMArrkriLdkE+QOXVt6YDIlV5d4bOut4zEXsQ4tTFxCRBcUm2gf3RPlx+UKyO1rpeN2V+G62W95Y1EXYYt5/ogSUWYgKmkeCNPwZ4R/r5hqQXBR47VrCXtt8rGn1E/8zHzjMKbV/+m+PZaRpkGsL7lbpkLAltVfKC+NpyG3lEopXkzWYWZx6ghfmJJQN9M5+wlsrOexF9V/aH99cqEzFFtcHs0i0YbRrvgaXOYAkePMfkprCZLBdwWbSGss83AixVrpPigGRcZkKpnfDReCwoC+zGjqqXdQImBv3eut9hWyxR79Og9QMpIR6lkOPeFClSDqu/2+nWPQEwSLqd5NRsFWlav8LpzDFDPGe6lbqlW38ABF2zm7jcORJwVqHW8NhhFXdD4pj/xCgOKV6sn4H9EmpZJhmgmfHdNw19TbiVrpsaXWIS/NPknWpLOQC+psf9R1ReOQ76lqaEcgIoDvPAo8hvVC9Y7sOvkGsRMg6b48DlZmZZZgjj2+CPZVo6E6jRsJI2Uzgc+M/4mGRPameLstuGzmpTNULnwL2eehIgHeyRrpJgRDxQ/M2kxXBIVH+S87W7ljJLIhT83faJZVx8EfXdqoAsTycArNmggHY0F2CCyZqrkHpeNFTvx7XGYFgjDf2Csp1zBDwJ69mg0wYiXSf0/tmumjtGIxKiyKOTYENoD/TP+I5iTzALsdKj+0MgQQYG+Yaoi3sALwf62rPIc1QyVvPcvJhvGDkG74rH4RJKKChLsJf/3yMaYRrsqq7FcU0rUvjNtvBwS3FHuOSatVEqC2lQuYb/xjpQIhSWg+7FfytjRrCR/89pAmNJluSCvjA+HmwYtJninz4RcEW/z6H2MkJgUbiJ74k3A3k9k/GZ3Yo1DWxbtZW/xjAXZQysiPjONkhrRL6Z/ZUxFRs20vjg85sgHWZBtZr8mCIGYwGnk+nNOg04Db2H8YIzYlM82IuB6II+HWQQq5r9lj0JdVW6lPGIPxppHKea9ppQfAJ3sKKeotU3F35WvJ+4kR8OId1GfuzXMQn+qUjC7bNdZFdNRK+NuMY+FT9GqpfogGEAcULim/GUKRVtFSB6arVFeWF4Wq4aEit8X3NWstH/zmEbb0boivzIfAp9S7n9lr4XBhh+Q6uG5Z5/PH1CuYnzgR0Tb1uqkezYaQJnVMKzmblkKB5hWaeF9Z87DGURv4Ti0CgGKFC1gPmJNwd9P93j19PDLwo40FZs/cc1lJGx78HLziMcPl2+3P7dIw5WOsS37OvIYhF8FrOQ/9U5HyxWqIvugjwWcQ24jPTGdDYnONKWj7vVPQBzEOvDuNI0DXVJrMbrxn4SZEqs1fXfU3gDeeSek+vKJg89Wruf/sVsFmRRssLh0CACPF29h7qiQXEOCgqPiurXM1B5U7Wf/cUkEj9Oo4y+wz8VfUGnlNYxsItjZVWn2ObZcB4yWrOF+MQzX3ZOqZ3xT9z0OQI4Fm+6WA0Efkb4hv7Vfxp9V6eJ780mRmFAsZ3/XsnoIlvY99A1xNYdZ1S+1vHMPh1zQS5hHJNmA2Za9Jn0xiYHOiHW4pKE2ikLdkazlLOSLRh1SbPBzcMvB2hVoY+llQ8PBTrTt+Xk32I6d1Kj0bL9IBRiUqma49ZoCWZCqIy1xjVhHXDSko/p23gceUS2kf2WJQRgVf+P9og2EWFY5dXj1FIzGSPkoprmmDNWclCq2PDePkF1WqqO4dAzTW9GuIf4uVdpWwRLtYa4xj4VP1C3jrHbIBI/SaSOsJQeEylBqp/Wo1FnYXgbsZn70nCdkqSYnuLEo/+bDuif+sl8GXBNqvqW8FUBBnJHrpfykDYGNBazieLAKhVnCLeArdQoESJU0+WVpWQoHmdW8oHi0DwfNlCujvTLZhZgX6DDvP09Bzo12/GHwcYoQm9XpJW/1zUGZVXtwevOJ0hrWqmZ+8EjERMhkPXo69YnHDJeuYyy0DMQflKk06bDJho0fqiI+84/b1Md2IaI6IIxATZDq5v02nEbYEirj+zPfhJiTum358hCMz44veqP7Zg0GWJYu47zkSQIbBHmtuDbdA5wTKeJur5SdFdQRbeGuMY+FT9XvJ/lwzNBcEji0L75LA5qXe7agbpEfyRrG66R4cJ+X0ZQs9HpxSgLaVDolvXJfANgUa62kb9CAwJvAqya85ArF3kWpYP2xDMVLAif1P7JLRFnVJb9n6MsIxVlGLuFsN5yCnNCuY31k2YDZlr0nvPEMAB1Msqwn8XZexZ3ErOI7945H38MqJWxhhYAd0ftk+fQYg0XIJD+6qraYgxgV6nTss8/BWQBtZfv0DwHOUi1jv3WengSPdKXyvLMeBtiHv2PtM1zBWUD5cTEmnxYL0igge7fFClSBK2tlefcflZSU7Ob/ZEeBGJLp4zv0jFPMAu7i+miAiNFEmuph/mQbFJrW72E4o5tQ3xKo4Hz5CwOfXym2MzxUzo1Pxnu2vfAORt3VrWU3MAzC09G6sS2yHFaIQD2tJq9RwUJb3K5gOL5O1AiFLzBsZV9SiBJvZfozD0UYFbT0pyjByYaa1WCl+LLGxxlE/a63JNkA2tdsZ3oyDcOfxff5LLSwz8HdlGzoP7ALD91X+PbxPtuSn9Xrpn5wSMYGjbx+/DD1jIZcUKAnuDMHxV/A/uk245qEn1GuYX8yjV5F3KNxoLyxTBQOhK2n+jXMhgjG/2O6882ViEeqobk/EN9EyOtpZWggnAmQh3+2vXCKjJ0XaWD/NszAm5QnIa47BFAJQpuiM+pgnRcPVGrkMLZIwJ+UqeP8cY0KGxNttjM8WR/YSpYrZb03zQafEy/kODINQYqAqGQ4Mg7G3xWo7rTsVkASnpUuZv60T0bdF+llaHOOUZmSaqVoNUnWHdJ07ORpSFqC3BXppPzyzccNB3ujejUIw5hVruC+PswA2k53bLNhuIyBXAI9pXp1yoPMVyghvqGKxs+R6iS/ZU2FVYn2PKk/touE3tYt9/33D8FZU6v3+fRaBdgDbWauYIpeVM5w8SC+tIoF3hD/4b3ljQaZFOmxu7NKgBoTumB6ttCMxkk5LqJ69YmE3QR8NS02CERYFyysO3fJwJyC+/A0r9UeE0EXrOH69d2AHpdqJr0jDYEbUPimOzbIBV6UKbagrtRYyRkVKCX9s9wCH1NupWsyi8QcQzorf3VKBA4TbTz07hYERl+Sree8sN/EXlY8YTkwC1GdUCx1PnULAwiW8T23PclJB8iT7qT4tpyDH5UtcHt1jAHJhz4z+nCEgZqJJGq1eWKNQN1V/aR8dZ4FzFftZP6wzZIcFG1iKnBLVoXc8Dl7fzaNh0yQb+N4MF2EH5E4Y/j0DsRekywyfHDLndTMdWLn++COVJ6Wamb9tFxHGRTrInshH4VY1jphu3XUzMfMeS+k+fLN1Z8WqaM88M/QWxev8L80SEOdAm6jLq+VnEbUEL3wu/aPxN3Eo29sesFMU0GsprxwCgffUbinIOhRH9heBvqueDCORx+XfbIpY9hL2NQu5H6zDBJcUOu99O9QhceO0C90v3VLwY4RbSP9NM6RipprIDk3yUQcRqDu8H+bCxSIlm8krCMYFE4EZiJ5J82A3hbps39xSYNOjjW9ZPXii8NOFm4n+iSLx54T6nB+c8wBW0UpZ3n0S4fVjrEraTG2jATZFm5nPeYJBRtRbLf8sotXnhIqJ3w0Ck2EjzYkY63gjkcchCrmv2WIQ1xRK2VoswxVGNTvdXx0llkUDbkqZTszCAXc0vyjP7QOEFyXr+RqMk8DGgJvJa6u1JpV0BF+5Xxxj5Qa1q9m7GEABNrT6GE+5R/RCAb4q2etkR/YXgbtpD7xXAXc0v2heOBIxomUK2O+98oDHECs+XTsRcVH35RrJv53n8Ud0TxmOnEfxZjWLuGrcgmVWNUxeSVpWQ+E2tL8oH12jlYd1+owe/QMkJmW6yZsokBCn921/WWwIo6EH0SuJ/rkjsZZ0mzhPuGIBE+YYbczvESKFpz0fvw4tQ3H3oWpJf3mCYUY1GtmqbMKRNxSfyA+4IufhY5xcSE9NYxEXND/5/5z3EOZA/9yqDNKB1pWaeW5/1EfAUnt+jB2cNwBX9KoJvz+ChDOx2ijeuTZVs+BfeS87h6dAQGEIDA/INgXW8C6tS9jiVQKQuy2K2WYV5tBPTXhuMENVkmGaeA4toxEXNMv57ig3tdUkqt3uLCNQpwAqn3iqMXhuqHYLST9dt/AH1VpY3vxjMD4KhD2K3dJxEiTt72nvctPltxWauFsMs6HTZfrYzknycMbB6ghfmJJhZoM9bk2YbXdxk6QbmF7dE9P3UO+8P2yDYNbEKkmf6PMh8EIN/5qbqOYFQwRrmR29wlUzZ645a2l2UOJBn+tLmAP24DPNaKi+/LNxw0Cv2/6pYdGWJKt5Pw2ypUZV261eDfU31QO625j+fWOxh3H6aXtsUkBCFRp4/tzXQIakynm7qCW2UFV066m7aSHhU/RrCZ5MspFT9SqonqlDkUbEzijZOhVTdpb1qsjLLCP19wXfaZ6cAzGygAtdLvjy8GYFC587q0FV5If02736eHfV46RriCyMUsRDhz/JC8i2QFMg6Uztz1ITILblm8l+TWPRY0C+616dpmFm1NoM30zDkGOiLb9dfUyzwHOEem0OvdeBcxW6iP+8k1Rj59udzo2TEVViDR7veqzyoZZhakl/eYOBBhROGW9YI7Cn1BsMnhyj9kFnDegsrvyj1SdFGt0vHFcRhgSrqIosc4EiMetNn5mEV8BSWnr7LmmmhUeVGmneTHJQR2BbaH+s07AzEZ4sC29EN5GW1OqMCi6XQZLwX1hqGaYzwzBKeQ7tgsEmhBq5WY8Qo1UGJe4p77wiQaYBilkPXSYQtuQ7ze4MU5SXdDqLaUv1IXSnRM+Ib5wH8TdlLxmOnEfwhjRbvU/sgoDHEaw/2UsjYkHmNMutiywn4DNEKjlPPcIytsHO7P+MY2TytmkbzV1MM1K3xB9MrEkDxHIQGx0a2Ebkp6Bf3R+YV3WFpx1Ka0p8tyQDBr/N33wCYdbU+gi+/NJlwuD5OHtdI7ZhYim8SL9854Bn5Rq9L52CgObkWmxuHJMFR+WazV68kWZxgy5Kia8JZwC00T8Ijk3iMHIwWdmarNPAJrWvfYuKJbdVdKS7aHuNslUGxGsZr9jDUJelSnyOvaKRl7FbaSk/NSdnYoF+CK/cMkGmEa7KrX+mMbNxXljqSZfkU3S+qh3qAHUkhGf/SpzZI7Qygbodyzg3NEZhnu2f2MfFcuGNKiwPo0ekMgZf6tsttjTjtB/NOjk2QGOQj5nayad044MoKm2tSab0A0EL/Aqp8oRiUOnLzCimAEe1Wp3rOXDRRWI9Hn4fibNhB3FrKe4JgyHmlS4Zby0WgJe1+3x7XkM3gXcNiRnrvVMBNiELeT6MY0AnIBq4mi3DYRLVKomOeaQXsVOeS+k+eYMBdiH7WX88JsDm8R5J+kxXYedEaikbjsEWQfQQqvg/TZPx54Er2S+NgoDnEGsI3/0D5cYEHilYOnEjsmblKxm/3ANQ1rGuyF/tQkUyRQp4vgyC9LL3mBzdG0BlJHaxLq0LqSO0MuG6HcsoNzRGYZ6Nn9jH1XLhjfo8X6NHpPIGWPq7ydPh13Ve7bo+wpD21cu4nliT4MdSHAsIDMxXsWcFellb/CPRlhQKTB/tQnRD5Vo5ipwSofViPC/ur+3iZYYle3mrLcPxUsT66LptYtEngNqIHwz3Q2NTnZgMr01yxSYVi6gP2WNAByRP+S6s1+BGxbrNXryRZgFTmw5Nn/5X5Ucl6xk/HDIxRvW+TY05wwXSkEpdOr9B8yExQf9pKpgHRcPVvow7zccVM9CuCBroJgDDkD4NbUtwEjKXoK89q+lDRPIRWmw7WDbV1iEv/T5J1rSzkAs6bG/UdUXTl/9NDmwjAfcUW0n6ObBERmGOzZ/Y17V18WlPeVtTYjHmR2s4Ti3iYRYFTu26P+ZgBkX7eGvMs0EDo/wLCWhN4zC3ZV9oT30yxWaEO0wfvUIx8+W6Pc/doyVFYG3vPh+NUnGWZe8JbmmCIZaQGvnuvHaBdnDa+d/M42Ngc40paPt4IxHDZEt5e4xjALZA3/h+zMfgBlWemF491TMxkk5Lme7MxyF2Mfu4y22D9BdVDmg6jYPR9xCaGK+6ITeBZXCrKWuMAzEXsSuZr+2SVBeUmwyO7RIgxlUOKNnrwQdGVkVa2MssU1GjwYhZ6s1SkaJlSnl/fIfBp0S7660zK3+Ch3Q7uZtsI6EWxXv4vtxHFGT1qt1MjSIBEifdfhgr4wM1cifL2V+58AF3dV4sHD0ycBYx6miP/dNAx9Ota+FSQ3ey12V/af+ZIxAmIMsojn0jtFcVqo3OXcMQ4TPdXl96rSMVhzFqCW89Y5UXhUr5r0gj8Wew20iOaCOHMWPpeNhLvHLhdkSb2d/M+z7JhS/4DwxzAALU6mmu+UFlsVd7CllOmYOwIwWb2KttBsCmhRosLn2HQZdV25h7T2e3VXUEK0l//aIlBrWrmCsdwkDm9Kp8jp3CJcblS0n9anWHJteBusmf/TI19/TaWFrNYgEXICu5H5yD4GcVv64pzwVAUGdw74gfmQNxc4RbSC9YErDmdF/pnsziQUblvS9tz3MyMPahiz1vzeMB16EaWPod00A2FSuIiyiQEKf3bH9YTQiiwDaxK30PjdNxIxWKSS64YtDj5ErIzsx3haAjvV7qTi3i4cMl+k3+fIdgVjAaDf8csmGnta8snbzTh5FymXiIPo1j0cc1T/hveWOBgvAYuH6c1+AGVZ6Zvj11MzHyKw5tvj1jZWdFDylvnFbAJuSaOQqNcgTWlZ+8LOvlZ+V1BYosLs2jNQfF2oj7HYKQBrBrGH89EvE21M4p+aoFU3Y29PsdSy3z5fZlCz0fvAOF9ySqmKtNk0DGwCvfOH8F4QRDkO+p7/xjoWT1+lhKObfTJqTf6a7NEsBiJbxPbQpDAjF24Ypp71zTdYY1+ohPOfMgptHqaI/900DH061uPZhP81FnFe9oT30yxWeF/hjPrIJg16FITc+t0jFhpz3vjwqsswEXxC8J78wTQeaFjhiO7NaB9nRq/J+Md6eBwkl5CFu9E5CzgQkoC4+iQPakmqlPHcfh1+HL6a8MhfdhR3paiU98xyAnha8pX3wyEAbV6ih6acKUFnC7yGuOwRVkQGBvmW8cY6FT0I+r/ljDYAbAanie3dKA4pQa3alKZJN2tkXuDUsNg5DGYJ5cO64DMaZwDy3OTfMx9wTLv4kLUVSEh4Trmb++A+AGx/tc67gzxLMx/82K/ZPxxmX9jwlYclOA9LXPDMstp/SSET4MPo0jYDa0qEjO7dHAY4bJH92pSceU46U7WT+sIsF3NApKDz0gEEf12grOjHNjMSIJKt39eXYBlxVbWP5tk0HWlgrYvD1CEacUO/jMXDKGI6NMTG0MD/dFB3U7yX6MIwDm1Enor24TMEbF+9pePIQloUJObwoN+UcBp5VLeU/9kjDmUd/MDg1zMFPgX3i/emUnMDBhD5ivHVPlIzELuF9+o0D3xSq4fwlndeQHHg1tSwQ3FXf1mhmebTNxBgQZ+VrptjNkIMibO5nWtLOQC55ZWDQgYJela9lfnCJiZ9TqXOu4MWCHRNsIDiziAQcRrZ9dCzJT4aIlm8krDcPQpkVL+R7tEiC2ZZ9ID53TQGeyLSsJHL2HsGfUG/l/HTLBN1DKWA68diHGdEqI+p1DAfVj7R/ur+2isWd1Ly07DbJRdeRKCM6cxqRDZkuIz71jNwCnyXho/4wy0BcxCxnfrZNRUhQrCT7sx+AGhQpdX10l9wGHeqpY/r2zcFMFyzlfORKhNuUuaDqMwxDHhMp8L7uFcwAExDuIq40TcdehK+hP7BYRV3Q+KF/9clFWdQ7NqzpVV5d2Jep4yy3T4aZRT2kOLFYRtvRuiQ+9l8BHRQsbaHuFIJRDkO+pP10zoCbFO1r/LHfVxZU/yX/toPAGxZwvqfuWZwWVJq8NqyzTcZZV6iw7udFhBnSrGO6IV1AH810uWEwYovCn0SppH413gBcF/hj/DSYgN7RLnc78cnH1Y81rfw4tIsH2EWpJfzzHYfY0Oum/+CIB9wDb+B8MExcxdw1oqOu8w3EHlUptLw1zVMckSxkqyKIykhHqWc6d9aehg4q66p59khGX4d6Nre2CsJOx+vlqjWNR1sTLuRuqFbdRlBXL6QuNN2E3BerZv/jCgSP1Wqh+zAYVxoW6bagrtVN2BvWraQ4ZY4HmRd9p3pxzVfZwKgkfjIfAB7ArPi07VBARhiAq+X89txUDQUuIHxwDwSUE2/h+LSa08gct/0mO1kK1tvWbzW59YmEDZQ7Ink3jQWKE6miO/KJwtqItr/mYTdOgtsV7LQ8Nx4AnlJ4ZLrwzJIcVLtnanCLRUac8P/6/qXYhp3VbGK4d12BWRE4Y/n0i0MNEW9jbXWNXoXcN+Nh7vWN1w0HP2X7t81CW9CuqHwxysEfh7zrvmYRXwFJaevsuaaaFR0ULHVp4RuTSNPr4zB2idPJnL3hqvjHmBHEwiGzrrXLgBzU7aX5cUuDz0c4KH4lCxcalquj5u9EH53Kkiql+DCfF9XTrOf/8kkGnICv4z92TkaNVG1+5akXw0EfAKsnbbWNh50FriYr4MiSnkKrZv4zioQS16UqdKzKylWMwrw2rLPOxZfVb/Du+RkBjkM+Z2vnndOODKCotrUmWlANBCywa2fKEQmDu3D+5dwRW4G/96llyZLRH7AprOo5m5ad06gk/PWNwVlTq/dvIAGEXZCuJC1yjtlUyDWjY67xDcANlH/nPfCOA9kAaqI5s0sVEFVv5DxzllwG3eruNvB0DcbeUymi7bCJQ9iWuak7dwmGH1brMy4qx9rVVdFrpD71x8UPQj6kv7PbFArBO7K7t0jNW1G4MCt8VQmMCdL8suwmnIbIwz7gbyVYyIqAK2G5ME9B3RWs/md8g1GJXUC69LXwC0bdBafg6HpMApnW/6D/9M9ECJO3vbQsyskEGdB8pf+23IMflTsgunaKwt7SvjN6MZ1BHM637DGlYo4B3ZGv536xioTYgLjnLPdYBtxQb+f7PwmWExx2fnw78k0EXdB6o/3yiUeYgzxyKSOag59Q5WN5oBgTVE5h9PH65JrUEsc/Zfgxj0Nb0Crj+3GfE4vaKGQotxfZwQytuqI48EhVmRXs4y22DhBZVCjkajQOxk8QbSU//ZHf1dGT/uW8NckFTEQpdrqjjIOalShjdfQb0YrUa2Z2+MFNSgoS6uW29IjXShj9JW8lGwPNhfq0rbJbFw4Uuqu0Y0bRg9jUrST+NErG3dY89aj9TcDcE3+g+zPaRttGtL8nrwhM1ciWbySsMs6HWRU7JbgzGYMZx63hfnEPBFueJPAksvaNwc4Ubed+pI+GWMMo47rzmxKYxi23vraNwgVNvnzprCZKxZmU6KJ+90hS3xEs4zpzGVOIg/wy+XLNF8XI5XesbnLaEQ7QO/Fuut9TmRZr4rjxj8AZFOn17iYfnZQIKGkj6LMPVZjWrfY4tkpQWVQqIntx3QLc1v1lvKzE2AWVE+pzrjTOBQ/RbmFsd8pDmhI4onwlCgReUG72oW7VXMqKEbug7DFPwpgW7O46IN7XW9MvJvm2zUMYhiq84GjWApHKxf63rTANhxRUqLOu/p9DzId84S9hGsoLhjT64C7JSQadlG9mLKFcDBzEbuE78tmFmcep4j5iTwWOjfAsIDBxjdMOGa+le3XeAFwX+GAv9UvDXJY7ZPvlS4fEzjDuab35m5aYkS/kPSabCp3A7KX6dU7XC4PmZ/wzCl+FjXDxJ3pyywXZRCxnezfMglyAbCAosEqBy1TvpuizV52Hnel6pjt1Ccbfh+7i7bCJA5zS+TOqto9Hn9Go4forxEqA1Zfvs66wDkFa1er1Kv3Gjo9QvPcs8R9TysZ4J7H5x1nND4Z7tr7hmdSYgjl09H8bSRdAKzPoYAsWSIAh7qo8lNVWDZS68W0nH0WKQT8nLKTfUogTO/GoMx7QiAWlPfB5Wk6STAa/tT0jmBVZgD7w9ziG04qUrGM+ItvQFt22f+cwdh7AXdHupS/2jkAdAyyhPHSYgFqFKSSp5UQDxo2kOPs689iF2dC6t/h0DkGLFapkKbVOhFgSPyA4Y56eQFwxIyF7IIsGndE/5z3liMJYEW6lKLMNxAjHrTZ+ZhFex8gt+jBoNc8EzBQtNji2SlBb1Cyi+vbJ01oQbSWur9HMABWRa+HuMU3Az9ct4Kx2DMUegTuyuzbOAhsRuDArYhrNWA6Du+IooNyUzBR5seh0XFIJA7ql6SYcRklGvjL34sVAFsvD6jCpZJzUHEG5sHxkWxELgq6xbiROUU1GOvO3IwfaB8yDf+GoIdwJTpq7oWwi2sSOAr2wb7AZVU3JoOj1YiIP1MtH6bAqJAFK0wA4436xyZKJBaelObCYg4eMsS35arVLQx7VbXf5dklUWpArYzjjmgfekn8nf3DLjYaJJeNmbvNNhc2X7nS7N4+H2QBq47j3H4xe1mnhurfU2dQILalj+eWciJ4WqvY/tA6BCFLqcLq23QZdEz1kfu7VjAZS16ygf2cdA1CHvqU8M8qBm1Jt4b6lncnK1HyztujAScmJhmmyKabIE4gGvrT6JB1UnYS+ty4jzhYIA+qpsvyG0YOKxX1gqaIfV46UuHZrNFvUCAE/JC9iWQFMgOUv9K+dH5Wcgjq1LydO0ghHLzRuJ1qQGEO5cDsmWNAR3qR4IXLxzIRfUH0ysSQPEYjAbHRqYQfRDxQqJ773CccODLC5eX+0jQdMAzyqPrdOFF4SaTf4scpCnxe/J7wzC42Gj7Di8rvyj1SYkK+i7jCOQl4AbOD5Nx+FS1Uppnnml99UCelrZ6iiWZaMFq+neDUIkFiWqiW4dMxGW5MpsL+s1ZgWQRvrYf2wT4Vekb4kv7JMkFxSbbI8t0mGSldrZaToB43TWQbo9j+3zYLPhi3n6zELA9yW+iN9985DHsCt/eYtUREGn5NqJ7zkDMdd13xjfWBOgdhQP6b+dQsBywa5fzQmStqM21Ut4WwyCAXYlTsluneMkJpHqCC68d1DXx2x/iW0IooC2JX9oXsxzkafVXhkerSMUh3Wvfc6JUmFRg41e6oqtosHDJX8Jz63TsYf1Xhi+7DPF59XvyG5cc0Nhw+l7ef9cY5C2Ue/7vsliEFYkq6gqLaOxVhHKiR5shTYAMyt+Tbys0wE2JL8rT3wzgEcx+ug+yeIAV1W6Gbt7lddVdHS7eO/cAlUHZc+IL5yWEEaUOsgfDTPlApRq2Xk/NHfnBiG6GZ4MQ/C2EU9pDixWEWaAK8lvGNOQdxArLz06dSCh47VrfSwdUnEXdbs4mhwDECIkqxgerUPVVjGtL8nrwhM1UiefKR9dEmFHNcrY+hyC8WYB61zezbMBF5JNrgg83FNUJ+XaTQ99srVnlJoJPrhjUJd0ComKnTLQhWMpD07O/WKwtmFr+Rssw+FCxStZr2gicYNEz8nvrNNjYAONiUxLv2MBc2RLae9JYiBG5WrMb2wD8ALVKml+3eTzMYNrfqi+PRNlZ2UKDY95EiDnVWpYeoyzoJeVv1rvOgVmMDS0mwwvfAdjN3V7Wf4tgyQWxPrIv7lAsZa0e3m4SqHjdBfF6si/rTNQsyULeVrMBhHWla6Jj733wEdFCx/523FxMCelb4m+KQKAB3QrTAocAxAiJctpX5nD4UcRrZ9Zb3JTlbdV2+mr6fARc2RaSE89pmFWlN9ILyzHUWcj/d99fQxXsDa1n2kf3dLQIxTa+Yv8orBnsUpJKpwSofViPR5+H4gWIce1LwjP3VMxNjRbjf8sckEjREqMnhyjtiX3DYlsr/yzxSf0T/lPHaPUxgAbiH8pd8WC9QoIPn3mF6BD/m8NnLzHIFZFa+lLbXJQ1tTOaDqNY7AXkJoovuvhNnH0VevpT9wHYZaxK0n/rJMk8/Yq2a/dU+XG5ap4nWoV9iam4btpey0yYaYEH2kOjFMxp1UeiR+o0sCHJH+qfH8FUBDHRQvdLh1X8Cal+/mKHIK0oiSbCQrd06HnEawvzQpCEvW3ZQt9b00DwTc0jiw62dJw57UYeZ/ccxEThsyLKeydo6AWwQ7NLy1zwfZEHjzb3WKwZXUL7es+5gHkZmnee0s5kfVDBBuIawgnQlZEC13+rLJhs0Xr2Q5oIufhIkl4yPu8U3BjZEsNL5ljIEZEy2lfaIPxJ5WbvV49ZaP1A1oama98s3VmRXt9j5xiIEcx+phKjfdBpzRrnC6b5cYFdAWLSU/ZI+GXIc+tqzyjMOcgT42a/JMFByF6ue1OkSUTAoF+CM+8I8GjAC9LTgxDcaaAKtHBQ0L0s5ALT/gKQGV1gtY6qX95JlUGpTooXtyDoIYU382K/fJRRrV+bygqMNLlk4GrHboYxwVDRUuojl2igBbW61n+jgMUAgdNa9xZGId0BxX6aR/MYIF2NYiIW9nGAFMwX73qWXIxkVNsDj5ejXJzl+QpOT89E7IW1Ttbbi0WpET3Dwy/TBOXMDJNaGhv7jNAZTRraW/dgyCVFArZLLzC1WN2eU2aDbVXAVJ7Crme7dExpkdr+I99I4MWBNsqvszXZXR3T5wPa/WHUbTUK0jfyQbFJyV7yf5MFjTT1Pr5j/1zleMxeqk5G7EjsmaUikvufYMwt7V7jTtoMTPCQO6p3nyw8cd0G74pa3WBYTUkb6yLTiHFxKZvzcsoNzRGFbuKf43ioUdl/R/IKuEC8Ddhro1MTXN1h/X7iE5s0vFnEeu4u8yzQBcSPD49fFxD9Cd0a+le2SKhNiWK6T/tIrB3AUrI/60DYJVjrDt/LvySsee1O03/DdMB5+ROGK9csmGTRZtIz4gjx5AXDFgZnvzSoTYlmwnLqacwBoSrqK68AxG2lurJTx1VgxSnWJr5/rzT9MMHqknfjCJARkS+aK6c10A3Nd9ZHuuUNgEkAKoofsnHYnd1e21vjYYQVwQ7HEvtUjGClBqp/WvFxzJGlUr4jnwjUNMlC3gqzGLhFjDuiK/MguDDVLqbadv0MMA3VF+Jf6wzpcOhrzhezRPgV2eruV/tMnVzgY/vqXv35qD2pdoJOwyD0NelXsg+SfKA0oTrWd+dt1A2520vybiIo6DHwSopj6kiwZZkLhk/rHJhs+Xbnc/dpiHB891Lfr/89iD3pZ8Jfzy3YVZUSl0aSOahtiRLiM+8E/UQE/wpSZuZgDCTRDsIfq1TQlZQPlxObHPVk8BOvZoMpffTkzt+jB2Zo2RygSosink2BDZQ7+z/iOZk8wC7HTovtDIkcGd/fA/comHH5cuYL4wy9DJQSEh+vGORlsW+KZl6BVZCRlXeKV98IxEzJUs4X4xDMMJlWtkOCNKAY1br//kLVEEA9pArectoJuUl5Ts570wC0fLgi/mumcPR1nQ5b7kaEhahlnXbzW49A+HDZeosHi1ycLZk36zcjBMEJ/tDMJhITYOgw4XaOEv9QxBGJY78PiijlKbVu4jurQCx5UaZL+6v7eMA57U6fF4t0kAmNP7M+ygGRcZESyoPHReCwoct7U3rbSaEY0HP2bqIJ8HDEU/buuijsMfVCom+POX3wedf7os+eYOhdjH7eU88cpDyFaJGIRzXQEcgm0wvm5RncfBFmsh/3GdgR2XPbW0IwyCXpDtsjp1SMIehWjmJmmRDdiY02n2PrDPhtgXbLfrtxtBCRRp4vmzjkgcQDgtJe/VElbLAD00ObZMTt8RfPW2oM7VzUFrsS+nhRZIF/O45y2KisPa1e81KqdBhBzEbiE8stmEmlNp4j4iSILbj6T8dfKxS8Le1f2kf3dLQIxTeGC/tJsSEpcqI7slSsJVj3ft+jvzzYdYBa13/vWdhh4D+OC245qDmZCs4+3mAFtUSPfi53ogGJQYli60vXTJQ1tAbOD9tw7Bn4cvpDw3xZnETyhpNvjzzMPMF68nLbCIw1lHerA7NcnDnNfsJDj9AlkBVFP98Dq3SMEekH6zMr3GkN7F/rF7oR8XiUXpsvO/kAnNigX4Jyjjn0PIAj0rNH8bV1qR6matpd+PX1H+vWcvUcLGXJWt4C22zEdb0XxhO7WfxJtCK2R+ZwoVXFS0/aE+WQMEmxc8pnly3IPflC4wenaZhVnS7iJvNowFjo/x7CAzd4zTDhmvpW/0z8EdEmshPHSYhx/X6iPqXfhS1prhaek5d0kWHRZot/h1zsUeEmokeGMalI2TLiN8MZ4LAhy0ZaF9oBiQyMc/YD3wyUJcgPlvdnzfBA8BOSFso8UTi17n5HZ5olqW2AP6trL7GA6Wh2i07CTJFwtC4i/to1oMhMVEvaSqYZ0LUIeg62zyHBZMlbz37zpEFBSbuCTxuIdZzQyGZ+lz8stU2kapZnj1jJdPAC8lvHfOUl0UL+2h79YRAx+VfiXdDDGAThatIr1gSsJIlu7gK3daQZqX9Pn0vtmOBR3TLeFsoUJI00TpdG1kjZSPByJsLDyDkB+Z4S9h5SZeU46W+bEssJoQzNx7bq9wnNQM0T9zqvoHydacdzy5e6ZeFpZWL+I+9YxUWROtt/v0WgQe1n8jPvNL3Ebfpewgv6CLBdlRP+C+cUiCWUN/5XtiDIbYlfplPaaQXsRI+S9mvGYIRNkE/KZ+NVsAHJU5pbg23QAfUf1lfK5E2MSUAqylrjFPhVrWr2EscQkQXxJt4T6lCkTKVy22pe0UX5qKkyrjPqWPwt6XaTR+84zG3UM6oO41n4afU2t5dHqFRACfgKsl+XEfwJ5RaKJ5YE9A2FJq4fonCABcRrY/IS+Jy9bZlG21v7QJlh4VKmFod4oGyoS9oLs3TwNdDffss3Q2C4HNBCkn+rGPQUzFpq6xIQmWSkZvcy6l25YH2OEuvS6jmAlT2utor6aNBBvSqaN6dcmGjYXh8vxk2I7A2CCxsa5xmlKO0DvyrqacwgwGfKWs5l8WC9Y+M2vygcnUnvmrsq6lSJHJx3+2vKBdUxxDvbApJwwXSUEpdKj9B8yExQd9pKpgHRcPVvowrzccVI9CuCBroBgDDkC4NbUtwAhKXoL9Nq+lDlPJRWmwLyDbV1vEvnT5J1kS0gO+OaBv1oNGX5R+sjNkjtCKhuh3bmDAkogTLuW/9UsE0xbxOGRoy08HiAC8KL42nIKY12pweDdKRRtHqCF+Yk+B24i3/XX18siEThGvpHrkjEQMUm3hO3fNgB3Wqrc7NkxH1YgxPj0+ZdiF3xT8Iz63TMFLEiy3/XHPF52VPyB9Mw+NhI+08Sa6cs2BnNU/532lhALb0SsyKLpORpoT+mc8ZpFZxk7qOqP6t0gEzwfs5bykR4EdF2jjKj9NRl/QaWN9rMTYwNNRrfC89w5B2wSsJnmgmEjalLih/CUf00pc6eYhKZRZX0qareX+9g4CmBLotH4zi4UJlagm7TAOR10Tvr6lqRDARhoArGctsA+AGwWoY34zDoIdgT+lePYaQZtVtKzhL8hJ1tjS/Kc9cg3FHpUvpivnxIKbR63gvHEOgx/Jcewm8HeLwdqEr+ev/c2EX1Fsom/0ScGahSrlfvGNlZWMdX05f/IJ1h8U7GN/sF2FHpEs4bkzSwHNEW9mrXNNHNTOdnEnvPHMQA2Xr6f/ZhxO2lEscb2wDtUeVm6gaLZV34Ve+SinqLQMxIwWr6d4NQiQXJSp47knjGPnLCmzrqhW3kUTAqzg/ySJB9zXr2SsdkvBXpU4pz20W0ebFuhktjzY3gkYl7ii/PCcApiGKOf+MgtX2BNvYy0xDJJYUq/tp6/RQoDdUX4k/jUfwVqWaWJocB/CG1ct5fonCgXbU/Cs5H3JysPIky6l+SfNhFyEaKO9Z8oB21a9Izy0HtCUyKT+YSEy3sUfUCv0PjdNxIxQq6V9sUnRj59udz51DEJEzeQ/uqq3i4dZFO+3//ROAR4RLLTpsMmGjRFucniwyk2Bz/YxIvoyjkfc1T/hveWIg14AaiO+4Z+O2Mcj4fr3ldqUCOsr9v02TxWZ16h2PHeJQ9mH7KNqMo1BnkJoYr/9lx8EwRJtI/oxyIVbRK5hbHbJA1zCOK89tFtDGxHsZWY80d/aypVp532xXAeMkyzgviBNRAmUqmN540vAXpXtvLTvlgQSnlH+Ib+1X8ddlPxm+nOfwVqR7GH6M9pHHYUlsSZuyY/CSJMt4Xk2jZYeUS+we7IKEJqX7eG6dl1FXMi27CWhNozDWxdsYL+wjBWfkrhgL/WKw97W6PQqdQsHlY6xLfn69YnWHBXs5SyyDMDakSii+rbZl5aQrObtco7ZVMxxI+P/4IwG3sQq524wiMVIUirxvXBKhwtSKGQottVcB8iqr6IrJp+VHxWpJ3y5iUVaR38wNrbIQ95R/WR7r9ffFdMS6jC/d4zBnpc+JNzLNgSMQaWgPvGKFxgRuKb1rBRZWAqUqzY/cMiX2VRuJXj1mEedUmhkPONOgZnAq7+lvBYEAJ+UKvS9NE8GTYWkMztwDsfIkC/h63eOxp3Xd7n0L4qag91V/zWw9c3WGFQv8H22icQYVCzzejBMA80dJ+ylsfJPhJsV7Kz7NR6TEpX44LswAQdcFe5lebbYEBUA+K1qKjJJxlhWb7dqJoGA2NVpJzyjmgccU69nObHemIbNZeJj+/DNFJ6VauG/cQiTHZErYOi3DYRLV6olunPRj9QNqqu2+zXMBl0RvKV99UpQXJKtIeoyjwMaAmhiv+kVjAAQVi+wv3cOQV4WviZ94w1CXpL4oT70jlSKxngnIS8XTU+Owq/pb6UMwx0arOQ/84vXTwAmpv3wioMZw769JazVhEZfgKsmv/DfxtrFrmD9oErDmcIrpX92TtVZV/C4NC1JSkQIlm0gvXNchk2QriO8ZNmA2Za9Jn0zHUWfyXHsIDF2XsNdlf2hPfTLFZ4WOGC8NMuDD5aooip0yMTGn2S6qjxmSscMAzyuaeaelN4SLWT44ByXEBFrozwgjt1AT/El8i3gDYbZUTuwaqAEB5kQP3coM4xF2Qe5dfh1ld6HQeluI/L3HBMMlz/yaCTYENkSa+G7dA3CExIp5bTshEqVUEH69u6nnQZckK5leX8IBNrb6bKpJYgUTgE4NbUslN0YXpPo5r+0xETZnu6kOXMER50VoGa549mMkgO+PeQs1IUHnpAtJfX3Cs3bl+1ie/COjZjWqq96c9rT1lnmrGRtCcvC3ZZsJr1/j4MX1y8gOLLFgN6Sp2J74tvOUd6kfyez883C3BduZS9iHoeeEupw7OEKwVuVa6Iq49gFxM32eLpqJdgG2FQlor82yIYY0/jxaTlHlw4D7+a8/EvdBAxw4GN9NAhO3IS5dDf4H8/Qgzv0KCEfBd+WpqA4NlXZxUwq7iC1t0qAjIF8Kj60CIPaFGhwunQME14XLDC/r9feRBBRLiHuNMkFT9CvYT3wzMMekLinPGUPxltQKGf1qFZZG95G6Cd9NkiGjJduIXp0ygRYQKhkODCfA96ULf3n/BEERprTrGX5JAwADhZpYTk038SakGskKDMKAd2Q5bhlbslPhJtVqGe+c8hWjoToIjq2ioLYFG7ic7MNBF1OJGq1ezDPAoiEr+Ev9o5BTFEoJHvwywNehSrk/zHYi4eJsLk4OvCMVh9Q6Tf/d52F2VXpNOmwyYaNFm0jLXGKHcVJJePj/7SK1JiWLrS68YwD2QBuYnwiD8HLVCmm+WaV2BQI6yv2+PfIBN1UreW4pEgAHJLtcyqknYEcVm0ge6EVnEES0T52Lr/MxR2R7XMsc1hAnNTp8j62ygPKVutjtaxRX5obhuj2P/XIhZ8WfjRztQ1X3ZHp474yHwdZ1ep4tOkXw0ZO1K5lfOcfxN2UvGY6cR/AGtas9T51CgBIlPFs4WkLSQcIlGm1vTWNlh4XrjB8t4/Qn9Wu8313XUVeyWdstuGzy0LfFe4k/r1KhlkXLLDpf05Sm1buI7q0AseVGmS8+vplnNBMBryj/vWHxV/A/ukpMZ5Rzld7d23jnhyQmmalNqpgHRQcgHm3+iGZ04tA7vXu4UuRT0elNmg305jHDaqq4/r1zxUKh2Ul+PDbDVpSrSR7N8tHjAJs43vpBN+ElMKuI7t1yVQeV2q1uXEJEFsR6+NvtUjD35QsNbWsl5zJG9aoZCywTEMMkujluvEMgtjRuic7Y0UCHlUv+SXsVsBSlZDqpv40SxcOkv9l6PSMBNwS7u96Z5zV2tUwvaCoS0vDDhIt4Tj0DxVJgbuzaPPLwxBWqfPpvJ3CyphnuDHk4gGTjpXroDz0zYXZUWuj72cYDx2Ue2a4ME2HwRzwOLw+ZsrFjJ+sZPk3SQVbU2kHQY7O15jQq6N5oI1eFMd2IqO+tsrXDZjt5e43jAIIUO6g+yIKhthWOmB6ttCMwQ/oeqL48g3BDBUvJ3hn24cLUTkkefLJg55YLHAoPRXfxQJGOvAtJAmGXF7vIWzlhpDexTyxe6Ef15UGeCfjqNcdmprT6uX/JRqXVpZuofp0yUeakfos/XfNQd0Ufr+kqMXU1s7Tb7S4tg6UmtDoZztyDoU4KhHh62NeUUiSd7ygrI3ZFl/FKnU49AnCnVUhYWjhWQGZ13536mLeUBqP93Zk9eIYTk6VuTFssJpRjNx7cP63jIEf1qsiODaLFhMcfG38PjaJh0yRrGP98p2A2lRro3yxyxefVn8gPuCFHkFNdqGj+mOeAV/RLfS+ZYjCWxArY2iyTwbeEjpme3ZV39QOaG9iPLZIhNiTPza6+xgQ3FNqY3unG42ZwumivWhQDJNBl6zh7jROgV6QfiX48lhAndHrI/70G0aZkfijp62EHpleFKsmbLVPxJiWbiIro1jDWlXvJvnj2YyTnn48sLpGhRbLwD00PKBZl9oBuPOrYM7VzsFrsS7nmVXZguPvoDmdGhXIFHiwb3PYk80bJG8rZ0qB2la9te+/T0HOjvS/tfTwjRCb0C/hPrBeAJ5SeGC7ckxG2lbv5ip0SseVj3f46T9ySsMdxakl/3LM1FvTbSa9YxoOH1DuMn61y42BDjYxJnuxT8XZUS6lrjCOQlsD/3KoMk6EGhY68/5mFBhHzrm8Mq3lHAEf0qmneWTdjpaZOSLuIh5HSwR97+2jRF5RxIHq9KrkHpSewPs2+GceEMzBKbYqpk9TjkX7tiS4wQ6dDsD4KXP6y0CPkP0guTONgwkGOqX4I0zHntR+vuco0NEBX0CrJrzkCwHaEa9heTTfUogTLeH7tM/EHBDlKmEpTEvVyBKvYPk2iFaLGqXuqPbdFIlTuTfvoV3BihjnuDGlIgGP0Ue9Jz60zxUKw6YjuqGKQZxQ+2L4dpiEwVz0eTv49UlVjJwuZH2mDkEeAG2l/+CPBZxDa+c5dI2fxYil5eL4tF4C3ND8dDl631OY0C8jeXaMQFjWOvP2ZhSI0R6tPvDoJRwEiAL/4ikgW5NI1b21KXOZF4+BfeLquAeYEccCPfA/IJvXW8C79S9jiVQKwuy2KeWYV5tBfXXhuMJNSgoX/LLv8ZhSjAU9JW8kmwPNRLq0rbJbV84Uuqg0fwVDVoqD6jCoZICXjpGo4PsyCwDcQrkr6/YeUcvSoem0opoaB9nWqCf9dkcGWRDrZXoySNAMhydg7znOhR/O9H1hYTiOg5uV6SU/t49VlxNs4jxxzFIfFu4m+HBYk1Hc9/xpP7TJ1gjBuDf4dA3A2lS4ZboghkLe0SygeDQKWJdcP6KytbDKhF+EI6H998/BHRTrJJgKMcHLVqgh/HOFn0VILe6mvLdIFZkSqCW89VsDnRL5pbnnjYIPF29h7q5XXVXTUT7lvDXdgRwRbbW5sQkE3oGionywigObVSun9akUXlweRu2l7LUJRZ+XPaQrMwgDW9MqdC0/jUHdkf64pu1WUhKKAK5keTfLAE4XrCfocM6A2wIk7Xf9Qc0IlzZ5oL3MCMWZ0v+1ufWJhA2V6OU858iC25YsZ/5xyFCeTrG9YSIijoMfBLi0PvdLxgxRKCSv8QnDXAUgKjI+BJUVgfY8qT4zi4dMleykOTddgVkROGU49Y8EnENr4js0XpiGzHDxJj+wzwXZEP/k+rTcRhuTbvG9cA7Gi1Pppjn2Fl3CXezq5X2y3IFf1K3jP7YIgYhULOWqNEyTX0Ju43uv1B1WQR+s4fhkiEVbVf4mP7YYRVwSqbGvuAlGXtQ4pOF81E3aGtM4pn11zkRYUz2ge3SMhZoReiR8st8GXRLvraStEEBGG9Lq5v4138Taxa+nuXIMQdwUf6R6dU9GnBT1//Q/wAjHGtMs5qw8jMKfVS4kq2fBQ1lTrGZ9d08DXR20v6ThOk0DGtHu5XtwXg3cljh06+UdkQ+Z66U7NE3FhNzgqeoqssjCnNRop7i0HZAPgjv39LKLV5kTKyM59F6chxw2Yueu9EwHWEQqJr9wjkJcwG+iPvKMRB0HLmU694WdR8l5L6T55gxGmVaodS23j5BdlejluDbJk1oQbCbuqZBfxpLXr7C6907FWtasZj2jDUJflLiib7GKB1tULDalbxFe2AqWbeBvpYjEDJZpZqswGEMaU6hnf3ZMxs1QL/wnKJSRBN0V/iB98l/BnBXpczo1X8RY1v+lv/TIhBsFJbEmLYwag9qXavW9NByC35eu8HozGYHZlGhivSJIQ06JdLp18rFexZ3CPaE99d4F3ZepITywywcPkOiieXRYhETNsC38OLaNlhhRrGc95gwHn4BtZfjgjsLZF2wgPDQuJbqI5eUi+nWNhdkQ/+U98RxGGlTuoOi0TsVf0/n1cDfUHwCMuSzlPeYIR93Uf7Y8NgiBSFQs5aoyTwCPEaijOn2R3gSBFmukujePxVtHviX/8hhFXdDrMjp3CwIKUGqn9a8R3lheBu1l+faNF9+Ub2UrMczEGsCsZHhg3whcFC/tpqkFxMLaAK50vvRLRt2V//OrYMzD3RNuqPkyCFXOBji+5WuZDkPa1S+1vjeJB02UOyS4MZmC2YeoIX5iTYQdSXA55jWznVCURK+kenXeAZkWOGV98NiB2laqI5rNdsJVj3R+uGqziwcd0S+mvPMPlFlVe3f78xoCnxI/Jr0zz82ADnNgcr60XgGflX/kfTDNB8vA6LK+Yo3EC8G67O0mBoxBD6wpp6ggnAieFrylPnfKwRyS+aO4dAxTXVH9bb7okd8EldPusC0kDgZbEbpxaOaABN6R+DSvNIiCWdRo46fvF52aCgX4Jv+1zkSQlmkhcXFY0UkQeXPpY9wS3BUs/KWvlQBOnpQrLvykmVQfRvj1aONfQ9vWL+X+ewoB3Zz0rHK9SlnSjIa/tTx3DEdZkWtg+3aBw58fbiM9cQFA2gi+vSEhpAAPzQQt5P81ygCcE6thN7KNi1oXamZ59YnKhchxN7g+Zl4I08a8p7x2zMBeECjk+PjJApdQKyI9tYKdwEk/oCZuZgDLzoSs5vz0z0FaU6wgqCSfBxkW6HXrphffgA2p77ZuJo6H3dX8NS00j8HR0qogfzXOwM+E/eyyPQfMhRXTIiX+tE3BHpVt4To5SVDJQSSurDkHlE5BODW1LBDcVd/WaGZ5tM3EGBBgpT01WNFJGGnkPLEOxxnQ67/nL4XCQt1Q7+X+9UxBjhGo43i1TYFZ1v+lf/ZaRBxTtfxnL43Ih5mGLOY9J8zCGZdpYTlnWpAa02yv/nIJg10dImyp9bFLwd7RvrQ/dc7F2RfpMHrzidIfFu13O/aMFoCO9W39+faLhR3RaTf4dEsFCxWoIymzi0YYA25hOXWIzYEONKKyt7UPRxlWLqX7JYmDXIBuY/23DsQIRyom+aaQnsVd7Sri+fKch5xTPKQ99VsACFNs47tnjUPc1yhwvOiE2MeSkm+wqmLYUQxEPTU8M8iBG9Sp4zdxyteM2652JWgVlFxZFi2kf3YckUwf4DToIMzGmdRp5C2l34uelS/5J38FwYPeEOtgfOQPlJoWrCC78gxASJGsYDk3yxVa0mW55iyNi9bdlfym/XaJlh3EaCE5t4qQmxLoJSwiTQMfnbd/5XLziJCcFOy0P7BMxN1DLaJ/tJiHHZR7ZDowmIUEzbU5KTrmzIKe1ikmvaYOB54SKKaptYnXnBC8svo/3Y0HzncgYbyyjcdcmK6k+vZP047A5eP5cBkVGRI6Z3jykZ2HiTkvpSi2TwPZFe7lvGROAlgS+aL+54gAnMJuY30sR0wI0xP+4j533YTcF+ok+XFNQhwSOKf/8dtHX0VpJWDoRB2am4bo9j61zwZMki5mOLVb10qAKGT5Mw/HUdHu+WcvhVeSFNLv5qskC8Xd0a9iaHJPhBnCLib+M49EGdUlveRrjdqD20YvZT62jEMOBGFh6HLLgcoULuZ9cowQnk5xv6D14Z7FnBXr9D30y4TMU6khPGGMB1wWqSS7pUxExgw1bewqvoyCnta/t2+mjMHZUWkkeXHDwx7WKyat5gBbVEj2JGY+McRFjQK/Zb31XxdNQPzxPLBMD1pT+vP2ZhSIkR6tPrDoOV+VHVHopT33y0VaFCowLKcAAV5CaWO+7hdeRlDCrWN7Ns1FSUS6seljDYObUKxxL6NbQxmXKyO2vNAZW1kT6ecstckXyMW9Iyg2mMMaVe6nfHkOEsvAL75kP0GUUg3AKib+Pk7AToMis7lkGpLchjn1tCQaxB6StrynrYwIxRsGujU2ctyEWURoYDl2mYRZV+4gfnbdRd0Itr8183eewRxRqXev+E1F31ApJLrhjEBZFH33OfaLB9WNNnh4eSVYAU+TfKM/c0kEmlopd28gCEQYEiun/zHLSwDNcWXhfWPaEY0HP2C8dgYCHID5b2gwW5AIEz5w6DnGjEVL7SmmuzZJh9/UfDCtPkpQXFKssLpniAFbky0hre1XGUZUE+pwvfcdgR3V/ia+MIkTT9HrIy+3TlcflSx2oG8QnN3JBm/1OmUIxBnSrWUxcVjRSRLporx3yoAcFXg5paiRAsENhLt0LqSLxt2f7Wfo5sERGsY69n9jHxXXxaU9oinKCsVY0y7mf6daFpCWanB7tEqGyhTtYO8wDtCTjfH5JvB2T4DOEW+n7/aOQUxXqSA+4Y2AHsUo5P93CEfVjrDt+bm0iwcPBaYmrLQMxB+ReGe6s5oEXINtZ27gCc6CHLEi5/pwT07chLl0PHYJQlzV7aD9ZIuEX9PppuvigExXHW0o5XL3CFUKmTwkaaGYRExC+S/pJwxFWxFtIz7olp/GQYQ+bbw13YWdkask+OMMgBmVeKc9tU5XH1dp9qUvEg3YmVJ4oz603AMf1m6nenSNV91S7KbtMQvSXBPquKK/hUZRmAAq53jwjwXUVLz1qPFMAUvGejWoZ45HGxz0uDS7R9oHzMO/4agiXAlOhOpmfHTJwxpSr2C8otvQE4+1rCBy8M4BzhBt4nskrr2jWCoj/pEwvUyFKyS7ZU2EhM9kP7wqsknGXZF8JDnzHYFZEThj+rDJhB9Q7vJ+80ufxA1mcaXt9l6AXlFrZH9/zVOOwO7ieGFbkAvEOuF69R/dwN1/pHZ5ohmW2AN4NrLnW4EeU+qg+bfIARzR/fYuIJcMBZKU7mN/Mt2B3dd+JXwwmESekPuyPfAbRV6FaPagrtZeSRoV6Ob+ZY8Fnxd+tHiyC8aJkumnfzIL0l5TbTx3fJKOUY5Uqqd+dZ9SENN85/pzigVIBL8gOXZaQVuW9j9mbkjahVtTLuV9Z8lGWURvJPo0TIHbB61nrzdPQNudsf4nsqKNwt2V/TcvdYxBXJDt4Tt32BSaka4maWXMBUDJ9XkprDgGSMwX+DLv8hmRy4N45a2l2UOJBj+tMiOAU1RNIbSx+uSblA6ErvDrJshXDkDgsrZijpEORG5x7CYa04te+amnuPccEwya7qdttIjFG9cr46ozTEDaAnn0672RH8FQFn7g/bWdhN+XLaZ5YwnCHFC4pz20SBcZlvijp62EGdlbV7s2MHePwgyT76U/sRhEGgCvJbxjSwbfEyu85fwRwUNfgKsmvPJfxNqU/3M4M87RmxHqtTi0iUMIk7e8oT3MCIeexilk+LacgtzX7jPo8JqGSpNvILr2ndYOBPF9ZnXwj4HbBK7kfTXK1ZlRKiP+NViG3NVoZDsx2IPGCfZ+6T+0ycBMlC5i76YNx9oAame9YImETResYj5zj9lB3DEjZD+gHRQZF+qhv3Fc1ZaeoTE5plrWX0M8NeumF8jR3q0+s+g5Q8rPB2+nffVblsjZqmXqNY1G3kJs43vuFcwA0xP+4z3xj8Tehz4uP7bYRJ3SbXI6dwsCClYo56T81ljJH5To4yyxT0eflT60e3PJV9xSq2K/MguSXxW+uGcpVsASnNDrpe2wysdaEa0iK+DIjsuCryV7tcuB21P2PfS7R9oHzAJ/4agjXBUNFX+0KzPdlEqEvaJrph4EipikbzVwJhqT2gC4NKzkDxHJQGx0aqEbkp6BfnR+YV1WFpx1Kawp8tyTjAa8puij3sBPRDj06TLeEo5XezQt454f0NhmpTaooAFXjRArZ313yIJcgPlvaDMbkYgTPnMoOcaMRQypriS594cF2JNs4z/xylDOx2DlO3MLU1rRqeGuqFSY1dUWLKM7NcyXj9msJOxzy4UcUWrhL7HKBJ9FfDLwvNfcSR+U6eVvpYxHX1NotG+kHNfZEe6ivzefAZ7Aq7+lvBVCx13S7aVttctF31Y8Y3vxX8Sak3+luzIIRxsXZbghLI0OVciWbySsMs6HWRU7JbgzGYQZ1G5zfrGJ0J7NNzlg4TZMho2EoWfv/cuE39fqYT60mIFf1Co3P3dJxdWIN326ObeMFhnWKSW/pgiGWlY4Znv1jwbcAH8iPvGengcMtiAk7vKORY2RLCe/JY4GCFWt4PsiCobLU+9mvKUFlIEd6uknqLIPR9+S/7YpIB4QXZQtIb7njkMd0z1g7q6Wn4SBEu5je3Gdh52XL3W+MIiCXpV4oTx2ipSKXy22oG2XmMkf1WmneCWJBd3GLWD49IyCGlQrNK02jQMZ0f6/4fwWwsFcEe80uTRKxp9RPGf7MAtEiwIipzonCoab0rZ4JmjKzhbYVenmvSfIB13VeyI9Z8xC3xW9Iy8zjkDaSWT9pjWijgNbVyimfHVeAJ5XqSA+9VsSFNG7bD81ikSAyHD46Ti2iZYe0LwjffZMlF4TuGX789oGGZCscn3xz1/HT7eio271jdSc1673rjXPwghSbrG6sktVG9ZrJuizVl9FDK2o5XlmDcAdU3yi//fLwQhSK6bqNsiCG5Qt43+rxNnFlcKqI240Tccchz4v+WMKBI/UqeF7sAkEm4VtpXWsVx2aW8bipn+wDUNdlm6lKCBIwpyAryW8Y02CHgCufmeoFIQA29Lt5y2xz4BOEW5nvTPNEZgUf6A5dlpBmNX07OCoigvVyJZvJKwzD1YYVC/weCfIQ5nSLHDvO86EDo3k/Kew4o6Emhev5P+xjEZfwyoj7/jLA9yVaOYqcEqH1Yw3+Lq6dIuWHpXo9/m13YBeVXhnqbMJwp9TrnJ/Mx6d1M82IeL94I2F2FDr5Po0yNAIUCxgqLBKlRgSbqBos5XeBV3pamY7c08AjBQtNjh2S0VIU+jjfjSMU1vTLuGuqFaZB9NRPuE98ckBHpXttb1zTgSMwahh+vaORVnUuKOnrYQc2VzG7aQ88JwC3pd9p/j1SgcYwKhjbTdKQt5S6n+lrQZRCxpTbXSopAeAmpfvcz1yT4SIkGt1PjMaQFtGsL7lfd1fQ9qFPKC+NpyHHdI7IPk2SkQbR6ghfmJOwdiIpPgltTPKUw4Zb6V69o9BDFDr4Sy1i0BcEDtiPDFJ1oVPMX58PmbIwsyRqWd/tElGWVPpt/v1mgXZw26hueCLn4WcNSLn/XBMR42UbGWuN8lHyFSsIrryzcAYk7n1dbfWn9QI6yvlqLMPRJxRvzaupMgCHdaorXhyjxPJguclrqlR3kbSAqoiurbOBtsEq+e8NgkF3pU4ozx0T5cZ1q22pC6RDkkQxuqmeTTcA1nVrHR+MkkX2VNvZD3xDBJdEC144fwQwwPclCr3LbkNxdqU/GF8oE+Rm9JuZrk2jAcbF2W9Jy2NzlbbVbyl7DMJgp/X6vB4MtmFmBb9I7z3DsWfySdsor5hnkEeV6lld7eOQR8X+PbxN1gAXoW997P9HNYWnHE/vDm3mBCMGK/3/ndMwEsSLXf6dc8XntL/J39x3pmEiDSlsi3gCoXelGrl/z1PQ1oTI+H8NwXEH4e866g2RsjRXWZ5tnw3T4XZFq2qP/fBQVyHfy5qtpmXjFZ5dC4+hF0RRcHq9OokHpSewDr2+Gec0MzBKvYrZk9TD0X7tif4wY6dDoC4KW+lDUHYlS3n+3VKBBoAPLc3dl8AGYCl+TTl1YQAn5Qv5351L3ygUXxi+7NOUgifLaRrd8lAGAaxfaeszdqEmwYs5r8nzsMZRG/gu7NIxEkHrWD+Ik9Bzo/wLCRy9gvGzVUv4LsxngZZFjhjvmGJAdsQLTR5tsnVFYb1bf068IxWNCV5d/zmCEUaUrhi+mCKhs0QbmP4YI1cBV8l4WE/4Ka0ScA/4Xw0z9MaUT/juPbfhxkSOmUot1Dfxx55rfX+Zo7EjIF8L7Xg25NI0uvluTbdlc+arSM/rpWY1dNRPuh8NMmFXMSipnmjm1DbUOuierRKT9lVKuXprJCY01uSODCyZQzUiIP9KyggzMaakO8m/D9NQdcRqm0yYsVAFojD6jCrpJzUHwE48HxkW1ELgq6xr+ROUU2GJqxmed2ZwsyDPDastZiSztB/Nij4mpAbUakgf3HNBZzOd2yzYbkNAB3Vq/Q9sF4FXBArYjxwWIdbhS5lOyVJh8XN563wOXJIRlhFqeN+8wzAixVqZrv0GgQdUC5mrXNNDYScMSMj/7WeB1wEK+T6NMjTGRXupT7iAoceE66kePDFnIeM+S6jvbLch9kH7uWttkpEyFIr4zs0SNBPEuwgfujQHVXUEK+wujTJhVtEryZ9N9hD3BS7MjO0SIMZVDiiYK8QDdwZRuwnfPScBZmGLmfrNUpGm9Q6In11HwdegKt+YG7GUQjbwKxgbbENxc4Wb+A+IEvB3Bc/pvrnD0dZxrB+5+7IWoIe0umk/2fJhB3ReyJ4MxmFWdMv4j4iTAUfyTKsIDBzzBMOk/6i73bPFQrDoegrIRuSmpduZDsl3hYNCHZ+eOqzyodMkK5kbCUdANpTaCL48YLEnVEsbn00C5fFyOV3rG5wXVCIhKC3rrENABgVbqC0sEwPWlP68/ZmFIjRHq0+8+glHASIgz/iKeFbk0jVvbQpc5kVD50+cD/rkN8FkpLr4v33HRKPX+q1sLcJAh4TrbI98dtE2cVrJORu0RkJGtP4oz603AWcV32huPTKgwoApyW8Y00DGdNtLaaoxcQAn4Cs5fixDMXNBawguWBKw5nCKqd45whFHEa3vqD9zc/C3JdoNb50XIRYh/stenaP0JgX6KIvMswB3R23/WW0sM1BThXt5P3kjcCeUmzwfLDMRt/U6iPqdwsWgI71bf078kxF3xXvN/x1zoEYU/hjO/MKxs0HOXRrI56dx00l5CC/tt4E2RV/4bw03EDb02mxuHHKwRhWemc7JpicgQjqK+I59lyAXhQ8pD3xylBb1qwh/qeNR97XLCGur9dMANMT/uJ8cY1GHpc9tTsgDpDdkLg0rzyDEgrGeCOn6dcciYwGY+R/NJwC3pd9pLkyCwRY1vq0rbfOQV0Vr/ysLxWDQdLQ6qG39QsUCJt84+skWdEXwT8hujQKAFnXub6np4gOVk4Y/CSoIt/CCcH7s2j23ZaJU7k2r6FdwYoY57gx5aId0BxAuTd74NoVEwA44Tn1i4JcFW5lebbYEBUHtHz5efeYiJ9RLHf4c8zFHxS4ZzuyyUQcVSvyfrMemEWNdyAi+LRdlJFWLrS8Nc1THJEuoii3DYRLU+9lPbfFnwWd7CimvaYPRh1H7uWtvcpA3NKp5DxknQMck31i+6lE38ASk+pwu/dIxx7EraZ5YwtCGxSp4a+wCJcYVCw1NaAXzd3Yl7ijODfNRsyTLOd4MgvGCZKoZO0zC9JVkOq5JqzWBYENQCl3u2SNhY6DPOqwJR9SiBct4Dh2WtPIG7e4ZWyZCMVIky6k7DSPQp4WKKGo5NkEG1StZn5zRYOez/ewJbW3hIGaxDsq73RdUYnDpzNvdQnBH9AqJjZ3CwzEiCSrd+o33BMP0bgzLCUdBU+FeyPtpZqUjZJ7t240mogUXyVgNivjyhCIRLz0PyEZUFxEebEroo3RDsRucW2mBoxFGX354uwjnArPB23gObdLQ9gS6+N5pxuT1hMtJC6m1JiHUtYsoe4xTcDP2WxmOLYLg8/Z6CE+8A5nomssdqBulZyKipsqp38liMXdxiymOnFbV9ySq3e+MgoHXBQqbaEtVkQSnRM+JH53TYcfxrxje/Ffw5nCKmR48hpGmwa1/2DoCE4Emxf8oL42j9WNnmpweXQIxEoV6DN/d11DHMx2+TbhNk0Qmxat4S/xjATMV60hv3fYgtyQa/c/twuFlY93+Ok7NIsHDJZpYu8mAIZaQGtkOGCOxZ7Wq/J/cs3Nhw+l5SL/Md4SzoQs5333TgCZgG+gPbNLFRiSKGQ8JpGdh8nqK8ZAiEhVn5ev53ln2wpZB+oh/7bJk1rTLuWurhWcQUEXrOHuNYzEWtaq9iz0W0aPU+myqSWCz0/F+7YgrpEe2EoAeCs+tNwCHNUutH4ySALJkStkviNMwc1VrLz051WHQVpAPTQ5NUzE2xTta/twDYLUkmsgMTYOlc4YZTw3ed1aCYuGqCT/N4mHXJhpY/I2zVAMmX2ia6ceBIrbpHN24bPIxJ0U7iR69s3GDMW47X3xzZIaVW+3NjALRMYO8Xl9/6bFRl+WrmR9ZR2HmoBgJPixzoNdlTyydzWen8AcNmLyunHNBNiWbCctpYQTHBUsI/siDcHLUihkKLJQnweMuSrj6LMOhMwXL2K+NQ+QW5Z5oOoyTUBcAX1g/SyE3kDBF26kbjGPhU/UbeE/8kzQWtOo5y+3Chcblq21NabVTdsa0jik/fGJF97TPrR7c8lX29W6Jb7wTgaNUqz5dO3VhAPO02ol/iefQ9FGvOb7tM0D2xPnZvjyDsabkmUqausZiMfIALwodOOcFQ0RaWV7dpkWCp9u4v6zDBCdTiT4JbDz3tUOh70gvreOQJ0SJGI8e8mGzwOlt7thXBXBmGBtaio33NPP0bgyrCUdBU+FeyPtpdqIzgPuZHlzjt4EiTei4S5mHomflX/n/HSPwVmSavG4ccuDS1LpofpyRgzMXe0q5znmCUXYx++l+XFbBVuH6fC68skTXNP9YH1sFV1EgRFtcKpi3Y9fkC7nr2MIA97BqucvsMsDylXo5md81l5JGxUt4qy2zkRZ0yzgqzWKAtuAryW8Y0+BmJOqbaBtUQRBm9R+ID/1zcGNhSswPqDNgIgEvyjzo5rWSBO3+ecsmZwWUpXvpKw0jcZeELsie7TIkAkHKaI8MghB34G2v6+wNl5WEMQssGonyhGJw6czb3DOhhyVaOd/dwtFFRpksPs75snHHtCv42yyCQUf1Kkm6bqJxJwDauA4cp6d1Mg1oOPu8o5HnAQrJf2wn1MYE+7xuvcfgd5U7mF594YMyM45Kvb8t0gBX9R8pv332wSdVaqjqjNIAJsCaGK//ZDcRBBBvuL/pIiGHpAvdb432EAP1Snie3bI1x9WuzYi/9LNW1uGfjaxfVjXT4aopj4zSRdPACJ3ubIOhxmQ7a2kqQXBUpqV7mA4tUtUmhXopih1SgJIAT8hujQKAFnXub6np4gOVk4Y/CSoot/CCYJ7s2j23ZQJU7m2r70eUB/LsP8lsrLLwt3XPTKvf8qVlBBrpPmhjYad1Gp3P3aYgkfNN637eSbJAp9W/Cz99E1FH9VpI2mzSZeJx38pPTQOX5TMdmAyuzDK1JkVbmH69M1QCFDuoXj3S0RLVSs1evJFn0fI+SllaLMOhMwU7uL4p9sNWla5o7hzSBNeEawkbqhW3EDBF6zh7jBIwBvXrGT44wyAGZV4pz21TlcYEHinpm2Qzskb02nlrLCP19mULPR/9QxD2pLrYy6jyFFbgCz8tHqFTMpLwD00OLZKx59FOvO1ck6RnZBspit0SAbZkmW+oSkZCUMbBiwg+PWPB1lQu7No80jDmlKsYnMwDsrfiWRqqyGzmtQNULkxL2eehIgHuyRr5dgNTIWqIT52SMUFyfZ+OqogWAselPwnPPKMlFvTqyP58wxXmBMt4zmgi5+FnDUhZj/gjkcchCrl/TaIkx1SbrG9sEyGCMch5qi2VdhFHeqv5bg3SBWc1C/neWRIgRgTean/ts6HnRMsJa09md4EgReso70kjccbF34gfTCNUFwSOKL8cEjCGBbpdqStlFjbHkbtZD32HARfVq5lfWBJBN1R+ia/clyS2h/9rSFtUUAA3hW+sjtki0Xe1m8geTPOwNmCuTW/9kjEGFOlL/StjYtDmNavpPR0yYdZF+tlejJI0AyHLWd7Ns6FH8JxPmDzPU4DXZWv4T23TYFMwDjgv7VJy5xRp+Z6tovFxM91PLgqIFgLHpT8JnzzToFLEiy3/LKLV5kX7ON4MEuOFMVwYGE6Mo9F2IQqJPrljwNZUT/gO3afgRoU7mZ55pBex93rKuN55g0GWVN8p763iMTch+yjajMMQx4CbyWur9dPFdFRL/C7NozUGtaqpP0jDUJdkilm77AJR19FaaTkvNEf2EqX6OV89E1X3NKs9H4yTMaYwK8lv3DOxo1VrL3h/BeEEpyUfiC5N8qFjhZt8Kh9TcDIkyslevIaQZjQ8WzhL8lPlt2ULePsMwmGW8Ro4+tnzIKaUr0mfTMdRV1JNewm83ZL0JxQfaE99d4BXBBpMH5yTBIe0KojvDXLR4Pc9H54KrSMVh+Wb+U99x2EHgBqJGm6CkQYUyukLmCO3gXcMOMi++COVJkVa6H/cUlTGdOrcbjiD0cbFKukKLTRTMRObe9nvDdNlZnVqaQ/99sFWRR5pXnzD8Eck71hvuvQDAWSk77j/nLdhJ6EqqT99kyBHsI4rz20W0SbE222oayQHJ2KlKx2P3YcE4qGJeB/sgtUyZDppq04DUaZgKK+pynRQ0Nc1Y6cg/DfxRtWLSe4M1/D3EIsZqtyCEQIgiF4ZT5ZAQUdlC7mPefOxY2RaSEod4hEG1buYjy3XUSaDne+YTB2XsWcFOi0PfXKlZ/Q7WI/MNiH3dYodzr0GITGHPZ46qq9Cwbdxa5i7LRJVF/SKaR48ZkXmBFucnjwzQ2BzHcgZm71jAXNl+zlrjVPgFxVKuD8IR+FWNY6YHq3xZ+FSOlptvu3SYCdU2h2P7QOgQhWKmM7Z41AW5MtIbj+BNEH0FYvsLxwXYRP0W5j7HYLkFsR7vI8NttCGFUttqVvENjdypNp4rrljwWZky6lLaBNRdjAqeS8I0/BnhSr+KWohcXHnJOtNLh3y0Zaxrxje/FfwBtXazU/dkmBW5flvieuDNqE21P8oL/nycLcxGlla+fDxYoX7ie84k9A2l23f/Xy9oyDHFduIOxkHRUck2yhN7BIwFwR7mu7NYtFxs23vPh7pl4WlMWs57g3TAEYAGgkefOMQ1gDb+G4M4+NhIgx5aF7cd4BX9Et9L72T8IaFW2iezbcFRZVKzV5NNCZxUl5Lma+8tyAnheptjl2SlBYlCzjuyeNwV9R7KHurdffFdLTPuL7JI/Hj9TttbwyjUEbUith/CUJBopRqqf1qRVZWEqWq6U/cE1GzJMud2swC8bJlagm7TOMxl8R6m606RfAUpTTbSWttIqBmxZv8zgzztGdkC71P7VLhsvU9jg0LYoJlt1V6Cdvp8bHjZguY7o0S4Xek2gze/AMgxpdtLnlt2KMhZrErmH8ZIrAnBCpYDtwmIce0agj6nXJxwZIdW3wvjSJhlrGvCe/Nx2NWNTop71giAfZw2/huDMLnMXcMOMj7vGPRNiWKzS99hxDSFVupX2iC4ValnpguvOXjMYMrbqlPXWcgRlU7eKupE4CWQftoP42yZNa0agjv72WHUSVAq6wvXTNRh2XL3W5cQgFT9Vo577x20aZkCw2oa2X2dobxujlrLTJhp8UbiWrMQ3GnRb6InxyDdHNXay89OkRQsfeU690v/DfwZwV6XM6NV/DmNb/oDinCEUckrT/dC+KmodbU2g1vTeKws6Ea2P5Z8yCmlK9Iy8zzwQd3bH+JbQijQVdkH2nfDBLFZ+SuGV98NiG2tEvZDg0DBaATzF++Cq0yMOdxakkLLZMQNpROGL6YIkEWdI/IDh0Xp1AT/El5300DxcNmCzk/HYcQ1xUa2J9MkyVG5dp5vtzhZxFXegr53n1jYTdBPymvPSLRRyWuav4c0nTUxFupXov1R4AwRDqML53iQVflah1vjCYRV3Q+Kc7NU0UisZ4J+Oo1V0cG9fgZf80jkLe1e4gq6bGl1ITeia8cwoATVFtfOA8F4KHnQClJPi1S1eOFe/iKHWNwd2TaiR/5wsGXFflvqD9ywvF2YYu4Ww1zMWclSowfXQZgMoTrGf78Y7Qm0/x/ieyoovCn0Svp/qwHRWfkLhkf7WJxowFuHe3d0nWh423POk5NQ2EXFTo9/zyjNRfFS13/LKOhFhSrTJ9MU7fx1w1oqOu8E3B3hEupa41DQKblO6xuPGJxZiWLDV8dNRfQN55ubZzNk/E2Mfs4rzkTgAalqowufLIE1zT/WDuqZSdxIICrqM/JI4H2sSu5nnyTMEewa3mLKULxlvWrCf1rpEN2NlXrHY5tlwC3pd9oXtzSoWaEXom/DEKAB6TPS03/JyEg91UbCX88R/BWpfpYnygTEJdkC3muqcJhMiU8Lg0LgzJFciWbySsM8gEXhFv8Hv0DIKYVCzze/ENA52M8Gwg8zLNUJrV6CV8ZIoGXhCtc+9imA8dlHtjOjHNhQTIZDn5e3eYhFhFrOT/cszFSABoJHigjobdUm5m+aCO2QWcMOLhv+CLxp5ELeT/JYzCWRP/5PxwTATLVW926CWFEcYMuSll+aYMRl9T6eM88NsEnVev5GoyzoZdUX1g7qwRnwbBFmzh/3Gdhh+QfiU9MkvQWxDtsj8zW0UaFum1takWWNsKl4geAvFcBZ8GL+FooMcUyRPp5rxwQ4IYUu1+JK8UkZQOWv4gPPTMB91U7+IodU3B3YIp5v4nC0aIlTZ59CkLS0VLBiCk//PPh02Wa2X5J8hDWZb9ILyiTEbczjUsJ7Kig8DbEa6lezXOVZwWOGV98NiHW1BrJCpxyMOE32Q0ev4zztVfVi13/3edgVkRKzf8cc6GzRdvYDxgjx5AXDEjYT4x3gid168k/PTcShgWPPG48Y6VHlUrNXxw0VnFTrkuo72mCYeeU2mgbvUJQZpS+aL5p41TWhbtJu6tVJ8G0FO+675xjMCMxK6k/LNNBJ6BqucvsMsDylYo56T81Z4dipXq57mxXAefFz2lePEMl9oTbze+MQ3DDVWtbaGoEQBHjtDtov03zsLNhafifXJOhQiaquZ/sgsFGYa3+DQvipqD2pdoJOwyDsMfhG4ieTSakJnUPSM/8o6F3Qik/+RhN4zEH1X9p/5kjECYgythOvSJxptGu2o4dBiEhk/1eSk/d4wHTJQuZP+3TJRe0i1l6bDaBp7Q7eM7II7eBdw1sSJ88c1G2VE/4bw1yVMZU7/iO3cfhF1VbqBrJp3MwA7paSV69Y1Vn5QppH11GwWYEzmj+naMU1vRvWR97dffFdQQrqWuNsiUHNdt53ijC0IdEPiib7YJBJsGeKbmLcQZ2FlS66dst4xCXcYuZ/g2GEKaFahkrSca0lUUqj/n/BDC0p6TKuF88J/G2wa8Z/ugS8KZ0mtka3OIBtlGvvg0Jg2Lh4iTL2S8cZ8WEJZqcHv3isHex67i7zdPQc6Jtb/h8jPexVwXfaH7dssEzFYrsHSxzACcUakmanUMB9WIdX24KraLhdnUvCa5N0kCCx1qYr00SwfbQH8iPvGem8cJZeJn+jWeAZzXLPS7N40AS8Bhon32n4Xf1O6hvXVRHdQPrfqmefRPBEwSKCR4sUpDyFdv8L81jFNekCnj7qiW3EDBEWsjOuSOx9sRviZ94wQFHBPrIDrxj4IKVSsntakUXlweRu2kPeWMhBlVL+f64EmDWNHptC05DpJYUq/tp6xVAwDdUf4geLfLwE0FpyeoeI+EmFArpvh2WkdY0mW9pyyMi8VIl0wdgnMfFhCWanB4Ng0B21TsYPoiT4HfybAsJnByykOYRK3nPOSNxAxWKmI7IYjGz5dudzgxmIPGCfZ+6TA2iwNc0Sp0bLzMxR8AbWX44InEnANv4b40i9iFiKbxJn+zDxSYli60u7XP0xgVr6fos0zBHlF5dXj1FIzACWtpI+i2T4aMEu6keTFNUxkVqGK/J47AzxdvYe65wtkHwgKrIvs2nY9dkGr1sHALhZtT6WA6pQsCClBqp/Wp19nKipvqp2y2jEMZhiimeXPJl9vUeiQ+9l8CHdNr+LTgUILA3VKrYDlxHFSXFmjj+DSfxJtRLrU9NM8VW1UlqvQmiU4GGoW8rH/nzYXYV/sgO/bZgN7VfSF+dt1FnV2wfWWwIoiDW0Sopj6kjQfYljtwf7IJkh5XbuZqd0nCFYx0fTvqtMnCjJStYz5mDQUak6zmqbbJws0TK+Cu4B2NB852YGZuZgjUGRVtZf7wnNWWlr9luvGFxB+HvOuoN4GKl0n9P/Zrpo7RicSosikkxFNI0ium6qEdjl0TPWS+6RHMANMS6/C/NsyUGtavdb5zTMMP0+xyOrcKFx5VLCO1qdYdnAqT6qd65YxDXcYpoPj1CVfaUTk3vXDOEl8Vvrlh7FOF0p0TPbSwt9/AXFRv8z2zioKZgi8ka3IJlVjXcT2lfcwJVtrTPzU7ZMpWmZYoqjlzGRYUxyw3aWEJVIsdJ+ynpSddhIoCvSts5AvHmgO+8PRySAHek3tkObaKQlWMsS38OLeYg99RLTf/tElBSxApp7vzGgLelm1hbXoO3gGMcWdxLv2MBdkVf+F8do9TGNE/4eizzEbaRyklOzDFnUFOaG4mu7LchR1Wb2K85E4CWRR6MD1ki9PbEC7q/6lESosBk7r27XCZkg9b/TU5sQ4QyUEIGgC4CUZKVSsiYG2Qjdpa0LimveWPhA82lZsrOBhHGlMrJfgxDMHNVW145+0FxYPaFb4nfiQKxp5QvGf5M8rA2xLu9it3ScRIlXYs564MCISbF/yk/zMN1Y0TOCao88vDEFap8+m8ncGK2We4MaXiAZOOkW+ib2Iejt4X7LBz8otH2xdqpT9lSsJVjLc5eHr3ztYe1jwi/rddgV+QLjTpsMmGjRFuZu1xC94FiLWiMry0XgdeBCrmv2WY19zRfHGzMcqHGRSrtXr1BZnGDLkq5zw3TcbdVGm2PHUOBIhV6OQqNEhGTxAu8Luv151WQZX95m6wj8eVlar1Kv3YwUvH++Yro1vUCtR8szbowAhJlcX4I/6z3JFMHe4kumBKAsmS7ve58Q7B3BG9raHuFJEBXdG+JH53S8HbFOjzObOOhUiSamV9JwgGyJO3vbQoSUkVSJsupOwzzMIc0Psgu7KKgYoULuZvMo9A3Qx1rCe0Nl7D3Fcst69z3QNM1yoj9bCMUokb++Yu4BvCkdnkrum44t1VWIG4d3PlHQGZFjjxaTrPF5jTK/J+MM+c1M22JbK98s+BmUc/5P20nEFdQGoifDDLVRsT+mc9ppBcgN3qa+a7MxyAn8R8rm20iMPZVayi+fQdA59R/WP/7hXMBYETLqX9MZ6UH1HrNblxCgSP0+xyOrcKFx+R62UkfNddmdiUqydvJQtU2kappji6CUMJBiT3PCfbERlEui03/JTVl82UunCtJx9FigP/Jyxln07LgqpnPSec1dWUtOzlr42J1t2ULOCsNAlFmURoY7yy2YNbh6ghfmJJhdqJt/5ktaKMwNrErfQ6sE9VndDs8HrzidIblW9mftXwuMFc8D24+/IblhzWLTf5tAzUW1Gs5rjzy0QYA23jPDSKTYScMeIi/jHeBR5Qv+b7JhxJXUBqIn3xDpUZV2/kKLOWTMXPrKv2/bQMwIwSqLUttAiBSFWssLg3ydNekagkLqyUmkEBF60wvnVJBV6HPqLvddjEXZIi4ztlncnK1Hzy9ujAScmJhmmyaObIE4mGvrT6JBwUnYT8Ny4jzhYJA+qpMHyG0YOKhH1gqaCfV46UuDfrNFvUCAE/JC8j2QFMg2Uv9KzdXlWcgni1LydO0glHLzRtJ0bTipJvJS+k3c2cjOT9oLKzykDdBK+keySOhN0QuGJ+somRD5Vo5ip1C4XGSDEt+rl2S0caxaznv/deFFNAaKQ6MYhCn1Cssn2wzQ2ADHBgcrvyj1SeFWnhrjYPhhoQrrKoskwEC1Sppft3k8zEzaq6pPt1DZWZFe32PDEIgRzXqrC6dk1BHIH95+2rRFgHkpjv5G6iA1SewPu2+Gcc0MzBKbZqJk9TDoX7tiS4gY6dDoP4NSw32BKP0jmxa6NYxY2F+WOpJp+NDkArf6K8g1GPnNH+Jz33TpScFeizOPEOggiWruV6ZwoGW1P0rOEuGQ9E21dpJPinyUZZRGgiPLLIwxhULPDvOh1AXU41/mDzcU1QntTuNDs0y4TMViphL/IJxBqFKKS7JliGxg3kP7wqtgjFnxZpN/m2T0ULFWplvWCJxBxDb6I9sl0NA4NypnGucE0E2NDuoG6jAoXI0Kzh/fbOz1pHvPX6ZcGIVJ75qyS7Nw7GHd2ttqskwpQIxPkh/DOOAxySKGL9bgRKlVtXvuO/cYlUGtavdb1ySAFP1KqmvHBKhQlFauO1qNFY3cqWuKI98QjEHwYt4Ws1SkaJkemmrTCOklhSr+2h6JWHUY7Q7aWttkrUnFF8Y/u1DESZ0z+lvScOhpvX9T8lK5kPRNtGLmY/8ghWH5eu8Hs3igbKEq8iO7MdRFyOcb8k4TIPkw6HvSH9sYwGWRY49u96SxIalyo3LiNNhJac8D24++bc0wyRbGG4Zi08ZBvrpHjQMjjNEy7iPzMdDY+OcSXysvONwVkWbia7FTR9XIBuZPszSwVYRyghqLVWDMEP6HqybHKNlowXryctsIkBCFWtcL7yj0BcAm8jLqiW3VXUFi6m7aQK1xkELua8NkyBFZC4NK832BMOBfu2JC6XnNtZFyLnLCMcjkgGvrT6dkxE2dMqYr9wjJLLwCN/pKkFwwLaAK6l/PefwZ5XbSCoc4qEiJLv5rj0z1VYF+W4ZW2IGRbS0zyn+OfMxRlXuyV5MwyB2wetpS8zDQQNnbE+J7HwnsLaxK+n+iSMQIxSqCI88MmRjxJ4Yer1i4bAyDV3uCogWATPwbk3b6aMBhiRaiR4essXC4Pmtq3jnhzCyDbhYT61jEdeBLl0NmWOQ11AbeH8YgwEXtZu9Xx31hnUDaqs5nt3CtWZFDyjP7UbBZzUKiFqN8wCW5MppG09E48DAZJt4PtwTM5exDi1PqBcVY9CuCO99opFWdSi57U6RJRMCgX4J3qxjwefFmimOPPY0Uka7ze/8g5GWYCrv6W8FgIDjtVuYu2xTEGcVrxmOnEfwluTLuGrcsoDCJS1+DQtSEvFSJLt5P+nyYXNkajk+qTZhVhSrzN7sw0Djoh3OKT14R5HzRJ9JPz0y0FdGWlw6WEKUUuAe/Qq9MrFBI63vDN7pl4WlQA8tOw3S4BYECvnvLLJxA2F/6g4YI9fwU1xMSe88d4H3dTt5v203ENIVGzh+HNfgBiHLqB7coaMxE5oOqS9pgmE3xTodji2SlBYlCzjOvXOE1rQbyO//ZHeBJWT/uL65IlBHZetNblxSwEMQS/xOWWLhBoQLGfv7cSLSZhFvLLsJpyGmpIupDiwDUWaUzqxLbkKElxS762h6JSBR47VrCX+5AoG2xe8Z7k0i8DYVzw1NnUKAEiTdfg0KMsL1t2Sr2D8tM3VjZlpIjyny4Dex66grzdMBFudtL+k4TENEJ8U6KVsZAlWmoOoo3+0zENV1Dvxqveb0pOcZy14fLLLhl8V6SW/dZ0Sy51qZr/gj8RYUG4yfnHO2QdcMCMj/WCFQA2Y6+X8dE5GCFJvpWiwDcHLU+8hfLfRD1SKuix2eHUMwNjWpuctItuCiwP8MCknDEVbEW0jPuiWn8ZBhD5q+ySJhFmQfiG9MMxDXoGpIfslC8ZYFul2p6mQmMka1Wm2PbZNQwyVrmF5MgvGCZWp97n2TMZNUuuuNORWxcFNwKsmvOQOR53RLif9UPf/3EIsJv51SoQIknX6oP3psrnZE28k+LePlhwXaOW5M01gIij+M3vxnULbnba49fNxHsWcFf2hO3TIVgzUZzNvcckHHtGoJ393WBADXHW/uru0iwfW1LyxbD+Z1MgA6CP9tAnCHEP5pK30S90GTXUkMihgAwacxCWnOzTPQBoRrqI4c0sTi1xoIbxmmZ/HyC2o5zqzHBaMl29nO+TdjojduaR4dk6CHgJuoy6kEF5E0VT98L53DJQa1q91ufNL0FrSa2DvsAlGSlarp7WsF96dH9Pp4qy1yceaxihmPjJYRZyUeiK8cx8CnpRo7acvhlEPnNH+IL3wDoAOFWwgeSBMBN2CLGarcghECILjueY+WQOHmNMuoWqnxwXeFTiwdbaZgppWvSZ68Z1AXU30PiS14R5Tjp/v4PskggafluziPjONkhpVb7c68AwExM3kPjqqs8qHTJipZrh3DcIIgGSl+OCIB9wDa+d+s0+NhIkl5CC/oI7AHlDrJv20XEDbwGSh/DBMBEtbKiH495TMxY4tuqd694mDz1LpZe2yCkAc0zqwunQME1oQbCQ//ZQcRnGqkKWuNAzUH4SqJPj3y4PP1OsjPvGbRpgU7aD1rpeN3BiUrHY5tknETJPvp6sySAMaMBIZ+CNNAx5Rvr+lqIXDAt1RvbS28J/NXlCuYnzxjAJZgi2lemcOQB2GtnmhPcwPR5sTKvW89czEWRC4sHJ2mYWbVK4nrzEMEJuPtLk18zPexF5Rvaf8ZI3GHQMqYjy1ScEeBjtiOaVKh8aI561qKjoIRB9Wbzf5d04BSxDoJztgicQNFm0jLX1P3IdNcSAi+KMeDNiELeT9NBxHGBSq8bnwTkceRyA1erbUjMRd7Cvl+fIOhl+WvKb990gQWdNqY+oyjwIPEu0if+k0ZDuVwT7tvDXJBU/Rb2E9IwnDm1Su8j93CQQbUenlNagRHZqblKsn7LXJF9mULPR58QzHSZNpt7ZzC4Ae0f6xpKiVgAPNwKxnLbRfx5xWLTAoc8wEiJbv43k0i5VY1TP55i+Ki1VImy6k+mfOhlyEa6E5NFmFmBbpoi8zzoQOiLE9ZnQ03sPcVyjhPrBdlZfQ6OO+99iAH9Q7Yjm2SZaAjvV+qqq6CodMl6xm7LZOgZtWLLf9cMhGjRZtIjhgi5+FimXk4/px3gceUT/hveWMh5uUqzG98YqHWEcup3nmlVyHTLq6Kb/lHAVf1G2keLYIw9ybaeL+9swTyZS95HvtFl1FFAI4cDM2jNQVlysk/3AKAZ6SKGN7I5tDGhSp9rH5xI7JmhUpoGwjAtdX0v2pePNLRZwR7re8MQ4SXxW+vmd8GMMH2lRvJPvkD4UbFOjgu7OMUoiQbDU7NJpHW1PxLORuSBqD2dW8pv50ScMc0LgwfbWMgooWLuY7okzDWg7wLCYyoozB2oSvZ7613ZWRUSkj7/iLRp9Vb7c6to3FAI21Lfw4t4vWHZZp5GyzD4ULFGgmOOCPxdgRfyB8NB6ZAY80pbEu/YwG2REpt/93zYEdQ3/h+zMfjlkT7rV0tZZZAI+o6KPrJgbAjBLvZf9kTkRIUuuh6jJPAJwTPWN/PZDcRBBCurWuNM4FD9ft4XljC4HPxf3xr7jKFxlUKSO1rxFYyR+U6fY9Nk/C3BZup2ig21dSUzoivzIfD1gR6nykqkXLUpsR7aGtsQwUlVXo4XvxH82Y1q/kOiQaRdnWdfmg7JkBwkif7OC+NogH3leqMHp3iJCaU2/iPiJOAc6Itywn8HGK0JvW6KYv8YwEzFPqYD21DFEPlWjmKn8YhkZJtzz6mg72wwyUbWLstYzEH4BqIuoghwWcVT8nvDQPzYAJNaKjvLMP1J3XLPS7N40THZApsbjxDEaahyrmvbSFmAZM6G516LZPBIwWqSd5MguDmVG5pfm2jEfPE+8hO6vE3gWQAq2g/zXdgR3V7WF9MA3BGwGo8jy2yEQYEWtitjzY3hpbxutnrLCOBp/GKGU/sRhEGhOsd7kzCwMZwKq+pKkUhdKdEz4kffeOgE2FP3O1sk6CCJctpGt1CwUcEnTs5e4MGoPbRimnvWfMQp5Qr+I79hqQmkes4TuxXUNfHbS8pjR3nsRcUr2h/7eMxN1DK6U64YrBj5Sv5PnwWIVEHPZ46T90jYQMl61jeGYPhRgReGK9o5oH3pJ/IDhgiliHCDHgY61ghUANne+hvDTIwtuTrvG5ccqVGlTvpui21h3UCOrpZCi1zQQMFe7i7bZLRUvH5WK7Z44AnNCsIa6pFp3H1AG+4P21nYDd1f4mv7DKgR7Bq6N+MBhXGhbptqFu1U3aGVUqZ32liIWdVCi0e3GIBZoDOiq/MgySWZKv7aEsUEBDjtvsYHlkA8ed0GjhebJK0ZjS6yb/s9nV19HmrGTuCouEnZRvZjj8jsLZVSow7vEZBF9XL6I/913WDgC2/XX7cQvB3Rev5f63DsTYxbhkvDLJxx2XaObqcEqGwJzx/Kk7tImWHxZpN/zyz1Rak6z3aqAKhFwVP7TzoALYxw52Yyf6dEsUnJZu9L9wDQeeFW3j+zPfgBlXb3V+9VDMxg2oOqL98xyH34fq5fjw2wTZE+pkPySdAxyTfWW8rNKMABBWL7C7tckCT9csZX0jCADcFO2yPfAY1xHWqCVkqoQf2VuG6OL+dM0X2ZQs5yswCMQc1boivzIfA1wQ67+gP4XKwQ7VrCXtoFnBnAWuJih0j4PZgg8dBHyJhtn2DYO3PctJFtjGKGa+dg6DHpI7I3gzSEHeh6glOzMe0A2dP75hNeKCw53RaSZ+NosVmZNssH90zABe1Dtk+eVNhITc+Ti4fnfIwE8FoSX98ozUXtAst/L0Gg5dVm0jOfFNXkXfJeFhP+CLBpzEKmb+9cjQCFAsYKi6jsGeRyHmvtYtooDd6ClnK6YMxh0H72W85EjDWUfq4Pmnj0DPEj1hfW5VzAUS0uvwu/aOR0/XLeU/sg4QXRIp5+wlAQIKUKjidaARHZqZl672N/ZMh1hFva56YEpHmICrpHhwzhJeleutpKyWBEeO2C9gOKQKxp9FrWN+IE9A2RHrJGhnC8HbVeW55iyZCcSblO/l/6RcFQ0eanB9dAqBihzps3byCEKfyTU/5jAii8KeUb2mPqSPxl0X+GV8IYjBHIUopqpwSofG3Pe+POkmwodMlq/kPnLdhhiAaCLpuopDHZCqZu18S5zAyOXgZz+0CFSe1+tnPHYNkxgT7vG49s1By1LoZT2mkJ6HTLq6rPnmCEXaUzyjP7QOEFpWuaB6dC27YVd9ZD/ukowGEoKr4r9kiYRb1eq2rHNLwU/UqqJ6pQ+E2RQoJWSqhB4cW1Tttjm2XAddxiimenTJFMmS6be98wvDDVLrraHpUUKGTtNrYa2xDBSelPxjaHHLQ9nRrrar+E0WSBI0/mVtDBoQXkaoYPy1TcbYhP2w9XXI0JBUKCI8MU8BX840PWFnopqWjhzpoL23npaM06uheaEeDM8fe2Y4NEsmPbKxLf349wsVjJ7ot/T1TkDdQG2nvWCPhtmVPya4NAqZBoj0oDGu8M2FjZDsNLv1yJMdUm6xvTJMFota6zV79tSdlAitOqP6t1yBnFPt4q23iJBdVejwufSME1/RriS76JWYlsEXrOHuNQ5BW0St5Cx2TJNP0esjL7dOVx9Wq2R1qZeY21mG7ad/JYkEDJMoZ6syC9fckqt3vnCLgd8TL2405RYFgl6UfiA89E7UmxetIGhzioSIkmwkK3uLABgX9izgKIwag9qXb/W+dF8WEJZqZPknzEHelv0mfTAJxZje9b5kMzed0J5XLLQ0tsrBTF8rY7o1CsPdkDtnf2VNhITc8T49KSbFhB3FrOQ89s+FH8Bop7rx2gfYA2ojPuOenQcJdCMnrvDeAJ3QLqAuNMwD2kN/4fszH4DaFK91erVW3ZQIK2+k+3NJlZ3ULuW8ZEoDnZR5pbnniAFeQmzkPW4Rz5VCAiPiv3AM1ByR6uCscQgF3oGoI372m0aZkCw2p6mXnN2b1/imeaWJBd3GLWD49IyFmhF6JH6jSgBcAKO45ajUwUTNQKR0v7RKRc4XrCIodUwRnFJp9Ti0mkBal+W9YK4Kj5bclm1k7DLOhliEbuEocgjEG0eo5/zxzJOOj/dsIPMz3sReV+z0OzbIhMxTbLB6MNiG39dqdzgwWxaPyeQ4OX5m3tOMka/lvzMeFFFAame8MdoCnxfuYy1yi94FyLSgMr6zDxSeFmxl+zPcRhkQP+S7d87GH4S69mg9VgzBD+h6p/jwXICeF6m2P/FbAJgUqPC58sgQTx6oYP0ulZpV2lFuYDrkj4RexK7mfzJYRVwBraA+5QuE3xbtp+E/RBfYSpTo5yyxjEYdxjnxazHLhNiR6ze4d18H3BQo7aAvVYIBjUCkJe20SwZfVLxqO7TPAdxCKmc6MghEHAa3+fQoCU5W3ZQt9bj3j8dNnOpk/WfCA1xEvSM8s11EXIzk/eW0s97CnFf9oT313gRfkOlwfzOIwFsGu2978EnCFYykOPt595iEHcWsYz53TJRe0mgi6bKKRo0Rb2Z5cc0cxdww4vK78o9UnJfuNy4/yVMZk66laLcMVRpU6Sc7NVTYFAgrb6TotA7GzBRvY+4kQUVIUyvlvuePQM8a7CQ7jSziQQEWreD+9d6UH5cvNb5yWEVekqum77ZKFx9XaOO1rpEN2xrSOKW/cJwEHxbs9Hgzi4UY0bon+CNPQdsQLXyivBSCBl+wFhr5ZA3E3ZS/87c3HNEcE2onejLa095GNj8pLI2JwggAqnU48owEnNSuMO7nRIKbR6dg+jMOQ5zMdb+lMHYYUJhXaOCv9E3GHVFtYjwyDFKMhavk+3MYEAtcen48arPLRR2Fr2assw5UW1RsY3p1C1efVn8CxU+LX8HOJeHhfXGMQZ/X7GBejbMQiFo/47j3jtUb1msm6LOXmEfIqOi2/vXJwQwTbeI+cM4QXVXtIftniAEcUymzrq3XXRXbQqzh/TWdgR3V/ia8N81QW9HpY2+wT1cfVrijp62EGBtZF+tj7yWGV96WaCUrNIoGGhHrNK0zDINNWv6/pKmUkQLaEm9lrbhKh1xWLmZ89IrRnZH/p3g3S4cbF+W5Ji2MGoCbU3ygf/KPhw2Wa2X5J8xA2ZKsYmyi3lATj7W6dfNxzoFcVyzlL/DLR9lSeGAv8otHD5bq9zgwWxaP3PY9vLvmy0WdxahivfLIhhjT+3f58wsXn1Z/IDmgjt0HCXDxK700DsTZR79r+Wacx5kUKqD8dwtVjdH65TyykR8BjLm8NnV3XIecUm32PjeO0F1Xq2H5p4xG3lbrMLtuUF0V1BF+4b3kiEZa1r4kvTNNQk/SaSOvsAlGSlZq4mC/xB2am4bk4393z4XZ0qlhazJIAwmUr2KtMx8B2BPuPOB8FgKSnZb+IH1wjoXdhalhODVfxVjUa3U5dM+VW9b2OrQuSs+EmFdodbxzTdYf1/sreDLIxAmHp2ZvNo0G2l2g77X4MUpAXlB9oPr2zQaMV6oj/jVYiVsFIqd/d0nCBE83/Ok780nCmsWh5r21jMCaEC43+fMLF53QqmH4dF6fhojl4qF78s7F2UQvpX53z8fdQGrjueILhVqWefVy84WZxE8obnb6t0gVnFR8pD5xD5NIV6ohqjWMU1wQL6H6fZHf1dQS7eJtpIbEWYSq570jDIVcFb9yrKWLhNnUauOn7xeZFZrUrGd9pRqXVdOs4P1gTYQdEboivuNOAY1VbPim/BTAQtvSvib5ZAwFH4WpYTkgTMPcVzy1OzSLVVTT9n6nr8xOAh2GLqX458iDWIRrcHvyisAbUz0gvKJOBs6JdDiksHEexZwU6LQ7NMhBTFErpa/yyMGZxSjk/3cIR8Fc9Hl4arSLFheV6Sa4JZ2OHgBsp7/0WhOOg2YhufBO2VTI8ONhveCKht4V6zS1cRxK2BVt4PwzzEbaRysg+fITzMnMqCknvHcMw8wXrycttIjFG9LtcLg1ydNckahi/mzQDAWQ0uyjOvGdgR3V/iG8MskTz9vtsjq1SYZehWqn4TzUXkkYlS3ir6WMRF2GL6UrM0oFGNR6Ir7jSgIeUn0tr6xTkQZc0f4geLfL006GvOP7s87D3ZBsZr+8SAGcV/Sscr1DWoTY0631vHMOR1yEaqO858vFihQu5qyiRAUfyTKsIDL2D9CbF32lPCSLx9lROGF+sc2AD5dvtzm0yRaAjvVt+jjyDZUMle+m7LMPhR+ROGW9YIpXnpYsYvw0Hp5HXDancrowSoXc17/hvDXJUxyQKaVosAxAy1RqJv7mlh8BD6nr4ii2SATMFa82NrQOARzEear/J4nDGVa9dK09nd/BUdLqML53iUfP0CxmPbfYSxtBoWJ6twoDm5arZ7WtkZydnMblZ322DUMdlmv0e3PJV9lTb2Q4N58AXxR+vicpF4HD2gCuZX32TEBbBalhOSBLwdlTfDUxMhpAWNR0+DQvyE4W2NW8p7/yiBUNlCihaHXI0JkV7+I74khDToi0vyciooWA2ESpZj6kisCflz+w7OELAdKUb+R+pd4WCcm3/7q4s4wC2YWuJ7hmCIQZ0Sv3+PULQxtDauG58Z6Yhxw04vK7MssGjZUupPs3nEDZ0f/kurNfhhkT73ZottYd1A/pbnb8s0mVnEfvI370ykTIVCowuXHdB5/W7CH9PZHeBZQCqiD4cF2GHBF+JvwwjhBcUm2gf3RPlxoR6fan70QW2V+XrDWsv8kX2FZr4KskW9fQk26nfXefAh5UbW2gblZAxk7b6rS0dErGn1EtoPuxX8DdE2sja3rLBFsX8X3ka5kKxVmGLGZ5dEmCzZZpZKh0SkWYV2xnrzIMgNzOMDk19DCPkJoU7GVsZIRAjFYoIr61WIAe0btneeVKhUDIZy35eTfYhB3FryW+d0lUXhO4YvnziNQNGC9kLXRMnNTI8OLmqSAJV40U7OT8dtzViNkqYPw0X4QaF29naLUWWcZNKHqj+rZJlZ5TPKI99goQWdQtMLhzXQdbkC7lv+yE2QfRV77tvDHJAN7U6HYseIuA3BCu8jw0SgYehW2ldawX2Jqfhu2kPfbfl0+GrOH5cUkEWVH6sTvjx1LL1n45ZylRQcPORj6o+PfNhxwQ6Of9YErA3Fc/ofl2SwBIvgBs724Ki4aexjjxbDyMwE0He6V5McyQDIc5t28xzoWczXW49fTwy8KONBWbPvbPRLzrFzB9shiHHZRoNKph3JaBiHZ+fDv32xYQFOjiv7MbFFcYJKsqIBkXHJIuY33wzl9UWqVrZ671TcAfUP/lPfEcRhpRP+R7do6VHlUqIGizl52CXesq5+izDoZZVi6jLbeKk8jQurAypxuFj5aupfotVYyTQZkro/61yRQcFz4gvnJYQR7T7aH7FbN5XoVsZmEtlV5JMiM4q/30j4aYVy3iKyQdF9LQ7HcuI8oDG1W+KzRnlgQA3hHq9L/3n8+eUK0nruBb0ggBPyS6NktF2NZ3bHK9Q1qF2tTt9bxnzwXY1aklaHeNUJlS7eFvMgmQns4yvKYwNN1QlESvpHp13gUdEmvwfzHNw92QO2e8JUtFBNz0vLi5cknVjBL/N3RmmwKLlKuivTBLVwuD5GbteU7Yhs1xYOF9Ma68o9D/5D32TpMw5b/sefMMBF+WKiMoosDMz02vejXoMw3DmQd6NrF1CIVIUupwvzWMU1sSKWH6PZHeB5XCqyH/dlsUCYc+Ln/jDEAeEPi2aqObUQnFYyVgvNEf2F4XvjY38QjX1FXuIL4wC8cYwKAn/rOMwp+DPi60bZSAQ55Q7uZtIp9PHFYtMz2xDESIkGw2K3dJxEiX9/0mKNkKRpvXfKZ5ct8WEVe7JXp2jQHKFenze/GOAdtPtbikoTPNxF9EqKY/sZ4AnlJuMH8xyxIeVvj3vTIblgXMMT+6+TIYEJpFLOT/cszUzYDlZrqzmg6e1+/iOaCLn4SJJeXgv6COxN4EKyG98ZzQCNMsJTnimRWRlmshaLZWWYeI62knKLMOhN9H7eO88M1QVZaooztzTAMZQuozrikVmAbTU+owKLJdBNzXauTs5ZjMndD4pvq2z0MbFHs2ruhQzdMa1Whl/Hdsv+LS/aX7cwoE38Cq5/5yHwAewK1+NOWRQ0Oelv4nfCQKxp9FqaJ5Mp/B2Rcu4ahnCgZbhrQ+oayZCUdIky6k/2Rcix+VL6EodY1QmZRoIX1xzJCbSTc/pCE3TIWcBKimPqSLxljSOEDHzomAXtQL3wUlSMUD3Pd+Pbvl2IaZ0Lwi/rdJBQsSLLf58wnCnxIrsnh0DtvX3DRi5i7zDkfc0P/hvDXJUxtTrCNotorEGgQ6ZTs3hZnGDLkpprxzHIQf0qg2PrUOBVkTbXC59h0BXlbpsLyt1cwB1Fe+4r9wHYZcRKxgr+MCBU/T7HI/dUhEGxR4reDsFg3SGtPp4q8lhkLMlC3gqzAYRFzT6qb5o0zDzVLruXTv0AKRjtDtpa2xDcTbBa4n6HOMUZjCK2X/9ksGyJT2LO8si0pHnFMt4S+nwYQcxGqlO/aNANkHryM+Ik3B384k+SfwYo/A2EStJX53SoTPQygj/uGNgB7Te2U6NFiGRcn1eXh7pskF2AWvpb83SIIIgGFkPTBKQ00Sr2f8IIufhY9l5CC/oI/HXlU/5Hw1zgeIUCxgqLbKhtiWOmA8ppedgIkoaadrJgBHnUfoJH41j9BTE3mpenKPAhuTrqN/vZcfldwX76R/NMvAz9Tq9bmyS0NP0itn7CWYV5kWrCf1OkSRGxvG6GX59gkGnYU9pDixWELbke6m7TaPRo1TbTz06NfCxhvDPi74pAoE2sWnJ7ygRwJbFuqlePfLFVKW9jwn7QvZFtWULeE9Z87CzZQoo711yMQKEqmjOWFdQR1JJP+lsnPKEJsWreEv943GXoMs5T7w25If1qp3P3dJ1oaMsPjpOzUNwoyWrWL5t0kAixOp9/uxzoNNEW9jbXSL2JTONKWyvLMeBtiHv+77JY4HyFCvoruzTpUQEmqnaL2V2cVJerqv+3KMRdjH7WX4pEkBHMfqZf8njYUPE+6l+j2XPL3vUm3jfvZdhFxVviF5cMuBT9Ep4D32ilcREbirpm/XH5yb0nijfzCORMyUaLR+8AyX2lM6Ir8yHwZdEW/uNOEXwEYfgKvl+TVfxxxWLSY+IE+EiJctpGt3yEUcl/av9C+KikXd1y7mPefNxRzR6mPofcnDGtRt4bvhXUDdDKT3YWE7ToWcFekl/DdPFZjTa/B8NM2SHFS7Z/h1CsIBX2Q3+GqySMWdRaUkODbNwIsVa7f8sckEjRFuZu7gg5+FimXk4/px3gdeBCrmv2WJQltRK+O7cY7VGtTu9Xj1BZ7HyK26prs3HIXMFezlPCfbhx8Qrs="
};
