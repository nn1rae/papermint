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
      "title": "Supplier Answers",
      "subtitle": "Filled in by Tidemark Tills",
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
            "text": "Monday to Saturday. We stay later when a customer has an event."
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
          "text": "Joss to write the advert for the support desk job."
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
        "text": "Every support sign-in to the Cobble Bay tills, Monday 8 to Sunday 14 March 2027."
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
          "detail": "Password and phone code. Printer jam."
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
          "detail": "Password and phone code. £64.00."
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
          "detail": "Password and phone code. Price change."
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
          "detail": "Password correct. No phone code given."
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
          "detail": "Password and phone code. Coin tray stuck."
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
          "detail": "Password and phone code. From £50 to £500."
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
          "detail": "Password and phone code. Till restarted."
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
        "text": "Who has what, checked on 12 March 2027."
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
              "text": "With Bettany"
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
              "text": "With Joss"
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
              "text": "Could someone be on hand?"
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
              "text": "I will be at home with the laptop open until midnight. If the ticket till freezes, ring me and I will restart it from here."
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
      "description": "Which phone and laptop belongs to whom.",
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
      "tileAccent": "mint",
      "portraitVariant": 2,
      "bio": "Answers the phone, fixes the tills and writes the meeting notes.",
      "openingLine": "Hello. If this is about the singing, I have heard it.",
      "defaultPinReaction": "That looks normal to me. Ask me about something that is broken.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Who can approve a refund?",
          "response": "Only Wilf’s account can. Nobody ever gave Joss or me the right to do it. So when a customer needs one, we use his.",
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
          "reaction": "Oh. Yes. Wilf is on a canal. That was me on the Tuesday and Joss on the Friday. His phone is in the drawer for the codes. We did ask Rufus to sort it out.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Bettany Oakes shown Wilf’s Account"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-e07",
            "d05-m02-p01",
            "d02-n04"
          ],
          "reaction": "That was me, in my dressing gown. The pier knew I was there.",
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
