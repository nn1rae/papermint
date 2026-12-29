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
  "encodedSolution": "dd1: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"
};
