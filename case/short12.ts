import type { CaseDefinition } from '../src/engine/types';

export const SHORT_12: CaseDefinition = {
  "isShort": true,
  "isFunny": true,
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
          "text": "Every May. We do not change them for one customer"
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
              "text": "She had already asked her directors to make us the holder. They will not change the terms for one customer. They look at them again next May."
            }
          ]
        },
        {
          "heading": "What we agreed",
          "entries": [
            {
              "pinId": "d05-n05",
              "contextLabel": "CALL-05 · What we agreed, Line 1",
              "text": "She will put the gnomes on the list for May. She asked after Bernard."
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 2,
      "bio": "Has looked after other people’s letters for 22 years. Has never read one.",
      "openingLine": "Hello. Before we start, I cannot discuss any gnome by name.",
      "defaultPinReaction": "I do not think that I can help with that one. I am sorry.",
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
          "response": "Not under these terms. The holder is the name on the account. I asked our directors to change that for you, and they said no. They will not do it for one customer. They look at the terms again in May.",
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
          "reactionContextLabel": "INT · Hilary Dunmoor shown the Letters Column"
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
          "reaction": "Mr Tapscott ticked those? All 318? I did think that they were a very well organised group.",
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
