import type { CaseDefinition } from '../src/engine/types';

export const SHORT_11: CaseDefinition = {
  "isShort": true,
  "isFunny": true,
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03"
  ],
  "schedule": {
    "days": [
      "TUESDAY"
    ],
    "slotsPerDay": 2,
    "slotLabels": [
      "MORNING",
      "AFTERNOON"
    ]
  },
  "id": "fettlemere-2027",
  "title": "We Only Moved the Church",
  "clientOrganisation": "Little Tibbering Model Village",
  "clientSector": "Model village, 212 buildings",
  "supplierName": "Fettlemere Ltd",
  "proposedService": "Running the trains, the path gate and the street lamps by computer",
  "dataHeldSummary": "No personal data. One railway, 64 street lamps and the gate where visitors cross the line",
  "contractValueSummary": "£5,400 a year",
  "decisionDeadlineSummary": "Tuesday 12 October 2027, 17:00",
  "briefLeadText": "Fettlemere has run our trains and lamps on trial since August, and I must decide today whether to keep it. Last week we moved the church a little, to let wheelchairs round the green. Since then I have had letters from the Vicar. The Vicar is six inches tall. Edmund, who paints the churchyard, writes for him, and in thirty years neither of them has been wrong. The trains are stopped until I hear from you. Can I sign?",
  "managerName": "Rosamund Thackwray",
  "managerRole": "Keeper of the Village",
  "places": [
    {
      "id": "place-01",
      "name": "Little Tibbering",
      "kindLabel": "MODEL VILLAGE · POPULATION 940",
      "city": "Little Tibbering",
      "summary": "Knee high, well kept and behind a wall.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Fettlemere",
      "kindLabel": "SUPPLIER · 6 PEOPLE",
      "city": "Stockport",
      "summary": "It has a map of the village on a very large screen.",
      "tileAccent": "ultraviolet"
    }
  ],
  "documents": [
    {
      "kind": "diagram",
      "id": "doc-01",
      "code": "PLAN-01",
      "title": "Plan of the Line",
      "subtitle": "Little Tibbering, for the computer",
      "categoryLabel": "PLAN",
      "date": "2 August 2027",
      "author": "Fettlemere Ltd",
      "revisionPin": {
        "pinId": "d01-p01",
        "contextLabel": "PLAN-01 · Title",
        "text": "Plan of the line at Little Tibbering. Drawn by Fettlemere on Monday 2 August 2027. All distances are in inches along the line."
      },
      "isSitePlan": true,
      "viewBoxWidth": 980,
      "viewBoxHeight": 332,
      "zones": [
        {
          "id": "z1",
          "pinId": "d01-p02",
          "contextLabel": "PLAN-01 · Area THE GREEN",
          "label": "THE GREEN",
          "sublabel": "West",
          "x": 16,
          "y": 16,
          "width": 228,
          "height": 300
        },
        {
          "id": "z2",
          "pinId": "d01-p03",
          "contextLabel": "PLAN-01 · Area THE CROSSING",
          "label": "THE CROSSING",
          "sublabel": "Middle",
          "x": 376,
          "y": 16,
          "width": 228,
          "height": 300
        },
        {
          "id": "z3",
          "pinId": "d01-p04",
          "contextLabel": "PLAN-01 · Area THE STATION",
          "label": "THE STATION",
          "sublabel": "East",
          "x": 736,
          "y": 16,
          "width": 228,
          "height": 300
        }
      ],
      "nodes": [
        {
          "id": "n1",
          "pinId": "d01-p05",
          "contextLabel": "PLAN-01 · Box Church",
          "label": "Church",
          "sublabel": "Nought is at the door",
          "nodeType": "data",
          "x": 30,
          "y": 76,
          "width": 200,
          "height": 80
        },
        {
          "id": "n2",
          "pinId": "d01-p06",
          "contextLabel": "PLAN-01 · Box Light sensor",
          "label": "Light sensor",
          "sublabel": "On a post",
          "nodeType": "edge",
          "x": 30,
          "y": 206,
          "width": 200,
          "height": 80
        },
        {
          "id": "n3",
          "pinId": "d01-p07",
          "contextLabel": "PLAN-01 · Box Path gate",
          "label": "Path gate",
          "sublabel": "Starts to shut at 216",
          "nodeType": "edge",
          "x": 390,
          "y": 76,
          "width": 200,
          "height": 80
        },
        {
          "id": "n4",
          "pinId": "d01-p08",
          "contextLabel": "PLAN-01 · Box Visitors’ path",
          "label": "Visitors’ path",
          "sublabel": "Crosses at 240",
          "nodeType": "client",
          "x": 390,
          "y": 206,
          "width": 200,
          "height": 80
        },
        {
          "id": "n5",
          "pinId": "d01-p09",
          "contextLabel": "PLAN-01 · Box Platform",
          "label": "Platform",
          "sublabel": "Trains stop at 360",
          "nodeType": "compute",
          "x": 750,
          "y": 76,
          "width": 200,
          "height": 80
        },
        {
          "id": "n6",
          "pinId": "d01-p10",
          "contextLabel": "PLAN-01 · Box Duck pond",
          "label": "Duck pond",
          "sublabel": "Begins at 370",
          "nodeType": "external",
          "x": 750,
          "y": 206,
          "width": 200,
          "height": 80
        }
      ],
      "edges": [
        {
          "id": "e1",
          "pinId": "d01-p11",
          "contextLabel": "PLAN-01 · Arrow The line",
          "fromNodeId": "n1",
          "toNodeId": "n3",
          "label": "The line",
          "protocol": "Trains go east"
        },
        {
          "id": "e2",
          "pinId": "d01-p12",
          "contextLabel": "PLAN-01 · Arrow The last stretch",
          "fromNodeId": "n3",
          "toNodeId": "n5",
          "label": "The last stretch",
          "protocol": "Still east"
        }
      ],
      "notes": [
        {
          "pinId": "d01-p13",
          "contextLabel": "PLAN-01 · Note 1",
          "text": "We put nought at the church door, because a church stays where it is."
        },
        {
          "pinId": "d01-p14",
          "contextLabel": "PLAN-01 · Note 2",
          "text": "One inch here is one foot to the people who live there."
        },
        {
          "pinId": "d01-p15",
          "contextLabel": "PLAN-01 · Note 3",
          "text": "The gate needs 20 inches of warning if it is to be shut before the train reaches the path."
        },
        {
          "pinId": "d01-p16",
          "contextLabel": "PLAN-01 · Note 4",
          "text": "The lamps come on when the light sensor is in the dark. Please do not put anything on the post."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-02",
      "code": "NOTES-02",
      "title": "Update Notes",
      "subtitle": "Little Tibbering, August to October",
      "categoryLabel": "UPDATE NOTES",
      "date": "4 October 2027",
      "author": "Fettlemere Ltd",
      "headerNotePin": {
        "pinId": "d02-head",
        "contextLabel": "NOTES-02 · Heading",
        "text": "We test every update on the whole village before it goes in. Updates go in after you close at five. We keep the old version, and it can be back in four minutes."
      },
      "columns": [
        "Update",
        "When",
        "What we did",
        "What we tested"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d02-w01-c1",
              "contextLabel": "NOTES-02 · Row 01 Update",
              "text": "21"
            },
            {
              "pinId": "d02-w01-c2",
              "contextLabel": "NOTES-02 · Row 01 When",
              "text": "Mon 30 August, 18:00"
            },
            {
              "pinId": "d02-w01-c3",
              "contextLabel": "NOTES-02 · Row 01 What we did",
              "text": "Added a train at 16:15."
            },
            {
              "pinId": "d02-w01-c4",
              "contextLabel": "NOTES-02 · Row 01 What we tested",
              "text": "Every train, lamp and gate. Two hours."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d02-w02-c1",
              "contextLabel": "NOTES-02 · Row 02 Update",
              "text": "22"
            },
            {
              "pinId": "d02-w02-c2",
              "contextLabel": "NOTES-02 · Row 02 When",
              "text": "Mon 13 September, 18:00"
            },
            {
              "pinId": "d02-w02-c3",
              "contextLabel": "NOTES-02 · Row 02 What we did",
              "text": "Made the bakery window warmer."
            },
            {
              "pinId": "d02-w02-c4",
              "contextLabel": "NOTES-02 · Row 02 What we tested",
              "text": "Bakery window. It went green."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d02-w03-c1",
              "contextLabel": "NOTES-02 · Row 03 Update",
              "text": "23"
            },
            {
              "pinId": "d02-w03-c2",
              "contextLabel": "NOTES-02 · Row 03 When",
              "text": "Mon 13 September, 18:20"
            },
            {
              "pinId": "d02-w03-c3",
              "contextLabel": "NOTES-02 · Row 03 What we did",
              "text": "Put the old bakery window back. Four minutes."
            },
            {
              "pinId": "d02-w03-c4",
              "contextLabel": "NOTES-02 · Row 03 What we tested",
              "text": "Bakery window. Not green."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d02-w04-c1",
              "contextLabel": "NOTES-02 · Row 04 Update",
              "text": "24"
            },
            {
              "pinId": "d02-w04-c2",
              "contextLabel": "NOTES-02 · Row 04 When",
              "text": "Mon 4 October, 18:05"
            },
            {
              "pinId": "d02-w04-c3",
              "contextLabel": "NOTES-02 · Row 04 What we did",
              "text": "Moved the church 16 inches east on the map."
            },
            {
              "pinId": "d02-w04-c4",
              "contextLabel": "NOTES-02 · Row 04 What we tested",
              "text": "Church. Looks very well there."
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-03",
      "code": "MAIL-03",
      "title": "Letters from the Vicar",
      "subtitle": "Little Tibbering and Fettlemere",
      "categoryLabel": "LETTERS",
      "date": "8 October 2027",
      "author": "Rosamund Thackwray",
      "messages": [
        {
          "messageId": "m01",
          "from": "The Vicar of Little Tibbering",
          "to": "Kit Ormesher, Fettlemere",
          "sentAt": "6 October 2027, 17:40",
          "subject": "The 10:15",
          "headerPin": {
            "pinId": "d03-m01-h",
            "contextLabel": "MAIL-03 · Email 1 Heading",
            "text": "The Vicar of Little Tibbering to Kit Ormesher, Fettlemere, 6 October 2027, 17:40. Subject: The 10:15"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m01-p01",
              "contextLabel": "MAIL-03 · Email 1, Paragraph 1",
              "text": "Since yesterday the 10:15 has stopped sixteen feet beyond the platform, with its nose over the duck pond. My parishioners cannot swim. They are made of resin."
            },
            {
              "pinId": "d03-m01-p02",
              "contextLabel": "MAIL-03 · Email 1, Paragraph 2",
              "text": "I must also report that night fell at noon yesterday. Every lamp in the village came on. Ten minutes later it was day again."
            }
          ],
          "signature": "The Reverend Septimus Twelvetrees"
        },
        {
          "messageId": "m02",
          "from": "Kit Ormesher, Fettlemere",
          "to": "The Vicar of Little Tibbering",
          "sentAt": "7 October 2027, 09:15",
          "subject": "RE: The 10:15",
          "headerPin": {
            "pinId": "d03-m02-h",
            "contextLabel": "MAIL-03 · Email 2 Heading",
            "text": "Kit Ormesher, Fettlemere to The Vicar of Little Tibbering, 7 October 2027, 09:15. Subject: RE: The 10:15"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m02-p01",
              "contextLabel": "MAIL-03 · Email 2, Paragraph 1",
              "text": "Dear Vicar, thank you for writing. We only moved the church. Nothing else was changed, so the trains should be just as they were."
            },
            {
              "pinId": "d03-m02-p02",
              "contextLabel": "MAIL-03 · Email 2, Paragraph 2",
              "text": "My screen says that the 10:15 stops at 360 inches, which is right. Could it be leaves on the line?"
            }
          ],
          "signature": "Kit Ormesher"
        },
        {
          "messageId": "m03",
          "from": "The Vicar of Little Tibbering",
          "to": "Kit Ormesher, Fettlemere",
          "sentAt": "8 October 2027, 17:50",
          "subject": "RE: The 10:15",
          "headerPin": {
            "pinId": "d03-m03-h",
            "contextLabel": "MAIL-03 · Email 3 Heading",
            "text": "The Vicar of Little Tibbering to Kit Ormesher, Fettlemere, 8 October 2027, 17:50. Subject: RE: The 10:15"
          },
          "bodyParagraphs": [
            {
              "pinId": "d03-m03-p01",
              "contextLabel": "MAIL-03 · Email 3, Paragraph 1",
              "text": "It is not leaves. I have had the line swept, and I have watched every train for two days. It is always sixteen feet. It is never fifteen."
            },
            {
              "pinId": "d03-m03-p02",
              "contextLabel": "MAIL-03 · Email 3, Paragraph 2",
              "text": "This afternoon a small giant, aged about four, was on the path when the train arrived. The gate was only half way down. It used to be shut in good time. Her grandmother was very quick."
            },
            {
              "pinId": "d03-m03-p03",
              "contextLabel": "MAIL-03 · Email 3, Paragraph 3",
              "text": "I would come and show you myself, but I am six inches tall and there is a wall."
            }
          ],
          "signature": "The Reverend Septimus Twelvetrees"
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-04",
      "code": "LOG-04",
      "title": "Train Record",
      "subtitle": "Little Tibbering, 4 to 8 October",
      "categoryLabel": "SYSTEM LOG",
      "date": "8 October 2027",
      "author": "Fettlemere Ltd",
      "systemName": "Fettlemere village computer",
      "queryWindowPin": {
        "pinId": "d04-qw",
        "contextLabel": "LOG-04 · What This Covers",
        "text": "Some of what the computer did from Monday 4 to Friday 8 October 2027. Distances come from the map. “OK” means that the train or gate did what the map says."
      },
      "entries": [
        {
          "pinId": "d04-e01",
          "contextLabel": "LOG-04 · Row 01",
          "timestamp": "Mon 4 Oct, 10:15",
          "actor": "train",
          "sourceIp": "local",
          "action": "STOP",
          "target": "Platform",
          "outcome": "OK",
          "detail": "360 inches from the church door."
        },
        {
          "pinId": "d04-e02",
          "contextLabel": "LOG-04 · Row 02",
          "timestamp": "Mon 4 Oct, 14:14",
          "actor": "gate",
          "sourceIp": "local",
          "action": "SHUT",
          "target": "Path gate",
          "outcome": "OK",
          "detail": "Started at 216 inches from the church door."
        },
        {
          "pinId": "d04-e03",
          "contextLabel": "LOG-04 · Row 03",
          "timestamp": "Mon 4 Oct, 18:05",
          "actor": "k.ormesher",
          "sourceIp": "192.0.2.18",
          "action": "UPDATE 24",
          "target": "Map",
          "outcome": "DONE",
          "detail": "Church moved 16 inches east."
        },
        {
          "pinId": "d04-e04",
          "contextLabel": "LOG-04 · Row 04",
          "timestamp": "Tue 5 Oct, 10:15",
          "actor": "train",
          "sourceIp": "local",
          "action": "STOP",
          "target": "Platform",
          "outcome": "OK",
          "detail": "360 inches from the church door."
        },
        {
          "pinId": "d04-e05",
          "contextLabel": "LOG-04 · Row 05",
          "timestamp": "Tue 5 Oct, 12:00",
          "actor": "sensor",
          "sourceIp": "local",
          "action": "LAMPS ON",
          "target": "All 64",
          "outcome": "OK",
          "detail": "Sensor in the dark."
        },
        {
          "pinId": "d04-e06",
          "contextLabel": "LOG-04 · Row 06",
          "timestamp": "Tue 5 Oct, 12:10",
          "actor": "sensor",
          "sourceIp": "local",
          "action": "LAMPS OFF",
          "target": "All 64",
          "outcome": "OK",
          "detail": "Sensor in the light."
        },
        {
          "pinId": "d04-e07",
          "contextLabel": "LOG-04 · Row 07",
          "timestamp": "Fri 8 Oct, 10:15",
          "actor": "train",
          "sourceIp": "local",
          "action": "STOP",
          "target": "Platform",
          "outcome": "OK",
          "detail": "360 inches from the church door."
        },
        {
          "pinId": "d04-e08",
          "contextLabel": "LOG-04 · Row 08",
          "timestamp": "Fri 8 Oct, 14:14",
          "actor": "gate",
          "sourceIp": "local",
          "action": "SHUT",
          "target": "Path gate",
          "outcome": "OK",
          "detail": "Started at 216 inches from the church door."
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-05",
      "code": "BOOK-05",
      "title": "Keeper’s Day Book",
      "subtitle": "Little Tibbering, one week",
      "categoryLabel": "DAY BOOK",
      "date": "9 October 2027",
      "author": "Rosamund Thackwray",
      "meetingLocation": "The shed behind the station",
      "attendeesPin": {
        "pinId": "d05-who",
        "contextLabel": "BOOK-05 · Present",
        "text": "Kept by Rosamund Thackwray, with help from Edmund."
      },
      "agendaItems": [
        {
          "heading": "Monday 4 October",
          "entries": [
            {
              "pinId": "d05-n01",
              "contextLabel": "BOOK-05 · Monday 4 October, Line 1",
              "text": "Moved the church sixteen inches towards the station. Told Fettlemere, so that its map would match."
            }
          ]
        },
        {
          "heading": "Tuesday 5 October",
          "entries": [
            {
              "pinId": "d05-n02",
              "contextLabel": "BOOK-05 · Tuesday 5 October, Line 1",
              "text": "Noon. A gentleman hung his hat on the post by the green. All the lamps came on. He took it off again at ten past, and said that it was a lovely effect."
            }
          ]
        },
        {
          "heading": "Thursday 7 October",
          "entries": [
            {
              "pinId": "d05-n03",
              "contextLabel": "BOOK-05 · Thursday 7 October, Line 1",
              "text": "Took a tape to the line. The platform, the path and the pond are where they always were. The train is not."
            }
          ]
        },
        {
          "heading": "Friday 8 October",
          "entries": [
            {
              "pinId": "d05-n04",
              "contextLabel": "BOOK-05 · Friday 8 October, Line 1",
              "text": "Gate late again. The engine is slow, but it weighs as much as I do."
            },
            {
              "pinId": "d05-n05",
              "contextLabel": "BOOK-05 · Friday 8 October, Line 2",
              "text": "I have stopped the trains until somebody can tell me why."
            }
          ]
        },
        {
          "heading": "Saturday 9 October",
          "entries": [
            {
              "pinId": "d05-n06",
              "contextLabel": "BOOK-05 · Saturday 9 October, Line 1",
              "text": "No trains. The Vicar says that it is very quiet."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-a01",
          "contextLabel": "BOOK-05 · Action 1",
          "text": "Ask Fettlemere to come and look at the village, and not at the map."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Record of trains and lamps",
      "providerName": "Fettlemere Ltd",
      "description": "What the computer says it did in the week of 4 October.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Keeper’s own book",
      "providerName": "Little Tibbering Model Village, the shed",
      "description": "What Rosamund Thackwray and Edmund saw and did in the same week.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Kit Ormesher",
      "role": "Map and Trains",
      "organisation": "Fettlemere Ltd",
      "location": "By video, in front of the map",
      "tileAccent": "amber",
      "portraitVariant": 1,
      "bio": "Looks after the maps for eleven small railways.",
      "openingLine": "Is this about the Vicar? I have kept all his letters. Nobody else writes to us.",
      "defaultPinReaction": "I would have to find that on the map.",
      "ownWork": {
        "sourceOrPinIds": [
          "d03-m02-h",
          "d03-m02-p01",
          "d03-m02-p02"
        ],
        "reaction": "I wrote that. I have nothing to add to it."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What did you change on 4 October?",
          "response": "We only moved the church. It was one number, and I changed it in under a minute. I thought that it was the neatest update we had ever done.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Kit Ormesher on the Update"
        },
        {
          "id": "p01-q02",
          "prompt": "How do you decide how much to test?",
          "response": "By the size of the job. A new train is a big job, so we run the whole village, and that is two hours. A church does not do anything. I looked to see that it was there, and it was.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Kit Ormesher on Testing"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d01-p13",
            "d01-p05",
            "d03-m01-p01",
            "d03-m03-p01",
            "d03-m03-p02",
            "d05-n03",
            "d02-w04-c3",
            "d02-w04-c4",
            "d01-p07",
            "d01-p09",
            "d01-p15",
            "d04-e04",
            "d04-e07",
            "d04-e08"
          ],
          "reaction": "Sixteen inches. Sixteen feet. Nought is the church door, and I moved the door. Oh dear. Please tell the Vicar that he was right.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Kit Ormesher shown the Sixteen Feet"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d03-m01-p02",
            "d04-e05",
            "d04-e06",
            "d05-n02",
            "d01-p16"
          ],
          "reaction": "That will be a hat. We get about one a month. The sensor is in the dark, so it thinks that it is night. I would not change it.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Kit Ormesher shown the Lamps at Noon"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d02-head",
            "d02-w01-c4"
          ],
          "reaction": "We did that for the new train. It takes two hours, so I keep it for the big jobs. I had not thought of the church as one.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Kit Ormesher shown the Promise about Testing"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that it tests every update on the whole village."
      },
      {
        "id": "c-02",
        "text": "The supplier says that the lamps come on when the sensor is in the dark."
      },
      {
        "id": "c-03",
        "text": "The supplier says that the old version can be back in four minutes."
      },
      {
        "id": "c-04",
        "text": "The supplier says that updates go in after closing time."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Leaves on the line made the trains slide past the platform."
      },
      {
        "id": "e-02",
        "text": "Moving one building put the trains and the gate out, and nobody ran them to see."
      },
      {
        "id": "e-03",
        "text": "Nobody at the village had asked for the church to be moved."
      },
      {
        "id": "e-04",
        "text": "Street lamps came on in daylight because of a fault in an update."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A bad update could be there for good, because the old version is gone."
      },
      {
        "id": "m-02",
        "text": "A small update could bring a train to the path before the gate is shut."
      },
      {
        "id": "m-03",
        "text": "People could be left in the dark on their way out."
      },
      {
        "id": "m-04",
        "text": "Work on the computer could stop the trains while visitors are watching."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A new light sensor is fitted, and we watch it for a week, before we sign."
    },
    {
      "id": "k-02",
      "text": "After every update, we and Fettlemere watch each train and the gate go round once, before any visitor comes in."
    },
    {
      "id": "k-03",
      "text": "Each update note lists everything that is measured from the thing that moved, and we check the list against the plan before the update goes in."
    },
    {
      "id": "k-04",
      "text": "Fettlemere takes more care with small updates, and tests them as much as they need."
    },
    {
      "id": "k-05",
      "text": "The old map goes back tonight, and we check every stop and the gate with a tape before the trains run again."
    },
    {
      "id": "k-06",
      "text": "Updates go in only after closing time, starting on the day that we sign."
    }
  ],
  "encodedSolution": "dd1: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"
};
