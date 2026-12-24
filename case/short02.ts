import type { CaseDefinition } from '../src/engine/types';

export const SHORT_02: CaseDefinition = {
  "isShort": true,
  "isFunny": true,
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
  "id": "whiskerlight-suites-2027",
  "title": "The Sausage Incident",
  "clientOrganisation": "The Marmalade Cat Hotel",
  "clientSector": "Boarding for cats of independent means",
  "supplierName": "Whiskerlight Ltd",
  "proposedService": "A camera with sound in each of 22 suites, so that owners can watch their cats",
  "dataHeldSummary": "Video and sound from 22 suites where staff work, and the holiday dates of 1,150 owners",
  "contractValueSummary": "£6,900 a year",
  "decisionDeadlineSummary": "Friday 16 April 2027, 17:00",
  "briefLeadText": "Owners like to look in on their cats from the beach. The cats have expressed no view. Whiskerlight will put a camera in every suite, and it says each recording is gone in thirty days. My staff work in those rooms and they sing. Yes or no by five, please.",
  "managerName": "Percival Loame",
  "managerRole": "Proprietor",
  "places": [
    {
      "id": "place-01",
      "name": "The Marmalade",
      "kindLabel": "CAT HOTEL · 22 SUITES",
      "city": "Little Wenning",
      "summary": "Heated floors. Room service. No dogs, not even in paintings.",
      "tileAccent": "coral"
    },
    {
      "id": "place-02",
      "name": "Tabbington Lodge",
      "kindLabel": "ANOTHER CUSTOMER",
      "city": "Nether Tabbington",
      "summary": "Has had the cameras for three years. Has a night porter.",
      "tileAccent": "mint"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "FORM-01",
      "title": "Supplier Answers",
      "subtitle": "Filled in by Whiskerlight",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "12 April 2027",
      "author": "Hollis Verity",
      "respondentOrg": "Whiskerlight Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "FORM-01 · Signature",
        "text": "I have checked these answers myself. Hollis Verity, Director, 12 April 2027."
      },
      "rows": [
        {
          "rowId": "r01",
          "refCode": "Q1",
          "domain": "Who can watch",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "FORM-01 [Q1] Question",
            "text": "Can an owner see any suite but their own cat’s?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "FORM-01 [Q1] Answer",
            "text": "NO"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "FORM-01 [Q1] Note",
            "text": "Each owner gets one suite, for the dates of the stay."
          }
        },
        {
          "rowId": "r02",
          "refCode": "Q2",
          "domain": "How long",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "FORM-01 [Q2] Question",
            "text": "How long do you keep recordings?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "FORM-01 [Q2] Answer",
            "text": "30 DAYS"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "FORM-01 [Q2] Note",
            "text": "Every recording, with its sound, is deleted after 30 days. Nothing is kept for any other use."
          }
        },
        {
          "rowId": "r03",
          "refCode": "Q3",
          "domain": "Where",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "FORM-01 [Q3] Question",
            "text": "Where are the recordings held?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "FORM-01 [Q3] Answer",
            "text": "LEICESTER"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 [Q3] Note",
            "text": "One data centre. There are no copies outside the UK."
          }
        },
        {
          "rowId": "r04",
          "refCode": "Q4",
          "domain": "Abroad",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "FORM-01 [Q4] Question",
            "text": "Do you warn the hotel when someone watches from abroad?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "FORM-01 [Q4] Answer",
            "text": "NO"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "FORM-01 [Q4] Note",
            "text": "Most owners are abroad. That is rather the point."
          }
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-02",
      "code": "MAIL-02",
      "title": "Lovely to Meet You All",
      "subtitle": "Whiskerlight to the Marmalade",
      "categoryLabel": "EMAIL",
      "date": "13 April 2027",
      "author": "Clementine Frobisher",
      "messages": [
        {
          "messageId": "m01",
          "from": "Clementine Frobisher, Whiskerlight",
          "to": "Percival Loame",
          "sentAt": "13 April 2027, 14:05",
          "subject": "Lovely to meet you all",
          "headerPin": {
            "pinId": "d02-m01-h",
            "contextLabel": "MAIL-02 · Email 1 Heading",
            "text": "Clementine Frobisher, Whiskerlight to Percival Loame, 13 April 2027, 14:05. Subject: Lovely to meet you all"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m01-p01",
              "contextLabel": "MAIL-02 · Email 1, Paragraph 1",
              "text": "Thank you for the tour. Suite 9 has the best light, and I think the Persian in Suite 12 would like my job."
            },
            {
              "pinId": "d02-m01-p02",
              "contextLabel": "MAIL-02 · Email 1, Paragraph 2",
              "text": "As promised, here is the clip that everyone asks us for. It is Duchess at Tabbington Lodge, taking a whole sausage off the night porter’s plate. Turn the sound up. You can hear him reasoning with her."
            },
            {
              "pinId": "d02-m01-p03",
              "contextLabel": "MAIL-02 · Email 1, Paragraph 3",
              "text": "She was only there for the August bank holiday, and she is still our most famous guest."
            },
            {
              "pinId": "d02-m01-p04",
              "contextLabel": "MAIL-02 · Email 1, Paragraph 4",
              "text": "If you sign by Friday I can take ten per cent off the first year."
            }
          ],
          "signature": "Clementine Frobisher, Customer Delight"
        },
        {
          "messageId": "m02",
          "from": "Percival Loame",
          "to": "Clementine Frobisher, Whiskerlight",
          "sentAt": "13 April 2027, 15:40",
          "subject": "RE: Lovely to meet you all",
          "headerPin": {
            "pinId": "d02-m02-h",
            "contextLabel": "MAIL-02 · Email 2 Heading",
            "text": "Percival Loame to Clementine Frobisher, Whiskerlight, 13 April 2027, 15:40. Subject: RE: Lovely to meet you all"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m02-p01",
              "contextLabel": "MAIL-02 · Email 2, Paragraph 1",
              "text": "Thank you. I have watched it several times. The porter has my sympathy."
            },
            {
              "pinId": "d02-m02-p02",
              "contextLabel": "MAIL-02 · Email 2, Paragraph 2",
              "text": "I will have an answer for you on Friday."
            }
          ],
          "signature": "P. Loame"
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-03",
      "code": "LOG-03",
      "title": "One Night at Tabbington Lodge",
      "subtitle": "Sample sent by Whiskerlight",
      "categoryLabel": "SYSTEM LOG",
      "date": "9 April 2027",
      "author": "Hollis Verity",
      "systemName": "Whiskerlight cameras",
      "queryWindowPin": {
        "pinId": "d03-qw",
        "contextLabel": "LOG-03 · What This Covers",
        "text": "Tabbington Lodge, from 20:00 on Thursday 8 April to 08:00 on Friday 9 April 2027."
      },
      "entries": [
        {
          "pinId": "d03-e01",
          "contextLabel": "LOG-03 · Row 01",
          "timestamp": "Thu 8 April, 20:16",
          "actor": "owner 0417",
          "sourceIp": "192.0.2.61",
          "action": "WATCH",
          "target": "Suite 7",
          "outcome": "ALLOWED",
          "detail": "Stay 5 to 11 April. Four minutes."
        },
        {
          "pinId": "d03-e02",
          "contextLabel": "LOG-03 · Row 02",
          "timestamp": "Thu 8 April, 21:02",
          "actor": "owner 0388",
          "sourceIp": "192.0.2.85",
          "action": "WATCH",
          "target": "Suite 2",
          "outcome": "REFUSED",
          "detail": "This owner’s cat is in Suite 3."
        },
        {
          "pinId": "d03-e03",
          "contextLabel": "LOG-03 · Row 03",
          "timestamp": "Thu 8 April, 21:03",
          "actor": "owner 0388",
          "sourceIp": "192.0.2.85",
          "action": "WATCH",
          "target": "Suite 3",
          "outcome": "ALLOWED",
          "detail": "Stay 7 to 10 April. Eleven minutes."
        },
        {
          "pinId": "d03-e04",
          "contextLabel": "LOG-03 · Row 04",
          "timestamp": "Fri 9 April, 02:00",
          "actor": "nightly job",
          "sourceIp": "local",
          "action": "DELETE",
          "target": "All suites",
          "outcome": "DONE",
          "detail": "Older than 30 days: deleted. Folder “Keepers”: 1,406 recordings, skipped."
        },
        {
          "pinId": "d03-e05",
          "contextLabel": "LOG-03 · Row 05",
          "timestamp": "Fri 9 April, 03:12",
          "actor": "owner 0402",
          "sourceIp": "203.0.113.90",
          "action": "WATCH",
          "target": "Suite 4",
          "outcome": "ALLOWED",
          "detail": "Stay 3 to 12 April. Country: Portugal. Fifty-one minutes."
        },
        {
          "pinId": "d03-e06",
          "contextLabel": "LOG-03 · Row 06",
          "timestamp": "Fri 9 April, 07:30",
          "actor": "night porter",
          "sourceIp": "192.0.2.10",
          "action": "SIGN OUT",
          "target": "Front desk",
          "outcome": "DONE",
          "detail": "End of shift."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "BILL-04",
      "title": "Storage Bill",
      "subtitle": "Leicester data centre to Whiskerlight",
      "categoryLabel": "INVOICE",
      "date": "1 April 2027",
      "author": "Soar Valley Hosting",
      "headerNotePin": {
        "pinId": "d04-head",
        "contextLabel": "BILL-04 · Heading",
        "text": "Space used in March 2027. All of it in Leicester."
      },
      "columns": [
        "Folder",
        "Space used",
        "Oldest file",
        "Charge"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d04-w01-c1",
              "contextLabel": "BILL-04 · Row 01 Folder",
              "text": "Suites"
            },
            {
              "pinId": "d04-w01-c2",
              "contextLabel": "BILL-04 · Row 01 Space used",
              "text": "2,140 GB"
            },
            {
              "pinId": "d04-w01-c3",
              "contextLabel": "BILL-04 · Row 01 Oldest file",
              "text": "2 March 2027"
            },
            {
              "pinId": "d04-w01-c4",
              "contextLabel": "BILL-04 · Row 01 Charge",
              "text": "£96.30"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d04-w02-c1",
              "contextLabel": "BILL-04 · Row 02 Folder",
              "text": "Keepers"
            },
            {
              "pinId": "d04-w02-c2",
              "contextLabel": "BILL-04 · Row 02 Space used",
              "text": "910 GB"
            },
            {
              "pinId": "d04-w02-c3",
              "contextLabel": "BILL-04 · Row 02 Oldest file",
              "text": "2 June 2024"
            },
            {
              "pinId": "d04-w02-c4",
              "contextLabel": "BILL-04 · Row 02 Charge",
              "text": "£40.95"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d04-w03-c1",
              "contextLabel": "BILL-04 · Row 03 Folder",
              "text": "Settings"
            },
            {
              "pinId": "d04-w03-c2",
              "contextLabel": "BILL-04 · Row 03 Space used",
              "text": "1 GB"
            },
            {
              "pinId": "d04-w03-c3",
              "contextLabel": "BILL-04 · Row 03 Oldest file",
              "text": "14 May 2024"
            },
            {
              "pinId": "d04-w03-c4",
              "contextLabel": "BILL-04 · Row 03 Charge",
              "text": "£0.05"
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-05",
      "code": "CARD-05",
      "title": "Guest Card, Suite 4",
      "subtitle": "Tabbington Lodge",
      "categoryLabel": "BOOKING NOTES",
      "date": "3 April 2027",
      "author": "Front desk",
      "meetingLocation": "Tabbington Lodge front desk",
      "attendeesPin": {
        "pinId": "d05-who",
        "contextLabel": "CARD-05 · Present",
        "text": "Biscuit, tabby, aged 14. Owner number 0402."
      },
      "agendaItems": [
        {
          "heading": "Stay",
          "entries": [
            {
              "pinId": "d05-n01",
              "contextLabel": "CARD-05 · Stay",
              "text": "3 to 12 April. The owner is at a wedding in Lisbon and does not sleep well when Biscuit is away."
            },
            {
              "pinId": "d05-n02",
              "contextLabel": "CARD-05 · Stay",
              "text": "The owner has asked if they may leave the camera on through the night. We said yes."
            }
          ]
        },
        {
          "heading": "Food",
          "entries": [
            {
              "pinId": "d05-n03",
              "contextLabel": "CARD-05 · Food",
              "text": "Chicken, warm. Biscuit will pretend not to have been fed."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-a01",
          "contextLabel": "CARD-05 · Action 1",
          "text": "Ring the owner if Biscuit misses two meals."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Storage bill for March",
      "providerName": "Whiskerlight, accounts",
      "description": "What the Leicester data centre charged for.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Guest card for Suite 4",
      "providerName": "Tabbington Lodge",
      "description": "Who was staying there on 9 April.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Clementine Frobisher",
      "role": "Customer Delight",
      "organisation": "Whiskerlight Ltd",
      "location": "By video, with a cat",
      "tileAccent": "amber",
      "portraitVariant": 4,
      "bio": "Looks after customers and chooses the clips.",
      "openingLine": "Hello! Ignore the tail. He does this on every call.",
      "defaultPinReaction": "I would have to ask Hollis about that one. I mostly do the nice bits.",
      "ownWork": {
        "sourceOrPinIds": [
          "d02-m01-h",
          "d02-m01-p01",
          "d02-m01-p02",
          "d02-m01-p03",
          "d02-m01-p04"
        ],
        "reaction": "Oh, I wrote that! It is one of the nice bits. I have nothing to add."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Where do you find the clips you send out?",
          "response": "There is a folder called Keepers. If any of us sees something funny, we drag it in, and the nightly job leaves it alone. Some of them are years old.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Clementine Frobisher on the Clips"
        },
        {
          "id": "p01-q02",
          "prompt": "Did anyone ask the night porter about the sausage clip?",
          "response": "I do not think so. He is very good in it. Should we have?",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Clementine Frobisher on the Night Porter"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d02-m01-p02",
            "d02-m01-p03",
            "d03-e04",
            "d01-r02-a",
            "d01-r02-c",
            "d04-w02-c1",
            "d04-w02-c3"
          ],
          "reaction": "Oh. Thirty days. Yes, I see. Hollis may not know about the folder. It started as a joke.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Clementine Frobisher shown the Thirty Days"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-e05"
          ],
          "reaction": "Portugal is just someone on holiday. We get beaches, mostly. One owner watches from a submarine.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Clementine Frobisher shown the Night Viewer"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that an owner can see only their own cat’s suite."
      },
      {
        "id": "c-02",
        "text": "The supplier says that every recording is deleted after 30 days and kept for no other use."
      },
      {
        "id": "c-03",
        "text": "The supplier says that all recordings stay in one UK data centre."
      },
      {
        "id": "c-04",
        "text": "The supplier says that it does not warn the hotel when someone watches from abroad."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "An owner was allowed to watch another cat’s suite."
      },
      {
        "id": "e-02",
        "text": "The supplier keeps a folder of old recordings that the nightly job never deletes, and shows clips from it."
      },
      {
        "id": "e-03",
        "text": "Recordings are copied to a data centre in Portugal."
      },
      {
        "id": "e-04",
        "text": "A stranger in Portugal watched a suite for most of an hour in the night."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Staff and guests can be recorded, kept for years and shown to strangers, and nobody will tell them."
      },
      {
        "id": "m-02",
        "text": "An owner could learn whose house is empty from someone else’s camera."
      },
      {
        "id": "m-03",
        "text": "Recordings of staff would leave the UK without the proper safeguards."
      },
      {
        "id": "m-04",
        "text": "Someone outside the hotel could be learning when the rooms are unattended."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Each owner can see only their own cat’s suite, tested with three owners before any camera is switched on."
    },
    {
      "id": "k-02",
      "text": "No recording from the hotel is shown to anybody else without written consent from everyone in it, starting on the first day."
    },
    {
      "id": "k-03",
      "text": "Staff are told in writing what is recorded, and sound stays off until we have agreed each use of it."
    },
    {
      "id": "k-04",
      "text": "The nightly deletion covers every folder, shown to us on the server, before any camera is switched on."
    },
    {
      "id": "k-05",
      "text": "Viewing from outside the UK is blocked, and tested from abroad, before any camera is switched on."
    },
    {
      "id": "k-06",
      "text": "Whiskerlight keeps recordings for no longer than it feels is necessary, and reviews this each year."
    }
  ],
  "encodedSolution": "dd1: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"
};
