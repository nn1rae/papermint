import type { CaseDefinition } from '../src/engine/types';

export const SHORT_03: CaseDefinition = {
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
  "id": "sawdust-ledger-2027",
  "title": "First Monday of the Month",
  "clientOrganisation": "Bellwether’s Travelling Circus",
  "clientSector": "Travelling circus, founded 1888",
  "supplierName": "Sawdust Ledger Ltd",
  "proposedService": "An online safety book for the tent, the rigging and the performers",
  "dataHeldSummary": "Rigging checks for every show, and the medical notes and next of kin of 61 performers",
  "contractValueSummary": "£9,750 a year",
  "decisionDeadlineSummary": "Friday 14 May 2027, 17:00",
  "briefLeadText": "We have lost the safety book twice, once to a river and once to a goat. Sawdust Ledger keeps a copy every night and proves that it works on the first Monday of every month. Without the book, nobody flies. Read their papers and tell me today.",
  "managerName": "Cosima Bellwether",
  "managerRole": "Ringmaster",
  "places": [
    {
      "id": "place-01",
      "name": "The Big Top",
      "kindLabel": "CIRCUS · ONE TENT",
      "city": "This week, Much Haddle",
      "summary": "Sixty-one performers, four miles of rope and a goat on a final warning.",
      "tileAccent": "coral"
    },
    {
      "id": "place-02",
      "name": "Sawdust Ledger",
      "kindLabel": "SUPPLIER · TWO ROOMS",
      "city": "Hereford",
      "summary": "Four people. The office is locked at weekends.",
      "tileAccent": "white"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "FORM-01",
      "title": "The Circus Safety Book",
      "subtitle": "Questions from the ringmaster to Sawdust Ledger",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "10 May 2027",
      "author": "Maud Tillotson",
      "respondentOrg": "Sawdust Ledger Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "FORM-01 · Signature",
        "text": "Signed for the company by Maud Tillotson, Managing Director, 10 May 2027."
      },
      "rows": [
        {
          "rowId": "r01",
          "refCode": "Q1",
          "domain": "Copies",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "FORM-01 [Q1] Question",
            "text": "We give two shows on Saturdays. How often do you copy the book?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "FORM-01 [Q1] Answer",
            "text": "EVERY NIGHT"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "FORM-01 [Q1] Note",
            "text": "At 02:00 we copy the whole book, including the signed sheets for both shows."
          }
        },
        {
          "rowId": "r02",
          "refCode": "Q2",
          "domain": "Proof",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "FORM-01 [Q2] Question",
            "text": "How do you know that a copy can be restored?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "FORM-01 [Q2] Answer",
            "text": "WE TEST IT"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "FORM-01 [Q2] Note",
            "text": "On the first Monday of every month we restore the newest copy in full and count the files. Every test has passed."
          }
        },
        {
          "rowId": "r03",
          "refCode": "Q3",
          "domain": "Where",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "FORM-01 [Q3] Question",
            "text": "Where is the copy kept?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "FORM-01 [Q3] Answer",
            "text": "CORK, IRELAND"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 [Q3] Note",
            "text": "In a locked data centre, a long way from our own office."
          }
        },
        {
          "rowId": "r04",
          "refCode": "Q4",
          "domain": "Medical notes",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "FORM-01 [Q4] Question",
            "text": "Can your staff read the performers’ medical notes?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "FORM-01 [Q4] Answer",
            "text": "NO"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "FORM-01 [Q4] Note",
            "text": "They are locked with a key that only the circus holds."
          }
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-02",
      "code": "TEST-02",
      "title": "Restore Tests, 2027",
      "subtitle": "Sawdust Ledger · January to May",
      "categoryLabel": "TEST RECORD",
      "date": "4 May 2027",
      "author": "Ivo Pell",
      "headerNotePin": {
        "pinId": "d02-head",
        "contextLabel": "TEST-02 · Heading",
        "text": "One full restore on the first Monday of each month. Tested and signed by Ivo Pell."
      },
      "columns": [
        "Date",
        "Files restored",
        "Time taken",
        "Result",
        "Signed"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d02-w01-c1",
              "contextLabel": "TEST-02 · Row 01 Date",
              "text": "4 January"
            },
            {
              "pinId": "d02-w01-c2",
              "contextLabel": "TEST-02 · Row 01 Files restored",
              "text": "48,212"
            },
            {
              "pinId": "d02-w01-c3",
              "contextLabel": "TEST-02 · Row 01 Time taken",
              "text": "41 minutes"
            },
            {
              "pinId": "d02-w01-c4",
              "contextLabel": "TEST-02 · Row 01 Result",
              "text": "Pass"
            },
            {
              "pinId": "d02-w01-c5",
              "contextLabel": "TEST-02 · Row 01 Signed",
              "text": "I. Pell"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d02-w02-c1",
              "contextLabel": "TEST-02 · Row 02 Date",
              "text": "1 February"
            },
            {
              "pinId": "d02-w02-c2",
              "contextLabel": "TEST-02 · Row 02 Files restored",
              "text": "48,212"
            },
            {
              "pinId": "d02-w02-c3",
              "contextLabel": "TEST-02 · Row 02 Time taken",
              "text": "41 minutes"
            },
            {
              "pinId": "d02-w02-c4",
              "contextLabel": "TEST-02 · Row 02 Result",
              "text": "Pass"
            },
            {
              "pinId": "d02-w02-c5",
              "contextLabel": "TEST-02 · Row 02 Signed",
              "text": "I. Pell"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d02-w03-c1",
              "contextLabel": "TEST-02 · Row 03 Date",
              "text": "1 March"
            },
            {
              "pinId": "d02-w03-c2",
              "contextLabel": "TEST-02 · Row 03 Files restored",
              "text": "48,212"
            },
            {
              "pinId": "d02-w03-c3",
              "contextLabel": "TEST-02 · Row 03 Time taken",
              "text": "41 minutes"
            },
            {
              "pinId": "d02-w03-c4",
              "contextLabel": "TEST-02 · Row 03 Result",
              "text": "Pass"
            },
            {
              "pinId": "d02-w03-c5",
              "contextLabel": "TEST-02 · Row 03 Signed",
              "text": "I. Pell"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d02-w04-c1",
              "contextLabel": "TEST-02 · Row 04 Date",
              "text": "5 April"
            },
            {
              "pinId": "d02-w04-c2",
              "contextLabel": "TEST-02 · Row 04 Files restored",
              "text": "48,212"
            },
            {
              "pinId": "d02-w04-c3",
              "contextLabel": "TEST-02 · Row 04 Time taken",
              "text": "41 minutes"
            },
            {
              "pinId": "d02-w04-c4",
              "contextLabel": "TEST-02 · Row 04 Result",
              "text": "Pass"
            },
            {
              "pinId": "d02-w04-c5",
              "contextLabel": "TEST-02 · Row 04 Signed",
              "text": "I. Pell"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d02-w05-c1",
              "contextLabel": "TEST-02 · Row 05 Date",
              "text": "3 May"
            },
            {
              "pinId": "d02-w05-c2",
              "contextLabel": "TEST-02 · Row 05 Files restored",
              "text": "48,212"
            },
            {
              "pinId": "d02-w05-c3",
              "contextLabel": "TEST-02 · Row 05 Time taken",
              "text": "41 minutes"
            },
            {
              "pinId": "d02-w05-c4",
              "contextLabel": "TEST-02 · Row 05 Result",
              "text": "Pass"
            },
            {
              "pinId": "d02-w05-c5",
              "contextLabel": "TEST-02 · Row 05 Signed",
              "text": "I. Pell"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-03",
      "code": "LOG-03",
      "title": "Copy Server, Early May",
      "subtitle": "Printed for Bellwether’s",
      "categoryLabel": "SERVER LOG",
      "date": "4 May 2027",
      "author": "Nan Quill",
      "systemName": "Sawdust Ledger copy server",
      "sourceHeading": "From",
      "queryWindowPin": {
        "pinId": "d03-qw",
        "contextLabel": "LOG-03 · What This Covers",
        "text": "Copy server, all events including the office alarm. Friday 30 April, 18:00 to Tuesday 4 May 2027, 12:00. No filters applied."
      },
      "entries": [
        {
          "pinId": "d03-e01",
          "contextLabel": "LOG-03 · Row 01",
          "timestamp": "Fri 30 April, 18:02",
          "actor": "office",
          "sourceIp": "local",
          "action": "LOCK UP",
          "target": "Hereford office",
          "outcome": "DONE",
          "detail": "Alarm on. Both rooms clear."
        },
        {
          "pinId": "d03-e02",
          "contextLabel": "LOG-03 · Row 02",
          "timestamp": "Sat 1 May, 02:00",
          "actor": "nightly copy",
          "sourceIp": "local",
          "action": "COPY",
          "target": "To Cork",
          "outcome": "DONE",
          "detail": "52,977 files."
        },
        {
          "pinId": "d03-e03",
          "contextLabel": "LOG-03 · Row 03",
          "timestamp": "Sun 2 May, 02:00",
          "actor": "nightly copy",
          "sourceIp": "local",
          "action": "COPY",
          "target": "To Cork",
          "outcome": "DONE",
          "detail": "53,004 files."
        },
        {
          "pinId": "d03-e04",
          "contextLabel": "LOG-03 · Row 04",
          "timestamp": "Mon 3 May, 02:00",
          "actor": "nightly copy",
          "sourceIp": "local",
          "action": "COPY",
          "target": "To Cork",
          "outcome": "DONE",
          "detail": "53,004 files."
        },
        {
          "pinId": "d03-e05",
          "contextLabel": "LOG-03 · Row 05",
          "timestamp": "Tue 4 May, 02:00",
          "actor": "nightly copy",
          "sourceIp": "local",
          "action": "COPY",
          "target": "To Cork",
          "outcome": "DONE",
          "detail": "53,010 files."
        },
        {
          "pinId": "d03-e06",
          "contextLabel": "LOG-03 · Row 06",
          "timestamp": "Tue 4 May, 08:55",
          "actor": "office",
          "sourceIp": "local",
          "action": "UNLOCK",
          "target": "Hereford office",
          "outcome": "DONE",
          "detail": "Alarm off. Front door."
        },
        {
          "pinId": "d03-e07",
          "contextLabel": "LOG-03 · Row 07",
          "timestamp": "Tue 4 May, 09:20",
          "actor": "n.quill",
          "sourceIp": "192.0.2.33",
          "action": "OPEN",
          "target": "Medical note, performer 17",
          "outcome": "REFUSED",
          "detail": "Locked. The customer holds the key."
        },
        {
          "pinId": "d03-e08",
          "contextLabel": "LOG-03 · Row 08",
          "timestamp": "Tue 4 May, 12:00",
          "actor": "n.quill",
          "sourceIp": "192.0.2.33",
          "action": "PRINT",
          "target": "This log",
          "outcome": "DONE",
          "detail": "Office printer. One copy."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "ROTA-04",
      "title": "Who Is In",
      "subtitle": "Sawdust Ledger office calendar",
      "categoryLabel": "ROTA",
      "date": "26 April 2027",
      "author": "Nan Quill",
      "headerNotePin": {
        "pinId": "d04-head",
        "contextLabel": "ROTA-04 · Heading",
        "text": "Fortnight from 26 April 2027. Friday post goes with whoever locks up."
      },
      "columns": [
        "Name",
        "26 to 30 April",
        "3 May",
        "4 to 7 May"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d04-w01-c1",
              "contextLabel": "ROTA-04 · Row 01 Name",
              "text": "Maud Tillotson"
            },
            {
              "pinId": "d04-w01-c2",
              "contextLabel": "ROTA-04 · Row 01 26 to 30 April",
              "text": "In"
            },
            {
              "pinId": "d04-w01-c3",
              "contextLabel": "ROTA-04 · Row 01 3 May",
              "text": "Bank holiday"
            },
            {
              "pinId": "d04-w01-c4",
              "contextLabel": "ROTA-04 · Row 01 4 to 7 May",
              "text": "In. Lock up Friday"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d04-w02-c1",
              "contextLabel": "ROTA-04 · Row 02 Name",
              "text": "Nan Quill"
            },
            {
              "pinId": "d04-w02-c2",
              "contextLabel": "ROTA-04 · Row 02 26 to 30 April",
              "text": "In"
            },
            {
              "pinId": "d04-w02-c3",
              "contextLabel": "ROTA-04 · Row 02 3 May",
              "text": "Bank holiday"
            },
            {
              "pinId": "d04-w02-c4",
              "contextLabel": "ROTA-04 · Row 02 4 to 7 May",
              "text": "In. Open up Tuesday"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d04-w03-c1",
              "contextLabel": "ROTA-04 · Row 03 Name",
              "text": "Ivo Pell"
            },
            {
              "pinId": "d04-w03-c2",
              "contextLabel": "ROTA-04 · Row 03 26 to 30 April",
              "text": "Away, walking in the Cairngorms"
            },
            {
              "pinId": "d04-w03-c3",
              "contextLabel": "ROTA-04 · Row 03 3 May",
              "text": "Away"
            },
            {
              "pinId": "d04-w03-c4",
              "contextLabel": "ROTA-04 · Row 03 4 to 7 May",
              "text": "Back on the 4th"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d04-w04-c1",
              "contextLabel": "ROTA-04 · Row 04 Name",
              "text": "Gwil Sparrow"
            },
            {
              "pinId": "d04-w04-c2",
              "contextLabel": "ROTA-04 · Row 04 26 to 30 April",
              "text": "In. Lock up Friday"
            },
            {
              "pinId": "d04-w04-c3",
              "contextLabel": "ROTA-04 · Row 04 3 May",
              "text": "Bank holiday"
            },
            {
              "pinId": "d04-w04-c4",
              "contextLabel": "ROTA-04 · Row 04 4 to 7 May",
              "text": "Away"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-05",
      "code": "MAIL-05",
      "title": "Is Cork All Right?",
      "subtitle": "Bellwether’s and its solicitor",
      "categoryLabel": "EMAIL",
      "date": "11 May 2027",
      "author": "Peregrine Ashdown",
      "messages": [
        {
          "messageId": "m01",
          "from": "Cosima Bellwether",
          "to": "Peregrine Ashdown, solicitor",
          "sentAt": "11 May 2027, 09:10",
          "subject": "Is Cork all right?",
          "headerPin": {
            "pinId": "d05-m01-h",
            "contextLabel": "MAIL-05 · Email 1 Heading",
            "text": "Cosima Bellwether to Peregrine Ashdown, solicitor, 11 May 2027, 09:10. Subject: Is Cork all right?"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m01-p01",
              "contextLabel": "MAIL-05 · Email 1, Paragraph 1",
              "text": "The copy of our book would live in Ireland. There are medical notes in it. Is that allowed?"
            }
          ],
          "signature": "C.B."
        },
        {
          "messageId": "m02",
          "from": "Peregrine Ashdown, solicitor",
          "to": "Cosima Bellwether",
          "sentAt": "11 May 2027, 11:45",
          "subject": "RE: Is Cork all right?",
          "headerPin": {
            "pinId": "d05-m02-h",
            "contextLabel": "MAIL-05 · Email 2 Heading",
            "text": "Peregrine Ashdown, solicitor to Cosima Bellwether, 11 May 2027, 11:45. Subject: RE: Is Cork all right?"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m02-p01",
              "contextLabel": "MAIL-05 · Email 2, Paragraph 1",
              "text": "Yes. UK law lets personal data go to Ireland without extra paperwork. Write the location into the contract, so that it cannot move without your say."
            },
            {
              "pinId": "d05-m02-p02",
              "contextLabel": "MAIL-05 · Email 2, Paragraph 2",
              "text": "I am sorry to hear about the goat."
            }
          ],
          "signature": "P. Ashdown"
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Office calendar",
      "providerName": "Sawdust Ledger, Nan Quill",
      "description": "Who was at work around the last test.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Solicitor’s reply about Cork",
      "providerName": "Bellwether’s, wagon 2",
      "description": "Whether the copy may be kept in Ireland.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Ivo Pell",
      "role": "Systems Keeper",
      "organisation": "Sawdust Ledger Ltd",
      "location": "Hereford",
      "look": { "skin": 2, "hair": "crop", "tone": "blond", "top": "shirt", "colour": "blue" },
      "bio": "Looks after the server and signs the test record. Recently sunburnt.",
      "openingLine": "Come in. Mind the boots, they are drying.",
      "defaultPinReaction": "I’d have to look in my daybook. I index it on Sundays.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02"
        ],
        "reaction": "Mine. Green file, behind the guarantee for the printer."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "How do you do a restore test?",
          "response": "Start with an empty machine. Bring the whole copy back, count the files, stop the clock. Best part of an hour. In January I finished the crossword.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Ivo Pell on Restore Tests"
        },
        {
          "id": "p01-q02",
          "prompt": "Does the nightly copy ever fail?",
          "response": "Not since last summer. Runs at two. I read the file count every morning. Before the kettle’s boiled, I know how the night went.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Ivo Pell on the Nightly Copy"
        },
        {
          "id": "p01-q03",
          "prompt": "Who did this year’s restore tests?",
          "response": "I did, every one. First Monday of the month, me and a pot of coffee. That is my name on all five.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Ivo Pell on Who Tests"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d02-w02-c2",
            "d02-w03-c2",
            "d02-w04-c2",
            "d02-w05-c2",
            "d02-w05-c3",
            "d03-qw",
            "d03-e04",
            "d04-w03-c2",
            "d04-w03-c3",
            "d02-head"
          ],
          "reaction": "January was mine. I copied that line down for the rest. The test machine went to a customer in February. They were meant to have it for a fortnight. We never got another. Third of May I was halfway up a mountain.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Ivo Pell shown the Test Record",
          "early": {
            "questionId": "p01-q03",
            "reaction": "I write things up when I get back to my desk. Sometimes it’s a few days. I still check the copy every morning.",
            "reactionPinId": "p01-r01-pin2",
            "reactionContextLabel": "INT · Ivo Pell shown the Restore Records"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-e07"
          ],
          "reaction": "Nan was trying the lock for you. She got as far as the number on the file. That’s as far as we get.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Ivo Pell shown the Medical Note"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that it copies the records every night."
      },
      {
        "id": "c-02",
        "text": "The supplier says that it restores a full copy every month and that every test has passed."
      },
      {
        "id": "c-03",
        "text": "The supplier says that the copy is kept in Cork."
      },
      {
        "id": "c-04",
        "text": "The supplier says that its staff cannot read the performers’ medical notes."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "The nightly copy failed at the start of May."
      },
      {
        "id": "e-02",
        "text": "The test record repeats one set of figures every month, and the server shows no restore on the last test day."
      },
      {
        "id": "e-03",
        "text": "The copy is kept in a country where UK personal data may not be sent."
      },
      {
        "id": "e-04",
        "text": "A member of the supplier’s staff read a performer’s medical note."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Nobody knows if the safety book could be brought back, and people fly on what it says."
      },
      {
        "id": "m-02",
        "text": "A day of rigging checks could be lost without anyone noticing."
      },
      {
        "id": "m-03",
        "text": "Performers’ medical notes would be held outside the law."
      },
      {
        "id": "m-04",
        "text": "Performers’ private health details would be open to people who have no need to see them."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A full restore, watched by somebody from the circus, passes before any show relies on the book."
    },
    {
      "id": "k-02",
      "text": "Each restore test is recorded by the server and not typed by hand, and the record reaches the circus on the same day."
    },
    {
      "id": "k-03",
      "text": "Medical notes get a new lock, and a supplier’s sign-in is refused in front of us, before any performer’s note is entered."
    },
    {
      "id": "k-04",
      "text": "Sawdust Ledger tests its copies regularly, and will let us know if it finds a problem."
    },
    {
      "id": "k-05",
      "text": "The circus keeps a printed book in the tent until three restore tests have passed in front of us."
    },
    {
      "id": "k-06",
      "text": "The copy is moved from Ireland to the UK, with written proof, before any show relies on the book."
    }
  ],
  "encodedSolution": "dd1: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"
};
