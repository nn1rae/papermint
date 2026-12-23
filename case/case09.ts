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
    ]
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
      "tileAccent": "amber",
      "portraitVariant": 3,
      "slotCost": 2,
      "bio": "Seventy-four. Has set the Union’s clocks since 1983. Owns forty tins of oil and one good chair.",
      "openingLine": "Mind the pendulum. Not that one. That one.",
      "defaultPinReaction": "It hasn’t got a spring in it. I’d not like to say.",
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
            "d14-p19"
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
      "tileAccent": "mint",
      "portraitVariant": 2,
      "slotCost": 1,
      "bio": "Fifty-seven. Has driven two and a half million pigeons to France and has not brought one back on purpose.",
      "openingLine": "Climb up. That’s Wilf’s seat, but he’d not mind.",
      "defaultPinReaction": "Couldn’t tell you, my lover. I only drive them there. They do the hard half.",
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
      "tileAccent": "coral",
      "portraitVariant": 5,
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 1,
      "slotCost": 2,
      "bio": "Thirty-one. Can mend most things. Keeps a bag of maize in the glove box and says that it is for the van.",
      "openingLine": "You’ve come from Beryl. Is he well? Don’t tell me.",
      "defaultPinReaction": "That’s office. I do ladders.",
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
      "tileAccent": "white",
      "portraitVariant": 4,
      "slotCost": 2,
      "bio": "Seventy-three. Kept the books for the loft for fifty years and the birds for one. Finds that the birds are easier.",
      "openingLine": "Come in, and shut it behind you. They’ll settle in a minute. So will you.",
      "defaultPinReaction": "I’ve my glasses in the house. Is it good news? Then it’ll keep.",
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
      "tileAccent": "mint",
      "portraitVariant": 3,
      "slotCost": 1,
      "bio": "Seventy-nine. Taught geography to two thousand children and still corrects some of them.",
      "openingLine": "Sit where I can see you. Have you brought a pencil?",
      "defaultPinReaction": "It has no scale and no north point. I cannot help you.",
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
            "d06-p11"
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 2,
      "slotCost": 1,
      "bio": "Thirty-eight. His uncle flew pigeons in Leicester and lost a race to a stopped clock. Has not had a weekend since.",
      "openingLine": "Sorry, sorry, move the boxes. How is everybody? Did they like the report?",
      "defaultPinReaction": "I’d have to ask Owen. Owen knows where that lives.",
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
            "d12-p04"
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
            "d23-p08"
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
        "text": "Somebody from the supplier opened Mrs Thirlaway’s loft before dawn on three days."
      },
      {
        "id": "e-19",
        "text": "Somebody who does not know Mrs Thirlaway opened her loft before dawn on three days."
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
  "encodedSolution": "dd1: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"
};
