import type { CaseDefinition } from '../src/engine/types';

export const CASE_08: CaseDefinition = {
  "id": "kilnavrach-gauger-2027",
  "title": "What the Angels Left",
  "clientOrganisation": "Tolmarnock & Son Ltd, Kilnavrach Distillery",
  "clientSector": "Whisky distilling and cask storage",
  "supplierName": "Stavebank Systems Ltd",
  "proposedService": "Gauger: cask register, warehouse sensors, cask scale and owners’ portal for six warehouses",
  "dataHeldSummary": "Names, addresses and holdings of about 340 cask owners, and the contents and place of 2,900 casks",
  "contractValueSummary": "£94,000 over three years",
  "decisionDeadlineSummary": "Friday 23 April 2027, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "An island, an old distillery and a brother and sister who write to each other through a solicitor. The new cask register says that four casks have vanished and that twenty litres have gone from a fifth. The warehouseman has been seen going in at three in the morning. The bond clerk says that her ledger is right. Each of them is certain, and the solicitor with the spare vote has until Friday’s boat.",
  "managerName": "Hamish Dalgrennie",
  "managerRole": "Solicitor, and holder of the casting vote",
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
      "06:40 BOAT",
      "12:30 SOUP",
      "18:00 STOVE"
    ],
    "finalDayLabels": ["06:40 BOAT", "12:30 SOUP", "16:30 STOVE"]
  },
  "places": [
    {
      "id": "place-01",
      "name": "Warehouse 2",
      "kindLabel": "DUNNAGE WAREHOUSE · 1911",
      "city": "Kilnavrach",
      "summary": "Earth floor, small windows, 212 casks and a cat. It smells of raisins and wet stone.",
      "tileAccent": "amber"
    },
    {
      "id": "place-02",
      "name": "The Bond Office",
      "kindLabel": "LEDGERS · ONE KETTLE",
      "city": "Kilnavrach",
      "summary": "Up two steps. The chair leans and so does the shelf.",
      "tileAccent": "white"
    },
    {
      "id": "place-03",
      "name": "Pier House",
      "kindLabel": "ROOMS · NEWSLETTER",
      "city": "Orrisay harbour",
      "summary": "Four bedrooms and a photocopier. Porridge is included.",
      "tileAccent": "mint"
    },
    {
      "id": "place-04",
      "name": "Stavebank Systems",
      "kindLabel": "SUPPLIER",
      "city": "Carlisle",
      "summary": "Two floors above a carpet shop, a long way from the sea.",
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
    "doc-09"
  ],
  "documents": [
    {
      "id": "doc-01",
      "kind": "brief",
      "code": "MEMO-01",
      "title": "Two Owners and One Spare Vote",
      "subtitle": "Please read this first",
      "categoryLabel": "INTERNAL MEMO",
      "date": "19 Apr 2027",
      "author": "Hamish Dalgrennie",
      "fromRole": "Hamish Dalgrennie, holder of one share",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Stavebank Systems Ltd, Carlisle"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Gauger: cask register, warehouse sensors, cask scale and owners’ portal"
          }
        },
        {
          "label": "Start",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Start",
            "text": "Monday 3 May 2027, all six warehouses"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 23 April 2027, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The family",
          "text": "I was Torquil Tolmarnock’s solicitor for forty years. When he died he left the Kilnavrach distillery to his two children, half each, and he left me a single share so that somebody could break a tie. I took it for a joke. I have now broken nine ties, and I am no longer invited to supper at either house."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The quarrel",
          "text": "Fingal wants to sign with Stavebank. Marsali would sooner put her hand in the mash tun. They have stopped speaking and they write to me instead. Their latest letters are in your bundle."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · The casks",
          "text": "There are 2,900 casks on the island. About 340 belong to other people: some inherited, some bought when a cask cost less than a bicycle. We keep them until the owners want them. In law we answer for every litre, to the owners and to HMRC."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The trial",
          "text": "Stavebank has had Warehouse 2 since October. It is the old one by the burn, with an earth floor and 212 casks, eighteen of them privately owned. If I vote yes, Gauger takes over everything on 3 May, and Wilma’s paper ledger goes into a glass case in the visitor centre."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · The talk",
          "text": "You will hear that whisky has gone missing. On this island it is always said that whisky has gone missing. Dod Gairnshaw has looked after that warehouse for thirty-one years and people have begun to look at their boots when he comes into the shop. I should like to know if they ought to."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Memo · The question",
          "text": "Can we trust Stavebank with other people’s whisky, on the terms offered? You may ask for any paper on the island and speak to anybody. The boat goes on Friday at six."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Gauger",
      "subtitle": "Answers from Stavebank Systems Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "05 Apr 2027",
      "author": "Giles Wetherfold",
      "respondentOrg": "Stavebank Systems Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Giles Wetherfold, Managing Director, 5 April 2027. True to the best of my knowledge."
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "REG-01",
          "domain": "Register",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · REG-01 question",
            "text": "How do you make sure that every cask is in the register?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · REG-01 response",
            "text": "Each cask has a unique tag and a single register entry."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · REG-01 notes",
            "text": "The tag goes on the end, above the paint."
          }
        },
        {
          "rowId": "r-02",
          "refCode": "REG-02",
          "domain": "Register",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · REG-02 question",
            "text": "How do you work out what is in a cask?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · REG-02 response",
            "text": "We weigh the cask and take off what it weighs empty. The register holds the present empty weight of every cask."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · REG-02 notes",
            "text": "Kilos are turned into litres with the standard tables."
          }
        },
        {
          "rowId": "r-03",
          "refCode": "REG-03",
          "domain": "Register",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · REG-03 question",
            "text": "Has anything entered in the register ever been lost?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · REG-03 response",
            "text": "No. It is copied every Saturday night and nothing has been lost."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · REG-03 notes",
            "text": "There was one short stop in November, put right the same day."
          }
        },
        {
          "rowId": "r-04",
          "refCode": "REG-04",
          "domain": "Register",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · REG-04 question",
            "text": "Can we have our data if we leave?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · REG-04 response",
            "text": "Yes. The whole register can be saved as a spreadsheet at any time, by you, without asking."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · REG-04 notes",
            "text": "Tried with Ms Auchterby on 3 February."
          }
        },
        {
          "rowId": "r-05",
          "refCode": "WGH-01",
          "domain": "Weighing",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · WGH-01 question",
            "text": "How often were the casks weighed in the trial?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · WGH-01 response",
            "text": "Twice. Every cask went on the scale in October and again in March."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · WGH-01 notes",
            "text": "The scale is checked against a 100 kg weight each morning."
          }
        },
        {
          "rowId": "r-06",
          "refCode": "WGH-02",
          "domain": "Weighing",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · WGH-02 question",
            "text": "What does the strength in the register mean?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · WGH-02 response",
            "text": "It is the true strength at 20 degrees, as the law requires."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · WGH-02 notes",
            "text": "Six casks have a probe that reads strength by itself."
          }
        },
        {
          "rowId": "r-07",
          "refCode": "WGH-03",
          "domain": "Weighing",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · WGH-03 question",
            "text": "Where do your expected losses come from?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · WGH-03 response",
            "text": "From years of records in warehouses like yours."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · WGH-03 notes",
            "text": "Used for forecasts on the owners’ portal."
          }
        },
        {
          "rowId": "r-08",
          "refCode": "POR-01",
          "domain": "Owners’ portal",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · POR-01 question",
            "text": "How do you know who is selling a cask?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · POR-01 response",
            "text": "Somebody in our office checks the identity documents of both people before a sale goes through."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · POR-01 notes",
            "text": "Three sales in the trial, all completed."
          }
        },
        {
          "rowId": "r-09",
          "refCode": "POR-02",
          "domain": "Owners’ portal",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · POR-02 question",
            "text": "How do owners sign in?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · POR-02 response",
            "text": "With a password and a code sent to their telephone."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · POR-02 notes",
            "text": "Three wrong codes lock the account."
          }
        },
        {
          "rowId": "r-10",
          "refCode": "SAF-01",
          "domain": "Safety",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · SAF-01 question",
            "text": "Is your equipment safe among whisky vapour?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · SAF-01 response",
            "text": "Yes. Everything we keep inside the yellow line is certified for it."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · SAF-01 notes",
            "text": "See the statement from Fellgate."
          }
        },
        {
          "rowId": "r-11",
          "refCode": "DOR-01",
          "domain": "Doors",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · DOR-01 question",
            "text": "Do you record who opens the warehouse?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · DOR-01 response",
            "text": "Every opening is recorded with the key that was used."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · DOR-01 notes",
            "text": "Keys belong to named people."
          }
        },
        {
          "rowId": "r-12",
          "refCode": "PAY-01",
          "domain": "Interests",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · PAY-01 question",
            "text": "Have you paid or lent anything to either of the owners?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · PAY-01 response",
            "text": "No."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · PAY-01 notes",
            "text": "Local costs are listed in our trial report."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "diagram",
      "code": "PLAN-03",
      "title": "Warehouse 2 and the Yard",
      "subtitle": "Walls, doors and power",
      "categoryLabel": "WAREHOUSE PLAN",
      "date": "28 Sep 2026",
      "author": "Wilma Auchterby",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "Warehouse 2, with the office and the yard. Drawn for the trial, 28 September 2026, from the 1911 plan and a tape measure. W. Auchterby."
      },
      "isSitePlan": true,
      "viewBoxWidth": 980,
      "viewBoxHeight": 460,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone YARD",
          "label": "YARD",
          "sublabel": "Outside, cobbled",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 420
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone WAREHOUSE 2",
          "label": "WAREHOUSE 2",
          "sublabel": "All of it is inside the yellow line",
          "x": 362,
          "y": 20,
          "width": 240,
          "height": 420
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Plan · Zone OFFICE",
          "label": "OFFICE",
          "sublabel": "Outside the yellow line",
          "x": 728,
          "y": 20,
          "width": 236,
          "height": 420
        }
      ],
      "nodes": [
        {
          "id": "n-y1",
          "pinId": "d03-p05",
          "contextLabel": "Plan · Box Cart road",
          "label": "Cart road",
          "sublabel": "To the pier, 400 m",
          "nodeType": "external",
          "x": 30,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-y2",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Yard",
          "label": "Yard",
          "sublabel": "Open to the rain, no power",
          "nodeType": "external",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-y3",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Cooperage",
          "label": "Cooperage",
          "sublabel": "Senga’s, across the burn",
          "nodeType": "ops",
          "x": 30,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-y4",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box The burn",
          "label": "The burn",
          "sublabel": "Rises after heavy rain",
          "nodeType": "external",
          "x": 30,
          "y": 348,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-w1",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Bays A, B, C",
          "label": "Bays A, B, C",
          "sublabel": "212 casks, three high",
          "nodeType": "data",
          "x": 376,
          "y": 72,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-w2",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box Big door",
          "label": "Big door",
          "sublabel": "2.10 m wide",
          "nodeType": "edge",
          "x": 376,
          "y": 164,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-w3",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box Emptying trough",
          "label": "Emptying trough",
          "sublabel": "Sealed socket, for the pump",
          "nodeType": "compute",
          "x": 376,
          "y": 256,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-w4",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box Bung store",
          "label": "Bung store",
          "sublabel": "Seals, chalk, two buckets",
          "nodeType": "client",
          "x": 376,
          "y": 348,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-o1",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box Base station",
          "label": "Base station",
          "sublabel": "10.61.4.10",
          "nodeType": "compute",
          "x": 742,
          "y": 72,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-o2",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box Office door",
          "label": "Office door",
          "sublabel": "0.76 m wide, two steps up",
          "nodeType": "edge",
          "x": 742,
          "y": 164,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-o3",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Desk and ledger",
          "label": "Desk and ledger",
          "sublabel": "Two ordinary sockets",
          "nodeType": "client",
          "x": 742,
          "y": 256,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-o4",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Kettle",
          "label": "Kettle",
          "sublabel": "Shared, washed by Wilma",
          "nodeType": "client",
          "x": 742,
          "y": 348,
          "width": 208,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Link carts",
          "fromNodeId": "n-y2",
          "toNodeId": "n-w2",
          "label": "Carts",
          "protocol": "Level ground"
        },
        {
          "id": "e-02",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Link office way",
          "fromNodeId": "n-w2",
          "toNodeId": "n-o2",
          "label": "On foot",
          "protocol": "Only way in"
        },
        {
          "id": "e-03",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Link signal",
          "fromNodeId": "n-w1",
          "toNodeId": "n-o1",
          "label": "Tag signal",
          "protocol": "Wireless"
        },
        {
          "id": "e-04",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Link flood",
          "fromNodeId": "n-y4",
          "toNodeId": "n-w4",
          "label": "Floods here",
          "protocol": "Sandbags"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p21",
          "contextLabel": "Plan · Note on power",
          "text": "There are three sockets in the whole place, two at my desk and the sealed one by the trough. Dod has asked for a fourth since 1998."
        },
        {
          "pinId": "d03-p22",
          "contextLabel": "Plan · Note on casks",
          "text": "The casks lie three high with one gangway down the front. To reach a cask at the back, you move the ones before it."
        },
        {
          "pinId": "d03-p23",
          "contextLabel": "Plan · Note on the burn",
          "text": "High-water mark on the wall, December 2015: 41 cm."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "policy",
      "code": "BOOK-04",
      "title": "The Bond Book",
      "subtitle": "How we keep casks at Kilnavrach",
      "categoryLabel": "HOUSE RULES",
      "date": "14 Jan 2026",
      "author": "Wilma Auchterby",
      "docControl": {
        "versionPin": {
          "pinId": "d04-p01",
          "contextLabel": "Book · Edition",
          "text": "Twenty-second edition, 14 January 2026"
        },
        "ownerPin": {
          "pinId": "d04-p02",
          "contextLabel": "Book · Keeper",
          "text": "Wilma Auchterby, Bond Clerk"
        },
        "reviewCyclePin": {
          "pinId": "d04-p03",
          "contextLabel": "Book · Review",
          "text": "Every January, when it is too wet to do anything else"
        },
        "classificationPin": {
          "pinId": "d04-p04",
          "contextLabel": "Book · Readers",
          "text": "Anybody who touches a cask"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "What a cask does",
          "clauses": [
            {
              "pinId": "d04-p05",
              "contextLabel": "Book · Size",
              "text": "A barrel holds about 200 litres when full, a hogshead 250, a butt 500. A new owner always hopes for more."
            },
            {
              "pinId": "d04-p06",
              "contextLabel": "Book · Evaporation",
              "text": "Whisky goes through the wood. We lose about two in every hundred litres of pure alcohol each year, and so does everybody else in Scotland. It adds up: after ten years there is a little over four-fifths left."
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "Book · Strength",
              "text": "It is damp here, so the alcohol leaves faster than the water. Our casks lose between a quarter and three-quarters of a point of strength in a year. I have done this for thirty-eight years and I have yet to see one go up."
            },
            {
              "pinId": "d04-p08",
              "contextLabel": "Book · Forty per cent",
              "text": "Under 40% it may not be sold as Scotch whisky. An old barrel wants watching."
            }
          ]
        },
        {
          "number": "2",
          "heading": "How we measure",
          "clauses": [
            {
              "pinId": "d04-p09",
              "contextLabel": "Book · Dipping",
              "text": "A rod through the bung gives the litres. It does not care what the cask weighs."
            },
            {
              "pinId": "d04-p10",
              "contextLabel": "Book · Pure alcohol",
              "text": "Litres times strength. 200 litres at 50% is 100 litres of pure alcohol."
            },
            {
              "pinId": "d04-p11",
              "contextLabel": "Book · Weight",
              "text": "A kilo of whisky fills more than a litre: 1.06 litres at 42%, 1.09 at 55%, 1.10 at 60%."
            },
            {
              "pinId": "d04-p12",
              "contextLabel": "Book · Cold",
              "text": "A strength is only a strength at 20 degrees. I warm the sample on my own radiator. If you cannot, there is my own rule of thumb: add four-tenths of a point for every degree under twenty. HMRC would not thank you for it, but it has never let me down by more than half a point."
            }
          ]
        },
        {
          "number": "3",
          "heading": "How we keep order",
          "clauses": [
            {
              "pinId": "d04-p13",
              "contextLabel": "Book · Seals",
              "text": "Every bung has a numbered seal. When a seal is cut the old number goes in the ledger beside the new one."
            },
            {
              "pinId": "d04-p14",
              "contextLabel": "Book · Yellow line",
              "text": "Vapour lies low and spreads. Nothing electrical stays inside the yellow line unless its certificate says that it may. No extension leads across the line, not even for the wireless when the football is on."
            },
            {
              "pinId": "d04-p15",
              "contextLabel": "Book · Screen numbers",
              "text": "During the trial, Dod enters each move on the warehouse screen. When the screen has taken it, it gives a number beginning with M. He copies that into the day book."
            },
            {
              "pinId": "d04-p16",
              "contextLabel": "Book · Selling",
              "text": "A cask changes hands when the owner writes to me and I know who the owner is. If I do not, I go round."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d04-p17",
          "contextLabel": "Book · Changes",
          "text": "Twenty-second edition: screen numbers added in ink on 2 October 2026. Wireless added after a discussion with Dod."
        }
      ]
    },
    {
      "id": "doc-05",
      "kind": "notes",
      "code": "TRIAL-05",
      "title": "Gauger at Kilnavrach: Trial Report",
      "subtitle": "For Mr Dalgrennie and the owners",
      "categoryLabel": "SUPPLIER REPORT",
      "date": "02 Apr 2027",
      "author": "Giles Wetherfold",
      "meetingLocation": "Carlisle",
      "attendeesPin": {
        "pinId": "d05-p01",
        "contextLabel": "Report · Heading",
        "text": "Warehouse 2, Monday 5 October 2026 to Friday 19 March 2027. Prepared by Giles Wetherfold with Tamsin Ollerby, field engineer."
      },
      "agendaItems": [
        {
          "heading": "The count",
          "entries": [
            {
              "pinId": "d05-p02",
              "contextLabel": "Report · Entries",
              "text": "The register for Warehouse 2 holds 208 casks. The paper ledger said 212 when we began."
            },
            {
              "pinId": "d05-p03",
              "contextLabel": "Report · Shortfall",
              "text": "Four casks on the ledger could not be found. All four were privately owned. We suggest that they are written off and the owners told."
            }
          ]
        },
        {
          "heading": "The whisky",
          "entries": [
            {
              "pinId": "d05-p04",
              "contextLabel": "Report · Weighing",
              "text": "Weights and strengths for March are complete, and we are pleased with them."
            },
            {
              "pinId": "d05-p05",
              "contextLabel": "Report · Cask 26",
              "text": "One cask needs a word. On 28 August Ms Auchterby’s rod found 211.0 litres in cask 26. When we weighed it in October there were 190.9. That is 20.1 litres in under two months, and evaporation would explain about half of one."
            },
            {
              "pinId": "d05-p06",
              "contextLabel": "Report · Night doors",
              "text": "The door sensor shows Warehouse 2 being opened at night three times between December and January, each time with the same key. We draw no conclusion."
            }
          ]
        },
        {
          "heading": "The owners",
          "entries": [
            {
              "pinId": "d05-p07",
              "contextLabel": "Report · Notices",
              "text": "Low-strength notices began on 4 January. One went out that morning, for cask 58. The owner acted on it inside a fortnight, which is just what the portal is for."
            },
            {
              "pinId": "d05-p08",
              "contextLabel": "Report · Sales",
              "text": "Three casks have changed hands on the portal without a single sheet of paper."
            }
          ]
        },
        {
          "heading": "The bill",
          "entries": [
            {
              "pinId": "d05-p09",
              "contextLabel": "Report · Local costs",
              "text": "Paid on the island during the trial: ferry fares £1,140, F. Tolmarnock £2,400, fish suppers £212."
            },
            {
              "pinId": "d05-p10",
              "contextLabel": "Report · Price",
              "text": "£94,000 over three years for all six warehouses."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-p11",
          "contextLabel": "Report · Next",
          "text": "From 3 May the register is the only record. The ledger may be closed on the same day."
        },
        {
          "pinId": "d05-p12",
          "contextLabel": "Report · Birds",
          "text": "A robin has built on the Bay C sensor. We have left it alone."
        }
      ]
    },
    {
      "id": "doc-06",
      "kind": "register",
      "code": "STMT-06",
      "title": "Owner’s Statement: Cask 41",
      "subtitle": "Printed from the owners’ portal",
      "categoryLabel": "PORTAL PRINTOUT",
      "date": "15 Mar 2027",
      "author": "Stavebank Gauger",
      "headerNotePin": {
        "pinId": "d06-p01",
        "contextLabel": "Statement · Heading",
        "text": "Owner: Mr C. Plenderwick. This statement replaces the yearly card from the bond office."
      },
      "columns": [
        "Item",
        "What the portal shows"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Statement · Number item",
              "text": "Cask"
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Statement · Number shown",
              "text": "41, Warehouse 2"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d06-p04",
              "contextLabel": "Statement · Contents item",
              "text": "Contents on 10 March 2027"
            },
            {
              "pinId": "d06-p05",
              "contextLabel": "Statement · Contents shown",
              "text": "429.1 litres"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d06-p06",
              "contextLabel": "Statement · Strength item",
              "text": "Strength on 10 March 2027"
            },
            {
              "pinId": "d06-p07",
              "contextLabel": "Statement · Strength shown",
              "text": "47.3%"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d06-p08",
              "contextLabel": "Statement · October item",
              "text": "Contents in October 2026"
            },
            {
              "pinId": "d06-p09",
              "contextLabel": "Statement · October shown",
              "text": "431.0 litres at 52.8%"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d06-p10",
              "contextLabel": "Statement · Forecast item",
              "text": "Forecast for 2030"
            },
            {
              "pinId": "d06-p11",
              "contextLabel": "Statement · Forecast shown",
              "text": "See your adviser"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d06-p12",
              "contextLabel": "Statement · Neighbour item",
              "text": "You may also like"
            },
            {
              "pinId": "d06-p13",
              "contextLabel": "Statement · Neighbour shown",
              "text": "Cask 58 has just been sold. Ask about yours."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d06-p14",
              "contextLabel": "Statement · Greeting item",
              "text": "Message"
            },
            {
              "pinId": "d06-p15",
              "contextLabel": "Statement · Greeting shown",
              "text": "Good news, Cuthbert! Your cask is doing well."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d06-p16",
              "contextLabel": "Statement · Pencil item",
              "text": "Written underneath in pencil"
            },
            {
              "pinId": "d06-p17",
              "contextLabel": "Statement · Pencil shown",
              "text": "Where did you find the rest of it? I have a hogshead. C.P."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "email",
      "code": "POST-07",
      "title": "Three Letters to Mr Dalgrennie",
      "subtitle": "Two from the family, one from an owner",
      "categoryLabel": "CORRESPONDENCE",
      "date": "12 Apr 2027",
      "author": "Dalgrennie’s office",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Mr C. Plenderwick",
          "to": "H. Dalgrennie",
          "sentAt": "22 Mar 2027",
          "subject": "Where is my whisky?",
          "headerPin": {
            "pinId": "d07-p01",
            "contextLabel": "Letters · Plenderwick heading",
            "text": "By post, typed, with a table attached"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p02",
              "contextLabel": "Letters · Plenderwick paragraph A",
              "text": "I tuned pianos for forty-four years and I am used to small differences. My cask was filled in 1998. In August 2016 your Ms Auchterby’s card gave me 110.3 litres of pure alcohol. In August 2026 it gave me 90.1. That is 20.2 litres gone in ten years. I should like to know who drank them."
            },
            {
              "pinId": "d07-p03",
              "contextLabel": "Letters · Plenderwick paragraph B",
              "text": "Now I have a statement from a computer. I have written on it in pencil and I enclose it. I cannot decide which of you is robbing me and which of you is trying to make it up to me."
            },
            {
              "pinId": "d07-p04",
              "contextLabel": "Letters · Plenderwick paragraph C",
              "text": "I shall be on the island from the 20th, at Pier House, where the back bedroom is free again."
            }
          ],
          "signature": "Cuthbert Plenderwick"
        },
        {
          "messageId": "m-02",
          "from": "Fingal Tolmarnock",
          "to": "H. Dalgrennie",
          "sentAt": "9 Apr 2027",
          "subject": "Please vote",
          "headerPin": {
            "pinId": "d07-p05",
            "contextLabel": "Letters · Fingal heading",
            "text": "By email, sent at 01:12"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p06",
              "contextLabel": "Letters · Fingal paragraph A",
              "text": "Wilma retires in September. When she goes, the only index to 2,900 casks goes with her, because it is in her head. In 2019 a page of the ledger got wet and it took Wilma and Marsali eleven weeks to answer one question from HMRC. That is what we are defending."
            },
            {
              "pinId": "d07-p07",
              "contextLabel": "Letters · Fingal paragraph B",
              "text": "Marsali will tell you that I am in Stavebank’s pocket. I bought Giles one lunch. He had the soup."
            },
            {
              "pinId": "d07-p08",
              "contextLabel": "Letters · Fingal paragraph C",
              "text": "Ask her about Dod and she will say that I have thrown him overboard. I have not. I went to his door twice last week and both times I walked home again, because I did not know what to say."
            }
          ],
          "signature": "Fingal"
        },
        {
          "messageId": "m-03",
          "from": "Marsali Tolmarnock",
          "to": "H. Dalgrennie",
          "sentAt": "12 Apr 2027",
          "subject": "Do not vote",
          "headerPin": {
            "pinId": "d07-p09",
            "contextLabel": "Letters · Marsali heading",
            "text": "By hand, through the letter box"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p10",
              "contextLabel": "Letters · Marsali paragraph A",
              "text": "My brother has never filled a cask in his life. The sign over the gate says Tolmarnock & Son, and I have been under it since six this morning."
            },
            {
              "pinId": "d07-p11",
              "contextLabel": "Letters · Marsali paragraph B",
              "text": "Dod is being called a thief on the strength of a bathroom scale. He taught us both to swim off the pier, one under each arm. Fingal has not said a word for him. I notice that."
            },
            {
              "pinId": "d07-p12",
              "contextLabel": "Letters · Marsali paragraph C",
              "text": "Ask Fingal who has been paid. It is there in their own report, with the initial, bold as you like."
            }
          ],
          "signature": "M.T."
        }
      ]
    },
    {
      "id": "doc-08",
      "kind": "orgchart",
      "code": "PEOPLE-08",
      "title": "Who Does What at Kilnavrach",
      "subtitle": "The distillery, and the people of the trial",
      "categoryLabel": "ORG CHART",
      "date": "01 Mar 2027",
      "author": "Wilma Auchterby",
      "entityHeaderPin": {
        "pinId": "d08-p01",
        "contextLabel": "People · Company",
        "text": "Tolmarnock & Son Ltd, Kilnavrach Distillery, Isle of Orrisay. Twenty-three employees, including the son."
      },
      "nodes": [
        {
          "id": "n-1",
          "pinId": "d08-p02",
          "contextLabel": "People · Casting vote",
          "roleTitle": "Casting vote",
          "holderName": "Hamish Dalgrennie",
          "department": "One share",
          "meta": "Solicitor, semi-retired",
          "tier": 0
        },
        {
          "id": "n-2",
          "pinId": "d08-p03",
          "contextLabel": "People · Owner and Distiller",
          "roleTitle": "Owner and Distiller",
          "holderName": "Marsali Tolmarnock",
          "department": "Half the shares",
          "meta": "Makes the whisky",
          "parentId": "n-1",
          "tier": 1
        },
        {
          "id": "n-3",
          "pinId": "d08-p04",
          "contextLabel": "People · Owner and Commercial Director",
          "roleTitle": "Owner and Commercial Director",
          "holderName": "Fingal Tolmarnock",
          "department": "Half the shares",
          "meta": "Sells the whisky. Brought in Stavebank.",
          "parentId": "n-1",
          "tier": 1
        },
        {
          "id": "n-4",
          "pinId": "d08-p05",
          "contextLabel": "People · Bond Clerk",
          "roleTitle": "Bond Clerk",
          "holderName": "Wilma Auchterby",
          "department": "Bond office",
          "meta": "Ledger, HMRC, owners. Retires 30 September.",
          "parentId": "n-2",
          "tier": 2
        },
        {
          "id": "n-5",
          "pinId": "d08-p06",
          "contextLabel": "People · Warehouseman",
          "roleTitle": "Warehouseman",
          "holderName": "Dod Gairnshaw",
          "department": "Warehouses 1 to 3",
          "meta": "Thirty-one years. Lives across the burn from No. 2.",
          "parentId": "n-2",
          "tier": 2
        },
        {
          "id": "n-6",
          "pinId": "d08-p07",
          "contextLabel": "People · Cooper",
          "roleTitle": "Cooper",
          "holderName": "Senga Braidlaw",
          "department": "Cooperage",
          "meta": "Mends what the others drop",
          "parentId": "n-2",
          "tier": 2
        },
        {
          "id": "n-7",
          "pinId": "d08-p08",
          "contextLabel": "People · Field Engineer",
          "roleTitle": "Field Engineer",
          "holderName": "Tamsin Ollerby",
          "department": "Stavebank Systems",
          "meta": "On the island for the trial, on and off",
          "parentId": "n-3",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d08-p09",
          "contextLabel": "People · Note on post",
          "text": "The Post Office counter is shut until a new postmistress can be found. Parcels to the pier shop."
        },
        {
          "pinId": "d08-p10",
          "contextLabel": "People · Note on pay",
          "text": "Suppliers do not take orders from the family. The family has been told."
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "certificate",
      "code": "CERT-09",
      "title": "Statement of Conformity: Spirit Vapour",
      "subtitle": "Supplied by Stavebank with the questionnaire",
      "categoryLabel": "CERTIFICATE",
      "date": "11 Sep 2026",
      "author": "Fellgate Certification",
      "issuerName": "Fellgate Certification",
      "standardTitle": "Equipment for use where spirit vapour may be present (Zone 2)",
      "certificateNumberPin": {
        "pinId": "d09-p01",
        "contextLabel": "Certificate · Number",
        "text": "FG-20318, issued 11 September 2026"
      },
      "registeredEntityPin": {
        "pinId": "d09-p02",
        "contextLabel": "Certificate · Holder",
        "text": "Stavebank Systems Ltd, Carlisle"
      },
      "scopeStatementPin": {
        "pinId": "d09-p03",
        "contextLabel": "Certificate · Equipment",
        "text": "Cask tag T4. Strength probe PR-1. Door sensor DS-1. Scale bogie SB-2. Tagging gun TG-1."
      },
      "coveredLocationsPin": {
        "pinId": "d09-p04",
        "contextLabel": "Certificate · Where",
        "text": "May be used inside a marked vapour area. Suitable for damp floors."
      },
      "validityDatesPin": {
        "pinId": "d09-p05",
        "contextLabel": "Certificate · Dates",
        "text": "Valid to 10 September 2029"
      },
      "accreditationNotePin": {
        "pinId": "d09-p06",
        "contextLabel": "Certificate · Note",
        "text": "This statement covers the items named and no others."
      },
      "signatory": "For Fellgate Certification"
    },
    {
      "id": "doc-10",
      "kind": "register",
      "code": "GAUGE-10",
      "title": "Gauger Register: Private Casks",
      "subtitle": "Warehouse 2, October and March side by side",
      "categoryLabel": "REGISTER EXTRACT",
      "date": "19 Mar 2027",
      "author": "Stavebank Gauger",
      "headerNotePin": {
        "pinId": "d10-p01",
        "contextLabel": "Register · Heading",
        "text": "Privately owned casks in Warehouse 2. October: litres by weight, strengths taken from the bond clerk’s gauging in August. March: as entered on 10 March 2027. “P” marks a cask with a probe."
      },
      "columns": [
        "Cask",
        "Owner",
        "Empty, kg",
        "Oct, litres",
        "Oct, %",
        "Mar, litres",
        "Mar, %"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d10-p02",
              "contextLabel": "Register · Line 8 number",
              "text": "8"
            },
            {
              "pinId": "d10-p03",
              "contextLabel": "Register · Line 8 owner",
              "text": "Orrisay Shinty Club"
            },
            {
              "pinId": "d10-p04",
              "contextLabel": "Register · Line 8 empty weight",
              "text": "63"
            },
            {
              "pinId": "d10-p05",
              "contextLabel": "Register · Line 8 October litres",
              "text": "211.5"
            },
            {
              "pinId": "d10-p06",
              "contextLabel": "Register · Line 8 October strength",
              "text": "56.2"
            },
            {
              "pinId": "d10-p07",
              "contextLabel": "Register · Line 8 March litres",
              "text": "209.4"
            },
            {
              "pinId": "d10-p08",
              "contextLabel": "Register · Line 8 March strength",
              "text": "56.4"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d10-p09",
              "contextLabel": "Register · Line 12 number",
              "text": "12"
            },
            {
              "pinId": "d10-p10",
              "contextLabel": "Register · Line 12 owner",
              "text": "Mrs Tillycairney"
            },
            {
              "pinId": "d10-p11",
              "contextLabel": "Register · Line 12 empty weight",
              "text": "50"
            },
            {
              "pinId": "d10-p12",
              "contextLabel": "Register · Line 12 October litres",
              "text": "157.6"
            },
            {
              "pinId": "d10-p13",
              "contextLabel": "Register · Line 12 October strength",
              "text": "55.5"
            },
            {
              "pinId": "d10-p14",
              "contextLabel": "Register · Line 12 March litres",
              "text": "156.0"
            },
            {
              "pinId": "d10-p15",
              "contextLabel": "Register · Line 12 March strength",
              "text": "55.7"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d10-p16",
              "contextLabel": "Register · Line 19 number",
              "text": "19 P"
            },
            {
              "pinId": "d10-p17",
              "contextLabel": "Register · Line 19 owner",
              "text": "Revd Monzievaird"
            },
            {
              "pinId": "d10-p18",
              "contextLabel": "Register · Line 19 empty weight",
              "text": "62"
            },
            {
              "pinId": "d10-p19",
              "contextLabel": "Register · Line 19 October litres",
              "text": "195.0"
            },
            {
              "pinId": "d10-p20",
              "contextLabel": "Register · Line 19 October strength",
              "text": "52.2"
            },
            {
              "pinId": "d10-p21",
              "contextLabel": "Register · Line 19 March litres",
              "text": "193.7"
            },
            {
              "pinId": "d10-p22",
              "contextLabel": "Register · Line 19 March strength",
              "text": "46.6"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d10-p23",
              "contextLabel": "Register · Line 26 number",
              "text": "26 P"
            },
            {
              "pinId": "d10-p24",
              "contextLabel": "Register · Line 26 owner",
              "text": "The Bothy Bar"
            },
            {
              "pinId": "d10-p25",
              "contextLabel": "Register · Line 26 empty weight",
              "text": "64"
            },
            {
              "pinId": "d10-p26",
              "contextLabel": "Register · Line 26 October litres",
              "text": "190.9"
            },
            {
              "pinId": "d10-p27",
              "contextLabel": "Register · Line 26 October strength",
              "text": "55.2"
            },
            {
              "pinId": "d10-p28",
              "contextLabel": "Register · Line 26 March litres",
              "text": "189.7"
            },
            {
              "pinId": "d10-p29",
              "contextLabel": "Register · Line 26 March strength",
              "text": "49.7"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d10-p30",
              "contextLabel": "Register · Line 33 number",
              "text": "33"
            },
            {
              "pinId": "d10-p31",
              "contextLabel": "Register · Line 33 owner",
              "text": "Miss F. Tolmarnock, Pier House"
            },
            {
              "pinId": "d10-p32",
              "contextLabel": "Register · Line 33 empty weight",
              "text": "53"
            },
            {
              "pinId": "d10-p33",
              "contextLabel": "Register · Line 33 October litres",
              "text": "140.5"
            },
            {
              "pinId": "d10-p34",
              "contextLabel": "Register · Line 33 October strength",
              "text": "47.6"
            },
            {
              "pinId": "d10-p35",
              "contextLabel": "Register · Line 33 March litres",
              "text": "139.1"
            },
            {
              "pinId": "d10-p36",
              "contextLabel": "Register · Line 33 March strength",
              "text": "47.8"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d10-p37",
              "contextLabel": "Register · Line 41 number",
              "text": "41 P"
            },
            {
              "pinId": "d10-p38",
              "contextLabel": "Register · Line 41 owner",
              "text": "Mr C. Plenderwick"
            },
            {
              "pinId": "d10-p39",
              "contextLabel": "Register · Line 41 empty weight",
              "text": "108"
            },
            {
              "pinId": "d10-p40",
              "contextLabel": "Register · Line 41 October litres",
              "text": "431.0"
            },
            {
              "pinId": "d10-p41",
              "contextLabel": "Register · Line 41 October strength",
              "text": "52.8"
            },
            {
              "pinId": "d10-p42",
              "contextLabel": "Register · Line 41 March litres",
              "text": "429.1"
            },
            {
              "pinId": "d10-p43",
              "contextLabel": "Register · Line 41 March strength",
              "text": "47.3"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d10-p44",
              "contextLabel": "Register · Line 47 number",
              "text": "47"
            },
            {
              "pinId": "d10-p45",
              "contextLabel": "Register · Line 47 owner",
              "text": "Orrisay School Fund"
            },
            {
              "pinId": "d10-p46",
              "contextLabel": "Register · Line 47 empty weight",
              "text": "51"
            },
            {
              "pinId": "d10-p47",
              "contextLabel": "Register · Line 47 October litres",
              "text": "165.5"
            },
            {
              "pinId": "d10-p48",
              "contextLabel": "Register · Line 47 October strength",
              "text": "56.9"
            },
            {
              "pinId": "d10-p49",
              "contextLabel": "Register · Line 47 March litres",
              "text": "163.8"
            },
            {
              "pinId": "d10-p50",
              "contextLabel": "Register · Line 47 March strength",
              "text": "57.1"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d10-p51",
              "contextLabel": "Register · Line 52 number",
              "text": "52"
            },
            {
              "pinId": "d10-p52",
              "contextLabel": "Register · Line 52 owner",
              "text": "Ferry Crew Christmas Club"
            },
            {
              "pinId": "d10-p53",
              "contextLabel": "Register · Line 52 empty weight",
              "text": "65"
            },
            {
              "pinId": "d10-p54",
              "contextLabel": "Register · Line 52 October litres",
              "text": "205.6"
            },
            {
              "pinId": "d10-p55",
              "contextLabel": "Register · Line 52 October strength",
              "text": "54.1"
            },
            {
              "pinId": "d10-p56",
              "contextLabel": "Register · Line 52 March litres",
              "text": "203.5"
            },
            {
              "pinId": "d10-p57",
              "contextLabel": "Register · Line 52 March strength",
              "text": "54.3"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d10-p58",
              "contextLabel": "Register · Line 58 number",
              "text": "58 P"
            },
            {
              "pinId": "d10-p59",
              "contextLabel": "Register · Line 58 owner",
              "text": "Mr B. Aldermoor"
            },
            {
              "pinId": "d10-p60",
              "contextLabel": "Register · Line 58 empty weight",
              "text": "49"
            },
            {
              "pinId": "d10-p61",
              "contextLabel": "Register · Line 58 October litres",
              "text": "137.1"
            },
            {
              "pinId": "d10-p62",
              "contextLabel": "Register · Line 58 October strength",
              "text": "42.6"
            },
            {
              "pinId": "d10-p63",
              "contextLabel": "Register · Line 58 March litres",
              "text": "136.1"
            },
            {
              "pinId": "d10-p64",
              "contextLabel": "Register · Line 58 March strength",
              "text": "36.5"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d10-p65",
              "contextLabel": "Register · Line 64 number",
              "text": "64 P"
            },
            {
              "pinId": "d10-p66",
              "contextLabel": "Register · Line 64 owner",
              "text": "Dr Ardbrackie"
            },
            {
              "pinId": "d10-p67",
              "contextLabel": "Register · Line 64 empty weight",
              "text": "63"
            },
            {
              "pinId": "d10-p68",
              "contextLabel": "Register · Line 64 October litres",
              "text": "198.7"
            },
            {
              "pinId": "d10-p69",
              "contextLabel": "Register · Line 64 October strength",
              "text": "53.3"
            },
            {
              "pinId": "d10-p70",
              "contextLabel": "Register · Line 64 March litres",
              "text": "197.1"
            },
            {
              "pinId": "d10-p71",
              "contextLabel": "Register · Line 64 March strength",
              "text": "47.7"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d10-p72",
              "contextLabel": "Register · Line 71 number",
              "text": "71"
            },
            {
              "pinId": "d10-p73",
              "contextLabel": "Register · Line 71 owner",
              "text": "S. Braidlaw"
            },
            {
              "pinId": "d10-p74",
              "contextLabel": "Register · Line 71 empty weight",
              "text": "52"
            },
            {
              "pinId": "d10-p75",
              "contextLabel": "Register · Line 71 October litres",
              "text": "163.5"
            },
            {
              "pinId": "d10-p76",
              "contextLabel": "Register · Line 71 October strength",
              "text": "57.3"
            },
            {
              "pinId": "d10-p77",
              "contextLabel": "Register · Line 71 March litres",
              "text": "161.9"
            },
            {
              "pinId": "d10-p78",
              "contextLabel": "Register · Line 71 March strength",
              "text": "57.5"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d10-p79",
              "contextLabel": "Register · Line 77 number",
              "text": "77"
            },
            {
              "pinId": "d10-p80",
              "contextLabel": "Register · Line 77 owner",
              "text": "Orrisay Ceilidh Band"
            },
            {
              "pinId": "d10-p81",
              "contextLabel": "Register · Line 77 empty weight",
              "text": "50"
            },
            {
              "pinId": "d10-p82",
              "contextLabel": "Register · Line 77 October litres",
              "text": "167.6"
            },
            {
              "pinId": "d10-p83",
              "contextLabel": "Register · Line 77 October strength",
              "text": "56.4"
            },
            {
              "pinId": "d10-p84",
              "contextLabel": "Register · Line 77 March litres",
              "text": "165.9"
            },
            {
              "pinId": "d10-p85",
              "contextLabel": "Register · Line 77 March strength",
              "text": "56.6"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d10-p86",
              "contextLabel": "Register · Line 85 number",
              "text": "85"
            },
            {
              "pinId": "d10-p87",
              "contextLabel": "Register · Line 85 owner",
              "text": "Mrs Tillycairney"
            },
            {
              "pinId": "d10-p88",
              "contextLabel": "Register · Line 85 empty weight",
              "text": "67"
            },
            {
              "pinId": "d10-p89",
              "contextLabel": "Register · Line 85 October litres",
              "text": "175.5"
            },
            {
              "pinId": "d10-p90",
              "contextLabel": "Register · Line 85 October strength",
              "text": "49.8"
            },
            {
              "pinId": "d10-p91",
              "contextLabel": "Register · Line 85 March litres",
              "text": "173.7"
            },
            {
              "pinId": "d10-p92",
              "contextLabel": "Register · Line 85 March strength",
              "text": "50.0"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d10-p93",
              "contextLabel": "Register · Line 103 number",
              "text": "103"
            },
            {
              "pinId": "d10-p94",
              "contextLabel": "Register · Line 103 owner",
              "text": "Mr B. Aldermoor"
            },
            {
              "pinId": "d10-p95",
              "contextLabel": "Register · Line 103 empty weight",
              "text": "62"
            },
            {
              "pinId": "d10-p96",
              "contextLabel": "Register · Line 103 October litres",
              "text": "213.5"
            },
            {
              "pinId": "d10-p97",
              "contextLabel": "Register · Line 103 October strength",
              "text": "55.9"
            },
            {
              "pinId": "d10-p98",
              "contextLabel": "Register · Line 103 March litres",
              "text": "211.4"
            },
            {
              "pinId": "d10-p99",
              "contextLabel": "Register · Line 103 March strength",
              "text": "56.1"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-11",
      "kind": "register",
      "code": "DIP-11",
      "title": "Bond Clerk’s Dip Sheet",
      "subtitle": "Five casks, gauged by hand",
      "categoryLabel": "GAUGING SHEET",
      "date": "12 Mar 2027",
      "author": "Wilma Auchterby",
      "headerNotePin": {
        "pinId": "d11-p01",
        "contextLabel": "Dip · Heading",
        "text": "11 and 12 March 2027. Rod for the litres. Samples warmed to 20 degrees on my radiator before I read the strength. I did the five that were standing out. Nobody asked me to."
      },
      "columns": [
        "Cask",
        "Litres by rod",
        "Strength at 20°",
        "Bung seal",
        "Seal remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d11-p02",
              "contextLabel": "Dip · Line 19/04 number",
              "text": "19/04"
            },
            {
              "pinId": "d11-p03",
              "contextLabel": "Dip · Line 19/04 litres",
              "text": "194.0"
            },
            {
              "pinId": "d11-p04",
              "contextLabel": "Dip · Line 19/04 strength",
              "text": "52.0%"
            },
            {
              "pinId": "d11-p05",
              "contextLabel": "Dip · Line 19/04 seal",
              "text": "K-4471"
            },
            {
              "pinId": "d11-p06",
              "contextLabel": "Dip · Line 19/04 remarks",
              "text": "As August"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d11-p07",
              "contextLabel": "Dip · Line 26/09 number",
              "text": "26/09"
            },
            {
              "pinId": "d11-p08",
              "contextLabel": "Dip · Line 26/09 litres",
              "text": "209.6"
            },
            {
              "pinId": "d11-p09",
              "contextLabel": "Dip · Line 26/09 strength",
              "text": "55.0%"
            },
            {
              "pinId": "d11-p10",
              "contextLabel": "Dip · Line 26/09 seal",
              "text": "K-5102"
            },
            {
              "pinId": "d11-p11",
              "contextLabel": "Dip · Line 26/09 remarks",
              "text": "Cut 16 September for the cooper, was K-4480"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d11-p12",
              "contextLabel": "Dip · Line 41/04 number",
              "text": "41/04"
            },
            {
              "pinId": "d11-p13",
              "contextLabel": "Dip · Line 41/04 litres",
              "text": "429.4"
            },
            {
              "pinId": "d11-p14",
              "contextLabel": "Dip · Line 41/04 strength",
              "text": "52.7%"
            },
            {
              "pinId": "d11-p15",
              "contextLabel": "Dip · Line 41/04 seal",
              "text": "K-4476"
            },
            {
              "pinId": "d11-p16",
              "contextLabel": "Dip · Line 41/04 remarks",
              "text": "As August"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d11-p17",
              "contextLabel": "Dip · Line 58/98 number",
              "text": "58/98"
            },
            {
              "pinId": "d11-p18",
              "contextLabel": "Dip · Line 58/98 litres",
              "text": "136.4"
            },
            {
              "pinId": "d11-p19",
              "contextLabel": "Dip · Line 58/98 strength",
              "text": "42.4%"
            },
            {
              "pinId": "d11-p20",
              "contextLabel": "Dip · Line 58/98 seal",
              "text": "K-4490"
            },
            {
              "pinId": "d11-p21",
              "contextLabel": "Dip · Line 58/98 remarks",
              "text": "As August"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d11-p22",
              "contextLabel": "Dip · Line 64/04 number",
              "text": "64/04"
            },
            {
              "pinId": "d11-p23",
              "contextLabel": "Dip · Line 64/04 litres",
              "text": "197.4"
            },
            {
              "pinId": "d11-p24",
              "contextLabel": "Dip · Line 64/04 strength",
              "text": "53.1%"
            },
            {
              "pinId": "d11-p25",
              "contextLabel": "Dip · Line 64/04 seal",
              "text": "K-4493"
            },
            {
              "pinId": "d11-p26",
              "contextLabel": "Dip · Line 64/04 remarks",
              "text": "As August"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "register",
      "code": "LEDGER-12",
      "title": "The Cask Ledger, Warehouse 2",
      "subtitle": "Private owners’ pages, copied out for the trial",
      "categoryLabel": "PAPER LEDGER",
      "date": "01 Oct 2026",
      "author": "Wilma Auchterby",
      "headerNotePin": {
        "pinId": "d12-p01",
        "contextLabel": "Ledger · Heading",
        "text": "Every private cask lying in Warehouse 2 on 1 October 2026. The figures after the stroke are the year of filling. Litres and strengths from my gauging of 24 to 28 August."
      },
      "columns": [
        "Cask",
        "Kind",
        "Empty, kg",
        "Litres",
        "Strength",
        "Owner"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d12-p02",
              "contextLabel": "Ledger · Line 8/09 number",
              "text": "8/09"
            },
            {
              "pinId": "d12-p03",
              "contextLabel": "Ledger · Line 8/09 kind",
              "text": "Barrel"
            },
            {
              "pinId": "d12-p04",
              "contextLabel": "Ledger · Line 8/09 empty weight",
              "text": "52"
            },
            {
              "pinId": "d12-p05",
              "contextLabel": "Ledger · Line 8/09 litres",
              "text": "161.0"
            },
            {
              "pinId": "d12-p06",
              "contextLabel": "Ledger · Line 8/09 strength",
              "text": "54.8%"
            },
            {
              "pinId": "d12-p07",
              "contextLabel": "Ledger · Line 8/09 owner",
              "text": "Orrisay Shinty Club"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d12-p08",
              "contextLabel": "Ledger · Line 8/11 number",
              "text": "8/11"
            },
            {
              "pinId": "d12-p09",
              "contextLabel": "Ledger · Line 8/11 kind",
              "text": "Hogshead"
            },
            {
              "pinId": "d12-p10",
              "contextLabel": "Ledger · Line 8/11 empty weight",
              "text": "63"
            },
            {
              "pinId": "d12-p11",
              "contextLabel": "Ledger · Line 8/11 litres",
              "text": "212.0"
            },
            {
              "pinId": "d12-p12",
              "contextLabel": "Ledger · Line 8/11 strength",
              "text": "56.2%"
            },
            {
              "pinId": "d12-p13",
              "contextLabel": "Ledger · Line 8/11 owner",
              "text": "Dr Ardbrackie"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d12-p14",
              "contextLabel": "Ledger · Line 12/98 number",
              "text": "12/98"
            },
            {
              "pinId": "d12-p15",
              "contextLabel": "Ledger · Line 12/98 kind",
              "text": "Hogshead"
            },
            {
              "pinId": "d12-p16",
              "contextLabel": "Ledger · Line 12/98 empty weight",
              "text": "66"
            },
            {
              "pinId": "d12-p17",
              "contextLabel": "Ledger · Line 12/98 litres",
              "text": "178.5"
            },
            {
              "pinId": "d12-p18",
              "contextLabel": "Ledger · Line 12/98 strength",
              "text": "48.9%"
            },
            {
              "pinId": "d12-p19",
              "contextLabel": "Ledger · Line 12/98 owner",
              "text": "Mrs Tillycairney"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d12-p20",
              "contextLabel": "Ledger · Line 12/09 number",
              "text": "12/09"
            },
            {
              "pinId": "d12-p21",
              "contextLabel": "Ledger · Line 12/09 kind",
              "text": "Barrel"
            },
            {
              "pinId": "d12-p22",
              "contextLabel": "Ledger · Line 12/09 empty weight",
              "text": "50"
            },
            {
              "pinId": "d12-p23",
              "contextLabel": "Ledger · Line 12/09 litres",
              "text": "158.0"
            },
            {
              "pinId": "d12-p24",
              "contextLabel": "Ledger · Line 12/09 strength",
              "text": "55.5%"
            },
            {
              "pinId": "d12-p25",
              "contextLabel": "Ledger · Line 12/09 owner",
              "text": "Kirk Roof Fund"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d12-p26",
              "contextLabel": "Ledger · Line 19/04 number",
              "text": "19/04"
            },
            {
              "pinId": "d12-p27",
              "contextLabel": "Ledger · Line 19/04 kind",
              "text": "Hogshead"
            },
            {
              "pinId": "d12-p28",
              "contextLabel": "Ledger · Line 19/04 empty weight",
              "text": "62"
            },
            {
              "pinId": "d12-p29",
              "contextLabel": "Ledger · Line 19/04 litres",
              "text": "195.4"
            },
            {
              "pinId": "d12-p30",
              "contextLabel": "Ledger · Line 19/04 strength",
              "text": "52.2%"
            },
            {
              "pinId": "d12-p31",
              "contextLabel": "Ledger · Line 19/04 owner",
              "text": "Orrisay Kirk Session"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d12-p32",
              "contextLabel": "Ledger · Line 26/09 number",
              "text": "26/09"
            },
            {
              "pinId": "d12-p33",
              "contextLabel": "Ledger · Line 26/09 kind",
              "text": "Hogshead"
            },
            {
              "pinId": "d12-p34",
              "contextLabel": "Ledger · Line 26/09 empty weight",
              "text": "64"
            },
            {
              "pinId": "d12-p35",
              "contextLabel": "Ledger · Line 26/09 litres",
              "text": "211.0"
            },
            {
              "pinId": "d12-p36",
              "contextLabel": "Ledger · Line 26/09 strength",
              "text": "55.2%"
            },
            {
              "pinId": "d12-p37",
              "contextLabel": "Ledger · Line 26/09 owner",
              "text": "The Bothy Bar"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d12-p38",
              "contextLabel": "Ledger · Line 33/98 number",
              "text": "33/98"
            },
            {
              "pinId": "d12-p39",
              "contextLabel": "Ledger · Line 33/98 kind",
              "text": "Barrel"
            },
            {
              "pinId": "d12-p40",
              "contextLabel": "Ledger · Line 33/98 empty weight",
              "text": "53"
            },
            {
              "pinId": "d12-p41",
              "contextLabel": "Ledger · Line 33/98 litres",
              "text": "141.0"
            },
            {
              "pinId": "d12-p42",
              "contextLabel": "Ledger · Line 33/98 strength",
              "text": "47.6%"
            },
            {
              "pinId": "d12-p43",
              "contextLabel": "Ledger · Line 33/98 owner",
              "text": "Miss F. Tolmarnock, Pier House"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d12-p44",
              "contextLabel": "Ledger · Line 41/98 number",
              "text": "41/98"
            },
            {
              "pinId": "d12-p45",
              "contextLabel": "Ledger · Line 41/98 kind",
              "text": "Hogshead"
            },
            {
              "pinId": "d12-p46",
              "contextLabel": "Ledger · Line 41/98 empty weight",
              "text": "61"
            },
            {
              "pinId": "d12-p47",
              "contextLabel": "Ledger · Line 41/98 litres",
              "text": "182.0"
            },
            {
              "pinId": "d12-p48",
              "contextLabel": "Ledger · Line 41/98 strength",
              "text": "49.5%"
            },
            {
              "pinId": "d12-p49",
              "contextLabel": "Ledger · Line 41/98 owner",
              "text": "Mr C. Plenderwick"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d12-p50",
              "contextLabel": "Ledger · Line 41/04 number",
              "text": "41/04"
            },
            {
              "pinId": "d12-p51",
              "contextLabel": "Ledger · Line 41/04 kind",
              "text": "Butt"
            },
            {
              "pinId": "d12-p52",
              "contextLabel": "Ledger · Line 41/04 empty weight",
              "text": "108"
            },
            {
              "pinId": "d12-p53",
              "contextLabel": "Ledger · Line 41/04 litres",
              "text": "432.0"
            },
            {
              "pinId": "d12-p54",
              "contextLabel": "Ledger · Line 41/04 strength",
              "text": "52.8%"
            },
            {
              "pinId": "d12-p55",
              "contextLabel": "Ledger · Line 41/04 owner",
              "text": "Mrs R. Dunsyre"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d12-p56",
              "contextLabel": "Ledger · Line 47/11 number",
              "text": "47/11"
            },
            {
              "pinId": "d12-p57",
              "contextLabel": "Ledger · Line 47/11 kind",
              "text": "Barrel"
            },
            {
              "pinId": "d12-p58",
              "contextLabel": "Ledger · Line 47/11 empty weight",
              "text": "51"
            },
            {
              "pinId": "d12-p59",
              "contextLabel": "Ledger · Line 47/11 litres",
              "text": "166.0"
            },
            {
              "pinId": "d12-p60",
              "contextLabel": "Ledger · Line 47/11 strength",
              "text": "56.9%"
            },
            {
              "pinId": "d12-p61",
              "contextLabel": "Ledger · Line 47/11 owner",
              "text": "Orrisay School Fund"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d12-p62",
              "contextLabel": "Ledger · Line 52/09 number",
              "text": "52/09"
            },
            {
              "pinId": "d12-p63",
              "contextLabel": "Ledger · Line 52/09 kind",
              "text": "Hogshead"
            },
            {
              "pinId": "d12-p64",
              "contextLabel": "Ledger · Line 52/09 empty weight",
              "text": "65"
            },
            {
              "pinId": "d12-p65",
              "contextLabel": "Ledger · Line 52/09 litres",
              "text": "206.0"
            },
            {
              "pinId": "d12-p66",
              "contextLabel": "Ledger · Line 52/09 strength",
              "text": "54.1%"
            },
            {
              "pinId": "d12-p67",
              "contextLabel": "Ledger · Line 52/09 owner",
              "text": "Ferry Crew Christmas Club"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d12-p68",
              "contextLabel": "Ledger · Line 58/98 number",
              "text": "58/98"
            },
            {
              "pinId": "d12-p69",
              "contextLabel": "Ledger · Line 58/98 kind",
              "text": "Barrel"
            },
            {
              "pinId": "d12-p70",
              "contextLabel": "Ledger · Line 58/98 empty weight",
              "text": "49"
            },
            {
              "pinId": "d12-p71",
              "contextLabel": "Ledger · Line 58/98 litres",
              "text": "137.6"
            },
            {
              "pinId": "d12-p72",
              "contextLabel": "Ledger · Line 58/98 strength",
              "text": "42.6%"
            },
            {
              "pinId": "d12-p73",
              "contextLabel": "Ledger · Line 58/98 owner",
              "text": "Miss E. Quillary, Post Office"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d12-p74",
              "contextLabel": "Ledger · Line 64/04 number",
              "text": "64/04"
            },
            {
              "pinId": "d12-p75",
              "contextLabel": "Ledger · Line 64/04 kind",
              "text": "Hogshead"
            },
            {
              "pinId": "d12-p76",
              "contextLabel": "Ledger · Line 64/04 empty weight",
              "text": "63"
            },
            {
              "pinId": "d12-p77",
              "contextLabel": "Ledger · Line 64/04 litres",
              "text": "199.2"
            },
            {
              "pinId": "d12-p78",
              "contextLabel": "Ledger · Line 64/04 strength",
              "text": "53.3%"
            },
            {
              "pinId": "d12-p79",
              "contextLabel": "Ledger · Line 64/04 owner",
              "text": "Mrs Tillycairney"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d12-p80",
              "contextLabel": "Ledger · Line 71/11 number",
              "text": "71/11"
            },
            {
              "pinId": "d12-p81",
              "contextLabel": "Ledger · Line 71/11 kind",
              "text": "Barrel"
            },
            {
              "pinId": "d12-p82",
              "contextLabel": "Ledger · Line 71/11 empty weight",
              "text": "52"
            },
            {
              "pinId": "d12-p83",
              "contextLabel": "Ledger · Line 71/11 litres",
              "text": "164.0"
            },
            {
              "pinId": "d12-p84",
              "contextLabel": "Ledger · Line 71/11 strength",
              "text": "57.3%"
            },
            {
              "pinId": "d12-p85",
              "contextLabel": "Ledger · Line 71/11 owner",
              "text": "S. Braidlaw"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d12-p86",
              "contextLabel": "Ledger · Line 77/04 number",
              "text": "77/04"
            },
            {
              "pinId": "d12-p87",
              "contextLabel": "Ledger · Line 77/04 kind",
              "text": "Hogshead"
            },
            {
              "pinId": "d12-p88",
              "contextLabel": "Ledger · Line 77/04 empty weight",
              "text": "64"
            },
            {
              "pinId": "d12-p89",
              "contextLabel": "Ledger · Line 77/04 litres",
              "text": "193.0"
            },
            {
              "pinId": "d12-p90",
              "contextLabel": "Ledger · Line 77/04 strength",
              "text": "51.7%"
            },
            {
              "pinId": "d12-p91",
              "contextLabel": "Ledger · Line 77/04 owner",
              "text": "Orrisay Ceilidh Band"
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d12-p92",
              "contextLabel": "Ledger · Line 77/11 number",
              "text": "77/11"
            },
            {
              "pinId": "d12-p93",
              "contextLabel": "Ledger · Line 77/11 kind",
              "text": "Barrel"
            },
            {
              "pinId": "d12-p94",
              "contextLabel": "Ledger · Line 77/11 empty weight",
              "text": "50"
            },
            {
              "pinId": "d12-p95",
              "contextLabel": "Ledger · Line 77/11 litres",
              "text": "168.0"
            },
            {
              "pinId": "d12-p96",
              "contextLabel": "Ledger · Line 77/11 strength",
              "text": "56.4%"
            },
            {
              "pinId": "d12-p97",
              "contextLabel": "Ledger · Line 77/11 owner",
              "text": "Mr B. Aldermoor"
            }
          ]
        },
        {
          "rowId": "r-17",
          "cells": [
            {
              "pinId": "d12-p98",
              "contextLabel": "Ledger · Line 85/98 number",
              "text": "85/98"
            },
            {
              "pinId": "d12-p99",
              "contextLabel": "Ledger · Line 85/98 kind",
              "text": "Hogshead"
            },
            {
              "pinId": "d12-p100",
              "contextLabel": "Ledger · Line 85/98 empty weight",
              "text": "67"
            },
            {
              "pinId": "d12-p101",
              "contextLabel": "Ledger · Line 85/98 litres",
              "text": "176.0"
            },
            {
              "pinId": "d12-p102",
              "contextLabel": "Ledger · Line 85/98 strength",
              "text": "49.8%"
            },
            {
              "pinId": "d12-p103",
              "contextLabel": "Ledger · Line 85/98 owner",
              "text": "Mrs Tillycairney"
            }
          ]
        },
        {
          "rowId": "r-18",
          "cells": [
            {
              "pinId": "d12-p104",
              "contextLabel": "Ledger · Line 103/11 number",
              "text": "103/11"
            },
            {
              "pinId": "d12-p105",
              "contextLabel": "Ledger · Line 103/11 kind",
              "text": "Hogshead"
            },
            {
              "pinId": "d12-p106",
              "contextLabel": "Ledger · Line 103/11 empty weight",
              "text": "62"
            },
            {
              "pinId": "d12-p107",
              "contextLabel": "Ledger · Line 103/11 litres",
              "text": "214.0"
            },
            {
              "pinId": "d12-p108",
              "contextLabel": "Ledger · Line 103/11 strength",
              "text": "55.9%"
            },
            {
              "pinId": "d12-p109",
              "contextLabel": "Ledger · Line 103/11 owner",
              "text": "Mr B. Aldermoor"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "register",
      "code": "COOPER-13",
      "title": "Cooperage Repair List",
      "subtitle": "Warehouse 2, 2026 to 2027",
      "categoryLabel": "REPAIR LIST",
      "date": "31 Mar 2027",
      "author": "Senga Braidlaw",
      "headerNotePin": {
        "pinId": "d13-p01",
        "contextLabel": "Repairs · Heading",
        "text": "Whisky goes into the holding vat while I work and straight back after, with Wilma watching. I weigh the cask empty when it is done and chalk the kilos on the end. S.B."
      },
      "columns": [
        "Date",
        "Cask",
        "What I did",
        "Empty after, kg"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Repairs · Feb job date",
              "text": "11 Feb 2026"
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Repairs · Feb job cask",
              "text": "52/09"
            },
            {
              "pinId": "d13-p04",
              "contextLabel": "Repairs · Feb job work",
              "text": "One hoop"
            },
            {
              "pinId": "d13-p05",
              "contextLabel": "Repairs · Feb job weight",
              "text": "65"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d13-p06",
              "contextLabel": "Repairs · May job date",
              "text": "6 May 2026"
            },
            {
              "pinId": "d13-p07",
              "contextLabel": "Repairs · May job cask",
              "text": "Company 1814"
            },
            {
              "pinId": "d13-p08",
              "contextLabel": "Repairs · May job work",
              "text": "Leak at the bung. New bung stave."
            },
            {
              "pinId": "d13-p09",
              "contextLabel": "Repairs · May job weight",
              "text": "58"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d13-p10",
              "contextLabel": "Repairs · Sept job date",
              "text": "16 Sep 2026"
            },
            {
              "pinId": "d13-p11",
              "contextLabel": "Repairs · Sept job cask",
              "text": "26/09"
            },
            {
              "pinId": "d13-p12",
              "contextLabel": "Repairs · Sept job work",
              "text": "Both ends rotten and black as cake. Two new ends, eleven new staves, light hoops for the old iron."
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Repairs · Sept job weight",
              "text": "46"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d13-p14",
              "contextLabel": "Repairs · Oct job date",
              "text": "2 Oct 2026"
            },
            {
              "pinId": "d13-p15",
              "contextLabel": "Repairs · Oct job cask",
              "text": "Company 2207"
            },
            {
              "pinId": "d13-p16",
              "contextLabel": "Repairs · Oct job work",
              "text": "One stave"
            },
            {
              "pinId": "d13-p17",
              "contextLabel": "Repairs · Oct job weight",
              "text": "61"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d13-p18",
              "contextLabel": "Repairs · Nov job date",
              "text": "17 Nov 2026"
            },
            {
              "pinId": "d13-p19",
              "contextLabel": "Repairs · Nov job cask",
              "text": "Two empties for Dod"
            },
            {
              "pinId": "d13-p20",
              "contextLabel": "Repairs · Nov job work",
              "text": "Steamed. They smell better than he does."
            },
            {
              "pinId": "d13-p21",
              "contextLabel": "Repairs · Nov job weight",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d13-p22",
              "contextLabel": "Repairs · Jan job date",
              "text": "20 Jan 2027"
            },
            {
              "pinId": "d13-p23",
              "contextLabel": "Repairs · Jan job cask",
              "text": "Bench"
            },
            {
              "pinId": "d13-p24",
              "contextLabel": "Repairs · Jan job work",
              "text": "Mended the office chair. Wilma says it still leans."
            },
            {
              "pinId": "d13-p25",
              "contextLabel": "Repairs · Jan job weight",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d13-p26",
              "contextLabel": "Repairs · Mar job date",
              "text": "4 Mar 2027"
            },
            {
              "pinId": "d13-p27",
              "contextLabel": "Repairs · Mar job cask",
              "text": "Company 1990"
            },
            {
              "pinId": "d13-p28",
              "contextLabel": "Repairs · Mar job work",
              "text": "Weeping at the end. Reeds and flour paste."
            },
            {
              "pinId": "d13-p29",
              "contextLabel": "Repairs · Mar job weight",
              "text": "63"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "notes",
      "code": "DAY-14",
      "title": "Warehouse Day Book",
      "subtitle": "Warehouse 2, October to March",
      "categoryLabel": "DAY BOOK",
      "date": "19 Mar 2027",
      "author": "Dod Gairnshaw",
      "meetingLocation": "Warehouse 2",
      "attendeesPin": {
        "pinId": "d14-p01",
        "contextLabel": "Day · Heading",
        "text": "D. Gairnshaw. Pages picked out by Wilma, who says that I must not write about the weather. It was wet."
      },
      "agendaItems": [
        {
          "heading": "October",
          "entries": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Day · 5 Oct",
              "text": "Mon 5 Oct. The lassie from Stavebank and 212 tags. Every cask out, on to the scale, tag on, back in."
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Day · 23 Oct",
              "text": "Fri 23 Oct. Last one up. Three weeks. My back has handed in its notice."
            }
          ]
        },
        {
          "heading": "November",
          "entries": [
            {
              "pinId": "d14-p04",
              "contextLabel": "Day · 13 Nov",
              "text": "Fri 13 Nov. M-0409. 19/04 to the front of Bay A."
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "Day · 16 Nov",
              "text": "Mon 16 Nov. M-0410. 64/04 to the front, beside it."
            },
            {
              "pinId": "d14-p06",
              "contextLabel": "Day · 17 Nov",
              "text": "Tue 17 Nov. M-0411. Two empties over to Senga."
            },
            {
              "pinId": "d14-p07",
              "contextLabel": "Day · 18 Nov",
              "text": "Wed 18 Nov. M-0412. 103/11 down to the pier for the morning boat. Owner wants it bottled. Wilma has the papers."
            },
            {
              "pinId": "d14-p08",
              "contextLabel": "Day · 20 Nov",
              "text": "Fri 20 Nov. M-0413. Two empties back from Senga."
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "Day · 24 Nov",
              "text": "Tue 24 Nov. Screen black from nine. The lassie on the telephone all day. Going again by four."
            },
            {
              "pinId": "d14-p10",
              "contextLabel": "Day · 25 Nov",
              "text": "Wed 25 Nov. 41/04 to the front of Bay A. Did not care for the number that came up, so I have left it out until I can ask Mr Fingal."
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "Day · 27 Nov",
              "text": "Fri 27 Nov. Shut. Everybody at the hall."
            },
            {
              "pinId": "d14-p12",
              "contextLabel": "Day · 30 Nov",
              "text": "Mon 30 Nov. 58/98 and 26/09 to the front. Number left out again."
            }
          ]
        },
        {
          "heading": "December and January",
          "entries": [
            {
              "pinId": "d14-p13",
              "contextLabel": "Day · 9 Dec",
              "text": "Wed 9 Dec. Burn over the step at two in the morning. Fourteen sandbags."
            },
            {
              "pinId": "d14-p14",
              "contextLabel": "Day · 21 Dec",
              "text": "Mon 21 Dec. Same again, ten to two. Took the big torch."
            },
            {
              "pinId": "d14-p15",
              "contextLabel": "Day · 12 Jan",
              "text": "Tue 12 Jan. Five past three. Water to the first hoop in Bay C and no further."
            }
          ]
        },
        {
          "heading": "March",
          "entries": [
            {
              "pinId": "d14-p16",
              "contextLabel": "Day · 10 March",
              "text": "Wed 10 Mar. She wants them all on the scale again. She has the one day and I have the one back. She ran for the four o’clock boat with her coat on inside out."
            },
            {
              "pinId": "d14-p17",
              "contextLabel": "Day · 11 March",
              "text": "Thu 11 Mar. Wilma in with her rod. Lent her my stool. She said good morning, which some have stopped doing."
            },
            {
              "pinId": "d14-p18",
              "contextLabel": "Day · 19 March",
              "text": "Fri 19 Mar. Trial finished. Rhubarb jam for the lassie. It was not her idea, what they are saying."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d14-p19",
          "contextLabel": "Day · Reminder",
          "text": "Ask Mr Fingal if I should hand in my key. He would only have to say."
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "log",
      "code": "PROBE-15",
      "title": "Probe Log: Cask 58",
      "subtitle": "Strength and temperature, October to March",
      "categoryLabel": "SENSOR LOG",
      "date": "19 Mar 2027",
      "author": "Stavebank Gauger",
      "systemName": "Gauger strength probe PR-1/04",
      "queryWindowPin": {
        "pinId": "d15-p01",
        "contextLabel": "Probe · Heading",
        "text": "Cask 58, Warehouse 2. One reading in each fortnight or so, taken at 08:00. The temperature is that of the whisky."
      },
      "entries": [
        {
          "pinId": "d15-p02",
          "contextLabel": "Probe · Reading 12 Oct",
          "timestamp": "12 Oct 08:00",
          "actor": "Probe PR-1/04",
          "sourceIp": "10.61.4.41",
          "action": "Reading",
          "target": "Cask 58",
          "outcome": "40.1%",
          "detail": "14.0 degrees"
        },
        {
          "pinId": "d15-p03",
          "contextLabel": "Probe · Reading 26 Oct",
          "timestamp": "26 Oct 08:00",
          "actor": "Probe PR-1/04",
          "sourceIp": "10.61.4.41",
          "action": "Reading",
          "target": "Cask 58",
          "outcome": "39.6%",
          "detail": "13.0 degrees"
        },
        {
          "pinId": "d15-p04",
          "contextLabel": "Probe · Reading 9 Nov",
          "timestamp": "9 Nov 08:00",
          "actor": "Probe PR-1/04",
          "sourceIp": "10.61.4.41",
          "action": "Reading",
          "target": "Cask 58",
          "outcome": "38.8%",
          "detail": "11.0 degrees"
        },
        {
          "pinId": "d15-p05",
          "contextLabel": "Probe · Reading 23 Nov",
          "timestamp": "23 Nov 08:00",
          "actor": "Probe PR-1/04",
          "sourceIp": "10.61.4.41",
          "action": "Reading",
          "target": "Cask 58",
          "outcome": "38.3%",
          "detail": "10.0 degrees"
        },
        {
          "pinId": "d15-p06",
          "contextLabel": "Probe · Reading 7 Dec",
          "timestamp": "7 Dec 08:00",
          "actor": "Probe PR-1/04",
          "sourceIp": "10.61.4.41",
          "action": "Reading",
          "target": "Cask 58",
          "outcome": "37.9%",
          "detail": "9.0 degrees"
        },
        {
          "pinId": "d15-p07",
          "contextLabel": "Probe · Reading 21 Dec",
          "timestamp": "21 Dec 08:00",
          "actor": "Probe PR-1/04",
          "sourceIp": "10.61.4.41",
          "action": "Reading",
          "target": "Cask 58",
          "outcome": "37.4%",
          "detail": "8.0 degrees"
        },
        {
          "pinId": "d15-p08",
          "contextLabel": "Probe · Reading 4 Jan",
          "timestamp": "4 Jan 08:00",
          "actor": "Probe PR-1/04",
          "sourceIp": "10.61.4.41",
          "action": "Reading",
          "target": "Cask 58",
          "outcome": "36.1%",
          "detail": "5.0 degrees. Low-strength notice sent to owner."
        },
        {
          "pinId": "d15-p09",
          "contextLabel": "Probe · Reading 11 Jan",
          "timestamp": "11 Jan 08:00",
          "actor": "Probe PR-1/04",
          "sourceIp": "10.61.4.41",
          "action": "Reading",
          "target": "Cask 58",
          "outcome": "35.7%",
          "detail": "4.0 degrees"
        },
        {
          "pinId": "d15-p10",
          "contextLabel": "Probe · Reading 18 Jan",
          "timestamp": "18 Jan 08:00",
          "actor": "Probe PR-1/04",
          "sourceIp": "10.61.4.41",
          "action": "Reading",
          "target": "Cask 58",
          "outcome": "36.3%",
          "detail": "5.5 degrees"
        },
        {
          "pinId": "d15-p11",
          "contextLabel": "Probe · Reading 1 Feb",
          "timestamp": "1 Feb 08:00",
          "actor": "Probe PR-1/04",
          "sourceIp": "10.61.4.41",
          "action": "Reading",
          "target": "Cask 58",
          "outcome": "37.0%",
          "detail": "7.0 degrees"
        },
        {
          "pinId": "d15-p12",
          "contextLabel": "Probe · Reading 15 Feb",
          "timestamp": "15 Feb 08:00",
          "actor": "Probe PR-1/04",
          "sourceIp": "10.61.4.41",
          "action": "Reading",
          "target": "Cask 58",
          "outcome": "37.8%",
          "detail": "9.0 degrees"
        },
        {
          "pinId": "d15-p13",
          "contextLabel": "Probe · Reading 1 Mar",
          "timestamp": "1 Mar 08:00",
          "actor": "Probe PR-1/04",
          "sourceIp": "10.61.4.41",
          "action": "Reading",
          "target": "Cask 58",
          "outcome": "37.1%",
          "detail": "7.5 degrees"
        },
        {
          "pinId": "d15-p14",
          "contextLabel": "Probe · Reading 10 Mar",
          "timestamp": "10 Mar 08:00",
          "actor": "Probe PR-1/04",
          "sourceIp": "10.61.4.41",
          "action": "Reading",
          "target": "Cask 58",
          "outcome": "36.5%",
          "detail": "6.0 degrees"
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "log",
      "code": "EVENT-16",
      "title": "Gauger Event Log",
      "subtitle": "Selected events, November to March",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 Mar 2027",
      "author": "Stavebank Gauger",
      "systemName": "Gauger register, portal and doors",
      "queryWindowPin": {
        "pinId": "d16-p01",
        "contextLabel": "Event · Heading",
        "text": "13 November 2026 to 10 March 2027. Moves, doors, sales and service. A move is numbered when it is saved."
      },
      "entries": [
        {
          "pinId": "d16-p02",
          "contextLabel": "Event · Move 13 Nov",
          "timestamp": "13 Nov 10:22",
          "actor": "D. Gairnshaw",
          "sourceIp": "10.61.4.12",
          "action": "Move M-0409",
          "target": "Cask 19",
          "outcome": "Saved",
          "detail": "To Bay A front"
        },
        {
          "pinId": "d16-p03",
          "contextLabel": "Event · Copy 14 Nov",
          "timestamp": "14 Nov 23:00",
          "actor": "System",
          "sourceIp": "10.61.4.10",
          "action": "Weekly copy",
          "target": "Whole register",
          "outcome": "Finished",
          "detail": "Copy no. 6"
        },
        {
          "pinId": "d16-p04",
          "contextLabel": "Event · Service 24 Nov",
          "timestamp": "24 Nov 15:41",
          "actor": "W. Auchterby",
          "sourceIp": "10.61.4.30",
          "action": "Service",
          "target": "Whole register",
          "outcome": "Running",
          "detail": "Started from copy no. 6"
        },
        {
          "pinId": "d16-p05",
          "contextLabel": "Event · Move 25 Nov",
          "timestamp": "25 Nov 09:35",
          "actor": "D. Gairnshaw",
          "sourceIp": "10.61.4.12",
          "action": "Move M-0410",
          "target": "Cask 41",
          "outcome": "Saved",
          "detail": "To Bay A front"
        },
        {
          "pinId": "d16-p06",
          "contextLabel": "Event · Copy 28 Nov",
          "timestamp": "28 Nov 23:00",
          "actor": "System",
          "sourceIp": "10.61.4.10",
          "action": "Weekly copy",
          "target": "Whole register",
          "outcome": "Finished",
          "detail": "Copy no. 7"
        },
        {
          "pinId": "d16-p07",
          "contextLabel": "Event · Move 30 Nov",
          "timestamp": "30 Nov 11:04",
          "actor": "D. Gairnshaw",
          "sourceIp": "10.61.4.12",
          "action": "Move M-0411",
          "target": "Casks 58, 26",
          "outcome": "Saved",
          "detail": "To Bay A front"
        },
        {
          "pinId": "d16-p08",
          "contextLabel": "Event · Door 9 Dec",
          "timestamp": "09 Dec 02:06",
          "actor": "Key 4, D. Gairnshaw",
          "sourceIp": "10.61.4.51",
          "action": "Door",
          "target": "Warehouse 2",
          "outcome": "Opened",
          "detail": "Closed 03:31"
        },
        {
          "pinId": "d16-p09",
          "contextLabel": "Event · Sale 9 Dec",
          "timestamp": "09 Dec 16:20",
          "actor": "Mrs Tillycairney",
          "sourceIp": "192.0.2.140",
          "action": "Accept sale",
          "target": "Cask 64",
          "outcome": "Accepted",
          "detail": "Buyer Dr Ardbrackie"
        },
        {
          "pinId": "d16-p10",
          "contextLabel": "Event · Check 9 Dec",
          "timestamp": "09 Dec 16:20",
          "actor": "Trothline",
          "sourceIp": "198.51.100.40",
          "action": "Identity",
          "target": "Cask 64, seller",
          "outcome": "Pass",
          "detail": "Mailbox answered. 3 seconds."
        },
        {
          "pinId": "d16-p11",
          "contextLabel": "Event · Door 21 Dec",
          "timestamp": "21 Dec 01:52",
          "actor": "Key 4, D. Gairnshaw",
          "sourceIp": "10.61.4.51",
          "action": "Door",
          "target": "Warehouse 2",
          "outcome": "Opened",
          "detail": "Closed 02:40"
        },
        {
          "pinId": "d16-p12",
          "contextLabel": "Event · Notice 4 Jan",
          "timestamp": "04 Jan 08:01",
          "actor": "System",
          "sourceIp": "10.61.4.10",
          "action": "Notice",
          "target": "Cask 58",
          "outcome": "Sent",
          "detail": "To post.office@orrisay.example"
        },
        {
          "pinId": "d16-p13",
          "contextLabel": "Event · Door 12 Jan",
          "timestamp": "12 Jan 03:05",
          "actor": "Key 4, D. Gairnshaw",
          "sourceIp": "10.61.4.51",
          "action": "Door",
          "target": "Warehouse 2",
          "outcome": "Opened",
          "detail": "Closed 04:18"
        },
        {
          "pinId": "d16-p14",
          "contextLabel": "Event · Sign-in 13 Jan",
          "timestamp": "13 Jan 18:41",
          "actor": "E. Quillary",
          "sourceIp": "192.0.2.77",
          "action": "Sign in",
          "target": "Owner’s account",
          "outcome": "Accepted",
          "detail": "Password, then code. Tablet."
        },
        {
          "pinId": "d16-p15",
          "contextLabel": "Event · Offer 13 Jan",
          "timestamp": "13 Jan 18:47",
          "actor": "E. Quillary",
          "sourceIp": "192.0.2.77",
          "action": "Offer for sale",
          "target": "Cask 58",
          "outcome": "Listed",
          "detail": "£900. “Quick sale please.”"
        },
        {
          "pinId": "d16-p16",
          "contextLabel": "Event · Buy 14 Jan",
          "timestamp": "14 Jan 10:02",
          "actor": "Mr B. Aldermoor",
          "sourceIp": "203.0.113.90",
          "action": "Offer to buy",
          "target": "Cask 58",
          "outcome": "Waiting for seller",
          "detail": "£900"
        },
        {
          "pinId": "d16-p17",
          "contextLabel": "Event · Sale 15 Jan",
          "timestamp": "15 Jan 21:40",
          "actor": "E. Quillary",
          "sourceIp": "192.0.2.77",
          "action": "Accept sale",
          "target": "Cask 58",
          "outcome": "Accepted",
          "detail": "Buyer Mr B. Aldermoor"
        },
        {
          "pinId": "d16-p18",
          "contextLabel": "Event · Check 15 Jan",
          "timestamp": "15 Jan 21:40",
          "actor": "Trothline",
          "sourceIp": "198.51.100.40",
          "action": "Identity",
          "target": "Cask 58, seller",
          "outcome": "Pass",
          "detail": "Mailbox answered. 3 seconds."
        },
        {
          "pinId": "d16-p19",
          "contextLabel": "Event · Export 3 Feb",
          "timestamp": "03 Feb 11:15",
          "actor": "W. Auchterby",
          "sourceIp": "10.61.4.30",
          "action": "Export",
          "target": "Whole register",
          "outcome": "Saved",
          "detail": "208 lines, spreadsheet"
        },
        {
          "pinId": "d16-p20",
          "contextLabel": "Event · Sale 22 Feb",
          "timestamp": "22 Feb 12:08",
          "actor": "Orrisay Kirk Session",
          "sourceIp": "192.0.2.151",
          "action": "Accept sale",
          "target": "Cask 19",
          "outcome": "Accepted",
          "detail": "Buyer Revd Monzievaird"
        },
        {
          "pinId": "d16-p21",
          "contextLabel": "Event · Check 22 Feb",
          "timestamp": "22 Feb 12:08",
          "actor": "Trothline",
          "sourceIp": "198.51.100.40",
          "action": "Identity",
          "target": "Cask 19, seller",
          "outcome": "Pass",
          "detail": "Mailbox answered. 2 seconds."
        },
        {
          "pinId": "d16-p22",
          "contextLabel": "Event · Entry 10 Mar",
          "timestamp": "10 Mar 15:31",
          "actor": "T. Ollerby",
          "sourceIp": "10.61.4.20",
          "action": "March figures",
          "target": "208 casks",
          "outcome": "Saved",
          "detail": "All lines filled"
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "register",
      "code": "KIT-17",
      "title": "Trial Equipment List",
      "subtitle": "What came over on the boat, and where it stays",
      "categoryLabel": "EQUIPMENT LIST",
      "date": "05 Oct 2026",
      "author": "Tamsin Ollerby",
      "headerNotePin": {
        "pinId": "d17-p01",
        "contextLabel": "Kit · Heading",
        "text": "Checked off on the pier in the rain. T.O."
      },
      "columns": [
        "Item",
        "How many",
        "Stays in",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Kit · Tags item",
              "text": "Cask tag T4"
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Kit · Tags count",
              "text": "220"
            },
            {
              "pinId": "d17-p04",
              "contextLabel": "Kit · Tags place",
              "text": "On the casks"
            },
            {
              "pinId": "d17-p05",
              "contextLabel": "Kit · Tags remarks",
              "text": "8 left over on 23 October, sent home"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d17-p06",
              "contextLabel": "Kit · Probes item",
              "text": "Strength probe PR-1"
            },
            {
              "pinId": "d17-p07",
              "contextLabel": "Kit · Probes count",
              "text": "6"
            },
            {
              "pinId": "d17-p08",
              "contextLabel": "Kit · Probes place",
              "text": "Five in private casks, one in a company cask"
            },
            {
              "pinId": "d17-p09",
              "contextLabel": "Kit · Probes remarks",
              "text": "Through the bung. Battery lasts five years."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d17-p10",
              "contextLabel": "Kit · Bogie item",
              "text": "Scale bogie SB-2"
            },
            {
              "pinId": "d17-p11",
              "contextLabel": "Kit · Bogie count",
              "text": "1"
            },
            {
              "pinId": "d17-p12",
              "contextLabel": "Kit · Bogie place",
              "text": "Warehouse 2"
            },
            {
              "pinId": "d17-p13",
              "contextLabel": "Kit · Bogie remarks",
              "text": "1.05 m wide, 310 kg. Too heavy to lift. Battery is built in and lasts a day."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d17-p14",
              "contextLabel": "Kit · Dock item",
              "text": "Charging dock DK-2"
            },
            {
              "pinId": "d17-p15",
              "contextLabel": "Kit · Dock count",
              "text": "1"
            },
            {
              "pinId": "d17-p16",
              "contextLabel": "Kit · Dock place",
              "text": "Wherever the bogie charges"
            },
            {
              "pinId": "d17-p17",
              "contextLabel": "Kit · Dock remarks",
              "text": "As wide as the bogie. 230 volts, 2 m lead. Maker’s label: for ordinary dry rooms."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d17-p18",
              "contextLabel": "Kit · Gun item",
              "text": "Tagging gun TG-1"
            },
            {
              "pinId": "d17-p19",
              "contextLabel": "Kit · Gun count",
              "text": "1"
            },
            {
              "pinId": "d17-p20",
              "contextLabel": "Kit · Gun place",
              "text": "Went home on 23 October"
            },
            {
              "pinId": "d17-p21",
              "contextLabel": "Kit · Gun remarks",
              "text": "Beeps"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d17-p22",
              "contextLabel": "Kit · Weight item",
              "text": "Test weight, 100 kg"
            },
            {
              "pinId": "d17-p23",
              "contextLabel": "Kit · Weight count",
              "text": "1"
            },
            {
              "pinId": "d17-p24",
              "contextLabel": "Kit · Weight place",
              "text": "Warehouse 2"
            },
            {
              "pinId": "d17-p25",
              "contextLabel": "Kit · Weight remarks",
              "text": "Dod calls it Fingal."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d17-p26",
              "contextLabel": "Kit · Base item",
              "text": "Base station"
            },
            {
              "pinId": "d17-p27",
              "contextLabel": "Kit · Base count",
              "text": "1"
            },
            {
              "pinId": "d17-p28",
              "contextLabel": "Kit · Base place",
              "text": "Bond office"
            },
            {
              "pinId": "d17-p29",
              "contextLabel": "Kit · Base remarks",
              "text": "On the shelf above the kettle. Moved to the far wall on 25 November."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d17-p30",
              "contextLabel": "Kit · Door item",
              "text": "Door sensor DS-1"
            },
            {
              "pinId": "d17-p31",
              "contextLabel": "Kit · Door count",
              "text": "1"
            },
            {
              "pinId": "d17-p32",
              "contextLabel": "Kit · Door place",
              "text": "Warehouse 2, big door"
            },
            {
              "pinId": "d17-p33",
              "contextLabel": "Kit · Door remarks",
              "text": "Knows six keys"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d17-p34",
              "contextLabel": "Kit · Screen item",
              "text": "Warehouse screen"
            },
            {
              "pinId": "d17-p35",
              "contextLabel": "Kit · Screen count",
              "text": "1"
            },
            {
              "pinId": "d17-p36",
              "contextLabel": "Kit · Screen place",
              "text": "Bond office window"
            },
            {
              "pinId": "d17-p37",
              "contextLabel": "Kit · Screen remarks",
              "text": "Faces the yard. Keys on the outside sill, under a lid. Dod types in gloves."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "notes",
      "code": "FIELD-18",
      "title": "Field Engineer’s Trial Diary",
      "subtitle": "Pages from October to March",
      "categoryLabel": "WORK DIARY",
      "date": "19 Mar 2027",
      "author": "Tamsin Ollerby",
      "meetingLocation": "Orrisay and Carlisle",
      "attendeesPin": {
        "pinId": "d18-p01",
        "contextLabel": "Diary · Heading",
        "text": "T. Ollerby. For Giles, who asked for “colour”."
      },
      "agendaItems": [
        {
          "heading": "Autumn",
          "entries": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Diary · 6 Oct",
              "text": "Tue 6 Oct. Scale spot on: 100.0 with the test weight. It has been spot on every morning since. I am proud of that scale."
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Diary · 14 Oct",
              "text": "Wed 14 Oct. The tagging gun kept beeping and asking me things today. Pressed yes. My hands were blue."
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Diary · 24 Nov",
              "text": "Tue 24 Nov. Base station dead, kettle steam in the works. I was in Carlisle with a cold. Talked Wilma through starting it again from a copy. I wanted to ring Dod as well. Giles said to tell people it was back and leave it there."
            }
          ]
        },
        {
          "heading": "Winter",
          "entries": [
            {
              "pinId": "d18-p05",
              "contextLabel": "Diary · 19 Jan",
              "text": "Tue 19 Jan. Flora has started leaving a hot-water bottle in the back bedroom. I may never go home."
            },
            {
              "pinId": "d18-p06",
              "contextLabel": "Diary · 8 Feb",
              "text": "Mon 8 Feb. Marsali showed me the stills. She asked if her brother was eating. An hour later he asked me if she was sleeping. They live two hundred metres apart."
            }
          ]
        },
        {
          "heading": "Spring",
          "entries": [
            {
              "pinId": "d18-p07",
              "contextLabel": "Diary · 9 Mar",
              "text": "Tue 9 Mar. Giles wants a full set of March figures for the report. Told him the job took three weeks last time. He said to use the tools I had been given."
            },
            {
              "pinId": "d18-p08",
              "contextLabel": "Diary · 10 Mar",
              "text": "Wed 10 Mar. Boat at four. Two hundred and three to go at lunchtime."
            },
            {
              "pinId": "d18-p09",
              "contextLabel": "Diary · 19 Mar",
              "text": "Fri 19 Mar. Dod gave me a jar of rhubarb jam and would not look at me. I have read what Giles put about cask 26. I did not write that."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d18-p10",
          "contextLabel": "Diary · To do",
          "text": "Ask Senga what happens to a cask when she has it."
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "email",
      "code": "MAIL-19",
      "title": "Emails from the Bond Office",
      "subtitle": "November and December 2026",
      "categoryLabel": "EMAILS",
      "date": "09 Dec 2026",
      "author": "Wilma Auchterby",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Fingal Tolmarnock",
          "to": "Giles Wetherfold",
          "sentAt": "24 Nov 2026 16:20",
          "subject": "Screen",
          "headerPin": {
            "pinId": "d19-p01",
            "contextLabel": "Mail · Fingal heading",
            "text": "Kilnavrach to Carlisle"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Mail · Fingal paragraph A",
              "text": "Dod says that the screen is on again. Is everything still there? Marsali is asking, in the sense that she has put a note on my windscreen."
            }
          ],
          "signature": "Fingal"
        },
        {
          "messageId": "m-02",
          "from": "Giles Wetherfold",
          "to": "Fingal Tolmarnock",
          "sentAt": "24 Nov 2026 16:34",
          "subject": "Re: Screen",
          "headerPin": {
            "pinId": "d19-p03",
            "contextLabel": "Mail · Giles heading",
            "text": "Carlisle to Kilnavrach"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p04",
              "contextLabel": "Mail · Giles paragraph A",
              "text": "All back and running. Tamsin used the copy from the Saturday, so you are in good shape."
            },
            {
              "pinId": "d19-p05",
              "contextLabel": "Mail · Giles paragraph B",
              "text": "I would not trouble anybody with the details."
            }
          ],
          "signature": "Giles"
        },
        {
          "messageId": "m-03",
          "from": "Wilma Auchterby",
          "to": "Tamsin Ollerby",
          "sentAt": "2 Dec 2026 09:05",
          "subject": "A question",
          "headerPin": {
            "pinId": "d19-p06",
            "contextLabel": "Mail · Wilma heading",
            "text": "Bond office to Stavebank"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p07",
              "contextLabel": "Mail · Wilma paragraph A",
              "text": "Mr Wetherfold says that you used the copy from the Saturday. Which Saturday? I only ask because I was here late on the 21st and that box was making a noise like a gull."
            }
          ],
          "signature": "W. Auchterby"
        },
        {
          "messageId": "m-04",
          "from": "Tamsin Ollerby",
          "to": "Wilma Auchterby",
          "sentAt": "2 Dec 2026 09:41",
          "subject": "Re: A question",
          "headerPin": {
            "pinId": "d19-p08",
            "contextLabel": "Mail · Tamsin heading",
            "text": "Stavebank to the bond office"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p09",
              "contextLabel": "Mail · Tamsin paragraph A",
              "text": "I read you the buttons from my bed, and I did not look at the date. I will. Is anything missing? Giles thinks that nobody would have been moving casks in that weather."
            }
          ],
          "signature": "Tamsin"
        },
        {
          "messageId": "m-05",
          "from": "Wilma Auchterby",
          "to": "Pier shop",
          "sentAt": "9 Dec 2026 10:00",
          "subject": "Tea",
          "headerPin": {
            "pinId": "d19-p10",
            "contextLabel": "Mail · Orders heading",
            "text": "Bond office to the shop"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p11",
              "contextLabel": "Mail · Orders paragraph A",
              "text": "Two boxes, please, and the ginger biscuits that Dod thinks I do not know about."
            }
          ],
          "signature": "W.A."
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "register",
      "code": "FERRY-20",
      "title": "Ferry Dockets",
      "subtitle": "MV Lady Orrisay, week of 16 November 2026",
      "categoryLabel": "FREIGHT DOCKETS",
      "date": "20 Nov 2026",
      "author": "Orrisay Pier Office",
      "headerNotePin": {
        "pinId": "d20-p01",
        "contextLabel": "Ferry · Heading",
        "text": "Goods outward only. Times are for this week. They change with the tide and the skipper."
      },
      "columns": [
        "Sailing",
        "Goods",
        "From",
        "To",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d20-p02",
              "contextLabel": "Ferry · Docket 1 sailing",
              "text": "Tue 17 Nov, 06:40"
            },
            {
              "pinId": "d20-p03",
              "contextLabel": "Ferry · Docket 1 goods",
              "text": "Eleven sheep"
            },
            {
              "pinId": "d20-p04",
              "contextLabel": "Ferry · Docket 1 sender",
              "text": "Quarry Farm"
            },
            {
              "pinId": "d20-p05",
              "contextLabel": "Ferry · Docket 1 receiver",
              "text": "Mart"
            },
            {
              "pinId": "d20-p06",
              "contextLabel": "Ferry · Docket 1 remarks",
              "text": "Counted on, counted off"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d20-p07",
              "contextLabel": "Ferry · Docket 2 sailing",
              "text": "Tue 17 Nov, 06:40"
            },
            {
              "pinId": "d20-p08",
              "contextLabel": "Ferry · Docket 2 goods",
              "text": "Mail, one sack"
            },
            {
              "pinId": "d20-p09",
              "contextLabel": "Ferry · Docket 2 sender",
              "text": "Post Office"
            },
            {
              "pinId": "d20-p10",
              "contextLabel": "Ferry · Docket 2 receiver",
              "text": "Mainland"
            },
            {
              "pinId": "d20-p11",
              "contextLabel": "Ferry · Docket 2 remarks",
              "text": "Sorted by the ferry crew this week"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d20-p12",
              "contextLabel": "Ferry · Docket 3 sailing",
              "text": "Thu 19 Nov, 06:40"
            },
            {
              "pinId": "d20-p13",
              "contextLabel": "Ferry · Docket 3 goods",
              "text": "One hogshead, 103/11, sealed"
            },
            {
              "pinId": "d20-p14",
              "contextLabel": "Ferry · Docket 3 sender",
              "text": "Kilnavrach bond"
            },
            {
              "pinId": "d20-p15",
              "contextLabel": "Ferry · Docket 3 receiver",
              "text": "Lenzieburn Bottlers, Paisley"
            },
            {
              "pinId": "d20-p16",
              "contextLabel": "Ferry · Docket 3 remarks",
              "text": "Duty not paid, travelling under bond. Clerk’s papers seen. Screen no. M-0412."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d20-p17",
              "contextLabel": "Ferry · Docket 4 sailing",
              "text": "Thu 19 Nov, 06:40"
            },
            {
              "pinId": "d20-p18",
              "contextLabel": "Ferry · Docket 4 goods",
              "text": "Harmonium"
            },
            {
              "pinId": "d20-p19",
              "contextLabel": "Ferry · Docket 4 sender",
              "text": "The Kirk"
            },
            {
              "pinId": "d20-p20",
              "contextLabel": "Ferry · Docket 4 receiver",
              "text": "Repairer, Greenock"
            },
            {
              "pinId": "d20-p21",
              "contextLabel": "Ferry · Docket 4 remarks",
              "text": "Two men and a trolley"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d20-p22",
              "contextLabel": "Ferry · Docket 5 sailing",
              "text": "Fri 20 Nov, 17:55"
            },
            {
              "pinId": "d20-p23",
              "contextLabel": "Ferry · Docket 5 goods",
              "text": "Laundry"
            },
            {
              "pinId": "d20-p24",
              "contextLabel": "Ferry · Docket 5 sender",
              "text": "Hotel"
            },
            {
              "pinId": "d20-p25",
              "contextLabel": "Ferry · Docket 5 receiver",
              "text": "Mainland"
            },
            {
              "pinId": "d20-p26",
              "contextLabel": "Ferry · Docket 5 remarks",
              "text": "Six bags"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "notes",
      "code": "NEWS-21",
      "title": "The Orrisay Slipway",
      "subtitle": "Island newsletter, December 2026",
      "categoryLabel": "NEWSLETTER",
      "date": "04 Dec 2026",
      "author": "Flora Tolmarnock",
      "meetingLocation": "Pier House, Orrisay",
      "attendeesPin": {
        "pinId": "d21-p01",
        "contextLabel": "News · Heading",
        "text": "Edited at Pier House by Flora Tolmarnock, who also does the photocopying. 40p, or an egg."
      },
      "agendaItems": [
        {
          "heading": "The month",
          "entries": [
            {
              "pinId": "d21-p02",
              "contextLabel": "News · Hall",
              "text": "The hall was full on Friday 27 November for Elspeth. She sold stamps to four generations and read all our postcards. The urn gave out twice. She would have had something to say."
            },
            {
              "pinId": "d21-p03",
              "contextLabel": "News · Burn",
              "text": "The burn has been over the road twice this autumn. Thank you to those who turn out with sandbags at hours when the rest of us turn over."
            },
            {
              "pinId": "d21-p04",
              "contextLabel": "News · Shinty",
              "text": "Orrisay 1, the Mainland 9. Fingal Tolmarnock scored. His sister was seen to clap, and has denied it."
            }
          ]
        },
        {
          "heading": "Small notices",
          "entries": [
            {
              "pinId": "d21-p05",
              "contextLabel": "News · Lodger",
              "text": "My back bedroom is taken until 19 March by the young woman with the whisky computers. £100 a week, held for her when she is away. Her firm pays on time, which is more than I can say for some birdwatchers."
            },
            {
              "pinId": "d21-p06",
              "contextLabel": "News · Tablet",
              "text": "Struan Quillary has gone home to Glasgow with his aunt’s crosswords and her tablet, and thanks everybody for the sandwiches."
            },
            {
              "pinId": "d21-p07",
              "contextLabel": "News · Harmonium",
              "text": "The harmonium is in Greenock until Easter."
            },
            {
              "pinId": "d21-p08",
              "contextLabel": "News · Kittens",
              "text": "Two, grey, from the distillery cat. Apply to Dod."
            }
          ]
        },
        {
          "heading": "From the distillery",
          "entries": [
            {
              "pinId": "d21-p09",
              "contextLabel": "News · Marsali writes",
              "text": "Open day on the 12th. Come and turn the barley. Soup at noon."
            },
            {
              "pinId": "d21-p10",
              "contextLabel": "News · Fingal writes",
              "text": "Open day on the 12th, at the visitor centre. Soup at noon. Neither of them had told the other."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d21-p11",
          "contextLabel": "News · Deadline",
          "text": "January items by the 20th, in ink."
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "register",
      "code": "RETURN-22",
      "title": "Warehouse 2 Stock Return",
      "subtitle": "1 October 2026 to 31 March 2027",
      "categoryLabel": "STOCK RETURN",
      "date": "06 Apr 2027",
      "author": "Wilma Auchterby",
      "headerNotePin": {
        "pinId": "d22-p01",
        "contextLabel": "Return · Heading",
        "text": "Prepared from the paper ledger. I have not used the new register for this and I have told Fingal so."
      },
      "columns": [
        "Line",
        "Casks",
        "Litres of pure alcohol",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d22-p02",
              "contextLabel": "Return · Opening line",
              "text": "In bond, 1 October 2026"
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "Return · Opening casks",
              "text": "212"
            },
            {
              "pinId": "d22-p04",
              "contextLabel": "Return · Opening alcohol",
              "text": "23,940"
            },
            {
              "pinId": "d22-p05",
              "contextLabel": "Return · Opening remarks",
              "text": "Counted before the trial began"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d22-p06",
              "contextLabel": "Return · Received line",
              "text": "Received"
            },
            {
              "pinId": "d22-p07",
              "contextLabel": "Return · Received casks",
              "text": "0"
            },
            {
              "pinId": "d22-p08",
              "contextLabel": "Return · Received alcohol",
              "text": "0"
            },
            {
              "pinId": "d22-p09",
              "contextLabel": "Return · Received remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d22-p10",
              "contextLabel": "Return · Sent line",
              "text": "Sent out under bond"
            },
            {
              "pinId": "d22-p11",
              "contextLabel": "Return · Sent casks",
              "text": "1"
            },
            {
              "pinId": "d22-p12",
              "contextLabel": "Return · Sent alcohol",
              "text": "119"
            },
            {
              "pinId": "d22-p13",
              "contextLabel": "Return · Sent remarks",
              "text": "19 November, to a bottler. Papers complete."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d22-p14",
              "contextLabel": "Return · Losses line",
              "text": "Natural loss"
            },
            {
              "pinId": "d22-p15",
              "contextLabel": "Return · Losses casks",
              "text": "–"
            },
            {
              "pinId": "d22-p16",
              "contextLabel": "Return · Losses alcohol",
              "text": "238"
            },
            {
              "pinId": "d22-p17",
              "contextLabel": "Return · Losses remarks",
              "text": "One per cent in six months, as usual"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d22-p18",
              "contextLabel": "Return · Missing line",
              "text": "Not accounted for"
            },
            {
              "pinId": "d22-p19",
              "contextLabel": "Return · Missing casks",
              "text": "0"
            },
            {
              "pinId": "d22-p20",
              "contextLabel": "Return · Missing alcohol",
              "text": "0"
            },
            {
              "pinId": "d22-p21",
              "contextLabel": "Return · Missing remarks",
              "text": "I counted them myself, twice"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d22-p22",
              "contextLabel": "Return · Closing line",
              "text": "In bond, 31 March 2027"
            },
            {
              "pinId": "d22-p23",
              "contextLabel": "Return · Closing casks",
              "text": "211"
            },
            {
              "pinId": "d22-p24",
              "contextLabel": "Return · Closing alcohol",
              "text": "23,583"
            },
            {
              "pinId": "d22-p25",
              "contextLabel": "Return · Closing remarks",
              "text": "W. Auchterby"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "policy",
      "code": "TABLE-23",
      "title": "Loss Table LT-4: Cover Note",
      "subtitle": "The figures behind the forecasts",
      "categoryLabel": "TECHNICAL NOTE",
      "date": "12 May 2025",
      "author": "Giles Wetherfold",
      "docControl": {
        "versionPin": {
          "pinId": "d23-p01",
          "contextLabel": "Table · Version",
          "text": "LT-4, in use since May 2025"
        },
        "ownerPin": {
          "pinId": "d23-p02",
          "contextLabel": "Table · Owner",
          "text": "Giles Wetherfold, Stavebank Systems"
        },
        "reviewCyclePin": {
          "pinId": "d23-p03",
          "contextLabel": "Table · Review",
          "text": "When a customer asks"
        },
        "classificationPin": {
          "pinId": "d23-p04",
          "contextLabel": "Table · Readers",
          "text": "Stavebank staff"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "What it is for",
          "clauses": [
            {
              "pinId": "d23-p05",
              "contextLabel": "Table · Purpose",
              "text": "A cask changes slowly, and it cannot always be reached. The table says what a cask should hold a given number of months after its last weighing."
            },
            {
              "pinId": "d23-p06",
              "contextLabel": "Table · Setting",
              "text": "It is chosen on the figures page, beside “Scale” and “Rod”."
            }
          ]
        },
        {
          "number": "2",
          "heading": "The figures",
          "clauses": [
            {
              "pinId": "d23-p07",
              "contextLabel": "Table · Litres",
              "text": "Take off 0.2% of the contents for each month."
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "Table · Points",
              "text": "Add 0.04 of a point of strength for each month."
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "Table · Rounding",
              "text": "Round to one decimal place."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Where they come from",
          "clauses": [
            {
              "pinId": "d23-p10",
              "contextLabel": "Table · Source",
              "text": "Corley Bend, houses 3 to 9. Eleven summers of records, 1,900 barrels, new charred oak."
            },
            {
              "pinId": "d23-p11",
              "contextLabel": "Table · House",
              "text": "Each house has seven floors under an iron roof. Top floor in July: 41 degrees. Fans run in the dry months."
            },
            {
              "pinId": "d23-p12",
              "contextLabel": "Table · Thanks",
              "text": "Source readings recorded by the Corley Bend night watchman. No missing observations."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d23-p13",
          "contextLabel": "Table · Changes",
          "text": "LT-4 incorporates a spelling correction. Figures unchanged."
        }
      ]
    },
    {
      "id": "doc-24",
      "kind": "register",
      "code": "NEWS-24",
      "title": "Public Search: News and notices",
      "subtitle": "Results for “Stavebank”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "19 Apr 2027",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d24-p01",
        "contextLabel": "News and notices · Heading",
        "text": "Every result for “Stavebank”, newest first."
      },
      "columns": [
        "Headline",
        "Extract",
        "Source",
        "Published"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d24-p02",
              "contextLabel": "News and notices · Headline 1",
              "text": "Stavebank Storage fined over missing casks"
            },
            {
              "pinId": "d24-p03",
              "contextLabel": "News and notices · Extract 1",
              "text": "Stavebank Storage Ltd, of Perth, must pay £18,000. A buyer went to see his six casks and was shown six empty spaces. The firm keeps whisky for private investors."
            },
            {
              "pinId": "d24-p04",
              "contextLabel": "News and notices · Source 1",
              "text": "The Tay Packet"
            },
            {
              "pinId": "d24-p05",
              "contextLabel": "News and notices · Date 1",
              "text": "9 Apr 2027"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d24-p06",
              "contextLabel": "News and notices · Headline 2",
              "text": "Carpets below, casks above"
            },
            {
              "pinId": "d24-p07",
              "contextLabel": "News and notices · Extract 2",
              "text": "Stavebank Systems now fills both floors over the carpet shop. Giles Wetherfold, managing director, says that the smell of new underlay is good for concentration."
            },
            {
              "pinId": "d24-p08",
              "contextLabel": "News and notices · Source 2",
              "text": "The Carlisle Lantern"
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "News and notices · Date 2",
              "text": "22 Feb 2027"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d24-p10",
              "contextLabel": "News and notices · Headline 3",
              "text": "Island distillery puts its trust in Gauger"
            },
            {
              "pinId": "d24-p11",
              "contextLabel": "News and notices · Extract 3",
              "text": "“One cask, one entry, and no more guessing,” says Giles Wetherfold of Stavebank Systems. The trial at Kilnavrach began on Monday."
            },
            {
              "pinId": "d24-p12",
              "contextLabel": "News and notices · Source 3",
              "text": "Cask Trade Weekly"
            },
            {
              "pinId": "d24-p13",
              "contextLabel": "News and notices · Date 3",
              "text": "8 Oct 2026"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d24-p14",
              "contextLabel": "News and notices · Headline 4",
              "text": "One cask, one entry: Gauger goes to sea"
            },
            {
              "pinId": "d24-p15",
              "contextLabel": "News and notices · Extract 4",
              "text": "“One cask, one entry, and no more guessing,” says Giles Wetherfold of Stavebank Systems. The trial at Kilnavrach began on Monday. Issued by Stavebank Systems Ltd."
            },
            {
              "pinId": "d24-p16",
              "contextLabel": "News and notices · Source 4",
              "text": "Northern Trade Wire"
            },
            {
              "pinId": "d24-p17",
              "contextLabel": "News and notices · Date 4",
              "text": "7 Oct 2026"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d24-p18",
              "contextLabel": "News and notices · Headline 5",
              "text": "A scale that goes to the cask"
            },
            {
              "pinId": "d24-p19",
              "contextLabel": "News and notices · Extract 5",
              "text": "We read the SB-2 bogie from Stavebank Systems against sealed weights for two days. It was never out by more than a tenth of a kilo. It turns like a cow."
            },
            {
              "pinId": "d24-p20",
              "contextLabel": "News and notices · Source 5",
              "text": "Weights and Measures Monthly"
            },
            {
              "pinId": "d24-p21",
              "contextLabel": "News and notices · Date 5",
              "text": "3 Jun 2026"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d24-p22",
              "contextLabel": "News and notices · Headline 6",
              "text": "Our dial books go travelling"
            },
            {
              "pinId": "d24-p23",
              "contextLabel": "News and notices · Extract 6",
              "text": "Mr Wetherfold of Stavebank Systems has gone home with copies of eleven summers of readings from houses 3 to 9. A barrel comes off the top floor stronger than it went up, as every child here knows. His firm would like to know by how much."
            },
            {
              "pinId": "d24-p24",
              "contextLabel": "News and notices · Source 6",
              "text": "The Corley Bend Courier"
            },
            {
              "pinId": "d24-p25",
              "contextLabel": "News and notices · Date 6",
              "text": "14 Mar 2025"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d24-p26",
              "contextLabel": "News and notices · Headline 7",
              "text": "Stavebank raft race put off"
            },
            {
              "pinId": "d24-p27",
              "contextLabel": "News and notices · Extract 7",
              "text": "The Stavebank raft race is put off for the third year. The raft has been lent to a farmer."
            },
            {
              "pinId": "d24-p28",
              "contextLabel": "News and notices · Source 7",
              "text": "Riverside Notes"
            },
            {
              "pinId": "d24-p29",
              "contextLabel": "News and notices · Date 7",
              "text": "30 Aug 2019"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-25",
      "kind": "register",
      "code": "JOBS-25",
      "title": "Public Search: Job adverts",
      "subtitle": "Results for “Stavebank”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "19 Apr 2027",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d25-p01",
        "contextLabel": "Job adverts · Heading",
        "text": "Every result for “Stavebank”, newest first."
      },
      "columns": [
        "Vacancy",
        "Extract",
        "Source",
        "Published"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d25-p02",
              "contextLabel": "Job adverts · Vacancy 1",
              "text": "Field engineer, Stavebank Systems"
            },
            {
              "pinId": "d25-p03",
              "contextLabel": "Job adverts · Extract 1",
              "text": "To look after scales and tags in customers’ warehouses. Must not mind boats. Bring your own waterproofs."
            },
            {
              "pinId": "d25-p04",
              "contextLabel": "Job adverts · Source 1",
              "text": "The Carlisle Lantern"
            },
            {
              "pinId": "d25-p05",
              "contextLabel": "Job adverts · Date 1",
              "text": "12 Apr 2027"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d25-p06",
              "contextLabel": "Job adverts · Vacancy 2",
              "text": "Night watchman, Stavebank Storage"
            },
            {
              "pinId": "d25-p07",
              "contextLabel": "Job adverts · Extract 2",
              "text": "Perth warehouse, twelve-hour shifts. The last three watchmen left at short notice. This time we shall ask for references."
            },
            {
              "pinId": "d25-p08",
              "contextLabel": "Job adverts · Source 2",
              "text": "The Tay Packet"
            },
            {
              "pinId": "d25-p09",
              "contextLabel": "Job adverts · Date 2",
              "text": "29 Mar 2027"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d25-p10",
              "contextLabel": "Job adverts · Vacancy 3",
              "text": "Software developer, Stavebank Systems"
            },
            {
              "pinId": "d25-p11",
              "contextLabel": "Job adverts · Extract 3",
              "text": "To work on the cask register and the owners’ portal. You will join a team of three. Soup on Thursdays."
            },
            {
              "pinId": "d25-p12",
              "contextLabel": "Job adverts · Source 3",
              "text": "The Carlisle Lantern"
            },
            {
              "pinId": "d25-p13",
              "contextLabel": "Job adverts · Date 3",
              "text": "18 Jan 2027"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d25-p14",
              "contextLabel": "Job adverts · Vacancy 4",
              "text": "Office administrator, Stavebank Systems"
            },
            {
              "pinId": "d25-p15",
              "contextLabel": "Job adverts · Extract 4",
              "text": "Telephones, post and invoices. You will not be troubled with cask sales. An outside service checks each seller by email, and no papers come to the office."
            },
            {
              "pinId": "d25-p16",
              "contextLabel": "Job adverts · Source 4",
              "text": "The Carlisle Lantern"
            },
            {
              "pinId": "d25-p17",
              "contextLabel": "Job adverts · Date 4",
              "text": "15 Sep 2026"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d25-p18",
              "contextLabel": "Job adverts · Vacancy 5",
              "text": "Sales agent, Stavebank Systems"
            },
            {
              "pinId": "d25-p19",
              "contextLabel": "Job adverts · Extract 5",
              "text": "To visit distilleries in Scotland and the north of England. Commission on each contract signed. Own car and a strong head."
            },
            {
              "pinId": "d25-p20",
              "contextLabel": "Job adverts · Source 5",
              "text": "Cask Trade Weekly"
            },
            {
              "pinId": "d25-p21",
              "contextLabel": "Job adverts · Date 5",
              "text": "2 Jun 2026"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d25-p22",
              "contextLabel": "Job adverts · Vacancy 6",
              "text": "Cook, Stavebank House"
            },
            {
              "pinId": "d25-p23",
              "contextLabel": "Job adverts · Extract 6",
              "text": "Small hotel beside the water wants a cook for the winter. Own knives."
            },
            {
              "pinId": "d25-p24",
              "contextLabel": "Job adverts · Source 6",
              "text": "Riverside Notes"
            },
            {
              "pinId": "d25-p25",
              "contextLabel": "Job adverts · Date 6",
              "text": "11 Nov 2025"
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-10",
      "title": "Register extract",
      "providerName": "Stavebank, Gauger",
      "description": "The privately owned casks in Warehouse 2, with the October and March figures.",
      "slotCost": 2
    },
    {
      "id": "req-02",
      "documentId": "doc-11",
      "title": "Bond clerk’s dip sheet",
      "providerName": "Kilnavrach, Bond Clerk",
      "description": "Five casks gauged by hand in March, with rod and radiator.",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-12",
      "title": "Paper ledger pages",
      "providerName": "Kilnavrach, Bond Clerk",
      "description": "The private casks in Warehouse 2 as they stood on 1 October. This is what goes in the glass case.",
      "slotCost": 1
    },
    {
      "id": "req-04",
      "documentId": "doc-13",
      "title": "Cooperage repairs",
      "providerName": "Kilnavrach, Cooper",
      "description": "Work done on Warehouse 2 casks since early 2026.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-14",
      "title": "Warehouse day book",
      "providerName": "Kilnavrach, Warehouseman",
      "description": "What was moved, when and by whom, from October to March.",
      "slotCost": 2
    },
    {
      "id": "req-06",
      "documentId": "doc-15",
      "title": "Probe readings",
      "providerName": "Stavebank, Gauger",
      "description": "Cask 58 through the winter.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-16",
      "title": "Gauger event log",
      "providerName": "Stavebank, Gauger",
      "description": "Moves, doors, sales and service from November to March.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-17",
      "title": "Trial equipment list",
      "providerName": "Stavebank, Field Engineer",
      "description": "Everything that came over on the boat, with sizes, labels and where it is kept.",
      "slotCost": 2
    },
    {
      "id": "req-09",
      "documentId": "doc-18",
      "title": "Trial diary",
      "providerName": "Stavebank, Field Engineer",
      "description": "What she did on each visit, in her own words.",
      "slotCost": 2
    },
    {
      "id": "req-10",
      "documentId": "doc-19",
      "title": "Bond office emails",
      "providerName": "Kilnavrach, Bond Clerk",
      "description": "Five messages from November and December, most of them about the warehouse screen.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-20",
      "title": "Ferry freight dockets",
      "providerName": "Orrisay Pier Office",
      "description": "Goods that left the island in the third week of November.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-21",
      "title": "Island newsletter",
      "providerName": "The Orrisay Slipway",
      "description": "The December number: news, weather, thanks and small notices.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-22",
      "title": "Stock return",
      "providerName": "Kilnavrach, Bond Clerk",
      "description": "What HMRC was told about Warehouse 2, from October to the end of March.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-23",
      "title": "Loss table note",
      "providerName": "Stavebank, Managing Director",
      "description": "A cover note for the figures used in forecasts.",
      "slotCost": 2
    },
    {
      "id": "req-15",
      "documentId": "doc-24",
      "title": "News and notices",
      "providerName": "Public sources",
      "description": "Press and trade stories that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    },
    {
      "id": "req-16",
      "documentId": "doc-25",
      "title": "Job adverts",
      "providerName": "Public sources",
      "description": "Vacancies, open and closed, that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Dod Gairnshaw",
      "role": "Warehouseman",
      "organisation": "Kilnavrach Distillery",
      "location": "Warehouse 2",
      "look": { "skin": 1, "hair": "bald", "tone": "grey", "top": "overalls", "colour": "brown", "hat": "flat", "beard": "full", "lines": true },
      "slotCost": 2,
      "bio": "Fifty-eight. Has moved every cask in the place at least twice. Knows that people are talking, and has gone quiet about it.",
      "openingLine": "Mind your head. Everybody minds it the second time.",
      "defaultPinReaction": "I move casks. That is not a cask.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-14"
        ],
        "reaction": "That’s my day book. It has the day in it. That’s all I have."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What were you doing in the warehouse at night?",
          "response": "Sandbags. My window looks on to the burn and I can hear when it changes its tune. If it gets into Bay C it lifts the bottom row, and then you have five hundred kilos of somebody’s pension floating about. I did not think I had to ask.",
          "responsePinId": "p01-qp01",
          "responseContextLabel": "Dod · nights"
        },
        {
          "id": "p01-q02",
          "prompt": "How did the March weighing go?",
          "response": "It did not go far. You cannot get at a cask in the third row without shifting the two in front, and there was one of me. We did the five that were standing out. She kept looking at her watch. I said, what about the rest of them? She went red and said that she would think of something on the boat.",
          "responsePinId": "p01-qp02",
          "responseContextLabel": "Dod · March weighing"
        },
        {
          "id": "p01-q03",
          "prompt": "What do you do when you move a cask?",
          "response": "Move it, wipe my hands, tell the screen. It thinks about it, and then up comes the number and I write that down. No number, I do it again. I have never written a number that it did not give me.",
          "responsePinId": "p01-qp03",
          "responseContextLabel": "Dod · moving a cask"
        },
        {
          "id": "p01-q04",
          "prompt": "What is it like in the shop just now?",
          "response": "They go quiet. Then somebody asks after the cat. I was in there on Saturday for bread and Mrs Tillycairney counted my change twice. I have moved her casks for thirty years. I would sooner be shouted at.",
          "responsePinId": "p01-qp04",
          "responseContextLabel": "Dod · the shop"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d05-p05",
            "d05-p06"
          ],
          "reaction": "I have seen it. Twenty litres. That is two buckets, up a brae, in my slippers. You would think that somebody would have smelled me.",
          "reactionPinId": "p01-rp01",
          "reactionContextLabel": "Dod · cask 26 reaction"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": ["d16-p05"],
          "reaction": "0410 for the big butt, aye, that is right. But I had 0410 the week before as well, for the Tillycairney cask. I thought the machine was just fond of the number.",
          "reactionPinId": "p01-rp02",
          "reactionContextLabel": "Dod · screen number reaction"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d20-p13",
            "d20-p16",
            "d10-p93"
          ],
          "reaction": "I rolled it down myself, by daylight, with the owner’s letter in my pocket. He wants it in bottles for his daughter’s wedding. Is it still on their screen? It has been drunk by now.",
          "reactionPinId": "p01-rp03",
          "reactionContextLabel": "Dod · docket reaction"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Wilma Auchterby",
      "role": "Bond Clerk",
      "organisation": "Kilnavrach Distillery",
      "location": "Bond office",
      "look": { "skin": 1, "hair": "bun", "tone": "grey", "top": "cardigan", "colour": "green", "specs": "half", "extra": "pencil", "lines": true },
      "slotCost": 2,
      "bio": "Sixty-six. Thirty-eight years of ledgers without a blot of her own. Retires in September and has told nobody how she feels about it.",
      "openingLine": "You may sit there. Not that chair, it leans.",
      "defaultPinReaction": "I should want to see that in ink before I said anything.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "doc-04",
          "doc-08",
          "doc-11",
          "doc-12",
          "d19-p06",
          "d19-p07",
          "d19-p10",
          "d19-p11",
          "doc-22"
        ],
        "reaction": "That is in my ink, and I have nothing to add to it."
      },
      "questions": [
        {
          "id": "p02-q01",
          "prompt": "What do you make of the probe in cask 58?",
          "response": "I read that cask in March at 42.4, warm, on my radiator. The machine had it at 36 and a half. I went down and put my hand on the wood. It was like shaking hands with a fish.",
          "responsePinId": "p02-qp01",
          "responseContextLabel": "Wilma · cask 58"
        },
        {
          "id": "p02-q02",
          "prompt": "Would you have let cask 58 be sold?",
          "response": "Certainly not. I did the sandwiches for Elspeth’s funeral, and I am fairly sure that she did not get up again to sell whisky. The ledger still has her name in it. It will have it until her niece Ailsa, who is the executor, writes to me with a stamp on the envelope.",
          "responsePinId": "p02-qp02",
          "responseContextLabel": "Wilma · sale of 58"
        },
        {
          "id": "p02-q03",
          "prompt": "What will you hand over in September?",
          "response": "The keys, the stamps and that kettle. The rest is in here, and Fingal is right that this is no place to keep it. I only want what comes after me to be as fussy as I am.",
          "responsePinId": "p02-qp03",
          "responseContextLabel": "Wilma · September"
        }
      ],
      "pinReactions": [
        {
          "id": "p02-r01",
          "triggerPinIds": [
            "d07-p02",
            "d06-p05",
            "d06-p17",
            "d06-p08",
            "d10-p37"
          ],
          "reaction": "Mr Plenderwick writes every spring. He divides and he subtracts and he never multiplies. His own cask is where it always was, Bay B, second tier. He sat on it in 2016 and left a cushion.",
          "reactionPinId": "p02-rp01",
          "reactionContextLabel": "Wilma · Plenderwick reaction"
        },
        {
          "id": "p02-r02",
          "triggerPinIds": [
            "d10-p08",
            "d10-p15",
            "d10-p36",
            "d10-p50",
            "d10-p57",
            "d10-p78",
            "d10-p85",
            "d10-p92",
            "d10-p99"
          ],
          "reaction": "Gone up? In my warehouse? No. That has never happened. Not to one, and there are nine of them.",
          "reactionPinId": "p02-rp02",
          "reactionContextLabel": "Wilma · strength reaction"
        },
        {
          "id": "p02-r03",
          "triggerPinIds": [
            "d05-p02",
            "d05-p03"
          ],
          "reaction": "I counted 212 in October and I counted 211 at the end of March, and I know where the one went. You cannot lose four casks in there.",
          "reactionPinId": "p02-rp03",
          "reactionContextLabel": "Wilma · count reaction"
        },
        {
          "id": "p02-r04",
          "triggerPinIds": [
            "d16-p15",
            "d16-p17",
            "d16-p14",
            "d21-p06"
          ],
          "reaction": "A tablet. Elspeth had a tablet, for her crosswords. Her nephew took it home with him after the funeral tea. Struan. He is a kind boy, and he does what a screen tells him.",
          "reactionPinId": "p02-rp04",
          "reactionContextLabel": "Wilma · tablet reaction"
        },
        {
          "id": "p02-r05",
          "triggerPinIds": [
            "d12-p34",
            "d13-p13",
            "d13-p12",
            "d10-p23"
          ],
          "reaction": "Sixty-four. I stood there on the sixteenth and watched her weigh it, and I never changed the line. That chalk was meant for me. I have been telling everybody that my ledger is right. You had better write down that it was not.",
          "reactionPinId": "p02-rp05",
          "reactionContextLabel": "Wilma · ledger reaction",
          "early": {
            "questionId": "p02-q03",
            "reaction": "My ledger is right. It was right before that machine came and it will be right when the machine has gone home. If two figures disagree, you may take it that one of them is not mine.",
            "reactionPinId": "p02-rp06",
            "reactionContextLabel": "Wilma · cask 26/09 papers"
          }
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Senga Braidlaw",
      "role": "Cooper",
      "organisation": "Kilnavrach Distillery",
      "location": "The cooperage",
      "look": { "skin": 1, "hair": "plait", "tone": "auburn", "top": "apron", "colour": "brown", "face": "square" },
      "slotCost": 1,
      "bio": "Forty-one. The only cooper on the island and the winner of every argument about it. Owns one cask herself and visits it.",
      "openingLine": "Talk while I hammer. I can hear you, it is a knack.",
      "defaultPinReaction": "If it is not made of oak I have no opinion.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-13"
        ],
        "reaction": "I wrote that list. I liked the casks better."
      },
      "questions": [
        {
          "id": "p03-q01",
          "prompt": "What was wrong with cask 26/09?",
          "response": "The whole front of it was mush. Wood like that drinks. I took out more water than oak, I would say. She was a lighter lass by the end of it. I chalked it up and rolled her out, and then it rained for a week.",
          "responsePinId": "p03-qp01",
          "responseContextLabel": "Senga · cask 26"
        },
        {
          "id": "p03-q02",
          "prompt": "Could somebody draw whisky out of a cask unseen?",
          "response": "You would cut the seal, or you would drill, and I would find the hole. I have looked at every end in Number 2 since the talk began. There is no hole.",
          "responsePinId": "p03-qp02",
          "responseContextLabel": "Senga · drawing whisky"
        },
        {
          "id": "p03-q03",
          "prompt": "How does a cask get its number?",
          "response": "I paint it on. The office starts from 1 again every January, for the private ones, so I put a stroke and the year after it. That is the only thing my father ever praised me for, my sevens.",
          "responsePinId": "p03-qp03",
          "responseContextLabel": "Senga · numbers"
        }
      ],
      "pinReactions": [
        {
          "id": "p03-r01",
          "triggerPinIds": [
            "d10-p25",
            "d12-p34"
          ],
          "reaction": "Sixty-four? Before I had her, maybe. Not since.",
          "reactionPinId": "p03-rp01",
          "reactionContextLabel": "Senga · weight reaction"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Tamsin Ollerby",
      "role": "Field Engineer",
      "organisation": "Stavebank Systems",
      "location": "The pier, over for the week",
      "look": { "skin": 2, "hair": "bob", "tone": "brown", "top": "jumper", "colour": "mustard", "hat": "beanie" },
      "slotCost": 2,
      "bio": "Twenty-nine. Came for the trial, learned to like the porridge, and has begun to say “aye” by accident.",
      "openingLine": "Can we do this outside? The office has ears, and they are mostly Wilma’s.",
      "defaultPinReaction": "I would have to look, and I would rather look than guess.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-17",
          "doc-18",
          "d19-p08",
          "d19-p09"
        ],
        "reaction": "That one is mine. I wrote down what I had at the time."
      },
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "What happened on 24 November?",
          "response": "The base station drowned in steam. I was in bed in Carlisle with a box of tissues, telling Wilma which button to press. It came up clean and everybody cheered. I asked Giles if I could go through it with Dod afterwards. He said tomorrow. It has been tomorrow for some time.",
          "responsePinId": "p04-qp01",
          "responseContextLabel": "Tamsin · 24 November"
        },
        {
          "id": "p04-q02",
          "prompt": "Where did the scale live during the trial?",
          "response": "In Number 2, day and night, from October to March. You try getting three hundred and ten kilos over wet cobbles. By four o’clock it was always flat.",
          "responsePinId": "p04-qp02",
          "responseContextLabel": "Tamsin · scale"
        },
        {
          "id": "p04-q03",
          "prompt": "Did you tag every cask yourself?",
          "response": "All 212. I ran out of feeling in my fingers at about ninety. The gun does most of it. You type the number off the end of the cask, press the button and move along. The box only takes figures.",
          "responsePinId": "p04-qp03",
          "responseContextLabel": "Tamsin · tagging"
        }
      ],
      "pinReactions": [
        {
          "id": "p04-r01",
          "triggerPinIds": [
            "d05-p09",
            "d07-p12",
            "d21-p05"
          ],
          "reaction": "That is Flora! She is their aunt. I paid her for the room, twenty-four weeks. She made me sign for the hot-water bottle.",
          "reactionPinId": "p04-rp01",
          "reactionContextLabel": "Tamsin · money reaction"
        },
        {
          "id": "p04-r02",
          "triggerPinIds": [
            "d13-p12",
            "d13-p13"
          ],
          "reaction": "Oh. I took the empty weights off Wilma’s ledger, on the first morning. Nobody said that they could change. I suppose nobody asked.",
          "reactionPinId": "p04-rp02",
          "reactionContextLabel": "Tamsin · repair reaction"
        },
        {
          "id": "p04-r03",
          "triggerPinIds": [
            "d10-p01",
            "d02-p15",
            "d18-p08",
            "d05-p04",
            "d16-p22",
            "d14-p16"
          ],
          "reaction": "I had one day and one Dod. I would like to talk to Giles before I talk about March.",
          "reactionPinId": "p04-rp03",
          "reactionContextLabel": "Tamsin · March reaction",
          "early": {
            "questionId": "p04-q01",
            "reaction": "The March figures are complete. That is what the report says, and Giles wrote the report. It is a good scale, you know. Would you like to hear about the scale?",
            "reactionPinId": "p04-rp04",
            "reactionContextLabel": "Tamsin · March papers"
          }
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Cuthbert Plenderwick",
      "role": "Cask owner",
      "organisation": "Private owner",
      "location": "Pier House, back bedroom",
      "look": { "skin": 1, "hair": "fringe", "tone": "white", "top": "waistcoat", "colour": "violet", "specs": "round", "bowTie": true, "lines": true },
      "slotCost": 1,
      "bio": "Seventy-four. Retired piano tuner. Has kept every bus ticket since 1971 and can tell you why.",
      "openingLine": "I have prepared some figures. There are two copies.",
      "defaultPinReaction": "I have nothing to add to that. I could make a table of it.",
      "ownWork": {
        "sourceOrPinIds": [
          "d07-p01",
          "d07-p02",
          "d07-p03",
          "d07-p04"
        ],
        "reaction": "That is my letter. I kept a copy, and a copy of the copy."
      },
      "questions": [
        {
          "id": "p05-q01",
          "prompt": "How do you know that your cask is a hogshead?",
          "response": "I helped to roll it, in May 1998, with my late wife. Torquil Tolmarnock painted it himself: a 41, a stroke and a 98. There was another 41 near it on my last visit, a great fat thing with 04 after it. I remember thinking that it had let itself go.",
          "responsePinId": "p05-qp01",
          "responseContextLabel": "Cuthbert · his cask"
        },
        {
          "id": "p05-q02",
          "prompt": "What do you think that a cask should lose in ten years?",
          "response": "I had assumed nothing. That is to say, I had not assumed. Ms Auchterby’s book says two in the hundred each year. I shall need my other pencil.",
          "responsePinId": "p05-qp02",
          "responseContextLabel": "Cuthbert · losses"
        },
        {
          "id": "p05-q03",
          "prompt": "Why do you count everything?",
          "response": "A piano has about two hundred and thirty strings, and if one is out, somebody in the third row winces. One gets into the way of it. Miss Tolmarnock says that it is a form of affection. She may be right.",
          "responsePinId": "p05-qp03",
          "responseContextLabel": "Cuthbert · counting"
        }
      ],
      "pinReactions": [
        {
          "id": "p05-r01",
          "triggerPinIds": [
            "d12-p44",
            "d12-p45",
            "d12-p47",
            "d12-p49",
            "d12-p50",
            "d12-p51",
            "d12-p53",
            "d12-p55"
          ],
          "reaction": "There it is, 182. That is mine. And there is the fat one, with 432. My statement has my name on her whisky.",
          "reactionPinId": "p05-rp01",
          "reactionContextLabel": "Cuthbert · ledger reaction"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Marsali Tolmarnock",
      "role": "Owner and Distiller",
      "organisation": "Kilnavrach Distillery",
      "location": "The still house",
      "look": { "skin": 1, "hair": "long", "tone": "auburn", "top": "shirt", "colour": "green" },
      "slotCost": 1,
      "bio": "Forty-nine. Has made every drop since 2003. Would rather be liked by the stills than by the board.",
      "openingLine": "I have eleven minutes until the spirit runs. Start.",
      "defaultPinReaction": "Ask my brother. He likes paper.",
      "ownWork": {
        "sourceOrPinIds": [
          "d07-p09",
          "d07-p10",
          "d07-p11",
          "d07-p12"
        ],
        "reaction": "I wrote that. I’ve nothing to add, and my brother will say that’s a first."
      },
      "questions": [
        {
          "id": "p06-q01",
          "prompt": "What would you do if we vote no?",
          "response": "Hire somebody young to sit beside Wilma until September. I know that is not a plan. It is what I have. I should have thought of it five years ago and I did not, and you can tell Fingal that I said so.",
          "responsePinId": "p06-qp01",
          "responseContextLabel": "Marsali · if no"
        },
        {
          "id": "p06-q02",
          "prompt": "Do you believe that somebody is taking whisky?",
          "response": "Everybody has had a drop, once. My father kept a tin cup on a nail for it. But a man who has carried sandbags for us at three in the morning for thirty years does not need to steal it. I would give it to him.",
          "responsePinId": "p06-qp02",
          "responseContextLabel": "Marsali · taking whisky"
        },
        {
          "id": "p06-q03",
          "prompt": "When did you last speak to your brother?",
          "response": "At our father’s funeral. He said that the whisky was good. It was the last cask Dad and I filled together, and Fingal did not know that, and I walked out. That was four years ago. I could have told him why.",
          "responsePinId": "p06-qp03",
          "responseContextLabel": "Marsali · her brother"
        },
        {
          "id": "p06-q04",
          "prompt": "Why do you dislike the supplier?",
          "response": "The girl is fine. She asks. Giles does not ask. He told me that the angels’ share was “a solved problem”. I said, solved where?",
          "responsePinId": "p06-qp04",
          "responseContextLabel": "Marsali · supplier"
        }
      ],
      "pinReactions": [
        {
          "id": "p06-r01",
          "triggerPinIds": [
            "d05-p09"
          ],
          "reaction": "F. Tolmarnock. You see? No, wait. Aunt Flora has a new stove. Oh, dear.",
          "reactionPinId": "p06-rp01",
          "reactionContextLabel": "Marsali · money reaction"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Fingal Tolmarnock",
      "role": "Owner and Commercial Director",
      "organisation": "Kilnavrach Distillery",
      "location": "The visitor centre",
      "look": { "skin": 1, "hair": "side", "tone": "auburn", "top": "suit", "colour": "navy", "beard": "stubble" },
      "slotCost": 1,
      "bio": "Forty-five. Came home from Leeds when his father died. Has a good suit and nowhere on the island to wear it.",
      "openingLine": "Coffee? It is the one thing here that is under ten years old.",
      "defaultPinReaction": "Nothing to add from this Tolmarnock.",
      "ownWork": {
        "sourceOrPinIds": [
          "d07-p05",
          "d07-p06",
          "d07-p07",
          "d07-p08",
          "d19-p01",
          "d19-p02"
        ],
        "reaction": "I wrote that. I’ve nothing to add to it."
      },
      "questions": [
        {
          "id": "p07-q01",
          "prompt": "Have you taken money from Stavebank?",
          "response": "No. I bought Giles a lunch and I have been paying for it ever since. If there is an F in some list, there are two of us in this family, and the other one keeps kittens.",
          "responsePinId": "p07-qp01",
          "responseContextLabel": "Fingal · money"
        },
        {
          "id": "p07-q02",
          "prompt": "What did Giles tell you about the stop in November?",
          "response": "That it was back by teatime. I was so pleased to hear it that I did not ask what “it” was. Dod came to see me that Friday week, about his numbers. I told him to trust the machine. I am not proud of that.",
          "responsePinId": "p07-qp02",
          "responseContextLabel": "Fingal · November"
        },
        {
          "id": "p07-q03",
          "prompt": "Why does this matter so much to you?",
          "response": "Because Wilma is sixty-six and I cannot sleep. One bad fall on those office steps and we could not tell three hundred and forty people which cask is theirs. My sister thinks that I want to sell the place. I want to be able to find things.",
          "responsePinId": "p07-qp03",
          "responseContextLabel": "Fingal · his reasons"
        },
        {
          "id": "p07-q04",
          "prompt": "Did anybody ask you about cask 58?",
          "response": "Struan Quillary rang me after New Year. He had a notice about his aunt’s whisky and he was in a state. I was late for something. I told him that the portal would show him what to do. I have wondered since what it showed him.",
          "responsePinId": "p07-qp04",
          "responseContextLabel": "Fingal · cask 58"
        }
      ],
      "pinReactions": [
        {
          "id": "p07-r01",
          "triggerPinIds": [
            "d07-p11"
          ],
          "reaction": "He held her under the left arm and me under the right. She is quite right, I have said nothing for him. Will you tell her that I know it? No. I will tell her. I will tell him first.",
          "reactionPinId": "p07-rp01",
          "reactionContextLabel": "Fingal · letter reaction"
        },
        {
          "id": "p07-r02",
          "triggerPinIds": ["d10-p98"],
          "reaction": "That one has gone. I waved it off. How is it still evaporating?",
          "reactionPinId": "p07-rp02",
          "reactionContextLabel": "Fingal · cask 103 reaction"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says every cask has its own tag and its own entry."
      },
      {
        "id": "c-02",
        "text": "The supplier says the register holds the present empty weight of every cask."
      },
      {
        "id": "c-03",
        "text": "The supplier says nothing entered in the register has ever been lost."
      },
      {
        "id": "c-04",
        "text": "The supplier says the whole register can be saved as a spreadsheet at any time."
      },
      {
        "id": "c-05",
        "text": "The supplier says every cask went on the scale in October and again in March."
      },
      {
        "id": "c-06",
        "text": "The supplier says the strength shown is the true strength at 20 degrees."
      },
      {
        "id": "c-07",
        "text": "The supplier says the scale is checked against a test weight each morning."
      },
      {
        "id": "c-08",
        "text": "The supplier says expected losses come from records in warehouses like ours."
      },
      {
        "id": "c-09",
        "text": "The supplier says somebody in its office checks the identity documents of both people in a sale."
      },
      {
        "id": "c-10",
        "text": "The supplier says owners sign in with a password and a code."
      },
      {
        "id": "c-11",
        "text": "The supplier says everything it keeps inside the yellow line is certified for spirit vapour."
      },
      {
        "id": "c-12",
        "text": "The supplier says every opening of the warehouse is recorded with the key used."
      },
      {
        "id": "c-13",
        "text": "The supplier says it has paid or lent nothing to either of the owners."
      },
      {
        "id": "c-14",
        "text": "The supplier says four casks on the paper ledger could not be found."
      },
      {
        "id": "c-15",
        "text": "The supplier says evaporation cannot explain the shortfall in cask 26."
      },
      {
        "id": "c-16",
        "text": "The supplier says three wrong codes lock an owner’s account."
      },
      {
        "id": "c-17",
        "text": "The supplier says three casks have changed hands on the portal without paper."
      },
      {
        "id": "c-18",
        "text": "The supplier says the paper ledger may be closed on 3 May."
      },
      {
        "id": "c-19",
        "text": "The supplier says a notice is sent when a cask falls below 40%."
      },
      {
        "id": "c-20",
        "text": "The supplier says kilos are turned into litres with the standard tables."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "The shortfall in cask 26 is an old empty weight and ordinary evaporation, and no whisky is missing."
      },
      {
        "id": "e-02",
        "text": "The shortfall in cask 26 is partly an old empty weight, and more than a litre is still missing."
      },
      {
        "id": "e-03",
        "text": "The shortfall in cask 26 is whisky that leaked away before the cooper’s repair in September."
      },
      {
        "id": "e-04",
        "text": "The probe in cask 58 read low because the whisky was cold, and the whisky was above 40% all winter."
      },
      {
        "id": "e-05",
        "text": "The probe in cask 58 read low because it was wearing out, and nobody knows how strong the whisky was."
      },
      {
        "id": "e-06",
        "text": "The probe in cask 58 read correctly, and the whisky had fallen below 40% by the new year."
      },
      {
        "id": "e-07",
        "text": "Of the fourteen private lines for March, five are weighings and nine are October’s figure less 1%."
      },
      {
        "id": "e-08",
        "text": "Of the fourteen private lines for March, all are weighings and the differences are ordinary evaporation."
      },
      {
        "id": "e-09",
        "text": "Of the fourteen private lines for March, nine are weighings and five are October’s figure less 1%."
      },
      {
        "id": "e-10",
        "text": "Four lines in the register show a younger cask’s whisky under the name of an older cask’s owner."
      },
      {
        "id": "e-11",
        "text": "Four lines in the register show an older cask’s whisky under the name of a younger cask’s owner."
      },
      {
        "id": "e-12",
        "text": "Four lines are missing from the register because those casks had left before the trial."
      },
      {
        "id": "e-13",
        "text": "The sale of cask 58/98 was accepted by the late owner’s nephew, and only a mailbox was checked."
      },
      {
        "id": "e-14",
        "text": "The sale of cask 58/98 was accepted by its owner, who had signed in with her own code."
      },
      {
        "id": "e-15",
        "text": "The sale of cask 58/98 was accepted by its buyer, who had got into the seller’s account."
      },
      {
        "id": "e-16",
        "text": "Moves saved in the week before the November stop disappeared when an older copy was put back."
      },
      {
        "id": "e-17",
        "text": "The November stop cost no entries, because no casks were moved in the week before it."
      },
      {
        "id": "e-18",
        "text": "The warehouseman took entries out of the register in November, to hide a cask that had gone."
      },
      {
        "id": "e-19",
        "text": "The loss table comes from a place where whisky grows stronger with age, and here it grows weaker."
      },
      {
        "id": "e-20",
        "text": "The loss table comes from a place where whisky grows weaker with age, only faster than it does here."
      },
      {
        "id": "e-21",
        "text": "The scale’s charging dock is not certified for spirit vapour and stood inside the yellow line."
      },
      {
        "id": "e-22",
        "text": "The scale’s charging dock was kept in the bond office, where no certificate is needed."
      },
      {
        "id": "e-23",
        "text": "The warehouse was opened at night by the warehouseman, who came to draw whisky."
      },
      {
        "id": "e-24",
        "text": "The warehouse was opened at night by somebody who had borrowed the warehouseman’s key."
      },
      {
        "id": "e-25",
        "text": "The £2,400 in local costs went to one of the two owners of the distillery."
      },
      {
        "id": "e-26",
        "text": "The £2,400 in local costs went to a relative of the owners for work that was never done."
      },
      {
        "id": "e-27",
        "text": "Cask 103/11 left the island without papers for the duty."
      },
      {
        "id": "e-28",
        "text": "Cask 103/11 left the island with papers for a different cask."
      },
      {
        "id": "e-29",
        "text": "Cask 41/98 has lost far more pure alcohol in ten years than a cask should."
      },
      {
        "id": "e-30",
        "text": "Cask 41/98 has lost far less pure alcohol in ten years than a cask should."
      },
      {
        "id": "e-31",
        "text": "The bung seal on cask 26/09 was cut in September and the reason was not recorded."
      },
      {
        "id": "e-32",
        "text": "The bung seal on cask 26/09 was cut in September and never replaced."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "An honest man could be blamed for a theft that did not happen."
      },
      {
        "id": "m-02",
        "text": "Owners could sell good whisky cheaply because they believe that it is spoiled."
      },
      {
        "id": "m-03",
        "text": "A leaking or absent cask could go unnoticed behind a figure that nobody measured."
      },
      {
        "id": "m-04",
        "text": "Owners could be shown another person’s whisky and lose the record of their own."
      },
      {
        "id": "m-05",
        "text": "A cask could be sold by somebody who has no right to sell it."
      },
      {
        "id": "m-06",
        "text": "The register could name casks and places that stopped being true weeks ago."
      },
      {
        "id": "m-07",
        "text": "Forecasts could promise owners more strength than their casks will ever have."
      },
      {
        "id": "m-08",
        "text": "A spark could set light to a warehouse full of whisky."
      },
      {
        "id": "m-09",
        "text": "The distillery could owe duty on whisky that left without papers."
      },
      {
        "id": "m-10",
        "text": "An owner of the distillery could be voting for a firm that pays him."
      },
      {
        "id": "m-11",
        "text": "A thief could enter at night and leave no trace in the door record."
      },
      {
        "id": "m-12",
        "text": "Strangers could sign in to an owner’s account with a stolen password."
      },
      {
        "id": "m-13",
        "text": "The distillery could be unable to take its data to another supplier."
      },
      {
        "id": "m-14",
        "text": "Whisky under three years old could be sold as Scotch."
      },
      {
        "id": "m-15",
        "text": "Flood water could reach the casks in Bay C before anybody hears of it."
      },
      {
        "id": "m-16",
        "text": "The price could rise after the three years are over."
      },
      {
        "id": "m-17",
        "text": "Bottlers could refuse casks that have been repaired with new wood."
      },
      {
        "id": "m-18",
        "text": "Visitors could be sold shares in casks that do not exist."
      },
      {
        "id": "m-19",
        "text": "The distillery could sign on the strength of answers that the supplier knew to be wrong."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Every figure shows if it was weighed, dipped or worked out, and each private cask is weighed again before its owner is told anything."
    },
    {
      "id": "k-02",
      "text": "No cask is sold until a person at the distillery has confirmed who the owner is, and sales already made on the portal are checked before signature."
    },
    {
      "id": "k-03",
      "text": "Stavebank looks into unusual strength readings when an owner complains about one."
    },
    {
      "id": "k-04",
      "text": "Stavebank takes regular copies of the register, and tries to keep any loss to a minimum."
    },
    {
      "id": "k-05",
      "text": "The cask scale is replaced, and an outside inspector checks the new one against a test weight before the next count."
    },
    {
      "id": "k-06",
      "text": "The full cask number, with its year, is entered for every cask, and tags are counted against the register before any owner sees it."
    },
    {
      "id": "k-07",
      "text": "The scale’s charger leaves the warehouse today, and stays out until an inspector certifies it for use near spirit vapour."
    },
    {
      "id": "k-08",
      "text": "The warehouse gets a second lock and a camera before signature, and a night opening needs two people."
    }
  ],
  "midweek": {
    "kind": "departure",
    "personId": "person-05",
    "email": {
      "subject": "Mr Plenderwick and the piano",
      "body": [
        "The village hall has a piano, and the island has found out what Mr Plenderwick used to do for a living. He starts on it on Thursday morning and expects to need both days. Nobody may speak to him while he is listening.",
        "He can still be booked until the end of Wednesday. If you had not planned to see him, nothing changes. I am told that the piano has waited eleven years."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
