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
