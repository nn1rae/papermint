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
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G4T4UcVz2meySKxNnSbOA84YyDXFEoZmrmWAUHyDEpre4jQMKd1fyxbDMPxR+UuPTpMEkH31AjIjn1hNyUWqVh8erk3peNFWpm/zTPw9kcb6U9uE6VjcerNiyiBQ/Uj6puprhzAIXYkubnLSLbgwsD/TApJw4BHdMuYvyuVx0VR4Is4v/2nRcPVu1hvDPNUMlBK+N+t04ESsZ4JmFtXZiamlPq5f8lGpdVW703a7CMhlVV6qd9dk5DnpQo9+X8g1GLU0Mi7G7gGhQNBSyn+fyKgRhSaqR6tM7DFZfzufS7WYeE2cYoJ/j1CFYZl6/hOWfJBsoX/Se6dklDnMzwbzX0MI+C2oSpoLw1i0VZV/hgPHCYht7RruV6tAxVlYy3vOk5c8qHWAWpJf7yjJRfECzi+/HO151X7nJ4Mw+cwEjw4uF/454AHNTsID80zVAIVGtj+3aNwBkRqyRrppXYAMyt7me5pRyBHVMopf41SkFIUupzqjfOgk8RLqM86JcYhJACrSU/cB2BHdX+JX+2TMSegatjr7AJRkpR6eWl6dZeGp5U6uIvJR8XX5RvZTgyCkQaUaam/XeMwc3GPjemrdfXkp6Vvie89EsBjhCuZ7kxH8WZ0eumOicKBlwX9f3ifcxOR4iTLqTsM8zC2VGo5PlzGhAJBy9gOzINhZIM9LjmMqIYUBVV7KZ6t9iVmVEpJi/wisMPlOik+2VNRUEOJy35v/PYg18Xb6Q5dZ2AWlOsZPjgisfeg2ujPTBMjYQON6IjunHNpCWqazS9tc8CXIBvojmiC4Vf1mngfFYtopQObGnmefKIVgyE/CN/fYoEXMd/MDJzCAEf0WwwqjuGyJeBEu1hriaYlk/W77W5cQkQXdDrpj7xj5caEen2pe9X2Nsb0ninvvEPVMyV6TRzdM1FmVOrd6mlXRaPAq4v9O5UUQec0eh0vfCOlJTU6eF70Pf/3EIsYPjnDoBY1zQsdz1ITwSZl28lfX4IBdjQb/Du+Q9QHtRoZ//zBwGOGyR9JjHh2tTOh70gPbcERJiDvu6vcJyWTNS/c2rmWAeRmKd9bS+mW5adgbh0vCIZFMgA6XPt48qTicPgcW3xyJmHzHZhZ7yzTZQLBKLmv2WMgRgU6vG5cEoEX4crIPnyE8zGjim6o/tmBkTZla82PffKEFyXr+RqMo8DGgJu434uVdpV0FGqIe42TgfaEH4gvnJYRF+VbGf8cYpDycXv9aN8UN4cXhYp7H2lGpddle13LyTY1MkUqGQ3ckvSy95+PLD4hoJWikPqMKnknNQfAbjweyRbEtyGO/WoZ4tRTAX26PG+jR6SiAU8JKgjX8VJgnhkbGOZE4qWuTfscRlWjcmg6LViIg/Uiofu8CtnzBUPQ6l0a2LL1gtGaXepZcmSkR+3aeyp9NgVDBS4M2/1WZJIUnjoqqALQZkQb2H9NYzeR1yjcah/tQxHDZHvoG42T9MYAG9iePcfgFjSKCZoogFMzEio7+I9pZyM3lYuoy23CUPdEujkajSNRl5W/Wp/6BafldWT6uO8dcyXj99ttbX3igFfl/ih/DRbTdsQ6uU1rJAeGhlXKuL99JwGX1K9pDizjUXY1DotfHbNQf3okPl07teFxk1APTQ5tE2AGsU67fa+n0CMhrzmb2OZAUyC5TO3IxmLkswFb/Go5I6WjoTqNGzkitSOxOk3a2LeUB+ZoG9mpScdgo6HvSUr4B1GyEa7JGvl2BEPFD9zqTYckJbO5K7pu6LcFV/BujS4ohnUyADpc+0jyVOLACs2aeAdjQXYITJj6uRel40VO/BtdNhWCMN/YKym3MRPQnr2aDeBiBdMvT82a6aNkYjErfIoZNgQ2UP9c/tjmxPQXT5ucH0VyBFCUfr1LXCZkE9b/Sts8hxUzJL8tuzxH1NKxngnsbhHXo0MhayyKOUfF12COTc4ZF5UnYS+tzJ8AFFN06/95fyDUY+c0ur0vXfKh58FrCA7YE9AyJHsJGt9ywDa1SYs6CiMGoPal3ylP/eJlh0VL+I5dpmEWdTsZn0wDsFOrQzDLzB3DIM+rJL0PvbPFZwSrWE7dEjGnpH4dzmx2KY9s/d+Pbk0iwfMxcyfw+YNBR/SKWapkDI4lNCs421zzVkHTnZg8a77zEBZRCOh/3YPwltTT1mH4Z8CSFH64btz0RwFR6g6MGg3D0VPQ/h2rqTPAhvdqKRqoQPT3gZ5s//5gUyWwZO69G112ZEPR76kqGfbAQvFeDEvNB9TyRQ8s/U/xJzNDkWp8illHxddgjl3OmReV1bDuqb7N0wCHtDrv+cvhVeSFRM+LTk2TsTYRYzbB3KOhBrRjx0EJw+FHEaxfqXuSEuW2tW8pDi0D9YYkajwfHTJwFtTfSM6Ik6DHkzn7CR1sU2QigE7MOukiwZMRz326uWbEoyFr2d4McxWEwI68ym7otxVXcG5N2+mjJBPwykz7OAZFxwHe/E8JJtNC587MaOq5F1FyYG/d660mFfLETv3qD1A1hWZ+uRsokbdkBk5ubZ5ohhW3UP5tq6kyhRMhKj0r2ceE94GebP/+YFMlsGTuvRtddmRz0e+pKhn2wELx7gtbLvbxg5B++XxuEdZzQ7GZ+lz5pyE3dZstO2gw4RYwK7m+feNQZ7Arn5hrxTRAh+ApOX4NkxUnBfvJ/kzTlIIni3mq3eJgFqGtn10JE2Ix9jQTB2CcxyC3NCv4ju0TVOKEm8hP/BdQ1sM8H8ltSGew1qEqaF65IsHnQMo47+0mIKe0ekmOyVMRUbNsT/7eTcYpqSqrua5NE4k4y84ZvvxmgSdVm5m7uAJzoIcsSLn+nBPTtyEuXQ/NkyQTEV/cqg2DcaRFi617jhFHdAY+m5y7OaflR0D+bV5YF+Qy0dotK8kyddKAv5wP7mBz0EFB/5zrrWZkQyQejBs4BjBS8S74z9h29QK1Hyztu3UyMmVxfgnerGPB58WaKY489jRSR2oJu0yikAcUf64pa8WxdKb0q90vLVLBk4Qr7M8sg4CCJJrdTG2T8cbBrX/ZT3MCVbaV23hrDOJxFzReyA49AzFihKvIi83jADbj7W4tmG13cZOkG5he3RPT91DvvD9sg2DWxCpJn+jzIfBCDf+am6imBUMEa5kdvcJVM2euOPtpNlDCQc8Zn8zHg6USCH1cfqkmlfZlmx0LSUIVwwDK7WsIUuHWMelNmg305jHDaqq4/r1zxUKh2GkPORBwR3VqjC59B0GXRM9Zb/ulZgH0tEvsLxwXYTfl60k/WMDA52VKPGvuclGSlUrJ7WmVFwaypZrYz6liUMdxidlPrIL52Gu7ve5MwvGmJNqPLd8ko5RjlBq5TE1T4Bd1jz1qPmMBBnWrDYrd4sFmNPxfbQoywvW2FXp4Tj2nIPd0Lsj+TJIxAoSruB+IkiCnV21vyEwYo/DX1B9oT313gBfl6qzb/VLUh3QO2f5sAuHlY93+Ok6dMnG3kWpJf31XYefgGynv+CJhE6D/DL9ME5cwMk0oCp6MR6SE1L/ZHr0BcZb0Krj+3GfE4vbJvXrphEdhEkq6TZuJoCBH9Lt5vinWwDZFynl/vbdAxoCbmH+6VHMANMWL6HuMIzH29evdbixCATegaJjejdI56JrLHahrJDZHNlSabUssU/X2ZQs9HvzjQNdUfonfXDMgZhAq7zn7wXEwJ0Aqub8d46Fjhfv8Chzi1GcUCrgK3TPAEiUMPghPcrJB4iV7TW5Nc3FTgTsbytnTYQZ1Gyz6byLkBpPtznhIaQeQ93QLPQ69o5GDFDr4S/1icabVuj3P7UMVoUNtn546rwJw57WPLTsMo5BHhEst28+RMlNl3s2LjQaideIN6KyMaOA1ByAO7f/oZgTi0Du9azhTxEPx7l1+aKBz4SZ/fo16DcYkc9XeLMtJ1uBTEL65G4j3ZBPk3l1relAyRVCAi/0qyfJUAqEPTU9Zx1TGwW9cqylilMOxivysT+QCc1KBfgnKKEfRIiC/uZro1jGzYQ5ZOknnEZJRP4utG0B1ZHdhLu3/6Sc1B8BuPB7JFpS3IY79ahni1FMBfbo8j6LGhXIFzixL3SYkA7QfzQo5NkBjgM+YCskXgSKmSRvNXAmmhPfQLl0rOQPEYiAaTRq4RuSnoE/tHshXdYWnHUp7en3nJOMBrym6KLexQ8FuPTpMZ4TTlI7NG3/wc6KAuVgNqqjz5CJxLz0PyGYEFjEe3Eroo6RDwRq8WxmBoxFGf155myjHArPGTwnKaFYRIxDuTOqtpkWTFa5da4+hF0RxAHqNKtkHpSewLs2+KcdkNCe+6zxZYpTDsYr8rE/kAnNShm7qOw0mBMP13mwq6NYxs2EeWbpJl+RTdG6qXetQdRSDcAvMKlnTpCLhT9zuWRbEtnGOnWoZ4tRTEX06PI9RkXV1lj8JKgjn8eJgDuzaPbdlMlXOTfvoV3BipnnvLHl4h3QHwC5939gmxUTACaw/uWcEVzBP/R+YVzWCt/67XguolvFSIF/ZewlHQVPBPskraRZQ4kHP7Ft8ZqJF49h9LH84B0UHIA7d/1hmdBcRHuxK6KOkQ/EaTFupdeMVx1oPrJr9ViTj1P4sm0nW4FMQ3rj7iGeR0sG/e/x/poS1VAGu/P64JnUjMQvMalgTJRKwTuyvqEeVF6BffY2vFUJzAnSPLPsOt8JDBc5sOhzHFNK1L4z7bwcDI3Ruqk3r0HV0dzAPTQ8oBtX3UG4sHxkW5ELgq6xL+RJEU0F96x3PUgekkvVeLAvc9iSTQd7oWxjWsPOAb5hb6FdwYqZJ79x5yHK1IpEPrS+4JqW3wc+czvlnBKQ2nhp9KXJkpFftWnsqjmbiMwUuDMv91mRS4N45u2kWUbJBj+xbfGaiVeNYfTyMaOA1ByAO3f9YZjQXER7sTfhAVWaQz72O+KBT4Ydejon7KKfxsgDP+IpoBuTSNb9tCl02RbMUH3zriyAyJaSRrtz+iCZ1IzELzGo4EsUScLqsqylilMOxivys7+QCc1KBfgnKKEfRIiAPuBvJNjIlsOk6W2yWxYOETqp9H8FQBaKg+6wqSSc1B8BuDB45FsRC4KusS8kStFNhjrv6v1IHpJL1XiwL3PYkk0bOC6o9t2UCVT5N6x2WVTOHqR9MeWhzZSIB+mwK6QdFR1HPPM8pZ6RW4E/97U6G4hLXHUp7CnyHJJMBrym6KMewI8FePTpMZ4Sjle7Ny3jnhyQ2Sal9qsgAVeTRK7wqqbPFw3DK/Ws4oDWFYercWwl1sjQ3q0+sqglHASIA3/laaJYRExDuTOqtpkXzFE5dq3pgMiVXl397nDkDJALB+9xqeOHE1EBKbYrZkoTD0X7tiS4wM6YToO4NSw0mBMP13mxq78bSQkRvjMucBsXzhS6qfRjRs/SH8S6t/7gGxfaAbgzq2DO1YwBbPEtZE5RTMYmrGU53ZnFjIA/4agjXAlSx2XuqPbdlMlWOTcvoV3BipnnvLHloh3QHwC5939gmtUPQ6l0a6LIFgqFpDQ0pcmSkV+1aeyqOZuIzBS4My/3WZFLg3jm7aRZRskGP7Ft8ZqJV41h9PIxv90KU0Su8KsmyJcMAPzxOaYall+DP3XrphSI0R6t/rOoJRwEiAL/4umhm48LWTkhriNeQgsH/e/to0RdEcXB77SrJB6UnsC69v0nHRDMwSm2K2ZKEw+F5+nq/8Se2FrX+DCsPk+GjJzs4flz2EcaVekmrTFPR9wArbzlaQXAQt4Svid8JArGn1FtMzj2H8Oa0WtkeHaZ1VNVJbVgr4gKwIuGKCZ559iTjZCpYbvzGYLZh6yn/PEdQM6JdbzmMrOexJ0U7WVv9A9EH5epMHrzidIeF2/j/2VMR8FINn46qrSMVh9QLWNvJgZAyxRtIum1iAbNE+ziOGCOHMAOdOByujNNRdiWLac/5az7J1qupDrxrz0kBytnOaaV3UEMra9mvDcIVowUKDYdDHQDG5NqIvm2XVM/qlIwvizQHkTQQo5YgT1OR97ErWZ48IoD3gK4qX3xz5cWECnlJi2XHvmiqbs2u/rfF12XbSD5cQnMWdQup/gxCoMNxj404W1RR1KUEeum/iQKBNrFraD7sV/B3YIqpzonCMaYBSWx5iyPWoMZ0q31uHKOxt9Ea2P5Z8lA3pbspjwhXUDdDKT5J/B03sDa1mzlL/QPRB+XqTB684nET5Aoonq3SceVjLe7vDi0iwfPBaSiuaYIhlpAaKQ89A7GzRavZq11jV6F3DDjIvvgjcccxCyk/aWOQ1lAbaS8YguFX5Pvprw3kU/UDaqrtvjzHIadV6hjLbFJBNkWuaS7dEkAXkJsYv++BNFPARtn7LKkiURZkH4gvnNNUF+BqSB7NltFGhbppafvVc3dG9JsZf81zxfdlmikKzHLg0mW6eLtMM5DHFR+u+cpUVEHWlLrIbz3n8CfUS8hfLSNglsCLyR69M7ECJTwrOSpS0kHHEYu5iw3jwXYlmpk6HZLxBlHqCCvME0DH461rCe0IR7K2xB9p/o3HgFZU2nh7/IJw16FKOTqcUnCBs6w+Tt5dViHmBZvd/r1yNdLEO0i6bWIBttDbGc5tZ6dBZw1Yuf9cZ4BnkQtJf9xnEYaUT/guPcP1RuU6eT695TfQQ+pabVouw6EzBPs4jzwz9BZVDmjOfKdB59UPWV8r9QeFdpRbKQ+ZI3HnsSkpf2w2EAbUPuyO3bbQhhUOKZmaZCZGEqSKqX59o0X3NLvd+s6SQTdke6jbTMLgw1TLXknrFbSkpTS7yW895/HXZToszg0zpGYwiuhuLeJRBvFpbxlbQlPwhnGKuZ5Z8xGXhfo5Wh3C4Ha1X0nfnGJQ5/dsr/goTONEJ2XaLQ9Nw3ATFNo47q0mxIX0em3OzDJwgPc8Pi9PrXKx1gFr+R95gmHW1Ir9/31y0NYESzh6+CLX4ccNKImf6CPB1zQ/+G8NNxG25TtNmi/DYRYxyukPaaQnsVd6qrlufLch9+H6WK/8UlD2YR5M6q3zgec3qhg/SyQDJNXwiyj+jTNQQ9CPqe+MspQzMEsoHw/SkPKw+Z2JLjAzphOg3g1LDSYEw/XebJrvxtXXFKsdyujwgBdFb6+pq+UkQZc02vgbbfMRc4WbfM9ck6CyJBsNT51CxVclvE54n3KCMIdhbyuf7cN1h3Eb+V894oBW1M9IX92nUQfzfXsJaEyTMLdFY0cAbBeBhwQaTNv8gtCnFQtNzq1CxaGzLb8qT+0ycVMlC/jfXdIlFlVe/d+98VUjZLvYXmxxt6EiLal8ih+SNQf1T9yLrwEF0jDf2S69wyES8G68Suiw8mUCO2o57xmDMCMEu6nbbGJQdoH6+MqNE6CDxNtJu4+hFiEkhLr4f88ToRdl+Il+PYCAVsBPizvNdgTDoXn9bUoVV7ZX5epqj72BkbYRrsqq7FcUwrR/jMtvBwS3BaqvqSvlYQA3RM+si09DoEcVW0zLGWfw9xCKqc6JwtHGxVxfKFpWQrDyJQvZr1n2VWNmWkhKHILwRhHqSM79oiDWgyk+eW14o4CnlcsZX7kjcYMWGuj/vHO0hzW7+S4NslVlYy3vOk5NQgF3ZP8Iv91DJReEmk3+LLJhFnTKmbu4ITYlMxxI+P/4JpXicJ6tLs3zwJcgGoj/bAfgBlWema7t4WfB4y5KuV5pglF2MfoJ3wxD8EZR+jlO3MLU1oQLiHtvZEeB5HQvuL65IhGH5G+IX5wzQNewaqie7EKBInFY2U1odFcnduWrvY5t41X3VKs5TiyiQadke63uDULAxxArP406RfAUp1R6/S+d46XjhXv4ihyCtGcEe/hujYaRR2Gtezhr4nKwksGq+rvJ0lF2RapY/m/CkMfEy7ge+LbzlhdNr01Z6IDCEpEPrS69ssGnQO+8Pe1SkBcFPtmuDHMQ5Uf5Ll4ebaNh12ZrmR29wlUzZ645u2k2UYJB7+xbfGaiVeNYfVyLeAPEIiHazCrpR9TmUR7cvvmGpZfQz4166YUiNCeqn6zK/IYkcyYv7a88k8DWBRp5bh0TpPJguQlP+kSjAUTEu1hf2SPx4/RrCTscAuBj9Oo5u+1W0FbEbinIS8XTdIZUmnjObXcB13S7+V6YEoCyoCqd7yyCtJeEu044e1REQIfkS3gPOefyZwU/GY6M0zRnFJt5CtjXBCMhrU9pO2MTkeIlWzmOmfMRd7QbmV5M01QmtRoYPoiSELdzOT9oXLx3tTOHi3nurTKg8xHfjWr4piCXBQ7ZvmlSAbFTiQ4+zvySdYZV61kbLMPhRlU+Gc6s0rFTREr8n5zSliXXLKyJG5yzxQLBKIsaqUfU51SKuK54pkVkxS6ZTsyUF2Anezo4/q0TxWZFe32P7eORMjE+SQ7dI1GXlNhYv0n1djVR5x+Yaog3sWLwD6q72OJBlvSqOG/8AkE2cX+Niiu1U3dm9LrpH3xXAcc1Wz0eXPYRpvRaCKtMA1B2BWv+XTsUNEBHJFsIa20TEWOEW0muTPfwtrRquA6M9pHGwawvuV9yklCWxRvJG+nxsMNkWtiuTMZhZgTLGIvNkwDWo61rCDy4o/DThGvpHrnHoLTADjl/rUJgF9QO/G8pcwHxU83frh5N8nHDAM8p7iyCQeekSeiO/WICF3QrKN/NYzeR0jlcjI+tA/B3dSs5fZ2iUJc0++kuveO1Y3HruQ6N9VZ1J75qma8d0UGWJtt5v53CEEb1ujhqqEdjl0TPWV9aRYMB5XCryN99Z4UFxauZj2yTJBflSnyP/TPxlsUeKcn6FDYygqWqycst41E2IYtZ7hxDJfZ1bon/rUfAF6V6i404dfBR47S6vS+9ksAXFYtszo0n8ObUa7h/nFaRRgVcPn0KAsJVtlUaST4587DDgRgoDs2jVOKE2xnf3bNBZ/dsD5kMqHMgxrEree+5I5VmNFponrhjYHPkeshanbLVoBPMX74KrdKwAyQrie5pR2EGJF4Z7qzmgKfF+5jLXBO3hTMtLEg/WCKB53U7rS+tM3A3NE/4fs0TwbaUXphuvdWGBedejomOPLNzd3XruW5cUeBGJQq4/t0DAIeAvvwM6+WmNXU0uowvbdIlB+XPiZ58kzEnZBqpywlBkUbBWhkpehRDd3a0Kx2ObeMQsyVrmT48U4X2NOu5u0xjIGYlH64pu1FxQLaFGvneTULF44V7+IocB/AXdBupGt0SgHaV/SsxJX2CQUdhi0meKfMQ1lRaOM5M01gIij9Jn5xTkROiLb9dfMzzcSfUCl0PfdL1ZlQ+GR/tUxSH9H7bfswysUWHPxt+b/wicKMkG4kLLZJRppReGI7s1oGntIr8nhyj82BD/Fj8r6zDxScV+r0uzeMBghQreH8Nx+GWxF6ZvtzhZkETmw6o/tmDMFex+zn/fYIk8jE+SH8M4xDmhMsaH1uFd5A01FtZG6iA1SWkS9hOjOLgVmBrWA8ZQuHWcVsZORvRB+aipSsdj81z0adhi/n6zWMxZyS6aZuI0rAGFK+uKbtRcTBWlJ+Ib+1SZSfFn/zq2DGgdhQP6E6M46GmwaxfqXuTdqEmwYp5j02iBYYlmpiPOfKRVmHrqM8cx7QDZ0/f+Vy84iQnZXodD41ywFMU3hkf7VMR9xRqnc/Ns2ExpzxP/hqtgtDWBFtd/62SVRbUazmuPGaBd6Daub/NYzeBR+lbnGuc83FnNcjZPs3z4CYE26xLiKHwR9TqaD55pBegQ/5KmU7Nw7AnlQvIu4kRgJZB+liunMIE1vSKyRuqJbcQMEYb6U8dx2FHBXq9b02iQTZlKqgfDTbR1nUeKOnrJEN2tkV7vY+tNwF3NL9oXkxGEPZ1G7ifvfOBo7Ao3+mrxSRAJ+Aq+T5ZAwHDhX8Y7uwCtGa0b+uuLOPhR7Fpbnh7hkJQ9qXaDW4No9CHpU7IDvzDEHeluwzf3adSl/INr+18XEP0JrW7Ge+tZ4H38MoJK/7Sced1rh3ObbIR9WMsS38OLeYgtzW7Xf5tE7FCIBlZfj22gafUn8nf3HemEcItzEnf7ONFJ3XrvS+cU6CWUBuY/w2ypaLWihkKLZWWYCJKHqlefdNgUwS7qd/8NsD2BSo5GknjVNb0ylg+i3R3VXV0O8jLXbOFB5XarW9M0iCT9JpMjq3CgRKVSsntayEGRlcxutjvfEcAh6V/aS48wkDCZMrYbggXwIeU769Ja2WBYPO0us0uXZOBxrGPPAo802CGdb/M72njsQaF/V59LtHzFZclG8v/TMcEJNE6jRtZIiATwcicG+3j0bOGyRw5jJzzkNfEv2lPrRMRJ0SOGV98c2SH1Bvojm2CcIBXPH8vbvmywXZhakkLLLMxQsVamW9YxoPzRLtZv4gi5+EiSXjIP/xytSdxCrmvHYNkxuT/+W99ouG35Z6Zbj1BZgGTCq6pqi2z0YdFamkfnfbABvW+aK4doxTWhBsML0s0tkV0tEvsy6z3oLPUKxmNjIMkMlfeCMroBgDzkE4NbUtwAjKXkL9tq+lDRPJhWlwbmDHFMkVaCHtpd+PX1LqbaaoxcFSndHq4H53n8bdhahjfLSNghlCLib/5wCEHRT2L3QlmQ5F2tI8pXx0XIacxGhhO/bIwYoSb2Z9Ik0Qnk53fSe0MM0DDQSt577kiweeF/hlv7VYgZxQO2dqcYuEwZ9kuqo8ZkyEXx/tIywgg1TaBHw0uSSfFw4D7jZpI88JkJy6sjI7MohUCwSi5rxxXEFcgGojuPcfgBlWemW7c9EYBV3s6uIosw9GnQfsJ3w3j4EIVaywurRIQp0XfWD9K9HeB5KTfXC0dR2BHdX+JD43jIVP0esm+nRP1x+VLHag71EZXFvF+KM+tMiGjJRpdHizmENY0O7kfqNKAY1Vrv9lvBDDA87TL2K4pAwHH0WvoKh1S0TcVzw1vCQMldyU9jalKRmcCAgSOLHvc5iSTtBpY+jk2QSOA/5n6yYeBJzOIGyqoiILAphEOzSxt0tVnBfqoT7hjIEf12jkPCZYhsYN5Dj7O/CYhN3RqTf+8x2BHwP4avux2gQcVWoyeXQNXsaI9LEnfTXNBY2U7Cf/ZY3Hm5M/5LqzX4HbFGs1fLfWWMcMurohq7DcAZ5UZuc5ZN2OiNP9tOlzGRcMVm8jLiLHzIATFP52LrmPhVmEqyZ/chhGHBT4ofw2DRcfl2nlNaqX2IkYlqm2ObeNV9iSrme6oEoESZbp4vmjTQIe0b0tqe4UkQJdFeqgfOQNxN8FrOJ5M9/Em1EutT51CgBIlTZ8Z+zPWoebku31vvRNw82RaSEoc8nEXtJu5/4h3cfNi2R4J7K4z8ROgiN0vuCa1t0HPfDs4QmWC0ZqMyxlx9WVCTY7qawmREXf1OykPbBdgZkTuGW9YImEWANl4zjyzQ2GzHExIj+xzZSf17/hvDTcRxgU6ufosQ3B3kS6bSi2Vl9FD6wo5TsmDEXfh+hkOPFbBVpWuaM7cYgTXNHsML1o0c8V0VEv8LxxnYTfly2meWMLAB0Q+Kc9t0+XGZbp9qQvEJwYX4btpD3ljMXe1Syg+nPo/+fUeiQ9cA5GjsAp8uOrRtGCXdDrYHzw31IQ03zj+3AKhVnYbrWt54iWDILlL/Ssjw6F2NWs4L50DxaLBOIhPfWJQcoDuPN9dp1FnIzk/SeysUoA21A+NDWxngBcF/hk/rANxt7UO2Z/9AwA1Yn2frhppsjFnYWuYuy1jMUaFLhi+7HaAl9S7XJ4c16ZBwxxcrI5o4jUHVcvofr0xgIIxv9ja+YbFYhHq+c7N5ffRceoOjBoP5jVDwdt4Dm3S0PYEuvjeacbk9IQaeH//ZDdRhURr7C69o3AnpW+Jn/yWEPfkunyP/aKVxmW6fahrJDZHNlSabWsv82X2FXu5T4ySgRYQK/m/rZfB5nTbTx3/BDDA87TreVtscwB3RS8Z/g2H8tZ163mqGcKBtmGv32hr4qagxtTb6SsN03WHlf7ICh3SkDfBD2kLDSdwF2N8bjku3OeVg6WfvArJB0VHdFr4X2yCUhehb33s+EYFZUNsjn6OvVIwx7Wb7dqJobHmVToN/nzCxeXky7hrXGNTYUP9iAyuzNKhk4EIiXuMU5A3RNu8bqySgRLV6skOyaQnwcM+S+k+PMcgJ4WqvY88klEnUR5J+kxXYOcEigkf+fVzJNBkH20qyQelJ6Sqia8MIgFXZJrMqklgYZf1ys2oK7X2JjYk/ijPrXJF97TPaG7dJhHnZSupHk3zUIYUf64pzwQwEGdwKtgbbRPR1tQvGC7s86Rm1O/oDl2SRbInPCs5GkLzlbZFeg1v7QchZ3XKmSod4oBihQu834yCEHNHTOvIyGyTcDbUGzufuQYlR6AfHUvYpgDWZEoZ3n1DYTGT2Srabe0yMMMle8jffZMggsSaCP9scmDToNmZ/w0CM2EDjWio3+gjEcNkS3l7jaPgshSb6Vosl+DWhP6ZfnyV93FXetvtWgxX4NMly+mePCKShlHfzA45NkWz4F94TzuFd5GUNjv8CikBBBPR76k+ncLQBxR7aB8dpvRithqpOF81N4cm9Jsdjm3jVffF2uhazJJBN2R7rStMwyDTVWsvPTvFYXHjtNtpe4kBYGOEW5g/TNO0ZgTf6d45w9HWca1fyeozYrGHYYs5j0nzwXYhGlj6HeZhF8R7iIvM4gC34znbKK+YZ5A35Gs4Ly0yweMxa6w/nPLAx3Wqq17Zd4WDBikrum68syCn1Atd2ow3QCeUOrmuXWakQ2Zrmf/MxgNgQ43oeCu802FykS89D62TUVIxuExM3GO1RiWumB6t8WWBUhraSIotAzBTBTt57ikTgJZB+pluDbJk1XTKOL9KUdMD4ERr6D6twzFD9GsJ/ijDYJekjinPbRbQx7XKGf1rxWN2UqSa2N/NJwCHdWotH4zmG9pRv4zrTCMkl0Aon3h6VFAAtiDviT+NR/BnBT8ZruzTwHbEf+g+LJJREiVNnn0KQwJQssGv7U2NpyC2JYoI2h1ycGKEq8iLzZNBFpIdzik4iKOQd7U6OD+pIsHnRV4YDzymIAf1DtiOHQYgkXPtW36+TebFhGXrXf4N03HSxqpInvzGgJdV78n/DQIzYAP8WWk7WCEBc2UayZ/dJxG2lIvI6i4zsCZFLpvKLSV3dQNaGvlaLcNxd8VryftsYlFWkT5oPm2nQkPEq6l/ayE34YUAqvh/Tedhh2X/bUzNFtQ3xJrIz3wCQTZ0aQm5+gVXMmMEDgi+fUOhpxTPTLruokCW9M8t7djTQIY0f6+5akFxACfk/4k/rcfV46VL6I+INlPSB8tpH/2WkUcF+W55ilIS9VImy6k+mfMwpzEa+A7dMjBih1sZv1x3lCVzna4paEyzUGOHi3l/CeeBd/SOGE/sUqSHFS7Yjh0C9aHjLDt/Di3isKMlmnkbLLPxZiDKiRqIICH3NC/IXwxC42Gj6Xq4nvzToXZBz/k/bScQRoUv+R49t+F2FTupDmmkJ7FXe3q5bnmDMQZFqglvneIk8jE+S24NstTXhAscL7pVgwAExPr4r9wHYEd1eh1vLDNA17BrGc99ghXGhbsY2ToRBjbG8btp3+0yAXfVaz0e3SYTRjVKGQuo0VSWZDs/LTvlhKSlZNsYD3kDkbYFO1zPXJOkZ0R7KX7NImWyBny7/StCskH2tMu5n+zB8RZUKphaOFPUB7S7aH+cohQCB0+PWBzcRhQmxas9Dw3D1WZkSuwfPDJBw8GO+e5tE7WEwIkt6k4tomWH9P8Jz91jIYeEiukfWOaB96Sfyi8NQzeFM90pDK78o9HzgQnYfslj4CZAGwgKLcNhEtd6yD69RFMxg2t+qc7dY3WjBWvNj3kTgEbE+jkKSeNQN4Cb2HuqJcfxwEXrOHuMI3A2xFt4T1jDYIa07igPfZYVxrUKGbg6BVN3BiXrvY89o8X2FQt4PpxWEWcgzov7TfMxx7Rvr1nKNDRKi4G+jCttYwADhbvp/1gTAAInu/gPjOLRR7FJS/0oAhahNjXPKY/8tyGWVaqYWhyC4NKEq8iLziMBRzOMCwgMHYPkw4e/aR8pI2GWUMspTtw2IcdlW53MCVNRUDP9S37OvNJ1hwU7yW984zFSxVqZqmwyYNY0iux7f/JzpRItKOj/jWekhtEqyH+tw0D3UD5cTJzSgdYwbpmPuaWHYAP6G92+vLchJ/Vryfttg4Qy0dpI3sx3ZXRwucwv6/VzAZS177kfHVOF4/f6HW/8kxCXpR4oTx2yYPKVSkjpOhEGNsbxuhl//GJQt3SqXR4s42USZqrd793nwGe0f65paiRAsENwK5nPKQFlJwV6eJocI3A2FDu5CjnAEQIlvY4IeyNjlbbVbyovjKIAtyULWSr51qQENbooTyiSIQdSLWsIPLijYHOFSkn/KSMB9iDKOO/tJsSFZR7Y/ozDFaAjvR46Ti3mIWfUHwj+fMJVFtTa3f8sotF2YNsoj4xyk2HD6XkIL+gjsdeEStk/vCfUxuT/+S6s1+EmROuoGiyld0FXnknpPnmCQZfFyzlvmRJAByH6SH7dB0AnpP9ZHzuFB1V2VfvJfrxnhSQk/01OPJNwh6UeDS5ZYjE11QsJeF8QpsJnlOoJL31SRdKBqdlPrIL0UmVr+RtMwyGmJHqOXR/BUGBX9b+sjNkgYdbRaijejFfx9nW/6A4pwCEHRT2L/QoC0+EyJbvZj01iYReV+/z6H2ZgppSLHN8MY6CX8yk/aY1oovCn0StZ/x1jECeEOvkr/PLEhqXKjc5tMkExU2nLft5Js2EHcWo5f33HYQYkXhlujRIRpxDaiB8IItfx002o2G94x4Jn5VsdLRljAfakS7xsnNKB1jHKCTotJTMxg2oOqP6t0/WDB3t9jhwyMVZB+kg+vVdARyCbON76QTfR5KX6+H6552EXFW+Jf2zSgPP0+syO3dNVApVKye1qdYciR+TK3Y89gjCHdKpdHoyCVfaE283vXKLgxwDPi60YNYRCM7RrfS+N8rUnNYvpuh1jcHdgi2ka3LKAYiW8X4lbNkPhQiXL3asN48HDZ47JLp3ioOKFC7mbzaNBs6Itvxg4TCPkJ8W7LQ9sZ2VlgMqYDpw2IbcVmoiOHcLB1WNtzk4ardLQoyT7+KvJgfBSxIst/nwCcLYA2ogfCCLX8VOZvEi/XGeBtiEKib9NpxAm5V/5X2xy5aL2G02aDIU2IFMre+iKCCKVRxT6KK+ccpQzsdkYeo3TwMck6whrqiW3VXU0O9i7jCNwNsRbeE9YwgB2tDsMjq3Chcy5b7ysb/EHZqbhusl+WWPQYyTLOd6dEpEGhH6I79wzsaNUO4+YakFwsEeEf4k7bdNhxtQrTCoeB/EmpBsJOt3ygZbl/Ss5SyMiMYZxjjxLDIMxZiQuyV7p8lDWVb9ITyhXUDdDKT+YSE3jQOfBK4n7GSFQ8xQqSR98M1SHZRoYz6lS0UVgDR4/H43yMBYRrwnvzcdhlpAbKe/9FoCnxMqMn81np/AHDDjI+7xjEceUO+h+qWMAtgSLHIouF+FWAcrprr1FEzBDjkhJTwzzMPMFC82NveIgVgRubTvZ4aAmpMuID/pB8wGEoKusL63TcEMRKR1uLELhRzQuKM+9U/EHAVrpOdthBjaypItZHm1ThfZlCz0fvAMxFvTK+NtMI6DzsCl/eK8H5bSDcAu5341DYGcVm/n9PANhVnTPzOr+shEGwa/PKXuGQ9HmxM8oH1nzEQd1+rhOWfMgptHqOE+sB1EnslwOeY1s57A2sSoZXz3nRWZUPhg/qGNgF6TePcx9o1WhsqkOPh5t4yEH1Ytd/i0TgWfwGgnenXPF57Q7+MtcN6exo+wpCPtYIZUmJYtpz/ljINbU26gqLMOwJkX6zVs4gWZBE5sLnb9tdyFX9St9j/32BBYFGiwuHNdBlzRbHC9LkdMDpdCrWH6NozBz9avZrh32EOcQaRierBPxhoTLHW1rJecyRiXuKL888jX2ZQt4WsyDVfb1HoivzIfA18TLXlkqVFRAt8Q7GcuJAWUnlb8YvuyDEBIlyx1MPTOwJjQ5b8nvcJJRVmWavWoYpyNnlHqYzj2jRMKHWxm/XHdQp7JZP8ksreew99Er6Z7JI6GXBY4YP+wWxIXVWj3MCVMQ0fJ9P/pP7TJ1hlV6KR+9YxAixOp5mmwC0Ye1+5ydyCPXlMcpvGifTMPBtiWbCc6/s4H3JEu8S4igkRLVSog+eaVzMeMrPqjOveO1ZgXqGL4d4+BS0fp4zsniAFfV31jfSzE3wSQl77lfHGPh9qRvif5YJhI2pS4obxw20RcBW2n5q2QH9rZF7iiPvYNwwyWbSe+dVhEGhBrd71jTEAe1eu893wdkQec0u2lbbTPh50U7XM5cQpD2FN/sW/nD4UbE7Fs4S4ZCkUb13yn/6Tchl4VeyI8p8yDWRa9IPzh3UvY3bd9YfMzyxCcFe6gOySNxgxf6CV6tQmCWdH4dzo2yZaHjaQ5OXzyGIMelek3/vMdhh/AbWX44IsF3pCr4jg0Hp3FDHeisS763gTexC4nfHYNkx1Tv+o7dopFXQcppui91l9FDa96sq3mBwZZlq/mvPDYEFuUeaDqNw7DGgF9YT1pBN9DgREvpDu1yVeP3G5mLHlYRJoT7aL9pQ5FGwVtZuEvVl5Y3kbrZ70mnAQYBi/gqzVKRZ1AqmQ+9k0DGcCrv6avlBEHnNDrNLfkDcTblPxgu7VfwdxQ7uQsp5lV2xV4vaCujdoQSBvt9b43iQdNlDsj+TIZhVhWL3N7MgmEW05wfTZhPkyDHtX9oT31zZWfFXhlfrKJxh2W6OZqd0jCVYj2fnj799iGXBZpYuy1zgSaQGg3+vLJgtgSPDJ98c5dwYj0sSLu9YwG3hX/5H52j0JZQG7g/TBPREtDfvV9dtYZwN3sKXb4dc/EzBWvNj33yhBaEzmlufSME1yRvvC168TfhJUQr6VuNozHG9B+Jn/jBIAa1OwjP/NPlApVKye1rtVN3drQrHY5t4xCzJRotHl0mELbkfomv3DMxp0V6i2krdWDQQ1ApHS991/FXdfv4uh1TBGTEesg+zFaRpsGvv8nrMlM1szDfK4/8k3FXRUvs2h0ChCaR62gv3de0JJPtL8m4TjexFvW6KT95IsHnQMtoDtyCsGeUftk+/TfVhaccLy7u/YNlooFJ2GstYzAWREtt/lyikQc0i4yeHKPzYEOdGNyuvDKwFhX62WuNowH3UBsons3DZaLW+gm+HfFmcYMqrqlvuYJhN8WqKQ+d8pQWletcL41zoKeU31g/i5RmRXS0S4h7jTdh12XK2C9IBhA3pFo53t0W0dKUGqk5i0EHRlZlennLLSNQl7W7PRvZNhCGdMvI202TNJdk2389O5WUQLdUb4m+WQKx10UvGC7o9/LmcIrZX0z2kBalvCs5mjZCMIIky6k7DbOxZ5Qq2U858nBWlXusO84CFCcyWTxJ/R2CgGeUv60OzdeD8xSKiFv8EnHD5Vo9zo2zENEyGet82q2i9YdVm5kfWYIh4sb66N8cMxXntD/KT6zD53CnCG0crVzS4Xe1K6gLSWPgIhQP+E7ckqVHlUqIGi8VNlGTnkuJ7h1z8bdVG2nfKfbCxgRuarqM0jBGhKvcLuvlYwAEVYtYv21SVQcFS+ybPRbUN8SqOB85Z3XkBB4pOF8195aHMbtpD3ljQWfFelkPnTb19ITaqR8NR8AXRR+uKcvFNEA28CrJrzkDEXbxahjfLSKAlwTPLU7NItVWtOlvSVozdqCWdep4X123IdYFS+mKHLLw9tEvSa9MA2Cjo/wLCAzMsvQnFB9p360zYCMViuwffHMhh7WuPc3d0nCBNz2eSk5NQ2EHtYt9/m13YdY06q3+DNOlA2Af6M48s+cx0z0sbQ4IAZUCxL/YH3wyMPZAPlxNXBOB0tUKaSoniBM0d3paSfooByOH9Jt5X01D5DLR2yh/DKdlc+eqCM/rdKPldgT62L+9d2QS0e+IHjwy8GP1ajm+3DIg5tG+LLwuQQY3ZjXrHY9MQ/EjIJ58u/kGELaQL5za6YZEU1Q7Ty0+IAVkp9ULeftoFpSCsG8ZjugW1XOBjs2q3uDDNXafPX0LIyLwl7GKaf/dp8WFteooXgxmhCRlGghfXHMkw4epH2ksHOOQN7WfTKveYwEzFAroa/1SMRbRS5lOjBYhMCc8f296rJJx5nRbWbst0gFH5Y4Yvvzy1QNHm0iOGCLXcAcNCLhf+CNhdhQ/PS+dg1TEgBrJLt2C4RaRy7kOPeX30Xd7CinvDdfFZZS/KQ98JsACFTqYzvnjgYckq9zrq/RzAAS1iwkbjeNwR6EreYsc1hMmpIponnlCwSbRWrjtanUXxheRuPl/zSMQZhGLmX6o9hK25H6Jr9wzMadFeotpuxREQEflS9gLbYPhY4V/GI4Nh/CWRO/p3jnCABcRra+payamgGLhqQ1KrEcAt5RL6C5J18QFpbpIz123UAdTnYsDUTihYNdla3ib+DeDh+WqSM/cMwSjIWuZnxwWBAVGSct8Dj1S0Lc0Oi0bLwMxBoAa6Z4IIuEWYNqIHwgi1/HSTSlsS79zYCekW4lf3SfUxgT7vG68Z+AGVZ6Ybq31IzBTmgr4mi2XIFeFq3jLiRAAByS+aQ598mTX1d9dOs7AElWQR+s4e4xD8TfkD4nvDfYQN6Q6zI6tshGCcX7tiQtlVzZmtYqdqolAQXdxiymOLOMh5zUOiW9cl8C3BHtLaavhcQAn4Cq5rz1H8Ud0TxjaHWOgNpCKmd+dRpHHZJlvuVtiBqFGRe/tbj0HIRYhG7gPKfKA18HqCF+YkxC3Q5wPGC1oR7NnBTotDo0ytWcF/hh/7UYgltFLmU7JUwHwYy2eWk6NQtEzJVv4r+3HYFbUqk3+vHZl5dWfyA5oI7NhE/2I/K+sA3B2IQqJr5wnEFcgG9lO3DOxojHrTZoPkUKQt1t6WO8Ns3VCodhZHw2GwNaEyywkoJdARyWryG//ZHeBIERb2E8dEzUHxHqJT+zTMFPQrgnPvMOV4zF/LN2vN0fmplSKON4JhwTyoU9qfjzSIeaE3oiv3BMEc1E+u604BFDQRvR6rctoFtXjhmsJ712H8SY0qykfmQaQFqX5b8nLNkJRVnFvKx/9E3WGJe7JXp2mYBYF+kiPCJPxd3NN/119fLNwc0Eu/Q0NEsGXNJs8+/5Ccbd1Co3ODBblofPZDn4eTYKxQoFjJ/Dvw/FSxWpN/ywyMbNFm0jLXSO2QHOdKXyvTEPk30sELQtJQ3CWRFvYfhw3xOL3W91fXbRTMfOeS+k+eYOxhjVradtt4qQWxG5o3/0HQOaVm3jfukVzATS0WpzLj2MwZ2Ub3WoJ5hFn5V4ofrxj5QKVSsntakVTdsa1/in/vANREyUaLR7dYgBigCnJbxjSwMe0Gz+tO5REQHcky90vfDfwV9Wr3Coeh/DmNM/pno3ScBIk7Zs5GkL2oIbVW3lP/bK1Y0TLHNo94lFmFRup6+ky5AeTrc45KGkHkxb1uik/eSLB50DLaA7cgrBnlH7ZPv02BWVD7f5eGogWA+e1i03/bdIBhvROHOtIIqG3JCroy17DVkBDHOxpe3gCoXZly2l+uUaxcjQrOJ8c18Ti916Z3j3hZgGS/krpr7y3IZdh+lkPfdKRIvH5KK7dB0DDxEupbys0EwBUVEvML113YfcRKsnvSMIw5+UuzIytwoXGRUrNqfvRBjbG8boZD7xnAMelem0ePRMRB1S7ybtMU9DTVVs+WbtVNEAn5Q+L3l0z4AOFfxhODRLx8iSreG+dQtFHsWlvKes2QiGmYYuZj/yDxYYlmtlaHXI0J/X6fN78AtTDoe1rCfxc57AHdHsZjrkjcDYwyujfuGNgl8WKiIqdMtCFaRE6OqqvI2WHpXtN/60SVRYUSviqbNJl5gRbnJ89A1eAd8l4WE/4I6F35ZsZa4wjkJIUy6iPeINwAtVKiRoogaIEFh5KmT69Q2BHVRMHgPwmwRYE2yi+3Nek1UTPWK+7ITZB9LX7yK7JIiGH5G+IL5yThBaEOwjb7bPxhsR7HU1poQdmkqTLCR5t8+GDJMudH4ySRfdkO6m/rZL0l0TL62h78XEAJ+ApGc8N8tH3lCuIPvgRwJb0W3h/7VJhtnSJb1grgpahoiW7OU+dFyD39FpMHu0SNCe1O1gfCJIgt0Mtzn2YaGeQ93QLPSpZARVmJYro77hisGPkClmanHLRsSc9HjpOLaLh4yRrGM5pgzHWlXpJGm1SEKfA2xkLXWP3oWIN+LhP6MeCZ+Vf+R8N8hTHJJsJai2CsALVW9hqLJXmYEI6G4iKLNIlowXryctvhsEWhRoYfskHQpeV+8gf/2AiJXU0uowvfcdgR3V/iV/tkvFXpU7sjt3CILYFul2oK7VTd0eFKhnbLZNl96WbKV48IqUSZqrd78zDhJZUOz8tMSlFBKfU2q0v/EcVJaU7mF78V/EmpN/pzs2C0aYVGW5JWlIWpJLgvjwLDcOhF6Vb6E713G+3sepIzu3TwHaXqT8ZnAijMHOFq3lL/FNxh1SbOE+4Y1AHEUuZTszGINEyHVuaTDmzEMfVm03+bQMwNpAbaX784tXn1Z/J700XphGiDSgMS79jAXNkC+gP3YJR8hSb6Q54g8EWhS6YHt1lI/UDaqrtvx13IecUzyjP7UbChvWamQ5d8gBHNH9aH1u155BFdDtIz9wHhQS1q9mLHlYRZ6SLbI6tttMmZHtZuP/RBecCpMo4uywDUNaxihlPiNYQtuQ6aVtNQzHDsAp7rRvFYQD2kA4om00zMda1Pz1vqDLBNgQruX+Z5zV0FbxueRvipqNmtUtpPnXdLhZQvslenaZg5tSqCI7okzEHU7k8eeyMcoDndF9Ny90DcSaA77ur3yKg0+faOa5scvGwI63/mkydQvFXtFo5b91jMD7qFYjKbQLQ54VPyI59AzYBY0l4KY9M94JX9csoH02SZMdUm2laLFMQZjVaeSrJp0dhM2sbmeovw3AHlct9ing2wSYEvml+bdPAxwRbCM/bNXMBhKCq+K/ZI1GHZC+IX5wzFBfEm3hurRP1xvWrDahbpIN2FyT7CZstIxBmEYoZnlzSRfTwK/n+eNKwhhQbL/nbcXEwJ6Tr2BtlLf5jhXv4ihzjEKewi9leDZaQFtGtr6l78wagxqXbzW8Z8iGWRUopWhyyMObU68gvLMMUJuPtawlcvLL0L6skLQ69o9DzFEoJf6hjIEf1eomKnUYhwZId326KrJJwhgX72e/Nx2HmIBtZfjyzpeZFi+hfzBemQWN96Xnv7QeBN4VP+A/cckBXNEu8bjxn4beEi6nObfFnAYMqeh2+DdNBliWvKP85E4AGpa5pH4zD0Dewmlg+iiSjAVS0Wwi/bVJV49Hvqi+clhDXBFo4S+xCwMbEfiiJe9EGNsbxuwneLEORJzVrLR+c8lGnQCvJbxjTQMdEa2/521F4bqh2q5lvLfPBk4V7+Ioek+FnJR/rbkzj0dZlvP4BJX2WZbY1a21vXTNw5zX+yn5N00F2lMrc3syCcWczPAsJ/F3D5Ce1O4k/reNBN1AuG198NiC3Zdvdz63S0KVj7R+aTjyGIOd0Sp3+HXJAN1AaCR4oIgH2cNrJzhgjs2AD3WiIa7wCoTZUP/kP3aPUxuT/+O69t+F2JJp4HnyBZgH3esr9vm1zcFMFG9jLbEPwQhS6eA5NsgHjxIocL7ul8wGUtd9cLVy3YeekKwk+aMMgBmVeKc9tU5XEAVsZKZplxzJGRUttj61yYaMkuhmPjCKRpiAryW8Y0sAHtFqbactlFISmxKsZH+kDcXOFK4iKHPMBIiRbua+dUmGyJT2LO+uDIvFmBdoNiy4i9UNFyjk+SdfBkqTaGP9sw2FjhskdOW1N46C3YSm5nz1j0B86xYkqWGIQRxR6iYqcIrDh5z0fPy49gnWj4UspD2wXRLVwOVl+OCARByQq6E9NYzeR1w9IuH9ssrAX9fsZfqliYeblW6xuTaMRkta6CZ78lafAd3sKKS8Zg/GWJRu5bxkTgOIVyqjfvbdBl0TPWE87pWMABNXrPC+dYgGXxX+Jn/wDhBfkimyPDbbQx8V66TlfNCcnR4Uq+Z/NJ+X0ZQs5j+gSIedUfokfLLNQpwUPr4nKRSAEpvSrmGtsc6UnBXtcz10z4FaU261MnZPxxhX5aiwvcgJQxsGKae9Z8hGXtU7IT32igLZln0mfTMdQ51McCwm8vFMAd8EqGC8Nw/WjFbqJXxwzEbe1DtiOHQYg0fI9W35u/dLQp3FrHf4dE4FmBE4Y/n0DwHNEG1muGCNnMVJJeQgv6COx1jXquX6ppxDW9F/5HwwSoAaFLpge2aRnICMqq+iKLaNxB/TbfY9981A25bv8Lg3zBNaEb1kPO4VDACVwT5zrr8OQQ/XbaTsd8xE3ZIpcj82yIXYFul2p6yQzdna1Whnf7aNRsy2lZlrNUpDWNH6JP72TQMZ1H684W1WUQdaU2sl7bEMFJsXrCC6oEyAyJOsYatyCwZblPY9NCjLC8WIkumhPHWNRBiHeyA79tmFmBb9I70wCVCaT7c4NfJyzVCel25m/rWeB54X+GG7ccsDG1box4JLDFaBTbG8ur+02Iae0Skl/bZL1FjT+GL7sdoDn1fvZ3wgjl5BiLEgcrsyywaNlH/kPfOcQNnAamP7M05FX8cupTh0lNnA3ewoontzzxWeVH82MLZKUFlVqiN+98hHzxKuo//pRN/AlAKtIS4xj4VP0Gwk/WMLwRnUuKf+9EmXH5ctpLWshB5YX0brpnw0zxffVb2mPjSYQ9qV6/e9cM4SXQCqeKBuVQQSmlXtJe20T0dbULxhvTMPQpnCK2V4dk6WyBny+6Nqjk="
};
