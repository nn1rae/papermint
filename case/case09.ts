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
            "text": "Every ring that crosses the pad is read, including two at once."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · TIM-02 notes",
            "text": "Pigeons do like company."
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
            "text": "We do not expect it."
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
            "text": "Owen Tredgild keeps the settings sheet. Nobody has to look anything up."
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
            "text": "Owen has been to one of them. He said that it hummed."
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
        "text": "Edited by Miss L. Fairbrass. Corrections are welcome and are usually wrong."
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
              "text": "Race Records means ring numbers and arrival times. Race Records belong to the Union."
            },
            {
              "pinId": "d10-p08",
              "contextLabel": "Contract · Clause 4.2",
              "text": "Results means anything worked out from Race Records of any year, including velocities, places and averages. Results belong to the Rights Holder named in Schedule 3."
            },
            {
              "pinId": "d10-p09",
              "contextLabel": "Contract · Clause 4.3",
              "text": "Schedule 3 is available on request."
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
              "text": "Thistlewick pays £15 for each clock that a member gives up."
            },
            {
              "pinId": "d10-p11",
              "contextLabel": "Contract · Clause 6.2",
              "text": "A member who wishes to keep a clock may do so."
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
              "text": "Either side may leave at the end of a season with 90 days’ notice."
            },
            {
              "pinId": "d10-p13",
              "contextLabel": "Contract · Clause 8.2",
              "text": "On leaving, the Union receives its Race Records as a spreadsheet, without charge."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d10-p14",
          "contextLabel": "Contract · Drafting note",
          "text": "Draft 3 corrects the spelling of “pigeon” in clause 2."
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
          "text": "Sent on request"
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
              "text": "The Rights Holder may use Results in its sale catalogues and pedigrees, and may license them to others."
            },
            {
              "pinId": "d20-p06",
              "contextLabel": "Schedule · Paragraph 2",
              "text": "The Union may print, show or recite Results when the Rights Holder has agreed in writing. A request is answered within 28 days."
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
              "text": "The Union’s result books from 1898 to 2025 were copied by Thistlewick in February 2027 and are treated in the same way."
            },
            {
              "pinId": "d20-p08",
              "contextLabel": "Schedule · Paragraph 4",
              "text": "The books themselves have been returned. One pressed feather was found in the volume for 1953 and has been put back."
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
              "text": "This Schedule continues when the contract ends."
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
          "text": "When somebody asks"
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
              "text": "Colour: heather. Changed from mustard after a vote."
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
      "slotCost": 2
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
      "slotCost": 2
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
      "slotCost": 2
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "Result settings",
      "providerName": "Owen Tredgild",
      "description": "How the result maker, the pads and the public page are set up.",
      "slotCost": 2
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
