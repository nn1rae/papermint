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
      "tileAccent": "white",
      "portraitVariant": 4,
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
      "tileAccent": "mint",
      "portraitVariant": 3,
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
