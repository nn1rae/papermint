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
          "roleTitle": "Email support",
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
          "roleTitle": "Computer repairs",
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
          "roleTitle": "Password custodian",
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
          "roleTitle": "Complaints officer",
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
          "text": "Kevin Thrupling personally handles all customer correspondence and support work."
        },
        {
          "pinId": "d01-f02",
          "contextLabel": "CHART-01 · Footnote 2",
          "text": "Every email is answered within an hour, including outside office hours."
        },
        {
          "pinId": "d01-f03",
          "contextLabel": "CHART-01 · Footnote 3",
          "text": "All changes require prior customer approval."
        },
        {
          "pinId": "d01-f04",
          "contextLabel": "CHART-01 · Footnote 4",
          "text": "Wi-Fi access requires a valid password. Other connection attempts are refused."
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
      "title": "Support and network log",
      "subtitle": "Captain Mildew’s, 9–13 August 2027",
      "categoryLabel": "SYSTEM LOG",
      "date": "13 August 2027",
      "author": "Loretta Quennell",
      "systemName": "Captain Mildew’s office computer",
      "queryWindowPin": {
        "pinId": "d03-qw",
        "contextLabel": "LOG-03 · What This Covers",
        "text": "Captain Mildew’s, 9–13 August 2027, UK time. Support and network activity. Each numbered address represents a location. Local entries originate on site."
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
          "detail": "On site. Approved by L. Quennell at 10:02."
        },
        {
          "pinId": "d03-e09",
          "contextLabel": "LOG-03 · Row 02",
          "timestamp": "Mon 9 Aug, 10:17",
          "actor": "till 01",
          "sourceIp": "local",
          "action": "JOIN WIFI",
          "target": "Course wifi",
          "outcome": "ALLOWED",
          "detail": "Password correct."
        },
        {
          "pinId": "d03-e02",
          "contextLabel": "LOG-03 · Row 03",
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
          "contextLabel": "LOG-03 · Row 04",
          "timestamp": "Wed 11 Aug, 22:04",
          "actor": "kevin",
          "sourceIp": "198.51.100.24",
          "action": "SET CLOCK",
          "target": "Volcano till",
          "outcome": "DONE",
          "detail": "Approved by L. Quennell at 22:01."
        },
        {
          "pinId": "d03-e10",
          "contextLabel": "LOG-03 · Row 05",
          "timestamp": "Thu 12 Aug, 09:00",
          "actor": "till 01",
          "sourceIp": "local",
          "action": "JOIN WIFI",
          "target": "Course wifi",
          "outcome": "ALLOWED",
          "detail": "Password correct."
        },
        {
          "pinId": "d03-e04",
          "contextLabel": "LOG-03 · Row 06",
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
          "contextLabel": "LOG-03 · Row 07",
          "timestamp": "Fri 13 Aug, 06:24",
          "actor": "kevin",
          "sourceIp": "203.0.113.77",
          "action": "RESTART",
          "target": "Booking page",
          "outcome": "DONE",
          "detail": "Approved by L. Quennell at 06:21."
        },
        {
          "pinId": "d03-e11",
          "contextLabel": "LOG-03 · Row 08",
          "timestamp": "Fri 13 Aug, 06:25",
          "actor": "monitor",
          "sourceIp": "local",
          "action": "CHECK",
          "target": "Booking page",
          "outcome": "DONE",
          "detail": "Page returned in 0.8 s."
        },
        {
          "pinId": "d03-e06",
          "contextLabel": "LOG-03 · Row 09",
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
          "contextLabel": "LOG-03 · Row 10",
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
          "contextLabel": "LOG-03 · Row 11",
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
      "title": "Help desk correspondence",
      "subtitle": "Internal operating procedure",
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
          "text": "Review on first day of employment"
        },
        "classificationPin": {
          "pinId": "d04-dc4",
          "contextLabel": "GUIDE-04 · Who It Is For",
          "text": "Internal desk procedure, not for customers"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Signature",
          "clauses": [
            {
              "pinId": "d04-s01",
              "contextLabel": "GUIDE-04 · 1.1 Signing off",
              "text": "Sign all outgoing messages “Kevin”."
            },
            {
              "pinId": "d04-s02",
              "contextLabel": "GUIDE-04 · 1.2 Signing off",
              "text": "Use the standard closing without kisses."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Correspondence",
          "clauses": [
            {
              "pinId": "d04-s03",
              "contextLabel": "GUIDE-04 · 2.1 Manner",
              "text": "Acknowledge promptly. Check the details before replying."
            },
            {
              "pinId": "d04-s04",
              "contextLabel": "GUIDE-04 · 2.2 Manner",
              "text": "Omit local weather references. Conditions may differ at Kevin’s location."
            },
            {
              "pinId": "d04-s05",
              "contextLabel": "GUIDE-04 · 2.3 Manner",
              "text": "For enquiries about Kevin’s holiday, use the approved response “It was lovely.”"
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Changes and handover",
          "clauses": [
            {
              "pinId": "d04-s06",
              "contextLabel": "GUIDE-04 · 3.1 Work",
              "text": "Obtain customer approval before making any change."
            },
            {
              "pinId": "d04-s07",
              "contextLabel": "GUIDE-04 · 3.2 Work",
              "text": "Night staff hand over to morning staff at 06:00. Maintain joint cover for unresolved faults."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d04-v01",
          "contextLabel": "GUIDE-04 · History 1",
          "text": "Version 6 removes kisses from the standard closing following customer feedback."
        },
        {
          "pinId": "d04-v02",
          "contextLabel": "GUIDE-04 · History 2",
          "text": "Version 5 adds guidance on local weather references."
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
              "text": "7, Dinosaur (device 07)"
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
      "title": "Help desk correspondence",
      "providerName": "Kevin Thrupling IT, help desk",
      "description": "Email signatures, customer authorisation and shift handover.",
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
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G4T4UcVz2meySKxNnSbOA84YyDXFEoZmrmWAUHyDEpre4jQMKd1fyxbDMPxR+UuPTpMEkH31AjIjn1hNyUWqVh8erk3peNFWpm/zTPw9kcb6U9uE6VjcerNiyiBQ/Uj6puprhzAIXYkubnLSLbgwsD/TApJw4BHdMuYvyuVx0VR4Is4v/2nRcPVu1hvDPNUMlBK+N+t04ESsZ4JmFtXZiamlPq5f8lGpdVW703a7CMhlVV6qd9dk5DnpQo9+X8g1GLU0Mi7G7gGhQNBSyn+fyKgRhSaqR6tM7DFZfzufS7WYeE2cYoJ/j1CFYZl6/hOWfJBsoX/Se6dklDnMzwbzX0MI+C2oSpoLw1i0VZV/hgPHCYht7RruV6tAxVlYy3vOk5c8qHWAWpJf7yjJRfECzi+/HO151X7nJ4Mw+cwEjw4uF/454AHNTsID80zVAIVGtj+3aNwBkRqyRrppXYAMyt7me5pRyBHVMopf41SkFIUupzqjfOgk8RLqM86JcYhJACrSU/cB2BHdX+JX+2TMSegatjr7AJRkpR6eWl6dZeGp5U6uIvJR8XX5RvZTgyCkQaUaam/XeMwc3GPjemrdfXkp6Vvie89EsBjhCuZ7kxH8WZ0eumOicKBlwX9f3ifcxOR4iTLqTsM8zC2VGo5PlzGhAJBy9gOzINhZIM9LjmMqIYUBVV7KZ6t9iVmVEpJi/wisMPlOik+2VNRUEOJy35v/PYg18Xb6Q5dZ2AWlOsZPjgisfeg2ujPTBMjYQON6IjunHNpCWqazS9tc8CXIBvojmiC4Vf1mngfFYtopQObGnmefKIVgyE/CN/fYoEXMd/MDJzCAEf0WwwqjuGyJeBEu1hriaYlk/W77W5cQkQXdDrpj7xj5caEen2pe9X2Nsb0ninvvEPVMyV6TRzdM1FmVOrd6mlXRaPAq4v9O5UUQec0eh0vfCOlJTU6eF70Pf/3EIsYPjnDoBY1zQsdz1ITwSZl28lfX4IBdjQb/Du+Q9QHtRoZ//zBwGOGyR9JjHh2tTOh70gPbcERJiDvu6vcJyWTNS/c2rmWAeRmKd9bS+mW5adgbh0vCIZFMgA6XPt48qTicPgcW3xyJmHzHZhZ7yzTZQLBKLmv2WMgRgU6vG5cEoEX4crIPnyE8zGjim6o/tmBkTZla82PffKEFyXr+RqMo8DGgJu434uVdpV0FGqIe42TgfaEH4gvnJYRF+VbGf8cYpDycXv9aN8UN4cXhYp7H2lGpddle13LyTY1MkUqGQ3ckvSy95+PLD4hoJWikPqMKnknNQfAbjweyRbEtyGO/WoZ4tRTAX26PG+jR6SiAU8JKgjX8VJgnhkbGOZE4qWuTfscRlWjcmg6LViIg/Uiofu8CtnzBUPQ6l0a2LL1gtGaXepZcmSkR+3aeyp9NgVDBS4M2/1WZJIUnjoqqALQZkQb2H9NYzeR1yjcah/tQxHDZHvoG42T9MYAG9iePcfgFjSKCZoogFMzEio7+I9pZyM3lYuoy23CUPdEujkajSNRl5W/Wp/6BafldWT6uO8dcyXj99ttbX3igFfl/ih/DRbTdsQ6uU1rJAeGhlXKuL99JwGX1K9pDizjUXY1DotfHbNQf3okPl07teFxk1APTQ5tE2AGsU67fa+n0CMhrzmb2OZAUyC5TO3IxmLkswFb/Go5I6WjoTqNGzkitSOxOk3a2LeUB+ZoG9mpScdgo6HvSUr4B1GyEa7JGvl2BEPFD9zqTYckJbO5K7pu6LcFV/BujS4ohnUyADpc+0jyVOLACs2aeAdjQXYITJj6uRel40VO/BtdNhWCMN/YKym3MRPQnr2aDeBiBdMvT82a6aNkYjErfIoZNgQ2UP9c/tjmxPQXT5ucH0VyBFCUfr1LXCZkE9b/Sts8hxUzJL8tuzxH1NKxngnsbhHXo0MhayyKOUfF12COTc4ZF5UnYS+tzJ8AFFN06/95fyDUY+c0ur0vXfKh58FrCA7YE9AyJHsJGt9ywDa1SYs6CiMGoPal3ylP/eJlh0VL+I5dpmEWdTsZn0wDsFOrQzDLzB3DIM+rJL0PvbPFZwSrWE7dEjGnpH4dzmx2KY9s/d+Pbk0iwfMxcyfw+YNBR/SKWapkDI4lNCs421zzVkHTnZg8a77zEBZRCOh/3YPwltTT1mH4Z8CSFH64btz0RwFR6g6MGg3D0VPQ/h2rqTPAhvdqKRqoQPT3gZ5s//5gUyWwZO69G112ZEPR76kqGfbAQvFeDEvNB9TyRQ8s/U/xJzNDkWp8illHxddgjl3OmReV1bDuqb7N0wCHtDrv+cvhVeSFRM+LTk2TsTYRYzbB3KOhBrRjx0EJw+FHEaxfqXuSEuW2tW8pDi0D9YYkajwfHTJwFtTfSM6Ik6DHkzn7CR1sU2QigE7MOukiwZMRz326uWbEoyFr2d4McxWEwI68ym7otxVXcG5N2+mjJBPwykz7OAZFxwHe/E8JJtNC587MaOq5F1FyYG/d660mFfLETv3qD1A1hWZ+uRsokbdkBk5ubZ5ohhW3UP5tq6kyhRMhKj0r2ceE94GebP/+YFMlsGTuvRtddmRz0e+pKhn2wELx7gtbLvbxg5B++XxuEdZzQ7GZ+lz5pyE3dZstO2gw4RYwK7m+feNQZ7Arn5hrxTRAh+ApOX4NkxUnBfvJ/kzTlIIni3mq3eJgFqGtn10JE2Ix9jQTB2CcxyC3NCv4ju0TVOKEm8hP/BdQ1sM8H8ltSGew1qEqaF65IsHnQMo47+0mIKe0ekmOyVMRUbNsT/7eTcYpqSqrua5NE4k4y84ZvvxmgSdVm5m7uAJzoIcsSLn+nBPTtyEuXQ/NkyQTEV/cqg2DcaRFi617jhFHdAY+m5y7OaflR0D+bV5YF+Qy0dotK8kyddKAv5wP7mBz0EFB/5zrrWZkQyQejBs4BjBS8S74z9h29QK1Hyztu3UyMmVxfgnerGPB58WaKY489jRSR2oJu0yikAcUf64pa8WxdKb0q90vLVLBk4Qr7M8sg4CCJJrdTG2T8cbBrX/ZT3MCVbaV23hrDOJxFzReyA49AzFihKvIi83jADbj7W4tmG13cZOkG5he3RPT91DvvD9sg2DWxCpJn+jzIfBCDf+am6imBUMEa5kdvcJVM2euOPtpNlDCQc8Zn8zHg6USCH1cfqkmlfZlmx0LSUIVwwDK7WsIUuHWMelNmg305jHDaqq4/r1zxUKh2GkPORBwR3VqjC59B0GXRM9Zb/ulZgH0tEvsLxwXYTfl60k/WMDA52VKPGvuclGSlUrJ7WmVFwaypZrYz6liUMdxidlPrIL52Gu7ve5MwvGmJNqPLd8ko5RjlBq5TE1T4Bd1jz1qPmMBBnWrDYrd4sFmNPxfbQoywvW2FXp4Tj2nIPd0Lsj+TJIxAoSruB+IkiCnV21vyEwYo/DX1B9oT313gBfl6qzb/VLUh3QO2f5sAuHlY93+Ok6dMnG3kWpJf31XYefgGynv+CJhE6D/DL9ME5cwMk0oCp6MR6SE1L/ZHr0BcZb0Krj+3GfE4vbJvXrphEdhEkq6TZuJoCBH9Lt5vinWwDZFynl/vbdAxoCbmH+6VHMANMWL6HuMIzH29evdbixCATegaJjejdI56JrLHahrJDZHNlSabUssU/X2ZQs9HvzjQNdUfonfXDMgZhAq7zn7wXEwJ0Aqub8d46Fjhfv8Chzi1GcUCrgK3TPAEiUMPghPcrJB4iV7TW5Nc3FTgTsbytnTYQZ1Gyz6byLkBpPtznhIaQeQ93QLPQ69o5GDFDr4S/1icabVuj3P7UMVoUNtn546rwJw57WPLTsMo5BHhEst28+RMlNl3s2LjQaideIN6KyMaOA1ByAO7f/oZgTi0Du9azhTxEPx7l1+aKBz4SZ/fo16DcYkc9XeLMtJ1uBTEL65G4j3ZBPk3l1relAyRVCAi/0qyfJUAqEPTU9Zx1TGwW9cqylilMOxivysT+QCc1KBfgnKKEfRIiC/uZro1jGzYQ5ZOknnEZJRP4utG0B1ZHdhLu3/6Sc1B8BuPB7JFpS3IY79ahni1FMBfbo8j6LGhXIFzixL3SYkA7QfzQo5NkBjgM+YCskXgSKmSRvNXAmmhPfQLl0rOQPEYiAaTRq4RuSnoE/tHshXdYWnHUp7en3nJOMBrym6KLexQ8FuPTpMZ4TTlI7NG3/wc6KAuVgNqqjz5CJxLz0PyGYEFjEe3Eroo6RDwRq8WxmBoxFGf155myjHArPGTwnKaFYRIxDuTOqtpkWTFa5da4+hF0RxAHqNKtkHpSewLs2+KcdkNCe+6zxZYpTDsYr8rE/kAnNShm7qOw0mBMP13mwq6NYxs2EeWbpJl+RTdG6qXetQdRSDcAvMKlnTpCLhT9zuWRbEtnGOnWoZ4tRTEX06PI9RkXV1lj8JKgjn8eJgDuzaPbdlMlXOTfvoV3BipnnvLHl4h3QHwC5939gmxUTACaw/uWcEVzBP/R+YVzWCt/67XguolvFSIF/ZewlHQVPBPskraRZQ4kHP7Ft8ZqJF49h9LH84B0UHIA7d/1hmdBcRHuxK6KOkQ/EaTFupdeMVx1oPrJr9ViTj1P4sm0nW4FMQ3rj7iGeR0sG/e/x/poS1VAGu/P64JnUjMQvMalgTJRKwTuyvqEeVF6BffY2vFUJzAnSPLPsOt8JDBc5sOhzHFNK1L4z7bwcDI3Ruqk3r0HV0dzAPTQ8oBtX3UG4sHxkW5ELgq6xL+RJEU0F96x3PUgekkvVeLAvc9iSTQd7oWxjWsPOAb5hb6FdwYqZJ79x5yHK1IpEPrS+4JqW3wc+czvlnBKQ2nhp9KXJkpFftWnsqjmbiMwUuDMv91mRS4N45u2kWUbJBj+xbfGaiVeNYfTyMaOA1ByAO3f9YZjQXER7sTfhAVWaQz72O+KBT4Ydejon7KKfxsgDP+IpoBuTSNb9tCl02RbMUH3zriyAyJaSRrtz+iCZ1IzELzGo4EsUScLqsqylilMOxivys7+QCc1KBfgnKKEfRIiAPuBvJNjIlsOk6W2yWxYOETqp9H8FQBaKg+6wqSSc1B8BuDB45FsRC4KusS8kStFNhjrv6v1IHpJL1XiwL3PYkk0bOC6o9t2UCVT5N6x2WVTOHqR9MeWhzZSIB+mwK6QdFR1HPPM8pZ6RW4E/97U6G4hLXHUp7CnyHJJMBrym6KMewI8FePTpMZ4Sjle7Ny3jnhyQ2Sal9qsgAVeTRK7wqqbPFw3DK/Ws4oDWFYercWwl1sjQ3q0+sqglHASIA3/laaJYRExDuTOqtpkXzFE5dq3pgMiVXl397nDkDJALB+9xqeOHE1EBKbYrZkoTD0X7tiS4wM6YToO4NSw0mBMP13mxq78bSQkRvjMucBsXzhS6qfRjRs/SH8S6t/7gGxfaAbgzq2DO1YwBbPEtZE5RTMYmrGU53ZnFjIA/4agjXAlSx2XuqPbdlMlWOTcvoV3BipnnvLHloh3QHwC5939gmtUPQ6l0a6LIFgqFpDQ0pcmSkV+1aeyqOZuIzBS4My/3WZFLg3jm7aRZRskGP7Ft8ZqJV41h9PIxv90KU0Su8KsmyJcMAPzxOaYall+DP3XrphSI0R6t/rOoJRwEiAL/4umhm48LWTkhriNeQgsH/e/to0RdEcXB77SrJB6UnsC69v0nHRDMwSm2K2ZKEw+F5+nq/8Se2FrX+DCsPk+GjJzs4flz2EcaVekmrTFPR9wArbzlaQXAQt4Svid8JArGn1FtMzj2H8Oa0WtkeHaZ1VNVJbVgr4gKwIuGKCZ559iTjZCpYbvzGYLZh6yn/PEdQM6JdbzmMrOexJ0U7WVv9A9EH5epMHrzidIeF2/j/2VMR8FINn46qrSMVh9QLWNvJgZAyxRtIum1iAbNE+ziOGCOHMAOdOByujNNRdiWLac/5az7J1qupDrxrz0kBytnOaaV3UEMra9mvDcIVowUKDYdDHQDG5NqIvm2XVM/qlIwvizQHkTQQo5YgT1OR97ErWZ48IoD3gK4qX3xz5cWECnlJi2XHvmiqbs2r6UPwpmSr+W5NVjRX0AupHh2TkaNxiBzajyR1RbNlDow7vANhw6GvOIsZVyFTIZ/Niv2HlBL0mGp9L7Zi5LNhWhxqWdflpyAfjM8o9xQFVjicG+xiEKfyTE+YTBiGFAV1yz0NTXLh9/DLaI685iHGlb7Y/qxycfGCCQ9Ov/1yZYelemmrLUMxd4AaCT6oInGDRZtIzmx3Y2FibSisr0zHgTNlKwk+yYcxF8fPPE5s08BmRZr7vjyERyBD6yr9m4mhcAdU2r2N3UOghvH7GD+54zAnNN9YPu9kd4EgRAtIC2kgIYekv4gfTeJEFuU6uL9ZQsEm0VoZuEtlZiaCYbo5b2liQXd0H2kP/KJBsmQK2Y+985SWFKv+/TpFgRCXNHvNL33iYGcF+/i6+BHRN2CKqc6JwqGndIxfbQoCU5W3ZXvpKwyzoZYhGjj+SfKwNmHryM+Ik8Fml2w/GE1900EHxB+tD+3DxWcFjhjfrHMRw+QKWO7NBiChM8wPvhqt8rHDwWhbSy/xIhXgGynv/RaAp8TKjJ9II8fwE9l4yL9cY0G3hX/4L9xCIDb0CzxubJKhUtWqaHosNZZlA5oa+f8ZgrGWVN8o/k2DgVZFHmku3MOQRvWryN9PZRdRFLWL7C8cZ2Em1btpHijCgPP0esh+rcKA4pU6uIm/NEeCRiWqyc/tNwFmYW9rj40mEQcUzojeDMOg81TL/zl/BZC0prR6qf/8MsG3dY8YrzzjJGe0er2K3ePAEiTt72ifcpPwh2GLCTsN09DXhV7JXuny0HbU70mfTMdQZ7ItKwlMvEPQt8V7iE9tM0WDF4qYS/1iMYe0a+3O3aYhQZJ5Dk5fObNRB7Vbjf39c/A20BoJHiggIfc0L8iOfHdjYAP5eQgv6COx1jQqyXuMU5A3RNu8bj2zVaLXSsmfLfRGBQNrav2+zXIBtxU/zY3tgoBWRR5o3m2ydNfVuwwvv2Q2IYRka+j7SSNBV8U62F9Iw4DmoGoYnw2iIIKVaqn5W4EGdhZUuunbLPPwoyXLnR4s41X21Mp4m0zD4GYFb0trKjXEQPbUeqi7bDKgJoWriJ84EwCGcIrpjs1SdVc0/T4IS+KyRBIk+6mbDaPgtzEaiO5MxmFmBb9Jrz2z5dOgLb9ZmEzT4WOEa+lb/cORt0X+GI8YY1GndApJLum2BWVDLc5OvZzyMWdkXyxemaPxx8QKKLpJhqFn1KtMu5gCp/HRnTl8ih+XoWJgPyl6iAc0AjRe/Vr81uTC9h5df10k8xSnWQopr2mD4fflryi/7eOxIhUKiHqNEyTWhBsI+6v10wA0xP+5L5wCIJP16xheWCYS5xRafI/5Q+CHtUrJ2ToRB/ZXkbsJ3z0nAeMlu+mODFo/+fUeiQ9cA5RTVMtfSctE5ECXpM+J/32zpSbF60gaHHMBRlTarU5MhnV39H67/SsSUmCGd5vpfi0iFaLGq3w+jbZFgqeJXcvoV3FnMi3/XVnohqTikL49DrwDETYgyglb/SKg0+Q6Sa4JUrFFY83vKk7to7Wj4Uopr+2SIUaGKtnu/PGB9mWZWN5oBgTVEzmtTZuf90UGRVs5Ps0zU8aE+WgvGKZC8vWPnGr98GIVIK6Oie+sg+F35eppH5325bI3ujlOHdMU0sHvWL6fZHeBIETrKM98E3BW0SuYKxxC4Negb1xr7gJRkpQqucn/NAdnd5TK2K9pYnHmEYtZntzyYaYgKnkLTgMwdxQ6O2nr9FCgN1RfTS9947UnZZs4Pl2H8SbUS61PnULFVmU9j8g7YxOFUicabW8cw5HXIR/c2whnNCfFe5iO+JIgtuPpPkn8GKNA58Erme+pI5GHUMtoDshjANeEG+me2VJwwTIcm38OPWJ1QyQbiW8dB2GH8Btpfn1mgNfEKphfGCMncDINKKxLvtNlJCRbqB/NcoTHVJusbl2jsRY1eskPLfRDMELrSvn6LRPFZkV7fY+NQ7QW5Ro86o3zoJPEChwui5UmISQAq6lrjTdgZ2UbmEv448PDMEtYfs3yQSbnatlIKhX3t3KAGZg7DfNF0oGoGyvYNtXXJLvJLxj2ZLVFGx/523FwIDaVGs0LqSLRd0V6WJ5fE2CEtMrda352sRMgub9cDkZmZZZgjh2/WPY1o6E6jRtZI1Uj4c+M/4mWdPd2aHvYeUm3lOOlbmwrLfaEE8XPHQvftuSntMvZDo2yMOHzzetb6o/jQdYE/wnPrZOBZpAaiRptYgGzRBs461yjtlUzGXnY/ogj4AeV3/vvfENBh1QP+E59s3EGgcoIGumlczFjKz6pbr1icCdUzymvPXIxNkEea24Nt0GXVFucLpt1p0VxUT7NK40DMTfkerk7HBIA9mBqGH88Q4CGxHsdqVvEV5cCpPq5X3ljYNfVX2wKzrIBFzQ7qHtJxlXiUO+vedtBcDBTtAuZH9kCsafUS0zPbJOggiXLaR5M5pFm5V1fjQvjdqF21Lptiywn4DNFiow7udESE6HPjP6MAhDn90ibK2yoo6DGtFs4K/xTECeUWvwevOJ0h2W7iOq5lgCBM/0ePh7usrFltSo92o43QVPBDsmbaQaiM4D7mR5c47eBIk3ouEuZh6Jn5V/4D9xj0FZFL/hePFO1RkUumQ691eZ1A6raSO9t0hVnFL8pb/1iQVIV6ohqjNMRt5R/WP87hGZBJXCrKMuMY+FT9ft4T/xS8GMQaLnL7ALBdsRuKOnqFVciR6Xq2I/tNwC30Ysp6s1Skecgzqg8mBfh9wUL7/kKQVXhE5UL2R+d0yF3ZStIijm30Hclism/vZFgJrTt7Mk7gqLhJ2Ub2Y451+WndDq5Tg3SoHSVKgiO7HNBZzINayzYbYPgh9UaLSs5A7F2JJh47t9CcLcVmgmefRJx5UaZLD7O+bNRdgXfCW4ZgxHmNF79/FyikQc0ivyfTQPzYSN8WBj/+CPhtkQ6veuNc/CCFJuoryiD0bYFm61ePOFnIeLuSilPfKfFZHV7OMttg/QWxWtZHh0DNNdVr1ivW4VmMDXQq6gPfHIlBoWrfW9sU3BGwGq5ywlAMdZFCx1tagVWdleFq2nbLFORh8Fb+f/4EgEWICqd7mxDsBYQKu+dOjVh1KdU34hfnFMxY4ULiUodU3B3YE/pXj2GkUblaW55ilIS9bYVm81vLachF4EbyN4NwjQmpbsoLuzHUDdC/R/5PdiigLf1yl3r2eehVwX6Sg+McrBm1An5nq2i8XEz3U8uCogWAsel+j3+XZJVFiTrXf58xoEWJIrpr8xTJiXXDjjI+7wTATZET/gfnPIkx1Sb6SosYxFmJYsNXn1kV2UDyqpYzxmCYedR+imeXCOw5zW7XOqN86CTxI9YXvv1d1V0lLqYn91naSn662meWMJw5tBqGd7cAiEWxHsRh2ThBjYWZXsdjm3jVfel26genTMl9uTb/e4MJ8GXRRqbaSoxcvD21Ltty28X8QbU+0nqHWNwkiSa2f6NhpAmpVlvefsjdqD2pd8oH/zTlYd1+owebQMkJ8VrWZvMo9A2gik/2W3Yo1DWwSoZHxxngCfgygkvSGIw9/XaPSq5lgHw4j1fTw798BF3xSuYv71zgCLhua3cPULQxtT7ON7IItfhxw1IWEu9ExFXgQtpy43yJMb0Cyg+aINxotS7uc9tNYdFx3s6OP6pgmHnUfpZfk2mwVaVq/wuzRek8wC5CD+b4TYBJWWbSMuME/F3FB+J//jDQPe0OwyOrcKBV7Fa2NmPNedmlvFeDUsPg/HX1cr9HixDZfYUe8jbTMfBl0UanhnKJTRB91VrGetsQ3FzhVvpnz0jpGakmt1OzbOxBnXpb6nvczOBJ2UbyRvp0PVDRco4Xk0xQDfFe7g/3FMEAgdPLgh9bFLQc4Rb+E95I7GX9IqJX2ySwbMBSZlOyVIRIXIcS39+vCMVhmXrGLsvMzB2VP4ZvpxztecVu5m+zWMn8dN5eFhP+CLBp3RP+d9tooTGlE/47j234AZVnphePJRWQfJaC51aLvOh98WvKQ85E7AHIfqYyo33QPc0ihwvO4E14YVl26m7SSIgdwEreC+ckzQW9DrZjy0W0dZ0a1n4S2VDdleRuJneTfPl9zVrLR/8gmEWNG6Jf6jT0aNWm/4Jq+G0QFdUG90vfEfwZwU/Gf4Mw6RnZBs5GjnB0dZ0OW95mzZD4TZxilmeLUcg9zXaDB4NEiQmlNv4j4iTMLaCXHvtfwwj5Ce12jguzXeBh0SaWSv9IqDXdG7ZLo2CcJWnPRt/fvyyMKc0K13+HRMR8hSK/f4M06XnFMv4G1zTw2BzjSicr6zDxSdxCsk+GWPhpkU/+R6sd+F2JRrIai1FNrBHvkq5fumDATdlCgnbbYOEFyVqGM+5B2QT5FvIz/pREqDAZYvoj90SJSJWmj1OHFLyh7VeDSxZYpTD0YppnC8W07Jn1Tu9qolAMQf120nujYYRtjQaGa8cl8HX1DrraQpUQQBXZHqoG2xzoAfRa/g/WBKwkiW7uRrcghHHEUltLQsS04FiJMupfknzoRclS/weCfMgphULPN88d1Em8kw/+EwYo4A3YSpZn43HgXMU+uj/vPNgFxWu2d59FiEh831bfw4t5iFndOpN/91jNfLlzthKTSIRBdSa/Lr/l4ckNkmpfaqoB0UHIA69/rhmVOLQO71raFLUQ4HpTZoM1ealJt5p6T68tyH2Mfs9j61D8SblHmi+aeJAxvWryM/fZVfwUEYb6U8dx4UF4Sq5r43GECfkjiivuUIBlnUaee1qRZY2wqWuKb/dg0FmZRuZ+ggSARYgK8lv3efB50Ufr4nKQXBUpoTrGCuJIiXmMUoYXv6DsVIBKF1umMeFhgCoKx3PUgekovXuLHsuJ+WmFZtcO7nRIKYU30hO+JIgp7IpPkn8GKOA1tQKWVv8U5BTFYro37hiANeFu/mancNloUPMXw7P6bIxZrQriW/N94UUVH4Yvux2gYfV+vnbXDNGUENcXEnfrReAd4RK2H/ZpxGGlErYOiwS1UY1Pph+fbRXwed7Cl2/bZORMwS7qdtt8pGXUfqYztnjsDPF2nl+miHTIKCFH5kvHcHxRsEOKts9xxUDJX8tmzxCQSKxngisbiHWU0OxaykfyEciI+GqGZ9YN7XV9Nvd713jcMcQKq+pK5WQgTNwK5nPKQKxp9T/GH5NErRmtc/oH9kmkhal+W/ZWvMGoLcFe/n+Pacg95RKCFodwpD20esp/zxHUWcjOT45bJz3sSfV2mnPqcegs9V+OR9sgLDG0W96erxXJLWyGApqn60ixaTxryiPrBdEsudama/4I8EXhJ/JD613p5HTzOxJ3zxzZSb1+q0vDXNUx1SbrG8toxG2scoJuiw1lmAnesq5XmlnIieFrym/nEPhJkH66D7J42CHlH9Zb1ulcwA0xLr8L23TQfe0v4k/3fJEF0SKefvsAlGSlFo4mFpF9lYCQZv9TplCAWfHGygq6bGl1iEvvT8Z1qSzkAvqbA/VJUUjl/9NDh2CZQIhSCg+zEPQlmUf6D5dNpHHEa2PyE9w8vDWtW8p7xzHIac1SiwejRZhZgW/Sd/dshGzo62uODiooaQntduJT2xjEZfwyigPGGMQBrQO2I4dBiFBMrxLfr5N5iF2dC/N/z1jJRZVXhnOfMJhFgDbGI/sd6Yhs5xMSF9cd4FHlCuJfsliUEZAG8juvEOgZoUit1G8kWfRE6obnVoMUPC20T8Jv60DkSZEzk2NPFdg5wSKCR/59XMk0GQfbSqZB6UnpKqJrwwiAVdkmsyqSWCRl/XKGf1uMHN215G7aQ95Y0FnxXpZD5029fT1boifXefBtwRK/llrQXARx+UKHS4tkyFzQWsILlgTYSIka7kenPaQFqX5bkmbEtag9tGKCZ8c18Wmsdt8Pi0ycXe1udib6Tdwk3ZoGy24bMMgx8W7iX1tZ6TDNq8MOzhCcQbliskujBKxUYcYq10OLJJx0yRrWQ4tQzUX9JoI3jxmgRekj8h/TPPzYSPtPEhfXHeAJ3Q6yF98Q1QiFoucbxxzMReVSgm+WaQXYeI+S9ie3WNVowS7qdtt0jBiFIqZfk2nQefVD1qf+gWn5bBEu1hrj5MwZ2XPiB/tktBT9Ep8jx2m0dKVetm4L9EmoocRmhlPPDIxpbXPTLrspsTzUA5NzyxDINfEy935fyDUYsKgD00PPILx55WLCY6M4xRDgKk5vkzihVY1TSs7q2IyVbZlfykf/QNlhhXr6Kr58RByhNvILpxTFCcjfF9dfGzz4MOEa5nPuSLB5wWOGV98M7SHtMpI/9m2AHWiiS9OjrzjEdW1LyxbDTe0E4A+3d49o4EnVDvZ38zTQ0SXL8gZzyzHgGfl+qlfDCcRhpQKvG69x+A2xP6ZTyykR8ACWtq4/nmCYZMEu3lPqRORIhXqSN/cp0A3NHsML1sBNkH0FH9cLRxnYRbFmr1vfDM0FxSeKG/9koDylUrJ7WvV83YGtPp9awy3wEMFu6kPnSJDZiAPLc/4BsXDcO+POLoFsFBHpWsZ34kmVQTF6wmKHAMxRnSbqNrdQoBXJf2ODe9wE8HnBB8pX43jwfcxGlj6HLLgcoUruKvME0ETo3k+mS14o5B2tbspW/2yxYM1Htmr3FLglrR6i17Zd4WB1+gKGmppkkEXxSuZH18TJTNgOHzqSOahtsXbCI+8Mufxw+ld7Iz8oxATZTsIT9xCJMdUm6xuzNJgAtVKyZ8t9EP1A2qq7b9tA3VnxeoYy23iIELx+PlqjNPAJpRbHC+LMTeRkEXrOHuNE5HmtAuZXljCAPewash+qUJBIpVOKJgqpcciRtTquc95hyAk8U9JDq1SQNa0O8lraXJ0tzS7Tymr5QLQ45GPq0p5JzUHlGoZ7u1zpEOFP8h/jeIxBhTpSp0pwhPBJsAvKB+NYxEDZeooS+nWpAalGwlL6TDkBVONawmMKKLwp9Ep2V6ds2BTFEoJK/yicOahS5lOyVLQ4eNsK3z+/NKxZhGPC2stQzEH5PpJum1iAXZw2rgfDMemIbNZeUmPLBPVJ5Vv+TuMQ+GW9F/5HnxipUeVPpNyGDBiNQOKrqmqLrMwJlTbaZ751sAG9b5pbg23Qbc0W2g/S5E2cYUUa/wvbdIlBsRreGv45tQ1dD4pvq3SEQKV2jntanWHIkelqxi+XZIhs+GLSU78A0DGMCvJbx1HwIeU76/pK0FxACfgKrk/vVfx12U//M1ck6RnBNv5it9ywDa1SW5JGkZDwecEHyhf/NIAE4EYSEod41CW1a9Jr0wDYKOh3W5p7KihJCcFOy0P3XPRgxSKSA888sDz5DpIjhmWIbGDeQ3qTp1DcUdha+kOaYIhRgTeGX789mXElQ8Mv2zTRyGiTei4To8DkbZVW70KLNcx90Q7WD4dx8Ti93rIPr1AwzOXesq43nmD8TZB+mkPPcbABtU+TOqtw7CWUL77m4glt1BUEKupD9kiIYbVe92LH4KQRmBqOa+5QuHWVZp57WmFVhbWQX4rX93yIeMlm4lazrIBhpDuif+sl8DHRBsracthcQAn5P+Jr3w38GcFO4nqHOKAgiW7eT45EgGywa/PKXuGQmHmRM8p/+nx0bYl6uhPOTZgNmWvSF9dp1FXslk/Oby9k+BjhGvpW/wTkbdAygh+vDMAZxW6PSq5lgLh42ybfg499iGWFd8Ij63SIZaVPhi+7HMV53QqmF8YIpYho828SL9dEvF2QQq5r9liUJbUSvju3GO1RsT+m+58xffV53jeqI49E2Vn5Q/Njb3iUTYB+gi/DbME1oQbDC7LlfcxZKRfXAxc96UnxdtpL42CgOcVWPge3HKBgrD7nYhaZSfWFpT+DCsP01CXtW7NH4ySRfaUyt3uPFM0l5R7zi0fwVBgV/W/rIzZIWUnBXtczs2H8FbUa6nfnVJhtxFpbynrNkAR50UbzW/domWGJZqYyvnwQXfB67g/mJOgQ6Itv11+/PLQt2QfaY/sF4EX5CpM2/zyxIfxS5meTFJwhac9H54KrTJ1hmWb+Ussw+FCxRoIz11ScMcA2rgOHKen4aPZvEiP7BOQdlVf+G8NMoTGBNs8bxwD8GaFjpnPaUFlJQJau/leaYMRljS/I6NYh8USFZqZCo0zseaAm6hLqFUmQCVk66m7aQelJIV/ie8MhhD3BS4ont3ygYKUKqldanWHIkQV60kfzFcAh3SrPfrOhhHmsCppHgjS8cZ0f64puxQ0QjO1W3h/rUfxp5QLTM48QzD2deu5CtyCEQIlvY4IeyNmRZX0X+1OLaOB11Re7b+p01F2pUsY7oi29AUTPF+ZmeijYbOFyzgPfXL1Z4X+GF8M8sDz5dud6llyAVEiqSrd+o8mIce1Lwkf3MdgJlRq/Rpu8xXnpIrIHw1Xp6HD/cl8r6xCwXZBCrmv2WMgNsUaqS59otVGNTvtui8lMzGSTkpZXnmCITYky9lrqRLQ9lH4/C4N8iCDxKvYf5vVZ0WQRivsL53CUHekCr1v7CYTV3U7Cb+tU0DycX7ti9tkZ+aipMsJfm03ALfRi7lKzHMxBrAqCX540+BnRW9La7tRcXC2JR+Ib+0StScFPxgu7WfxZ3XK3U7NAlVXZS0/qC9yorFmdL8pn+nyYQcxGvju/LNANrSvjN88d1FnIzk/ae1tkvQmhTsZWxkgwedAy3jvPFIwZxFKWd+pUgHxM9kPji7JsxEXxVtd/TzTEEf1Xv3dvfZFxmSKqA8NV4LAhy2Yu+/tA1ATQKpNDrwzMGZEKrxLiKFRF7VafPos5BfFA2qrmM58ohVDwdsJfyyG5bWh2fjf2eJwx1TfWb/6UTZBgEYb6U8dx6UGhbrJ6xzy4Pe0+2gfHaPlIpfOKSl6VVN2hlVKmd9pY2EGAYopnpgSIQaEahiv3CMho1S7S2h7hSRAV9RLGR85x/G3YWpYTkgSwOZ0z+lePYaRxsSd/3lfcwIh4iT7uY9NI7FHof7LXp2ihCQR61nvfMMUJRM8X5mYTDPUJwV/aY/tZ4AnlJrM+/7idIaUaiiOyVIBsVOJD+6qrdLQ1gFr2W/M0iFH8N4Z7oxmgfc0y1h7XLNDYAOc/IyvrMPFJiWLrS7ME+TGBPrJHn2i1UaVWt1ezVQjMRMLavnqyaflRDUPKxttUjQW9QssLj0DsaPF69g+72W3VXU0uowvnBPRV7EqyZscguTT9HrIy+/W0PYVSulta9X2MkeVq72ObeMQsyULPR6MglX29W5t7djTQIY0f65Zy9UhACcky/0vPcLBc4UL6eodgwEywIl4Ct1TpVY1jZ5oT3MCIeIk+7kPmTchl4VeyI9Z8xC2RS9IPz3XURbjnDvtX513dAalenhfrBLAUzFrrD/tYyGnFCqN6zlxUfVjDY9urt3iZYZl613+XRMBgsUaCM9dUnDHANvY/hxyg2BzjSxCg4m2hCOhC+nPyWPwN2AbKfotw7GGhMoZrs3xZjGTmjudvj2j0DZB+9lvXUbAAhUq+M/coxQzxo9Zbyv113V0dLt4791nYUekSxlfSMcFM/UaOG6sdtCGYVoZWbthB+aiYbo5b2ljkMMky5neiBLxAoAoWHtMM5GX1HrbabtVsUGTtNttLF0SsHalKwlfKNfwdsTP6c6Jw6FHtJlueYtjBqEnYYu4WwyzodNlWlj+7MJxd6HrWK/cA7TDofk/GahM00C3ZV9oTwkhYZY1ugmL/JLEhTW6OY6MxiS0Nz/vjy79YgHWAa8JD8mDdRbk6gi6iCAV5nRbOc+cZ6chYxxYiTu84xGXMQq524xSYFdUK3xvbAO1R6Xbub69RRYFA4oqzVovUzDzB27dq6ky8Ob1uvluHROh5OSLyR/7IRKlVzQr6MuPg3F3ASr5P/2GEWegahgP/aKhltFbaSk/NHfmJjG7KZ4cUnEGBc9pD/gTYaak7k3uDCfAtwAq7/l6kZRCR0Vfif75ArF3RToYTuzzpGckGwk/6cKBdtT8Kzn7knL1tjGL+f/somHTgRjcH11y8Mbx63jPDFMAY6MtbmnsfPe1MqEqGR8cYrVmVD4YLwyydId1rh3OjbJlofIJDj6+bfYhZ9GPCy65g4FHxJpIimyi0SZF78hvuCCXcHJcWAi+LRdFJ3XrvS8NNxH2BYrMb2wD8ALVW91evJFmcYMuSukuzXIRdlTfKZ8dAlDy8fj8Lp03QKc0C7hbqiXDA5S1isg+GSOR4/f7eY9c04QS4T4qbxwigRa1Cw1NaYVWFtZBuqmeGWPBp8TPac6YEpFnUCqpH12XwLdEX0trCxWUQjO1Gvm+LTN1JsXrTM9sAtCGtGuYet0y8TIljT9Z+lIWoyIl+9ybKTcBt5X6iI9dYpDHtzvZ7vzDFAIHTk9dfMyy0HOFP2nvrFeAF4SqjB78cxG2lbv5illSMUEnPE/+X+my0Wdxa8mvTMdgZlVamQ89ZoF2AD/Kvg1np4HCeXiZO71j0ec0C3nfbTcRxoT7iVosk8G3hI6Zrs2VMzEXepo5X3zDdYMH7yjP7YIgYhXKeO5NswTXhMo4v5sxMhRQRduozswXYEcBK7mfzJYQhxCuKJ8NBtFXoVtpWatxB5ayQbj4Gy2DUPel2h0eTELQ91AqeQtP49HWBQvveKoxtEC3VG+JrzkCwTYUXxmOnAK0ZrXP6d/pw9HWca0vqeuDcrDnAYs5Hx1jxWNnjsgOyfIQ1hULPN6MZ1LHUkxPGOhMU1QlVduJT+y3hHJAyPjunDLwp7RuHc5ttiG1Yx3/bwppskF2AWvYay1jMDekSy0abhKRA0ZPya4ssudRtww4yPu9U5AHhZsZXrlj4KZw3/ifCINwctSKGc8ZpXfR8jrK+Josw6H35Y8oz+0DhBSB+ug/7bdANzXfWD6b1WdEgGBvmM9+YzAnJB+syz+yRBd0e0jb7VbRJsQuKNn7VZN3RrSLGP/cQ0UTJrv5/vxGELbkem3vnUfB1wTr/mm79ZAUpzQ6vS5tkxFX1S8Y3jzioSIkewl+icKFVvU9jmhLJoahlnW7OD49pyGTZFpIjv2GYBaVK4iPiJMQdsP9D115WYexV5XKKDv8Y3VnJDrIS/zyxIf1qp3ODGYg4ZP9S36uWVYjVrFr6a4tAzBixJpJP20WgReg2PiOHXKHISKcTIyvrMPFJ+Vf+B+c8iTHVJvpKiwSpUZE/pgerfFncZOau5mvfKchd3XruWuJEFQWBS5oXn1zoKPF26wtS5QWcWXQq0jLj/OR57U6HWoJlhL3BQp4X80T9QKVqs2pfzUnhlfhXiq/rXPBMycfaC+8g1HG4CvJbxjSsIZ0yz+JSjFwsMfR363rTCOhh9VaXOu4MSHyJGu4Tl2T5VYVLX/ZeyIGoPal3ygfnZO1hmUL+S9tA0BihStZ7oiTgNdCLbvtf3wzUBfRKimPrceBtoDLWE88MyAHFaqNzh1DFaBjre8OHumyMafUOk3/3WNRQsQOGS78w9CnEB/IvwwTtjADWXhcrvyjEccRC8k/TaNAghRbqQ68s7VDwO6YLj1EJgUCOr6pjt1TdWeVHymfjVbAhyH7KN5Np0A3MH9ar/9kBxDlcKr4r5xnYZaxKxhbHYKQQ/QquG8ccsCXsVo52Xul45JENP4pHhlgQXZ0qlle3YbV91Tei3tMk1DTVFv+LTsVlEC3VRr5fknn87OFe8zObONghlCKqbrfImB3Vbz7OfuWQHFGxcs4+wjmdYWF66hOzdIxAkHruDvMh1AHU3x7CDzMsvQlNXoJnxkioTckOsjPrIJg16Gu2x6MxiM1Ygx/7w6dNiDHpT8IjzyjgYYkay3+nELkE2UPDL9s47fx5yjcaj74IxATZfsZ7hliUEZAG7j+zHLRV4TufVzNVUfBQu5KKa8ZgmGXxb8pHikTgJZB+oh/+eJAxvWqKN6LIfMBZKTvuL7JIxFWtB+IT0yjQSekLijejRPwUpQauXk/8QYGxjWKrY+8VwCHpZotHl0mESY0OmirTZM0l9Q6rmlr4ZRD5zR6qXttksUnZZpYTozzhGdkf+mOLTIlVkVcS90vtmLw1rXLeY89pwQm0TjcO7xGQRZ0umjvmLb0BNP9X518jFPELahfbHv9M2EjEU4a/w0CcFfFG/3qWXNh8OJ5KtptnOLBxzT/7f1t0gGG9E4c60jmgJZkKyjrXSO2UAJ9iWjrWCaUYhEKuA8dMiTGdTsIuimW9OPg3pge2aByBKYvzm2+PWNlYiCODY8MMjDCEO8Ni7jnQZcwnn06DmAT5Xdm+dt8v3ElB6RL2E6Iw1CHJD7MjT2yMYaEzs2ri8RH9tZFzs2r6UNhp3XLSQ78pjRSR2oJu0wTMONVG774DwQwwLbwKxhrbHPgE4RLSK9NI6AiJNqJH/xWkBa1fTvdCDLCsPIk+zhbDYPRdyEaKE9sxqQmlQsM3ViSYWdSbD9ZOE2D4DfFu4l7/GMBNjSe/B1tJiAH9H7Z2p2S0UEXPc4urp025Ye0LwiP3KPQIsTaCL44InEDRM/LrgzD53CnDWio67yyxSYlG0l+uWHANvRb6f8YgxEmsS6aHq3xZ3GTmruZr3ynIecUzylvPHKRMhV6eGqN90CX1Q9Y38sBN5GQRDr5G43j8Wehz6i72OA0MlXeCb8cE/H2wX+NiktkB2bXgboJf93XC9pRibnuLFIAYmE+iw+9s5BHdHqLTf8kMBEm8A4tChnH82cVi+n+DULUgiYLuV6ZwmE2Qa0PyC9zAiHiJPu5jk2iBWNmSike3KIQVtWvjN/ccxQnM4k+SfwYooCn1W9oXx1j0EMU3hkvfDJxwwFIGd+sFiCBkywrfl/ptzTigE5dGy7D4ULFeonOfQaBZ1XvyL8Mc0Ngc/24DEuY56FHNVu5D51TpOOwOLjueIOh1jU7qU98gWexEz5Kie59ZyH34fppDzkT8JZFvmhOfMdAw8XrCH8fZEeQNMCrKW65I+FX5W+Jn3ym1BbEnigeqUOh16FayVgvNEf2EqX6uW/cUxCmAW9qXkwDVfcUO73vXefA90UPr3gPBDDA87UL2C99ktUnpZvoehwjATbkz+gOzXLFVvX5izuaNkIwgiWfKU/9A5WHdTo5T1nzEKaUr0hO+JNxB1Pdb+2YbXd0BbEOyLvcE3A2NPpMOlhBUBeF3tkODGNlq05JD+6vnSJh0yQriastcwF2VCpN/l1zgce0yujbeOeGIWKMPG0LmSb142dLac98UwGXMP/9a6hH4iYlCqlOzVFmcZO6jk27OJflZATbuW4tQ+TyEO9M6o7jUfaFD1lvu0X3UDCAqviv2SORx7EreY9IJhJnBIp8jq220IYVDimZ6yQHJoKlG3lfDaNV9hWbqUoIF4X0lBvJH2yC5HNWC/5Zq0UkQDbw74m/iQLxd2VbiAu4G95p5st5CtyyxVdlvd9tCjLC9bclmggvnaIVh5V6reYz/bQCQcsoj5zTcDeT2RqtXt3nsVeUH2n/GSLB50DKiP7M8mDT5bq9zkzGIVAT2Q9PH62S0ZYFLwm/3XJF8sZaSJ78EtXiUf/J700Xp5BiLEyMr6zDxSYVX/mvnScQtoV7qIosEqVGxLqIysmmJ7FXe0r5Xh0T5WeUzylf/fKUFgTOaV7dI4Qzxg9Yr7shN9EkVEr8Ls3XYRbFn4hf7BJANwQrvGvMkwUCtUoY6fvF5kJjBA4Jv+2SMaMAL0ovvINRxuAryW8Y0rCGdMs/iUoxcLDH0A9ND73y0XOgzzqujPO0ZmTaid7tlpRDAa1PaWuDYvW0xXoIHxxnAFOhO+hPHTLwd7HO6Wvso5DWkzkarV7YozA3wSpZnnkjwXaF/hjvmGNQB/WKiPp5UWEhM9kPak59Q2EHdE8I3z1jFRYUThkOiCPBZxDb6G9NZ0Nic40sSH+sx4G3gQq5r9ljIEaFH/lerHLlRiTLma8dNCdlA/pa7b9dEhHnVb8pDzw2wuclynkKjfdAV9WaWburRaYgNMTrqbtJI3HnsSsJf1jCoPcFGsyOrcLAgpXafagbJDN3djQ+zY2tNwF3Nc9pPj1CYXcgKni+aNMwVxAq73kbxSEEp9TarSVBNrXDh/pczpwDtGakGt1ODZJwAiVdizhL8hah1wV7yCvJ8zFnIRroTp1igGKEq8iLzEMAxvdtrk18zLP0IqHuXBqZI7HnhApZP6yKDoh0ftjOjHNhMTIJ63zO+bKhl2FqSX/c0xGXgBtZfn1mgKfEilyeLHKHNTP8WAj+nRdlJfEL6fuMEjBXVIsYGi3DFUeVSs1fLbRHYeI7fqmuzccgJ/H6aQ85EFD2dQtI/pyj0CcgmWjfe7WmMETUW1h+qSMAJwX/iXsc8gA3ZI4p/3wCVcZlun2oW+UXtoKkyrlvbZJ1EwFPSc49MkXTwAgd7n2TMGcQKz+NOkXwFKaU25lrbRK1JwV72KodE+FXYIu5joyiwbIk3f55j3KTNbdl2+k+DXPRZzH+y16dpmAWBXpM3vwToSOibG5NfN3ihCa1qjhOvXKgUxWbHNv8csDD597Yzg2yUfEn2Q0+H80iEdMgfi3+XZJVFjT+GL7sdoHXtYsp3w0HY2ADjYk4P1xXgGflX/gurfMgkhTrnG6sk6EGJfotui8lMzGDag6ovj0TZW0pzm2PDePkFoS+jCyts8BHJN9ZbysxN4FkBOtIHzkiEVbVf4xL2fcFc/RaqB8tA/GWfXQmOF80B2dn5Sp4u+ljERdhi+lKzJIBsmVaeQ8MguDHECrf6c8EMMD2ICr5fk1XFSURaimO7OO0Z2QLuG6Jw+HWtW07OZo2Q9GnEYpZ/g2jZWNmWkhKHPJxBtUKCevME0FH920fWSyoovDXRW+tD+3DxWYkPhif7VYhx2Ue2159MtCBsyxP7r5JsBF39buYzh0TkfaVPv39LKLRA0ZPye8MwuNgc/l6qF6dU5CzgQloa4wTAfIVe6lPuIKRF5EOmB6ttYeFAuq7/VoMV+VHxepp3kk3YaI1yqjfvbdldnC6aX+LxWcwMGEPmh+cIiEXZc+Lv4wCUEaMRCce2ObQhhUOKWk6dEcnYqXbCX/5YHFn5VpZ3j1mNTJECnmu2PZjI3drLz05lZAgVpT7mG/98xUltZvIHo0iwPbUa7hq3UKAYiTcT6hKMhJFtkSr2bsOg7FHtCoI72kWYrfB69nrzIdRB/JsH5msXEP0w4Zr6V5pIwF3UMoJL0wyZIaVysiKn8Yg0XIJDz6+PVJVh7WPCL+t12BWRIs5um1S0bfw2zj7XsNWAWPdWBmLeCORxyEJbS8Nc1THVO/5LnxDJUeVSsmKLbVHwFI+S+k+eYJR5xU7eLuJNgQ0hL5ov7njsDPF29h/OkE2cSRlmylv2SOB9oHviB+NgpQXBTsMjw1SAZKUayn5qnEHRreEmnm+baKVEybL6U9YEzGmVNpZPxwzhJYUq74tOjWAkPeU28i7bWLR11Fr6Z9dI2AmcItpX+nChVblXZ+NC2MGoOcRiwk/bQIB02RaSEocw2EGFQs83syCcWczPAvtfhxj4UfVz2n/mSLB50DIeE/dQ3CWxN7ZPn0DFaHjLG8qTp2iwbd1q8mvaWdF0ubrKc59Cq/o1e/IT61jJzAXDfhZm7wzQAc1G7i7jUPgNqRLvG5McsVGNZsYGiw1NyAnnkgp6i1zwaaR+lmfjFP0F1UOaJ5tEjTWtBsJbys0EwA0xP+4/53HYWbV211uXEJEF8TquYvsclE3kVq4nWsF96bWRc7NrPy3xdf1eklK6bOl11V6qU8c4oSy8AmfeDpFYNBDtvsZ7y1SiQmK+i1qHAfxJqQbDU6NI/EG5VxvbS+2YoFGZB8MzLnQYQcxGFj+fQNA9pSr2C8okWDXc72uOEzcU1B2oSvpHski8EeFi1hPGGJBpxWe2r4NkvCRo8x7mkw89iEWEWv5H3mCYQa0Tt3+fMLF55Qq+dtc08Ngc41pDK8tF4Bn5V/5P80iMJclLxxtbAOw0tVKiD55pVfx8koa7b9tA3VnZWvp26kTsIdVfmkefTMU19TaOL+bMTcRVLX6/C8sc7EnNX+IXwwCQSMQTuyteUJR1tFbaSmaZXf3AqT6qZ5pYkF3cYppD+xC8LdQK/keHBOElmVrXm07NYCQN1RfbSwtgtF30Wvoqh1TcDbwiphuLILFV2VZb+lfctJAh2XbOSvJ8zFnIRo4/knzUHZkr0jLzKNAl/eJPEn8GKNgN2ErCC8N94AnlJ4YL3zzJIbVyijKndIwlWMd/47+/fYgx6U/CP+8o3BWkBopDz0DsbNEuzm7XKM2VTN8WFhP/RNxw6EKia95YmBW1N/4TniC0Re1mn26LyUzMZJOSoievWNR9+WPKM/tRsF2hRo4XpzHpPMAuBiv/2V3kZS1m6l+qSNR9yV6vW/tk1QXBA4pz20W0PYVCm2pi2SGMkfV6nk7yWHQYyVrOB5MQ2X25Du97k2ChJdAK295G1W0QFdQKxhuWQLx5tUf/MyNV/FWNRrdRvPNU7bU6W9Z+lZDkabl0wdg2RcCVrTLGc/A=="
};
