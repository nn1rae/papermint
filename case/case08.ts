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
            "text": "Each cask has its own tag and its own entry. One cask, one entry."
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
              "text": "With thanks to the night watchman at Corley Bend, who read the dials and never missed one."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d23-p13",
          "contextLabel": "Table · Changes",
          "text": "LT-4: spelling of “angel” corrected."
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
      "slotCost": 2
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
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G/jMHOEW+mezZIVZlRKCVv+ItDD5QpJip2y0OViDE8uXmmW5afF+ji6OLZEdNU6SepJhqGHtYso301jN5HTHbxsa5wTQTf12Pk+rCGAgjG/2Fr5hsViEerIPr3lN9EzKUq4n28TZUKh231aaAbk0jVquS6d0gPX1boav+9AkyGgka6sC0kDoZdFe0n/nDLgU9HOCA99MlXiUXq5eGslNjJjAZr5323yUSMBT0kv/HBwpoQbyX+8N+UzdrnrTf8lQXDEhXupH3xDoVd0SopeWDZURLbPCmzJF5QiAWlPCDsRc/GWFZppP30CABQlS0laOFZCFgX7qK+dp1A3Qyk/WPx88rFnFduIO/0yoTMUGgj/7BJwwyFKyP+tAxCRM3kPHr+JswEWFd8Jb/yDcSeA3hjePBJwxwSLjFtcM0clMkxYWJ8Mc8UDoSvpH70yEYYEOzg8PEKjdhXaCY0ttEZzkzt+jB2ZoxWyEK8KW6kyAIalqqi+DROwlOTLSR9bgRKlVsQ7yKopIiGHoSt5r1jDYEdkGqnL7dPlx6QauWmvNZeSR+U6fY4NM3FmFMs4OggTIQJlagm7TePQRwArz3n6NSRAZ0UavS4dkzHjhVvoHkgSoWIkm5leTSZ1cuGN/+gLYnPilnWaGZ/p1oWltUqIj00nxCaR65jPKJIgNpdsDlhNTPOBZ9Vvaf+ZIsHnRKtc+/8ioNPlKkm/zHJwlWMNH5pOjeYht9RKKa8cwzFSxWqIvugileekiryeLHM3EbOdmDxLmOehdgWbuX9tU0K3NOqpbximQvdh66mvfIVXY5M+bw2ebXMVshDPDUtMElD0hbtcCy5XYJLRr4kqvlETxVQBvoz+iDZFIzELzHooExUC4E7sr6hX5ReQTy2Kv/EnJ8elejlvPCORB8GuzT2MkkX2VDu5W02jkAckq/8tPkAUQBfAK9n+bEJlJ5UKWJ84E2EnEIrJH93SAHIlXYs8HhZBkecky3m/LaIFY0TOCao8wpF3pdsaT4i29AfjnQvcaUiHdAaFu4ufvBekxKDqXQr4syWisW4d7thHJXBmGGtaio33NIP0bix7CUdBU9EeyPtJFqIzgPuZHlzjt4EiTei4S5mHomflX/gP3ROB91RK3G9sk1EX4cppPkmgAnUDyj5Nn/lClUY1CnivXUBQUjBeSG5915XC4L+cDqv11ZE1cI4bm61mdCMkLrwrOAYwUuFO+YrYFvUCtR88jbowMlJlcX4J3qxjwefFmimOPPY0UkdqCbtME5DXJHqLaEtV4DAm8Ct5S2hmtSc1HxiODVOhUiTqyb4JwrEGRVxPbQoywvW3Bdopf5zXxaax23w/LQMxBrW52JvpN3BnU1nqHGhoZ5EnFcn5TskGItM0jw0LLWclA8GO+YuIRvCkdikrum7opzVWIG592+mjJAPQyxzraAFVI2SKSZ+cM0dwc52IrIoYARHDZ9voD73nEYaUT/lO3Mfgd5VaWZotxZZh4z5PjLu5ZkVnxWporzwmBBYF2pl/yeIBp5R6GburtcYhIEXrOD9pIiGHoSq5XwwCRBe0+mxrzJYQcrRq2PhLBVXmAoAeCR/MI1DWRRs4a20SQNdU2m06SefkU3UrP4urRERlBAAKjCpZ0uAigH88Cj0W9VL1quxLyeFFkgX87jnLYqKw9rV7zUqp0GEHMRooT2nyMMbE30gP3NMEJuPtawlMXZMEJ0W7GY69cqWDNR7Zq91S0dbFeote2XeFgfPcTy9vzSJw8oRrWN4dc4XDwT49Ok0iEQXUmvy6/5eGZDYpqWmquXei86ErqK6NowAmBVtonsimRWXlSs1fHbQTMZI+S9nuvfOhN0H7OW8pEoCGUfqI38njcFfUeyh7qiW3VXSE+/hf3AeFJiHqPU4sM0E3xDi4y8jm8VZ0GniIC6VWA+el6wi/3YfU8mGvrT/MgvNmJR6sTPjyxZIQ+o5sPiFTlGOUeggvrRMRNsX76Co5t9MmpN/pHgzD0MIk3T+pe/MDlbdV2gk7DcPQh/VKjB580pDyhKvIi8xTAGfTPBsJbKznsMd1C5lOaSKxd4SOGV98c2SGpcqIWp1i0PGjeQ9Ozr1SUdPBSt0+maJR55U6Kaz8ZqRDZJs4q4km80X3LHjYTSxitQLGv9lqiDfBwxFP27roo7DH1QqJvjzl98HnX+6K/q3XIEf1vynvnEIgUhDffTpo50AXVdp4fp9lF1EUtYvsLs2jNQbVeol/jeYQBxQuKc9tFtD2pUrp/WtV9iam4b88GimGlfc16ilP6BKAsoALXS748vBmBQufO6tBVeSH9Nu9+mhH1eOka4gsjFLEQ4c/yQvYhkBTMLlM7c9SEyC25ZvJfk1j0WNAvuoPWfc1ctHrXN98A5DTow2vyb14pqTCgL9pz2xioTYgDhkvCGc1A+X6SQ5sZiGwQ2kKa9pI1iFHtCoprhlnQMUQ3jm+PAOhdxS5KI59A7Yhom0sbQufYwFzZCsJa4wTQCdQG2iKLHMFQ/BOm0991DYAR55IWVoolkVkNaoozz3C4Ecx+Vh+bZNU1/XKHC9aNHMANTRfuQ98YiFXESvZj132EAcULijfLROxlnFbGOl6VVZCgqWqycssI4GjJbt4LngSIea0fokeHZfB5wS73+mr5QRF4tArOVttUyAmxP/8zVyTpGcE25nf7ILAciUtf30LQrOhJnXPLApJ85HzZXvo7snzIKbR64iPjOMBA0duf4koTOMgR+V6SV8dE9Vnhf4dCnhikPMhSsku2VIw5WZoWypOubKRF+WfCZ+9Q6AiwQ78+/giQXYF+5mrmCKXlTJN+ByujBOR5zEKiT65YzA3RPu8b2x34SZFKt1bODGCVQO62+iefLcgJ/UPKe88ZiQVVXo8LnyjwIbgm9g/awE3weUFi+wvfUdgR3V/jEoYJwQXZV4ofs0CQSaEe72pOlUWdreFq2kf3Yfl9XUbGZ+MQkESZJoZL73nwIZ0f6+JykFwEDfEqsl/Pefx5xQqOJ8o1/B2xM/pjo3T8cbF2W/IWjZD4TY0zyheTaIlh7UKeE8p8vFihSu4L3iTQROj/VsJrL2D5CbFq3nr/TeBp4WLOEv9EnGnsUvojg2S5aGzrD5O3k3GxYW1jwsvPKNRksdqiT68Oq/o1e/Jv6xnplBznbiMr9zS0cchDtwqGYZ0xtSKuU59twVFpVpZjjml5yFHezq4/h0DcSMEu6nbbfKRYhSKOL79YgTX5MvIz99kdxHEFE+4P21nYeekS9hLHbMw5rQ+KB6pQkEildp4jWv1VzY29J7tjl3jkcehi/gqzWKRp0R+iK/Mh8GmBSqvqatUVECXRSsZfykCsafRa+gOWBMAhnBv6g5dlpFmpb2vjQuiU4ECJQs5KwyDMLflSowe7ZIEJhUPSZ9Mx1EHs/3bzXxcQ/QnkSpJXv3SoCMVugkr/RMAFqQKiSqdQgFQMnkPak59osmpKvo9/h1D8BfESzjKiANVJvD7WNt5h4UEFym8ae8tY0FzQK/bH5xTpMNBn/kePbfhtjULDV4dVad1J75qSS8cxjRSIJk4rz0G5bI1mpl+baNRl1RruD9vQfMhRIS7KPyNMkBFZW+syzz2xRKQTuyvvCJBhsW6GfprJCY01uGfja95tgSzAU9Jjh0SAccnKpjODkOEsvALe7w+IVSEh3S7OX+tk3HXdS89ajyTYBagry1uTRORRhTpSp0r8tLRMgFPCV49kUDXhSuIju0WRYKnqRz7CLNhF8BcbylMXePgV3QK+5+5BiVFVp76LSi3JaPBjvn/rTEQ8UMNHj4e3UMAFGU6iLsIJ0JWRE4Y/u2zsXd0ywyfDMLH8BP9mJj/XWeBtlELKd9t8lA3NEu8b2x34SZFKt1fLVQnYeI62rl+7Bchd0SbeK5dRsBHdaqJb7nHhPfUq2h+qiUnIbQWu3ltveNxlyYrmE5eUlEj0cmcr9mXxFK2ju2Jq6W3JoY1Otl/bkNR5hV7jTtoMJFmFK8t7x2zkbbAK5+Z+0FxMLaUewnePDOlJ/X6eJ8oE+RmRJsofonDsQY17f/Zf3LSRbZ063hOmfJRF4RamTr51qQGFTpIz/3QcHeyXc/tWeiBMLf1rs0P7ceBlmQqSTv9EjGz5AopDtlTYSFyeQ8Ovl32IPel+jlOuYIRB/AbKP6cskG3AB/Ij7xnp3UzPWl4G71TkBNkOwnvyWNwNzAbmH8IgqG2IcpZz2zlp2XnXo6J700TYTfly3v+TeORFyHfy585wnAmlbtofTshEqVUBFuM+ph3RcPUKxmNjIMkMlfeCMr4FgDDkH4NbUtwEiKXoL8dq+lDROJxWmwbiDbV1iE/3T5J1pSzkAvqfG/UdUXDkO+panhXICKAHzwKPFblMvWO7Mr5BrETMPm+PA7mZmWWYJ59vgjmJaOhOo0LSSNlM5HPjP+JhgT2pngbLbhs5qVzVC58O9nnoSIBnska6SYDUyFqiE+dkjFBcn2fjqqIFgLHpT8I332TIYYkbhmefOJA00WrWd/YIufhZw1IuG/4I5HHIQrZvr0yJMYEa+j+yINxoteqyX8M9XYQl55rfX+ZohGWVNsZ3f1W5bI1upgaWOYE8wC6WL9J9XY1UecfmGqIZ7AC4A+tqzyHFVMlby37zpYV5sTbKWl71RY21lVeDCsPc0GzJeuYT+jDUaaFagjbTCOkl0Aqr5mr5DRAx0UPiX99M3UnxTtp7kxH8TbEy7hq3IPhBsTs+90JZkKRpxU/KS/9ohWHheuMHmzSkVKE2gn/PHMgdodtv1hcGEeR80SfSD8McqFXRlpcOlhCYHfRn8zauZYAofPfnz96iBGVp2B+HS4olvUyADpc63jzhPIw/wy/GTazsDYY/Gt7eAPQpmXL6c+cI4A28D5cS2mnBAKBymm6KLBDM9Nrapk66YPxNxTKeK89VsFmBNq8yqw3gWPlq6l+i1VlkTBhD5i/bGMwJpW72Bq9wkE2xJrMWuhm9QK0WrlL+3QzU+URmyyKCbIQ8iCfSsoIMkB3ZOqZD12TUGewDgtMfiGVBKdEz4hv7VfwB5UriN9c4tSiIb6Nq4nCYbIk7e9tC6JSkTa1a32LLCfgM0QqOU89wjK2wc7s/4xjZPK2aRvNXUwzUrfEH0ysSQPEchAbHXq4RuSnoF/dH5h3BYWnHUprSny3BBMBrym6OIewE4EuPTpMZ5Tjld69i3/3Y0FijHiIv1wywbeV79yLr3PQAhR7aQ54g9FX5XutX100J7UDbkuont2jdWdl6+lLbTNUFnVrCHqNEmTW9ArcLquVp+A1cG+4P21nYEd1f4lfDfKhI/Uauc9ts4CClarJ/Wt183amVP7NrvmitdYVejg+/ECBskGOqa+85xWCcA9rSDuVktDmgA4qm01G5ANUbm3qP8c0RnUK6Y7NIoAWtV2LHK9XB4VTQd8p/+nxMNcUS/la2fKwdpTaGf+c11FXsk3r7V2fd3QHxXtIL21z44cF6zgOvPNA08Du+w5topWhcnkN3l5M4jCmsWsZH2mBAUblO0nvTbZl5ARbnJ58c7cho+0MSN9McrUnBCsJ+4hWRCNgGqlqLcMVQ+C+fNrppXfRR3s6KS8dMrVnlR8pm21S0McR+xg/rbPAJpWrDC/rlWY1dKRa/C/9ciUGxGqpn/yyQTMQaWgPuUORRgW6XagrtRYyR4VLGdssExDDJMvpSs1SQSdke6n+DYLgw7Ao7+lvBHFgV5R/iA89E7AThVvoDlgSwWa1q3gK3dOlV1X9f40KQ0IwlrTPKX/ttyFnlTo4X4ny4DbB6ggvDNdQtudsf/18XGNw1vErCf7ZIsHnBY78HQyGJcPn6skvzUMANWJ9jypP3TKwt5T/CI88t2EHgB9N/ixy8McUivxbXEM3AHNdKKyvnHNB1hEKua/ZY8DXNK88bxx34AZVnph+fbUnoeMOS9mvGYMxR/SqbY5dg0QXFQr4z8zXQZc0b1jvWhHTAjTE/7gfnBPVBoU6vW8NhhAH1Jt5y+gH9ZKVSultakWXlwb0nu2PPFcCh7VLuQrMcuCmhG6JH6jTQMZwKo95e5VhAFaQz4pv7Vfxx3QriP5IErCW5M/p35z2kadVTT4dCjLCsPIky6k7DIOhFlWrXB9t41QmZR9IHzxzIHaHbg85jQyTNMOGG5nfrQNxJoDKOE888nHntQ7ZX9lSMUEnPD+OjumyNYIw/px7LbNwJnAaeQ9IKK3S0d7Me333ZtUTnTxtC55GtQOhKrm+zaNE47A5GP7M1+F2xPooaizl5yBHeqpZnt3CtWZ1q7n/7UKEMtHaiL+8plXi4flJD/txEqVUJFroz80yIZcFy5mrOAYwJzR6uFztU/CEBR4MDUsB0nMSgX4J3k3zQafFuzoe3TNTZiAPLc8YBsXjcO+P+eoFYHHktDqobf1H1IOlv83LKDc0RuQbWR4dUhGm1elKnSvy0tEyAU8J/9zzMbYhP2w+nWIQoqEvaO788TF3Q1x/mYyohhQFx39Ny90SsQQlmjgv7SJw9xRrS17Zd4WDIWntTJp4t7Wj4Us4z06yMTb0C1muHNOgdASKSdt5h4VRw9x5Ge8sw/Un5RrZbv1yMJIUCxgqLbMRJ5S6iH55YWYQU5sKOW55g3GGZWoJf43CkPdUzqwunQME1oQbCL6PZXcQNFCrqQ/ZI7H3FbrJnjySVBa0nijvfaKVx5WrafmKdZdmhmQuKZ9sA1DWFd9pT6xC8LdQDk3PXOPwxlVrv0n7V2CB5ST6iT9cQPE2pCmIjyg2U9IEXzxbSeFFkgVt/4lbstIhRtXICT8cw9FjQL7qno2C5YKFC9g/mJOgQ6Itv118LFLhBsV7Oev94xGHRf4Zb61CdIeF2hkOzRYhMYf5D26u6bLBdmXrmR9Zg7EH5Kst/yyi0TOg/wy/zPKncQJOWBi+jNNlAsEpeb/95rTG5WsYPw23JUb0mwkPDJFnIeM+S+k+eYJhdoH72e8NgvBCFNo47xnjsDPEj1ke65UHtXVk+4jerWdgR3U6zW+N9hEX5UtoTnlCQSf1CsjpO3HjUoKF60kfbTPhx3f6Se+dEyXTx5s9znwikbdkeT8tHqFQAFeA/pwrScfQJxWJiI8oNlPSBM78SgzHlCIBaU98HnaTpLNxr+1PSOYlVmAPjDrZ0iUzgTpNyui3lAfmeDvYeXn3lOOlbnwLLCa0UzAOOFrpZvGCoN79Cr0XNKWyOEoKammSZJIhugyqSaelNoEPHS9pd8XDgPuNiljyohRHKbxo6qknUCIQX93rrSYFwsUefSoIR8EDwM5IW6iBQ/UjP1+tbygWNUPB22yaacPFk4HerA7I9kQGwQ7cC29FchRwla4tS6nnQULgL1hqOdY009QvPYs8R8RSsZ4J7H4x1nNjIZ7tr2h2BSYgrg06CDJU42D7jKpo9wS3ET6ruD5AdGRjlG6cK7wGlBOhrziLCRchY0GfzYr9h4RS9KgaPS+2YuSjIVosConX5acgD8zPGPd0BVEvaI5Nk5A3Q3x/mYyohhQFZbuJW/3jEYdF/hjfDVJ0h7TKyf/dk7Whk91bf078liG3dYpN/z1jJReEmk3+nWIBtmDbqA48d6ehwj0sSO8sQ+F2RVsYa41zwDdE+rlayKI1h2Hrqa98hVdjkz5vDZ5tcxWyEL8NS0wSUPSFu1wLLldgktHfiSq+ARPFVAG+/P6IJkUjMQvMelgTFRLATuyvqFeVF5BfXYq/8Scnx6V6OW88I5EHwa7NPDzyRfYkOx0rTCMgw1QLv1mPBWCg47RLGE85A8E2tdosKj3HMdIFuxgf/fLDxmGIyxlLgnZ0o6Gv7U4NY8MXJC7tvanSJTMBOk3aSLeUB+Z4u9h5SdeT80ELOI7945GHBYqI7xhHhKLAT+3OrUMREFc8Pj7ebXYgx9FreQstkiUWBUr5zu1iETcQH8iPvGendTMtiFnrvDLFJwX6qAtpQsQHoDrIn32j0RRFjrz6DeWXBdZffo16DIOxhZW6HarOpuBTMM65K4iXZBPk3n0bemAyZVCAi/0KufJkAqEPTU9Z5yTG8W+srDmG8ZcUWum5iyRH5rZBn42sbeNV9mWbSd6YE1Hm1Hu977yzpJJQzos9OxFwkFdVaw0vfeO1JsXrTM8cA4AyJEsZvmz2kBal+W4JG6IWoaZEy3hOfeIBxlH+6crcRkEWdLpo754DFAIHTa/oPB2C0LfUXsgPrAKxl/AfHQvYpgGHdahJj6l3ghVCOApqn7y3JKMGv83ffAJh1tT6CL780mXC4PiIHw23pyGjSXgoPtx3ZQaxyk0OvZJB5iRJaCoJJ8EGJf5MeymBoxAD6qg5/xmmgtMlvgyLvBfVIjYurA7cYkAX1HtJbzuV0yTQZpupHzkmdALB3px7HAJAdrBq2GvoV0XEdatJ+bsVVlKCpIrdj82TIQdkH2hunIJhdjRuiX4I01BzVvu+SQuBlGFzdZ+oH5xS0RfX+1zruDOwlhBezGr5BrBWtU//eD9X4RWWYK4NvgjmFaSx3uhPnPKgNmX6CE88d3WDgZ3fXXx8soCThFt4O/wT0YZQy1jr/HYgpxQLmQ7MdiFRhzga6kxNQ0HX9UtY2y2TgVLEKuiurGaBB7WfyL8IItcxo334GOu8s2UltRrZHwmHMRLVr9le3dLBdoda3XuJhSfBN69fzZrpoiH352tou0ixdDZQ7wz/iMZk9BBfeH4qZfcRlFXrKN9pBsUlBcvdb0wjUTZgathr6FfVxEVLCZnvNWfmhmXqbY5t41X35RuJT/gScQdAKpkviNblktArn3gLtESkhmDqPQ5d8qAHtTmIijm30PbFy7hvvVLAI4StPhg7gqZ0s2Gv7U4NY8MXJC7tvanTZSPBOmnayadz82dNboh8jLNQNsW7mevYh6JXlJ4Yn+wmIHcFHtmOjMYhsYN5D46u+bLxl8FqSQstAzHXwBqZr0jGoDOFb+mvrXKHUWGdPG0LnLNgZzQqmb/cFrHGRTrInshW5DLxDrhevUf3cDdf6R2fKIZVtiT+LKtOxgQ2RHto7p0DUZdUa7wKD0cHEETwrq0quSPhF7Er+Z/8ltQX5Ipsjq3Chce1Clk4WnVWUkeU+rlP6WNx5kXfaY+IEgX0tDup38jToAcleo893ySjlGOUa9kOTZOhRWV6Oe4NU2EGcK5Nbf2SgZIlnX4JukZCsJZxinmOTWNgE4EYqI99pmDW4eoIX5iTkLdDPAsJvL2T5CKBzi0OvdeEY/FOGO+YYjSG5Rv9zq0CwOWnPV9ufimysMYRa/iPyYNxxjVK+LqIIcFnENs539xyg2HTnZgcr3zSsXNl+xl7jGNB4hQrqI9ogqGy1IoZCi1ldgBHegr5jr1TMaME++mfXUYEF2V6+B4J49HjxPvJT/9l5/GVBCqML5xnZAMQD21tjCYS58Uq2K+8ZtFX0VtpWZuBBjbHhep9jl0zUUYRiinqzWJBZhSuiK/Mh8HnRQv/6cpUQBRDtrttLb0S0RcBalhOTTOkZ1Sa3U7JwtFHsWlvyesmQ9GnBdupnlzDcVd1/sgO/bZgMoXLuM6Ik0Fjow3OWFiIooDThUv4b6kjsXYkeywf7SYhx2Ue2a+9osDlYk1eXhqswnEXVetZuy2TgVLFWpmqbQLQ1gDauM58d6cBo824GOu8s2UnBCsJ+413EYYEOzg6yIChxoHLuQ5dNFZxUl5K6U58tyGH9L8ov3yGwWaValiqjXJ01rQbyB8vgTUxZXQfvTqIF2GWwSuZv+wiZBa06nyPDdIxknFYuO1rtRcyRoXqeWst8+X0JZv4LgxDhfdUumnfGNEgZjR7f0lqIZRhc3Wfqb8pJlUF4C88Cj1TYSbk38zq/6JgBwGtXyg7w3ag5sXLeEsNAmEHND7ILgzC0RKhL2g/XaIVMpZIXRhcHLeVg6VLmF8dY5AnhDr4DzhG5KfVisleTlIwgCGtS1vqjYb0gjFPzd984/FWlPoprWwzoKXUn+07fHdydDcpvGg/bSORFiYL6A7P81TjsDssuynHxYL1CgnufWX3sfOKDowaDQOxF4Hf7a/9w8AGJL5Niq1j0KdAv5wPmlVVYCSkmvi/fcdEo9e5zUvY4iEnl1t4r91TkZblqwg7+3Ei0mQ3/sud+bYEgwFPSS/8cSCmRBqYrxyjMbbHa/7ofyDUYjdVS9nOLfLRt9RfGD54E7B3ZJ/pXj2GkWbUjE9oOnKyQfa1a11v3aJhlyULiAodkpEChasZ71zjsDbjPXsJPF3jpCbEumleySOQR0DKyA9sg2CXdaqJirmWAbFTDV5/Dr2S4dU1qkvP7ZPxxcQLOLz8Y7XC52/oq4k240LnyViIPwxzQbfl+wlsrTMB9uT/3coOA3E2UG6ZbjyV1gUDmxp5nnyjcSMFmgl/uRfUFkXqWKqMcxDG4Joov2uhNzG0VZs8L51TcZcRK5mPWMIAZ+T6zGvJhvFWRFo5mCgVV2d2VV4MKw/jkYegL2l+PUM19pVaab5t6+6YwCufeAu0REHX5QvdL30jAHbBalg6HDOkZ1WreA+dknVW1c0LOHvy0mHiJMupPpnz4ZbxGlj6HLLgcoSbWf+cE6F2kznbLbht8wJXxCpNKlkBkEZUWijfqGd0AvHeWYoJliGxUwxeXl6cJgVDBTppb23TgSaWazkPPSO1wudqfL5s0vZBA1/oDIoYA8HXUd7sC6mnMcaE+WgvGKZC8vWPjHr8oCJ1J75q7KsJUiQiUd/trygH5McQvxwKScMFwuBKXWo/QfMhMVGPaSrYJ0XD1W6cS83HRQPQrgjK+GYAw8BuDW1LcBJSl6DvfavpQ0TiAVpsG+g21dYhP60+Sdb0s5AL6nwf1HVF85DvqWp4JyAigB88CjxW5UL1juzK+QaxEzCJvjwO5mZllmCeDb4I5jWjoTqNCzkjZTOxz4z/iYZ09qZ4ey24bOalA1QufFvZ56EiAe7JGukWBEPFD8zqTFc0NUf5LztbiWMkoiFPzd9olkXHwT8N2qgCxPJgCs26aAdjQXYYXJmqmXel40VO7AtcZpWiMN/YKzmnMENQvr2aDeByFdJ/zz2a6aNkciEqLBp5NgQ2UO9M/4h2ZPMAux06j7QylEBgb5hqmAewAmB/ras8hwUzJW+9+86WFebE2ylpe9UWNtZVXgwrCOfF8jCvrRuJBhHmhG6MmjjTkIdkr694OgUgUYO1avm/XVc1JvX6WEocU2AGRNrJHjyGkMZ1vE4N71OWYAIEu9g+LcNzFyE/bD5dAlTzgI9sG+2TwMUzLAss3/iD9SLh+mwaiQdFR1HPfM75Z3SjIWqcy/mDJKQnGcteC6jW8IIgXy07DcZkchUfHGpI5qGiQb8ZmklHhLX3LSnJr3wzYTYlmwnLqMcy0hUquH9s0zEWNI6ZPtyBYnQm7kppL2yjcFPB+hnfjFbBVuH7KK7Z47GnJMp8L1sBNxV0xFvJHw1zcUMxKvnvjPKUF3Sa6M7ZR/STkb4IfaqBJka39JoZ3b0nJFMFy5kqGQcV0qALiX+uQ4GjcYgbSX4QdJGigV+t601G5CNUbl3KONfQIzGPOEvoRrWSBeh6Pdp3dzWS4atsegkiJIJBPgw+WOdk94DuHPsIsxUyp7w6DEhoZ5BikC+4CvhnpaM0jw0bLWclE8GO+YuIVvCkdhkrum7opyVWIH4N2+mjJAPAyxzreAZFxwHOzE5ZVjNF9y09XattJgQDQc/ZaphnwcORH9yqDMb0QgTPHEoOcaMRUvtKaa7NkmH39R8MK0/iIEIVOvjO2eMgJuCbCD+b4TfxEEXrOHuNQ5BW0StoP8ziQTbArin/fAJVxmW6famaRecnYqWqycssI4GjJXopnp02EcZ1GjHBQ0L0l2TbTilr5DF0Q5X/SJtMMwB2pVtKXlg2VEZke92byLa1kgSt/9ubM3aEFZGrbHp5IiSCUT4MPljnFPeA7hz8GFdwdiJt/xmcXeMg12EOzSrYBoVmVNppK/xSMFexSsku2VeloBNt7jpOLULx0+FqOQsopnQyxCoIzt0WgJcV+5yeHDPXEWNJnGl7fZegF5Ra2R/f81TjsDu4nhhW9MLxDrhevUf3cDdf6R2eaJaltgD+Hay51uBHlPqoPm3yAEc0f32LiCW3VXQ1+1wvnBPRV7ErCT44wyDnJDtoD32ipcfV2jjta3UW4ka1Wm2OHeNV9iSrOC/8QlX39Hu9C20HASN1G144GzUi0OORj6m/jEOgBuX7Sbu9E6FHFHsNm9iWtZIErf/bmzN2hBWRqixqWSIwgmAO7No892VyVMpN2tiwhOODPL4JvFxDoWcV240qWQDB50XqTB6McxSH9aoojh0DBaQmKQ4O3+02JIJhaxmebdJFFlVe/d+44zXGdCqZv2xxNyUWqVjYTvxyoEf1WoyOjTIx9uT/LWsYpyVn1Vp7zmyRQpK3W0+sivySJGIx2P1LTUNBFtXqiD/Nc7Az4T97Lov0VxA0EKtZf10DMCbBKrgvDeNUF+QaOB8JQoCmxHu9q8sl5iZXhC7NrvmitdYVejg+/ECBskGOqX+tk5G2NLv+HJoFIWGXRM9cKiknNQaF+/peXSfVxZCq7EuZE4BTIJlM7c9SEyC25ZvJfk1j0WNAvuoO3TZlA5DPSa+dswQm431PeSwIZ7A3ZW9oT313gUflThlf7NJxs+UqSb/McnCVY83vv9pJk/VGkUo5DnyjUURUXjxaTLJgpxX6qA8NVgZhYixIuEtpJqUDoSr5v2/zUfIxuExPKYbFl/TPnGoOcaMRUvtKaa7NkmH39R8MK0g31TIVaowsfdIAJ+TKfC+7hXMEUVG/uL9pIbEW1RsNiz0W0aPVWtnezXKDVtF/jYkrxTOjQ9Ge7a4t8+NnZL9MvXgyVPMQ+4zqaPAUU3R6Lmn7FZBR5yTbbQrJIXG2sWso3zxX8BY1671LSMZ0QiVt/ngrI3ahRkGKKD4tpyGXpSo4nu02YEZ0z0jLzKNBFxdtX5m8jPP0JxXPbBpotgWjFKoJO/yicbbRS5lOjbYg4eNpDk8OvPJxV3WKTf4dA5Bn8P44Kq2WoNe1iuivDrPjRJctOLibaSbFA6Eq+b9v81HyMbhMTmmGpZfQz819+WFHYIJ6irlePMOxl+Heja15EkDmZMrofp2nQFc0Wxkbq3UX8CUArp16iSOhlrQL2FvYwyDj9Ptsj91SMSZkHikpm/VDcwOALs2u+aK11hV6OD78QIGyQY6pr7znFZIAD2tIO5WS0OaADiqbTUb0c1RuHeo419AjId84S9j2soLhjT64C7JSQadlG9mLKFcEomCeyE78s0C21N9Ivz23VQK2ST85bXwShOOFO4lL/UNwNjDLGT9tAjHHsUrp363jFaAjvR46Tp1DcUdha+kOaYNBQsR66K6MZmXGkBp8vmzS9kEDX+gMihgDwddR3twLqacxxoT5aC8YpkLy9Y+8evygYgUnvmrsmwlSJHIx3+2vKDfkxxDv/ApJwwXy4EpdCr9B8yExYY9pKqgXQtMxC9juHAIA9+UquH8JZ3XjsE8NqVskN8dypSrNjd1SQQcF2k3azOLxomUa2Q4I0zHGECu/iX8AVVWztLttLb0S0RcBrxm+jVN0ZsR7CRrdEgBnFT2PTe9TlmACBLvYPi3DcxchP2w+XQJU85CvbBvtk8DFMywLLN/4g/UywfpsCtkAVaM0m5kfPHLAlqXaKSq49gPwA2wu6k6doxEzJBsYyyzzMYa0mkm6bDJho0Wb2O8sc+LFNihtbK78M/ATgSot7jlCIDdFO8g8vMfE4vWKaWr4sHMVx1tKOVy9whVCpk8JyngGERMA3kzqraZVwxWeTRuIsfMhJcWreD9tMiGXBc+syz7yASdAb22bGEeVxhWq6ehfNEf2EqD/DBsto5C2BdpdH4ySALJlagm7TfOQ58Ua7zgfBEDAVsUfiH+NQ6ADhCuYmhzigIZ1r+m+ucfUQtA4690qoZZllmXbCE+do0NndDvoD11jAHKgT2ve7AIwNuM5PzltfBKEJrRreC65I5EXBFr8H51C0FPgXtmf/QMANWGdH58evJO1QyRb/f5tAzUXVEoI2myzteZEyunbXNPDYHONLEhO7POhdkHv+1+cM2CXPDX3/xiDwbdRy9lOnfRTMWPqO/iefLchl+U6vY998oQVVeq5Hh0HQeaEalkv+yE2QOVEO1hbjTIlBrWr3W4tgzDnRD7MjJ3CgSKUGqn9a0RXkkfVqx2PXfJhp8GLfR/8QiEGhG6MqljTUdNUOp/Za0FwwPaQK50ufFOgFsX76CrYE+CGYIrZzonDkHZ0nF9pT3PS8ILBiGnvWfIRl7VOyV6dYoBShWtZ3szDsHfnbE+YPMimNOOAPk0P7cPFYmG+/By84jHD5dvty7hHBaAjLX5KiqiXJAMlO+i+DRMwIsQK+bpsQnC2YNv4jmySk2BzjWkMp5IsQReUWzlrjYPhghQ7rG5McrGmneSWiizV56HDLkvpPnwXIacUbykfiRKhNuUbLC59h0CGpMp5v4uVdpWQR+s4e43SEeekA6dgjfYQ9+S6fI7cAsBWxR4puYtxBjbG8bsJ3hwnAQdBiimemBLRZoR+iJ9d58G3BStveQtVNISmhN+Jf30zdSdF+/iaHSNwl1W/6A5dlpGm5e0+HQtCU5EOC4S4Ww0CUWc0PsgO/bZhZgW/SU89w7BX8kk/OW18G54oFB9of32ysdaALhtPHCJxo+db+I4NYuH1ZmmKatot9rWH1Q8Iv63XYkRwGGu9bwaA5xX6+G+8M2Nhcxw4XK9tcrBjZSutL51TIZc0Crg66IPxppHISHoupadh4zobiM69s5Vmdeodjl2SMWbx+njOfKPAhuCbqV9LNB8ve9WfuK994yGXFV9tbFxCRBbFOymPLdKA4pRbCVhrxDcmAqT63Y5cQ5C3cYopnpgScQc1DonfXeNxo1Tbzw3fJKSBE5S7zQrJIZRzoa85jo1TMDIBL8ueTPOlVTT9//nLY2M1txXb6a458zWHVQv4qjk2QMYU2g3K+bYyNoM9KyzYbeMgdqQfTcvdE0F3hBkYDt0gsMPA7vn6SFe1hacdXh7e7eLBt3ZrGN5vEyUzYDpNK3kWpSNkSxmfTBLkYSIsOtjrmYeh87AOrQtJQ9BWpEs4/qxzEQLwbrmOfeX2Yddejoku/IMxVkHeja/tgrCSMT5IH72BIYckqhi/W4ESpVdHj5zrrRJRZMR7qV8NgkBnBUu6H6lndeWWfsu7f+ACUmJhmhi/TlJR1xWaKU684zBlJHsIq2l34gcUe04pqkXgEZO0Oql7bALR13ULSIocAxAiJKsYHj2GkBbRrV4ZWzISQPa1m+hbDdMwtzVeyO758yCm0et4Ly3TAabnbc9tfNxC8HalO1hPbdNgUzAOON9s0nBHdcopPt5ycbBTzetb6o9icce0O9xbLLORxpQ66b/4ImG3FJr8n0wTlzACOXkIW7wzZSeUexl+pU0fVyAbKH68Q8G3UQ6YLq01V7UD636pXtzHIecU222P/fPwhlWuaDqNg1AHVFrMy4+hF5GlRLuJbK1zcDcFz6zLPkKAZ3HOKJvtcsD2IVtZuF80N4aG4bq5ay13Abd1my0fvOLB5owEhn540yCHhH9raSvlNEA28CtZPvkDEdbBaziaHRMBVxQbyY6Jw9GiJd0+fQvjBqGWNbudiyk3AdYFiohO/cIyV6UaGd74tvOWF0wP+C1sk+K3wQ7NL73TtbIBrjzb3WKwZXUL7es+5gHkdlnee1spluWnYH5tLiiWFTIAOlzrCPOE8hD/DL8ZNsOwNhh8bGucZpRDtA7cO6mnMIMBfylrOcfFgvWPjDr8oHJVIK6Oie+sg+F35eppH5325bI36lge3OIAh4CbqMuucGMD1FRK6D6st4UEtavdbyxCQCdAa1ie2ULFxkVKuWlLxIN3BiWrbY89gjCHdKs5WigzxTfQC7keHfPwxcRvis0bRYB0cpE/retMA2HFFSos67+n0CMBnzhL2Oa1kgXoSi3ad0fFlfFPCT6M8+GXhQuIju0WRYKmq8iLzPIAx/JNL819PLKEJ3XPbCqJIWGWdJrIP61GxIW1i+jOzBKloFPNzzpP7TJ1h7Rbye/Nx2GHhS4YzywyUOZwP8ofDQengWIN+BnbvVPRxiELed9dNxG2hVt8bqzSxUeV2rmefOGDENe7/oiO3NIBV1drbarJMlD3VatJTh2yNXbEynkfW4HiBFBgb5kvHcHxRsEOKts9xxUzJUstiqlmFeeQXw14ejACUmVxfgnerGPB58WaKY489jRSR1oZL5zHwNfEb64pu1FxcLdUavm/XYOgE4UL6eodU3AyJOq5rozigZLBri+5X3MCsZbl2m1ufaPAw2WaOM5J8xC3xW9Jn0zHUMfybb9YCKiCZOYxCln+rAOxNYSOPbvc8sHHtGu5XswngKEyHD+Oqni3VaPhSglvzxMgIuG5rd9pJ/U2Vd7N23/3Y0FijHiIv1wywbeV79yLrlJR50QLHG8MkwEy1UoJii21R8BSPkq9vs1yYfc1rynvnDbAloTOaD/dAgj5ywpsLtvlpjHF0E+Z+0yXQDcEeqlfTlJUMlBKaH/Zl/SSsZ4IqfvXlzdygBmdr2hGVSYgni06CDJU0zD7jPoY8BRTdHouafsVkFHnJNttCskgsafRa3hfPMveabW/6b+tJpFGZM0+GE9zcrAnEYpp7xy3IZeBGjlPXMLwZtHqeI7t88AX920PiSx8EoQmtXupz6wCtWc1XhhPLHKwQ+VaOYqcEqGwJz3vik+toyHWBF8Jz91TNReE7hi+7HaBFyS7WK8Ix4a18rlZeF7tA7F19U/ci60j4PLBDtxK6KLh1jda2GoIBtMRRm9ueLtYtwKzwdt4Dm3S0PYEuvjeacbk9IQbDC9rNXdxJWCrWD9dclUGtavdb+2y8EbQatjr6BdVMwDeKbhfN9fnd5G4fWsuclFn5Ut4P1gS4ZJlagm7T9MxphApXwlblUAUQ5X4XetNQ6EGpftIrPwC0UY1y3guiec1dWUtOznLIgLR5wGLqX458xGWVa7NS5kH9aKEu6ifnbdS9zJcCwsoqKChdxXrqR7ct4GXcMtYn6hhIHbUDts+/TKxkTfZDD7O+bLB1lRbya5swzAyxSoIb1gi8Re0m+kPCCLnlTFduXmv7WMF42R7eduMU+AGUBq47niC0AbFG5hq6aWX1QEbajn+PBckQnH5yX4NQhA2RN6MLH0HRcKQmfg/SjUmIOCAq+mvnRIhxmEquT58kvQWhDp4PtlCEdfVCw1tagWHIkeVSunLLeNQ0yW7eC549hMWlAp5rtjTUHNWG75J+5RAgPO063nf3VO1J5QvGNocUwBXdFu5r5kmkhal+W8JiyJyFbdVmh1v3eNh02WKLB9dc0B20ep4j/xjsGaXbR6dfFxDQWcFek0PzdNQZwQrjNv/IwB2pcoZXn0G5aFz3Ut+Xm12IMelek3/vMdhB/SqSbptUpDTRatIzhyj9kUyTfgcr2wzEedF+n0vnYIhtkU7qCrIgXAC1YoJGumlR2EzaxuZ6i0DcEMFG3iP7UO0FSS7SX6dB0BX1N9Zb7vVZ+V0xPqcLs0zQcekb4nv7BJE8/cqqNvtY4BWxH4o2XoBB2cCparJfm3jUNMlmylf7EMgwqAqmQ8I0oAXACv+6Ws0IQBWkCsYG2/TYBaxaAmejNMwdwUTx0FM9pG2tf1fbQli0mCGMU8pDi0D9YYVmjjKHRKRZgV7qKvME0Bjo01vWZhMI+A2pW9p/xkiwedAyxju3SIwQwFJ6I+8AjFFY70fOk+N4jHDJCuJ7mmCIZaQG2l+/RIwc0Wr2atdEqeRo80oDGu8MrGXNU/7Tx2DYNbQGojuPcfgBiHK2aottYd1Agpbnb9tc+EjBLvdjw3iANbkjmluDbdB1zW6GD9vgTWBIEWqmN+tM0HGYSrJ7+2SYJawa2gP/AbRRsFbWbhfNYcmh6UqyfvJYEDX1Mvp3lzyRfZ1K4m/XfL0l7Ta3+lqJSRAN1Aqya85AuB31FpYXuzzEHa1q72q31L1VrTpb7kbkgJh5xGL2B/togC/SxVcHl2jIDYVKnzfrGJ0JuPtawk83ZLwt0XrOC5p54N2NYqILzw2JaJhSimqnBKh9WBvu3w87rEFhgU6GK+8ozAixVqZqmxiENYESwhfDQI/TzycTEi+7WMB1kWayT7N8+Ai8Dosr5ijcQLwbrs7SYGjEEPrCmnqCCcCJ4WvKP89QnQXVXp5aoyTUePEy7lv+kVnRXUF2ygf2QelJxW6uCoJ9zV15Up4m8jm8ObEarlp+2XnRhKBfgm/7XORJCWaSFxcVjRSRB5c6nj3BLcFSz8pa+VAE6elCsu/KSZVB9G+Dao419D29Yv5f57CgHdnPSscr1KWdLNBr+1PzWOR16WKSO7ttkWCpTsYn13DhANnTa/YfFyS9AIhC+mfjaelozT7KH2dMsC2pdopKrj2AoNXGctef53RENcFWxi/ffOQN1aKXdvIAaPTp/jMSll3g6UTPEgrnuwDsTYlW4nerPBQl5Vf3coPw2ES1Vp4Hn3UR6BC7kpZ2iyjcFZFCgnfKRLRJyWrKRqNcnTWpMp4v8v1Z0WwRZopHs1zsDP1O2krHfJBNpT6GN7ZQsDmwVsJ+Fp19lYW4X4pn80nARfUq7kOCBLg9jUKmK/cM7SWZWu+KGoxcNGTtBt5zw2S0ffVLzwKPAPAVnWKqV79AsNG5O//6Atic+K2NKpr/0zHBCTROhzLCGZD8kHLiE98w5C3I53PSlwcsoDXYQ7NLS1zwfZEH7we3DMRxxRqiPqdQwH1Yh0eXhppsgDWYWvpDw1zIILEKukvbDOhtwDaiB/NF6eR01l5OD78p4Bn5V/4L5xjQeIVO6he3aOgcjHuXX69dGchMjlq+a8dc8VCodmpHx2XZBbFCwh/ueIgxyQKaKurdddFdQQr7C6tcxGWxGvYSxxTJBaFSthvmULB5mQLbagbtVZWEqTaOU59cyE3cYtZD/yjJfZ1Ct0LaBfgxjS77znbNSIxh0V6iBtIoECTpFvpnzwjovZgrk1unTKlgzDJS/0qctJDJmS/DMy502SSAcvNG0nWpAbA/iwOyZYUA2dNehwYnaa1U6HvSUroR1BiEf4829wnNeM0T9zquZYB5HZZ3ntLyZH1QwU6iP/tk4EHhIrpGkmGozOR3o2ayCNXhTYYTEpPTUPR90Va3S8cVxCm5Ns4n1zTpUb0XpuK+KAiJAd6uk2/bQN1YiCqaQuJMxTXodtY39zDcIVU332LiyXHNaFR75zrrCPx5WVqvUq/djBS4S75iugW9QK1HzztujACEmJhmmyaabIE8lGvrT6JB1UnYS8Ny4jzhYIQ+qp8PyG0YOKhb1gqeCfV46UuDYrNFvXyB18tboxDkZY1TX55m4KmhBIGy6k7DRJxV0VL6SofJrUjwP5M3oxnUvN2aHocSEwjoGOFCzlfGSPx9nSa/B8NM2SHxN7c65lQwVADbd9eH4l2IefUTwkObQMwMsTK6J49FmXGkBp8vmzS9kEDX+gMihgDwddR3twrqacxxoT5aC8YpkLy9Y+8WvygclUnvmrsmylSJHIx3+2vKDfExxDvTA1ZJ2CGRZuYP0t0d5GEoI4cDM2jNQe127nfTYYRBqSbaN7ZQAUTkB88jWvF43NTMbjJfk0z0dd0r40/GNOl11Tb2M98gVDTcY+PKcsxpVUzkO+oL/3hYWaxTrt6PFbl8vWO7Nr5BrETMDm+PA4GZmWWYJ69vgj2ZaSx3uhPnPKgNmX6CE88d3WDgXk/OY1NN7BGpdu9B9MsQCeUnhsv7SNxp6VbQeCShiDRcgkOL3799uWHNYtN/81zQeaFjhjOfLLF5jRbWK/Yx4a18rlZeF7tA7F19U/ci60j4PLBDnxK6KLh1jda2GoIBtMRRm/OeLsoxwKzwdt4Dm3S0PYEuvjeacbk9PXbSQ7rNXMBZDS7KMuNQkH3ISudbywzEYMQS/xOWWPhN8R6Gfv7cSLSZjVbad4MA5GmUCppT+0i4RKxL53LiPLAB7a77l0epsRhorE/WA5oBtUDQUodywjC4WMhv8qaGeLA1yVtf9kaMtJRUgAvCi+NpyC3VDqYTvny4DbB61ge7MNAZjdtT5gcHEewpxX/bAq4NoWDNR7Zq91S0dbFeote2XeFgSPNO6tbqZblpiX7629st0S1cDpc62jzhHJw/wy/GTajsDaY/Gt7eAPQpmXL6c+cI4A28D5cTByS0fLQ35xqLTRTMDI62ml6LRPFZkV7fY5NQrCHJLo5Co1zpNUUingfL6E3EbUEK0l//adhlrQfib/tokQWtJ4pz20W0MYFCw2p6yVDdmb16s2OHXJhp2FvSMoNpjDGlXup3x5DhLLwC++ZD9B1BINwCom/j5OwE6DIrO5ZFrS3IZ69bQkGsQekra8p62MCMUbBro1MTXN1hlUr6E5NFmBWFIsZ68yHUMbzvR9YWExTUOYRKhmPrceB9lDKmA7IY2CXVRo9z93SdaGzzG8qqoxm4DMEW/iuDbMzhoA/vd78w8G2ZbtYzimCpzASPYiserlnpeNEC2nNHSIk47ev2WspxzBX0M+NfflhR2CCeoq5XjzDsZfh3o2sLZKUFjXrWHqM0gDGhAuoy6oVJjV1deupDs1zJQflW5n/+AYQBxQuKG8dYiGHAVtZ+YpxBjbHhUt5/6ljkLMk+/heSBBRBiAqmY4MguHnRQvuXd8kpIETlRt4fk0zo7fBTrzujPKwNwXreR+oY5EHBJ2f3d53NoVyBIu5jZ2yFaLGrukbGIaxB4DubPwYV3B2Im3/GZxd4yDXYQ7NLc0ysdMR3x0r/OIww+WKia/ZU2EhNz2eTo69UmVDJXvpuyzD4ULFOkmO/RPBtmDbiA8YI0eQdw3IqF7Ix6D0sc/Zb91CMFZEeRh/DaPwBkSqzXuJhiexV3t6mJ5908VndWpJ3lkS1Bb0qrgO3MdAJyRazC7b5WfldFCraN7td2GH5B+JT0yS9BbEe0jfqabThmUeKNhLxEciRuVLWWsvt9TyYJ5tH4zmEyKxL8z6eNPgxhVb/znfAGUkp6TLzSpIB/PHdAtIHjxC1KIkmwkK3IIRAiSt/2gvcrLB1rW7fW5809DHMRgcyxi3dQKFG6zf2JMQ15Pdbk2YT+Mwd2Epvdr4ZpRjFPoIz6hjAHa1qp3OjSIxMYc9/5pP7TJ1ggA6SXst45AyxA4ZvvxC4bZkiynbXBO2UYfpelyvjNLRxiVa3S7N4wGCFGsIPxiDwVble+lPDeRTMdMqWkiKLMOhdkH6aQ85E+BGZWtZbtzHQFfU31hfW4VjAVRUmwwuzdOV4/e6zW5s0yQW1DsZz/xjkZbRWtlNanWHIkOA+2kLLQIhB/GKKZ6YEiEHZb6JHyjSgBcALrooe4G0QLdUb4nPmQPB1oT/GF8oEtA2FHrJDo2GkTbUiW55iyZHhKcUz81tbQJwo2XKOX5MxmCmla9I/5zDtCaTfF9ZOEyzUGOEWzgvqSPxl/Se/B0MgnSHFS7Yjh0C9aATLDt+fryClYIwbj0KOJdhZjSK+YptYnXmBFucn3zTtiX3DAjIP4yngbZRComuGWJQRkAa2D5cEtAGhO6YLn1EIzHznkr43jyD0EcUu7lvGRJRUhSqiW4dJ0IH1btoq09md4EgROspHs2zocekCh1ubNMkFrSa6MvsAlHX0Vp4yToUljbGNVpdjl1yNfcFm1mqKDPFN9AKGatpd+LyIA9rSHuUMIDzkY+qX+2SwZYRa3nu7MfwciQLGArd8mAGxOxOrS+2YkEnFM48WiiRMKc1Du26PPNA1+W7qM8sowQDZ00PyWzccLA2pGn5S9iHoVPBz5w7OEJx53UKiS6tASGwQn+fOmsJknVSMP8tOw0TsBbUK1r+fQPDdwD+bL+I9qIVF8lYiD8Mc0G35fsJa6jHMEaEa3xK6KNxl9XaqBoIAUfhUzrb+WoJRwFWNZlI340jgIblHk2Kr3EE8wC7aR/IVGchRFXr6F98AvOXsQ4tTY6G8zXgvy0byYbx96U5GPlLBRY2FtVLCBxtMoCzAC9KXkxGEec1agm/rZNQp8VqO2kr5TRAN1Vr2V5NkrCzhZt8zpwC0CdUmska3dJxEiSdn1hKAlOB4iWaCTsN4hC3NCv4TlnzYQYVGmzejGdQN5J8b5hM3eMg12Eree+5ItBXQO7cPzzykNcl2lk+bREB8XIN/5prCZChF1Xurf5tAzUXhAo5PjgiENNFivjPGCPHkBcNKSj+nbeBF3Q7TS7N4wGCFPsITtzCdUelmgkurfUj1Se+ajlvLZMQJCWrOL+d9uWyNyo4bhyzlXPEaijP+kQDAQQV77hPHVIwJ6QfiC+c01QXhJ4pz20W0Le1qsndakUW4oKlm3jLLXcA13WbrR+8QoGG5Lppm02jMceUb65oakFxACfk/4gP/XNwY2FP3O5Nc2AmdGvZHKziYAckmUqausZjkUd0qxk9nbcEI0VaOCrI52QCQcpITy4DEROGzospOVmnYSKAr03L3WaUY8XPHXvYpgDC8E4Iy4gGBWVDeBp6n6inFaPhS0zqKVJkI6A+3d4pN4U2Qe6Mu5gD4nQ33H0dq5jnoWJwDygqyOc0AjRe7Wr9hrQy8Q65GzihtjRWLm5tnmiWJbYAjq2rqTKFAxErbVvpx4T3gY5c/q7gYyWwZO6tK1wm5DPR76kqCcbBEmFODEvNB8TCRF+8rU/xJzNToWssGrlHxddgnm3PyYdl1bDuqb7N0wCHtDrv+cvhVeSFVLtpe20z4Bc0Xxi+DIMUYyBuzU4tppFCJK2fqeo2QjFSJeu4D1nz8XeEWkkq+dO05zHKeC6ds2B1MykarVwMU4TygG9Ny9wjEYWEiyw6X9YAwuAOCMuYJgJ1px1e/05tosGWZfv5GwgnQ4YgG1l+/QPAc5SLWO/dZ6bxYxxZfK9c14EXdDtNLw0yMJIUm+laLPPx1jWa3V8c5Edh4wsKLVoMV+DTJMvY3k0ikoZR38wOzRN0AuGvfOuKZafj5AWfnYw5AyQiwfqMehjm1DexTxxe6FfF4lF6bIxf5AJzwoZu7a984gE3NWt4Xlzi9dPACbm+LIMklzTrX5gaMXEQR/R6rS995/G2pZv8zzzjAALgiwkfqcKh1jSMT2lPcrKxAiWbySsItjWHJUq5Pk2jVCYVD0p+nFLEw6BcfiksrNLwo4W6XQ/tY8E3UMpID8zmIFcVq5lKeXP1YNccP48fjYJzF2FOrd9tc1XD0Q49Ok0iEQXUmvy6/5eHJCYZqU2q+AdFByAe7f6IZoTi0Du9ezhS5FOR7l1+aLBz4AZv3o16DcY0c9T+DMtOxgQ2RHto7p0DUZdUa7wKD0cWlXTEu1hrSSMwZ6QKHW8s0yCj9Oo5u+2CIPfRWj2pq6RGNobxuxjODTPhhmUPaC5c8iGiZjvZnh3ihHN1/27dGjWBEYeEeRlrSKfRt2QrSe98g6EThYu4b+0ydYMgiUv9KnLSQyZkvwzMudIkgkHL6RsY1kPyQcsZXsxTQMeyLa/5mGkHkrbBK+keySNhNnSbPB98cyGHtaqJip3ScIE32S6qjxmTEXZ0SzmtvcdEsuRa6cq5B8XDgPrID76z5lUWrsxo6plnUCJAL93rrSY1gsUe3VoPVyVmhEuZnj1FdnGTiq6MGg7DoTME23mfLYIgZyH7GH+tt0GX1CsIy6t0cwNEtYt4fhkhQVcVb01ubEJBN6BqPI/NU/DmxZ4pmZvlVkJGVdpNjm3jVfZlem0erNLhB0AruK5sIyDnBQ+uKbsVlEA28Cr5f4xH8HaBjzkdyNfQJnSqyd6NoHFHBI1+eZoSFoQSBxvNbxnzYZe0HsluDNIwpnS6eIvN09Bzo33/OYzMU3QnRXt4b6wXgQcF+1hO2GNgB/Wu2I4dBiDRcn1eWk69UmWGZetd/hzCQUYka1l6bEKRJ4XvLJ3Mx6d1M42JDGu8YqCzZfsZe4wjkJIVa+kufafhhoXb+Q8ZpQcgMjobjb49Y2VmRXt9jlxT4Eb1iyiqjMPR55WvvCzr5WMBlNRL7C+9MlG2wSvp/9wCQFP0Cwh/OUORRsFbablL9VN2VmV+KK+8U1X3BB9sGik2EQYAKp3uTCNQdhArP407ZeEg87T7ec4tgsXjhFvsz1yTpGdkm8mOicPhRxGtvylLJkIxUiTLqTsMw3G3lfqMHq1igGKFGyzezFNAF/eJPEn8GKOA1uV6TQ8d0sEzFIpJL81CsKe0ftlf2PYgkTJdX5pOzXLRdgRfzf89Z2GH5Or9/0zScYOA26iPvRen8dcMOMj7vGKgs2XbCc7N4iQCFPupGiyzYVf06skaLVV3hQNqqu27aJchJ1WKCd88JsAHUfsortniACbAm8jLqcRnwOCgqSlrjfNwk/UL3W8IwxBG1Ap4vq2DRcblqtntanUXVobxukl+CWExBgVLOIrOMkEWIM6LH6jRMbZ0up94rwXhBKb0e0nuWQMAV2U6OfodU3B3YIqpzo1TtVdVLf4JuuZCMIIl+zn/7WPB82QriT5NEhFmAeo4X1xTBCcyKT/JjXzyhCcUb40uKeI1R4SOPbveB6SjIWuZX92SdYTHHk/+Gq3y0beRayhrLMPhQsVbOQ88UgXDgPsoDm1mslQWb2lo/6gGJQcF+qnPzXJQVuT76KoIR8F2FdoJjS20RnOTPm8NnhlWNHMhPwneDYKARvXKOy6cwgJHgL78D/+wEhVQgIso/o0zUET1OqgtjIY1s9S+/YppZhXmVcqZ+aulh4a24Z+Nr+2SddPhq/nPzAIgskGOqW/co0SzkAueWVlkIKCW9Lt5y0in0iShT9zuLSOTV3Sr2V+dkuGnBD//fS7WYaKSxogdugjHBUNFK/h9LKJAFpSrGK89ssNn8ux7LNhuI6EHxFt4L6kjEFMUGgiPHSIwFwUanQqccnChoy0/LgppsjFnYWopr/1yAUaAGikOvPLRBnWK6I4cd6YRok38SY8tEzUDoSs5vz0z0FaU6wgtDNPwdiUuvPoPZZZEp3peqd480+AjBQoNjlwS0Tah+rl/vKdA5zRLDC+6ITZB9BCqiD9dd2HXBfvZjljCASP0Osh+vTJVx/VLKVg6EQfmoqT6qdstc5DTwa+tPlzDEeZVaam/XeMwc3GPjemrdfXkpyRPib4pA7G3wWuY3x0ToILgiukeLMJRAiWNPgmbMhag9qXfKC4tAnH34Rr4700yJCalv0j+nbOwd+dtzi18/DNw59VvjSs5A9AHhIpI/8wwUacUG9j6uPGQFUIN/i9uneCxwwDPKb/dt7QDsD7d32yyY3cF7+086APidEfcfV3bmOehYnB/KCqYBzQCNF7tGv2G9HLxDrkbONG2NBY+bm2eaJZVtgDuDay51uBHlPqoPm3yAEc0f32LiCW3VXQEW4ibjbJVByU7yTscouEz9JsIz32iwOcBWmiI/zQnhrZ0js2NvCcBZhGOffvJRhEiZVoZrxgXwefFaytpLwBUQHO069k/KcfxN2UvGf9cAmFSJft4DlnD0dZxrU/Je+IWRZfxSp1OPQJwp1VIWFo4VkBmdd+d2vi3lAaj/d2ZPXiGE5Olbmw7LCaUczAOOFr5VvGC8A79Cr0XJJWyOCpqammSZIIRugz6GaelNoEfLS9pJ+XDgPuNmmjyonQ3LqyMj+2iged16+hvHZP047A4uO54gxEmtVqpCi3ll8AnetuduylmVAMFLyj//VKU8ha66HqNE6AWUJpo35vVZkV01E+5bw13YHfkC9nv7ZMgQ/T7HI/M1tCGFQ4o6EvEVwbCQZv9TplCMQZ0q1lMXFY0UkS6aK8d8qAHBV4OaWokQLBDYS7NC6ki8bdn+1n6ObBERyGOrZ/Mx5RyBnmrGVrzQmGmxZpp//0XBCNGWkhKHMJQNkW/SD+d8wEDo61vaDhOQuD3pXpNCtnHoLPVfjkvDTMAt7fanes5cmFRV+gK6mppkyEXx/tIywgg1TaBH40vaSe1w4D7jZrI8qJkVy6sjI/tooHndevobx2T9OOwOLjueIPRF/SKCT69lXZxV3qquW58tyEHlJt9j/xSkMch+njOyeOgI8RqGK/6RAPldwQr7C+9o3AnhbtpGxyC4CdAarm77aIggpWqyf1rxWN3BiXq/WsMt8BDBLuYT+wiQ2YgDy3PDCP0QlFvi60aBeCiN/UfrIzZI7Qiwbod21gwJKIE2mhOHdJxR2U9n90u1mBBR2ULuY9583FHNSuJPo3CcOKE2gjOXadQt0Jdr0koTeMwc4S7Oc890vVn1Fr4S/0ywEe0e+3ODBMVoVNsLj7ezSIRlmU/CM88ElUXhJoIumyzxeeUylx7ffBzpRNNKGmPLHPjx3Qq2T7N8nCSMb/bLqzX4Hbl2lkKLSV2BQNuSpnvDMOxB5XLOM85EtD2Ufr5b7njcFfVuyh+j2V38SVwq1jeycdjZwXrSZ5ow1CXoGoYD/xioZexvis4LzWWQkOxXyzbLbNQtgXaXR+8glGiZDppq0xChJZla774DwQA0ecwKsmvOQPR1/X7TAodY3D2FA/p3+nD0dZxrF8p2yZD0SZky61vHRNlhhVKWG6cxmUTkO9Ib7h3U2cjOT/5HCwzgHOFa5n+2SMQUxHO/WqYYvDWpGqI+pwiseE3+Q4vSqzzUXMkWkmuLLeFFYSaTf/8M6GjRFvZq1zDU2Az/AgZi7wzYWNlmr0urXOAJyD/+y6s1+GGhdrdXryRZnBzjkp572yjcFMFO9lvGRLQ9lH6iNqNssGXlHpov1uBN9Fl0KuJD3wSVQa1q91ujJLQ1wUeKE99ooUilhqpuC81xyZXxesdj92DVfYVe1munVYRBoAryW8Y0sBXRM9raRtUQNDn4CrJrzkCsAd0O2hKHWNwNwTf6X7M8iBiJbxPbQsik6D2tdttiw/nJKJQHhl+7TMkJrVrWf+8wnQnc31/XXwsUpQnxAr9Dt3TcbYgyylfDJJkhqXKiO7JUnDBMhybfq49wqDDJQv42y2XYCaUCykOiMaCt6SbmbtdA/cQY81pCD9Mx4RTZfudLs3jRMRUCxgefaMQF+HJqA4MlCch40obnb49Y2VlVHopT5wiUXZB+HluXRJx10TKeH6fZhdRBRRrqW8d04Az8A6MajgGEEblOrmPPRIwgpXKzal/NYdn5rSaaX58VwD35ZtZSszDQMcgK7i/3ZfABhDvr3nbQXEAJ6VviW48QmUn5XvYDygTAIIly2ka3YIAZ2U9r/laU9ahpxGKae9Z83FWZdo5jkzWhCQUr0nvTGIA5+dtH119HEKw5tVbGV+5IsGXVNuM+92x9EPFKskPrQAxYXId3kprDgOVp7UvLFsP4XQC4N44vv1iQbNhf+vf3HemESItKMhe7RPR93Xj1yAcVxAmhGt5Ki3jcHZEi6166YRHYcNrCvn8HUMx99b7OK4vgoEiMFncDrk2VfPnT5wOizX3EDQU6Li/b7MgM9CIPU9Zx0TG8W9MqylilNPxiyys7xHDVgOw3viKOHclMwXOfHodFwTCQO6pqlmXEZJBH4utG0BlBHaxPs0LqSO0MsG6HdtINzRGYa79n9jHpXLhjGo8H6NTpLMxr+1OCPY1VkQfzQo+JqQG1GpIH9xzQWczndss2G/jMHOFCjgvGSLxdiDLOI7M8sDz5Vo5ip3SdaATbe46T+1GIIZ0Lwm/3POFF/QK+b5MMvDToNiIHwgj55HCKXlo/4zSoWNlGxlrjeOB8hRb6fosoxG2YcqJLw31MzHznkq5fumCYeYlq32PjYKwl1TOrC/NYxTXJMopH2s0dkElYKr4r53D0DP1qxm72MIA97BqyHvscoHWUVtZuF81Jla2FerNay4jgaMly5nv6BMhpoUaeMtNkzBXECrv6W8EMWH29K9tDrnCRQcVLz1qPnHlQgBPyA5MglECAAlNXe9xAlF29ZoJj/3DlUNvNv062LdlIqEvaf+cU0Fn8y8PyWzccLA2pGn5TskGItM0/s0KyEH0Q8RqiQ6MEnHiY63t7g+Zl4IzBS4Mq/yGZILg3jm7aVZQ4lH/7Ft8ZoJ14gh9HIt4AoQiIdrYKoh3NAI1Hv0a/ZLkQ8HuXX8ooAPgIn9PvZ35RwE2hPvpn40DgIblHk2KrqPAxoCbyRupBffwVFBvuW8Nd2EWpcrNqx2ykOP0qnnL7cKA4pV6OZnfNScmB4VK2VssI/X2ZQs9HpzyYWaEetjLTLMxs1Vq3znaROSQx0V6rS4dU6GWsWsJihY/xXMhjw1MvVJxJjVpbkkaRkOhprXPKY/8s6EXhW4sHM3jQRaVK9zfTIMUJuPtawhc3NMxY4W7iZ69s5GjFNr4W/0ioNPkO/k+fSYggTP9Hj7fzebFpvGqvd+9x0Sy5ngMykjmoKfVmwjLeYeFsBcOeIj/XGPQBhWbyZejbIHyET78iwiDIdeU6shqCWFGEVO6W+nub7Phd5UoKZ5MUFBXId/LnVknYfeUW0lv+yY3kZbU6owKLpdBQvBfWGoZ5jTT1C8tyzxH1KKxngisbmHWZ0Ogng1LDGYE0/SqbBvYMcUyRHsI74zDIIYUu1+NHqFTAddAKxnLbENxc4XqSC5dM6AiJNv5flnDAQY0ias5a4NmoPZ1byj/XeIAs6EaCE4MkjESgG5cOrjHUNfHbE+JbQiiwDaxKimPrAPVgxFPDPqINiB3gU/M25m3FaHyCQrrSkim5YZV65nPqYPwIsRLme5dYkBzRatIjhgjJzUzjWl8S79jAXNlGxlf3aIkxlU76I6YgqHGhR59f/lk0xGTPm8NnE+WZUPB2mkeLdKUM7HZKK7Z43DG9C9Y309kd4EgRPupD0y3YScFOs1L2OMwRzR7aN+vchHWBYkpuEp3lzdygBmdrxm2FIMGX60/7ELR5yR6yu/cMVDWYA4M3RtAZQR2sS79C6kjtAKBuh3bKDc0RmGuzZ/Y16Vy4Y0qHC+jR7SiAU8Iagjn8KZgH/w9yTZAdwTriM8sghC3U4karV58soCTgD5sOwg2lWZkmvlb/SLUh/FK+T/cEuHwRz0eOk488xWH1BvprgWtbofwGzmvfXLQ1gAfya8MM2cxd8l5GE/8cqUnRfsZa41z8IIVa2kuqILhV9WbuGrJp/Z1A+t+qS7JgmHnUfoYz50idBc1qyl/rQek1IQbDC6LNUeQRQT6nC79MlUGhAt5j2jCADcFO2yPfAYVxoW6bamLxSeGBzG7aX/d1wFmYW9Iyg2mMWYgDy3NLsaUs5AK7/h7xSRlA5drCXtt8rGn1E8b/1wCkDYEmwn6+QawdnVtfnlbMHJhprVYKX4ssbHGUT9rrck2QQbVK1mfnNBQt0H9fj1Z7xeQYqBvuAr4B6WjNI89Wy1nJbPBjvmLuAbwpGZZK7pu6Jd1ViBufdz5R0FHRRrZ7owzwXe0P+07fjemYGMtuNibvRPRNkU7fS+doiAyFHtojm234neV2/kODbWHhQBLCliePfN1ZcS7bUtsYkCGJX5pXpzXQLdUewhrq5RXUFBEeykevbOBc/UbmF+t9vQUtOo5y+0iQOZBWrida6XjdUb0m2kLLXPhsyU7OU/NJhCG5Lu5XtjToGZwKz+IW1RBAFaVH20sLYOlJrQ6Gc7cg6FCJBrdTeyCgDZ1jX/Zv3FzMIdl2/hbDzJhw2XqrBwt40DmFNuIiwiSIKczXbsJrFwT4ROEG1kfPXK1ZwQqXB7MkkHGlVv5mnlQ0UGiqQ4+zvmyQRYEWk3+XXJBUsTqff8sotXnpMsYy1yyk2BzjSxJn6zz1cNE2C3rrBPh5qSLGBwccwAH9TpYaggG1oUj6g6MGg7xFHMhPwjP/FIAQjBeS24Nt0Hn9IuYe6v0AwFkdJrpD5xjNSMxCqk/3NNQR7dquG19A+XjNu4J7H6x1nNDgZ7tr2h2dSYgrk06CDJU80D7jPoo8BRTdHouafsVkFHnJNttCskhYGOES0jeWBblYyBu7U7NsoHGxJwrOEvyFqD2dLptbn2jsffkXshPfaNBsoU7uf8sA7BTR29f+FhMw0F2oSuZa/xjATMUqol/qGIQltX77c4MFiGxEh1fL3qswrDHoWh5b+1TeTjLiy3/TNLF5gQvye/NYyfx1w34WG/YI5UnpZq4D9mHMRLVr9j+aKZFZaf/vXrphCegQ7oejBoOw6EzBRp5X01D4EZR+1h+nSJ08wC6eH9rdHdRN0Q7Wr/MF0SkQQvMalgTFQLATuyvqFfFF5BffY2vFUJjUnS/LOsJpyGyMJ+4G+lGNTJEb5z7ndbl83Dvjmw+MaFRorEPqvupI6CmhasILg1TYJbArk1svTPAciSdPynKRkKwlnGKeY89czFnFUqMHy1igBbR6VmPvcJhY0duf4koTMMgRsWvaH/sF4FWRY4Yfw1GIcdlHtn+baMh8Ec9H54KrPKh0yWbybstYjHG5Es9/xwzteY1+1neHHNDYXP8CKxLnfdAk0WbvQopQGLzID88T2wSoYaB7z19bSUzMUNrCr2+HZPFZyWvKM99opDyFesYPxnHhPbky5g+6zV0AeSmO/kbqIDVJ7Aurb4Z1zQzMEptmomT1NMBef1tS2SGdoa1WjjPvZPl0oGoGY4MwgX3VDvpvwjSgBcAKt/py8UkQYfkWxgeLVLVJsWfGNodIvFGdJuofl2SwBIljPs5iyNjkebl7ymf6fYVhQVK6T9N40GyYcqcHnizwGOGyRx7SQiHdAbFuinPqQYlRFRKTB98csDDNfqIz9lTEOGTDbt+Xp2C0NfELy07DKMx1tVaSb1ssmN3Be/tPOgD4kQX3H1tm5jnoWJALygqiFc0AjRe3Ur9hsRS9h5dfnwkZ/ETmlvpLt1nBMMg3jyrbdKRJyH6mM7Z49Hjwb5NO09md4EgRItIz8kjUcekCzFBE1MkF5T6Wd7NE+XG9asNq+nmJUJH1esJ2yxDkYekz2k+nCIAp1R+iN/Mh8DXxG+vicpBcRGX4CrJrzkC0Xf1+imOTTcUR/dfLW+9k7EWtZwrHKrGY4HmFXv5v10TYdchP2w/PaLAdrSvbBvsgnBW830fyS5cYvB2pct4T2xD1UKw6gke/ULR57a7qV/d0dGRk91P7w49QsCzAa8pzzyzM3Y1OTmuXNJRNxQ7iM8YBgNCc40sSF/cQ9ADZZrNL+2SNMbk+6xvbANxpqHKiX7cxTMxE7qObb45ggE3dWoYzzw2wVaV6ywuvfOk1uTKWO+7VWMANMT/uO/dYxFW0St5ixn2Esfl/syNfabR0pQbCTl78QeGIqVKydssExDXdQuYT/xGEWcgKkkefZfA96V6i2kLFEDxk7QKHS+tEmG3ZR8ZjpxDJGd0a6kf+cJgFqX8Tg3PcvLwt2GL2Y9Z8mEHdF7Ing22YFZ1CxzejGdTJ7P8D8kt2GewR3QLGf65I5VmZJpIq/xywMPlKkkOXQJlofPZCltLmbNR17UbiL4ZgiGW1V4ZHpwCcabQ20iPGCLncYNdnKys/KPVJlRa+C9N80HiFKsYP1iD8WYkm91fbSUzMcNre+2/bPPVZxUbbY/8U/QWBRtZXtzCdNb0iswu6+VjAYVFq0kfHGM14/e6zW/ck1QWtOp8jq1SEXKVSglYOnEFNrbhuxjPPYNF9lULOfrMg1DCZNv5C0yDIOfEy/84HwXwUOO0a3h/TELFw4d/Ge5MY2FXZNrNT51CgBIlTX/pWkZCUMbF2ghbDePBw2QrmR8dA0FnsesJjo0HUDeTXc5ZnQ2XsKeUH2hPCSOhMxXqiG99JiCntSoo7slTYSE3Pf++Cq1CwdMlW8kOHdJV0sQK+bptYgG2ZI/Ijnx3piFj6XgIvi0XZQOhK8k+vTEAtgSLGV9vo7F2JRpJDs3lN3Um3mnpPnmCEVcVO32P/CbAR5XKOO5Ns6GTAJoYr/9ld/GFYKqYf73SQUP1ur1vnDLwRsUuKJ8NBtCGFQ4p6Xp1E3Z2tV4pr3liQeeV240e3WIAYoAoab9d8wEDVHrPOBqRcCC25OrNL+0SxSeRahgODIMUZwTa6V5M5zVXZS07OJsiU4W2tW8oL42nIWY1yuhPOTZgMoWKaI78F1B3cmx+nX088yBXBG9pH5xj0EMUmggveGMA1uVaSOpZUjFFYy3Pvr/dosG3cWtpDgmDUeYEXt3+eCJB92SLDJ+sx6cBo3wpaP6IIsGndE/4X9xDRMb06rxvXNNxNlWa3bou1ffx025Lie9tEgE2Mfu5a24ikRdVqrgO3MdAxyTfWk87hUcRsEQ6jC6tsxGGsSrJ7w2GEJelTigPvVKVxgRuKUmfNAe2VpXuKe/cRwHnwYv5/oxDlRJmPojPHMLwZ7Q7j6lvBWCgt3W6uGttMwB3RS8Y3x0S0JdE3+la3QJhtlX8SzhKUtKxciT7uC+J8mEHMRoITl2CMQKFWxneiJOhJ/OJPxmcCKKBZqW7WEv8Y9BHxf78HLziMcPkOiieXRYhgTc9G34OPdJB1gU76Lsts5H3hToJzygi4Me0D8nf3HenkdNZeLhLvWMBc2RL6Q9NN/Ti0Dup7yzT0AaFiKmuzeX2cZOKq52bjjcCJ4WvKb/tA+BmhRocLs0TcGPECmwu+4Q3wCQ02+hrjTOBQ/Rrmd9MJhDmpS4of4lDkUbBW1m4S2WHhxeV7ijP3SMQY8GvrT2MkkX3ZDuJvmjTAMcUW/5NOjQwUTaAK3gvPec1J5WLXM6NV/FGdFv53jz2kBal+W4ZW0KzgfIl69hLDQJRZzQ7/B4NEiQkBzhq683DsWczqT5IDLij0XdF72k/DHNgJiDKCG7cMnRjwY76jh0GIcAz/ct+fryClYfEO9nffKelF7SLWXptYgGzRUuYjnjnp/AHDSip7+0D0WNlawgLjXPQAhQr6V6dtyVGxSrdX20lMzFjixuNvq0TYSdVHym/fCJxIhXrSHqMwxHmhGp4f+9kd/V1BCvovqkjkHcVeqhb+ObUNaUKea55QrFW5AsJ/WoFFudypSpNj7wnAIc0v2hunIJhdjRuTe8MQsGXBG+vmB8EALGHBHvNL5xSteOFe/iKHAMwoiR7jU2t07EGpVw+CV93ZqEnEYpZP52DodchGthuDWKEwqEva59Mx1AXU5w/WFRirCEThcs4e/1zUGZVXhlvrPJQBqFKqT7MZiExgn37fw4t5iCndRuYzm3SRRbkSnkPTHaB80X7mZ9Msocxdw1IWZ8II/HXND/5D51TpCIw39tfbaOxpqSKGGottEdlA0q7iJ59smE3Qfppe2g3xBZVqhkO3bJ0E8SLuGuqJbdVdIRazP68YkFXFVrJ6xwi4VdkWnm77VPxkpQquOnrdCdnNkG7WR5t5wHnwYs4n8zSARZ1ahkfqDfkU3drLz06NWCA87Tb7S9dEsGTgD6cO4mX8PcQi4huLGLBsuGtf9lPcwIh4iXaqT88omF2QRrY/lnzIKbR62mOXMJ0J7JNawg8vGP0w6HvSxv8I9BGJDr8H8zicLdUftmejWKloFNtz74fibIx9zX76M5pgiGWkBo5DoxmgRcku1ivBA2o8AcNyKhezOPRZxVfPS+dg1TFVTsJLqxDcaaByghqLeU3AcNravn6LXIFZ0Tb2I5tQoTyMT5Lbg23QAc1+wkbq5VTBGEgqvjbiAZVBRXa6T/M4kEz9HsI2+0SMIbEenntayV3ZtZBukiv3bcAt6XfaV7dhhHWlNo9K0zDINNVC/5Ye/RQEZO0Oql7bTNxd7XbSIodY2EmoIqpzonD4UcF/e/IWkIWRZLhqau8L8chFlEbiO7dtmAG1Yu5/5iTQMY3bd9YCE2TQEbEW3gvqSMQUxWbKE+4YkB2wUuZTslTEOGTDbt+Xp2C0NfEL+3b6aAhlpAbOa9s06CjREr8n2zShkFjPDgY67yzZSYUK2hvHYNkAhQLGCouwxEC17qJzw1EV7ESDko4ii3zsAdVHymbbSIxF4EeS/pJw5AnhMubD7olp/GUVGvsCikB9QaF2tmvWMNw5rQ+KG8ZQ5EylBqpOF81N4an5Jo5vmljERdhiilODNYR1pVqDe+9oyDGdR+uGbqRlELXpXv5fkkCgXcVG5n6HWOgpuCL+a6Zw7EG9f2/GVpTdqGWNcvo++nxsMNlW+jvHPIwYoSryIvNAwA2h21eKYyYovCn0StZHs2XgYZEGjhO3VbkhtW+2a5sAwWhUyw/z3qs0jFntFuJr2mDQUYkSgi+6CLhFhX/yG4co/ZAB+l62eu9Y3HX0QsJT+ljACIUSylvbRfgNoVa6d9ppCexEj5KKa5pghAn9Pop3ykS4EaFGhwvzMIQgwCbSM/vZSMBpFRPuV+cF2A2pBqJPy2CQFP0mkyOrcKBp9G+KzgvNCcmVuG6GX/tJwCHpRpZr1gSAMJlWtn/+NKwF8UbHv3/BWCg47Q/iW89E7Um9ZvI3vQ9//cQi9lf7XaQJjSZbgn7sgah1tSvI0M4ZiSDZeosH11yNCe0qmiPLOIQo6OdWwntCEezZvXfaf+ZIsHnQMoI/s0ScabRSkkqnBKh9WIsXy9/7SLRZ8V7mN95ghFH5E4ZTozT8QNFmzyffHemMdJMWRj7vVMBd4EKua/c9xG2RTusblwSgRYwbplKLNU3Ybd6yrn6LaNxN+H76X5cVsCG8fiI3+2zkPeVv5wvu4VzAeSgqWg+rRPlByXauCscMnQWtOp8j91T4XehW1n4S2EHlhfF6w2OXTORh6XbLfrPUpGiZGp53/jTEcZlb69Zy9UkQFblb4nfCQKxp9FqaN88Q3CXdbu9T50y0UexaW5Ji2MC8NZ0ryn+OfNh11WKiE5ZFmJGFQs4zwiTwROiTa95/QijoAd0ei0OvaPVZ1Ta+G+tRiB3gUoZnowysUEXPV4eH4wjYQe1i33/vWdiZlTayeZCLRDTRFuYjxjnplHHDWxIT0gjATZRCrnbjVPgFkAaiP9sB+FS1MpZTslBZbGSWh6ojt1TcUf1ur2OLebBZuTa3C6tsnBHhM9Yr/pBN+GFMG+4n91yZQa1q91uLPIA16BquOvuc5HX9QoJuYuBBgbWZX4or32CRfe0z60e3PJV9nUaPe8sIuSXQCqfOQv1kASm9QsZP6kCgbbF7xmOnEfwpnTLmR/5wmBWdUmLGN+2YpF2NNoZPjnWgjbROvjeDKNQdBWvbXvsJ4Uit0n7KRzcQ/C3ZVn5S9iHowIg7tw/reMgR/WqyI4NosWExx/v7q75stHjJQv4rgzDMUYgGMnvTBIF5yRLuc58cpNhsx08SI/sc2UmFfrZn90nEDdFX/gPDHM1RsHL2U4NZTMxE5oOqX7dc5E3QfuI3lxWwNaFSjwv/bPQp0QLuF6fgRbVtfCLiO+cclFVZW+syzx2xRLQTuyvjdIxhgW6WzkvEKNUI/Ge7a984gE3NWt4Xlzi9dPACJ3vfMLwI1Vbvl06NYCA47Ub2E895/BX1Tup+hwDkSZ1r+nfnPaRp1VNPh0L8lLltmUbeSvJ8wHXVQuZLknykMZEf0jLzENAt2NNzo19PLKEJ7WrOT9Nc8WDF4qYjshiMEbVvtn+jBIRITIJDj7O+bMRl+U/Ce/sozEGhY4ZLnxi1QNlDwkrfBNncGI9KtjrmYehk7AOzQtJQ0FHFNvojj3DcbYx7z19bSUzMCMqWukuzfIVZnWqCdtsY+Dm9Y5oDt3TUYb0z1lvKzE2cfTVmwm7jFNwM/Ubea9YJhNXdPscjy0SwKbEbijp62EHhzZF6w2ObZcBF9TL+S6Y1hHmBWrYy02TQMNU6/4oe1RUQCelH4lfneOlJ3Q6XCo9xzHSBLspX4zyw8ZhiMsZv6dH5ZLhq3juDTMxZ3RaWO7518QEkeo4j5wnUNfHbe/4HB2XsGcVb2lPbBOQZhSaCTsYYBB25dqI+pwicIE3PR+/bv2iYBMtRQY+DdMQRgQLMdBj9kXnVDuMn6zD82GzHTxIj+xzZSe1msgf3Sf058DaTE4cQ/AX5ZgJGggBR4XWfx6Neg3SoGfF68meLYIw8jBeS24Nt0Hn9IuYe6pFZxEwQb69K2gnYReFOxmOLYYQhrVeKc+8c5XH5Qq52epxBycm9Ju9j/2SIRe1ax36z1KRomTL2T9sguGjVDqPmGvlNEA28Cr5fk1X8Falm/i6+DIkp5Cr2Y7Mk6EEtelKnSvGl6TSAU8JD50TYReFaFhaOFZCQ8HPjP+dElDns40uSey8R5WDpmvpW/wD0ReF+1hO2GJhpxRL2Z7ZU2EhNzyfLl+JdiC30WtpDnynYSbVKqjKbUKRB9XrSM8YIveBc1xcSE/tU9ADZfsZfrmHEtIUKwk+zcfhtrHL2U5ckWegN3s6Ka9pghHn9Iodj/xWJDfBO9wOvSNRhvTJyGuOwRe1oUHfnOutQ/HntbtpHYyGNbPWD6yrKWKAR5WaOUl6dZeGooAeC5/JYlEXFdpIXlxygaYgKrlvXfOwxnAqninL9TRAh+UbGW85ArGn0WoYDgwjpGdUC7huicKhRxUcWzkaUhah5vSKaf9dt8WEJZrZWh3CcMZlGgzevIPBY6MNzi18WKKAt/XLeE6sA9WDNR7Zq9xS4Ja0eote2XeFgdfoCvpqaZJwBiWrGR88w/HmID+93Syi1eY0yujP3NL2UWPdaKyvjDNRc2UavS9t82BHUBq4mi2CsALVimguyaRXIeM6arnPGWcjh/H6Gd991sFmBM5oD60T8Icgm0jP72XX9XU0KykfPLdgd+QfiC8MckDzEEv7WyliwafVCwl5enWDU+cRmkkfzSORF1cbLTtoMHSiQO6p/k3S4GY0f4rIjyRBEIcUe7hrSKfTlxWr+N99M+BWoS/oD62SUDZxrV8oO8N2oSbBi9mPWfPBFxWbjDrZ0kDWxH9tfHiwEKf3bg85/LxTdCXke4lH0ywQUxT6CS9IYqCW0Ur5ns22IJGT/Ut+vkmzYQdxagkODMNx0gAaOGptEnE3FPs43sgi1+HHDfhY67xTcGNlmxhveWJQRkAbCK5ogqBmhduoDw30Tx8M636pbj0T4Uf0f82NPdKRdkUeaN/NYxHzxKtJHxpRNnEkpe+5bw13YDfl+91v/FJglrCOKm8dYiGHAVo4mdtlQ3YmVJ4pmyxjEPd0r40djJJF9rQ6GS9sIkSXRMqeGWolIARjtDtpa2xDcTbBamjfKBOghtXbmco55lV1ZS0+rQuyEsDyJXvNbk1zdYe16+j+jRIUJqUbWZvN48FnJ21uaS1tN7BHdAu9D23HgZY0ikk7GGCwY+WKyLqcInWhc9w+Dh+Js2FzJCuJqy1yEfaVOy3+DNOl5xTL+Btc4zYgE1m8SL9cZ4OzZYvoT9ljMJZlSxxvbHfhVpWOmB6t9bMwUn6ujXoPo9Angfhpf63C0Tb1ClifueNR95CbyMurtKMABFQ6+L9tV2AnBdtdqxwi4VP1Wyjf/fJBJuG+KunrZJN2xrTafY88JwE3dZpYWswikQdUem3uDFOUlmQ7fz06NeAA81ApOb+NQzCzhUo4Xvxn8fbV2s1P/ZORpwTpb8hrI2ahlnXr2E9Z8UCn9VrZhjP98RKFy7jOiHdz9nepHzmMrOMhZxXbiDzdMxBXRI49vkhDEdfF6on/2XeFg9Otz55fzJIxt6DPCL+t12BX5EoIzz0C0MNFq9mrXLNDYbNcXEiPrWMFA6Er2d/M9zVloDjInvzTwbaUXpgfDTU3dQI6vqiOfUPlZkV7fYxdIkDm5T5qT90DCPnLCmwvm3QHtXS0T7lvDXdgBwQKyX/YwtAGxS4ob30yUIJRWkiJm+EGNsbxutlPaWJA13WaWE/sQznYa7u975zDUFd02iuNOEXwFKdkOxnvTfJ1J5WKKb5NM6Ai4Iv4et0SgcbljZ65WkZC4ULBr+1NnLchx/VeyV6dorQmZR9IrzxjFMOg/c5dfMyz9CdVOylb/bLFZwDKKO8cIrHHdbo9z93SMOVjKQ5+H4yC0WMl61jfeYOwR/VeGU6M0/XmNFs8nhyj82HCfZgZi7yyteNkOw0s/fPQFgAa+T9og2EX8cqprjzhZ8HnelpJ+izzcYZB+gl+PfKE8ha66HqMomCH1aoJD/pBNnFlcKsoy42jMCP1C5gvmMIA97BrWJ7ZQjE30VsZ+av1l5YyparIHm3jkRdRb03a7sIA11Q6SXtMwyDTVks/iUsVtEAnpUvdL03ysaOEGjhfXVOggiXLHU+dQoG2kaz/yF+WQDDyJPs4Ww0DwdNl2plfXaNE4oSb2Z9IkhFXV2wPmQyssvF2pXpd6/+3gecFqkwe/TNkh3QO2V55U2EhNzw/bi75VgJW8a8pz91jIYeEiukfXvIQ1nSLjLr9l4ZQYy3YGJ74BiUF1Zs5z5wCMNYknlxuzHPBtpRemC59RCMwI4saSfoJRwFH9bq9qs6m41aVrmsevWOwJwCZOX9LLRkO5XCriD69l2GH5B+JT0yS9BbEmujL7bI1x9XafahrxCY2VmG6CBssU/EndauZX1gTYXaQK/n+eNNQc1VrLz079bAEpvUL2T5cUtF2rUUXXygTIHa0S8m/WSaTx2GsHyg/ctJFtSWbuF/NorWHRUqo7z2mYDZke2gvjQdQx1ItrzksCGewN2Vvad8MEsVn5K4YjrhisbPlqii6ncLFoUPMTj6O/IbFo+FIeassszBSxytZ7wxyofekb8iLXML3sRNcXEhf2COx14VLaG8dk/Hy8BkYnszX4baxy9nefXFmARPqDqj+rZJlZxH6Kd5MIjDyFSs5H8nj8Dc171lfK5E3kEBFm+jvTbOBcxEp6Z44w1CXZUtpGz0SQbYUHig5OyQmQkXVKulfOWNBZ2GKKZ7dVhHX8Cr5H9wztJZ02v+JfwQwtKb0q90v7fKgF9GvGN78V/D3YIup3pnCcadhrZ8JOiNmoPbRizmOmfPR42RL/B9dBmFXpXoIi8wCFCfjnE/tmGhnk2cFf2k/fbNBJjSa/B6MMwDT5HrIrg2yVaEDzCt+Wq1isWe1SljLyYH1FkQLeaptQnCnFJ/J36gjhjCnDDjI/2gjcccxz/k/bScQpuU/+J7Ms7VGRI6YLjyRZ9HyPkq9v20TdYMmKv1LTDKQtkXLLAssV2HmlLv4f5ohEqVW9Dt4z5xCQRfFri1vPDNQk/TqOG+sdtE2cVtpKT81xyYG1esNq+lDIQdkH0y9eDAF9iS7uK/cEwDGdb+vmd8EMMDztPuZv43D4cfBa5jfKBMwlxXP6R4dk/EGwa1fKDvDdqD2pKvYP313IrYlC6hOPeKAnqvk2evNk6EG43377X8MI+GzhFs4L6kisZfUjhiPGGLQZ7FKOV7t02WhQqkOTr594gF3ZP8Ij7zD5RbQGtlvXWaBFyDbOd/ccoNgM12JSG/kDY62UQspPx2jMDeUSsyKCEfCNoHKGU5ppZZgJ3q72VotozEjBZvYri3yUGaUvowt/XOAB9CaaO86ZDdRMERbXC7NozUHBUvp/yyWESa0Oym77VIxgpV7CVnbYQf2F4G7WK+8UkUzJZuJWsxy4NJkyhkPGNOAhsUfr4nLJYABM7QbeH+tR/Bn1avczgz38JdUa7hq3LIRxhUpbwkaQvagxjS/Ke+cx8WFBYoobg02YKaVr0mv3bOwd+dt7118vMexZwU6LQ6dcqDzFYqYjxwW5Id1rti/vcNhMYNJy35f6bLRZ3FrmRssw+FCxMro3oyyYZOg/wy93HencdNJepi+nROR5/EKyT7JY1A3ZP/5Hr3DZUeVSs1e7fUnQVJeSonvbPNxN+H6aQ89xsFG9Lr46o1yBNa0imwv65XXVZBGP7g/WSIh9zVviC+c01QWtOp5G+xz0TYlDs2r+nEGBleRuvl+HCPAYyWbSe+dVhF2NQ6Jb1wzgeZ0uu/523G0QIblb4u7bYPgR9FriYoc4xRmVHsZCt3TwBalXE+oSuamgmfxTwhPXJOx1hE/aao9EpNm1MuZ6+ky5AaSPR+pLH3nlYOnm/nPHTLgRwT6nbv8ksDT5WoZ3n3mIJHjbV46ammSAXdk/yxcmaDx55U+GN49InDGANroz2zTd7Fj7Tl8rvyjkGNke60uvfNgItAaiP9sB+F2JSrZz201l9A3vkq5XmmCYedVHyi/fIP0FvULKK4dAzTXpcp5bys0EwFkZFrpa4xj4Vchz4sPjCJgBzBqCN8t0oCmxG4o6eskQ3SWtJsZn+33AXc0v2heTEYRNvUbzQtOA9G2ZDtv/TslIIA35UvYG2xDcTbBaXhe/GPgoiQL+Ho5wAVWpbwPbQuyslEGdc8p/+nyYQcxG/gOfaakJ/VrGf+YkcQnw5xv6ThMt7EXlcsof20TBWfkrhtfDUMx13WC98EMZsWFpx+bfl55s2EHdEtZn9yjNReU+gnerHaAp7DaiM+c56cxok34GYu80+UmJYup+4wTkNdQGMkuPeOxZsUqLV9dtFMxEkr6+fosw9VnRQ/tj5w2wWaVqyiu3MdARoCb2D6fZXfxlBCrKWtpIfUHdTrpOxzWESckeuhPvGbRFoQbafhP8QYGxjWKrY+8VwHmYYupTt0jVfcVChiuDIMklxTa343fJqGUY5UL2D49UsBmsU65ejwC8WcEeoka+GazpsX5bwkaQvahNjS/KV/9I3WH5eoYSvnwsQKH+4ifnbOA11JJP4lteKPAtuV7jQ/dM7HTFprZLvwzYAPmW4leXZIwgPsTAO96raLBwyXrGbstA/AizjYsa2kmgMcVmpm/vHPjhTGZeAmP7VeAdmELeX6pYmBW1N8cbWwDtUbl26nqLTRTMEOOSonqLXIhN+WrbY/99sFWla5orp0jhNa0GwjLq/RzAeVwqvivHAIgkzErGYseIuF3pLoI3slH9MOw3u2pC8QjdhfF6wgfDZNAYyT76e/8RhD2lRvJ313zgaNVGy89OiUgUONQKMmvfEfxtrFrSa5NMmBG1Mp9qt8iYCIluW8Z+jMCYecBi7mLDvMxFlXamYocsjDmRN9IX523UMczPQ9dflwzcReRKimP7GeB9lDLaI88piBnFA7ZDoxjZUVhvVt+vs3ScKYRYSXKCUYkE8DeGe6MZoCXVDqJq1yy42HD6XkIL+gjodd0T/nfaWFx5oRb6foplmVEdJp5CsmmF7ESPkrpSi8XICdVO+2P7UPl4jE+SB59AwBGhAuozphFJ5BEFO+di65T8cclP4gfTCNUFtSbeG+pQsHmZAttqXvV9jbG9J4pvzxTtfc0v2hunNLVEmb7re1cE4DGdPtfmB8F8FGTtFsYTz3n8QeVW6zMTNLBZnXLbU3MkgGW5bxOoSV905W2NWttb43jZYfli/wUMcf1I4HqaI6NwnDH8ynbC/wdh7FXFeutDs0yEFMVipgOuGKxw+Xb7c/dpiGBNz3+fh5N4mWHtY8Iv63XYZbU2t3/HKLRA0RKjJ/NF6Yhs5xZCTt4IxHDZ+sIT92zMJcwHt1rCQclRrU7vV58xTYQk1q66Cos86GWNa8oj5wjgCYE2ikajNPAg8W7CD/vgTRxIES6mHuN43CXZcv9b4wmEGc0exm/vHY1xLQLbal/NSeHB+V6eKst8+X0JZv4LgxDhfckekkueNNAxnArT/lrNSRCtyTquTtsQ3E2wWuJih1jYKbgiwm/mcJRRxTpizuLJkJR1kXaCFsH3xSjoF/NGtnycMbB6jjPLdJkJzIpP/mYTeMwc4ULmR65I3GDFqs4j7xztILwzttvzbJ1RWANj48ebfYgt6U/CL89MzUWVV/t2qgCsRekm1nfzNNGU+OcSXj/+AYlBfEKya98M9CCFNto3niCobLU+og+eaWX0Vd6eriOmUchdkH76d98I4TyFytMLJ0jAIbkS6jej2W3EEBE2ylP3cdhJ+UbPW1MAyEXpSqsjPwSQQZVSwgxRTqWQka1Wm2PrXNF96UaXRTgJ4TzYCupvg2C4HcEb0tru1RUQdck600uXRJgE4QrmN9YE2EiJBrdT502kXZxrZ45W5IS5ba1bygvjachB3XaDB9tcjDChXoM312nUWcj/B5I6IijIMOHy5hvrfOhNjDPPRrZ5uSHhbv9zswycIDzHf8/2qzCoXYVPwj/3LIhJtU6WMptEgGzRfuYjxjHpXUzLYkJ73xypSf17/ovnfIgBkWP+S58QyBy1UrIei1F92EzLki5LuyzNWZFezjLbYOEF2VqqOqNA7GTxFtJHu9kB/V0hFtYW2kh4VP12+kPTeMkHdhfDEqoR9UClUrJ7WpFF5cHkbq4yy2T5fZlCz0e7OIAsmTabe0t81DXRb+qfL8H0RBH4M+LvlkDcXOES4i+nVYEQuCrCb2dk7GHEYjLG5o2QjCCJZ8oH50z5WNnSgkvHaMgoob6GE8MU0EGN23/WR0Io6QntTpZuzkiwZMU6kwfDWJwZ7UO2V55U2EhNz2Pbo5ps1EHdY8JbmmD8CLFWplvTWMVI0RLLJ280scx4y0pbKqZJqSjoQuZ3qljQaZFOmhO3MJ1R6VKaG55pGfAMjp6uJ5styBXha8orz0ChPIXK0wsnSMAhuRLqN6PZbcRMESLSX/9oiUHZG+J//jCQTbUmwxr78KFxhVLHakbpGcmoqUrbY8NczFDJZuJWsySAbJkqhjbRv/1AlEvrklqRCFgR+RvbS2N8oUnkWs4P11TMDcAi3mq3sKBxxVtPq0KMhJhdxGLqT4p88EXNSqcHA1ioRaR6ghf3ddQtudsT5m8iKNQ1sErqR7MZ2VllJ4Y75wCcabRQPX7uZdkpGf5D26u6bNRl8QqPf+8x2HmIBtZfjgioRdVn8hvuCHGQaNNadyqqaeDhjXrrcuPI+CXIBtpKizzFLLxDrh+fQU3AEdf7orOrRPhMwS7qd75EkAGUfsortnjgIeE6wkLq5Q3UZBF6zh+GSMB9qXLzW1MAyEXpSqsjPwSQQZVSwgxRTqWQkaVqxk7yWHQ0yebqV6dMsEGlQ6Jb13nwOfFS/+NO5Q0QIekGz0vfeO1JwV7XM6cgsRsCL58S9nDsQdk/E/ZWzamozZ0rygfnTPlhlULWSocsuA3wevZm8wCZCbjmT8pKExSsHdley0PbceAJ5SeGJ/souSGlcqJKp3DZaHyCQ4+zjyTYBPha5kbL2OQdpTKOa9IJ6TiYV8MnzzSg2FibSlpP5zTwLNke3nevTcRxuUquF49o6By1PoZCiyFNyFHnki9vg1yYCfFqg2P/fbDFgVrWO7cd0GXlFuZG6vlZiV0pDvoH9khcZc0G51uXEIBU/T7bI6d0hEClbrY7Wv1FkcCQbip2y2TYZd0ql0U4Cc1MyEvjStMwyDTVVu/iHoxcNHjtNttLi2DpSelmwmKHOMUZEWreQ7MVpRDoa/OaesmpqLGpZptb5zHILflTsle6fIg03HKnBvso5A3M7karV5Yo5A2pAs5y/3T5WZUSglb/HJQ0+Q6SQ5ZUgH1Ym3vPh+Jt2SDcWvJD833YTaUeujeOCIQo0RK/J4cozZAcpm8SL9cZ4Bn5VsdLxwnEBYFj/iO3cfhZoHLqa7t4WcgN3l6mU9ts6VmdXu4v9yGwAdR+njuSQdD55R7HC86ITfhhTBvuV8Ns6FT9brNb432ESa0+uhL7DIg59XeKJmb5VY2xjVaXWsJpyGmRRspTiwiRdPFnqv7aXJ0tmTa/kkLUVXkhZTayG+tUtUmxZ8a2vgQ4Ta0Sylf/Fabe1GoGzuqIqL1swCODBspNwDHNJuMO7nREHKFa1m/mJPQN+dtX5gcGKOQNqQLOc7JI3EDEd+NinhiQacVnti+bHMBMTN5D48+TeMAsyQriW4ZglAX5Ir5iogg0fd0X8gfTGenIBP8eUj/+CNR1kVf+G8Nc/TGABr4nrxipUZFLpnPbJFn8RJLDqgufZIFowXryctsU7DiFIo5DtnjUBbky0huP2Rn4TQVj71qiXeFBWEque/tktBT9IrZy+2CQXbBW7lYOhQzdwZRugnbLCOBoyS7+J+MlvXSoArpvxyT4Idkn4rNGZFwAFO0y3hrbUMAd6QvGE6NJ/AGteu9Tv3TsHZ1bFvdCDLC8CIk+3mOSfJhc2WaWMod0jAWlLp4i83T0HcyST/4DKzykROEWzgvqSLxljXqiE+4YjCnFBudz93ScXWHP++Obl3ztYYVO+m+GYN1FuTrWL6sc6XmBFucn2wyl9UyTfhZ67yytSdFW3k+7fPwshSKuV58Q4WC1PptXq3xZ7ESTkpJ703SBWfVqm2PnfKU8jQurAypxuFj5aupfotVYyTQZ9so7107TwhkH4kvjcYRJ3Q6ecvnb6XDgH4reXoVN/JDgL8M+wmnILd0Ci07aDdEcpG/DQtJxvXzsW+vqapEUBGTUC7MC4hHpeOEGwnuzEO0Z2R/7GvZwtEGVI0/aD9yskW29B8pnn0XIKd1WlgPXQNEwobbGM8IkeTy5iiqDbhMsoQllHsYXsxnZUPQ6nhPrCIAl9X+/Gq+IrFhsyUhcd+Zt2SjwC9d/7y3YQfwGykPPMLF51XvyI+9sufho+0MSF9YIsGn9D/5vr2jACZQ//r/aILRV0T+mB6ttCMwQ/oeqY48s5Vmdeodjh2SUSakbmi+aeGQxuSr3MuoJbdVdGRa+W9NckUGhTq9b/wzVBa0eug/faKlxoV62PgvN9dnZpU+7Y89g0X31Ws9HqyCYKdEfonfXDMgZhAqn3ivBfCx07RLmB4pA+UmxeuILmgTYVIk6/mOHVJxIsGMu/0pRmcAAgS72D4tw3WiwTiY3yzyMWYNxUdO+JNwtpNcb5g4TeMgw48GHQ69o9VnNDr4W/ySQOd1eoHgksMVoPNtHl6PObIRlgUqPdvpoiFHRV48Wk4SkNfw3p0bqbYjpTNdaHgrvjLRVjQ6veuNc9ACFAq8awmH4QaFu7kOfJGDNCZ/b416KMYVgpGvzYpIF+Ui0f8tGmiHFDPBvl0K76EyREChn+zLiAZkIqHvjCo4J4RDEG8NisgmFcPQfszNP9EFhqKk+qnbLUMRx5GLmXrNUpGiZOqY3gl3yLlb6d+Zq+UEQZd02vl+SQKxp5WPGlocAySOCoQ9ahni8QZ17U8pO8ZnBZR1ShhvXLOlh+UKjB6to2Fihbooju0HUBeyTXvtfszylCe1Olm7/eNwV0X+GA/ck3HD5V7Yjh3DAeVjzWt+Wqyy0RfELwlvyYN1F1RKCNqIIJCjRZtIjhgih3BzWXjZ671TEeehC9l7jVPQNyRP+S7YhqRigcvp3n1BZ6BHetudv20DsEZEb+2PffKEF2VqqOqNA7GTxasIe64gM1V1FEr4v0kiUfclf4gvjBJEF+QLaN7JQEXGFUtJ/WoVVjbXheptjz0TEWfBb0jPGNYx5lVqGR+t5+U24Aufqco1JGUDlxvZzykDYGOFm/zMfTNgJjUTx0FM9pF21bwrHc9SklCWca6NTc2jMOcxGllaHKKBZhUvSE6Ik8EToi2/mF0NN5HzQQpJXv3jETYg77mr3FLgdtUe/Gq/w2WgE23uOk5dViDHpT8Lng0TIQdQ3hnujGaD99Qa+Itco7clM40pbKWQFqXiIA79y44jkJeAGoh/DFOxAtXemG49dGfxV3raTb0tk7BXxaq9j33yhBaEvmgenTMU1oRvXWqPgANVkEfrOHuNA5BGtevYSx2yASP06thvvHOVxsW62PkbsQY2sqTLCR5tNwHnxc9oLt2GELbkO83uDFORtwArL3l/BVAQ91AradttgqAGpP/8zI1X8PcQi3mq3IIRAiSd78gKRkKw8i+nHHpI9yGTZTo5X10yNMKGmxzfTIIwc6NNzlkMzeewB5Ub3Q+t49AHRC78HWyGImcUKokevQMFpEY4KvpP7TJwEyQbmT/pg0FCxSqZ70xyxedUCzh/KCLn4WcMCMhffHeBtlXL6c/JpxDW9F/6+iwD8CaByrkOfUFnIDPKGu2/bXch5/U7bY95EvAHJLr4zvniICaEz1jfT2R3gSBFmymP2SORY/RrCTscstAGxV7MqyliATe1DgwNSaEGNrZl/iufvaIx4yTLnR4MQgCWMCoYq02jQMZ0f6/4fwQAUZNQKPm/rdPlJ8RLSbocB/FWNFrpjonCAbInvD9IWkMGoabFzygfHNPx1yEaWVodAoQmBbps3uyDELeyLc4tuE3jMNbVW+0PHdOhl1VeGE89UnSGpcrIipwicfHXPH9veq2C0UdhjwtuaYNRBhROGL6YJ8TDoe+ce14zN6ADGXjIvogigHYhCrmv2WPwl2AbyH8Mx+HWMcvZ3nmkJ6Hnezo4/qmCYedR+9jP7UPhIvH4KN7J48DG8Jtor7ulh1EwRes4e41jcEehK3mLHYKQQ/Q6yMvtsrXH1dp9qVskN8KCparJyywTETeUv2g+PULxsmQLHe/dlySUZWqOOSvhcTGHRWvdLi338Ta13xm+nAK0ZqTf6b+NshASJO2bOSpS0kHCwYm9b43iQdNkWjjeWfLgtlHqeM8s0iC3k+1uPZhtcmH2U="
};
