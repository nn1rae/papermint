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
