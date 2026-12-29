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
