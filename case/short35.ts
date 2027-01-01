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
  "encodedSolution": "dd1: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"
};
