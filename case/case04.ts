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
        "text": "Site CLF (Clatterfield). From 2026-06-13 16:00Z to 2026-06-14 06:00Z. Trial with 240 villagers, 4 readers, 3 cameras. Exported by avoskamp."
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
      "look": { "skin": 1, "hair": "waves", "tone": "brown", "top": "shirt", "colour": "violet", "beard": "goatee", "extra": "neckerchief" },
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
            "d05-p06",
            "d17-p10"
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
      "look": { "skin": 2, "hair": "bob", "tone": "grey", "top": "hivis", "colour": "orange", "hat": "hard", "lines": true },
      "slotCost": 2,
      "bio": "Thirty-one years of muddy fields. Has stopped four shows and been thanked for none of them. Carries a tape measure the way others carry a phone.",
      "openingLine": "You will want tea. It is not a question. Now, what have they told you?",
      "defaultPinReaction": "Nothing to add on that one. Do not take it as a blessing.",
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
      "look": { "skin": 2, "hair": "short", "tone": "grey", "top": "waistcoat", "colour": "brown", "hat": "flat", "beard": "full", "lines": true },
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
            "d20-p04"
          ],
          "reaction": "Aye, that’s her. That’s who sat in my kitchen about the lease. What’s she doing on there?",
          "reactionPinId": "p03-rp01",
          "reactionContextLabel": "Marchbold · Shown the company extract"
        },
        {
          "id": "p03-r02",
          "triggerPinIds": [
            "d08-p06",
            "d08-p05",
            "d08-p03"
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
      "look": { "skin": 6, "hair": "afro", "tone": "black", "top": "polo", "colour": "mustard", "extra": "earrings" },
      "slotCost": 2,
      "bio": "Runs the bars at Clatterfield and a cider bus everywhere else. Has never once been wrong about stock, and mentions it.",
      "openingLine": "You are the one asking questions. Good. Hold this bracket.",
      "defaultPinReaction": "I sell drinks, my love. I have nothing to say about that one.",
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
            "d19-p02"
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
      "look": { "skin": 1, "hair": "crop", "tone": "auburn", "top": "polo", "colour": "black", "hat": "cap", "beard": "full" },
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
      "look": { "skin": 1, "hair": "bun", "tone": "white", "top": "cardigan", "colour": "pink", "specs": "round", "lines": true },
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
      "look": { "skin": 2, "hair": "side", "tone": "brown", "top": "blazer", "colour": "blue" },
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
          "reaction": "OK. So. What we moved out in May was wages, and the Tillerby hire, and it was meant to go back in a week. Then Skerrow paid late. It is a timing thing. Skerrow’s deposit is 330,000 and it lands on Wednesday 24 June. The moment it lands, everything is whole again.",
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
      "look": { "skin": 1, "hair": "plait", "tone": "blond", "top": "overalls", "colour": "green" },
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
            "d22-p08",
            "d19-p02",
            "d22-p09",
            "d12-p07"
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
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G/jMHOFGkn+jWeBd9TbOMv8E3CWxQvtzolSQTEz/Ut/Di2jZYe0Xwkv3LIh11AbGQ6MZqUjZDtZrhk2kkRRHFgYu5mHoUeUWxlvnCOANvQLPEroo9GGxVpKXjyEJaFHX+6JiviWFUPB2zm/XUPBVgXaqHydIgLnBIvI/Kt0FkPkBZ+djD73pSekSxkvTCIgRPR7Cc19BvRitQ78vD8Rw1ZWlYp4jm1zITd3m6hcnXKBtjTKubxMwuHVxGqbTJi2pISHJPqJP1xA8TakKYiKObfQsvGe/WoZ4oFmFfxueRtSgvOm5Mm5vg3jEMRlC+lcjbNUAyZfaAsZhnQEd6kfyez883C3BduZS9iHoeeEupw7OEKwVuVa6Iq49gEh802LWoqNgxHlRDvpzm0TkfLhvjr9SAZFx3Xrq64MA5dwc10IuY4us8UCwSj6C25gJBMRD9yqDLLRJeSauW485TdB8lvZ6e+sxwTDJ8vZbw2CsUc16yi+fQdAB9R7SF/7tWfgMEWqmD+8Y/E3pB+JfjyWEEbFKjivLdPhRsUeKbmLcQdnR6V6ud9pR8XX5RvZTgyCkQaUaam/XeMwc3GPjemrdfXkpvSr3S4cIwHH8Wt4XkzTtGcUGkka3VOlVjVsT2kbM9ahJsGKae9Z8hAWVFqYytnycMbB6ghfmJPQd7Mt/5mcGKOgFsEqGZ8954EHhArcHrzidIXFu6kKeXblgfPsD25/7pJxlhWb7dqJoeGGtJ+9/ngisMe1q4yfbQL2UbcNSFhLvJMR56HP+T9tJxGGlE/5Xh2jsRYxy+mvfWUjMDI62ml6LaN1Z3Tbed+J9uTSNasIvs2zoOeW6nje+mQDJNf1H5kffHJBN6e7zUq44lDnwL8928mG8MYFuLnoXxCkwmbgr31eKGZF0+GrLAuYwxTzUA5NzwnGlEZRLrtN/yU1VfNlLox7ScfRYpA/ycsZd9SiBM78GgzHlHIGeasZWvNCYabFmmn//RcEI0cqOU78tmFWlN9J753XUXanbc/teWmHsjaEC/nL/FMQJ5DLWJ+oYAB2lY7Z39lXtMVj6Q9f2qjHdYfxrwkOCYYV0+EfHf62D6UjRMso21yjtlUz7YkMr5xz0cNlW7m+zTNUxySLGF54Z8CSFH64btz0RwFR6g6MGg0TwCdU2kkfPGdhFkTbWN5pNkXz4F95LzuHp0BAYQgMDogmRdbkLox7OAYxEvFO+a7oR8XlQZ4J+Oo1x2amtPq5f8lGpdX1mjg+nEL19rR6mN4d85DTVVsveH8F4XSndHvoa20StSLgbxgaHDJkY3GP6ZoZwmByIJmqPA52QnubAU8pf+23IIY0W/wejLNUJkV7mE6Ik0Fjpgn6DHlIorB3dCupWxkCVaag6yjurUIQ1XUO/Gq9wsDhMhxv7h/YEyHWBFv5G/iGNTIAOxlujrLA02F4fL5ZJvOwIgh9bIt4AoQiMdrYKohXMxLQO6nvLEPxpsSKCa7JgMMTM4tqea4ZghF2lM8oz+1GwDbkuyjeWeIAV1W7HC86UTcVdURbWGuNM4FD9GsJOxyiQPfEPigP/HbRFmQ6ee1qBZeWdvG6qdstIiGmUYopnpgTETZ0zol/qNHRlnS7a404NfCx11Aqya85AsF2xCuILm0nNGak3+k+TKLAYiTt720LkhPVtxUaiTvp0vVG0Tv470zSUHQVr2177NOgE3ZoGy24baMgxRVqXSpel6EiEe7JGslmBEPFD9zqTFcENUDpy14fLLLhl8V6SW/dZ0Sy5ij6urknleZ0ylmrXhNWMdJJeNmbvRPQY2Ra/S/sQ+ASFVt4OiyysGf1mngaLJX2cVd7SmmuyYMxh0H7aR4NgoBHIftofnzjgIPEuswu6+VjAWVk+6wuzaMwk/U6qTsd81AHFCq4b5lCQSJxe/1o3xQ3hxeFinsfaUal12V7XcvZdjUyRSoZDdyS9LL3n48sLmGhRaLQCF3rTVJwJ0V7+N9cgwCCAS/LnsyTsQZ1SW55GnIS5bdlC31tLQJRQ2UKuA6NFmDWYe5du84yAMf3bS/pOE2j4Me1u6nPrWeBcxSqiG6tQnSHFa7ZTsx2IVAT2Q5+jr1WxYRl613/3MPhR+AbWX9MctXnVfuYjmgjd3BzPfgY671jAXNlStk+/fPwsvA6K7roouBmJTr9e44U0xAz+rvYiggnACeFryi/XDKQRvH7WW4dI4TXRIpsLuvlYwNUtdt8L5xnYZa0H4mf3IYRJ2XKfKspY/E3xBp4nU6WtMXyhf882/xmBOMBT0lb2UbA82EOqjyfBwS3lHu/LR6hUlSnVHr9L71T4BbUS0geTPK0ZvSaqA6M46VW1U2urQviJqD2pd8oXzzTcdeBGojuTMZgxnSvSF/d8wQnMinbC7y8UwQnlG9of30yxWZk2ywfrINg1sUanSq8huAVQg2Pjz+Zl4WmZetd/Q1yEdLEiy3/XPKRJ4SK7J+80tNF9yxYuf78crUCxrhKm6xmFeLFCv1rOKclZ9DPvY8MoGIlJ75rrLt5UjBiAN8NS0wXxULE220rucCTBBBfeG86VQfwFBWKLAosYkBXoe+pr0zSVDJQSRh/PRLxNtTOKSl6AQdWFvVeKX58JwCHtMvtHtgTUedkfm3tLEMg01Ta/i06dfBR47S6zS5dE2FjYUrLGtgy8UbUW3h+jPa09ZGNKjwvo0eUsgZf7U9NowCn9Uqq/gzTQDfFeiiL6TdyN3NNbi18nPOgxrEuTQ79c3Bn1J4ZH61GIbb0GsjuyVLx8CIdW5pN3SNhAyAfzNooh2HM6T4Zro1i0McUnwyeHKPzYAM8WBj/WCLAdkXqzS+dszCXMBvpKimWpYOQz51fLfWWMcMujqjOrRMR4wVqHY+94+BCFLroPmniAFeQmiivW6VjAETV6+wvXTL1B3XbSSv4wODz9Sqo2+xigdZRXx1sbjADdpyInijPrXJF9iV7+f+IEoDCYU5M6knXBJdEy+toG1U0QDaALpwLqAb0I4QbmJ88R/EmpN/of0zz0QbxrB/IW7IGoMY1Gm1vbQIFgkCeDZsY9oQlxWsc3exiIOOjXc5ZvAiikHeVG+0P6SPBd/S6ST8NMxSHpRo4/gwTtaATrE/6TvzScKa1m+mrLXOFF/SLWapssmDX1Jucn81np3HTSXkIL+gisRZFW6nLjBPhltRf+V9sEyGC1erNXlyFN2HnnkhJTg1zYPMFO7nfKfbDVpWuaA58ogAnEJuoS6olt1V0JDvo78kjAccF28k/WAYRV3Q+KO+9ouGSlYrYyTtxw3ZWRf4pb91D8baxiinuDFYQtuR+id9c81BzsAp7qI8l4ASCEAnsC0nH0GcUK9iaObfTJqTf7BvpEkHGxPwvbQoCU4FWtWtdbz3j8dNkKpl+TRZg9hUKGZ+dp1Dnsi1rLbhsQyEWwD5cKp8yoTcA77w+3DMQFyXaiS6tBgVlQw3Pbt5+sjCmZ/tN2omjVcPRXj06TDKx1xXaiI984/Vx8k9IiL8s8IE2RElpbrlGs3XA39g/TBOhFjX6yl48hCWhR1/uier4llVDwds5v11DwVYF2qh8nSIChqQLGH9LVWQBZWXpKG65BsK0Ie+p/83CACa3ajmur9KV4zF6/Xx+ESOyZrWKGd4sIxHX5dl5346CwPZ0G8rvXfKCBxUfisqPJaSVsqAIXetNw2GX1auITuzjtEOAqzkenVPBggFpT6naclKQ8gAvCe+dg6WjoTr5Ln+TMMa0q9gvKLb0BeE5G81cfZPTFtULWR69c/GWNViIW9nGAsWxqOsaSFcFhacdPk4tnOIBtzQrWY/covJWlZtd28gBwWcQ2sgezRM3USPJeBhO3LKh14Xbqc7JY4HyFMsIjr3DEGaFjpge2aUHoeM+S6lPbdPAJ5Xr6U75EtBXdatJHtnjEbeUehkbj6EXweT0+3i/DdORRNV7mF/sJjWz1rp4z3wSBGKVy22pK2QHJqbkjil/yWMV9wTaWIrJUGX2VHpJK4jSsBfEGytpLwXwELf06xnPOQPhFsFrifoc02DWdEp9T502kXcFPY9N71aGgSb0izleTtNxllXqLDu50OC29W7s39iTkDbjOT55bWxDIMfxK3kvDHLFZwDKKT8NEmSHdH7Z3l2C0JAnPE/+GqyCMVdxaxjLLWOVF7QLOR78wvUDYB/ozjyz5zHTPSo5j01ygBNAqEibrFPhlzQrqv5opkVmlTqtiyghQ/UietpLLmy3BMSx22yK6cPFE0HerA7I5sQGwZ48C29FcgTwla69G673pSekqomvDCIBV2SazKpJYZFGwVoIiZsFhidm8bsZ3mxXAeMkuvgvjELF9yS6WbtMI6SScS4KTC8FUBGXJGvdL3kC0TfF++zO3OOEZ2QbORrdMvVTALjKLE9yUkHyJbs5r8zHIMflTshuDPZgMoVrGM+IkmFnskx77V2YYgQGtdo4L81xESMxbjhfDFb1kuFuHe+dwsMxIgkq3fqN9zSD9G4MewlHQVPRHsj7aTalI2Se3ZuNJqIlF8lYDbq48oQi8S89D8h2FBcRHoxK6KOkU9EbnFtJhrP1IyvLqX49YzAnlQvNqskxgJZB+1m/vKMQA8RbqFur9AMB5KCo6225x2OXESlZfojDUJflLige2UIhJsFaqVg6EQdWFiUqycssI4GjJbup7vymEQaAK8lvGNKwh5Tva2gL8XVlohEOmotsc+ATgE4NazkHFGS1z+leHPJlVxUtnkg/clJFszCf+b+dEnDHMRvIjiyzMQbR6wiPDILEw4K5/r1dfFLhB7V5+UvYh6En5P7NCuhG5Kbl2jte3GYEAtcdSmtafLckAwGvKbo4l7AT0R49OkxnlPOV3s2reOeHJCYZqU2qqAdFByAe7f6IZlTlwN/YP62DIVY129nO3UFClSA6yv2/DZNh9/H76X8ZElEiFWqMLk0TcMcAmhi/ezHTAjTE/7kfnfM1BvXa+T44wlCG8Gq5u+1TlcOwX4ysPzWHJ2bxujlvaWYUYoCOOrrMgvX3JKrd7n1C8dcE/6+py3GUQ+c0f4pv7CKh84VbCO6M9/B3FDrdTk2mkUbEPC+5m5I2oScRilhP/RNVh3RezTsIV0USYcqcHniyYNbyTQ9b7AiGFAcVyile3EMRNmFrGE7dUtBjME+N6llzITGBrU5Kaw4GAIIgP9juKIZ1MgA7HPs486DiQc/sW30mojXiLH1Ni5/3RQc0ivnvnYMBhoTrHEuIodG39RqJaiyUJ8ACehrtv20DdWY1e9j7bQOEEzDvzTvJ41A3gJvYf7pFcwEVZFtsLs2jNQS1qqg/yMIgB9T6zI/9I5GXtCo4iSoB41eSZA4Iv9wyIcd3Gy07aDKBFyR7qI/cgrU2VHqOWcvhpUUjkO+oL/3hYWaxTrt6PRb14vWq7Evp5lV3IKjr6Bp3R5WV8U8JPozz4ZeFC4iO7RZFgqf7qD+cIwQmk3yuPX0MI+QnRdsdD2wXgffwybwevPLw0+VaOYqcIjCVY93+Ok6dQsDndEpJr2lHYQYkXhi+7DPF5kRL+d4NA/ZVMhwoGf/oIvGnNe/4Lw2T8JcgG5j+7EfgBlWemb585BfAI86uiG35RwBmJQvZ60ixcaI0yujf/Ndlc+Xb2HuqVbfwAEXbqRuMEiH29CvZKxzTVBLRf42aqWYV57WreOk6ASLV9RYOCcoo59DyIN9N2uxXBOK1L4xraBfhklF/fng+AGRjdGf6Xe7ZIsGndBos67gz4LYE2s1O7dJBAiW9DnlaVkPhNjTP7W8sZyDH5U7JLg0iNCa1K7jveLeUBoOcbkkteIYTlDafSUroJ1BiEU4829wnJQM0T9yavobiFUN4GmqfqLc1o+FKDPp5UkATwQ49Ok0nhGOV+s2aaAB0tfC+zGjqqSdQImCP3eutJhVCxR79Og9XIvL1j4xa/KBidSCuiR2eaJY1tgD+Hay+xgOlodotO4kyRdJAuIzsH0VyFGCVrq0rrvCy0zELyf4s8uF3pUu8qkwD8JbBnglpOyVDU+KAnywqCHcBN9V72CrMQgDWpLrYy02TQIewLop8nhA0pKXUu2lrbfKgY4QbmF4sl/BW5HvZ+t2SgWahrZ9dCjLC8WIk+zhbDNNxlyEaqT7tJoQHVj+M/s2zoPcyXW49We8XkGKAr7gK+BelozSPHZstZyXjxp4d7t0CAIHzbW2eX4ySMMe0C13aiaAgZjAa2Q4dFkXmBas8n2zjV1GCOZxL7zx3gQZF+8mu3ENExyVL2S8Mk9AH4cppvnmlBhHzrkvpPnmD0CeFqg2OHYOAluSrLC69E6G3lboYv0sR0wI0xP+5L3xTMCP1axhrHNMRF6R7Cbvt0jXGtatpLWv19wdyparNj62SUNMlmmkP7VbV9xSqGd/I06AG1HqbaHuFJEBX1Eq5finn8zdVS0nqHAK0YwGOTGvJwcIUEawfKD93Z7QTAJ8p/+nyYQcxGqiOTTIk4oTbGb+cd1D3M4xuSS14o6BGxXpND+kisCcEukwfLHLAl5Ub/c4dQmWgUn3+f0799iDHpT8Iz61yFRbljhk+nNIxd6SvyI4YIzYl1w44yPu9IxEWJFrZfrliYJc0T/h+7bMVQ8DemY69RDZxUk5KWX5pRyFHVcs43l1GwRaVCoh/ueIwhuTPWX6b9dd1dQQr7C69M7FT8Gn9byyS0NMQaWgPuUJRloUa6TmLYQdmd+G6OMsvU8HmZMs4PqyCQTYgK/l/jBfAtnS7Tx06RfAUpoQ7WXtsA3HXZTosKj3HMdIEG61reeD0YgFpTnmaMoL1k4Goae+cxyHnNCuIj33iqAiKenzejGJU9vJsCwh8XDP0J5XLmE99cqVndJspX20CME/LRUj6nBMBsSNsLkpqaZLBFhQuHMoI4XA2lA48Wk0C0NfUG1jPvBPzRfctSIi/LPCBNkRJaWuoxzDywR7cSuij8Xblm5gePYWnYxO7CJl+PRPyZxTaax8sJuW1pi6sDtyD0JeUe2h8q3QWQ+QAjhwP2fZkM9HvqX8s8kEWtHoIT79SEITEOrnpO9U3JUa0m2sfbFckVJZfrT5cwxHmVWmJ/m2RUNNxj4+97gBEZGOUO7kfPAKxN6WrSt7dUWC3JJvYDd3TsBS17FscqMGWZZblG5k/zWOhd5Ve7bo9cvBWAc+M/1xCUDeSKRqtXMwzwKOh70k+zUHgN/T7WI8MhgUjxzm96llyEJEADF9efrzycffUSptvaabFNLd++sxY94STYB/ormxAljETPWkI/8zSoLQlWnhrqMczhpRP+U69s1By1Mpobn3hZxCXel6oj3yCIaeVqg1LbFJARoTeaS+tEwGH9dpsL7uFcwBEFYrYv71yVcP1O2krHDNQl6VOKc9t0/GClFo4iCulVkJGtJp9jn2DQaYEuinuPFbV90R6uR5sk5DTkCquSav0UNHnJYvZa6kD4Ba1Oin+TFc0ZwTa2E4tItEGYawvzc9yUkHyJVvZj5yz0Kc1XsjvfaNEJ8VrHN/8YgEGkzk/+RhN4zBzhAs5z+xjEZf1+piO+EbkpyXaaZ5dwqFRk34vLl+dQsWigUmJb10GxRZVXhl+fRaB94X7mI8dt6fhIgx4GE/sZ4HXhTut641z8IIVW3g6LYMhVjHKCGos5ZMxQ45KOPotk1F3lR/Nq6kyUMcV6lltrbNR5zR/fYuJ5adx8eCq+K98clEXFWq9b+ymECalW2h/PRPw8pVKye1qdCdmBvSbHY8dklE3YYup7/xGESaUyth7TZNAhhAq33gPBZARx+UPiZ88ArUnlGsJ71j31KIE2onenZJxZnfcT8hac3aEFZQ/CF/8ogG3N4qMO7nSINaxPl2b6FdxJzOPr0hIaQAEB8A+Ld74ZtVD0OpdCrizJcLRbh3u2EdlcGZ4a1qKjfc0w/RuLPsJR0FT0V7I+3mmpSNknt3bjSbydRfJWA26+PKEEvEvPQ/IdlQXES68SuijpFORG5wbOYGjEUZvDni7aKcFoyW+PMu8F+UCMT5Ia5inkdLxj3zriyAiRaVB7iwLSQMkErH6jFoo5tQ3sX9sXuh3VeVBngn46jXHZqa0+rl/yUal1GULPR7sAtHmhBrd7jzC9J14HvusLiB0QIfkS3gPOQHB55QqWJ88c2A25M/oDizGQAckmW8oKlLTweZhbyoufQchx3SL/B4NkyB3oeoIX5iSYHeTnd9NfGyy8BcB72MjyAYUE9HPfTsZJySGlRo4ip2jcOVifft8Lv1SwVfVmi3+bKNxVpU7LRpN9kBTZes5znwT9fF3KNxo70wXVCJBLz0OjfPyVlUv3c2Yo6RD8RucW0mBoxFGf254uyj3BaMlviyrvBfFQjYurA7cYkAX1HtJbzuV0yTQZnlKy1gmdQbFOhhbHJIAJ3Bqee+9o5nomssdqbvF5yfSpSsdj50yALMlmmkP7VYR5oRuiQ+9l8HXpXuf6WtBcRBG9LtNLx0SsXaxa+nOTPcUR/BKXW/tM8B2Ff//fS7WYuFGEV48Syk3AIf1+FhfKdfDkqWuXfsdllVDh6kfTGlocrUi0Qi9y91yAGfU2vgOvPLQY8Du+/5tkrFFYn1fvo+Zs2CnNStY3hmCIZaVjhiO/OJF52SPyZ9Ms+NhEpl9Xau+gtHHMc/5321TRMck6yg6LFMRpoRemd48kWfxE5oK+frJovWmsdoZfjwy8ESFvk2KrXOhl5W6OL/6EJYBJWWbSMtYJiUjMQqJ//5SUSPRyZyu6EeVF4RfLI1P8SZzQ+FrCIooRyIj4as4n8zSARZ1ahkfqPZktTTbb3gLFTAUpsQ6vS5tE2FjhZv8ywkX8sd0a71OzSLVV1W8WzhLgoLlt2ULOCsOs6CmNcq4D12mYVaU30mv3AIQt0MZP/mYTeNBI1R6aDsZAlWmoOso7q1CENV1DvxqvcLA4TIcb+4f2BMh1gRb+Rv4hhUyADsZbo6ywNNheHy+WSbTsBIIfVyMaOehduQLOT9tclBW5P/dyg4j8HfVm71fHbT2BQI6yv20AbYUcgE+LIppE4E2BRtYTtzHQOc1+wkP+yE2cWQ0+owvncMlBtV7mS9N5hCXZUp8a8yWEHK0atj4SwVV5gKAHgnP3VfU4hGvrT/MgvNmJR6sTPjzhYJg+qpMfyakhIflqonvfePgZxWb/Ou4MQCCIb/r740ixVVlLE5p2wJT4eIkumn/zTchdhVKjBx9ooDGVRu59+KcwROiLB8ZPB2ChC2pHkyaieaEAjAvXRs4Y2AHsUqITo1jZaBSbdt/Di2jZYflO2i7LMPhQsQKKc6dcmCjRM/J7wxzE2HzHDgZi1gCUvOhKvgPfZN047eqTE8cAxA34e89f20l9gUDGhuY/rzjMa8r9Li7bFIxEsSraRqMkxA2gJvIzuuRNkH0EKuoH73SMeaxD01OPDNBV6VeDSxe8WXm0E9teG4AI1KChf88y/xmNIMBT0lb2VbA8yFeqjyfBwS3lHu/LR6hUiA3VG+Ib+2SxSflOimOjXPgrgqEeHrdM+GyJX2f2VrmQjFSJMupOw3jEbeUSila+dO05zHKeF894mQCB00rCbxdg8BzhBo52/xT0YZQyulOuGIw9/XaPepZcwFQMn1eSmsOAZIzBS4cu/yGJDLg3jj7aWZQxkHe7LuYAqJkd9xpTaqYAFL0sc/ZbxxTIDd0Stn6CSKgZ4WeXX7t9Xd1Jt5ovb7tkmEzBPs4H71CIVIVa1wubRIE1sW7qN/PZcdldTQr6Q/ZIiGHoStZn/yThBfEevjb7SPxNkG+K8mb9ceHMqT6qdstczHH1NuIWsxzMQawKsn+2NKAY1Rrvv3fJKSBE5UbCd4cN9SDpfpczxwDYCIl+2lfmcPhRxGtnklbNkLAltVfKX/tAmEHND7IfkzDILfl+4z7CLJw1vItbj1Z7xADk6VufDssJqRTMA44WulG8YLgHv0KvRc0hbI4ChpqaZMkgmG6GPoop0XS5R8cur0DhOJg+BtMjfBzpRIMWLh/LRPQE0CoTQ/IZjQXER6cSuijpEPxG5xbWYaz9SM6GoievdNDhxTaCZ4tg6BCMF5KHk3yAZeVuzi/+6VzAUUVmvjfXXJAM/XreX9cklQd2F89ymmH9KORniOFXiBiQoMwvy2PPYNF/Qm+LAoJJ5SioCv5b9zjRJeEOx84Dw9cdZLhH0x6KFcVJXWPHds4EVE2xN/oDl2WkUYVnZ5p6jZCIeblzyNDOJY1QgAf7Pt49oQlxWsc3xwCYRczjUsDUHmGJTNAviwrGGaFZmSa+Vv9ItSFhRo5Lk2i0IlNMp5KT+ySMcd0Sj07LaMxJtVLKapvYgDGFAu4jhx3p+EjSXiYXtxzxS1JPsw6iaYVwxAbCAou47GmNRpprwmlt8HjK96pLszD1WeUuh2PnGIkFiSrSQ7dAgTX1Kto3vuEcwGEoK6dq4/zcJMRKSl+LcJBP9plubvsQhHWcVtpXWoVVxbWZX4oz603AXfVSz0fvINRcmcaOb5t8zHveiQ+XTvVgKD2ICsYG2xDcXOEWwgeSBKxRrS7XU7NsoHGwUltqW9yskHiJdpJP+y3IRZRGggPXaZg16HreM8sowDnYz17zX0MI+QnRTpYS/0SoZZkjhiPGGNgB7FK6U6NwsWh4yw7fm69UmCzJBuYv6mDgeeEmokeGCKht8RLKNtdYycx5+lZnG4IAxFjQK/bSslH1OdUiriueKZFZOVKCZ5shTfZLXXbnb5NkxE2Mfs4rzkSUPIUuuh6jZNQFwTKebuPoRfh5XXurRqoQXAnpT+syzyi4UcUKjnPfbIx1lF+7Ylb9RfmlaWrCM29JyRTBb+8G1g21dZ0Grm+TZPQt5R5v6h5NbBQN2crmA4vk7AToMis7ijG1XIHXy1ujKIBFnVNX2oLY2PjJmGujU9ZJjSTQd7oDi3CMSfF+2gfnoORZfINr0ksrJPjJ5QKK5+8F6TEpx7cP2yzIJfUCdnfvBCx5UaZL6qbqDYFQwV7Oc98giEG5NpL7q1gETZEy/ncXDKGI6NMTG0MD/dFB6WbSX9N85A25F/dygwDcTZR7l1+vXRnITI+bw2erRNR4yE/Cb5dcKFG9csovn0HZXPm6DwLb0UGMRd1+5gfnGMxdwQKG/9Y57Q1hw7KfdmX1PKxngmYW1Y2JmaVq2nfXZIgZGXa6FrptjM2NFqZK4jS4Mcle294e/RR1GO0O2lrbTMBxsRLCP9dQ+CiJau4X41TsQb1/Y54P3Ni8cY0q2n/7YchtvU6mT8tolF3pXoJS8S9X2Oj/d85vRzjIMfxKmgvbEORVoDKCP+4YhAWhdodzl3CAfBCfZ8veq1CAUe1Gxi/vXOAIsw0FrpsM6GzRYso3w0CliHD/TxIv1xngfd16+lf3Sc0AjTbaN58Q3HGJTrafn20V8HnX+6LPr3zpMMA7+wKeDbAJpVqqG+ts6j5ywpsLus15gG0VevpG40yQVP1O0hPTNJRg/T6zI6twoXG5UrpaToUk5JiYZq5Xi1zMLQF23guPPY0UkaqGZ/Jd8HX1LqbaaoxcGA3RPvYbk2TxSfFeljaHAPQl3XP6X5dUlEXBf2L/QoyUhHmwYpZ/k1z0NYhGtwfHNKRJtTPSP/do8ETR0n7KCz+0/EmoQ7NLewCwfckCkkr+Talk3HKzVpZV7VlZig7fl5N9iSycU/N33zj8VaU+imsHQJwtkXv7Tztl4ZRwlxYeP0sZ6SDRUsJG1h2ZOLQOvj+zhOgcvBpLX5osBPgBn9+jXoNxjQT1P48m07GBDZEe2junQNRl1RrvAoPRneBIET7WW6st2F35etJPj1WEWflXiiuvdIQgpQquOnvMEOzU7A+KM99sgE3NMs4KggSARYgKp3ufYPgNwQa62hLlDDEp6TPi+1ZAxB3VUtJ6h1j4VIkW/gO7ULBEiXMT8nfctPlUgRf6Nssw9DWRSqajlnXxAbFG3wKybd044Jtr+vsDZeVhDELLArZ8oRCAO7cP7lnBFbgb/3qWXJkpEfsCltKjmblp3TqCT89Y3BWVOr928gA8yVQDs2LXRO28AcPCIi/XBPVJ+X7OW65Y+Am1Y/4Xtxi0RY0igm+WaV3cFO7C516KKfkUgCfKX8JE4CWRS5o3mnmVfPGOgjP/4EW1bXwioje3ANRVWVvrMs8guAjIU8cqylj0VZ3ymidTpazVgOAjviKKAclMwXOTCodFxSyQO6pqmnnEZJRX4utG0BVdHaxLt0LqSO0ArG6HcuIMCSiBNpoTh3ScUdlPZ/dLtZhoacF28guOfJwh6Xq2F5NtmUyQG5d+82T0NbjnAsJHL2HsuWxK6kfHLOQR1X+/By84nSHpRvpepxiEIEzbet+fr1WILc0/wiPrdJBQsQOGc7sskGjRavZq1zjtlB3DEgY/1jngTekS3ne3ROUx1SbrG7skwDWxOrdXq20UzHjjkqZPryHxUbROp2uXeORNiWo+GqoR2BHJdsJDsv1ZnTVRPqZH33HtAKRD01OHFLyh7VeDSxZY9TD8Ys4rG4hI7JnoL9NXjxmBNMBT0gbyXbA12EvncuI8sWSMPqObD4hU5RjlHoIL60TETbF++gqObfTZwXf6H7MU6VXZS07ODtDYvHmwYtJnl0TZYdxGriPPTZhVgUfSa/dp1DHUik+eSxdgyDH8SvpXtkjQXf1Wgk/uKYglwUO2I4dQ2WgYywvLq/shiD3dEtd/81yJReE6tm6bKJwk0WbSMtdIyeQc/l42Zu9crF3Ie/Y+0zXMfblSthefhOlY3HqCb9t9EZRkys/CL58ohGX4S4s+0nW4RaFGPhvucbjY+WeXVt6RDIEUGd/fA/comHH5cuYL4wy9DJQSIie3EKA4pVq2UkLpCencqT6qZ5pYkF3cYup7/1WEcbkukmubIMklmQajzlr4XERl+UfiG/tV/AXlbtMzkzzgPbE3w1vDhZVdySNn8lvV+EQAgS7qZ58xwQjQD4NKxiWYDbEu4me+JNAVoM9b01YiIKQ1tRrODvYgDLUoOpdGtizJaLxaQodTIbgFUINj48/mZeFpmXrXf9dk6HWlTuN/uwztee1m0jOeCKnMcINuByvLMeBtiEL6BuME0AG0D88TwxysAaE/rz9nhbTEUZvPni7KLcCtNE4mjtNV9VixP99Oq43g2Pk3n0bemAyRVCAi/0KufJkAqEPTU9Z5yTG8W9Mqylj1MPxizisbiEjsmegv01eDGYE4wZYvd1/pjGzQR5Y6kmX40OXn45sPmGhUaKxP63rTAb0Q1RKHcsINzRHIY6dn/zHlHIGfrztz1ICMIYVekk+LGcEJiQ7mErZ0qB2la9te+6HUReSTW9ZmE3jMDbBKwmfHWK1ZyRKiN+9QnBj5dvtzolSUVGTeQ9Oj/3mxYVF++m7LXIwUsSa6Ips8pEG0Nuoj2xyk2BDXFgcrr1yxSf17z0vfEcRtpTqyDotw2EXQcqIfnlBRuLXvmuont1TsFdUzwws2TKFEzErbQupwJQT5NsIDov1Z2OUVYqYPs2yAVPQj6wr2dcFk/UqeF7tgsCGxG4paToEM3NiYI8s6y1zQKfkyl0eDEIAljUejPuJVtWzkCrf6as19EA2gCvYr30yseYRalhOSBMRNvSruGrdMvVWFS3/+UpSEkmYKhodb83jwBd0OowfHXKRZnTfrN3YkhB3cm3/GDwYouEX1W9oTwkigfckfhjurSYgdwUe2M7McxFRhz2eSk6NItFXdCopbxmDIQeEDhiujGLQw0bK6d/ME2c1Npl4uMu9YwFzZllNLf8gE+LwGWkqLGOxFpT+mQ+spaehM+sOqY7dYhE35L8pfkkS0Pbkuuh/qeNwJyTbyW87ldPFdFRL/C6NMkFXFGq9bmyTMEP0mshOeUORNlUeKOnrJEN3BiXuKI+tkkEDJQs5380mELbkfoivHMMUlhTfrklrNYAwRyUb3S95A8GnFatcKh9TcDIkGzhOzfPVVjScX2g6QpLxV2GLGZ5togCzZQqJTtyzVCaVK7g/mHdSdsM8HpmMrPewt2RLmc6dc8VnxJoI/rhjUNcljj3N3dJ1oSNsP8pPjeNxZ7QrWbsotnUW9JqJPi0C0QNEG9muGCI3MSIpeTg+/KeAFnRb6B8JYwAmUBvsbyyS0HelO7kayYSz8Lda2u2biaFEMyE/CM/8UgBCMF5Lbg23QKfV2wwvm5Rn4DQVj7hvfXJVBxXazW8sM0D2sGp577xjQeZlG72NrxXn53fgrxyqT3IhpzGuzT6s40EWJDvJf7wz0FNw749Z+xXgk6elCsu/KSZVB7G+Dao419B2FLu4T53SsZZ3va57O7JSMWUlmggtnbIVosapHNo9owC2xbuo75+TQQbh/Xss2Gz3ZTIRD60v7ROxNhWKCD88MDBGpxu5Xt0CwZEwPR5fDD3zFaKG2N07DROwFtQrWv59A8N3AP5sv4j2slUXyVhYn4xygGd1Kzl9naJSVsUb6F9vg/Bnl1rYaggG0xHXr1/tnflHAaeVS3lP/ZIw5lHfzA4NczBT4F94v3plJzAwYQ+Yrx1T5SMxC7hffqNA98UquH8JZ3Xk5j4NbUsENxV39ZoZnm0zcQYEGfla6bYzhQDIe9uZ1vSzkAueWVg0IGCXpWvZX5wiYmfU6lzruDEwNlSbLYrc4sEndW1+efpT1mW2NWttbz0DwMZFCvlfTeKkJ6W6WY9dswD384x+PX1s88A2pWv574kjsPc0mzkvrFNxp3QLTcazXWWh890/vx7tIsHzJGopbk2TUILECvm6bBIQh9QfyF/MA/ZAc50pfK9MA0G3FRq5v32CJM46FLxuPaO1R4Uq2Q8MlCfB8z5KuV5pg/F35etZ3yk2BDbVath+TXPAJzTYeH+6VcflUeCJOL/9psUGtavdb9ySUGelTige2ULBB7UKOej/MFIjYqVLSd4JpwHXdeuYPpgTUXYwKmm+zZfB18QbHzh6MXBRh+Aqud+tRxUDQUuIHxwDwSUE2/h+LSa08gct/0mO1kIw8iW72D/NtyGmRUrYqhyy4HKFK9jvnHNgc2dtL+k4TeMwc4V7uV7dU9GHJV4ZHzxyxId0ftnvzcLg5WNd/lpOzeNR1gFqCa/cg6FCID7d3j1CEacUO/jNLQNWMDI5XeseCAKx1jQryX0dJzViNFsIWvmGlWIR65nOzzUmBSbZ/on7KPfwYiDPDUtNV8VixP9NWqknYJLB74kqnnETxVQBrsz+iBY1IzELzGpoExUCYE7sr6hHpReQXz2NrxVCczJ0vyy7CachsiD/uBvJZjUyRG+Mm53W1YNw748sPnGhRbLgD00PKAaF9oBOPOrYM7VjUFrsa7nmVXZgqBvoDkdGhXIFziwb3PYUw0He6FsYhrEjkG9sG+zWVVNyaBpNWIiD9SLx+mwqeQdFR1HPbM75VwSjIWqcy+mDJJQHGcteC6jG8IIAbyor6aMwl8TaCR59YhEXoP5svUzjY2HTnZgcrpzS8BNlG7lrjDIUx1Tv/XsIRrQT8S6aHq3xZ1GSW3vtvk1ycEMF6+l/jUbAxgVKPCuY54WC4Z+cLtvlpzHwRDqMLs2jNQeVu/g+PJYQN6TquG+pSv/JUE7s7O4xB1YWZUtRoSK35dbxSt0//ONA1lR4Gatpd+DXpB96bG8htGGnJMkZblkmUpOlLh2azRb1AgdfLW6MQ5GWNU1+eZuCpoQSBsupOw0zsbc1+vhKHTLw9hSvSC+olkUDZmg6DXzcQ4Dm1Ws4O/wSwXd0rtwe/DMA5xRqCZ+8ZuWgIh0fPh+MhuWHVDtYzmy3YQYkXhnO7LJBpmSLLJ+sR6dx0pl4WN/ox6DzpL/YH3wyMPZGi7xLiKOhtuEfnHoJYUYxk5ja6IoIIJVHQP4NXmgnpDLR2i0rqTJF4rC/nA/uYBPQcXH/m/tJAzCG9euZjw2CgOcQT4ytn1GVE5BOKJl6pDN2F8XrCB/dg1X3tL9pLj1C8LY0bon/rJfB19Q662h7hSFg87S6vS5N8wHzhQvp6hkHNSOhj+meLOLFsgR5ro0qQrPwlhXZuSsoVwHHlS4dC2nWpAeFe6pPjad1hBdNehwInaalI6b/rS+sooGnBCoJX2ySxKJBaZlOyVJRsCNpDj6/7aLlh+X6OL4ZgwGHpE4ZzqwzsNcV78hvOCOHcdNJeQgvrWeBtiELud/cVxAm5V/4Xt3TAAIx602fmYRXwFJaevsuaaaFR5Uaad5MclBHYFtof6zTsDMRnnwLb0Q3kZbU6owKLpdAAvAPWH4ZxzQ0IK4I3mxCEdZ1S2k5m9Ei0mR1q3ivfTPl9xV6Of+NJhGnBHuof2wjgQNVWz4pvwVkQabk6rl7bRMRY4XrCfocAsDWdM/oPl3T1VdlLTs522JyISbF3ykv/aIVhhWLiJodw0B38Q9pCw0ncRdSPB85LtznlYOlu4hPrALh90W/uR+tQxB3AZ/c2rmWAKHz358/eogRlaYgbh0uPIZkAuDeOPtpNlDGQd7cvIjnhzCyDbhYT61jEdeBLl0NTZIw9gT/+W7skwBy1IptXx31p/UG70+tvv1yATMEu7m/3UOBIhUKjC/NYxTW9dp4f0sUd4V0tM+5bw13YTcEe2gvTeb0Nie+7K7sYiE28X+KGN8UN/a31I4MKwwjgaMlS/kunPIhomQaeL+tkvSXBUv+SKslgAEzkO+oD5xSsXaxTrt9r6fQIyHfOEvYprWSBKhqHdpjR6SSBlj6vtkylaZVmjlvKdfEB8VrHN+8ghBzo13OWZ0Nl7DXZer9Ds3TUTMUOnwevOJwU8GO+O5sA2HwVxiszf0ZkmSSUboM6imnpTfBHw0vTSeE82cIHFzvl4ckNimpTZrYAFXk0Su8KvmyFcMwPzxOaYaVl9DP/XrphSI0d6tPvLoJRwEiAI/4inhW48LWTkhriJeR0tEffOuLIDJ1pUGOnAtJAyQCgfqMSnjm1Dexb1xe6HfV4lF6bKwf5AJDAoZp+lvpQ0FmFbuYfp0zhdPFa6i/GBfgVwQ760yfLV5PYqDuzKppA9F3RZpg4BPH8FbUW7h63aOxpvGtezg6IpZFtVV6CdsNAnDDZGpIji12YQZ0mnzfPPdRZyM5P8ksDNPhA4U6SVv9s2VnhY7cH+yCZIaVykn+GVIwgTc9748KSZPyU+FKCN/dU/AmlS48XdgCxOJgCs2qOAdjQXYIXJmqiVei86EruX+sQ4CWdvvpTwySode1nrz6DuXnZQNKi/nqLRIVZxH7yN+9MpEyFLroP8nj0ePF26jbqlXnEbSAT7tvDAIx14U6yTsd8gGGwGtoD7xihcYEbiiJm8XTdiZUniyb6CaE8yVbmD6Y1hCG5Lq5a03SkdZgKz4oDwQwseek74k+KQbkI0A+Pcr4ELDmcIspHp2ywHIlLZ/5SkZHtJLg3nxLDdMxZyQuLBztEqGyhKvIi8zzoXaHbD5ZXIwzhCe163g+zXK1oxbe3BzIpiKz5Vo5ip425aFzfUt/H6mzYXMgfg06eKZl0sUq7f5dAtCTgNqJv0xj9kAHyXhZjvyysGZRz/le3TIhhyAb6I5ogrGmlZu9jk00B2A3eluJ6i1j0CMF23kfjWbAJuSqiW7dp6TUhBsMLpv0d1V01Z+9etgHYfaVeq1uXEJEFzT6+B6pQvGW9asJ/Wn19lZ2tV4ov32jwMMlm4nvjJJA0mG/jOtMIySUFXv+WXsU5KSlVNrNLzxjoAYVS+iPiBKA9uRP6W6JwmGyJJ3+eV9yU+W3ZQt9bj3j8dNlyjjOTRMk4oXKGZvPo0Fm8k1/GOhMQyBXBG9pPw3z0FMU+tjuzDbkh/Wqnc/d0nWhU8xfnw78liD31DvJuy1jkFLE+ui+/BLVA0b66M9MkzeBRw1sSG8sE9HHVV/5H32DUFdUiwiKLLPxotXqzV49QWfBYxoaSY55gnGHRaoNjl1C8VaFCowrmNYk1zT/WW8rMTXB5HT7WR8dwxUF5RrNajnHFSMQaWgPuUKxl6QauMl78QZGxrSaeLssI4GjJaupDhxG1fdUumnfGNMgZ3Tb7v07FTAA9/Aq2CttkrAThZpoKhzToCZU2s2q/BZQ4gU9KxyvUCfFkuGqaf5NM3WiwTio70zWYNbh6ghfmJJgtidtb+kM3EPgdqQfaH9t40VnNJ4YjxhgwHbEClieTXJwgaMt7zpqaZLBFhQuHMoI4XA2lA48Wk0C0NfUG1jPvBPzRfctSIi/LPCBNkRJaWuoxzDywQ58Suij8Xblm5gePYWnYxO7CJl+PRPyZxTaax8sJuW1pi6sDtyD0JeUe2h8q3QWQ+QAjhwP2fZEI9HvqX8s8kEWtHoIT79SEITEOrnpO9U3JUa0m2sfbFckVJZfrT5cwxHmVWmJ/m2RUNNxj4+97hAkZGOUO7kfPAKxN6WrSt7dUWC3JJvYDd3TsBS17FscqMGWZZblG5k/zWOhd5Ve7bo9cvBWAc+M/1xCUDeSKRqtXJzz8LbV/03L3RKxBXWa+C688tBjwO76zbl25YFSDWxPHo2CMMd1G/jevxMlM2A5GtqOsaUyQZ/sW3wSlwICXVh4vvxz8dZEmLl+DCc1YjYLuD890/AGgcu5Dx1UNhEzLkqZry2TEfZEbyjPmRKQ9ySrSHqN8iDHVFtIDzulpkDgRDqML10z8ea1OxmPTIY009SquD+9gkFGZapqiTskN4aigB4LD70ThFMky+lKzSIBJjArib+90wDDVDtPLTo1IWA3pO+Jzj3T0XakXxjfPEfwRtR7WR6ZwgGyJOwfzQpygrGGdL8pn+nz0WcxG7hOTUIwxsEPbBvsA4Ens1x8KSxdk0DDoI9L361jEDfBbhkOrDNw1tFKqO5sJiGxg3kOPz5ZsjCndXo9/113YEYlagi+XKLRo4Db6c4YIufhZw0YGZ78suE3oQvJP2liIYaE2zxvDdMFRiTumW6ttYdBV3rb6Iosg+F34R8NS01DoIZVqoge35JgJpWabAoI1IMgRLX6mB/fsyUiUQvJnygXBZPQrgmPfaBBh6F/ih1LcBLyl6CfPavpQ0TioVpsO7g21dYhPw0+SfaUs5AL6ny/1HVlg5DvqWp4hyAioO88CjxW5eL1jvwa+QaxEzApvjwe5mZllmCerb4IxjWjoTqNC5kjZSORz4z/iYbU9qZICy24bOalo1QuTJvZ56EiAU7JGtkmBEPFD8xKTFcUpUf5LztbKWMkkkFI3TsN0uAWBAr57yyycQNhf+v/TMKTZBcNaKjruReBV5EKuduOU6CXNTsJGiziwbYBz41fbVFiVQHbGmgqLPOwJ4H7SX48NsDmcfsortnicEZAm2kP+hHzBFEAqph/nWMwJsErmY9Yw1FnAGr4ntwD5SK0jugdSgX2J2aV6LnLCMcht9W/vBvoNtXXZLprfw3n5TTgC+psH9R1BYOQ76lqaCcgIsBfPAo8VvVC9Y6sWv4WVXZ0LG/5G5JT4SbVbwzLLvAjQ7Af3B8c0pD2FNsZ683T0HOiXS/ZKEzDQXahK4kfLXK1oxXqSA+8MwGz5Vo5ip2CMJAiCQ4+uq+C4ZZkK1jfTRMx1oAa6RptYgGzRevYTwgj53BzXEysjmjiNQZV+qgPvTGAgjG/2C7ctzRTQe5dfy01haFCTm8KCg3GNPPU/jyLSdbgUwBuuSuY12MDALsJrqulJ+FlBDtIy6iHQgbVusn7HEIBI/RK2H9dEpXG9at4jWu19jYWYbsJf92yNfc0z2oufEMw1pVeiY+998HX1H+uWSvVJEDnpWvYG6kD4cfBabjfLROhQiW7+N/pw9HWca2eeYsjZqD3VX8pfi2nKalq27jvPLLkJ7V6wPHDR7QGd6yLKEy98pAX17stKlkDEYZUmzl/bDNVJuUb+P5ttvSk5xnLX049ULHGEU6qSwyGZJIVOxz7eAZFxkHeTE5NJqJ1ENm8aP49I0E3hRq5v32HNWI2CxiOfDO1RlXbrV7dRaalATobDb49Y2Vn9Rt9jk0C8KIVCgwvrbNQl5W6bC/LlBMDRIS6+W/cAwGXpevNix+CkEP0m2gPvGbQpoW7HakbwQeWt4T6rWsMt8BDBLuYT+wiQ2YgDy3P3DKAxnVLPzhOpHARhoTbbfpod9XjpGuILIxSxEOHP8hL2LZARyCoSxrftmLwNyVLOY8cs7F3gT9sPL3jUSbUz0jv3FORE6P8ewloTMNwdgW7Sc+pIrH2kBsYTt1S0GPkShneebYAdaKJLk6//JIR1bUvLFsNw5EiER992qgDgXemS4mreYATQXYIHJmquVei86ErqK6NowAmBVtonsimRWTlCogPHfFiFeZuS6ie3VOwV1TPKM/tA4QXVXo8L42zsdcEz1g/SyE3UGUUOrj/3cIlBxU7WT9YwoDz9Sqo2+xTgZekGrlZi9UX52bxu1kf7acB13GLmfrNIoC2MCroz7wHxYNVa1tsXwfREGYgz6j8ucfQJqWb6Ko5sEHSBbtpv6z2tPIE7e9tC0Ni8MIlm8krDUOww2RqmT5J82EGdTvZ75zXUWdXbH+J7Xij0Ha0a/hv7eelozXq6U68MxSiRvlqer0XJIWyOEpaammSZIIBugy6GaelNoEffS9pJ/XElwgZS52XhlGz/Al8ihgCsde1X/nf6WJQRkTP+H8M1+E2JVp5KizlkzETmrvpPnynITZlq8jLSdbhNuSrKH+5xuNkdy94ar7h5gRRQI98D8g25dbwDu1L2OJVAmC7LZrpZhXnkF+teEowAmJldmn9Sw0jkMcVeglP7YY0VyUL2buI8wDHRG+KzRklgQAjtNvtLi2DoBfRawnuSBKw5nCK6G4tEgBmcUlt+fuC9qHW1K8oH42iAdNkWkhKHJJwx7HrWD+IkhCn920OKS04o6EH0SpJX+3jQPMUuuiPHBbEpjaeHe7dAgCB821tnl+MkjDHtAtd2omgIZaQGynuvHaA5xQqyF8II7eBdww4yPu9E5H3MQrJfq3zAAIU+qi+DNLActX6ib7NVCMxIy5KOVous6BH9PoZD/wylBYFGiwsbRJhl0XLiA/6RfcRlACrSMuN04FT9FvZP6yS8FMQaBhP/AORl7U6ufmrcQcGF+SOKM5dlwGnxfv5/pxDMMJkOmmrSfaElnR7vylqJESkpPSr3S5dkrFzhGvY3vgTEDZ0yt1L+IaRNtSJbnmLJkLRp2XaHW8dE2WCQF7IfuzWYWYFv0j/3bJk46JdywntCKOAN2Er6R6dd4GX9J4Y7thjYAexSiiOHQMFRWHtHk8PmbcVhzWLTfppgxHixPro3yymgKe0LwyeLKM3UbcNuBi+3HK1JiWLrS+cQjBXdAs5WizjcRYVjplOzeFlUfOKDqqe3PcgF5S7rY+N5sAnNQsYaozj0OaFynh7T0TjwMBkO/wKKQEEc9HvqC+NgtBD0c4Kf40iEVZ1DiiJOyVHJ2eRukl+DRNQsyTL6U5dNhEGpGrY3gjS8IeUeptN/yWQ0ZbxPrwKDxLRd5FOvO9cg6FHEK8tbu0Cgcb2rX4YSeIGhBIFv/xqWdflp3Uq+E8csnAGRblYHo6jkDczvj8YXQ4z8ROgiNrbOQPQB4SKSP/MMSCWxAhJirj2AfW2OHtaio2iEbd0aknvDUMzBgVYSJ78YtEHdIjIjn1hNyAHKNv7e3gDEfZlG8hsjXIxhIRf3coMVzRDge5dfj2VV2ACOlqJfn+T4CWVKimfXFHABzS4+G+5xuNkEF947zvVZ8HkxFtIa6iHQdelaxg/yObUN2S7KJ/cBvRitYp56fpl01KChYsZ7Uwz4cZlG5n66bYy9UAOTc9946OmBAufeHtVALGGJrvNCskg8gNnKCwbGQfUogS62S3skrFmNO0/SfpT0eHnpM8Myy6zodNlKjj+fWIgdmSr2M8MAhGzZ22v6Dwc0pC2xL+tD+3DxWcFqgiPPHIAFyXbmFqdokWhIyxPap689vCndFpN/zyjNRfFOui+PBPBtwD/DL+csxcx8534uF//A9E2VfsdCilBwJZUiqi7iIP1R/WaiR58gWfgUksOqZ55g9EHZTu5bzkSoOcx/y0rieJwxwTKbOuqFbeRRMCrOD6MIzHmwSuYKxzWEDalW7yPzVP1IrGeCTm6NRdHBYXqOL/dhyRTB1s5Xl1CxFJla6n/DILho1TrXllvBFAQt3ArWd+NUmXjhUpJih1TcDIkmzm/jSPQYiW8T20LstJxJ2XbbW8dE2WHVQosHj2mYVZ0y/iPiJOhdueJG81cHcMgZ9XLWV2MA3A2Ff49vE3WAbcUG/n+z8JlhMcdT456eJcFo+FKCW/PEyAi4bmt3ikHpTZB3ky7mAPiRBfcfU07mOehYkAvKCqIFzMS0Dup7yxD8abEigmuyYDDEkP6HqluPTNwQwTLOB5ZE4CWBL5pbg23QeaEanh7q+XHwTVwrv0qiSIhFvQfiX/8hhFXdDrMjxwigOfkerjpOgEGNsbxutlPbTIws8Gqvd94MyEHNQq5vdyX5TN0a19d7iA0ZGOVKxnN/ULFAibfOIs5VyFjIa/Niv2HtBL0qGptL7Zi5JNhWixqedflpyA/jM8Y91QFUS9ojk2TkDdDfH+ZjKiGFATFqz0OvAORJ0XuGS/t8xSGpcrIipxiMWEyCQ9vbvmy8RYUW5kfWWdiVkROGM89I4En1Irsn9wyk2FijWh57323hGJgD/nfaWNA1iSf+J5IgqA2Icu5Dj3lNhA3nmt9f5miEZZU2xnd/VblsjW6mBpY5mTzALpYv0n1djVR5x+YaogHsALgD62rPIcVMyVvPbvJhvGDkH74rH4hJKKCheuoj+1z4eZlG5n66bYytHcuXOpY0vCGxR+uKbsUNEBHQCq5P61X8baxa9g/LVc0ZqR6mR+9k7VW5V2PTQoywvW2xdpoH/zTlYf0Lshe7IKEwqQ/iWvto6F2g11tmThpB5BndR+8GmkHRUYUWvqPvVYFJFFqnNsJgySkRxnLXgu4JvCCID8tOw3GdIIVHxx6T/ZFxxVayF9Mw7Yho/2cbQueA3Bn4QrZf50jQecgGsju3fOxAtWbGU4c5aalBj9PrXosw6EzBSs5Pzw2wRblaolu3adBlzCaWD/bMTKVdLTPuL7MF2GH5cvJT+wypNP0esjL7SJBJoW6Gf1qRRZCR+VK6cvJQtU2kapZ750yIaT0bqxLbEMh1wUKz/lqcNFA9pUbecu4BrUDQUoYXv6DsVIBKF1v2MfVhzSoai0vtmOks2FaCGoI5wJToTqZnx0ycMaUq9gvKLb0BcOd/xhMXOPkJtQbOUv4N0RyMa4YLq1jFEPkOsj6nFIxMSc9b49qqDckgyVbmb98olXSxAr5um0SkJNEz8mvjDNnpTN8WBk7vkeB14EL2d7N5xH2JTuoPs23BWcBCy1/HVQ2ETMo2u2biaOxhkWqCO/9Q7W3FatJHn0HldJAv5wOq/XVkTVwjhubrCZkgyQKjGo44cTT1Dupjy1SMdfVytlNTpElZqZF6pnbLFMQZhGKKZ7dVhDGdOrY20zC4MNVG78JbwWAoGYgKtgrbEMFIsBuHM7s9/A2NLttT/2SgRZ0iYsY37P2gIbU2glfX2NlosE6iO4pJ3UCoS9p31xxwGaXSJy9XAm2lPaALh0rOQPEcjAbHRq4QfRDxRtYzl1CwbAjrf+aawmRYQdxaynuDLdgNtT+GI79YgEWFZ/Ii1zD9iBD/Fj8r9zSpSeUa6gLjCOR5kRP+O7d0sBy1Tp9XEyF93ES7o6prs3HIwf1Ozi/fVKYOBprXC6t8mTX9IuIe6o0MwBExFqZa41DkCP0awl+WMLwh4TrbGvMkQUCtFsJWZtRItX3EZsZD9wSNdKBq30erULRMmUK2f8MguSWJQs+KWoxcLHH5Q+Jviw38ddFK0n/WBLAduTa3WoZ47GndO0+DS7R8RICBc4MS9z2JANB3ukbGHaxB4DubPwfQITjgy2uOUy9w+EGEQ7ITtxz1aM0CkgPuEeEpKQ6Lc+dAtCho2kPPt+dolCndT8J7w1yMFLEK0j/WMaDh9Q7jJ+tcuNgQ41pDK78o9UmRVvpb9xHEIbkSsxuvGfhUtUKab5ZpZZgQ2o6/VoMV+DTJMupfhwm5bI0uuh6jKJgx4TKcAGk9AMAVBS7+H6sF2GH5W+JD4wC0Eewa3mLyYbw5mQLafhfEKTF9RGabKppsgTyca+tPok3VSdhL/3LiPOFgsD6qmwfIbRhorFvWD5oBuUDQUody1jC0WMhn8qdDhZVduX9f30u1mGRNnGKWX458hEHlDuM2h3igGKEq8iO7MdQ97L5PykoTLNQ1sWrOCv8A9F2JDr8+/6i0HdRSsiKnBKh9WPcX65u/JYhd8FrWe8dB2HmoBqZr0gjobdUm5m+aMeGsufJWUmPTPMQFzQ/3Iw5Q1XDMMr9ewinJWaQz72PKLBTEte+aunuDKOxN2cbOK5NA4CHda5Niq6iMCPFuwg/6zQWNXUEK6lrjQOQR3EquC/txhAGsGp5D/1zkQcBX2ysbzUWVhKk+nlP7fPhgyQbmErMAjEHNW6Ir8yHwbcEO+84H+FyIFd0Ork/LVfwdrU7XMsI1qVjIIvYH9z2kZZ0nFs8PgcGZbdVC7lfifOws2AODQs4lmEWlSsZ6wiTQMfnbE8YSE2joLfBKwn+2SYEYhAuG198NiB2pcqI6phnBMViDR++H5l2IPfUSkl7J69UAgGPTJqoI/G2ZI/J7nyy5iFj6Xi5z+0HZSQli60vTfPAV1Ab2D7scwE34cvZqi2xZ7GSWhrtvyyj0SZVym2PvQKAQhXb/C6dA7GXRMp8L5uV5gFkpT98L53DJQdkb4n+KMLg8/VqOP+5R0XGZT4o6ethB/ZWRfoJf93X5fRlCkhOHGIAtjAqSb9d8yDHECrv6aoxcLBDsT+Ljj3jpcOH+ln6HHNghjRr2RrdMvE2tZ07OesjIvCSJbvYTi2jEMc1XslenaZg5tSqCI7ok3Dns72v6QhN4zBzhQt4K/wSwXd0rtwf7IJkh3QL7c+MAnCQI63/nq69IwHTJEtY/32SIUaAG1l+OCOAx7QLWa8IIuYRxwwIGP8NF4HndEuoC2lCxAegO2gqCSfDI1HuXX9tNCfxV1/uiv6t1yBnFMoZHg1GwIb0mjkfzRJk11WvWD/KJWYldQQr7C/tMkHT0e+pj43zVQLBT0qezRLF4zF6SVlboSOyZpV6OR/+YxDWZxstO2gyJSNhPq0rbMPwpwUq73kbxSJQZvYbST/90PE2pCmIjyg2U9XwT8kfvVLRBsWdPDkaUwAx8gAvCTvY9jWjoTrYLi2jYWaVy4iN3FISdsP9f1mcfPCwNqRp+U7JBiLUwA44jy1iMLamSsjv38JlhMcd26tLuZblpzVbOa4sw3E2BEgJPy6yUOdU6oufTQLl8XI5XescaOeh5/W7qe8d4+A2UD5cTvzTodeFHr2aDTW2MRNLDowaDVNxJ5Sr/aupMvEmd5s4zryj0CcgvvwN2AETxVR1m9se3QNRFrV7+Z49UIBT0c4K/Imh4/JAX02NrxU2RiWU6gm/PCNRh9Sq+l6dk1XTwAmJL1wzIAe0X69520FwAffgK8m/rZOBd2VbTM4NM6RnJNrJLiziQQZhrC/NClIS4OYV3yhPnMOQs2U6mH7s0jQm1QoIjuwDsFOj/d5JiEzDQQdVO60OzHKAZ9RaSTv8kwSHFApZn7lTYSHyHUuvTryTYBMkS1k/PMPx5iUqmW9tFqUjZBtYLwzjN+HD/Tto/60TccNAr9v/3SOBlsG/+J7M1+GGhdotXryRZyHDqruY+i2zcEZF67lrqRLhR1H6+WqMwxHmha9Y309l5xA0dCsoz/kjdQeVu/g+PJYQBxQuKG8cBtE2cVo9qVvF5xYXlIq5f8mHJTMFG7ge3CNS1jQ7uR+o9mS1hHvv+GvQ1EA28Cr5f32zocaxalhOSBOQNxXLeC7NCr9ZtJlvuRuSBqFGwYu4Ljnz4dd0Kpz6H2MkJsUbGevMc6FjomxuTX0MI+QmhHtJz20XgffwylgPHBJxowFuHe7MMrHhM90/LD+NQ3CGEU6qTpmiUeeVOims/GakQ2SbOKuJBqNF9yx42E0sYrUCxr/ZaqhnwcMRX9yqDMbEQgTPnDoJYUd0Jn6brLsZoPWjJaqoj60CIAdVapjKqEdjt5W7CM+/ZgZBZIRrqQ/J8AH2xB+Jz+xS8Eewa2gPuULxNoR6bamb0QY2xvG6aZ65YBCndKuIL4zi8aJkWpl/rIOElhSr+2gblQDB47VrfS98AvHXFYpczggTsPcE29gOLOZ1VTT9PhnqQwJRVnGKCT89o7DnNC7JXz3iILZln0i/XOIBB/JZP2mNaKPgN7WvaV6dc2AjFJt4Tt32Ife1Gm0qvIbgFUIN/i9uneCxwwDPKb/dt7Qz0D7d32yyY3cF7+086APiRCfcfU2LmOehYkAfKCqIVzQCNF7dev2G5FLxDrkbCLG2NAY+aX16DdKgZ8XryZ4tgjDyMF5KOo/CYEb126jrq1XH0HRUSiwvfUMBVtQfiC/owtBH5Vp8jq3Chcb1Cxjp+lUXvmiqKx2PTfNRN2S/aQ4sVhDnNNvJvnjSsBdFb6/4ejFwcfaFa3n/PCLFJwV6eJoc0wB2ZNutqvwWUOIEnZ5oK0IQMfIALwn/7LNwpgWKmWu88jEHtRusCsmndOOCba/r7A2XlYQxCmwKyfKQYhHePNvdZyWzNGvcy4lx9WVDbI5+jr1SMMe1m+3aiaERR4SaiRptEpB2cNqIH01np3UwbSlo/1w3gfd1S60uzeNExuR7mD8Ig/GmkcopvnzRZnGDLkvYnryyYUcVG22PDYKxRzWrXMqPYxTW5Mto39uFpjElcKs4fqkjkeP0awk7HPLgxvR6yRvtE1CHtUoY7Y8U07fyhIrY3g1TU2dhrs0+XPNRp0VKGb45csDGdRtfje4ABGRjlSsZzf1CxQIm3znLGWchdyGO/WoZ45RTUXxOPA5GYXVyBdqob83jwZYlijj6OFZChpTaSI7okmA2Mlk+Sfxd57NH1As57+kisTdF/hlffDYgZrWa+Z+8ZiHBkhkPLl6dNiHWRTvouy3SAUfljhiOPHI1A2UPCSt9E1YwEz0q2OuZh6FnlT8sKqlH1OcUixr+bbfE5WHq3FsJdGI0N16Oifsop/BiAN8KW6kykZcVOnjOnKPQJyC+/A1YF9PUcVCqiD4cF2IWpXqpji2C4Pegarm77VbQxoRrGTgLYQfmp8XrGM/cRwCHtMvtHizmEWaFatjPHeKEl8TPr3nakXAg9oVrGE99x/HWoWp4nv1DpIIFXyj6/PJgBwWdPalPV+aB9tW//Gpp1+WmZYoqjlzGRYUxyw3aqEJVMpdO681cHSKw55XLeE9t02VCsOgo3+0zENPgDjzqnZJw4Fc+T/9v/WJRlmU/CY+84zUXhJpN/j1C0QYM9ccOaCLmQSNN6KjbvEMRVjQrqBuMI+TGhVrMbxwD8GaFSmmebfRGBedbmX16DIIBl/WfDCzcpuEmlQsZGqhHYec0SwgPWySjASSFm+wu/TOARsEqyZscAkAGxD4pz20W0abEa2k4CyXPWEk0jinvvTPBthGvrT/s40C2NR6sTP9gdLcRDru4PgBUZGOUbqw7vAb0E6GvOcsZJyF3IY79ahnjlFMRfE48DmZhcmXxTwkvnMMRdgVL6Yo4UyEH1b+M/wzDQGOGyRxJ/BiisDaFekg7/BOQ8xW6mOv9IqDT5do4rsxjYVBHPZ5Kqq+jETMlek3+bQM1FqQLOSptUgH2ANuYXmx3p+EiOXho/+zHgdcFa6gP3Sf058DaTE8cAxA34e89f20ldnUCehuIjt1nIfYx+xlPnCKUF1UOaW4Nt0BHJfsJHuuUEyWwZYtJfs1yVSJWmDrbPIc1AyVvLbvOlhJytR8MrbowAhJiYZssilmyEPIgn0rNGNGiQkUvjNudwsWSQA9rSD4ARJGGsS6dDLnARQfAThwfGRa0QuCrrGvZE5RTQYmrGA53NnCnII49TN4n4jTROo07CSNlI6HPjP+JtkT2pmgLKqiPF5EigF+4LvgmtUTHGczb3KJwl6Fvfe3d0nWhk11vL2qtgtFXdF8Jng1ztRbU+ui+7HOl53QrGZ9MwjOFMc2IuBu8Q3ADZR/5z52zRMblP/h6LONxN4TqzV9tJXZ1A9q6OV8Zg7AjBLvdji2SlBaFGwh/vKOx8yC6i/tvRDYhhJQ6iH65BsKz1W6MS83HFSPXvuyvrRLw5gUKS0l6FCdnBjTafaqJQEF3cYupT41SQNJlan3uDFOUlzQ6j7lqIXDRk7TLeGtsM2FXZTtcz2yCsOIkn+muzRLFkiWMPn0L4wahhtVqaX+dEhWHcRqojmyjQHKEq8jOiJIwdoL5P2ktOKKwd3QrqVv9E3A31I4YrxyTVGPnyoj/3QMFoeMsO35fnQJxwyQqeW8d12F2NT4Yvux2gKe13xnOWCLnkHMdvEi/XGeBp3Q/+c98JxDmREscblwSgRYxygga6aRXxQlWf5yKyOY1ZxH6aR9dopFSFcp4yo0ToBZQm9g+yzE3MYSU/7hOrdO1BLWqqD/MsgFXoI4qHqlCQPKfdhycPgHCIwPxuxkPPENRsyWrOF+8QkESYT+NKhn2xJZVe4+pqzFxADeEm9huWefyZwU/GP7swvB2xR/pH1yDsUYU6W4Ji4MzlbdVC91uLaMR1/R6mSocwzAWAesoT73CcHaXbW5pLW03sVfVe93L/TNhIxa6SV988sSH1Vo9z61DtaATvft/frz2IRfBa4luGYPRh4Qqma6JhoKHFfuYf0jnpiGzWXgIPpxzsGeUL/lOrZPExDU7aV9scyWi1ooZCi1lNyAzLkr5Xmy3IXdku3irbFJAhyH7WX5dMxHzIJlo77o0B1VxAE6c640zIUelb4n/+MNQl6Bq6J6tE+CClRsJuQpxw3c2VOrpyy2zEUdxiimemBMhdnUKGQ840zDzVWsvOAtRcCA3xXqpflkDAUfl+yheDNcUR/dfLW690lBmd72vKCujdoQVlD8J/0nWhaUHD9w62dMgt8UrHPposbC3Qzx/WSyoovA2hB9p/xkiwedAyxgPvCLQt1FKqd/dBiExhzxP/hqtUrH3pC8tOwyjMdbVWkm8XOKRd5fb2b4es+ZVFq7MaJtpJuUEsc/YD92jAYZEWPj+zhOgcvBpLX5osBPgBm9+jXoNxjQT1P48y0nW4FMAjrkrmLdkE+TeTUt6YDKFUICKvSrZ8nAC8B+tqz3HFSMley2KyWYV55BfDXhKMAJCZXF+Cd6sY8HnxZopjjz2NFJHagm7TbNRp8VrXk06dWF0pcR6qT+tRzUnkWtoPg1XFGSk3+g+zPaQJnW8T6nrBkOQtjSrfW8dM+VXdDqYDynyQDZlr0g+nENwdodoSwlsrOexF7QLeE/No9BTFEqJK/yCcLdRSikqnBKh9WA4S39OXINlYyYriastQ5FixVqJLj0WgfZkj8vMHhdjYHONLEjfrWPVJhUazS6Nc1AG5CtIPmhH4VY1jpm+2aVHIeM+S9mvGYMRlgVrecuJMxTXodr4aqhHYrXRv3zriiWmQbQQjhwNmSIRFrUbDW/cUyFT9JpMitg20aaFanidT/EmVhZlq2nfb1PB57VYaQ/tUIG3UA8qW2znFYJACHutGiUggLb0e8ov/eFhZrFOu3o8VuUS9Y7savkGsRMw2b48HlZmZZZgnr2+COY1o6E6jQt5I2Uzgc+M/smW1PayaDotX5hnkHYEK6kfHTLB9+QuPbve82SGlVvtzolTYfBSeQ8OXm1ycKawzwjPvAdhRiRqiR48c6DTgNqIH80C5vUyPDi4nwgigaeUSwgbjXPwghQP+V4cksEW5OpoKsmn9nUCCludvx3SZWZFDynPPdKRVkH6+W+9s4CzxGu8LJo110Fl0Kto3q3D8eeB74l//IYQhrBqaB+ppvASVO4JOS8Qo1QksI4NSwwjkLfl30y65j4k4yDvvPpo0wDHNW+vmd8HEBBHVPt53kkD0TdlKizq2DLQNuSaqR6f8lFGtX5vKCow0uCCACidTzkmJMNGzgw/PaKgN8W7C99cccBml0icvVwJtoT2gD5NKzkDxHIgGx0K6Ebkp6Bf7R+YRxWFpx1Kawp8twTTAa8pujjHsBPhLj06TGeUw5XezRt/92NBYox4iL9cMsG3le/ci69SQfdU6yg/DbfgBkX6KQ5ppXMxI4vOqP7Zg1H2Za8pHikTgOIUuuh6jsMR5/XLDC2LlSZFdwWK6R7Jx2JHdX+JDkwC1BfkutnfDAbRBsU7bagrtVN2VpWK2N/MJwEHwY5Mis7CAGJkOmmrTZNAw1QbL3gblDHUp4TbaU/8IyF3wWuJivgyI7Lgqpm//XIBtledn9hKUrJgggAomNstY2WiwTm6KwnWpAfFeggfmLb0BWOcDk18bLNQZrEreC+pI6Gn5PqoT7hjMdd1emkPCXblgENtz28O/fEhF8f7SMsIINU2gR89L2k31cOA+42KKPKiZLcpvGjqqVdQImCf3eusZhVCxQr9azigNYL1mxhe7bWHIEPquk2biaGxgwS7qdtsU+CGBT5oOo3DUDeAmnh+q5QWQSQAq3jevGdgd+QfiE9Mo0EnpC4onqlDkUbBWgm4TzCCYkeV6hl/zSI19+WaKU/o1hHmhG6Jfg3nwLdE67+JC1FwwLfwK5nuTVPhZhFryD98Q7RnZH/pWt0iwCIljX/ZT5ZjdXeRq7krKFcC9VA+7No8svFmRb9te+6DEXdiLAsJ/F3D5CeRKklf7eeBV5Q6iC+oYjCnFBudz93SdaEDLT8qTp2i8dYFfy07DKMx1tVaSb1ssmN3Be/tPOgD4mQX3H1t65jnoWJgPygqiDc0AjRe/Vr9hsRC8Q65GzjBtjQGXm5tnmiWVbYA/n2sudbgR5T6qD5t8gBHNH99i4k1p3H1AKtIS4xj4VP0avk/3aJEFzR6yN7ZQlHX9Q4pSZ81N2aW9Jo9ay+zEKYF2zn6zMJB51V7qb8I0oAXBP9raSvlNEHnNH+Ibk2T4eOFq0mKHAfwRjRrrZ4tIlDCJM3+CZoys4W3ZQoJnl2DpYf1/sgOPQMxYoSryIvNo0D392x/mawYR5HzRJ9Jn7kGJURm/yw7OENgFqWKjes5cWEhNz1/bw75sxDWBAuYn3y3YQLEK0i6bEIRxmSP7Ft9A/ehIk0oC68swRFmUS5am60mFeLFHs36CEfBA8C+SFsowUP1Iz9f3W8ohlVE0T8J3uwSAAb16yi+fQdlc+aLuM/71WMAdRRreH/JIiGHoSvp/z3iRBdkjinPbRbQh7XKOW2PNkf2EqXKOM95YnHmEYuZ+slQZfb0zojf3VfBpwQbX4l6MXBQR/Ar2c4sImUnxftczvzitGcVyxhKOeNCguGMD2grMtKQ8gAqnU4toxF3tcqY/l2iJAMhy1nezbOhR/CcT5g8z1OA12Vr+E9t02BTMA44DtwTcJfFioveXBJwgYMsT+8u+ZeFpgU7qa8cx0XS5CoIzj5CcMRki/hvjPP3gXNdPG0Ln2MBc2Ua+C6tknDW0BtpWizjEGLVOnkKLKV2EEd6us29bQIAN9BfKK89AoCG9Y5oDp0DAePEihwu6+VjAQRV6+zLjmPhFrEqiX49hhFn5V4pz7xzkZbRWtlNanWHIkbFqwlbLXPhsyT7mD58QlUyZDppq0wDMbcAKu/pK+FxAPdQKsmvnFLBN2UvGc5M4vCmcItpvh2GkUIm7e4YW6ZCgabFzyl+OfJhBzWL7B7tEqGyhKvY73zCFMOgLG4pnNxDxCbFqz0O3XORJ0XrLB8MAkSGpRo9zt1DsJVjHV8ev43mIXYlO+lvzfdgZjVK2bps8tH3oNv4HwwTF/HTeXhov1xitSd1e+m/bFJUxxQK+D8IgyHX5IutXjzhZ9Hziq6pLsmBgDfEb+2OHYOAkhXuaB+tEjCTxAu8LuvlYwG0VEvsy49yAVbUusnvjCJkF6SrGNvtcsEilXp9qFtkB2dmtPp5y8lhMTc02llKyQb00mTq2K540oAXACvPOApF4SC3cCq4X/xDwaOFm3iqHAMR8iWL+G+ZJpMm5b2PCV9yUkHyJ7vYP+y3Ibd1/shu6fIgN6VfjN0cggEH8z3bCfxdl7AXRbtZv6wCtWcEKlwezSJx9/RqmPqcIqFVY43vjzqtMtDzJCv9/nyzNReEmkkqqCKRBwDaiB8II4dwEjl4yL7cd4Bn5ZrYbhljINc0X/kufaMx1jXaWGotVYMxg4qK7b99YmH3wfhpDjwz8FYEbm0L2eHhhyTPvCzqFWfgNdB72N7cB2AnpTvJPj32EAbUPijfDbOBthFaSVhPNEf2EqXKOM98VwFnQYopnpgSMedFHomvuNMgZhArTzlrQXEAJ+T/bQupI8E2tTkIvgyDEVdnq7l+LRJBBsXtP30u1mC1thWaCT9so+WHdfrY34zDJCa1GhgfiJJgNjdt3/19DFewN0Xvaf+ZIxAj8MlYnt0y8Pf0Co3OHUMVoFI9X58KrYNwtmWb2a4Mu08ZUBrJDoxzFSNEyyjbXLLjYHP9uAytPHKwZzQv+b9pYmHmhVtojliDgde1npkePDRTMcNrCviaLMOhdkH6aQ85EhDm9av8L/3ydNaUehje+1W3UTCgqSlrjTOgNwEqiE/sEoEnpC4o3w0yQSbFCwidayXnMkeF6jnPfEI19mULeFrNYkDWMCqZLmyD0NbAK4+Zy7UgBKfk6rl+HYOgB9GvGN78V/B2Zeu4b51ToQZhrXs4O2Ii8Pexigk/PQIBw2RaSA9Z8vFnseu5ryiTkNfXbQ/5nQ2DoGcVGig7GSGVZyQ6yR/sg7SGpcrIip2ycfEiCQ+OrvmyQdYUK5ifPUtPGVUuGb49InDX1Zr8nhzXpmEimXhYT01jAXZBC8ne3aNUxnQLaKoso7EmJOrNXIz1pqUDaqrtv22TkTMEu6nbbWLRVkH7Wb+8oxADxevJby9lpkWQRnupfq1zMeP1C9mvjJNwRsBraA/8BtD2FQ4pmXvRB4dG9V4o/7wjhfYlmmlP6BLRZ1Vrve9cM4SXNNqOKK8EQQD2xDqpblnn8gfVy0j/XIMQEiRrGDrdsgA2dJlvuVpWQ+HmwYtpfpzHIMeRG8k+TPJxBtEvSa9MA5Bzo3k/OYys4yFnFduNDy2ysFdEjhjvGGcF4+friS7JUuHxcl1eSk4t4wWGFfqNGwlHQUdFGknPLHLD17Q7iA4cs1eAByjb/Iz8MoUn9D/4fr0zVMZ06txufGKgZ0HKab7sMWZh4jrabbQBthQyMT58yjkS0PZR+njuSeOAxoTKfC7rlDPQJUWfuR8cZ2GXESuZixzSICcFOsnL7AJR19FbaSk/NWcnd+UrSZ/pYzEHxMpJ7g0m1fdlCniPHJfAtsAru2kbFZD0poVrmG8906HGwWs5Wh5y0PZkmn1L+KaT93VNO90IIqPhJuGKae9dFyFnkRooT2nzINeBOhne+JNBB/dsfxnMHEd0J6U6SDv8crEzFPoJP7hjYNbFmkkujZMVZWMt7zpOnOMQx9W7WN4Zg3A2kBrpngxzobcA2ujPPXNHIAfpXIyNzOORx1Vf+b65YiG2hVvI7nzH4ba1rn1cPWWjNBe/z7yaLbOh98W6Cd+FPM+HIftornyjsePEi7hrqiVn0HSEuvh+uSNwJ6EryT/ck1BHsK4p/3wCVcfkerjoK2Xjd0eFStnr6WMRF2GKaQ/sQvC3UCqYzxjSgGeUb64ZuxQ0QCelKol/jVO1w6GvOv7tQxEiJBrdTj0z1Vd0nT99CxKzhbcVm0k+TGchxzUqWS6NAoESYemYzp2zAHdLQzCYSE2SsNbEazguySORh1DKKN9sUpDWxH7Zjs1iseE3+Q9urumzYQdxaSkOXUdhh/Aa2W68s8G3ANqIa1lHYmQ2CXlI/00jQXOBLz0NnaPUxjQLGC8Yg9G3hSvdX21UFyAjO36o/q3XJHIhPiyKaRIAhsVrLOqNc6DnBcsYv0sRNzBUFd98LswDcUekCr2rHNMxV2VbabspQqCWxGtonWsl5zJH9Vpp3gmzYWZF2l36ztLg1lQ6YcFDQvSXBaruSS8A5UWjtWsZH91SsBOFejiaHPMBIiW7GY6ZBpFGxelvSFsjc+W2NWttbjyzMecBGilOzdIxB7HreC8cx1BnUh3b7ViIgPCn0StZ/xxioXcljhj/7LJxs+QKWZqcE1FVY23vDt5N4nCmEWsZH2mDoYf1Wy3/LKLV4mGfyb8MM+cwEjl5CC+tZ4E2RV/4D91z0AeAG8ie/BMBMhHKib5ppXfxx39v7b8N0zEnVNodjx3mwVbh+yiu2eMwxoTKbMupcTZB9NWL/C/dwxGXFXvYSxxTJBcEjii//YIVx+XLaSn70QY3NlG6qX58QjUTAU9LCs0SAPY1Dokv3eKEl6RPr0kr5TRARuT7qX5MN/E3ZS8YLgzDoVIkGt1P3OIBt2X9Kzkq5kBxRsXLOPsI1rWFxEooStnycMbB6ZjOnbMAd0dsH1n8HLKRF9Qfaf79c2H39L4ZX3w2IPf0Coj6nCKw4ec9njqqiXYDt+V6WM95hiXz4BqIymxi0ScVm5jbuCFHlTNcGBhO+CPhtxRa2X65Y2AyFVsMbT3TsGY0+9muzfGjMZI7fqn+vKNxVkUKDY+cNsAG9G5pDt0jUZeU31gfW7Q3EZXQb7g/bWdgR3V/iQ8MEoDWYGsZj71SYPKUGt2rG2RH9tZBujmv3DJF9mULPR4MQgDGMCppHjg35FN2u8toe4UkQIelCr0vHffxB5VbrM9c5/EXBBrYDv3ScRcRaW9pG0LGoJZ1m2k+KfOws2QrWP4tc0DWZXp4j4iTcHfDnB9dfN3nsQfVO1mPrBeEIhHOGO+cAuAXBR7Y/o2ScJWHPk/+Gq6ysbeVq1m7LwMwNjT+GW9YI4H31J/IDh0XrU0GGb3d+tjHovOhKynfzTPT5gVbaJ7MkyES8G67yiyFNwHzqpr5XmmDNWfl6givnGbBhkTOjC3NYmGHEJuIPj9kF1FkAKuYP21iVQfkb4gvnJYQZ+UqfI/9opXG1a4pSZp1h+am0bp5Th03AKfEy/nazVKRomQaeQ8MQoAHpMqbaSolJEB35W9tLC2DpSf1eliaHAMQIiXLaRrdAmBnYX1PKes2QoF21budbn0CATc1XsiO+fMgptHqCf9cg5Tjo33fTX0M81QmxauYXs0zYSMVykju/KJ0h2VbuZqdstWhkn2PL2qs8rG3lTpNGy7D4ULFOkjPKCIQ00Q7OdtdA/dxcpmcS+89AtH3FRq5e4wyIJZQEdRbCRb1g0CPvbtooWfBZ3q7+JotsnBWRQv53kwq7hmB+rjebbLU1oRvWS+68TcRlLXrOH6pIwFWxGsYDwwKPhhlXinOzVKRl7Ru7ahbwQeWtoVKaBssU4EGdUstHgziAbJkOmkeDFORs1UrXjnbQXEQRvS7TS/8R/G2sWs43iyn8PbAi/mq3dKhZtT9jn0KAhahhtVqaE/9N8WFVeuY/1ny4Dex6ghfmJFw1tOpPxg4Sdd1AoAvaD7sc5BHQMrITr1CcbPkOlmeeVcVZGY4C35fjeYhR3UKTTstk4FSxVqZqmxCkTe1ivyaCRd3saPsKQj7vVOQB4WbGVuNUwAWQBrIP0zTBUYFWngPbfRTMRMbCviaLZch5lUrOWttktBSFMso34zjEJPF29h7qlW38ACgqcjvncNRU/Wrea9d9hFXpLsoT/wCgPKVqk2sf/CCY2Kliqkf7SIhp8GKGZ49IkX3ZDupv62S9JYUq145S4Q0Qec0f4gv7fKx04QbCfoccwFCJau5fi2yccdlPZ/dC1PWoIdlm0kL6fBhBzEauA9dpmAWdLupn523ULfTjc4pLXimlOKAHk0O/XNwZ9SeGW98kvSHFBv9zl3CEfGDDVt+flziwMYRrwjP2YIRQsQLOappd9TDRCqozngjt4F3DakZnvgisXelz/nPfCOQVvRv+L7do7Wi16poDwmll1UCOsr9vx0SpWYE29lf/CKQUhWqiF4dAxCG5a9YP0shN4FkhM+43+kiIYehKqk/DIJBNsBrWB8thtHmwVo47Wsl43ZWNJ4ov62SdRMmqzkOjEMwwmTqeN8Y0vCHlHqbaStkMBGDsW6MK23zkUdF+/ia+BCw5nCLea+9k6AW1IVBNppGQuEnBdsYL/zXIRZRG4k/jWKAUoSrvN7sw7Fjo5xuLXwsM+DnxB9of2xjBWflmzwfDRLEh4XaqJ+9AxVFYakPTs79gpHXYWpJfg3TNRY0Wl3/LKIRBzXvyI+8Z6Yhs1zsSd/tA9UnBZsZeiljBMZk6+kq6IP1R+X6iH59lEfAd3paSfonrxRyQT4cmkkSoOcx+nwuTXMgh+RrSWurVbcQVNXqLMuPswUGtavdb8wy8EZgarm77aIggpV6OZnfNSbiRMSauc889wTSQYnITixG1faVDol/KNCAFnV7fxkqRSRB1yTrTS+N8rUmhDpcz1yTpGYUC/murZOlVrVJbkgr4wIxVlFPK/sMg9DXpV7ILp3igFbR6ghfXadRZ1dtKwmcuKOgx8ErmA+tx4GX8MsYDvwzBGPEnh3urZIw8FNsO1vtHAYBt+V6WM9/EyUzYDqtK2k2pSNku1h/HLNHE6NJXeyN2Tel40VaeC9Nc/DXVIsIigknwgZVnpt+3NWjMHNrfqnuzMNwR1W/KZ4pEhDnNa5pbg3zpNaF68gf/2WmQEBFi+g/SSJRllV/TW4sNhFXdD4ony1T8RKUKtj5q3EH9lfF7ii+bXKRp2GLGD6cQvUSZ2oJfnjT8GZ1C/9YejFxACfgKrm+zVfxN2UvGP7tc6FHEIqpzonC4UchSU7tysZikXY02hk9nbcEI0WuHRs51qQG1GpIH9xzQWczndss2G/jMHOFy/l/fGeAB4X6iV8NRiH39H7bvsxyMWEn+Q9qTt1CMMPhanmvPKPx9rAaDf9dIpDHENvoj7xnQ2PT+Xhov1xngad1T/kP3TP0xiTq+P58xwVnAQstfh1ldmAzKNrtm4mjlbIAzw1LTXJQ9lVqiFwdp2Vz5v4MC29FZoB0hLtYPs2zkePQj6uf/AOEFvU6CE99dtCGBWqZ+CoBBgYXhe4pr33z4YMlu5hOLVJBsqAqmQ8I0oAXACqf+HtRcTC2gCuZ7k1T4WYRbk2bOBMBBnWvDU2dQgBiJX1/iVpGQ+E2cYpoH/nyYXYlCgkqHbIxFrTL2P+YkhCn92wPGawYorB3dCupWxkCVaag6ijf7TMQ1XUO/Gq95vSkJxnLXi49UmEXxRmZuwgnQ3OAPt3ePaOBJ1Q72d/M00NEly44yPu8U5HnpVrYu43jQAZQHuyrqZbFRuVKCZ5shTfVAgrKWI55giF2JavIzlkSQAZR+nhfrbMQk8XbrC6bledQNMQ7WFuNc6A3oc+KL5xTJBbUOvh+jRPlx9XaeX1rJecyR+Xq6U4ZYkF3cYppTj0S0aJlWgkbTeNAZgTr62mL5YE0Q5X/SJtNMzE21FtKXlg2VEaQXuwa+QaxNrVNL6nrANLlk4GpTFspNwHW5BoIDv3jILZ1D2175r9lAjZ5+pw5aKNAQ4S7mF7ZI7A2JYroz61DGKnq3tkebbJwNWO9HzpOvXMB1zUqnf9dc4FCxVrt/nzCcKfEiuyfDUP3gHfpenhfXWKh16ELCUuMI5CSFAvIXt3TAALVW61fbSUzMfOaiz2/bQOxh3H6aQ98VsEnVQtpGo1yBNdEilkv+4Wn4QBEu8g/HceFJiHqPU8sAgFGxDi4y8jm8XJAX02NrxVW90ZlqsmebfPxEwAvSw4s8kFGMCuIv4wTkNNVay89O2XgYYfgKxnLbENxc4QqOF4M1/B2xM/oDl2WkSY07Ts4OgLT4Yal221v/JNwo2WKLB8tY+Qntbt4LyzSZMOgLb9dfGyzgJbUL2h/DAMwU/DrzN5IQhBH9BvpnA0WBAVDidp7Ool2Adaka8nvzZIhhjT+PFpOs8DTRCqIHw0Hp0HD/cjYT80XgTZFX/hvDTcRxzTr2K58VwVFlUoIai2VpyBSSh6prlyjcTYx+ml7bYOE8jQuqZqt04DGlasKv+9AkyHAka48C0kDMIb165mPDYKA5xBPjKx9s4DilTq52DoVVkJG5Sptj+0zEUPhi0hPiBNRdjArib5t4zBzVVsvnTuFYASm9KvZ+2xzAHdFLxn+DYfxJqSarU+dQsHHAa3/2EsjYvCHYYpZfjnyIKeUGpk6+fDxYoULWA+dp1DHU03PSOhMs1BjhQt57skjYZZUSoj/iIYBVDGO+d78EnCBsyxP+msMBgHntYtJb83x8VLhvjubWAZFx1Xayb+tQ/NEkrlZef+cg9EWIS5dDM3iMZbEa+kueSfgBlWemT58lCegY2qOqM48tyGn9Jt5Tvk2BDY1Cim6qED09IQbDC/LNAZB5SS7fC79MlUHNdrpP91W9BRkm3yO3cIgllUeKRmLxHN3BiWrbY9N8iDGYW9qXkxC9fckqt3vLEKgw1VbXkmLlZA0p/Q6GBttM+H30WsILlgSgDbFzy1OLJO1V2SNf3laU3ahNjXPKY/8tyGnNUosHx3i8GJB61g/iJOw14Odfp18XeezZwQKOd+NMsEzFcqIL0wyZIa0TtiOHQYgoePN7yqqiXYCx6U6nf+tkgFCxGrpHjgj0QcEiux7X2MnMKcMCBmP6CLQF/XrjS/dcyBCFHupX2wSgVYd5JbPGaW3weMr3qj+2YIhdpH6aQ85EjD2QfpIfu0SYIMAm0jP72XGUFVwqsg+uSMR9xV/iU9MouE3oGtY2+2z0ZZ1Cm2oK7VTdja0+ni7yWFhB+WaWQ6MRhFnUCp4nxyXwdfUf6+5yjQ0pKSEq90v7RLFJ6U7SCodc6FHsIr4Hk2T1VY1jZ5oT3LT5XIk+6n/PXchFlEbuO88wjTCoS9qn9zXULaXbA9ZvIwzUFOEa+lb/GKhdyWK6TsYYWAHsUr53n3mINFz3E5KT+1GITfFmn3/rXIVF7ROGc588tXmBC/J3n1yliUyTfgZn+gigXeUCzl7jBOBhpAauO54gzG2NZsNui6lp2ESSh6pnw0TwRMEa9jeSRPgRxULSWqMo7TWhBsMLxv0dzH0FE9cDFz3pSfF22kvjYKA5xVZCJ98coGCsPudiFplJ9YWlP4MKw4jgNZ1WxkPjEe19xSq2M8Y0oAXACt/mdtU5EHXpR+t600jAWYRTrt6P1NxR3RbmV+dlpHWNJlvSfuSFqDmxct4S+nxsMNkatkqHKNQtmWfSI/co9QnwzwOSe0ss3gJirpdDy3TYTaAy1jr/WIxE+QKWZqdosH1Yx1fHr+N5uWHNYtN/B0zMDfk6238fLOl5DSLmC8Mw+NgQxxMSG+tEsUn9e/4bw03EddESqg6yKclZCSbuGos1XYFA+quqU98pyGWdR8pn10iMUb0vqwurbNwxpWrDC47lGMBpFTr7C7No3BD9T+JX+wiUIa0+thrCUCApsR7vagqFRc2F4G7WZ4ZYgHntc9p7igTUWa0fm3tLCMAhmQ77z07NYEQRvR7zS/tUtAThCpoXixHNGbUb+hP/VJxZrStr23vVoaDdtSrGX/p87CzZFqY3t1igFKE6xguzFMEJzIpPnlteKMwtrEr+U+tN2VlgMoIy/yiccal2jm6ndKxdYce3qqKjYLRZ2X6SW/dYlPGVSsprigHIFNl6pi//HOWJRapWwgunXNRV3RLrIuMI5CSFCsIjmwSodYlLpgueaUnoUd6qlj6LPIB9kWvDUtNMjBXgd/Lmq6jwfaUSyg+6zE3gWVwq8jfbXdgVxVr2Esc0vBT9Jt5q+1zgPfVqvn4Sg0pedKlatlvfPcAh3VqLR+8g1FyZLvNC05ChJYkOptoajXgoNO0e5kf6QORdrQria4M295ptb/pni0iwMIk7Zs4C2PWoPal3ymf7achpzV6OT5JFmLX1M9JnuyDEHaCWT45jIznsEd12y0P7cPFZyRaWE7YYkB2wUq5P8x2IeFyrDt+Xk32IQc0C13/zXIlFuRKSRptIpF3AD/sW39T82HjHTgcrPyioHe1e+hv2WMAtzRLrG9sd+FS1bpprmmltyHi7kvpPr1jUFPh+ZnfPBJQ9mH7KK7Z45AnJMrMLzuBNxGQRLuIH3xzgEP0W91vLDLxVtSa7I6dU+XGdattqZvVU3a2wbtpD3235dPhqf0f7EIBsmVqCbtME1GmECu/GSuVlEC28CrJrzkDQbbFW5ie+BKwdgRLvU4d06ASJU3/SYo2hqD20YsJOwzCcKcx/sp+7TJxFpWrHN78ghQm0/x/jXyc91Qktas9D72zxWf0O1wezHO0h/WrSI4dwsHVhx7eqoqMknEndVpN2ow3QCeUOrmuXWakQ2ebSb4M89dwc1jcSe88d4C3NRrdLv03EIaEX/j/aIMRotTKiF58gUP1I1q66CoIIJVERXoI371i0VZB+ug/ueMwJyTPWX9LJWYlsES7WGuOE9FW1At4FzLNgSP1KwifrRPw8pXaOMk/NeeHAqWaed/JYgHntc+NHD1DNfZVe7ivvAORtmAr7/l/BQAR47VrCX/8J/BndG/Jnx0n8EY0u12K3TJ1V2UtOzhLIqPhMiT72E+9Y8HzZVrZivnw8WKEqhn/LadQ1vIpPkn8XeexV5Qfaj9NcqBH5bI2EG1WIFcVqohaeXblghNpD49O/VJxwyWb7f39kjA2lErx0GOzteZEysjOeCNn8AJMTKys/KPVJnRbqH/ZYjCWBCt4PmiCocaByklOvUFmEfNqDqmfuYPBl/UfKZ+NVsFWla5o7n3TUBPFm0kv+kE2AFTUSvh/ySN1BvWreC/sszAG9O4of4lCQIJxWRlZu2EHhiKk+ql+HTcA93V6ad6YEpHnBH6Ir7wThJeEf64pu1TkQdck600vjfK1J6U/GO4MI0SCAE/LH72TsMIk7E8pSyNmoMY0vyhvHWNlQ2RaSO9NguTCh39IX93zBCeyXY9ZOE5zoXaleznr/GN1Z6SaSRv9IqDT5XoZX51y0bBDfDuabXxm5aYFOmlvfPdEt3A6+Q0sc6E2cP5pK30S90GTXUkMihgAwaZEWylfnCNFYhVbeDotg/E2gcqJP230QzCTK36Neg2j0SaR3oo7TlJBN0UqGD/Nt0BX1a9YX1uFYwAkpOvpC2kgIYehK5kvzFLwhsUrCJ6ts/XH5UrI6F80R4JGFVrY+ywTgeZhiilP7MMl9xR+iW9cl8GnBW9raSvlNEGXQCvJvykBZeOEW+zMiBKANsXP6W7N8iVXZVluqfojZqCWdIvYTkkXIxYhG/gPjMZhttTfjN68AhCjo13P6Tzd4yDXZB+tD+3DxWZUSkj7/PNkhtQKKM+ptiNhkh0/bqqsgjAWEWpJfzzHYYfwGpkPGCJRFnWfyG84IyfwBw1IuE79A5EWJD/5f20n9OLQOWxurJKBEtSKaZ5ppCexV3pa6W69Y7BWRNs4z5w2wVaV6ywsGeMAI8R7qWur1dfwAEXbOD7JIhEWwSuYX6ySVBeUmwxr79bR1kFayVgvNXeG1kXOKM/ZY3CndLpdHt1WEWcgKmkeODfD19R6jz07lERBl0T72G/tkxFThTvZ/kgTAIIly2ka3XIAFhUtP90KMlKBdnFPKX/ttyDH5QuMHInyUDZh61mbzFMANpIpPjn8vdext3R/jSws90VGNJsJT61TYbPA623ujFMggZJdW1vqjyJFhmXrWN95g/AixVrt/kx2gfekKogfDQenAWI8ONnPrOdFJ/RP+F8do9TG9EuoKi2zEZaEuhkPDfFmcfd7e+muzcfFZfSqDY+tQtEmQfroP7niYYcgm6l+74E1cSUEKyjLjRNx16ErGYscMvQUtTp5v61TRQKUW3jtayEHthfk+nirLZPl9mULPR+MAjE2MO6I31xDhJ96JG1JajQ0QTdFf4gfPVfxts1FFxocAxAiJfu5r5kmk0IlnZ/oC2KjNba1bytOLWIQx5XeyW4NEyEShfuIG8zzoXaHbc9tfL3ylCfluznPvBeBB+XuGH9tAnSGdRrI76m2ItE3PT+PHm32Iee1i031AbYkEgEfHPpsNoB3FMrsn8xHpiGzWXhov1yXgbZRC0m/bSf0xNTq2F48Z+A2xSvYaizlkzEji2uJT1mDMRcVa8i+KROAlkH66N/c0xTX1HscL3t0dzHwRes4f1nHY3ekawn/+MNghzSuKA/8IoXGZAsNqXvUNgYXgbrZay8CIWdlmv0b2XYTBlVqec8d9ySUJKu+LTtFhEIztVqpvi1WBQNBSyg+/FNhJrR7CH390gBmdelKnSgCFqE2NOt9bxnzQdZUWll+DTZgNmWvSD8949B2gzk+SYhNouFjhbot6//S0EMUCkgOzDYgB/R+2O/NtiFQMnnrfD788qEXwWs57/3XYYYgGukab2PRtnSb2QuYIqYwdw1sSG/tYsF2QQsJy4wjkJIVW+hO7NclR+XaCRoli2jzIyt77b+9cnVmNat9j/xa7hnB+njOyeIwhyXfvC2/ZQfxpUS7WbuNs4UF1AsYXlwy1BaEesnO2ULBBlFaSVg6EQeGIqVLeKstA5Gn5cpdHqzjNfYEu+m7TUOQhnUfS2pLUXBwt1AqiT75Cd0SwG/dyxkX8HIlG7lf+cPhx2UtnmhPciOBJlUKaT/tY8HzZQopjj0CIbJh6Ygu7KNAw6IdL+g9eKLw04ULmC7d0vVnBLoIjx1TZIalyo3OHaNwkTc9H54KrWIwxxXvCL+t07XyxmpIvuyyZeY0SwhbXKO2AWcNiRmLvDNgFhVa3S99hxKnNIu4f7iG9CLXOqge3YU2Fed5OimvaYNhkwdvKP5Ng4BD4d6sDr0ToJdV28jfSlfnkEV0+/wKKQAhh2QfiC+MEkQVYGo4W+xigdbVysnda2RnJ2c0+qkfzRcAtlUbWUooEOCnQCpJv13jlJfUOptoGlWUQFblb00vfeO1J5FrKD7NE+CHsIt5qt/jsccU7Z/9CgJSQPcRizmvyfNBdjQ+yH6NoqBnsesoLuiTMLbDOT6ZLF2ChMOHWzhPfbNlZhWbXB684nAWwUoZn9wScIVjzet/Di3mITe0Kzl/fWdgVtQ62aps0mXkBYuZrxwyM6UyPWjY67QNjuVFWshrjPPhkhUrqDosEqlo2h6ZTs3hZkFTmw5NvV3XIVf0q+nLbCLxNgT6PC/NEzCGhBsJC6FJAkRwga69K403YJelOq2LHgLhN8R6zI6dUjCHoVtpXWsV9ldmVM4pn11zkRYUz2heTEYRdpV7ubtMwyDTVPu+KQuBcQAn5P9tLR1SsacVjxm+jNM0ZqSaiRrdM8ByJb2OCHsjZqFGwYlIT52zMBNgD6wc7cMg1qW6bDvP49A2522/GBwYoSQnZdotDx3Swfckml3r2KYAZxYKiO5MZgQFQcxeWk5t4jC3cWv5GyzD4ULEegjeuCIB9nDa6c+4I1Ywd+l6OP78oxHDZTvp/9ljgCIU6xxtbdOwdpXbDZospDZ1A25Kae9sw3BDBQvNji2SlBdV6kju2SdB59QLHCeFavUhJXXvub98d2A3pX+J/lTsH8P0esjL7DKBJ9G+K71rBfenRrVbvY+9hwPWBRpYXjzWEIZ0y8jbTMMAU1RLXjgfBYAkp0V6rS8Nk6HnxF8Yru038Aa1671PTZKAdxFJba0KMsIxVpGKae8ctyD3MRr4DvnysDZl+ziLxr9lYqeoOgx4TLext9U6Tev/43BHJNr8HoxywcbRS5k6nXLQgEPMe35e3aKxZhQvCL+t12GWNUspqmwyYaNEC9nfbKemIbNdrKytzHLBp/Xv+F8do9TGlAqYOixysGLV2nhvXfRDMfOeSMievcMw8wDuTY2dI4DmNatMyo6TwEf0H1i+n2WmRXUEX7gP2NdFw9QL2c9M81QyUEj4nrxigZZxWqm4XzRH9hKliukeLUPx5gXKXdrMAvGyZMp4m05HwHcEe+tpLwUQUYdgz4vePCfx59V6KJock+FSJaq5qt0zwBLBrx9oS/LSRbYVm/k7DWPFh5X+y19No1BmlH+M3s3CFCe3bf9YPQzylCd1z2hPfXeAJwTq2Es4YxCXdQ7R4JKQAfBSeQ7uv/mzEddxa5i3A4y1FtT6Xf8ccmCjoNncn2zTdmEj7OxIP1ghoAf0OrnfSWJg1vVazG48QyVGtTvIei1VAzHyK26p3r3T4SYx+0l+SRKgh3Wuab7d8mHjIJgoe6tVJ+V0lLtYP/13ayvAbo2qGccUF+BruN/8ZtFW8Vp5SZpld/JGVd4oz61yRfY02zhOmBJxB0RaGI8d58HGYM+tqcolQFBDtVuZziw38Gdxazg/PTMBEiSbmV5NI6ASJO3vbQvys/CGcYs5j0nz8ZYlKkwfXXIw8mHpOI6ME8DDoh2vybhMI6FH0SuYXtkjkYYlukk7/JLEhYRqSY6MxiS0Bz//Tw5dknCjwWh5fzzHYVYwGI3/HQIQpxEv6UuYA5ehI52sbQuessUn9D/4bw03GuohftyrKYblgtdKyGrJp4fBI4oLPb9s0gGGMfppD3xWwFbkiowu7RJk19CbOD979faVdTQrTC6NMvUHdbtdb4wmESa0mwgfvHY1xeUOKXl6dTfyRjT+Ka65YWDXtct4iszjNfcUfolvXbOUl5Tani06RfAUp9Q6qfuJJzUH1AuIjkzzwDIBKl1syecw4gSdnmgrQhaEEgeruR5NAiWFtUrYXuyDVCfFH0qrKJGANoNdvymMjOe6CvEuPQ0NEsGXNJs8GtlnBePBjviOzNNlhMcXI0sriXckgiFrHf6903AyxHro2mxCEIcQ2ljPTQKThTFt6Bhv/ReEE6EOveuINxDW9F/9Gi3DFUb1npnePUUnYUd6u8nvCYNxdzV/LJtvs5D2QT5ob63z0DeU35wve5RH5XRUS/wvveMxFtEreQsc0tDT9HrIHz1SEPJxWVn9awUXkkaVSviP7TJBoyWaXR/84uESZDu97twilJZku9+N3yG0YMfke8kPfTNFAiFJjM88Q+AiJctpGt0jwYYF/Es5G5IGoIdleihvXbflhhWaWC6Z8vEShJvIzoiTRCdCPe8pLWijcLc1f2hPfTLFZ4X+GH8NRsSEpcqNz70DEOVjzWt+3+mysLMlfwk/vLIlFjR+GL7ssmGWcNqIH01npRFiTfjYS71TcHelT/mvnANEx1Tv+L7d47Wi11vdXm1VNgUDmrvtvx2StWZ1e3jP7UPkFpWuaP4dAwHjIJk43o9kd4FlAKksLw0zJQa134nvTNM0F5VK2FvvMoCGFcrNTUrhw1RigBudrh2SUNcV30y67jIBxtAqeYtMx8D3BHvraRuVsIRjtXtpbzwn8GcFPxmOTALwl2CvLW+dkxASAAlNuVpDAvCSwYlZnxyyFYZUWjkaHILgd6W/SZ9MwsQnsk1r7X9MU1BjhBop/vwXRWZUSkk/pEwvFtFKzc7cAhEVhz+Pb9aDvbCzJbuZH3mCIYYE3hzbaCAgt6SPLJ18c/eFMk2IiOu8N4HnlE/5P62SQYIUywiOfRcFRFXb+Q7Fi2igR3pbmQ59xyF3JQp4y23CMPZEbows+QGUM+BfeE/7NXchZHQfnYuvQ5Aj91vYL5xS9Ba06jnL7dPlxoFbGKk7ZTfyoqb6qd4NNwHmBd9oXk0yQaJlagl/rKL0l8TPr/h/BDDAtvArCXtsc+HGxF8Y3vxX8IbUa71OLaaQFqX9uzmaRkiNg0Cv7GoI98WFRDpZL10CqAiKenzfDMIRZ/JJPnmNHGP0JsU72Vv9MvF2gMoI3zhjYAbFGo0qnhKh9WNN/28PmbIxZ2FqSX95g+EHUBtpqmyikIcQ29heLDI2VTJ9iWgf7GeAB5RbGWtJYwAmUBq47niDoBblfpluPXUzMSLuSjj/HdPhA+Ha/UtPJuW3odtY39zDcIPhP3rvWkUHEZxqpCkbjBIx1sEhpBscMvQX4Gsonu0T9ceVmjjpPxHDVwb0O22qiUZk0yUaXR/M4yDG9ApJu1jZ7KLAK1+NO1QQEYYgKsm/XbOgY2Fp+DodI6BW1GutT+yCgSZxSW0Z+lNiUMIgrg1vGfKx13Q+yA5t4vDHtK9Jn0zHUKdSPA9dmE7joGOEG3ieySPh9/Se/B28cmSHZVvtzn2jZaBDbR86Tjz2xaPhS2mvfcNBBvSuPFpOtoFnVbucn2yj91GDXTxKb00DsTeNJfa+uWMAhlSLGBrog/Gmkcr5rwmll9EzLko4+i2TYSYx+niLiRBAQhV6eRqMk7H3dMscL1o0cwH0td+5X9kjUfal681uHNOEHdhfTasoR9TCcVip/Wu1FkJGRUttj02SURdhi3n/XDLht/Ar+W+40oBnlG+uOA8EMMC28Cr5e22D4WOEK+wqPcIkogSb2A5NMnBiAAzbGTuys5HiAC8Ln22TcKNvNv1bGTdlI4HrWD+Ik7DTo73OKShoZ5D3dAs9KlkBoZY16ulr/HLAw+WayI6t1iDh42kFUnvIluSCIG8oK+miQUfE2omvWAcgU2TrCG5sd4LFEZl5OY9NY9UtST68K0hmFcIU6xxuOIPRhoXafV8dJTdgR75KuV5pgnGHRaoJbz0DgJIVaywvzWMU17RrSW6foTZB9BCquN9tZ2EXFW+IL5yWEJfl/syNnRORRgW+KOmbxbN21+G6OP889wGX1K9pfj1DNfYkOxjbqNFAw1QKj5hrdfEEpyVviQ99M0Um9fpYShzjEDIku2lePbLFsic5b7kbNkOg52GDB2DN5yHGNSpwMBImpCaVCwzfTMdQp7MpP9lsDPewtsEjRwA8YwEzFItIL0RML1MBSamandIwwTc8T/4ardIwp/FqWR5tE6UT4R8s6oghwWcQ2rhvjDNDYVItiJytnQMQFiX7PS+9c8CSFDvoXpiCobLV26nqLSX35QIKyz16LZPBIwSLOU/dQoQWVQsYyoyjwfc1yyirqwWnUbQAruwvHcdhh6QPiR/sMlQX1JrZztmm00bBWqm5LzRHhobhuqneCWJBdzTPaY+IEnE2lNrI26j3BLeE2o89HqFTMPO0C3gOTfKBd8FriYrYE+CGYIl9T50yYeIvgVpcL7dHpLIlmxhP/MIVhiWanB+N40BihRus3owTBCXCTa9JbdhHslfUa+mfGSNBl+R6SFv8c2SHdA7Zrmx2IbVj/f+eOqzysVdxjwHRIkAR55TaXf7sM+GzRevYDxgjx5ASTOyAgbP3gacxCsk/HSf0xVSbqIosA7VH5Vrpvn3hozEjKnq47x3XIedR+7i7bfIxUhXuaE59E4QzxhsML7pVh1EwRMtJC4xj4VP1W3l+XfYQBxQuKc9tFtDGZbptqCvBB1YSpMsJHmwjURMlG40e3SYQhjTqTStMwyDTVr+v6StBcKBW8CrJr5xTgabBalg6HMOgh2QbGarcghEG8UlseZtC8vD3EYtZmwyiJYdEjsIyKGaEJEUaaO/cd1C2l2x/WbyMM1BThXoJXtyzoZdVXhlffHNkhpUe2L5ttsWjIy1Lfs68hiC2ZXoov33HYDaUCllujFaAp8RLKO5ox4a19y24We/tB6SG0SvJ73xTROO1r9lffKNBFuSOvPoPlacgQjobid690+EiofppDzkTsEdR+Vg/zLJgl9UPWL9PZ5ZRtdCPfA+t0yCT0Ig9Te2TNBbFOvhfvGbR1qVq2PmKdDN2V4XuKR/JpwHnxc9oXkwDVfxIH8zridbFk1Tr/ih7VFRAl6UKqb89R/BnBT8ZvpzjMDIlu7lf7TJ1sicdP2gL4qLVt2UbGd9ctyCGRYr4TynzUWbV+wlLzLJw1vMdvk18bLOAk4Rr6Vv9Q5G3hAqITshjUAcRSlne2VKh8FOsT28O/fblhzWLTf5d12GmlRtd/yyi1eZ0i/hvvGemUHMdCByvTSPRw2UazS79M9AC8BiI7nxn4AZU6skKLTWHAYMrfqlOSYIBd5UfKM48MiBGUfoIvt0jBNKQm8jO65E3FXV0WukrjGIwJ6V7bW/sJhFXdD4rv/wDgObVS72pu8QnltZFzu2NXTJBd7VvaQ/tMoCWNG6JzxyzMbcAKp/4vwQA0ecwKshfmQKwB5VaWD89JzRmRHq4at0CYUZkmW/Jb3IDgCIlqzhPzaK1hlRb6A9p8nDGwetc36xTQRcXbc9tfQzzpOOFO4lL/FNwN9SOGP8NJiAHtVv9zm02IbVjHZ++ikmW5aXUC1jbLMPhQsRqCL44IpGGBIrp700D5lUzjSxIf+zCwbeV66lrjCOQ11AZ2P5dwxBC1xrJTm1UFgUDii6rnw0SECf1PykPfVbAduU6KH7J49AzxktJu6t11pAEVT98L61zAfbVf4gvnJOEF3R6bI89s6GW0Vo9qFul5waG8bpJH32jRfc1avhuTEMxooApyW8Y04HHZJ+vSBv0IDAm8Cq5vukDsHe129he/GLEZySa2ArcghECJZ3/eVpWQ+HmxM8pn+nyYQcxGflO/bJxsoX7KZ+ds7DXU4n7CWys57L3lHpJX63HgFZUOxkfrCYhx2Ue2K6NsxWgI8kPvh/ps2EHdb8J7xyjkCfw/huenQaAp8SPyP/NApYlMk3omPu8s2UmJYrZf9ligJYFOsxvbAO1RvXaeeotdXfREwobjb5tE2Vn5Qptj3widBdVDmgefTMU11R6GNuqJbdVdPQ6+B8Nc4Xj1vpdqzwS4TegT4k7zHOB5jUKGO1OkSVGhrT7ad4NA5Gn5c7NH4ySRfake8ivHffA9nTbe2h7hSRAh6TLPQupI9HXxP89bagwsOZwitgeDRLAciW9Xwn6IqPggiW7Ob9Z8wGXVa7I7vnxIXbU2wjOWFdQN0MpPkn8HTew95WbPQ7N06E2MMs4T+wisGeRrtrPzBNhMYNJBVJ7ObLRYyU6aa4MF2BWVCqprygikQcA24m/rSKn8dN5eQgv6CKxd1X7GWuMUlDWZE/4Xt2ypUeE/plKLcX3UEP+SlnaLXJwQwU72b991sAnNQsYaknjUDeAmhiv/2Wn4DQVi+keySOR4/RrCTsW7iUy0K8tiulDoZKVetiIS8R3JgKlqlmfvYIwsyTL6UrMkuCnVH6J/gyHwdfUf69ZKkUhYDdUX4n/fCOBt2GPG75IE+FGcIrYDk0CVVclvP+p6wZIjYNAr+xqCPchk2SKmA858zDHxXuM2umWZTOjDc4tfFijcHeUGz0NjXLB54QuGW8NMuDD5crIrslTETET3V86Ts1DBYdFmii+uWdF0udq6N9dZoEXINvYX5jnpRFiTfjYS7zj0TeFW70vfANB4hVbeDos8/AGgcpZTxzhZkFTKv6prs3HIbdVGmkfnfKQUhXKeR/d84AWUJoYr7ohNSHkNetJK4/zMRe12vhbHDJ0FdVKub6tshXH5QrI7Wul5jaypappX72DkMZkq3heXOL19vTOiz9dR8HnxWsvmGpBcBHH5Q+IDj3jEbdlHxjaHSNghlRLvU6MosG3YUlsSV9yYjHyJXp4Tj2j4Oc0LslPGfJBso/HfcrZl5Uipmk/+Bwdh7BHFEs9Dm1zkEYgyghv7PLBtqFKzc79wwF1Yn2Pbwqt8rHDJYv4uyyyMDeki3mqbWIBs0Xqyb/Mw9OFMU1oDK88MrUmJRtJf2liUEZAGvh/LNLFR9UKiB58kWfAUj5KWdosw6EzBUu4z12SkPLR+njOyeGAJuSrSMur5SY1dDRbWHuMc4BWxHuZr91WEQak+nnL7VLxN8QeKUk6tEN31vWrAaEi8jX35RuJSh1DFRJH+1g+nQIQ=="
};
