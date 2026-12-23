import type { CaseDefinition } from '../src/engine/types';

export const CASE_12: CaseDefinition = {
  "id": "long-patience-leadsman-2028",
  "title": "The Long Patience",
  "clientOrganisation": "Ulsay Cable Society",
  "clientSector": "Island telephone cable, owned by its members",
  "supplierName": "Sheercleat Systems Ltd",
  "proposedService": "Leadsman: cable book, joint records, break-finding and a night guard over the cable",
  "dataHeldSummary": "Every joint and metre of cable, the tracks of passing vessels, and lines about the crew of 24",
  "contractValueSummary": "£96,000 over three years",
  "decisionDeadlineSummary": "Friday 3 March 2028, 12:00 (5 working days · 15 slots)",
  "briefLeadText": "Four islands have been without their cable since 10 February. The ship that mends it is alongside at Port Brannoch, loading, and sails on Friday. Her chief jointer has a birthday tomorrow and retires at the end of the week. Her captain used to be married to the operations manager. A skipper has been accused of breaking the cable and says that he did not. The cook would like to know who is ordering things in her name.",
  "managerName": "Dorcas Inkpen",
  "managerRole": "Chair of the Society",
  "schedule": {
    "days": [
      "MONDAY",
      "TUESDAY",
      "WEDNESDAY",
      "THURSDAY",
      "FRIDAY"
    ],
    "slotsPerDay": 3,
    "slotLabels": [
      "08:00 FORENOON",
      "13:00 AFTERNOON",
      "18:00 DOG WATCH"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "C.S. Long Patience",
      "kindLabel": "CABLE SHIP · BUILT 1991",
      "city": "Port Brannoch",
      "summary": "Seventy-one metres of ship with three round tanks in her. Smells of tar and buns.",
      "tileAccent": "amber"
    },
    {
      "id": "place-02",
      "name": "The exchange",
      "kindLabel": "ONE CLOCK · ONE SHOP",
      "city": "South Ulsay",
      "summary": "The end of the cable. The clock on the wall has stopped and nobody may touch it.",
      "tileAccent": "mint"
    },
    {
      "id": "place-03",
      "name": "Cowl Sound",
      "kindLabel": "SHELTER, OF A KIND",
      "city": "Between the islands",
      "summary": "A strip of dark water under a very tall cliff.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-04",
      "name": "Sheercleat",
      "kindLabel": "SUPPLIER",
      "city": "Ipswich",
      "summary": "Second floor, over a sailmaker. All the working is done here.",
      "tileAccent": "coral"
    }
  ],
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03",
    "doc-04",
    "doc-05",
    "doc-06",
    "doc-07",
    "doc-08",
    "doc-09",
    "doc-10"
  ],
  "documents": [
    {
      "id": "doc-01",
      "kind": "brief",
      "code": "MEMO-01",
      "title": "Before She Sails",
      "subtitle": "Please read this first",
      "categoryLabel": "INTERNAL MEMO",
      "date": "28 Feb 2028",
      "author": "Dorcas Inkpen",
      "fromRole": "Dorcas Inkpen, Chair of the Society",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Sheercleat Systems Ltd, Ipswich"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Leadsman: cable book, joint records, break-finding and the night guard"
          }
        },
        {
          "label": "Value",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Value",
            "text": "£96,000 over three years"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 3 March 2028, 12:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · Who we are",
          "text": "The Ulsay Cable Society was formed in 1921, when the Post Office said that four islands were not worth a telephone cable. Everybody with a line is a member and has one vote. Some have moved to the mainland and kept the vote. We have 2,140 members and one ship."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The break",
          "text": "Our cable to the Ulsays, which carries every telephone call and all the internet, broke in the early hours of Thursday 10 February. The islands have been on a radio link since then. It carries forty calls at a time for 1,870 people. The clinic has first turn."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · The ship",
          "text": "The Long Patience has been alongside at Port Brannoch waiting for new cable from the factory. It began to come aboard on Saturday. She is loading until Friday and sails that evening at 18:00. To mend a cable she hooks both broken ends off the seabed, joins new cable to one, lays it across the gap and joins it to the other."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The proposal",
          "text": "Leadsman has been on trial aboard since September. It says where a break is, how much cable is in the tanks, who made each joint and whether the joint is sound. At night its guard desk watches for vessels over our cable. If we sign on Friday, the paper books are closed and Leadsman becomes the only record."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · The night of the ninth",
          "text": "The ship was at sea that night, sheltering from the gale in Cowl Sound. The office could not raise her. Sheercleat has told us which boat it holds responsible for the break, and the skipper has written to me. I have known him since he was six."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Memo · Wilf",
          "text": "Wilf Cattermoss, who has joined cable for us since 1987, retires on Friday at noon. Tomorrow is his birthday. There is a plan, and you are asked not to mention it in front of him."
        },
        {
          "pinId": "d01-p11",
          "contextLabel": "Memo · What I need",
          "text": "Tell me whether we can rely on what Leadsman says, and what it says about people. The captain and the operations manager were married for nineteen years and now write to each other as if through solicitors. You will get two accounts of most things."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Leadsman",
      "subtitle": "Answers from Sheercleat Systems Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "18 Feb 2028",
      "author": "Crispian Yaxley",
      "respondentOrg": "Sheercleat Systems Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Crispian Yaxley, customer director, 18 February 2028. Every answer describes Leadsman as it is fitted in the Long Patience."
      },
      "rows": [
        {
          "rowId": "q-01",
          "refCode": "BRK-01",
          "domain": "Finding a break",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · BRK-01 question",
            "text": "How near does Leadsman come to the place of a break?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · BRK-01 response",
            "text": "Within 100 metres."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · BRK-01 notes",
            "text": "We send a flash of light down the glass in the cable and time the echo. The distance follows from the time."
          }
        },
        {
          "rowId": "q-02",
          "refCode": "TNK-01",
          "domain": "Cable tanks",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · TNK-01 question",
            "text": "How do you know how much cable is in the tanks?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · TNK-01 response",
            "text": "Every metre is counted as it comes aboard, to one part in a thousand."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · TNK-01 notes",
            "text": "The cable turns a wheel and the wheel is certified. Nobody need stand in the tank with a clicker."
          }
        },
        {
          "rowId": "q-03",
          "refCode": "JNT-01",
          "domain": "Joints",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · JNT-01 question",
            "text": "Does the record show who made a joint?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · JNT-01 response",
            "text": "Yes. Every joint carries the name of the person who made it."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · JNT-01 notes",
            "text": "The jointing-room unit will not open a record without a crew card."
          }
        },
        {
          "rowId": "q-04",
          "refCode": "JNT-02",
          "domain": "Joints",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · JNT-02 question",
            "text": "Who decides that a joint is sound?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · JNT-02 response",
            "text": "A machine measures every bubble in the X-ray picture and fails any joint over the ship’s own limit."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · JNT-02 notes",
            "text": "Four seconds a picture. The reader has seen more than a million."
          }
        },
        {
          "rowId": "q-05",
          "refCode": "JNT-03",
          "domain": "Joints",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · JNT-03 question",
            "text": "Will we be able to look up a joint in twenty years’ time?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · JNT-03 response",
            "text": "Yes. Each record is printed when it is closed, and the sheet is kept aboard for the life of the cable."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · JNT-03 notes",
            "text": "Our own copy is held for 90 days."
          }
        },
        {
          "rowId": "q-06",
          "refCode": "JNT-04",
          "domain": "Joints",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · JNT-04 question",
            "text": "Can a joint record be altered afterwards?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · JNT-04 response",
            "text": "No. Once a record is closed nobody can change it."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · JNT-04 notes",
            "text": "A mistake is put right by a second record beside the first."
          }
        },
        {
          "rowId": "q-07",
          "refCode": "GRD-01",
          "domain": "Night guard",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · GRD-01 question",
            "text": "What does the guard desk tell us about?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · GRD-01 response",
            "text": "Every vessel that comes within half a mile of the cable."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · GRD-01 notes",
            "text": "Vessels are called by radio inside five minutes. You have the sheet by breakfast."
          }
        },
        {
          "rowId": "q-08",
          "refCode": "VOI-01",
          "domain": "Voice units",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · VOI-01 question",
            "text": "Do the units in the ship listen to the crew?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · VOI-01 response",
            "text": "Only when somebody presses the button and speaks to them."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · VOI-01 notes",
            "text": "What the crew say to one another is their own business."
          }
        },
        {
          "rowId": "q-09",
          "refCode": "SEA-01",
          "domain": "At sea",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · SEA-01 question",
            "text": "Does Leadsman work wherever the ship works?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · SEA-01 response",
            "text": "Yes. If the satellite link drops, it is back in a few minutes."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · SEA-01 notes",
            "text": "Our people in Ipswich stay with the ship by link for the whole of a repair."
          }
        },
        {
          "rowId": "q-10",
          "refCode": "HLP-01",
          "domain": "Remote help",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · HLP-01 question",
            "text": "Can you take over the ship’s screens from the shore?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · HLP-01 response",
            "text": "Only while the key is turned on the bridge."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · HLP-01 notes",
            "text": "The officer of the watch turns it, and turns it back."
          }
        },
        {
          "rowId": "q-11",
          "refCode": "OWN-01",
          "domain": "Ownership",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · OWN-01 question",
            "text": "Who owns you?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · OWN-01 response",
            "text": "Haverstrand Marine AS of Norway owns 60 per cent. It takes no part in the guard."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · OWN-01 notes",
            "text": "It runs workboats, mostly to fish farms."
          }
        },
        {
          "rowId": "q-12",
          "refCode": "EXI-01",
          "domain": "Leaving",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · EXI-01 question",
            "text": "Can we leave?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · EXI-01 response",
            "text": "Yes, on 30 days’ notice, with all your data in plain files."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · EXI-01 notes",
            "text": "In the first three months there is no charge."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "diagram",
      "code": "PLAN-03",
      "title": "What Talks to What",
      "subtitle": "Leadsman in the Long Patience",
      "categoryLabel": "SYSTEM PLAN",
      "date": "14 Jan 2028",
      "author": "Bettina Frayling",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "Leadsman for the Ulsay Cable Society. Drawn by B. Frayling, 14 January 2028."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 552,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone LONG PATIENCE",
          "label": "LONG PATIENCE",
          "sublabel": "On board",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 512
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone LEADSMAN",
          "label": "LEADSMAN",
          "sublabel": "Ipswich",
          "x": 372,
          "y": 20,
          "width": 232,
          "height": 512
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Plan · Zone OUTSIDE",
          "label": "OUTSIDE",
          "sublabel": "Everyone else",
          "x": 742,
          "y": 20,
          "width": 222,
          "height": 512
        }
      ],
      "nodes": [
        {
          "id": "n-a1",
          "pinId": "d03-p05",
          "contextLabel": "Plan · Box Jointing-room unit",
          "label": "Jointing-room unit",
          "sublabel": "Card, voice, camera",
          "nodeType": "client",
          "x": 30,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a2",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Mess unit",
          "label": "Mess unit",
          "sublabel": "Voice, 10.60.1.22",
          "nodeType": "client",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a3",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Counter wheel",
          "label": "Counter wheel",
          "sublabel": "10.60.1.31",
          "nodeType": "client",
          "x": 30,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a4",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box Bridge screen",
          "label": "Bridge screen",
          "sublabel": "Voice, key",
          "nodeType": "client",
          "x": 30,
          "y": 348,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a5",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Satellite dish",
          "label": "Satellite dish",
          "sublabel": "Top of the mast",
          "nodeType": "edge",
          "x": 30,
          "y": 440,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-b1",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box Joint store",
          "label": "Joint store",
          "sublabel": "10.72.0.10",
          "nodeType": "data",
          "x": 386,
          "y": 72,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b2",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box Voice desk",
          "label": "Voice desk",
          "sublabel": "10.72.0.12",
          "nodeType": "compute",
          "x": 386,
          "y": 164,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b3",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box Cable book",
          "label": "Cable book",
          "sublabel": "10.72.0.14",
          "nodeType": "data",
          "x": 386,
          "y": 256,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b4",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box Guard desk",
          "label": "Guard desk",
          "sublabel": "10.72.0.16",
          "nodeType": "ops",
          "x": 386,
          "y": 348,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b5",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box Shore gateway",
          "label": "Shore gateway",
          "sublabel": "198.51.100.24",
          "nodeType": "edge",
          "x": 386,
          "y": 440,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-c1",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Pipewright Imaging",
          "label": "Pipewright Imaging",
          "sublabel": "X-ray reader",
          "nodeType": "external",
          "x": 756,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c2",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Society office",
          "label": "Society office",
          "sublabel": "Stores, crew page",
          "nodeType": "client",
          "x": 756,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c4",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Box Passing vessels",
          "label": "Passing vessels",
          "sublabel": "Radio and tracks",
          "nodeType": "external",
          "x": 756,
          "y": 348,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c5",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Box Brannoch Sands hut",
          "label": "Brannoch Sands hut",
          "sublabel": "Mainland cable end",
          "nodeType": "client",
          "x": 756,
          "y": 440,
          "width": 194,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Link Joint records",
          "fromNodeId": "n-a1",
          "toNodeId": "n-b1",
          "label": "Joint records",
          "protocol": "Encrypted"
        },
        {
          "id": "e-02",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Link Speech",
          "fromNodeId": "n-a2",
          "toNodeId": "n-b2",
          "label": "Speech",
          "protocol": "Encrypted"
        },
        {
          "id": "e-03",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Link Metres",
          "fromNodeId": "n-a3",
          "toNodeId": "n-b3",
          "label": "Metres",
          "protocol": "Encrypted"
        },
        {
          "id": "e-04",
          "pinId": "d03-p22",
          "contextLabel": "Plan · Link Ship’s position",
          "fromNodeId": "n-a4",
          "toNodeId": "n-b4",
          "label": "Ship’s position",
          "protocol": "Encrypted"
        },
        {
          "id": "e-05",
          "pinId": "d03-p23",
          "contextLabel": "Plan · Link All traffic",
          "fromNodeId": "n-a5",
          "toNodeId": "n-b5",
          "label": "All traffic",
          "protocol": "Satellite"
        },
        {
          "id": "e-06",
          "pinId": "d03-p24",
          "contextLabel": "Plan · Link Pictures",
          "fromNodeId": "n-b1",
          "toNodeId": "n-c1",
          "label": "Pictures",
          "protocol": "Encrypted"
        },
        {
          "id": "e-07",
          "pinId": "d03-p25",
          "contextLabel": "Plan · Link Written lines",
          "fromNodeId": "n-b2",
          "toNodeId": "n-c2",
          "label": "Written lines",
          "protocol": "Encrypted"
        },
        {
          "id": "e-08",
          "pinId": "d03-p26",
          "contextLabel": "Plan · Link Calls",
          "fromNodeId": "n-b4",
          "toNodeId": "n-c4",
          "label": "Calls",
          "protocol": "Radio"
        },
        {
          "id": "e-09",
          "pinId": "d03-p27",
          "contextLabel": "Plan · Link Light test",
          "fromNodeId": "n-b5",
          "toNodeId": "n-c5",
          "label": "Light test",
          "protocol": "02:00 daily"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p28",
          "contextLabel": "Plan · Note on working",
          "text": "All the working is done in Ipswich. The screens aboard show the answers."
        },
        {
          "pinId": "d03-p29",
          "contextLabel": "Plan · Note on the dish",
          "text": "Everything from the ship goes through the dish."
        },
        {
          "pinId": "d03-p30",
          "contextLabel": "Plan · Note on the mess",
          "text": "The mess unit was asked for by the office, for stores."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "log",
      "code": "GUARD-04",
      "title": "Guard Sheet, 9 to 10 February",
      "subtitle": "One night on the cable",
      "categoryLabel": "NIGHT SHEET",
      "date": "10 Feb 2028",
      "author": "Leadsman guard desk",
      "systemName": "Leadsman guard desk, 10.72.0.16",
      "queryWindowPin": {
        "pinId": "d04-p01",
        "contextLabel": "Guard · Range",
        "text": "Wednesday 9 February 22:00 to Thursday 10 February 07:00. All times GMT. Kilometres are counted along the cable from the hut at Brannoch Sands. Tracks received within half a mile: 4. Tracks shown: 3."
      },
      "entries": [
        {
          "pinId": "d04-p02",
          "contextLabel": "Guard · Line 01",
          "timestamp": "9 Feb 23:12",
          "actor": "ELSPETH ROWAN",
          "sourceIp": "–",
          "action": "Crossed",
          "target": "km 18.3",
          "outcome": "CALLED",
          "detail": "Coaster, 9 knots. Called 23:09, answered 23:10. Not anchoring."
        },
        {
          "pinId": "d04-p03",
          "contextLabel": "Guard · Line 02",
          "timestamp": "10 Feb 00:36",
          "actor": "GULLSTRAND",
          "sourceIp": "–",
          "action": "Crossed",
          "target": "km 74.0",
          "outcome": "CALLED",
          "detail": "Fish carrier, 11 knots. Called 00:33, answered 00:35. Not anchoring."
        },
        {
          "pinId": "d04-p04",
          "contextLabel": "Guard · Line 03",
          "timestamp": "10 Feb 02:00",
          "actor": "Light test",
          "sourceIp": "10.72.0.18",
          "action": "Tested",
          "target": "Whole cable",
          "outcome": "GOOD",
          "detail": "Echo from the far end at South Ulsay."
        },
        {
          "pinId": "d04-p05",
          "contextLabel": "Guard · Line 04",
          "timestamp": "10 Feb 02:50",
          "actor": "FAIR ANNET",
          "sourceIp": "–",
          "action": "Crossed",
          "target": "km 52.5",
          "outcome": "CALLED",
          "detail": "Trawler, 6 knots, making for Hasp. Called 02:45, answered 02:47. Says gear is on deck."
        },
        {
          "pinId": "d04-p06",
          "contextLabel": "Guard · Line 05",
          "timestamp": "10 Feb 06:00",
          "actor": "Light test",
          "sourceIp": "10.72.0.18",
          "action": "Tested",
          "target": "Whole cable",
          "outcome": "NO ECHO",
          "detail": "No light from South Ulsay. Extra test ordered."
        },
        {
          "pinId": "d04-p07",
          "contextLabel": "Guard · Line 06",
          "timestamp": "10 Feb 06:20",
          "actor": "Light test",
          "sourceIp": "10.72.0.18",
          "action": "Measured",
          "target": "km 52.6",
          "outcome": "BREAK",
          "detail": "Break at 52.6 km of cable from the hut. Glass figure 1.4400."
        },
        {
          "pinId": "d04-p08",
          "contextLabel": "Guard · Line 07",
          "timestamp": "10 Feb 06:31",
          "actor": "Guard desk",
          "sourceIp": "10.72.0.16",
          "action": "Compared",
          "target": "km 52.6",
          "outcome": "MATCH",
          "detail": "Vessel shown nearest to the break: FAIR ANNET, 100 metres."
        },
        {
          "pinId": "d04-p09",
          "contextLabel": "Guard · Line 08",
          "timestamp": "10 Feb 06:45",
          "actor": "Guard desk",
          "sourceIp": "10.72.0.16",
          "action": "Sent",
          "target": "Society office",
          "outcome": "DONE",
          "detail": "Sheet sent, with a copy to the ship."
        }
      ]
    },
    {
      "id": "doc-05",
      "kind": "email",
      "code": "POST-05",
      "title": "Letters from the Islands",
      "subtitle": "The Chair’s folder, February",
      "categoryLabel": "LETTERS",
      "date": "25 Feb 2028",
      "author": "Dorcas Inkpen",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Crispian Yaxley, Sheercleat Systems, Ipswich",
          "to": "Dorcas Inkpen",
          "sentAt": "11 February 2028",
          "subject": "FAIR ANNET",
          "headerPin": {
            "pinId": "d05-p01",
            "contextLabel": "Post · Yaxley, heading",
            "text": "From Crispian Yaxley, Sheercleat Systems, Ipswich, 11 February 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p02",
              "contextLabel": "Post · Yaxley, suggestion",
              "text": "Good morning, Mrs Inkpen, and I do hope that this finds you well in a difficult week. You will have seen the sheet. The line was good at 02:00 and dead at 06:00. The Fair Annet passed 100 metres from the break at 02:50. We suggest that the Society writes to her insurers while the matter is fresh. I would be delighted to help with the wording, and to talk through how the guard could do even more for you next year."
            }
          ]
        },
        {
          "messageId": "m-02",
          "from": "Davy Torrisdale, Hasp, North Ulsay",
          "to": "Dorcas Inkpen",
          "sentAt": "15 February 2028",
          "subject": "Your letter",
          "headerPin": {
            "pinId": "d05-p03",
            "contextLabel": "Post · Davy, heading",
            "text": "From Davy Torrisdale, Hasp, North Ulsay, 15 February 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p04",
              "contextLabel": "Post · Davy, denial",
              "text": "I did not break your cable. My gear was on deck and lashed down. The desk called me at a quarter to three, a civil man, and I told him so. I came straight across and in to Hasp. Ask the pier. They write everything down there."
            },
            {
              "pinId": "d05-p05",
              "contextLabel": "Post · Davy, captain",
              "text": "I stood watches with Torquil Haddesley for nine years. If he thinks that I would cut off my own mother’s telephone, let him come and say it in the shop."
            }
          ]
        },
        {
          "messageId": "m-03",
          "from": "Osla Torrisdale, the exchange, South Ulsay",
          "to": "Dorcas Inkpen",
          "sentAt": "16 February 2028",
          "subject": "Eleven things",
          "headerPin": {
            "pinId": "d05-p06",
            "contextLabel": "Post · Osla, heading",
            "text": "From Osla Torrisdale, the exchange, South Ulsay, 16 February 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p07",
              "contextLabel": "Post · Osla, clock",
              "text": "Number four. The clock on the exchange wall takes its time from the mainland, down the cable. It stopped at twelve minutes past four that morning and I have left it stopped. It is the only honest witness you have."
            },
            {
              "pinId": "d05-p08",
              "contextLabel": "Post · Osla, tester",
              "text": "Number seven. I have the same light tester here that they use in your hut, out of the same box. I measured from my end on the Friday. Mr Strood has the figure. He thanked me the way you thank a child for a drawing."
            },
            {
              "pinId": "d05-p09",
              "contextLabel": "Post · Osla, brother",
              "text": "Number eleven. Davy is my brother and a fool, but he can lift a net."
            }
          ]
        },
        {
          "messageId": "m-04",
          "from": "The top class, Little Ulsay School",
          "to": "The Voice, C.S. Long Patience",
          "sentAt": "22 February 2028",
          "subject": "Thank you",
          "headerPin": {
            "pinId": "d05-p10",
            "contextLabel": "Post · School, heading",
            "text": "From The top class, Little Ulsay School, 22 February 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p11",
              "contextLabel": "Post · School, story",
              "text": "Miss Baikie lets us stay for the radio at half past seven. Last night was the Apple Barrel and Robbie had to go outside. We think you do Silver best. Please will you do the parrot again. We are not to ask who you are."
            }
          ]
        },
        {
          "messageId": "m-05",
          "from": "The clinic, South Ulsay",
          "to": "Dorcas Inkpen",
          "sentAt": "24 February 2028",
          "subject": "The radio link",
          "headerPin": {
            "pinId": "d05-p12",
            "contextLabel": "Post · Clinic, heading",
            "text": "From The clinic, South Ulsay, 24 February 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p13",
              "contextLabel": "Post · Clinic, queue",
              "text": "The link is holding. We send scans to the mainland at four in the morning, when nobody else is using it. The nurse on that shift has started to knit. I know that you are doing all you can, and I should like to know when."
            }
          ]
        },
        {
          "messageId": "m-06",
          "from": "Wilf Cattermoss, jointing room",
          "to": "Dorcas Inkpen",
          "sentAt": "25 February 2028",
          "subject": "Friday",
          "headerPin": {
            "pinId": "d05-p14",
            "contextLabel": "Post · Wilf, heading",
            "text": "From Wilf Cattermoss, jointing room, 25 February 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p15",
              "contextLabel": "Post · Wilf, no speech",
              "text": "No clock, please, and no speech. If you want to give me something, give the girl her chance at the ticket. The committee goes by the machine. I would ask you to go by me."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-06",
      "kind": "orgchart",
      "code": "WHO-06",
      "title": "Who Is Who",
      "subtitle": "The Society, the ship and Sheercleat",
      "categoryLabel": "STAFF CHART",
      "date": "28 Feb 2028",
      "author": "Dorcas Inkpen",
      "entityHeaderPin": {
        "pinId": "d06-p01",
        "contextLabel": "Who · Heading",
        "text": "One ship, twenty-four crew, four islands and one supplier. Only the people you are likely to meet."
      },
      "nodes": [
        {
          "id": "n-01",
          "pinId": "d06-p02",
          "contextLabel": "Who · Dorcas Inkpen",
          "roleTitle": "Chair",
          "holderName": "Dorcas Inkpen",
          "department": "Ulsay Cable Society",
          "meta": "Elected 2019",
          "tier": 0
        },
        {
          "id": "n-02",
          "pinId": "d06-p03",
          "contextLabel": "Who · Lorna Quarmby",
          "roleTitle": "Operations Manager",
          "holderName": "Lorna Quarmby",
          "department": "Society office, Port Brannoch",
          "meta": "Since 1998. Runs everything that is not afloat",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-03",
          "pinId": "d06-p04",
          "contextLabel": "Who · Torquil Haddesley",
          "roleTitle": "Master",
          "holderName": "Torquil Haddesley",
          "department": "C.S. Long Patience",
          "meta": "Since 2011. In the ship since 1994",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-04",
          "pinId": "d06-p05",
          "contextLabel": "Who · Ikenna Strood",
          "roleTitle": "Cable Engineer",
          "holderName": "Ikenna Strood",
          "department": "C.S. Long Patience",
          "meta": "Since 2022. Brought Leadsman to the committee",
          "parentId": "n-03",
          "tier": 2
        },
        {
          "id": "n-05",
          "pinId": "d06-p06",
          "contextLabel": "Who · Wilf Cattermoss",
          "roleTitle": "Chief Jointer",
          "holderName": "Wilf Cattermoss",
          "department": "C.S. Long Patience",
          "meta": "Since 1987. Holds the only jointing ticket aboard",
          "parentId": "n-03",
          "tier": 2
        },
        {
          "id": "n-06",
          "pinId": "d06-p07",
          "contextLabel": "Who · Tansy Oxtoby",
          "roleTitle": "Apprentice Jointer",
          "holderName": "Tansy Oxtoby",
          "department": "C.S. Long Patience",
          "meta": "Since September 2025",
          "parentId": "n-05",
          "tier": 3
        },
        {
          "id": "n-07",
          "pinId": "d06-p08",
          "contextLabel": "Who · Perpetua Gomersall",
          "roleTitle": "Cook",
          "holderName": "Perpetua Gomersall",
          "department": "C.S. Long Patience",
          "meta": "Since 2004. Twenty-four people, three times a day",
          "parentId": "n-03",
          "tier": 2
        },
        {
          "id": "n-08",
          "pinId": "d06-p09",
          "contextLabel": "Who · Osla Torrisdale",
          "roleTitle": "Exchange Keeper",
          "holderName": "Osla Torrisdale",
          "department": "South Ulsay",
          "meta": "Since 1989. Speaks for the island members",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-09",
          "pinId": "d06-p10",
          "contextLabel": "Who · Crispian Yaxley",
          "roleTitle": "Customer Director",
          "holderName": "Crispian Yaxley",
          "department": "Sheercleat, Ipswich",
          "meta": "Since 2024",
          "tier": 0
        },
        {
          "id": "n-10",
          "pinId": "d06-p11",
          "contextLabel": "Who · Bettina Frayling",
          "roleTitle": "Field Engineer",
          "holderName": "Bettina Frayling",
          "department": "Sheercleat, Ipswich",
          "meta": "Since 2021. Fitted Leadsman in the ship",
          "parentId": "n-09",
          "tier": 1
        }
      ],
      "footnotes": [
        {
          "pinId": "d06-p12",
          "contextLabel": "Who · Note on the ticket",
          "text": "A jointing ticket is a person’s licence to join sea cable. Miss Oxtoby may be tested for hers when she has eight joints in her own name."
        },
        {
          "pinId": "d06-p13",
          "contextLabel": "Who · Note on Fair Annet",
          "text": "Davy Torrisdale, skipper of the Fair Annet, was mate of the Long Patience until 2011. He and the present master both applied to command her."
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "register",
      "code": "XRAY-07",
      "title": "Joint Records, December to February",
      "subtitle": "Everything that Leadsman still holds",
      "categoryLabel": "JOINT RECORDS",
      "date": "28 Feb 2028",
      "author": "Leadsman joint store",
      "headerNotePin": {
        "pinId": "d07-p01",
        "contextLabel": "Joints · Heading",
        "text": "Joints 6 to 14. Joints 1 to 5 are more than 90 days old. Each joint is a hand-made splice in the glass, bound with wire, with a plastic body moulded round it. Card in the slot for all nine: W. Cattermoss. Steel marker ball in the corner of all nine pictures: 1.5 mm. Bubble limit 1.0 mm. All nine passed."
      },
      "columns": [
        "Joint and day",
        "Largest bubble",
        "Light lost",
        "Picture"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d07-p02",
              "contextLabel": "Joints · Row 01, Joint and day",
              "text": "6 · Wed 1 Dec"
            },
            {
              "pinId": "d07-p03",
              "contextLabel": "Joints · Row 01, Largest bubble",
              "text": "0.2 mm"
            },
            {
              "pinId": "d07-p04",
              "contextLabel": "Joints · Row 01, Light lost",
              "text": "0.03 dB"
            },
            {
              "pinId": "d07-p05",
              "contextLabel": "Joints · Row 01, Picture",
              "text": "Number reads 6. Wire binding climbs to the right."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d07-p06",
              "contextLabel": "Joints · Row 02, Joint and day",
              "text": "7 · Thu 9 Dec"
            },
            {
              "pinId": "d07-p07",
              "contextLabel": "Joints · Row 02, Largest bubble",
              "text": "0.3 mm"
            },
            {
              "pinId": "d07-p08",
              "contextLabel": "Joints · Row 02, Light lost",
              "text": "0.04 dB"
            },
            {
              "pinId": "d07-p09",
              "contextLabel": "Joints · Row 02, Picture",
              "text": "Number reads 7. Wire binding climbs to the left."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d07-p10",
              "contextLabel": "Joints · Row 03, Joint and day",
              "text": "8 · Wed 15 Dec"
            },
            {
              "pinId": "d07-p11",
              "contextLabel": "Joints · Row 03, Largest bubble",
              "text": "0.1 mm"
            },
            {
              "pinId": "d07-p12",
              "contextLabel": "Joints · Row 03, Light lost",
              "text": "0.03 dB"
            },
            {
              "pinId": "d07-p13",
              "contextLabel": "Joints · Row 03, Picture",
              "text": "Number reads 8. Wire binding climbs to the left."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d07-p14",
              "contextLabel": "Joints · Row 04, Joint and day",
              "text": "9 · Wed 12 Jan"
            },
            {
              "pinId": "d07-p15",
              "contextLabel": "Joints · Row 04, Largest bubble",
              "text": "0.4 mm"
            },
            {
              "pinId": "d07-p16",
              "contextLabel": "Joints · Row 04, Light lost",
              "text": "0.05 dB"
            },
            {
              "pinId": "d07-p17",
              "contextLabel": "Joints · Row 04, Picture",
              "text": "Number reads 9. Wire binding climbs to the left."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d07-p18",
              "contextLabel": "Joints · Row 05, Joint and day",
              "text": "10 · Tue 18 Jan"
            },
            {
              "pinId": "d07-p19",
              "contextLabel": "Joints · Row 05, Largest bubble",
              "text": "0.2 mm"
            },
            {
              "pinId": "d07-p20",
              "contextLabel": "Joints · Row 05, Light lost",
              "text": "0.02 dB"
            },
            {
              "pinId": "d07-p21",
              "contextLabel": "Joints · Row 05, Picture",
              "text": "Number reads 10. Wire binding climbs to the left."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d07-p22",
              "contextLabel": "Joints · Row 06, Joint and day",
              "text": "11 · Mon 24 Jan"
            },
            {
              "pinId": "d07-p23",
              "contextLabel": "Joints · Row 06, Largest bubble",
              "text": "0.1 mm"
            },
            {
              "pinId": "d07-p24",
              "contextLabel": "Joints · Row 06, Light lost",
              "text": "0.03 dB"
            },
            {
              "pinId": "d07-p25",
              "contextLabel": "Joints · Row 06, Picture",
              "text": "Number reads 11. Wire binding climbs to the left."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d07-p26",
              "contextLabel": "Joints · Row 07, Joint and day",
              "text": "12 · Wed 2 Feb"
            },
            {
              "pinId": "d07-p27",
              "contextLabel": "Joints · Row 07, Largest bubble",
              "text": "0.6 mm"
            },
            {
              "pinId": "d07-p28",
              "contextLabel": "Joints · Row 07, Light lost",
              "text": "0.03 dB"
            },
            {
              "pinId": "d07-p29",
              "contextLabel": "Joints · Row 07, Picture",
              "text": "Number reads 12. Wire binding climbs to the left. Joins the two lengths of double-armoured cable."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d07-p30",
              "contextLabel": "Joints · Row 08, Joint and day",
              "text": "13 · Tue 15 Feb"
            },
            {
              "pinId": "d07-p31",
              "contextLabel": "Joints · Row 08, Largest bubble",
              "text": "0.2 mm"
            },
            {
              "pinId": "d07-p32",
              "contextLabel": "Joints · Row 08, Light lost",
              "text": "0.02 dB"
            },
            {
              "pinId": "d07-p33",
              "contextLabel": "Joints · Row 08, Picture",
              "text": "Number reads 13. Wire binding climbs to the left."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d07-p34",
              "contextLabel": "Joints · Row 09, Joint and day",
              "text": "14 · Wed 23 Feb"
            },
            {
              "pinId": "d07-p35",
              "contextLabel": "Joints · Row 09, Largest bubble",
              "text": "0.1 mm"
            },
            {
              "pinId": "d07-p36",
              "contextLabel": "Joints · Row 09, Light lost",
              "text": "0.02 dB"
            },
            {
              "pinId": "d07-p37",
              "contextLabel": "Joints · Row 09, Picture",
              "text": "Number reads 14. Wire binding climbs to the left."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-08",
      "kind": "policy",
      "code": "ORDERS-08",
      "title": "Standing Orders",
      "subtitle": "C.S. Long Patience",
      "categoryLabel": "SHIP’S ORDERS",
      "date": "02 Jan 2026",
      "author": "Torquil Haddesley",
      "docControl": {
        "versionPin": {
          "pinId": "d08-p01",
          "contextLabel": "Orders · Edition",
          "text": "Seventh edition, 2 January 2026"
        },
        "ownerPin": {
          "pinId": "d08-p02",
          "contextLabel": "Orders · Keeper",
          "text": "The Master"
        },
        "reviewCyclePin": {
          "pinId": "d08-p03",
          "contextLabel": "Orders · Review",
          "text": "Every January, or after anything interesting"
        },
        "classificationPin": {
          "pinId": "d08-p04",
          "contextLabel": "Orders · Who reads them",
          "text": "All hands, before the first watch"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "On deck",
          "clauses": [
            {
              "pinId": "d08-p05",
              "contextLabel": "Orders · Anchor",
              "text": "If the anchor drags, call me at once and start the engines."
            },
            {
              "pinId": "d08-p06",
              "contextLabel": "Orders · A cable",
              "text": "A cable is a thing we mend. It is also a tenth of a sea mile, 185 metres. Say which one you mean."
            },
            {
              "pinId": "d08-p07",
              "contextLabel": "Orders · The key",
              "text": "The key on the bridge is turned by the officer of the watch and written in the deck log both ways."
            }
          ]
        },
        {
          "number": "2",
          "heading": "In the tanks",
          "clauses": [
            {
              "pinId": "d08-p08",
              "contextLabel": "Orders · Coiling",
              "text": "Cable is coiled flat in the tank in layers, from the outside in. One layer goes on top of the last."
            },
            {
              "pinId": "d08-p09",
              "contextLabel": "Orders · Counting",
              "text": "Somebody walks round with the cable and counts the turns. There is a machine that counts as well. Count anyway."
            }
          ]
        },
        {
          "number": "3",
          "heading": "In the jointing room",
          "clauses": [
            {
              "pinId": "d08-p10",
              "contextLabel": "Orders · Names",
              "text": "The name on a joint is the name of the person who made it. We have lifted cable forty years old and known whom to blame."
            },
            {
              "pinId": "d08-p11",
              "contextLabel": "Orders · Cards",
              "text": "Crew cards are carried, and not left about."
            }
          ]
        },
        {
          "number": "4",
          "heading": "In the mess",
          "clauses": [
            {
              "pinId": "d08-p12",
              "contextLabel": "Orders · Talk",
              "text": "What is said in the mess stays in the mess."
            },
            {
              "pinId": "d08-p13",
              "contextLabel": "Orders · Mugs",
              "text": "Every mug has a hook with a name on it. The cook fills them."
            }
          ]
        },
        {
          "number": "5",
          "heading": "Radio",
          "clauses": [
            {
              "pinId": "d08-p14",
              "contextLabel": "Orders · Radio book",
              "text": "Every call on the ship’s long-range radio is written in the radio book, with the time and the reason."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d08-p15",
          "contextLabel": "Orders · Pencil note",
          "text": "Added in pencil: the captain’s chair in the mess is not the captain’s. It is whoever got there first. P.G."
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "certificate",
      "code": "WHEEL-09",
      "title": "Certificate for a Counter Wheel",
      "subtitle": "Cable counter LC-0417",
      "categoryLabel": "TEST CERTIFICATE",
      "date": "06 Sep 2027",
      "author": "Sheercleat test bench",
      "issuerName": "Sheercleat Systems Ltd, test bench",
      "standardTitle": "Measured against a steel tape of 100 metres",
      "signatory": "B. Frayling, field engineer",
      "certificateNumberPin": {
        "pinId": "d09-p01",
        "contextLabel": "Wheel · Number",
        "text": "LC-0417/27"
      },
      "registeredEntityPin": {
        "pinId": "d09-p02",
        "contextLabel": "Wheel · Fitted for",
        "text": "Ulsay Cable Society, C.S. Long Patience"
      },
      "scopeStatementPin": {
        "pinId": "d09-p03",
        "contextLabel": "Wheel · What was tested",
        "text": "One counter wheel with a new rubber tyre, 1.000 metre round the outside. One turn is counted as one metre. Error found: less than 1 metre in 1,000."
      },
      "coveredLocationsPin": {
        "pinId": "d09-p04",
        "contextLabel": "Wheel · Where it sits",
        "text": "At the rail, above the main tank. Cable passes under it on the way in and on the way out."
      },
      "validityDatesPin": {
        "pinId": "d09-p05",
        "contextLabel": "Wheel · Dates",
        "text": "Tested 6 September 2027. Next test due 5 September 2028."
      },
      "accreditationNotePin": {
        "pinId": "d09-p06",
        "contextLabel": "Wheel · Small print",
        "text": "The certificate describes the wheel on the day of the test."
      }
    },
    {
      "id": "doc-10",
      "kind": "notes",
      "code": "MINS-10",
      "title": "Committee, 21 February",
      "subtitle": "Minutes, not yet agreed by anybody",
      "categoryLabel": "MINUTES",
      "date": "21 Feb 2028",
      "author": "Dorcas Inkpen",
      "meetingLocation": "Society office, Port Brannoch",
      "attendeesPin": {
        "pinId": "d10-p01",
        "contextLabel": "Minutes · Present",
        "text": "Mrs Inkpen in the chair, Mrs Quarmby, Captain Haddesley, Mr Strood. Mrs Gomersall for the crew. Mrs Torrisdale by radio, with gaps."
      },
      "agendaItems": [
        {
          "heading": "The break",
          "entries": [
            {
              "pinId": "d10-p02",
              "contextLabel": "Minutes · Insurers",
              "text": "Mrs Quarmby wished to write to the Fair Annet’s insurers. Captain Haddesley asked for that to wait. He was asked why. He said that he would like to be surer of the position. Mrs Quarmby said that this was new."
            },
            {
              "pinId": "d10-p03",
              "contextLabel": "Minutes · Out of reach",
              "text": "Mrs Quarmby noted that the office had tried the ship from ten at night on the ninth until after five and got nothing. Mr Strood said that it had been blowing hard."
            }
          ]
        },
        {
          "heading": "Stores and paper",
          "entries": [
            {
              "pinId": "d10-p04",
              "contextLabel": "Minutes · Stores",
              "text": "Mrs Gomersall said that the machine puts lines on her stores list that she never wrote. She has asked who is doing it. Nobody has owned up."
            },
            {
              "pinId": "d10-p05",
              "contextLabel": "Minutes · Binder",
              "text": "Mrs Quarmby had sent for the red binder of printed joint sheets and found some of them blank. She asked who had the keeping of it. Captain Haddesley said that Mr Cattermoss did, and that he would answer for Mr Cattermoss."
            }
          ]
        },
        {
          "heading": "People",
          "entries": [
            {
              "pinId": "d10-p06",
              "contextLabel": "Minutes · Ticket",
              "text": "Mr Cattermoss had asked that Miss Oxtoby be tested on Thursday. Mr Strood looked up her card. It shows no joints. The request was put off."
            },
            {
              "pinId": "d10-p07",
              "contextLabel": "Minutes · Radio",
              "text": "Mr Strood reported that somebody has used the long-range radio every evening since the eleventh, at half past seven, for about twenty minutes. Nothing is in the radio book. Captain Haddesley said that he would look into it."
            },
            {
              "pinId": "d10-p08",
              "contextLabel": "Minutes · Breakers",
              "text": "Mrs Gomersall asked, for the crew, why a shipbreaker had telephoned the office twice. Mrs Quarmby said that she would rather not discuss it. Mrs Gomersall asked for that to be written down in those words."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d10-p09",
          "contextLabel": "Minutes · Action 1",
          "text": "Mrs Inkpen to find somebody from outside to look at Leadsman before Friday 3 March."
        },
        {
          "pinId": "d10-p10",
          "contextLabel": "Minutes · Action 2",
          "text": "Everybody to be kind to one another until she sails."
        }
      ]
    },
    {
      "id": "doc-11",
      "kind": "policy",
      "code": "CONTRACT-11",
      "title": "Draft Contract",
      "subtitle": "Sheercleat Systems Ltd and the Ulsay Cable Society",
      "categoryLabel": "CONTRACT",
      "date": "14 Feb 2028",
      "author": "Crispian Yaxley",
      "docControl": {
        "versionPin": {
          "pinId": "d11-p01",
          "contextLabel": "Contract · Edition",
          "text": "Draft 3, 14 February 2028"
        },
        "ownerPin": {
          "pinId": "d11-p02",
          "contextLabel": "Contract · Keeper",
          "text": "Crispian Yaxley, Sheercleat"
        },
        "reviewCyclePin": {
          "pinId": "d11-p03",
          "contextLabel": "Contract · Review",
          "text": "After one year"
        },
        "classificationPin": {
          "pinId": "d11-p04",
          "contextLabel": "Contract · Who may read it",
          "text": "The committee and its advisers"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "The bargain",
          "clauses": [
            {
              "pinId": "d11-p05",
              "contextLabel": "Contract · Term",
              "text": "Three years from Friday 3 March 2028, at £32,000 a year."
            },
            {
              "pinId": "d11-p06",
              "contextLabel": "Contract · Paper books",
              "text": "On signature the Society closes its paper tank book, jointing book and position book. Leadsman is then the record."
            },
            {
              "pinId": "d11-p07",
              "contextLabel": "Contract · Trial",
              "text": "Until 31 May 2028 either side may stop on 30 days’ notice, and the Society pays nothing for leaving."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Records",
          "clauses": [
            {
              "pinId": "d11-p08",
              "contextLabel": "Contract · Joint records",
              "text": "Sheercleat holds pictures and readings for 90 days and then deletes them. The printed sheet is the lasting record and is the Society’s to keep."
            },
            {
              "pinId": "d11-p09",
              "contextLabel": "Contract · Crew lines",
              "text": "Where a voice unit writes a line about a member of the crew, the line goes to the crew page at the Society’s office."
            },
            {
              "pinId": "d11-p10",
              "contextLabel": "Contract · Picture reading",
              "text": "X-ray pictures are read for Sheercleat by Pipewright Imaging Ltd, whose main business is gas pipes."
            }
          ]
        },
        {
          "number": "3",
          "heading": "The guard",
          "clauses": [
            {
              "pinId": "d11-p11",
              "contextLabel": "Contract · Night sheet",
              "text": "The guard desk sends a sheet each morning."
            },
            {
              "pinId": "d11-p12",
              "contextLabel": "Contract · Schedule 2",
              "text": "The Quiet List on the date of this draft: C.S. Long Patience. Also the eleven workboats of Haverstrand Marine AS. Names are added at the owner’s request or the customer’s."
            },
            {
              "pinId": "d11-p13",
              "contextLabel": "Contract · Fee",
              "text": "The guard is paid for by the month. Sheercleat takes no share of money recovered from any vessel."
            }
          ]
        },
        {
          "number": "4",
          "heading": "Help",
          "clauses": [
            {
              "pinId": "d11-p14",
              "contextLabel": "Contract · Remote help",
              "text": "Sheercleat may work the ship’s screens only while the bridge key is turned."
            },
            {
              "pinId": "d11-p15",
              "contextLabel": "Contract · Advice",
              "text": "Sheercleat gives advice. The master decides."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "log",
      "code": "DECK-12",
      "title": "Pages from the Deck Log",
      "subtitle": "Seven days between December and February",
      "categoryLabel": "DECK LOG",
      "date": "27 Feb 2028",
      "author": "Officers of the watch",
      "systemName": "Paper log, C.S. Long Patience. Each line signed by the officer of the watch",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "contextLabel": "Deck · Range",
        "text": "16 December, 12 January, and 9, 10, 17, 26 and 27 February. All times GMT. A cable here is a distance, 185 metres."
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "Deck · Line 01",
          "timestamp": "16 Dec 10:12",
          "actor": "Second mate",
          "sourceIp": "–",
          "action": "Arrived",
          "target": "Cowl Sound",
          "outcome": "CALM",
          "detail": "Survey of the seabed under the Cowl. Flat calm, high cloud. Left the Sound 15:02."
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "Deck · Line 02",
          "timestamp": "12 Jan 11:40",
          "actor": "Mate",
          "sourceIp": "–",
          "action": "Bridge key",
          "target": "Port Brannoch",
          "outcome": "TURNED",
          "detail": "On for Ipswich 11:40. Off 11:58."
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "Deck · Line 03",
          "timestamp": "9 Feb 19:40",
          "actor": "Captain",
          "sourceIp": "–",
          "action": "Anchored",
          "target": "Cowl Sound",
          "outcome": "HELD",
          "detail": "Wind south-west force 9. Anchored two cables north of the cliff. Telephone cable charted four cables north of the cliff."
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "Deck · Line 04",
          "timestamp": "9 Feb 23:30",
          "actor": "Mate",
          "sourceIp": "–",
          "action": "Watch",
          "target": "Cowl Sound",
          "outcome": "HELD",
          "detail": "Nothing heard from the office. Rounds made. Cocoa."
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "Deck · Line 05",
          "timestamp": "10 Feb 03:38",
          "actor": "Mate",
          "sourceIp": "–",
          "action": "Anchor",
          "target": "Cowl Sound",
          "outcome": "DRAGGING",
          "detail": "Master called. Ship going north-east by north. Engines started."
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "Deck · Line 06",
          "timestamp": "10 Feb 04:26",
          "actor": "Captain",
          "sourceIp": "–",
          "action": "Anchor",
          "target": "Cowl Sound",
          "outcome": "HELD",
          "detail": "Brought up four and a half cables north of the cliff."
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "Deck · Line 07",
          "timestamp": "10 Feb 05:20",
          "actor": "Mate",
          "sourceIp": "–",
          "action": "Anchor",
          "target": "Cowl Sound",
          "outcome": "WEIGHED",
          "detail": "Wind easing. Something black wound round one arm of the anchor. Cut off and put in the rubbish. Clear of the Sound 05:29."
        },
        {
          "pinId": "d12-p09",
          "contextLabel": "Deck · Line 08",
          "timestamp": "17 Feb 11:05",
          "actor": "Second mate",
          "sourceIp": "–",
          "action": "Bridge key",
          "target": "Port Brannoch",
          "outcome": "TURNED",
          "detail": "On for Ipswich 11:05. Off 11:32."
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "Deck · Line 09",
          "timestamp": "26 Feb 11:10",
          "actor": "Mate",
          "sourceIp": "–",
          "action": "Loaded",
          "target": "Main tank",
          "outcome": "DONE",
          "detail": "Double-armoured cable, two lengths joined. Miss Oxtoby in the tank, counting. Four full layers and nothing over."
        },
        {
          "pinId": "d12-p11",
          "contextLabel": "Deck · Line 10",
          "timestamp": "27 Feb 12:45",
          "actor": "Second mate",
          "sourceIp": "–",
          "action": "Loaded",
          "target": "After tank",
          "outcome": "DONE",
          "detail": "New single-armoured cable from the factory drum. Miss Oxtoby counting. Six full layers and seven turns."
        },
        {
          "pinId": "d12-p12",
          "contextLabel": "Deck · Line 11",
          "timestamp": "27 Feb 13:10",
          "actor": "Second mate",
          "sourceIp": "–",
          "action": "Bridge key",
          "target": "Port Brannoch",
          "outcome": "TURNED",
          "detail": "On for Ipswich 13:10. Off 13:24."
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "register",
      "code": "ROUTE-13",
      "title": "Route Table, Ulsay 1",
      "subtitle": "What the cable lies on, end to end",
      "categoryLabel": "ROUTE TABLE",
      "date": "30 Jun 2021",
      "author": "Society cable office",
      "headerNotePin": {
        "pinId": "d13-p01",
        "contextLabel": "Route · Heading",
        "text": "Kilometres of cable, counted from the hut at Brannoch Sands to the exchange on South Ulsay. Measured again from end to end after the repair of June 2021, by three methods that agreed."
      },
      "columns": [
        "From and to",
        "Length",
        "Seabed",
        "Cable",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Route · Row 01, From and to",
              "text": "0.0 – 6.5"
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Route · Row 01, Length",
              "text": "6.5 km"
            },
            {
              "pinId": "d13-p04",
              "contextLabel": "Route · Row 01, Seabed",
              "text": "Sand"
            },
            {
              "pinId": "d13-p05",
              "contextLabel": "Route · Row 01, Cable",
              "text": "Single armour"
            },
            {
              "pinId": "d13-p06",
              "contextLabel": "Route · Row 01, Remarks",
              "text": "Shallow. Buried"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d13-p07",
              "contextLabel": "Route · Row 02, From and to",
              "text": "6.5 – 31.0"
            },
            {
              "pinId": "d13-p08",
              "contextLabel": "Route · Row 02, Length",
              "text": "24.5 km"
            },
            {
              "pinId": "d13-p09",
              "contextLabel": "Route · Row 02, Seabed",
              "text": "Mud"
            },
            {
              "pinId": "d13-p10",
              "contextLabel": "Route · Row 02, Cable",
              "text": "Light armour"
            },
            {
              "pinId": "d13-p11",
              "contextLabel": "Route · Row 02, Remarks",
              "text": "Buried"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d13-p12",
              "contextLabel": "Route · Row 03, From and to",
              "text": "31.0 – 50.2"
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Route · Row 03, Length",
              "text": "19.2 km"
            },
            {
              "pinId": "d13-p14",
              "contextLabel": "Route · Row 03, Seabed",
              "text": "Sand"
            },
            {
              "pinId": "d13-p15",
              "contextLabel": "Route · Row 03, Cable",
              "text": "Single armour"
            },
            {
              "pinId": "d13-p16",
              "contextLabel": "Route · Row 03, Remarks",
              "text": "Buried"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d13-p17",
              "contextLabel": "Route · Row 04, From and to",
              "text": "50.2 – 52.0"
            },
            {
              "pinId": "d13-p18",
              "contextLabel": "Route · Row 04, Length",
              "text": "1.8 km"
            },
            {
              "pinId": "d13-p19",
              "contextLabel": "Route · Row 04, Seabed",
              "text": "Rock"
            },
            {
              "pinId": "d13-p20",
              "contextLabel": "Route · Row 04, Cable",
              "text": "Double armour"
            },
            {
              "pinId": "d13-p21",
              "contextLabel": "Route · Row 04, Remarks",
              "text": "The Ledge. The Cowl stands south of it from 50.6 to 51.9. Cannot be buried. A repair here takes 2,900 m"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d13-p22",
              "contextLabel": "Route · Row 05, From and to",
              "text": "52.0 – 71.4"
            },
            {
              "pinId": "d13-p23",
              "contextLabel": "Route · Row 05, Length",
              "text": "19.4 km"
            },
            {
              "pinId": "d13-p24",
              "contextLabel": "Route · Row 05, Seabed",
              "text": "Sand"
            },
            {
              "pinId": "d13-p25",
              "contextLabel": "Route · Row 05, Cable",
              "text": "Single armour"
            },
            {
              "pinId": "d13-p26",
              "contextLabel": "Route · Row 05, Remarks",
              "text": "Open water. 0.6 km was put in at 64.1 in June 2021 and is counted here"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d13-p27",
              "contextLabel": "Route · Row 06, From and to",
              "text": "71.4 – 84.0"
            },
            {
              "pinId": "d13-p28",
              "contextLabel": "Route · Row 06, Length",
              "text": "12.6 km"
            },
            {
              "pinId": "d13-p29",
              "contextLabel": "Route · Row 06, Seabed",
              "text": "Sand"
            },
            {
              "pinId": "d13-p30",
              "contextLabel": "Route · Row 06, Cable",
              "text": "Single armour"
            },
            {
              "pinId": "d13-p31",
              "contextLabel": "Route · Row 06, Remarks",
              "text": "Ends at the exchange"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d13-p32",
              "contextLabel": "Route · Row 07, From and to",
              "text": "Whole cable"
            },
            {
              "pinId": "d13-p33",
              "contextLabel": "Route · Row 07, Length",
              "text": "84.0 km"
            },
            {
              "pinId": "d13-p34",
              "contextLabel": "Route · Row 07, Seabed",
              "text": "–"
            },
            {
              "pinId": "d13-p35",
              "contextLabel": "Route · Row 07, Cable",
              "text": "–"
            },
            {
              "pinId": "d13-p36",
              "contextLabel": "Route · Row 07, Remarks",
              "text": "Was 83.4 before June 2021"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "register",
      "code": "TANK-14",
      "title": "Tank Plan",
      "subtitle": "What is aboard on Monday morning",
      "categoryLabel": "TANK PLAN",
      "date": "28 Feb 2028",
      "author": "Leadsman cable book",
      "headerNotePin": {
        "pinId": "d14-p01",
        "contextLabel": "Tank · Heading",
        "text": "Lengths in the book come from the counter wheel. The size of a layer comes from the brass plate on each tank, cut when the ship was built in 1991 and right ever since."
      },
      "columns": [
        "Where",
        "Cable",
        "In the book",
        "One full layer",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Tank · Row 01, Where",
              "text": "Main tank"
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Tank · Row 01, Cable",
              "text": "Double armour, two lengths joined"
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "Tank · Row 01, In the book",
              "text": "3,000 m"
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "Tank · Row 01, One full layer",
              "text": "37 turns, 697.5 m"
            },
            {
              "pinId": "d14-p06",
              "contextLabel": "Tank · Row 01, Remarks",
              "text": "Loaded Saturday 26 February. Kept for rock"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p07",
              "contextLabel": "Tank · Row 02, Where",
              "text": "After tank"
            },
            {
              "pinId": "d14-p08",
              "contextLabel": "Tank · Row 02, Cable",
              "text": "Single armour, new"
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "Tank · Row 02, In the book",
              "text": "5,376 m"
            },
            {
              "pinId": "d14-p10",
              "contextLabel": "Tank · Row 02, One full layer",
              "text": "43 turns, 812 m"
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "Tank · Row 02, Remarks",
              "text": "Loaded Sunday 27 February. Kept for sand"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p12",
              "contextLabel": "Tank · Row 03, Where",
              "text": "Fore tank"
            },
            {
              "pinId": "d14-p13",
              "contextLabel": "Tank · Row 03, Cable",
              "text": "Light armour"
            },
            {
              "pinId": "d14-p14",
              "contextLabel": "Tank · Row 03, In the book",
              "text": "Not yet loaded"
            },
            {
              "pinId": "d14-p15",
              "contextLabel": "Tank · Row 03, One full layer",
              "text": "61 turns, 1,150 m"
            },
            {
              "pinId": "d14-p16",
              "contextLabel": "Tank · Row 03, Remarks",
              "text": "Due Tuesday to Thursday, 9 km"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p17",
              "contextLabel": "Tank · Row 04, Where",
              "text": "On the quay"
            },
            {
              "pinId": "d14-p18",
              "contextLabel": "Tank · Row 04, Cable",
              "text": "Double armour, one drum"
            },
            {
              "pinId": "d14-p19",
              "contextLabel": "Tank · Row 04, In the book",
              "text": "900 m, by the maker’s label"
            },
            {
              "pinId": "d14-p20",
              "contextLabel": "Tank · Row 04, One full layer",
              "text": "–"
            },
            {
              "pinId": "d14-p21",
              "contextLabel": "Tank · Row 04, Remarks",
              "text": "Left ashore. Leadsman says that it will not be needed"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "certificate",
      "code": "MAKER-15",
      "title": "Maker’s Certificate",
      "subtitle": "One drum of single-armoured cable",
      "categoryLabel": "MAKER’S PAPERS",
      "date": "21 Feb 2028",
      "author": "Erithmere Cables",
      "issuerName": "Erithmere Cables Ltd, test house",
      "standardTitle": "Factory test of finished sea cable",
      "signatory": "Test house foreman",
      "certificateNumberPin": {
        "pinId": "d15-p01",
        "contextLabel": "Maker · Number",
        "text": "EC 28/0219"
      },
      "registeredEntityPin": {
        "pinId": "d15-p02",
        "contextLabel": "Maker · Made for",
        "text": "Ulsay Cable Society, to match the cable of 2009, which we also made"
      },
      "scopeStatementPin": {
        "pinId": "d15-p03",
        "contextLabel": "Maker · Length",
        "text": "5,000 metres, measured under tension on the factory floor and marked at both ends."
      },
      "coveredLocationsPin": {
        "pinId": "d15-p04",
        "contextLabel": "Maker · Glass",
        "text": "Same glass as the cable of 2009. Set light testers to 1.4677. The figure says how much the glass slows the light. With it, the tester reads in metres of cable."
      },
      "validityDatesPin": {
        "pinId": "d15-p05",
        "contextLabel": "Maker · Dates",
        "text": "Tested 21 February 2028. Delivered to Port Brannoch 26 February 2028."
      },
      "accreditationNotePin": {
        "pinId": "d15-p06",
        "contextLabel": "Maker · Outside",
        "text": "Finished with black yarn soaked in tar, which will come off on your hands."
      }
    },
    {
      "id": "doc-16",
      "kind": "log",
      "code": "LINK-16",
      "title": "Satellite Link Record",
      "subtitle": "Every loss over two minutes since December",
      "categoryLabel": "LINK RECORD",
      "date": "28 Feb 2028",
      "author": "Leadsman shore gateway",
      "systemName": "Shore gateway, 198.51.100.24",
      "queryWindowPin": {
        "pinId": "d16-p01",
        "contextLabel": "Link · Range",
        "text": "1 December 2027 to 28 February 2028, times GMT, with bridge-key sessions. The satellite stands due south of the Ulsays, 22 degrees up. The noon sun is at that height on the last day of February. The ship used 31 of her 200 gigabytes in the busiest month."
      },
      "entries": [
        {
          "pinId": "d16-p02",
          "contextLabel": "Link · Line 01",
          "timestamp": "3 Dec 02:14",
          "actor": "Dish",
          "sourceIp": "10.60.1.2",
          "action": "Lost",
          "target": "Port Brannoch",
          "outcome": "4 MIN",
          "detail": "Crane swung across. Back at 02:18."
        },
        {
          "pinId": "d16-p03",
          "contextLabel": "Link · Line 02",
          "timestamp": "16 Dec 10:20",
          "actor": "Dish",
          "sourceIp": "10.60.1.2",
          "action": "Lost",
          "target": "Cowl Sound",
          "outcome": "4 H 35 MIN",
          "detail": "Back at 14:55. Weather at the ship: calm, dry."
        },
        {
          "pinId": "d16-p04",
          "contextLabel": "Link · Line 03",
          "timestamp": "12 Jan 11:40",
          "actor": "Bridge key",
          "sourceIp": "10.60.1.40",
          "action": "Turned",
          "target": "Port Brannoch",
          "outcome": "18 MIN",
          "detail": "B. Frayling on the bridge screen. Chart colours."
        },
        {
          "pinId": "d16-p05",
          "contextLabel": "Link · Line 04",
          "timestamp": "28 Jan 13:00",
          "actor": "Dish",
          "sourceIp": "10.60.1.2",
          "action": "Weak",
          "target": "Open sea",
          "outcome": "NOT LOST",
          "detail": "Weather at the ship: force 10, heavy rain, rolling 24 degrees. Slow until 19:30."
        },
        {
          "pinId": "d16-p06",
          "contextLabel": "Link · Line 05",
          "timestamp": "9 Feb 19:52",
          "actor": "Dish",
          "sourceIp": "10.60.1.2",
          "action": "Lost",
          "target": "Cowl Sound",
          "outcome": "9 H 39 MIN",
          "detail": "Back at 05:31 on 10 February. Weather at the ship: force 9, showers."
        },
        {
          "pinId": "d16-p07",
          "contextLabel": "Link · Line 06",
          "timestamp": "17 Feb 11:05",
          "actor": "Bridge key",
          "sourceIp": "10.60.1.40",
          "action": "Turned",
          "target": "Port Brannoch",
          "outcome": "27 MIN",
          "detail": "B. Frayling on the bridge screen. Printer set-up."
        },
        {
          "pinId": "d16-p08",
          "contextLabel": "Link · Line 07",
          "timestamp": "22 Feb 16:03",
          "actor": "Dish",
          "sourceIp": "10.60.1.2",
          "action": "Lost",
          "target": "Port Brannoch",
          "outcome": "3 MIN",
          "detail": "Back at 16:06. No reason found."
        },
        {
          "pinId": "d16-p09",
          "contextLabel": "Link · Line 08",
          "timestamp": "27 Feb 13:10",
          "actor": "Bridge key",
          "sourceIp": "10.60.1.40",
          "action": "Turned",
          "target": "Port Brannoch",
          "outcome": "14 MIN",
          "detail": "B. Frayling on the bridge screen. Tank plan."
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "log",
      "code": "VOICE-17",
      "title": "Voice Desk Record",
      "subtitle": "Two weeks of openings",
      "categoryLabel": "VOICE RECORD",
      "date": "28 Feb 2028",
      "author": "Leadsman voice desk",
      "systemName": "Leadsman voice desk, 10.72.0.12",
      "queryWindowPin": {
        "pinId": "d17-p01",
        "contextLabel": "Voice · Range",
        "text": "Monday 14 to Monday 28 February. Each opening of a unit, how it was opened, how long it stayed open and what was written down. The sound itself is not kept."
      },
      "entries": [
        {
          "pinId": "d17-p02",
          "contextLabel": "Voice · Line 01",
          "timestamp": "14 Feb 09:10",
          "actor": "Jointing room",
          "sourceIp": "10.60.1.11",
          "action": "Opened",
          "target": "Button",
          "outcome": "22 SEC",
          "detail": "1 joint line."
        },
        {
          "pinId": "d17-p03",
          "contextLabel": "Voice · Line 02",
          "timestamp": "15 Feb 14:05",
          "actor": "Jointing room",
          "sourceIp": "10.60.1.11",
          "action": "Opened",
          "target": "Button",
          "outcome": "41 SEC",
          "detail": "2 joint lines."
        },
        {
          "pinId": "d17-p04",
          "contextLabel": "Voice · Line 03",
          "timestamp": "16 Feb 19:14",
          "actor": "Mess",
          "sourceIp": "10.60.1.22",
          "action": "Opened",
          "target": "Word",
          "outcome": "3 MIN 40",
          "detail": "Nothing written."
        },
        {
          "pinId": "d17-p05",
          "contextLabel": "Voice · Line 04",
          "timestamp": "17 Feb 11:33",
          "actor": "Bridge",
          "sourceIp": "10.60.1.40",
          "action": "Opened",
          "target": "Button",
          "outcome": "9 SEC",
          "detail": "1 chart line."
        },
        {
          "pinId": "d17-p06",
          "contextLabel": "Voice · Line 05",
          "timestamp": "17 Feb 21:46",
          "actor": "Mess",
          "sourceIp": "10.60.1.22",
          "action": "Opened",
          "target": "Word",
          "outcome": "14 MIN 20",
          "detail": "1 stores line, 1 crew line."
        },
        {
          "pinId": "d17-p07",
          "contextLabel": "Voice · Line 06",
          "timestamp": "19 Feb 20:31",
          "actor": "Mess",
          "sourceIp": "10.60.1.22",
          "action": "Opened",
          "target": "Word",
          "outcome": "6 MIN 05",
          "detail": "1 stores line."
        },
        {
          "pinId": "d17-p08",
          "contextLabel": "Voice · Line 07",
          "timestamp": "23 Feb 15:20",
          "actor": "Jointing room",
          "sourceIp": "10.60.1.11",
          "action": "Opened",
          "target": "Button",
          "outcome": "30 SEC",
          "detail": "1 joint line."
        },
        {
          "pinId": "d17-p09",
          "contextLabel": "Voice · Line 08",
          "timestamp": "24 Feb 12:40",
          "actor": "Mess",
          "sourceIp": "10.60.1.22",
          "action": "Opened",
          "target": "Word",
          "outcome": "2 MIN 11",
          "detail": "Nothing written."
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "register",
      "code": "STORES-18",
      "title": "Galley and Small Stores",
      "subtitle": "For delivery on Wednesday 1 March",
      "categoryLabel": "STORES LIST",
      "date": "25 Feb 2028",
      "author": "Leadsman stores list, pencil by the cook",
      "headerNotePin": {
        "pinId": "d18-p01",
        "contextLabel": "Stores · Heading",
        "text": "Twenty-four people for fourteen days. Printed on Friday 25 February."
      },
      "columns": [
        "Item",
        "Quantity",
        "How it got here",
        "Cook’s pencil"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Stores · Row 01, Item",
              "text": "Potatoes"
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Stores · Row 01, Quantity",
              "text": "150 kg"
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Stores · Row 01, How it got here",
              "text": "Typed by P. Gomersall"
            },
            {
              "pinId": "d18-p05",
              "contextLabel": "Stores · Row 01, Cook’s pencil",
              "text": "Not the washed ones"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d18-p06",
              "contextLabel": "Stores · Row 02, Item",
              "text": "Cocoa"
            },
            {
              "pinId": "d18-p07",
              "contextLabel": "Stores · Row 02, Quantity",
              "text": "6 kg"
            },
            {
              "pinId": "d18-p08",
              "contextLabel": "Stores · Row 02, How it got here",
              "text": "Typed by P. Gomersall"
            },
            {
              "pinId": "d18-p09",
              "contextLabel": "Stores · Row 02, Cook’s pencil",
              "text": "Night watch"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d18-p10",
              "contextLabel": "Stores · Row 03, Item",
              "text": "Birthday candles"
            },
            {
              "pinId": "d18-p11",
              "contextLabel": "Stores · Row 03, Quantity",
              "text": "16"
            },
            {
              "pinId": "d18-p12",
              "contextLabel": "Stores · Row 03, How it got here",
              "text": "Spoken, mess, 17 February 21:52"
            },
            {
              "pinId": "d18-p13",
              "contextLabel": "Stores · Row 03, Cook’s pencil",
              "text": "I never ordered these. Who knows about these?"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d18-p14",
              "contextLabel": "Stores · Row 04, Item",
              "text": "Cooking chocolate"
            },
            {
              "pinId": "d18-p15",
              "contextLabel": "Stores · Row 04, Quantity",
              "text": "2 kg"
            },
            {
              "pinId": "d18-p16",
              "contextLabel": "Stores · Row 04, How it got here",
              "text": "Typed by P. Gomersall"
            },
            {
              "pinId": "d18-p17",
              "contextLabel": "Stores · Row 04, Cook’s pencil",
              "text": "Never you mind"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d18-p18",
              "contextLabel": "Stores · Row 05, Item",
              "text": "Heat-printing rolls"
            },
            {
              "pinId": "d18-p19",
              "contextLabel": "Stores · Row 05, Quantity",
              "text": "12"
            },
            {
              "pinId": "d18-p20",
              "contextLabel": "Stores · Row 05, How it got here",
              "text": "Typed by T. Oxtoby"
            },
            {
              "pinId": "d18-p21",
              "contextLabel": "Stores · Row 05, Cook’s pencil",
              "text": "For the printer in the jointing room"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d18-p22",
              "contextLabel": "Stores · Row 06, Item",
              "text": "Plastic pockets, A5"
            },
            {
              "pinId": "d18-p23",
              "contextLabel": "Stores · Row 06, Quantity",
              "text": "100"
            },
            {
              "pinId": "d18-p24",
              "contextLabel": "Stores · Row 06, How it got here",
              "text": "Typed by T. Oxtoby"
            },
            {
              "pinId": "d18-p25",
              "contextLabel": "Stores · Row 06, Cook’s pencil",
              "text": "For the red binder"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d18-p26",
              "contextLabel": "Stores · Row 07, Item",
              "text": "Left-handed peeler"
            },
            {
              "pinId": "d18-p27",
              "contextLabel": "Stores · Row 07, Quantity",
              "text": "1"
            },
            {
              "pinId": "d18-p28",
              "contextLabel": "Stores · Row 07, How it got here",
              "text": "Typed by P. Gomersall"
            },
            {
              "pinId": "d18-p29",
              "contextLabel": "Stores · Row 07, Cook’s pencil",
              "text": "For T.O. on spud duty. I am tired of watching"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d18-p30",
              "contextLabel": "Stores · Row 08, Item",
              "text": "Budgie seed"
            },
            {
              "pinId": "d18-p31",
              "contextLabel": "Stores · Row 08, Quantity",
              "text": "1 bag"
            },
            {
              "pinId": "d18-p32",
              "contextLabel": "Stores · Row 08, How it got here",
              "text": "Spoken, mess, 19 February 20:37"
            },
            {
              "pinId": "d18-p33",
              "contextLabel": "Stores · Row 08, Cook’s pencil",
              "text": "We have no budgie. Solly was telling us about his"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d18-p34",
              "contextLabel": "Stores · Row 09, Item",
              "text": "Receipts"
            },
            {
              "pinId": "d18-p35",
              "contextLabel": "Stores · Row 09, Quantity",
              "text": "–"
            },
            {
              "pinId": "d18-p36",
              "contextLabel": "Stores · Row 09, How it got here",
              "text": "Typed by P. Gomersall"
            },
            {
              "pinId": "d18-p37",
              "contextLabel": "Stores · Row 09, Cook’s pencil",
              "text": "Ask the chandler for ordinary paper ones. The shop-till sort go white on my dry shelf before I can claim"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d18-p38",
              "contextLabel": "Stores · Row 10, Item",
              "text": "Marmalade"
            },
            {
              "pinId": "d18-p39",
              "contextLabel": "Stores · Row 10, Quantity",
              "text": "12 jars"
            },
            {
              "pinId": "d18-p40",
              "contextLabel": "Stores · Row 10, How it got here",
              "text": "Typed by P. Gomersall"
            },
            {
              "pinId": "d18-p41",
              "contextLabel": "Stores · Row 10, Cook’s pencil",
              "text": "Captain. Thick cut"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "policy",
      "code": "HANDBOOK-19",
      "title": "Leadsman Handbook",
      "subtitle": "For the people who fit it",
      "categoryLabel": "HANDBOOK",
      "date": "10 Jan 2028",
      "author": "Bettina Frayling",
      "docControl": {
        "versionPin": {
          "pinId": "d19-p01",
          "contextLabel": "Handbook · Edition",
          "text": "Issue 14, 10 January 2028"
        },
        "ownerPin": {
          "pinId": "d19-p02",
          "contextLabel": "Handbook · Keeper",
          "text": "B. Frayling"
        },
        "reviewCyclePin": {
          "pinId": "d19-p03",
          "contextLabel": "Handbook · Review",
          "text": "When somebody rings me about it"
        },
        "classificationPin": {
          "pinId": "d19-p04",
          "contextLabel": "Handbook · Who may read it",
          "text": "Fitters. Customers may ask"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Finding a break",
          "clauses": [
            {
              "pinId": "d19-p05",
              "contextLabel": "Handbook · Glass figure",
              "text": "A new cable starts with the house figure for its glass. Type over it when the maker’s papers come."
            },
            {
              "pinId": "d19-p06",
              "contextLabel": "Handbook · Sum",
              "text": "Distance is worked out from the echo time and the glass figure."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Counting cable",
          "clauses": [
            {
              "pinId": "d19-p07",
              "contextLabel": "Handbook · Wheel",
              "text": "The counter adds one metre for each turn of the wheel. Measure round the tyre after every 50 kilometres."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Joints",
          "clauses": [
            {
              "pinId": "d19-p08",
              "contextLabel": "Handbook · Marker",
              "text": "The picture reader finds the marker ball, calls it 1.5 mm and sizes everything else from that."
            },
            {
              "pinId": "d19-p09",
              "contextLabel": "Handbook · Card",
              "text": "The maker’s name comes from the card in the slot. The unit does not ask again while the card is in."
            },
            {
              "pinId": "d19-p10",
              "contextLabel": "Handbook · Printing",
              "text": "The sheet prints when a record is closed. Rolls are the customer’s to buy."
            },
            {
              "pinId": "d19-p11",
              "contextLabel": "Handbook · Closing",
              "text": "A closed record is sealed with a number made from its contents. The seal is checked every night. None has failed."
            }
          ]
        },
        {
          "number": "4",
          "heading": "Voice",
          "clauses": [
            {
              "pinId": "d19-p12",
              "contextLabel": "Handbook · Opening",
              "text": "A unit opens when its button is pressed, or when it hears “log”. It closes after 40 seconds of quiet. Fitted this way so that gloves can stay on. Set a bridge unit to button only, because of the deck log."
            },
            {
              "pinId": "d19-p13",
              "contextLabel": "Handbook · Lines",
              "text": "Speech is turned into lines and sorted: joint, chart, stores, crew. The sound is thrown away."
            }
          ]
        },
        {
          "number": "5",
          "heading": "The guard",
          "clauses": [
            {
              "pinId": "d19-p14",
              "contextLabel": "Handbook · Quiet List",
              "text": "Some owners do not want their own vessels called. Give those names to the guard desk before the first night."
            }
          ]
        },
        {
          "number": "6",
          "heading": "The dish",
          "clauses": [
            {
              "pinId": "d19-p15",
              "contextLabel": "Handbook · Fitting",
              "text": "As high on the mast as the owner will let you. Keep it clear of the funnel and the crane."
            },
            {
              "pinId": "d19-p16",
              "contextLabel": "Handbook · Without a link",
              "text": "The screens keep the last page that they had. They take in nothing new, and send nothing."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "brief",
      "code": "PILOT-20",
      "title": "Pilot Notes: Cowl Sound",
      "subtitle": "Seventh in a set of thirty",
      "categoryLabel": "PILOT NOTES",
      "date": "14 Mar 2024",
      "author": "Torquil Haddesley",
      "fromRole": "Torquil Haddesley, Master",
      "toRole": "Whoever has the ship after me",
      "metadataRows": [
        {
          "label": "Chart",
          "valuePin": {
            "pinId": "d20-p01",
            "contextLabel": "Pilot · Chart",
            "text": "Society chart 7, corrected to 8 March 2024"
          }
        },
        {
          "label": "Tides",
          "valuePin": {
            "pinId": "d20-p02",
            "contextLabel": "Pilot · Tides",
            "text": "Two knots, east and west"
          }
        },
        {
          "label": "Good for",
          "valuePin": {
            "pinId": "d20-p03",
            "contextLabel": "Pilot · Good for",
            "text": "Shelter from the south and south-west"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d20-p04",
          "contextLabel": "Pilot · The Cowl",
          "text": "The Cowl is an island with one side. From the south it is a green hill with sheep on it. On the north it has been cut off with a knife, 348 metres straight down into the Sound."
        },
        {
          "pinId": "d20-p05",
          "contextLabel": "Pilot · The cable",
          "text": "Our cable runs east and west through the Sound, four cables north of the cliff. That is 740 metres. Lay your anchor well inside it or well outside it."
        },
        {
          "pinId": "d20-p06",
          "contextLabel": "Pilot · The bottom",
          "text": "Rock, with sand in the cracks. An anchor holds until it does not."
        },
        {
          "pinId": "d20-p07",
          "contextLabel": "Pilot · The light",
          "text": "It is a dark place. The noon sun does not clear the top, seen from the cable, until about 8 March. I once worked there for four days in January with the deck lights on at midday."
        },
        {
          "pinId": "d20-p08",
          "contextLabel": "Pilot · The birds",
          "text": "In June the whole face is guillemots, and nobody can hear an order on deck."
        },
        {
          "pinId": "d20-p09",
          "contextLabel": "Pilot · Company",
          "text": "Davy Torrisdale showed me this anchorage in 2003. He said that it was the best shelter in the islands and that I would hate it."
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "policy",
      "code": "BOOK-21",
      "title": "The Jointing-Room Book",
      "subtitle": "Copied out from forty years of pages",
      "categoryLabel": "JOINTING BOOK",
      "date": "24 Feb 2028",
      "author": "Wilf Cattermoss",
      "docControl": {
        "versionPin": {
          "pinId": "d21-p01",
          "contextLabel": "Bench · Edition",
          "text": "Second book. The first one got wet"
        },
        "ownerPin": {
          "pinId": "d21-p02",
          "contextLabel": "Bench · Keeper",
          "text": "W. Cattermoss, and then whoever comes next"
        },
        "reviewCyclePin": {
          "pinId": "d21-p03",
          "contextLabel": "Bench · Review",
          "text": "When I learn something"
        },
        "classificationPin": {
          "pinId": "d21-p04",
          "contextLabel": "Bench · Who may read it",
          "text": "Anybody with clean hands"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "How it is done",
          "clauses": [
            {
              "pinId": "d21-p05",
              "contextLabel": "Bench · Clean",
              "text": "Wash your hands. Wash them again. The glass is as thin as a hair, and one speck of dirt will spoil it."
            },
            {
              "pinId": "d21-p06",
              "contextLabel": "Bench · Binding",
              "text": "Bind the joint with wire before you mould it. Work away from yourself with your good hand. Mine climbs to the right like the thread on a screw. My old chief’s climbed to the left, and it used to annoy him to pass me the pliers. Either is sound."
            },
            {
              "pinId": "d21-p07",
              "contextLabel": "Bench · Name",
              "text": "Put your name to it. Your own."
            }
          ]
        },
        {
          "number": "2",
          "heading": "The picture",
          "clauses": [
            {
              "pinId": "d21-p08",
              "contextLabel": "Bench · Ball",
              "text": "The steel ball goes in the corner of every picture. Same ball since 1989, it lives in a tobacco tin and a bubble on the limit is a third as wide as the ball. Measure the ball first and then the bubble."
            },
            {
              "pinId": "d21-p09",
              "contextLabel": "Bench · Limit",
              "text": "No bubble over one millimetre across. If there is, cut the joint out and make it again. I have cut out nineteen of mine."
            },
            {
              "pinId": "d21-p10",
              "contextLabel": "Bench · Number",
              "text": "Stand the lead number the right way round, so that you know which way you are looking at it."
            }
          ]
        },
        {
          "number": "3",
          "heading": "This winter",
          "clauses": [
            {
              "pinId": "d21-p11",
              "contextLabel": "Bench · Light lost",
              "text": "My own meter, joints 6 to 14, in order: .03, .04, .03, .05, .02, .03, .03, .02, .02. The machine and I agree."
            },
            {
              "pinId": "d21-p12",
              "contextLabel": "Bench · T.O.",
              "text": "She has the hands for it. She gets the glass right first time and I have not had to tell her twice since the first week of December."
            },
            {
              "pinId": "d21-p13",
              "contextLabel": "Bench · Ticket rule",
              "text": "Eight joints, own name, watched by a ticket-holder. Then the test."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "email",
      "code": "MAIL-22",
      "title": "The Operations Manager’s Emails",
      "subtitle": "Seven messages in February",
      "categoryLabel": "EMAILS",
      "date": "25 Feb 2028",
      "author": "Lorna Quarmby",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Lorna Quarmby",
          "to": "Torquil Haddesley",
          "sentAt": "18 February 2028, 08:40",
          "subject": "Wilf",
          "headerPin": {
            "pinId": "d22-p01",
            "contextLabel": "Mail · First, heading",
            "text": "From Lorna Quarmby, 18 February 2028, 08:40"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p02",
              "contextLabel": "Mail · First, mug",
              "text": "I understand that Wilf cannot hold a full mug. How long have you known? I have booked him to see the doctor on Thursday 2 March. If he is not fit I need it in writing before he is paid off."
            }
          ]
        },
        {
          "messageId": "m-02",
          "from": "Torquil Haddesley",
          "to": "Lorna Quarmby",
          "sentAt": "18 February 2028, 09:15",
          "subject": "Re: Wilf",
          "headerPin": {
            "pinId": "d22-p03",
            "contextLabel": "Mail · Second, heading",
            "text": "From Torquil Haddesley, 18 February 2028, 09:15"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p04",
              "contextLabel": "Mail · Second, asks",
              "text": "Nobody has said a word of this to me. Who told you?"
            }
          ]
        },
        {
          "messageId": "m-03",
          "from": "Lorna Quarmby",
          "to": "Torquil Haddesley",
          "sentAt": "18 February 2028, 09:21",
          "subject": "Re: Wilf",
          "headerPin": {
            "pinId": "d22-p05",
            "contextLabel": "Mail · Third, heading",
            "text": "From Lorna Quarmby, 18 February 2028, 09:21"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p06",
              "contextLabel": "Mail · Third, answers",
              "text": "It was in front of me when I came in this morning. I supposed that you had sent it. If you did not, then the apprentice did, and I think the better of her."
            }
          ]
        },
        {
          "messageId": "m-04",
          "from": "Tollbeck Shipbreaking",
          "to": "Lorna Quarmby",
          "sentAt": "21 February 2028, 14:02",
          "subject": "LONG MEMORY",
          "headerPin": {
            "pinId": "d22-p07",
            "contextLabel": "Mail · Fourth, heading",
            "text": "From Tollbeck Shipbreaking, 21 February 2028, 14:02"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p08",
              "contextLabel": "Mail · Fourth, offer",
              "text": "We can hold the brake, the two drums and the bell until 10 March. After that she is cut up. Eleven thousand for the lot, and you collect."
            }
          ]
        },
        {
          "messageId": "m-05",
          "from": "Lorna Quarmby",
          "to": "Tollbeck Shipbreaking",
          "sentAt": "21 February 2028, 14:30",
          "subject": "Re: LONG MEMORY",
          "headerPin": {
            "pinId": "d22-p09",
            "contextLabel": "Mail · Fifth, heading",
            "text": "From Lorna Quarmby, 21 February 2028, 14:30"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p10",
              "contextLabel": "Mail · Fifth, secret",
              "text": "Agreed. Please do not telephone the office again. I do not want the ship to hear of this until it is done."
            }
          ]
        },
        {
          "messageId": "m-06",
          "from": "Lorna Quarmby",
          "to": "Crispian Yaxley",
          "sentAt": "24 February 2028, 16:10",
          "subject": "Blank sheets",
          "headerPin": {
            "pinId": "d22-p11",
            "contextLabel": "Mail · Sixth, heading",
            "text": "From Lorna Quarmby, 24 February 2028, 16:10"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p12",
              "contextLabel": "Mail · Sixth, binder",
              "text": "The red binder has six sheets in it with nothing on them. They are the six oldest. Mr Cattermoss kept the binder and Mr Cattermoss is leaving. I should like to know what was on them before I shake his hand."
            }
          ]
        },
        {
          "messageId": "m-07",
          "from": "Crispian Yaxley",
          "to": "Lorna Quarmby",
          "sentAt": "25 February 2028, 09:05",
          "subject": "Re: Blank sheets",
          "headerPin": {
            "pinId": "d22-p13",
            "contextLabel": "Mail · Seventh, heading",
            "text": "From Crispian Yaxley, 25 February 2028, 09:05"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p14",
              "contextLabel": "Mail · Seventh, copies",
              "text": "Our copies of 1 to 5 have gone, I am afraid. They pass out of our store at 90 days, and number 6 goes on Tuesday. I’m so sorry that you have had this to deal with. It does look, if I may say so, as though somebody took care over which ones."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "register",
      "code": "BINDER-23",
      "title": "What Is in the Red Binder",
      "subtitle": "Fourteen printed joint sheets",
      "categoryLabel": "BINDER CHECK",
      "date": "24 Feb 2028",
      "author": "Tansy Oxtoby",
      "headerNotePin": {
        "pinId": "d23-p01",
        "contextLabel": "Binder · Heading",
        "text": "Checked at the galley table on Thursday 24 February. Fourteen sheets, all present, each in its plastic pocket. The binder lives on the shelf over the range, which is the only dry shelf in the ship."
      },
      "columns": [
        "Sheet",
        "Printed",
        "What can be read"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d23-p02",
              "contextLabel": "Binder · Row 01, Sheet",
              "text": "1"
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "Binder · Row 01, Printed",
              "text": "Tue 14 Sep"
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "Binder · Row 01, What can be read",
              "text": "Nothing"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d23-p05",
              "contextLabel": "Binder · Row 02, Sheet",
              "text": "2"
            },
            {
              "pinId": "d23-p06",
              "contextLabel": "Binder · Row 02, Printed",
              "text": "Tue 28 Sep"
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "Binder · Row 02, What can be read",
              "text": "Nothing"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d23-p08",
              "contextLabel": "Binder · Row 03, Sheet",
              "text": "3"
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "Binder · Row 03, Printed",
              "text": "Tue 12 Oct"
            },
            {
              "pinId": "d23-p10",
              "contextLabel": "Binder · Row 03, What can be read",
              "text": "Nothing"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d23-p11",
              "contextLabel": "Binder · Row 04, Sheet",
              "text": "4"
            },
            {
              "pinId": "d23-p12",
              "contextLabel": "Binder · Row 04, Printed",
              "text": "Wed 27 Oct"
            },
            {
              "pinId": "d23-p13",
              "contextLabel": "Binder · Row 04, What can be read",
              "text": "Nothing"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d23-p14",
              "contextLabel": "Binder · Row 05, Sheet",
              "text": "5"
            },
            {
              "pinId": "d23-p15",
              "contextLabel": "Binder · Row 05, Printed",
              "text": "Tue 9 Nov"
            },
            {
              "pinId": "d23-p16",
              "contextLabel": "Binder · Row 05, What can be read",
              "text": "Nothing"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d23-p17",
              "contextLabel": "Binder · Row 06, Sheet",
              "text": "6"
            },
            {
              "pinId": "d23-p18",
              "contextLabel": "Binder · Row 06, Printed",
              "text": "Wed 1 Dec"
            },
            {
              "pinId": "d23-p19",
              "contextLabel": "Binder · Row 06, What can be read",
              "text": "Nothing. Held to the window: perhaps a 6"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d23-p20",
              "contextLabel": "Binder · Row 07, Sheet",
              "text": "7"
            },
            {
              "pinId": "d23-p21",
              "contextLabel": "Binder · Row 07, Printed",
              "text": "Thu 9 Dec"
            },
            {
              "pinId": "d23-p22",
              "contextLabel": "Binder · Row 07, What can be read",
              "text": "A grey line and half a date"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d23-p23",
              "contextLabel": "Binder · Row 08, Sheet",
              "text": "8"
            },
            {
              "pinId": "d23-p24",
              "contextLabel": "Binder · Row 08, Printed",
              "text": "Wed 15 Dec"
            },
            {
              "pinId": "d23-p25",
              "contextLabel": "Binder · Row 08, What can be read",
              "text": "The date, and W. CATT"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d23-p26",
              "contextLabel": "Binder · Row 09, Sheet",
              "text": "9"
            },
            {
              "pinId": "d23-p27",
              "contextLabel": "Binder · Row 09, Printed",
              "text": "Wed 12 Jan"
            },
            {
              "pinId": "d23-p28",
              "contextLabel": "Binder · Row 09, What can be read",
              "text": "Most of it, pale brown"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d23-p29",
              "contextLabel": "Binder · Row 10, Sheet",
              "text": "10"
            },
            {
              "pinId": "d23-p30",
              "contextLabel": "Binder · Row 10, Printed",
              "text": "Tue 18 Jan"
            },
            {
              "pinId": "d23-p31",
              "contextLabel": "Binder · Row 10, What can be read",
              "text": "Most of it, brown"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d23-p32",
              "contextLabel": "Binder · Row 11, Sheet",
              "text": "11"
            },
            {
              "pinId": "d23-p33",
              "contextLabel": "Binder · Row 11, Printed",
              "text": "Mon 24 Jan"
            },
            {
              "pinId": "d23-p34",
              "contextLabel": "Binder · Row 11, What can be read",
              "text": "All of it, faint"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d23-p35",
              "contextLabel": "Binder · Row 12, Sheet",
              "text": "12"
            },
            {
              "pinId": "d23-p36",
              "contextLabel": "Binder · Row 12, Printed",
              "text": "Wed 2 Feb"
            },
            {
              "pinId": "d23-p37",
              "contextLabel": "Binder · Row 12, What can be read",
              "text": "All of it"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d23-p38",
              "contextLabel": "Binder · Row 13, Sheet",
              "text": "13"
            },
            {
              "pinId": "d23-p39",
              "contextLabel": "Binder · Row 13, Printed",
              "text": "Tue 15 Feb"
            },
            {
              "pinId": "d23-p40",
              "contextLabel": "Binder · Row 13, What can be read",
              "text": "All of it"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d23-p41",
              "contextLabel": "Binder · Row 14, Sheet",
              "text": "14"
            },
            {
              "pinId": "d23-p42",
              "contextLabel": "Binder · Row 14, Printed",
              "text": "Wed 23 Feb"
            },
            {
              "pinId": "d23-p43",
              "contextLabel": "Binder · Row 14, What can be read",
              "text": "All of it, black"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-24",
      "kind": "log",
      "code": "PIER-24",
      "title": "Hasp Pier Book",
      "subtitle": "North Ulsay, two days in February",
      "categoryLabel": "PIER BOOK",
      "date": "11 Feb 2028",
      "author": "The piermaster, Hasp",
      "systemName": "Paper book, Hasp pier. Seven sea miles from Cowl Sound",
      "queryWindowPin": {
        "pinId": "d24-p01",
        "contextLabel": "Pier · Range",
        "text": "Wednesday 9 to Friday 11 February. Everything that came or went."
      },
      "entries": [
        {
          "pinId": "d24-p02",
          "contextLabel": "Pier · Line 01",
          "timestamp": "9 Feb 08:00",
          "actor": "Ferry",
          "sourceIp": "–",
          "action": "Cancelled",
          "target": "Hasp",
          "outcome": "WIND",
          "detail": "Told eleven people."
        },
        {
          "pinId": "d24-p03",
          "contextLabel": "Pier · Line 02",
          "timestamp": "9 Feb 16:20",
          "actor": "HAVERSTRAND TERN",
          "sourceIp": "–",
          "action": "Arrived",
          "target": "North berth",
          "outcome": "SHELTER",
          "detail": "Workboat, Norwegian. Crew of three, all sick."
        },
        {
          "pinId": "d24-p04",
          "contextLabel": "Pier · Line 03",
          "timestamp": "10 Feb 03:55",
          "actor": "FAIR ANNET",
          "sourceIp": "–",
          "action": "Arrived",
          "target": "South berth",
          "outcome": "TIED UP",
          "detail": "Took her lines myself. Net dry on the drum. Skipper came in for tea and complained about the call."
        },
        {
          "pinId": "d24-p05",
          "contextLabel": "Pier · Line 04",
          "timestamp": "10 Feb 04:20",
          "actor": "Piermaster",
          "sourceIp": "–",
          "action": "Telephoned",
          "target": "Skipper’s wife",
          "outcome": "NO LINE",
          "detail": "Tried to ring to say that he was in. Dead. It had worked at four, for the weather."
        },
        {
          "pinId": "d24-p06",
          "contextLabel": "Pier · Line 05",
          "timestamp": "11 Feb 08:00",
          "actor": "HAVERSTRAND TERN",
          "sourceIp": "–",
          "action": "Left",
          "target": "North berth",
          "outcome": "GONE",
          "detail": "Had not moved since Wednesday. Left us a cheese."
        }
      ]
    },
    {
      "id": "doc-25",
      "kind": "notes",
      "code": "PLAN-25",
      "title": "Repair Plan, First Meeting",
      "subtitle": "In the chartroom",
      "categoryLabel": "MEETING NOTES",
      "date": "22 Feb 2028",
      "author": "Ikenna Strood",
      "meetingLocation": "Chartroom, C.S. Long Patience",
      "attendeesPin": {
        "pinId": "d25-p01",
        "contextLabel": "Repair · Present",
        "text": "I. Strood, Captain Haddesley, W. Cattermoss, T. Oxtoby, S. Marchbanks (bosun). C. Yaxley by telephone from Ipswich."
      },
      "agendaItems": [
        {
          "heading": "Where",
          "entries": [
            {
              "pinId": "d25-p02",
              "contextLabel": "Repair · Position",
              "text": "Leadsman gives 52.6 km. That is sand, in open water, a kilometre clear of the Sound."
            },
            {
              "pinId": "d25-p03",
              "contextLabel": "Repair · Island test",
              "text": "Mrs Torrisdale measured 33.0 km from her end on 11 February, with one of the same testers, fresh out of the box. With 52.6 that makes the cable longer than the route table does. I take it that the table is out of date. There was a repair in 2021."
            }
          ]
        },
        {
          "heading": "What with",
          "entries": [
            {
              "pinId": "d25-p04",
              "contextLabel": "Repair · Sand",
              "text": "On sand we need 2,400 metres of single armour. We have 5,376."
            },
            {
              "pinId": "d25-p05",
              "contextLabel": "Repair · Rock",
              "text": "The captain asked what we should need on the Ledge. 2,900 metres of double armour, because all of it is renewed from sand to sand, with enough over to bring both ends to the surface. We have 3,000. He asked twice."
            }
          ]
        },
        {
          "heading": "How long",
          "entries": [
            {
              "pinId": "d25-p06",
              "contextLabel": "Repair · Days",
              "text": "Three days and three nights over the break, without moving off."
            },
            {
              "pinId": "d25-p07",
              "contextLabel": "Repair · Ipswich",
              "text": "Mr Yaxley said that his people would be on the link day and night and would check each joint picture before the cable went over the side."
            }
          ]
        },
        {
          "heading": "Who",
          "entries": [
            {
              "pinId": "d25-p08",
              "contextLabel": "Repair · Jointer",
              "text": "W. Cattermoss is ashore from noon on Friday 3 March. T. Oxtoby has no ticket. A relief has been asked for. If none comes it will have to be T. Oxtoby, and she must be tested first."
            },
            {
              "pinId": "d25-p09",
              "contextLabel": "Repair · Cake",
              "text": "Not to be discussed in this room, as the chief jointer is in it."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d25-p10",
          "contextLabel": "Repair · Action 1",
          "text": "I. Strood to send the position to the office. Done."
        },
        {
          "pinId": "d25-p11",
          "contextLabel": "Repair · Action 2",
          "text": "S. Marchbanks to find the second grapnel."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-11",
      "title": "The draft contract",
      "providerName": "Sheercleat Systems Ltd",
      "description": "Records, the guard, remote help and leaving, with the one schedule.",
      "slotCost": 2
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "Pages from the deck log",
      "providerName": "Torquil Haddesley",
      "description": "Seven days, among them the night of 9 February and last weekend’s loading.",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "The route table",
      "providerName": "Society cable office",
      "description": "The whole cable in six sections: how long, what it lies on, what it is made of.",
      "slotCost": 1
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "The tank plan",
      "providerName": "Sheercleat Systems Ltd",
      "description": "What is in each tank by the system’s book, and how much makes one layer.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "The cable maker’s certificate",
      "providerName": "Erithmere Cables",
      "description": "Papers that came with the new drum: length, glass and finish.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "Satellite link record",
      "providerName": "Sheercleat Systems Ltd",
      "description": "When and where the ship was out of touch, and in what weather.",
      "slotCost": 2
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "Voice desk record",
      "providerName": "Sheercleat Systems Ltd",
      "description": "Two weeks of openings of the units in the ship.",
      "slotCost": 2
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "Galley and small stores list",
      "providerName": "Perpetua Gomersall",
      "description": "This week’s order, with her remarks in pencil.",
      "slotCost": 2
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "The fitter’s handbook",
      "providerName": "Bettina Frayling",
      "description": "How Leadsman is set up, and what it does until somebody changes it.",
      "slotCost": 3
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "Pilot notes for Cowl Sound",
      "providerName": "Torquil Haddesley",
      "description": "His own description of the place where the ship sheltered.",
      "slotCost": 2
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "The jointing-room book",
      "providerName": "Wilf Cattermoss",
      "description": "How a joint is bound, pictured and measured, and this winter’s notes.",
      "slotCost": 2
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "The operations manager’s emails",
      "providerName": "Lorna Quarmby",
      "description": "Seven from February, about Wilf, the binder and the shipbreakers.",
      "slotCost": 2
    },
    {
      "id": "req-13",
      "documentId": "doc-23",
      "title": "A check of the red binder",
      "providerName": "Tansy Oxtoby",
      "description": "Fourteen printed joint sheets, and what can be read on each.",
      "slotCost": 2
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "The pier book at Hasp",
      "providerName": "The piermaster, Hasp",
      "description": "Who came in and who went out, 9 to 11 February.",
      "slotCost": 1
    },
    {
      "id": "req-15",
      "documentId": "doc-25",
      "title": "The repair plan",
      "providerName": "Ikenna Strood",
      "description": "Where, what with, how long and who. Mrs Torrisdale’s measurement is in it.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Torquil Haddesley",
      "role": "Master",
      "organisation": "C.S. Long Patience",
      "location": "Port Brannoch",
      "tileAccent": "ultraviolet",
      "portraitVariant": 3,
      "slotCost": 2,
      "bio": "Fifty-nine. Speaks as if every word had to be paid for. Has a good reading voice and will not say how he knows.",
      "openingLine": "Mind the step. Everybody says that they will and nobody does. Sit where you like, except there.",
      "defaultPinReaction": "That is outside my knowledge. I prefer to say so.",
      "questions": [
        {
          "id": "i01-q1",
          "prompt": "Tell me about the night of the ninth.",
          "response": "We ran for the Cowl at dusk. The anchor dragged at twenty to four and held again before half past. It is all in the log. I have read that page several times since.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Torquil Haddesley · Answer 1"
        },
        {
          "id": "i01-q2",
          "prompt": "Why did you ask for the insurers’ letter to wait?",
          "response": "Because a letter like that can’t be unsent. Davy Torrisdale is a careless man with a fence and a careful one with a net. I should want to know exactly where the break is. A kilometre matters to me.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Torquil Haddesley · Answer 2"
        },
        {
          "id": "i01-q3",
          "prompt": "How do you and Mrs Quarmby get on?",
          "response": "We are civil. She had the house and I had the ship, and I think that each of us believes the other did better.",
          "responsePinId": "i01-p03",
          "responseContextLabel": "Torquil Haddesley · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i01-r1",
          "triggerPinIds": [
            "d10-p07",
            "d05-p11",
            "d08-p14"
          ],
          "reaction": "It is a children’s book. The telephones went, and with them the evening programme. There are fourteen children at the school on Little Ulsay. I read a chapter at half past seven. I did not write it in the radio book because Mr Strood reads the radio book. Kindly keep it to yourself.",
          "reactionPinId": "i01-p04",
          "reactionContextLabel": "Torquil Haddesley · Reply 1"
        },
        {
          "id": "i01-r2",
          "triggerPinIds": [
            "d04-p07",
            "d04-p08",
            "d04-p05",
            "d25-p02"
          ],
          "reaction": "Fifty-two point six. I hold on to that figure. It is open water, and I was not in open water. If it were wrong by much I should have to think again about a number of things.",
          "reactionPinId": "i01-p05",
          "reactionContextLabel": "Torquil Haddesley · Reply 2"
        },
        {
          "id": "i01-r3",
          "triggerPinIds": [
            "d12-p08",
            "d15-p06"
          ],
          "reaction": "The mate thought that it was old net. I went and found it in the rubbish. It smelled of tar. Net has not been tarred for fifty years.",
          "reactionPinId": "i01-p06",
          "reactionContextLabel": "Torquil Haddesley · Reply 3"
        },
        {
          "id": "i01-r4",
          "triggerPinIds": [
            "d10-p03"
          ],
          "reaction": "The office could not raise us and we could not raise the office. We had the radio, and the radio was busy with a trawler off the north end. I thought no more about it at the time.",
          "reactionPinId": "i01-p07",
          "reactionContextLabel": "Torquil Haddesley · Reply 4"
        },
        {
          "id": "i01-r5",
          "triggerPinIds": [
            "d04-p01",
            "d05-p07"
          ],
          "reaction": "I have seen that sheet and I have seen Osla’s letter. I would ask you to read the deck log beside them. I should not like to put it to you in my own words.",
          "reactionPinId": "i01-p08",
          "reactionContextLabel": "Torquil Haddesley · Reply 5"
        },
        {
          "id": "i01-r6",
          "triggerPinIds": [
            "d12-p07",
            "d12-p04",
            "d12-p06",
            "d20-p05"
          ],
          "reaction": "Two cables off when I anchored. Four and a half when she held. Yes. I can subtract.",
          "reactionPinId": "i01-p09",
          "reactionContextLabel": "Torquil Haddesley · Reply 6",
          "early": {
            "questionId": "i01-q1",
            "reaction": "I write things down so that I need not be asked about them. It is a poor anchorage and it was a poor night. Will you take tea? There is a bun, if you have not already been given one.",
            "reactionPinId": "i01-p12",
            "reactionContextLabel": "Torquil Haddesley · Reply 9"
          }
        },
        {
          "id": "i01-r7",
          "triggerPinIds": [
            "d11-p12",
            "d19-p14"
          ],
          "reaction": "I asked for that in September. I did not want Ipswich ringing the bridge every time that we worked on our own cable. I did not think of it as hiding.",
          "reactionPinId": "i01-p10",
          "reactionContextLabel": "Torquil Haddesley · Reply 7"
        },
        {
          "id": "i01-r8",
          "triggerPinIds": [
            "d22-p02",
            "d22-p06",
            "d05-p15"
          ],
          "reaction": "I had to hear about Wilf’s hands from my former wife, by email, with a doctor’s appointment attached. He has not mentioned it to me. I have not mentioned it to him. We had a long talk about shackles.",
          "reactionPinId": "i01-p11",
          "reactionContextLabel": "Torquil Haddesley · Reply 8"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Wilf Cattermoss",
      "role": "Chief Jointer",
      "organisation": "C.S. Long Patience",
      "location": "Port Brannoch",
      "tileAccent": "amber",
      "portraitVariant": 5,
      "slotCost": 2,
      "bio": "Sixty-three until tomorrow. From Greenwich, where his mother wound cable. Talks to glass under his breath.",
      "openingLine": "Come in, shut that, don’t breathe on anything. You can breathe over there.",
      "defaultPinReaction": "Not my department. I do joints.",
      "questions": [
        {
          "id": "i02-q1",
          "prompt": "What makes a good joint?",
          "response": "Clean hands and no hurry. You strip it, you melt the glass together, you bind it, you mould it, you take its picture. Then you look at the picture yourself. I measure off the ball. It’s a three-millimetre ball, and if you know that, you know the size of everything else in the picture.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Wilf Cattermoss · Answer 1"
        },
        {
          "id": "i02-q2",
          "prompt": "What will you do on Saturday?",
          "response": "Sit in a chair that doesn’t move and be sick, I should think. I’ve got a sister in Deal. She’s bought me a slipper bath. I don’t know what message I’m meant to take from that.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Wilf Cattermoss · Answer 2"
        },
        {
          "id": "i02-q3",
          "prompt": "How is Miss Oxtoby getting on?",
          "response": "She’s the best I’ve had. I’ve told them. I wrote to the Chair. They look her up in the machine and it says she’s never touched a cable. I can’t say more than that without saying more than that.",
          "responsePinId": "i02-p03",
          "responseContextLabel": "Wilf Cattermoss · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i02-r1",
          "triggerPinIds": [
            "d07-p05",
            "d07-p09",
            "d07-p13",
            "d07-p17",
            "d07-p21",
            "d07-p25",
            "d07-p29",
            "d07-p33",
            "d07-p37",
            "d21-p06"
          ],
          "reaction": "You can see that, can you? Well. You’re the first that’s looked. Six is mine. The rest aren’t my way round. My hands went the first week of December. They shake. I clip my card in at eight o’clock because the box won’t start without one, and hers has never been set up to open it. Then I hold the lamp.",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Wilf Cattermoss · Reply 1",
          "early": {
            "questionId": "i02-q3",
            "reaction": "Them’s joints. They’ve all been done and they all passed, every one. I’m not going through my old joints in my last week, thank you. Mind that lamp.",
            "reactionPinId": "i02-p10",
            "reactionContextLabel": "Wilf Cattermoss · Reply 7"
          }
        },
        {
          "id": "i02-r2",
          "triggerPinIds": [
            "d10-p05",
            "d22-p12",
            "d22-p14",
            "d23-p04",
            "d23-p19",
            "d23-p01"
          ],
          "reaction": "She thinks I’ve pulled them? What with? They come out of that printer like a bus ticket and I put them in a pocket and I put the pocket on the shelf. I’ve not opened it since. I never had a sheet go blank in the old book. That was ink.",
          "reactionPinId": "i02-p05",
          "reactionContextLabel": "Wilf Cattermoss · Reply 2"
        },
        {
          "id": "i02-r3",
          "triggerPinIds": [
            "d05-p15",
            "d10-p06"
          ],
          "reaction": "It’s all true, what I wrote. She should sit the test. I’m not a man for letters, and I left out more than I put in. If you’ve got the pictures there, get them out.",
          "reactionPinId": "i02-p06",
          "reactionContextLabel": "Wilf Cattermoss · Reply 3"
        },
        {
          "id": "i02-r4",
          "triggerPinIds": [
            "d07-p27",
            "d07-p01",
            "d19-p08"
          ],
          "reaction": "One and a half? That ball’s three. I’ve had it since 1989. Give me that. Number 12, point six. Double it. Oh, that’s no good. That’s coming out. Does she know?",
          "reactionPinId": "i02-p07",
          "reactionContextLabel": "Wilf Cattermoss · Reply 4"
        },
        {
          "id": "i02-r5",
          "triggerPinIds": [
            "d22-p02",
            "d22-p06",
            "d18-p10"
          ],
          "reaction": "I told one person about the mug and that was Perpetua, because she’d already noticed. She’d been doing me half cups since she put the Christmas tree up and never said a word. I thought the girl had gone to the office. I haven’t spoken to her properly for a week.",
          "reactionPinId": "i02-p08",
          "reactionContextLabel": "Wilf Cattermoss · Reply 5"
        },
        {
          "id": "i02-r6",
          "triggerPinIds": [
            "d21-p11"
          ],
          "reaction": "That’s my own meter. I check the machine every time and it’s right every time. I’ll give it that.",
          "reactionPinId": "i02-p09",
          "reactionContextLabel": "Wilf Cattermoss · Reply 6"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Tansy Oxtoby",
      "role": "Apprentice Jointer",
      "organisation": "C.S. Long Patience",
      "location": "Port Brannoch",
      "tileAccent": "mint",
      "portraitVariant": 1,
      "slotCost": 1,
      "bio": "Twenty-two. From Grimsby. Quick with her hands and quicker with an answer.",
      "openingLine": "I’ve got ten minutes and I’m covered in tar. Don’t shake that.",
      "defaultPinReaction": "Dunno. Is it meant to be something?",
      "questions": [
        {
          "id": "i03-q1",
          "prompt": "What do you do in the tank?",
          "response": "Walk round and round and count. It’s like being a very slow horse. Saturday was four layers, dead level, not a turn over. Sunday was six and seven turns. Mr Strood says that I must have lost count, because the wheel makes it more. I did it in chalk. It’s still on the wall.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Tansy Oxtoby · Answer 1"
        },
        {
          "id": "i03-q2",
          "prompt": "What do you do in the jointing room?",
          "response": "I pass Wilf things. Tweezers and that. He makes the joints. Ask him.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Tansy Oxtoby · Answer 2"
        },
        {
          "id": "i03-q3",
          "prompt": "Why is Wilf not speaking to you?",
          "response": "He thinks that I told the office something. I didn’t. I’d cut my own hand off first, and then I’d be no use to anyone, would I?",
          "responsePinId": "i03-p03",
          "responseContextLabel": "Tansy Oxtoby · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i03-r1",
          "triggerPinIds": [
            "d14-p04",
            "d14-p05",
            "d12-p10",
            "d09-p03",
            "d19-p07",
            "d14-p09",
            "d15-p03"
          ],
          "reaction": "Have you seen that tyre? It’s bald. I put a bit of string round it on Sunday, out of spite. Ninety-three centimetres. It’s soft rubber, and we’ve had five months of wire armour going under it like a file. I told Mr Strood, and he said that it had a certificate.",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Tansy Oxtoby · Reply 1"
        },
        {
          "id": "i03-r2",
          "triggerPinIds": [
            "d18-p29",
            "d21-p06",
            "d21-p12",
            "i04-p01",
            "i04-p07",
            "i02-p04"
          ],
          "reaction": "He’ll lose his pension if you write that down. Will he? I don’t know. Nobody will tell me. Eight. They’re all mine, seven to fourteen, and he watched every one. They’re good. Look at the light on them.",
          "reactionPinId": "i03-p05",
          "reactionContextLabel": "Tansy Oxtoby · Reply 2"
        },
        {
          "id": "i03-r3",
          "triggerPinIds": [
            "d10-p06"
          ],
          "reaction": "I know what it says on my card. I sat outside the door while they looked it up. Ask me something else.",
          "reactionPinId": "i03-p06",
          "reactionContextLabel": "Tansy Oxtoby · Reply 3"
        },
        {
          "id": "i03-r4",
          "triggerPinIds": [
            "d12-p11"
          ],
          "reaction": "Six and seven turns. I counted Sunday twice, because he’d gone on so much about Saturday.",
          "reactionPinId": "i03-p07",
          "reactionContextLabel": "Tansy Oxtoby · Reply 4"
        },
        {
          "id": "i03-r5",
          "triggerPinIds": [
            "d07-p27",
            "i02-p07",
            "d19-p08"
          ],
          "reaction": "Point six is all right. The limit’s one. The machine passed it. How do you mean, how big’s the ball?",
          "reactionPinId": "i03-p08",
          "reactionContextLabel": "Tansy Oxtoby · Reply 5"
        },
        {
          "id": "i03-r6",
          "triggerPinIds": [
            "d23-p04",
            "d23-p19",
            "d23-p22",
            "d23-p01",
            "d22-p12",
            "d18-p37"
          ],
          "reaction": "I thought that I’d got the wrong pockets. I had them all out on the galley table. The new ones are black and the old ones just aren’t there. Perpetua had one of her receipts out, moaning about it. I didn’t say it was Wilf. I never thought it was Wilf.",
          "reactionPinId": "i03-p09",
          "reactionContextLabel": "Tansy Oxtoby · Reply 6"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Perpetua Gomersall",
      "role": "Cook",
      "organisation": "C.S. Long Patience",
      "location": "Port Brannoch",
      "tileAccent": "coral",
      "portraitVariant": 4,
      "slotCost": 1,
      "bio": "Fifty-two. From Barnsley. Knows how everybody takes their tea and what they are not saying.",
      "openingLine": "You’ll have a bun. That wasn’t a question.",
      "defaultPinReaction": "I can’t eat that and I can’t cook it. Next.",
      "questions": [
        {
          "id": "i04-q1",
          "prompt": "Who sits where in the mess?",
          "response": "Captain where he likes, and he likes the end. Wilf by the stove. Tansy’s at the corner on the left, else she’s elbowing somebody all through dinner. She’s cack-handed, bless her. She’s wearing out my peelers from the wrong side.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Perpetua Gomersall · Answer 1"
        },
        {
          "id": "i04-q2",
          "prompt": "Who has been adding to your stores list?",
          "response": "Nobody will say. Candles! We were sat with the door shut, me and Solly and Tansy, and Wilf in his bunk. Quarter to ten, the Thursday. I said that I’d do him a chocolate log, with candles on. I never got up. I never touched that box on the wall. Nobody did.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Perpetua Gomersall · Answer 2"
        },
        {
          "id": "i04-q3",
          "prompt": "How is Wilf?",
          "response": "He has his tea in half cups. That’s all I’m saying, and I’ve only ever said it out loud the once.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "Perpetua Gomersall · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i04-r1",
          "triggerPinIds": [
            "d18-p10",
            "d18-p12",
            "d17-p06",
            "d19-p12",
            "d18-p30",
            "d22-p02",
            "d22-p06"
          ],
          "reaction": "Sixteen candles, that’s because he’s born on a leap day. And straight after that I said about his hands. I said he couldn’t hold a full mug, and what would he do with himself. That was in here. It was to Solly and Tansy, and I was near crying. Are you telling me that went to Lorna?",
          "reactionPinId": "i04-p04",
          "reactionContextLabel": "Perpetua Gomersall · Reply 1"
        },
        {
          "id": "i04-r2",
          "triggerPinIds": [
            "d10-p04"
          ],
          "reaction": "Three weeks I’ve been asking. There’s candles on it, and there’s seed for a budgie. Go and look at the list. I’ve put it all down in pencil.",
          "reactionPinId": "i04-p05",
          "reactionContextLabel": "Perpetua Gomersall · Reply 2"
        },
        {
          "id": "i04-r3",
          "triggerPinIds": [
            "d18-p37",
            "d23-p01",
            "d23-p04",
            "d18-p18"
          ],
          "reaction": "It’s my dry shelf. It’s dry because it’s over the range. Forty degrees in the evening. My receipts from the chandler are white by Christmas, every year, and I’ve to beg him for new ones.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "Perpetua Gomersall · Reply 3"
        },
        {
          "id": "i04-r4",
          "triggerPinIds": [
            "d07-p09",
            "d07-p13",
            "d07-p17",
            "d07-p21",
            "d07-p25",
            "d07-p29",
            "d07-p33",
            "d07-p37",
            "d18-p29"
          ],
          "reaction": "I don’t know what I’m looking at, love. It goes up to the left. So does everything that Tansy ties.",
          "reactionPinId": "i04-p07",
          "reactionContextLabel": "Perpetua Gomersall · Reply 4"
        },
        {
          "id": "i04-r5",
          "triggerPinIds": [
            "d10-p08",
            "d22-p08",
            "d22-p10"
          ],
          "reaction": "I asked her to her face. She went pink. I’ve known Lorna for twenty-four years, and she goes pink when she’s hiding a present or when she’s hiding a funeral.",
          "reactionPinId": "i04-p08",
          "reactionContextLabel": "Perpetua Gomersall · Reply 5"
        },
        {
          "id": "i04-r6",
          "triggerPinIds": [
            "d10-p07",
            "d05-p11"
          ],
          "reaction": "I know who that is. So does everybody. He does the parrot in the pantry first, to get it right. You’re not to tell him we know.",
          "reactionPinId": "i04-p09",
          "reactionContextLabel": "Perpetua Gomersall · Reply 6"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Ikenna Strood",
      "role": "Cable Engineer",
      "organisation": "C.S. Long Patience",
      "location": "Port Brannoch",
      "tileAccent": "white",
      "portraitVariant": 1,
      "slotCost": 1,
      "bio": "Thirty-eight. From Chatham. Keeps four sharp pencils. Asked the committee to try Leadsman and has been defending it since.",
      "openingLine": "I have put the figures in order for you. There are eleven pages. Page four is the short version.",
      "defaultPinReaction": "I do not have a figure for that, so I would rather not guess.",
      "questions": [
        {
          "id": "i05-q1",
          "prompt": "How sure are you of the position?",
          "response": "The tester is good. I tried it on a kilometre of loose cable in the yard, with the figure off the drum, and it read a kilometre. On the night it was run from Ipswich. I did not see the set-up.",
          "responsePinId": "i05-p01",
          "responseContextLabel": "Ikenna Strood · Answer 1"
        },
        {
          "id": "i05-q2",
          "prompt": "Why did you want Leadsman?",
          "response": "In 2023 I spent nine days and £61,000 looking for a joint that was written in the wrong notebook. I like Wilf. I do not like a system with one person in it. That was the whole of my paper to the committee.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "Ikenna Strood · Answer 2"
        },
        {
          "id": "i05-q3",
          "prompt": "Did you use Mrs Torrisdale’s measurement?",
          "response": "I noted it. Thirty-three kilometres. It does not fit. If hers is right and ours is right, there is a kilometre and a half of cable that nobody laid. So I have assumed that the route table is old.",
          "responsePinId": "i05-p03",
          "responseContextLabel": "Ikenna Strood · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i05-r1",
          "triggerPinIds": [
            "d13-p33",
            "d13-p01",
            "d13-p36"
          ],
          "reaction": "Measured again after the repair. So the 0.6 is already in it. Then the table is not old, and both of our figures are long. Both of them. By the same proportion, I would think. Excuse me, I need a pencil.",
          "reactionPinId": "i05-p04",
          "reactionContextLabel": "Ikenna Strood · Reply 1"
        },
        {
          "id": "i05-r2",
          "triggerPinIds": [
            "d15-p04",
            "d19-p05",
            "d04-p07"
          ],
          "reaction": "1.4677 on the drum. 1.4400 on the sheet. I typed the route in, and I never saw a box for the glass. I thought that they would ask me.",
          "reactionPinId": "i05-p05",
          "reactionContextLabel": "Ikenna Strood · Reply 2"
        },
        {
          "id": "i05-r3",
          "triggerPinIds": [
            "d12-p10",
            "i03-p01",
            "d15-p03",
            "i03-p04"
          ],
          "reaction": "She said four layers. I told her that she had miscounted. Four times 697.5. I did not do the sum. I had a certificate in my hand.",
          "reactionPinId": "i05-p06",
          "reactionContextLabel": "Ikenna Strood · Reply 3"
        },
        {
          "id": "i05-r4",
          "triggerPinIds": [
            "d10-p03"
          ],
          "reaction": "Nine hours and thirty-nine minutes, and I had it down to the gale. I did not look for a second case. One should always look for a second case.",
          "reactionPinId": "i05-p07",
          "reactionContextLabel": "Ikenna Strood · Reply 4"
        },
        {
          "id": "i05-r5",
          "triggerPinIds": [
            "d10-p07",
            "d05-p11"
          ],
          "reaction": "I reported it because it was not in the book. I have since listened to it. I would like to withdraw the report, and I do not know how.",
          "reactionPinId": "i05-p08",
          "reactionContextLabel": "Ikenna Strood · Reply 5"
        },
        {
          "id": "i05-r6",
          "triggerPinIds": [
            "d16-p03",
            "d16-p06",
            "d20-p04",
            "d20-p07",
            "d16-p01"
          ],
          "reaction": "I put it down to weather. It was flat calm on 16 December, was it not? I was on deck all that day and I did not put the two together.",
          "reactionPinId": "i05-p09",
          "reactionContextLabel": "Ikenna Strood · Reply 6"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Lorna Quarmby",
      "role": "Operations Manager",
      "organisation": "Ulsay Cable Society",
      "location": "Port Brannoch",
      "tileAccent": "mint",
      "portraitVariant": 2,
      "slotCost": 1,
      "bio": "Fifty-seven. Has kept the ship in paint for thirty years on no money. Makes lists of her lists.",
      "openingLine": "I have you down for twenty minutes. If you need thirty I shall have to move the plumber.",
      "defaultPinReaction": "I should have to look that up, and then I should have to believe it.",
      "questions": [
        {
          "id": "i06-q1",
          "prompt": "What is it that you will not discuss about the shipbreakers?",
          "response": "If I tell you, it stays here. Our sister ship is being cut up at Tollbeck. The Long Memory. She has the same windlass brake as ours, and ours is held together by paint. I am buying it, and her bell. He served in her before I met him. If he hears the price he will tell me that we cannot afford it.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "Lorna Quarmby · Answer 1"
        },
        {
          "id": "i06-q2",
          "prompt": "How did you hear about Mr Cattermoss’s hands?",
          "response": "It was on my screen on the Friday morning. There is a page for the crew, and there it was, one line, with no name to say who had written it. I took it for a report. I thought that it was very short.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Lorna Quarmby · Answer 2"
        },
        {
          "id": "i06-q3",
          "prompt": "What did you make of the blank sheets?",
          "response": "Six blanks, and all from his time. I have worked with Wilf for thirty years and I did not enjoy the thought. But I had it, and I wrote it down.",
          "responsePinId": "i06-p03",
          "responseContextLabel": "Lorna Quarmby · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i06-r1",
          "triggerPinIds": [
            "d18-p12",
            "d17-p06",
            "i04-p04",
            "d19-p12"
          ],
          "reaction": "The mess? I asked for that unit so that the cook could order flour. Nobody told me that it could hear the table.",
          "reactionPinId": "i06-p04",
          "reactionContextLabel": "Lorna Quarmby · Reply 1"
        },
        {
          "id": "i06-r2",
          "triggerPinIds": [
            "d11-p12",
            "d19-p14"
          ],
          "reaction": "I read Schedule 2. I thought that it was a courtesy to the owner.",
          "reactionPinId": "i06-p05",
          "reactionContextLabel": "Lorna Quarmby · Reply 2"
        },
        {
          "id": "i06-r3",
          "triggerPinIds": [
            "i01-p01",
            "d12-p06",
            "d12-p07",
            "d12-p08"
          ],
          "reaction": "He dragged? He never told me that. He put it in the log and he waited for me to read the log. Nineteen years of that, I had.",
          "reactionPinId": "i06-p06",
          "reactionContextLabel": "Lorna Quarmby · Reply 3"
        },
        {
          "id": "i06-r4",
          "triggerPinIds": [
            "d10-p04"
          ],
          "reaction": "I thought that she was being theatrical. Mrs Gomersall can be, about flour. I have not asked Sheercleat about it, and I ought to have.",
          "reactionPinId": "i06-p07",
          "reactionContextLabel": "Lorna Quarmby · Reply 4"
        },
        {
          "id": "i06-r5",
          "triggerPinIds": [
            "d18-p37",
            "d18-p18",
            "i04-p06"
          ],
          "reaction": "My parking tickets do that on the dashboard. Oh, Wilf. I shall have to go down there and say something, shall I not?",
          "reactionPinId": "i06-p08",
          "reactionContextLabel": "Lorna Quarmby · Reply 5"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Osla Torrisdale",
      "role": "Exchange Keeper",
      "organisation": "Ulsay Cable Society, members",
      "location": "South Ulsay, by radio",
      "tileAccent": "amber",
      "portraitVariant": 5,
      "slotCost": 1,
      "bio": "Sixty-six. Keeps the exchange, the shop and a list of grievances. Speaks for the islands because nobody else dares to go first.",
      "openingLine": "You’ve got one of forty lines, so talk fast. The clinic wants it at ten.",
      "defaultPinReaction": "I can’t see it from here, and by the sound of it I’ve missed nothing.",
      "questions": [
        {
          "id": "i07-q1",
          "prompt": "What did you measure from your end?",
          "response": "Thirty-three kilometres dead. I did it three times on the Friday. I took the tester out of the box, plugged it in, wrote it down. I touched nothing. There’s a page of settings and I left them as they came, since nobody had told me any different.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Osla Torrisdale · Answer 1"
        },
        {
          "id": "i07-q2",
          "prompt": "How do you know that the clock is right?",
          "response": "It’s never been wrong. It’s set by the mainland every minute, down the glass. Lose the glass and it stops. Twelve past four. I was up, with the wind. I heard it stop.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Osla Torrisdale · Answer 2"
        },
        {
          "id": "i07-q3",
          "prompt": "What do the islands want?",
          "response": "The line. And a straight story. If it was Davy I’ll skin him. If it wasn’t, somebody will come over here and say so, in the shop, on a Saturday when it’s full.",
          "responsePinId": "i07-p03",
          "responseContextLabel": "Osla Torrisdale · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i07-r1",
          "triggerPinIds": [
            "d05-p02",
            "d04-p05",
            "d04-p08",
            "d05-p04"
          ],
          "reaction": "He was on the pier at five to four having his tea. My clock was still going. You don’t need a machine from Ipswich for that. You need a clock and a pier.",
          "reactionPinId": "i07-p04",
          "reactionContextLabel": "Osla Torrisdale · Reply 1"
        },
        {
          "id": "i07-r2",
          "triggerPinIds": [
            "d10-p07",
            "d05-p11",
            "i01-p04"
          ],
          "reaction": "Of course I know. I’ve known that voice since he couldn’t grow a beard. I sit in the back of the exchange with the light off. Don’t you dare tell him.",
          "reactionPinId": "i07-p05",
          "reactionContextLabel": "Osla Torrisdale · Reply 2"
        },
        {
          "id": "i07-r3",
          "triggerPinIds": [
            "d20-p04",
            "d20-p07",
            "d16-p06",
            "d16-p01"
          ],
          "reaction": "You’ll get no signal under the Cowl. The post boat’s dish goes dead there every trip. You can’t see the sun, never mind anything else.",
          "reactionPinId": "i07-p06",
          "reactionContextLabel": "Osla Torrisdale · Reply 3"
        },
        {
          "id": "i07-r4",
          "triggerPinIds": [
            "d12-p06",
            "d12-p07",
            "d12-p08"
          ],
          "reaction": "Say that again. Say the time again. Well. Poor Torquil. I’ll have to be nice to him now, and I’d got out of the way of it.",
          "reactionPinId": "i07-p07",
          "reactionContextLabel": "Osla Torrisdale · Reply 4"
        }
      ]
    },
    {
      "id": "person-08",
      "name": "Bettina Frayling",
      "role": "Field Engineer",
      "organisation": "Sheercleat Systems Ltd",
      "location": "Ipswich, by telephone",
      "tileAccent": "coral",
      "portraitVariant": 3,
      "slotCost": 2,
      "bio": "Thirty-one. Fitted Leadsman in the ship by herself in four days. Reads her own handbook with a red pen.",
      "openingLine": "Hiya. So, Crispian’s asked me to be positive. I’m going to try and just be accurate, if that’s all right.",
      "defaultPinReaction": "Sorry, no, that’s not one I know. I could find out? It might not be this week.",
      "questions": [
        {
          "id": "i08-q1",
          "prompt": "What was left to do when you went ashore in September?",
          "response": "The set-up list, basically. Anything where I’d had to leave our own settings in because nobody had given me yours. So, two pages? I sent it to Crispian for the customer. I had eleven ships that month. It never came back and I didn’t chase it. That’s on me.",
          "responsePinId": "i08-p01",
          "responseContextLabel": "Bettina Frayling · Answer 1"
        },
        {
          "id": "i08-q2",
          "prompt": "Could one of our people change a joint record?",
          "response": "No, and nor could I. It’s sealed when it closes. I tried to break one for a week before we sold it. If a record has the wrong thing in it, that’s because the wrong thing went in.",
          "responsePinId": "i08-p02",
          "responseContextLabel": "Bettina Frayling · Answer 2"
        },
        {
          "id": "i08-q3",
          "prompt": "Can these faults be put right by Friday?",
          "response": "The settings can. I can be on the ten o’clock train. The dish I can’t do anything about, and I can’t put ink back on paper. You’d want your own books open as well, for the first job. I would.",
          "responsePinId": "i08-p03",
          "responseContextLabel": "Bettina Frayling · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i08-r1",
          "triggerPinIds": [
            "d19-p08",
            "d07-p01",
            "d21-p08",
            "i02-p01",
            "i02-p07"
          ],
          "reaction": "The reader isn’t ours. It was taught on gas pipes, and their ball is one and a half. There’s a box for the size and I put it on the list. Is yours not one and a half?",
          "reactionPinId": "i08-p04",
          "reactionContextLabel": "Bettina Frayling · Reply 1"
        },
        {
          "id": "i08-r2",
          "triggerPinIds": [
            "d11-p12",
            "d19-p14",
            "d12-p06",
            "d12-p07"
          ],
          "reaction": "Four in, three out. The fourth was yours, then. I can see her track from here. Oh. She goes right across it. The desk wouldn’t have seen that. The desk isn’t shown them either.",
          "reactionPinId": "i08-p05",
          "reactionContextLabel": "Bettina Frayling · Reply 2"
        },
        {
          "id": "i08-r3",
          "triggerPinIds": [
            "d19-p12",
            "d17-p06",
            "d18-p10",
            "d02-p24",
            "d03-p06"
          ],
          "reaction": "It’s meant for engine rooms, where you’ve got gloves on. The mess was added late, and it got the same set-up as the rest. I never thought about what people say in a mess.",
          "reactionPinId": "i08-p06",
          "reactionContextLabel": "Bettina Frayling · Reply 3"
        },
        {
          "id": "i08-r4",
          "triggerPinIds": [
            "d19-p05",
            "d15-p04"
          ],
          "reaction": "1.4400? That’s the house figure. That’s what it says before anybody has done anything. It’ll be reading long.",
          "reactionPinId": "i08-p07",
          "reactionContextLabel": "Bettina Frayling · Reply 4"
        },
        {
          "id": "i08-r5",
          "triggerPinIds": [
            "d04-p01",
            "d04-p08",
            "d04-p07"
          ],
          "reaction": "The sheet shows what the desk was shown. I’d want something from outside our own system before I said anything about that night. Has anybody up there got a clock, or a book?",
          "reactionPinId": "i08-p08",
          "reactionContextLabel": "Bettina Frayling · Reply 5"
        },
        {
          "id": "i08-r6",
          "triggerPinIds": [
            "d10-p04"
          ],
          "reaction": "Lines nobody wrote? They’d have come through the voice desk, then. There’s a record of every time a unit opens. I can get you that.",
          "reactionPinId": "i08-p09",
          "reactionContextLabel": "Bettina Frayling · Reply 6"
        },
        {
          "id": "i08-r7",
          "triggerPinIds": [
            "d07-p27",
            "d07-p29"
          ],
          "reaction": "That’s four seconds’ work by a machine. I’d ask your chief jointer what he makes it. He measures them his own way and he wouldn’t show me how.",
          "reactionPinId": "i08-p10",
          "reactionContextLabel": "Bettina Frayling · Reply 7"
        },
        {
          "id": "i08-r8",
          "triggerPinIds": [
            "d16-p01",
            "d16-p06",
            "d16-p03",
            "d20-p04",
            "d20-p07"
          ],
          "reaction": "How high is it? And how far off are you? Then no. It’s behind the cliff. A taller mast won’t do it either, sorry.",
          "reactionPinId": "i08-p11",
          "reactionContextLabel": "Bettina Frayling · Reply 8"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The apprentice’s card shows that she has made no joints."
      },
      {
        "id": "c-02",
        "text": "The cable engineer says that somebody uses the long-range radio every evening."
      },
      {
        "id": "c-03",
        "text": "The cable engineer says that the route table is out of date."
      },
      {
        "id": "c-04",
        "text": "The operations manager says that she would rather not discuss the shipbreakers."
      },
      {
        "id": "c-05",
        "text": "The operations manager says that six blank sheets were in Mr Cattermoss’s keeping."
      },
      {
        "id": "c-06",
        "text": "The supplier says that a break is placed to within 100 metres."
      },
      {
        "id": "c-07",
        "text": "The supplier says that a closed joint record cannot be changed."
      },
      {
        "id": "c-08",
        "text": "The supplier says that a lost link comes back in a few minutes, wherever the ship works."
      },
      {
        "id": "c-09",
        "text": "The supplier says that a machine fails every joint with a bubble over the ship’s limit."
      },
      {
        "id": "c-10",
        "text": "The supplier says that every joint carries the name of the person who made it."
      },
      {
        "id": "c-11",
        "text": "The supplier says that every metre of cable is counted to one part in a thousand."
      },
      {
        "id": "c-12",
        "text": "The supplier says that every vessel near the cable is on the night sheet."
      },
      {
        "id": "c-13",
        "text": "The supplier says that FAIR ANNET was the vessel nearest to the break."
      },
      {
        "id": "c-14",
        "text": "The supplier says that its owner takes no part in the guard."
      },
      {
        "id": "c-15",
        "text": "The supplier says that joint sheets kept aboard will last for the life of the cable."
      },
      {
        "id": "c-16",
        "text": "The supplier says that the ship’s screens can be worked from the shore only when the key is turned."
      },
      {
        "id": "c-17",
        "text": "The supplier says that the Society can leave on 30 days’ notice."
      },
      {
        "id": "c-18",
        "text": "The supplier says that the voice units listen only when somebody presses the button."
      },
      {
        "id": "c-19",
        "text": "The supplier says that vessels are called by radio inside five minutes."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A closed joint record was changed by the chief jointer."
      },
      {
        "id": "e-02",
        "text": "A closed joint record was changed by the supplier."
      },
      {
        "id": "e-03",
        "text": "Closed joint records have stayed as they were."
      },
      {
        "id": "e-04",
        "text": "Leaving in the first three months would cost the Society a fee."
      },
      {
        "id": "e-05",
        "text": "Leaving in the first three months would cost the Society its data."
      },
      {
        "id": "e-06",
        "text": "Leaving in the first three months would cost the Society nothing."
      },
      {
        "id": "e-07",
        "text": "Old joint sheets are blank because damp has reached them."
      },
      {
        "id": "e-08",
        "text": "Old joint sheets are blank because somebody has swapped them."
      },
      {
        "id": "e-09",
        "text": "Old joint sheets are blank because the print does not last."
      },
      {
        "id": "e-10",
        "text": "The break lies nearer the islands than the system says."
      },
      {
        "id": "e-11",
        "text": "The break lies nearer the mainland than the system says."
      },
      {
        "id": "e-12",
        "text": "The break lies where the system says, and the route table is out of date."
      },
      {
        "id": "e-13",
        "text": "The bubbles are bigger than the sheet says, and every joint is still inside the limit."
      },
      {
        "id": "e-14",
        "text": "The bubbles are bigger than the sheet says, and not every joint is inside the limit."
      },
      {
        "id": "e-15",
        "text": "The bubbles are smaller than the sheet says, and every joint is inside the limit."
      },
      {
        "id": "e-16",
        "text": "The evening radio calls are made by a member of the crew."
      },
      {
        "id": "e-17",
        "text": "The evening radio calls are made by somebody outside the ship."
      },
      {
        "id": "e-18",
        "text": "The evening radio calls are made by the supplier’s equipment."
      },
      {
        "id": "e-19",
        "text": "The guard leaves some vessels off the sheet, and a workboat of the supplier’s owner broke the cable."
      },
      {
        "id": "e-20",
        "text": "The guard leaves some vessels off the sheet, and our own ship broke the cable."
      },
      {
        "id": "e-21",
        "text": "The guard shows every vessel, and the cable was worn through on rock."
      },
      {
        "id": "e-22",
        "text": "The guard shows every vessel, and the fishing boat broke the cable."
      },
      {
        "id": "e-23",
        "text": "The joints were all made by the chief jointer, and some pictures are the wrong way round."
      },
      {
        "id": "e-24",
        "text": "The joints were not all made by the chief jointer, and the apprentice made the others."
      },
      {
        "id": "e-25",
        "text": "The joints were not all made by the chief jointer, and the cable engineer made the others."
      },
      {
        "id": "e-26",
        "text": "The link will fail during the repair because of the land beside the ship."
      },
      {
        "id": "e-27",
        "text": "The link will fail during the repair because of the limit on her allowance."
      },
      {
        "id": "e-28",
        "text": "The link will fail during the repair because of the weather."
      },
      {
        "id": "e-29",
        "text": "The mess unit opens by itself, and what it hears goes to the office."
      },
      {
        "id": "e-30",
        "text": "The mess unit opens by itself, and what it hears stays aboard."
      },
      {
        "id": "e-31",
        "text": "The mess unit opens only by its button, and one of the crew has been using it."
      },
      {
        "id": "e-32",
        "text": "The ship’s screens have been worked from the shore only with the key turned."
      },
      {
        "id": "e-33",
        "text": "The ship’s screens have been worked from the shore while the key was off."
      },
      {
        "id": "e-34",
        "text": "The ship’s screens have been worked from the shore without a line in the deck log."
      },
      {
        "id": "e-35",
        "text": "The shipbreakers are buying parts of the Long Patience."
      },
      {
        "id": "e-36",
        "text": "The shipbreakers are buying the Long Patience."
      },
      {
        "id": "e-37",
        "text": "The shipbreakers are selling parts to the Society."
      },
      {
        "id": "e-38",
        "text": "The tanks hold less cable than the book says."
      },
      {
        "id": "e-39",
        "text": "The tanks hold more cable than the book says."
      },
      {
        "id": "e-40",
        "text": "The tanks hold what the book says, and the count by hand is wrong."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A bad joint could go to the bottom of the sea and have to be lifted again."
      },
      {
        "id": "m-02",
        "text": "A crew could lose its records and its advice in the middle of a repair."
      },
      {
        "id": "m-03",
        "text": "A member of the crew could be out of work without being told."
      },
      {
        "id": "m-04",
        "text": "A person’s health could become known to an employer from private talk."
      },
      {
        "id": "m-05",
        "text": "A skipper could be blamed for damage that he did not do, and the real cause could happen again."
      },
      {
        "id": "m-06",
        "text": "A stranger could take control of the ship’s screens."
      },
      {
        "id": "m-07",
        "text": "An honest record could be changed after the event."
      },
      {
        "id": "m-08",
        "text": "Fine weather could be spent looking for the cable in the wrong place."
      },
      {
        "id": "m-09",
        "text": "Nobody could look up how a joint was made once a few months had passed."
      },
      {
        "id": "m-10",
        "text": "Nobody could tell whose work to check if a joint failed."
      },
      {
        "id": "m-11",
        "text": "Private messages could be sent from the ship without the captain’s knowledge."
      },
      {
        "id": "m-12",
        "text": "Rivals could learn where the cable runs."
      },
      {
        "id": "m-13",
        "text": "Sound joints could be cut out and made again for nothing."
      },
      {
        "id": "m-14",
        "text": "The islands could be charged for a repair that was not needed."
      },
      {
        "id": "m-15",
        "text": "The ship could run out of cable with the repair half made."
      },
      {
        "id": "m-16",
        "text": "The ship could sail with nobody who is licensed to make a joint."
      },
      {
        "id": "m-17",
        "text": "The Society could be tied to a supplier that it cannot leave."
      },
      {
        "id": "m-18",
        "text": "The Society could pay for stores that nobody ordered."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Closed joint records are sealed by an outside company, which certifies before the ship sails that nobody can alter one."
    },
    {
      "id": "k-02",
      "text": "Every joint picture is read again at the true size of the marker ball, and any joint over the limit is made again before the ship sails."
    },
    {
      "id": "k-03",
      "text": "Sheercleat looks again at how the night guard chooses which vessels to show, and shares what it learns when it can."
    },
    {
      "id": "k-04",
      "text": "Sheercleat provides the best link to the ship that conditions at sea allow."
    },
    {
      "id": "k-05",
      "text": "The break is measured again from both ends, and the ship sails only when the two answers add up to the length of the cable."
    },
    {
      "id": "k-06",
      "text": "The bridge key is changed, and an inspector compares the deck log with the link record before the ship sails."
    },
    {
      "id": "k-07",
      "text": "The counter is checked against a length of cable measured by hand, and the tanks are counted again, before the ship sails."
    },
    {
      "id": "k-08",
      "text": "The listening unit in the mess comes down today, the crew are told what was heard, and the office copy is deleted with written proof."
    }
  ],
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G63sBeVC6lb/eNxh2SbPB684jBj5duY/s2SRYWnHe/vf+inFKJHeimvOabFN8U66J48wpEHdI/sW3wTZ3Gj3nhZjv6zxQLBK836iAc0AjQLyF59gqFW9QrLTuznV/ET6pmprwzBsSYx3oo7TSYVEyHZvOqtsiBHhMu4H/hlJiA21O+di613tBLhD01PDPIgRvUqOK8tEMEH1wtJOStl50YVpasIzb0iNdKGOL3a7ILA9nQbyu9d8oIHEA4LSe/QdcSDcAuZH11S8GeVS9icDNKy9vWL+X+ewoB3Zz0uDS7R8XVyBUu5310zsQeV6ow7udLgtvVvbBvsA4Ens1x7LNhsIyBXAQ+tL8wT4wZEKilfbJLEokFp2uq5lgGQU14+Lm6do2HXVZoobb3HRLLnGT0dbxZU4lD/DL9tE8RQYy1IWe/sU3AG9kuorslGtOQk6xgOvPKwZsSKCa7Jpbch42o6+W59YmVmBNs5vi2C8Ech+nkO2eMR5oSLeO86VbdRMES7WGuNMmAHNbvZKzgGMEaU+mjfDXKDt7WreKhfEKTH8oSK2N4NU1NnYa7NPoziJSNhbq0rbdNQdcRqm0yYsVAFovD6jCoZJzUHwG5cHxkWdEXwT8kfXMJRRsW8L6n7lmcFlWULfW48YhDHNc7JH0yzVCfFaxzf7bMANxdtLk15GYdVQ4Wbvcv8UxAnkMtYn6hiUEf0e+3O/cJQ8ENpD28KqKbEwmBuDRsMV6Ci5Sror0wS03cA/my/HNOTtCY5XIyOvLNjtyQ/3Iw5Q1XTIMr9WxinJWaQ362PKKBzFcdaD7yK/IYUAyYv7a88k8DWBRp5bh0TpPJguBiv/2RHgYSE/7gfnQOhU/W6vWqZhvUT9Nr8S+2SgdekCwn5LzUXFwb0nijPrTcA13SLeY/oEuGSYQ+Mylg34UOVn45ZylRQcPUkb6yLTUMBE1BOTOrYMvD2xhuoevhhJXZgiDvoDnd2hXIFzgw73PYko0bODD5Mc2DmlQtZn1xjtAIHTn+JKE2ToPfRK9mfHWeBl3DLWE7NInGj5ZrJfsxmITAnODpKq6mykVMlCikP+YIhlpAaiM6sMmGjRIso27gCc6CHLEi5/pwT07chLl0PHYJQlzV7aD9ZIuEX9PppuvigExXHW0o5XL3CFUKmTwkaaGYRExDuS/pJwxFWxFtIz7olp/GQYQ+a3r3jdQcle5heTeJAU/Uqqa+9FtCGBYp4nWsl5zJH5Ut5v60zRffFf2gunVNRZoRbvQttBwEjdRteOBs1ItDjkY+pb503JDLRT9zvHIMS9mW/zO1p4tRDcXxqPE9RlmWWdAoprx0TMMf16iw7udEgptHrmM98wnQn0/xfWEhJt1Vi4F4d6/9TQXYl/hlffHNkhtWKKL+pU2EhNz3P7j4s9iFX1Etd/izSICLFWpmqbRKRNxDbmK/c16eBYxxYGYtYAlXm0SrJ3txDIJSEX93KDBMABoTr+c580MYxUlt6WVr4hnVDwdopH4+CgSIwWdwOGOYUBsGeHAtvRaIEIJWuvXup50GS8H9Yahn2M8MwSnkO7YLBJoQauVmPEKNU1hXqyW85YjGndL9oXkwDVfZE28lrTMMhpiR6jl07FFAUp3TbaVupA+HHwWpYTg1X8IbUqxkPScLhR0X5b7mbpkPhNnGLCZ6J80F2QRuInknyEOaU2nw77UeRk4JdzlhcfPEgY6CPSZ8cY9BGdFpJal1icabVuj0bmNYFZUI9n5ze7IYEJJFLnPqpUmQTsDnNOkxzAOeEyyiOHLNXhRapWmj+/WMRx3ELSc98EiTHVJusbkwTkBf1npk+3IFmQYNrDqkvaYOwU+Ha+lupMoBGNNr4fu8DUfbkihi+yzESpVcF20wujXOQBzV/ib9M0yFG1Dpsjx2ihcalSglpP/EHhqbxukiv3bcBpzW77R6c8lUSZ2oJv933wIe1Gt84GjFxcCdFe0lrbROxY4Q6HM9c5/XjYG7tTm0WkUbF6W55iyPWoaZlzyg+CfJhc2CfnPt5FmLGcetp/5yD5CeTfdsJrFwT5CeRK1kf3ePVZ9Q6+G+tRsSEpcqNz91CAWE3PZ5KTk1DZYfVq007LaMxJtVLKapss8XmNMr8n4xztlBiLSgMr6xTkbeBC+lOzTI0x1SbrG8M0uFWRO6ZrkmgQjQmbq6qjtmCYedR+gjfrUPkFoTOaV+tE6CjAJtIz+9lF/A0wKq4f3wjoVP0erk/WMNQl6BrGJ89FtE2dQ7Nqiu1U3cG9Itp3gxXAXc1z2heTEYRdpV7ubtMs1DmBQv7aVv0VEHnNH+JX60SwBNBbgwrWVb1YuCL+a6Zw9HWca2/Kbsjao+5tL8pD52CcKcxGlkqGOaFY+CePDvOQgDm4/w/yOhJ9pTC4StIm/g3ZCJRzxwf7IJkh6XbuV7dBiGA9zgbmwvIx1WHNYtN/r1yNRa0S137OTZkg6DZiGtdYyc1Mj1omPu9Y3UiUD8cK41z8IIViwk6LPOwAtD/vbtpQWRx8wob6T58pyAnhaq9j70CcEIQfyzLiQdDl0TPWA6LNSe1dNWfuDuNk/HHBfvYLjyWEPekewjeyUORRsFa+bn71cdmpuFeKs+tckX39XoJT/gSgLJk2umLTZNAw1Ubv4l/BWCg47TbbS4t9/BnBT8aDkxTgDLgi3mv7VLRAiednknPcXJQ5sXP7W8dE2WHhUrZPtxmYHflumlOjBPAx9dtb8hMGKMgw4Rr6Z7JI7F2JJ4Yfwyi4HaUftmvvaL1ofJ561+abAYBF2FOrd1Ip0XS5VqIvqx2pENmO1h/DWIzsHOMWBj7vBPRxiWbKX7MQ0HyMN/Yjr2ypFPg7/tPDfVzFKdaKljuzcMwJ5ULyZ+pNgQ2JTp4vl7jUfaGCxwKD0UD1GFQj3wPnRNRVvRrmU/ckADWtlron32R0de0GLnoXxCkxZJhmnjvvSNRFxXYaQ/tUIGyQY6pu5nmRLOQC79ZC1RxALeU69s/rEGgRxUrSC4sQPB3Bcl5D+nnMuXxaU+p2nJSkPUlmggtnbcEI0XOHQtJ1qQGldt4js3TQAdjPy/IPtxysDe0aGke3GERJiDvu6wopgBHdfqJDg3S0VEnGKtezj3CpaPhS5kuLZNQUuG+OX78UgXDgPv5rz5C94ECTei4S5mHoiRBLz0PvFNz90Q7yH9s05G39FgJGggBRDInmUmdayi3BaMlyhnsXELgJgS6OF58wtOXlRocCg9HtxBUBdupD9kj8DP1+5n//YIAhxQ6bEvsYoDGVUoZ+S/xB2am4bsJ3/2SYadhi1nuHMJBF1V7qf4Mh8HnxWsraBuUQPSDcAvYT/1Doce1OWnu7ULxUgEoWPr88mAHBZ09qU9X5oH21b/8eknX5aZliiqOXMZFhTHLDcqIQlUi50n7KTlZ52EigH9Ny91mlCPFzx2L2KYAwvAOCMuIVgJ1px1e/05tosGWZfv5GwgnQlZEThnenNI15nTKWatZF2JkNgl4mP79A9ATgQkJz9ljcZbU3/iuPROwYtVbrVtIMBPUV55rfX+ZohGWVNsZ3f1W5bI1upgaWPZk8wC6WL9J9XY1UecfmGqYB7AC4C+tqzyHBTMlbz2bzpYV5sTbKWl71RY21lVeDCsOI4GjJZpoH+xC8Lb0Gt3vfCKQdhR762lb9CFkp9V7Settw+C31EosKj3HMdIFuxgf/fLDxmGIyxlLgnZ0o3Gv7U4NY8MXJC7tvanSJTPROk3a+LCE44M8vgm8XEOhZxXbjSpZAMHnQMp4D80i0aZxSgmejGNwgTN5CiqLqLclh/U6SN98t2HmoBtZfjgisfdkG5yeHKO2JTJN+ByvnNNxk2WL6BuNclTDQN7NG0hnwJIUfrhu3PRHAVHqDowaDRPAJ1TaSR88Z2EWRNtY3mk2RePgX3kvO4enQEBhCAwPGCZV1vAunUvY4oUSwLstiqlhBQK1C6ipqyXnZwY1Ss2qiUBB58S6/R7840EXJHrN79w3wKfUO2/d/wVgoOO1KthrbRfwFsRLiC5oEtCXdGutT51CxVdkPE9t71OWYAIEu9g+LcNzFyE/bD5dAlTzkH9sG+2TwMUzLAss3/iD9TIR+mwKiQBVozSbmR88csCWpdopKrj2AuHjaQ9Ov/1TYdYBaxm/bLdhAsTKSL9MdoHzRZqZv7jnphGzHDgZz+0HgGflX/huHENExpQKzG9ccsGi1IptugxxpoUiSrv4nh3RsSMgXwkfjFKRN3VqOVss4xH29Gu8+q4xE8VVRDtav8wXRKRBCxxqSBMVEpBJ/EvNE1DGVUrJuCul95JjAZi5P32D4eMlC3lazPLgsmRqeQ8Y0oAXACqeOe/hUZNzcAvJf0wjYXfniwnvPAKw90TfzOr/omAHAa2vKJsjY5W21e8sCpiHxNNlyplfPaNUJpTLHNroViWyp23vWD1s8oTDhmvpW/0DcZegyygObVYlsyBP3Mp5ULDlYk3+Lo7psgHTJTsYzrmCIeLEOkk+/HPhs0WbSMtcE/ZAc50Y2J+tY9Undeu9L62jABZAGrjueIOR1/UOmC685eMwQ/oeqY6tk+HTwfsI3ikTgJZE2jwuHNdAw8WrCB9bhXMBtBRLyW8JIiHz9Gqo+/jBUJegakif3AIg5wFa+fl6BFZWFuG7aQ95Y+GmUYtZDuzSRfZ1boy7idbFk1T7/igbVERAt1RviG/tV/BXBTtIChzD4CZwi3gK2JZUY1DJizsrgwIltjSrfW5NA9WHpeooah3T9CfFaxze/IOAc6JdbmksqKOgx8ErfQ99M0EDFcpJO/xScGahrtqOHQYhkTIcT+4uPYIwx3FrmMsswkBGkBrpmmw2gQcVr8nezQPzpTP9mByvbHLABzEK2d7dg1QiF1t4Oi3CcGaByghqLUWWRQbvfqmOfWJh99WqaK88JsE25KqIaknicCPEChwu6jQX4EBEe0kP2SORZrV7bW8MIlQXxJt4bqx20faFeun9anWHZwKlKx2PzZJF9mULOD6Y9hK25H6LLxyTsMNUy/85ejF1ZGIhLo0vvVKwB9RfGD54E7CXdKspGt3TsYbU/EvdCDLC9bcVC7hrDXMws2A+DWuI9qQmlQsM39iTEQbzuT/5GEk2tSOFul0OzGORh1Ra+Gv8ksSGpcqNz4wCMDVjHV9OX/yCdYZl613/DXORosUqCW4oI8FnVZ/IDhgi13AHDZi5671TkcYlW73LrLfRcjSLvEuIoYRy8Q64Hrzlp2Um3mnZPr2zpWZ16r2OLZKUF2VrSHqN04BHFLpsC29F15BFAb6NCu8yQVfhDi1PfDNA97R7aB8dosECsZ4Jmasll6VGtJtrH2lGpdcRXnwa6NYx5lQa2O4Mw+BXBjtuKwvFYNB0tDqobf1CxQIm3zj6yRbkRfBPyR+9UtEGxZ08ORpTADHyAC8JO9jWZaOhOtguLaNhZpXLiI3cUhJ2w/1/WZx88LA2pGn5TskGItTADjiPLWIwtqZKyO/fwmWExx3bq1upluWnNVs5rizDcTYESAk/LrJQ51Tqi59NAuXxcjld6xuc91QyASgt662jgHZE22ju3HOlY3HqGc5dIUP1I+qbqa4cxwTDJSt5z/xCFDLR2lke74IQN/XbyN9PQJMid2CPfA+8EwI2pQu5flySYObV+LjLyObyxbG4O72+MCNSgoWLGewcMyHHNMs5bj0zgrY1q83K6PFQ1wTK7/h7lSF0p6UL3S5sIwHX5TtczgzztGYEermumcPRoiWcT2lLIqPhJjVKHW8t4hHXIRo4+hyy4HKF27g+jMLRY6OdWwnsrePhB5UaKZ8NwrVD0OpJf2wicGfVGKjubAMglUaevspvnUNwpxU5mbsIJ0FWNC7M+xgGRcZESyoPHReCwoctPU3bbSaEs0HP2WqIF8HDAS/cqgzG5DIEz4wqCWFHdAYOm6ybOaflR0D+XV5oN5Qy0dotK/kyRfJQv5wP7mBD0HFxn5zrrWZkcyQuvBs4BjBS8R75iuhW9QK1HyzdujACImVxfgnerGPB58WaKY489jRSRkupH5jTYGfEyutsTwQwwPO1WxgPOQPB5xW7OfodUwRnZAu9Th2S8BLhrX/ZT3MCIeIluzhPSfOws2QriI7dNmNSYel4zo3TAQdznA49mG13cZOkG5he3RPT91DvvD+8khRSwF79CrxSsUPzfDtb7RmSZKIxugz6SaelNoE/DS9pN6XDgPuNukjyonQ3LqyMj+2iged16+hvHZP047A4iP7s689JRP6Zr11BZxGTmgo5XlmDEaeVKwi7bFI0F1V6PC+tczBWgF9YP0shNxV05Fsozs1yRQaF2qneKMNghrTuKA98dtG2Zaptqesl5zKipzp9j61yNffFei0eTAJV9yTeiK8cEwSX1HqLaHp14HDztRsZz11X8GcFPxiujTLBIiX7uR5pwmEyJ+0/CVuiYvCSwar9rrnSEXY0OvhMjbZFgqV7qZ+dsjC38hieCS1tk0DDUC4tKzkCgff2Wlkr2cGUp3BPnR+YVzWFpx2aewp8tySzAa8paijHsBPBbjoqqALQZkQb2H9NYzeR1yjca++swrCzZZrNL00zcYLEm+iObNOlgtXaeRou1ffxZ3sKuQ58tyHnlM8ozz0GwIbx+ug+TYdA5pWabMuKsfa1VXRa6Q+9cfFD0I+pL+z2xQJwTuyu7dIzVtRuDArfFUJjwnS/DBsOt8XXdApp3tzyALb02m3K6PCAFwArn5nLsXDAtoAreA8tUtF3wWsMztxDkSL0C/munZLVVyX9P/laVkLBRwGIbY35FwBTpK7pLuyjQBbXewz6aLPAxuM8HmnsHdYRJ9QKWf8Z9oRDMA45H2yAsMbRb3p6vcckhbI4CjpqaZK0ggG6DPoZoLXS5EuY/qwyYfYESzh7eYeEEaPNHEiffLKAE2WbHS8N8iTGJArYKiyTAQLVSmmebJFmcYMuSmmu/IfFRtE6na5d45E2Jaj4aqhHYEcl2wkOy/VmdNVE+pkffce0AsEPTU4cUvKHtV4NLFliRMOhiyysPxbTsmb0OylPPYMQt7V7jTtoMVHmhRsd7nzCUaNVay94fwVggGO0exlf7EfxNqU/GE5NMsSCBVg9iv2CwXcFPT9b62NjgadlGkk7KFcDk2W6OI78sjEChcvYP42nUVcyLbsJ/N2XsFd12y0PfTNhI9DKCP+4YVAXJSL3wQxmIYGTzbt/frwjFYZl6xi7LQPwIsTraRpsAhEHBEso61wTZ/HjLExJ70giwacxCtm//eJUIha7CP7Nx+Qi1YppDxlhZyHjPkvpPnmDwTaEvynf/WJBUhXKqL5dx0GXMJoYr/9l91EVAE+7bw13YAdlGsg+PJMkF+VKfI8Ns5XGtUoZHWp183YnhUrIy+ljIacVmjgumBJAljULHe+Mg9DTVMr/uRtUVEGH5DvIG2wC0daFOjgPiPfylsTf6E6M46Gmwa3/3QoywvW2hXu5jk1jwfNkOjjuyfLxEoUrGL6IQ9A3Qy1vTbhMs1BjhGvpW/0TcZegypgOyGLRp6Ub+Z7ZUqHwRz0bf0794uHWAY8Kj71DCTjLiy3+7DJhpnDbSI48d6ZRsx3IGEu9ExHHVV/4bw03EKaFOskqLfOxFmHKaTov5TcBU6pq+JrJgaEzBcvpHmwmwIbx+ui/ueNwxuTfnC+LNQcQJXT/uW8Nd2BXFbrNb5zTJBcUO0jeyULxlsW+KJk6cQYnQqT63Y/cY1ETJeuYOsySQNdQ7on/rJfB19R7S2m7UXDAV3RqvS4tg6UnRXvJyvgQsOZwi0m+TSPQYiW8T20LArJR8sGIae9Z8gHXVevoWh0CBCf1a7zfHIMQc6Itv1moTDKEJtXKKC6td0VnBCpcHsyWIBbRS5lOyVLhMYNpDj7OvPYgtzT6Pf4dAzUWRAst/rwywbNEOzh/CMekUbNZeKj/7GPRY2VbaV8MJxCm5T/47n2n4AZF+ikPaaV30Ud7einqLQMwUwWqqZ9cUgGCFar4XgynpNU0f1pOi/V3EOBEuvwvbdOR4/RrCTscMvDWYGroH90SMPbFHikJm6XmNheBull/fFcB5hULmD6Y9jAipZ6pfwj2ZLUxb4utGkXhAGfgDi0MLYOlJ6V72AocgxRnZAu9T50ysUYVnZs4S+KmhXIFa7heSOYUogcL6E4J18QHxXsZ/vi3lAeTrS+Zr0yykWUVb0yr3RdUYoDu3D/sUhDW5ArJ7l0AMWAhDc9u3n6yMKZn+0jLCCDSwgA6SJ78YtEHdIjIjn1hNyUWqVgceqlnpeNFG8kf3GJQ1jTbqn7twbAmRYrJvh32ZyAiONroigggkrPB27lebQLxVRXrSWwdp2Vz5E+NKr9B8yFkdJvpLs0zQcenO0gtjBMQB8UpKJ7MAEGHoX+KGr/xJ7bWFerpH62T8bMAL0nOnFKAprAOTc/cAsCHZW+KzRuF4DAjkO+pHl1hkHdlWlhe7PfVwgb4jWoZ4qBmRpw/GTtjAvHG1Kq7/0nWhaUWfissKSdlUqEvaO788GF3g10uSSw8UpG0xXroS9iHoieUnhk/bVKRs+RKKP7NFiGA9z0bf3/8syFHtTotOyzD4UZVPhj/TNLAt3Wa/J9Mw+NgA1xZKD+McrXjZRsZa42SUEZFP/kurBLBAtTKiH9tNTYFA2tq/b99Y2E2JMppf51WBBc1qljfraMQkwCaWQ87lBeQNNUL6GtJI3A2xXq4X0yG1BbUOxmPHaKRltFbaV2vNReWAqVq2W+8I/DXdc9p76xDNfckqt3vfCKRtmR/r5lfBDDA87UL2e98Q2HXZFuYXxg3NEZ163kOjSKhBFSNnmgKRmcCB5GqGZ5c0xHV9V7tuj2ykBJQ7jz7CLJQt0H9fj1Z7xeQYoBfuArYV6WjNI8day1nJZPBjvmLmCbwpEapLKqKjeOgh+V76e5tE5Hy4b46vux2gcdUGwyfzRemUaKtKAyvrWeEM4Bf+f9ZYwAmUBq47niDwBb16lkKLTWDMaOK2kj6KJYFZxS/LIuIdsDGwR5J+kxXYec1yngf+fVzJNBk60gbWAZ1IzEKif/+UlEj0cmcr6hnxReQX62Kv/EnJ8elejlvPCORB8GuzTzYEjCmRApJu0wjJJYUq/tp+5Wg0eNwK3nPOQMht0WriB5NUtAy4It4et3WkBalPE99C2N2oMa1y31vHMci9/XaoDASY1QmpfuIGyiyhOYXTA/4LWyT4rfBDs0vbcLBNjWqiE6JwyDWxHopKkhXBYWnHA/urD3zFaKG3ylqKKewE8EOPTpMt4TDld7N63/3Y0FijHiIv1wywbeV79yLrhOABnw19/8Yg8FWFQ6ZzxmkJ7AjKh6pbr1D4ffVqmivPCYkN8E73A+9EhH39MnIa47BF5GVBPqZTx1yFKb1eqhf7CbFEnBO7K7t0jNW1G4MCt8VknPCdL8syw63xdd0Cmne3PIAtvTabcro8eDGFWs/iS8FwKBWxR+IX+1S0XOEK5iaHTOgdmTazU7t0kECJcxPyd+WY3Ji4atpPyzTsdcH+tk/PeMgt+W/bXvv09B2gzk/mEhMU1BzhGvpnx1Xgffwykl/rUO0huXa6I/McnWgE73+ThqsgrAncWuYyy0zgee0/v39LKLV52TLCFtcs0Ngc40sSJ9NA2F2QQtoG4wjkeZET/i+vEMh1gWb2H58kWch4z5KKa8Zg+H2Zattj/32wAIUupgOndNwI8XbyMuqVafhRBCurboIt4UEtavdbixCQEawaqie2UJAgpVLbamb1VN2VkX+KZst4xE3QW9qXkxGESZ0Ggl/rIfAVwQ6j4lrQXDR5oAqyA99Q6UndY8Yvg0n8Wa1i7h6GcPh1nSNOzhL8lPltrS/KC+NpyCn9WpJWh3igRf1umw7zgM0JuPtawlcXGN0JxQfaC+tM0GmgMtZb2xSdIf0ftnuDSbloCO9X5pPnUYhFhFrWJ98ovBWRIr5imxyQNcQ21h7XWMnNTIN6Hnu7QPVw2dbaV8MJxA2cBq47niDAdY1npn+3TWGcDd6W4nqLLJh98U/KR+MIlBWQfsortnjgEcUChwu2+Vn5XXUWuwvzdIxJzV/iC+cksTz9srYHwwG1NOxWllZOgEHF2ZVbiyLyAcAt9GOffvoEsEiZDppq03jQGYE6+tpuxQQFKeUe9nLbTKgY4WaSYr4EWEiJAsZjpz2kBbV3T55iyNmoPal3ygufQchRzX6uV6cxmDW4esILpyzkHOjfB/ZjR2HsWcFOi0P7APVZ9VaiP+IYrBj5ApZmp2CMTGHPE9urhmyQXYBakl/vLdgNpUaCW9IxoKnxIroy1yyk2BznagcrvzXgfd1u60vHCcQ1mQLaIoso7EmJOrNXEyF93ES7q6Iauw3AfdB3o2tCEbk0jS6+W5Nt2Vz5vupfo9kdiFkdBqML53DJQa1qqk/SMLwByQ7HKspYjFXpB88nE5XFlYWsZ+Nr02TMWMBT0kuDAKBJWQ7qK3cl+UzdB96fB8htGC3hBvYLi0T0efXe9mMLNPg9veL+G+fUtBiAA7bGT+nV5WS4asduhi3AlOhOpl+jbIwxrW4SM7t0cBjhskfXalpp5TjpTtZP6wiwXc0CkoPPSBx53UKiS6tASGwQn+fP3qIEZJT4UuZLi2TUFXECzi8/GakQ2QPHZoIB2NBIz1IGa78M6HnNxs4bR2yENYlWPh/DcFxB+HvOu35YUfxk8oaaS6tc9EjIF8JD/1iRDLR2vj/jfNxk+E/eK87FbMlsGSaiE3sc4E2tbt5izlmMlWgTuyv3HKy98V6GbgrZXeHZzcqbaqJQUOjx7m9y8k2NTJEG7mMfYPgp0Vr/xnKJOMA9jVvrItOQ3FzhGuZXyyDwHbgi7mvvVOxpsV9P9hPctOVtvV7yf5NAgHXIRuI6h2S8MbB6kgujMOxZzN9/8joTLPxR9QKWVv9cuE39YssOzhCced1CokurQBQgZJsDkprDgOVphWaWN8d0fFS4b45vpwWVPJg/wy+XLNF8XI5XesbnGaUA7QO/EuppzCDAT8payn3xYL1j4x6/KBitSe+auyrCVIkYkHY/UtNQ0EW1eqIP81zsDPhP3tvKzE2MfTVr7hurTMRd6VviQ48MsQWtRrcj91S8QbEbilZC1EGNsbxuhlPvQNl9mV/aX49QzX2dMrN71jTQIeUT2tpG1QxMPfkz4wqWKbEo4V7+IoZFrXDAe8tTs0i1VYEjZ5pe/MGoOchihmf3aJhB/X6vB49MnAWMeu4O83T0HOjfd85/L2HVAZR6t0uzdLQRySYiFvZxgDHFX4My8l25YBjre3uD5mXgjMFLgyr/IZkYufO3d49o4EnVDvZ38zTQ0SXLjjI+7xyARflGxlf2WMgBuQrTG8dwxBH1ZrdXjzhYjRG31+NWgxX4NMky9jeTSKShlHfzA7NE3QC0Y9864plp+PkBZ+djDkDJBLh+ox6OOHE09Q7qY8tUjHX1crZTU6RJDbG8bk4370yRfXlGlhazPIBJjUeiK/Mh8JXpMvbajsUMND3VBvdL33jtSbF60zO7WMQNwyl5t/pwsGWdM0/3QoCs4EGBXs4LjkXAFOkruku7KNAFtd7DPpos8DG4zweaewd1hEn1ApZ/xn2hHMwDjkfbICwxtFvenq9xyS1sjgKamppkrSCMboM+rmnpTZRHw0vaTeFw4D7XZpI8qJkVy6sjI/tooHndevobx2T9OOwOLjueIPRV9SKic7JpecgN3sKKeosw7G3VM8pn41WwJYEzmhufQMU1oQbDC6aNRZAVFSa+L99x4UmIeo9TiwzQTfEOLjLyObxVnQaeIgLpVYD56XrCL/dh9TyUa+tP8yC82YlHqxM+PNVkiD6qmxPJqSEh+Wqie994+BnFZv867gxAVbkn+hPjIOlV2UtOzhKArag9rVbeFsMs9H3NFpITzkWQfJEX2nvPcJwF/H9eyzYbDNRZ9QKCZ+sViBnReso7xi3JQPBjvjODbCx4FcYrMpuOLelViBuXdz5R0FHRRrZ7owzwXe0P+07fgP2IHOdmFyvjDNlJlVbrS7N40TGdOqpT2wH4Af12qnqyYS05cdaCvmfDRNxBeXqCK98UlF2Qd/MDc1jFNf0W6gfH2XH5XUEK+wv3KNRh+XL+TsdsgDXMGsZzxxD0ZbRWjjtbjBC01OBXirPrTcDlzUaTRzc8vGnICoJ/wjT4McEz64pq1U0QfawK5hrb4PgFoFreD84EsA3RNsIDo2SdVb1PY5oSyN2ZbdVGmnrDechxkSOyP5MtoQlxWsc3UyCMHaCXH4pbKznsVd0C9kvDTLFZ5TaXB8ck2SHNbu5ntlTETGDDVt/Di3mIZdEK1jfzXOR8sQ6SZ6dAtUDRisoy11D9lADXbxJ360XgdYFWt0uzeNExiQL2K54Z+NXkc+ca4iQ4zBD+h6rft1jVWQF6mkfPfLwQhXaOF6dB0GXMJsZD7sRN4ElYKuoz72jkCP1u21tLDNg0/da2d8NBjXFpdp9qFp1FlcG9f4ozl2XAcc1q6lP+BLxB0VqDe+8t8HX1H+vWfuVECRjtRsJe2wysdaEa0iKHAK0ZkR6uGrd0nESJblvuRuyJmW2NWttbk1zdYYlSghPHXKQxtHreM/sUwQnY/1uPXxd57BHdHpN6/5jATMU6tgPzNYhtqQauaqdosWgI71bfl5NgqF2AWp57hmCIQflOkm6bbKQx6Afye/cs5flM5xMSd88MsUmJYutL11zoJcwGvk/bbfhtjHL2d55pZZgQkra6eotc0VmRXt9j10C4NZBHmtuDbdA59WaGD87gTYAJQCrqO9JI5Fj9brNb4wmEVd0PihPHTY1xBUOKOmbxbN2dlVqSX4MJwGWBXu9G5k29JKgK/lv3ONEliQ6m2nKBSCkpsQ6yX5Jx/E3ZS8YTkgSgHcQi/kv/dIBEiVdCzkfcvIxdtVbeC4tp8WEJZqcHmyicQbB68jPiJJgd/OJP1gcHYIhZwW7iXv9M2EjFPrpTzwmIbf03tkubBKhMYNJ631+nTJxxnWrXfoJg+EH8BoN/X1yEbYA2QgObWemEaJN/EnvPHeAF+Wa8QGC8iTG9AsoOixzBUZEjl1ePUUjMEP6HqlePVNwUwULTY890pF2RR5oDn3yAePF29g+72UXUbS0S8wuzddgR3V/iF5NwxDXZDsAoeLT5cZkKsn4T9EFZqKlqhm+fFMQt7V7jR+8AyX3JKrZC03jkHYQK144fwVgMLckyrhrbENxc4WLSN88QsEiJKsZX5nD0dY06W5JGkZCYeZEz81O2TKVp/Ve7bo/lwQCQcoIToxTBAIHTw+JjHxTcDbFf2nPDVelozQqiS65dxWih1v5nol3hYEDzF+eDrzysXfFe83b6aNR1tSKyv59A8N3AP5sv2j2suUXyVhYn4xygGd1Kzl9naJS9tQLaL0sksAERYute44Ws/UjKyo5/n1jETQF6gjN/VblsjWuvQsZx4T31KtofqolJyG0Frt5bdxD8Uely7k8HNMxVWQrHKpO8QUCtcr4qXsERHZXhPi5ywjHISPwji06CDIBxlR7iK9c8wDFROrt+eoFYHHktDqobf1CxQIm3zgayQZ0RfBPyY5NcsGWtS2fyU9X5oE2tfutS8nTsVZlCvlaOFZAphWbzPsIs2EXwQxv6U0MM0DDoI9LfJkHRUcl+nsurEIQlqUaqT+8wLHlRpktDSpPQBVSIF8tOw2yUXX1SjnOfWLRl7X6W98NouNEly+4GN+s50UmRVuIf01yUDc1jzxuPGOlRuU6eB8NtVZwU2qOqJ58knH2Jav534xT9Bc1qhg/raPQN7Cbab+LNBYxJHX6mL7Mt2kp+m+J//zy0Ue0+sj77EPxV/VKGD1rJecyRpUrSR/pY8FnBdpIXlxDJfaUCkl/PMKAB6TKm2EVCjRAtpR/iH+NQ6AGtCvoPlgT4IZgizlePdLhBmGJqxlaEtLh5sW7ex4tAnCGUT9rr6nTUNfUy3iNXNd1g4Mtzz2pWdeU46Qr+e1tYrVCt344WukW8YLgLv0KvRc01bI4CgpqaZJkklG6DPppp6U2gQ9tL2knFcSQH+jO3SNncdMcONhfWAYlBCWLrS9dMiHyFUsY/2iDYVfhynkPTfRDMSMqGk2+3INxh1W/Ka75ElFXIfpJf8yjsDMgmajLrnBDAxQUipl/nAL1B2RviF5c04BHsGrZj72m0aZkfiy8LzXX5qf0+ni7LXPhsyT6Se+MRhHiZBupvjjTAAe0f0tI78TEYZdFeqkfP5O1AiFLWD4oxuXiAE/ITk0gARcRiMyNKzdXJWcgng1LydNkkuHLzQsZ1qQGwP7MDsmGZANnTXoc+J2mhQOh70lK6KdQYiHOPNvcJzUDNE/s+r6G5YEyvA++Xk2jYRfVjyxbD6PwN4SaWe/4IrH3pJsIzmgihzEjPfgY671jAXNly2geyWNx5uTP+S6s1+GWhPutmi21h3UCOsr9vh1z0dMFu7nLbfIxUhULSG7cx0GXRMuMy4qx9rVVdFrpD71x8UPQj6n//YJBNpT6efpMQoDnparNfG5xI7JnpSrLH2xXJFSRq/wbiMMU80AOTc/Z1oRGUS7rSu/BUBEmtOuZz3xDYddhTrztXJOkZhR7GfrdcnGnVJluSYtjBqDGNL8oXx1jZYYlmtlaHRLwVgSvjN/ccxQm4+0uTXysU5DXxL9oTwxzsedEjhlffDYgpxTOPe9Jk5WAU8xeXn7/ImWigUtJDxlWRDLg3jj+/MARpnD+ayt8ZoJF4gh9bIt4A8QCQdr8KulAxAI0Snlu7JMBV5VaaboIAUUQl3sKKeotY3DmQfv5fk3yUPZh+yiu2eOwt6QLaHur1ddQAES7mN7cZ2BHdX+Jvky29DYgq5yu3bOA5qUIue1OkSc2tpFvPBsJpyD3tWn5X/g3skJEb5x7ndbVs3DvjywukaFFsoAIXetNUnAnRXv431yDAIIBL8ta3JJxx2Gtnjlbk3agxqXbzW+ctyEHNQvpKhXcb+ZFGzDxw0e0BnesiyhMvfKQF9e7LSpZAxGGVJs5f2wzVSblG/j+bbb0pAcZy19OPVCxxhFOqksNFmRyFR8c2kjmoXJBvxmaWWeEtfctKcmvfDNhNiWbCcuoxzIG5TsYeizjEBY1jpmuzfFn8ZOaHqlOyYOhNiH6Gb5NQpDy0fsYv81nQDcwm7g/ezHTIKCFH5kffHJBN6e7zUq44oD2tDsJ730TpGeVCwiZm9HSc8KBfgiPvYGRthGuyqrshxRytS+Mi28HBLcFqq+pK+VhADdEz6yLTyOgZsX7+NodI6EiJctpGt0SwGcRrD49C7LSEeIlm81vXRNRF4VOyT7tArTCpDicG+zTAAaD/W9rnF2CkDbFuglb2Iejh+Tq6F5oYtGnpRv5ntlSEbGDfc8vekmxYQdxazkP3TdgVjTaXf8tUnXnJftYz7xik6UyfekIK71jAXNlSwneqWIgR0VfPG9sA/AC1roJnkmkV7HyKortvq2SQTMF7ym/7eLw5tXrKHqNI7CjxPupC6vlpjV0ZDqZbw1jcJMRKZ1uTCKBU/SbKN8MdtC2FQrNqfp0M3Zn9Ptpf8ljkMMkiklP/SJBsmTbre48U5BzVLrrabtVYWGTvAWG763ziQmKv9zODPO0Z2QLeHrdMnECJJwvKJsiBqFHJdvNb20CBYcF65k/XaIwwoU72D6d0wETR2+uTX09g0Fn0Ssp/o3HgFeFS1hPrIYgt/WqmQ7MZiHBkhkOPs75sxDH1EtYy8mAIZaU/hlvKCPwx7WbnJ8c0teFMk34Weu/UxHnAQvJP22D4YIUmwiuaIP1RrSaWZotdDdFx3paSfoss3GGQfppD3xWwVbh+yiu2eOwt6QLaHtPZxaVdQXb6M7Mt2BHAStp//yWEVd0PihvvMOVxkWrCUn71XN2xvG6qZ9pYyGndW9pPjzioaYgK8kbTeOQw1Q/rynLNDCxg1ApCXtsQ3G3Zdosz1yT4SIny/mv7FaQFtVtKzn7lkIhJvFPKX/ttyEHMRpIDyny4Delq4lLzaJQ1xM92wg8uKMwdqEqWZ8dE9WDFkpIDz0ipId0ftj/nQIRMXP5D05f7eJRdgT/Cb88w3UXlPpZr0ggkMYES/hfCCYzYcNpeQgv6CDTk2d5uiyppxDW9F/4/2iCkVfhy9lOnfWDMWJaun2/LdPQZ8WvKP/t5sCWBb5oDt2zpNaEa5hrqiW3EDBES0gPfWL1BoU6vW/cUyFXpIq4b5mm0oYVDij5i6RDd3YlS3lPaWMxB/Xfae6sdhC25H6In1wTBJYU2+94rwVgoOO1awl7bTLRdvFqGN5sR/FWpHq5jpnCsQIlna9pGlIS5VIEX+jbLWNlosE4rWo5NkFmFKuIi+k3c1cjPB9dfQwj5Ca0e40PvdPQUxQq6Vv9QnCX1c79Cr2ysJAmKDpbLLyScZMAzyjffLPx1lRK+c44BkXHdBvYD48jtkBxnTxtC5wXVCLhLz0PnVMglxVb6E7s0fGHl/pZTr12ZyAiONroigggkrPB23jv/VKQ9iWpaD+sodCT4T94e35AUyWwZLuIH9wiIRfV69t/3YBBd2QqeG/dEdHXtBi56F8QpMWSYZq5Xi1zMLQlmkhcXFY0UkT+XOpo9wS3RBufODpFYGBn5jtIbf3S8Te0KBjfPVFgJxCuSv0JBrGWtR0/+ZvyslHyAC8J752DpaOhOljPHeJRYqBPaA+c08F3d0n7KU18wdF3ZRopnw3HpMM3yTw7OEIRt4Z7ie6tQ2HxE8wu7N7pl4WkJk/rbAlWZCLg3jnPXEGwt2Tr2d8MU1ZAoE0pyeuZh6P3NTt5P23yIBcgG+lOeINxl9UKyY59RCdhR3sKXb49s6H3VJt9jk1D8IbVajjOvbdB95WKCL6LNedRlQWfuL9pI4H21fuZqxzS8FP0emnvvGPhkpRquOg7JEfmtkSODUsNMmFnZduJLp5jMQc1K73K72J0tmTa/kkLV+AEghALyd9Z1uRDoa85zozxYCcQrkr6/YeEMvSoal0vtmLko0FaLGo51+WnIA+szxj3NAJByw3KqEJVIrdO681cHSKw55XLeE9t02VCsOlYn6hi4BcF/ti+jGYhYZIMS37eSbARdlWvCs/c04FSxIr9/ngi8feEj8iPvGen8dcNbEjPfDLFJ1UbOftJYwAmUBt4PuzH4dYxyo1fXVRGAVd7e+lPDVchdkH6Gd959sNWla5pHpyjEBcEChh7qlR3EZQFn7lfDXJBU/RrCTscIuDnEGsZ3wlCQPKVS22oK7VTdhZF/il/SWFhpwSqOQ/thvXXsOs9znwikbdkeT8tHqFQAFeA/pwbScfQJxWJiI8oNlPSBM78egzHtEIGeasZWvNCYabFmmn//RcEI0ZaSEodwqC25Y9J7oyDsGaXbA/4LQwnsNfhKimPqSOxdzQKTB+dQtBT4B/dK/lTYVVmaBub2q0C9WMEv8hLDLOQR+QqS24oByXHBCv8Snkng6USDeiqP/0XpITRK7wKibIVw2A/PE5ppuWX0M/deumFIhQHq0+s6g5X5UdUeilPffLRVoUKjAspwABXkJto7zsFUwHlcK6NagkjsVa0C9hbHEKAZ3BqOG+pR6SDkVr5+CoVVkJGxJrZWywjgaMlu3k+DEb19SSq3e+sIzBzVRr/jTs1sBC2lR+JvikDYcOHuwnuLJcUR/BKXW/tM8B2Ff//fS7WYjFXZdoID52iVCZlS+ku7Ra1I/HPjP7MA7K34lkaqshsNrVTVC5sa973RUdFSxjf7IIxx3W6Pes5cWEhNzwPj3/psgF3NC8Jfzy3YFZEThjOfPLV5gX7Oc984/OFEtm5/I6M0tAHVVlpa6jHMFb1W6lPTBOwM3TKyH8dVYPkBv5ubZ8tE8P3RM8MLNkyVRORK207mcCUE+TK2S9rddcQNNRbXAopAUFWtGsZjwjCASdFXigPHDbRRgUqran6cQfnckGb+lvpQ0GnBKv5Tq7yANdEO8l+LIflM3b6i2oKRFCwV/Arqe9906FjhCuYmhxj4KZwT+lePYaRx2Gt/g0LZkLBprSvKR5dohCzZEopXo02YbZ0v0gfPGPkJ7IpOhwYTuPgF9X7SV7Zx4InlNtcH7xztIaVW+3O/ZIw5WMNH76araLBwyQriastQ/H2cBtp71gi8Rekj8j/rQenscItLEnvPDNlJwX6qAuN4+GXNS8cbLxn4+bFK8lPDDFmcYMuS5k+vIcgR/U76d8pE4CXNQs4XgnjICbkqwwqvmE3EZQAqzh/nEL1BtU7GYscUvQXBWp4a+wywIbEfim5i3EGNsbxuukfzdcBd3VLLfrPYpHnICvJbxjSgeegK2+Z23FwgFaFG9gbbDNxNqU/GF8oE+RnJEv5fokmkhal+W4JGjISYXa0y31uPLMxZyQuyF9NpmEWdLoIWwiWdQOjLW94XBzyhCbUL60OjaPQR0DLWJ+oYsB3Fa7Y/822ITBXPf+aT+0ydYfleji7LcNwgsTqffwMcqDGFMrpC7gg5+FnDUhZrvwzEc9LBGgbjYPhhkUv+V49F+AGVdvdX20lMzHjirpNvxzTxWdFC3i7bfIxUhXKqH6cx0GXRM9aH1oV88V1dPvoy41CQfchKsnvSMIgB9SqfEvsEjCGBZ4puUvEVjJDIbj5ng1ThRMnGw0fjJJF9lTqGY8o00AHFHqbaHuFJEBXVH+JvikDcbfFOizPXJOkZtXLaR/5JpNHYag6He4WQ+E2cYoZ75z3IPeUSghaHXJxRtHraI+cd1AXYz0uLXy8x7C2wc9rHrkm1HPxrhkvfDYh93WKHc69BiGBM72fngqtI2WHRZot/m0CQUaQGlnv/RaB96SfyH/MUyYgB8l5OD78p4F2BVrYu4xSQBIUO6j+zPfhBiUqzV69QWWgAks6OY6pZwCzxE8JHyk3ZDRwfkzqrKPRlwTPfYuIFbeQNBCrmbuPE+AnZBrJvw32NNPUirm+qFfk4/dLCfl/EKNXZvSKuU+9M+HHca+tPvzSAWa3KpjODkOEsvALm7wuUVSEh6QbuX5sQ+EHRTkID14jMHa0WOlf/IABFxGIzI0rRpek4gZf7U9ck7HHNfr4TR3jQWQVr2177MeFIjdJ+ylsfJPhJsU7Sc+vM0AlRaqIX6yCENTlW/iMDRMVhMCO27puPWMhlxQoCe4MwfFS4b45KrknFcOA+9ivbHKmISMtuBq/fWER9mUbyGyNcjGEhFrMS48wNYL1CgnufWX3sfOKDowaDQOxF4Hf7a/9w8AGJL5Niq0zEJdVy4wLb0UGMRYl+1gezbOR49CPqmw45tQ3xVpLvr1i4dfVCllYSqeXMmMBmSqrzyA1IjCfTdrsIyGVVXqp312TkOelCjwpaoQ0ZQOWC5kf3FLwE4WbfM5cArByJJrJGt3zsQY07T99z3NDgUdl2xgvXbflh7UKWP9d4vDG1a+M39xzFCbjPA5JLAiHdAfUS/lPrcOxNWXq6U79VgUkVP74/mwDAZExrUtb6o3y0bPwTj3b6aJhhiaKWMpJgTXHAf78Tlk2M0X3LT1tm20mpANBz9lqqFfBwzFP3KoMxsRyBM+82glhR3QmTpus+xmn5UdA3h1eaBeEMtHaLQu5MkXS0LiM64s0tgG0VEupbx3ThSJRCMnvSMMgl6Q7abvtMiXG9HrZfWsVx2amEbtpey1DwecVP2mOKBLg1iR7re+8t8CHJH9LanuFIdSnpQvdL91S8GOFmnifOBKw5nCKyV49ssWyBHmujSpCs/CWFdm5KyhXAceVLh0LmdakB4V7qk+Np3WEF016HPidpoVToe9JSuinUGIBTjvLOEJxBuWKyS6MErFRhxirXQ4t5iCGBfvov3ynYFbUqkjKbKLR9gAKyb/Mwufx03l5aF984rXjZRsZa4wjkJIUKwielK3u1+HL2c7tYWYRU0oaOL9styEX8fpZD/xSlBblHmluDbdB59RLDC6b5WfBEKCKbO45AlH2pAu5PYyGNbPUKti7OFdF4lF7KTmJpUZCYwYOCco499DyMI9KyggyQHdk6pkPXZNQZ7AOC0p7hSRBlzR72G5ZA8HXVT8YPnx38UbUSyh63IIRR2GsL7lfc3IhJyGLCD6cx8Wmsdt8Py0DMQa1udib6TdwZ1NZ6ixYaGeRJxXJ+U7JBiLTNI89Oy1nNaPGnh3uzNMhYXPdHj7eXVYEIwYriasto6EGJK4Yzuxy0KZw29m/CCLn4WcMSNkrvNNBZzQ6vcust9FyNSsJPwyzs9aR7z1+vUQnYCIa2vjLjINwRjULzVpoVuTSNPr4zB2idPJnL3i6riHmBHEgiGzrrXLgBzU7aX5cUuDz0c4KHqlCQPKVOtiIKqEHNhbUmnneGWPxEyTL6Q+IEyF2NOrt79w3wdfUf684W1WQ0EfAz6j7rLfQF3Q6OP5Og7RDgKt5r52TsDa1/BqYCyNjkUbBXixLKTcAh/X4WF8p18OSpX5N+x2WVXOAufspLc2jcDdlOimfDcekwze6iN+YYyHWpH7Yjh0C9aGT2Q4+zvmzEQd1q23/PWMlFgRKCJ49FoCnxIsce333ZtUSPYkZj4xxEWNAr9m/bCNB53SLqRuNg7Bn5Tp9iyiRQ/UietpLLmy3BMSx27yKWcPFE4HZvOqtssHXBIu4Puv1x+VR4Ij4P2wS9QbFOv1uXEJAw/Qa3I+MYiESlXrpuVuBBjaypVrYz63z4YPBqrrKCDJRpkUKGb8uM9G2dDrv+FtRVeSFoCqJfkwzAcOEG5g6HWPgh2TbrU+dNpHWte07ODvjxqCWdbvYT0zHIPeUSghaHXJxRtHqCM98w7Qmk/y7CEzM8+Fmsc9qT31ysTMU2zhL/HLgQ+QKWZ+9BsWiI71bfr5t8nC2YWsY33mCEZZVWk06bWIBs0Q7mR4YI7ZBZw0JaP4o54Bn5VsdL6xD4bbw3/h+zMfgBlWemb581TYAR3rbnb4NQzFXsT8pn41WwPbl2phvGeNwxyCaaW/7dfMB5KQfuL9pIiGH5G+JnjyCQTMQaWgPuUPQ5gW7afhPNFZGF5G7aQ95YgHmJdpNH4ySALJlGgkeTefBxmR/rwnKIXFg94R7GC4sNxUkxetMzjyDECZ1r+mOTKLAYiU9izgLslOQ9rW/KG/9w5HWJC7I732jRCfFaxzfvIOQ5/L5PilsrNPk44XbjQ69o9VmJEpI35hjUAe0ao3P3dJ1oVPN/8ZgoiMVhgU7Oa+8giAixGrt/xyiEKcQ2+kLXhMmQaI8OJi+iMeCZ+Vf+B7cYhAGhErcbmzTIReVm61evORTMfIKrqmO3IK1ZxS/LBppEoAHhM5oDt3TUYb0z1lvKzE2MfQU+vwvHBdh16U7aCsdguQXNHsZy+0iIOKUGqn9a/WXFhKlSk2ObeNV9xWbSd6Y9hK25H6I38yDkdNU675YejFwIFaQK5kPnFK1J5RfGA7s84SCJrsYT0nD0dZxrY+p6yZD4TY0zypfjaNwp1XamA9Z81FmFSuM30xjkGaXbc/tfQxXsNala/nv7AIVZhTbGE7YY2B3pVtNKp+zcXFDbCt7Kq1ycZZFOj3+bQM1F/Va6N44InEDR5qYzmxjtvXXLKuca5xDkeZVWenvnEPB8jG4SdoME6Vjcej7SzmBoxBD6wpp6ggnAieFryvvfYPkFAUaiH/Jx4T25MuYPus1dTG0VDtrL5wCI5e0H6zMqOIkwuFeC1spY/GWVUtp+Sg1l5TW5I4MLJlDRPJhWmwbmDbV1iEv3T5J1uSzkAvqbG/UdUXjkO+pamhXICKAPzwKPFbVIvWO7Ar+FlV2dCxv+RuSU+Em1W8Myy7DodNlK+jvLMIwYoSryIvMo0AHYzk/GDhJppWC0C9pHx1ngBcF/hlfbDJkhrRO2d/ZUKGwUjkPX9qotxQicD/t/G0DNRb02unO2COh96DamH4cs2NkNkjdXYtYIQF2QQsZfsliYNcgG7lPuGfidlWemC48kWfRU2tuqP6t1yAWJQvJ+2wSAAYlrqwunQME1oQbDC6rpScxIEXbqRuMUkH3FV9tTsgDpDdkLg0rzyDE4rGeCOn6dcciYwGZGR6pYyE3NWvdH/ySQaclHq0rbfOQV0Vr/ysLxWDQdLQ6qG39QsUCJt84+skWpEXwT8hujQKAFnXub6np4gOVk4Y/CSoY9/CCYE7s2j23RQJU7l376FdwYoZJ7gxpCIBk46V66A89M2F2VFro+9nGA/d1ir3P3aLRFWPd/j7OPVJVYyYriasss+FGlVst/gwywbcAH8hvnGP2UHcNGNmOjWdlBrHKTQ8dJzViNnntWghHwAZEilkKCAFEcYMuSri/LKNxhkVrGdtsYkDiFTqZH8njcCaUehwLb0QXUbRV6+htveNxlyYrmE5eUlEj0cmbWylj8ZZVS2n5KDWXlNbkjgwsmUNE4gFabAvYNtXW8S+9PknW1LSA7484ugWwUEelaxnfiSZVBLXrTM4s4qCHZNutTu0zsHZ1nC/4n3JiUPahimn/3aIVY2ZaSEodknAXxRppR+KcwROjnE/tfIzzUFbFr2gO3dLhNiDKiVsYQ/RGUWpJirj2A8N2eSu6b+0jYUdxTq3cXQOVF4Tq2bptYgGzRCuo/8wT80X3LFgYb61j0WVVy+m/XmMB51aLuVoJIFKSEeu5Du20J2FAetpLLmy3BMSx22yqScPFE1HerA4Y5nQGwZ5sC29FogRQla69q673pSekqomvDCIBV2SazKpJYZHWdGu9qCvFxzJGRUoJf2z35fRlCz0e7OOV9pTOiK/Mh8HnROtraXuVNKSGYOo9D/1H1IOnCQ2aONfRJrXLKRr4ZrIWpfluCYvjQoCWdZuZPizHBUNEOpjeDLIwZLUrWE8fk0EG4f1+PVnvF5ATUC4tLCnnoEdECglfrCEgFwfamPq48ZWBJigLr0uoNgVDBS4s2/yGZJLg3jm7SQZQ4lHf7Ft8tqIF4gh9XIxo56F25As5P21yUFbk/93KDkMQZjXemc8ZpUZgk+qq3b45gwBHFUt9j33yhBYB+kh+TSdAtuRrjC7r5WMARNWa+H6pIlGHZC9Nb3wzNBfgaxgPfEbQhhVLbahbtVN2lvWqyLssI/X3lds4GswC8bJkPok/XDfBp9R/rjgLVTRB50ArqXtt0+AGpftIih1TBIIFXyj6/VLVc4GPDSxvVoaA9rTL6TsoVwLH5U7IT32igLZln0n/3NPA04epHiksjLLwd8cbqR9t8IF2NYiIXshHgzPFfgzLuXH1ZUIdX75f7eJih7WJmb4ZpsKi5F8M+r0nhJNgH+jaWXd2ZCYZXIyP+SYF9mAevQtJQ4XDAMr9a2inJWZAz92PKKDzFcda36zK/IYkMyYv7a88k8DWBRp5bh0TpPJguclrq/QDADTE/7gfnCIhF2XPTW48kgBXZIpcjKxigdekCwn9aaQ3tlZF/ijP2WNhBnSqKU6c9hHG5LpJrmyDJHNWq/tpylUAweO1a30uHCNgZ9FriYocgxRnZAu9Tv0yYeLBjLztz1MyUJaVG8kdPQPAxkXqCSo4UdGSpXsM+miwIhK3SfsoPN3jcHOgj0pPfXeBp4S6mVssotG20Uv5no0SsUESCSu6b43i4ZZlO0r/vWHxV/A/ukpMZ6Tzld7di3/3Y0FijHiIv1wywbeV79yLrhOABnw19/8YgxA2McpJD230QzETmg6o/q3XIbcVy6kfjUbABmTaOHqNE6TX1FucL0v111V05FsozswXhSYh6j1PjIY1s9cYHavJhvCGBBrp/U6RJDbG8boIr70jcaMlOziK6NYw1jTqmK8ckMAHtrvuXR6mxGDisQ9YKlgH1eOlLh3qzRbFcgBPyQvYRkBTINlL/Ss3V7VnIJ5tS8nTZJJBy80bKdakBsD+bA7JlsQDZ016HFidpqUDoe9JSuhHUGIRvjzb3Cc14zRP3Fq+huWBMrwPvl5No2EX1Y8sWw7D4ULEWknO2CJBFzDb2H8YIufhZw242E8IIqF3VfrZa41zYeZET/h+DHKwAtS6GQ7JpCexV3r6+Cos8zBTBLp4r41ChPI0LqmarXME8mC4KhqfQfMgNNXreHuoh0M35etIWx2C5BbFKwifDTKA56F+7YhLZcdnBvX5KR/P80DDACjdPokXNSdhD63MmBfgxtUrb3nbFDDQV1AOLQ19wzUmxeo4nkgSkDcVu7mP6cJhsiTt720KQsLx52GKWT4tpyG3ddoITlnycMbB68jPiJNAxpIdbiksCKLAtsWr+ev8YwBHRJ4Yz2yDcce0fh3OjbJloyMsbupN7UMAp7RbSe/t12EmNPp5b0zztefESvyfbDNnpdcsrIkbnLPFAsEoixrJR9TnVIq4rnimRWWVSs1fHfV39QOKrqmqLbPhljWrbY5NQvDnNb5M6qzDEBfV2whsq/XVkTVwjhubrWZkIyQunOs4BjBS8U75ivjW9QK1Hzw9ujASYmJhmryKqbIE8gGovdrsQ5D2pDpp/gxDMHNxj419OzWwsZfkb4gPPTMAB8FrKN788wEiJKu9Ts0D0QcF/SvdCALCsPIk+zhbDPJww2WKKV7p8vFihXp839xzoWcjPBsJrF3i8Hahz0jbPJeh91DvvDyOV3SjIWuZX92SdYTHHk/+GqzCMBMlmli7CUdANpTaCL48YYF3pkuJq3mAE0F2GGyZqrlXovOhK6iujaMAJgVbaJ7IpkVlhSvZzumgUiUBqls9v20DdWQ1CxkfPFNUFiXqjC5Ns1G3kJuoy65QMwE0VTqAAYK3YecEaxlfSMIBU/SK3I/ds+CCcXv6fa8UZydm5SoYywjCtdYF21nuHMJBFiR6zcro89GWVQteCWj0ANHnN9u5341DYGcVm/n6ONfQdwT6uV79AsNG5O0+GetjAjDWca6NTi2jgddUXuzaPcJxFteLufzsw2DXc71v6Twc55WDp/uYPrkjcQMVupgOuGKxs+Q7+T59JiEwVz0bf37882EXxR8Iv62SJRYk6jkOLbaBh9Q7Wa/cc+OFME34HK/M45AWUQuZv/wyMJLQGrjueILR13Wema5JpCexV3pquX7pRyAnha8pT/wjhBblnmgenMMB48SLuGuqJbdVdTRamGuMY+EWsSt4b0wjJBa06nyOvaJAh6FaGbmPNRe2gqWafY4sMkX2BRsZn4gSMaYE26m7TrLgBxQ6O607FZAEpZR6yG/94+Ul5EsJXtyDEBIl+3mOGcKhpvX5bynrNkLhQiUabYsOw6HTZcrYXknydCZFenmbzGM0JtPtLk19PLKEJtXLCZ8dsrHnRI4YjxhhENbkCokevQMFoXPdS37f6bMQx9RqCa9pg5HyxA4Zvj0SNefUP8oOXRLX8QOJnEvvPHeAJ3QquBuMI5DXUBqIPwzX4WeFWlgaLNX2cYd6erieeYJRliVPKP890gWyFLroeozTEMcAX1lvKzE3IFTU68h7jZMwkzEqye9IwtCHhOtsjs0SwYYFulidayXnMkflOn2PHXPBNhGKKerNI1DWdMr5vm3nJJQUq/tpy8U0Qdelv4m+WQMR1sFqKN58R/A2tctpH/kmk8dhrE9oOjN2oUbBi9mPWfPxl400x48p8kDWdV+M39xzFCcjOT95jB2XsDa1q5gvqSNxgxarOI+8c7Rj5gpZmp5i0ZHzbE7qTp2ixYflOxifeYIRh4Sa6K8oIrFnVfu4y11zRiGjyX19u77zkLOBCIm+zecRhpRP+W49g7Bi1epprpyRZ4FSew6pTy3TxWcVG22OLZKUFiUKiG4co9AnJa9Y//ohN2HlZZr864xj4VP1urmvDCJRI/QaecvsAlGWBH4omeukA3a2QbhIr70jEGMlm4lazVKRomcaed/cgoEDVFv+KA8FZEGmlNqJfkkCsAcVe9wqONfQVjW7u16t0gG3FO5PaTuCknHmxct5KyhXA9f1aklaHQIEJ8VrHN/ccmFX8kwLCeyoovCn0Sp4X6wSwffkKvgPbUJ0h/Rqjc/Ns2CAM2nLfl5N9iNWAWiZ7q1DMILEmgm6bDaBJ9XqjJ4co7YlMn2JGG/4IwE2BV/4b32jVMaUiyxvHHcFRFVbrV5NNEflA2p6mO8d02VnEfvJn71ChBclSvkvjbJk1zR/WW8rMTYwNWT7WF7Np2H3kSudbixCQEawa1gercbRNnUOKMk6BDcmgqVquL4d8+GDwYl9Huzjlfb0zoivzIfARwUam2m7FERAh+R7bS4cI2BnFYtszlzigIIlisnfvdPRAiTtf/m/clKBR3TPKXsNIzFvSxVZKh1yMDZEq8w7z9Ig06OdWwg8zPewR5R7qE7J54AnlJ4YLzzyQOPlWjmKnBKh9WNdHz7eTcYghzRrWNvpg1EGJProumwC1eeUiyjfDGenQKcPGWg//DIVJ3RP+T9Np/TFVJusbxwDcELV+om6LJV3ocd7Ojj+qYOhNiH6KZ5tQ+QWNQqYn7njUDeAmhiv/2QXkQTF77kvfBPwR2XbbW8MIlQXFDp4ztlCMTKVatlIKhUXRwKk+t2PbZcBZmFvawrMIgDWNEvZK0zDIIeVup4tOzWBEGfwKrk++QMR00FqKb6NU8DiJctpGtySccdkmW/JaxaGoabFzyl+PUcit+VKmT4tMjA3weoIK8yjoPf3bR8ZTPijIMOEa+lb/BLRt8SbPPvYpgDWZEqJ/90CY5GT3U/vDj1CwLMAyL3cHdIlF4SaTf4c4pDWcNuoDy1yhzUyTYxNu1lm5FIRz/n/3XIhlzRP+H5ck3Gi1au5rvmlR8BD/kr5Xmy35WcVG22OXQJQ0hWamQqItlQyoJvo+6uV18DgRds4f2kiIYehKsgf6MIA9sUaea7ZQsGG0Vt4rWp183PD4V8tawmnI5e0z2kKzPJAgmVrGM8Y0oBjVWsvPTs1gRBG9Hqt620zAAalOymKHVNwMiXL+a5pwrGm1RmrORuSBqF21Zttbk1zdYLwH8zOzaMhBtHrCf6cR1DXx21/+CxsY+QnlAu5/qwHZUPQ6ShOuGNgB7FKCd+94nCFYx0fvoqs8tWCEY4N//1XpRZEC3mqbDJBI0Q7WH8IIqfxAkwpaP6IIqF3dU/5P/1zgCLQG+iOaIMxVmWemf7dNYZ1Bm9uqa5dk7GDBdt575wylBR02vhunHek8wC4GD8bMTZB9BCraH68F2BXFbrNb1wzYPP1KtjP/NYVxqWaebhPNEf2EqWLCd5ZYgHnVd+tHtzyVfckekkrTZNAw1QajzhPBADAtvAq+T5ZA3F3lEtcKh9T4NZwi/kPvVKhAiVdizh78hPhNnSvKf5J8/DWVF7IPknzQHeFGmmfnNdRZ1dsf4koTjNQR3QLuR69s3GDFvrozyzzEbd1uj0quZYCkCIdn84arUNwwyQriasukjGGlV4bPv0TxSNFq1nf3GKHcEcMOMj7vDOxFjQ76G8dk/TGBGvo/s2ypUeVSs1cTbX2FQFqqknvaUchd+W/KM890gQXVXo8Lh0CcYbkynkbq3XXRXUEK+wvHBOhFxVqvW5sQgFT9Oo5ju0SMZbRWrlNaQX2BoKmitjfzSfl0+GoaE+IE1F2MCpJ/n2XwMfEWy4tO6WA0Eb1H4m/iQEhtrRfGj+dUwBHvKXm3+nCcUb1+as4e+MCJbT0rytfHLJh1kXKOS8p8nEShJvZnyzCYRNnbS/pOExj4WOFqzgr/BMQIxWKmEv9InG2oUopKp4SoPBCDU9v2kmwYXMli/i7LLNxhgAbaW8sonC2ANr4b4xzh5FymXk4L0gjAdelSs0vmWJQViSrqSrIpyVkZZrIWizl52UCelup7wmDAZf1Sh2PnBKQ8tH6eM7J43DG5brML/oFZiDlBCsoz/kjgVela9krHKLhM/UqqNvsYoDGhcsNqXsV92dm4X4pr31TEKYV32heTEMxomVaGS+I0+DDVMtbafuVkPSm5MvJfkkCsafRaSg/bNcUQuCo6G5NI9VWhV3/2E9zYvGG1KtoWw0DxYelC/lejRIUJ4X6SI7okiC24+k/mZz4Z7A3ZW9pj+xD1WQkSkhO3FLg1/QO2X7NAyWh8nw7fn5csrHWEWtpDgmCIZaQGtluDHaBFyDaiB8II5dxE80srIxo56H3lUup7K1yUFbk++iueKZFZEHLuQ4dVbfhU5oOqP6tkmVmRXt9jF3i8IZEu/wvvXMwNvCbqMupBBeRNFU/uN9t4vUHZU+IL5yWECcEimgerdIhJ6FaOIk/NdcnAqXauK4cJ8X3NWstH4ySALJlagm7TdPRlwUPr0nL9cF0poVrmLtt8vF3YWt4PzgSsOa1v+hujMKBxwFJbflbYgORZjVvKB8cxyHn9FuITlny8MKF/0henbJxs6N93018jPPRY4Rb+E95I3AnlJs8Hvwy0YclEvfBDGYgkTJ8T+6u3IYhF8FrmLvJgXAixA4Y3j0T0SYA21nbXKO2VTIMKQyu/KPVJ0QrqT85YwTGpIs4nvzSoGaByvh+3XFmQYMrav2+vMch9jE/Kb+cQiFWRb5tC5jnQAeV2nh+n2XHZXR0u5jv2SIhh+RviB9IwlDj9IrZy+3CwKbBnim5i3EGdleUinnLLXcBV9UbiFrNUpHnICp4vzxShJYU369JbwVBEeO02thriQCxp3RbTM4sAxRmBN/pno0i0QZhrC+5mkZD0eZ1P81sTIPVh3X7+W5M01Qn9bpoi83joQaTOT5J/FxHsBeUCznPrBK1gxeKmEv8snG20UuJLgwWINFyCQ++35zycWe1i307LZOBUsVamapswhGXxZ/Jr9xz9iUzjWgMr6gi4XZUO6nrjbOB9ySLGBrIgKHGgcpJzxyV99F3eyr4jx3T5WZ16h2PnEPhIvH4mX+p41A39BupC6tEF/HEEKtJfqkjURfV691vDYYVErHPPavtsjXDgF4ryTsUJiZXhC7tjz2DRfVlmgiKz1Lg10S7ua9cE5SWJDqbaavhcQAn4CqJvzwn8dflC4j+SBOxRrRrWd49tpAWdbmLOkvyFqGGNIppf50XIPZF64hKHbKRVmHrGb+dssQnw30OTXxcQ/QnlBvZX7kj4ZYwy1iPLDbkh/Wqnc4dBiCR48xfvgqtUtDzJRv9/m13YiY1S1l6b3JA11VPyG+4I7NiAxw5GY/8MhUndeu9Lr1yhMck7/j+yIKhxoHLqd7coYMzkx5JmT590gFXxas4y2xiUNbR+ojfyeNQ5/TKWWuqJbdVdHRbWG8cY/H3FB9NblxCRBfkixn/vGbRV6FayV2vNReWAqT6qdssU4FmIYpZnj1C0bJlGpl/iNKwBhSrXjh/BeEEQ7cbCXttg+AThCuYmhwj4Ebk3y1PnULFVyVcX6hL4rJFtjVrbW5Nc3WH5QooXynzIKaUr0nvTMdQx/M9fj2YTvMgVwRvaf+ZIsHnQMq472yDYbPl2j3ObAMFoENtP49u7IYg93RLXf/9kyFCxDuN/SwyYNbQ2TkeHNOG9dcsrIyPjOOQdlVazQou0qTmJNvpPxzRcQLwbrnq+KBzFcdaGyi+7ZPBdkVr2WtItuNWla5pHt3zhNc0f1g7q1X38EQU77kP3ROQJ7Erma48kgBWYGqofy0D5SKWGqn9anQnhxaFen2OXXI197VvaG5MA1X3FDu97k2ChJfEyu+dO5Q0pIZg6j0PXcPgdrU5iIo5t9DS8Y7Nahni8cbF7f/ZeeIGhBIH7m1LydNwBmXa2P4MsvDWYc7s/IwTBCaS/A5JLJijMDfBKimPqSOhd9QOGA64YqCXJS7ZX9xmIIEzLct/fjwSdUMkW/3/vMdhltReGa8Mc6BzRPqYv3zj82EiSXjIv3xHgBf0q60uzZPkIhbrGDosIxHWNI6ZzxmlllFSXkvpPnmD4ffVam1rTMYBojXKqD/c0xJHgL78Dx+wMjVQgIvpro3jcefkaxmf+Oe0NLTqfI+cEsDm0VppOS81xyZXxe4pmywDUMYV260ePHJ1MmQ6aatMQoSWJDqbaKv0IWGTUCOnIK5zcXdha4mKHCPgjgqEPU4NkoG3EawvuRo2QzFHcYv5fpnzwdYFS+wenaJxAoX7aC6d11FnIzk/6S3N57DXZX+NLiniNUckCglOzDCww8Du+XpIV2WFpx1e/05tosGWZfv5GwgnQlZEThk+/MI159XvyF+tEuNhE1342E/4IsGnMQvJ7x0DdMaE//h+zRfgNoXb2d58gYMyQ/rbnb4NQzG3VM8oz+1GwSZF7qwunQME17QKOH6fZKfwIERLTC6N43Hj9Ut4Sx2CkEP1SnmP/dP1IrSO6B1LBcdnF5XoucsIxyFD8I49OggycWaEahkPPkOEsvAJyn0fwVARJrTrmc98Q2HXYU687VyTpGdl+x1OnVOgFjVNX2g/clLh9nXPKD4J8mFzZco5PknyUDalKxzejBNAw6Itv1hcGKMhE0ErSV/NMtBXQMo47rzmIdbVGp3P3dJ1oBId/546rdKx9nRLXf9NckUXhJpN/hzikNZwP8vf3HemUGPZeNmbvDeBF+VbyZuMI5DXUBvoj7yjEQdByqlOyaUnxedbnmgKDbPhdlTLex8pN2Q2oS9tSqknYIZFm5g/S3R3kYSgjhwMzaM1BrRbfW8MAzBH5Cu8j/0z8ZbBWjmJmmRDdhfF6wgbLCJQ18GLmXrNUpGiZJrYe6jyFFbgC5+pKlRAEjfwDi0P2db0U6GvOK6M87D2xPl5CvhmszMBiasZWvNCYabFmmn//RcEI0ZaSEocguB21S9IX9zXUVdSTdvNfXxXsHblekib/ePRh2WKnB6McxSGpbotzl2iwdVjLe86T+0ydYZle+lOGYPhRgReGT49E7XmBFvYe11jJzUzLYi4G70Tkbch7/q/fDcQJkRLvG9sd+H2NTvtXg31B8AjLks5T3mDMEdR+zjLbCKQAvHbvO85w3AX1cpofTshEqVU8H69q6nnQWdly8n//LCAU9HOCuqJZhXmxNspaXvVFjbWVV4MKw/yRffUizn+nFYR1/AqGK58gwDzVDtPLTo1IKHjtD+J/33r3ygUXxnPPIKQd2Tf6A/9M8F25fluef9zAiHiJXtJD53DdWNmWkiPKfNRZnTqfN9d15Qm841/+S14osCnlG9pP+3HgUdAy0j/vJLA0+VaOYqcEnFhogkOPs75syHX1GvJqy0SJRZESgjeKMagNJAf6I89Y/ZB4xw4zIodl6FH9eu5v20RgIIxv9oLOKclZsTLmH7cxTMUos5rmO4NI3FWQd6NrC2SlBVFO1g/HNbk1oXrrC+KRWcRxXCPfA+t0yCT0Ig9TFxCRBU0msj77kLAhgUKyZk/NHcmp+G7aXssI4GjJIupDvxGELbkO83tjIPQ1mT7v407dWEg87Sr2AupBqQDYA8YfozTALZ1yskf6cJgB2FJbAmLJkIhRtU7eSsMs6HTZSrYPt2mpCaky7mPvBIUJzIpPlh4TLNQY4UaOEv9ssWDFltcHoxzFIblG/muzWNhYPc8P48eTfbFo+FIOQstY5BixWpN/uwz4bNFmrhrXAKHMSO8TKys/KPVJwWa2B7JY+AmQBtpWiyX4fZFCmmOfORHZQNaWpkK6YPRgwS7qdtsMjAmofs4zs2yZNaEGwwtm5RHxbBEu1hrjGPhVtV/if4owvDj9Kq4b1lDkUbEen2pe9VDdqZU/infzZJRh6GLWQ7s0kX2dAp5/myXJJRkq/tpqjFwcFdku2lbbYMB99FqWDoc0wB2YIv5Ps1SdbIBaUx5iyZCkXa1a7lbDWIVhlRaWN7Z81B2ZavYP7iTwWaXbA85bK2XsDbBKwn+rAeB9/DLWJ+oYvB2xapJLum2I1BT/Rt9DlyTARYVKxk/eYPhB/AaCM7ccsXnlI8Mn61D9kUyTfgcrpwzwbeRC+nPyWOAIhR62J7Nx+G2scr5rwzk8zADKrupfnlHIBeFDyjPndKEF0TOaW4N8gTWtM9YH1o190V1ZPt5u43ThQdkb21tiMMglwU66MvtgkF2wVu5WD80R4JGlUr52y1z4bMlCznfyBLBomQ6aN48guSX1HqLjRjUpISHhNtpb/xDYddkWDjejSOgIgEqXW/skrH2dZwrHK9RAiHiJtvoXxxiFCNlDshejeKkJ8UbqIvoV3AHUyyrLN/4gMBzhfs5HsxyoTdQynk/DLYgpxQKXc7NsmCVYy1/bt5JsgHXRZopqyyz4ULFKglurHLFI0T7mK9Ncpc1Mp2JHK88M8UntRu5e43yVMYAG8iezMNwBkU6fbou5eegN3sKOW55gmHnUfpo/5kS0PckijkPueNwxxTPWW9fZWeRBMXqLP/t0jAj9ZsZr+wSQVbUOxxL7DJRVqXeKThfNYeHMqVreb+pYzHnBUs9H4ySQNYwKhjbqPcEtBSr+2kaJSBQE7VbmBttF/GXFavoHk1S0DIk6sm+CcPh1nSNOzh7JkIhpmGLCT9dFyDHldqM+h/mYRYFekzevGJwlzONSwmMLMeyx3QKGR5pI8H3UMr47rhiEAe1em3OHQMAlac9H54KrIKh0yXrGMstsjBSxA4ZjpzSxed0y+hfCCM3hTONaIjLWAdFBCWLrS7NM9CXFJsIjn234XbFGs1eDbVXhQOKrqr/fdIRJxRvKZ4pE4BG8ftoP7ynQZdFuwh7T2fGMbRQqpg/bVdh16EqyZsd8gGD9Vrca+5yUZKUGjlp22VDdiZUninv3EJAYyVb+f+dUkDCoCqZDwjRVJYUqz+JjwQwwLbwKxhrbHPgE4W76f9c0mRmBNvZX4zyxVcVLTs5O4MSYfLBqPi7ydMRd4VaWV6NAoEUVXp575zXdYYXTA5ZXOzzgWOgj0pPfXeCN9X6CY7JxiCT5fpJDm2CcOBDaQ+PH+mW5acFm0hrCCDVNYSaTf9cohDjRauYfhgi55U2WFyty7yTEeeV26hurTIkAhSbCJ6c06VHlUrNXh21R/FXelpJ+i2ycCMFam1rblJARzWuaV6c10A3NdvYv0sRNkH0EKtoPsxjMCP0WxgvmMKBUxBpaA+5QvDmxUqdqfoBB2JGFSrpf/0yQNdxi4lO3TJA0mVqfe4d5wSXpM+uKbtRcWBXhJ9tC6kgwafVOjj+3EPhIiQL+HrdgmG2ca1/+c9zAiGnYYvYPinzEXeFWllejQKBEoX6eG+c17QlQ53fXXy8x7FnBXu9D+wTMTdQyolb/SLUhzUayP/McnWgI71bfm+N4jEzJXt5771nYQYkXhjOPHaAp8TKjJ4co/Ngcn2MSP9cYrUndUu5f8liQcLwGexuHANxhpHKqa99ZSMxg2sq/b5tc8EzBLup22wjkMLR+njOyeGx5wSPWK+7ITcRtWT7qG4ZIlFXFG+IPijCkAc0Dih/iUJAgnF+7YpbtVN215G62Wst41DTJPt4iswyAcbQKukeaNMQZnR/r1krJbAUQ7a/ia98Y6Um9EuJj1xDFGdkf+gOXZaQZhUtn8nPcwJVtxWavW5NczDDZYuMH21ioOKFyxzf3HOhZyM8GwkcvYLwxxVb6EsZAFCz0Os4T1wyEcPA623vrAIBATMMS1vqjvKh0yY7yM88ElSyxVqZqmzicQcw2riOyAdjQRP9OdyKH5ejM2U76Q9NNxH2lIr8btzjhUQ1O7guPDFnsRJOSpjvaYM1Z3UL2cttItA21a5ovmnjwMcE/7wsm+VjAARVn7kf3cIlBrXfiC+clhFm1JrI++xCEdalDimI/zfHJlbkivmfyacB58XPaf48MuG38CoJ/wjT8BcEGx85fwQwwPO1Gtn7iSc1BXQ6OfodI+D25NutT61T0dIlLT4dCnJToecBiwmf/UIVh3X6jB59AzDGweoIX5iTcQfzfYsJXdij8QeVWxmfHVeBcxRK6O9IYjBHFaqtz93SdaFDzE4+vnl2IPel+zl7LRJVFkTrbf79ZoCXVe/I36zD82Gj6X1dOpk3ZSX0T/hvfZOkxkTbqQ58Z+EGxFutmi21h3UCOsuJ7nmD0QMEu6nfuROwRzWuaO580gTWhG9ZX/t0d4ElYE+7bw13YZbF65mPXfYQl+QuKH8NFtDmhRq5XWv1l5byparpSywjgeZhiimOHEYR5oRuiX4I06CHxOv/LTpEANCX4M+t605DcXOEK0gOTRNwlsTa3U7M4sVWBb1fjQuSs9VSJsupP+nz0WNmK5j+XeP0JpHreC/dohB2h20v6UzMUpB3wSuZ6/xjATMU+gg/PDYgFwFLmU7JUsExE7xLuk69UmWGZetY33mCEQfwGvkOTNLAc0Wr2d9sozeBRww4vK+MM0HjZYuoC2lgIEZAGyj/HbOxAtVb3V4MMWZxgy5Kae7N8mHjBQtNj3kS8JdE2liqacCRBhVA=="
};
