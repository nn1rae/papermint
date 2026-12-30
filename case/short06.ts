import type { CaseDefinition } from '../src/engine/types';

export const SHORT_06: CaseDefinition = {
  "isShort": true,
  "schedule": {
    "days": [
      "MONDAY"
    ],
    "slotsPerDay": 2,
    "slotLabels": [
      "MORNING",
      "AFTERNOON"
    ]
  },
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03"
  ],
  "id": "kevin-thrupling-it-2027",
  "title": "Kevin Is on Holiday",
  "clientOrganisation": "Captain Mildew’s Crazy Golf",
  "clientSector": "Crazy golf, eighteen holes",
  "supplierName": "Kevin Thrupling IT",
  "proposedService": "Looking after the tills, the booking page, the wifi and the volcano",
  "dataHeldSummary": "Takings from three tills, and 2,316 birthday party bookings with children’s names and parents’ telephone numbers",
  "contractValueSummary": "£7,800 a year",
  "decisionDeadlineSummary": "Monday 16 August 2027, 17:00",
  "briefLeadText": "Kevin has looked after our computers for two weeks on trial, and I have never known service like it. He answers at ten at night and at six in the morning. He is also on holiday. I would like to sign today, and I would like you to tell me what I am signing.",
  "managerName": "Loretta Quennell",
  "managerRole": "Course Manager",
  "places": [
    {
      "id": "place-01",
      "name": "Captain Mildew’s",
      "kindLabel": "CRAZY GOLF · 18 HOLES",
      "city": "Gullhaven",
      "summary": "A windmill, a volcano, a dinosaur and a pirate with a loose hand.",
      "tileAccent": "coral"
    },
    {
      "id": "place-02",
      "name": "Kevin Thrupling IT",
      "kindLabel": "SUPPLIER · SPARE BEDROOM",
      "city": "Nuneaton",
      "summary": "Three screens, a fern and a framed certificate for swimming.",
      "tileAccent": "white"
    }
  ],
  "documents": [
    {
      "kind": "orgchart",
      "id": "doc-01",
      "code": "CHART-01",
      "title": "Who Does What",
      "subtitle": "Sent by Kevin Thrupling IT",
      "categoryLabel": "STAFF CHART",
      "date": "4 August 2027",
      "author": "Kevin Thrupling",
      "entityHeaderPin": {
        "pinId": "d01-head",
        "contextLabel": "CHART-01 · Heading",
        "text": "Kevin Thrupling IT, August 2027. Prepared for Captain Mildew’s Crazy Golf."
      },
      "nodes": [
        {
          "id": "n01",
          "pinId": "d01-b01",
          "contextLabel": "CHART-01 · Box 1",
          "roleTitle": "Owner",
          "holderName": "Kevin Thrupling",
          "department": "The firm",
          "meta": "Started it in 2014",
          "tier": 0
        },
        {
          "id": "n02",
          "pinId": "d01-b02",
          "contextLabel": "CHART-01 · Box 2",
          "roleTitle": "Answers your emails",
          "holderName": "Kevin Thrupling",
          "department": "Help desk",
          "meta": "Every day",
          "parentId": "n01",
          "tier": 1
        },
        {
          "id": "n03",
          "pinId": "d01-b03",
          "contextLabel": "CHART-01 · Box 3",
          "roleTitle": "Fixes your computers",
          "holderName": "Kevin Thrupling",
          "department": "Repairs",
          "meta": "From his own desk",
          "parentId": "n01",
          "tier": 1
        },
        {
          "id": "n04",
          "pinId": "d01-b04",
          "contextLabel": "CHART-01 · Box 4",
          "roleTitle": "Keeps your passwords",
          "holderName": "Kevin Thrupling",
          "department": "Passwords",
          "meta": "Known to nobody else",
          "parentId": "n01",
          "tier": 1
        },
        {
          "id": "n05",
          "pinId": "d01-b05",
          "contextLabel": "CHART-01 · Box 5",
          "roleTitle": "Hears about Kevin",
          "holderName": "Kevin Thrupling",
          "department": "Complaints",
          "meta": "None so far",
          "parentId": "n01",
          "tier": 1
        }
      ],
      "footnotes": [
        {
          "pinId": "d01-f01",
          "contextLabel": "CHART-01 · Footnote 1",
          "text": "There is no team to get lost in. When you write to Kevin, you get Kevin."
        },
        {
          "pinId": "d01-f02",
          "contextLabel": "CHART-01 · Footnote 2",
          "text": "Every email is answered within an hour, day or night."
        },
        {
          "pinId": "d01-f03",
          "contextLabel": "CHART-01 · Footnote 3",
          "text": "Nothing is changed on your computers until you have said yes."
        },
        {
          "pinId": "d01-f04",
          "contextLabel": "CHART-01 · Footnote 4",
          "text": "Only machines with the password can join your wifi. All others are refused."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-02",
      "code": "MAIL-02",
      "title": "The Volcano and the Parties",
      "subtitle": "Captain Mildew’s and Kevin",
      "categoryLabel": "EMAIL",
      "date": "13 August 2027",
      "author": "Loretta Quennell",
      "messages": [
        {
          "messageId": "m01",
          "from": "Loretta Quennell",
          "to": "Kevin",
          "sentAt": "11 August 2027, 21:50",
          "subject": "The volcano",
          "headerPin": {
            "pinId": "d02-m01-h",
            "contextLabel": "MAIL-02 · Email 1 Heading",
            "text": "Loretta Quennell to Kevin, 11 August 2027, 21:50. Subject: The volcano"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m01-p01",
              "contextLabel": "MAIL-02 · Email 1, Paragraph 1",
              "text": "The till by the volcano thinks that it is 1 January 1970. It has sold eleven ice creams in a year when we still had shillings."
            }
          ],
          "signature": "Loretta"
        },
        {
          "messageId": "m02",
          "from": "Kevin",
          "to": "Loretta Quennell",
          "sentAt": "11 August 2027, 21:50",
          "subject": "Automatic reply: The volcano",
          "headerPin": {
            "pinId": "d02-m02-h",
            "contextLabel": "MAIL-02 · Email 2 Heading",
            "text": "Kevin to Loretta Quennell, 11 August 2027, 21:50. Subject: Automatic reply: The volcano"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m02-p01",
              "contextLabel": "MAIL-02 · Email 2, Paragraph 1",
              "text": "I am on a boat in Norway until Monday 23 August. My wife has checked my bag for laptops."
            }
          ],
          "signature": "Kevin"
        },
        {
          "messageId": "m03",
          "from": "Kevin",
          "to": "Loretta Quennell",
          "sentAt": "11 August 2027, 21:58",
          "subject": "RE: The volcano",
          "headerPin": {
            "pinId": "d02-m03-h",
            "contextLabel": "MAIL-02 · Email 3 Heading",
            "text": "Kevin to Loretta Quennell, 11 August 2027, 21:58. Subject: RE: The volcano"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m03-p01",
              "contextLabel": "MAIL-02 · Email 3, Paragraph 1",
              "text": "Good evening, Miss Quennell. The clock in that till has lost its place. I can set it from here, if you will permit me."
            }
          ],
          "signature": "Yours faithfully, Kevin"
        },
        {
          "messageId": "m04",
          "from": "Loretta Quennell",
          "to": "Kevin",
          "sentAt": "11 August 2027, 22:01",
          "subject": "RE: The volcano",
          "headerPin": {
            "pinId": "d02-m04-h",
            "contextLabel": "MAIL-02 · Email 4 Heading",
            "text": "Loretta Quennell to Kevin, 11 August 2027, 22:01. Subject: RE: The volcano"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m04-p01",
              "contextLabel": "MAIL-02 · Email 4, Paragraph 1",
              "text": "Yes, please. How is Norway?"
            }
          ],
          "signature": "Loretta"
        },
        {
          "messageId": "m05",
          "from": "Loretta Quennell",
          "to": "Kevin",
          "sentAt": "13 August 2027, 06:12",
          "subject": "Parties",
          "headerPin": {
            "pinId": "d02-m05-h",
            "contextLabel": "MAIL-02 · Email 5 Heading",
            "text": "Loretta Quennell to Kevin, 13 August 2027, 06:12. Subject: Parties"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m05-p01",
              "contextLabel": "MAIL-02 · Email 5, Paragraph 1",
              "text": "The booking page has decided that every birthday party is for nine."
            }
          ],
          "signature": "Loretta"
        },
        {
          "messageId": "m06",
          "from": "Kevin",
          "to": "Loretta Quennell",
          "sentAt": "13 August 2027, 06:19",
          "subject": "RE: Parties",
          "headerPin": {
            "pinId": "d02-m06-h",
            "contextLabel": "MAIL-02 · Email 6 Heading",
            "text": "Kevin to Loretta Quennell, 13 August 2027, 06:19. Subject: RE: Parties"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m06-p01",
              "contextLabel": "MAIL-02 · Email 6, Paragraph 1",
              "text": "morning!! thats a lot of cake. ok if i restart the booking page? 2 mins"
            }
          ],
          "signature": "Kevin x"
        },
        {
          "messageId": "m07",
          "from": "Loretta Quennell",
          "to": "Kevin",
          "sentAt": "13 August 2027, 06:21",
          "subject": "RE: Parties",
          "headerPin": {
            "pinId": "d02-m07-h",
            "contextLabel": "MAIL-02 · Email 7 Heading",
            "text": "Loretta Quennell to Kevin, 13 August 2027, 06:21. Subject: RE: Parties"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m07-p01",
              "contextLabel": "MAIL-02 · Email 7, Paragraph 1",
              "text": "Yes, please. It has happened to the whole of August."
            }
          ],
          "signature": "Loretta"
        },
        {
          "messageId": "m08",
          "from": "Kevin",
          "to": "Loretta Quennell",
          "sentAt": "13 August 2027, 06:55",
          "subject": "RE: Parties",
          "headerPin": {
            "pinId": "d02-m08-h",
            "contextLabel": "MAIL-02 · Email 8 Heading",
            "text": "Kevin to Loretta Quennell, 13 August 2027, 06:55. Subject: RE: Parties"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m08-p01",
              "contextLabel": "MAIL-02 · Email 8, Paragraph 1",
              "text": "Good morning, Miss Quennell. The booking page is well again, and I have checked every party against your list."
            },
            {
              "pinId": "d02-m08-p02",
              "contextLabel": "MAIL-02 · Email 8, Paragraph 2",
              "text": "Please disregard the kiss."
            }
          ],
          "signature": "Yours faithfully, Kevin"
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-03",
      "code": "LOG-03",
      "title": "What Kevin Did",
      "subtitle": "Captain Mildew’s, one week",
      "categoryLabel": "SYSTEM LOG",
      "date": "13 August 2027",
      "author": "Loretta Quennell",
      "systemName": "Captain Mildew’s office computer",
      "queryWindowPin": {
        "pinId": "d03-qw",
        "contextLabel": "LOG-03 · What This Covers",
        "text": "Each number is a place, and “local” means here. This is all the work on our computers from Monday 9 to Friday 13 August 2027, in UK time."
      },
      "entries": [
        {
          "pinId": "d03-e01",
          "contextLabel": "LOG-03 · Row 01",
          "timestamp": "Mon 9 Aug, 10:15",
          "actor": "kevin",
          "sourceIp": "local",
          "action": "CHANGE PASSWORD",
          "target": "Course wifi",
          "outcome": "DONE",
          "detail": "Done in our office, over tea. L. Quennell said yes at 10:02."
        },
        {
          "pinId": "d03-e02",
          "contextLabel": "LOG-03 · Row 02",
          "timestamp": "Tue 10 Aug, 09:30",
          "actor": "device 07",
          "sourceIp": "local",
          "action": "JOIN WIFI",
          "target": "Course wifi",
          "outcome": "REFUSED",
          "detail": "Wrong password. 1,195 tries since 10:16 on Monday, one every 70 seconds."
        },
        {
          "pinId": "d03-e03",
          "contextLabel": "LOG-03 · Row 03",
          "timestamp": "Wed 11 Aug, 22:04",
          "actor": "kevin",
          "sourceIp": "198.51.100.24",
          "action": "SET CLOCK",
          "target": "Volcano till",
          "outcome": "DONE",
          "detail": "L. Quennell said yes at 22:01."
        },
        {
          "pinId": "d03-e04",
          "contextLabel": "LOG-03 · Row 04",
          "timestamp": "Fri 13 Aug, 06:22",
          "actor": "kevin",
          "sourceIp": "203.0.113.77",
          "action": "SIGN IN",
          "target": "Booking page",
          "outcome": "ALLOWED",
          "detail": "Password correct."
        },
        {
          "pinId": "d03-e05",
          "contextLabel": "LOG-03 · Row 05",
          "timestamp": "Fri 13 Aug, 06:24",
          "actor": "kevin",
          "sourceIp": "203.0.113.77",
          "action": "RESTART",
          "target": "Booking page",
          "outcome": "DONE",
          "detail": "L. Quennell said yes at 06:21."
        },
        {
          "pinId": "d03-e06",
          "contextLabel": "LOG-03 · Row 06",
          "timestamp": "Fri 13 Aug, 06:31",
          "actor": "kevin",
          "sourceIp": "198.51.100.24",
          "action": "SIGN IN",
          "target": "Party list",
          "outcome": "ALLOWED",
          "detail": "Password correct."
        },
        {
          "pinId": "d03-e07",
          "contextLabel": "LOG-03 · Row 07",
          "timestamp": "Fri 13 Aug, 06:40",
          "actor": "kevin",
          "sourceIp": "203.0.113.77",
          "action": "SIGN OUT",
          "target": "Booking page",
          "outcome": "DONE",
          "detail": ""
        },
        {
          "pinId": "d03-e08",
          "contextLabel": "LOG-03 · Row 08",
          "timestamp": "Fri 13 Aug, 06:52",
          "actor": "kevin",
          "sourceIp": "198.51.100.24",
          "action": "SIGN OUT",
          "target": "Party list",
          "outcome": "DONE",
          "detail": ""
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-04",
      "code": "GUIDE-04",
      "title": "How We Write",
      "subtitle": "From the help desk’s shared folder",
      "categoryLabel": "STYLE GUIDE",
      "date": "3 May 2027",
      "author": "Kevin Thrupling",
      "docControl": {
        "versionPin": {
          "pinId": "d04-dc1",
          "contextLabel": "GUIDE-04 · Version",
          "text": "Version 6, 3 May 2027"
        },
        "ownerPin": {
          "pinId": "d04-dc2",
          "contextLabel": "GUIDE-04 · Owner",
          "text": "Kevin Thrupling"
        },
        "reviewCyclePin": {
          "pinId": "d04-dc3",
          "contextLabel": "GUIDE-04 · Review",
          "text": "Read it on your first day"
        },
        "classificationPin": {
          "pinId": "d04-dc4",
          "contextLabel": "GUIDE-04 · Who It Is For",
          "text": "For the desk. Not for customers"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Signing off",
          "clauses": [
            {
              "pinId": "d04-s01",
              "contextLabel": "GUIDE-04 · 1.1 Signing off",
              "text": "Sign every email “Kevin”."
            },
            {
              "pinId": "d04-s02",
              "contextLabel": "GUIDE-04 · 1.2 Signing off",
              "text": "No kisses."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Manner",
          "clauses": [
            {
              "pinId": "d04-s03",
              "contextLabel": "GUIDE-04 · 2.1 Manner",
              "text": "Be kind, be quick and be right."
            },
            {
              "pinId": "d04-s04",
              "contextLabel": "GUIDE-04 · 2.2 Manner",
              "text": "Do not mention your weather. It may not be Kevin’s weather."
            },
            {
              "pinId": "d04-s05",
              "contextLabel": "GUIDE-04 · 2.3 Manner",
              "text": "If a customer asks how the holiday was, it was lovely."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Work",
          "clauses": [
            {
              "pinId": "d04-s06",
              "contextLabel": "GUIDE-04 · 3.1 Work",
              "text": "Ask before you change anything, and wait for the yes."
            },
            {
              "pinId": "d04-s07",
              "contextLabel": "GUIDE-04 · 3.2 Work",
              "text": "Nights hand over to mornings at six. Stay on together if something is broken."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d04-v01",
          "contextLabel": "GUIDE-04 · History 1",
          "text": "Version 6: kisses removed, after the undertaker."
        },
        {
          "pinId": "d04-v02",
          "contextLabel": "GUIDE-04 · History 2",
          "text": "Version 5: weather added."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-05",
      "code": "BOOK-05",
      "title": "Repair Book",
      "subtitle": "Captain Mildew’s, week of 9 August 2027",
      "categoryLabel": "REPAIR BOOK",
      "date": "13 August 2027",
      "author": "The greenkeeper",
      "headerNotePin": {
        "pinId": "d05-head",
        "contextLabel": "BOOK-05 · Heading",
        "text": "What broke, and what was done about it."
      },
      "columns": [
        "Day",
        "Hole",
        "What was wrong",
        "What was done"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d05-w01-c1",
              "contextLabel": "BOOK-05 · Row 01 Day",
              "text": "Mon 9 August"
            },
            {
              "pinId": "d05-w01-c2",
              "contextLabel": "BOOK-05 · Row 01 Hole",
              "text": "12, Pirate"
            },
            {
              "pinId": "d05-w01-c3",
              "contextLabel": "BOOK-05 · Row 01 What was wrong",
              "text": "Hand came off. Third this summer."
            },
            {
              "pinId": "d05-w01-c4",
              "contextLabel": "BOOK-05 · Row 01 What was done",
              "text": "Glued again."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d05-w02-c1",
              "contextLabel": "BOOK-05 · Row 02 Day",
              "text": "Mon 9 August"
            },
            {
              "pinId": "d05-w02-c2",
              "contextLabel": "BOOK-05 · Row 02 Hole",
              "text": "7, Dinosaur"
            },
            {
              "pinId": "d05-w02-c3",
              "contextLabel": "BOOK-05 · Row 02 What was wrong",
              "text": "Stopped roaring at 10:15. It gets its roar over the wifi."
            },
            {
              "pinId": "d05-w02-c4",
              "contextLabel": "BOOK-05 · Row 02 What was done",
              "text": "Left for tomorrow."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d05-w03-c1",
              "contextLabel": "BOOK-05 · Row 03 Day",
              "text": "Tue 10 August"
            },
            {
              "pinId": "d05-w03-c2",
              "contextLabel": "BOOK-05 · Row 03 Hole",
              "text": "7, Dinosaur"
            },
            {
              "pinId": "d05-w03-c3",
              "contextLabel": "BOOK-05 · Row 03 What was wrong",
              "text": "Nobody had given it the new wifi password. It had been trying the old one ever since."
            },
            {
              "pinId": "d05-w03-c4",
              "contextLabel": "BOOK-05 · Row 03 What was done",
              "text": "Typed it in at 09:30. It roared at a vicar."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d05-w04-c1",
              "contextLabel": "BOOK-05 · Row 04 Day",
              "text": "Wed 11 August"
            },
            {
              "pinId": "d05-w04-c2",
              "contextLabel": "BOOK-05 · Row 04 Hole",
              "text": "18, Volcano"
            },
            {
              "pinId": "d05-w04-c3",
              "contextLabel": "BOOK-05 · Row 04 What was wrong",
              "text": "Till thinks that it is 1970."
            },
            {
              "pinId": "d05-w04-c4",
              "contextLabel": "BOOK-05 · Row 04 What was done",
              "text": "Loretta wrote to Kevin."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d05-w05-c1",
              "contextLabel": "BOOK-05 · Row 05 Day",
              "text": "Thu 12 August"
            },
            {
              "pinId": "d05-w05-c2",
              "contextLabel": "BOOK-05 · Row 05 Hole",
              "text": "4, Windmill"
            },
            {
              "pinId": "d05-w05-c3",
              "contextLabel": "BOOK-05 · Row 05 What was wrong",
              "text": "Squeaks."
            },
            {
              "pinId": "d05-w05-c4",
              "contextLabel": "BOOK-05 · Row 05 What was done",
              "text": "Oiled. Now squeaks quietly."
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Notes on answering customers",
      "providerName": "Kevin Thrupling IT, help desk",
      "description": "How the desk writes its emails.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Repair book",
      "providerName": "Captain Mildew’s, the shed",
      "description": "What broke on the course that week.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Kevin, on the Desk",
      "role": "Help Desk",
      "organisation": "Kevin Thrupling IT",
      "location": "By telephone",
      "look": { "skin": 2, "hair": "side", "tone": "brown", "top": "shirt", "colour": "blue", "face": "round", "extra": "headset" },
      "bio": "Answered on the second ring.",
      "openingLine": "Good day. Kevin speaking. How may I be of service?",
      "defaultPinReaction": "I believe that is quite correct. Kevin would say the same. That is to say, I would.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "How is the boat?",
          "response": "Which boat? Ah. The boat. Very wet, thank you.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Kevin, on the Desk on the Boat"
        },
        {
          "id": "p01-q02",
          "prompt": "Who answers when you are asleep?",
          "response": "Somebody always answers. We have never once left a customer waiting past the hour, and I am proud of that.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Kevin, on the Desk on Sleep"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d02-m02-p01",
            "d02-m03-p01",
            "d02-m06-p01",
            "d02-m08-p01",
            "d02-m08-p02",
            "d03-e03",
            "d03-e04",
            "d03-e06",
            "d03-e08",
            "d01-b02",
            "d01-b03",
            "d01-b04",
            "d01-f01",
            "d04-s01",
            "d04-s02",
            "d04-s04",
            "d04-s05",
            "d04-s07",
            "d04-dc3",
            "d04-dc4",
            "d03-e05",
            "d03-e07",
            "d04-v01"
          ],
          "reaction": "Oh dear. My name is Moira. I was a ship’s radio officer, and I do the nights, and Mondays. Jago does the mornings, and the kisses. We have Kevin’s password, because it seemed simpler. He is a very good Kevin himself.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Kevin, on the Desk shown Kevin’s Work",
          "early": {
            "questionId": "p01-q02",
            "reaction": "Kevin likes things done properly, and I should say that they were. Has anything stopped working?",
            "reactionPinId": "p01-r01-pin2",
            "reactionContextLabel": "INT · Kevin, on the Desk shown the Desk Work"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-e02"
          ],
          "reaction": "It is very persistent. It began a minute after the wifi password changed, and one did not like to wake you about it. Whoever mends things on your course may know.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Kevin, on the Desk shown Device 07"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that Kevin does all the work himself and that nobody else knows the passwords."
      },
      {
        "id": "c-02",
        "text": "The supplier says that every email is answered within an hour."
      },
      {
        "id": "c-03",
        "text": "The supplier says that machines without the password cannot join the wifi."
      },
      {
        "id": "c-04",
        "text": "The supplier says that nothing is changed until the customer has said yes."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A strange machine guessed the wifi password and got in."
      },
      {
        "id": "e-02",
        "text": "More than one person signs in and writes as Kevin."
      },
      {
        "id": "e-03",
        "text": "Kevin did every job himself, from the boat."
      },
      {
        "id": "e-04",
        "text": "The till and the booking page were changed before anybody had agreed."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Families could lose a party booking while they wait for help."
      },
      {
        "id": "m-02",
        "text": "People the course has never heard of can reach the tills and the party list, and every record says Kevin."
      },
      {
        "id": "m-03",
        "text": "Somebody in the car park could reach the tills."
      },
      {
        "id": "m-04",
        "text": "The course could find its prices changed and not know why."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Device 07 is blocked from the wifi, with proof in the log, before we sign."
    },
    {
      "id": "k-02",
      "text": "Each person signs in under their own name, shown to us in the log, before we sign."
    },
    {
      "id": "k-03",
      "text": "Everybody who can sign in is named to us in writing, with the work they do, before we sign."
    },
    {
      "id": "k-04",
      "text": "Kevin uses suitable people where he needs to, and keeps us informed as appropriate."
    },
    {
      "id": "k-05",
      "text": "No change is made until we have said yes, tested on one till, before we sign."
    },
    {
      "id": "k-06",
      "text": "Nobody new gets a password until we have agreed in writing, and anyone who leaves loses theirs the same day."
    }
  ],
  "asksForLine": true,
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G4T4UcVz2meySKxNnSbOA84YyDXFEoZmrmWAUHyDEpre4jQMKd1fyxbDMPxR+UuPTpMEkH31AjIjn1hNyUWqVh8erk3peNFWpm/zTPw9kcb6U9uE6VjcerNiyiBQ/Uj6puprhzAIXYkubnLSLbgwsD/TApJw4BHdMuYvyuVx0VR4Is4v/2nRcPVu1hvDPNUMlBK+N+t04ESsZ4JmFtXZiamlPq5f8lGpdVW703a7CMhlVV6qd9dk5DnpQo9+X8g1GLU0Mi7G7gGhQNBSyn+fyKgRhSaqR6tM7DFZfzufS7WYeE2cYoJ/j1CFYZl6/hOWfJBsoX/Se6dklDnMzwbzX0MI+C2oSpoLw1i0VZV/hgPHCYht7RruV6tAxVlYy3vOk5c8qHWAWpJf7yjJRfECzi+/HO151X7nJ4Mw+cwEjw4uF/454AHNTsID80zVAIVGtj+3aNwBkRqyRrppXYAMyt7me5pRyBHVMopf41SkFIUupzqjfOgk8RLqM86JcYhJACrSU/cB2BHdX+JX+2TMSegatjr7AJRkpR6eWl6dZeGp5U6uIvJR8XX5RvZTgyCkQaUaam/XeMwc3GPjemrdfXkp6Vvie89EsBjhCuZ7kxH8WZ0eumOicKBlwX9f3ifcxOR4iTLqTsM8zC2VGo5PlzGhAJBy9gOzINhZIM9LjmMqIYUBVV7KZ6t9iVmVEpJi/wisMPlOik+2VNRUEOJy35v/PYg18Xb6Q5dZ2AWlOsZPjgisfeg2ujPTBMjYQON6IjunHNpCWqazS9tc8CXIBvojmiC4Vf1mngfFYtopQObGnmefKIVgyE/CN/fYoEXMd/MDJzCAEf0WwwqjuGyJeBEu1hriaYlk/W77W5cQkQXdDrpj7xj5caEen2pe9X2Nsb0ninvvEPVMyV6TRzdM1FmVOrd6mlXRaPAq4v9O5UUQec0eh0vfCOlJTU6eF70Pf/3EIsYPjnDoBY1zQsdz1ITwSZl28lfX4IBdjQb/Du+Q9QHtRoZ//zBwGOGyR9JjHh2tTOh70gPbcERJiDvu6vcJyWTNS/c2rmWAeRmKd9bS+mW5adgbh0vCIZFMgA6XPt48qTicPgcW3xyJmHzHZhZ7yzTZQLBKLmv2WMgRgU6vG5cEoEX4crIPnyE8zGjim6o/tmBkTZla82PffKEFyXr+RqMo8DGgJu434uVdpV0FGqIe42TgfaEH4gvnJYRF+VbGf8cYpDycXv9aN8UN4cXhYp7H2lGpddle13LyTY1MkUqGQ3ckvSy95+PLD4hoJWikPqMKnknNQfAbjweyRbEtyGO/WoZ4tRTAX26PG+jR6SiAU8JKgjX8VJgnhkbGOZE4qWuTfscRlWjcmg6LViIg/Uiofu8CtnzBUPQ6l0a2LL1gtGaXepZcmSkR+3aeyp9NgVDBS4M2/1WZJIUnjoqqALQZkQb2H9NYzeR1yjcah/tQxHDZHvoG42T9MYAG9iePcfgFjSKCZoogFMzEio7+I9pZyM3lYuoy23CUPdEujkajSNRl5W/Wp/6BafldWT6uO8dcyXj99ttbX3igFfl/ih/DRbTdsQ6uU1rJAeGhlXKuL99JwGX1K9pDizjUXY1DotfHbNQf3okPl07teFxk1APTQ5tE2AGsU67fa+n0CMhrzmb2OZAUyC5TO3IxmLkswFb/Go5I6WjoTqNGzkitSOxOk3a2LeUB+ZoG9mpScdgo6HvSUr4B1GyEa7JGvl2BEPFD9zqTYckJbO5K7pu6LcFV/BujS4ohnUyADpc+0jyVOLACs2aeAdjQXYITJj6uRel40VO/BtdNhWCMN/YKym3MRPQnr2aDeBiBdMvT82a6aNkYjErfIoZNgQ2UP9c/tjmxPQXT5ucH0VyBFCUfr1LXCZkE9b/Sts8hxUzJL8tuzxH1NKxngnsbhHXo0MhayyKOUfF12COTc4ZF5UnYS+tzJ8AFFN06/95fyDUY+c0ur0vXfKh58FrCA7YE9AyJHsJGt9ywDa1SYs6CiMGoPal3ylP/eJlh0VL+I5dpmEWdTsZn0wDsFOrQzDLzB3DIM+rJL0PvbPFZwSrWE7dEjGnpH4dzmx2KY9s/d+Pbk0iwfMxcyfw+YNBR/SKWapkDI4lNCs421zzVkHTnZg8a77zEBZRCOh/3YPwltTT1mH4Z8CSFH64btz0RwFR6g6MGg3D0VPQ/h2rqTPAhvdqKRqoQPT3gZ5s//5gUyWwZO69G112ZEPR76kqGfbAQvFeDEvNB9TyRQ8s/U/xJzNDkWp8illHxddgjl3OmReV1bDuqb7N0wCHtDrv+cvhVeSFRM+LTk2TsTYRYzbB3KOhBrRjx0EJw+FHEaxfqXuSEuW2tW8pDi0D9YYkajwfHTJwFtTfSM6Ik6DHkzn7CR1sU2QigE7MOukiwZMRz326uWbEoyFr2d4McxWEwI68ym7otxVXcG5N2+mjJBPwykz7OAZFxwHe/E8JJtNC587MaOq5F1FyYG/d660mFfLETv3qD1A1hWZ+uRsokbdkBk5ubZ5ohhW3UP5tq6kyhRMhKj0r2ceE94GebP/+YFMlsGTuvRtddmRz0e+pKhn2wELx7gtbLvbxg5B++XxuEdZzQ7GZ+lz5pyE3dZstO2gw4RYwK7m+feNQZ7Arn5hrxTRAh+ApOX4NkxUnBfvJ/kzTlIIni3mq3eJgFqGtn10JE2Ix9jQTB2CcxyC3NCv4ju0TVOKEm8hP/BdQ1sM8H8ltSGew1qEqaF65IsHnQMo47+0mIKe0ekmOyVMRUbNsT/7eTcYpqSqrua5NE4k4y84ZvvxmgSdVm5m7uAJzoIcsSLn+nBPTtyEuXQ/NkyQTEV/cqg2DcaRFi617jhFHdAY+m5y7OaflR0D+bV5YF+Qy0dotK8kyddKAv5wP7mBz0EFB/5zrrWZkQyQejBs4BjBS8S74z9h29QK1Hyztu3UyMmVxfgnerGPB58WaKY489jRSR2oJu0yikAcUf64pa8WxdKb0q90vLVLBk4Qr7M8sg4CCJJrdTG2T8cbBrX/ZT3MCVbaV23hrDOJxFzReyA49AzFihKvIi83jADbj7W4tmG13cZOkG5he3RPT91DvvD9sg2DWxCpJn+jzIfBCDf+am6imBUMEa5kdvcJVM2euOPtpNlDCQc8Zn8zHg6USCH1cfqkmlfZlmx0LSUIVwwDK7WsIUuHWMelNmg305jHDaqq4/r1zxUKh2GkPORBwR3VqjC59B0GXRM9Zb/ulZgH0tEvsLxwXYTfl60k/WMDA52VKPGvuclGSlUrJ7WmVFwaypZrYz6liUMdxidlPrIL52Gu7ve5MwvGmJNqPLd8ko5RjlBq5TE1T4Bd1jz1qPmMBBnWrDYrd4sFmNPxfbQoywvW2FXp4Tj2nIPd0Lsj+TJIxAoSruB+IkiCnV21vyEwYo/DX1B9oT313gBfl6qzb/VLUh3QO2f5sAuHlY93+Ok6dMnG3kWpJf31XYefgGynv+CJhE6D/DL9ME5cwMk0oCp6MR6SE1L/ZHr0BcZb0Krj+3GfE4vbJvXrphEdhEkq6TZuJoCBH9Lt5vinWwDZFynl/vbdAxoCbmH+6VHMANMWL6HuMIzH29evdbixCATegaJjejdI56JrLHahrJDZHNlSabUssU/X2ZQs9HvzjQNdUfonfXDMgZhAq7zn7wXEwJ0Aqub8d46Fjhfv8Chzi1GcUCrgK3TPAEiUMPghPcrJB4iV7TW5Nc3FTgTsbytnTYQZ1Gyz6byLkBpPtznhIaQeQ93QLPQ69o5GDFDr4S/1icabVuj3P7UMVoUNtn546rwJw57WPLTsMo5BHhEst28+RMlNl3s2LjQaideIN6KyMaOA1ByAO7f/oZgTi0Du9azhTxEPx7l1+aKBz4SZ/fo16DcYkc9XeLMtJ1uBTEL65G4j3ZBPk3l1relAyRVCAi/0qyfJUAqEPTU9Zx1TGwW9cqylilMOxivysT+QCc1KBfgnKKEfRIiC/uZro1jGzYQ5ZOknnEZJRP4utG0B1ZHdhLu3/6Sc1B8BuPB7JFpS3IY79ahni1FMBfbo8j6LGhXIFzixL3SYkA7QfzQo5NkBjgM+YCskXgSKmSRvNXAmmhPfQLl0rOQPEYiAaTRq4RuSnoE/tHshXdYWnHUp7en3nJOMBrym6KLexQ8FuPTpMZ4TTlI7NG3/wc6KAuVgNqqjz5CJxLz0PyGYEFjEe3Eroo6RDwRq8WxmBoxFGf155myjHArPGTwnKaFYRIxDuTOqtpkWTFa5da4+hF0RxAHqNKtkHpSewLs2+KcdkNCe+6zxZYpTDsYr8rE/kAnNShm7qOw0mBMP13mwq6NYxs2EeWbpJl+RTdG6qXetQdRSDcAvMKlnTpCLhT9zuWRbEtnGOnWoZ4tRTEX06PI9RkXV1lj8JKgjn8eJgDuzaPbdlMlXOTfvoV3BipnnvLHl4h3QHwC5939gmxUTACaw/uWcEVzBP/R+YVzWCt/67XguolvFSIF/ZewlHQVPBPskraRZQ4kHP7Ft8ZqJF49h9LH84B0UHIA7d/1hmdBcRHuxK6KOkQ/EaTFupdeMVx1oPrJr9ViTj1P4sm0nW4FMQ3rj7iGeR0sG/e/x/poS1VAGu/P64JnUjMQvMalgTJRKwTuyvqEeVF6BffY2vFUJzAnSPLPsOt8JDBc5sOhzHFNK1L4z7bwcDI3Ruqk3r0HV0dzAPTQ8oBtX3UG4sHxkW5ELgq6xL+RJEU0F96x3PUgekkvVeLAvc9iSTQd7oWxjWsPOAb5hb6FdwYqZJ79x5yHK1IpEPrS+4JqW3wc+czvlnBKQ2nhp9KXJkpFftWnsqjmbiMwUuDMv91mRS4N45u2kWUbJBj+xbfGaiVeNYfTyMaOA1ByAO3f9YZjQXER7sTfhAVWaQz72O+KBT4Ydejon7KKfxsgDP+IpoBuTSNb9tCl02RbMUH3zriyAyJaSRrtz+iCZ1IzELzGo4EsUScLqsqylilMOxivys7+QCc1KBfgnKKEfRIiAPuBvJNjIlsOk6W2yWxYOETqp9H8FQBaKg+6wqSSc1B8BuDB45FsRC4KusS8kStFNhjrv6v1IHpJL1XiwL3PYkk0bOC6o9t2UCVT5N6x2WVTOHqR9MeWhzZSIB+mwK6QdFR1HPPM8pZ6RW4E/97U6G4hLXHUp7CnyHJJMBrym6KMewI8FePTpMZ4Sjle7Ny3jnhyQ2Sal9qsgAVeTRK7wqqbPFw3DK/Ws4oDWFYercWwl1sjQ3q0+sqglHASIA3/laaJYRExDuTOqtpkXzFE5dq3pgMiVXl397nDkDJALB+9xqeOHE1EBKbYrZkoTD0X7tiS4wM6YToO4NSw0mBMP13mxq78bSQkRvjMucBsXzhS6qfRjRs/SH8S6t/7gGxfaAbgzq2DO1YwBbPEtZE5RTMYmrGU53ZnFjIA/4agjXAlSx2XuqPbdlMlWOTcvoV3BipnnvLHloh3QHwC5939gmtUPQ6l0a6LIFgqFpDQ0pcmSkV+1aeyqOZuIzBS4My/3WZFLg3jm7aRZRskGP7Ft8ZqJV41h9PIxv90KU0Su8KsmyJcMAPzxOaYall+DP3XrphSI0R6t/rOoJRwEiAL/4umhm48LWTkhriNeQgsH/e/to0RdEcXB77SrJB6UnsC69v0nHRDMwSm2K2ZKEw+F5+nq/8Se2FrX+DCsPk+GjJzs4flz2EcaVekmrTFPR9wArbzlaQXAQt4Svid8JArGn1FtMzj2H8Oa0WtkeHaZ1VNVJbVgr4gKwIuGKCZ559iTjZCpYbvzGYLZh6yn/PEdQM6JdbzmMrOexJ0U7WVv9A9EH5epMHrzidIeF2/j/2VMR8FINn46qrSMVh9QLWNvJgZAyxRtIum1iAbNE+ziOGCOHMAOdOByujNNRdiWLac/5az7J1qupDrxrz0kBytnOaaV3UEMra9mvDcIVowUKDYdDHQDG5NqIvm2XVM/qlIwvizQHkTQQo5YgT1OR97ErWZ48IoD3gK4qX3xz5cWECnlJi2XHvmiqbs2u/rfF12XbSD5cQnMWdQup/gxCoMNxj404W1RR1KUEeum/iQKBNrFraD7sV/B3YIqpzonCMaYBSWx5iyPWoMZ0q31uHKOxt9Ea2P5Z8lA3pbspjwhXUDdDKT5J/B03sDa1mzlL/QPRB+XqTB684nET5Aoonq3SceVjLe7vDi0iwfPBaSiuaYIhlpAaKQ89A7GzRavZq11jV6F3DDjIvvgjcccxCyk/aWOQ1lAbaS8YguFX5Pvprw3kU/UDaqrtvjzHIadV6hjLbFJBNkWuaS7dEkAXkJsYv++BNFPARtn7LKkiURZkH4gvnNNUF+BqSB7NltFGhbppafvVc3dG9JsZf81zxfdlmikKzHLg0mW6eLtMM5DHFR+u+cpUVEHWlLrIbz3n8CfUS8hfLSNglsCLyR69M7ECJTwrOSpS0kHHEYu5iw3jwXYlmpk6HZLxBlHqCCvME0DH461rCe0IR7K2xB9p/o3HgFZU2nh7/IJw16FKOTqcUnCBs6w+Tt5dViHmBZvd/r1yNdLEO0i6bWIBttDbGc5tZ6dBZw1Yuf9cZ4BnkQtJf9xnEYaUT/guPcP1RuU6eT695TfQQ+pabVouw6EzBPs4jzwz9BZVDmjOfKdB59UPWV8r9QeFdpRbKQ+ZI3HnsSkpf2w2EAbUPuyO3bbQhhUOKZmaZCZGEqSKqX59o0X3NLvd+s6SQTdke6jbTMLgw1TLXknrFbSkpTS7yW895/HXZToszg0zpGYwiuhuLeJRBvFpbxlbQlPwhnGKuZ5Z8xGXhfo5Wh3C4Ha1X0nfnGJQ5/dsr/goTONEJ2XaLQ9Nw3ATFNo47q0mxIX0em3OzDJwgPc8Pi9PrXKx1gFr+R95gmHW1Ir9/31y0NYESzh6+CLX4ccNKImf6CPB1zQ/+G8NNxG25TtNmi/DYRYxyukPaaQnsVd6qrlufLch9+H6WK/8UlD2YR5M6q3zgec3qhg/SyQDJNXwiyj+jTNQQ9CPqe+MspQzMEsoHw/SkPKw+Z2JLjAzphOg3g1LDSYEw/XebJrvxtXXFKsdyujwgBcAK2/521FxACelb4i/nFfxF0X6Gc5MV/FWpHqYet0ycQIlXQs4S/ISdba1bygvjacgh3Q7iYodMvEXwQ9KLyyjBCe3bA5IXFxDwHahK+keySKhNwSOGAv8UqAXJQL3wQxmIUFz7Vu6Tk1CAXdk/wnPPWdhxtSqTf8sotEzRLs5vyxy42GiSZxpfm/3RQcFGzgf33PQ1zTKzEuPMlVmRY68+g/HciUnvmvpL21DdUKh3j1KeIeUF1Ta+H+541GTxdvYe6oVp2HgRDtcL33DNQe1Oh1L2OMwRzR7aN+vchHWBYkpuEp3lzdygBmdrxm2BMMGX60/7ELR5yR6yu/cMVDWYA4M3RtAdXR34S6tDLnH0XYEa9je/AKw9tRvzOr/gsA2tZ07PA4GQjCCJMupOw2zsWeUKtlPOfJxYoVruB+YliTDoC2/XX08M9CzhCt4PsxTcEdQy2gOyGIQB/WqqZ7ZUtFFYe3/ng68JiFX1Evpb833pRbU+l3+jNKhFwVPyd+s4+Ngc40sSO8sw3AXdFrdy4/yVMYFK0g+aIb1g8BfzV9tNbdgN3s6OP6pgmHnUfvZTykSMPZB+njOyeIwxvCaeH/KNAdRMET62H6st2BHZfvdqx2ykIfE7ige2UOhRoQeKJnrxFe2AqU6OI4tM+UTJ3uNHY1CQMYkOx3uDFOUlyUL/znbtSARp+UPiG78A6Fjhfv8z1yTpGbE2p1OLSLFkiW9j30L4wagltWaCT9J8zDDZQ7Jfo3CcQJhypsLCLIg1oPdr+kOfFNRZqXbqDvYgDDTNFpcOlhBUrLxbh3v3cNhYTcYq1xfnQKxZ1FraW4MsiUyADs5rqwzwbcH21h9zGKTRJC5WA2qqPPkIlEvPQ/IZiQWQR7sSuijpEORG6xbSYGjEUZ/bnlrKMfwYgDvDUtNV8UyxS9tWlzmRcPnT5wP+uQ3wWSkuvi/fcdEo9d66T49VhAndHrI/7lCQSKUGqn9a/X3AkYlqx2POWKRphGLCD48xhM2lQrYrgzHwLcFGz8pbwXhBGO0P4lPPHfx9xWKSY5NJ/BGdOsYbokmkhal+W55m7KGoIY1G21qGGZUg2U6mC4Mo1ByhTtYPliTYNdybG5JLW2XsBd0e4hL/GMRt0DKeT8MtiWT5+rJL81DADVmKJoLSmmyMWdha3kLLaNxJnAbWX49AtXmNFuYe11jJzGiKXh4b0wTNSf0P/nvfFJUIjXPOdoME6VjcenrawmBoxBD6wpp6ggnA3fh+zluXGKRMhSK+W4Nc6TWhBsMLyuUZiVQgIqYf00yIVe2KxmNjIMkMlfeCMroVgGjkH4Kfa8VVvdGZarJnm3z8RMAL0peTEYQ1jUqSX8d58CnRPv7aavhcBA3xKrNL72TEHbFOizODVfwhrT7aArd0nESJJ0+WVuWQnEmxNppPjnzsWNkWkhKHSKRBmV7qKsokcFjoi0vuS14ovCmpXs9Dv1zcGfUnhlfCGJgc+QKWd/ZtgByt/kuHh+N8rG2YU6oSwyjMSY0ysmujGLRo2F/6I5dIoeQU16JOD78oHEXleu5vs3z4CcgPzxOPaOQFsXqWQw9ZCdgI5pb6S9N1wTDJNt5Lz0jhDLR2lg/vbEgJue7CB9btedRlAT7/AopACGHoSr5njx2EIbAalh/HQY1xKXaOUkbZDN2V4XuKZ9cQ1GnYYsJj+0jVTJkOmmrTFOQVlArn5nrVERAtvArmc75A3HW1E/8zWyT4SIkGt1ODVOgZrVNGzmaRkIhRsXaGC6Z8zGnlEuMH21ylCb1eiiO+JPBY0dv3xmsHZd0JrV6aR7dMsEzFfqIbxiysGbRSsku2VI1oEOtf/8KrPLVhhV6nf/Nd2BmNUrZumxCEGNFm0iOGOencdNJeFhveCLBpkVbrS+9c/TGNE/4/siC4YbF+s1eDfUHwCMuSrlfvaPRJpH6GR8d8/TyMT5IHpzTEse0i8jOmiYXUUS0e2h/bWMxQ9CPqi+cUyQWhHscjw2zlcaFvilYC2QmRtbVO21rLiOBoyW76Q/tVhDGdbu97gxT0dNUy19Jy0TkQPd1G90v3eMAVrFqWE5IEvB3FbqZv/2DpZIlvY99C2ZC0Oa1y31v3eIBNzVewDASMoDXwesoLuiTYXaSLc/ZLW2bnihRKilfPeK1ZlRKTB98MuGHtGvtzh2jVaAjyQ5+X5yGIZYRabmuTROF8sYOGd89stDDRatIa1wyl9FjSXk4L0gjwdc0P/hvDTcRtuU7TG48Y6VGpTvdX20ldnUDSsq4n2mD8XaR+8l+KROwBvS+aW5541HncJtIX7v10+VQgIvpro1zUEelabmf/IKBV2SaybvI4WXkxDp4iPsV9zfSpMqpey1TERMku/luKBKBEmS7ve+swxDHECs/jTp0UNHnJMv962xzYGcBalhOSBKAlwQ/6A5dkwVWZVmLHc9QErGGoYopPizD0WNkKlhu/MZgtmHqGD+MwnQm4+1vmFhMUsDDhct536nHpaM2Kug/DCO0hwUbrc7tA2CVYykOfl+cg1F2BS8Ir8zD8dLFWpmqbBJwtmXrnJ/cMpNhI3xYGP/4IxHDZHrZvs3z8LLwOCyqDFMRBoUJuU9tNZfRE7oejBoPkiBmJQpJ22xiUVaR+ljebaPRl1RruRtPZneBIESbOD6sZ2A35Lq9blxCAVP22nnvfabRhmULHak6VVZX1+U6uW9ZYxEXYYopnt1WEQaE6x3vzIfAF0Ufrim7UXFAtoUa+d5NQsXDhhuYXtxH8OZwiplf6cJhsiW5bxn7YwahJsGJyZ4sgzAToRuJbunykWYFumzezMOhJ2M5PxmdfdPhB9VvaR7JITE2dFr8H+yCZIbV2qkuzRYhMYc9HkpMHeNBF8GvCQ/NszUW1V4Yvux2gNdUC5yeHLN3NdcOOMj+KCPBtyEKua/ZYmA3NK/5HnxDJUbFKt1ePJXXYUd6KjifHMfFZEV7fY9d45E3Ja5ozt2zAePF29h/OkE34WSU+ozrjTdgN6QrmE8NgkQWxPpYaz3SNcb1qw2pOyU38kZV3ijPrTPV9zVrLR7YEyHn8Cp4jx33wefU369Zy9UhdKdUeghrqQPh50FrOJ584tAyJBqtT+1S4bcRSUv9K7LSQecRrojbLNNxJzUrjDu+Q9QHhXuqT42ndYQXTXoMOJzjhWOm/60ujaIVQrDpKO8sMgB3pN7Zjs1iseEzeQ4+zrz2IbZ0WkkP/dJAIsVqSN44ImEWANqIa10T9zUyTfjZm1ghlScFmtn7jCOQ11AbeP5s0tVGwcvZ3r1FEzHznkuo7wyD0FdR+xmfiRPwhmUeaDqN07A3hAoYv1uBNxGUAKs4v813YEd1f4mPTUNUFwSKfGvMlhBytFq5S/t0M1PlEZpsimmyNPIxr60+iRdVJ1EvzcuI84WSEPqabG8mpISGxKodCskgsacUXxhfKBPkZuTa2H4tJpHGwaxvKDpC0kHCJevYSw9DcOf1/iwcCfNQ5hTvSO/cd1AH923vWZwM8/Qm9bopi/03gVfkKliOvPLQYyFKyS7ZU2Eh8gkODl+ZssF2YWsd/h1D8BIgO80/2AOBd6ZLiat5gBNBdghsmIq5Z6XjRU78O10GFdI3zzxPXAJ1Y3Hp2d68kWegN3s6Ka9pgmHnUfsZfjwz8EIUinkajKOwF4CbeH/LlBdVdNXvuA98cxGGsSuZjo2CkIcUHsyNfSbQhhUOKcn6FDYyRrVbGP98RwCHNL9oTi1TMKYw7oivzILgw1S6m2nb8XFg96UbectsQwUmxXuomh1TcDIka7jPmcJhtnGtn90KM2Pwh2FvCLvMRwCH9fhYXynXw5Kk7k3LHYZVM3Jtr+1fmGeRVwS/TKves3AzFNsor6wmIYclWkkuXMbloXPdS38OLeO1h5U6CLstEiUXlR79/Syi1eekiknbXSKHkeOcSByuzNLR5yELyd9dNxCnNOssb2wDtUfl2kkKLKU3wAO6Hk2f/lLws8HbGU98Q/BHId/LnznDcBfVymh9OyESpVTwfr07qedBVnQrSX/801CHBI4NK88CgKYFan2sbkEH53Kk+qnbLSORF9S7eE/o9hNnICv5/njS4Mc1ep85fwUhIPaVv4hv/dOl44V7+IocgrRmxNu5D+nD0dZxrB+pa+ZD4UIkq9l+KRcAU6Su6C7d4zEW13sM+miz5PKmSRvNXCwzUGcVyxufuQYlRXHePNvcM6GHJVo5393C0UVGmSw+z43idYYlO/j/7ddgJkQLOa4oInEHENsoj4x3p3HTSXi4T+gigTZUOonerSf0xIR/+V7cU7AGVVp5KizVN9BHezuJTs335WZFe32PreK0F2ULOO7J4nDGUJnofsv108V0VEv8LT1yAZcRKvmeTAJUF9Q+KH8JQsXGtao47Y8U07fyhYrpnnxTU2dhrs0+eMcUwkDuqY/cM4AHtFk/LR6hUiWzkO+pfuwDMTdlelhe7PfVwgZbGd/91pFGxeltmRsCtqH20YtZn/23IPeUOnz6HoI0J7VruY8M11Cnsg1rCVwc81QmxdupS/xjAXZQy1ifrfYg1mXb6Ip5c/Vg1x0/vl/8gnMXYU6t35lWZFLg3jmv7SJB96TKiA+sx4LFEb0pKD9YIsGnlFuJrsliUEYFX/j/aIKRV+HKiF8shZYwI+pb6eosw9VmRavpS2xD9BYF2pl/yeOgJyTPWN/PZHeBJJBPur7JI3A3RB+JD+3mEPcAasifPRPlxoW6bamLwQc2V+Xuza75orXXFUt4T/xAgbJBjqlbmdaUs5AL/ug7xWCgtvS7ectIp9JnBXpczgzS0DY0yn1OXdOQVnVMW90JIyLwl7GLGe8dE1HTZYosH11yNCZFGzzfTIJkJ7dsr1hITIPhFxVrPQ9sZ2VGwAusP8yiMdbVGEmKuPYBFbY4a1qKjdKxZ2X76Y29x0Sy5n8N2qgC0GZEG9h/TWM3kdco3GvvPLK1J1X6mX6sVxGGlE/4jn0CpUZVmlhefIGjMROaDqj+rdchpxTKbY+d8pTyF2ssL71jsYcE31gP/2Wn5XUEK+wvvdOARtU7uCsc0vBT9IrZy+3SNcaBWxjo+/VTdjf1KmnbyULSI+GreX+MQzEmdWoNyu1n4PfEy+/523fgBIIQCew7ScfRNoRqOD98R9XHkKrYHv1iwWdhiMsbuyMiMVOBilnvncOlh5X6neo5NkAGdarc+m8nctdDOT/5GE3jMHOHmzhvbcK1Z5TbLB88MkHD5ApZmp2jYSEyGQ3OH80iwLPBaZ3/7dNwNiRKXf8sohDTRatIz7gi5+FnDHloP4x3gdcBC+0urZJAJlAaiD7Nx+AGIcC1a7igYzHznkq9vR2SYDYluzgbqRLQ9lH7KK7Z4iAnBKtIz19kR/AkhO+4z3xnYDa12o2LOAYyl6BrGc99ghXGFUptqCu1U3dGtIsY/9xDRTMlqzku3UMhomVqCb7Y09BXkCsveX8EMMDztRuZ/zkDAcfRjxuOnEfxRnSbLUxtk/HGwawfKD9zIvCXsYoZnizStWNnmpweDMLQdsHqOF9co9QlEzxfmZhON7CnlW9pL61zZWdUmgjfbIJUhpXbmUpZUjFBJz+bfn5c4uHDJYv4uyzDMdYAGpluuMaiNpAf6K+sw+fwc52IqZycMxAXNU/cjjlCIZY0u6hfaKZFZGWb+c7IAWWlA/pbyeotU3AjBLup37kS0NbR3qwOrRMBQ+E47Azr5WYhIES6mHuMY+AnpX9tbFxCQYP0ewjb7XLBBlUKbavbZGfmomG4+X+8QxX3NWstHGwCYQKgKpkPCNOQh2Svr5lfBDDA92ArCT5ZArGn1fo8zu1jFGcUG5mqDVJ1sicNf0n/coLx12GLuYsPAxDHlTqZOtnycMbB68hO+JIgNpdtD8mNfPP0JsWrPQ7NM1EzFNp5X61CwHcVrj3qWXFhITKpDz7e6bIwt5FqeX98w+FH4BtZfj22gde1iwjbXRLn8fPJeFhOjVPQA2RLeXuMI0AGRRt4nszX4VfhyCkPTTWD1QHuS5muvcchh/EfK1+dg+ACFZr5rt2nQZdEz1lPW6UHEZSwT5v+WedBNwXLyf5cUuD2xrq5vt0SleM07giYOxWnJnfhn42tnTJhZ8AvaF5MRhEGhH6In8wnwFcESutN/yVQsOYgDiqbT5fxp5UvGB+IE8CWxMt4Dk0ycGLhrX/ZT3Dy8Na1bym/XLcgx+VKHPof0zFihRuoi8xjNCbj7WsLzB3DIMaxK+keySPxl/Se3B9shiCT5AqJH50DBWVjLe86Ti3mIMfVm73+bQM1F8QLKM8c06GjRatZ39gjJ/HnyXho/4wy0BcxCrmv3PcQ1tTf+V6sksEWkcoIGsmnczAjixpJ+i2z0FZB8QW6+BfEFnULTC5dEnGTxGs8LJt0dlBUBLosy6nnQnehKwl/WMLw5rBqOb9dEpXH5drdqCu1U3T29Nq5bhlicaYF340cWBIBImTKeKtN4pG3ACrv6SpBctSmxNrZ7ykDcTblPxjuTNNgN0TbrU+dQsVWNUxeSVpWpoJn8U8IT11TcbYhP2mqPMMwBiW7eZvpN3KX8g2v7NhMciQnZXppj6xXgfYgyljvbIJUh3QO/Qq9ctHg9xisymw5smEXYWvpDmmCUYa0/v38vbaBBxXbSM4oI2eRw7xMSL/dY9ADZEt5e41T4BcVSrg/DbfhpiS+fVyt8WegN3q6Seosg3BGNQvNS20CIFIXbmiunIMU1/QbCB8bNXPldsT/uD9sEhFW1B+Jn/jBUJalSxjP/NPlIrGeCxk6VZeSR9Sa2M95YkEDJVs9Hq0y4SJkqhjbTPMwhhDPrelvBEBRNoAqya98R/Gn0Wv4P2gS8Tdlv+leHQaQFqX9/h0LklJx5xGL2YsMs6HTZSo4/1zScBfBL0gvKJIQp/dtX5hdfeexJ5VbPev+YwEzFaro38xywHPlysj6nXJx8Yc9/x4qrIKxZxU/C+598jAngP46L7jmoMcVu1jOKAYG1RPtiwj+nPK1AsS/2B7dQ7CWJV/dyg4zsCZFLz1fbNWTMRObe9nvDLcFoyXb2c75N2OiNmqZeozTUEeAmsh+n2R39Xb0+ti/aedgd2RrDW8sMvBXZSq4fwx2NcQBWqm4C2EHtrZVCnnLLQPw0yTL6UrMIuEWJLvJf7wy9JfEz64pu1FwsMfUu7l7qQNhw4QrmJodI3A2YIv5rpnCAbcVPS9tCjLC9bdVG8kv3WPhQ4EZiJ5NFmKyhfp4b5zXUpfyDa/tfNzHsKfRK+kfuSLB50Qe/B18NiH2xbuZmp1yMZHXPZ+aTs1DcKMlu5kefMMwIgAaCR4oIpGXVEssn8zHplGiibxIv1xngGflX/hu/ZcQ1vUqiD8Nt+EGRY6ZvtzhZyFyWhr9WglHAlfx+b2PLebA9uS+aJ5tEjTWtBtJa6vlYwAEVZ+4Pr2TMUP0a31vXDbUF+SKbI15Q+FGhZrtqYvEQ3d2tC4oz61yRfel32leXFYRZyDOi3tMU9H3ACqfmetUMMA3VF+Jf6wzpSflmjzPjOKkgiYarU5M9pFGBVw+fQoywvW3VRtJ+8nzMWchGllaHILw5kHrqC6IkmFnUmnbKq2YZ5EH1Do5XsxitUK1fjgO/WMAdoUe/Gq+InWhU70fnj799iDHpT8Ij73j9RfECyjPHNOho0TLqd8NB6Yhs1lyZJopJoXjZRsZa42D4bIUymxvbNMhF9VKab55pGeh4wt+qa4NcnAjBQvJvzkS1BbFaol/zbek1dCaGK87hUMBRFRreH/JIyFWlbu5OxnXNBaEesnO2UORMpVq2Xk/NZeSgqWqycst8jX2ZXupWszy5RJm+x3vrILAFwVfr+lrxHF0p0TPih98QqAHxXqJ+tgT4IZgi2ka3PKAxxGsL7kaNkIw8iUaHW5Nc3WHJYoo7y3jMQKF+zjPXHe0JTdtL918PFMgx/EqKfv/w3BGZNuMHwyGIlcVqpnfCVc09WHd/h4efZJwo+Fr+Rstl2E2NAtdGm62gNfEKphfGCPnMSItudyvfLMxc2RLDS68E4GGJJ/5LqzX4DbE6nnOzdRTMfMaLk28/ZK1ZZAPDUtNIjD2VWsovn0Cc/fUCmh/70CTIgTE+1wtLTMR8/Rb2Y5Yw2BD9Fqonw0ygYKUGqn9akWXFtKkuji+HBPw12GLeCrNYkE2oO6Ir7jT4MNVaz8or+FyoFbAK1i7bEOh59RrmD78R/FmtGuYet3Ssad06W/J60IWoaIlW7mOXLN1Y2cOyV6dYoBShdtYHwzDFCfjPF+ZTBimpQOEW3nuvBeAJ+DKKO8sNiAXAY7Z3n0WITBXPE+OjumywXPBadhrLWMwFkRLbf7sckDmcNs4e18TtiBiLThZPojngTeFT/mv2WIg14Uv+S6skqVGRI6ZzxmkJ7FXego5XtyzMDYh+zn/fYIk8hduaD5Z4zAnVHssLuuRNeGFZdupu43ThQUl22kvDVYVAqBoyH6NEgHmxH7Nq9tkZ+aipTo4uy2jURZhi7lKzJKAwmQKef4I0+CHIM+tWSvhctSmhVsYb12H8GcFPxm+DTMQ9sT63U4tovVWBf0PyCsmQDW2VX7dS8nTEXeFWllejQKBFFV6ee+c13WDgB1rCfxdw+QnkSuJXoki8fd0Xhkf7VMR9xRqnQqdQsHlYn2PbwqtQsHTJatZnmmCEYeEmuivKCIQo6DZ6c4YI0eQRw2p3K78c0F2ZYsJz9liEFb0asxuPKMQF5HKab4d8WclA6raSO9t18VlEfppD/3ytBYl6qju3adAl5X7yB//YCIldTS7WW65IiHz9Rt5v0jCgPMwajhvqUJA8pQa2WkvNeeCoqdrvY/NMgF3dP9pnpzTEMJk2m3sfMKBxnRrvvgPwXBQR/ArCXtsM+C2sWpYTg1X8Pdgi3h63IIRAiXt/9n6QlPwkiWbWX+dF8WF8RrYyh2CkLZln0mfOJGw1oIdLp18vEey93XLKR5pJpQzFirpf6yyANbBjtk+eVI1oUPNHjqKrdLQoyW6nf/N0kB2lS79/FwyZeXQ2vnvzWOX5TJN+ByuzDKhx/XriBuNk3Ci0BsJSiwS1UeVSghqLbWHwEP6G42/bQOxh3H6aQ98VsKCFXp5TtnjoCaAm0kfGzVy9VCAi1jczXJB1sEOLUxslhCX5Qp8j/lCMZfhW1k5C6EGdleUi1l+DSfl9BUbiS6YE1F2NM6JPtjSgMeUeq/py+UkQCelH4gv/eOBd8FrCO7tQrRm1GvZGt3WkYa1TD55X7ZCgeYVmnhfWfM1hiWaWP5p8lA2RSsYm8zTAUczXWsMaWiiwDdkal0OvdeBV+QaTB9shiCXBQ7ZX6lTYVGjeQ+eukmw8BMli1j/rdIVFkRK2P9YInEDR+vZ3g0D53CiObxIv1xngacxCsk+HFcRhpQKvG69x+HX4cvZ3nmlJ6Hji3q47wmDMRcVa81rb4bABsH6GN4dAzTWhG9az1pERxDgRFtcLV3TgUfkv4x6SMDw5pQ6+K+8ZhXGZb4pvWsV92cCQbkZDz2jxfWxilhuXVIhcmVqCbtNo9G3tLtPGA8FgCDCQA9NDk1TUXe0Lz1qPsJkZsTa6c6MtpFmpb2PSVs2Q+E2cYpZ/21nIId0K/lu7NIkJkX6eZvMQ6DG4+nbCkzcQ4BzhGvpXxkjUPMVikjfrWKgdwUe2U6MZiCh891/LgqtogF2dC8JD82zNRbQGslujXPBs4Db6M9sMvZRZw1sSe88s2FTZTvp700zVMZUSpj+HNfkU/HL6U7M5FMwQ45KmU791yH34fs5bykSUSIUupjuyeOgIyCZ2HuqVSaQQEXrOD7JI/BD9bq9blxCRBe0+sh+3VOA4pVKWbn70eN01+G6uLsuI4CmBLspD1jWEMaQKB3vDEOElyR662kr4XBQRoVb2AuJAWUnlb8YvuyDEBIlyx1MPTOwJjQ5b8nvcJJRVmWavWoYpyNnlHqYzj2jROKFG6zf2JNw17IpPkn8Xeeyl9RL+ev8A9FX5BrITxwicMMBSAnfCVC1oFJNnj5+KbNhB3Fqee4NY/H2tS4ZDgxHdcaQH+ivnDM3tRapWtnrvLK1J5XrOLuMI5CSFFtojt2z8BfxLpu+3YWXcJd6yriKLMPRp0H7uMtsUkBCFRo5WozjUeb166kP76E3EZQAqylrjVMwRsEqqT99kyBHsGp577xjRcfVyvn9rzR39taVPikeGWJxdzTPaY/4EsGmdMvN7gwnwBdFKq853+FzACflC90v/Dfxx3QrmF78Z/Em0Ispvi12kTbUiYsdz1ITwSZl28lfWdaAM0cO7b+p01DX1Mt4i+k3c1czDasJvLzXugrxLh0P7cPFYpDI+O6cMvCntG79CrwScCAnGKtdf/1SYZaxjwu/fOPxJpAfDNqoI/DHtDu8nlwyllBD/FgMS7k2xFNkStm/3FcQpzTrLGs5lkRzwcvZqiiwUpRW/o6prs3HJEJw3ynuTeIUEwCfzRuJ4gAjwb5Niq5B0wJWFsjrHd9nYVaVeqj7HYKAx6COKl8dopHXAb4rSZp1h+am0V4NSw0DUadlq3kueDe11SSq3e+MI7SWZDo+XTpF8FHjtLrNLh0SxSalO3mfLEO0ZnXruG9Jw9HG9fmLOkvyU+W3VZodb30D0cNl+plvKTZgNmWvSkvNohDWom1vTX1s86BnFcsdDr2j0EdALhqOuGKgltFKzc5dosHVY/xfnn4pdiEWYWp5Dg0yVRYEC1mqbNJl51DY+c+8Y7b1Mx2YDK8tZ4BndbuoG4+z4CZUCmlaLHOBIjHJ2d55pSeh44t6uO8Jg6F2MfvJ3g1D5BaV6iwumeMAxlCbqE/PZafldNXqjC9NswFTEQpdqz7mNbZASxh+vGLhkrD+Cok6NRfnYqWa2X+ZaSyDJ1uZ/owDhfNwKGkeLIMQtwUPi60aRSHB45GPrFupAbG3ZZoo3003FGSk2/kK3TLxMiXNnh0KMsL1t1UbyC9c18WENfvI302CEHbBL0jPLNdQt0dsf4koTZMwd8EqOe+9cqVnAMson6wzZGPnisj/2VMBUXIZD28KqKdEIgA/7fxtAzUXpIop70giAfZw2+jPDMemIcPNPKyLeAPhdzVL2T+91zViN1t4OizDcaYk+ogPCaXnIUd6avnuyYOxgwS7qdtsIkBGUfoI36njVNa0ywibqhWmQfBEOvkbjaMxF7EreQ94BhEnAGq5y+wywPKVutjtanWHIkblKsl+HXJQ08GIKZ7dVhCGdR6J/njToIZwK75dOkXwFKaUeok//CfxB3WbrM4s4qCmYIqpXm2WkYZxSW2oT3LTlbYxiwmf/Uchl0XrmVocguA3wevZ68yycNcTPdvtXZhnkhOgit0uzdLQRySePbvfErDncUoZX6wWK4wXPZ+ffj3ydYZl613/3eMBhvROGc89IqEXVfuMu5gC5zCySV3sirlXRSUlmxnevXJB4vAe/erogIG2FfqJvtmkJ6HDvq6sqzlHImYla8jPPDYkEwDerC2N8mGWUJoYP4ulZkWwRes4e43ToUP122k7+MBg5xQ+Kc8ZQ5FGwVoZKXo1V7JGBOr5r+03AMc1Sz3ayYYTBlVqec8d9ySVdHqf+XtRcNHjcCsZy2wDoce1+91qFD3/pGQbrU+tlpAWNR07OEvyFqC2NKpp/1zHIXcFfzAwEiZE4qWLGI+Ms0AXF0ibK+0IosA2sSuZ6/xjATMUWvkvbCJ0hxUu2R8JUtDRhz0+L06NQjCnYWtJD9ynhRSES3luXHaE8mDauI5oI1YwEjm8SL9cZ4BXMQt5P8ljYFd0SxxuvcfhV6XbDbou5edlAnoaSY69RyH2Mfv5H41GwAch+xh+TSek1VCb2D/vZedRZKXvuW95I3A3QSq5n8ySMOe1/syuPJYV5oVraTmb1DNT5xGaGU/cU1XSgahYbl1SIXJlagm7TaPRt7S7TxgPBYAgw5Dvqf+cI6UCIUl4XvxX8CZ163l+iceEciWNP1n6UhajVtSqWX6Z0vVDRDqZHt1iMRKgSvz//FOhF/dImyvoTCOgY4Qb+Iv9Y5D2IMroe/0SoJclG+0qnhKh8Yc9G36eXPKh1gFqKe/N92HGkBrpGm1iAbNE+ziOGMekIbNZeJi/WCMRw2RLeXuNU5BXEBrI7t2H4bfUymhuvOUzMYNqDqjOvLOhN0H7qd5JEDEmJetMLpnjwMbFmswvi/QWQfQEuizrjTOBQ/WrmSsccvDmhI4pz21TlcYVDijZegEGRtchXisPeWOB52GLSe+cYpCyZNvYy0wjANNVa79J+1Q0QMdFD4MDWEcVJRQvGE4MV/Dmtb/pno0jxVbVSW55iyZCwJbVam2rDePBw2U6mJ6NEiQnxWsc3xzDsXOj/HsJ/FzntQNAHnxr/RMB99SLOE8UTC8W0UvZ37wSsfBX2Q3+Gq0yMcMkK4kOffPgUsVame8oI8FnFU/J7w0D82HCLTgZjojHg7NlGy0u/EOBhoT7jG9sd+AGVZ6YXjyFN9BCTkq5XmmCYZMEu6nbb4IgduTauD/Nc7Azxquo/3v0BjHktEvpC41CQfchK51vLNIwhxBrWB6txtE2dQ4ombslx7JH1SrJz9wX5dPhq7nv7EY0Uka+iN4MIzDTVLtLaHuFJEGHRDvNL3xH8aeVq3zPHALBIiTbKR+9knVXVTwvvQuj1qD2dUt4b40DwdOBGYieSfJQphTvSe9MYlQmojx7Ce0Nl7EXBHooT6wCtWZFztwf7IJkhXFL2V59InHlhz9PLy49gnWCME8Ijzy3YeYgG1l+OCKxFhQ6iM5456ZRs/wI2E/IIsGnMQr4Dx1TRMbkf/juPMOhtuV+fVyt8WexEz5Lqa69xytLML8p75w2wIdRHmoO3WPQN4CaGK//ZbcRNARbiJuMUzAnoS6tqinXdBfE6rhPrGKBLrtVuJ1qNRZXBjXrHUstc+GzJQs9HkwCVfcU2mmvHfOQ01VbL506RfARM7Vb2A855/OzhFpYPuxX8Sak2ska3LIRxuX5b6hPczKwgiT7uG9dt8WEJZqcHx3jQHZkqnzfTIIwc6NNb1mYTeNA58HvaR8dZ4BX4MqYDshjYAexSEku/aMBcXJ9n46qr4LRV/X6OM+9c4FH4P4avuxyZeXQ2rjPvWemIccPmLmOzDIVw2eavS79ciTHdErZ+i3zsAIRy9nePUXTMJOLHk2f+UcBpxS7eKtIs3Q2JTqZHtnG4WPlqggPCzUGRVHgiYg+jGNxlxEpWf/cgkFv2mW5uklDkUbBWun4KnVWUkbEmtlbLhORN/S7qe+4NtXWRNrIe2lwdLQUq/trq+UQsYdkOsm/nefzF3W7yF8tI2CWxNrBYNJTpVcF/G/4n3JTgJa063krDZIBd7EZuI7dI1DmdJ9Jn0wCZCdznB/p7KzXVCWle1kerBPVZVSbeI/MNiWSwUvp39lTcUFTvR++jv1SUddha/kbLMPhQsQqmW9oI7Fntd/Ir61zRiFiKXgoXpgisbbhC6iuzEMExlQKaVot82HWFZ6byizVdgUCClvpjq0TwRMEi6mfrUP0Hjv1LC6dAwTXNHuZu6tVJ9EgRetML02zEYaxKvnvTCYQA/VqOa+9o5XH1Qrp+Gu195YW4btpD3ljIQc0z2Eww1YQtuR7He/MwqDDVStveQtVNECztEt4D70TNSalOhnujMPghmCLGarcghEGtIluOFtSgjGCJKt5H5zCYdZBGtj+WfNAd5S72f+c11A3R23OWD18M/BzhRvpX82XgUdEquk/qGNQ0+QKyX7JUxCgQ63vCk+towDGsWspD90z8fa1Lv3aqAHBZxDbCG9sM2NgMxx4GYu9A5HDZEt5e4xDQcc0iyh+zMfgFjWKyHos5edlA/oauf7tE8EzDdUmTe0CgFblytwunQME1USKWS4/ZxeQVQQr+D4cG08IIe+Jf/yGEEc0O0jfCUCxlrR7ebhKoQZ2V4T6ud4ZY4HmRd9pLtzyIaak6tmrqNCAFwArn+mqAXFwJ0Uvif995/G2sWp4nz2H8VbVqsja3dJxEiUtfg0KcxPltjGKGb8dM+WHRDrZLynyQHZFL0gvKJPQtpdtD/gsrePhA4QbnQ99d4En5JssHxyTZIa0eo3P3UIBYTJ8O35f6bIxR+Fr6Q5ZZ2PHUBr5r2yi0JNF69kOaCLn4SJJetyujKNwd6VP+c98JxBGBXusbx3zcAblSskaLOXnZQJ62knPGYPRB2E/KP/tgvCSFXo8Ls1zBNckahwvezXWQeS0T7i/aSGB9pV7WU9N5vQ0Jb7srz2z8ZKw+52IWmUn1haU/gwrD1MQ9mWb+frOwoE2JHvxwUNC9TNUG2+YC1U0Qdclaw0vfUKRt7U/PAo8MwAnsK5K+v6CEQInPY9Z+lKSsPa1e81tPQPxV/Qr+I7tEjEChJpoLozHUEaDnesKDNxjYRdF2h0OvaMQUxQa6T8c8sDz5Aotzq2S0JE3PE/+Gq3SsUdxanlubQdhBoV6ic44InEHhU/Ij7xnp4HHDHkYj3yztSZFWvgPHbMAJlD/+y6s03Bi1fqIbnmll1Fj6nr4mi1j0CdVvyjP7QOEF2WuaK6dp0GW5Iton/shNUElJDuIe4g2RQe12vmLHYKQQ/VaOF+5QoCmxbq5SR80R/YSpXrZ/hljwQfVOzlazWMxBoReTe48QoB3BRqfOX8EMMDztVsYLzkD0XflmjiaHAfxVrRrmY6Jw5FHBOz7Ocvjc+W25dtIKwyzodNlKjlO/LIxAkHrWD+IkiEHMix/WZhN40QmhTpJXxxitWc0mnju3DYglwTa+T7cxiEhc3kOPrqskrFnUWpYy8mnpTQk613+nMLV5nXa6A+8V6dBw/3I2E/IIwE2UQvJP21TQAbUS7xmAoylR5VLuQ55pbfAQ/obiIot0kE34fpYr5xSlBdVDmluDfOgY8RLDC/LlBMANBRreL9tV2BHdXtdbi2DMAdkGqnLKULBJtFbaSk/NTf216G7GQ/cZwEnNW9pPjzioaYgKgl+eNOxt0TL7lnL7V5PNoAquX4NUxBnAWs4Xz1TcCY1H+m+OcPR1nGsb6grYwL1thV6eE49pyD39FpMHgnyQNcB67i7zfPAx/MdLi19fLOAp9RqXQ69oqGWZC4YjxiGI8dlHtmODbLQkXJsK35+XWJwsyWaWLstcwUXhJpN/1yi0aNEO5keGCLXMWO5eTg+/KeBM2XrqFuNowDmRN/4nsiDcAfhy5mffdFnIeM+Sr2/HMIB9zS/KK490pQWBdqZf8nj4YcUu5h7qlUnwSVwT5v+XPKw1i"
};
