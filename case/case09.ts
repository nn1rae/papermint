import type { CaseDefinition } from '../src/engine/types';

export const CASE_09: CaseDefinition = {
  "id": "weathervane-alight-2027",
  "title": "Seven Hundred Miles to Breakfast",
  "clientOrganisation": "The Royal Weathervane Homing Union",
  "clientSector": "Long-distance pigeon racing",
  "supplierName": "Thistlewick Timing Ltd",
  "proposedService": "Alight: electronic leg rings, loft pads, loft units and race results, in place of sealed clocks",
  "dataHeldSummary": "Names, addresses and loft details of about 1,140 members, with every ring number and arrival time",
  "contractValueSummary": "£61,500 over three years",
  "decisionDeadlineSummary": "Friday 11 June 2027, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "Once a year the pigeons of the Royal Weathervane Homing Union are driven to the south of France and asked to find their own way back. For 129 years their arrival has been timed by a sealed clock in an oak box. Now there is a pad, a leg ring and a computer in Newark. The computer says that a widow did not win last year’s race. It says that a champion won last month’s, and he will not talk about it. The committee votes on Friday.",
  "managerName": "Beryl Oxtaby",
  "managerRole": "Union Secretary",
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
      "07:00 FEED",
      "13:00 WIRELESS",
      "18:00 TRAP"
    ],
    "finalDayLabels": ["07:00 FEED", "13:00 WIRELESS", "16:30 TRAP"]
  },
  "places": [
    {
      "id": "place-01",
      "name": "Harrowgill",
      "kindLabel": "LOFT · 370 MILES FROM COURCY",
      "city": "North Pennines",
      "summary": "Eleven houses, a wall to stand on if you want a signal, and one loft with the door shut.",
      "tileAccent": "white"
    },
    {
      "id": "place-02",
      "name": "Fenny Wickthorpe",
      "kindLabel": "LOFT · SIX GASCONS",
      "city": "Vale of Belvoir",
      "summary": "A white paddock rail, a very clean pad and a gate that shuts properly.",
      "tileAccent": "coral"
    },
    {
      "id": "place-03",
      "name": "Union Office",
      "kindLabel": "ONE ROOM · TWO KEYS",
      "city": "Stafford",
      "summary": "Above a wool shop. A barometer, a kettle and 129 years of results in a tin trunk.",
      "tileAccent": "amber"
    },
    {
      "id": "place-04",
      "name": "Thistlewick",
      "kindLabel": "SUPPLIER",
      "city": "Newark",
      "summary": "A unit on a trading estate. Boxes of rings, a cold store and somebody working late.",
      "tileAccent": "ultraviolet"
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
      "title": "Before We Give Up the Clocks",
      "subtitle": "Please read this first",
      "categoryLabel": "INTERNAL MEMO",
      "date": "07 Jun 2027",
      "author": "Beryl Oxtaby",
      "fromRole": "Beryl Oxtaby, Union Secretary",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Thistlewick Timing Ltd, Newark"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Alight: electronic leg rings, loft pads, loft units and race results"
          }
        },
        {
          "label": "First race",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · First race",
            "text": "The Gascon. Birds marked Tuesday 29 June 2027, liberated Friday 2 July"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 11 June 2027, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The race",
          "text": "I have been Secretary of the Royal Weathervane Homing Union for twenty-two years. In that time we have agreed about nothing except the Gascon. It is flown on the first Friday in July from Castelnau-Briquet, in the south of France, to wherever home happens to be. The nearest lofts are over five hundred miles away and the farthest are just over eight hundred. Most of them sleep somewhere on the way."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The clocks",
          "text": "Since 1898 we have timed it with sealed clocks. The bird comes home, the member takes a rubber ring off her leg and drops it in the clock, and the clock prints the time. Then every clock is checked against the pips, and Ambrose Corderoy has the last word. It takes four days to get a result and two of them are arguments."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · The proposal",
          "text": "Thistlewick would do away with all that. The bird lands on a pad and the pad reads her ring. Nikhil Deshmane is a nice man and he works very hard. If the committee says yes on Friday, this year’s Gascon will be the first without clocks."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The trials",
          "text": "They have run beside us twice: in last year’s Gascon, and last month from Courcy-le-Vent in Normandy. Twenty-four lofts took part. Their report is in your bundle."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · The talk",
          "text": "Two wins are being talked about. Peggy Thirlaway, who is Margaret on the forms, won last year’s Gascon by our clocks, four months after she buried Wilf. The computer says that Clem Ackersley won it. Then Clem won at Courcy by the computer, and he has not said a word about it to anybody. In forty years I have never known Clem win quietly."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Memo · The question",
          "text": "Can we trust Thistlewick with the Gascon? Tell us to sign, to refuse or to ask for something different. Ask for any paper you like. Speak to anybody, though you may have to do it one at a time. Some of what matters here has never been written down."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Alight",
      "subtitle": "Answers from Thistlewick Timing Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "24 May 2027",
      "author": "Nikhil Deshmane",
      "respondentOrg": "Thistlewick Timing Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Nikhil Deshmane, founder, 24 May 2027. True as far as I know."
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "TIM-01",
          "domain": "Timing",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · TIM-01 question",
            "text": "How do you know that an arrival time is right?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · TIM-01 response",
            "text": "The loft unit takes its time from the phone network, so it is right to the second at every loft."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · TIM-01 notes",
            "text": "There is no need to check a unit after a race."
          }
        },
        {
          "rowId": "r-02",
          "refCode": "TIM-02",
          "domain": "Timing",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · TIM-02 question",
            "text": "What happens if two birds land together?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · TIM-02 response",
            "text": "Every ring crossing the pad is read."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · TIM-02 notes",
            "text": "Two simultaneous crossings produce two readings."
          }
        },
        {
          "rowId": "r-03",
          "refCode": "TIM-03",
          "domain": "Timing",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · TIM-03 question",
            "text": "What happens if the power goes off at a loft?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · TIM-03 response",
            "text": "The unit has a battery that lasts three days."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · TIM-03 notes",
            "text": "Two lofts lost power in the May trial and nothing was missed."
          }
        },
        {
          "rowId": "r-04",
          "refCode": "TIM-04",
          "domain": "Timing",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · TIM-04 question",
            "text": "What happens if your service fails during a race?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · TIM-04 response",
            "text": "Members can go back to their sealed clocks the same day."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · TIM-04 notes",
            "text": "No changeover is anticipated."
          }
        },
        {
          "rowId": "r-05",
          "refCode": "RES-01",
          "domain": "Results",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · RES-01 question",
            "text": "How do you work out a result?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · RES-01 response",
            "text": "By the Union’s own rules, hours of darkness included."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · RES-01 notes",
            "text": "Owen Tredgild maintains the settings sheet."
          }
        },
        {
          "rowId": "r-06",
          "refCode": "RES-02",
          "domain": "Results",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · RES-02 question",
            "text": "Where do your distances come from?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · RES-02 response",
            "text": "Every distance is measured to the loft, to the yard."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · RES-02 notes",
            "text": "The settings sheet explains how they are held."
          }
        },
        {
          "rowId": "r-07",
          "refCode": "RES-03",
          "domain": "Results",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · RES-03 question",
            "text": "How long does a result take?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · RES-03 response",
            "text": "Eleven minutes from the close of the race."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · RES-03 notes",
            "text": "The Union’s own took four days last July."
          }
        },
        {
          "rowId": "r-08",
          "refCode": "RNG-01",
          "domain": "Rings",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · RNG-01 question",
            "text": "Could a ring be read without its bird?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · RNG-01 response",
            "text": "No. Each number exists on one ring only, and the ring is on the bird."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · RNG-01 notes",
            "text": "Rings weigh under three grams."
          }
        },
        {
          "rowId": "r-09",
          "refCode": "DAT-01",
          "domain": "Data",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · DAT-01 question",
            "text": "Who owns the race data?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · DAT-01 response",
            "text": "The Union owns all of its own race data."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · DAT-01 notes",
            "text": "See clause 4 of the contract."
          }
        },
        {
          "rowId": "r-10",
          "refCode": "DAT-02",
          "domain": "Data",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · DAT-02 question",
            "text": "What can the public see?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · DAT-02 response",
            "text": "A results page. It shows no address, no postcode and no map."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · DAT-02 notes",
            "text": "It has had 11,000 visits since February."
          }
        },
        {
          "rowId": "r-11",
          "refCode": "DAT-03",
          "domain": "Data",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · DAT-03 question",
            "text": "Where is the data kept?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · DAT-03 response",
            "text": "In two data centres, both in England."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · DAT-03 notes",
            "text": "Owen Tredgild has inspected one site."
          }
        },
        {
          "rowId": "r-12",
          "refCode": "CLK-01",
          "domain": "Old clocks",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · CLK-01 question",
            "text": "What became of the clocks you collected?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · CLK-01 response",
            "text": "344 clocks were collected from members, and 126 of them reached us."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · CLK-01 notes",
            "text": "We are looking into it with Mr Corderoy."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "diagram",
      "code": "PLAN-03",
      "title": "From the Marking Hall to the Results Page",
      "subtitle": "Three places and one race",
      "categoryLabel": "SYSTEM PLAN",
      "date": "20 May 2027",
      "author": "Josie Ackersley",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "How Alight fits a race, from the marking hall to the results page. Drawn by Thistlewick for the Union committee, 20 May 2027."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 460,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone BEFORE THE RACE",
          "label": "BEFORE THE RACE",
          "sublabel": "Hall, lorry, France",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 420
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone THE LOFT",
          "label": "THE LOFT",
          "sublabel": "At home, waiting",
          "x": 372,
          "y": 20,
          "width": 232,
          "height": 420
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Plan · Zone NEWARK",
          "label": "NEWARK",
          "sublabel": "Thistlewick’s machines",
          "x": 742,
          "y": 20,
          "width": 222,
          "height": 420
        }
      ],
      "nodes": [
        {
          "id": "n-a1",
          "pinId": "d03-p05",
          "contextLabel": "Plan · Box Marking desk",
          "label": "Marking desk",
          "sublabel": "Rings read into the unit",
          "nodeType": "client",
          "x": 30,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a2",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Race point",
          "label": "Race point",
          "sublabel": "Release time sent by phone",
          "nodeType": "external",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a3",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Clock table",
          "label": "Clock table",
          "sublabel": "Mr Corderoy and his seals",
          "nodeType": "ops",
          "x": 30,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a4",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box Lorry",
          "label": "Lorry",
          "sublabel": "82 crates, 16 birds in each",
          "nodeType": "external",
          "x": 30,
          "y": 348,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-b1",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Pad",
          "label": "Pad",
          "sublabel": "On the landing board",
          "nodeType": "edge",
          "x": 386,
          "y": 72,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b2",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box Loft unit",
          "label": "Loft unit",
          "sublabel": "10.44.1.0/24, one per loft",
          "nodeType": "compute",
          "x": 386,
          "y": 164,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b3",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box Sealed clock",
          "label": "Sealed clock",
          "sublabel": "Oak box, brass key",
          "nodeType": "ops",
          "x": 386,
          "y": 256,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b4",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box Member’s phone",
          "label": "Member’s phone",
          "sublabel": "Optional, often lost",
          "nodeType": "client",
          "x": 386,
          "y": 348,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-c1",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box Member list",
          "label": "Member list",
          "sublabel": "Names, addresses, rings",
          "nodeType": "data",
          "x": 756,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c2",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box Arrivals store",
          "label": "Arrivals store",
          "sublabel": "10.44.0.10",
          "nodeType": "data",
          "x": 756,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c3",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Result maker",
          "label": "Result maker",
          "sublabel": "10.44.0.12",
          "nodeType": "compute",
          "x": 756,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c4",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Public page",
          "label": "Public page",
          "sublabel": "203.0.113.40",
          "nodeType": "edge",
          "x": 756,
          "y": 348,
          "width": 194,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Link Ring list",
          "fromNodeId": "n-a1",
          "toNodeId": "n-b1",
          "label": "Ring list",
          "protocol": "By hand"
        },
        {
          "id": "e-02",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Link Release time",
          "fromNodeId": "n-a2",
          "toNodeId": "n-b2",
          "label": "Release time",
          "protocol": "Phone"
        },
        {
          "id": "e-03",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Link Set and sealed",
          "fromNodeId": "n-a3",
          "toNodeId": "n-b3",
          "label": "Set and sealed",
          "protocol": "By hand"
        },
        {
          "id": "e-04",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Link Arrivals",
          "fromNodeId": "n-b2",
          "toNodeId": "n-c2",
          "label": "Arrivals",
          "protocol": "Phone"
        },
        {
          "id": "e-05",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Link Look up",
          "fromNodeId": "n-b4",
          "toNodeId": "n-c4",
          "label": "Look up",
          "protocol": "No sign-in"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p22",
          "contextLabel": "Plan · Note on the clock",
          "text": "The sealed clock is shown because it was used in both trials. It goes when the contract starts."
        },
        {
          "pinId": "d03-p23",
          "contextLabel": "Plan · Note on units",
          "text": "The loft unit stores its arrivals and sends them when it can. If there is no phone signal they wait."
        },
        {
          "pinId": "d03-p24",
          "contextLabel": "Plan · Note on series",
          "text": "Series 1 units and rings were used in July 2026. Series 2 has been used since January 2027, and is what the contract supplies."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "policy",
      "code": "RULE-04",
      "title": "Race Rules of the Union: Extract",
      "subtitle": "The pages that matter in race week",
      "categoryLabel": "UNION RULES",
      "date": "02 Jan 2027",
      "author": "Beryl Oxtaby",
      "docControl": {
        "versionPin": {
          "pinId": "d04-p01",
          "contextLabel": "Rules · Edition",
          "text": "Forty-first edition, January 2027"
        },
        "ownerPin": {
          "pinId": "d04-p02",
          "contextLabel": "Rules · Keeper",
          "text": "The Union Secretary, Stafford"
        },
        "reviewCyclePin": {
          "pinId": "d04-p03",
          "contextLabel": "Rules · Review",
          "text": "Read aloud every January. Objections are taken after tea."
        },
        "classificationPin": {
          "pinId": "d04-p04",
          "contextLabel": "Rules · Who may read",
          "text": "All members"
        }
      },
      "sections": [
        {
          "number": "3",
          "heading": "Marking",
          "clauses": [
            {
              "pinId": "d04-p05",
              "contextLabel": "Rules · Rule 14",
              "text": "At marking, each bird is given a numbered rubber ring on one leg. It is put on by a member who does not own her. The crate is then sealed, and nothing is added to a bird after that."
            },
            {
              "pinId": "d04-p06",
              "contextLabel": "Rules · Rule 15",
              "text": "Two members sign for every bird: one who marks and one who checks."
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "Rules · Rule 17",
              "text": "If the convoyer holds a bird back at the race point, he writes down her metal ring number and brings her home."
            }
          ]
        },
        {
          "number": "4",
          "heading": "Clocks",
          "clauses": [
            {
              "pinId": "d04-p08",
              "contextLabel": "Rules · Rule 21",
              "text": "The clock-setter sets every clock to the pips, seals it, and writes the seal number in the book."
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "Rules · Rule 22",
              "text": "When a bird comes home, the member takes off the rubber ring, puts it in the thimble and drops the thimble in the clock. The clock prints the time when the thimble drops."
            },
            {
              "pinId": "d04-p10",
              "contextLabel": "Rules · Rule 23",
              "text": "A clock found fast or slow at the check is put right in proportion. Multiply the error by the time from setting to arrival, and divide by the time from setting to check."
            }
          ]
        },
        {
          "number": "5",
          "heading": "Distance and result",
          "clauses": [
            {
              "pinId": "d04-p11",
              "contextLabel": "Rules · Rule 27",
              "text": "The Distance Officer measures from the race point to the trap of the loft, to the yard. A member who moves a loft is measured again."
            },
            {
              "pinId": "d04-p12",
              "contextLabel": "Rules · Rule 31",
              "text": "When birds are timed on the day after liberation, the hours of darkness are taken out of the flying time. They run from half an hour after sunset to half an hour before sunrise at the Union’s office in Stafford, and they are the same for every loft."
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "Rules · Rule 32",
              "text": "Velocity is the distance in yards divided by the flying time in minutes. There are 1,760 yards in a mile. The highest velocity wins. Any member may check a result by working the sum backwards."
            }
          ]
        },
        {
          "number": "6",
          "heading": "After the race",
          "clauses": [
            {
              "pinId": "d04-p14",
              "contextLabel": "Rules · Rule 36",
              "text": "The member who wins shows the bird, with her metal ring, to an officer of the Union within seven days."
            },
            {
              "pinId": "d04-p15",
              "contextLabel": "Rules · Rule 38",
              "text": "An objection must be made in writing within 28 days. It must not be made at a funeral."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d04-p16",
          "contextLabel": "Rules · Revision note",
          "text": "The last sentence of Rule 38 was added in 1996."
        }
      ]
    },
    {
      "id": "doc-05",
      "kind": "notes",
      "code": "RPT-05",
      "title": "Alight: Two Races, Side by Side",
      "subtitle": "Trial report to the committee",
      "categoryLabel": "TRIAL REPORT",
      "date": "21 May 2027",
      "author": "Nikhil Deshmane",
      "meetingLocation": "Newark",
      "attendeesPin": {
        "pinId": "d05-p01",
        "contextLabel": "Report · Who took part",
        "text": "Twenty-four lofts, chosen by the Union, from Kent to Northumberland. The same lofts flew in both trials."
      },
      "agendaItems": [
        {
          "heading": "The Gascon, July 2026",
          "entries": [
            {
              "pinId": "d05-p02",
              "contextLabel": "Report · Pad and clock",
              "text": "At all 24 lofts the pad and the sealed clock agreed. The pad was earlier by 9 to 15 seconds, which is how long it takes to get a rubber ring off a tired pigeon."
            },
            {
              "pinId": "d05-p03",
              "contextLabel": "Report · The order",
              "text": "Our result and the Union’s have the same first eight lofts. Only the first two change places. We put this down to the Union’s result being worked out by hand."
            },
            {
              "pinId": "d05-p04",
              "contextLabel": "Report · The speed",
              "text": "Our result was ready eleven minutes after the close."
            }
          ]
        },
        {
          "heading": "Courcy-le-Vent, May 2027",
          "entries": [
            {
              "pinId": "d05-p05",
              "contextLabel": "Report · Birds home",
              "text": "The trial lofts sent 96 birds. We recorded 89 home by the close. The other seven were lost on the way, which is about usual for a race across the Channel."
            },
            {
              "pinId": "d05-p06",
              "contextLabel": "Report · The winner",
              "text": "The first bird was from the loft of Mr C. Ackersley, by a wide margin."
            },
            {
              "pinId": "d05-p07",
              "contextLabel": "Report · Units",
              "text": "We used our Series 2 units and rings, which are lighter and cost less."
            }
          ]
        },
        {
          "heading": "What members told us",
          "entries": [
            {
              "pinId": "d05-p08",
              "contextLabel": "Report · Comment one",
              "text": "“I have not slept so well on a race night since I was married.”"
            },
            {
              "pinId": "d05-p09",
              "contextLabel": "Report · Comment two",
              "text": "“It is very clever and I do not like it.”"
            },
            {
              "pinId": "d05-p10",
              "contextLabel": "Report · Comment three",
              "text": "“Where do I put the thimble?”"
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-p11",
          "contextLabel": "Report · Next step",
          "text": "Thistlewick is ready to time the whole Gascon, about 2,300 birds, on 2 July."
        }
      ]
    },
    {
      "id": "doc-06",
      "kind": "register",
      "code": "RES-06",
      "title": "Alight Result: The Gascon, 2026",
      "subtitle": "First eight of the trial lofts",
      "categoryLabel": "TRIAL RESULT",
      "date": "06 Jul 2026",
      "author": "Thistlewick Timing Ltd",
      "headerNotePin": {
        "pinId": "d06-p01",
        "contextLabel": "Alight 2026 · Heading",
        "text": "Released at 06:30 on Friday 3 July 2026. All eight were timed on Saturday 4 July. Darkness has been taken off. Velocity is in yards per minute. Distances are the Union’s own."
      },
      "columns": [
        "Place",
        "Loft",
        "Timed",
        "Distance",
        "Velocity"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Alight 2026 · Row 1 · Place",
              "text": "1"
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Alight 2026 · Row 1 · Loft",
              "text": "C. Ackersley, Fenny Wickthorpe"
            },
            {
              "pinId": "d06-p04",
              "contextLabel": "Alight 2026 · Row 1 · Timed",
              "text": "06:52:31"
            },
            {
              "pinId": "d06-p05",
              "contextLabel": "Alight 2026 · Row 1 · Distance",
              "text": "644 mi 29 yd"
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Alight 2026 · Row 1 · Velocity",
              "text": "1128.4"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d06-p07",
              "contextLabel": "Alight 2026 · Row 2 · Place",
              "text": "2"
            },
            {
              "pinId": "d06-p08",
              "contextLabel": "Alight 2026 · Row 2 · Loft",
              "text": "Mrs M. Thirlaway, Harrowgill"
            },
            {
              "pinId": "d06-p09",
              "contextLabel": "Alight 2026 · Row 2 · Timed",
              "text": "10:12:35"
            },
            {
              "pinId": "d06-p10",
              "contextLabel": "Alight 2026 · Row 2 · Distance",
              "text": "765 mi 429 yd"
            },
            {
              "pinId": "d06-p11",
              "contextLabel": "Alight 2026 · Row 2 · Velocity",
              "text": "1118.1"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d06-p12",
              "contextLabel": "Alight 2026 · Row 3 · Place",
              "text": "3"
            },
            {
              "pinId": "d06-p13",
              "contextLabel": "Alight 2026 · Row 3 · Loft",
              "text": "D. Rennison, Eldonhope"
            },
            {
              "pinId": "d06-p14",
              "contextLabel": "Alight 2026 · Row 3 · Timed",
              "text": "11:42:21"
            },
            {
              "pinId": "d06-p15",
              "contextLabel": "Alight 2026 · Row 3 · Distance",
              "text": "802 mi 50 yd"
            },
            {
              "pinId": "d06-p16",
              "contextLabel": "Alight 2026 · Row 3 · Velocity",
              "text": "1090.6"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d06-p17",
              "contextLabel": "Alight 2026 · Row 4 · Place",
              "text": "4"
            },
            {
              "pinId": "d06-p18",
              "contextLabel": "Alight 2026 · Row 4 · Loft",
              "text": "S. Rahimzad, Thornshaw"
            },
            {
              "pinId": "d06-p19",
              "contextLabel": "Alight 2026 · Row 4 · Timed",
              "text": "09:17:06"
            },
            {
              "pinId": "d06-p20",
              "contextLabel": "Alight 2026 · Row 4 · Distance",
              "text": "709 mi 546 yd"
            },
            {
              "pinId": "d06-p21",
              "contextLabel": "Alight 2026 · Row 4 · Velocity",
              "text": "1086.4"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d06-p22",
              "contextLabel": "Alight 2026 · Row 5 · Place",
              "text": "5"
            },
            {
              "pinId": "d06-p23",
              "contextLabel": "Alight 2026 · Row 5 · Loft",
              "text": "N. Skelhorn, Cawdale Bridge"
            },
            {
              "pinId": "d06-p24",
              "contextLabel": "Alight 2026 · Row 5 · Timed",
              "text": "08:08:30"
            },
            {
              "pinId": "d06-p25",
              "contextLabel": "Alight 2026 · Row 5 · Distance",
              "text": "664 mi 869 yd"
            },
            {
              "pinId": "d06-p26",
              "contextLabel": "Alight 2026 · Row 5 · Velocity",
              "text": "1082.4"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d06-p27",
              "contextLabel": "Alight 2026 · Row 6 · Place",
              "text": "6"
            },
            {
              "pinId": "d06-p28",
              "contextLabel": "Alight 2026 · Row 6 · Loft",
              "text": "A. Skelhorn, Cawdale Bridge"
            },
            {
              "pinId": "d06-p29",
              "contextLabel": "Alight 2026 · Row 6 · Timed",
              "text": "08:16:46"
            },
            {
              "pinId": "d06-p30",
              "contextLabel": "Alight 2026 · Row 6 · Distance",
              "text": "665 mi 248 yd"
            },
            {
              "pinId": "d06-p31",
              "contextLabel": "Alight 2026 · Row 6 · Velocity",
              "text": "1075.2"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d06-p32",
              "contextLabel": "Alight 2026 · Row 7 · Place",
              "text": "7"
            },
            {
              "pinId": "d06-p33",
              "contextLabel": "Alight 2026 · Row 7 · Loft",
              "text": "Fr T. Moynagh, Much Cleedon"
            },
            {
              "pinId": "d06-p34",
              "contextLabel": "Alight 2026 · Row 7 · Timed",
              "text": "07:29:30"
            },
            {
              "pinId": "d06-p35",
              "contextLabel": "Alight 2026 · Row 7 · Distance",
              "text": "628 mi 1530 yd"
            },
            {
              "pinId": "d06-p36",
              "contextLabel": "Alight 2026 · Row 7 · Velocity",
              "text": "1062.7"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d06-p37",
              "contextLabel": "Alight 2026 · Row 8 · Place",
              "text": "8"
            },
            {
              "pinId": "d06-p38",
              "contextLabel": "Alight 2026 · Row 8 · Loft",
              "text": "Tunnard & Son, Hopwell Green"
            },
            {
              "pinId": "d06-p39",
              "contextLabel": "Alight 2026 · Row 8 · Timed",
              "text": "04:53:38"
            },
            {
              "pinId": "d06-p40",
              "contextLabel": "Alight 2026 · Row 8 · Distance",
              "text": "518 mi 362 yd"
            },
            {
              "pinId": "d06-p41",
              "contextLabel": "Alight 2026 · Row 8 · Velocity",
              "text": "1029.8"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "email",
      "code": "POST-07",
      "title": "Letters to the Secretary",
      "subtitle": "May and June 2027",
      "categoryLabel": "MEMBERS’ POST",
      "date": "03 Jun 2027",
      "author": "Beryl Oxtaby",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Arthur Skelhorn, 14 Tenter Row (front door)",
          "to": "Beryl Oxtaby",
          "sentAt": "22 May 2027",
          "subject": "Written at the kitchen table",
          "headerPin": {
            "pinId": "d07-p01",
            "contextLabel": "Post · Skelhorn front door, heading",
            "text": "From Arthur Skelhorn, 14 Tenter Row (front door), Cawdale Bridge, 22 May 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p02",
              "contextLabel": "Post · Skelhorn front door, the result",
              "text": "Dear Beryl, I see from the computer that my brother beat me from Courcy by 1.9 yards a minute. I have been beaten by better birds than his but never by so little, and he has had his cap on indoors ever since."
            },
            {
              "pinId": "d07-p03",
              "contextLabel": "Post · Skelhorn front door, the house",
              "text": "You know how we are placed. Mother left the house to both of us in 1989 and neither would sell. He has the back door and I have the front. We take turns with this table. My birds are up behind the chapel and his are down by the canal, and I would thank you to keep it that way in the paperwork."
            },
            {
              "pinId": "d07-p04",
              "contextLabel": "Post · Skelhorn front door, the request",
              "text": "I do not say it is wrong. I say look at it. He gets the table at six so I will stop here."
            }
          ],
          "signature": "Arthur"
        },
        {
          "messageId": "m-02",
          "from": "Norman Skelhorn, 14 Tenter Row (back door)",
          "to": "Beryl Oxtaby",
          "sentAt": "22 May 2027",
          "subject": "If my brother has written",
          "headerPin": {
            "pinId": "d07-p05",
            "contextLabel": "Post · Skelhorn back door, heading",
            "text": "From Norman Skelhorn, 14 Tenter Row (back door), Cawdale Bridge, 22 May 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p06",
              "contextLabel": "Post · Skelhorn back door, the note",
              "text": "Dear Beryl, if my brother has written, the answer is no. It was a fair win. Please tell him his soup is on the stove, as I cannot."
            }
          ],
          "signature": "N. Skelhorn"
        },
        {
          "messageId": "m-03",
          "from": "Hubert Wragby, Life Member",
          "to": "Beryl Oxtaby",
          "sentAt": "31 May 2027",
          "subject": "Two matters of honour",
          "headerPin": {
            "pinId": "d07-p07",
            "contextLabel": "Post · Wragby, heading",
            "text": "From Hubert Wragby, Life Member, 31 May 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p08",
              "contextLabel": "Post · Wragby on Courcy",
              "text": "Madam, first. Ackersley’s hen flew from Courcy 160 yards a minute faster than any other bird in the race. Rule 36 says that a winner is shown within seven days. It is now sixteen. Where is the bird? His daughter works for the people who made the machine. I say no more."
            },
            {
              "pinId": "d07-p09",
              "contextLabel": "Post · Wragby on the Gascon",
              "text": "Secondly. The computer says that Mrs Thirlaway did not win last year. Corderoy set her clock, sealed her clock and checked her clock, and the whole of Harrowgill knows that he has been fond of her since 1971. I say no more about that either."
            },
            {
              "pinId": "d07-p10",
              "contextLabel": "Post · Wragby on the lorry",
              "text": "Thirdly, a friend of mine saw our lorry standing at a French farm for four hours on the way back from Courcy. I was told there were birds aboard."
            }
          ],
          "signature": "H. Wragby"
        },
        {
          "messageId": "m-04",
          "from": "Fr T. Moynagh, Much Cleedon",
          "to": "Beryl Oxtaby",
          "sentAt": "3 June 2027",
          "subject": "The marking-night sandwiches",
          "headerPin": {
            "pinId": "d07-p11",
            "contextLabel": "Post · Moynagh, heading",
            "text": "From Fr T. Moynagh, Much Cleedon, 3 June 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p12",
              "contextLabel": "Post · Moynagh on sandwiches",
              "text": "Dear Beryl, may we go back to egg? I have prayed about the fish paste and I am not getting anywhere."
            }
          ],
          "signature": "T. Moynagh"
        }
      ]
    },
    {
      "id": "doc-08",
      "kind": "orgchart",
      "code": "WHO-08",
      "title": "Who Does What",
      "subtitle": "The Union and Thistlewick",
      "categoryLabel": "PEOPLE",
      "date": "04 Jun 2027",
      "author": "Beryl Oxtaby",
      "entityHeaderPin": {
        "pinId": "d08-p01",
        "contextLabel": "People · Heading",
        "text": "Who does what in the Gascon. Two organisations, seven people."
      },
      "nodes": [
        {
          "id": "n-01",
          "pinId": "d08-p02",
          "contextLabel": "People · The Union",
          "roleTitle": "Union Secretary",
          "holderName": "Beryl Oxtaby",
          "department": "Stafford",
          "meta": "Since 2005. Holds the keys and the peace",
          "tier": 0
        },
        {
          "id": "n-02",
          "pinId": "d08-p03",
          "contextLabel": "People · Clocks",
          "roleTitle": "Clock-setter",
          "holderName": "Ambrose Corderoy",
          "department": "Harrowgill",
          "meta": "Since 1983. Sets and checks the clocks for the north, and the leading clocks for everybody",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-03",
          "pinId": "d08-p04",
          "contextLabel": "People · Distances",
          "roleTitle": "Distance Officer and newsletter editor",
          "holderName": "Lettice Fairbrass",
          "department": "Ludlow",
          "meta": "Since 1979. Taught geography. Not on speaking terms with the clock-setter",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-04",
          "pinId": "d08-p05",
          "contextLabel": "People · The lorry",
          "roleTitle": "Convoyer",
          "holderName": "Denzil Pellymounter",
          "department": "Stafford",
          "meta": "Since 2001. Drove with Wilf Thirlaway until Wilf’s knees went",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-05",
          "pinId": "d08-p06",
          "contextLabel": "People · Thistlewick",
          "roleTitle": "Founder",
          "holderName": "Nikhil Deshmane",
          "department": "Newark",
          "meta": "Started the firm in 2022 after his uncle’s clock stopped in a race",
          "tier": 0
        },
        {
          "id": "n-06",
          "pinId": "d08-p07",
          "contextLabel": "People · Field work",
          "roleTitle": "Field Technician",
          "holderName": "Josie Ackersley",
          "department": "Newark",
          "meta": "Fits and mends everything outside the office. Daughter of C. Ackersley",
          "parentId": "n-05",
          "tier": 1
        },
        {
          "id": "n-07",
          "pinId": "d08-p08",
          "contextLabel": "People · Workshop",
          "roleTitle": "Workshop Manager",
          "holderName": "Owen Tredgild",
          "department": "Newark",
          "meta": "Buys the rings and builds the units",
          "parentId": "n-05",
          "tier": 1
        }
      ],
      "footnotes": [
        {
          "pinId": "d08-p09",
          "contextLabel": "People · Note on silence",
          "text": "Miss Fairbrass measured Mr Corderoy’s loft again in 1994 and found it forty yards nearer to France than he had always said. He lost the Gascon by it. They pass notes through me."
        },
        {
          "pinId": "d08-p10",
          "contextLabel": "People · Note on the Ackersleys",
          "text": "Clem and Josie have not spoken since she took the job in 2024. She was to have had the loft."
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "notes",
      "code": "NEWS-09",
      "title": "The Weathervane",
      "subtitle": "The Union’s newsletter, number 5 of 2027",
      "categoryLabel": "NEWSLETTER",
      "date": "28 May 2027",
      "author": "Lettice Fairbrass",
      "meetingLocation": "Posted from Ludlow",
      "attendeesPin": {
        "pinId": "d09-p01",
        "contextLabel": "Newsletter · Masthead",
        "text": "Edited by Miss L. Fairbrass. The old result books are back from copying. Whoever put the feather back in 1953 has put it on the right page."
      },
      "agendaItems": [
        {
          "heading": "From the editor",
          "entries": [
            {
              "pinId": "d09-p02",
              "contextLabel": "Newsletter · The missing result",
              "text": "There is no Courcy result in this number. It has been out on the computer for twelve days, but I have been asked to wait for a letter before I print it. I have printed every result since 1979 and this is the first time that I have had to wait for a letter."
            }
          ]
        },
        {
          "heading": "Notes for novices: sitting",
          "entries": [
            {
              "pinId": "d09-p03",
              "contextLabel": "Newsletter · Sitting birds",
              "text": "A pair share their eggs. The cock sits from about ten in the morning until about four in the afternoon, and the hen has the rest, including all night. They are very exact. If one of them is away the other sits on alone, hardly eats, and there is no changing over. Eighteen days from the second egg you will hear tapping. Mrs Thirlaway has fifty years of this in the loft diary, if you ask her nicely."
            }
          ]
        },
        {
          "heading": "Rings round the race point",
          "entries": [
            {
              "pinId": "d09-p04",
              "contextLabel": "Newsletter · Miss Fairbrass on circles",
              "text": "A new member asks how a distance works. Put the point of your compasses on the race point and draw a circle. The loft is somewhere on it. That tells you very little, as the circle goes through several counties. Draw a second circle from a second race point and the two cross in only two places. One of them is generally in the sea or halfway up a Welsh mountain. I once returned a lost loft-book to its owner that way."
            }
          ]
        },
        {
          "heading": "Hawks",
          "entries": [
            {
              "pinId": "d09-p05",
              "contextLabel": "Newsletter · Mr Rennison’s hawk",
              "text": "Mr Rennison has lost another bird to the falcon on Eldonhope crag. He writes that she has a view, two chicks and no rent to pay."
            }
          ]
        },
        {
          "heading": "Notices",
          "entries": [
            {
              "pinId": "d09-p06",
              "contextLabel": "Newsletter · Clocks",
              "text": "Clocks: 344 of our 1,140 members have handed theirs in for Thistlewick to collect. If you wrote KEEP on your form, Mr Corderoy has seen it."
            },
            {
              "pinId": "d09-p07",
              "contextLabel": "Newsletter · Loft thieves",
              "text": "Eleven birds were taken from Mr Tunnard’s loft at Hopwell Green in the night of 9 April. The loft cannot be seen from any road. The thieves came over the fields and took the best ones."
            },
            {
              "pinId": "d09-p08",
              "contextLabel": "Newsletter · Small ad",
              "text": "WANTED: a home for a good-natured cock who will not race. He prefers to walk."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d09-p09",
          "contextLabel": "Newsletter · Next number",
          "text": "The next number comes out after the Gascon, with a piece on why July nights grow longer as you go south. Copy to me by 9 July, in ink."
        }
      ]
    },
    {
      "id": "doc-10",
      "kind": "policy",
      "code": "CON-10",
      "title": "Contract for the Alight Service: Draft for Signature",
      "subtitle": "Main clauses",
      "categoryLabel": "SUPPLIER CONTRACT",
      "date": "26 May 2027",
      "author": "Thistlewick Timing Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d10-p01",
          "contextLabel": "Contract · Version",
          "text": "Draft 3, for signature on 11 June 2027"
        },
        "ownerPin": {
          "pinId": "d10-p02",
          "contextLabel": "Contract · Parties",
          "text": "The Royal Weathervane Homing Union and Thistlewick Timing Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d10-p03",
          "contextLabel": "Contract · Term",
          "text": "Three years from signature. £61,500 in all."
        },
        "classificationPin": {
          "pinId": "d10-p04",
          "contextLabel": "Contract · Status",
          "text": "Confidential to the parties"
        }
      },
      "sections": [
        {
          "number": "2",
          "heading": "The service",
          "clauses": [
            {
              "pinId": "d10-p05",
              "contextLabel": "Contract · Clause 2.1",
              "text": "Thistlewick supplies rings, pads and loft units, and publishes a result for every race on the Union’s calendar."
            },
            {
              "pinId": "d10-p06",
              "contextLabel": "Contract · Clause 2.3",
              "text": "From signature, Alight is the only means of timing used in the Union’s races."
            }
          ]
        },
        {
          "number": "4",
          "heading": "Ownership",
          "clauses": [
            {
              "pinId": "d10-p07",
              "contextLabel": "Contract · Clause 4.1",
              "text": "“Race Records” means ring numbers and arrival times. Title to Race Records remains with the Union."
            },
            {
              "pinId": "d10-p08",
              "contextLabel": "Contract · Clause 4.2",
              "text": "“Results” means all data derived from Race Records of any year, including velocities, places and averages. All rights in Results vest in the Rights Holder specified in Schedule 3."
            },
            {
              "pinId": "d10-p09",
              "contextLabel": "Contract · Clause 4.3",
              "text": "Thistlewick shall provide Schedule 3 on request."
            }
          ]
        },
        {
          "number": "6",
          "heading": "Old clocks",
          "clauses": [
            {
              "pinId": "d10-p10",
              "contextLabel": "Contract · Clause 6.1",
              "text": "Thistlewick shall pay £15 per clock surrendered by a member."
            },
            {
              "pinId": "d10-p11",
              "contextLabel": "Contract · Clause 6.2",
              "text": "Surrender is optional."
            }
          ]
        },
        {
          "number": "8",
          "heading": "Leaving",
          "clauses": [
            {
              "pinId": "d10-p12",
              "contextLabel": "Contract · Clause 8.1",
              "text": "Either party may terminate at the end of a season on 90 days’ notice."
            },
            {
              "pinId": "d10-p13",
              "contextLabel": "Contract · Clause 8.2",
              "text": "On termination Thistlewick shall supply the Union with its Race Records in spreadsheet format at no charge."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d10-p14",
          "contextLabel": "Contract · Drafting note",
          "text": "Draft 3 incorporates a typographical correction to clause 2."
        }
      ]
    },
    {
      "id": "doc-11",
      "kind": "register",
      "code": "RES-11",
      "title": "Union Result by the Clocks: The Gascon, 2026",
      "subtitle": "Worked by hand, first eight of the trial lofts",
      "categoryLabel": "UNION RESULT",
      "date": "10 Jul 2026",
      "author": "Beryl Oxtaby",
      "headerNotePin": {
        "pinId": "d11-p01",
        "contextLabel": "Union 2026 · Heading",
        "text": "Released at 06:30 on Friday 3 July 2026. All timed on Saturday 4 July. Clock times are as put right by Mr Corderoy. Darkness is taken off under Rule 31. Worked twice, by two people, on different days."
      },
      "columns": [
        "Place",
        "Loft",
        "Clock time",
        "Distance",
        "Velocity"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d11-p02",
              "contextLabel": "Union 2026 · Row 1 · Place",
              "text": "1"
            },
            {
              "pinId": "d11-p03",
              "contextLabel": "Union 2026 · Row 1 · Loft",
              "text": "Mrs M. Thirlaway, Harrowgill"
            },
            {
              "pinId": "d11-p04",
              "contextLabel": "Union 2026 · Row 1 · Clock time",
              "text": "10:12:46"
            },
            {
              "pinId": "d11-p05",
              "contextLabel": "Union 2026 · Row 1 · Distance",
              "text": "765 mi 429 yd"
            },
            {
              "pinId": "d11-p06",
              "contextLabel": "Union 2026 · Row 1 · Velocity",
              "text": "1045.1"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d11-p07",
              "contextLabel": "Union 2026 · Row 2 · Place",
              "text": "2"
            },
            {
              "pinId": "d11-p08",
              "contextLabel": "Union 2026 · Row 2 · Loft",
              "text": "C. Ackersley, Fenny Wickthorpe"
            },
            {
              "pinId": "d11-p09",
              "contextLabel": "Union 2026 · Row 2 · Clock time",
              "text": "06:52:40"
            },
            {
              "pinId": "d11-p10",
              "contextLabel": "Union 2026 · Row 2 · Distance",
              "text": "644 mi 29 yd"
            },
            {
              "pinId": "d11-p11",
              "contextLabel": "Union 2026 · Row 2 · Velocity",
              "text": "1041.2"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d11-p12",
              "contextLabel": "Union 2026 · Row 3 · Place",
              "text": "3"
            },
            {
              "pinId": "d11-p13",
              "contextLabel": "Union 2026 · Row 3 · Loft",
              "text": "D. Rennison, Eldonhope"
            },
            {
              "pinId": "d11-p14",
              "contextLabel": "Union 2026 · Row 3 · Clock time",
              "text": "11:42:34"
            },
            {
              "pinId": "d11-p15",
              "contextLabel": "Union 2026 · Row 3 · Distance",
              "text": "802 mi 50 yd"
            },
            {
              "pinId": "d11-p16",
              "contextLabel": "Union 2026 · Row 3 · Velocity",
              "text": "1023.9"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d11-p17",
              "contextLabel": "Union 2026 · Row 4 · Place",
              "text": "4"
            },
            {
              "pinId": "d11-p18",
              "contextLabel": "Union 2026 · Row 4 · Loft",
              "text": "S. Rahimzad, Thornshaw"
            },
            {
              "pinId": "d11-p19",
              "contextLabel": "Union 2026 · Row 4 · Clock time",
              "text": "09:17:18"
            },
            {
              "pinId": "d11-p20",
              "contextLabel": "Union 2026 · Row 4 · Distance",
              "text": "709 mi 546 yd"
            },
            {
              "pinId": "d11-p21",
              "contextLabel": "Union 2026 · Row 4 · Velocity",
              "text": "1012.2"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d11-p22",
              "contextLabel": "Union 2026 · Row 5 · Place",
              "text": "5"
            },
            {
              "pinId": "d11-p23",
              "contextLabel": "Union 2026 · Row 5 · Loft",
              "text": "N. Skelhorn, Cawdale Bridge"
            },
            {
              "pinId": "d11-p24",
              "contextLabel": "Union 2026 · Row 5 · Clock time",
              "text": "08:08:40"
            },
            {
              "pinId": "d11-p25",
              "contextLabel": "Union 2026 · Row 5 · Distance",
              "text": "664 mi 869 yd"
            },
            {
              "pinId": "d11-p26",
              "contextLabel": "Union 2026 · Row 5 · Velocity",
              "text": "1004.2"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d11-p27",
              "contextLabel": "Union 2026 · Row 6 · Place",
              "text": "6"
            },
            {
              "pinId": "d11-p28",
              "contextLabel": "Union 2026 · Row 6 · Loft",
              "text": "A. Skelhorn, Cawdale Bridge"
            },
            {
              "pinId": "d11-p29",
              "contextLabel": "Union 2026 · Row 6 · Clock time",
              "text": "08:17:01"
            },
            {
              "pinId": "d11-p30",
              "contextLabel": "Union 2026 · Row 6 · Distance",
              "text": "665 mi 248 yd"
            },
            {
              "pinId": "d11-p31",
              "contextLabel": "Union 2026 · Row 6 · Velocity",
              "text": "998.0"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d11-p32",
              "contextLabel": "Union 2026 · Row 7 · Place",
              "text": "7"
            },
            {
              "pinId": "d11-p33",
              "contextLabel": "Union 2026 · Row 7 · Loft",
              "text": "Fr T. Moynagh, Much Cleedon"
            },
            {
              "pinId": "d11-p34",
              "contextLabel": "Union 2026 · Row 7 · Clock time",
              "text": "07:29:44"
            },
            {
              "pinId": "d11-p35",
              "contextLabel": "Union 2026 · Row 7 · Distance",
              "text": "628 mi 1530 yd"
            },
            {
              "pinId": "d11-p36",
              "contextLabel": "Union 2026 · Row 7 · Velocity",
              "text": "983.2"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d11-p37",
              "contextLabel": "Union 2026 · Row 8 · Place",
              "text": "8"
            },
            {
              "pinId": "d11-p38",
              "contextLabel": "Union 2026 · Row 8 · Loft",
              "text": "Tunnard & Son, Hopwell Green"
            },
            {
              "pinId": "d11-p39",
              "contextLabel": "Union 2026 · Row 8 · Clock time",
              "text": "04:53:50"
            },
            {
              "pinId": "d11-p40",
              "contextLabel": "Union 2026 · Row 8 · Distance",
              "text": "518 mi 362 yd"
            },
            {
              "pinId": "d11-p41",
              "contextLabel": "Union 2026 · Row 8 · Velocity",
              "text": "940.4"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "notes",
      "code": "LIB-12",
      "title": "Liberation Sheets",
      "subtitle": "The Gascon 2026 and Courcy-le-Vent 2027",
      "categoryLabel": "LIBERATION SHEET",
      "date": "17 May 2027",
      "author": "Denzil Pellymounter and Beryl Oxtaby",
      "meetingLocation": "Race points in France",
      "attendeesPin": {
        "pinId": "d12-p01",
        "contextLabel": "Liberation · Heading",
        "text": "Written at the race point by the convoyer and finished at Stafford by the Secretary. All times are British Summer Time."
      },
      "agendaItems": [
        {
          "heading": "Castelnau-Briquet, Friday 3 July 2026",
          "entries": [
            {
              "pinId": "d12-p02",
              "contextLabel": "Liberation · Gascon release",
              "text": "2,284 birds up at 06:30. Mist in the valley until six, so we waited. They went round once and away north."
            },
            {
              "pinId": "d12-p03",
              "contextLabel": "Liberation · Gascon weather",
              "text": "Wind north-east, light. It was in their faces from the Loire upwards. Clear night, no moon to speak of until late."
            },
            {
              "pinId": "d12-p04",
              "contextLabel": "Liberation · Gascon darkness",
              "text": "Hours of darkness for Rule 31, from the almanac for Stafford: 22:06 on 3 July to 04:20 on 4 July."
            },
            {
              "pinId": "d12-p05",
              "contextLabel": "Liberation · Gascon last bird",
              "text": "Race closed on Monday 6 July at 20:00. A hen came in at Eldonhope on the Wednesday, walking."
            }
          ]
        },
        {
          "heading": "Courcy-le-Vent, Saturday 15 May 2027",
          "entries": [
            {
              "pinId": "d12-p06",
              "contextLabel": "Liberation · Courcy release",
              "text": "1,309 birds up at 06:00. Dry, good light, cows lying down."
            },
            {
              "pinId": "d12-p07",
              "contextLabel": "Liberation · Courcy weather",
              "text": "Wind south-west, light, all the way to the Humber. A good day to be a pigeon."
            },
            {
              "pinId": "d12-p08",
              "contextLabel": "Liberation · Courcy darkness",
              "text": "All prize birds were timed on the day, so no darkness is taken off."
            },
            {
              "pinId": "d12-p09",
              "contextLabel": "Liberation · Courcy last bird",
              "text": "Race closed on Sunday 16 May at 16:00."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d12-p10",
          "contextLabel": "Liberation · To do",
          "text": "D.P. to bring back the good torch."
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "register",
      "code": "RES-13",
      "title": "Alight Result: Courcy-le-Vent, 2027",
      "subtitle": "Trial lofts: leading birds, and rings not recorded",
      "categoryLabel": "RACE RESULT",
      "date": "16 May 2027",
      "author": "Thistlewick Timing Ltd",
      "headerNotePin": {
        "pinId": "d13-p01",
        "contextLabel": "Courcy · Heading",
        "text": "Released at 06:00 on Saturday 15 May 2027. Closed at 16:00 on Sunday 16 May. 96 rings sent, 89 recorded home, 7 not recorded. The leading nine and the seven are listed."
      },
      "columns": [
        "Place",
        "Ring",
        "Loft",
        "Timed",
        "Distance",
        "Velocity"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Courcy · Row 01 · Place",
              "text": "1"
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Courcy · Row 01 · Ring",
              "text": "E-0118-04"
            },
            {
              "pinId": "d13-p04",
              "contextLabel": "Courcy · Row 01 · Loft",
              "text": "C. Ackersley, Fenny Wickthorpe"
            },
            {
              "pinId": "d13-p05",
              "contextLabel": "Courcy · Row 01 · Timed",
              "text": "10:41:07"
            },
            {
              "pinId": "d13-p06",
              "contextLabel": "Courcy · Row 01 · Distance",
              "text": "255 mi 197 yd"
            },
            {
              "pinId": "d13-p07",
              "contextLabel": "Courcy · Row 01 · Velocity",
              "text": "1597.2"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d13-p08",
              "contextLabel": "Courcy · Row 02 · Place",
              "text": "2"
            },
            {
              "pinId": "d13-p09",
              "contextLabel": "Courcy · Row 02 · Ring",
              "text": "E-0131-02"
            },
            {
              "pinId": "d13-p10",
              "contextLabel": "Courcy · Row 02 · Loft",
              "text": "S. Rahimzad, Thornshaw"
            },
            {
              "pinId": "d13-p11",
              "contextLabel": "Courcy · Row 02 · Timed",
              "text": "12:26:06"
            },
            {
              "pinId": "d13-p12",
              "contextLabel": "Courcy · Row 02 · Distance",
              "text": "315 mi 454 yd"
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Courcy · Row 02 · Velocity",
              "text": "1437.1"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d13-p14",
              "contextLabel": "Courcy · Row 03 · Place",
              "text": "3"
            },
            {
              "pinId": "d13-p15",
              "contextLabel": "Courcy · Row 03 · Ring",
              "text": "E-0107-03"
            },
            {
              "pinId": "d13-p16",
              "contextLabel": "Courcy · Row 03 · Loft",
              "text": "Mrs M. Thirlaway, Harrowgill"
            },
            {
              "pinId": "d13-p17",
              "contextLabel": "Courcy · Row 03 · Timed",
              "text": "13:34:10"
            },
            {
              "pinId": "d13-p18",
              "contextLabel": "Courcy · Row 03 · Distance",
              "text": "370 mi 482 yd"
            },
            {
              "pinId": "d13-p19",
              "contextLabel": "Courcy · Row 03 · Velocity",
              "text": "1434.9"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d13-p20",
              "contextLabel": "Courcy · Row 04 · Place",
              "text": "4"
            },
            {
              "pinId": "d13-p21",
              "contextLabel": "Courcy · Row 04 · Ring",
              "text": "E-0126-01"
            },
            {
              "pinId": "d13-p22",
              "contextLabel": "Courcy · Row 04 · Loft",
              "text": "D. Rennison, Eldonhope"
            },
            {
              "pinId": "d13-p23",
              "contextLabel": "Courcy · Row 04 · Timed",
              "text": "14:22:30"
            },
            {
              "pinId": "d13-p24",
              "contextLabel": "Courcy · Row 04 · Distance",
              "text": "408 mi 1007 yd"
            },
            {
              "pinId": "d13-p25",
              "contextLabel": "Courcy · Row 04 · Velocity",
              "text": "1431.0"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d13-p26",
              "contextLabel": "Courcy · Row 05 · Place",
              "text": "5"
            },
            {
              "pinId": "d13-p27",
              "contextLabel": "Courcy · Row 05 · Ring",
              "text": "E-0118-01"
            },
            {
              "pinId": "d13-p28",
              "contextLabel": "Courcy · Row 05 · Loft",
              "text": "C. Ackersley, Fenny Wickthorpe"
            },
            {
              "pinId": "d13-p29",
              "contextLabel": "Courcy · Row 05 · Timed",
              "text": "11:18:54"
            },
            {
              "pinId": "d13-p30",
              "contextLabel": "Courcy · Row 05 · Distance",
              "text": "255 mi 197 yd"
            },
            {
              "pinId": "d13-p31",
              "contextLabel": "Courcy · Row 05 · Velocity",
              "text": "1408.0"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d13-p32",
              "contextLabel": "Courcy · Row 06 · Place",
              "text": "6"
            },
            {
              "pinId": "d13-p33",
              "contextLabel": "Courcy · Row 06 · Ring",
              "text": "E-0123-01"
            },
            {
              "pinId": "d13-p34",
              "contextLabel": "Courcy · Row 06 · Loft",
              "text": "N. Skelhorn, Cawdale Bridge"
            },
            {
              "pinId": "d13-p35",
              "contextLabel": "Courcy · Row 06 · Timed",
              "text": "11:41:12"
            },
            {
              "pinId": "d13-p36",
              "contextLabel": "Courcy · Row 06 · Distance",
              "text": "271 mi 551 yd"
            },
            {
              "pinId": "d13-p37",
              "contextLabel": "Courcy · Row 06 · Velocity",
              "text": "1399.5"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d13-p38",
              "contextLabel": "Courcy · Row 07 · Place",
              "text": "7"
            },
            {
              "pinId": "d13-p39",
              "contextLabel": "Courcy · Row 07 · Ring",
              "text": "E-0122-01"
            },
            {
              "pinId": "d13-p40",
              "contextLabel": "Courcy · Row 07 · Loft",
              "text": "A. Skelhorn, Cawdale Bridge"
            },
            {
              "pinId": "d13-p41",
              "contextLabel": "Courcy · Row 07 · Timed",
              "text": "11:41:40"
            },
            {
              "pinId": "d13-p42",
              "contextLabel": "Courcy · Row 07 · Distance",
              "text": "271 mi 551 yd"
            },
            {
              "pinId": "d13-p43",
              "contextLabel": "Courcy · Row 07 · Velocity",
              "text": "1397.6"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d13-p44",
              "contextLabel": "Courcy · Row 08 · Place",
              "text": "8"
            },
            {
              "pinId": "d13-p45",
              "contextLabel": "Courcy · Row 08 · Ring",
              "text": "E-0112-02"
            },
            {
              "pinId": "d13-p46",
              "contextLabel": "Courcy · Row 08 · Loft",
              "text": "Fr T. Moynagh, Much Cleedon"
            },
            {
              "pinId": "d13-p47",
              "contextLabel": "Courcy · Row 08 · Timed",
              "text": "10:54:49"
            },
            {
              "pinId": "d13-p48",
              "contextLabel": "Courcy · Row 08 · Distance",
              "text": "232 mi 1183 yd"
            },
            {
              "pinId": "d13-p49",
              "contextLabel": "Courcy · Row 08 · Velocity",
              "text": "1389.0"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d13-p50",
              "contextLabel": "Courcy · Row 09 · Place",
              "text": "9"
            },
            {
              "pinId": "d13-p51",
              "contextLabel": "Courcy · Row 09 · Ring",
              "text": "E-0104-01"
            },
            {
              "pinId": "d13-p52",
              "contextLabel": "Courcy · Row 09 · Loft",
              "text": "Tunnard & Son, Hopwell Green"
            },
            {
              "pinId": "d13-p53",
              "contextLabel": "Courcy · Row 09 · Timed",
              "text": "09:19:49"
            },
            {
              "pinId": "d13-p54",
              "contextLabel": "Courcy · Row 09 · Distance",
              "text": "154 mi 1111 yd"
            },
            {
              "pinId": "d13-p55",
              "contextLabel": "Courcy · Row 09 · Velocity",
              "text": "1362.0"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d13-p56",
              "contextLabel": "Courcy · Row 10 · Place",
              "text": "–"
            },
            {
              "pinId": "d13-p57",
              "contextLabel": "Courcy · Row 10 · Ring",
              "text": "E-0104-02"
            },
            {
              "pinId": "d13-p58",
              "contextLabel": "Courcy · Row 10 · Loft",
              "text": "Tunnard & Son, Hopwell Green"
            },
            {
              "pinId": "d13-p59",
              "contextLabel": "Courcy · Row 10 · Timed",
              "text": "Not recorded"
            },
            {
              "pinId": "d13-p60",
              "contextLabel": "Courcy · Row 10 · Distance",
              "text": "–"
            },
            {
              "pinId": "d13-p61",
              "contextLabel": "Courcy · Row 10 · Velocity",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d13-p62",
              "contextLabel": "Courcy · Row 11 · Place",
              "text": "–"
            },
            {
              "pinId": "d13-p63",
              "contextLabel": "Courcy · Row 11 · Ring",
              "text": "E-0107-02"
            },
            {
              "pinId": "d13-p64",
              "contextLabel": "Courcy · Row 11 · Loft",
              "text": "Mrs M. Thirlaway, Harrowgill"
            },
            {
              "pinId": "d13-p65",
              "contextLabel": "Courcy · Row 11 · Timed",
              "text": "Not recorded"
            },
            {
              "pinId": "d13-p66",
              "contextLabel": "Courcy · Row 11 · Distance",
              "text": "–"
            },
            {
              "pinId": "d13-p67",
              "contextLabel": "Courcy · Row 11 · Velocity",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d13-p68",
              "contextLabel": "Courcy · Row 12 · Place",
              "text": "–"
            },
            {
              "pinId": "d13-p69",
              "contextLabel": "Courcy · Row 12 · Ring",
              "text": "E-0112-04"
            },
            {
              "pinId": "d13-p70",
              "contextLabel": "Courcy · Row 12 · Loft",
              "text": "Fr T. Moynagh, Much Cleedon"
            },
            {
              "pinId": "d13-p71",
              "contextLabel": "Courcy · Row 12 · Timed",
              "text": "Not recorded"
            },
            {
              "pinId": "d13-p72",
              "contextLabel": "Courcy · Row 12 · Distance",
              "text": "–"
            },
            {
              "pinId": "d13-p73",
              "contextLabel": "Courcy · Row 12 · Velocity",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d13-p74",
              "contextLabel": "Courcy · Row 13 · Place",
              "text": "–"
            },
            {
              "pinId": "d13-p75",
              "contextLabel": "Courcy · Row 13 · Ring",
              "text": "E-0115-03"
            },
            {
              "pinId": "d13-p76",
              "contextLabel": "Courcy · Row 13 · Loft",
              "text": "J. Oddie-Marsh, Skelby Carr"
            },
            {
              "pinId": "d13-p77",
              "contextLabel": "Courcy · Row 13 · Timed",
              "text": "Not recorded"
            },
            {
              "pinId": "d13-p78",
              "contextLabel": "Courcy · Row 13 · Distance",
              "text": "–"
            },
            {
              "pinId": "d13-p79",
              "contextLabel": "Courcy · Row 13 · Velocity",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d13-p80",
              "contextLabel": "Courcy · Row 14 · Place",
              "text": "–"
            },
            {
              "pinId": "d13-p81",
              "contextLabel": "Courcy · Row 14 · Ring",
              "text": "E-0126-03"
            },
            {
              "pinId": "d13-p82",
              "contextLabel": "Courcy · Row 14 · Loft",
              "text": "D. Rennison, Eldonhope"
            },
            {
              "pinId": "d13-p83",
              "contextLabel": "Courcy · Row 14 · Timed",
              "text": "Not recorded"
            },
            {
              "pinId": "d13-p84",
              "contextLabel": "Courcy · Row 14 · Distance",
              "text": "–"
            },
            {
              "pinId": "d13-p85",
              "contextLabel": "Courcy · Row 14 · Velocity",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d13-p86",
              "contextLabel": "Courcy · Row 15 · Place",
              "text": "–"
            },
            {
              "pinId": "d13-p87",
              "contextLabel": "Courcy · Row 15 · Ring",
              "text": "E-0131-04"
            },
            {
              "pinId": "d13-p88",
              "contextLabel": "Courcy · Row 15 · Loft",
              "text": "S. Rahimzad, Thornshaw"
            },
            {
              "pinId": "d13-p89",
              "contextLabel": "Courcy · Row 15 · Timed",
              "text": "Not recorded"
            },
            {
              "pinId": "d13-p90",
              "contextLabel": "Courcy · Row 15 · Distance",
              "text": "–"
            },
            {
              "pinId": "d13-p91",
              "contextLabel": "Courcy · Row 15 · Velocity",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d13-p92",
              "contextLabel": "Courcy · Row 16 · Place",
              "text": "–"
            },
            {
              "pinId": "d13-p93",
              "contextLabel": "Courcy · Row 16 · Ring",
              "text": "E-0140-01"
            },
            {
              "pinId": "d13-p94",
              "contextLabel": "Courcy · Row 16 · Loft",
              "text": "Mrs G. Prosserick, Nant-y-Gwennol"
            },
            {
              "pinId": "d13-p95",
              "contextLabel": "Courcy · Row 16 · Timed",
              "text": "Not recorded"
            },
            {
              "pinId": "d13-p96",
              "contextLabel": "Courcy · Row 16 · Distance",
              "text": "–"
            },
            {
              "pinId": "d13-p97",
              "contextLabel": "Courcy · Row 16 · Velocity",
              "text": "–"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "log",
      "code": "LOG-14",
      "title": "Loft Unit Log, Courcy Race",
      "subtitle": "Pads, doors and time signals",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 May 2027",
      "author": "Alight arrivals store",
      "systemName": "Alight arrivals store, 10.44.0.10",
      "queryWindowPin": {
        "pinId": "d14-p01",
        "contextLabel": "Unit log · Search",
        "text": "Lofts 0104, 0107, 0118, 0122, 0123, 0126 and 0131, from 13 to 16 May 2027. Selected lines. Loft lines carry the time shown by that loft’s own unit."
      },
      "entries": [
        {
          "pinId": "d14-p02",
          "contextLabel": "Unit log · Line 01",
          "timestamp": "13 May 19:30:00",
          "actor": "Unit 0107",
          "sourceIp": "10.44.1.7",
          "action": "Network time",
          "target": "Loft unit",
          "outcome": "RECEIVED",
          "detail": "At Eldonhope hall, birds loaded"
        },
        {
          "pinId": "d14-p03",
          "contextLabel": "Unit log · Line 02",
          "timestamp": "13 May 20:52:14",
          "actor": "Unit 0107",
          "sourceIp": "10.44.1.7",
          "action": "Network time",
          "target": "Loft unit",
          "outcome": "NO SIGNAL",
          "detail": "At the loft. Trying again every hour"
        },
        {
          "pinId": "d14-p04",
          "contextLabel": "Unit log · Line 03",
          "timestamp": "14 May 05:08:12",
          "actor": "Unit 0107",
          "sourceIp": "10.44.1.7",
          "action": "Door sensor",
          "target": "Loft door",
          "outcome": "OPEN",
          "detail": "Closed again at 05:19"
        },
        {
          "pinId": "d14-p05",
          "contextLabel": "Unit log · Line 04",
          "timestamp": "14 May 20:52:14",
          "actor": "Unit 0107",
          "sourceIp": "10.44.1.7",
          "action": "Network time",
          "target": "Loft unit",
          "outcome": "NO SIGNAL",
          "detail": "Still trying every hour"
        },
        {
          "pinId": "d14-p06",
          "contextLabel": "Unit log · Line 05",
          "timestamp": "15 May 05:11:40",
          "actor": "Unit 0107",
          "sourceIp": "10.44.1.7",
          "action": "Door sensor",
          "target": "Loft door",
          "outcome": "OPEN",
          "detail": "Closed again at 05:20"
        },
        {
          "pinId": "d14-p07",
          "contextLabel": "Unit log · Line 06",
          "timestamp": "15 May 09:19:49",
          "actor": "Unit 0104",
          "sourceIp": "10.44.1.4",
          "action": "Ring on pad",
          "target": "E-0104-01",
          "outcome": "READ",
          "detail": "1 signal, read once"
        },
        {
          "pinId": "d14-p08",
          "contextLabel": "Unit log · Line 07",
          "timestamp": "15 May 10:33:20",
          "actor": "Unit 0118",
          "sourceIp": "10.44.1.18",
          "action": "Pad cover",
          "target": "Pad",
          "outcome": "OPEN",
          "detail": "Cable fault cleared at 10:39"
        },
        {
          "pinId": "d14-p09",
          "contextLabel": "Unit log · Line 08",
          "timestamp": "15 May 10:41:07",
          "actor": "Unit 0118",
          "sourceIp": "10.44.1.18",
          "action": "Ring on pad",
          "target": "E-0118-04",
          "outcome": "READ",
          "detail": "1 signal, read 212 times in 38 seconds"
        },
        {
          "pinId": "d14-p10",
          "contextLabel": "Unit log · Line 09",
          "timestamp": "15 May 10:57:40",
          "actor": "Unit 0118",
          "sourceIp": "10.44.1.18",
          "action": "Pad cover",
          "target": "Pad",
          "outcome": "CLOSED",
          "detail": "Pad ready"
        },
        {
          "pinId": "d14-p11",
          "contextLabel": "Unit log · Line 10",
          "timestamp": "15 May 11:18:54",
          "actor": "Unit 0118",
          "sourceIp": "10.44.1.18",
          "action": "Ring on pad",
          "target": "E-0118-01",
          "outcome": "READ",
          "detail": "1 signal, read twice"
        },
        {
          "pinId": "d14-p12",
          "contextLabel": "Unit log · Line 11",
          "timestamp": "15 May 11:41:12",
          "actor": "Unit 0123",
          "sourceIp": "10.44.1.23",
          "action": "Ring on pad",
          "target": "E-0123-01",
          "outcome": "READ",
          "detail": "1 signal, read 3 times"
        },
        {
          "pinId": "d14-p13",
          "contextLabel": "Unit log · Line 12",
          "timestamp": "15 May 11:41:40",
          "actor": "Unit 0122",
          "sourceIp": "10.44.1.22",
          "action": "Ring on pad",
          "target": "E-0122-01",
          "outcome": "READ",
          "detail": "1 signal, read twice"
        },
        {
          "pinId": "d14-p14",
          "contextLabel": "Unit log · Line 13",
          "timestamp": "15 May 12:26:06",
          "actor": "Unit 0131",
          "sourceIp": "10.44.1.31",
          "action": "Ring on pad",
          "target": "E-0131-02",
          "outcome": "READ",
          "detail": "1 signal, read twice"
        },
        {
          "pinId": "d14-p15",
          "contextLabel": "Unit log · Line 14",
          "timestamp": "15 May 13:34:10",
          "actor": "Unit 0107",
          "sourceIp": "10.44.1.7",
          "action": "Ring on pad",
          "target": "E-0107-03",
          "outcome": "READ",
          "detail": "2 signals, 1 ring stored"
        },
        {
          "pinId": "d14-p16",
          "contextLabel": "Unit log · Line 15",
          "timestamp": "15 May 14:22:30",
          "actor": "Unit 0126",
          "sourceIp": "10.44.1.26",
          "action": "Ring on pad",
          "target": "E-0126-01",
          "outcome": "READ",
          "detail": "1 signal, read twice"
        },
        {
          "pinId": "d14-p17",
          "contextLabel": "Unit log · Line 16",
          "timestamp": "15 May 15:47:02",
          "actor": "Unit 0131",
          "sourceIp": "10.44.1.31",
          "action": "Ring on pad",
          "target": "E-0131-01",
          "outcome": "READ",
          "detail": "2 signals, 1 ring stored"
        },
        {
          "pinId": "d14-p18",
          "contextLabel": "Unit log · Line 17",
          "timestamp": "15 May 16:58:31",
          "actor": "Unit 0107",
          "sourceIp": "10.44.1.7",
          "action": "Ring on pad",
          "target": "E-0107-01",
          "outcome": "READ",
          "detail": "1 signal, read twice"
        },
        {
          "pinId": "d14-p19",
          "contextLabel": "Unit log · Line 18",
          "timestamp": "16 May 05:06:55",
          "actor": "Unit 0107",
          "sourceIp": "10.44.1.7",
          "action": "Door sensor",
          "target": "Loft door",
          "outcome": "OPEN",
          "detail": "Closed again at 05:15"
        },
        {
          "pinId": "d14-p20",
          "contextLabel": "Unit log · Line 19",
          "timestamp": "16 May 16:00:00",
          "actor": "Result maker",
          "sourceIp": "10.44.0.12",
          "action": "Race closed",
          "target": "Courcy-le-Vent",
          "outcome": "DONE",
          "detail": "89 rings home"
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "register",
      "code": "MARK-15",
      "title": "Marking Sheet, Courcy Race",
      "subtitle": "Selected birds from the trial lofts",
      "categoryLabel": "MARKING SHEET",
      "date": "13 May 2027",
      "author": "Marking officers, five halls",
      "headerNotePin": {
        "pinId": "d15-p01",
        "contextLabel": "Marking · Heading",
        "text": "Thursday 13 May 2027. Every bird is marked by one member and checked by another. The box for a race code is left empty, as Series 2 rings do not have one."
      },
      "columns": [
        "Electronic ring",
        "Metal ring",
        "Bird",
        "Marked by",
        "Checked by"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Marking · 0104-01 · Electronic ring",
              "text": "E-0104-01"
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "Marking · 0104-01 · Metal ring",
              "text": "RW 24 52290"
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Marking · 0104-01 · Bird",
              "text": "Blue cock"
            },
            {
              "pinId": "d15-p05",
              "contextLabel": "Marking · 0104-01 · Marked by",
              "text": "C. Dray"
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "Marking · 0104-01 · Checked by",
              "text": "E. Sollis"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d15-p07",
              "contextLabel": "Marking · 0107-01 · Electronic ring",
              "text": "E-0107-01"
            },
            {
              "pinId": "d15-p08",
              "contextLabel": "Marking · 0107-01 · Metal ring",
              "text": "RW 24 50233"
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "Marking · 0107-01 · Bird",
              "text": "Blue cock"
            },
            {
              "pinId": "d15-p10",
              "contextLabel": "Marking · 0107-01 · Marked by",
              "text": "D. Rennison"
            },
            {
              "pinId": "d15-p11",
              "contextLabel": "Marking · 0107-01 · Checked by",
              "text": "A. Corderoy"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d15-p12",
              "contextLabel": "Marking · 0107-02 · Electronic ring",
              "text": "E-0107-02"
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "Marking · 0107-02 · Metal ring",
              "text": "RW 23 41877"
            },
            {
              "pinId": "d15-p14",
              "contextLabel": "Marking · 0107-02 · Bird",
              "text": "Chequer cock"
            },
            {
              "pinId": "d15-p15",
              "contextLabel": "Marking · 0107-02 · Marked by",
              "text": "D. Rennison"
            },
            {
              "pinId": "d15-p16",
              "contextLabel": "Marking · 0107-02 · Checked by",
              "text": "A. Corderoy"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d15-p17",
              "contextLabel": "Marking · 0107-03 · Electronic ring",
              "text": "E-0107-03"
            },
            {
              "pinId": "d15-p18",
              "contextLabel": "Marking · 0107-03 · Metal ring",
              "text": "RW 22 30966"
            },
            {
              "pinId": "d15-p19",
              "contextLabel": "Marking · 0107-03 · Bird",
              "text": "Blue hen"
            },
            {
              "pinId": "d15-p20",
              "contextLabel": "Marking · 0107-03 · Marked by",
              "text": "D. Rennison"
            },
            {
              "pinId": "d15-p21",
              "contextLabel": "Marking · 0107-03 · Checked by",
              "text": "A. Corderoy"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d15-p22",
              "contextLabel": "Marking · 0107-04 · Electronic ring",
              "text": "E-0107-04"
            },
            {
              "pinId": "d15-p23",
              "contextLabel": "Marking · 0107-04 · Metal ring",
              "text": "RW 25 60418"
            },
            {
              "pinId": "d15-p24",
              "contextLabel": "Marking · 0107-04 · Bird",
              "text": "Red hen"
            },
            {
              "pinId": "d15-p25",
              "contextLabel": "Marking · 0107-04 · Marked by",
              "text": "D. Rennison"
            },
            {
              "pinId": "d15-p26",
              "contextLabel": "Marking · 0107-04 · Checked by",
              "text": "A. Corderoy"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d15-p27",
              "contextLabel": "Marking · 0118-01 · Electronic ring",
              "text": "E-0118-01"
            },
            {
              "pinId": "d15-p28",
              "contextLabel": "Marking · 0118-01 · Metal ring",
              "text": "RW 23 44102"
            },
            {
              "pinId": "d15-p29",
              "contextLabel": "Marking · 0118-01 · Bird",
              "text": "Mealy cock"
            },
            {
              "pinId": "d15-p30",
              "contextLabel": "Marking · 0118-01 · Marked by",
              "text": "O. Tansley"
            },
            {
              "pinId": "d15-p31",
              "contextLabel": "Marking · 0118-01 · Checked by",
              "text": "V. Tansley"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d15-p32",
              "contextLabel": "Marking · 0118-02 · Electronic ring",
              "text": "E-0118-02"
            },
            {
              "pinId": "d15-p33",
              "contextLabel": "Marking · 0118-02 · Metal ring",
              "text": "RW 25 61377"
            },
            {
              "pinId": "d15-p34",
              "contextLabel": "Marking · 0118-02 · Bird",
              "text": "Blue cock"
            },
            {
              "pinId": "d15-p35",
              "contextLabel": "Marking · 0118-02 · Marked by",
              "text": "O. Tansley"
            },
            {
              "pinId": "d15-p36",
              "contextLabel": "Marking · 0118-02 · Checked by",
              "text": "V. Tansley"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d15-p37",
              "contextLabel": "Marking · 0118-03 · Electronic ring",
              "text": "E-0118-03"
            },
            {
              "pinId": "d15-p38",
              "contextLabel": "Marking · 0118-03 · Metal ring",
              "text": "RW 25 61380"
            },
            {
              "pinId": "d15-p39",
              "contextLabel": "Marking · 0118-03 · Bird",
              "text": "Chequer hen"
            },
            {
              "pinId": "d15-p40",
              "contextLabel": "Marking · 0118-03 · Marked by",
              "text": "O. Tansley"
            },
            {
              "pinId": "d15-p41",
              "contextLabel": "Marking · 0118-03 · Checked by",
              "text": "V. Tansley"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d15-p42",
              "contextLabel": "Marking · 0118-04 · Electronic ring",
              "text": "E-0118-04"
            },
            {
              "pinId": "d15-p43",
              "contextLabel": "Marking · 0118-04 · Metal ring",
              "text": "RW 24 50718"
            },
            {
              "pinId": "d15-p44",
              "contextLabel": "Marking · 0118-04 · Bird",
              "text": "Blue hen, white flight"
            },
            {
              "pinId": "d15-p45",
              "contextLabel": "Marking · 0118-04 · Marked by",
              "text": "O. Tansley"
            },
            {
              "pinId": "d15-p46",
              "contextLabel": "Marking · 0118-04 · Checked by",
              "text": "V. Tansley"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d15-p47",
              "contextLabel": "Marking · 0122-01 · Electronic ring",
              "text": "E-0122-01"
            },
            {
              "pinId": "d15-p48",
              "contextLabel": "Marking · 0122-01 · Metal ring",
              "text": "RW 24 53316"
            },
            {
              "pinId": "d15-p49",
              "contextLabel": "Marking · 0122-01 · Bird",
              "text": "Red cock"
            },
            {
              "pinId": "d15-p50",
              "contextLabel": "Marking · 0122-01 · Marked by",
              "text": "G. Holroyd-Pease"
            },
            {
              "pinId": "d15-p51",
              "contextLabel": "Marking · 0122-01 · Checked by",
              "text": "T. Bunce"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d15-p52",
              "contextLabel": "Marking · 0123-01 · Electronic ring",
              "text": "E-0123-01"
            },
            {
              "pinId": "d15-p53",
              "contextLabel": "Marking · 0123-01 · Metal ring",
              "text": "RW 24 53319"
            },
            {
              "pinId": "d15-p54",
              "contextLabel": "Marking · 0123-01 · Bird",
              "text": "Red cock"
            },
            {
              "pinId": "d15-p55",
              "contextLabel": "Marking · 0123-01 · Marked by",
              "text": "G. Holroyd-Pease"
            },
            {
              "pinId": "d15-p56",
              "contextLabel": "Marking · 0123-01 · Checked by",
              "text": "T. Bunce"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d15-p57",
              "contextLabel": "Marking · 0126-03 · Electronic ring",
              "text": "E-0126-03"
            },
            {
              "pinId": "d15-p58",
              "contextLabel": "Marking · 0126-03 · Metal ring",
              "text": "RW 25 60011"
            },
            {
              "pinId": "d15-p59",
              "contextLabel": "Marking · 0126-03 · Bird",
              "text": "Blue cock"
            },
            {
              "pinId": "d15-p60",
              "contextLabel": "Marking · 0126-03 · Marked by",
              "text": "M. Thirlaway"
            },
            {
              "pinId": "d15-p61",
              "contextLabel": "Marking · 0126-03 · Checked by",
              "text": "A. Corderoy"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d15-p62",
              "contextLabel": "Marking · 0131-04 · Electronic ring",
              "text": "E-0131-04"
            },
            {
              "pinId": "d15-p63",
              "contextLabel": "Marking · 0131-04 · Metal ring",
              "text": "RW 25 60733"
            },
            {
              "pinId": "d15-p64",
              "contextLabel": "Marking · 0131-04 · Bird",
              "text": "Chequer hen"
            },
            {
              "pinId": "d15-p65",
              "contextLabel": "Marking · 0131-04 · Marked by",
              "text": "M. Thirlaway"
            },
            {
              "pinId": "d15-p66",
              "contextLabel": "Marking · 0131-04 · Checked by",
              "text": "A. Corderoy"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "notes",
      "code": "LORRY-16",
      "title": "Convoyer’s Log, Courcy Race",
      "subtitle": "Lorry number 2, 13 to 16 May 2027",
      "categoryLabel": "TRANSPORTER LOG",
      "date": "16 May 2027",
      "author": "Denzil Pellymounter",
      "meetingLocation": "The cab",
      "attendeesPin": {
        "pinId": "d16-p01",
        "contextLabel": "Lorry · Heading",
        "text": "D. Pellymounter driving. 82 crates, 16 birds in each, 1,312 birds. Fans on."
      },
      "agendaItems": [
        {
          "heading": "Going out",
          "entries": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Lorry · Thursday night",
              "text": "Last van in from the north at 23:20. Seals checked. Left Stafford 23:50."
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Lorry · Friday sailing",
              "text": "Poole 04:40. Slept. Sailed 08:30, Cherbourg 12:45. Sea flat. Birds quieter than the passengers."
            },
            {
              "pinId": "d16-p04",
              "contextLabel": "Lorry · Friday water",
              "text": "Courcy 14:10. Water at 14:40 and 19:00. Corn at 19:30. 17 degrees in the crates."
            }
          ]
        },
        {
          "heading": "Saturday",
          "entries": [
            {
              "pinId": "d16-p05",
              "contextLabel": "Lorry · Saturday morning",
              "text": "Water at 04:50. Walked the crates with a torch at 05:20."
            },
            {
              "pinId": "d16-p06",
              "contextLabel": "Lorry · Birds held back",
              "text": "Kept three back, Rule 17. RW 25 61204, red cock, off his corn. RW 23 40096, chequer hen, has laid an egg in the crate and will not leave it. RW 24 50718, blue hen, left wing hanging, been trodden on."
            },
            {
              "pinId": "d16-p07",
              "contextLabel": "Lorry · Release",
              "text": "Up at 06:00, 1,309 birds. All gone by a minute past. Never get used to it."
            },
            {
              "pinId": "d16-p08",
              "contextLabel": "Lorry · Saturday stop",
              "text": "Off the site 07:05. Stopped at Mme Hautemanche’s farm 07:30 to 11:30. Three passengers fed and watered, crates scrubbed out at her pump. Boat was not until 17:30. Wilf and I always washed out here and she asked after him. I had to tell her."
            }
          ]
        },
        {
          "heading": "Going home",
          "entries": [
            {
              "pinId": "d16-p09",
              "contextLabel": "Lorry · Sunday rounds",
              "text": "Three deliveries. Egg and mother to Bridport 08:15. Red cock to Ludlow 13:20. Blue hen to Fenny Wickthorpe 17:40, handed to C. Ackersley over the gate."
            },
            {
              "pinId": "d16-p10",
              "contextLabel": "Lorry · Sunday end",
              "text": "Lorry back at Stafford 19:55. 1,109 miles. One brake light out."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d16-p11",
          "contextLabel": "Lorry · Wants doing",
          "text": "Brake light. New bucket. Somebody should write to Mme Hautemanche."
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "register",
      "code": "DIST-17",
      "title": "The Distance Book",
      "subtitle": "Eight of the trial lofts",
      "categoryLabel": "DISTANCE BOOK",
      "date": "14 Mar 2027",
      "author": "Lettice Fairbrass",
      "headerNotePin": {
        "pinId": "d17-p01",
        "contextLabel": "Distance book · Heading",
        "text": "Measured from the race point to the trap, by me, on the ground and then on the map. Checked every spring. L.F."
      },
      "columns": [
        "Loft",
        "Member",
        "Where the loft stands",
        "From Castelnau-Briquet",
        "From Courcy-le-Vent"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Distance book · 0104 · Loft",
              "text": "0104"
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Distance book · 0104 · Member",
              "text": "Tunnard & Son"
            },
            {
              "pinId": "d17-p04",
              "contextLabel": "Distance book · 0104 · Where the loft stands",
              "text": "Orchard behind the house"
            },
            {
              "pinId": "d17-p05",
              "contextLabel": "Distance book · 0104 · From Castelnau-Briquet",
              "text": "518 mi 362 yd"
            },
            {
              "pinId": "d17-p06",
              "contextLabel": "Distance book · 0104 · From Courcy-le-Vent",
              "text": "154 mi 1111 yd"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d17-p07",
              "contextLabel": "Distance book · 0107 · Loft",
              "text": "0107"
            },
            {
              "pinId": "d17-p08",
              "contextLabel": "Distance book · 0107 · Member",
              "text": "Mrs M. Thirlaway"
            },
            {
              "pinId": "d17-p09",
              "contextLabel": "Distance book · 0107 · Where the loft stands",
              "text": "Yard, twelve steps from the kitchen door"
            },
            {
              "pinId": "d17-p10",
              "contextLabel": "Distance book · 0107 · From Castelnau-Briquet",
              "text": "765 mi 429 yd"
            },
            {
              "pinId": "d17-p11",
              "contextLabel": "Distance book · 0107 · From Courcy-le-Vent",
              "text": "370 mi 482 yd"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d17-p12",
              "contextLabel": "Distance book · 0112 · Loft",
              "text": "0112"
            },
            {
              "pinId": "d17-p13",
              "contextLabel": "Distance book · 0112 · Member",
              "text": "Fr T. Moynagh"
            },
            {
              "pinId": "d17-p14",
              "contextLabel": "Distance book · 0112 · Where the loft stands",
              "text": "Presbytery garden"
            },
            {
              "pinId": "d17-p15",
              "contextLabel": "Distance book · 0112 · From Castelnau-Briquet",
              "text": "628 mi 1530 yd"
            },
            {
              "pinId": "d17-p16",
              "contextLabel": "Distance book · 0112 · From Courcy-le-Vent",
              "text": "232 mi 1183 yd"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d17-p17",
              "contextLabel": "Distance book · 0118 · Loft",
              "text": "0118"
            },
            {
              "pinId": "d17-p18",
              "contextLabel": "Distance book · 0118 · Member",
              "text": "C. Ackersley"
            },
            {
              "pinId": "d17-p19",
              "contextLabel": "Distance book · 0118 · Where the loft stands",
              "text": "Paddock behind the house"
            },
            {
              "pinId": "d17-p20",
              "contextLabel": "Distance book · 0118 · From Castelnau-Briquet",
              "text": "644 mi 29 yd"
            },
            {
              "pinId": "d17-p21",
              "contextLabel": "Distance book · 0118 · From Courcy-le-Vent",
              "text": "255 mi 197 yd"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d17-p22",
              "contextLabel": "Distance book · 0122 · Loft",
              "text": "0122"
            },
            {
              "pinId": "d17-p23",
              "contextLabel": "Distance book · 0122 · Member",
              "text": "A. Skelhorn"
            },
            {
              "pinId": "d17-p24",
              "contextLabel": "Distance book · 0122 · Where the loft stands",
              "text": "Allotments behind the chapel"
            },
            {
              "pinId": "d17-p25",
              "contextLabel": "Distance book · 0122 · From Castelnau-Briquet",
              "text": "665 mi 248 yd"
            },
            {
              "pinId": "d17-p26",
              "contextLabel": "Distance book · 0122 · From Courcy-le-Vent",
              "text": "271 mi 1042 yd"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d17-p27",
              "contextLabel": "Distance book · 0123 · Loft",
              "text": "0123"
            },
            {
              "pinId": "d17-p28",
              "contextLabel": "Distance book · 0123 · Member",
              "text": "N. Skelhorn"
            },
            {
              "pinId": "d17-p29",
              "contextLabel": "Distance book · 0123 · Where the loft stands",
              "text": "Canal bank, by the lock"
            },
            {
              "pinId": "d17-p30",
              "contextLabel": "Distance book · 0123 · From Castelnau-Briquet",
              "text": "664 mi 869 yd"
            },
            {
              "pinId": "d17-p31",
              "contextLabel": "Distance book · 0123 · From Courcy-le-Vent",
              "text": "270 mi 1674 yd"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d17-p32",
              "contextLabel": "Distance book · 0126 · Loft",
              "text": "0126"
            },
            {
              "pinId": "d17-p33",
              "contextLabel": "Distance book · 0126 · Member",
              "text": "D. Rennison"
            },
            {
              "pinId": "d17-p34",
              "contextLabel": "Distance book · 0126 · Where the loft stands",
              "text": "Stable roof, at the house"
            },
            {
              "pinId": "d17-p35",
              "contextLabel": "Distance book · 0126 · From Castelnau-Briquet",
              "text": "802 mi 50 yd"
            },
            {
              "pinId": "d17-p36",
              "contextLabel": "Distance book · 0126 · From Courcy-le-Vent",
              "text": "408 mi 1007 yd"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d17-p37",
              "contextLabel": "Distance book · 0131 · Loft",
              "text": "0131"
            },
            {
              "pinId": "d17-p38",
              "contextLabel": "Distance book · 0131 · Member",
              "text": "S. Rahimzad"
            },
            {
              "pinId": "d17-p39",
              "contextLabel": "Distance book · 0131 · Where the loft stands",
              "text": "Back garden"
            },
            {
              "pinId": "d17-p40",
              "contextLabel": "Distance book · 0131 · From Castelnau-Briquet",
              "text": "709 mi 546 yd"
            },
            {
              "pinId": "d17-p41",
              "contextLabel": "Distance book · 0131 · From Courcy-le-Vent",
              "text": "315 mi 454 yd"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "notes",
      "code": "CLOCK-18",
      "title": "Clock-Setting Book",
      "subtitle": "Pages for July 2026 and May 2027",
      "categoryLabel": "CLOCK BOOK",
      "date": "23 May 2027",
      "author": "Ambrose Corderoy",
      "meetingLocation": "The back room, Harrowgill",
      "attendeesPin": {
        "pinId": "d18-p01",
        "contextLabel": "Clock book · Heading",
        "text": "Set and checked by A. Corderoy against the pips. Where a clock is my neighbour’s I ask somebody else to read the seal."
      },
      "agendaItems": [
        {
          "heading": "Gascon 2026: the four leading clocks",
          "entries": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Clock book · 2026 Thirlaway",
              "text": "Clock 3310, Mrs Thirlaway. Seal 4471 whole, read by L. Fairbrass, who did not say good morning. Two seconds fast at the check. Time put right: 10:12:46."
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Clock book · 2026 Ackersley",
              "text": "Clock 2084, C. Ackersley. Seal 4502 whole. Right to the second. Time: 06:52:40."
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Clock book · 2026 Rennison",
              "text": "Clock 2977, D. Rennison. Seal 4468 whole. Six seconds slow at the check. Time put right: 11:42:34."
            },
            {
              "pinId": "d18-p05",
              "contextLabel": "Clock book · 2026 Rahimzad",
              "text": "Clock 3125, S. Rahimzad. Seal 4490 whole. One second fast at the check. Time put right: 09:17:18."
            }
          ]
        },
        {
          "heading": "Courcy 2027: three northern lofts, clocks and boxes",
          "entries": [
            {
              "pinId": "d18-p06",
              "contextLabel": "Clock book · 2027 setting",
              "text": "Clocks set and sealed at Eldonhope hall, Thursday 13 May, 19:30:00. The three electric boxes were on the table too, so I looked at them as well. All right to the second."
            },
            {
              "pinId": "d18-p07",
              "contextLabel": "Clock book · 2027 Rahimzad",
              "text": "S. Rahimzad, checked Sunday 16 May. Clock time put right: 12:26:18. His box right to the second at the check."
            },
            {
              "pinId": "d18-p08",
              "contextLabel": "Clock book · 2027 Rennison",
              "text": "D. Rennison, checked Sunday 16 May. Clock time put right: 14:22:41. His box right to the second at the check."
            },
            {
              "pinId": "d18-p09",
              "contextLabel": "Clock book · 2027 Thirlaway",
              "text": "Mrs Thirlaway, checked Sunday 16 May at 17:30:00. Clock two seconds fast, time put right: 13:36:17. When the pips went, her box showed 17:26:50. I looked at it for some time."
            }
          ]
        },
        {
          "heading": "Clocks in store",
          "entries": [
            {
              "pinId": "d18-p10",
              "contextLabel": "Clock book · Shed",
              "text": "In my shed at today’s date: 218 clocks, each with its owner’s form, all marked KEEP. Copy of the list to B. Oxtaby, 20 April. Wound on Sundays."
            },
            {
              "pinId": "d18-p11",
              "contextLabel": "Clock book · Gone",
              "text": "To Thistlewick, in their van, 16 April: 126. I kept the brass keys back until the driver signed."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d18-p12",
          "contextLabel": "Clock book · Oil",
          "text": "Buy oil."
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "notes",
      "code": "LOFT-19",
      "title": "Loft Diary, Harrowgill",
      "subtitle": "May 2027",
      "categoryLabel": "LOFT DIARY",
      "date": "17 May 2027",
      "author": "Peggy Thirlaway",
      "meetingLocation": "The loft, Harrowgill",
      "attendeesPin": {
        "pinId": "d19-p01",
        "contextLabel": "Loft diary · Inside cover",
        "text": "W. and M. Thirlaway. Begun 1974. His writing to page 211 and mine from there."
      },
      "agendaItems": [
        {
          "heading": "Boxes this spring",
          "entries": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Loft diary · Box 3",
              "text": "Box 3: RW 22 30966 blue hen, with the old grizzle. Not sitting."
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Loft diary · Box 5",
              "text": "Box 5: empty. It was Wilf’s favourite and nobody seems to want it."
            },
            {
              "pinId": "d19-p04",
              "contextLabel": "Loft diary · Box 7",
              "text": "Box 7: RW 23 41877 chequer cock, with RW 22 30519 mealy hen. Second egg 29 April."
            }
          ]
        },
        {
          "heading": "Race week",
          "entries": [
            {
              "pinId": "d19-p05",
              "contextLabel": "Loft diary · Thursday",
              "text": "Thurs 13. Four gone to Eldonhope in the van. 7 hen left with the eggs. She gave me such a look."
            },
            {
              "pinId": "d19-p06",
              "contextLabel": "Loft diary · Friday",
              "text": "Fri 14. 7 hen on all day and would not come off for maize. Trough was full before I was up. I say nothing."
            },
            {
              "pinId": "d19-p07",
              "contextLabel": "Loft diary · Saturday",
              "text": "Sat 15. First bird at 1.36 by the kitchen wireless, blue hen from 3. Clock struck. Sat with her a bit. 7 changed over at four, to the minute."
            },
            {
              "pinId": "d19-p08",
              "contextLabel": "Loft diary · Sunday",
              "text": "Sun 16. 7 changed at ten and again at four. Ambrose came with his radio at half past five to do the clock. He did the box as well and went quiet."
            },
            {
              "pinId": "d19-p09",
              "contextLabel": "Loft diary · Monday",
              "text": "Mon 17. Tapping in 7. Told Wilf. I know he is not there. It is where I do the telling."
            }
          ]
        },
        {
          "heading": "Other matters",
          "entries": [
            {
              "pinId": "d19-p10",
              "contextLabel": "Loft diary · Hip",
              "text": "Hospital says September for the other hip. Who will scrape the floor?"
            },
            {
              "pinId": "d19-p11",
              "contextLabel": "Loft diary · Phone",
              "text": "No bars on the phone again. There never are, unless you stand on the wall."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d19-p12",
          "contextLabel": "Loft diary · To buy",
          "text": "Grit. Peas. A card for Beryl’s sister."
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "policy",
      "code": "SCH-20",
      "title": "Schedule 3 to the Alight Contract",
      "subtitle": "The Rights Holder",
      "categoryLabel": "CONTRACT SCHEDULE",
      "date": "26 May 2027",
      "author": "Thistlewick Timing Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d20-p01",
          "contextLabel": "Schedule · Version",
          "text": "Attached to draft 3"
        },
        "ownerPin": {
          "pinId": "d20-p02",
          "contextLabel": "Schedule · Rights Holder",
          "text": "Duivenveiling Oostermoere NV, auctioneers of racing pigeons, Kortrijk, Belgium"
        },
        "reviewCyclePin": {
          "pinId": "d20-p03",
          "contextLabel": "Schedule · Interest",
          "text": "A shareholder in Thistlewick Timing Ltd since 14 November 2025"
        },
        "classificationPin": {
          "pinId": "d20-p04",
          "contextLabel": "Schedule · Status",
          "text": "Available on request"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Use",
          "clauses": [
            {
              "pinId": "d20-p05",
              "contextLabel": "Schedule · Paragraph 1",
              "text": "The Rights Holder may reproduce Results in sales catalogues and pedigrees and license their use by third parties."
            },
            {
              "pinId": "d20-p06",
              "contextLabel": "Schedule · Paragraph 2",
              "text": "The Union shall obtain prior written consent from the Rights Holder for any print, display or oral publication of Results. The Rights Holder shall respond within 28 days."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Earlier years",
          "clauses": [
            {
              "pinId": "d20-p07",
              "contextLabel": "Schedule · Paragraph 3",
              "text": "This Schedule applies equally to the Union’s result books for 1898–2025, copied by Thistlewick in February 2027."
            },
            {
              "pinId": "d20-p08",
              "contextLabel": "Schedule · Paragraph 4",
              "text": "All original volumes have been returned to the Union."
            }
          ]
        },
        {
          "number": "3",
          "heading": "After the contract",
          "clauses": [
            {
              "pinId": "d20-p09",
              "contextLabel": "Schedule · Paragraph 5",
              "text": "This Schedule survives termination of the agreement."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "register",
      "code": "WEB-21",
      "title": "The Public Results Page",
      "subtitle": "As anybody sees it",
      "categoryLabel": "WEB PAGE COPY",
      "date": "04 Jun 2027",
      "author": "results.thistlewick.example",
      "headerNotePin": {
        "pinId": "d21-p01",
        "contextLabel": "Public page · Heading",
        "text": "Copied from results.thistlewick.example on 4 June 2027. No sign-in. Six of the trial lofts are shown here. The last column counts visits to each loft’s line."
      },
      "columns": [
        "Loft",
        "Name shown",
        "From Castelnau-Briquet",
        "From Courcy-le-Vent",
        "Birds home",
        "Seen by"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d21-p02",
              "contextLabel": "Public page · 0104 · Loft",
              "text": "0104"
            },
            {
              "pinId": "d21-p03",
              "contextLabel": "Public page · 0104 · Name shown",
              "text": "Tunnard & Son"
            },
            {
              "pinId": "d21-p04",
              "contextLabel": "Public page · 0104 · From Castelnau-Briquet",
              "text": "518 mi 362 yd"
            },
            {
              "pinId": "d21-p05",
              "contextLabel": "Public page · 0104 · From Courcy-le-Vent",
              "text": "154 mi 1111 yd"
            },
            {
              "pinId": "d21-p06",
              "contextLabel": "Public page · 0104 · Birds home",
              "text": "3 of 4"
            },
            {
              "pinId": "d21-p07",
              "contextLabel": "Public page · 0104 · Seen by",
              "text": "412"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d21-p08",
              "contextLabel": "Public page · 0107 · Loft",
              "text": "0107"
            },
            {
              "pinId": "d21-p09",
              "contextLabel": "Public page · 0107 · Name shown",
              "text": "Mrs M. Thirlaway"
            },
            {
              "pinId": "d21-p10",
              "contextLabel": "Public page · 0107 · From Castelnau-Briquet",
              "text": "765 mi 429 yd"
            },
            {
              "pinId": "d21-p11",
              "contextLabel": "Public page · 0107 · From Courcy-le-Vent",
              "text": "370 mi 482 yd"
            },
            {
              "pinId": "d21-p12",
              "contextLabel": "Public page · 0107 · Birds home",
              "text": "3 of 4"
            },
            {
              "pinId": "d21-p13",
              "contextLabel": "Public page · 0107 · Seen by",
              "text": "1306"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d21-p14",
              "contextLabel": "Public page · 0112 · Loft",
              "text": "0112"
            },
            {
              "pinId": "d21-p15",
              "contextLabel": "Public page · 0112 · Name shown",
              "text": "Fr T. Moynagh"
            },
            {
              "pinId": "d21-p16",
              "contextLabel": "Public page · 0112 · From Castelnau-Briquet",
              "text": "628 mi 1530 yd"
            },
            {
              "pinId": "d21-p17",
              "contextLabel": "Public page · 0112 · From Courcy-le-Vent",
              "text": "232 mi 1183 yd"
            },
            {
              "pinId": "d21-p18",
              "contextLabel": "Public page · 0112 · Birds home",
              "text": "3 of 4"
            },
            {
              "pinId": "d21-p19",
              "contextLabel": "Public page · 0112 · Seen by",
              "text": "97"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d21-p20",
              "contextLabel": "Public page · 0118 · Loft",
              "text": "0118"
            },
            {
              "pinId": "d21-p21",
              "contextLabel": "Public page · 0118 · Name shown",
              "text": "C. Ackersley"
            },
            {
              "pinId": "d21-p22",
              "contextLabel": "Public page · 0118 · From Castelnau-Briquet",
              "text": "644 mi 29 yd"
            },
            {
              "pinId": "d21-p23",
              "contextLabel": "Public page · 0118 · From Courcy-le-Vent",
              "text": "255 mi 197 yd"
            },
            {
              "pinId": "d21-p24",
              "contextLabel": "Public page · 0118 · Birds home",
              "text": "4 of 4"
            },
            {
              "pinId": "d21-p25",
              "contextLabel": "Public page · 0118 · Seen by",
              "text": "1288"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d21-p26",
              "contextLabel": "Public page · 0126 · Loft",
              "text": "0126"
            },
            {
              "pinId": "d21-p27",
              "contextLabel": "Public page · 0126 · Name shown",
              "text": "D. Rennison"
            },
            {
              "pinId": "d21-p28",
              "contextLabel": "Public page · 0126 · From Castelnau-Briquet",
              "text": "802 mi 50 yd"
            },
            {
              "pinId": "d21-p29",
              "contextLabel": "Public page · 0126 · From Courcy-le-Vent",
              "text": "408 mi 1007 yd"
            },
            {
              "pinId": "d21-p30",
              "contextLabel": "Public page · 0126 · Birds home",
              "text": "3 of 4"
            },
            {
              "pinId": "d21-p31",
              "contextLabel": "Public page · 0126 · Seen by",
              "text": "143"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d21-p32",
              "contextLabel": "Public page · 0131 · Loft",
              "text": "0131"
            },
            {
              "pinId": "d21-p33",
              "contextLabel": "Public page · 0131 · Name shown",
              "text": "S. Rahimzad"
            },
            {
              "pinId": "d21-p34",
              "contextLabel": "Public page · 0131 · From Castelnau-Briquet",
              "text": "709 mi 546 yd"
            },
            {
              "pinId": "d21-p35",
              "contextLabel": "Public page · 0131 · From Courcy-le-Vent",
              "text": "315 mi 454 yd"
            },
            {
              "pinId": "d21-p36",
              "contextLabel": "Public page · 0131 · Birds home",
              "text": "3 of 4"
            },
            {
              "pinId": "d21-p37",
              "contextLabel": "Public page · 0131 · Seen by",
              "text": "166"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "policy",
      "code": "PLAN-22",
      "title": "Marking Plan: The Gascon, 2027",
      "subtitle": "Tuesday 29 June, all halls",
      "categoryLabel": "MARKING PLAN",
      "date": "01 Jun 2027",
      "author": "Nikhil Deshmane",
      "docControl": {
        "versionPin": {
          "pinId": "d22-p01",
          "contextLabel": "Marking plan · Version",
          "text": "Version 2, for use if the contract is signed"
        },
        "ownerPin": {
          "pinId": "d22-p02",
          "contextLabel": "Marking plan · Owner",
          "text": "N. Deshmane, with B. Oxtaby"
        },
        "reviewCyclePin": {
          "pinId": "d22-p03",
          "contextLabel": "Marking plan · Halls",
          "text": "31 halls, 62 marking officers, two at every table"
        },
        "classificationPin": {
          "pinId": "d22-p04",
          "contextLabel": "Marking plan · Birds",
          "text": "About 2,300"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "At the table",
          "clauses": [
            {
              "pinId": "d22-p05",
              "contextLabel": "Marking plan · Step 1",
              "text": "The owner puts the bird on the table and steps back."
            },
            {
              "pinId": "d22-p06",
              "contextLabel": "Marking plan · Step 2",
              "text": "Read the electronic ring. Read the metal ring aloud. The second officer checks both and signs."
            },
            {
              "pinId": "d22-p07",
              "contextLabel": "Marking plan · Step 3",
              "text": "The electronic ring is the only race ring. This saves about forty seconds a bird."
            },
            {
              "pinId": "d22-p08",
              "contextLabel": "Marking plan · Step 4",
              "text": "Put the bird in the crate, hens with hens. Seal the crate when it holds sixteen."
            }
          ]
        },
        {
          "number": "2",
          "heading": "After the hall",
          "clauses": [
            {
              "pinId": "d22-p09",
              "contextLabel": "Marking plan · Step 5",
              "text": "Crates go to Stafford the same night. The lorries leave on Wednesday 30 June and rest at Castelnau-Briquet on the Thursday."
            },
            {
              "pinId": "d22-p10",
              "contextLabel": "Marking plan · Step 6",
              "text": "Members take their loft units home and leave them switched on."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Refreshments",
          "clauses": [
            {
              "pinId": "d22-p11",
              "contextLabel": "Marking plan · Step 7",
              "text": "Egg or fish paste. The Secretary’s decision is final."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "email",
      "code": "MAIL-23",
      "title": "Emails From Newark",
      "subtitle": "January and May 2027",
      "categoryLabel": "SUPPLIER EMAILS",
      "date": "14 May 2027",
      "author": "Owen Tredgild",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Owen Tredgild <owen@thistlewick.example>",
          "to": "Nikhil Deshmane",
          "cc": "Josie Ackersley",
          "sentAt": "12 Jan 2027 09:14",
          "subject": "Rings for Series 2",
          "headerPin": {
            "pinId": "d23-p01",
            "contextLabel": "Newark · Rings, heading",
            "text": "Owen Tredgild to Nikhil Deshmane, copied to Josie Ackersley, 12 January 2027: Rings for Series 2"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p02",
              "contextLabel": "Newark · Two sorts of ring",
              "text": "Two sorts on offer. The W ring is what we had last year. The marking desk writes a new secret code in it before each race. £1.15 each. The R ring has a number and that is all it has. 38p. We need 6,000."
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "Newark · The time part",
              "text": "Also, if the unit takes its time from the phone network we can leave out the satellite part and save £11 a box. When there is no network it falls back on the sleep clock in the chip."
            }
          ]
        },
        {
          "messageId": "m-02",
          "from": "Nikhil Deshmane <nikhil@thistlewick.example>",
          "to": "Owen Tredgild",
          "cc": "Josie Ackersley",
          "sentAt": "12 Jan 2027 10:02",
          "subject": "RE: Rings for Series 2",
          "headerPin": {
            "pinId": "d23-p04",
            "contextLabel": "Newark · Answer, heading",
            "text": "Nikhil Deshmane to Owen Tredgild, copied to Josie Ackersley, 12 January 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p05",
              "contextLabel": "Newark · The choice",
              "text": "R rings, and leave out the satellite part. Kortrijk want us in profit by the summer and I want us to be here in the autumn."
            }
          ]
        },
        {
          "messageId": "m-03",
          "from": "Josie Ackersley <josie@thistlewick.example>",
          "to": "Nikhil Deshmane",
          "sentAt": "19 Jan 2027 17:40",
          "subject": "I made one",
          "headerPin": {
            "pinId": "d23-p06",
            "contextLabel": "Newark · Josie in January, heading",
            "text": "Josie Ackersley to Nikhil Deshmane, 19 January 2027: I made one"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p07",
              "contextLabel": "Newark · The bench ring",
              "text": "It turns out that I can put any number I like into a blank R ring. It took four minutes and a sandwich, and the pad was perfectly happy with it. I shall keep one on the bench for testing pads."
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "Newark · The sleep clock",
              "text": "I left a unit in the cold store with no signal. The sleep clock does not keep up. That is no trouble in a town."
            }
          ]
        },
        {
          "messageId": "m-04",
          "from": "Nikhil Deshmane <nikhil@thistlewick.example>",
          "to": "Josie Ackersley",
          "sentAt": "19 Jan 2027 18:05",
          "subject": "RE: I made one",
          "headerPin": {
            "pinId": "d23-p09",
            "contextLabel": "Newark · January reply, heading",
            "text": "Nikhil Deshmane to Josie Ackersley, 19 January 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p10",
              "contextLabel": "Newark · The autumn list",
              "text": "Nobody in this sport would do such a thing. They would have to look at each other afterwards. Put both on the list for the autumn."
            }
          ]
        },
        {
          "messageId": "m-05",
          "from": "Nikhil Deshmane <nikhil@thistlewick.example>",
          "to": "Josie Ackersley",
          "sentAt": "14 May 2027 16:20",
          "subject": "Loft 0118",
          "headerPin": {
            "pinId": "d23-p11",
            "contextLabel": "Newark · Loft 0118, heading",
            "text": "Nikhil Deshmane to Josie Ackersley, 14 May 2027: Loft 0118"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p12",
              "contextLabel": "Newark · The job",
              "text": "The pad at 0118 is dead and the race is tomorrow. I know. Owen is at a wedding and there is nobody else. He asked me what time you would come. I said half past ten."
            }
          ]
        },
        {
          "messageId": "m-06",
          "from": "Josie Ackersley <josie@thistlewick.example>",
          "to": "Nikhil Deshmane",
          "sentAt": "14 May 2027 16:31",
          "subject": "RE: Loft 0118",
          "headerPin": {
            "pinId": "d23-p13",
            "contextLabel": "Newark · Josie in May, heading",
            "text": "Josie Ackersley to Nikhil Deshmane, 14 May 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p14",
              "contextLabel": "Newark · Josie’s answer",
              "text": "Then he will be out at half past ten. Fine."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-24",
      "kind": "policy",
      "code": "SET-24",
      "title": "Alight Settings Sheet: Weathervane Union",
      "subtitle": "How the result maker is set up",
      "categoryLabel": "SETTINGS",
      "date": "18 May 2027",
      "author": "Owen Tredgild",
      "docControl": {
        "versionPin": {
          "pinId": "d24-p01",
          "contextLabel": "Settings · Version",
          "text": "Same settings since June 2026, except where a date is given"
        },
        "ownerPin": {
          "pinId": "d24-p02",
          "contextLabel": "Settings · Keeper",
          "text": "O. Tredgild"
        },
        "reviewCyclePin": {
          "pinId": "d24-p03",
          "contextLabel": "Settings · Review",
          "text": "On request"
        },
        "classificationPin": {
          "pinId": "d24-p04",
          "contextLabel": "Settings · Status",
          "text": "Internal, sent on request"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Result maker",
          "clauses": [
            {
              "pinId": "d24-p05",
              "contextLabel": "Settings · Flying time",
              "text": "Flying time is arrival, less release, less darkness."
            },
            {
              "pinId": "d24-p13",
              "contextLabel": "Settings · Timing",
              "text": "Time format: 24 hours with seconds. Elapsed times over 24 hours retain the day count."
            },
            {
              "pinId": "d24-p06",
              "contextLabel": "Settings · Darkness",
              "text": "Darkness starts half an hour after sunset and ends half an hour before sunrise. Position used for the sun: race point."
            },
            {
              "pinId": "d24-p07",
              "contextLabel": "Settings · Distance",
              "text": "The member list holds one distance for each address. It was copied from the Union’s book on 4 January 2027, or measured to the address where the book did not give a single figure."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Pads",
          "clauses": [
            {
              "pinId": "d24-p08",
              "contextLabel": "Settings · Signals",
              "text": "If two signals arrive together, store the stronger."
            },
            {
              "pinId": "d24-p14",
              "contextLabel": "Settings · Pad status",
              "text": "Pad status check at start-up: enabled. Record unit number and battery level."
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "Settings · Ring check",
              "text": "Ring check: if the number is on the member list, accept it."
            },
            {
              "pinId": "d24-p10",
              "contextLabel": "Settings · Battery",
              "text": "Battery: warn at 20%."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Public page",
          "clauses": [
            {
              "pinId": "d24-p11",
              "contextLabel": "Settings · Page columns",
              "text": "Columns: as the committee saw them in February."
            },
            {
              "pinId": "d24-p12",
              "contextLabel": "Settings · Page colour",
              "text": "Page colour: heather. Previous value: mustard. Authority: committee vote."
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-11",
      "title": "The clock result for the Gascon",
      "providerName": "Union Secretary",
      "description": "Last year’s result as the Union worked it out, first eight of the trial lofts.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "Liberation sheets",
      "providerName": "Union Secretary",
      "description": "Written at the two race points: release, wind and light.",
      "slotCost": 1
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "The Courcy result",
      "providerName": "Thistlewick, Newark",
      "description": "May’s result: leading birds, and rings not recorded.",
      "slotCost": 1
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "Loft unit log",
      "providerName": "Thistlewick, Newark",
      "description": "What seven of the loft units recorded in the week of the Courcy race.",
      "slotCost": 2
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "Marking-hall sheet",
      "providerName": "Union Secretary",
      "description": "Ties each electronic ring to a metal ring and to a bird.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "Convoyer’s log",
      "providerName": "Denzil Pellymounter",
      "description": "The lorry’s journey to Courcy and back, from Thursday to Sunday.",
      "slotCost": 2
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "Pages from the distance book",
      "providerName": "Lettice Fairbrass",
      "description": "Eight lofts, where they stand and how far they are from France.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "The clock-setter’s book",
      "providerName": "Ambrose Corderoy",
      "description": "His checks for the Gascon and for Courcy, and what is in the shed.",
      "slotCost": 2
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "A loft diary",
      "providerName": "Peggy Thirlaway",
      "description": "One week in May. She says there is nothing in it but pigeons.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "Schedule 3",
      "providerName": "Thistlewick, Newark",
      "description": "The page that clause 4 of the contract refers to.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "A copy of the public page",
      "providerName": "Thistlewick, Newark",
      "description": "Six lofts, as a stranger would see them.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "This year’s marking plan",
      "providerName": "Thistlewick",
      "description": "What is done to each bird on 29 June, step by step.",
      "slotCost": 2
    },
    {
      "id": "req-13",
      "documentId": "doc-23",
      "title": "Newark workshop emails",
      "providerName": "Owen Tredgild",
      "description": "Six messages about rings, units and a job on race morning.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "Result settings",
      "providerName": "Owen Tredgild",
      "description": "How the result maker, the pads and the public page are set up.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Ambrose Corderoy",
      "role": "Clock-setter",
      "organisation": "The Royal Weathervane Homing Union",
      "location": "The back room, Harrowgill",
      "look": { "skin": 1, "hair": "fringe", "tone": "white", "top": "waistcoat", "colour": "brown", "specs": "round", "beard": "moustache", "lines": true },
      "slotCost": 2,
      "bio": "Seventy-four. Has set the Union’s clocks since 1983. Owns forty tins of oil and one good chair.",
      "openingLine": "Mind the pendulum. Not that one. That one.",
      "defaultPinReaction": "I’ve nothing to add to that. I’m better with things that have a spring in them.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-18"
        ],
        "reaction": "That’s my book. I set down what I did, and I’d not like to wind it any further."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Did you set Mrs Thirlaway’s clock for the Gascon?",
          "response": "I did. Set it, sealed it, checked it. I know what they say. That’s why I had Miss Fairbrass read the seal. She would give her front teeth to catch me out, and she read it and wrote it down and went home.",
          "responsePinId": "p01-qp01",
          "responseContextLabel": "Corderoy · The Gascon clock"
        },
        {
          "id": "p01-q02",
          "prompt": "What did you find when you looked at the loft boxes?",
          "response": "Nobody asked me to look. Two were right. Peggy’s was three minutes and ten seconds behind. Now a clock doesn’t go wrong all at once. It goes wrong a little at a time from the moment you walk away.",
          "responsePinId": "p01-qp02",
          "responseContextLabel": "Corderoy · The loft boxes"
        },
        {
          "id": "p01-q03",
          "prompt": "Where are the clocks that did not reach Newark?",
          "response": "In my shed. Two hundred and eighteen. Their owners wrote KEEP on the form and had no dry place to keep them. Beryl’s had the list since April. She’ll have put it somewhere safe, which is the last anybody will see of it.",
          "responsePinId": "p01-qp03",
          "responseContextLabel": "Corderoy · The shed"
        },
        {
          "id": "p01-q04",
          "prompt": "What were you told about rubber rings for this Gascon?",
          "response": "That there won’t be any. The new box is still in its string. I asked Mr Deshmane why, and he said forty seconds a bird. Forty seconds! I’ve spent longer than that finding my glasses.",
          "responsePinId": "p01-qp04",
          "responseContextLabel": "Corderoy · Rubber rings"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d14-p04",
            "d14-p06",
            "d14-p19",
            "d19-p06"
          ],
          "reaction": "That’s me. Her hip’s bad and the trough is heavy. I go in before she’s up and I’m out again in ten minutes. She doesn’t know. Well. She has never said.",
          "reactionPinId": "p01-rp01",
          "reactionContextLabel": "Corderoy · Shown the loft door times"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d07-p09"
          ],
          "reaction": "Nineteen seventy-one? It was nineteen sixty-nine. And she married the better man, and I set his clock for forty years as well.",
          "reactionPinId": "p01-rp02",
          "reactionContextLabel": "Corderoy · Shown Mr Wragby’s letter"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Denzil Pellymounter",
      "role": "Convoyer",
      "organisation": "The Royal Weathervane Homing Union",
      "location": "The lorry park, Stafford",
      "look": { "skin": 5, "hair": "crop", "tone": "grey", "top": "jumper", "colour": "mustard", "hat": "flat", "beard": "goatee", "lines": true },
      "slotCost": 1,
      "bio": "Fifty-seven. Has driven two and a half million pigeons to France and has not brought one back on purpose.",
      "openingLine": "Climb up. That’s Wilf’s seat, but he’d not mind.",
      "defaultPinReaction": "Nothing to add to that, my lover. I only drive them there. They do the hard half.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-12",
          "doc-16"
        ],
        "reaction": "My name’s on that, my lover. I wrote it down so I could stop thinking about it."
      },
      "questions": [
        {
          "id": "p02-q01",
          "prompt": "What do you do with a bird that is not fit to fly?",
          "response": "Write down the number on her metal ring, put her in the box behind my seat, and take her home myself. I had three at Courcy. One old boy came to his gate on the Sunday and looked at his hen as if she’d got up from the dead. He asked me if I’d told anybody. I said, told them what?",
          "responsePinId": "p02-qp01",
          "responseContextLabel": "Pellymounter · Birds held back"
        },
        {
          "id": "p02-q02",
          "prompt": "Why did the lorry stand at a farm for four hours?",
          "response": "Washing out. You can’t take eighty-two dirty crates on a boat. Wilf and I found that pump in 2003. The three I had aboard were in the shade with a dish of peas. Four hours there or four hours on the quay, and there’s no walnut tree on the quay.",
          "responsePinId": "p02-qp02",
          "responseContextLabel": "Pellymounter · The farm"
        },
        {
          "id": "p02-q03",
          "prompt": "How do you decide when to let them go?",
          "response": "I look at the sky, I ring two people further north, and then I look at the birds. If they’re quiet I wait. Last July I waited for mist and got some very short telephone calls. I’d sooner have the calls.",
          "responsePinId": "p02-qp03",
          "responseContextLabel": "Pellymounter · Letting them go"
        }
      ],
      "pinReactions": [
        {
          "id": "p02-r01",
          "triggerPinIds": [
            "d15-p42",
            "d15-p43",
            "d15-p44",
            "d15-p45",
            "d15-p46"
          ],
          "reaction": "50718? Blue hen, one white feather, trodden wing. She came home sat behind me. We listened to the cricket.",
          "reactionPinId": "p02-rp01",
          "reactionContextLabel": "Pellymounter · Shown the marking line for the blue hen"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Clem Ackersley",
      "role": "Champion fancier",
      "organisation": "Member, Fenny Wickthorpe",
      "location": "His paddock, Fenny Wickthorpe",
      "look": { "skin": 2, "hair": "crop", "tone": "white", "top": "cardigan", "colour": "green", "face": "square", "hat": "flat", "lines": true },
      "slotCost": 1,
      "bio": "Sixty-eight. Six Gascons, forty-one cups, one daughter. The cups are easier to find in the house.",
      "openingLine": "If it’s about the hen, she’s resting.",
      "defaultPinReaction": "I’ve nothing to say about that. I’ve not much to say about anything.",
      "questions": [
        {
          "id": "p03-q01",
          "prompt": "Why have you not shown the winning bird?",
          "response": "She has a bad wing. You can write that down. I haven’t asked for the cup, have I? Nobody’s asked me why not. They’ve only asked each other.",
          "responsePinId": "p03-qp01",
          "responseContextLabel": "Ackersley the elder · The winning bird"
        },
        {
          "id": "p03-q02",
          "prompt": "Where were you on the morning of the Courcy race?",
          "response": "In the car, by the canal, with a flask. The pad was broken and they were sending somebody. I know how many people they’ve got to send. I came back at eleven and the pad was working and the gate was shut properly. She always did shut a gate.",
          "responsePinId": "p03-qp02",
          "responseContextLabel": "Ackersley the elder · Race morning"
        },
        {
          "id": "p03-q03",
          "prompt": "Do you think that you won last year’s Gascon?",
          "response": "No. I had mine at eight minutes to seven, and I was pleased. Then I heard what time Peggy’s came, over all that way, and I did it on the back of a seed packet. She beat me by four yards a minute. I wrote her a card. I put Wilf’s name on it by mistake and sent it anyway.",
          "responsePinId": "p03-qp03",
          "responseContextLabel": "Ackersley the elder · Last year’s Gascon"
        }
      ],
      "pinReactions": [
        {
          "id": "p03-r01",
          "triggerPinIds": [
            "d16-p06",
            "d16-p09"
          ],
          "reaction": "So he wrote it down. Good, that’s his job. She never flew a yard. If I say so, they’ll ask how her number got on my pad, and there was only one person in that loft. I’d sooner have them look at me.",
          "reactionPinId": "p03-rp01",
          "reactionContextLabel": "Ackersley the elder · Shown the convoyer’s log"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Josie Ackersley",
      "role": "Field Technician",
      "organisation": "Thistlewick Timing Ltd",
      "location": "A van outside Newark",
      "look": { "skin": 2, "hair": "curls", "tone": "brown", "top": "hivis", "colour": "orange" },
      "slotCost": 2,
      "bio": "Thirty-one. Can mend most things. Keeps a bag of maize in the glove box and says that it is for the van.",
      "openingLine": "You’ve come from Beryl. Is he well? Don’t tell me.",
      "defaultPinReaction": "Nothing from me on that. I do ladders.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "d23-p06",
          "d23-p07",
          "d23-p08",
          "d23-p13",
          "d23-p14"
        ],
        "reaction": "That’s mine. I’ve nothing to add to it."
      },
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "What did you do at Fenny Wickthorpe on race morning?",
          "response": "Took the cover off, cleared the cable, tried the pad, put the cover back. Twenty-five minutes. His car was gone. There was a clean cup on the wall, upside down, with a biscuit under it.",
          "responsePinId": "p04-qp01",
          "responseContextLabel": "Ackersley the younger · Race morning"
        },
        {
          "id": "p04-q02",
          "prompt": "How does a unit keep time where there is no signal?",
          "response": "It uses the sleep clock. That’s a tiny thing meant for waking the chip up. It dawdles, and the colder it is the more it dawdles. It’s on the autumn list. Most things are.",
          "responsePinId": "p04-qp02",
          "responseContextLabel": "Ackersley the younger · No signal"
        },
        {
          "id": "p04-q03",
          "prompt": "What is different about this year’s rings?",
          "response": "Last year’s had a code in them that changed for every race. This year’s have a number, and you can buy blank ones. I told Nikhil what I thought of that in January, and he put it on a list.",
          "responsePinId": "p04-qp03",
          "responseContextLabel": "Ackersley the younger · This year’s rings"
        }
      ],
      "pinReactions": [
        {
          "id": "p04-r01",
          "triggerPinIds": [
            "d13-p02",
            "d13-p03",
            "d13-p04",
            "d13-p05",
            "d13-p06",
            "d13-p07",
            "d14-p09"
          ],
          "reaction": "Ten forty-one, I was up the ladder with the cover off. Nothing flew in. That’s only me, testing. Whose number is it? No, don’t say. I know whose number it is. Has he had that against his name for three weeks and not told anybody? Oh, Dad.",
          "reactionPinId": "p04-rp01",
          "reactionContextLabel": "Ackersley the younger · Shown the reading at 10:41",
          "early": {
            "questionId": "p04-q01",
            "reaction": "That’s a result. I don’t do results. I fit the pad, I go home, and somebody in the office presses a button. If it’s about who won, you want Nikhil, or you want somebody who’s speaking to him down there.",
            "reactionPinId": "p04-rp03",
            "reactionContextLabel": "Ackersley the younger · Race-day papers"
          }
        },
        {
          "id": "p04-r02",
          "triggerPinIds": [
            "d14-p15",
            "d14-p17",
            "d24-p08"
          ],
          "reaction": "Two rings at once. It keeps the louder and drops the other, and it doesn’t tell anybody. You’d want it to tell somebody.",
          "reactionPinId": "p04-rp02",
          "reactionContextLabel": "Ackersley the younger · Shown two signals"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Peggy Thirlaway",
      "role": "Fancier",
      "organisation": "Member, Harrowgill",
      "location": "The loft, Harrowgill",
      "look": { "skin": 1, "hair": "curls", "tone": "white", "top": "cardigan", "colour": "blue", "specs": "round", "lines": true },
      "slotCost": 2,
      "bio": "Seventy-three. Kept the books for the loft for fifty years and the birds for one. Finds that the birds are easier.",
      "openingLine": "Come in, and shut it behind you. They’ll settle in a minute. So will you.",
      "defaultPinReaction": "I’ve my glasses in the house. Is it good news? Then it’ll keep.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-19"
        ],
        "reaction": "That’s my diary, that is. I’ll not add to it now. It’d be cheating."
      },
      "questions": [
        {
          "id": "p05-q01",
          "prompt": "Was last year’s win really yours?",
          "response": "I think the hen did. Wilf had her ready before he went and I only opened the door. If I’m told that she didn’t, I’ll give it back. But I’d like to be told by a person.",
          "responsePinId": "p05-qp01",
          "responseContextLabel": "Thirlaway · The Gascon"
        },
        {
          "id": "p05-q02",
          "prompt": "How do you know when the Courcy hen came home?",
          "response": "The one o’clock news had finished and it was the gardening. I looked at the wireless clock because he always did. Twenty-four minutes to two.",
          "responsePinId": "p05-qp02",
          "responseContextLabel": "Thirlaway · The wireless"
        },
        {
          "id": "p05-q03",
          "prompt": "Who fills the trough in the mornings?",
          "response": "The fairies. They wear size eleven boots and they whistle hymns. I have not said anything, because then he would have to stop.",
          "responsePinId": "p05-qp03",
          "responseContextLabel": "Thirlaway · The trough"
        }
      ],
      "pinReactions": [
        {
          "id": "p05-r01",
          "triggerPinIds": [
            "d13-p62",
            "d13-p63",
            "d13-p64",
            "d13-p65",
            "d13-p66",
            "d13-p67"
          ],
          "reaction": "I don’t know their numbers with an E. Is it one of mine? All mine are home, love. I count them in every night.",
          "reactionPinId": "p05-rp01",
          "reactionContextLabel": "Thirlaway · Shown the ring not recorded"
        },
        {
          "id": "p05-r02",
          "triggerPinIds": [
            "d15-p12",
            "d15-p13",
            "d15-p14",
            "d15-p15",
            "d15-p16"
          ],
          "reaction": "Him? He’s in 7, behind you, with his chest out. He’s been a father since Monday three weeks ago, and he has not let that hen do a minute of his shift.",
          "reactionPinId": "p05-rp02",
          "reactionContextLabel": "Thirlaway · Shown the marking line for the chequer cock"
        },
        {
          "id": "p05-r03",
          "triggerPinIds": [
            "d18-p09"
          ],
          "reaction": "So the box made me quicker than I was, and put me over Dougal Rennison. Then it’s in my favour and it’s still wrong. Tell Beryl that I’ll send the forty pounds back.",
          "reactionPinId": "p05-rp03",
          "reactionContextLabel": "Thirlaway · Shown the clock book"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Lettice Fairbrass",
      "role": "Distance Officer and editor",
      "organisation": "The Royal Weathervane Homing Union",
      "location": "Her dining table, Ludlow",
      "look": { "skin": 1, "hair": "bun", "tone": "grey", "top": "blazer", "colour": "red", "face": "long", "specs": "half", "extra": "pearls", "lines": true },
      "slotCost": 1,
      "bio": "Seventy-nine. Taught geography to two thousand children and still corrects some of them.",
      "openingLine": "Sit where I can see you. Have you brought a pencil?",
      "defaultPinReaction": "I have nothing to add to that. I would give it a scale and a north point.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-09",
          "doc-17"
        ],
        "reaction": "That is my own work. I measured twice and wrote once."
      },
      "questions": [
        {
          "id": "p06-q01",
          "prompt": "Where do the Skelhorn brothers keep their birds?",
          "response": "Not at Tenter Row. There is no loft at Tenter Row, only the brothers. Arthur is up behind the chapel and Norman is down at the lock. From Courcy there are 1,128 yards between them, and I walked every one with a wheel.",
          "responsePinId": "p06-qp01",
          "responseContextLabel": "Fairbrass · The Skelhorns"
        },
        {
          "id": "p06-q02",
          "prompt": "Did you read the seal on Mrs Thirlaway’s clock?",
          "response": "I did. It was whole and the number was right. I should have been delighted to find otherwise. I have not cared for Mr Corderoy since 1994, but he does not cheat.",
          "responsePinId": "p06-qp02",
          "responseContextLabel": "Fairbrass · The seal"
        },
        {
          "id": "p06-q03",
          "prompt": "Why was the Courcy result not in the newsletter?",
          "response": "Mr Deshmane told me that I must first have a letter from a gentleman in Kortrijk. I have been to Kortrijk. It has a nice bridge. I do not see what it has to do with my newsletter.",
          "responsePinId": "p06-qp03",
          "responseContextLabel": "Fairbrass · The letter"
        }
      ],
      "pinReactions": [
        {
          "id": "p06-r01",
          "triggerPinIds": [
            "d21-p02",
            "d21-p03",
            "d21-p04",
            "d21-p05",
            "d21-p06",
            "d21-p07",
            "d21-p08",
            "d21-p09",
            "d21-p10",
            "d21-p11",
            "d21-p12",
            "d21-p13",
            "d21-p14",
            "d21-p15",
            "d21-p16",
            "d21-p17",
            "d21-p18",
            "d21-p19",
            "d21-p20",
            "d21-p21",
            "d21-p22",
            "d21-p23",
            "d21-p24",
            "d21-p25",
            "d21-p26",
            "d21-p27",
            "d21-p28",
            "d21-p29",
            "d21-p30",
            "d21-p31",
            "d21-p32",
            "d21-p33",
            "d21-p34",
            "d21-p35",
            "d21-p36",
            "d21-p37"
          ],
          "reaction": "Two distances for each of us, to the yard, for all the world to read? And I have just explained in print what one does with two. I shall need a cup of tea.",
          "reactionPinId": "p06-rp01",
          "reactionContextLabel": "Fairbrass · Shown the public page"
        },
        {
          "id": "p06-r02",
          "triggerPinIds": [
            "d11-p02",
            "d11-p03",
            "d11-p04",
            "d11-p05",
            "d11-p06",
            "d11-p07",
            "d11-p08",
            "d11-p09",
            "d11-p10",
            "d11-p11",
            "d06-p02",
            "d06-p03",
            "d06-p04",
            "d06-p05",
            "d06-p06",
            "d06-p07",
            "d06-p08",
            "d06-p09",
            "d06-p10",
            "d06-p11",
            "d05-p03"
          ],
          "reaction": "I worked out Peggy’s velocity myself, twice, and Beryl did it a third time on another day. Nobody makes the same mistake three times. Not in pencil.",
          "reactionPinId": "p06-rp02",
          "reactionContextLabel": "Fairbrass · Shown the Gascon result"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Nikhil Deshmane",
      "role": "Founder",
      "organisation": "Thistlewick Timing Ltd",
      "location": "The office, Newark",
      "look": { "skin": 4, "hair": "short", "tone": "black", "top": "shirt", "colour": "mint", "beard": "stubble" },
      "slotCost": 1,
      "bio": "Thirty-eight. His uncle flew pigeons in Leicester and lost a race to a stopped clock. Has not had a weekend since.",
      "openingLine": "Sorry, sorry, move the boxes. How is everybody? Did they like the report?",
      "defaultPinReaction": "I’d have to ask Owen. Owen knows where that lives.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "doc-05",
          "doc-22",
          "d23-p04",
          "d23-p05",
          "d23-p09",
          "d23-p10",
          "d23-p11",
          "d23-p12"
        ],
        "reaction": "That one’s mine. I’d leave it as it is. Nothing to add."
      },
      "questions": [
        {
          "id": "p07-q01",
          "prompt": "Why do the two Gascon results differ?",
          "response": "It has to be the sums. They work it out with a pencil. Ours does all the sums the same way every time: sunset, sunrise, everything. We never even had to ask the Union for its darkness, it just knows.",
          "responsePinId": "p07-qp01",
          "responseContextLabel": "Deshmane · The two results"
        },
        {
          "id": "p07-q02",
          "prompt": "Who owns Thistlewick?",
          "response": "I have forty per cent. The rest is with people in Belgium who love the sport. They came in when I could not pay the wages. They have never told me how to time a pigeon.",
          "responsePinId": "p07-qp02",
          "responseContextLabel": "Deshmane · The owners"
        },
        {
          "id": "p07-q03",
          "prompt": "What would members do if the service failed in the middle of the Gascon?",
          "response": "Go back to their clocks. Mr Corderoy has a shed full, I hear. Why are you looking at me like that?",
          "responsePinId": "p07-qp03",
          "responseContextLabel": "Deshmane · If it fails"
        }
      ],
      "pinReactions": [
        {
          "id": "p07-r01",
          "triggerPinIds": [
            "d24-p06"
          ],
          "reaction": "At the race point, yes. That is where the race is. Isn’t it?",
          "reactionPinId": "p07-rp01",
          "reactionContextLabel": "Deshmane · Shown the settings for darkness"
        },
        {
          "id": "p07-r02",
          "triggerPinIds": [
            "d12-p04",
            "d04-p12"
          ],
          "reaction": "Stafford? But nobody flies from Stafford. Ours is taken where the race starts. That must be better. Mustn’t it?",
          "reactionPinId": "p07-rp02",
          "reactionContextLabel": "Deshmane · Shown the almanac hours"
        },
        {
          "id": "p07-r03",
          "triggerPinIds": [
            "d23-p07",
            "d23-p10",
            "d23-p03",
            "d23-p08",
            "d23-p02"
          ],
          "reaction": "Yes. She told me both things in January, on one day. Then I sat down in May and signed that page, because I wanted the answers to be true by the time that anybody read them. I was going to do it in the autumn. I really was.",
          "reactionPinId": "p07-rp03",
          "reactionContextLabel": "Deshmane · Shown the January emails"
        },
        {
          "id": "p07-r04",
          "triggerPinIds": [
            "d22-p07"
          ],
          "reaction": "It was meant to be kind. Two rings are a nuisance to a bird. I never thought about the thimble.",
          "reactionPinId": "p07-rp04",
          "reactionContextLabel": "Deshmane · Shown the marking plan"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says 344 clocks were collected and only 126 reached it."
      },
      {
        "id": "c-02",
        "text": "The supplier says a loft unit is right to the second at every loft."
      },
      {
        "id": "c-03",
        "text": "The supplier says a loft unit keeps its arrivals until there is a signal."
      },
      {
        "id": "c-04",
        "text": "The supplier says a member who wishes to keep a clock may do so."
      },
      {
        "id": "c-05",
        "text": "The supplier says a result is ready eleven minutes after the close."
      },
      {
        "id": "c-06",
        "text": "The supplier says a ring cannot be read without its bird."
      },
      {
        "id": "c-07",
        "text": "The supplier says a unit’s battery lasts three days without mains power."
      },
      {
        "id": "c-08",
        "text": "The supplier says every distance is measured to the loft, to the yard."
      },
      {
        "id": "c-09",
        "text": "The supplier says every ring that crosses the pad is read, including two at once."
      },
      {
        "id": "c-10",
        "text": "The supplier says it works out results by the Union’s own rules, darkness included."
      },
      {
        "id": "c-11",
        "text": "The supplier says its questionnaire is true as far as its founder knows."
      },
      {
        "id": "c-12",
        "text": "The supplier says members can go back to their sealed clocks if the service fails during a race."
      },
      {
        "id": "c-13",
        "text": "The supplier says seven trial birds were lost on the way home from Courcy."
      },
      {
        "id": "c-14",
        "text": "The supplier says the data is kept in two data centres in England."
      },
      {
        "id": "c-15",
        "text": "The supplier says the first two places in the Gascon changed because the Union works by hand."
      },
      {
        "id": "c-16",
        "text": "The supplier says the pad and the sealed clock agreed at all 24 lofts in the Gascon."
      },
      {
        "id": "c-17",
        "text": "The supplier says the public page shows no address, no postcode and no map."
      },
      {
        "id": "c-18",
        "text": "The supplier says the Union can take its race records away without charge."
      },
      {
        "id": "c-19",
        "text": "The supplier says the Union owns all of its own race data."
      },
      {
        "id": "c-20",
        "text": "The supplier says there is no need to check a unit after a race."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A sealed clock can only be set by Mr Corderoy, and the plan gives him no time to set them."
      },
      {
        "id": "e-02",
        "text": "A sealed clock is no longer owned by enough members, because the supplier has collected them."
      },
      {
        "id": "e-03",
        "text": "A sealed clock times a rubber ring put on at marking, and the plan sends the birds to France without one."
      },
      {
        "id": "e-04",
        "text": "Each loft on the public page has its distance from one race point, which places it only on a wide circle."
      },
      {
        "id": "e-05",
        "text": "Each loft on the public page has its distance from two race points, which is enough to find it on a map."
      },
      {
        "id": "e-06",
        "text": "Each loft on the public page is shown with the middle of its member’s postcode."
      },
      {
        "id": "e-07",
        "text": "More than two hundred collected clocks were never handed in, and the newsletter’s figure is wrong."
      },
      {
        "id": "e-08",
        "text": "More than two hundred collected clocks were sold by the clock-setter before the van came."
      },
      {
        "id": "e-09",
        "text": "Mr Deshmane was never told of two faults that his staff had found, and he signed the questionnaire in good faith."
      },
      {
        "id": "e-10",
        "text": "Mr Deshmane was told of two faults in January, before he signed the questionnaire, and he put both off."
      },
      {
        "id": "e-11",
        "text": "Mr Deshmane was told of two faults in May, after he signed the questionnaire, and he put both off."
      },
      {
        "id": "e-12",
        "text": "Mrs Thirlaway’s unit had gained time without a signal, and its arrival time is nearly two minutes late."
      },
      {
        "id": "e-13",
        "text": "Mrs Thirlaway’s unit had lost time without a signal, and its arrival time is more than three minutes early."
      },
      {
        "id": "e-14",
        "text": "Mrs Thirlaway’s unit had lost time without a signal, and its arrival time is nearly two minutes early."
      },
      {
        "id": "e-15",
        "text": "Results of every year would belong to a Belgian auction house, and the Union would need its consent to print them."
      },
      {
        "id": "e-16",
        "text": "Results of every year would belong to the supplier’s founder, and the Union would need his consent to print them."
      },
      {
        "id": "e-17",
        "text": "Results would belong to a Belgian auction house for the three years of the contract, and then return to the Union."
      },
      {
        "id": "e-18",
        "text": "Somebody from the supplier opened Mrs Thirlaway’s loft soon after five in the morning on three days."
      },
      {
        "id": "e-19",
        "text": "Somebody who does not know Mrs Thirlaway opened her loft soon after five in the morning on three days."
      },
      {
        "id": "e-20",
        "text": "The lorry stood at a farm for four hours because the convoyer had missed his boat."
      },
      {
        "id": "e-21",
        "text": "The lorry stood at a farm for four hours with birds aboard that had no water."
      },
      {
        "id": "e-22",
        "text": "The Skelhorn brothers were both given the distance to Norman’s loft, and by their own lofts Arthur was faster."
      },
      {
        "id": "e-23",
        "text": "The Skelhorn brothers were both given the distance to their shared house, and by their own lofts Arthur was faster."
      },
      {
        "id": "e-24",
        "text": "The Skelhorn brothers were both given the distance to their shared house, and by their own lofts Norman was still faster."
      },
      {
        "id": "e-25",
        "text": "The Thirlaway cock came home after the race had closed, and the pad was right to leave him out."
      },
      {
        "id": "e-26",
        "text": "The Thirlaway cock did not come home, and the second signal at the pad was a stray."
      },
      {
        "id": "e-27",
        "text": "The Thirlaway cock was home on the Saturday, and the pad stored one ring when two birds landed together."
      },
      {
        "id": "e-28",
        "text": "The two Gascon results differ at the top because Mrs Thirlaway’s sealed clock was set slow."
      },
      {
        "id": "e-29",
        "text": "The two Gascon results take off different hours of darkness, and the supplier’s are those of the race point in France."
      },
      {
        "id": "e-30",
        "text": "The two Gascon results take off different hours of darkness, and the supplier’s are those of the winner’s own loft."
      },
      {
        "id": "e-31",
        "text": "The two Gascon results take off different hours of darkness, and the Union’s are those of the wrong night."
      },
      {
        "id": "e-32",
        "text": "The winning ring at Courcy had been taken off the hen and put on another bird that flew in her place."
      },
      {
        "id": "e-33",
        "text": "The winning ring at Courcy was a second copy, read at the loft while the hen was in the lorry."
      },
      {
        "id": "e-34",
        "text": "The winning ring at Courcy was on the hen herself, who had been let go before the others."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A dishonest member could win with a bird that had never flown."
      },
      {
        "id": "m-02",
        "text": "A foreign owner could decide whether the Union may print its own history."
      },
      {
        "id": "m-03",
        "text": "A member could be favoured because a relative works for the supplier."
      },
      {
        "id": "m-04",
        "text": "An officer of the Union could be favouring a friend."
      },
      {
        "id": "m-05",
        "text": "Arrivals could be missed whenever the mains power fails."
      },
      {
        "id": "m-06",
        "text": "Birds could suffer in the lorry on a hot day."
      },
      {
        "id": "m-07",
        "text": "Birds that are safe at home could be written off, and one of them could be a winner."
      },
      {
        "id": "m-08",
        "text": "Families with more than one loft could be placed in the wrong order."
      },
      {
        "id": "m-09",
        "text": "Members could be left without the clocks that they own."
      },
      {
        "id": "m-10",
        "text": "Near lofts could be placed above far ones whenever a race runs into a second day."
      },
      {
        "id": "m-11",
        "text": "Older members could give up racing because the unit is hard to use."
      },
      {
        "id": "m-12",
        "text": "Personal data could leave the United Kingdom without safeguards."
      },
      {
        "id": "m-13",
        "text": "Prize money could be paid late because the committee cannot meet."
      },
      {
        "id": "m-14",
        "text": "Remote lofts could be placed by times that nobody has checked."
      },
      {
        "id": "m-15",
        "text": "The biggest race of the year could end with no times at all."
      },
      {
        "id": "m-16",
        "text": "The committee could vote without hearing of faults that the supplier had already found."
      },
      {
        "id": "m-17",
        "text": "The Union could be unable to take its records to another supplier."
      },
      {
        "id": "m-18",
        "text": "Thieves could find a member’s birds without asking anybody."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A ring takes a new code at every marking, and a pad refuses a copied ring in front of us, before Alight decides any race."
    },
    {
      "id": "k-02",
      "text": "A second convoyer, named before the first race, travels with the birds and records water and rest every hour."
    },
    {
      "id": "k-03",
      "text": "Darkness is worked out for the place that our rules name, and the 2026 Gascon is run again and agrees with ours before any result is printed."
    },
    {
      "id": "k-04",
      "text": "Every bird carries a rubber ring, and the sealed clocks decide the 2027 Gascon, with Alight beside them for comparison only."
    },
    {
      "id": "k-05",
      "text": "The clauses that give race results to a Rights Holder are struck out before signature, so that results of every year stay with the Union."
    },
    {
      "id": "k-06",
      "text": "The loft pads are replaced with faster ones, timed against a sealed clock at ten lofts before the first race."
    },
    {
      "id": "k-07",
      "text": "Thistlewick considers members’ privacy when it designs public pages, and welcomes suggestions."
    },
    {
      "id": "k-08",
      "text": "Thistlewick keeps its loft units as accurate as conditions allow."
    }
  ],
  "midweek": {
    "kind": "departure",
    "personId": "person-02",
    "email": {
      "subject": "Denzil has the lorry out from Thursday",
      "body": [
        "A note for your diary. Denzil Pellymounter leaves for France on Thursday with the birds for a small race on Saturday, which we time by the clocks as usual. He does not answer the telephone when he is driving, and he will not be back until Sunday.",
        "He can still be booked until the end of Wednesday. If you had not planned to see him, nothing changes."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
