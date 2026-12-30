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
