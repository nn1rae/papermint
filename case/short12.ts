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
