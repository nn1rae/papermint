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
  "encodedSolution": "dd1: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"
};
