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
