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
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G4T4UcVz2meySKxNnSbOA84YyDXFEoZmrmWAUHyDEpre4jQMKd1fyxbDMPxR+UuPTpMEkH31AjIjn1hNyUWqVh8erk3peNFWpm/zTPw9kcb6U9uE6VjcerNiyiBQ/Uj6puprhzAIXYkubnLSLbgwsD/TApJw4BHdMuYvyuVx0VR4Is4v/2nRcPVu1hvDPNUMlBK+N+t04ESsZ4JmFtXZiamlPq5f8lGpdVW703a7CMhlVV6qd9dk5DnpQo9+X8g1GLU0Mi7G7gGhQNBSyn+fyKgRhSaqR6tM7DFZfzufS7WYeE2cYoJ/j1CFYZl6/hOWfJBsoX/Se6dklDnMzwbzX0MI+C2oSpoLw1i0VZV/hgPHCYht7RruV6tAxVlYy3vOk5c8qHWAWpJf7yjJRfECzi+/HO151X7nJ4Mw+cwEjw4uF/454AHNTsID80zVAIVGtj+3aNwBkRqyRrppXYAMyt7me5pRyBHVMopf41SkFIUupzqjfOgk8RLqM86JcYhJACrSU/cB2BHdX+JX+2TMSegatjr7AJRkpR6eWl6dZeGp5U6uIvJR8XXdOv5XpzyIaQVCni+TeflNOWfjlnKVFBw9SRvrItNQwETUG4M6tgy8PbGG6h6+GEldmCoe+lud1aFcgXOLHvd1iTDQd7oWxjmsAOAz2wb7NZVM3NIOj1fmGeQdgQrqR8dMsH35C49u98ioNPlelnfvBYh0fJdXkpO/NJwprFrqQ8JgiHixqpInvzGgfekn8mvTbKTYHONaQyvXNOh1ySf+X9MU0TGpPsJHxiCocaBy5lPHJQXwCM7fk2f+UKVRjUKeK9dQFBSMF5Ibn3XldLgv5wOq/XVkTVwjhubrWZkIyX+jEvNxxUD0K4IyuhmAROQbvisbiEjsmbgvw1f+GZlJiCOfToIMlTzQPpc6sgCxZJAD2tJfgBUkHKxr1gqaCfV46UuHerMxvVC9A/Niv2HlHL1eGoN2/ZmZZZgjg2/2PZFV+E+DD5Y90T2UO7MD0iwhOODPL4JvFxDoWcV240qWQExNnRa/B6McxSHFa7Z2p1y0bAnPF+fDj12JKIRaRivXNJQUiAYSW4co8XnlEspzhxyk2HzHDgZi76T0Ef17/gP3GPQVkRfHGzcZ+Mn9VrZT7mll9FXePr43r1nIXYFC+l/HYPwRlH6CN+p41A3NdvYfo9nh1AU1EOWIBwXYbdkGr2LPRbRo9Va2d7NcoNW0X+NiSvFM6NDkZ7tri3z42dkv0y9eDJU81D63Ooo9wS3ES6buW4ANGRjlG6MG71W9BOhrziLGScgMyHfzYr9h5Ri9fhqTS+2YuSzEVt8aonQ9UNFS0ke3eKAN8V7uDvpN3LXR29eKewMsiQvqySpv6xDEY86xcwejHMUhtXaqS7NFiExhz1uXr55s2D30WoJPz2zMCLEC13+nMKxs4Dbqb+s96JkVqhNXK7814QiAK68K2lCxAegOsiffaPRFEWOvPoN5ZcF1n8OjXoMg7GFlbodqs6m4FMQvrkbiPdkE+TeXWt6UDIlUICL/SrJ8lQCsQ9NT1nHVMbBb3yrKWKUw9GLHKwfEcNWA6D++c8YVyUzBc5sWhxSJLJH/k3PHVLAV0TLvimr9ZRlA5drCXttcqG3xT8ZjkzTMVIly2ka3YLAZpGsL80KQtLRUiWaHW29okEXgRrY/lnzINKFWxiOyJJBdzM8ewlsbFLhY4Rr6Vv8U9F2VEpJOxhD9EZRa+k/zHIR8/N5KtpuPVNh1gQLma5YImFH5SrpGrknlcOA+sgPvrPmVRauzGmquTdQAmAfKC8dhzQCNR79ev2W5FIEygm6DnGjEVL7SmmuzZJh9/UfDCtOUkBCF0o5Th0HQCcgmhiv/2R3UbQVqzjfbXdhlsEruX/cAkBT9rrYHs1WNcWl2n2pe9VDdOa1yt2PDZJBcyTaWUrOokCW9MKn4N3nwZdFGp4ZyiU0pIZn/00PLVPQBxU7ei4NMtB3ZBqJGvhmswdF/E6tCcITwSbBill+OfNRd5VeyA9Z8yCm0evoL+h3U2cjPKsIDB2D5CaUe/k/SSORh1DKKA7cMkHXIY7Z3n0WIOHjbJt+X50CccMlS1mf3KM1F4SaSGptYnC3dFuY21wzRvBzjeio21ghoHYhCrmv2WMgN0U6yDot8/By1IppnmmkJ7ESPkpZXnmD8Xfh+6mfKRJRVyH7aD+80jAm5Nps66t110V0Ve+4790yUEP0awhPTJYRF6SbKE+5QpFW0b4q+983dTVFgbsZnrxXALelmi0e2BJxZ0T+iW9cM4BXxMvbaDtUUXBXVDtNLy0SsTOFC+nqHYMBMiRruR6c9pDG1PxLOHpS0+D2dW8ob1zT8RZUKlju+fJAduUaaIvMAhQngk2v6Q14oyDDhBuZ360DcSaAykjezDbEhWUaGM7McxWhch1bfq5ckvGX4Y8Lf73DIUYgGukePRaB9mSPyItdIoeRE80onGu8A9EXdFrJe4zz4ZIUK+iOzHKlRuVKyW6ZpGdh8nqK/b+9cnVnRQ8pb5xWwKb1CxwuncOxhoB/Wj6b0TdQFBWKLC68cmAHNbvYSxwy8EP1auiffabQ18ULGOn7xeLSR9U63Y99ojGjJcuZT/gTUXYwK/kebGY0lBSr/407dSEEpvSr3S+NEyF2sWuIKh1i0PdkGwk6OeNCguGNDynKQhCxdjSr+FsoUJAzRYqMO7nQAjORz4z+jAIQ5/dImyxoibYlc4RqSZ+sF4F2UMtYn6hjUBeF3tleeVLRQTc9T2/aiXYAp3WrGL99wVHW1IrK/n0Dw3cF7+086AOTtDY5W5xrnQPR53RLqWyN8/JWVS/dzZijpEPhGsxbCYaz9SMry6l+PWMwJ5ULzarJMIBHdWpYeojmNNdVr1lvKzE3QeSkWog+3AdhFrErCZ/clhVjEGloD7lDoVb1ziipegQ2BreF/ij/PFcBx6WbiW6cVhEGgChZH6yT0QNU+15J25WQNGO0O2lrbeMBB3UqjM9c4zAiJctpGt2CAbbUnX5oL5ZAMPIlmhnfXbckk6APXUocsvD21N9Jr13T1Cbj7WsJjIznsNdlf2kfHWeAFwX+GT+sA3G3tQ7Zn/0DADVifZ+uGmmzUQe1W43/vLdgZkQLXf9conC3hJ/IH00ipzHX6Xq4S79i0XZVS+i7jCOQkhRq2D58Y1EWhMrIeizk9jFTPko5WizDoTMFG3j7beIgQtH6eM7J49GTxbuoPos1cwFlAKusLu2zURbRz6i8yAYxZwVKmB8NMOE2dBsJWaoBItX3EZq5ywjHIoUQn03a7VKAtqR+rEtuwvAnxMvbaVuUUXHjkO+oDz3D4GfVKBhe/oOxUgEoXW6Yx4WGQKhbHc9SB6SC9d4seyk3AcJgXhkrGJZE4qWuTfscRlVjcmg6HViIg/Uiofu8ConyhGIA6czb3DOhhyVaOd/dwtFFRpktLy78k7WHFesZH13XYYYgG1l+OCJBFzDbSI5oI7Ngo1xMSM6c01UlpfrZfswjBMY0Ssj+bNfh15EOmUotxTZFA6raSO9t0hVnJatJfk1GJBVVejwvzXOAE8WrSL/vYCKUAUCrmH+9MjA3oStZf/1WECcEuynerRPw8pVq2PmKcQY21nXuKe4Nk9XyMYnJDi1CANfwL5x6OdcEl0TL62lL8XBgt4SfiG/tUtFzhBuYnvgSsOZ0Gs1O7QJhZpGt/g0LsrOQ8sGq/a6507HDQL7rbCjWROKkq9mfDMd1g4F92wlsrZLAdqEqGZ69oxGDFYqYS/zi0dbBbh3vvQLhsCNtTH7eTyJgswDIvd9ohnXGoR893bjmobbF2wiPvDLn8cPpXeyM/KPVJkVa+e8dMiTGJAsoOiwTBUaFWunfaaW3oeIrCviKLZJlZ+VrWQ4pEtD2UftYf+2zpNcUC7l+6zQDAeSgqviv2SOx9tXLGY9oJhKGsGton10T5cfV2wn5PzQHJrelen2ObZcBt9GKKZ7dVvXXt/5NziyC4NfEGutMmrFRYPeE21n/PeOxd8FOvO4NEvFG1eu6v61T0dXVnZ/ZS+MCMUbEvw2rLeIB9jUK6N5P4qFm1MuozowCMHOGyR4pLOzzgWOh70k/7BPTB+XpOE/MkvBXtaqZntl3hYIjvVt/PlySlYe0XwmP3XMl8sYqme6MUtDTRMroy1wz1kFjXTxIzy0CsGOhC+nPyWOQltUf+F7cU7By1dvdXj1E8zGDixuNWi7zoXZB+7i7bcJRJyVqiFqNcnTXRGu4fpokowFkZFrpa4xT4fP1WxgPTfYQhrCOKm/9koDyUVsZ+GskJ2cG8bsZH12H0WfEv2kOLFYR4mUKGZ/Nl8HXoCqfeK8FkLSmxNrZ7ykDkbYBalhODVc0ZjRrrU7NAlVXZSxPaV9ycrFSJat9b50XIIelCvhKHdIwRnTLHN/ccsAHUyyrCEzc01ETYQ+tL80ysTUEugiPHVNjp7V6KR5NAsHhM3kq2m3tMrCzJBsYyy1jkFLECv3+nULQxnRLuB4Yx6Qhs1l4eC+tAsUmVRpoG4wjkNdQGxieDHOg0tWaWG55pdfR8gt+qP6t1yBnFMoY/5wygSLR+njOyeNU17XLyG//ZecQVPT7/CejLKHnBG+JD+3mECalW2h/PRPw/rtV/agrZce3cqT6qdst41E2JdpIKsyS4IJlan3uTMLxo1Q6m2uLVBDQQ1ApnS9MUmF2oWpoTugT4VaU261PrUJlVmVdPg0KMsL1t1V6CdsN48HDZWo5Whyy4DfB63hf3bIUJ3N8qwmcveexV5XKLQ6914F2JH4YD4xysGMBbh3uzNMh8VJ9Xzx+XVJhFmX7+R4ZpsKi5kt5r02yoRcFT8nv3NenUSPpeXg/zMeBt4ELaBuNgwAWRF/4/siCkGZEigm+WWFmQZI6zqj+rdcgF/TbnY4tkpGCFbqcyqknYofUq9wuqzQWMYSgqoi//cJVB2XPiD/8gkEz9Sqo33xm0TflvilJe+VTkmJhmMl/DZNAYyVrOGrMYkC3UCqd7kzC8aYk2o8tOlWRADdwKsmvOQPB1tRKKJock+FSJJuYbo2S1Va1SW5IK+MCMVZRbwq7ydPxdyVKCz4MsvDWZfuIi+k3cjaibB/4HBiiwLbFr2k/DcPB9lRa6P7IhiPHZR7Z/h1DAOViDR7veqzyoZZhabmuTROFFoTqSMpsc+G2ZUqIH8zD02Ej7TxJ7zwyxSeV6zi7jeNExpQKzG9sA7VH1duob11UR3A3nknZPr1DdWeFryj/fCbA5vH6fC6tE1GTxAu8LUuUFnFl0G+5bv3XYfa1q9hLHcJA5vSqfI/9o+C2xHp57WskM3T29Nq5ay1z4bMku/luLEJV9vTOif540XDGNLtLrTv1kHDztDrNLi2DpSa1e8iaHVNgtnBv6g5dkwVWZT0rOEvyFqDG1Kudbn2j4UNlCihaHeNQltWvSL9dsmFjR25/iShMk0F2pBs9Dx1z0SYgy1ifrPMEhwVaCZ+pliG1Yg1efl+No2HTJFuZj8lT8fLEeujabHKR18DbOPtdYycx5w1oqOu8N4AXdJ/53u0yNMdkmwxuHHMxF+HKeQ+s4aMxE7qOqZ5949BHUfu4y2wiUGb0zowPWSdg5wSKCR/6URKixfCLiO+cclFVZW+syzx2xRLgTuyvvMPRBoW6OOn7xeNT4of6eO+9U1XyIP9pj/gTUXYwKsl/rCLwhgUPS2uqQXEwtoAqqX8MUsF3wWtJrk0yZGdkGzkaGcKBtmGt/n0LkhLx9xGKae9Z8lEXBY7JXunzQNaUz6z+GFLkB5OtLlhMHjP0AiEL3dr4B6WjNKqI/7zywPV1Dvxqvzc1hacdXv9ObaLBlmX7+RsIJ0JWRTpJqm0i0RZEG5yebKO2QWNJeLhP6CNhN7Vf+T9tJxA29E/5bj2y0DYk6t26LzUDMDOKmvj+rRPBEwSLeW4pE7E25Roc6oyjwIPEW6hbqhXGUbQAqog+GSHRVpW7basc0vBT9tp5732m0LZkCuntaxVTdrZBuj2PDZMQs8Gqvd94MiE2dXu5vdyX5TN0n3psDyG0YMcky8m/jXFhY6DPOqsINzRGdQrpjs0igBa1XYscr1CSUScFnyl/7bcjJ3VqPB5dBmBWdRsM3rxicJNHbk9dfXwjQXdFb2mP7EPVZzSaSPv9ItBHoUuZTowWIOHjbJt+Hy0jEMPBSt0+maNR1tVLKaz8ZqRDZG8dmhgHY0FijHiIv1wywbeV79yLr9NBpoT/+S6scrE2VI6YHq20IzGSPkvZrxmDMGYE29iOTYLRVkH7KNqMoxAXAJoJG6t1F/AlAKtY3213YfeRKsnvTBb0FWUuKJ7d8+XG9asNqYvBB5ZWdesdjz2DRffFf2le3VJFEkX+SFts4wCGBRv9+X8g1GATYS7dC6kjoKaFqwguDVNglsCuTW2dQoASJb2uGVtiAzW2pZoob10SFWNnS6hPPGZgFgX7qK+Yk8DDoi2/XXyMU8QnBTpdD+kiETYgyjhOzPJg0+XbnSq8huAVQw3Pbx+d4LHDAM8pS/iGBTIAOnlujGIRBzZLjLr4AcJ1F8lYGS6845HHdEtp32lGtOVUm2laLLMQJoTrrV9tJTMx4yvL7b6t0+BnVN/tj33yhBdVejwuTfJxk8RruHtPZ6ZFdXQrSX9NZ2EnoSsZix2CkEP0WthurGLB99FaOUkvNeeHAqUqzY85YjC2tUs9Hr1CgbYwzqg8nQ"
};
