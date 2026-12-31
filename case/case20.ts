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
