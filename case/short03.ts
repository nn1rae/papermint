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
      "title": "Supplier Answers",
      "subtitle": "Filled in by Sawdust Ledger",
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
            "text": "How often do you copy our records?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "FORM-01 [Q1] Answer",
            "text": "EVERY NIGHT"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "FORM-01 [Q1] Note",
            "text": "A full copy is made at 02:00."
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
      "subtitle": "Kept by Sawdust Ledger",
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
      "queryWindowPin": {
        "pinId": "d03-qw",
        "contextLabel": "LOG-03 · What This Covers",
        "text": "Everything the copy server did from 18:00 on Friday 30 April to 12:00 on Tuesday 4 May 2027. Nothing has been left out."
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
          "detail": "Alarm on."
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
          "detail": "Alarm off."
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
          "timestamp": "Tue 4 May, 10:05",
          "actor": "n.quill",
          "sourceIp": "192.0.2.33",
          "action": "PRINT",
          "target": "This log",
          "outcome": "DONE",
          "detail": ""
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
        "text": "Two weeks from Monday 26 April 2027."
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
              "text": "In"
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
              "text": "In"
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
              "text": "In"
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 5,
      "bio": "Looks after the server and signs the test record. Recently sunburnt.",
      "openingLine": "Come in. Mind the boots, they are drying.",
      "defaultPinReaction": "That part works. I would tell you if it did not.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "How do you do a restore test?",
          "response": "You bring the whole copy back to an empty machine and count the files. It takes most of a morning. January’s went very well.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Ivo Pell on Restore Tests"
        },
        {
          "id": "p01-q02",
          "prompt": "Does the nightly copy ever fail?",
          "response": "Not since last summer. It runs at two, and I look at the number every morning. That part I am proud of.",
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
            "d04-w03-c3"
          ],
          "reaction": "I did January. After that I copied the line down. The machine we test on went to a customer in February, and nobody replaced it. On the third of May I was halfway up a mountain.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Ivo Pell shown the Test Record",
          "early": {
            "questionId": "p01-q03",
            "reaction": "Paper gets behind in a small firm. I fill things in when I am back at my desk, so some of it can look odd. The copies are fine. I check them every morning.",
            "reactionPinId": "p01-r01-pin2",
            "reactionContextLabel": "INT · Ivo Pell shown the Restore Records"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-e07"
          ],
          "reaction": "Nan was checking the lock for you. It held.",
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
