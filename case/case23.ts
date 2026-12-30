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
