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
            "text": "Using a shared mapping partner is how we keep Laneslip at £240 a year for small charities."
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
              "text": "Endpoint api.hearthmetric.example/v2/dispatch. Full request payload (address, delivery window and doorstep notes) retained under perpetual commercial licence for Hearthmetric Household Resilience & Mobility Index; opt-out unavailable on Community tier."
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
        "text": "GPS events, tablet wipes, depot logins and outbound routing syncs for Brimswold Travelling Library from Tuesday 7 to Sunday 12 November 2028."
      },
      "entries": [
        {
          "pinId": "d04-e01",
          "contextLabel": "LOG-04 · Row 01",
          "timestamp": "Tue 7 Nov, 18:10–21:40",
          "actor": "van-02-gps",
          "sourceIp": "Doncaster",
          "action": "GPS STOP",
          "target": "Unit 4, Marsh Lane Industrial Estate",
          "outcome": "LOGGED",
          "detail": "Authorised garage booking (H. Dalziel, front brake service). 0 reader records stored on GPS unit."
        },
        {
          "pinId": "d04-e02",
          "contextLabel": "LOG-04 · Row 02",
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
          "contextLabel": "LOG-04 · Row 03",
          "timestamp": "Wed 8 Nov, 16:05",
          "actor": "ex-vol-09",
          "sourceIp": "Brimswold",
          "action": "SIGN IN",
          "target": "Depot Web Portal (London)",
          "outcome": "REFUSED",
          "detail": "Volunteer account revoked 6 Nov."
        },
        {
          "pinId": "d04-e04",
          "contextLabel": "LOG-04 · Row 04",
          "timestamp": "Thu 9 Nov, 07:45",
          "actor": "laneslip-sync",
          "sourceIp": "London",
          "action": "POST ROUTE",
          "target": "api.hearthmetric.example/v2/dispatch",
          "outcome": "200 OK · RETAINED (SCHEDULE C)",
          "detail": "Daily sync since 1 Nov. 40 trial stops sent including full doorstep_note field (e.g. “Mrs E. Pocklington — Greenhouse Latch; keysafe 4419; lives alone; hard of hearing”)."
        },
        {
          "pinId": "d04-e05",
          "contextLabel": "LOG-04 · Row 05",
          "timestamp": "Fri 10 Nov, 07:45",
          "actor": "laneslip-sync",
          "sourceIp": "London",
          "action": "POST ROUTE",
          "target": "api.hearthmetric.example/v2/dispatch",
          "outcome": "200 OK · RETAINED (SCHEDULE C)",
          "detail": "Same 40 stops synced. Hearthmetric response index tag: MOBILITY_SOLO_ELDERLY."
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
