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
              "text": "1.1 You may leave at any time, and there is no charge."
            },
            {
              "pinId": "d01-s12",
              "contextLabel": "TERMS-01 · Rule 1.2",
              "text": "1.2 Everything that is yours comes back to you within five days."
            },
            {
              "pinId": "d01-s13",
              "contextLabel": "TERMS-01 · Rule 1.3",
              "text": "1.3 It comes as a plain spreadsheet, which any computer can open."
            },
            {
              "pinId": "d01-s14",
              "contextLabel": "TERMS-01 · Rule 1.4",
              "text": "1.4 Thirty days after that, we delete all that we hold."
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
              "text": "2.1 The files that you type in are yours."
            },
            {
              "pinId": "d01-s22",
              "contextLabel": "TERMS-01 · Rule 2.2",
              "text": "2.2 Letters belong to the holder of the account that they are in. We give them to the holder, and to nobody else."
            },
            {
              "pinId": "d01-s23",
              "contextLabel": "TERMS-01 · Rule 2.3",
              "text": "2.3 The holder is the one whose name is on the account, and must sign for the letters in person."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d01-v01",
          "contextLabel": "TERMS-01 · History 1",
          "text": "Version 4: rule 2.2 added. A gentleman had told his donkey something in confidence."
        },
        {
          "pinId": "d01-v02",
          "contextLabel": "TERMS-01 · History 2",
          "text": "Version 3: “two weeks” changed to “five days”."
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
  "encodedSolution": "dd1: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"
};
