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
    ]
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
      "tileAccent": "amber",
      "portraitVariant": 2,
      "slotCost": 2,
      "bio": "Fifty-eight. Has moved every cask in the place at least twice. Knows that people are talking, and has gone quiet about it.",
      "openingLine": "Mind your head. Everybody minds it the second time.",
      "defaultPinReaction": "I move casks. That is not a cask.",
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
          "triggerPinIds": [
            "d16-p05",
            "d16-p07",
            "d16-p04"
          ],
          "reaction": "0410 for the big butt, aye, that is right. But I had 0410 the week before as well, for the Tillycairney cask. I thought the machine was just fond of the number.",
          "reactionPinId": "p01-rp02",
          "reactionContextLabel": "Dod · screen number reaction"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d20-p13",
            "d20-p16"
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
      "tileAccent": "white",
      "portraitVariant": 5,
      "slotCost": 2,
      "bio": "Sixty-six. Thirty-eight years of ledgers without a blot of her own. Retires in September and has told nobody how she feels about it.",
      "openingLine": "You may sit there. Not that chair, it leans.",
      "defaultPinReaction": "I should want to see that in ink before I said anything.",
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
            "d06-p17"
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
            "d16-p14"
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
            "d13-p12"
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
      "tileAccent": "coral",
      "portraitVariant": 1,
      "slotCost": 1,
      "bio": "Forty-one. The only cooper on the island and the winner of every argument about it. Owns one cask herself and visits it.",
      "openingLine": "Talk while I hammer. I can hear you, it is a knack.",
      "defaultPinReaction": "If it is not made of oak I have no opinion.",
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 6,
      "slotCost": 2,
      "bio": "Twenty-nine. Came for the trial, learned to like the porridge, and has begun to say “aye” by accident.",
      "openingLine": "Can we do this outside? The office has ears, and they are mostly Wilma’s.",
      "defaultPinReaction": "I would have to look, and I would rather look than guess.",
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
            "d18-p08"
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
      "tileAccent": "mint",
      "portraitVariant": 3,
      "slotCost": 1,
      "bio": "Seventy-four. Retired piano tuner. Has kept every bus ticket since 1971 and can tell you why.",
      "openingLine": "I have prepared some figures. There are two copies.",
      "defaultPinReaction": "That is not in my table. I could add it.",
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
      "tileAccent": "coral",
      "portraitVariant": 4,
      "slotCost": 1,
      "bio": "Forty-nine. Has made every drop since 2003. Would rather be liked by the stills than by the board.",
      "openingLine": "I have eleven minutes until the spirit runs. Start.",
      "defaultPinReaction": "Ask my brother. He likes paper.",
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 2,
      "slotCost": 1,
      "bio": "Forty-five. Came home from Leeds when his father died. Has a good suit and nowhere on the island to wear it.",
      "openingLine": "Coffee? It is the one thing here that is under ten years old.",
      "defaultPinReaction": "I am the wrong Tolmarnock for that.",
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
            "d07-p11",
            "d07-p10"
          ],
          "reaction": "He held her under the left arm and me under the right. She is quite right, I have said nothing for him. Will you tell her that I know it? No. I will tell her. I will tell him first.",
          "reactionPinId": "p07-rp01",
          "reactionContextLabel": "Fingal · letter reaction"
        },
        {
          "id": "p07-r02",
          "triggerPinIds": [
            "d10-p98",
            "d20-p13"
          ],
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
  "encodedSolution": "dd1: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"
};
