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
