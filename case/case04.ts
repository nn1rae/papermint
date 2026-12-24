import type { CaseDefinition } from '../src/engine/types';

export const CASE_04: CaseDefinition = {
  "id": "clatterfield-thrum-2026",
  "title": "Gates Open in a Fortnight",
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
      "isSitePlan": true,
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
      "defaultPinReaction": "I have nothing clever to say about that. If it has a paragraph number, Hester might.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-07"
        ],
        "reaction": "That is my ledger. It is the only tidy thing I own, so I shall leave it alone."
      },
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
      "defaultPinReaction": "Nothing to add, and I have learned to be glad when that is so.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-16"
        ],
        "reaction": "That is my walk. I wrote it down so that I would not have to say it twice."
      },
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
      "defaultPinReaction": "Nothing to say on that.",
      "ownWork": {
        "sourceOrPinIds": [
          "d21-p05",
          "d21-p06"
        ],
        "reaction": "I wrote that. Took me an evening."
      },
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
      "ownWork": {
        "sourceOrPinIds": [
          "d24-p01",
          "d24-p02",
          "d24-p03",
          "d24-p06",
          "d24-p07",
          "d24-p08"
        ],
        "reaction": "That is me, my love. I said it once and I meant it once."
      },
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
      "defaultPinReaction": "Nothing to add, me. If it has not fallen on me I try not to have a view.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03"
        ],
        "reaction": "I drew that. It is a drawing. That is all I have on it."
      },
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
      "defaultPinReaction": "I am afraid that I have nothing to add to that, but you explained it nicely.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-23"
        ],
        "reaction": "Oh, that is my plan. I have nothing to add, but it is nice to see it out."
      },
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
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "doc-06",
          "doc-08",
          "d19-p12",
          "d19-p13"
        ],
        "reaction": "You have read my work. I would not change a word. That is the vision."
      },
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
      "defaultPinReaction": "I have nothing to add. I am better with things that come in a flight case.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-17",
          "doc-18",
          "d19-p04",
          "d19-p05",
          "d19-p06",
          "d19-p09",
          "d19-p10",
          "d19-p11"
        ],
        "reaction": "Yes, that came from me. I have nothing to add."
      },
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
