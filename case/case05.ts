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
