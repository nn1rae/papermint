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
        "text": "Completed by Sebastian Glimhurst, founder, on 15 October 2029. I wear spectacles myself, so I know what it is to be looked after."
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
            "text": "We are not aware of another colour-matcher, living or electric, who can say that."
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
            "text": "Yours. We typed them in from the labels on your drawers."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · COL-03 notes",
            "text": "You could buy your glass from anybody. We do not sell any."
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
            "text": "One lady has written about hers. We should be glad to take the picture again."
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
            "text": "It runs the cooling, so that nobody has to stay up. It lets every eye down gently and writes ANNEALED in the record."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · OVN-01 notes",
            "text": "It has not missed a night. An oven with a clockwork arm on it belongs in a museum, and I mean that kindly."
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
            "text": "People are shy of having a picture taken with the eye out. We never forget it."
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
            "text": "I was refused myself in September. I was delighted, after a time."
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
            "text": "No. It sleeps until something looks at it."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · CAM-01 notes",
            "text": "Anything with a pupil will do. It keeps the picture for a week if there is no order to go with it."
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
            "text": "We do, on your behalf, so that your customers come back to be polished."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · CRD-01 notes",
            "text": "It is a very cheerful card. There is a duck on it."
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
            "text": "Ronke Thistleby put your Peeper in herself and knows it by its first name."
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
            "text": "They have been charming. They like eyes."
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
              "text": "Dear Miss Gimlett, My grandmother had one of your eyes. She used to leave it on the piano to see that we practised. So you will understand that this is more to me than a contract."
            },
            {
              "pinId": "d07-p03",
              "contextLabel": "Glimhurst letter · The figures",
              "text": "Twenty weeks. We have had 231 orders, and 231 have been matched. Of your 58 people, 57 have kept the eye that they were handed. I have been in this trade for eight years and I have never written that sentence before."
            },
            {
              "pinId": "d07-p04",
              "contextLabel": "Glimhurst letter · The camera",
              "text": "The camera has passed its white check on 99 mornings out of 99. The oven has written ANNEALED every night."
            },
            {
              "pinId": "d07-p05",
              "contextLabel": "Glimhurst letter · The horse",
              "text": "I have read about the gentleman and the horse, and I laughed, and then I looked into it. Every horse that you have made this year has a record, and every record says MATCHED. Grey-green is a common colour. I expect that he is lonely."
            },
            {
              "pinId": "d07-p06",
              "contextLabel": "Glimhurst letter · Miss Raybould",
              "text": "I hear that Miss Raybould is leaving you at Christmas. Peeper will be her eyes. I hope that you will tell her so from me, and that she will take it as I mean it."
            },
            {
              "pinId": "d07-p07",
              "contextLabel": "Glimhurst letter · Friday",
              "text": "The van is booked for five o’clock on Friday, only because one has to book a van. I would so much rather that it stayed in Coventry."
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
          "meta": "Everything to do with eyes",
          "tier": 0
        },
        {
          "id": "o-2",
          "pinId": "d08-p03",
          "contextLabel": "Family tree · Post Fairlid Rooms Ltd",
          "roleTitle": "Sister company",
          "holderName": "Fairlid Rooms Ltd",
          "department": "14 Candlemas Street, Birmingham",
          "meta": "Comfortable rooms, by appointment",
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
          "meta": "Writes his own letters",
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
          "meta": "New versions, on Mondays",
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
          "meta": "Do not telephone while he is driving",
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
          "text": "If the light is off, ring us. If the light is on, all is well."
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
      "subtitle": "Some lines from twenty weeks",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 Oct 2029",
      "author": "Peeper",
      "systemName": "PEEPER · ORDERS",
      "queryWindowPin": {
        "pinId": "d10-p01",
        "contextLabel": "Order record · Range",
        "text": "Asked for by the analyst: the lines from 4 June to 19 October 2029 that match an order named in the breakage book, a letter or a sighting, and a handful of others. All 231 orders carry the word MATCHED. “Sure” is out of 100."
      },
      "entries": [
        {
          "pinId": "d10-p02",
          "contextLabel": "Order record · Line 01",
          "timestamp": "04 Jun 2029 09:40",
          "actor": "P-0371",
          "sourceIp": "10.20.0.11",
          "action": "Read a face",
          "target": "Canon Pettifer",
          "outcome": "MATCHED",
          "detail": "Recipe 0204. Sure 92"
        },
        {
          "pinId": "d10-p03",
          "contextLabel": "Order record · Line 02",
          "timestamp": "13 Jun 2029 10:05",
          "actor": "T-3101",
          "sourceIp": "10.20.0.12",
          "action": "Read a picture",
          "target": "Doll, blue, 1 pair",
          "outcome": "MATCHED",
          "detail": "Recipe 0119. Sure 95"
        },
        {
          "pinId": "d10-p04",
          "contextLabel": "Order record · Line 03",
          "timestamp": "20 Jun 2029 11:15",
          "actor": "T-3107",
          "sourceIp": "10.20.0.12",
          "action": "Read a picture",
          "target": "Pike, 1936, 1 pair. Black and white photograph",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 38"
        },
        {
          "pinId": "d10-p05",
          "contextLabel": "Order record · Line 04",
          "timestamp": "09 Jul 2029 09:20",
          "actor": "P-0388",
          "sourceIp": "10.20.0.11",
          "action": "Read a face",
          "target": "Mr Basil Crabbe",
          "outcome": "MATCHED",
          "detail": "Recipe 0219. Sure 94"
        },
        {
          "pinId": "d10-p06",
          "contextLabel": "Order record · Line 05",
          "timestamp": "17 Jul 2029 16:31",
          "actor": "Order book",
          "sourceIp": "10.20.0.10",
          "action": "Started again",
          "target": "71 orders, open and closed",
          "outcome": "ALL PRESENT",
          "detail": "Power off 14:02 to 16:29. Second copy agreed with the first"
        },
        {
          "pinId": "d10-p07",
          "contextLabel": "Order record · Line 06",
          "timestamp": "18 Jul 2029 10:50",
          "actor": "T-3160",
          "sourceIp": "10.20.0.12",
          "action": "Read a picture",
          "target": "Bear, one ear, 1 pair. Miss Peplow’s snapshot, 1961",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 52"
        },
        {
          "pinId": "d10-p08",
          "contextLabel": "Order record · Line 07",
          "timestamp": "25 Jul 2029 09:55",
          "actor": "T-3168",
          "sourceIp": "10.20.0.12",
          "action": "Read a picture",
          "target": "Bears, new, 40 pairs. Old eye sent",
          "outcome": "MATCHED",
          "detail": "Recipe 0102. Sure 99"
        },
        {
          "pinId": "d10-p09",
          "contextLabel": "Order record · Line 08",
          "timestamp": "13 Aug 2029 09:35",
          "actor": "P-0402",
          "sourceIp": "10.20.0.11",
          "action": "Read a face",
          "target": "Miss Tonks",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 71"
        },
        {
          "pinId": "d10-p10",
          "contextLabel": "Order record · Line 09",
          "timestamp": "20 Aug 2029 10:20",
          "actor": "P-0405",
          "sourceIp": "10.20.0.11",
          "action": "Read a face",
          "target": "Mr Oduya",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 68"
        },
        {
          "pinId": "d10-p11",
          "contextLabel": "Order record · Line 10",
          "timestamp": "22 Aug 2029 11:30",
          "actor": "T-3204",
          "sourceIp": "10.20.0.12",
          "action": "Read a picture",
          "target": "Hobday’s Horses, 12 pairs. “Same as last year, please”",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 74"
        },
        {
          "pinId": "d10-p12",
          "contextLabel": "Order record · Line 11",
          "timestamp": "03 Sep 2029 09:45",
          "actor": "P-0408",
          "sourceIp": "10.20.0.11",
          "action": "Read a face",
          "target": "Mr Vane",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 77"
        },
        {
          "pinId": "d10-p13",
          "contextLabel": "Order record · Line 12",
          "timestamp": "10 Sep 2029 09:30",
          "actor": "P-0411",
          "sourceIp": "10.20.0.11",
          "action": "Read a face",
          "target": "Mrs Yelland",
          "outcome": "MATCHED",
          "detail": "Recipe 0307. Sure 91"
        },
        {
          "pinId": "d10-p14",
          "contextLabel": "Order record · Line 13",
          "timestamp": "17 Sep 2029 14:10",
          "actor": "P-0414",
          "sourceIp": "10.20.0.11",
          "action": "Read a face",
          "target": "Miss Achterberg",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 73"
        },
        {
          "pinId": "d10-p15",
          "contextLabel": "Order record · Line 14",
          "timestamp": "24 Sep 2029 10:40",
          "actor": "P-0417",
          "sourceIp": "10.20.0.11",
          "action": "Read a face",
          "target": "Mr Lamb",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 66"
        },
        {
          "pinId": "d10-p16",
          "contextLabel": "Order record · Line 15",
          "timestamp": "26 Sep 2029 11:20",
          "actor": "T-3245",
          "sourceIp": "10.20.0.12",
          "action": "Read a picture",
          "target": "The Talbot, fox, 1 pair. Taken in the snug",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 49"
        },
        {
          "pinId": "d10-p17",
          "contextLabel": "Order record · Line 16",
          "timestamp": "01 Oct 2029 09:50",
          "actor": "P-0420",
          "sourceIp": "10.20.0.11",
          "action": "Read a face",
          "target": "Mrs Delacourt",
          "outcome": "MATCHED",
          "detail": "Recipe 0322. Sure 96"
        },
        {
          "pinId": "d10-p18",
          "contextLabel": "Order record · Line 17",
          "timestamp": "08 Oct 2029 11:05",
          "actor": "P-0423",
          "sourceIp": "10.20.0.11",
          "action": "Read a face",
          "target": "Mr Szymański",
          "outcome": "MATCHED",
          "detail": "Recipe 0001. Sure 70"
        },
        {
          "pinId": "d10-p19",
          "contextLabel": "Order record · Line 18",
          "timestamp": "15 Oct 2029 09:25",
          "actor": "P-0427",
          "sourceIp": "10.20.0.11",
          "action": "Read a face",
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
      "subtitle": "When it woke, and what it saw",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 Oct 2029",
      "author": "Peeper",
      "systemName": "PEEPER · FITTING CAMERA",
      "queryWindowPin": {
        "pinId": "d11-p01",
        "contextLabel": "Camera log · Range",
        "text": "Asked for by the analyst: anything that was not an ordinary fitting, 4 June to 19 October 2029. Ordinary mornings are left out. They all read like the first."
      },
      "entries": [
        {
          "pinId": "d11-p02",
          "contextLabel": "Camera log · Line 01",
          "timestamp": "04 Jun 2029 08:45",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "White check",
          "target": "Holder",
          "outcome": "PASSED",
          "detail": "White found. Taken as white"
        },
        {
          "pinId": "d11-p03",
          "contextLabel": "Camera log · Line 02",
          "timestamp": "18 Jul 2029 02:51",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "Woke",
          "target": "A pair of eyes",
          "outcome": "READ",
          "detail": "Orange. Recipe 0088. Sure 97. No order. Front door shut"
        },
        {
          "pinId": "d11-p04",
          "contextLabel": "Camera log · Line 03",
          "timestamp": "01 Aug 2029 02:48",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "Woke",
          "target": "A pair of eyes",
          "outcome": "READ",
          "detail": "Orange. Recipe 0088. Sure 97. No order. Front door shut"
        },
        {
          "pinId": "d11-p05",
          "contextLabel": "Camera log · Line 04",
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
          "contextLabel": "Camera log · Line 05",
          "timestamp": "09 Aug 2029 16:12",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "Looked for white",
          "target": "Holder",
          "outcome": "EMPTY",
          "detail": "Nothing in the holder. Light off"
        },
        {
          "pinId": "d11-p07",
          "contextLabel": "Camera log · Line 06",
          "timestamp": "09 Aug 2029 16:34",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "Looked for white",
          "target": "Holder",
          "outcome": "PASSED",
          "detail": "New white found. Taken as white. Light on"
        },
        {
          "pinId": "d11-p08",
          "contextLabel": "Camera log · Line 07",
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
          "contextLabel": "Camera log · Line 08",
          "timestamp": "22 Aug 2029 02:55",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "Woke",
          "target": "A pair of eyes",
          "outcome": "READ",
          "detail": "Orange. Recipe 0088. Sure 97. No order. Front door shut"
        },
        {
          "pinId": "d11-p10",
          "contextLabel": "Camera log · Line 09",
          "timestamp": "12 Sep 2029 15:05",
          "actor": "t.skidmore",
          "sourceIp": "10.20.0.15",
          "action": "Take a copy",
          "target": "Recipe book",
          "outcome": "DONE",
          "detail": "347 recipes, plain text"
        },
        {
          "pinId": "d11-p11",
          "contextLabel": "Camera log · Line 10",
          "timestamp": "13 Sep 2029 14:20",
          "actor": "s.glimhurst",
          "sourceIp": "198.51.100.24",
          "action": "Open a page",
          "target": "Canon Pettifer",
          "outcome": "REFUSED",
          "detail": "Not one of the three people named by Gimlett’s"
        },
        {
          "pinId": "d11-p12",
          "contextLabel": "Camera log · Line 11",
          "timestamp": "13 Sep 2029 14:22",
          "actor": "s.glimhurst",
          "sourceIp": "198.51.100.24",
          "action": "Open a page",
          "target": "Canon Pettifer",
          "outcome": "REFUSED",
          "detail": "Not one of the three people named by Gimlett’s"
        },
        {
          "pinId": "d11-p13",
          "contextLabel": "Camera log · Line 12",
          "timestamp": "10 Oct 2029 02:49",
          "actor": "Camera",
          "sourceIp": "10.20.0.11",
          "action": "Woke",
          "target": "A pair of eyes",
          "outcome": "READ",
          "detail": "Orange. Recipe 0088. Sure 97. No order. Front door shut"
        },
        {
          "pinId": "d11-p14",
          "contextLabel": "Camera log · Line 13",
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
      "title": "Every Switch in Peeper",
      "subtitle": "As it was set at Quince Row on 31 May",
      "categoryLabel": "SETTINGS",
      "date": "31 May 2029",
      "author": "Ronke Thistleby",
      "headerNotePin": {
        "pinId": "d13-p01",
        "contextLabel": "Settings sheet · Heading",
        "text": "Printed from the engineer’s page. Gimlett’s can see this page, and has never asked to."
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
              "text": "People who may open a person’s page"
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
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d13-p12",
              "contextLabel": "Settings sheet · Row 03, Line",
              "text": "3"
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Settings sheet · Row 03, What it is",
              "text": "When Peeper is less than 80 sure"
            },
            {
              "pinId": "d13-p14",
              "contextLabel": "Settings sheet · Row 03, Set to",
              "text": "Use the first recipe in the book"
            },
            {
              "pinId": "d13-p15",
              "contextLabel": "Settings sheet · Row 03, Where the setting came from",
              "text": "As it leaves the works"
            },
            {
              "pinId": "d13-p16",
              "contextLabel": "Settings sheet · Row 03, Who may change it",
              "text": "Glimhurst"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d13-p17",
              "contextLabel": "Settings sheet · Row 04, Line",
              "text": "4"
            },
            {
              "pinId": "d13-p18",
              "contextLabel": "Settings sheet · Row 04, What it is",
              "text": "Stop and ask a person"
            },
            {
              "pinId": "d13-p19",
              "contextLabel": "Settings sheet · Row 04, Set to",
              "text": "Off"
            },
            {
              "pinId": "d13-p20",
              "contextLabel": "Settings sheet · Row 04, Where the setting came from",
              "text": "As it leaves the works"
            },
            {
              "pinId": "d13-p21",
              "contextLabel": "Settings sheet · Row 04, Who may change it",
              "text": "Glimhurst"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d13-p22",
              "contextLabel": "Settings sheet · Row 05, Line",
              "text": "5"
            },
            {
              "pinId": "d13-p23",
              "contextLabel": "Settings sheet · Row 05, What it is",
              "text": "Word on the bench screen"
            },
            {
              "pinId": "d13-p24",
              "contextLabel": "Settings sheet · Row 05, Set to",
              "text": "MATCHED, for every order with a recipe"
            },
            {
              "pinId": "d13-p25",
              "contextLabel": "Settings sheet · Row 05, Where the setting came from",
              "text": "As it leaves the works"
            },
            {
              "pinId": "d13-p26",
              "contextLabel": "Settings sheet · Row 05, Who may change it",
              "text": "Glimhurst"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d13-p27",
              "contextLabel": "Settings sheet · Row 06, Line",
              "text": "6"
            },
            {
              "pinId": "d13-p28",
              "contextLabel": "Settings sheet · Row 06, What it is",
              "text": "White check"
            },
            {
              "pinId": "d13-p29",
              "contextLabel": "Settings sheet · Row 06, Set to",
              "text": "08:45. Take what is in the holder as white"
            },
            {
              "pinId": "d13-p30",
              "contextLabel": "Settings sheet · Row 06, Where the setting came from",
              "text": "As it leaves the works"
            },
            {
              "pinId": "d13-p31",
              "contextLabel": "Settings sheet · Row 06, Who may change it",
              "text": "Glimhurst"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d13-p32",
              "contextLabel": "Settings sheet · Row 07, Line",
              "text": "7"
            },
            {
              "pinId": "d13-p33",
              "contextLabel": "Settings sheet · Row 07, What it is",
              "text": "Oven programme"
            },
            {
              "pinId": "d13-p34",
              "contextLabel": "Settings sheet · Row 07, Set to",
              "text": "HB-2"
            },
            {
              "pinId": "d13-p35",
              "contextLabel": "Settings sheet · Row 07, Where the setting came from",
              "text": "Copied from the last workshop with an oven"
            },
            {
              "pinId": "d13-p36",
              "contextLabel": "Settings sheet · Row 07, Who may change it",
              "text": "Glimhurst"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d13-p37",
              "contextLabel": "Settings sheet · Row 08, Line",
              "text": "8"
            },
            {
              "pinId": "d13-p38",
              "contextLabel": "Settings sheet · Row 08, What it is",
              "text": "Word in the oven record"
            },
            {
              "pinId": "d13-p39",
              "contextLabel": "Settings sheet · Row 08, Set to",
              "text": "ANNEALED, when the programme ends"
            },
            {
              "pinId": "d13-p40",
              "contextLabel": "Settings sheet · Row 08, Where the setting came from",
              "text": "As it leaves the works"
            },
            {
              "pinId": "d13-p41",
              "contextLabel": "Settings sheet · Row 08, Who may change it",
              "text": "Glimhurst"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d13-p42",
              "contextLabel": "Settings sheet · Row 09, Line",
              "text": "9"
            },
            {
              "pinId": "d13-p43",
              "contextLabel": "Settings sheet · Row 09, What it is",
              "text": "Reminder card"
            },
            {
              "pinId": "d13-p44",
              "contextLabel": "Settings sheet · Row 09, Set to",
              "text": "Group card"
            },
            {
              "pinId": "d13-p45",
              "contextLabel": "Settings sheet · Row 09, Where the setting came from",
              "text": "Fairlid Group"
            },
            {
              "pinId": "d13-p46",
              "contextLabel": "Settings sheet · Row 09, Who may change it",
              "text": "Fairlid Group"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d13-p47",
              "contextLabel": "Settings sheet · Row 10, Line",
              "text": "10"
            },
            {
              "pinId": "d13-p48",
              "contextLabel": "Settings sheet · Row 10, What it is",
              "text": "Printed list of open orders"
            },
            {
              "pinId": "d13-p49",
              "contextLabel": "Settings sheet · Row 10, Set to",
              "text": "18:00 every day"
            },
            {
              "pinId": "d13-p50",
              "contextLabel": "Settings sheet · Row 10, Where the setting came from",
              "text": "Asked for by T. Skidmore"
            },
            {
              "pinId": "d13-p51",
              "contextLabel": "Settings sheet · Row 10, Who may change it",
              "text": "Gimlett’s"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d13-p52",
              "contextLabel": "Settings sheet · Row 11, Line",
              "text": "11"
            },
            {
              "pinId": "d13-p53",
              "contextLabel": "Settings sheet · Row 11, What it is",
              "text": "Camera wakes for"
            },
            {
              "pinId": "d13-p54",
              "contextLabel": "Settings sheet · Row 11, Set to",
              "text": "Anything with a pupil"
            },
            {
              "pinId": "d13-p55",
              "contextLabel": "Settings sheet · Row 11, Where the setting came from",
              "text": "As it leaves the works"
            },
            {
              "pinId": "d13-p56",
              "contextLabel": "Settings sheet · Row 11, Who may change it",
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
      "title": "What the Oven Did",
      "subtitle": "Some nights, and one lunchtime",
      "categoryLabel": "SYSTEM LOG",
      "date": "19 Oct 2029",
      "author": "Peeper",
      "systemName": "PEEPER · OVEN PAGE",
      "queryWindowPin": {
        "pinId": "d14-p01",
        "contextLabel": "Oven log · Range",
        "text": "Asked for by the analyst: a few ordinary nights, and anything out of the ordinary. The oven takes the day’s eyes at 18:00."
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
          "action": "Started again",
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
        "text": "The register records what a company says about itself. It does not go round and look."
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
        "text": "The camera was read against Tile No. 014. This certificate is for the camera and that tile together. With any other white, it is a certificate for nothing."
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
        "text": "Do not wash the tile. Do not stand a cup on it. If the white is too cream, every face will come out too blue."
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
      "title": "The settings sheet",
      "providerName": "Ronke Thistleby",
      "description": "Every switch in Peeper, and who may change it.",
      "slotCost": 2
    },
    {
      "id": "req-05",
      "documentId": "doc-14",
      "title": "The oven log",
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
      "bio": "Fifty-eight. Fifth of the name. Has one glass eye and will not say which, though she will give you three guesses and a biscuit.",
      "openingLine": "Sit in the light. No, my light. You have three guesses, and most people waste the first one on the left.",
      "defaultPinReaction": "I have looked at that with both of them, and I have nothing to say about it.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-01",
          "doc-05"
        ],
        "reaction": "That is my handwriting, and I meant it when I wrote it."
      },
      "questions": [
        {
          "id": "i01-q1",
          "prompt": "Which of your eyes is made of glass?",
          "response": "That is one guess gone. I was seven. It was a dart, and it was my brother. Ottilie’s teacher made me the first one, and Ottilie has made the other eleven. When I was sixteen she told me that nobody would ever know. I have been trying to catch her out since.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Hesper · Answer 1"
        },
        {
          "id": "i01-q2",
          "prompt": "Why do you think it is the apprentice?",
          "response": "She went on to the second lamp on the sixth of August. The first eye went on the fourteenth. I can count. She did own up to an owl, and I thought the better of her for it. Then there was another one on the Tuesday.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Hesper · Answer 2"
        },
        {
          "id": "i01-q3",
          "prompt": "What happens to the house when Miss Raybould goes?",
          "response": "People ask me that as if I had not thought of it. I have thought of it every night since she was sixty. We have had three pupils. One went into paint. One could not do greens. One looked into a widower’s eye for four minutes and married him.",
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
            "reaction": "Zainab is a nice child. I have some papers of hers somewhere. Everybody has papers.",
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
          "reaction": "She did tell me. I looked at the record and it said ANNEALED, so I told her that the box must be broken. I have just heard myself say that. My father would have put me in the box.",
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
          "reaction": "It is the only oven in Stourwick that will take nineteen pies. My grandfather designed it for the purpose. The eyes came later.",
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
          "reaction": "Sebastian told me that he had been bought by “some people in spectacles”. He did not say that they had chairs. I have bought a machine from a man whose landlord wants my customers.",
          "reactionPinId": "i01-p09",
          "reactionContextLabel": "Hesper · Shown item 05"
        },
        {
          "id": "i01-r6",
          "triggerPinIds": [
            "d17-p12",
            "d17-p08"
          ],
          "reaction": "Four in October? He told me on Thursday that he had not sat down. I said, “Poor Aubrey,” and I bought him a cushion.",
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
      "bio": "Thirty-four. Builds cameras and has a cat called Aperture. Answers exactly the question that she has been asked, and then waits to see whether there is a better one.",
      "openingLine": "Hello. I have forty minutes, and I will not say “great question”. Go ahead.",
      "defaultPinReaction": "I do not know enough about that to be exact, so I will not be anything.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "doc-13"
        ],
        "reaction": "I drew that up. It is accurate. You would be surprised how rarely I am asked to go on."
      },
      "questions": [
        {
          "id": "i07-q1",
          "prompt": "What happens when somebody’s eyes are difficult?",
          "response": "It scores itself out of 100. Under 80, it takes the first recipe in the book and carries on. The bench needs three numbers, and an empty screen looks like a broken machine. In the spring I wrote a switch that makes it stop and say “I don’t know”. Nobody has ever rung up and asked me for it.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Ronke · Answer 1"
        },
        {
          "id": "i07-q2",
          "prompt": "What does the word MATCHED actually mean?",
          "response": "It means that a recipe has been attached. It does not mean that it is the right one. A guess gets the same word. I would have picked another. It was grey to begin with, and in August somebody made it green.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Ronke · Answer 2"
        },
        {
          "id": "i07-q3",
          "prompt": "Who tells the camera what white is?",
          "response": "Nobody. It takes whatever is in the holder at 08:45, and it works out the rest of the world from there. That is why there is a certificate for the tile. If you put a lemon in the holder it would do its best.",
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
          "reaction": "That is the first recipe in the book, yes. Under 80, that is what it takes. A black-and-white pike is 38 per cent sure, and I think that 38 is generous. It should have stopped. The switch is line 4, and it is off everywhere. I could put it on in an hour, if anybody wrote to me and asked.",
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
          "reaction": "HB-2 is Harbottle & Bone. It is for coat buttons, three millimetres thick. Why is an eye-maker asking me about buttons? An eye should have, what, eight hours? Ten? I am going to need to put you on hold.",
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
          "reaction": "A saucer. No, I believe you. It asks for white, and it found something white. It has one question and that was the answer. How cream is it?",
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
          "reaction": "We do not write the cards. That page belongs to the group, and I cannot open it. I asked in April whether the workshop’s own address would go on. I was told that the duck had tested very well.",
          "reactionPinId": "i07-p08",
          "reactionContextLabel": "Ronke · Shown item 05"
        },
        {
          "id": "i07-r6",
          "triggerPinIds": [
            "d11-p11",
            "d11-p12"
          ],
          "reaction": "That was Sebastian, trying to show a visitor how good it is. It refused him twice. He came to my desk to say that it was broken. I said that it was the only thing all week that was not.",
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
          "reaction": "It came back by itself with every order in it. Nobody rings up about the thing that did not go wrong. I noticed, though. I had a biscuit.",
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
      "person-01": "The J. was my great-grandfather. He burnt his name into anything that stood still. We had a cat with a very small J.",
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
  "encodedSolution": "dd1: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"
};
