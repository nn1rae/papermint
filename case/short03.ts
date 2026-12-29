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
