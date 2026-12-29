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
