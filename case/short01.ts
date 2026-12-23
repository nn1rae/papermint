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
