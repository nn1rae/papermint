import type { CaseDefinition } from '../src/engine/types';

export const SHORT_12: CaseDefinition = {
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
  "id": "tetherby-2027",
  "title": "The Gnomes Are Not Ours to Give Back",
  "clientOrganisation": "Fernditch Gnome Sanctuary",
  "clientSector": "Rehoming garden gnomes",
  "supplierName": "Tetherby Ltd",
  "proposedService": "Keeping the adoption register, with a file for every gnome",
  "dataHeldSummary": "1,140 gnome files, the homes of the people who adopted them, and 2,904 letters",
  "contractValueSummary": "£1,980 a year",
  "decisionDeadlineSummary": "Thursday 25 November 2027, 17:00",
  "briefLeadText": "We have 1,140 gnomes, and there is a file on every one. Some of them also have correspondence. The last time we changed our register it took two years, because nobody had asked how we would get out. So this time I have asked first. Tetherby has loaded everything in, made a test copy to show how we would leave, and says that it went perfectly. Nothing hurries us. The old register still works, and it is paid for until June. Shall I sign?",
  "managerName": "Aurelia Stopford",
  "managerRole": "Warden",
  "places": [
    {
      "id": "place-01",
      "name": "Fernditch",
      "kindLabel": "SANCTUARY · 1,140 GNOMES",
      "city": "Fernditch",
      "summary": "No gnome is turned away.",
      "tileAccent": "coral"
    },
    {
      "id": "place-02",
      "name": "Tetherby",
      "kindLabel": "SUPPLIER · 74 CHARITIES",
      "city": "Kendal",
      "summary": "Registers for people who adopt owls and donkeys.",
      "tileAccent": "white"
    }
  ],
  "documents": [
    {
      "kind": "policy",
      "id": "doc-01",
      "code": "TERMS-01",
      "title": "Leaving Tetherby",
      "subtitle": "What you get, and when",
      "categoryLabel": "TERMS",
      "date": "10 May 2027",
      "author": "Hilary Dunmoor",
      "docControl": {
        "versionPin": {
          "pinId": "d01-dc1",
          "contextLabel": "TERMS-01 · Version",
          "text": "Version 4, 10 May 2027"
        },
        "ownerPin": {
          "pinId": "d01-dc2",
          "contextLabel": "TERMS-01 · Owner",
          "text": "Hilary Dunmoor, Customer Care"
        },
        "reviewCyclePin": {
          "pinId": "d01-dc3",
          "contextLabel": "TERMS-01 · Review",
          "text": "Each May, except for rule 2.2, which is fixed for all customers"
        },
        "classificationPin": {
          "pinId": "d01-dc4",
          "contextLabel": "TERMS-01 · Who It Is For",
          "text": "All 74 customers, on the same terms"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "When you leave",
          "clauses": [
            {
              "pinId": "d01-s11",
              "contextLabel": "TERMS-01 · Rule 1.1",
              "text": "1.1 The customer may terminate at any time without charge."
            },
            {
              "pinId": "d01-s12",
              "contextLabel": "TERMS-01 · Rule 1.2",
              "text": "1.2 Tetherby shall return all customer property within five days."
            },
            {
              "pinId": "d01-s13",
              "contextLabel": "TERMS-01 · Rule 1.3",
              "text": "1.3 The export shall be supplied as a plain spreadsheet readable on any computer."
            },
            {
              "pinId": "d01-s14",
              "contextLabel": "TERMS-01 · Rule 1.4",
              "text": "1.4 Tetherby shall delete all retained data 30 days after return."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Who owns what",
          "clauses": [
            {
              "pinId": "d01-s21",
              "contextLabel": "TERMS-01 · Rule 2.1",
              "text": "2.1 The customer retains ownership of files entered by the customer."
            },
            {
              "pinId": "d01-s22",
              "contextLabel": "TERMS-01 · Rule 2.2",
              "text": "2.2 Title to each letter rests with the holder of the account containing it. Tetherby shall release letters solely to that holder."
            },
            {
              "pinId": "d01-s23",
              "contextLabel": "TERMS-01 · Rule 2.3",
              "text": "2.3 The named account holder shall sign for receipt of the letters in person."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d01-v01",
          "contextLabel": "TERMS-01 · History 1",
          "text": "Version 4 adds rule 2.2 on ownership and release of correspondence."
        },
        {
          "pinId": "d01-v02",
          "contextLabel": "TERMS-01 · History 2",
          "text": "Version 3 reduces the return period from two weeks to five days."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-02",
      "code": "COPY-02",
      "title": "Test Copy",
      "subtitle": "First eight rows of 1,140",
      "categoryLabel": "TEST COPY",
      "date": "15 November 2027",
      "author": "Tetherby Ltd",
      "headerNotePin": {
        "pinId": "d02-head",
        "contextLabel": "COPY-02 · Heading",
        "text": "Fernditch Gnome Sanctuary, Monday 15 November 2027, 11:04. Gnome files received: 1,140. Rows written: 1,140."
      },
      "columns": [
        "Gnome",
        "Arrived",
        "Home",
        "Letters"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d02-w01-c1",
              "contextLabel": "COPY-02 · Row 01 Gnome",
              "text": "0001 Bernard"
            },
            {
              "pinId": "d02-w01-c2",
              "contextLabel": "COPY-02 · Row 01 Arrived",
              "text": "March 1998"
            },
            {
              "pinId": "d02-w01-c3",
              "contextLabel": "COPY-02 · Row 01 Home",
              "text": "Here. He is staff."
            },
            {
              "pinId": "d02-w01-c4",
              "contextLabel": "COPY-02 · Row 01 Letters",
              "text": "None"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d02-w02-c1",
              "contextLabel": "COPY-02 · Row 02 Gnome",
              "text": "0002 Old Tom Pockets"
            },
            {
              "pinId": "d02-w02-c2",
              "contextLabel": "COPY-02 · Row 02 Arrived",
              "text": "March 1998"
            },
            {
              "pinId": "d02-w02-c3",
              "contextLabel": "COPY-02 · Row 02 Home",
              "text": "Adopted, Whitby"
            },
            {
              "pinId": "d02-w02-c4",
              "contextLabel": "COPY-02 · Row 02 Letters",
              "text": "Held by the gnome"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d02-w03-c1",
              "contextLabel": "COPY-02 · Row 03 Gnome",
              "text": "0003 Sheila"
            },
            {
              "pinId": "d02-w03-c2",
              "contextLabel": "COPY-02 · Row 03 Arrived",
              "text": "June 1998"
            },
            {
              "pinId": "d02-w03-c3",
              "contextLabel": "COPY-02 · Row 03 Home",
              "text": "Adopted, Hull"
            },
            {
              "pinId": "d02-w03-c4",
              "contextLabel": "COPY-02 · Row 03 Letters",
              "text": "None"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d02-w04-c1",
              "contextLabel": "COPY-02 · Row 04 Gnome",
              "text": "0004 Little Geoffrey"
            },
            {
              "pinId": "d02-w04-c2",
              "contextLabel": "COPY-02 · Row 04 Arrived",
              "text": "July 1998"
            },
            {
              "pinId": "d02-w04-c3",
              "contextLabel": "COPY-02 · Row 04 Home",
              "text": "See card in safe"
            },
            {
              "pinId": "d02-w04-c4",
              "contextLabel": "COPY-02 · Row 04 Letters",
              "text": "None"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d02-w05-c1",
              "contextLabel": "COPY-02 · Row 05 Gnome",
              "text": "0005 Mrs Dibble"
            },
            {
              "pinId": "d02-w05-c2",
              "contextLabel": "COPY-02 · Row 05 Arrived",
              "text": "May 1999"
            },
            {
              "pinId": "d02-w05-c3",
              "contextLabel": "COPY-02 · Row 05 Home",
              "text": "Adopted, Truro"
            },
            {
              "pinId": "d02-w05-c4",
              "contextLabel": "COPY-02 · Row 05 Letters",
              "text": "Held by the gnome"
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d02-w06-c1",
              "contextLabel": "COPY-02 · Row 06 Gnome",
              "text": "0006 No name, has a trout"
            },
            {
              "pinId": "d02-w06-c2",
              "contextLabel": "COPY-02 · Row 06 Arrived",
              "text": "May 1999"
            },
            {
              "pinId": "d02-w06-c3",
              "contextLabel": "COPY-02 · Row 06 Home",
              "text": "Here, by the water butt"
            },
            {
              "pinId": "d02-w06-c4",
              "contextLabel": "COPY-02 · Row 06 Letters",
              "text": "None"
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d02-w07-c1",
              "contextLabel": "COPY-02 · Row 07 Gnome",
              "text": "0007 Big Geoffrey"
            },
            {
              "pinId": "d02-w07-c2",
              "contextLabel": "COPY-02 · Row 07 Arrived",
              "text": "August 1999"
            },
            {
              "pinId": "d02-w07-c3",
              "contextLabel": "COPY-02 · Row 07 Home",
              "text": "See card in safe"
            },
            {
              "pinId": "d02-w07-c4",
              "contextLabel": "COPY-02 · Row 07 Letters",
              "text": "Held by the gnome"
            }
          ]
        },
        {
          "rowId": "row-08",
          "cells": [
            {
              "pinId": "d02-w08-c1",
              "contextLabel": "COPY-02 · Row 08 Gnome",
              "text": "0008 The Admiral"
            },
            {
              "pinId": "d02-w08-c2",
              "contextLabel": "COPY-02 · Row 08 Arrived",
              "text": "April 2000"
            },
            {
              "pinId": "d02-w08-c3",
              "contextLabel": "COPY-02 · Row 08 Home",
              "text": "Adopted, Fleetwood"
            },
            {
              "pinId": "d02-w08-c4",
              "contextLabel": "COPY-02 · Row 08 Letters",
              "text": "Held by the gnome"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-03",
      "code": "MAIL-03",
      "title": "Moving the Gnomes",
      "subtitle": "Fernditch and Tetherby",
      "categoryLabel": "EMAIL",
      "date": "16 November 2027",
      "author": "Maurice Tapscott",
      "messages": [
        {
          "messageId": "m01",
          "from": "Maurice Tapscott, Fernditch",
          "to": "Hilary Dunmoor, Tetherby",
          "sentAt": "12 November 2027, 10:20",
          "subject": "They are all in",
          "headerPin": {
            "pinId": "d03-m01-h",
            "contextLabel": "MAIL-03 · Email 1 Heading",
            "text": "Maurice Tapscott, Fernditch to Hilary Dunmoor, Tetherby, 12 November 2027, 10:20. Subject: They are all in"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m01-p01",
              "contextLabel": "MAIL-03 · Email 1, Paragraph 1",
              "text": "All 1,140 are in. Your register would not take a letter until there was an account to put it in, so I have made one for each gnome who has any. That is 318."
            },
            {
              "pinId": "d03-m01-p02",
              "contextLabel": "MAIL-03 · Email 1, Paragraph 2",
              "text": "Each time, it asked me to tick a box that said “I am the person named above”. I ticked it for all of them. I did the voices until about number forty."
            },
            {
              "pinId": "d03-m01-p03",
              "contextLabel": "MAIL-03 · Email 1, Paragraph 3",
              "text": "I have left out the homes of the three who have been stolen before. The Warden keeps those on a card in the safe."
            }
          ],
          "signature": "Maurice Tapscott, Volunteer"
        },
        {
          "messageId": "m02",
          "from": "Hilary Dunmoor, Tetherby",
          "to": "Maurice Tapscott, Fernditch",
          "sentAt": "15 November 2027, 11:30",
          "subject": "RE: They are all in",
          "headerPin": {
            "pinId": "d03-m02-h",
            "contextLabel": "MAIL-03 · Email 2 Heading",
            "text": "Hilary Dunmoor, Tetherby to Maurice Tapscott, Fernditch, 15 November 2027, 11:30. Subject: RE: They are all in"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m02-p01",
              "contextLabel": "MAIL-03 · Email 2, Paragraph 1",
              "text": "What a good job you have made of it. Here is your test copy. It took four minutes."
            },
            {
              "pinId": "d03-m02-p02",
              "contextLabel": "MAIL-03 · Email 2, Paragraph 2",
              "text": "If you ever leave us, you can take everything with you. I hope that you never will."
            }
          ],
          "signature": "Hilary Dunmoor, Customer Care"
        },
        {
          "messageId": "m03",
          "from": "Maurice Tapscott, Fernditch",
          "to": "Hilary Dunmoor, Tetherby",
          "sentAt": "16 November 2027, 09:05",
          "subject": "RE: They are all in",
          "headerPin": {
            "pinId": "d03-m03-h",
            "contextLabel": "MAIL-03 · Email 3 Heading",
            "text": "Maurice Tapscott, Fernditch to Hilary Dunmoor, Tetherby, 16 November 2027, 09:05. Subject: RE: They are all in"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m03-p01",
              "contextLabel": "MAIL-03 · Email 3, Paragraph 1",
              "text": "Thank you. The Warden will be glad. It is the letters that she worries about. The paper ones were lost in the flood, so these are all that we have."
            },
            {
              "pinId": "d03-m03-p02",
              "contextLabel": "MAIL-03 · Email 3, Paragraph 2",
              "text": "When Mrs Dibble’s first owner gave her up, he did it in a letter, and it is the only proof we have that she is ours to look after."
            }
          ],
          "signature": "Maurice Tapscott, Volunteer"
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-04",
      "code": "LOG-04",
      "title": "Moving Record",
      "subtitle": "Fernditch, 8 to 15 November",
      "categoryLabel": "SYSTEM LOG",
      "date": "15 November 2027",
      "author": "Tetherby Ltd",
      "systemName": "Tetherby register",
      "sourceHeading": "From",
      "queryWindowPin": {
        "pinId": "d04-qw",
        "contextLabel": "LOG-04 · What This Covers",
        "text": "The main steps in moving Fernditch in, and in making the test copy, from Monday 8 to Monday 15 November 2027."
      },
      "entries": [
        {
          "pinId": "d04-e01",
          "contextLabel": "LOG-04 · Row 01",
          "timestamp": "Mon 8 Nov, 09:00",
          "actor": "m.tapscott",
          "sourceIp": "Fernditch",
          "action": "LOAD",
          "target": "Gnome files",
          "outcome": "DONE",
          "detail": "1,140 of 1,140."
        },
        {
          "pinId": "d04-e02",
          "contextLabel": "LOG-04 · Row 02",
          "timestamp": "Mon 8 Nov, 09:20",
          "actor": "m.tapscott",
          "sourceIp": "Fernditch",
          "action": "LOAD",
          "target": "Letters",
          "outcome": "WAITING",
          "detail": "2,904 letters. Each one needs an account."
        },
        {
          "pinId": "d04-e03",
          "contextLabel": "LOG-04 · Row 03",
          "timestamp": "Mon 8 Nov, 10:05",
          "actor": "m.tapscott",
          "sourceIp": "Fernditch",
          "action": "NEW ACCOUNT",
          "target": "Old Tom Pockets",
          "outcome": "DONE",
          "detail": "Holder: Old Tom Pockets. Ticked “I am the person named above”."
        },
        {
          "pinId": "d04-e04",
          "contextLabel": "LOG-04 · Row 04",
          "timestamp": "Mon 8 Nov, 10:11",
          "actor": "m.tapscott",
          "sourceIp": "Fernditch",
          "action": "NEW ACCOUNT",
          "target": "Mrs Dibble",
          "outcome": "DONE",
          "detail": "Holder: Mrs Dibble. Ticked “I am the person named above”."
        },
        {
          "pinId": "d04-e05",
          "contextLabel": "LOG-04 · Row 05",
          "timestamp": "Thu 11 Nov, 16:48",
          "actor": "m.tapscott",
          "sourceIp": "Fernditch",
          "action": "NEW ACCOUNT",
          "target": "No name, has a barrow",
          "outcome": "DONE",
          "detail": "The last of 318. Holder: No name, has a barrow."
        },
        {
          "pinId": "d04-e06",
          "contextLabel": "LOG-04 · Row 06",
          "timestamp": "Thu 11 Nov, 16:50",
          "actor": "m.tapscott",
          "sourceIp": "Fernditch",
          "action": "LOAD",
          "target": "Letters",
          "outcome": "DONE",
          "detail": "2,904 of 2,904."
        },
        {
          "pinId": "d04-e07",
          "contextLabel": "LOG-04 · Row 07",
          "timestamp": "Mon 15 Nov, 11:00",
          "actor": "h.dunmoor",
          "sourceIp": "Kendal",
          "action": "COPY OUT",
          "target": "Gnome files",
          "outcome": "DONE",
          "detail": "1,140 of 1,140. Four minutes."
        },
        {
          "pinId": "d04-e08",
          "contextLabel": "LOG-04 · Row 08",
          "timestamp": "Mon 15 Nov, 11:04",
          "actor": "h.dunmoor",
          "sourceIp": "Kendal",
          "action": "COPY OUT",
          "target": "Letters",
          "outcome": "SKIPPED",
          "detail": "0 of 2,904. No holder has signed for them."
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-05",
      "code": "CALL-05",
      "title": "Note of a Telephone Call",
      "subtitle": "The Warden and Tetherby",
      "categoryLabel": "CALL NOTE",
      "date": "18 November 2027",
      "author": "Aurelia Stopford",
      "meetingLocation": "The potting shed, where the signal is",
      "attendeesPin": {
        "pinId": "d05-who",
        "contextLabel": "CALL-05 · Present",
        "text": "Aurelia Stopford, Hilary Dunmoor, and Bernard on the windowsill."
      },
      "agendaItems": [
        {
          "heading": "What I asked",
          "entries": [
            {
              "pinId": "d05-n01",
              "contextLabel": "CALL-05 · What I asked, Line 1",
              "text": "I asked her to send the letters as well. She said: “I would if I could. But the letters belong to the gnomes, and the gnomes are not ours to give back.”"
            },
            {
              "pinId": "d05-n02",
              "contextLabel": "CALL-05 · What I asked, Line 2",
              "text": "I said that they are made of concrete. She said that in that case a signature might be difficult, and she was sorry."
            }
          ]
        },
        {
          "heading": "What she explained",
          "entries": [
            {
              "pinId": "d05-n03",
              "contextLabel": "CALL-05 · What she explained, Line 1",
              "text": "It is a rule for people. A man had written to his donkey about his marriage, and the charity wanted to read it. Tetherby said no. I would have said no too."
            },
            {
              "pinId": "d05-n04",
              "contextLabel": "CALL-05 · What she explained, Line 2",
              "text": "She put it to the directors twice. Could we be the holder? No. On Tuesday they said that was final, same for everybody. A copy with the letters in it? No."
            }
          ]
        },
        {
          "heading": "What we agreed",
          "entries": [
            {
              "pinId": "d05-n05",
              "contextLabel": "CALL-05 · What we agreed, Line 1",
              "text": "Nothing, really. She asked after Bernard. I held the telephone up to him. I don’t know why."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-a01",
          "contextLabel": "CALL-05 · Action 1",
          "text": "Keep the old register going."
        },
        {
          "pinId": "d05-a02",
          "contextLabel": "CALL-05 · Action 2",
          "text": "Thank Maurice. He was only doing what the box said."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Record of the move",
      "providerName": "Tetherby Ltd",
      "description": "What was loaded into the new register, and what was copied out again.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Warden’s telephone note",
      "providerName": "Fernditch Gnome Sanctuary, the potting shed",
      "description": "Aurelia Stopford rang Tetherby about its terms on 18 November, and wrote down what was said.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Hilary Dunmoor",
      "role": "Customer Care",
      "organisation": "Tetherby Ltd",
      "location": "By telephone from Kendal",
      "look": { "skin": 1, "hair": "bob", "tone": "white", "top": "cardigan", "colour": "red", "lines": true },
      "bio": "Has looked after other people’s letters for 22 years. Has never read one.",
      "openingLine": "Hello. Before we start, I cannot discuss any gnome by name.",
      "defaultPinReaction": "I do not think that I can help with that one. I am sorry.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-01",
          "d03-m02-h",
          "d03-m02-p01",
          "d03-m02-p02"
        ],
        "reaction": "I did write that. I do not think that I can add to it. I am sorry."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Who do you think a letter belongs to?",
          "response": "Whoever it was sent to. People tell a donkey things they wouldn’t tell their sister. I’ve had the sister on the telephone. She was paying the bill. She still didn’t get the letter.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Hilary Dunmoor on Letters"
        },
        {
          "id": "p01-q02",
          "prompt": "Could the sanctuary be the holder of the accounts?",
          "response": "No. The holder is the name on the account. I have asked our directors twice to change that for you. They said no, and then they said that it was final. I asked whether you could at least have a copy with the letters in it. That answer was shorter.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Hilary Dunmoor on the Holder"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d02-w02-c4",
            "d02-w05-c4",
            "d02-w07-c4",
            "d02-w08-c4",
            "d01-s22",
            "d01-s23",
            "d04-e08",
            "d03-m03-p01",
            "d03-m03-p02"
          ],
          "reaction": "“Held by the gnome.” That is what it prints when a letter belongs to somebody else. It has never looked odd before. We usually have people.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Hilary Dunmoor shown the Letters Column",
          "early": {
            "questionId": "p01-q01",
            "reaction": "I can tell you the letters are quite safe with us. I’m sorry about the silence. People generally wait for me to go on.",
            "reactionPinId": "p01-r01-pin2",
            "reactionContextLabel": "INT · Hilary Dunmoor shown the Letters"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-m01-p02",
            "d03-m01-p01",
            "d04-e03",
            "d04-e04",
            "d04-e05"
          ],
          "reaction": "Mr Tapscott ticked all 318 himself. I did think that they were a very well organised group.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Hilary Dunmoor shown the Ticked Boxes"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d02-w04-c3",
            "d02-w07-c3",
            "d03-m01-p03"
          ],
          "reaction": "Mr Tapscott never gave us those homes, so the copy could not have them. I do not know where they live. I would rather not.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Hilary Dunmoor shown the Safe"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d03-m02-p02",
            "d01-s12",
            "d01-s14"
          ],
          "reaction": "I meant it. Everything that is yours comes back to you. The letters belong to the holders, so they are not in it.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Hilary Dunmoor shown the Promise about Leaving"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that all 1,140 gnomes came out in the test."
      },
      {
        "id": "c-02",
        "text": "The supplier says that any computer can open the copy."
      },
      {
        "id": "c-03",
        "text": "The supplier says that the sanctuary can take everything with it if it leaves."
      },
      {
        "id": "c-04",
        "text": "The supplier says that there is no charge for leaving."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Gnomes were missing from the test copy when it was made."
      },
      {
        "id": "e-02",
        "text": "Homes that the sanctuary had typed in were lost from the test copy."
      },
      {
        "id": "e-03",
        "text": "Letters are treated as the gnomes’ own, and the test copy did not have them."
      },
      {
        "id": "e-04",
        "text": "More time was needed for the test copy than the terms allow."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A bill could arrive that the sanctuary cannot pay."
      },
      {
        "id": "m-02",
        "text": "Correspondence that the sanctuary needs could be deleted when it leaves."
      },
      {
        "id": "m-03",
        "text": "The gnome files could take years to come back."
      },
      {
        "id": "m-04",
        "text": "Thieves could find the gnomes who have been stolen before."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A second test copy has every letter in it, and we open ten of them ourselves, before we sign."
    },
    {
      "id": "k-02",
      "text": "Tetherby counts the gnomes again, and sends us a signed list, before we sign."
    },
    {
      "id": "k-03",
      "text": "Tetherby respects our letters, and is as helpful as it can be if we leave."
    },
    {
      "id": "k-04",
      "text": "The contract says that the sanctuary is the holder of every account, with all its letters, before we sign."
    },
    {
      "id": "k-05",
      "text": "The homes that the test copy does not show are typed in, and shown to us, before we sign."
    },
    {
      "id": "k-06",
      "text": "When we leave, nothing is deleted until we have written to say that our copy is complete."
    }
  ],
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G/jMHOFW4n/LXK1Z5TaXB688hA3tQ7Yjh0GIYGSuSu6bk0jEMIwXiydPKMxAuG+ON49EhEn1IsorwgHY0EDzWjYfLwyoGX1T9yLrVfFwyA/PE5943EGhSqpDS20RnOTPm8NnnlWJFMhPwkfvBLQJ1b6eQ/PcwTyYLuM+q5BE8VUhDsIf02z4fcFb6zLPEKAZ3BO7K99k9HWpB4MDUu1lwbCgX4Jvh0BYKfFuimOPPY0UkZZ7cuI8/GnNxr/SQsUMBDXRQobvykmVQX2D/v8KMblYgBPyX/toaAGBZ1+eVsCs4AlZdqoKyhXA7b1Opk/LaJRd6V6CUvNogEmo6yrCUzMsyDDhAv4P0kjUXf02mhPLDLBw+RKGd58ZiExgw3OLg75syCn1AuYz71zgCLEeujabDKwp9W7Wd/McpNgc41pDK9ME7B2QQvpTs0yNMdUm6xuHHMBdhSbqc7dQWfBZ3peqL48omGHVNoZD/wWwOcx+1h/rIPQ55CbSF6LNWfRJKXvnOut4/G3pesZ7+wyUzekexh/CWd15BXKWSzPNFeWBvSeKM+tNwC3dKu4KggTUXYwKkm+DZORtmArvklvBTAQZ+Vr2Wtsc2BnBfv8z2xDoNcQixkq3IIRAiSdf9k6MxKwl7GL6T8ck7FnEf7s2j1isSaV2gv/nIJg10dImyv83NM1g4APrJr4Z4GnRYtYTt1WIfcUGhmKnXJ1oRPN7ypOzUMFh1Wb+bvpg3H2gBrpHjgiENNFm0jLXNNHoKcMeWhfTEeB1wEKia95Y6CWRRrMbP2i1USVWrl+7fGDFcdbGhvObIIFQqHZOK4tgvDWQf9NqgjX1FewD5wuizR2UFSgq0kLjWMxx6RrGZ/4wgFT9Sqo2+0SMYKxngn4C6VHJqaV6Fiv3DIAwwAo2KrtIuCnRBrbfwj2ZLcU25u8PiFUhIa0u2u/LDfUhDFLXcs4woVjcFvcCvkGsRMgib5MDlaSlPIBTwkqCNfw8mBuGCtZ1qQGwO5sDrmW1PeWKRvNXAmmlPcFe3lL3vdFR0VLGN/sgjHHdbo96zlwMWGnOBu7W+i2IffFm9muGYNwNpAaiRptYgGzRZuZrhgjl5AymZxL3zxyoXNkS3l7jaNBh1RK2Vots2G3hQrdXg3xozGSPkuZr7y3KUkKOanfrVbAN4H7KK7Z4zA3NEsAAaSx0yCghR+ZH3xyQTenu81KuOJQ58C/LZvJhvDGBbi56F8QpMJm4L89XhhGJdPhqywb2MMk01AOTc8J1tRGYT6LTf8lNUWzZR6ca0nH0WKAf8iOKSfTsuCruM/dAoG2NO3/ye9X5oL2dMupPi3StYcVi6hPKfJANrVfSa9MghQnMlk+mY0dgoTDh+s4Tr1yoFMU6kjfDIJUhqW+2I4dBiEhk/1PL2qtQkWGZetd/z2zUeeU+106bDJho0WbSMtco1ehc1xcSD6IIsGnMQsZP103EDbwG2kqyIChxoHLuQ8c4WegN3oK+X58w3EjBetIzzw2wVaVa0lvGeMAxlWvvA5/pIMgRLX6mB/fsyUiUQvJnygXFSPQrgmPfaBBh6F/ih1LcAJClnC/DV4oZiXT4assG/jCxPNw+4zqaPcEtxEum7nuAGSRorE/retNRvQTVb4d+s0W9XIAT8kL2PZBgyCZvjwOVmF1cgXaqG/N48GWJYo4+jhWQqYVK1n+WJJgNjJZPkn8XeexZwV/aD/tw7AmRNs5i/xSMGPkCsl+yVJwwTIcnj7OPVJVYye7GK4NE1FCxJoJumzTgbeki4yaaTYjYSM9SLn/XWK1J/Xv+G8NNxC29OsoPxSt7tLVKomOfJGjMROaDqj+vbORN0H6aXtsItGCFLroP8njwIPF60kbqzUnMfBEW9wuzaMx0xEKXa6o4yDmpUoY3X0G9GK1GtmdvjBDUoKEurltvSI10oY/SVvJVsGjYa6tK2yWxdOEfqo9H8FQBaLw+9wqWSc1B8BuXB5JFrRC4KusS5kSxFNBjrv9KyPDoXY1azgvnQPFosE5iJ5J8gC2Rbp83rzCcHOjXc4J7BznsNbUb40MvaPVZ9SbWV+tQxSGlRv5mpxikTBiPV876qi2IXdBbi06uIYl0sQ6Sc59c7GzRDs8n9zTZyFiKXjIv/gisbcV66lraULEB6A6yJ99o9EURY68+g3llwXWfx6NegyDsYWVuh2qzqbgUxCuuMuI92QT5N5de3uAMiVQgIv9KtnzhAKxCF2rPJORFzR6yJ6t0iEisP4K6Tp1hydmhC4ovzzyNfZlC3hazVKRomTq2K4MguGjVAv/qcvlBEHnQCrJrzkDgcd1u0n6+BFhJxCLqd/9kqAW1IxbOYtjIvW3BdtIPj2jZYYkalguSfMg0oU7WG+YkhCn92wPGZx94uA2pL9oT313gefkClhO2KYglwUO2I4dA7WhUy3Puk/tMnWHNYo4j3ynYXZU+gk6iANVJvD6+G4NA5czo0ld7I8swsF2RGtpfvjCEJc1KwiK+Yb1YhHrmc7PNSYFJtn+iLsol/BCAO/4j/325NI0/206XMZF8xWbyMuPoRYEcVB6nSrJ8mGXEQ9NThnHBMbhbwxe7dI14lF7LKx/5BJzUnS6uWsOt8XXdApp3tzyALb02m3K6PFAB5Q6jv06dYEQZ/Ar+H98I7UnkWvYn11ToUIl+3gOWcIRBwGtr6lrJqai9qXfKF8dExDGNQvpih3CcMZlGgzf7MdRZyM5P4mMjOPhA4R7iU+sB4AnlJsoS/0icac0fj3vToblgGId/44qiBGQMwRbiQ5ct0Sy5VqZqmzi0KYEiumrXDKHNTPtiQyvLMeAZ+Vf+G/cUlTGJOr5+ghHwGYkm9kPGYDEgrDOauy7CVJUYiErHJtJ1uBTEN65W4i3kOLQv5wP7mAT0AFB32gamQelJ7Aurb5px5THwX4MS80H1IJFDywtSObUooKF+ri/HZJhpgQfTL+NM0GioApJv1yX5TN3ay89OiQggPaAK5nPKQKxp9FqGe7sw2FWcIuput0iYBIkne/If3MyIadhixl/3achp3UqfPofA2B2YeoIX5iSEHaSKT85jU03VAZR6t0uzaNwFiDvvD+schAD5To5Pk0GITBXPE5eHrzyccMlej3+bQM1FjVq+a9IInGDREqJq1zj9iBzXFl8i3gCodY0S6gbqMCjdaA7vWs4UtRj8e5dfmigc+A2X36Neg3GJFPVLiybvBfFAjE+SGuI15ACwY+JKq5BE8VUAa7s/2gmdSMxC8xqSBL1ErBO7K7oR8UXgF8NeGul41KChL8sm/xGBOP0i/n66NYw82E+WMpJ9xGXxM+LrRoAdVR2kS7N/m2TFQRWuMwKPNOgdmCuTWwdk9AWdIxbOTuDEmHyJat9b82jQMNl65laHdP0JlV6eZ/cIwTDoQ2v6ThMUuFjhFvp+/5j0CeUmzg+aGMQlnR+2I4dQ2WgI71e6k6N4uF3xR8Iv9lnRdLkClm+PGakRvD7qb+s94LEJlm8aY9NcsF2US5anD7XMcMRDyl7KZcwRkUuuo3+dLbi175rqJ7dU7BXVM8MLNkyhRMhKr0rqTJF0uC/nA/uYCPQQVGPm/tJAyFX1AsZP34iATbUe2gejRb0YrYaqf1rBfYmp+G7WZ4ZYgGmBes5L4jWEeaEbol+CNPwZgTK7zl/BDDA87Vaqd+Nd/BnBfv4uvgR4Kbgjv2LyIeVVlVNn+laRkKRpvXfKU8dw5VjZlpIShjWpbOAr0gfndIQdoJZP0nsCKNQ1sHvaS+tE5A2JJ4YT+xSpIfFGhk+fSMVoCPJDj7O+bKhd+UrWNstcwUWVVst/nwSsRYUOoxbXDNHJTHdaRmPLBPVJ+UbvS6NclBWRPq4r7iDobY1npgurbQjMEP6Hqme3AcgJ/U7bY/tghQWBRosLl3zAIPBrk2rqxXX8aQVn7i/bGOVB+UbuZ5MI1QXdJroz7xj5SKWGnjp62QnV96Ltbi7LEJRN3GL+CrMBhFG9MrN77wzlFNUO08tO2WBZKa0e3gvrVfxtsFrifocB/AW1HutTi0ixbInPCs4e2N2oVbUzygeLWJgxzX+yW6MsuQmtRuo7uzCEHOj/dsJrNxD9MOGa+lb/ePQJlSbOSv8UjBXsUq47m2GIIEzLct/Tv1DIUdxrwi/rXIxZkDeGe6MZoCnxI/Jr0zDliBjHFncry0XgAc0OvnfbFOA5tRP+A7dp+AGVZpNui730zFDawq9vyyj0CdVymkfnfbA1gSOaR6ccnTWhBtJa6txNzGEpeqYP7xnYcdlm91uXEKBI/S7eb6pQhGX0Vu5WD81N/a2VIp9jl3jULel2k0fzEMwxpTKmStMk9HXQCs+XTolIQH2lMvZa23y1SfFO9ifXEO0ZjXP6A5dlpEGxemLOluSAvCSJMupPj2nIMc0OhkqHLLgcoUrGZ6MwnEToh3OWbwIo5BzhWs5z6xj0SPQygj/uGLQZ7FKKaqcEqHxtz2eSk/tMnWH1YvIayyCQeY0fhi+7DPF5ZX6/J0cs4dB81l42Zu9YwFzZDvpz7wiQNc1g9ZhvbfgBiHKWa7dEWchYjobjVouw6EzBMs5b1xTkAc0bmiunNdAw8WriD9roTYx9FWL7C8dx2BHdbq9ix4SAUbU+hjb7AJB9iUKbaxeIIN2ZlQ6eLssI4HmYYoZT+xGERaVboiubYOUU1Q7Ty07EXBgVjArSb/dV/BnBXpczo0n8HIk+xm+mcOxBjSdn90KMragh2V6LW8dE2WGRYooahzCkPbVy7ieWHdTZyM5PHltbOPgw4Vr+Uv8YwEzFBrpLrhjcbe1K4kKnBKhMYNJD+6qrPKh0yULmT94J2AmRE4Z71yS0aNEuzm7XDemIWI8PEifTSIVJ0Vbmd6tNxH2lE/5XrzzARaRLpourfWDMJOLHqn+2YJh51H6GZ+9RgQWVQ5oznynQCckWswvm5Rn4DBF6zh7jAOQdsHPim+M8qQWxJr43q3CQSbhW2kpenEG5rfxuhl+faNF98V6LR7sQgDSZWp974wi8MOQK7+JfwWwsFcAK+neSQNgY2FKyxrYM5B25bu7Xh3TsYcRiMyIv1LS5ZOBqUt6GdflpiWLiN5J18QFxWsc3o3jpCXTPc9pHWzyIROFq3hvqSNhkxTaWF7cMxGzwY747s2SMOEzfz++Xj1hIZYEKZm+GabCouQuzPt4AVUjZfuYX01j9yIznZrY7ogGIpNFTvwLXBYVgsQuzEroo6RD8RvsW1l1UgUnvmrsuxlT9GIRKiyKWTEU0jWr6S5N86DGhAuoy47BFeGFBCsoz/kiERbBK0meLYb0FLTrCN+5QqEmZYp4nWu1FhYSpZp538liMLfVSzn6zDJBlpUK3StMwyDTVWsvPTh1YWDn5M+Jnz1S8BOEK5iejTfw5tRbuHrdMnVWMa1fKCs2QjFSJMupOwzDMecx/srODKNAtrW/SB+c8hQm4+1v3Xy98vQndc9oDqwCgZYknvw+L7bkppW7+X4NslORk9xOXr5shgQklN8pb2mmxTW2Lw3aqAPBdgQbnLr4Adcwck3oqNu9YwFzZWtp79xXEOYEK0xK6KLBFhXb2Q5upffTkzt+jB2Zo2RiESocmnk2BDZQ/3z/uPZ08wC7HSrvtWIEAGd/fA/comHH5cuYL4wy9DJQSDhPKUfFA4AfLakLpccncqWKOV95Y/CmYYv5+sxy4KdAKll/rYKAxmDvr/nfBWRBp3Q7GctsMvAH1XtZ/pxDoSLgi4m/+cJxp2Ut/9l/lkDBRwGLeA9c0rDH5Yooah2j4BbU6gzejBMEJ2M8fkktbZd0JsWrPQ6NMhVn5ZtcHoyTADbRrvgaXOYBMScYq108mJYFQwQrmL/t10Sy51qZqmwSkMcA21h7XWMnNTI9aCj7mOegBzXL6G/dIBBW9ou5WgkgVWaQz62O+KBz4AZ/fopq6aNw5gU7OW98UlDm8d/MDJnicYbFm5i/+kE3MWSkS0lrjeOQN6Eq+e8NhhCGsGtYntlCMZf1Cw2pG6RnJqJBuWkP3FNV9mUKSU6YEpEGtHu9713zlJekz65pKgUhZGO0O2lrbfMR5hFqWE5IEIB3BMu5qt1CgGIk7e9tC0JTgfLBqvq7ydJB1kVaWC9Z18GSpMsY7zxDgHdDLW9NWeiCkHcle1hL2eehVwX6Sn8NQQDX1boJHs2yYfEnGKtdDi3mIMd0S9jLLfPwdpAbWX44IkG2BZuZvmgi55UyTfgcr8zDcfc0Pz0vnYNUx1SbqfosksES1IoZCiyVd+FXeipYmi3SQTYkawl/LIYkFVWrKK7cw2FDxBtJG6tFZ1GQRLqIn91nYEaFu7k7HYLkFyR6mNvsAlGSlGo5SVp0V2dnMbtpD3ljgQflyzg6KBCAsmSqmNtN49AHECtPnf8FYKDjtWsJPikCsafRawgvLWOhQiQa3U69UnFG4UltqE9zMjF24YvJnknzcOc1/skuTRIkJpHreC7NB1FXMi27CDzM97Dn1GopXtwXgffwyolbGGFgB7FKKQ7ZUwHxE6w+Ph+Js1F2Bdo9/z1jJRZVLhj+fLLF5yQq7J4Mwufx9w/ZGE/ox4Jn5V/4H52DIYdECtn6LEMQdoT+mb7c5eeh4w5KiCossmF2lWvJ+6kS0PZR+vlqjdOxhwTfWO9aVWMB5QWfuO/cYiFW1B+JTojDIIeEirhvmab1ArVqOJk5JXdm1kSLaq99U/En9duJXpxWNFJGGnkPDEKAB6TKm2kqJSRB5zR/ic98QqAHla8ZjpyDEBIlyx1PnOMFkiWNPwkaI3L1tWXaae9c0wATZYv8Hi3jQHbku4wbzdPQc6MNr8kteKOAN1V/af6sZ4H38MrIjx0zYNbRSsku2VChMaMsLupOPIYhd8FqmQ58p2AmVFpNGm4D0KNEKyheyCLmEccNSLhP/LLBt5XqzS79kkAGUBuIP2iCocaBylkPbOU2EDd6armOmUchd+W/Ks88UkBHNdv8Lg3ydNfUWnh/uySjAFQUyukf3WdhJwRrDW/sphFXdDr8a+9W0fZlumk4K6X3kkflOjjLLeMQwyWrOU4oEzGmBXu5vwjTUaNUy14tOgRQsefkGsm/necVJRQvGF8oE+RmZNspX0kGkacBrf59C+N2oaIku7kf7eJg1kVOyO758yCm0eoIjuxCZCeyWT5J/B03sRbFO4lLGSCBpwRa/B/tYyGnFCrJCpwi0PGjeQ++HrzSdYIBrpz6aYOhR4VaSN9YI8ETRPucnxxzZzBzXTxJ3y1jAbeBCol/3dIkxuR/+S6s1+B2xSqoH320RqUDuhq43r1jVYMhPwne7BKQJ1WqKh59AwBGhAuozp9AlLKggIto381zoifkaxmf/NLQQ9HOC6+94oH30b4q6Tp1hydmhC4ovzzyNfZlC3hazVKRomUamQ99kpCGdb+vWSvhcQC3BH+Jfg1S0LbF64guaBNgAiQarU4dkoA2dJmLO5ozdqD2dLptbz0CIBNlmtkqHaMAd6R/SK8sY4Bzo33fTXysU1BzhdsNDr2j1WfUm1lfrUMUQ+Vqif6MAxH1Y6xOSk/t4wFWEWo57rmCIZbVXhk+PWPBtmXvyL8M41eBRww4vK78o9UndTvJ3t2CVMaU6zgufaclRsUq3V9tJTMxE0p6WO7MxyHn9Ttp3kwmwAc1rmhebROQhvB/W28rMTRxZWTr6MuNMlG3pW+JD+3mEVd0PihPvAORl7Ru7al71UN0xjV6OK65Y4HnYYt4LnxCVfbke63vDELgx2VrXkgPBDEwN4R/iG+ZAyE3NT8ZjpxH8VY0a9gPjdOwwiTt720L8rJh9nSvzWxNc3ATZDqYf0zCMGJB61g/iJIQp/L5Pjlt2KLwp5RvaE99d4F39ftoTthisbPlKkkujZbloFPJDj7O/JJ1h7RfCR/Zg1HmJFqIvvzSZeYEW9nbX2P2IbNcWGk7vVNwd6VP+Z/dMhQiF1t4OixzIQLU6skuvJQnYCd6252/LZOxIwWb2KtsQiFWhT5qj90DFBPFq6wu6+VmISBEOowuzbOxU/RrfW/cMuCj9ArZq+1W0PfEWylp+2QjdwYlq22P7TJAwyTL6UrM0kC3JHuo20yjNJfU2389OkWAtEOV/00PXcPgdrU6LOu/okRGFEv4H+2QARIACU+N3ndWhXIF67mPTWPB9fVe7bo/l3QCQcsZXsxTQMeyLa/5mGkHk2cFf2lvbAKwIxT66R5oYuB3FfqJip1i0XBj/V4+Gq2Scbc0OjmrLMPhQsRq+Q68c7XmNIroy1wTVjHSTSgMS77SgXeFmxlbjCNAIhTbqS9s0sBy1VutXjmkJ2AyPkvpPjzHKUkKOanfrVbAN4H7KK7Z4zA3NEsAAaSxNzFkpEtJa4wjcDbBz6i73XYwJzR7eb+/0pXjMXqdfG4RI7Jm9DspTz2DELe1e407aDFRdjW+iJ8d85SXROtraHuFIWDzUC6d6nhG9Sb1O/mKHIMUoiSbCQrY1lRDYKlvCRuiFqFHdM/NTtkyladV2tlPLaDwYqBPaGsZlmQDZ01uiHyMs1A2xbuZ69iHo4fk6uheaGIQdrWKnc+9AxChMwxLflqtcnDGZTot//1yQULFWpnuiCABd4TK6QtcY1cwB+l7CC+tZ4G2UQqJrhliIEZAGoj+7EfhpiSOmd49RSMxkj5KWN58p8VG0Tqdr13S0UclqPhqqEdgYxGeHAtvRVeRlAQ7WF0dZ0Sj106dS9jiQZb0qjhv/AJBNnF/jYortZZCRjSOKM+tNwHHNNpZSigRYXb06t3uDFOUlyTLX7lqMXBRh+Aqya85A3HXRStJ7yjX8DdE2sje/TLQwiWdf90LErJhdtT/KC+NpyCmNdqZKh3igGKEq8iLzFMBZuM8Hj19feMg50EqWE/st4FHREqI/7iGIhahSkj6nBKh9WIdnw7P6bNhB7WLff5td2Bm1PtdOmwD0KNHm5nf3HKHQKcN+FmbvQPRRjQ7qWuN8lTHVWtoXniD8aaRy6lPvJFmcYNrDqj+rdchd+TKWd5JElEiFZr4zp0npPYQWuwPm6UmUEQWO/wKKQPV0vB/ras8k5EXNHrInq3SISKw/grp62EEBleF+nlrLdNRpiS/aF5M4yGiZLpt78yC5JZkO889/wVQEJelerl7bENx1rU/GL784yA3EItpX72WkXZ1/Ys4OjKyYebBiwk/bQIB04EZyN5N41ByhSsYzqzHUWcjPesIPMzykHNhCr3OSQOxpwWbKE1sJgUjxf4My/l25YEDre8+3k3AscMAzyuaOaelNpWbGT58wpCn1CssuvgA5+FnDDgZj20XgWc1y6hv2WNBpkU6aS6sEwEy1dr4HnyBZnGD62voKi3DMPYxPyj/7UOAlkTeaN+p46AmgJtIzjtFx0DgRCupG43DkEdlG9krHbKQBrBqubvtkkD3pcrJ3Y82R/bXkbtZfn2jRfYUy5gazVKR5yDuic4dl8AGECrfmGvFNEBHRW+JDk2TEVOEK5iaHNOhJ2TayHrdQmGGcUlO6t+2YrHXZdoJvxyzpaLEruh+jRIgtmWZ2JvpN3JCt0n7KW1NopDW5X9MrkkCsDc0akguuEeEpKUbmU7McgA0xz/eX3qv8rGnBatd2+mjQeaFjjxd2AHBtgRbmb99t6fhIjl5Sf74ItAjZZq4G4xiMFYkSsyqLbMVREHKiG6d9SMxY4tuqe9N0gD2RXu5bxkS4AYlTowt/bdAV9X7DC7r5WMBBKRbaH6552EXNe+Jn3jDUJekvsyMrcKFxlULaOk6FDN3NvSafY9tM8GmZdstHjz2ELbkfokvXeKElxQ6O607JSBwtuUb3S4tg6CzhUtIDuzzgDZgiqm63IIRAiW9Xwn6IqPltqV76S9c0hVDZQooWhyy4HKF+3jvPcOxY6Ptz8k8HYKEJ5QLPQ+Nw3G3Rf78OzhA8abRSJlevXLh+U0ynkpOzaLxF+T/CX884zUW1Sqprigi4RZg20jOeOencdNJetyvPDPFJ5XrrS9NMlGGRT/5LqySpUfl2gkaLJXnZQNKu/l+aYIQJxRvzY35EtDCFTqY3j1zoKPE+6kLq3XX8DTE+pwvvdJgkxEpWX5N4oAnoGq5u+2iIIKVCjjp+9VzkmV0bu2vHZPht7TL+e4tITHm9RrZq2lydLZle4/JazQ0ZQOXa9hv7VLRBhDPGNoco2CGYIspH5yCwHIBaU8Z+zPWhBWRqan/zeIAE2dbmP7NApEChNsYPoiToXaHbQ/5nAwy8Ld1yl0P3TOx0xW6iV94YjSHVdo5ip2ScOAjbCuaTC3jBYdl+imvHMOQN/AbaW6s5oEHtZ/Jr8xTQ2BzjSicS78TAXNli+lrjCPgBlAbKDotsxVGRS6bvtzFN+EjK25tvt1nICeFryjPPdKRFpUKiHpJ41A3gJnMLyt1cwAFZDr5b93HYZaxK8mebCb0MzBICRvsAlGWcVj5uDoVl0YSpTo5yyxScWZlu+lOiBLhlgAryW8Y0zBXECqPOUuUQQD2kO+JDz0z4Ha1PxpaHJPgIiXLGY6ZwhHG8awvuRo2QjDyJPs4Ww3nIBc0LiwcjLZhZnUb/N9MA4Qm84x/mbhOw+AGpHt4LmkiwZMUuklb/PNkh5W6SS7pUjHRc63rmk3d5iEHNAtd/z1DpReEmk3+rHPApxX6/Hteo/NhsxxMSE9NZ4EHNVsdLs3jRMckCyg6LJPBt4SOmW7ddGZgQytrnVoOUvWjJcvZby2DgIblG1r+HNJwh4C++ZuKVGch1BSa/AopACFWtavYTz1XtBa06nyP3bOBJ9FbWbhfNCfmNiT+DUsNQ/G2sa7Kqu9iRfZ1Ct3vjIPR98TL22p7VDDA9pQKHettEsUmxetJWhyT4QZwiugfmcPAUiTt720Kc2IxhnS/zWxNc3ATZCqY/1nyQDa1X03LCYYVI6Md3/msHZd0J9SreT694hVnBf4YD41CcNehrtqOHQYhYTJ8Ty9vmbNR1gU/Cb99QzBWlF79/Syi0HNEW9jbXAP3ocPtCBjrvWN1JiWLrS/9g+AWRS8cSuihdUf1mokaLVQ2FQNKukn+vMOxl+TPKM4dgvBC8fkYeo1jUJPEuwh/T2UHEFQUyujrjTNB9qRviXscszBH5S4oX/2jRcfV2rlJGgHjdKZVmtnOuWOB52GKGD5dU1GmgCrJHjw3wdfUf64ZyiU0SIm760l+LEOgBr1FFxr4MCGy4KrJHn2SoBIADNsYOiJiAeYUzwzLLrNwx+VL6D+IVmFW0ep5n90DAGOiHb9YXBiiwHOEWzgvqQdFRzQ6WYvZwZSklR7ZfsxTZaAjvVt+vm32IKd1G5jObdJF0sQK+bpss8XnxMr8n20DtlGzXTxIX1ziFSeV68l7aWHwN1SbaI5YgpFX4cpZrxzhZxBSPkq5Wi2TQCdU28l/nfYkMtHZKK7Z47GWhMp8Los0BzAkEKupa44jMccxKVl+PfKUF7T6bI+dttCGYVlp+Cu1VlZnMX4pn80nAXc0v2guXPIhomTq2Y4IN8IGECvfmH8FUFCXACsYblkDAGbFOjn6HAMQIiRrGa6JwmEyJTwuDQuyE+D2dKodiw9zsUd0O1wcXKKA9nUabN9MgmQnYz1eTXxdl7FX1euty/0zYSMUWywezSIxpqXaObqdRiCBM02eTw78liF3QWuJrgmDkGYg/hrO7HaAx1Q7vJ4c16YhY828SH/oIsGnMQuZvqxSVMc1Szg6yIChxoHKWQ9s5TYQN3o6Xb6tc/EzBIu4z+kTgJZB+hjOfTMR4yC4iftvRBdQFNT6zAosl0HnBmvYT832NbZASxnfzeKB99F/jYorZEf2F4WbvCstg/C3pRuJaszi9fckqt3vjEMgw3Dvj0nLRORlBAAIGd48J/AH1Gvp71gSwHa0z+jejPZVV1U8L70LQrJB9rTLuZ/sx+WHdfqMH11yMMKFKxi+iJIQp/dtD/mcDDLwt3XKXQ/d45GHoC4ai/0i0HdRSkiKnaNw5WJ9+38OLeYgh9QqSW/N92AmREpd/yzWgMcUy4yfzMendTMtKQnv7QeB5/V7eGtJY4AiFCvpXniCocaEXpgufIUzMHJa2+j+fWch9+H6Kd+NIlDS8fkortx3QaeVuwwvS5Rz5VCAiTi/TTJAk/dq2Y/MMuEz9HsYP70G0LYVS22oG2EGBlZE+nnLLVOB58X7OVoIEgEWICgd78zDhJe02u/pq+UEQedAKoh+KQNhw4UKOD79V/CWQItpH/nC0ccF/V55+lN2RbUVfygfWfPB1gVL7B8tYhDG1a+M39xzFCbTOT+5LU3nsWcFf2n/PWeAR0S6iS68MwSHlbpJLum2AnC3+S5eH7zicLZkXyxemaNwF8U66J44ByXFxEsIjn23pSBj7ai4XpgjQXcET/pv3COQlzQ6bG68Z+AGVZ6YbyyF99F3vkq5323SBWZFe32PnFOARzH7SH+90hCDxIocLKs198V2lLqZHwkjofbEb4n+XfYQ16UraN7MdtCGZa7Nqlu1U3bGtI4ovm1yILd1z2kKzTJBhvUbyb5o0zDzVKv+TTv0AKSnJM+Lnz3jsTdBrxje/FfxRjRrnU4NlpHGwawvuV9zQlD3ZRvJGwzDodchG4jqHQIARtTPSY74k0QmMz0uLXwtg+BzYSm5HqwDEVdAypgOyGLgd/UKiYqcE1Hxol1bfj5NQvHWEWsZH2mCIZaQG1l+/QPAc5S7Oc54I2cwck0paZu9YwE2IQt5Pu03ENc1O2kOfMfgdkUqqQotNYZx93peqP8NEzGjwfs5bykT4EZ0q1h/ueIAI8XbqX+b4TZB9BCrCH4dA5EW1W+Jf2zSgPP1OsnPfYbQ9mWKeYmbdJN2FmSKfY8d41HHlL9oXkxGELY1G83vfCLBA7Aon+lvBfCwZ/Ufid48J/AnRXsomh1DESa0T+sv/VLRR7GoSg0J0xJB4sGJaZsPZyFXlHqcH0zGYWZx6chPDIJxsldJ+ylMvEPwtsW7me7OA5H2JJpcOlhAoBclW/hanxNxQbPN/lpObeJAwyYrWL+t0kE3UBqJGm1iAbNF6sm/zMPTpTMdGQj+mCLBpzELCG7NMjTHNErIX3zX4VeRyZkO7WFl4RJbei2+7XIQIwVqaLtt0pFXVatJGmngcFeQm9g+n2QGQWVl6+hrjTdgJ6VbGF5ckzQXBA4oD7xm0Tflvik5jze3Jqblqu1LLXPhsySref64EsGiZLpt7gxTlJZU2u4pq+UEQZc0e80uLffwF5T/GY6cArRmpNrNTr1TsGdhrE5pyyZCMIIky6l+SfJhBzEaCE9csjEHses4K8wToPf3bE+YPMii8KfRKxnvDfPQU/DI6U7YYtBHoUv5nu3DEOEyGQ5fHkyGIXZ0LwnuaYIhlpAaSR4oInGDRnqYfwjnp3HTSXqYvu0DERcxC3k+uWIRl1AauR58QoES1bp5rv30UzETmg6o/q0SACaRK0l+PDbA5nH7KK7dcmTXBMoZb/pEAwHkpetML5kiICdlO02LHkJEFoR6yc7ZQsEmZBqp+E80B2bXgbrZ6y0ykaYRi5n6zWKR5yAquf+ch8C3RBsbaRtVELGH4CnoD/1D4LOATizMvUMQMsCJqbrfVpBmtd2LOHvjAiW0pRvpfixm1aOhOvju/bLxZhUbqe0cAmEX8ykarV7MM3A2pL9rTq3DUZfl7hjfrANkhKUbmU7McgA1Y63rfw4t5iC2JEuZH1lHYQalWkjabWIBs0Qqid8NB6ZBYj1JGPu8MsUkZVs564+zAeckn/iu3bKlRkSLrV7t9CZxUlt+qP7dd8VkNXt9j+0D9BckunkPzbME19CaeH/b9AZBJWCrSEuNozAj9dr5ixxS9BVEOsjP/YYVxoW6bahLJecCRnXuKR/JYkF3cYpp741SgRYQK7lvHJfB16ArXwlbVFRB9oArnS5tw+EX0Y8bvkgTcHdE3+gOKcOgFjSMKzkbAlIxUiS72b9cg6HWRU4MHg0SJCRV+hn/XKMEJyN8CwhdHEewM4RqSZ/t54AXhYqcHr0ScEaFHtm+faLx8Fc9H54KrPKh0yQriW4MwvXGpOtI2mzi0KYEiumrXWMncHcN+FnP6COQBkWamX/JYiBW9Cusii4DtUel2ngfGaRXwdMqaln/uYNxpjWvKM+ZEvCWRcrcL/1jUZPEq0j//2UXEUTwq5h/7dJBU/dKqf9c04QS0V4qLr2ihSKXGt2r/zXXhybxu3i7LCP19aUbqQ/th+XSoAppHAyC4EZgDgtLu5WwUYYgKch/jdMB1qFrmN8oEsD2xLu9Th2S8BIm7T55iyNigCIlm8krDMJhlkRamFod5mEG1ZvZ7ozCdCdTCT+JLWijQVdhK/nr/5PRh1Ta3Pv/UqDT5GrJLulS8fVjret/Di3mIIfUKklvzfdgJkRKXf8s1oDXVU/J39wy42GzXFxIzy0CsGNkKqnv2WOB8hVbeH9ogqHGgcpZD2zlNhA3ejpdvq1z8TMEi7jP6ROAlkH6GM59MxHjIJmpfo9lx8EwRYvoXxwSIVbRKqg//fYQ5qUuKJ6pQ5FGwVp5SS819xJEBOrJ2+ljERdhibkPnTKBxjAqCf540sHGECruGWvEEBSnxMt5/zw38TdlLxmOnILRJ7Bbib+M5pGmQawvuVvjZqF2dMppPizHIReEWjwenaNEJ8TL2M8Id1MXIzk/iYyM4oQndHpNDv3jkVdAy0j+vPLkhYRqSY6MxiSEVz+uLq75ViPH0Wmd/h0TEfLFaoi+6CABd4TK6QqoB2NAE13YGJ74BiUF5Zs5Pqz7PsmFL/iOfffgZoW6CG9t9EMxkk5KWL59ZyGH9I/tj33yhBclejwuDfJ01zT7OH6LNXMAJXCrrC6N43E3oSupP3wzMEP0m3mr7bIRgpWqyf1qFFeXcqVLeMstckX2ZQs9HpzyVfaUTotOHDOUc1b7vjgblUAUpzQ6vS5sUrUmxBtID3xH8BbEezkf6cKBtmGsL7maUwM1ZkV6eEsNA0WGJZqYjznyoHfEqxn++JPAxuOZPx19DYMgN0Eree+5I5BXpJpcH5yTBIfxS5mfrBYhkZI8m39/7JIxF1XqTf8883CCABtpfvwSBeZ0WznuaCLn4SJJeMj7vLK1J6Vb6A9t8/Cy8Bl4Oi2yodYVDpguPUQmBQJKunnuDXNg8wWr6L85E4DiFTqY3jnjUZPF69g+72UHEaQQq5g/vZdhJ6VLeE9IwIQWxPpYa+2yNcT0ernpeqECU3KnG3lveYcDt9GJ/R4c43GiZXu97gwnwhfE675IrvFRlGOUG0k//dfUg6d72AodUoA25eu9Tq0iYYZ0mW8p6zZCsXbhimnvnNJgE7V6OU858qB3xKsZ/viTYDdzOT8pbHwXsLdhKimPqSLBNiWOGC8NY7RD51uI7s2SsbWnPR+eCqzyodMkWxkfHMIxB+WOGW9YI8FnENr4b5x3p+HDzTgZi7zT5Sc0a6gOGWPgJkAbCAotw2EWAS69mg30B6FDKqqZ6ggilUUR3og7TCIxRzXKPAspwEAmhdvIz9+0B4EkAKuIr90T1Q3YX4u/DZMwh8Q+K8/8Q+H2ZBttbWh0Vyd25au9ighnA1Z1az06CDNRp+VurEtuIsDHtHvraHuFJECXRSodL53n8GcFPxg+3FfwpjWKqb/Zw+HHZSlueYsmQ9EnBd8obl0z4dchGjlPWfKQQoSryIvN40DnZ4k8KSxc57Fn1c9p/5kiwedAzy1b/KJxxqUb+PqdMwFRtzxPj0qs8tWHBZpIv91XpRZU+ik/PGIRBzDaiB58c/NhUi2InKzMoxBnRJ/5P20nEYdk7/gPDHM1RLUKyQ9s1ZfBR55JqX49E8VmRaqoy6kSIOIV6lgefLOhk8S7qa/6UfMBZKTvuM95IxHnBfvdbw3yoEewa2h77HJBtnFaSVhPNZY3dvV6TWsJpyGXddspPtwipdPACcm/qNLgx0Tvr6lqRDARhoAreC8946FjhZv8zu1C1GbV+w1O7TJAV3TtPh3PczIw9qGKae9Z8lEWRU7JH00yoHbB67mOiJNAx+dt3/lcvOIkJ5Qb2Z8dV4FzFPro/81CccexSqkubYJ1oQPMK37f7IYgt7Ub6e5s0kFCIBhInj0DEKfESyjrXHNmUWcN6Kyu/KPVJwX7OW/cRxG2BS/5bwxzMdflny1c/bQ2EZNKEoexvLchh/S7fY4dA/QXFNqY3uniAFfV31lvKzE3wSUF6+kOuSNR9yV/ie/sEkTz1b7srclncHK0atj4SwVTU+KH66iP3EJF9hTbuc7dM4X8SV6LrhwzEGelD62pqjQxdGO2+3nPLRJlIpD/Gm9M86RC4KqpH1yGtPIHzT4Z6zLT4YahimhPnePlh1XryYu593UChZuoLxzHUEczrW49uEmW9CdFeihPrAK1gxZK6M+oYjDHpGqI/6lSAWFz3bt+vkm3BYYFmnjLKQZkE8FeGz79Y8EnENm4z6xDxkFimbxNqrkm9SVFm40t/TPgpnU7qfq4Z+MGhQrIHr1VgzADaxuZ7mmCITflu7lvGRPwBvXLKX6cwtTW5Mtofzpkc+VQgIvYf91jQRfFn6zLP4Ng4/RK6J8N9tHW1RsJ+FoFVkJH1Ut5T2ljYNe1++henPYR5oW6qR8NR8Hn1N+v6StBcKBW8CtZfikCsafRaWie7HORRnUa3arfEoAHBT1fbQuyErDWdL8oL40CEdNl65laHQKEJ4S6ad89owQngz0PGC1897AHdGvtD43DcbdF/hif7QJ0h8UaiSqcY2FRo23rfm790tCncWsZH2mCIZaUiz3+XDOhpnDa+d9Nt6fx1w2p3K6MM+FzgQi5r5wnEAaE+6xu3GMg0tT6Ga9d9SMwQ/pb7bytE+F2JG8pD31WwPbkvmi+bIMQNoTLHC7r5WfVkGV/fA25BsCz1Bt4PjzyRDJQSGnfDZIhN7FY6ThadDN3BvSa+LsnTnX19XuJXt2GFONAKCi/rIfkU3Vr/uh/INRjhuTr3Sp4p/JnBT8Y/pwC0PdlH+nOLQLQYiX8D2gq5kLBJuXfKX/ttyHWBUvpih0yMWfFumw7z7IA5/doGq1+jPOhRxXLHQ7dcsA2NCssH9yTYAPl2j3PnZIxMYc8Ty/P6bNRFmXrmRsoxuUWROtI31jGgsYUG5yaaYelgcJN+NhPyCMQE2VLqe/cI0CCFUsZLrxH4AZVnplurbRHoELuS9ievMNwUwS73Y5dA1QWhLtcLr0SQUPECmwvm5XmAbQV6+zLqedBZ6V7yU8M8qQyUEioHy1T8F67VbidahRXtheRuxmeuWNQl3Sq+F5MgvGCZWoJ/gjQgMYUq/5JGp1eTzaAK8m+TVPAZ3RKLM88Q5E3FNutT502kGY0Oas5G5IGoyIlS7nfWfJhBzXOyX5M0/QmVLt4WyiRQEbjPBsLnL3D4Pelek3L/GMBlkS6nNv+9iDHEUo5P9lTETET2Q+OqqyTcUd0XwivzMPx0saOGX59QtXntduYfwxnp3UzzSkJ7+0Hgfb0O6nv6YcxF8Df2H4dw3G2NP68/5mFV/HySh6MGg6zsRfh+lkeLZbCloU6eQ8VzU9G8Ju4ft9kF1EE1Zr4fqkHpScl2qk7OWYylwSqbI/NUuFylUrJ7WskN8JGxUsNjz2D8Lel2k0fjEMgskX+Tc5sgsBXxHqbTJqxUHBnRRvdCskhZSa1+2guTFfwlsCKqc6JwdHXdIxfeRrmhqGmxc8rvxyiARdVTsjO7JIwYoX7iBvJh5Uy5mk/eZy8c+EThdoJXtkjoTd0OzhL/SJwkwFIWZqdErHlY93+Ok4to0HTJCv9/213YQLFKokeHOLV5iQrWK8Ix6Xho81paTu9A5HHEQq5r9lj8JeVX/i+3aMB1jW+mB7ZpVexU0r+qP6tkmVmda8pD31WwOcVqoh+yeNU1/RqWburlVMBhRWPuN79x6UH5cvNblw2EAbE3in/bRORRsR+K4k6FednZuG7WZ4ZYjC3tUutHjz2ELbkfoif3DOAZiUbP6n/4XLA87S6vettExFjhFuYmhyT4VIlism+DVOhBmGtj2hrI2ag9tGKGT/ttyEH9c7IDvny8MflG9jvmHd044O9zikoaQeSs4U6Wb+tZ4PnhAoJPmhiQHbBSs3PrQIRUYN5Dj4fnPYht9Rqnf5dEiGSxVqZqm1j8RNE+wiPvJencXNMWBmejHK1JzSK+e+d8/CWUN/4fszH4HZVnphufUQjMRd7Sll+vMN1Z+UKadtsMpDGhRoovm2XQAeQmhivuiE2QfQQqvlfeSERVwVL6E9NUyQXNPtI2+3SNcZEziiZe1VTkkXVOrlPeWJxoyT7Of+IEzEHNMrN7gxT0dNUGz5JC8UkQebEu7l7qQKxp9Fr6A5YEtA2VBrYDozmkTcFXM9tCxKzhbdlCgk/WfNhlvQuyA79tmL2lLpoT/zHUVaDnH9dfCxSkWYRKznuvAMRNiDK6Pv9IqDT5WrJ/ilS0cViDV8uCqyyMbeVOkjLyYARQsUqiY6McsXmNEqIG16jN6EiLOxJ7zx3gUeVyzne/fPwshVrqD6Yg/GnRLqIyumlczHD6wvpfnmCATdB+7lrbFJAQhWaeB7ZB2EGFUqA=="
};
