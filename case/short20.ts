import type { CaseDefinition } from '../src/engine/types';

export const SHORT_20: CaseDefinition = {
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
  "briefLeadText": "We take large-print books to 340 housebound readers across nineteen villages, and our cards carry everything a driver needs: which greenhouse hides the spare key, whose doorbell is broken and who takes five minutes on the stairs. Cobbletrack has let us try Laneslip for a fortnight at £240 a year. Gareth Kettler is a delight—he brought homemade ginger biscuits to the depot and wiped a misplaced tablet in barely a minute. Then Mrs Pocklington received two stairlift brochures carrying a phrase I only ever typed into the trial box. Our laminated route cards still work cleanly and cost nothing to keep. Shall I sign?",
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
            "text": "Our depot web portal is hosted in London with a UK GDPR processor agreement. Route ordering uses Hearthmetric’s civic mapping service, listed on our component sheet."
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 · Q3 Note",
            "text": "The annual charity tariff of £240 includes the shared mapping service."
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
        "text": "Production components for Laneslip v2.4 (Charity Edition), effective 1 November 2028."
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
              "text": "Route & Doorstep Dispatch API"
            },
            {
              "pinId": "d02-w03-c2",
              "contextLabel": "SHEET-02 · Row 03 Provider",
              "text": "Hearthmetric Data Ltd"
            },
            {
              "pinId": "d02-w03-c3",
              "contextLabel": "SHEET-02 · Row 03 Tier / Licence",
              "text": "Community Free Tier (Schedule C)"
            },
            {
              "pinId": "d02-w03-c4",
              "contextLabel": "SHEET-02 · Row 03 Data handling & notes",
              "text": "api.hearthmetric.example/v2/dispatch. Full payload retained (address, delivery window, doorstep notes). Perpetual commercial licence for Hearthmetric’s Household Resilience & Mobility Index. No opt-out."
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
              "text": "Dear Gareth — On Friday morning Mrs Enid Pocklington, one of our forty trial readers, received two glossy brochures for stairlifts and monitored keysafe alarms addressed to “Mrs E. Pocklington — Greenhouse Latch”. That wording exists only in the Laneslip trial doorstep-note box, never on her paper card or the electoral roll."
            },
            {
              "pinId": "d03-m03-p02",
              "contextLabel": "MAIL-03 · Email 3, Paragraph 2",
              "text": "Could Hearthmetric’s routing engine be keeping or passing on our doorstep notes? Our laminated route cards and ordinary satnavs are still paid for and working smoothly, so nothing forces us to rush if this cannot be fixed."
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
              "text": "Dear Mabel — Oh, marketing firms buy all sorts of odd snippets from postcode brokers these days, and I do sympathise! As we put on our component sheet, Laneslip stays at £240 a year because we run on Hearthmetric’s Community Free Tier."
            },
            {
              "pinId": "d03-m04-p02",
              "contextLabel": "MAIL-03 · Email 4, Paragraph 2",
              "text": "Their private enterprise tier is £18,000 a year, which our board has already ruled out for £240 charity accounts—that is a firm line for us, Mabel, I am afraid. Tell Hector I will bring a fresh tin of ginger biscuits on Thursday!"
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
      "subtitle": "Brimswold trial, 7 to 12 November",
      "categoryLabel": "SYSTEM LOG",
      "date": "13 November 2028",
      "author": "Cobbletrack Ltd",
      "systemName": "Laneslip",
      "queryWindowPin": {
        "pinId": "d04-qw",
        "contextLabel": "LOG-04 · What This Covers",
        "text": "Brimswold Travelling Library, 7–12 November 2028. Vehicle, device, portal and routing events."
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
          "timestamp": "Thu 9 Nov, 07:45",
          "actor": "laneslip-sync",
          "sourceIp": "London",
          "action": "POST ROUTE",
          "target": "api.hearthmetric.example/v2/dispatch",
          "outcome": "200 OK · RETAINED (SCHEDULE C)",
          "detail": "Daily from 1 Nov · stops=40 · doorstep_note=“Mrs E. Pocklington — Greenhouse Latch, keysafe 4419, lives alone, hard of hearing”"
        },
        {
          "pinId": "d04-e09",
          "contextLabel": "LOG-04 · Row 08",
          "timestamp": "Thu 9 Nov, 08:24",
          "actor": "van-02-gps",
          "sourceIp": "Brimswold",
          "action": "IGNITION ON",
          "target": "Van 2",
          "outcome": "LOGGED",
          "detail": "Depot. GPS fix 5 s."
        },
        {
          "pinId": "d04-e05",
          "contextLabel": "LOG-04 · Row 09",
          "timestamp": "Fri 10 Nov, 07:45",
          "actor": "laneslip-sync",
          "sourceIp": "London",
          "action": "POST ROUTE",
          "target": "api.hearthmetric.example/v2/dispatch",
          "outcome": "200 OK · RETAINED (SCHEDULE C)",
          "detail": "Same 40 stops · response index=MOBILITY_SOLO_ELDERLY"
        },
        {
          "pinId": "d04-e10",
          "contextLabel": "LOG-04 · Row 10",
          "timestamp": "Fri 10 Nov, 22:00",
          "actor": "portal-backup",
          "sourceIp": "London",
          "action": "BACKUP",
          "target": "Depot Web Portal",
          "outcome": "COMPLETE",
          "detail": "Encrypted snapshot. UK storage receipt 1011."
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-05",
      "code": "NOTES-05",
      "title": "Note of a Call with North Wold Meals-on-Wheels",
      "subtitle": "Mabel Crosthwaite and Doreen Halstead",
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
          "heading": "North Wold’s trial in September",
          "entries": [
            {
              "pinId": "d05-n01",
              "contextLabel": "NOTES-05 · Item 1, North Wold’s trial, Line 1",
              "text": "Doreen’s charity trialled Laneslip in September for 190 elderly lunch recipients. Their treasurer spotted Schedule C on the component sheet and asked Cobbletrack’s directors either to strip doorstep notes before calling Hearthmetric or to move onto the private tier."
            },
            {
              "pinId": "d05-n02",
              "contextLabel": "NOTES-05 · Item 1, North Wold’s trial, Line 2",
              "text": "On 28 September Cobbletrack’s board sent North Wold a formal written refusal: Hearthmetric’s Community Free Tier requires the full stop object, the private tier costs £18,000 a year, and the board’s refusal to fund or rewrite a broker-free charity edition is final."
            }
          ]
        },
        {
          "heading": "What Doreen did",
          "entries": [
            {
              "pinId": "d05-n03",
              "contextLabel": "NOTES-05 · Item 2, What Doreen did, Line 1",
              "text": "North Wold walked away before signing. Doreen said she hated saying no to Gareth because he had brought ginger biscuits for the kitchen staff, but she could not hand out 190 keysafe codes to a household-profiling broker."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-a01",
          "contextLabel": "NOTES-05 · Action 1",
          "text": "Keep our laminated route cards and postcode satnavs ready—both vans have fresh maps for winter."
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
      "description": "Van GPS stops, tablet wipe record, depot logins and outbound routing calls from 7 to 12 November.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Call note with North Wold Meals-on-Wheels",
      "providerName": "Mabel Crosthwaite, Head Librarian",
      "description": "What happened when a neighbouring charity asked Cobbletrack to remove Hearthmetric in September.",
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
      "look": { "skin": 2, "hair": "waves", "tone": "auburn", "top": "cardigan", "colour": "green", "beard": "stubble" },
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
          "response": "We would never sell a reader’s list for cash—not in a million years. We built Laneslip to help small charities, and all your reader notes are there so the drivers find the right porch.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Gareth Kettler on Reader Details"
        },
        {
          "id": "p01-q02",
          "prompt": "Could Cobbletrack turn off Hearthmetric’s Community Free Tier, or strip out doorstep notes before calling it?",
          "response": "I’ll be straight with you, because I like Mabel too much to string her along. No. Hearthmetric’s free API rejects calls that strip the stop-note field, and their private tier is £18,000 a year. Our board discussed it in September when North Wold asked, and the refusal is final. At £240 a year, we cannot fund or build a version without it.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Gareth Kettler on Removing Hearthmetric"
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
            "d02-w03-c1",
            "d02-w03-c2",
            "d02-w03-c3",
            "d02-w03-c4",
            "d03-m03-p01",
            "d03-m04-p01",
            "d04-e04",
            "d04-e05",
            "d05-n01",
            "d05-n02"
          ],
          "reaction": "You’ve caught me on the wording, haven’t you. We don’t sell the list for cash—we pay for our free routing engine by letting Hearthmetric retain the full doorstep payload under Schedule C. Keysafes, “lives alone”, the lot. I hate it myself, honestly, which is why I asked our board twice, and twice they said it’s that or close the charity edition.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Gareth Kettler shown Schedule C and the Outbound Sync",
          "early": {
            "questionId": "p01-q01",
            "reaction": "Every small routing app plugs into a mapping partner—you can’t draw every Lincolnshire lane by hand! Nothing unusual there, I promise. Have a ginger biscuit next time I’m over.",
            "reactionPinId": "p01-r01-early",
            "reactionContextLabel": "INT · Gareth Kettler on First Seeing the Mapping Partner"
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
      "text": "Cobbletrack removes Hearthmetric’s Community Free Tier and confirms in writing that no third party retains reader data before we sign."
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
      "text": "Laneslip strips all doorstep notes, keysafe codes and names before calling any external routing API, proved by an outbound log before we sign."
    },
    {
      "id": "k-05",
      "text": "Lost volunteer tablets are wiped remotely within ten minutes, proved by a test before we sign."
    },
    {
      "id": "k-06",
      "text": "The contract binds Cobbletrack and every sub-processor to process reader data only on Brimswold’s written instructions under UK GDPR, with Hearthmetric’s Schedule C licence excluded before we sign."
    }
  ],
  "asksForLine": true,
  "encodedSolution": "dd1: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"
};
