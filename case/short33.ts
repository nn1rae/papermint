import type { CaseDefinition } from '../src/engine/types';

export const SHORT_33: CaseDefinition = {
  "isShort": true,
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03",
    "doc-04"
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
  "id": "quayle-lastout-2033",
  "title": "There Are Minus Four People in the Maze",
  "clientOrganisation": "Pinchbeck’s Maze",
  "clientSector": "Getting people lost, since 1897",
  "supplierName": "Quayle Ltd",
  "proposedService": "Lastout, which counts people in and out of a gate, and locks it behind the last one",
  "dataHeldSummary": "The height of everybody who goes in or comes out, to the centimetre, for a week",
  "contractValueSummary": "£1,320 a year",
  "decisionDeadlineSummary": "Friday 9 September 2033, 17:00",
  "briefLeadText": "We have been getting people lost since 1897, and until this week we had always got them back. In August I took Lastout on trial. It counts everybody in and out, and when there is nobody left it locks the gate and says good night. Most evenings it has told me that there were minus two people in the maze. On Sunday there were minus four. On Tuesday it said nought at last, and I was so pleased that I had a sherry. On Wednesday morning the gardener found two people in the middle. They had gone in as strangers, and they have come out engaged. I do not know if I should apologise or send a present. On Monday I have forty-four retired navigators, and not one of them will ask the way. May I sign?",
  "managerName": "Phyllida Pinchbeck",
  "managerRole": "Owner, and the fourth Pinchbeck",
  "places": [
    {
      "id": "place-01",
      "name": "Pinchbeck’s Maze",
      "kindLabel": "MAZE · ONE WAY IN",
      "city": "Nether Dawdle",
      "summary": "Seven feet of yew, thirty lamps and a sundial in the middle that nobody has ever been on time for.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Quayle",
      "kindLabel": "SUPPLIER · 61 CAR PARKS AND A FERRY",
      "city": "Swindon",
      "summary": "Two rooms over a roundabout that has five smaller roundabouts in it. They like to watch.",
      "tileAccent": "ultraviolet"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "SHEET-01",
      "title": "About Lastout",
      "subtitle": "Your questions, answered by Quayle",
      "categoryLabel": "SUPPLIER ANSWERS",
      "date": "15 July 2033",
      "author": "Gilda Quayle",
      "respondentOrg": "Quayle Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "SHEET-01 · Signed",
        "text": "Gilda Quayle, Quayle Ltd, Friday 15 July 2033. We look after 61 car parks and a ferry. Yours is the first where people pay to be unable to get out."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "The count",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "SHEET-01 · Q1 Question",
            "text": "What does it do?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "SHEET-01 · Q1 Answer",
            "text": "It counts"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "SHEET-01 · Q1 Comment",
            "text": "There is an eye in the arch of your gate. One person in is one more, and one person out is one less. We sat beside it for two days in July with a clicker, and it did not miss anybody."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "Closing",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "SHEET-01 · Q2 Question",
            "text": "How does it know when to lock up?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "SHEET-01 · Q2 Answer",
            "text": "The number is nought"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "SHEET-01 · Q2 Comment",
            "text": "From half past five it waits for nought. Then there is nobody left in there, so it locks the gate, puts out the lamps and says good night. You can all go home."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "Somebody left",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "SHEET-01 · Q3 Question",
            "text": "What if somebody is still inside?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "SHEET-01 · Q3 Answer",
            "text": "It waits for them"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "SHEET-01 · Q3 Comment",
            "text": "If the number is one or more, the gate stays open and the lamps stay lit. It rings your Finder, and goes on ringing until he comes."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "Mistakes",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "SHEET-01 · Q4 Question",
            "text": "What if the number is wrong?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "SHEET-01 · Q4 Answer",
            "text": "It is wrong on the safe side"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "SHEET-01 · Q4 Comment",
            "text": "Now and then a number goes below nought. We see it in car parks, when somebody carries out a bicycle. It only means that more have come out than went in, and nobody minds that. We treat it as nought."
          }
        },
        {
          "rowId": "row-05",
          "refCode": "Q5",
          "domain": "Montague",
          "questionPin": {
            "pinId": "d01-r05-q",
            "contextLabel": "SHEET-01 · Q5 Question",
            "text": "Will it count the peacock?"
          },
          "answerPin": {
            "pinId": "d01-r05-a",
            "contextLabel": "SHEET-01 · Q5 Answer",
            "text": "No"
          },
          "commentaryPin": {
            "pinId": "d01-r05-c",
            "contextLabel": "SHEET-01 · Q5 Comment",
            "text": "Nothing under 75 centimetres is a person. We measured him at 70. With his tail up he is five foot four, and we should be glad if he would not."
          }
        },
        {
          "rowId": "row-06",
          "refCode": "Q6",
          "domain": "Pictures",
          "questionPin": {
            "pinId": "d01-r06-q",
            "contextLabel": "SHEET-01 · Q6 Question",
            "text": "Does it take photographs?"
          },
          "answerPin": {
            "pinId": "d01-r06-a",
            "contextLabel": "SHEET-01 · Q6 Answer",
            "text": "No"
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "SHEET-01 · Q6 Comment",
            "text": "It takes a height, to the centimetre, and forgets it after a week. It could not tell you from a coat stand."
          }
        },
        {
          "rowId": "row-07",
          "refCode": "Q7",
          "domain": "The button",
          "questionPin": {
            "pinId": "d01-r07-q",
            "contextLabel": "SHEET-01 · Q7 Question",
            "text": "Can we tell it to wait?"
          },
          "answerPin": {
            "pinId": "d01-r07-a",
            "contextLabel": "SHEET-01 · Q7 Answer",
            "text": "There is a green button"
          },
          "commentaryPin": {
            "pinId": "d01-r07-c",
            "contextLabel": "SHEET-01 · Q7 Comment",
            "text": "It is on the wall of the ticket hut. Press it, and nothing locks until you press it again. None of our car parks ever has."
          }
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-02",
      "code": "BOARD-02",
      "title": "What the Board Said",
      "subtitle": "Six evenings, from the gate",
      "categoryLabel": "COUNT SHEET",
      "date": "6 September 2033",
      "author": "Quayle Ltd, and a pencil",
      "headerNotePin": {
        "pinId": "d02-head",
        "contextLabel": "BOARD-02 · Heading",
        "text": "The number is what the board on the gate said at half past five, just before it locked. The rest is counted from ten in the morning. The pencil is mine. P. Pinchbeck."
      },
      "columns": [
        "Evening",
        "In",
        "Out",
        "The number",
        "In pencil"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d02-w01-c1",
              "contextLabel": "BOARD-02 · Row 01 Evening",
              "text": "Thursday 1 September"
            },
            {
              "pinId": "d02-w01-c2",
              "contextLabel": "BOARD-02 · Row 01 In",
              "text": "102"
            },
            {
              "pinId": "d02-w01-c3",
              "contextLabel": "BOARD-02 · Row 01 Out",
              "text": "104"
            },
            {
              "pinId": "d02-w01-c4",
              "contextLabel": "BOARD-02 · Row 01 The number",
              "text": "−2"
            },
            {
              "pinId": "d02-w01-c5",
              "contextLabel": "BOARD-02 · Row 01 In pencil",
              "text": "Minus two. Who?"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d02-w02-c1",
              "contextLabel": "BOARD-02 · Row 02 Evening",
              "text": "Friday 2 September"
            },
            {
              "pinId": "d02-w02-c2",
              "contextLabel": "BOARD-02 · Row 02 In",
              "text": "97"
            },
            {
              "pinId": "d02-w02-c3",
              "contextLabel": "BOARD-02 · Row 02 Out",
              "text": "99"
            },
            {
              "pinId": "d02-w02-c4",
              "contextLabel": "BOARD-02 · Row 02 The number",
              "text": "−2"
            },
            {
              "pinId": "d02-w02-c5",
              "contextLabel": "BOARD-02 · Row 02 In pencil",
              "text": "Minus two again. Looked behind the hut."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d02-w03-c1",
              "contextLabel": "BOARD-02 · Row 03 Evening",
              "text": "Saturday 3 September"
            },
            {
              "pinId": "d02-w03-c2",
              "contextLabel": "BOARD-02 · Row 03 In",
              "text": "241"
            },
            {
              "pinId": "d02-w03-c3",
              "contextLabel": "BOARD-02 · Row 03 Out",
              "text": "243"
            },
            {
              "pinId": "d02-w03-c4",
              "contextLabel": "BOARD-02 · Row 03 The number",
              "text": "−2"
            },
            {
              "pinId": "d02-w03-c5",
              "contextLabel": "BOARD-02 · Row 03 In pencil",
              "text": "Asked Orlando if he had lost two. He says that he only finds them."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d02-w04-c1",
              "contextLabel": "BOARD-02 · Row 04 Evening",
              "text": "Sunday 4 September"
            },
            {
              "pinId": "d02-w04-c2",
              "contextLabel": "BOARD-02 · Row 04 In",
              "text": "263"
            },
            {
              "pinId": "d02-w04-c3",
              "contextLabel": "BOARD-02 · Row 04 Out",
              "text": "267"
            },
            {
              "pinId": "d02-w04-c4",
              "contextLabel": "BOARD-02 · Row 04 The number",
              "text": "−4"
            },
            {
              "pinId": "d02-w04-c5",
              "contextLabel": "BOARD-02 · Row 04 In pencil",
              "text": "Rang Quayle. They say that it is on the safe side."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d02-w05-c1",
              "contextLabel": "BOARD-02 · Row 05 Evening",
              "text": "Monday 5 September"
            },
            {
              "pinId": "d02-w05-c2",
              "contextLabel": "BOARD-02 · Row 05 In",
              "text": "110"
            },
            {
              "pinId": "d02-w05-c3",
              "contextLabel": "BOARD-02 · Row 05 Out",
              "text": "111"
            },
            {
              "pinId": "d02-w05-c4",
              "contextLabel": "BOARD-02 · Row 05 The number",
              "text": "−1"
            },
            {
              "pinId": "d02-w05-c5",
              "contextLabel": "BOARD-02 · Row 05 In pencil",
              "text": "Minus one. Rather missed the others."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d02-w06-c1",
              "contextLabel": "BOARD-02 · Row 06 Evening",
              "text": "Tuesday 6 September"
            },
            {
              "pinId": "d02-w06-c2",
              "contextLabel": "BOARD-02 · Row 06 In",
              "text": "118"
            },
            {
              "pinId": "d02-w06-c3",
              "contextLabel": "BOARD-02 · Row 06 Out",
              "text": "118"
            },
            {
              "pinId": "d02-w06-c4",
              "contextLabel": "BOARD-02 · Row 06 The number",
              "text": "0"
            },
            {
              "pinId": "d02-w06-c5",
              "contextLabel": "BOARD-02 · Row 06 In pencil",
              "text": "NOUGHT. Everybody in, everybody out. Had a sherry."
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-03",
      "code": "FINDS-03",
      "title": "The Finder’s Book",
      "subtitle": "Kept in the ticket hut, under the hat",
      "categoryLabel": "DAY BOOK",
      "date": "7 September 2033",
      "author": "Orlando Wragg",
      "meetingLocation": "The ticket hut",
      "attendeesPin": {
        "pinId": "d03-who",
        "contextLabel": "FINDS-03 · Kept by",
        "text": "Orlando Wragg, Finder. Everybody that I have fetched out, and anything else that turned up."
      },
      "agendaItems": [
        {
          "heading": "Friday 12 August",
          "entries": [
            {
              "pinId": "d03-n01",
              "contextLabel": "FINDS-03 · Friday 12 August",
              "text": "The last of Montague’s tail came out this morning. He has gone under the hut and will not be looked at. He is like this every August."
            }
          ]
        },
        {
          "heading": "Monday 15 August",
          "entries": [
            {
              "pinId": "d03-n02",
              "contextLabel": "FINDS-03 · Monday 15 August",
              "text": "Miss Fossick in at eleven, with her folding chair, and crusts for Montague. She sits in there until five, every day. I do not fetch her. She is not lost. It is her sister who cannot find her."
            }
          ]
        },
        {
          "heading": "Thursday 1 September",
          "entries": [
            {
              "pinId": "d03-n03",
              "contextLabel": "FINDS-03 · Thursday 1 September",
              "text": "Fetched a husband and wife from Goole. They were not speaking, so I did it in two goes."
            }
          ]
        },
        {
          "heading": "Friday 2 September",
          "entries": [
            {
              "pinId": "d03-n04",
              "contextLabel": "FINDS-03 · Friday 2 September",
              "text": "Fetched a scoutmaster at noon, and his scouts at one. They had been hiding from him."
            }
          ]
        },
        {
          "heading": "Saturday 3 September",
          "entries": [
            {
              "pinId": "d03-n05",
              "contextLabel": "FINDS-03 · Saturday 3 September",
              "text": "Fetched a hen party, all in one go, then a vicar, then a man with a map. It was a map of Leeds."
            },
            {
              "pinId": "d03-n06",
              "contextLabel": "FINDS-03 · Saturday 3 September",
              "text": "The gate locked itself on a Mr Bickerdike, who was ten feet from it and feeling pleased with himself. Let him out with my key."
            }
          ]
        },
        {
          "heading": "Sunday 4 September",
          "entries": [
            {
              "pinId": "d03-n07",
              "contextLabel": "FINDS-03 · Sunday 4 September",
              "text": "Fetched four lots, nineteen people and a pushchair. Bent the flag again. The hat is seven foot seven with me under it, and it catches the arch on the way out."
            }
          ]
        },
        {
          "heading": "Monday 5 September",
          "entries": [
            {
              "pinId": "d03-n08",
              "contextLabel": "FINDS-03 · Monday 5 September",
              "text": "Fetched a professor of geometry. He asked me not to put it in the book."
            }
          ]
        },
        {
          "heading": "Tuesday 6 September",
          "entries": [
            {
              "pinId": "d03-n09",
              "contextLabel": "FINDS-03 · Tuesday 6 September",
              "text": "Fetched some nuns at about twenty past two, and a driving instructor just after a quarter past four."
            },
            {
              "pinId": "d03-n10",
              "contextLabel": "FINDS-03 · Tuesday 6 September",
              "text": "Rang the bell at five. At half past, the board said nought, which it has never said before. It locked up and said good night. I said good night."
            },
            {
              "pinId": "d03-n11",
              "contextLabel": "FINDS-03 · Tuesday 6 September",
              "text": "Two telephones left on the hooks. People would forget their heads. One of them would not stop ringing, so I put them both in the biscuit tin."
            }
          ]
        },
        {
          "heading": "Wednesday 7 September",
          "entries": [
            {
              "pinId": "d03-n12",
              "contextLabel": "FINDS-03 · Wednesday 7 September",
              "text": "Hebb went in to clip at five to eight, and found two people on the bench by the sundial, with one coat between them. Gave them tea. They asked, very politely, about their telephones."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d03-a1",
          "contextLabel": "FINDS-03 · To do 1",
          "text": "Glue for the flag."
        },
        {
          "pinId": "d03-a2",
          "contextLabel": "FINDS-03 · To do 2",
          "text": "Monday, forty-four retired navigators. Not one of them will ask the way. Take a flask."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-04",
      "code": "POST-04",
      "title": "Three Letters About Tuesday",
      "subtitle": "One from the supplier, and one each from the bench",
      "categoryLabel": "LETTERS",
      "date": "8 September 2033",
      "author": "Printed by Miss Pinchbeck",
      "messages": [
        {
          "messageId": "m01",
          "from": "Gilda Quayle <gilda@quayle.example>",
          "to": "Phyllida Pinchbeck <phyllida@pinchbecks.example>",
          "sentAt": "7 September 2033, 14:10",
          "subject": "Your two people",
          "headerPin": {
            "pinId": "d04-m01-h",
            "contextLabel": "POST-04 · Letter 1 Heading",
            "text": "Gilda Quayle <gilda@quayle.example> to Phyllida Pinchbeck <phyllida@pinchbecks.example>, 7 September 2033, 14:10. Subject: Your two people"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m01-p01",
              "contextLabel": "POST-04 · Letter 1, Paragraph 1",
              "text": "I have been through Tuesday twice, with a ruler. The gate counted 118 people in and 118 people out, and it did not miss one."
            },
            {
              "pinId": "d04-m01-p02",
              "contextLabel": "POST-04 · Letter 1, Paragraph 2",
              "text": "So your two were not in there when it locked. They came over the hedge afterwards, for reasons of their own. We get it on the top floors of car parks, in warm weather. I should send them a bill."
            }
          ]
        },
        {
          "messageId": "m02",
          "from": "Avril Tapsell <avril@tapsell.example>",
          "to": "Phyllida Pinchbeck <phyllida@pinchbecks.example>",
          "sentAt": "8 September 2033, 09:15",
          "subject": "Tuesday, and Wednesday",
          "headerPin": {
            "pinId": "d04-m02-h",
            "contextLabel": "POST-04 · Letter 2 Heading",
            "text": "Avril Tapsell <avril@tapsell.example> to Phyllida Pinchbeck <phyllida@pinchbecks.example>, 8 September 2033, 09:15. Subject: Tuesday, and Wednesday"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m02-p01",
              "contextLabel": "POST-04 · Letter 2, Paragraph 1",
              "text": "I went in at twenty to four on Tuesday, to be by myself. I heard a bell at five and took it for a church. Later on, somebody turned out all the lights."
            },
            {
              "pinId": "d04-m02-p02",
              "contextLabel": "POST-04 · Letter 2, Paragraph 2",
              "text": "There was a man by the sundial. We did shout, for a time. Then we got talking, and it seemed rude to go on."
            },
            {
              "pinId": "d04-m02-p03",
              "contextLabel": "POST-04 · Letter 2, Paragraph 3",
              "text": "I found my telephone in a biscuit tin, with forty-one calls from my mother. If somebody put it there on purpose, I should like to shake his hand."
            }
          ]
        },
        {
          "messageId": "m03",
          "from": "Roland Larkin <roland@larkin.example>",
          "to": "Phyllida Pinchbeck <phyllida@pinchbecks.example>",
          "sentAt": "8 September 2033, 09:40",
          "subject": "A date",
          "headerPin": {
            "pinId": "d04-m03-h",
            "contextLabel": "POST-04 · Letter 3 Heading",
            "text": "Roland Larkin <roland@larkin.example> to Phyllida Pinchbeck <phyllida@pinchbecks.example>, 8 September 2033, 09:40. Subject: A date"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m03-p01",
              "contextLabel": "POST-04 · Letter 3, Paragraph 1",
              "text": "I went in at ten past four on Tuesday, also to be by myself, and by half past I had seen enough. I was still trying to leave when the lamps went out. It is an excellent maze."
            },
            {
              "pinId": "d04-m03-p02",
              "contextLabel": "POST-04 · Letter 3, Paragraph 2",
              "text": "Miss Tapsell and I are now engaged. We should like to be married by the sundial, on Saturday 1 October. There would be sixty guests. I understand that you have a man who can fetch them."
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-05",
      "code": "GATE-05",
      "title": "The Gate on Tuesday",
      "subtitle": "Twelve lines, from ten until half past five",
      "categoryLabel": "GATE RECORD",
      "date": "6 September 2033",
      "author": "Quayle Ltd",
      "systemName": "Lastout, at Pinchbeck’s Maze",
      "sourceHeading": "Height",
      "queryWindowPin": {
        "pinId": "d05-qw",
        "contextLabel": "GATE-05 · What is kept",
        "text": "Tuesday 6 September. The gate writes a line for the first in, the last in and the last three out. The arch is 2.30 m, so it also writes a line for anything over 2.10 m, going in or coming out. Everybody else it only counts."
      },
      "entries": [
        {
          "pinId": "d05-e01",
          "contextLabel": "GATE-05 · Line 01",
          "timestamp": "10:00:00",
          "actor": "The lock",
          "sourceIp": "None",
          "action": "OPENED",
          "target": "The gate",
          "outcome": "0 inside",
          "detail": "Good morning."
        },
        {
          "pinId": "d05-e02",
          "contextLabel": "GATE-05 · Line 02",
          "timestamp": "10:02:14",
          "actor": "The eye",
          "sourceIp": "1.71 m",
          "action": "IN",
          "target": "First of the day",
          "outcome": "1 inside",
          "detail": "Counted."
        },
        {
          "pinId": "d05-e03",
          "contextLabel": "GATE-05 · Line 03",
          "timestamp": "11:01:40",
          "actor": "The eye",
          "sourceIp": "0.70 m",
          "action": "NOT COUNTED",
          "target": "Under 75 cm",
          "outcome": "19 inside",
          "detail": "Not a person."
        },
        {
          "pinId": "d05-e04",
          "contextLabel": "GATE-05 · Line 04",
          "timestamp": "14:22:05",
          "actor": "The eye",
          "sourceIp": "2.31 m",
          "action": "OUT",
          "target": "Over 2.10 m",
          "outcome": "41 inside",
          "detail": "Mind your head. Over 2.10 m so far today: none in, one out."
        },
        {
          "pinId": "d05-e05",
          "contextLabel": "GATE-05 · Line 05",
          "timestamp": "16:19:31",
          "actor": "The eye",
          "sourceIp": "2.31 m",
          "action": "OUT",
          "target": "Over 2.10 m",
          "outcome": "22 inside",
          "detail": "Mind your head. Over 2.10 m so far today: none in, two out."
        },
        {
          "pinId": "d05-e06",
          "contextLabel": "GATE-05 · Line 06",
          "timestamp": "16:41:52",
          "actor": "The eye",
          "sourceIp": "1.80 m",
          "action": "IN",
          "target": "Last of the day",
          "outcome": "17 inside",
          "detail": "Counted."
        },
        {
          "pinId": "d05-e07",
          "contextLabel": "GATE-05 · Line 07",
          "timestamp": "17:08:20",
          "actor": "The eye",
          "sourceIp": "1.62 m",
          "action": "OUT",
          "target": "One of the last three",
          "outcome": "2 inside",
          "detail": "Counted."
        },
        {
          "pinId": "d05-e08",
          "contextLabel": "GATE-05 · Line 08",
          "timestamp": "17:15:03",
          "actor": "The eye",
          "sourceIp": "1.55 m",
          "action": "OUT",
          "target": "One of the last three",
          "outcome": "1 inside",
          "detail": "Counted."
        },
        {
          "pinId": "d05-e09",
          "contextLabel": "GATE-05 · Line 09",
          "timestamp": "17:21:47",
          "actor": "The eye",
          "sourceIp": "1.80 m",
          "action": "OUT",
          "target": "One of the last three",
          "outcome": "0 inside",
          "detail": "Counted."
        },
        {
          "pinId": "d05-e10",
          "contextLabel": "GATE-05 · Line 10",
          "timestamp": "17:30:00",
          "actor": "The lock",
          "sourceIp": "None",
          "action": "LOCKED",
          "target": "The gate",
          "outcome": "0 inside",
          "detail": "Nobody left. Good night, all."
        },
        {
          "pinId": "d05-e11",
          "contextLabel": "GATE-05 · Line 11",
          "timestamp": "17:30:01",
          "actor": "The lamps",
          "sourceIp": "None",
          "action": "PUT OUT",
          "target": "All thirty",
          "outcome": "0 inside",
          "detail": "Counted."
        },
        {
          "pinId": "d05-e12",
          "contextLabel": "GATE-05 · Line 12",
          "timestamp": "17:30:02",
          "actor": "The telephone",
          "sourceIp": "None",
          "action": "NOT RUNG",
          "target": "The Finder",
          "outcome": "0 inside",
          "detail": "Nobody to find."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-06",
      "code": "TERMS-06",
      "title": "The Finder’s Agreement",
      "subtitle": "Two pages, and most of it is about the hat",
      "categoryLabel": "AGREEMENT",
      "date": "4 April 1988",
      "author": "Leonard Pinchbeck",
      "docControl": {
        "versionPin": {
          "pinId": "d06-dc1",
          "contextLabel": "TERMS-06 · Version",
          "text": "The first. Nobody has thought of a better one."
        },
        "ownerPin": {
          "pinId": "d06-dc2",
          "contextLabel": "TERMS-06 · Owner",
          "text": "Leonard Pinchbeck, and after him Phyllida"
        },
        "reviewCyclePin": {
          "pinId": "d06-dc3",
          "contextLabel": "TERMS-06 · Review",
          "text": "When the Finder retires, or cannot be found"
        },
        "classificationPin": {
          "pinId": "d06-dc4",
          "contextLabel": "TERMS-06 · Who may read it",
          "text": "Private. A visitor who had read it would want his money back."
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "The hat",
          "clauses": [
            {
              "pinId": "d06-s11",
              "contextLabel": "TERMS-06 · 1.1",
              "text": "1.1 The Finder wears the tall hat with the flag on it, so that the lost can see him coming over the top of the hedge."
            },
            {
              "pinId": "d06-s12",
              "contextLabel": "TERMS-06 · 1.2",
              "text": "1.2 He keeps it on in the maze. A lost person should not have to look for him as well."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "The finding",
          "clauses": [
            {
              "pinId": "d06-s21",
              "contextLabel": "TERMS-06 · 2.1",
              "text": "2.1 He goes in by the gap behind the compost, which leads straight to the sundial. It is on no plan, and he tells nobody."
            },
            {
              "pinId": "d06-s22",
              "contextLabel": "TERMS-06 · 2.2",
              "text": "2.2 He brings everybody out at the gate, in front of the queue. It is good for trade."
            },
            {
              "pinId": "d06-s23",
              "contextLabel": "TERMS-06 · 2.3",
              "text": "2.3 He never tells a visitor that they are nearly there."
            },
            {
              "pinId": "d06-s24",
              "contextLabel": "TERMS-06 · 2.4",
              "text": "2.4 If he is lost himself, he sits down and says nothing."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "The end of the day",
          "clauses": [
            {
              "pinId": "d06-s31",
              "contextLabel": "TERMS-06 · 3.1",
              "text": "3.1 Telephones stay on the numbered hooks in the hut until their owners come out. This is because of people looking at the maze from above. (Added in 2011.)"
            },
            {
              "pinId": "d06-s32",
              "contextLabel": "TERMS-06 · 3.2",
              "text": "3.2 He rings the bell, walks every path with the lamp, looks at the hooks, and locks the gate himself."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d06-rev1",
          "contextLabel": "TERMS-06 · In pencil",
          "text": "3.2 is crossed out. “Lastout does this now. The rest stands. P.P., 1 August 2033.”"
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-05",
      "title": "The gate’s own record for Tuesday",
      "providerName": "Quayle Ltd",
      "description": "Twelve lines, with heights. Miss Quayle has been over it with a ruler, and says that you are welcome to borrow the ruler.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-06",
      "title": "The Finder’s agreement",
      "providerName": "Pinchbeck’s Maze",
      "description": "Two pages from 1988. Miss Pinchbeck has not read it since her father died. She remembers a good deal about a hat.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Orlando Wragg",
      "role": "Finder",
      "organisation": "Pinchbeck’s Maze",
      "location": "The ticket hut",
      "look": {
        "skin": 2,
        "hair": "side",
        "tone": "white",
        "top": "waistcoat",
        "colour": "green",
        "face": "long",
        "beard": "moustache",
        "bowTie": true,
        "lines": true
      },
      "bio": "Has been fetching people out since 1988, and keeps a list. He wears a hat with a flag on it, and takes it off indoors, because of the ceiling.",
      "openingLine": "Stay where you are. I will come to you.",
      "defaultPinReaction": "I could not help you there. I am good with people who are lost. With paper it is the other way about.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03"
        ],
        "reaction": "That is my book. I write it up at night, with the hat off, and I do not cross anything out."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "How do you reach people so quickly?",
          "response": "There is a gap behind the compost. I go in there, and it brings me out by the sundial. Then I walk them out at the gate, past the queue, with the hat on, and people clap. I have not told a soul since 1988, so I should be glad if you would write it small.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "Orlando Wragg · Answer 1"
        },
        {
          "id": "p01-q02",
          "prompt": "Do you ever get lost in there?",
          "response": "Once. It was my first day, and I went in at the gate like anybody else. They had to send my wife in for me. I know the way from the sundial to the gate as well as I know my own stairs. I have never known it the other way round. Forty-five years, and you are the first person who has asked.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "Orlando Wragg · Answer 2"
        },
        {
          "id": "p01-q03",
          "prompt": "Who used to lock up at night?",
          "response": "I did. I rang the bell, walked it with the lamp and looked at the hooks. If there was a telephone on a hook, there was somebody on the end of it. Now a board tells me good night, and I am home by ten to six. I had got used to it. That is the part that I do not like.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "Orlando Wragg · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d02-w06-c1",
            "d02-w06-c2",
            "d02-w06-c3",
            "d02-w06-c4",
            "d02-w06-c5",
            "d05-e04",
            "d05-e05",
            "d05-e10"
          ],
          "reaction": "Tuesday. That was the nuns, and then the driving instructor, and I came out in front of them both times, with the hat on. It would have had me down as leaving. Twice. And I had never arrived. Would you excuse me for a minute? I should like to go and look at that bench.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "Orlando Wragg · On Tuesday",
          "early": {
            "questionId": "p01-q01",
            "reaction": "I do not do numbers. Miss Pinchbeck has the numbers, and I have the people. It has always worked very well.",
            "reactionPinId": "p01-r01e-pin",
            "reactionContextLabel": "Orlando Wragg · On the numbers"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-n11",
            "d04-m02-p03",
            "d06-s31"
          ],
          "reaction": "It said MOTHER on the front, and it would not stop. I had one of those. I thought, whoever you are, you are well out of it. Then I went home and had a chop. I have not enjoyed a chop since.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "Orlando Wragg · On the biscuit tin"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d01-r05-q",
            "d01-r05-a",
            "d01-r05-c",
            "d03-n01",
            "d05-e03"
          ],
          "reaction": "He is under the hut. Please do not say “tail”. It will be back by the spring, and then there will be no living with him.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "Orlando Wragg · On Montague"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d03-n02"
          ],
          "reaction": "I did fetch her, once, in 2029. She gave me a sandwich, and asked me to put her back.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "Orlando Wragg · On Miss Fossick"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d04-m01-p01",
            "d04-m01-p02"
          ],
          "reaction": "Over the hedge? That is yew, and it is four feet thick. A burglar tried it in 1994, and got as far as the middle of it. We had to send for Hebb and the shears.",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "Orlando Wragg · On the hedge"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d06-s32",
            "d06-rev1"
          ],
          "reaction": "Forty-five years I walked round with that lamp, and I hardly ever met anybody. So you can see how it might have looked like a waste of a lamp.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "Orlando Wragg · On the lamp"
        },
        {
          "id": "p01-r07",
          "triggerPinIds": [
            "d04-m03-p02"
          ],
          "reaction": "They have asked me to give her away. I said that I only bring them out.",
          "reactionPinId": "p01-r07-pin",
          "reactionContextLabel": "Orlando Wragg · On the wedding"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that the peacock is too short to be counted."
      },
      {
        "id": "c-02",
        "text": "The supplier says that the gate counts everybody who goes through it."
      },
      {
        "id": "c-03",
        "text": "The supplier says that when the number is nought, there is nobody left inside."
      },
      {
        "id": "c-04",
        "text": "The supplier says that the gate keeps heights, and takes no pictures."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Two people climbed over the hedge after the gate had locked, so it never had a chance to count them."
      },
      {
        "id": "e-02",
        "text": "The Finder is counted out and never in, so on Tuesday his two rescues hid two people who were still inside."
      },
      {
        "id": "e-03",
        "text": "On Tuesday the gate missed two people in the rush after the bell, and the total came out wrong."
      },
      {
        "id": "e-04",
        "text": "The peacock put up his tail on the way out, and was taken for a tall visitor."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "People could get into the maze without paying, and nobody would notice."
      },
      {
        "id": "m-02",
        "text": "A stranger could find out who had been in the maze, and on which day."
      },
      {
        "id": "m-03",
        "text": "The gate could stand open all night, because the number never comes down to nought."
      },
      {
        "id": "m-04",
        "text": "People could be locked in all night in the dark, with nobody looking for them."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Quayle fits a better eye, which measures to the millimetre."
    },
    {
      "id": "k-02",
      "text": "Nothing locks until somebody from the maze has walked the paths, seen that the hooks are empty and pressed a button to say so."
    },
    {
      "id": "k-03",
      "text": "Before Monday, Quayle hides two people in the maze at the end of an ordinary working day, and the board has to know that they are there."
    },
    {
      "id": "k-04",
      "text": "Quayle takes all reasonable care to see that nobody is left in the maze."
    },
    {
      "id": "k-05",
      "text": "Montague is shut up every afternoon until the gate has locked."
    },
    {
      "id": "k-06",
      "text": "A number below nought is a fault. The gate stays open, the lamps stay lit, and Quayle tells us why by ten the next morning."
    }
  ],
  "encodedSolution": "dd1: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"
};
