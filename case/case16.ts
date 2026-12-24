import type { CaseDefinition } from '../src/engine/types';

export const CASE_16: CaseDefinition = {
  "id": "wrackholm-ebbward-2028",
  "title": "The Road Is There Twice a Day",
  "clientOrganisation": "Wrackholm Causeway Trust",
  "clientSector": "Tidal island, 61 residents and one road",
  "supplierName": "Hurdlestone Crossings Ltd",
  "proposedService": "Ebbward: barriers, road signs, tide warnings by text, and the telephone in the refuge hut",
  "dataHeldSummary": "Mobile numbers of residents and visitors, a count of every crossing, and records of calls from the refuge hut",
  "contractValueSummary": "£72,000 over three years",
  "decisionDeadlineSummary": "Friday 24 November 2028, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "Wrackholm has one road, and the sea has it twice a day. For thirty-one years a man with a flag has stood at the end of it and said when. He retires at the new year. The barriers that would take his place have been on trial for three weeks. A fortnight ago an optician spent the evening in the refuge hut, singing. The baker, the doctor and the chapel all have something to say about it, and the warden has said nothing at all.",
  "managerName": "Henrietta Gaukroger",
  "managerRole": "Chair of the Trust",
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
      "09:00 MORNING",
      "13:00 AFTERNOON",
      "17:00 LAMPS LIT"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "The Hard",
      "kindLabel": "ROAD · SOMETIMES",
      "city": "Between Marram End and Wrackholm",
      "summary": "2.4 miles of cobble, tarmac and bladderwrack. Smells of iron, mud and cockles.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-02",
      "name": "The refuge hut",
      "kindLabel": "ON LEGS · BUILT 1957",
      "city": "Half-way",
      "summary": "White boards, fourteen rungs, six blankets and a tin of barley sugar that is never empty.",
      "tileAccent": "amber"
    },
    {
      "id": "place-03",
      "name": "Wrackholm",
      "kindLabel": "ISLAND · 61 RESIDENTS",
      "city": "The far end",
      "summary": "One shop, one chapel, and a spare bed made up in every house.",
      "tileAccent": "mint"
    },
    {
      "id": "place-04",
      "name": "Unit 3, The Quay",
      "kindLabel": "SUPPLIER",
      "city": "Staithmouth",
      "summary": "A shed with eleven people, a very fine floor and a dog.",
      "tileAccent": "coral"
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
    "doc-08"
  ],
  "documents": [
    {
      "id": "doc-01",
      "kind": "brief",
      "code": "MEMO-01",
      "title": "Before the Warden Goes",
      "subtitle": "Please read this first",
      "categoryLabel": "INTERNAL MEMO",
      "date": "20 Nov 2028",
      "author": "Henrietta Gaukroger",
      "fromRole": "Chair, Wrackholm Causeway Trust",
      "toRole": "Our risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Hurdlestone Crossings Ltd, Staithmouth"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Ebbward: barriers, road signs, tide warnings by text, and the telephone in the refuge hut"
          }
        },
        {
          "label": "Value",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Value",
            "text": "£72,000 over three years"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 24 November 2028, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The island",
          "text": "Wrackholm has 61 residents, one shop, one chapel and one road. The road is 2.4 miles long and is called the Hard. The first mile is cobble and the rest is tarmac with weed on it. It smells of iron, mud and cockles, and after a week you will miss it."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The sea",
          "text": "The sea covers the Hard twice a day. We say that the road is there twice a day, which is the same thing said more hopefully. When the water is coming we say that the road’s making. Anybody it catches has stopped over. Every house here keeps a stopping-over bed, and it is rude to ask who slept in it last."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · Whose road",
          "text": "The Hard belongs to the Trust. No council has ever wanted it. We let the public use it, and we may shut it."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The warden",
          "text": "Enoch Tarbuckle has shut the road with a flag for thirty-one years. He retires at the new year. We should like something that does not retire. If we sign on Friday, Ebbward works the road alone from that evening. Enoch hands in his key and has December off, for the first time since 1997."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · The trial",
          "text": "Ebbward has been on trial since Monday 30 October, with Enoch standing by. A barrier and a sign stand at each end of the Hard. The hut is half-way, on legs. The island put it there, and there is a telephone in it now."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Memo · The seventh",
          "text": "On the night of Tuesday 7 November a travelling optician drove off the island and met the sea. He spent two hours in the refuge hut. He was not hurt. His car was. I have heard that it was the wind, and I have heard that it was the optician. He has written to us himself, and very civilly."
        },
        {
          "pinId": "d01-p11",
          "contextLabel": "Memo · People",
          "text": "We are courteous here, and we assume that everybody knows what we know. It makes us slow to tell a visitor anything. Please ask. Enoch and our clerk are cousins and have not agreed since a matter of a gate, so ask them separately."
        },
        {
          "pinId": "d01-p12",
          "contextLabel": "Memo · What I need",
          "text": "Tell me whether we can put the road, and the people on it, in Ebbward’s hands. I shall be in the shop on Friday at five. The bread comes in after the second road."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Ebbward",
      "subtitle": "Answers from Hurdlestone Crossings Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "13 Nov 2028",
      "author": "Lysander Lanyon",
      "respondentOrg": "Hurdlestone Crossings Ltd, Unit 3, The Quay, Staithmouth",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Lysander Lanyon, founder, on 13 November 2028. Hurdlestone Crossings Ltd, Unit 3, The Quay, Staithmouth. Eleven people and a dog."
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "TID-01",
          "domain": "Tides",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · TID-01 question",
            "text": "Where do your tide times come from?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · TID-01 response",
            "text": "An established tidal data partner."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · TID-01 notes",
            "text": "The whole year is loaded ahead, so nothing waits on a line being up."
          }
        },
        {
          "rowId": "r-02",
          "refCode": "TID-02",
          "domain": "Tides",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · TID-02 question",
            "text": "Will the road be shut for every tide?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · TID-02 response",
            "text": "Yes. Both barriers and both signs work from the table, for every tide, by day and by night."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · TID-02 notes",
            "text": "The road is there twice a day, and Ebbward was built round that."
          }
        },
        {
          "rowId": "r-03",
          "refCode": "SAF-01",
          "domain": "Safety",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · SAF-01 question",
            "text": "What happens if the table is wrong?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · SAF-01 response",
            "text": "A live level at the refuge hut drops the barriers when the sea reaches the height of the road."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · SAF-01 notes",
            "text": "It is read every minute. On 7 November an onshore wind brought the sea in early, and the live level shut the road by itself."
          }
        },
        {
          "rowId": "r-04",
          "refCode": "SAF-02",
          "domain": "Safety",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · SAF-02 question",
            "text": "Could a barrier come down on a car?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · SAF-02 response",
            "text": "No. It will not come down on a vehicle, and it always lifts for one coming off the Hard."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · SAF-02 notes",
            "text": "There is a loop of wire in the road that feels metal."
          }
        },
        {
          "rowId": "r-05",
          "refCode": "SAF-03",
          "domain": "Safety",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · SAF-03 question",
            "text": "What if the power fails?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · SAF-03 response",
            "text": "Each barrier has a hand crank. One person can raise or lower it in four minutes."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · SAF-03 notes",
            "text": "The crank is kept beside the barrier. The Trust asked for no lock on the box, because of ambulances."
          }
        },
        {
          "rowId": "r-06",
          "refCode": "TEL-01",
          "domain": "Hut telephone",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · TEL-01 question",
            "text": "What happens when somebody lifts the telephone in the hut?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · TEL-01 response",
            "text": "A person answers, day or night, and can see where the telephone is."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · TEL-01 notes",
            "text": "Calls go to Owlwatch Answering, at Coldharrow, forty miles inland. They call the rescue boat."
          }
        },
        {
          "rowId": "r-07",
          "refCode": "TEL-02",
          "domain": "Hut telephone",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · TEL-02 question",
            "text": "How long will the telephone work?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · TEL-02 response",
            "text": "For as long as anybody is kept there."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · TEL-02 notes",
            "text": "A panel on the roof keeps the battery full. The telephone is tested from the hut every week and has never failed a test."
          }
        },
        {
          "rowId": "r-08",
          "refCode": "SGN-01",
          "domain": "Signs",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · SGN-01 question",
            "text": "Can our clerk put her own words on the signs?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · SGN-01 response",
            "text": "Yes. Whatever she types is shown in full at both ends of the road."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · SGN-01 notes",
            "text": "Her words stand in place of ours until somebody clears them. She has a very good style."
          }
        },
        {
          "rowId": "r-09",
          "refCode": "DAT-01",
          "domain": "People",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · DAT-01 question",
            "text": "What do you keep about people?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · DAT-01 response",
            "text": "Mobile numbers for the tide texts. A visitor’s number is deleted seven days after the last crossing."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · DAT-01 notes",
            "text": "STOP stops them. The hut sensor counts what passes and takes no pictures."
          }
        },
        {
          "rowId": "r-10",
          "refCode": "LOG-01",
          "domain": "Records",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · LOG-01 question",
            "text": "Can the barrier log be changed?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · LOG-01 response",
            "text": "No. Lines can be added and none can be altered, by you or by us."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · LOG-01 notes",
            "text": "We have tried."
          }
        },
        {
          "rowId": "r-11",
          "refCode": "OWN-01",
          "domain": "Company",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · OWN-01 question",
            "text": "Who owns the equipment?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · OWN-01 response",
            "text": "It is leased. The lease covers what we brought to the island and nothing else."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · OWN-01 notes",
            "text": "When the contract ends we take away what is ours and rake the shingle."
          }
        },
        {
          "rowId": "r-12",
          "refCode": "ENG-01",
          "domain": "Company",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · ENG-01 question",
            "text": "Who comes when it breaks?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · ENG-01 response",
            "text": "Hedda Brammall, our field engineer, on weekdays. There is one of her. At other times you work the barrier by hand."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · ENG-01 notes",
            "text": "She stops over with the warden when the tide keeps her."
          }
        },
        {
          "rowId": "r-13",
          "refCode": "EXI-01",
          "domain": "Company",
          "questionPin": {
            "pinId": "d02-p38",
            "contextLabel": "SAQ · EXI-01 question",
            "text": "Can we leave?"
          },
          "answerPin": {
            "pinId": "d02-p39",
            "contextLabel": "SAQ · EXI-01 response",
            "text": "Yes, on 60 days’ notice, at no charge."
          },
          "commentaryPin": {
            "pinId": "d02-p40",
            "contextLabel": "SAQ · EXI-01 notes",
            "text": "We should be sorry."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "diagram",
      "code": "PLAN-03",
      "title": "What Talks to What",
      "subtitle": "Ebbward on the Hard",
      "categoryLabel": "SYSTEM PLAN",
      "date": "16 Oct 2028",
      "author": "Lysander Lanyon",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "Ebbward at Wrackholm. Drawn by L. Lanyon for the brochure, 16 October 2028."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 552,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone THE HARD",
          "label": "THE HARD",
          "sublabel": "Between two tides",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 512
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone EBBWARD",
          "label": "EBBWARD",
          "sublabel": "Hurdlestone, Staithmouth",
          "x": 372,
          "y": 20,
          "width": 232,
          "height": 512
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Plan · Zone OUTSIDE",
          "label": "OUTSIDE",
          "sublabel": "Everybody else",
          "x": 742,
          "y": 20,
          "width": 222,
          "height": 512
        }
      ],
      "nodes": [
        {
          "id": "n-a1",
          "pinId": "d03-p05",
          "contextLabel": "Plan · Box Two barriers",
          "label": "Two barriers",
          "sublabel": "One each end, a pair",
          "nodeType": "client",
          "x": 30,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a2",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Two signs",
          "label": "Two signs",
          "sublabel": "One each end",
          "nodeType": "client",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a3",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Hut telephone",
          "label": "Hut telephone",
          "sublabel": "Lift and speak",
          "nodeType": "client",
          "x": 30,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a4",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box Live level",
          "label": "Live level",
          "sublabel": "At the refuge hut",
          "nodeType": "client",
          "x": 30,
          "y": 348,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a5",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Hut sensor",
          "label": "Hut sensor",
          "sublabel": "Counts, no camera",
          "nodeType": "client",
          "x": 30,
          "y": 440,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-b1",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box Tide table",
          "label": "Tide table",
          "sublabel": "Loaded a year ahead",
          "nodeType": "data",
          "x": 386,
          "y": 72,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b2",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box Message desk",
          "label": "Message desk",
          "sublabel": "10.40.0.12",
          "nodeType": "compute",
          "x": 386,
          "y": 164,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b3",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box Line desk",
          "label": "Line desk",
          "sublabel": "10.40.0.14",
          "nodeType": "compute",
          "x": 386,
          "y": 256,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b4",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box Level desk",
          "label": "Level desk",
          "sublabel": "10.40.0.16",
          "nodeType": "compute",
          "x": 386,
          "y": 348,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b5",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box Count book",
          "label": "Count book",
          "sublabel": "10.40.0.18",
          "nodeType": "data",
          "x": 386,
          "y": 440,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-c1",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Tidal data partner",
          "label": "Tidal data partner",
          "sublabel": "Established",
          "nodeType": "external",
          "x": 756,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c2",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Clerk to the Trust",
          "label": "Clerk to the Trust",
          "sublabel": "Types messages",
          "nodeType": "client",
          "x": 756,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c3",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Box Owlwatch",
          "label": "Owlwatch",
          "sublabel": "Answers the hut",
          "nodeType": "external",
          "x": 756,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c4",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Box Tide texts",
          "label": "Tide texts",
          "sublabel": "Two hours before",
          "nodeType": "external",
          "x": 756,
          "y": 348,
          "width": 194,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Link Down and up",
          "fromNodeId": "n-a1",
          "toNodeId": "n-b1",
          "label": "Down and up",
          "protocol": "Radio"
        },
        {
          "id": "e-02",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Link Words",
          "fromNodeId": "n-a2",
          "toNodeId": "n-b2",
          "label": "Words",
          "protocol": "Radio"
        },
        {
          "id": "e-03",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Link Calls",
          "fromNodeId": "n-a3",
          "toNodeId": "n-b3",
          "label": "Calls",
          "protocol": "SIM card"
        },
        {
          "id": "e-04",
          "pinId": "d03-p22",
          "contextLabel": "Plan · Link Sea level",
          "fromNodeId": "n-a4",
          "toNodeId": "n-b4",
          "label": "Sea level",
          "protocol": "Every minute"
        },
        {
          "id": "e-05",
          "pinId": "d03-p23",
          "contextLabel": "Plan · Link Crossings",
          "fromNodeId": "n-a5",
          "toNodeId": "n-b5",
          "label": "Crossings",
          "protocol": "Radio"
        },
        {
          "id": "e-06",
          "pinId": "d03-p24",
          "contextLabel": "Plan · Link Tide times",
          "fromNodeId": "n-b1",
          "toNodeId": "n-c1",
          "label": "Tide times",
          "protocol": "Nightly check"
        },
        {
          "id": "e-07",
          "pinId": "d03-p25",
          "contextLabel": "Plan · Link Messages",
          "fromNodeId": "n-b2",
          "toNodeId": "n-c2",
          "label": "Messages",
          "protocol": "Encrypted"
        },
        {
          "id": "e-08",
          "pinId": "d03-p26",
          "contextLabel": "Plan · Link Call and place",
          "fromNodeId": "n-b3",
          "toNodeId": "n-c3",
          "label": "Call and place",
          "protocol": "Encrypted"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p27",
          "contextLabel": "Plan · Note on the pair",
          "text": "The two barriers move together. The signs say ROAD OPEN or ROAD SHUT to match, unless the clerk has typed something of her own."
        },
        {
          "pinId": "d03-p28",
          "contextLabel": "Plan · Note on the hut",
          "text": "The refuge hut stands half-way, 1.2 miles from either end. It is not to scale. It is a good deal more beautiful."
        },
        {
          "pinId": "d03-p29",
          "contextLabel": "Plan · Note on texts",
          "text": "A tide text goes out two hours before each shutting in the table."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "register",
      "code": "TABLE-04",
      "title": "Ebbward Tide Table",
      "subtitle": "Wrackholm, 5 to 24 November 2028",
      "categoryLabel": "TIDE TABLE",
      "date": "20 Nov 2028",
      "author": "Ebbward, printed by Hedda Brammall",
      "headerNotePin": {
        "pinId": "d04-p01",
        "contextLabel": "Table · Heading",
        "text": "Times are GMT and allow half an hour at each end for the sea to change its mind. Outside these hours the barriers are up and the signs say ROAD OPEN. Loaded as far as 31 December 2028."
      },
      "columns": [
        "Day",
        "First shut",
        "Second shut",
        "Texts sent at"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d04-p02",
              "contextLabel": "TABLE-04 · Sun 5 Nov · Day",
              "text": "Sun 5 Nov"
            },
            {
              "pinId": "d04-p03",
              "contextLabel": "TABLE-04 · Sun 5 Nov · First shut",
              "text": "00:00 – 00:30"
            },
            {
              "pinId": "d04-p04",
              "contextLabel": "TABLE-04 · Sun 5 Nov · Second shut",
              "text": "07:25 – 12:45"
            },
            {
              "pinId": "d04-p05",
              "contextLabel": "TABLE-04 · Sun 5 Nov · Texts sent at",
              "text": "None · 05:25"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d04-p06",
              "contextLabel": "TABLE-04 · Mon 6 Nov · Day",
              "text": "Mon 6 Nov"
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "TABLE-04 · Mon 6 Nov · First shut",
              "text": "00:00 – 01:05"
            },
            {
              "pinId": "d04-p08",
              "contextLabel": "TABLE-04 · Mon 6 Nov · Second shut",
              "text": "08:25 – 13:20"
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "TABLE-04 · Mon 6 Nov · Texts sent at",
              "text": "22:00 the day before · 06:25"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d04-p10",
              "contextLabel": "TABLE-04 · Tue 7 Nov · Day",
              "text": "Tue 7 Nov"
            },
            {
              "pinId": "d04-p11",
              "contextLabel": "TABLE-04 · Tue 7 Nov · First shut",
              "text": "00:00 – 01:40"
            },
            {
              "pinId": "d04-p12",
              "contextLabel": "TABLE-04 · Tue 7 Nov · Second shut",
              "text": "09:30 – 14:00"
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "TABLE-04 · Tue 7 Nov · Texts sent at",
              "text": "22:00 the day before · 07:30"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d04-p14",
              "contextLabel": "TABLE-04 · Wed 8 Nov · Day",
              "text": "Wed 8 Nov"
            },
            {
              "pinId": "d04-p15",
              "contextLabel": "TABLE-04 · Wed 8 Nov · First shut",
              "text": "00:00 – 02:20"
            },
            {
              "pinId": "d04-p16",
              "contextLabel": "TABLE-04 · Wed 8 Nov · Second shut",
              "text": "10:45 – 14:45"
            },
            {
              "pinId": "d04-p17",
              "contextLabel": "TABLE-04 · Wed 8 Nov · Texts sent at",
              "text": "22:00 the day before · 08:45"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d04-p18",
              "contextLabel": "TABLE-04 · Thu 9 Nov · Day",
              "text": "Thu 9 Nov"
            },
            {
              "pinId": "d04-p19",
              "contextLabel": "TABLE-04 · Thu 9 Nov · First shut",
              "text": "00:00 – 03:05"
            },
            {
              "pinId": "d04-p20",
              "contextLabel": "TABLE-04 · Thu 9 Nov · Second shut",
              "text": "12:10 – 15:30"
            },
            {
              "pinId": "d04-p21",
              "contextLabel": "TABLE-04 · Thu 9 Nov · Texts sent at",
              "text": "22:00 the day before · 10:10"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d04-p22",
              "contextLabel": "TABLE-04 · Fri 10 Nov · Day",
              "text": "Fri 10 Nov"
            },
            {
              "pinId": "d04-p23",
              "contextLabel": "TABLE-04 · Fri 10 Nov · First shut",
              "text": "00:50 – 03:55"
            },
            {
              "pinId": "d04-p24",
              "contextLabel": "TABLE-04 · Fri 10 Nov · Second shut",
              "text": "13:25 – 16:25"
            },
            {
              "pinId": "d04-p25",
              "contextLabel": "TABLE-04 · Fri 10 Nov · Texts sent at",
              "text": "22:50 the day before · 11:25"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d04-p26",
              "contextLabel": "TABLE-04 · Sat 11 Nov · Day",
              "text": "Sat 11 Nov"
            },
            {
              "pinId": "d04-p27",
              "contextLabel": "TABLE-04 · Sat 11 Nov · First shut",
              "text": "02:00 – 05:00"
            },
            {
              "pinId": "d04-p28",
              "contextLabel": "TABLE-04 · Sat 11 Nov · Second shut",
              "text": "14:25 – 17:40"
            },
            {
              "pinId": "d04-p29",
              "contextLabel": "TABLE-04 · Sat 11 Nov · Texts sent at",
              "text": "00:00 · 12:25"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d04-p30",
              "contextLabel": "TABLE-04 · Sun 12 Nov · Day",
              "text": "Sun 12 Nov"
            },
            {
              "pinId": "d04-p31",
              "contextLabel": "TABLE-04 · Sun 12 Nov · First shut",
              "text": "02:40 – 06:20"
            },
            {
              "pinId": "d04-p32",
              "contextLabel": "TABLE-04 · Sun 12 Nov · Second shut",
              "text": "15:05 – 19:00"
            },
            {
              "pinId": "d04-p33",
              "contextLabel": "TABLE-04 · Sun 12 Nov · Texts sent at",
              "text": "00:40 · 13:05"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d04-p34",
              "contextLabel": "TABLE-04 · Mon 13 Nov · Day",
              "text": "Mon 13 Nov"
            },
            {
              "pinId": "d04-p35",
              "contextLabel": "TABLE-04 · Mon 13 Nov · First shut",
              "text": "03:35 – 07:40"
            },
            {
              "pinId": "d04-p36",
              "contextLabel": "TABLE-04 · Mon 13 Nov · Second shut",
              "text": "15:55 – 20:15"
            },
            {
              "pinId": "d04-p37",
              "contextLabel": "TABLE-04 · Mon 13 Nov · Texts sent at",
              "text": "01:35 · 13:55"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d04-p38",
              "contextLabel": "TABLE-04 · Tue 14 Nov · Day",
              "text": "Tue 14 Nov"
            },
            {
              "pinId": "d04-p39",
              "contextLabel": "TABLE-04 · Tue 14 Nov · First shut",
              "text": "04:10 – 08:50"
            },
            {
              "pinId": "d04-p40",
              "contextLabel": "TABLE-04 · Tue 14 Nov · Second shut",
              "text": "16:30 – 21:20"
            },
            {
              "pinId": "d04-p41",
              "contextLabel": "TABLE-04 · Tue 14 Nov · Texts sent at",
              "text": "02:10 · 14:30"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d04-p42",
              "contextLabel": "TABLE-04 · Wed 15 Nov · Day",
              "text": "Wed 15 Nov"
            },
            {
              "pinId": "d04-p43",
              "contextLabel": "TABLE-04 · Wed 15 Nov · First shut",
              "text": "04:45 – 09:45"
            },
            {
              "pinId": "d04-p44",
              "contextLabel": "TABLE-04 · Wed 15 Nov · Second shut",
              "text": "17:00 – 22:10"
            },
            {
              "pinId": "d04-p45",
              "contextLabel": "TABLE-04 · Wed 15 Nov · Texts sent at",
              "text": "02:45 · 15:00"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d04-p46",
              "contextLabel": "TABLE-04 · Thu 16 Nov · Day",
              "text": "Thu 16 Nov"
            },
            {
              "pinId": "d04-p47",
              "contextLabel": "TABLE-04 · Thu 16 Nov · First shut",
              "text": "05:15 – 10:30"
            },
            {
              "pinId": "d04-p48",
              "contextLabel": "TABLE-04 · Thu 16 Nov · Second shut",
              "text": "17:35 – 22:50"
            },
            {
              "pinId": "d04-p49",
              "contextLabel": "TABLE-04 · Thu 16 Nov · Texts sent at",
              "text": "03:15 · 15:35"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d04-p50",
              "contextLabel": "TABLE-04 · Fri 17 Nov · Day",
              "text": "Fri 17 Nov"
            },
            {
              "pinId": "d04-p51",
              "contextLabel": "TABLE-04 · Fri 17 Nov · First shut",
              "text": "05:50 – 11:05"
            },
            {
              "pinId": "d04-p52",
              "contextLabel": "TABLE-04 · Fri 17 Nov · Second shut",
              "text": "18:05 – 23:25"
            },
            {
              "pinId": "d04-p53",
              "contextLabel": "TABLE-04 · Fri 17 Nov · Texts sent at",
              "text": "03:50 · 16:05"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d04-p54",
              "contextLabel": "TABLE-04 · Sat 18 Nov · Day",
              "text": "Sat 18 Nov"
            },
            {
              "pinId": "d04-p55",
              "contextLabel": "TABLE-04 · Sat 18 Nov · First shut",
              "text": "06:20 – 11:40"
            },
            {
              "pinId": "d04-p56",
              "contextLabel": "TABLE-04 · Sat 18 Nov · Second shut",
              "text": "18:35 – 23:55"
            },
            {
              "pinId": "d04-p57",
              "contextLabel": "TABLE-04 · Sat 18 Nov · Texts sent at",
              "text": "04:20 · 16:35"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d04-p58",
              "contextLabel": "TABLE-04 · Sun 19 Nov · Day",
              "text": "Sun 19 Nov"
            },
            {
              "pinId": "d04-p59",
              "contextLabel": "TABLE-04 · Sun 19 Nov · First shut",
              "text": "06:45 – 12:10"
            },
            {
              "pinId": "d04-p60",
              "contextLabel": "TABLE-04 · Sun 19 Nov · Second shut",
              "text": "19:05 – 24:00"
            },
            {
              "pinId": "d04-p61",
              "contextLabel": "TABLE-04 · Sun 19 Nov · Texts sent at",
              "text": "04:45 · 17:05"
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d04-p62",
              "contextLabel": "TABLE-04 · Mon 20 Nov · Day",
              "text": "Mon 20 Nov"
            },
            {
              "pinId": "d04-p63",
              "contextLabel": "TABLE-04 · Mon 20 Nov · First shut",
              "text": "00:00 – 00:30"
            },
            {
              "pinId": "d04-p64",
              "contextLabel": "TABLE-04 · Mon 20 Nov · Second shut",
              "text": "07:40 – 12:45"
            },
            {
              "pinId": "d04-p65",
              "contextLabel": "TABLE-04 · Mon 20 Nov · Texts sent at",
              "text": "None · 05:40"
            }
          ]
        },
        {
          "rowId": "r-17",
          "cells": [
            {
              "pinId": "d04-p66",
              "contextLabel": "TABLE-04 · Tue 21 Nov · Day",
              "text": "Tue 21 Nov"
            },
            {
              "pinId": "d04-p67",
              "contextLabel": "TABLE-04 · Tue 21 Nov · First shut",
              "text": "00:00 – 01:05"
            },
            {
              "pinId": "d04-p68",
              "contextLabel": "TABLE-04 · Tue 21 Nov · Second shut",
              "text": "08:35 – 13:20"
            },
            {
              "pinId": "d04-p69",
              "contextLabel": "TABLE-04 · Tue 21 Nov · Texts sent at",
              "text": "22:00 the day before · 06:35"
            }
          ]
        },
        {
          "rowId": "r-18",
          "cells": [
            {
              "pinId": "d04-p70",
              "contextLabel": "TABLE-04 · Wed 22 Nov · Day",
              "text": "Wed 22 Nov"
            },
            {
              "pinId": "d04-p71",
              "contextLabel": "TABLE-04 · Wed 22 Nov · First shut",
              "text": "00:00 – 01:40"
            },
            {
              "pinId": "d04-p72",
              "contextLabel": "TABLE-04 · Wed 22 Nov · Second shut",
              "text": "09:40 – 14:00"
            },
            {
              "pinId": "d04-p73",
              "contextLabel": "TABLE-04 · Wed 22 Nov · Texts sent at",
              "text": "22:00 the day before · 07:40"
            }
          ]
        },
        {
          "rowId": "r-19",
          "cells": [
            {
              "pinId": "d04-p74",
              "contextLabel": "TABLE-04 · Thu 23 Nov · Day",
              "text": "Thu 23 Nov"
            },
            {
              "pinId": "d04-p75",
              "contextLabel": "TABLE-04 · Thu 23 Nov · First shut",
              "text": "00:00 – 02:25"
            },
            {
              "pinId": "d04-p76",
              "contextLabel": "TABLE-04 · Thu 23 Nov · Second shut",
              "text": "10:55 – 14:45"
            },
            {
              "pinId": "d04-p77",
              "contextLabel": "TABLE-04 · Thu 23 Nov · Texts sent at",
              "text": "22:00 the day before · 08:55"
            }
          ]
        },
        {
          "rowId": "r-20",
          "cells": [
            {
              "pinId": "d04-p78",
              "contextLabel": "TABLE-04 · Fri 24 Nov · Day",
              "text": "Fri 24 Nov"
            },
            {
              "pinId": "d04-p79",
              "contextLabel": "TABLE-04 · Fri 24 Nov · First shut",
              "text": "00:00 – 03:05"
            },
            {
              "pinId": "d04-p80",
              "contextLabel": "TABLE-04 · Fri 24 Nov · Second shut",
              "text": "12:15 – 15:30"
            },
            {
              "pinId": "d04-p81",
              "contextLabel": "TABLE-04 · Fri 24 Nov · Texts sent at",
              "text": "22:00 the day before · 10:15"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-05",
      "kind": "email",
      "code": "POST-05",
      "title": "A Letter from an Optician",
      "subtitle": "And two that followed it",
      "categoryLabel": "LETTERS",
      "date": "15 Nov 2028",
      "author": "Ephraim Glaisby and others",
      "messages": [
        {
          "messageId": "m-1",
          "from": "Ephraim Glaisby",
          "to": "Wrackholm Causeway Trust",
          "sentAt": "10 November 2028, 11:20",
          "subject": "My car, and your very comfortable hut",
          "headerPin": {
            "pinId": "d05-p01",
            "contextLabel": "Post · Glaisby, heading",
            "text": "From Ephraim Glaisby to Wrackholm Causeway Trust, 10 November 2028, 11:20. Subject: My car, and your very comfortable hut"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p02",
              "contextLabel": "Post · Glaisby, the visit",
              "text": "I am a travelling optician. On Tuesday the 7th I came over by the afternoon road and tested nine pairs of eyes. The last was a lady’s. I told her the truth about them, and we both had another cup of tea."
            },
            {
              "pinId": "d05-p03",
              "contextLabel": "Post · Glaisby, the text",
              "text": "I am a careful man. I had asked for your texts. One came at ten that evening. It said that the Hard would shut at 00:00 and open at 02:20. I set off at twenty-eight minutes past ten, with an hour and a half in hand. The barrier was up. The sign said that the road was open."
            },
            {
              "pinId": "d05-p04",
              "contextLabel": "Post · Glaisby, the sea",
              "text": "The sea was on the road before I reached the middle. It makes no noise. It was simply there in the headlamps, like a floor that somebody had just washed. The night was perfectly still, and there were stars in it."
            },
            {
              "pinId": "d05-p05",
              "contextLabel": "Post · Glaisby, the hut",
              "text": "I went up your ladder in my socks. I sat down, because my legs had gone, and lifted the receiver. A Miss Olumide answered at once. I said that I was in the hut. She said yes, she had me on her screen. I have seldom been so glad of a sentence."
            },
            {
              "pinId": "d05-p06",
              "contextLabel": "Post · Glaisby, the song",
              "text": "She asked whether I liked singing. We did two hymns and most of a third. She was singing with me, and then she wasn’t. I supposed that somebody else needed her more. The lamp had gone as well, and I thought that very thrifty of you."
            },
            {
              "pinId": "d05-p07",
              "contextLabel": "Post · Glaisby, the thanks",
              "text": "The boat came at twenty-five to one. I should like to thank its crew, Miss Olumide, and whoever fills the tin of barley sugar. My car was found in the morning with 412 pairs of spectacle frames in it. The test card was upright on the back seat, and legible to the fourth line."
            }
          ],
          "signature": "E. Glaisby, Optician"
        },
        {
          "messageId": "m-2",
          "from": "Lysander Lanyon",
          "to": "Henrietta Gaukroger",
          "sentAt": "11 November 2028, 09:05",
          "subject": "Re: My car, and your very comfortable hut",
          "headerPin": {
            "pinId": "d05-p08",
            "contextLabel": "Post · Lanyon, heading",
            "text": "From Lysander Lanyon to Henrietta Gaukroger, 11 November 2028, 09:05. Subject: Re: My car, and your very comfortable hut"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p09",
              "contextLabel": "Post · Lanyon, the wind",
              "text": "A charming letter, and I have written to him about the car. An onshore wind will bring the sea in before its time. No table in the world can help that. It is exactly why we fit a live level, and at a quarter past eleven the live level put the barriers down with nobody’s hand on them."
            },
            {
              "pinId": "d05-p10",
              "contextLabel": "Post · Lanyon, the socks",
              "text": "I have offered him a new pair of socks. It seemed a small thing, but he had mentioned them twice."
            }
          ],
          "signature": "Lysander"
        },
        {
          "messageId": "m-3",
          "from": "Cicely Underhay",
          "to": "Ephraim Glaisby",
          "sentAt": "15 November 2028, 16:40",
          "subject": "Re: Re: My car, and your very comfortable hut",
          "headerPin": {
            "pinId": "d05-p11",
            "contextLabel": "Post · Underhay, heading",
            "text": "From Cicely Underhay to Ephraim Glaisby, 15 November 2028, 16:40. Subject: Re: Re: My car, and your very comfortable hut"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-p12",
              "contextLabel": "Post · Underhay, the reply",
              "text": "Dear Mr Glaisby, I hardly know how to begin, and so I have begun four times. We are more sorry than I can say about your car, your socks and your evening. The Trust would like you to have the use of a stopping-over bed whenever you next need one, and I am to tell you that it is a good bed."
            },
            {
              "pinId": "d05-p13",
              "contextLabel": "Post · Underhay, the frames",
              "text": "Mr Tarbuckle has now found 397 of the 412 pairs. He brings them up in a bucket. He has not said anything about it, but he has washed them."
            }
          ],
          "signature": "Cicely Underhay, Clerk to the Trust"
        }
      ]
    },
    {
      "id": "doc-06",
      "kind": "policy",
      "code": "CONTRACT-06",
      "title": "Draft Contract",
      "subtitle": "Hurdlestone Crossings Ltd and the Wrackholm Causeway Trust",
      "categoryLabel": "CONTRACT",
      "date": "16 Nov 2028",
      "author": "Lysander Lanyon",
      "docControl": {
        "versionPin": {
          "pinId": "d06-p01",
          "contextLabel": "Contract · Edition",
          "text": "Draft 2, 16 November 2028"
        },
        "ownerPin": {
          "pinId": "d06-p02",
          "contextLabel": "Contract · Keeper",
          "text": "Lysander Lanyon, Hurdlestone"
        },
        "reviewCyclePin": {
          "pinId": "d06-p03",
          "contextLabel": "Contract · Review",
          "text": "Every November"
        },
        "classificationPin": {
          "pinId": "d06-p04",
          "contextLabel": "Contract · Who may read it",
          "text": "The Trust and its advisers"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "What the words mean",
          "clauses": [
            {
              "pinId": "d06-p05",
              "contextLabel": "Contract · Equipment",
              "text": "“Equipment” means the items in the Lease Schedule to agreement KAL 2028/117 between Hurdlestone and Korhaven Asset Lease, of Rotterdam (“the Lessor”)."
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Contract · The Hard",
              "text": "“The Hard” means the road between Marram End and Wrackholm, and it includes the verges, if anybody can find them."
            }
          ]
        },
        {
          "number": "2",
          "heading": "The service",
          "clauses": [
            {
              "pinId": "d06-p07",
              "contextLabel": "Contract · Working the road",
              "text": "From signature the barriers and signs are worked by Ebbward. The warden’s key is given back, so that there is one hand on the road and not two."
            },
            {
              "pinId": "d06-p08",
              "contextLabel": "Contract · Tide times",
              "text": "Hurdlestone keeps the tide table supplied for the length of the contract."
            },
            {
              "pinId": "d06-p09",
              "contextLabel": "Contract · Messages",
              "text": "The clerk may type a message of any length. It is shown until it is cleared."
            },
            {
              "pinId": "d06-p10",
              "contextLabel": "Contract · Hut calls",
              "text": "Calls from the hut are answered by Owlwatch Answering, which has its own contract with Hurdlestone."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Money",
          "clauses": [
            {
              "pinId": "d06-p11",
              "contextLabel": "Contract · Fee",
              "text": "£24,000 a year for three years from Friday 24 November 2028."
            },
            {
              "pinId": "d06-p12",
              "contextLabel": "Contract · Tidal data",
              "text": "The fee includes £1,900 a year for tidal data."
            }
          ]
        },
        {
          "number": "4",
          "heading": "Looking after things",
          "clauses": [
            {
              "pinId": "d06-p13",
              "contextLabel": "Contract · Care",
              "text": "The Trust will paint, insure and look after the Equipment as if it were its own."
            },
            {
              "pinId": "d06-p14",
              "contextLabel": "Contract · Collection",
              "text": "The Lessor may come on to the Hard to inspect the Equipment, and to collect it when its agreement with Hurdlestone ends for any reason."
            }
          ]
        },
        {
          "number": "5",
          "heading": "Leaving",
          "clauses": [
            {
              "pinId": "d06-p15",
              "contextLabel": "Contract · Notice",
              "text": "Either side may leave on 60 days’ notice. The Trust pays nothing for leaving."
            },
            {
              "pinId": "d06-p16",
              "contextLabel": "Contract · Records",
              "text": "The barrier log is the Trust’s, and is handed over whole."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d06-p17",
          "contextLabel": "Contract · Change from draft 1",
          "text": "Changed from draft 1: the clerk’s commas. There were a great many."
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "orgchart",
      "code": "WHO-07",
      "title": "Who Is Who",
      "subtitle": "The Trust, the shore and Hurdlestone",
      "categoryLabel": "STAFF CHART",
      "date": "20 Nov 2028",
      "author": "Cicely Underhay",
      "entityHeaderPin": {
        "pinId": "d07-p01",
        "contextLabel": "Who · Heading",
        "text": "Drawn up by the clerk for a stranger, with apologies to anybody who feels that they ought to be higher."
      },
      "nodes": [
        {
          "id": "o-1",
          "pinId": "d07-p02",
          "contextLabel": "Who · Henrietta Gaukroger",
          "roleTitle": "Chair of the Trust",
          "holderName": "Henrietta Gaukroger",
          "department": "Wrackholm",
          "meta": "Since 2021. Keeps bees, and minutes the bees",
          "tier": 1
        },
        {
          "id": "o-2",
          "pinId": "d07-p03",
          "contextLabel": "Who · Cicely Underhay",
          "roleTitle": "Clerk to the Trust",
          "holderName": "Cicely Underhay",
          "department": "Wrackholm",
          "meta": "Since 2009. Types the messages for the signs",
          "parentId": "o-1",
          "tier": 2
        },
        {
          "id": "o-3",
          "pinId": "d07-p04",
          "contextLabel": "Who · Enoch Tarbuckle",
          "roleTitle": "Causeway Warden",
          "holderName": "Enoch Tarbuckle",
          "department": "Wrackholm",
          "meta": "Since 1997. Retires 31 December",
          "parentId": "o-1",
          "tier": 2
        },
        {
          "id": "o-4",
          "pinId": "d07-p05",
          "contextLabel": "Who · Miss Adelaide Auldwin",
          "roleTitle": "Hut Telephone Tester",
          "holderName": "Miss Adelaide Auldwin",
          "department": "Wrackholm",
          "meta": "Appointed October 2028. Taught at the school from 1966 until it closed",
          "parentId": "o-2",
          "tier": 3
        },
        {
          "id": "o-5",
          "pinId": "d07-p06",
          "contextLabel": "Who · Dr Ngozi Hartlebury",
          "roleTitle": "General Practitioner",
          "holderName": "Dr Ngozi Hartlebury",
          "department": "Island and shore",
          "meta": "Since 2016. Two surgeries and one sandwich",
          "tier": 2
        },
        {
          "id": "o-6",
          "pinId": "d07-p07",
          "contextLabel": "Who · Lysander Lanyon",
          "roleTitle": "Founder",
          "holderName": "Lysander Lanyon",
          "department": "Hurdlestone, Unit 3, The Quay, Staithmouth",
          "meta": "Since 2019. Sold his boat last year",
          "tier": 1
        },
        {
          "id": "o-7",
          "pinId": "d07-p08",
          "contextLabel": "Who · Hedda Brammall",
          "roleTitle": "Field Engineer",
          "holderName": "Hedda Brammall",
          "department": "Hurdlestone",
          "meta": "Since 2022. Built Ebbward",
          "parentId": "o-6",
          "tier": 2
        },
        {
          "id": "o-8",
          "pinId": "d07-p09",
          "contextLabel": "Who · Olga Hempsall",
          "roleTitle": "Accounts",
          "holderName": "Olga Hempsall",
          "department": "Hurdlestone",
          "meta": "Since 2020. Also looks after the dog",
          "parentId": "o-6",
          "tier": 2
        },
        {
          "id": "o-9",
          "pinId": "d07-p10",
          "contextLabel": "Who · Temperance Olumide",
          "roleTitle": "Night Call Handler",
          "holderName": "Temperance Olumide",
          "department": "Owlwatch Answering, Coldharrow",
          "meta": "Since 2023. Nights, and the Monday noon shift",
          "parentId": "o-6",
          "tier": 3
        }
      ],
      "footnotes": [
        {
          "pinId": "d07-p11",
          "contextLabel": "Who · Note on the cousins",
          "text": "Mr Tarbuckle and I are cousins."
        },
        {
          "pinId": "d07-p12",
          "contextLabel": "Who · Note on Miss Auldwin",
          "text": "Miss Auldwin also keeps a page of tide times on the internet, called Hard Times. She has taught nearly everybody on this sheet who was born here, and corrects them still."
        }
      ]
    },
    {
      "id": "doc-08",
      "kind": "notes",
      "code": "MINS-08",
      "title": "Minutes of the Trust",
      "subtitle": "Tuesday 14 November",
      "categoryLabel": "MINUTES",
      "date": "14 Nov 2028",
      "author": "Cicely Underhay",
      "meetingLocation": "The chapel room, Wrackholm. Begun at 17:00, after the road had shut, so that nobody could leave early.",
      "attendeesPin": {
        "pinId": "d08-p01",
        "contextLabel": "Minutes · Present",
        "text": "Mrs Gaukroger in the chair. Mr Handscombe, Mrs Hibbitt, Miss Auldwin and Mr Tarbuckle. Miss Underhay, clerk. Mr Lanyon, by invitation, with slides."
      },
      "agendaItems": [
        {
          "heading": "The trial",
          "entries": [
            {
              "pinId": "d08-p02",
              "contextLabel": "Minutes · Trial agreed",
              "text": "It was noted that the Trust had agreed to the trial at its meeting of 10 October, and that it began on 30 October."
            },
            {
              "pinId": "d08-p03",
              "contextLabel": "Minutes · The crank",
              "text": "Mrs Hibbitt, being the smallest member, was thanked for working the hand crank on the 13th. She said that it was easier than the till."
            }
          ]
        },
        {
          "heading": "The night of the seventh",
          "entries": [
            {
              "pinId": "d08-p04",
              "contextLabel": "Minutes · The wind",
              "text": "Mr Lanyon explained about the wind. Mr Handscombe, who was out in it, said “What wind?” Mr Lanyon went on to the next slide."
            },
            {
              "pinId": "d08-p05",
              "contextLabel": "Minutes · Reading",
              "text": "Mrs Hibbitt said that an optician ought to be able to read a sign. Miss Auldwin said that this was neither kind nor to the point, and that the evening was quite plain on her page for anybody who cared to look."
            },
            {
              "pinId": "d08-p06",
              "contextLabel": "Minutes · The warden",
              "text": "Mr Tarbuckle was asked whether he wished to say anything. He said that he had been at his sister’s."
            }
          ]
        },
        {
          "heading": "The hut",
          "entries": [
            {
              "pinId": "d08-p07",
              "contextLabel": "Minutes · Telephone tests",
              "text": "Miss Auldwin reported on the hut telephone, which she has been appointed to try every Monday at noon, or on the first open road after it. She is always answered at once. She was thanked."
            }
          ]
        },
        {
          "heading": "Mr Rook",
          "entries": [
            {
              "pinId": "d08-p08",
              "contextLabel": "Minutes · Mr Rook",
              "text": "Mr Aldous Rook died at the shore hospital on the 11th, aged 91. The family ask that he be walked home over the Hard, as islanders always are. Agreed. The barriers will be put down to cars at two o’clock on Sunday 19 November for as long as it takes to walk."
            }
          ]
        },
        {
          "heading": "Any other business",
          "entries": [
            {
              "pinId": "d08-p09",
              "contextLabel": "Minutes · A gift",
              "text": "What to give Mr Tarbuckle. A clock was suggested. It was felt that he had one."
            },
            {
              "pinId": "d08-p10",
              "contextLabel": "Minutes · Carols",
              "text": "Miss Underhay read out the arrangements for the carols on Monday 4 December. Marram End school, six o’clock. Fourteen children are going over, and the minibus brings them home by the evening road. Mrs Hibbitt will do the mince pies."
            },
            {
              "pinId": "d08-p11",
              "contextLabel": "Minutes · Money",
              "text": "Mr Lanyon was asked whether Hurdlestone was sound. He said that it was as sound as its footings, and spoke for some time about the footings."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d08-p12",
          "contextLabel": "Minutes · Action 1",
          "text": "Mrs Gaukroger to find somebody from outside to look at Ebbward before Friday 24 November."
        },
        {
          "pinId": "d08-p13",
          "contextLabel": "Minutes · Action 2",
          "text": "Miss Underhay to write to the optician. Not too long."
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "register",
      "code": "PAGE-09",
      "title": "Hard Times",
      "subtitle": "www.hard-times.example, 5 to 24 November 2028",
      "categoryLabel": "WEB PAGE",
      "date": "28 Dec 2027",
      "author": "Miss Adelaide Auldwin",
      "headerNotePin": {
        "pinId": "d09-p01",
        "contextLabel": "Page · Heading",
        "text": "The Hard at Wrackholm, kept by A. M. Auldwin. Typed on 28 December 2027 for the whole of 2028. Times are GMT in these months, with half an hour allowed at each end. On Sundays please see the chapel door. The table for 2028 is the last that I shall type. I am obliged to all who have written, and particularly to those who can spell."
      },
      "columns": [
        "Day",
        "The sea has the road",
        "High water",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d09-p02",
              "contextLabel": "PAGE-09 · Sun 5 Nov · Day",
              "text": "Sun 5 Nov"
            },
            {
              "pinId": "d09-p03",
              "contextLabel": "PAGE-09 · Sun 5 Nov · The sea has the road",
              "text": "until 00:30 · 07:25 to 12:45 · from 19:50"
            },
            {
              "pinId": "d09-p04",
              "contextLabel": "PAGE-09 · Sun 5 Nov · High water",
              "text": "10:10, 6.4 m · 22:30, 6.3 m"
            },
            {
              "pinId": "d09-p05",
              "contextLabel": "PAGE-09 · Sun 5 Nov · Remarks",
              "text": "Chapel at ten"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d09-p06",
              "contextLabel": "PAGE-09 · Mon 6 Nov · Day",
              "text": "Mon 6 Nov"
            },
            {
              "pinId": "d09-p07",
              "contextLabel": "PAGE-09 · Mon 6 Nov · The sea has the road",
              "text": "until 01:05 · 08:25 to 13:20 · from 21:00"
            },
            {
              "pinId": "d09-p08",
              "contextLabel": "PAGE-09 · Mon 6 Nov · High water",
              "text": "10:55, 6.1 m · 23:20, 6.0 m"
            },
            {
              "pinId": "d09-p09",
              "contextLabel": "PAGE-09 · Mon 6 Nov · Remarks",
              "text": "Bonfire on the shingle, below the weed line, please"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d09-p10",
              "contextLabel": "PAGE-09 · Tue 7 Nov · Day",
              "text": "Tue 7 Nov"
            },
            {
              "pinId": "d09-p11",
              "contextLabel": "PAGE-09 · Tue 7 Nov · The sea has the road",
              "text": "until 01:40 · 09:30 to 14:00 · from 22:05"
            },
            {
              "pinId": "d09-p12",
              "contextLabel": "PAGE-09 · Tue 7 Nov · High water",
              "text": "11:45, 5.8 m"
            },
            {
              "pinId": "d09-p13",
              "contextLabel": "PAGE-09 · Tue 7 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d09-p14",
              "contextLabel": "PAGE-09 · Wed 8 Nov · Day",
              "text": "Wed 8 Nov"
            },
            {
              "pinId": "d09-p15",
              "contextLabel": "PAGE-09 · Wed 8 Nov · The sea has the road",
              "text": "until 02:20 · 10:45 to 14:45 · from 23:25"
            },
            {
              "pinId": "d09-p16",
              "contextLabel": "PAGE-09 · Wed 8 Nov · High water",
              "text": "00:15, 5.6 m · 12:45, 5.5 m"
            },
            {
              "pinId": "d09-p17",
              "contextLabel": "PAGE-09 · Wed 8 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d09-p18",
              "contextLabel": "PAGE-09 · Thu 9 Nov · Day",
              "text": "Thu 9 Nov"
            },
            {
              "pinId": "d09-p19",
              "contextLabel": "PAGE-09 · Thu 9 Nov · The sea has the road",
              "text": "until 03:05 · 12:10 to 15:30"
            },
            {
              "pinId": "d09-p20",
              "contextLabel": "PAGE-09 · Thu 9 Nov · High water",
              "text": "01:15, 5.4 m · 13:50, 5.3 m"
            },
            {
              "pinId": "d09-p21",
              "contextLabel": "PAGE-09 · Thu 9 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d09-p22",
              "contextLabel": "PAGE-09 · Fri 10 Nov · Day",
              "text": "Fri 10 Nov"
            },
            {
              "pinId": "d09-p23",
              "contextLabel": "PAGE-09 · Fri 10 Nov · The sea has the road",
              "text": "00:50 to 03:55 · 13:25 to 16:25"
            },
            {
              "pinId": "d09-p24",
              "contextLabel": "PAGE-09 · Fri 10 Nov · High water",
              "text": "02:25, 5.2 m · 14:55, 5.2 m"
            },
            {
              "pinId": "d09-p25",
              "contextLabel": "PAGE-09 · Fri 10 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d09-p26",
              "contextLabel": "PAGE-09 · Sat 11 Nov · Day",
              "text": "Sat 11 Nov"
            },
            {
              "pinId": "d09-p27",
              "contextLabel": "PAGE-09 · Sat 11 Nov · The sea has the road",
              "text": "02:00 to 05:00 · 14:25 to 17:40"
            },
            {
              "pinId": "d09-p28",
              "contextLabel": "PAGE-09 · Sat 11 Nov · High water",
              "text": "03:30, 5.2 m · 16:05, 5.3 m"
            },
            {
              "pinId": "d09-p29",
              "contextLabel": "PAGE-09 · Sat 11 Nov · Remarks",
              "text": "Martinmas"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d09-p30",
              "contextLabel": "PAGE-09 · Sun 12 Nov · Day",
              "text": "Sun 12 Nov"
            },
            {
              "pinId": "d09-p31",
              "contextLabel": "PAGE-09 · Sun 12 Nov · The sea has the road",
              "text": "02:40 to 06:20 · 15:05 to 19:00"
            },
            {
              "pinId": "d09-p32",
              "contextLabel": "PAGE-09 · Sun 12 Nov · High water",
              "text": "04:35, 5.3 m · 17:10, 5.5 m"
            },
            {
              "pinId": "d09-p33",
              "contextLabel": "PAGE-09 · Sun 12 Nov · Remarks",
              "text": "Remembrance. The road is dry at eleven"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d09-p34",
              "contextLabel": "PAGE-09 · Mon 13 Nov · Day",
              "text": "Mon 13 Nov"
            },
            {
              "pinId": "d09-p35",
              "contextLabel": "PAGE-09 · Mon 13 Nov · The sea has the road",
              "text": "03:35 to 07:40 · 15:55 to 20:15"
            },
            {
              "pinId": "d09-p36",
              "contextLabel": "PAGE-09 · Mon 13 Nov · High water",
              "text": "05:35, 5.6 m · 18:05, 5.7 m"
            },
            {
              "pinId": "d09-p37",
              "contextLabel": "PAGE-09 · Mon 13 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d09-p38",
              "contextLabel": "PAGE-09 · Tue 14 Nov · Day",
              "text": "Tue 14 Nov"
            },
            {
              "pinId": "d09-p39",
              "contextLabel": "PAGE-09 · Tue 14 Nov · The sea has the road",
              "text": "04:10 to 08:50 · 16:30 to 21:20"
            },
            {
              "pinId": "d09-p40",
              "contextLabel": "PAGE-09 · Tue 14 Nov · High water",
              "text": "06:30, 5.9 m · 18:55, 6.1 m"
            },
            {
              "pinId": "d09-p41",
              "contextLabel": "PAGE-09 · Tue 14 Nov · Remarks",
              "text": "The hour is “its”, not “it’s”. I shall not say so again"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d09-p42",
              "contextLabel": "PAGE-09 · Wed 15 Nov · Day",
              "text": "Wed 15 Nov"
            },
            {
              "pinId": "d09-p43",
              "contextLabel": "PAGE-09 · Wed 15 Nov · The sea has the road",
              "text": "04:45 to 09:45 · 17:00 to 22:10"
            },
            {
              "pinId": "d09-p44",
              "contextLabel": "PAGE-09 · Wed 15 Nov · High water",
              "text": "07:15, 6.2 m · 19:35, 6.4 m"
            },
            {
              "pinId": "d09-p45",
              "contextLabel": "PAGE-09 · Wed 15 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d09-p46",
              "contextLabel": "PAGE-09 · Thu 16 Nov · Day",
              "text": "Thu 16 Nov"
            },
            {
              "pinId": "d09-p47",
              "contextLabel": "PAGE-09 · Thu 16 Nov · The sea has the road",
              "text": "05:15 to 10:30 · 17:35 to 22:50"
            },
            {
              "pinId": "d09-p48",
              "contextLabel": "PAGE-09 · Thu 16 Nov · High water",
              "text": "07:55, 6.5 m · 20:10, 6.6 m"
            },
            {
              "pinId": "d09-p49",
              "contextLabel": "PAGE-09 · Thu 16 Nov · Remarks",
              "text": "New moon. The big tides follow it"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d09-p50",
              "contextLabel": "PAGE-09 · Fri 17 Nov · Day",
              "text": "Fri 17 Nov"
            },
            {
              "pinId": "d09-p51",
              "contextLabel": "PAGE-09 · Fri 17 Nov · The sea has the road",
              "text": "05:50 to 11:05 · 18:05 to 23:25"
            },
            {
              "pinId": "d09-p52",
              "contextLabel": "PAGE-09 · Fri 17 Nov · High water",
              "text": "08:30, 6.7 m · 20:45, 6.7 m"
            },
            {
              "pinId": "d09-p53",
              "contextLabel": "PAGE-09 · Fri 17 Nov · Remarks",
              "text": "Do not park below the wall"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d09-p54",
              "contextLabel": "PAGE-09 · Sat 18 Nov · Day",
              "text": "Sat 18 Nov"
            },
            {
              "pinId": "d09-p55",
              "contextLabel": "PAGE-09 · Sat 18 Nov · The sea has the road",
              "text": "06:20 to 11:40 · 18:35 to 23:55"
            },
            {
              "pinId": "d09-p56",
              "contextLabel": "PAGE-09 · Sat 18 Nov · High water",
              "text": "09:00, 6.7 m · 21:15, 6.7 m"
            },
            {
              "pinId": "d09-p57",
              "contextLabel": "PAGE-09 · Sat 18 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d09-p58",
              "contextLabel": "PAGE-09 · Sun 19 Nov · Day",
              "text": "Sun 19 Nov"
            },
            {
              "pinId": "d09-p59",
              "contextLabel": "PAGE-09 · Sun 19 Nov · The sea has the road",
              "text": "06:45 to 12:10 · from 19:05"
            },
            {
              "pinId": "d09-p60",
              "contextLabel": "PAGE-09 · Sun 19 Nov · High water",
              "text": "09:35, 6.6 m · 21:50, 6.5 m"
            },
            {
              "pinId": "d09-p61",
              "contextLabel": "PAGE-09 · Sun 19 Nov · Remarks",
              "text": "Chapel at half past twelve"
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d09-p62",
              "contextLabel": "PAGE-09 · Mon 20 Nov · Day",
              "text": "Mon 20 Nov"
            },
            {
              "pinId": "d09-p63",
              "contextLabel": "PAGE-09 · Mon 20 Nov · The sea has the road",
              "text": "until 00:30 · 07:40 to 12:45 · from 20:05"
            },
            {
              "pinId": "d09-p64",
              "contextLabel": "PAGE-09 · Mon 20 Nov · High water",
              "text": "10:10, 6.4 m · 22:35, 6.2 m"
            },
            {
              "pinId": "d09-p65",
              "contextLabel": "PAGE-09 · Mon 20 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-17",
          "cells": [
            {
              "pinId": "d09-p66",
              "contextLabel": "PAGE-09 · Tue 21 Nov · Day",
              "text": "Tue 21 Nov"
            },
            {
              "pinId": "d09-p67",
              "contextLabel": "PAGE-09 · Tue 21 Nov · The sea has the road",
              "text": "until 01:05 · 08:35 to 13:20 · from 21:05"
            },
            {
              "pinId": "d09-p68",
              "contextLabel": "PAGE-09 · Tue 21 Nov · High water",
              "text": "10:55, 6.1 m · 23:25, 5.9 m"
            },
            {
              "pinId": "d09-p69",
              "contextLabel": "PAGE-09 · Tue 21 Nov · Remarks",
              "text": "Hard frosts begin about now"
            }
          ]
        },
        {
          "rowId": "r-18",
          "cells": [
            {
              "pinId": "d09-p70",
              "contextLabel": "PAGE-09 · Wed 22 Nov · Day",
              "text": "Wed 22 Nov"
            },
            {
              "pinId": "d09-p71",
              "contextLabel": "PAGE-09 · Wed 22 Nov · The sea has the road",
              "text": "until 01:40 · 09:40 to 14:00 · from 22:15"
            },
            {
              "pinId": "d09-p72",
              "contextLabel": "PAGE-09 · Wed 22 Nov · High water",
              "text": "11:50, 5.7 m"
            },
            {
              "pinId": "d09-p73",
              "contextLabel": "PAGE-09 · Wed 22 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-19",
          "cells": [
            {
              "pinId": "d09-p74",
              "contextLabel": "PAGE-09 · Thu 23 Nov · Day",
              "text": "Thu 23 Nov"
            },
            {
              "pinId": "d09-p75",
              "contextLabel": "PAGE-09 · Thu 23 Nov · The sea has the road",
              "text": "until 02:25 · 10:55 to 14:45 · from 23:35"
            },
            {
              "pinId": "d09-p76",
              "contextLabel": "PAGE-09 · Thu 23 Nov · High water",
              "text": "00:20, 5.6 m · 12:50, 5.4 m"
            },
            {
              "pinId": "d09-p77",
              "contextLabel": "PAGE-09 · Thu 23 Nov · Remarks",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-20",
          "cells": [
            {
              "pinId": "d09-p78",
              "contextLabel": "PAGE-09 · Fri 24 Nov · Day",
              "text": "Fri 24 Nov"
            },
            {
              "pinId": "d09-p79",
              "contextLabel": "PAGE-09 · Fri 24 Nov · The sea has the road",
              "text": "until 03:05 · 12:15 to 15:30"
            },
            {
              "pinId": "d09-p80",
              "contextLabel": "PAGE-09 · Fri 24 Nov · High water",
              "text": "01:20, 5.3 m · 13:55, 5.3 m"
            },
            {
              "pinId": "d09-p81",
              "contextLabel": "PAGE-09 · Fri 24 Nov · Remarks",
              "text": "First quarter. The sea loses interest"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-10",
      "kind": "log",
      "code": "BAR-10",
      "title": "Barrier Log",
      "subtitle": "Two weeks on the Hard",
      "categoryLabel": "BARRIER LOG",
      "date": "20 Nov 2028",
      "author": "Ebbward control cabinet",
      "systemName": "Ebbward control cabinet, 10.40.0.2",
      "queryWindowPin": {
        "pinId": "d10-p01",
        "contextLabel": "Barrier · Range",
        "text": "Sunday 5 November 00:00 to Monday 20 November 09:00, GMT. The two barriers move as a pair. Movements made by the table, and ordinary crossings on an open road, are left out, except on 7, 8 and 18 November."
      },
      "entries": [
        {
          "pinId": "d10-p02",
          "contextLabel": "Barrier · Line 01",
          "timestamp": "5 Nov 19:50",
          "actor": "E. Tarbuckle",
          "sourceIp": "Key",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "BY HAND",
          "detail": "No reason typed."
        },
        {
          "pinId": "d10-p03",
          "contextLabel": "Barrier · Line 02",
          "timestamp": "6 Nov 21:00",
          "actor": "E. Tarbuckle",
          "sourceIp": "Key",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "BY HAND",
          "detail": "No reason typed."
        },
        {
          "pinId": "d10-p04",
          "contextLabel": "Barrier · Line 03",
          "timestamp": "7 Nov 09:30",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "DONE",
          "detail": "Signs: ROAD SHUT."
        },
        {
          "pinId": "d10-p05",
          "contextLabel": "Barrier · Line 04",
          "timestamp": "7 Nov 14:00",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Up",
          "target": "Both barriers",
          "outcome": "DONE",
          "detail": "Signs: ROAD OPEN."
        },
        {
          "pinId": "d10-p06",
          "contextLabel": "Barrier · Line 05",
          "timestamp": "7 Nov 22:28",
          "actor": "Loop, island end",
          "sourceIp": "10.40.0.7",
          "action": "Counted",
          "target": "One vehicle",
          "outcome": "PASSED",
          "detail": "Going on to the Hard. Barrier up. Sign: ROAD OPEN."
        },
        {
          "pinId": "d10-p07",
          "contextLabel": "Barrier · Line 06",
          "timestamp": "7 Nov 23:15",
          "actor": "Live level",
          "sourceIp": "10.40.0.16",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "LEVEL",
          "detail": "Reading 5.0 m and rising. Signs: ROAD SHUT."
        },
        {
          "pinId": "d10-p08",
          "contextLabel": "Barrier · Line 07",
          "timestamp": "8 Nov 00:00",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "ALREADY DOWN",
          "detail": "–"
        },
        {
          "pinId": "d10-p09",
          "contextLabel": "Barrier · Line 08",
          "timestamp": "8 Nov 02:20",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Up",
          "target": "Both barriers",
          "outcome": "DONE",
          "detail": "Signs: ROAD OPEN."
        },
        {
          "pinId": "d10-p10",
          "contextLabel": "Barrier · Line 09",
          "timestamp": "8 Nov 10:45",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "DONE",
          "detail": "Signs: ROAD SHUT."
        },
        {
          "pinId": "d10-p11",
          "contextLabel": "Barrier · Line 10",
          "timestamp": "8 Nov 14:45",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Up",
          "target": "Both barriers",
          "outcome": "DONE",
          "detail": "Signs: ROAD OPEN."
        },
        {
          "pinId": "d10-p12",
          "contextLabel": "Barrier · Line 11",
          "timestamp": "8 Nov 23:25",
          "actor": "E. Tarbuckle",
          "sourceIp": "Key",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "BY HAND",
          "detail": "No reason typed."
        },
        {
          "pinId": "d10-p13",
          "contextLabel": "Barrier · Line 12",
          "timestamp": "13 Nov 12:20",
          "actor": "Crank, shore end",
          "sourceIp": "10.40.0.3",
          "action": "Turned",
          "target": "Hand crank",
          "outcome": "TEST",
          "detail": "Up in 4 minutes. Power off for the test."
        },
        {
          "pinId": "d10-p14",
          "contextLabel": "Barrier · Line 13",
          "timestamp": "13 Nov 12:55",
          "actor": "Loop, island end",
          "sourceIp": "10.40.0.7",
          "action": "Refused",
          "target": "Barrier",
          "outcome": "TEST",
          "detail": "Ten tries to come down on metal. Ten refusals."
        },
        {
          "pinId": "d10-p15",
          "contextLabel": "Barrier · Line 14",
          "timestamp": "16 Nov 05:31",
          "actor": "Loop, island end",
          "sourceIp": "10.40.0.7",
          "action": "Lifted",
          "target": "One vehicle",
          "outcome": "LET OFF",
          "detail": "Baker’s van coming off the Hard late. Barrier lifted for it and came down behind it."
        },
        {
          "pinId": "d10-p16",
          "contextLabel": "Barrier · Line 15",
          "timestamp": "17 Nov 20:40",
          "actor": "Hut sensor",
          "sourceIp": "10.40.0.9",
          "action": "Counted",
          "target": "One object",
          "outcome": "10 MPH",
          "detail": "Crossed the road at the hut. Barriers down since 18:05."
        },
        {
          "pinId": "d10-p17",
          "contextLabel": "Barrier · Line 16",
          "timestamp": "18 Nov 06:20",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "DONE",
          "detail": "Signs: ROAD SHUT."
        },
        {
          "pinId": "d10-p18",
          "contextLabel": "Barrier · Line 17",
          "timestamp": "18 Nov 09:14",
          "actor": "Crank, island end",
          "sourceIp": "10.40.0.7",
          "action": "Box opened",
          "target": "Hand crank",
          "outcome": "NOT TURNED",
          "detail": "Box shut again 09:16."
        },
        {
          "pinId": "d10-p19",
          "contextLabel": "Barrier · Line 18",
          "timestamp": "18 Nov 11:40",
          "actor": "Table",
          "sourceIp": "10.40.0.2",
          "action": "Up",
          "target": "Both barriers",
          "outcome": "DONE",
          "detail": "Signs: ROAD OPEN."
        },
        {
          "pinId": "d10-p20",
          "contextLabel": "Barrier · Line 19",
          "timestamp": "19 Nov 14:00",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Down",
          "target": "Both barriers",
          "outcome": "BY CLERK",
          "detail": "Reason typed: Mr Rook is coming home."
        },
        {
          "pinId": "d10-p21",
          "contextLabel": "Barrier · Line 20",
          "timestamp": "19 Nov 15:25",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Up",
          "target": "Both barriers",
          "outcome": "BY CLERK",
          "detail": "Reason typed: He is home. Thank you, everybody."
        },
        {
          "pinId": "d10-p22",
          "contextLabel": "Barrier · Line 21",
          "timestamp": "19 Nov 15:40",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Edit",
          "target": "Line of 15:25",
          "outcome": "REFUSED",
          "detail": "A closed line cannot be changed. Reason typed: I wished only to add a comma."
        }
      ]
    },
    {
      "id": "doc-11",
      "kind": "notes",
      "code": "NOTE-11",
      "title": "The Warden’s Notebook",
      "subtitle": "Three weeks, in pencil",
      "categoryLabel": "NOTEBOOK",
      "date": "20 Nov 2028",
      "author": "Enoch Tarbuckle",
      "meetingLocation": "The warden’s hut at the island end. Copied out by the clerk, who has been asked not to add anything.",
      "attendeesPin": {
        "pinId": "d11-p01",
        "contextLabel": "Notebook · Cover",
        "text": "E. Tarbuckle. Road."
      },
      "agendaItems": [
        {
          "heading": "The week of 30 October",
          "entries": [
            {
              "pinId": "d11-p02",
              "contextLabel": "Notebook · Mon 30 Oct",
              "text": "Mon 30 Oct. Box started. Stood by it. Nothing to do."
            },
            {
              "pinId": "d11-p03",
              "contextLabel": "Notebook · Wed 1 Nov",
              "text": "Wed 1 Nov. Big water. Box good. Dried flag."
            },
            {
              "pinId": "d11-p04",
              "contextLabel": "Notebook · Sat 4 Nov",
              "text": "Sat 4 Nov. Bishop’s car stopped over. Gave him the herring."
            }
          ]
        },
        {
          "heading": "The week of 5 November",
          "entries": [
            {
              "pinId": "d11-p05",
              "contextLabel": "Notebook · Sun 5 Nov",
              "text": "Sun 5 Nov. Down 19:50, by hand. Rang Miss. Page right."
            },
            {
              "pinId": "d11-p06",
              "contextLabel": "Notebook · Mon 6 Nov",
              "text": "Mon 6 Nov. Down 21:00, by hand. Water on road 21:30."
            },
            {
              "pinId": "d11-p07",
              "contextLabel": "Notebook · Tue 7 Nov",
              "text": "Tue 7 Nov. Nell’s birthday, shore side. Left it to box."
            },
            {
              "pinId": "d11-p08",
              "contextLabel": "Notebook · Wed 8 Nov",
              "text": "Wed 8 Nov. Found car. Down 23:25, by hand. Sorry."
            },
            {
              "pinId": "d11-p09",
              "contextLabel": "Notebook · Thu 9 Nov",
              "text": "Thu 9 Nov. Box managed. Spectacles, fifty-eight pairs."
            },
            {
              "pinId": "d11-p10",
              "contextLabel": "Notebook · Fri 10 Nov",
              "text": "Fri 10 Nov. Box managed. Spectacles."
            }
          ]
        },
        {
          "heading": "The week of 12 November",
          "entries": [
            {
              "pinId": "d11-p11",
              "contextLabel": "Notebook · Sun 12 Nov",
              "text": "Sun 12 Nov. Water ten minutes behind page. Sunday. Always is."
            },
            {
              "pinId": "d11-p12",
              "contextLabel": "Notebook · Mon 13 Nov",
              "text": "Mon 13 Nov. Took Miss out to hut. Rang. Tin full."
            },
            {
              "pinId": "d11-p13",
              "contextLabel": "Notebook · Tue 14 Nov",
              "text": "Tue 14 Nov. Hedda stopped over. Herring. Talked about gulls."
            },
            {
              "pinId": "d11-p14",
              "contextLabel": "Notebook · Fri 17 Nov",
              "text": "Fri 17 Nov. Handscombe over the top, 20:40. Shrimps."
            },
            {
              "pinId": "d11-p15",
              "contextLabel": "Notebook · Sat 18 Nov",
              "text": "Sat 18 Nov. Coach. Stood in road. That sign wants telling."
            }
          ]
        },
        {
          "heading": "This week",
          "entries": [
            {
              "pinId": "d11-p16",
              "contextLabel": "Notebook · Sun 19 Nov",
              "text": "Sun 19 Nov. Walked Aldous home. Four to a side. Dry."
            },
            {
              "pinId": "d11-p17",
              "contextLabel": "Notebook · Mon 20 Nov",
              "text": "Mon 20 Nov. Down tonight, 20:05. Three more nights after."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d11-p18",
          "contextLabel": "Notebook · Back cover",
          "text": "Rang Miss at slack water. Every day."
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "log",
      "code": "CALL-12",
      "title": "Calls from the Hut",
      "subtitle": "Four ordinary ones and one other",
      "categoryLabel": "CALL RECORD",
      "date": "20 Nov 2028",
      "author": "Owlwatch Answering",
      "systemName": "Owlwatch call desk, Coldharrow",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "contextLabel": "Calls · Range",
        "text": "Hut telephone, Wrackholm, 30 October to 20 November 2028, 09:00. Times GMT. Handlers may add a remark, within reason."
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "Calls · Line 01",
          "timestamp": "30 Oct 12:00",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Answered",
          "target": "Miss Auldwin",
          "outcome": "TEST",
          "detail": "1 min 31 s. No emergency. Caller known. She left a clue: “Comes in without knocking (4).” I said TIDE."
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "Calls · Line 02",
          "timestamp": "6 Nov 13:30",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Answered",
          "target": "Miss Auldwin",
          "outcome": "TEST",
          "detail": "1 min 38 s. No emergency. Caller known. Clue: “Sweet that lasts a siege (6, 5).” I said BARLEY SUGAR."
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "Calls · Line 03",
          "timestamp": "7 Nov 22:50",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Answered",
          "target": "A gentleman",
          "outcome": "EMERGENCY",
          "detail": "Wet, polite, by himself. Says that he is in the hut and that there is sea on all sides of it."
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "Calls · Line 04",
          "timestamp": "7 Nov 22:52",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Place",
          "target": "Hut telephone",
          "outcome": "ON SCREEN",
          "detail": "Location confirmed on screen. Told caller that I had him."
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "Calls · Line 05",
          "timestamp": "7 Nov 22:57",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Rang",
          "target": "Rescue boat",
          "outcome": "TOLD",
          "detail": "Place read out from the screen."
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "Calls · Line 06",
          "timestamp": "7 Nov 23:02",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Stayed on",
          "target": "A gentleman",
          "outcome": "SINGING",
          "detail": "Two hymns. Then he asked for something without the sea in it."
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "Calls · Line 07",
          "timestamp": "7 Nov 23:31",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Ended",
          "target": "A gentleman",
          "outcome": "CALLER RANG OFF",
          "detail": "41 min. Third hymn, second verse."
        },
        {
          "pinId": "d12-p09",
          "contextLabel": "Calls · Line 08",
          "timestamp": "7 Nov 23:33",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Rang back",
          "target": "Hut telephone",
          "outcome": "NO ANSWER",
          "detail": "Tried six times before midnight."
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "Calls · Line 09",
          "timestamp": "8 Nov 00:37",
          "actor": "Rescue boat",
          "sourceIp": "–",
          "action": "Reported",
          "target": "A gentleman",
          "outcome": "FOUND",
          "detail": "Safe. I finished the verse by myself."
        },
        {
          "pinId": "d12-p11",
          "contextLabel": "Calls · Line 10",
          "timestamp": "13 Nov 12:00",
          "actor": "T. Olumide",
          "sourceIp": "Hut",
          "action": "Answered",
          "target": "Miss Auldwin",
          "outcome": "TEST",
          "detail": "1 min 34 s. No emergency. Caller known. Clue: “Small house with no address (3).” I said HUT. She said, of course."
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "log",
      "code": "BOAT-13",
      "title": "Rescue Boat Log",
      "subtitle": "Staithmouth station, first half of November",
      "categoryLabel": "BOAT LOG",
      "date": "15 Nov 2028",
      "author": "Mungo Hallgarth, coxswain",
      "systemName": "Staithmouth rescue boat, station book",
      "queryWindowPin": {
        "pinId": "d13-p01",
        "contextLabel": "Boat · Range",
        "text": "1 to 15 November 2028, times GMT. The station is two miles seaward of the harbour quay. The boat is the Second Thoughts."
      },
      "entries": [
        {
          "pinId": "d13-p02",
          "contextLabel": "Boat · Line 01",
          "timestamp": "4 Nov 15:10",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Towed",
          "target": "Yacht, the bar",
          "outcome": "DONE",
          "detail": "Out of fuel. Owner says that the gauge is new."
        },
        {
          "pinId": "d13-p03",
          "contextLabel": "Boat · Line 02",
          "timestamp": "7 Nov 22:57",
          "actor": "Station",
          "sourceIp": "–",
          "action": "Called by",
          "target": "Owlwatch",
          "outcome": "NOTED",
          "detail": "Man in a hut with the sea round it. Took down the place and read it back."
        },
        {
          "pinId": "d13-p04",
          "contextLabel": "Boat · Line 03",
          "timestamp": "7 Nov 23:08",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Launched",
          "target": "Harbour",
          "outcome": "AWAY",
          "detail": "Wind westerly, light, off the land. Sea slight. Clear sky."
        },
        {
          "pinId": "d13-p05",
          "contextLabel": "Boat · Line 04",
          "timestamp": "7 Nov 23:20",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Searched",
          "target": "The Quay, Unit 3",
          "outcome": "NOBODY",
          "detail": "Locked shed. Dry to the doorstep. No man. One dog, friendly."
        },
        {
          "pinId": "d13-p06",
          "contextLabel": "Boat · Line 05",
          "timestamp": "7 Nov 23:38",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Asked",
          "target": "Harbour watchman",
          "outcome": "TOLD",
          "detail": "He knows of one hut with the sea round it. Wrackholm, nine miles."
        },
        {
          "pinId": "d13-p07",
          "contextLabel": "Boat · Line 06",
          "timestamp": "7 Nov 23:40",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Left",
          "target": "The Quay",
          "outcome": "AWAY",
          "detail": "Slow over the flats in the dark."
        },
        {
          "pinId": "d13-p08",
          "contextLabel": "Boat · Line 07",
          "timestamp": "8 Nov 00:35",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Arrived",
          "target": "Wrackholm hut",
          "outcome": "FOUND",
          "detail": "One man, well, in a blanket, eating barley sugar. No light in the hut. Water over the fourth rung."
        },
        {
          "pinId": "d13-p09",
          "contextLabel": "Boat · Line 08",
          "timestamp": "8 Nov 01:05",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Landed",
          "target": "Station",
          "outcome": "DONE",
          "detail": "Doctor waiting. He gave the crew his card. He says that two of us need glasses."
        },
        {
          "pinId": "d13-p10",
          "contextLabel": "Boat · Line 09",
          "timestamp": "12 Nov 11:00",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Stood by",
          "target": "War memorial",
          "outcome": "DONE",
          "detail": "Wreath. Flat calm."
        },
        {
          "pinId": "d13-p11",
          "contextLabel": "Boat · Line 10",
          "timestamp": "15 Nov 13:25",
          "actor": "M. Hallgarth",
          "sourceIp": "–",
          "action": "Collected",
          "target": "Paddle board",
          "outcome": "DONE",
          "detail": "One man, one spaniel. The spaniel was steering."
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "register",
      "code": "KIT-14",
      "title": "Equipment Sheet",
      "subtitle": "What was fitted on the Hard",
      "categoryLabel": "EQUIPMENT",
      "date": "30 Oct 2028",
      "author": "Hedda Brammall",
      "headerNotePin": {
        "pinId": "d14-p01",
        "contextLabel": "Kit · Heading",
        "text": "Fitted between 16 and 27 October 2028. Everything here was carried out over the Hard in a van, between tides. H. Brammall."
      },
      "columns": [
        "Item",
        "Where",
        "What it does",
        "Size or power"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "contextLabel": "KIT-14 · Barriers, two · Item",
              "text": "Barriers, two"
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "KIT-14 · Barriers, two · Where",
              "text": "One at each end"
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "KIT-14 · Barriers, two · What it does",
              "text": "Move as a pair. Worked by table, key, clerk or level. A loop in the road stops them coming down on metal"
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "KIT-14 · Barriers, two · Size or power",
              "text": "4.5 m arms"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p06",
              "contextLabel": "KIT-14 · Shore sign · Item",
              "text": "Shore sign"
            },
            {
              "pinId": "d14-p07",
              "contextLabel": "KIT-14 · Shore sign · Where",
              "text": "Marram End"
            },
            {
              "pinId": "d14-p08",
              "contextLabel": "KIT-14 · Shore sign · What it does",
              "text": "Shows ROAD OPEN, ROAD SHUT or the clerk’s message"
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "KIT-14 · Shore sign · Size or power",
              "text": "4 lines of 32 letters"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p10",
              "contextLabel": "KIT-14 · Island sign · Item",
              "text": "Island sign"
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "KIT-14 · Island sign · Where",
              "text": "Wrackholm end"
            },
            {
              "pinId": "d14-p12",
              "contextLabel": "KIT-14 · Island sign · What it does",
              "text": "Shows ROAD OPEN, ROAD SHUT or the clerk’s message"
            },
            {
              "pinId": "d14-p13",
              "contextLabel": "KIT-14 · Island sign · Size or power",
              "text": "1 line of 16 letters"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p14",
              "contextLabel": "KIT-14 · Telephone · Item",
              "text": "Telephone"
            },
            {
              "pinId": "d14-p15",
              "contextLabel": "KIT-14 · Telephone · Where",
              "text": "Refuge hut"
            },
            {
              "pinId": "d14-p16",
              "contextLabel": "KIT-14 · Telephone · What it does",
              "text": "Rings Owlwatch when it is lifted"
            },
            {
              "pinId": "d14-p17",
              "contextLabel": "KIT-14 · Telephone · Size or power",
              "text": "8 W while in use"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d14-p18",
              "contextLabel": "KIT-14 · Lamp · Item",
              "text": "Lamp"
            },
            {
              "pinId": "d14-p19",
              "contextLabel": "KIT-14 · Lamp · Where",
              "text": "Refuge hut"
            },
            {
              "pinId": "d14-p20",
              "contextLabel": "KIT-14 · Lamp · What it does",
              "text": "Lights by itself after dark when somebody is inside"
            },
            {
              "pinId": "d14-p21",
              "contextLabel": "KIT-14 · Lamp · Size or power",
              "text": "20 W"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d14-p22",
              "contextLabel": "KIT-14 · Heated seat · Item",
              "text": "Heated seat"
            },
            {
              "pinId": "d14-p23",
              "contextLabel": "KIT-14 · Heated seat · Where",
              "text": "Refuge hut"
            },
            {
              "pinId": "d14-p24",
              "contextLabel": "KIT-14 · Heated seat · What it does",
              "text": "Warms while somebody sits on it. The hut has one seat"
            },
            {
              "pinId": "d14-p25",
              "contextLabel": "KIT-14 · Heated seat · Size or power",
              "text": "95 W"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d14-p26",
              "contextLabel": "KIT-14 · Battery · Item",
              "text": "Battery"
            },
            {
              "pinId": "d14-p27",
              "contextLabel": "KIT-14 · Battery · Where",
              "text": "Refuge hut, under the seat"
            },
            {
              "pinId": "d14-p28",
              "contextLabel": "KIT-14 · Battery · What it does",
              "text": "Runs what is inside the hut. Filled by the roof panel"
            },
            {
              "pinId": "d14-p29",
              "contextLabel": "KIT-14 · Battery · Size or power",
              "text": "84 Wh when full"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d14-p30",
              "contextLabel": "KIT-14 · Sensor · Item",
              "text": "Sensor"
            },
            {
              "pinId": "d14-p31",
              "contextLabel": "KIT-14 · Sensor · Where",
              "text": "Refuge hut, outside"
            },
            {
              "pinId": "d14-p32",
              "contextLabel": "KIT-14 · Sensor · What it does",
              "text": "Counts anything that passes or crosses, with its speed. No camera"
            },
            {
              "pinId": "d14-p33",
              "contextLabel": "KIT-14 · Sensor · Size or power",
              "text": "Own battery"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d14-p34",
              "contextLabel": "KIT-14 · Hand cranks, two · Item",
              "text": "Hand cranks, two"
            },
            {
              "pinId": "d14-p35",
              "contextLabel": "KIT-14 · Hand cranks, two · Where",
              "text": "Box beside each barrier"
            },
            {
              "pinId": "d14-p36",
              "contextLabel": "KIT-14 · Hand cranks, two · What it does",
              "text": "Move the barrier without power. No lock, at the Trust’s wish"
            },
            {
              "pinId": "d14-p37",
              "contextLabel": "KIT-14 · Hand cranks, two · Size or power",
              "text": "About 90 turns"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d14-p38",
              "contextLabel": "KIT-14 · Control cabinet · Item",
              "text": "Control cabinet"
            },
            {
              "pinId": "d14-p39",
              "contextLabel": "KIT-14 · Control cabinet · Where",
              "text": "Marram End"
            },
            {
              "pinId": "d14-p40",
              "contextLabel": "KIT-14 · Control cabinet · What it does",
              "text": "Holds the table and the barrier log"
            },
            {
              "pinId": "d14-p41",
              "contextLabel": "KIT-14 · Control cabinet · Size or power",
              "text": "10.40.0.2"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "log",
      "code": "LEVEL-15",
      "title": "Live Level Log",
      "subtitle": "Turning points, 5 to 19 November",
      "categoryLabel": "LEVEL LOG",
      "date": "20 Nov 2028",
      "author": "Ebbward level desk",
      "systemName": "Ebbward level desk, 10.40.0.16",
      "queryWindowPin": {
        "pinId": "d15-p01",
        "contextLabel": "Level · Range",
        "text": "High water, low water, and each time that the level rose through 5.0 m with the table saying open. Metres on the tide board, GMT. 5.0 m is the height of the road. The full log has a line for every minute and is not improving to read."
      },
      "entries": [
        {
          "pinId": "d15-p02",
          "contextLabel": "Level · Line 01",
          "timestamp": "5 Nov 10:50",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Peak",
          "target": "High water",
          "outcome": "6.4 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p03",
          "contextLabel": "Level · Line 02",
          "timestamp": "5 Nov 16:55",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Lowest",
          "target": "Low water",
          "outcome": "0.9 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p04",
          "contextLabel": "Level · Line 03",
          "timestamp": "5 Nov 21:10",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Rose through",
          "target": "5.0 m",
          "outcome": "BARRIER DOWN",
          "detail": "Already down, by key."
        },
        {
          "pinId": "d15-p05",
          "contextLabel": "Level · Line 04",
          "timestamp": "6 Nov 22:10",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Rose through",
          "target": "5.0 m",
          "outcome": "BARRIER DOWN",
          "detail": "Already down, by key."
        },
        {
          "pinId": "d15-p06",
          "contextLabel": "Level · Line 05",
          "timestamp": "7 Nov 06:15",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Lowest",
          "target": "Low water",
          "outcome": "1.3 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p07",
          "contextLabel": "Level · Line 06",
          "timestamp": "7 Nov 12:25",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Peak",
          "target": "High water",
          "outcome": "5.8 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p08",
          "contextLabel": "Level · Line 07",
          "timestamp": "7 Nov 23:15",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Rose through",
          "target": "5.0 m",
          "outcome": "BARRIER DROPPED",
          "detail": "Table said open. Dropped by level."
        },
        {
          "pinId": "d15-p09",
          "contextLabel": "Level · Line 08",
          "timestamp": "8 Nov 00:55",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Peak",
          "target": "High water",
          "outcome": "5.6 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p10",
          "contextLabel": "Level · Line 09",
          "timestamp": "12 Nov 05:15",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Peak",
          "target": "High water",
          "outcome": "5.3 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p11",
          "contextLabel": "Level · Line 10",
          "timestamp": "14 Nov 19:35",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Peak",
          "target": "High water",
          "outcome": "6.1 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p12",
          "contextLabel": "Level · Line 11",
          "timestamp": "17 Nov 15:15",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Lowest",
          "target": "Low water",
          "outcome": "0.4 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p13",
          "contextLabel": "Level · Line 12",
          "timestamp": "17 Nov 21:25",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Peak",
          "target": "High water",
          "outcome": "6.7 M",
          "detail": "–"
        },
        {
          "pinId": "d15-p14",
          "contextLabel": "Level · Line 13",
          "timestamp": "19 Nov 10:15",
          "actor": "Level",
          "sourceIp": "198.51.100.77",
          "action": "Peak",
          "target": "High water",
          "outcome": "6.6 M",
          "detail": "–"
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "register",
      "code": "HUT-16",
      "title": "Hut Inspection and Test Sheet",
      "subtitle": "Refuge hut and barriers, up to 13 November",
      "categoryLabel": "INSPECTION",
      "date": "13 Nov 2028",
      "author": "Enoch Tarbuckle and Hedda Brammall",
      "headerNotePin": {
        "pinId": "d16-p01",
        "contextLabel": "Hut · Heading",
        "text": "Done on Monday 13 November 2028, on the noon road. Words by H. Brammall. Mr Tarbuckle agreed with them, or did not say otherwise."
      },
      "columns": [
        "Looked at",
        "Found",
        "By",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d16-p02",
              "contextLabel": "HUT-16 · Board over the door · Looked at",
              "text": "Board over the door"
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "HUT-16 · Board over the door · Found",
              "text": "“Raised by the People of Wrackholm, 1957”"
            },
            {
              "pinId": "d16-p04",
              "contextLabel": "HUT-16 · Board over the door · By",
              "text": "H.B."
            },
            {
              "pinId": "d16-p05",
              "contextLabel": "HUT-16 · Board over the door · Remarks",
              "text": "Hand lettered. The S is backwards and nobody will let me mention it"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d16-p06",
              "contextLabel": "HUT-16 · Legs and ladder · Looked at",
              "text": "Legs and ladder"
            },
            {
              "pinId": "d16-p07",
              "contextLabel": "HUT-16 · Legs and ladder · Found",
              "text": "Sound. Fourteen rungs, a foot or so apart"
            },
            {
              "pinId": "d16-p08",
              "contextLabel": "HUT-16 · Legs and ladder · By",
              "text": "E.T."
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "HUT-16 · Legs and ladder · Remarks",
              "text": "Barnacles to the sixth. Leave them. They know the ladder"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d16-p10",
              "contextLabel": "HUT-16 · Tide board on the north leg · Looked at",
              "text": "Tide board on the north leg"
            },
            {
              "pinId": "d16-p11",
              "contextLabel": "HUT-16 · Tide board on the north leg · Found",
              "text": "Painted marks from 4.2 m, where the leg stands on the sand, up to 9.0 m"
            },
            {
              "pinId": "d16-p12",
              "contextLabel": "HUT-16 · Tide board on the north leg · By",
              "text": "E.T."
            },
            {
              "pinId": "d16-p13",
              "contextLabel": "HUT-16 · Tide board on the north leg · Remarks",
              "text": "The road beside it is 5.0 m. At low water the leg is dry and so is everything else for a mile"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d16-p14",
              "contextLabel": "HUT-16 · Telephone, 30 October · Looked at",
              "text": "Telephone, 30 October"
            },
            {
              "pinId": "d16-p15",
              "contextLabel": "HUT-16 · Telephone, 30 October · Found",
              "text": "Answered at once. 1 min 31 s"
            },
            {
              "pinId": "d16-p16",
              "contextLabel": "HUT-16 · Telephone, 30 October · By",
              "text": "A.M.A."
            },
            {
              "pinId": "d16-p17",
              "contextLabel": "HUT-16 · Telephone, 30 October · Remarks",
              "text": "Noon. Lamp off. She stands. She does not hold with the seat"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d16-p18",
              "contextLabel": "HUT-16 · Telephone, 6 November · Looked at",
              "text": "Telephone, 6 November"
            },
            {
              "pinId": "d16-p19",
              "contextLabel": "HUT-16 · Telephone, 6 November · Found",
              "text": "Answered at once. 1 min 38 s"
            },
            {
              "pinId": "d16-p20",
              "contextLabel": "HUT-16 · Telephone, 6 November · By",
              "text": "A.M.A."
            },
            {
              "pinId": "d16-p21",
              "contextLabel": "HUT-16 · Telephone, 6 November · Remarks",
              "text": "Half past one. Lamp off. Stood"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d16-p22",
              "contextLabel": "HUT-16 · Telephone, 13 November · Looked at",
              "text": "Telephone, 13 November"
            },
            {
              "pinId": "d16-p23",
              "contextLabel": "HUT-16 · Telephone, 13 November · Found",
              "text": "Answered at once. 1 min 34 s"
            },
            {
              "pinId": "d16-p24",
              "contextLabel": "HUT-16 · Telephone, 13 November · By",
              "text": "A.M.A."
            },
            {
              "pinId": "d16-p25",
              "contextLabel": "HUT-16 · Telephone, 13 November · Remarks",
              "text": "Noon. Lamp off. Stood. Asked the handler a crossword clue"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d16-p26",
              "contextLabel": "HUT-16 · Loop, island end · Looked at",
              "text": "Loop, island end"
            },
            {
              "pinId": "d16-p27",
              "contextLabel": "HUT-16 · Loop, island end · Found",
              "text": "Barrier would not come down. Ten tries"
            },
            {
              "pinId": "d16-p28",
              "contextLabel": "HUT-16 · Loop, island end · By",
              "text": "H.B."
            },
            {
              "pinId": "d16-p29",
              "contextLabel": "HUT-16 · Loop, island end · Remarks",
              "text": "Tested with a wheelbarrow full of anchor chain"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d16-p30",
              "contextLabel": "HUT-16 · Hand crank, shore end · Looked at",
              "text": "Hand crank, shore end"
            },
            {
              "pinId": "d16-p31",
              "contextLabel": "HUT-16 · Hand crank, shore end · Found",
              "text": "Up in 4 minutes with the power off"
            },
            {
              "pinId": "d16-p32",
              "contextLabel": "HUT-16 · Hand crank, shore end · By",
              "text": "P. Hibbitt"
            },
            {
              "pinId": "d16-p33",
              "contextLabel": "HUT-16 · Hand crank, shore end · Remarks",
              "text": "She is four foot ten. Not out of breath"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d16-p34",
              "contextLabel": "HUT-16 · Blankets · Looked at",
              "text": "Blankets"
            },
            {
              "pinId": "d16-p35",
              "contextLabel": "HUT-16 · Blankets · Found",
              "text": "Six, dry"
            },
            {
              "pinId": "d16-p36",
              "contextLabel": "HUT-16 · Blankets · By",
              "text": "E.T."
            },
            {
              "pinId": "d16-p37",
              "contextLabel": "HUT-16 · Blankets · Remarks",
              "text": "One washed since the optician"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d16-p38",
              "contextLabel": "HUT-16 · Barley sugar · Looked at",
              "text": "Barley sugar"
            },
            {
              "pinId": "d16-p39",
              "contextLabel": "HUT-16 · Barley sugar · Found",
              "text": "1 tin, full, as ever"
            },
            {
              "pinId": "d16-p40",
              "contextLabel": "HUT-16 · Barley sugar · By",
              "text": "E.T."
            },
            {
              "pinId": "d16-p41",
              "contextLabel": "HUT-16 · Barley sugar · Remarks",
              "text": "Nobody knows who fills it. Mr Tarbuckle looked at the sea when I asked"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d16-p42",
              "contextLabel": "HUT-16 · Visitors’ book, last page · Looked at",
              "text": "Visitors’ book, last page"
            },
            {
              "pinId": "d16-p43",
              "contextLabel": "HUT-16 · Visitors’ book, last page · Found",
              "text": "“E. Glaisby. Most kind. Would not come again.”"
            },
            {
              "pinId": "d16-p44",
              "contextLabel": "HUT-16 · Visitors’ book, last page · By",
              "text": "H.B."
            },
            {
              "pinId": "d16-p45",
              "contextLabel": "HUT-16 · Visitors’ book, last page · Remarks",
              "text": "7 November"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d16-p46",
              "contextLabel": "HUT-16 · Visitors’ book, June 1971 · Looked at",
              "text": "Visitors’ book, June 1971"
            },
            {
              "pinId": "d16-p47",
              "contextLabel": "HUT-16 · Visitors’ book, June 1971 · Found",
              "text": "Four days in pencil, by a child: “The Sea, twice. The Sea, twice. The Sea, THREE times. The Sea, twice.”"
            },
            {
              "pinId": "d16-p48",
              "contextLabel": "HUT-16 · Visitors’ book, June 1971 · By",
              "text": "H.B."
            },
            {
              "pinId": "d16-p49",
              "contextLabel": "HUT-16 · Visitors’ book, June 1971 · Remarks",
              "text": "In red ink underneath: “Quite right, Enoch. Always write down what you see. A.M.A.”"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "register",
      "code": "LEASE-17",
      "title": "Lease Schedule",
      "subtitle": "Agreement KAL 2028/117",
      "categoryLabel": "LEASE",
      "date": "02 Oct 2028",
      "author": "Korhaven Asset Lease, Rotterdam",
      "headerNotePin": {
        "pinId": "d17-p01",
        "contextLabel": "Lease · Heading",
        "text": "Signed on 2 October 2028 by L. Lanyon for Hurdlestone Crossings Ltd. Korhaven Asset Lease pays Hurdlestone £80,080 and claims title to every item below. If the agreement ends, or if a payment is 14 days late, Korhaven may collect them. Sixty payments of £1,700."
      },
      "columns": [
        "Item",
        "Description",
        "Serial or mark",
        "Value"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d17-p02",
              "contextLabel": "LEASE-17 · 01 · Item",
              "text": "01"
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "LEASE-17 · 01 · Description",
              "text": "Barrier, electric, shore end"
            },
            {
              "pinId": "d17-p04",
              "contextLabel": "LEASE-17 · 01 · Serial or mark",
              "text": "EB-0207"
            },
            {
              "pinId": "d17-p05",
              "contextLabel": "LEASE-17 · 01 · Value",
              "text": "£9,800"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d17-p06",
              "contextLabel": "LEASE-17 · 02 · Item",
              "text": "02"
            },
            {
              "pinId": "d17-p07",
              "contextLabel": "LEASE-17 · 02 · Description",
              "text": "Barrier, electric, island end"
            },
            {
              "pinId": "d17-p08",
              "contextLabel": "LEASE-17 · 02 · Serial or mark",
              "text": "EB-0208"
            },
            {
              "pinId": "d17-p09",
              "contextLabel": "LEASE-17 · 02 · Value",
              "text": "£9,800"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d17-p10",
              "contextLabel": "LEASE-17 · 03 · Item",
              "text": "03"
            },
            {
              "pinId": "d17-p11",
              "contextLabel": "LEASE-17 · 03 · Description",
              "text": "Sign, four lines"
            },
            {
              "pinId": "d17-p12",
              "contextLabel": "LEASE-17 · 03 · Serial or mark",
              "text": "EB-0311"
            },
            {
              "pinId": "d17-p13",
              "contextLabel": "LEASE-17 · 03 · Value",
              "text": "£4,600"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d17-p14",
              "contextLabel": "LEASE-17 · 04 · Item",
              "text": "04"
            },
            {
              "pinId": "d17-p15",
              "contextLabel": "LEASE-17 · 04 · Description",
              "text": "Sign, one line"
            },
            {
              "pinId": "d17-p16",
              "contextLabel": "LEASE-17 · 04 · Serial or mark",
              "text": "EB-0312"
            },
            {
              "pinId": "d17-p17",
              "contextLabel": "LEASE-17 · 04 · Value",
              "text": "£1,250"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d17-p18",
              "contextLabel": "LEASE-17 · 05 · Item",
              "text": "05"
            },
            {
              "pinId": "d17-p19",
              "contextLabel": "LEASE-17 · 05 · Description",
              "text": "Road loops, four"
            },
            {
              "pinId": "d17-p20",
              "contextLabel": "LEASE-17 · 05 · Serial or mark",
              "text": "EB-0440 to 0443"
            },
            {
              "pinId": "d17-p21",
              "contextLabel": "LEASE-17 · 05 · Value",
              "text": "£2,400"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d17-p22",
              "contextLabel": "LEASE-17 · 06 · Item",
              "text": "06"
            },
            {
              "pinId": "d17-p23",
              "contextLabel": "LEASE-17 · 06 · Description",
              "text": "Telephone, weatherproof"
            },
            {
              "pinId": "d17-p24",
              "contextLabel": "LEASE-17 · 06 · Serial or mark",
              "text": "EB-0501"
            },
            {
              "pinId": "d17-p25",
              "contextLabel": "LEASE-17 · 06 · Value",
              "text": "£1,150"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d17-p26",
              "contextLabel": "LEASE-17 · 07 · Item",
              "text": "07"
            },
            {
              "pinId": "d17-p27",
              "contextLabel": "LEASE-17 · 07 · Description",
              "text": "Lamp and heated seat"
            },
            {
              "pinId": "d17-p28",
              "contextLabel": "LEASE-17 · 07 · Serial or mark",
              "text": "EB-0502"
            },
            {
              "pinId": "d17-p29",
              "contextLabel": "LEASE-17 · 07 · Value",
              "text": "£890"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d17-p30",
              "contextLabel": "LEASE-17 · 08 · Item",
              "text": "08"
            },
            {
              "pinId": "d17-p31",
              "contextLabel": "LEASE-17 · 08 · Description",
              "text": "Battery and roof panel"
            },
            {
              "pinId": "d17-p32",
              "contextLabel": "LEASE-17 · 08 · Serial or mark",
              "text": "EB-0503"
            },
            {
              "pinId": "d17-p33",
              "contextLabel": "LEASE-17 · 08 · Value",
              "text": "£740"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d17-p34",
              "contextLabel": "LEASE-17 · 09 · Item",
              "text": "09"
            },
            {
              "pinId": "d17-p35",
              "contextLabel": "LEASE-17 · 09 · Description",
              "text": "Movement sensor"
            },
            {
              "pinId": "d17-p36",
              "contextLabel": "LEASE-17 · 09 · Serial or mark",
              "text": "EB-0504"
            },
            {
              "pinId": "d17-p37",
              "contextLabel": "LEASE-17 · 09 · Value",
              "text": "£2,100"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d17-p38",
              "contextLabel": "LEASE-17 · 10 · Item",
              "text": "10"
            },
            {
              "pinId": "d17-p39",
              "contextLabel": "LEASE-17 · 10 · Description",
              "text": "Control cabinet"
            },
            {
              "pinId": "d17-p40",
              "contextLabel": "LEASE-17 · 10 · Serial or mark",
              "text": "EB-0601"
            },
            {
              "pinId": "d17-p41",
              "contextLabel": "LEASE-17 · 10 · Value",
              "text": "£6,350"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d17-p42",
              "contextLabel": "LEASE-17 · 11 · Item",
              "text": "11"
            },
            {
              "pinId": "d17-p43",
              "contextLabel": "LEASE-17 · 11 · Description",
              "text": "Housing for item 06, timber, 1 no."
            },
            {
              "pinId": "d17-p44",
              "contextLabel": "LEASE-17 · 11 · Serial or mark",
              "text": "No serial. Marked 1957"
            },
            {
              "pinId": "d17-p45",
              "contextLabel": "LEASE-17 · 11 · Value",
              "text": "£41,000"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "notes",
      "code": "CLINIC-18",
      "title": "Dr Hartlebury’s Diary",
      "subtitle": "Two weeks on both sides of the water",
      "categoryLabel": "DIARY",
      "date": "20 Nov 2028",
      "author": "Dr Ngozi Hartlebury",
      "meetingLocation": "Written in the car, mostly. Patients left out.",
      "attendeesPin": {
        "pinId": "d18-p01",
        "contextLabel": "Diary · Cover",
        "text": "N. Hartlebury. If found, please read the tide times on the back and then return it."
      },
      "agendaItems": [
        {
          "heading": "Week of 6 November",
          "entries": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Diary · Mon 6",
              "text": "Mon 6. Island surgery between roads. Planned the week off Hard Times, page in one hand and egg roll in the other. Wednesday is awkward. Everything is awkward for three or four days about the half moons, and then it is not."
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Diary · Wed 8",
              "text": "Wed 8, 01:10, boat station. The optician. Cold, not hurt, and could not stop talking. He asked me to write it down and to show it to anybody who would find it useful, so here it is."
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Diary · His words",
              "text": "“The seat was warm, Doctor, and then it was not. The lamp and the seat and the lady all went in the one breath. I still had the receiver at my ear. I went on with the verse, in case she was only resting.” He was in the dark for an hour."
            },
            {
              "pinId": "d18-p05",
              "contextLabel": "Diary · Thu 9",
              "text": "Thu 9. Shore clinic. Nine blood pressures and a finger."
            }
          ]
        },
        {
          "heading": "Week of 13 November",
          "entries": [
            {
              "pinId": "d18-p06",
              "contextLabel": "Diary · Mon 13",
              "text": "Mon 13. A baby, seven pounds two, on the wrong side of the water for the mother’s bag. That makes three. Do not ask me which side is the wrong one. Forgot to eat."
            },
            {
              "pinId": "d18-p07",
              "contextLabel": "Diary · Sat 18",
              "text": "Sat 18, ten past nine. Island end, with bloods in the cool box that have to be on the shore by one. Sea right over the road until 11:40. Barrier down. Took a photograph of the sign, because I have never known Cicely write so little. It said, in its entirety, THE ROAD IS OPEN."
            },
            {
              "pinId": "d18-p08",
              "contextLabel": "Diary · The coach",
              "text": "A coach from Gillyatt’s stood behind me with its engine running and 31 birdwatchers in it. The driver thought that the barrier had stuck. A helpful man in a bobble hat had the crank box open and was reading the instructions aloud. Enoch walked round me and stood in the road with his arms out. He did not say anything. Cheese and pickle."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d18-p09",
          "contextLabel": "Diary · To do",
          "text": "Ask Cicely about the sign. Ask nicely. Buy bread, after the second road."
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "notes",
      "code": "DOOR-19",
      "title": "The Shop Door and the Chapel Door",
      "subtitle": "What was pinned to them",
      "categoryLabel": "NOTICES",
      "date": "20 Nov 2028",
      "author": "Copied by Cicely Underhay",
      "meetingLocation": "Wrackholm. The two doors face each other, and so do the notices.",
      "attendeesPin": {
        "pinId": "d19-p01",
        "contextLabel": "Doors · Heading",
        "text": "Everything that was up on the morning of Monday 20 November, drawing pins not included."
      },
      "agendaItems": [
        {
          "heading": "The shop door",
          "entries": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Doors · Bread",
              "text": "BREAD AFTER THE SECOND ROAD. On days when there is no second road worth the name, bread the day after. P. Hibbitt."
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Doors · Shrimps",
              "text": "SHRIMPS, off the Good Intent. I came home over the top of the Hard on Friday night at twenty to nine. There was five and a half feet of water on it, and she only wants three. Boiled before ten. Jory Handscombe."
            },
            {
              "pinId": "d19-p04",
              "contextLabel": "Doors · Grammar",
              "text": "To whoever has charge of the sign at our end. On Sunday it read MR ROOK IS COMIN. He was not “comin”. There is a g, and he taught two of the committee to use it. A. M. Auldwin."
            },
            {
              "pinId": "d19-p05",
              "contextLabel": "Doors · Socks",
              "text": "FOUND, on the refuge ladder: one pair of gentleman’s socks, grey. They have been washed."
            }
          ]
        },
        {
          "heading": "The chapel door",
          "entries": [
            {
              "pinId": "d19-p06",
              "contextLabel": "Doors · Sundays",
              "text": "SUNDAYS. We will stand and talk after chapel, and we will do it in the road. Miss Auldwin has therefore put every Sunday shutting on her page ten minutes sooner than the tide needs. The sea would wait ten minutes. It has been asked. Next: 19 November, 06:45 and 19:05. Tryphena Godbold, steward."
            },
            {
              "pinId": "d19-p07",
              "contextLabel": "Doors · Mr Rook",
              "text": "ALDOUS ROOK comes home on Sunday the 19th. Meet him at Marram End at two. Eight to carry, four to a side, and change at the hut. Flat shoes."
            },
            {
              "pinId": "d19-p08",
              "contextLabel": "Doors · Carols",
              "text": "CAROLS at Marram End school, Monday 4 December, six o’clock. The minibus will bring the children home by the evening road."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d19-p09",
          "contextLabel": "Doors · Loose",
          "text": "On the ground between the doors: a gate hinge, new, in brown paper, with no name on it."
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "log",
      "code": "MSG-20",
      "title": "Signs and Texts",
      "subtitle": "What went out in November",
      "categoryLabel": "MESSAGE LOG",
      "date": "20 Nov 2028",
      "author": "Ebbward message desk",
      "systemName": "Ebbward message desk, 10.40.0.12",
      "queryWindowPin": {
        "pinId": "d20-p01",
        "contextLabel": "Messages · Range",
        "text": "1 to 19 November 2028, GMT. Everything the clerk typed, with some of the texts. DELIVERED means that the sign, or the telephone company, has taken it."
      },
      "entries": [
        {
          "pinId": "d20-p02",
          "contextLabel": "Messages · Line 01",
          "timestamp": "1 Nov 10:40",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Typed",
          "target": "Both signs",
          "outcome": "DELIVERED IN FULL",
          "detail": "“Good morning. You have the road until 17:35, and we do hope that you will come again.” Cleared 17:35."
        },
        {
          "pinId": "d20-p03",
          "contextLabel": "Messages · Line 02",
          "timestamp": "7 Nov 07:30",
          "actor": "Tide texts",
          "sourceIp": "10.40.0.12",
          "action": "Sent",
          "target": "118 telephones",
          "outcome": "118 DELIVERED",
          "detail": "“The Hard shuts at 09:30 and opens at 14:00.”"
        },
        {
          "pinId": "d20-p04",
          "contextLabel": "Messages · Line 03",
          "timestamp": "7 Nov 22:00",
          "actor": "Tide texts",
          "sourceIp": "10.40.0.12",
          "action": "Sent",
          "target": "121 telephones",
          "outcome": "121 DELIVERED",
          "detail": "“The Hard shuts at 00:00 and opens at 02:20.”"
        },
        {
          "pinId": "d20-p05",
          "contextLabel": "Messages · Line 04",
          "timestamp": "9 Nov 16:20",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Typed",
          "target": "Both signs",
          "outcome": "DELIVERED IN FULL",
          "detail": "“Would whoever has borrowed the chapel ladder be so good as to think about it?” Cleared 18:00."
        },
        {
          "pinId": "d20-p06",
          "contextLabel": "Messages · Line 05",
          "timestamp": "14 Nov 03:00",
          "actor": "Tide texts",
          "sourceIp": "10.40.0.12",
          "action": "Deleted",
          "target": "14 visitors’ numbers",
          "outcome": "DONE",
          "detail": "Last crossing on or before 7 November."
        },
        {
          "pinId": "d20-p07",
          "contextLabel": "Messages · Line 06",
          "timestamp": "15 Nov 12:06",
          "actor": "Tide texts",
          "sourceIp": "10.40.0.12",
          "action": "STOP",
          "target": "3 telephones",
          "outcome": "DONE",
          "detail": "Taken off the list. Nothing sent to them since."
        },
        {
          "pinId": "d20-p08",
          "contextLabel": "Messages · Line 07",
          "timestamp": "18 Nov 08:52",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Typed",
          "target": "Both signs",
          "outcome": "DELIVERED IN FULL",
          "detail": "“The road is open again from 11:40. Until then the sea has it, and we are sorry.”"
        },
        {
          "pinId": "d20-p09",
          "contextLabel": "Messages · Line 08",
          "timestamp": "18 Nov 09:31",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Cleared",
          "target": "Both signs",
          "outcome": "DONE",
          "detail": "Reason typed: Mr Tarbuckle has telephoned. He used eleven words."
        },
        {
          "pinId": "d20-p10",
          "contextLabel": "Messages · Line 09",
          "timestamp": "19 Nov 13:20",
          "actor": "C. Underhay",
          "sourceIp": "Clerk’s desk",
          "action": "Typed",
          "target": "Both signs",
          "outcome": "DELIVERED IN FULL",
          "detail": "“Mr Rook is coming home. Please wait with us until he has gone by.” Cleared 15:25."
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "register",
      "code": "COST-21",
      "title": "Cost List and SIM Order",
      "subtitle": "What Wrackholm costs Hurdlestone",
      "categoryLabel": "COSTS",
      "date": "15 Nov 2028",
      "author": "Olga Hempsall",
      "headerNotePin": {
        "pinId": "d21-p01",
        "contextLabel": "Costs · Heading",
        "text": "Monthly, for the Wrackholm job. The SIM cards were ordered on 9 October, and the form is copied at the foot. O. Hempsall."
      },
      "columns": [
        "Line",
        "Paid to",
        "A month",
        "Note"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d21-p02",
              "contextLabel": "COST-21 · Lease · Line",
              "text": "Lease"
            },
            {
              "pinId": "d21-p03",
              "contextLabel": "COST-21 · Lease · Paid to",
              "text": "Korhaven Asset Lease"
            },
            {
              "pinId": "d21-p04",
              "contextLabel": "COST-21 · Lease · A month",
              "text": "£1,700"
            },
            {
              "pinId": "d21-p05",
              "contextLabel": "COST-21 · Lease · Note",
              "text": "First of the month. It goes out before the wages do"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d21-p06",
              "contextLabel": "COST-21 · Answering · Line",
              "text": "Answering"
            },
            {
              "pinId": "d21-p07",
              "contextLabel": "COST-21 · Answering · Paid to",
              "text": "Owlwatch Answering"
            },
            {
              "pinId": "d21-p08",
              "contextLabel": "COST-21 · Answering · A month",
              "text": "£64"
            },
            {
              "pinId": "d21-p09",
              "contextLabel": "COST-21 · Answering · Note",
              "text": "Day and night"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d21-p10",
              "contextLabel": "COST-21 · Texts and SIM cards · Line",
              "text": "Texts and SIM cards"
            },
            {
              "pinId": "d21-p11",
              "contextLabel": "COST-21 · Texts and SIM cards · Paid to",
              "text": "Telephone company"
            },
            {
              "pinId": "d21-p12",
              "contextLabel": "COST-21 · Texts and SIM cards · A month",
              "text": "£53"
            },
            {
              "pinId": "d21-p13",
              "contextLabel": "COST-21 · Texts and SIM cards · Note",
              "text": "Four cards"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d21-p14",
              "contextLabel": "COST-21 · Level feed · Line",
              "text": "Level feed"
            },
            {
              "pinId": "d21-p15",
              "contextLabel": "COST-21 · Level feed · Paid to",
              "text": "Harbour Office"
            },
            {
              "pinId": "d21-p16",
              "contextLabel": "COST-21 · Level feed · A month",
              "text": "£38"
            },
            {
              "pinId": "d21-p17",
              "contextLabel": "COST-21 · Level feed · Note",
              "text": "A reading a minute, from 198.51.100.77"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d21-p18",
              "contextLabel": "COST-21 · Tide times · Line",
              "text": "Tide times"
            },
            {
              "pinId": "d21-p19",
              "contextLabel": "COST-21 · Tide times · Paid to",
              "text": "–"
            },
            {
              "pinId": "d21-p20",
              "contextLabel": "COST-21 · Tide times · A month",
              "text": "£0"
            },
            {
              "pinId": "d21-p21",
              "contextLabel": "COST-21 · Tide times · Note",
              "text": "Read at 02:10 each night off a web page. No charge, so no contract"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d21-p22",
              "contextLabel": "COST-21 · Lodging, H. Brammall · Line",
              "text": "Lodging, H. Brammall"
            },
            {
              "pinId": "d21-p23",
              "contextLabel": "COST-21 · Lodging, H. Brammall · Paid to",
              "text": "E. Tarbuckle"
            },
            {
              "pinId": "d21-p24",
              "contextLabel": "COST-21 · Lodging, H. Brammall · A month",
              "text": "£0"
            },
            {
              "pinId": "d21-p25",
              "contextLabel": "COST-21 · Lodging, H. Brammall · Note",
              "text": "He will not take it. She buys the coal"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d21-p26",
              "contextLabel": "COST-21 · Dog biscuits · Line",
              "text": "Dog biscuits"
            },
            {
              "pinId": "d21-p27",
              "contextLabel": "COST-21 · Dog biscuits · Paid to",
              "text": "Shop on the quay"
            },
            {
              "pinId": "d21-p28",
              "contextLabel": "COST-21 · Dog biscuits · A month",
              "text": "£6"
            },
            {
              "pinId": "d21-p29",
              "contextLabel": "COST-21 · Dog biscuits · Note",
              "text": "I call it a security cost"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d21-p30",
              "contextLabel": "COST-21 · SIM order, card 1 · Line",
              "text": "SIM order, card 1"
            },
            {
              "pinId": "d21-p31",
              "contextLabel": "COST-21 · SIM order, card 1 · Paid to",
              "text": "–"
            },
            {
              "pinId": "d21-p32",
              "contextLabel": "COST-21 · SIM order, card 1 · A month",
              "text": "–"
            },
            {
              "pinId": "d21-p33",
              "contextLabel": "COST-21 · SIM order, card 1 · Note",
              "text": "For: control cabinet. Address where used: The Slip, Marram End"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d21-p34",
              "contextLabel": "COST-21 · SIM order, card 2 · Line",
              "text": "SIM order, card 2"
            },
            {
              "pinId": "d21-p35",
              "contextLabel": "COST-21 · SIM order, card 2 · Paid to",
              "text": "–"
            },
            {
              "pinId": "d21-p36",
              "contextLabel": "COST-21 · SIM order, card 2 · A month",
              "text": "–"
            },
            {
              "pinId": "d21-p37",
              "contextLabel": "COST-21 · SIM order, card 2 · Note",
              "text": "For: H. Brammall’s van. Address where used: Unit 3, The Quay, Staithmouth"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d21-p38",
              "contextLabel": "COST-21 · SIM order, card 3 · Line",
              "text": "SIM order, card 3"
            },
            {
              "pinId": "d21-p39",
              "contextLabel": "COST-21 · SIM order, card 3 · Paid to",
              "text": "–"
            },
            {
              "pinId": "d21-p40",
              "contextLabel": "COST-21 · SIM order, card 3 · A month",
              "text": "–"
            },
            {
              "pinId": "d21-p41",
              "contextLabel": "COST-21 · SIM order, card 3 · Note",
              "text": "For: hut telephone. Address where used: as card 2"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d21-p42",
              "contextLabel": "COST-21 · SIM order, card 4 · Line",
              "text": "SIM order, card 4"
            },
            {
              "pinId": "d21-p43",
              "contextLabel": "COST-21 · SIM order, card 4 · Paid to",
              "text": "–"
            },
            {
              "pinId": "d21-p44",
              "contextLabel": "COST-21 · SIM order, card 4 · A month",
              "text": "–"
            },
            {
              "pinId": "d21-p45",
              "contextLabel": "COST-21 · SIM order, card 4 · Note",
              "text": "Spare. In the drawer with the biscuits"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "notes",
      "code": "BOOK-22",
      "title": "A Page from 1957",
      "subtitle": "From the old minute book",
      "categoryLabel": "MINUTE BOOK",
      "date": "09 Mar 1957",
      "author": "Wrackholm Causeway Trust",
      "meetingLocation": "The schoolroom, Saturday 9 March 1957, by lamplight.",
      "attendeesPin": {
        "pinId": "d22-p01",
        "contextLabel": "1957 · Present",
        "text": "Twenty-three households, being all of them, and the schoolmaster to write it down."
      },
      "agendaItems": [
        {
          "heading": "The refuge",
          "entries": [
            {
              "pinId": "d22-p02",
              "contextLabel": "1957 · Why",
              "text": "Mr Goodhew’s cart was lost on the Hard at Candlemas, and very nearly Mr Goodhew. It was agreed that there should be a hut on legs at the half-way, with a ladder, a bench and a light."
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "1957 · The money",
              "text": "Each household to give one pound and two days’ work. The regatta gives £31 and the chapel £14. In all £68, which buys the timber, the iron and the paint."
            },
            {
              "pinId": "d22-p04",
              "contextLabel": "1957 · Whose",
              "text": "It was asked whose the hut would be. It was agreed that it belongs to everybody who carried a plank, and to their children, and that it is not to be sold, let or lent."
            },
            {
              "pinId": "d22-p05",
              "contextLabel": "1957 · The tin",
              "text": "Mr J. Tarbuckle will keep a tin of sweets in it, so that a man need not sit there with only his own thoughts. He asks for this not to be mentioned."
            }
          ]
        },
        {
          "heading": "The board",
          "entries": [
            {
              "pinId": "d22-p06",
              "contextLabel": "1957 · The lettering",
              "text": "The board over the door is to be lettered by the best hand in the school. This was found to be Adelaide Auldwin, aged 13. One letter is the wrong way round. She has asked to do it again and has been told that it is perfect."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d22-p07",
          "contextLabel": "1957 · Work",
          "text": "Work to begin on the first Monday in April, tide permitting."
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "register",
      "code": "NEWS-23",
      "title": "Public Search: News and notices",
      "subtitle": "Results for “Hurdlestone”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "20 Nov 2028",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d23-p01",
        "contextLabel": "News and notices · Heading",
        "text": "Every result for “Hurdlestone”, newest first."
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
              "contextLabel": "NEWS-23 · Optician thanks everybody · Headline",
              "text": "Optician thanks everybody"
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "NEWS-23 · Optician thanks everybody · Extract",
              "text": "Mr Ephraim Glaisby has thanked the rescue boat, the islanders and the telephone lady for his night in the Wrackholm refuge. Mr Lanyon of Hurdlestone Crossings blamed the wind. Our weather column for that evening says “none”."
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "NEWS-23 · Optician thanks everybody · Source",
              "text": "The Staithmouth Packet"
            },
            {
              "pinId": "d23-p05",
              "contextLabel": "NEWS-23 · Optician thanks everybody · Published",
              "text": "17 Nov 2028"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d23-p06",
              "contextLabel": "NEWS-23 · Small Crossing of the Year: the shortlist · Headline",
              "text": "Small Crossing of the Year: the shortlist"
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "NEWS-23 · Small Crossing of the Year: the shortlist · Extract",
              "text": "Three made the list: a ferry for sheep, a footbridge that hums, and Ebbward, from Hurdlestone Crossings."
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "NEWS-23 · Small Crossing of the Year: the shortlist · Source",
              "text": "Gate and Barrier Review"
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "NEWS-23 · Small Crossing of the Year: the shortlist · Published",
              "text": "3 Nov 2028"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d23-p10",
              "contextLabel": "NEWS-23 · The road is there twice a day · Headline",
              "text": "The road is there twice a day"
            },
            {
              "pinId": "d23-p11",
              "contextLabel": "NEWS-23 · The road is there twice a day · Extract",
              "text": "“The road is there twice a day, and now so are we,” says Lysander Lanyon. Ebbward gives an island two shuttings a day and a good night’s sleep. Issued by Hurdlestone Crossings Ltd."
            },
            {
              "pinId": "d23-p12",
              "contextLabel": "NEWS-23 · The road is there twice a day · Source",
              "text": "Coast Trade Wire"
            },
            {
              "pinId": "d23-p13",
              "contextLabel": "NEWS-23 · The road is there twice a day · Published",
              "text": "31 Oct 2028"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d23-p14",
              "contextLabel": "NEWS-23 · Parking firm fined after barrier fell on cars · Headline",
              "text": "Parking firm fined after barrier fell on cars"
            },
            {
              "pinId": "d23-p15",
              "contextLabel": "NEWS-23 · Parking firm fined after barrier fell on cars · Extract",
              "text": "Hurdlestone Parking Ltd, of Ormsgate, must pay £22,000. Barriers at its multi-storey came down on three cars in one week. The firm runs nine car parks."
            },
            {
              "pinId": "d23-p16",
              "contextLabel": "NEWS-23 · Parking firm fined after barrier fell on cars · Source",
              "text": "The Ormsgate Mercury"
            },
            {
              "pinId": "d23-p17",
              "contextLabel": "NEWS-23 · Parking firm fined after barrier fell on cars · Published",
              "text": "14 Aug 2028"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d23-p18",
              "contextLabel": "NEWS-23 · Still the best table on this coast · Headline",
              "text": "Still the best table on this coast"
            },
            {
              "pinId": "d23-p19",
              "contextLabel": "NEWS-23 · Still the best table on this coast · Extract",
              "text": "We asked Miss Auldwin of Hard Times what software she uses. She uses the kitchen table. A Mr Lanyon of Hurdlestone had written to ask the same, she said, and he had not put a stamp on it."
            },
            {
              "pinId": "d23-p20",
              "contextLabel": "NEWS-23 · Still the best table on this coast · Source",
              "text": "Notes for Members, Marram Sailing Club"
            },
            {
              "pinId": "d23-p21",
              "contextLabel": "NEWS-23 · Still the best table on this coast · Published",
              "text": "2 May 2028"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d23-p22",
              "contextLabel": "NEWS-23 · Old words for wet roads · Headline",
              "text": "Old words for wet roads"
            },
            {
              "pinId": "d23-p23",
              "contextLabel": "NEWS-23 · Old words for wet roads · Extract",
              "text": "A hurdlestone was a stone set up beside a sea road, to show where the edge was. Most have gone for gateposts."
            },
            {
              "pinId": "d23-p24",
              "contextLabel": "NEWS-23 · Old words for wet roads · Source",
              "text": "Shoreline Miscellany"
            },
            {
              "pinId": "d23-p25",
              "contextLabel": "NEWS-23 · Old words for wet roads · Published",
              "text": "11 Jan 2024"
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-09",
      "title": "Miss Auldwin’s page",
      "providerName": "Miss Adelaide Auldwin",
      "description": "Hard Times: the sea and the road, day by day, for the same three weeks as the Ebbward table.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-10",
      "title": "The barrier log",
      "providerName": "Hurdlestone Crossings Ltd",
      "description": "What moved the barriers from 5 November to this morning, and when.",
      "slotCost": 1
    },
    {
      "id": "req-03",
      "documentId": "doc-11",
      "title": "The warden’s notebook",
      "providerName": "Enoch Tarbuckle",
      "description": "Three weeks in pencil. It is brief.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-12",
      "title": "Calls from the hut",
      "providerName": "Owlwatch Answering",
      "description": "Every call since 30 October, with the handler’s remarks.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-13",
      "title": "The rescue boat’s log",
      "providerName": "Staithmouth rescue boat",
      "description": "Where the boat went in the first half of November.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-14",
      "title": "The equipment sheet",
      "providerName": "Hedda Brammall",
      "description": "What was fitted at each end of the road and in the hut, with sizes.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-15",
      "title": "The live level log",
      "providerName": "Hurdlestone Crossings Ltd",
      "description": "High and low readings for two weeks.",
      "slotCost": 2
    },
    {
      "id": "req-08",
      "documentId": "doc-16",
      "title": "Hut inspection and test sheet",
      "providerName": "The warden and Hedda Brammall",
      "description": "Legs, ladder, the painted tide board, telephone tests and the visitors’ book.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-17",
      "title": "The lease schedule",
      "providerName": "Korhaven Asset Lease",
      "description": "The list that the draft contract points to.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-18",
      "title": "The doctor’s diary",
      "providerName": "Dr Ngozi Hartlebury",
      "description": "Two weeks on both sides of the water. She met the optician off the boat.",
      "slotCost": 2
    },
    {
      "id": "req-11",
      "documentId": "doc-19",
      "title": "The shop door and the chapel door",
      "providerName": "Cicely Underhay",
      "description": "Bread, shrimps, Sundays, and a complaint about a sign.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-20",
      "title": "Signs and texts",
      "providerName": "Hurdlestone Crossings Ltd",
      "description": "What the clerk typed for the signs, and some of the tide texts.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-21",
      "title": "Cost list and SIM order",
      "providerName": "Olga Hempsall",
      "description": "What Hurdlestone pays out each month for Wrackholm, and to whom.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-22",
      "title": "A page from 1957",
      "providerName": "Wrackholm Causeway Trust",
      "description": "From the old minute book: who built the refuge hut, and on what terms.",
      "slotCost": 1
    },
    {
      "id": "req-15",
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
      "name": "Miss Adelaide Auldwin",
      "role": "Hut Telephone Tester",
      "organisation": "Wrackholm",
      "location": "School House, Wrackholm",
      "tileAccent": "ultraviolet",
      "portraitVariant": 4,
      "slotCost": 1,
      "bio": "Eighty-four. Taught the island to read and has not stopped. Keeps a page of tide times, a red pen and her own counsel.",
      "openingLine": "The cat has the good chair. You may have the piano stool. You may ask me one question at a time, and I should like it to have a verb in it.",
      "defaultPinReaction": "I have no opinion on that, beyond its punctuation.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-09"
        ],
        "reaction": "I wrote that. You will find no errors of grammar in it, and I have nothing to add."
      },
      "questions": [
        {
          "id": "i01-q1",
          "prompt": "How do you make your page?",
          "response": "I take the book of predictions for the port, allow for the Hard, and type it at the kitchen table. It takes me three days at Christmas, with a good lamp. There are 707 high waters in this one, because it is a leap year, and I read each of them aloud to the cat.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "INT · Q1 How do you make your page?"
        },
        {
          "id": "i01-q2",
          "prompt": "Who else uses your page?",
          "response": "The doctor, the baker, the sailing club, and anybody with the sense to look. I am not asked. Somebody calls every night at ten past two, and never signs the visitors’ page. I had supposed that it was a lonely person.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "INT · Q2 Who else uses your page?"
        },
        {
          "id": "i01-q3",
          "prompt": "What will you do after Christmas?",
          "response": "I shall not be typing. I have said so at the top of the page, where I put things that I wish people to read. Nobody has mentioned it.",
          "responsePinId": "i01-p03",
          "responseContextLabel": "INT · Q3 What will you do after Christmas?"
        },
        {
          "id": "i01-q4",
          "prompt": "What is Mr Tarbuckle like?",
          "response": "He was the best observer I ever taught and the worst speller. He rings me every day at slack water to tell me that the page was right. He has done it for thirty-one years. It takes him four words.",
          "responsePinId": "i01-p04",
          "responseContextLabel": "INT · Q4 What is Mr Tarbuckle like?"
        }
      ],
      "pinReactions": [
        {
          "id": "i01-r1",
          "triggerPinIds": [
            "d02-p03",
            "d06-p12",
            "d06-p08"
          ],
          "reaction": "An established partner. I should like to meet him. Does he also begin his Sundays early?",
          "reactionPinId": "i01-p05",
          "reactionContextLabel": "INT · Reply 01"
        },
        {
          "id": "i01-r2",
          "triggerPinIds": [
            "d04-p02",
            "d04-p03",
            "d04-p04",
            "d04-p05",
            "d04-p30",
            "d04-p31",
            "d04-p32",
            "d04-p33",
            "d04-p58",
            "d04-p59",
            "d04-p60",
            "d04-p61",
            "d19-p06"
          ],
          "reaction": "Ten minutes early, on a Sunday. That is not the tide, young person. That is Tryphena Godbold and her conversation. I put it in for them in 1998, and I have never seen it in any table but mine.",
          "reactionPinId": "i01-p06",
          "reactionContextLabel": "INT · Reply 02"
        },
        {
          "id": "i01-r3",
          "triggerPinIds": [
            "d21-p18",
            "d21-p19",
            "d21-p20",
            "d21-p21"
          ],
          "reaction": "Ten past two. So that is who it is. They might have written. I should have told them that I was stopping.",
          "reactionPinId": "i01-p07",
          "reactionContextLabel": "INT · Reply 03"
        },
        {
          "id": "i01-r4",
          "triggerPinIds": [
            "d04-p10",
            "d04-p11",
            "d04-p12",
            "d04-p13",
            "d04-p01",
            "d09-p10",
            "d09-p11",
            "d09-p12",
            "d09-p13"
          ],
          "reaction": "It has left off the evening. Look at it. Tuesday has three and they have given it two. One does not leave out a thing because there is no room for it. One takes another sheet. It will do the same in the first week of December.",
          "reactionPinId": "i01-p08",
          "reactionContextLabel": "INT · Reply 04"
        },
        {
          "id": "i01-r5",
          "triggerPinIds": [
            "d12-p11",
            "d12-p02",
            "d12-p03"
          ],
          "reaction": "She is very quick, Miss Olumide. We have never met. She told me once that she has never seen the sea, and I have been trying to describe it to her in clues.",
          "reactionPinId": "i01-p09",
          "reactionContextLabel": "INT · Reply 05"
        },
        {
          "id": "i01-r6",
          "triggerPinIds": [
            "d16-p46",
            "d16-p47",
            "d16-p48",
            "d16-p49"
          ],
          "reaction": "June 1971. I sent him down every day for a week with a pencil. The others wrote what they expected. He was nine.",
          "reactionPinId": "i01-p10",
          "reactionContextLabel": "INT · Reply 06"
        },
        {
          "id": "i01-r7",
          "triggerPinIds": [
            "d19-p04",
            "d10-p20",
            "d10-p21"
          ],
          "reaction": "Aldous would have laughed until he had to be thumped. That does not excuse it.",
          "reactionPinId": "i01-p11",
          "reactionContextLabel": "INT · Reply 07"
        },
        {
          "id": "i01-r8",
          "triggerPinIds": [
            "d22-p06",
            "d16-p02",
            "d16-p03",
            "d16-p04",
            "d16-p05",
            "d17-p42",
            "d17-p43",
            "d17-p44",
            "d17-p45"
          ],
          "reaction": "I was thirteen, and I had a cold. It has been backwards for seventy-one years. My father carried the third plank.",
          "reactionPinId": "i01-p12",
          "reactionContextLabel": "INT · Reply 08"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Enoch Tarbuckle",
      "role": "Causeway Warden",
      "organisation": "Wrackholm Causeway Trust",
      "location": "The island end",
      "tileAccent": "amber",
      "portraitVariant": 5,
      "slotCost": 2,
      "bio": "Sixty-six. Thirty-one years with a flag. Uses about nine words a day and is careful where he puts them.",
      "openingLine": "Mind the weed.",
      "defaultPinReaction": "Nothing to add.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-11",
          "doc-16"
        ],
        "reaction": "My name’s on that. Nothing to add."
      },
      "questions": [
        {
          "id": "i02-q1",
          "prompt": "What did you do on Tuesday the 7th?",
          "response": "Went over for Nell’s birthday. Left it to the box. Shouldn’t have.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "INT · Q1 What did you do on Tuesday the 7th?"
        },
        {
          "id": "i02-q2",
          "prompt": "How often does the sea come over?",
          "response": "Twice. Then some days it’s started a third before bed.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "INT · Q2 How often does the sea come over?"
        },
        {
          "id": "i02-q3",
          "prompt": "What will you do in the new year?",
          "response": "Don’t know. Nobody’s asked.",
          "responsePinId": "i02-p03",
          "responseContextLabel": "INT · Q3 What will you do in the new year?"
        },
        {
          "id": "i02-q4",
          "prompt": "Do you get on with Ebbward?",
          "response": "It’s well made. She made it. Good loops.",
          "responsePinId": "i02-p04",
          "responseContextLabel": "INT · Q4 Do you get on with Ebbward?"
        }
      ],
      "pinReactions": [
        {
          "id": "i02-r1",
          "triggerPinIds": [
            "d10-p02",
            "d10-p03",
            "d10-p12",
            "d09-p02",
            "d09-p03",
            "d09-p04",
            "d09-p05",
            "d09-p06",
            "d09-p07",
            "d09-p08",
            "d09-p09",
            "d09-p10",
            "d09-p11",
            "d09-p12",
            "d09-p13",
            "d09-p14",
            "d09-p15",
            "d09-p16",
            "d09-p17"
          ],
          "reaction": "Those nights the box has it open and Miss has it shut. So I put it down. I was ashore on the Tuesday. That’s the one that got him. I’ve told nobody. It’d go hard with Hedda.",
          "reactionPinId": "i02-p05",
          "reactionContextLabel": "INT · Reply 01",
          "early": {
            "questionId": "i02-q1",
            "reaction": "I put it down. It goes down.",
            "reactionPinId": "i02-p06",
            "reactionContextLabel": "INT · First reply 01"
          }
        },
        {
          "id": "i02-r2",
          "triggerPinIds": [
            "d04-p62",
            "d04-p63",
            "d04-p64",
            "d04-p65",
            "d04-p66",
            "d04-p67",
            "d04-p68",
            "d04-p69",
            "d04-p70",
            "d04-p71",
            "d04-p72",
            "d04-p73",
            "d04-p74",
            "d04-p75",
            "d04-p76",
            "d04-p77",
            "d11-p17"
          ],
          "reaction": "Four nights this week. I’ll be there. I won’t be there in December.",
          "reactionPinId": "i02-p07",
          "reactionContextLabel": "INT · Reply 02"
        },
        {
          "id": "i02-r3",
          "triggerPinIds": [
            "d11-p11",
            "d04-p30",
            "d04-p31",
            "d04-p32",
            "d04-p33",
            "d09-p30",
            "d09-p31",
            "d09-p32",
            "d09-p33"
          ],
          "reaction": "Water’s never early on Sunday. Page is. That’s chapel.",
          "reactionPinId": "i02-p08",
          "reactionContextLabel": "INT · Reply 03"
        },
        {
          "id": "i02-r4",
          "triggerPinIds": [
            "d18-p07",
            "d18-p08",
            "d20-p08",
            "d11-p15"
          ],
          "reaction": "Sign said open. Sea said not. I stood there.",
          "reactionPinId": "i02-p09",
          "reactionContextLabel": "INT · Reply 04"
        },
        {
          "id": "i02-r5",
          "triggerPinIds": [
            "d05-p09",
            "d02-p10",
            "d08-p04"
          ],
          "reaction": "No wind that night. Nell had candles on the step.",
          "reactionPinId": "i02-p10",
          "reactionContextLabel": "INT · Reply 05"
        },
        {
          "id": "i02-r6",
          "triggerPinIds": [
            "d10-p16",
            "d19-p03"
          ],
          "reaction": "Jory. Shrimps.",
          "reactionPinId": "i02-p11",
          "reactionContextLabel": "INT · Reply 06"
        },
        {
          "id": "i02-r7",
          "triggerPinIds": [
            "d17-p42",
            "d17-p43",
            "d17-p44",
            "d17-p45",
            "d22-p04",
            "d16-p02",
            "d16-p03",
            "d16-p04",
            "d16-p05"
          ],
          "reaction": "My dad’s hut. Whose list?",
          "reactionPinId": "i02-p12",
          "reactionContextLabel": "INT · Reply 07"
        },
        {
          "id": "i02-r8",
          "triggerPinIds": [
            "d16-p46",
            "d16-p47",
            "d16-p48",
            "d16-p49"
          ],
          "reaction": "She kept that?",
          "reactionPinId": "i02-p13",
          "reactionContextLabel": "INT · Reply 08"
        },
        {
          "id": "i02-r9",
          "triggerPinIds": [
            "d16-p10",
            "d16-p11",
            "d16-p12",
            "d16-p13",
            "d15-p03",
            "d15-p06",
            "d15-p12"
          ],
          "reaction": "That board can’t say one point three. It starts at four point two. It’s sand below that.",
          "reactionPinId": "i02-p14",
          "reactionContextLabel": "INT · Reply 09"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Cicely Underhay",
      "role": "Clerk to the Trust",
      "organisation": "Wrackholm Causeway Trust",
      "location": "The Trust office, over the shop",
      "tileAccent": "mint",
      "portraitVariant": 2,
      "slotCost": 1,
      "bio": "Fifty-eight. Has never sent an unkind sentence, or a short one. Has a drawer for letters that she decided not to post.",
      "openingLine": "Oh, do come in, and please forgive the stairs, which I always feel are rather a lot to ask of somebody one has only just met.",
      "defaultPinReaction": "I am so sorry. I do not think that I can help with that, and I do wish that I could.",
      "ownWork": {
        "sourceOrPinIds": [
          "d05-p11",
          "d05-p12",
          "d05-p13",
          "doc-07",
          "doc-08",
          "doc-19"
        ],
        "reaction": "Oh, I am so sorry, that is my copy. I do not think that I can add anything to it."
      },
      "questions": [
        {
          "id": "i03-q1",
          "prompt": "What did you put on the signs on the 18th?",
          "response": "That the road would be open from 11:40, that until then the sea had it, and that we were sorry. I typed every word, and it said that it had been delivered in full. I was rather pleased with it. Enoch telephoned and was very short.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "INT · Q1 What did you put on the signs on the 18th?"
        },
        {
          "id": "i03-q2",
          "prompt": "Have you seen what the signs show?",
          "response": "I can see the shore one through the telescope, on a clear day, and it is beautiful, four whole lines. I have never been able to see ours. It faces the other way.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "INT · Q2 Have you seen what the signs show?"
        },
        {
          "id": "i03-q3",
          "prompt": "Why did you shut a dry road on the 19th?",
          "response": "For Mr Rook. We walk our people home. It was in the minutes and I typed the reason. I tried to put in a comma afterwards and the machine would not have it, and I dare say that is right.",
          "responsePinId": "i03-p03",
          "responseContextLabel": "INT · Q3 Why did you shut a dry road on the 19th?"
        },
        {
          "id": "i03-q4",
          "prompt": "What happened about the gate?",
          "response": "My cousin said that it squeaked. I said that it was company. We are both of us quite old enough to know better, and there is a new hinge about somewhere.",
          "responsePinId": "i03-p04",
          "responseContextLabel": "INT · Q4 What happened about the gate?"
        }
      ],
      "pinReactions": [
        {
          "id": "i03-r1",
          "triggerPinIds": [
            "d14-p10",
            "d14-p11",
            "d14-p12",
            "d14-p13",
            "d18-p07",
            "d19-p04"
          ],
          "reaction": "Sixteen letters? Including the spaces? “The road is open.” Oh. Oh, no. It stopped there. I told a coach full of people to drive into the sea, and I said it so nicely.",
          "reactionPinId": "i03-p05",
          "reactionContextLabel": "INT · Reply 01"
        },
        {
          "id": "i03-r2",
          "triggerPinIds": [
            "d20-p08",
            "d06-p09",
            "d02-p24"
          ],
          "reaction": "Any length, it says, and so I took them at their word. I did not know that I ought to be brief. Nobody has ever told me so without hurting my feelings.",
          "reactionPinId": "i03-p06",
          "reactionContextLabel": "INT · Reply 02"
        },
        {
          "id": "i03-r3",
          "triggerPinIds": [
            "d17-p42",
            "d17-p43",
            "d17-p44",
            "d17-p45",
            "d22-p04",
            "d06-p05",
            "d06-p14"
          ],
          "reaction": "The hut? But one cannot lend the hut. It is in the book that one cannot. I should have to write to Rotterdam, and I do not know what one says.",
          "reactionPinId": "i03-p07",
          "reactionContextLabel": "INT · Reply 03"
        },
        {
          "id": "i03-r4",
          "triggerPinIds": [
            "d20-p06",
            "d20-p07"
          ],
          "reaction": "That part works very nicely. One lady wrote STOP and then wrote to me to ask whether it had been rude.",
          "reactionPinId": "i03-p08",
          "reactionContextLabel": "INT · Reply 04"
        },
        {
          "id": "i03-r5",
          "triggerPinIds": [
            "d08-p06",
            "d10-p02",
            "d10-p03",
            "d10-p12",
            "d11-p08"
          ],
          "reaction": "By hand? He never said. He would not, to me. I am afraid that I should have replied.",
          "reactionPinId": "i03-p09",
          "reactionContextLabel": "INT · Reply 05"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Dr Ngozi Hartlebury",
      "role": "General Practitioner",
      "organisation": "Island and shore",
      "location": "Her car, at the shore end",
      "tileAccent": "coral",
      "portraitVariant": 1,
      "slotCost": 1,
      "bio": "Forty-seven. Two surgeries with a sea between them. Eats while walking and thinks while eating.",
      "openingLine": "Walk with me, I have eleven minutes and half a sandwich. Do you want the other half?",
      "defaultPinReaction": "Nothing to add to that. If it turns into a patient or a sandwich, call me.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-18"
        ],
        "reaction": "My diary. I write it between patients, so that is all there is."
      },
      "questions": [
        {
          "id": "i04-q1",
          "prompt": "What did the optician tell you?",
          "response": "That it all went off at once and left him sitting in the dark. He never put the receiver down. He was quite clear about that, he showed me with a banana. He says that I may tell anybody.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "INT · Q1 What did the optician tell you?"
        },
        {
          "id": "i04-q2",
          "prompt": "What did you see on the 18th?",
          "response": "A sign with four words on it and a road with the North Sea on it. The barrier was down. People will believe a sentence before they believe a pole.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "INT · Q2 What did you see on the 18th?"
        },
        {
          "id": "i04-q3",
          "prompt": "How do you plan your week?",
          "response": "Off Hard Times. Three or four days a fortnight I throw the plan away, because the shuttings slide round until there is one in the small hours, one at lunch and one at bedtime. You get used to it. You have to. Babies do not look at the page.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "INT · Q3 How do you plan your week?"
        }
      ],
      "pinReactions": [
        {
          "id": "i04-r1",
          "triggerPinIds": [
            "d12-p08",
            "d05-p06",
            "d18-p04"
          ],
          "reaction": "Rang off? He did not ring off. He was still holding it when they carried him down. He apologised for that.",
          "reactionPinId": "i04-p04",
          "reactionContextLabel": "INT · Reply 01"
        },
        {
          "id": "i04-r2",
          "triggerPinIds": [
            "d14-p26",
            "d14-p27",
            "d14-p28",
            "d14-p29",
            "d14-p14",
            "d14-p15",
            "d14-p16",
            "d14-p17",
            "d14-p18",
            "d14-p19",
            "d14-p20",
            "d14-p21",
            "d14-p22",
            "d14-p23",
            "d14-p24",
            "d14-p25"
          ],
          "reaction": "A heated seat on the same battery as the telephone. Well. I would rather have a cold patient that I can talk to.",
          "reactionPinId": "i04-p05",
          "reactionContextLabel": "INT · Reply 02"
        },
        {
          "id": "i04-r3",
          "triggerPinIds": [
            "d14-p10",
            "d14-p11",
            "d14-p12",
            "d14-p13",
            "d20-p08"
          ],
          "reaction": "So it ran out of sign. I wondered. She has never stopped at four words in her life.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "INT · Reply 03"
        },
        {
          "id": "i04-r4",
          "triggerPinIds": [
            "d13-p05",
            "d13-p03"
          ],
          "reaction": "So that is where they were. Visiting a dog. I waited at the station with a flask. I thought that he must have been swept somewhere.",
          "reactionPinId": "i04-p07",
          "reactionContextLabel": "INT · Reply 04"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Temperance Olumide",
      "role": "Night Call Handler",
      "organisation": "Owlwatch Answering",
      "location": "Coldharrow, by telephone",
      "tileAccent": "white",
      "portraitVariant": 6,
      "slotCost": 1,
      "bio": "Thirty-three. Answers lifts, alarms and one hut. Sings to people who are frightened. Lives forty miles from the sea and has never been.",
      "openingLine": "Hello, you’re through to Temperance. Are you safe where you are? Sorry. Habit.",
      "defaultPinReaction": "I’ve nothing to add to that, love. I only get the voices.",
      "questions": [
        {
          "id": "i05-q1",
          "prompt": "What was on your screen that night?",
          "response": "Hut telephone, then a line for the place. Unit 3, The Quay. I thought, that’s nice, a hut with a number. He said that he was in the hut and I said that I had him. I did think I had him.",
          "responsePinId": "i05-p01",
          "responseContextLabel": "INT · Q1 What was on your screen that night?"
        },
        {
          "id": "i05-q2",
          "prompt": "How did the call end?",
          "response": "In the middle of a line. People say goodbye, you know, even the frightened ones. He was a goodbye sort of man. The screen writes RANG OFF whenever a line closes. It hasn’t got another word for it.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "INT · Q2 How did the call end?"
        },
        {
          "id": "i05-q3",
          "prompt": "What are Mondays like?",
          "response": "I do the noon shift on a Monday, so I get Miss Auldwin. I know her by the way she breathes in before a clue. I’ve never had to ask her where she is. You wouldn’t, would you? She’s in the hut.",
          "responsePinId": "i05-p03",
          "responseContextLabel": "INT · Q3 What are Mondays like?"
        },
        {
          "id": "i05-q4",
          "prompt": "Have you ever seen the sea?",
          "response": "No. Miss Auldwin says that it’s like somebody coming upstairs in the dark who doesn’t want to wake you. I’ve thought about that a lot since the seventh.",
          "responsePinId": "i05-p04",
          "responseContextLabel": "INT · Q4 Have you ever seen the sea?"
        }
      ],
      "pinReactions": [
        {
          "id": "i05-r1",
          "triggerPinIds": [
            "d13-p05",
            "d13-p03",
            "d13-p06",
            "d21-p38",
            "d21-p39",
            "d21-p40",
            "d21-p41",
            "d02-p01"
          ],
          "reaction": "That’s what I read out to them. Off the screen. So he’s sat in the sea, and I’ve sent them to a shed. Who typed that in? I’d have asked him. I’d only have had to ask him.",
          "reactionPinId": "i05-p05",
          "reactionContextLabel": "INT · Reply 01"
        },
        {
          "id": "i05-r2",
          "triggerPinIds": [
            "d12-p11"
          ],
          "reaction": "Small house with no address. I got it straight away. I was that pleased with myself. Oh.",
          "reactionPinId": "i05-p06",
          "reactionContextLabel": "INT · Reply 02"
        },
        {
          "id": "i05-r3",
          "triggerPinIds": [
            "d14-p26",
            "d14-p27",
            "d14-p28",
            "d14-p29",
            "d14-p14",
            "d14-p15",
            "d14-p16",
            "d14-p17",
            "d14-p18",
            "d14-p19",
            "d14-p20",
            "d14-p21",
            "d14-p22",
            "d14-p23",
            "d14-p24",
            "d14-p25"
          ],
          "reaction": "It just ran down? While I was singing? I kept him on, you know. I thought it was the kind thing. I never knew that it was costing him.",
          "reactionPinId": "i05-p07",
          "reactionContextLabel": "INT · Reply 03"
        },
        {
          "id": "i05-r4",
          "triggerPinIds": [
            "d05-p06",
            "d18-p04"
          ],
          "reaction": "He carried on with the verse? So did I.",
          "reactionPinId": "i05-p08",
          "reactionContextLabel": "INT · Reply 04"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Hedda Brammall",
      "role": "Field Engineer",
      "organisation": "Hurdlestone Crossings Ltd",
      "location": "The warden’s kitchen, stopped over",
      "tileAccent": "mint",
      "portraitVariant": 3,
      "slotCost": 2,
      "bio": "Thirty-six. Built Ebbward in a shed with a dog in it. Lodges with the warden when the tide keeps her, and has not told him everything.",
      "openingLine": "Shift the herring and sit down. I’ve been up since the first road. What’s broken?",
      "defaultPinReaction": "Nothing to add to that one. If it had a bolt in it I’d find something.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-04",
          "doc-14",
          "doc-16"
        ],
        "reaction": "My name’s on that. It’s tight enough. I’ll leave it."
      },
      "questions": [
        {
          "id": "i06-q1",
          "prompt": "Where is the level measured?",
          "response": "On the drawing, at the hut. I didn’t do the drawing. If you’ve something in your hand, put it on the table and I’ll tell you what it is. I’d sooner that than be asked round corners.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "INT · Q1 Where is the level measured?"
        },
        {
          "id": "i06-q2",
          "prompt": "How did you build the tide table?",
          "response": "I asked everybody. Chair, clerk, the lad who drives the baker’s van. Twice a day, they all said, the road’s there twice a day. So that’s what I built. It’s never once complained.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "INT · Q2 How did you build the tide table?"
        },
        {
          "id": "i06-q3",
          "prompt": "What does Mr Tarbuckle make of it?",
          "response": "He puts the barrier down himself, some nights. I’ve seen the lines. I thought that he just wanted to do it, and I thought, let him. I’ve not said. He retires because of me, more or less, and he gives me the good chair.",
          "responsePinId": "i06-p03",
          "responseContextLabel": "INT · Q3 What does Mr Tarbuckle make of it?"
        },
        {
          "id": "i06-q4",
          "prompt": "How did you test the hut telephone?",
          "response": "Same way every time. Noon, somebody stood up in the hut, lift it, say hello, put it down. A minute and a half. It’s on the sheet.",
          "responsePinId": "i06-p04",
          "responseContextLabel": "INT · Q4 How did you test the hut telephone?"
        },
        {
          "id": "i06-q5",
          "prompt": "Why are the two signs different?",
          "response": "Money. Shore side gets the strangers, so shore side got the big one. The island reads its own weather.",
          "responsePinId": "i06-p05",
          "responseContextLabel": "INT · Q5 Why are the two signs different?"
        },
        {
          "id": "i06-q6",
          "prompt": "What does the table do on the 1st of January?",
          "response": "It stops on the 31st. I’ve loaded all there is to load. I asked Lysander what comes after, and he said the partner would see to it. I said, does the partner know?",
          "responsePinId": "i06-p06",
          "responseContextLabel": "INT · Q6 What does the table do on the 1st of January?"
        }
      ],
      "pinReactions": [
        {
          "id": "i06-r1",
          "triggerPinIds": [
            "d15-p03",
            "d15-p06",
            "d15-p12",
            "d15-p02",
            "d15-p07",
            "d15-p09",
            "d15-p10",
            "d15-p11",
            "d15-p13",
            "d15-p14",
            "d15-p05",
            "d15-p08",
            "d21-p14",
            "d21-p15",
            "d21-p16",
            "d21-p17"
          ],
          "reaction": "It’s Staithmouth’s. It’s the harbour’s own gauge, and we take a copy. Lysander said that it’s all the same sea. Same height, yes. I never sat down and looked at when.",
          "reactionPinId": "i06-p07",
          "reactionContextLabel": "INT · Reply 01",
          "early": {
            "questionId": "i06-q1",
            "reaction": "That’s a good instrument. Radar. It’s never been a centimetre out, and they had a man check it in June. I’ll not have a word said about it.",
            "reactionPinId": "i06-p08",
            "reactionContextLabel": "INT · First reply 01"
          }
        },
        {
          "id": "i06-r2",
          "triggerPinIds": [
            "d16-p10",
            "d16-p11",
            "d16-p12",
            "d16-p13",
            "d17-p02",
            "d17-p03",
            "d17-p04",
            "d17-p05",
            "d17-p06",
            "d17-p07",
            "d17-p08",
            "d17-p09",
            "d17-p10",
            "d17-p11",
            "d17-p12",
            "d17-p13",
            "d17-p14",
            "d17-p15",
            "d17-p16",
            "d17-p17",
            "d17-p18",
            "d17-p19",
            "d17-p20",
            "d17-p21",
            "d17-p22",
            "d17-p23",
            "d17-p24",
            "d17-p25",
            "d17-p26",
            "d17-p27",
            "d17-p28",
            "d17-p29",
            "d17-p30",
            "d17-p31",
            "d17-p32",
            "d17-p33",
            "d17-p34",
            "d17-p35",
            "d17-p36",
            "d17-p37",
            "d17-p38",
            "d17-p39",
            "d17-p40",
            "d17-p41",
            "d03-p08",
            "d02-p09"
          ],
          "reaction": "You’ll not find a gauge at the hut. I had a bracket drawn for one, in September. It was that or the wages.",
          "reactionPinId": "i06-p09",
          "reactionContextLabel": "INT · Reply 02"
        },
        {
          "id": "i06-r3",
          "triggerPinIds": [
            "d09-p10",
            "d09-p11",
            "d09-p12",
            "d09-p13",
            "d09-p02",
            "d09-p03",
            "d09-p04",
            "d09-p05",
            "d09-p06",
            "d09-p07",
            "d09-p08",
            "d09-p09",
            "d09-p14",
            "d09-p15",
            "d09-p16",
            "d09-p17",
            "d16-p46",
            "d16-p47",
            "d16-p48",
            "d16-p49"
          ],
          "reaction": "Three. On one day. But it’s twice a. Hang on. It moves, doesn’t it, it’s later every day, so there’s bits of. Oh, I’ve built him a box with no lid. Where does the third one go? It doesn’t go anywhere.",
          "reactionPinId": "i06-p10",
          "reactionContextLabel": "INT · Reply 03"
        },
        {
          "id": "i06-r4",
          "triggerPinIds": [
            "d14-p26",
            "d14-p27",
            "d14-p28",
            "d14-p29",
            "d14-p14",
            "d14-p15",
            "d14-p16",
            "d14-p17",
            "d14-p18",
            "d14-p19",
            "d14-p20",
            "d14-p21",
            "d14-p22",
            "d14-p23",
            "d14-p24",
            "d14-p25",
            "d12-p08",
            "d05-p06"
          ],
          "reaction": "It’s a good little battery for a telephone. I sized it for that. Then there was to be a lamp, and the seat was Lysander’s idea, so that it’d be nice. I never went back and did the sum again.",
          "reactionPinId": "i06-p11",
          "reactionContextLabel": "INT · Reply 04",
          "early": {
            "questionId": "i06-q4",
            "reaction": "It’s a good little battery. The panel keeps it full, and it’s passed every test. I’ve the sheet somewhere, if the herring’s not on it.",
            "reactionPinId": "i06-p12",
            "reactionContextLabel": "INT · First reply 04"
          }
        },
        {
          "id": "i06-r5",
          "triggerPinIds": [
            "d14-p10",
            "d14-p11",
            "d14-p12",
            "d14-p13",
            "d20-p08",
            "d18-p07"
          ],
          "reaction": "Sixteen, that one. It’s all I could get past the money. It says it’s got the message, and it has. It just hasn’t anywhere to put it.",
          "reactionPinId": "i06-p13",
          "reactionContextLabel": "INT · Reply 05",
          "early": {
            "questionId": "i06-q5",
            "reaction": "That sign’s never dropped a message yet. Look at the log. Delivered, delivered, delivered.",
            "reactionPinId": "i06-p14",
            "reactionContextLabel": "INT · First reply 05"
          }
        },
        {
          "id": "i06-r6",
          "triggerPinIds": [
            "d21-p18",
            "d21-p19",
            "d21-p20",
            "d21-p21",
            "d04-p30",
            "d04-p31",
            "d04-p32",
            "d04-p33",
            "d04-p58",
            "d04-p59",
            "d04-p60",
            "d04-p61"
          ],
          "reaction": "It’s the best table there is. I only meant it for the trial. I did ask him to write to her.",
          "reactionPinId": "i06-p15",
          "reactionContextLabel": "INT · Reply 06"
        },
        {
          "id": "i06-r7",
          "triggerPinIds": [
            "d21-p38",
            "d21-p39",
            "d21-p40",
            "d21-p41",
            "d12-p05"
          ],
          "reaction": "The form wouldn’t go without a postcode, and what’s the postcode of the sea? I was sat in the van in the rain. I never thought that anybody would read it back to anybody.",
          "reactionPinId": "i06-p16",
          "reactionContextLabel": "INT · Reply 07"
        },
        {
          "id": "i06-r8",
          "triggerPinIds": [
            "d10-p02",
            "d10-p03",
            "d10-p12"
          ],
          "reaction": "That’s him with his key. You ask him why. He’ll tell you if you ask him straight, and nobody does.",
          "reactionPinId": "i06-p17",
          "reactionContextLabel": "INT · Reply 08"
        },
        {
          "id": "i06-r9",
          "triggerPinIds": [
            "d17-p42",
            "d17-p43",
            "d17-p44",
            "d17-p45"
          ],
          "reaction": "That’s not equipment. That’s the hut. I sleep better knowing that hut’s there. Does Enoch know?",
          "reactionPinId": "i06-p18",
          "reactionContextLabel": "INT · Reply 09"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Lysander Lanyon",
      "role": "Founder",
      "organisation": "Hurdlestone Crossings Ltd",
      "location": "Unit 3, The Quay, Staithmouth",
      "tileAccent": "coral",
      "portraitVariant": 2,
      "slotCost": 2,
      "bio": "Fifty-four. Sold his boat last year and does not say why. Charming about concrete and vague about money.",
      "openingLine": "Come in, come in. Don’t mind her, she only looks like that. Do you know what you are standing on? C40, with a brushed finish.",
      "defaultPinReaction": "Ah. Now that I should have to look up. Shall I ask Olga?",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "doc-03",
          "d05-p08",
          "d05-p09",
          "d05-p10",
          "doc-06"
        ],
        "reaction": "Ah. Now that one is mine. I should only spoil it by adding to it."
      },
      "questions": [
        {
          "id": "i07-q1",
          "prompt": "Who owns the equipment?",
          "response": "It’s leased, everybody leases. A very decent firm in Rotterdam. They bought it from us and we rent it back, and in the meantime there are eleven people with a payslip.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "INT · Q1 Who owns the equipment?"
        },
        {
          "id": "i07-q2",
          "prompt": "How did the lease come about?",
          "response": "They wanted a list and a photograph of everything on it. Hedda’s boxes do not photograph. The hut does. The telephone was going to live in there, so I put down what it lived in. One has to describe the housing.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "INT · Q2 How did the lease come about?"
        },
        {
          "id": "i07-q3",
          "prompt": "What happened on the 7th?",
          "response": "An onshore wind. It heaps the water up. And then the level put the barrier down, which is the whole beauty of having two safeguards.",
          "responsePinId": "i07-p03",
          "responseContextLabel": "INT · Q3 What happened on the 7th?"
        },
        {
          "id": "i07-q4",
          "prompt": "How is business?",
          "response": "Oh, we float. One is always about to be paid by somebody. Do sit down, that chair is quite sound.",
          "responsePinId": "i07-p04",
          "responseContextLabel": "INT · Q4 How is business?"
        }
      ],
      "pinReactions": [
        {
          "id": "i07-r1",
          "triggerPinIds": [
            "d17-p42",
            "d17-p43",
            "d17-p44",
            "d17-p45",
            "d17-p01",
            "d06-p05",
            "d06-p14"
          ],
          "reaction": "I needed eighty thousand. We had forty. The man said, what else is there at the site, and I looked at the photograph. I never thought of anybody coming with a lorry. I was thinking about the thirtieth. It was paid this month, just.",
          "reactionPinId": "i07-p05",
          "reactionContextLabel": "INT · Reply 01",
          "early": {
            "questionId": "i07-q1",
            "reaction": "It’s a financing matter. Do you know much about concrete? Most people don’t, and it’s a great pity.",
            "reactionPinId": "i07-p06",
            "reactionContextLabel": "INT · First reply 01"
          }
        },
        {
          "id": "i07-r2",
          "triggerPinIds": [
            "d22-p04",
            "d16-p02",
            "d16-p03",
            "d16-p04",
            "d16-p05",
            "d22-p06"
          ],
          "reaction": "They built it themselves? I thought that it had simply always been there. One does, with sheds.",
          "reactionPinId": "i07-p07",
          "reactionContextLabel": "INT · Reply 02"
        },
        {
          "id": "i07-r3",
          "triggerPinIds": [
            "d21-p14",
            "d21-p15",
            "d21-p16",
            "d21-p17",
            "d15-p03",
            "d15-p06",
            "d15-p12",
            "d15-p02",
            "d15-p07",
            "d15-p09",
            "d15-p10",
            "d15-p11",
            "d15-p13",
            "d15-p14"
          ],
          "reaction": "It is the same sea. I looked out of the window at one end, and I looked out of the window at the other.",
          "reactionPinId": "i07-p08",
          "reactionContextLabel": "INT · Reply 03"
        },
        {
          "id": "i07-r4",
          "triggerPinIds": [
            "d21-p18",
            "d21-p19",
            "d21-p20",
            "d21-p21",
            "d09-p01",
            "d06-p12"
          ],
          "reaction": "We do have a partner. She doesn’t know it yet. I wrote to her in the spring, and she sent my letter back with the spelling put right.",
          "reactionPinId": "i07-p09",
          "reactionContextLabel": "INT · Reply 04"
        },
        {
          "id": "i07-r5",
          "triggerPinIds": [
            "d13-p04",
            "d08-p04",
            "i02-p10"
          ],
          "reaction": "Off the land? Light? Then I don’t know. I had rather hoped that it was the wind.",
          "reactionPinId": "i07-p10",
          "reactionContextLabel": "INT · Reply 05"
        },
        {
          "id": "i07-r6",
          "triggerPinIds": [
            "d23-p14",
            "d23-p15",
            "d23-p16",
            "d23-p17"
          ],
          "reaction": "Ours is Crossings. They are Parking. We get their post, and once we got a man with a dented bonnet.",
          "reactionPinId": "i07-p11",
          "reactionContextLabel": "INT · Reply 06"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "A newspaper says that Hurdlestone must pay £22,000 for barriers that fell on cars."
      },
      {
        "id": "c-02",
        "text": "The answering centre says that the caller rang off at 23:31 on 7 November."
      },
      {
        "id": "c-03",
        "text": "The answering centre says that the Monday calls from the hut were no emergency."
      },
      {
        "id": "c-04",
        "text": "The barrier log says that something crossed the shut road on the evening of 17 November."
      },
      {
        "id": "c-05",
        "text": "The barrier log says that the clerk shut the road on the afternoon of 19 November."
      },
      {
        "id": "c-06",
        "text": "The supplier says that a barrier will not come down on a vehicle."
      },
      {
        "id": "c-07",
        "text": "The supplier says that a live level at the refuge hut shuts the road if the table is wrong."
      },
      {
        "id": "c-08",
        "text": "The supplier says that a visitor’s number is deleted seven days after the last crossing."
      },
      {
        "id": "c-09",
        "text": "The supplier says that its lease covers what it brought to the island and nothing else."
      },
      {
        "id": "c-10",
        "text": "The supplier says that its tide times come from an established tidal data partner."
      },
      {
        "id": "c-11",
        "text": "The supplier says that no line in the barrier log can be altered."
      },
      {
        "id": "c-12",
        "text": "The supplier says that one person can work a barrier by hand in four minutes."
      },
      {
        "id": "c-13",
        "text": "The supplier says that the barriers and signs shut the road for every tide."
      },
      {
        "id": "c-14",
        "text": "The supplier says that the hut telephone works for as long as anybody is kept there."
      },
      {
        "id": "c-15",
        "text": "The supplier says that the Trust can leave on 60 days’ notice at no charge."
      },
      {
        "id": "c-16",
        "text": "The supplier says that the wind brought the sea in early on 7 November."
      },
      {
        "id": "c-17",
        "text": "The supplier says that whatever the clerk types is shown in full at both ends."
      },
      {
        "id": "c-18",
        "text": "The supplier says that whoever answers the hut telephone can see where it is."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "The barrier came down on a vehicle that was leaving the Hard."
      },
      {
        "id": "e-02",
        "text": "The barrier refused to come down on metal every time that it was tried."
      },
      {
        "id": "e-03",
        "text": "The call ended when the battery ran out, with hours of the tide still to come."
      },
      {
        "id": "e-04",
        "text": "The call ended when the caller put the receiver down."
      },
      {
        "id": "e-05",
        "text": "The call ended when the handler took another call."
      },
      {
        "id": "e-06",
        "text": "The clerk changed a line in the barrier log after the funeral."
      },
      {
        "id": "e-07",
        "text": "The clerk tried to change a line in the barrier log and was refused."
      },
      {
        "id": "e-08",
        "text": "The evening shutting of 7 November was in the table, and the driver set out too late."
      },
      {
        "id": "e-09",
        "text": "The evening shutting of 7 November was in the table, and the sea came before its time."
      },
      {
        "id": "e-10",
        "text": "The evening shutting of 7 November was missing from the table, and no other day is affected."
      },
      {
        "id": "e-11",
        "text": "The evening shutting of 7 November was missing from the table, and other days lose one in the same way."
      },
      {
        "id": "e-12",
        "text": "The hand crank raised a barrier in four minutes with the power off."
      },
      {
        "id": "e-13",
        "text": "The hand crank was too heavy for one person."
      },
      {
        "id": "e-14",
        "text": "The island sign showed the first part of the message and dropped the rest."
      },
      {
        "id": "e-15",
        "text": "The island sign showed the message of the day before."
      },
      {
        "id": "e-16",
        "text": "The island sign showed the whole message, and the coach driver misread it."
      },
      {
        "id": "e-17",
        "text": "The lease lists only things that the supplier fitted."
      },
      {
        "id": "e-18",
        "text": "The lease lists the hut that the islanders built."
      },
      {
        "id": "e-19",
        "text": "The lease lists the road itself, from one barrier to the other."
      },
      {
        "id": "e-20",
        "text": "The level shown comes from another place, where the tide is earlier."
      },
      {
        "id": "e-21",
        "text": "The level shown comes from another place, where the tide is later."
      },
      {
        "id": "e-22",
        "text": "The level shown comes from the hut, and it reads too low."
      },
      {
        "id": "e-23",
        "text": "The level shown comes from the hut, and it takes too long to arrive."
      },
      {
        "id": "e-24",
        "text": "The Monday calls were made by somebody who had no business in the hut."
      },
      {
        "id": "e-25",
        "text": "The Monday calls were made by the person appointed to test the telephone."
      },
      {
        "id": "e-26",
        "text": "The parking fine belongs to a different company with a similar name."
      },
      {
        "id": "e-27",
        "text": "The parking fine belongs to the supplier under an earlier name."
      },
      {
        "id": "e-28",
        "text": "The place on the handler’s screen was blank, and the handler guessed."
      },
      {
        "id": "e-29",
        "text": "The place on the handler’s screen was the refuge hut, and the boat went to the wrong one."
      },
      {
        "id": "e-30",
        "text": "The place on the handler’s screen was the supplier’s own address, and the boat was sent there."
      },
      {
        "id": "e-31",
        "text": "The road was shut without a tide by agreement, for a funeral."
      },
      {
        "id": "e-32",
        "text": "The road was shut without a tide by mistake, and the reason was typed afterwards."
      },
      {
        "id": "e-33",
        "text": "The tide times are copied from an islander’s own page, and she has agreed to keep it going."
      },
      {
        "id": "e-34",
        "text": "The tide times are copied from an islander’s own page, and she is about to stop keeping it."
      },
      {
        "id": "e-35",
        "text": "The tide times are worked out by the harbour office, and they are ten minutes wrong on Sundays."
      },
      {
        "id": "e-36",
        "text": "The tide times are worked out by the supplier, and they agree with an islander’s page."
      },
      {
        "id": "e-37",
        "text": "Visitors’ numbers were deleted after a week, as promised."
      },
      {
        "id": "e-38",
        "text": "Visitors’ numbers were still being sent texts after they had asked to stop."
      },
      {
        "id": "e-39",
        "text": "What crossed on 17 November was a boat, with water to spare."
      },
      {
        "id": "e-40",
        "text": "What crossed on 17 November was a car, and nobody reported it."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A barrier could come down on a car that is trying to get off."
      },
      {
        "id": "m-02",
        "text": "A mourner or an ambulance could be kept waiting on a dry road."
      },
      {
        "id": "m-03",
        "text": "A warning could reach people as its opposite."
      },
      {
        "id": "m-04",
        "text": "An honest record could be altered after an accident."
      },
      {
        "id": "m-05",
        "text": "Drivers could meet the sea on a road that they had been told was open."
      },
      {
        "id": "m-06",
        "text": "Ebbward could go into the new year with no times to work from."
      },
      {
        "id": "m-07",
        "text": "Emergency lines could be tied up by people with nothing the matter."
      },
      {
        "id": "m-08",
        "text": "Nobody could move the barriers in a power cut."
      },
      {
        "id": "m-09",
        "text": "Rescuers could search in the wrong place while the water rises."
      },
      {
        "id": "m-10",
        "text": "Somebody could be cut off from all help in the dark, with the tide still in."
      },
      {
        "id": "m-11",
        "text": "Telephone numbers of visitors could be kept for longer than they agreed to."
      },
      {
        "id": "m-12",
        "text": "The boats could strike a barrier in the dark."
      },
      {
        "id": "m-13",
        "text": "The island could be filmed going about its business."
      },
      {
        "id": "m-14",
        "text": "The island could face a claim on its only refuge if the supplier missed a payment."
      },
      {
        "id": "m-15",
        "text": "The second safeguard could act only after the road is already under water."
      },
      {
        "id": "m-16",
        "text": "The Trust could be charged for leaving."
      },
      {
        "id": "m-17",
        "text": "The Trust could be doing business with a company that has already hurt people."
      },
      {
        "id": "m-18",
        "text": "The warden could be blamed for shutting a road that was safe."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Before Friday 15 December, a gauge is fixed to the north leg of the refuge hut, and its readings match the painted board at three high waters."
    },
    {
      "id": "k-02",
      "text": "Before Friday 15 December, the hut telephone is rung in the dark with the lamp and the seat on, and is still working after five hours."
    },
    {
      "id": "k-03",
      "text": "Before signature, Korhaven and Hurdlestone strike the hut off the Lease Schedule in writing, and the contract’s meaning of “Equipment” says so."
    },
    {
      "id": "k-04",
      "text": "Before the hut telephone is relied on, a stranger rings from it, says nothing about where they are, and the rescue boat is told the right place."
    },
    {
      "id": "k-05",
      "text": "Before the warden gives up his key, the table is rebuilt to hold every shutting that touches a day, and is proved against Miss Auldwin’s page for the nights of 4 to 7 December."
    },
    {
      "id": "k-06",
      "text": "Every barrier is tested each month with a loaded vehicle, by an independent engineer, to show that it will not come down on a car."
    },
    {
      "id": "k-07",
      "text": "Hurdlestone supplies accurate and reliable tide data at all times."
    },
    {
      "id": "k-08",
      "text": "The live level is read twice a minute in place of once, starting on the day of signature."
    }
  ],
  "midweek": {
    "kind": "departure",
    "personId": "person-01",
    "email": {
      "subject": "Miss Auldwin will be away from Thursday",
      "body": [
        "A diary note. Miss Auldwin crosses on Thursday by the morning road and will be on the mainland until next week. It has been arranged for some time.",
        "She can still be booked until the end of Wednesday. If you had not planned to see her, nothing changes. She would like it known that she prefers to be asked one question at a time."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
