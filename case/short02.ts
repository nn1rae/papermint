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
