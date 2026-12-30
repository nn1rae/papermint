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
  "encodedSolution": "dd1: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"
};
