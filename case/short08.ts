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
          "text": "Changed when a customer asks"
        },
        "classificationPin": {
          "pinId": "d04-dc4",
          "contextLabel": "SET-04 · Who It Is For",
          "text": "For Latchmoor. Customers get a copy if they ask"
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
              "text": "Wait 20 seconds after the last person, then shut. Gates lock as well. The barn door does not."
            },
            {
              "pinId": "d04-s02",
              "contextLabel": "SET-04 · 1.2 Shutting",
              "text": "If something is in the gap, wait until it has gone. There is no limit to the wait."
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
              "text": "Open: text the yard after three minutes. Give the door name or gate number."
            },
            {
              "pinId": "d04-s04",
              "contextLabel": "SET-04 · 2.2 Texts",
              "text": "In use: something in the gap. Leave the text timer off until the gap clears."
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
              "text": "When the bell rings, all gates unlock, so that people can get out. They lock again when it is switched off."
            },
            {
              "pinId": "d04-s06",
              "contextLabel": "SET-04 · 3.2 Fire bell",
              "text": "A magnet can hold a door open and let go when the bell rings. Not fitted here. The farm has not asked."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d04-v01",
          "contextLabel": "SET-04 · History 1",
          "text": "Version 2, 9 August. Text settings amended after a request from the owner of a very old pony."
        },
        {
          "pinId": "d04-v02",
          "contextLabel": "SET-04 · History 2",
          "text": "Version 1: first fitting."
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
