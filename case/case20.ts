import type { CaseDefinition } from '../src/engine/types';

export const CASE_20: CaseDefinition = {
  "id": "glimhurst-peeper-2029",
  "title": "The Rocking Horse Has My Eye",
  "clientOrganisation": "Gimlett’s Eyes",
  "clientSector": "Makers of glass eyes for people, animals and toys, since 1871",
  "supplierName": "Glimhurst Ltd",
  "proposedService": "Peeper: a camera that names the colour of an eye, with the order book, the oven and the reminder cards",
  "dataHeldSummary": "Pictures of customers’ faces, their names and addresses, and the recipe for every eye",
  "contractValueSummary": "£24,000 over three years",
  "decisionDeadlineSummary": "Friday 26 October 2029, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "A retired postman has a glass eye. In September he took his granddaughter to a toy shop, and a rocking horse looked at him with it. Since then he has met himself in a pike, a bear and a fox. The firm that makes the eyes has a new camera on trial, and the supplier says that every eye is matched to its owner. The postman does not want money. He would like to know how many of him there are.",
  "managerName": "Hesper Gimlett",
  "managerRole": "Owner",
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
      "09:00 NORTH LIGHT",
      "12:30 KETTLE",
      "15:30 LAST LAMPS"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "The house in Quince Row",
      "kindLabel": "GLASS EYES · 1871",
      "city": "Stourwick",
      "summary": "Four floors, nineteen people and about six thousand eyes. The drawers are labelled. The stairs are not to be hurried.",
      "tileAccent": "amber"
    },
    {
      "id": "place-02",
      "name": "The fitting room",
      "kindLabel": "NORTH WINDOW",
      "city": "Ground floor",
      "summary": "One chair, one mirror and a camera. An owl looks on from the shelf.",
      "tileAccent": "mint"
    },
    {
      "id": "place-03",
      "name": "The works",
      "kindLabel": "LAMPS AND OVEN",
      "city": "Across the yard",
      "summary": "Four gas lamps, 164 colours of glass rod and an oven that smells faintly of gravy.",
      "tileAccent": "coral"
    },
    {
      "id": "place-04",
      "name": "Glimhurst Ltd",
      "kindLabel": "SUPPLIER",
      "city": "Coventry",
      "summary": "Sixteen people, a van and a cat called Aperture.",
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
      "kind": "brief",
      "id": "doc-01",
      "code": "MEMO-01",
      "title": "Which One Is It?",
      "subtitle": "Read this before you look anybody in the eye",
      "categoryLabel": "INTERNAL MEMO",
      "date": "22 Oct 2029",
      "author": "Hesper Gimlett",
      "fromRole": "Hesper Gimlett, owner",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Glimhurst Ltd, Coventry"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Peeper: a camera that names the colour of an eye, with the order book, the oven and the reminder cards"
          }
        },
        {
          "label": "Value",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Value",
            "text": "£24,000 over three years"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 26 October 2029, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The house",
          "text": "My family has made glass eyes in Quince Row since 1871. There are nineteen of us. We make them for people, for foxes, for bears and dolls, and for rocking horses. You will be stared at from most of the shelves. Nobody minds if you stare back."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · How it is done",
          "text": "An eye is a bubble of glass, blown over a gas flame, with the colour laid in from thin rods. There are 164 colours in our drawers. For forty-nine years Ottilie Raybould has looked at a face, said three numbers and walked away, and the numbers have been right."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · The trial",
          "text": "Ottilie is sixty-seven and would like to stop at Christmas. There is nobody after her. So since Monday 4 June we have had Peeper on trial. It takes a picture, it says the numbers, and it does a good many other things that I did not know we wanted."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The postman",
          "text": "On the first of September a retired postman called Wilfred Arkinstall took his granddaughter to a toy shop in Ludwardine. There was a rocking horse in the window, and it was looking at him with his own eye. He is quite sure. He has seen it every morning for seventy-four years. Since then he has found himself in a pike, a bear and a public house."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · What they say",
          "text": "Glimhurst say that every eye is matched to whoever it was made for. Mr Arkinstall says that he would like to know how many of him there are. I thought at first that he wanted money. He wanted a list."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Memo · The breakages",
          "text": "I have a smaller trouble, which is breakages. They have gone up since August, when our apprentice went on to the second lamp. I have spoken to her."
        },
        {
          "pinId": "d01-p11",
          "contextLabel": "Memo · The deadline",
          "text": "The trial ends on Friday at five. If I have not signed by then, a van comes for the camera. Then Ottilie goes at Christmas, and after that there is nobody in Stourwick who can look at an eye and say what it is made of."
        },
        {
          "pinId": "d01-p12",
          "contextLabel": "Memo · One of mine",
          "text": "One of my own eyes was made here. People spend the whole of their first visit trying to work out which, and hear nothing that I say. Please do that now, and then listen. Find out what this machine does all day. Then tell me whether I may keep it."
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-02",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Peeper",
      "subtitle": "Answers from Glimhurst Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "15 Oct 2029",
      "author": "Sebastian Glimhurst",
      "respondentOrg": "Glimhurst Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Sebastian Glimhurst, founder, on 15 October 2029."
      },
      "rows": [
        {
          "rowId": "q-01",
          "refCode": "COL-01",
          "domain": "Colour",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · COL-01 question",
            "text": "How many orders has Peeper been unable to match?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · COL-01 response",
            "text": "None. All 231 were matched."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · COL-01 notes",
            "text": "The match rate is calculated across the full trial."
          }
        },
        {
          "rowId": "q-02",
          "refCode": "COL-02",
          "domain": "Colour",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · COL-02 question",
            "text": "How does the camera stay true?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · COL-02 response",
            "text": "It checks itself against its white tile every morning at 08:45."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · COL-02 notes",
            "text": "It has passed 99 mornings out of 99. If it ever failed, the light would stay off."
          }
        },
        {
          "rowId": "q-03",
          "refCode": "COL-03",
          "domain": "Colour",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · COL-03 question",
            "text": "Whose rod numbers does it use?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · COL-03 response",
            "text": "Gimlett’s rod numbers, transcribed from the workshop drawer labels."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · COL-03 notes",
            "text": "Glass may be purchased independently. Glimhurst does not supply glass."
          }
        },
        {
          "rowId": "q-04",
          "refCode": "TRI-01",
          "domain": "The trial",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · TRI-01 question",
            "text": "What did people think of their eyes?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · TRI-01 response",
            "text": "Of 58 people, 57 kept the eye that they were handed."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · TRI-01 notes",
            "text": "One written response received. Repeat photography available."
          }
        },
        {
          "rowId": "q-05",
          "refCode": "OVN-01",
          "domain": "The oven",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · OVN-01 question",
            "text": "What does Peeper do for the oven?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · OVN-01 response",
            "text": "Peeper controls overnight cooling, reduces the temperature gradually for every eye and records ANNEALED. No overnight attendance required."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · OVN-01 notes",
            "text": "Cooling has run every night. The mechanical timer is no longer required."
          }
        },
        {
          "rowId": "q-06",
          "refCode": "PIC-01",
          "domain": "Pictures",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · PIC-01 question",
            "text": "What are the pictures used for?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · PIC-01 response",
            "text": "For making that person’s eye. A picture taken at Quince Row is used at Quince Row."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · PIC-01 notes",
            "text": "The stated purpose applies to photographs taken with the artificial eye removed."
          }
        },
        {
          "rowId": "q-07",
          "refCode": "PIC-02",
          "domain": "Pictures",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · PIC-02 question",
            "text": "Who can open a person’s page?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · PIC-02 response",
            "text": "Three people, and you choose them. Nobody in Coventry is one of the three."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · PIC-02 notes",
            "text": "Access by the founder was refused in September."
          }
        },
        {
          "rowId": "q-08",
          "refCode": "CAM-01",
          "domain": "The camera",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · CAM-01 question",
            "text": "Does the camera watch the room?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · CAM-01 response",
            "text": "No. The camera is inactive until it detects an eye."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · CAM-01 notes",
            "text": "Any pupil triggers capture. Unassigned images are retained for one week."
          }
        },
        {
          "rowId": "q-09",
          "refCode": "CRD-01",
          "domain": "Reminders",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · CRD-01 question",
            "text": "Who sends the yearly reminders?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · CRD-01 response",
            "text": "Glimhurst issues annual reminders on your behalf for return polishing."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · CRD-01 notes",
            "text": "Standard illustrated reminder, duck design."
          }
        },
        {
          "rowId": "q-10",
          "refCode": "PWR-01",
          "domain": "Bad days",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · PWR-01 question",
            "text": "What happens if the power goes?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · PWR-01 response",
            "text": "The order book is kept twice, and a list of open orders is printed at 18:00 every night."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · PWR-01 notes",
            "text": "It went on 17 July. Nothing was lost."
          }
        },
        {
          "rowId": "q-11",
          "refCode": "HLP-01",
          "domain": "Help",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · HLP-01 question",
            "text": "How soon does somebody answer?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · HLP-01 response",
            "text": "Within the hour, on working days."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · HLP-01 notes",
            "text": "Installation engineer: Ronke Thistleby."
          }
        },
        {
          "rowId": "q-12",
          "refCode": "OWN-01",
          "domain": "Ownership",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · OWN-01 question",
            "text": "Who owns Glimhurst?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · OWN-01 response",
            "text": "Fairlid Group, of Birmingham, since January."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · OWN-01 notes",
            "text": "Acquisition date: 8 January 2029."
          }
        },
        {
          "rowId": "q-13",
          "refCode": "EXI-01",
          "domain": "Leaving us",
          "questionPin": {
            "pinId": "d02-p38",
            "contextLabel": "SAQ · EXI-01 question",
            "text": "Can we end the contract, and take our recipes?"
          },
          "answerPin": {
            "pinId": "d02-p39",
            "contextLabel": "SAQ · EXI-01 response",
            "text": "Yes, on 30 days’ notice. Every recipe comes with you as plain text, in your own rod numbers."
          },
          "commentaryPin": {
            "pinId": "d02-p40",
            "contextLabel": "SAQ · EXI-01 notes",
            "text": "Miss Skidmore tried it on 12 September. She has the whole book on eleven sheets of paper."
          }
        }
      ]
    },
    {
      "kind": "diagram",
      "id": "doc-03",
      "code": "PLAN-03",
      "title": "From the Face to the Fire",
      "subtitle": "Peeper at Gimlett’s",
      "categoryLabel": "SYSTEM PLAN",
      "date": "31 May 2029",
      "author": "Ronke Thistleby",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "Peeper for Gimlett’s, Quince Row. Drawn by R. Thistleby, 31 May 2029, the night before the van went home."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 628,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone FITTING ROOM",
          "label": "FITTING ROOM",
          "sublabel": "Ground floor, front",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 592
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone PEEPER",
          "label": "PEEPER",
          "sublabel": "One box, 10.20.0.10",
          "x": 372,
          "y": 20,
          "width": 232,
          "height": 592
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Plan · Zone THE WORKS",
          "label": "THE WORKS",
          "sublabel": "Benches, oven, post",
          "x": 742,
          "y": 20,
          "width": 222,
          "height": 592
        }
      ],
      "nodes": [
        {
          "id": "n-a1",
          "pinId": "d03-p05",
          "contextLabel": "Plan · Box Camera",
          "label": "Camera",
          "sublabel": "One lamp, one lens",
          "nodeType": "client",
          "x": 30,
          "y": 74,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a2",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Holder",
          "label": "Holder",
          "sublabel": "White, 50 mm, behind the cap",
          "nodeType": "client",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a3",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Picture tray",
          "label": "Picture tray",
          "sublabel": "What the trade sends in",
          "nodeType": "client",
          "x": 30,
          "y": 254,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a4",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box Appointments",
          "label": "Appointments",
          "sublabel": "Thelma’s screen",
          "nodeType": "client",
          "x": 30,
          "y": 344,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a5",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Rod drawers",
          "label": "Rod drawers",
          "sublabel": "164 colours. No wires",
          "nodeType": "ops",
          "x": 30,
          "y": 434,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a6",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box Front door contact",
          "label": "Front door contact",
          "sublabel": "Shut or open",
          "nodeType": "edge",
          "x": 30,
          "y": 524,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-b1",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box Colour page",
          "label": "Colour page",
          "sublabel": "Reads, then writes a recipe",
          "nodeType": "compute",
          "x": 386,
          "y": 74,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b2",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box White check",
          "label": "White check",
          "sublabel": "08:45 every morning",
          "nodeType": "compute",
          "x": 386,
          "y": 164,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b3",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box Order record",
          "label": "Order record",
          "sublabel": "Orders and answers",
          "nodeType": "data",
          "x": 386,
          "y": 254,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b4",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box Cards page",
          "label": "Cards page",
          "sublabel": "Yearly reminders",
          "nodeType": "compute",
          "x": 386,
          "y": 344,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b5",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Oven page",
          "label": "Oven page",
          "sublabel": "Runs the programme",
          "nodeType": "compute",
          "x": 386,
          "y": 434,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b6",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Recipe book",
          "label": "Recipe book",
          "sublabel": "0001 and upwards",
          "nodeType": "data",
          "x": 386,
          "y": 524,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-c1",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Box Bench screens",
          "label": "Bench screens",
          "sublabel": "Four lamps, three rods",
          "nodeType": "client",
          "x": 756,
          "y": 74,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c2",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Box Works printer",
          "label": "Works printer",
          "sublabel": "18:00 list",
          "nodeType": "ops",
          "x": 756,
          "y": 164,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c3",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Box Post tray",
          "label": "Post tray",
          "sublabel": "Labels",
          "nodeType": "ops",
          "x": 756,
          "y": 254,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c4",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Box Letterboxes",
          "label": "Letterboxes",
          "sublabel": "Everybody we have made",
          "nodeType": "external",
          "x": 756,
          "y": 344,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c5",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Box The oven",
          "label": "The oven",
          "sublabel": "Hot side of the yard",
          "nodeType": "ops",
          "x": 756,
          "y": 434,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c6",
          "pinId": "d03-p22",
          "contextLabel": "Plan · Box Glimhurst",
          "label": "Glimhurst",
          "sublabel": "198.51.100.24",
          "nodeType": "external",
          "x": 756,
          "y": 524,
          "width": 194,
          "height": 70
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p23",
          "contextLabel": "Plan · Line Picture",
          "fromNodeId": "n-a1",
          "toNodeId": "n-b1",
          "label": "Picture",
          "protocol": "Network"
        },
        {
          "id": "e-02",
          "pinId": "d03-p24",
          "contextLabel": "Plan · Line Three numbers",
          "fromNodeId": "n-b1",
          "toNodeId": "n-c1",
          "label": "Three numbers",
          "protocol": "Network"
        },
        {
          "id": "e-03",
          "pinId": "d03-p25",
          "contextLabel": "Plan · Line White",
          "fromNodeId": "n-a2",
          "toNodeId": "n-b2",
          "label": "White",
          "protocol": "Through the lens"
        },
        {
          "id": "e-04",
          "pinId": "d03-p26",
          "contextLabel": "Plan · Line Trade orders",
          "fromNodeId": "n-a3",
          "toNodeId": "n-b3",
          "label": "Trade orders",
          "protocol": "Network"
        },
        {
          "id": "e-05",
          "pinId": "d03-p27",
          "contextLabel": "Plan · Line Address",
          "fromNodeId": "n-b3",
          "toNodeId": "n-c3",
          "label": "Address",
          "protocol": "Printed"
        },
        {
          "id": "e-06",
          "pinId": "d03-p28",
          "contextLabel": "Plan · Line Names, dates",
          "fromNodeId": "n-a4",
          "toNodeId": "n-b4",
          "label": "Names, dates",
          "protocol": "Network"
        },
        {
          "id": "e-07",
          "pinId": "d03-p29",
          "contextLabel": "Plan · Line Card",
          "fromNodeId": "n-b4",
          "toNodeId": "n-c4",
          "label": "Card",
          "protocol": "Second class"
        },
        {
          "id": "e-08",
          "pinId": "d03-p30",
          "contextLabel": "Plan · Line Programme",
          "fromNodeId": "n-b5",
          "toNodeId": "n-c5",
          "label": "Programme",
          "protocol": "Own wire"
        },
        {
          "id": "e-09",
          "pinId": "d03-p31",
          "contextLabel": "Plan · Line Updates",
          "fromNodeId": "n-b6",
          "toNodeId": "n-c6",
          "label": "Updates",
          "protocol": "Encrypted"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p32",
          "contextLabel": "Plan · Note, pictures",
          "text": "Trade pictures go under the same lens as people do. We ask for a colour photograph or an old eye. We are sent all sorts."
        },
        {
          "pinId": "d03-p33",
          "contextLabel": "Plan · Note, white",
          "text": "The white in the holder tells the camera what white is. Every other colour is worked out from it."
        },
        {
          "pinId": "d03-p34",
          "contextLabel": "Plan · Note, answers",
          "text": "The bench screen shows three rod numbers and one word. There is no room on it for anything else."
        },
        {
          "pinId": "d03-p35",
          "contextLabel": "Plan · Note, oven",
          "text": "The oven page tells the oven how long to hold and how long to cool. The clockwork arm has been taken off and is on top of the cupboard."
        },
        {
          "pinId": "d03-p36",
          "contextLabel": "Plan · Note, updates",
          "text": "New versions come from Coventry on a Monday, before the camera wakes."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "ROUND-04",
      "title": "Mr Arkinstall’s Round",
      "subtitle": "Places where he has met himself",
      "categoryLabel": "SIGHTINGS",
      "date": "19 Oct 2029",
      "author": "Wilfred Arkinstall",
      "headerNotePin": {
        "pinId": "d04-p01",
        "contextLabel": "Round · Heading",
        "text": "I had the Stourwick and Ludwardine walk for thirty-six years, and I am used to noticing what is in a window. My right eye is my own. Gimlett’s made the left to go with it, in February. They are grey-green, with a brown fleck at seven o’clock. My wife used to say that it was a crumb."
      },
      "columns": [
        "When",
        "Where",
        "What",
        "Eyes",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d04-p02",
              "contextLabel": "Round · Row 01, When",
              "text": "Sat 1 Sep"
            },
            {
              "pinId": "d04-p03",
              "contextLabel": "Round · Row 01, Where",
              "text": "Tumbledown Toys, Ludwardine. In the window"
            },
            {
              "pinId": "d04-p04",
              "contextLabel": "Round · Row 01, What",
              "text": "Rocking horse, dapple grey. Brass plate: Canterwell, No. 212"
            },
            {
              "pinId": "d04-p05",
              "contextLabel": "Round · Row 01, Eyes",
              "text": "Both mine. Fleck at seven o’clock"
            },
            {
              "pinId": "d04-p06",
              "contextLabel": "Round · Row 01, Remark",
              "text": "My granddaughter said, “Grandad, it’s you.” I had not said a word."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d04-p07",
              "contextLabel": "Round · Row 02, When",
              "text": "Thu 6 Sep"
            },
            {
              "pinId": "d04-p08",
              "contextLabel": "Round · Row 02, Where",
              "text": "The Angler’s Rest, Stourwick. Over the bar"
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "Round · Row 02, What",
              "text": "Pike in a glass case, 1936"
            },
            {
              "pinId": "d04-p10",
              "contextLabel": "Round · Row 02, Eyes",
              "text": "Both mine"
            },
            {
              "pinId": "d04-p11",
              "contextLabel": "Round · Row 02, Remark",
              "text": "He looked as if he was in when they said that he was out."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d04-p12",
              "contextLabel": "Round · Row 03, When",
              "text": "Sat 8 Sep"
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "Round · Row 03, Where",
              "text": "Dentist, Pound Street. Waiting room"
            },
            {
              "pinId": "d04-p14",
              "contextLabel": "Round · Row 03, What",
              "text": "China doll"
            },
            {
              "pinId": "d04-p15",
              "contextLabel": "Round · Row 03, Eyes",
              "text": "Blue. Not me"
            },
            {
              "pinId": "d04-p16",
              "contextLabel": "Round · Row 03, Remark",
              "text": "Stayed and had my teeth done, to be polite."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d04-p17",
              "contextLabel": "Round · Row 04, When",
              "text": "Wed 12 Sep"
            },
            {
              "pinId": "d04-p18",
              "contextLabel": "Round · Row 04, Where",
              "text": "9 Albion Row, Stourwick. Front window"
            },
            {
              "pinId": "d04-p19",
              "contextLabel": "Round · Row 04, What",
              "text": "Bear, one ear"
            },
            {
              "pinId": "d04-p20",
              "contextLabel": "Round · Row 04, Eyes",
              "text": "Both mine"
            },
            {
              "pinId": "d04-p21",
              "contextLabel": "Round · Row 04, Remark",
              "text": "The lady thought that I had come about the gas."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d04-p22",
              "contextLabel": "Round · Row 05, When",
              "text": "Tue 18 Sep"
            },
            {
              "pinId": "d04-p23",
              "contextLabel": "Round · Row 05, Where",
              "text": "Stourwick Library"
            },
            {
              "pinId": "d04-p24",
              "contextLabel": "Round · Row 05, What",
              "text": "Fox"
            },
            {
              "pinId": "d04-p25",
              "contextLabel": "Round · Row 05, Eyes",
              "text": "Amber. Not me"
            },
            {
              "pinId": "d04-p26",
              "contextLabel": "Round · Row 05, Remark",
              "text": "Nobody could tell me who had dusted it."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d04-p27",
              "contextLabel": "Round · Row 06, When",
              "text": "Sat 22 Sep"
            },
            {
              "pinId": "d04-p28",
              "contextLabel": "Round · Row 06, Where",
              "text": "Hobday’s Horses, Evesford. In the yard"
            },
            {
              "pinId": "d04-p29",
              "contextLabel": "Round · Row 06, What",
              "text": "Twelve rocking horses, in a row"
            },
            {
              "pinId": "d04-p30",
              "contextLabel": "Round · Row 06, Eyes",
              "text": "All of them. Twenty-four of me"
            },
            {
              "pinId": "d04-p31",
              "contextLabel": "Round · Row 06, Remark",
              "text": "I had to sit down. They brought me a bucket."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d04-p32",
              "contextLabel": "Round · Row 07, When",
              "text": "Fri 5 Oct"
            },
            {
              "pinId": "d04-p33",
              "contextLabel": "Round · Row 07, Where",
              "text": "The Talbot, Stourwick. Snug"
            },
            {
              "pinId": "d04-p34",
              "contextLabel": "Round · Row 07, What",
              "text": "Fox with a duck"
            },
            {
              "pinId": "d04-p35",
              "contextLabel": "Round · Row 07, Eyes",
              "text": "The fox is me. The duck is not"
            },
            {
              "pinId": "d04-p36",
              "contextLabel": "Round · Row 07, Remark",
              "text": "I bought it a drink."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d04-p37",
              "contextLabel": "Round · Row 08, When",
              "text": "Sun 7 Oct"
            },
            {
              "pinId": "d04-p38",
              "contextLabel": "Round · Row 08, Where",
              "text": "St Kenelm’s, Stourwick. At the door"
            },
            {
              "pinId": "d04-p39",
              "contextLabel": "Round · Row 08, What",
              "text": "Canon Pettifer"
            },
            {
              "pinId": "d04-p40",
              "contextLabel": "Round · Row 08, Eyes",
              "text": "Both brown. Not me"
            },
            {
              "pinId": "d04-p41",
              "contextLabel": "Round · Row 08, Remark",
              "text": "I had wondered about him for years."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d04-p42",
              "contextLabel": "Round · Row 09, When",
              "text": "Thu 11 Oct"
            },
            {
              "pinId": "d04-p43",
              "contextLabel": "Round · Row 09, Where",
              "text": "Coach outing to Wrexcombe. Toy shop"
            },
            {
              "pinId": "d04-p44",
              "contextLabel": "Round · Row 09, What",
              "text": "Rocking horse, bay. Brass plate: Canterwell, No. 219"
            },
            {
              "pinId": "d04-p45",
              "contextLabel": "Round · Row 09, Eyes",
              "text": "Both mine"
            },
            {
              "pinId": "d04-p46",
              "contextLabel": "Round · Row 09, Remark",
              "text": "The driver waited. He said that he could see it from the bus."
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-05",
      "code": "WEEK-05",
      "title": "The Week at Quince Row",
      "subtitle": "Who is where, from Monday 6 August",
      "categoryLabel": "WEEK SHEET",
      "date": "6 Aug 2029",
      "author": "Hesper Gimlett",
      "headerNotePin": {
        "pinId": "d05-p01",
        "contextLabel": "Week sheet · Heading",
        "text": "Pinned up by the kettle. The oven is loaded at the end of every day. An eye goes out in the van two days after it is made. If you are not on here you are Dennis’s cousin, and you may sit down."
      },
      "columns": [
        "Day",
        "Fitting room",
        "The bench",
        "Who and where"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d05-p02",
              "contextLabel": "Week sheet · Row 01, Day",
              "text": "Monday"
            },
            {
              "pinId": "d05-p03",
              "contextLabel": "Week sheet · Row 01, Fitting room",
              "text": "Open, 9 to 4. People are seen and have their picture taken"
            },
            {
              "pinId": "d05-p04",
              "contextLabel": "Week sheet · Row 01, The bench",
              "text": "Trade eyes. All four lamps"
            },
            {
              "pinId": "d05-p05",
              "contextLabel": "Week sheet · Row 01, Who and where",
              "text": "Zainab on the second lamp. Thelma does not stop"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d05-p06",
              "contextLabel": "Week sheet · Row 02, Day",
              "text": "Tuesday"
            },
            {
              "pinId": "d05-p07",
              "contextLabel": "Week sheet · Row 02, Fitting room",
              "text": "Shut"
            },
            {
              "pinId": "d05-p08",
              "contextLabel": "Week sheet · Row 02, The bench",
              "text": "People’s eyes only. Miss Raybould, Dennis and Faye"
            },
            {
              "pinId": "d05-p09",
              "contextLabel": "Week sheet · Row 02, Who and where",
              "text": "Zainab at Stourwick College, half past eight to five"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d05-p10",
              "contextLabel": "Week sheet · Row 03, Day",
              "text": "Wednesday"
            },
            {
              "pinId": "d05-p11",
              "contextLabel": "Week sheet · Row 03, Fitting room",
              "text": "Trade pictures go under the camera"
            },
            {
              "pinId": "d05-p12",
              "contextLabel": "Week sheet · Row 03, The bench",
              "text": "Trade eyes. All four lamps"
            },
            {
              "pinId": "d05-p13",
              "contextLabel": "Week sheet · Row 03, Who and where",
              "text": "Bread comes to the bakery opposite in the small hours. Do not leave the van out"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d05-p14",
              "contextLabel": "Week sheet · Row 04, Day",
              "text": "Thursday"
            },
            {
              "pinId": "d05-p15",
              "contextLabel": "Week sheet · Row 04, Fitting room",
              "text": "People collect. Miss Raybould sees every one of them"
            },
            {
              "pinId": "d05-p16",
              "contextLabel": "Week sheet · Row 04, The bench",
              "text": "Trade eyes. All four lamps"
            },
            {
              "pinId": "d05-p17",
              "contextLabel": "Week sheet · Row 04, Who and where",
              "text": "Aubrey polishes, 10 to 4"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d05-p18",
              "contextLabel": "Week sheet · Row 05, Day",
              "text": "Friday"
            },
            {
              "pinId": "d05-p19",
              "contextLabel": "Week sheet · Row 05, Fitting room",
              "text": "Shut"
            },
            {
              "pinId": "d05-p20",
              "contextLabel": "Week sheet · Row 05, The bench",
              "text": "Packing and post. Pies at half past twelve"
            },
            {
              "pinId": "d05-p21",
              "contextLabel": "Week sheet · Row 05, Who and where",
              "text": "Everybody sweeps"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-06",
      "code": "BOOK-06",
      "title": "The Breakage Book",
      "subtitle": "Kept on a string by the bench",
      "categoryLabel": "BREAKAGES",
      "date": "16 Oct 2029",
      "author": "Ottilie Raybould",
      "headerNotePin": {
        "pinId": "d06-p01",
        "contextLabel": "Breakage book · Heading",
        "text": "Every eye that is broken before it leaves the house, with the pieces counted if anybody has the patience. An eye for a person takes forty minutes to make and £310 to buy. Order numbers begin with P for a person and T for the trade."
      },
      "columns": [
        "Day",
        "Order",
        "What",
        "Pieces",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Breakage book · Row 01, Day",
              "text": "Thu 14 Jun"
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Breakage book · Row 01, Order",
              "text": "T-3101"
            },
            {
              "pinId": "d06-p04",
              "contextLabel": "Breakage book · Row 01, What",
              "text": "Doll, blue"
            },
            {
              "pinId": "d06-p05",
              "contextLabel": "Breakage book · Row 01, Pieces",
              "text": "About thirty"
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Breakage book · Row 01, Remark",
              "text": "Dropped. It went under the bench and we are still finding it."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d06-p07",
              "contextLabel": "Breakage book · Row 02, Day",
              "text": "Wed 11 Jul"
            },
            {
              "pinId": "d06-p08",
              "contextLabel": "Breakage book · Row 02, Order",
              "text": "T-3148"
            },
            {
              "pinId": "d06-p09",
              "contextLabel": "Breakage book · Row 02, What",
              "text": "Bear, amber"
            },
            {
              "pinId": "d06-p10",
              "contextLabel": "Breakage book · Row 02, Pieces",
              "text": "About forty"
            },
            {
              "pinId": "d06-p11",
              "contextLabel": "Breakage book · Row 02, Remark",
              "text": "Dennis’s elbow."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d06-p12",
              "contextLabel": "Breakage book · Row 03, Day",
              "text": "Tue 14 Aug"
            },
            {
              "pinId": "d06-p13",
              "contextLabel": "Breakage book · Row 03, Order",
              "text": "P-0402"
            },
            {
              "pinId": "d06-p14",
              "contextLabel": "Breakage book · Row 03, What",
              "text": "Left"
            },
            {
              "pinId": "d06-p15",
              "contextLabel": "Breakage book · Row 03, Pieces",
              "text": "Three"
            },
            {
              "pinId": "d06-p16",
              "contextLabel": "Breakage book · Row 03, Remark",
              "text": "Broken at the bench."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d06-p17",
              "contextLabel": "Breakage book · Row 04, Day",
              "text": "Tue 21 Aug"
            },
            {
              "pinId": "d06-p18",
              "contextLabel": "Breakage book · Row 04, Order",
              "text": "P-0405"
            },
            {
              "pinId": "d06-p19",
              "contextLabel": "Breakage book · Row 04, What",
              "text": "Right"
            },
            {
              "pinId": "d06-p20",
              "contextLabel": "Breakage book · Row 04, Pieces",
              "text": "Three"
            },
            {
              "pinId": "d06-p21",
              "contextLabel": "Breakage book · Row 04, Remark",
              "text": "Broken at the bench."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d06-p22",
              "contextLabel": "Breakage book · Row 05, Day",
              "text": "Thu 30 Aug"
            },
            {
              "pinId": "d06-p23",
              "contextLabel": "Breakage book · Row 05, Order",
              "text": "T-3210"
            },
            {
              "pinId": "d06-p24",
              "contextLabel": "Breakage book · Row 05, What",
              "text": "Owl, orange"
            },
            {
              "pinId": "d06-p25",
              "contextLabel": "Breakage book · Row 05, Pieces",
              "text": "Not counted"
            },
            {
              "pinId": "d06-p26",
              "contextLabel": "Breakage book · Row 05, Remark",
              "text": "Zainab dropped it. She said so at once."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d06-p27",
              "contextLabel": "Breakage book · Row 06, Day",
              "text": "Tue 4 Sep"
            },
            {
              "pinId": "d06-p28",
              "contextLabel": "Breakage book · Row 06, Order",
              "text": "P-0408"
            },
            {
              "pinId": "d06-p29",
              "contextLabel": "Breakage book · Row 06, What",
              "text": "Left"
            },
            {
              "pinId": "d06-p30",
              "contextLabel": "Breakage book · Row 06, Pieces",
              "text": "Three"
            },
            {
              "pinId": "d06-p31",
              "contextLabel": "Breakage book · Row 06, Remark",
              "text": "Broken at the bench."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d06-p32",
              "contextLabel": "Breakage book · Row 07, Day",
              "text": "Tue 18 Sep"
            },
            {
              "pinId": "d06-p33",
              "contextLabel": "Breakage book · Row 07, Order",
              "text": "P-0414"
            },
            {
              "pinId": "d06-p34",
              "contextLabel": "Breakage book · Row 07, What",
              "text": "Left"
            },
            {
              "pinId": "d06-p35",
              "contextLabel": "Breakage book · Row 07, Pieces",
              "text": "Four"
            },
            {
              "pinId": "d06-p36",
              "contextLabel": "Breakage book · Row 07, Remark",
              "text": "Broken at the bench."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d06-p37",
              "contextLabel": "Breakage book · Row 08, Day",
              "text": "Tue 25 Sep"
            },
            {
              "pinId": "d06-p38",
              "contextLabel": "Breakage book · Row 08, Order",
              "text": "P-0417"
            },
            {
              "pinId": "d06-p39",
              "contextLabel": "Breakage book · Row 08, What",
              "text": "Right"
            },
            {
              "pinId": "d06-p40",
              "contextLabel": "Breakage book · Row 08, Pieces",
              "text": "Three"
            },
            {
              "pinId": "d06-p41",
              "contextLabel": "Breakage book · Row 08, Remark",
              "text": "Broken at the bench."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d06-p42",
              "contextLabel": "Breakage book · Row 09, Day",
              "text": "Fri 5 Oct"
            },
            {
              "pinId": "d06-p43",
              "contextLabel": "Breakage book · Row 09, Order",
              "text": "T-3252"
            },
            {
              "pinId": "d06-p44",
              "contextLabel": "Breakage book · Row 09, What",
              "text": "Horse, brown"
            },
            {
              "pinId": "d06-p45",
              "contextLabel": "Breakage book · Row 09, Pieces",
              "text": "About fifty"
            },
            {
              "pinId": "d06-p46",
              "contextLabel": "Breakage book · Row 09, Remark",
              "text": "Aubrey sneezed."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d06-p47",
              "contextLabel": "Breakage book · Row 10, Day",
              "text": "Tue 9 Oct"
            },
            {
              "pinId": "d06-p48",
              "contextLabel": "Breakage book · Row 10, Order",
              "text": "P-0423"
            },
            {
              "pinId": "d06-p49",
              "contextLabel": "Breakage book · Row 10, What",
              "text": "Right"
            },
            {
              "pinId": "d06-p50",
              "contextLabel": "Breakage book · Row 10, Pieces",
              "text": "Three"
            },
            {
              "pinId": "d06-p51",
              "contextLabel": "Breakage book · Row 10, Remark",
              "text": "Broken at the bench."
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d06-p52",
              "contextLabel": "Breakage book · Row 11, Day",
              "text": "Tue 16 Oct"
            },
            {
              "pinId": "d06-p53",
              "contextLabel": "Breakage book · Row 11, Order",
              "text": "P-0427"
            },
            {
              "pinId": "d06-p54",
              "contextLabel": "Breakage book · Row 11, What",
              "text": "Left"
            },
            {
              "pinId": "d06-p55",
              "contextLabel": "Breakage book · Row 11, Pieces",
              "text": "Three"
            },
            {
              "pinId": "d06-p56",
              "contextLabel": "Breakage book · Row 11, Remark",
              "text": "Broken at the bench."
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-07",
      "code": "NOTE-07",
      "title": "Twenty Weeks",
      "subtitle": "Glimhurst to Gimlett’s",
      "categoryLabel": "LETTER",
      "date": "19 Oct 2029",
      "author": "Sebastian Glimhurst",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Sebastian Glimhurst, Coventry",
          "to": "Hesper Gimlett",
          "sentAt": "19 October 2029",
          "subject": "Twenty weeks",
          "headerPin": {
            "pinId": "d07-p01",
            "contextLabel": "Glimhurst letter · Heading",
            "text": "From Sebastian Glimhurst, Glimhurst Ltd, Coventry, 19 October 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p02",
              "contextLabel": "Glimhurst letter · Greeting",
              "text": "Dear Miss Gimlett, please find below the results of the Quince Row trial for your contract review."
            },
            {
              "pinId": "d07-p03",
              "contextLabel": "Glimhurst letter · The figures",
              "text": "Over twenty weeks Peeper matched 231 of 231 orders. Of 58 patients, 57 retained the eye supplied."
            },
            {
              "pinId": "d07-p04",
              "contextLabel": "Glimhurst letter · The camera",
              "text": "The camera passed 99 of 99 morning white checks. The oven recorded ANNEALED every night."
            },
            {
              "pinId": "d07-p05",
              "contextLabel": "Glimhurst letter · The horse",
              "text": "Following the enquiry about the horse, we reviewed this year’s horse orders. Each has a record marked MATCHED. Grey-green is a common colour."
            },
            {
              "pinId": "d07-p06",
              "contextLabel": "Glimhurst letter · Miss Raybould",
              "text": "Peeper is intended to cover colour matching following Miss Raybould’s departure at Christmas."
            },
            {
              "pinId": "d07-p07",
              "contextLabel": "Glimhurst letter · Friday",
              "text": "A collection van is booked for Friday at 17:00 pending your decision."
            }
          ],
          "signature": "Sebastian Glimhurst, founder"
        }
      ]
    },
    {
      "kind": "orgchart",
      "id": "doc-08",
      "code": "TREE-08",
      "title": "Who Is Who at Glimhurst",
      "subtitle": "From the supplier’s welcome folder",
      "categoryLabel": "STAFF CHART",
      "date": "4 Jun 2029",
      "author": "Glimhurst Ltd",
      "entityHeaderPin": {
        "pinId": "d08-p01",
        "contextLabel": "Family tree · Heading",
        "text": "Glimhurst Ltd, Foleshill Yard, Coventry. Sixteen people. Part of Fairlid Group since 8 January 2029."
      },
      "nodes": [
        {
          "id": "o-1",
          "pinId": "d08-p02",
          "contextLabel": "Family tree · Post Fairlid Group plc",
          "roleTitle": "Owner",
          "holderName": "Fairlid Group plc",
          "department": "Birmingham",
          "meta": "Optical group",
          "tier": 0
        },
        {
          "id": "o-2",
          "pinId": "d08-p03",
          "contextLabel": "Family tree · Post Fairlid Rooms Ltd",
          "roleTitle": "Sister company",
          "holderName": "Fairlid Rooms Ltd",
          "department": "14 Candlemas Street, Birmingham",
          "meta": "Appointments only",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-3",
          "pinId": "d08-p04",
          "contextLabel": "Family tree · Post Fairlid Lenses Ltd",
          "roleTitle": "Sister company",
          "holderName": "Fairlid Lenses Ltd",
          "department": "Walsall",
          "meta": "Spectacles",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-4",
          "pinId": "d08-p05",
          "contextLabel": "Family tree · Post Sebastian Glimhurst",
          "roleTitle": "Founder",
          "holderName": "Sebastian Glimhurst",
          "department": "Coventry",
          "meta": "Customer correspondence",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-5",
          "pinId": "d08-p06",
          "contextLabel": "Family tree · Post Ronke Thistleby",
          "roleTitle": "Engineer",
          "holderName": "Ronke Thistleby",
          "department": "Coventry",
          "meta": "Cameras, ovens, setting up",
          "parentId": "o-4",
          "tier": 2
        },
        {
          "id": "o-6",
          "pinId": "d08-p07",
          "contextLabel": "Family tree · Post Nine people",
          "roleTitle": "Programmers",
          "holderName": "Nine people",
          "department": "Coventry",
          "meta": "Software releases, Mondays",
          "parentId": "o-4",
          "tier": 2
        },
        {
          "id": "o-7",
          "pinId": "d08-p08",
          "contextLabel": "Family tree · Post Four people",
          "roleTitle": "Help desk",
          "holderName": "Four people",
          "department": "Coventry",
          "meta": "Within the hour",
          "parentId": "o-4",
          "tier": 2
        },
        {
          "id": "o-8",
          "pinId": "d08-p09",
          "contextLabel": "Family tree · Post Mr Pask",
          "roleTitle": "Van",
          "holderName": "Mr Pask",
          "department": "Coventry",
          "meta": "Collections. No calls while driving",
          "parentId": "o-4",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d08-p10",
          "contextLabel": "Family tree · Note, customers",
          "text": "Fourteen workshops have a Peeper. They make buttons, beads, dolls, fishing flies, horses and, at Quince Row, eyes for people."
        },
        {
          "pinId": "d08-p11",
          "contextLabel": "Family tree · Note, help",
          "text": "Indicator lamp: on, normal operation. If unlit, contact support."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-09",
      "code": "RULE-09",
      "title": "How an Eye Leaves This House",
      "subtitle": "The old way, and the way since June",
      "categoryLabel": "HOUSE RULE",
      "date": "4 Jun 2029",
      "author": "Thelma Skidmore",
      "docControl": {
        "versionPin": {
          "pinId": "d09-p01",
          "contextLabel": "House rule · Version",
          "text": "Second version. The first is in Mr Gimlett senior’s writing and has been varnished."
        },
        "ownerPin": {
          "pinId": "d09-p02",
          "contextLabel": "House rule · Owner",
          "text": "Hesper Gimlett"
        },
        "reviewCyclePin": {
          "pinId": "d09-p03",
          "contextLabel": "House rule · Review",
          "text": "When the trial ends"
        },
        "classificationPin": {
          "pinId": "d09-p04",
          "contextLabel": "House rule · Readers",
          "text": "Everybody with a lamp, a brush or a kettle"
        }
      },
      "sections": [
        {
          "number": "A",
          "heading": "The old way, until Friday 1 June 2029",
          "clauses": [
            {
              "pinId": "d09-p05",
              "contextLabel": "House rule · A1",
              "text": "Miss Raybould sits the person in the north window and looks. She names the rods. If she cannot name them she says so, and they come back on a brighter day."
            },
            {
              "pinId": "d09-p06",
              "contextLabel": "House rule · A2",
              "text": "The oven is shut at six. The arm on the clock turns it down one notch every hour. There are ten notches. Nobody opens it before the last."
            },
            {
              "pinId": "d09-p07",
              "contextLabel": "House rule · A3",
              "text": "In the morning every eye goes in the rainbow box. If you see black, it may go. If you see colours, it goes back in the oven."
            },
            {
              "pinId": "d09-p08",
              "contextLabel": "House rule · A4",
              "text": "Miss Raybould holds every eye for a person up beside the face before they pay."
            },
            {
              "pinId": "d09-p09",
              "contextLabel": "House rule · A5",
              "text": "Thelma writes to each person once a year when it is time for Aubrey."
            }
          ]
        },
        {
          "number": "B",
          "heading": "The way since Monday 4 June 2029",
          "clauses": [
            {
              "pinId": "d09-p10",
              "contextLabel": "House rule · B1",
              "text": "Peeper takes the picture and names the rods. The bench works from the screen."
            },
            {
              "pinId": "d09-p11",
              "contextLabel": "House rule · B2",
              "text": "An eye marked MATCHED may be packed. Eyes for people are still seen by Miss Raybould."
            },
            {
              "pinId": "d09-p12",
              "contextLabel": "House rule · B3",
              "text": "The oven runs itself. It may be opened in the morning as before."
            },
            {
              "pinId": "d09-p13",
              "contextLabel": "House rule · B4",
              "text": "An eye marked ANNEALED does not need the rainbow box, which has been put away."
            },
            {
              "pinId": "d09-p14",
              "contextLabel": "House rule · B5",
              "text": "Peeper sends the yearly cards."
            },
            {
              "pinId": "d09-p15",
              "contextLabel": "House rule · B6",
              "text": "Section B came from Glimhurst. I have typed it as it came. T. S."
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-10",
      "code": "LOG-10",
      "title": "The Order Record",
      "subtitle": "Order sample, 4 June–19 October 2029",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 Oct 2029",
      "author": "Peeper",
      "systemName": "PEEPER · ORDERS",
      "queryWindowPin": {
        "pinId": "d10-p01",
        "contextLabel": "Order record · Range",
        "text": "Quince Row, 4 June–19 October 2029. Selected entries from 231 orders, including orders cited in correspondence, sightings and breakage records. All 231 marked MATCHED. “Sure” denotes confidence out of 100."
      },
      "entries": [
        {
          "pinId": "d10-p02",
          "contextLabel": "LOG-10 · Row 01",
          "timestamp": "04 Jun 2029 09:40",
          "actor": "P-0371",
          "sourceIp": "10.20.0.11",
          "action": "Face scan",
          "target": "Canon Pettifer",
          "outcome": "MATCHED",
          "detail": "Recipe 0204. Sure 92"
        },
        {
          "pinId": "d10-p03",
          "contextLabel": "LOG-10 · Row 02",
          "timestamp": "13 Jun 2029 10:05",
          "actor": "T-3101",
          "sourceIp": "10.20.0.12",
          "action": "Image scan",
          "target": "Doll, blue, 1 pair",
          "outcome": "MATCHED",
          "detail": "Recipe 0119. Sure 95"
        },
        {
          "pinId": "d10-p04",
          "contextLabel": "LOG-10 · Row 03",
          "timestamp": "20 Jun 2029 11:15",
          "actor": "T-3107",
          "sourceIp": "10.20.0.12",
          "action": "Image scan",
          "target": "Pike, 1936, 1 pair. Black and white photograph",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 38"
        },
        {
          "pinId": "d10-p05",
          "contextLabel": "LOG-10 · Row 04",
          "timestamp": "09 Jul 2029 09:20",
          "actor": "P-0388",
          "sourceIp": "10.20.0.11",
          "action": "Face scan",
          "target": "Mr Basil Crabbe",
          "outcome": "MATCHED",
          "detail": "Recipe 0219. Sure 94"
        },
        {
          "pinId": "d10-p06",
          "contextLabel": "LOG-10 · Row 05",
          "timestamp": "17 Jul 2029 16:31",
          "actor": "Order book",
          "sourceIp": "10.20.0.10",
          "action": "Restart",
          "target": "71 orders, open and closed",
          "outcome": "ALL PRESENT",
          "detail": "Power off 14:02 to 16:29. Second copy agreed with the first"
        },
        {
          "pinId": "d10-p07",
          "contextLabel": "LOG-10 · Row 06",
          "timestamp": "18 Jul 2029 10:50",
          "actor": "T-3160",
          "sourceIp": "10.20.0.12",
          "action": "Image scan",
          "target": "Bear, one ear, 1 pair. Miss Peplow’s snapshot, 1961",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 52"
        },
        {
          "pinId": "d10-p08",
          "contextLabel": "LOG-10 · Row 07",
          "timestamp": "25 Jul 2029 09:55",
          "actor": "T-3168",
          "sourceIp": "10.20.0.12",
          "action": "Image scan",
          "target": "Bears, new, 40 pairs. Old eye sent",
          "outcome": "MATCHED",
          "detail": "Recipe 0102. Sure 99"
        },
        {
          "pinId": "d10-p09",
          "contextLabel": "LOG-10 · Row 08",
          "timestamp": "13 Aug 2029 09:35",
          "actor": "P-0402",
          "sourceIp": "10.20.0.11",
          "action": "Face scan",
          "target": "Miss Tonks",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 71"
        },
        {
          "pinId": "d10-p20",
          "contextLabel": "LOG-10 · Row 09",
          "timestamp": "16 Aug 2029 10:40",
          "actor": "T-3198",
          "sourceIp": "10.20.0.12",
          "action": "Image scan",
          "target": "Doll, blue, 2 pairs",
          "outcome": "MATCHED",
          "detail": "Recipe 0119. Sure 96"
        },
        {
          "pinId": "d10-p10",
          "contextLabel": "LOG-10 · Row 10",
          "timestamp": "20 Aug 2029 10:20",
          "actor": "P-0405",
          "sourceIp": "10.20.0.11",
          "action": "Face scan",
          "target": "Mr Oduya",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 68"
        },
        {
          "pinId": "d10-p11",
          "contextLabel": "LOG-10 · Row 11",
          "timestamp": "22 Aug 2029 11:30",
          "actor": "T-3204",
          "sourceIp": "10.20.0.12",
          "action": "Image scan",
          "target": "Hobday’s Horses, 12 pairs. “Same as last year, please”",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 74"
        },
        {
          "pinId": "d10-p21",
          "contextLabel": "LOG-10 · Row 12",
          "timestamp": "29 Aug 2029 11:20",
          "actor": "T-3211",
          "sourceIp": "10.20.0.12",
          "action": "Image scan",
          "target": "Bear, 1 pair",
          "outcome": "MATCHED",
          "detail": "Recipe 0102. Sure 98"
        },
        {
          "pinId": "d10-p12",
          "contextLabel": "LOG-10 · Row 13",
          "timestamp": "03 Sep 2029 09:45",
          "actor": "P-0408",
          "sourceIp": "10.20.0.11",
          "action": "Face scan",
          "target": "Mr Vane",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 77"
        },
        {
          "pinId": "d10-p13",
          "contextLabel": "LOG-10 · Row 14",
          "timestamp": "10 Sep 2029 09:30",
          "actor": "P-0411",
          "sourceIp": "10.20.0.11",
          "action": "Face scan",
          "target": "Mrs Yelland",
          "outcome": "MATCHED",
          "detail": "Recipe 0307. Sure 91"
        },
        {
          "pinId": "d10-p14",
          "contextLabel": "LOG-10 · Row 15",
          "timestamp": "17 Sep 2029 14:10",
          "actor": "P-0414",
          "sourceIp": "10.20.0.11",
          "action": "Face scan",
          "target": "Miss Achterberg",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 73"
        },
        {
          "pinId": "d10-p22",
          "contextLabel": "LOG-10 · Row 16",
          "timestamp": "20 Sep 2029 14:35",
          "actor": "T-3238",
          "sourceIp": "10.20.0.12",
          "action": "Image scan",
          "target": "Doll, blue, 1 pair",
          "outcome": "MATCHED",
          "detail": "Recipe 0119. Sure 97"
        },
        {
          "pinId": "d10-p15",
          "contextLabel": "LOG-10 · Row 17",
          "timestamp": "24 Sep 2029 10:40",
          "actor": "P-0417",
          "sourceIp": "10.20.0.11",
          "action": "Face scan",
          "target": "Mr Lamb",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 66"
        },
        {
          "pinId": "d10-p16",
          "contextLabel": "LOG-10 · Row 18",
          "timestamp": "26 Sep 2029 11:20",
          "actor": "T-3245",
          "sourceIp": "10.20.0.12",
          "action": "Image scan",
          "target": "The Talbot, fox, 1 pair. Taken in the snug",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 49"
        },
        {
          "pinId": "d10-p17",
          "contextLabel": "LOG-10 · Row 19",
          "timestamp": "01 Oct 2029 09:50",
          "actor": "P-0420",
          "sourceIp": "10.20.0.11",
          "action": "Face scan",
          "target": "Mrs Delacourt",
          "outcome": "MATCHED",
          "detail": "Recipe 0322. Sure 96"
        },
        {
          "pinId": "d10-p18",
          "contextLabel": "LOG-10 · Row 20",
          "timestamp": "08 Oct 2029 11:05",
          "actor": "P-0423",
          "sourceIp": "10.20.0.11",
          "action": "Face scan",
          "target": "Mr Szymański",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 70"
        },
        {
          "pinId": "d10-p23",
          "contextLabel": "LOG-10 · Row 21",
          "timestamp": "11 Oct 2029 09:25",
          "actor": "T-3256",
          "sourceIp": "10.20.0.12",
          "action": "Image scan",
          "target": "Bear, 6 pairs",
          "outcome": "MATCHED",
          "detail": "Recipe 0102. Sure 93"
        },
        {
          "pinId": "d10-p19",
          "contextLabel": "LOG-10 · Row 22",
          "timestamp": "15 Oct 2029 09:25",
          "actor": "P-0427",
          "sourceIp": "10.20.0.11",
          "action": "Face scan",
          "target": "Mrs Hallam",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 75"
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-11",
      "code": "LOG-11",
      "title": "The Camera Log",
      "subtitle": "Camera and user access events",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 Oct 2029",
      "author": "Peeper",
      "systemName": "PEEPER · FITTING CAMERA",
      "queryWindowPin": {
        "pinId": "d11-p01",
        "contextLabel": "Camera log · Range",
        "text": "Quince Row, 4 June–19 October 2029. Sample of reference checks, unassigned captures and user access events. Scheduled 08:45 checks: 99 passed, 0 failed."
      },
      "entries": [
        {
          "pinId": "d11-p02",
          "contextLabel": "LOG-11 · Row 01",
          "timestamp": "04 Jun 2029 08:45",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "White check",
          "target": "Holder",
          "outcome": "PASSED",
          "detail": "White found. Taken as white"
        },
        {
          "pinId": "d11-p15",
          "contextLabel": "LOG-11 · Row 02",
          "timestamp": "13 Jun 2029 08:45",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "White check",
          "target": "Holder",
          "outcome": "PASSED",
          "detail": "White found. Taken as white"
        },
        {
          "pinId": "d11-p03",
          "contextLabel": "LOG-11 · Row 03",
          "timestamp": "18 Jul 2029 02:51",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "Capture",
          "target": "A pair of eyes",
          "outcome": "READ",
          "detail": "Orange. Recipe 0088. Sure 97. No order. Front door shut"
        },
        {
          "pinId": "d11-p16",
          "contextLabel": "LOG-11 · Row 04",
          "timestamp": "19 Jul 2029 08:45",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "White check",
          "target": "Holder",
          "outcome": "PASSED",
          "detail": "White found. Taken as white"
        },
        {
          "pinId": "d11-p04",
          "contextLabel": "LOG-11 · Row 05",
          "timestamp": "01 Aug 2029 02:48",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "Capture",
          "target": "A pair of eyes",
          "outcome": "READ",
          "detail": "Orange. Recipe 0088. Sure 97. No order. Front door shut"
        },
        {
          "pinId": "d11-p05",
          "contextLabel": "LOG-11 · Row 06",
          "timestamp": "09 Aug 2029 08:45",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "White check",
          "target": "Holder",
          "outcome": "PASSED",
          "detail": "White found. Taken as white"
        },
        {
          "pinId": "d11-p06",
          "contextLabel": "LOG-11 · Row 07",
          "timestamp": "09 Aug 2029 16:12",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "White check",
          "target": "Holder",
          "outcome": "EMPTY",
          "detail": "Nothing in the holder. Light off"
        },
        {
          "pinId": "d11-p07",
          "contextLabel": "LOG-11 · Row 08",
          "timestamp": "09 Aug 2029 16:34",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "White check",
          "target": "Holder",
          "outcome": "PASSED",
          "detail": "New white found. Taken as white. Light on"
        },
        {
          "pinId": "d11-p08",
          "contextLabel": "LOG-11 · Row 09",
          "timestamp": "10 Aug 2029 08:45",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "White check",
          "target": "Holder",
          "outcome": "PASSED",
          "detail": "White found. Taken as white"
        },
        {
          "pinId": "d11-p09",
          "contextLabel": "LOG-11 · Row 10",
          "timestamp": "22 Aug 2029 02:55",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "Capture",
          "target": "A pair of eyes",
          "outcome": "READ",
          "detail": "Orange. Recipe 0088. Sure 97. No order. Front door shut"
        },
        {
          "pinId": "d11-p17",
          "contextLabel": "LOG-11 · Row 11",
          "timestamp": "05 Sep 2029 08:45",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "White check",
          "target": "Holder",
          "outcome": "PASSED",
          "detail": "White found. Taken as white"
        },
        {
          "pinId": "d11-p10",
          "contextLabel": "LOG-11 · Row 12",
          "timestamp": "12 Sep 2029 15:05",
          "actor": "t.skidmore",
          "sourceIp": "10.20.0.15",
          "action": "Export",
          "target": "Recipe book",
          "outcome": "DONE",
          "detail": "347 recipes, plain text"
        },
        {
          "pinId": "d11-p11",
          "contextLabel": "LOG-11 · Row 13",
          "timestamp": "13 Sep 2029 14:20",
          "actor": "s.glimhurst",
          "sourceIp": "198.51.100.24",
          "action": "View record",
          "target": "Canon Pettifer",
          "outcome": "REFUSED",
          "detail": "Not one of the three people named by Gimlett’s"
        },
        {
          "pinId": "d11-p12",
          "contextLabel": "LOG-11 · Row 14",
          "timestamp": "13 Sep 2029 14:22",
          "actor": "s.glimhurst",
          "sourceIp": "198.51.100.24",
          "action": "View record",
          "target": "Canon Pettifer",
          "outcome": "REFUSED",
          "detail": "Not one of the three people named by Gimlett’s"
        },
        {
          "pinId": "d11-p13",
          "contextLabel": "LOG-11 · Row 15",
          "timestamp": "10 Oct 2029 02:49",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "Capture",
          "target": "A pair of eyes",
          "outcome": "READ",
          "detail": "Orange. Recipe 0088. Sure 97. No order. Front door shut"
        },
        {
          "pinId": "d11-p14",
          "contextLabel": "LOG-11 · Row 16",
          "timestamp": "19 Oct 2029 08:45",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "White check",
          "target": "Holder",
          "outcome": "PASSED",
          "detail": "White found. Taken as white"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-12",
      "code": "BOOK-12",
      "title": "The Recipe Book",
      "subtitle": "A page from Peeper, copied out",
      "categoryLabel": "RECIPES",
      "date": "12 Sep 2029",
      "author": "Thelma Skidmore",
      "headerNotePin": {
        "pinId": "d12-p01",
        "contextLabel": "Recipe book · Heading",
        "text": "Three hundred and forty-seven recipes, in our own rod numbers, in the order in which they were put in. I have copied the first page and any other that you may be asked about. T. S."
      },
      "columns": [
        "Recipe",
        "Rods",
        "Put in",
        "From",
        "In words"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d12-p02",
              "contextLabel": "Recipe book · Row 01, Recipe",
              "text": "0001"
            },
            {
              "pinId": "d12-p03",
              "contextLabel": "Recipe book · Row 01, Rods",
              "text": "52, 17, 9. Fleck 33 at seven o’clock"
            },
            {
              "pinId": "d12-p04",
              "contextLabel": "Recipe book · Row 01, Put in",
              "text": "12 Feb 2029"
            },
            {
              "pinId": "d12-p05",
              "contextLabel": "Recipe book · Row 01, From",
              "text": "W. Arkinstall, fitting room"
            },
            {
              "pinId": "d12-p06",
              "contextLabel": "Recipe book · Row 01, In words",
              "text": "Grey-green with a crumb in it"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d12-p07",
              "contextLabel": "Recipe book · Row 02, Recipe",
              "text": "0002"
            },
            {
              "pinId": "d12-p08",
              "contextLabel": "Recipe book · Row 02, Rods",
              "text": "14, 60"
            },
            {
              "pinId": "d12-p09",
              "contextLabel": "Recipe book · Row 02, Put in",
              "text": "4 Jun 2029"
            },
            {
              "pinId": "d12-p10",
              "contextLabel": "Recipe book · Row 02, From",
              "text": "Old eye, drawer 2"
            },
            {
              "pinId": "d12-p11",
              "contextLabel": "Recipe book · Row 02, In words",
              "text": "Pale blue"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d12-p12",
              "contextLabel": "Recipe book · Row 03, Recipe",
              "text": "0003"
            },
            {
              "pinId": "d12-p13",
              "contextLabel": "Recipe book · Row 03, Rods",
              "text": "41, 60"
            },
            {
              "pinId": "d12-p14",
              "contextLabel": "Recipe book · Row 03, Put in",
              "text": "4 Jun 2029"
            },
            {
              "pinId": "d12-p15",
              "contextLabel": "Recipe book · Row 03, From",
              "text": "Old eye, drawer 2"
            },
            {
              "pinId": "d12-p16",
              "contextLabel": "Recipe book · Row 03, In words",
              "text": "Blue, as in “blue”"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d12-p17",
              "contextLabel": "Recipe book · Row 04, Recipe",
              "text": "0088"
            },
            {
              "pinId": "d12-p18",
              "contextLabel": "Recipe book · Row 04, Rods",
              "text": "101, 6"
            },
            {
              "pinId": "d12-p19",
              "contextLabel": "Recipe book · Row 04, Put in",
              "text": "4 Jun 2029"
            },
            {
              "pinId": "d12-p20",
              "contextLabel": "Recipe book · Row 04, From",
              "text": "Old pattern card, 1911"
            },
            {
              "pinId": "d12-p21",
              "contextLabel": "Recipe book · Row 04, In words",
              "text": "Orange. Owls, and one gentleman in Hove"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d12-p22",
              "contextLabel": "Recipe book · Row 05, Recipe",
              "text": "0102"
            },
            {
              "pinId": "d12-p23",
              "contextLabel": "Recipe book · Row 05, Rods",
              "text": "77, 80"
            },
            {
              "pinId": "d12-p24",
              "contextLabel": "Recipe book · Row 05, Put in",
              "text": "4 Jun 2029"
            },
            {
              "pinId": "d12-p25",
              "contextLabel": "Recipe book · Row 05, From",
              "text": "Old eye, drawer 9"
            },
            {
              "pinId": "d12-p26",
              "contextLabel": "Recipe book · Row 05, In words",
              "text": "Bear"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d12-p27",
              "contextLabel": "Recipe book · Row 06, Recipe",
              "text": "0204"
            },
            {
              "pinId": "d12-p28",
              "contextLabel": "Recipe book · Row 06, Rods",
              "text": "80, 81, 12"
            },
            {
              "pinId": "d12-p29",
              "contextLabel": "Recipe book · Row 06, Put in",
              "text": "4 Jun 2029"
            },
            {
              "pinId": "d12-p30",
              "contextLabel": "Recipe book · Row 06, From",
              "text": "Canon Pettifer, fitting room"
            },
            {
              "pinId": "d12-p31",
              "contextLabel": "Recipe book · Row 06, In words",
              "text": "Brown. Says sherry. It is brown"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d12-p32",
              "contextLabel": "Recipe book · Row 07, Recipe",
              "text": "0219"
            },
            {
              "pinId": "d12-p33",
              "contextLabel": "Recipe book · Row 07, Rods",
              "text": "41, 9"
            },
            {
              "pinId": "d12-p34",
              "contextLabel": "Recipe book · Row 07, Put in",
              "text": "9 Jul 2029"
            },
            {
              "pinId": "d12-p35",
              "contextLabel": "Recipe book · Row 07, From",
              "text": "Mr Crabbe, fitting room"
            },
            {
              "pinId": "d12-p36",
              "contextLabel": "Recipe book · Row 07, In words",
              "text": "Blue, very fair"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d12-p37",
              "contextLabel": "Recipe book · Row 08, Recipe",
              "text": "0322"
            },
            {
              "pinId": "d12-p38",
              "contextLabel": "Recipe book · Row 08, Rods",
              "text": "14, 9, 60"
            },
            {
              "pinId": "d12-p39",
              "contextLabel": "Recipe book · Row 08, Put in",
              "text": "1 Oct 2029"
            },
            {
              "pinId": "d12-p40",
              "contextLabel": "Recipe book · Row 08, From",
              "text": "Mrs Delacourt, fitting room"
            },
            {
              "pinId": "d12-p41",
              "contextLabel": "Recipe book · Row 08, In words",
              "text": "Grey-blue"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-13",
      "code": "SET-13",
      "title": "Peeper settings sheet",
      "subtitle": "Quince Row installation, 31 May",
      "categoryLabel": "SETTINGS",
      "date": "31 May 2029",
      "author": "Ronke Thistleby",
      "headerNotePin": {
        "pinId": "d13-p01",
        "contextLabel": "Settings sheet · Heading",
        "text": "Quince Row engineering page. Gimlett’s has viewing rights. Previous viewing requests: 0."
      },
      "columns": [
        "Line",
        "What it is",
        "Set to",
        "Where the setting came from",
        "Who may change it"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Settings sheet · Row 01, Line",
              "text": "1"
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Settings sheet · Row 01, What it is",
              "text": "Rod numbers"
            },
            {
              "pinId": "d13-p04",
              "contextLabel": "Settings sheet · Row 01, Set to",
              "text": "Gimlett’s own"
            },
            {
              "pinId": "d13-p05",
              "contextLabel": "Settings sheet · Row 01, Where the setting came from",
              "text": "Typed in at Quince Row"
            },
            {
              "pinId": "d13-p06",
              "contextLabel": "Settings sheet · Row 01, Who may change it",
              "text": "Gimlett’s"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d13-p07",
              "contextLabel": "Settings sheet · Row 02, Line",
              "text": "2"
            },
            {
              "pinId": "d13-p08",
              "contextLabel": "Settings sheet · Row 02, What it is",
              "text": "Patient page access"
            },
            {
              "pinId": "d13-p09",
              "contextLabel": "Settings sheet · Row 02, Set to",
              "text": "Three: H. Gimlett, O. Raybould, T. Skidmore"
            },
            {
              "pinId": "d13-p10",
              "contextLabel": "Settings sheet · Row 02, Where the setting came from",
              "text": "Gimlett’s"
            },
            {
              "pinId": "d13-p11",
              "contextLabel": "Settings sheet · Row 02, Who may change it",
              "text": "Gimlett’s"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d13-p57",
              "contextLabel": "Settings sheet · Row 03, Line",
              "text": "3"
            },
            {
              "pinId": "d13-p58",
              "contextLabel": "Settings sheet · Row 03, What it is",
              "text": "Order date format"
            },
            {
              "pinId": "d13-p59",
              "contextLabel": "Settings sheet · Row 03, Set to",
              "text": "DD/MM/YYYY"
            },
            {
              "pinId": "d13-p60",
              "contextLabel": "Settings sheet · Row 03, Where the setting came from",
              "text": "Site setup"
            },
            {
              "pinId": "d13-p61",
              "contextLabel": "Settings sheet · Row 03, Who may change it",
              "text": "Gimlett’s"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d13-p12",
              "contextLabel": "Settings sheet · Row 04, Line",
              "text": "4"
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Settings sheet · Row 04, What it is",
              "text": "Match confidence (“Sure”) below 80"
            },
            {
              "pinId": "d13-p14",
              "contextLabel": "Settings sheet · Row 04, Set to",
              "text": "Use the first recipe in the book"
            },
            {
              "pinId": "d13-p15",
              "contextLabel": "Settings sheet · Row 04, Where the setting came from",
              "text": "Factory default"
            },
            {
              "pinId": "d13-p16",
              "contextLabel": "Settings sheet · Row 04, Who may change it",
              "text": "Glimhurst"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d13-p17",
              "contextLabel": "Settings sheet · Row 05, Line",
              "text": "5"
            },
            {
              "pinId": "d13-p18",
              "contextLabel": "Settings sheet · Row 05, What it is",
              "text": "Require operator confirmation"
            },
            {
              "pinId": "d13-p19",
              "contextLabel": "Settings sheet · Row 05, Set to",
              "text": "Off"
            },
            {
              "pinId": "d13-p20",
              "contextLabel": "Settings sheet · Row 05, Where the setting came from",
              "text": "Factory default"
            },
            {
              "pinId": "d13-p21",
              "contextLabel": "Settings sheet · Row 05, Who may change it",
              "text": "Glimhurst"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d13-p22",
              "contextLabel": "Settings sheet · Row 06, Line",
              "text": "6"
            },
            {
              "pinId": "d13-p23",
              "contextLabel": "Settings sheet · Row 06, What it is",
              "text": "Bench display"
            },
            {
              "pinId": "d13-p24",
              "contextLabel": "Settings sheet · Row 06, Set to",
              "text": "MATCHED, for every order with a recipe"
            },
            {
              "pinId": "d13-p25",
              "contextLabel": "Settings sheet · Row 06, Where the setting came from",
              "text": "Factory default"
            },
            {
              "pinId": "d13-p26",
              "contextLabel": "Settings sheet · Row 06, Who may change it",
              "text": "Glimhurst"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d13-p27",
              "contextLabel": "Settings sheet · Row 07, Line",
              "text": "7"
            },
            {
              "pinId": "d13-p28",
              "contextLabel": "Settings sheet · Row 07, What it is",
              "text": "White reference check"
            },
            {
              "pinId": "d13-p29",
              "contextLabel": "Settings sheet · Row 07, Set to",
              "text": "08:45. Use holder contents as white reference"
            },
            {
              "pinId": "d13-p30",
              "contextLabel": "Settings sheet · Row 07, Where the setting came from",
              "text": "Factory default"
            },
            {
              "pinId": "d13-p31",
              "contextLabel": "Settings sheet · Row 07, Who may change it",
              "text": "Glimhurst"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d13-p62",
              "contextLabel": "Settings sheet · Row 08, Line",
              "text": "8"
            },
            {
              "pinId": "d13-p63",
              "contextLabel": "Settings sheet · Row 08, What it is",
              "text": "Oven temperature unit"
            },
            {
              "pinId": "d13-p64",
              "contextLabel": "Settings sheet · Row 08, Set to",
              "text": "°C"
            },
            {
              "pinId": "d13-p65",
              "contextLabel": "Settings sheet · Row 08, Where the setting came from",
              "text": "Factory default"
            },
            {
              "pinId": "d13-p66",
              "contextLabel": "Settings sheet · Row 08, Who may change it",
              "text": "Glimhurst"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d13-p32",
              "contextLabel": "Settings sheet · Row 09, Line",
              "text": "9"
            },
            {
              "pinId": "d13-p33",
              "contextLabel": "Settings sheet · Row 09, What it is",
              "text": "Oven programme"
            },
            {
              "pinId": "d13-p34",
              "contextLabel": "Settings sheet · Row 09, Set to",
              "text": "HB-2"
            },
            {
              "pinId": "d13-p35",
              "contextLabel": "Settings sheet · Row 09, Where the setting came from",
              "text": "Previous installation with oven"
            },
            {
              "pinId": "d13-p36",
              "contextLabel": "Settings sheet · Row 09, Who may change it",
              "text": "Glimhurst"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d13-p37",
              "contextLabel": "Settings sheet · Row 10, Line",
              "text": "10"
            },
            {
              "pinId": "d13-p38",
              "contextLabel": "Settings sheet · Row 10, What it is",
              "text": "Oven completion status"
            },
            {
              "pinId": "d13-p39",
              "contextLabel": "Settings sheet · Row 10, Set to",
              "text": "ANNEALED, when the programme ends"
            },
            {
              "pinId": "d13-p40",
              "contextLabel": "Settings sheet · Row 10, Where the setting came from",
              "text": "Factory default"
            },
            {
              "pinId": "d13-p41",
              "contextLabel": "Settings sheet · Row 10, Who may change it",
              "text": "Glimhurst"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d13-p42",
              "contextLabel": "Settings sheet · Row 11, Line",
              "text": "11"
            },
            {
              "pinId": "d13-p43",
              "contextLabel": "Settings sheet · Row 11, What it is",
              "text": "Reminder card"
            },
            {
              "pinId": "d13-p44",
              "contextLabel": "Settings sheet · Row 11, Set to",
              "text": "Group card"
            },
            {
              "pinId": "d13-p45",
              "contextLabel": "Settings sheet · Row 11, Where the setting came from",
              "text": "Fairlid Group"
            },
            {
              "pinId": "d13-p46",
              "contextLabel": "Settings sheet · Row 11, Who may change it",
              "text": "Fairlid Group"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d13-p67",
              "contextLabel": "Settings sheet · Row 12, Line",
              "text": "12"
            },
            {
              "pinId": "d13-p68",
              "contextLabel": "Settings sheet · Row 12, What it is",
              "text": "Open order sort"
            },
            {
              "pinId": "d13-p69",
              "contextLabel": "Settings sheet · Row 12, Set to",
              "text": "Order number, ascending"
            },
            {
              "pinId": "d13-p70",
              "contextLabel": "Settings sheet · Row 12, Where the setting came from",
              "text": "Site setup"
            },
            {
              "pinId": "d13-p71",
              "contextLabel": "Settings sheet · Row 12, Who may change it",
              "text": "Gimlett’s"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d13-p47",
              "contextLabel": "Settings sheet · Row 13, Line",
              "text": "13"
            },
            {
              "pinId": "d13-p48",
              "contextLabel": "Settings sheet · Row 13, What it is",
              "text": "Printed list of open orders"
            },
            {
              "pinId": "d13-p49",
              "contextLabel": "Settings sheet · Row 13, Set to",
              "text": "18:00 every day"
            },
            {
              "pinId": "d13-p50",
              "contextLabel": "Settings sheet · Row 13, Where the setting came from",
              "text": "Asked for by T. Skidmore"
            },
            {
              "pinId": "d13-p51",
              "contextLabel": "Settings sheet · Row 13, Who may change it",
              "text": "Gimlett’s"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d13-p52",
              "contextLabel": "Settings sheet · Row 14, Line",
              "text": "14"
            },
            {
              "pinId": "d13-p53",
              "contextLabel": "Settings sheet · Row 14, What it is",
              "text": "Camera trigger"
            },
            {
              "pinId": "d13-p54",
              "contextLabel": "Settings sheet · Row 14, Set to",
              "text": "Pupil detected"
            },
            {
              "pinId": "d13-p55",
              "contextLabel": "Settings sheet · Row 14, Where the setting came from",
              "text": "Factory default"
            },
            {
              "pinId": "d13-p56",
              "contextLabel": "Settings sheet · Row 14, Who may change it",
              "text": "Glimhurst"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-14",
      "code": "LOG-14",
      "title": "Oven controller log",
      "subtitle": "Cycle and operator records, June to October",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 Oct 2029",
      "author": "Peeper",
      "systemName": "PEEPER · OVEN PAGE",
      "queryWindowPin": {
        "pinId": "d14-p01",
        "contextLabel": "Oven log · Range",
        "text": "Quince Row oven controller. Sample of scheduled cycles, manual operations and restarts. Daily load time 18:00."
      },
      "entries": [
        {
          "pinId": "d14-p02",
          "contextLabel": "Oven log · Line 01",
          "timestamp": "04 Jun 2029 18:00",
          "actor": "Oven page",
          "sourceIp": "10.20.0.14",
          "action": "Ran HB-2",
          "target": "23 eyes",
          "outcome": "ANNEALED",
          "detail": "Hold 5 min, cool 36 min. Done 18:41"
        },
        {
          "pinId": "d14-p03",
          "contextLabel": "Oven log · Line 02",
          "timestamp": "08 Jun 2029 12:10",
          "actor": "BY HAND",
          "sourceIp": "10.20.0.14",
          "action": "Heat to 180 and hold",
          "target": "No eyes entered",
          "outcome": "NOT RECORDED",
          "detail": "25 min. No programme"
        },
        {
          "pinId": "d14-p04",
          "contextLabel": "Oven log · Line 03",
          "timestamp": "17 Jul 2029 16:29",
          "actor": "Oven page",
          "sourceIp": "10.20.0.14",
          "action": "Restart",
          "target": "Oven empty",
          "outcome": "READY",
          "detail": "Power off since 14:02"
        },
        {
          "pinId": "d14-p05",
          "contextLabel": "Oven log · Line 04",
          "timestamp": "17 Jul 2029 18:00",
          "actor": "Oven page",
          "sourceIp": "10.20.0.14",
          "action": "Ran HB-2",
          "target": "6 eyes",
          "outcome": "ANNEALED",
          "detail": "Hold 5 min, cool 36 min. Done 18:41"
        },
        {
          "pinId": "d14-p06",
          "contextLabel": "Oven log · Line 05",
          "timestamp": "14 Aug 2029 21:05",
          "actor": "Oven page",
          "sourceIp": "10.20.0.14",
          "action": "Ran HB-2",
          "target": "1 eye. Loaded by O. Raybould",
          "outcome": "ANNEALED",
          "detail": "Hold 5 min, cool 36 min. Done 21:46"
        },
        {
          "pinId": "d14-p07",
          "contextLabel": "Oven log · Line 06",
          "timestamp": "21 Aug 2029 20:50",
          "actor": "Oven page",
          "sourceIp": "10.20.0.14",
          "action": "Ran HB-2",
          "target": "1 eye. Loaded by O. Raybould",
          "outcome": "ANNEALED",
          "detail": "Hold 5 min, cool 36 min. Done 21:31"
        },
        {
          "pinId": "d14-p08",
          "contextLabel": "Oven log · Line 07",
          "timestamp": "24 Aug 2029 12:10",
          "actor": "BY HAND",
          "sourceIp": "10.20.0.14",
          "action": "Heat to 180 and hold",
          "target": "No eyes entered",
          "outcome": "NOT RECORDED",
          "detail": "25 min. No programme"
        },
        {
          "pinId": "d14-p09",
          "contextLabel": "Oven log · Line 08",
          "timestamp": "04 Sep 2029 21:20",
          "actor": "Oven page",
          "sourceIp": "10.20.0.14",
          "action": "Ran HB-2",
          "target": "1 eye. Loaded by O. Raybould",
          "outcome": "ANNEALED",
          "detail": "Hold 5 min, cool 36 min. Done 22:01"
        },
        {
          "pinId": "d14-p10",
          "contextLabel": "Oven log · Line 09",
          "timestamp": "05 Sep 2029 18:00",
          "actor": "Oven page",
          "sourceIp": "10.20.0.14",
          "action": "Ran HB-2",
          "target": "31 eyes",
          "outcome": "ANNEALED",
          "detail": "Hold 5 min, cool 36 min. Done 18:41"
        },
        {
          "pinId": "d14-p11",
          "contextLabel": "Oven log · Line 10",
          "timestamp": "18 Sep 2029 20:45",
          "actor": "Oven page",
          "sourceIp": "10.20.0.14",
          "action": "Ran HB-2",
          "target": "1 eye. Loaded by O. Raybould",
          "outcome": "ANNEALED",
          "detail": "Hold 5 min, cool 36 min. Done 21:26"
        },
        {
          "pinId": "d14-p12",
          "contextLabel": "Oven log · Line 11",
          "timestamp": "12 Oct 2029 12:10",
          "actor": "BY HAND",
          "sourceIp": "10.20.0.14",
          "action": "Heat to 180 and hold",
          "target": "No eyes entered",
          "outcome": "NOT RECORDED",
          "detail": "25 min. No programme"
        },
        {
          "pinId": "d14-p13",
          "contextLabel": "Oven log · Line 12",
          "timestamp": "16 Oct 2029 21:10",
          "actor": "Oven page",
          "sourceIp": "10.20.0.14",
          "action": "Ran HB-2",
          "target": "1 eye. Loaded by O. Raybould",
          "outcome": "ANNEALED",
          "detail": "Hold 5 min, cool 36 min. Done 21:51"
        },
        {
          "pinId": "d14-p14",
          "contextLabel": "Oven log · Line 13",
          "timestamp": "18 Oct 2029 18:00",
          "actor": "Oven page",
          "sourceIp": "10.20.0.14",
          "action": "Ran HB-2",
          "target": "28 eyes",
          "outcome": "ANNEALED",
          "detail": "Hold 5 min, cool 36 min. Done 18:41"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-15",
      "code": "NOTE-15",
      "title": "Second Lamp",
      "subtitle": "A notebook for Stourwick College",
      "categoryLabel": "NOTEBOOK",
      "date": "17 Oct 2029",
      "author": "Zainab Cartmell",
      "meetingLocation": "The bench, the yard and the number 9 bus",
      "attendeesPin": {
        "pinId": "d15-p01",
        "contextLabel": "College notebook · Heading",
        "text": "Z. Cartmell, glass, year two. Private. The tutor marks it, and I would rather that nobody else did."
      },
      "agendaItems": [
        {
          "heading": "Spring",
          "entries": [
            {
              "pinId": "d15-p02",
              "contextLabel": "College notebook · 6 March",
              "text": "6 March: Ten eyes from the oven, ten in the rainbow box. It is two bits of dark glass with a lamp behind. A calm eye looks black. All ten black. Miss R. says that glass remembers being hurried."
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "College notebook · 20 March",
              "text": "20 March: You cannot see strain by looking. The eye is perfect, it is shiny, and it is unhappy. Then somebody puts it in a cold glass of water."
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "College notebook · 3 April",
              "text": "3 April: Miss R. held a face in the window for four minutes and then said, “I don’t know. Come on Thursday.” I did not know that you were allowed to say that."
            }
          ]
        },
        {
          "heading": "Summer",
          "entries": [
            {
              "pinId": "d15-p05",
              "contextLabel": "College notebook · 12 June",
              "text": "12 June: The rainbow box has been put away. I got it out. Ten eyes from Monday night, and nine of them had colours, like petrol in a puddle. I thought that the box was broken, so I tried an eye from March. Black."
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "College notebook · 14 June",
              "text": "14 June: Dropped the doll’s eye. An eye that falls on a stone floor goes everywhere. I found a bit of it in my sandwich."
            },
            {
              "pinId": "d15-p07",
              "contextLabel": "College notebook · 26 June",
              "text": "26 June: Nine out of ten again. I told Miss Gimlett, and she said that the record says ANNEALED."
            }
          ]
        },
        {
          "heading": "August",
          "entries": [
            {
              "pinId": "d15-p08",
              "contextLabel": "College notebook · 8 August",
              "text": "8 August: Thelma has a new recipe for lemon cake. This is not about glass."
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "College notebook · 15 August",
              "text": "15 August: The white square behind the camera has gone round. It has a gold rim. I expect that they sent us a better one."
            },
            {
              "pinId": "d15-p10",
              "contextLabel": "College notebook · 23 August",
              "text": "23 August: Read Miss R. the rod numbers in the drawer, because she was holding the label at the end of her arm. She said 41 and it said 14. She told me that the light was poor. It was noon."
            },
            {
              "pinId": "d15-p11",
              "contextLabel": "College notebook · 30 August",
              "text": "30 August: Dropped the owl. Said so. Miss Gimlett wrote something down."
            }
          ]
        },
        {
          "heading": "Autumn",
          "entries": [
            {
              "pinId": "d15-p12",
              "contextLabel": "College notebook · 18 September",
              "text": "18 September: Second lamp exam. On Tuesdays I am at college all day, so I hear about the breakages on Wednesday, from people being kind."
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "College notebook · 9 October",
              "text": "9 October: Went back for my keys at ten past seven. Miss R. was by herself with an eye in a spoon. She tapped it once with the little brass hammer. Three pieces, like an egg. Then she lit the lamp and began another. She did not see me, and I got the bus without my keys."
            },
            {
              "pinId": "d15-p14",
              "contextLabel": "College notebook · 17 October",
              "text": "17 October: My papers have been on Miss Gimlett’s desk since July. She has to sign to say that I may stay. They are under the breakage book."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d15-p15",
          "contextLabel": "College notebook · To do 01",
          "text": "Ask somebody why a button would ever need to be calm."
        },
        {
          "pinId": "d15-p16",
          "contextLabel": "College notebook · To do 02",
          "text": "Get keys."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-16",
      "code": "POST-16",
      "title": "Letters to Quince Row",
      "subtitle": "From people who can see the answer in a mirror",
      "categoryLabel": "LETTERS",
      "date": "15 Oct 2029",
      "author": "Various hands",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Honor Tonks, Ludwardine",
          "to": "Gimlett’s",
          "sentAt": "17 August 2029",
          "subject": "My eye",
          "headerPin": {
            "pinId": "d16-p01",
            "contextLabel": "Letters in · Honor Tonks, heading",
            "text": "From Honor Tonks, Ludwardine, 17 August 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Letters in · Honor Tonks, paragraph 1",
              "text": "My sister has always said that my eyes are the colour of a wet slate. I took the new one out of its box, put it in and went straight round there. She said, “Which one is it?” She has not said a nice thing to me since 1994."
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Letters in · Honor Tonks, paragraph 2",
              "text": "Please thank the lady who was still at the bench when I telephoned."
            }
          ],
          "signature": "Honor Tonks"
        },
        {
          "messageId": "m-02",
          "from": "Canon Pettifer, Stourwick",
          "to": "Miss Gimlett",
          "sentAt": "31 August 2029",
          "subject": "My spare",
          "headerPin": {
            "pinId": "d16-p04",
            "contextLabel": "Letters in · Canon Pettifer, heading",
            "text": "From Canon Pettifer, Stourwick, 31 August 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p05",
              "contextLabel": "Letters in · Canon Pettifer, paragraph 1",
              "text": "I keep my spare eye in a tumbler of water by the bed. At ten past three this morning it went off. I can think of no other word. I found some of it in my slipper."
            },
            {
              "pinId": "d16-p06",
              "contextLabel": "Letters in · Canon Pettifer, paragraph 2",
              "text": "I have had an eye from your house since 1971, and this is the first one to leave before I did. I was not using it at the time, for which I have given thanks in the proper place."
            },
            {
              "pinId": "d16-p07",
              "contextLabel": "Letters in · Canon Pettifer, paragraph 3",
              "text": "The other one is a very good colour. I should like to know whether I ought to be afraid of it."
            }
          ],
          "signature": "Alban Pettifer"
        },
        {
          "messageId": "m-03",
          "from": "Lionel Hobday, Hobday’s Horses",
          "to": "Gimlett’s",
          "sentAt": "24 September 2029",
          "subject": "Twelve pairs",
          "headerPin": {
            "pinId": "d16-p08",
            "contextLabel": "Letters in · Lionel Hobday, heading",
            "text": "From Lionel Hobday, Hobday’s Horses, 24 September 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p09",
              "contextLabel": "Letters in · Lionel Hobday, paragraph 1",
              "text": "A gentleman came into my yard on Saturday, looked at the horses and sat down on a mounting block. He says that they are all him. My usual is a dark brown. These are grey-green, and there is a spot in them."
            },
            {
              "pinId": "d16-p10",
              "contextLabel": "Letters in · Lionel Hobday, paragraph 2",
              "text": "I had put it down to fashion. They have a thoughtful look, and I have sold five. I should still like to know what happened."
            }
          ],
          "signature": "L. Hobday"
        },
        {
          "messageId": "m-04",
          "from": "Imelda Delacourt, Evesford",
          "to": "Miss Skidmore",
          "sentAt": "5 October 2029",
          "subject": "The wrong blue",
          "headerPin": {
            "pinId": "d16-p11",
            "contextLabel": "Letters in · Imelda Delacourt, heading",
            "text": "From Imelda Delacourt, Evesford, 5 October 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p12",
              "contextLabel": "Letters in · Imelda Delacourt, paragraph 1",
              "text": "The eye that you have made for me is grey. My eyes are blue. Everybody says so. They are the first thing that people notice, and I have been told so by a bishop."
            },
            {
              "pinId": "d16-p13",
              "contextLabel": "Letters in · Imelda Delacourt, paragraph 2",
              "text": "I shall wear dark glasses until it is put right, and I shall say why if I am asked."
            }
          ],
          "signature": "Imelda Delacourt"
        },
        {
          "messageId": "m-05",
          "from": "The Angler’s Rest, Stourwick",
          "to": "Gimlett’s",
          "sentAt": "8 October 2029",
          "subject": "The pike",
          "headerPin": {
            "pinId": "d16-p14",
            "contextLabel": "Letters in · The Angler’s Rest, heading",
            "text": "From The Angler’s Rest, Stourwick, 8 October 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p15",
              "contextLabel": "Letters in · The Angler’s Rest, paragraph 1",
              "text": "We sent you the only picture we had, from the opening in 1936. He has come back looking lovely. Two regulars have stopped sitting underneath him. They say that he looks disappointed."
            }
          ],
          "signature": "Behind the bar"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-17",
      "code": "DIARY-17",
      "title": "Mr Lovelock’s Diary",
      "subtitle": "Thursdays, ten till four",
      "categoryLabel": "DIARY",
      "date": "18 Oct 2029",
      "author": "Aubrey Lovelock",
      "meetingLocation": "The stool by the back window",
      "attendeesPin": {
        "pinId": "d17-p01",
        "contextLabel": "Polishing diary · Heading",
        "text": "A. Lovelock, polisher. An eye wants a polish once a year, or the lid begins to notice. I count heads, and I do the crossword between them."
      },
      "agendaItems": [
        {
          "heading": "Heads",
          "entries": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Polishing diary · March",
              "text": "March: 31 people. Finished the crossword twice."
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Polishing diary · April",
              "text": "April: 29. Canon Pettifer brought a marrow."
            },
            {
              "pinId": "d17-p04",
              "contextLabel": "Polishing diary · May",
              "text": "May: 33. No time for the crossword."
            },
            {
              "pinId": "d17-p05",
              "contextLabel": "Polishing diary · June",
              "text": "June: 30. New cards begin."
            },
            {
              "pinId": "d17-p06",
              "contextLabel": "Polishing diary · July",
              "text": "July: 22."
            },
            {
              "pinId": "d17-p07",
              "contextLabel": "Polishing diary · August",
              "text": "August: 15. Finished the crossword most weeks."
            },
            {
              "pinId": "d17-p08",
              "contextLabel": "Polishing diary · September",
              "text": "September: 9. I have begun the one in the French newspaper."
            },
            {
              "pinId": "d17-p09",
              "contextLabel": "Polishing diary · October, so far",
              "text": "October, so far: 4. Two of them had come about the gas."
            }
          ]
        },
        {
          "heading": "In the margin",
          "entries": [
            {
              "pinId": "d17-p10",
              "contextLabel": "Polishing diary · Margin 01",
              "text": "Cheek before the Queen, found under a cup. Six letters. (SAUCER.) It has been going round my head since August."
            },
            {
              "pinId": "d17-p11",
              "contextLabel": "Polishing diary · Margin 02",
              "text": "Mr Quennell has always come in September. Met him in the market. He says that he has been done already, in Birmingham, and that they gave him a biscuit."
            },
            {
              "pinId": "d17-p12",
              "contextLabel": "Polishing diary · Margin 03",
              "text": "Have told Hesper that I am run off my feet."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d17-p13",
          "contextLabel": "Polishing diary · To do 01",
          "text": "Buy more polish. (Have not opened the last tin.)"
        },
        {
          "pinId": "d17-p14",
          "contextLabel": "Polishing diary · To do 02",
          "text": "Find out what “tarte” is, five letters, French."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-18",
      "code": "CARDS-18",
      "title": "Cards Sent in September",
      "subtitle": "Sent by Peeper, on Gimlett’s behalf",
      "categoryLabel": "POST RECORD",
      "date": "30 Sep 2029",
      "author": "Peeper",
      "headerNotePin": {
        "pinId": "d18-p01",
        "contextLabel": "Reminder cards · Heading",
        "text": "41 cards were sent in September. 27 people booked by the telephone number on the card. Ten of the cards are listed. The card shows a duck looking at its reflection. It says: “Time for a shine! Your next polish is at the address below.”"
      },
      "columns": [
        "Sent",
        "To",
        "Last polished",
        "Address on the card",
        "Then"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Reminder cards · Row 01, Sent",
              "text": "3 Sep"
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Reminder cards · Row 01, To",
              "text": "Mr Quennell, Stourwick"
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Reminder cards · Row 01, Last polished",
              "text": "Sep 2028, Quince Row"
            },
            {
              "pinId": "d18-p05",
              "contextLabel": "Reminder cards · Row 01, Address on the card",
              "text": "14 Candlemas Street, Birmingham"
            },
            {
              "pinId": "d18-p06",
              "contextLabel": "Reminder cards · Row 01, Then",
              "text": "Booked"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d18-p07",
              "contextLabel": "Reminder cards · Row 02, Sent",
              "text": "3 Sep"
            },
            {
              "pinId": "d18-p08",
              "contextLabel": "Reminder cards · Row 02, To",
              "text": "Mrs Ashby-Rudd, Ludwardine"
            },
            {
              "pinId": "d18-p09",
              "contextLabel": "Reminder cards · Row 02, Last polished",
              "text": "Sep 2028, Quince Row"
            },
            {
              "pinId": "d18-p10",
              "contextLabel": "Reminder cards · Row 02, Address on the card",
              "text": "14 Candlemas Street, Birmingham"
            },
            {
              "pinId": "d18-p11",
              "contextLabel": "Reminder cards · Row 02, Then",
              "text": "Booked"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d18-p12",
              "contextLabel": "Reminder cards · Row 03, Sent",
              "text": "5 Sep"
            },
            {
              "pinId": "d18-p13",
              "contextLabel": "Reminder cards · Row 03, To",
              "text": "Mr Pascoe, Stourwick"
            },
            {
              "pinId": "d18-p14",
              "contextLabel": "Reminder cards · Row 03, Last polished",
              "text": "Sep 2028, Quince Row"
            },
            {
              "pinId": "d18-p15",
              "contextLabel": "Reminder cards · Row 03, Address on the card",
              "text": "14 Candlemas Street, Birmingham"
            },
            {
              "pinId": "d18-p16",
              "contextLabel": "Reminder cards · Row 03, Then",
              "text": "Nothing yet"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d18-p17",
              "contextLabel": "Reminder cards · Row 04, Sent",
              "text": "7 Sep"
            },
            {
              "pinId": "d18-p18",
              "contextLabel": "Reminder cards · Row 04, To",
              "text": "Miss Dunmore, Evesford"
            },
            {
              "pinId": "d18-p19",
              "contextLabel": "Reminder cards · Row 04, Last polished",
              "text": "Aug 2028, Quince Row"
            },
            {
              "pinId": "d18-p20",
              "contextLabel": "Reminder cards · Row 04, Address on the card",
              "text": "14 Candlemas Street, Birmingham"
            },
            {
              "pinId": "d18-p21",
              "contextLabel": "Reminder cards · Row 04, Then",
              "text": "Booked"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d18-p22",
              "contextLabel": "Reminder cards · Row 05, Sent",
              "text": "10 Sep"
            },
            {
              "pinId": "d18-p23",
              "contextLabel": "Reminder cards · Row 05, To",
              "text": "Mr Arkinstall, Stourwick"
            },
            {
              "pinId": "d18-p24",
              "contextLabel": "Reminder cards · Row 05, Last polished",
              "text": "New in February"
            },
            {
              "pinId": "d18-p25",
              "contextLabel": "Reminder cards · Row 05, Address on the card",
              "text": "14 Candlemas Street, Birmingham"
            },
            {
              "pinId": "d18-p26",
              "contextLabel": "Reminder cards · Row 05, Then",
              "text": "Nothing yet"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d18-p27",
              "contextLabel": "Reminder cards · Row 06, Sent",
              "text": "12 Sep"
            },
            {
              "pinId": "d18-p28",
              "contextLabel": "Reminder cards · Row 06, To",
              "text": "Mr Beddoes, Wrexcombe"
            },
            {
              "pinId": "d18-p29",
              "contextLabel": "Reminder cards · Row 06, Last polished",
              "text": "Sep 2028, Quince Row"
            },
            {
              "pinId": "d18-p30",
              "contextLabel": "Reminder cards · Row 06, Address on the card",
              "text": "14 Candlemas Street, Birmingham"
            },
            {
              "pinId": "d18-p31",
              "contextLabel": "Reminder cards · Row 06, Then",
              "text": "Booked"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d18-p32",
              "contextLabel": "Reminder cards · Row 07, Sent",
              "text": "17 Sep"
            },
            {
              "pinId": "d18-p33",
              "contextLabel": "Reminder cards · Row 07, To",
              "text": "Mrs Iqbal, Ludwardine"
            },
            {
              "pinId": "d18-p34",
              "contextLabel": "Reminder cards · Row 07, Last polished",
              "text": "Oct 2028, Quince Row"
            },
            {
              "pinId": "d18-p35",
              "contextLabel": "Reminder cards · Row 07, Address on the card",
              "text": "14 Candlemas Street, Birmingham"
            },
            {
              "pinId": "d18-p36",
              "contextLabel": "Reminder cards · Row 07, Then",
              "text": "Booked"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d18-p37",
              "contextLabel": "Reminder cards · Row 08, Sent",
              "text": "19 Sep"
            },
            {
              "pinId": "d18-p38",
              "contextLabel": "Reminder cards · Row 08, To",
              "text": "Captain Rourke, Evesford"
            },
            {
              "pinId": "d18-p39",
              "contextLabel": "Reminder cards · Row 08, Last polished",
              "text": "Sep 2028, Quince Row"
            },
            {
              "pinId": "d18-p40",
              "contextLabel": "Reminder cards · Row 08, Address on the card",
              "text": "14 Candlemas Street, Birmingham"
            },
            {
              "pinId": "d18-p41",
              "contextLabel": "Reminder cards · Row 08, Then",
              "text": "Card returned. “At sea”"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d18-p42",
              "contextLabel": "Reminder cards · Row 09, Sent",
              "text": "24 Sep"
            },
            {
              "pinId": "d18-p43",
              "contextLabel": "Reminder cards · Row 09, To",
              "text": "Miss Frayne, Stourwick"
            },
            {
              "pinId": "d18-p44",
              "contextLabel": "Reminder cards · Row 09, Last polished",
              "text": "Sep 2028, Quince Row"
            },
            {
              "pinId": "d18-p45",
              "contextLabel": "Reminder cards · Row 09, Address on the card",
              "text": "14 Candlemas Street, Birmingham"
            },
            {
              "pinId": "d18-p46",
              "contextLabel": "Reminder cards · Row 09, Then",
              "text": "Booked"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d18-p47",
              "contextLabel": "Reminder cards · Row 10, Sent",
              "text": "26 Sep"
            },
            {
              "pinId": "d18-p48",
              "contextLabel": "Reminder cards · Row 10, To",
              "text": "Mr Lovelock, Stourwick"
            },
            {
              "pinId": "d18-p49",
              "contextLabel": "Reminder cards · Row 10, Last polished",
              "text": "Never. He does it himself"
            },
            {
              "pinId": "d18-p50",
              "contextLabel": "Reminder cards · Row 10, Address on the card",
              "text": "14 Candlemas Street, Birmingham"
            },
            {
              "pinId": "d18-p51",
              "contextLabel": "Reminder cards · Row 10, Then",
              "text": "Nothing yet"
            }
          ]
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-19",
      "code": "CO-19",
      "title": "Fairlid Rooms Ltd",
      "subtitle": "From the public register of companies",
      "categoryLabel": "COMPANY RECORD",
      "date": "22 Oct 2029",
      "author": "Public register",
      "issuerName": "Extract printed for the analyst",
      "standardTitle": "Private company, limited by shares",
      "certificateNumberPin": {
        "pinId": "d19-p01",
        "contextLabel": "Company entry · Number",
        "text": "Company 00000419. Opened 3 March 2027."
      },
      "registeredEntityPin": {
        "pinId": "d19-p02",
        "contextLabel": "Company entry · Name and address",
        "text": "Fairlid Rooms Ltd, 14 Candlemas Street, Birmingham."
      },
      "scopeStatementPin": {
        "pinId": "d19-p03",
        "contextLabel": "Company entry · Business",
        "text": "Fitting, cleaning and polishing of artificial eyes. Spectacles on Saturdays."
      },
      "coveredLocationsPin": {
        "pinId": "d19-p04",
        "contextLabel": "Company entry · Owner",
        "text": "All shares are held by Fairlid Group plc, Birmingham. Fairlid Group plc has also held all the shares in Glimhurst Ltd since 8 January 2029."
      },
      "validityDatesPin": {
        "pinId": "d19-p05",
        "contextLabel": "Company entry · Last report",
        "text": "Year to 30 June 2029: “We opened eleven more chairs, and expect to fill them from the reminder service.”"
      },
      "accreditationNotePin": {
        "pinId": "d19-p06",
        "contextLabel": "Company entry · Note",
        "text": "Company particulars are reproduced as filed. No site inspection undertaken."
      },
      "signatory": "Printed at 09:12"
    },
    {
      "kind": "notes",
      "id": "doc-20",
      "code": "REL-20",
      "title": "What Is New in Peeper",
      "subtitle": "January to October 2029",
      "categoryLabel": "RELEASE NOTES",
      "date": "15 Oct 2029",
      "author": "Glimhurst Ltd",
      "meetingLocation": "Sent to every workshop with a Peeper",
      "attendeesPin": {
        "pinId": "d20-p01",
        "contextLabel": "Release notes · Heading",
        "text": "Written by the programmers, who were told to keep it friendly."
      },
      "agendaItems": [
        {
          "heading": "Winter",
          "entries": [
            {
              "pinId": "d20-p02",
              "contextLabel": "Release notes · 15 January",
              "text": "15 January: You may now change the colour of the buttons. (The ones on the screen.)"
            },
            {
              "pinId": "d20-p03",
              "contextLabel": "Release notes · 12 February",
              "text": "12 February: Recipes begin at 0001! Our first real one was read today, at a workshop with a lot of eyes in it. Before this we had been practising on Ronke’s cat."
            },
            {
              "pinId": "d20-p04",
              "contextLabel": "Release notes · 26 February",
              "text": "26 February: An oven page for Harbottle & Bone, who make buttons in Walsall. Their programme is called HB-2: 5 minutes hot, 36 minutes cooling. A coat button is 3 mm thick and does not mind."
            }
          ]
        },
        {
          "heading": "Spring",
          "entries": [
            {
              "pinId": "d20-p05",
              "contextLabel": "Release notes · 14 March",
              "text": "14 March: Nobody likes an empty book. From today each new Peeper arrives with a sample in it, so that you can see how a recipe looks. The sample is recipe 0001, with its picture."
            },
            {
              "pinId": "d20-p06",
              "contextLabel": "Release notes · 9 April",
              "text": "9 April: A new reminder card. Fairlid Group asked for one design for everybody, and has chosen the words. There is a duck."
            },
            {
              "pinId": "d20-p07",
              "contextLabel": "Release notes · 2 May",
              "text": "2 May: Welcome to Canterwell, who make rocking horses in Hull! They are our ninth workshop, and their Peeper went in today. They have no oven. A man in the next street does the glass."
            },
            {
              "pinId": "d20-p08",
              "contextLabel": "Release notes · 31 May",
              "text": "31 May: Setting up is quicker. A new Peeper now copies its switches from the last one, apart from the names."
            }
          ]
        },
        {
          "heading": "Summer and autumn",
          "entries": [
            {
              "pinId": "d20-p09",
              "contextLabel": "Release notes · 16 July",
              "text": "16 July: The camera now wakes by itself. It will read anything with a pupil, so do mind the cat."
            },
            {
              "pinId": "d20-p10",
              "contextLabel": "Release notes · 20 August",
              "text": "20 August: The word MATCHED is now green."
            },
            {
              "pinId": "d20-p11",
              "contextLabel": "Release notes · 8 October",
              "text": "8 October: A fault with French accents is mended. Désolé."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d20-p12",
          "contextLabel": "Release notes · Coming 01",
          "text": "A switch that makes Peeper stop and ask when it is not sure. It is written. Nobody has asked for it."
        },
        {
          "pinId": "d20-p13",
          "contextLabel": "Release notes · Coming 02",
          "text": "A second duck."
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-21",
      "code": "CERT-21",
      "title": "White Tile No. 014",
      "subtitle": "For the camera at Quince Row",
      "categoryLabel": "CERTIFICATE",
      "date": "28 May 2029",
      "author": "Mossop Colour Laboratory",
      "issuerName": "Mossop Colour Laboratory, Leicester",
      "standardTitle": "Reading of a white reference tile",
      "certificateNumberPin": {
        "pinId": "d21-p01",
        "contextLabel": "Colour certificate · Number",
        "text": "MCL 29-0528, issued on 28 May 2029."
      },
      "registeredEntityPin": {
        "pinId": "d21-p02",
        "contextLabel": "Colour certificate · Tile",
        "text": "Tile No. 014. Matt white ceramic. Square, 50 mm by 50 mm. The number is on the back."
      },
      "scopeStatementPin": {
        "pinId": "d21-p03",
        "contextLabel": "Colour certificate · Scope",
        "text": "Calibration applies only to the camera tested in conjunction with Tile No. 014. Substitution invalidates this certificate."
      },
      "coveredLocationsPin": {
        "pinId": "d21-p04",
        "contextLabel": "Colour certificate · Place",
        "text": "Fitting room, Gimlett’s, Quince Row, Stourwick."
      },
      "validityDatesPin": {
        "pinId": "d21-p05",
        "contextLabel": "Colour certificate · Valid",
        "text": "28 May 2029 to 27 May 2030, or until the tile is chipped, lost or replaced."
      },
      "accreditationNotePin": {
        "pinId": "d21-p06",
        "contextLabel": "Colour certificate · Advice",
        "text": "Do not wash or place objects on the tile. A cream reference produces a blue cast in all facial readings."
      },
      "signatory": "P. Mossop, who has seen a great many whites"
    },
    {
      "kind": "register",
      "id": "doc-22",
      "code": "SEND-22",
      "title": "Out of the Door",
      "subtitle": "Trade parcels, February to October 2029",
      "categoryLabel": "DISPATCH",
      "date": "19 Oct 2029",
      "author": "Dennis Farr",
      "headerNotePin": {
        "pinId": "d22-p01",
        "contextLabel": "Dispatch book · Heading",
        "text": "Every trade parcel since 1 February, by customer. We have one customer for horses, and that is Hobday’s of Evesford. Dolls and bears by the box are at the back. Anything that came home again is in the last column."
      },
      "columns": [
        "Customer",
        "What",
        "Sent",
        "How many",
        "Came back"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d22-p02",
              "contextLabel": "Dispatch book · Row 01, Customer",
              "text": "Hobday’s Horses, Evesford"
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "Dispatch book · Row 01, What",
              "text": "Rocking horse eyes"
            },
            {
              "pinId": "d22-p04",
              "contextLabel": "Dispatch book · Row 01, Sent",
              "text": "26 Mar and 24 Aug"
            },
            {
              "pinId": "d22-p05",
              "contextLabel": "Dispatch book · Row 01, How many",
              "text": "36 pairs"
            },
            {
              "pinId": "d22-p06",
              "contextLabel": "Dispatch book · Row 01, Came back",
              "text": "No. One letter"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d22-p07",
              "contextLabel": "Dispatch book · Row 02, Customer",
              "text": "The Angler’s Rest, Stourwick"
            },
            {
              "pinId": "d22-p08",
              "contextLabel": "Dispatch book · Row 02, What",
              "text": "Pike"
            },
            {
              "pinId": "d22-p09",
              "contextLabel": "Dispatch book · Row 02, Sent",
              "text": "22 Jun"
            },
            {
              "pinId": "d22-p10",
              "contextLabel": "Dispatch book · Row 02, How many",
              "text": "1 pair"
            },
            {
              "pinId": "d22-p11",
              "contextLabel": "Dispatch book · Row 02, Came back",
              "text": "No"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d22-p12",
              "contextLabel": "Dispatch book · Row 03, Customer",
              "text": "Miss Peplow, 9 Albion Row"
            },
            {
              "pinId": "d22-p13",
              "contextLabel": "Dispatch book · Row 03, What",
              "text": "Bear"
            },
            {
              "pinId": "d22-p14",
              "contextLabel": "Dispatch book · Row 03, Sent",
              "text": "20 Jul"
            },
            {
              "pinId": "d22-p15",
              "contextLabel": "Dispatch book · Row 03, How many",
              "text": "1 pair"
            },
            {
              "pinId": "d22-p16",
              "contextLabel": "Dispatch book · Row 03, Came back",
              "text": "No"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d22-p17",
              "contextLabel": "Dispatch book · Row 04, Customer",
              "text": "Pomfret Bears, Hove"
            },
            {
              "pinId": "d22-p18",
              "contextLabel": "Dispatch book · Row 04, What",
              "text": "Bears, 40 pairs"
            },
            {
              "pinId": "d22-p19",
              "contextLabel": "Dispatch book · Row 04, Sent",
              "text": "27 Jul"
            },
            {
              "pinId": "d22-p20",
              "contextLabel": "Dispatch book · Row 04, How many",
              "text": "40 pairs"
            },
            {
              "pinId": "d22-p21",
              "contextLabel": "Dispatch book · Row 04, Came back",
              "text": "12 Sep. Four eyes burst on a shelf, in the night"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d22-p22",
              "contextLabel": "Dispatch book · Row 05, Customer",
              "text": "Vickery, taxidermist, Hexmoor"
            },
            {
              "pinId": "d22-p23",
              "contextLabel": "Dispatch book · Row 05, What",
              "text": "Kingfisher"
            },
            {
              "pinId": "d22-p24",
              "contextLabel": "Dispatch book · Row 05, Sent",
              "text": "21 Sep"
            },
            {
              "pinId": "d22-p25",
              "contextLabel": "Dispatch book · Row 05, How many",
              "text": "1 pair"
            },
            {
              "pinId": "d22-p26",
              "contextLabel": "Dispatch book · Row 05, Came back",
              "text": "3 Oct. Left eye cracked across. “Nobody touched it”"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d22-p27",
              "contextLabel": "Dispatch book · Row 06, Customer",
              "text": "The Talbot, Stourwick"
            },
            {
              "pinId": "d22-p28",
              "contextLabel": "Dispatch book · Row 06, What",
              "text": "Fox"
            },
            {
              "pinId": "d22-p29",
              "contextLabel": "Dispatch book · Row 06, Sent",
              "text": "28 Sep"
            },
            {
              "pinId": "d22-p30",
              "contextLabel": "Dispatch book · Row 06, How many",
              "text": "1 pair"
            },
            {
              "pinId": "d22-p31",
              "contextLabel": "Dispatch book · Row 06, Came back",
              "text": "No"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d22-p32",
              "contextLabel": "Dispatch book · Row 07, Customer",
              "text": "Stourwick Theatre"
            },
            {
              "pinId": "d22-p33",
              "contextLabel": "Dispatch book · Row 07, What",
              "text": "Eye of newt"
            },
            {
              "pinId": "d22-p34",
              "contextLabel": "Dispatch book · Row 07, Sent",
              "text": "5 Oct"
            },
            {
              "pinId": "d22-p35",
              "contextLabel": "Dispatch book · Row 07, How many",
              "text": "1"
            },
            {
              "pinId": "d22-p36",
              "contextLabel": "Dispatch book · Row 07, Came back",
              "text": "They would like another"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d22-p37",
              "contextLabel": "Dispatch book · Row 08, Customer",
              "text": "T. Skidmore"
            },
            {
              "pinId": "d22-p38",
              "contextLabel": "Dispatch book · Row 08, What",
              "text": "2 sacks"
            },
            {
              "pinId": "d22-p39",
              "contextLabel": "Dispatch book · Row 08, Sent",
              "text": "12 Mar"
            },
            {
              "pinId": "d22-p40",
              "contextLabel": "Dispatch book · Row 08, How many",
              "text": "1"
            },
            {
              "pinId": "d22-p41",
              "contextLabel": "Dispatch book · Row 08, Came back",
              "text": "No. Collected by her brother-in-law"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-23",
      "code": "WEB-23",
      "title": "Public Search: News and notices",
      "subtitle": "Results for “Glimhurst”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "22 Oct 2029",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d23-p01",
        "contextLabel": "Public Search · Heading",
        "text": "Every result, newest first."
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
              "pinId": "d23-p02",
              "contextLabel": "Public Search · Row 01, Headline",
              "text": "The horse that knows you"
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "Public Search · Row 01, Extract",
              "text": "A toy shop in Ludwardine has moved a rocking horse out of its window after a customer “had a turn”. The shop says that the horse is from Hull and has never met him."
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "Public Search · Row 01, Source",
              "text": "Ludwardine Packet"
            },
            {
              "pinId": "d23-p05",
              "contextLabel": "Public Search · Row 01, Published",
              "text": "8 Sep 2029"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d23-p06",
              "contextLabel": "Public Search · Row 02, Headline",
              "text": "Glimhurst fined £9,000 over falling goods"
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "Public Search · Row 02, Extract",
              "text": "Glimhurst Blinds of Rotherham admitted that eleven of its roller blinds had come down on customers, one of them a magistrate."
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "Public Search · Row 02, Source",
              "text": "Rotherham Chronicle"
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "Public Search · Row 02, Published",
              "text": "14 Jun 2029"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d23-p10",
              "contextLabel": "Public Search · Row 03, Headline",
              "text": "An eye for colour"
            },
            {
              "pinId": "d23-p11",
              "contextLabel": "Public Search · Row 03, Extract",
              "text": "Sebastian Glimhurst tells us that his grandmother left an eye on the piano. Peeper is now in ten workshops."
            },
            {
              "pinId": "d23-p12",
              "contextLabel": "Public Search · Row 03, Source",
              "text": "Coventry Trader"
            },
            {
              "pinId": "d23-p13",
              "contextLabel": "Public Search · Row 03, Published",
              "text": "6 Jun 2029"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d23-p14",
              "contextLabel": "Public Search · Row 04, Headline",
              "text": "Button firm goes electric"
            },
            {
              "pinId": "d23-p15",
              "contextLabel": "Public Search · Row 04, Extract",
              "text": "Harbottle & Bone has thrown out its night shift. “The oven does it in three quarters of an hour,” says Mr Bone."
            },
            {
              "pinId": "d23-p16",
              "contextLabel": "Public Search · Row 04, Source",
              "text": "Walsall Observer"
            },
            {
              "pinId": "d23-p17",
              "contextLabel": "Public Search · Row 04, Published",
              "text": "1 Mar 2029"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d23-p18",
              "contextLabel": "Public Search · Row 05, Headline",
              "text": "Fairlid buys Glimhurst"
            },
            {
              "pinId": "d23-p19",
              "contextLabel": "Public Search · Row 05, Extract",
              "text": "The Birmingham group, which runs a chain of eye rooms, says that it wants “to look after people from the first picture to the yearly polish”."
            },
            {
              "pinId": "d23-p20",
              "contextLabel": "Public Search · Row 05, Source",
              "text": "Midland Business Post"
            },
            {
              "pinId": "d23-p21",
              "contextLabel": "Public Search · Row 05, Published",
              "text": "9 Jan 2029"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d23-p22",
              "contextLabel": "Public Search · Row 06, Headline",
              "text": "Glimhurst win the quiz"
            },
            {
              "pinId": "d23-p23",
              "contextLabel": "Public Search · Row 06, Extract",
              "text": "Glimhurst’s team took the Coventry charity quiz with a perfect round on flags."
            },
            {
              "pinId": "d23-p24",
              "contextLabel": "Public Search · Row 06, Source",
              "text": "Coventry Trader"
            },
            {
              "pinId": "d23-p25",
              "contextLabel": "Public Search · Row 06, Published",
              "text": "19 Nov 2028"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-24",
      "code": "FIT-24",
      "title": "Fitting Cards",
      "subtitle": "Copied from the box by the north window",
      "categoryLabel": "FITTING CARDS",
      "date": "17 Oct 2029",
      "author": "Thelma Skidmore",
      "headerNotePin": {
        "pinId": "d24-p01",
        "contextLabel": "Fitting cards · Heading",
        "text": "One card for each person, filled in with them sitting there. I write down what they say, and sometimes what they do not."
      },
      "columns": [
        "Seen",
        "Person",
        "What was made",
        "What they agreed to",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d24-p02",
              "contextLabel": "Fitting cards · Row 01, Seen",
              "text": "12 Feb 2029"
            },
            {
              "pinId": "d24-p03",
              "contextLabel": "Fitting cards · Row 01, Person",
              "text": "Mr W. Arkinstall"
            },
            {
              "pinId": "d24-p04",
              "contextLabel": "Fitting cards · Row 01, What was made",
              "text": "Left eye. Miss Raybould chose the rods"
            },
            {
              "pinId": "d24-p05",
              "contextLabel": "Fitting cards · Row 01, What they agreed to",
              "text": "“One picture, so that you can make me another if I lose this one.”"
            },
            {
              "pinId": "d24-p06",
              "contextLabel": "Fitting cards · Row 01, Remark",
              "text": "A man from Coventry took it with the new camera, to show us. Mr A. put his tie straight for it."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d24-p07",
              "contextLabel": "Fitting cards · Row 02, Seen",
              "text": "9 Jul 2029"
            },
            {
              "pinId": "d24-p08",
              "contextLabel": "Fitting cards · Row 02, Person",
              "text": "Mr Basil Crabbe"
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "Fitting cards · Row 02, What was made",
              "text": "Left eye. His nineteenth"
            },
            {
              "pinId": "d24-p10",
              "contextLabel": "Fitting cards · Row 02, What they agreed to",
              "text": "Picture for his page"
            },
            {
              "pinId": "d24-p11",
              "contextLabel": "Fitting cards · Row 02, Remark",
              "text": "Cricket umpire. Both his own eyes are perfect. I did not ask, and he did not say."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d24-p12",
              "contextLabel": "Fitting cards · Row 03, Seen",
              "text": "4 Jun 2029"
            },
            {
              "pinId": "d24-p13",
              "contextLabel": "Fitting cards · Row 03, Person",
              "text": "Canon Pettifer"
            },
            {
              "pinId": "d24-p14",
              "contextLabel": "Fitting cards · Row 03, What was made",
              "text": "Right eye, and a spare"
            },
            {
              "pinId": "d24-p15",
              "contextLabel": "Fitting cards · Row 03, What they agreed to",
              "text": "Picture for his page"
            },
            {
              "pinId": "d24-p16",
              "contextLabel": "Fitting cards · Row 03, Remark",
              "text": "First in the chair. Blessed the camera, to be safe."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d24-p17",
              "contextLabel": "Fitting cards · Row 04, Seen",
              "text": "13 Aug 2029"
            },
            {
              "pinId": "d24-p18",
              "contextLabel": "Fitting cards · Row 04, Person",
              "text": "Miss Honor Tonks"
            },
            {
              "pinId": "d24-p19",
              "contextLabel": "Fitting cards · Row 04, What was made",
              "text": "Left eye"
            },
            {
              "pinId": "d24-p20",
              "contextLabel": "Fitting cards · Row 04, What they agreed to",
              "text": "Picture for her page"
            },
            {
              "pinId": "d24-p21",
              "contextLabel": "Fitting cards · Row 04, Remark",
              "text": "Nervous. Has a sister."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d24-p22",
              "contextLabel": "Fitting cards · Row 05, Seen",
              "text": "1 Oct 2029"
            },
            {
              "pinId": "d24-p23",
              "contextLabel": "Fitting cards · Row 05, Person",
              "text": "Mrs Imelda Delacourt"
            },
            {
              "pinId": "d24-p24",
              "contextLabel": "Fitting cards · Row 05, What was made",
              "text": "Left eye"
            },
            {
              "pinId": "d24-p25",
              "contextLabel": "Fitting cards · Row 05, What they agreed to",
              "text": "Picture for her page"
            },
            {
              "pinId": "d24-p26",
              "contextLabel": "Fitting cards · Row 05, Remark",
              "text": "Asked whether she had anything in the good one. She said, “Only mascara.”"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d24-p27",
              "contextLabel": "Fitting cards · Row 06, Seen",
              "text": "15 Oct 2029"
            },
            {
              "pinId": "d24-p28",
              "contextLabel": "Fitting cards · Row 06, Person",
              "text": "Mrs Ruth Hallam"
            },
            {
              "pinId": "d24-p29",
              "contextLabel": "Fitting cards · Row 06, What was made",
              "text": "Left eye"
            },
            {
              "pinId": "d24-p30",
              "contextLabel": "Fitting cards · Row 06, What they agreed to",
              "text": "Picture for her page"
            },
            {
              "pinId": "d24-p31",
              "contextLabel": "Fitting cards · Row 06, Remark",
              "text": "Miss R. told her to come on the Thursday and not before."
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-25",
      "code": "BOOK-25",
      "title": "What Is in the Cupboards",
      "subtitle": "And what is not any more",
      "categoryLabel": "CUPBOARD BOOK",
      "date": "19 Oct 2029",
      "author": "Thelma Skidmore",
      "headerNotePin": {
        "pinId": "d25-p01",
        "contextLabel": "Cupboard book · Heading",
        "text": "I count everything on the first Friday of the month. If you have borrowed it, I know."
      },
      "columns": [
        "Where",
        "What",
        "How many",
        "Counted",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d25-p02",
              "contextLabel": "Cupboard book · Row 01, Where",
              "text": "Canteen"
            },
            {
              "pinId": "d25-p03",
              "contextLabel": "Cupboard book · Row 01, What",
              "text": "Cups, white with a gold rim"
            },
            {
              "pinId": "d25-p04",
              "contextLabel": "Cupboard book · Row 01, How many",
              "text": "12"
            },
            {
              "pinId": "d25-p05",
              "contextLabel": "Cupboard book · Row 01, Counted",
              "text": "5 Oct"
            },
            {
              "pinId": "d25-p06",
              "contextLabel": "Cupboard book · Row 01, Remark",
              "text": "All here."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d25-p07",
              "contextLabel": "Cupboard book · Row 02, Where",
              "text": "Canteen"
            },
            {
              "pinId": "d25-p08",
              "contextLabel": "Cupboard book · Row 02, What",
              "text": "Saucers, white with a gold rim"
            },
            {
              "pinId": "d25-p09",
              "contextLabel": "Cupboard book · Row 02, How many",
              "text": "11"
            },
            {
              "pinId": "d25-p10",
              "contextLabel": "Cupboard book · Row 02, Counted",
              "text": "5 Oct"
            },
            {
              "pinId": "d25-p11",
              "contextLabel": "Cupboard book · Row 02, Remark",
              "text": "Twelve in August. One went on Thursday 9 August. It is in use."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d25-p12",
              "contextLabel": "Cupboard book · Row 03, Where",
              "text": "Rod drawer 14"
            },
            {
              "pinId": "d25-p13",
              "contextLabel": "Cupboard book · Row 03, What",
              "text": "Reading glasses, +2.50"
            },
            {
              "pinId": "d25-p14",
              "contextLabel": "Cupboard book · Row 03, How many",
              "text": "1 pair"
            },
            {
              "pinId": "d25-p15",
              "contextLabel": "Cupboard book · Row 03, Counted",
              "text": "5 Oct"
            },
            {
              "pinId": "d25-p16",
              "contextLabel": "Cupboard book · Row 03, Remark",
              "text": "Not mine. I asked everybody. Miss R. said, “How odd,” and shut the drawer."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d25-p17",
              "contextLabel": "Cupboard book · Row 04, Where",
              "text": "Shelf opposite the camera"
            },
            {
              "pinId": "d25-p18",
              "contextLabel": "Cupboard book · Row 04, What",
              "text": "Owl, stuffed, 1911"
            },
            {
              "pinId": "d25-p19",
              "contextLabel": "Cupboard book · Row 04, How many",
              "text": "1"
            },
            {
              "pinId": "d25-p20",
              "contextLabel": "Cupboard book · Row 04, Counted",
              "text": "5 Oct"
            },
            {
              "pinId": "d25-p21",
              "contextLabel": "Cupboard book · Row 04, Remark",
              "text": "Our own eyes in it, from the old pattern card. Moved there on 4 June to make room for the camera’s box. The bakery’s lorry lights it up beautifully."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d25-p22",
              "contextLabel": "Cupboard book · Row 05, Where",
              "text": "Shed"
            },
            {
              "pinId": "d25-p23",
              "contextLabel": "Cupboard book · Row 05, What",
              "text": "Eyes, 2 sacks"
            },
            {
              "pinId": "d25-p24",
              "contextLabel": "Cupboard book · Row 05, How many",
              "text": "2, now 0"
            },
            {
              "pinId": "d25-p25",
              "contextLabel": "Cupboard book · Row 05, Counted",
              "text": "6 Apr"
            },
            {
              "pinId": "d25-p26",
              "contextLabel": "Cupboard book · Row 05, Remark",
              "text": "£11.40. Earlies. Planted on Good Friday by my brother-in-law."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d25-p27",
              "contextLabel": "Cupboard book · Row 06, Where",
              "text": "Back of the bench cupboard"
            },
            {
              "pinId": "d25-p28",
              "contextLabel": "Cupboard book · Row 06, What",
              "text": "Rainbow box"
            },
            {
              "pinId": "d25-p29",
              "contextLabel": "Cupboard book · Row 06, How many",
              "text": "1"
            },
            {
              "pinId": "d25-p30",
              "contextLabel": "Cupboard book · Row 06, Counted",
              "text": "5 Oct"
            },
            {
              "pinId": "d25-p31",
              "contextLabel": "Cupboard book · Row 06, Remark",
              "text": "Works. Somebody has been using it and putting it back crooked."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d25-p32",
              "contextLabel": "Cupboard book · Row 07, Where",
              "text": "Raybould’s own drawer"
            },
            {
              "pinId": "d25-p33",
              "contextLabel": "Cupboard book · Row 07, What",
              "text": "Little brass hammer"
            },
            {
              "pinId": "d25-p34",
              "contextLabel": "Cupboard book · Row 07, How many",
              "text": "1"
            },
            {
              "pinId": "d25-p35",
              "contextLabel": "Cupboard book · Row 07, Counted",
              "text": "5 Oct"
            },
            {
              "pinId": "d25-p36",
              "contextLabel": "Cupboard book · Row 07, Remark",
              "text": "Shiny. It never used to be."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d25-p37",
              "contextLabel": "Cupboard book · Row 08, Where",
              "text": "Beside the oven"
            },
            {
              "pinId": "d25-p38",
              "contextLabel": "Cupboard book · Row 08, What",
              "text": "Pie tins"
            },
            {
              "pinId": "d25-p39",
              "contextLabel": "Cupboard book · Row 08, How many",
              "text": "19"
            },
            {
              "pinId": "d25-p40",
              "contextLabel": "Cupboard book · Row 08, Counted",
              "text": "5 Oct"
            },
            {
              "pinId": "d25-p41",
              "contextLabel": "Cupboard book · Row 08, Remark",
              "text": "Steak and kidney. Fridays, ten past twelve. Do not tell the insurance."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d25-p42",
              "contextLabel": "Cupboard book · Row 09, Where",
              "text": "On top of the cupboard"
            },
            {
              "pinId": "d25-p43",
              "contextLabel": "Cupboard book · Row 09, What",
              "text": "Clockwork arm for the oven"
            },
            {
              "pinId": "d25-p44",
              "contextLabel": "Cupboard book · Row 09, How many",
              "text": "1"
            },
            {
              "pinId": "d25-p45",
              "contextLabel": "Cupboard book · Row 09, Counted",
              "text": "5 Oct"
            },
            {
              "pinId": "d25-p46",
              "contextLabel": "Cupboard book · Row 09, Remark",
              "text": "Oiled by me. You never know."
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
      "title": "The order record",
      "providerName": "Peeper order page",
      "description": "What the camera answered, order by order, and how sure it was.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-11",
      "title": "The camera log",
      "providerName": "Peeper camera page",
      "description": "When the fitting camera woke, and what it saw.",
      "slotCost": 1
    },
    {
      "id": "req-03",
      "documentId": "doc-12",
      "title": "A page of the recipe book",
      "providerName": "Thelma Skidmore",
      "description": "The colours in Peeper, in rod numbers and in words.",
      "slotCost": 1
    },
    {
      "id": "req-04",
      "documentId": "doc-13",
      "title": "Peeper settings sheet",
      "providerName": "Ronke Thistleby",
      "description": "Settings, source and change permissions for the Quince Row installation.",
      "slotCost": 2
    },
    {
      "id": "req-05",
      "documentId": "doc-14",
      "title": "Oven controller log",
      "providerName": "Peeper oven page",
      "description": "What the oven was told to do at night, and at lunchtime.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-15",
      "title": "The apprentice’s notebook",
      "providerName": "Zainab Cartmell",
      "description": "What she writes down for college.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-16",
      "title": "Letters from customers",
      "providerName": "The front office",
      "description": "Five letters since August.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-17",
      "title": "The polisher’s diary",
      "providerName": "Aubrey Lovelock",
      "description": "How many people came to be polished, month by month.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-18",
      "title": "The reminder cards",
      "providerName": "Peeper cards page",
      "description": "Ten of the cards that went out in September.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-19",
      "title": "The company entry",
      "providerName": "Public register of companies",
      "description": "Who owns Fairlid Rooms, and what it does.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-20",
      "title": "The release notes",
      "providerName": "Glimhurst Ltd",
      "description": "What has changed in Peeper since January.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-21",
      "title": "The colour certificate",
      "providerName": "Mossop Colour Laboratory",
      "description": "How the camera was tested before it came.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-22",
      "title": "The dispatch book",
      "providerName": "Dennis Farr",
      "description": "Trade parcels, and what came home again.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "The fitting cards",
      "providerName": "Thelma Skidmore",
      "description": "Who was seen, what they agreed to and what they said.",
      "slotCost": 1
    },
    {
      "id": "req-15",
      "documentId": "doc-25",
      "title": "The cupboard book",
      "providerName": "Thelma Skidmore",
      "description": "What is in the cupboards, and how many.",
      "slotCost": 1
    },
    {
      "id": "req-16",
      "documentId": "doc-23",
      "title": "News and notices",
      "providerName": "Public sources",
      "description": "Press and trade stories that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Hesper Gimlett",
      "role": "Owner",
      "organisation": "Gimlett’s Eyes",
      "location": "The front office, under the good chandelier",
      "look": {
        "skin": 2,
        "hair": "waves",
        "tone": "grey",
        "top": "waistcoat",
        "colour": "mustard",
        "extra": "earrings",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Fifty-eight. Fifth of the name, and speaks for all of them. Has one glass eye and will not say which, though she will give you three guesses and a biscuit.",
      "openingLine": "Sit in the light. No, our light. You have three guesses, and most people waste the first one on the left.",
      "defaultPinReaction": "We have looked at that with both of them, and we have nothing to say about it.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-01",
          "doc-05"
        ],
        "reaction": "That is our handwriting. It has not changed since 1871, and we meant it."
      },
      "questions": [
        {
          "id": "i01-q1",
          "prompt": "Which of your eyes is made of glass?",
          "response": "That is one guess gone. We were seven. It was a dart, and it was our brother. Ottilie’s teacher made us the first one, and Ottilie has made the other eleven. When we were sixteen she told us that nobody would ever know. We have been trying to catch her out since.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Hesper · Answer 1"
        },
        {
          "id": "i01-q2",
          "prompt": "Why do you think it is the apprentice?",
          "response": "She went on to the second lamp on the sixth of August. The first eye went on the fourteenth. We can count. She did own up to an owl, and we thought the better of her for it. Then there was another one on the Tuesday.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Hesper · Answer 2"
        },
        {
          "id": "i01-q3",
          "prompt": "What happens to the house when Miss Raybould goes?",
          "response": "We have been asked that since our great-grandfather had a cough. There was always somebody coming on. We have thought of it every night since Miss Raybould was sixty. We have had three pupils. One went into paint. One could not do greens. One looked into a widower’s eye for four minutes and married him.",
          "responsePinId": "i01-p03",
          "responseContextLabel": "Hesper · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i01-r1",
          "triggerPinIds": [
            "d15-p14",
            "d06-p22",
            "d15-p07"
          ],
          "reaction": "It is a sheet of paper that says she is good enough to stay. I have had it since July. If I sign and I am wrong, I have wasted three years of a girl’s life. If I sign and I am right, then I am the last Gimlett who could not do it herself. You had better give me a pen.",
          "reactionPinId": "i01-p04",
          "reactionContextLabel": "Hesper · Shown item 01",
          "early": {
            "questionId": "i01-q2",
            "reaction": "Zainab is a nice child. We have some papers of hers somewhere. Everybody has papers.",
            "reactionPinId": "i01-p05",
            "reactionContextLabel": "Hesper · First reply 01"
          }
        },
        {
          "id": "i01-r2",
          "triggerPinIds": [
            "d15-p05",
            "d14-p02",
            "d25-p27"
          ],
          "reaction": "She did tell us. We looked at the record and it said ANNEALED, so we told her that the box must be broken. I have just heard myself say that. My father would have put me in the box.",
          "reactionPinId": "i01-p06",
          "reactionContextLabel": "Hesper · Shown item 02"
        },
        {
          "id": "i01-r3",
          "triggerPinIds": [
            "d25-p22",
            "d22-p37"
          ],
          "reaction": "Seed potatoes. Thelma’s brother-in-law buys his with our order, for the discount. In 1988 somebody sent the wrong sacks to Hove. A taxidermist rang us up to say that his badger was sprouting.",
          "reactionPinId": "i01-p07",
          "reactionContextLabel": "Hesper · Shown item 03"
        },
        {
          "id": "i01-r4",
          "triggerPinIds": [
            "d14-p03",
            "d14-p08",
            "d14-p12",
            "d25-p37"
          ],
          "reaction": "It is the only oven in Stourwick that will take nineteen pies. We designed it for the purpose, when we were our grandfather. The eyes came later.",
          "reactionPinId": "i01-p08",
          "reactionContextLabel": "Hesper · Shown item 04"
        },
        {
          "id": "i01-r5",
          "triggerPinIds": [
            "d08-p02",
            "d19-p04",
            "d19-p05"
          ],
          "reaction": "Sebastian told us that he had been bought by “some people in spectacles”. He did not say that they had chairs. We have bought a machine from a man whose landlord wants our customers.",
          "reactionPinId": "i01-p09",
          "reactionContextLabel": "Hesper · Shown item 05"
        },
        {
          "id": "i01-r6",
          "triggerPinIds": [
            "d17-p12",
            "d17-p08"
          ],
          "reaction": "Four in October? He told us on Thursday that he had not sat down. We said, “Poor Aubrey,” and we bought him a cushion.",
          "reactionPinId": "i01-p10",
          "reactionContextLabel": "Hesper · Shown item 06"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Miss Ottilie Raybould",
      "role": "Colour-matcher",
      "organisation": "Gimlett’s Eyes",
      "location": "The north window",
      "look": {
        "skin": 1,
        "hair": "bun",
        "tone": "white",
        "top": "apron",
        "colour": "blue",
        "lines": true,
        "face": "long"
      },
      "slotCost": 2,
      "bio": "Sixty-seven. Forty-nine years at the north window. Says colours the way other people say names, and does not say much else.",
      "openingLine": "Hazel. Fourteen, forty, and something in the left one that you were born with. Good morning.",
      "defaultPinReaction": "It is paper. I look at faces.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-06"
        ],
        "reaction": "My book. I wrote what happened. I did not always write how."
      },
      "questions": [
        {
          "id": "i02-q1",
          "prompt": "How do you tell what colour somebody is?",
          "response": "You wait. They come in with the colour that they have been told. After a minute they forget that you are there, and then you see it. Mr Arkinstall is sad and green, with a crumb in him. It took me six minutes. I had him right the first time.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Ottilie · Answer 1"
        },
        {
          "id": "i02-q2",
          "prompt": "Is Peeper as good as you are?",
          "response": "In June it was. I went home early, twice. Now it is only very sure of itself. I once told a bishop that I did not know what he was. He came back on a brighter day and he was grey.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Ottilie · Answer 2"
        },
        {
          "id": "i02-q3",
          "prompt": "What do you do on Tuesday evenings?",
          "response": "I stay. The lamps are quiet. Nobody asks me anything. If a thing has to be right by Thursday, then Tuesday is when you make it right.",
          "responsePinId": "i02-p03",
          "responseContextLabel": "Ottilie · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i02-r1",
          "triggerPinIds": [
            "d06-p12",
            "d06-p17",
            "d06-p27",
            "d06-p32",
            "d06-p37",
            "d06-p47",
            "d06-p52",
            "d25-p32",
            "d15-p13"
          ],
          "reaction": "Seven of them were wrong. Not a little wrong. The same wrong each time, and grey, and I knew it from somewhere. You cannot hand that to a person. So I tapped each one and made another. I wrote that they were broken, and they were. I did not know that anybody was blaming the girl. I shall tell Hesper today.",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Ottilie · Shown item 01",
          "early": {
            "questionId": "i02-q3",
            "reaction": "They were broken at the bench. It says so.",
            "reactionPinId": "i02-p05",
            "reactionContextLabel": "Ottilie · First reply 01"
          }
        },
        {
          "id": "i02-r2",
          "triggerPinIds": [
            "d25-p12",
            "d15-p10"
          ],
          "reaction": "My colours are perfect. Ask me anything in this room. It is the numbers. Somebody has started to print them smaller. You may tell the optician, who is expecting me on Thursday. You may not tell Hesper.",
          "reactionPinId": "i02-p06",
          "reactionContextLabel": "Ottilie · Shown item 02"
        },
        {
          "id": "i02-r3",
          "triggerPinIds": [
            "d16-p12",
            "d24-p22",
            "d10-p17"
          ],
          "reaction": "Mrs Delacourt’s own eye is grey. She had a blue lens in it, a cheap one, slightly too low. I asked her and she looked at the ceiling. I made what was underneath. It is the best thing that I have done this year, and she is right to be cross.",
          "reactionPinId": "i02-p07",
          "reactionContextLabel": "Ottilie · Shown item 03"
        },
        {
          "id": "i02-r4",
          "triggerPinIds": [
            "d04-p02",
            "d04-p17",
            "d04-p27",
            "d16-p09",
            "d12-p02"
          ],
          "reaction": "Fifty-two, seventeen, nine. Fleck at seven o’clock. That is Mr Arkinstall. What is he doing there?",
          "reactionPinId": "i02-p08",
          "reactionContextLabel": "Ottilie · Shown item 04"
        },
        {
          "id": "i02-r5",
          "triggerPinIds": [
            "d21-p06",
            "d11-p07",
            "d25-p07"
          ],
          "reaction": "Since the middle of August every face has come out cold. I thought that it was the summer going. The machine sees a person standing in the snow. I have been taking the snow off by hand.",
          "reactionPinId": "i02-p09",
          "reactionContextLabel": "Ottilie · Shown item 05"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Zainab Cartmell",
      "role": "Apprentice lampworker",
      "organisation": "Gimlett’s Eyes",
      "location": "Second lamp, by the yard door",
      "look": {
        "skin": 4,
        "hair": "plait",
        "tone": "black",
        "top": "apron",
        "colour": "green",
        "extra": "pencil"
      },
      "slotCost": 1,
      "bio": "Twenty. Talks at the speed of a sewing machine and has a small burn for every month of the year. Has not lost one of them.",
      "openingLine": "Hi, sorry, don’t touch that, it doesn’t look hot, that’s sort of the whole problem with glass. Who are you?",
      "defaultPinReaction": "I don’t know anything about that, and I’d tell you if I did, because I tell everybody everything.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-15"
        ],
        "reaction": "That’s my notebook. My tutor said that nobody else would read it. It’s fine. It’s completely fine."
      },
      "questions": [
        {
          "id": "i03-q1",
          "prompt": "What have you broken since you came here?",
          "response": "A doll, an owl and Dennis’s mug. That’s it, honestly. I say it out loud the second it happens, because if you wait it gets bigger. I thought that everybody would believe the ones I didn’t do because I’d said the ones I did. It doesn’t work like that, does it?",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Zainab · Answer 1"
        },
        {
          "id": "i03-q2",
          "prompt": "Where are you all day on Tuesdays?",
          "response": "College. Half past eight till five, on the number 9. Tuesday is people’s eyes, and I’m not allowed on people’s eyes yet. So I come in on Wednesday and everyone’s really kind to me, and that’s how I know there’s been another one.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Zainab · Answer 2"
        },
        {
          "id": "i03-q3",
          "prompt": "What does it sound like when an eye breaks?",
          "response": "If you drop it, it’s like a shelf falling over. Bits everywhere, about forty. If you give it a tap it just opens. You get three pieces, like an egg. You’d have to mean it, though. Nobody has ever dropped something and got an egg.",
          "responsePinId": "i03-p03",
          "responseContextLabel": "Zainab · Answer 3"
        },
        {
          "id": "i03-q4",
          "prompt": "What happens if the glass cools too fast?",
          "response": "The outside sets first and then the inside wants to shrink and can’t. So it sort of holds its breath. It can hold it for months, and then you put it in a cold glass of water or, I don’t know, somebody shuts a door. An eye’s thin in some places and thick in others. We used to give it ten hours.",
          "responsePinId": "i03-p04",
          "responseContextLabel": "Zainab · Answer 4"
        }
      ],
      "pinReactions": [
        {
          "id": "i03-r1",
          "triggerPinIds": [
            "d15-p05",
            "d09-p13",
            "d09-p07"
          ],
          "reaction": "I still do it. I put them all in the rainbow box when nobody’s looking. In spring they were black and since June they’re like a disco. I told Miss Gimlett, and she showed me the word. It’s a really nice word. It’s in capitals.",
          "reactionPinId": "i03-p05",
          "reactionContextLabel": "Zainab · Shown item 01"
        },
        {
          "id": "i03-r2",
          "triggerPinIds": [
            "d14-p02",
            "d14-p10",
            "d13-p32",
            "d14-p14"
          ],
          "reaction": "Forty-one minutes? For an eye? No. That isn’t gentle, that’s a bus stop. What’s it for, anyway? HB. Is that like the pencil?",
          "reactionPinId": "i03-p06",
          "reactionContextLabel": "Zainab · Shown item 02"
        },
        {
          "id": "i03-r3",
          "triggerPinIds": [
            "d06-p12",
            "d06-p27",
            "d06-p32",
            "d06-p52",
            "d25-p32"
          ],
          "reaction": "Three pieces. Every single one, three or four pieces. Look at mine: thirty. Not counted. Nobody drops seven eyes and gets seven eggs. Somebody did those on purpose, and I know who has a hammer, and I’d rather you asked her than me, because she taught me everything.",
          "reactionPinId": "i03-p07",
          "reactionContextLabel": "Zainab · Shown item 03"
        },
        {
          "id": "i03-r4",
          "triggerPinIds": [
            "d16-p05",
            "d22-p17",
            "d22-p22"
          ],
          "reaction": "Oh no. Oh, I hate that. Was it in water? That’s what it looks like when it lets its breath out. He’s got another one. Somebody needs to ring him up.",
          "reactionPinId": "i03-p08",
          "reactionContextLabel": "Zainab · Shown item 04"
        },
        {
          "id": "i03-r5",
          "triggerPinIds": [
            "d11-p03",
            "d11-p04",
            "d11-p09",
            "d11-p13",
            "d25-p17"
          ],
          "reaction": "Is it the owl? It’s the owl! His eyes are ours, they’re off the old card. The bread lorry comes up the hill on a Wednesday with its lights on, and he just lights up. Ninety-seven per cent sure. It knows him. That’s quite sweet, actually.",
          "reactionPinId": "i03-p09",
          "reactionContextLabel": "Zainab · Shown item 05"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Thelma Skidmore",
      "role": "Fitting room and appointments",
      "organisation": "Gimlett’s Eyes",
      "location": "The desk by the front door",
      "look": {
        "skin": 2,
        "hair": "bob",
        "tone": "auburn",
        "top": "cardigan",
        "colour": "pink",
        "extra": "pencil",
        "specs": "round"
      },
      "slotCost": 1,
      "bio": "Fifty-five. Counts everything, including you. Knows who has the good scissors and is prepared to wait.",
      "openingLine": "One visitor. That makes three today. Wipe your feet, and that is my pen, and I should like it back.",
      "defaultPinReaction": "I have not counted that, so I will not talk about it.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-09",
          "doc-12",
          "doc-24",
          "doc-25"
        ],
        "reaction": "I typed that, so it is right. I may have left a thing out. That is different."
      },
      "questions": [
        {
          "id": "i04-q1",
          "prompt": "How do people know when to come back?",
          "response": "I used to write to them. One card each, by hand, and I put something in. “How is the knee?” That is why they came. Now a duck does it. The telephone has been very quiet about polishing, and I have two people a week asking me whether we have moved.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Thelma · Answer 1"
        },
        {
          "id": "i04-q2",
          "prompt": "Who stays late, apart from you?",
          "response": "Miss Raybould, on Tuesdays. I do my post until half past seven, so I hear one tap. Just one. Then nothing, and then the lamp goes on again. A dropped eye is a great deal louder, and somebody swears. One tap is not an accident. I have not asked her about it. She has not asked me about something of mine, so we are level.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Thelma · Answer 2"
        },
        {
          "id": "i04-q3",
          "prompt": "Who cleans the fitting room?",
          "response": "I do. Thursdays, at four, when the last one has gone. Floor, mirror, chair, and round the camera. I have never broken a thing in this house in thirty-one years. I should like that written down. No, I should like that not written down.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "Thelma · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i04-r1",
          "triggerPinIds": [
            "d11-p06",
            "d11-p07",
            "d25-p07",
            "d15-p09",
            "d21-p02"
          ],
          "reaction": "All right. I dusted it and it went. The ninth of August, ten past four. It was in two pieces, and the light went off, and there was a lady coming on Monday. So I looked for something white. A saucer from the canteen went in as if it had been made for it, and the light came on again. I have been going to say so for eleven weeks. The gold rim hardly shows.",
          "reactionPinId": "i04-p04",
          "reactionContextLabel": "Thelma · Shown item 01"
        },
        {
          "id": "i04-r2",
          "triggerPinIds": [
            "d18-p02",
            "d18-p07",
            "d13-p42",
            "d20-p06"
          ],
          "reaction": "That is not our address. I put a stamp on nothing now, so I have never seen one. Candlemas Street? We are in Quince Row. We have been in Quince Row since 1871. It is on the front of the building.",
          "reactionPinId": "i04-p05",
          "reactionContextLabel": "Thelma · Shown item 02"
        },
        {
          "id": "i04-r3",
          "triggerPinIds": [
            "d11-p03",
            "d11-p04",
            "d11-p09",
            "d11-p13"
          ],
          "reaction": "Ten to three on a Wednesday is the bread. I moved the owl to that shelf in June, and he looks straight down the lens. It is a hundred and eighteen years since anybody took his picture. I suppose he is pleased.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "Thelma · Shown item 03"
        },
        {
          "id": "i04-r4",
          "triggerPinIds": [
            "d24-p07",
            "d10-p05"
          ],
          "reaction": "I will tell you, but you did not have it from me. He is an umpire. When a batsman argues, he puts his hand in his pocket and says, “Take this one, you need it more than I do.” They keep it. He has got through nineteen, and one went to a bishop.",
          "reactionPinId": "i04-p07",
          "reactionContextLabel": "Thelma · Shown item 04"
        },
        {
          "id": "i04-r5",
          "triggerPinIds": [
            "d25-p22",
            "d22-p37"
          ],
          "reaction": "Potatoes. Eyes are what you plant. I have had a detective here about those sacks, a real one. He stayed for a pie.",
          "reactionPinId": "i04-p08",
          "reactionContextLabel": "Thelma · Shown item 05"
        },
        {
          "id": "i04-r6",
          "triggerPinIds": [
            "d11-p10",
            "d02-p39",
            "d02-p21"
          ],
          "reaction": "I pressed the button to see whether it was true, and it was. Eleven sheets. And only three of us can open a person’s page. I tried it as Dennis, and it told me to go away.",
          "reactionPinId": "i04-p09",
          "reactionContextLabel": "Thelma · Shown item 06"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Aubrey Lovelock",
      "role": "Polisher",
      "organisation": "Gimlett’s Eyes",
      "location": "The stool by the back window",
      "look": {
        "skin": 2,
        "hair": "bald",
        "top": "shirt",
        "colour": "cream",
        "bowTie": true,
        "beard": "moustache",
        "tone": "white",
        "specs": "half",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Seventy-one. Polishes on Thursdays and speaks in crossword clues on all the others. Has an answer for most things and will let you wait for it.",
      "openingLine": "Guest, I hear, speculated. Seven letters. “Guessed.” Never mind. Sit down, I am extremely busy.",
      "defaultPinReaction": "Nothing across, nothing down. I can’t help you with that one.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-17"
        ],
        "reaction": "My diary. The clues are private. The answers you may have."
      },
      "questions": [
        {
          "id": "i05-q1",
          "prompt": "What does a polisher do all day?",
          "response": "Pumice, then rouge, then a wheel made of felt. Ten minutes each, and a chat. The chat is most of it. An old lady told me once that I was the only man who had seen her without it, and she had been married twice.",
          "responsePinId": "i05-p01",
          "responseContextLabel": "Aubrey · Answer 1"
        },
        {
          "id": "i05-q2",
          "prompt": "How busy have you been since the summer?",
          "response": "Rushed off. No rest for the something, six letters. I could hardly tell you when I last looked up. I have a new cushion, as it happens. Hesper bought it. I would rather not talk about the cushion.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "Aubrey · Answer 2"
        },
        {
          "id": "i05-q3",
          "prompt": "Is there a clue that you couldn’t crack?",
          "response": "Crack, no. Leave alone, yes. “Cheek before the Queen, found under a cup.” I saw the answer every time I went past the fitting room, and I told myself that it was a coincidence. There are no coincidences in crosswords. Ask Thelma. She went pink as far as the cardigan.",
          "responsePinId": "i05-p03",
          "responseContextLabel": "Aubrey · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i05-r1",
          "triggerPinIds": [
            "d02-p27",
            "d17-p05",
            "d17-p08",
            "d17-p09",
            "d17-p04"
          ],
          "reaction": "Empty, unhappily, as a chapel on a Monday. I have polished four eyes this month, and one of those was Hesper’s. They stopped when the duck began. I thought that if I said so she would do the sum, and I am seventy-one, and the sum is not in my favour. So I have been sitting here with a wheel running.",
          "reactionPinId": "i05-p04",
          "reactionContextLabel": "Aubrey · Shown item 01",
          "early": {
            "questionId": "i05-q2",
            "reaction": "Those are private figures. One has one’s quiet weeks.",
            "reactionPinId": "i05-p05",
            "reactionContextLabel": "Aubrey · First reply 01"
          }
        },
        {
          "id": "i05-r2",
          "triggerPinIds": [
            "d18-p02",
            "d18-p07",
            "d18-p22",
            "d17-p11",
            "d13-p42"
          ],
          "reaction": "I had one myself. I polish my own, and it told me to go to 14 Candlemas Street, Birmingham. Quennell went. He had a chair that tips back, and a biscuit. I have been here for forty years and it has never once occurred to me to offer them a biscuit.",
          "reactionPinId": "i05-p06",
          "reactionContextLabel": "Aubrey · Shown item 02"
        },
        {
          "id": "i05-r3",
          "triggerPinIds": [
            "d08-p03",
            "d19-p02",
            "d19-p03",
            "d19-p04"
          ],
          "reaction": "So the duck belongs to the man with the chairs. Oh, that is neat. “Bird sends fool to its own pond.” I would have been proud of that.",
          "reactionPinId": "i05-p07",
          "reactionContextLabel": "Aubrey · Shown item 03"
        },
        {
          "id": "i05-r4",
          "triggerPinIds": [
            "d23-p06"
          ],
          "reaction": "That is blinds. Glimhurst Blinds, in Rotherham. My sister had one come down on her in the bath. No relation. They cannot be, as nobody there answers the telephone.",
          "reactionPinId": "i05-p08",
          "reactionContextLabel": "Aubrey · Shown item 04"
        },
        {
          "id": "i05-r5",
          "triggerPinIds": [
            "d14-p03",
            "d14-p12",
            "d25-p37"
          ],
          "reaction": "Pastry covering for a kidney, three letters. Friday, ten past twelve. If you tell the insurance, I shall deny it in anagrams.",
          "reactionPinId": "i05-p09",
          "reactionContextLabel": "Aubrey · Shown item 05"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Wilfred Arkinstall",
      "role": "Retired postman",
      "organisation": "A customer",
      "location": "14 Weir Street, Stourwick",
      "look": {
        "skin": 2,
        "hair": "short",
        "tone": "white",
        "top": "coat",
        "colour": "navy",
        "hat": "flat",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Seventy-four. Thirty-six years on the same walk. Knows every door in Stourwick by its letterbox, and is on good terms with most of the dogs.",
      "openingLine": "You’ll be number 9’s analyst. She said. Come in, mind the step, everyone does it once.",
      "defaultPinReaction": "That’s not one I ever delivered. I wouldn’t like to guess.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-04"
        ],
        "reaction": "I wrote that in the back of my round book. There were some pages left."
      },
      "questions": [
        {
          "id": "i06-q1",
          "prompt": "What did they tell you the picture was for?",
          "response": "Another eye, in case I dropped this one down the sink. One picture, and I said yes to one. A young man in a nice coat took it. I did my tie. He said, “That’ll be number one,” and I was quite pleased. I’d never been number one for anything.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "Wilfred · Answer 1"
        },
        {
          "id": "i06-q2",
          "prompt": "What was it like, seeing the horse?",
          "response": "Quiet. You know when you catch sight of yourself in a shop window and think, who’s that old man? It was like that, only it was a horse. My granddaughter waved at it. I’ve been in to see the bear since. She gives me tea.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Wilfred · Answer 2"
        },
        {
          "id": "i06-q3",
          "prompt": "Where will you go to have it polished?",
          "response": "Well, that’s the thing. I had a card with a duck on it. It said 14 Candlemas Street, Birmingham. Now, I know where Gimlett’s is. I put letters through that door for thirty-six years. I thought, they’ve never moved and not told the postman.",
          "responsePinId": "i06-p03",
          "responseContextLabel": "Wilfred · Answer 3"
        },
        {
          "id": "i06-q4",
          "prompt": "What is it that you want, Mr Arkinstall?",
          "response": "I’d like to know how many. I don’t want paying. My wife, Joan, used to look at me across the breakfast and say, “You’ve a crumb in your eye.” Fifty years. I don’t mind it going about, but I’d like to know where she’s left it.",
          "responsePinId": "i06-p04",
          "responseContextLabel": "Wilfred · Answer 4"
        }
      ],
      "pinReactions": [
        {
          "id": "i06-r1",
          "triggerPinIds": [
            "d12-p02",
            "d24-p02"
          ],
          "reaction": "That’s me. The twelfth of February, that’s when they did it. He said that I’d be number one, and I thought that he was being kind. I had 412 letterboxes, and I never thought of any of them as a number, except number 40.",
          "reactionPinId": "i06-p05",
          "reactionContextLabel": "Wilfred · Shown item 01"
        },
        {
          "id": "i06-r2",
          "triggerPinIds": [
            "d20-p05"
          ],
          "reaction": "With my picture? To every one? Well. How many is that? I only did my tie for the one.",
          "reactionPinId": "i06-p06",
          "reactionContextLabel": "Wilfred · Shown item 02"
        },
        {
          "id": "i06-r3",
          "triggerPinIds": [
            "d16-p09",
            "d22-p02",
            "d10-p11"
          ],
          "reaction": "He was very good about it, Mr Hobday. He turned two of them round so that I could sit in peace.",
          "reactionPinId": "i06-p07",
          "reactionContextLabel": "Wilfred · Shown item 03"
        },
        {
          "id": "i06-r4",
          "triggerPinIds": [
            "d20-p07",
            "d04-p42"
          ],
          "reaction": "Hull? I’ve never been to Hull. That’s what I’d tell the police, isn’t it? “I’ve never been to Hull.” And there I’d be, in all the windows.",
          "reactionPinId": "i06-p08",
          "reactionContextLabel": "Wilfred · Shown item 04"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Ronke Thistleby",
      "role": "Engineer",
      "organisation": "Glimhurst Ltd",
      "location": "On the telephone from Coventry",
      "look": {
        "skin": 6,
        "hair": "curls",
        "tone": "black",
        "top": "jumper",
        "colour": "orange",
        "extra": "headset"
      },
      "slotCost": 2,
      "bio": "Thirty-four. Builds cameras and has a cat called Aperture. Used to teach science, and still has you do the experiment yourself.",
      "openingLine": "Hello. I’ve got forty minutes. Have you got a pencil, and both hands? Good. Go ahead.",
      "defaultPinReaction": "I can’t show you that one, and I’d only be guessing.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "doc-13"
        ],
        "reaction": "I drew that up, and it’s accurate. I can do it again with a torch, if the words don’t help."
      },
      "questions": [
        {
          "id": "i07-q1",
          "prompt": "What happens when somebody’s eyes are difficult?",
          "response": "Shut one eye and look across the room. You still get an answer, don’t you? It’s just a worse one. Peeper scores itself out of 100. Under 80, it takes the first recipe in the book and carries on, because the bench needs three numbers, and an empty screen looks like a broken machine. In the spring I wrote a switch that makes it stop and say “I don’t know”. Nobody’s ever rung up and asked me for it.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Ronke · Answer 1"
        },
        {
          "id": "i07-q2",
          "prompt": "What does the word MATCHED actually mean?",
          "response": "Think of a number, and don’t tell me. Now I say that it’s seven, and you write down “matched”. That’s all the word means. A recipe has been attached. It doesn’t mean that it’s the right one. A guess gets the same word. I’d have picked another. It was grey to begin with, and in August somebody made it green.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Ronke · Answer 2"
        },
        {
          "id": "i07-q3",
          "prompt": "Who tells the camera what white is?",
          "response": "Nobody. Pick up something white. Paper will do. How do you know that it’s white? Somebody told you once, and you’ve gone by it ever since. It’s the same for the camera. It takes whatever is in the holder at 08:45, and it works out the rest of the world from there. That’s why there’s a certificate for the tile. If you put a lemon in the holder it would do its best.",
          "responsePinId": "i07-p03",
          "responseContextLabel": "Ronke · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i07-r1",
          "triggerPinIds": [
            "d13-p12",
            "d13-p17",
            "d10-p04",
            "d10-p07",
            "d10-p16"
          ],
          "reaction": "That’s the first recipe in the book, yes. Under 80, that’s what it takes. Try it yourself. What colour is a pike’s eye in a black-and-white photograph? Peeper was 38 per cent sure, and I think that 38 is generous. It should have stopped. The switch is line 4, and it’s off everywhere. I could put it on in an hour, if anybody wrote to me and asked.",
          "reactionPinId": "i07-p04",
          "reactionContextLabel": "Ronke · Shown item 01"
        },
        {
          "id": "i07-r2",
          "triggerPinIds": [
            "d20-p05",
            "d12-p02",
            "d24-p02"
          ],
          "reaction": "Every new Peeper gets it as a sample, with the picture. Six workshops have gone in since the middle of March. I thought that 0001 was somebody in the office. Nobody told me that it was a customer. Is he all right?",
          "reactionPinId": "i07-p05",
          "reactionContextLabel": "Ronke · Shown item 02"
        },
        {
          "id": "i07-r3",
          "triggerPinIds": [
            "d13-p32",
            "d20-p04",
            "d14-p02",
            "d14-p10",
            "d14-p14"
          ],
          "reaction": "HB-2 is Harbottle & Bone. Have you got a coat there? Feel the button. That’s what it’s for, coat buttons, three millimetres thick. Why is an eye-maker asking me about buttons? An eye should have, what, eight hours? Ten? I’m going to need to put you on hold.",
          "reactionPinId": "i07-p06",
          "reactionContextLabel": "Ronke · Shown item 03"
        },
        {
          "id": "i07-r4",
          "triggerPinIds": [
            "d11-p07",
            "d11-p06",
            "d25-p07",
            "d15-p09"
          ],
          "reaction": "A saucer. No, I believe you. It asks for white, and it found something white. It has one question and that was the answer. Could you hold it next to some paper for me? How cream is it?",
          "reactionPinId": "i07-p07",
          "reactionContextLabel": "Ronke · Shown item 04"
        },
        {
          "id": "i07-r5",
          "triggerPinIds": [
            "d13-p42",
            "d20-p06",
            "d18-p02"
          ],
          "reaction": "We don’t write the cards. That page belongs to the group, and I can’t open it. Listen. (You hear four keys, and then a low note.) There. I asked in April whether the workshop’s own address would go on. I was told that the duck had tested very well.",
          "reactionPinId": "i07-p08",
          "reactionContextLabel": "Ronke · Shown item 05"
        },
        {
          "id": "i07-r6",
          "triggerPinIds": [
            "d11-p11",
            "d11-p12"
          ],
          "reaction": "That was Sebastian, trying to show a visitor how good it is. It refused him twice. He came to my desk to say that it was broken. I said that it was the only thing all week that wasn’t.",
          "reactionPinId": "i07-p09",
          "reactionContextLabel": "Ronke · Shown item 06"
        },
        {
          "id": "i07-r7",
          "triggerPinIds": [
            "d10-p06",
            "d14-p04",
            "d13-p47"
          ],
          "reaction": "It came back by itself with every order in it. Nobody rings up about the thing that didn’t go wrong. I noticed, though. I had a biscuit.",
          "reactionPinId": "i07-p10",
          "reactionContextLabel": "Ronke · Shown item 07"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "A customer says that her eyes are blue and that the new one is grey."
      },
      {
        "id": "c-02",
        "text": "The cupboard book lists two sacks of eyes."
      },
      {
        "id": "c-03",
        "text": "The fitting cards show nineteen left eyes for one man."
      },
      {
        "id": "c-04",
        "text": "The house rule says that an eye marked ANNEALED does not need the rainbow box."
      },
      {
        "id": "c-05",
        "text": "The oven log shows heating that nobody recorded on some Fridays."
      },
      {
        "id": "c-06",
        "text": "The owner says that breakages have gone up because of the apprentice."
      },
      {
        "id": "c-07",
        "text": "The owner says that Miss Raybould’s numbers have always been right."
      },
      {
        "id": "c-08",
        "text": "The polisher says that he is rushed off his feet."
      },
      {
        "id": "c-09",
        "text": "The supplier says that 57 of 58 people kept the eye that they were handed."
      },
      {
        "id": "c-10",
        "text": "The supplier says that a picture taken at Quince Row is used at Quince Row."
      },
      {
        "id": "c-11",
        "text": "The supplier says that all 231 orders were matched."
      },
      {
        "id": "c-12",
        "text": "The supplier says that nobody in Coventry can open a person’s page."
      },
      {
        "id": "c-13",
        "text": "The supplier says that Peeper uses the house’s own rod numbers."
      },
      {
        "id": "c-14",
        "text": "The supplier says that somebody answers within the hour."
      },
      {
        "id": "c-15",
        "text": "The supplier says that the camera has passed its white check on 99 mornings out of 99."
      },
      {
        "id": "c-16",
        "text": "The supplier says that the camera sleeps until something looks at it."
      },
      {
        "id": "c-17",
        "text": "The supplier says that the contract can be ended on 30 days’ notice."
      },
      {
        "id": "c-18",
        "text": "The supplier says that the man and the horse share a common colour."
      },
      {
        "id": "c-19",
        "text": "The supplier says that the oven lets every eye down gently."
      },
      {
        "id": "c-20",
        "text": "The supplier says that the power cut on 17 July lost nothing."
      },
      {
        "id": "c-21",
        "text": "The supplier says that the yearly cards bring customers back to be polished."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Each morning the camera is checked against a saucer that has taken the place of its white tile."
      },
      {
        "id": "e-02",
        "text": "Each morning the camera is checked against a tile that has yellowed with age."
      },
      {
        "id": "e-03",
        "text": "Each morning the camera is checked against Tile No. 014, and it is still true."
      },
      {
        "id": "e-04",
        "text": "Each morning the camera is woken too early to be checked."
      },
      {
        "id": "e-05",
        "text": "Eyes are cooled badly because the power cut damaged the oven."
      },
      {
        "id": "e-06",
        "text": "Eyes are cooled badly on Fridays, because the oven is used for pies."
      },
      {
        "id": "e-07",
        "text": "Eyes are cooled for ten hours, as they always were, and the glass is poor."
      },
      {
        "id": "e-08",
        "text": "Eyes are cooled well, and the rainbow box is broken."
      },
      {
        "id": "e-09",
        "text": "Eyes are cooled with a programme that was written for coat buttons."
      },
      {
        "id": "e-10",
        "text": "Miss Raybould can no longer tell blue from grey."
      },
      {
        "id": "e-11",
        "text": "Mr Arkinstall’s picture goes out with every new Peeper as a sample."
      },
      {
        "id": "e-12",
        "text": "Mr Arkinstall’s picture stays at Quince Row, and the horses are a coincidence."
      },
      {
        "id": "e-13",
        "text": "Mr Arkinstall’s picture was copied by somebody who came in at night."
      },
      {
        "id": "e-14",
        "text": "Mr Arkinstall’s picture was sent to Hobday’s by mistake with a parcel."
      },
      {
        "id": "e-15",
        "text": "Mr Arkinstall’s picture was taken in the fitting room without his leave."
      },
      {
        "id": "e-16",
        "text": "Mrs Delacourt was given an eye that was made for somebody else."
      },
      {
        "id": "e-17",
        "text": "One man’s eyes keep breaking, and he has had to buy nineteen."
      },
      {
        "id": "e-18",
        "text": "Reminder cards go to people who have never been customers."
      },
      {
        "id": "e-19",
        "text": "Reminder cards name the right address, and people have stopped caring about polish."
      },
      {
        "id": "e-20",
        "text": "Reminder cards send the house’s customers to an address that does not exist."
      },
      {
        "id": "e-21",
        "text": "Reminder cards send the house’s customers to rooms that belong to the supplier’s owner."
      },
      {
        "id": "e-22",
        "text": "Reminder cards were not sent in September."
      },
      {
        "id": "e-23",
        "text": "Somebody comes into the fitting room at night and looks into the camera."
      },
      {
        "id": "e-24",
        "text": "Somebody in Coventry read a customer’s page in September."
      },
      {
        "id": "e-25",
        "text": "The eye that turns up everywhere comes from a box that was stolen from the packing bench."
      },
      {
        "id": "e-26",
        "text": "The eye that turns up everywhere is a common colour that many people and animals share."
      },
      {
        "id": "e-27",
        "text": "The eye that turns up everywhere is one that Miss Raybould uses for everybody."
      },
      {
        "id": "e-28",
        "text": "The eye that turns up everywhere is the recipe that Peeper uses when it is unsure of a colour."
      },
      {
        "id": "e-29",
        "text": "The eye that turns up everywhere is the recipe that was used just before each order."
      },
      {
        "id": "e-30",
        "text": "Tuesday’s broken eyes were dropped by the apprentice."
      },
      {
        "id": "e-31",
        "text": "Tuesday’s broken eyes were strained, and they burst by themselves."
      },
      {
        "id": "e-32",
        "text": "Tuesday’s broken eyes were the right colour, and somebody broke them to make Peeper look bad."
      },
      {
        "id": "e-33",
        "text": "Tuesday’s broken eyes were the wrong colour, and somebody broke them on purpose."
      },
      {
        "id": "e-34",
        "text": "Tuesday’s broken eyes were written down twice, and there were fewer of them."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A private picture could be passed among strangers, and the man in it would never be asked."
      },
      {
        "id": "m-02",
        "text": "A thief could empty the rod drawers at night."
      },
      {
        "id": "m-03",
        "text": "A young woman could lose her place for something that she did not do."
      },
      {
        "id": "m-04",
        "text": "An eye could burst weeks or months after it was sold."
      },
      {
        "id": "m-05",
        "text": "An old craftswoman could go on working after her sight had failed."
      },
      {
        "id": "m-06",
        "text": "Card numbers could be stolen and used."
      },
      {
        "id": "m-07",
        "text": "Customers could be charged twice for one eye."
      },
      {
        "id": "m-08",
        "text": "Customers could be sent a guess, under a word that says it is right."
      },
      {
        "id": "m-09",
        "text": "Every colour could be wrong by the same amount, and the test would still pass."
      },
      {
        "id": "m-10",
        "text": "Lunch could set fire to the workshop."
      },
      {
        "id": "m-11",
        "text": "Orders could vanish every time that the lights went out."
      },
      {
        "id": "m-12",
        "text": "Potatoes could be sent to a taxidermist."
      },
      {
        "id": "m-13",
        "text": "Regular customers could drift away to somebody else, and the house would not notice."
      },
      {
        "id": "m-14",
        "text": "Shops could be hurt by goods that fall off the wall."
      },
      {
        "id": "m-15",
        "text": "Somebody’s page could be read by the whole of the supplier’s office."
      },
      {
        "id": "m-16",
        "text": "The house could be left without its recipes when the contract ends."
      },
      {
        "id": "m-17",
        "text": "The house could run out of one colour and have to stop work."
      },
      {
        "id": "m-18",
        "text": "Wrong eyes would reach people as soon as one person stopped catching them."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Glimhurst makes every reasonable effort to improve the matching of unusual colours."
    },
    {
      "id": "k-02",
      "text": "Glimhurst tells Fairlid Group how we feel about the duck, as soon as it conveniently can."
    },
    {
      "id": "k-03",
      "text": "If Peeper is less than 80 sure, it stops and asks a person. Twenty poor pictures prove it, in our fitting room, before the contract starts."
    },
    {
      "id": "k-04",
      "text": "Miss Raybould takes a colour test before Christmas, and Glimhurst keeps the result."
    },
    {
      "id": "k-05",
      "text": "Our oven runs a ten-hour programme written for eyes. For 30 days every eye goes in the rainbow box, and none leaves the house if it shows colours."
    },
    {
      "id": "k-06",
      "text": "Recipe 0001 and its picture are taken out of every Peeper by 30 November, and we are shown a written answer from each workshop."
    },
    {
      "id": "k-07",
      "text": "Reminder cards carry our own address and nobody else’s. We approve the words, and any change needs our signature."
    },
    {
      "id": "k-08",
      "text": "The fitting room is locked at night, and every visit after 22:00 is reported to the owner."
    }
  ],
  "deskObject": {
    "id": "obj-01",
    "art": "box",
    "code": "BOX",
    "name": "wooden box",
    "replies": {
      "person-01": "The J. was our great-grandfather. He burnt his name into anything that stood still. We had a cat with a very small J.",
      "person-02": "It is a box. I look at faces.",
      "person-03": "You’ve still got it! Keep it till Friday. If Thelma counts it, it’s a sandwich tin. And don’t lose the bobble, that’s my good one.",
      "person-04": "One rainbow box. I have that in the cupboard. I counted it myself. So that must be a sandwich tin.",
      "person-05": "Fight in a small container. Three letters. Take it away, I have only just got the last one."
    },
    "home": {
      "owner": "Zainab Cartmell",
      "asLent": "All there, and the bobble. Thelma’s counted it. It’s a sandwich tin.",
      "changed": "You left somebody in! Thelma opened the cupboard at ten past eight. She’s asked for Monday off."
    }
  },
  "midweek": {
    "kind": "departure",
    "personId": "person-02",
    "email": {
      "subject": "Miss Raybould is out from Thursday",
      "body": [
        "A note for your diary. Miss Raybould will be away on Thursday and Friday. She has not said why, and I have learned not to ask. The people who were coming on Thursday have been moved to next week.",
        "She can still be booked until the end of Wednesday, at the north window. If you had not planned to see her, nothing changes."
      ]
    }
  },
  "asksForLine": true,
  "encodedSolution": "dd1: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"
};
