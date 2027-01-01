import type { CaseDefinition } from '../src/engine/types';

export const SHORT_02: CaseDefinition = {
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
      "title": "Cameras in the Suites",
      "subtitle": "Whiskerlight’s reply to the Marmalade",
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
            "text": "Access is limited to one suite per owner for the booked dates. Update the booking on transfer."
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
            "text": "Most owners access the service from abroad."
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
              "text": "Thank you for the tour. Suite 9 has the best light. In 12 we’ll need the longer bracket. The Persian can reach the short one."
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
              "text": "Long brackets throughout, please. We cannot guarantee the Persian the same room twice. You shall hear on Friday."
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
          "detail": "Stay 5 to 11 April. UK. 4 min."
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
          "detail": "Booking for Suite 3."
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
          "detail": "Stay 7 to 10 April. UK. 11 min."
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
          "detail": "Recordings over 30 days old deleted. “Keepers” skipped (1,406 recordings)."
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
          "detail": "Stay 3 to 12 April. Portugal. 51 min."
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
      "title": "March Storage Bill",
      "subtitle": "Leicester data centre to Whiskerlight",
      "categoryLabel": "INVOICE",
      "date": "1 April 2027",
      "author": "Soar Valley Hosting",
      "headerNotePin": {
        "pinId": "d04-head",
        "contextLabel": "BILL-04 · Heading",
        "text": "SV-3148. Usage measured 31 March 2027, all in Leicester. 4.5p per GB, rounded per line. Total £137.30."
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
        "text": "Biscuit, tabby, aged 14. Owner 0402. One blue blanket, to go home with him."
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
              "text": "Overnight viewing agreed. Please leave the basket where it is. They like to see him breathing."
            }
          ]
        },
        {
          "heading": "Food",
          "entries": [
            {
              "pinId": "d05-n03",
              "contextLabel": "CARD-05 · Food",
              "text": "Chicken, warm. Initial the feeding chart. Biscuit will pretend not to have been fed."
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
      "look": { "skin": 1, "hair": "waves", "tone": "blond", "top": "cardigan", "colour": "pink", "extra": "flower" },
      "bio": "Looks after customers and chooses the clips.",
      "openingLine": "Hello! Ignore the tail. He does this on every call.",
      "defaultPinReaction": "I’d have to get Hollis on the call for that. Shall I see if the little light’s green?",
      "ownWork": {
        "sourceOrPinIds": [
          "d02-m01-h",
          "d02-m01-p01",
          "d02-m01-p02",
          "d02-m01-p03",
          "d02-m01-p04"
        ],
        "reaction": "That’s my follow-up. I always send it the same day, while I can still put names to faces."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Where do you find the clips you send out?",
          "response": "Keepers. We all drag the funny ones into that folder. The nightly job passes it by, so some go back years. I can usually find you one in the right breed.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Clementine Frobisher on the Clips"
        },
        {
          "id": "p01-q02",
          "prompt": "Did anyone ask the night porter about the sausage clip?",
          "response": "I don’t think so. He says “Madam” three times, just a bit more politely each time. I always let it run to the third one. Should we have asked?",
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
          "reaction": "Oh. Thirty days. I wonder if Hollis knows about Keepers. It started as a joke on the sales desk.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Clementine Frobisher shown the Thirty Days",
          "early": {
            "questionId": "p01-q01",
            "reaction": "Hollis does that side of things. I do the demonstrations. Have you got a cat? I can show you one very like it.",
            "reactionPinId": "p01-r01-pin2",
            "reactionContextLabel": "INT · Clementine Frobisher shown the Recordings"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-e05"
          ],
          "reaction": "Portugal? Someone on holiday, I expect. People ring from the beach because the picture’s frozen. I ask them to watch for an ear to twitch.",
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
