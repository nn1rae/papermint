import type { CaseDefinition } from '../src/engine/types';

export const SHORT_19: CaseDefinition = {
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
  "briefLeadText": "Nine children ring at St Jude’s every Thursday evening, and I have never once handed out the belfry code without knowing whose pocket it was going into. Bellstock has been running our trial since 2 October. On Tuesday I printed the October door summary, and under St Jude’s it says twelve guest codes. Worse, the Sunday backup notice says zero of our 64 safeguarding files were readable, and our retired secretary’s name has turned up in the October activity count. Our committee meets tonight. Shall I sign?",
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
            "text": "What happens when a guild officer steps down?"
          },
          "answerPin": {
            "pinId": "d02-r03-a",
            "contextLabel": "FORM-02 · Q3 Answer",
            "text": "Their account is revoked on the same day. Any later attempt to sign in is refused and written into the monthly activity log."
          },
          "commentaryPin": {
            "pinId": "d02-r03-c",
            "contextLabel": "FORM-02 · Q3 Note",
            "text": "We keep refused sign-ins visible in the audit trail so officers can see that a lock actually held."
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
              "text": "On top of that, Sunday’s backup notice says zero of 64 safeguarding records were readable, and Bramwell Sugden’s name appeared in the October sign-in count even though Bramwell retired as secretary on 2 October. Please explain before Friday."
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
              "text": "Mr Pennistone — Every code, backup check and sign-in attempt is recorded in your October audit log, which your analyst may pull in full. I suggest reading it beside St Jude’s own calendar for Saturday 14 October."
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
              "text": "Just to let you know, that nice gentleman from Kirkby-in-Marsh who left his spectacles beside the third bell on Saturday came back at quarter past six. His door code would not let him in, so I unlocked the belfry with my brass vestry key and he took a piece of shortbread on his way down."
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
        "text": "Account changes, sign-ins, door-code approvals, keypad entries and selected nightly backup checks for Spindlebeck Guild from Monday 2 October to Tuesday 17 October 2028."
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
          "detail": "Reason recorded: “Stepped down as guild secretary at 16:00”. All active sessions closed."
        },
        {
          "pinId": "d04-e08",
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
          "pinId": "d04-e09",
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
          "timestamp": "Mon 9 Oct, 19:42",
          "actor": "w.pennistone",
          "sourceIp": "Spindlebeck",
          "action": "APPROVED GUESTS",
          "target": "St Jude’s Belfry",
          "outcome": "12 PINS ISSUED",
          "detail": "County Six-Bell Striking Competition · 14 Oct 13:00–18:00 · 2FA verified · G-01 to G-12 individual · keypad only · safeguarding and rota disabled"
        },
        {
          "pinId": "d04-e04",
          "contextLabel": "LOG-04 · Row 06",
          "timestamp": "Sat 14 Oct, 13:05–17:45",
          "actor": "G-01..G-12",
          "sourceIp": "St Jude’s keypad",
          "action": "DOOR ENTRY",
          "target": "St Jude’s Belfry",
          "outcome": "ALLOWED",
          "detail": "12 visitors admitted. Guest access attempts on safeguarding vault: 0."
        },
        {
          "pinId": "d04-e05",
          "contextLabel": "LOG-04 · Row 07",
          "timestamp": "Sat 14 Oct, 18:14",
          "actor": "G-07 (R. Stead)",
          "sourceIp": "St Jude’s keypad",
          "action": "DOOR ENTRY",
          "target": "St Jude’s Belfry",
          "outcome": "REFUSED",
          "detail": "One-day guest PIN expired automatically at 18:00."
        },
        {
          "pinId": "d04-e06",
          "contextLabel": "LOG-04 · Row 08",
          "timestamp": "Sun 15 Oct, 02:15",
          "actor": "pullcord-backup",
          "sourceIp": "vault-gb-01 (Manchester)",
          "action": "BACKUP VERIFY",
          "target": "vault-gb-02 (Cardiff)",
          "outcome": "64/64 INTACT",
          "detail": "Encrypted safeguarding files. Checksums matched. Readable by Bellstock without Guild key: 0 of 64."
        },
        {
          "pinId": "d04-e07",
          "contextLabel": "LOG-04 · Row 09",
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
              "text": "Bramwell told me on Thursday night that he clean forgot he had retired as secretary on 2 October and tried to sign into Pullcord on Wednesday morning to check practice times. He said it slammed the door in his face, which he thought very proper."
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
      "description": "Every account change, guest code approval, keypad entry and backup check from 2 to 17 October.",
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
      "look": { "skin": 5, "hair": "bun", "tone": "black", "top": "jumper", "colour": "navy", "specs": "square" },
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
          "prompt": "Why did Bramwell Sugden’s name appear in October’s sign-in count after he retired?",
          "response": "Because the count includes refused sign-ins as well as accepted ones. Mrs Pinder revoked his account four minutes after he stepped down on 2 October. On 4 October he tried to sign in, and Pullcord refused him.",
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
            "d04-e03",
            "d05-n01",
            "d05-n02"
          ],
          "reaction": "Two six-bell bands on Saturday 14 October—Kirkby-in-Marsh and Alderby St Mary—approved with Mr Pennistone’s own two-factor code on 9 October at 19:42. Twelve individual PINs, dead at 18:00, keypad only. Zero safeguarding access.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Nadine Boateng shown the Twelve Guest Codes",
          "early": {
            "questionId": "p01-q01",
            "reaction": "Twelve guest codes were issued for St Jude’s in October. The monthly sheet totals every code created in the month, which is what the committee asked it to print.",
            "reactionPinId": "p01-r01-early",
            "reactionContextLabel": "INT · Nadine Boateng on First Seeing the Twelve Codes"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-m01-p01",
            "d03-m01-p02",
            "d04-e06",
            "d04-e07"
          ],
          "reaction": "64 of 64 intact between Manchester and Cardiff, 0 readable by us, and 64 of 64 opened by Mrs Pinder the next morning with your own key. That is what client-key encryption looks like when it works.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Nadine Boateng shown the Safeguarding Check"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d03-m02-p02",
            "d04-e01",
            "d04-e02",
            "d05-n04"
          ],
          "reaction": "Revoked at 16:04 on Monday, refused at 09:18 on Wednesday. A retired officer testing the lock by mistake is the cleanest check you will ever get.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Nadine Boateng shown Bramwell Sugden"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d03-m04-p01",
            "d04-e04",
            "d04-e05",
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
        "text": "The supplier says that retired officers lose access on the day they step down."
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
        "text": "A retired guild secretary signed back into the portal after stepping down."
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
        "text": "Former officers could keep reading ringers’ personal details after leaving."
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
      "text": "Bellstock keeps all guild records safe and handles safeguarding matters with appropriate sensitivity."
    },
    {
      "id": "k-03",
      "text": "Bellstock unlocks the safeguarding vault during nightly backup checks so every file reads cleanly before we sign."
    },
    {
      "id": "k-04",
      "text": "Former officers lose access on the day they step down, and a blocked sign-in is shown to us before we sign."
    },
    {
      "id": "k-05",
      "text": "Monthly door summaries show active codes and expired one-day codes in separate columns."
    },
    {
      "id": "k-06",
      "text": "Visiting bands are barred from using Pullcord guest codes, and all visitors use the permanent tower code instead."
    }
  ],
  "encodedSolution": "dd1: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"
};
