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
