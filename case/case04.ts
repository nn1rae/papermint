import type { CaseDefinition } from '../src/engine/types';

export const CASE_04: CaseDefinition = {
  "id": "clatterfield-thrum-2026",
  "title": "Clatterfield Festival: Bands, Faces and Crowds",
  "clientOrganisation": "Clatterfield Festival Ltd",
  "clientSector": "Family-run summer music festival",
  "supplierName": "Thrumgate Ltd",
  "proposedService": "Thrum, a festival system in three parts: Tap (wristbands for entry and paying), Glance (face camera lanes) and Count (live crowd density)",
  "dataHeldSummary": "About 10,500 ticket holders: names, contact details, movements and spending, with face templates for those who use Glance (biometric data under UK GDPR Article 9)",
  "contractValueSummary": "£38,400 plus 4% of customer spending",
  "decisionDeadlineSummary": "Monday 22 June 2026, 18:00 (5 days · 20 slots), ten days before gates open",
  "briefLeadText": "Gates open in a fortnight. My brother has signed something after a lunch, ten thousand wristbands have already gone out in the post, and my safety officer has gone quiet, which she only does before weather. Find out whether these people can run our farm for four days. I will be in the kitchen, being shouted at.",
  "managerName": "Hester Rudgwick",
  "managerRole": "Operations Director",
  "schedule": {
    "days": [
      "THURSDAY",
      "FRIDAY",
      "SATURDAY",
      "SUNDAY",
      "MONDAY"
    ],
    "slotsPerDay": 4,
    "slotLabels": [
      "08:00 TEA URN",
      "11:00 FIELD WALK",
      "14:00 SOUNDCHECK",
      "17:00 LAST ORDERS"
    ]
  },
  "midweek": {
    "kind": "departure",
    "personId": "person-04",
    "email": {
      "subject": "Folasade is away with the cider bus from Sunday",
      "body": [
        "A diary note. Folasade is taking the cider bus to a steam fair and leaves first thing on Sunday. She parks where there is no signal and will not be back until Tuesday.",
        "She can still be booked until the end of Saturday. If you had not planned to see her, nothing changes. Somebody else will hold the ladder."
      ]
    }
  },
  "places": [
    {
      "id": "place-01",
      "name": "Goosebourne Farm",
      "kindLabel": "CLIENT SITE · SHROPSHIRE",
      "city": "Nether Wickering, Shropshire",
      "summary": "Four fields, a barn, a farmyard and a pond that was not there in April.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Foundry Yard",
      "kindLabel": "SUPPLIER · TELFORD",
      "city": "Telford, UK",
      "summary": "Thrumgate’s office and workshop. Eleven staff and three vans.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-03",
      "name": "Van 1",
      "kindLabel": "FIELD CREW · BY THE HEDGE",
      "city": "Goosebourne Farm, by Gate B",
      "summary": "Home and workshop of Thrumgate’s field engineers. Signal on the roof only.",
      "tileAccent": "coral"
    },
    {
      "id": "place-04",
      "name": "Fennmoor",
      "kindLabel": "EARLIER EVENT · THE FENS",
      "city": "Fennmoor, UK",
      "summary": "A folk and cider weekend in May where Thrum ran the bars and watched the crowd.",
      "tileAccent": "amber"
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
      "id": "doc-01",
      "kind": "brief",
      "code": "MEMO-01",
      "title": "Can We Trust Thrum With the Whole Farm?",
      "subtitle": "Gate, bars, faces and crowd numbers for Clatterfield 2026",
      "categoryLabel": "INTERNAL BRIEF",
      "date": "17 Jun 2026",
      "author": "Hester Rudgwick",
      "fromRole": "Operations Director, Clatterfield Festival Ltd",
      "toRole": "Third-Party Risk Analyst (you have the cabin with the working kettle)",
      "metadataRows": [
        {
          "label": "Client",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Brief · Client",
            "text": "Clatterfield Festival Ltd. Owned by the Rudgwick family. Fourteenth year on Goosebourne Farm, Nether Wickering, Shropshire."
          }
        },
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Brief · Supplier",
            "text": "Thrumgate Ltd (Company No. 19503318), Foundry Yard, Telford. Eleven staff. The product is called Thrum."
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Brief · Service",
            "text": "Three parts. Thrum Tap: wristbands for tickets and paying. Thrum Glance: a face camera lane at the gate. Thrum Count: live crowd density from cameras on masts."
          }
        },
        {
          "label": "Data",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Brief · Data",
            "text": "Names, contact details and spending for about 10,500 ticket holders. Face templates for people who use Glance, which is biometric data under UK GDPR Article 9. We are the controller."
          }
        },
        {
          "label": "Money and dates",
          "valuePin": {
            "pinId": "d01-p05",
            "contextLabel": "Brief · Money and dates",
            "text": "£38,400, plus 4% of what customers spend. Gates open Thursday 2 July at 12:00. The music stops on Sunday 5 July."
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p06",
            "contextLabel": "Brief · Decision",
            "text": "Family meeting, Monday 22 June, 18:00, in the farm kitchen. Approve, approve with conditions, or reject."
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p07",
          "contextLabel": "Brief · How we got here",
          "text": "Lorcan signed a letter of intent on 20 April after a very good lunch. The full contract is unsigned. All the same, the bands went out in the post on Monday 8 June and customers have been loading money on them since 1 June."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Brief · Who wants what",
          "text": "Everyone wants a yes. The bars want shorter queues. Lorcan wants the fee discount that ends on Monday, and has “an idea about tickets” that I have not had the strength to hear. Maureen has not said what she wants, and after thirty-one years of working with her I find that worrying."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Brief · Money question",
          "text": "I have asked Colin Utterby at Thrumgate twice how much our customers have loaded so far. He says I will have the figure “this week”. Nobody on our side of the hedge has seen it."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Brief · How to work",
          "text": "You have five days with four slots in each. What is on your desk is free to read. Files and interviews cost slots, and there are more of them than you can fit in."
        },
        {
          "pinId": "d01-p11",
          "contextLabel": "Brief · What I need",
          "text": "For each problem, tell me what Thrumgate told us, what you found, and what it could do to a person standing in my field. If something is only odd, leave it out. This is a festival. Everything is odd."
        },
        {
          "pinId": "d01-p12",
          "contextLabel": "Brief · If we say no",
          "text": "Ten days before gates, no is also a decision with a body count of its own. There are ten thousand people with a Thrum band in a drawer and no other ticket. Maureen has clickers and a way of doing things on paper, and Folasade has muttered about card machines. Ask them. Then tell me the truth anyway."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Thrumgate Ltd",
      "subtitle": "Answers for Clatterfield 2026",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "15 Jun 2026",
      "author": "Jasper Kilvingham",
      "respondentOrg": "Thrumgate Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "These answers are true to the best of my knowledge on 15 June 2026. Signed: Jasper Kilvingham, Chief Executive and Co-founder, Thrumgate Ltd."
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "OWN-01",
          "domain": "Ownership",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · OWN-01 question",
            "text": "Who owns you, and does any owner have an interest in festivals or venues?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · OWN-01 response",
            "text": "The two founders hold 65%. Quernstone Ventures Ltd holds 35%. It is a passive financial investor and has no interest in any festival or venue."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · OWN-01 notes",
            "text": "Jasper is happy to talk about the journey."
          }
        },
        {
          "rowId": "r-02",
          "refCode": "MON-01",
          "domain": "Customer money",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · MON-01 question",
            "text": "Where is customers’ money held before the event?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · MON-01 response",
            "text": "In our Customer Funds Account. Each event’s money is kept apart and is not touched until that event’s gates open."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · MON-01 notes",
            "text": "It is a separate account from the one we pay wages from."
          }
        },
        {
          "rowId": "r-03",
          "refCode": "MON-02",
          "domain": "Unspent money",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · MON-02 question",
            "text": "What happens to money left on a band?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · MON-02 response",
            "text": "The customer asks for it back in the app, or ticks a box to give it to the event’s charity. We do not keep any of it."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · MON-02 notes",
            "text": "Refunds are open for 48 hours after the event."
          }
        },
        {
          "rowId": "r-04",
          "refCode": "TAP-01",
          "domain": "Offline sales",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · TAP-01 question",
            "text": "What happens to bar sales if the network goes down?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · TAP-01 response",
            "text": "Readers go on taking taps offline and send them when the network is back. No sale is lost, however long it takes."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · TAP-01 notes",
            "text": "Readers are Tillerby MR-7 handhelds, hired for the season, with our app on them. They run 14 hours on a charge."
          }
        },
        {
          "rowId": "r-05",
          "refCode": "TAP-02",
          "domain": "Bands",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · TAP-02 question",
            "text": "Can a band be copied, and what happens if one is lost?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · TAP-02 response",
            "text": "Each chip has its own key and cannot be copied. A lost band is blocked across the site within two minutes of being reported."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · TAP-02 notes",
            "text": "The balance moves to a new band."
          }
        },
        {
          "rowId": "r-06",
          "refCode": "TAP-03",
          "domain": "Card data",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · TAP-03 question",
            "text": "Do your readers or servers hold customers’ card numbers?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · TAP-03 response",
            "text": "No. Customers load money through a payment provider’s page. We hold a token and the last four digits."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · TAP-03 notes",
            "text": "No card number ever reaches a reader."
          }
        },
        {
          "rowId": "r-07",
          "refCode": "GLA-01",
          "domain": "Faces: who",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · GLA-01 question",
            "text": "Whose faces does Glance hold?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · GLA-01 response",
            "text": "Only ticket holders aged 18 or over who asked to use it and gave explicit consent. On 12 June that was 2,306 people."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · GLA-01 notes",
            "text": "The box is not ticked for them. We are quite proud of that box."
          }
        },
        {
          "rowId": "r-08",
          "refCode": "GLA-02",
          "domain": "Faces: choice",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · GLA-02 question",
            "text": "What about people who do not want their face used?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · GLA-02 response",
            "text": "They use the ordinary lanes. Eight of the twelve lanes at Gate A have no camera, and the ticket price is the same."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · GLA-02 notes",
            "text": "Nobody is moved to a slower queue for saying no."
          }
        },
        {
          "rowId": "r-09",
          "refCode": "GLA-03",
          "domain": "Faces: use",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · GLA-03 question",
            "text": "Do you check faces against any police or security list?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · GLA-03 response",
            "text": "No. Glance compares a face with the festival’s own gallery and nothing else. Templates are deleted within 48 hours of the end of the event."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · GLA-03 notes",
            "text": "We have been asked by other people. We said no to them too."
          }
        },
        {
          "rowId": "r-10",
          "refCode": "CNT-01",
          "domain": "Crowd: set-up",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · CNT-01 question",
            "text": "How does Count know how full an area is?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · CNT-01 response",
            "text": "It is set up from your current site plan. It divides the people it sees by the area they are standing in. Amber is 2 people per square metre and red is 4."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · CNT-01 notes",
            "text": "Your safety team sees the same screen as our cabin."
          }
        },
        {
          "rowId": "r-11",
          "refCode": "CNT-02",
          "domain": "Crowd: record",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · CNT-02 question",
            "text": "Has Count helped in a real safety incident?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · CNT-02 response",
            "text": "Yes, at the Fennmoor Folk and Cider Weekend in May. Please see the one-page story we sent."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · CNT-02 notes",
            "text": "We are allowed to use their name."
          }
        },
        {
          "rowId": "r-12",
          "refCode": "GAT-01",
          "domain": "Site limit",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · GAT-01 question",
            "text": "How do you keep the festival inside its licensed number?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · GAT-01 response",
            "text": "The gate counter adds up everyone on site and stops entry at your limit of 12,000. On sales to 12 June you are 1,480 below it."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · GAT-01 notes",
            "text": "So there is room to sell some more, if that is useful."
          }
        },
        {
          "rowId": "r-13",
          "refCode": "GAT-02",
          "domain": "Gate network",
          "questionPin": {
            "pinId": "d02-p38",
            "contextLabel": "SAQ · GAT-02 question",
            "text": "What happens at the gate if the fibre is cut?"
          },
          "answerPin": {
            "pinId": "d02-p39",
            "contextLabel": "SAQ · GAT-02 response",
            "text": "The gate moves to 4G within ten seconds and entry goes on."
          },
          "commentaryPin": {
            "pinId": "d02-p40",
            "contextLabel": "SAQ · GAT-02 notes",
            "text": "We test this at every site before opening."
          }
        },
        {
          "rowId": "r-14",
          "refCode": "PPL-01",
          "domain": "People and kit",
          "questionPin": {
            "pinId": "d02-p41",
            "contextLabel": "SAQ · PPL-01 question",
            "text": "Who will be on site, and with what?"
          },
          "answerPin": {
            "pinId": "d02-p42",
            "contextLabel": "SAQ · PPL-01 response",
            "text": "Six Thrumgate engineers and 48 readers, from Wednesday 1 July until Monday 6 July. Names and serial numbers are in the notes."
          },
          "commentaryPin": {
            "pinId": "d02-p43",
            "contextLabel": "SAQ · PPL-01 notes",
            "text": "Anneke Voskamp, Dez Fallowby, Priti Nandhra, Lachlan Ostrow, Jory Rescorle and Mabs Hathaway. Readers TG-101 to TG-148. Count masts 1 to 4. They will want feeding."
          }
        },
        {
          "rowId": "r-15",
          "refCode": "INS-01",
          "domain": "Insurance",
          "questionPin": {
            "pinId": "d02-p44",
            "contextLabel": "SAQ · INS-01 question",
            "text": "What public liability cover do you hold?"
          },
          "answerPin": {
            "pinId": "d02-p45",
            "contextLabel": "SAQ · INS-01 response",
            "text": "£10 million, to 31 March 2027."
          },
          "commentaryPin": {
            "pinId": "d02-p46",
            "contextLabel": "SAQ · INS-01 notes",
            "text": "Certificate on request."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "diagram",
      "code": "MAP-03",
      "title": "Clatterfield 2026 Site Plan",
      "subtitle": "Goosebourne Farm, with Thrum equipment",
      "categoryLabel": "SITE PLAN",
      "date": "14 Apr 2026",
      "author": "Cormac Dziedzic",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Site plan · Title block",
        "text": "Clatterfield 2026, revision C, 14 April 2026. Drawn by C. Dziedzic. Not to scale. Later changes to fences are kept by Event Safety, in pencil."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 500,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Site plan · Area ways in",
          "label": "WAYS IN",
          "sublabel": "Lane side of the farm",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 460
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Site plan · Area showground",
          "label": "SHOWGROUND",
          "sublabel": "Public, 12:00 to 01:00",
          "x": 362,
          "y": 20,
          "width": 240,
          "height": 460
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Site plan · Area yard",
          "label": "FARMYARD",
          "sublabel": "Staff and welfare",
          "x": 728,
          "y": 20,
          "width": 236,
          "height": 460
        }
      ],
      "nodes": [
        {
          "id": "n-01",
          "pinId": "d03-p05",
          "contextLabel": "Site plan · Gate A",
          "label": "Gate A",
          "sublabel": "12 lanes, 4 with cameras",
          "nodeType": "edge",
          "x": 30,
          "y": 78,
          "width": 194,
          "height": 84
        },
        {
          "id": "n-02",
          "pinId": "d03-p06",
          "contextLabel": "Site plan · Gate B",
          "label": "Gate B",
          "sublabel": "2 lanes, village side",
          "nodeType": "edge",
          "x": 30,
          "y": 218,
          "width": 194,
          "height": 84
        },
        {
          "id": "n-03",
          "pinId": "d03-p07",
          "contextLabel": "Site plan · Paddock gate",
          "label": "Gate P4",
          "sublabel": "Crew only, by the paddock",
          "nodeType": "edge",
          "x": 30,
          "y": 358,
          "width": 194,
          "height": 84
        },
        {
          "id": "n-04",
          "pinId": "d03-p08",
          "contextLabel": "Site plan · The Bowl",
          "label": "The Bowl",
          "sublabel": "Main stage, mast 1",
          "nodeType": "client",
          "x": 376,
          "y": 78,
          "width": 212,
          "height": 84
        },
        {
          "id": "n-05",
          "pinId": "d03-p09",
          "contextLabel": "Site plan · The Barn",
          "label": "The Barn",
          "sublabel": "Second stage, mast 2",
          "nodeType": "client",
          "x": 376,
          "y": 218,
          "width": 212,
          "height": 84
        },
        {
          "id": "n-06",
          "pinId": "d03-p10",
          "contextLabel": "Site plan · Food Row",
          "label": "Food Row",
          "sublabel": "6 bars, 24 readers, mast 4",
          "nodeType": "client",
          "x": 376,
          "y": 358,
          "width": 212,
          "height": 84
        },
        {
          "id": "n-07",
          "pinId": "d03-p11",
          "contextLabel": "Site plan · Thrum cabin",
          "label": "Thrum cabin",
          "sublabel": "Tap, Glance, Count",
          "nodeType": "compute",
          "x": 742,
          "y": 78,
          "width": 208,
          "height": 84
        },
        {
          "id": "n-08",
          "pinId": "d03-p12",
          "contextLabel": "Site plan · Event control",
          "label": "Event control",
          "sublabel": "Radios, Count screen",
          "nodeType": "ops",
          "x": 742,
          "y": 218,
          "width": 208,
          "height": 84
        },
        {
          "id": "n-09",
          "pinId": "d03-p13",
          "contextLabel": "Site plan · Welfare tent",
          "label": "Welfare tent",
          "sublabel": "Lost children desk",
          "nodeType": "ops",
          "x": 742,
          "y": 358,
          "width": 208,
          "height": 84
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p14",
          "contextLabel": "Site plan · Route main crowd",
          "fromNodeId": "n-01",
          "toNodeId": "n-04",
          "label": "Main crowd",
          "protocol": "On foot"
        },
        {
          "id": "e-02",
          "pinId": "d03-p15",
          "contextLabel": "Site plan · Route villagers",
          "fromNodeId": "n-02",
          "toNodeId": "n-05",
          "label": "Villagers",
          "protocol": "On foot"
        },
        {
          "id": "e-03",
          "pinId": "d03-p16",
          "contextLabel": "Site plan · Route crew path",
          "fromNodeId": "n-03",
          "toNodeId": "n-06",
          "label": "Crew path",
          "protocol": "Shut 23:00"
        },
        {
          "id": "e-04",
          "pinId": "d03-p17",
          "contextLabel": "Site plan · Link mast picture",
          "fromNodeId": "n-04",
          "toNodeId": "n-07",
          "label": "Mast picture",
          "protocol": "Fibre, then 4G"
        },
        {
          "id": "e-05",
          "pinId": "d03-p18",
          "contextLabel": "Site plan · Link door clickers",
          "fromNodeId": "n-05",
          "toNodeId": "n-08",
          "label": "Door clickers",
          "protocol": "Radio channel 2"
        },
        {
          "id": "e-06",
          "pinId": "d03-p19",
          "contextLabel": "Site plan · Route lost children",
          "fromNodeId": "n-06",
          "toNodeId": "n-09",
          "label": "Lost children",
          "protocol": "With a steward"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p20",
          "contextLabel": "Site plan · Note on lanes",
          "text": "Gate A: lanes 1 to 4 have Glance cameras. Lanes 5 to 12 are band only. Same roof, same mud."
        },
        {
          "pinId": "d03-p21",
          "contextLabel": "Site plan · Note on readers",
          "text": "Readers: 24 on the gates and crew points, 24 on the bars."
        },
        {
          "pinId": "d03-p22",
          "contextLabel": "Site plan · Note on mast three",
          "text": "Mast 3 stands in the arrivals field outside Gate A and watches the queue."
        },
        {
          "pinId": "d03-p23",
          "contextLabel": "Site plan · Note on livestock",
          "text": "Paddock beside P4 is still a paddock. Four goats. Do not lean kit on that fence."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "orgchart",
      "code": "WHO-04",
      "title": "Who’s Who at Clatterfield",
      "subtitle": "Pinned up in the kitchen, with supplier contacts",
      "categoryLabel": "CONTACT SHEET",
      "date": "01 Jun 2026",
      "author": "Hester Rudgwick",
      "entityHeaderPin": {
        "pinId": "d04-p01",
        "contextLabel": "Who’s who · Heading",
        "text": "If it is on fire, ring Maureen. If it is only loud, ring Lorcan."
      },
      "nodes": [
        {
          "id": "org-01",
          "pinId": "d04-p02",
          "contextLabel": "Who’s who · Operations Director",
          "roleTitle": "Operations Director",
          "holderName": "Hester Rudgwick",
          "department": "Clatterfield Festival Ltd",
          "meta": "Contracts, licence, anything with a deadline",
          "tier": 0
        },
        {
          "id": "org-02",
          "pinId": "d04-p03",
          "contextLabel": "Who’s who · Creative Director",
          "roleTitle": "Creative Director",
          "holderName": "Lorcan Rudgwick",
          "department": "Clatterfield Festival Ltd",
          "meta": "Line-up, tickets, sponsors. Hester’s younger brother",
          "tier": 0
        },
        {
          "id": "org-03",
          "pinId": "d04-p04",
          "contextLabel": "Who’s who · Event Safety Officer",
          "roleTitle": "Event Safety Officer",
          "holderName": "Maureen Tolputt",
          "department": "Clatterfield Festival Ltd",
          "meta": "Thirty-one years. Can stop the show without asking anyone",
          "parentId": "org-01",
          "tier": 1
        },
        {
          "id": "org-04",
          "pinId": "d04-p05",
          "contextLabel": "Who’s who · Bars Manager",
          "roleTitle": "Bars Manager",
          "holderName": "Folasade Trimby",
          "department": "The Pickled Heron",
          "meta": "Runs our six bars, and her own cider bus at other events",
          "parentId": "org-01",
          "tier": 1
        },
        {
          "id": "org-05",
          "pinId": "d04-p06",
          "contextLabel": "Who’s who · Stage Crew Chief",
          "roleTitle": "Stage Crew Chief",
          "holderName": "Cormac Dziedzic",
          "department": "Freelance",
          "meta": "Also stage manager at Fennmoor in May",
          "parentId": "org-02",
          "tier": 1
        },
        {
          "id": "org-06",
          "pinId": "d04-p07",
          "contextLabel": "Who’s who · Lost Children Desk Lead",
          "roleTitle": "Lost Children Desk Lead",
          "holderName": "Pru Winterflood",
          "department": "Volunteer",
          "meta": "Retired head teacher. Ninth year",
          "parentId": "org-01",
          "tier": 1
        },
        {
          "id": "org-07",
          "pinId": "d04-p08",
          "contextLabel": "Who’s who · Chief Executive and Co-founder",
          "roleTitle": "Chief Executive and Co-founder",
          "holderName": "Jasper Kilvingham",
          "department": "Thrumgate Ltd",
          "meta": "Sales, promises",
          "tier": 2
        },
        {
          "id": "org-08",
          "pinId": "d04-p09",
          "contextLabel": "Who’s who · Head of Finance",
          "roleTitle": "Head of Finance",
          "holderName": "Colin Utterby",
          "department": "Thrumgate Ltd",
          "meta": "Customer funds, payments to traders",
          "tier": 2
        },
        {
          "id": "org-09",
          "pinId": "d04-p10",
          "contextLabel": "Who’s who · Senior Field Engineer",
          "roleTitle": "Senior Field Engineer",
          "holderName": "Anneke Voskamp",
          "department": "Thrumgate Ltd",
          "meta": "Leads the site crew. Lives in Van 1, by choice",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d04-p11",
          "contextLabel": "Who’s who · Landlord note",
          "text": "The land belongs to Gethin Marchbold. Our lease of the fields ends after this year’s festival and we talk about the next one in the autumn. Be nice to him."
        },
        {
          "pinId": "d04-p12",
          "contextLabel": "Who’s who · Family note",
          "text": "Dad is not to be given a radio. He knows why."
        },
        {
          "pinId": "d04-p13",
          "contextLabel": "Who’s who · Laminator note",
          "text": "Whoever has the laminator, no questions will be asked."
        }
      ]
    },
    {
      "id": "doc-05",
      "kind": "certificate",
      "code": "LIC-05",
      "title": "Premises Licence Summary",
      "subtitle": "Goosebourne Farm, Nether Wickering",
      "categoryLabel": "LICENCE",
      "date": "11 Feb 2026",
      "author": "Wickering Vale District Council",
      "issuerName": "WICKERING VALE DISTRICT COUNCIL · LICENSING ACT 2003",
      "standardTitle": "Premises Licence, Part B Summary",
      "certificateNumberPin": {
        "pinId": "d05-p01",
        "contextLabel": "Licence · Number",
        "text": "WVDC/PL/0614"
      },
      "registeredEntityPin": {
        "pinId": "d05-p02",
        "contextLabel": "Licence · Holder",
        "text": "Clatterfield Festival Ltd. Designated premises supervisor: Folasade Trimby."
      },
      "scopeStatementPin": {
        "pinId": "d05-p03",
        "contextLabel": "Licence · Activities",
        "text": "Live and recorded music, and the sale of alcohol, for one event each calendar year of up to four days."
      },
      "coveredLocationsPin": {
        "pinId": "d05-p04",
        "contextLabel": "Licence · Land",
        "text": "Fields 3, 4, 5 and 7, the Barn and the farmyard, Goosebourne Farm."
      },
      "validityDatesPin": {
        "pinId": "d05-p05",
        "contextLabel": "Licence · Hours",
        "text": "Thursday to Sunday. Music 12:00 to 23:30. Bars 12:00 to 00:30."
      },
      "accreditationNotePin": {
        "pinId": "d05-p06",
        "contextLabel": "Licence · Condition on numbers",
        "text": "Annex 2, condition 4. No more than 12,000 persons may be on the premises at any one time. “Persons” includes staff, performers, traders, guests and children of any age."
      },
      "signatory": "Licensing Manager, Wickering Vale District Council"
    },
    {
      "id": "doc-06",
      "kind": "policy",
      "code": "TERMS-06",
      "title": "Thrumgate Event Terms, Clatterfield 2026",
      "subtitle": "Unsigned third draft",
      "categoryLabel": "DRAFT CONTRACT",
      "date": "15 Jun 2026",
      "author": "Jasper Kilvingham",
      "docControl": {
        "versionPin": {
          "pinId": "d06-p01",
          "contextLabel": "Terms · Version",
          "text": "Draft 3, 15 June 2026"
        },
        "ownerPin": {
          "pinId": "d06-p02",
          "contextLabel": "Terms · Owner",
          "text": "Jasper Kilvingham, Thrumgate Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d06-p03",
          "contextLabel": "Terms · Offer ends",
          "text": "The early signing discount ends on Monday 22 June 2026."
        },
        "classificationPin": {
          "pinId": "d06-p04",
          "contextLabel": "Terms · Marking",
          "text": "Confidential between the parties"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Service",
          "clauses": [
            {
              "pinId": "d06-p05",
              "contextLabel": "Terms · Clause 1.1",
              "text": "1.1 Thrumgate will supply Tap, Glance and Count for Clatterfield 2026."
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Terms · Clause 1.2",
              "text": "1.2 The Organiser may switch off any part by telling the Thrum cabin in writing. The price does not go down."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "People and kit",
          "clauses": [
            {
              "pinId": "d06-p07",
              "contextLabel": "Terms · Clause 2.1",
              "text": "2.1 The people and equipment named in the questionnaire will be on site from 08:00 on Wednesday 1 July until 12:00 on Monday 6 July."
            },
            {
              "pinId": "d06-p08",
              "contextLabel": "Terms · Clause 2.2",
              "text": "2.2 The Organiser will provide showers and one hot meal a day. Anneke Voskamp is vegetarian and has asked us to say so again."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Money",
          "clauses": [
            {
              "pinId": "d06-p09",
              "contextLabel": "Terms · Clause 3.1",
              "text": "3.1 Money loaded by customers goes into the Thrumgate Customer Funds Account."
            },
            {
              "pinId": "d06-p10",
              "contextLabel": "Terms · Clause 3.2",
              "text": "3.2 Traders are paid within five working days of the end of the event, after commission of 4%."
            },
            {
              "pinId": "d06-p11",
              "contextLabel": "Terms · Clause 3.3",
              "text": "3.3 Money a customer has not spent is refunded on request or given to the event charity if the customer ticked that box."
            }
          ]
        },
        {
          "number": "4.",
          "heading": "Information",
          "clauses": [
            {
              "pinId": "d06-p12",
              "contextLabel": "Terms · Clause 4.1",
              "text": "4.1 The Organiser is controller of customers’ personal data. Thrumgate is its processor."
            },
            {
              "pinId": "d06-p13",
              "contextLabel": "Terms · Clause 4.2",
              "text": "4.2 Thrumgate may give trading figures for the event to its shareholders so that they can follow its progress. Figures will not name customers."
            }
          ]
        },
        {
          "number": "5.",
          "heading": "Ending early",
          "clauses": [
            {
              "pinId": "d06-p14",
              "contextLabel": "Terms · Clause 5.1",
              "text": "5.1 If the Organiser cancels before signature, bands stop working at midnight on the day of the notice and all loaded money is returned within ten working days. The letter of intent of 20 April says the same."
            },
            {
              "pinId": "d06-p15",
              "contextLabel": "Terms · Clause 5.2",
              "text": "5.2 Kit left in a field after Monday 6 July is charged at the price of new kit."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d06-p16",
          "contextLabel": "Terms · Change in draft two",
          "text": "Draft 2: “best endeavours” removed at the request of H. Rudgwick."
        },
        {
          "pinId": "d06-p17",
          "contextLabel": "Terms · Change in draft three",
          "text": "Draft 3: clause 4.2 added. Shower wording softened."
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "register",
      "code": "TIX-07",
      "title": "Box Office Ledger",
      "subtitle": "Bands issued for Clatterfield 2026",
      "categoryLabel": "LEDGER",
      "date": "12 Jun 2026",
      "author": "Lorcan Rudgwick",
      "headerNotePin": {
        "pinId": "d07-p01",
        "contextLabel": "Tickets · Heading",
        "text": "All bands issued up to midnight on 12 June. The class is the letter printed on the band. I have sent this to Jasper so that he can do his sums. Then I ran out of Friday. L."
      },
      "columns": [
        "Type",
        "Issued",
        "Band class",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d07-p02",
              "contextLabel": "Tickets · Weekend adult, type",
              "text": "Weekend adult, 16 and over"
            },
            {
              "pinId": "d07-p03",
              "contextLabel": "Tickets · Weekend adult, issued",
              "text": "7,420"
            },
            {
              "pinId": "d07-p04",
              "contextLabel": "Tickets · Weekend adult, class",
              "text": "A"
            },
            {
              "pinId": "d07-p05",
              "contextLabel": "Tickets · Weekend adult, remarks",
              "text": "Camping included"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d07-p06",
              "contextLabel": "Tickets · Saturday, type",
              "text": "Saturday day ticket"
            },
            {
              "pinId": "d07-p07",
              "contextLabel": "Tickets · Saturday, issued",
              "text": "1,150"
            },
            {
              "pinId": "d07-p08",
              "contextLabel": "Tickets · Saturday, class",
              "text": "S"
            },
            {
              "pinId": "d07-p09",
              "contextLabel": "Tickets · Saturday, remarks",
              "text": "Went in two hours"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d07-p10",
              "contextLabel": "Tickets · Child, type",
              "text": "Child, 5 to 15"
            },
            {
              "pinId": "d07-p11",
              "contextLabel": "Tickets · Child, issued",
              "text": "1,640"
            },
            {
              "pinId": "d07-p12",
              "contextLabel": "Tickets · Child, class",
              "text": "C"
            },
            {
              "pinId": "d07-p13",
              "contextLabel": "Tickets · Child, remarks",
              "text": "With an adult ticket only"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d07-p14",
              "contextLabel": "Tickets · Villager, type",
              "text": "Nether Wickering resident"
            },
            {
              "pinId": "d07-p15",
              "contextLabel": "Tickets · Villager, issued",
              "text": "310"
            },
            {
              "pinId": "d07-p16",
              "contextLabel": "Tickets · Villager, class",
              "text": "V"
            },
            {
              "pinId": "d07-p17",
              "contextLabel": "Tickets · Villager, remarks",
              "text": "Free. Price of peace"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d07-p18",
              "contextLabel": "Tickets · Under five, type",
              "text": "Under 5"
            },
            {
              "pinId": "d07-p19",
              "contextLabel": "Tickets · Under five, issued",
              "text": "365"
            },
            {
              "pinId": "d07-p20",
              "contextLabel": "Tickets · Under five, class",
              "text": "U"
            },
            {
              "pinId": "d07-p21",
              "contextLabel": "Tickets · Under five, remarks",
              "text": "Free, and they do have bands"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d07-p22",
              "contextLabel": "Tickets · Crew, type",
              "text": "Crew and stewards"
            },
            {
              "pinId": "d07-p23",
              "contextLabel": "Tickets · Crew, issued",
              "text": "742"
            },
            {
              "pinId": "d07-p24",
              "contextLabel": "Tickets · Crew, class",
              "text": "K"
            },
            {
              "pinId": "d07-p25",
              "contextLabel": "Tickets · Crew, remarks",
              "text": "Staff band"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d07-p26",
              "contextLabel": "Tickets · Trader, type",
              "text": "Traders and bar staff"
            },
            {
              "pinId": "d07-p27",
              "contextLabel": "Tickets · Trader, issued",
              "text": "398"
            },
            {
              "pinId": "d07-p28",
              "contextLabel": "Tickets · Trader, class",
              "text": "T"
            },
            {
              "pinId": "d07-p29",
              "contextLabel": "Tickets · Trader, remarks",
              "text": "Staff band"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d07-p30",
              "contextLabel": "Tickets · Artist, type",
              "text": "Artists and their people"
            },
            {
              "pinId": "d07-p31",
              "contextLabel": "Tickets · Artist, issued",
              "text": "287"
            },
            {
              "pinId": "d07-p32",
              "contextLabel": "Tickets · Artist, class",
              "text": "R"
            },
            {
              "pinId": "d07-p33",
              "contextLabel": "Tickets · Artist, remarks",
              "text": "Includes 41 for one band. One band"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d07-p34",
              "contextLabel": "Tickets · Guest, type",
              "text": "Guest list"
            },
            {
              "pinId": "d07-p35",
              "contextLabel": "Tickets · Guest, issued",
              "text": "240"
            },
            {
              "pinId": "d07-p36",
              "contextLabel": "Tickets · Guest, class",
              "text": "G"
            },
            {
              "pinId": "d07-p37",
              "contextLabel": "Tickets · Guest, remarks",
              "text": "Sponsors, friends, Dad’s friends"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-08",
      "kind": "brief",
      "code": "STORY-08",
      "title": "Fifty-Three Minutes: Thrum Count at Fennmoor",
      "subtitle": "A one-page success story",
      "categoryLabel": "SUPPLIER BROCHURE",
      "date": "08 Jun 2026",
      "author": "Jasper Kilvingham",
      "fromRole": "Thrumgate Ltd",
      "toRole": "Festival organisers everywhere",
      "metadataRows": [
        {
          "label": "Event",
          "valuePin": {
            "pinId": "d08-p01",
            "contextLabel": "Success story · Event",
            "text": "Fennmoor Folk and Cider Weekend, 22 to 24 May 2026. 6,500 people a day."
          }
        },
        {
          "label": "Parts used",
          "valuePin": {
            "pinId": "d08-p02",
            "contextLabel": "Success story · Parts used",
            "text": "Tap and Count"
          }
        },
        {
          "label": "The number",
          "valuePin": {
            "pinId": "d08-p03",
            "contextLabel": "Success story · The number",
            "text": "53 minutes"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d08-p04",
          "contextLabel": "Success story · Opening",
          "text": "Saturday night. The headline act is on. The crowd at the main stage is happy, sunburnt and full of cider, and it is getting tighter at the front."
        },
        {
          "pinId": "d08-p05",
          "contextLabel": "Success story · Timings",
          "text": "Our system log shows that Count turned amber for the main stage at 20:21. The event’s own radio log shows that the control room stopped the show at 21:14."
        },
        {
          "pinId": "d08-p06",
          "contextLabel": "Success story · Result",
          "text": "That is a 53-minute head start. Everyone walked away. With Count on the wall, you know before your people know."
        },
        {
          "pinId": "d08-p07",
          "contextLabel": "Success story · Quote",
          "text": "“I have never seen a screen like it.” Ottoline Strake, Fennmoor organiser."
        },
        {
          "pinId": "d08-p08",
          "contextLabel": "Success story · Offer",
          "text": "Sign by Monday 22 June and Count comes with a free second screen for your control room."
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "policy",
      "code": "RIDER-09",
      "title": "The Velvet Ferrets: Hospitality and Technical Rider",
      "subtitle": "Saturday headline, the Bowl",
      "categoryLabel": "ARTIST RIDER",
      "date": "02 Jun 2026",
      "author": "Tour management, The Velvet Ferrets",
      "docControl": {
        "versionPin": {
          "pinId": "d09-p01",
          "contextLabel": "Rider · Issue",
          "text": "Summer 2026, edition 9"
        },
        "ownerPin": {
          "pinId": "d09-p02",
          "contextLabel": "Rider · Contact",
          "text": "Tour manager. Please text. She does not answer calls from fields."
        },
        "reviewCyclePin": {
          "pinId": "d09-p03",
          "contextLabel": "Rider · Changes",
          "text": "By agreement. We remember Lincoln."
        },
        "classificationPin": {
          "pinId": "d09-p04",
          "contextLabel": "Rider · Party size",
          "text": "41, including the brass section and a man who carries the moon"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Stage",
          "clauses": [
            {
              "pinId": "d09-p05",
              "contextLabel": "Rider · Stage times",
              "text": "1.1 Saturday 4 July, 21:45 to 23:15. Doors to the pit barrier checked by our own spotter at 21:15."
            },
            {
              "pinId": "d09-p06",
              "contextLabel": "Rider · Moon",
              "text": "1.2 The moon is 4 metres wide, inflatable, and must not be left alone in wind over 20 mph."
            },
            {
              "pinId": "d09-p07",
              "contextLabel": "Rider · Pit",
              "text": "1.3 Two metres of clear pit between stage and barrier. Your crew chief has agreed this."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Dressing room",
          "clauses": [
            {
              "pinId": "d09-p08",
              "contextLabel": "Rider · Drinks",
              "text": "2.1 Still water, squash (orange), one bottle of sherry of a kind a grandmother would respect."
            },
            {
              "pinId": "d09-p09",
              "contextLabel": "Rider · Animals",
              "text": "2.2 No goats in or near the dressing room. This was not in edition 8."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Privacy",
          "clauses": [
            {
              "pinId": "d09-p10",
              "contextLabel": "Rider · Faces",
              "text": "3.1 The party enters by name on a paper list. No member of the party will use a face camera."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d09-p11",
          "contextLabel": "Rider · Edition note",
          "text": "Edition 9: section 2.2 added after Clatterfield 2024."
        }
      ]
    },
    {
      "id": "doc-10",
      "kind": "log",
      "code": "SYS-10",
      "title": "Thrum System Log, Fennmoor, Saturday Night",
      "subtitle": "Main stage and gateway events",
      "categoryLabel": "SYSTEM LOG",
      "date": "25 May 2026",
      "author": "Dez Fallowby",
      "systemName": "THRUM GATEWAY FMR-01",
      "queryWindowPin": {
        "pinId": "d10-p01",
        "contextLabel": "Count log · Export window",
        "text": "Site FMR (Fennmoor). From 2026-05-23 18:00Z to 2026-05-23 21:00Z. Main stage, gateway and links. Exported by dfallowby."
      },
      "entries": [
        {
          "pinId": "d10-p02",
          "contextLabel": "Count log · Row 18:00",
          "timestamp": "2026-05-23 18:00:04Z",
          "actor": "count-svc",
          "sourceIp": "10.44.6.12",
          "action": "ZONE STATUS",
          "target": "main_stage",
          "outcome": "GREEN",
          "detail": "0.8 per m². Picture delay 2 s."
        },
        {
          "pinId": "d10-p03",
          "contextLabel": "Count log · Row 18:41",
          "timestamp": "2026-05-23 18:41:30Z",
          "actor": "tap-svc",
          "sourceIp": "10.44.6.14",
          "action": "LINK CHECK",
          "target": "bars",
          "outcome": "OK",
          "detail": "18 readers online. Queue empty."
        },
        {
          "pinId": "d10-p04",
          "contextLabel": "Count log · Row 19:05",
          "timestamp": "2026-05-23 19:05:12Z",
          "actor": "gateway",
          "sourceIp": "10.44.6.1",
          "action": "RESTART",
          "target": "gw-fmr-01",
          "outcome": "POWER DIP",
          "detail": "Mains lost for 3 s when site power moved to generator 2. All services back in 70 s."
        },
        {
          "pinId": "d10-p05",
          "contextLabel": "Count log · Row 19:30",
          "timestamp": "2026-05-23 19:30:00Z",
          "actor": "count-svc",
          "sourceIp": "10.44.6.12",
          "action": "ZONE STATUS",
          "target": "main_stage",
          "outcome": "GREEN",
          "detail": "1.3 per m². Picture delay 40 s."
        },
        {
          "pinId": "d10-p06",
          "contextLabel": "Count log · Row 19:52",
          "timestamp": "2026-05-23 19:52:18Z",
          "actor": "count-svc",
          "sourceIp": "10.44.6.12",
          "action": "QUEUE",
          "target": "mast-1",
          "outcome": "WARNING",
          "detail": "Frames waiting. Picture delay 4 min 10 s. Phones on site are using the same 4G cell."
        },
        {
          "pinId": "d10-p07",
          "contextLabel": "Count log · Row 20:10",
          "timestamp": "2026-05-23 20:10:44Z",
          "actor": "count-svc",
          "sourceIp": "10.44.6.12",
          "action": "QUEUE",
          "target": "mast-1",
          "outcome": "WARNING",
          "detail": "Frames waiting. Picture delay 9 min 35 s."
        },
        {
          "pinId": "d10-p08",
          "contextLabel": "Count log · Row 20:21",
          "timestamp": "2026-05-23 20:21:07Z",
          "actor": "count-svc",
          "sourceIp": "10.44.6.12",
          "action": "ZONE STATUS",
          "target": "main_stage",
          "outcome": "AMBER",
          "detail": "2.1 per m². Picture delay 11 min 02 s."
        },
        {
          "pinId": "d10-p09",
          "contextLabel": "Count log · Row 20:22",
          "timestamp": "2026-05-23 20:22:40Z",
          "actor": "cabin",
          "sourceIp": "10.44.6.30",
          "action": "ACKNOWLEDGE",
          "target": "main_stage",
          "outcome": "DONE",
          "detail": "Acknowledged by dfallowby."
        },
        {
          "pinId": "d10-p10",
          "contextLabel": "Count log · Row 20:39",
          "timestamp": "2026-05-23 20:39:15Z",
          "actor": "count-svc",
          "sourceIp": "10.44.6.12",
          "action": "ZONE STATUS",
          "target": "main_stage",
          "outcome": "GREEN",
          "detail": "1.4 per m². Picture delay 6 min 20 s."
        },
        {
          "pinId": "d10-p11",
          "contextLabel": "Count log · Row 20:58",
          "timestamp": "2026-05-23 20:58:00Z",
          "actor": "count-svc",
          "sourceIp": "10.44.6.12",
          "action": "QUEUE",
          "target": "mast-1",
          "outcome": "OK",
          "detail": "No frames waiting."
        }
      ]
    },
    {
      "id": "doc-11",
      "kind": "notes",
      "code": "RADIO-11",
      "title": "Fennmoor Control Room Radio Log",
      "subtitle": "Saturday 23 May 2026, evening page, typed up from pencil",
      "categoryLabel": "RADIO LOG",
      "date": "23 May 2026",
      "author": "Fennmoor control room",
      "meetingLocation": "Control room, Fennmoor",
      "attendeesPin": {
        "pinId": "d11-p01",
        "contextLabel": "Radio log · On shift",
        "text": "Loggist: Barnaby Quillish. Times are off the clock on the control room wall, which was set by the pips that morning."
      },
      "agendaItems": [
        {
          "heading": "Early evening",
          "entries": [
            {
              "pinId": "d11-p02",
              "contextLabel": "Radio log · 19:22",
              "text": "19:22. Morris side reports a missing bell. Not treated as urgent."
            },
            {
              "pinId": "d11-p03",
              "contextLabel": "Radio log · 20:05",
              "text": "20:05. Power moved to generator 2. Lights dipped. Thrum cabin says their box has restarted and is fine."
            },
            {
              "pinId": "d11-p04",
              "contextLabel": "Radio log · 20:21",
              "text": "20:21. Small boy handed in at the hat stall. Has eaten part of a hat. Mother on her way."
            }
          ]
        },
        {
          "heading": "Main stage",
          "entries": [
            {
              "pinId": "d11-p05",
              "contextLabel": "Radio log · 20:58",
              "text": "20:58. Stage left steward: “Getting snug down here.” Two more stewards sent."
            },
            {
              "pinId": "d11-p06",
              "contextLabel": "Radio log · 21:06",
              "text": "21:06. Dziedzic on stage says the front is moving in waves. Wants house lights ready."
            },
            {
              "pinId": "d11-p07",
              "contextLabel": "Radio log · 21:12",
              "text": "21:12. Three people lifted over the barrier. All walking."
            },
            {
              "pinId": "d11-p08",
              "contextLabel": "Radio log · 21:14",
              "text": "21:14. SHOW STOPPED by Dziedzic. Lights up. Singer asks everyone to take two steps back and, bless them, they do."
            },
            {
              "pinId": "d11-p09",
              "contextLabel": "Radio log · 21:17",
              "text": "21:17. Water going out along the barrier. Medics see 5, send 0 to hospital."
            },
            {
              "pinId": "d11-p10",
              "contextLabel": "Radio log · 21:23",
              "text": "21:23. Thrum cabin on channel 4 asks whether we are aware of anything at the main stage. Told yes."
            },
            {
              "pinId": "d11-p11",
              "contextLabel": "Radio log · 21:31",
              "text": "21:31. Show restarted, slower song."
            }
          ]
        },
        {
          "heading": "Later",
          "entries": [
            {
              "pinId": "d11-p12",
              "contextLabel": "Radio log · 22:40",
              "text": "22:40. Bell found. In the hat."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d11-p13",
          "contextLabel": "Radio log · Follow-up",
          "text": "Safety debrief on the main stage to be held apart from the money meeting, please. They are different kinds of shouting."
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "notes",
      "code": "WASH-12",
      "title": "Fennmoor Wash-up Meeting",
      "subtitle": "What went well, what went in the ditch",
      "categoryLabel": "MEETING NOTES",
      "date": "04 Jun 2026",
      "author": "Ottoline Strake",
      "meetingLocation": "Fennmoor village hall",
      "attendeesPin": {
        "pinId": "d12-p01",
        "contextLabel": "Wash-up · Present",
        "text": "Ottoline Strake (chair), Jasper Kilvingham and Colin Utterby (Thrumgate), Folasade Trimby (for the traders), Barnaby Quillish, two people from the parish council and a dog."
      },
      "agendaItems": [
        {
          "heading": "Toilets",
          "entries": [
            {
              "pinId": "d12-p02",
              "contextLabel": "Wash-up · Toilets",
              "text": "Enough of them this year. Applause. Signs pointed the wrong way on Friday. Less applause."
            }
          ]
        },
        {
          "heading": "Queues",
          "entries": [
            {
              "pinId": "d12-p03",
              "contextLabel": "Wash-up · Bar queues",
              "text": "Bars moved much faster with wristbands. Average wait 4 minutes against 13 last year. Nobody wants to go back to cash."
            },
            {
              "pinId": "d12-p04",
              "contextLabel": "Wash-up · Friday outage",
              "text": "On Friday the mast was hit by a telehandler and the bars ran without a network from 18:40 to 21:55. Bars stayed open. Jasper called it “a lovely test”."
            }
          ]
        },
        {
          "heading": "Money",
          "entries": [
            {
              "pinId": "d12-p05",
              "contextLabel": "Wash-up · Traders asking",
              "text": "Folasade said the traders had been paid £60,000 between them and were owed almost five times that. The five working days ended on Monday 1 June."
            },
            {
              "pinId": "d12-p06",
              "contextLabel": "Wash-up · Payment promise",
              "text": "Colin said the balance would go out by Wednesday 10 June at the latest, once some money had landed. Asked what money, he said it was a timing thing."
            },
            {
              "pinId": "d12-p07",
              "contextLabel": "Wash-up · Cider bus claim",
              "text": "Folasade’s own bar is short for Friday night. Colin’s view is that her staff counted cups twice. Folasade’s view was minuted as “disagrees”."
            },
            {
              "pinId": "d12-p08",
              "contextLabel": "Wash-up · Leftover money",
              "text": "Customers left £14,312 on their bands and all of it was by tick-box. The Rescue Boat Trust has had the full amount and has sent a card with a boat on it."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d12-p09",
          "contextLabel": "Wash-up · Action on traders",
          "text": "Colin to confirm the payment date to all traders by email."
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "Wash-up · Action on safety",
          "text": "Main stage on Saturday: separate meeting. Barnaby to find a date."
        },
        {
          "pinId": "d12-p11",
          "contextLabel": "Wash-up · Action on dog",
          "text": "Find out whose dog it is."
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "register",
      "code": "REC-13",
      "title": "Fennmoor Wristband Reconciliation",
      "subtitle": "Whole event, 22 to 24 May 2026",
      "categoryLabel": "RECONCILIATION",
      "date": "03 Jun 2026",
      "author": "Colin Utterby",
      "headerNotePin": {
        "pinId": "d13-p01",
        "contextLabel": "Reconciliation · Heading",
        "text": "Prepared for the organiser. Refund window closed at midnight on Tuesday 26 May. All figures final unless they change."
      },
      "columns": [
        "Line",
        "Amount (£)",
        "Where the figure comes from"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Reconciliation · Loaded, line",
              "text": "Loaded on to bands"
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Reconciliation · Loaded, amount",
              "text": "412,600.00"
            },
            {
              "pinId": "d13-p04",
              "contextLabel": "Reconciliation · Loaded, source",
              "text": "Payment provider"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d13-p05",
              "contextLabel": "Reconciliation · Spent, line",
              "text": "Spent at bars and traders"
            },
            {
              "pinId": "d13-p06",
              "contextLabel": "Reconciliation · Spent, amount",
              "text": "371,940.00"
            },
            {
              "pinId": "d13-p07",
              "contextLabel": "Reconciliation · Spent, source",
              "text": "Reader totals"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d13-p08",
              "contextLabel": "Reconciliation · Refunded, line",
              "text": "Refunded to customers"
            },
            {
              "pinId": "d13-p09",
              "contextLabel": "Reconciliation · Refunded, amount",
              "text": "26,348.00"
            },
            {
              "pinId": "d13-p10",
              "contextLabel": "Reconciliation · Refunded, source",
              "text": "App requests"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d13-p11",
              "contextLabel": "Reconciliation · Remaining, line",
              "text": "Left on bands after refunds"
            },
            {
              "pinId": "d13-p12",
              "contextLabel": "Reconciliation · Remaining, amount",
              "text": "14,312.00"
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Reconciliation · Remaining, source",
              "text": "Loaded, less spent, less refunded"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d13-p14",
              "contextLabel": "Reconciliation · Commission, line",
              "text": "Thrumgate commission, 4% of spend"
            },
            {
              "pinId": "d13-p15",
              "contextLabel": "Reconciliation · Commission, amount",
              "text": "14,877.60"
            },
            {
              "pinId": "d13-p16",
              "contextLabel": "Reconciliation · Commission, source",
              "text": "Terms, clause 3.2"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d13-p17",
              "contextLabel": "Reconciliation · Due, line",
              "text": "Due to traders"
            },
            {
              "pinId": "d13-p18",
              "contextLabel": "Reconciliation · Due, amount",
              "text": "357,062.40"
            },
            {
              "pinId": "d13-p19",
              "contextLabel": "Reconciliation · Due, source",
              "text": "Spent, less commission"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d13-p20",
              "contextLabel": "Reconciliation · First payment, line",
              "text": "Paid to traders, Friday 29 May"
            },
            {
              "pinId": "d13-p21",
              "contextLabel": "Reconciliation · First payment, amount",
              "text": "60,000.00"
            },
            {
              "pinId": "d13-p22",
              "contextLabel": "Reconciliation · First payment, source",
              "text": "Bank"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d13-p23",
              "contextLabel": "Reconciliation · Balance, line",
              "text": "Still to pay"
            },
            {
              "pinId": "d13-p24",
              "contextLabel": "Reconciliation · Balance, amount",
              "text": "297,062.40"
            },
            {
              "pinId": "d13-p25",
              "contextLabel": "Reconciliation · Balance, source",
              "text": "Due, less paid"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "register",
      "code": "BANK-14",
      "title": "Customer Funds Account Statement",
      "subtitle": "Thrumgate Ltd, 21 May to 12 June 2026",
      "categoryLabel": "BANK STATEMENT",
      "date": "12 Jun 2026",
      "author": "Colin Utterby",
      "headerNotePin": {
        "pinId": "d14-p01",
        "contextLabel": "Funds account · Heading",
        "text": "Account name: Thrumgate Ltd Customer Funds Account. Event codes: FMR Fennmoor, CLF Clatterfield. No other events used this account in the period."
      },
      "columns": [
        "Date",
        "Entry",
        "In (£)",
        "Out (£)",
        "Balance (£)"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Funds account · Opening, date",
              "text": "21 May"
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Funds account · Opening, entry",
              "text": "Brought forward, Thrumgate float"
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "Funds account · Opening, in",
              "text": "-"
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "Funds account · Opening, out",
              "text": "-"
            },
            {
              "pinId": "d14-p06",
              "contextLabel": "Funds account · Opening, balance",
              "text": "3,180.00"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p07",
              "contextLabel": "Funds account · FMR top-ups, date",
              "text": "26 May"
            },
            {
              "pinId": "d14-p08",
              "contextLabel": "Funds account · FMR top-ups, entry",
              "text": "FMR top-ups, card settlement"
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "Funds account · FMR top-ups, in",
              "text": "412,600.00"
            },
            {
              "pinId": "d14-p10",
              "contextLabel": "Funds account · FMR top-ups, out",
              "text": "-"
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "Funds account · FMR top-ups, balance",
              "text": "415,780.00"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p12",
              "contextLabel": "Funds account · FMR refunds, date",
              "text": "27 May"
            },
            {
              "pinId": "d14-p13",
              "contextLabel": "Funds account · FMR refunds, entry",
              "text": "FMR customer refunds"
            },
            {
              "pinId": "d14-p14",
              "contextLabel": "Funds account · FMR refunds, in",
              "text": "-"
            },
            {
              "pinId": "d14-p15",
              "contextLabel": "Funds account · FMR refunds, out",
              "text": "26,348.00"
            },
            {
              "pinId": "d14-p16",
              "contextLabel": "Funds account · FMR refunds, balance",
              "text": "389,432.00"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p17",
              "contextLabel": "Funds account · Transfer, date",
              "text": "28 May"
            },
            {
              "pinId": "d14-p18",
              "contextLabel": "Funds account · Transfer, entry",
              "text": "Transfer, Thrumgate Ltd current account"
            },
            {
              "pinId": "d14-p19",
              "contextLabel": "Funds account · Transfer, in",
              "text": "-"
            },
            {
              "pinId": "d14-p20",
              "contextLabel": "Funds account · Transfer, out",
              "text": "310,000.00"
            },
            {
              "pinId": "d14-p21",
              "contextLabel": "Funds account · Transfer, balance",
              "text": "79,432.00"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d14-p22",
              "contextLabel": "Funds account · FMR charity, date",
              "text": "29 May"
            },
            {
              "pinId": "d14-p23",
              "contextLabel": "Funds account · FMR charity, entry",
              "text": "FMR charity, Rescue Boat Trust"
            },
            {
              "pinId": "d14-p24",
              "contextLabel": "Funds account · FMR charity, in",
              "text": "-"
            },
            {
              "pinId": "d14-p25",
              "contextLabel": "Funds account · FMR charity, out",
              "text": "14,312.00"
            },
            {
              "pinId": "d14-p26",
              "contextLabel": "Funds account · FMR charity, balance",
              "text": "65,120.00"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d14-p27",
              "contextLabel": "Funds account · FMR part 1, date",
              "text": "29 May"
            },
            {
              "pinId": "d14-p28",
              "contextLabel": "Funds account · FMR part 1, entry",
              "text": "FMR traders, part 1"
            },
            {
              "pinId": "d14-p29",
              "contextLabel": "Funds account · FMR part 1, in",
              "text": "-"
            },
            {
              "pinId": "d14-p30",
              "contextLabel": "Funds account · FMR part 1, out",
              "text": "60,000.00"
            },
            {
              "pinId": "d14-p31",
              "contextLabel": "Funds account · FMR part 1, balance",
              "text": "5,120.00"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d14-p32",
              "contextLabel": "Funds account · CLF first week, date",
              "text": "05 Jun"
            },
            {
              "pinId": "d14-p33",
              "contextLabel": "Funds account · CLF first week, entry",
              "text": "CLF top-ups, 1 to 5 June"
            },
            {
              "pinId": "d14-p34",
              "contextLabel": "Funds account · CLF first week, in",
              "text": "148,260.00"
            },
            {
              "pinId": "d14-p35",
              "contextLabel": "Funds account · CLF first week, out",
              "text": "-"
            },
            {
              "pinId": "d14-p36",
              "contextLabel": "Funds account · CLF first week, balance",
              "text": "153,380.00"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d14-p37",
              "contextLabel": "Funds account · CLF weekend, date",
              "text": "08 Jun"
            },
            {
              "pinId": "d14-p38",
              "contextLabel": "Funds account · CLF weekend, entry",
              "text": "CLF top-ups, 6 to 8 June"
            },
            {
              "pinId": "d14-p39",
              "contextLabel": "Funds account · CLF weekend, in",
              "text": "163,900.00"
            },
            {
              "pinId": "d14-p40",
              "contextLabel": "Funds account · CLF weekend, out",
              "text": "-"
            },
            {
              "pinId": "d14-p41",
              "contextLabel": "Funds account · CLF weekend, balance",
              "text": "317,280.00"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d14-p42",
              "contextLabel": "Funds account · FMR part 2, date",
              "text": "10 Jun"
            },
            {
              "pinId": "d14-p43",
              "contextLabel": "Funds account · FMR part 2, entry",
              "text": "FMR traders, part 2"
            },
            {
              "pinId": "d14-p44",
              "contextLabel": "Funds account · FMR part 2, in",
              "text": "-"
            },
            {
              "pinId": "d14-p45",
              "contextLabel": "Funds account · FMR part 2, out",
              "text": "297,062.40"
            },
            {
              "pinId": "d14-p46",
              "contextLabel": "Funds account · FMR part 2, balance",
              "text": "20,217.60"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d14-p47",
              "contextLabel": "Funds account · CLF second week, date",
              "text": "12 Jun"
            },
            {
              "pinId": "d14-p48",
              "contextLabel": "Funds account · CLF second week, entry",
              "text": "CLF top-ups, 9 to 12 June"
            },
            {
              "pinId": "d14-p49",
              "contextLabel": "Funds account · CLF second week, in",
              "text": "41,385.00"
            },
            {
              "pinId": "d14-p50",
              "contextLabel": "Funds account · CLF second week, out",
              "text": "-"
            },
            {
              "pinId": "d14-p51",
              "contextLabel": "Funds account · CLF second week, balance",
              "text": "61,602.60"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "register",
      "code": "CFG-15",
      "title": "Thrum Count Zone Settings, CLF",
      "subtitle": "Printed from the set-up page",
      "categoryLabel": "SETTINGS SHEET",
      "date": "15 Jun 2026",
      "author": "Dez Fallowby",
      "headerNotePin": {
        "pinId": "d15-p01",
        "contextLabel": "Count settings · Heading",
        "text": "Entered 22 April 2026 by D. Fallowby from site plan revision C and the sizes C. Dziedzic gave me over the phone. No edits since. A zone changes colour when people counted, divided by area, reaches the figure shown."
      },
      "columns": [
        "Zone",
        "Size entered",
        "Area (m²)",
        "Amber (per m²)",
        "Red (per m²)",
        "Mast"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Count settings · Bowl, zone",
              "text": "The Bowl"
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "Count settings · Bowl, size",
              "text": "96 m x 75 m"
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Count settings · Bowl, area",
              "text": "7,200"
            },
            {
              "pinId": "d15-p05",
              "contextLabel": "Count settings · Bowl, amber",
              "text": "2.0"
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "Count settings · Bowl, red",
              "text": "4.0"
            },
            {
              "pinId": "d15-p07",
              "contextLabel": "Count settings · Bowl, mast",
              "text": "1"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d15-p08",
              "contextLabel": "Count settings · Barn, zone",
              "text": "The Barn"
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "Count settings · Barn, size",
              "text": "30 m x 20 m"
            },
            {
              "pinId": "d15-p10",
              "contextLabel": "Count settings · Barn, area",
              "text": "600"
            },
            {
              "pinId": "d15-p11",
              "contextLabel": "Count settings · Barn, amber",
              "text": "2.0"
            },
            {
              "pinId": "d15-p12",
              "contextLabel": "Count settings · Barn, red",
              "text": "4.0"
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "Count settings · Barn, mast",
              "text": "2"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d15-p14",
              "contextLabel": "Count settings · Arrivals, zone",
              "text": "Arrivals field"
            },
            {
              "pinId": "d15-p15",
              "contextLabel": "Count settings · Arrivals, size",
              "text": "80 m x 40 m"
            },
            {
              "pinId": "d15-p16",
              "contextLabel": "Count settings · Arrivals, area",
              "text": "3,200"
            },
            {
              "pinId": "d15-p17",
              "contextLabel": "Count settings · Arrivals, amber",
              "text": "2.0"
            },
            {
              "pinId": "d15-p18",
              "contextLabel": "Count settings · Arrivals, red",
              "text": "4.0"
            },
            {
              "pinId": "d15-p19",
              "contextLabel": "Count settings · Arrivals, mast",
              "text": "3"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d15-p20",
              "contextLabel": "Count settings · Food, zone",
              "text": "Food Row"
            },
            {
              "pinId": "d15-p21",
              "contextLabel": "Count settings · Food, size",
              "text": "120 m x 15 m"
            },
            {
              "pinId": "d15-p22",
              "contextLabel": "Count settings · Food, area",
              "text": "1,800"
            },
            {
              "pinId": "d15-p23",
              "contextLabel": "Count settings · Food, amber",
              "text": "2.0"
            },
            {
              "pinId": "d15-p24",
              "contextLabel": "Count settings · Food, red",
              "text": "4.0"
            },
            {
              "pinId": "d15-p25",
              "contextLabel": "Count settings · Food, mast",
              "text": "4"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "notes",
      "code": "WALK-16",
      "title": "Maureen’s Site Walk",
      "subtitle": "Tuesday 16 June 2026, page torn from the blue book",
      "categoryLabel": "SITE DIARY",
      "date": "16 Jun 2026",
      "author": "Maureen Tolputt",
      "meetingLocation": "Goosebourne Farm, all of it, in wellingtons",
      "attendeesPin": {
        "pinId": "d16-p01",
        "contextLabel": "Site walk · Party",
        "text": "Me. Cormac for the first half, until his phone rang. Gethin leaning on things."
      },
      "agendaItems": [
        {
          "heading": "Morning, top fields",
          "entries": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Site walk · 08:10",
              "text": "08:10. Gate A. Lanes marked out. Eight without cameras, four with, all the same width. I measured, because I measure."
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Site walk · 08:45",
              "text": "08:45. Arrivals field dry. 80 by 40 as drawn."
            },
            {
              "pinId": "d16-p04",
              "contextLabel": "Site walk · 09:30",
              "text": "09:30. Barn. 30 by 20. Fire doors open and shut like fire doors. Good."
            }
          ]
        },
        {
          "heading": "Late morning, the Bowl",
          "entries": [
            {
              "pinId": "d16-p05",
              "contextLabel": "Site walk · 10:15",
              "text": "10:15. The Bowl. There is a duck in it. Stood and looked at the duck for some time."
            },
            {
              "pinId": "d16-p06",
              "contextLabel": "Site walk · 10:40",
              "text": "10:40. Taped the Bowl. Did it twice, second time with Cormac holding the other end and complaining. Pencilled the figure on my copy of the plan."
            },
            {
              "pinId": "d16-p07",
              "contextLabel": "Site walk · 10:55",
              "text": "10:55. My rule for standing crowds is half a square metre each and has been since 1995."
            }
          ]
        },
        {
          "heading": "Afternoon, odds and ends",
          "entries": [
            {
              "pinId": "d16-p08",
              "contextLabel": "Site walk · 13:20",
              "text": "13:20. Gerald, the big goat, has got an all-areas band round his neck. Cormac says it was a spare off his desk at the barn dance. It has a 7 on it. Gethin says Gerald scratches his neck on the P4 post half the night. Told Cormac to take it off. Gerald has views."
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "Site walk · 14:00",
              "text": "14:00. Food Row fine. 120 by 15. Smells of paint."
            },
            {
              "pinId": "d16-p10",
              "contextLabel": "Site walk · 15:10",
              "text": "15:10. Thrum cabin. Young Dez showed me the screen, everything green. There was nobody in the field, so it would be. He is pleased with himself because his test list spotted the scarecrow at the barn door."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d16-p11",
          "contextLabel": "Site walk · To do, clickers",
          "text": "Count out the hand clickers. Should be 60."
        },
        {
          "pinId": "d16-p12",
          "contextLabel": "Site walk · To do, paper",
          "text": "Ask Hester for a printed list of band numbers and names, by surname, in case. She will say why. In case."
        },
        {
          "pinId": "d16-p13",
          "contextLabel": "Site walk · To do, duck",
          "text": "Leave the duck."
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "log",
      "code": "SYS-17",
      "title": "Thrum System Log, Village Barn Dance",
      "subtitle": "Trial run at Goosebourne Farm, 13 and 14 June 2026",
      "categoryLabel": "SYSTEM LOG",
      "date": "14 Jun 2026",
      "author": "Anneke Voskamp",
      "systemName": "THRUM GATEWAY CLF-01",
      "queryWindowPin": {
        "pinId": "d17-p01",
        "contextLabel": "Pilot log · Export window",
        "text": "Site CLF (Clatterfield). From 2026-06-13 16:00Z to 2026-06-14 06:00Z. Trial with 240 villagers, 4 readers, 2 cameras. Exported by avoskamp."
      },
      "entries": [
        {
          "pinId": "d17-p02",
          "contextLabel": "Pilot log · Row 16:22",
          "timestamp": "2026-06-13 16:22:09Z",
          "actor": "dfallowby",
          "sourceIp": "10.52.6.16",
          "action": "GALLERY LOAD",
          "target": "commission_watch",
          "outcome": "OK",
          "detail": "37 entries. Expires 2026-06-14 06:00Z. Alerts to cabin screen only."
        },
        {
          "pinId": "d17-p03",
          "contextLabel": "Pilot log · Row 16:40",
          "timestamp": "2026-06-13 16:40:51Z",
          "actor": "glance-svc",
          "sourceIp": "10.52.6.16",
          "action": "GALLERY BUILD",
          "target": "clf_entry",
          "outcome": "OK",
          "detail": "4,118 templates built. 0 photos rejected. Source: Thrum app uploads."
        },
        {
          "pinId": "d17-p04",
          "contextLabel": "Pilot log · Row 17:05",
          "timestamp": "2026-06-13 17:05:33Z",
          "actor": "glance-svc",
          "sourceIp": "10.52.6.16",
          "action": "MATCH",
          "target": "Gate A lane 2",
          "outcome": "ENTRY",
          "detail": "Subject WA-02290, gallery clf_entry. 0.9 s."
        },
        {
          "pinId": "d17-p05",
          "contextLabel": "Pilot log · Row 17:12",
          "timestamp": "2026-06-13 17:12:47Z",
          "actor": "gate-svc",
          "sourceIp": "10.52.6.12",
          "action": "BAND ONLY",
          "target": "Gate A lane 6",
          "outcome": "ENTRY",
          "detail": "Band CLF-03307. No camera on lane. 1.1 s."
        },
        {
          "pinId": "d17-p06",
          "contextLabel": "Pilot log · Row 17:31",
          "timestamp": "2026-06-13 17:31:20Z",
          "actor": "gateway",
          "sourceIp": "10.52.6.1",
          "action": "LINK CHANGE",
          "target": "fibre to 4G",
          "outcome": "OK",
          "detail": "Fibre pulled for test by avoskamp. Gate on 4G after 6 s. Entry not interrupted."
        },
        {
          "pinId": "d17-p07",
          "contextLabel": "Pilot log · Row 17:58",
          "timestamp": "2026-06-13 17:58:02Z",
          "actor": "gateway",
          "sourceIp": "10.52.6.1",
          "action": "LINK CHANGE",
          "target": "4G to fibre",
          "outcome": "OK",
          "detail": "Fibre back."
        },
        {
          "pinId": "d17-p08",
          "contextLabel": "Pilot log · Row 18:12",
          "timestamp": "2026-06-13 18:12:05Z",
          "actor": "avoskamp",
          "sourceIp": "10.52.6.14",
          "action": "BAND BLOCK",
          "target": "CLF-00218",
          "outcome": "OK",
          "detail": "Reported lost at the bar. Balance £11.50 moved to CLF-09981."
        },
        {
          "pinId": "d17-p09",
          "contextLabel": "Pilot log · Row 18:13",
          "timestamp": "2026-06-13 18:13:26Z",
          "actor": "tap-svc",
          "sourceIp": "10.52.6.14",
          "action": "TAP",
          "target": "CLF-00218",
          "outcome": "REFUSED",
          "detail": "Blocked band tried at bar reader."
        },
        {
          "pinId": "d17-p10",
          "contextLabel": "Pilot log · Row 18:40",
          "timestamp": "2026-06-13 18:40:00Z",
          "actor": "gate-svc",
          "sourceIp": "10.52.6.12",
          "action": "SITE TOTAL",
          "target": "clf_gate",
          "outcome": "OK",
          "detail": "On site 240 of limit 12,000. Classes counted: A, S, C, V. Classes not counted: U, K, T, R, G."
        },
        {
          "pinId": "d17-p11",
          "contextLabel": "Pilot log · Row 19:27",
          "timestamp": "2026-06-13 19:27:14Z",
          "actor": "glance-svc",
          "sourceIp": "10.52.6.16",
          "action": "MATCH",
          "target": "Camera, bar end",
          "outcome": "SEEN",
          "detail": "Subject LC-0447, gallery clf_entry. Result sent to screen W1."
        },
        {
          "pinId": "d17-p12",
          "contextLabel": "Pilot log · Row 19:44",
          "timestamp": "2026-06-13 19:44:38Z",
          "actor": "glance-svc",
          "sourceIp": "10.52.6.16",
          "action": "MATCH",
          "target": "Camera, barn door",
          "outcome": "ALERT",
          "detail": "Subject cw-31, gallery commission_watch. Shown on cabin screen."
        },
        {
          "pinId": "d17-p13",
          "contextLabel": "Pilot log · Row 02:12",
          "timestamp": "2026-06-14 02:12:40Z",
          "actor": "gate-svc",
          "sourceIp": "10.52.7.4",
          "action": "TAP",
          "target": "P4 reader",
          "outcome": "ACCEPTED",
          "detail": "Band AAA-0007. Crew gate."
        },
        {
          "pinId": "d17-p14",
          "contextLabel": "Pilot log · Row 02:14",
          "timestamp": "2026-06-14 02:14:03Z",
          "actor": "gate-svc",
          "sourceIp": "10.52.7.4",
          "action": "TAP",
          "target": "P4 reader",
          "outcome": "ACCEPTED",
          "detail": "Band AAA-0007. Crew gate."
        },
        {
          "pinId": "d17-p15",
          "contextLabel": "Pilot log · Row 02:51",
          "timestamp": "2026-06-14 02:51:55Z",
          "actor": "gate-svc",
          "sourceIp": "10.52.7.4",
          "action": "TAP SUMMARY",
          "target": "P4 reader",
          "outcome": "ACCEPTED",
          "detail": "Band AAA-0007. 17 more taps since 02:14. Gate padlocked, did not open."
        },
        {
          "pinId": "d17-p16",
          "contextLabel": "Pilot log · Row 05:50",
          "timestamp": "2026-06-14 05:50:00Z",
          "actor": "avoskamp",
          "sourceIp": "10.52.6.1",
          "action": "SHUTDOWN",
          "target": "gw-clf-01",
          "outcome": "OK",
          "detail": "Trial closed."
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "register",
      "code": "VANS-18",
      "title": "Thrumgate Van and Kit Planner",
      "subtitle": "June and July 2026",
      "categoryLabel": "WORK PLANNER",
      "date": "16 Jun 2026",
      "author": "Anneke Voskamp",
      "headerNotePin": {
        "pinId": "d18-p01",
        "contextLabel": "Van planner · Heading",
        "text": "Jasper, please do not add jobs without asking me. All six field crew and all the hired kit are on this sheet. If it is not on this sheet, we do not have it. A."
      },
      "columns": [
        "Van",
        "Crew",
        "Job",
        "Out",
        "Back",
        "Kit on board"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Van planner · Line 1, van",
              "text": "Van 1"
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Van planner · Line 1, crew",
              "text": "2 people"
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Van planner · Line 1, job",
              "text": "Clatterfield barn dance trial"
            },
            {
              "pinId": "d18-p05",
              "contextLabel": "Van planner · Line 1, out",
              "text": "Fri 12 June"
            },
            {
              "pinId": "d18-p06",
              "contextLabel": "Van planner · Line 1, back",
              "text": "Sun 14 June"
            },
            {
              "pinId": "d18-p07",
              "contextLabel": "Van planner · Line 1, kit",
              "text": "TG-101 to TG-104, masts 1 and 2"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d18-p08",
              "contextLabel": "Van planner · Line 2, van",
              "text": "Van 2"
            },
            {
              "pinId": "d18-p09",
              "contextLabel": "Van planner · Line 2, crew",
              "text": "2 people"
            },
            {
              "pinId": "d18-p10",
              "contextLabel": "Van planner · Line 2, job",
              "text": "Yard, Telford. Van 2 brakes"
            },
            {
              "pinId": "d18-p11",
              "contextLabel": "Van planner · Line 2, out",
              "text": "Mon 15 June"
            },
            {
              "pinId": "d18-p12",
              "contextLabel": "Van planner · Line 2, back",
              "text": "Fri 19 June"
            },
            {
              "pinId": "d18-p13",
              "contextLabel": "Van planner · Line 2, kit",
              "text": "None"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d18-p14",
              "contextLabel": "Van planner · Line 3, van",
              "text": "Van 1"
            },
            {
              "pinId": "d18-p15",
              "contextLabel": "Van planner · Line 3, crew",
              "text": "2 people"
            },
            {
              "pinId": "d18-p16",
              "contextLabel": "Van planner · Line 3, job",
              "text": "Clatterfield Festival, Shropshire"
            },
            {
              "pinId": "d18-p17",
              "contextLabel": "Van planner · Line 3, out",
              "text": "Wed 1 July"
            },
            {
              "pinId": "d18-p18",
              "contextLabel": "Van planner · Line 3, back",
              "text": "Mon 6 July"
            },
            {
              "pinId": "d18-p19",
              "contextLabel": "Van planner · Line 3, kit",
              "text": "TG-101 to TG-124, masts 1 and 2"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d18-p20",
              "contextLabel": "Van planner · Line 4, van",
              "text": "Van 2"
            },
            {
              "pinId": "d18-p21",
              "contextLabel": "Van planner · Line 4, crew",
              "text": "2 people"
            },
            {
              "pinId": "d18-p22",
              "contextLabel": "Van planner · Line 4, job",
              "text": "Skerrow Air Weekend, Northumberland"
            },
            {
              "pinId": "d18-p23",
              "contextLabel": "Van planner · Line 4, out",
              "text": "Wed 1 July"
            },
            {
              "pinId": "d18-p24",
              "contextLabel": "Van planner · Line 4, back",
              "text": "Mon 6 July"
            },
            {
              "pinId": "d18-p25",
              "contextLabel": "Van planner · Line 4, kit",
              "text": "TG-125 to TG-148"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d18-p26",
              "contextLabel": "Van planner · Line 5, van",
              "text": "Van 3"
            },
            {
              "pinId": "d18-p27",
              "contextLabel": "Van planner · Line 5, crew",
              "text": "2 people"
            },
            {
              "pinId": "d18-p28",
              "contextLabel": "Van planner · Line 5, job",
              "text": "Skerrow Air Weekend, Northumberland"
            },
            {
              "pinId": "d18-p29",
              "contextLabel": "Van planner · Line 5, out",
              "text": "Wed 1 July"
            },
            {
              "pinId": "d18-p30",
              "contextLabel": "Van planner · Line 5, back",
              "text": "Mon 6 July"
            },
            {
              "pinId": "d18-p31",
              "contextLabel": "Van planner · Line 5, kit",
              "text": "Masts 3 and 4"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d18-p32",
              "contextLabel": "Van planner · Line 6, van",
              "text": "All"
            },
            {
              "pinId": "d18-p33",
              "contextLabel": "Van planner · Line 6, crew",
              "text": "Everybody"
            },
            {
              "pinId": "d18-p34",
              "contextLabel": "Van planner · Line 6, job",
              "text": "Sleep"
            },
            {
              "pinId": "d18-p35",
              "contextLabel": "Van planner · Line 6, out",
              "text": "Tue 7 July"
            },
            {
              "pinId": "d18-p36",
              "contextLabel": "Van planner · Line 6, back",
              "text": "Wed 8 July"
            },
            {
              "pinId": "d18-p37",
              "contextLabel": "Van planner · Line 6, kit",
              "text": "Pillows"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "email",
      "code": "MAIL-19",
      "title": "Emails From Van 1",
      "subtitle": "Field crew and office, 1 to 16 June 2026",
      "categoryLabel": "EMAIL THREAD",
      "date": "16 Jun 2026",
      "author": "Anneke Voskamp",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Dez Fallowby <d.fallowby@thrumgate.example>",
          "to": "Anneke Voskamp <a.voskamp@thrumgate.example>",
          "sentAt": "Mon 1 June 2026, 23:14",
          "subject": "tillerby finally answered",
          "headerPin": {
            "pinId": "d19-p01",
            "contextLabel": "Van 1 mail · Mail A, header",
            "text": "Dez Fallowby to Anneke Voskamp, Mon 1 June 2026, 23:14. Subject: tillerby finally answered"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Van 1 mail · Mail A, store",
              "text": "Tillerby support rang back about the MR-7s from the cider bar. Two readers, both showing exactly 400 for the Friday. They said it is on page 9 of the book and had we read the book. We had not read the book."
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Van 1 mail · Mail A, gas",
              "text": "Also we are out of gas. I had cold beans. I am writing this from the roof because it is the only place with signal."
            }
          ],
          "signature": "Dez"
        },
        {
          "messageId": "m-02",
          "from": "Anneke Voskamp <a.voskamp@thrumgate.example>",
          "to": "Colin Utterby <c.utterby@thrumgate.example>",
          "sentAt": "Tue 2 June 2026, 07:31",
          "subject": "Fwd: tillerby finally answered",
          "headerPin": {
            "pinId": "d19-p04",
            "contextLabel": "Van 1 mail · Mail B, header",
            "text": "Anneke Voskamp to Colin Utterby, Tue 2 June 2026, 07:31. Subject: Fwd: tillerby finally answered"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p05",
              "contextLabel": "Van 1 mail · Mail B, request",
              "text": "Colin, please read below before you reply to the cider lady again. I would like it not to be her fault."
            },
            {
              "pinId": "d19-p06",
              "contextLabel": "Van 1 mail · Mail B, beans",
              "text": "Can somebody approve the gas. It is £34."
            }
          ],
          "signature": "Anneke"
        },
        {
          "messageId": "m-03",
          "from": "Colin Utterby <c.utterby@thrumgate.example>",
          "to": "Anneke Voskamp <a.voskamp@thrumgate.example>",
          "sentAt": "Tue 2 June 2026, 09:02",
          "subject": "Re: Fwd: tillerby finally answered",
          "headerPin": {
            "pinId": "d19-p07",
            "contextLabel": "Van 1 mail · Mail C, header",
            "text": "Colin Utterby to Anneke Voskamp, Tue 2 June 2026, 09:02. Subject: Re: Fwd: tillerby finally answered"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p08",
              "contextLabel": "Van 1 mail · Mail C, answer",
              "text": "Thanks. I will find a form of words. Gas is approved up to £30."
            }
          ],
          "signature": "Colin Utterby, Head of Finance"
        },
        {
          "messageId": "m-04",
          "from": "Anneke Voskamp <a.voskamp@thrumgate.example>",
          "to": "Jasper Kilvingham <j.kilvingham@thrumgate.example>",
          "sentAt": "Tue 16 June 2026, 08:20",
          "subject": "first weekend of July",
          "headerPin": {
            "pinId": "d19-p09",
            "contextLabel": "Van 1 mail · Mail D, header",
            "text": "Anneke Voskamp to Jasper Kilvingham, Tue 16 June 2026, 08:20. Subject: first weekend of July"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p10",
              "contextLabel": "Van 1 mail · Mail D, crew",
              "text": "Priti has booked the hotel for Skerrow, four rooms, Wednesday to Monday. Hester has asked me how many of us are eating at Clatterfield. What did we tell them?"
            },
            {
              "pinId": "d19-p11",
              "contextLabel": "Van 1 mail · Mail D, faces",
              "text": "Dez has asked me to say that his test faces wiped themselves on Sunday morning as planned. It was the six of us, thirty stock photos, and the scarecrow by the barn door, number 31. The scarecrow scored better than Colin."
            }
          ],
          "signature": "Anneke"
        },
        {
          "messageId": "m-05",
          "from": "Jasper Kilvingham <j.kilvingham@thrumgate.example>",
          "to": "Anneke Voskamp <a.voskamp@thrumgate.example>",
          "sentAt": "Tue 16 June 2026, 08:26",
          "subject": "Re: first weekend of July",
          "headerPin": {
            "pinId": "d19-p12",
            "contextLabel": "Van 1 mail · Mail E, header",
            "text": "Jasper Kilvingham to Anneke Voskamp, Tue 16 June 2026, 08:26. Subject: Re: first weekend of July"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p13",
              "contextLabel": "Van 1 mail · Mail E, reply",
              "text": "You two are worth six! Leave the wording with me. Love the scarecrow. J x"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "certificate",
      "code": "FILE-20",
      "title": "Company Register Extract: Thrumgate Ltd",
      "subtitle": "Officers, shareholders and articles",
      "categoryLabel": "COMPANY EXTRACT",
      "date": "31 Mar 2026",
      "author": "Companies register",
      "issuerName": "COMPANIES REGISTER · EXTRACT",
      "standardTitle": "Company Register Extract",
      "certificateNumberPin": {
        "pinId": "d20-p01",
        "contextLabel": "Company extract · Company number",
        "text": "19503318"
      },
      "registeredEntityPin": {
        "pinId": "d20-p02",
        "contextLabel": "Company extract · Registered name",
        "text": "Thrumgate Ltd, Foundry Yard, Telford, TF1 9ZZ"
      },
      "scopeStatementPin": {
        "pinId": "d20-p03",
        "contextLabel": "Company extract · Shareholders",
        "text": "Jasper Kilvingham 33%. Ingrid Pellowe 32%. Quernstone Ventures Ltd 35%."
      },
      "coveredLocationsPin": {
        "pinId": "d20-p04",
        "contextLabel": "Company extract · Officers",
        "text": "Directors: Jasper Kilvingham; Ingrid Pellowe; Verena Stallard-Voss, appointed 3 March 2026, correspondence address Unit 9, Tallow Wharf, Bristol, BS1 9ZZ."
      },
      "validityDatesPin": {
        "pinId": "d20-p05",
        "contextLabel": "Company extract · Extract date",
        "text": "Taken from the register on 31 March 2026."
      },
      "accreditationNotePin": {
        "pinId": "d20-p06",
        "contextLabel": "Company extract · Articles note",
        "text": "Articles changed 3 March 2026. Quernstone Ventures Ltd may appoint one director and receives trading figures for each event every week."
      },
      "signatory": "Issued by the register"
    },
    {
      "id": "doc-21",
      "kind": "email",
      "code": "FARM-21",
      "title": "An Offer for the Fields",
      "subtitle": "Emails to Goosebourne Farm, printed out by Gethin’s daughter",
      "categoryLabel": "EMAIL THREAD",
      "date": "14 Jun 2026",
      "author": "Gethin Marchbold",
      "messages": [
        {
          "messageId": "m-01",
          "from": "The Director, Bigtop Meadows Ltd <office@bigtopmeadows.example>",
          "to": "Gethin Marchbold <goosebourne@farm.example>",
          "sentAt": "Sat 13 June 2026, 10:05",
          "subject": "Fields 3, 4, 5 and 7 from 2027",
          "headerPin": {
            "pinId": "d21-p01",
            "contextLabel": "Farm letter · Offer, header",
            "text": "The Director, Bigtop Meadows Ltd to Gethin Marchbold, Sat 13 June 2026, 10:05. Subject: Fields 3, 4, 5 and 7 from 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p02",
              "contextLabel": "Farm letter · Offer, terms",
              "text": "Dear Mr Marchbold, thank you for the tea. Bigtop Meadows Ltd would like to lease fields 3, 4, 5 and 7 every June and July for five years from 2027, at £62,000 a year. We already run four summer events and would bring our own."
            },
            {
              "pinId": "d21-p03",
              "contextLabel": "Farm letter · Offer, figures",
              "text": "I know you worry whether a festival here can pay. It can. Customers of the present one have already loaded £33.61 for every public ticket sold, three weeks before the gates open. That is a strong crowd in the wrong hands."
            },
            {
              "pinId": "d21-p04",
              "contextLabel": "Farm letter · Offer, discretion",
              "text": "I would be grateful if this stayed between us until July. The family have enough on."
            }
          ],
          "signature": "The Director, Bigtop Meadows Ltd, Bristol"
        },
        {
          "messageId": "m-02",
          "from": "Gethin Marchbold <goosebourne@farm.example>",
          "to": "The Director, Bigtop Meadows Ltd <office@bigtopmeadows.example>",
          "sentAt": "Sun 14 June 2026, 20:40",
          "subject": "Re: Fields 3, 4, 5 and 7 from 2027",
          "headerPin": {
            "pinId": "d21-p05",
            "contextLabel": "Farm letter · Answer, header",
            "text": "Gethin Marchbold to The Director, Bigtop Meadows Ltd, Sun 14 June 2026, 20:40. Subject: Re: Fields 3, 4, 5 and 7 from 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p06",
              "contextLabel": "Farm letter · Answer, reply",
              "text": "Got your letter. Field 5 floods. Will think. G Marchbold"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "policy",
      "code": "BOOK-22",
      "title": "Tillerby MR-7 Handheld Reader: Short Handbook",
      "subtitle": "Supplied with hired units",
      "categoryLabel": "MAKER’S HANDBOOK",
      "date": "10 Jan 2026",
      "author": "Tillerby product support",
      "docControl": {
        "versionPin": {
          "pinId": "d22-p01",
          "contextLabel": "Reader handbook · Edition",
          "text": "Edition 4, January 2026"
        },
        "ownerPin": {
          "pinId": "d22-p02",
          "contextLabel": "Reader handbook · Maker",
          "text": "Tillerby Handhelds Ltd. For help, ring the number on the battery door."
        },
        "reviewCyclePin": {
          "pinId": "d22-p03",
          "contextLabel": "Reader handbook · Applies to",
          "text": "MR-7, all serial numbers, with any payment or ticket app"
        },
        "classificationPin": {
          "pinId": "d22-p04",
          "contextLabel": "Reader handbook · Languages",
          "text": "English. A drawing of a hand is provided for everyone else."
        }
      },
      "sections": [
        {
          "number": "6.",
          "heading": "Everyday use (page 7)",
          "clauses": [
            {
              "pinId": "d22-p05",
              "contextLabel": "Reader handbook · Section 6.1",
              "text": "6.1 One full charge lasts about 14 hours. Cold hands do not affect the reader. Cold readers do."
            },
            {
              "pinId": "d22-p06",
              "contextLabel": "Reader handbook · Section 6.2",
              "text": "6.2 Hold the band flat on the circle until the light turns blue. Shaking it does not help."
            }
          ]
        },
        {
          "number": "7.",
          "heading": "Working without a network (page 9)",
          "clauses": [
            {
              "pinId": "d22-p07",
              "contextLabel": "Reader handbook · Section 7.1",
              "text": "7.1 The reader keeps taking taps when it cannot reach the network and sends them when it reconnects."
            },
            {
              "pinId": "d22-p08",
              "contextLabel": "Reader handbook · Section 7.2",
              "text": "7.2 The store holds 400 taps. When it is full, each new tap is written over the oldest one."
            },
            {
              "pinId": "d22-p09",
              "contextLabel": "Reader handbook · Section 7.3",
              "text": "7.3 The screen shows a small grey “F” when the store is full. The reader does not beep."
            }
          ]
        },
        {
          "number": "8.",
          "heading": "Weather (page 11)",
          "clauses": [
            {
              "pinId": "d22-p10",
              "contextLabel": "Reader handbook · Section 8.1",
              "text": "8.1 Safe in heavy rain. Not safe in a pint."
            },
            {
              "pinId": "d22-p11",
              "contextLabel": "Reader handbook · Section 8.2",
              "text": "8.2 Mud should be removed with a cloth."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d22-p12",
          "contextLabel": "Reader handbook · Change in edition four",
          "text": "Edition 4: section 8.1 reworded after customer feedback."
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "notes",
      "code": "DESK-23",
      "title": "Lost Children Desk: Plan for 2026",
      "subtitle": "Notes from the volunteers’ evening",
      "categoryLabel": "VOLUNTEER NOTES",
      "date": "12 Jun 2026",
      "author": "Pru Winterflood",
      "meetingLocation": "Pru’s conservatory",
      "attendeesPin": {
        "pinId": "d23-p01",
        "contextLabel": "Lost children · Volunteers",
        "text": "Pru, Dilwyn, both Karens, Farouk with the biscuits. Jasper from Thrumgate for twenty minutes."
      },
      "agendaItems": [
        {
          "heading": "How it has always worked",
          "entries": [
            {
              "pinId": "d23-p02",
              "contextLabel": "Lost children · Calm corner",
              "text": "Child comes in, or a steward brings one. Squash, crayons, no fuss. We never read a child’s name over the loudspeaker."
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "Lost children · Password",
              "text": "Each parent picks a password when they arrive. No password, no child. In nine years nobody has got past Karen."
            }
          ]
        },
        {
          "heading": "New this year",
          "entries": [
            {
              "pinId": "d23-p04",
              "contextLabel": "Lost children · Lanyards",
              "text": "Little Clatterers lanyards are free for anyone aged 15 or under. Parents order them in the Thrum app and upload a clear photo of the child, facing forward, no hats. 1,812 ordered so far, which is marvellous."
            },
            {
              "pinId": "d23-p05",
              "contextLabel": "Lost children · Lanyard numbers",
              "text": "Each lanyard has a number starting LC. It is card and string. Farouk held one up to the light. No chip."
            },
            {
              "pinId": "d23-p06",
              "contextLabel": "Lost children · Desk screen",
              "text": "Jasper is lending us a screen, marked W1. We type the LC number and it says where the child was last seen, and when. Nobody quite followed how. Both Karens clapped."
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "Lost children · Parents’ form",
              "text": "The app says the photo “helps our team to recognise your child”. Dilwyn wondered whether it should say more. Jasper said it is only a photo."
            }
          ]
        },
        {
          "heading": "Biscuits",
          "entries": [
            {
              "pinId": "d23-p08",
              "contextLabel": "Lost children · Biscuits",
              "text": "Farouk to bring the same ones. No experiments."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d23-p09",
          "contextLabel": "Lost children · Action for Hester",
          "text": "Hester wants to see this page for her data protection impact assessment. That one covers grown-ups who use the camera lanes. Send when typed."
        },
        {
          "pinId": "d23-p10",
          "contextLabel": "Lost children · Action for crayons",
          "text": "New crayons. The purple is finished again."
        }
      ]
    },
    {
      "id": "doc-24",
      "kind": "email",
      "code": "BAR-24",
      "title": "The Pickled Heron Would Like a Word",
      "subtitle": "Emails about Friday night at Fennmoor",
      "categoryLabel": "EMAIL THREAD",
      "date": "03 Jun 2026",
      "author": "Folasade Trimby",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Folasade Trimby <bar@pickledheron.example>",
          "to": "Colin Utterby <c.utterby@thrumgate.example>",
          "sentAt": "Wed 27 May 2026, 08:15",
          "subject": "Friday 22 May, readers TG-131 and TG-132",
          "headerPin": {
            "pinId": "d24-p01",
            "contextLabel": "Cider bus · First mail, header",
            "text": "Folasade Trimby to Colin Utterby, Wed 27 May 2026, 08:15. Subject: Friday 22 May, readers TG-131 and TG-132"
          },
          "bodyParagraphs": [
            {
              "pinId": "d24-p02",
              "contextLabel": "Cider bus · First mail, cups",
              "text": "Colin. While your network was down on Friday, my bus sold cider and nothing else. Every cider is £6, one tap, one cup. I know how many I sold because I count cups, and cups do not have opinions."
            },
            {
              "pinId": "d24-p03",
              "contextLabel": "Cider bus · First mail, payment",
              "text": "Your sheet for the same hours gives me £4,800. Please send the rest."
            }
          ],
          "signature": "Folasade, The Pickled Heron. We bite."
        },
        {
          "messageId": "m-02",
          "from": "Colin Utterby <c.utterby@thrumgate.example>",
          "to": "Folasade Trimby <bar@pickledheron.example>",
          "sentAt": "Thu 28 May 2026, 16:50",
          "subject": "Re: Friday 22 May, readers TG-131 and TG-132",
          "headerPin": {
            "pinId": "d24-p04",
            "contextLabel": "Cider bus · Second mail, header",
            "text": "Colin Utterby to Folasade Trimby, Thu 28 May 2026, 16:50. Subject: Re: Friday 22 May, readers TG-131 and TG-132"
          },
          "bodyParagraphs": [
            {
              "pinId": "d24-p05",
              "contextLabel": "Cider bus · Second mail, position",
              "text": "Hi Folasade, the readers are the record. We see 400 sales on each. In our experience busy staff often count sleeves twice, and some cups may have been used for water."
            }
          ],
          "signature": "Colin Utterby, Head of Finance"
        },
        {
          "messageId": "m-03",
          "from": "Folasade Trimby <bar@pickledheron.example>",
          "to": "Colin Utterby <c.utterby@thrumgate.example>",
          "sentAt": "Wed 3 June 2026, 07:58",
          "subject": "Re: Re: Friday 22 May, readers TG-131 and TG-132",
          "headerPin": {
            "pinId": "d24-p06",
            "contextLabel": "Cider bus · Third mail, header",
            "text": "Folasade Trimby to Colin Utterby, Wed 3 June 2026, 07:58. Subject: Re: Re: Friday 22 May, readers TG-131 and TG-132"
          },
          "bodyParagraphs": [
            {
              "pinId": "d24-p07",
              "contextLabel": "Cider bus · Third mail, reply",
              "text": "Four hundred on one and four hundred on the other. On the nose. Two girls who have never agreed on anything. Look at that number again, Colin, and then talk to me about water."
            },
            {
              "pinId": "d24-p08",
              "contextLabel": "Cider bus · Third mail, next festival",
              "text": "I also run the bars at Clatterfield, so I shall see you in July."
            }
          ],
          "signature": "Folasade"
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-10",
      "title": "Saturday night system log",
      "providerName": "Thrumgate, Van 1",
      "description": "Three hours of main stage and gateway events from Fennmoor.",
      "slotCost": 2
    },
    {
      "id": "req-02",
      "documentId": "doc-11",
      "title": "Control room radio log",
      "providerName": "Fennmoor organiser",
      "description": "The evening page for Saturday 23 May, typed up from pencil.",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-12",
      "title": "Wash-up meeting notes",
      "providerName": "Fennmoor organiser",
      "description": "Toilets, queues, money and a dog, eleven days after the event.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-13",
      "title": "Wristband reconciliation",
      "providerName": "Thrumgate, Telford",
      "description": "One page of totals for the Fennmoor weekend.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-14",
      "title": "Customer account statement",
      "providerName": "Thrumgate, Telford",
      "description": "Entries from 21 May to 12 June 2026.",
      "slotCost": 2
    },
    {
      "id": "req-06",
      "documentId": "doc-15",
      "title": "Count zone settings",
      "providerName": "Thrumgate, Van 1",
      "description": "The set-up page for each area of our site, printed out.",
      "slotCost": 2
    },
    {
      "id": "req-07",
      "documentId": "doc-16",
      "title": "Safety officer’s site walk",
      "providerName": "Maureen Tolputt",
      "description": "A page from the blue book for Tuesday 16 June.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-17",
      "title": "Barn dance system log",
      "providerName": "Thrumgate, Van 1",
      "description": "Gate, bar and camera events from the village trial on our farm.",
      "slotCost": 2
    },
    {
      "id": "req-09",
      "documentId": "doc-18",
      "title": "Van and kit planner",
      "providerName": "Thrumgate, Van 1",
      "description": "Field jobs for June and July.",
      "slotCost": 2
    },
    {
      "id": "req-10",
      "documentId": "doc-19",
      "title": "Emails from Van 1",
      "providerName": "Thrumgate, Van 1",
      "description": "Two weeks of messages between the field crew and the office.",
      "slotCost": 2
    },
    {
      "id": "req-11",
      "documentId": "doc-20",
      "title": "Company register extract",
      "providerName": "Companies register",
      "description": "Officers and shareholders of Thrumgate Ltd.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-21",
      "title": "Farm lease correspondence",
      "providerName": "Gethin Marchbold",
      "description": "Two emails the landlord’s daughter printed for him.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-22",
      "title": "Reader handbook",
      "providerName": "Tillerby Handhelds Ltd",
      "description": "Three sections of the maker’s short guide to the MR-7.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-23",
      "title": "Lost children desk plan",
      "providerName": "Pru Winterflood",
      "description": "Notes from the volunteers’ evening on 12 June.",
      "slotCost": 1
    },
    {
      "id": "req-15",
      "documentId": "doc-24",
      "title": "Cider bus emails",
      "providerName": "The Pickled Heron",
      "description": "A trader and a finance office discuss a Friday night.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Lorcan Rudgwick",
      "role": "Creative Director",
      "organisation": "Clatterfield Festival Ltd",
      "location": "A deckchair behind the Barn",
      "tileAccent": "amber",
      "portraitVariant": 1,
      "slotCost": 1,
      "bio": "Books the bands, sells the tickets, owes the moon people a deposit. Everyone likes him, including the bank, up to a point.",
      "openingLine": "Sit, sit. Not that one, it folds. Ask me anything except the bar budget.",
      "defaultPinReaction": "That is a Hester thing. If it has a paragraph number, it is a Hester thing.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Are you planning to sell any more tickets?",
          "response": "Nine hundred Saturdays, on Tuesday morning. Jasper’s counter says there is room for 1,480, so I am being careful, for me. We need it. I have remortgaged a flat I share with a drummer.",
          "responsePinId": "p01-qp01",
          "responseContextLabel": "Rudgwick · Spare tickets"
        },
        {
          "id": "p01-q02",
          "prompt": "Why did you sign the letter of intent?",
          "response": "Because last year people queued two hours in the rain for a paper ticket and one of them was a journalist. Thrum is the first thing in fourteen years that made the bank smile. The lunch was incidental.",
          "responsePinId": "p01-qp02",
          "responseContextLabel": "Rudgwick · Letter of intent"
        },
        {
          "id": "p01-q03",
          "prompt": "What worries you about Thrumgate?",
          "response": "Honestly? That Maureen does not like them. She was right about the wind in 2019, and the hog roast. I try not to think about it.",
          "responsePinId": "p01-qp03",
          "responseContextLabel": "Rudgwick · Weak point"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d07-p24",
            "d07-p01",
            "d07-p20",
            "d07-p28",
            "d07-p32",
            "d07-p36",
            "d07-p23",
            "d07-p27",
            "d07-p31",
            "d07-p35",
            "d07-p19",
            "d05-p06"
          ],
          "reaction": "Jasper only used the top four rows. He said the rest are staff and babies. I assumed the licence was about customers. Is it not about customers?",
          "reactionPinId": "p01-rp01",
          "reactionContextLabel": "Rudgwick · Shown the ledger"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d21-p02",
            "d21-p03",
            "d21-p04"
          ],
          "reaction": "Bigtop Meadows? They bought two of my friends’ festivals. One is now a car park with a DJ. How would she know what our lot have loaded? I do not know what our lot have loaded.",
          "reactionPinId": "p01-rp02",
          "reactionContextLabel": "Rudgwick · Shown the farm offer"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Maureen Tolputt",
      "role": "Event Safety Officer",
      "organisation": "Clatterfield Festival Ltd",
      "location": "Event control, a caravan",
      "tileAccent": "mint",
      "portraitVariant": 4,
      "slotCost": 2,
      "bio": "Thirty-one years of muddy fields. Has stopped four shows and been thanked for none of them. Carries a tape measure the way others carry a phone.",
      "openingLine": "You will want tea. It is not a question. Now, what have they told you?",
      "defaultPinReaction": "Not my department, and I have learned to be glad when something is not.",
      "questions": [
        {
          "id": "p02-q01",
          "prompt": "How many people can stand in the Bowl this year?",
          "response": "Six thousand. The bottom third is under water, the fence has come up the hill, and the long bar and the wheelchair platform are now inside it. It is 60 metres by 50, what is left. I have told Lorcan. I have not been asked by anyone with a screen.",
          "responsePinId": "p02-qp01",
          "responseContextLabel": "Tolputt · Bowl limit"
        },
        {
          "id": "p02-q02",
          "prompt": "How do you count people against the licence?",
          "response": "Everybody with a pulse. Last year I had stewards with clickers on every gate, crew gate too, and I added it up myself each hour. This year I am told the machine does it. I have asked what the machine thinks a crew member is.",
          "responsePinId": "p02-qp02",
          "responseContextLabel": "Tolputt · Site numbers"
        },
        {
          "id": "p02-q03",
          "prompt": "Could you run the gates without Thrum?",
          "response": "Slowly. The bands have numbers printed on them. Give me a list on paper, forty stewards and a dry morning and I will get them in by teatime. I have 60 clickers and people who know how to use them. I would rather have the readers on the gate, mind. Queues hurt people too.",
          "responsePinId": "p02-qp03",
          "responseContextLabel": "Tolputt · Working without Thrum"
        }
      ],
      "pinReactions": [
        {
          "id": "p02-r01",
          "triggerPinIds": [
            "d15-p03",
            "d15-p04",
            "d15-p01",
            "d15-p05"
          ],
          "reaction": "Ninety-six by seventy-five. That is April. There is a duck living in part of that. So when does their screen go amber? Work it out. Then ask yourself how many tickets we have sold.",
          "reactionPinId": "p02-rp01",
          "reactionContextLabel": "Tolputt · Shown the zone settings"
        },
        {
          "id": "p02-r02",
          "triggerPinIds": [
            "d08-p05",
            "d08-p06",
            "d08-p03"
          ],
          "reaction": "I read that. Twice. I was not there, Cormac was. I will say this much, a control room that sat on its hands for most of an hour would have been in the papers.",
          "reactionPinId": "p02-rp02",
          "reactionContextLabel": "Tolputt · Shown the success story"
        },
        {
          "id": "p02-r03",
          "triggerPinIds": [
            "d17-p13",
            "d17-p14",
            "d17-p15"
          ],
          "reaction": "Nineteen times in the small hours, on the P4 post? That will be Gerald. He has better access than I do.",
          "reactionPinId": "p02-rp03",
          "reactionContextLabel": "Tolputt · Shown the night taps"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Gethin Marchbold",
      "role": "Farmer and Landlord",
      "organisation": "Goosebourne Farm",
      "location": "Top gate, leaning",
      "tileAccent": "white",
      "portraitVariant": 2,
      "slotCost": 1,
      "bio": "Third generation on the farm. Uses about nine words an hour and all of them are load-bearing.",
      "openingLine": "Morning. Mind the dog. She’s all right. Mind her, though.",
      "defaultPinReaction": "Couldn’t tell you.",
      "questions": [
        {
          "id": "p03-q01",
          "prompt": "Is the festival staying on your land after this year?",
          "response": "There’s an offer in. Woman from Bristol, good boots. Verena, she said. Knew what folk had put on their wristbands, to the penny. That’s more than Hester’s ever told me. Haven’t signed.",
          "responsePinId": "p03-qp01",
          "responseContextLabel": "Marchbold · After this year"
        },
        {
          "id": "p03-q02",
          "prompt": "What happened at the paddock gate on the night of the barn dance?",
          "response": "Gerald. Band round his neck. He has a scratch on that post most nights. Gate was padlocked, I did it meself.",
          "responsePinId": "p03-qp02",
          "responseContextLabel": "Marchbold · The goat"
        },
        {
          "id": "p03-q03",
          "prompt": "How do you get on with the Rudgwicks?",
          "response": "Hester pays on the first. Lorcan pays with stories. The old man fixed my baler in ’98.",
          "responsePinId": "p03-qp03",
          "responseContextLabel": "Marchbold · The family"
        }
      ],
      "pinReactions": [
        {
          "id": "p03-r01",
          "triggerPinIds": [
            "d20-p04",
            "d20-p03",
            "d20-p06"
          ],
          "reaction": "Aye, that’s her. That’s who sat in my kitchen about the lease. What’s she doing on there?",
          "reactionPinId": "p03-rp01",
          "reactionContextLabel": "Marchbold · Shown the company extract"
        },
        {
          "id": "p03-r02",
          "triggerPinIds": [
            "d08-p06",
            "d08-p05"
          ],
          "reaction": "Fifty-three minutes. I’ve had cows calve in less.",
          "reactionPinId": "p03-rp02",
          "reactionContextLabel": "Marchbold · Shown the leaflet"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Folasade Trimby",
      "role": "Bars Manager",
      "organisation": "The Pickled Heron",
      "location": "Food Row, up a ladder",
      "tileAccent": "coral",
      "portraitVariant": 5,
      "slotCost": 2,
      "bio": "Runs the bars at Clatterfield and a cider bus everywhere else. Has never once been wrong about stock, and mentions it.",
      "openingLine": "You are the one asking questions. Good. Hold this bracket.",
      "defaultPinReaction": "I sell drinks, my love. Show me something with a price on it.",
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "What went wrong at your bar at Fennmoor?",
          "response": "Three hours and a quarter with no network, two readers, a queue to the horizon. I opened with 1,500 cups and closed with 374. They paid me for 800 ciders and told me my girls cannot count. There was a small grey F on both screens. I thought it was for Friday.",
          "responsePinId": "p04-qp01",
          "responseContextLabel": "Trimby · Friday at Fennmoor"
        },
        {
          "id": "p04-q02",
          "prompt": "When were the Fennmoor traders paid?",
          "response": "Sixty thousand of it on 29 May, and the rest on 10 June, nine days late. The hog roast man had to borrow for his July stock. Colin told me on the phone that they were waiting on top-ups. I asked whose. He said he would have to call me back, and he has not.",
          "responsePinId": "p04-qp02",
          "responseContextLabel": "Trimby · Getting paid"
        },
        {
          "id": "p04-q03",
          "prompt": "Could the bars run without the wristbands?",
          "response": "I have thirty card terminals on hold with the bank until Thursday 25 June. Slower, yes. But the money lands in an account I have met.",
          "responsePinId": "p04-qp03",
          "responseContextLabel": "Trimby · Cards instead"
        }
      ],
      "pinReactions": [
        {
          "id": "p04-r01",
          "triggerPinIds": [
            "d22-p08",
            "d22-p09",
            "d22-p07"
          ],
          "reaction": "Four hundred. Four hundred! And two of them is eight hundred. Give me that page. No, give me two copies.",
          "reactionPinId": "p04-rp01",
          "reactionContextLabel": "Trimby · Shown the handbook page"
        },
        {
          "id": "p04-r02",
          "triggerPinIds": [
            "d14-p45",
            "d14-p42",
            "d14-p39",
            "d14-p34",
            "d14-p43",
            "d14-p20",
            "d14-p46"
          ],
          "reaction": "Tenth of June, there is my money. And right above it, look what came in. That is Clatterfield. Those are people I am going to be serving.",
          "reactionPinId": "p04-rp02",
          "reactionContextLabel": "Trimby · Shown the bank statement"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Cormac Dziedzic",
      "role": "Stage Crew Chief",
      "organisation": "Freelance",
      "location": "Under the main stage",
      "tileAccent": "ultraviolet",
      "portraitVariant": 6,
      "slotCost": 2,
      "bio": "Built his first stage out of pallets. Was stage manager at Fennmoor in May. Hates being called a hero and hates being called late even more.",
      "openingLine": "Watch your head. No, the other thing. There. What do you need?",
      "defaultPinReaction": "Never seen it before. If it has not fallen on me I probably do not know it.",
      "questions": [
        {
          "id": "p05-q01",
          "prompt": "What happened at the main stage at Fennmoor?",
          "response": "It went tight about nine. I could see hands going up in the wrong rhythm. I stopped it at fourteen minutes past and we sorted it out with water and manners. The Thrum lad came on the radio while I was coiling the hose. Lovely lad. Asked if anything was up.",
          "responsePinId": "p05-qp01",
          "responseContextLabel": "Dziedzic · Fennmoor Saturday"
        },
        {
          "id": "p05-q02",
          "prompt": "What changed in the Bowl after you drew the plan?",
          "response": "The bottom third is a pond. So the fence came up the hill, and then the bar had to come inside the fence, and then the wheelchair platform. I drew it in April, when it was all grass. I held the tape for Maureen on Tuesday. She has the figure.",
          "responsePinId": "p05-qp02",
          "responseContextLabel": "Dziedzic · Moving the fence"
        },
        {
          "id": "p05-q03",
          "prompt": "Who has all-areas band number 7?",
          "response": "Ah. It was on my desk at the barn dance and then it was on Gerald. I am not proud. He looked so official.",
          "responsePinId": "p05-qp03",
          "responseContextLabel": "Dziedzic · The spare band"
        }
      ],
      "pinReactions": [
        {
          "id": "p05-r01",
          "triggerPinIds": [
            "d10-p08",
            "d10-p01",
            "d10-p04",
            "d10-p09"
          ],
          "reaction": "That Z means London winter time, does it not? We had a printer on tour that did that. The power dip is the giveaway. I had five past eight for that on my own watch.",
          "reactionPinId": "p05-rp01",
          "reactionContextLabel": "Dziedzic · Shown the Fennmoor log"
        },
        {
          "id": "p05-r02",
          "triggerPinIds": [
            "d08-p05",
            "d08-p06",
            "d08-p03"
          ],
          "reaction": "Fifty-three minutes? So I stood there for fifty-three minutes with an alarm going? If that were true I would hand in my boots. Ask what clock they used.",
          "reactionPinId": "p05-rp02",
          "reactionContextLabel": "Dziedzic · Shown the headline claim"
        },
        {
          "id": "p05-r03",
          "triggerPinIds": [
            "d15-p03",
            "d15-p04",
            "d15-p01"
          ],
          "reaction": "Those are my April sizes. I gave them to Dez over the phone. It came out at sixty by fifty on Tuesday. Nobody has rung me since April.",
          "reactionPinId": "p05-rp03",
          "reactionContextLabel": "Dziedzic · Shown the Bowl entry"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Pru Winterflood",
      "role": "Lost Children Desk Lead",
      "organisation": "Volunteer",
      "location": "The welfare tent",
      "tileAccent": "white",
      "portraitVariant": 3,
      "slotCost": 1,
      "bio": "Ran a primary school for twenty-two years. Can silence a field by lowering her voice.",
      "openingLine": "Come in, dear. Shoes are fine. Would you like a crayon to hold while we talk?",
      "defaultPinReaction": "I am afraid that means nothing to me, but you explained it nicely.",
      "questions": [
        {
          "id": "p06-q01",
          "prompt": "How will the new screen find a lost child?",
          "response": "We type in the number from the lanyard, dear, and it tells us where the child last was. We tried it at the barn dance with Dilwyn’s granddaughter and it had her by the bar in no time. She had left her lanyard at home on the piano. Her mother had thought the photo was for a noticeboard.",
          "responsePinId": "p06-qp01",
          "responseContextLabel": "Winterflood · The desk screen"
        },
        {
          "id": "p06-q02",
          "prompt": "What are parents told about the photo?",
          "response": "That it helps us recognise their child. I did wonder about that wording. When I was a head I needed a signature before a child’s picture went anywhere. I have not seen one for this.",
          "responsePinId": "p06-qp02",
          "responseContextLabel": "Winterflood · Asking parents"
        },
        {
          "id": "p06-q03",
          "prompt": "Could the desk work without the screen?",
          "response": "It has for nine years. Password, squash, Karen. We reunited 31 children last summer and the longest wait was eighteen minutes.",
          "responsePinId": "p06-qp03",
          "responseContextLabel": "Winterflood · Without the screen"
        }
      ],
      "pinReactions": [
        {
          "id": "p06-r01",
          "triggerPinIds": [
            "d17-p03",
            "d17-p11"
          ],
          "reaction": "LC is one of ours. Oh. So they are all in together, the grown-ups for the gate and my little ones. Nobody said that. I shall be writing to Hester tonight.",
          "reactionPinId": "p06-rp01",
          "reactionContextLabel": "Winterflood · Shown the gallery build"
        },
        {
          "id": "p06-r02",
          "triggerPinIds": [
            "d02-p21",
            "d02-p20"
          ],
          "reaction": "Eighteen or over? Then somebody has been telling two stories, dear, and I have taught enough seven-year-olds to know the look.",
          "reactionPinId": "p06-rp02",
          "reactionContextLabel": "Winterflood · Shown the adults-only answer"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Jasper Kilvingham",
      "role": "Chief Executive and Co-founder",
      "organisation": "Thrumgate Ltd",
      "location": "Foundry Yard, Telford, or on the phone in a car park",
      "tileAccent": "amber",
      "portraitVariant": 1,
      "slotCost": 2,
      "bio": "Sells well because he believes every word while he is saying it. Started Thrumgate after losing a wallet in a tent.",
      "openingLine": "Finally! I love a deep dive. Shall we do this walking? I think better walking.",
      "defaultPinReaction": "Great question. Colin or Anneke will have the detail. What I can tell you is the vision.",
      "questions": [
        {
          "id": "p07-q01",
          "prompt": "What does Quernstone want from Thrumgate?",
          "response": "Growth, same as us. Verena joined the board in March and she is brilliant. Terrific instincts about sites. She sees the numbers every week, event by event, and leaves us to it.",
          "responsePinId": "p07-qp01",
          "responseContextLabel": "Kilvingham · The investor"
        },
        {
          "id": "p07-q02",
          "prompt": "How many of your people will be at Clatterfield?",
          "response": "It is a six-person plan. It is a flexible six-person plan. Skerrow came in late and it is a very big air show, so there may be some sharing. Anneke has the detail.",
          "responsePinId": "p07-qp02",
          "responseContextLabel": "Kilvingham · Crew in July"
        },
        {
          "id": "p07-q03",
          "prompt": "What happens to customers if we say no?",
          "response": "Bands stop working at midnight, technically. But we would never want that. I would rather fix a thing than lose a friend. Put it in the contract and I will sign it. I mean that.",
          "responsePinId": "p07-qp03",
          "responseContextLabel": "Kilvingham · If you lost us"
        }
      ],
      "pinReactions": [
        {
          "id": "p07-r01",
          "triggerPinIds": [
            "d14-p20",
            "d14-p18",
            "d14-p51",
            "d14-p45",
            "d14-p46"
          ],
          "reaction": "OK. So. That was wages, and the Tillerby hire, and it was meant to go back in a week. Then Skerrow paid late. It is a timing thing. Skerrow’s deposit is 330,000 and it lands on Wednesday 24 June. The moment it lands, everything is whole again.",
          "reactionPinId": "p07-rp01",
          "reactionContextLabel": "Kilvingham · Shown the bank transfer"
        },
        {
          "id": "p07-r02",
          "triggerPinIds": [
            "d23-p06",
            "d23-p04",
            "d17-p11",
            "d17-p03"
          ],
          "reaction": "That is a gift! We do not charge for that. It is the same engine, so it was half a day’s work. I suppose it is faces, if you want to be strict. I can switch it off from my phone.",
          "reactionPinId": "p07-rp02",
          "reactionContextLabel": "Kilvingham · Shown the lost children screen"
        },
        {
          "id": "p07-r03",
          "triggerPinIds": [
            "d21-p02",
            "d21-p03",
            "d20-p04"
          ],
          "reaction": "Verena has a few companies. I did not know about a farm. I did not. Can I ring you back?",
          "reactionPinId": "p07-rp03",
          "reactionContextLabel": "Kilvingham · Shown the farm email",
          "early": {
            "questionId": "p07-q01",
            "reaction": "Festivals are a small world. Everybody has looked at everybody’s fields, and everybody turns up on somebody’s paperwork. I would not build much on one page. Can we talk about the gate? I love the gate.",
            "reactionPinId": "p07-rp04",
            "reactionContextLabel": "Kilvingham · Shown farm and company papers"
          }
        }
      ]
    },
    {
      "id": "person-08",
      "name": "Anneke Voskamp",
      "role": "Senior Field Engineer",
      "organisation": "Thrumgate Ltd",
      "location": "Van 1, by the hedge",
      "tileAccent": "mint",
      "portraitVariant": 4,
      "slotCost": 2,
      "bio": "Has lived in the van for two seasons. Keeps the planner, the spares and, on most days, the company’s promises.",
      "openingLine": "You can sit on the battery box. Please do not touch the red one. Tea is powdered milk, I am sorry.",
      "defaultPinReaction": "That is an office thing. I only see what comes in a flight case.",
      "questions": [
        {
          "id": "p08-q01",
          "prompt": "What did you test at the barn dance?",
          "response": "I pulled the fibre and the gate went to 4G in six seconds. I blocked a lost band and it was refused at the bar about a minute later. Those two I would sign my name to. The rest I would want more people.",
          "responsePinId": "p08-qp01",
          "responseContextLabel": "Voskamp · The trial run"
        },
        {
          "id": "p08-q02",
          "prompt": "Who was on the watch list at the barn dance?",
          "response": "It was a test list. The six of us, thirty stock photos and a scarecrow, to see if the alert screen worked. It deleted itself on the Sunday morning. We have never had a list from the police. I would leave.",
          "responsePinId": "p08-qp02",
          "responseContextLabel": "Voskamp · Test faces"
        },
        {
          "id": "p08-q03",
          "prompt": "How well does Count work on a busy night?",
          "response": "With a clear link, well. When everybody films the headline act, the pictures wait in a queue and the colour is about something that happened before. I would use it as a second pair of eyes. I would not use it as the first.",
          "responsePinId": "p08-qp03",
          "responseContextLabel": "Voskamp · Count in practice"
        }
      ],
      "pinReactions": [
        {
          "id": "p08-r01",
          "triggerPinIds": [
            "d02-p42",
            "d02-p43",
            "d06-p07"
          ],
          "reaction": "I have not seen this page. Six? For Clatterfield I have Dez, two bunks and the readers in that rack. The other vans go north on the Wednesday. I have asked Jasper about it every morning this week and he has not answered.",
          "reactionPinId": "p08-rp01",
          "reactionContextLabel": "Voskamp · Shown the crew promise"
        },
        {
          "id": "p08-r02",
          "triggerPinIds": [
            "d02-p12",
            "d24-p02",
            "d24-p05",
            "d24-p07",
            "d24-p03",
            "d22-p08"
          ],
          "reaction": "No sale is lost, up to four hundred on each reader. After that it eats its own tail. We learned this in June from the maker. The cider lady is right and I told Colin so.",
          "reactionPinId": "p08-rp02",
          "reactionContextLabel": "Voskamp · Shown the offline answer"
        },
        {
          "id": "p08-r03",
          "triggerPinIds": [
            "d08-p05",
            "d08-p06",
            "d08-p03"
          ],
          "reaction": "Dez sent him the log on the Monday. Everything we log is in Z time. Nobody asked us about it afterwards.",
          "reactionPinId": "p08-rp03",
          "reactionContextLabel": "Voskamp · Shown the success page"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says its outside investor is passive and has no interest in festivals."
      },
      {
        "id": "c-02",
        "text": "The supplier says each event’s customer money is kept apart until that event opens."
      },
      {
        "id": "c-03",
        "text": "The supplier says its commission is 4% of what customers spend at the event."
      },
      {
        "id": "c-04",
        "text": "The supplier says unspent money is refunded or goes to the charity the customer chose."
      },
      {
        "id": "c-05",
        "text": "The supplier says no sale is lost while readers are offline, however long it lasts."
      },
      {
        "id": "c-06",
        "text": "The supplier says a wristband cannot be copied."
      },
      {
        "id": "c-07",
        "text": "The supplier says a lost wristband is blocked across the site within two minutes."
      },
      {
        "id": "c-08",
        "text": "The supplier says card numbers never reach its readers or servers."
      },
      {
        "id": "c-09",
        "text": "The supplier says Glance only holds the faces of adults who asked to use it."
      },
      {
        "id": "c-10",
        "text": "The supplier says people who refuse the face camera get lanes that are just as good."
      },
      {
        "id": "c-11",
        "text": "The supplier says faces are not checked against any police or security list."
      },
      {
        "id": "c-12",
        "text": "The supplier says face templates are deleted within 48 hours of the event ending."
      },
      {
        "id": "c-13",
        "text": "The supplier says Count is set up from the current plan of the site."
      },
      {
        "id": "c-14",
        "text": "The supplier says Count gave a 53-minute warning before a show was stopped."
      },
      {
        "id": "c-15",
        "text": "The supplier says the safety team and its own cabin see the same crowd screen."
      },
      {
        "id": "c-16",
        "text": "The supplier says its gate counter keeps everyone on site within the licensed limit."
      },
      {
        "id": "c-17",
        "text": "The supplier says the gate moves to 4G within ten seconds if the fibre is cut."
      },
      {
        "id": "c-18",
        "text": "The supplier says six engineers and 48 readers will be on site for the whole event."
      },
      {
        "id": "c-19",
        "text": "The supplier says its readers run for 14 hours on one charge."
      },
      {
        "id": "c-20",
        "text": "The supplier says it holds £10 million of public liability cover."
      },
      {
        "id": "c-21",
        "text": "The supplier says it is only a processor and the festival is the data controller."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Someone close to the investor has a business interest in where the festival takes place."
      },
      {
        "id": "e-02",
        "text": "The investor only receives yearly accounts and has no seat on the supplier’s board."
      },
      {
        "id": "e-03",
        "text": "Money that this festival’s customers loaded has already been spent on something else."
      },
      {
        "id": "e-04",
        "text": "The customer account still holds all the money that this festival’s customers have loaded."
      },
      {
        "id": "e-05",
        "text": "The supplier kept £14,312 that customers at the earlier event had left on their bands."
      },
      {
        "id": "e-06",
        "text": "Card details of festival customers were stored on readers and sent to the bars."
      },
      {
        "id": "e-07",
        "text": "Readers can lose sales in a long outage, and a trader was left short of money as a result."
      },
      {
        "id": "e-08",
        "text": "Bar staff counted cups twice, so the trader’s claim for missing sales was too high."
      },
      {
        "id": "e-09",
        "text": "A copied all-areas band was used to open the paddock gate many times in one night."
      },
      {
        "id": "e-10",
        "text": "A band reported lost could still be used to buy drinks for the rest of the evening."
      },
      {
        "id": "e-11",
        "text": "The face gallery holds many more people than the adults who agreed to be included in it."
      },
      {
        "id": "e-12",
        "text": "Adults joined the face gallery when they bought a ticket, as the box was ticked for them."
      },
      {
        "id": "e-13",
        "text": "The gates checked visitors against a list of wanted people that came from the police."
      },
      {
        "id": "e-14",
        "text": "Lanes without a camera are fewer and narrower, so people who refuse must wait longer."
      },
      {
        "id": "e-15",
        "text": "One of the entries that the crowd alarm depends on is out of date and was never changed."
      },
      {
        "id": "e-16",
        "text": "The crowd alarm uses the right sizes, but its colour limits differ from one area to another."
      },
      {
        "id": "e-17",
        "text": "Stage crew had already stopped the show by the time that the amber alert appeared."
      },
      {
        "id": "e-18",
        "text": "The control room saw the amber alert at once and waited almost an hour before acting."
      },
      {
        "id": "e-19",
        "text": "The gate total and the licence limit are not worked out from the same group of people."
      },
      {
        "id": "e-20",
        "text": "Public tickets alone already exceed the number of people that the licence allows."
      },
      {
        "id": "e-21",
        "text": "The gate stopped working when the fibre was pulled out during the barn dance trial."
      },
      {
        "id": "e-22",
        "text": "Part of the crew and kit promised to the festival is booked for another event that week."
      },
      {
        "id": "e-23",
        "text": "All six engineers are at the festival, but half of the readers are still in for repair."
      },
      {
        "id": "e-24",
        "text": "The supplier’s public liability cover ends before the festival opens its gates."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Someone outside the festival could use its own trading figures against it in a deal."
      },
      {
        "id": "m-02",
        "text": "The investor could sell the names and addresses of ticket holders to other promoters."
      },
      {
        "id": "m-03",
        "text": "Customers could find that money they loaded can be neither spent nor refunded."
      },
      {
        "id": "m-04",
        "text": "The festival’s charity could lose a donation that customers had meant it to have."
      },
      {
        "id": "m-05",
        "text": "Traders could lose the income from goods they have sold and be blamed for the gap."
      },
      {
        "id": "m-06",
        "text": "Customers could be charged twice for the same drink and have no way to prove it."
      },
      {
        "id": "m-07",
        "text": "Strangers could enter backstage areas with bands that look the same as real ones."
      },
      {
        "id": "m-08",
        "text": "Biometric data could be used without valid consent or a proper impact assessment."
      },
      {
        "id": "m-09",
        "text": "Customers could be matched to police records with no lawful basis for the check."
      },
      {
        "id": "m-10",
        "text": "People who refuse a face scan could be treated less fairly than those who accept."
      },
      {
        "id": "m-11",
        "text": "A crowd could become dangerously dense while the safety screen still shows green."
      },
      {
        "id": "m-12",
        "text": "Safety staff could wait for a warning that only arrives after people are being hurt."
      },
      {
        "id": "m-13",
        "text": "The site could go over its licensed number, which is an offence and strains the exits."
      },
      {
        "id": "m-14",
        "text": "The festival could refuse entry to people who hold valid tickets and must refund them."
      },
      {
        "id": "m-15",
        "text": "A fault could leave gates or bars without enough readers or anyone free to mend them."
      },
      {
        "id": "m-16",
        "text": "Queues at the gate could grow for hours each time the network connection drops."
      },
      {
        "id": "m-17",
        "text": "The festival could have to pay injury claims itself if the supplier has no cover."
      },
      {
        "id": "m-18",
        "text": "Bar staff could be exposed to fines for selling alcohol after the licensed hours."
      },
      {
        "id": "m-19",
        "text": "Thieves could take card numbers from a lost reader and use them somewhere else."
      },
      {
        "id": "m-20",
        "text": "Customers could be tracked around the site in order to sell advertising to them."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Each crowd area is measured again on foot and entered before gates open, and until then our stewards decide when a field is full."
    },
    {
      "id": "k-02",
      "text": "Every all-areas band is cancelled and issued again before gates open, and the paddock gate log is checked each morning."
    },
    {
      "id": "k-03",
      "text": "Every band counts towards the licence limit, crew and guests included, and the gate total is checked against the band ledger before gates open."
    },
    {
      "id": "k-04",
      "text": "Every child’s photo and face record is deleted from the camera system, with written proof, before gates open, and parents are told."
    },
    {
      "id": "k-05",
      "text": "Our customers’ top-ups sit in an account that the festival controls, proved by a bank statement, before one more wristband is loaded."
    },
    {
      "id": "k-06",
      "text": "The gates get a second backup line beside the 4G one, tested by pulling out the fibre before gates open."
    },
    {
      "id": "k-07",
      "text": "Thrumgate sends as many engineers and readers as it can, taking account of its other bookings that week."
    },
    {
      "id": "k-08",
      "text": "Thrumgate treats our figures as confidential, and shares them only with people who have a proper interest in them."
    }
  ],
  "encodedSolution": "dd1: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"
};
