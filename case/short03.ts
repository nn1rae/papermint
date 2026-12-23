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
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G/jMHOF+5nuvaNA8xXqSS68kwDT5AqI/9xmINEyHVt/P40jYMd1jwm/3POFFuVLXf6M08XnBCsoy3jnh4GiPD1dmplBkAc1H9yLrENB9oTbaD7Ms7ViEeqpnj01tDESWwg5+ggnAVPQ/g2rqTKRdoW6OM69sEDG5dnIa47BF1WhQY+c662zsAflGspvDeNSh7BPjK85l9TSsZ4JafuFV7bWJUrZywjHISd1y/hOGDbV1vT7if99l+UzdKs/Gb8htGCWhEnof40ysbd1jz1qPxDUQuCr2H6+88F2FbwvaXuDYzMmYa6NTA7Xw8RRz90KOTZAF7WIeY/so0Fn8x3OKO8M8jFjoI9LL+0TMDYV/hjvmGJglqVe2d+9BiGQQ20ePh7pdiCGBZpJrxzDMVIAGsnu/MPB99Q7mNuYI7eBdww4GZ78c8XDQc/Zfu3zUJb0K6ofDHKwR+HvOu+ZhFfAUlp6+y5ppoVHRQsdWmgG5NI0+vjMHaJ08mcveGquceYkcWB7rAtJAyQC4fqsajgSJDQgrgjebEIR1nVLaTmb0SLSZZWrWc58UkX15dspbp02EMZ1u73v3ZfBtwUa75gbVERB5zR/ic88c6AWwWsoPx2H8PbAi4geHQaRpsGsL7lfciIwlxTPK7/9E2GW8Ro4eh2jAHekf0gPPHIQo0dM68jIbZNBdqUbO5+5BiVHVDosyvlGBEPESkksDRMVhMCJLztLiWKh1zUvLTsNxmQyFW8c6rwXlcOA+42aePLSZCfdTWyLeAPEIkHajCqZsyXyMN/YKymnMDPQ3klraYGjEUZ/bnjLKJfxUlHf7a8oF+THYP9M/rj3ZBPk3l0LehAyJaRxj5zrrWZkIyRejEvM9yQzMEptismTpMOxihztT/EnM0OBa1yKCbM0owFPSVvJNsCDYR5Z2lj3BLcRLou4TgBEkJKQD00PKAbV9vBuLB4pJ9SiBM7sagy3lGL1mCsdz1IHpJL0/ixb3cZ1o6E6jRs5IxUjwTt9y+hXcGKmSe58eQhzhQOh70lK+AdQEhGOyCrIRuSnoE/9H+hXZXFWeSu6bui3BVZQbk0vGNdF0uRfHNq9V4SzlO7cu5gD4mQX3A1N+2wWpQOhK7wqqbJlw0DLzVoIR8ED0O5IKyjxtwRHXo6J+yin8BIAr/m6OTEU0jWr6S5N86DGhAuoy47BFWHlJP+5b9wSIDP1u21vCMMw5oBrCN7cAiDmxR4s7O/wImNipdq5T3xXAWfBjiwKzMKBFzVq2Nuo0IAXACuPmcuxcDGHRVq9LzxjoAYRamieTKc0ZxR/6A5dlpE2tdw+GVpGQ5E21NvpKw3DoZeFapz6PCahkqTbuY7sowK350ibKTy8l2UisQ+tLv2zY/dV/j28SEJlgtGbyLq5lgHkZgnfK0u5luWnYG49L3iGJTIAOlz7WPLU4iD4HFt8ciZh8x2YWe8s02UCwSkJy4+z4CZUCmxrGIExV0HL2d55pFdgIhobjb79k2EzBWpou23yUGaUuqm6jdOx1lCbqEuuMAPEcUHvuE8d4zAz9TtpKxyCgFP0itnPbdIxspUK6Jk/0QQ2xvG62e9N8zGjJPt4KszS4cbUes3vXBMElxQ6O40a0bH0hoTa2A9dUWFjoM84juwnJWNgry1v3VJzxmSZSpq/Ugek8vT+LFvdxgWjoTqNG1kjFSOxO33r70eUB/LsP8lsrLLwt3XPTKvfsuGTF8pI3zhjEBeVqomKnBKh9WJ9Xk8KrdLQoyBfCy88F4UURE4Yjn0WgfY0ylxbXVO3oYOdmDyvLMeAZ+Vf+x+d8jAmZOrYvxhnwJIUfrhu3PRHAVHqDowaDRPAJ1TaSR88Z2EWRNtY3mk2RcPgX3kvO4enQEBhCAwOiCZ11tAunb4cUvQzMEstivmTxMOhiyk5jxbTsmb0OylPPYMQt7V7jTtoMICWkCu5/t3nwdfUOutpu1FwADfwKSk/jFPgBhFrCC5YE8CXJBu5CtyCEQIlbf/ZX3ICUMbBizkOTaIFhiWa2Vr507PyQcsIj+2zwHfBjS4oXF3jIUfRDs0svaPVZyQ7GI+tViCWxR7Y7s1C5UVgfY8qT6yS0XdBa5jLLWOQUiAYDf8tA9GzRZuZrhgjN4Ux3WncrszS0echC3k+7TcR5kUquJ8M06VGxepoD2mgMgXGf0+tvk0T4TYxPylvnFbFU5E/TTupJ0DHJN9ZH1u1ZyGEBT+5X3xzoUP1q5gPSMKQB7BraHvtYoXH1dp4iT/RBUa3pSp4uy2TYLd1b2hfnTL19pV7ze4MJ8C3ACr/iBtVYAC3lOvdL53n8GcFPxiODYfxJqTafU7M4sVWxf0/eVs2hqDGpRsZ6w1iFYYVm1wfXXI0J8W6eZvMQ0Fm4zwePXycUpBzhGvpHxkiwedAyxk/DLKxt7Gu207McnWhA8xeWk/t4xDGEWp5rg3XYYYlekkfLHLF51Q7jJ5ss9eBY0mcaXxo56FHdcrJfZ2jAebFL93NnTfB1pHvPXxPsHMVx1sKOP7t1wTDJrup220iMReB+vkajVMR1oCbyMup9BdRtFRL/AtJAkFXNTrJP17y0AdkuSiezABBh6F/ih1LAdJzcoZu7a4NM8HmZdsqHlzwgbdQDypbbJbFg4UOql3rEVSEh/Eunf5IBsX3sUjMCjxCcWbkmwlfnVJhsgAJTGu/coKwwiWb6a/8ghWGZUvpLu0ScOKFq1mf2JIQ06Mdywg8uKEhB9Xree+5IvH2VErpTrhicQakas3PrUJB8RJtHl4PmVYjFmFrmMss85A3hJ4Yj0yzwXekr8gPvWNTYHONLEifTMLAB3U6veuNQkGCFIq8br234aYkjplKLcV2YcI+roht+UcAF/TbmR+NYPDm9LtI3kzXZXR1L3i/70CTIgZxv5zrrGPwRzV/rMs/gpBD9KrYv1lCISKUGqn9a+VXNtaVqu2PzZJBphGvrT/sQtHnJHrK79wxUNZgDgzdG0B1VHaRLs3/eSc1B8BuDB85FrS2EK8tbpjHpYZwqBsa37Zi8DclSzmPHLOxd4E/bDz94oQllLvYHwiSEQczPXsIPLijQSfVz2kb/CPQR3Q7OM+tSg6IdH7ZLmwSdaGT2Qo6TH2jtYc1i03+XZJVF+RKeK9ccsUDRisoXsgi5+FnDUjZj41ytSfl+zluuWJQRkAbSD+4Z8CSFH65zmmAwxJxT26NegzDsCfFrwwrTlJAQhUa+F4Mo4FDxKupLj9B8yBUFGupb91gYZcXu8hbOWGkN7FvPF7IR8UWgX7tiS4wE6djoK75uwmnIbIgv7lLyTY1MkRvjNuchsWjcO+PLD4xoBWi4Ahd601ScCdFe/jfXIMAggEvyg5dlpFm1Kz7OCtipqGnYY4sSqj2JYc0epk/ifKAtvVqDN9cd1FnIzk/yYw4R5H0Ue9Ib6wDwfcljj2+SEMA19W6CR7NsmHxJxirX279EnG2YU/N3zyjEEbUOtmsfOPBtmQ72d/NQ/NEly1pSa6c0uF0lHtobw6TIDb0W2kuvHMAcvEOuW48lTVR8llq+Y7dU/E35bt5y0i24gIVKvkfvbME1oTKaWur9AMBYETbqStpIXUGtXq4Kx3iQCcFSmyOrcLAgpQqOJ1r5Rc2EqTrLY89g0X2FRsZ/pxWEWdQK7kfnIKAF8TL22lrxEAUY7Q7aWttkrUnFF8ZjpxH8JbE3+hujfJgdmGsL7lfcnIwlhTaHW59AnFHIRpID32mYWZx6gn+naIUw6BtbikcvYNgdqQTRwBpI0H2dJssHtwzEcPluj3P3dKwlWMd/476SbERllUqWM5pgaFGhGpI2mxiEaNEOznbXJNHkEcN6QmbvNLxw2QK2d99BxG2BS/4Pv2CoNIx7l1+HbRXYxMKWjlfHMABNzUL+V898oBGUd/MDc1jFNf0ali/+lE2ICSgq+lP3AL1BxW7+e5YBhFXdD4oX70CQfaFnilJmnVWQka0mn2P7ZMxR3XPrR7c8lX09Up97gwjANNVay89OkRREecwKvmvPefxp9FqaN8oE+FWlNutqt6CEQIlnf4ZOiN2oYbU2+krDMOx94EaOPodwpDGxXoITzx3UWcjfHsJ7QiiwDbFG+leySOVZ3Wa2Nv9QnG2pbv5mp1yccGSHVt/Di3mIee0Sji7LLPh57DeGe6MZoEXpOucn0gjd5HSTfxIv91j0ANkS3k+yYc0AjRKeW58sqEWl/ppvm00J6Hzm36MHZmhNWdkq+lLbDKRJ1ULSHpJ4jDGhKvYf+9lFpV1dFtof33DNQeUC3m7HYKQQ/Raua/cE+UClFo4mFtkM3Zm9drYr3ljERaxilmePWYQ1jTqGb540zBzVWsvPTslgLATUA9NDT0TwaOEK0n/WBLQNhR6yQrdU6VW9b0vbQtT1qD2pd8oX1zSQdZB3sj+7LZhZxTrGJvMssQnI33fTbhMs1BjhbpdDs1zYCMViuwevOJ0h9Xb+f/MZsWFpx5P/hqtgrCnFDo9/53TMBfwGg3/bQIRBgSLjJ9801fVM52cSe88d4BnNeq9Lt2CUFbQGrjvDNO1R5WbqB8ZpecgYy5Lqa8cs3Ej4dj9S03CMFZFOUg/zXOwN9RbDAoPRhdR1BSa/MuOE3B3tHq4Kx4CQFeEOwyPHSKxl7RuKTgqAQemtkT6qU65YkGmFMpdHt0mEPdE2nmLTZNAhhAq7+lvBEBQx+VqHS9N8wGThVsIKhwzpGYFqxgerUPVVgW9X43vcQIh4iSreV/802WGVZo5bynzIKbR6njPHMdQRzMcbikteKPQtuV/aE9t89BT0MoI/7hjYAexS+mfvDJwhWN9nzpOTUYgp3RaSQ4N12HmIB8t/LwzFSNFq0jPuCLn4WcNiCjPLBPVJhUazS9NkyB2RF8cbWwDtUY1WunfbWTzMTOLSz2+7XPR1jH6GX498oTSFds5ao0DsPc02swvK3QDAETEWsjLjGPhFrErGCsc8gDz9Ep8jrxygYJRWjlJLzRH9hKkirn/zTNF9gXbWe/sVhFnUCppHgjSgbYEf0tqe4UkQJclC7h+WQPBN2Fr2D7sp/B2VJt5qtyyEQbBrXs4KyJSZbdl2hgrDXMws2Qa2S8toiQmFQ9IvuxjsWOjnVsJ7QhHkfNBC1nP7HKxNiDvu65IQhBH9BvpnA0WBAVDidp7Wol2Aee1i0lvzfHxUuG+O5t4BkXHFVrIX0zDtiGj/ZxtC59jAXNkS6geyWIwliTq2C8Yg2FWkcq5Dn1BZ6HiGhpI/n3HxWUR+mneXFbBVpXrLC8dEhTWtIoYHy9lBxGUpFr8L613hSYh6j1PLAIBRsQ4uMvI5vFyQF8Nja8VZ+am5SrJ/b0nJFMH7n06CDJAd2TqmQ9dk1BnsA4LSnuFJEGXpPvdLw2TgHalOizOnAO0ZgTbuarcgwBWdelvqe9yE8HnBB8pv/0SYQOBGNwfPaJQ16WvSA/c0wQngvk+SfwYooB2pEs4K/wTAZZl/hlvfDNgB7Ru2dqcEnCQJzxPjr4ZsyFHNVtdGwxXoKLkKtnvPRLTdwD+bL/o9qJVF8lYGS6845HHdEtp32lGtOT0CxxtPdNxhhHL2H699SMx855P7bz9krVnFRttjh0D9Bc1qgl/vbMEM8ZruO4/ZHeBIESbKQ+8clUHddtJLijDUJegapjeeabwElTuCZmrJFZGFDX+DCsN19TyYa+tPp2TETZ0ypiv3CMksvAJPi07FbFg96RqHS5dE2FjhCuY31gTYSIly7h/nZLVV2UtP+0LIyLwl7GL+Z/ss6VjZlpIjynycBa1ukme+JPBZpdsT/hcCKOgV5W7jevc90DTNPrYDq1Schehb33uKYck9Uf5Lx7eTfKxZ1f7TdqJoQQC4N45r+0iQfekyogPrMeCxRBdmQg/eCLBpzELyd6N80HyFArYOi2Cwbe1mt2aLKV2MVJeSjiKLPOhdkH7md88E/QXFaqZLk23QefU+wwvOwE2QfQQq0jPTbOBU/ULeZ+owoEj9KrZvqmm8BJU7gmZqyRWRhQ1/gwrDdfU8kGvrT6dkxE2dMqYr9wjJLLwCP3dO8VhNKek60neHDfwJ9RKKD78AzRmZJqpWtyCZVZVWW55/3DTgeblm8krDIOwx+XrmVodo+Fnpf9J79zzAFbzfB9ISKig8KfRKmnP7RPVZmTbLB8cM0DWwUuZTslTIIGTHc8umkmT8lbw=="
};
