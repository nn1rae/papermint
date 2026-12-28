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
          "text": "Every May. Rule 2.2 is not part of the review, and we do not change it for any customer"
        },
        "classificationPin": {
          "pinId": "d01-dc4",
          "contextLabel": "TERMS-01 · Who It Is For",
          "text": "All 74 customers. The terms are the same for everybody"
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
        "text": "Made on Monday 15 November 2027, to show what you would take with you. 1,140 gnomes went in, and 1,140 came out."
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
              "text": "Kept in the safe"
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
              "text": "Kept in the safe"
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
              "text": "She had already asked her directors to make us the holder. They said no. She asked them again on Tuesday, and they said that the answer was final and that it was the same for everybody. They will not send a copy with the letters in it either."
            }
          ]
        },
        {
          "heading": "What we agreed",
          "entries": [
            {
              "pinId": "d05-n05",
              "contextLabel": "CALL-05 · What we agreed, Line 1",
              "text": "Nothing, really. She was sorry about it and I could hear that she was. She asked after Bernard."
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
          "response": "Whoever it was sent to. People tell a donkey things that they would not tell their sister. If I handed those over because somebody else was paying the bill, I could not sleep.",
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
            "reaction": "Letters are a private matter, and I am careful about what I say. I can tell you that they are quite safe with us. I am sorry not to be more help.",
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
