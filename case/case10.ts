import type { CaseDefinition } from '../src/engine/types';

export const CASE_10: CaseDefinition = {
  "id": "haverthwick-bellglass-2027",
  "title": "She Opens When She Likes",
  "clientOrganisation": "Haverthwick Glasshouses",
  "clientSector": "Victorian glasshouse garden",
  "supplierName": "Quillfrond Controls Ltd",
  "proposedService": "Bellglass: glasshouse climate, plant records and timed night entry",
  "dataHeldSummary": "Names and addresses of night visitors, records of 4,100 plants, and control of heat, vents, mist and the gate",
  "contractValueSummary": "£84,000 over three years",
  "decisionDeadlineSummary": "Friday 10 September 2027, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "In a glasshouse in Hull a plant called Boadicea is about to open for the first time. She will flower for two nights and smell of something dead. The head grower trusts a stick. The supplier trusts a camera. Her old apprentice is sitting outside in a van, the night keeper is losing his job, and the queue in the yard cannot agree about the smell. The garden has to decide by Friday who will look after her.",
  "managerName": "Theodora Keelby",
  "managerRole": "Director",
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
      "08:00 STICK",
      "13:00 MIST",
      "19:00 QUEUE"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "Tropic House",
      "kindLabel": "GLASS · TWO TITANS",
      "city": "Hull",
      "summary": "Banana leaves the size of doors, a narrow path and a green bud taller than the Director.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Boiler Room",
      "kindLabel": "ONE CHAIR · ONE THERMOMETER",
      "city": "Hull",
      "summary": "Warm pipes, a night book and a shelf of poetry behind the grease.",
      "tileAccent": "amber"
    },
    {
      "id": "place-03",
      "name": "The Yard",
      "kindLabel": "THE QUEUE",
      "city": "Hull",
      "summary": "Folding chairs along a brick wall. Everybody has an opinion.",
      "tileAccent": "coral"
    },
    {
      "id": "place-04",
      "name": "Quillfrond",
      "kindLabel": "SUPPLIER",
      "city": "Selby",
      "summary": "A big screen with a plant on it and a van that is usually somewhere else.",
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
      "title": "Before She Opens",
      "subtitle": "Please read this first",
      "categoryLabel": "INTERNAL MEMO",
      "date": "06 Sep 2027",
      "author": "Theodora Keelby",
      "fromRole": "Theodora Keelby, Director",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Quillfrond Controls Ltd, Selby"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Bellglass: glasshouse climate, plant records and timed night entry"
          }
        },
        {
          "label": "Value",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Value",
            "text": "£84,000 over three years"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 10 September 2027, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The plant",
          "text": "We have a titan arum in bud for the first time in the garden’s 158 years. She is called Boadicea. When she opens she will be taller than I am, she will smell of something dead, and it will all be over in two nights. There are people at the gate already. Some have brought chairs."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The proposal",
          "text": "Quillfrond wants to run the houses for us with a system called Bellglass. It has kept our plant records since January, the heat, vents and mist since 1 July, and the evening gate since 3 August, all on trial. If we sign on Friday it will run the night opening too, from Saturday."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · The two heights",
          "text": "Rosalia Hebblewick, our head grower, measures the bud each morning with a stick. Quillfrond measures it with a camera. This morning she said 2.04 metres and they said 3.09. She measures from the soil and they measure from the floor, so I am told that both are right."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The people",
          "text": "You should know how we stand with each other. Jude Ollerenshaw was Rosalia’s apprentice for five years, and then he went to work for Quillfrond. She has not said his name since. Zbigniew Torbicz has kept the boilers at night for twenty-one years, and his post ends this month if we sign. Constance Plimsaul has drawn the plants here every day since January. She sees most things and mentions about half."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · The smell",
          "text": "Everybody asks me about the smell. I have had eggs, cabbage, old drains and an uncle in Goole. Adaeze has a box of cards from visitors. I have a cold and cannot help."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Memo · The question",
          "text": "Should we sign with Quillfrond on Friday? Tell us yes, no, or yes with conditions. This is about three years and not one flower. Yes means that they start on Saturday. Yes with conditions means that we can rely on what they tell us, and that they start when the faults are mended. No means that we cannot rely on it, and we go on without them. If something cannot wait until Friday, put it at the top of your report and I will act on it the same hour. Ask for any paper you like and speak to anybody. You will not have time for all of it, and nor will she."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Bellglass",
      "subtitle": "Answers from Quillfrond Controls Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "27 Aug 2027",
      "author": "Ivo Lonsborough",
      "respondentOrg": "Quillfrond Controls Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Ivo Lonsborough, managing director, 27 August 2027. True to the best of my knowledge."
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "CLI-01",
          "domain": "Climate",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · CLI-01 question",
            "text": "How do you know that the houses are at the right temperature?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · CLI-01 response",
            "text": "Our probes are right to within half a degree."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · CLI-01 notes",
            "text": "We compared them with your keeper’s thermometer in July."
          }
        },
        {
          "rowId": "r-02",
          "refCode": "CLI-02",
          "domain": "Climate",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · CLI-02 question",
            "text": "Why has the Tropic House been cooler on some evenings in August?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · CLI-02 response",
            "text": "Warm air leaves when the Yard door is opened for evening visitors."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · CLI-02 notes",
            "text": "It comes back to 25 degrees within the hour or so."
          }
        },
        {
          "rowId": "r-03",
          "refCode": "CLI-03",
          "domain": "Climate",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · CLI-03 question",
            "text": "Why is the garden burning more gas than last summer?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · CLI-03 response",
            "text": "Your night keeper lights the old boiler out of habit."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · CLI-03 notes",
            "text": "The heat pumps do not need it."
          }
        },
        {
          "rowId": "r-04",
          "refCode": "WAT-01",
          "domain": "Water",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · WAT-01 question",
            "text": "How is the mist made safe for people to breathe?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · WAT-01 response",
            "text": "All mist water passes under an ultraviolet lamp first."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · WAT-01 notes",
            "text": "The lamp has run without a fault since 1 July."
          }
        },
        {
          "rowId": "r-05",
          "refCode": "PLA-01",
          "domain": "The plant",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · PLA-01 question",
            "text": "When will the titan arum open?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · PLA-01 response",
            "text": "On the night of Saturday 11 September."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · PLA-01 notes",
            "text": "The camera measures her to the centimetre every morning. Nobody needs to use a stick."
          }
        },
        {
          "rowId": "r-06",
          "refCode": "PLA-02",
          "domain": "Plant records",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · PLA-02 question",
            "text": "How do you know which plant is which?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · PLA-02 response",
            "text": "Every plant has its own tag, so its history goes wherever the plant goes."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · PLA-02 notes",
            "text": "The records were loaded in January from the garden’s own ledger."
          }
        },
        {
          "rowId": "r-07",
          "refCode": "SYS-01",
          "domain": "System",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · SYS-01 question",
            "text": "What happens when you update the system?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · SYS-01 response",
            "text": "Updates are kept away from events. September’s will be finished two nights before the plant opens."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · SYS-01 notes",
            "text": "The August update went in as planned."
          }
        },
        {
          "rowId": "r-08",
          "refCode": "SYS-02",
          "domain": "Alerts",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · SYS-02 question",
            "text": "Will a smelly plant set off the alarms?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · SYS-02 response",
            "text": "No. Bloom mode quiets the smell alerts from the plant and leaves every safety alert on."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · SYS-02 notes",
            "text": "It will be on from 30 August. The engineer’s handbook explains the settings."
          }
        },
        {
          "rowId": "r-09",
          "refCode": "ENT-01",
          "domain": "Night entry",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · ENT-01 question",
            "text": "How many people will be in the Tropic House at once?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · ENT-01 response",
            "text": "Never more than 60. Each visit lasts 20 minutes."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · ENT-01 notes",
            "text": "Parties of 60 go in every 20 minutes."
          }
        },
        {
          "rowId": "r-10",
          "refCode": "ENT-02",
          "domain": "Night entry",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · ENT-02 question",
            "text": "Could one ticket be used twice?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · ENT-02 response",
            "text": "No. The gate refuses a ticket that has been used."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · ENT-02 notes",
            "text": "Card payments are taken by the garden’s own till, so we never see a card number."
          }
        },
        {
          "rowId": "r-11",
          "refCode": "DAT-01",
          "domain": "Visitors",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · DAT-01 question",
            "text": "What do you do with visitors’ names and addresses?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · DAT-01 response",
            "text": "They are used for entry and for nothing else."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · DAT-01 notes",
            "text": "They are kept in the United Kingdom."
          }
        },
        {
          "rowId": "r-12",
          "refCode": "OWN-01",
          "domain": "Ownership",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · OWN-01 question",
            "text": "Who owns you, and do they take part in the service?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · OWN-01 response",
            "text": "Ambermoor Heat owns most of our shares. It has no part in running the houses."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · OWN-01 notes",
            "text": "They are very hands-off."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "diagram",
      "code": "PLAN-03",
      "title": "Water, Heat, Air and Gate",
      "subtitle": "How Bellglass is joined to the houses",
      "categoryLabel": "SYSTEM PLAN",
      "date": "02 Aug 2027",
      "author": "Jude Ollerenshaw",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "Haverthwick Glasshouses with Bellglass, as fitted. Drawn by J. Ollerenshaw, 2 August 2027."
      },
      "isSitePlan": true,
      "viewBoxWidth": 980,
      "viewBoxHeight": 552,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone COMING IN",
          "label": "COMING IN",
          "sublabel": "Water, power and air",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 512
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone PLANT ROOM",
          "label": "PLANT ROOM",
          "sublabel": "Behind the Tropic House",
          "x": 372,
          "y": 20,
          "width": 232,
          "height": 512
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Plan · Zone GOING OUT",
          "label": "GOING OUT",
          "sublabel": "To the houses and beyond",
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
          "contextLabel": "Plan · Box Town water",
          "label": "Town water",
          "sublabel": "Hull mains, chalk",
          "nodeType": "external",
          "x": 30,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a2",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Rain tank",
          "label": "Rain tank",
          "sublabel": "6,000 litres, in the warm",
          "nodeType": "data",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a3",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Heat pumps",
          "label": "Heat pumps",
          "sublabel": "Electric, 96 kW",
          "nodeType": "external",
          "x": 30,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a4",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box Air heads 1, 2 and 3",
          "label": "Air heads 1, 2 and 3",
          "sublabel": "Smell and damp, indoors",
          "nodeType": "edge",
          "x": 30,
          "y": 348,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a5",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Air head 4",
          "label": "Air head 4",
          "sublabel": "Natural gas, boiler lobby",
          "nodeType": "edge",
          "x": 30,
          "y": 440,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-b1",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box Ultraviolet lamp",
          "label": "Ultraviolet lamp",
          "sublabel": "On at all hours",
          "nodeType": "compute",
          "x": 386,
          "y": 72,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b2",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box Rain pump",
          "label": "Rain pump",
          "sublabel": "Runs on demand",
          "nodeType": "compute",
          "x": 386,
          "y": 164,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b3",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box House controller",
          "label": "House controller",
          "sublabel": "10.60.1.10",
          "nodeType": "compute",
          "x": 386,
          "y": 256,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b4",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box Alert box",
          "label": "Alert box",
          "sublabel": "10.60.1.14",
          "nodeType": "ops",
          "x": 386,
          "y": 348,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b5",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box Exit lamps",
          "label": "Exit lamps",
          "sublabel": "On their own batteries",
          "nodeType": "ops",
          "x": 386,
          "y": 440,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-c1",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Mist valve, side A",
          "label": "Mist valve, side A",
          "sublabel": "To the mist nozzles",
          "nodeType": "edge",
          "x": 756,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c2",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Mist valve, side B",
          "label": "Mist valve, side B",
          "sublabel": "To the mist nozzles",
          "nodeType": "edge",
          "x": 756,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c3",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Box Bellglass office",
          "label": "Bellglass office",
          "sublabel": "Selby, 203.0.113.60",
          "nodeType": "external",
          "x": 756,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c4",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Box Duty phone",
          "label": "Duty phone",
          "sublabel": "Quillfrond, all hours",
          "nodeType": "client",
          "x": 756,
          "y": 348,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c5",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Box Yard gate",
          "label": "Yard gate",
          "sublabel": "Tickets read here",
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
          "pinId": "d03-p20",
          "contextLabel": "Plan · Link To the lamp",
          "fromNodeId": "n-a1",
          "toNodeId": "n-b1",
          "label": "To the lamp",
          "protocol": "Pipe"
        },
        {
          "id": "e-02",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Link From the lamp",
          "fromNodeId": "n-b1",
          "toNodeId": "n-c1",
          "label": "From the lamp",
          "protocol": "Pipe"
        },
        {
          "id": "e-03",
          "pinId": "d03-p22",
          "contextLabel": "Plan · Link From the tank",
          "fromNodeId": "n-a2",
          "toNodeId": "n-b2",
          "label": "From the tank",
          "protocol": "Pipe"
        },
        {
          "id": "e-04",
          "pinId": "d03-p23",
          "contextLabel": "Plan · Link From the pump",
          "fromNodeId": "n-b2",
          "toNodeId": "n-c2",
          "label": "From the pump",
          "protocol": "Pipe"
        },
        {
          "id": "e-05",
          "pinId": "d03-p24",
          "contextLabel": "Plan · Link Heat asked for",
          "fromNodeId": "n-a3",
          "toNodeId": "n-b3",
          "label": "Heat asked for",
          "protocol": "Cable"
        },
        {
          "id": "e-06",
          "pinId": "d03-p25",
          "contextLabel": "Plan · Link House log",
          "fromNodeId": "n-b3",
          "toNodeId": "n-c3",
          "label": "House log",
          "protocol": "Internet"
        },
        {
          "id": "e-07",
          "pinId": "d03-p26",
          "contextLabel": "Plan · Link Readings",
          "fromNodeId": "n-a4",
          "toNodeId": "n-b4",
          "label": "Readings",
          "protocol": "Cable"
        },
        {
          "id": "e-08",
          "pinId": "d03-p27",
          "contextLabel": "Plan · Link Alerts",
          "fromNodeId": "n-b4",
          "toNodeId": "n-c4",
          "label": "Alerts",
          "protocol": "Phone"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p28",
          "contextLabel": "Plan · Note on mist",
          "text": "The mist valve takes from one side at a time. The rain side was fitted for the ferns, which dislike hard water."
        },
        {
          "pinId": "d03-p29",
          "contextLabel": "Plan · Note on heads",
          "text": "All four air heads report through the alert box."
        },
        {
          "pinId": "d03-p30",
          "contextLabel": "Plan · Note on power",
          "text": "The exit lamps have batteries. The pool fountain, the pumps and the gate have none and stop when the mains stops."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "policy",
      "code": "RULE-04",
      "title": "Rules of the Houses",
      "subtitle": "What is kept, what is shut and who may touch it",
      "categoryLabel": "GARDEN RULES",
      "date": "02 Mar 2026",
      "author": "Theodora Keelby",
      "docControl": {
        "versionPin": {
          "pinId": "d04-p01",
          "contextLabel": "Rules · Edition",
          "text": "Nineteenth edition, 2 March 2026"
        },
        "ownerPin": {
          "pinId": "d04-p02",
          "contextLabel": "Rules · Keeper",
          "text": "The Director"
        },
        "reviewCyclePin": {
          "pinId": "d04-p03",
          "contextLabel": "Rules · Review",
          "text": "Every spring, before the hoses come out"
        },
        "classificationPin": {
          "pinId": "d04-p04",
          "contextLabel": "Rules · Posted",
          "text": "On the potting shed door, under the calendar"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "People",
          "clauses": [
            {
              "pinId": "d04-p05",
              "contextLabel": "Rules · Opening days",
              "text": "The garden is closed to visitors on Mondays."
            },
            {
              "pinId": "d04-p06",
              "contextLabel": "Rules · Tropic House limit",
              "text": "Not more than 90 people may be in the Tropic House at one time. The path is narrow and there are two ways out. Fire assessment, 2 March 2026."
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "Rules · Night keeper",
              "text": "A keeper is on site from sunset to sunrise."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Plants",
          "clauses": [
            {
              "pinId": "d04-p08",
              "contextLabel": "Rules · Titan warmth",
              "text": "A titan arum in bud is kept at 22 degrees or above, night and day. A cold night can stop her opening at all."
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "Rules · Lent plants",
              "text": "Some of our plants are lent to us. The lender’s terms come first, in all things."
            },
            {
              "pinId": "d04-p10",
              "contextLabel": "Rules · Labels",
              "text": "The label goes in the pot."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Heat",
          "clauses": [
            {
              "pinId": "d04-p11",
              "contextLabel": "Rules · Old boiler",
              "text": "The old boiler is there in case the heat pumps fall short. Only the night keeper lights it."
            },
            {
              "pinId": "d04-p12",
              "contextLabel": "Rules · Gas",
              "text": "If you smell gas, shut the red valve, clear the building and ring the gas emergency service from the street."
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "Rules · Roof gear",
              "text": "Each roof vent has a brass wheel. The wheels are to be greased at Easter."
            }
          ]
        },
        {
          "number": "4",
          "heading": "Animals",
          "clauses": [
            {
              "pinId": "d04-p14",
              "contextLabel": "Rules · Mulch",
              "text": "The cat may go anywhere except the Lily House. He knows why."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-05",
      "kind": "certificate",
      "code": "TEST-05",
      "title": "Night Opening Test Statement",
      "subtitle": "With descriptions of the pictures for screen readers",
      "categoryLabel": "TEST STATEMENT",
      "date": "20 Aug 2027",
      "author": "Quillfrond Controls Ltd",
      "issuerName": "Quillfrond Controls Ltd",
      "standardTitle": "Exit lamps and gate with the mains switched off",
      "certificateNumberPin": {
        "pinId": "d05-p01",
        "contextLabel": "Test · Number",
        "text": "QC-NOT-0817"
      },
      "registeredEntityPin": {
        "pinId": "d05-p02",
        "contextLabel": "Test · Place",
        "text": "Haverthwick Glasshouses, Hull. Lily House and Tropic House."
      },
      "scopeStatementPin": {
        "pinId": "d05-p03",
        "contextLabel": "Test · Result",
        "text": "On Tuesday 17 August 2027 the mains was switched off at 22:30 with eleven people on the night route. The exit lamps stayed lit for the full 60 minutes. The gate opened by hand."
      },
      "coveredLocationsPin": {
        "pinId": "d05-p04",
        "contextLabel": "Test · Pictures 1 to 3",
        "text": "Picture 1: eleven people in coats at the Yard gate. Picture 2: the main switch, in the off position, with a thumb. Picture 3: the exit sign over the Tropic House door."
      },
      "validityDatesPin": {
        "pinId": "d05-p05",
        "contextLabel": "Test · Picture 4",
        "text": "Picture 4, given as 23:20 on 17 August: the Lily House with its exit lamps lit. In the pool is one giant lily flower, open, deep pink all through. The fountain beside it is playing."
      },
      "accreditationNotePin": {
        "pinId": "d05-p06",
        "contextLabel": "Test · Sign-off",
        "text": "Tested by our own staff, with the garden’s night keeper present."
      },
      "signatory": "Ivo Lonsborough, managing director"
    },
    {
      "id": "doc-06",
      "kind": "notes",
      "code": "QUEUE-06",
      "title": "Queue Marshal’s Notes",
      "subtitle": "The preview and the first five days of the queue",
      "categoryLabel": "QUEUE NOTES",
      "date": "05 Sep 2027",
      "author": "Gulliver Stainthorpe",
      "meetingLocation": "The Yard gate, on an upturned pot",
      "attendeesPin": {
        "pinId": "d06-p01",
        "contextLabel": "Queue · Title line",
        "text": "G. Stainthorpe, marshal, second-year student of English. Whistle, clicker, umbrella."
      },
      "agendaItems": [
        {
          "heading": "Friends’ preview, Saturday 28 August",
          "entries": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Queue · Ribbons",
              "text": "Parties of 15, a ribbon for each. I counted them in and out at the Tropic House door. Nobody was asked to leave."
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Queue · Red ribbons",
              "text": "Red in at 18:00. The last one out at 18:50."
            },
            {
              "pinId": "d06-p04",
              "contextLabel": "Queue · Blue ribbons",
              "text": "Blue in at 18:20. The last one out at 19:12. A lady had stopped to sing to the plant."
            },
            {
              "pinId": "d06-p05",
              "contextLabel": "Queue · Yellow ribbons",
              "text": "Yellow in at 18:40. The last one out at 19:28."
            }
          ]
        },
        {
          "heading": "The queue, from Wednesday 1 September",
          "entries": [
            {
              "pinId": "d06-p06",
              "contextLabel": "Queue · Hours",
              "text": "The queue may look at the bud from 18:00 to 21:00 each evening. It waits in the yard, along the boiler lobby wall, and goes in by the Yard door."
            },
            {
              "pinId": "d06-p07",
              "contextLabel": "Queue · Smells in the yard",
              "text": "Thursday. I asked the queue what it could smell. Eggs, eggs, cabbage, eggs, and “my first flat”. The eggs were all standing at the lobby end. It is the most anybody has got out of a wall."
            },
            {
              "pinId": "d06-p08",
              "contextLabel": "Queue · Smells inside",
              "text": "Friday. I asked nine people who were standing right beside her. Not one could smell anything. A boy cried."
            },
            {
              "pinId": "d06-p09",
              "contextLabel": "Queue · Old ticket",
              "text": "Sunday, 20:15. I tried ticket 0212 a second time to see what the gate would do. It said USED and would not open. I had to go round."
            },
            {
              "pinId": "d06-p10",
              "contextLabel": "Queue · Marriage",
              "text": "Two people who disagreed about cabbage on Thursday came back on Sunday together."
            }
          ]
        },
        {
          "heading": "Things people ask",
          "entries": [
            {
              "pinId": "d06-p11",
              "contextLabel": "Queue · Commonest question",
              "text": "“Is it open yet?” I have started keeping a tally. 611."
            },
            {
              "pinId": "d06-p12",
              "contextLabel": "Queue · Mulch in the queue",
              "text": "Mulch goes in and out through the bars of the gate. Children ask if he has a ticket. I say that he has a season."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d06-p13",
          "contextLabel": "Queue · To do",
          "text": "More pots to sit on. A better whistle. Ask Mrs Broadribb what I say when it does open."
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "email",
      "code": "POST-07",
      "title": "Letters to the Director",
      "subtitle": "Late August and early September",
      "categoryLabel": "DIRECTOR’S POST",
      "date": "05 Sep 2027",
      "author": "Theodora Keelby",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Dr Iolanthe Wraxby, Brackenthorpe Botanic Garden, Sheffield",
          "to": "Theodora Keelby",
          "sentAt": "30 August 2027",
          "subject": "Two matters",
          "headerPin": {
            "pinId": "d07-p01",
            "contextLabel": "Post · Wraxby heading",
            "text": "From Dr Iolanthe Wraxby, Brackenthorpe Botanic Garden, Sheffield, 30 August 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p02",
              "contextLabel": "Post · Wraxby on pollen",
              "text": "First. In June 2025 our titan flowered and we took six packets of pollen from her. I went to the freezer on Friday for packet 4 and it is not there. One person from outside our staff was in that house during the flowering, and that was Jude Ollerenshaw, on the Thursday evening. He now works for a firm that would like a titan of its own to show people. I make no accusation. I ask you to look in his bag."
            },
            {
              "pinId": "d07-p03",
              "contextLabel": "Post · Wraxby on Grizelda",
              "text": "Secondly. How is Grizelda? I have not had a word about her since Easter. She was lent to you and not given. I should like to hear that she is well, and I should like to hear it from Rosalia."
            }
          ],
          "signature": "Iolanthe Wraxby, Curator"
        },
        {
          "messageId": "m-02",
          "from": "Zbigniew Torbicz, night keeper",
          "to": "Theodora Keelby",
          "sentAt": "2 September 2027",
          "subject": "Letter for wrong man",
          "headerPin": {
            "pinId": "d07-p04",
            "contextLabel": "Post · Torbicz heading",
            "text": "From Zbigniew Torbicz, night keeper, 2 September 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p05",
              "contextLabel": "Post · Torbicz on the letter",
              "text": "Director, a letter came to the potting shed for a Mr M. Ulch. There is no Mr Ulch here. I asked everybody. It is from Ambermoor Heat of Selby. They say that he visited a warm garden and now he can have a warm home, with a heat pump, for £89 a month. I have put it on the nail."
            },
            {
              "pinId": "d07-p06",
              "contextLabel": "Post · Torbicz on the gas",
              "text": "I read in the supplier’s paper that I burn gas from habit. I have habits. This is not one. Look in my book."
            }
          ],
          "signature": "Z. Torbicz"
        },
        {
          "messageId": "m-03",
          "from": "Montague Skeffling, trustee",
          "to": "Theodora Keelby",
          "sentAt": "3 September 2027",
          "subject": "The world is coming",
          "headerPin": {
            "pinId": "d07-p07",
            "contextLabel": "Post · Skeffling heading",
            "text": "From Montague Skeffling, trustee, 3 September 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p08",
              "contextLabel": "Post · Skeffling on publicity",
              "text": "Theodora! Two newspapers and a man from Rotterdam. Saturday is perfect, Saturday is a gift, do not let her go off on a weekday. I have told everybody Saturday. We must sign with Quillfrond before then or who will work the gate? I dream about her now. Last night she had my mother’s voice."
            },
            {
              "pinId": "d07-p09",
              "contextLabel": "Post · Skeffling on pictures",
              "text": "My daughter has the cameras ready. As I have said before, the garden will own every picture we take of Boadicea and may sell them how it likes."
            }
          ],
          "signature": "Monty"
        },
        {
          "messageId": "m-04",
          "from": "Constance Plimsaul, volunteer",
          "to": "Theodora Keelby",
          "sentAt": "5 September 2027",
          "subject": "My stool",
          "headerPin": {
            "pinId": "d07-p10",
            "contextLabel": "Post · Plimsaul heading",
            "text": "From Constance Plimsaul, volunteer, 5 September 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p11",
              "contextLabel": "Post · Plimsaul on the stool",
              "text": "Dear Theodora, would you ask the young man with the whistle not to give my stool to the queue? I am seventy-nine and I need it for the bud. I have one page left in this book and I had thought that it would be enough."
            }
          ],
          "signature": "C. Plimsaul"
        }
      ]
    },
    {
      "id": "doc-08",
      "kind": "orgchart",
      "code": "WHO-08",
      "title": "Who Is Who",
      "subtitle": "The garden and Quillfrond",
      "categoryLabel": "PEOPLE",
      "date": "06 Sep 2027",
      "author": "Theodora Keelby",
      "entityHeaderPin": {
        "pinId": "d08-p01",
        "contextLabel": "Who · Heading",
        "text": "Two organisations and nine people."
      },
      "nodes": [
        {
          "id": "n-01",
          "pinId": "d08-p02",
          "contextLabel": "Who · Theodora Keelby",
          "roleTitle": "Director",
          "holderName": "Theodora Keelby",
          "department": "Haverthwick",
          "meta": "Since 2021. Signs things",
          "tier": 0
        },
        {
          "id": "n-02",
          "pinId": "d08-p03",
          "contextLabel": "Who · Rosalia Hebblewick",
          "roleTitle": "Head Grower",
          "holderName": "Rosalia Hebblewick",
          "department": "Haverthwick",
          "meta": "Since 1998. Off work with her knee from 22 January to 2 May this year",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-03",
          "pinId": "d08-p04",
          "contextLabel": "Who · Zbigniew Torbicz",
          "roleTitle": "Night Keeper",
          "holderName": "Zbigniew Torbicz",
          "department": "Haverthwick",
          "meta": "Since 2006. Boilers, vents, locks, foxes",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-04",
          "pinId": "d08-p05",
          "contextLabel": "Who · Adaeze Broadribb",
          "roleTitle": "Front of House Manager",
          "holderName": "Adaeze Broadribb",
          "department": "Haverthwick",
          "meta": "Since 2023. Tickets, tea, tempers. Tried out the new gate before anybody else",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-05",
          "pinId": "d08-p06",
          "contextLabel": "Who · Constance Plimsaul",
          "roleTitle": "Volunteer",
          "holderName": "Constance Plimsaul",
          "department": "Haverthwick",
          "meta": "Draws the plants. Was a tracer in a shipyard for thirty-one years",
          "parentId": "n-02",
          "tier": 2
        },
        {
          "id": "n-06",
          "pinId": "d08-p07",
          "contextLabel": "Who · Gulliver Stainthorpe",
          "roleTitle": "Marshal",
          "holderName": "Gulliver Stainthorpe",
          "department": "Haverthwick",
          "meta": "Until term starts",
          "parentId": "n-04",
          "tier": 2
        },
        {
          "id": "n-07",
          "pinId": "d08-p08",
          "contextLabel": "Who · Montague Skeffling",
          "roleTitle": "Trustee",
          "holderName": "Montague Skeffling",
          "department": "Haverthwick",
          "meta": "Runs Skeffling & Daughter, photographers",
          "tier": 0
        },
        {
          "id": "n-08",
          "pinId": "d08-p09",
          "contextLabel": "Who · Ivo Lonsborough",
          "roleTitle": "Managing Director",
          "holderName": "Ivo Lonsborough",
          "department": "Quillfrond, Selby",
          "meta": "Started the firm in 2019",
          "tier": 0
        },
        {
          "id": "n-09",
          "pinId": "d08-p10",
          "contextLabel": "Who · Jude Ollerenshaw",
          "roleTitle": "Installations Engineer",
          "holderName": "Jude Ollerenshaw",
          "department": "Quillfrond, Selby",
          "meta": "Since September 2024. Apprentice at Haverthwick, 2019 to 2024",
          "parentId": "n-08",
          "tier": 1
        }
      ],
      "footnotes": [
        {
          "pinId": "d08-p11",
          "contextLabel": "Who · Note on Ambermoor",
          "text": "Ambermoor Heat of Selby has owned 70 per cent of Quillfrond since February 2026. It sells heat pumps, and it pays some of its customers to use less electricity in the evening."
        },
        {
          "pinId": "d08-p12",
          "contextLabel": "Who · Note on Mr Skeffling",
          "text": "Quillfrond paid Mr Skeffling’s firm £4,800 in May for pictures of the trial. I am told that he voted for the trial in June. The trustees’ minutes are with the Secretary."
        },
        {
          "pinId": "d08-p13",
          "contextLabel": "Who · Note on the lodging",
          "text": "Rosalia Hebblewick and Dr Wraxby of Brackenthorpe trained together and shared a room and a motorbike from 1986 to 1988. Rosalia kept the motorbike."
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "register",
      "code": "BLOOM-09",
      "title": "Bloom Bulletin",
      "subtitle": "Boadicea by camera, issued every morning",
      "categoryLabel": "SUPPLIER BULLETIN",
      "date": "06 Sep 2027",
      "author": "Quillfrond Controls Ltd",
      "headerNotePin": {
        "pinId": "d09-p01",
        "contextLabel": "Bulletin · Forecast",
        "text": "She is still putting on nine or ten centimetres a day. Our curve has her stopping at about 3.5 metres and opening on the night of Saturday 11 September. The smell in the yard is hers already. 312 tickets are reserved."
      },
      "columns": [
        "Morning",
        "Tip above the floor",
        "Gain in a day",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d09-p02",
              "contextLabel": "Bulletin · 30 Aug · Morning",
              "text": "Mon 30 Aug"
            },
            {
              "pinId": "d09-p03",
              "contextLabel": "Bulletin · 30 Aug · Tip above the floor",
              "text": "237 cm"
            },
            {
              "pinId": "d09-p04",
              "contextLabel": "Bulletin · 30 Aug · Gain in a day",
              "text": "12 cm"
            },
            {
              "pinId": "d09-p05",
              "contextLabel": "Bulletin · 30 Aug · Remark",
              "text": "Bloom mode on"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d09-p06",
              "contextLabel": "Bulletin · 31 Aug · Morning",
              "text": "Tue 31 Aug"
            },
            {
              "pinId": "d09-p07",
              "contextLabel": "Bulletin · 31 Aug · Tip above the floor",
              "text": "249 cm"
            },
            {
              "pinId": "d09-p08",
              "contextLabel": "Bulletin · 31 Aug · Gain in a day",
              "text": "12 cm"
            },
            {
              "pinId": "d09-p09",
              "contextLabel": "Bulletin · 31 Aug · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d09-p10",
              "contextLabel": "Bulletin · 01 Sep · Morning",
              "text": "Wed 1 Sep"
            },
            {
              "pinId": "d09-p11",
              "contextLabel": "Bulletin · 01 Sep · Tip above the floor",
              "text": "260 cm"
            },
            {
              "pinId": "d09-p12",
              "contextLabel": "Bulletin · 01 Sep · Gain in a day",
              "text": "11 cm"
            },
            {
              "pinId": "d09-p13",
              "contextLabel": "Bulletin · 01 Sep · Remark",
              "text": "Queue opens"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d09-p14",
              "contextLabel": "Bulletin · 02 Sep · Morning",
              "text": "Thu 2 Sep"
            },
            {
              "pinId": "d09-p15",
              "contextLabel": "Bulletin · 02 Sep · Tip above the floor",
              "text": "270 cm"
            },
            {
              "pinId": "d09-p16",
              "contextLabel": "Bulletin · 02 Sep · Gain in a day",
              "text": "10 cm"
            },
            {
              "pinId": "d09-p17",
              "contextLabel": "Bulletin · 02 Sep · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d09-p18",
              "contextLabel": "Bulletin · 03 Sep · Morning",
              "text": "Fri 3 Sep"
            },
            {
              "pinId": "d09-p19",
              "contextLabel": "Bulletin · 03 Sep · Tip above the floor",
              "text": "278 cm"
            },
            {
              "pinId": "d09-p20",
              "contextLabel": "Bulletin · 03 Sep · Gain in a day",
              "text": "8 cm"
            },
            {
              "pinId": "d09-p21",
              "contextLabel": "Bulletin · 03 Sep · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d09-p22",
              "contextLabel": "Bulletin · 04 Sep · Morning",
              "text": "Sat 4 Sep"
            },
            {
              "pinId": "d09-p23",
              "contextLabel": "Bulletin · 04 Sep · Tip above the floor",
              "text": "290 cm"
            },
            {
              "pinId": "d09-p24",
              "contextLabel": "Bulletin · 04 Sep · Gain in a day",
              "text": "12 cm"
            },
            {
              "pinId": "d09-p25",
              "contextLabel": "Bulletin · 04 Sep · Remark",
              "text": "Strong day"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d09-p26",
              "contextLabel": "Bulletin · 05 Sep · Morning",
              "text": "Sun 5 Sep"
            },
            {
              "pinId": "d09-p27",
              "contextLabel": "Bulletin · 05 Sep · Tip above the floor",
              "text": "300 cm"
            },
            {
              "pinId": "d09-p28",
              "contextLabel": "Bulletin · 05 Sep · Gain in a day",
              "text": "10 cm"
            },
            {
              "pinId": "d09-p29",
              "contextLabel": "Bulletin · 05 Sep · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d09-p30",
              "contextLabel": "Bulletin · 06 Sep · Morning",
              "text": "Mon 6 Sep"
            },
            {
              "pinId": "d09-p31",
              "contextLabel": "Bulletin · 06 Sep · Tip above the floor",
              "text": "309 cm"
            },
            {
              "pinId": "d09-p32",
              "contextLabel": "Bulletin · 06 Sep · Gain in a day",
              "text": "9 cm"
            },
            {
              "pinId": "d09-p33",
              "contextLabel": "Bulletin · 06 Sep · Remark",
              "text": "On course for Saturday"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-10",
      "kind": "policy",
      "code": "CON-10",
      "title": "Bellglass Contract: Draft for Signature",
      "subtitle": "The schedules that touch the night opening",
      "categoryLabel": "SUPPLIER CONTRACT",
      "date": "25 Aug 2027",
      "author": "Quillfrond Controls Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d10-p01",
          "contextLabel": "Contract · Draft",
          "text": "Draft 4, for signature on 10 September 2027"
        },
        "ownerPin": {
          "pinId": "d10-p02",
          "contextLabel": "Contract · Parties",
          "text": "The Haverthwick Trust and Quillfrond Controls Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d10-p03",
          "contextLabel": "Contract · Term",
          "text": "Three years from signature, £84,000 in all"
        },
        "classificationPin": {
          "pinId": "d10-p04",
          "contextLabel": "Contract · Marking",
          "text": "Confidential to the parties"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Climate",
          "clauses": [
            {
              "pinId": "d10-p05",
              "contextLabel": "Contract · Clause 1.1",
              "text": "Quillfrond sets the heat, vents and mist in every house by day and by night."
            },
            {
              "pinId": "d10-p06",
              "contextLabel": "Contract · Clause 1.2",
              "text": "Quillfrond may change a setting for up to two hours at a time to save energy."
            },
            {
              "pinId": "d10-p07",
              "contextLabel": "Contract · Clause 1.3",
              "text": "From signature the garden need not keep anybody on site at night."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Updates",
          "clauses": [
            {
              "pinId": "d10-p08",
              "contextLabel": "Contract · Clause 2.1",
              "text": "Bellglass is updated on the second Thursday of every month, from 22:00 to 02:00."
            },
            {
              "pinId": "d10-p09",
              "contextLabel": "Contract · Clause 2.2",
              "text": "A date can be moved if the garden asks seven days before."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Night entry",
          "clauses": [
            {
              "pinId": "d10-p10",
              "contextLabel": "Contract · Clause 3.1",
              "text": "Night opening is from 20:00 to 04:00 for as long as the plant is open."
            },
            {
              "pinId": "d10-p11",
              "contextLabel": "Contract · Clause 3.2",
              "text": "A party of 60 enters the Tropic House every 20 minutes. The gate lets in the next party by the clock."
            },
            {
              "pinId": "d10-p12",
              "contextLabel": "Contract · Clause 3.3",
              "text": "Quillfrond keeps £1.50 of every ticket."
            }
          ]
        },
        {
          "number": "4",
          "heading": "Leaving",
          "clauses": [
            {
              "pinId": "d10-p13",
              "contextLabel": "Contract · Clause 4.1",
              "text": "Either side may leave with 60 days’ notice. The garden is given all its plant records as a spreadsheet."
            },
            {
              "pinId": "d10-p14",
              "contextLabel": "Contract · Clause 4.2",
              "text": "The brass wheels on the roof vents stay where they are."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-11",
      "kind": "register",
      "code": "CHART-11",
      "title": "Bud Chart",
      "subtitle": "A stick, a pencil and a clean pair of knees",
      "categoryLabel": "GROWER’S CHART",
      "date": "06 Sep 2027",
      "author": "Rosalia Hebblewick",
      "headerNotePin": {
        "pinId": "d11-p01",
        "contextLabel": "Chart · Heading",
        "text": "Measured from the soil to the tip, with the same stick, by me. The pot is 84 cm from the floor to the soil and I have not counted it."
      },
      "columns": [
        "8 in the morning",
        "Tip above the soil",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d11-p02",
              "contextLabel": "Chart · 30 Aug · 8 in the morning",
              "text": "Mon 30 Aug"
            },
            {
              "pinId": "d11-p03",
              "contextLabel": "Chart · 30 Aug · Tip above the soil",
              "text": "153 cm"
            },
            {
              "pinId": "d11-p04",
              "contextLabel": "Chart · 30 Aug · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d11-p05",
              "contextLabel": "Chart · 31 Aug · 8 in the morning",
              "text": "Tue 31 Aug"
            },
            {
              "pinId": "d11-p06",
              "contextLabel": "Chart · 31 Aug · Tip above the soil",
              "text": "165 cm"
            },
            {
              "pinId": "d11-p07",
              "contextLabel": "Chart · 31 Aug · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d11-p08",
              "contextLabel": "Chart · 01 Sep · 8 in the morning",
              "text": "Wed 1 Sep"
            },
            {
              "pinId": "d11-p09",
              "contextLabel": "Chart · 01 Sep · Tip above the soil",
              "text": "176 cm"
            },
            {
              "pinId": "d11-p10",
              "contextLabel": "Chart · 01 Sep · Remark",
              "text": "Cold last night at supper time, right by ten"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d11-p11",
              "contextLabel": "Chart · 02 Sep · 8 in the morning",
              "text": "Thu 2 Sep"
            },
            {
              "pinId": "d11-p12",
              "contextLabel": "Chart · 02 Sep · Tip above the soil",
              "text": "186 cm"
            },
            {
              "pinId": "d11-p13",
              "contextLabel": "Chart · 02 Sep · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d11-p14",
              "contextLabel": "Chart · 03 Sep · 8 in the morning",
              "text": "Fri 3 Sep"
            },
            {
              "pinId": "d11-p15",
              "contextLabel": "Chart · 03 Sep · Tip above the soil",
              "text": "194 cm"
            },
            {
              "pinId": "d11-p16",
              "contextLabel": "Chart · 03 Sep · Remark",
              "text": "Colour coming in the frill"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d11-p17",
              "contextLabel": "Chart · 04 Sep · 8 in the morning",
              "text": "Sat 4 Sep"
            },
            {
              "pinId": "d11-p18",
              "contextLabel": "Chart · 04 Sep · Tip above the soil",
              "text": "199 cm"
            },
            {
              "pinId": "d11-p19",
              "contextLabel": "Chart · 04 Sep · Remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d11-p20",
              "contextLabel": "Chart · 05 Sep · 8 in the morning",
              "text": "Sun 5 Sep"
            },
            {
              "pinId": "d11-p21",
              "contextLabel": "Chart · 05 Sep · Tip above the soil",
              "text": "202 cm"
            },
            {
              "pinId": "d11-p22",
              "contextLabel": "Chart · 05 Sep · Remark",
              "text": "Outer leaf papery at the edge"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d11-p23",
              "contextLabel": "Chart · 06 Sep · 8 in the morning",
              "text": "Mon 6 Sep"
            },
            {
              "pinId": "d11-p24",
              "contextLabel": "Chart · 06 Sep · Tip above the soil",
              "text": "204 cm"
            },
            {
              "pinId": "d11-p25",
              "contextLabel": "Chart · 06 Sep · Remark",
              "text": "First bract hanging loose"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "log",
      "code": "LOG-12",
      "title": "House Log",
      "subtitle": "What Bellglass did and what it noticed",
      "categoryLabel": "SYSTEM LOG",
      "date": "06 Sep 2027",
      "author": "Bellglass house controller",
      "systemName": "Bellglass house controller, 10.60.1.10",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "contextLabel": "Log · Range",
        "text": "12 August to 6 September 2027, 07:00. Selected lines. Any setting not mentioned again has not been changed since. An air head reads as a percentage of its own danger level."
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "Log · Line 01",
          "timestamp": "12 Aug 22:00:04",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Update 5.2",
          "target": "Bellglass",
          "outcome": "STARTED",
          "detail": "Tropic House at 25.1"
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "Log · Line 02",
          "timestamp": "12 Aug 22:01:10",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Start-up position",
          "target": "Roof vents",
          "outcome": "OPEN",
          "detail": "All twelve"
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "Log · Line 03",
          "timestamp": "12 Aug 22:01:12",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Start-up position",
          "target": "Air fans",
          "outcome": "OFF",
          "detail": "–"
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "Log · Line 04",
          "timestamp": "12 Aug 22:01:15",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Start-up position",
          "target": "Mist valve",
          "outcome": "SIDE B",
          "detail": "–"
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "Log · Line 05",
          "timestamp": "12 Aug 23:40:00",
          "actor": "Probe 1",
          "sourceIp": "10.60.1.21",
          "action": "Reading",
          "target": "Tropic House",
          "outcome": "17.8",
          "detail": "Outside 13.0. Vents shut by hand gear"
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "Log · Line 06",
          "timestamp": "13 Aug 01:52:30",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Update 5.2",
          "target": "Bellglass",
          "outcome": "FINISHED",
          "detail": "Vents and fans returned to plan"
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "Log · Line 07",
          "timestamp": "17 Aug 22:30:04",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Mains",
          "target": "Lily House and Tropic House",
          "outcome": "LOST",
          "detail": "Controller on its own battery"
        },
        {
          "pinId": "d12-p09",
          "contextLabel": "Log · Line 08",
          "timestamp": "17 Aug 22:55:31",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Mains",
          "target": "Lily House and Tropic House",
          "outcome": "BACK",
          "detail": "–"
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "Log · Line 09",
          "timestamp": "19 Aug 17:30:00",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Set point",
          "target": "Heat pumps",
          "outcome": "25 TO 20",
          "detail": "Source P2. Back to 25 at 19:00"
        },
        {
          "pinId": "d12-p11",
          "contextLabel": "Log · Line 10",
          "timestamp": "19 Aug 18:40:00",
          "actor": "Probe 1",
          "sourceIp": "10.60.1.21",
          "action": "Reading",
          "target": "Tropic House",
          "outcome": "21.1",
          "detail": "–"
        },
        {
          "pinId": "d12-p12",
          "contextLabel": "Log · Line 11",
          "timestamp": "23 Aug 18:00:00",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Set point",
          "target": "Heat pumps",
          "outcome": "25 TO 20",
          "detail": "Source P2. Back to 25 at 19:30"
        },
        {
          "pinId": "d12-p13",
          "contextLabel": "Log · Line 12",
          "timestamp": "26 Aug 17:30:00",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Set point",
          "target": "Heat pumps",
          "outcome": "25 TO 20",
          "detail": "Source P2. Back to 25 at 19:00"
        },
        {
          "pinId": "d12-p14",
          "contextLabel": "Log · Line 13",
          "timestamp": "30 Aug 09:00:12",
          "actor": "Bellglass office",
          "sourceIp": "203.0.113.60",
          "action": "Bloom mode",
          "target": "Alert box",
          "outcome": "ON",
          "detail": "Until 12 Sep"
        },
        {
          "pinId": "d12-p15",
          "contextLabel": "Log · Line 14",
          "timestamp": "31 Aug 18:00:00",
          "actor": "House controller",
          "sourceIp": "10.60.1.10",
          "action": "Set point",
          "target": "Heat pumps",
          "outcome": "25 TO 20",
          "detail": "Source P2. Back to 25 at 19:30"
        },
        {
          "pinId": "d12-p16",
          "contextLabel": "Log · Line 15",
          "timestamp": "31 Aug 19:00:00",
          "actor": "Probe 1",
          "sourceIp": "10.60.1.21",
          "action": "Reading",
          "target": "Tropic House",
          "outcome": "20.8",
          "detail": "–"
        },
        {
          "pinId": "d12-p17",
          "contextLabel": "Log · Line 16",
          "timestamp": "01 Sep 06:10:44",
          "actor": "Air head 4",
          "sourceIp": "10.60.1.34",
          "action": "Reading 12, limit 10",
          "target": "Alert box",
          "outcome": "HELD",
          "detail": "Bloom mode"
        },
        {
          "pinId": "d12-p18",
          "contextLabel": "Log · Line 17",
          "timestamp": "02 Sep 19:45:09",
          "actor": "Air head 4",
          "sourceIp": "10.60.1.34",
          "action": "Reading 14, limit 10",
          "target": "Alert box",
          "outcome": "HELD",
          "detail": "Bloom mode"
        },
        {
          "pinId": "d12-p19",
          "contextLabel": "Log · Line 18",
          "timestamp": "03 Sep 20:05:00",
          "actor": "Air head 1",
          "sourceIp": "10.60.1.31",
          "action": "Reading 2, limit 10",
          "target": "Alert box",
          "outcome": "NORMAL",
          "detail": "–"
        },
        {
          "pinId": "d12-p20",
          "contextLabel": "Log · Line 19",
          "timestamp": "04 Sep 02:38:20",
          "actor": "Yard door",
          "sourceIp": "10.60.1.41",
          "action": "Card 11",
          "target": "Yard door",
          "outcome": "OPENED",
          "detail": "Card 11 is the spare"
        },
        {
          "pinId": "d12-p21",
          "contextLabel": "Log · Line 20",
          "timestamp": "05 Sep 20:15:37",
          "actor": "Yard gate",
          "sourceIp": "10.60.1.40",
          "action": "Ticket 0212",
          "target": "Gate",
          "outcome": "REFUSED",
          "detail": "Used at 18:22"
        },
        {
          "pinId": "d12-p22",
          "contextLabel": "Log · Line 21",
          "timestamp": "06 Sep 07:00:00",
          "actor": "Air head 4",
          "sourceIp": "10.60.1.34",
          "action": "Reading 18, limit 10",
          "target": "Alert box",
          "outcome": "HELD",
          "detail": "Bloom mode"
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "notes",
      "code": "NIGHT-13",
      "title": "Boiler-Room Night Book",
      "subtitle": "Pages from August and September",
      "categoryLabel": "NIGHT BOOK",
      "date": "06 Sep 2027",
      "author": "Zbigniew Torbicz",
      "meetingLocation": "The boiler room, by the good chair",
      "attendeesPin": {
        "pinId": "d13-p01",
        "contextLabel": "Night book · Cover",
        "text": "Z. Torbicz. Temperatures are from my mercury glass in the Tropic House. The gas meter in the lobby is in cubic metres. It feeds the old boiler and nothing else."
      },
      "agendaItems": [
        {
          "heading": "August",
          "entries": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Night book · Thu 12 Aug",
              "text": "Thu 12 Aug. 25 at ten. Then the roof opened by itself, all twelve, and the screen went black. I wound them shut by hand. Finished at 23:40 with 18 on the glass. My shoulder is not twelve vents young."
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Night book · Tue 17 Aug",
              "text": "Tue 17 Aug. Company here for its test. Main switch pulled 22:30. At 22:42 I am holding my torch over my head like a lighthouse. Eleven people out by the gate. Switch back on 22:55. Everybody very cheerful outside."
            },
            {
              "pinId": "d13-p04",
              "contextLabel": "Night book · Wed 18 Aug",
              "text": "Wed 18 Aug. Quiet. J. came for the Lily House key at 22:50. Key back 23:40. After that he went to look at his seedlings. He thinks nobody knows."
            },
            {
              "pinId": "d13-p05",
              "contextLabel": "Night book · Thu 19 Aug",
              "text": "Thu 19 Aug. House falling at supper time, nobody near the doors. 21 on the glass at 18:40. Lit old boiler 18:45, out 20:10."
            },
            {
              "pinId": "d13-p06",
              "contextLabel": "Night book · Mon 23 Aug",
              "text": "Mon 23 Aug. Falling again from six. Only me and the cat. Lit 19:00, out 20:30."
            },
            {
              "pinId": "d13-p07",
              "contextLabel": "Night book · Thu 26 Aug",
              "text": "Thu 26 Aug. Again. Lit 18:40, out 20:00. I wrote to Selby. They say it is doors."
            },
            {
              "pinId": "d13-p08",
              "contextLabel": "Night book · Tue 31 Aug",
              "text": "Tue 31 Aug. Again. 21 on the glass at 19:00. Lit 19:05, out 20:40. Red valve on boiler turned off, stiff as always."
            }
          ]
        },
        {
          "heading": "September",
          "entries": [
            {
              "pinId": "d13-p09",
              "contextLabel": "Night book · Wed 1 Sep",
              "text": "Wed 1 Sep. Six in the morning. Gas meter 48,211. Boiler cold."
            },
            {
              "pinId": "d13-p10",
              "contextLabel": "Night book · Fri 3 Sep",
              "text": "Fri 3 Sep. Queue gone at nine. Twenty minutes on a small job for Mrs Broadribb, with Mrs P. watching. Boiler not lit."
            },
            {
              "pinId": "d13-p11",
              "contextLabel": "Night book · Sat 4 Sep",
              "text": "Sat 4 Sep. 02:38 a knock. Mrs P. in her nightdress and good coat. Could not sleep in case it opened without her. Let her in with the spare card. Tea, two sugars. She drew until five. Mrs Broadribb’s job again tonight."
            },
            {
              "pinId": "d13-p12",
              "contextLabel": "Night book · Sun 5 Sep",
              "text": "Sun 5 Sep. Mrs Broadribb’s job, third time. Boiler not lit all week."
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Night book · Mon 6 Sep",
              "text": "Mon 6 Sep. Six in the morning. Gas meter 48,224. Boiler cold. Grease for the wheels has run out."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d13-p14",
          "contextLabel": "Night book · To do",
          "text": "Grease. New bulb for torch. My last night is 30 September if they sign. Who will wind?"
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "notes",
      "code": "SKETCH-14",
      "title": "Summer Sketchbook",
      "subtitle": "What is written under the drawings, August and September",
      "categoryLabel": "SKETCHBOOK",
      "date": "06 Sep 2027",
      "author": "Constance Plimsaul",
      "meetingLocation": "A stool, wherever there is light",
      "attendeesPin": {
        "pinId": "d14-p01",
        "contextLabel": "Summer book · Flyleaf",
        "text": "C. Plimsaul. Everything is drawn from life and dated on the day. If I did not see it I have not drawn it."
      },
      "agendaItems": [
        {
          "heading": "Summer: water",
          "entries": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Summer book · 9 August",
              "text": "9 August. White freckles on every leaf in the Tropic House, as always. It is the Hull water drying. I put in ninety-one on one banana leaf and then had a bun."
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Summer book · 16 August",
              "text": "16 August. A new banana leaf unrolled this morning, the size of a door."
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "Summer book · 17 August",
              "text": "17 August. Stayed for the dusk. The giant lily’s third flower opened, white as a plate, with a smell of pineapple. Zbigniew put me out before the company came at ten."
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "Summer book · 18 August",
              "text": "18 August. The third flower again at dusk, now pink all through. That is her second night and her last. No other bud is up."
            },
            {
              "pinId": "d14-p06",
              "contextLabel": "Summer book · 19 August",
              "text": "19 August. The third flower has gone under the water. Drew the ring she left."
            },
            {
              "pinId": "d14-p07",
              "contextLabel": "Summer book · 24 August",
              "text": "24 August. The new banana leaf has been misted twice a day for a week. Not one freckle. I looked with a glass and drew it plain."
            }
          ]
        },
        {
          "heading": "September: the bud",
          "entries": [
            {
              "pinId": "d14-p08",
              "contextLabel": "Summer book · Fri 3 September",
              "text": "Fri 3 September. The queue at the back cannot see, so Zbigniew put a layer of staging blocks under her pot at nine."
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "Summer book · Sat 4 September",
              "text": "Sat 4 September. Drew her before dawn. In the evening, a second layer of blocks."
            },
            {
              "pinId": "d14-p10",
              "contextLabel": "Summer book · Sun 5 September",
              "text": "Sun 5 September. A third layer. I measured a block, seven centimetres. I have had to raise my stool. No smell at all, even with my nose in the frill."
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "Summer book · Mon 6 September",
              "text": "Mon 6 September. One bract has come away at the bottom like a loose page. Jude’s seedlings on the back shelf have been watered again. I know who does that too."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d14-p12",
          "contextLabel": "Summer book · Inside back cover",
          "text": "Pencils, 2B. One more book?"
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "register",
      "code": "PLANT-15",
      "title": "Two Stands in the Tropic House",
      "subtitle": "Bellglass plant records for the two titans",
      "categoryLabel": "PLANT RECORDS",
      "date": "06 Sep 2027",
      "author": "Bellglass plant records",
      "headerNotePin": {
        "pinId": "d15-p01",
        "contextLabel": "Records · Heading",
        "text": "Read by camera every Monday. Tags fitted to the stands on 18 January 2027 by J. Ollerenshaw. Remarks are written by the system. Ten Mondays are shown."
      },
      "columns": [
        "Monday",
        "Stand 1, window: Boadicea",
        "Stand 2, door: Grizelda"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Records · 18 Jan · Monday",
              "text": "18 Jan"
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "Records · 18 Jan · Stand 1, window: Boadicea",
              "text": "Leaf, 3.10 m"
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Records · 18 Jan · Stand 2, door: Grizelda",
              "text": "Leaf, 2.86 m"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d15-p05",
              "contextLabel": "Records · 01 Feb · Monday",
              "text": "1 Feb"
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "Records · 01 Feb · Stand 1, window: Boadicea",
              "text": "Leaf, 3.12 m"
            },
            {
              "pinId": "d15-p07",
              "contextLabel": "Records · 01 Feb · Stand 2, door: Grizelda",
              "text": "Leaf, 2.86 m"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d15-p08",
              "contextLabel": "Records · 08 Feb · Monday",
              "text": "8 Feb"
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "Records · 08 Feb · Stand 1, window: Boadicea",
              "text": "Leaf, 3.12 m"
            },
            {
              "pinId": "d15-p10",
              "contextLabel": "Records · 08 Feb · Stand 2, door: Grizelda",
              "text": "No leaf. Leaf has died down"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d15-p11",
              "contextLabel": "Records · 01 Mar · Monday",
              "text": "1 Mar"
            },
            {
              "pinId": "d15-p12",
              "contextLabel": "Records · 01 Mar · Stand 1, window: Boadicea",
              "text": "Leaf, 3.12 m"
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "Records · 01 Mar · Stand 2, door: Grizelda",
              "text": "No leaf"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d15-p14",
              "contextLabel": "Records · 08 Mar · Monday",
              "text": "8 Mar"
            },
            {
              "pinId": "d15-p15",
              "contextLabel": "Records · 08 Mar · Stand 1, window: Boadicea",
              "text": "Leaf, 3.12 m"
            },
            {
              "pinId": "d15-p16",
              "contextLabel": "Records · 08 Mar · Stand 2, door: Grizelda",
              "text": "No leaf. New soil, 52 kg"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d15-p17",
              "contextLabel": "Records · 15 Mar · Monday",
              "text": "15 Mar"
            },
            {
              "pinId": "d15-p18",
              "contextLabel": "Records · 15 Mar · Stand 1, window: Boadicea",
              "text": "No leaf. Leaf has died down"
            },
            {
              "pinId": "d15-p19",
              "contextLabel": "Records · 15 Mar · Stand 2, door: Grizelda",
              "text": "Leaf, 3.12 m. New leaf is up"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d15-p20",
              "contextLabel": "Records · 03 May · Monday",
              "text": "3 May"
            },
            {
              "pinId": "d15-p21",
              "contextLabel": "Records · 03 May · Stand 1, window: Boadicea",
              "text": "No leaf"
            },
            {
              "pinId": "d15-p22",
              "contextLabel": "Records · 03 May · Stand 2, door: Grizelda",
              "text": "Leaf, 3.12 m"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d15-p23",
              "contextLabel": "Records · 14 Jun · Monday",
              "text": "14 Jun"
            },
            {
              "pinId": "d15-p24",
              "contextLabel": "Records · 14 Jun · Stand 1, window: Boadicea",
              "text": "No leaf"
            },
            {
              "pinId": "d15-p25",
              "contextLabel": "Records · 14 Jun · Stand 2, door: Grizelda",
              "text": "Leaf, 3.12 m"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d15-p26",
              "contextLabel": "Records · 19 Jul · Monday",
              "text": "19 Jul"
            },
            {
              "pinId": "d15-p27",
              "contextLabel": "Records · 19 Jul · Stand 1, window: Boadicea",
              "text": "Bud, 6 cm"
            },
            {
              "pinId": "d15-p28",
              "contextLabel": "Records · 19 Jul · Stand 2, door: Grizelda",
              "text": "Leaf, 3.11 m"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d15-p29",
              "contextLabel": "Records · 30 Aug · Monday",
              "text": "30 Aug"
            },
            {
              "pinId": "d15-p30",
              "contextLabel": "Records · 30 Aug · Stand 1, window: Boadicea",
              "text": "Bud, in flower soon"
            },
            {
              "pinId": "d15-p31",
              "contextLabel": "Records · 30 Aug · Stand 2, door: Grizelda",
              "text": "Leaf, 3.09 m. Yellowing"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "email",
      "code": "LETTERS-16",
      "title": "Letters Between Two Growers",
      "subtitle": "Rosalia Hebblewick and Iolanthe Wraxby, 2022 to 2027",
      "categoryLabel": "PRIVATE LETTERS",
      "date": "14 Mar 2027",
      "author": "Rosalia Hebblewick",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Iolanthe Wraxby",
          "to": "Rosalia Hebblewick",
          "sentAt": "11 April 2022",
          "subject": "Grizelda",
          "headerPin": {
            "pinId": "d16-p01",
            "contextLabel": "Letters · 2022 heading",
            "text": "From Iolanthe Wraxby, 11 April 2022"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Letters · 2022 the loan",
              "text": "Dear Ros, she comes on Thursday in the van, asleep, in a black pot, with her papers. You lost yours to the cold in 2018 and you never told me, I heard it from a man selling hoses. So borrow mine. I mean borrow. She is the best thing that I have grown."
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Letters · 2022 the bike",
              "text": "You may keep the motorbike."
            }
          ],
          "signature": "Io"
        },
        {
          "messageId": "m-02",
          "from": "Rosalia Hebblewick",
          "to": "Iolanthe Wraxby",
          "sentAt": "20 April 2022",
          "subject": "Re: Grizelda",
          "headerPin": {
            "pinId": "d16-p04",
            "contextLabel": "Letters · 2022 answer from Ros",
            "text": "From Rosalia Hebblewick, 20 April 2022"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p05",
              "contextLabel": "Letters · 2022 she is in",
              "text": "Io. She’s in. She’s next to my Boadicea, who I raised from a seed the size of an olive, so don’t think I’ve been idle. They look like sisters. Ta for the plant. I was going to tell you about 2018."
            }
          ],
          "signature": "R."
        },
        {
          "messageId": "m-03",
          "from": "Iolanthe Wraxby",
          "to": "Rosalia Hebblewick",
          "sentAt": "16 June 2025",
          "subject": "You did not come",
          "headerPin": {
            "pinId": "d16-p06",
            "contextLabel": "Letters · 2025 heading",
            "text": "From Iolanthe Wraxby, 16 June 2025"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p07",
              "contextLabel": "Letters · 2025 the invitation",
              "text": "Dear Ros, our other one flowered and you did not come. You sent the boy. He was very good. He stood on Thursday evening from seven until the last train at 22:40 and hardly spoke."
            },
            {
              "pinId": "d16-p08",
              "contextLabel": "Letters · 2025 the gains",
              "text": "You asked for figures and here they are. Her daily gains at the end were 12, 11, 8, 5, 3 and 2 centimetres. The 2 was on the Monday, and she opened on the Thursday evening, three days after. They nearly always do. They stop, and then they think about it."
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "Letters · 2025 the pollen",
              "text": "The first night she is all female and sheds nothing. The pollen came on the Friday night and we took six packets. If you want some, ask me nicely."
            }
          ],
          "signature": "Io"
        },
        {
          "messageId": "m-04",
          "from": "Rosalia Hebblewick",
          "to": "Iolanthe Wraxby",
          "sentAt": "14 March 2027",
          "subject": "Knee",
          "headerPin": {
            "pinId": "d16-p10",
            "contextLabel": "Letters · 2027 heading",
            "text": "From Rosalia Hebblewick, 14 March 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p11",
              "contextLabel": "Letters · 2027 the card",
              "text": "Io. Card received. Knee mending. I’ve been thinking about that room in Cottingham and the rain coming in on your bed. Will write properly when I’m back on my feet. R."
            }
          ],
          "signature": "R."
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "register",
      "code": "LEDGER-17",
      "title": "Propagation and Pollen Ledger",
      "subtitle": "Pages from 2025 to 2027",
      "categoryLabel": "GROWER’S LEDGER",
      "date": "30 Aug 2027",
      "author": "Rosalia Hebblewick",
      "headerNotePin": {
        "pinId": "d17-p01",
        "contextLabel": "Ledger · Heading",
        "text": "What came in, what went out and what died. R.H."
      },
      "columns": [
        "Date",
        "What",
        "From or to",
        "Count",
        "Note"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Ledger · Entry 1 · Date",
              "text": "12 May 2025"
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Ledger · Entry 1 · What",
              "text": "Banana offsets"
            },
            {
              "pinId": "d17-p04",
              "contextLabel": "Ledger · Entry 1 · From or to",
              "text": "Potting shed"
            },
            {
              "pinId": "d17-p05",
              "contextLabel": "Ledger · Entry 1 · Count",
              "text": "6"
            },
            {
              "pinId": "d17-p06",
              "contextLabel": "Ledger · Entry 1 · Note",
              "text": "Two for the school"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d17-p07",
              "contextLabel": "Ledger · Entry 2 · Date",
              "text": "17 Jun 2025"
            },
            {
              "pinId": "d17-p08",
              "contextLabel": "Ledger · Entry 2 · What",
              "text": "Titan pollen, packet 4"
            },
            {
              "pinId": "d17-p09",
              "contextLabel": "Ledger · Entry 2 · From or to",
              "text": "From Brackenthorpe, by post"
            },
            {
              "pinId": "d17-p10",
              "contextLabel": "Ledger · Entry 2 · Count",
              "text": "1"
            },
            {
              "pinId": "d17-p11",
              "contextLabel": "Ledger · Entry 2 · Note",
              "text": "Taken Fri 13 June, 23:10. Sent by their deputy, H. Lum. Freezer, drawer 2. Must thank Io"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d17-p12",
              "contextLabel": "Ledger · Entry 3 · Date",
              "text": "9 Sep 2025"
            },
            {
              "pinId": "d17-p13",
              "contextLabel": "Ledger · Entry 3 · What",
              "text": "Fern spores"
            },
            {
              "pinId": "d17-p14",
              "contextLabel": "Ledger · Entry 3 · From or to",
              "text": "To Dundee"
            },
            {
              "pinId": "d17-p15",
              "contextLabel": "Ledger · Entry 3 · Count",
              "text": "3"
            },
            {
              "pinId": "d17-p16",
              "contextLabel": "Ledger · Entry 3 · Note",
              "text": "No reply"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d17-p17",
              "contextLabel": "Ledger · Entry 4 · Date",
              "text": "2 Mar 2026"
            },
            {
              "pinId": "d17-p18",
              "contextLabel": "Ledger · Entry 4 · What",
              "text": "Pepper vine cuttings"
            },
            {
              "pinId": "d17-p19",
              "contextLabel": "Ledger · Entry 4 · From or to",
              "text": "Bench 4"
            },
            {
              "pinId": "d17-p20",
              "contextLabel": "Ledger · Entry 4 · Count",
              "text": "20"
            },
            {
              "pinId": "d17-p21",
              "contextLabel": "Ledger · Entry 4 · Note",
              "text": "14 took"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d17-p22",
              "contextLabel": "Ledger · Entry 5 · Date",
              "text": "14 May 2026"
            },
            {
              "pinId": "d17-p23",
              "contextLabel": "Ledger · Entry 5 · What",
              "text": "Orchid seedlings, J.O.’s"
            },
            {
              "pinId": "d17-p24",
              "contextLabel": "Ledger · Entry 5 · From or to",
              "text": "Back shelf"
            },
            {
              "pinId": "d17-p25",
              "contextLabel": "Ledger · Entry 5 · Count",
              "text": "31"
            },
            {
              "pinId": "d17-p26",
              "contextLabel": "Ledger · Entry 5 · Note",
              "text": "He left them. Watered"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d17-p27",
              "contextLabel": "Ledger · Entry 6 · Date",
              "text": "30 Nov 2026"
            },
            {
              "pinId": "d17-p28",
              "contextLabel": "Ledger · Entry 6 · What",
              "text": "Orchid seedlings, J.O.’s"
            },
            {
              "pinId": "d17-p29",
              "contextLabel": "Ledger · Entry 6 · From or to",
              "text": "Back shelf"
            },
            {
              "pinId": "d17-p30",
              "contextLabel": "Ledger · Entry 6 · Count",
              "text": "29"
            },
            {
              "pinId": "d17-p31",
              "contextLabel": "Ledger · Entry 6 · Note",
              "text": "Watered. Two lost to a slug"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d17-p32",
              "contextLabel": "Ledger · Entry 7 · Date",
              "text": "21 May 2027"
            },
            {
              "pinId": "d17-p33",
              "contextLabel": "Ledger · Entry 7 · What",
              "text": "Orchid seedlings, J.O.’s"
            },
            {
              "pinId": "d17-p34",
              "contextLabel": "Ledger · Entry 7 · From or to",
              "text": "Back shelf"
            },
            {
              "pinId": "d17-p35",
              "contextLabel": "Ledger · Entry 7 · Count",
              "text": "29"
            },
            {
              "pinId": "d17-p36",
              "contextLabel": "Ledger · Entry 7 · Note",
              "text": "Watered. First flower spike. Not telling him"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d17-p37",
              "contextLabel": "Ledger · Entry 8 · Date",
              "text": "30 Aug 2027"
            },
            {
              "pinId": "d17-p38",
              "contextLabel": "Ledger · Entry 8 · What",
              "text": "Titan pollen, packet 4"
            },
            {
              "pinId": "d17-p39",
              "contextLabel": "Ledger · Entry 8 · From or to",
              "text": "Freezer, drawer 2"
            },
            {
              "pinId": "d17-p40",
              "contextLabel": "Ledger · Entry 8 · Count",
              "text": "1"
            },
            {
              "pinId": "d17-p41",
              "contextLabel": "Ledger · Entry 8 · Note",
              "text": "Still sealed. For the first night, while she’s female"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "register",
      "code": "ENTRY-18",
      "title": "Entry List, First Eight Names",
      "subtitle": "From the evening gate",
      "categoryLabel": "ENTRY LIST",
      "date": "31 Aug 2027",
      "author": "Bellglass entry",
      "headerNotePin": {
        "pinId": "d18-p01",
        "contextLabel": "Entry · Heading",
        "text": "Names typed into Bellglass since 3 August. The list of Friends is kept on paper in the lobby and has not been loaded."
      },
      "columns": [
        "Number",
        "Name",
        "Address given",
        "Added"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Entry · 0001 · Number",
              "text": "0001"
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Entry · 0001 · Name",
              "text": "T. Keelby"
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Entry · 0001 · Address given",
              "text": "Director’s office"
            },
            {
              "pinId": "d18-p05",
              "contextLabel": "Entry · 0001 · Added",
              "text": "3 Aug, by A. Broadribb"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d18-p06",
              "contextLabel": "Entry · 0002 · Number",
              "text": "0002"
            },
            {
              "pinId": "d18-p07",
              "contextLabel": "Entry · 0002 · Name",
              "text": "A. Broadribb"
            },
            {
              "pinId": "d18-p08",
              "contextLabel": "Entry · 0002 · Address given",
              "text": "Front lobby"
            },
            {
              "pinId": "d18-p09",
              "contextLabel": "Entry · 0002 · Added",
              "text": "3 Aug, by A. Broadribb"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d18-p10",
              "contextLabel": "Entry · 0003 · Number",
              "text": "0003"
            },
            {
              "pinId": "d18-p11",
              "contextLabel": "Entry · 0003 · Name",
              "text": "M. Ulch"
            },
            {
              "pinId": "d18-p12",
              "contextLabel": "Entry · 0003 · Address given",
              "text": "Potting shed"
            },
            {
              "pinId": "d18-p13",
              "contextLabel": "Entry · 0003 · Added",
              "text": "3 Aug, by A. Broadribb"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d18-p14",
              "contextLabel": "Entry · 0004 · Number",
              "text": "0004"
            },
            {
              "pinId": "d18-p15",
              "contextLabel": "Entry · 0004 · Name",
              "text": "G. Stainthorpe"
            },
            {
              "pinId": "d18-p16",
              "contextLabel": "Entry · 0004 · Address given",
              "text": "Yard gate"
            },
            {
              "pinId": "d18-p17",
              "contextLabel": "Entry · 0004 · Added",
              "text": "20 Aug, by A. Broadribb"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d18-p18",
              "contextLabel": "Entry · 0005 · Number",
              "text": "0005"
            },
            {
              "pinId": "d18-p19",
              "contextLabel": "Entry · 0005 · Name",
              "text": "P. Dunnaway"
            },
            {
              "pinId": "d18-p20",
              "contextLabel": "Entry · 0005 · Address given",
              "text": "Hessle"
            },
            {
              "pinId": "d18-p21",
              "contextLabel": "Entry · 0005 · Added",
              "text": "28 Aug, at the gate"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d18-p22",
              "contextLabel": "Entry · 0006 · Number",
              "text": "0006"
            },
            {
              "pinId": "d18-p23",
              "contextLabel": "Entry · 0006 · Name",
              "text": "S. Okonjo-Reed"
            },
            {
              "pinId": "d18-p24",
              "contextLabel": "Entry · 0006 · Address given",
              "text": "Beverley"
            },
            {
              "pinId": "d18-p25",
              "contextLabel": "Entry · 0006 · Added",
              "text": "28 Aug, at the gate"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d18-p26",
              "contextLabel": "Entry · 0007 · Number",
              "text": "0007"
            },
            {
              "pinId": "d18-p27",
              "contextLabel": "Entry · 0007 · Name",
              "text": "Mrs E. Fennimore"
            },
            {
              "pinId": "d18-p28",
              "contextLabel": "Entry · 0007 · Address given",
              "text": "Hull"
            },
            {
              "pinId": "d18-p29",
              "contextLabel": "Entry · 0007 · Added",
              "text": "28 Aug, at the gate"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d18-p30",
              "contextLabel": "Entry · 0008 · Number",
              "text": "0008"
            },
            {
              "pinId": "d18-p31",
              "contextLabel": "Entry · 0008 · Name",
              "text": "C. Plimsaul"
            },
            {
              "pinId": "d18-p32",
              "contextLabel": "Entry · 0008 · Address given",
              "text": "“Here, mostly”"
            },
            {
              "pinId": "d18-p33",
              "contextLabel": "Entry · 0008 · Added",
              "text": "28 Aug, at the gate"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "register",
      "code": "TURN-19",
      "title": "Evening Turn-Down Statement",
      "subtitle": "August 2027",
      "categoryLabel": "ENERGY STATEMENT",
      "date": "03 Sep 2027",
      "author": "Ambermoor Heat",
      "headerNotePin": {
        "pinId": "d19-p01",
        "contextLabel": "Turn-down · Heading",
        "text": "Sites in the Quillfrond group that used less electricity when asked. 50p for each kilowatt-hour. Total for August £389.00, paid to Quillfrond Controls Ltd."
      },
      "columns": [
        "Site",
        "Place",
        "Evening",
        "Hours",
        "Turned down by",
        "Paid"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Turn-down · Row 1 · Site",
              "text": "02"
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Turn-down · Row 1 · Place",
              "text": "Goole, cold store"
            },
            {
              "pinId": "d19-p04",
              "contextLabel": "Turn-down · Row 1 · Evening",
              "text": "Tue 17 Aug"
            },
            {
              "pinId": "d19-p05",
              "contextLabel": "Turn-down · Row 1 · Hours",
              "text": "17:30 to 19:00"
            },
            {
              "pinId": "d19-p06",
              "contextLabel": "Turn-down · Row 1 · Turned down by",
              "text": "60 kW"
            },
            {
              "pinId": "d19-p07",
              "contextLabel": "Turn-down · Row 1 · Paid",
              "text": "£45.00"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d19-p08",
              "contextLabel": "Turn-down · Row 2 · Site",
              "text": "07"
            },
            {
              "pinId": "d19-p09",
              "contextLabel": "Turn-down · Row 2 · Place",
              "text": "Hull, heat pumps"
            },
            {
              "pinId": "d19-p10",
              "contextLabel": "Turn-down · Row 2 · Evening",
              "text": "Thu 19 Aug"
            },
            {
              "pinId": "d19-p11",
              "contextLabel": "Turn-down · Row 2 · Hours",
              "text": "17:30 to 19:00"
            },
            {
              "pinId": "d19-p12",
              "contextLabel": "Turn-down · Row 2 · Turned down by",
              "text": "96 kW"
            },
            {
              "pinId": "d19-p13",
              "contextLabel": "Turn-down · Row 2 · Paid",
              "text": "£72.00"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d19-p14",
              "contextLabel": "Turn-down · Row 3 · Site",
              "text": "07"
            },
            {
              "pinId": "d19-p15",
              "contextLabel": "Turn-down · Row 3 · Place",
              "text": "Hull, heat pumps"
            },
            {
              "pinId": "d19-p16",
              "contextLabel": "Turn-down · Row 3 · Evening",
              "text": "Mon 23 Aug"
            },
            {
              "pinId": "d19-p17",
              "contextLabel": "Turn-down · Row 3 · Hours",
              "text": "18:00 to 19:30"
            },
            {
              "pinId": "d19-p18",
              "contextLabel": "Turn-down · Row 3 · Turned down by",
              "text": "96 kW"
            },
            {
              "pinId": "d19-p19",
              "contextLabel": "Turn-down · Row 3 · Paid",
              "text": "£72.00"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d19-p20",
              "contextLabel": "Turn-down · Row 4 · Site",
              "text": "02"
            },
            {
              "pinId": "d19-p21",
              "contextLabel": "Turn-down · Row 4 · Place",
              "text": "Goole, cold store"
            },
            {
              "pinId": "d19-p22",
              "contextLabel": "Turn-down · Row 4 · Evening",
              "text": "Tue 24 Aug"
            },
            {
              "pinId": "d19-p23",
              "contextLabel": "Turn-down · Row 4 · Hours",
              "text": "18:00 to 19:30"
            },
            {
              "pinId": "d19-p24",
              "contextLabel": "Turn-down · Row 4 · Turned down by",
              "text": "60 kW"
            },
            {
              "pinId": "d19-p25",
              "contextLabel": "Turn-down · Row 4 · Paid",
              "text": "£45.00"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d19-p26",
              "contextLabel": "Turn-down · Row 5 · Site",
              "text": "07"
            },
            {
              "pinId": "d19-p27",
              "contextLabel": "Turn-down · Row 5 · Place",
              "text": "Hull, heat pumps"
            },
            {
              "pinId": "d19-p28",
              "contextLabel": "Turn-down · Row 5 · Evening",
              "text": "Thu 26 Aug"
            },
            {
              "pinId": "d19-p29",
              "contextLabel": "Turn-down · Row 5 · Hours",
              "text": "17:30 to 19:00"
            },
            {
              "pinId": "d19-p30",
              "contextLabel": "Turn-down · Row 5 · Turned down by",
              "text": "96 kW"
            },
            {
              "pinId": "d19-p31",
              "contextLabel": "Turn-down · Row 5 · Paid",
              "text": "£72.00"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d19-p32",
              "contextLabel": "Turn-down · Row 6 · Site",
              "text": "11"
            },
            {
              "pinId": "d19-p33",
              "contextLabel": "Turn-down · Row 6 · Place",
              "text": "Selby, offices"
            },
            {
              "pinId": "d19-p34",
              "contextLabel": "Turn-down · Row 6 · Evening",
              "text": "Fri 27 Aug"
            },
            {
              "pinId": "d19-p35",
              "contextLabel": "Turn-down · Row 6 · Hours",
              "text": "17:00 to 18:00"
            },
            {
              "pinId": "d19-p36",
              "contextLabel": "Turn-down · Row 6 · Turned down by",
              "text": "22 kW"
            },
            {
              "pinId": "d19-p37",
              "contextLabel": "Turn-down · Row 6 · Paid",
              "text": "£11.00"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d19-p38",
              "contextLabel": "Turn-down · Row 7 · Site",
              "text": "07"
            },
            {
              "pinId": "d19-p39",
              "contextLabel": "Turn-down · Row 7 · Place",
              "text": "Hull, heat pumps"
            },
            {
              "pinId": "d19-p40",
              "contextLabel": "Turn-down · Row 7 · Evening",
              "text": "Tue 31 Aug"
            },
            {
              "pinId": "d19-p41",
              "contextLabel": "Turn-down · Row 7 · Hours",
              "text": "18:00 to 19:30"
            },
            {
              "pinId": "d19-p42",
              "contextLabel": "Turn-down · Row 7 · Turned down by",
              "text": "96 kW"
            },
            {
              "pinId": "d19-p43",
              "contextLabel": "Turn-down · Row 7 · Paid",
              "text": "£72.00"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "notes",
      "code": "MIN-20",
      "title": "Trustees’ Minutes",
      "subtitle": "Two meetings, May and June",
      "categoryLabel": "MINUTES",
      "date": "09 Jun 2027",
      "author": "Secretary to the Trustees",
      "meetingLocation": "The Lily House, because of the roof",
      "attendeesPin": {
        "pinId": "d20-p01",
        "contextLabel": "Minutes · Present",
        "text": "Five trustees, the Director and the Secretary. The cat was asked to leave the Lily House and declined."
      },
      "agendaItems": [
        {
          "heading": "Wednesday 12 May 2027",
          "entries": [
            {
              "pinId": "d20-p02",
              "contextLabel": "Minutes · Declaration",
              "text": "Mr Skeffling told the meeting that Quillfrond had asked his firm to photograph the trial for £4,800. He said that he would give the whole of it to the Roof Appeal."
            },
            {
              "pinId": "d20-p03",
              "contextLabel": "Minutes · Two panes",
              "text": "Two panes came down in the Fern House. Nobody was under them. There is £61,300 in the Appeal and the roof will cost £240,000."
            },
            {
              "pinId": "d20-p04",
              "contextLabel": "Minutes · Tea",
              "text": "The price of a scone was discussed for fifty minutes."
            }
          ]
        },
        {
          "heading": "Wednesday 9 June 2027",
          "entries": [
            {
              "pinId": "d20-p05",
              "contextLabel": "Minutes · The trial",
              "text": "The trustees agreed to try Bellglass for heat, vents and mist from 1 July. Mr Skeffling left the room and did not vote. Four in favour."
            },
            {
              "pinId": "d20-p06",
              "contextLabel": "Minutes · Roof Appeal gifts",
              "text": "Received since the last meeting: £4,800 from Skeffling & Daughter, £250 from a bride, £3 in a sock."
            },
            {
              "pinId": "d20-p07",
              "contextLabel": "Minutes · Night post",
              "text": "If the contract is signed, the night keeper’s post will end on 30 September. The Director asked for it to be recorded that she did not like it."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d20-p08",
          "contextLabel": "Minutes · Action",
          "text": "Correct the note on the staff chart, which says that Mr Skeffling voted."
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "email",
      "code": "SELBY-21",
      "title": "Selby Emails",
      "subtitle": "Ivo Lonsborough and Jude Ollerenshaw, August",
      "categoryLabel": "SUPPLIER EMAILS",
      "date": "30 Aug 2027",
      "author": "Quillfrond Controls Ltd",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Jude Ollerenshaw",
          "to": "Ivo Lonsborough",
          "sentAt": "13 August 2027, 09:15",
          "subject": "Last night",
          "headerPin": {
            "pinId": "d21-p01",
            "contextLabel": "Selby · Update heading",
            "text": "From Jude Ollerenshaw, 13 August 2027, 09:15"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p02",
              "contextLabel": "Selby · Jude on the update",
              "text": "Finished at ten to two. I’ve checked that the vents and fans are back on the plan. I’ll go through the other settings when I’m next in Hull. Zbigniew hung up on me, and he was right to."
            }
          ],
          "signature": "Jude"
        },
        {
          "messageId": "m-02",
          "from": "Ivo Lonsborough",
          "to": "Jude Ollerenshaw",
          "sentAt": "18 August 2027, 10:02",
          "subject": "Statement",
          "headerPin": {
            "pinId": "d21-p03",
            "contextLabel": "Selby · Statement heading",
            "text": "From Ivo Lonsborough, 18 August 2027, 10:02"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p04",
              "contextLabel": "Selby · Ivo on the picture",
              "text": "Good effort last night, all things considered. I still need a picture of the Lily House with the lamps on for the statement. Can you get me a nice one?"
            }
          ],
          "signature": "I."
        },
        {
          "messageId": "m-03",
          "from": "Jude Ollerenshaw",
          "to": "Ivo Lonsborough",
          "sentAt": "19 August 2027, 08:10",
          "subject": "Re: Statement",
          "headerPin": {
            "pinId": "d21-p05",
            "contextLabel": "Selby · Picture heading",
            "text": "From Jude Ollerenshaw, 19 August 2027, 08:10"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p06",
              "contextLabel": "Selby · Jude on the picture",
              "text": "Picture attached. The new batteries are six weeks away."
            }
          ],
          "signature": "Jude"
        },
        {
          "messageId": "m-04",
          "from": "Ivo Lonsborough",
          "to": "Jude Ollerenshaw",
          "sentAt": "26 August 2027, 19:20",
          "subject": "Hull evenings",
          "headerPin": {
            "pinId": "d21-p07",
            "contextLabel": "Selby · Evenings heading",
            "text": "From Ivo Lonsborough, 26 August 2027, 19:20"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p08",
              "contextLabel": "Selby · Ivo on the evenings",
              "text": "The keeper has written again. I’ve told him that it’s the doors, which is fair, doors do let heat out. Leave the settings as they are, please. I’ll explain when you’re next in, and it’ll cost me a pint."
            }
          ],
          "signature": "I."
        },
        {
          "messageId": "m-05",
          "from": "Jude Ollerenshaw",
          "to": "Ivo Lonsborough",
          "sentAt": "30 August 2027, 08:40",
          "subject": "Bloom mode",
          "headerPin": {
            "pinId": "d21-p09",
            "contextLabel": "Selby · Bloom mode heading",
            "text": "From Jude Ollerenshaw, 30 August 2027, 08:40"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p10",
              "contextLabel": "Selby · Jude on bloom mode",
              "text": "I’d rather go to Hull and set the heads one at a time. It’s an hour each way."
            }
          ],
          "signature": "Jude"
        },
        {
          "messageId": "m-06",
          "from": "Ivo Lonsborough",
          "to": "Jude Ollerenshaw",
          "sentAt": "30 August 2027, 08:52",
          "subject": "Re: Bloom mode",
          "headerPin": {
            "pinId": "d21-p11",
            "contextLabel": "Selby · Bloom mode reply heading",
            "text": "From Ivo Lonsborough, 30 August 2027, 08:52"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p12",
              "contextLabel": "Selby · Ivo on bloom mode",
              "text": "No time. I’ll switch it on from here. It’s a flower."
            }
          ],
          "signature": "I."
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "policy",
      "code": "BOOK-22",
      "title": "Bellglass Engineer’s Handbook",
      "subtitle": "Eight pages out of ninety",
      "categoryLabel": "SUPPLIER HANDBOOK",
      "date": "01 Jun 2027",
      "author": "Quillfrond Controls Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d22-p01",
          "contextLabel": "Handbook · Version",
          "text": "Version 5, June 2027"
        },
        "ownerPin": {
          "pinId": "d22-p02",
          "contextLabel": "Handbook · Owner",
          "text": "Quillfrond Controls Ltd, Selby"
        },
        "reviewCyclePin": {
          "pinId": "d22-p03",
          "contextLabel": "Handbook · Renewed",
          "text": "With each main version"
        },
        "classificationPin": {
          "pinId": "d22-p04",
          "contextLabel": "Handbook · Readers",
          "text": "For engineers. Not usually sent to customers"
        }
      },
      "sections": [
        {
          "number": "12",
          "heading": "Set points",
          "clauses": [
            {
              "pinId": "d22-p05",
              "contextLabel": "Handbook · Page 31",
              "text": "A set point has a source. P1 is the grower’s plan. P2 is the group’s plan. P2 goes before P1."
            },
            {
              "pinId": "d22-p06",
              "contextLabel": "Handbook · Page 32",
              "text": "A probe is checked against a mercury glass when it is fitted."
            }
          ]
        },
        {
          "number": "19",
          "heading": "Starting up",
          "clauses": [
            {
              "pinId": "d22-p07",
              "contextLabel": "Handbook · Page 47",
              "text": "After a restart or an update the vents open, the fans stop and the mist valve goes to side B, until the controller is ready."
            },
            {
              "pinId": "d22-p08",
              "contextLabel": "Handbook · Page 48",
              "text": "Vents and fans then go back to the plan by themselves. The engineer looks through everything else."
            }
          ]
        },
        {
          "number": "24",
          "heading": "Alerts",
          "clauses": [
            {
              "pinId": "d22-p09",
              "contextLabel": "Handbook · Page 60",
              "text": "Bloom mode was written for flower shows, where scent sets off the heads. It holds alerts until the date given."
            },
            {
              "pinId": "d22-p10",
              "contextLabel": "Handbook · Page 61",
              "text": "An alert that is held is still written in the log."
            }
          ]
        },
        {
          "number": "30",
          "heading": "Tags",
          "clauses": [
            {
              "pinId": "d22-p11",
              "contextLabel": "Handbook · Page 74",
              "text": "Fit the tag to the stand, at eye level, where the camera can read it."
            },
            {
              "pinId": "d22-p12",
              "contextLabel": "Handbook · Page 75",
              "text": "Do not laminate."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "certificate",
      "code": "LOAN-23",
      "title": "Loan Receipt and Plant Passport",
      "subtitle": "Grizelda, April 2022",
      "categoryLabel": "LOAN PAPERS",
      "date": "14 Apr 2022",
      "author": "Brackenthorpe Botanic Garden",
      "issuerName": "Brackenthorpe Botanic Garden",
      "standardTitle": "Loan of a living plant",
      "certificateNumberPin": {
        "pinId": "d23-p01",
        "contextLabel": "Loan · Passport",
        "text": "UK Plant Passport. A: Amorphophallus titanum. B: GB-00000. C: BBG-2009-114. D: GB."
      },
      "registeredEntityPin": {
        "pinId": "d23-p02",
        "contextLabel": "Loan · Plant",
        "text": "One titan arum, known as Grizelda. At rest, 31 kilograms, in a black pot. Lent to the Haverthwick Trust for ten years."
      },
      "scopeStatementPin": {
        "pinId": "d23-p03",
        "contextLabel": "Loan · Terms",
        "text": "The plant, her flower, her pollen, her seed and all pictures of her in flower belong to Brackenthorpe. Nothing is to be sold without a letter from the Curator."
      },
      "coveredLocationsPin": {
        "pinId": "d23-p04",
        "contextLabel": "Loan · Where kept",
        "text": "Tropic House, Haverthwick Glasshouses, Hull. She may be moved within the house."
      },
      "validityDatesPin": {
        "pinId": "d23-p05",
        "contextLabel": "Loan · Notice",
        "text": "The Curator is to be told on the day that a bud is seen."
      },
      "accreditationNotePin": {
        "pinId": "d23-p06",
        "contextLabel": "Loan · Received",
        "text": "Received 14 April 2022, R. Hebblewick."
      },
      "signatory": "Dr Iolanthe Wraxby, Curator"
    },
    {
      "id": "doc-24",
      "kind": "register",
      "code": "CARDS-24",
      "title": "What Does She Smell Of?",
      "subtitle": "Cards left in the box by the gate, 1 to 5 September",
      "categoryLabel": "VISITOR CARDS",
      "date": "05 Sep 2027",
      "author": "Adaeze Broadribb",
      "headerNotePin": {
        "pinId": "d24-p01",
        "contextLabel": "Cards · Heading",
        "text": "Nine cards out of 140. Copied by A.B. The rest say “eggs” or have a drawing of a bottom."
      },
      "columns": [
        "Card",
        "Evening",
        "Where they stood",
        "What it smells of",
        "Age"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d24-p02",
              "contextLabel": "Cards · Card 1 · Card",
              "text": "1"
            },
            {
              "pinId": "d24-p03",
              "contextLabel": "Cards · Card 1 · Evening",
              "text": "Wed 1 Sep"
            },
            {
              "pinId": "d24-p04",
              "contextLabel": "Cards · Card 1 · Where they stood",
              "text": "Yard, by the lobby wall"
            },
            {
              "pinId": "d24-p05",
              "contextLabel": "Cards · Card 1 · What it smells of",
              "text": "Bad eggs"
            },
            {
              "pinId": "d24-p06",
              "contextLabel": "Cards · Card 1 · Age",
              "text": "44"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d24-p07",
              "contextLabel": "Cards · Card 2 · Card",
              "text": "2"
            },
            {
              "pinId": "d24-p08",
              "contextLabel": "Cards · Card 2 · Evening",
              "text": "Wed 1 Sep"
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "Cards · Card 2 · Where they stood",
              "text": "Beside the plant"
            },
            {
              "pinId": "d24-p10",
              "contextLabel": "Cards · Card 2 · What it smells of",
              "text": "Nothing. Warm soil"
            },
            {
              "pinId": "d24-p11",
              "contextLabel": "Cards · Card 2 · Age",
              "text": "31"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d24-p12",
              "contextLabel": "Cards · Card 3 · Card",
              "text": "3"
            },
            {
              "pinId": "d24-p13",
              "contextLabel": "Cards · Card 3 · Evening",
              "text": "Thu 2 Sep"
            },
            {
              "pinId": "d24-p14",
              "contextLabel": "Cards · Card 3 · Where they stood",
              "text": "Yard, by the lobby wall"
            },
            {
              "pinId": "d24-p15",
              "contextLabel": "Cards · Card 3 · What it smells of",
              "text": "Eggs. My husband says cabbage. It is eggs"
            },
            {
              "pinId": "d24-p16",
              "contextLabel": "Cards · Card 3 · Age",
              "text": "58"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d24-p17",
              "contextLabel": "Cards · Card 4 · Card",
              "text": "4"
            },
            {
              "pinId": "d24-p18",
              "contextLabel": "Cards · Card 4 · Evening",
              "text": "Thu 2 Sep"
            },
            {
              "pinId": "d24-p19",
              "contextLabel": "Cards · Card 4 · Where they stood",
              "text": "Street end of the queue"
            },
            {
              "pinId": "d24-p20",
              "contextLabel": "Cards · Card 4 · What it smells of",
              "text": "Chips"
            },
            {
              "pinId": "d24-p21",
              "contextLabel": "Cards · Card 4 · Age",
              "text": "9"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d24-p22",
              "contextLabel": "Cards · Card 5 · Card",
              "text": "5"
            },
            {
              "pinId": "d24-p23",
              "contextLabel": "Cards · Card 5 · Evening",
              "text": "Fri 3 Sep"
            },
            {
              "pinId": "d24-p24",
              "contextLabel": "Cards · Card 5 · Where they stood",
              "text": "Beside the plant"
            },
            {
              "pinId": "d24-p25",
              "contextLabel": "Cards · Card 5 · What it smells of",
              "text": "A wet cat. There was a wet cat"
            },
            {
              "pinId": "d24-p26",
              "contextLabel": "Cards · Card 5 · Age",
              "text": "37"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d24-p27",
              "contextLabel": "Cards · Card 6 · Card",
              "text": "6"
            },
            {
              "pinId": "d24-p28",
              "contextLabel": "Cards · Card 6 · Evening",
              "text": "Sat 4 Sep"
            },
            {
              "pinId": "d24-p29",
              "contextLabel": "Cards · Card 6 · Where they stood",
              "text": "Yard, by the lobby wall"
            },
            {
              "pinId": "d24-p30",
              "contextLabel": "Cards · Card 6 · What it smells of",
              "text": "Like when the cooker will not light"
            },
            {
              "pinId": "d24-p31",
              "contextLabel": "Cards · Card 6 · Age",
              "text": "66"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d24-p32",
              "contextLabel": "Cards · Card 7 · Card",
              "text": "7"
            },
            {
              "pinId": "d24-p33",
              "contextLabel": "Cards · Card 7 · Evening",
              "text": "Sat 4 Sep"
            },
            {
              "pinId": "d24-p34",
              "contextLabel": "Cards · Card 7 · Where they stood",
              "text": "Beside the plant"
            },
            {
              "pinId": "d24-p35",
              "contextLabel": "Cards · Card 7 · What it smells of",
              "text": "I wanted it to be worse"
            },
            {
              "pinId": "d24-p36",
              "contextLabel": "Cards · Card 7 · Age",
              "text": "12"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d24-p37",
              "contextLabel": "Cards · Card 8 · Card",
              "text": "8"
            },
            {
              "pinId": "d24-p38",
              "contextLabel": "Cards · Card 8 · Evening",
              "text": "Sun 5 Sep"
            },
            {
              "pinId": "d24-p39",
              "contextLabel": "Cards · Card 8 · Where they stood",
              "text": "Yard, by the lobby wall"
            },
            {
              "pinId": "d24-p40",
              "contextLabel": "Cards · Card 8 · What it smells of",
              "text": "Eggs, stronger than Thursday"
            },
            {
              "pinId": "d24-p41",
              "contextLabel": "Cards · Card 8 · Age",
              "text": "58"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d24-p42",
              "contextLabel": "Cards · Card 9 · Card",
              "text": "9"
            },
            {
              "pinId": "d24-p43",
              "contextLabel": "Cards · Card 9 · Evening",
              "text": "Sun 5 Sep"
            },
            {
              "pinId": "d24-p44",
              "contextLabel": "Cards · Card 9 · Where they stood",
              "text": "Beside the plant"
            },
            {
              "pinId": "d24-p45",
              "contextLabel": "Cards · Card 9 · What it smells of",
              "text": "Disappointment"
            },
            {
              "pinId": "d24-p46",
              "contextLabel": "Cards · Card 9 · Age",
              "text": "19"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-25",
      "kind": "notes",
      "code": "SKETCH-25",
      "title": "Winter Sketchbook",
      "subtitle": "What is written under the drawings, January to May",
      "categoryLabel": "SKETCHBOOK",
      "date": "03 May 2027",
      "author": "Constance Plimsaul",
      "meetingLocation": "A stool, near the heat",
      "attendeesPin": {
        "pinId": "d25-p01",
        "contextLabel": "Winter book · Flyleaf",
        "text": "C. Plimsaul. The book before this one was mostly ferns."
      },
      "agendaItems": [
        {
          "heading": "Winter: the two titans",
          "entries": [
            {
              "pinId": "d25-p02",
              "contextLabel": "Winter book · 19 January",
              "text": "19 January. Boadicea and Grizelda side by side, both in leaf. You cannot tell one from the other unless you draw them. Boadicea’s leaf has a notch like a bitten biscuit."
            },
            {
              "pinId": "d25-p03",
              "contextLabel": "Winter book · 2 February",
              "text": "2 February. Grizelda’s leaf came down in the night, right across the path. Nobody hurt. Rosalia would have cried, but she is at home with her knee."
            },
            {
              "pinId": "d25-p04",
              "contextLabel": "Winter book · 8 March",
              "text": "8 March. Zbigniew, Jude and I lifted Grizelda out and weighed her, 52 kilos. New soil, same black pot. Nothing to draw but earth, so I drew the earth."
            },
            {
              "pinId": "d25-p05",
              "contextLabel": "Winter book · 11 March",
              "text": "11 March. The floor painters want the window side. We walked the leaf across to the door side on a trolley, three metres of it swaying over our heads, and stood it there. Zbigniew said that he would see to the other pot after his tea. Drew the painters."
            },
            {
              "pinId": "d25-p06",
              "contextLabel": "Winter book · 3 May",
              "text": "3 May. Rosalia is back, with a stick. She read both labels on the stands and patted both pots. I drew the notch in the leaf by the door. It is wearing well."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d25-p07",
          "contextLabel": "Winter book · Inside back cover",
          "text": "Ask Rosalia how the knee is. Take her the drawing of the painters."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-11",
      "title": "The bud chart",
      "providerName": "Rosalia Hebblewick",
      "description": "Eight mornings with the measuring stick. She says that the camera can see it if it asks.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "House log",
      "providerName": "Quillfrond, Selby",
      "description": "What Bellglass did in the houses since 12 August: heat, vents, mist, alerts and doors.",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "The night keeper’s book",
      "providerName": "Zbigniew Torbicz",
      "description": "His own record of August and September. He would like it back by dark.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "Constance’s summer sketchbook",
      "providerName": "Constance Plimsaul",
      "description": "The words under the drawings, August and September: leaves, the lily pool and the bud.",
      "slotCost": 2
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "Records of the two titans",
      "providerName": "Quillfrond, Selby",
      "description": "What the plant records say about Boadicea and Grizelda this year.",
      "slotCost": 2
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "Letters between Hull and Sheffield",
      "providerName": "Rosalia Hebblewick",
      "description": "Five years of Rosalia and Dr Wraxby. An old quarrel, and the figures from the Sheffield flower of 2025.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "Propagation ledger",
      "providerName": "Rosalia Hebblewick",
      "description": "Seeds, cuttings and pollen, in and out.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "Names on the evening gate",
      "providerName": "Quillfrond, Selby",
      "description": "The first eight names on the entry list.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "Turn-down statement",
      "providerName": "Ambermoor Heat",
      "description": "Which sites used less electricity in August, when and for how much.",
      "slotCost": 2
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "Minutes of the trustees",
      "providerName": "Secretary to the Trustees",
      "description": "The two meetings that led to the trial.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "Emails from Selby",
      "providerName": "Quillfrond, Selby",
      "description": "Six messages between the managing director and his engineer.",
      "slotCost": 2
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "Engineer’s handbook",
      "providerName": "Quillfrond, Selby",
      "description": "The pages on set points, starting up, alerts and tags.",
      "slotCost": 2
    },
    {
      "id": "req-13",
      "documentId": "doc-23",
      "title": "Loan papers",
      "providerName": "Brackenthorpe Botanic Garden",
      "description": "The receipt for Grizelda and the terms on which she was lent.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "Box of smell cards",
      "providerName": "Adaeze Broadribb",
      "description": "What visitors wrote, and where they were standing when they wrote it.",
      "slotCost": 1
    },
    {
      "id": "req-15",
      "documentId": "doc-25",
      "title": "Constance’s winter sketchbook",
      "providerName": "Constance Plimsaul",
      "description": "January to May, in the cold months: the two titans, side by side.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Rosalia Hebblewick",
      "role": "Head Grower",
      "organisation": "Haverthwick Glasshouses",
      "location": "The potting bench",
      "tileAccent": "coral",
      "portraitVariant": 4,
      "slotCost": 2,
      "bio": "Sixty-one. Has grown things here for twenty-nine years. Owns a stick, a hand lens and somebody else’s motorbike.",
      "openingLine": "Wipe your feet. Other way.",
      "defaultPinReaction": "I’ve not got my glasses and I’m not going to go and get them.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-11",
          "d16-p04",
          "d16-p05",
          "d16-p10",
          "d16-p11",
          "doc-17"
        ],
        "reaction": "That’s my writing. If I’d wanted to say more I’d have bought a bigger book."
      },
      "questions": [
        {
          "id": "q01-1",
          "prompt": "How do you think she is doing?",
          "response": "She’s slowed right down. Nine centimetres! They can say what they like, I’ve got the stick. She wants keeping warm and she wants leaving alone, and she’ll get one of them.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Hebblewick · How she is doing"
        },
        {
          "id": "q01-2",
          "prompt": "What did you find when you came back in May?",
          "response": "One in leaf, one resting. Boadicea was the one resting, it said so on the stand. I’d left her in full leaf in January, and I thought, well, you’ve had a hard winter and all. Then in July there’s a bud. I sat on that upturned bucket and I cried like a tap.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Hebblewick · Back in May"
        },
        {
          "id": "q01-3",
          "prompt": "What do you make of the leaves in the Tropic House?",
          "response": "Cleanest they’ve been in years. I used to go round with a rag and vinegar for the lime. I’ve not had the rag out since the middle of August. I thought somebody was doing it for me.",
          "responsePinId": "i01-p03",
          "responseContextLabel": "Hebblewick · The clean leaves"
        }
      ],
      "pinReactions": [
        {
          "id": "x01-1",
          "triggerPinIds": [
            "d07-p02",
            "d17-p07",
            "d17-p08",
            "d17-p09",
            "d17-p10",
            "d17-p11",
            "d17-p37",
            "d17-p38",
            "d17-p39",
            "d17-p40",
            "d17-p41"
          ],
          "reaction": "Packet 4? It’s in my freezer, under the peas. Her deputy posted it. I never wrote to say thank you, because I was waiting till I could say it properly. Has she been blaming the lad? Oh, for heaven’s sake, Io.",
          "reactionPinId": "i01-p04",
          "reactionContextLabel": "Hebblewick · Shown packet 4"
        },
        {
          "id": "x01-2",
          "triggerPinIds": [
            "d25-p05",
            "d25-p06",
            "d15-p15",
            "d15-p17",
            "d15-p18",
            "d15-p19"
          ],
          "reaction": "Give me that. The leaf went to the door. So what was under the window was . . . I raised Boadicea from a seed. I know her. I’d have said that I knew her. That’s Io’s plant in bud, isn’t it? And I’ve had my picture took with it.",
          "reactionPinId": "i01-p05",
          "reactionContextLabel": "Hebblewick · Shown the move in March",
          "early": {
            "questionId": "q01-2",
            "reaction": "I was off with my knee. Other folk kept the books, and I dare say they did their best. I know what’s in my own house, thank you. I don’t need it reading out to me.",
            "reactionPinId": "i01-p06",
            "reactionContextLabel": "Hebblewick · Shown the winter papers"
          }
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Jude Ollerenshaw",
      "role": "Installations Engineer",
      "organisation": "Quillfrond Controls Ltd",
      "location": "His van, outside the yard",
      "tileAccent": "ultraviolet",
      "portraitVariant": 2,
      "slotCost": 2,
      "bio": "Twenty-seven. Five years with Rosalia, three with Quillfrond. Still wipes his feet the right way.",
      "openingLine": "Is she in there? No, I’ll wait here. It’s fine.",
      "defaultPinReaction": "I’d have to look at that on the laptop, and the laptop’s having a day.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "d21-p01",
          "d21-p02",
          "d21-p05",
          "d21-p06",
          "d21-p09",
          "d21-p10"
        ],
        "reaction": "Yeah, that’s mine. I’ve nothing to add to it."
      },
      "questions": [
        {
          "id": "q02-1",
          "prompt": "How does the camera measure the bud?",
          "response": "It finds the tip and counts down to a mark on the floor. It’s good, it’s never more than a centimetre out. It doesn’t know what’s in between. I’ve only seen the numbers this week, I’ve not been let in.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Ollerenshaw · The camera"
        },
        {
          "id": "q02-2",
          "prompt": "What happened on the night of the lamp test?",
          "response": "The switch went off at half past ten and Zbigniew was brilliant. Those lamps are older than I am. Ivo rang the next day, he wanted a picture of the pool. I took him one. It’s a good picture.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Ollerenshaw · The lamp test"
        },
        {
          "id": "q02-3",
          "prompt": "Why did you leave the garden?",
          "response": "They could pay me nineteen thousand and Selby could pay me thirty. My mum had just stopped work. I wrote Ros a letter and she never answered it. I left thirty-one orchids on the back shelf. I expect they’re dead.",
          "responsePinId": "i02-p03",
          "responseContextLabel": "Ollerenshaw · Leaving"
        }
      ],
      "pinReactions": [
        {
          "id": "x02-1",
          "triggerPinIds": [
            "d12-p05",
            "d12-p01",
            "d14-p07",
            "d03-p16",
            "d03-p11"
          ],
          "reaction": "Side B? It’s only meant to sit there while the thing wakes up. I put the vents and the fans right and then I never got back to Hull. That’s nearly four weeks.",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Ollerenshaw · Shown side B"
        },
        {
          "id": "x02-2",
          "triggerPinIds": [
            "d12-p17",
            "d12-p18",
            "d12-p22",
            "d06-p07",
            "d24-p05",
            "d24-p15",
            "d24-p30",
            "d24-p40"
          ],
          "reaction": "That’s head 4. That isn’t a smell head. Who’s next to that wall? Is anybody standing there now? Give me your phone.",
          "reactionPinId": "i02-p05",
          "reactionContextLabel": "Ollerenshaw · Shown the lobby wall"
        },
        {
          "id": "x02-3",
          "triggerPinIds": [
            "d07-p02"
          ],
          "reaction": "I was there for the first night. There isn’t any pollen on the first night. She knows that better than anybody. I held the torch and got the last train.",
          "reactionPinId": "i02-p06",
          "reactionContextLabel": "Ollerenshaw · Shown Dr Wraxby’s letter"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Zbigniew Torbicz",
      "role": "Night Keeper",
      "organisation": "Haverthwick Glasshouses",
      "location": "The boiler room",
      "tileAccent": "amber",
      "portraitVariant": 3,
      "slotCost": 2,
      "bio": "Sixty-three. Came to Hull on a ship to mend its engine and stayed for the boilers. Reads poetry between two and four.",
      "openingLine": "Sit. Not on the pipe.",
      "defaultPinReaction": "I have nothing to add to this. I am better at night.",
      "ownWork": {
        "sourceOrPinIds": [
          "d07-p04",
          "d07-p05",
          "d07-p06",
          "doc-13"
        ],
        "reaction": "This I wrote. At night one writes only what is needed."
      },
      "questions": [
        {
          "id": "q03-1",
          "prompt": "Why have you been lighting the old boiler?",
          "response": "Because the house was falling. Four evenings, always near supper. I look at the glass, I see 21, I light. When it is good I do not light. Habit! I have a habit of reading the thermometer.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Torbicz · The old boiler"
        },
        {
          "id": "q03-2",
          "prompt": "What happened when they tested the lamps?",
          "response": "I read a long poem in my head, it takes twelve minutes. When I came to the end I needed the torch. We were eleven people by the water. The gate was honest, it opened by hand.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Torbicz · The dark"
        },
        {
          "id": "q03-3",
          "prompt": "Can the roof be shut without the computer?",
          "response": "Yes. Twelve wheels, one man, one hour and a half. The wheels are good, they are from 1869. The man is until 30 September.",
          "responsePinId": "i03-p03",
          "responseContextLabel": "Torbicz · The wheels"
        }
      ],
      "pinReactions": [
        {
          "id": "x03-1",
          "triggerPinIds": [
            "d19-p10",
            "d19-p16",
            "d19-p28",
            "d19-p40",
            "d19-p11",
            "d19-p17",
            "d19-p29",
            "d19-p41"
          ],
          "reaction": "These are my evenings. Look, the same hours. I lit the fire against them and they were paid to put it out? I would like to say something in Polish.",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Torbicz · Shown the hours"
        },
        {
          "id": "x03-2",
          "triggerPinIds": [
            "d13-p09",
            "d13-p13",
            "d12-p17",
            "d12-p18",
            "d12-p22"
          ],
          "reaction": "Thirteen on the meter and I have lit nothing since the Tuesday. I wrote both numbers down and I did not subtract. I shut one valve, the stiff one. I shut it now properly, and you ring them.",
          "reactionPinId": "i03-p05",
          "reactionContextLabel": "Torbicz · Shown the meter"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Constance Plimsaul",
      "role": "Volunteer",
      "organisation": "Haverthwick Glasshouses",
      "location": "Her stool, Tropic House",
      "tileAccent": "white",
      "portraitVariant": 1,
      "slotCost": 1,
      "bio": "Seventy-nine. Traced ships’ plans from 1964 to 1995 and never once was asked what she thought of them.",
      "openingLine": "You may look over my shoulder, but not in my light.",
      "defaultPinReaction": "I’ve nothing to add to that, dear. I could draw it for you.",
      "ownWork": {
        "sourceOrPinIds": [
          "d07-p10",
          "d07-p11",
          "doc-14",
          "doc-25"
        ],
        "reaction": "That’s one of mine, dear. I’ve nothing to add, unless you want it shaded."
      },
      "questions": [
        {
          "id": "q04-1",
          "prompt": "Do you see anything the others miss?",
          "response": "Only what is there. People look at a thing until they have the name of it, and then they stop.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Plimsaul · What is there"
        },
        {
          "id": "q04-2",
          "prompt": "How do you know one flower from another in the lily pool?",
          "response": "You count. There has been one at a time all summer. They come up white, the next evening they are pink, and then they go under. I have never seen one go back.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Plimsaul · The lily pool"
        },
        {
          "id": "q04-3",
          "prompt": "What is it like to sit beside the bud?",
          "response": "Very quiet. It is like waiting for somebody to come out of an operation. She smells of nothing. It is a little stronger by the yard, but that is not her.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "Plimsaul · Beside the bud"
        }
      ],
      "pinReactions": [
        {
          "id": "x04-1",
          "triggerPinIds": [
            "d05-p05"
          ],
          "reaction": "Pink. Then it’s the second evening. And that fountain is going, look. I can hear it.",
          "reactionPinId": "i04-p04",
          "reactionContextLabel": "Plimsaul · Shown picture 4"
        },
        {
          "id": "x04-2",
          "triggerPinIds": [
            "d15-p18",
            "d15-p19",
            "d15-p15",
            "d15-p16",
            "d15-p03"
          ],
          "reaction": "It says that a leaf died and another one came up in a week. I drew that leaf in January and I drew it in May, and it is one leaf with a notch in it. We only walked it across the room.",
          "reactionPinId": "i04-p05",
          "reactionContextLabel": "Plimsaul · Shown the records"
        },
        {
          "id": "x04-3",
          "triggerPinIds": [
            "d12-p20"
          ],
          "reaction": "That was me. I thought that she might go early and there would be nobody with her.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "Plimsaul · Shown card 11"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Adaeze Broadribb",
      "role": "Front of House Manager",
      "organisation": "Haverthwick Glasshouses",
      "location": "The front lobby",
      "tileAccent": "mint",
      "portraitVariant": 5,
      "slotCost": 1,
      "bio": "Thirty-four. Has sold tea at a zoo, a cathedral and a prison. Says that this is the first one with weather indoors.",
      "openingLine": "Two minutes. If the phone rings it’s one minute.",
      "defaultPinReaction": "Lovely. I’ve nothing to add to it.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-24"
        ],
        "reaction": "Lovely. I wrote that. I’ve nothing to add to it."
      },
      "questions": [
        {
          "id": "q05-1",
          "prompt": "How long do people stay with the plant?",
          "response": "They won’t shift! You’d think, it’s a green stick, you’d look, you’d go. Three quarters of an hour, some of them. One man proposed. Ivo says 20 minutes, and I said, Ivo, have you met people?",
          "responsePinId": "i05-p01",
          "responseContextLabel": "Broadribb · How long they stay"
        },
        {
          "id": "q05-2",
          "prompt": "Who was put on the entry list first?",
          "response": "Me and Theodora. And I wanted a name that wasn’t a person, just to try the thing. Then the phone rang, and I never went back to him.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "Broadribb · The first names"
        },
        {
          "id": "q05-3",
          "prompt": "Who asked for the blocks under the pot?",
          "response": "Me. The back row was seeing nothing but other people’s hats. Zbigniew’s been putting a layer in every night since Friday. Did nobody say?",
          "responsePinId": "i05-p03",
          "responseContextLabel": "Broadribb · The blocks"
        }
      ],
      "pinReactions": [
        {
          "id": "x05-1",
          "triggerPinIds": [
            "d07-p05",
            "d18-p10",
            "d18-p11",
            "d18-p12",
            "d18-p13"
          ],
          "reaction": "M. Ulch! That’s Mulch. That’s the cat. I typed him in on the third of August for a test. That’s the only place in the world where he’s got an initial. How has somebody sold him a heat pump?",
          "reactionPinId": "i05-p04",
          "reactionContextLabel": "Broadribb · Shown Mr Ulch"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Iolanthe Wraxby",
      "role": "Curator",
      "organisation": "Brackenthorpe Botanic Garden, Sheffield",
      "location": "By telephone",
      "tileAccent": "ultraviolet",
      "portraitVariant": 6,
      "slotCost": 1,
      "bio": "Sixty-two. Three books on arums and one on forgiveness, which did not sell.",
      "openingLine": "You have until my kettle boils. It is a slow kettle.",
      "defaultPinReaction": "I cannot see it from here, and I do not care to have it described.",
      "ownWork": {
        "sourceOrPinIds": [
          "d07-p01",
          "d07-p02",
          "d07-p03",
          "d16-p01",
          "d16-p02",
          "d16-p03",
          "d16-p06",
          "d16-p07",
          "d16-p08",
          "d16-p09"
        ],
        "reaction": "I wrote that, and I do not repeat myself for company."
      },
      "questions": [
        {
          "id": "q06-1",
          "prompt": "What are the terms of the loan?",
          "response": "That she is mine. That I am told if she buds. That nobody sells so much as a postcard without a letter from me. Rosalia signed it. She drew a small dog on it.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "Wraxby · Terms of the loan"
        },
        {
          "id": "q06-2",
          "prompt": "How quickly does a titan put up a leaf?",
          "response": "Ours made ten centimetres on a good day. So three metres is a month at the very least, and more often three. Anybody who tells you that it can be done in a week is selling something.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Wraxby · A titan leaf"
        },
        {
          "id": "q06-3",
          "prompt": "When will the plant in Hull open?",
          "response": "How would I know? Nobody has written to me. Tell me when she gains two centimetres in a day and I will count three evenings from there.",
          "responsePinId": "i06-p03",
          "responseContextLabel": "Wraxby · When she will open"
        }
      ],
      "pinReactions": [
        {
          "id": "x06-1",
          "triggerPinIds": [
            "d17-p07",
            "d17-p08",
            "d17-p09",
            "d17-p10",
            "d17-p11",
            "d17-p37",
            "d17-p38",
            "d17-p39",
            "d17-p40",
            "d17-p41"
          ],
          "reaction": "Posted by my own deputy. Then I owe that boy an apology, and Rosalia owes me a thank-you letter. We shall see who is quicker.",
          "reactionPinId": "i06-p04",
          "reactionContextLabel": "Wraxby · Shown the ledger entry"
        },
        {
          "id": "x06-2",
          "triggerPinIds": [
            "d25-p05",
            "d15-p18",
            "d15-p19"
          ],
          "reaction": "Read me that again. Then it is Grizelda who is in bud. In Hull. And I have been told nothing. Is she beautiful? No, do not tell me. I shall look up the trains.",
          "reactionPinId": "i06-p05",
          "reactionContextLabel": "Wraxby · Shown the two pots"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Ivo Lonsborough",
      "role": "Managing Director",
      "organisation": "Quillfrond Controls Ltd",
      "location": "The office, Selby",
      "tileAccent": "coral",
      "portraitVariant": 2,
      "slotCost": 1,
      "bio": "Forty-five. Mortgaged his house for the first Bellglass and nearly got it back.",
      "openingLine": "Come in, come in. Isn’t she fantastic? I’ve got her on the big screen.",
      "defaultPinReaction": "Good question. I’ll get somebody to come back to you on that.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "d21-p03",
          "d21-p04",
          "d21-p07",
          "d21-p08",
          "d21-p11",
          "d21-p12"
        ],
        "reaction": "That one came from me, yes. I think it says it all, really."
      },
      "questions": [
        {
          "id": "q07-1",
          "prompt": "What part does Ambermoor play?",
          "response": "They own most of us. They’re an energy company, so they like us to be flexible now and then. It’s a few evenings. A plant doesn’t know what time it is.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Lonsborough · Ambermoor"
        },
        {
          "id": "q07-2",
          "prompt": "Why is the September update on that Thursday?",
          "response": "Because it’s the second one. It’s always the second one. She opens on Saturday, so it’s done and dusted by then. If it were the same night I’d move it, of course I would.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Lonsborough · The Thursday"
        },
        {
          "id": "q07-3",
          "prompt": "What does bloom mode do?",
          "response": "It stops the plant ringing everybody up at three in the morning. The safety things are separate. I’m almost sure that they’re separate. I’ll ask Jude.",
          "responsePinId": "i07-p03",
          "responseContextLabel": "Lonsborough · Bloom mode"
        }
      ],
      "pinReactions": [
        {
          "id": "x07-1",
          "triggerPinIds": [
            "d14-p05",
            "d13-p03",
            "d21-p06"
          ],
          "reaction": "All right. The lamps went out. It was twelve minutes and the new batteries take six weeks, and you were all deciding in three. I thought that nobody would ever need them.",
          "reactionPinId": "i07-p04",
          "reactionContextLabel": "Lonsborough · Shown the lamp test",
          "early": {
            "questionId": "q07-3",
            "reaction": "Oh, that’s a lovely thing to have kept. We were over there half of August, I hardly saw my own bed. Now, have you seen her on the big screen? Stand here. No, here. You get the whole of the frill.",
            "reactionPinId": "i07-p07",
            "reactionContextLabel": "Lonsborough · Shown papers from August"
          }
        },
        {
          "id": "x07-2",
          "triggerPinIds": [
            "d07-p05"
          ],
          "reaction": "Ambermoor write to all sorts of people. I don’t see the letters. Eighty-nine a month is quite good, actually.",
          "reactionPinId": "i07-p05",
          "reactionContextLabel": "Lonsborough · Shown Mr Ulch’s letter"
        },
        {
          "id": "x07-3",
          "triggerPinIds": [
            "d18-p10",
            "d18-p11",
            "d18-p12",
            "d18-p13"
          ],
          "reaction": "We share a customer list across the group. Everybody does that, don’t they? He’s a what?",
          "reactionPinId": "i07-p06",
          "reactionContextLabel": "Lonsborough · Shown the third name"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "Dr Wraxby says a packet of pollen is missing and points to Jude Ollerenshaw."
      },
      {
        "id": "c-02",
        "text": "The staff chart says Mr Skeffling was paid by the supplier and then voted for the trial."
      },
      {
        "id": "c-03",
        "text": "The supplier says a plant’s history goes wherever the plant goes."
      },
      {
        "id": "c-04",
        "text": "The supplier says all mist water passes under an ultraviolet lamp."
      },
      {
        "id": "c-05",
        "text": "The supplier says an update can be moved if the garden asks seven days before."
      },
      {
        "id": "c-06",
        "text": "The supplier says bloom mode leaves every safety alert on."
      },
      {
        "id": "c-07",
        "text": "The supplier says either side may leave with 60 days’ notice."
      },
      {
        "id": "c-08",
        "text": "The supplier says it keeps £1.50 of every ticket."
      },
      {
        "id": "c-09",
        "text": "The supplier says it never sees a card number."
      },
      {
        "id": "c-10",
        "text": "The supplier says its probes are right to within half a degree."
      },
      {
        "id": "c-11",
        "text": "The supplier says the August update went in as planned."
      },
      {
        "id": "c-12",
        "text": "The supplier says the exit lamps stayed lit for 60 minutes with the mains off."
      },
      {
        "id": "c-13",
        "text": "The supplier says the garden can take all its plant records away as a spreadsheet."
      },
      {
        "id": "c-14",
        "text": "The supplier says the gate opened by hand when the mains was off."
      },
      {
        "id": "c-15",
        "text": "The supplier says the gate refuses a ticket that has been used."
      },
      {
        "id": "c-16",
        "text": "The supplier says the plant will open on the night of Saturday 11 September."
      },
      {
        "id": "c-17",
        "text": "The supplier says the Tropic House cools on some evenings because the Yard door is opened for visitors."
      },
      {
        "id": "c-18",
        "text": "The supplier says there will never be more than 60 people in the Tropic House."
      },
      {
        "id": "c-19",
        "text": "The supplier says visitors’ details are kept in the United Kingdom."
      },
      {
        "id": "c-20",
        "text": "The supplier says visitors’ names and addresses are used for entry and for nothing else."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A name taken from the letters to the Director reached the supplier’s owner."
      },
      {
        "id": "e-02",
        "text": "A name typed in at the evening gate reached the supplier’s owner."
      },
      {
        "id": "e-03",
        "text": "A name written on the paper list of Friends reached the supplier’s owner."
      },
      {
        "id": "e-04",
        "text": "Mr Skeffling gave away the supplier’s fee and did not vote."
      },
      {
        "id": "e-05",
        "text": "Mr Skeffling kept the supplier’s fee and did not vote."
      },
      {
        "id": "e-06",
        "text": "Mr Skeffling kept the supplier’s fee and voted for the trial."
      },
      {
        "id": "e-07",
        "text": "Packet 4 was carried to Hull by Jude Ollerenshaw."
      },
      {
        "id": "e-08",
        "text": "Packet 4 was given to the supplier by Jude Ollerenshaw."
      },
      {
        "id": "e-09",
        "text": "Packet 4 was posted to Hull by Brackenthorpe."
      },
      {
        "id": "e-10",
        "text": "The alerts held since 1 September are for gas that escapes while the boiler is cold."
      },
      {
        "id": "e-11",
        "text": "The alerts held since 1 September are for gas that escapes while the boiler is lit."
      },
      {
        "id": "e-12",
        "text": "The alerts held since 1 September are for scent that comes from the bud."
      },
      {
        "id": "e-13",
        "text": "The August update let the Tropic House go cold until the night keeper shut the roof by hand."
      },
      {
        "id": "e-14",
        "text": "The August update let the Tropic House go cold until the roof shut itself at the end of the update."
      },
      {
        "id": "e-15",
        "text": "The August update let the Tropic House go cold until the supplier shut the roof from Selby."
      },
      {
        "id": "e-16",
        "text": "The four cool evenings in August were caused by an open door, and nobody was paid for them."
      },
      {
        "id": "e-17",
        "text": "The four cool evenings in August were chosen by the grower, and the garden was paid for them."
      },
      {
        "id": "e-18",
        "text": "The four cool evenings in August were chosen by the supplier’s owner, and the supplier was paid for them."
      },
      {
        "id": "e-19",
        "text": "The lamps lasted 12 minutes, and picture 4 was taken on 17 August."
      },
      {
        "id": "e-20",
        "text": "The lamps lasted 12 minutes, and picture 4 was taken on 18 August."
      },
      {
        "id": "e-21",
        "text": "The lamps lasted 25 minutes, and picture 4 was taken on 18 August."
      },
      {
        "id": "e-22",
        "text": "The mist since 12 August has been treated rain water."
      },
      {
        "id": "e-23",
        "text": "The mist since 12 August has been untreated rain water."
      },
      {
        "id": "e-24",
        "text": "The mist since 12 August has been untreated town water."
      },
      {
        "id": "e-25",
        "text": "The night plan would put up to 120 people in the Tropic House at once."
      },
      {
        "id": "e-26",
        "text": "The night plan would put up to 180 people in the Tropic House at once."
      },
      {
        "id": "e-27",
        "text": "The night plan would put up to 60 people in the Tropic House at once."
      },
      {
        "id": "e-28",
        "text": "The plant in bud was bought by Haverthwick after the cold of 2018."
      },
      {
        "id": "e-29",
        "text": "The plant in bud was lent by Brackenthorpe."
      },
      {
        "id": "e-30",
        "text": "The plant in bud was raised from seed at Haverthwick."
      },
      {
        "id": "e-31",
        "text": "The plant’s own growth has almost stopped, which points to an opening on Monday 13 September."
      },
      {
        "id": "e-32",
        "text": "The plant’s own growth has almost stopped, which points to an opening on Thursday 9 September."
      },
      {
        "id": "e-33",
        "text": "The plant’s own growth is steady, which points to an opening on Saturday 11 September."
      },
      {
        "id": "e-34",
        "text": "The probes read higher than the night keeper’s mercury glass."
      },
      {
        "id": "e-35",
        "text": "The probes read lower than the night keeper’s mercury glass."
      },
      {
        "id": "e-36",
        "text": "The probes read the same as the night keeper’s mercury glass, to within half a degree."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A cold night could stop the plant from opening at all."
      },
      {
        "id": "m-02",
        "text": "A fire or an explosion could follow from a warning that nobody received."
      },
      {
        "id": "m-03",
        "text": "A former member of staff could be passing plant material to a competitor."
      },
      {
        "id": "m-04",
        "text": "A house could be too full to empty safely in a fire."
      },
      {
        "id": "m-05",
        "text": "A trustee could be putting his own income before the garden’s."
      },
      {
        "id": "m-06",
        "text": "Fuel could be burned night after night for no reason."
      },
      {
        "id": "m-07",
        "text": "Leaves could be harmed by lime in the water."
      },
      {
        "id": "m-08",
        "text": "People’s personal data could be used for a purpose that they were never told about."
      },
      {
        "id": "m-09",
        "text": "Plant records could be lost if the garden leaves the supplier."
      },
      {
        "id": "m-10",
        "text": "Several people could get in on one ticket."
      },
      {
        "id": "m-11",
        "text": "Staff and visitors could breathe in harmful bacteria."
      },
      {
        "id": "m-12",
        "text": "Strangers could be walking through the houses at night."
      },
      {
        "id": "m-13",
        "text": "The garden could break an agreement about a plant that is not its own."
      },
      {
        "id": "m-14",
        "text": "The garden’s plants could be put second to somebody else’s income."
      },
      {
        "id": "m-15",
        "text": "The heat could be set by a thermometer that reads wrong."
      },
      {
        "id": "m-16",
        "text": "Ticket holders could arrive on the wrong night."
      },
      {
        "id": "m-17",
        "text": "Visitors could be left in the dark on a route that the trustees believe is safe."
      },
      {
        "id": "m-18",
        "text": "Visitors’ bank cards could be used by a thief."
      },
      {
        "id": "m-19",
        "text": "Visitors’ details could be sent abroad without safeguards."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Every alert that has been held back is released and checked today by a gas engineer, and none can be held again without our agreement."
    },
    {
      "id": "k-02",
      "text": "No update runs while the plant is in bud, and each later one waits for the head grower’s written agreement and somebody at the wheels."
    },
    {
      "id": "k-03",
      "text": "Quillfrond shares visitors’ details only with carefully selected partners."
    },
    {
      "id": "k-04",
      "text": "Quillfrond tries to balance savings on heat with the needs of the plants."
    },
    {
      "id": "k-05",
      "text": "The exit lamps get new batteries and pass a full test, timed by the garden with the power off, before anybody visits after dark."
    },
    {
      "id": "k-06",
      "text": "The gate counts people out as well as in, and closes at the number in the fire assessment, tested by us before the first night opening."
    },
    {
      "id": "k-07",
      "text": "The gate is changed so that no ticket works twice, and we try one hundred used tickets before the first night opening."
    },
    {
      "id": "k-08",
      "text": "The temperature probes are replaced, and checked against mercury glass for a week before signature."
    }
  ],
  "encodedSolution": "dd1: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"
};
