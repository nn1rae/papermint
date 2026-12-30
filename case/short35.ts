import type { CaseDefinition } from '../src/engine/types';

export const SHORT_35: CaseDefinition = {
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
  "id": "thrussell-placecard-2034",
  "title": "Mr Tiplady Would Like to Stop Being Murdered",
  "clientOrganisation": "Dudgeon Hall",
  "clientSector": "Murder, on Saturdays, with dinner",
  "supplierName": "Thrussell Ltd",
  "proposedService": "Placecard, which lets the guests choose their parts and tells the cook what they cannot eat",
  "dataHeldSummary": "Each guest’s name, the part that they are playing, and what they cannot eat",
  "contractValueSummary": "£1,150 a year, for three years",
  "decisionDeadlineSummary": "Friday 10 November 2034, 17:00",
  "briefLeadText": "We do murders. You come to us on a Friday, somebody is dead by the cheese on Saturday, and on Sunday you tell us who did it. In September I took Placecard on trial, and now everybody chooses a part from home on the Monday. We have had six murders since then, and Mr Tiplady has been the body in five of them. He is seventy-four, he has a season ticket, and he brings his own pillow. He has asked me, very nicely, if he might one day be the Vicar. Placecard says that it has looked into it, and it has sent him a leaflet in large print. Then last Saturday he was taken ill in earnest, and got a round of applause. He arrives at six. May I sign?",
  "managerName": "Ottoline Dudgeon",
  "managerRole": "Owner, and usually a duchess",
  "places": [
    {
      "id": "place-01",
      "name": "Dudgeon Hall",
      "kindLabel": "HOTEL · A MURDER EVERY SATURDAY",
      "city": "Nether Dudgeon",
      "summary": "Nineteen bedrooms, a library, and a gallery to be pushed off. The stain on the carpet is from 1987. It was a trifle.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Thrussell",
      "kindLabel": "SUPPLIER · 90 HOUSES",
      "city": "Leamington Spa",
      "summary": "Two rooms over a locksmith. They say that it is a coincidence.",
      "tileAccent": "ultraviolet"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "SHEET-01",
      "title": "About Placecard",
      "subtitle": "Your questions, answered by Thrussell",
      "categoryLabel": "SUPPLIER ANSWERS",
      "date": "15 September 2034",
      "author": "Nerissa Thrussell",
      "respondentOrg": "Thrussell Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "SHEET-01 · Signed",
        "text": "Nerissa Thrussell, Thrussell Ltd, Friday 15 September 2034. We do ghosts, weddings and one other murder. The weddings are the most trouble."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "The parts",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "SHEET-01 · Q1 Question",
            "text": "What does it do?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "SHEET-01 · Q1 Answer",
            "text": "It gives out the parts"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "SHEET-01 · Q1 Comment",
            "text": "Every guest chooses from home. The parts open at nine o’clock on the Monday, and it is first come, first served. The Colonel never lasts five minutes."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "The body",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "SHEET-01 · Q2 Question",
            "text": "Who has to be the body?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "SHEET-01 · Q2 Answer",
            "text": "Whoever is left"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "SHEET-01 · Q2 Comment",
            "text": "We put it at the bottom of the list, in grey. In nine years nobody has chosen it on purpose."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "The door",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "SHEET-01 · Q3 Question",
            "text": "How does a guest get in?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "SHEET-01 · Q3 Answer",
            "text": "A name and a password"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "SHEET-01 · Q3 Comment",
            "text": "Every guest has a door. The name on it is their own, just as it is on your guest list, because people forget anything else. Three wrong passwords and it shuts for an hour, whoever is knocking."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "Strangers",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "SHEET-01 · Q4 Question",
            "text": "Is it safe?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "SHEET-01 · Q4 Answer",
            "text": "Perfectly"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "SHEET-01 · Q4 Comment",
            "text": "Your guests are safe behind that lock. No stranger has ever got past it, at any of our ninety houses. Some of them have been quite rude about it."
          }
        },
        {
          "rowId": "row-05",
          "refCode": "Q5",
          "domain": "The cook",
          "questionPin": {
            "pinId": "d01-r05-q",
            "contextLabel": "SHEET-01 · Q5 Question",
            "text": "What does the cook see?"
          },
          "answerPin": {
            "pinId": "d01-r05-a",
            "contextLabel": "SHEET-01 · Q5 Answer",
            "text": "What they cannot eat"
          },
          "commentaryPin": {
            "pinId": "d01-r05-c",
            "contextLabel": "SHEET-01 · Q5 Comment",
            "text": "There is a kitchen card behind the same door. The cards go down to the cook at noon on the Monday, and nobody else reads them."
          }
        },
        {
          "rowId": "row-06",
          "refCode": "Q6",
          "domain": "Changes",
          "questionPin": {
            "pinId": "d01-r06-q",
            "contextLabel": "SHEET-01 · Q6 Question",
            "text": "Can we have a different lock?"
          },
          "answerPin": {
            "pinId": "d01-r06-a",
            "contextLabel": "SHEET-01 · Q6 Answer",
            "text": "No"
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "SHEET-01 · Q6 Comment",
            "text": "It is the same lock at all ninety houses, and it has never once been wrong. We can make it stronger. You may choose the colour of the door."
          }
        },
        {
          "rowId": "row-07",
          "refCode": "Q7",
          "domain": "How long",
          "questionPin": {
            "pinId": "d01-r07-q",
            "contextLabel": "SHEET-01 · Q7 Question",
            "text": "How long do we sign for?"
          },
          "answerPin": {
            "pinId": "d01-r07-a",
            "contextLabel": "SHEET-01 · Q7 Answer",
            "text": "Three years"
          },
          "commentaryPin": {
            "pinId": "d01-r07-c",
            "contextLabel": "SHEET-01 · Q7 Comment",
            "text": "It runs from the day that you sign, and there is no way out in the middle. We find that it takes a house about a year to stop asking for the hat."
          }
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-02",
      "code": "BODIES-02",
      "title": "Who Was What",
      "subtitle": "Six murders, and tomorrow’s",
      "categoryLabel": "CAST LIST",
      "date": "9 November 2034",
      "author": "Ottoline Dudgeon",
      "headerNotePin": {
        "pinId": "d02-head",
        "contextLabel": "BODIES-02 · Heading",
        "text": "The parts are given out at nine on the Monday before. The times are Placecard’s, and the pencil is mine. By “good” I mean anything with lines after the cheese. O. Dudgeon."
      },
      "columns": [
        "Saturday",
        "Good parts gone by",
        "Mr Tiplady was",
        "The murderer was",
        "In pencil"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d02-w01-c1",
              "contextLabel": "BODIES-02 · Row 01 Saturday",
              "text": "30 September"
            },
            {
              "pinId": "d02-w01-c2",
              "contextLabel": "BODIES-02 · Row 01 Good parts gone by",
              "text": "09:31"
            },
            {
              "pinId": "d02-w01-c3",
              "contextLabel": "BODIES-02 · Row 01 Mr Tiplady was",
              "text": "The Inspector"
            },
            {
              "pinId": "d02-w01-c4",
              "contextLabel": "BODIES-02 · Row 01 The murderer was",
              "text": "Miss Trubshaw"
            },
            {
              "pinId": "d02-w01-c5",
              "contextLabel": "BODIES-02 · Row 01 In pencil",
              "text": "He was marvellous. It was all over before the soup."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d02-w02-c1",
              "contextLabel": "BODIES-02 · Row 02 Saturday",
              "text": "7 October"
            },
            {
              "pinId": "d02-w02-c2",
              "contextLabel": "BODIES-02 · Row 02 Good parts gone by",
              "text": "09:07"
            },
            {
              "pinId": "d02-w02-c3",
              "contextLabel": "BODIES-02 · Row 02 Mr Tiplady was",
              "text": "The body"
            },
            {
              "pinId": "d02-w02-c4",
              "contextLabel": "BODIES-02 · Row 02 The murderer was",
              "text": "Miss Trubshaw"
            },
            {
              "pinId": "d02-w02-c5",
              "contextLabel": "BODIES-02 · Row 02 In pencil",
              "text": "Stabbed. Very still."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d02-w03-c1",
              "contextLabel": "BODIES-02 · Row 03 Saturday",
              "text": "14 October"
            },
            {
              "pinId": "d02-w03-c2",
              "contextLabel": "BODIES-02 · Row 03 Good parts gone by",
              "text": "09:05"
            },
            {
              "pinId": "d02-w03-c3",
              "contextLabel": "BODIES-02 · Row 03 Mr Tiplady was",
              "text": "The body"
            },
            {
              "pinId": "d02-w03-c4",
              "contextLabel": "BODIES-02 · Row 03 The murderer was",
              "text": "Miss Trubshaw"
            },
            {
              "pinId": "d02-w03-c5",
              "contextLabel": "BODIES-02 · Row 03 In pencil",
              "text": "Poisoned. Asked if he could have a cushion."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d02-w04-c1",
              "contextLabel": "BODIES-02 · Row 04 Saturday",
              "text": "21 October"
            },
            {
              "pinId": "d02-w04-c2",
              "contextLabel": "BODIES-02 · Row 04 Good parts gone by",
              "text": "09:06"
            },
            {
              "pinId": "d02-w04-c3",
              "contextLabel": "BODIES-02 · Row 04 Mr Tiplady was",
              "text": "The body"
            },
            {
              "pinId": "d02-w04-c4",
              "contextLabel": "BODIES-02 · Row 04 The murderer was",
              "text": "Miss Trubshaw"
            },
            {
              "pinId": "d02-w04-c5",
              "contextLabel": "BODIES-02 · Row 04 In pencil",
              "text": "Pushed off the gallery. We used a bolster for that part."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d02-w05-c1",
              "contextLabel": "BODIES-02 · Row 05 Saturday",
              "text": "28 October"
            },
            {
              "pinId": "d02-w05-c2",
              "contextLabel": "BODIES-02 · Row 05 Good parts gone by",
              "text": "09:04"
            },
            {
              "pinId": "d02-w05-c3",
              "contextLabel": "BODIES-02 · Row 05 Mr Tiplady was",
              "text": "The body"
            },
            {
              "pinId": "d02-w05-c4",
              "contextLabel": "BODIES-02 · Row 05 The murderer was",
              "text": "Miss Trubshaw"
            },
            {
              "pinId": "d02-w05-c5",
              "contextLabel": "BODIES-02 · Row 05 In pencil",
              "text": "Bell rope. He had brought his own pillow."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d02-w06-c1",
              "contextLabel": "BODIES-02 · Row 06 Saturday",
              "text": "4 November"
            },
            {
              "pinId": "d02-w06-c2",
              "contextLabel": "BODIES-02 · Row 06 Good parts gone by",
              "text": "09:05"
            },
            {
              "pinId": "d02-w06-c3",
              "contextLabel": "BODIES-02 · Row 06 Mr Tiplady was",
              "text": "The body"
            },
            {
              "pinId": "d02-w06-c4",
              "contextLabel": "BODIES-02 · Row 06 The murderer was",
              "text": "Miss Trubshaw"
            },
            {
              "pinId": "d02-w06-c5",
              "contextLabel": "BODIES-02 · Row 06 In pencil",
              "text": "Went early. Round of applause."
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d02-w07-c1",
              "contextLabel": "BODIES-02 · Row 07 Saturday",
              "text": "11 November"
            },
            {
              "pinId": "d02-w07-c2",
              "contextLabel": "BODIES-02 · Row 07 Good parts gone by",
              "text": "09:03"
            },
            {
              "pinId": "d02-w07-c3",
              "contextLabel": "BODIES-02 · Row 07 Mr Tiplady was",
              "text": "The body"
            },
            {
              "pinId": "d02-w07-c4",
              "contextLabel": "BODIES-02 · Row 07 The murderer was",
              "text": "Miss Trubshaw"
            },
            {
              "pinId": "d02-w07-c5",
              "contextLabel": "BODIES-02 · Row 07 In pencil",
              "text": "Tomorrow. Candlestick, I think. He likes to know."
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-03",
      "code": "DOOR-03",
      "title": "At Mr Tiplady’s Door",
      "subtitle": "Everybody who has knocked since September",
      "categoryLabel": "PLACECARD RECORD",
      "date": "7 November 2034",
      "author": "Thrussell Ltd",
      "systemName": "Placecard, at Dudgeon Hall",
      "queryWindowPin": {
        "pinId": "d03-qw",
        "contextLabel": "DOOR-03 · What is kept",
        "text": "Monday 25 September to Tuesday 7 November. Knocks in the same minute share a line. The name is whatever name was typed. We never keep a wrong password. We only note if it was the same as the one before."
      },
      "entries": [
        {
          "pinId": "d03-e01",
          "contextLabel": "DOOR-03 · Line 01",
          "timestamp": "Mon 25 Sep, 09:02",
          "actor": "A. Tiplady",
          "sourceIp": "203.0.113.58",
          "action": "KNOCK",
          "target": "His door, from outside",
          "outcome": "OPENED",
          "detail": "Two wrong, both different. Then the right one. Took the Inspector."
        },
        {
          "pinId": "d03-e02",
          "contextLabel": "DOOR-03 · Line 02",
          "timestamp": "Mon 2 Oct, 08:55",
          "actor": "A. Tiplady",
          "sourceIp": "198.51.100.34",
          "action": "KNOCK",
          "target": "His door, from the house",
          "outcome": "SHUT",
          "detail": "Three wrong, all the same. Shut for one hour."
        },
        {
          "pinId": "d03-e03",
          "contextLabel": "DOOR-03 · Line 03",
          "timestamp": "Mon 2 Oct, 09:57",
          "actor": "A. Tiplady",
          "sourceIp": "203.0.113.58",
          "action": "KNOCK",
          "target": "His door, from outside",
          "outcome": "OPENED",
          "detail": "Right first time. Took the body."
        },
        {
          "pinId": "d03-e04",
          "contextLabel": "DOOR-03 · Line 04",
          "timestamp": "Mon 9 Oct, 08:55",
          "actor": "A. Tiplady",
          "sourceIp": "198.51.100.34",
          "action": "KNOCK",
          "target": "His door, from the house",
          "outcome": "SHUT",
          "detail": "Three wrong, all the same. Not last week’s word. Shut for one hour."
        },
        {
          "pinId": "d03-e05",
          "contextLabel": "DOOR-03 · Line 05",
          "timestamp": "Mon 9 Oct, 09:56",
          "actor": "A. Tiplady",
          "sourceIp": "203.0.113.58",
          "action": "KNOCK",
          "target": "His door, from outside",
          "outcome": "OPENED",
          "detail": "Right first time. Took the body."
        },
        {
          "pinId": "d03-e06",
          "contextLabel": "DOOR-03 · Line 06",
          "timestamp": "Mon 16 Oct, 08:55",
          "actor": "A. Tiplady",
          "sourceIp": "198.51.100.34",
          "action": "KNOCK",
          "target": "His door, from the house",
          "outcome": "SHUT",
          "detail": "Three wrong, all the same. Not last week’s word. Shut for one hour."
        },
        {
          "pinId": "d03-e07",
          "contextLabel": "DOOR-03 · Line 07",
          "timestamp": "Mon 16 Oct, 09:56",
          "actor": "A. Tiplady",
          "sourceIp": "203.0.113.58",
          "action": "KNOCK",
          "target": "His door, from outside",
          "outcome": "OPENED",
          "detail": "Right first time. Took the body."
        },
        {
          "pinId": "d03-e08",
          "contextLabel": "DOOR-03 · Line 08",
          "timestamp": "Sat 21 Oct, 21:40",
          "actor": "A. Tiplady",
          "sourceIp": "198.51.100.34",
          "action": "KNOCK",
          "target": "His door, from the house",
          "outcome": "OPENED",
          "detail": "Right first time. Looked at Sunday’s breakfast for eleven minutes."
        },
        {
          "pinId": "d03-e09",
          "contextLabel": "DOOR-03 · Line 09",
          "timestamp": "Mon 23 Oct, 08:55",
          "actor": "A. Tiplady",
          "sourceIp": "198.51.100.34",
          "action": "KNOCK",
          "target": "His door, from the house",
          "outcome": "SHUT",
          "detail": "Three wrong, all the same. Not last week’s word. Shut for one hour."
        },
        {
          "pinId": "d03-e10",
          "contextLabel": "DOOR-03 · Line 10",
          "timestamp": "Mon 23 Oct, 09:58",
          "actor": "A. Tiplady",
          "sourceIp": "203.0.113.58",
          "action": "KNOCK",
          "target": "His door, from outside",
          "outcome": "OPENED",
          "detail": "Right first time. Took the body."
        },
        {
          "pinId": "d03-e11",
          "contextLabel": "DOOR-03 · Line 11",
          "timestamp": "Tue 24 Oct, 10:15",
          "actor": "Thrussell",
          "sourceIp": "192.0.2.61",
          "action": "SET",
          "target": "His lock",
          "outcome": "STRONGER",
          "detail": "Was “one hour”. Now “until noon”."
        },
        {
          "pinId": "d03-e12",
          "contextLabel": "DOOR-03 · Line 12",
          "timestamp": "Mon 30 Oct, 08:55",
          "actor": "A. Tiplady",
          "sourceIp": "198.51.100.34",
          "action": "KNOCK",
          "target": "His door, from the house",
          "outcome": "SHUT",
          "detail": "Three wrong, all the same. Not last week’s word. Shut until noon."
        },
        {
          "pinId": "d03-e13",
          "contextLabel": "DOOR-03 · Line 13",
          "timestamp": "Mon 30 Oct, 12:01",
          "actor": "A. Tiplady",
          "sourceIp": "203.0.113.58",
          "action": "KNOCK",
          "target": "His door, from outside",
          "outcome": "OPENED",
          "detail": "Right first time. Took the body. Looked for the kitchen card, which had gone down."
        },
        {
          "pinId": "d03-e14",
          "contextLabel": "DOOR-03 · Line 14",
          "timestamp": "Mon 6 Nov, 08:55",
          "actor": "A. Tiplady",
          "sourceIp": "198.51.100.34",
          "action": "KNOCK",
          "target": "His door, from the house",
          "outcome": "SHUT",
          "detail": "Three wrong, all the same. Not last week’s word. Shut until noon."
        },
        {
          "pinId": "d03-e15",
          "contextLabel": "DOOR-03 · Line 15",
          "timestamp": "Mon 6 Nov, 12:01",
          "actor": "A. Tiplady",
          "sourceIp": "203.0.113.58",
          "action": "KNOCK",
          "target": "His door, from outside",
          "outcome": "OPENED",
          "detail": "Right first time. Took the body."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-04",
      "code": "POST-04",
      "title": "Three Letters About a Body",
      "subtitle": "The supplier, the murderer and the deceased",
      "categoryLabel": "LETTERS",
      "date": "6 November 2034",
      "author": "Printed by Mrs Dudgeon",
      "messages": [
        {
          "messageId": "m01",
          "from": "Nerissa Thrussell <nerissa@thrussell.example>",
          "to": "Ottoline Dudgeon <ottoline@dudgeonhall.example>",
          "sentAt": "24 October 2034, 10:30",
          "subject": "Your Mr Tiplady",
          "headerPin": {
            "pinId": "d04-m01-h",
            "contextLabel": "POST-04 · Letter 1 Heading",
            "text": "Nerissa Thrussell <nerissa@thrussell.example> to Ottoline Dudgeon <ottoline@dudgeonhall.example>, 24 October 2034, 10:30. Subject: Your Mr Tiplady"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m01-p01",
              "contextLabel": "POST-04 · Letter 1, Paragraph 1",
              "text": "You asked why he never gets a good part. Every Monday his password is wrong three times, and the lock shuts. That is not a fault. That is the lock."
            },
            {
              "pinId": "d04-m01-p02",
              "contextLabel": "POST-04 · Letter 1, Paragraph 2",
              "text": "I do not think that it is a burglar. The wrong ones all come from your own house, and he is there every weekend. He is seventy-four. I have put a leaflet in the post, in large print."
            },
            {
              "pinId": "d04-m01-p03",
              "contextLabel": "POST-04 · Letter 1, Paragraph 3",
              "text": "If it is a burglar, he has been turned away every time. I have made the lock stronger, so that he need not trouble to come back. From today, three wrong ones will shut that door until noon."
            }
          ]
        },
        {
          "messageId": "m02",
          "from": "Dorinda Trubshaw <dorinda@trubshaw.example>",
          "to": "Ottoline Dudgeon <ottoline@dudgeonhall.example>",
          "sentAt": "31 October 2034, 18:20",
          "subject": "Being the murderer",
          "headerPin": {
            "pinId": "d04-m02-h",
            "contextLabel": "POST-04 · Letter 2 Heading",
            "text": "Dorinda Trubshaw <dorinda@trubshaw.example> to Ottoline Dudgeon <ottoline@dudgeonhall.example>, 31 October 2034, 18:20. Subject: Being the murderer"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m02-p01",
              "contextLabel": "POST-04 · Letter 2, Paragraph 1",
              "text": "You ask how I come to do it every week. I set two alarm clocks, and I sit with my thumb over the glass. At nine I press."
            },
            {
              "pinId": "d04-m02-p02",
              "contextLabel": "POST-04 · Letter 2, Paragraph 2",
              "text": "I have had the same sunbed in Tenerife since 2019. There is a man from Stuttgart who trains for it, and he has never once got his towel down before mine."
            },
            {
              "pinId": "d04-m02-p03",
              "contextLabel": "POST-04 · Letter 2, Paragraph 3",
              "text": "I do not know anybody at Thrussell. Anybody else may have a turn. They have only to be quicker."
            }
          ]
        },
        {
          "messageId": "m03",
          "from": "Arthur Tiplady <arthur@tiplady.example>",
          "to": "Ottoline Dudgeon <ottoline@dudgeonhall.example>",
          "sentAt": "6 November 2034, 12:20",
          "subject": "Saturday, and next Saturday",
          "headerPin": {
            "pinId": "d04-m03-h",
            "contextLabel": "POST-04 · Letter 3 Heading",
            "text": "Arthur Tiplady <arthur@tiplady.example> to Ottoline Dudgeon <ottoline@dudgeonhall.example>, 6 November 2034, 12:20. Subject: Saturday, and next Saturday"
          },
          "bodyParagraphs": [
            {
              "pinId": "d04-m03-p01",
              "contextLabel": "POST-04 · Letter 3, Paragraph 1",
              "text": "I have the body again. I go home to Louth on the Sunday train, and on Monday at nine I sit down at the kitchen table with my tea. It tells me that I have had my three goes. I dare say that I have. Last week I put the milk in the airing cupboard."
            },
            {
              "pinId": "d04-m03-p02",
              "contextLabel": "POST-04 · Letter 3, Paragraph 2",
              "text": "By the time it lets me in, there is only the body left. I do not mind it, and I am told that I am good. But nobody ever asks a body who did it, and I do generally know."
            },
            {
              "pinId": "d04-m03-p03",
              "contextLabel": "POST-04 · Letter 3, Paragraph 3",
              "text": "I am quite well again, thank you. The doctor told me on 26 October that I am not to have crab. I had meant to put it on my kitchen card, but that is behind the same door, and I did not like to bother the cook. I was not due to die until the cheese. The applause was very kind."
            },
            {
              "pinId": "d04-m03-p04",
              "contextLabel": "POST-04 · Letter 3, Paragraph 4",
              "text": "It is a long time to lie behind a sofa. I hope that nobody minds my looking up the breakfast."
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-05",
      "code": "PANTRY-05",
      "title": "The Pantry Book",
      "subtitle": "What is done, and when",
      "categoryLabel": "DAY BOOK",
      "date": "6 November 2034",
      "author": "Osmund Sleath",
      "meetingLocation": "The pantry",
      "attendeesPin": {
        "pinId": "d05-who",
        "contextLabel": "PANTRY-05 · Kept by",
        "text": "O. Sleath, butler. I write down what I do as I do it. Nobody has ever asked to see it."
      },
      "agendaItems": [
        {
          "heading": "Every Monday",
          "entries": [
            {
              "pinId": "d05-n01",
              "contextLabel": "PANTRY-05 · Every Monday",
              "text": "House empty until Friday. 8.30 Wind the hall clock. 8.45 Count the spoons. 8.55 Mr Tiplady. 9.00 Let the cat out."
            }
          ]
        },
        {
          "heading": "Every Saturday",
          "entries": [
            {
              "pinId": "d05-n02",
              "contextLabel": "PANTRY-05 · Every Saturday",
              "text": "6.00 Lay the table. The body has a place, but no spoon for the pudding."
            },
            {
              "pinId": "d05-n03",
              "contextLabel": "PANTRY-05 · Every Saturday",
              "text": "9.00 Blanket and hot-water bottle to the library, behind the sofa."
            }
          ]
        },
        {
          "heading": "Saturday 30 September",
          "entries": [
            {
              "pinId": "d05-n04",
              "contextLabel": "PANTRY-05 · Saturday 30 September",
              "text": "Mr Tiplady told the table who had done it at ten past seven. He was right. Soup sent back. Found playing cards for twenty-three."
            }
          ]
        },
        {
          "heading": "Saturday 7 October",
          "entries": [
            {
              "pinId": "d05-n05",
              "contextLabel": "PANTRY-05 · Saturday 7 October",
              "text": "Fourteen still arguing in the drawing room at midnight. Mrs Dudgeon said that it was quite like old times. Took Mr Tiplady a second blanket."
            }
          ]
        },
        {
          "heading": "Saturday 14 October",
          "entries": [
            {
              "pinId": "d05-n06",
              "contextLabel": "PANTRY-05 · Saturday 14 October",
              "text": "Dagger missing from its case. Found in the Stilton."
            }
          ]
        },
        {
          "heading": "Saturday 28 October",
          "entries": [
            {
              "pinId": "d05-n07",
              "contextLabel": "PANTRY-05 · Saturday 28 October",
              "text": "Mr Tiplady asked me, from the floor, if anybody had noticed that the Colonel’s shoes were wet. Nobody had. I said that I would not mention it."
            }
          ]
        },
        {
          "heading": "Saturday 4 November",
          "entries": [
            {
              "pinId": "d05-n08",
              "contextLabel": "PANTRY-05 · Saturday 4 November",
              "text": "Crab. Mr Tiplady went down at five past eight, with some noise. Applause. A lady got up and said that she was a vet, and that got a laugh. Telephoned for the doctor at a quarter past."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-a1",
          "contextLabel": "PANTRY-05 · To do 1",
          "text": "Pin up the new guest list in the hall. Full names, as they sign in."
        },
        {
          "pinId": "d05-a2",
          "contextLabel": "PANTRY-05 · To do 2",
          "text": "More mothballs for the Major’s hat."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-06",
      "code": "GUESTS-06",
      "title": "The Visitors’ Book",
      "subtitle": "Seven entries since the spring",
      "categoryLabel": "VISITORS’ BOOK",
      "date": "5 November 2034",
      "author": "Dudgeon Hall",
      "headerNotePin": {
        "pinId": "d06-head",
        "contextLabel": "GUESTS-06 · Inside the cover",
        "text": "Please sign before you go. Please do not write down who did it. It is never the butler. Mrs Dudgeon feels that it would be lazy."
      },
      "columns": [
        "When",
        "Who",
        "What they wrote"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d06-w01-c1",
              "contextLabel": "GUESTS-06 · Row 01 When",
              "text": "Sunday 14 May"
            },
            {
              "pinId": "d06-w01-c2",
              "contextLabel": "GUESTS-06 · Row 01 Who",
              "text": "The Misses Allonby, Ormskirk"
            },
            {
              "pinId": "d06-w01-c3",
              "contextLabel": "GUESTS-06 · Row 01 What they wrote",
              "text": "We drew the cook and the Vicar out of the hat, and had just sat down, when a Mr Tiplady told everybody who had done it. It is a long way from Ormskirk."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d06-w02-c1",
              "contextLabel": "GUESTS-06 · Row 02 When",
              "text": "Sunday 11 June"
            },
            {
              "pinId": "d06-w02-c2",
              "contextLabel": "GUESTS-06 · Row 02 Who",
              "text": "R. Wetherby, Hull"
            },
            {
              "pinId": "d06-w02-c3",
              "contextLabel": "GUESTS-06 · Row 02 What they wrote",
              "text": "Drew the Colonel. Mr Tiplady solved it in the car park. I still had my bag in the boot."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d06-w03-c1",
              "contextLabel": "GUESTS-06 · Row 03 When",
              "text": "Sunday 1 October"
            },
            {
              "pinId": "d06-w03-c2",
              "contextLabel": "GUESTS-06 · Row 03 Who",
              "text": "A party of six, Grantham"
            },
            {
              "pinId": "d06-w03-c3",
              "contextLabel": "GUESTS-06 · Row 03 What they wrote",
              "text": "Thank you for the loan of the cards. We are now very good at Snap."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d06-w04-c1",
              "contextLabel": "GUESTS-06 · Row 04 When",
              "text": "Sunday 8 October"
            },
            {
              "pinId": "d06-w04-c2",
              "contextLabel": "GUESTS-06 · Row 04 Who",
              "text": "P. Gribble, Goole"
            },
            {
              "pinId": "d06-w04-c3",
              "contextLabel": "GUESTS-06 · Row 04 What they wrote",
              "text": "At it until Sunday lunch, and nobody had a clue! And what a good body."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d06-w05-c1",
              "contextLabel": "GUESTS-06 · Row 05 When",
              "text": "Monday 16 October"
            },
            {
              "pinId": "d06-w05-c2",
              "contextLabel": "GUESTS-06 · Row 05 Who",
              "text": "Cyril Snape, piano tuner"
            },
            {
              "pinId": "d06-w05-c3",
              "contextLabel": "GUESTS-06 · Row 05 What they wrote",
              "text": "They said nine, and I was five minutes early. Nobody in the house but the butler, who was at the computer in the library, typing with one finger. He shut the lid and said that he was just seeing to a guest."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d06-w06-c1",
              "contextLabel": "GUESTS-06 · Row 06 When",
              "text": "Sunday 22 October"
            },
            {
              "pinId": "d06-w06-c2",
              "contextLabel": "GUESTS-06 · Row 06 Who",
              "text": "The Misses Allonby, Ormskirk"
            },
            {
              "pinId": "d06-w06-c3",
              "contextLabel": "GUESTS-06 · Row 06 What they wrote",
              "text": "We came back. It took us until Sunday, and we were both wrong. Heaven."
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d06-w07-c1",
              "contextLabel": "GUESTS-06 · Row 07 When",
              "text": "Sunday 5 November"
            },
            {
              "pinId": "d06-w07-c2",
              "contextLabel": "GUESTS-06 · Row 07 Who",
              "text": "H. Arbuthnot, York"
            },
            {
              "pinId": "d06-w07-c3",
              "contextLabel": "GUESTS-06 · Row 07 What they wrote",
              "text": "I really am a vet. He is to stay off the crab."
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-05",
      "title": "The pantry book",
      "providerName": "Dudgeon Hall",
      "description": "What is done below stairs, and at what time. It is kept next to the spoons.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-06",
      "title": "The visitors’ book",
      "providerName": "Dudgeon Hall",
      "description": "What the guests have written on their way out, since the spring.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Osmund Sleath",
      "role": "Butler, and also plays the butler",
      "organisation": "Dudgeon Hall",
      "location": "The pantry, Dudgeon Hall",
      "look": {
        "skin": 2,
        "hair": "side",
        "tone": "grey",
        "top": "suit",
        "colour": "black",
        "face": "long",
        "bowTie": true,
        "lines": true
      },
      "bio": "Butler at Dudgeon Hall for twenty-two years. For nineteen of them he has also played the butler. He says that there is very little in it.",
      "openingLine": "I was polishing the spoons. People generally like to begin with that.",
      "defaultPinReaction": "I could not say. I am usually asked to leave the room before that part.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-05"
        ],
        "reaction": "That is the pantry book. It is all mine, and it is all in order."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What was Mr Tiplady like when alive?",
          "response": "Very quick, and very happy. He would tell the whole table who had done it, and he was so pleased for them. In September we had not brought in the soup. There were twenty-three people who had paid until Sunday. I found them some playing cards. One lady had bought a cape.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "Osmund Sleath · Answer 1"
        },
        {
          "id": "p01-q02",
          "prompt": "What do you do on a Monday morning?",
          "response": "I wind the hall clock and count the spoons. At five to nine I go into the library and put in Mr Tiplady’s name. Then I put the first thing that I see on the sideboard, three times. This week it was “mustard”. I should be very much surprised if that were his password. It says that it is shut, so I close the lid, and I let the cat out.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "Osmund Sleath · Answer 2"
        },
        {
          "id": "p01-q03",
          "prompt": "Have you ever been into his account?",
          "response": "Certainly not. What a guest puts in there is his own affair. I have never once tried to get it right.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "Osmund Sleath · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d03-e02",
            "d03-e04",
            "d03-e06",
            "d03-e09",
            "d03-e12",
            "d03-e14",
            "d03-e11",
            "d04-m01-p01",
            "d04-m01-p02",
            "d04-m01-p03",
            "d01-r03-a",
            "d01-r03-c",
            "d06-w05-c1",
            "d06-w05-c2",
            "d06-w05-c3"
          ],
          "reaction": "Yes. That is me. I had not known that it was being written down. When it began to shut until noon, I thought that it was very obliging of them.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "Osmund Sleath · On the door",
          "early": {
            "questionId": "p01-q02",
            "reaction": "There is a computer in the library, for the guests. We never lock the library. People have to be found in it.",
            "reactionPinId": "p01-r01e-pin",
            "reactionContextLabel": "Osmund Sleath · On the library"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d02-w06-c1",
            "d02-w06-c2",
            "d02-w06-c3",
            "d02-w06-c4",
            "d02-w06-c5",
            "d03-e13",
            "d04-m03-p03",
            "d05-n08",
            "d06-w07-c1",
            "d06-w07-c2",
            "d06-w07-c3",
            "d01-r05-a",
            "d01-r05-c"
          ],
          "reaction": "I served it to him. When he went down, I thought that it was the best that he had ever done. I put down the sauce boat, and I clapped. I have thought about that a good deal since.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "Osmund Sleath · On the crab"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d04-m02-p01",
            "d04-m02-p02",
            "d04-m02-p03"
          ],
          "reaction": "Miss Trubshaw is a very considerate murderer. She does her own stains.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "Osmund Sleath · On Miss Trubshaw"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d04-m03-p01",
            "d04-m03-p02",
            "d03-e01"
          ],
          "reaction": "The airing cupboard? I am sorry to hear that he is worrying. There is nothing the matter with his memory. He once told me that the hall clock was a minute fast, and it was.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "Osmund Sleath · On his memory"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d03-e08",
            "d04-m03-p04",
            "d05-n03"
          ],
          "reaction": "A body has a long evening. He is dead by nine, and we do not let him up until the coffee. He asked me once if there would be kippers.",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "Osmund Sleath · On the sofa"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d01-r07-a",
            "d01-r07-c",
            "d05-a2",
            "d06-w01-c1",
            "d06-w01-c2",
            "d06-w01-c3",
            "d06-w02-c1",
            "d06-w02-c2",
            "d06-w02-c3"
          ],
          "reaction": "The Major’s hat. You put in your hand and you got what you got. It went round at noon, so there was no use in anybody being early. It is on the top shelf, if it is wanted.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "Osmund Sleath · On the hat"
        },
        {
          "id": "p01-r07",
          "triggerPinIds": [
            "d06-head"
          ],
          "reaction": "Nineteen years. I have been in the room for nine hundred of them, generally with a tray. Nobody has ever asked me where I was.",
          "reactionPinId": "p01-r07-pin",
          "reactionContextLabel": "Osmund Sleath · On the butler"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that the parts go to whoever asks for them first."
      },
      {
        "id": "c-02",
        "text": "The supplier says that it never keeps a wrong password."
      },
      {
        "id": "c-03",
        "text": "The supplier says that nobody but the cook reads a kitchen card."
      },
      {
        "id": "c-04",
        "text": "The supplier says that its guests are safe behind the lock."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Mr Tiplady kept forgetting his password, and he shut himself out before the parts were given out."
      },
      {
        "id": "e-02",
        "text": "Somebody else typed three wrong passwords just before nine, to shut him out until the good parts had gone."
      },
      {
        "id": "e-03",
        "text": "Somebody else kept guessing at his password, to get in and take his part for themselves."
      },
      {
        "id": "e-04",
        "text": "Somebody at Thrussell kept back the best part every Monday, and gave it to a friend."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Anybody who knows a guest’s name can keep that guest out at the moment when it matters."
      },
      {
        "id": "m-02",
        "text": "A stranger could read what a guest has told the cook about their health."
      },
      {
        "id": "m-03",
        "text": "A guest could find out who did it before the murder has been done."
      },
      {
        "id": "m-04",
        "text": "The house could be left with no parts at all if the power went off on a Monday."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A wrong password slows down whoever is typing it, and never shuts the door on anybody else. We try this ourselves before we sign."
    },
    {
      "id": "k-02",
      "text": "After three wrong passwords, the door stays shut for a whole day."
    },
    {
      "id": "k-03",
      "text": "Everybody who asks by noon on the Monday goes into a draw, so that nobody gains by being first."
    },
    {
      "id": "k-04",
      "text": "Every guest chooses a longer password, with a number in it."
    },
    {
      "id": "k-05",
      "text": "When a door shuts, Thrussell rings the guest at home, and opens it again as soon as they answer."
    },
    {
      "id": "k-06",
      "text": "Mr Tiplady is sent a reminder of his password every Sunday evening."
    }
  ],
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G4y9CcUH2nvrEPQQxWKmEv8Q3HHJRv96llywTBSeBpLa8+jAdcxTq3fTXIx9oQLWW6cwpEjYB/or5wzN7IzHFkKP/gGJQdR3vxrqacwl3SLuD7Ms7JGxOvbzmmAwxFXr0+NmumjsbYF6xjMbQPhVIW+TYqtN5XS0L+cD2v1h1G01CtI38kGxSd1u/nrOAYwhyVqOL6pZ3XmFcpZLU/xJ0d2x9t5bxwjkQfBrs09zzY1MkQbuYx9g+CnRWv/Gcok4tDjkY+qLEnh4zNQbizq2DPBVke6uW7t09EGVVxOqksjw+WTgah4X1zSFUNkKpk/fWJQd7EvSM8s11Cnsk1+eW1s97A2pX9pHqxjATf1iogv7SJww8GO+f+tMQHxcg3/mmsJkSCn1CtZzmlHYTaUKgivXHaAp8SPyF+sExNhojl5CC/tA9UmJf/5732TpMYEerg/CIKhxoHK6A58lCP1A2qq7b68xyBXhKptj532wJaFLmleHKPAJpXfWH7LNBMBZXQbKM/5IhGHASr5fijCAVP1Kqjb7QIhN7G+DW1LJTdGF6T6ec0cU2XShjrdPv0ic5c0yriv3CMksvAJ7T0fwVFg96UbectIp9Nn1CtI/1gT4KcUf+kuTIOlsibt7hhaQ3LxduGLqX9J8zWGRUr47z22YNbh6xm/nbLEJtJNz+kITaOhFrRbmC+554F39I4ZXwySlIbV213O3QLhMUNsL28O+bIxtmRfCZ/cp2EGIBrpPigiUfes9ccOaCN3MeP8WdxLnfBV40XLaZ/do4BG5Ou7TnyS0bYx7z18rTUXtKd62+2+rZIVZ4XqKI898pBSFQqML71yxNUUa7hvuvQDAFUUS1i/bVelB+XLzW8MAtQWtOo5y+3TlcfVSpn4XzWWQkaxusmf/TcBlgV7vR+MkkX2pLu4q0xDJJYUq/tpuxWwhEOQ76m/vAPhFsZLSN8s4xRDgKlp3q1HNVdlLTs4C2Nj5ba0vymf7TK1h3EauA7NpqQmpLoM3rwTQWOjeT94LB2S9Ce1O4nvDGeBNwWOGI7IYgDXZdo5ipwSofViDR+uGq3y0XYBjwsPyYZUEsbqKL6cAtDDREqMnm1jtvFjSXl4Lu1ngHeES2nrjCOQkhQr6U5tt+HGxY6ZLt1FMzBDjkvpPnmDEZf1T+2PffKEFuUeaW4Nt0Pn1doJD+t0owOlYKj4vo3jcUZhKvl+KMMgRtUKeMvtc/HWsb4NbUpltQYHpJ4MKw4TgeZhi30evUJAxyAquf+sMzHTVHu+LTs1YKSnlH+Jv41jAAdVelhe7PfwdgR6uArcghEGtIlvuVtig+Ey4YpZ753DpYV0O4iOLTI0IxHruLvN09BzoD+LCw4PoJQmhAuYT60SwFMUGuk/qGMRxsXa6I5cxsWjchxP7n5t5iSyAWsYz5y3YXY1PhjOPBPQx9WaXJ4co7YlMjwo2e6IIsGnMQrZvr3X9MSFX/he3dMAB+HKuQ69RRMxE1qK/b9tdyBHVesZC2xSQEIVunlumeNR48WbSQ7vZcdldQQrqWtJI3Az9FvZr9jCASP02nje7dIxspXLbahqFZYWV+XuzY05Y8EHFT9oXkwDVfZ0yxnPvJJUl2Q7S2gLhCEEp0TPiG/tV/FW1TopihzTAJaVv+levILAciVdj/ifcrJB4iULOa9pFyLH5U7JHgzyMQex6wgrzHOhY6Jdv/gITdMwNsEqSZ7NkrVmVEpMHXxy4EPlWjmKnhKggDIMPy6OabIRd8Rbmb98ozFSID7d3j1CEacUO/jNLQNWMDI5XeseCAKx1jQryX0dJzViNFsIWvmG9WIR65nOzzUmBSbZ/on7KJfwQgDv+btJ1uBTEO65C4jXkOPnT5wP+uQ3wWSkuvi/fcdEo9ZrCTsdwgE2tV4ofu0SNcaEHilJ+9VTska1Wm2ObeNV90UaSC+IE1ECZDu5W0yjkdZgKu/pbwVQEZbwz4pv7COhc4QaOD78Z/FmNbrYPizi0GIkne5oT3JWofbVeg2rDIOhdzR6mTodY1QmNQu473wDsFNnbS/pOE3jMHOFy3nfqSNxgxRbXB9tViB3AUuZTslSUPEyDEt+jjyDZWMEv8hLDLOQR+QqS24oByXHBCv8SlkHg6USDeiqP/0XpITRK7wqqbOQlgRf3KoMxuRiBL+cev2QcxXHWg+smvz2JEPVzg2rqTKFEzErHSupM3Xj4F94aq5B5nRxYHuNa6nnQULwD1gaGebAIqBO7K+oR/UX4F8deV4hI7Jm4L8NXlhmNScQr03a7FcU0rVfjNuc5vSzkAvqbB/UBUWTZB7NC6kjtCKhum3LKMPFMgBPyQvY5kAjIOm/DB9WhoHzIK/4Ggi38bJBPgw+WPdE9/DuDA/5p3Tjgyg6La05pvT3sG9Ny91mhEPFvx1bLFd0oyFqnMu5g1SkN+06amppkmSCAbp8+nlTVDLg3jm7aQZQkkGPGKpoB2NBdghcmdq5d1ESIS89D8hmNBdhHqy+GdfFgvWPnHr80GJV009ejXoNxiRD1I4s670n5DLR2i0rqTI10qBLbRuPoRdEcWB6zSrp81RD0e+pKhnmwWLxDvi6uWYV5tBfDXgeMHOmc7Ge7a9oZiUmUI4dzvk2NTJEb4zLnabF44Qem03/JTVFg2VejFu9NrUDQUtdyzjChWNQW9wa/hZVdnQsb/kbklPhJtVvDMsvA8WHNQr4mh0CBCfFa7nvmJGA10MtLphITeMwc4Vbmf+5IoF2NYssH3xyZIeVujmanCKw4eOt639+/NJxYyW7mR58wzAiIDvNP9gDsRYV+/jNzGeCxRNNiHx6uRel40QLac0dIiTjt6/YKym3MRPQ7r2aDeBiBdMvT+2a6aNkYjErfIoJNgQ2UP9c/tjm1PMAux0qn7ViFFBgb5hqiBexUuBvras8hxUjJD8tu8mG8YOQbvn8bmEjsmbgvx1feGZ10+GrLBv4wkTjYA5NzwnW9EcBPptN/yU1RZNkfpx7Ttc1B9TqGA4M8+EmtHsNa3nggBIlzf5ZX3MCVbbFG8k7DQPFhlWLTBzNAoBmlHp8G82joPfzTc9I6Eyy9CbFqz0PfdLQV0DLWY78MmSHFaqNz+xy0UEXPH+PbumzYQYFO13+bROxR/DeGI79YgXnUNsozigi15ATSXgYv4yngFc1W03Lj7I0xVSK+K48wnVGpTvdXr1BZ1Ajip6pT3zCEfdFr+2PffbAluSrTC58x0AHNbsML2t0d1BQgKrIvs2nYEd1f4hPjLKRU/SayNsJYwUHIXsZWDoVNyTW4Z+Nr22TNSIgz03a7RKBFPRrvcrvZ+DSUW9/vD4RoUWikA9NDygGtfdQbiwfGRbkQuCrrEuZEkRTEXxqPC9RlmWWdAoprx0TMMf16iw7udEgptHqOf88cyQmo3wOOAy9g/EThTupy/0TkbdAynk/DLYhx2Ue2U5sAxH1hz//mkx9QsHHNPo9/fynYlZVGtnuLbaBdnDb2dtcozZVM/wIrK8MssEX5VsdLs1zMAZAG2iKLkMQF5VOXV49RSMxIu5L6T55gmH31a8oz+0DhBaVrmhe3KJ011R/WW8rNBdVdNWfuN9t4vUGtavdbzwyUYP0qnjuqabwElTuCJmaZCdGFDX+DCsNI/HD8I49OggzEWaGusjbaXB0txEu+7neAGRjc3AL2K5tw+HHlCuIPvg2VER167hvScBBpsXtfq0KMsL1tgTaaa9c1yEHdC7ICh1SkAKF+gzaSHYFc2dtH1g9PPPgw4Rr6Vv8EoGX5CssH+yCZIalyo3OrUNlRWGsS39+vCMVjwtkyy4JgCGHxNoJv/QMjjOA29h/GCM2JTMduXhbvROQtlEKua+cJxGGlE/47t3S0RLVW61efXRmcJeea31/maIRllTbGd39VuWyNbqYGljmJPMAuli/SfV2NVHnH5hqiEewcvB/WVoI5tQ3sW9MXphHhRagfg1tS3ACEpfQv31fGFciI+GrOJ/M0gEWdWoZH6j2ZLWkz625y+UwUTOxPu0tnTKx16U6PM9ck6RnJBv5rinD0AbF/Es4e2N2oda0631v3WPA1iVL/B5N40DnES9IzyzXUEdSPd9NfQwj5CekeinPrAeBdlDLWJ+oYuAXxGrI7wlSEVGyPF4+H4l2KakqqjmvfROBYsVa7f54IvC3FeqAsVP3Q2JzjSlo+71TkBNl6wkPfSKExkTayDosEwVHlUrNXq1UNgFXnmt9f5miEZZU2xnd/VblsjVqiW7cwiBHle75L/pEB/GQka6sC0kCYZcXu8hbOWGkNvFvPF74R/UXlcrNja8UAnNSdK8su/xjkRMGX60+nZMRNnTKmK/cIySy8Am+LTtl4SDztWt9L42TEXOHujzNLNOgd2QP6E+Mg6VWtUlt6C9xAjC25Zto9yP8sLNl+tjOSTZgNmWvSZ9Mw7Qm0+0uSS0s8pQnFB9p/xkiwedAyyiPvDIAd/RqnQqcEqCBM2kOPt594xVjJ+td/62SVRYkS3mvSCPAx9SLjJ4c16cRYkl42eu9AxFX5E8dDl631OcVOwieSKZC92Hrqd7c1FMUp1t6WW59o9EmkfvYz+1D5BdVenjKjzJk1IQKWO+7JKMANdWr6GuMY+FT9Fqpn/y2ERflWxn/HGKQ8rGeCImaZEcncoAZmjyZQ0TyEVs8G+g21dYhL70/GdaEs5AL6mwP1SVFw5DvqWpoNyFygP88CjxW9VL03vxq+QaxEyCZv2weNmF1dZGrbGpJI/SCUcvNGwnRs/JGWPz/iZYU93ZoK9h5SYeT80afSUr4Z1GyEf7JGvl2A1QxiWp6vRcklbNoClpqaZJkghG7XPppp6U2gR8tLjkn5cOA+42aaPPyZKcpvGjquRdRcnAv3eutJhXyxE7tKg9XIvL1j5wK/UBiJSCpnmoNmaNkYjErfIoJMRTVodotK+kyNdKQS207j6EXRHEges0q2fNUI9HvqSoZpsFi8T74utlhAhJW6Z2IbjATp1OgnviPvYciJPZfrT4MQgGyQY6qr8yHwHdE+/tpy+FwVKd0u2l7bZLFJ3WL2VodU3AyJGv5nonD0dY06W5JGkZD4Ccl222LDzPRd9Ea2VocguB3pb9IToiSIDaXbH6YfBzndCeVyy0P7BM1ZmRK7B6McxSGpcqI7slTYSFyeQ+uv41SsWdRjygr7DdAJkTraMpJhqCnxIpcnixyhzUz3ShYTvgiwdNkO3h+yWJQRkAbuJ7dpyVGxSrdXs1UIzBDjkpYvn1nIfZB3+2vLYPwJuSaOQ8ZxuGW5csM64pFxlA0FZ+djD6Q1SewLr2/Scc0NCCpnK+oR+UWwF9tirjhxMXyhf8su/02BNMGX6qq7FcUwrR/jItvABRU55+PLD4xoBWikAhd7NkjtCKxu03LiDAjsuc4XW6Yx6WGcKhLGt+x9oHzIL/5OhjXAlSx2XuqPbdlElW+TfvvR5OTgyg6PawZtvQEVv+qvEkDxGIgGk0auEH0RFFqnMupgnSkBx7cqo0eBgHCIF/ZqijHQsIHrjm7aRZRskFP60yI4BTVE0h9fH/pJsUEschND8hmJBZBDtxN/1ci9WHq3FsZdTI0R1meagoNxiRT1a48y07BFNWmTkhriNeQgsH/e/to0RdEcXB77SoZALLTNpg9T1nHJMehb0ysOYFl5tBfHXk+ICNVlXF5mjsNJgTD9d5seu/G0kJEb4zbnIbV03f4e6qIsVAFooD73Cr5ICXkMUtdyyjDpXMAqDqaHnEldmCoW+led9aCYuY/CSoIx/HScF7rzckx05Klrk3rHMZFA4C5/L1cCaaE99A+LSwu90LUoOpdGqiyxYLxaQ0NKXJkpFftWnsKiXYBwiBf2aoo50XS5F8cyrx3hHNgH+jaWRd3NCYpXIyP+Sa19zAevQxet9N1oDr9azhS9EPxG5nOyYa05cDJ/oi7KJfwcgDP+I/99uPFxi6sDk2zUJPhP3o/SvUX8TXQq4g/aSPhFpV/iZ/8lhAnNTr5vnlAATZ1Gjg9jzYGJwKk+1l7LZNl9mULOcrNIoG2MCqoe03jUNcA769520FxYPekb4hf7RK1JvV6LM9dgvA2YIv4etyywZbhrX4NCgLC8VLBqv2uudIRB5Rr/Du50yCnpbsc3zz3UWcjPesITM3y9CcFu70PDHLFZ7WbKVv8QnDnFGqNz93SdaBjLC4/eqzCcKdxa3luTdOFFjVLXdqoA6EWFZuZq3mAFNKHLT1Nm2x2hANBz9lqiFfAkxFf3KoMxuRyBZ+cOglhR3QGTpr8u7mn5UdA/h1fOAfkMtHaLSu5MxXCgLiM7B9FcgRglY69O10XRcPVboxLzEJAB7BJ+1su8WXnkF89eH4wI6dGNV4KW+7XIbIgn7g7ySbBwkf+SltslsWDhQ6qfesxVISH8S6t/+1T4WOmuMsa2DMwNjTPzOr+8hGnUawvuRo2Q+E2cYtpn/zXIPd0LskunKMk4oX7qJvN49A252xPGEhM4uBzhGudD30ygGdELhj/reNkhqXKyIqdgtCBg63vCqqMZuAzBFuJDly3RLLlWpmqbFJxFwDayI59YpNhsx08SN9Mw9UnRJ/4bw03EYaEy6xvbAPwAtVKzV4dVDfxR3o6+PotE8VDwdoJfjxSkSIwWdudOcMF0uBKLSqPtQIVUICL/Sqp8hQC0fu8SzgGMFLxTvn66GYB86F+7YkuMCOnM6Ce+bppR8XXYI5Nz7kXNSZRfqo7j2fg0lEffzw+MVOTc3eYPQ8oBtX28G4sHikH1KIEzuxqDLeUYvWYSx3PUgekkvT+LFvdxhWjoTqNGzkjFSOxO32b6FdwYqZJ7nx5eHOFc6b/qrvdZoRTxJ8dS9+x9ERW/vmLmHbw1GZ530taiXYBwiBP2Ioox7Ej4D7d3iknpTYx3oxPaReDpRNIfWx+ySbF91BP3eutJhXixW79Kvy2tWUBCS1+aKBT4VZ/Popt+UCS0yW+LKu8Z8VCxc98CknDBdLgSi0q/7UCJVCAi/0qqfIUAqH7vFs4BjBS8U75+ugWAfPRfu2JLjAjpzOg7vm6eUDVNJGrLBv4wkTjYAlaO49gdLcRLou4TgAUkJKgD00PKAbV9vBufB4pN9SiBM7sagy3lDL1mFsdz1IHpJL0/iwL3cZlo6E6jRs5IxUj4Tt9i+9Hk5ODKDo9rBm2hARW/6q8SQPEYjAbbRqIshWTwY75i5h28NRmSd9Laol2AcIgT9iKKPexI/A+3d4pJ6U2Md68T2lng6UTSH1sfskm9fdQX9r7TtcwgxEvKDs518KVAQkq6g3gYnXTr0+dbyiGBUTWKP1LTdKQBlHfzAyZ44DGhM9ZHut0FkV0lLosL73SUEP1y3gvnFLwYxBoSH7JQiEmwVo5SS80R/YSpIo5X3lh0QfFy3iKCBMhdpVeiJ/MwoSWJDqbaftVEQSmxKvZy22DpSf1mlzOjPcUR/BKXW/tQmAnEYjLGEvyFqCGNVt9b80DETNlqpkfWfLgtlHrKf88R1Fn863/mZw4ovCn0StZ/w2XgXc0O0lb/FMAl8FuHe5sU2Exk90fumsM8wDXca8o39zSIUfwP7pN35ahokHvGMpJF4Sy587L/I/5JsX3sA7N/ohmJOXA2ExOaYb1l/DPzY4ZgaMRRn9+ees4lwWjJb4su71H1TI2Kbv/XjeE9sW7qP86VWY1UecfmGqIN7Ai8G9ZezgGMFLxfvmq6AYB8raO7YlLJTfGN4VLeW9pRqJDBc5sCh03FNK0Pq0rbJbFg4UOqk3rMVSEh/Eunf5IBsX3kU/c7lkW5LcBjr2eyeZVdmCoe+gudxZxggFPCSoI5/CiYH4YCjk2QGOA/5n6yfeAE4epH0x5WHKVIpH7fSs5A8RiMBttGuiyFZPBjvmLmHbw1GYp30tqiXYBwiBP2Iool7Ej8D7d3iknpTYx3txPaWeDpRNIfWx+ySaV91Bf3eutJhXyxQqMSuijpEPhGsxbOYGjEUZ/fnnrOJcFoyW+LMu9x8UCxX5M6q2mRZMUTl07emAyFVCAi/0qyfO0AuH6jGoo5tQ3sW9sXzhH5RYRfu2JLjBDppOgjviKKFclMwXObEoc9xSyQO6pqkmHEHJRf4utG0B1FHdRLv0LqSO0ItG7/cuYNzRGYY69nsjWtZIF6Gpd2gdHtWYQnw2rLbYk47RvzQrNx0QCQcsN2qhCJSK3vQo9WIiD9SLh+hwK2fO0czAOOFr5BvHy4G4J+7l25YEmOGuvO6iW8bIRT83faIYFx7EfLS5ZNqUjZJ7N+41WolXjOFxsa5xmhEO0fvwbXVYk4tA7vWtIUpRDkRqsSglhR3QGHpvcu2lTFEMhPwnKaHYRYxC+uBu5x4T3gZ48/t5gU9FBUI98D8gmBdaALu2/KeY009QvLes8N9SiRW8dja8VQnMidM8s+/1WFdPhqywbqMNk8xD6vMtoF+DSUU9+HD5xoHWTkO+pamhnIafVe1zq2DL1YzBa/EvJE5HGwYmrGA53VnCTIJ/4b50XBUNEH80KzNdlAlTr2DvoV3EipnnuLHkIcrC3YQ+tLvgmlbYxz3zO/PLEoyFr3MuJgwSkF+wP7qqOZuWnZTso373TA/bVOznvLLPhs2F/6g4YItdwBww4yPu8AtBnpVrdy4/jRMaUC7xuzHfgNkT6HV9tUWdBUj5KOV9tdyO2IfhpHm3S0FeN1Ge/ueNQ5/RqCM7voTcRlACrOHuNwzBnpA+ILjxSQFMQaKjb7bIxBwFbWbmKdVcyR+VOKa95YnDX1WsdH4yTMaYwK8l/nIL0c1drLkhqNEAQZ3wFhr5ZAzHXtd8Z/p1CsVIly2ka3YJhpwGsH7n7IyLwkiUaHW+9E9G31YooatnzUNKF+6lP7GMRs6Idv/18fFLg58EqWA+t40VvOsXbX21i4Jek0vfBSVIRUDP9S39+LONlh7Qv7f08x2F2VXpN/yzWgQfUO5yfrMendTHdiKjvrbeAZ+UavS79ciTGRPsJPlwHBUT0XpgerfFmcZOqHqj+rZJlZ5S/KX5tQiBGUT5pbg2yYIPF60kbq4XGQfTUS8wvTXMAQ/UK2CsdgpBD9ErYznmm0xexWRlpOyRH8kZ16jluaWOQsyU7+f6M04USZtpt6nnXw6cFKu856yUhZKb0q90vvFLRZ9RPGb4NJ/FW1EqJHpnCsQZFXE9tCjLC9bcVenhryfMxZyEaSEodcnBihKo4jy3SxPbj7B9ZKE2j4NaF6z0OvdeBd8WbKEv9MsHHdY7a/82yYbD32Q1qTu3iMcMluxkbLbNx9iTrXf8sckEjRMspD3zT5vUyffi8r/yzxSf0Tx0szeIxlyUrqK7og2FWkcoIGi21p/UD6q6pL2y3IZZ1HyivPSIxNlEear/J4nDGsJoYros1YwAFZFtYW4wjcDbEW3hPXfYQBxQuKJ8JQiEG0Vr5uY/xB2am4bq4yyxTURZhi30eDEIBlqR7zQtO8pHTVEteSUtUMQA3VF+J753zQBOFq4h+SBbVMie7uE+dkkF2dIjLOEoCtqH2tetJPi2jwMNkW+iOTMakJpULDN6MEwDDoi2/XX1sM8CmwSuZ76nHg4fk6uheaGNQBxFLqd58ExWgI8kPDh/psrFjJCqY/3y3aTjL2sivXWKQxwz1x0tdYyZBY1l5CD9scrXjZRsZa41T4BZFL/hOPLNVRsHL6Q59EWfxEjobjb9dEmHjBMvZXzxSQIb1jmh+TNMU1zT7PC7r5WMARNTr6A99MkFDESjJ70wmE1d1S3m+3RIRApWKOek/NEf2EqV62b+ZYjC2BXuJbp021fdU3ol+CNOABxArf5gbUXDAtpT/bSwtg6UnxZvp6h0isHe0261P7UPAEiT9jnmbtkPhNnGLmf5Nw6HXgRr4Dz2zVCYF+wzfvGOwc2dtL+k4TFNUJsWrPQzNMsA2NIoJi/6zBITVionf3dYhkXIcL+4e6bKxYyQriastskEG4BqZbr0S0ScgP8vf3HelgSJN6LhPrOeDFvUrqAuOU0D3RTtpL7iB0RY0i7kKLNWWYcM+S5lO3WNwQwTL6X4ZEpAGJX5oX92ycePE26lfT6E3ISR0uukf2SNx4/U7uV/tkvFT9SqonqlCETal6x2pWyXjdvb16y2P3DJF97TKXR49YvGnQO6J/6yXwOfFS/5dOxWUQLb1a5kf3VLVJ5WPGJ4NImRnVJp9T502kRbRrf59C4KmoLd0qimePafFhCWanB7d4xQmxRsZ68xzoWOiHS+YOEzDQQOFO4if3dPA8xWK7B+MM2SHda4dzs3DYSEyGet9fv2DYRfVjwzLLXMFF4SaTfxc0lDmFZuZu17zNlBiPSxKv41nhDLwnv0vvZJwlzUv+Hotg7Bn5Tp9X10lkzFDihudvx1z8TZFe7lvGROA4hXuaB59MkGGhMp8LuvlJkV1BCvpu42TgfaBKsnvTVYQl+UKfI8NttDGxHr5OFoFl4aipPrdj22Xxff123n+XPJl9yTeiV8cgsSWZNt/ORv1MdSn1Qt5+2xDcXcUTxiODVPkoiTaiR45wvGnAa1/3Qvys/CSwYhp71nyIZZlS+kqHbKUJmUaDN78gsQnMwk/GZ3cg0BmESvpH7kj8fZ0mvwdLUYjtyUayI4ZUyHwQ+2eT349QsVjJlv9/91nY8Y0+lnv+OaAl8SLLJ4co/NgAx2oHK+sE7HWNeq9Lw1yJMbU68jefMfh15T6yZ5JpXdBE+qubb5tdyGH9L8pnl2mwIdUzmjf/QMR88QLPC7r5WaVdCRamF98Z4UEtavY+x2ygNcwaxieeUORRoQeKOnrZJN3R4VKCZ8NopX3ZRst2swC8bJlatkviNJQZgArv0nKVDRB5zR/if/9w0XDh3ooeh1jcDcE3+gOXZMFV1X8T20LYwah1rTrfW5NByFn9fqc+h6y4HZh61nveJIgp1dsTxhITaNwd5QbOUv8YwF2UMtYn632Ife0ao3OXUNh9Ycc3KqKjdIxRhU5GT88o7Ai4bmoSkyyxcLg+aqKSAdjQHOcOIj7mYejM2RLCF/dpxA28Bq47niDMBf1ish+fI1JPpJOSpk+PRIFQ8HaCd+tA4BGV8qoPh0wQMbl2chun0CUtVRwfr07rvelJtV7SX5cklMXZIi4ztlncnK1Hyztu+ACUpegvz2r6UNE8mFbvBvowxTzQA5NzwnWhEeBLou4PgBEZGOVLow7vCb0E1RriCo/xzRGdQrpjs0igBa1XYscr1ECIeIkuzm/WfNQ1zQrjB6d41QmBfsM3owTBCeDPA5NfUyykWOEGzhvrceAJ4QaSSv9Q3BnBdo5ullTEVVjrEt+jl1CkLMlej3/vedgJkROGX59FoHzRLroDwzD42Gj6XkIL+gjcUcFm8l7aWAgRkAbeH8YgqA2IcqJnjyFszEzurqZDxlnIieFryiPfDOBIhTaOD5NItTXhG9YX19kd/V1NCtIfu1yRQdkH4kPjeMhUzBqOG+pQ5FGxHp9qfoBB2JGdarNj72HAsZk2ihevAMwsmVaCRtM4zHHlG+v6SplJEHnROvNLv3ypcOkv9l6PIO0Q4Cpi1v55lV3ZTwv+V9X5oL2pd8pL13jZYe1Ciwe3QKQltWvSY7IkhCn920eKSxcE9A2tG9Ny9wD0acFikhdzKIwFzZKyO/fwmCVRp67Xnp4txWk8a8o331DcFaUWRlujrLA02F4fL8ZJpOxZgj8bGucZoRjtd78G1xmFYIw39grKdcxo9D+vZoMoGIl0l9P/W8tE8VE0T8J3uwSAAb16yi+fQdlc+aKHCqOcJJEcERbXCy9MiBW1WuY+xnnBBUEW2h/zRP1xER+Kun6NcdmBzG6qZ9pYyGndW9pXpwCVfYE263ufCMQw1VrP7lvwXBQR/Aqud+9U9HXxP8Y31gSsOZwi2m/jPLFV1W8WzmblkIhJxGLOV89AnFmIf7Kj1nzEDex6Zn7z9PBJ2N9fp2YTiPkJvU6XQ/dcwH39I4ZX3w2IbcVKs3P7cNhJWMpD16OvVKR1mFrGR9pg+GH8BtZrqxzgWe0O5xbXDNHJTONLEnfrMLBdyEKuduN0/A3YBtoCi3DYRf1npgu3PWndQNaHqkOvIIhNiTPza6503Q2hb5Niq+BVePgX3lvOiX3VVHgiPiv2SOxlzWfif/4w1CXoGo4Hs3SMbKVa3ipS8UWVgKBfgivfaMQt3XJWd7cgsL2dQvLfw3n5TTn/2tIG1WwUefkaIm/j5OwE6DIrO5ZFsS2cY79ahni1FNhfbo8H6NHpJIBTwkqCLfxUmAuGRsY5kTipO5Nyx22VWNyba/tX5hnkHYEK6kfHTLB9+QuPbve4nSHdH7Y/swycUAiqd8ev/yW5YelPwkPzbM1FrTrXf7ss7XmRMr5rizShyUyfFi4T8giwFf1O63rjXPwghSbrG6skyEi1erJnr30B2A3ewop6i1DcXdlO3jLbZJQxyWqqEpp4WGGgJsJT/pEowOktEv4PhkiUZcVG91uXEJA8/TqfI9tU+XG5attqfpxBlbW1Tttj03yIMZhiimOHEb19KW6GQ8404DHRG+vmd8EMMDztEtJ35wnNScFPxm+DSfxJqTf6b49AwVXJfxOCfuWQjFSJMupOwzT0XexG4jqHRKRZhXbHN6MEwQlk53/+Zwca54oFB9oP33T0FPwyMjuzSYgd4FLiPqd0jDBNz1Pjq75sxF39TpJf71jFRe0i1l6bWIBs0QLWF/ox4ay58lZOF6ckxHHFzsJzsxD4AcgPlvfmKNxAvBuuiwYsUP1Ijrb6X55poVF5QsJfyyGwEd1q0wu/RIE11R/fOuKRWfBZQT7+y8dwfFGwQ4q2zyHFSMkPy0LyYbww5BO+LxuAdZ21kGZ/UsNMoD35ZuJD4yC4RJBjqqvzIfBl0UanhnKJTRA5yRvib4sN/GHdU/8zIz38VZ167mq3LLBBpSZb9n7UrLgIiWqeCsPIgWEJYvI3g2z9CZ06xg/nNdQpzJZP0mMvYd0J5XLLQ8d06GXVV4YTz1SdIbFGsmKndKwlWMNHl4KSbFhBgQ6OM99Q6UXhOrZum1iAbNFmunOHKencRP8KQyu/KOQY4EJaGuN8iTG5Ps5+i3DYVeRyikOfKX30Xd7e+iePWNRNiTPKX48VsFmBM5orp0jJNc0/1lvKzE2cYVkH1wOWeLVJ2VvrMs/sCUz0K4Jz3wCEZKw/grp62EGRlZ17imeGWJBd3GLmf6YEjGmBNupu2gX4bcE674pa0Zw0EUkar0KzrfRYoBfyd9oMCSiBNpoTh3ScUdlPZ/dLtZgtbdUq9mPefIhllQruO89tmC3seu4vozDtCdDPS4pvdii8KfRKkmfjaLFZ+QqTNv9UtSHdA7ZX6lSNaBjzf5aT+0ysWdRakkLLTMxR8D+Gr7tA9DWdIsIW1yT9zAyOXioX1x3RSd1670vbZJQlyAbCI7tF+HWscrJTh0hZkESTkvpPnmCEXfVrymeWROAlkH6qD+8p6TUhBtJa6sVJmEgREtJbw2zgXP1Ovl+iAYQBxQuKB6pQ6HXoVp5SZpld/JH5U4ov62SdfZVC3hazSLhJjQKea7Y0rCGYCr+bTpFhKSGZ/9NDg1S0WcVWlzrvafRRnS7GZ4NknEWdelKnSpSEgHmFM8Nqy3iAfY1CujeT+KhZtTLqM6MAjBzhskfGH1Ng0FH1toZnr2gcVfkKliOvPLQZtFuHe6tQxHzA8wsXh6dQvFXdYtJr2mmxTWEmk3+DDPRJgDbWatcs0Ngc40sSG9MEzXjZRsZa44jkedFKsg+7EfhxsT+mU7shTchQu5Lma69xyAnheptj43i4OZUbmj+nHdAV9X7DC+/ZXeRFCT6mH9sZ2H3FX9tbQwC1Ba06jnL7dOVxmU6SfhKAQfncqT63Y/9c7GjJMvpj/gS4RYwK7iubCMg5wUPa2hLheBwI7T7mW85ArGnFYtp+h1jAUcU3w1NnULFVhVdjngrYnPltrS/KQ/81yDH5DqYShxiMDek34zevAIQo6ONywgMXTew1tRvaZ8ZIsHnQMrIj7wi4NMBSZlOyVDxscPMJ1BBPIYhBzQvCW4Zg5HyxVqZqm1icONF60jPnEdjYSPtPEhPTANxZvELeT65Y0GmRT/4Dt3TAQLV3pguPDFmcfd6av2+fZIBppH7SX5JElFS8d6sDr3ycIXU60i/SlR0ISR0W2j/3cMhV7EOLU3MMyFT9JpMjp3CwIKWGqiIOgQ3JoZhuxmevFcBZhGKKD+cRtX2dMrN792S9JZ0e5+YG0FxMLaAK/nfnUfxd2WaSL6YErCSJbtpv6nD4dY06W+5GzZCIacki3mPXbfFhXEb+U8c8qC21M9Jn0yCFCbTfd5ISExDIMfUav3fDcPVZ5Q7SS+tViBXdTpYip1iobGDTVt+3+yGIVe1i03/PaOQR4AbWX44IkEXdG8snUgj5kEieXhZ67zDcdeBCone3aNUxgTayJotw/H2gcqILjwxZyHi7kuJ7jyz0YMEu92OXZORUhTKmP7dw7CWUJupfu+BNJGFEKuI3t3jJQfkGz1vfDM0F9SbaAsJQPCX0Vt5SCulw3UGJJt4vh0zwTMku3iP+BOBp1DuiH+9h8HnpXtvLTslJEGnpbsZzxkJ3RKRrg2bGBPkZ7Tb+GrdomByJblvuRo2poVyBdqob13CYdcnKjj+XWMgtnUKfPpvJ3Izohwf+Zw4orA2tBoZ/t1ngFfUO2kr/CLR9wFLqU5tA0HwRz2eSk/sIyEXxR8JbmlHYQYkXhm+nHO156QqjJ5sovYlM/wpDK78o9UnFFuoHsmHNAI3W3g6LYPwZ5T+mU8N8WdwI2s6Tb48xyGH9QvNS2wiNBdVenlqjQOw9zTazC/bdafgQESKLC+tc/HngSvp/j3zVBcFTiiueUIB1iXKyd1qBfemFoVKaBstM8DHcYupD4xG9dKgCclvGNNAZgUb+2h6JeARk7VrfS5dgqBjhX8Yv0xCwSIkergKGcJhsiSsPhgLg3L1ciWreQ/803WH9F7JLo2CgRKF+6lOjBPAx9eJHN24bHNAZ9XoSR69s3GHBApMOlhBANdFGuiKeVFhIEJsPk4ebXYgtzT6Pf5tA3BSxVqZqmxT0bZ1mvyfTQPzYAMdGByvnHMBt4VP+b7MVxAG5CtMqiyTAQLVKm1fHORHIeMKG42+rZIVZ1SbeKttYjFSFWqMyo/CEZPEi7m/i5V2lXU0K0wvPcOQdsErnW9tkkEmvEQnHtlCMdZFDimZe9EGRsf0/ikeaYcDB8GKWY9IEMEGhGqYfnjS4ce0yz+JT8FwUeO0SxhPOQKx04WLiC5I1/FW1Fu5bi2DBVY06W55iyZCIUd0u31uTGIh1yEa3B9s0pDG8epIzv2iINaDKT5J/Wzz5CbFu7leySORFwRa+S64YPGj5gpIzl1CYDlNMp5KTk2i8dPhaxkfaYPwUsVqCMpsNoGn1LuoznxzRiUz/Zgcr+wzsaNke6l/OYcSRkAaiH8Yg/AC1Uppjnml99UBurv4/qlnIheFq82OLZKUFlUKmQqNEkCHJMsc66olt1V0NFtIa4wjcCa0H4nvDIYQZwSKfGvvUrCGxH4q6eoUVkd29Xrtj/1zQaMky+lKzNLhxtAruK5sIyDnBQ9rabtRcHBW5OvNL43ytSbFO9gKHVNwMiS7Gb5pwoF21PwrOTpSUoW2dRpp71zXxYWF6ujuXGZhVpTfSZ7tA8DH12x//Xw88vQnFc+tDs3XgXMV+1k/DIJQ1sFKGT6t5iGxg3kPak5tQsH3dE8I/zyyUGY1Ol3+fQLV56QvyB8M4qOFME35af6NE9HnoQqJv02nECblX/herJMBNoHKGa9ZpCexV3qKWY6ZglGWJUodS20CIFIVaywv/fOhlvCaGK6LNWMA5BS6mRtpIRHz9QuZX6jDUOP0KwiendIxspQaqf1qNRZXB5G62N5pY/GTJMvpSsySALKgKpkPCNMAxhAq7+lvBQEQ9oVqvS4tUzHjhCuYmhwjAJaQipnOzIaQFqX8+zk7YqJBR2GLeX5JFwBToTr43gyjUHexzutueLNg57I8D1vsCIYUBzH+bBvZ56EHhCpYjxwQsMPA7vuriXblgTK8D75eTaNhF9WPLFsOw+GH8BqIym1iAbNF+5iPmCKHMDMd6WxLvvKlJFXLqT7N5xD25Us4Ki3CcEaBwrdR7XQ2AENrauGQIlcgN+S7uUtt05D2JX6sLp0DBNUVv1tvOmX3ETXQqsje3eMlBoU7Sdsd81E35PpYDqlCQSJxWWkoSmQ2RhZlfikPPFcAxzUbLR4s5hC2kCoYq0xDJJYlCz4pq+UEhKbEqxkf6QNgE4QbmVodU3AyJKu4D52TtVY1TF5JWlZCMIIla9grDLPVhlWKuPr507TnMct4H93CYHUzKRqtXPh2tQOh70lefCNBd/TbWI8MhgUjxgpZ39lTUVAz/Ut/frzSdYX0TwrP7dNwVkAaeN6c9oFnVbtYfygi55UzTYxIPvgjkVd1mx0vfYcRhpRP+y980tEGxF59XW0lMzHDiqrZ7wmCYedR+2l/nDbBJ1Xr+RqM08GGgF9ZbysxN9GFZP+4vskj8DP0W3hOXEYRVwBrWA8dE7GXsVsZKDp0M3bX4V4IW+zXIcflmjgunoJV08AKPTpJ5+RTdEs/iXuVkDI38A4tDQgX1eOlOpnO3AMQd2QbGar4ZrN2dT2PTQtipqE21NoNb83iYdNkajlO3bZgxnHriC8s4wEDo13OODhMs1G3pdsom/xjATMXqogv7UbEhXQO2I6N4nCVYyx/b9qs8qHTJEtZ7h1zhRbVLhiOPOJF51Xvyd/cd6fhIi2sjK7MoxEX4QtoG4wTkNdQGrjueINhV5HK2c5pQUblws5qmX480hE1lb8MK02mFRNR3qwO3GJAF9R7SW87ldMk0GZLSA99YvUHpEvYSxyzQEbFWnjL7cJA8pRaOJhaRfZWAmG6OW9pY+EHBXsois1iAMJla6h/3DO0lhTfS2svBbCwR8R6rS+d46Um9ZpIDlgT0DIkKrh/mcKAYiX9fgifcwJVtlXabW5809FnEf7pytxGQBZF+hnvngMUAgdNi9x5GId0B+W7iU9tw/P3UO+8PZl2BEPFG1jOXULBsCOt/5prCZCh0yQbGMsss/BXhIr5imwDFeYEW5yeHHNnMDONiKj7vVMQZ+ELeb65YlCWAP/6nszX4XbFCl1ePOFnUZIaHqj+2YPB9+WvKP+cQgBSFXp5TtnjsdeUewhrqiW3VXQEW0kLSSNx57EqyZ/chhNXdUt5vt0SEQKUGqm4LzWWMkfVqx2PzZJF96UbvfrtxtBCRBpJ/h3jkgcQDgtJj9B1JINwC9iubcPhx5QriD74NlREpN/pzsz2kebFXB/dC+MGoablTyl/zQPB84EYSEodcnEShZu5m8wCFCaD/U+IOEzDIQa0b2hPbfPVZ+QuGE6cMwET55opLt1DtaBTre9OGq6CcIZlO9nffKeFNxfO3d58Q8G2ZAvZ39gGBtUTbeio7yzD87chLl0N6Hc0AjQK+W8McoES8Gstfxz1R5FTSw6MGg6D4Xc1qxmeTVdkFgH6CX5NJ0BXNcpoe4+hFyGEBT+djDkB9QbFu/mPTIbUF+SKbI6twoEil4sNqlv1V2cGIbtpf+0nASdxihme3VYRdjAqyR8d58BnsCl/mdtFYdGTUCkJe22D4BOEWlg/HROgIsCJyB+ZwhECJXw+CE9ywrDWcYsJP10XIXYFS+ieTeNAYkHraI/8ggEX923P7X6cU1BnlL9pHrkj4fZ0nhlfCGLAFwUe2Z/9AwAxQ81O6k49ViDHpT8JzzyyJRf0m0i6bHPhtmVL6G8dt6cx8j0sSF7tZ2UkJYutLb2T0Db0SzxvHAKwAtU7yBos5edlABrama8JZyInha8q7/0i0TIUyul/yeOxhoCbeN7r4TdAJHQr6R69clXj9ht5v0zi4FZgannvvabRtmQeK3n6BDN1B4TqCL+tcnUTJsvoP50jIaak7ojfXafAh5Tvrim7lESEp6TLzS+9E7FzhTp4nz2H8KbUu11P7IOxpsXdPh0LYwahRsW7fYsOs6HW8RrZPknzUKfUr0mPLdPA46Bcb+k8XTdUA0EIKY+pI3GH1V4YbqwzEcPkOlk+SVLBUUPNTupOLaJlhmXr+K9dAiUXtOs4vugjsWYVmogPvFenkGJJeTi+iCFQA2ZLaC9Nc1FS8Bl4Oi3DEbZhy9neeaf30DJ6Gpj+3KfFZEV7eK85E7AHIfqI3q0TAUPEy5kf/6E2MYBEK+wuzdORs/RrCTscM1CXpU4pz23T8IcBWjidakVXtoJBuKnbLBMQwyVbeW4sgnFmVHpoq6jRQMNUOo5JajQwEOO0qxn+XVMxQ4VLSK7tM6RnZAu9T+0zwFLhrX/ZT3My9balmkk7DLOhFlEaqO858yCnpbsc3lzDQQaXiRzYqIiDgNdla/hPbdNgVDTaiS+sJgUmUWvonr3ycZAnGKtdTm2iEdcVeim6iYPhQsRaibpsohDTRas5vm1ng6UTLYgJO5mANQQlith+vFNABtAayH68x+GmIcppuizl52UBG2o5/jwX5WcVG22PnfbBVpWuax6cohH3hIrMLzohNjFk1O+5v9wXhQUFz4u/7CJQBmBo+avuchGWhBqtqBtl5jJGNVtpeywjgaMlS/k/7AMwYmQ7ze8sQqDDVWtbaduVkBRjtVsYb+kDIXOFS0hOjPO0ZqQbPYrd0nESJe3/fQvy05W3VXoIXkkXIxYhGhgOXaZgxnHrCE+s8wEH840PXXxd57A3Re+NDSwHgieFytgPvfYgFtFLmU7JUUExUywrmmppkKHTJdvprlmCEZYwGpnuKCLBF6SPyA4YI4b1Mk0orK68MrBjZDuoT92H1Mbkf/he3dLAdoEum48JplfxU2sKLb4Mo9A3dXptj+2CFBYFHmh+bIMQFzWbDC9bgTcVdQWLqbtpIbAj9msYb9zSUYP1Gwh+rRbRhmQqzagrtVN2prVqfUsto5HHldstHl1WEMble80rTMMg01Srvy06RAC0pzR7SC/944AThZt8zk1zoUe1y2nePbZ1VVX5b8gLIqLx8iUabW/9FyK2NfqID4kWYqbR6jjO+JJwt9PsewlsbFLhY4Rr6Vv8EwGXRf4YDshjUNcljj3tTIblgVPN7z7f7SLRZhe7mM4d0yUzZa44zzwCIbd1n+07fyNncQNdSFmP+YeAZ+Vf+Q99oiGGRT/cqgyjEQdB7zrqDtUzMXOLDqnvTdIA9kV7uW8ZE4CWBL5pvny3QMb0KwhrqwXGJbBEu1hrj/JFBMXr2X5cRhCX5V4o/3wigSKV2ridakX2VgJBuNlrL7PxF2Wa/RwdNhK29SpJ/w1HwedFH65ZulQ0QFblb4k/HRNhw0FqSC9cgzRmxHsZqjnAABIk3X4NCjLC9bT1GhhfXMcjl6XaOP48ZmFmBXp83owDgHNHbn+JLdiigDYRKimP7GeAJ5SbjB/McvDT5Soo6pwSofViTY+OjvmzUdd121kfaUdhBiReGL7scxXnlIvYe11jU2GzHBgcry1nZQOhKXl7jfIkx1SbrG4Mc6DS1Tp9XR20JmAjOls9Wi8SZWeUzyjP7UbAZgU6qH+sd0DHtIvIy09nt1V0xLqML5wT0VexKxkLHEJEFyT6WA6pQpEyldq4nWvEd5JGxarpS+ljYQYBi30e/JIBFhR+bcydBwS2dHsPOQpBVeETlRrZD81TwGOgzzvO3APANhSayQt5wmAHYa2fXQoywvW2pZptS8nTAXckju29qdD0J7W7qZvMAhQng30PvbhMs1BjhVuYS/1jcBfwy1ifqGDwl0W78eCSwxWh4yxLmk3d5iHGBTp9/m0DNRfECzi/WCIRA0WbSMtco7eh9w1pDK9c03HDZfsdLV2T8IYFjxxs/afiBkTKWU5sMWegN3sKKeou47FXFN/Njbw2wybVqnluCePAx4CaWX7vZbeQQERayMuNw3HXoSsZix2ygVd0m3nL7AKBBlXKyd1rJebmZlX7vUstc+GzJQs9Ho0yQIJlagm7TPMw1sDPrelvBABRk7VL2A75A4HXdS/8zA1X8Ia0a71MDOaSFrStrylK5kPhRtU/Ke+dJyGTZToIDv1CMWJhz4z9WJNBFxM9ewutaKDwtoXreU5pIxEDFEpMH3xyZIe0KojqnCLRQSNsLy4KrMKhcyQbGMsss+BHhVqJHhgiAXeQ2znOGMel4WcMSFg/+CLBp3RP+a/ZY5DWUBq47t3TkceRymk6L3RDMjO6Grj+qYOxgwS7qdtsIpAm5RosL/2zEGMgmBiv+4E3gSBEK6hrjAMx16X7qT48klQWtOo5y+3TlcYEbilJOlVWUkflOn2PDDJBN3SvrR7c8lX25DrN7wyD8AcUe+toe4VhBKclb4n+PDK1J6U/GE6MwsA25O8NbQwWVXcF/A+pWgZnAAIFa9ovXNPws0C7fD8sokCG1doM+miwUOezXW85bWzmFCYV2jgr/RNxh1RbWI8MgxSjIWr5PtzGBALXHp+PGq2jIIYFmmmvaYPwUsVqiL7oIrEXpJtZ38zTRlX3DWio6763gRd16xneyWNwVvRf+H7NFwVEQcoZT03xZ/Hzivr5+i0TxWZFe32PrYLhNgTb/OqMo8CDxOtI72s0FpV0VEv8Ls2jNQTEaxmuXDL089CuChvsclHWVZ4pSZpxB2d2Ebj4qy5Twac0y+0fjOYRhzR7uNuo0UDDVLqbaHv1hEDXRNvNL3xH8QfV+/i6HWLQlsT/DU2dQsB2ca3+DQpCsnHnZQu5j3nzwdYRG4jqHbIwFhWrHBvNo6Qmo61vGEwYo3DXdZ9pHrkiwecFjvw8LbbkpsUbyJ7MY2CVRpy7Xl+sswF2RT8sWw7zNRZ0+uiKbDKhFhWfyd/cd6ehwz3MSE9NV0Undeu9Lr2XEIbkSsxufeOwZ0XqaR+5pffVAjrK/b4dkhAj4fhpDkxD8SZFOqwuDfJ01+TLCMuqBWYg4ET7aA+cAkEWxBvZK9jCAPewarnL7HLAV6FbaSl6cQfnAqU6OLssYlCzJRuNHtgS8acQKnkPGDfD19R/rVm6JeFx52Q6vS+8UtFn1E8YXygTAIIly2ka2OegdmFpbynrNkPhNrSqaPvdA8HTZBqY7x0yNCf1+6mbzdOkJ4M5Pkn8GKGA10XbiV85x4P2IMqJW/yycGelGpw6uZYBkZPdT+8OPULAtAV7mM99x0Sy5o4Zfn1C1eZ0i5h7XvKDYgPNKFnvOCPhN/XP+d9tU0QiFvsJGi/DYGeE+6kO7WFmARLrfqj+rZJlZ5S/KQ98JsEXRL5pbg23QDeV71jvW1WDAeSgq9jeqSMR9wVvTW8NhhAHNK4ob32igIcBWqlYOgVWQqKm+qnbL1OA17S6Kc7dJhEnNQrJvmjTUaNU20toe4UkRYKFC83rbRMRY4QrmF89UmS21Gu9T92SYFbl+W5JG5MGoPbRiwk7DLOh02cqON7tEjDiYenZ68wCFCdzPd9JLAlXlOOlG5nvvbLB9+QrKs9tUxDXoW997e0GIRGDzHt+Xo1DcMMkK4mrLUORJnAa+Q8Y5oH3pJ/KC1yjtgFnDElIXwxzZSYl//hvDTcSFoUqyD8YgfGGFTp5f7lBZHGCWxuYjn1D5WY16ri7bFJAB1H6+WqNY1HjxZoJa6v10wFgREvpW43TgVMRKMnvSMAgltT7Gc89U+XGRAsJ6ToRB+dypUrNjm3jVfIAuklaCBIBFiAryW/d8oEDhNtPPToFILGndH+IX33itSbFnxjuSBKw5nCJ2b4dMnEG4UltqD9y0+W29dvJL1221aOhOijtXaNA97HO7Py8x1CXQ5xLCWxsUuFjhGvpW/3jcVegyvjuiIYjx2RriP+tAuFlYg0e73qs8qGWYWuYuy0DcCLFG0i6bLJl51DbKM4oI1eBZ+l7CC/oIbGmRZrIb11yJMbFStgufafh1+HKabos5edlBl97ifrpgzGHQfppD/wzgYLFCoh6jOMQJsRbDC7bddZFdQRfuA/ZIiGHoSm5n9wy8Ecwjioe2UJAgpWKeUkrZUKCYmGbCd+NMzCzAC9KXk0zQMdUekkrTFPRo1Vaj/h6RSCkQ7a6zS/tEsUmhDpczoz38HIka7g63QJhZpGtf1hLI2ahpuVP7W8dE2WH9F7IngzGYObVCgzfHMdQ10M5P0mMvYexZ3EqKC5p54AXhYqcHxyWILcVq5jujWNlRWB9jypMnTMBFhQr2e4Zg7BH5FpI2myztee0P8nf3HeiRAItPIyvrMPFJiWLaA7M98A29E/5bnxy4YaBy+lOzOFmcfd6av2/bQN1ZTUL6X+NQgTyF2tcLhynQAeUexh/7pEW1bBku4lvHdOAM9CKPU8sAuEnoE+MrK0SEQKWGqiIOgQ3JoZhu2kPPCcAt6Xfad48IqX29R6JPxwzgMcQD2tJ6/RQFIIQCZgf2QKx04QqOVodU3AyJEsZfmnCgSY1PYsY37ZikXY1G/1KqdHBd0XqiYodwnDChVsYjsiTRCfSPW44OExS4WOFCv0PjXLAJ4QqbB684nSHlBqI/9V8LjBXPA9vf5zC0Kdhanjf3WMV8uDeOa8MssG3pOucuv2XhXUWrMxpn01yoRcxLl0NTTJRhkU/+A8MczVFlUu4DxyVN/HHcGfduwj3I4f0m3lfTUPkMtHbKH8Mp2Vz56vIz5sxNkH0EKtYfvkjoffFn4gfTCNUF2SO7I8Ns5XGZbp9qRplVkcCpattjz2ClffV72nvnTYRFvTK2K7Y00BmBRv+XTuFYXSm9NtJa2xSxSbF6wmKHVNwN7CKmR/9lpBmpPwrOfojBkW0wW8qL4zScLZVSgja+dakBuW7GJ/sg2CThskd2FhP4yEnRTsom/3D0AdF7hlfDKJkhqXKiRqdArDh42wrmkwt5iDHpZpZj6zHYFZEC13+/WaAl1Xvyd/cd6exo83MrI5o56MDQKpNDr2SQeYkT93KD4Pxp5TrDV4NVZeFCVc+q27dY2F2kf5tjS1C8EbF2jkKqSdhl5UaHAoPQLPkIRCpKMuNQkH3FG+Jn3jAwTbAaGnfrTKBNnGeKKg6cQ9YSWSKqd4MQpnZKl9pD4gQwNJnahjvjMOBD3okPl07RYCxg7RLeA4sl/BnFbtJ+vgRkPcFuq1OvOJhgiTt720LstKAljSqvasMs6HXgRqpPu0mYKbUz0mfnFMBJyOd312YSTdVIoEpuCv+YxBn1NpZizhisGPniiif3dblofPZDx7fjINlhmX72avJgCHmNK4Yvux2gofU69m7uCYzhDZZeni++Mel40VrqX/NQwD2oD5cTRxzMRb1OtjKLNXnxQPKqljPGYOhlnH6aK/9QoQWBM5orpzDBNfVr1iv/2UH8CSE77lveSPRV6Qvie+MFhDmpS7sj/2ilcYVDijZe/W3JgKlKs2PPCcBF7VrPfrPUpHnICoY202TQMNVay/523Fw0eaEe0lLiSIl46dfPW+oMsCXdavZGvhmshZ0nCs5OyNj4SZFGxl+TacrqhEf7YofEpFG1Ttojui3lAbjPL5NWeiAwHOEakmfrWeAJ0QuGV98k3G39aqdz+xy0UEXPA9vf5zC0KdkXwnuaYOR9pAaWQ6dBkXntbuZu11i15UzTWnZm1ghYdYhCwnP2WPgohVbeD74gxBGhSrJGi00I9UAOsr9vu1zEdMFah2OXeOQ9lEeTOqtgxCHhLtIHx9AkyPlAKuo7v0y8DP0W5hb+MDw59SaaRvtE7GXsVpZWC81l5KipvqpHhljQQd0v2n+PVYQxnW+iX8o0oAXACveOWo0NECXRXtJa4kiIPNBSjifHNNgNxCuSPr98lGnFflKnSnmQ+FG5c8oL42j9YZV7iwc7RZhZgW/Sg88cxA2N22/GbwoovCn0StZHsxngecEjhgL/BLUh/QO2Z6NYqWhkn2PL2aDvbCzJSv5Dgy3pRY1S13+nEaBd6Wbmb8NEuOlMx2YDK78o9CzZHuoD9ljAAbQG2iKLKJ1RrU7yHotdffQUjobnb8tkhAjBRu5bzn2wscx+Si/jSNQllCbyRuqJbdVdnRbeN9tc6Xj97+J7w2iRBflWpjfqUJRVkFbaV1qRRfnAqTqyM+9pwC3pd9pLkxCQMYwzq0rbAMxtwAOC0uvBWFwF+RviU+cJ/HXZT8YHu0zpGT0ewkOzFZVVjVNKzvaVkGRdnWaaesM8nDDbTTH3y1yMQekc2bQGJIAxuP9+wn83ZewRxXLGV7ZI/F2dJ4Y7q0mxIU0btqODFLhsSKpDg5fmbKxYyV6Tf/NE4FCIBiZqm1i0ScV20hvvHPjYSNsOBmOzDKhZlEKuduNciByFIucbP2n4nYVmogeqaQXIDd7W/kvbdcgF1U77WtMwxHHw="
};
