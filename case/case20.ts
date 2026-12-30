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
