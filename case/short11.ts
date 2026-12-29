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
