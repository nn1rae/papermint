import type { CaseDefinition } from '../src/engine/types';

export const REPLAY: CaseDefinition = {
  "replayVersion": 1,
  "isShort": true,
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03"
  ],
  "schedule": {
    "days": [
      "THURSDAY"
    ],
    "slotsPerDay": 2,
    "slotLabels": [
      "MORNING",
      "AFTERNOON"
    ]
  },
  "id": "cobbletrack-laneslip-2028",
  "title": "Leave the Books in the Greenhouse",
  "clientOrganisation": "Brimswold Travelling Library",
  "clientSector": "Charity mobile library for housebound readers",
  "supplierName": "Cobbletrack Ltd",
  "proposedService": "Laneslip, an app for delivery routes, doorstep notes and volunteer tablets",
  "dataHeldSummary": "340 housebound readers across 19 villages: home addresses, keysafe codes, mobility notes and book lists",
  "contractValueSummary": "£240 a year",
  "decisionDeadlineSummary": "Thursday 16 November 2028, 17:00",
  "briefLeadText": "I can carry the entire winter rota in my handbag. It takes two vans to carry the books. Now Gareth wants to put our forty trial readers and the other three hundred on tablets for £240 a year. He got one of those tablets wiped before I’d finished telling him where we’d left it. What bothers me is a pair of stairlift brochures Mrs Pocklington brought in. Someone has printed her delivery instructions on the envelopes, down to the capital L in “Greenhouse Latch”. I typed that myself on the first of November. Would you put the rest of the village rounds on Laneslip?",
  "managerName": "Mabel Crosthwaite",
  "managerRole": "Head Librarian",
  "places": [
    {
      "id": "place-01",
      "name": "Brimswold Depot",
      "kindLabel": "CHARITY · TWO BOOK VANS",
      "city": "Brimswold",
      "summary": "Four thousand large-print books, two diesel vans and a wall of laminated village maps.",
      "tileAccent": "coral"
    },
    {
      "id": "place-02",
      "name": "Cobbletrack",
      "kindLabel": "SUPPLIER · LOCAL ROUTE APPS",
      "city": "Lincoln",
      "summary": "Three people over a baker’s shop. Gareth brings ginger biscuits to every visit and knows every volunteer’s dog.",
      "tileAccent": "ultraviolet"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "FORM-01",
      "title": "Supplier Questions for Cobbletrack",
      "subtitle": "Asked by Brimswold, answered by Cobbletrack Ltd",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "3 November 2028",
      "author": "Gareth Kettler",
      "respondentOrg": "Cobbletrack Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "FORM-01 · Signed",
        "text": "Answered by Gareth Kettler, Founder & Managing Director, on Friday 3 November 2028."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "READER PRIVACY",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "FORM-01 · Q1 Question",
            "text": "Are reader names, addresses, keysafe codes or doorstep notes ever shared with outside marketing firms or data brokers?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "FORM-01 · Q1 Answer",
            "text": "No. We never sell, rent or pass reader names, addresses, keysafe codes or doorstep notes to any marketing firm or data broker."
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "FORM-01 · Q1 Note",
            "text": "Reader records are used solely to plan the book-van route for your drivers."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "VOLUNTEER TABLETS",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "FORM-01 · Q2 Question",
            "text": "What happens if a volunteer leaves a tablet in a village shop?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "FORM-01 · Q2 Answer",
            "text": "Every tablet locks after 15 minutes idle and can be wiped remotely by us within minutes, leaving zero cached reader records."
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "FORM-01 · Q2 Note",
            "text": "We have a 24-hour wipe number printed on the back of every case."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "HOSTING & PARTNERS",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "FORM-01 · Q3 Question",
            "text": "Where is Laneslip hosted, and what outside services does it use?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "FORM-01 · Q3 Answer",
            "text": "ThamesRack hosts the depot in London under our UK GDPR processor agreement. We license road maps from Hearthmetric. The depot calculates the order of calls on its own machine."
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 · Q3 Note",
            "text": "Two services share a Hearthmetric account. The edition on your order form determines which one runs."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "EX-VOLUNTEERS",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "FORM-01 · Q4 Question",
            "text": "How quickly can a former volunteer’s login be stopped?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "FORM-01 · Q4 Answer",
            "text": "Straight away from your Head Librarian screen. Any later sign-in attempt is refused immediately."
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "FORM-01 · Q4 Note",
            "text": "Two-factor codes are required for every depot login."
          }
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-02",
      "code": "SHEET-02",
      "title": "Laneslip System Components & Licences",
      "subtitle": "Technical schedule supplied for the trial",
      "categoryLabel": "COMPONENT SHEET",
      "date": "1 November 2028",
      "author": "Cobbletrack Ltd",
      "headerNotePin": {
        "pinId": "d02-head",
        "contextLabel": "SHEET-02 · Heading",
        "text": "Laneslip v2.4, Charity Edition. Brimswold trial and proposed annual order both specify profile B. Licence schedule effective 1 November 2028."
      },
      "columns": [
        "Component",
        "Provider",
        "Tier / Licence",
        "Data handling & notes"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d02-w01-c1",
              "contextLabel": "SHEET-02 · Row 01 Component",
              "text": "Volunteer Tablet App"
            },
            {
              "pinId": "d02-w01-c2",
              "contextLabel": "SHEET-02 · Row 01 Provider",
              "text": "Cobbletrack Ltd"
            },
            {
              "pinId": "d02-w01-c3",
              "contextLabel": "SHEET-02 · Row 01 Tier / Licence",
              "text": "In-house"
            },
            {
              "pinId": "d02-w01-c4",
              "contextLabel": "SHEET-02 · Row 01 Data handling & notes",
              "text": "PIN lock, 15-minute idle timeout, remote wipe verified."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d02-w02-c1",
              "contextLabel": "SHEET-02 · Row 02 Component",
              "text": "Depot Web Portal"
            },
            {
              "pinId": "d02-w02-c2",
              "contextLabel": "SHEET-02 · Row 02 Provider",
              "text": "ThamesRack Hosting (London)"
            },
            {
              "pinId": "d02-w02-c3",
              "contextLabel": "SHEET-02 · Row 02 Tier / Licence",
              "text": "Paid UK Standard"
            },
            {
              "pinId": "d02-w02-c4",
              "contextLabel": "SHEET-02 · Row 02 Data handling & notes",
              "text": "UK GDPR DPA signed; two-factor login; encrypted nightly UK backup."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d02-w03-c1",
              "contextLabel": "SHEET-02 · Row 03 Component",
              "text": "Road maps and route ordering"
            },
            {
              "pinId": "d02-w03-c2",
              "contextLabel": "SHEET-02 · Row 03 Provider",
              "text": "Hearthmetric Data Ltd"
            },
            {
              "pinId": "d02-w03-c3",
              "contextLabel": "SHEET-02 · Row 03 Tier / Licence",
              "text": "Community licence · profiles A / B"
            },
            {
              "pinId": "d02-w03-c4",
              "contextLabel": "SHEET-02 · Row 03 Data handling & notes",
              "text": "A · Dispatch, Schedule C. Full stop lists including notes licensed for reuse in the Household Resilience & Mobility Index. B · County atlas, Schedule M. Weekly download to depot, local route calculation. No dispatch entitlement."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d02-w04-c1",
              "contextLabel": "SHEET-02 · Row 04 Component",
              "text": "Van GPS Unit"
            },
            {
              "pinId": "d02-w04-c2",
              "contextLabel": "SHEET-02 · Row 04 Provider",
              "text": "Cobbletrack Ltd"
            },
            {
              "pinId": "d02-w04-c3",
              "contextLabel": "SHEET-02 · Row 04 Tier / Licence",
              "text": "In-house"
            },
            {
              "pinId": "d02-w04-c4",
              "contextLabel": "SHEET-02 · Row 04 Data handling & notes",
              "text": "Logs van coordinates and ignition times only; carries no reader names, addresses or notes."
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-03",
      "code": "MAIL-03",
      "title": "Emails from the Trial Fortnight",
      "subtitle": "Brimswold Depot and Cobbletrack",
      "categoryLabel": "EMAIL",
      "date": "13 November 2028",
      "author": "Mabel Crosthwaite",
      "messages": [
        {
          "messageId": "m01",
          "from": "Mabel Crosthwaite, Head Librarian",
          "to": "Gareth Kettler, Cobbletrack Ltd",
          "sentAt": "8 November 2028, 15:05",
          "subject": "Thank you for the tablet wipe",
          "headerPin": {
            "pinId": "d03-m01-h",
            "contextLabel": "MAIL-03 · Email 1 Heading",
            "text": "Mabel Crosthwaite, Head Librarian to Gareth Kettler, Cobbletrack Ltd, 8 November 2028, 15:05. Subject: Thank you for the tablet wipe"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m01-p01",
              "contextLabel": "MAIL-03 · Email 1, Paragraph 1",
              "text": "Thank you for answering so promptly when Tablet 2 was left on the counter at Oakhurst post office. Seventy-four seconds from my phone call to a blank screen is marvellous, and the postmistress brought the tablet back at half past two."
            }
          ],
          "signature": "Mabel Crosthwaite"
        },
        {
          "messageId": "m02",
          "from": "Hector Dalziel, Volunteer Driver",
          "to": "Mabel Crosthwaite, Head Librarian",
          "sentAt": "9 November 2028, 08:40",
          "subject": "Van 2 on Tuesday evening",
          "headerPin": {
            "pinId": "d03-m02-h",
            "contextLabel": "MAIL-03 · Email 2 Heading",
            "text": "Hector Dalziel, Volunteer Driver to Mabel Crosthwaite, Head Librarian, 9 November 2028, 08:40. Subject: Van 2 on Tuesday evening"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m02-p01",
              "contextLabel": "MAIL-03 · Email 2, Paragraph 1",
              "text": "Mabel — I saw the depot dashboard flagged Van 2 parked on Marsh Lane Industrial Estate in Doncaster for over three hours on Tuesday night. Before anyone thinks I was joyriding with four hundred large-print Agatha Christies, that is my brother’s MOT bay for the front brake pads. I wrote it in the depot garage book on Monday."
            }
          ],
          "signature": "Hector"
        },
        {
          "messageId": "m03",
          "from": "Mabel Crosthwaite, Head Librarian",
          "to": "Gareth Kettler, Cobbletrack Ltd",
          "sentAt": "13 November 2028, 09:20",
          "subject": "Mrs Pocklington’s post",
          "headerPin": {
            "pinId": "d03-m03-h",
            "contextLabel": "MAIL-03 · Email 3 Heading",
            "text": "Mabel Crosthwaite, Head Librarian to Gareth Kettler, Cobbletrack Ltd, 13 November 2028, 09:20. Subject: Mrs Pocklington’s post"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m03-p01",
              "contextLabel": "MAIL-03 · Email 3, Paragraph 1",
              "text": "Dear Gareth, Mrs Pocklington has brought us two stairlift brochures. Both labels read “Mrs E. Pocklington — Greenhouse Latch”. I put those words in the doorstep box on 1 November. They aren’t on her old route card. She’s kept the envelopes and a little pink slip in her handbag."
            },
            {
              "pinId": "d03-m03-p02",
              "contextLabel": "MAIL-03 · Email 3, Paragraph 2",
              "text": "Both labels say enquiry 671, fair stand 6. Could this have come from the firm that does your maps? We still have the laminated rounds if you need us to stop."
            }
          ],
          "signature": "Mabel Crosthwaite"
        },
        {
          "messageId": "m04",
          "from": "Gareth Kettler, Cobbletrack Ltd",
          "to": "Mabel Crosthwaite, Head Librarian",
          "sentAt": "13 November 2028, 11:10",
          "subject": "RE: Mrs Pocklington’s post",
          "headerPin": {
            "pinId": "d03-m04-h",
            "contextLabel": "MAIL-03 · Email 4 Heading",
            "text": "Gareth Kettler, Cobbletrack Ltd to Mabel Crosthwaite, Head Librarian, 13 November 2028, 11:10. Subject: RE: Mrs Pocklington’s post"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m04-p01",
              "contextLabel": "MAIL-03 · Email 4, Paragraph 1",
              "text": "Dear Mabel, I’ve put the account sheet in with the papers. Hearthmetric still sends a dispatch price list to everyone with a map licence. We’ve asked them to save the stamp."
            },
            {
              "pinId": "d03-m04-p02",
              "contextLabel": "MAIL-03 · Email 4, Paragraph 2",
              "text": "I can get the connection history from the depot. Doreen at North Wold kept the paperwork from the village fair. She was on the next stand, selling soup in mugs. I bought one of each, including the mug."
            }
          ],
          "signature": "Warmly, Gareth"
        }
      ]
    },
    {
      "kind": "log",
      "sourceHeading": "From",
      "id": "doc-04",
      "code": "LOG-04",
      "title": "Laneslip Outbound & Device Log",
      "subtitle": "Brimswold trial, 1 to 15 November",
      "categoryLabel": "SYSTEM LOG",
      "date": "15 November 2028",
      "author": "Cobbletrack Ltd",
      "systemName": "Laneslip",
      "queryWindowPin": {
        "pinId": "d04-qw",
        "contextLabel": "LOG-04 · What This Covers",
        "text": "Brimswold, 1–15 November 2028 inclusive. Device and access events selected by the depot. All traffic between Laneslip and Hearthmetric for the trial, grouped by destination."
      },
      "entries": [
        {
          "pinId": "d04-e06",
          "contextLabel": "LOG-04 · Row 01",
          "timestamp": "Tue 7 Nov, 08:32",
          "actor": "van-02-gps",
          "sourceIp": "Brimswold",
          "action": "IGNITION ON",
          "target": "Van 2",
          "outcome": "LOGGED",
          "detail": "Depot. GPS fix 4 s."
        },
        {
          "pinId": "d04-e01",
          "contextLabel": "LOG-04 · Row 02",
          "timestamp": "Tue 7 Nov, 18:10–21:40",
          "actor": "van-02-gps",
          "sourceIp": "Doncaster",
          "action": "GPS STOP",
          "target": "Unit 4, Marsh Lane Industrial Estate",
          "outcome": "LOGGED",
          "detail": "Authorised garage booking (H. Dalziel, front brake service). 0 reader records stored on GPS unit."
        },
        {
          "pinId": "d04-e07",
          "contextLabel": "LOG-04 · Row 03",
          "timestamp": "Wed 8 Nov, 08:16",
          "actor": "van-02-gps",
          "sourceIp": "Doncaster",
          "action": "IGNITION ON",
          "target": "Van 2",
          "outcome": "LOGGED",
          "detail": "Unit 4, Marsh Lane Industrial Estate. GPS fix 6 s."
        },
        {
          "pinId": "d04-e02",
          "contextLabel": "LOG-04 · Row 04",
          "timestamp": "Wed 8 Nov, 14:21",
          "actor": "g.kettler",
          "sourceIp": "Lincoln",
          "action": "REMOTE WIPE",
          "target": "tablet-02",
          "outcome": "COMPLETE",
          "detail": "Completed in 74 seconds. 0 cached reader records remaining on device."
        },
        {
          "pinId": "d04-e03",
          "contextLabel": "LOG-04 · Row 05",
          "timestamp": "Wed 8 Nov, 16:05",
          "actor": "ex-vol-09",
          "sourceIp": "Brimswold",
          "action": "SIGN IN",
          "target": "Depot Web Portal (London)",
          "outcome": "REFUSED",
          "detail": "Volunteer account revoked 6 Nov."
        },
        {
          "pinId": "d04-e08",
          "contextLabel": "LOG-04 · Row 06",
          "timestamp": "Wed 8 Nov, 22:00",
          "actor": "portal-backup",
          "sourceIp": "London",
          "action": "BACKUP",
          "target": "Depot Web Portal",
          "outcome": "COMPLETE",
          "detail": "Encrypted snapshot. UK storage receipt 0811."
        },
        {
          "pinId": "d04-e04",
          "contextLabel": "LOG-04 · Row 07",
          "timestamp": "1–15 Nov",
          "actor": "depot-01",
          "sourceIp": "Brimswold",
          "action": "GET ATLAS",
          "target": "api.hearthmetric.example/v2/atlas",
          "outcome": "200 OK · SCHEDULE M",
          "detail": "1, 8 and 15 Nov at 07:45. Three identical requests. County code and edition only. No request body. Road tiles received each time."
        },
        {
          "pinId": "d04-e05",
          "contextLabel": "LOG-04 · Row 08",
          "timestamp": "1–15 Nov",
          "actor": "depot-01",
          "sourceIp": "Brimswold",
          "action": "ROUTE SUMMARY",
          "target": "api.hearthmetric.example/v2/dispatch",
          "outcome": "0 connections",
          "detail": "40 stops ordered locally on each round. Profile B throughout. External route calls disabled. No other Hearthmetric destinations recorded."
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-05",
      "code": "NOTES-05",
      "title": "Call Note and Fair Receipts",
      "subtitle": "North Wold Meals-on-Wheels and Brimswold Depot",
      "categoryLabel": "CALL NOTE",
      "date": "14 November 2028",
      "author": "Mabel Crosthwaite",
      "meetingLocation": "Brimswold Depot office",
      "attendeesPin": {
        "pinId": "d05-who",
        "contextLabel": "NOTES-05 · Present",
        "text": "Mabel Crosthwaite (Brimswold) and Doreen Halstead (Coordinator, North Wold Meals-on-Wheels), by telephone on Tuesday 14 November 2028."
      },
      "agendaItems": [
        {
          "heading": "The autumn fair, Saturday 21 October",
          "entries": [
            {
              "pinId": "d05-n01",
              "contextLabel": "NOTES-05 · Item 1, Line 1",
              "text": "Doreen checked her plan of the hall. Meals-on-Wheels had table 5. At table 6 you could try a stairlift and order up to two catalogues by post. The stairs went up four steps to the stage. Coming down was by arrangement."
            },
            {
              "pinId": "d05-n02",
              "contextLabel": "NOTES-05 · Item 1, Line 2",
              "text": "Doreen read out the table six tally, kept because the hall charged stallholders a penny per form for carbon paper. Enquiries 650 to 684 inclusive, 35 sheets used. No names on the tally."
            }
          ]
        },
        {
          "heading": "At the returns counter, 14 November",
          "entries": [
            {
              "pinId": "d05-n03",
              "contextLabel": "NOTES-05 · Item 2, Line 1",
              "text": "After the call Mrs Pocklington let me copy her pink counterfoil. “21 Oct 28 · 671 · E. Pocklington · 2 by post · Greenhouse Latch.” She puts the capitals in so they will see it. Her postman has asked her to underline it as well."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-a01",
          "contextLabel": "NOTES-05 · Action 1",
          "text": "Return the pink slip to Mrs Pocklington with her large-print crossword book."
        },
        {
          "pinId": "d05-a02",
          "contextLabel": "NOTES-05 · Action 2",
          "text": "Ask Hector to bring the garage receipt for Van 2’s brake pads."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Laneslip outbound & device log",
      "providerName": "Cobbletrack Ltd",
      "description": "Trial connection history for 1 to 15 November, with selected van, tablet and depot events.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Call note and fair receipts",
      "providerName": "Mabel Crosthwaite, Head Librarian",
      "description": "Mabel’s conversation with the Meals-on-Wheels co-ordinator and a note from the returns counter.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Gareth Kettler",
      "role": "Founder & Managing Director",
      "organisation": "Cobbletrack Ltd",
      "location": "By telephone from Lincoln, over the baker’s",
      "look": {
        "skin": 2,
        "hair": "waves",
        "tone": "auburn",
        "top": "cardigan",
        "colour": "green",
        "beard": "stubble"
      },
      "bio": "Started Cobbletrack so small charities could afford route software. Brings homemade ginger biscuits to every depot visit.",
      "openingLine": "Hello! Lovely to speak to you—Mabel’s volunteers are the nicest bunch we’ve worked with all year. Fire away!",
      "defaultPinReaction": "Nothing much I can add to that one, I’m afraid.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-01",
          "d03-m04-h",
          "d03-m04-p01",
          "d03-m04-p02"
        ],
        "reaction": "Yes, I wrote that myself—happy to clarify if you ask me straight, though I’ve nothing else to add on that line."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Do reader details or doorstep notes ever leave Laneslip for a marketing firm or data broker?",
          "response": "No. The volunteer needs to know which latch to lift. A map company can manage without. I signed for the same set-up for the winter as for the trial.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Gareth Kettler on Reader Details"
        },
        {
          "id": "p01-q02",
          "prompt": "What does £240 buy from Hearthmetric, and who works out the order of the calls?",
          "response": "The £240 is our annual charge. We get the county atlas free, once a week. Your depot works out the round. Their other offer does it for you, provided you let them keep the list. Doreen asked about that one in September and I quite see why.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Gareth Kettler on the Map Licence"
        },
        {
          "id": "p01-q03",
          "prompt": "How did the tablet wipe and ex-volunteer lockouts hold up during the trial?",
          "response": "Like clockwork. When Tablet 2 was left at Oakhurst post office, we wiped it in 74 seconds flat, and when an ex-volunteer tried the London portal on Wednesday afternoon it slammed straight shut.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Gareth Kettler on Tablets and Access"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d02-head",
            "d02-w03-c1",
            "d02-w03-c2",
            "d02-w03-c3",
            "d02-w03-c4",
            "d03-m03-p01",
            "d03-m03-p02",
            "d03-m04-p01",
            "d04-e04",
            "d04-e05"
          ],
          "reaction": "I still get a statement with both services on it. Dispatch has had a nought beside it every week since we opened your account. B gets the whole county, even the bits Hector says he’ll never go to again. If the van changes its mind we don’t have to ring anybody or download a second map.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Gareth Kettler on the Account Statement",
          "early": {
            "questionId": "p01-q01",
            "reaction": "That’s the same supplier we’ve used since September. I look after the account myself. The two vans have one bill between them.",
            "reactionPinId": "p01-r01-early",
            "reactionContextLabel": "INT · Gareth Kettler on the Map Account"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d02-w04-c1",
            "d02-w04-c4",
            "d03-m02-p01",
            "d04-e01"
          ],
          "reaction": "Poor Hector! Everybody panicked over Doncaster, and he was only getting the brakes done at his brother’s garage. The van GPS doesn’t even know a reader’s name—just where the diesel van is parked.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Gareth Kettler shown Van 2 in Doncaster"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d01-r02-a",
            "d02-w01-c1",
            "d03-m01-p01",
            "d04-e02"
          ],
          "reaction": "Seventy-four seconds! That bit I am genuinely proud of. Not a single address left on the glass.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Gareth Kettler shown the Tablet Wipe"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d05-n01",
            "d05-n02",
            "d05-n03",
            "d03-m04-p02"
          ],
          "reaction": "I remember that stand. They’d borrowed the hall’s bell for people who wanted bringing back down. The soup queue kept setting it off with their elbows.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Gareth Kettler on the Fair"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that ex-volunteers lose access to the depot portal straight away."
      },
      {
        "id": "c-02",
        "text": "The supplier says that lost volunteer tablets can be wiped remotely."
      },
      {
        "id": "c-03",
        "text": "The supplier says that reader details and doorstep notes are never passed to outside brokers or marketers."
      },
      {
        "id": "c-04",
        "text": "The supplier says that van GPS units record only van locations and carry no reader details."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A former volunteer signed back into the depot portal after leaving."
      },
      {
        "id": "e-02",
        "text": "A lost tablet kept readable reader addresses after the wipe was sent."
      },
      {
        "id": "e-03",
        "text": "The routing API sends reader addresses and doorstep notes to an outside broker."
      },
      {
        "id": "e-04",
        "text": "Van 2’s GPS unit leaked reader lists while parked in Doncaster."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Housebound readers’ keysafe codes and doorstep notes could be profiled by a commercial broker."
      },
      {
        "id": "m-02",
        "text": "Lost tablets could hand strangers the whole village reading list."
      },
      {
        "id": "m-03",
        "text": "Retired volunteers could alter the weekly book schedule."
      },
      {
        "id": "m-04",
        "text": "Thieves could track which van is parked overnight at a garage."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Cobbletrack cancels the Hearthmetric atlas subscription and supplies a paid map licence before signature."
    },
    {
      "id": "k-02",
      "text": "Cobbletrack takes great care with our readers’ privacy and treats elderly residents with respect."
    },
    {
      "id": "k-03",
      "text": "Hector Dalziel parks Van 2 only at Brimswold Depot and never in Doncaster, starting on the day that we sign."
    },
    {
      "id": "k-04",
      "text": "Laneslip demonstrates a month of route calculations without sending addresses or notes to any map provider before we sign."
    },
    {
      "id": "k-05",
      "text": "Lost volunteer tablets are wiped remotely within ten minutes, proved by a test before we sign."
    },
    {
      "id": "k-06",
      "text": "The annual order must specify profile B and exclude Schedule C in writing before any reader is added."
    }
  ],
  "asksForLine": true,
  "encodedSolution": "dd1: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"
};
