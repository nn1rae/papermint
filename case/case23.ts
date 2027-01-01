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
        "text": "Completed by Rollo Amory, managing director, on 1 April 2030."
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
            "text": "The deadline applies to counter and online submissions."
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
            "text": "Solely from readers of the Intelligencer."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · IN-02 notes",
            "text": "Payment is taken at the counter or on the online form."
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
            "text": "Every notice is printed in full and is legible to all readers."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · PAGE-01 notes",
            "text": "No notices have been excluded on grounds of length in five weeks."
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
            "text": "The managing director checked the masking under direct light."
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
            "text": "Editorial responsibility rests with the publisher."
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
            "text": "The paper can set a single sheet by hand."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · STOP-01 notes",
            "text": "Mr Catchpole completed the manual test in eleven minutes on 28 March."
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
            "text": "Reason for restoration: liquid damage."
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
            "text": "The till receives payment confirmation only."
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
            "text": "Six authorised users, including Marjorie."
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
            "text": "No terminations recorded."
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
      "title": "Evensheet trial correspondence",
      "subtitle": "Quoinhurst to the Intelligencer",
      "categoryLabel": "LETTERS",
      "date": "5 Apr 2030",
      "author": "Rollo Amory",
      "messages": [
        {
          "messageId": "m-01",
          "sentAt": "15 March 2030",
          "from": "Rollo Amory, Quoinhurst Ltd",
          "to": "Octavia Quantrill",
          "subject": "First fortnight",
          "headerPin": {
            "pinId": "d06-p01",
            "contextLabel": "Quoinhurst letters · First letter, Heading",
            "text": "From Rollo Amory, Quoinhurst Ltd, 15 March 2030"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Quoinhurst letters · First letter, The figure",
              "text": "No death notices appeared in the first fortnight of the trial. Previous issues carried death notices. We have not attributed the change to Evensheet."
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Quoinhurst letters · First letter, The customers",
              "text": "The Intelligencer is our first newspaper client. Evensheet operates at 1,400 sites. The standard page is designed to be read during a journey of four floors."
            }
          ]
        },
        {
          "messageId": "m-02",
          "sentAt": "5 April 2030",
          "from": "Rollo Amory, Quoinhurst Ltd",
          "to": "Octavia Quantrill",
          "subject": "Friday collection",
          "headerPin": {
            "pinId": "d06-p04",
            "contextLabel": "Quoinhurst letters · Second letter, Heading",
            "text": "From Rollo Amory, Quoinhurst Ltd, 5 April 2030"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p05",
              "contextLabel": "Quoinhurst letters · Second letter, The brochure",
              "text": "The period without a published death notice now stands at five weeks. Please nominate an older resident for a photograph to accompany the proposed brochure entry."
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Quoinhurst letters · Second letter, Collection",
              "text": "I will attend at 17:00 on Friday. On signature our driver will remove the existing page computer."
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
          "text": "Parties and legal advisers"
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
              "text": "The standard service includes Good Manners, No Holes and Room for Everybody. These functions shall remain enabled for all customers."
            },
            {
              "pinId": "d09-p06",
              "contextLabel": "Draft · 1.2",
              "text": "Quoinhurst maintains a common word list for all customers, subject to annual review in January."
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
              "text": "The Intelligencer shall reserve space for material supplied by Quoinhurst’s partners throughout the term."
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
              "text": "Quoinhurst shall issue a response to each change request within ten working days. The answer may be no."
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
              "text": "Title to the existing page computer shall pass to Quoinhurst on signature. Quoinhurst shall remove it on the same day."
            },
            {
              "pinId": "d09-p10",
              "contextLabel": "Draft · 4.2",
              "text": "The first year’s fee includes a credit of £1,850 for goods already received from the page room."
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
              "text": "£26,400 over three years, payable quarterly. Either party may terminate on six months’ notice."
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
        "text": "Later queue extract from 5 March. Total 94 notices, including 39 death notices. Sample by date and category."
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
        "text": "Page 14, issue dated 4 April. Composition and output events. Standard body type 9 point."
      },
      "sourceHeading": "Came from",
      "entries": [
        {
          "pinId": "d14-p12",
          "contextLabel": "PAGE-LOG-14 · Row 01",
          "timestamp": "Wed 3 Apr 2030 14:02:10",
          "actor": "Page 14",
          "sourceIp": "Page maker",
          "action": "Loaded",
          "target": "Thursday layout",
          "outcome": "DONE",
          "detail": "Body type 9 point"
        },
        {
          "pinId": "d14-p02",
          "contextLabel": "PAGE-LOG-14 · Row 02",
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
          "contextLabel": "PAGE-LOG-14 · Row 03",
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
          "contextLabel": "PAGE-LOG-14 · Row 04",
          "timestamp": "Wed 3 Apr 2030 14:02:12",
          "actor": "Chemists",
          "sourceIp": "No Holes",
          "action": "Wrote",
          "target": "Open Sundays",
          "outcome": "FILLED",
          "detail": "6 cm. Used once before"
        },
        {
          "pinId": "d14-p13",
          "contextLabel": "PAGE-LOG-14 · Row 05",
          "timestamp": "Wed 3 Apr 2030 14:02:12",
          "actor": "Page 14",
          "sourceIp": "Page maker",
          "action": "Checked",
          "target": "Column depth",
          "outcome": "DONE",
          "detail": "Remaining 0 cm"
        },
        {
          "pinId": "d14-p05",
          "contextLabel": "PAGE-LOG-14 · Row 06",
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
          "contextLabel": "PAGE-LOG-14 · Row 07",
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
          "contextLabel": "PAGE-LOG-14 · Row 08",
          "timestamp": "Wed 3 Apr 2030 14:02:15",
          "actor": "Lifeboat supper",
          "sourceIp": "Counter",
          "action": "Placed",
          "target": "48 words",
          "outcome": "FITTED",
          "detail": "9 point, printed at 5"
        },
        {
          "pinId": "d14-p14",
          "contextLabel": "PAGE-LOG-14 · Row 09",
          "timestamp": "Wed 3 Apr 2030 14:02:15",
          "actor": "Page 14",
          "sourceIp": "Page maker",
          "action": "Checked",
          "target": "Margins",
          "outcome": "DONE",
          "detail": "Within print area"
        },
        {
          "pinId": "d14-p08",
          "contextLabel": "PAGE-LOG-14 · Row 10",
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
          "contextLabel": "PAGE-LOG-14 · Row 11",
          "timestamp": "Wed 3 Apr 2030 14:02:17",
          "actor": "Crossword",
          "sourceIp": "Partner page",
          "action": "Changed",
          "target": "3 across",
          "outcome": "DONE",
          "detail": "One clue, one answer"
        },
        {
          "pinId": "d14-p15",
          "contextLabel": "PAGE-LOG-14 · Row 12",
          "timestamp": "Wed 3 Apr 2030 14:02:17",
          "actor": "Page 14",
          "sourceIp": "Page maker",
          "action": "Checked",
          "target": "Fonts",
          "outcome": "DONE",
          "detail": "All fonts embedded"
        },
        {
          "pinId": "d14-p10",
          "contextLabel": "PAGE-LOG-14 · Row 13",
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
          "contextLabel": "PAGE-LOG-14 · Row 14",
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
      "title": "Evensheet settings sheet",
      "subtitle": "Production profile, Intelligencer",
      "categoryLabel": "SETTINGS",
      "date": "5 Mar 2030",
      "author": "Meera Tolliver",
      "docControl": {
        "versionPin": {
          "pinId": "d15-p01",
          "contextLabel": "Settings · Version",
          "text": "Installation profile, unchanged since commissioning"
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
          "text": "Installation staff"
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
              "text": "Word filter: enabled. Match listed terms anywhere in a notice, including within words. Hold matching notices in Later. Groups: rudeness, drink, illness, death, politics and wasps."
            },
            {
              "pinId": "d15-p10",
              "contextLabel": "Settings · 1.2",
              "text": "Input channels: counter and online form. Record receipt date and time for both."
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "Settings · 1.3",
              "text": "Later queue notification (“Tell somebody”): off."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "No Holes",
          "clauses": [
            {
              "pinId": "d15-p11",
              "contextLabel": "Settings · 2.1",
              "text": "Column depth unit: cm. Measure remaining space after placing submitted copy."
            },
            {
              "pinId": "d15-p07",
              "contextLabel": "Settings · 2.2",
              "text": "Automatic fill: enabled. Generate copy to fill short columns using typical notices for a settlement of the same size."
            },
            {
              "pinId": "d15-p08",
              "contextLabel": "Settings · 2.3",
              "text": "Identify generated copy: off."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Room for Everybody",
          "clauses": [
            {
              "pinId": "d15-p12",
              "contextLabel": "Settings · 3.1",
              "text": "Default body type: 9 point. Retain paragraph breaks."
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "Settings · 3.2",
              "text": "Automatic sizing: enabled. Reduce type until the full notice fits. Minimum size: unset."
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "Settings · 3.3",
              "text": "Output: send the completed page to print and to Larkvoice."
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
        "text": "PASS. Manual setting by Mr Catchpole, 11 minutes. Test copy: “LOST. Small tabby cat, black paws, from Dock Road, on Sunday. Fond of ham. Will not scratch if you sing to him. Bring him back for two pounds and a thank-you.”"
      },
      "coveredLocationsPin": {
        "pinId": "d17-p04",
        "contextLabel": "Tests · Covering a name",
        "text": "PASS. Name masked before printing. No name visible through paper held to window. Removal of the bar restored the name."
      },
      "validityDatesPin": {
        "pinId": "d17-p05",
        "contextLabel": "Tests · Putting a page back",
        "text": "PASS. Page 6 restored from the midnight copy in four minutes following a coffee spill on 19 March. Bowls results verified."
      },
      "accreditationNotePin": {
        "pinId": "d17-p06",
        "contextLabel": "Tests · Stopping the page",
        "text": "PASS. Miss Quantrill selected Hold at 50% transmission. Transfer stopped immediately. Printer confirmed by telephone."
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
        "text": "March–April. Sample of daytime access and all overnight events."
      },
      "entries": [
        {
          "pinId": "d24-p02",
          "contextLabel": "SIGN-24 · Row 01",
          "timestamp": "Tue 5 Mar 2030 09:01:12",
          "actor": "o.quantrill",
          "sourceIp": "10.44.0.21",
          "action": "Signed in",
          "target": "Page 1",
          "outcome": "ALLOWED",
          "detail": "Code sent to telephone"
        },
        {
          "pinId": "d24-p10",
          "contextLabel": "SIGN-24 · Row 02",
          "timestamp": "Thu 7 Mar 2030 10:15:00",
          "actor": "o.quantrill",
          "sourceIp": "10.44.0.21",
          "action": "Signed in",
          "target": "Page 1",
          "outcome": "ALLOWED",
          "detail": "Code sent to telephone"
        },
        {
          "pinId": "d24-p03",
          "contextLabel": "SIGN-24 · Row 03",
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
          "contextLabel": "SIGN-24 · Row 04",
          "timestamp": "Tue 12 Mar 2030 03:51:09",
          "actor": "marjorie",
          "sourceIp": "10.44.0.27",
          "action": "Mask names",
          "target": "Page 9",
          "outcome": "DONE",
          "detail": "3 names"
        },
        {
          "pinId": "d24-p11",
          "contextLabel": "SIGN-24 · Row 05",
          "timestamp": "Thu 14 Mar 2030 10:08:32",
          "actor": "o.quantrill",
          "sourceIp": "10.44.0.21",
          "action": "Signed in",
          "target": "Page 1",
          "outcome": "ALLOWED",
          "detail": "Code sent to telephone"
        },
        {
          "pinId": "d24-p05",
          "contextLabel": "SIGN-24 · Row 06",
          "timestamp": "Tue 19 Mar 2030 10:22:55",
          "actor": "m.tolliver",
          "sourceIp": "10.44.0.25",
          "action": "Restore",
          "target": "Page 6",
          "outcome": "DONE",
          "detail": "From the midnight copy"
        },
        {
          "pinId": "d24-p06",
          "contextLabel": "SIGN-24 · Row 07",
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
          "contextLabel": "SIGN-24 · Row 08",
          "timestamp": "Tue 26 Mar 2030 04:10:33",
          "actor": "marjorie",
          "sourceIp": "10.44.0.27",
          "action": "Mask names",
          "target": "Page 9",
          "outcome": "DONE",
          "detail": "3 names"
        },
        {
          "pinId": "d24-p12",
          "contextLabel": "SIGN-24 · Row 09",
          "timestamp": "Thu 28 Mar 2030 11:20:52",
          "actor": "o.quantrill",
          "sourceIp": "10.44.0.21",
          "action": "Signed in",
          "target": "Page 1",
          "outcome": "ALLOWED",
          "detail": "Code sent to telephone"
        },
        {
          "pinId": "d24-p08",
          "contextLabel": "SIGN-24 · Row 10",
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
          "contextLabel": "SIGN-24 · Row 11",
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
      "title": "Evensheet settings sheet",
      "providerName": "Meera Tolliver",
      "description": "Production settings for notice handling and page layout.",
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
