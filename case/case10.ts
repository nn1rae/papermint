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
    ],
    "finalDayLabels": ["08:00 STICK", "13:00 MIST", "16:30 QUEUE"]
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
      "look": { "skin": 3, "hair": "bun", "tone": "grey", "top": "apron", "colour": "green", "hat": "straw", "lines": true },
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
      "look": { "skin": 2, "hair": "curls", "tone": "blond", "top": "polo", "colour": "blue" },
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
            "d03-p11",
            "d22-p07",
            "d22-p08"
          ],
          "reaction": "Side B? It’s only meant to sit there while the thing wakes up. I put the vents and the fans right and then I never went back to check the rest. That’s nearly four weeks.",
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
            "d07-p02",
            "d16-p07",
            "d16-p09"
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
      "look": { "skin": 1, "hair": "crop", "tone": "grey", "top": "jumper", "colour": "navy", "hat": "beanie", "beard": "full", "lines": true },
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
      "look": { "skin": 1, "hair": "bob", "tone": "white", "top": "cardigan", "colour": "pink", "specs": "round", "extra": "pencil", "lines": true },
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
          "triggerPinIds": ["d15-p18", "d15-p19", "d15-p15", "d15-p16"],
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
      "look": { "skin": 6, "hair": "afro", "tone": "black", "top": "apron", "colour": "mustard", "extra": "earrings" },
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
          "triggerPinIds": ["d07-p05"],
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
      "look": { "skin": 2, "hair": "waves", "tone": "grey", "top": "blazer", "colour": "violet", "specs": "half", "extra": "flower", "lines": true },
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
      "look": { "skin": 1, "hair": "side", "tone": "brown", "top": "suit", "colour": "grey" },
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
  "midweek": {
    "kind": "late_file",
    "requestId": "req-15",
    "email": {
      "subject": "Constance has found her winter sketchbook",
      "body": [
        "Constance’s winter sketchbook has turned up. The tea table in the lobby has one short leg, and somebody had put the book under it. She has wiped the cover and says that no harm was done.",
        "It is on the request list with everything else. It costs the same as any paper of its size, and whether you have time for it is for you to judge."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
