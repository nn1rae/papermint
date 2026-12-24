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
      "defaultPinReaction": "I have nothing to add to that. I prefer to say so.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-08",
          "doc-20",
          "d22-p03",
          "d22-p04"
        ],
        "reaction": "I wrote that. I would not add to it in harbour."
      },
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
      "defaultPinReaction": "Nothing to add. I do joints.",
      "ownWork": {
        "sourceOrPinIds": [
          "d05-p14",
          "d05-p15",
          "doc-21"
        ],
        "reaction": "I wrote that. It’s jointed. Leave it."
      },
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
      "defaultPinReaction": "I’ve got nothing for that one. Was I meant to?",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-23"
        ],
        "reaction": "That’s mine. I did the headings and everything. That’s all there is."
      },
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
      "ownWork": {
        "sourceOrPinIds": [
          "doc-25"
        ],
        "reaction": "That is my plan. I have no further figures for it today."
      },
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
      "ownWork": {
        "sourceOrPinIds": [
          "d22-p01",
          "d22-p02",
          "d22-p05",
          "d22-p06",
          "d22-p09",
          "d22-p10",
          "d22-p11",
          "d22-p12"
        ],
        "reaction": "I wrote that, and I have nothing to add to it."
      },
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
      "ownWork": {
        "sourceOrPinIds": [
          "d05-p06",
          "d05-p07",
          "d05-p08",
          "d05-p09"
        ],
        "reaction": "I wrote that. It cost me a stamp, and I’ll not say it again for nothing."
      },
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
      "defaultPinReaction": "Sorry, no, I’ve nothing to add on that one. I could find out more? It might not be this week.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "doc-19"
        ],
        "reaction": "Oh, that’s mine. Sorry. I’ve nothing to add. Is it all right?"
      },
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
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G63sBeVC6lb/eNxh2SbPB684jBj5duY/s2SRYWnHe/vf+inFKJHeimvOabFN8U66J48wpEHdI/sW3wTZ3Gj3nhZjv6zxQLBK836iAc0AjQLyF59gqFW9QrLTuznV/ET6pmprwzBsSYx3oo7TSYVEyHZvOqtsiBHhMu4H/hlJiA21O+di613tBLhD01PDPIgRvUqOK8tEMEH1wtJOStl50YVpasIzb0iNdKGOL3a7ILA9nQbyu9d8oIHEA4LSe/QdcSDcAuZH11S8GeVS9icDNKy9vWL+X+ewoB3Zz0uDS7R8XVyBUu5310zsQeV6ow7udLgtvVvbBvsA4Ens1x7LNhsIyBXAQ+tL8wT4wZEKilfbJLEokFp2uq5lgGQU14+Lm6do2HXVZoobb3HRLLnGT0dbxZU4lD/DL9tE8RQYy1IWe/sU3AG9kuorslGtOQk6xgOvPKwZsSKCa7Jpbch42o6+W59YmVmBNs5vi2C8Ech+nkO2eMR5oSLeO86VbdRMES7WGuNMmAHNbvZKzgGMNdk2nhPfcIhNtZ6ebhbxeNT4oc6uf+oxwHX1MvtHhxCAMc1Ctk/HDKBo1V6nzl/BDDA87Ubmf85AoAHdYtsznyDgTcE3y1P7TaRB0X8Tq0LMtOQ9jVrGTsNYhWHlEuM+jk2QLZU61juj7MANpOd2yzYbiMgVwCPaE99d4BXlFscHoyTcEehSqjujFMhYTc9n5pP7TJ1hlRL+R9ZgmHW1CpNOmw2gVfUGzhPDWKHNTNsWLh7vWMBc2Uq2X+d1/Ti0DupDrzDsablmOh+3PRmBSbZ+x2fHXJwRzWpuctItuBW5c69K8nHhPbEC7q/6lESosBk7r1rXCZkc9HvqSoZhsES8e4LWyligEeVmjlJenWXhqKAHgrPrTcAxrS6KU4YExCnJR6Ir8yHwLZ0e7/dOxQ0RfKQzu0v3dc1JvX6WEodU3AyJPspX+z2kTa13D4ZX3JT5bMxbmwqCPfFprHbfD8tAzEGtbnYm+k3cGdTWeocSGhnkScVyflOyQYi0zSPDSstZxWzwY75i4hm8KRmKSu6buinFVYgXm3c+UdBR0Ua2e6MM8F3tD/tO39jJzUyffi4b+gjsTdFy60vHFcVQ1D+/G6cVyVGBZqIb3yFN3UDaivp7wmCYedR+gnebQJRMhUKDCuo5mXDILqM7h9EB/AlZJvqv8kGxSe12726OZY009VquG19A+XjNu4J7E5h1nNDkZ7tr2hGVSYgjk09GNYxp+UqSf+swoAHpM+KzRhF8BSmhDtZe22zYcfBa+iqHVOhV2TazU4N0iEHEa3+fQ5HdkSyJTv9b2zT0VNkWkhKHWNQ5pULDN+ccxTDgrn+vV18UuEHtXn5S9iHoff1ikk+nPJx8kRKiO+tosV0Zkkrum+tIsMXZF8sXJmj9BOwyxz7eAFVI2SKSZ+cM0dwc52IrIoYAXAXpR/5/91yIZc0S7xvbALBFoHL2c799FMxE5oOqP7c0xHnVb8pb5kT8EdUuvjO/Nek9hBa7A6blGYhRBY7/AopAyH3wf6cOzgGMRdkiLjO2WdycrUfPP26MAIyZXF+Cd6sY8HnxZopjjz2NFJHagm7TAPQJwUPrxmqZSF0oqDOzEoYdxUl9asJ/ygSsOY1z+h+HTPgYiTt720LstLRN2GL+Z4tpyCGNFv8H11yNCe1+5iLzMNgp1dt31ltbPKUw6T/qLvcE3A2NPpKj7hHhKd1q5mfvDKx8BacDy9vnULFUiA/LTsMg/H0VFst28+WoXJBjxmaWWeDpROYfRx+uSbVA6ErbCrZshXDIDgsqgzSYEYV2nlPbTWX1SbeaDkOfWPBcwTLed5ZE4CWBL5oDnyjxNfUemlf+kQDAWVk/7jvfcMVw/U7aSsdgpAGsGrIf82ykFKVKjjJPzWH5pKk+qnbLUPwcyXrmDrNUpGiZFpJ/n3nJLaA6htIC/QhYJfmu80KySNhxsU6Oa6MQoXHJNrIfi0mRFOhiasYC+KgMfcRrorbLWYkA7QfzWo+JqQG1GpIH9xzQWczndss2G6D4WbFu4kb/ZNhlmX+GV98NiDndTuI7slSQVBHPH/+X+mysMMl+j0bDFC10uRaSd9MstGFpMrpv01jNgFnKNxr7szXgCc1+vnv2WPAlgUqqU58x+G2NZ6Zbj2Fp2XHerpJ6i3iAZfR+3mfXZbARvW+jC3NYxBG4JtIzpoVZiBARZs43t3jJQfla81uTcYRVwBvrcsIRtF2QVo5SS80R/YXMbo5z2liUPMky50bSUb0koAoaRtM8uDHRJ+vWSvhcJC3BH+JO20z4QdFPxgO7POANwBv6g5dlpAWNY2vbQvjdqFW1M8pn8235YdFSvgPTMI0JhSvSa/dp1D383wOWFwc57A39Tv56/0z4CdF7hlffDYhp7RKyV+5UtHFZhgKW1pJsRFzJCuJqyyiMdaVPhlvWCPwx7Q7vFtcM0clMy2JCCu9I9HWZcutLtxTQIIVW3g6LbPxloHKab55QWRxgy5L6e8cw3BGMfupnykTgJZB+ujf3NMU16QLKX6LMTdhhWCq+K/ZIxHH5Bq9qxnW9VKxbyxL7VIxgpQaqf1r5RfGF42UJh4ZY2FnVNpJSsyDJfNwz8yKOacklYV7bimqBbHUouEPbEttImUikY5dixkX8HbEz+kOTKIBFnGtTq0OZqfk01D/KX/ttyAXlE7Ibky2ZXORDiw7ztOkJuPtawhMXHPkJsXfbDrJxoVnBCpcHmyTdIeVG53LqHbE5Yc+T44+/PKh1gFqSX98F2HG1KpN++lmZOOg2IgfCCOGQWMdzEg+iCOVJ9WbOd9dMlHmQBsYPj2jsGLUihkKLXV3oeO6Wkn6yYBh5xS/KV+ccpEiFWssLn2DJNaEGwwum3XXRXRUS/wvfcdgRwEqye9IwNBHtBp8S+3SMPYFGn2rW8R3skWVS3lvaacB58XPaf6cAzE38CrYjx3yUdfUu08dO1WxcPO0u20uLYNgE4VbCf5IE5CW5EsYP+nC8HbVeW+oT5ZjdXeRq7krKFcD4kE+DD9dYyDm0c7s/SwDsHbi+e5J/Wzz5Ce1e4hPbfPQJjSbLDs4QsAW1A/M+7gwMIEzKSrabs1DcWdleklv3WNx0uDeOc6sMhE0RMrp3cxngsUTOa1du5jnoTdVO6guzXMwBkYLOSwcQ/HWBsqIf281JgUm2fl9eg3SQfdFq8m/PhLRN1dqLAspwxQC8R9864t1BzElReuoD01xcca3eun/XJLwJ6dqOa6v0pDysPmafa8Vl6dGtYtqjzxCQ2dhrs0+GMcEokDuqf9845GWFDuPqWkVsQI3ZSuZHi4D4AbH+1n6ObBDsuCrKd5tklHGpV2ffS7WYiEmVQ8Nqy1j8Id1K4w7udLgtvVvbBvsomBFwj3fODzcU1QCIQhqK9nnoVYkqSlP3FIxx7U6KO8PwmWExx4MWq2uhvSCEU/N3xyzAieUOinvLHLxFmVIiM7dZ4LFEY1paO7MMqFzZZrNL11zgCdUC2iOfMclR/WbmZ49lTd1x3paSfoso3G39Jt5y20iMMbFqokf3MNRl5CaKL7r4TYh5XQfnOut4/G3pesZ7+wyUzekexh/CWd15BXKWSzPNEf2EqTK2K/JYnF3ddutHvzjQRclHoivvCfARgQbK2nL4XARx+UKHS+9UrAH0Y88CjyDIWY0uqpujdOhpsGIyxuL4jIkEiTLqTsMw6EWYRu4700yJCe1+9gbyYZFI6O9bkhcHZexFwXaSEv90+VmVEpMH8xyAEexS5lOjBYhMCc97y4e7IbFo+FLWJ+9wzH29Eho3p1zgNNheHkrfRNWMBM9KtjrmYehZ5U/LDrJR9TnFIsa/m23xOVh6txLaXRiNEdejon7OMfwYgCvDUtNV9VSxP9tuqknYJLR34kqvmEU1bBk+jkvTTOBFrW7eYs5ZjNXdD4orx2yZcelS7idbgHCc0OhuvnebENQw8GJmf6YEnCmpO6JL11DkbNUuptsXpAEpfNQCl3u2SLB1tRLKJyMV9XCBMsZegjXtXLhjG+p6eIDlZOGPwkqGNfwgnAe7No9t3UCVO5dy+9HlAfy7D/JbKyy8Ld1z0yr3mMBMxTbGR7cMsHHdXqNzq2jcUAjbUt+LlzjBYdEO8k7LUNwhpU7LRpN9kBTZes5znwT9fF3KNxo70wXVDIxLz0OjfPyVlUv3c2Yo6RTgRucWxmGs/UjK8upfj1jMCeVC82qyTGAlkH6CD68o7H2UJuIf7pUZiEkAK7s6ogmZQcleshPTfYQ55BraA+5QuHWtZp9qCu1FjJH5Tp9jw2T8UMlC3gqzANV8zDvvJooN+FDlZ+OWcpUUHD1JG+si02TEGfUSnheTWZRZnWq2b45F5RiAWlOOZuQ0uCCACidT5j2FVZgH9w62dL1I7E6TdqIsITjgzy+CbxcQ6FnFduNKlkAwXf1+4wfzJNwZqUanc4NtiGR4y3PyoqtosHDJGpYuy2XYCeFOokeGCOhFhQ7jJ4co/NgcpxYHEud90CTRDsIfq1TQlZQPlxObHPVk8BevZoMpffTkzt+jB2Zo2RykSosihkxFNI1q+kuTfOgxoQLqMuOwRRB9BCriN7dwiFW0SuZL132EAP0unnOzRbR0pQbeImP8QYGxrT6eO98RwC3pd9oX10yRfbkO73uPCLgc1VrW40a0bH0hoTa2A9dUWFjoM84Xv1ToUdEG7g7fMLAdxVdi+wOJmZllyUby/9MxwQk0TpdG0kjZSPhyJwb7MLRJ2N93xg83FNUAiEJ+b+tw2FzFEoIW/yC0cPlCikuyVNhITc8Pi6aSZPyU+FLSa8Mo/FGpvoI30wzwXYkj+07fkNWMBcNuFk/7QK1J5Vv/EoYF/WSFMupLwzS1UbE6s1bCWASpAd6mvj/DdIVgwa7qdttMjDmoftYPxzXReMBnl0rT2emRXU0WujvySNBU/V7mF6Iw1Dj9Ep4T30TsZKUGqn9awVWVwY12rm/PCNV9zVrLR7s0gEmMCvJbxjTsAZ0764ZqkX0Qec0f4kf7RMxk0FrOZ9YErDmdau9Tkz2kUIknT8J+5IGoXZ1a1gvifJhc2Rb6Yr58SCm0esoz/3ToQY3be9ZbX3ykHfBKimPqSNhNmDKKA/conSH9A7cmlhXJKVj7V4/bvyGIZfFLwi/rddgZkRKSTps8pGnENtZ21l3YlRGaZxKj01jBSd0K60uzZPkxtTrGBosonVHlUrNXx21t2UCShvJ7smDMYdB+z2P7QIAchT6OQqN0xA2gH9bbysxNzElZesoTx0TcEehKxhbHYMxR6Bq2OvtVtEmxC4o6PoVU7JGVVp9j/0yQNdxiknvnPJVEmdqCbtNklG3ACs+XTvlgTSiIR+JHz3isbdVOlnuTSfxRtXbCQoZw6GiJTwrOEojYkCCJVvYT1nz0eYlSiweDRIkJrUaGD6Np1AXs03/XX0MI6FjhbpdDx3SxWZUSkk/qIYjx2Ue2w7NElH1Y91fLg+ZtwVCsG4N//3SIDaVLhkOCCLBFhT7CMtcMoexwlxcrKz8o9UmVYtoK43jAfIRPz0buYclRsUq3V45pSYQU65KWdooFiRjBWodjlxS0PZVaohajROk1oQbDC66NSaVdGT7iD7cEzUGtavdbzwy4KP1WjgfqUORRoQeKTgvNHdncqVa2MssExEWZdst+u3G0EJEus3K6PGlo3DvjimqRbAUghAI+a/9M3Um9XqMz1yTpGdUGska3fJRxvWMWx3PUqIwh2CeHEpv4gHXcT9sPn0DMMbF+ghPPHNA44epHzm8XDNjJ5QKK5+5BiVHIB8NG9imAJfVeojP3UIBYTEtzjx+baKxVCV6KL29wlUzZ645yrknlcSQH+jOPLPnMdM9K0i+nWERY0Cv2XtYRlTi0DvoXhzS4AbF6lkMPWQlYGPqCvleHdAhdiS5uc5ZN2OlwT5IvlzjUOaHm0kO6fVzJNBkf206iQelJ+UbuT4dggA3NDg4Tq/SAMaFa2qpehRF5geRn4o7DbfU4kGovdrs0oFGNOoZb7wjhLLwCy/5S4FUhIck+ok/XEfUg6W7SI6NQyRC4KvYfr+jwbYU7f/J71fmgrUBr+1PPMNCtjU6+A9dohDXpHnYm+k3cySHjy0dqUmHlOOlGllszHOhVwWKSG8NQ7PHtMud6zlwseEz3E/vDj3jFYc0S13+LKOR5qRKXf58wsXnZCqYfxgi55UzPFgY7+zCwbd1ys0vrXIgllAbCIotw2ES1fppv2305nUDii6pLszDcEcVymkfnfP0MtHaqL49s4BHRGuobIs1JjGEoI4cDQ2zEYJRK9n/bENUF1SauG6sdtFWcVo9qEvEc3Z2tJsIGywjgaMk+knuLGYRFnT63QtoF+AHhSu/WHglIFGXRM+si0/ToWcUO81qHVNwMiQrGd48g6VWNI07OXuCsuVyJap4KwyzodNkOpgu7NIkJhTfSL/cUmBzo33fTX0MI+Qndcuom/3jEVdEKyhPuGKAd3WrmZ+5UrCVY/1fby49UlVjAa8prk0TIUYkKkuPTNPQ5nD+ay7oApeQYi1IGj/4BiUHJfvN+ogXNAI1G2iMvMLVY3Z+uRso0bY0Bu5ubZ5ohlW2AO4dq6kyhRNhK207+ceE94GeLP6uQCMlsGTuvVtcJkRT0e+pKhm2wRLR/gxLzQfUskRfHJ1P8SczQ9FrLLpZR8XXYI4dz8kXBdKgCszqOALFkgAIe60bVPFAZ6TLmG/98xUCIUl57uzH8MbUGwgK2LaQFqX5bkmaUhahhuUb+U458mFzZFpISh0yMEfBL0jPLNdRZyM5PzltbOewtrEqWE9t40VkYC4aL+0jYNbFmij/qbYAdaKJLk6//JIR1bUvLFsNw5EiET8N2qgDgXemS4mreYATQXYobJmquUel40VO3DtcZgXiMN/YKwmXMEPAzrqK6YU2sAO6WkmvbRPRgyBfCv/90qg4GmtcLnyTpNfkC7hvO4VDAUSEO2gOuSIh8/RrCTsd4oBndS7sj/2ilcaBWolZ+9RHJ2KkytivnFcAh7TL7R5MgyX2FNp5q0xT0HcQz63pbwXwUZO0y3hrbYPhY4Qr7M9cQzCiJAu4atyD4cYV+W4Jm5Jy9bdlC31vbWIAtiEbuE5NRmDW4ekIj/zDgAfySdsoqI0XkRd0ekk/r7PFQrDqiP68MwHndRusb50DAJGT2dp7Col2AIe1iZm+GabCouSPHLq9J4TzYB/oCllndmQ2OVyMjykmxfZgDo0MWacwl5UbOH7MkqHWJS68+g7ld9Ay7ko4ii1DcQZBK6mfjVKQUtH6eM7J4DBHBP9Zb7vVZjV0xDqMLs1zdQdlz4nvDAJ0F8U7KbsJYwUHIXsZWDoVNyTW4Z+Nr22TNSIwD03a7RKBFPRrvcrvZ+DSQa9+bB6RU5RjlHoIL60TETbF++gqObfTJqTf6X4tMiVWpbxbOfpSAvCWdc8pew0zceYhykgO/bIwYoTrGI8MwnQnw5wbCjiuV1QGUerdLs3S0EckmIhb2cYAFwQKiO/9wnDUwj1eX35dVvSCAU/N3i0Tg4aFLjxd2AIU4mAKzZoYB2NBpghcmaq5F6LzoSuoro2jACYFW2ieyKZFZaVaWTotlaegAk5KOVotA7BTBcs4rykS0PZR+ujeTaJ01oQbDC9rdeYFkGV/eZusE5BW1Rvb/1jntDdki2jezCJBl+D7KfhKBfeSk6CODUsMY5EVtcpdO2+mMWNhHljqSYfjQ5AL/ug7xWCgtvS7ectIp9JnlYopWh0j4fcQiqnOzIaRRuVpb2mbAsPltjSrfW+NogCzgTsbytnSIHaky9iPrnNBBoN8f5gcGIYUBZEryf9twsE2MMo4jxwjFIaV25lKndKwlWNN/44KrTIxZ2GvCe/Nx2JmVNpx0GOztedkKzgrXRO28AcMOMi++CMBtlELCF9pYzBW9FtojliD0YZFGrhqLOWTMEP6HqievfOgI+H5iX/984QTcfoo3tzXhNfUexwu6+VjAZQVKvwv3bMRhrErua+MEjQWtJ4pz20W0QbFO21NaHWHIkelKhjOfENQwyWaSUrM8uCyZAqZ3/jSgGNUSo+Z2kG0QIfkG5h+XVfxduU6OVoc06B2YIsIHg3iwHIkjT8pSkZDoJbUi3hPzGfFhZX6nB8do0EWdQ9ITyiSEKf3bZ/57K3jIMfxKkn/DfeB9iDK2E+dJvAH9aqZntmWIbGDeQ4+zvmyEXfV3wl/PLdh5+RaSN48ZoFnFf/Ii10j9zHzXFysrMyzQU9LBGgbjeMAJlUv+O4947VH5UqJ7n1BZgGTmnr9v20DdWdlagi+KROwRkVOaN7p4QCH9MuID/pB0wP0EKuI7xwiVQdlz4nvjfYQJ+VKbEvtYoH2hAsZ/Wp1hyJH9Vq4yy3jEMMlazh+nTYR1jR6be58goSWBS+uKc8FgUD3UCvp3kkDcXakX9zODPO0Z2QLuardQsVWpV2veD9zAiHiJUs5vgkXIsflTsi+7WKBZ7HrWf+YkyDXUynbCjzM97EH1RuYL7kjcQMVupjr/LIwx7FLmU7NhiEwVzxfnw+M4nVDJXvpuyyzlRZVLhi+7HaBJ9Q7nJ4co7YlMj1p2Zu9EwFzZYvoG42zAIZAGxiezNcFReVKzV7N9TdxUz5K+S5dAmVnZQoNj+1D5BdValie3KdAxyTfWR8rMTeBZXCr6a+dEiHGYSvZ/2xDVPP2msyNjGJBhoTOKbgvNeeGtkG7aQ95Y/EX5B9p3lwiQRdUes3v7CNQdhR6i2lL9SF0p6UbCd5NVxUGUaqs7oxX1cIG7q1qGePRx2VtOxyvUQIh4iWrOa/J87FjZFpIShyykAaV23grzdPAw4epH+ntfealEqBJeC+tN6TDNYqITt1WBEPFehneDYEhsEJ/nzprCZIVUiD/LTsNk1EmlRtZ7kzi0/eFmfhfTLN0YSIsOtjuiAYilLHP2X7t81CW9Curbj2io9aR7z1+eXBydSe+armOHdIgJxXb6d1904JHdWoofm3TE9fVuhq/6lESoseQb5i/XCNxNrYrmE5eUlQyUEr8WuhW9QK1ShmZOjRHZmZl6DlOb/PQ9zW6Kh7dM1NmJR6sTP8HBLeUux85+5XwsFfwDi0PvVOxttW/PAo8gyFmNLqta3niEcZVKUv9K0Nyw9d1axgvnQPFosE4u3o5NkAXtYh5j+yjQWfzHc4o7tznlYOnWA3szxdUYmDu3D/NUkO2tWrp390CUVBCrk8vz+mXhaRl613+DRJRp/AbGQ9ccsXnZU/Ii10S9mAzzegZi3giwac1mt0ujEPgh0QquVoskwEC1PrIf001V2A3vkq5XmmD0CeFqg2OLZJRNlH7aD+so9CG8JtJD/9kZ+E0FYqJb33TJcP0C9lf7eJQR7CuKY7N0iDmBBq4CTtxw3ZXlIp4vh0zRTMkqzgvzOLxtjRuiK+4F8CHtG+vucvl4QBWlHvNL5xjoAOEK5iaHCMBNwW7vU4tppAWpfluGVuyU+Em1WoZ75z3BUNF2liuTTLwpnUbC/+cgmDXR0ibK6wc4yF3UI9p/x3iFWe0Ooj+vVYgZ7Vb/c/d0nWho63f7wqtowHTJGsYzh3TJRbljhku/RPB9/SPDJ9Mw+Nhw+0sSF/YI2G3hV/4X5xX9OLQO2i/LJPQBfWaiG7dQUKVIfra2TuJgmHnFL8pL52CIVIVa1wuHQdBl0TPWB+7RfdVdCRanC7No/Az9AvYbwxTNNP0esjL7dOVxqWreWkvNWdm1mG62WssI4GjJLs5DuxCVRJA7qm+LEOAx7Qb/Rgb9CFBk5GIOJtMMwB2pVtKXlg2VEZke92b2La1kgSt/9ubM3aEFZGrbGp5IiSiET4MPlj3FPeA7lz7CLMVIte8Oizob3d0B9Sqac/tw5AnhDr8OlhBYAexSvneXZYhMFc8P+/u/fYhlmFuHRp5g7HCxAr5um1iAbNE+pi/fOPzYaPpeOhfLMLFInAv+T7JZhQjcBsousiiNYdh66mvfIVXY5M+bw2ebXMVsiDvDUtMElD0hbtcCy5XYJLhj4kqruEU1bBk+jkvTTOBFrW7eYs5ZjID9Et4r82ChcZlvijp62EHttZ1K21LLZPhoyVb+d4MgsGnJQrdK0xC9JdAKu/pqiU0QLaAKvm/LVfxNrFoaF7ce95ptb/pbs0CVbIEea6NKkKz8JYV2bkrKFcBF4RamT99YjFTJOsZ/vxjtPKmSRvNXUwzUrfEH0ysSQMUYjAbHRroRuSncE/9H5hXVYK3+S8vz61yMWc0K5kPyabFNbSK2ZZCLRDTRPvYX5gjNlUyTflo/+gjUbely2n/3CIwlyD/2brtN8B2JJu5bn81IxSnWtpI/nyiQfdUjoiPPDPw5vEvbaqpJ2HXVHnIbp9AlLVU0a48/ogmJSQh76k+ncLQBxR7aB8dpvRit3p46Cul52JGFVrY/hlicXd0qz0fjJJF90R6ma8d98CnRPv7aVolgJRDlfhd601DoQal+0is/ALRRjXLeC6J5zV1ZS0+GV9y05W21Wt9bk1zsWcRGlj6HaMAd6R/Sd9cohF2gzk+efy9k+QmtbrJW/2ytWekKulvGIYjx2Ue2e6NkuWh89kOPs75shF2BYtY2y0SVReEmzmuOCJRd4QbWE8NYocwBw1oqOu8o5ATZctoT90nEFbwG+xvbHPBVuX6bV9tNYMwM+qqmeoolrTikR8qz+1GwSaVqjlqjWNR48QKHC+6ITfxlBCrqM/JI3UHdTtJC/jBUJegavif3cJBJsFa6fl6FecmAqUraLssIiHnZd9p7igSYedQK4l+TIL0U1VbLzgbUXEAJ6Vvib5ZArGn0Wo4XmyStGY0atg+jOZ1VLXJbnmLJkKBpuVPKf458gHXddoJihyzELa1v0jO+JNwt9epPkn8HEexF3Er+Dv9cuE2NVtYn2yCVIe1i+mancLFoCO9W39OPYNg1gU/7f19ExGXgBrpmm1iAbNEO1h/CCMHkaPsOXyvrQPVJlRLae9JY4AnJIu4Oi3DYRLVCgmOvOFmQYMqrqgu3NchJ/SrCU85E4CWRS6MLC0T0DaAnk0LqxXHUEBEypjfWSZl4pEqyZsZ1vUz9Lr8j/2ilcel2tj5q3EH9lfF7imvfTPl9xTaLR49Q1USZrvN78wjANZgKu+ZS1QwwPaQKsmvOQKwV3Fr2J78YrDnEIsZKt2CYAYFbTs5GlKSUOcBimnvHLchlkVOyN+NYoBShXus3owTBCdzfa/tfQyzUJOFS5gr/GMB9iDLOE78crGjAUmZTsxydaHyCQ4+3n3mIMfRa9nvnddhh4AaCY58smXnZIuobnx3pQATnThZO1gCVebRK2lrqMcyo0A/PE9sEqGGge89fE1UNhUCO2q5jpy3IXflvyjP7DKQQhUaeP7c12QT5HvJHu5wAiQWVYvoO6iHQWcFGx1L2OIg1+T6+4/8Y5NW0X+NiV/gElJiYZo5vx0yALc1q6lM3NNTxqQ6GTxMwuHVxGqbTJixUHRyoR+t6003JDLBSMwKPEKQ9mTbCX6OwoB3Zz0rHK9SFnSTIa/tTx3DEdZkWtg+3aBw58e6KE+Mw7AX8G0uKD7c4oQCJpi9y92zUGcE+1sf7UNiF6Fvfe5JhyT1R/kvbn6d4yDHNUvJrT1CI4YVGgnPLyKQxgZLiat5gBS19y242B/s4xGnlfu9CilDkFZkn9yqDBMwRsX73XuJheehc/5ubZ4cs0MGVRsYz/3iJDOx2Cp6qSdg5vT4aX+LVSZBJDRamb0dZ0Sj12ndjS4WxRLQTuyv3HKy98V6GbgrZXeHZzb6eA5pRqXUZQs9H8yTgMb0GpkrTIMh98ULX4nrVZEEpyUfif+d42BndEtIih1TBGZEGwkK3MJgFnVML6kbsoM1tjXKST4sw3WHNHqY/1zGROKlK9hvnFPAp1OdfCksXZNAw6CPS49tUwTDFYqYS/9zcBe0DtsODGNloeOtTy96rPKh0yRbiW4pg3H2gBpJPj1C0QNEK6yeHKPzYcJ9mBmHkiwQE2UrCT7MVxDW1N/5LqzX4AZFGs26CWFHodJ6Wpj9DdMwV/UfDCtPklBmkF5pbg23QKaUinhrq1Un4ZS177lfnAOFB+ULeD5Yw1CXoGr4ftwG0QYF6nlo/zU3ZxeV7u2PPYNF9zVvaY4s8uHGNMvN733zkeNVW75dOxVAcfaEe83LScfRduX7WJ78I6IXBHq4T+nnMueRjF/IWlJy8yZhro1PTQMVUnA+7No88vDEFap8+m8ncGK2Se4MeSiHdAfAPk3e+Cb1Q9DqXQrYsyWCYW4d7thHBXBmOEtdmmmScAYlqxkfPMPx5iA/vd0sotXmdFtZm1xih3FDfSgMr90DcfNkSonbjVMA5tRKzG7c44VHlUrNXh1l91Fnewpdvk1ycEMF68nLbQbAlgU6DOqNwxGWtMsIy65gAqRBwKuoz8kmZEJQDu2rHNLwU/RLCH69MlCClAstqFvF1ycGJSrJ+y1DwecVP2nuKBNRdjAqmQ98UzGzsAp7qI8kQLH2lBvbvykmVQfFmywbGUfUogWLeaxNg6VzhhlPfA4mk6SzUaj9qy2ioIelCigPXWKQwqBPa59Mx1B2I12/GZw897AXRdtZu/wSwZYVykhb/HNkguAPfNu5tgB1ookuTr/8khHVtS8sWw3DkSIRDw3aqAOBd6ZLiat5gBNBdhhsmaqpB6LzoSuoro2jACYFW2ieyKZFZZVKzV089fdgR3iKOI9pg8F31aodji2SlBTVCohajuNRl1TLuB//ZSfhMEXrOHuN0hHnpAOnYI32EEc0O0jfCUOhN7XqCVl6dDOSZ3F7na4dklDXFdn5Wum2MWaFatjOLEOR4vUr/kgL9ZSVoqAPTQ5tkxO3xF89bagzZWMwWuxLyeZVdrCoe+gOd9aFcgUeLHvc9jSDQd7oixjmsSOAj2sLCLMBpqOtL+ltDDNAw6CPSk99d4FXBctYD2yGIAf0ftiOHQYg4fPtXkpOvVJlh6V6Pf9tc4FCxVqZqm0T0cYF+9iuHLNXhdcsrIkbnRNwdkU7q7/JRrTmhPq4Pw3jcRega5kPDJWX1dZ/Po16DIOxhZW6HarOpuCDEI65K4iXYwMAuwmuq6Un4WUEO0jLqIdD9sXrnW4dk1Ej9Sqo2+wDoTKUGrl5OgEGNrbV62kPfEfl1vFK3T/840DWVHgZq2l34Ae1a/5IW5UhNQa0eqgfneckIgFP3O8cgxL2Zb/M7WniBFOhfGo8X1GWZZZ0CimvHRMwx/XqLDu50EB3xKvYP9iTYDdHbA9ZKE3jMHOFS5he3GMFZlXqCC9IhgFUMY75js1zATEzX+9vb42jYRZFPyxbDsPhQsQq2Q5cloEXoNqIHwgj9uEDjWio3+gi8Telz/gezZIRxkRf+H9ohuQDcN+9ui7l52UBGlo4mi+TwYdUvykPfVbANkWqjC/NcxCTxcpcL7ohNYFlda+4T3wHYDekS9mOXJJA8/S6uG68AoDyUVtZOCuxB2JG5Ju9j80yRRMmy+lKzpIAljULuK5swyDTVVteSYslgFHjtKuZa23jAGOFu+muTFfxVrRr2RrcghECJb0OeVpSolFGwYsJP20CAdOBGDj+SfMAd7TbGBvN40ETo5xfWFhN4zBzhRt5Lz13ZWUFjh0ayccVA+QKWZqfktFBFz4Pbw494sG3cWspr12ThReE7hm/TDL158SK7J9Mw5fhwil42Eu+E3BXoQjJ3t2DVCIXK3g6LbKhV/SKyRos5BfFA0paiX58tyGH9NppC23ipBdVejwuvSPQt6BfWR8rMTYwNLWquH/JI3BD9Ut4PjjCAPewajyPbVIRolFaOUkvNEf2EqT6eU98Y4EHxd9pLtwy0aJk6hm+eNPR01RLXjgf4XMAJ+Arqe99M0UmtCpIrngTAIIly2ka3dJxZqVcSzh7Y3ag9jSqCT9J8rGWRf4MH21y8BYB69nrzePQNudsf4koTHOgl9QPaA6sYrVn5C4ZX3w2IHa0C+le3QYhUQc8T/4arYIxp+U/7fxtAzUW9AsYvnyyZeZFioyfTONjYcNpeNnrvLNlJiWLrS9Nk2QiFpusb2xzEfLV+mmOTVRGdQMballqKNYFgmE/KP/tgvCSFIp5Go0SQIcgmig+6zQTxXRUS/wvDXdgd+QfiX994gCHsGrY6+1W0XYFmtl5OnQnIqKm+qnbLRJR5gXPaZ7cVhDGNHpt7x2zkbbFay/523FwUEfwK7nePcO1JrV6jM784rDmtGudqt7yodZ17D/5X3dmoTY0vyl7DuJxFzReyt6MwyQn9XoIW83T0HOiXb+YdGKsIROFy3nfqSNxgxRbXNv8csDD5ApZmp2yMXEyCQ+OKq3i4dZFO+3/DXNwV/AbWX59ZoHHFBs4fygi55UyTfgcro1ygCelm6gHo2yB8hTqiI59pwVExS6ZTh2UNgESOtpZWizzMFMEu6nfiRPwRvS+aN/cp0DHtIvIzpohNkH0EKtYf5wDMDaxK6mfDYYRV3R7bI6dU+XGVQpI7Y8U07fyhSptqolBZJMBT0heXVLRokGOq9/MI/BnlDrvPTvFgDSDcAtpvlxG5BKgCQnuTAfVwgTrGB49goAWtV2PKc9WhoGG5Zu5vA3iAMX1Xu26Pca1MwHPjP/co2B2oi0vKbwes3Fltet5ny4jkEZWWlkr2cGTUyFqiK4NEnFBU24Pb2/vImWigUtdKggXRdLkCinOPSPB92Qbmo+dYfYBo00oqJ/vI5AGJ5u4G6jAoxLQO2i/LJPQBdXbuBy94UKVI66frPoJRwF3Nct4ji0C4NZH6qlsHTJAx/XYWD6KJ6dAQGEIDA9Z9nSD1v9NT9xSoEc0+qh/HQb0YrXaudnvEcNW1nS6Ob5pRqXXpRsZmujWMcdUSOi/rOKAB6TPis0ZdhRkY5QauUxcU9EXlCtIvu0yYvZgrk1srqZzpBF4ag0vtmKQhka6eU894mHXFevpjV2j4WKgT2ofnONA42dsH1kNHGOhZ3QK/cv9M2EjFPro/r1CMLakGskKnHJwsDOsLy6e/VNgsyRLWY88oyGGJG4Zz/wC0MZ0i/nOfLLm9TsjdwyvLMOx5jVLac/5YhHmhXvoX7iD8aaRyqnPTTWjMcPqavifbRNwUwULCU/9YtFWhQqJGoXNT5PEinh7qjXXQSVlmvjffWdhFxVvib8MIgBnpC4MS82CQXbFmrkpm8VEVha0itlrCMcjd7X77LrMAvBiZRrZDgyDIKcAKt/4e4FxACfgKvneTUf5CYqr2D5kPf+yJHrpHjz2kcdhSUv9K+KToaYUyAk/HMPRY0C+6p6NguWChOpoTqyCEHOiLS/JyEyzkNbUb2kb/fORjzrFiSv84nCXJApdz+0CwOVifft+zjyGIdf0a8kOvdJFFtT6Xf68MxXndCr521yjN7Uzjel8rszSoZOBLz0O3dFghxU/3coOksAGRfpZDxmgM7QX7sq9KumGtWcVG22KeCbk0jWrCL7Ns6Dnlup43vpkAyTX9R+ZH3xyQTenu81KuOJQ58C/PfvJhvDGBbi56F8QpMJm4K9dXihmZdPhqywLuMMU8xAOTc8JxrRGUS7rTf8lNVXTZS6Mu07XNQfU6hgODPPhJrR7DWt54dHWca2/aDpGQ/FWtM8p7xzHIWc0epk6HdIwdmHrud+ccwBjo0yrCe0Nl7AG1Gop/xnHg5fwzw1r/gJwpsQayO8JUrDlYgxPb9799iF2JTvt/01yRRPRXhku/MPQpxXvyI+8Z6YQE/w4HK+oI7AHNH/57x2DRCI1zznaDbMQF/X6y85pgMMRQ4p+fKupp+VGBWvLHywm5bWh2i07CTJFwuC/nA/ucLPQcVGvnOutZnSDJC6cWzgGMFLh7vmK2Gb1ArUfPC26MDJyYmGabJqpsgTCEai92uxDkPakOmn+DEMwc3GPjUmqJDDA56W/iR9947Hn1F8Z7kwDwOZ0z+gOXZaRlrScKzlqUrJ1t2ULfW/dohCzoRrY/lnzIKbR63gvPCdQZzMpP+mNCKNBB8V6TQ69o9Gz8OvM3khDEHa0aumcDRYEBUOt7j4fjNKx1lDKCa4Ms5HyER9d2qgDgXemS4mreYATQaYIPJmquQel40We/GtcZhWCN888Tn0C4YbFKogevVWDFKdZCinqLbPRl7H7mW+cY/QXZXp5aoyTUePFq0i/72R3gWUAq1i//aIlw/U7aSsdgpAGsGrIf82ykFKUGtj5W7VXMkflOn2PDZKFEwRfqKrtIuCnRBrbfwj2ZLcU25u8HiFUhIa0u2u/LDfUhDFLXes4wvVjAK8tbpjntYcgqAsa37Zi8DclSzmPHLOxd4E/bDw8ZmFmBb9IP50SFCdznB/p7KzXsWcFf2n/nUMRV0DKqP+tFiCXxbuIipwSofVj7F8Kqoxm4DMEW/iuDbMzhoA/vd4s0rUyUU/sW30jN4OjTExtDAgDxDLx2vw6qUfU5lEObL8pltVlAQ65D6ylpyHjawo5TsmmhUUR+nlv/FbA5xWqiRqMk8CHIJvJa6vlZxBVcKOWIE3jkX/bJF2LPRbRo9Va2d7NcoNW0X+NifvURydnxSp4+oxjUNYVe43LyXY1MkUqGQ3ckvSy95+P/D5hoUWikA9ND/gGlfaAblztyNfQN6WLKV4909HG1UlKnSmys4FWMYtJnl0TZYeV+pwe3WKAcoUbrN9MwnQmk1wfWSyoZ7FXFGvtDx3XgYcEGkz73bbhM8R6KJ+9YnMxJxirXt5M8nCmRftYioyDMDf06v0raaalI2XbWH3MYpNEkLlY3ao48oQiASgt660ykcbUCxh/bBMRovBuu3585Ceh425Lme9pgmHnUfv53lwmwUcR+qi+PbdAxyCbCM/b9ddVdWRbSPtpArLTMQvJPz3igEeWijmuzVORV/UODA1J1fdWtuQuKX4NI1DXdc9pLtzyUTY1Hm3sDFOUl2TbX906RYCA47Vq+dttYtG31YtZ+tgSgPdkD+gOXZaRFtVcSzg78xPlciTLqX5J8FEXpX7JLp0DMObB68jOrMdQM6Ndv/lMvGOhZ9Erqf+JI+GWMMqYjshiABbEClmOjMbFo3c8X57f6bLQh3WKPf5dAzHyxItYymwD0KYEKyyfzRemYBNcSXj/+CNwA2R7eX9pY4GCFJuofw236WjaClmuVYto5cd6Wkn6LMOh9jH72W85E/FWBGo4ao0SQIcgmzjej2VX8CVl6+h/aSOxlxR6yT4oJhKGsGtZrxwChcbVq1lNagWW9wb16s2PHXPht+XaXR6s4zX3JKrd7n2TMbcFH0tqe4UgpKclb4heTfKxc4Ur6b74ErDmNc/qPk0C9VYVvY/Z+jZCIUblzyl7DZJxR6EaGU5pNmA2Za9J75xyFCbj7S5NfQxXsWcFf2n/nUMRV0AuGj5oY2H3tauYWpwS1aGDre8qT+0ydYfFOoi7LVOQNiSK+YpsotXnxMuMn3xz94UzLYi4H+xngGeRCsl/2WMExlTryS7dpwVEVZ6YHq01h4A3ewopr2mAYXfkyr2OLeIAUhUKjC4Nc5QTxIu4a6vlYwH0VZ+4r5wDIcZhKrhv7HJA8/Uq3I9tE/XHpcrJmT/RBfYWtXtpCy3yNfYUizkuXALV9lQ7yb88IuEDVGu+KS8EIKDn5Q+LPkxDYRdFPx1aHOOUZ2QLvU2PdpMkZq5L/QtiouW2tM8oHxzHIMd1qpj6HZNA1lHqSI89k5Bzoh2//XzMs/QnpXs56/xjcadQy1if7SYgZxVqKY8JU1GwVz3P73/t4sEXxR/t/G0DNReU+oi6bRIBFhQbjJ9s03c1M/0YLK78o9UmFRs564wj4IYFj/h+zMfgBlWemW8N9BMwA2o6/b8dA9A3xb8przkS8NZF60h+yQdhAwUveL/vQJMjETCPfA7NsiHHoQ4tTGxCQTega2gPuUPglnFaaVk6AQeWt+G7Cd89U4XT4auJj/1XBMNBSJjPHMflM3UL/lmrxeAQR4R/retNMzE3FbgY3z1RYCIBL8l6CMcVcuGNfwk7I0PhpgVLe3/MsRFHdYobHgzTIrbE3218f0eUB/INr0ksrJPjJ5QKK5+5BiVHQB89e9imAJfVeojP3UIBYTEtzjwfzSJh18VbWv88oiOGhS48Xd/2RcfUCsiPbWCncBJP6AyKGANV8mAv3eutcyD2RRq4fgxDs1YUiAmPLbVWcgNra+subLcExLYv7a+tgnBG1Wro3n2nZXPkG8hfL0HzIeSVq6geyQbFJyV7yf5MFjTT1FsY7YwSMffVytlNTpEkdWKBfgm+HQAwpwW7eF6cYuDX9rrNyujww7O2uIu8PjFUhIeFG+oePSPBNsU7aD89gLA3pc/M6v8SwWalvY+oO6N2oacF3yn/3PPh17VKKV5NtmFmcetY70wDAUf3bB9YTNxjIHdlGz0O3XKQN4XqSM+sg2Gz5do9zn2jAXFz+Q9urumyMcZFOijPeYJRh4VKCL780mDTYB/oX8yT96GjjYi47JxzkBeV79yLr+OAtpG/+S6s1+F2FVr5OizV9/HHeso5/nmCYedR+hmeLUIA1oS6PC7tEmTWhBsMLtvlx8EgRYvpL52yRePR76n/zcIAJrdKeJ7dsjXjMXj5+SukV6PipPqp2yxSUSYRi1kOLPLgsmQaeT8Y06G3pP+t+Do0ANCXMO+JDjxH8GcFPxj/PEKEZhSbDU/dAoGyJc2eHQvjBqGWdevYT1nyYQc0jskuDWKkwqEvaI6sAxB3Q11teFy98rEToIjYu9wTcDY0+kqPuEeEp6W67RuINgVlQj2fnN7shgQkkUtM6klSZBOgPt3eKTflNkHe/LuYA+J0V9x9TfuY56FicG8oKoh3MxLQO6nvLEPxpsSKCa7JgMMSQ/oeqX69Y5Vmdeodj63j8VIVaowsvRIwE8erqX9LITeRkES/uF+d4zUH5cvNb4wmEAP0CuieqULh1lWO7al71UN2xvV6bY+9hwHjJPuYP/xGEMck26k7TMKElmR7u404RfAUpoQ6yX+tw2Bn0WopjgzzsVIl+2kf/ZaQFqX5b9n7gqagh3VvKf458zDDZFpISh2igGKFGyzdrMNxBvN8Hp2YbXdxk6QbmF7dE9P3UO+8P7ySFFLwfv0KvFKxQ/N8O1vtGZJkkhG6DNo5oLXS5EuY/qwyYfYESzh7eYeEIbNZeHhvLEPlJlRL6c/MVxH25Uq46ixzhUeVSs1eHbVH8Vd6K4lO+YZ0Y+CfKM+ZF5UC8G5onlkHYQMFL3kfWjQXMSbU752LrWORMyAOjUvY4xCHFvppu8jhZebQfy14bjBzUoKF/wyL/GYEswFPSVvpFsDzYX6qO4jzkRZU67+JKkXgsEORj6pv7VfxF0X7eKocgsRjEc5tTg2T0HZ0mW+5mwLGoabFzywaSPchVzRb6E8p8gEGdT9Jn0zHUBezTf9dmE/jMHOFy5n/GSKwN/DKKN+scwGz5dudzg22I3FyHT/6qoxm4DMEW/iuDbMzhoA/vd78w8G2ZbtYzimCpzASPYiserlXpeNEC2nNHSIk47ev2Psp9zBD0K66iumFNrADulpJr20T0YMgXwrP7UbBFuTLLC6tE1GTxBtJG6olt1V1dLtoe4xiQfalC0k7+OPE1kBLGH68YuGUBR4MDUul5jYXhNq53ljCAaYEu5n6GReV0qALiX+uQ4GjcYgbSa4A9JGioT+q+6kjoKaFqwguDVNglsCuTWz9k9AWtU17ORpC85W2pXpdb41jUQNli4wejMaEB1Y/jP+Mw3EHMz1d6W1tg6FnFEs9KlkBUEMX+1k/DJJkh8WKyR7NFiDh42kPDl5t5uWHNYtN/7zHYYfwGg3+DDIQw0SqmM5tF6Yx0k3ojK4s0tUnpfsJm41yVMMBf/oufLOxlvWbvbou5ecgR3oKuCos8zBTBZvpnikS8AbVLmg+badBl0TPWO87hYMABFWfuF99wzUHldqtb8wzMEP1KqifCUKxN8R+KSmaZCZCoqcqzY2Nc+CnNKr9H4ySRfdUqhjrTfMwV5R762h7hFCx98SviU+cI8FzgH4czgzztGak2/gvScOxRrVJb6nvcrOh5sGKWX5NogWHdfqMH11yNCZFe6hrzBMA5+eJPHn8XeexZwV/aE6N14Gn5CpsHzyTEbe0ftj+HUMB9WOsO35arLLhlxU/7fxtAzUX9AtZrqziEKcQ2vnfTMPmVTNMKByujNLQZ+HP/AqpY1CWZTuoPxiCsEIRy+nefIUzMEP6Hqle3XPFZjSrzY/8JsDm8fsortnjgMb131hvuvE38RBGy+gOrHNwJmHPii+clhAn5Wton32q/8kEbilJmnVWQkeVq72ObeMQsyTL6UrM8uEGgCu4v6jTgGcFH6+JykFwcGfkOq0uLYOlJbWaaArYEsA2dG/pL/0yRVdlLTs5O2JiYeLhinmOTWPlh3U6OU9Z9+QkVfpo70h3UrfHbH+JKEyTcLflT2mPbWPQUxWKmEv8ksDT5dudzh3CYfBXPE/+Gq1DYQd0T+39PMdkQ+D/ff8sotXmdFtZm11TVjHzSXjIvtx3gQc1Wx0vvaNA1zAbCAosEqWi19vdW3ixglUCSsr9v10T4aMF232PTUJAhvW+aL/J4yAm4JoYros1YwE0VTqML53DJQcVu/nuXfbUFoT7aAvtE7GXtM4omDvhB1YWNVpdj22T4aMlG40cXRMghvQaDQttBwEjdLvrTJ8nFcSDcArJvi3DpQIhSGhOjVOkZgUf635c4gBnZX1+DS+2YkEnFM48WiiRMKc1Du26PNIxFhUr2I8sowQDZ00PyWzccLA2pGn5S9iHoVPB30w7OEIwt9Ub2I6NcuHzc/xNTo69IvKHNEpLb2y3RLVwOi0raXaiM4D7mf/MY/eBA154WY7+s8UCwSut+oj3NAI0C8hefYKhVvUKy07s5zZRkzoaSY5+gzBGR2tou0ixc8LR2vj/jfNxlMSKeW07IRKlVJB+vbup50EXxRvYblzSMNemeunNfZPR1qQZKbhKd5c3coAZmlvpQ8Fnldupjkzi4bJBjqlv3KNEs5ALP7g7FUEEghALWX8tkqHzoa84/yxxkTbEuqneLSa08gauSx3PUnOR1RTbCV8cs3H3lDtajlnXxAWGz6qc+EZFM4epHzhML5LgB7U6KV+N0qD0VJuZW9nGAqf1emifnGYhUQc9T28OubIwp3FrON99kiFGgN4Y/0zTwbd1m5jbmCN3caPsOFg/XHPF42UbGWuMI0H3VEu8SuijIdZlmlnOrVWXciMqW5lOyaaFRYVrWQrJE4CWQftoP42yZNekixh+n2RHkDTEO1wvXdOAR3QfTW8MIlQWtOp8jtwT0MZVyniNa3VXthfl6x2PvCI19xV6aIrMAnC2NQ6MekjTgIbFH0tN/yXgkaekGsoPPRLB12FOvOzMQ7D3dF5NTi0C1VaFXf/YT3Ni8YbUq2hbDeIB02XaOS9ZFmNmBb9IP1xzBCdDPE9YTQijgDdhKlhPbeNFZzSeGS/tAnDDAW4d7swyseEz3T8sP41DcIYRTqpOmaJR55U6Kaz8ZqRDZJs4q4kGk0X3LHjYTSxitQLGv9lqqFfBwwGP3KoMxsRyBM+8eglhR3QmTpusm3mn5UdA3h1eaDdEMtHaLQu5MkWS8L+cD+5AA9BxQe+c661mRDMkLox7PxbUN6XrKE/9osCGBarNjM8WR/YSpIqp33wiNfdVf2l/7OLF9kTqmQ/40oBjVAtveQuxcNBDtNqpbzwn8dfhawi+SPfzJqTafU7M4sVWlfxufQuDIvCSJMupOwzTMWcVTiw/yTPUB7UaGf/8wcBjhskfSYx4dqWjoe9ID23BESYg77ur3Cc1AzRP7Lq5lgHkdrnee1spkfVDBTqI/+2TgQeEiukaSYaip8SPyZ58s0YhYil5CL8McrUn5Vvoa1xiMFb1W2iOWILBthULrZottYd1AjrK/b4dc9HfK/S4u2xSUNbR+0h+vbPR1oWvWF9fZEeB5QT/uN9pIiGHoSq5f8yWESd0OujrCWMFByF7GVg6FTck1uGfja9tkzUiMB9N2u0SgRT0a73K72fg0kG/fmwuAVOUY5R6CC+tExE2xfvoKjm30yak3+h+XZLAFxGtX8nbJkJR1kGKCZ/NMhWGJZrZWhyy4HKE28hOyJNxdjJZ2yiojReRF3R6ST+vs8VCsOpY78i3BaPBjvjODbCx4FcYrMpu6JcFViB+Ldz5R0FHRRrZ7owzwXe0P+07f2MnNTMtuFhPCCKxpzVauBuNcjCSFVt4Oi2zcMLVOlkefJQj1SKuix2fHXJwRzWpuctItuCG9Lo5D+1zEaJlmwkOm5XT1HEAj3wOjbODl7QfrMyo4oUSsLstiolhBQK1C6ipqyXnZwY1Ss2qiUGQsyUaXR6s4zC38CrJvz3zkMZgK1+NOkXwUeO1Gwl/rWfxt2FqWE5IE6EGdGt5rqkmsILkGU4J+iNikeS1zwzLLWPAxzQ7qI5Mh8Em1Mp4LyhGVQOHqR4J7K4z8ROgiN0vaCalthHPTDwopgDWZEoZ3n1DYTGT2Srabd0i4eMkali+GYIhlpTOGQ6II8FnENr4Hwzjw2Ej7TxIb+wy4XZRCrmv3bf058DaTE8ccrBm5ZgJGggBR6HiOhuI3r3SVMYFqgi/nfYVEyHerA+Nc6JHha99jB9FogRAla69u673pSekqomvDCIBV2SazKpJYZHWdGu9qFskc3cGJer9j12XAZYFe70e7NIBxtAryRtMMzHX1LtPHd8ko5RjlGvZDk2ToUVlejnuDVNhBnCuTWzJw5EHBJ2f3QoCwlW3VZvIL123IMeRGkiOXaZhFhRvSf+co6EH4lk+eY0cY/QnBToJW/xjkddELhkvbeYht2UaiI+ptiLh42w/Kk68knWHNavN/m0DMDaQ/hq+7HaBF4Sbma4YI7ZBZwwIyD78d0UmJYutL20ykYIUCtg6LPLBF0EOmB6t9YMxIlq72VrpgzGHQfppDzkSIEdlq1lqjXJ01+RbSB8foTcRlACrWN+t0yCT9RuZix3zUEfkrigfDfbRVnFbaSl6cQeHZuXrDWsuI4GjJIpJji1SQNJle7m+eNKAFwAqr3g7VFRB5zQ6zS5dgwAmsWpJ/kgTkJcAiske7ZIAV2SZizpL8hahlrVraT4p8+EWBUv8Ho0WYSZF+nmfXKdRJ1Ndj1g9eKNBR9QPaE99d4EXBArYTmhjAJcFOo0KnaLFoCO9W39+LeLh4yQbia4N12BWRE4ZzpzSOclLSvyefHOXMaIMOXyvzNeAV+WauXuNQoTEJJrY/x3DMVfhLpoerfFmAFJ7SmkufKchJ1U7eM88JsCHVM5o3/0HQOc1mswvuiEylHBE66m+uSNBV8U62F9Iw1CXoGsYD70TlcYEbil5OyXmMkflTilPPFJF90V6TR+MkkX2pLrpu0wjpJYUq/tpCxVQgPNQKMmvOQLBp9U6XM7cAsEnEIuJv/nCgXbU/Cs5GkZCYUbF/81tPQIgE2RaSEodEvDG0eoIX93XUxcjPW4pTIzzoWOEGimfPeeB5+QKWSv8ksSGpb7ZP70SsUFyHJt/TryycKMkK/m/PBeFFCVKyd49BoSDRBuYjjxyk2BzjSxJnvzSoXNl+x0szDNB9lQKbIoNUDWC9aqJnx33d/ESWpudm44ylUeVvwwrT3DVAjE+SW4co4CD4T97bysxNWFk1Y+6P23DMEPR76hPTAIBV6QoGE/90gLGhHtrOSoBItXyhY78mhlA1TMEqzne3VJBtWS6a38N5+U04AvqbH/UdUXzkO+pamhXICKATzwKPFb1MvWO7Ar5BrETIPm+PA4mZmWWYK5tvgj2ZaSx3uhPnPKgNmX6CE88d3WDgF2/XXx9g0EWtXstDr2j1Wck2jjfqGIxw+BP/GvIViGxg3kODl+Zs2EXdS8IrimDcFLGmgjPaCKgc0He/ToJd0Nic40sSJ9807GTZCvpy4wz8YaE3/1raSb0YjHIGQ8JpYdgR3s6uIotwgDz4fgZDzkTsAch+oh+nMdBl0TPWV6Lldd1dURrqB/Z52EXFW+IL5yWERc0ehjb7DLA8pQrCVmLQeNXkmQOCR9pRqXVR55NOggzUWck6t3K6PDwBtArj6kr5cRBlzR72G5ZJzUGpTvY31xDslbkm3md3dOwFLXsWxyoxmKVYyDfCrvJ0gHXpQuITl7y8MQVqnz6bydwYrZp7gx5GId0B8AOTd74NqVD0OpdOtizJZKhaQ0KvQOgoaMt728OPULFooFIeW/t52BWNOqt/ozTwWfUO7x7X2MnNTI9+Bj+/ReBR3VLqWtJY+AGVErJKizjcGfkjn1/+WTTEZM+bw2cT5YVQ8HaaR4t0pQzsdkortnjUdbFuwjO6/UHVXU0K0wvTdJQQ/UbeD/9hjTT1Up4T/wCgYSlmjk5uDUWVwQ1+x2qjtDVMwSrOd7dUkG1ZLprfw3n5TTgC+p8H9R1VbOQ76m6aDcgIoB/OxrYM6HnJEv5rsyCAabBiMsaO/IWoYbU28gvXbcht5Q76E4ssqGyhcu5n0iSELdzPAvtfwwj5CflO1hPDAIZSRtbLB8NEsSHJRo5v93WIKBDzG8veq0jZWMEv8hLDRMlM2A4e+soBkXGBEqIXwgGA0JDjYxJ70zjxSYli60vfQNwViRP3KoNo7GGxIrJHB1ld6HQeluI/L3CFUKmSP1LTDKQ1gS6OG2Nc6JHha99jB9FciRQla69a6nnQZLwH1hqGfY009T/Las8R9RCto7tiTq0B7ZWRatpH92HJFMGy3n//YYQtpTqze+sI+BnFb9LanuFJECHRa+J34kCsafRamje3NfwJrTPDW8JAyV2telKnSkQV/WS4app/k0zdaLBOYieSfNQphTraf+cg+B2glkbzV1s83A2xXsrPz0zEbQU2zldbCMUokb++fpIV2WCt/kuXh5to2HXZmuZHb3CVTNnrjm7eSZQ4kFf7Ft8ZoJF4gh9zIt4A8QCQdr8OolH1OaBHpy/KYb1ZQEOuQ+spach42sKOU7JpoVFxQoJb3kSUSIV2zm+HQM019CbeQ+71WMBZKTvuDuNAzHHMSvoT+wWEVd0Pim/fHORl7FbGSn6McN2JlSeKZssU4FmIYopnt1WEMbkfok/HMMho1VrW2mLVSFEp6TLzS95AyE3YWooTkgSoVZ0z+gOKcKxAiV9fhgr4hLlt2V/zU7ZMpWn9V7tuj+QdUKhL2mfXdOQc4bJHEn8GKPhR9XL+e+JIqF3VFrsOzhDANclW5me32LhsfPuD29v7yJgswDIvd8ZVmQy587d30xyQfYEi4ufzME3IAco2/yP+TaF9mAOjQtJQ1XDQMr9ezinJWaQzx2PKLAjFcda36yq/IYkIyE/CRpoVhETEG5M6q12RaMVnl17iLHzISXFq3g/bTIhlwXPrMs+U1QXZV4pz20W0faEW2m5+9HDd2b1qmkfzRcCtgXbeC+dMkX09RpJ/6yXwdegK8+YaiQwEPdQK7mv/cOwB9WP/MycR/CXdPtoCtyCZVdUjf55X3LT5ba1bygvjachp5XqfPo8IbTipJu5/3wDsFWTnd5IXLxihAImmt0vbWekwze4LQvYpgHHdAoZmrj2AuHjaQ++3t0zZVflmjjLLKMxBoSK+Y9YBkXGZIsIjhxz5GGj7+gJm5mANQcgLu3+iHYE5cDf2D+tgyFWNdvZzt1BQpUgCtpp1gOMsFMFCllrbcKRVkTeaD5tp0GXRM9Y/7tVt5GUEKuoXq1zNQcFz4l/3AYQ92SKfI9NskEn1G7NiL/0s1bW4Z+NrF9WJdPhqimPjNJF08AJyW8Y0+G3xGvfPTu1IdSDcAqpf60SsXfGa4gsjFLEQ4c/yQvY5kBTEKlL/Ss3R4VnIL49S8nTZILhy80badakBsD+XA7JhhQDZ016HFidprUToe9JSugHUGIRXjzb3Cc1ozRPzOq5lgHkdlnee0vZluWnYH5tLiiG9TUQ3jmv7SJB96TKiA+sx4LFEE34HK/8c7GTZcsJW41z8IIVW3g6LENxpmHLuQ4dVEd1A2o7ie55gzFH9Kptjh2SkPIUuuh6jVMRQ8XrSRuqJGYhlBTvXA5Z4tUnZW+syz+wJSPQrgnPfAIRkrD+C5l79cZCR+VOKL5sQxEXVdpIKujWMNY06pivHJDAB7a77l0epsRg4rEPWCpIJ9LzQUtJTxzT4IY1y3m+Oec1dDVtqzhL82Lx4iTreF49o+CzZeosH11yNCe1axiOiJIgdoM5PzlsjGPgY4U7iUv9o5EjFNr5LowzANehS6lf3dKxRWJ9jl4e+bLxF8Q6Sa4ZR2EGJF4bvn1DFeQEKum/zRPncfNZeHhfXEMQB7Q/+a8cVxD2BNs8ig1XIPL1Wt17iYYVBEdejoj+vMPhMyBfCs/tRsEmReqsLn0HQMPEq5jemzVzAFQUm0kPyQelJtV7SX5cklMXZIi4ztlncnK1HyyNujAS8mJhmmyKCbIE4rGvrT6JB4UnYT+dy4jzVZLQ+qpsHyakhIflqonvfePgZxWb/Ou4MeRmFEsYfo2GkHZ1nZ4ZT3JysVbFem1vLachl6RamT5NtoQl9WtZm83jQROibG5NfNxC8NOFui0PbBeBd/Q7WJ+tRiBX9AuZn7m2AHWiiS/uCogWAvUQPy07DMPwVgROPFpPYgGzRavZC1zS9iUXyVlo/3wywXcmC2nNHSIk47ev2Cs5lzBD0L66iumFNrADulpJr20T0YMgXwrfjFJQ0hDPfCxd8tTWhBsMLJuVB5ElBT+4H53HYcelOuk7HDL0EsFuKM/80+noms4pSZp1l0YSpattj82XAcfUui367cHFMkVK2M8MQ/HTcYobSBtVQLB3ZHtpbz1H1IOlehnPPOKQNdX7eA5eMqGmxe3+eZuCo5WS4as4T3yjMaelSNjfXaNAxpSr2b+YtvQGgz2fWU0Ih3QHtTpZXZ3SokdE+ujPLDLAx7UO/Gq/gtCQJz3/Gk/dMjDDJfo9/lyjkfawGojKbDaA1xWaiA+8V6Yhsxw8SE9MA3Fm8QuZv23yIEZEXxxtbAO1RqUKiG8ZpQehcitq/Xosw6EzBMu4LzkSMHIUuuh6jcNQFwBfWW8rMTfB5XXvuN/pI1EW1Wq9bwwiVBa06nyOnbPxgpQaqbgvNfZ2FkSOKM+tNwCnxRooKswiARJkOkkrTPOUllV662gblQDB47QL2U+cI6Ul5EuIjg2HNGY0a61M/ZPQFrVNeztqUlMxdrVrXW59Y+FDZSo4zknycMbB6wgrzAIUw6Bdv118nLPwc4U/ac9sEsVn5K4Zb3xzZIaVW+3PzbJBMYOsP/4e6bKxYyZbWP5t07E2lT4Z7oxmgXYA2vnfrSKnMXcNiKyvqCPBdlW/+b9pYYHHJWtoXqhn4gZVnphePIQmBQI6yrj6LPNwR1H7CN/904QXZWsoqo3TUfeQmijei9E2cSSEbhwuzaM1BsV7mavYw1CXoGoJr30CoZKV6ng9rzRH9hKlern/rCcA13WbKY4sYyX2dMrN7gxTlJdkO2+oDwQwtKaFaqk/jXOgBrGPG46cR/CW5M/oPsxWkccRrY/IT3NysdZxi3n+TXNwo4EYWVoc0jEXxN9ILyiToMf3be8ZlGKsIROFC5n/SeeBd/SOGJ+oYlB3tH7Z363S0IE3Pf+aTMySscc0/+38bQM1FfTqKW49YxXndMssn5xztgFnDAjZ7zzS0GNlO3k+rRNEx0T6uP7ohtRS1xqIysmmF6BD/kvpPnmCIXYFqg2PTeIwpyH62H+Mp0AmxMu8L7uFcwA0xP+4H33DIZa1u3mOKMLARrBqSB7Mc5UClBqp/WukN7ZWRfsdj10yRfZlCzmP6BMhdvUuiR+o0aG3xGu+/TsVkASm9KvdLF3zwbfUKozObEKxUiSf6E/9M5EHAawuGZtihkWS4asZfj2hMfd1iikvXtIwFnU7mI8s0wBjhskdWew8IvQndU9oT313gXf1+2hO3VYgFwFLmU7JUzDxMgxP7r5NUjEWBT8J7g3XYEYlWziuOOaB96Sfyk54IDdws80p3K88M8UncQs5vrwnEYaUCrxvXHKxhpHKGU9N8WZx87oOqT69VyBX8R8rD/wmwHaE2rwundNxhvTLHC+/ZdcRpBTvuR89smAHpA+Jn/jDUJegaxnOzRIxt9XeKVkPNRN3diXqeMssE5C3oYuZ/pgTcadVGtkrTANRpmS7Tx3fB2RAh0Wvib+JArGn0WvIny0n8OY1v+lujZJ1V1SN/nmbkjah9tT7zW4M07DndFqcH13ioJKF+2gunddQM6O9L+FSQzKEJwV7ec69p2VkVbrsHwwGIcdlHtmujALg4Ff5Dj7O+bIRR7ULbf89YyUXhJpN/gwywXekr8mfTSP2RfcNSFhPXNLFJ0Vf+f/dg1CWUBvZ+i7iwdaV2w1ePOFnIcO+rqr+rdcgV4VqLY9dAiQXJer46oyT0ZdAm9h+j2Q3EHQVj7gPfdPQM/U7aSsdgpBD9Uq4/2wG0MZkarjp+8XjdlZF/ilvfTNAwyVrnR784vC3RDq4q02TNJcU36/4f+FyVKeEOql/DFM1J5WLCA+NIrRmFHq5jpnDoUexrY/Nz3Nz0Sdlu61uTXN1hjX6WV8p8pBG4S9IzyzXUDaT2Tw5/BzykBdFe3hL/GN1ZyQ6yEv8QjC3UUpJKpwSofViDF+unvyWxaPhS1h+LdNQVpRYKQ6MYhCn1Cspq3mAE0IDXDxJ7zx3gVelGsgbjQOAt0U7rG9sd+RSMI/8K1lhZ+FTa3v4nnmDMRcVa82PDDIwwhXamW4J4xA3ha+cL7uFcwBEVDt8L+3SRQKgP2wLHHLEFwSK6RvsMlGWcVtpKT80RgayparIvl0yIMMlmylazUMV9yTejGoINsRzcO+NCapBcFSnVHr9LiyS0XOEK+zPXJOkZhR6ua+dk7WSJZ2eGCsic+W3ZQt9bk3jwTNlOjjuqTZgNmWvSB88gxQm4+1rDOlJp2D31GpJW/1ioDfAyuh7/CLR18WKjc6McvFQMhnrWoqOgnDDJCuJqy1TcDZ0Sz3+TDJBI0WbPJpoxqNh49m8SC+tQ9Undcs9L23z8JIVG2hfbdLBF+HLuQ494Wchc2raTXotk8EjBSs5PzkSYOaFGywrmMdAx7SLyMurRWdhhWT/uk6tsyEWYc+tqz+CAKega2gPuUIBl6RuKPmLpEN2BlTKzY5tk0HmsU9pLgxCANJlagm7TOLgxiAqr3lLUbRAt1RviG89wzUmxetMzi0zoRIl+2lfmcPhRxGt72kaUgZFtWWbmTsN42Dn9SqcHu0WYVYFughfnbdQtudt7lhNCKOQc4QLOA8MAsE3UMtY6/0ioNPn2jmubHLxsCOt/5pMnULxV7RaOW/dZ4UyADkov0yyMbNEKpnbXWMnNTAcKNj++CFBtlRPPS798lBGVTvpGi3DYRLV2qlvfJV2cZOKrqmuXZOxhjS/KM/tRsJ2BWtMLJ0DoIaAX1g/SyE2QSSEb7lvDXdhlxQa2E9N4yQX5Ipsjq3ChcYEaum5i3QzdzYlq22PrXIA93VrOVrMgvX0VNv5K0/jMce0b0tN/yZxEeO1awl7bcPgFsFrSF5skrRmhHt5r5z2kcbBr7+oOkZAUDdlewj3I/yws2X62M5JNmFWFKvM3R23UheyLH9YXJxSgROFOl0OjbLBh0X7LNv8csDD5YqIip3ScIViDZ46T+0ydYZlOji7LXOFFYSbSN9cYpBzoNmIa1zDViUyPWjYa71TEGfl+qhrjFPgFkQ7CC+4gpHGIcoZru3kUzEXewo5jp3SZYMhPws/PUPEF1V6PC+N8kCG4Jt431vUAwGFRPtc640zgUP1G5hOPVYQRpQ7CR6twkEm4VrJ+Tt1VzJGxUsNjm3jVfYF2mkOXTYR5kTamM8IF8C3BBu+OAtRcQAn5QvdLh2TMeOFS0zO/OfwprRrXU+NItEHAawvuV9wclDG4W8Nqy7yAReEXsi+7WKBYoTLGO89sxETo53bCbxdkvC3ZV9oD+wj0EMVuolfeGKwZ1GO2d59FiEhcl1bfX4t4nCnFatZ7mmD0UaVHhlvLRaB17XbWM5oI8eQFww4yPu84xFHMQsJS4wjkJIUK+hO7NcFZQEOuY7d5TfyI2sKOU7Nk+EzIF8LG2wykCblKrh+badBl0SKHC7r5WMCRLSbKH7Mt2A3ZVtoWxwy9BWVSrjP/NbRNnWbvan7UQY2xvG6GX/NI5C3tXuIKswDMaJk+tirTLNRtmVva2kr5TRB5zQ6zS4tg6UmhXoYnzgT0JbUOt1P7IKAwiVcb2nvciJQkiTLqf458gHWZQpZOvnwoHaVqngP3HdRV7JZP2ntDePgY4W7jQ/pIwA2NeuMH+yCZIclGriKnCKw4ec9/j7O/JYgh3WaCT91rW6H8Bspry1iEQc178gPuCM2JdcPaXyvqCKhdlRbOGuN8lTGlArMby3SpUeVSs1eDIU3Ibd6XqkOvUPRt1S6Cdttc+DmwfsYrtzDFNdV31i+n6E3MYUUSvh/ySZEEvErWT5d4kEj9JpMj91S8QbBW2kpenEGBhKl+t2PzZJF96WaCUoIEgEWICuJ/n3jkNNUP6/Jy5WRBKb0q5hrbfKhVwQvGY7oE9AyJLq4Ct0zwBLBri+5+kIWoYY1bylPWfPx14VamFocsuC3seo4j5wntCTiHcsJbK2SwHakH2h/rAPVZmQ7OS+oY2AH9a7Z/oxycWEyDDuaTe0ydYf1OjjLLNOBh4Abae9YIkF2dZuYf8zD06UzHZgMrvyj1SeFm4muyWIgRkRKvG6sk6VGwcv5DxyVN/UDqtuYjr1jVYMGu6nbbcJRJyVqiFqMgxHm9MucLtt0AwGFFYqMy4/SMCP1O2lfnDM0F9VK2D+5QiCXsVoZuUv1U3ZX4b8syoh2JffVb2wLyBBxpkUL2f5tRwSXRMvra3sUEdSk9NqoD/wzsTdFPxm+DSfw9sCKqc6Jw5HGdIlvyWsS0pHiJcoJ/+1DsWcRG4hOCRZjZgW/SO/dkhA3M4k+eFy94+QnxdoZ6/1y4TY1Xhh/7FNkh/Wqnc6MYpHxJz1vj2qs8rFXca8J783HYZaQGyl+nXJBo0Q7OetcU1Ngc/l7eF7tYwUkNcrJPhlj4CIUD/tePcKwZpXbDV49RSMwM2veqI7Zg7GDBLup22wiQOcRHmq+6eBwV5TKeB9rNSZFdTQ7eOuNw5BD9Tu5X03DVBa06nyP3bIxhgQauVmKAcN3BiXuKZ/MUnGmAYv4Kszy5TJkOmmrTZNAw1UbL/g/BEDAVuTrzS5dE2HjhBuJjpzioSIkGq2q3vIRAiUtfg0KMsL1thWbCa9ZNyDH5U7JHuzC8WYVG6zf3HMUJuPtawn8XEPxE4Rr6R65IrHnQMr4T6wjFGPnGkm+HBYhUQc8T/4arRLRF8QqPf+9Z2HnlT4Y3jwScMcF78nvDQPzYeMdOByvnbeCZ3XqyLuPkpGG5Dpsig1XJWblCogPHfRTFKDL/omO7ZJwV1drbarJMnTDEO5M6q2ywdcEi7g+6/XH5VHgiPiv2SJRV+XviZ/4wgQXxKrZv70G0ObFatiJLzUXt2b1qmgbLePxN2S/jR2MkkX3JQp4v2wTlJYkOptpq+FxMCelb4hffDfwJtQvGF79UwRmtc8NbwkDJXYVbX5oOyDS5ZOBq526CNcFQ0V6WP5dYoBUFa9te+72FANnTW6IfIyzUDbFu5nr2IeiJ5SeGS5tU2DXMUpZ3tlTYSE3PS9ujmmyMMMl6xk/SYPwV/AbOa585oDX1XucW10TU2GiSXjIv/gj0Ec0Km0vrDMw5tRP+H9og2FWFa6YbrwFMzBDir5NvN1jdWelC7luKRJRIhULCH+p4gBXkJuYv3v0c+VVkGoMD73jcFbFeRkrOWYwoyFvHKspYoBHlZo5SXp1l4aigB4Kz603AYZ1mklazFKBsmTq2f4sh8CDVUv+WAtVtEBX1E9NL33jtScULxm+DSfx9tXayHo5yr9Z5t3vae9y0+W2FZvBQQInIVc1CikqHLLgN8Hq2C6Yk4A2N23fWBwdh7Cn1TpND+0DcDZQy1ifqGLA1mQO2T59BsWAt/y7Xn5to3C3d/tN2omj1cPBXj06THMA54TLKI4cs1eFFqlbCC/oI0G3hb/5vrlj0DclX/hOfANxppHL2d55pVfxkxouqS7JgzGGkfpZ33xSQEcxHmtuDXJ01+RbSP/6UTZB9BCqiH+Z52EXFW+JH42iQSP1+tnb7aIlx5WaOU1rVfZSR+U6fY4NMgHntK+NPxjTpdZU6pi+fIFQ03GPj93uACRkY5RLGc8tkxFVFS89aj525ELgq7jP3QKBtjTt/8nvV+aC9qXfKC59ByHH9CuIDv3CMRKF+wifnNdRdqdsf/18nFKQc4UbeS89d4AnlNr8HrzicaexSkj6WVIB8VMsXk4arZLQx6FqWM99x2BWRE4Yj0zSYZNEu1juDQPzYVP8XEnvPHeBV6UayBtpYFBGQBrJPviDcHLV3plurfVXhQI6yrj6LZPA9yULaBttItDyFbqcyqw3gWPkq5g++lVlkTBhD5ibWCYFIzEL2O4cAgD35Sq4fwlndeXV2n2oKkXzdlZkmnmfbPcB51SrOUrMAjEHNW6JviyC4QNVav5J3wWAJKb0q90v3VJlw6S/2Xo8IzB3dbu73pnnNXaReGpNL7ZiwSbFy7mPf2NlosE4rTo5NkB3BOuIzyyCELdTiRqtXwwj5Cb1qzlfOSMBd1DLaO7chuSG1b7Zn/0DADVj/V+eP+02IPc0Xwi/3Xdh1jT6bf58wsXmBFucnhwzR9AHDfgYb/gjQXZUP/hvDXP0x1SbrG4McxHy1PqJzmlBZKHyLkpJ7n3HICfx+5lvnGbANkWamQ7Z4tAmkJtJD/9lJkV1dPusy6z3oLPVG0l+TfJCh7BPjK9Zl9RCsZ4JyfvVR+am1yptqolBZJMBT0lPTRLR5oQ7yX+8N+UzdrrracoFIKD38Cuou22SsBfVq3zODPO0ZxTbCArd1pGGNUVBNppGQ6CWtOs4L1nyYKeUSujeSfMg0oSryIvMYzBHM11r7X8MIyEThBop/vwXgfZQDhlPHCLQ1tFLqU6MFiGRc9kPXhqs4sHH1Ytd/z1jJReEStk/WCPBZxDayM+tI2c1M5w8SC/sMqFjgSoq+0lDAKdUSti+PcNlY3R+uT69RSeh4wja7ZuJoURzIT8JnmwT4Od1rk2POcJxh+Q7CB7vQJMiNMT/u39ME3CWwI+ILmw2EDbUOjg+2WYV5rWqaD1OlrNVBiXuK0/dg3X0JZopjpzyIaJlWtkOCNKAY1VrLz06BbBQl+Aqya98R/Pn1XtZ/swDFGZUmoka3ULAcuGoOh3uFkIRJuV7+T5M03CzZeuZWvnxUKbR68gvPCMAY6Itv118fLOQ59HvaS7d0tEXlY4YjrhjcYPlWjmKnWNw5WOsS5pMPPYg9zRfCP98owFG9VrYam0ScLeknyy7mACXlTPtiTyuzHeBp3RrrS7ME+TGNTuofp23BUWVSs1eTTRGAEd6uknqLRIVZxH7mR+t4hBHVNo8Lq3zcGMAm6jLqiW3VXVkW4ibjHOBR6QPiC+clhInBRrsS+1SMYKUGqn4S2EH53KlWt2P7fPhQyTL6U/sRhHmhG6JD72XwMe02v8ZvwVAUId0f4k/TfPgB8GPG/6cR/D3EIvZvg1ScSIlLZ/pX3MCVbblezkrDeNRl/X+LDrZ0SCm0et4H1xzwBOj/AsITQwzcOOEGznvvbNhExRbWSv9UhCXBH7Z39lSQVAyGQ/uqqzyodMlu/jfzROBYiAY6M6sNoKntfroDmxjt6FnDfhZm7wysZc1T/n/2acQN3RK3G9sA7VH9drZztmld9FHetpNvkyj0YZB+9nrbXIxN1RuaS7dEkAXkF9ZXyuRNkGEhO+5frkiIYfkb4gfSMIg5qSqbI7NEhBSlarNqfpx43TSpIqpfn2jRfflG9lKzYLgomVqfe98IxDDVDtPLTuFIIGjtPvdL33iwFfUTxhOTTcURfVfLW7tMnEWtO3/yepBYrEnFdttSqxHALY1OmhOLLZFgqaryIvPw5EXsvwKrXxYo/C3le9oTw3D1UPQ6jjvvfYFJFFpqZqdgnGwUmwvLgqt0wF38WspDm0HYUYkWy3+fFKRd6Db6M880oc1Mj34HK6MMxHnNU89L60zINdFK6xvvHK1RlXa3V79tSdlA+sOqaots9GHRWppH532JBVVevkajKPQB5CaGK//ZHZxgES7WR79ckAz9RuZv0jDUOP0Orj/bANFFvWreI1rhZe2tnXraK98V8X2VQv5LkgSgMJkqnibTAKQp9Arn3kbxSRB5zR6qXttksXDoa87jpxH8EcE2/n63LKAYiW5b4mbsrJx52SrfW9s09FTZGpITz2mYVbR68jPiJNwd/OJPkmMjOdUJZEqWY9sJ4AX5eqojxwWIHeFLtsubHNRsPc9T+4KrVLQwyVbia8dN2GWlTstOmwyYaNF60jLXKO2VTM8KQyvqCPx15VP+R+dQ9CSFIscbqyTISIx7l19bSUzMEMqivi+rXPBNjH7GZ+9RsA2BcrcLn0HQ5aUymhvuvE3EDBF6+jLjCNwNrEqye48kkTz9psYT/lD8dZ1Lil5PzRHgkeVq72OHZfl9BULPR+MAtFGNG6Jj733wPelCu79O9Xgofb0er3rbRMRY4f/GY6cgxDSJctpX5nCABIk3X4NC6KzkPbkHylPXcMw1lVOyS6dpmAWdLuImyiwgfNnTQ/5nAwy8Ld1ylvfbBKxN1DvuavdU3CnRRroirj2AuHjaQwuj52jsLKBax3/nROh5hRLWN44InC2AP8Mv3zT5vUWrsxr7zx3gBflmv0u/TPxghVbDGt5pwQi1XoJnt11NnAjK35tvq1z0ddVvyjP7UbAJgXaqHqN86CTxKoJa6v0c+V3BCvpD9kiERbBK2meXEKA94BraA+5QgHX1Bp4jWpFljbCpSttay4jgaMlqklO3KYRZ1Aqne/8QwBnhHruSW8FkBC2lHqtLi338Haxrxg++BKw5nCKyb7tdnVy4Y5fuVsjYpF2dZptb43iFYcl6ihKHeKg4oSryM6Ik6F2h20P+ZwMMvC3dcpdD+wTMTdQLhr/DIJ0hxUu2I4dAvWhcg2/LgqtI2WGZZ8JL32SUEfkThi+7HaBxmSL2CtcM9dxo+l4WE/4IrF3MQq5r5wnEYaUT/kvXHfhFjWLrV495SdhR3sbrVovlyFXhWvpy20iMUbVvmiunIMU14RruHuqJbdVdXX7bOuNM4FD99q5rwjCkAewajhOzRLBhwFbGfmKcQYncqU6OU9JY/GTJRot+ujWMsbkfol+eNMwc1Sr/k06dWHUp5Q7uZttYwADhbvp7kgTwHYES72q31aR1jTNOzh6UtPg9nVvKC/58mEHMRv4Lp0CkOKEq7ze/ILEJuPtLk183eexVxXrrQ/dd4F39DtYn61GIOcUa5kuDSKg5Yce3qqKjJJxJ3VaTdqMN0AnlDq5rl1mpENnm0jLX3NmUSKcTeyu/KPVJ6X7GVuMEwFSMN/YTtzCdWN2frtKLZV3EcMuS5k+vIchl2WfK2+cM7AHgfroP7njcYaAm0wv25XHRXR0u5jv2SPx4/Wrma94JhMndD4p//x20PbFu22oK8EGNsbxu1iv3YN19iVLeS6YEjBiZurZ/w3jEIew769520FwoFeU28i7bYPhY4VbmJ4so6AiJctpGtzzwYLBiasb+iNjlbcVm7mvXbcg9/RaTB6do0QnhfpIjuiTcNdT3AsJbKznsEd0e4lL/GMBMxTrOE/s1iCmcUqY7o0iUTGDSQ9qTi1C0TMle8kPzfdgVkROGd6dY8EXkB/J79yzl+UznExIL01XgbYhCok+uWNQNvRP+P7IhvTT8N59XLzhZnHziv6p7u3SQTfh+2me/CYEFgUaLC/NYmCHkJuoS6olt1GgRdvpD9kjofbEb4gv6MNgR+UqqN7JptKGFQ4pOFv1F5YHkbqpn2lj8RdxikkOjILl9qS6aVtMwwBTVWsveH8EMNB34CuZzykDYGOFCwhe3EO0Z2X7eX6JJrWSBu3vbQoyEmHnJQvZj1zHIZZFTsg+DcLUJmUaPDvP09B3R23P7X9981BnlL9pG/0TcXYlikk7/HLAt2W7+Z7ZUtFFYn2PKk6dogFHcWuZGyzD4ULE+omO7WZF51Q7jJ4co/ZBZwwIWZu8w3EHlUptLv1yUPaUixgaLcMVRuXaWZotJTYV53l6KeotU7BWNattj/xWwDeB+yiu2eOAhyTqGKurlVMBYESbOX6tE+Xj1vpYvs"
};
