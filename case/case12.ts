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
