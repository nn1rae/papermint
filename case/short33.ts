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
