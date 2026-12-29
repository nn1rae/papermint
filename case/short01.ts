import type { CaseDefinition } from '../src/engine/types';

export const SHORT_01: CaseDefinition = {
  "isShort": true,
  "schedule": {
    "days": [
      "FRIDAY"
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
  "id": "tidemark-tills-2027",
  "title": "The Leaving Do",
  "clientOrganisation": "Pennywhistle Pier Company",
  "clientSector": "Seaside pier and arcade",
  "supplierName": "Tidemark Tills Ltd",
  "proposedService": "Tills, gift cards and remote support for 14 kiosks",
  "dataHeldSummary": "Kiosk takings, 38 staff sign-ins, and the names and emails of 9,300 gift card holders",
  "contractValueSummary": "£18,400 a year",
  "decisionDeadlineSummary": "Friday 19 March 2027, 17:00",
  "briefLeadText": "The old tills drowned in the February storm, and the new ones must be in before Easter. Tidemark sent a form, some meeting notes and a page of sign-ins from another pier. They seem nice. The last people seemed nice. You have today.",
  "managerName": "Odette Crane",
  "managerRole": "Pier Manager",
  "places": [
    {
      "id": "place-01",
      "name": "Pennywhistle Pier",
      "kindLabel": "PIER · 14 KIOSKS",
      "city": "Sallow Bay",
      "summary": "Doughnuts, slot machines and a ghost train with one ghost.",
      "tileAccent": "amber"
    },
    {
      "id": "place-02",
      "name": "Tidemark Tills",
      "kindLabel": "SUPPLIER · ONE FLOOR",
      "city": "Droitwich",
      "summary": "Above a carpet shop. Eleven people and a very good kettle.",
      "tileAccent": "ultraviolet"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "FORM-01",
      "title": "Support for Pennywhistle Pier",
      "subtitle": "Tidemark Tills · 14 kiosks",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "15 March 2027",
      "author": "Rufus Tansley",
      "respondentOrg": "Tidemark Tills Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "FORM-01 · Signature",
        "text": "These answers are true today. Rufus Tansley, Sales Director, 15 March 2027."
      },
      "rows": [
        {
          "rowId": "r01",
          "refCode": "Q1",
          "domain": "Signing in",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "FORM-01 [Q1] Question",
            "text": "What do your support staff need to sign in to a customer’s tills?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "FORM-01 [Q1] Answer",
            "text": "TWO STEPS"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "FORM-01 [Q1] Note",
            "text": "A password, then a code from a phone. There is no other way in."
          }
        },
        {
          "rowId": "r02",
          "refCode": "Q2",
          "domain": "Leavers",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "FORM-01 [Q2] Question",
            "text": "When someone leaves, when do you close their account?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "FORM-01 [Q2] Answer",
            "text": "THE SAME DAY"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "FORM-01 [Q2] Note",
            "text": "Every account is closed by 17:30 on the person’s last day. There have been no exceptions."
          }
        },
        {
          "rowId": "r03",
          "refCode": "Q3",
          "domain": "Hours",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "FORM-01 [Q3] Question",
            "text": "When does your support team work?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "FORM-01 [Q3] Answer",
            "text": "08:00 TO 18:00"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 [Q3] Note",
            "text": "Monday to Saturday. We’ll stay on for events. Tell us when the last till closes."
          }
        },
        {
          "rowId": "r04",
          "refCode": "Q4",
          "domain": "Bank cards",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "FORM-01 [Q4] Question",
            "text": "Do you keep customers’ full card numbers?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "FORM-01 [Q4] Answer",
            "text": "NO"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "FORM-01 [Q4] Note",
            "text": "The payment company holds those. We see the last four digits."
          }
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-02",
      "code": "NOTES-02",
      "title": "Monday Meeting",
      "subtitle": "Tidemark Tills, whole company",
      "categoryLabel": "MEETING NOTES",
      "date": "1 March 2027",
      "author": "Bettany Oakes",
      "meetingLocation": "The room with the kettle",
      "attendeesPin": {
        "pinId": "d02-who",
        "contextLabel": "NOTES-02 · Present",
        "text": "Rufus Tansley, Bettany Oakes, Joss Pinnock, Anwen Tuck and six others. One chair empty."
      },
      "agendaItems": [
        {
          "heading": "Goodbyes",
          "entries": [
            {
              "pinId": "d02-n01",
              "contextLabel": "NOTES-02 · Goodbyes",
              "text": "Thank you to everyone who came on Friday 26 February to see off Wilf Marchbanks after nine years on the support desk. He has already sent a photo of the narrowboat."
            },
            {
              "pinId": "d02-n02",
              "contextLabel": "NOTES-02 · Goodbyes",
              "text": "The lemon cake was Anwen’s. The other cake was nobody’s, and has been thrown away."
            }
          ]
        },
        {
          "heading": "Support desk",
          "entries": [
            {
              "pinId": "d02-n03",
              "contextLabel": "NOTES-02 · Support desk",
              "text": "Bettany and Joss will share the desk until we hire. Please be kind to them."
            },
            {
              "pinId": "d02-n04",
              "contextLabel": "NOTES-02 · Support desk",
              "text": "Cobble Bay Pier has fireworks on Saturday 13 March. Bettany will stay on until midnight in case the tills sulk."
            }
          ]
        },
        {
          "heading": "Sales",
          "entries": [
            {
              "pinId": "d02-n05",
              "contextLabel": "NOTES-02 · Sales",
              "text": "Pennywhistle Pier wants tills before Easter. Rufus has the form."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d02-a01",
          "contextLabel": "NOTES-02 · Action 1",
          "text": "Joss to draft the support desk advert. Put the bit about Saturdays nearer the top."
        },
        {
          "pinId": "d02-a02",
          "contextLabel": "NOTES-02 · Action 2",
          "text": "Everyone to stop putting teaspoons in the bin."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-03",
      "code": "LOG-03",
      "title": "Support Sign-ins",
      "subtitle": "Cobble Bay Pier, one week",
      "categoryLabel": "SIGN-IN LOG",
      "date": "15 March 2027",
      "author": "Joss Pinnock",
      "systemName": "Tidemark remote support",
      "queryWindowPin": {
        "pinId": "d03-qw",
        "contextLabel": "LOG-03 · What This Covers",
        "text": "Cobble Bay, all support sign-ins, 8–14 March 2027. Calls numbered as in the desk book."
      },
      "entries": [
        {
          "pinId": "d03-e01",
          "contextLabel": "LOG-03 · Row 01",
          "timestamp": "Mon 8 March, 09:14",
          "actor": "j.pinnock",
          "sourceIp": "192.0.2.20",
          "action": "SIGN IN",
          "target": "Kiosk 3, doughnuts",
          "outcome": "ALLOWED",
          "detail": "Password and phone code. Call 381. Printer jam."
        },
        {
          "pinId": "d03-e02",
          "contextLabel": "LOG-03 · Row 02",
          "timestamp": "Tue 9 March, 10:12",
          "actor": "w.marchbanks",
          "sourceIp": "192.0.2.20",
          "action": "APPROVE REFUND",
          "target": "Kiosk 1, tickets",
          "outcome": "ALLOWED",
          "detail": "Password and phone code. Call 386. Two family tickets, £46.00."
        },
        {
          "pinId": "d03-e03",
          "contextLabel": "LOG-03 · Row 03",
          "timestamp": "Wed 10 March, 16:30",
          "actor": "b.oakes",
          "sourceIp": "192.0.2.20",
          "action": "SIGN IN",
          "target": "Kiosk 6, candyfloss",
          "outcome": "ALLOWED",
          "detail": "Password and phone code. Call 392. Large bag up 10p."
        },
        {
          "pinId": "d03-e04",
          "contextLabel": "LOG-03 · Row 04",
          "timestamp": "Thu 11 March, 08:02",
          "actor": "j.pinnock",
          "sourceIp": "192.0.2.20",
          "action": "SIGN IN",
          "target": "Kiosk 2, arcade",
          "outcome": "REFUSED",
          "detail": "Password correct. No phone code given. Call 394."
        },
        {
          "pinId": "d03-e05",
          "contextLabel": "LOG-03 · Row 05",
          "timestamp": "Thu 11 March, 08:03",
          "actor": "j.pinnock",
          "sourceIp": "192.0.2.20",
          "action": "SIGN IN",
          "target": "Kiosk 2, arcade",
          "outcome": "ALLOWED",
          "detail": "Password and phone code. Call 394. Coin tray stuck."
        },
        {
          "pinId": "d03-e06",
          "contextLabel": "LOG-03 · Row 06",
          "timestamp": "Fri 12 March, 15:47",
          "actor": "w.marchbanks",
          "sourceIp": "192.0.2.20",
          "action": "CHANGE REFUND LIMIT",
          "target": "All kiosks",
          "outcome": "ALLOWED",
          "detail": "Password and phone code. Call 405. From £50 to £500."
        },
        {
          "pinId": "d03-e07",
          "contextLabel": "LOG-03 · Row 07",
          "timestamp": "Sat 13 March, 23:41",
          "actor": "b.oakes",
          "sourceIp": "198.51.100.7",
          "action": "SIGN IN",
          "target": "Kiosk 1, tickets",
          "outcome": "ALLOWED",
          "detail": "Password and phone code. Call 412. Till restarted."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "KIT-04",
      "title": "Equipment List",
      "subtitle": "Phones and laptops, support desk",
      "categoryLabel": "REGISTER",
      "date": "12 March 2027",
      "author": "Anwen Tuck",
      "headerNotePin": {
        "pinId": "d04-head",
        "contextLabel": "KIT-04 · Heading",
        "text": "Stock check, 12 March 2027. Names as on the issue slips. Please return chargers with phones."
      },
      "columns": [
        "Item",
        "Belongs to",
        "Where it is now"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d04-w01-c1",
              "contextLabel": "KIT-04 · Row 01 Item",
              "text": "Phone ending 552"
            },
            {
              "pinId": "d04-w01-c2",
              "contextLabel": "KIT-04 · Row 01 Belongs to",
              "text": "Bettany Oakes"
            },
            {
              "pinId": "d04-w01-c3",
              "contextLabel": "KIT-04 · Row 01 Where it is now",
              "text": "With Bettany. Blue case."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d04-w02-c1",
              "contextLabel": "KIT-04 · Row 02 Item",
              "text": "Phone ending 907"
            },
            {
              "pinId": "d04-w02-c2",
              "contextLabel": "KIT-04 · Row 02 Belongs to",
              "text": "Joss Pinnock"
            },
            {
              "pinId": "d04-w02-c3",
              "contextLabel": "KIT-04 · Row 02 Where it is now",
              "text": "With Joss. Replacement charger issued."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d04-w03-c1",
              "contextLabel": "KIT-04 · Row 03 Item",
              "text": "Phone ending 118"
            },
            {
              "pinId": "d04-w03-c2",
              "contextLabel": "KIT-04 · Row 03 Belongs to",
              "text": "Wilf Marchbanks"
            },
            {
              "pinId": "d04-w03-c3",
              "contextLabel": "KIT-04 · Row 03 Where it is now",
              "text": "Support desk drawer. Still gets the sign-in codes."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d04-w04-c1",
              "contextLabel": "KIT-04 · Row 04 Item",
              "text": "Laptop 14"
            },
            {
              "pinId": "d04-w04-c2",
              "contextLabel": "KIT-04 · Row 04 Belongs to",
              "text": "Wilf Marchbanks"
            },
            {
              "pinId": "d04-w04-c3",
              "contextLabel": "KIT-04 · Row 04 Where it is now",
              "text": "Wiped on 26 February and back in the cupboard"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-05",
      "code": "MAIL-05",
      "title": "Fireworks Night",
      "subtitle": "Cobble Bay Pier and Tidemark",
      "categoryLabel": "EMAIL",
      "date": "9 March 2027",
      "author": "Bettany Oakes",
      "messages": [
        {
          "messageId": "m01",
          "from": "Cobble Bay Pier",
          "to": "Bettany Oakes",
          "sentAt": "9 March 2027, 11:20",
          "subject": "Saturday",
          "headerPin": {
            "pinId": "d05-m01-h",
            "contextLabel": "MAIL-05 · Email 1 Heading",
            "text": "Cobble Bay Pier to Bettany Oakes, 9 March 2027, 11:20. Subject: Saturday"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m01-p01",
              "contextLabel": "MAIL-05 · Email 1, Paragraph 1",
              "text": "We open until midnight on the 13th. Last year the ticket till froze at the worst moment and a queue of four hundred people sang at us."
            },
            {
              "pinId": "d05-m01-p02",
              "contextLabel": "MAIL-05 · Email 1, Paragraph 2",
              "text": "Will someone still be on hand? We’ve found the pink ticket books."
            }
          ],
          "signature": "Cobble Bay Pier office"
        },
        {
          "messageId": "m02",
          "from": "Bettany Oakes",
          "to": "Cobble Bay Pier",
          "sentAt": "9 March 2027, 11:32",
          "subject": "RE: Saturday",
          "headerPin": {
            "pinId": "d05-m02-h",
            "contextLabel": "MAIL-05 · Email 2 Heading",
            "text": "Bettany Oakes to Cobble Bay Pier, 9 March 2027, 11:32. Subject: RE: Saturday"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m02-p01",
              "contextLabel": "MAIL-05 · Email 2, Paragraph 1",
              "text": "Keep the books under the counter. I’ll be at home with the laptop open until midnight. If the ticket till freezes, ring me and I’ll restart it from here."
            }
          ],
          "signature": "Bettany, support desk"
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Equipment list",
      "providerName": "Tidemark, office",
      "description": "Who signed for the kit and where it is now.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Emails about fireworks night",
      "providerName": "Cobble Bay Pier",
      "description": "What was agreed for Saturday 13 March.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Bettany Oakes",
      "role": "Support Desk",
      "organisation": "Tidemark Tills Ltd",
      "location": "Droitwich",
      "look": { "skin": 1, "hair": "bob", "tone": "auburn", "top": "polo", "colour": "mint", "extra": "headset" },
      "bio": "Answers the phone, fixes the tills and writes the meeting notes.",
      "openingLine": "Hello. If this is about the singing, I have heard it.",
      "defaultPinReaction": "Sorry, I’ve got a pier on the other line. Is there something there I can fix?",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "d05-m02-h",
          "d05-m02-p01"
        ],
        "reaction": "That’s mine. I type as they talk. Shout if I’ve missed a word."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Who can approve a refund?",
          "response": "On my screen “Approve” is grey. Same for Joss. Only Wilf’s account can do it, so we use his.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Bettany Oakes on Refunds"
        },
        {
          "id": "p01-q02",
          "prompt": "Were you working late on Saturday 13 March?",
          "response": "Until midnight, at my kitchen table. It was fireworks night at Cobble Bay, and the ticket till froze at twenty to twelve. I restarted it.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Bettany Oakes on Saturday Night"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d03-e02",
            "d03-e06",
            "d02-n01",
            "d01-r02-a",
            "d01-r02-c",
            "d04-w03-c3"
          ],
          "reaction": "Tuesday was me. Two family tickets. Friday was Joss. Wilf’s on a canal. We get the codes off his phone in the drawer. I’ve put it on Rufus’s list twice.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Bettany Oakes shown Wilf’s Account",
          "early": {
            "questionId": "p01-q01",
            "reaction": "Rufus does the paperwork when he gets round to it. Have you got somebody waiting at a till?",
            "reactionPinId": "p01-r01-pin2",
            "reactionContextLabel": "INT · Bettany Oakes shown the Leaver"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-e07",
            "d05-m02-p01",
            "d02-n04"
          ],
          "reaction": "Call 412. Me, in my dressing gown. They rang as arranged. I could hear them tearing the pink tickets out while I got the till going.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Bettany Oakes shown the Late Sign-in"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that support staff always need a password and a phone code."
      },
      {
        "id": "c-02",
        "text": "The supplier says that it closes a leaver’s account on the same day, with no exceptions."
      },
      {
        "id": "c-03",
        "text": "The supplier says that its support team works from 08:00 to 18:00."
      },
      {
        "id": "c-04",
        "text": "The supplier says that it does not keep full card numbers."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A former employee’s account was used on two days after they had left."
      },
      {
        "id": "e-02",
        "text": "A support sign-in was allowed with a password and no phone code."
      },
      {
        "id": "e-03",
        "text": "Someone signed in to a customer’s till late on a Saturday night, and nobody can explain it."
      },
      {
        "id": "e-04",
        "text": "Full card numbers can be read in the support sign-in log."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Refunds can be approved, and limits raised, under the name of someone who is not there to answer for it."
      },
      {
        "id": "m-02",
        "text": "A stolen password would be enough to take over the tills."
      },
      {
        "id": "m-03",
        "text": "A stranger may have been inside the tills while the pier was busy."
      },
      {
        "id": "m-04",
        "text": "A break-in at the supplier would expose customers’ bank cards."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Every support sign-in needs a phone code, shown to us with a refused attempt, before any kiosk goes live."
    },
    {
      "id": "k-02",
      "text": "Nobody at the support desk can sign in after 22:00, and Tidemark shows that the block works before any kiosk goes live."
    },
    {
      "id": "k-03",
      "text": "Refunds are approved only by named people who still work at Tidemark, shown to us on the approval screen before any kiosk goes live."
    },
    {
      "id": "k-04",
      "text": "The account of anyone who has left is closed, and their phone gets no more codes, before any kiosk goes live."
    },
    {
      "id": "k-05",
      "text": "Tidemark sends us its list of open accounts every month, checked against its staff list, starting before any kiosk goes live."
    },
    {
      "id": "k-06",
      "text": "Tidemark takes reasonable care over who can use its systems, and looks at this again from time to time."
    }
  ],
  "encodedSolution": "dd1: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"
};
