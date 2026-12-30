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
