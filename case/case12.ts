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
    ],
    "finalDayLabels": ["08:00 FORENOON", "10:00", "11:30"]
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
      "sourceHeading": "Device",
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
          "detail": "Survey of the seabed under the Cowl. Flat calm, high cloud. Left the Sound 14:52."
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
          "timestamp": "9 Feb 19:58",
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
      "subtitle": "North Ulsay, three days in February",
      "categoryLabel": "PIER BOOK",
      "date": "11 Feb 2028",
      "author": "The piermaster, Hasp",
      "systemName": "Paper book, Hasp pier. Seven sea miles from Cowl Sound",
      "sourceHeading": "Device",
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
      "date": "28 Feb 2028",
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
      "look": { "skin": 2, "hair": "crop", "tone": "grey", "top": "uniform", "colour": "navy", "hat": "peaked", "beard": "full", "lines": true },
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
            "d10-p03",
            "d12-p05"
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
          "triggerPinIds": ["d22-p02", "d22-p06"],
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
      "look": { "skin": 1, "hair": "fringe", "tone": "grey", "top": "overalls", "colour": "blue", "specs": "round", "lines": true },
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
            "d23-p01",
            "d23-p05",
            "d23-p08",
            "d23-p11",
            "d23-p14"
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
      "look": { "skin": 2, "hair": "plait", "tone": "blond", "top": "overalls", "colour": "mint" },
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
            "d18-p37",
            "d23-p05",
            "d23-p08",
            "d23-p11",
            "d23-p14",
            "d10-p05"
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
      "look": { "skin": 5, "hair": "bun", "tone": "black", "top": "apron", "colour": "red", "face": "round", "extra": "earrings" },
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
            "d10-p04",
            "d18-p30"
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
            "d18-p18",
            "d23-p05",
            "d23-p08",
            "d23-p11",
            "d23-p14",
            "d23-p17"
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
      "look": { "skin": 6, "hair": "crop", "tone": "black", "top": "shirt", "colour": "blue", "beard": "goatee", "extra": "pencil" },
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
            "d13-p36",
            "d13-p22"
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
            "i03-p04",
            "d14-p02"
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
            "d16-p01",
            "d12-p02"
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
      "look": { "skin": 1, "hair": "bob", "tone": "auburn", "top": "cardigan", "colour": "grey", "specs": "square", "lines": true },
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
            "d19-p12",
            "d03-p30",
            "d18-p30",
            "d17-p07"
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
      "look": { "skin": 1, "hair": "bun", "tone": "grey", "top": "jumper", "colour": "green", "extra": "headset", "lines": true },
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
            "d05-p04",
            "d24-p04"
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
            "d16-p01",
            "d16-p03"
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
      "look": { "skin": 1, "hair": "bob", "tone": "black", "top": "polo", "colour": "red" },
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
            "d03-p06",
            "d18-p30",
            "d17-p07",
            "d03-p30"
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
  "midweek": {
    "kind": "departure",
    "personId": "person-06",
    "email": {
      "subject": "Lorna is away from Thursday",
      "body": [
        "Lorna Quarmby will be out of the office from Thursday morning. I asked her where she was going, and she said that she would rather not discuss it. She will be back on Friday in time to see Wilf off at noon.",
        "She can still be booked until the end of Wednesday. If you had not planned to see her, nothing changes."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
