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
  "encodedSolution": "dd1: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"
};
