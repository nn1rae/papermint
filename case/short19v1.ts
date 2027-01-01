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
      "FRIDAY"
    ],
    "slotsPerDay": 2,
    "slotLabels": [
      "MORNING",
      "AFTERNOON"
    ]
  },
  "id": "bellstock-pullcord-2028",
  "title": "Twelve Strangers Hold the Belfry Key",
  "clientOrganisation": "Spindlebeck Guild of Change Ringers",
  "clientSector": "Church bell-ringing guild, 8 towers",
  "supplierName": "Bellstock Digital Ltd",
  "proposedService": "Pullcord, for belfry door codes, practice rotas and safeguarding checks",
  "dataHeldSummary": "64 ringers across 8 parish towers, including 9 junior ringers’ emergency contacts and DBS check dates",
  "contractValueSummary": "£420 a year",
  "decisionDeadlineSummary": "Friday 20 October 2028, 17:00",
  "briefLeadText": "Nine children ring at St Jude’s on Thursdays. Their parents expect me to know who has a key. Now the October sheet says twelve guest codes, Sunday’s backup notice says zero readable files and our retired secretary has rung to query the tea rota. We’ve been trying Bellstock’s system since 2 October. I need to put a motion to the committee tonight. Shall I sign?",
  "managerName": "Wilfred Pennistone",
  "managerRole": "Tower Captain, St Jude’s",
  "places": [
    {
      "id": "place-01",
      "name": "St Jude’s Belfry",
      "kindLabel": "BELL TOWER · EIGHT BELLS",
      "city": "Spindlebeck",
      "summary": "Sixty-four stone steps up. Beeswax, wool sallies and a tin of shortbread behind the tenor rope.",
      "tileAccent": "amber"
    },
    {
      "id": "place-02",
      "name": "Bellstock",
      "kindLabel": "SUPPLIER · PARISH SOFTWARE",
      "city": "Durham",
      "summary": "Six engineers in a converted wool loft. They answer emails in plain English and rarely use exclamation marks.",
      "tileAccent": "mint"
    }
  ],
  "documents": [
    {
      "kind": "register",
      "id": "doc-01",
      "code": "SHEET-01",
      "title": "October Belfry Door Summary",
      "subtitle": "Spindlebeck Guild, 1 to 17 October",
      "categoryLabel": "DOOR SUMMARY",
      "date": "17 October 2028",
      "author": "Bellstock Digital Ltd",
      "headerNotePin": {
        "pinId": "d01-head",
        "contextLabel": "SHEET-01 · Heading",
        "text": "Printed by Pullcord on Tuesday 17 October 2028 at 09:05. Totals count every door code issued for a tower during the month, whether currently active or expired."
      },
      "columns": [
        "Tower",
        "Active ringers",
        "Regular codes",
        "Guest codes issued (Oct)"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d01-w01-c1",
              "contextLabel": "SHEET-01 · Row 01 Tower",
              "text": "St Jude’s, Spindlebeck (includes 9 juniors)"
            },
            {
              "pinId": "d01-w01-c2",
              "contextLabel": "SHEET-01 · Row 01 Active ringers",
              "text": "14"
            },
            {
              "pinId": "d01-w01-c3",
              "contextLabel": "SHEET-01 · Row 01 Regular codes",
              "text": "5"
            },
            {
              "pinId": "d01-w01-c4",
              "contextLabel": "SHEET-01 · Row 01 Guest codes issued (Oct)",
              "text": "12"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d01-w02-c1",
              "contextLabel": "SHEET-01 · Row 02 Tower",
              "text": "St Mary’s, Low Moor"
            },
            {
              "pinId": "d01-w02-c2",
              "contextLabel": "SHEET-01 · Row 02 Active ringers",
              "text": "9"
            },
            {
              "pinId": "d01-w02-c3",
              "contextLabel": "SHEET-01 · Row 02 Regular codes",
              "text": "3"
            },
            {
              "pinId": "d01-w02-c4",
              "contextLabel": "SHEET-01 · Row 02 Guest codes issued (Oct)",
              "text": "0"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d01-w03-c1",
              "contextLabel": "SHEET-01 · Row 03 Tower",
              "text": "All Hallows, Tarnham"
            },
            {
              "pinId": "d01-w03-c2",
              "contextLabel": "SHEET-01 · Row 03 Active ringers",
              "text": "8"
            },
            {
              "pinId": "d01-w03-c3",
              "contextLabel": "SHEET-01 · Row 03 Regular codes",
              "text": "3"
            },
            {
              "pinId": "d01-w03-c4",
              "contextLabel": "SHEET-01 · Row 03 Guest codes issued (Oct)",
              "text": "0"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d01-w04-c1",
              "contextLabel": "SHEET-01 · Row 04 Tower",
              "text": "St Giles, Fenbridge"
            },
            {
              "pinId": "d01-w04-c2",
              "contextLabel": "SHEET-01 · Row 04 Active ringers",
              "text": "7"
            },
            {
              "pinId": "d01-w04-c3",
              "contextLabel": "SHEET-01 · Row 04 Regular codes",
              "text": "2"
            },
            {
              "pinId": "d01-w04-c4",
              "contextLabel": "SHEET-01 · Row 04 Guest codes issued (Oct)",
              "text": "0"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d01-w05-c1",
              "contextLabel": "SHEET-01 · Row 05 Tower",
              "text": "Holy Trinity, Beckwith"
            },
            {
              "pinId": "d01-w05-c2",
              "contextLabel": "SHEET-01 · Row 05 Active ringers",
              "text": "7"
            },
            {
              "pinId": "d01-w05-c3",
              "contextLabel": "SHEET-01 · Row 05 Regular codes",
              "text": "2"
            },
            {
              "pinId": "d01-w05-c4",
              "contextLabel": "SHEET-01 · Row 05 Guest codes issued (Oct)",
              "text": "0"
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d01-w06-c1",
              "contextLabel": "SHEET-01 · Row 06 Tower",
              "text": "St Anne’s, Craghead"
            },
            {
              "pinId": "d01-w06-c2",
              "contextLabel": "SHEET-01 · Row 06 Active ringers",
              "text": "7"
            },
            {
              "pinId": "d01-w06-c3",
              "contextLabel": "SHEET-01 · Row 06 Regular codes",
              "text": "2"
            },
            {
              "pinId": "d01-w06-c4",
              "contextLabel": "SHEET-01 · Row 06 Guest codes issued (Oct)",
              "text": "0"
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d01-w07-c1",
              "contextLabel": "SHEET-01 · Row 07 Tower",
              "text": "St Peter’s, Mirkdale"
            },
            {
              "pinId": "d01-w07-c2",
              "contextLabel": "SHEET-01 · Row 07 Active ringers",
              "text": "6"
            },
            {
              "pinId": "d01-w07-c3",
              "contextLabel": "SHEET-01 · Row 07 Regular codes",
              "text": "2"
            },
            {
              "pinId": "d01-w07-c4",
              "contextLabel": "SHEET-01 · Row 07 Guest codes issued (Oct)",
              "text": "0"
            }
          ]
        },
        {
          "rowId": "row-08",
          "cells": [
            {
              "pinId": "d01-w08-c1",
              "contextLabel": "SHEET-01 · Row 08 Tower",
              "text": "St Luke’s, Thornwick"
            },
            {
              "pinId": "d01-w08-c2",
              "contextLabel": "SHEET-01 · Row 08 Active ringers",
              "text": "6"
            },
            {
              "pinId": "d01-w08-c3",
              "contextLabel": "SHEET-01 · Row 08 Regular codes",
              "text": "2"
            },
            {
              "pinId": "d01-w08-c4",
              "contextLabel": "SHEET-01 · Row 08 Guest codes issued (Oct)",
              "text": "0"
            }
          ]
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-02",
      "code": "FORM-02",
      "title": "Supplier Questions for Bellstock",
      "subtitle": "Asked by the guild, answered by Bellstock Digital Ltd",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "11 October 2028",
      "author": "Nadine Boateng",
      "respondentOrg": "Bellstock Digital Ltd",
      "attestationPin": {
        "pinId": "d02-att",
        "contextLabel": "FORM-02 · Signed",
        "text": "Answered by Nadine Boateng, Lead Engineer, on Wednesday 11 October 2028."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "GUEST DOOR CODES",
          "questionPin": {
            "pinId": "d02-r01-q",
            "contextLabel": "FORM-02 · Q1 Question",
            "text": "Who can issue a guest door code for a parish belfry, and how long does it last?"
          },
          "answerPin": {
            "pinId": "d02-r01-a",
            "contextLabel": "FORM-02 · Q1 Answer",
            "text": "Only the Tower Captain, confirmed with a two-factor sign-in code. Each visitor receives an individual one-day PIN that expires automatically at the end of the booking."
          },
          "commentaryPin": {
            "pinId": "d02-r01-c",
            "contextLabel": "FORM-02 · Q1 Note",
            "text": "Guest codes operate the belfry door keypad only. They carry zero access to rotas, member phone numbers or safeguarding records."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "SAFEGUARDING & BACKUPS",
          "questionPin": {
            "pinId": "d02-r02-q",
            "contextLabel": "FORM-02 · Q2 Question",
            "text": "Where are our 64 DBS records and junior ringers’ emergency contacts kept, and who at Bellstock can read them?"
          },
          "answerPin": {
            "pinId": "d02-r02-a",
            "contextLabel": "FORM-02 · Q2 Answer",
            "text": "In UK data centres only—primary in Manchester, nightly backup in Cardiff. The vault is locked with the Guild’s own key, so no Bellstock staff member can read a single record."
          },
          "commentaryPin": {
            "pinId": "d02-r02-c",
            "contextLabel": "FORM-02 · Q2 Note",
            "text": "Nightly backup checks verify that every encrypted file is intact while confirming zero records are readable without the Guild key."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "OFFICERS LEAVING",
          "questionPin": {
            "pinId": "d02-r03-q",
            "contextLabel": "FORM-02 · Q3 Question",
            "text": "When an officer steps down, what happens to their sign-in and their weekly copy of the practice rota?"
          },
          "answerPin": {
            "pinId": "d02-r03-a",
            "contextLabel": "FORM-02 · Q3 Answer",
            "text": "We close the account that day and take the officer off all circulars at the same time. We record any later sign-in attempt, even if it fails."
          },
          "commentaryPin": {
            "pinId": "d02-r03-c",
            "contextLabel": "FORM-02 · Q3 Note",
            "text": "The Monday officers’ sheet includes the names and telephone numbers of the adults on duty. Each officer gets a copy in the body of the email."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "LEAVING PULLCORD",
          "questionPin": {
            "pinId": "d02-r04-q",
            "contextLabel": "FORM-02 · Q4 Question",
            "text": "If the Guild decides not to continue, how do we take our records back?"
          },
          "answerPin": {
            "pinId": "d02-r04-a",
            "contextLabel": "FORM-02 · Q4 Answer",
            "text": "Within 48 hours we provide a plain spreadsheet of rotas and an encrypted export of safeguarding files that opens with your Guild key, then delete our copies 14 days after you confirm receipt in writing."
          },
          "commentaryPin": {
            "pinId": "d02-r04-c",
            "contextLabel": "FORM-02 · Q4 Note",
            "text": "No exit fee."
          }
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-03",
      "code": "MAIL-03",
      "title": "Emails about October’s Summary",
      "subtitle": "Spindlebeck Guild and Bellstock",
      "categoryLabel": "EMAIL",
      "date": "18 October 2028",
      "author": "Wilfred Pennistone",
      "messages": [
        {
          "messageId": "m01",
          "from": "Clemency Pinder, Guild Safeguarding Officer",
          "to": "Wilfred Pennistone, Tower Captain",
          "sentAt": "16 October 2028, 10:15",
          "subject": "Sunday’s backup line",
          "headerPin": {
            "pinId": "d03-m01-h",
            "contextLabel": "MAIL-03 · Email 1 Heading",
            "text": "Clemency Pinder, Guild Safeguarding Officer to Wilfred Pennistone, Tower Captain, 16 October 2028, 10:15. Subject: Sunday’s backup line"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m01-p01",
              "contextLabel": "MAIL-03 · Email 1, Paragraph 1",
              "text": "I ran my quarterly safeguarding check at half past nine this morning with our Guild key. All 64 files opened cleanly—55 adults and our 9 junior ringers, every DBS date right where it should be."
            },
            {
              "pinId": "d03-m01-p02",
              "contextLabel": "MAIL-03 · Email 1, Paragraph 2",
              "text": "What puzzled me was Sunday’s 02:15 automated backup notice, which read: “64 records checked, 0 readable without guild key”. Does “0 readable” mean our Cardiff backup is blank?"
            }
          ],
          "signature": "Clemency Pinder"
        },
        {
          "messageId": "m02",
          "from": "Wilfred Pennistone, Tower Captain",
          "to": "Nadine Boateng, Bellstock Digital Ltd",
          "sentAt": "17 October 2028, 09:40",
          "subject": "Twelve guest codes at St Jude’s",
          "headerPin": {
            "pinId": "d03-m02-h",
            "contextLabel": "MAIL-03 · Email 2 Heading",
            "text": "Wilfred Pennistone, Tower Captain to Nadine Boateng, Bellstock Digital Ltd, 17 October 2028, 09:40. Subject: Twelve guest codes at St Jude’s"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m02-p01",
              "contextLabel": "MAIL-03 · Email 2, Paragraph 1",
              "text": "Miss Boateng — I have just printed the October door summary. Against St Jude’s, where nine children ring every Thursday, it says twelve guest codes. I have never given our tower code to twelve strangers."
            },
            {
              "pinId": "d03-m02-p02",
              "contextLabel": "MAIL-03 · Email 2, Paragraph 2",
              "text": "On Sunday the backup notice said zero readable. And why is Bramwell Sugden in the activity count? He gave up the secretary’s job and left the Guild on 2 October. He rang yesterday to say I’d put down the same two people to make tea again."
            }
          ],
          "signature": "W. Pennistone, Tower Captain"
        },
        {
          "messageId": "m03",
          "from": "Nadine Boateng, Bellstock Digital Ltd",
          "to": "Wilfred Pennistone, Tower Captain",
          "sentAt": "17 October 2028, 11:05",
          "subject": "RE: Twelve guest codes at St Jude’s",
          "headerPin": {
            "pinId": "d03-m03-h",
            "contextLabel": "MAIL-03 · Email 3 Heading",
            "text": "Nadine Boateng, Bellstock Digital Ltd to Wilfred Pennistone, Tower Captain, 17 October 2028, 11:05. Subject: RE: Twelve guest codes at St Jude’s"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m03-p01",
              "contextLabel": "MAIL-03 · Email 3, Paragraph 1",
              "text": "Mr Pennistone, the October log covers deliveries as well as sign-ins. The Monday sheet goes out at eight. For the door numbers I’d look at your visitors’ book for Saturday the 14th."
            },
            {
              "pinId": "d03-m03-p02",
              "contextLabel": "MAIL-03 · Email 3, Paragraph 2",
              "text": "You are also welcome to ring me in Durham if you would rather go through the numbers aloud."
            }
          ],
          "signature": "Nadine Boateng, Lead Engineer"
        },
        {
          "messageId": "m04",
          "from": "Winifred Clough, Parish Verger",
          "to": "Wilfred Pennistone, Tower Captain",
          "sentAt": "18 October 2028, 08:20",
          "subject": "Spectacles and the biscuit tin",
          "headerPin": {
            "pinId": "d03-m04-h",
            "contextLabel": "MAIL-03 · Email 4 Heading",
            "text": "Winifred Clough, Parish Verger to Wilfred Pennistone, Tower Captain, 18 October 2028, 08:20. Subject: Spectacles and the biscuit tin"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m04-p01",
              "contextLabel": "MAIL-03 · Email 4, Paragraph 1",
              "text": "The gentleman from Kirkby-in-Marsh came back at quarter past six on Saturday for his spectacles. His code wouldn’t work so I let him in with my brass key. Also, Bramwell has just handed me his printout of Monday’s officers’ sheet. The bit at the top says Pullcord sent it straight to him at eight on the 16th. He’s circled the tea duty in red."
            }
          ],
          "signature": "Winifred"
        }
      ]
    },
    {
      "kind": "log",
      "sourceHeading": "From",
      "id": "doc-04",
      "code": "LOG-04",
      "title": "Pullcord October Audit & Keypad Log",
      "subtitle": "Spindlebeck Guild, 2 to 17 October",
      "categoryLabel": "SYSTEM LOG",
      "date": "17 October 2028",
      "author": "Bellstock Digital Ltd",
      "systemName": "Pullcord",
      "queryWindowPin": {
        "pinId": "d04-qw",
        "contextLabel": "LOG-04 · What This Covers",
        "text": "Spindlebeck Guild, 2 to 17 October 2028. Account changes, sign-ins, Monday post, keypad entries and backup checks."
      },
      "entries": [
        {
          "pinId": "d04-e01",
          "contextLabel": "LOG-04 · Row 01",
          "timestamp": "Mon 2 Oct, 16:04",
          "actor": "c.pinder",
          "sourceIp": "Spindlebeck",
          "action": "REVOKED",
          "target": "Account b.sugden",
          "outcome": "DONE",
          "detail": "Stepped down as secretary at 16:00. All sessions closed. No other Guild role."
        },
        {
          "pinId": "d04-e10",
          "contextLabel": "LOG-04 · Row 02",
          "timestamp": "Tue 3 Oct, 02:15",
          "actor": "pullcord-backup",
          "sourceIp": "vault-gb-01 (Manchester)",
          "action": "BACKUP VERIFY",
          "target": "vault-gb-02 (Cardiff)",
          "outcome": "64/64 INTACT",
          "detail": "Encrypted files. Checksums matched."
        },
        {
          "pinId": "d04-e02",
          "contextLabel": "LOG-04 · Row 03",
          "timestamp": "Wed 4 Oct, 09:18",
          "actor": "b.sugden",
          "sourceIp": "Home",
          "action": "SIGN IN",
          "target": "Guild portal",
          "outcome": "REFUSED",
          "detail": "Account revoked 2 Oct. Counted in monthly sign-in activity summary."
        },
        {
          "pinId": "d04-e11",
          "contextLabel": "LOG-04 · Row 04",
          "timestamp": "Sun 8 Oct, 02:15",
          "actor": "pullcord-backup",
          "sourceIp": "vault-gb-01 (Manchester)",
          "action": "BACKUP VERIFY",
          "target": "vault-gb-02 (Cardiff)",
          "outcome": "64/64 INTACT",
          "detail": "Encrypted files. Checksums matched."
        },
        {
          "pinId": "d04-e03",
          "contextLabel": "LOG-04 · Row 05",
          "timestamp": "Mon 9 Oct, 08:00",
          "actor": "pullcord-post",
          "sourceIp": "Manchester",
          "action": "SEND",
          "target": "b.sugden",
          "outcome": "DELIVERED",
          "detail": "Officers’ sheet including duty telephone numbers. Distribution list saved Mon 2 Oct at 09:00."
        },
        {
          "pinId": "d04-e04",
          "contextLabel": "LOG-04 · Row 06",
          "timestamp": "Mon 9 Oct, 19:42",
          "actor": "w.pennistone",
          "sourceIp": "Spindlebeck",
          "action": "APPROVED GUESTS",
          "target": "St Jude’s Belfry",
          "outcome": "12 PINS ISSUED",
          "detail": "County Six-Bell Striking Competition · 14 Oct 13:00–18:00 · 2FA verified · G-01 to G-12 individual · keypad only · safeguarding and rota disabled"
        },
        {
          "pinId": "d04-e05",
          "contextLabel": "LOG-04 · Row 07",
          "timestamp": "Sat 14 Oct, 13:05–17:45",
          "actor": "G-01..G-12",
          "sourceIp": "St Jude’s keypad",
          "action": "DOOR ENTRY",
          "target": "St Jude’s Belfry",
          "outcome": "ALLOWED",
          "detail": "12 visitors admitted. Guest access attempts on safeguarding vault: 0."
        },
        {
          "pinId": "d04-e06",
          "contextLabel": "LOG-04 · Row 08",
          "timestamp": "Sat 14 Oct, 18:14",
          "actor": "G-07 (R. Stead)",
          "sourceIp": "St Jude’s keypad",
          "action": "DOOR ENTRY",
          "target": "St Jude’s Belfry",
          "outcome": "REFUSED",
          "detail": "One-day guest PIN expired automatically at 18:00."
        },
        {
          "pinId": "d04-e07",
          "contextLabel": "LOG-04 · Row 09",
          "timestamp": "Sun 15 Oct, 02:15",
          "actor": "pullcord-backup",
          "sourceIp": "vault-gb-01 (Manchester)",
          "action": "BACKUP VERIFY",
          "target": "vault-gb-02 (Cardiff)",
          "outcome": "64/64 INTACT",
          "detail": "Encrypted safeguarding files. Checksums matched. Readable by Bellstock without Guild key: 0 of 64."
        },
        {
          "pinId": "d04-e08",
          "contextLabel": "LOG-04 · Row 10",
          "timestamp": "Mon 16 Oct, 08:00",
          "actor": "pullcord-post",
          "sourceIp": "Manchester",
          "action": "SEND",
          "target": "b.sugden",
          "outcome": "DELIVERED",
          "detail": "Officers’ sheet including duty telephone numbers. Distribution list saved Mon 2 Oct at 09:00."
        },
        {
          "pinId": "d04-e09",
          "contextLabel": "LOG-04 · Row 11",
          "timestamp": "Mon 16 Oct, 09:30",
          "actor": "c.pinder",
          "sourceIp": "Spindlebeck",
          "action": "OPEN VAULT",
          "target": "Safeguarding register",
          "outcome": "64/64 READABLE",
          "detail": "Guild key. Adult records 55, junior records 9. Bellstock staff accesses 0."
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-05",
      "code": "NOTES-05",
      "title": "St Jude’s Belfry Visitors’ Book & Note",
      "subtitle": "County Six-Bell Striking Competition, October 2028",
      "categoryLabel": "BELFRY NOTES",
      "date": "16 October 2028",
      "author": "Winifred Clough",
      "meetingLocation": "St Jude’s Vestry, Spindlebeck",
      "attendeesPin": {
        "pinId": "d05-who",
        "contextLabel": "NOTES-05 · Covering Line",
        "text": "Kept by Winifred Clough, Parish Verger. Two visiting bands came on Saturday 14 October for the County Six-Bell Striking Competition, 13:00 to 18:00."
      },
      "agendaItems": [
        {
          "heading": "Visiting bands on Saturday 14 October",
          "entries": [
            {
              "pinId": "d05-n01",
              "contextLabel": "NOTES-05 · Item 1, Visiting bands, Line 1",
              "text": "Kirkby-in-Marsh (6 ringers, led by R. Stead) and Alderby St Mary (6 ringers). Twelve visitors in all; no junior practice is held on Saturdays."
            },
            {
              "pinId": "d05-n02",
              "contextLabel": "NOTES-05 · Item 1, Visiting bands, Line 2",
              "text": "Mr Pennistone ticked the visiting-band approval box on Pullcord on Monday 9 October after tea so he would not have to stand on the cold stone steps for five hours letting people in."
            }
          ]
        },
        {
          "heading": "After six o’clock",
          "entries": [
            {
              "pinId": "d05-n03",
              "contextLabel": "NOTES-05 · Item 2, After six o’clock, Line 1",
              "text": "Mr Stead came back at 18:14 for his spectacles, which he had set beside the third bell. His keypad number refused him because six o’clock had passed, so I fetched my brass vestry key."
            }
          ]
        },
        {
          "heading": "Bramwell Sugden",
          "entries": [
            {
              "pinId": "d05-n04",
              "contextLabel": "NOTES-05 · Item 3, Bramwell Sugden, Line 1",
              "text": "Wednesday 4 October, Bramwell couldn’t sign in to check the time. Thursday 12 October, he brought the officers’ sheet to the vestry. Saw his own address on it, sent by Pullcord on Monday the 9th. He asked me to cross out his number as he’d left. It’s still on the spare teapot."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-a01",
          "contextLabel": "NOTES-05 · Action 1",
          "text": "Buy another tin of shortbread before Thursday practice."
        },
        {
          "pinId": "d05-a02",
          "contextLabel": "NOTES-05 · Action 2",
          "text": "Oil the third-bell stay before winter."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Pullcord October audit & keypad log",
      "providerName": "Bellstock Digital Ltd",
      "description": "October account activity, weekly deliveries, guest approvals, door entries and backup checks.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "St Jude’s visitors’ book & verger’s note",
      "providerName": "Winifred Clough, Parish Verger",
      "description": "Who visited St Jude’s belfry on Saturday 14 October, and notes from the vestry.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Nadine Boateng",
      "role": "Lead Engineer",
      "organisation": "Bellstock Digital Ltd",
      "location": "By telephone from Durham",
      "look": {
        "skin": 5,
        "hair": "bun",
        "tone": "black",
        "top": "jumper",
        "colour": "navy",
        "specs": "square"
      },
      "bio": "Built Pullcord after running payroll software for a water board. Prefers logs to adjectives.",
      "openingLine": "Good morning. Pullcord logs every door code and backup check to the minute. Ask whatever you need.",
      "defaultPinReaction": "I have nothing further to add to that item.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "d03-m03-h",
          "d03-m03-p01",
          "d03-m03-p02"
        ],
        "reaction": "I wrote that myself. It stands as written."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "How can twelve guest codes appear for St Jude’s if the Tower Captain says he never shared the tower code?",
          "response": "Because he did not share the tower code—which is the point of Pullcord. A Tower Captain approves a visiting booking with a two-factor code, and Pullcord issues individual one-day PINs that expire on the hour and never touch safeguarding. The monthly sheet simply counts every code issued during the month.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Nadine Boateng on Guest Codes"
        },
        {
          "id": "p01-q02",
          "prompt": "Why did Sunday’s backup notice say zero of 64 safeguarding records were readable?",
          "response": "Because our backup worker does not hold your Guild key. It checks that all 64 encrypted files in Manchester match the copy in Cardiff, and prints zero readable to confirm that Bellstock staff cannot read your DBS records. If that number ever said 64 readable by us, you ought to sack us.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Nadine Boateng on the Backup Notice"
        },
        {
          "id": "p01-q03",
          "prompt": "What happens to the Monday post when a secretary leaves? And why is Bramwell Sugden still in the activity count?",
          "response": "I checked his account myself. Mrs Pinder closed it at 16:04 on the 2nd. The count includes a refused sign-in two days later. The post should take its addresses from the current officers each week.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Nadine Boateng on Bramwell Sugden"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d01-head",
            "d01-w01-c1",
            "d01-w01-c4",
            "d03-m02-p01",
            "d04-e04",
            "d05-n01",
            "d05-n02"
          ],
          "reaction": "Two six-bell bands on Saturday 14 October—Kirkby-in-Marsh and Alderby St Mary—approved with Mr Pennistone’s own two-factor code on 9 October at 19:42. Twelve individual PINs, dead at 18:00, keypad only. Zero safeguarding access.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Nadine Boateng shown the Twelve Guest Codes"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-m01-p01",
            "d03-m01-p02",
            "d04-e07",
            "d04-e09"
          ],
          "reaction": "64 of 64 intact between Manchester and Cardiff, 0 readable by us, and 64 of 64 opened by Mrs Pinder the next morning with your own key. That is what client-key encryption looks like when it works.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Nadine Boateng shown the Safeguarding Check"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d02-r03-a",
            "d02-r03-c",
            "d03-m02-p02",
            "d03-m03-p01",
            "d03-m04-p01",
            "d04-e01",
            "d04-e02",
            "d04-e03",
            "d04-e08",
            "d05-n04"
          ],
          "reaction": "I’ve checked the post book now. We copied the addresses into the Monday job when we set up the trial. Bramwell was still secretary that morning. He got both sheets, phone numbers and all. I can stop the job now, rebuild the list from current roles and run a dummy mailing this afternoon. Will you sit in on it?",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Nadine Boateng shown Bramwell Sugden",
          "early": {
            "questionId": "p01-q03",
            "reaction": "We put Monday post and account activity in the same log. You can ask for the October extract.",
            "reactionPinId": "p01-r03-early",
            "reactionContextLabel": "INT · Nadine Boateng on the October extract"
          }
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d04-e05",
            "d04-e06",
            "d05-n03"
          ],
          "reaction": "G-07 tried the door fourteen minutes past expiry and was refused. I am glad he got his spectacles back, though I cannot vouch for the shortbread.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Nadine Boateng shown the Refused PIN"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that guest door codes need Tower Captain approval and expire at the end of the booking."
      },
      {
        "id": "c-02",
        "text": "The supplier says that former officers lose portal access and stop receiving circulars on the day they leave."
      },
      {
        "id": "c-03",
        "text": "The supplier says that safeguarding records stay in the UK and cannot be read by supplier staff."
      },
      {
        "id": "c-04",
        "text": "The supplier says that visiting ringers have door access only and cannot open safeguarding records."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Pullcord still emailed the Monday officers’ sheet to the retired secretary after his account closed."
      },
      {
        "id": "e-02",
        "text": "The nightly safeguarding backup was blank and left zero files readable."
      },
      {
        "id": "e-03",
        "text": "Twelve guest codes were issued for St Jude’s without Tower Captain approval."
      },
      {
        "id": "e-04",
        "text": "Visiting ringers used guest codes to open junior ringers’ safeguarding files."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Former officers could keep receiving duty rotas with the names and telephone numbers of adult ringers."
      },
      {
        "id": "m-02",
        "text": "Safeguarding records and DBS dates could be lost if the primary server fails."
      },
      {
        "id": "m-03",
        "text": "Strangers could enter St Jude’s belfry during Thursday junior practice."
      },
      {
        "id": "m-04",
        "text": "Unvetted visitors could read junior ringers’ emergency contacts and DBS checks."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "All twelve October guest codes are revoked, with written proof, before we sign."
    },
    {
      "id": "k-02",
      "text": "Bellstock checks every scheduled mailing against current Guild roles and supplies a signed list of recipients before we sign."
    },
    {
      "id": "k-03",
      "text": "Bellstock unlocks the safeguarding vault during nightly backup checks so every file reads cleanly before we sign."
    },
    {
      "id": "k-04",
      "text": "Former officers are dropped from Monday post automatically, with a witnessed test mailing after a dummy retirement before signature."
    },
    {
      "id": "k-05",
      "text": "Monthly door summaries show active codes and expired one-day codes in separate columns."
    },
    {
      "id": "k-06",
      "text": "Weekly post is suspended until the Tower Captain verifies a fresh list of serving officers before we sign."
    }
  ],
  "encodedSolution": "dd1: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"
};
