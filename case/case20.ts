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
  "asksForLine": true,
  "encodedSolution": "dd1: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"
};
