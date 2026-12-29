import type { CaseDefinition } from '../src/engine/types';

export const SHORT_11: CaseDefinition = {
  "isShort": true,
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
              "text": "Church. Spire clear of the village name."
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
              "text": "This afternoon a small giant, aged about four, was on the path when the train arrived. The gate was only halfway down. It used to be shut in good time. Her grandmother was very quick."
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
      "sourceHeading": "From",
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
              "text": "Moved the church sixteen inches towards the station. Wheelchair round the green in one go, no reversing. Told Fettlemere to bring the map up to date."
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
              "text": "No trains. Edmund got all the way round the churchyard with his brush before lunch. The Vicar says that it is very quiet."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-a01",
          "contextLabel": "BOOK-05 · Action 1",
          "text": "Ask Fettlemere to come down. Leave a pass at the kiosk."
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
      "look": { "skin": 2, "hair": "curls", "tone": "auburn", "top": "jumper", "colour": "navy", "specs": "round" },
      "bio": "Looks after the maps for eleven small railways.",
      "openingLine": "Is this about the Vicar? I have kept all his letters. Nobody else writes to us.",
      "defaultPinReaction": "I would have to find that on the map.",
      "ownWork": {
        "sourceOrPinIds": [
          "d03-m02-h",
          "d03-m02-p01",
          "d03-m02-p02"
        ],
        "reaction": "Yes, that’s mine. I keep my replies with his letters."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What did you change on 4 October?",
          "response": "We only moved the church. One number, under a minute. It took me most of a morning to draw it in the first place. I even put the hands on the clock.",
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
            "d04-e08",
            "d04-e03",
            "d05-n01",
            "d05-n04"
          ],
          "reaction": "Sixteen inches. His sixteen feet. Let me go back to the church. That’s my nought on the church door. Oh. I moved it. I owe the Vicar a letter.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Kit Ormesher shown the Sixteen Feet",
          "early": {
            "questionId": "p01-q01",
            "reaction": "Would you like to see the pond? I had three ducks on it to start with. The Vicar wrote to say that one of them was a visitor.",
            "reactionPinId": "p01-r01-pin2",
            "reactionContextLabel": "INT · Kit Ormesher shown the Railway"
          }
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
          "reaction": "I did the full two hours for the new train. I keep that for the big jobs. If you’d asked me to list the working parts of a church, I’d have put the clock.",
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
