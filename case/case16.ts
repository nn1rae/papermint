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
    ],
    "finalDayLabels": ["09:00 MORNING", "13:00 AFTERNOON", "16:30 LAMPS LIT"]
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
        "text": "Sunday 5 November 00:00 to Monday 20 November 09:00, GMT. The two barriers move as a pair. Movements made by the table, and ordinary crossings on an open road, are left out, except for some on 7, 8 and 18 November."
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
      "subtitle": "Three ordinary ones and one other",
      "categoryLabel": "CALL RECORD",
      "date": "20 Nov 2028",
      "author": "Owlwatch Answering",
      "systemName": "Owlwatch call desk, Coldharrow",
      "sourceHeading": "From",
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
      "sourceHeading": "Device",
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
      "sourceHeading": "From",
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
      "look": { "skin": 1, "hair": "bun", "tone": "white", "top": "cardigan", "colour": "blue", "specs": "half", "extra": "pencil", "lines": true },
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
          "triggerPinIds": ["d19-p04"],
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
      "look": { "skin": 2, "hair": "crop", "tone": "grey", "top": "jumper", "colour": "navy", "hat": "beanie", "beard": "full", "lines": true },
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
            "d09-p17",
            "d04-p02",
            "d04-p06",
            "d04-p10",
            "d04-p14"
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
            "d11-p17",
            "d09-p62",
            "d09-p66",
            "d09-p70",
            "d09-p74"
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
            "d09-p33",
            "d19-p06",
            "d04-p58",
            "d09-p58"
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
            "d08-p04",
            "d23-p02",
            "d05-p04"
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
          "reaction": "That board can’t show low water. It starts at four point two. It’s sand below that.",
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
      "look": { "skin": 1, "hair": "bob", "tone": "blond", "top": "cardigan", "colour": "mint", "specs": "round", "extra": "pearls", "lines": true },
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
            "d02-p24",
            "d20-p10"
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
          "triggerPinIds": ["d10-p02", "d10-p03", "d10-p12", "d11-p08", "d11-p05", "d11-p06"],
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
      "look": { "skin": 6, "hair": "curls", "tone": "black", "top": "coat", "colour": "green", "specs": "square" },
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
            "d20-p08",
            "d19-p04"
          ],
          "reaction": "So it ran out of sign. I wondered. She has never stopped at four words in her life.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "INT · Reply 03"
        },
        {
          "id": "i04-r4",
          "triggerPinIds": [
            "d13-p05"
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
      "look": { "skin": 5, "hair": "plait", "tone": "black", "top": "cardigan", "colour": "mustard", "extra": "headset" },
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
      "look": { "skin": 1, "hair": "crop", "tone": "blond", "top": "overalls", "colour": "red" },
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
            "d21-p17",
            "d15-p04"
          ],
          "reaction": "It’s Staithmouth’s. It’s the harbour’s own gauge, and we take a copy. Lysander said that it’s all the same sea.",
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
            "d16-p49",
            "d09-p62",
            "d09-p66",
            "d09-p70",
            "d09-p74"
          ],
          "reaction": "Three. On one day. But it’s twice a. Hang on.",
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
          "reaction": "It’s a good little battery for a telephone. I sized it for that. Then there was to be a lamp, and the seat was Lysander’s idea, so that it’d be nice.",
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
            "d18-p07",
            "d19-p04"
          ],
          "reaction": "Sixteen, that one. It’s all I could get past the money.",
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
            "d04-p61",
            "d04-p02"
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
            "d12-p05",
            "d12-p06"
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
      "look": { "skin": 2, "hair": "waves", "tone": "grey", "top": "blazer", "colour": "blue", "beard": "stubble", "lines": true },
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
            "d22-p06",
            "d22-p03"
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
            "d15-p14",
            "d15-p04",
            "d15-p05",
            "d15-p08"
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
            "d06-p12",
            "d23-p18"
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
            "i02-p10",
            "d23-p02",
            "d05-p04"
          ],
          "reaction": "No wind to speak of? Then I don’t know. I had rather hoped that it was the wind.",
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
