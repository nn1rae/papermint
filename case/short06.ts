import type { CaseDefinition } from '../src/engine/types';

export const SHORT_06: CaseDefinition = {
  "isShort": true,
  "isFunny": true,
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
      "tileAccent": "mint",
      "portraitVariant": 1,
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
            "d04-dc4"
          ],
          "reaction": "Oh dear. My name is Moira. I was a ship’s radio officer, and I do the nights, and Mondays. Jago does the mornings, and the kisses. We have Kevin’s password, because it seemed simpler. He is a very good Kevin himself.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Kevin, on the Desk shown Kevin’s Work"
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
