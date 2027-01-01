import type { CaseDefinition } from '../src/engine/types';

export const CASE_05: CaseDefinition = {
  "id": "skarrow-nightfold-2026",
  "title": "The Clock in Magazine C",
  "clientOrganisation": "Skarrow Museums Trust",
  "clientSector": "Museum and reserve collection",
  "supplierName": "Gloamwright Systems Ltd",
  "proposedService": "Nightfold: two autonomous patrol robots, room sensors and a remote monitoring room, to replace the night watch at the Skarrow Ness store",
  "dataHeldSummary": "741 stored objects and two loans, 14 days of video, door and room records, and the duty tags of two night guards",
  "contractValueSummary": "£84,000 a year for three years (£252,000)",
  "decisionDeadlineSummary": "Tuesday 1 December 2026, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "At the end of a tidal causeway, in a depot built for sea mines, a museum keeps the things it cannot show. Two people sit up with them. A supplier would like to send the people home and leave the robots on. The trial went well, by its own account. Then a clock that had stood still since 1974 was heard ticking behind a locked steel door.",
  "managerName": "Rosalind Umfrett",
  "managerRole": "Head of Collections Care",
  "schedule": {
    "days": [
      "WEDNESDAY",
      "THURSDAY",
      "FRIDAY",
      "MONDAY",
      "TUESDAY"
    ],
    "slotsPerDay": 3,
    "slotLabels": [
      "09:30 MORNING",
      "13:00 AFTERNOON",
      "16:00 DUSK"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "Skarrow Ness",
      "kindLabel": "RESERVE STORE · NORTH SEA COAST",
      "city": "Skarrow, Northumberland",
      "summary": "Three brick magazines, one corridor and a mess room, 1.1 km out along a tidal causeway.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Harbour Street",
      "kindLabel": "CLIENT OFFICES · MAINLAND",
      "city": "Skarrow, Northumberland",
      "summary": "Museum, workshop and offices. The roof leaks.",
      "tileAccent": "amber"
    },
    {
      "id": "place-03",
      "name": "The Remote Room",
      "kindLabel": "SUPPLIER · SWINDON",
      "city": "Swindon, Wiltshire",
      "summary": "Two desks, one wall of screens and a vending machine.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-04",
      "name": "Causeway Barrier",
      "kindLabel": "KEYHOLDER POINT · MAINLAND",
      "city": "Skarrow, Northumberland",
      "summary": "A red and white pole, a tide table in a frame and nowhere to sit.",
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
    "doc-08",
    "doc-10"
  ],
  "documents": [
    {
      "kind": "brief",
      "id": "doc-01",
      "code": "MEMO-01",
      "title": "Review Instruction: Night Watch at Skarrow Ness",
      "subtitle": "What I need from you by Tuesday",
      "categoryLabel": "INTERNAL MEMO",
      "date": "25 Nov 2026",
      "author": "Rosalind Umfrett",
      "fromRole": "Rosalind Umfrett, Head of Collections Care",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "text": "Gloamwright Systems Ltd, Swindon",
            "contextLabel": "Memo · Supplier"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "text": "Nightfold: two patrol robots, room sensors and a remote monitoring room, in place of the night watch",
            "contextLabel": "Memo · Service"
          }
        },
        {
          "label": "Trial",
          "valuePin": {
            "pinId": "d01-p03",
            "text": "42 nights, from the evening of Monday 5 October to the evening of Sunday 15 November 2026. Both night guards stayed on duty throughout.",
            "contextLabel": "Memo · Trial dates"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "text": "Loans Committee, Tuesday 1 December 2026, 17:00",
            "contextLabel": "Memo · Decision date"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "text": "Skarrow Ness is a naval mine depot of 1938 at the end of a tidal causeway. We keep in it everything we own and cannot show. It has thick walls, one road and no neighbours, and for eleven years two people have sat up with it at night: Dilys Garrowby and Tobiah Wrenshaw. The proposal is that from 1 February 2027 nobody does.",
          "contextLabel": "Memo · First paragraph"
        },
        {
          "pinId": "d01-p06",
          "text": "The trial papers are good and the Director of Operations likes them. The union does not. The lender of the Marrable clock has begun writing in fountain pen.",
          "contextLabel": "Memo · Second paragraph"
        },
        {
          "pinId": "d01-p07",
          "text": "You will hear about the clock whether you ask or not. On the morning of 6 November a regulator clock that had been standing still in Magazine C was found going. The room had been locked all night. Two people have since told me who did it, and they named different people. I would like an answer that does not need a ghost or a dismissal.",
          "contextLabel": "Memo · Third paragraph"
        },
        {
          "pinId": "d01-p08",
          "text": "The committee has one proposal in front of it: robots in, guards out, three years. It can say yes, or no, or yes with conditions. It has no power to approve a different contract or a different sum, and the supplier’s price holds only if both guard posts end. Read the supplier’s answers against what the place itself recorded. Tell me what is wrong, and tell me just as clearly what only looks wrong.",
          "contextLabel": "Memo · Fourth paragraph"
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-02",
      "code": "SAQ-02",
      "title": "Supplier Assurance Questionnaire: Nightfold",
      "subtitle": "Completed by Gloamwright Systems Ltd after the trial",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "19 Nov 2026",
      "author": "Caspian Hollowgate",
      "respondentOrg": "Gloamwright Systems Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "text": "I have read these answers and they are true to the best of my knowledge. Caspian Hollowgate, Founder and Chief Executive, 19 November 2026.",
        "contextLabel": "SAQ · Declaration"
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "ROB-01",
          "domain": "Robots and objects",
          "questionPin": {
            "pinId": "d02-p02",
            "text": "Has a robot touched any object, case or shelf during the trial?",
            "contextLabel": "SAQ · ROB-01 question"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "text": "No. In 42 nights neither robot touched an object, a case or a shelf. The contact count is zero.",
            "contextLabel": "SAQ · ROB-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "text": "NF-1 patrols the corridor and Magazines A and B. NF-2 stays inside Magazine C, so that the door can remain sealed.",
            "contextLabel": "SAQ · ROB-01 notes"
          }
        },
        {
          "rowId": "r-02",
          "refCode": "ROB-02",
          "domain": "Robots and objects",
          "questionPin": {
            "pinId": "d02-p05",
            "text": "How would we know if an object went missing overnight?",
            "contextLabel": "SAQ · ROB-02 question"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "text": "Each patrol confirms that every object is in its place. A missing object raises an alert before the patrol ends.",
            "contextLabel": "SAQ · ROB-02 response"
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "text": "Magazine C only for now. A and B would follow in the spring.",
            "contextLabel": "SAQ · ROB-02 notes"
          }
        },
        {
          "rowId": "r-03",
          "refCode": "ROB-03",
          "domain": "Robots and people",
          "questionPin": {
            "pinId": "d02-p08",
            "text": "What does a robot do when it sees a person?",
            "contextLabel": "SAQ · ROB-03 question"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "text": "It stops and raises an alert, even if the person is standing still. The same rule applies to objects with a human outline.",
            "contextLabel": "SAQ · ROB-03 response"
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "text": "Alerts continue until the object is marked on the map.",
            "contextLabel": "SAQ · ROB-03 notes"
          }
        },
        {
          "rowId": "r-04",
          "refCode": "ROB-04",
          "domain": "Remote control",
          "questionPin": {
            "pinId": "d02-p11",
            "text": "Can your staff drive a robot from Swindon?",
            "contextLabel": "SAQ · ROB-04 question"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "text": "Only after a member of museum staff on site reads out a release code. Without the code the system refuses.",
            "contextLabel": "SAQ · ROB-04 response"
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "text": "A new code for every session.",
            "contextLabel": "SAQ · ROB-04 notes"
          }
        },
        {
          "rowId": "r-05",
          "refCode": "ENV-01",
          "domain": "Room conditions",
          "questionPin": {
            "pinId": "d02-p14",
            "text": "How do we know that the humidity on the screen is right?",
            "contextLabel": "SAQ · ENV-01 question"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "text": "Readings are live. If a sensor goes quiet the screen shows a gap, and the remote room gets an alert within five minutes.",
            "contextLabel": "SAQ · ENV-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "text": "Sensors report every five minutes. Alert limits are 45% and 60% relative humidity.",
            "contextLabel": "SAQ · ENV-01 notes"
          }
        },
        {
          "rowId": "r-06",
          "refCode": "OPS-01",
          "domain": "Remote room",
          "questionPin": {
            "pinId": "d02-p17",
            "text": "Who is watching at three in the morning?",
            "contextLabel": "SAQ · OPS-01 question"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "text": "Two trained operators are at their desks in Swindon at every hour of every day. No operator watches more than eight sites.",
            "contextLabel": "SAQ · OPS-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "text": "Both desks are in one room, so they can speak to each other.",
            "contextLabel": "SAQ · OPS-01 notes"
          }
        },
        {
          "rowId": "r-07",
          "refCode": "OPS-02",
          "domain": "Alerts",
          "questionPin": {
            "pinId": "d02-p20",
            "text": "Who dealt with the alerts during the trial?",
            "contextLabel": "SAQ · OPS-02 question"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "text": "Our remote team closed every one of the 61 alerts. No museum employee was asked to act on an alert.",
            "contextLabel": "SAQ · OPS-02 response"
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "text": "See the trial report.",
            "contextLabel": "SAQ · OPS-02 notes"
          }
        },
        {
          "rowId": "r-08",
          "refCode": "OPS-03",
          "domain": "Attendance",
          "questionPin": {
            "pinId": "d02-p23",
            "text": "If someone has to come in person, who comes, and how fast?",
            "contextLabel": "SAQ · OPS-03 question"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "text": "Breckmoor Response Ltd holds the keys. A keyholder reaches the site within 45 minutes at any hour. The average in the trial was 35 minutes.",
            "contextLabel": "SAQ · OPS-03 response"
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "text": "Three call-outs in the trial, all inside the target.",
            "contextLabel": "SAQ · OPS-03 notes"
          }
        },
        {
          "rowId": "r-09",
          "refCode": "DOR-01",
          "domain": "Doors",
          "questionPin": {
            "pinId": "d02-p26",
            "text": "What do you do with our doors?",
            "contextLabel": "SAQ · DOR-01 question"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "text": "We read the door record and cannot change it. Doors stay locked if the power or our link fails.",
            "contextLabel": "SAQ · DOR-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "text": "The door system is yours. We add nothing to it.",
            "contextLabel": "SAQ · DOR-01 notes"
          }
        },
        {
          "rowId": "r-10",
          "refCode": "PRV-01",
          "domain": "Staff privacy",
          "questionPin": {
            "pinId": "d02-p29",
            "text": "What do the robots record about the people who work here?",
            "contextLabel": "SAQ · PRV-01 question"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "text": "Shapes and heat, for safety. Nightfold produces no record about any member of staff. Microphones are fitted and switched off.",
            "contextLabel": "SAQ · PRV-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "text": "Guards wear a duty tag so that a robot slows down near them.",
            "contextLabel": "SAQ · PRV-01 notes"
          }
        },
        {
          "rowId": "r-11",
          "refCode": "PRV-02",
          "domain": "Video",
          "questionPin": {
            "pinId": "d02-p32",
            "text": "How long is video kept?",
            "contextLabel": "SAQ · PRV-02 question"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "text": "Fourteen days, on a recorder in your own mess room. After that it is written over.",
            "contextLabel": "SAQ · PRV-02 response"
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "text": "Swindon can view it and cannot copy it.",
            "contextLabel": "SAQ · PRV-02 notes"
          }
        },
        {
          "rowId": "r-12",
          "refCode": "ASR-01",
          "domain": "Evaluation",
          "questionPin": {
            "pinId": "d02-p35",
            "text": "Has anyone other than you judged the trial?",
            "contextLabel": "SAQ · ASR-01 question"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "text": "Yes. Larkholt Assurance Ltd evaluated it. Larkholt is independent and has no interest in the sale.",
            "contextLabel": "SAQ · ASR-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "text": "Statement enclosed.",
            "contextLabel": "SAQ · ASR-01 notes"
          }
        },
        {
          "rowId": "r-13",
          "refCode": "LON-01",
          "domain": "Loans",
          "questionPin": {
            "pinId": "d02-p38",
            "text": "Does the service satisfy the conditions of our lenders?",
            "contextLabel": "SAQ · LON-01 question"
          },
          "answerPin": {
            "pinId": "d02-p39",
            "text": "Yes. Nightfold meets the conditions that lenders usually set for objects in store, including a continuous presence on site.",
            "contextLabel": "SAQ · LON-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p40",
            "text": "No loan agreements received for review. Direct liaison with lenders is available.",
            "contextLabel": "SAQ · LON-01 notes"
          }
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-03",
      "code": "EVAL-03",
      "title": "Statement of Evaluation: Nightfold at Skarrow Ness",
      "subtitle": "Issued to Gloamwright Systems Ltd for use with customers",
      "categoryLabel": "EVALUATION STATEMENT",
      "date": "18 Nov 2026",
      "author": "Dr Hester Vandling",
      "issuerName": "Larkholt Assurance Ltd",
      "standardTitle": "Statement of Evaluation: Autonomous Night Patrol",
      "certificateNumberPin": {
        "pinId": "d03-p01",
        "text": "Statement LA-EV-0622",
        "contextLabel": "Evaluation · Reference"
      },
      "registeredEntityPin": {
        "pinId": "d03-p02",
        "text": "Nightfold trial installation, operated by Gloamwright Systems Ltd for Skarrow Museums Trust",
        "contextLabel": "Evaluation · Subject"
      },
      "scopeStatementPin": {
        "pinId": "d03-p03",
        "text": "Two patrol robots, 14 room sensors and the remote monitoring room. Method: review of the supplier’s trial figures, a visit to Swindon, and two nights on site.",
        "contextLabel": "Evaluation · Scope"
      },
      "coveredLocationsPin": {
        "pinId": "d03-p04",
        "text": "Nights of 20 and 21 October 2026 at Skarrow Ness",
        "contextLabel": "Evaluation · Nights attended"
      },
      "validityDatesPin": {
        "pinId": "d03-p05",
        "text": "Result: SUITABLE to replace a resident night watch. Issued 18 November 2026.",
        "contextLabel": "Evaluation · Result"
      },
      "accreditationNotePin": {
        "pinId": "d03-p06",
        "text": "Larkholt Assurance is an independent evaluator. We were paid a fixed fee and have no interest in whether the service is bought.",
        "contextLabel": "Evaluation · Interest statement"
      },
      "signatory": "Dr Hester Vandling, Managing Director, Larkholt Assurance Ltd"
    },
    {
      "kind": "notes",
      "id": "doc-04",
      "code": "TRIAL-04",
      "title": "Forty-Two Nights: The Nightfold Trial Report",
      "subtitle": "Skarrow Ness, 5 October to 15 November 2026",
      "categoryLabel": "TRIAL REPORT",
      "date": "17 Nov 2026",
      "author": "Noel Pettifold",
      "meetingLocation": "Remote room, Swindon",
      "attendeesPin": {
        "pinId": "d04-p01",
        "text": "Caspian Hollowgate, Yusra Qadirani and Noel Pettifold, with thanks to the operators and to Skarrow’s own night staff for the biscuits.",
        "contextLabel": "Trial report · Contributors"
      },
      "agendaItems": [
        {
          "heading": "The nights in numbers",
          "entries": [
            {
              "pinId": "d04-p02",
              "text": "504 patrols planned, 497 finished. Four of the seven that stopped early did so because of a dropped glove.",
              "contextLabel": "Trial report · Patrols"
            },
            {
              "pinId": "d04-p03",
              "text": "Robot contacts with objects, cases or shelving: 0.",
              "contextLabel": "Trial report · Contacts"
            },
            {
              "pinId": "d04-p04",
              "text": "Magazine C, objects confirmed in place: 312 of 312, on each of the 42 nights.",
              "contextLabel": "Trial report · Object presence"
            }
          ]
        },
        {
          "heading": "Alerts and attendance",
          "entries": [
            {
              "pinId": "d04-p05",
              "text": "61 alerts raised. 61 closed by the remote team in Swindon. No call on museum staff.",
              "contextLabel": "Trial report · Alerts"
            },
            {
              "pinId": "d04-p06",
              "text": "Three keyholder call-outs, one of them just after three in the morning. Attendance in 31, 36 and 38 minutes.",
              "contextLabel": "Trial report · Call-outs"
            },
            {
              "pinId": "d04-p07",
              "text": "Several alerts in the week of 26 October were for a person standing still in Magazine B. All were closed the same night.",
              "contextLabel": "Trial report · Still figure"
            }
          ]
        },
        {
          "heading": "Rooms",
          "entries": [
            {
              "pinId": "d04-p08",
              "text": "Magazine C stayed between 49.8% and 53.0% on the Nightfold screen between ten at night and seven in the morning, on every night of the trial.",
              "contextLabel": "Trial report · Humidity"
            },
            {
              "pinId": "d04-p09",
              "text": "NF-1 noted knocking at floor level in the main corridor on many nights. We have no view on it. The building is old.",
              "contextLabel": "Trial report · Noises"
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d04-p10",
          "text": "Noel to agree a removal date for the spare camping bed in the mess room, which NF-1 dislikes.",
          "contextLabel": "Trial report · Next step"
        },
        {
          "pinId": "d04-p11",
          "text": "Caspian to send the contract. Start date 1 February 2027.",
          "contextLabel": "Trial report · Second step"
        }
      ]
    },
    {
      "kind": "diagram",
      "id": "doc-05",
      "code": "PLAN-05",
      "title": "Skarrow Ness Site Plan",
      "subtitle": "Rooms, doors and Nightfold equipment",
      "categoryLabel": "SITE PLAN",
      "date": "01 Oct 2026",
      "author": "Colm Ashgrave, Estates",
      "revisionPin": {
        "pinId": "d05-p01",
        "text": "Skarrow Ness, ground level, drawing SN-07. Redrawn 1 October 2026 to add Nightfold equipment. Doors carry the numbers used in the door record.",
        "contextLabel": "Site plan · Title block"
      },
      "isSitePlan": true,
      "viewBoxWidth": 980,
      "viewBoxHeight": 686,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d05-p02",
          "contextLabel": "Site plan · Zone MAINLAND",
          "label": "MAINLAND",
          "sublabel": "Everything ashore",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 646
        },
        {
          "id": "z-b",
          "pinId": "d05-p03",
          "contextLabel": "Site plan · Zone DEPOT",
          "label": "DEPOT",
          "sublabel": "Yard, corridor and rooms",
          "x": 362,
          "y": 20,
          "width": 240,
          "height": 646
        },
        {
          "id": "z-c",
          "pinId": "d05-p04",
          "contextLabel": "Site plan · Zone MAGAZINES",
          "label": "MAGAZINES",
          "sublabel": "Brick vaults, 1938",
          "x": 728,
          "y": 20,
          "width": 236,
          "height": 646
        }
      ],
      "nodes": [
        {
          "id": "n-bar",
          "pinId": "d05-p05",
          "contextLabel": "Site plan · Box Causeway barrier",
          "label": "Causeway barrier",
          "sublabel": "Keyholder point SN1",
          "nodeType": "external",
          "x": 30,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-swi",
          "pinId": "d05-p06",
          "contextLabel": "Site plan · Box Remote room, Swindon",
          "label": "Remote room, Swindon",
          "sublabel": "198.51.100.24",
          "nodeType": "ops",
          "x": 30,
          "y": 492,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-har",
          "pinId": "d05-p07",
          "contextLabel": "Site plan · Box Harbour St workshop",
          "label": "Harbour St workshop",
          "sublabel": "Trust conservation",
          "nodeType": "client",
          "x": 30,
          "y": 576,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-yar",
          "pinId": "d05-p08",
          "contextLabel": "Site plan · Box Yard door D1",
          "label": "Yard door D1",
          "sublabel": "Keyholder point SN2",
          "nodeType": "edge",
          "x": 376,
          "y": 72,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-c1",
          "pinId": "d05-p09",
          "contextLabel": "Site plan · Box Corridor, near end",
          "label": "Corridor, near end",
          "sublabel": "NF-1 dock, gateway G1",
          "nodeType": "compute",
          "x": 376,
          "y": 156,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-c2",
          "pinId": "d05-p10",
          "contextLabel": "Site plan · Box Corridor, middle",
          "label": "Corridor, middle",
          "sublabel": "Extinguishers",
          "nodeType": "compute",
          "x": 376,
          "y": 240,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-c3",
          "pinId": "d05-p11",
          "contextLabel": "Site plan · Box Corridor, far end",
          "label": "Corridor, far end",
          "sublabel": "Guards’ round point",
          "nodeType": "compute",
          "x": 376,
          "y": 324,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-hat",
          "pinId": "d05-p12",
          "contextLabel": "Site plan · Box Corridor floor",
          "label": "Corridor floor",
          "sublabel": "Steel plate",
          "nodeType": "edge",
          "x": 376,
          "y": 408,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-mes",
          "pinId": "d05-p13",
          "contextLabel": "Site plan · Box Mess room",
          "label": "Mess room",
          "sublabel": "Recorder, gateway G3",
          "nodeType": "ops",
          "x": 376,
          "y": 492,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-lab",
          "pinId": "d05-p14",
          "contextLabel": "Site plan · Box Conservation lab",
          "label": "Conservation lab",
          "sublabel": "Door D6, gateway G2",
          "nodeType": "client",
          "x": 376,
          "y": 576,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-a",
          "pinId": "d05-p15",
          "contextLabel": "Site plan · Box Magazine A",
          "label": "Magazine A",
          "sublabel": "Paintings, paper",
          "nodeType": "data",
          "x": 742,
          "y": 156,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-b",
          "pinId": "d05-p16",
          "contextLabel": "Site plan · Box Magazine B",
          "label": "Magazine B",
          "sublabel": "Costume, display kit",
          "nodeType": "data",
          "x": 742,
          "y": 240,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-c",
          "pinId": "d05-p17",
          "contextLabel": "Site plan · Box Magazine C",
          "label": "Magazine C",
          "sublabel": "NF-2 dock, 15 bays",
          "nodeType": "data",
          "x": 742,
          "y": 324,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-s",
          "pinId": "d05-p18",
          "contextLabel": "Site plan · Box Drain sump",
          "label": "Drain sump",
          "sublabel": "Outfall to the sea",
          "nodeType": "edge",
          "x": 742,
          "y": 408,
          "width": 208,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d05-p19",
          "contextLabel": "Site plan · Link Causeway",
          "fromNodeId": "n-bar",
          "toNodeId": "n-yar",
          "label": "Causeway",
          "protocol": "1.1 km, tidal"
        },
        {
          "id": "e-02",
          "pinId": "d05-p20",
          "contextLabel": "Site plan · Link Data link",
          "fromNodeId": "n-swi",
          "toNodeId": "n-mes",
          "label": "Data link",
          "protocol": "4G radio"
        },
        {
          "id": "e-03",
          "pinId": "d05-p21",
          "contextLabel": "Site plan · Link Door D2",
          "fromNodeId": "n-c1",
          "toNodeId": "n-a",
          "label": "Door D2",
          "protocol": "Held open"
        },
        {
          "id": "e-04",
          "pinId": "d05-p22",
          "contextLabel": "Site plan · Link Door D3",
          "fromNodeId": "n-c2",
          "toNodeId": "n-b",
          "label": "Door D3",
          "protocol": "Held open"
        },
        {
          "id": "e-05",
          "pinId": "d05-p23",
          "contextLabel": "Site plan · Link Door D4",
          "fromNodeId": "n-c3",
          "toNodeId": "n-c",
          "label": "Door D4",
          "protocol": "Steel, sealed"
        },
        {
          "id": "e-06",
          "pinId": "d05-p24",
          "contextLabel": "Site plan · Link Hatch D5",
          "fromNodeId": "n-hat",
          "toNodeId": "n-s",
          "label": "Hatch D5",
          "protocol": "Bolted, alarmed"
        }
      ],
      "notes": [
        {
          "pinId": "d05-p25",
          "text": "Note 1: Magazine C has one door, D4. No windows. The two air pipes are 90 mm across and have mesh over them.",
          "contextLabel": "Site plan · Note one"
        },
        {
          "pinId": "d05-p26",
          "text": "Note 2: D2 and D3 are held back on magnets at night so that NF-1 can pass. The fire panel drops them shut.",
          "contextLabel": "Site plan · Note two"
        },
        {
          "pinId": "d05-p27",
          "text": "Note 3: The causeway is the only way on or off by vehicle. See the harbour office table for when it is covered.",
          "contextLabel": "Site plan · Note three"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-06",
      "code": "MOVE-06",
      "title": "Object Movement Ledger, October and November 2026",
      "subtitle": "Skarrow Ness, all magazines",
      "categoryLabel": "MOVEMENT LEDGER",
      "date": "16 Nov 2026",
      "author": "Lucian Ebbersley",
      "headerNotePin": {
        "pinId": "d06-p01",
        "text": "One row for each move, written up the same day. Count at the stocktake on Friday 2 October 2026: Magazine A 188 objects, Magazine B 241, Magazine C 312.",
        "contextLabel": "Movement ledger · Heading"
      },
      "columns": [
        "Date",
        "Object",
        "From",
        "To",
        "Moved by",
        "Notes"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d06-p02",
              "text": "8 October",
              "contextLabel": "Movement ledger · line one, date"
            },
            {
              "pinId": "d06-p03",
              "text": "2003.118 Ship’s bell, brass",
              "contextLabel": "Movement ledger · line one, object"
            },
            {
              "pinId": "d06-p04",
              "text": "C-02",
              "contextLabel": "Movement ledger · line one, from"
            },
            {
              "pinId": "d06-p05",
              "text": "Conservation lab",
              "contextLabel": "Movement ledger · line one, to"
            },
            {
              "pinId": "d06-p06",
              "text": "L. Ebbersley",
              "contextLabel": "Movement ledger · line one, moved by"
            },
            {
              "pinId": "d06-p07",
              "text": "For cleaning",
              "contextLabel": "Movement ledger · line one, notes"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d06-p08",
              "text": "14 October",
              "contextLabel": "Movement ledger · line two, date"
            },
            {
              "pinId": "d06-p09",
              "text": "2003.118 Ship’s bell, brass",
              "contextLabel": "Movement ledger · line two, object"
            },
            {
              "pinId": "d06-p10",
              "text": "Conservation lab",
              "contextLabel": "Movement ledger · line two, from"
            },
            {
              "pinId": "d06-p11",
              "text": "C-02",
              "contextLabel": "Movement ledger · line two, to"
            },
            {
              "pinId": "d06-p12",
              "text": "L. Ebbersley",
              "contextLabel": "Movement ledger · line two, moved by"
            },
            {
              "pinId": "d06-p13",
              "text": "Cleaned. Do not ring",
              "contextLabel": "Movement ledger · line two, notes"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d06-p14",
              "text": "22 October",
              "contextLabel": "Movement ledger · line three, date"
            },
            {
              "pinId": "d06-p15",
              "text": "L2026.7 Regulator clock, Marrable of Whitby, about 1790",
              "contextLabel": "Movement ledger · line three, object"
            },
            {
              "pinId": "d06-p16",
              "text": "Stroudmoor Trust, on loan",
              "contextLabel": "Movement ledger · line three, from"
            },
            {
              "pinId": "d06-p17",
              "text": "C-14",
              "contextLabel": "Movement ledger · line three, to"
            },
            {
              "pinId": "d06-p18",
              "text": "L. Ebbersley, I. Tarrantine",
              "contextLabel": "Movement ledger · line three, moved by"
            },
            {
              "pinId": "d06-p19",
              "text": "Stands on its own plinth. For the spring exhibition",
              "contextLabel": "Movement ledger · line three, notes"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d06-p20",
              "text": "22 October",
              "contextLabel": "Movement ledger · line four, date"
            },
            {
              "pinId": "d06-p21",
              "text": "L2026.8 Stick barometer, same maker",
              "contextLabel": "Movement ledger · line four, object"
            },
            {
              "pinId": "d06-p22",
              "text": "Stroudmoor Trust, on loan",
              "contextLabel": "Movement ledger · line four, from"
            },
            {
              "pinId": "d06-p23",
              "text": "C-15",
              "contextLabel": "Movement ledger · line four, to"
            },
            {
              "pinId": "d06-p24",
              "text": "L. Ebbersley, I. Tarrantine",
              "contextLabel": "Movement ledger · line four, moved by"
            },
            {
              "pinId": "d06-p25",
              "text": "Travels with the clock",
              "contextLabel": "Movement ledger · line four, notes"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d06-p26",
              "text": "28 October",
              "contextLabel": "Movement ledger · line five, date"
            },
            {
              "pinId": "d06-p27",
              "text": "X.44 Display figure, felt over wire, 1.78 m",
              "contextLabel": "Movement ledger · line five, object"
            },
            {
              "pinId": "d06-p28",
              "text": "Harbour Street store",
              "contextLabel": "Movement ledger · line five, from"
            },
            {
              "pinId": "d06-p29",
              "text": "B-06",
              "contextLabel": "Movement ledger · line five, to"
            },
            {
              "pinId": "d06-p30",
              "text": "L. Ebbersley",
              "contextLabel": "Movement ledger · line five, moved by"
            },
            {
              "pinId": "d06-p31",
              "text": "Wears the 1911 coastguard coat for the spring exhibition",
              "contextLabel": "Movement ledger · line five, notes"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d06-p32",
              "text": "2 November",
              "contextLabel": "Movement ledger · line six, date"
            },
            {
              "pinId": "d06-p33",
              "text": "1987.41 Diving helmet, copper",
              "contextLabel": "Movement ledger · line six, object"
            },
            {
              "pinId": "d06-p34",
              "text": "C-07",
              "contextLabel": "Movement ledger · line six, from"
            },
            {
              "pinId": "d06-p35",
              "text": "Harbour Street workshop",
              "contextLabel": "Movement ledger · line six, to"
            },
            {
              "pinId": "d06-p36",
              "text": "L. Ebbersley",
              "contextLabel": "Movement ledger · line six, moved by"
            },
            {
              "pinId": "d06-p37",
              "text": "Solder repair. Went in my car, strapped in",
              "contextLabel": "Movement ledger · line six, notes"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d06-p38",
              "text": "3 November",
              "contextLabel": "Movement ledger · line seven, date"
            },
            {
              "pinId": "d06-p39",
              "text": "X.44 Display figure, felt over wire, 1.78 m",
              "contextLabel": "Movement ledger · line seven, object"
            },
            {
              "pinId": "d06-p40",
              "text": "B-06",
              "contextLabel": "Movement ledger · line seven, from"
            },
            {
              "pinId": "d06-p41",
              "text": "B-01",
              "contextLabel": "Movement ledger · line seven, to"
            },
            {
              "pinId": "d06-p42",
              "text": "D. Garrowby",
              "contextLabel": "Movement ledger · line seven, moved by"
            },
            {
              "pinId": "d06-p43",
              "text": "Now under a dust sheet, by popular request",
              "contextLabel": "Movement ledger · line seven, notes"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d06-p44",
              "text": "9 November",
              "contextLabel": "Movement ledger · line eight, date"
            },
            {
              "pinId": "d06-p45",
              "text": "1987.41 Diving helmet, copper",
              "contextLabel": "Movement ledger · line eight, object"
            },
            {
              "pinId": "d06-p46",
              "text": "Harbour Street workshop",
              "contextLabel": "Movement ledger · line eight, from"
            },
            {
              "pinId": "d06-p47",
              "text": "C-07",
              "contextLabel": "Movement ledger · line eight, to"
            },
            {
              "pinId": "d06-p48",
              "text": "L. Ebbersley",
              "contextLabel": "Movement ledger · line eight, moved by"
            },
            {
              "pinId": "d06-p49",
              "text": "Repaired",
              "contextLabel": "Movement ledger · line eight, notes"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d06-p50",
              "text": "12 November",
              "contextLabel": "Movement ledger · line nine, date"
            },
            {
              "pinId": "d06-p51",
              "text": "1974.9 Sampler, wool on linen",
              "contextLabel": "Movement ledger · line nine, object"
            },
            {
              "pinId": "d06-p52",
              "text": "B-11",
              "contextLabel": "Movement ledger · line nine, from"
            },
            {
              "pinId": "d06-p53",
              "text": "B-12",
              "contextLabel": "Movement ledger · line nine, to"
            },
            {
              "pinId": "d06-p54",
              "text": "I. Tarrantine",
              "contextLabel": "Movement ledger · line nine, moved by"
            },
            {
              "pinId": "d06-p55",
              "text": "Away from the wall",
              "contextLabel": "Movement ledger · line nine, notes"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-07",
      "code": "MAIL-07",
      "title": "Letter from the Museum Wardens’ Union",
      "subtitle": "And one reply",
      "categoryLabel": "EMAIL THREAD",
      "date": "23 Nov 2026",
      "author": "Una Braithwell",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Una Braithwell",
          "to": "Rosalind Umfrett",
          "cc": "Dilys Garrowby; Tobiah Wrenshaw",
          "sentAt": "20 November 2026, 11:15",
          "subject": "Our two members at Skarrow Ness",
          "headerPin": {
            "pinId": "d07-p01",
            "text": "From: Una Braithwell. To: Rosalind Umfrett. Cc: Dilys Garrowby; Tobiah Wrenshaw. 20 November 2026, 11:15. Subject: Our two members at Skarrow Ness",
            "contextLabel": "Union mail · 20 Nov header"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p02",
              "text": "I write for Dilys Garrowby and Tobiah Wrenshaw, who between them have given you twenty-two years of nights. Mr Astbourne has let it be known that he thinks Dilys set that clock going to make the machines look foolish. She is sixty-three. She was on the other side of a steel door. If he has a theory of how, I should enjoy hearing it.",
              "contextLabel": "Union mail · 20 Nov on the clock"
            },
            {
              "pinId": "d07-p03",
              "text": "On 16 November the same Mr Astbourne told Tobiah that he “sits for a long time after two o’clock”. Tobiah works alone. Nobody was there. How does Mr Astbourne know when my member sits down?",
              "contextLabel": "Union mail · 20 Nov on sitting down"
            },
            {
              "pinId": "d07-p04",
              "text": "There is also the knocking. Both members have reported it for weeks. If somebody is getting into those drains, two people have been alone with him and nobody has gone to look.",
              "contextLabel": "Union mail · 20 Nov on the noises"
            },
            {
              "pinId": "d07-p05",
              "text": "My members tell me they have been unusually busy for people who are not needed. I shall also want to talk about TUPE, which nobody at the museum has mentioned.",
              "contextLabel": "Union mail · 20 Nov on the job"
            }
          ],
          "signature": "Una Braithwell, Regional Officer, Museum Wardens’ Union"
        },
        {
          "messageId": "m-02",
          "from": "Rosalind Umfrett",
          "to": "Una Braithwell",
          "sentAt": "23 November 2026, 09:02",
          "subject": "Re: Our two members at Skarrow Ness",
          "headerPin": {
            "pinId": "d07-p06",
            "text": "From: Rosalind Umfrett. To: Una Braithwell. 23 November 2026, 09:02. Subject: Re: Our two members at Skarrow Ness",
            "contextLabel": "Union mail · 23 Nov header"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p07",
              "text": "Thank you for this. No one is accused of anything. I have asked for a review and the reviewer starts on Wednesday. I do not know the answer to your second point and I should like to.",
              "contextLabel": "Union mail · 23 Nov reply"
            }
          ],
          "signature": "Rosalind Umfrett"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-08",
      "code": "TIDE-08",
      "title": "Skarrow Causeway: High Water and Safe Crossing",
      "subtitle": "Extract, 20 to 28 October and 5 to 12 November 2026",
      "categoryLabel": "TIDE TABLE",
      "date": "01 Oct 2026",
      "author": "Skarrow harbour office",
      "headerNotePin": {
        "pinId": "d08-p01",
        "text": "All times are Greenwich Mean Time. While British Summer Time is in force, add one hour. The causeway is covered from two and a half hours before high water until two and a half hours after it. Do not drive it, wade it or argue with it.",
        "contextLabel": "Tide table · Heading"
      },
      "columns": [
        "Date",
        "High water",
        "Causeway covered"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d08-p02",
              "text": "Tue 20 Oct",
              "contextLabel": "Tide table · Tue 20 Oct, date"
            },
            {
              "pinId": "d08-p03",
              "text": "10:06 and 22:41",
              "contextLabel": "Tide table · Tue 20 Oct, high water"
            },
            {
              "pinId": "d08-p04",
              "text": "07:36 to 12:36, 20:11 to 01:11",
              "contextLabel": "Tide table · Tue 20 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d08-p05",
              "text": "Wed 21 Oct",
              "contextLabel": "Tide table · Wed 21 Oct, date"
            },
            {
              "pinId": "d08-p06",
              "text": "11:12 and 23:40",
              "contextLabel": "Tide table · Wed 21 Oct, high water"
            },
            {
              "pinId": "d08-p07",
              "text": "08:42 to 13:42, 21:10 to 02:10",
              "contextLabel": "Tide table · Wed 21 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d08-p08",
              "text": "Thu 22 Oct",
              "contextLabel": "Tide table · Thu 22 Oct, date"
            },
            {
              "pinId": "d08-p09",
              "text": "12:06",
              "contextLabel": "Tide table · Thu 22 Oct, high water"
            },
            {
              "pinId": "d08-p10",
              "text": "09:36 to 14:36",
              "contextLabel": "Tide table · Thu 22 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d08-p11",
              "text": "Fri 23 Oct",
              "contextLabel": "Tide table · Fri 23 Oct, date"
            },
            {
              "pinId": "d08-p12",
              "text": "00:30 and 12:52",
              "contextLabel": "Tide table · Fri 23 Oct, high water"
            },
            {
              "pinId": "d08-p13",
              "text": "22:00 to 03:00, 10:22 to 15:22",
              "contextLabel": "Tide table · Fri 23 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d08-p14",
              "text": "Sat 24 Oct",
              "contextLabel": "Tide table · Sat 24 Oct, date"
            },
            {
              "pinId": "d08-p15",
              "text": "01:13 and 13:34",
              "contextLabel": "Tide table · Sat 24 Oct, high water"
            },
            {
              "pinId": "d08-p16",
              "text": "22:43 to 03:43, 11:04 to 16:04",
              "contextLabel": "Tide table · Sat 24 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d08-p17",
              "text": "Sun 25 Oct",
              "contextLabel": "Tide table · Sun 25 Oct, date"
            },
            {
              "pinId": "d08-p18",
              "text": "01:53 and 14:13",
              "contextLabel": "Tide table · Sun 25 Oct, high water"
            },
            {
              "pinId": "d08-p19",
              "text": "23:23 to 04:23, 11:43 to 16:43",
              "contextLabel": "Tide table · Sun 25 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d08-p20",
              "text": "Mon 26 Oct",
              "contextLabel": "Tide table · Mon 26 Oct, date"
            },
            {
              "pinId": "d08-p21",
              "text": "02:31 and 14:50",
              "contextLabel": "Tide table · Mon 26 Oct, high water"
            },
            {
              "pinId": "d08-p22",
              "text": "00:01 to 05:01, 12:20 to 17:20",
              "contextLabel": "Tide table · Mon 26 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d08-p23",
              "text": "Tue 27 Oct",
              "contextLabel": "Tide table · Tue 27 Oct, date"
            },
            {
              "pinId": "d08-p24",
              "text": "03:09 and 15:27",
              "contextLabel": "Tide table · Tue 27 Oct, high water"
            },
            {
              "pinId": "d08-p25",
              "text": "00:39 to 05:39, 12:57 to 17:57",
              "contextLabel": "Tide table · Tue 27 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d08-p26",
              "text": "Wed 28 Oct",
              "contextLabel": "Tide table · Wed 28 Oct, date"
            },
            {
              "pinId": "d08-p27",
              "text": "03:46 and 16:06",
              "contextLabel": "Tide table · Wed 28 Oct, high water"
            },
            {
              "pinId": "d08-p28",
              "text": "01:16 to 06:16, 13:36 to 18:36",
              "contextLabel": "Tide table · Wed 28 Oct, covered"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d08-p29",
              "text": "Thu 5 Nov",
              "contextLabel": "Tide table · Thu 5 Nov, date"
            },
            {
              "pinId": "d08-p30",
              "text": "11:26 and 23:53",
              "contextLabel": "Tide table · Thu 5 Nov, high water"
            },
            {
              "pinId": "d08-p31",
              "text": "08:56 to 13:56, 21:23 to 02:23",
              "contextLabel": "Tide table · Thu 5 Nov, covered"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d08-p32",
              "text": "Fri 6 Nov",
              "contextLabel": "Tide table · Fri 6 Nov, date"
            },
            {
              "pinId": "d08-p33",
              "text": "12:17",
              "contextLabel": "Tide table · Fri 6 Nov, high water"
            },
            {
              "pinId": "d08-p34",
              "text": "09:47 to 14:47",
              "contextLabel": "Tide table · Fri 6 Nov, covered"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d08-p35",
              "text": "Sun 8 Nov",
              "contextLabel": "Tide table · Sun 8 Nov, date"
            },
            {
              "pinId": "d08-p36",
              "text": "01:23 and 13:43",
              "contextLabel": "Tide table · Sun 8 Nov, high water"
            },
            {
              "pinId": "d08-p37",
              "text": "22:53 to 03:53, 11:13 to 16:13",
              "contextLabel": "Tide table · Sun 8 Nov, covered"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d08-p38",
              "text": "Mon 9 Nov",
              "contextLabel": "Tide table · Mon 9 Nov, date"
            },
            {
              "pinId": "d08-p39",
              "text": "02:02 and 14:21",
              "contextLabel": "Tide table · Mon 9 Nov, high water"
            },
            {
              "pinId": "d08-p40",
              "text": "23:32 to 04:32, 11:51 to 16:51",
              "contextLabel": "Tide table · Mon 9 Nov, covered"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d08-p41",
              "text": "Tue 10 Nov",
              "contextLabel": "Tide table · Tue 10 Nov, date"
            },
            {
              "pinId": "d08-p42",
              "text": "02:40 and 14:59",
              "contextLabel": "Tide table · Tue 10 Nov, high water"
            },
            {
              "pinId": "d08-p43",
              "text": "00:10 to 05:10, 12:29 to 17:29",
              "contextLabel": "Tide table · Tue 10 Nov, covered"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d08-p44",
              "text": "Wed 11 Nov",
              "contextLabel": "Tide table · Wed 11 Nov, date"
            },
            {
              "pinId": "d08-p45",
              "text": "03:18 and 15:36",
              "contextLabel": "Tide table · Wed 11 Nov, high water"
            },
            {
              "pinId": "d08-p46",
              "text": "00:48 to 05:48, 13:06 to 18:06",
              "contextLabel": "Tide table · Wed 11 Nov, covered"
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d08-p47",
              "text": "Thu 12 Nov",
              "contextLabel": "Tide table · Thu 12 Nov, date"
            },
            {
              "pinId": "d08-p48",
              "text": "03:55 and 16:15",
              "contextLabel": "Tide table · Thu 12 Nov, high water"
            },
            {
              "pinId": "d08-p49",
              "text": "01:25 to 06:25, 13:45 to 18:45",
              "contextLabel": "Tide table · Thu 12 Nov, covered"
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-09",
      "code": "LOAN-09",
      "title": "Loan Agreement L2026.7 and L2026.8: Clock and Barometer",
      "subtitle": "Stroudmoor Trust to Skarrow Museums Trust",
      "categoryLabel": "LOAN AGREEMENT",
      "date": "12 Oct 2026",
      "author": "Philomena Stroudmoor",
      "docControl": {
        "versionPin": {
          "pinId": "d09-p01",
          "text": "Signed copy, 12 October 2026",
          "contextLabel": "Loan · Version"
        },
        "ownerPin": {
          "pinId": "d09-p02",
          "text": "Lender: the Stroudmoor Trust, by Miss Philomena Stroudmoor. Borrower: Skarrow Museums Trust.",
          "contextLabel": "Loan · Parties"
        },
        "reviewCyclePin": {
          "pinId": "d09-p03",
          "text": "22 October 2026 to 30 September 2027",
          "contextLabel": "Loan · Term"
        },
        "classificationPin": {
          "pinId": "d09-p04",
          "text": "Agreed value: clock £64,000, barometer £9,500",
          "contextLabel": "Loan · Value"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Care",
          "clauses": [
            {
              "pinId": "d09-p05",
              "text": "The clock shall not be run. It was stopped at four o’clock on the day of my father’s funeral in 1974 and the family has left it so. It may be tested for an hour, once, by a qualified conservator, and then put back to four.",
              "contextLabel": "Loan · Clause 1.1"
            },
            {
              "pinId": "d09-p06",
              "text": "Relative humidity shall be kept between 45% and 60%. The Lender shall be told of any period outside those limits.",
              "contextLabel": "Loan · Clause 1.2"
            }
          ]
        },
        {
          "number": "2",
          "heading": "Safety",
          "clauses": [
            {
              "pinId": "d09-p07",
              "text": "A person employed by the Borrower shall be on the site at all hours while the objects are there.",
              "contextLabel": "Loan · Clause 2.1"
            },
            {
              "pinId": "d09-p08",
              "text": "The Borrower shall not change its security arrangements without the Lender’s written consent, asked for at least 28 days ahead.",
              "contextLabel": "Loan · Clause 2.2"
            },
            {
              "pinId": "d09-p09",
              "text": "The Lender shall be told within 24 hours if either object is damaged, moved without authority or disturbed in any way.",
              "contextLabel": "Loan · Clause 2.3"
            }
          ]
        },
        {
          "number": "3",
          "heading": "Cover",
          "clauses": [
            {
              "pinId": "d09-p10",
              "text": "Commercial insurance, paid by the Borrower, applies in store. The Borrower will apply for cover under the Government Indemnity Scheme for the public exhibition, which opens on 3 April 2027.",
              "contextLabel": "Loan · Clause 3.1"
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d09-p11",
          "text": "Added by hand: “I should like to be told things. P.S.”",
          "contextLabel": "Loan · Handwritten note"
        }
      ]
    },
    {
      "kind": "orgchart",
      "id": "doc-10",
      "code": "ORG-10",
      "title": "Gloamwright Systems Ltd: Who Does What",
      "subtitle": "One page for customers",
      "categoryLabel": "ORGANISATION CHART",
      "date": "01 Nov 2026",
      "author": "Gloamwright office",
      "entityHeaderPin": {
        "pinId": "d10-p01",
        "text": "Gloamwright Systems Ltd, Swindon. Founded 2021. 24 people. Owned by Caspian Hollowgate (82%) and staff (18%).",
        "contextLabel": "Company chart · Heading"
      },
      "nodes": [
        {
          "id": "o-1",
          "pinId": "d10-p02",
          "contextLabel": "Company chart · Chief Executive",
          "roleTitle": "Founder and Chief Executive",
          "holderName": "Caspian Hollowgate",
          "department": "Swindon",
          "meta": "Formerly a stage lighting designer",
          "tier": 1
        },
        {
          "id": "o-2",
          "pinId": "d10-p03",
          "contextLabel": "Company chart · Robotics",
          "roleTitle": "Robotics Lead",
          "holderName": "Yusra Qadirani",
          "department": "Robotics",
          "meta": "Team of 6",
          "parentId": "o-1",
          "tier": 2
        },
        {
          "id": "o-3",
          "pinId": "d10-p04",
          "contextLabel": "Company chart · Remote room",
          "roleTitle": "Remote Operations Manager",
          "holderName": "Noel Pettifold",
          "department": "Remote room",
          "meta": "Team of 7 operators",
          "parentId": "o-1",
          "tier": 2
        },
        {
          "id": "o-4",
          "pinId": "d10-p05",
          "contextLabel": "Company chart · Sales",
          "roleTitle": "Head of Sales",
          "holderName": "Vacant",
          "department": "Sales",
          "meta": "Caspian is covering",
          "parentId": "o-1",
          "tier": 2
        },
        {
          "id": "o-5",
          "pinId": "d10-p06",
          "contextLabel": "Company chart · Senior operator",
          "roleTitle": "Senior Operator",
          "holderName": "Kezia Wrenshaw",
          "department": "Remote room",
          "meta": "Joined March 2025",
          "parentId": "o-3",
          "tier": 3
        }
      ],
      "footnotes": [
        {
          "pinId": "d10-p07",
          "text": "Drive bases are procured externally. All components above the wheels are supplied in-house.",
          "contextLabel": "Company chart · Hardware note"
        },
        {
          "pinId": "d10-p08",
          "text": "22 customer sites on 1 November 2026: warehouses, two archives, a boatyard and Skarrow.",
          "contextLabel": "Company chart · Customers note"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-11",
      "code": "NIGHT-11",
      "title": "Night Occurrence Book, Selected Nights",
      "subtitle": "Copied from the handwritten book in the mess room",
      "categoryLabel": "OCCURRENCE BOOK",
      "date": "16 Nov 2026",
      "author": "Dilys Garrowby and Tobiah Wrenshaw",
      "meetingLocation": "Mess room, Skarrow Ness",
      "attendeesPin": {
        "pinId": "d11-p01",
        "text": "One guard a night. D.G. or T.W. at the head of the page says who. Times are by the mess room clock. If it did not happen in the book it did not happen.",
        "contextLabel": "Night book · Inside cover"
      },
      "agendaItems": [
        {
          "heading": "Thursday 22 October · D.G.",
          "entries": [
            {
              "pinId": "d11-p02",
              "text": "20:00. Took over. A clock has come to stay in C. Lovely thing, not going. I know how it feels.",
              "contextLabel": "Night book · 22 Oct start"
            },
            {
              "pinId": "d11-p03",
              "text": "01:30. Knocking under the corridor again. Eleven knocks, a rest, eleven more. Last night it was twenty to one. It is keeping later hours than I am.",
              "contextLabel": "Night book · 22 Oct knocking"
            },
            {
              "pinId": "d11-p04",
              "text": "03:20. Phone. Swindon: would I look in A, the machine had seen somebody. It had seen itself in the glass of the big seascape. Told them so. They said thank you, code thirty.",
              "contextLabel": "Night book · 22 Oct phone"
            }
          ]
        },
        {
          "heading": "Saturday 24 October · T.W.",
          "entries": [
            {
              "pinId": "d11-p05",
              "text": "Rounds 23:30, 00:30, 01:30, 01:30, 02:30. All quiet.",
              "contextLabel": "Night book · 24 Oct rounds"
            },
            {
              "pinId": "d11-p06",
              "text": "01:55. Knocking.",
              "contextLabel": "Night book · 24 Oct knocking"
            }
          ]
        },
        {
          "heading": "Monday 26 October · T.W.",
          "entries": [
            {
              "pinId": "d11-p07",
              "text": "03:05. Phone. Yard gate alarm. Went out. Wind had it open. Shut it and tied it. Told Swindon 03:12. They had already rung Breckmoor.",
              "contextLabel": "Night book · 26 Oct phone"
            },
            {
              "pinId": "d11-p08",
              "text": "05:58. Breckmoor van in the yard. Let him in, gave him tea. He was frozen. Off again 06:35.",
              "contextLabel": "Night book · 26 Oct van"
            }
          ]
        },
        {
          "heading": "Friday 30 October · D.G.",
          "entries": [
            {
              "pinId": "d11-p09",
              "text": "20:10. Drove over behind the tide, mudguards and all.",
              "contextLabel": "Night book · 30 Oct start"
            },
            {
              "pinId": "d11-p10",
              "text": "22:50. Phone. A person in B. Went to see him. Same gentleman, same place, as in the book for the last two nights. I said good evening. He has better manners than some.",
              "contextLabel": "Night book · 30 Oct phone"
            },
            {
              "pinId": "d11-p11",
              "text": "04:15. Phone again. Mouse in A, or a thing the size of a mouse. Went, looked, set a trap.",
              "contextLabel": "Night book · 30 Oct second phone"
            }
          ]
        },
        {
          "heading": "Thursday 5 November · D.G.",
          "entries": [
            {
              "pinId": "d11-p12",
              "text": "20:00. Took over. Fireworks across the water until about ten. The machines did not care for them.",
              "contextLabel": "Night book · 5 Nov start"
            },
            {
              "pinId": "d11-p13",
              "text": "22:00. Round. Listened at C as I do. Nothing but the machine trundling.",
              "contextLabel": "Night book · 5 Nov evening"
            },
            {
              "pinId": "d11-p14",
              "text": "23:55. Knocking.",
              "contextLabel": "Night book · 5 Nov knocking"
            },
            {
              "pinId": "d11-p15",
              "text": "03:00. Round. Only the machine to be heard in C.",
              "contextLabel": "Night book · 5 Nov early round"
            },
            {
              "pinId": "d11-p16",
              "text": "06:40. Round. There is a clock going in C. I stood there a good while with my hand on the door. I am not a fanciful woman.",
              "contextLabel": "Night book · 5 Nov late round"
            },
            {
              "pinId": "d11-p17",
              "text": "08:30. Told Ishbel before she had her coat off.",
              "contextLabel": "Night book · 5 Nov handover"
            }
          ]
        },
        {
          "heading": "Tuesday 10 November · T.W.",
          "entries": [
            {
              "pinId": "d11-p18",
              "text": "21:55. Perishing in here. Moved the plugs round to get the fan heater on.",
              "contextLabel": "Night book · 10 Nov heater"
            },
            {
              "pinId": "d11-p19",
              "text": "23:10. Round. Smell of drains at the door of C. Tried it, but it wants two cards. Rang Swindon. K. says the screen is fine.",
              "contextLabel": "Night book · 10 Nov smell"
            },
            {
              "pinId": "d11-p20",
              "text": "02:10. Sat down with tea. The tall one came and stood in the doorway, so I told it about Marian and the hospital. It is a good listener.",
              "contextLabel": "Night book · 10 Nov tea"
            },
            {
              "pinId": "d11-p21",
              "text": "04:00. Phone. K., would I check the hatch. Checked it, bolted. Asked had she eaten.",
              "contextLabel": "Night book · 10 Nov phone"
            },
            {
              "pinId": "d11-p22",
              "text": "07:10. Put the plugs back how they were.",
              "contextLabel": "Night book · 10 Nov plugs"
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d11-p23",
          "text": "Owed to the biscuit tin: T.W. £1.50. Swindon, morally, a good deal more.",
          "contextLabel": "Night book · Back page"
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-12",
      "code": "PATROL-12",
      "title": "Nightfold Patrol and Platform Log",
      "subtitle": "Robots, room gateways and remote sessions",
      "categoryLabel": "PATROL LOG",
      "date": "20 Nov 2026",
      "author": "Exported by Yusra Qadirani",
      "systemName": "Nightfold platform",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "text": "Nightfold platform events, 22 October to 13 November 2026, times in UTC. A selection of 20 events made for the museum at its request. NF-1 patrols the corridor, A and B. NF-2 patrols C.",
        "contextLabel": "Patrol log · Export note"
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "Patrol log · 23 Oct 00:31",
          "timestamp": "2026-10-23 00:31:08",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "NOISE",
          "target": "Main corridor, floor",
          "outcome": "NOTED",
          "detail": "Repeated knock near hatch D5, 9 minutes."
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "Patrol log · 23 Oct 02:18",
          "timestamp": "2026-10-23 02:18:40",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "DETECT_PERSON",
          "target": "Magazine A, bay 4",
          "outcome": "ALERT",
          "detail": "Match 0.58. Height 1.42 m, moving when NF-1 moves."
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "Patrol log · 27 Oct 03:10",
          "timestamp": "2026-10-27 03:10:15",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "NOISE",
          "target": "Main corridor, floor",
          "outcome": "NOTED",
          "detail": "Repeated knock near hatch D5, 12 minutes."
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "Patrol log · 28 Oct 22:41",
          "timestamp": "2026-10-28 22:41:52",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "DETECT_PERSON",
          "target": "Magazine B, bay 6",
          "outcome": "ALERT",
          "detail": "Match 0.83. Height 1.78 m, still for the whole pass. Surface 14 °C, room 14 °C."
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "Patrol log · 30 Oct 22:47",
          "timestamp": "2026-10-30 22:47:03",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "DETECT_PERSON",
          "target": "Magazine B, bay 6",
          "outcome": "ALERT",
          "detail": "Match 0.83. Height 1.78 m, still for the whole pass. Surface 14 °C, room 14 °C."
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "Patrol log · 4 Nov 02:31",
          "timestamp": "2026-11-04 02:31:19",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "DWELL",
          "target": "Mess room, tag W-01",
          "outcome": "NOTED",
          "detail": "Seated 12 min. Speech 0 min."
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "Patrol log · 5 Nov 23:54",
          "timestamp": "2026-11-05 23:54:27",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "NOISE",
          "target": "Main corridor, floor",
          "outcome": "NOTED",
          "detail": "Repeated knock near hatch D5, 7 minutes."
        },
        {
          "pinId": "d12-p09",
          "contextLabel": "Patrol log · 6 Nov 02:40",
          "timestamp": "2026-11-06 02:40:00",
          "actor": "NF-2",
          "sourceIp": "10.44.1.12",
          "action": "PATROL_START",
          "target": "Magazine C",
          "outcome": "OK",
          "detail": "Patrol 5 of 6. Planned route 188 m."
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "Patrol log · 6 Nov 02:52",
          "timestamp": "2026-11-06 02:52:33",
          "actor": "NF-2",
          "sourceIp": "10.44.1.12",
          "action": "PRESENCE",
          "target": "1987.41, C-07",
          "outcome": "CONFIRMED",
          "detail": "Code read at 0.6 m."
        },
        {
          "pinId": "d12-p11",
          "contextLabel": "Patrol log · 6 Nov 03:11",
          "timestamp": "2026-11-06 03:11:14",
          "actor": "NF-2",
          "sourceIp": "10.44.1.12",
          "action": "REPLAN",
          "target": "Bay C-14",
          "outcome": "RESUMED",
          "detail": "Path blocked. Stopped 2 min 6 s. Wheel load 3.1 times normal for 0.3 s. Backed off 22 cm. Contact count 0."
        },
        {
          "pinId": "d12-p12",
          "contextLabel": "Patrol log · 6 Nov 03:26",
          "timestamp": "2026-11-06 03:26:41",
          "actor": "NF-2",
          "sourceIp": "10.44.1.12",
          "action": "PATROL_END",
          "target": "Magazine C",
          "outcome": "OK",
          "detail": "Route 189 m. Objects 312 of 312."
        },
        {
          "pinId": "d12-p13",
          "contextLabel": "Patrol log · 7 Nov 15:20",
          "timestamp": "2026-11-07 15:20:36",
          "actor": "n.pettifold",
          "sourceIp": "198.51.100.24",
          "action": "REMOTE_DRIVE",
          "target": "NF-2",
          "outcome": "REFUSED",
          "detail": "No release code entered."
        },
        {
          "pinId": "d12-p14",
          "contextLabel": "Patrol log · 9 Nov 06:00",
          "timestamp": "2026-11-09 06:00:00",
          "actor": "system",
          "sourceIp": "10.44.1.5",
          "action": "REPORT_SEND",
          "target": "f.astbourne@skarrow.example",
          "outcome": "SENT",
          "detail": "Weekly digest 5. Sections: alerts, rooms, tag dwell."
        },
        {
          "pinId": "d12-p15",
          "contextLabel": "Patrol log · 9 Nov 10:05",
          "timestamp": "2026-11-09 10:05:12",
          "actor": "y.qadirani",
          "sourceIp": "198.51.100.31",
          "action": "REMOTE_DRIVE",
          "target": "NF-2",
          "outcome": "ALLOWED",
          "detail": "Release code given by l.ebbersley. Map edit, bay C-14, keep-out widened by 15 cm."
        },
        {
          "pinId": "d12-p16",
          "contextLabel": "Patrol log · 10 Nov 21:58",
          "timestamp": "2026-11-10 21:58:20",
          "actor": "G3",
          "sourceIp": "10.44.1.23",
          "action": "LINK",
          "target": "Gateway, mess room",
          "outcome": "DOWN",
          "detail": "Last sensor packet 21:55. Alert not configured."
        },
        {
          "pinId": "d12-p17",
          "contextLabel": "Patrol log · 11 Nov 02:56",
          "timestamp": "2026-11-11 02:56:44",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "DWELL",
          "target": "Mess room, tag W-02",
          "outcome": "NOTED",
          "detail": "Seated 46 min. Speech 11 min."
        },
        {
          "pinId": "d12-p18",
          "contextLabel": "Patrol log · 11 Nov 03:19",
          "timestamp": "2026-11-11 03:19:02",
          "actor": "NF-1",
          "sourceIp": "10.44.1.11",
          "action": "NOISE",
          "target": "Main corridor, floor",
          "outcome": "NOTED",
          "detail": "Repeated knock near hatch D5, 14 minutes."
        },
        {
          "pinId": "d12-p19",
          "contextLabel": "Patrol log · 11 Nov 07:12",
          "timestamp": "2026-11-11 07:12:09",
          "actor": "G3",
          "sourceIp": "10.44.1.23",
          "action": "LINK",
          "target": "Gateway, mess room",
          "outcome": "UP",
          "detail": "Down 9 h 13 min."
        },
        {
          "pinId": "d12-p20",
          "contextLabel": "Patrol log · 13 Nov 01:20",
          "timestamp": "2026-11-13 01:20:10",
          "actor": "system",
          "sourceIp": "10.44.1.5",
          "action": "MAINS",
          "target": "Whole site",
          "outcome": "LOST",
          "detail": "Robots returned to docks. Platform on battery."
        },
        {
          "pinId": "d12-p21",
          "contextLabel": "Patrol log · 13 Nov 01:47",
          "timestamp": "2026-11-13 01:47:55",
          "actor": "system",
          "sourceIp": "10.44.1.5",
          "action": "MAINS",
          "target": "Whole site",
          "outcome": "BACK",
          "detail": "Patrols resumed 02:00."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-13",
      "code": "DOOR-13",
      "title": "Door Record, October and November 2026",
      "subtitle": "Museum door system, separate from Nightfold",
      "categoryLabel": "DOOR RECORD",
      "date": "18 Nov 2026",
      "author": "Exported by Colm Ashgrave",
      "systemName": "Skarrow door controller",
      "queryWindowPin": {
        "pinId": "d13-p01",
        "text": "Skarrow door system, times in UTC. Every event at D4 between 17:00 on 5 November and 09:00 on 6 November is shown. The other rows are a selection. D4 needs two different cards to open.",
        "contextLabel": "Door record · Export note"
      },
      "entries": [
        {
          "pinId": "d13-p02",
          "contextLabel": "Door record · 22 Oct 15:12",
          "timestamp": "2026-10-22 15:12:30",
          "actor": "l.ebbersley + i.tarrantine",
          "sourceIp": "10.44.2.4",
          "action": "OPEN",
          "target": "D4 Magazine C",
          "outcome": "OK",
          "detail": "Two cards. Closed 16:05."
        },
        {
          "pinId": "d13-p03",
          "contextLabel": "Door record · 24 Oct 22:31",
          "timestamp": "2026-10-24 22:31:02",
          "actor": "t.wrenshaw",
          "sourceIp": "10.44.2.9",
          "action": "ROUND_POINT",
          "target": "Corridor, far end",
          "outcome": "OK",
          "detail": "Card touched."
        },
        {
          "pinId": "d13-p04",
          "contextLabel": "Door record · 24 Oct 23:32",
          "timestamp": "2026-10-24 23:32:15",
          "actor": "t.wrenshaw",
          "sourceIp": "10.44.2.9",
          "action": "ROUND_POINT",
          "target": "Corridor, far end",
          "outcome": "OK",
          "detail": "Card touched."
        },
        {
          "pinId": "d13-p05",
          "contextLabel": "Door record · 25 Oct 00:31",
          "timestamp": "2026-10-25 00:31:44",
          "actor": "t.wrenshaw",
          "sourceIp": "10.44.2.9",
          "action": "ROUND_POINT",
          "target": "Corridor, far end",
          "outcome": "OK",
          "detail": "Card touched."
        },
        {
          "pinId": "d13-p06",
          "contextLabel": "Door record · 25 Oct 01:30",
          "timestamp": "2026-10-25 01:30:51",
          "actor": "t.wrenshaw",
          "sourceIp": "10.44.2.9",
          "action": "ROUND_POINT",
          "target": "Corridor, far end",
          "outcome": "OK",
          "detail": "Card touched."
        },
        {
          "pinId": "d13-p07",
          "contextLabel": "Door record · 25 Oct 02:32",
          "timestamp": "2026-10-25 02:32:08",
          "actor": "t.wrenshaw",
          "sourceIp": "10.44.2.9",
          "action": "ROUND_POINT",
          "target": "Corridor, far end",
          "outcome": "OK",
          "detail": "Card touched."
        },
        {
          "pinId": "d13-p08",
          "contextLabel": "Door record · 27 Oct 05:58",
          "timestamp": "2026-10-27 05:58:20",
          "actor": "t.wrenshaw",
          "sourceIp": "10.44.2.1",
          "action": "OPEN",
          "target": "D1 Yard door",
          "outcome": "OK",
          "detail": "Opened from inside."
        },
        {
          "pinId": "d13-p09",
          "contextLabel": "Door record · 2 Nov 14:05",
          "timestamp": "2026-11-02 14:05:39",
          "actor": "l.ebbersley + day attendant",
          "sourceIp": "10.44.2.4",
          "action": "OPEN",
          "target": "D4 Magazine C",
          "outcome": "OK",
          "detail": "Two cards. Closed 14:19."
        },
        {
          "pinId": "d13-p10",
          "contextLabel": "Door record · 5 Nov 17:18",
          "timestamp": "2026-11-05 17:18:05",
          "actor": "i.tarrantine + l.ebbersley",
          "sourceIp": "10.44.2.4",
          "action": "OPEN",
          "target": "D4 Magazine C",
          "outcome": "OK",
          "detail": "Two cards."
        },
        {
          "pinId": "d13-p11",
          "contextLabel": "Door record · 5 Nov 17:36",
          "timestamp": "2026-11-05 17:36:12",
          "actor": "i.tarrantine + l.ebbersley",
          "sourceIp": "10.44.2.4",
          "action": "CLOSE",
          "target": "D4 Magazine C",
          "outcome": "LOCKED",
          "detail": "Two cards out. Seal good."
        },
        {
          "pinId": "d13-p12",
          "contextLabel": "Door record · 6 Nov 03:01",
          "timestamp": "2026-11-06 03:01:27",
          "actor": "d.garrowby",
          "sourceIp": "10.44.2.9",
          "action": "ROUND_POINT",
          "target": "Corridor, far end",
          "outcome": "OK",
          "detail": "Card touched."
        },
        {
          "pinId": "d13-p13",
          "contextLabel": "Door record · 6 Nov 08:29",
          "timestamp": "2026-11-06 08:29:40",
          "actor": "i.tarrantine + d.garrowby",
          "sourceIp": "10.44.2.4",
          "action": "OPEN",
          "target": "D4 Magazine C",
          "outcome": "OK",
          "detail": "Two cards."
        },
        {
          "pinId": "d13-p14",
          "contextLabel": "Door record · 10 Nov 23:12",
          "timestamp": "2026-11-10 23:12:18",
          "actor": "t.wrenshaw",
          "sourceIp": "10.44.2.4",
          "action": "OPEN",
          "target": "D4 Magazine C",
          "outcome": "REFUSED",
          "detail": "One card. Second card not shown."
        },
        {
          "pinId": "d13-p15",
          "contextLabel": "Door record · 11 Nov 08:52",
          "timestamp": "2026-11-11 08:52:47",
          "actor": "i.tarrantine + l.ebbersley",
          "sourceIp": "10.44.2.4",
          "action": "OPEN",
          "target": "D4 Magazine C",
          "outcome": "OK",
          "detail": "Two cards."
        },
        {
          "pinId": "d13-p16",
          "contextLabel": "Door record · 11 Nov 10:00",
          "timestamp": "2026-11-11 10:00:04",
          "actor": "fire panel",
          "sourceIp": "10.44.2.30",
          "action": "RELEASE",
          "target": "D2 and D3",
          "outcome": "SHUT",
          "detail": "Weekly test. Both doors dropped in 4 s."
        },
        {
          "pinId": "d13-p17",
          "contextLabel": "Door record · 13 Nov 01:20",
          "timestamp": "2026-11-13 01:20:10",
          "actor": "system",
          "sourceIp": "10.44.2.2",
          "action": "MAINS_LOST",
          "target": "All doors",
          "outcome": "LOCKED",
          "detail": "On battery. Mains back 01:47. No door opened."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-14",
      "code": "ALERT-14",
      "title": "Trial Alert Ledger",
      "subtitle": "Remote room, Swindon",
      "categoryLabel": "ALERT LEDGER",
      "date": "16 Nov 2026",
      "author": "Noel Pettifold",
      "headerNotePin": {
        "pinId": "d14-p01",
        "text": "Alerts by trial week, all robots and sensors. Code 10: closed from the camera. Code 20: closed after the robot looked again. Code 30: closed on word from site. Wait is the time from alert to first answer.",
        "contextLabel": "Alert ledger · Heading"
      },
      "columns": [
        "Week from",
        "Alerts",
        "Code 10",
        "Code 20",
        "Code 30",
        "Longest wait by day",
        "Longest wait by night"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "text": "5 October",
              "contextLabel": "Alert ledger · week one, week"
            },
            {
              "pinId": "d14-p03",
              "text": "12",
              "contextLabel": "Alert ledger · week one, alerts"
            },
            {
              "pinId": "d14-p04",
              "text": "4",
              "contextLabel": "Alert ledger · week one, code 10"
            },
            {
              "pinId": "d14-p05",
              "text": "3",
              "contextLabel": "Alert ledger · week one, code 20"
            },
            {
              "pinId": "d14-p06",
              "text": "5",
              "contextLabel": "Alert ledger · week one, code 30"
            },
            {
              "pinId": "d14-p07",
              "text": "1 min",
              "contextLabel": "Alert ledger · week one, daytime wait"
            },
            {
              "pinId": "d14-p08",
              "text": "9 min",
              "contextLabel": "Alert ledger · week one, overnight wait"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p09",
              "text": "12 October",
              "contextLabel": "Alert ledger · week two, week"
            },
            {
              "pinId": "d14-p10",
              "text": "9",
              "contextLabel": "Alert ledger · week two, alerts"
            },
            {
              "pinId": "d14-p11",
              "text": "2",
              "contextLabel": "Alert ledger · week two, code 10"
            },
            {
              "pinId": "d14-p12",
              "text": "2",
              "contextLabel": "Alert ledger · week two, code 20"
            },
            {
              "pinId": "d14-p13",
              "text": "5",
              "contextLabel": "Alert ledger · week two, code 30"
            },
            {
              "pinId": "d14-p14",
              "text": "2 min",
              "contextLabel": "Alert ledger · week two, daytime wait"
            },
            {
              "pinId": "d14-p15",
              "text": "14 min",
              "contextLabel": "Alert ledger · week two, overnight wait"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p16",
              "text": "19 October",
              "contextLabel": "Alert ledger · week three, week"
            },
            {
              "pinId": "d14-p17",
              "text": "10",
              "contextLabel": "Alert ledger · week three, alerts"
            },
            {
              "pinId": "d14-p18",
              "text": "2",
              "contextLabel": "Alert ledger · week three, code 10"
            },
            {
              "pinId": "d14-p19",
              "text": "3",
              "contextLabel": "Alert ledger · week three, code 20"
            },
            {
              "pinId": "d14-p20",
              "text": "5",
              "contextLabel": "Alert ledger · week three, code 30"
            },
            {
              "pinId": "d14-p21",
              "text": "1 min",
              "contextLabel": "Alert ledger · week three, daytime wait"
            },
            {
              "pinId": "d14-p22",
              "text": "11 min",
              "contextLabel": "Alert ledger · week three, overnight wait"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p23",
              "text": "26 October",
              "contextLabel": "Alert ledger · week four, week"
            },
            {
              "pinId": "d14-p24",
              "text": "11",
              "contextLabel": "Alert ledger · week four, alerts"
            },
            {
              "pinId": "d14-p25",
              "text": "1",
              "contextLabel": "Alert ledger · week four, code 10"
            },
            {
              "pinId": "d14-p26",
              "text": "3",
              "contextLabel": "Alert ledger · week four, code 20"
            },
            {
              "pinId": "d14-p27",
              "text": "7",
              "contextLabel": "Alert ledger · week four, code 30"
            },
            {
              "pinId": "d14-p28",
              "text": "1 min",
              "contextLabel": "Alert ledger · week four, daytime wait"
            },
            {
              "pinId": "d14-p29",
              "text": "16 min",
              "contextLabel": "Alert ledger · week four, overnight wait"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d14-p30",
              "text": "2 November",
              "contextLabel": "Alert ledger · week five, week"
            },
            {
              "pinId": "d14-p31",
              "text": "11",
              "contextLabel": "Alert ledger · week five, alerts"
            },
            {
              "pinId": "d14-p32",
              "text": "2",
              "contextLabel": "Alert ledger · week five, code 10"
            },
            {
              "pinId": "d14-p33",
              "text": "2",
              "contextLabel": "Alert ledger · week five, code 20"
            },
            {
              "pinId": "d14-p34",
              "text": "7",
              "contextLabel": "Alert ledger · week five, code 30"
            },
            {
              "pinId": "d14-p35",
              "text": "2 min",
              "contextLabel": "Alert ledger · week five, daytime wait"
            },
            {
              "pinId": "d14-p36",
              "text": "12 min",
              "contextLabel": "Alert ledger · week five, overnight wait"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d14-p37",
              "text": "9 November",
              "contextLabel": "Alert ledger · week six, week"
            },
            {
              "pinId": "d14-p38",
              "text": "8",
              "contextLabel": "Alert ledger · week six, alerts"
            },
            {
              "pinId": "d14-p39",
              "text": "1",
              "contextLabel": "Alert ledger · week six, code 10"
            },
            {
              "pinId": "d14-p40",
              "text": "1",
              "contextLabel": "Alert ledger · week six, code 20"
            },
            {
              "pinId": "d14-p41",
              "text": "6",
              "contextLabel": "Alert ledger · week six, code 30"
            },
            {
              "pinId": "d14-p42",
              "text": "1 min",
              "contextLabel": "Alert ledger · week six, daytime wait"
            },
            {
              "pinId": "d14-p43",
              "text": "19 min",
              "contextLabel": "Alert ledger · week six, overnight wait"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-15",
      "code": "ROOM-15",
      "title": "Room Screen Export, Night of 10 November",
      "subtitle": "Magazines A and C",
      "categoryLabel": "SENSOR EXPORT",
      "date": "18 Nov 2026",
      "author": "Exported by Noel Pettifold",
      "headerNotePin": {
        "pinId": "d15-p01",
        "text": "Relative humidity as shown on the Nightfold screen, on the hour, 10 to 11 November 2026. Times in UTC. Alert limits 45% and 60%.",
        "contextLabel": "Room screen · Heading"
      },
      "columns": [
        "Hour",
        "Magazine A",
        "Magazine C",
        "Status shown"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d15-p02",
              "text": "20:00",
              "contextLabel": "Room screen · 20:00, hour"
            },
            {
              "pinId": "d15-p03",
              "text": "53.1%",
              "contextLabel": "Room screen · 20:00, Magazine A"
            },
            {
              "pinId": "d15-p04",
              "text": "51.2%",
              "contextLabel": "Room screen · 20:00, Magazine C"
            },
            {
              "pinId": "d15-p05",
              "text": "Live",
              "contextLabel": "Room screen · 20:00, status"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d15-p06",
              "text": "21:00",
              "contextLabel": "Room screen · 21:00, hour"
            },
            {
              "pinId": "d15-p07",
              "text": "53.3%",
              "contextLabel": "Room screen · 21:00, Magazine A"
            },
            {
              "pinId": "d15-p08",
              "text": "51.7%",
              "contextLabel": "Room screen · 21:00, Magazine C"
            },
            {
              "pinId": "d15-p09",
              "text": "Live",
              "contextLabel": "Room screen · 21:00, status"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d15-p10",
              "text": "22:00",
              "contextLabel": "Room screen · 22:00, hour"
            },
            {
              "pinId": "d15-p11",
              "text": "53.2%",
              "contextLabel": "Room screen · 22:00, Magazine A"
            },
            {
              "pinId": "d15-p12",
              "text": "51.4%",
              "contextLabel": "Room screen · 22:00, Magazine C"
            },
            {
              "pinId": "d15-p13",
              "text": "Live",
              "contextLabel": "Room screen · 22:00, status"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d15-p14",
              "text": "23:00",
              "contextLabel": "Room screen · 23:00, hour"
            },
            {
              "pinId": "d15-p15",
              "text": "53.6%",
              "contextLabel": "Room screen · 23:00, Magazine A"
            },
            {
              "pinId": "d15-p16",
              "text": "51.4%",
              "contextLabel": "Room screen · 23:00, Magazine C"
            },
            {
              "pinId": "d15-p17",
              "text": "Live",
              "contextLabel": "Room screen · 23:00, status"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d15-p18",
              "text": "00:00",
              "contextLabel": "Room screen · 00:00, hour"
            },
            {
              "pinId": "d15-p19",
              "text": "53.9%",
              "contextLabel": "Room screen · 00:00, Magazine A"
            },
            {
              "pinId": "d15-p20",
              "text": "51.4%",
              "contextLabel": "Room screen · 00:00, Magazine C"
            },
            {
              "pinId": "d15-p21",
              "text": "Live",
              "contextLabel": "Room screen · 00:00, status"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d15-p22",
              "text": "01:00",
              "contextLabel": "Room screen · 01:00, hour"
            },
            {
              "pinId": "d15-p23",
              "text": "53.7%",
              "contextLabel": "Room screen · 01:00, Magazine A"
            },
            {
              "pinId": "d15-p24",
              "text": "51.4%",
              "contextLabel": "Room screen · 01:00, Magazine C"
            },
            {
              "pinId": "d15-p25",
              "text": "Live",
              "contextLabel": "Room screen · 01:00, status"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d15-p26",
              "text": "02:00",
              "contextLabel": "Room screen · 02:00, hour"
            },
            {
              "pinId": "d15-p27",
              "text": "54.0%",
              "contextLabel": "Room screen · 02:00, Magazine A"
            },
            {
              "pinId": "d15-p28",
              "text": "51.4%",
              "contextLabel": "Room screen · 02:00, Magazine C"
            },
            {
              "pinId": "d15-p29",
              "text": "Live",
              "contextLabel": "Room screen · 02:00, status"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d15-p30",
              "text": "03:00",
              "contextLabel": "Room screen · 03:00, hour"
            },
            {
              "pinId": "d15-p31",
              "text": "54.2%",
              "contextLabel": "Room screen · 03:00, Magazine A"
            },
            {
              "pinId": "d15-p32",
              "text": "51.4%",
              "contextLabel": "Room screen · 03:00, Magazine C"
            },
            {
              "pinId": "d15-p33",
              "text": "Live",
              "contextLabel": "Room screen · 03:00, status"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d15-p34",
              "text": "04:00",
              "contextLabel": "Room screen · 04:00, hour"
            },
            {
              "pinId": "d15-p35",
              "text": "54.1%",
              "contextLabel": "Room screen · 04:00, Magazine A"
            },
            {
              "pinId": "d15-p36",
              "text": "51.4%",
              "contextLabel": "Room screen · 04:00, Magazine C"
            },
            {
              "pinId": "d15-p37",
              "text": "Live",
              "contextLabel": "Room screen · 04:00, status"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d15-p38",
              "text": "05:00",
              "contextLabel": "Room screen · 05:00, hour"
            },
            {
              "pinId": "d15-p39",
              "text": "53.8%",
              "contextLabel": "Room screen · 05:00, Magazine A"
            },
            {
              "pinId": "d15-p40",
              "text": "51.4%",
              "contextLabel": "Room screen · 05:00, Magazine C"
            },
            {
              "pinId": "d15-p41",
              "text": "Live",
              "contextLabel": "Room screen · 05:00, status"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d15-p42",
              "text": "06:00",
              "contextLabel": "Room screen · 06:00, hour"
            },
            {
              "pinId": "d15-p43",
              "text": "53.9%",
              "contextLabel": "Room screen · 06:00, Magazine A"
            },
            {
              "pinId": "d15-p44",
              "text": "51.4%",
              "contextLabel": "Room screen · 06:00, Magazine C"
            },
            {
              "pinId": "d15-p45",
              "text": "Live",
              "contextLabel": "Room screen · 06:00, status"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d15-p46",
              "text": "07:00",
              "contextLabel": "Room screen · 07:00, hour"
            },
            {
              "pinId": "d15-p47",
              "text": "53.5%",
              "contextLabel": "Room screen · 07:00, Magazine A"
            },
            {
              "pinId": "d15-p48",
              "text": "51.4%",
              "contextLabel": "Room screen · 07:00, Magazine C"
            },
            {
              "pinId": "d15-p49",
              "text": "Live",
              "contextLabel": "Room screen · 07:00, status"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d15-p50",
              "text": "08:00",
              "contextLabel": "Room screen · 08:00, hour"
            },
            {
              "pinId": "d15-p51",
              "text": "53.4%",
              "contextLabel": "Room screen · 08:00, Magazine A"
            },
            {
              "pinId": "d15-p52",
              "text": "62.6%",
              "contextLabel": "Room screen · 08:00, Magazine C"
            },
            {
              "pinId": "d15-p53",
              "text": "Alert: high",
              "contextLabel": "Room screen · 08:00, status"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d15-p54",
              "text": "09:00",
              "contextLabel": "Room screen · 09:00, hour"
            },
            {
              "pinId": "d15-p55",
              "text": "53.2%",
              "contextLabel": "Room screen · 09:00, Magazine A"
            },
            {
              "pinId": "d15-p56",
              "text": "62.9%",
              "contextLabel": "Room screen · 09:00, Magazine C"
            },
            {
              "pinId": "d15-p57",
              "text": "Alert: high",
              "contextLabel": "Room screen · 09:00, status"
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-16",
      "code": "BENCH-16",
      "title": "Conservator’s Bench Notebook",
      "subtitle": "Pages from 29 October to 11 November 2026",
      "categoryLabel": "BENCH NOTEBOOK",
      "date": "11 Nov 2026",
      "author": "Dr Ishbel Tarrantine",
      "meetingLocation": "Conservation lab, Skarrow Ness",
      "attendeesPin": {
        "pinId": "d16-p01",
        "text": "I. Tarrantine. If found, return to the lab. Do not read the poem on the last page.",
        "contextLabel": "Notebook · Flyleaf"
      },
      "agendaItems": [
        {
          "heading": "29 October",
          "entries": [
            {
              "pinId": "d16-p02",
              "text": "L2026.7. The one-hour test the lender allows. Hung the weight, three turns on the key, ran it from ten to eleven. Sweet, even beat. Stilled the pendulum by hand. Hands back to four o’clock exactly.",
              "contextLabel": "Notebook · Clock test"
            },
            {
              "pinId": "d16-p03",
              "text": "Weight left hanging, since taking it off and on is worse for the line. So it will go if anyone sets it swinging. Case locked, key to Lucian. Plinth waxed, not a mark on it.",
              "contextLabel": "Notebook · Clock state"
            },
            {
              "pinId": "d16-p04",
              "text": "Moth traps: B two, A none, C none. Relieved about C.",
              "contextLabel": "Notebook · Moth traps"
            }
          ]
        },
        {
          "heading": "5 November",
          "entries": [
            {
              "pinId": "d16-p05",
              "text": "17:20. Into C with Lucian for the barometer label. Clock standing at four. Lights off, sealed by 17:36.",
              "contextLabel": "Notebook · Evening look"
            }
          ]
        },
        {
          "heading": "6 November",
          "entries": [
            {
              "pinId": "d16-p06",
              "text": "08:32. It is going. By my phone 08:32, by the dial 9:21. Case still locked. I held my breath, which is not a conservation method.",
              "contextLabel": "Notebook · Clock going"
            },
            {
              "pinId": "d16-p07",
              "text": "Stood ten minutes with the phone beside it. It keeps time to the second. Stopped it at 08:44 and put it back to four.",
              "contextLabel": "Notebook · Clock rate"
            },
            {
              "pinId": "d16-p08",
              "text": "New grey scuff on the left side of the plinth, 11 cm from the floor, 5 cm long. Wax broken, wood sound. No damage I can find to the movement.",
              "contextLabel": "Notebook · Plinth mark"
            }
          ]
        },
        {
          "heading": "11 November",
          "entries": [
            {
              "pinId": "d16-p09",
              "text": "C, off my own paper chart recorder: 51% at ten last night, 54 at midnight, 58 at two, 62 at four, 64 at six. It has hung on that wall since 1988 and I trust it more than most people.",
              "contextLabel": "Notebook · Paper chart"
            },
            {
              "pinId": "d16-p10",
              "text": "The drier in C had cut out with its tank full. The drain backs up on big tides. Emptied it, reset 09:10. 55% by lunch.",
              "contextLabel": "Notebook · Drier"
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d16-p11",
          "text": "Ask Colm about the drain again. Order wax. Ask Lucian what we tell Miss Stroudmoor about the humidity.",
          "contextLabel": "Notebook · To do"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-17",
      "code": "ROTA-17",
      "title": "Remote Room Desk Rota",
      "subtitle": "Week 46",
      "categoryLabel": "STAFF ROTA",
      "date": "05 Nov 2026",
      "author": "Noel Pettifold",
      "headerNotePin": {
        "pinId": "d17-p01",
        "text": "Remote room, week of Monday 9 to Sunday 15 November 2026. Desk 1 and Desk 2. E is 06:00 to 14:00, L is 14:00 to 22:00, N is 22:00 to 06:00. All seven operators are listed. Manager on call from home: Noel.",
        "contextLabel": "Desk rota · Heading"
      },
      "columns": [
        "Operator",
        "Shifts",
        "Total",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d17-p02",
              "text": "K. Wrenshaw",
              "contextLabel": "Desk rota · row one, name"
            },
            {
              "pinId": "d17-p03",
              "text": "Mon N, Tue N, Wed N, Thu N, Fri N",
              "contextLabel": "Desk rota · row one, shifts"
            },
            {
              "pinId": "d17-p04",
              "text": "5",
              "contextLabel": "Desk rota · row one, total"
            },
            {
              "pinId": "d17-p05",
              "text": "Asked for nights",
              "contextLabel": "Desk rota · row one, remarks"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d17-p06",
              "text": "P. Harbisher",
              "contextLabel": "Desk rota · row two, name"
            },
            {
              "pinId": "d17-p07",
              "text": "Tue L, Wed L, Fri E, Sat N, Sun N",
              "contextLabel": "Desk rota · row two, shifts"
            },
            {
              "pinId": "d17-p08",
              "text": "5",
              "contextLabel": "Desk rota · row two, total"
            },
            {
              "pinId": "d17-p09",
              "text": "Swap agreed with Kezia",
              "contextLabel": "Desk rota · row two, remarks"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d17-p10",
              "text": "J. Tolcarne",
              "contextLabel": "Desk rota · row three, name"
            },
            {
              "pinId": "d17-p11",
              "text": "Mon L, Tue L, Wed L, Thu L, Fri L",
              "contextLabel": "Desk rota · row three, shifts"
            },
            {
              "pinId": "d17-p12",
              "text": "5",
              "contextLabel": "Desk rota · row three, total"
            },
            {
              "pinId": "d17-p13",
              "text": "–",
              "contextLabel": "Desk rota · row three, remarks"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d17-p14",
              "text": "L. Quayling",
              "contextLabel": "Desk rota · row four, name"
            },
            {
              "pinId": "d17-p15",
              "text": "Mon L, Thu L, Fri L, Sat L, Sun L",
              "contextLabel": "Desk rota · row four, shifts"
            },
            {
              "pinId": "d17-p16",
              "text": "5",
              "contextLabel": "Desk rota · row four, total"
            },
            {
              "pinId": "d17-p17",
              "text": "Dentist Tuesday",
              "contextLabel": "Desk rota · row four, remarks"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d17-p18",
              "text": "M. Sollenby",
              "contextLabel": "Desk rota · row five, name"
            },
            {
              "pinId": "d17-p19",
              "text": "Mon E, Tue E, Thu E, Sat L, Sun L",
              "contextLabel": "Desk rota · row five, shifts"
            },
            {
              "pinId": "d17-p20",
              "text": "5",
              "contextLabel": "Desk rota · row five, total"
            },
            {
              "pinId": "d17-p21",
              "text": "–",
              "contextLabel": "Desk rota · row five, remarks"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d17-p22",
              "text": "D. Ostrick",
              "contextLabel": "Desk rota · row six, name"
            },
            {
              "pinId": "d17-p23",
              "text": "Mon E, Tue E, Wed E, Sat E, Sun E",
              "contextLabel": "Desk rota · row six, shifts"
            },
            {
              "pinId": "d17-p24",
              "text": "5",
              "contextLabel": "Desk rota · row six, total"
            },
            {
              "pinId": "d17-p25",
              "text": "First aider",
              "contextLabel": "Desk rota · row six, remarks"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d17-p26",
              "text": "A. Brindlow",
              "contextLabel": "Desk rota · row seven, name"
            },
            {
              "pinId": "d17-p27",
              "text": "Wed E, Thu E, Fri E, Sat E, Sun E",
              "contextLabel": "Desk rota · row seven, shifts"
            },
            {
              "pinId": "d17-p28",
              "text": "5",
              "contextLabel": "Desk rota · row seven, total"
            },
            {
              "pinId": "d17-p29",
              "text": "Learning the boatyard",
              "contextLabel": "Desk rota · row seven, remarks"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-18",
      "code": "CALL-18",
      "title": "Keyholder Call-out Sheet",
      "subtitle": "Breckmoor Response Ltd",
      "categoryLabel": "CALL-OUT SHEET",
      "date": "16 Nov 2026",
      "author": "Breckmoor Response control room",
      "headerNotePin": {
        "pinId": "d18-p01",
        "text": "Jobs for Gloamwright at Skarrow, October and November 2026. Clock times as on the day. Skarrow has two scan points, SN1 and SN2. Attendance is counted from the call to the first scan at either point.",
        "contextLabel": "Call-out sheet · Heading"
      },
      "columns": [
        "Job",
        "Called",
        "First scan",
        "Point",
        "Attendance",
        "Reason",
        "Finished"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d18-p02",
              "text": "BR-2207",
              "contextLabel": "Call-out sheet · job one, job"
            },
            {
              "pinId": "d18-p03",
              "text": "20 October, 19:05",
              "contextLabel": "Call-out sheet · job one, called"
            },
            {
              "pinId": "d18-p04",
              "text": "19:36",
              "contextLabel": "Call-out sheet · job one, first scan"
            },
            {
              "pinId": "d18-p05",
              "text": "SN2",
              "contextLabel": "Call-out sheet · job one, point"
            },
            {
              "pinId": "d18-p06",
              "text": "31 min",
              "contextLabel": "Call-out sheet · job one, attendance"
            },
            {
              "pinId": "d18-p07",
              "text": "Yard light fault",
              "contextLabel": "Call-out sheet · job one, reason"
            },
            {
              "pinId": "d18-p08",
              "text": "19:55",
              "contextLabel": "Call-out sheet · job one, finished"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d18-p09",
              "text": "BR-2219",
              "contextLabel": "Call-out sheet · job two, job"
            },
            {
              "pinId": "d18-p10",
              "text": "27 October, 03:05",
              "contextLabel": "Call-out sheet · job two, called"
            },
            {
              "pinId": "d18-p11",
              "text": "03:41",
              "contextLabel": "Call-out sheet · job two, first scan"
            },
            {
              "pinId": "d18-p12",
              "text": "SN1",
              "contextLabel": "Call-out sheet · job two, point"
            },
            {
              "pinId": "d18-p13",
              "text": "36 min",
              "contextLabel": "Call-out sheet · job two, attendance"
            },
            {
              "pinId": "d18-p14",
              "text": "Yard gate alarm",
              "contextLabel": "Call-out sheet · job two, reason"
            },
            {
              "pinId": "d18-p15",
              "text": "06:40",
              "contextLabel": "Call-out sheet · job two, finished"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d18-p16",
              "text": "BR-2240",
              "contextLabel": "Call-out sheet · job three, job"
            },
            {
              "pinId": "d18-p17",
              "text": "8 November, 19:10",
              "contextLabel": "Call-out sheet · job three, called"
            },
            {
              "pinId": "d18-p18",
              "text": "19:48",
              "contextLabel": "Call-out sheet · job three, first scan"
            },
            {
              "pinId": "d18-p19",
              "text": "SN2",
              "contextLabel": "Call-out sheet · job three, point"
            },
            {
              "pinId": "d18-p20",
              "text": "38 min",
              "contextLabel": "Call-out sheet · job three, attendance"
            },
            {
              "pinId": "d18-p21",
              "text": "Alarm test, planned",
              "contextLabel": "Call-out sheet · job three, reason"
            },
            {
              "pinId": "d18-p22",
              "text": "20:15",
              "contextLabel": "Call-out sheet · job three, finished"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-19",
      "code": "FILE-19",
      "title": "Company Record: Larkholt Assurance Ltd",
      "subtitle": "Extract from public filings",
      "categoryLabel": "COMPANY RECORD",
      "date": "24 Nov 2026",
      "author": "Finance office",
      "headerNotePin": {
        "pinId": "d19-p01",
        "text": "Public register entries for Larkholt Assurance Ltd, looked up 24 November 2026 by Skarrow Museums Trust, Finance.",
        "contextLabel": "Company record · Heading"
      },
      "columns": [
        "Entry",
        "Detail",
        "Filed"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d19-p02",
              "text": "Status",
              "contextLabel": "Company record · line one, entry"
            },
            {
              "pinId": "d19-p03",
              "text": "Active. Private company limited by shares, Reading",
              "contextLabel": "Company record · line one, detail"
            },
            {
              "pinId": "d19-p04",
              "text": "9 March 2024",
              "contextLabel": "Company record · line one, filed"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d19-p05",
              "text": "Directors",
              "contextLabel": "Company record · line two, entry"
            },
            {
              "pinId": "d19-p06",
              "text": "Hester Vandling; Sindre Aakvoll",
              "contextLabel": "Company record · line two, detail"
            },
            {
              "pinId": "d19-p07",
              "text": "9 March 2024",
              "contextLabel": "Company record · line two, filed"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d19-p08",
              "text": "Shareholders",
              "contextLabel": "Company record · line three, entry"
            },
            {
              "pinId": "d19-p09",
              "text": "Norrbakk Mobility AS, Bodø, Norway: 80 of 100 shares. Hester Vandling: 20 of 100 shares",
              "contextLabel": "Company record · line three, detail"
            },
            {
              "pinId": "d19-p10",
              "text": "21 March 2026",
              "contextLabel": "Company record · line three, filed"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d19-p11",
              "text": "Accounts",
              "contextLabel": "Company record · line four, entry"
            },
            {
              "pinId": "d19-p12",
              "text": "Small company accounts to 31 March 2026. Four employees",
              "contextLabel": "Company record · line four, detail"
            },
            {
              "pinId": "d19-p13",
              "text": "2 October 2026",
              "contextLabel": "Company record · line four, filed"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d19-p14",
              "text": "Nature of business",
              "contextLabel": "Company record · line five, entry"
            },
            {
              "pinId": "d19-p15",
              "text": "Technical testing and analysis",
              "contextLabel": "Company record · line five, detail"
            },
            {
              "pinId": "d19-p16",
              "text": "9 March 2024",
              "contextLabel": "Company record · line five, filed"
            }
          ]
        }
      ]
    },
    {
      "kind": "brief",
      "id": "doc-20",
      "code": "PAPER-20",
      "title": "Night Cover at Skarrow Ness: Savings Paper",
      "subtitle": "Draft 3, for the Loans Committee",
      "categoryLabel": "INTERNAL PAPER",
      "date": "18 Nov 2026",
      "author": "Fenwick Astbourne",
      "fromRole": "Fenwick Astbourne, Director of Operations",
      "toRole": "Loans Committee",
      "metadataRows": [
        {
          "label": "Night watch today",
          "valuePin": {
            "pinId": "d20-p01",
            "text": "£101,600 a year: two posts, relief cover and mileage",
            "contextLabel": "Savings paper · Present cost"
          }
        },
        {
          "label": "Nightfold",
          "valuePin": {
            "pinId": "d20-p02",
            "text": "£84,000 a year for three years, keyholder calls included. Gloamwright’s offer lapses if either guard post is kept",
            "contextLabel": "Savings paper · New cost"
          }
        },
        {
          "label": "Saving",
          "valuePin": {
            "pinId": "d20-p03",
            "text": "£17,600 a year, from the first full year, once both posts have ended. Nothing if one is kept",
            "contextLabel": "Savings paper · Saving"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d20-p04",
          "text": "I like Dilys and Tobiah. I also have a roof at Harbour Street that lets in the weather. Three years of the saving would pay for about half of it.",
          "contextLabel": "Savings paper · First paragraph"
        },
        {
          "pinId": "d20-p05",
          "text": "We are not losing as much as people think. On the figures I have, W-02 was seated in the mess room for more than 40 minutes after 02:00 on 11 of 21 nights. For W-01 it was 4 of 21.",
          "contextLabel": "Savings paper · Second paragraph"
        },
        {
          "pinId": "d20-p06",
          "text": "The handwritten book is not a record I would lean on. On 24 October it lists five rounds, two of them at the same time.",
          "contextLabel": "Savings paper · Third paragraph"
        },
        {
          "pinId": "d20-p07",
          "text": "If the committee agrees, I open consultation with the union on 2 December. If that ends as I expect, the last night on site would be 31 January 2027, and the notice period would be worked by day at Harbour Street.",
          "contextLabel": "Savings paper · Fourth paragraph"
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-21",
      "code": "DPIA-21",
      "title": "Data Protection Impact Assessment: Patrol Robots",
      "subtitle": "Skarrow Museums Trust, with checks added during the trial",
      "categoryLabel": "DPIA",
      "date": "20 Oct 2026",
      "author": "Trust data protection lead",
      "docControl": {
        "versionPin": {
          "pinId": "d21-p01",
          "text": "Version 1.1. Approved 28 September 2026, clause 2.1 check added 20 October 2026",
          "contextLabel": "DPIA · Version"
        },
        "ownerPin": {
          "pinId": "d21-p02",
          "text": "Owner: Rosalind Umfrett, Head of Collections Care",
          "contextLabel": "DPIA · Owner"
        },
        "reviewCyclePin": {
          "pinId": "d21-p03",
          "text": "Review before any contract, or sooner if the purpose changes",
          "contextLabel": "DPIA · Review"
        },
        "classificationPin": {
          "pinId": "d21-p04",
          "text": "Internal. Copy given to both guards on 30 September 2026",
          "contextLabel": "DPIA · Classification"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Purpose",
          "clauses": [
            {
              "pinId": "d21-p05",
              "text": "The robots are here to notice fire, water, intruders and falling objects. They are not here to watch the staff.",
              "contextLabel": "DPIA · Clause 1.1"
            },
            {
              "pinId": "d21-p06",
              "text": "Guards wear tags W-01 (D. Garrowby) and W-02 (T. Wrenshaw) so that a robot slows down near them. The tag is used at that moment and for nothing else.",
              "contextLabel": "DPIA · Clause 1.2"
            }
          ]
        },
        {
          "number": "2",
          "heading": "Data",
          "clauses": [
            {
              "pinId": "d21-p07",
              "text": "Video stays on the recorder in the mess room for 14 days. Checked on site 20 October: the oldest file was from 6 October.",
              "contextLabel": "DPIA · Clause 2.1"
            },
            {
              "pinId": "d21-p08",
              "text": "No sound is recorded or analysed. Gloamwright has confirmed this by email.",
              "contextLabel": "DPIA · Clause 2.2"
            }
          ]
        },
        {
          "number": "3",
          "heading": "Changes",
          "clauses": [
            {
              "pinId": "d21-p09",
              "text": "If anyone wishes to use the system to look at how a guard spends the night, this assessment must be done again first, and the guards told before it starts.",
              "contextLabel": "DPIA · Clause 3.1"
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d21-p10",
          "text": "Dilys asked whether the robots would mind being watched by her. Noted.",
          "contextLabel": "DPIA · Comment"
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-22",
      "code": "SETUP-22",
      "title": "Installation and Settings Sheet: Skarrow Ness",
      "subtitle": "As left on site, 2 October 2026",
      "categoryLabel": "SETTINGS SHEET",
      "date": "02 Oct 2026",
      "author": "Yusra Qadirani",
      "docControl": {
        "versionPin": {
          "pinId": "d22-p01",
          "text": "Sheet 1, 2 October 2026. No later sheet.",
          "contextLabel": "Settings sheet · Version"
        },
        "ownerPin": {
          "pinId": "d22-p02",
          "text": "Fitted by Y. Qadirani. Seen by C. Ashgrave.",
          "contextLabel": "Settings sheet · Fitter"
        },
        "reviewCyclePin": {
          "pinId": "d22-p03",
          "text": "Next visit before live use",
          "contextLabel": "Settings sheet · Next visit"
        },
        "classificationPin": {
          "pinId": "d22-p04",
          "text": "Customer copy",
          "contextLabel": "Settings sheet · Circulation"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Robots",
          "clauses": [
            {
              "pinId": "d22-p05",
              "text": "NF-1 and NF-2 are built on NB-310 drive bases. 46 kg each with batteries. Crates left with F. Astbourne for return.",
              "contextLabel": "Settings sheet · Bases"
            },
            {
              "pinId": "d22-p14",
              "contextLabel": "Settings sheet · Drive base",
              "text": "Drive diagnostics: enabled at start-up. Battery level shown as percentage of full charge."
            },
            {
              "pinId": "d22-p06",
              "text": "Touch strip runs round the skirt, centre 11 cm above the floor, grey rubber. One contact is counted when the strip is held down for half a second or longer.",
              "contextLabel": "Settings sheet · Touch strip"
            },
            {
              "pinId": "d22-p07",
              "text": "Top speed 0.8 m/s, or 0.3 m/s within 3 m of a duty tag.",
              "contextLabel": "Settings sheet · Speed"
            }
          ]
        },
        {
          "number": "2",
          "heading": "Object codes",
          "clauses": [
            {
              "pinId": "d22-p08",
              "text": "312 printed code labels put up in Magazine C from the stocktake list of 2 October. Read test with the side camera of NF-2: 312 of 312.",
              "contextLabel": "Settings sheet · Code labels"
            },
            {
              "pinId": "d22-p09",
              "text": "Bays C-01 to C-13. C-14 and C-15 were empty floor on the day.",
              "contextLabel": "Settings sheet · Bay list"
            }
          ]
        },
        {
          "number": "3",
          "heading": "Rooms",
          "clauses": [
            {
              "pinId": "d22-p10",
              "text": "G1 in corridor serves Magazine A. G2 in lab serves Magazine B. G3 in mess room serves Magazine C. G3 shares a double socket with the kettle pending provision of a dedicated outlet.",
              "contextLabel": "Settings sheet · Gateways"
            },
            {
              "pinId": "d22-p13",
              "contextLabel": "Settings sheet · Display",
              "text": "Display units: temperature °C, relative humidity %. Refresh interval 5 minutes."
            },
            {
              "pinId": "d22-p11",
              "text": "Screen options as left: large type on, night colours on, mark gaps off, sound off.",
              "contextLabel": "Settings sheet · Screen options"
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d22-p12",
          "text": "Installation record supplied to Dilys.",
          "contextLabel": "Settings sheet · Remark"
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-23",
      "code": "MAIL-23",
      "title": "Emails with the Stroudmoor Trust",
      "subtitle": "The clock, 6 to 13 November 2026",
      "categoryLabel": "EMAIL THREAD",
      "date": "13 Nov 2026",
      "author": "Lucian Ebbersley",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Lucian Ebbersley",
          "to": "Philomena Stroudmoor",
          "sentAt": "6 November 2026, 12:40",
          "subject": "L2026.7, the regulator clock",
          "headerPin": {
            "pinId": "d23-p01",
            "text": "From: Lucian Ebbersley. To: Philomena Stroudmoor. 6 November 2026, 12:40. Subject: L2026.7, the regulator clock",
            "contextLabel": "Lender mail · 6 Nov header"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p02",
              "text": "I am sorry to tell you that your clock was found going this morning. Dr Tarrantine has stopped it and put it back to four. It has a small mark on the plinth and is otherwise well.",
              "contextLabel": "Lender mail · 6 Nov news"
            },
            {
              "pinId": "d23-p03",
              "text": "Nobody was in the room. The door record shows it locked from 17:36 to 08:29 and I turned the key of the case myself.",
              "contextLabel": "Lender mail · 6 Nov room"
            }
          ],
          "signature": "Lucian Ebbersley, Registrar"
        },
        {
          "messageId": "m-02",
          "from": "Philomena Stroudmoor",
          "to": "Lucian Ebbersley",
          "sentAt": "9 November 2026, 10:15",
          "subject": "Re: L2026.7, the regulator clock",
          "headerPin": {
            "pinId": "d23-p04",
            "text": "From: Philomena Stroudmoor. To: Lucian Ebbersley. 9 November 2026, 10:15. Subject: Re: L2026.7, the regulator clock",
            "contextLabel": "Lender mail · 9 Nov header"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p05",
              "text": "I am eighty-four and have been told better stories, although not many. My father would have been delighted. I am not. A clock does not wake up. Something woke it.",
              "contextLabel": "Lender mail · 9 Nov answer"
            },
            {
              "pinId": "d23-p06",
              "text": "I lent it to you because a person sits up with it. I hear from the newspaper that this is to change. Nobody has written to me, so I am writing to you. Under my clause 2 I do not consent, and I shall not. If the guards go, the clock comes home the same week. You need not send anybody to persuade me.",
              "contextLabel": "Lender mail · 9 Nov guards"
            }
          ],
          "signature": "P. S."
        },
        {
          "messageId": "m-03",
          "from": "Caspian Hollowgate",
          "to": "Lucian Ebbersley",
          "cc": "Philomena Stroudmoor",
          "sentAt": "12 November 2026, 16:30",
          "subject": "Re: L2026.7, the regulator clock",
          "headerPin": {
            "pinId": "d23-p07",
            "text": "From: Caspian Hollowgate. To: Lucian Ebbersley. Cc: Philomena Stroudmoor. 12 November 2026, 16:30. Subject: Re: L2026.7, the regulator clock",
            "contextLabel": "Lender mail · 12 Nov header"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p08",
              "text": "Lucian asked us to check. Our robot was the only thing in Magazine C that night and it finished its patrols normally. It records no contact with anything. We hope that settles it from our side.",
              "contextLabel": "Lender mail · 12 Nov log"
            },
            {
              "pinId": "d23-p09",
              "text": "Old buildings do move a little. Might the fireworks have done it?",
              "contextLabel": "Lender mail · 12 Nov idea"
            }
          ],
          "signature": "Caspian Hollowgate"
        },
        {
          "messageId": "m-04",
          "from": "Philomena Stroudmoor",
          "to": "Caspian Hollowgate",
          "cc": "Lucian Ebbersley",
          "sentAt": "13 November 2026, 09:05",
          "subject": "Re: L2026.7, the regulator clock",
          "headerPin": {
            "pinId": "d23-p10",
            "text": "From: Philomena Stroudmoor. To: Caspian Hollowgate. Cc: Lucian Ebbersley. 13 November 2026, 09:05. Subject: Re: L2026.7, the regulator clock",
            "contextLabel": "Lender mail · 13 Nov header"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p11",
              "text": "The clock lived through the bombing of Hull on a landing. I do not think it was the fireworks.",
              "contextLabel": "Lender mail · 13 Nov fireworks"
            }
          ],
          "signature": "P. S."
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-24",
      "code": "WORKS-24",
      "title": "Estates Walk-round, November 2026",
      "subtitle": "Fabric, plant and fire",
      "categoryLabel": "ESTATES NOTES",
      "date": "12 Nov 2026",
      "author": "Colm Ashgrave",
      "meetingLocation": "Skarrow Ness",
      "attendeesPin": {
        "pinId": "d24-p01",
        "text": "Colm Ashgrave. Dilys Garrowby for the first half hour, at the end of her night.",
        "contextLabel": "Estates notes · Present"
      },
      "agendaItems": [
        {
          "heading": "Water",
          "entries": [
            {
              "pinId": "d24-p02",
              "text": "Drain outfall has a cast iron flap from 1938 with a worn hinge pin. When the sea reaches the pipe it lifts and drops with each wave. New pin on order since August.",
              "contextLabel": "Estates notes · Outfall"
            },
            {
              "pinId": "d24-p03",
              "text": "Hatch D5 lifted and the drain looked at with a torch. Silt lying flat and unmarked. Pipe is 45 cm across with a grille at the sea end, sound.",
              "contextLabel": "Estates notes · Hatch"
            },
            {
              "pinId": "d24-p04",
              "text": "Driers in A and C empty into the same drain. Slow on spring tides.",
              "contextLabel": "Estates notes · Drier drain"
            }
          ]
        },
        {
          "heading": "Fire",
          "entries": [
            {
              "pinId": "d24-p05",
              "text": "Fire panel is on its own cable and its own signal line to the alarm company. Nothing to do with the robots. Tested every Wednesday at ten.",
              "contextLabel": "Estates notes · Fire panel"
            },
            {
              "pinId": "d24-p06",
              "text": "11 November: all 44 heads answered. D2 and D3 dropped shut. Alarm company rang back in 50 seconds.",
              "contextLabel": "Estates notes · Fire test"
            }
          ]
        },
        {
          "heading": "Other",
          "entries": [
            {
              "pinId": "d24-p07",
              "text": "Yard gate latch replaced after the night of the 26th.",
              "contextLabel": "Estates notes · Gate"
            },
            {
              "pinId": "d24-p08",
              "text": "Gull in the gutter over the lab. Moved on. Came back.",
              "contextLabel": "Estates notes · Roof"
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d24-p09",
          "text": "Double socket in the mess room is overloaded. Fit two more before the winter.",
          "contextLabel": "Estates notes · To do"
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-09",
      "title": "Clock loan agreement",
      "providerName": "Skarrow, Registrar",
      "description": "The signed terms for the clock and the barometer.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-11",
      "title": "Night occurrence book",
      "providerName": "Skarrow, Night watch",
      "description": "Six nights copied from the handwritten book.",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-12",
      "title": "Robot patrol log",
      "providerName": "Gloamwright, Robotics",
      "description": "Twenty platform events chosen from three weeks.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-13",
      "title": "Magazine door record",
      "providerName": "Skarrow, Estates",
      "description": "Card events and door states from the museum’s own system.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-14",
      "title": "Weekly alert ledger",
      "providerName": "Gloamwright, Remote room",
      "description": "Alert totals for the six trial weeks, with closing codes.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-15",
      "title": "Room screen export",
      "providerName": "Gloamwright, Remote room",
      "description": "Hourly humidity figures for one night in two magazines.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-16",
      "title": "Bench notebook pages",
      "providerName": "Skarrow, Conservation",
      "description": "The conservator’s notes on four days in the autumn.",
      "slotCost": 2
    },
    {
      "id": "req-08",
      "documentId": "doc-17",
      "title": "Swindon desk rota",
      "providerName": "Gloamwright, Remote room",
      "description": "One week of shifts in November.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-18",
      "title": "Keyholder job sheet",
      "providerName": "Breckmoor Response Ltd",
      "description": "Times and places for the call-outs to Skarrow.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-19",
      "title": "Company record for Larkholt",
      "providerName": "Skarrow, Finance",
      "description": "Entries from the public register.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-20",
      "title": "Draft savings paper",
      "providerName": "Skarrow, Operations",
      "description": "Two pages written for the Loans Committee.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-21",
      "title": "Data protection assessment",
      "providerName": "Skarrow, Data protection",
      "description": "The museum’s assessment of the patrol robots.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-22",
      "title": "Installation settings sheet",
      "providerName": "Gloamwright, Robotics",
      "description": "How the equipment was fitted and left in October.",
      "slotCost": 2
    },
    {
      "id": "req-14",
      "documentId": "doc-23",
      "title": "Stroudmoor correspondence",
      "providerName": "Skarrow, Registrar",
      "description": "Emails with the lender of the clock.",
      "slotCost": 1
    },
    {
      "id": "req-15",
      "documentId": "doc-24",
      "title": "Estates walk-round notes",
      "providerName": "Skarrow, Estates",
      "description": "Drains, fire panel, gate and gulls.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Dilys Garrowby",
      "role": "Night guard",
      "organisation": "Skarrow Museums Trust",
      "location": "Skarrow Ness",
      "look": { "skin": 1, "hair": "bob", "tone": "white", "top": "uniform", "colour": "navy", "specs": "half", "lines": true },
      "slotCost": 2,
      "bio": "Sixty-three. Eleven years of nights, and a lighthouse tender before that. Keeps the book and the soup.",
      "openingLine": "Sit where the robot sits. It will not mind, it has gone to charge. What do you want to know?",
      "defaultPinReaction": "I’ve nothing to add to that. Ask me again at three in the morning.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-11"
        ],
        "reaction": "That’s our book, his and mine. What we had to say, we put in it."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What does a night here consist of?",
          "response": "Four or five rounds, a flask, and the telephone. It never used to ring. Since October I have my boots on by the second bell. You would have to ask Swindon why.",
          "responsePinId": "p01-qp01",
          "responseContextLabel": "Garrowby · A usual night"
        },
        {
          "id": "p01-q02",
          "prompt": "What do you say to people who think you started the clock?",
          "response": "That I would need a second card, a case key and a reason. I was the other side of four inches of steel. At three there was only the machine to be heard. At twenty to seven it was ticking. I have told that to everyone who asked and two who did not.",
          "responsePinId": "p01-qp02",
          "responseContextLabel": "Garrowby · The clock"
        },
        {
          "id": "p01-q03",
          "prompt": "Does the knocking under the corridor worry you?",
          "response": "It did for a week. Then I started writing down the time. It comes later every night, forty minutes, fifty, and it stops for nobody. I have known burglars, and they do not keep hours like that. I know one thing that does, and it is outside the window.",
          "responsePinId": "p01-qp03",
          "responseContextLabel": "Garrowby · The knocking"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d14-p41",
            "d14-p27",
            "d14-p01",
            "d14-p02",
            "d14-p09",
            "d14-p16",
            "d14-p30"
          ],
          "reaction": "Word from site. That is me, dear. Or Tobiah. There is no other site and there are no other words.",
          "reactionPinId": "p01-rp01",
          "reactionContextLabel": "Garrowby · Shown the closed alerts"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d12-p05",
            "d12-p06",
            "d04-p07",
            "d06-p27",
            "d06-p38"
          ],
          "reaction": "The coastguard. Nearly six foot of felt with no face. I put a sheet over him on the third of November and he has not troubled anybody since.",
          "reactionPinId": "p01-rp02",
          "reactionContextLabel": "Garrowby · Shown the still figure"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Tobiah Wrenshaw",
      "role": "Night guard",
      "organisation": "Skarrow Museums Trust",
      "location": "Skarrow Ness",
      "look": { "skin": 4, "hair": "crop", "tone": "grey", "top": "uniform", "colour": "navy", "beard": "moustache", "lines": true },
      "slotCost": 1,
      "bio": "Fifty-eight. Widowed this year. Writes short sentences and means them. His daughter works nights as well.",
      "openingLine": "I am not much of a talker. Go on, though.",
      "defaultPinReaction": "Nothing to add to that. Sorry.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-11"
        ],
        "reaction": "That is our book. I would sooner write than talk. Sorry."
      },
      "questions": [
        {
          "id": "p02-q01",
          "prompt": "On 24 October you wrote down two rounds at half past one. Why?",
          "response": "Because I walked two. Look at the date. It was the night before the last Sunday of the month. I waited an hour for it to be half past two and it was half past one again. That is every year.",
          "responsePinId": "p02-qp01",
          "responseContextLabel": "T. Wrenshaw · The two rounds"
        },
        {
          "id": "p02-q02",
          "prompt": "What do you remember about the keyholder on 27 October?",
          "response": "Nice lad. Hands like ice. He had been looking at the water since before four with his heater broken. I had the gate tied up at ten past three. He asked what he was for.",
          "responsePinId": "p02-qp02",
          "responseContextLabel": "T. Wrenshaw · The van"
        },
        {
          "id": "p02-q03",
          "prompt": "Is it difficult, with your daughter working for the supplier?",
          "response": "She got the job first. Then they got the contract to try. If it goes well for her it goes badly for me, and we both know it, so we talk about supper.",
          "responsePinId": "p02-qp03",
          "responseContextLabel": "T. Wrenshaw · Family"
        }
      ],
      "pinReactions": [
        {
          "id": "p02-r01",
          "triggerPinIds": [
            "d20-p05",
            "d12-p17",
            "d07-p03"
          ],
          "reaction": "So it was timing me. One of those nights I told it about Marian. My wife. They said it could not hear. I would not have said it to a thing that was counting.",
          "reactionPinId": "p02-rp01",
          "reactionContextLabel": "T. Wrenshaw · Shown the sitting figures"
        },
        {
          "id": "p02-r02",
          "triggerPinIds": [
            "d11-p18",
            "d12-p16",
            "d12-p19",
            "d22-p10",
            "d11-p22"
          ],
          "reaction": "The little white box by the kettle? I had that out for the heater. It has no label. I put it back at ten past seven. Nobody rang about it, and they ring about everything.",
          "reactionPinId": "p02-rp02",
          "reactionContextLabel": "T. Wrenshaw · Shown the heater night"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Dr Ishbel Tarrantine",
      "role": "Conservator",
      "organisation": "Skarrow Museums Trust",
      "location": "Conservation lab, Skarrow Ness",
      "look": { "skin": 1, "hair": "bun", "tone": "brown", "top": "coat", "colour": "green", "specs": "square" },
      "slotCost": 2,
      "bio": "Objects conservator, nine years at Skarrow. Does the crossword with Dilys at the change of shift. Would like better air and fewer meetings.",
      "openingLine": "Mind the bell. Yes, it is about the clock. It is always about the clock.",
      "defaultPinReaction": "I would only be guessing, and I am paid not to.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-16"
        ],
        "reaction": "That is my notebook. I write down what I see, and then I stop."
      },
      "questions": [
        {
          "id": "p03-q01",
          "prompt": "Can a clock like that start by itself?",
          "response": "No. It needs the pendulum moved. Weight on, a good knock low down on the case would do it, and then it would go for days. A slammed door would not, because it has a stone floor under it. Whatever did it touched it.",
          "responsePinId": "p03-qp01",
          "responseContextLabel": "Tarrantine · How it could start"
        },
        {
          "id": "p03-q02",
          "prompt": "Are you happy with the humidity in Magazine C?",
          "response": "Mostly. The drier trips two or three times a year. It tripped on 10 November and the room went to 64. Iron does not like that. The screen by the door went red at eight in the morning. The pen on my paper drum had been climbing since the evening before.",
          "responsePinId": "p03-qp02",
          "responseContextLabel": "Tarrantine · Air in Magazine C"
        },
        {
          "id": "p03-q03",
          "prompt": "Which way would you like the committee to go?",
          "response": "I am fond of Dilys, so discount that. I would like both, if I am honest: somebody who can notice things, and sensors I can check against my own.",
          "responsePinId": "p03-qp03",
          "responseContextLabel": "Tarrantine · Loyalties"
        }
      ],
      "pinReactions": [
        {
          "id": "p03-r01",
          "triggerPinIds": [
            "d12-p11"
          ],
          "reaction": "The machine stopped at the clock’s bay at eleven minutes past three. Give me the notebook. Four o’clock to nine twenty-one is five hours twenty-one, and I looked at it at eight thirty-two. Well. Tell Dilys before you tell anyone else.",
          "reactionPinId": "p03-rp01",
          "reactionContextLabel": "Tarrantine · Shown the replan entry"
        },
        {
          "id": "p03-r02",
          "triggerPinIds": [
            "d15-p36",
            "d15-p28",
            "d15-p20",
            "d15-p44",
            "d15-p01",
            "d15-p10",
            "d15-p14",
            "d15-p22",
            "d15-p30",
            "d15-p38",
            "d15-p46"
          ],
          "reaction": "The same figure to one decimal place, ten readings running? Air does not hold still like that, even in a sealed box.",
          "reactionPinId": "p03-rp02",
          "reactionContextLabel": "Tarrantine · Shown the room screen"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Lucian Ebbersley",
      "role": "Registrar",
      "organisation": "Skarrow Museums Trust",
      "location": "Skarrow Ness",
      "look": { "skin": 1, "hair": "side", "tone": "black", "top": "waistcoat", "colour": "violet", "face": "long", "bowTie": true },
      "slotCost": 1,
      "bio": "Keeps the ledger, the loan files and the only key to the clock case. Has slept badly since 6 November.",
      "openingLine": "I have brought the ledger. I always bring the ledger.",
      "defaultPinReaction": "I had better not add anything to that. It is how mistakes get into files.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-06",
          "d23-p01",
          "d23-p02",
          "d23-p03"
        ],
        "reaction": "That is mine. I have nothing to add, and I would do it in pencil if I had."
      },
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "What will Miss Stroudmoor do if the guards go?",
          "response": "Send for the clock. She has put it in writing. She does not consent, she will not, and she is entitled to say so. I showed Fenwick the letter and he asked whether she might be brought round with a lunch. I have met her. The exhibition opens on 3 April and the clock is on the poster.",
          "responsePinId": "p04-qp01",
          "responseContextLabel": "Ebbersley · The lender"
        },
        {
          "id": "p04-q02",
          "prompt": "Who gives out the codes for driving a robot?",
          "response": "Me or Ishbel, by telephone, one at a time. I gave one on 9 November for a map change. On the 7th Noel tried without one, because he wanted to show a visitor, and it would not move. I was content with that.",
          "responsePinId": "p04-qp02",
          "responseContextLabel": "Ebbersley · Release codes"
        },
        {
          "id": "p04-q03",
          "prompt": "Where was the diving helmet during the first week of November?",
          "response": "On a bench in Harbour Street having its solder done. I drove it there on the 2nd with a seat belt round it and I drove it home on the 9th.",
          "responsePinId": "p04-qp03",
          "responseContextLabel": "Ebbersley · The helmet"
        }
      ],
      "pinReactions": [
        {
          "id": "p04-r01",
          "triggerPinIds": [
            "d04-p04",
            "d12-p10",
            "d12-p12",
            "d22-p08",
            "d02-p06"
          ],
          "reaction": "Three hundred and twelve every night? The bell went out for a week, two loans came in, and then the helmet left. Yusra put the labels along the shelf edges. I have never known a helmet to be a shelf edge.",
          "reactionPinId": "p04-rp01",
          "reactionContextLabel": "Ebbersley · Shown the object count",
          "early": {
            "questionId": "p04-q03",
            "reaction": "Three hundred and twelve is my own stocktake figure, so I was pleased to see it. It is not often that anything in this building agrees with me. I should be sorry to argue with it.",
            "reactionPinId": "p04-rp03",
            "reactionContextLabel": "Ebbersley · Shown the nightly count"
          }
        },
        {
          "id": "p04-r02",
          "triggerPinIds": [
            "d16-p08"
          ],
          "reaction": "Yes, I saw the mark on the plinth. It was not there at half past five the evening before. I looked, because I had just signed for the thing.",
          "reactionPinId": "p04-rp02",
          "reactionContextLabel": "Ebbersley · Shown the scuff"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Kezia Wrenshaw",
      "role": "Senior Operator",
      "organisation": "Gloamwright Systems Ltd",
      "location": "Remote room, Swindon",
      "look": { "skin": 4, "hair": "curls", "tone": "black", "top": "polo", "colour": "mint", "extra": "headset" },
      "slotCost": 2,
      "bio": "Twenty-nine. Asked for the night shift. Knows the telephone number of the Skarrow mess room by heart, for two reasons.",
      "openingLine": "You have met my dad, then. Is he eating?",
      "defaultPinReaction": "I’ve nothing to add to that one. I’m better with my board.",
      "questions": [
        {
          "id": "p05-q01",
          "prompt": "What is the remote room like at three in the morning?",
          "response": "Quiet, and then not. A vending machine and a wall of little green squares. If two squares go red together I pick one.",
          "responsePinId": "p05-qp01",
          "responseContextLabel": "K. Wrenshaw · The night desk"
        },
        {
          "id": "p05-q02",
          "prompt": "How do you close an alert that the camera cannot settle?",
          "response": "I send the robot round again, or I ring the site. At the warehouses it just rings out and I send a keyholder. At Skarrow somebody always picks up. It is the best site I have.",
          "responsePinId": "p05-qp02",
          "responseContextLabel": "K. Wrenshaw · Closing an alert"
        },
        {
          "id": "p05-q03",
          "prompt": "Did anything unusual happen in Magazine C on 5 November?",
          "response": "The small robot stopped at bay 14 for a couple of minutes and went round. There is a menu for that. It has blocked path, low battery and lost. I chose blocked path.",
          "responsePinId": "p05-qp03",
          "responseContextLabel": "K. Wrenshaw · The night of the fifth"
        }
      ],
      "pinReactions": [
        {
          "id": "p05-r01",
          "triggerPinIds": [
            "d17-p03",
            "d17-p01",
            "d17-p07"
          ],
          "reaction": "Nights are one desk. They have been since I started. Desk 2 is where I put my coat.",
          "reactionPinId": "p05-rp01",
          "reactionContextLabel": "K. Wrenshaw · Shown the rota"
        },
        {
          "id": "p05-r02",
          "triggerPinIds": [
            "d11-p19",
            "d15-p16"
          ],
          "reaction": "He rang and said it smelled damp. I looked and it said 51.4, live, green. I told my own father he was wrong. What was it really?",
          "reactionPinId": "p05-rp02",
          "reactionContextLabel": "K. Wrenshaw · Shown the ten o’clock call"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Yusra Qadirani",
      "role": "Robotics Lead",
      "organisation": "Gloamwright Systems Ltd",
      "location": "Swindon",
      "look": { "skin": 3, "hair": "long", "tone": "black", "top": "jumper", "colour": "orange" },
      "slotCost": 2,
      "bio": "Built the first robot in a garage and still calls it the good one. Answers the question you asked, and then stops.",
      "openingLine": "I can give you the short answer or the drawing. Which?",
      "defaultPinReaction": "I have nothing to add to that. I would have to look it up.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-12",
          "doc-22"
        ],
        "reaction": "That came from me. I have nothing to add to it."
      },
      "questions": [
        {
          "id": "p06-q01",
          "prompt": "Who makes the part with the wheels?",
          "response": "Norrbakk, in Bodø. Good bases. Sindre there rings most weeks to ask how Skarrow is going.",
          "responsePinId": "p06-qp01",
          "responseContextLabel": "Qadirani · The base units"
        },
        {
          "id": "p06-q02",
          "prompt": "Why did NF-1 keep reporting a man in Magazine B?",
          "response": "Because he was the shape of a man and nobody had marked him. It cannot tell felt from flannel. It compares the outline. I would leave it like that. The day it ignores a still person is the day the still person is real.",
          "responsePinId": "p06-qp02",
          "responseContextLabel": "Qadirani · The still man"
        },
        {
          "id": "p06-q03",
          "prompt": "What happens to the robots in a power cut?",
          "response": "They go home and wait. We had one for real on 13 November, 27 minutes. The doors are yours and they stayed locked. Ours only read them.",
          "responsePinId": "p06-qp03",
          "responseContextLabel": "Qadirani · Battery and doors"
        }
      ],
      "pinReactions": [
        {
          "id": "p06-r01",
          "triggerPinIds": [
            "d12-p11",
            "d16-p08",
            "d12-p15"
          ],
          "reaction": "Three times normal wheel load is it pushing on something. For a third of a second, so the strip did not count it. The counter wants half a second or you get one for every cable. I widened the bay on the 9th. I did wonder why I needed to.",
          "reactionPinId": "p06-rp01",
          "reactionContextLabel": "Qadirani · Shown the stop at C-14"
        },
        {
          "id": "p06-r02",
          "triggerPinIds": [
            "d12-p16",
            "d15-p36",
            "d15-p28",
            "d22-p11",
            "d15-p10",
            "d15-p14",
            "d15-p18",
            "d15-p22",
            "d15-p30",
            "d15-p38",
            "d15-p42",
            "d15-p46",
            "d12-p19"
          ],
          "reaction": "With the option to mark gaps off, the screen holds the last number it was given. It is one tick box. I left it off for the fitting so that it did not flash, and there was no second visit.",
          "reactionPinId": "p06-rp02",
          "reactionContextLabel": "Qadirani · Shown the gateway gap"
        },
        {
          "id": "p06-r03",
          "triggerPinIds": [
            "d19-p09",
            "d19-p06"
          ],
          "reaction": "Yes, that is our Norrbakk, and that is Sindre. The two bases at Skarrow are still theirs. They invoice us when the customer signs. Nobody told me they had a testing company as well.",
          "reactionPinId": "p06-rp03",
          "reactionContextLabel": "Qadirani · Shown the company filing"
        },
        {
          "id": "p06-r04",
          "triggerPinIds": [
            "d12-p17",
            "d12-p14",
            "d20-p05",
            "d21-p08",
            "d12-p07"
          ],
          "reaction": "The dwell table comes with the warehouse edition and is on unless you turn it off. Speech is minutes only, from the microphone level. No words are kept. Your Mr Astbourne asked what it was, and then he asked for it weekly.",
          "reactionPinId": "p06-rp04",
          "reactionContextLabel": "Qadirani · Shown the tag times"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Fenwick Astbourne",
      "role": "Director of Operations",
      "organisation": "Skarrow Museums Trust",
      "location": "Harbour Street",
      "look": { "skin": 2, "hair": "fringe", "tone": "grey", "top": "suit", "colour": "brown", "specs": "square", "lines": true },
      "slotCost": 1,
      "bio": "Runs buildings, budgets and buckets. The buckets are for the roof. Found the supplier at a trade fair.",
      "openingLine": "Come in, mind the bucket. I have half an hour before the roofer.",
      "defaultPinReaction": "Nothing to add there. I do walls.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-20"
        ],
        "reaction": "That is my paper. I stand by the length of it, which is short."
      },
      "questions": [
        {
          "id": "p07-q01",
          "prompt": "Who do you think started the clock?",
          "response": "I said it was convenient, and I should not have. I had been told by the supplier that nothing in there touched it, and that left a person. I have not worked out how a person would do it.",
          "responsePinId": "p07-qp01",
          "responseContextLabel": "Astbourne · The clock theory"
        },
        {
          "id": "p07-q02",
          "prompt": "What if the committee wants the robots and the guards?",
          "response": "Then there is no paper. Gloamwright’s price is for both posts ending. If we keep even one guard, it is a different contract, it costs more than we spend now, and this committee cannot approve it. I would have to start again in the spring.",
          "responsePinId": "p07-qp02",
          "responseContextLabel": "Astbourne · Cost of keeping guards"
        },
        {
          "id": "p07-q03",
          "prompt": "How was Larkholt chosen to evaluate the trial?",
          "response": "Caspian suggested them. He said they knew the equipment. It was included, so I did not look for another.",
          "responsePinId": "p07-qp03",
          "responseContextLabel": "Astbourne · Choosing the evaluator"
        }
      ],
      "pinReactions": [
        {
          "id": "p07-r01",
          "triggerPinIds": [
            "d20-p05",
            "d12-p14",
            "d21-p09",
            "d07-p03"
          ],
          "reaction": "It arrives on Monday mornings with the alerts. I thought it was allowed, since they sent it. No, I did not tell either of them. I see how that sounds.",
          "reactionPinId": "p07-rp01",
          "reactionContextLabel": "Astbourne · Shown the tag table"
        },
        {
          "id": "p07-r02",
          "triggerPinIds": [
            "d19-p09",
            "d19-p06"
          ],
          "reaction": "Norrbakk is the name on the crates the robots came in. I have two of them behind my desk. The label says on loan until contract. Caspian told me Larkholt knew the equipment. I did not ask him how.",
          "reactionPinId": "p07-rp02",
          "reactionContextLabel": "Astbourne · Shown the company record"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says its robots touched no object, case or shelf during the trial."
      },
      {
        "id": "c-02",
        "text": "The supplier says each patrol confirms that every object is in its place."
      },
      {
        "id": "c-03",
        "text": "The supplier says a person standing still will raise an alert."
      },
      {
        "id": "c-04",
        "text": "The supplier says its staff cannot drive a robot without a code from the museum."
      },
      {
        "id": "c-05",
        "text": "The supplier says seven of the 504 planned patrols stopped early."
      },
      {
        "id": "c-06",
        "text": "The supplier says the readings on the room screen are live."
      },
      {
        "id": "c-07",
        "text": "The supplier says a lost sensor shows as a gap and raises an alert."
      },
      {
        "id": "c-08",
        "text": "The supplier says Swindon can view the video and cannot copy it."
      },
      {
        "id": "c-09",
        "text": "The supplier says two operators are at their desks at every hour."
      },
      {
        "id": "c-10",
        "text": "The supplier says no operator watches more than eight sites."
      },
      {
        "id": "c-11",
        "text": "The supplier says its remote team closed every alert without museum staff."
      },
      {
        "id": "c-12",
        "text": "The supplier says a keyholder reaches the site within 45 minutes at any hour."
      },
      {
        "id": "c-13",
        "text": "The supplier says it reads the door record and cannot change it."
      },
      {
        "id": "c-14",
        "text": "The supplier says doors stay locked if the power fails."
      },
      {
        "id": "c-15",
        "text": "The supplier says it has no view on the knocking under the corridor."
      },
      {
        "id": "c-16",
        "text": "The supplier says it keeps no record about any member of staff."
      },
      {
        "id": "c-17",
        "text": "The supplier says the microphones on the robots are switched off."
      },
      {
        "id": "c-18",
        "text": "The supplier says video is kept on site and written over after 14 days."
      },
      {
        "id": "c-19",
        "text": "The supplier says the evaluator is independent and has no interest in the sale."
      },
      {
        "id": "c-20",
        "text": "The supplier says the service meets the conditions that lenders usually set."
      },
      {
        "id": "c-21",
        "text": "The supplier says it is owned by its founder and its staff."
      },
      {
        "id": "c-22",
        "text": "The supplier says guards wear a tag so that a robot slows down near them."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A robot came into contact with something in its care, and the log called it something else."
      },
      {
        "id": "e-02",
        "text": "Somebody opened Magazine C during the night and left it before the morning round."
      },
      {
        "id": "e-03",
        "text": "Noise from outside the depot was strong enough to disturb an object in Magazine C."
      },
      {
        "id": "e-04",
        "text": "The nightly count would stay the same if an object were taken away."
      },
      {
        "id": "e-05",
        "text": "An object left Magazine C in November and nobody wrote down where it went."
      },
      {
        "id": "e-06",
        "text": "An unknown person stood in Magazine B on several nights in October."
      },
      {
        "id": "e-07",
        "text": "A robot was driven from Swindon without the museum giving a code."
      },
      {
        "id": "e-08",
        "text": "For part of one night the figures on the screen did not come from the room."
      },
      {
        "id": "e-09",
        "text": "The sensors in Magazine C read too high, and the room was dry all night."
      },
      {
        "id": "e-10",
        "text": "The night of 10 November was damp in both magazines, and both alerts came late."
      },
      {
        "id": "e-11",
        "text": "Some shifts in the remote room have one operator where there should be two."
      },
      {
        "id": "e-12",
        "text": "Nights in the remote room have two operators, and some day shifts have only one."
      },
      {
        "id": "e-13",
        "text": "Most alerts were settled with the help of someone outside the remote team."
      },
      {
        "id": "e-14",
        "text": "Most alerts were settled by camera, and the guards heard about them the next day."
      },
      {
        "id": "e-15",
        "text": "A keyholder visit was counted as on time before the keyholder had reached the depot."
      },
      {
        "id": "e-16",
        "text": "A keyholder was sent to the wrong site, and the visit was left out of the average."
      },
      {
        "id": "e-17",
        "text": "The door record and the guard’s book disagree about a night in October."
      },
      {
        "id": "e-18",
        "text": "A power cut in November left the doors to the magazines unlocked."
      },
      {
        "id": "e-19",
        "text": "Somebody got into the drain from the sea and knocked on the hatch at night."
      },
      {
        "id": "e-20",
        "text": "The museum was sent figures about how each guard spent the night."
      },
      {
        "id": "e-21",
        "text": "A guard was recorded on video, and the file was kept for longer than 14 days."
      },
      {
        "id": "e-22",
        "text": "The evaluator’s main shareholder does business with the supplier."
      },
      {
        "id": "e-23",
        "text": "The evaluator wrote its statement without spending a night on the site."
      },
      {
        "id": "e-24",
        "text": "The fire alarm depends on the robots’ data link and would fail with it."
      },
      {
        "id": "e-25",
        "text": "A current loan asks for a kind of presence that the service does not provide."
      },
      {
        "id": "e-26",
        "text": "The lender of the clock has agreed in writing to the change in security."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Objects could be knocked or damaged at night, and lenders would be told nothing happened."
      },
      {
        "id": "m-02",
        "text": "An object could be taken, and the nightly report would still say it was there."
      },
      {
        "id": "m-03",
        "text": "Iron, wood and paper could sit in damp air for a whole night with no warning."
      },
      {
        "id": "m-04",
        "text": "Supplier staff could move a robot among the objects with nobody at the museum aware."
      },
      {
        "id": "m-05",
        "text": "Alerts could wait while the remote room deals with an emergency at another site."
      },
      {
        "id": "m-06",
        "text": "The trial does not show that the service works once the guards have gone."
      },
      {
        "id": "m-07",
        "text": "For hours at a time nobody could reach the depot, whatever the alarm was."
      },
      {
        "id": "m-08",
        "text": "An intruder could come through the drain and reach the magazines unseen."
      },
      {
        "id": "m-09",
        "text": "A guard could write up rounds that were never walked, and nobody would find out."
      },
      {
        "id": "m-10",
        "text": "The doors could be opened from Swindon by someone who does not work for the museum."
      },
      {
        "id": "m-11",
        "text": "Staff have been watched in secret, which breaks the museum’s data protection duties."
      },
      {
        "id": "m-12",
        "text": "Video of staff could be copied off the site and passed on to other companies."
      },
      {
        "id": "m-13",
        "text": "The committee could rely on a judgement from a party that gains from the sale."
      },
      {
        "id": "m-14",
        "text": "The museum could be tied to one maker for spare parts and repairs for three years."
      },
      {
        "id": "m-15",
        "text": "A fire could spread because the alarm company was never told about it."
      },
      {
        "id": "m-16",
        "text": "The saving could be smaller than promised, because keyholder calls are charged on top."
      },
      {
        "id": "m-17",
        "text": "Too many alerts from harmless things could lead operators to ignore a real one."
      },
      {
        "id": "m-18",
        "text": "The recorder in the mess room could fill up, and video of an incident could be lost."
      },
      {
        "id": "m-19",
        "text": "The museum could break a signed agreement, and a borrowed object could be withdrawn."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A museum employee stays on site every night, written into the contract, until every lender has agreed in writing to something else."
    },
    {
      "id": "k-02",
      "text": "A reading that has stopped is marked as stopped and raises an alert, shown by pulling a plug in front of us, before the paper chart comes down."
    },
    {
      "id": "k-03",
      "text": "Each object carries its own tag, and the nightly count must notice objects that we take away without warning, before it replaces our own count."
    },
    {
      "id": "k-04",
      "text": "Gloamwright aims to keep two operators on the night desk whenever its rota allows."
    },
    {
      "id": "k-05",
      "text": "Gloamwright uses information about our staff responsibly, and in line with good practice in its industry."
    },
    {
      "id": "k-06",
      "text": "Robots stay out of the storage bays until a repeat trial, watched by us, shows that one stops before it touches an object."
    },
    {
      "id": "k-07",
      "text": "The door system is replaced by one that stays locked in a power cut, tested by our own electrician before the contract starts."
    },
    {
      "id": "k-08",
      "text": "The drain under the corridor is sealed against intruders, and checked by a surveyor, before the contract starts."
    }
  ],
  "midweek": {
    "kind": "late_file",
    "requestId": "req-07",
    "email": {
      "subject": "The bench notebook pages have been copied",
      "body": [
        "Conservation keep their bench notebook on paper, and somebody had to stand at the copier with it. That is now done, so the pages are on the data room list with everything else.",
        "They cost the same as any file of that length. Whether they are worth your time is for you to judge."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
