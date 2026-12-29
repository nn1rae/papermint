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
