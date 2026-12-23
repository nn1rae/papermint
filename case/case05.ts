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
          "text": "The committee has one proposal in front of it: robots in, guards out, three years. Read the supplier’s answers against what the place itself recorded. Tell me what is wrong, and tell me just as clearly what only looks wrong.",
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
            "text": "It stops and raises an alert, even if the person is standing still. Anything shaped like a person will do it until somebody marks the thing on the map.",
            "contextLabel": "SAQ · ROB-03 response"
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "text": "We would sooner have the extra alerts than miss one.",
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
            "text": "We have not been sent your loan agreements. We would be glad to talk to a lender directly.",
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
          "text": "Our robots are built on bought-in drive bases. Everything above the wheels is ours.",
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
            "text": "£84,000 a year for three years, keyholder calls included",
            "contextLabel": "Savings paper · New cost"
          }
        },
        {
          "label": "Saving",
          "valuePin": {
            "pinId": "d20-p03",
            "text": "£17,600 a year, from the first full year, once both posts have ended",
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
              "text": "G1 corridor, serves Magazine A. G2 lab, serves Magazine B. G3 mess room, serves Magazine C. G3 shares a double socket with the kettle for now. Needs its own.",
              "contextLabel": "Settings sheet · Gateways"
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
          "text": "Thank you to Dilys for the soup.",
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
              "text": "I lent it to you because a person sits up with it. I hear from the newspaper that this is to change. Nobody has written to me. I refer you to my clause 2.",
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
      "tileAccent": "mint",
      "portraitVariant": 2,
      "slotCost": 2,
      "bio": "Sixty-three. Eleven years of nights, and a lighthouse tender before that. Keeps the book and the soup.",
      "openingLine": "Sit where the robot sits. It will not mind, it has gone to charge. What do you want to know?",
      "defaultPinReaction": "That is daytime business. Ask somebody who sleeps at night.",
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
            "d14-p01"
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
            "d06-p27"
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 5,
      "slotCost": 1,
      "bio": "Fifty-eight. Widowed this year. Writes short sentences and means them. His daughter works nights as well.",
      "openingLine": "I am not much of a talker. Go on, though.",
      "defaultPinReaction": "Could not tell you. Sorry.",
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
          "reaction": "Forty-six minutes. That was the night I told it about Marian. My wife. They said it could not hear. I would not have said it to a thing that was counting.",
          "reactionPinId": "p02-rp01",
          "reactionContextLabel": "T. Wrenshaw · Shown the sitting figures"
        },
        {
          "id": "p02-r02",
          "triggerPinIds": [
            "d11-p18",
            "d12-p16",
            "d12-p19",
            "d22-p10"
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
      "tileAccent": "white",
      "portraitVariant": 3,
      "slotCost": 2,
      "bio": "Objects conservator, nine years at Skarrow. Does the crossword with Dilys at the change of shift. Would like better air and fewer meetings.",
      "openingLine": "Mind the bell. Yes, it is about the clock. It is always about the clock.",
      "defaultPinReaction": "I would only be guessing, and I am paid not to.",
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
            "d12-p11",
            "d12-p12"
          ],
          "reaction": "Eleven minutes past three. Give me the notebook. Four o’clock to nine twenty-one is five hours twenty-one, and I looked at it at eight thirty-two. Well. Tell Dilys before you tell anyone else.",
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
            "d15-p01"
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
      "tileAccent": "coral",
      "portraitVariant": 6,
      "slotCost": 1,
      "bio": "Keeps the ledger, the loan files and the only key to the clock case. Has slept badly since 6 November.",
      "openingLine": "I have brought the ledger. I always bring the ledger.",
      "defaultPinReaction": "That is not in my files, so I had better not say.",
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "What will Miss Stroudmoor do if the guards go?",
          "response": "She would ask for the clock back, and I think she would be entitled to. Please read her clause 2. I sent Fenwick a copy in October and I have not had a reply. The exhibition opens on 3 April and the clock is on the poster.",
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
            "d16-p08",
            "d16-p06"
          ],
          "reaction": "Yes, I saw it. It was not there at half past five the evening before. I looked, because I had just signed for the thing.",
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 1,
      "slotCost": 2,
      "bio": "Twenty-nine. Asked for the night shift. Knows the telephone number of the Skarrow mess room by heart, for two reasons.",
      "openingLine": "You have met my dad, then. Is he eating?",
      "defaultPinReaction": "I only see what is on my board. That was not on it.",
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
      "tileAccent": "mint",
      "portraitVariant": 4,
      "slotCost": 2,
      "bio": "Built the first robot in a garage and still calls it the good one. Answers the question you asked, and then stops.",
      "openingLine": "I can give you the short answer or the drawing. Which?",
      "defaultPinReaction": "Not my part of the machine. I would have to look it up.",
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
            "d16-p06"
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
            "d22-p11"
          ],
          "reaction": "With that option off, the screen holds the last number it was given. It is one tick box. I left it off for the fitting so that it did not flash, and there was no second visit.",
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
            "d21-p08"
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
      "tileAccent": "amber",
      "portraitVariant": 5,
      "slotCost": 1,
      "bio": "Runs buildings, budgets and buckets. The buckets are for the roof. Found the supplier at a trade fair.",
      "openingLine": "Come in, mind the bucket. I have half an hour before the roofer.",
      "defaultPinReaction": "You would have to ask Collections. I do walls.",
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
          "response": "Then there is no saving. It is £84,000 on top of £101,600 and I would have to withdraw the paper. The committee has one proposal, and it is the one without guards.",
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
