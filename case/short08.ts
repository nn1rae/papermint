import type { CaseDefinition } from '../src/engine/types';

export const SHORT_08: CaseDefinition = {
  "isShort": true,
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
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03"
  ],
  "id": "latchmoor-gates-2027",
  "title": "Gerald Is Not a Fire Door",
  "clientOrganisation": "Hackbarrow Llamas",
  "clientSector": "Llama trekking farm, with a tea room",
  "supplierName": "Latchmoor Gates Ltd",
  "proposedService": "Three gates that shut and lock themselves, and a barn door that shuts itself",
  "dataHeldSummary": "A record of who opens what and when, and the only alarm for a door left open",
  "contractValueSummary": "£4,300, then £35 a month",
  "decisionDeadlineSummary": "Thursday 26 August 2027, 17:00",
  "briefLeadText": "Our visitors never shut a gate, so I am trying some that shut themselves. Latchmoor has fitted three gates and the barn door, and it sends me a very cheerful report on Mondays. The fire risk assessor has been as well, and she has written about Gerald. Read it all, and tell me whether to pay.",
  "managerName": "Una Fettiplace",
  "managerRole": "Owner",
  "places": [
    {
      "id": "place-01",
      "name": "Hackbarrow",
      "kindLabel": "FARM · 11 LLAMAS",
      "city": "Nether Hackbarrow",
      "summary": "Two treks a day, a tea room and a hill that is further than it looks.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Latchmoor Gates",
      "kindLabel": "SUPPLIER · NINE PEOPLE",
      "city": "Leominster",
      "summary": "Makes gates that shut themselves. The office door is propped open with a gate.",
      "tileAccent": "ultraviolet"
    }
  ],
  "documents": [
    {
      "kind": "email",
      "id": "doc-01",
      "code": "MAIL-01",
      "title": "Your Week in Gates",
      "subtitle": "Latchmoor to Hackbarrow Llamas",
      "categoryLabel": "EMAIL",
      "date": "23 August 2027",
      "author": "Latchmoor Gates",
      "messages": [
        {
          "messageId": "m01",
          "from": "Latchmoor Gates",
          "to": "Una Fettiplace",
          "sentAt": "23 August 2027, 07:00",
          "subject": "Your week in gates, 16 to 22 August",
          "headerPin": {
            "pinId": "d01-m01-h",
            "contextLabel": "MAIL-01 · Email 1 Heading",
            "text": "Latchmoor Gates to Una Fettiplace, 23 August 2027, 07:00. Subject: Your week in gates, 16 to 22 August"
          },
          "bodyParagraphs": [
            {
              "pinId": "d01-m01-p01",
              "contextLabel": "MAIL-01 · Email 1, Paragraph 1",
              "text": "Well done, everybody at Hackbarrow! Doors and gates left open: 2. Both were shut within five minutes of our text."
            },
            {
              "pinId": "d01-m01-p02",
              "contextLabel": "MAIL-01 · Email 1, Paragraph 2",
              "text": "Your gates and your barn door shut themselves 20 seconds after somebody goes through. If one stays open for more than three minutes, we text the yard, so there is no need to go round and check."
            },
            {
              "pinId": "d01-m01-p03",
              "contextLabel": "MAIL-01 · Email 1, Paragraph 3",
              "text": "Nothing will ever shut on a person or an animal. A sensor in the frame looks before it moves."
            },
            {
              "pinId": "d01-m01-p04",
              "contextLabel": "MAIL-01 · Email 1, Paragraph 4",
              "text": "The gates open for your key fobs and for nobody else’s, and we keep a record of which."
            }
          ],
          "signature": "Latchmoor Gates"
        }
      ]
    },
    {
      "kind": "diagram",
      "id": "doc-02",
      "code": "PLAN-02",
      "title": "Fire Plan",
      "subtitle": "Hackbarrow Llamas, with notes by the fire risk assessor",
      "categoryLabel": "FIRE PLAN",
      "date": "19 August 2027",
      "author": "Leonora Thwaitesby",
      "revisionPin": {
        "pinId": "d02-p01",
        "contextLabel": "PLAN-02 · Title",
        "text": "Fire plan of the barn and tea room. Drawn by the farm in July 2027. Notes added by Leonora Thwaitesby, fire risk assessor, on Thursday 19 August 2027."
      },
      "isSitePlan": true,
      "viewBoxWidth": 980,
      "viewBoxHeight": 332,
      "zones": [
        {
          "id": "z1",
          "pinId": "d02-p02",
          "contextLabel": "PLAN-02 · Area HAY BARN",
          "label": "HAY BARN",
          "sublabel": "Old, dry and full",
          "x": 16,
          "y": 16,
          "width": 228,
          "height": 300
        },
        {
          "id": "z2",
          "pinId": "d02-p03",
          "contextLabel": "PLAN-02 · Area DOORWAY",
          "label": "DOORWAY",
          "sublabel": "Between the two",
          "x": 376,
          "y": 16,
          "width": 228,
          "height": 300
        },
        {
          "id": "z3",
          "pinId": "d02-p04",
          "contextLabel": "PLAN-02 · Area TEA ROOM",
          "label": "TEA ROOM",
          "sublabel": "Open from ten",
          "x": 736,
          "y": 16,
          "width": 228,
          "height": 300
        }
      ],
      "nodes": [
        {
          "id": "n1",
          "pinId": "d02-p05",
          "contextLabel": "PLAN-02 · Box Way through",
          "label": "Way through",
          "sublabel": "From the dairy",
          "nodeType": "edge",
          "x": 30,
          "y": 76,
          "width": 200,
          "height": 80
        },
        {
          "id": "n2",
          "pinId": "d02-p06",
          "contextLabel": "PLAN-02 · Box Hay",
          "label": "Hay",
          "sublabel": "300 bales",
          "nodeType": "data",
          "x": 30,
          "y": 206,
          "width": 200,
          "height": 80
        },
        {
          "id": "n3",
          "pinId": "d02-p07",
          "contextLabel": "PLAN-02 · Box Barn door",
          "label": "Barn door",
          "sublabel": "Shuts by itself",
          "nodeType": "edge",
          "x": 390,
          "y": 76,
          "width": 200,
          "height": 80
        },
        {
          "id": "n4",
          "pinId": "d02-p08",
          "contextLabel": "PLAN-02 · Box Gerald",
          "label": "Gerald",
          "sublabel": "Llama",
          "nodeType": "client",
          "x": 390,
          "y": 206,
          "width": 200,
          "height": 80
        },
        {
          "id": "n5",
          "pinId": "d02-p09",
          "contextLabel": "PLAN-02 · Box Tables",
          "label": "Tables",
          "sublabel": "24 seats",
          "nodeType": "client",
          "x": 750,
          "y": 76,
          "width": 200,
          "height": 80
        },
        {
          "id": "n6",
          "pinId": "d02-p10",
          "contextLabel": "PLAN-02 · Box Way out",
          "label": "Way out",
          "sublabel": "To the lane, by Gate 1",
          "nodeType": "edge",
          "x": 750,
          "y": 206,
          "width": 200,
          "height": 80
        }
      ],
      "edges": [
        {
          "id": "e1",
          "pinId": "d02-p11",
          "contextLabel": "PLAN-02 · Arrow Trays",
          "fromNodeId": "n1",
          "toNodeId": "n3",
          "label": "Trays",
          "protocol": "Both hands"
        },
        {
          "id": "e2",
          "pinId": "d02-p12",
          "contextLabel": "PLAN-02 · Arrow Scones",
          "fromNodeId": "n3",
          "toNodeId": "n5",
          "label": "Scones",
          "protocol": "Until four"
        }
      ],
      "notes": [
        {
          "pinId": "d02-p13",
          "contextLabel": "PLAN-02 · Note 1",
          "text": "The barn door is there to hold back smoke and fire from the hay, so that people in the tea room have time to leave."
        },
        {
          "pinId": "d02-p14",
          "contextLabel": "PLAN-02 · Note 2",
          "text": "Gerald is drawn in the doorway. I asked if that was a mistake, and was shown the doorway."
        },
        {
          "pinId": "d02-p15",
          "contextLabel": "PLAN-02 · Note 3",
          "text": "Gerald is not a fire door. Please take him off the plan."
        },
        {
          "pinId": "d02-p16",
          "contextLabel": "PLAN-02 · Note 4",
          "text": "The gates to the lane are good. People can get out in a hurry."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-03",
      "code": "REC-03",
      "title": "Door Record",
      "subtitle": "Hackbarrow, 16 to 22 August",
      "categoryLabel": "DOOR RECORD",
      "date": "23 August 2027",
      "author": "Latchmoor Gates",
      "headerNotePin": {
        "pinId": "d03-head",
        "contextLabel": "REC-03 · Heading",
        "text": "Every opening of more than a minute that week, and every opening without a key fob."
      },
      "columns": [
        "When",
        "Which",
        "What",
        "How it ended"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d03-w01-c1",
              "contextLabel": "REC-03 · Row 01 When",
              "text": "Mon 16 Aug, 09:20"
            },
            {
              "pinId": "d03-w01-c2",
              "contextLabel": "REC-03 · Row 01 Which",
              "text": "Barn door"
            },
            {
              "pinId": "d03-w01-c3",
              "contextLabel": "REC-03 · Row 01 What",
              "text": "In use"
            },
            {
              "pinId": "d03-w01-c4",
              "contextLabel": "REC-03 · Row 01 How it ended",
              "text": "Shut by itself, 12:25"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d03-w02-c1",
              "contextLabel": "REC-03 · Row 02 When",
              "text": "Mon 16 Aug, 14:10"
            },
            {
              "pinId": "d03-w02-c2",
              "contextLabel": "REC-03 · Row 02 Which",
              "text": "Gate 2, paddock"
            },
            {
              "pinId": "d03-w02-c3",
              "contextLabel": "REC-03 · Row 02 What",
              "text": "Open"
            },
            {
              "pinId": "d03-w02-c4",
              "contextLabel": "REC-03 · Row 02 How it ended",
              "text": "Text sent, 14:13. Shut by hand, 14:14"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d03-w03-c1",
              "contextLabel": "REC-03 · Row 03 When",
              "text": "Tue 17 Aug, 09:16"
            },
            {
              "pinId": "d03-w03-c2",
              "contextLabel": "REC-03 · Row 03 Which",
              "text": "Barn door"
            },
            {
              "pinId": "d03-w03-c3",
              "contextLabel": "REC-03 · Row 03 What",
              "text": "In use"
            },
            {
              "pinId": "d03-w03-c4",
              "contextLabel": "REC-03 · Row 03 How it ended",
              "text": "Shut by itself, 12:28"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d03-w04-c1",
              "contextLabel": "REC-03 · Row 04 When",
              "text": "Tue 17 Aug, 11:00"
            },
            {
              "pinId": "d03-w04-c2",
              "contextLabel": "REC-03 · Row 04 Which",
              "text": "Gates 1, 2 and 3"
            },
            {
              "pinId": "d03-w04-c3",
              "contextLabel": "REC-03 · Row 04 What",
              "text": "Unlocked, no fob"
            },
            {
              "pinId": "d03-w04-c4",
              "contextLabel": "REC-03 · Row 04 How it ended",
              "text": "Locked again, 11:02"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d03-w05-c1",
              "contextLabel": "REC-03 · Row 05 When",
              "text": "Thu 19 Aug, 09:18"
            },
            {
              "pinId": "d03-w05-c2",
              "contextLabel": "REC-03 · Row 05 Which",
              "text": "Barn door"
            },
            {
              "pinId": "d03-w05-c3",
              "contextLabel": "REC-03 · Row 05 What",
              "text": "In use"
            },
            {
              "pinId": "d03-w05-c4",
              "contextLabel": "REC-03 · Row 05 How it ended",
              "text": "Shut by itself, 12:26"
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d03-w06-c1",
              "contextLabel": "REC-03 · Row 06 When",
              "text": "Fri 20 Aug, 09:21"
            },
            {
              "pinId": "d03-w06-c2",
              "contextLabel": "REC-03 · Row 06 Which",
              "text": "Barn door"
            },
            {
              "pinId": "d03-w06-c3",
              "contextLabel": "REC-03 · Row 06 What",
              "text": "In use"
            },
            {
              "pinId": "d03-w06-c4",
              "contextLabel": "REC-03 · Row 06 How it ended",
              "text": "Shut by itself, 12:27"
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d03-w07-c1",
              "contextLabel": "REC-03 · Row 07 When",
              "text": "Sat 21 Aug, 15:32"
            },
            {
              "pinId": "d03-w07-c2",
              "contextLabel": "REC-03 · Row 07 Which",
              "text": "Gate 1, lane"
            },
            {
              "pinId": "d03-w07-c3",
              "contextLabel": "REC-03 · Row 07 What",
              "text": "Open"
            },
            {
              "pinId": "d03-w07-c4",
              "contextLabel": "REC-03 · Row 07 How it ended",
              "text": "Text sent, 15:35. Shut by hand, 15:37"
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-04",
      "code": "SET-04",
      "title": "Settings for Hackbarrow",
      "subtitle": "Kept by Latchmoor",
      "categoryLabel": "SETTINGS SHEET",
      "date": "9 August 2027",
      "author": "Latchmoor Gates",
      "docControl": {
        "versionPin": {
          "pinId": "d04-dc1",
          "contextLabel": "SET-04 · Version",
          "text": "Version 2, Monday 9 August 2027"
        },
        "ownerPin": {
          "pinId": "d04-dc2",
          "contextLabel": "SET-04 · Owner",
          "text": "Latchmoor Gates, fitting team"
        },
        "reviewCyclePin": {
          "pinId": "d04-dc3",
          "contextLabel": "SET-04 · Review",
          "text": "On customer request"
        },
        "classificationPin": {
          "pinId": "d04-dc4",
          "contextLabel": "SET-04 · Who It Is For",
          "text": "Internal. Customer copy on request"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Shutting",
          "clauses": [
            {
              "pinId": "d04-s01",
              "contextLabel": "SET-04 · 1.1 Shutting",
              "text": "Close 20 seconds after the last passage. Lock gates on closure. Barn door locking disabled."
            },
            {
              "pinId": "d04-s02",
              "contextLabel": "SET-04 · 1.2 Shutting",
              "text": "Defer closure while the gap is obstructed. Maximum wait: unlimited."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Texts",
          "clauses": [
            {
              "pinId": "d04-s03",
              "contextLabel": "SET-04 · 2.1 Texts",
              "text": "Send SMS to yard after three minutes open. Include door name or gate number."
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "SET-04 · 2.1a",
              "text": "Message format: site name, local time (24-hour clock), location, state."
            },
            {
              "pinId": "d04-s04",
              "contextLabel": "SET-04 · 2.2 Texts",
              "text": "Obstructed gap: in use. Suspend SMS timer until clear."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Fire bell",
          "clauses": [
            {
              "pinId": "d04-s05",
              "contextLabel": "SET-04 · 3.1 Fire bell",
              "text": "Unlock all gates on fire alarm. Relock on reset."
            },
            {
              "pinId": "d04-s06",
              "contextLabel": "SET-04 · 3.2 Fire bell",
              "text": "Magnetic door hold and alarm release: not fitted. No customer request."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d04-v01",
          "contextLabel": "SET-04 · History 1",
          "text": "Version 2, 9 August. Text settings amended at owner’s request."
        },
        {
          "pinId": "d04-v02",
          "contextLabel": "SET-04 · History 2",
          "text": "Version 1, initial installation."
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-05",
      "code": "JOBS-05",
      "title": "Yard Jobs",
      "subtitle": "Hackbarrow, Monday 16 to Saturday 21 August",
      "categoryLabel": "JOB SHEET",
      "date": "21 August 2027",
      "author": "Digby Sallowfield",
      "meetingLocation": "The yard, by the kettle",
      "attendeesPin": {
        "pinId": "d05-who",
        "contextLabel": "JOBS-05 · Present",
        "text": "Written up by Digby Sallowfield, who does the yard and the tea room."
      },
      "agendaItems": [
        {
          "heading": "Monday 16 August",
          "entries": [
            {
              "pinId": "d05-n01",
              "contextLabel": "JOBS-05 · Monday 16 August, Line 1",
              "text": "Gerald to his place after breakfast, with his bucket. Bucket away at 12:25, and he goes with it."
            },
            {
              "pinId": "d05-n02",
              "contextLabel": "JOBS-05 · Monday 16 August, Line 2",
              "text": "14:13, text about Gate 2. Shut it on the way to the paddock."
            }
          ]
        },
        {
          "heading": "Tuesday 17 August",
          "entries": [
            {
              "pinId": "d05-n03",
              "contextLabel": "JOBS-05 · Tuesday 17 August, Line 1",
              "text": "Gerald to his place."
            },
            {
              "pinId": "d05-n04",
              "contextLabel": "JOBS-05 · Tuesday 17 August, Line 2",
              "text": "Tested the fire bell at eleven, same as every Tuesday. The gates let go. Gerald did not look up. Switched it off at 11:02."
            }
          ]
        },
        {
          "heading": "Wednesday 18 August",
          "entries": [
            {
              "pinId": "d05-n05",
              "contextLabel": "JOBS-05 · Wednesday 18 August, Line 1",
              "text": "Gerald on the long trek with a party of dentists. Barn door shut before I got to it, twice, and I had both hands full. Lost 14 scones."
            }
          ]
        },
        {
          "heading": "Thursday 19 August",
          "entries": [
            {
              "pinId": "d05-n06",
              "contextLabel": "JOBS-05 · Thursday 19 August, Line 1",
              "text": "Gerald to his place. The fire lady came, and asked him to move. She had a scone."
            }
          ]
        },
        {
          "heading": "Friday 20 August",
          "entries": [
            {
              "pinId": "d05-n07",
              "contextLabel": "JOBS-05 · Friday 20 August, Line 1",
              "text": "Gerald to his place. Last tray back at 12:27. Took his bucket out with the empties."
            }
          ]
        },
        {
          "heading": "Saturday 21 August",
          "entries": [
            {
              "pinId": "d05-n08",
              "contextLabel": "JOBS-05 · Saturday 21 August, Line 1",
              "text": "No trek and no trays. Gerald off. Text about Gate 1. Went and shut it."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-a01",
          "contextLabel": "JOBS-05 · Action 1",
          "text": "Ask Una if there is a door that stays open when you want it to."
        },
        {
          "pinId": "d05-a02",
          "contextLabel": "JOBS-05 · Action 2",
          "text": "Oil Gate 3."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "How the locks are set",
      "providerName": "Latchmoor Gates, fitting team",
      "description": "What the doors and gates have been told to do.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Yard job sheet",
      "providerName": "Hackbarrow Llamas, the yard",
      "description": "Who did what on the farm that week.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Digby Sallowfield",
      "role": "Yard and Tea Room",
      "organisation": "Hackbarrow Llamas",
      "location": "The yard, beside Gerald",
      "look": { "skin": 1, "hair": "fringe", "tone": "grey", "top": "apron", "colour": "blue", "beard": "moustache", "lines": true },
      "bio": "Carries the trays, and holds the telephone that gets the texts.",
      "openingLine": "Mind his left side. He is not unkind, but he leans.",
      "defaultPinReaction": "I have nothing to add to that. I do scones, and I do llamas.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-05"
        ],
        "reaction": "That is my list. If there were more to it, I would have more to do."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What does Gerald do all morning?",
          "response": "He stands. That is his gift. The others wander off, but Gerald will stand anywhere for a bucket. I used to get there with a tray in each hand just as the door shut. It’ll wait all day for Gerald. I go round him sideways.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Digby Sallowfield on Gerald"
        },
        {
          "id": "p01-q02",
          "prompt": "What happens when a text comes?",
          "response": "I stop what I am doing and shut the gate. I had two that week. I have never had one about the barn.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Digby Sallowfield on the Texts"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": ["d03-w01-c3", "d03-w03-c3", "d03-w05-c3", "d03-w06-c3", "d01-m01-p02", "d01-m01-p01", "d02-p14", "d02-p15", "d04-s04", "d02-p13"],
          "reaction": "I had the telephone in my apron. I thought if I kept the door open too long it would tell me, same as the gates. It never did. I’d have asked Una for something better than Gerald.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Digby Sallowfield shown the Barn Door",
          "early": {
            "questionId": "p01-q02",
            "reaction": "There is a lot of coming and going on a farm, and Gerald likes to be in the middle of it. I would not want to get him into trouble.",
            "reactionPinId": "p01-r01-pin2",
            "reactionContextLabel": "INT · Digby Sallowfield shown the Doorway"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-w04-c1",
            "d03-w04-c2",
            "d03-w04-c3",
            "d03-w04-c4"
          ],
          "reaction": "That was me. Tuesdays at eleven I test the bell. Una goes round and tries all three gates, once to see they’ve let go and once to see they’ve locked again.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Digby Sallowfield shown Tuesday at Eleven"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that gates open only for the farm’s own key fobs."
      },
      {
        "id": "c-02",
        "text": "The supplier says that it sends a text whenever a door or gate stays open for more than three minutes."
      },
      {
        "id": "c-03",
        "text": "The supplier says that it keeps a record of whose key fob was used."
      },
      {
        "id": "c-04",
        "text": "The supplier says that nothing will shut on a person or an animal."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A door stood open for hours at a time, and the farm was not told."
      },
      {
        "id": "e-02",
        "text": "A fault stopped a door from shutting on several mornings."
      },
      {
        "id": "e-03",
        "text": "Somebody unlocked every gate and did not need a key fob."
      },
      {
        "id": "e-04",
        "text": "Texts about an open door reached the yard, and nobody there acted on them."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A closing door could hurt a visitor or a llama."
      },
      {
        "id": "m-02",
        "text": "Smoke and fire could reach people before they have had time to leave."
      },
      {
        "id": "m-03",
        "text": "Strangers could walk in from the lane and leave no name behind."
      },
      {
        "id": "m-04",
        "text": "The farm could be locked out of its own paddock."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A blocked door sends us a text after three minutes, shown to us on the barn door, before we pay."
    },
    {
      "id": "k-02",
      "text": "Gates stay locked unless somebody uses a key fob, fire bell or not, tested on all three, before we pay."
    },
    {
      "id": "k-03",
      "text": "Latchmoor keeps an eye on unusual openings, and lets us know when it can."
    },
    {
      "id": "k-04",
      "text": "The barn door gets a magnet that holds it open and lets go when the fire bell rings, tested with us, before we pay."
    },
    {
      "id": "k-05",
      "text": "The Monday report lists every opening of more than three minutes, whatever the reason, and we see one that does, before we pay."
    },
    {
      "id": "k-06",
      "text": "The part that shuts the barn door is replaced, and the new one is tested for a week, before we pay."
    }
  ],
  "encodedSolution": "dd1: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"
};
