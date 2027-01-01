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
  "encodedSolution": "dd1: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"
};
