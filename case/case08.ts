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
      "tileAccent": "amber",
      "portraitVariant": 2,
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 6,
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
      "tileAccent": "coral",
      "portraitVariant": 4,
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 2,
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
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G/jMHOEW+mezZIVZlRKCVv+ItDD5QpJip2y0OViDE8uXmmW5afF+ji6OLZEdNU6SepJhqGHtYso301jN5HTHbxsa5wTQTf12Pk+rCGAgjG/2Fr5hsViEerIPr3lN9EzKUq4n28TZUKh231aaAbk0jVquS6d0gPX1boav+9AkyGgka6sC0kDoZdFe0n/nDLgU9HOCA99MlXiUXq5eGslNjJjAZr5323yUSMBT0kv/HBwpoQbyX+8N+UzdrnrTf8lQXDEhXupH3xDoVd0SopeWDZURLbPCmzJF5QiAWlPCDsRc/GWFZppP30CABQlS0laOFZCFgX7qK+dp1A3Qyk/WPx88rFnFduIO/0yoTMUGgj/7BJwwyFKyP+tAxCRM3kPHr+JswEWFd8Jb/yDcSeA3hjePBJwxwSLjFtcM0clMkxYWJ8Mc8UDoSvpH70yEYYEOzg8PEKjdhXaCY0ttEZzkzt+jB2ZoxWyEK8KW6kyAIalqqi+DROwlOTLSR9bgRKlVsQ7yKopIiGHoSt5r1jDYEdkGqnL7dPlx6QauWmvNZeSR+U6fY4NM3FmFMs4OggTIQJlagm7TePQRwArz3n6NSRAZ0UavS4dkzHjhVvoHkgSoWIkm5leTSZ1cuGN/+gLYnPilnWaGZ/p1oWltUqIj00nxCaR65jPKJIgNpdsDlhNTPOBZ9Vvaf+ZIsHnRKtc+/8ioNPlKkm/zHJwlWMNH5pOjeYht9RKKa8cwzFSxWqIvugileekiryeLHM3EbOdmDxLmOehdgWbuX9tU0K3NOqpbximQvdh66mvfIVXY5M+bw2ebXMVshDPDUtMElD0hbtcCy5XYJLRr4kqvlETxVQBvoz+iDZFIzELzHooExUC4E7sr6hX5ReQTy2Kv/EnJ8elejlvPCORB8GuzT2MkkX2VDu5W02jkAckq/8tPkAUQBfAK9n+bEJlJ5UKWJ84E2EnEIrJH93SAHIlXYs8HhZBkecky3m/LaIFY0TOCao8wpF3pdsaT4i29AfjnQvcaUiHdAaFu4ufvBekxKDqXQr4syWisW4d7thHJXBmGGtaio33NIP0bix7CUdBU9EeyPtJFqIzgPuZHlzjt4EiTei4S5mHomflX/gP3ROB91RK3G9sk1EX4cppPkmgAnUDyj5Nn/lClUY1CnivXUBQUjBeSG5915XC4L+cDqv11ZE1cI4bm61mdCMkLrwrOAYwUuFO+YrYFvUCtR88jbowMlJlcX4J3qxjwefFmimOPPY0UkdqCbtME5DXJHqLaEtV4DAm8Ct5S2hmtSc1HxiODVOhUiTqyb4JwrEGRVxPbQoywvW3Bdopf5zXxaax23w/LQMxBrW52JvpN3BnU1nqHGhoZ5EnFcn5TskGItM0jw0LLWclA8GO+YuIRvCkdikrum7opzVWIG592+mjJAPQyxzraAFVI2SKSZ+cM0dwc52IrIoYARHDZ9voD73nEYaUT/lO3Mfgd5VaWZotxZZh4z5PjLu5ZkVnxWporzwmBBYF2pl/yeIBp5R6GburtcYhIEXrOD9pIiGHoSq5XwwCRBe0+mxrzJYQcrRq2PhLBVXmAoAeCR/MI1DWRRs4a20SQNdU2m06SefkU3UrP4urRERlBAAKjCpZ0uAigH88Cj0W9VL1quxLyeFFkgX87jnLYqKw9rV7zUqp0GEHMRooT2nyMMbE30gP3NMEJuPtawlMXZMEJ0W7GY69cqWDNR7Zq91S0dbFeote2XeFgfPcTy9vzSJw8oRrWN4dc4XDwT49Ok0iEQXUmvy6/5eGZDYpqWmquXei86ErqK6NowAmBVtonsimRWXlSs1fHbQTMZI+S9nuvfOhN0H7OW8pEoCGUfqI38njcFfUeyh7qiW3VXSE+/hf3AeFJiHqPU4sM0E3xDi4y8jm8VZ0GniIC6VWA+el6wi/3YfU8mGvrT/MgvNmJR6sTPjyxZIQ+o5sPiFTlGOUeggvrRMRNsX76Co5t9MmpN/pHgzD0MIk3T+pe/MDlbdV2gk7DcPQh/VKjB580pDyhKvIi8xTAGfTPBsJbKznsMd1C5lOaSKxd4SOGV98c2SGpcqIWp1i0PGjeQ9Ozr1SUdPBStor6aMhRuU6ia4OwpDGZMqIDjx3gsUQTfgcrpzTxSYVWxhrjfP0xuT//UuogfAWpJuoGsmnl9UGby6qjnyCYTfV23irbiKQ9mXuaB/cp0Amld9ZbtuRNiGFBevoy41zgUbBK5mPWMJA16UKeGvsc5HX9QsdbWsl5zJH5Tp9jx1yMUMlu3nOmBLgpyAr+b/co0AHtF+qLF8FwDSn5PqIbvnn8mcFPxnuTGNhV2TazU5d0tVWFVxvqVs2R8TyJTtdb2zT0VNkWkhKHTIwZvW6bDvP09Bzoy2vaRwdg+DHtX9pnskmlOMUemzb/HLAw+VbncvIBnWhdz2/7o5ZskEX5ao9+jlmZILE2oi/THO1I0XrPJ4co/NgAz1oiPu9U5ATZSsIf20nEYbgG5j+zMfkU0Ev/V7tNCYRUk5L6U7Zg0E2cR8qz+1GwOdVejkKjWNQF6CbmL7qRWMBhCCq+K/ZJkQDED+J/ijC4Te0+siezNbRl/VLKVhLJEfmtkFeK9+9E4C3dduNHnyC0QdQKpjPGNMgZhAr//lLhDAQ91ArSb4sI6ATQWsILlgTMDY163muqcJgB2GsL7kaNkOQ9nSPKb8dQ3CzZYuMHt0CkJKF+nzfXPdQ91JNawg8zLNUJ5ErqZ68A9VmZJs4S/1TYBcljtkeDGMRMYNJ63zeSbDxlgVbjfxdE6HG3DQWb1gjoRcA2vnfzONjYVP8KKjruQaEs4Bv+e8cIjCXIP/7HrxDMVLVSokaLNV2cTP6Gu2/bQN1Z+WqXY4dQlBmlL5oDt1zoKPF20if+4E3EZQAq1h+7XJFBoQLeC9IwoFT9PrMj20T9cZVCmnZOhHDdzYlKhkLLfI19lULOD6YE1F2MCu4vk3TAAcFD69ZygXgEOO1awl7bfMxY4Wb+Jr4ELDmcIvZzs0CJVb1vE+NC/JS5bdVmhnvXbchdwV+yI758yCm0epoz1x3lCezjXsJaE2D4Sd0Ci0OjTK1ZmXqiV68MsSH9Woon9lSNaGzLedQQTyGILfl+gj/fKJV8uXO2EpMssXC4Pmtu3jnhiGiTbgcihgBsTZVv/x6CWJg1yAbCI7tF+F2JQrdeumFh6AyP1+cm0+SATcR3o2vDeOQ9lXrKL59A1AT4F94H2t1p9J0VYr6v8kGxSfB/owLOAYwRpT6aN8NcoLGhHtrOS8Qo1YScL9tq+lDkSYlm1hdzAMwtPRurEtsBxWScA9rSfuVwBBnJKt53ykmVQcF+2hKONfQ9vWL+X+Z5zV2pT0fvS+2YpCGR+p5jzyzsXeBP2w8X6ZE4qXaeLz9w3AXsi1veY1tMSBjoI9LTanBs7PBzzw7OEIRt4Z7ie6tQ2HxE8wu7Q78M2WigUhJf3mCYZdVKonOfOaBt6W7Wb+sw3cx0kl42Zu883HH9EsID90nEYbgG5j+zMfgRiSKyb9tNXfxwu5Kuf9N0gBXUft47z3zgSIxPkg+vdMR1oSLeO/5dfZDRIS7KPyNMkBFZWq9Sr92MCMhf7ysOYbxBgXqeWn7tfeGBYXqOL/dhyRTBwv5bkm2EacEe6h7TOMwVxAq33gbVfCx9oR/iV/8Y6AThX8YrgzSwDIlq7lenVJxIiU9izlaEhOAIiT7uY5NogVjQd7ojszycBfGyxjO/GO0AgdPv5kMyQewN2ErmH8dcqVmZNssHryS4MPkClnf2VJRUZN5Dg7OPIKQEyQbGMsssmHmVNpJuqgikQcA29yfbDKX1TJ9aXyujNNBY2VrCAuNAwHiFVsImixDcAeVCs26CWFHYGPqCvleHdFQR/SqKLtIsXGiNMqZf63TEkeAvvwP65UD1GEQj3wOjbODl7QfrMyo4lUCoLstislmFebQT314bjAzUoKF/zzb/GYEswFPSVvZRsDzYX6tK2yW1cOFLqoNH8FQBbLg+owqGSc1B8B+TB8ZFnRC4KusW4kTlFOxiasZTmcWcLMwjw2rLbY007Qf3Qo5NkBjkL+Z2tm3dOODKCpdrUm2hANBCywaqfKEclDpzNvcM6GHJVo5393C0UVGmSw+zvmzAdc1K5kfWYMBBgTbLf8cs8FjRZtIy1wTV6F3DWio670DEBc0P/k//XOAIhSLHGxM08Bnhdu4ysmEs/C3W3pY7w2zc/dB3o2vLeL0wxC+TOqs49A1VNpsCgjRF0RxAHq9OqkHpSewLs2+GcdkNCCuCN5sQhHWdUtpOZvRItJktfptj02SUNP0yzn/jJMl9pROiftN0zAHtW+vCcohcBC3hK+Jbz1y0XfRakguXELUZ2X7ua+cVnVUMa1fKDvGQuFGdL8pj/y3IfZF67wfLLNA1mWbGfvMEwEH94ke3b34goDW1AtZXW1npMM0iugrKXc0oyFr2V5/wmCVRp67Xgu4pvCCMP8tOw3GdAIVHwyKSOaholHPGZpJp4S19y0pya98M2E2JZsJy6jHNYMw/rw6LHMFQ8Dum448hVe1x3qa+a8c0gE3QfpZnk3GJDfBO9wPvRIR9/TJyGuOwReRlQT6mU8dchSm9XqoX+wmxRLQTuyu7dIzVtRuDArfFAJzYnSrLIo5QNUzBdroHgwC8eckunkLaXfl0nDO62nL4XEAJ+AqqT8tk+BndE/cyyl3FTIkew1PnULFVvW9X7mbkhZFl/Zf7U9NowCn9Uqq/gzTQDfFeiiL6Tdy51OdiwltCKEQN2R7eC5pI5GHUMh4T91DcJbE3j3N3dJ1oENtHz7eTcYh99U6Pf9Mo5HCwS9NGxgj0ONFmzyaaVdC5fcNaKjrvVMBtlW6bS8dhxDSFFvovyiCkVf1mhmvfJUzMUOKG52+zXJlZ3WqbY5cU+Dm9Yo5CmngAFeQmhivO4VDADTEuvwurdJRU/RbmFsdgpBD9Sp4Xu0T8dfUCwn9jzZH9hKkuwl/DTcA13WbKCrMIuE2ICu4793zUdNUOptoS1Vg9KaFKxgP/EfxN2UvGC7sMwAnsItpXpnD0abl6W+oT3MCVbY1S+meefNBdkEbiJ4MtoQkdQ9Nm84zQMbzfB6dfQwj5Cb1q/g/TLeAFwX+GA64Z3SHpRqo7s0DFWVjXZ8fDv3ixYcFO8kOWYIhlpAaye9MlkXmdC/J39x3pkFjHTjYT8gi8TZRC+kPfDJUxySKfG8sc3GnlP6YHt1RZ/HyDq6q/q3XIVcUy52OHQP0FgS+aD6tEhGTwd58e6t198V1NDtZb9wHpQfkH4ofjALAA/QK2d8NBtE2cVqp+E80J2YGNatpfgmHArel32n+PVKBxjAryR+Ml8AGFR+vmEvlIWSm9KuYa2xDcXOEG5hfLKJkZ1Sa3U49NpGW1U0faC9xcpFHZbutiw7D0Vc1OjhfifJAdkV7Gb+c11C2520v6ThNk0DnwSt9Cui2FOMU+gkvSGJAdsFA9fsIVyVFQunOym499gQjBw492+miIYeE2k3byABhd6SPyK9NExZVMk34Weu8w3EHlUptLv0zgLaUS7xK6KMB1+SPjGsIx3YRU25vDZ5NcnGHReppH53y0NIxPkgeTfPQBMSKeW07IRKlVHB+vXup50FWlbvJP/zyQxflS2ofqWd15sGPLN1P8Sfml6WqGMwtciC1tc9MuuzGxPNQDk3PjENwx5S7L5nLQVXkhzS7+atJx9G3VGsI/1g2VEakG5nK+QaxZxXPDmnrQwIxRsGujU1PpwVDRSv4fSyiQBaUqxivPbLCt+dImys+GEGC81Au/Ss5A7BXd/tIP8xzYNeVu/hd3QOg5UaZLU6+fLNwx7WLff+tkkFXtAs5qmwyYaNF6zj+HVO2QWfJeWn/XWMR9zELqc7t8jA29Muoj223JUbFKt1fbSU3oCd6Crj+OYMwR1H7+X+Ng4DnNaosL80XQLdUexwuq5R3UZUEO6jvTLdhF7RL2E4slhBGlDrJztlmFeaFahn4anUXVob3qujNvbIB5xTIaQ/tUIG3UA8qW2wHFYLACHutG8Xg8Pd0uwnfnUDRd5Rb6Co5t9LmtPts6t0iAbZxrZ9dCjLC9bZFenhOTaNxY2XaWP5MxmFW1Msc36wDkOfzKT+ZmIijoMfBK4n+vaMRh2DKyA7c0xSGpcqJGnl25YHz7A9uf+6ScZYVm+3aiaHhhrSfvf6dUmG2Ze8Mn31yNzASOXhYT/giwacxCrk+CWPgpnSLyDoto7GHQcppui2xZgBDinodvw3TEZYlvyjP7QOEFoTOaS6cwgAWUJvIzss11kEkAE+c661yAZe1e2lfTrMw5qVrHKpO82Xnpat4iVtnlzJjAZppfxm2FPMBT0geXPCBt1APKltsltWThS6qHR/BUAWysPqMKjknNQfAfhwfGQa0QuCrrFvZE5RDAYmrGU5nRnCzEN8Nqy22NIO0H/0qOTZAY5DvmdqJB3TjgygqDa1J5sQDQQssGvnyhDJw7tw/uXckVuAfnepZcmS0Z+wKCzqJdgHCMG/Y+ljXRdLkXwz6vScEo2Af6NpJJ3ZktilcjI/5NoX2YJ7tC0lDVdMQyv3ruKclZpDfnY8oMOMVx1oPvLr8hrQDIT8JyngWERMw7kzqraZV0xWeTbuPoRdEYUB6vQoJB6UnsD6NvhnndDMwSm2a6ZPUg7F+7YkuIAOnQ+C+DUsNJhTz9I4MKujWMbNxLljqKcfkU3Ruum3qAAVEg3ALzDpp0vRCAU/c7lkG9Lchjv1tCQaxB6StrynrYwIxRsGujU3tY8HTZdpY/kzGYOZ02xzfnRNAFuOsqwmMrPexJ9QPaT+twsVnBCpcHrzidIcUClmfuVJBMANpD76/neYhx7ULaa4N04BSxArJDzzDwNOg+hxe6AKXkGItSBo/+AYlByX7zfqYJzQCNRtojLzC1WN2frkbOOG2NBYeaX16DdKgZ8XryZ4tgjDyMF5K3m23QJfVD5wvW4VjAVRUmwwvncMlB5W66Tsc8gEnRV7MrjmDZeelq3iJW2eXMmMBmml/GbYUcwFPSB5c8IG3UA8qW2yW1ROFLqrtH8FQBbIw+owqGSAl46U6mc7cAxB3ZBsZqvhmtHMgmW8JGkLzlbcUy7mvyfJhc2VqPB4MtmDn1Qt4XowDgHNnbS/pOEy3sAd1Oi0P7GeBB+WbPPvdtuEzxHoon71iczEnGKteDl2G9KIRT83eLRODhoUuPF3YAsTCcArNmigHY0F2KEyZqrlHpeNFTtwbXGYVkjfPPE59AuGGxSqIHr1VgxSnWQop6izDMUfFryjPfaKRIhUKCEqI56XzkJtML3uV1kHwRLtYa4xj4VP0K5kfSMLQ5wTbHI6twoXHpUr5/WslZjYXhMo4r2xX5dbxSt0//ONA1lR4Gatpd+AHtWv+SFuVITUGtHqoH53nJCKRT9zvHIMS9mW/zO1p45RTMXx+PA5WYXVyBdqob83jwZYlijj6OFZDZgW63N+MAxQnw/xfXZhtcGTjpWs5Lt2z0QX02zk/7SKx57Fvfe29AjFlYw0eTv+ZsjCncWpZHm0TIIIgGHlvDHaBFyDaiB8II2fx01xMSG9NE9UiYe69Ls2XFcLxn/ieSIP1R9WbvV4d9YZ1x3oauY6pg7AmMfvY/4kS0MbkqolqaeAAV5CbqW8rNBMBlNRL7C9N0lFT9dtpOx3CQTP0WnhuqUORMpQaqf1r9RZHAqX6eb+9sxEzJIupDvxG1fcUqhnfyNNRo1RLPglvBaCwRvSqvS98R/QjYE/8zIz38pYVyxlujOaRx2GsL8n7xkPhNwXbfW59o3E2URuI6hyCMLb1b0mfTMdRV7JNb4mNHZPkw4e7jQ0tMqFXkMtYn61CdIaVW+3OiVJhsPf5D46u+bNRlgU7iQ58szHG1P4Z7oxmgfNE+ziOGCO2JTNtiRmLeCKx02VraE/ZYyDXJKrMbj3H4AZVnpk/DVWGdQIKG4nqLPNx93V7ecttAiBSFLroeozDEeaAmih+izE3YeSEa+hrjbOFB5QLebsc1hFX5Ero2wlBkUbBWwn5G6Q2NheBuml/fFcBF9TPaC7dhhCG5Lq5a0xC9JYkqz9Zv+FycLaEn4w6aDfxtrFrCB7s84RnZAu9Tj1ScQLBr/59C/JS5bYF23mLDWPFhGUKWS7do/QntXuo75iRsNbDPe8pLWhHkfNEn0mfuQYlRXGOPNvdIrHHJR78ar8y0PBHPT9vfhyGINfFK1jbLXIhlpU+Gc59EjDTYB/of80S4nQGKBpZj+w3pINFawh/bSMBhoTrGH7opyVm5QqJzv6ldhBB6g6MGg239GIR3+2vPHJQVkUaWH2N8mGVVN99i4sx4hRwYG+Yv1wjcTa2K5hOXlJUMlBK/FroBvUCtZq5GTv1l/a2Vf4MKw3jkYehr60+XMMR5lVurEtsU1Dn0A9rSQo1EiH3VBrJv53n1IOn+Vzq2DPBVke6uW7t09EGVVxOq5s2ZwWUt8/LfdkmJPNB3ugvLZFRdqXbWZ+c46EGMC1uiDhpB5K3ZEs57r3SofdF/hjvmGJglqVe2d59FiGRkhwvL3+tQsHHtYt9//3SIQaEC1nqbEJww0Sbma/MU0dwc108SO+tY5UmJJr5frljAeZAGyh+vGKhVkUqyRoJYUchM0obqP49o+E1FTprv60CUMUV60lsHaJ08mcveBt+cHMioICLeL89c6GXddt5LDySAScEjg0rz8JBthD+KZl6BbZCRkTq+a98Q1GzJepJ7hgXBfY0OrlrTUOQhnAq3/n7wXBwZ6UbDS99c+G3YWsILlgT4BY0Gw2q+QaxxvStfwhIUhKwhtVvDMsvc7H34L7IfuyjRCZ0m6iO7at+KDdtDxhM/ZexV9QLPQ/tA3A2UMtY6/xCdIaUakiP3QLFoZNda38+LSLh0yQria65g6EHUBqJGm1iAbNFq9m/DKNWMANZnGxrnXMzVyQK3QopQQHnVIvIrniGtcPBXhkauWFnITNLG4muHBcFoyWqSR8tQiAmR4tI39zidPJnKuwOm5RmIUQWO/wKKQMh98H+nEs4BjEXZIi4ztlncnK1HzyNujBCMmJhmmyaCbIEsnGvrT6JBzUnYW/9y4jzhYJw+qosryG0YOKhD1gqOAfV46UuDerNFqVyAE/JC8jmQFNwmUv9KzdXhWcg3n1LydNkkkHLzRs51qQGwP5sDsmWZANnTXocWJ2mtXOh70lK6AdQYhG+PNvcJzWjNE/cSrmWAeR2Gd57SzmW5adgfi0uKJZ1MgA6XOtI84TycP8Mvxk2g7A2GDxsa5xmlAO0Dux7qacwgwE/KWs598WC9Y+MevygcqUnvmrsqwlSJEIB3+2vKAfkxxDffApJwwXC4EpdCp9B8yExUY9pKqh3RcPVbpxLzceVc9CuCMr4ZgDDEC4NbUtwElKXoD+9q+lDROIBWmyL2DbV1iE/rT5JRuSzkAvqfB/UddWTkO+pangnICIQPzwKPFblQvWOfDr+FlV2dCxv+RuSU+Em1W8Myyh35YJwPgwbWOZgNmWvTaq4kwA3k+k/GH1M86EDhGoZn813RWZkW1ib/CKw54Ub+Z58FiAxMywuSqqMZuAzBFv4rg2zM4aAP73eLNK1MkG/7Ft9IzeDo0xMbQwIA8QiAdr8OvlH1OZRHpy/KYa1YhHq3FtJdGI0R16Oifso5/BiAM8NS01XxXLE/226qSdgksH/iSq+ARTVsGT6OS9NM4EWtbt5izlmMgP1W2ierRIBlnQeKcmaEQIzYzG66R5sQ1DD4YpZTi1WELaQK8lvGNMx57R6i2nLYXBUpzTb+B/tU+FjQWpoTowjdGakeykP6ce0AyFJTu3KxmORR3SrGT2dtwQjRVo4KsjnZAJBykhPLgMRE4bOiyk5WadhIrBfTcvdZpRjxc9dG9imAMLwTgjLqNYFZUN4GnqfqIe1o+FLTOopUmQT4D7d3ik3hTZB3py7mAPidDfcfU2bmOehYnAPKCqIJzQCNF7tav2G5NLxDrkbOKG2NBZebm2eaJYltgDuLaupMoUDESttO5nHhPeBjlz+rhCjJbBk7q0rXCbkI9HvqSoJxsEScW4MS80HxMJEX6y9SOHDVhckuumfzXJBZ9VvTLru4vGiZOoZDxjToGZwK/95C4FwsMO1awl7bWMAdqFr+Z7MM6FHEE/oPkyCFVbVTTs5+gKi8JIlm8krDLOh02XriJ5M1mAWlNvw8cMCZCeTnd5JLK3ihMOk/6i73BNwNjT6So+4R4SnpbrtG4gmBWVCPZ+c3uyGBCSRS0zqWVJkE/A+3d4pN/U2Qd6cvIjnhzCyDbhYT61jEdeBLl0KqEYUx1QLiVoss/GWgcqJvmmg4zBzKqvtvq1z8TPB+hl7aDfVMhXKeR4810GnlbsMLut1R3EkAE+Z+0yXQDcEeqlfTlJUMlBKaH/Zl8RCsZ4IqfvXlzdygBmdr2h2hSYgjl09GNYxp+UqSf+swoAHpM+KzRhF8BSnxXttL3wzQXfBa5ifOBLAlvTaqc5NIuVXZS1+fQsyUzW2NWttbj1zdYZkOpkvLaIkJxW6fDvtR5GTgl3OWFx88SBjoI9Jnxxj0EZ0WklqXWJxptW6PRuYBgVlQj2fnN7shgQkkUoM+nlScBPBDj06TSeEs5X6zZpIAHOlE1z5SG+sw5Bn9fsdCilAUEZFO6xvXJLVRsUqaB6t9EM0Rm5L2S9tByRiQfs57i1D5BaEvowPWSL09vRqCQ+bN6dFUeCLKM7NckBnZXr8zhyTMScEjv2K2WYV55XKyzkqASLV8oS/LLv8cgTyEai92uxDkPakOmn+DEMwc3GPjGgblBBR5+AraH+9I6AGsWopjg0ytGY0+/neOcLANnSM+zurYqPxpwQfzU7ZMpWmVeuZPi2g8GKgT2hPLdMBBsP9bnzdTPKRF3XPvAq5B0VGFFr6j71WBSRRa9zL2YMwpGYJLKqKjeOgh+V76e5tE5Hy4b477qzmhMJR/8nvDQPzYHMdCDj/+OeBN4VP+G8NNxDm5Z/5LjwzsHLVqgkvfIU2BQOKqmgqyaL1prHaGX48MvBEhb5Niq1zoZeVuji/+hCWASVlm0jLWCZFIzEKif/+UlEj0cmcruhH9Re0XyydSOHDVhckuumfzXJBZ9VvTLrpNwTSZLpt7bzigGd0eotpK+U0RYKhP4m/iQEhNqVbnCo9wCSiBMu5b/1SwTTFvE4ZGjLTweIALwpuLWJBliVOyC4MwtEShNoIzu3XUDfTfa/tfC2DQPOAP2lenXKg8xZqCP6scwETIUvpOpwSofVirV9vaq0jFYYleii7LXMFF4SaTf6NclHHFf8snSwy9xFiJVZHPogjodbhCrk/PTIkxnSLiT8M0tVGJSpYyi21h3UAOlp4jr1nIFZFCiiPPVbBV4T6+M7541GTxdvYe6pUdiGE9P9cLP2jMeP0awk7HLNA8/UaObvtMkCmxb4pvWoFV0a2Rf4syjljkLMlmlmunFYRdjUOiftNwpDGZWs/md/BcFBH8Cq5rzkC8AfUWiieWBJgNxBv6g5dlpBmNX07OEvy0kHCJQs4bg2jwdchG7iPXXZlokHuXfvMg7BjphhL7X8MI6FjhbpdCtg2pWZU2mkrOGcFgmFKiS/ccrHwVz0fngqt0tDWAWs57h0yVReEmgi6ZAyOJ3QqmF8YI0eQdw1YHK/c0tHHLSX2+4wTkFbUT/kurNJ1RhXbDV69QWdQI4qr7b7d5yE2ZaoIH03igYLx+Siu2eOxpyTKcAGk9AMBlFR77C68Y3CXpW+Jf/yGEVd0PimvvHOVxmU+KOnrYQe21kXuKP88VwDXdIupDvxCVTJlGn3vHMPwE1TrP4lvBEDAVsUfiG/tV/HXRStJ6hwj4Vacpebf6cJgJsX8Szkbkgag9qXfKP/8o8H3ND7ILgzC2AiKenzevBPBFxL52wosrOPhA4c6SE9tE0EzEZ6dC2jiZBPlur3P3dJ1ojGJDQwNrpYgh3RKOQ/Nk6UWhAtZ6mzz0NYA2+jLXDOXUGItaQj7eCORxyEJKAuOY9CW9FupT1wT0fLUuohqLJXnwHOeSrle3MOhNiH72P+NQ+g4GmtcLg0TgJdUeyzLqCW3VXV1+rkvTbMwI/QqqZ4cMyBHsGtoe+wz8VfVDijp62EHFrf0nim/PFOwwyV7CXooM8U30AoZq2l34vIAD2tIe5QwgPORj6v//DLFJJQ7iA7cAtHyJbu5jhz2kUIlnX4Jv1aGgVa0umx6ONZDlkVK3Du50yC21Mp8+wizYOez/ewJbW3hIGOgj0k7KCYVQ9DqSX9sInBn1RnZ37wQseVGmS8qm7iGBUMF+9j/PbIiFtU7W24oByXHkA7Ny3jnh6GjvSiIPzzTcWNAr9n/3SOBlsA/PE68UuFW5I68+g0l90GHXo6Jjx3hQDflymkfnfblsjb5TApJw3Hnp6oID5t0d1EEtYoqv8kGxST2D2t9CBcVM9CuCL7dIeCWtWo46TtF9lfV5euoywjHI2dl24heXVKBp1AqmM8Y0sG3pNvPOX8FYKDjtAt4f41H8GdxaynuTFOgh2Qb+Y/pwrFHFf0rOfuWQ+E2cYsZn+yzcAYhGjh6HWKBZtTLWO6MA6DGl0n7KbzcE+DnFauZ/74D0XYkOvw6WEDw16XbiRs5UxFRs20vjg85ssHXdSo9/z2zUUf1Lhi+mCKRA0QquH8NC4luojl4mL8s46HW4c/4Xw3zIEIUisxuzHKlRlXbuRotNYYBkzoeqaot4zG3lTq9a0nW4IbE+ngfzsMQxvRrvAoPR7eRBMEPuDuNE3A3QSr5fijDIOc0LigfCULFxtUKOe1qRfemVk2UJh4ZY+Hn9d+tHtzyVfb1bok/XUfAd6Vvr0lvBHCxloS7qe85ArHThRtJihyCtGYEm9n6OeZVdnTN/3lbknLzxwV6eG451oI20Tv470zSUHQVr2177NOgE3Z4Wy24baMgxRVqXSpel6EiAa7JGunmBEPFD8yqTFc01Uf5LztbyWMkknFPzd9olgXHwQ8d2qgCxPIgCs26SABzpRNc+UhvrMOQZ/X7HQopQQD2JEr5LnzH4bYxz4wKLwV30FNraz1aLsOhMwXLqd9dpsFmBM5oOo0zUEcEu6mrqiW3EDBEu1ke/XJBV7HPqLvddjEnBTsIv7/SleMxemlZX+AiYmJhmykfz/NAwwAo3T6JNwUnYS+ty4jzhbJA+qpsXyakhIflqonvfePgZxWb/Ou4MLDmcIuIHj2TsUbhrB8oP3KyRbMA/yuP/JNxV0VL7PofoqEXhboIW82joOfnbH+JKEwygOeVyy0PbGK1ZiWKCM79VsSFZRv9zn0DISEySQ4OHkz2IQfVu13+XRIhksSaSNptYpHHhIqMe333ZtUSPYkZj4xxEWNAr9m/bCNB53SLqRuNg7Bn5Tp9iyiBQ/UietpLLmy3BMSx2iyKScPhExC+TOqs5kXzFYpdKo9G48VUFSq4753DcEdl221KuOFghzS6PI+t0pXH1dp9qFsl5zc2NYqp3hljYQYBiimemBJwpoR7qf+IN8PX1H+uKSslsBHjtVvZzikDcddVPxm+jVN0Z2QLvU49k5HWdNmLGN+z9oCG1NoJX19jZaLBOlj/XaNBRhW6PX7MwnEXU4nqDAhoZ5EnFcn5TskGItM1zx1rLXMlgqFpDQq9A6Choy3vbw49QsWigUg4vgzTcfLFOgkeGCIBd5Db2L+tcuNhJw2Yue8sE9UnBfrdLw3yJMYFSxkmAoxwctS6Gc8dFPPVIq6LHZ8dcnBHNam5y0i24Fblzr0L2ceE9sQLur/qURKiwGTunXtcJnRD0e+pKjmWwRLhPgtbKWKAR5WaOUl6dZeGooAeCs+tNwGXtKuxMMODJfaVWm3vXJKgxnVvrlkqlERB5zQ6zS995/HW1CooXlxH8VZ1qone7ZaRZqX9X4g/c3LxduXaCFsN0rWHNcrYjtnycMbB6ghf3ddQx1dsPxh8HYKEJ7XbuVv8Y3VmVEpMHwwCQBfVHj3vToblgSNtLl7e/dDBlgRLGL+84zUzYDlZfjgiQbcEq5m7XKO2VTM9aXgbuXYF0vCP+H9tI0HiFstpXxiBtaLW28nO7WV2EJd6us2/bQN1ZAUKGMtv4qB2hco8yo6jwIPEewlem6VmQDQVj7kfnLJVB4XbeS89UkQWtJ4q3yxz0ZfV3u2oG7Xzd3ZVem2ObeNV9hTLec/NJtX2lM6LjmxDgIbALoodOeWBIPdkC9gLiQEBw4B+TMy8AxE2Nap9it2TEUYU7a6tCkITwebBilk/XUIVh6ULiE85NmEWBb9J7zxTFCcjPBsJTF2TBMOHy5kvDWIVZ4QuGi/tQuAW1YqNzl2i0REzeQ9vCq2mIcfVWlkvfWIl8sdamapsEgG3dG/J700Xp7EjTSxIP1giwaZFW60uvTMgNvRazG4NF+FWNTvZ3nyBZwHzq0q5X7lHIiYlCmkPrYIgQtH6eM7J41AXAJoYr7ohN5AwRLqIn91nYHfkH4gfnJNQl6VOKc9tFtEWhcrpiZqxB2anlMp4r30n5fW0z2leXFbV9kR6uf4d45SX1HqLadtUcMD2wCi4bkxT4cOF6wiKHVPg1nRv6c6M5pAWNY2vaE9ywlFmcW8qL42nIaY0ipk6HIJxEoX6DN/cc6FnIzwbCWwM4pB2tB+tD+3DxWZUSkwfreJwtrQKKOqdwxWjs6w+Sk284rFH5XooZwOM8CLE+omuXHaD99Qa+IuYI8ZBw9l5OC9M94HHlEt5v20XEEYEX/hOfNMFRlWaiH5ppZfVAjrK/b8tcgAnFT/NjFxT4UYFHmiunadB95SLHC7r5SZFdQQr7C79o/A3RL+IHw32ESb0mrhPvQYVxoRqmfkvN2fmptWq7Y5d4xCzJMudHozmEeaEboifXefB16Tr62h78XAgV3TreFtsQ3FzhGvp71wDNIImC71P3OJhdjWNrq0KMsJQ5lUKbW5NczDDZZqcH23jVCYFu4nfXHMkw6AsH/g8zGMgx9EreA79c5BGIMr47ozicaexSkkqnBKh9WIsXy9/7SLRZ8V7mN95Z2OGoBqIumyikQcEG5mrXNLXgWIsQGagKCPBdiUbae65Y3A3MBq47niDodfkigme7fRGpcd4W4j+vbPhMwDerY+ddsFWla5rfDnhMpTHv1kP+nRnkFQVn7lvDXdhR2Qayf/cAkE2bEQnHtlCwJfV2tiJ+gUWNtZVXs2u+aK117XPTLrud3XSoAvJfgwTlLLwCO/pbwQAEPcAKsmvfEfwV5RfGJ79U6FGdM/oD61SoQIBaU/ZmkMHtIMA6ThPXecEI0Q6mS6NMvB2Zdsc+wizYOez/ewJbW3hIGOgj0k7KCa1Q9DqSX9sInBn1RnZ37wQseVGmS8qm7jWBUMF+9j/PbIiFtU7W24oByXHkA7N+3jnh6GjvSiIPzzTcWNAr9n/3SOBlsA/PE68UuFW5I68+g0l90GHXo6Jjx3hQDflymkfnfblsjbYXApJw3Hnp6oID5t0d1EEtYoqv8kGxSTXH2pMGBcVQ9CuCL7dIeCWtWo46TtF9lfV5euoywjHIrel32mOLVJBh0S7yHtMI6SWdHqeKcolIASnpRq5fiw38baxanifPIOQ9nTPLU/sU6AWdXxbORuSBqCGdKpJ/z2iFYd0OpwfPaNRZnTLGJsIk0DH523f+Fycs3QndCs4L+xjEYdgyylf7SNxs+Xb7c6tosHB8h3fLgqJdgGXFVtY/m2TQdaWCti8/POB93WYyI59YTcgByjb/I9o9pSzRt89D03zoJbUi3ie3MDBFsT6aboIAUXhUzrb+WuJggE2NLvYrzwmwAc1rmkOnMMUE8S6CWurhcchhAU/uB998mEW1XvNblxCgSP0msjb7DJAhhFbaSk/NAdnRvSeKK99U/DXZL+NOggygSdkOrisbIPRp6TPis0ZheAwIhArWd4NUsUm5Xv4XyyX8HbEz+gOXZaQdnXd/ghLI2ahJxGKWE/9E1WHdTo5T1nzEKbUyxzerIORd7NN/118fLKAlrEreC+px6WjNJt4j7wywLe3O/k/zFMVhMCMu19+XOMBt3f7TdqJoyHm8M8MmkjmoOfUOVjeaAYE1RNIbSx+uSbVA6ErvDrpshXDUD88TmmWhZfQz+166YUiJGerT6yKCUcBIhCf+IpoNuPC0do5r40jUDfV28jfT0CTI6CRrv0qGSOR4/A+vW38M3BHJEp5q+3T5cb1qulpmkVXMkaELitb+GZE4iGLmfrNUpGiYQ/Yr8g34UOVn45ZylRQcPUkb6yLTUMBE1B+XOrYMvD2xhuoevhhJXZguCvoDncWhXIFzjwr3PYk40He6FsItrEjgJ9sG+zWRWNyaDqNWIiD9TLB+mwa+QdFR1HfXM75dwSjIWqc29mDJKT3Htu6bvwzIUc1ixi/vXOFM2A5WX44ImC3lPuZvmghc7Q2SG1MrvzXg/OwDrw6uWOQ1lAb2D58Z+E2RKrJui1UNnUDW96smymBwZZlq/mvPDYEFnULTC58o8CG4JuI3ss0A+VVkGoMDr3SMCfFeRkrOWYwVwRe/arpZhXnlcrLOSoBItXyhf8Mi/xmFJMBT0lb6RbA83EerStsluWThS66TRjRtGD2NStJP40Ssbd1jz1qP1NwMiTLGX5tk9VXNP2eeVpGQHVjIM48Sw0DxYJwjsr+7JIw9qW6bDvtR5GTgl3OWFx88SBjoI9JTw0XVHKA7tw+/PLCF6R+/G0pcmS09+wKe9qJdgHCMP/Y+ij3RdLkXwxqvSeEo2cPDL8NoqehI+1pCD9Mx6SDRx/5H3xihMZ1Owi6JK3uh5VKzV0dtCZgIzpbMZAiVyAXFM8o3l1ChNIV6ohqjQOw9zTazC6bdadFdTQrKB8Jx0DTNJ+oX+2TMCem+myqSWKRNqGPPC1P8SZ21kcqaLsIwLXXYJ7tz8kXVdWw7qm+zdMAh7Q67/nL4VXkhIVrmA4tU7UnlRsIXvgTkUbUX+la3fJgV7FJTu3KxmORR3SrGT2dtwQjRYopXkzTALbUnunfnbJg10e4Oh1YiIKwt2e7KDvYgDVGEc8Mzt1nJaPBjvjLmEbwsGY4O12aaZJwBiWrGR88w/HmID+93Syi1eZ06ujPDMen4SNJeFhunHORZvELib7tM/TGlIssaynG9EIx60qK6YUnYSJa2vnczZIARxS7uO85N2Q1VXo8L73SYIeUf1hfOgVmNXRQq1l/XQMwI/Xbaa6Iw2CXpI4om+2SIKbBWqm4XzUnJhZBuxmeTTNFEyfLmVrNYzEHJH6Jr72jJJWA/qosLgFxAFO2/1wqKBbFJ6U6Wb5MQxRjMe/pXj2GlHMhr4/IayKSgecBTyl/7bcgx+VOyR6No0QmdYsoT/zHUVaDnH9dfph2tWKQD2n/GSOVZ1Q6KK+tJsSEpcqJKp+G9KQmKAt+fr1idYYFmlkfaYNxZtSK/f6cxoCnxI/Nug1jI2FT/FxIu7xjEUcFWtl/bCcQ9gUrTIoul+F2JJp4HnyBZnGDaw6pzt3SFWcl6xk+HQPgVyH6uH6dAnTWhBtJa6olt1V1ZPvIvrxjMCP1q5krHLLg96BqCJ/d9tCGZa7Nq/pxBgZXkbsJ3hwjENZl2y0ePPYQtuR+jMoNk0SXNQtfvTpF8BSnhNqIu23zlSbF60zLCVKw4uCL+a6ZwnGiJZ2eOJ9y05W3BdsZni2zccNlejk6HLLgcoDOWe6Id1JHUjwbCay9w+EThat5S/0D0TfwyygOnDJkh/Wqnc/tAwH1Y03/nhpJsNFncWv5myzD4UYQG2nvWCKx9nRvzYpZF1J0Jw0IuD9cV4BnkQq5r9ljMDYFXzxvXANxdlHKCGos1ealAjrK/b8N01H2NLt4q2xikPdR+pjKjbIgxsRqeD7r9dd1dNXvuX9sY/HD9/uYTyxG9BS06nyPrdPghgWa6fhKoQYGV5G7aX/tJwC3pZotHp1yQNf1agl/rKfB50Ufr0krNcSkhmDqPQ/9R9SDpw5s6tgysPdkS71reeHh1rSd3q0LE2JRYiWfKe/8tyG3lEopXzxmROKlC9nuiYZlAsF8H1loaQeRJqXaCV8dM2FXQO7cP8yiMBc2Ssjv38JlhMcdO6tLKZblp3QLmb99Y1FFxAs4vPxmpENkjx2KyAdjQaPceFie/yOQBiebvQopQ8QTEW/cqgxDcfaFCgne3VUjFKdayjnOqaflR5UqKZ9cVuWyNSo4bhyzlPMAu2kfyQRn4UUEO0jLqIdDlbEPTU8t8nMmpEoYnq0SoTe0yLntTpEl5AJGmD1aKPclMwW6WX39QjHGdWrZn73yU9cFqutMnyYwwPO0Othv7VMQZxVbiY+IE+CGYIt5r52S4Ha07Ps5+xZCIacFyll+Lachl4VeyS7tkyFWlMsc392zBCeyXA9YTXzz9CaEC/n+2SLBkxTaKQ6s8xAWpdopKp1CweVibD8qammS4ReVO8lvrXORVeRKCM6cxqRDZltY79mHpiGzWXkIv5zj1Sf0P/h+vTNUxnTq3G5947BnQcqpTx0RZnGDaw6pXt2j0SaR+lnf/WJARlEeTOqtc5HX1KobD/t0B/GQYQ+a/91j8Fcgj4mebCJBNsBqWN6pQrFW5AsJ+F80R/ZX4bpZeywjgaMk+knuLGYQhnW+Te9tgoSXQCqPOSvBcTD3JFsJv4138Fd0O9iKHRKhIiXLaR4Jw7HGVSwr3S+2YvDWtct5jz2hUKeUS8kqOFHRkqTbuY7sowK350ibKTy8l2UygQ+tLv2zY/dV/j28SEJlkuGb3MsZduWBJigLr0uo1gVDBS4c+/yGdELg3jm7eSZQ4lHv7Ft8ZrJl4ghNLIt4A8QyYdr8GslH1OZRDvy/KdblYhHq3EspdGJ0h16Oifs4h/BiUI8NS01X1RLE/z16qSdgktGfiSre4RPFVAG+vP6IVgUjMQvMehgTFZKgTuyvqFfVF5DfHY2vFUJjQnS/vKsJpyGyMI+4G1kWNTJEb5zrndZVA3DvjywuAaFFMsAIXetNUnAnRXv431yDAIIBL8uuTSLFVhW8X4g/cjKxJsGOLYop89HjZQ7JHu1igWKFe6zfrAIwc6O9z+g8zZdUBlHq3S7N0tBHJJiIW9nGAMcVfgzL2XblgGOt7e4PmZeCMwUuDLv8hmRi587d3j2jgSdUO9nfzNNDRJcv6Kyu/KMQBiSfKX8dE5GCFYuofw234aYhyqlPHRFnsVJaHqk+PLchFxVryd8pE/FXNaqIX81npPYQWuwOm5RmIUQWO/wKKQMh98H+rFs4BjEXZIi4ztlncnK1HwydujAScmJhmmyqGbIE4jGvrT6JNyUnYS8NzJgX4MbVK2952xQw0FdQDi0MXVKRd2FreA7s4tFSJdsJDozmkUbBrf4Z+5ZDgUbV7+1v7aJVh1Wa2T89oiQmdfv839xzFCLmeT9JLD2D4HaxK/nr/4LRpoAuGy69QnBnlApdzgxmIbEjfV86Tv2iEQMlu/kebQeFNxDbrd9c09DHdIlY23mHhyHDOa1du5jnoCf16WluuUazcjRe7Xr9huQC8Q65GzixtjQG7m5tnmiWNbYA7m2rqTKFAwErbTsZx4T3gY5M/q5AcyKggIvpro3jcefkaxmf+Oe0NdX+KA/9opUClQtJ+EqhB0ZXlQ4pDzxXATfUui0e2BLRZyVqSbtN4oG3BMveKb8EQNBHhH+LPj1yoBbBjzka3afRVtXayX6PUtVzgY3/2EsjY8EmdP6Ib1zSEXeBz806OTZBJhUJ2J74tvOTgmg6La1tprUDpv+tL6yigacEKglfbJLEokFoSIqd0jCVY91eHh+JsqGWJGtZH33HYZaVOk0aTfZAU2XrOc58E/XxdyjcaO9MF1QCIS89Do3z8lZVL93NmKOkY5EbnHsJgaMRRl8OeLsItwKzwdt4Dm3S0PYEuvjeacbk9IQbDC6LNSdB5KTajC79ckFT9GuZ30wmEAawaBh+zYKAUpd6eUkv8QYGxvSafY85YyHmBKs52swi4SY1HokfLLfB19R/rinKAXAgZ0TarS5cQtHXZRtJ6h1TcHbAi3gK3LLBt2GsPj3vU5F1cgXLeU4tY3HlhQvpPgyy8UbRzuz9XHdQM6MtL9h4TdOhB9WrmF7Nd4AnlJ4YDzxS0AcVjtkOzUNB8Fc9b29/7eMFhmXrGRssw+FCxWoIvj0Ggfekn8nf3HemUHItKKje/KeBR3XLOBtpYYAiFA/47t3HJUaU6w1e3UUzMEP6HqjOPMNwQwU7eZ4NQ/QWdetZbtzHQMck31lvKzE2MDVk+1hezadgJ2Qb2Fv4wVCXoGrIHw0W0faEapida1WXtob1/inuDZPV9mULPR+MAjE2MCqZL4jS4AZkf69IrwB0pYO02+0veQLx1xWKXM6M9/AGteu9Tg0ycBakmas4O4ZD4TZximl/LTN1hhUL/B7N4iByhXus3owTBCaTPQ/5nAijALdlb2n/mSKBpwT6TPv/IqDT5Xoorsx2IUGSfVt+DvyCEKe1S1jLLRIkssUqSJ48xoGHhCs5vmjnp3HXDeloX1giodeVbz0v7XPx8hSLHG9sA7VGlOsNXv1VhnGCTo6pXnz3IVeF6givPVbA5gVOaD5tp0WS0JsYf9pFZ1BARLr8Ls2jNQa12o1vjCYStqSrvGvv05XGRUu9qUthB2JHpesJ731SQTaxixnuPFYQtnQKSbtMszGzVhteSftU5EKH5MvNy2/zFSV0SjhfLAJkZrXP6A6NAlBiJVwf2VpTdqD2pZptbk1zcRZBG7iejMLRsoV6fN+8g8DHM41LCE0Ng+DH9GvtDo2jEadAyolb/KLRt7R+2V/ZtgB1ookv7gqIFgPioU/N3m0SIdaQP73dLKLV5wQr+CtcAjNgc40sSe6c0tFX4S89D23yIYMBLt0MPaOxUvBuuT7c9YdxEjraWV49RwWjJcvpn/3BwAc0uPhqqEdg4xGOTAtvRWZh5AT7WB/eI3Amt7vNSrjiRMLRfgxLzdIAxoVraql6FEXmAoAeCVv4ZoXT4aupjnxC0Wbk2nmraXfgV6Vfi60blaFAt4VvrItNg2FXAU/c7i0jkgd0a9gOTTJ1c4GObB0vtmKQhka6eU894mHXFevpjI22RYKm6Gw8z6eFIpdJ+ylNfMCBd6UbeE+tU3BGh4pJnrhHhKVlW/mP7UMB9WOsO36evSLAxzX76a9pR2A2lRrZ7lxyxSNEyyjbXQP3scJtKAyvjNNR9zXqyH6tclCSFWtpLqiCwdflfr2aDWX3gVO62ilO3cABNxTL2WtItuLW5I/MLpnjIMaUWhwvWkE2MHRViwwvXHJQQ/Ubeb9IwgFT9Sqo2+xywRbBWvlZu2XmMka0jinfzZJRh6GKCQ/M40DSZLpt7gxTlJdEuouNH8FQ0Ha0O7hsTVPgF3WPPWo+k2AWoS/p3rnCABIl7f99C/JToLZ1b+1uDaPQh6VOyD5MwvBm0eoIX5iSEQdSPU+NfHxS4OfBK0lb/QLQR/SaXB8NRiA3dYoZntm2BWVDbG/uDv1SEdVUS/iuLLdEtXWuOM6dc6HXFkuMuvgD55EH2G08i3gCgbeHm7gbqMCk5lEOjL8plpViEercS1l0YiRnXo6J+zj38GIQzw1LTVfVYsT/fWqpJ2CS0e+JKr5BFNWwZPo5L00zgRa1u3mLOWYzV3Q+KM8dcmXGBG4peXt1U3YmVJ4pfg0jkRc0qv0ejTOF90TaeT54N8IGECs+XT4RlUXztP+IX/1DpeOEG4mOmBPkYwCLPU4dkoES4a1/2U9zc+GntL8oH5yzpYYlmpwePQIQttEPaQsNJ3EXUjwfOS7c55WDpWuZOygmtUPQ6xiPHvJhs8Dpbe7YVxVwZigbWoqN9ySz9G4cuwlHQVPBLsj7STalI2SezauNJqJVF8lYDaqI8oQiAS89D8hmJBcRDvxN+EfBF1TKWU7NtCeh855vDZ1tA3Vn9ZtJH11GwFblC0wuHNdF0yHuPC9/ZEeRNBBPu28Nd2H3FeodbiwyIKelLigfCUORRsFbWbhLZYeHF5XuKR4ZYyBjJMvpSs1TMQc0Wg0LbQcBI3UbXjgbNSLQ45GPqb+MQ6AG5ftJu70ToUcUew2b2Ia1kgSt/9ubM3aEFZGqLGpJIjCCYD7rytnSMaeFK1g/3dPA10dImyo8zPexF7U7qVv9w9AHRe4Y36wDZIUEGgnuzHYkhYcc3KqKjfJxpgX7WZ3NkkA21VqInjgHJcQEW5yebBO3oWcN+FmbvDeBFzQqub/t8yDXVE/4fszH4deU/plurbRHQVJeSulOfLchh/S/zY0N4gDW5I5pbg23QOdEinhf+kHTA+UAqykbiDeEAqErWT5d4kEj9Rq4z7lCwSbRWrjtagRHZ9eRu1kebecAt6XfaT48YoGioCv5b9zjRJfFH64pu1FxcLdkf4hf/UKxo4V7+IodY6D2VArdS+jXlVaV2Ys6S/IWoUZF67lfWfNhd5Q+yI8p92TD8I9ID53ScHaXbE+ZPBhnsXaBKih/CSKwJ0XLLPv/IqDT5NrI7tlSobBXPe+KT61DUdYBaxkfaYPwUsU6CW6NFmXkBFucn5xztyUznExJ7szXgfc0Stl+uWPQNvRv+H7Mx+GmIcrI3231hgGTiq6pbjwXIVYlChi7bFJAQhRqOO5NEjTXBAu4e09md4FlAKt4f5xDMDP122k7HfLgJ0Q7bI8dptCGFQ4oqasl47JGhesZH203ALel32hf7ONBhuAr+W8d85SXZDqf2A8FYWDztHtYLi2ToWNhaQzLOSb0t0R7KArd8hFHBd0+HQuiUuHiJevYSw2yABNkOjjuzMZhF8UbuJvN09B2gzk/WBwdgiQnZbsZjrkj4ZYwygwezDIxtxWuPc3NsmHwRzwvLj/9cjDHtZvt+lmDkXLFWpmqbmKRBzSK6G4NF6RQYyxJCL9cE9ATZRsZa48ykcbU6sj/TNfjV5UaaG8tJTYRUk5Jie5c0+F2RWvZblkX5RMQ3qwu3PIQRsRLCM7vZafldFCrOD4tMkFHBHq9bhwCACegavne3AbQ98XLban6ccN2VkX+KM+tckX3ZNooisxyATalHokfqNKAFwAr7/gKReCAZ+UKHS98N/BnBT8Yns0TMJe02s2q31PVVxUtnmnLNkKB4iTbyG/Mo1H3NV7JXu2ycbJhypsLCLMwN2JdbRm8XYNhE6CI2Lvds8VCsOh6CuhG5Kal25kOyXeFgiO9W38+vJJxB9Q6Oa/9k4k4y4st/oyy8WYA2qgObLLmVRfJWWj/fDLBdyc7OT8dsBDXNVloLximQvL1/kxLCYaz9SJaGmmvbdNiZ5UZuc5ZN2OiNb9telzmRbPgX3hqvgHmBHHAj3wPyDYF1vA+nUvY4lUCkLstmtlmFebQT214biAzUoKF/zzL/GYUswFPSVvZVsDzcX6tK2yW5YOFLqpdH8FRRaKg+pgqaBfV46RuHdrNMvVjMKg9iv2TEFblvY8oS+KyRZOBqGnvWfMA1kX+yW4MxmEGFNvYP7iTQMfnbb9dfTzzUWOEa50O/HLFZ1Q7aPv9UjBnpWrJv6m2IuHjaQ8+vlyWIKd1W/jfaYNx9oAamW9YIsH20Nvob6yXp3FCLSgcr0zHgTelz/hvDENAkhT7aB6twtWC1IoZCi1FNkAzuhvo/nynICeF68k+WRJAhsE+aD5tp0A3MJpof7uhNnFlcKuZD32TMeMRKMnvSMJQ5wVOKb+9o+E3sVtpWatxBjbG8btornwjhRMEX6iq7IJV08AI6/po9wS2FLrvqW8g1GLDUCjJ363T4Adlmyh62BncUwBOrEvZ5lV3Bf2vKEsiAJF2NRv6bxzSYxckLu29qdJU85DfawsIsnB3Y3x/WT9MM1K3xB9MrEkDxGJAGx0aaEbkp6BPrR+YRwWFpx1KW1p8tyTTAa8o+ijHsDfBHw3aqAOE4jAK2ZpZN4OlEgh9LH6dJoQzRt89D9ziEAYE++kuvHMFY3Hp2d484WegN3gqaU8Nl+VmRXt9j3xCIVLR+xiueeOAhoCb2H6PZRcRRPCrmH/MA5H3ISrJmx2CkEP0Osj/faKBl7FaSVhPNEYGFkT7vV9NklDTJPs5Tn0mEecgIKXaWdbEc1ZLP4lLFbRB16UfiC99k7UnZZpYTozzhIImW/hv7dJRwiUtf30KMsL1twUbWe5J87Fn9FpYDtnycMbB6ghfmJIhB1ONSwhcHGOhZxRLPevc90DTNFpcOlhAQpLRbh3v3cNhYTcYq1yfibEhR3WLSa4M8/EmfDQWb1gnpOOh/8hfzWKHMAcpvGmP7OOQZzVJye+d88PGBTq6/m23xOVmHl1/DfWnIEMqCakuzxNgUyBYna8oF7THEP9MCknDBdKASl0qz0HzIHFB/2k+iCZFIzEKjGo4EzES8X4LWyligEeVmjlJenWXhqKAHgrOXZcBZ8GKKZ6YEpCmhGupvwjTkIdkr675axRUhKfU2q0uLVMVJhU7Ce8o1/CmdJqJH+nHFELA2Ts5+xZD0TY0zygfHMcgx+VL6Er59+UyYJ8c3zz3VTK2ado9fN2XtbKBzn3L/FMB9yROGI7IYnEH9XuZDwlTUSFyeQ/+Gq0yMLPBaEl/eYNx9rRK2MpsY6H3pG/J39xzc4US2bn8jyxnpINHaexrqacxhoVbODoJJ8IGVZ6ZbjyV0zHznkvpPnmDcXYlOr2PTeLRUjE+SQ7dI1GXlNlo77v15AFlZekobrkGwrPVH1x6aOHE09VKeE/8AoGFlcrLOSoBItXyhf88y/xmBIMBT0lb6RbA83EerStsluWzhS66XR/BUAWCkPqMOnknNQaAbgwfPRb1UgdfLW6MQ5GWNU1+eZuCpoQSB7s4X7n2NIJR790KHIIwx8HqCCvMh1AHUix/yS1oo6FjhbooO/3S8YdF4jYQbVYhp7RbiZ+sFuWgU20fvh7pdiDXxStY2y2jkfaAGgkeKCPxdgRfyZ9NI/ZAB+l62eu8srUn9e/4bw03EfdU68jaLaOwB4Tqfbou5edlAloa2S8cw3BDBIs4u2xj4Ob1jmg+rRIRk8QKHOurdddFdKRbmN/Mt2BHBds9b42G9DYgq5yvfQb0Yrc4PP1P8SY21+V6faqJQEF3cYuYXkxDNfVVapiPHPPQd+APa0gbVbBR5+Rpue99kyInlEpaXl0n1cWXXy1v/ZJRR2X9LDmbkNLgggAonU9I1mVWYB/sOtnSJQPBOk3a+LeUB+ZIa9h5SceU46VuTFssJoQTNx7cP63jIEf1qsiODaLFhMcfG39P/ZLhFxFqOa88o1GSxArYzpgi4XekmvycbWO2AWMtaKgbvxLB1kUbiXuPolCC0BqI7ryzZUel261eTTWHYUd6u8nvCYPx9jTLuW8ZEvAHJUtcyo6jwMaAmzi+i7E3kEBEO1wsjXJAR3ErmY9YwqBHpWscjp3CQPYkzinJmhEH5qfF6xjP3EI1EybL6UrNI0D3ZOoZvmjTUaNXGu94W1VQUEcAKLi+XEOh9rFp2Y5YEwACJrv4bh1ToZZxaW5Ji+JyJbb1m5k+OfIRt3XamSod4oBihNu4vo3jQQf3iT35nI03sWcFf2lvbAKwIxW66T+4YtDj5ApZmp2yMXE3PZ5KT+0ydYYVe9mryaKywgA7aQ9MkhEHNus4fh0DV6AHKNv5G5yzxQLBKIsamUfU51SKuK54pkVllUrNXx2Vd/FXetudvj2zEDYl6mnbSdbhNkU6eW7doEBHJgsZG47GgyExUS9pKogHRcPVbpwbzcc1M9CuCMroZgDDgD4Kfa8VVvdGZarJnm3z8RMAL0uPiBMxpnRujPpJ1yWTVDvfeavkQQSm9KvdLi1SwGOEG0hebJK0ZnXruG9JwkGnBU3/2X+WQMFHAYtJnlzXIXcBG4ieSfIAt+W/SO/do+ETo/x7CWw9g+B2sSoZnr2ngheECsgH0m2xs+RqKYqcEtWgE6xP/t5JsqGX5Q8J6y1D8FfkTv3fuOM1x9Sf7Tt/UZJFF8lZCD7849UCwSi5r9lj8ZbEO6lOfMfgdoXaWGoJYUYRU7pb6e5ug7GFlbodqs6m4FMQvrkrmNdkE+TeTTt6YDJVUICL/TqZ8mQCkQ9NT1nXBMbxT3yrKWKU04GLLIwPEcNXQ6CO+J4oZiXU8U9JT00S0eaEO8l/vDflM3ZLXjgfBEAQt3UfiT5NV/B3ZVuY3vxjoCIlu3mu7ZaTR3XcPghPlkHhNnGLSf9ss6WGFQv8HiyjJCblGmzejBMEJ5OdzgktaKOgx8EqKY+pI3GnUMr5TyxCcaPkOsj6nCMBMCJ9X5pO7UNRY8FK3T6Zo/FS4b46jFkWpSNlm1nfnHeCxRBN+Byv/DLBM2U76cuNQ0THVAtIPsiD8DbEXr2aDIU38RI6Guq+vWGxJjHeijtNV8UyxP99CqknYJLR/4kqvvEU1bBk+jkvTTOBFrW7eYs5ZjNnZKr4m+xywKbFHijp62EGBsZVen2ODTNxZhTLODrNUuX2cCu47myD0NZkq/84fwVR1Kc0eqgfPcOVJ3WPHfoec6BHBdv4b0kmsILkGU+pT1fmgsQQzw2rLLOwx6VO7bo+suByhWtYP4hD4HaiKT44PLyTBCeVG1n+rcLFQ9DrOE88c2DXpkpJLA0TFYTAiS87a4ljJKIRT83faKZFx8EfLdqoAsTCYArNukgAc6UTXPlIb6zDkGf1+x0KKUY10zAbOD8dt+G2NZ6ZzxmgQiQXnknpPnmDAZflvym/rUPgrjv1+RqNg9CmlbsJG6sFxiV2xniaG4xTMCehKqn/bENUF9Q6GJ68coXHpdp9qSulQ3amVP4o3h03ALel32g+nGKAxyR7rQttABRTdUv+SXuVQQSCFZ+oDz0zAfdVO/iOTFfVwgWrue6N89Vy4Y1+GXoiUoF2d5voL1zTwZYli6hKOFZAN4TqaC6swKFXMi28+Uy8Q/C2xbuZ7skHRUck2yhNnJMDp7V6KR5NAsHhM3kq2m3tMnWH1QtprgmD8CLEeujabNJhs0WbSA+8V6dxE/wYHK+s40XjZR/4D90TgfdUStxvbAPwAtX6iboshTYxw2p6/b9tA3Vnxatp/zw2wObx/1wsXfLUM8YLvC+/ZHYh5FRvuN/pI5HnoSr5fjySkOalWnyPfAbRBmRrbakLxFZSRpWrGT4ZYyBjJUt4jlzyZfckqtk7TYMg1wUPr5h7hSFhk3ArOX5sR/HXZT8ZjpwCtGakm61OrTJxAiTtmzoLYtORdnQf7W9tAgH3lF7IChyCMHYx61g/iJMwt2Otb0183Ee1AoAfaH+ts/HmVf4ZX3xzZIcFuvk+3MYhIXN5Dj5eHeLFYyYriasssjAXxNqJr0giMQcVr8iPfNL2JTJN+ByvfDKwY2RKiduNc/CCFIq5WiyTAHelm7hqLJV2pQI6yv2+3IIhljVqaduJEFFSFTo5aoyjwIPF20jvH2UnIYUV77pvfWdgNrU7aSsdspBHEGq5ztlCILZxWnlJG6XnJheBuqmfaWNBBnWqKCooEAX3RHr5fn2TkbNVay94fwWQUHflH4neHeOgBrFrCC5YEsE3JYsYb5z2kRd07Ps5G0JyUObEyh1vjeIVhiXuyD5J80C29WoM3+zDMNaDOT5J/BijQOfBK5nvqSOxp+X6SSs4YjBnoUuZTsxydaFyHVt/Dv1WIcc0+j0bCUdBJtUqS+4cMhEGdZjoz2zTd7Fj7TgY65mHomflX/gfvXPQkhSKzG59A9EWFQrJv2lhZnGDLkrpTtynIEdVy9ivKRJRIhV6mM7c0gTX1HscLuvlYwE0VeusL70zhQfVf4gvDHJA8/R7WJ55ptMmxUsJaP81VhYXhC4p7zwzwLMlC3gqzAYQ9qQ6GQtN85GXRLqKzTpF8BSmJHuYC22TFSbF60zO/UMgRnWvLU7JwvB2dJ3rOVujQ+AiJPt5/31yZYd1e4hPOfIwNrVvSf+dk0C2h6k/GZhMs3DndFt57813gQfl7hgvDKJkQ+Ve2Q6NcnFlY83rfi49w3CndF8Iv62SJRe0SzmqbMJwo0WrmA8so/cl1w4I2G9sN4AHNEtoD9xXEFbwGMg/LcOxlvWbvV49RSMzY+qq2a7pg7BTBNu5/+xWwVaV6ywuDbJk10TLSGur9AMBlLCquO+dEzUHldqtbwwmEIcUKnkLCUDFx7UKOJmb1RdWhvG6OW89opDGYYtZ75zSVfZ1K4jPvbOUl0Arb5nbdSFkpvULGT+pAoG2xe8ZjpxH8KZ0y5kf+cIhByTpb8gLIqahpsXPKF5M07G2IRuITz0jVMKGq8jOiJIg1vOtewlcGKOkJ8W7CW+sA9GGUMoo7x0jAJfUDtmvvaL1oCO9W36+TeYhd8FqSX95giEG5NpNGkjmobbF25iuHHPlUcPtONnvLNNgE0CoTQzN40TGJJvpTlwTATLVimlumaX2BQIqq6l/ffNRN0H7OW8pE4AGpaqMLnyyBNc0/1lvKzE2cWVk+zje3BM1BrXbyX6IJjTT1yqo2+xCwMbEfilpO3V3J2Kki2mevFcBBiXbjdrMAvGyZLvN7myDEIfEyptoe4UkQYfkG3gPKQOR1qFr6b78QtFSJJsJCt9AQnQRrD/YS+KGoPdVfykOXTPlh1XrmP9cxmA29MsYiyi3lATj7WsJHRxjdCe1Olm7/cLRtzSbPNv9ErHHYUuZTslTsfFyGct+35mycWZlOimvaYMB5+AaCT6oIrH2dGr8W1wzRyUyTfgcr9zS0ANli2lvzTP0xiQKyN8Yg/Bmgcu5DxzllhFTPkvpSizDoTeU3yl+HfKRNyEeTOqvsiCG5Q9YTzsUZiEgRZupvrkj8WP1us1ubNMkFoQ6uP9tEpUClRq4qGtlQ3a3gbtZfg3TUbMlejhaCBIBFiAqmS+I0zDzV1u+SWuFgRGX4C6tL/w38FfV+2hOTFfwdlSbeao55lV1ZS07OTuCs6HnDaUm/jnzwdYRGpjPHLP0J/W72K9N11BXUzwLCeyt40Qmxas9Dt1z8fYlikk7/EJw5xRqjc6JUwHwYy2eXh7pshGWFd8Jj93SVRbkCilKiAZFxHWa6M+8UufgBw1paPu8E3AGRVvIb90nEYbgHt1qLMOxN/WayGrppXfRR3sKKeotQ9AT1Mporz3ysVaR+ojfzXNwhvCbSQ//ZEeQNMTqmD79x2B3ZGsNbwwmEEZ1auifDVORVmW+zY2vFkf2EqSKOU95Y/GTJbt4LngXRHKRvw3v3efA9nTaDznfwXBQR/Aqya85A6Cn1VpJju038HbEz+gOXZaRd3Q9Ph0LY2L1t2V76Svp1+WlcRvITzzCkMKF28iP/CJkJ/N9D419fPNw59QPaR+NMxGGJY4ZX3w2IKcVqp3ObTJBMVNlIXHfmbKRZ9Qbya9t8zXSxAr5um9joRYEWwgPvHen8AcNOBiffDKhdyELCAuNIjA3FRuoKsinJWWVSs1e/VQHYDd6us27OOcgJ/H+DLtv8jF2RSpIf6njUfeQmwjO6zQXUTBEu8g/HcdhZtXbXW5cQkQXtHu8j82yIXJRWjlJLzQnJ3flSwneGWMQ13GLWZ6cIqGmICv5fgxXwdfUf64ZKiUgwFblG93LScfTpVZJLM6NJ/Em1EutTv2S8acF+W8p6uZCQedRihmfbLJRlkVOyI8p8zEW1a9Ivz23UWcjOT44PLyTBCeVG1n+rcLFgzAOO198NiGntEoo79lSsJVjDf5fbv2DYddha5kbLPJBh4SK+YqoIpEHANmIbxgh13GiLZl4L61XgbZRC4m+7TP0xgAbyJ8tFwVlAQ65jt3lN/Ijawo5Ts2T4TMgXwsbbGIxRtW+aU58oxTXJG9Zb19kd4HlcKuI32xiQRfEb4l//IYRV6Sq7I/Ns5FClatZSToUM3c2JC7NjV1yUYd0r2hunIJhd1Ar+b+MF8CHtG+uSWvVIJCH5Qq9L00TseYRjxpfWBOxRtWK6R6Zw9HWcaz/aRpWQsCW1V8oL42nIbd0Knwe/KKwBtTKfBvNo6Qnw5xuLXx8soCWsSoJHx2ysedEjhg/rIJwlqXO2a5sAwWhkn2PL2+ZViMWYWpJD903YeakfhnuiCLRNkWaXJ4sczcRskl5CC+tZ4GndU/4Hs2SEcZEX/hOfBMBMtSLuA55YWch4z5Kvb79k8VmdeodjlxD8RZFyyh+yeOws8Xb2H/KIdMD5QCqmH+dZ2E3BevNbmxCgSdF/iie2UOhloXuKNnrpDfH0mG6OW9pYxX3Zdt5Ws1i4SZ0wqfg3efAp0UbG2hLFERBl0TrzS8N8tUtqV6NyxgTAIIly2ka3PPQdnVNHnmPcrLFtrTPzWxMg9WHlX7JXp2mYDZk2jiO7adQt0dsf4koTbLgdrRr+f8dw5H2NJ4Zb61CdIdVqii+eVNhVWMdW38eTPMA13FqeX99Z2BWREuN/xxzobNEq1n/DMYDYScMCBj/CCMBNyEL2X/dhxAG5Sq8brxn46YkqsmODfRD9QNqqu2+vWcjtxTbGQttwjEnUfqYSoyjwIPEq0kfGlE2cSVk/7jP3EMwI/Rb2f9sQkBTEGloD7lCkTal7il4OgRDdnZVan2P3DJF99XvaF5MRhCGdQrZb72C8MNVa18pKpG0Qdc0Osl+DVLVJxRfGI5MI2AmdM8NTL1ScSY1aW+oP3NiMcakzyl/LQJww2RaSEodsnDG9bps3zz3UOfzfF+ZnDij4UfUCvhPfbNhExRa/ByM8uBX/WTWX6lSofFzect/flmyNYfFnwl/PLdgVjAaKQ68doCX1ZtMn0gip6Ej6ZxKLy0D1SZV+yl/rZNRUhVbDG9ccsHy1erIbr3lMzGDK26pXtz35We1q3iLbFJAQhTKWD5Nt0BHoJhpb7oFZyFkpB+5Xx3jpQbVe2grHFNU0/R6yMvtU+FylTrYjWshBkYWlUrJyywiIWc1T2huXVKV9ySq3e+Mg4DnBQ+vmDtVlKSGYO+pH60SoBfUXz1trafQVuSauH6PUtVzgY3b7A5mZmWWRRvJL50TUxchP2w8eMZE4qW6yd8Mg7A24/3P7VnogVC3ZX9p/5kj4ZZF61hPrIYiV/Rq6UqdMrHQMh1eSk4tomWHBTtZGyzzkDZ0Sl3+nXPF5yX7OEtcN6YhIy24HK+sw8UnpfsJn90nEGdFKrxu7BNREtS6yc5dJffRck6uiGrsNwFXxep4vz+ChDOx2tz7iMdkE+T7yM/r9ddz5ACOHA3od0XD1XoIb9zS8Aa0+thryObz0pVqOJnfNHdncqSK2U9pYjGmRduNH7xCQUdQKpmODILkl8Vqm2nKdZARg7SrmWttQ2F3wa8Y7kwj4TcU3+m+PQMFVjGtvymbsmJQMiT7OFsNw6HXVaqYWvnxIKYU30jPDaOkJ5N8fzn8HZexZwV/aD/t49VnBAs4T+wjtIc1WpmaeXP1YNcdP75f/IJzF2FOrd+ZVmQi4N45r+0iQfekyogPrMeCxRBN+ByunHORZ/XriBuME0HmQBqJTtxjlUb1mqlPfJUzMEP6HqjOrRIR1pH6WZ5ZEvDm1b6MLc1j0ePEWwg+yzQDADTE/7je/cMwI/RrfW/8M1CHxD7sj/0jkZexW2kpPzXHJwfl6w2PrXI191V7iUrM40CygAtdLvjz8FdFep87q0FV5IcA/oxrScfRdgRr2N78ArD21G/M6v/WkCZ1/ds5+xZCcUdF2h1vTWNlhyWL+A8c8jA3oQ9K7z2TwHaXbE9YXBijoOale3lOaSuvaNXqSG6sojGvy0UNCp1CweVjze8qTi2iZYcFO1kbLVPwJ/RKXRpN9kBTZOsIjg0T9fF3KNxoG2km1QOhK6iujaMAJgVbaJ7IpkVllUrNXx2Vd/FXe2r5rmmGNGIBHi2PfWLQhvTLLC4conTWhMppa6oVZ5EExe+4fu1yQJP1+3hP/FLwYxBpaA+5QjCWRXp4iF81Fla39Vptj7wnAId0qz0fvTLhFhDOqDuNZ+CnlDr+WWmVNGUDlJ9cKgknNQfl+/iOjPOC9mCuTWy4hrWSBfzuOctiorD2tXvNSqnQYQcxG+hObWNRZtTPSJ7sYlEn8yk+SfwYoiB3lA+tDs3XgQflmzwfzHMQNtFLud59wxEhM3kOLq7t4wWHxTp5rgmDkfaVLv38eCKxFhQ6jJ+sR6YhI3xMSD6IIvGndE/4Hw2SYfIUiryKDVcg8vX6WU98lTWhR1/uiQr4hlVDwdtJH41SUPZnaiwLKcElU+BfeH4qZfcRlFXrKN9pBsUl5c+IP/zyQTa0+kgfvQbR9hVLCdk6EQZHBlVKbY8NMjFnZd9oXkxGEPakOrm7TaNAxnR/r1kqNcF0p6UL3S890vBnFTtcKh9TcHdgi9lePSJgEiTdf6hPciJQkiWfKF+dg8GWJEvoSvnTtOcxy3gf3cJgdTMpGq1c+Ha1o6HvSV58I0F39NtYjwyGBSPGClmanCIwgTO9/i9+/WIxYyVbGS95g3BSxPqJju1mgKew2snOGCPnkEPpeXi/XGOhNxQ/HS1tlxH2RAs8b1yS1Ub06mnufUFnIeM+SklKLPOh9jVKvY4dA/QXVerYfmkHYQQQX3g/yiVmIaRV6zwKLJdBZ2XLyf/8sIBT0c4K6rlmFeaEWyiJmlVTU+cRmxjfDcNRxmGuzTx8gtEWdUup/3xWZJYVW/+oW1FwcLaEmr0v/efx12U/GC6MY3EiAE/Jbi2DBXOGGUx5iyZBkYale9mrD5JxZy00x48p8lA3tV9IX92nUAfzPdsITLxj9Cd1z2hPfXeAZ+XrWA84piCmcUvpPk0CAVEiqQ4OzlmyoZdha3kOaYPx94TuGL7sdoEXhJ/J3nxztlBiLSlggbOytSe1G2nvrZKUIhZLOD9M0wVGJIoZDwmlVyAzy36ozn1iZWZFe32OXQIQQhUa+F4Mp6TVJGt43+rxNxBE9Pv8L+3SRQfhKol+HJM08/cqqNvtksFWVXrYLWsl5kc29Jp5y+ljERdhiime3VYQhnUeib+sIpDn0M+LrRhF8BEztOvZTikDAcOEK5iaHMMBRsQbCTrd4mFHYawfqEv2QvDWdKq9b20CAVNliiwe7NIgd6EPSk8ok5A212xPXXxcQoFX1A9oTwkiwedAyulvHDMBs+UqKOqdAjGR5z3P7w+N5uWHNYtN/bmD4QekThnePFPRA0WbPJ9MY+Ngc40onK7tJ2UDoSnZ3s3nE4bk2yh/DGMRdmT+mU8N8Weh53qbPb9dk7AnlRtdjk3iMMLR+ojfyeJx15SL6L9LEdMCNMT6LC8NMgFT9TrNb9ySASawahgPHHKBIpQaqf1qBRemEqSKuc95hwNHtWsp31gSMNb0yv3u3CKRs1UL/mnKJDRAVtR6rS9NU5HWpT8arzyDsHe8pebf6cKxpjTpixrapoaBhtVraf5NY9FmVjrYjy2iJAMkX2nunLPwd5IpGq1e/DNwx5RKSR/NpiVmVEpMHr1CcJbUG/mfuVNRsFc9n5pOLeMFhwV6SXsJR0E2NFuN28+Wote0C5i/rGIzYHIt6BjrvWN1JlVbOeuMI5CSFyvI7txzJUS0mnkWA6r2BQNKW5kKLXPFZkV7fY5t4+FWBT5o7pzSBNckCyiu76E3YFS0f7lvDXdh9zVviC48kgEmpUp5p8NNQPKVijk5qxX28qKm+qnbLbMRZ+WrmJrMAvDHFHupvwgXwIZgK395q8VQsSflH4lvmefV46f6XM5cg7RnZAu5mt0iZVZVXZ9973HSUOIlCzkrDSMxxzEaWVod5mAWdQsITowDoMOiLb8YOEy3sSfUCln/GSMBNjSeGM6tU2SHVaooupwioVVifY8qTlzCwdYBa5jL6YJR4sdqiT68NoDmFZ/IHw0Hp1HDHDxIX1gjkcchCol/bCcR5uVLGCrIgKHGgcvYfn20VmAjK26ozjy3Iffh+6neSRLgB1V+aD5tp0Gn1a9Yz1ohNjEkhGsoz/kjceZkawn//Lb0MzBI+J7McsEGAVo5SS83Z+am1artj61yYaMlq5heSBNg1vVryb+o0oBjVWsveduxcdBW4M+LvikCgTaxa+guSBMwN2XLuGoZw+HHZSlueHuGQ5EmVWs4LlzTcLOBGFweneMAcoTqGZvMAhQnM4k+SfwYooA35X+NLCz3RUckOvhfbSKwdwR4CV+sYnHlRpy7X3/9koHXFC8sWw8z8dYkC3jefBIEQ0Q7OL+sYjNgQ12ZDK6c0tHHIS89D62TUVIxuExNbAO1ReX6Ga7dYWVQU5oCh7G8tyFXFMudj+0D9BY1qjjKjNOwF4CbqMuqJbdVdURamW+d52EmYSq5n8ySMOe1/in/bbbQtoRuKTmPNEf2EqVK6cssIiGnNLo4Pp06P/n1Hok/XEMAt6WvS2uqQXEwtoArGctuA+G2tatJWhwzoAbVq71OzSMBdtXs+znrgwIxhnXP7W8dE2WHtev5Wh0CBCYUr0hO+JOw1tdtr+18bFLxZ0V6XevZ56IXQMsoTrhhEcf0KonujbKVoXc97i6ejeMFh9UPCc/dYyGHhIrpH1jGgwe0O5yfrEemIbNdrEmfrLPFJiWL6GuNdxHGRTrInsiDMBfkjpnuzVQTMHP6vqkvGYIRN8U7uW8Z9sJ25N5pbg1yYZZQSwi/2+RzAOQUupkbjlPxxyU/iS+MhhFXdHtsj8zW0bZlysndahX2Jqbhu2l7LCOBoyULmE/8RtX2dMrN792XwNfEb6+JykFwsJeFeq0uLffxN2T/GD54EqFSJcsdT6ziABZxrf59CzKz0VLBr+1MTXN1h1WaWN5c0jDChJsZ/5iSYDbD/d99fCxSlCeRK7mfHbOgNiAuGov84jHnsUu5P90CZaAjyQ9fHzmzYQd1vwkPzdelFtT6Xf4M06XntDv4y1yy42BDHExIT01ngTNkS2l7aUDBEtA62D6M09AC8Gstfxz1R5FTSw6MGg8zsafl6kivfSJFshXamW4J48DHJNpsL1uBNkH0EKt4f81TMCPR76lP7IOEMlfeCpvtAkD31crpaToUk3a2QbtpD3lj0ee1a6kOLFYRdnUeiS+94oSXBOv+CWvhcHC2hJq9Li2C0dbVG5zNLVPhBnSr+a5l7J7HEaxvyCoyUmVSJsupPpnyUdZFTsku7TIkJhUPSC8sx1DHMx2+TXxtN7EXdfs5Lw1iFWZkW1ib/HYgR3R7nc5tNiFQI71eWk+t4tCH5TMn8Ly3YcbUitnenaLQ06D/DLwsd6fhI0l4uf6YI3BXgQvZP8ljcDc1Wxj+XAKlota6CZ79sWYBw+tLqe5pg9GDBLup223ioHaFyjwvvKMR1vCbSM/vZRYhhPT/uK/cB2B21bq4K9jCAPewakh+yUIxVnUOKel6pDN2plWa2c65YzEGdUstH4xC0TJkOm3vvaMgxnAq3+mrNfRAl6UbPS4dEsUnBfosKh5zYIZUmy1OXdLVV1W8T9lbNkJx4iV7TW5NczDDZHqZP4nzIKYVCzwbzAO0JtJNrknsrNd0J5Rvaf8dd4H38MtYn6hi8HbFqkku6bYFZUG9W35eTfYjVzRKOe/tF2Am1V4Zvp1SZeY0SogbXWMnNTPNKAjf7QeBBzRKiX/dhxGGlEssb3xiodYRyggaLNV2BQM6uknqyYG1ZxUvKM+d0oQXVXp5aoyjwIZQmmkvW9Vj5XbV77lfnBdh1wQaya6IwgA3BTtsj20T9cYVSsnoGhWWNtZFzu2PDDJF9bGL6Q+sRhFnICp5C0yjMGcQK744e4WBYDb1v20MvNIg8="
};
