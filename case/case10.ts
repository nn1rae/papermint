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
      "defaultPinReaction": "This is not from the night. I know only the night.",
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
      "defaultPinReaction": "I didn’t draw that, dear, so I can’t say.",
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
      "defaultPinReaction": "Lovely. I don’t know what that is.",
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
