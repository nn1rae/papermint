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
