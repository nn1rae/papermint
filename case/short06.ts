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
