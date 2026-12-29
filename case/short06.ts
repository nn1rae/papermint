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
  "encodedSolution": "dd1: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"
};
