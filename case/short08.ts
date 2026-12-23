import type { CaseDefinition } from '../src/engine/types';

export const SHORT_08: CaseDefinition = {
  "isShort": true,
  "isFunny": true,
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
              "text": "Text the yard when a door or gate has been open for three minutes."
            },
            {
              "pinId": "d04-s04",
              "contextLabel": "SET-04 · 2.2 Texts",
              "text": "While it waits for something in the gap, a door counts as in use. No text is sent."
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
          "text": "Version 2: no more texts about something in the gap, after a customer with a very old pony."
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
              "text": "Text about Gate 2. Went and shut it."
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
              "text": "Gerald to his place."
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
      "tileAccent": "coral",
      "portraitVariant": 2,
      "bio": "Carries the trays, and holds the telephone that gets the texts.",
      "openingLine": "Mind his left side. He is not unkind, but he leans.",
      "defaultPinReaction": "I could not say. I do scones, and I do llamas.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What does Gerald do all morning?",
          "response": "He stands. That is his gift. The others wander off, but Gerald will stand anywhere for a bucket. I would get to the door with a tray in each hand, and it would have just shut. It will not shut on him. The man who fitted it said that it would wait for him all day.",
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
          "triggerPinIds": [
            "d03-w01-c3",
            "d03-w03-c3",
            "d03-w05-c3",
            "d03-w06-c3",
            "d01-m01-p02",
            "d01-m01-p01"
          ],
          "reaction": "The fire lady did say. But the trays still have to get through, and I thought that the door would text if it mattered. It never did. I would have asked for something better than Gerald.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Digby Sallowfield shown the Barn Door"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-w04-c1",
            "d03-w04-c2",
            "d03-w04-c3",
            "d03-w04-c4"
          ],
          "reaction": "That was me. I press the button for the fire bell every Tuesday at eleven, and the gates let go so that nobody is shut in. They lock again when I switch it off.",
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
