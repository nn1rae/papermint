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
      "look": { "skin": 2, "hair": "crop", "tone": "blond", "top": "shirt", "colour": "blue" },
      "bio": "Looks after the server and signs the test record. Recently sunburnt.",
      "openingLine": "Come in. Mind the boots, they are drying.",
      "defaultPinReaction": "That part works. I would tell you if it did not.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "How do you do a restore test?",
          "response": "You bring the whole copy back to an empty machine and count the files. It takes most of an hour. January’s went very well.",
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
            "d04-w03-c3",
            "d02-head"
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
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G/jMHOF+5nuvaNA8xXqSS68kwDT5AqI/9xmINEyHVt/P40jYMd1jwm/3POFFuVLXf6M08XnBCsoy3jnh4GiPD1dmplBkAc1H9yLrENB9oTbaD7Ms7ViEeqpnj01tDESWwg5+ggnAVPQ/g2rqTKRdoW6OM69sEDG5dnIa47BF1WhQY+c662zsAflGspvDeNSh7BPjK85l9TSsZ4JafuFV7bWJUrZywjHISd1y/hOGDbV1vT7if99l+UzdKs/Gb8htGCWhEnof40ysbd1jz1qPxDUQuCr2H6+88F2FbwvaXuDYzMmYa6NTA7Xw8RRz90KOTZAF7WIeY/so0Fn8x3OKO8M8jFjoI9LL+0TMDYV/hjvmGJglqVe2d+9BiGQQ20ePh7pdiCGBZpJrxzDMVIAGsnu/MPB99Q7mNuYI7eBdww4GZ78c8XDQc/Z7x3TQAaEmwieb6OxV+U6fXuJh7dhQ+safBotlyBHVMppfk1GwIch+oh+3aMQk8RruO4/ZSdgNBWPuDuNQ3GXNHqpO9jCMUawash/zbKQUpXqyVgaAQfmIqUrbY5dklE3YYoZ7+ym9dKgChk+TMPx1HR7vlnL4VXkhTS7+arJAoG2xevpn1gSsOZwisnerbIBtlGtX7lbQvOVciTLqTsNw7CnVEv8Hi3igMZ0r0nvTGIkJuPtLk19DCPkJsV7iEv9srVmJNp4SxhG5Ka1+KmPnHYEBUEsLj7enXJ1ghBPjOu5A1WCxAr5umiixXOA2ujPbNLHMBKZeFhP+CLBdlRLac/5R9TmRXtoLnxj0RSk6mgPLJFCkrLOa5lPfKMRNZW/DCtNUjAiwP98CknCQEcmCxkbjsaDITFBv2kKiAexE9HvqSoZ1sEy8U74u86WFebE2ylpe9UWNtZVXgwrDlMQh2TaWFrO0kG2FHut7nzCUaNUuutoG1RBAFaUer0uLYOlJ2U6aJ8tV/BW1Yp9Tk0mkTd1bas5+5ZD4TZxi0n+LMJlhbXqKF4MZmDW4esZv52yxCdznd5J+KiCZOYxCln+rAOxNYSOPbvcItCzME/96llzITGBrU5Kaw4GAcIgT9l/fZMlMgA6XPtI8/TiUAv9i3jnhyQ2Kak9qqjztANBz9lqiEfBsxEPKFsYpyVmkM+9j1igc+E2Pm5tnmiGBbZw/j1fWEbk0jW/bQpclkXzFK5MC29FcgRQld69C10WRSMxC8xqOBNlEtC6HbvJhvGDkH743G4R10MCgX4JyihH0IIgr7krmDbV1iEvrT451vRHYT+LrRtAdWR2wS69/1gn1eOlLh3qzWb1UvS+3WoZ4tRTAXwaPD+id+WS4atsaikiVIJRyv1KOTZAY4DPmarJ14ASt0n7KTlJh2FSgG+5OtkHRUdRzzzOiWdkV9B+/Qq9FySFskgKOp6Y9gVDBS4M2/z2ZFIUL03aqALE4mAKvZoI85J1F8lYDaqY8vQiMdvMC6mnMIMRPykbKdcxc+HuXX5ooEPgdn8eeYtpp+VHQP4NXhgXlMYgrkv6ScMRVsRbSM+6JafxkGEPmk8cQzUGtXq4LijCgPP0fimvHDbQ5sRraVhLZUNzAyF/DJoJY2Fn5dpdHlz2FLNwKll/rYKAxmDPrCm7UXBgV0SfiV5N8oAThTp4nz2H8RZ0212K3PJlV2UtOzlr4jPwlnS/KF+NAnFHIRr4ng0SEHJhypweeLJg1vJND1vsCIYUB8XbXdr4F6WjNcqI/WwjFKJG/vmLmGbwsBcZy14LqIbx0iB/LTsNxmQiFE8cukjmoaJB7xjKWUeDpRNIfXx/6SalA6ErvCq5s0XDID88TmmG1ZaAz819+WFHYIJ6irlePMOxl+Heja2d9sLG5RooPxnmdNUUiswu6+VjAEQVith+qSOxF7V/if5d9hD3ZBqpzyzW0fZkW72pm1ECI3JgvyzLLQORN3S/aQ4sVhG29G6JD72TQAe0X685+jUkpKT0q90vnWORt7U/Gb4NJ/Cm1LtZHpnCgZbhrS8on5ZjdXeRqhmeXNMR1fVe7bo9spASUO4M+wiyULdB/X49We8XkGKAb7h6+BdRUjDu3D+5Z2RWkE/tHqhmBWVDeAo6n9i3NVcQXy07DcZkUhVvHNq8F7XDgPuNmhjy0mR33U18jGjnoXbkCzk/bXJQVuT/3coOEoGy1srJnumkV6Fzmhrtv20DdWZFqhjLbXIxMhDOav6cd6TVRM9ZX7pRNxAEVT98Lv0zobdly/1vjCYRV3Q+Kr/90/Em5asJeF/RJqKHEZsZfnxDMaW1z0y67ILwtjUL6X8dpmGXBQqfmd/QdVSDcAqJv4+TsBOgyKzvGRbktwGO/Z/dUnVy4YxqPB+jV6SC9Iu5iy4n5ac0m8jeDRJxZhUbrPposcFHV2wPGO14ovCnlG9pj6kjwfdQyLgPHTIxpnFKyS7ZUhFQY61fOk/tMnWH5fvpqy3DkGYgGgmfLHOl5gRb2du4AnS19y04GI6cs9FFhRrYD5wjgaZAPlxNbAO1RuU7mc58kWcgIy5Lie49R8VkRXt9jmwyMOZx+vkajQOxkyCZTC7qRGdVdQT6iWuNs4UFJTodbmwzQNewaqiejRbQ5sRraVhLZUN2VoVLeMsoNjUyII5tHqyC0adQ7okPvZfF0tDuinwfwXBQR/Aqud+9U9HXxP8Zvu1DMCIkC/guicIRRmGsL80LUhag9qXaCTvp8RF2ZYqZKh0CAWbVD0menbO0J1I8ewg8uKOQc4R7iC+tM8F3NApMHwyGIcdlHtmOjMYg4eNsm35fjeYhZ3U7Sa9pR2BmRIopemyzteY0WlyeHKPzYHNcSQyvbDLAZzQqzS9dkjCSFVt4fsiCocaBy5h+3XX2AVeeSCnvDdchB/SqDY4tQ/FXIfsYf623QEcl+wjO6zVzAWSk77kfHVOBV7HPqLzIBjB35KsY3f2CwOZEbgwK2oEn5gKAHgvtOHclMwTL+F4MRjRSR2oJu0zjMZbAKz5dO7UhQeO0u20t/COh55WLXOrYMtA25JqpHp/yUUa1fm8oKjDS4IIAKJ1POSYks0bODD89oqA3xbsL31xxwGaXSJy9XAmmpPagLl3f6QdFR1HPDM7ZZxRX0WkNCr0DoKGjLe9vDj1CxaKBSFtLLUNwYsQK2T6dU7XmRIrpr6zDt6UzTWkIu71jdScV//hveWGB5kTb6I5ogpHXlUpoD2mlNrBCWl6ojj3jcRZV6gnOWfbCh1H6+RqMk7H2hB9ZXov0d5GUMKsozs3XYEd1f4lf7CNRN+RbbEvtY4CClcttqfoBB5a34bo9j01yUTZhb0jNGNYwhpUKOX+sofBntWqPmfoxVeMWAAsZa0in0lWwfzwKPVNhJuTfzOr+ghECJW2fCb9yskW3ZQt9b92jYRdVCgwe/QMgd7HPjP7sw5A24z18CeyuM/EToIjdL7gmlbYxz1zP6Ebkp6BPzR+4V2VxVxnLXguohvHSIB8qK+mjMJfE2gkefWIRF6D+bL28M0NiIl3oiGu9YqG3NU/4b3lj4cZE//h6LYOwZrU7uY58jUk+kk5KSU9t1yGX4f5tjb0DVBYFGiwv/fJ01uTLOX6bNXPldrRLebuMY+FT9RsYTy2TJBd0mujO2UORRsFamfj/0SaihxGaucsIxyKFEK9N2u1SgLakfqxLb5NAw1TLPxm6RbHUp4TaiLtJx9AH1asJjkxQ8PbGG6h6+GEldmCoe+gud1ZxogFPCSoI5/CiYA4YKjk2QGOA35iKybd044MoOj2sGaaEA0ELLArJ89RiQOnM29wzoYclWjnf3cLRRUaZLD7O+bIRdiT/CN89Z2EHgB8c28knhecVu5m+yCNH8UOMPEg/WCLBpzELOd/5hzEVwN/ZDn2jodbkjrz/mYRHYTOKmnnuzcNxIyBfCK89spAnUd6sDpzDMYfUu5h9u6R3UFSkuvi+7XdEo9U6iG48M3BEBRq5z26y4TZ1Grjp+8XmQmJhmhmeHTFhBgarOS48wsGmhGrZq2l34oNU+z5YC1U0QeflGs0v/DfxM4UbCcr4EeRnZNrYCtziwWbUjSs4S/JT5bdVmh1v3eNh02RLzB4NEiQntXs4P5zXULaXbA/5rB3jMLdlX2lfPBPVoxTa+Fv882SHdH7Yjh0GIVGDaQ5eHp1DAcMkK4mrLbPwNvVLLf8c09EnANtIjjx3piHHDDlp/o1nZSRlWtlPfEPAlzUj1mG4gyHXtZutXw30VnUDiq6o/q0SFWclC9k7iRHwB2W7OR/J4YCHhOsJC6slp0V0pFr8Lz3DkHP1ushbHDNg8/VrCH8dJtC2hG4p+bo0RuKigX4JvzxTU+dVm/n//VExplTaWT8cM4DHEA4LSnuFJECXRSsZflkC0Hdha0muTTJkZsQbmc+ZBpAWpflv6Vsy0pGm4YvJnk2iFYd0Opwe3QJQltWvjN/ccxQlMg3LCDy8Y/Qmxas9DrwC0CeQy2ifrIYgB7FLqd+pUjCR021Lmk3tMnWHFfopzny3YSY1Stm6bRIRl6DbOHtcE1eBc5w42F9YIsGndE/5vsliYNdUK3g/GIP1RrSaWZoshTYAQ4tq/b4N00GWJa8oz+1GwHaE21lqjNPAJrBfWD9LITfxlHT/uDuN85Hmta+Jf32CQTP1Kqieqab1ArULqKk7BEcmBJVKyc+8I5EHxL9MvXgwBfYFekkrTfORphTajz3/BABR54Sr2WttImUmtZvInuzzpGZFqxma3IIRAiWd/hk6I3ZltyWaGF9cxyGnNXo5PknycMcR6nhfPedRB/Otr1hITFNUJsWrPQ/d03HT8O7cPaxyEAPkCoj/2VMB8VPMLzpOPIYhVzUrXf8MF2BWRE4Yzj0D4bZgH8h/rWemIKINKAyvnbeBp3XrveuNc/CCFIrMbxzTAALUim1fbSUzMTPrapjvGWcFoya7qdttIlE2JKtcLj2zEdbwm0wuqkWn4DQU77gPfdPVB2XPiC+clhFXpItsjr2jkVZRW2koS2VTdwb0i2i7LeMQl3GKaQ/9IkGygAldK2wDMNcE6I94e5WAoLd0f6yLTiOhh9VaXCofI+EWZdrYCt8CwRZV/Es5+xIi8JcRi7guOfPxd4RaSN+J8yB3tKp8392nUSaDnc9tfQwjoWOEa+lb/BORB0WLjB/cktAz5XrJKp1ydaFCHf4uPiz2Iac1W70bLsPhQsU6Sc6dAsXmdFs57mgi5+FnDEhYf+gj4bcUWtl+uWNwV3RP+S68U7ByEcqJvmmkJ7FXe3r4n03SBWdFa22PjebBNkTLKN+tt0AnIJ5sLXt0o8V1NCvoy4xj4VP12+kPjPJEFoR7HI8tsuF2xR7Nqiu1U3amNcqoz+z3AcfUiv0eDOLhR1AruR4cM4RTVAr+LTvlgGBX9b+Jr3w38BcFmmgqHVNwd2CLeArd8oGyJY07OFpCEuVyJZvJKwyzodNkKlhu/aIkJ6W7eC7s11C2l23f+DhN4pF30c9qT313gVeF6ilOyGIQlwFKGT5t5iGxEy2fmk/dMnFjJX8I332TpReESyi6bKKQ00Xb2a5sc+Nho+l4KY9MwsUnlW/5vsmHMRLQO8iuPdLRF+HvOu+ZhVfxEit6+y5ppoVHsS4sm0nW4HaFGii+bZHQk+E/ekq/QfMhJcWreD9tMiGXBc+syz+CkEP1Knm+qUPxlqWrCehfNYdmAqWaed/JY5EWRduIXpxW9fRwK8m+fZfB19Q662ir9CRB16VruattM+HHZZpczjxHFEfwSl1u7QKABxX//30u1mIVYyCvDastk7FnJYoobI22RYKnjlz7CLMBpqOtL+ltDDNAw6CPSk99d4BXBBpMH5zyUdbFG+3OHUJloUNtX5pP7CMh12FrmRst0gFH5Y4ZLpzDwWOg2dyefHOXkBNJeJi//HeBBvEKua/ZYiCXNXupSi2zYbek/pgurfQnsVJeSr2/bdIQIwS72X/ZE8DWBco8yqw3gWPkq5g++lVlkTBhD5ibWCZVIzEL2O4cAgD35Sq4fwlndeR1Ss2qemWXtoKk+wkffScBB8GOLRwcA4X2dMrN7jzC9JZ0e844C1U0pKVEy0i7bENxc4Vbie4tQsRmpHspD+nD0dZxrd9on5ZjdXeRqxmvHKIR1fVe7bo9RrUjwc+M/50SUOezjS5J7LxHlYOnui0P7eKhNwSLjB7McrDD5ApZ39lSsOVifV5PDv32IMelO93/fOMwN1AayQ6NYgUDR5tIDmgjt1EDXHkJm7yywBNkewgPyWMAtgSLHIoNVyDy9fpZT3yVNaFHX+6JCviGdUPB20kfjVJQ9mdqLAspwSXD4F94fipl9xGUVeso32kGxSSlysn/2MNQl6BqGH7t0oDylUsJ/Wo0J4cm9f7tji1yAaYBi/gqzWKR5yAqOb8d0vSWVHteaftRcXC31H+JvwkCsafRa+gu3IMQMiSrGb5pwgBiJW2eCE+WY3V3kasZrxyiEdX1Xu26PUa1I+HPjP+dElDns40uSey8R5WDpnndDz0y9WcECtjujVYhh7Rr6T59QuWhIyxPak/tRiH30WpJCy8SQUYECvm6bVIQp8QqmdtcciYgExl5eL/cc/B3dCu4G2lgUEZAGviuPLO1R6XbrV7N9AdgJ3sKKeosggGXJTt5W4kzE8LR2nhPzbJgB9Xb3AoK0Rdh5KTrKM//syUiUQnsezgGMAb1awh+jRb0ZyF7GPlLlVdHAoAeCr88E0CmFM9r3pxSYadBjoivzIfB19S6jy07JYCwE5DvqQ+dQmUCJt87vkgTcHdE3+muLLaRltScKzhL8haghjXreC6Z8wF3la7JXpzSMHKEq9gPnab0J7dsH5gcHYd0J5ErGf/sZ4F39I4YC/xS0FbkG5mfubYi4eNpD06+fLNwx3RPCd4Nc9FCxIr9/K1ywSe1r8hvuCOzY1It6Ai+KMeCF3R7uH68JxIGRFuIPwiCkRY0jpge2aUHYENKzqj+rdchV/T6vY998oQWJQs47snjoCaAm6kv+4E3kDCgqVjfrdMgk/WrmSsck3BG0Gtpr30SlSKxngtJmxX3N9Kl2uneWWNhBgGLiY4sRhG2dbu9C0+jlJZVeutoe4UkQJd02vnOWQMBw4QqaF4sRxRksIuput0iYBIk3X/YT3MCVbdlm+nbDeMBdjReyt9NsqDX8Q9rDhhXcBdTjX+YPNxTURSlO/g/rWekxqDrKU/cwnC2oW997a1DUeAyDEt8jv3yUdYAzwluaYNRBhROGd58EjXDgPvobx23gsKHL+xJn61ngQc0O2lv2WGBpuAaiO68Q7VGVZ6Zfw1UN0GCPkvpPnmDAZf1TymvfSJ08ha66HqNg9H29d9ZborxN2Fk1Gvoa0kjceexKwk7HbJA9rBraA+5QuE2Vat4jWvFY3YmZUt4q8lgQXdxillO/OLxsmVaeM/8g4RTVDtPLTp1JECXNHu5nz1H8bbBawi+DIMRV2CKqc6Jw5FHJfxLOfuSFmW3JZtZOw3StYZlCrhK+dakBcVrGDvN09Bzo13P2H0d4+EDhQpJ/013gffwyNlPvKLR8yFKyS7ZU1H1Y70fOk/tMnWHBZv5Sy2TEQZU/hnePEJwxxDaiB8II3dwc52SdD/ox4OzZYvoT9ljoJcVX/kurNfgR/VaeB594WfB4y5KOVosw6EzBLt5bikS0NbR+yiu2eJwxxTPvCzr5WMBBLS6/C8cF2HHBds5//y2EAawarnLCWEAElF6GVmLdZY21lVbG1+8UjGnYa7Iqu0jQdbEeriraXfjp0Vb7jgKQXKA9/Rb2ArJAoGnlC8ZvkgTsPZgiwm/mcPhR2Wd6x3PUmJR97Guitsus6HTZSo4zxyjIHeh62n/PCMEJzOJPcgsDGNBU2EoWR6NYtBWUMjYT7wScaPkOokv2VNhVWNdXj5+KbNhB3FrOQ4sF2EGJF4Zzp1yQaNEOznbXNKnMdcN6QxLv2MBd/Qv+G/cUlHyFJvoKiyjsRYxy9jPLfUjMSLuSimuzcflZxUbbY4tkpQW1etZao0ToIPF60kbq5XTAWBE66m7jFPhVxEraZ88MlGD9Ro5u+3SNcfV2n2pm1Vn5nbxXg1LDhNV96WbLR7dIqGmICvJbxwHwPelD65ZamUhYLdwKsmv/eOAE0FrCC5YE4CXYIqpzo0WdVVV+W+5GzZCQUdhizhfvaNlhiXuyS5NpmC3weo4LuwntCVDnR/5Pdij0OfUX2lvDAeBh4QqTB+8c7GzAWkIGllzAfHDbT46awwGALZ1S6mvHMdEsucqCI4tc7CjRhuY3yxygsUyPDjYb3gjccNkC+gv3Ec0AjQ7CC+4pkLy9lpoCiyVd6FHeqpdeiyz1WZ1rymvnEKwl1H6fC/Nc6TX5GrcLtv0d4V0UKt4372XpQfly81uXEJEF9Sa2DvtgkCmxG4pOY80R/ZX4V4qz603AYfVmi0eTAMl9yUKGb8I01HTsA9rS6plhEOn5OtNLk0TEVOFu0zO3ALBIiX7uR5pJpIWpfz7OYtjIvW2ZXvJOw3nIMZESpwfXaNRYoX6DN8MgmFjZ20v6ThN4zBzhUv4LsxngZf0nhh/7PLg16Gu207JU1Gxgn1fOk595iDH0Wu5H9z3YFZEC13+7HaBZ1SfyL8Mc0Ngc40paPu8Q3ADZZq9y4/3EYaU6qgercfgBlXb3V9dtFMxQyp6+V9pRyF35b8rG22S0XZB+1g+HadBl0SKHC0/ZEeRtICriN9dd2EXFW+IHw2CIJP1Kqjb7aKAR9G+Cni65N"
};
