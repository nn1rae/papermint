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
            "text": "One suite per owner, for the dates booked. Move the booking when you move the cat."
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
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G5TcGOECzk/DAPB9/S7LB/tQnSHVRvYip3CxaF3PW+Oju3jBYZl6xi7LRJVFiRLea9IIsG3hIqIzxgHY0HTnEkNuokG4zZFW+0KKUNwN0T7uH9sExGmxQ69mg2VpyGTqUq4n28TZUKh2x1aaDbk0jWrCL7Ns6Dnl5tJDun1cyTQZP9tKqkHpSdl+ol/LYEQBtUouMvI5vESQF89ja8Vx+b29Xq5D92TRdKBq+mOvJY1MkS6WO9c4oSy8At/OXuUIJSDcAu4Hw9ioce0K4g++DZURLbPzYr986E1FP1PCRoyEtFHBBm5KyhXAxUh+NrKyPfkAkHLee+vogAHk3x/WQy9giNn1KotKlkAsPYlikjOyKYgB/RqmL6McnVlYg3/Hw/dowHT4Wo5rgzj8SaVLt3+fMLF5wTKiItcMoc1M91oqL/Mc8UmJYrZ3t0TkDdFX/kurNNwYtUKCT55pVahM7obnVoJRwGnlUt5T/2SMOZW2jg/vROk8mC52L/b4JMANMT/uE994yFW0SsYWx3yoIb1anjL7ROxl7TOKUn7RYYygqWqycstc+Bn1Ws9Hlz2ELbkfokfLLNQpwArn3nfBWAA47VrfS/8RxUDQUuIHxwDwSUE2/h+LSa08gd9P3maIpcFtjGKWZ4tQ3CjZGrZKh2S8OZVuwzevAIQo6JdzlmcCKOgx8EqWV8cZ4An4MspXtxywPe0a+0qn8NlofIJDn9uPNIwx3GvCd58x2GHgBqIymzCcKNF65iufHLjYXMcOFxLmOegd9d7uC6pRrTkBTq4/hxDsHLQnhxKuSVzpQNqqu26rde1owXryctoB/Qy0do5Th2jEDf0ySkPWjQ2NVHnGgwOvdIwJ8V5GSs5ZjBXBF79ivlmFeeVyss5KgEi1fKF/yyb/EYE0/WfTdrsVxTitQ+My5zn40OQC/7oO8VgoLb0u3nLSKfSVwX6KH5NMzD2VAqtT+3TAGIl/A9oKuZDgeYVegkvnRNVhxXqmSod4gFm1M9N6siTEDYyWT8ZnAijUNdlf2meySMxNhWOGH8NRiCXBbuZTsx2IPBTaetfmmwGALfUOinPfxMlM2A6WQ5Y94TDYB/pn8zBNyAHKNv8j/kmpfewDu3+iGY04tA7vWsIUzRDwRucWxmGs/UjK8upfj1jMCeVC82qyTBQ8hfraQ4dJ4TV9FsI//uEd5GUEKqIf2xnYRP1G0n+GMJwhzS6eMvtsjXH1dp9q3pldid34boJn83XAXfVS/le3YbV9xS7yWtNk0DDVSteSHtUWG6oJR+IT52TwXOFm/zOjVcUR/BKXW/tM8B2Ff//fS7WYuFGEV4sWyk3AIf1+FhfKdfDkqWuTescxlVjgLn7KS3No3A3ZTopnw3HpMM3iphL/IKw92QKGFqd8tGFYg2/70+ZsjWHRZvJv3ynYSbU2tmuKCAxtxXbmb5ox6Xwdw34uG/9F4QzoE78S4xDQPblO7j+zPLVovQeWOoMlZZgI0oYOfoIJwEn9c/8iik2BDcVaoq+zNdldHC7HSrvtEIEUJSerAtJAyQCsfr8ajgSJSPXvuyvvMPRBoW6OOn7xeNT4ob6qdssUkEGBZsZSswygTagK7lvvaL0lhSrvi06RfAUp0TryX5cR/FHFatMzoz38tZ02ukf/PaRxxGtDhn7pkAA5sXfLEoI1mVjRM4JqjzCkXel2xpPiLb0BzOMf1hdLDPhUiQrOC7N02WyEd48291isGV1C+3rPuYApGYp3mtLuWMhF8FPzd4ohnXH4R8NL2yyZcOA+s2aSPKyZBfceNhLn/dFBzSK+e+dgwGGhOscS4ih0YaFGsm/bTWHZQJKWziKLZPA9/UbfY/99sFWla5o3u2D0OeQm2g/T2V2IWQwq6wvvePwA/W7aC/ow1CXoGpIfy0CgOJxe/p9rxVHJmeFKnntzXIg1zTL+H6YN7XVJKrd75wi8dNUGy94G9XgoNO1awm/jXfxt2FqWE5IE5D25N/oPsz2kBal+W9oa+IC8VYV381tGfMRR/QeyH89ArQklLs5jv3XURcjnG/JOExDQWOFeumezGeB9/DICR7c8uRj5gpZmp2ysdHifc7qTg1CBYYFOxk/7BdhVjRLLf4sckG2BI/JvwwTVkFznZg5m7wz4Gc0L/waiWNQ14UvPG4N0qVGRI6Yb230ZgUDa2pY7s3HIZflrynvndKARzE+aD5tp0DHJQuoz/9lp+V1BCvsL31DAZfFf4lfDCYQd2Sq7I98BjXF1dp9qGvEJjYXgbtZnhljYWflWzlazANV9xTbqVuI0rAGFK+uWcpVkARjtDtpa2xDcXdhaiie/VfxJtCK2A/90nEmdIxb3Qgg9qPEZogNbj3isLNkGpk/LQKANkHrCM6Mh1EXI5xvyThMg+QnNXpoS/3DdWfUOvhvrUYhx2VaPc4MFiEwVz3vLh7t4mVDJXvpuyzD4QeAGxmunSJBs0XrSG4M4+NhE1l5CF98Z4GnlH/5vsljgfIVSsg+aGfAlQEOuT49ZFdjE7pbiW8ZpoLWsdu5y0i24nQA7kzqrKPRlwTPfYuJBadgNdB7SM/ZI7GXFHrJPijCcTcEviuPHGOQluVK7al6cQY2x4XqfY+9hwC3pd9pzj0y8WaEXq0rbfOQV0Vr/ysLxWDQdLQ6qG39QsUCJt84+skWtEXwT8hujQKAFnXub6np4gOVk4Y/CSoIx/HSYE7rytnSMaeFK1g/3dPA10dImyuNPEPhA4AuLArZIvF2IMtoDrxSoBcFPtiOHQKwhWPMf5pOnaNpqSr6Pf4c0/BWkN4Zvz0CEQcw2ogfCCKWISKZnEvvPHeB1hXrqAuMEwHyFAq8bjiCkRaVigm+WaX31QG625me3Wchd+W/Kb+cQgBSFRqZaozTgIeVn7wOeLHzIAS1iwi/bVFR9xRqqZ/d9jW0Rd4IH6lndeXnbz2NrxRH5wZl7gwrD5PhoyV6Gf6dNtX2lMrd7n2DUdcAD2tIG1WwUefkaIm/j5OwE6DIrO5ZFuS3AY79nsnmVXZgqHvoLndWcYIBTwkqCMfx0mA+7No9t2USVb5N6+9HlAfy7D/JbKyy8Ld1z0yr39Lxh0XuHRrJ56SGpGpJntlREPHyfVt7aq2iwcMkGxjLLKMxd5UqSbqoIqG3dMqZrwgi5+FjnFxIn61ngFd0P/m/aWAhloVbrGsYZ+IGVZ6Yf31lMzBzi2oYismi8rPB2kneTVJQJ1HfyZqswxDnNEuIf0slZ0VR4IupLowDkGem2vn+XEHgJwSKaB6t0iEnoX7tiXoVdiZWhXp7n+wjUNfFmimPrEY0UkUK2U8c4oSzkAufeAtXELGElHu5373TocfFO1zruDCw5nCL2V4Nk7FHEa0vzQoCwrDyJMupPpnyEQeUSgha2fJwxsHrua8swnETo10v6Zy957EX1X9pX+0TBWfliphO1EwvFtFL6J4MEnCVhz5P/hqt0tFHZTot/x2ThRbkThmuvSPBdxSfyI+8Z6dR8/xIGOu8s2UncQu5PhmHE4aUT/ju3cOxgtX6ibotNYYBkksOqU7JgmHnFL8prz1yMTZB+nwuvfOQhuSPWF9bNAMAJUBvuD9tZ2E35c+Jfix2EHcFTinPbRbQ9mQKye1qdfN2ZvG62e9JYnF3tUs9H/1SAZYAKpjPGNNQc1VrLz06JYCwc1APTQ9dEsF1lRsIXv0is0Z0uxmeDZJxFnXpSp0oMsL1tmUaCT88s9CjZCpYbv2iJCfFa1mbzBMEJyN9ewlMzPOAl9VvaE99d4F39ftoTt1WIAd1m+meXTbFoiO9W35+XWMhl8TzJ/C8t2E2lStdLtzCcJeg2/hfzSemUbP8CXyu/KOQY2WLrS8Nc1TG9Oq8qixyxUeVSogaLSUzMUPqDqle3Mcht5UbbWtuUkBCFPo4340jFNa0G6wu25RnwTBEi+wv7bOh16VviX48lhEmtHpI6ylCwSbRW2kpOqEHRlZFWtjLLTMQx7VK/R/8A4X2hN5ty4jzkRZUe54pa0dAsEf0usm/neLFAibfO46cR/LWdNrpH/z2kTbVbS9oL3LTlbZ1WigvnaNlh3X6jB9dcjQmZXs4XoxSxCcDnRsJTL3D4QaxKzhvrAIVZ3Q62F+tRuSGlduZSpxTAVGTWct+bv3S0KdxaxkeuYNRBhRLOepss7XmdatZ32yj9yUz/Zysi3gBYdNlOzm+iWNx5uTP+S6s1+OWxOpJTu21J2UD636o7x3TZWdlCg2PffNRVpVqiFqNs4HnkJoovuvlxlAwRdqYvsxjMeP1G3mOLJLxU/QLCH85QoCmxHu5WYthB+aipSttawmnIsZlmwl6zAMxomVqeS8I0rAXRW+v+A8EUBCXRQvJfynH8TdlLxn+7UMQIiQa3U4tovVWBDlveVsSU/F3YW8Ku8nT8XclSgs+DLLw1mX7iIvpN3I2omwf+BwYosC2xa9pPw3DwfZUWuj+yIYj92Xb6X7McuExE7xLf368IxWGBTs5Dg3D8fa1Lhk+fRPF4nHfyN9NspNhI+08SZ/tAuFzZesNL3wjkJcwGvk/DYMQdoEum89ppFdh4j5L+IotlyFXxWotjwwyMMIVOnkfyeFRh7XKaWtvZSfhMEQ6+RuN0hHj9et5Gx3yoIb1Xiib7SIhBtULDambUQJig+C/TY4NMzEGBcv5/r0m9fUkqt3ubILx01Tby2h7hSRBl+UK6b9dV/Gn1atcz00XNGY0a61PnUIAYiWdf90LUhah1rQLeSsN03HnlDqcHgnyUDZVumjLzAJkJpIdrklMzPP0J3XPjQ2t8oAmgMtYn6hiQHclCojqWVJxQSc8T/4areOht3RqSW/dZ2EGJF4YvjziReYEW5yebWO3AVfpWZxrnBNBNjQ7qBuowKFyNCs4f32zs9aR7z1+mXBiJSe+avg/LUMxhxS7uX+JN2Q05IqIf6nmReJBH1lui/VnRXRUS0lvDXJFBsR7GC9IwgD3sGtYntlD8Zb0Cxn5L9EENsbxuwjf7TcB5+SrOQ6NhhCGlQo426jyFFbgC5+pKlRAEjfwDi0P2db0A6GvOK6M87D2xPl5CvhmszMxiasZWvNCYabFmmn//RcEI0fqCFodwqC3hN9Jr52zBCeDPa/pCE2T4MbBKin7/BLARwQqaE7dVuSGlduZSp1GIKGSHE8vaq0ixYZl61kryYAhllUuGM8s04DTRZtIy10D93AD/ZxIz00HgZc1Wvm/bRcRhpRLLIoNVyDy9fpZT3yVNaFHX+6JCviGFUPB20kfjVJQ9mdqLAspwSXD4F94fipl9xGUVeso32kGxSS1q91uHDMxV6VOKf/8dtGmBZr5+S81FjJH1UsJO+licWZlD2guPULxsqAqmQ8I0oAXACufqaoBcTC2gCs5fmxHFSSFO+nO3EfxVqR6uY6ZwiG21NmrORuSBqCG1NvJKwzDoXY12oweneMAcoX/Sf+cgmDXR4ke3b34g4DnlHpZXW1npMM0fs0auEbkp4XaOY4NslMxJxirXCu5luWndOoJPz1jcFZU6v3byAHBZxDbaG94IteQE70oDGu8AtBjZZq9LrwjQccUS7xuPaMQFjWOma7N8WdR87oK+JrJgBE3VWvJ+22DhBblHmluDbdB55W6OH6PZaY1dQQr7C6MA5H3kc+ou912MCc0e3m/v9KV4zF6nXxuYSOyZvQ7KU89gxC3tXuNO2gxUXYwK+l/HaORs1S7S2o79FEB98Q7TS4dEsUnlY8YP2zzoUIkmq1OycPhBmXt/9l/czIhQiW72D/NtyFnlF7JLt2iMSJh6DjOjKPQt0MZP2hcvHewR5QPaR6NMhVnhf4Zb3xzZIalyo3PrQMAwfMNW37fmbJBdgGPKCvsN0EmBAtIzj6yxcLg+3xKWUeDpRNc+UhvrMOQZ/X7HQopQYGCFHuor2iCocbEjptPfdQ2AEd7OriKLWNxV1TKGZ5MhsCG8fh5L61zhDPH29h7q6Wn0eUAqzg+uSIh8/UL3W8IwvFHJEp5qylCwSbRWrjta7UWQkflTim/3ANQ0yXaCU/thhGWlOrJvmg34USA7495WkUhYHelaw0KzLfRRxWLWF78YWAiAS/LK8nmVXY0rG4Z+hIWhBeRqhg/LVNxtiE/bD1tcvEWNbpoH1zj0WIHbE9dfF2D5CcVz2kfGSORJnSbOV9tUnBXtaud6llyAVEiqSrd+o+mIfZ1Oji7LKNx9rAbWQptEpBzRFs561zy91G3DEjI+7yjkWNlWxmPfPNAghTqqUos43GGAS6aLnml5yBjLkpJT2mD8XdFrymbbXJQ1sEea14NcnBnlbuYv9vkcwH0VZ9cLRxnYZbBK+mePYOEFsQ6GH8NA+XGVarJ3Wsl5zJGNP4ovm1yIMMlejg6zCLhBtDuiN/cM7AHtF+uKc8FZEOn5Qq5v33n8bdha5hfKBLAlhQ63ar5BrPHYawfKD9zYvGG1KtpP0nzsWNnytmKHeKAYoVbGd6Ik8DDo3k/aYyM4+EDhGvpHrkjYZc0OlmL/DLxhqXaiPp5UKH1Y70eSk+d4nFjJfpNGy6zlRZECy3+7LO155QqiB8NB0Njs1l4yL6II5AX1Vu9L+2SNMYAGog+fDfhtrWuXV49RSMxY4tuqP6t1yGHFSt9j512wAIUypjuHdPRlzW/vAx6sfMhRLRL+L7Ns5HmxguZ/iySVDJV3gm+vWJxlqQeDA1IRYfndhXrCU+9E4CygYuJ7uziUGJkGpkLTFOQhnAq7+lvBEDQR8S7aVtJx9EHdSqM67+n0yak3+l+zRLAdjSZbygrJkJRUiWbySsMs6HTZCo5Tv22YLex67i/qHdSs6IdLklMzPP0JsWrOdv9c1BmVV4ZX3w2IOcVipmfuVLRRWJ9jy7fibMR1gQLWNvpg3H2gBiN/ozT9ec0ioyfSCKX4cIsPEhPTWPVJzUbyauMI4AWQBq47niDAdalS9mfuaXHwSd6yriKLKJxg+Hf7awtkpQXJLp4TuniMIbkz1lvW6VzAeSgqskPHGPx54HPii+ck4QW1Do4y+3TlQKVSsntanWHJ9KlOjjveWNxB8XfaT7cIqX3JN6I39wzsAe0X0trynWQEYaAKvgP/EOlJsWfGf4Nh/EmpJqtT51CxVYVvC4NC7KyUQIkq3mvHHNxw4EZiJ5J8lA3xN9IX93zBCaSLa/JuEzyMSalelg/rWeBh+DLeI+tFsSkNJ4d7q2iweHyfZ+Or59isLYVO03ajDdAJ5Q6ua5dZqRDZ6tIDmyT9kHznQjJ6hgiwacxC5nfTSNB4jDf2E7cwnVjdn66Lq00V4FSWoo5zqzHIecUzylfPFbAR3WrSbqNE6CDxGs8L1o0EwFEtEv4vs2zkebBK5mPWMKQBsBqOE7dttDHxB4pWDoRB0a2VQ4pH8ljERMlmyh+nTNRZ1R6Wb+tlySV1H+v+A8EQNBHxLtpW2xDBSeRaBifPSNgdsBv686JwtHGYa2PyE9y8kFHUW8Nqy9iZYdVChhKHQMxYoUbLN6MEwQnw53/SS1oovCnlG9pnskjYTZ0mzwfrLMhx3UanSqeInWh4y1Lfq5c9iFXdYpJb91jMVLEDhmenOLBtmA/ygtco7YBZw24uF8Mc8UndE/53txHEAaFKrxu3OfhdiUq2c9tNZfQN3paSfosw6E2Ja8pHlkSIOIVmpjuzbJk1zR/WL7vgRTQoICKmH8tc1BD0Io9Ti2SMLekW2yqSWGhRgRqmfhL9ZcGx+AeKI/cUkHHNKsoKsyC8MckepmraBfgt6RqO0yYsVMw87SrmE85AxHThVsIHk0z4VLAiTja3PPRRkXJbkgr4wL1tnWbGesNAlFnND7IChzykRfF21n/iJMxB1O5Pkn8GKOANsHPa565IsF3pJssH+yGIAcUG/3OiVJhsPf5D26u6bMRd/U/CQ9JgiGWkBop7y0WgWdVu5yffHOXkeNZeWi+/KPQA2QqqW/ZhzQCNg/4Xj3CoRf0XpnOyacnYGOKrqj+3XOVZkV7fY9dAhBHNetcyo9yAePE60kP6zXXUFBEOowvbdIVB2XPiX/4wgBWlDsJz3xygRbFu21tayXnMkY0jilv3CcA9+XbeC6cVvX08CqZO02TMFcQKu/pbwUQsGf0eq0v7RLFJ6U7SCocQyFnZBu5CtzyAbYV+Ys6m4MWoWY0HygfHRJlhiXuyN7tAtQmlK9Jn0zDhCezHS+ZmIijkHe1Ojg/qSLB50DLGO7NIjD3sUpI+p1i0UBTrU8vbr2S4dPBSNgr6aJBR6SKSIpJgzXHpCiIznzyk0SSuVl5/5yD0RYhLl0M/eOB9qRK2K6882ADccqNXh20IzHznkvpPnmDQffFrw1LTTIwV4Hfy5quc7GG4JtJLqpFxmFkgKqIPhwXaSn66vn+XEYQJwSKaB6t0iEnrXQmfY83k3Z2tVrJfmljYWfFz2kOLYb19SSq2M8Y01GjVD+vWSpBcFGXdHvYK23zFSbF60zOfIMwMuCL+a6ZwAVWpbwPbQuyslEGdc8oP+2zcKNlmljKHLMQtrW/rPsIsGDTofk/OWysQ0FjhGs5zzkiEZZAy2if7SYj92Xb6X7McuExE7xLfz68hiGWFdtZuyzDlRaE7v38+CKx96DaiM+c56bxwll5OC+tZ4G2IQrJPhxXEFdQG3h/GIOhtjWeXV4N9VcgUkoeqI7dU3FH9bq9j+0D9Bdk2vlvzbOk1oRvWP//ZSchhRXvuL7Jx0LWIe+oT03TQEbFKxyqTPbx15RbCVgLYSLSZDT+KV89I1X39d9oXkyC8UJk2u3uDFOUl7S73+h/BHCxhvR6rS98R/JnlUs4XvxisJbAiSm+nbLFkiTd78g7JkORp3S7OR9Z87DDZGrZKvnw4HKFenzf/IOQ5/MpPdhYT6Ig82Ep/Q6MA3AnQMtY6/zisFMhSsku2VLBUUPNTupOLaJlh3QLWNssw5HWgBqZbrgikce1ioyf3LKTYVOduJyv7LLBpzQvHSz944H2pErYrrzzYALU+ojPGaQnsRI+Sjj6LQMwUwWr+I4tgpBSFLroeo2DsBeEynwvS5RD5XbE/7hffXJVB9U7udscMvQXFPpYDqx20TZxWPlZi3UW4kOwnisufaKVMyWbiVrMkkX3FNvZLwjTAAfkf6+4rwQAsYfwK6i7bENxd2FqWE4NV/EmpN/pLk0CRValvFs5e4Ki9VInWzj7D2ch9/R6nB6Mt5QCQct4LyzTwWcznd46XFwygHfBDs0svaPQR0DLaA7IYjSHBdqpT9lTIVBCfV5aTj1WIMelek3/TXOhVpU+3f8cs8FjRM/Jr01yl3FDWZxKO71jAdY1e3hrjCOQ11AbeDoscrE2VI6YHtml52ESXkvpPjzHIedR+lmeWRIxR1H6mEqNcgQTxausLT9kRiGFBP+5b3kj4ZchK5grH4IAN9T6yP6tsjXEVapp2T/RBfYSpSsdjx1zwTd1z2vP6BEQZrDuif+sl8AXACsveX8FkBHH5Q+JDz1TFSbFm9iKHVNwd2CLaRrcsoBiJT2LOZo2pqM2cYtZn1zHIad1Knwe7RZgxhWbyZ74k6DDob3P6TxdN7UyoSnIXzy3gXf0jhlv7INhs+QKLc69BiCQMh1bfm85s2EHdY8Iv62SJReEmk3+DLJBM0Rb2atcU1eBZ+l6eL9YIRUmJVs5643jgBIVW3h/aINwAtVKiGvZgaMRM4qq6S9tE9GGNyu4vl1ChDOx2RiuHNPwhuRbyF8qITeBZXCr6P6MY/FXsSsYKx3ygPfEPsyNeUJR1/UOKYk7ZeN21kG7aX59U4X2VRopms1SkaJkyhmfzZfBl6UK7zgfBWEEpPQ7qQ/944BndY8aDuxTgDLgipnOKcPhRxGt/90KMsLwlnGKWf5NdyGTZCrZTy3iEHJh6ciLzAJkJ5N9/8ksCKFhA4Yq+dsZIQEzFLroTshiAJfV/tk+eVLBMRO8TkpOXVYjV9WLSe65hnQyxrtJP/gikQcA2rhuDOPjYfOdyByu/NeBl4X6jS7N4wGCFJtpWizjcYYByhlPGaUXweMurqsqLQMwB1H7Cd899sAmBKoYr8njsYaAm3m7qiW3EDBEy0jvzXJFBwXLuTv4wADD9v4pv/0ihcfVriiZeqEGRrNRnu2vzZBBpgVaXTtoMVF2MCppfzxShJZU2o4paiFwUeO3a5kPTZMRVsWb/Mzc47AWcItpX+nC8ad1TSs5+iMGoPalmm1vjachFlEaqA7NAzESYenIi8wCZCeTff/JLAihYQOGKvnbOSORh1DKiVv9EjGz5cpI+pxiMPBTLX8qqq8ydYdVm1jLLaNxJnAa6RpswhGXxZr8n6zHpbHD7ThZO7k2pSXEWzi7SWMAJlAbeDot8xAWFY6Znr0VMzAzipr5nt3CtWZFDyjPPdIEFpVqvC6sd0GXRMu8LuvlJkV1BCvsL+2zodP1q5hbHLLg96COK/9t0+F2xHrpORu0Q3d2tCsdjm3jELMlGi0eTAMlEmcaCf+MF8IDVWv/qf8F8NByQA9NDk1TUXe0Lz1qPjOgBtWrvUxJwlGm1RlvKE9zAiHm8Ys5Hx1jxYXxG/ie7KKgYoUr2G+YkhDTol1vXXy8Q+Qmxav574kigDZQyziPjONkY+YKWZqdsrHR4nkOfr+M8nCjJXpN/G2TQTZU+mi+nMaDJ7SbuMuYItfhwj0sSZ+tcrE3FV/5vsliYNcg3/j/GIPRVhUKyRovdEMyAuqeTbzNcwGXRG8pD31WwVblOiwuDXOU19S7qX7vZbeQQETLKO9ZIjHmtbtNbYjCUIewjioPuUKhNsRuKYl7BbN2tkG6yR9d4kDDJXuNHBzi8bZ1voz6aNFhx5W/r3nbQXEwt1VqvS4t9/Gn1Xo8zj2H8Sak2w1PnUKAEiU8KzmLY3ahxtVrfYsOg6EWVaqZPt1iEKfB6njOXadRZyN8ewntCKMwNrHPa08JIRVmFNspK/0ioJahSikraXP1ZUMNz27eeZeFpGXrXf4dkjAm1GpN/gyyQTNEW9mrXAP3MdcNOBhv7WPRY6EL6e99g2THZIq46izSgRf0XpmvbSU2FQJaGplPDcOxh3H72U8tQ+QXVXp4yojWRNeEiskbT2Z3gSVk/7i+uSOB8/UbeG6IwuBz9Ptsjy0SsIJxfu2JOlWXNhZFin2qjNcj4wAq3T/840DWVH6sS27jAMeEe04pq+UkQsaU26m+XYOgA4Qr7M0Y9/Km1Js5Gtfv5VNxr85pyuZmZZdl2qgrKFcDB5XaCI8p8rA2xb9ID5iSEDcTOT1ILHwj4RaxK5lvmSNQ8xWKSN+tYqB3BR4dzo2yZaP3PT5e3v32IZMlq5i+bUM18scqmaptUpDTRDuZ/w0Hp5HXDYkZi71T0QZVmrl7aWGExuT7Ofos0zFWRQrJGi0lNhUCOr6pPtzDcaYx+mkPfFbAByVKOGpJ41A3gJnMLxs0NkV0UKt4vrxnhQS1q9hPSMIBN6BvTZsJQUE3wVo4iT815iaWhesNinjn5dPhqwlOnFIx5lSerEtu4wDHhHtOKavlJEAnpG+IHz3itSbF60zOfIMwsiXLHUu41pHW1O0/+D9yYvHW1Kt9bx0SsaeVW1weXaKgd8W7DN9d17QlN2xPGEhMQuD3pXpNCqinZWWAytjvDNJww+XaPc5MxiFQE9kP7q6NQ6VDJXvpuyzD4UfkThiOfRaDphTrSM5tF2NgQ5w4zK78o9UmVRqoH50TRCI1zzxMCKZA8vT6aA8NlTMUp1k6KS8dM3BHxWtZDikSIIZleyjvGePgJ+CRdVuoJGdQRAS6LCrpIcBXNL+tqz2CQZawT4yq6Gd0w5G+K7mr8QcWtmX6eK4ZhwMH5cs4Os1SkeaAL7zrTJPRBmGPrylrxSEA9/DPi0+dw7F2pF8Z/qyC8WZ0zk1OPTJxAsGvD8nLMhOFvguE699doiHWRCLmEchWYMZ0r0i/PcOwY0dJ+ykcHPPwB5Ub3SpZAMHnQMq479hiwHPliiku7QMFoFJ9Xn96rJLQ18UvCL+t12F2NNpZr0jmgfekn8nf3HKHNTOcTEhPSCPh16VLqAuNo0CnUBq4mi2yoRfRy7mvfUUj1QHrDqmOPWchl+U6vY8tQgBHVa5pXg3yBNdVr1jfT2ZHgeV0G+kPTbMRhr0Fhv4owuFnEGsY3swigOJxe/1tSQEi1/KEitjeDVNV0oGpqU5cIkDHJHut7n2TMbdEW/tpG5WwhK2ZX4w7b6Kh5hFP3O9cQnEiAS/Kf41T0QcRaWodzldH5bRXr+1v/TNh1lReyH6NMjQjkenpjyzHVQKmSEvtf3zy8WcVyxg7OSaVZWbu3B8MomDW1A7Zrg2SdaR2eQ2uXzm3BIIAL+39zXdh54SaSNpsQnEnBIrpq7gHY0FTXSgIj6wTNQLBKW0uvXJkwzEe3SoskwEC1PqIGiz0Y9UB6w6pLxmD0YfEbyjP7UbBJkS7KL5tknQTxIu4a6olt1BUEKspG43DlQb12qgvTeYQhxBraA8ccoUilhqp/WsVl7aCpIo4HhlicXc0z2puTIMhRjUKSX88UoSXxR+uWHv0UNBHwM+LvikDsdfUXxgu7VfxVjUf6D5d09VVVS3+CbsjYmEmVQptb43iFYZVSilaHLKUJpUK2P880sTDgrzrzVxckvC3dcpdKlyXoVfUOyhL2cYDx7WKHcxMdiKg8+kOPs689iDHpT8Jn71DtRZECy3+HNJhs2Af6E+tA/NEly+4uF8II+B2REt5fqljMJZ06tg6LhfgN/Vb2Qos5ZMxg+qeiGrpogE2BTu53lk3YaI1yqjfvbdlc+YPWW9bpXMDpWCoub9ZIiGH5G+J70jCIOakqmyOzRPggpUKOJj/0QWGoqU6uLssU1HH1WstHiyCYXcgKp3vjMOBA1RKj5nvBWRAl6VqyX5Ml/G3YWmY3z0zABY1y71P7UJhppGt76nfcmM1t2ULfW+N48HDZQooWh3jUJbVr0jPrdMBA6Itv119fLLhF5VbPev+EwEzFEoIW/xCcNcBS+mefBYg4eNpDx7ebWYhF8Fp+c5tc0FH4N4Z7oxmgKfEilyf3DPjYDPNadj/+CMQY2UavS7N40BXMBnI7wwS0AYF261fLbRGcJeeSdk+vLORNiU7uf/sVsCWBb5pbn0jBNcUz1lvKzE2QFUV6zwvnQOQVrErGC4owyBG1Qp5qwlAAFKVq1lNawX2d9KlOji7LUNRp8GL+frMw4X29MqpHsjS8Ae0G/trKgRQ0GNQKR0v7RKRc4QaOF9dU6CCJcsdTl1SRVY13X+p77ZCsVZhi7grDIMws2UOyJ4M0iB3oeuIjo3TAQNHSfsprL2D5AIhCf0OjANwJ0DLWOv9IqDT5buZTsx2IJHyvE7qTi1DYdfkX+39TRMAV1DKSW4co8XnxMqoy1xj96FiTSgMry1nRSeV660vDXIkxiTbCV58xyVGxSrdXt1FMzESSvr5+izzoTZFe3irb4bAlgW+aDqNwxGWhMp8L5uUNpV0VEv8Lw0yVQfVe9mLHfMQ50Q6zI6ttjXERcrJ/WpFV5cCpXo4vmmHA2Mly/lazPLgsmVamK98V8AGECvP+Bo0NKSlZQ+KLv3X8aeVLxhOjSfwpnXKqR/5wmGyJO3vbQmiskH2NB/tbn1iYQNkWkhKHTLxF8EPSl+YkmA2Mlk+Sfxd57C2wSv4O/03gBdEWmieuGLQ54FKWV+pUvExg3nLfl5N9iDHpXpN/h0DNRe0Cy3+eCPhtmVPyZ8NApYxIj3pKPu8E5BjgSoo/lyw=="
};
