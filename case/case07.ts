import type { CaseDefinition } from '../src/engine/types';

export const CASE_07: CaseDefinition = {
  "id": "whimbrel-eiderdown-2027",
  "title": "The Whimbrel Stands in Snow",
  "clientOrganisation": "The Whimbrel Sleeping Car Company Ltd",
  "clientSector": "Overnight passenger rail",
  "supplierName": "Tallowgate Systems Ltd",
  "proposedService": "Eiderdown: cabin locks, passenger list, cabin bells, help alerts and stewards’ handhelds for one sleeper train",
  "dataHeldSummary": "Passenger names, cabins, stops and help needs for about 40 people a night, and 90 days of cabin door records",
  "contractValueSummary": "£186,000 over three years",
  "decisionDeadlineSummary": "Friday 12 February 2027, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "One train, six coaches named after birds, and a drift across the line at four in the morning. By breakfast an old friend of the railway had been found on a cabin floor, a silver stopwatch was missing, and a large stranger had walked through coach B in his socks. The night steward says that he answered the bell. The log says that he did too. Neither of them can explain why nobody came.",
  "managerName": "Honoria Skelbourne",
  "managerRole": "Chair",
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
      "08:00 PORRIDGE",
      "14:00 SIDINGS",
      "20:00 COCOA"
    ],
    "finalDayLabels": ["08:00 PORRIDGE", "14:00 SIDINGS", "16:30 COCOA"]
  },
  "places": [
    {
      "id": "place-01",
      "name": "The Whimbrel",
      "kindLabel": "SLEEPER TRAIN · SIX COACHES",
      "city": "London to Skerravoe",
      "summary": "Walnut panels, thin walls and one good pan. Eleven of the lampshades match.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-02",
      "name": "Marl Lane Depot",
      "kindLabel": "SIDINGS · THREE TRACKS",
      "city": "London",
      "summary": "Where the train is swept, thawed and put back together.",
      "tileAccent": "amber"
    },
    {
      "id": "place-03",
      "name": "Achvannoch Loop",
      "kindLabel": "SIGNAL BOX · SINGLE LINE",
      "city": "The Highlands",
      "summary": "A stove, a signaller and a telephone that does not work.",
      "tileAccent": "white"
    },
    {
      "id": "place-04",
      "name": "Skerravoe Station",
      "kindLabel": "END OF THE LINE · PARCELS OFFICE",
      "city": "The far north coast",
      "summary": "One platform, one cat and seven left gloves.",
      "tileAccent": "mint"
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
    "doc-09",
    "doc-10"
  ],
  "documents": [
    {
      "id": "doc-01",
      "kind": "brief",
      "code": "MEMO-01",
      "title": "The Whimbrel, and Whether to Sign",
      "subtitle": "Please read this first",
      "categoryLabel": "INTERNAL MEMO",
      "date": "08 Feb 2027",
      "author": "Honoria Skelbourne",
      "fromRole": "Honoria Skelbourne, Chair",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Tallowgate Systems Ltd, Reading"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Eiderdown: cabin locks, passenger list, cabin bells, help alerts and stewards’ handhelds"
          }
        },
        {
          "label": "Start",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Start",
            "text": "Monday 1 March 2027, all four sleeping coaches"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 12 February 2027, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The train",
          "text": "We own one train. She is called the Whimbrel, she has six coaches named after birds, and three nights a week she goes from London to Skerravoe, where the railway gives up and the sea begins. My grandfather bought her by mistake. She has never made money, and nobody who works on her has ever left on purpose."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The pilot",
          "text": "Since November Tallowgate has had its system on three of our four sleeping coaches. The fourth still has brass keys and a bell board. If I sign on Friday, all four go over on the first of March, and the brass keys go to a scrap dealer who has already sent a van to look at them."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · The snow",
          "text": "On the night of Thursday 14 January the train stood for more than four hours in a drift. Tallowgate’s report calls it “a valuable real-world test”. My passengers have used other words. One of them is eighty in June and spent part of that night on a floor."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The crew",
          "text": "I have been told that my night steward ignored her. I have also been told that he went through a passenger’s cabin. Murdo Haskellan has been with us for thirty-six years and has once been late, by a minute, for his own wedding. I find I cannot simply say “nonsense” to a printed log. I should like somebody who can read one."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · The question",
          "text": "Tell me whether Tallowgate can be trusted with my passengers, and on what terms. Please do not be charmed by Rupert. He is very good at it. You may ask to see anything we have, including the things people keep in drawers."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Eiderdown",
      "subtitle": "Answers from Tallowgate Systems Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "01 Feb 2027",
      "author": "Damian Prowting",
      "respondentOrg": "Tallowgate Systems Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Damian Prowting, Managing Director, 1 February 2027. Correct to the best of my knowledge."
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "BEL-01",
          "domain": "Cabin bells",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · BEL-01 question",
            "text": "What happens when a passenger presses the bell?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · BEL-01 response",
            "text": "The call goes to the steward who looks after that passenger’s coach. The cabin shows on the handheld."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · BEL-01 notes",
            "text": "Six steward calls out of ten are for hot-water bottles."
          }
        },
        {
          "rowId": "r-02",
          "refCode": "BEL-02",
          "domain": "Cabin bells",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · BEL-02 question",
            "text": "What does it mean when a call is shown as accepted?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · BEL-02 response",
            "text": "That the steward has picked the call up on his or her own handheld and is on the way."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · BEL-02 notes",
            "text": "If nobody accepts within three minutes, the call goes to the train manager as well."
          }
        },
        {
          "rowId": "r-03",
          "refCode": "ROL-01",
          "domain": "Passenger list",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · ROL-01 question",
            "text": "Can the crew see who is in the cabins?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · ROL-01 response",
            "text": "Yes. One press gives a roll call of everybody in a cabin at that moment."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · ROL-01 notes",
            "text": "Intended for emergencies. Unfitted coaches are counted by hand."
          }
        },
        {
          "rowId": "r-04",
          "refCode": "LOK-01",
          "domain": "Locks",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · LOK-01 question",
            "text": "How long does a guest card work?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · LOK-01 response",
            "text": "From the time it is handed over until the passenger leaves the train."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · LOK-01 notes",
            "text": "Two cards per cabin."
          }
        },
        {
          "rowId": "r-05",
          "refCode": "LOK-02",
          "domain": "Locks",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · LOK-02 question",
            "text": "What if your system stops altogether?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · LOK-02 response",
            "text": "The steward’s brass key opens any fitted cabin. No power is needed."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · LOK-02 notes",
            "text": "See the test statement for the N40 lock."
          }
        },
        {
          "rowId": "r-06",
          "refCode": "LOK-03",
          "domain": "Locks",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · LOK-03 question",
            "text": "Could a passenger be shut in?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · LOK-03 response",
            "text": "No. The inside handle is mechanical and always opens the door."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · LOK-03 notes",
            "text": "The outside doors of the train have nothing to do with us."
          }
        },
        {
          "rowId": "r-07",
          "refCode": "LOK-04",
          "domain": "Locks",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · LOK-04 question",
            "text": "Can anybody who is not on the train stop the locks from working?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · LOK-04 response",
            "text": "No. The locks run on the train and answer only to the train."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · LOK-04 notes",
            "text": "They will work in a tunnel, a cutting or a snowdrift."
          }
        },
        {
          "rowId": "r-08",
          "refCode": "LOK-05",
          "domain": "Locks",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · LOK-05 question",
            "text": "Do you record who opens a cabin?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · LOK-05 response",
            "text": "Every opening by card is recorded, staff cards included. Nobody can delete an entry."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · LOK-05 notes",
            "text": "The log is kept for 90 days."
          }
        },
        {
          "rowId": "r-09",
          "refCode": "HLP-01",
          "domain": "Help alerts",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · HLP-01 question",
            "text": "What happens if a passenger changes cabin?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · HLP-01 response",
            "text": "The steward enters the move on the handheld and everything about the passenger moves too."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · HLP-01 notes",
            "text": "Help needs are taken from the booking."
          }
        },
        {
          "rowId": "r-10",
          "refCode": "HLP-02",
          "domain": "Help alerts",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · HLP-02 question",
            "text": "How are wake-up alerts timed?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · HLP-02 response",
            "text": "From the position of the train. If the train is late, the alert is late."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · HLP-02 notes",
            "text": "Twenty minutes before the passenger’s stop."
          }
        },
        {
          "rowId": "r-11",
          "refCode": "HND-01",
          "domain": "Handhelds",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · HND-01 question",
            "text": "What if a handheld goes missing?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · HND-01 response",
            "text": "It is blocked the same day. This has not happened: there are six and we have six."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · HND-01 notes",
            "text": "Each receives the passenger list at 19:00 before departure."
          }
        },
        {
          "rowId": "r-12",
          "refCode": "PPL-01",
          "domain": "People",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · PPL-01 question",
            "text": "Does anyone on your team have ties with the operator?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · PPL-01 response",
            "text": "Yes. Our onboard engineer has relatives in the crew. This was declared before the pilot."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · PPL-01 notes",
            "text": "Names were given to Mr Stavingley."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "diagram",
      "code": "PLAN-03",
      "title": "The Whimbrel from End to End",
      "subtitle": "Coaches and Eiderdown equipment, as fitted",
      "categoryLabel": "TRAIN PLAN",
      "date": "07 Dec 2026",
      "author": "Nerys Tobbington",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "The Whimbrel, engine end at the top. Redrawn 7 December 2026 after the third coach was fitted. N. Tobbington, Marl Lane."
      },
      "isSitePlan": true,
      "viewBoxWidth": 980,
      "viewBoxHeight": 520,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone VAN END",
          "label": "VAN END",
          "sublabel": "Behind the engine",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 480
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone COACHES",
          "label": "COACHES",
          "sublabel": "In their usual order",
          "x": 362,
          "y": 20,
          "width": 240,
          "height": 480
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Plan · Zone IN THE COACH",
          "label": "IN THE COACH",
          "sublabel": "What is fitted",
          "x": 728,
          "y": 20,
          "width": 236,
          "height": 480
        }
      ],
      "nodes": [
        {
          "id": "n-av",
          "pinId": "d03-p05",
          "contextLabel": "Plan · Box A · Avocet",
          "label": "A · Avocet",
          "sublabel": "Seats, van, crew",
          "nodeType": "client",
          "x": 30,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-lap",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Van laptop",
          "label": "Van laptop",
          "sublabel": "10.44.6.21",
          "nodeType": "ops",
          "x": 30,
          "y": 156,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-box",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Eiderdown box",
          "label": "Eiderdown box",
          "sublabel": "10.44.6.1",
          "nodeType": "compute",
          "x": 30,
          "y": 240,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-dor",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box Outside doors",
          "label": "Outside doors",
          "sublabel": "Manager’s own panel",
          "nodeType": "edge",
          "x": 30,
          "y": 324,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-smo",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Smoke alarms",
          "label": "Smoke alarms",
          "sublabel": "Wired coach by coach",
          "nodeType": "edge",
          "x": 30,
          "y": 408,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-b",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box B · Bittern",
          "label": "B · Bittern",
          "sublabel": "Six cabins",
          "nodeType": "client",
          "x": 376,
          "y": 72,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-c",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box C · Curlew",
          "label": "C · Curlew",
          "sublabel": "Six cabins",
          "nodeType": "client",
          "x": 376,
          "y": 156,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-d",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box D · Dotterel",
          "label": "D · Dotterel",
          "sublabel": "Club car, kitchen",
          "nodeType": "client",
          "x": 376,
          "y": 240,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-e",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box E · Eider",
          "label": "E · Eider",
          "sublabel": "Six cabins",
          "nodeType": "client",
          "x": 376,
          "y": 324,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-f",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box F · Fulmar",
          "label": "F · Fulmar",
          "sublabel": "Six cabins",
          "nodeType": "client",
          "x": 376,
          "y": 408,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-kb",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Bittern kit",
          "label": "Bittern kit",
          "sublabel": "6 locks, 6 pushes",
          "nodeType": "data",
          "x": 742,
          "y": 72,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-kc",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Curlew kit",
          "label": "Curlew kit",
          "sublabel": "Brass keys, bell board",
          "nodeType": "data",
          "x": 742,
          "y": 156,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-kd",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Box Kitchen screen",
          "label": "Kitchen screen",
          "sublabel": "Breakfast orders",
          "nodeType": "data",
          "x": 742,
          "y": 240,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-ke",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Box Eider kit",
          "label": "Eider kit",
          "sublabel": "6 locks, 6 pushes",
          "nodeType": "data",
          "x": 742,
          "y": 324,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-kf",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Box Fulmar kit",
          "label": "Fulmar kit",
          "sublabel": "6 locks, 6 pushes",
          "nodeType": "data",
          "x": 742,
          "y": 408,
          "width": 208,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Link radio",
          "fromNodeId": "n-box",
          "toNodeId": "n-d",
          "label": "Train radio",
          "protocol": "All fitted coaches"
        },
        {
          "id": "e-02",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Link Bittern",
          "fromNodeId": "n-b",
          "toNodeId": "n-kb",
          "label": "Fitted",
          "protocol": "Nov 2026"
        },
        {
          "id": "e-03",
          "pinId": "d03-p22",
          "contextLabel": "Plan · Link Curlew",
          "fromNodeId": "n-c",
          "toNodeId": "n-kc",
          "label": "Not fitted",
          "protocol": "As built"
        },
        {
          "id": "e-04",
          "pinId": "d03-p23",
          "contextLabel": "Plan · Link kitchen",
          "fromNodeId": "n-d",
          "toNodeId": "n-kd",
          "label": "Screen",
          "protocol": "One way"
        },
        {
          "id": "e-05",
          "pinId": "d03-p24",
          "contextLabel": "Plan · Link Eider",
          "fromNodeId": "n-e",
          "toNodeId": "n-ke",
          "label": "Fitted",
          "protocol": "Nov 2026"
        },
        {
          "id": "e-06",
          "pinId": "d03-p25",
          "contextLabel": "Plan · Link Fulmar",
          "fromNodeId": "n-f",
          "toNodeId": "n-kf",
          "label": "Fitted",
          "protocol": "Dec 2026"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p26",
          "contextLabel": "Plan · Note on doors",
          "text": "Outside doors and smoke alarms are ours and stay ours. Neither is joined to the Eiderdown box. I checked twice, once with a torch."
        },
        {
          "pinId": "d03-p27",
          "contextLabel": "Plan · Note on kitchen",
          "text": "The kitchen has gas. The screen is the only thing in there that needs a plug."
        },
        {
          "pinId": "d03-p28",
          "contextLabel": "Plan · Note on cabins",
          "text": "Cabins are numbered 1 to 6 from the engine end. 1 to 3 have the good mattresses."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "register",
      "code": "TIME-04",
      "title": "Working Timetable: Northbound",
      "subtitle": "Sundays, Tuesdays and Thursdays",
      "categoryLabel": "WORKING TIMETABLE",
      "date": "13 Dec 2026",
      "author": "Whimbrel Operations",
      "headerNotePin": {
        "pinId": "d04-p01",
        "contextLabel": "Times · Heading",
        "text": "Booked times for the train that leaves London in the evening. Times after midnight belong to the next day."
      },
      "columns": [
        "Place",
        "Arrive",
        "Leave",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d04-p02",
              "contextLabel": "Times · London place",
              "text": "London"
            },
            {
              "pinId": "d04-p03",
              "contextLabel": "Times · London arrive",
              "text": "–"
            },
            {
              "pinId": "d04-p04",
              "contextLabel": "Times · London leave",
              "text": "20:15"
            },
            {
              "pinId": "d04-p05",
              "contextLabel": "Times · London remarks",
              "text": "Boarding from 19:20"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d04-p06",
              "contextLabel": "Times · Crewe place",
              "text": "Crewe"
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "Times · Crewe arrive",
              "text": "22:05"
            },
            {
              "pinId": "d04-p08",
              "contextLabel": "Times · Crewe leave",
              "text": "22:10"
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "Times · Crewe remarks",
              "text": "Passengers join"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d04-p10",
              "contextLabel": "Times · Carlisle place",
              "text": "Carlisle"
            },
            {
              "pinId": "d04-p11",
              "contextLabel": "Times · Carlisle arrive",
              "text": "00:18"
            },
            {
              "pinId": "d04-p12",
              "contextLabel": "Times · Carlisle leave",
              "text": "00:22"
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "Times · Carlisle remarks",
              "text": "Change of driver. No passengers."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d04-p14",
              "contextLabel": "Times · Perth place",
              "text": "Perth"
            },
            {
              "pinId": "d04-p15",
              "contextLabel": "Times · Perth arrive",
              "text": "03:02"
            },
            {
              "pinId": "d04-p16",
              "contextLabel": "Times · Perth leave",
              "text": "03:10"
            },
            {
              "pinId": "d04-p17",
              "contextLabel": "Times · Perth remarks",
              "text": "Milk, papers"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d04-p18",
              "contextLabel": "Times · Achvannoch place",
              "text": "Achvannoch loop"
            },
            {
              "pinId": "d04-p19",
              "contextLabel": "Times · Achvannoch arrive",
              "text": "–"
            },
            {
              "pinId": "d04-p20",
              "contextLabel": "Times · Achvannoch leave",
              "text": "04:05 pass"
            },
            {
              "pinId": "d04-p21",
              "contextLabel": "Times · Achvannoch remarks",
              "text": "Signal box. Single line beyond."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d04-p22",
              "contextLabel": "Times · Kinlorran place",
              "text": "Kinlorran"
            },
            {
              "pinId": "d04-p23",
              "contextLabel": "Times · Kinlorran arrive",
              "text": "05:48"
            },
            {
              "pinId": "d04-p24",
              "contextLabel": "Times · Kinlorran leave",
              "text": "05:52"
            },
            {
              "pinId": "d04-p25",
              "contextLabel": "Times · Kinlorran remarks",
              "text": "Passengers leave. Short platform."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d04-p26",
              "contextLabel": "Times · Inverness place",
              "text": "Inverness"
            },
            {
              "pinId": "d04-p27",
              "contextLabel": "Times · Inverness arrive",
              "text": "07:05"
            },
            {
              "pinId": "d04-p28",
              "contextLabel": "Times · Inverness leave",
              "text": "07:20"
            },
            {
              "pinId": "d04-p29",
              "contextLabel": "Times · Inverness remarks",
              "text": "Passengers leave. Water, gas."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d04-p30",
              "contextLabel": "Times · Skerravoe place",
              "text": "Skerravoe"
            },
            {
              "pinId": "d04-p31",
              "contextLabel": "Times · Skerravoe arrive",
              "text": "10:55"
            },
            {
              "pinId": "d04-p32",
              "contextLabel": "Times · Skerravoe leave",
              "text": "–"
            },
            {
              "pinId": "d04-p33",
              "contextLabel": "Times · Skerravoe remarks",
              "text": "End of the line"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-05",
      "kind": "register",
      "code": "BERTH-05",
      "title": "Berth List, 14 January 2027",
      "subtitle": "Sleeping coaches, printed in London at 19:00",
      "categoryLabel": "BERTH LIST",
      "date": "14 Jan 2027",
      "author": "Whimbrel Berth Office",
      "headerNotePin": {
        "pinId": "d05-p01",
        "contextLabel": "Berths · Heading",
        "text": "Stewards: Agnes Purvey, coach B and the seats in A. Murdo Haskellan, coaches C and E. Dougie Lamberwick, coach F. Nine passengers in the seats, not listed here."
      },
      "columns": [
        "Cabin",
        "Passenger",
        "Going to",
        "Note"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d05-p02",
              "contextLabel": "Berths · B1 cabin",
              "text": "B1"
            },
            {
              "pinId": "d05-p03",
              "contextLabel": "Berths · B1 name",
              "text": "Mr and Mrs Tulloch"
            },
            {
              "pinId": "d05-p04",
              "contextLabel": "Berths · B1 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p05",
              "contextLabel": "Berths · B1 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d05-p06",
              "contextLabel": "Berths · B2 cabin",
              "text": "B2"
            },
            {
              "pinId": "d05-p07",
              "contextLabel": "Berths · B2 name",
              "text": "Miss Dacrewood"
            },
            {
              "pinId": "d05-p08",
              "contextLabel": "Berths · B2 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p09",
              "contextLabel": "Berths · B2 note",
              "text": "Regular"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d05-p10",
              "contextLabel": "Berths · B3 cabin",
              "text": "B3"
            },
            {
              "pinId": "d05-p11",
              "contextLabel": "Berths · B3 name",
              "text": "Not sold"
            },
            {
              "pinId": "d05-p12",
              "contextLabel": "Berths · B3 stop",
              "text": "–"
            },
            {
              "pinId": "d05-p13",
              "contextLabel": "Berths · B3 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d05-p14",
              "contextLabel": "Berths · B4 cabin",
              "text": "B4"
            },
            {
              "pinId": "d05-p15",
              "contextLabel": "Berths · B4 name",
              "text": "Dr Amesbury"
            },
            {
              "pinId": "d05-p16",
              "contextLabel": "Berths · B4 stop",
              "text": "Inverness"
            },
            {
              "pinId": "d05-p17",
              "contextLabel": "Berths · B4 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d05-p18",
              "contextLabel": "Berths · B5 cabin",
              "text": "B5"
            },
            {
              "pinId": "d05-p19",
              "contextLabel": "Berths · B5 name",
              "text": "Mrs Kettleby"
            },
            {
              "pinId": "d05-p20",
              "contextLabel": "Berths · B5 stop",
              "text": "Kinlorran"
            },
            {
              "pinId": "d05-p21",
              "contextLabel": "Berths · B5 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d05-p22",
              "contextLabel": "Berths · B6 cabin",
              "text": "B6"
            },
            {
              "pinId": "d05-p23",
              "contextLabel": "Berths · B6 name",
              "text": "Mr Vane"
            },
            {
              "pinId": "d05-p24",
              "contextLabel": "Berths · B6 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p25",
              "contextLabel": "Berths · B6 note",
              "text": "Early riser"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d05-p26",
              "contextLabel": "Berths · C1 cabin",
              "text": "C1"
            },
            {
              "pinId": "d05-p27",
              "contextLabel": "Berths · C1 name",
              "text": "Mr and Mrs Pargeter"
            },
            {
              "pinId": "d05-p28",
              "contextLabel": "Berths · C1 stop",
              "text": "Inverness"
            },
            {
              "pinId": "d05-p29",
              "contextLabel": "Berths · C1 note",
              "text": "Honeymoon"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d05-p30",
              "contextLabel": "Berths · C2 cabin",
              "text": "C2"
            },
            {
              "pinId": "d05-p31",
              "contextLabel": "Berths · C2 name",
              "text": "Revd Loame"
            },
            {
              "pinId": "d05-p32",
              "contextLabel": "Berths · C2 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p33",
              "contextLabel": "Berths · C2 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d05-p34",
              "contextLabel": "Berths · C3 cabin",
              "text": "C3"
            },
            {
              "pinId": "d05-p35",
              "contextLabel": "Berths · C3 name",
              "text": "Ms Hallam"
            },
            {
              "pinId": "d05-p36",
              "contextLabel": "Berths · C3 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p37",
              "contextLabel": "Berths · C3 note",
              "text": "Joins at Crewe"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d05-p38",
              "contextLabel": "Berths · C4 cabin",
              "text": "C4"
            },
            {
              "pinId": "d05-p39",
              "contextLabel": "Berths · C4 name",
              "text": "Mr Strang"
            },
            {
              "pinId": "d05-p40",
              "contextLabel": "Berths · C4 stop",
              "text": "Inverness"
            },
            {
              "pinId": "d05-p41",
              "contextLabel": "Berths · C4 note",
              "text": "Joins at Crewe"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d05-p42",
              "contextLabel": "Berths · C5 cabin",
              "text": "C5"
            },
            {
              "pinId": "d05-p43",
              "contextLabel": "Berths · C5 name",
              "text": "Mrs Whitlow"
            },
            {
              "pinId": "d05-p44",
              "contextLabel": "Berths · C5 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p45",
              "contextLabel": "Berths · C5 note",
              "text": "Two pillows"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d05-p46",
              "contextLabel": "Berths · C6 cabin",
              "text": "C6"
            },
            {
              "pinId": "d05-p47",
              "contextLabel": "Berths · C6 name",
              "text": "Not sold"
            },
            {
              "pinId": "d05-p48",
              "contextLabel": "Berths · C6 stop",
              "text": "–"
            },
            {
              "pinId": "d05-p49",
              "contextLabel": "Berths · C6 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d05-p50",
              "contextLabel": "Berths · E1 cabin",
              "text": "E1"
            },
            {
              "pinId": "d05-p51",
              "contextLabel": "Berths · E1 name",
              "text": "Mr and Mrs Fennick"
            },
            {
              "pinId": "d05-p52",
              "contextLabel": "Berths · E1 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p53",
              "contextLabel": "Berths · E1 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d05-p54",
              "contextLabel": "Berths · E2 cabin",
              "text": "E2"
            },
            {
              "pinId": "d05-p55",
              "contextLabel": "Berths · E2 name",
              "text": "Not to be let"
            },
            {
              "pinId": "d05-p56",
              "contextLabel": "Berths · E2 stop",
              "text": "–"
            },
            {
              "pinId": "d05-p57",
              "contextLabel": "Berths · E2 note",
              "text": "Bell push, reported 6 January"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d05-p58",
              "contextLabel": "Berths · E3 cabin",
              "text": "E3"
            },
            {
              "pinId": "d05-p59",
              "contextLabel": "Berths · E3 name",
              "text": "Miss Ruddle"
            },
            {
              "pinId": "d05-p60",
              "contextLabel": "Berths · E3 stop",
              "text": "Inverness"
            },
            {
              "pinId": "d05-p61",
              "contextLabel": "Berths · E3 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d05-p62",
              "contextLabel": "Berths · E4 cabin",
              "text": "E4"
            },
            {
              "pinId": "d05-p63",
              "contextLabel": "Berths · E4 name",
              "text": "Mr Nuttersall"
            },
            {
              "pinId": "d05-p64",
              "contextLabel": "Berths · E4 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p65",
              "contextLabel": "Berths · E4 note",
              "text": "Times trains"
            }
          ]
        },
        {
          "rowId": "r-17",
          "cells": [
            {
              "pinId": "d05-p66",
              "contextLabel": "Berths · E5 cabin",
              "text": "E5"
            },
            {
              "pinId": "d05-p67",
              "contextLabel": "Berths · E5 name",
              "text": "Not sold"
            },
            {
              "pinId": "d05-p68",
              "contextLabel": "Berths · E5 stop",
              "text": "–"
            },
            {
              "pinId": "d05-p69",
              "contextLabel": "Berths · E5 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-18",
          "cells": [
            {
              "pinId": "d05-p70",
              "contextLabel": "Berths · E6 cabin",
              "text": "E6"
            },
            {
              "pinId": "d05-p71",
              "contextLabel": "Berths · E6 name",
              "text": "Mr Corley"
            },
            {
              "pinId": "d05-p72",
              "contextLabel": "Berths · E6 stop",
              "text": "Kinlorran"
            },
            {
              "pinId": "d05-p73",
              "contextLabel": "Berths · E6 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-19",
          "cells": [
            {
              "pinId": "d05-p74",
              "contextLabel": "Berths · F1 cabin",
              "text": "F1"
            },
            {
              "pinId": "d05-p75",
              "contextLabel": "Berths · F1 name",
              "text": "Mr and Mrs Abbs"
            },
            {
              "pinId": "d05-p76",
              "contextLabel": "Berths · F1 stop",
              "text": "Inverness"
            },
            {
              "pinId": "d05-p77",
              "contextLabel": "Berths · F1 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-20",
          "cells": [
            {
              "pinId": "d05-p78",
              "contextLabel": "Berths · F2 cabin",
              "text": "F2"
            },
            {
              "pinId": "d05-p79",
              "contextLabel": "Berths · F2 name",
              "text": "Mr Pennistrand"
            },
            {
              "pinId": "d05-p80",
              "contextLabel": "Berths · F2 stop",
              "text": "Kinlorran"
            },
            {
              "pinId": "d05-p81",
              "contextLabel": "Berths · F2 note",
              "text": "Deaf. Wake in person."
            }
          ]
        },
        {
          "rowId": "r-21",
          "cells": [
            {
              "pinId": "d05-p82",
              "contextLabel": "Berths · F3 cabin",
              "text": "F3"
            },
            {
              "pinId": "d05-p83",
              "contextLabel": "Berths · F3 name",
              "text": "Miss Oduya"
            },
            {
              "pinId": "d05-p84",
              "contextLabel": "Berths · F3 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p85",
              "contextLabel": "Berths · F3 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-22",
          "cells": [
            {
              "pinId": "d05-p86",
              "contextLabel": "Berths · F4 cabin",
              "text": "F4"
            },
            {
              "pinId": "d05-p87",
              "contextLabel": "Berths · F4 name",
              "text": "Mr Lyle"
            },
            {
              "pinId": "d05-p88",
              "contextLabel": "Berths · F4 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p89",
              "contextLabel": "Berths · F4 note",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-23",
          "cells": [
            {
              "pinId": "d05-p90",
              "contextLabel": "Berths · F5 cabin",
              "text": "F5"
            },
            {
              "pinId": "d05-p91",
              "contextLabel": "Berths · F5 name",
              "text": "Mr Garrow"
            },
            {
              "pinId": "d05-p92",
              "contextLabel": "Berths · F5 stop",
              "text": "Skerravoe"
            },
            {
              "pinId": "d05-p93",
              "contextLabel": "Berths · F5 note",
              "text": "Heart tablets at noon"
            }
          ]
        },
        {
          "rowId": "r-24",
          "cells": [
            {
              "pinId": "d05-p94",
              "contextLabel": "Berths · F6 cabin",
              "text": "F6"
            },
            {
              "pinId": "d05-p95",
              "contextLabel": "Berths · F6 name",
              "text": "Mr Beck"
            },
            {
              "pinId": "d05-p96",
              "contextLabel": "Berths · F6 stop",
              "text": "Inverness"
            },
            {
              "pinId": "d05-p97",
              "contextLabel": "Berths · F6 note",
              "text": "–"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-06",
      "kind": "notes",
      "code": "PILOT-06",
      "title": "Eiderdown: The Winter Pilot",
      "subtitle": "Report by Tallowgate Systems, for the Chair",
      "categoryLabel": "SUPPLIER REPORT",
      "date": "29 Jan 2027",
      "author": "Damian Prowting",
      "meetingLocation": "Reading",
      "attendeesPin": {
        "pinId": "d06-p01",
        "contextLabel": "Pilot · Coverage",
        "text": "Three coaches: Bittern from 12 November 2026, Eider from 19 November, Fulmar from 3 December. Figures up to 28 January 2027."
      },
      "agendaItems": [
        {
          "heading": "The winter in brief",
          "entries": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Pilot · Calls",
              "text": "1,204 cabin calls, of which 1,187 were accepted within three minutes. Guests describe the bell as “prompt” and “rather sweet”."
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Pilot · Lost keys",
              "text": "No passenger on a fitted coach has lost a card. Curlew lost three brass keys, one of them inside a trout."
            },
            {
              "pinId": "d06-p04",
              "contextLabel": "Pilot · Breakfast",
              "text": "Breakfast orders now reach the kitchen screen by themselves. The chef has asked us to turn the screen off and we are looking into why."
            }
          ]
        },
        {
          "heading": "14 January: a valuable real-world test",
          "entries": [
            {
              "pinId": "d06-p05",
              "contextLabel": "Pilot · Snow standing",
              "text": "The train stood in snow for more than four hours. Eiderdown ran throughout."
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Pilot · Snow refusals",
              "text": "There were eleven card refusals. All are put down to the cold, which weakens batteries."
            },
            {
              "pinId": "d06-p07",
              "contextLabel": "Pilot · Snow calls",
              "text": "Some bells rang and nobody was found to have rung them. This is typical of a push that sticks, and the steward recorded a fault."
            },
            {
              "pinId": "d06-p08",
              "contextLabel": "Pilot · Snow roll",
              "text": "At the train manager’s request a roll call was sent within four seconds. Every passenger was accounted for."
            },
            {
              "pinId": "d06-p09",
              "contextLabel": "Pilot · Snow complaint",
              "text": "We understand that one guest feels she was not attended to. We have no record of a call from her cabin and suggest this is a staffing matter."
            }
          ]
        },
        {
          "heading": "Looking ahead",
          "entries": [
            {
              "pinId": "d06-p10",
              "contextLabel": "Pilot · Fourth coach",
              "text": "We recommend fitting Curlew by 1 March and retiring the brass keys on the same day."
            },
            {
              "pinId": "d06-p11",
              "contextLabel": "Pilot · Later",
              "text": "A version of the bell that plays birdsong is available at no extra cost."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d06-p12",
          "contextLabel": "Pilot · Next step",
          "text": "Contract to be signed by Friday 12 February to hold the fitting dates."
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "certificate",
      "code": "TEST-07",
      "title": "Statement of Test: N40 Cabin Lock",
      "subtitle": "Supplied by Tallowgate with the questionnaire",
      "categoryLabel": "TEST STATEMENT",
      "date": "18 Sep 2026",
      "author": "Corbeck Test House",
      "issuerName": "Corbeck Test House",
      "standardTitle": "Cabin lock, type N40: strength, cold and opening without power",
      "certificateNumberPin": {
        "pinId": "d07-p01",
        "contextLabel": "Test · Number",
        "text": "CTH-4471, issued 18 September 2026"
      },
      "registeredEntityPin": {
        "pinId": "d07-p02",
        "contextLabel": "Test · Maker",
        "text": "Tannegg Schliesstechnik GmbH, Austria"
      },
      "scopeStatementPin": {
        "pinId": "d07-p03",
        "contextLabel": "Test · Scope",
        "text": "One N40 lock body with key barrel, on a test door. Opened 20,000 times by card and 500 times by key."
      },
      "coveredLocationsPin": {
        "pinId": "d07-p04",
        "contextLabel": "Test · Cold test",
        "text": "Held at minus 20 degrees for 48 hours on a 22-volt supply. No card was refused."
      },
      "validityDatesPin": {
        "pinId": "d07-p05",
        "contextLabel": "Test · Without power",
        "text": "With the supply cut, the key turned the lock every time. The inside handle opened the door every time."
      },
      "accreditationNotePin": {
        "pinId": "d07-p06",
        "contextLabel": "Test · Limits",
        "text": "These results are for the sample supplied. The test house has not seen the locks fitted to any train."
      },
      "signatory": "For Corbeck Test House"
    },
    {
      "id": "doc-08",
      "kind": "orgchart",
      "code": "PEOPLE-08",
      "title": "Who Is Who on the Whimbrel",
      "subtitle": "Crew for the night of 14 January, and others",
      "categoryLabel": "STAFF CHART",
      "date": "11 Jan 2027",
      "author": "Whimbrel Operations",
      "entityHeaderPin": {
        "pinId": "d08-p01",
        "contextLabel": "People · Heading",
        "text": "The Whimbrel Sleeping Car Company Ltd. One train, nineteen employees, one cat at Skerravoe."
      },
      "nodes": [
        {
          "id": "n-1",
          "pinId": "d08-p02",
          "contextLabel": "People · Honoria Skelbourne",
          "roleTitle": "Chair",
          "holderName": "Honoria Skelbourne",
          "department": "The company",
          "meta": "Has the last word",
          "tier": 0
        },
        {
          "id": "n-2",
          "pinId": "d08-p03",
          "contextLabel": "People · Rupert Stavingley",
          "roleTitle": "Operations Director",
          "holderName": "Rupert Stavingley",
          "department": "London office",
          "meta": "Joined 2025. Brought in Eiderdown.",
          "parentId": "n-1",
          "tier": 1
        },
        {
          "id": "n-3",
          "pinId": "d08-p04",
          "contextLabel": "People · Effie Carrowdale",
          "roleTitle": "Train Manager",
          "holderName": "Effie Carrowdale",
          "department": "On board",
          "meta": "In charge of the train once it moves",
          "parentId": "n-2",
          "tier": 2
        },
        {
          "id": "n-4",
          "pinId": "d08-p05",
          "contextLabel": "People · Nerys Tobbington",
          "roleTitle": "Carriage Fitter",
          "holderName": "Nerys Tobbington",
          "department": "Marl Lane depot, London",
          "meta": "Makes up the train",
          "parentId": "n-2",
          "tier": 2
        },
        {
          "id": "n-5",
          "pinId": "d08-p06",
          "contextLabel": "People · Murdo Haskellan",
          "roleTitle": "Night Steward",
          "holderName": "Murdo Haskellan",
          "department": "On board",
          "meta": "Coaches C and E. Thirty-six years.",
          "parentId": "n-3",
          "tier": 3
        },
        {
          "id": "n-6",
          "pinId": "d08-p07",
          "contextLabel": "People · Agnes Purvey",
          "roleTitle": "Night Steward",
          "holderName": "Agnes Purvey",
          "department": "On board",
          "meta": "Coach B and the seats",
          "parentId": "n-3",
          "tier": 3
        },
        {
          "id": "n-7",
          "pinId": "d08-p08",
          "contextLabel": "People · Dougie Lamberwick",
          "roleTitle": "Night Steward",
          "holderName": "Dougie Lamberwick",
          "department": "On board",
          "meta": "Coach F. Joined in October.",
          "parentId": "n-3",
          "tier": 3
        },
        {
          "id": "n-8",
          "pinId": "d08-p09",
          "contextLabel": "People · Casimir Threddle",
          "roleTitle": "Chef",
          "holderName": "Casimir Threddle",
          "department": "On board",
          "meta": "Club car. Do not touch the good pan.",
          "parentId": "n-3",
          "tier": 3
        },
        {
          "id": "n-9",
          "pinId": "d08-p10",
          "contextLabel": "People · Isla Carrowdale",
          "roleTitle": "Onboard Engineer",
          "holderName": "Isla Carrowdale",
          "department": "Tallowgate Systems",
          "meta": "Rides with the pilot. Sits in the van.",
          "parentId": "n-2",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d08-p11",
          "contextLabel": "People · Note on visitors",
          "text": "Suppliers on the train answer to the train manager, wherever their wages come from."
        },
        {
          "pinId": "d08-p12",
          "contextLabel": "People · Note on the cat",
          "text": "The cat is not on the payroll. It is on the insurance."
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "policy",
      "code": "RULES-09",
      "title": "Night Rules",
      "subtitle": "For everyone who works after ten o’clock",
      "categoryLabel": "COMPANY RULES",
      "date": "02 Nov 2026",
      "author": "Effie Carrowdale",
      "docControl": {
        "versionPin": {
          "pinId": "d09-p01",
          "contextLabel": "Rules · Version",
          "text": "Fourteenth edition, 2 November 2026"
        },
        "ownerPin": {
          "pinId": "d09-p02",
          "contextLabel": "Rules · Owner",
          "text": "Train Manager"
        },
        "reviewCyclePin": {
          "pinId": "d09-p03",
          "contextLabel": "Rules · Review",
          "text": "When somebody does something new"
        },
        "classificationPin": {
          "pinId": "d09-p04",
          "contextLabel": "Rules · Circulation",
          "text": "Crew, and any supplier riding with us"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Coaches and cabins",
          "clauses": [
            {
              "pinId": "d09-p05",
              "contextLabel": "Rules · Rule on letters",
              "text": "Letters run A to F from the engine and hang in the windows. A passenger should not have to know a bird."
            },
            {
              "pinId": "d09-p06",
              "contextLabel": "Rules · Rule on keys",
              "text": "Every steward carries the brass key at all times, fitted coach or not."
            },
            {
              "pinId": "d09-p07",
              "contextLabel": "Rules · Rule on moves",
              "text": "A steward may move a passenger to a better cabin in his or her own coaches. Write it in your notebook."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Passengers",
          "clauses": [
            {
              "pinId": "d09-p08",
              "contextLabel": "Rules · Rule on help",
              "text": "A passenger who needs waking in person is woken in person. A knock is not a person."
            },
            {
              "pinId": "d09-p09",
              "contextLabel": "Rules · Rule on entering",
              "text": "Do not go into a cabin while the passenger is out, unless a doctor, a fire or the train manager requires it."
            },
            {
              "pinId": "d09-p10",
              "contextLabel": "Rules · Rule on finding",
              "text": "Anything found goes to the parcels office at Skerravoe and into the ledger, with the bird and the cabin."
            }
          ]
        },
        {
          "number": "3",
          "heading": "The train",
          "clauses": [
            {
              "pinId": "d09-p11",
              "contextLabel": "Rules · Rule on snow",
              "text": "If we stand for an hour, the club car opens and cocoa is free. If the train manager sends for hot food for snow crews, they eat what passengers eat."
            },
            {
              "pinId": "d09-p12",
              "contextLabel": "Rules · Rule on whisky",
              "text": "One bottle each winter may be given to a signal box. The train manager signs for it."
            },
            {
              "pinId": "d09-p13",
              "contextLabel": "Rules · Rule on family",
              "text": "Relatives may work the same train if they have told the company in writing."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d09-p14",
          "contextLabel": "Rules · Change",
          "text": "Fourteenth edition: added “fitted coach or not” to the rule on keys, after a discussion."
        }
      ]
    },
    {
      "id": "doc-10",
      "kind": "email",
      "code": "POST-10",
      "title": "Four Letters About One Night",
      "subtitle": "Sent to the Chair after 14 January",
      "categoryLabel": "PASSENGER LETTERS",
      "date": "25 Jan 2027",
      "author": "Chair’s office",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Miss P. Dacrewood",
          "to": "The Chair",
          "sentAt": "18 Jan 2027",
          "subject": "A small matter",
          "headerPin": {
            "pinId": "d10-p01",
            "contextLabel": "Letters · Dacrewood heading",
            "text": "By post, blue ink"
          },
          "bodyParagraphs": [
            {
              "pinId": "d10-p02",
              "contextLabel": "Letters · Dacrewood thanks",
              "text": "Thank you for the flowers. The hip is only bruised and I am told the colour is magnificent."
            },
            {
              "pinId": "d10-p03",
              "contextLabel": "Letters · Dacrewood the bell",
              "text": "You ask what happened. I got up for a glass of water in B2 after the train had stopped, and I went down. I rang the bell, and I am afraid nobody came. At twenty-five to seven Mr Threddle knocked with cocoa and found me."
            },
            {
              "pinId": "d10-p04",
              "contextLabel": "Letters · Dacrewood blame",
              "text": "I do not want anybody blamed, least of all Mr Haskellan. He was not my steward that night, though I had rather hoped he would be."
            }
          ],
          "signature": "Philomena Dacrewood"
        },
        {
          "messageId": "m-02",
          "from": "Mr E. Nuttersall",
          "to": "The Chair",
          "sentAt": "19 Jan 2027",
          "subject": "THEFT OF A STOPWATCH",
          "headerPin": {
            "pinId": "d10-p05",
            "contextLabel": "Letters · Nuttersall heading",
            "text": "By email, marked urgent three times"
          },
          "bodyParagraphs": [
            {
              "pinId": "d10-p06",
              "contextLabel": "Letters · Nuttersall times",
              "text": "I left cabin E4 at 04:52 and reached the club car at 04:54. I returned to my cabin at 07:16. These times are exact. That is rather the point."
            },
            {
              "pinId": "d10-p07",
              "contextLabel": "Letters · Nuttersall loss",
              "text": "My silver stopwatch, with which I have timed trains since 1981, was on the bed when I left. When I came back it was gone."
            },
            {
              "pinId": "d10-p08",
              "contextLabel": "Letters · Nuttersall demand",
              "text": "Mr Stavingley tells me that the lock record shows E4 being opened with a steward’s card while I was out. I should like to know what the steward has to say."
            }
          ],
          "signature": "Everard Nuttersall"
        },
        {
          "messageId": "m-03",
          "from": "Mrs J. Kettleby",
          "to": "The Chair",
          "sentAt": "20 Jan 2027",
          "subject": "The man in the corridor",
          "headerPin": {
            "pinId": "d10-p09",
            "contextLabel": "Letters · Kettleby heading",
            "text": "By post, on hotel paper"
          },
          "bodyParagraphs": [
            {
              "pinId": "d10-p10",
              "contextLabel": "Letters · Kettleby the card",
              "text": "My door card stopped working in the morning, with my teeth on the other side of the door."
            },
            {
              "pinId": "d10-p11",
              "contextLabel": "Letters · Kettleby the socks",
              "text": "I waited a good quarter of an hour for Agnes. While I stood there a very large man I had not seen all night walked past me in his socks, eating a sausage. He said “Morning, hen.” Nobody has been able to tell me who he was."
            }
          ],
          "signature": "Joan Kettleby"
        },
        {
          "messageId": "m-04",
          "from": "Mr I. Pennistrand",
          "to": "The Chair",
          "sentAt": "22 Jan 2027",
          "subject": "Kinlorran",
          "headerPin": {
            "pinId": "d10-p12",
            "contextLabel": "Letters · Pennistrand heading",
            "text": "By email"
          },
          "bodyParagraphs": [
            {
              "pinId": "d10-p13",
              "contextLabel": "Letters · Pennistrand the stop",
              "text": "I am deaf. I said so when I booked, and I was promised that somebody would touch my shoulder before Kinlorran. I woke when the train was standing in Inverness."
            },
            {
              "pinId": "d10-p14",
              "contextLabel": "Letters · Pennistrand the daughter",
              "text": "My daughter was on the platform at Kinlorran with a flask. The train manager got me a taxi back and was very decent about it. I would still like to know who was meant to wake me."
            }
          ],
          "signature": "Ivor Pennistrand"
        }
      ]
    },
    {
      "id": "doc-11",
      "kind": "log",
      "code": "BELL-11",
      "title": "Bell and Alert Log",
      "subtitle": "Night of 14 to 15 January 2027",
      "categoryLabel": "SYSTEM LOG",
      "date": "15 Jan 2027",
      "author": "Eiderdown",
      "systemName": "Eiderdown bells and alerts",
      "queryWindowPin": {
        "pinId": "d11-p01",
        "contextLabel": "Bells · Window",
        "text": "14 January 2027 19:00 to 15 January 2027 15:30. Cabins as they appear on the handheld."
      },
      "entries": [
        {
          "pinId": "d11-p02",
          "contextLabel": "Bells · 21:18",
          "timestamp": "14 Jan 21:18",
          "actor": "Dougie Lamberwick",
          "sourceIp": "10.44.6.43",
          "action": "Call",
          "target": "F1",
          "outcome": "Accepted 21:19",
          "detail": "Closed 21:24. Hot-water bottle."
        },
        {
          "pinId": "d11-p03",
          "contextLabel": "Bells · 22:31",
          "timestamp": "14 Jan 22:31",
          "actor": "Dougie Lamberwick",
          "sourceIp": "10.44.6.43",
          "action": "Move",
          "target": "F2 to E5",
          "outcome": "Saved",
          "detail": "Pennistrand. Heater in F2."
        },
        {
          "pinId": "d11-p04",
          "contextLabel": "Bells · 23:05",
          "timestamp": "14 Jan 23:05",
          "actor": "Murdo Haskellan",
          "sourceIp": "10.44.6.42",
          "action": "Call",
          "target": "E1",
          "outcome": "Accepted 23:06",
          "detail": "Closed 23:12. Nobody wanted anything."
        },
        {
          "pinId": "d11-p05",
          "contextLabel": "Bells · 23:26",
          "timestamp": "14 Jan 23:26",
          "actor": "Dougie Lamberwick",
          "sourceIp": "10.44.6.43",
          "action": "Call",
          "target": "F6",
          "outcome": "Accepted 23:27",
          "detail": "Closed 23:33. Wanted to know where we were."
        },
        {
          "pinId": "d11-p06",
          "contextLabel": "Bells · 00:51",
          "timestamp": "15 Jan 00:51",
          "actor": "Agnes Purvey",
          "sourceIp": "10.44.6.44",
          "action": "Call",
          "target": "B3",
          "outcome": "Accepted 00:52",
          "detail": "Closed 00:58. Cabin empty."
        },
        {
          "pinId": "d11-p07",
          "contextLabel": "Bells · 04:24",
          "timestamp": "15 Jan 04:24",
          "actor": "Murdo Haskellan",
          "sourceIp": "10.44.6.42",
          "action": "Call",
          "target": "E2",
          "outcome": "Accepted 04:25",
          "detail": "Closed 04:31. Cabin empty."
        },
        {
          "pinId": "d11-p08",
          "contextLabel": "Bells · 04:39",
          "timestamp": "15 Jan 04:39",
          "actor": "Dougie Lamberwick",
          "sourceIp": "10.44.6.43",
          "action": "Call",
          "target": "F1",
          "outcome": "Accepted 04:40",
          "detail": "Closed 04:42. Told them about the cocoa."
        },
        {
          "pinId": "d11-p09",
          "contextLabel": "Bells · 05:02",
          "timestamp": "15 Jan 05:02",
          "actor": "Murdo Haskellan",
          "sourceIp": "10.44.6.21",
          "action": "Call",
          "target": "E2",
          "outcome": "Accepted 05:02",
          "detail": "Closed 05:06. Push fault."
        },
        {
          "pinId": "d11-p10",
          "contextLabel": "Bells · 05:30",
          "timestamp": "15 Jan 05:30",
          "actor": "Effie Carrowdale",
          "sourceIp": "10.44.6.41",
          "action": "Roll call",
          "target": "All fitted coaches",
          "outcome": "Sent",
          "detail": "B 6 in, E 6 in, F 6 in. Out: none."
        },
        {
          "pinId": "d11-p11",
          "contextLabel": "Bells · 05:49",
          "timestamp": "15 Jan 05:49",
          "actor": "Murdo Haskellan",
          "sourceIp": "10.44.6.42",
          "action": "Call",
          "target": "E2",
          "outcome": "Accepted 05:50",
          "detail": "Closed 05:50. Push fault."
        },
        {
          "pinId": "d11-p12",
          "contextLabel": "Bells · 07:41",
          "timestamp": "15 Jan 07:41",
          "actor": "Agnes Purvey",
          "sourceIp": "10.44.6.44",
          "action": "Call",
          "target": "B1",
          "outcome": "Accepted 07:42",
          "detail": "Closed 07:49. Both asleep, neither had rung."
        },
        {
          "pinId": "d11-p13",
          "contextLabel": "Bells · 09:54",
          "timestamp": "15 Jan 09:54",
          "actor": "Dougie Lamberwick",
          "sourceIp": "10.44.6.43",
          "action": "Help alert",
          "target": "F2",
          "outcome": "Accepted 09:55",
          "detail": "Wake in person, Kinlorran. Closed 09:58: not in cabin, gone to breakfast."
        },
        {
          "pinId": "d11-p14",
          "contextLabel": "Bells · 12:16",
          "timestamp": "15 Jan 12:16",
          "actor": "Isla Carrowdale",
          "sourceIp": "10.44.6.21",
          "action": "Restart",
          "target": "Whole system",
          "outcome": "Began",
          "detail": "All bells and card readers off."
        },
        {
          "pinId": "d11-p15",
          "contextLabel": "Bells · 12:41",
          "timestamp": "15 Jan 12:41",
          "actor": "Isla Carrowdale",
          "sourceIp": "10.44.6.21",
          "action": "Restart",
          "target": "Whole system",
          "outcome": "Finished",
          "detail": "All bells and card readers on."
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "log",
      "code": "LOCK-12",
      "title": "Cabin Lock Log",
      "subtitle": "Selected entries, 14 to 15 January 2027",
      "categoryLabel": "SYSTEM LOG",
      "date": "15 Jan 2027",
      "author": "Eiderdown",
      "systemName": "Eiderdown locks",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "contextLabel": "Doors · Window",
        "text": "Fitted coaches only. The number at the end is the coach battery in volts. A card is read when it is held to the outside of the door."
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "Doors · 19:41 E2",
          "timestamp": "14 Jan 19:41",
          "actor": "Agnes Purvey, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E2",
          "outcome": "Opened",
          "detail": "25.1 V. First guest card handed over"
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "Doors · 20:52 F2",
          "timestamp": "14 Jan 20:52",
          "actor": "Dougie Lamberwick, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F2",
          "outcome": "Opened",
          "detail": "25.6 V"
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "Doors · 21:06 B6",
          "timestamp": "14 Jan 21:06",
          "actor": "Murdo Haskellan, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B6",
          "outcome": "Opened",
          "detail": "25.2 V"
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "Doors · 22:33 B5",
          "timestamp": "14 Jan 22:33",
          "actor": "Murdo Haskellan, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B5",
          "outcome": "Opened",
          "detail": "25.2 V. New guest card handed over"
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "Doors · 04:29 B2",
          "timestamp": "15 Jan 04:29",
          "actor": "Murdo Haskellan, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B2",
          "outcome": "Opened",
          "detail": "24.0 V"
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "Doors · 06:12 F6",
          "timestamp": "15 Jan 06:12",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F6",
          "outcome": "Opened",
          "detail": "25.0 V"
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "Doors · 06:14 F1",
          "timestamp": "15 Jan 06:14",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F1",
          "outcome": "Opened",
          "detail": "25.0 V"
        },
        {
          "pinId": "d12-p09",
          "contextLabel": "Doors · 06:15 F4",
          "timestamp": "15 Jan 06:15",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F4",
          "outcome": "Opened",
          "detail": "25.0 V"
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "Doors · 06:36 E2",
          "timestamp": "15 Jan 06:36",
          "actor": "Agnes Purvey, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E2",
          "outcome": "Opened",
          "detail": "22.9 V"
        },
        {
          "pinId": "d12-p11",
          "contextLabel": "Doors · 06:41 E4",
          "timestamp": "15 Jan 06:41",
          "actor": "Murdo Haskellan, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E4",
          "outcome": "Opened",
          "detail": "22.9 V"
        },
        {
          "pinId": "d12-p12",
          "contextLabel": "Doors · 06:57 E5",
          "timestamp": "15 Jan 06:57",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E5",
          "outcome": "Refused",
          "detail": "22.8 V"
        },
        {
          "pinId": "d12-p13",
          "contextLabel": "Doors · 07:09 B6",
          "timestamp": "15 Jan 07:09",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B6",
          "outcome": "Refused",
          "detail": "23.0 V"
        },
        {
          "pinId": "d12-p14",
          "contextLabel": "Doors · 07:16 B4",
          "timestamp": "15 Jan 07:16",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B4",
          "outcome": "Opened",
          "detail": "23.0 V"
        },
        {
          "pinId": "d12-p15",
          "contextLabel": "Doors · 08:12 E4",
          "timestamp": "15 Jan 08:12",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E4",
          "outcome": "Refused",
          "detail": "22.4 V"
        },
        {
          "pinId": "d12-p16",
          "contextLabel": "Doors · 08:20 F6",
          "timestamp": "15 Jan 08:20",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F6",
          "outcome": "Refused",
          "detail": "24.8 V"
        },
        {
          "pinId": "d12-p17",
          "contextLabel": "Doors · 08:26 E1",
          "timestamp": "15 Jan 08:26",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E1",
          "outcome": "Opened",
          "detail": "22.3 V"
        },
        {
          "pinId": "d12-p18",
          "contextLabel": "Doors · 08:40 F4",
          "timestamp": "15 Jan 08:40",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F4",
          "outcome": "Opened",
          "detail": "24.8 V"
        },
        {
          "pinId": "d12-p19",
          "contextLabel": "Doors · 08:52 F1",
          "timestamp": "15 Jan 08:52",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F1",
          "outcome": "Refused",
          "detail": "24.9 V"
        },
        {
          "pinId": "d12-p20",
          "contextLabel": "Doors · 09:05 B3",
          "timestamp": "15 Jan 09:05",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B3",
          "outcome": "Refused",
          "detail": "23.9 V"
        },
        {
          "pinId": "d12-p21",
          "contextLabel": "Doors · 09:20 B1",
          "timestamp": "15 Jan 09:20",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B1",
          "outcome": "Opened",
          "detail": "24.2 V"
        },
        {
          "pinId": "d12-p22",
          "contextLabel": "Doors · 09:56 F2",
          "timestamp": "15 Jan 09:56",
          "actor": "Dougie Lamberwick, staff card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F2",
          "outcome": "Opened",
          "detail": "25.1 V"
        },
        {
          "pinId": "d12-p23",
          "contextLabel": "Doors · 10:31 E6",
          "timestamp": "15 Jan 10:31",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E6",
          "outcome": "Opened",
          "detail": "24.4 V"
        },
        {
          "pinId": "d12-p24",
          "contextLabel": "Doors · 11:48 F3",
          "timestamp": "15 Jan 11:48",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F3",
          "outcome": "Opened",
          "detail": "25.4 V"
        },
        {
          "pinId": "d12-p25",
          "contextLabel": "Doors · 12:03 E1",
          "timestamp": "15 Jan 12:03",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "E1",
          "outcome": "Refused",
          "detail": "25.0 V"
        },
        {
          "pinId": "d12-p26",
          "contextLabel": "Doors · 12:07 F4",
          "timestamp": "15 Jan 12:07",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F4",
          "outcome": "Refused",
          "detail": "25.5 V"
        },
        {
          "pinId": "d12-p27",
          "contextLabel": "Doors · 12:11 F5",
          "timestamp": "15 Jan 12:11",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F5",
          "outcome": "Refused",
          "detail": "25.5 V"
        },
        {
          "pinId": "d12-p28",
          "contextLabel": "Doors · 12:52 B4",
          "timestamp": "15 Jan 12:52",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "B4",
          "outcome": "Refused",
          "detail": "25.2 V"
        },
        {
          "pinId": "d12-p29",
          "contextLabel": "Doors · 13:05 F3",
          "timestamp": "15 Jan 13:05",
          "actor": "Guest card",
          "sourceIp": "10.44.6.1",
          "action": "Card at door",
          "target": "F3",
          "outcome": "Refused",
          "detail": "25.6 V"
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "notes",
      "code": "GUARD-13",
      "title": "Train Manager’s Journal",
      "subtitle": "The Whimbrel, northbound, 14 to 15 January 2027",
      "categoryLabel": "HANDWRITTEN JOURNAL",
      "date": "15 Jan 2027",
      "author": "Effie Carrowdale",
      "meetingLocation": "On board",
      "attendeesPin": {
        "pinId": "d13-p01",
        "contextLabel": "Journal · Crew",
        "text": "Self. M. Haskellan, A. Purvey, D. Lamberwick, C. Threddle. For Tallowgate: I. Carrowdale. Thirty-two passengers after Crewe."
      },
      "agendaItems": [
        {
          "heading": "Thursday evening",
          "entries": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Journal · 20:15",
              "text": "Left London to time. Two degrees and a hard clear sky."
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Journal · 22:05",
              "text": "Crewe. Mr Strang joined. Ms Hallam did not. Left 22:12."
            },
            {
              "pinId": "d13-p04",
              "contextLabel": "Journal · 22:25",
              "text": "Heater dead in F2. With my leave Dougie took Mr Pennistrand along to E5, which was warm, and put it on the handheld."
            },
            {
              "pinId": "d13-p05",
              "contextLabel": "Journal · 00:20",
              "text": "Carlisle. New driver, who says there is snow and seems pleased."
            }
          ]
        },
        {
          "heading": "Standing at Achvannoch loop",
          "entries": [
            {
              "pinId": "d13-p06",
              "contextLabel": "Journal · 04:06",
              "text": "Stopped at the loop. Drift across the line beyond. The box telephone in the van is dead."
            },
            {
              "pinId": "d13-p07",
              "contextLabel": "Journal · 04:35",
              "text": "Opened the club car. Isla stayed in the van with the laptop, watching her lights."
            },
            {
              "pinId": "d13-p08",
              "contextLabel": "Journal · 04:44",
              "text": "Sent Murdo along the track to the signal box with a lamp and a message. He is sixty-one. Dougie is twenty-two, but Dougie would have come back without a hat."
            },
            {
              "pinId": "d13-p09",
              "contextLabel": "Journal · 05:30",
              "text": "Asked the handheld for a roll in case we had to walk people out. Went through F myself with a torch, as the heat was failing there. Two in their beds, one snoring. Did not go through the others."
            },
            {
              "pinId": "d13-p10",
              "contextLabel": "Journal · 05:41",
              "text": "Murdo back. Snow in his ears. Plough by seven, they say."
            },
            {
              "pinId": "d13-p11",
              "contextLabel": "Journal · 06:37",
              "text": "Casimir came for me. Miss Dacrewood on the floor of B2. Sent Murdo to rouse Dr Amesbury. Hip bruised, tea given, dignity intact."
            },
            {
              "pinId": "d13-p12",
              "contextLabel": "Journal · 07:05",
              "text": "Plough here. Its driver sent in for his breakfast, boots off, by my order."
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Journal · 08:31",
              "text": "Away. Four hours and twenty-five minutes."
            }
          ]
        },
        {
          "heading": "Friday",
          "entries": [
            {
              "pinId": "d13-p14",
              "contextLabel": "Journal · 10:14",
              "text": "Kinlorran. Three booked to leave. Two did."
            },
            {
              "pinId": "d13-p15",
              "contextLabel": "Journal · 11:32",
              "text": "Inverness. Found the third. Taxi, £84, and an apology."
            },
            {
              "pinId": "d13-p16",
              "contextLabel": "Journal · 12:24",
              "text": "Mr Garrow’s tablets were in F5 and everything electric was off, with my leave, while Isla started it again. My brass key was no help to him. Took out the ventilator panel and posted Dougie through it, he being the narrowest."
            },
            {
              "pinId": "d13-p17",
              "contextLabel": "Journal · 15:24",
              "text": "Skerravoe. The cat was waiting."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d13-p18",
          "contextLabel": "Journal · Signed for",
          "text": "One bottle to Achvannoch box. E. Carrowdale."
        },
        {
          "pinId": "d13-p19",
          "contextLabel": "Journal · To do",
          "text": "Ask Murdo why he would not look at me at breakfast."
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "register",
      "code": "SHED-14",
      "title": "Marl Lane Defect Book",
      "subtitle": "November 2026 to January 2027",
      "categoryLabel": "DEPOT BOOK",
      "date": "30 Jan 2027",
      "author": "Nerys Tobbington",
      "headerNotePin": {
        "pinId": "d14-p01",
        "contextLabel": "Depot · Heading",
        "text": "The train is at Marl Lane on Tuesdays, Thursdays, Saturdays and some of Sunday. Write the bird, not the letter. If you borrow my lamp, bring it back. N.T."
      },
      "columns": [
        "Date",
        "Coach",
        "What was wrong",
        "What I did"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Depot · 12 Nov day",
              "text": "12 Nov 2026"
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Depot · 12 Nov coach",
              "text": "Bittern"
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "Depot · 12 Nov fault",
              "text": "New locks"
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "Depot · 12 Nov work",
              "text": "Second day. Six on, six working, key tried in all six."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p06",
              "contextLabel": "Depot · 19 Nov day",
              "text": "19 Nov 2026"
            },
            {
              "pinId": "d14-p07",
              "contextLabel": "Depot · 19 Nov coach",
              "text": "Eider"
            },
            {
              "pinId": "d14-p08",
              "contextLabel": "Depot · 19 Nov fault",
              "text": "New locks"
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "Depot · 19 Nov work",
              "text": "Second day. Same as Bittern."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p10",
              "contextLabel": "Depot · 3 Dec day",
              "text": "3 Dec 2026"
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "Depot · 3 Dec coach",
              "text": "Fulmar"
            },
            {
              "pinId": "d14-p12",
              "contextLabel": "Depot · 3 Dec fault",
              "text": "New locks"
            },
            {
              "pinId": "d14-p13",
              "contextLabel": "Depot · 3 Dec work",
              "text": "Second day. Six on. Six round holes left over at the front, so I covered them with brass coat buttons."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p14",
              "contextLabel": "Depot · 15 Dec day",
              "text": "15 Dec 2026"
            },
            {
              "pinId": "d14-p15",
              "contextLabel": "Depot · 15 Dec coach",
              "text": "All three fitted"
            },
            {
              "pinId": "d14-p16",
              "contextLabel": "Depot · 15 Dec fault",
              "text": "Eighteen cabin doors dead from 08:00. No card would do it. Inside handles fine."
            },
            {
              "pinId": "d14-p17",
              "contextLabel": "Depot · 15 Dec work",
              "text": "Batteries 25 volts. Ten degrees, no frost. Isla had put something new on her laptop at breakfast and took it off again. No difference. All came back at 11:40."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d14-p18",
              "contextLabel": "Depot · 22 Dec day",
              "text": "22 Dec 2026"
            },
            {
              "pinId": "d14-p19",
              "contextLabel": "Depot · 22 Dec coach",
              "text": "Eider"
            },
            {
              "pinId": "d14-p20",
              "contextLabel": "Depot · 22 Dec fault",
              "text": "Cabin 2: basin chipped, left side, shape of Norway"
            },
            {
              "pinId": "d14-p21",
              "contextLabel": "Depot · 22 Dec work",
              "text": "Left as it is. Miss Dacrewood is attached to it."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d14-p22",
              "contextLabel": "Depot · 7 Jan day",
              "text": "7 Jan 2027"
            },
            {
              "pinId": "d14-p23",
              "contextLabel": "Depot · 7 Jan coach",
              "text": "Dotterel"
            },
            {
              "pinId": "d14-p24",
              "contextLabel": "Depot · 7 Jan fault",
              "text": "Kitchen screen covered in batter"
            },
            {
              "pinId": "d14-p25",
              "contextLabel": "Depot · 7 Jan work",
              "text": "Cleaned."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d14-p26",
              "contextLabel": "Depot · 12 Jan day",
              "text": "12 Jan 2027"
            },
            {
              "pinId": "d14-p27",
              "contextLabel": "Depot · 12 Jan coach",
              "text": "Eider"
            },
            {
              "pinId": "d14-p28",
              "contextLabel": "Depot · 12 Jan fault",
              "text": "Cabin 2: bell push sticking"
            },
            {
              "pinId": "d14-p29",
              "contextLabel": "Depot · 12 Jan work",
              "text": "Marmalade. Cleaned it, pressed it twenty times, twenty rings. Told the berth office it is fit to let. They will change the list next week."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d14-p30",
              "contextLabel": "Depot · 14 Jan day",
              "text": "14 Jan 2027"
            },
            {
              "pinId": "d14-p31",
              "contextLabel": "Depot · 14 Jan coach",
              "text": "Bittern, Eider"
            },
            {
              "pinId": "d14-p32",
              "contextLabel": "Depot · 14 Jan fault",
              "text": "Tanks frozen"
            },
            {
              "pinId": "d14-p33",
              "contextLabel": "Depot · 14 Jan work",
              "text": "Both off the train and on to the short road to thaw. Back on at 17:40, Eider first, as she stood nearer the points. Letters hung, doors swept, gone by six."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d14-p34",
              "contextLabel": "Depot · 17 Jan day",
              "text": "17 Jan 2027"
            },
            {
              "pinId": "d14-p35",
              "contextLabel": "Depot · 17 Jan coach",
              "text": "Fulmar"
            },
            {
              "pinId": "d14-p36",
              "contextLabel": "Depot · 17 Jan fault",
              "text": "Cabin 5: door panel out. Cabin 2: heater"
            },
            {
              "pinId": "d14-p37",
              "contextLabel": "Depot · 17 Jan work",
              "text": "New panel. New heater fuse."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d14-p38",
              "contextLabel": "Depot · 17 Jan b day",
              "text": "17 Jan 2027"
            },
            {
              "pinId": "d14-p39",
              "contextLabel": "Depot · 17 Jan b coach",
              "text": "Bittern"
            },
            {
              "pinId": "d14-p40",
              "contextLabel": "Depot · 17 Jan b fault",
              "text": "Cabin 5: reading lamp will not go out"
            },
            {
              "pinId": "d14-p41",
              "contextLabel": "Depot · 17 Jan b work",
              "text": "New switch. Swept the coach and sent what I found to Skerravoe. Whole train back in its proper order."
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d14-p42",
              "contextLabel": "Depot · 19 Jan day",
              "text": "19 Jan 2027"
            },
            {
              "pinId": "d14-p43",
              "contextLabel": "Depot · 19 Jan coach",
              "text": "All three fitted"
            },
            {
              "pinId": "d14-p44",
              "contextLabel": "Depot · 19 Jan fault",
              "text": "Eighteen doors dead again from 08:00"
            },
            {
              "pinId": "d14-p45",
              "contextLabel": "Depot · 19 Jan work",
              "text": "Four below. Batteries 25 volts. Nobody had touched the laptop. All came back at 13:05. Isla thinks it is the cold."
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d14-p46",
              "contextLabel": "Depot · 26 Jan day",
              "text": "26 Jan 2027"
            },
            {
              "pinId": "d14-p47",
              "contextLabel": "Depot · 26 Jan coach",
              "text": "Curlew"
            },
            {
              "pinId": "d14-p48",
              "contextLabel": "Depot · 26 Jan fault",
              "text": "Bell board shows cabin 4 when 3 is pressed"
            },
            {
              "pinId": "d14-p49",
              "contextLabel": "Depot · 26 Jan work",
              "text": "It has done that since 1974. Everybody knows."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "register",
      "code": "CLUB-15",
      "title": "Club Car Sheet",
      "subtitle": "Night of the snow, kept in pencil",
      "categoryLabel": "CLUB CAR SHEET",
      "date": "15 Jan 2027",
      "author": "Casimir Threddle",
      "headerNotePin": {
        "pinId": "d15-p01",
        "contextLabel": "Club · Heading",
        "text": "Cocoa free from 04:35. I write the cabin off the door card, because people lie about sugar. Nobody who sat down left before I shut the urn at ten past six."
      },
      "columns": [
        "Time",
        "Cabin",
        "Served",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Club · 04:38 time",
              "text": "04:38"
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "Club · 04:38 cabin",
              "text": "C1"
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Club · 04:38 served",
              "text": "2 cocoa"
            },
            {
              "pinId": "d15-p05",
              "contextLabel": "Club · 04:38 remark",
              "text": "Holding hands"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d15-p06",
              "contextLabel": "Club · 04:46 time",
              "text": "04:46"
            },
            {
              "pinId": "d15-p07",
              "contextLabel": "Club · 04:46 cabin",
              "text": "F1"
            },
            {
              "pinId": "d15-p08",
              "contextLabel": "Club · 04:46 served",
              "text": "2 cocoa"
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "Club · 04:46 remark",
              "text": "Not holding hands"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d15-p10",
              "contextLabel": "Club · 04:50 time",
              "text": "04:50"
            },
            {
              "pinId": "d15-p11",
              "contextLabel": "Club · 04:50 cabin",
              "text": "E1"
            },
            {
              "pinId": "d15-p12",
              "contextLabel": "Club · 04:50 served",
              "text": "2 tea"
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "Club · 04:50 remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d15-p14",
              "contextLabel": "Club · 04:55 time",
              "text": "04:55"
            },
            {
              "pinId": "d15-p15",
              "contextLabel": "Club · 04:55 cabin",
              "text": "E4"
            },
            {
              "pinId": "d15-p16",
              "contextLabel": "Club · 04:55 served",
              "text": "1 cocoa"
            },
            {
              "pinId": "d15-p17",
              "contextLabel": "Club · 04:55 remark",
              "text": "Told me the time. I had not asked."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d15-p18",
              "contextLabel": "Club · 05:05 time",
              "text": "05:05"
            },
            {
              "pinId": "d15-p19",
              "contextLabel": "Club · 05:05 cabin",
              "text": "F4"
            },
            {
              "pinId": "d15-p20",
              "contextLabel": "Club · 05:05 served",
              "text": "1 cocoa"
            },
            {
              "pinId": "d15-p21",
              "contextLabel": "Club · 05:05 remark",
              "text": "Asleep against the window by quarter past"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d15-p22",
              "contextLabel": "Club · 05:10 time",
              "text": "05:10"
            },
            {
              "pinId": "d15-p23",
              "contextLabel": "Club · 05:10 cabin",
              "text": "F6"
            },
            {
              "pinId": "d15-p24",
              "contextLabel": "Club · 05:10 served",
              "text": "1 coffee"
            },
            {
              "pinId": "d15-p25",
              "contextLabel": "Club · 05:10 remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d15-p26",
              "contextLabel": "Club · 05:15 time",
              "text": "05:15"
            },
            {
              "pinId": "d15-p27",
              "contextLabel": "Club · 05:15 cabin",
              "text": "C5"
            },
            {
              "pinId": "d15-p28",
              "contextLabel": "Club · 05:15 served",
              "text": "1 cocoa"
            },
            {
              "pinId": "d15-p29",
              "contextLabel": "Club · 05:15 remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d15-p30",
              "contextLabel": "Club · 05:20 time",
              "text": "05:20"
            },
            {
              "pinId": "d15-p31",
              "contextLabel": "Club · 05:20 cabin",
              "text": "Seats in A"
            },
            {
              "pinId": "d15-p32",
              "contextLabel": "Club · 05:20 served",
              "text": "5 cocoa"
            },
            {
              "pinId": "d15-p33",
              "contextLabel": "Club · 05:20 remark",
              "text": "Coats on"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d15-p34",
              "contextLabel": "Club · 06:35 time",
              "text": "06:35"
            },
            {
              "pinId": "d15-p35",
              "contextLabel": "Club · 06:35 cabin",
              "text": "B2"
            },
            {
              "pinId": "d15-p36",
              "contextLabel": "Club · 06:35 served",
              "text": "1 cocoa"
            },
            {
              "pinId": "d15-p37",
              "contextLabel": "Club · 06:35 remark",
              "text": "Took it along myself. She likes hers at half past six. Not drunk."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d15-p38",
              "contextLabel": "Club · 07:30 time",
              "text": "07:30"
            },
            {
              "pinId": "d15-p39",
              "contextLabel": "Club · 07:30 cabin",
              "text": "All"
            },
            {
              "pinId": "d15-p40",
              "contextLabel": "Club · 07:30 served",
              "text": "32 breakfasts"
            },
            {
              "pinId": "d15-p41",
              "contextLabel": "Club · 07:30 remark",
              "text": "32 passengers on the sheet, but one never came. The last plate went to a man I had never seen. Four eggs."
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d15-p42",
              "contextLabel": "Club · Stock time",
              "text": "15:30"
            },
            {
              "pinId": "d15-p43",
              "contextLabel": "Club · Stock cabin",
              "text": "Stock"
            },
            {
              "pinId": "d15-p44",
              "contextLabel": "Club · Stock served",
              "text": "Whisky: 11 bottles. Should be 12."
            },
            {
              "pinId": "d15-p45",
              "contextLabel": "Club · Stock remark",
              "text": "Not me. Ask Effie."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "register",
      "code": "LOST-16",
      "title": "Lost Property Ledger",
      "subtitle": "Parcels office, Skerravoe",
      "categoryLabel": "LOST PROPERTY LEDGER",
      "date": "05 Feb 2027",
      "author": "Skerravoe Parcels Office",
      "headerNotePin": {
        "pinId": "d16-p01",
        "contextLabel": "Ledger · Heading",
        "text": "Everything left on the Whimbrel comes here. Kept for a year and a day. The clerk’s remarks are the clerk’s own."
      },
      "columns": [
        "No.",
        "Found",
        "Where",
        "What",
        "What became of it"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Ledger · 231 number",
              "text": "231"
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Ledger · 231 found",
              "text": "14 Dec 2026"
            },
            {
              "pinId": "d16-p04",
              "contextLabel": "Ledger · 231 where",
              "text": "Avocet, seat 9"
            },
            {
              "pinId": "d16-p05",
              "contextLabel": "Ledger · 231 what",
              "text": "One glove, left"
            },
            {
              "pinId": "d16-p06",
              "contextLabel": "Ledger · 231 remark",
              "text": "Shelf 1. That makes seven left gloves."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d16-p07",
              "contextLabel": "Ledger · 232 number",
              "text": "232"
            },
            {
              "pinId": "d16-p08",
              "contextLabel": "Ledger · 232 found",
              "text": "18 Dec 2026"
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "Ledger · 232 where",
              "text": "Fulmar 3, under the pillow"
            },
            {
              "pinId": "d16-p10",
              "contextLabel": "Ledger · 232 what",
              "text": "Pocket telephone, grey, rubber edges, cracked corner, small picture of a duck on the back"
            },
            {
              "pinId": "d16-p11",
              "contextLabel": "Ledger · 232 remark",
              "text": "Nobody has asked. Stands on its charger by our kettle and is a very good clock."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d16-p12",
              "contextLabel": "Ledger · 233 number",
              "text": "233"
            },
            {
              "pinId": "d16-p13",
              "contextLabel": "Ledger · 233 found",
              "text": "21 Dec 2026"
            },
            {
              "pinId": "d16-p14",
              "contextLabel": "Ledger · 233 where",
              "text": "Dotterel"
            },
            {
              "pinId": "d16-p15",
              "contextLabel": "Ledger · 233 what",
              "text": "Set of teeth, lower"
            },
            {
              "pinId": "d16-p16",
              "contextLabel": "Ledger · 233 remark",
              "text": "Posted to a Mrs Kettleby. Thank-you card received."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d16-p17",
              "contextLabel": "Ledger · 234 number",
              "text": "234"
            },
            {
              "pinId": "d16-p18",
              "contextLabel": "Ledger · 234 found",
              "text": "4 Jan 2027"
            },
            {
              "pinId": "d16-p19",
              "contextLabel": "Ledger · 234 where",
              "text": "Curlew 1"
            },
            {
              "pinId": "d16-p20",
              "contextLabel": "Ledger · 234 what",
              "text": "Book: “Knots for All Occasions”"
            },
            {
              "pinId": "d16-p21",
              "contextLabel": "Ledger · 234 remark",
              "text": "Shelf 2"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d16-p22",
              "contextLabel": "Ledger · 235 number",
              "text": "235"
            },
            {
              "pinId": "d16-p23",
              "contextLabel": "Ledger · 235 found",
              "text": "11 Jan 2027"
            },
            {
              "pinId": "d16-p24",
              "contextLabel": "Ledger · 235 where",
              "text": "Eider 6"
            },
            {
              "pinId": "d16-p25",
              "contextLabel": "Ledger · 235 what",
              "text": "Trout, wrapped"
            },
            {
              "pinId": "d16-p26",
              "contextLabel": "Ledger · 235 remark",
              "text": "Not kept."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d16-p27",
              "contextLabel": "Ledger · 236 number",
              "text": "236"
            },
            {
              "pinId": "d16-p28",
              "contextLabel": "Ledger · 236 found",
              "text": "17 Jan 2027"
            },
            {
              "pinId": "d16-p29",
              "contextLabel": "Ledger · 236 where",
              "text": "Bittern 4, down the side of the bed"
            },
            {
              "pinId": "d16-p30",
              "contextLabel": "Ledger · 236 what",
              "text": "Stopwatch, silver, “E.N.” on the lid"
            },
            {
              "pinId": "d16-p31",
              "contextLabel": "Ledger · 236 remark",
              "text": "Looked up B4 in the berth list and wrote to a Dr Amesbury. He says it is not his. Shelf 1."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d16-p32",
              "contextLabel": "Ledger · 237 number",
              "text": "237"
            },
            {
              "pinId": "d16-p33",
              "contextLabel": "Ledger · 237 found",
              "text": "17 Jan 2027"
            },
            {
              "pinId": "d16-p34",
              "contextLabel": "Ledger · 237 where",
              "text": "Fulmar 5"
            },
            {
              "pinId": "d16-p35",
              "contextLabel": "Ledger · 237 what",
              "text": "Screwdriver, teeth marks on the handle"
            },
            {
              "pinId": "d16-p36",
              "contextLabel": "Ledger · 237 remark",
              "text": "Returned to Marl Lane"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d16-p37",
              "contextLabel": "Ledger · 238 number",
              "text": "238"
            },
            {
              "pinId": "d16-p38",
              "contextLabel": "Ledger · 238 found",
              "text": "1 Feb 2027"
            },
            {
              "pinId": "d16-p39",
              "contextLabel": "Ledger · 238 where",
              "text": "Avocet, seat 2"
            },
            {
              "pinId": "d16-p40",
              "contextLabel": "Ledger · 238 what",
              "text": "One glove, right"
            },
            {
              "pinId": "d16-p41",
              "contextLabel": "Ledger · 238 remark",
              "text": "Shelf 1"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "register",
      "code": "KIT-17",
      "title": "Eiderdown Equipment List",
      "subtitle": "What was delivered to the Whimbrel, and when",
      "categoryLabel": "DELIVERY LIST",
      "date": "04 Dec 2026",
      "author": "Isla Carrowdale",
      "headerNotePin": {
        "pinId": "d17-p01",
        "contextLabel": "Kit · Heading",
        "text": "Signed for at Marl Lane. Address means the number a device uses on the train’s own network. The stickers are mine. They are birds because everything here is."
      },
      "columns": [
        "Item",
        "Number",
        "Delivered",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Kit · Lock bodies item",
              "text": "Lock body, type N40"
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Kit · Lock bodies number",
              "text": "18"
            },
            {
              "pinId": "d17-p04",
              "contextLabel": "Kit · Lock bodies date",
              "text": "12 on 9 November, 6 on 30 November"
            },
            {
              "pinId": "d17-p05",
              "contextLabel": "Kit · Lock bodies remarks",
              "text": "One to a cabin"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d17-p06",
              "contextLabel": "Kit · Key barrels item",
              "text": "Key barrel for N40, cut to the brass key"
            },
            {
              "pinId": "d17-p07",
              "contextLabel": "Kit · Key barrels number",
              "text": "12"
            },
            {
              "pinId": "d17-p08",
              "contextLabel": "Kit · Key barrels date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p09",
              "contextLabel": "Kit · Key barrels remarks",
              "text": "One to a lock"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d17-p10",
              "contextLabel": "Kit · Pushes item",
              "text": "Bell push"
            },
            {
              "pinId": "d17-p11",
              "contextLabel": "Kit · Pushes number",
              "text": "18"
            },
            {
              "pinId": "d17-p12",
              "contextLabel": "Kit · Pushes date",
              "text": "12 on 9 November, 6 on 30 November"
            },
            {
              "pinId": "d17-p13",
              "contextLabel": "Kit · Pushes remarks",
              "text": ""
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d17-p14",
              "contextLabel": "Kit · HH-01 item",
              "text": "Handheld HH-01, robin"
            },
            {
              "pinId": "d17-p15",
              "contextLabel": "Kit · HH-01 number",
              "text": "1"
            },
            {
              "pinId": "d17-p16",
              "contextLabel": "Kit · HH-01 date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p17",
              "contextLabel": "Kit · HH-01 remarks",
              "text": "Effie. Address 10.44.6.41"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d17-p18",
              "contextLabel": "Kit · HH-02 item",
              "text": "Handheld HH-02, owl"
            },
            {
              "pinId": "d17-p19",
              "contextLabel": "Kit · HH-02 number",
              "text": "1"
            },
            {
              "pinId": "d17-p20",
              "contextLabel": "Kit · HH-02 date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p21",
              "contextLabel": "Kit · HH-02 remarks",
              "text": "Murdo. Address 10.44.6.42"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d17-p22",
              "contextLabel": "Kit · HH-03 item",
              "text": "Handheld HH-03, puffin"
            },
            {
              "pinId": "d17-p23",
              "contextLabel": "Kit · HH-03 number",
              "text": "1"
            },
            {
              "pinId": "d17-p24",
              "contextLabel": "Kit · HH-03 date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p25",
              "contextLabel": "Kit · HH-03 remarks",
              "text": "Dougie. Address 10.44.6.43"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d17-p26",
              "contextLabel": "Kit · HH-04 item",
              "text": "Handheld HH-04, wren"
            },
            {
              "pinId": "d17-p27",
              "contextLabel": "Kit · HH-04 number",
              "text": "1"
            },
            {
              "pinId": "d17-p28",
              "contextLabel": "Kit · HH-04 date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p29",
              "contextLabel": "Kit · HH-04 remarks",
              "text": "Agnes. Address 10.44.6.44"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d17-p30",
              "contextLabel": "Kit · HH-05 item",
              "text": "Handheld HH-05, duck"
            },
            {
              "pinId": "d17-p31",
              "contextLabel": "Kit · HH-05 number",
              "text": "1"
            },
            {
              "pinId": "d17-p32",
              "contextLabel": "Kit · HH-05 date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p33",
              "contextLabel": "Kit · HH-05 remarks",
              "text": "Spare, goes to whoever needs it. Address 10.44.6.45"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d17-p34",
              "contextLabel": "Kit · HH-06 item",
              "text": "Handheld HH-06, swan"
            },
            {
              "pinId": "d17-p35",
              "contextLabel": "Kit · HH-06 number",
              "text": "1"
            },
            {
              "pinId": "d17-p36",
              "contextLabel": "Kit · HH-06 date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p37",
              "contextLabel": "Kit · HH-06 remarks",
              "text": "Mine. Address 10.44.6.46"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d17-p38",
              "contextLabel": "Kit · Laptop item",
              "text": "Laptop, kept in the van"
            },
            {
              "pinId": "d17-p39",
              "contextLabel": "Kit · Laptop number",
              "text": "1"
            },
            {
              "pinId": "d17-p40",
              "contextLabel": "Kit · Laptop date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p41",
              "contextLabel": "Kit · Laptop remarks",
              "text": "Mine. Address 10.44.6.21"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d17-p42",
              "contextLabel": "Kit · Screen item",
              "text": "Kitchen screen"
            },
            {
              "pinId": "d17-p43",
              "contextLabel": "Kit · Screen number",
              "text": "1"
            },
            {
              "pinId": "d17-p44",
              "contextLabel": "Kit · Screen date",
              "text": "9 November"
            },
            {
              "pinId": "d17-p45",
              "contextLabel": "Kit · Screen remarks",
              "text": "Wipe-clean, luckily"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "log",
      "code": "SIGN-18",
      "title": "Handheld Sign-on Record",
      "subtitle": "Selected days, December to February",
      "categoryLabel": "SYSTEM LOG",
      "date": "05 Feb 2027",
      "author": "Eiderdown",
      "systemName": "Eiderdown handhelds",
      "queryWindowPin": {
        "pinId": "d18-p01",
        "contextLabel": "Sign-on · Window",
        "text": "Handhelds that signed on, and the passenger lists sent to them. Times in London time."
      },
      "entries": [
        {
          "pinId": "d18-p02",
          "contextLabel": "Sign-on · 17 Dec 05 on",
          "timestamp": "17 Dec 19:00",
          "actor": "HH-05",
          "sourceIp": "10.44.6.45",
          "action": "Passenger list",
          "target": "17 December train",
          "outcome": "Received",
          "detail": "41 names"
        },
        {
          "pinId": "d18-p03",
          "contextLabel": "Sign-on · 17 Dec 05 off",
          "timestamp": "17 Dec 23:52",
          "actor": "HH-05",
          "sourceIp": "10.44.6.45",
          "action": "Last seen on train",
          "target": "Avocet to Fulmar",
          "outcome": "Signed on",
          "detail": "Dougie Lamberwick"
        },
        {
          "pinId": "d18-p04",
          "contextLabel": "Sign-on · 20 Dec",
          "timestamp": "20 Dec 19:00",
          "actor": "HH-05",
          "sourceIp": "198.51.100.77",
          "action": "Passenger list",
          "target": "20 December train",
          "outcome": "Received",
          "detail": "38 names. Battery full."
        },
        {
          "pinId": "d18-p05",
          "contextLabel": "Sign-on · 7 Jan",
          "timestamp": "07 Jan 19:00",
          "actor": "HH-05",
          "sourceIp": "198.51.100.77",
          "action": "Passenger list",
          "target": "7 January train",
          "outcome": "Received",
          "detail": "36 names. Battery full."
        },
        {
          "pinId": "d18-p06",
          "contextLabel": "Sign-on · 14 Jan 01",
          "timestamp": "14 Jan 19:00",
          "actor": "HH-01",
          "sourceIp": "10.44.6.41",
          "action": "Passenger list",
          "target": "14 January train",
          "outcome": "Received",
          "detail": "33 names, 1 help note"
        },
        {
          "pinId": "d18-p07",
          "contextLabel": "Sign-on · 14 Jan 02",
          "timestamp": "14 Jan 19:00",
          "actor": "HH-02",
          "sourceIp": "10.44.6.42",
          "action": "Passenger list",
          "target": "14 January train",
          "outcome": "Received",
          "detail": "33 names, 1 help note"
        },
        {
          "pinId": "d18-p08",
          "contextLabel": "Sign-on · 14 Jan 03",
          "timestamp": "14 Jan 19:00",
          "actor": "HH-03",
          "sourceIp": "10.44.6.43",
          "action": "Passenger list",
          "target": "14 January train",
          "outcome": "Received",
          "detail": "33 names, 1 help note"
        },
        {
          "pinId": "d18-p09",
          "contextLabel": "Sign-on · 14 Jan 04",
          "timestamp": "14 Jan 19:00",
          "actor": "HH-04",
          "sourceIp": "10.44.6.44",
          "action": "Passenger list",
          "target": "14 January train",
          "outcome": "Received",
          "detail": "33 names, 1 help note"
        },
        {
          "pinId": "d18-p10",
          "contextLabel": "Sign-on · 14 Jan 05",
          "timestamp": "14 Jan 19:00",
          "actor": "HH-05",
          "sourceIp": "198.51.100.77",
          "action": "Passenger list",
          "target": "14 January train",
          "outcome": "Received",
          "detail": "33 names, 1 help note. Battery full."
        },
        {
          "pinId": "d18-p11",
          "contextLabel": "Sign-on · 14 Jan 06",
          "timestamp": "14 Jan 19:00",
          "actor": "HH-06",
          "sourceIp": "10.44.6.46",
          "action": "Passenger list",
          "target": "14 January train",
          "outcome": "Received",
          "detail": "33 names, 1 help note"
        },
        {
          "pinId": "d18-p12",
          "contextLabel": "Sign-on · 15 Jan",
          "timestamp": "15 Jan 16:02",
          "actor": "HH-02",
          "sourceIp": "198.51.100.77",
          "action": "Sign-on",
          "target": "Station wireless, Skerravoe",
          "outcome": "Signed on",
          "detail": "Murdo Haskellan"
        },
        {
          "pinId": "d18-p13",
          "contextLabel": "Sign-on · 4 Feb",
          "timestamp": "04 Feb 19:00",
          "actor": "HH-05",
          "sourceIp": "198.51.100.77",
          "action": "Passenger list",
          "target": "4 February train",
          "outcome": "Received",
          "detail": "40 names, 2 help notes. Battery full."
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "register",
      "code": "BILL-19",
      "title": "Account with the Lock Maker",
      "subtitle": "Tallowgate’s copy of a statement from Tannegg Schliesstechnik",
      "categoryLabel": "STATEMENT OF ACCOUNT",
      "date": "01 Feb 2027",
      "author": "Tannegg Schliesstechnik GmbH",
      "headerNotePin": {
        "pinId": "d19-p01",
        "contextLabel": "Account · Heading",
        "text": "Customer: Tallowgate Systems Ltd, Reading. Locks in service: 18. All times are London time. Clause 8 of our conditions applies to late accounts."
      },
      "columns": [
        "Invoice",
        "For",
        "Due",
        "Money received"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Account · 1102 invoice",
              "text": "TA-1102"
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Account · 1102 what",
              "text": "12 locks and October service"
            },
            {
              "pinId": "d19-p04",
              "contextLabel": "Account · 1102 due",
              "text": "16 Nov 2026"
            },
            {
              "pinId": "d19-p05",
              "contextLabel": "Account · 1102 received",
              "text": "13 Nov 2026, 10:20"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d19-p06",
              "contextLabel": "Account · 1131 invoice",
              "text": "TA-1131"
            },
            {
              "pinId": "d19-p07",
              "contextLabel": "Account · 1131 what",
              "text": "November service"
            },
            {
              "pinId": "d19-p08",
              "contextLabel": "Account · 1131 due",
              "text": "14 Dec 2026"
            },
            {
              "pinId": "d19-p09",
              "contextLabel": "Account · 1131 received",
              "text": "15 Dec 2026, 11:32"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d19-p10",
              "contextLabel": "Account · 1158 invoice",
              "text": "TA-1158"
            },
            {
              "pinId": "d19-p11",
              "contextLabel": "Account · 1158 what",
              "text": "6 locks"
            },
            {
              "pinId": "d19-p12",
              "contextLabel": "Account · 1158 due",
              "text": "31 Dec 2026"
            },
            {
              "pinId": "d19-p13",
              "contextLabel": "Account · 1158 received",
              "text": "30 Dec 2026, 15:47"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d19-p14",
              "contextLabel": "Account · 1177 invoice",
              "text": "TA-1177"
            },
            {
              "pinId": "d19-p15",
              "contextLabel": "Account · 1177 what",
              "text": "December service"
            },
            {
              "pinId": "d19-p16",
              "contextLabel": "Account · 1177 due",
              "text": "18 Jan 2027"
            },
            {
              "pinId": "d19-p17",
              "contextLabel": "Account · 1177 received",
              "text": "19 Jan 2027, 12:58"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d19-p18",
              "contextLabel": "Account · 1203 invoice",
              "text": "TA-1203"
            },
            {
              "pinId": "d19-p19",
              "contextLabel": "Account · 1203 what",
              "text": "January service"
            },
            {
              "pinId": "d19-p20",
              "contextLabel": "Account · 1203 due",
              "text": "15 Feb 2027"
            },
            {
              "pinId": "d19-p21",
              "contextLabel": "Account · 1203 received",
              "text": "–"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "policy",
      "code": "SET-20",
      "title": "Eiderdown Settings Sheet",
      "subtitle": "The Whimbrel, as set up for the pilot",
      "categoryLabel": "SETTINGS SHEET",
      "date": "03 Dec 2026",
      "author": "Isla Carrowdale",
      "docControl": {
        "versionPin": {
          "pinId": "d20-p01",
          "contextLabel": "Settings · Version",
          "text": "Third version, 3 December 2026"
        },
        "ownerPin": {
          "pinId": "d20-p02",
          "contextLabel": "Settings · Owner",
          "text": "Onboard Engineer, Tallowgate Systems"
        },
        "reviewCyclePin": {
          "pinId": "d20-p03",
          "contextLabel": "Settings · Review",
          "text": "At each new coach"
        },
        "classificationPin": {
          "pinId": "d20-p04",
          "contextLabel": "Settings · Circulation",
          "text": "Tallowgate, Marl Lane, Operations Director"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Coaches",
          "clauses": [
            {
              "pinId": "d20-p05",
              "contextLabel": "Settings · Coach names",
              "text": "The boxes on the three coaches show as B, E and F."
            },
            {
              "pinId": "d20-p06",
              "contextLabel": "Settings · Coach stewards",
              "text": "Calls go to the steward named for that letter on the night’s berth list."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Cards",
          "clauses": [
            {
              "pinId": "d20-p07",
              "contextLabel": "Settings · Guest cards",
              "text": "The steward sets the card at the cabin door, whichever cabin it is, and enters the passenger’s stop and the number of people. The card then ends by itself."
            },
            {
              "pinId": "d20-p08",
              "contextLabel": "Settings · Staff cards",
              "text": "Staff cards are renewed at the start of each trip."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Bells and help",
          "clauses": [
            {
              "pinId": "d20-p09",
              "contextLabel": "Settings · Accepting",
              "text": "A call can be accepted on any device that is signed on to the train."
            },
            {
              "pinId": "d20-p10",
              "contextLabel": "Settings · Moves",
              "text": "Enter the old cabin and the new cabin. The old one comes off the roll. Only cabins in fitted coaches can be chosen."
            },
            {
              "pinId": "d20-p11",
              "contextLabel": "Settings · Alerts",
              "text": "Sent 20 minutes before the train really arrives, worked out from its position."
            }
          ]
        },
        {
          "number": "4",
          "heading": "Roll call and handhelds",
          "clauses": [
            {
              "pinId": "d20-p12",
              "contextLabel": "Settings · Roll",
              "text": "Adds up the numbers entered for the cards that have opened a door."
            },
            {
              "pinId": "d20-p13",
              "contextLabel": "Settings · Lists",
              "text": "The passenger list goes out at 19:00 on the day of travel."
            },
            {
              "pinId": "d20-p14",
              "contextLabel": "Settings · Blocking",
              "text": "Ring the office and quote the number on the back."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "notes",
      "code": "NOTE-21",
      "title": "Murdo Haskellan’s Notebook",
      "subtitle": "Two pages, 14 and 15 January",
      "categoryLabel": "STEWARD’S NOTEBOOK",
      "date": "15 Jan 2027",
      "author": "Murdo Haskellan",
      "meetingLocation": "Pantry, coach C",
      "attendeesPin": {
        "pinId": "d21-p01",
        "contextLabel": "Notebook · Cover",
        "text": "M. Haskellan. If found, return to the Whimbrel. If I am found, likewise."
      },
      "agendaItems": [
        {
          "heading": "Going north",
          "entries": [
            {
              "pinId": "d21-p02",
              "contextLabel": "Notebook · Miss D",
              "text": "Miss Dacrewood is in B this trip. They would not let her have 2, on account of the bell. Thirty years she has had that cabin. She waved."
            },
            {
              "pinId": "d21-p03",
              "contextLabel": "Notebook · Bells early",
              "text": "Bell from 1 at five past eleven. Went along. The Fennicks said they had not touched it."
            },
            {
              "pinId": "d21-p04",
              "contextLabel": "Notebook · Deaf gentleman",
              "text": "The deaf gentleman in 5 cannot sleep, the reading lamp will not go out. The Crewe lady never came, so at twenty to one I put him in her bed. Went off like a child."
            }
          ]
        },
        {
          "heading": "The snow",
          "entries": [
            {
              "pinId": "d21-p05",
              "contextLabel": "Notebook · Cabin 2",
              "text": "Twenty-five past four, bell from 2. Nobody there. Bed made up, cold as a church."
            },
            {
              "pinId": "d21-p06",
              "contextLabel": "Notebook · The walk",
              "text": "Out to the box with the lamp from quarter to five. Snow to the knee. Back at 05:41 and could not feel my face."
            },
            {
              "pinId": "d21-p07",
              "contextLabel": "Notebook · Isla",
              "text": "Isla met me at the van door. She says the push in 2 is faulty and not to run about after it. She called me Murdo. She only does that at work."
            },
            {
              "pinId": "d21-p08",
              "contextLabel": "Notebook · The last bell",
              "text": "It went again at ten to six. I closed it and sat down."
            },
            {
              "pinId": "d21-p09",
              "contextLabel": "Notebook · The doctor",
              "text": "Miss D found on the floor. I roused Dr Amesbury, and when he was down beside her he wanted his bag, so I ran back to his cabin for it."
            },
            {
              "pinId": "d21-p10",
              "contextLabel": "Notebook · After",
              "text": "She says she rang. Agnes swears nothing came to her. I believe the both of them."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d21-p11",
          "contextLabel": "Notebook · To do",
          "text": "Thaw boots. Ring Isla on Sunday. Do not talk about work."
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "email",
      "code": "MAIL-22",
      "title": "Emails: After the Snow",
      "subtitle": "Tallowgate and Whimbrel, December to January",
      "categoryLabel": "EMAIL THREAD",
      "date": "25 Jan 2027",
      "author": "Isla Carrowdale",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Damian Prowting",
          "to": "Isla Carrowdale",
          "sentAt": "15 Dec 2026 11:34",
          "subject": "Doors",
          "headerPin": {
            "pinId": "d22-p01",
            "contextLabel": "Emails · First heading",
            "text": "Reading to Marl Lane"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p02",
              "contextLabel": "Emails · First text",
              "text": "Give it five minutes and try them again. I will explain when I see you."
            }
          ],
          "signature": "Damian"
        },
        {
          "messageId": "m-02",
          "from": "Isla Carrowdale",
          "to": "Damian Prowting",
          "sentAt": "16 Jan 2027 09:10",
          "subject": "Eleven refusals",
          "headerPin": {
            "pinId": "d22-p03",
            "contextLabel": "Emails · Second heading",
            "text": "After the night in the snow"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p04",
              "contextLabel": "Emails · Second cards",
              "text": "I have looked at the eleven cards. I told everybody it was the batteries. The best battery on the train turned away five people, so I am not happy with that."
            },
            {
              "pinId": "d22-p05",
              "contextLabel": "Emails · Second parents",
              "text": "I am going to need a week off from my mother and father. I love them and they are both on nights."
            }
          ],
          "signature": "Isla"
        },
        {
          "messageId": "m-03",
          "from": "Damian Prowting",
          "to": "Isla Carrowdale",
          "sentAt": "16 Jan 2027 09:42",
          "subject": "Re: Eleven refusals",
          "headerPin": {
            "pinId": "d22-p06",
            "contextLabel": "Emails · Third heading",
            "text": "Answer"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p07",
              "contextLabel": "Emails · Third reply",
              "text": "Keep looking. I will put cold in the report for now and change it when you know."
            }
          ],
          "signature": "Damian"
        },
        {
          "messageId": "m-04",
          "from": "Rupert Stavingley",
          "to": "Damian Prowting",
          "sentAt": "20 Jan 2027 17:20",
          "subject": "Yesterday",
          "headerPin": {
            "pinId": "d22-p08",
            "contextLabel": "Emails · Fourth heading",
            "text": "From the Operations Director"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p09",
              "contextLabel": "Emails · Fourth question",
              "text": "Nerys tells me that the doors went off again. Should I be worried?"
            },
            {
              "pinId": "d22-p10",
              "contextLabel": "Emails · Fourth yes",
              "text": "I told the Chair this would work. My last idea was the heated towel rails, and we do not speak of the towel rails."
            }
          ],
          "signature": "Rupert"
        },
        {
          "messageId": "m-05",
          "from": "Damian Prowting",
          "to": "Rupert Stavingley",
          "sentAt": "20 Jan 2027 17:31",
          "subject": "Re: Yesterday",
          "headerPin": {
            "pinId": "d22-p11",
            "contextLabel": "Emails · Fifth heading",
            "text": "Answer to the Operations Director"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p12",
              "contextLabel": "Emails · Fifth answer",
              "text": "Nothing to worry about. There was something to settle with a parts supplier and it is settled. I will take you through it before you sign."
            }
          ],
          "signature": "Damian"
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "notes",
      "code": "BOX-23",
      "title": "Achvannoch Signal Box: Occurrence Sheet",
      "subtitle": "15 January 2027",
      "categoryLabel": "SIGNAL BOX RECORD",
      "date": "15 Jan 2027",
      "author": "Una Birkhope",
      "meetingLocation": "Achvannoch",
      "attendeesPin": {
        "pinId": "d23-p01",
        "contextLabel": "Box · On duty",
        "text": "U. Birkhope, signaller, from 22:00. Alone, with a stove."
      },
      "agendaItems": [
        {
          "heading": "Before dawn",
          "entries": [
            {
              "pinId": "d23-p02",
              "contextLabel": "Box · 04:03",
              "text": "Signal put to red for the Whimbrel. Drift in the cutting, two metres."
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "Box · 04:10",
              "text": "Rang the train. Line dead. Rang for the plough. Mr Strummond was asleep and said so."
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "Box · 05:04",
              "text": "Steward from the train at the door with a lamp. Snow to his knees. Gave him tea and told him about the plough."
            },
            {
              "pinId": "d23-p05",
              "contextLabel": "Box · 05:22",
              "text": "Steward left. He was singing."
            },
            {
              "pinId": "d23-p06",
              "contextLabel": "Box · 06:58",
              "text": "Plough passed the box."
            }
          ]
        },
        {
          "heading": "After",
          "entries": [
            {
              "pinId": "d23-p07",
              "contextLabel": "Box · 07:50",
              "text": "Mr Strummond back from the train, boots in hand. Says the breakfast is better than home."
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "Box · 08:31 box",
              "text": "Whimbrel away."
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "Box · 08:40",
              "text": "Looked in the bag Mr Strummond left with me. One bottle, with the train manager’s compliments. Locked up until I am off duty."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d23-p10",
          "contextLabel": "Box · Repair",
          "text": "Telephone line to the loop: reported again."
        }
      ]
    },
    {
      "id": "doc-24",
      "kind": "brief",
      "code": "PAPER-24",
      "title": "One Key for the Whimbrel",
      "subtitle": "Paper for the board, 1 February 2027",
      "categoryLabel": "BOARD PAPER",
      "date": "01 Feb 2027",
      "author": "Rupert Stavingley",
      "fromRole": "Rupert Stavingley, Operations Director",
      "toRole": "The board",
      "metadataRows": [
        {
          "label": "Cost",
          "valuePin": {
            "pinId": "d24-p01",
            "contextLabel": "Paper · Cost",
            "text": "£186,000 over three years"
          }
        },
        {
          "label": "Saves",
          "valuePin": {
            "pinId": "d24-p02",
            "contextLabel": "Paper · Saves",
            "text": "£23,000 a year in keys, paper and repairs"
          }
        },
        {
          "label": "Asks for",
          "valuePin": {
            "pinId": "d24-p03",
            "contextLabel": "Paper · Asks for",
            "text": "A signature by 12 February 2027"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d24-p04",
          "contextLabel": "Paper · Old bells",
          "text": "We should be honest about the old bells. Before the pilot, the wire bells on Bittern, Eider and Fulmar failed 61 times in a winter. On most of those nights nobody knew until breakfast. Going back is not free and it is not safe."
        },
        {
          "pinId": "d24-p05",
          "contextLabel": "Paper · Brass keys",
          "text": "The brass keys would go on 1 March. A dealer in Kent has offered £140 for the lot. I know that some of the crew are sentimental about them."
        },
        {
          "pinId": "d24-p06",
          "contextLabel": "Paper · Relatives",
          "text": "For completeness: Tallowgate’s onboard engineer is the daughter of our train manager and our senior steward, who are divorced. All three wrote to me on 2 November 2026, before the pilot, on separate sheets of paper."
        },
        {
          "pinId": "d24-p07",
          "contextLabel": "Paper · Night staff",
          "text": "Nobody loses a job. The stewards walk the length of the train eleven times a night and I should like it to be six."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-11",
      "title": "Bell and alert log",
      "providerName": "Tallowgate, Eiderdown",
      "description": "Calls, moves and alerts for the night of 14 January.",
      "slotCost": 2
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "Cabin lock log",
      "providerName": "Tallowgate, Eiderdown",
      "description": "Selected card readings for the same night.",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "The train manager’s journal",
      "providerName": "Whimbrel, Train Manager",
      "description": "Her handwritten pages for the trip.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "Marl Lane defect book",
      "providerName": "Whimbrel, Carriage Fitter",
      "description": "Three months of faults and repairs in London.",
      "slotCost": 2
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "Club car sheet",
      "providerName": "Whimbrel, Chef",
      "description": "What was served on the night of the snow.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "Lost property ledger",
      "providerName": "Skerravoe Parcels Office",
      "description": "Items found on the train since December.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "Eiderdown equipment list",
      "providerName": "Tallowgate, Onboard Engineer",
      "description": "What was delivered to the depot.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "Handheld sign-on record",
      "providerName": "Tallowgate, Eiderdown",
      "description": "Selected days from December to February.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "Lock maker’s account",
      "providerName": "Tallowgate, Accounts",
      "description": "A one-page statement.",
      "slotCost": 2
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "Settings sheet",
      "providerName": "Tallowgate, Onboard Engineer",
      "description": "How the system was set up in December.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "Steward’s notebook",
      "providerName": "Whimbrel, Night Steward",
      "description": "Two pages. He asks for it back.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "Emails after the snow",
      "providerName": "Whimbrel, Chair’s office",
      "description": "Five messages between the two companies.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-23",
      "title": "Signal box record",
      "providerName": "Achvannoch signal box",
      "description": "The signaller’s sheet for 15 January.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "Board paper",
      "providerName": "Whimbrel, Operations Director",
      "description": "The case for the contract.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Murdo Haskellan",
      "role": "Night Steward",
      "organisation": "The Whimbrel Sleeping Car Company Ltd",
      "location": "Pantry, coach C",
      "look": { "skin": 1, "hair": "crop", "tone": "grey", "top": "waistcoat", "colour": "black", "beard": "moustache", "bowTie": true, "lines": true },
      "slotCost": 2,
      "bio": "Sixty-one. Thirty-six years on the Whimbrel. Knows how four hundred people take their tea. Has not slept well since January.",
      "openingLine": "Sit down, you’re swaying. You get used to it. Tea?",
      "defaultPinReaction": "Nothing to add to that one. I could tell you who takes sugar, if it helps.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-21"
        ],
        "reaction": "That’s my notebook. I’ve nothing to add, but I’d like it back."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Did you ignore a bell that night?",
          "response": "One. The last. The first time it went I walked along to 2 and there was nobody in it, only a cold bed. When I came back from the signal box I was told it was the push. So when it went again I shut it off. I have thought about that a good deal.",
          "responsePinId": "p01-qp01",
          "responseContextLabel": "Haskellan · The bell"
        },
        {
          "id": "p01-q02",
          "prompt": "Did you go into any cabin while the passenger was out?",
          "response": "Dr Amesbury’s. He was on the floor beside Miss Dacrewood, holding her wrist, and he asked for his bag. In and out. I did not touch another thing.",
          "responsePinId": "p01-qp02",
          "responseContextLabel": "Haskellan · The doctor’s cabin"
        },
        {
          "id": "p01-q03",
          "prompt": "Where did Mr Pennistrand sleep?",
          "response": "Dougie put him in 5 and the lamp there would not go out. I found him a better bed, with a brass key and no wee lights. I never thought to tell Dougie. He was not at breakfast, I noticed that. I thought, let the man sleep.",
          "responsePinId": "p01-qp03",
          "responseContextLabel": "Haskellan · The deaf gentleman"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d11-p09"
          ],
          "reaction": "That’s my name. At two minutes past five I was up to my knees on the way to the signal box, with a lamp in one hand and my hat in the other. The handheld was inside my jacket, and out there it has nothing to talk to. So who was that?",
          "reactionPinId": "p01-rp01",
          "reactionContextLabel": "Haskellan · Shown the call at two minutes past five"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d11-p07",
            "d11-p11"
          ],
          "reaction": "Aye, that’s 2, and the first time it rang I went to 2. I know my own coach. Well. I know my own coach by the smell, and it smelled of paint that night, not lavender. I put it down to the cold.",
          "reactionPinId": "p01-rp02",
          "reactionContextLabel": "Haskellan · Shown the calls marked E2"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d12-p11",
            "d10-p08",
            "d10-p07"
          ],
          "reaction": "That was my card, when I was fetching the bag. But it was the doctor’s door I opened. Mr Nuttersall’s is the other side of the club car. I never went near it.",
          "reactionPinId": "p01-rp03",
          "reactionContextLabel": "Haskellan · Shown the entry for E4",
          "early": {
            "questionId": "p01-q02",
            "reaction": "A steward’s card opens doors. That’s what it’s for. I was up and down the train all night and I’d not swear to every handle. Is somebody saying something about me?",
            "reactionPinId": "p01-rp04",
            "reactionContextLabel": "Haskellan · Shown the E4 papers"
          }
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Effie Carrowdale",
      "role": "Train Manager",
      "organisation": "The Whimbrel Sleeping Car Company Ltd",
      "location": "The van, coach A",
      "look": { "skin": 1, "hair": "bob", "tone": "grey", "top": "uniform", "colour": "navy", "hat": "peaked", "lines": true },
      "slotCost": 2,
      "bio": "Fifty-nine. Wrote the Night Rules, all fourteen editions. Was married to the night steward for nineteen years and now sees him three nights a week.",
      "openingLine": "You have twenty minutes. After that we are in a tunnel and I cannot hear anybody.",
      "defaultPinReaction": "I dare say. I have nothing to add to it.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-09",
          "doc-13"
        ],
        "reaction": "I wrote that. I have nothing to add to it."
      },
      "questions": [
        {
          "id": "p02-q01",
          "prompt": "Why did you ask for a roll call?",
          "response": "In case we had to walk them out through the snow. I wanted to know who was in which bed. I looked in F with my own eyes and I took the rest from the screen. If I had not had the screen, I would have opened every door on that train.",
          "responsePinId": "p02-qp01",
          "responseContextLabel": "Carrowdale · The roll"
        },
        {
          "id": "p02-q02",
          "prompt": "What happened at cabin F5?",
          "response": "Mr Garrow takes a tablet at noon. Isla had turned everything off to clear the faults. My key did nothing, and it was not ice: the coach had warmed up by then and so had the door. So out came the ventilator panel, and in went Dougie.",
          "responsePinId": "p02-qp02",
          "responseContextLabel": "Carrowdale · The panel"
        },
        {
          "id": "p02-q03",
          "prompt": "Who was in the van while the train stood?",
          "response": "Isla. She had the laptop on her knee and a blanket round it. The rest of us were running up and down with cocoa. Nobody else went in there until Murdo came back.",
          "responsePinId": "p02-qp03",
          "responseContextLabel": "Carrowdale · The van"
        }
      ],
      "pinReactions": [
        {
          "id": "p02-r01",
          "triggerPinIds": [
            "d11-p10"
          ],
          "reaction": "Six in F. I had just walked through F. Well, I thought, they have gone back to bed behind me. One does like to believe a number.",
          "reactionPinId": "p02-rp01",
          "reactionContextLabel": "Carrowdale · Shown the roll call entry"
        },
        {
          "id": "p02-r02",
          "triggerPinIds": [
            "d11-p13",
            "d11-p03",
            "d12-p22"
          ],
          "reaction": "Dougie went to that door, and he was right to. What he did not know is that Mr Pennistrand had moved on again. Nor did I, until Inverness.",
          "reactionPinId": "p02-rp02",
          "reactionContextLabel": "Carrowdale · Shown the help alert"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Casimir Threddle",
      "role": "Chef",
      "organisation": "The Whimbrel Sleeping Car Company Ltd",
      "location": "Club car, coach D",
      "look": { "skin": 2, "hair": "short", "tone": "black", "top": "apron", "colour": "red", "face": "round", "beard": "stubble", "extra": "neckerchief" },
      "slotCost": 1,
      "bio": "Forty-eight. Two gas rings, one good pan. At war with a kitchen screen.",
      "openingLine": "If you lean on that, you will be wearing it. Good. Now we can talk.",
      "defaultPinReaction": "I have nothing to add to that. I could add salt.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-15"
        ],
        "reaction": "That is my sheet. It is seasoned to taste. I would leave it."
      },
      "questions": [
        {
          "id": "p03-q01",
          "prompt": "Who was in here at half past five?",
          "response": "Everybody with sense. The two from F1, not speaking. The young man from F4, asleep. The one from F6 who wanted a map. The stopwatch man. The honeymooners. Nobody went back until I shut the urn, because it was the only warm place on the train.",
          "responsePinId": "p03-qp01",
          "responseContextLabel": "Threddle · The crowd"
        },
        {
          "id": "p03-q02",
          "prompt": "Who was the man you had never seen at breakfast?",
          "response": "Mr Strummond, off the plough. Effie said feed him. I gave him a sausage while the pan got hot, and he left his boots by the stove and took it for a walk. Then four eggs and no conversation.",
          "responsePinId": "p03-qp02",
          "responseContextLabel": "Threddle · The stranger at breakfast"
        },
        {
          "id": "p03-q03",
          "prompt": "How did you find Miss Dacrewood?",
          "response": "She takes cocoa at half past six and she had not come. I knocked. She said, “Come in, Casimir, and mind where you step.” Agnes had to open it. She was on the floor with a towel under her head, folded very neatly.",
          "responsePinId": "p03-qp03",
          "responseContextLabel": "Threddle · Finding Miss Dacrewood"
        }
      ],
      "pinReactions": [
        {
          "id": "p03-r01",
          "triggerPinIds": [
            "d15-p42",
            "d15-p43",
            "d15-p44",
            "d15-p45",
            "d23-p09",
            "d13-p18"
          ],
          "reaction": "Twelve bottles minus one. I counted it four times. Then Effie tells me she sent it to the signal box, and she signs for it, but does she tell the chef? No.",
          "reactionPinId": "p03-rp01",
          "reactionContextLabel": "Threddle · Shown the whisky line"
        },
        {
          "id": "p03-r02",
          "triggerPinIds": [
            "d11-p10"
          ],
          "reaction": "This says nobody is out? I had half the train in here. I was washing cups between customers.",
          "reactionPinId": "p03-rp02",
          "reactionContextLabel": "Threddle · Shown the roll call entry"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Nerys Tobbington",
      "role": "Carriage Fitter",
      "organisation": "The Whimbrel Sleeping Car Company Ltd",
      "location": "Marl Lane depot, London",
      "look": { "skin": 1, "hair": "plait", "tone": "brown", "top": "overalls", "colour": "navy", "hat": "flat" },
      "slotCost": 2,
      "bio": "Forty-four. Keeps six coaches running with a lamp, a kettle and a tin of odd buttons.",
      "openingLine": "Mind the pit. What’s she done now?",
      "defaultPinReaction": "Nothing to add. If I had, I’d put it in a book.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "doc-14"
        ],
        "reaction": "That’s mine. If there was more, I’d have written more."
      },
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "Did you fit all the locks the same way?",
          "response": "Same lock, same screws. The first box had the little barrels in it for the brass key and the second box didn’t. “To follow,” she said. Lots of things are to follow. I had buttons.",
          "responsePinId": "p04-qp01",
          "responseContextLabel": "Tobbington · The locks"
        },
        {
          "id": "p04-q02",
          "prompt": "What was wrong when the doors went dead?",
          "response": "You tell me. Warm day, dead. Cold day, dead. Eight o’clock on the dot both times, and nothing I did brought them back. I put new batteries in one coach the second time and she sat there just as dead as the others.",
          "responsePinId": "p04-qp02",
          "responseContextLabel": "Tobbington · The dead mornings"
        },
        {
          "id": "p04-q03",
          "prompt": "How do you make up the train before it leaves?",
          "response": "However it comes off the short road. A coach is a coach. I hang the letters in the windows from the engine down, A to F, and Agnes makes the beds.",
          "responsePinId": "p04-qp03",
          "responseContextLabel": "Tobbington · Making up the train"
        }
      ],
      "pinReactions": [
        {
          "id": "p04-r01",
          "triggerPinIds": [
            "d14-p30",
            "d14-p31",
            "d14-p32",
            "d14-p33"
          ],
          "reaction": "Tight day, that. Thawed the pair of them with a steam hose. Eider went back up behind the van and the other one down by the tail. They ride the same. Did somebody complain?",
          "reactionPinId": "p04-rp01",
          "reactionContextLabel": "Tobbington · Shown the entry for the frozen tanks"
        },
        {
          "id": "p04-r02",
          "triggerPinIds": [
            "d17-p06",
            "d17-p07",
            "d17-p08",
            "d17-p09"
          ],
          "reaction": "Twelve. Two coaches’ worth. I can count to eighteen, and I did, out loud, to her face.",
          "reactionPinId": "p04-rp02",
          "reactionContextLabel": "Tobbington · Shown the key barrels"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Philomena Dacrewood",
      "role": "Passenger",
      "organisation": "A regular since 1996",
      "location": "A guest house in Skerravoe, resting the hip",
      "look": { "skin": 1, "hair": "bun", "tone": "white", "top": "cardigan", "colour": "violet", "extra": "pearls", "lines": true },
      "slotCost": 1,
      "bio": "Seventy-nine. Until the hip, went north on the second Thursday of every month to visit a sister. The sister moved to Portugal in 2011.",
      "openingLine": "You’ve come about the floor. It was a perfectly clean floor.",
      "defaultPinReaction": "I’m afraid I was lying down for most of it.",
      "ownWork": {
        "sourceOrPinIds": [
          "d10-p01",
          "d10-p02",
          "d10-p03",
          "d10-p04"
        ],
        "reaction": "I did write that. I was sitting up at the time."
      },
      "questions": [
        {
          "id": "p05-q01",
          "prompt": "How often did you ring, and when?",
          "response": "Three times. First when I went down, perhaps a quarter of an hour after we stopped. Then a good while after I saw Murdo’s lamp go past the window. The last was when I heard somebody stamping snow off his boots. I didn’t like to ring more. It seemed greedy.",
          "responsePinId": "p05-qp01",
          "responseContextLabel": "Dacrewood · The three rings"
        },
        {
          "id": "p05-q02",
          "prompt": "Was there anything odd about your cabin?",
          "response": "It was a treat, really. They told me I couldn’t have my own cabin and must go in B. Then I opened the door and there was my chip in the basin. Norway, with a bit of Sweden. I thought, somebody has been kind.",
          "responsePinId": "p05-qp02",
          "responseContextLabel": "Dacrewood · The cabin"
        },
        {
          "id": "p05-q03",
          "prompt": "Why do you still make the journey?",
          "response": "The company. One gets used to being asked how one slept by a person who wants to know. You needn’t write that down. Oh, you have.",
          "responsePinId": "p05-qp03",
          "responseContextLabel": "Dacrewood · The sister"
        }
      ],
      "pinReactions": [
        {
          "id": "p05-r01",
          "triggerPinIds": [
            "d11-p07",
            "d11-p11",
            "d11-p09"
          ],
          "reaction": "Twenty past four or so, then five, then nearly six. Yes. Those are mine. I can’t think why it says E. I was in B, it was on the card in the window.",
          "reactionPinId": "p05-rp01",
          "reactionContextLabel": "Dacrewood · Shown the calls marked E2"
        },
        {
          "id": "p05-r02",
          "triggerPinIds": [
            "d10-p07",
            "d10-p08",
            "d10-p06"
          ],
          "reaction": "Murdo Haskellan once posted me a hairpin. One hairpin, first class. I should look down the side of the bed.",
          "reactionPinId": "p05-rp02",
          "reactionContextLabel": "Dacrewood · Shown the complaint about the stopwatch"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Isla Carrowdale",
      "role": "Onboard Engineer",
      "organisation": "Tallowgate Systems Ltd",
      "location": "The van, coach A",
      "look": { "skin": 1, "hair": "bob", "tone": "auburn", "top": "hivis", "colour": "orange" },
      "slotCost": 2,
      "bio": "Thirty-one. Grew up on this train, in the sense that she learned to walk between Crewe and Carlisle. Puts bird stickers on things.",
      "openingLine": "You’ll have worked out whose daughter I am. Everybody does by Perth.",
      "defaultPinReaction": "I’d have to look that up, and I’d rather not guess.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-17",
          "doc-20",
          "d22-p03",
          "d22-p04",
          "d22-p05"
        ],
        "reaction": "That’s mine. I’d rather let it stand than add to it off the top of my head."
      },
      "questions": [
        {
          "id": "p06-q01",
          "prompt": "What were you doing between half past four and six?",
          "response": "Sitting in the van, trying to keep the board green. There was a red one from an empty cabin. I’d seen that push on the faults list, so I cleared it. I didn’t want it going down against anybody.",
          "responsePinId": "p06-qp01",
          "responseContextLabel": "Carrowdale · The laptop"
        },
        {
          "id": "p06-q02",
          "prompt": "How does Eiderdown know that a passenger has left the cabin?",
          "response": "A card on the outside tells us somebody has gone in. The inside handle is only a handle. We could fit something to it. It’s on a list.",
          "responsePinId": "p06-qp02",
          "responseContextLabel": "Carrowdale · Leaving a cabin"
        },
        {
          "id": "p06-q03",
          "prompt": "Where is the spare handheld?",
          "response": "In the drawer. Dougie had it in December when his was charging. I haven’t looked lately. The system says it’s on and charged, so somebody’s looking after it.",
          "responsePinId": "p06-qp03",
          "responseContextLabel": "Carrowdale · The spare"
        }
      ],
      "pinReactions": [
        {
          "id": "p06-r01",
          "triggerPinIds": [
            "d11-p09"
          ],
          "reaction": "That one. He was outside by then, wasn’t he? A call that nobody takes counts against the steward, and Dad has never had one. I thought the cabin was empty. I still hear it, that bell. Can we do another question?",
          "reactionPinId": "p06-rp01",
          "reactionContextLabel": "Carrowdale · Shown the call at two minutes past five"
        },
        {
          "id": "p06-r02",
          "triggerPinIds": [
            "d12-p12",
            "d12-p13",
            "d12-p15",
            "d12-p16",
            "d12-p19",
            "d12-p20",
            "d12-p25",
            "d12-p26",
            "d12-p27",
            "d12-p28",
            "d12-p29",
            "d06-p06"
          ],
          "reaction": "I said cold because Damian said cold. But Mr Beck was turned away in Fulmar at twenty past eight, and at twenty to nine Mr Lyle walked straight in. Same coach, same battery. I’ve been round and round it.",
          "reactionPinId": "p06-rp02",
          "reactionContextLabel": "Carrowdale · Shown the refused cards"
        },
        {
          "id": "p06-r03",
          "triggerPinIds": [
            "d14-p14",
            "d14-p15",
            "d14-p16",
            "d14-p17",
            "d14-p42",
            "d14-p43",
            "d14-p44",
            "d14-p45",
            "d19-p06",
            "d19-p07",
            "d19-p08",
            "d19-p09",
            "d19-p14",
            "d19-p15",
            "d19-p16",
            "d19-p17"
          ],
          "reaction": "I ring Damian. Damian rings Austria. Then I ring Nerys and tell her to try again. I’ve never been told what gets said in the middle.",
          "reactionPinId": "p06-rp03",
          "reactionContextLabel": "Carrowdale · Shown the dead doors"
        },
        {
          "id": "p06-r04",
          "triggerPinIds": [
            "d16-p07",
            "d16-p08",
            "d16-p09",
            "d16-p10",
            "d16-p11",
            "d18-p10",
            "d18-p04",
            "d18-p05",
            "d18-p13"
          ],
          "reaction": "Oh no. That’s my duck. It’s been telling the time? It’s been getting everybody’s names.",
          "reactionPinId": "p06-rp04",
          "reactionContextLabel": "Carrowdale · Shown the duck"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Rupert Stavingley",
      "role": "Operations Director",
      "organisation": "The Whimbrel Sleeping Car Company Ltd",
      "location": "London office",
      "look": { "skin": 2, "hair": "side", "tone": "blond", "top": "blazer", "colour": "blue" },
      "slotCost": 1,
      "bio": "Forty-two. Came from hotels. Once put heated towel rails on a train with no spare electricity.",
      "openingLine": "Before you say anything, the towel rails were a trial.",
      "defaultPinReaction": "I’d take that to Isla. She’s very good on detail.",
      "ownWork": {
        "sourceOrPinIds": [
          "d22-p08",
          "d22-p09",
          "d22-p10",
          "doc-24"
        ],
        "reaction": "My words, yes. I thought that they read rather well."
      },
      "questions": [
        {
          "id": "p07-q01",
          "prompt": "What happens if the Chair does not sign?",
          "response": "We go back to wires. I have seen the figures for the wires. A woman pressed a bell on Fulmar last February and it rang in a cupboard. I would rather mend a new thing than an old one, if it can be mended.",
          "responsePinId": "p07-qp01",
          "responseContextLabel": "Stavingley · The old way"
        },
        {
          "id": "p07-q02",
          "prompt": "Did you know that the engineer’s parents work on the train?",
          "response": "Three letters in one morning, all of them very stiff. Murdo’s had a tea ring on it. I put them in the file and I told the Chair. She said it would make Christmas easier.",
          "responsePinId": "p07-qp02",
          "responseContextLabel": "Stavingley · The family"
        },
        {
          "id": "p07-q03",
          "prompt": "Why must the brass keys go?",
          "response": "Because if people have two ways to open a door, they will use the old one. Damian feels strongly. He says his locks take the brass key anyway, which did make me wonder what we are supposed to do once they are in Kent.",
          "responsePinId": "p07-qp03",
          "responseContextLabel": "Stavingley · The keys"
        }
      ],
      "pinReactions": [
        {
          "id": "p07-r01",
          "triggerPinIds": [
            "d14-p14",
            "d14-p15",
            "d14-p16",
            "d14-p17",
            "d14-p42",
            "d14-p43",
            "d14-p44",
            "d14-p45",
            "d22-p12"
          ],
          "reaction": "He told me that something had been settled. I have been trying to imagine what one settles with a door.",
          "reactionPinId": "p07-rp01",
          "reactionContextLabel": "Stavingley · Shown the dead doors"
        },
        {
          "id": "p07-r02",
          "triggerPinIds": [
            "d14-p30",
            "d14-p31",
            "d14-p32",
            "d14-p33"
          ],
          "reaction": "Is that not normal? I assumed that B was B. I mean, it says so on the window.",
          "reactionPinId": "p07-rp02",
          "reactionContextLabel": "Stavingley · Shown the frozen tanks entry"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says a bell call goes to the steward of the coach that the passenger is in."
      },
      {
        "id": "c-02",
        "text": "The supplier says every accepted call has been picked up by a steward who is on the way."
      },
      {
        "id": "c-03",
        "text": "The supplier says calls that nobody accepts go to the train manager after three minutes."
      },
      {
        "id": "c-04",
        "text": "The supplier says the system kept running while the train stood in the snow."
      },
      {
        "id": "c-05",
        "text": "The supplier says one press shows the crew who is in the cabins at that moment."
      },
      {
        "id": "c-06",
        "text": "The supplier says a guest card works until the passenger leaves the train."
      },
      {
        "id": "c-07",
        "text": "The supplier says a cabin is given two guest cards."
      },
      {
        "id": "c-08",
        "text": "The supplier says the brass key opens any fitted cabin when the system is off."
      },
      {
        "id": "c-09",
        "text": "The supplier says an inside handle opens the door even without power."
      },
      {
        "id": "c-10",
        "text": "The supplier says nobody who is off the train can stop the locks from working."
      },
      {
        "id": "c-11",
        "text": "The supplier says every opening by a staff card is recorded."
      },
      {
        "id": "c-12",
        "text": "The supplier says an outside test house has tested this type of lock."
      },
      {
        "id": "c-13",
        "text": "The supplier says everything about a passenger moves with them to a new cabin."
      },
      {
        "id": "c-14",
        "text": "The supplier says wake-up alerts follow the real position of the train."
      },
      {
        "id": "c-15",
        "text": "The supplier says breakfast orders reach the kitchen screen by themselves."
      },
      {
        "id": "c-16",
        "text": "The supplier says no handheld has gone missing, and a missing one would be blocked that day."
      },
      {
        "id": "c-17",
        "text": "The supplier says the system has nothing to do with the outside doors."
      },
      {
        "id": "c-18",
        "text": "The supplier says its engineer’s family ties were declared before the pilot."
      },
      {
        "id": "c-19",
        "text": "The supplier says the lock log is kept for 90 days."
      },
      {
        "id": "c-20",
        "text": "The supplier says guests have described the bell as prompt."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "The calls shown for E2 that night were made from cabin B2."
      },
      {
        "id": "e-02",
        "text": "The calls shown for E2 that night were made from cabin E5."
      },
      {
        "id": "e-03",
        "text": "The calls shown for E2 that night were the work of a sticking push, with nobody in the cabin."
      },
      {
        "id": "e-04",
        "text": "The 04:24 call was accepted in Murdo Haskellan’s name on the laptop in the van."
      },
      {
        "id": "e-05",
        "text": "The 05:02 call was accepted in Murdo Haskellan’s name on the laptop in the van."
      },
      {
        "id": "e-06",
        "text": "The 05:02 call was accepted by Murdo Haskellan on his own handheld, and he did not go."
      },
      {
        "id": "e-07",
        "text": "The 05:30 roll put six people in coach F, and none of them was anywhere else."
      },
      {
        "id": "e-08",
        "text": "The 05:30 roll put six people in coach F, and four of them were in the club car."
      },
      {
        "id": "e-09",
        "text": "The 05:30 roll put six people in coach F, and one of them had moved to coach C."
      },
      {
        "id": "e-10",
        "text": "Guest cards were refused as soon as the coach battery fell below 23 volts."
      },
      {
        "id": "e-11",
        "text": "Guest cards were refused an hour after each passenger was booked to leave the train."
      },
      {
        "id": "e-12",
        "text": "Guest cards were refused as soon as the train had called at each passenger’s stop."
      },
      {
        "id": "e-13",
        "text": "The Kinlorran alert went to F2 while Mr Pennistrand was in E5."
      },
      {
        "id": "e-14",
        "text": "The Kinlorran alert went to F2 while Mr Pennistrand was in C3."
      },
      {
        "id": "e-15",
        "text": "The Kinlorran alert went to E5 while Mr Pennistrand was in C3."
      },
      {
        "id": "e-16",
        "text": "The locks fitted to Eider cannot be opened with the brass key."
      },
      {
        "id": "e-17",
        "text": "The locks fitted to Fulmar cannot be opened with the brass key."
      },
      {
        "id": "e-18",
        "text": "The locks on all three coaches take the brass key, and the one at F5 had frozen."
      },
      {
        "id": "e-19",
        "text": "All eighteen locks stopped on two mornings and came back soon after the batteries had been changed."
      },
      {
        "id": "e-20",
        "text": "All eighteen locks stopped on two mornings and came back soon after new software was taken off."
      },
      {
        "id": "e-21",
        "text": "All eighteen locks stopped on two mornings and came back soon after the lock maker had been paid."
      },
      {
        "id": "e-22",
        "text": "Handheld HH-02 was away from the train and was still sent the passenger list for 14 January."
      },
      {
        "id": "e-23",
        "text": "Handheld HH-05 was away from the train and was still sent the passenger list for 14 January."
      },
      {
        "id": "e-24",
        "text": "All six handhelds were on the train and were sent the passenger list for 14 January."
      },
      {
        "id": "e-25",
        "text": "The Kinlorran alert was sent at the booked time and not when the train was near."
      },
      {
        "id": "e-26",
        "text": "The heater in F2 failed because the new equipment had drained the coach battery."
      },
      {
        "id": "e-27",
        "text": "The engineer’s family ties became known to the company only after the pilot had begun."
      },
      {
        "id": "e-28",
        "text": "The bottle missing from the club car was never accounted for."
      },
      {
        "id": "e-29",
        "text": "Murdo Haskellan opened Mr Nuttersall’s cabin while Mr Nuttersall was in the club car."
      },
      {
        "id": "e-30",
        "text": "A man who was not on the passenger list hid on the train during the night."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A passenger who needs help could wait for hours while a steward looks in the wrong coach."
      },
      {
        "id": "m-02",
        "text": "A steward could be judged on a record of something that he did not do."
      },
      {
        "id": "m-03",
        "text": "In an evacuation the crew could trust a list that has people in the wrong places."
      },
      {
        "id": "m-04",
        "text": "Passengers could be locked out of their cabins whenever the train runs very late."
      },
      {
        "id": "m-05",
        "text": "A passenger who cannot hear could be missed when it matters that they are woken."
      },
      {
        "id": "m-06",
        "text": "The crew could be unable to get into a cabin while the system is off."
      },
      {
        "id": "m-07",
        "text": "Every fitted cabin could shut at once for a reason that nobody on board can mend."
      },
      {
        "id": "m-08",
        "text": "Strangers could read who is travelling and what help they need."
      },
      {
        "id": "m-09",
        "text": "A passenger could be shut inside a cabin during a power failure."
      },
      {
        "id": "m-10",
        "text": "A thief could open cabins with a staff card and leave no record."
      },
      {
        "id": "m-11",
        "text": "The outside doors could open while the train is moving."
      },
      {
        "id": "m-12",
        "text": "Smoke alarms could stay silent in the fitted coaches."
      },
      {
        "id": "m-13",
        "text": "Passengers could be served food that they are allergic to."
      },
      {
        "id": "m-14",
        "text": "Family loyalty could decide who is given work on the train."
      },
      {
        "id": "m-15",
        "text": "Passengers could be charged for a cabin that they did not use."
      },
      {
        "id": "m-16",
        "text": "The coach batteries could fail and leave passengers without heat."
      },
      {
        "id": "m-17",
        "text": "The company could lose the only copy of its lock records after 90 days."
      },
      {
        "id": "m-18",
        "text": "Stewards could be asked to walk further each night than they do now."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A key barrel is fitted to every cabin that lacks one, and we turn the brass key in each before that cabin is let."
    },
    {
      "id": "k-02",
      "text": "Tallowgate asks crews to look after their handhelds, and to say so when one goes astray."
    },
    {
      "id": "k-03",
      "text": "Tallowgate does its best to keep guest cards working when the train runs late."
    },
    {
      "id": "k-04",
      "text": "The inside handles are changed for ones that cannot jam, and every cabin is tested from the inside before it is let."
    },
    {
      "id": "k-05",
      "text": "The lock maker gives up, in writing and before 15 February, any power to stop the locks over an unpaid bill."
    },
    {
      "id": "k-06",
      "text": "The order of the coaches is entered before every departure, and proved by ringing one bell in each coach."
    },
    {
      "id": "k-07",
      "text": "The outside doors and smoke alarms are put on a circuit of their own, certified by an engineer before the next departure."
    },
    {
      "id": "k-08",
      "text": "The roll is treated as a list of cards used and not of people, and the crew count heads in an emergency, practised before the next departure."
    }
  ],
  "midweek": {
    "kind": "late_file",
    "requestId": "req-06",
    "email": {
      "subject": "The ledger has come down from Skerravoe",
      "body": [
        "I asked the parcels office at Skerravoe for its lost property ledger, and it came south with the train. There is only the one, so nobody could look at it before now. It is on the request list with everything else.",
        "It costs the same as any file of its size. Whether you need it is for you to say. The clerk would like it back when you have finished."
      ]
    }
  },
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G/iwNOFG5kfzaPQUxRKCFv8UqCXBTqJipxS4bFTbDu6Tr1SZYZl613/DdOh1/Aame4oImEWANvozwzHpiHDzTxsa5zDEBYgHswK73IwlgA+XE5McrGmldvZzt1Fd/UnvmqZfj0T8mcU2msfKTdkNiEvbTqpJ2CGpAsYf0tVZAFlZekoa6iHQVMgLp1L2OKAxvR6GcztU/CEBR4MDUvh0nNSgX4JT73TUTe1C5nuiDe11rR6yX4cB+RTdLt+aSs0NGUDlKsZX+knNQe0W3qvTPPBJrR7DWt54ZJyAWlPCDsRc/GWFZppP30CABX1Xu26PvFExYbfndrYt5QHkl1cOCxsk6Fn1VuYLm5j0OZQ77w9zJLA53U7iO6MErFRhz3fbq69wnFXdYpN/iyjcSeEiimvWCKQxxDbma4cM4ehoj34GOu8M2FjZRr4L03zQIIw39iuvDOxhkVKaa5uhTcgM4qujBoPU3EnlKv8K20iMAYlejkajdPAxyTrDC6rpScxJXCrSM9Mt2HnBF+Jf/yGEVd0OsxL7WOAgpW62OnrpecCR9WrCW4ZYxEWtauZX1gTYXY0zoivzIJUlxTfS03/JeCRp6Qayg89EsHXYU687JyDgOOAi/1O7dJRkiXNnh0L8hJgsiS7eY9MxyDH5U7JL12jEDelr0mfOJIQp/dsTimMrNewF3U7WYsZB0VHRaqIX6yCENWUaiifnGYEAtKJLk6//JIR1bUvLFsNw5EiEQ8N2qgDgXemS4mreYATQXYYbJmquVel40VO7DtcZgXSMN/YKzmXMEPQXr2aDeByJdJ/T+2a6aNkchEqLIoJNgQ2UO98/4j2ZPQQX3h+KmX3EZRV6yjfaQbFJLWqqT9IwiAHNKscjz1T8XbFHiv8T/EHZwKgv2wqCCfF8iDezBvoEgEWIC+MuumWVFNUO08tO/QwwPaQK7k/rcLFJsXrCYoc8wBG1Mp9Tl3S1Vb1vS9t71OWYAIEu9g+LcNzFyE/bD5dAlTzkK9sG+2TwMUzLAss3/iD9TLB+mw6+QdFR1HfXM75VzSjIWqc29mDJJRHGcteC7j28IIQXy07DcZ0UhUfDHpI5qGiUZ8Zmkm3g6UTSG0MfrkGhQOhK7w6ybIV4wA/PE5plqWX0O/9eumFIiRHq0+MyglHASIQv/iKSJbk0jW/fWpc5mVD4F94ar4h5gRBwI98D8g2JdbwHh1L2OJVArC7LcrpZhXm0E9teG5wE1WSYZp4Di2jERc0y/nuKDe11DS6yb5o0rDHtW+vSSs1xEBXUCrJrzkCsAeV+/zOfILRV2BP6a6MQ9VXZVlueYsmQ8GmwW8qL42nIbfli8wejRZhZgW/SP/do8DDo/wLCeyooeC3xXpNCtnngXf0jhlffDYhhrR6Xc/d0nCBNz2PbgqtknHXwWvZr83DMVIgO80/2AOxFhX7+M3MZ4LFE52ZCP6dQxF2EKr5fqxT4CLBHqxK6KLh1jda2GoIBtMQBn8eeK8ohjVDwdosijnD0RMQ3kzqrOZFgxW6XSq/RuPFVBUquO+dw3BHZdttSrjhIJegawifDTbQhhR6ef1qdZemF5F+KZ/NJwDHpd9pfj1C8bJkqtjLTCKwc1QbL/g6BSAEp5Q6ub+JA2HDhVvo3iyX8kLAqj2PaeOhp3SNX2ubNmcFlrVqaT4sk7HWELvITzzCkMJQ7gz7CLJQt0H9fj1Z7xeRIoBvuC74JpVD0OsdGrizMYLgfvoaWXJwIGP9H55f7SLRYwDPK6+9wzAyxWpJHygj0ONE+5gfzMPjYHONLEnPrMdlJCWLrS9NMlGGRTrMbj2jtUZUmnkqLYTzMAO6WpnqyaL1prHaGX48MvBEhb5Niq2jsOMRjnwLb0Q3kZbU6owKLpdBQuAPWGoJxjTT1C89qzxH1OKxngnsfhHWc0PBnu2vaHYlJiCOLToIMlTjQPuM+lj3BLcRPou4PgAkZGOUbpwLvAbkY6a/3O5NkvCmNGv4Dk0ydXOBjl55WgJTgfcRihk/XScgx5Ea6EodA2B2ZXuoq8zToNaCWT+ZmEzzoBcBK5hPfXKpSRtbLB/MkjC3ZRvtKryG4BVCDf4vbp3gscMAzym/3be0M9A+3d9ssmN3Be/tPOgD4kQn3H1N+5jnoWJAHygqmGc0AjRe3Xr9huRy9h5dfnwkZ/ETmlvpLt1nBMMne32OHUIhUhS6nCzYx0DHJN9Yvu9kRxBARPtpLsy3hQUV2snvjCJkFtQ6OL9tEpXEhSrJ+F/RJqKHEZsZfnxDMaW1z0y67FLhwrE/7cuI8sAHtrvuXR6mxGDioU9YKkh31eOlLg2qzRbV4gBPyQvIpkBTADlL/Ss3V8VnIL4tS8nTZJIBy80rCdG04qW6yd8Mg7A24/3P7VnogMCnlG9r3tkhYDZVikk+zHLgQ+WKKP/ZUrFFYWhLfz68hiHn1Dvpuy0ThRTki1i+PQJl4gA/6Uudl4ZRwlxYeP0sZ6SDRUsJG1h2FOLQOvj+zhOgcvBpLX5osGPgBn9+jXoNxjRj1P4sy0nW4FMA/rkriIdjAwC7Ca6rpSfhZQQ7SMuoh0PXZBq9bVzSITelGth/qUPx1nUuKchLxdN0Y4G6OW9pY+EHBXsoiswiASYwzos+aNEhxhVr/kgLFbCEpsR7aGttI+EXMWpYOh5GtGY1z+xLqGeEMuGsH7lblkPhNnGL6Z958hEHlGv8HDi2hAdRKvz+/GIBB5M/r01Z6IPw17H+TAvZ56BnhCiIXshHgzPFD/zKTFck9Uf5LztrqWMkgkFI3TsN0uAWBAr57yyycQNhf+vf3HenQcKNKXyvDHPQI2RLeXuNo0GHVErZWi3DYVeRy9nefDFmQVJaHqnOvONxg8H7OW8pEvAG1TtcLv0XQZcwmhiv/2QGQSU0uphrjUOQI/RrCX5YwtBGtSp5qwljBQchexlYOhU3JNbhn42vvYJBpgTr+U+5sxGnRRp5C5nW1LOQCq/52ZUxdIIXn6gqaBcgNoBuDOrYMvVjMFrIS9jmtZIEqGot2lNHpIIGX+1PXHIhR3X62V6NAoQDIcnIi83jAMbnbH/9eWijIMOFq/g7/dLxgxT66A/M5iCXBQ7ZX9lTUbBXPV+vT+wmxYRl613/7XMVF/QLiMpud8XnJCrsnhyj82Fz/UkIXpQNjrZRC7nffEcQVvAbyJ48s2VE8S64jflhRjAjirrNm44ylUY1e9j+WTdkN1V6PC4N86CXRMuYa6pVt/AEFO+4O40TcccxK+hP7BYSQtBO7K7Ns4CGxG4MCtiGs1YDsK74iigXJTMFznwKHRcUYkDuqapZxxGSQT+LrRtAVVR2sS7dC6ki9CKRujnLGTfTtfdaPY9p46HW1NxbHK9S0+W3VZodbd1iELNnWtgvPaMQ1nWvjN7sA7BXM41LCR1sU2QloA9Ny9wDcDZUmyw6X9GTM8RP3JpMcySkdx7cqo0eBgHCMG/Y+ii3RdLlHxyqvTOE4lD4HFzoA+J0d9x9fauY56AiYE8oDohmBOLQOv1reFLwQ9DuvZoN4HJ10n9fLZrpo2RyYSosqhk2BDZQ70z/iOZk8wC7HTqPtDIEMGBvmGqYB7AC8H+tqzyHBTMlby3ryYbxg4B++Kx+MSSlkmYJna9odgUmII5dOggzFPMw+5jqScfjQ5efjywuAaFFotAIXezZI7Qyobod21gwI7XwT8kOTPKhp0X8Tq0u0wOA5nFPCa9d42WiwTn47s2iQNbEf0n/3HMkJ7ONewmcvINAZhErWR8td2VldFr4W/0SoHPl253P7UMVZWMt7zpP3TO1hmXrXf8N06HSxGoInjgikQe1m0jOeCNnMHJNKWxLnfdAk0Q7ed78VzViNVt4Oi3CkbLV+mlOHSU2BQP6Wu2+HQMxh3WrbY5t0tAmRM5M6qzDsYaEymwKCNaEtVQBvvz+iBZlIzEKjGpYEzES8X4LXDmBYnK1HzztujAS8mVxeZ2uKGZVJjSObDrvwcIioArJfnzjMfcFCjtMmkRREPNwC3guLZMBx5WvPW9dMqA3918tbp2SsHa1/Q3ZGlNisPa0631KqdHB1kSL/B9dcnFW1a9JnrxnUEaDnJ9ZmEyTQDe1qzg7/dNlYgGOGr/sg3CWxN7Z3n0WIKAyeQ4+zv1mIac1W73/vWdgVkROGQ8sotDDRCro3w0HQ2JzjSxIb+1iwXZEP/m/aWJQRkAaiP7MwxA34cvpDw3xZwGDaqrZ7mlHIXYx+mkPORPhRtWrXC+tslGHVbsM66pVwwElJPqZu4wjcDbFe2kfTeYQdwU6yMvsAlGSlHq52epxB1YW4V4r370jUNdlehn6zKLxpxAryW8Y0/BnRBsvOA8FUdSm9KvdL61SsGfUSizPXJOh8iX7uG6JwuHHRf2LOZuWQEFHRdv5T1zXxYU1iohPOfMQN7HqaY8sc8DH120uPXx8U6AXASlNy/wTdWZkSkj7/rKxttFImd6scnDRk81Lf269UlWHREv5Ky+mRReEmk3+7DJhp8SLCNtdE7fxdw8tbGu8M2FjZZq9L71z0AZEX/kurNfgd5Wb6U8N4WfBZ3p6Wa4dByMz4fn43k1SNBc16owvzRdAxyCbCP6qJKMBRFSLKMtpIXF3FXq9qx2ykOP1Gjm77bIxkpUa2VhPNRYGVzG6SK/dtwF3dK+tHkxCANYgKmkeDFNQdyDPrCm7UXBwJyUvib+JArGn0Ws43yyDFGZUGokf6cIAEiW8Hyie1kIw8iUaHW+dFyPX9VqZOtnycMbB6ZhO/adSZ7NcH1gMvFP0JvU6XQ8903HXhCpsH+0mIBahSkkqnWLRsVO5DVqqrvKh0yRaSa5dkkFX/DQWamzT8QNE69m/HRemUbP8DEnvPHeAF3XbrS7N44AmYBvoruiDAdalS926DHGmhSPqDowaD+YFQ8HaaR4t0pQzsdkortniYCcEX1gfu6XzAUS1+1lv3WdgB6Xaia9Iw2CXAGtY3s0W0Ye1yskZ+9VzdnZVitmbCachF7S6LAv5N3PnRHqdyujzoGYEy+94e5WAoLdwD00PXcPht1ZrCe9eg7RDgKvdm9iWtZIF/A+pSyKikeUlmggtnbcEI0VOHRuZ1qQGFTpIz/3QUDaCL69NWeiDZPKAH03L3eMR10QKiJ8MkmSiQWpZXu3WBWVDrd5+Xpz2BCMF65mPqaelNvUqe588wrCn1CssuvgB5TUXyVh5n98S0QdVGrl//ZIxVIRf3coOwbWk5x5MWwmBoxEySimY7g2zMCdVi9iu/lKRl1HfzA3NYxTWxBrJHztVJ8V0FErYvq3Tgdelys1vjfYQxwSKuc8cYoGClBrdqQul5zJHpUtp38wjkeflSv0e3FNxp0Ua3e8ds5B2FR+LrRvF4PD3dLsJ351A0XeUW+gqObfS5rT7bOrdAmFmlJluGVtCs4HyJIt5ng0zdYdV6hiO/YZgtmHrWD+Ik7B2wzwbCHwcUrDn0SsZ/23D9Wflm1zb/JLEh7QqiO8JU2CB8jnrWoqNIvCHNVpK332SUeYgP73c7LLxYuDbWHtcN6cBoi0sjK78o9UnVCuoW4wT4ZbUX/lefJLBdlHL2d55pBYR85o+qL7tkxE2MR8NS01DoIZVqoge35JgJpWabAoI1IMgRLX6mB/fsyUiUQvJnygXBQPQrgmPfaBBh6F/ih1LcBJil6CvLaz5pyGmpIupDiwDUWaUzqxLb5NAw1ULX6n+oXFwNjArGcttMwE3te8aqhwDECIkaxluLYMFVtT8K90qpoMVlxV6eE89obHDQL7oXu3GtTOhz4z+zAOyt+JZGqrIbOalA1QubIvZ56EiAe7JGvn2BEPFD8zqTFck1UDpy14fLLLhl8V6SW/dZ0Sy51qY3jx2gae0KumrXLNDYQP9aHgrvkeAVzQrrS98Y0AmRF/4DwxzNUeVSs1eHVRGEZM6u42/HXPRgwXrSM88NsEmhH6MD1ki9Pb0agkPmzenRVHgi/jfufZ0U9HvqG+MIIBWwE+LO80HxJJEXyzNT/EnM1PxayyKWUfF12CePc/JF5XSoArM+hgCxZLAD2tJfhAkkaKhr63rTUbkc1RuDVo419AjMd84S/jGtZIF6Hpt2ndntZLhq2x6WSIkokE+DD5Y5zT3gM58+wizFTL3vDosOGhnkGKQf7gK2HelozSPDUstZyWTxp4d7szTIWFz3R4+3l1WBCMGKnkLLeJB5hAYfOqoInEHENupv6z3pQR3DWio67zTYXNlatnfWWF1otAaiO7Yg/GGEcuoHjw1N3UCKqvpLumCYTfh+imeXFbBJoR+jA9ZIvT29GoJD5s3p0VR4Iv437n2dDPR76hvjCCAVsBPizvNB8TyRF8sPUjhw1YXJLrpn81yQWfVb0y67jOF9yTbqd/IF8HWJN+uaWv0cIDztVvYDzkDYcOEK5iejTfwRnTK3ar8FlDiBJ2eaCtCEDHyAC8J/+yzcKYFiplrvPIxB7UbrArJp3Tjgm2v6+wNl5WEMQpsCsnyoGIR7jzb3WclszRb3MuJcfVlQ2yOfo69UjDHtZvt2omgIZaQGil+PEaBB1QLmatdYyc1Mg0oua98d4FGRfstLeh31MRxX/h+zMfjI7EuuIrsEUYB8itqmey9xwTDJWvIzzwzoIZEj8ku3MJwJyBOXQuPoRYB5KY7+RuogNUm8C6tvj3HFQPXvuyvvMPRBoW6OOn7xeNT4oaKqdssExE3ldstH4yTMQc0Wg3tKNPQdxAq7+lr4XBg93S72E89R/BnBT8Z/i0zoDbAb8iaHHawZtT8TwlZ4gaEEgXL2VvY1iWjoTvIjv9iIRKgSPz/ibZU9qZ4GyqoiIPhpoXree/sYxGX8O+8PLzidIbFuhkKnUJh4Fc8XnpP7TJ1hxV6Kb4ZgiGW1V4Zfn1C1ee125h/DGendTNNiLmLWAJV5tEqyd7cQyCUhF/dygwTAAaE6/nOfNDGMVJbella+IZFQ8HaKR+PgoEiMFncD4jmJAbVnl0LiLHzISXFq3g/bTIhlwXPrMs+1hAn5Upsjt3CILehW2kpenEGRrZ16gl/bPcBdzS/aW488kX29M5t7awigBfEy9toC4WBMZO1awk+KQLB11U7OD5dh/DmNb/pjo2j1bIEfrv9KnNiUUZBroreudIRB5Rr/Du50yCm0epoLwxXUSbyKT457ciisHd0K6lb/bNlZyQ6CC94YESjIWv5P8wScJVGnrzN+o33NJP0bhz7CUdAE8E+yN9pJ5XElwgcW3zj93F3KNxrryzHgFflGr0uzeNExzTrOKoss/GGEcupTr3hZyBHf0/8GxiHxUbROp2uXZIxZyHfzA7tEhHzxGs8LuvlZ9V1NPqYe42zhQa1q91vLANAM/RaOavJhvDmZAtp+F8QpMX1EZssihmyEPIgn0rNGNGiQkRvnLud1sXzd/9s3RtAZRR2sT4NDLnARQfAfkwfGTbURfdfKv1p4tRDEXxqPJ9RlmICBc48O9z2JJNB3uhbCKaxI4CPbBvs1kVzcmgqjViIg/Uy0fpsKtkHRUdR3yzO+WdUoyFr3MupgwCkZhksrZ15dgHHtFs5Dk3SQILhu1jfPHZFx4SL2Nt5h4RRw90oaF/9t4BXdD/5Pv1zoJIUCxgqLfLB15VaeSotlXcRk55KSO79o3BGMftpfh32JBQFyljf3QIE16RqfC+7pfMBFLX6nOuN0kUHldqtblxCRBa1GtyOncIlx+ULCf1rpeN2ZvX+za75orXWFQuYb/g3tddkenjvjIfA9nTbe2kL9WBwI7ZPiF88I6UndDpczux38Sak23hq3fKBdrVMWx3PU2JQ52XaHUquQJIzRV/dSsz3ZUKhL2ia2ceBIrbpG81cCbbk9oAOTSs5A8RyIBsdGmhG5KegX/0fmFdVhacdSmtqfLckAwGvKbo4p7ATwY46Lb/2RccESvivrUP2QKco2QmO7HdFB5QKub99gwACMbq5T3zSMpIR6tkODIX3YWGaW4iePMOwB1HejawtkpQW1QpYn7njoCaEC2h7q3E3MWVk77jfaSIhh6Eq+X6IwoDzEGloD7zW0SZkGrmZPzXnhwYlKsn7LZPl9mULPR+8A4X2lXvNK0zzkKdFep89OkXwFKckyrm/LVfxp5WLWA5IE2FSJHsJj0nChValvY95yyamo6dhjiw6qMYlhiWanB89AqDihWtYm82jwaOibW/4fIz3sLdhK1n/7RMFZXAuG198NiC3ZRq9zh1CZaEDzF5aTl3WIMelO93/vWdgVkROGc6tcqXndMrtO11jJzUzPYkZr3x3gUZF+y0t6HfUxMU/+q+8Q7VGxSrdXPyBZRFTSv5NvH3jQfdd1SYeWROA5zXK7C7tEhA3gJoYr/9lxkH0FY+5bv3XhQTFq91uXeNBJrQ6bI6twoXHpWsJ+TvRBxa3gbtpD3liIaYUz2nuqBNRdjAryM9cQyRTVDtPLTpF8FHjtLq9Lh2CZSdlmzg+XYfwlyTbCR6Zw9HWca0vyfpWQlHSJ64Nbl0SYRehGPgPLWKwt6HrmE79owBjo3k/OC1940D31A+NLiniNUeEjj273gcUoyFrmV/dknWExx5P/hqs8wGXtY8Ijzy3YdbVWk3+fMLF5gRbnJ9sMocgBwwIGY/oI3HDZEtp/9lH1Ob0iskrObbEJMTqyUoIAUYRUkraaS59YxEzIT8Jv60CUMUV60lsHadlc+SvjSrPQfMhJSQ7+H9tEzIH5ArL/1jntDegvz2byYbxVkRaOZgoNRZXBDX+DCsNt9TyYa+tPgyCoaakugkfvJflM3SrPxm/IbRgN2UrmR4pJlUHVTtYX0zH1KIEutksvJJxZ2U9n90u1mGikgFPCV49kBDXRSrZXk2CkQcXewz6aLBTA0H+G9x5eId0B7QbCj6tA7F2VJpo7t3xYNZkDvxqv4JxkeMt7+9+fIYhlgU/CW/8g6FGFEr4vjxmgKew29iv3LP2AWcMWBmfLOMRd4U7rS6tMgGWhTuovnxioHLVWn1ezVRH4RO+SrleaYMxJmWqCL85E/CHVKp5bh0ToePgX3jvO9VnweTEW0hsrXNwNwXPrMs+QoBncc4o3o0T8FKVmjjpPzRGVlY1Xij/vaPF92V/aF5MgyUyZDppq02jUHYUeotoeiVg0EaAK5gPOQMBRsU7/M7cArAywK8tbk0TkUYU7k9pGkKyRZOBqfk/TWJxUsEbyE7s8qByhfpoi8xToBcTPXsJjR3nsNfhKimPrbKlZyTaOI8dVuSHxBudzolTEOEyTR5eCq2CMWMlq1i7LMPhRhAaiRqIBkXHFbtY3wzDlzNCLYkZrogGIpbRKsne3EMglIRf3coMwxFyAN+9eumEZ6Hh6gudm443ASIQ3/iKeHbk0jW/fQpc5lVD4F94ar5B5gRRII98D8g2RdbwDv1L2OJVAtC7Lap5ZhXm0E8NeG4gI1KChf88q/xmFMMBT0lb2TbA83F+rStsltWzhS6KbR/BUAWykPqMCjknNQfAfjwfGTZ0QuCrrFv5E5RDoYmrGU5nZnCzAM8Nqy22NKO0H91qOTZAY5DPmdrph3TjgygqLa1JhoQEUe9JXnwjQXf021iPDIYFI8Zqia/MYjFgVz1vjo5tQ1WGZetd/i2SUCaU+mmvRAyOdnDa+d+tJ0Njo+l4eF+sEwUlAc/4bv2XElb1e6lOzNLQctX6iH5skWdRE+qK+fos86H3xa8pm24icEc02nlOfbdA59W7HC6aJafBsEXbSQ89cyXj1P9I2z3y4UbUWnofqWd15tWqHXxucSOyZ6Uqyx9sVyRUkassG4jDFNNADk3PCdaERlEOm03/JTVF42UurGtJx9FigC/JyzlH1KIEzuwKDMe0MgFpT3wONpOkk1Gv7U9I9mVWYD9MOtnSJSPBOk36WLeUB+Zoe9h5eaeU46VubEssJrRzMA44Wvkm8YLQbv0KvRck5bI4OkpteXYB1qRrye/NkiGGNP48Wk4CcRf0i4yfTQKH8FMduXyvTEeEIjCuvKtJZhWzsR6sbjxjpUPAzzwLeUFG5cLOa5lPfKMRNZW/DCtNgiFWRNsIvtyW4deVumjfT7AyZVCAiri/b7MgM9CIPU4Zx3TG1W8tq86WFebE2ylpe9UWNtZVXgwrDiJxAySLeC/8QvGGNQu979w3wGe0f69ZyxVAxGO0220vneOlJ6V6WY5NMmXCJlrNTP2SoeIk3X4NClISwOcV221vHRNlhbQ+yt+NMjQn9fp83wzCFCczidsoqI0XkRd0ekk/r7PFQrDqWO/ItyXTwY74zg2wseBXGKzKbui3dVYgbk3b6aMkE5DLHPvoBkXHAd6cTlk2w0X3LT1N+20mpCNBz9lqiDfBwzFf3KoMxuQSBM/MeglhR3QGLpus2ymn5UdA/n1eaHeEMtHaLSvZMkWi4L+cD+5gY9BxMc+c661mZFMkLgwrOAYwUvE++YpoxvUCtR8s/bowklJiYZpsinmyBGJBqL3a7EOQ9qQ6af4MQzBzcY+MKbtRcXHnRS+Ib+0StSfVeyhKHRPhVxTbCT6M5pHWNelvGfuC8vHywar9rrnSEXY0OvhMjbZFgqWruOsZtlQDZ0w/mZ7c4oQCJp9JStgnUGIRvjvLOEJxBuWKyS6MErFRhxirXQ4t5iC2ZTp57g3HYUYlWkjfWCPBZxDayI5tE/eBQ1xQZqAtF4AWJfr9641z8IIVW3g6LLPwZpHL2d59QWdh4zt+qZ+5g7AmNavp64kzFNeh21jf3MNwhVTffYuLJcc1oVGfnOusI/HlZWq9Sr92MFLhXvmK+Ab1ArUfPJ26MBIiZXF+Cd6sY8HnxZopjjz2NFJHagm7TZLgh8TPrklrFbCBM7UL2T9dg6Fjh9uILtzi0UY0b+lfmceEU4C4KzkbkgajJsTreE/tohCzZQuMGwjnxROhD2kLDSdxF1I8Hzku3OeVg6VrmTsoBqVD0OsYjx7yYbPA6W3u2HcFcGY4S12aaZJwBiWrGR88w/HmID+93Syi1edkivnbXAO2IHNcWdyvTMeAZ+Vf+G6tc4AiFVqpTszTpUbEuojKLcX2UVd7SvlPLUN1gyQo/UtME+Dm5Z5NjTxXYedEaikbjsEXFXR0uphrjFNwM/QL2Q5N8kBT9HrMj22zgOKVqw2pu8QnIka122neCWOQthGKaQ/9IkEWFHut7nxTMceUb6/pKmUkQGfkSs0LqSLR1tQrSfo5sEPVkKusW/kTlENBiasYDncmcJcgjg1M2TCVpyAfnM8YZyQFUSj8/4mWFPamSFsqr5hgA5OlbnwrLCaU8zce26vcJyXTNE+sir6G4hVDeAo6n6iXRaT2v8pMmaMkA+DLHNsIAVUk8PuNmgjyouRXLqyLG5xmhGO0DswrrrDEBaev2Cs5pzBD8L66iu4RR3QGLpusKymg9aSx22yKKcPFIxHZu/pOUPT3gY58/q5AoyKghx+Yaoh3sAJwD6q733YwUvEu+YrYRvIVQZmaHUtwElKXoK8NrPmgtddgjj3PyQeV1bDpPc8J1oRGUQ6LSujRs/MTlG6cC7wG5BOmv9t6PFb1MvWOnEr+FlLiBehqfdp3Z4WV9l/q3LnTZJJBy80LSdG05THLDdqYQlUy507ryshs5rVjVC5Ma97wVaSnfjha6UbxgsBO+hpe5gHkZmneexspkfVEkUtM+mlSZDOgOcoqr5E1xwHO7E5ZBvNC587MaOq5d1AiYC/d660mFZLFHq1qD1ci8vWPnBr8oFI1IKmeag2Zo2RyISosqukxFNWh2i0r2TJFsuC4jOwfRXIEMJWujSuu8LLTMQtJPwyGNbPWCthPLbOlxmW6fahrJDZGFkXKeKvJYJEGcYuJTpxWELbkfoiv3AOUl6RPrim7UXFg99V6uT+px/BnBT8Z/1zi9GdkC/gK3IIRB7Gt7ylPcmJRRpXbbW8dE2WGJZqcH11isHKFe6zejBMEJuP971g8XINwc2EKvc5JArHn5bssOlhDYAexS/me/AMRsaIJDx6+bXLQ8yQriassg3An9Er5jj0Kr+jV78muHNKjRfcsWLn+/HK1Asa4SputJgXixR7tCghHwEPQrkh/KKBDEte5/on7KNfwYpC/Cly50XOiNb99ClzmVUPnT5ubiyAyVaVB3vwMXveitEELzHo4ExUykEn8TFlilMPBiywsDxbUooUWDgnKOEfQ8gD/SsoPpjGzYX5Y6tnX40SA6BzdG0BlZHaxDh0MucBFB8BuTB8ZltRF918q/Wni1EMBfGosL1GWYgIFziw73PY0A0bJHN2uRkBjkM+Z2tmnc/Ng2R9MeRhytVKBCLrbPpA1R1HfPM75d3SkMYlt7thXdXBmKEtdnXlxkjMFLhzb/IZEEufO2kpMZ4Szld6dG3/wc6KAuVgNupjyhAIxKC3sOUNVw0DK/WsIpyVmkM/NjyjwYxLQrokaCg3GNEPU/gwLTsYDojW/bXpc5iXz50iM7BjRF0RRQHq9KvkHpSbwLu2+PccVM9e5+1spYpFXpWrYyToUk1Pn5Jt52+lD8PZlG5n+3NY0VyUL2b6YEnS2ZKteGA8g1GCztBt57ykD0TbEK0nviBKAdxCLCb+Zw9HWcaxPaRpCskWS4aoJnlyzcLNAuXutqdIlA6E6TdqIt5QGpmhb2F1JppQEVvi9y91jEFckO3hO3fYFJqRriZpZctCgI63/nl5pl4DGBDtYLPlHQVaUOzluPEBh9mX72d/NQ/NEly9IuG/4IxATZR/5X32TVMZFmviuPGPwBkU6fV99RCehx3vaWOotQ9GXsfs4y29zkNbF60zKj3IB48S7SW7rNBaVdTS6jC+945A3oSrJmxnnRBaUmunO2ULBBlFa+VhL1ZeWMmG6OW9pY2FmRd9p7qgSgLdQKrn+bJL0liR6jz06JSAh9oR7zctuQ3FzhZo4jk038Ba167h63IIRAiW9jgh7I2ZFtPSvK09dw5WHdfqMH11yNCSVy2nvnadRV/JNawkMvDNQU4RrnQ1twuE2NCpJLsimIKcVumme2VJBUEc4CgvrqOblhzWLTf5tAzGH4Bop70xjtecky1hfDGencVJNKWyquaYkIjHv+/6pYdFW1E/4fszH45ZE+61c3eQ2oRd7OvieeYNRl5UbXY4t5sMmpatJDpyDsIMAm3jfW9VnRXQkWpwqmCbEUqHviX/8hhFXdDq5rtlDoTe16nntamXmNtZhvzyaiDZVEydb+C/4EOG3NbqRwUNC9JeUOp4tO/RwEEcky/0vXRMhc4A+LM7MgxE3ZNrdTs2j0QcBre9oL3JiUUaV221vHNIBFgUKDNod4oBihKvIi8xzAabnbg+5LW2DoUd1f2k/7APFZmTbLB7cMkHW1Rqdzo0zYfBHOGr6qq+mIfZ1Oji7LbNwNoAbKL6dI7XnVD/IH61yg2EjbDgZi71jAXNkS2n/3CMA5tRP+V49EtVHlUqIGizl52UCeluYjn1jUTYh+hkPnEIAUhXaPC79E6CDIJgYr/9kRxHEEHrpK40zoVbUar1vjCYRV3Q+Kb/9koXHpMsY6TvhBxa2ZXrY+ywjgaMkqzkOCBNQ1nS6bStN4zSWFKv7aavlELGHZDrJv53n8FeUXxmOnELQMsCqPY9p4gESAAlNXE9WhoD2tMvpOyhXAsflTsgO3aNBYoSbGD6IkhDTo3k/KSwIovCnlG9r3tkggTf0KokuvUIwZ6FKWd7ZUuHxAnkrum5NIxDCMF4snTyjMQLhvjmenXJhp1WbWG+8M2NF9y1IiL8s8IE2RElpa6jHMPLBDsxK6KOwJkWKyb4d9mcgIjja7ZuJo3WyEL8NS02CERYFyysunMICR4C+/A9/sDJVUICLeL89c6GXddt5KzlmMMekKrnfOWYV5gWLKblacSLSZiUqWQsJpyHGFekITiwjUWaUzqxLbqCks5ALnllYNCBgl6Vr2V+cImO3wU687G93EpQQXux6+QaxZxXOXmkrQlPh5lV6CPxNoqDDQL7q3k2CcOJB6miPvcOQNuOcHp24TLNQY4Ubme68A5FWVZoI2/1CcZa12/meTQLA4Fc8Ly4+vJJhF8UfCc69ozA39Eoor0yzwHNM9cfbXLNHUfJdONhPyCKAB/Rr6R4ZYwAmUBvI/0wTJUYVWrkPDOX3YDd6uol+vfMwJ5ULyLtlPM9SFetIeoyzoJeVumlvW5VzAWSk77j/ncNxd6Vvras8AoCnpKq4Dx2ykubFSxlZjxCjVJb1+rjf+McBZmGLiU6cUyX2cCuJ/n3jkHckeotoS4WEQLaEm9lrbWMAA4XrSA8YE+CGYIqpzo0mkYbUzT99C1IS4ILBr+1PnSIhl1RZ6E4MwpDCoE9qX1zj1YOjeT9JLFzHsSeUGllfHVPQQxQaiG99JiBnFA7Z7slTUVHTbet+3kmyMWMlO9muDfMx9vWO/dqoA9FVNJrJu3mHhXASTeh4b+gm1aJxn3lrGacQ1iQqqU48snViEerIPr3lN9EzKDuJT3yCFUKmSp2uXeORNiWo+GqoR2CXNK+NOr9B8yB01EkobrkGwrPVbpx7zccFI9CuCMr4VgDDkG4Kfa8VVvdGZarJnm3z8RMAL0peTEYRJpVK3e4MJ8LCACrfeA8EQFHH5G+JPikG1AIgXgwqH1NwMiSbKR/8hpFHYahqrK4nBqCHZRvpqwyDcWYhG4jqH5dEwqQ/iWvto6F2g11tmThpB5BndR+8KukHRUYUWvqPvVYFJFFqnOuJgySkJx7bum78MyFHNYsYv71zhTNgOAi6aSeEQgHfyd/cd6cRY+w4iP9sM2Un9e/8e4wTQCdQGriaLcNhEtXqyRotVQMwQ/oeq48N0lEzBTs5zvkTsJbh+oh/7bJk1/SLiHtPROPAwGWbSX6tEzOXsQ4tT4wjUEbVCrjemOPRl7Rq2U2+MBNSgoS6uW29IjXShj9IG8kGwOdhL73MmBfgxtUrb3nbFDDQV1AOLQ3tV/GnlS8Y3vgToLclyn1O/ZLVVrVJbQhaUoLwwiWbySsMs9FHIRoo7j0CIbJhypweeLJg1vJND1vsCIYUB8XbXdroF6WjNcqI/WwjFKJG/vmLiGbwpGZ5K7pu6KcVViB+TdvpoyQD8Msc6zgGRccBzvxOWSaTQufJWBkuvOORx3RLad9pRrTlVJusbkwSwHeRykmvTfGjMEP6HqluvLIR9+WPKI98I/BG9Yo5Co3yBNV0C7jvWkQXEZCAq6jPySGwM/erma/c0sQWhOrcj63SlcZ1q22py8WXkqKEbug7DFPwpgW7O46IN7XW9MvJvm2zUMYhiq84GjWApHKxD63rTANhxRUqLOu/p9FjIa84b9jHtXXxaU9oinKCsVY0y7mf6daFpeVOyJ4NtmD2dIsYm8xjtCezHS+ZmKiCZOYxCln+rAOxNYSOPbvcItCzMF/96llzITGBrU5Kaw4GAcIwT9j6CKdF0uRfDNq9J4SzZw8Mvw2ip6Ej7WkIP0zHpINHSwh//fNExuUbqI58x+Mj8cqIGiig8pRWHq6Iauw3AFf0qgm/P4KEM7HaKN65NkWD4F95LzuHp0BAYQgMD8gmNdbwXg1L2OJVEqC7Lfp5ZhXm0F99eG6wA1KChf8s2/xmhOMBT0lbyUbA81F+rStslsXDhS6aHRjRtGD2NStJP40Ssbd1jz1qPsLUZSTbCa5M89B2NU0rOHtjdqGW1XuZP0nzsWNnf+zaHLKUJqW/Sa88IwDDo/3bCHwdgoDXYc9rOski8XYgyqhO/SYg5xRu2x+pUKGxo/0fqoqswqFzJBsYyyzDlRZk6okabDPF5XX7me8Ix4a18rlZeF7tA7F19U/ci60j4PLBDvxK6KLh1jda2GoIBtMRRm9OeLs4twWjJb48i7wX1VI2LqwO3GJAF9R7SW87ldMk0GYr7C79MlUG9At5v43yQFP0finPHBLhQpWqzagrtVN3diVLeU9tMiUzJZuJWsySRfcU2jm7TEMklcTKzzgb5SFxk1AKXe7ZIsHW1EsonIxX1cIEyxl6COeVcuGMb6np4gOVk4Y/CSoo9/CCcB7rytnSMaeFK1g/3dPA10dImyuMrGIkJ7U7SZ8cF4H38Mp4jr0icMPleinerdJwlWMNH5pOjeYht6WaOa/JR2AmMBoN/rzT4bNFmzydbXKHoWJ5eHi/XMNwY2UrrS/dglCXNEu8ig1QNYL0y7mu3cFCkrLOa5k+3PIVQqHaaQ85EtDWRNssL/2zoZPF26wtzkETxVVkWulv3BdEpEaYPU9Z1wTG8X8cqylilNOxiyyMTxbUpZJhmmkeHVPwl3Sq/TttUzCmMO6pLxzDhLLwCO/pbwVQsFcEu2lbbDPgtrFqaE5NM6RmpN/ofl0zwZZhre8oayZCgeZ1b81tbWPBw2XrmVocguB3pb9Knz3DILf3bE8YSE2T4MbBz0jbPJegV5Q7aSvZxgAHsUup36lSsUVhCDt+bzmzYQd1jy07DKOQR4RLLdvPkTJTZJ7ti40moiUQ2bv8j/km1fZgPr0MXrfTdaA6/Ws4UvBD0P66iu4RR3QGLpusi2mg9aSx22yaWcPFEyHerA7IxlQGwZ4cDHi248VUBDqIH3xDMCZhDiguPZJE09SqeJ+pZ3Xk9arpaZpBB/bWcbpIr923Add1z2heOBIxpiDuif+sl8D3xMvracpUNEHXNNq5e20joWOEGwn6HVNwMiRL+H+ZwmG2cUlO7crGY5E21PodSqnTodNlmthaHdIwdmHrmC6swxQnUjx7CYwoodUDoe9ILwxywTYg77usT9YAwvBeCMuYZgVlQ3gaSp+ot2Wj4UtM2jlSZBOAPt3faSeVNlXezat454ZkNimpaaq5B6L0tt89D83yIPble6lPuKZAB/SazZoNVGZxk4qquXoIImBGVar6W6kygEY02vh+7wNR9uSKGL7LMRKlViRbeO98V2BHdX+JvwwmEHbUmvyPzRKVx9WuKYk7ceN0xvG6CX/d01GzJ+5N+s9SkaJkqtn+DILklzQ7P6lrQXBQR/Apyd49c2FzhbvprkxX8Oa0X+gOKcDEAsGuL7lfcoKxZyGLuYsPpnWGFeuY3lnygNfB6zgrzGIBY2dsD/18Xee1IoCOLAv/8tBHVD4Yb+0CdIdl2g3P3dJ1oUNtS36+ybNhB3FpON988zUXxAsozjzC8bZg2rgfqCNHMFNcXEifrPPV42R7eb+95xG2BS/6Wxhn4gZVnpk+vIRWdQOqu8nqLPMwUwWryM88MpBSFQqML81jFNdEi7hvKzX3RXRUS/wvvaNx54V7zW5cQkQW1JroSwlAQIKVGrnta9X2MkaVqwiuuWJBd3GLie+MRhC25DvN78yHwedFH68paxUUpKT0q90uXVPB12UvGP7tQzAiJGsYCt3ixVZ1TC9oKyIGoadhizmvyTchpzUq2U8tpmIX1MuIjriTwROjjc5NfLxHsWcFf2nPbBLFgxbbXBr594XSoY7Z39lScCFzDE+/2qzyodMkS5mPrMdhxjTKSR8o5oCnxI/Ij5xyhiUyPSip675jcHcVm60uzZcRhpRP+R8McwEy1erJGsmmJ7FXe3q5bnmDUXYB+ll+PdKEFsXrKW7cx0C31b9Y/1pFYwHkoKusL+2yQVMRKZ1uXeIAhxBqGH88QsEnAVqpuF81ljdypUtZay2jUYc1T2lfnVKBp1AryRtMk1GnRAtvOX8EcFGWhHtpXzwixeOEW+zPXJNhUiSruY4tIuBiJO2bOEvyFqGG1Vopf+xnIZZRG7hO3TZgN7HqCCvN09BzolxuCHyMM+EDYQq9zkkDESMxbjp6qEbkpqXbmQ7Jd4WDsmwvPrqswjCzJfvt/m0DNRf0+uiKbVIBt6DbSMtUDaihIz1IGa78c8kJat/5O41TAAbQPzxOzBLQA8D/vDw8hTclJt5qyU99Y2F2RWvZb33W5NI1yqg+HTBAxuXZyGuOwRc1oUGPnOutcgGXtXtpX0/CATa2+myqSWKFE5AODW1LpdZ2VpT5KZ4MIZGzAC9JyhkXNdKgCkl//IMAB9TbXy0eoVCQ9/S62ftJx9G3VGsI/1g2VEb026nfjRa1kgWcX1tqIqKQ9rV7zUqp0CKjQd7oLy2RUXal21mfnOOhBjH9eyzYb6CUxZc/vArJB0VHJfp7LqxCEJalGqk/vMFh8OJ5Ktpt/IJwphGvCM98ogGG9EstOmwyYaNEW9m/HVO2QWcNaWj7vDLQZ+VbGG8dUwGGRF/cqgyT0XaEy9lODWU1IcI42ni+PbJiZxTaax8sJuW1odq8+4j3YwMAu5i/GzX3kfS0W/sP3TJR9xEOLU3MklCGpL+Mj/2jQeZlG72penEGNsbxu0mfyWPB5iTLmBrMIgESZGp9792XBJd1eutoS1Fw8EdFX4nfCQMBx0T/GD78R/EmtFu9qvkGscb0rX8ISFISsIbVbwzLLyNxx/RKHbodcjDnget4zxzHUOeyLWsJbKznsDOF+3nr/FOQUxTq2A8sMmRj52qIj90DBaBDbT+PbuyGIPfUO8m7LQNwdpAbKX6dUmXmNFs8n0wTlzAyTSgMrvyj1SdVGznraUfU5kV7aC58Y9EUpOpoDyyRQpKyzmuZT3yjETWVvwwrTVIwIsDvfApJwkBHJgsZG47GgyExUb9pKoi3QtMxC9juHAIA9+UquH8JZ3XkhWoZ+Gp1VzJGNV4pD7xXARc1Wz0erTLhImQ6ya5sgvGjUT6rjH5BlSRCkT9tDrnCRQa1mknuLEFgIgEvyQ4t9kRTEYmrGAvioDH3Ea6K2y22JLO0H816PiakBtRqSB/cc0FnM53bLNhv4zBzhEt56/3jkGZUOxwfbVYlkuGvnIp4NsSEd9kuqo8ZkxF2dEs5rb3HRLLkWunKuQe1w4D6yA++s+ZVFq7MaOqZF1AiYE/d660mNfLFHv06D1clZoRLmZ49RXZxk4qujBoPA3Vmdeodj3xWwVaVrmkeHZOgxwCbeN4vZSZFcUH+HSrJx0DTNJ+oX+2TMCem+myqSWKRNqGPPJ1P8SZ21kcqaLsIwLXXYJ5dz8kXldKgCsz6eALFglAPa0l+EESRorFfqvupI6CmhasILg1TYJbArk1t7ZJwEiVcPn0LYwaks2AubCvJ8wGXVa7ID1n3ZXMgrlw7zgJg57dsDklt3PP0JxXPaE99d4AHBC4Zb20ipIalyo3OXUMg4ZI561+abAYAt9Q6Kc9/EyUzYDqJHyxzoIfUir0+XHKGUcPprU3LmOegJ/XpaW65RrNyNR79Cv2i5EPB7l1/KKAD4BJ/T72d+UcBNoT76Z+NA4CG5R5Niq7TwIPEi2gf+mR3UTBF6zh7jRNxxzErmY9YwiCXBVp8j23T5cZ1Svn9jxTTt/KEitjeDVNTZ2GuzT5c81GnRUoZvjlywMZ1G1+N7gBkZGOVKxnN/ULFAibfOcsZByFHIY79bQkGsQekra8p62MCMUbBro1Njacg93QuyO758yCm0eo4zliSENOiLb9dfXwzwMeV72kvDKdlRsALrD7Mk3Gn1RhJirj2AeGTCdpbWol2AIe1iZm+GabCouRfPOq9J4SDZw8Mvw2ip6Ej7WkIP0zHpINH+qhrjQIwNsAa6T49oqEX8cvZqi3F9lFXexpI/r1HJGJQXmybiTMU16HbWN/cw3CFVN99i4slxzWhUd+c66wj8eVlar1Kv3YwUuEe+YrYxvUCtR883bowMuJiYZpsmlmyBLIhr60+iQdlJ2FvncuI84WCIPqqfL8htGDioV9YKniX1eOlLg26zRbVYgBPyQvItkBTALlM7c9SEyC25ZvJfk1j0WNAvutenaZhRpUPSB/dkhDWp22uPXlZp1Viwc4N6tg3ZWXFmzhfBEwvFtFKKL55UqGxg32PLo7psrCzIH4NGmjHhHIhXz0aTfZAU2XrOc58E/XxdyjcaO9MF1QCYS89Do3z8lZVL93NmKOkY9EbnFu5hrP1IyvLqX49YzAnlQvNqskw1BYl6qjqjdNQM8S7DC+7VQdQdQT7/C99x2EXFL+JL02igCega2gP/AbRV6FbGTkb1VcyRlVeza75orXWFXo4PvxAgbJBjql/rZORtjS7/hyaBSFhl0TPXCpJJzUGhfv6Xl0n1cWQquxL+ROAUyCZTO3PUhMgtuWbyX5NY9FjQL7qjy0ydCf1+nzf3FOgx/dtr+19DCPkJuU7jQ6NssHjFYqYS/yiMYalu93PzbNhMac/3i9u7UYhtzW7Xf8Nk1GiIDvKKqgDgMe0K6y6/5ITQAONiTmbmYegZ+Vf+R+do9THZArMbjyz0RfUiskaLTWDM9IraulGA4ywUwUbOV85NgQ3NQs5btzXZXR3KOwP7nAj0HFBP5zrrCZkEyQKjGoI4cPEIK4IT71SleMxeWkpPzUXNgeF6xi7LZNl9mULPR4MAxC2lS6JfnjTQIeUT6+ZXwXhBEO2SxnPKQKBp9RLTM9ck+EiJJupD/2ToGIk3X4NCiNy8fLBqv2uudIRB5Rr/Du50vFihJtZ68yDYBfybH9ZOExTVCbFqz0PPTKAJ+XOGI8YY2AHsUu53nl25YBDzF4+H5mXgjSW3ym6OJewE8GOOiqvlqGiQe8ZmllHg6UTSG08frkWBQS23zqcOUIVw3DK2Wspl8WC9M+cOvy0YjQXWZl6aumjYfY1y9jvPDNUM7S7SX7ZJ2AXlIscCg9Gd4EgRGtIW41T8GekH4l/+MIAV7VKeb7ZQvGXpcpp/Wp1hyJGRar528lhYWfFz2nvnVYQhuS6uWtMA9Cn1LtPPTuFYXSnJW9tDrnCRQa16+m/KDZURPXayQ4pw+FHEa2eaE9y0kW3ZQt9bj0T0PNlC4wfXXI0J8V7mIvoV3EHUjx/WEhpAAOUMQssKsnyhGJQ7tw/uXcUVuBPXepZcmSEd+wKeyqJdgCCIH/Y3iiGdTUXyc06TGIQ13QqqM59t4LAciwoHGuc0oBn9fsZP0lGsYc1S6m9+EfBBoXruc59x4cgIlpb6S9N1wTDJruorz1GwCYFOqkajTNR93TLHC3+QTZxJWT/uD+9EzAGtXvNb4wmEsalSmh3w01A8pW6OXk/8QdmpuG6qdssI/EHkYuZ/g2GELcU3okfKNKAFwT/S2sqQXEB10ArWb+MUrF2sWoY3y1X8Aa1671OXZaQJjSZbnh7hkJxJsTaaT4580Cnlc7JXp2mYRYVm6jPCJNw1iepPxmcCKLwp9EqWZ+Nw5Gn1Js8Ho1C0cexSpk/7bYhIfIJD86u/eMVYyYriastkyFX5EsoymzSZeYEW9nbXBO3ofcNWBhvTMPwE2RLDS7N40TG1Ar5Lt2H4dYxy9neeaQHIeeeSDiO7ZcgVxSPKZtsMpBSFTr4XgynhNfky5i/+gVnRXUEK6lrjGPhU/UbmU+MJhFn5V4o3zxDkFJRWjlJLzQGJwKlOnirLQMQt6XaQTDDgyX2hDpZu0wjJJfFb65ZzwQwwLbwKxhrbHMAd0UvGC7tV/BW1dsICt3S4Ua1TF59C/LSdVIna9lP/bK1hhUL/B8tooFihKu83wxjoJNHb65NfTyyhCc1u4lPPLeBt0Ta+Vs4YjBnoUpIip2SccAnP9/vf5mwYZcUS1iP3XMlFjT+GL7sdoGHhCs5u1xDVkUzHZi57zxypSfl+qgLjXPwghQP+O48Q4VGxSrdXPz0R3H3ezo4/qmDNWYlqxl+TVbBVpXrLC+989CTxBsMLyt1cwHkNEtJD91nYYekD21OyAOkN2QuDSvPJ7XiUXtpOCv1U1Pihoq4Cy2j8ceUv2me3XJF9oTeiV8dQ0BnlH+LrRvl4XHioR6sTXwjoTOgzznPPOKQNsSbCX6J5lV2FW1/qdhyU4D0tc8Myy3H9ILhPgw+TJLwZtULeIzMgnFlMykarVwYdqVToe9JnywjkVZXygk+vvJkokFqDRuYNgVlQ/2fzh5tIqF31S8sWw1TMVZVSs3aqAIRNkTL+dt5h4fho338bGucErFFBFsZHs3z4CIxv9r8aKclZuT6+m99hVcgQyo6WJ+/E2VCodm7y44w1MMQbkzqrdJwtPXLeB+6JWdxhWU4+H4MZ0Sj1msJOxzTQVd0OsnPfXJAhwFaOUkvNZeXBvXLCR5s9wEHQYvpD+xTYedEfon/rJfBp6RK7hkqJSRAtpR/iT5cM6AWtTtczx0zYJcAiqm63dKgR3U8X6hL4rJFtjVrbW5cw3WjoToIjq2ioLYFG7ic7MNBF1OJGq1enPPwttX+zQ9sZ4G3BYtYTt1WIHcFi03P7dJxRWJ9jypO/XJxtmRL+R+9t2HWNCqt/gwyESZwH8nv3LOX5TOcPEjvLGeB14EJmA8dIwFS8D88TrxS4VbkibkOPJWX1SbeaCkuXQaFZ+ULCX8shsAm5Kqoao2TEZPEC7wuujWnMcSFP7lveSN1BvU6uF9MImBG0GtYDxlCQPKVyultjxHDVhfFKmnfzVNThgV6OB/4N7JH0Au5Hh3z8MXEb4rNG0WAdHKhX63rTANhxRUqLOu/p9AjMf84S9imtZIF6HpN2ndH1ZLhq2x6eSIkguE+DD5Y5xT3gO7c+wizFTLXvDoMWGhnkGKQX7gK+BelozSPDWstZyXDwY75i4gm8KRmaSyqio3joIfle+nubROR8uG+O678UgCnFIssn5zTl9AHDWio671i8Xeka60vPTKExjQK2U58QtWC1dpZmi1VAzBD+hp9vm3T4fZlqgnfKRIw8hBuas58gxAH5Mp8y4qx9rVVdFrpD71x8UPQj6kv7PbFArBO7K7t0jNW1G4MCt8VQmMCdL88iwmnIbIwz7gb2QY1MkRvnKud1tWzcO+PLC5BoUWygA9NDygWtfaAXlzq2DO1c2Ba7HuJ5lV2YLgr6A5HJoVyBc48K9z2FPNB3uhbCLaxI7BvbBvs1kVjcmgKnViIg/UywfpsSvkHRUdR31zO+Sc0oyFqnNvZgySkRxnLXgu49vCCIF8tOw3GdFIVHxy6SOaholGfGZpZd4OlE0htDH65JuUDoSu8OsmyFcNgPzxOaZall9DPHXrphSIkR6tPrCoOV+VHVHopT33y0VaFCowLKcEhhwRLSQuqFSY1dCQ6+W/dZ2HH5BrNqxzS8FP1WrkL7cIhBsRuKNk6FVN2dlTaeK99JwCHtMvtHvziALJkC9iuDCMho7AKe6iPJECx9pQb278pJlUHFYpYnz1zYDdRKukf/PJhsvCoKx3PU0IxVLXKHUquRwCCYF4ZDxj3dAJByk3aiEJxIqZJHN24bPIxJ0U7iR69s3GDMW47X3w2Ibe1eiku2VIBUOc9j24KrVLVhwV6KN99QlUWVP4ZbyjGoDOFb+mvrXKHUWGdPG0LnGNxE7AezQtJQhBW9ou5WgkgVWaQ362PKLADEte+avg/LUMxhxS7uX+JN2Q1VXo8LqzDUebwm+h+P2RHEEBES0wvDXOgA/U6zW15lvQ2IKucrt2zgOalCLntTpEn5qfl6wjvvTJ0ViXaSC489sTzQA5NzkxDIgcVH4rKjyR1RYNlOowqSSAl46U6mc7cAxB3ZBsZqvhmshal+W+JWuZC4SZhi8meTXOxZxEa2VoflzTihfuom83T0HOjrc85yE3ToROFy5hL/UKhlrSa/PvdsfRDxEv5Pm02BALSiS5OzlzDFaKBSkl/eYNANtUrLf7ccxXndMsof61np5AzXZxIu7xjcdZBC2nLjwJABsQK3EroosG3hIrIaggG1IK3Wg+8+vyGNGMmL+o7TVfVYsT/bUqpJ2HSwd+JPq5gIyWwZa69a1wCZALRD01PWdckxvF/TKspY9TDsYs4rG4RJKWSZgmdr2h2NSYgng09GNGl12EvrT5d1sWzcO+PLC5xoUWi0A9NDmgGtfaUbh3aONfRYyHPOG/Yx7V19nmsir9TR6SS9JosainQ9UTROo0LaSNlI+HPjP7JlhT2smg6HViIgrUiwfpICvgHorTHHtw/vPMQtxQqiO8Jd4DgQm1bum5t4jHDAM8qv63SQULECzmqbMJwo0SLKG4MUyNhExxZaP99F2UlBZsZa42SQYIVa3j+HAfhdiXaqdos1TfQR3s6OP6tcnAjwfvYq2xiQEc1rmluDbdAZ5UPWV+6UTZAVNT7/Mus96Cz1BsJnm32NbPVKqjb7fKAUpUaue1r1fY2xjVaXY88JwOSca+tP+zjQLY1HqxM/2B0txE+m7g+EBRkY5UujAu8EvQioUjLHcjX0Ca1u9m/vZOwwgAMLhhbJoaBRyTLuZ/t4+WixFvpTkwmoZKk28guvad1g4Itv1hcGKLAdqV/aW+sU9BDFHpJi/xCMabFGhj6nBKhsYc9z45+HIYFQwRL+K5t0lUzZ6mqSkxnlJOV3s27f/dk1RNIbTx+uSblBLbfOpw5QhXDUMrpaymXxYL0z5wa/IRiNCdZmXpq6aNh9jXL2O88M1QztLtJftknYCbF28jfS3XzJNUFiuh+XvelJ7V7qE+MknL35UsInq3TsZKw/grp62EGNheU/ii+bXJBp/XbiFrMgyX25Nppvn2XwId02v4tOnXwUeO1W5gbbEOgFsU7XWocB/Cm1LtdT61T0dIluW+JWuZCgacEq3mr6fFxFxWbiE5NFmDmddv568yjQPf3bS/pOExTUOYRKih/reLhMxTqCT7cMuGzIUrJDllSsUVifY8qTs0jALZhaykOqWdjNlVbWa9MxoH3pJ/Kz8xj9kUyfSlo+7xDEGYlW70v7EPgEhVbeH9og8G3UcoJui9FllFTqmr4msmBQDfFKzirbGLRIhWa+W/NswTXVH9ab/tVZ9FUFY+4Tq3TtQaFq5grHbIBI/SqeO6phtHWdR4rSToUlkJGlUtJ3g0zRfZlCz0eTOLRp1Ar+X4MV8C2BWrvmdoxcCGHRP+Jrzwn8GcVj/zNbJOggiYa2Y7Jw7EHFO1+GEsiBqD2pd8oXpzCYdexGjj6H5NAtsX63BvN09Bzo0wfGE14owB2EStZ/q3jxWflykj7/SKg0+QLqZ5cMnWhUy0v7q+ZsrFjJCuJqy1yIZaVPhi/HNaB17TL+B8NF6dx00l42eu8E3B3pU/5z3wnEDcUSxxvbAO1RiUqzV9dNCe1Aatuq848ogGWfdUmHlkSQEYE2ywvzfNgF5XabC87gTeQMKCp+N7dU/FT9FvZjljCgPP1KqmvHBKhQpQaqf1qVVeXBjV6OM/cR+XW8UrdPlxWNFJGT/3LiPKABhTr+0yfJjDA87TreR/ZAyE3NTo8ziwDFGcVyxhK3IIRAiXtn8gqRkLAltVfK35cwmCn9Q7s2j0S8RfA/n36roJwd7dImykcvJMkA0ELWc/ts1JnBetaj7hHhKfRn8zKuZYB8AOtTy6uneEhlgQpmbsIJ0FCET8N2qgCETZEy/ncXDKGI6NJXeyPaPaEU0HP2e8d00AGhJsInmimRWYFmtnPfXFD9SPqm6muHMcEwyV7uf/pNgQ2JMoKT90DcZdUa7wKD0dEZVCAi4kf7hIxJ8U6yT9sMzGFZC4NK88xtSRnbvysPxHDVneV2RjfDVMQt3X7mD9fUkB3IA8tzb2CgKek+/5d/wVAUaekCxnv/ENhdrGvGN78V/FWdaqJ3u2TpVdlLX59CjLC9bbUq1l/7WKBliWKOPodsjEm1QsJ68xjtCeyTWsILKzj4Qa0a5n/uSORh1DKKO8ss3BndXrIjs0WBWVD/Z/OHm0ioXfVKCmvPLOR8uG+Oy48YhC3kX/IDhgjJ3AHDfhZrrxzYXchCrhfHVNEAhRL6F6ogqHWBZ6ZTkzlNhUDbkppr23XIGcUa/nfjFYkMtHa+P+N83GU5MtJH1uBEqVWxDvIqikjdQfF21hvDCOEF+RLCH/9BtH2hb4omCvEA3YXxesIGy0j8QYBi5n6zAYQt0Q6GQuI0sDGdKu+aA8EANHnMCqJPlwzocf1Ojn6HOMUZgR7+G6ZJrWSBfwPqUsiopHkVKvYPgzHBCTUruku7KNAFtd7DPposxDXl7gqTViIgrC3Z7soO9iANUdR31zO+XdkoyFqnNvZgyS0NxnLXgu49vCCMA8tOw3GdFIVHwyKSOaholGfGZoZB4OlE0htDH65ZrUDoSu8OsmyFYNQPzxOaZall9CPzX35YUdggnqKuV48w7GX4d6NrT2CsJdVqjjKjaOwJuWvWG/7dXMBFWRbbCqIpsQC8St5ixnXRBW0OhjfPWKA4pVKye1uIJN05rVbeZ4M98X3BZtZqswDVfNxPyyqSNPQdxAuulyeACSkhmDqPQ5d8qAHtTmIijm30CbUvzxbSeZVdyU9jalKRmcCAgXOPPvc9iTjQd7oWwhmsSOAn2wb7NZFs3JoOo1YiIP1MhH6bAppB0VHUd+Mzvl3ZKMhapzbCYMktDcZy14LuCbwgjAPLTsNxnSCFR8MikjmoaJRTxmaSaeDpRNIbdx+uTYVA6ErvDoZshXjED88TmmWdZfQ74166YUiJJerT6yqDlflR1R6KU998tFWhQqMCynAAacwm0gfm5Rn4DVwqrg/HWdhE/VrmPscAgFXoK4onqlHxNMwbw2pe9VDc1OAH3wLLZPl9mULmC6YEyHmtH6Jr11C9HN1/27dGjWBEYeEeRlrSKfRt2QrSe98g6EThYu4b+0ydYMgyUv9KnLSQyZkvwzMudIkggHL6RsYxkPyQcsZXsxTQMeyLa/5mGkHkmeV+/kfGSKh9/S7LB3tMxHGxdrNCp1CweVifY8uqqzyodMlK/kODLdgZjU6rRpN9kBTZes5znwT9fF3KNxoP11j0AYFm6haLGNB5yTrHLspx8WC9MoJvL3kUxSgzmusu2lSMGIA3wpbqTKRlxU6eM6co9AnIL78DUs1pkH0FY+5X5wDsEdxK2meOMLwRoBqCJ6sAoDmBQsdqbslRyJGtVu9j23zYZd0qzn+/Eb117DrPc58IpG3ZHk/LR6hUABXgP6sC0nH0CcViYiPKDZT0gTOzGoMx5RyAWlPfC5Wk6SjAaj9qy2ioIelCigPXWKQwqBPap/cQ8A3R2wPGewIovDThFt5nrkj4fZ0nhjPbINxx7R+Hc/cItWhs63uLw78hiGXRCtY2yzD4ULEOok+qCPx9nDayI/MZ0Nj8xw4GYu8o9UmFCsIb9liUEYFX/le3FOwBlVaeSotJXd1A1oa+Voss3AmRTt5y2xiUVaR+nwvjfJhlvCaaX6qZfeRJWBPmfxZ50AG1dt5CzlhoaPVWqh+nHb0YrVK6W1qdYciRuVK2K4ZYjC31IppTogS4RJla/kbTAMxt7S7TxgPwXBQR/AruT+9V/EHlVus6tgy0Jd1y7h6+GEi5ZGNKixPo0e08gZf6tsttjTDtB+NOj4hs/JBywhO/KOhR/JMqyzdDYLgc0ELqV/tZ6TDNgro70hiQHbBSvk/3dYhcZId7+6u3IblhzWLTf9NckUXhJpN/ryyYLYEj8nv3HNDYHONLEjvTNKgE2U76f/ZYzDWJK8cT/hCVWflSmgvGYDDEEP6Hql+3bOVZ9Xrmd5JEkAGUfpIft0HQdfUCxwvCjQGRXRk+9jerXelB9XayesdgoDHpV4MS8xiIJfVCx2MyIa0wmbgr71eKGZl1PFI3T6JB4UnYT/NzJ8HAyTgCqpsX9RRRaKACF3s2SO0AqG6Hds4MCO18E/JDkzyoadF/E6tLtMDgOZxTwmvXeNlosE4OP5J8qA3xb9J390DgHdCKT85jRxj9Celf2k/fTNhV0AuGt8MkpSHhbv9z93SdaGSfY8vaq1CwdPBSt0+maJRljVrLdvIAnEHENs4+11jJzUyTAi8r2zSocf164gbjTPwhkRf+M99sqVGxavZDwmlczADa9p57szHBaMk29jeLUP0M7ZJ25qtplWTFZ5Na4ix9LVUAb4s/ogmBSQm/0rcqOJVArC7LcrJYQUFIXpsvP/kAmMChmn6W+lDQWYVu5h+nTOF08VrqL8YF+BmVWs/mdsVtGUG9QrZfr7XNQfFOznujEOShjWqyV+dU/ECAAlNyesmQnFHBWu5j3nyUZZRGhiO3bZgNmWvSZ9Mx1DW4+1uLX08soQn5As5Xl2zYRPwyVifqGMQd4QLqd+9BiEhc3kPXh79ViDH1Ds5f33HYeYgGukeOCJxg0WbSM+II7eBdw2Yueu802UmJYutL3wjkJcw//serJKlR5VKyMoslecgIy5KOIotlyFHlTvta2/CMPZEbmhv3bdAJyCeTWupJWcxJJSL6QuNMkAnZEvZKxwy9Ba06nyK+BORQpVLbax+IKJDYmG6OW9pYkF3cYsp7j0zJfZUOlm7TPPQp+Arvi0+EGXl4rDPi/+d46CzhSpImhzjFGMxD+vuzSPBRwQ5bygqUtPB5mGL2YsMs6HTYA9ZXpnycWKA/m16mReUJ7ONewg8zPIkJ7U7uVv9A5FXoMoJW/l3FSLgHj3N7dJxRWB9H76OXMJRlmU/CP89EyUWNP4Yvvzy1SNEOznf3LNHFTONaUmv7MPRY4EIua/ZY/CXlV/4fhyzEBY0jpnPGaUmYVd6uk28/XPBJxRvLJo5EKBGNNs4P6x3pNSEGwws2+Wn0VVk+3wvDTJVBxXfiV/sI1E35Ftsjp3TkUKUGqn9aSRWRweFKjlrLQOQ1/GLef6IEpGmdQrN71zzMcYQKu/pbwVAsGfw74k/jUfwZwU7/M9ck+EiJbsZnoyCEcbF2W+5GzZCgeZ1byhfXLJhRzVeyW6MsuQmkepIzu3SZCaSPD4JvNzylMOH240P3dLB4xSKCY7IY2AHsUuY7o3CxaATLDt+HnyzYBMl++3+bQM1FoRLGQ8o5oCXxEv4G11TtlUzzCh4G1gCVebRK2lrqMcyo5A/PE9sEqGGge89fW0lMzFCKnodvgwXICeFryk/PFOA1kHerA5tcnGS0a59TbpFZxVR4IvY3t3DIRa1u3mPDAY009Ra6J99kdHXtBi57U6RJ0KTsN4NSw0yYWdl24kunxIA1ya6zcro85RCcR+LrRuVoUC3hWiJPkxBYWOgzzgayRZ0QuCrKd5tklHGpV2ffS7WYiEmVQ8Nqy1j8Id1K4w7udKwdsV6GAvoV3AWkw9eWZx94yDXYQ7NLP4HpaM0+yh8zTIAt/QKib5sc7MxJxirXU2JUDOT8G4d2+mjUCanK0neXDPBtzQq6QwcciYlFqla2O/swsG2JZuoG41z8IIUKtg+bNMABkXaWGotxZYVA2sb6T7co7DHVb8o3l1D4SLR+1h/rIPQ55WvnC+7hXMB9FWL+V+cAzUH5Avdb8zS8AeEOmyPzNbQhhUOKVhLRReW1wWraR/dhyUzBUv5rpzSgXaU2srPHMLwZ7AOC0u7lQDFA7VrCXttwwAWwWuY3vxTcDbkz+k+jIOlV2UtOznL43PltgXbSZ4tpyHWBUvpihyzQDYVD6z7CLPA9qN9DkpcHLKA12EOzS0tc8H2RB+8H+xC0dahT5zKnbIxcTIJy35+vZKxZhFrGR9pg+FGBR4ZHp1i0NNEz8h/zFMmJTM9iRhv+COhc2QrqT/JYzFSFA/5X22j8aalm726CWFGYbEKC6iaCCcDdiS7ub+tQ/QTgT5tG6njUDeAnm0bj6EXUBTU6+jPvXEQJwR6iFs5YaGj1VrZ3s1yg1bRf42JK8Uzo1Mhnu2uLfPjZ2S/TL14MlTj4PuM+kj3BLcRPiu4PgA0ZGOUbpyrvAb0c6GvOIsJlyFjMb/Niv2HhNL0qGoNL7Zi5KOhWix6KdD1Q0VLSR7d4oA3xXu4O+k3cqUnuDpdfHxTcOfVGig7/GMBMxQKiS64YkGnFZ7Z3nlSMeEiHV5Peq2jUZaxa2jf3VdgVkROGL9MMhEDoPocXugCl5BiLUgaP/gGJQcl+836mAc0AjUbaIy8wtVjdn65GzjBtjQGDm5tnmiWRbYA/q2rqTKFA3ErbSsZx4T3gY48/q5wMyWwZO6tS1wmdBPW/01PTUMQ1+SKOc99sjXjMXg9qRoVVuJHpUoZP3wnALd1SzgeTOLxomVaGK/I09SXFXuf3Tv1lEA28O+J34kD5Se16wnubELUZgUf6A5dlpHmdOwv+V+WY3V3kaoZnlzTEdX1Xu26PbKQElD+PPsIslC3Qf1+PVnvF5BikF+4CsgnpaM0jw1rLWcVk8GO+YuIJvCkVhkrum7op1VWIF493PlHQUdFGtnujDPBd7Q/7Tt+oSO0Nll42Zu9YwFzZfsZe4wTgYaQGrjueIOgFuV+fX/5ZNMQM4sbiY5/E2VCodu5bi1D4XaFqx2PjbJh5zR/jSrPQfMgdNRJKG65BsKz1C6MC83jFRKwTuyu6Ee1F4RfLJ1I4cNWFyS66Z/NckFn1W9Muu8ikaJkqpjbTDMx01TrX5mLVTRAN1Aqya85A7AHlBtJ6hzT4SZ0Sn2K3dJxEiSd720LwqJQxxGKae9Z82DXVa4sP84mpAeEy7gvqLbzlhdMD4mNPZeVg6Rr6Vv94xBWUMp47thnNcPn6skvzUMANWJNHkpPneLAwyQr/f2vB7QTkD7d30zT0KcV7+0875ATQXYY/JmqqSei9LbfPQ9NMwCCMb/bLqySpUeVSs1erbWHcYMqiu2+vLchl2WfKM/tRsFXNer4yo2jsIbwm7je72QHgYUwqsivnGdhlrEq+X4owyBHFS7MjS2yIXKVOtiNanWHIkZlKxjOGYcgI+Q/SC5M42DCQY6rbcgGxcNVW75dOxQAUTO0SqnfuQKxp9FqWe4MgxRC4KrJv4yCwGIADtyKv1IHtNL0jiwbLifiM0Vf3WrM91UioS9p2sn3gQamaHstuG2mtUNUOmwKyQBSs9d5rD75Z0RWxE/cir6B9WLQiS87W9ljJLIhSN08maMkA0DLHOtoBkXHAc5MTlk2g0Lg2bv7G5xmlEO0DvxbrrfTcjRe7er9hvRi9hlKiumFJ6AzSrvJ7wwXBMZE2nnbqTIARgW+TYquo8CDxFvJHu9kR1GVAKr4240zhQfla8hPTfMk8/YKuG+pQiCX0VtZKToVU3cGJe4pDz2DQXd1Sy0eXVMhpqROiJ9d5yS2h/9rSXtVUWA35ElpPkwj4GcUC0zruDFhJnRf7Gvo5pHHEa0vaDtDYjGWdc8pTpnyEXe1SujuXGZhVgUfSZ9MYgBXIik+Sfxd57C2wSoZHskjlWckCugvSIYjx2Ue2Y/NYpWhsy2/L3qtI2WFp+/c+nlHYFZEThjPbDOhs0WbSI4YIeeQY33oHK+c0qAHlHupa42T9MMBb/oufLOxlvWbvbovNCMxg2t+qI9tc9EjBWvNji2SlBcV60ge3SJ01zT7OL+bMTcQMEebCH6sA3BnBX+JPnyTNBbE+si/uYbRp8Wa6D1rBYdnZtXqbUstc+GzJZotG9mHtPNgKqm/LCLgw1R6zzgakXEBh6S7bS/8R/G2sWoonv1X8DdE2sja3MKAZxX9j0laWmyuJxGLyX/dp+WHVQrojvnycMbB68iPDZdQx1Ita+1+WKMwd0Qvae8MY9VnJNr8H9w2IAe1WhiOGVJhsCMpy38+LSIRAyXrGMsssmFG9IoJOm0joRYEi/nfzNNDYGPtOBmLvjKgZ/U7OXuI9xA2cBq47niAs/LXuNpdCUFl4FJaClGQIhIVZ4Xryc/tQgBSFKtYfsniAFeQmmg/ezE3ETQFi+keuSOR4/A+3W280vFH5Uu8S+wyUZZxWqn9akUWQkeU+jlvbfPhgyUbjR+MkgCyZRvJ/gxDMHOwKO/pbwRBEaa06xl+SQPB1tWKWJ5YEsD3oItpXj2CEQbl7Fs5KyJysOcV3yhfnHcg9zQ6nB8sgvFmtWsYm8xjtMOgLb+YSEwyhCeRKllfzHKh9lVeGM/tI2DWwUuJLt0DBaNyHE/ufm3mJLIBa/mbLMPhQsdIrfweYYLDoNiIHwgjl5HiDWipO70TAdY1y70v7fPwghTqqSot82Gy1fpoDu3hZhFTag6o/q3XIaeUymi7bQIgUhW6OB4doxTW1cvIHxukowAExPr4r9wHYxbUaxlf3JYVIsBrCN78EkDmxG4pvWoVVna3hP4oz9liQXdxifssOPYwJbDuqY9cEvDFROu+SeoxVeMWAAsZa0in00WQfzwKPVNhJuTfzOr+ghECJX3+CDviotW3FMvYbn3iYbfhPgw/PaKgN8W7Cu8Mg8D0o3weS+wNl5WEMQtd2ug3orPQ6zhPPHNg16ZKSSwNExWEwIkvO1uJYySSMU/N32iWRcfBD13aqALE8kAKzZooB2NBdhh8maq5p6XjRU7sS1xmNbIw39grOecwQ/BOvZoN4HJV0n9vPZrpo2RyYSosumk2BDZQ7wz/iNZU8wC6XSq/tBYEcXCPfA6IJnXW5C6MSz8W1Del6yhP/aLAhgWqzYzPFkf2EqV62fssUxBmEYk8WggSMKcgKhirTaPRo1VrLz07RYBx50UDpyD8N/EXlUuIKhyDFGYUe/l+WcC1sid8PhlLhkIhpmGLCT9dFyC3NfuMHn0DRCfFaxzfjGNhZ1JFEQbteKOQN/HPa97ZIWA2VYpJPsxy4E/LRUj6naNRRWN9/49qrIKhdlRfCR/Zg5AWlPqJHhgj0QYESwyf3HenUSPdLEiPrBM1w2ZLeXuMUlA3FWvpLhwH4cbFjphu7TRmMVM+SulPXWcgJ4WvKL/9UpQW5Z5orhzXQPeU31i/T2cXkDUE+pjLiGelB+XLzW+NhhCGwGrYa+xyUZZVPiy9ayRDdXYV6wivPAPxo8Gqvd94MoGyQY6rjVn35FN1az4p+1FV5IT0q90vvRMVJxWPGE6NJ/FW1LtYevkGsHZ1bX55WzByYaa1WCl+LLGxxlE/a6o9xrUz0cicG+2zAOeyLW9KfNxBIGaxDsq73WaUY8XPDQvYpgDC8B4Iy6jWBWVDeBoqn6iHtaPhS0zqeVJkU8A+3d4pN9U2QZ7cu5gD4nRn3H0Ni5jnoWJwXygqyFc0AjRe7Tr9hqQC8Q65GzjxtjRGLm5tnmimFbYA/l2rqTKFMyErbSsZx4T3gY5s/q5wEyWwZa69G1wyZALRD01OGcckxtVvLZvOlhXmxNspaXvVFjbWVV4MKw/jVfZVml0cHTYSxyUL2T+cIyDTkCrf6c8FMWA21Hq9Li2DpSa1i+m/HNMBNlQPDU2dQsVXZI1/qe9ykrFWNft4Sw1zMcNkKpj/WfIA16HryE74k3EH832PaW1957A3ZW9pj2wXgUfkO1kr/RJxp7FK+FqcEqH1YgxPjy75ViLHpT8JL7yyUYYkbhnenWPBJxDauM+9Z6Yhxww4yPu9ExFXhRs9L62SlAIUCsxvbAO1R/SaWQ8ZpXfxw4s+TZ/5QpVHlb8MK09w1SIxPkluHKOAg+E/ejurBSfR5IU/uN9pI5HnoSrITwxS9DMwSwjfLVORltdq6bn75gdnZ+cqaLsIwLXXEV58mu/G1ddEekn+DIODl8TJPygPINP0h/Eurf5oNpUDQUtdyzjC9VNQry1umOfVhyCoCx3PUgekMvSOPGspNwHCQD4ZGximROKk7k2rHYJVIodO681cHSKw55XLeE9t02VCsOiJLzx2IBbRS5lOyVJhsDNNjj4fibLR4ye6WN9td2EGJF4brgxCEbOg2dhfmCLn4BNdLEhf2CLBpzXf+F6tklCSFVsMb2wDtUblOkhePUTzMSMqKlieeYJh51H6KR+t44TSFeqIaoyjwIPGq9g/OkE3sZQV31wOXvelJoXaqd+MImInBItprx2D5eM2652J+3Ei0mXXjz2r6UJBZmVLPTtoMPEGRNrIe0zj0HNUC/tp+/VA8PfwKxnLScfQB9WrCY5MUPD2xhuoevhhJXZgqEvoDmfGhXIFziwb3PYk00bODD5Mc2DmlQtZn1xjtAIHTn+JKEwzURcVaz0PfTNhJ9SbLB/tQnSHNRrpTo2ysZFz+Q9urumzUXYF21m7LXOFFpV6SN/4IqH3ANsYbnzDN4FH6VmcbggDEWNAr9pduEc0AjVbaS7s18Ti9zvIHx01J2UDOrpYnxmDMYdB+hlfnaKUFgU6eQ5c10HmhIu4a6t0NxBVAI98Dq1zoRa1e8pvjCCAVsBPizvNB9TyRF8MzU/xJzNDkWssiqlHxddgjl3PyReF1bDuqb7N0wCHtDrv+cvhVeSFVHsYb+1S1ScUXxhu7IMQNmCKqbrfkgEWdI0vyHuWhqCG0Ys9b23icUYhGlj6HQKAcoXbWD8sYhQmgz0vOfhN4zBzhdopj6wHZUbAC6w/bCYFI8Y47Pq5lgDh8n3PKmsJkDFHdEpIyy3jkdYE623/LKLV5mSL2FtdYodxo+lcjI6cc0E2JVu6Lx2BgIcgPlvaDMbkYgTPrFoJYUd0Jn6brKs5oPWjJaqoj60CIAdVapjKqEdjl0TPWp87hffwVWS7XC+d4zAmsSu5f8yWEAawby0aSBeVApQbWfmKdJN2ljVbeM98VwHXdeuYPpgTUXYwK8jPXEMklnR7v6n6kXBRhpS66X8p5/JnBT8ZztwDwDIl+/h63LOxpsXZbynrNkPhNnGKaf/dpyD3dC7JPo2C4WJhypweeLPAY4bJHHtJCId0BsW6Kc+pBiVEJYoIf5hiEJbFC+3OXQIwwTc9G38PjaIR0wGvKN99Q3BWlFkZbo6ywNNheHy/GSaDsDYoPGxrnGakI7QO/Kuut9TmRZr4rjxj8AZFOn17iYc2UVJb3qiPbZNBAwUKKd+NgiBiFIp5GozDEOc1uxh/76E3EZQAqvivnGdgJ6UbeE9YwoEj9RqonqlC4QbFSwidaeRWVgZRXghc+acgl3SrKY79VjRX0Aupv3wjEEcEy+85fyDUYLa1KqneDVAAVxQrmz4s4xAmtct5vjz2tZIFvE9IW2JiYeQ1Smk+LRMwx/R6nDu500B2Jbt5m+hXcBeyXW1pjW+D4Bd1+7lfHWPRIzFuOk6cMwET5SrInlwWISEyHVt+zryGIZMka8nvvWdgNpUaCW9I5oH3pJ/IT60S42EDHZxIj+gjUTclX/k/bScQ9pRLyN58x+FmhapofnmlczBCWlo5Wi1DcXZlqh1rblJAQhUKqGqNwxAXBa9YPosxN+GARZuoT9kj4RbVC3g+OWYRV3Q7vI+NUkEGxR4szH80R+aW9I4pH8ljFfZVG4henTYR5oRuiQ+88zDWwCsfiWpxcRBG9LtNL0wjoTc1Cwn/WPfzJqTf6E7M49BiJO3vKE9zMvCWcYsIP50yZYYVi4iaHcJxBtEvSe6co9Qnslk+SfwYoyDGtbspW/2jkYdUCkkrOGNgB7FL6I6NMkWhUywvOk+N4hF2BS8J783HYFZEThi+/PIRBzDbOPtcM2cwEkxMjK88c0FjZFr9L32HENIVe6lPuIPBVpHKec5dJCPVADrK/b8cEhAnVS8pn6wiNBalq2lqjKPAg8TKOL/rNdcxIEXrOD7JI1HHpTqoWx4TQTe0nsyMrcKFx5XK6VgvNTdmoqXK3Y/dhwCnxcs4Os0jUNb0G83uDILgRmAq3+mrxSRB5zR/iU+cUtBnAWsoPgwjdGaU27hP6cIAFxGtThkaQ3ahBnQaHYspNwG3dCqaDm3i8Me0qGiP/GOA9/ONf1k4aQeSM4QreD7Nc2EXRe4Y3+32IHcBS5lOyVJBYZPMK34uXJYhV9RLXf5tA3HyxVtpCmyicLZl7wyfTMPjYHONLEme7SKB5/Va3S78Q+GGQBq47j3H4deRyhlOaaWHxQJaGplPDcchl2H7qd5JEvAG1T6MLByidNcUi7g/2/XXdXQEOph/vGOQI/WbaT5ow1CX5S4pz20W0YZlqwidawUXphKlmjm/mWPRZ8TaKU/4EgGXJHut78yHwZdEu+tpLwVQ0Gdw74k/jUfxp9FqWD7cV/Dmtb/pf4zz0ab1/Es5+5KDNbdlCzgrDMPRVzRaSI79hmCmla9I/5zDtCaTPH5JvBznVCWRK1hezGNxt0XuGM/t9iDHtXpJjslTYSFyeQ8eX/1zYLMlWxkbLaM1F+RLGe79AtGjRMso211jJ3B3DDjIPogjATdFmr0vvXPwJuVfHG0M00EW5IoJrsml9gUDbkrJrrynIXfkylneSdbBFzULCL7NswTWhBtJa6pVx9EkZFv5u43zMee0H4gvnJYQ5zQuKK+9ghDylTq4iFpx41KCheuoj31SQadnu5n+jINRZpTLvcrvZ+J3oCqf+UvlYQH2lH+JT5wn9DOHuwnuLJfwdxCLqG7No9EGYUltCFpSgvDCJTt5PgzHIRYkLsg/PeNREoVbGU74k0DH522uSEhMg+DnQStJ/+wDxaMU2vhb/ILUh8RqyP+pUpHw9z2eSk+dQuHDwU/N3G0DNRY1OlmvSCJxg0WbSMtcE1dxA40pfK8tF4F3hEuoD90nENb0X/herNPR9oWOmX+5pEeh4wraScotc8EzBdt5T6kSUPIVqngeCeNwJ9Sr3C+LNVfwVBCr6U/cAvUHtXqJfj2DQTegjgxLz/KAUpV6OIhLZcZCRrSafY9N8kC3dc9oXjgSATagK7l+yNGhx5T7vk07NWBgN1UfiQ89YwAH0WpYTu0jpGYUm8nePPaRRwX5b/laNkKxxjUbzYspNwP2NUv5Wh3CcQbE30gf3aIUJvOMf5m4TeMwc4RqSR9tx4HnBf4ZP6xy4EZxSsjvvcNB8Sf5Dg7f7TYhkyW7GN9dE4Xy4N46vux2gMe0GwyfbDNnpTOcTEhvrAPR56VbvS+cVxDSFNtpX2iDESLV+oh+bJFmYDMqDm2+PWNlZkV7fY9cMpFiFcqZfmynQdeUaljv/2UWlXTEu1hrjbOFB+XPiT/MkzBnpIoZGwlmFeQVCuita9X2NheRuvl+TTcAh7TL7R+MkkX3ZDu43xwzsMZw769520FwkFbUer0uLffxN2UvGK884yRndGuJ35yCwRIlnZ8pO/ITlbYVm81vLach14RamT5NtoQCQclc3/yDkOOjXS/tfGz3sDe1GzgOvXPFZ+Qq2Yv8Q7SGpcqNz50DAJGT2Q4OzlmzURflrwmP2UdhBiReGeptAtDnFMqIzxgjl3HzyXg4X+0XgGeRCrmv2WJR5gSLHG78kwFWpZu9uglhRHGDLkppTh03IbcVS3irbWJRdkTOaX+J4gBXkJpY3ts0EwA0sKqJb3wnYEd1f4kv7DMxI/SbSN7JQsEilArIqXulQ3ZmNXrtSy3z5fZUq/heXPJlMmQK2Y+985SSQX+tCWskURC2lb9tC6kgsafRailfLVOgsiQa3U49M9VXBfxeeRpTAvHyJPup/82nIId0K/hO/YIxB7HrWf+Yk6DDo03PGFwIZ7B2BRs4DrkjEYMU2vwfrLJxp5UaOf8JtgVlQb+Lq0v5srCzJUvJDx0zMVLECvm6bELQp3RbmNtdY1chIpm8SL9cZ4Bn5V/5H32yENb1j/gufLNxBoT+mC6t9CexUl5L6Uoso3Bn9Nptji2SlBbVC1kajKO01oQbDC05V8PlUICI+K/ZIkFW9dqoKxwy9BLhLiov/aOB17TOKThfNTeHZ4XqGM99J8X3NWstHB1DMbaQKAn+fGOQV5Q7S2mqMXEAV3RviB+Z59LzQUvIPlxDM0Y1y3m+PdJRAgAJTAmbAqah1tSvKC+NpyDH5DqYSh3CkDa1axnrzdPQNudtLikoTLNxB9U7KJv9QxAmVJpc2/ySxIaUakiP3QLFoVPN7z7f7SLRZhGvCe/Nx2HWlAt5qm1iAbNEuznOfWMjYSPNiKj7WCHRtyVa2W98E/TGdAtornzH4bYxz4waLwV30FNraz2+DdMRdlTLfY/8VsA2RTr4f+2zBNa0G0lrq/RzAfRU77gP3XOFBrXbSSscUvQVFJtI3z1igOMxW2kpenEFUkfVqx2NCacAt6WaLR7YEiHnRG6JfnjT1JZUeo5Zy+G0Qec0Os0veQKwB5X7/M4NMtD3RNrdT61CwbIk7e9tCjLScedlmwmvWfIRlvQuyS7pFmNmBbp4i83T0LdDHAsJTFxHsAfRKmheuSKh92RLXPv/IqDT5copDtlTYSFyeQ4+zvmy4XcV3wkvPTMwMsSaCMps0+G2YNqIHwgj55HCLExIfu0SxSc1670vrTNwNzRP+S6s1+GmhEvdXj2VV8BTmw6p3j1D4FMFunnbbeIkEwCuak7dwmGH1brMy6glt1V1dfq5L02zMCP1q5hbHYLkF8SbCa+9c5XGBBsdqEtkB4dn4X4pr31TEKYV32mPiBIxNnT62atNk0DDVBqPOE8FELGDtD+JH33DNSbF6wmKHIKxUiR6mardAmEiJS1/fQpSEpFHBct5K+nx8NZFWjweXWIkJmUaDN9c47DWgzk92e19l7JnlRpJXo3TcSPwyJhL/RJwZqFLmTqcEqH1Yw0fXt5JsqHTJBsYyyyzMfeAG1kKqCKRBwDbWdtdU7ZVMk34HK7NA3HHEQsJz9mHMRLQO8iuPdLRF+HvOu+ZhVfxEit6+y5ppoVHsS4sm0nW4HaFGii+bZHQk+E/ekrPQfMhJcWreD9tMiGXBc+syz/ygZP0qti/XHbRRoUeKUmfNbcn1iVK6dvpYjEDJWuZPjxThfZU29kvCNNAhjR/r5g7VZAQ47VrCX+5A5AHdb8YP01SwPZk3+neucPR1nGsXqg6MhJ1tkWbua9dt8Wmsdt8Pi0ycXe1udib6Tdwk3ZoGy24bPIxJ0U7iR69s3GDMW46C/yi0bahSlnefRKh8aN5Dg5fmbMQx7Wrzf8N0/H2sBspro1mgbYkiukLXSO2UANdmDj+lA2OtlELGT9dN/TFVJtpWiyS0ffhy9neeaVWEVIOS+lKLaN1ZzXqCd8MQgQWBRosLk2zUbeVr1lvKzE3weV177hffbOBc/Xa2Cv448TWQEoYT/wT4ZQFHgwNS4HSc3KBfgnerGPB58WaKY489jRSRhqYzw3nwNfEb65Ye/R0QLbwKsmvOQPR13XbSIodU2C2cIv5rpnCcadhrX59CjLC9bcF2zmrDQPB04ES5hHfYyEShcsZ7oS9X/OjLc9YSExDQWOEG3ib/aNwExQK6P+IYjSH1Vv5ip2DcJAnPc9vf+lWAFPk3ynP7ZIwJpaKXdvIAjUyQZ/sW3xyJmHzHZhZ7yzTZQLBKLmv2WOAJySLuDosA/GmlQrIai20R2UDqhqZPj1jsVcVPymfjVbBZuTa2H7J47AzxMo4forxNyFkAKto3q3D8eeBz4uP7OLgVmBqGH69gpXGtQ4paZsFtyYCpSrNawy3wEMFu6kPnSJDZiAPLc/4BsXDcO+PCavlMNBHxrvNCskhlFOhrzifnRMwdsSaqd4tJrTyB42eeY9yIrEm5NoJPjnzcWclSowfLQKQwoX7KZ+dt1Azo60uSShMgyDnQSoZHskigXeEjtwf7IJkhqXKjc59A6DlYk0eSk7s4nWH1Y8M6nmBAUblO0nvTbZl5ARbnJ8cMuc1M91pCe/tArUndD/5/t1TlMYFL/kurNfgR/U6Sc8d8YMQ17v+iY7tknBXV2ttqskydMMQnkzqrYPQN4QLuF07IRKlViG/nOutcuAHNTtpflxS4PPRzgvOnbbR9mVKGSk6AQf2VuG6GQ89g3GnYYpp3twiQMJkOmmrTZNAw1QL/6n6MXDAt/Arad4pA9F31Y8ZjuzTtIImewka3OIBtlGt/90LIlKRMiT72D/NtyEHdHqcHn0DMMbB69mbKLKE5hdND8ltHZPit8EOzS9J9oQTMA44Tn1i4JcFW5lebbYEBUB9jy/araLgp3V7SGsssiEGJF4Z72wzoKNEuuhviCH38XNcWAhezMdlBrHKTQ+9owGXJEloKgknwfIAzx166YUHoeM62knMvccEwyeeDaupMpGXFTp4zpyj0CcgvvwM6+VjAFS0a3wuvaOQd6VviF+NRhEXpJsoT7lCQSKVTimZmyU38kflOjjLLeNRN2GKKG449hNnICq5/6wzMdNVG/89OxWR0IdEah0vrVPgR9GvGf7oEvA21YspGt1CgDZxrC/NC1IWoYbU28gvXbfFprbODD4NkyB3pTtZn0i28ZODDa/pPNxDwrfBDs0tmFelozTbGR7ck0DTwOtt76wCAQEzDEtb6o7yodMmG4lv/aJBRgG+Ga78UgCjRCPmkMwTZ5EDuXi4S71jAXNlSwhrqacw5uRabEuPN8NXkcrJzl0kIzBD+tudvv1yAYeVG12PPHKRN4H6WD6tc6TXhGupC6uV0wA0xP+5bq0z8eP0GsmeHcJAU/UqOD99oqXGpUsJ6F/RBAYSpMp4r3lj4QYEy+0ePHYTZoVK2M+sgvGjkCu/iX8FoLGW8Ct5S23SZSaFein+TPOANwW/6D6M4sVWNOlvGCsiUhHWNLptb50XIMflSlk6HbNAd7Tb2D+4kyDW04wL7ViIgPA3ReuYf40ywTMUSghb/WIwF6FKzc69wuFlY/0ePhppsxFzJCuJqy1DkSZwGsnu3HOl59Q/yo4NEuZBoxl5ed8tY7GnNU/4frlj4KZw//surNfhZ/XbqGotFTagN3pbieotE8VltavIy6kTsIdVfmg6jaMQxwTKfC7b5cMBlLXfuV+dwiAz9T+JH+wyVBe0OjhL7ZIg5sFbaSl70Q1ac7D/LY9NkiX2ZQs5yig21dUlWn3uTIMxl5R/r4lrVTAQ47T72W/9M2HH0WpYTg1X8RY1v+lujUIBtmGtezlLgrOFUifL2D99Y3WGFUopWh1ihCfFamgunOPUJuPtawgcHELwt0U6Kf7cF2VkVEpMH9ySMaehS6k/zZJloaOtvypP7UYhN8Waff5dA5UW1Ft5b1xyxeeUjwyfTMPjY6cMSMhe7OPFJ6WbSXuM8+GSFVsMbgzX4dYxy9neeaRHwfOuropv+UcBV/UbaR4tgjD3Jtp4v72zBPJlL3ke+0WXUUUAjhwMzaM1BIWrGb894kDSUGo8jvwSQZfRWvlYS9WXljKBfgmv3SKV0oY/Sw4oEpEHJHpN79w3whdFCo+ZSxQwFKc0Or0uLYOlJrV7yJoc0wBWlb/pX+nD4QIl7ZvdCWMGoea1+6grDQsPiPUqCO4tRmG21NoIjuzTQbOiLb9Y6EyzcOOEGin+/CPRI9DKCP+4YkB2xAtNzuwCcJAiCQ5PDl1CZYe1jwi/rddhJjU7OW4s06DTRYsp38znp6Bj7UjMS78Tcfc1KwluGWOQ1lAa+H68x+AGVZ6Znt2V0zHTavr4mi1DMCdRHyseKROwByH5KD5NI7GntIoYe09B8yOFFYqMLv1zgEP1221v7cJA92SKXGvu0iCSldo57Wp1hyJGZUoZOy2zEUd0r2luXXJF9zUuiK/MwoSWZVs+KQuBtEA3UCr4D/xDYcfxrxjuTHMBRnCKmRrc8gEmxf0rORuT0+E2tWtdiyk3A1Y0OojqHLKQ1jHqCF+YkhB3t2wf+Cys57A2sSo4Pq0zRYMWSkwevDLgRtFKCZqcEqGwJz3vjm5d87WHxZpJbx3TJRbQG1l+/ML1I0WrSA9sp6fwBww4yPu8oxFX5VrIa4xiMNaFK6xurNfhxsT+fX38caMRM4qq6S9tE9GGNyu4vl1ChDO0Tkkf3cPgh/XffYuIJbdVdzQrKP+sAzHCUSr57+jCQNbEPigP/QbR0pXaOUkvNfeSR+U6fY9tk/DWEa+tPuziUGJBiT3NXZfAx8RbLi06RfDRk7T7eA+NkxFThCuYmhwj4Ea0b+kOLTOwYiScL8gKchLlciWb6asN4mWHlfr4StnzELfFb0mfTMdRZoN9r+18LfNw42Ep+D89N4BHBCpsHbxy8Bf1rh3M3ULxMXPZDl5eTcYjlnRaSN+9l6UW1Ppd/n1mgKY0iyneyCLnlTJMCBhu3HeAZ+VabS+9c8CSFDvoXphn41LV6gme6aXnIUd6avnuyYIhd5W/KU98UpTyMT5K39zHQOc0exi+6/XH4EBF2+kP2SMR9wVviZ/8kyQX5IpsjK1SEQZkKlm4K2EH9leRupneLCcAt6XbvfrPUpGn8CrJfwjTIGYQKp94rwQwwLbwK2nfTfOws4U72f5IEyB3sIrYDizGkBal+W95+4NjlVIBTwv7DXMw5zEa6E5NFmF3getYP4iTENbTiT5J/BijgNakC/lPDAeB9/DKyYv8UtCWoY7Z352i4VETrD/urtlWI1e0Wj39bZNQNpVq6Q4oI7H21e/J39wy42GiSXk4vogjkeehCynevCcQVvVbqU59sqHWNb59ffxxoxAjKur5j2mmgNMkynmvzULxUjBeS24Nt0OnRAuIDos18qV1NDqYfrkHpSfV28j7OWGkNeSOKA8cAoEClcrNq+skJla21atp2y2j8MZhizh+nTOF9kR6yM+8IxSXFNteTTtlgWSnoCtZ3k3jYcfxazieLAKhVnCIqV4dAmAmVbwvbQvyUuW3JZu5KwyzodNl2jguqfKwNjW6bN8MghBzR29f+F0NN7BW1XpYTskisCfkOlwfbIYhx2Ue2f5scwExI8wuSk49ViDHpTuY2y3CQUf1KokeGCLxFjQ6/Ht454QRZw1paPu8w3BjZEt5PsljkDdUSzyKL/O1R6WaeBothXcBt3sKXb9tA3VmdWoJ220ykNbUzqwunQME1oQbCbur5SZhIETLqL9NcyUHFbtpOx2CgMelXim/faLhknFY6bhacQQ3FvSKaZ65YxX3VduIXgxCweaAKhkLTrKQV4Q6i2gbFZA0p9TarS995/GndDo8zgzztGa1z+h+LJJxFnXpb6nvclahh3SLCZ8c02VjZ5qcH23jVCZ1C4lLzKOg5+eJPEn8GKNQdgRvaf8dd4G3BV4Y/w0mIKexrv0Kv7JwgPIJD+96rJJw97RLmR9ZgiGWkBopDnwSAbZw2zh/CCO2JTMZeQg/bHdlJFWLrS8NciTGBStIPmiDMRLVqmh6J4lSdcZ/T62+PWNlZxUb2M/tQ+QXVWqMLn2HQPaV2hjfSlHTIqWQb5kP3EPxVoEOKNs8IuNXpUr5u8jjZeekCgkJOwRDU+KG+qnbLhOBZ/WqSU4JthHmgCrZPk2SVJZlK79ZbyG0YIdEah0KzrfSt3Q/GN5dc2FWdM/pnonD0aIlvG44K4Mi9XIk+7gvifMRd4VaWV6NAoESQetYP4iSEKf3bA4JbHz3sEd0D2hPfXeBV+QqWI688tBm0UpI+p0C8KAiqet9b/yycKZha4nuGYOh5jSqSbpsQnDDRZtIz4gjN4Uzjel8r01TZScFmzl+uYcSRkAbmJ98Y6VHlUrNX21UF2HHe2q5Luy3xUPB2b2PXQIg9uS+aR6cd0GnRIocLtt0AwFldBvoa43TBQS1O0mv7bJgBrQ+7I/9opXEAVppXWvV9jJHpJrYj9xTVfZlf2henNLV9ySq3e9sI9G3ECrv6SpBctSnhDtty2/zEXOFm3zOzYfxZjW62R49ssB3Ea3vKD9yU5EGdc8pv1nzQXZBG/juzaMgphULPN78A4EnYzwb7V+dd3QGpXp4X6wSwFMxa6w/7WMhpxQqjes5cVEhM9kO7r/5sjCncWuZGyzD4ULFOukOuCPBZxX7nJ/NF6eR01l4mF6cd4H3dEq5fqmHEhaFKsxsbJPQZoS6aa5ppBehw75Kieot07EXhLq9j/32wrdFGjzKjtPAg8XaeD7LNfY1dLRPu28MckA3tTodagnGErakinyP/aKVxhVLHal6BbcmAqXa2Kst41DTJXoZ+swiAdb0zk3uPFNQp9ArPl05VeAA9pAurctvkxUlJXv5ng0yZGcUC71P/dJxIiTt7hlbJkPhJvXaHW9s09FTZFpISh2SoNZ0z0jPLNdQx1NNz0joTJOg99HPa++sAhBTFYpI3z1WIFexS5lOjBYgkZPtX16+7CYg99Q7ybsts5HGkBr5DxjGg3NEW9n/CCOHMWPpeQhffGeBM2Xqqf+tMjTG5H/5LqwTATfhLpuOPDFmAYMuSimvTdch9kAPDUtNIjD2VWsovn0Cc/fUCmh/70CTIjTE/7hvfdJAM/XLfW/cMvBnpU4oP70T1cZFDim4GyW3IqKnrimvfaPF92V7OCooEMFnVR6Lr1zi4MYk218tOnXggGO0C90vPZOBpsT/GF74EVE2xN8NTe1CxVdkjX5ZW7N2oUbBiGnuXNIRx3SOzQsZ8MF2Zb9IzyzXUKeyWT8YTPzz9Cfl2k0PfXKlZ+W6/B/McgAXAY7Yvh3CESVjrDt8Hj3ycKMgT+39vWdjttT7Se9NtoDXxI/Jv0zD02BzjFgY+71jEfc0P/lOrZPEx1SbrG5MQxG38cqJvmmlh8Ejigs9vh2T8TPh+cneTIP0FyXr+RqMo8DGgJpo33s1F/E10KrI3t3jJQfF21k7HCLhYxBoaHvv1tEGxB4pKToRB/ZXxe4pHmiXJTMFu5n+jINRZpTLuz/d4vDHEA4LS6pBcMC2gCtp3ikC8HbBa5ifOBMABkBv6n5dlpAmtW2rOSsmQvEmVQpo+w1jxYXESihK2fNQptHqCf/d8wDml23P7X8MIuEGtWt4m/g2hWW1mvhLOGIwZ6FL6U7JUqGwVz0eTv799iHn1E8Jf3ynYee0/hnOfAIRA4DauB/MEyNhojl6GD/8cqUiQe/7v2lhsNb1S+lPuILRxoHLuU7N0WZxgloa/b9tE/E2MftIr53GwVaVrmhOTROx88SLuGurhcchhAU/uB+d8zXj98vYTo32ESfl+xyOrcLAgpRq2Xk7Ffc30qTK2N/tJwHH1Vs9HizjZRJmvojfzCKQVxArT5h/BbDQF+AqydttEvHXRZtoXyxH8SbQiqnOzIaRljXs+zhKAtKR4sGJ+X6Z8hEHMRpID32mYLfAH2wb7HOjZ/JN7j1Z6IFgtrQfa0/tEqE2ZDroW/0SsEchSvmanQKx0eJ8m37eSbCA18U/7fwdAzUXhToInjzjtee0P8vf3XKGUXMc7E26uCEgd4Vf+T9tJxG25Us4KixDcfaByhkPCaWWQed6ermevWflZnV7ub/pElEiF6r4btzHRfMgmcjLqcUn4CRViiwuvaM1BtU7aRsdgpE3pD4pz32SgPKVOwlZvzRH9hKl2ul/3EcB58XPaf48MuG38Cq5/5yHJJW0eo74DwRAUTaAKsmvfEfwF3W7SO7sUmRnVHq5jpnCoab1+W/Z+gamoycRimnvHLch95XqjB5NEpF29W9Ivz23UbdSOMstuG2D4IfVGi0qWQCx50DKWI+4YHAXpRv9zv3DAJAn+Q9urumwtYeVi/iLLPPggiAYyW9dFoOnVOrozizTVyUyfeiIa7wD1Sc1m4muzPcQVvAZWT7M1wVF5UrNX2yFdlFTu36pTsmAYeZU2hnPfIbFAxH4yX5tt0DHJN9Yr7pRNxBE9Pv8L+3SRQd1eq1v7bL0F8R6CB8JhtC2FcoZLWukM3QWNfp4qyhH5fW1b2u+3PNB50W+iN/Mh8G3RMvbaHuEUBDztWsZ/zw38Ualm8zPXJOkZkRLGb/5woG2Ya2PySuCAzW2FZv5O+nxwdZEi/wfLePxEoSryM6IkmDXcz0f+T3YosDW1estD83TUTMUKulrGGDwlnFL6U7JUqGwA2kP7wtZk/VDBVvJ771XRLLnOokeGCLgx7QPys/MY/ZFNim8SL9cZ4Bn5V/4Dx0TkYIVKrg/XJLBAtS6CZ7ppVfB0y5L6Uosw6EzBbvZfkn2wodR+rg+PbJ01yRvWN/rJAMABMT6mHuNs4UGtavdbl3iAIcQa1jb7cLApsFbKPgvNYcnYkGe7a98A5G3dWtZSumzpdRwDyhbbeMxxnQb+0yfJ1ARhvSvid8NY2EX0WvYXy1X+ktQiTm+PYKAwiCYezvbY9aFcgTLeO5J1oWlMA4MH10GYObUr6zdmbeUJ0Ocewg8uKOQc4XrOEsZIaE31A4ZHq1SpEPkaojObHNh8Sc4a3zuvVNxlgT/7f14t6UXhO4ZPj1mZcOA+6jPDGOHcQO5XeyM/KOQY2WazS7N40TG1IsYOi3DYVeRyikPLOFnsVJeSljvaYPRAwV7eKtt47DyFcp4Dh0HQEcgmfg/SjUmIOCgqVh+rLJVB8Xr2X/8klQWtOp8juwT4UKVqs2oK7VTc1OE+q2P3QcAt6WaLR4c4vC24CqZDwjSgGeUb64pu1FwYPaVaw0vnWORt7U/Gf7o9/MmpNp9T62TsQIl3Z+p6wZD4UIlu6l/7YN1hiWanB7dY1FihKvIi8zzoOdjnE+ZnDiiwHfVn40uKeejQzFrrD7Mk3Gn1R78ar+CMIGnP89urvmyYddFOzi7LaOR5nAQNIpvY9G2dJvZC1k3pcBj7Sxsa51j0KYhLl0N3fNQlzAe3IovgsEX5PrJGizl52UDWhppeizCUTfkur2OLYIQRyEea2/9s6GWUJp4v0sUA+V2pF+4/5wDsRc1O8k7+MAwBsT6zI7cAkEGUVjJWEpFFuKCpXp57mljEMMlGi0eXSb19IDJzQtoF+D3BHvvSSs1xGUDlsvYDvw38aeUXxn+nOKAgiXLaV+Zw9HWca1Pacu2Q4Emxfodiw7DodNkatkqHWKEJpHqeE+MA7BTo3x7CDzM97FnFfs9y/0zYSMViphO3DYh9/R+2S5pUxDhMk0eXgqtQsWGZetd/myjcYYgG1kKbKLR9mDbWdu4AnOlETld6RudE3B2RTutCilBQKZ0i6BAIxLVRnU7yH7NtaM7Lg5KSS5dAmVn9Z8qz+xD4SZV6/wrueHhhyTPfOuKJWaAMGEPmq+dZ2NXZWvYSx3DQVP0inkOqUORMpQaqf1qVReSgqSK3Y5t4xCzJLvpSs0y4bYwKpjbTOMwh2SvrU3fBjCwZ/Arad9N87CzhBuZWvgR4SIhjszr+MaTZjSd/+maVkJhp7GLaZ59FyEXgRr4Dj1ihCOh61g/iJJwN0MZP/mcfPdUJZVbiV7JI5AjFYqYS/wi0HbBSkkqmEYhcfPcXj4aqOclQyQbmL+pg3UWROtdLxwzwbZg2+huHWNnNdcP6QyuzDK1J+Va3S+9kwD2kN/4fszH4HZVnpnuzfQTMZI+ro16DeNxN0XbOb/ZN2Q0RZoIvtnjkCakyxwu6+VjAUS0u4irSSIh9zVviY/s4uBWYGo4b6lDkVZFCm2pfzQHJ2eVSs2ObZcAt6XfaV484zUSZrvN793nwefUOutoS1WRBKbFC3nPGQNhw4fLCC9MAtHy4Iupvj2WkUZVvf/dC4KmoLd0qimePaflh3X6jB9dcvEShKvYD5iSYNdzPR/5PdijgDdVf40uLPdFRwT7WI8MgxSiRP75/l2jEfVGmS0O383mI1e0Wj39bZNQNpVq6Q4oINF3BIrsmngHY0Hj/FgcihgAgHYhC3l+qWOAIhQLGJ9sA7Bi1fqJfr1BZ1HyXkpJT1mi9aMk23iPrYKRIjBb3A69I7HnkL78DJvlYwH0VO+6fx1jMCPwD21tLNMghyT7DI89UpGSlU4pmXuFU3bWQbtpD3ljcQfVz2ge3Pb19HVuiK8cN8GXRRrraHp1hEA3UCrJrzkDIdali4guaBLA5nCKyV49tpAWpflvGVuyhmW2NWttbdyiAceRG7gPKfJxYoSryIvM06DWh20fWRy9g+Qmtas9D30zxWYVm1wffDMEhtRKif/dQhFhMgkPjqpJsREHcWtJb2mDgeeAG2nujWaB96VKiB/Mw9OFMD34HK7800FjZYtp+4wjkNdQGsjueINhVpHKab7sMWZBkkrK+fosw9VmNat9a2+SlBcl6vhqjKPAxoCb2Hur5SdFdWS6+K/cB2B3ZBsJP1jDUOP1Wnjb7dOVxhXK+Jk79WOSReU6fY8NMiC3oYuZfqyCIaJkqpjbTONAh7Rb/y07lDF0p3S6uGuJAWUmtCvoPlgT0DakGwkK3IIRBvGsH7mbshag9qXavW9NY2WH9F4sOtnSsNelv2177gdRJvIpP4ktaKMgw4cL+E69cqGDEe7cHryWIKexS+ne/QbFo3NN7y96rXLRd5U7Tf+9Z2FHpEs4amyicLZgH8iPvGenMFNcWdyvPNLQA2fbaB65YVDWJTupHtxzpUelOikKLPRjMROaDqj+rZPB11W/KQ88NiQVVXo5DtniMMbwm7je6+Wn4QBF6zh7jfNwRrV6rW5sU1CT9jq4z7xm1OJxWLjtakVXlwKlqulLLCOBoyT7eIrNUuX1VJrYzmzCoGcAKt/4e4FxACfgK6l/KQMhN8U/GZ8YE+CGYIsJvv0y0MIlPYs5mjamoval3ylPHMOxY2WKLBw9YyFm1Mus30yCZCdDmT85/N2nVCS1qz0OjANwJ0DLWOv9InBHIUoJmpwSobAnPZ46T92jFYZFOihrLbOhRtT+3f58wsXl0NvYS1wzxkEjnTxJ7zwyxSXxC0nPfBcQRkU/+R58QyVGhSpoDl0hZnH3expJ/nyiECcVG22OLZLRUvHbuf9cM="
};
