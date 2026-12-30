import type { CaseDefinition } from '../src/engine/types';

export const CASE_21: CaseDefinition = {
  "id": "wragthorpe-thrice-2029",
  "title": "The Bear Has Never Been Outbid",
  "clientOrganisation": "Wragthorpe’s Auction Rooms",
  "clientSector": "Auctioneers of anything, in a former chapel, since 1888",
  "supplierName": "Lotwhistle Ltd",
  "proposedService": "Thrice: bidding from home, the catalogue, the list of buyers and the payments",
  "dataHeldSummary": "Bidders’ names and photographs, sealed bids, and what everybody paid",
  "contractValueSummary": "£27,000 over three years",
  "decisionDeadlineSummary": "Friday 9 November 2029, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "The best customer at Wragthorpe’s has bought 238 lots in ten Saturdays. He has a mangle, a punt and five pianos. He is never outbid, he never pays, and nobody has seen him lift a paw. The supplier has made him a Gold customer and would like to give him lunch. He is a stuffed bear, and he has stood at the foot of the gallery stairs since 1921. The owner would like to know who is bidding for him. She has already ordered the roof.",
  "managerName": "Thea Wragthorpe",
  "managerRole": "Owner",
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
      "09:00 DOORS",
      "12:30 PIE",
      "15:30 LAST LOTS"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "The chapel",
      "kindLabel": "AUCTION ROOMS · 1888",
      "city": "Chipping Thrawl",
      "summary": "A pulpit, forty pews and a bear. The hymn board shows the lot number.",
      "tileAccent": "amber"
    },
    {
      "id": "place-02",
      "name": "The vestry",
      "kindLabel": "CAMERA AND KETTLE",
      "city": "Behind the pulpit",
      "summary": "One tripod, one very good sideboard and a door that sticks.",
      "tileAccent": "mint"
    },
    {
      "id": "place-03",
      "name": "Fairbrace & Nobody",
      "kindLabel": "ANTIQUES",
      "city": "Across the road",
      "summary": "Everything has a price. Most of them are written in a code.",
      "tileAccent": "coral"
    },
    {
      "id": "place-04",
      "name": "Lotwhistle Ltd",
      "kindLabel": "SUPPLIER",
      "city": "Stourbridge",
      "summary": "Twelve people above a carpet showroom. The second office is above a chip shop.",
      "tileAccent": "ultraviolet"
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
      "kind": "brief",
      "id": "doc-01",
      "code": "MEMO-01",
      "title": "Our Best Customer",
      "subtitle": "Please do not hang your coat on him",
      "categoryLabel": "INTERNAL MEMO",
      "date": "5 Nov 2029",
      "author": "Thea Wragthorpe",
      "fromRole": "Thea Wragthorpe, owner",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Lotwhistle Ltd, Stourbridge"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Thrice: bidding from home, the catalogue, the list of buyers and the payments"
          }
        },
        {
          "label": "Value",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Value",
            "text": "£27,000 over three years"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 9 November 2029, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The rooms",
          "text": "My family has sold other people’s things in this chapel since 1888. My uncle Lemuel does it from the pulpit, every Saturday at ten. People who have not been inside a church for forty years come and sit in the pews, and they behave."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The accountant",
          "text": "I was an accountant until April, when my father died and left me the business. My uncle calls me “the accountant”. He does not say it warmly."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · The trial",
          "text": "Since Saturday 1 September we have had Thrice on trial. It takes bids from people at home, writes the catalogue, keeps the list of buyers and sees that the sellers are paid. We have had ten sales. The supplier says that 98 in every 100 lots now find a buyer. Last year it was 81."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The customer",
          "text": "I was delighted. Then I printed a list of our best customers. At the top, with 238 lots, is The Bear. He is brown and seven feet tall, and he was stuffed before my grandfather was born. He has a mangle, a punt and five pianos."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · What I was told",
          "text": "I asked my uncle who has been bidding for him. He said, “Nobody. That is the point of him,” and went to lunch. I asked Miss Speight, our clerk, who told me that she does not discuss buyers. I have asked the bear."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Memo · The money",
          "text": "He owes us £19,205. I have put it in the books as money to come. On the strength of it I have ordered a roof."
        },
        {
          "pinId": "d01-p11",
          "contextLabel": "Memo · The deadline",
          "text": "On Saturday we sell the contents of Fennimoor Hall. There are 412 lots, and the solicitors will leave them with us only if people can bid from home. The trial ends on Friday at five. If I have not signed by then, Thrice is switched off and the Hall goes elsewhere."
        },
        {
          "pinId": "d01-p12",
          "contextLabel": "Memo · What I want",
          "text": "Some odd letters have come, and I have put them in with this. Find out who needs all those pianos. Then tell me whether I should sign."
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-02",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Thrice",
      "subtitle": "Answers from Lotwhistle Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "29 Oct 2029",
      "author": "Julian Pocklesby",
      "respondentOrg": "Lotwhistle Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Julian Pocklesby, managing director, on 29 October 2029. Every word is accurate, and most of them are attractive."
      },
      "rows": [
        {
          "rowId": "q-01",
          "refCode": "SEL-01",
          "domain": "Selling",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · SEL-01 question",
            "text": "How many lots find a buyer?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · SEL-01 response",
            "text": "98 in every 100, up from 81."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · SEL-01 notes",
            "text": "We do not say that we are the reason. We merely stand beside the figure and smile."
          }
        },
        {
          "rowId": "q-02",
          "refCode": "SEL-02",
          "domain": "Selling",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · SEL-02 question",
            "text": "What happens to a lot that does not sell?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · SEL-02 response",
            "text": "It is marked as not sold."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · SEL-02 notes",
            "text": "There is a button. In ten sales it has been needed 28 times, all of them for lots on which nobody bid at all."
          }
        },
        {
          "rowId": "q-03",
          "refCode": "BID-01",
          "domain": "Bidders",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · BID-01 question",
            "text": "How do you know who is bidding?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · BID-01 response",
            "text": "Every bidder is checked before they may bid."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · BID-01 notes",
            "text": "The photograph and the papers are compared by Plainface Ltd of Swindon, who are extremely well regarded."
          }
        },
        {
          "rowId": "q-04",
          "refCode": "BID-02",
          "domain": "Bidders",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · BID-02 question",
            "text": "Who can see a sealed bid?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · BID-02 response",
            "text": "Nobody. Not the other bidders, and not us."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · BID-02 notes",
            "text": "Your mahogany box is charming, and we have left it exactly where it was."
          }
        },
        {
          "rowId": "q-05",
          "refCode": "BID-03",
          "domain": "Bidders",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · BID-03 question",
            "text": "What is the suggested bid for?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · BID-03 response",
            "text": "It helps people to begin."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · BID-03 notes",
            "text": "A bidder at home is alone with a number. We offer a hand. Seven in ten people take it."
          }
        },
        {
          "rowId": "q-06",
          "refCode": "CAT-01",
          "domain": "Catalogue",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · CAT-01 question",
            "text": "How does Thrice write a description?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · CAT-01 response",
            "text": "It describes the thing in the photograph, and nothing else."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · CAT-01 notes",
            "text": "It scored 96 out of 100 in an outside test. The other four were hats."
          }
        },
        {
          "rowId": "q-07",
          "refCode": "CAT-02",
          "domain": "Catalogue",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · CAT-02 question",
            "text": "How are lots told apart?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · CAT-02 response",
            "text": "Every lot has its own number, so nothing is counted twice."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · CAT-02 notes",
            "text": "A number is never used again. It is retired, like a footballer’s shirt."
          }
        },
        {
          "rowId": "q-08",
          "refCode": "PAY-01",
          "domain": "Money",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · PAY-01 question",
            "text": "When is a seller paid?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · PAY-01 response",
            "text": "On the Tuesday after the sale, by Prompt Pay."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · PAY-01 notes",
            "text": "Prompt Pay costs the house nothing."
          }
        },
        {
          "rowId": "q-09",
          "refCode": "PAY-02",
          "domain": "Money",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · PAY-02 question",
            "text": "Do you keep card numbers?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · PAY-02 response",
            "text": "No. Buyers type them on the bank’s own page."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · PAY-02 notes",
            "text": "We never see them, and we have never wanted to."
          }
        },
        {
          "rowId": "q-10",
          "refCode": "OUT-01",
          "domain": "Outside help",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · OUT-01 question",
            "text": "Which other firms does Thrice use?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · OUT-01 response",
            "text": "Four."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · OUT-01 notes",
            "text": "A list can be had on request. They are all very established."
          }
        },
        {
          "rowId": "q-11",
          "refCode": "OUT-02",
          "domain": "Outside help",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · OUT-02 question",
            "text": "What if the line to the chapel fails?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · OUT-02 response",
            "text": "The sale goes on, by paper."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · OUT-02 notes",
            "text": "It dropped for eleven minutes on 13 October. We are told that nobody looked up."
          }
        },
        {
          "rowId": "q-12",
          "refCode": "EAR-01",
          "domain": "Privacy",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · EAR-01 question",
            "text": "Does Thrice listen to the room?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · EAR-01 response",
            "text": "No. It has no ears."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · EAR-01 notes",
            "text": "The microphone in the pulpit is yours, and came with the chapel."
          }
        },
        {
          "rowId": "q-13",
          "refCode": "NGT-01",
          "domain": "Privacy",
          "questionPin": {
            "pinId": "d02-p38",
            "contextLabel": "SAQ · NGT-01 question",
            "text": "Does anything leave the building at night?"
          },
          "answerPin": {
            "pinId": "d02-p39",
            "contextLabel": "SAQ · NGT-01 response",
            "text": "The pictures of the lots, at two in the morning."
          },
          "commentaryPin": {
            "pinId": "d02-p40",
            "contextLabel": "SAQ · NGT-01 notes",
            "text": "It is an arrangement of yours. One learns not to ask what a chapel gets up to at that hour."
          }
        },
        {
          "rowId": "q-14",
          "refCode": "END-01",
          "domain": "Leaving",
          "questionPin": {
            "pinId": "d02-p41",
            "contextLabel": "SAQ · END-01 question",
            "text": "What happens if the house wants to leave?"
          },
          "answerPin": {
            "pinId": "d02-p42",
            "contextLabel": "SAQ · END-01 response",
            "text": "Thirty days’ notice, and you keep your own records."
          },
          "commentaryPin": {
            "pinId": "d02-p43",
            "contextLabel": "SAQ · END-01 notes",
            "text": "We would be sorry, but we would hold the door."
          }
        }
      ]
    },
    {
      "kind": "diagram",
      "id": "doc-03",
      "code": "PLAN-03",
      "title": "From the Pulpit to the Sofa",
      "subtitle": "Thrice at Wragthorpe’s",
      "categoryLabel": "SYSTEM PLAN",
      "date": "24 Aug 2029",
      "author": "Safiya Merriden",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "Thrice at Wragthorpe’s, Chipping Thrawl. Drawn by S. Merriden, 24 August 2029, in the third pew from the front."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 628,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone THE CHAPEL",
          "label": "THE CHAPEL",
          "sublabel": "Pulpit, vestry, pews",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 592
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone THRICE",
          "label": "THRICE",
          "sublabel": "One rented server, 10.40.0.8",
          "x": 372,
          "y": 20,
          "width": 232,
          "height": 592
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Plan · Zone OUTSIDE",
          "label": "OUTSIDE",
          "sublabel": "Everybody else",
          "x": 742,
          "y": 20,
          "width": 222,
          "height": 592
        }
      ],
      "nodes": [
        {
          "id": "n-a1",
          "pinId": "d03-p05",
          "contextLabel": "Plan · Box Pulpit screen",
          "label": "Pulpit screen",
          "sublabel": "Shows the next bid",
          "nodeType": "client",
          "x": 30,
          "y": 74,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a2",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Clerk’s desk",
          "label": "Clerk’s desk",
          "sublabel": "Miss Speight, two fingers",
          "nodeType": "client",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a3",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Vestry camera",
          "label": "Vestry camera",
          "sublabel": "One tripod, one lamp",
          "nodeType": "client",
          "x": 30,
          "y": 254,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a4",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box Commission desk",
          "label": "Commission desk",
          "sublabel": "Typed in, Fridays from five",
          "nodeType": "client",
          "x": 30,
          "y": 344,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a5",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Hammer book",
          "label": "Hammer book",
          "sublabel": "Paper. No wires",
          "nodeType": "ops",
          "x": 30,
          "y": 434,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-a6",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box Pulpit microphone",
          "label": "Pulpit microphone",
          "sublabel": "Not connected to us",
          "nodeType": "ops",
          "x": 30,
          "y": 524,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-b1",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box Sale page",
          "label": "Sale page",
          "sublabel": "Lot, price, buyer",
          "nodeType": "compute",
          "x": 386,
          "y": 74,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b2",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box Joining page",
          "label": "Joining page",
          "sublabel": "New bidders",
          "nodeType": "compute",
          "x": 386,
          "y": 164,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b3",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box Catalogue writer",
          "label": "Catalogue writer",
          "sublabel": "Turns pictures into words",
          "nodeType": "compute",
          "x": 386,
          "y": 254,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b4",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box Lot page",
          "label": "Lot page",
          "sublabel": "All that we know about a lot",
          "nodeType": "data",
          "x": 386,
          "y": 344,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b5",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Checkout",
          "label": "Checkout",
          "sublabel": "Opens the bank’s page",
          "nodeType": "edge",
          "x": 386,
          "y": 434,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-b6",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Buyers’ book",
          "label": "Buyers’ book",
          "sublabel": "Who bought what",
          "nodeType": "data",
          "x": 386,
          "y": 524,
          "width": 204,
          "height": 70
        },
        {
          "id": "n-c1",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Box Bidders at home",
          "label": "Bidders at home",
          "sublabel": "Up to 400 at once",
          "nodeType": "external",
          "x": 756,
          "y": 74,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c2",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Box Plainface Ltd",
          "label": "Plainface Ltd",
          "sublabel": "Compares faces",
          "nodeType": "external",
          "x": 756,
          "y": 164,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c3",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Box Picture copy",
          "label": "Picture copy",
          "sublabel": "198.51.100.77",
          "nodeType": "external",
          "x": 756,
          "y": 254,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c4",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Box The night before",
          "label": "The night before",
          "sublabel": "What a bidder sees at home",
          "nodeType": "external",
          "x": 756,
          "y": 344,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c5",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Box Card bank",
          "label": "Card bank",
          "sublabel": "Takes the card",
          "nodeType": "external",
          "x": 756,
          "y": 434,
          "width": 194,
          "height": 70
        },
        {
          "id": "n-c6",
          "pinId": "d03-p22",
          "contextLabel": "Plan · Box Pennyforth",
          "label": "Pennyforth",
          "sublabel": "Pays the sellers",
          "nodeType": "external",
          "x": 756,
          "y": 524,
          "width": 194,
          "height": 70
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p23",
          "contextLabel": "Plan · Line Price",
          "fromNodeId": "n-a1",
          "toNodeId": "n-b1",
          "label": "Price",
          "protocol": "Network"
        },
        {
          "id": "e-02",
          "pinId": "d03-p24",
          "contextLabel": "Plan · Line Live bids",
          "fromNodeId": "n-b1",
          "toNodeId": "n-c1",
          "label": "Live bids",
          "protocol": "Internet"
        },
        {
          "id": "e-03",
          "pinId": "d03-p25",
          "contextLabel": "Plan · Line New names",
          "fromNodeId": "n-a2",
          "toNodeId": "n-b2",
          "label": "New names",
          "protocol": "Typed"
        },
        {
          "id": "e-04",
          "pinId": "d03-p26",
          "contextLabel": "Plan · Line Photograph",
          "fromNodeId": "n-b2",
          "toNodeId": "n-c2",
          "label": "Photograph",
          "protocol": "Internet"
        },
        {
          "id": "e-05",
          "pinId": "d03-p27",
          "contextLabel": "Plan · Line Pictures",
          "fromNodeId": "n-a3",
          "toNodeId": "n-b3",
          "label": "Pictures",
          "protocol": "Network"
        },
        {
          "id": "e-06",
          "pinId": "d03-p28",
          "contextLabel": "Plan · Line Copy",
          "fromNodeId": "n-b3",
          "toNodeId": "n-c3",
          "label": "Copy",
          "protocol": "02:00 nightly"
        },
        {
          "id": "e-07",
          "pinId": "d03-p29",
          "contextLabel": "Plan · Line Sealed bids",
          "fromNodeId": "n-a4",
          "toNodeId": "n-b4",
          "label": "Sealed bids",
          "protocol": "Typed"
        },
        {
          "id": "e-08",
          "pinId": "d03-p30",
          "contextLabel": "Plan · Line Page",
          "fromNodeId": "n-b4",
          "toNodeId": "n-c4",
          "label": "Page",
          "protocol": "Internet"
        },
        {
          "id": "e-09",
          "pinId": "d03-p31",
          "contextLabel": "Plan · Line Total due",
          "fromNodeId": "n-b5",
          "toNodeId": "n-c5",
          "label": "Total due",
          "protocol": "Internet"
        },
        {
          "id": "e-10",
          "pinId": "d03-p32",
          "contextLabel": "Plan · Line Sold lots",
          "fromNodeId": "n-b6",
          "toNodeId": "n-c6",
          "label": "Sold lots",
          "protocol": "Monday, 08:00"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p33",
          "contextLabel": "Plan · Note on waiting",
          "text": "A sale must never wait. If an outside firm has not answered in five seconds, Thrice carries on."
        },
        {
          "pinId": "d03-p34",
          "contextLabel": "Plan · Note on the microphone",
          "text": "The pulpit microphone feeds the hearing loop in pews 1 to 6. It has never been near our box."
        },
        {
          "pinId": "d03-p35",
          "contextLabel": "Plan · Note on the paper",
          "text": "If the line drops, sell from the book and type it in afterwards. Mr Wragthorpe says that this was his plan all along."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "BILL-04",
      "title": "Statement of Account: The Bear",
      "subtitle": "Printed from the buyers’ book",
      "categoryLabel": "BUYER STATEMENT",
      "date": "5 Nov 2029",
      "author": "Thrice",
      "headerNotePin": {
        "pinId": "d04-p01",
        "contextLabel": "Statement · Heading",
        "text": "Dear The, Thank you for being a GOLD customer. You are buyer 9, and you have been with us since 26 August 2029. You have bought 238 lots for £19,205.00. You have paid £0.00. Here are some of your favourites."
      },
      "columns": [
        "Sale",
        "Lot",
        "You bought",
        "Price",
        "Paid"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d04-p02",
              "contextLabel": "Statement · Row 01, Sale",
              "text": "Sat 1 Sep"
            },
            {
              "pinId": "d04-p03",
              "contextLabel": "Statement · Row 01, Lot",
              "text": "14"
            },
            {
              "pinId": "d04-p04",
              "contextLabel": "Statement · Row 01, You bought",
              "text": "Longcase clock, modern. No hands"
            },
            {
              "pinId": "d04-p05",
              "contextLabel": "Statement · Row 01, Price",
              "text": "£180.00"
            },
            {
              "pinId": "d04-p06",
              "contextLabel": "Statement · Row 01, Paid",
              "text": "£0.00"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d04-p07",
              "contextLabel": "Statement · Row 02, Sale",
              "text": "Sat 1 Sep"
            },
            {
              "pinId": "d04-p08",
              "contextLabel": "Statement · Row 02, Lot",
              "text": "52"
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "Statement · Row 02, You bought",
              "text": "Mangle, cast iron"
            },
            {
              "pinId": "d04-p10",
              "contextLabel": "Statement · Row 02, Price",
              "text": "£35.00"
            },
            {
              "pinId": "d04-p11",
              "contextLabel": "Statement · Row 02, Paid",
              "text": "£0.00"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d04-p12",
              "contextLabel": "Statement · Row 03, Sale",
              "text": "Sat 8 Sep"
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "Statement · Row 03, Lot",
              "text": "97"
            },
            {
              "pinId": "d04-p14",
              "contextLabel": "Statement · Row 03, You bought",
              "text": "Dentist’s chair, reclining"
            },
            {
              "pinId": "d04-p15",
              "contextLabel": "Statement · Row 03, Price",
              "text": "£110.00"
            },
            {
              "pinId": "d04-p16",
              "contextLabel": "Statement · Row 03, Paid",
              "text": "£0.00"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d04-p17",
              "contextLabel": "Statement · Row 04, Sale",
              "text": "Sat 15 Sep"
            },
            {
              "pinId": "d04-p18",
              "contextLabel": "Statement · Row 04, Lot",
              "text": "66"
            },
            {
              "pinId": "d04-p19",
              "contextLabel": "Statement · Row 04, You bought",
              "text": "George III mantel clock, slate"
            },
            {
              "pinId": "d04-p20",
              "contextLabel": "Statement · Row 04, Price",
              "text": "£45.00"
            },
            {
              "pinId": "d04-p21",
              "contextLabel": "Statement · Row 04, Paid",
              "text": "£0.00"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d04-p22",
              "contextLabel": "Statement · Row 05, Sale",
              "text": "Sat 22 Sep"
            },
            {
              "pinId": "d04-p23",
              "contextLabel": "Statement · Row 05, Lot",
              "text": "88"
            },
            {
              "pinId": "d04-p24",
              "contextLabel": "Statement · Row 05, You bought",
              "text": "Upright piano, walnut"
            },
            {
              "pinId": "d04-p25",
              "contextLabel": "Statement · Row 05, Price",
              "text": "£600.00"
            },
            {
              "pinId": "d04-p26",
              "contextLabel": "Statement · Row 05, Paid",
              "text": "£0.00"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d04-p27",
              "contextLabel": "Statement · Row 06, Sale",
              "text": "Sat 29 Sep"
            },
            {
              "pinId": "d04-p28",
              "contextLabel": "Statement · Row 06, Lot",
              "text": "40"
            },
            {
              "pinId": "d04-p29",
              "contextLabel": "Statement · Row 06, You bought",
              "text": "George III portrait of an unpleasant gentleman"
            },
            {
              "pinId": "d04-p30",
              "contextLabel": "Statement · Row 06, Price",
              "text": "£240.00"
            },
            {
              "pinId": "d04-p31",
              "contextLabel": "Statement · Row 06, Paid",
              "text": "£0.00"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d04-p32",
              "contextLabel": "Statement · Row 07, Sale",
              "text": "Sat 6 Oct"
            },
            {
              "pinId": "d04-p33",
              "contextLabel": "Statement · Row 07, Lot",
              "text": "12"
            },
            {
              "pinId": "d04-p34",
              "contextLabel": "Statement · Row 07, You bought",
              "text": "Punt, with hole"
            },
            {
              "pinId": "d04-p35",
              "contextLabel": "Statement · Row 07, Price",
              "text": "£70.00"
            },
            {
              "pinId": "d04-p36",
              "contextLabel": "Statement · Row 07, Paid",
              "text": "£0.00"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d04-p37",
              "contextLabel": "Statement · Row 08, Sale",
              "text": "Sat 6 Oct"
            },
            {
              "pinId": "d04-p38",
              "contextLabel": "Statement · Row 08, Lot",
              "text": "140"
            },
            {
              "pinId": "d04-p39",
              "contextLabel": "Statement · Row 08, You bought",
              "text": "Cottage piano, a cheerful instrument"
            },
            {
              "pinId": "d04-p40",
              "contextLabel": "Statement · Row 08, Price",
              "text": "£650.00"
            },
            {
              "pinId": "d04-p41",
              "contextLabel": "Statement · Row 08, Paid",
              "text": "£0.00"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d04-p42",
              "contextLabel": "Statement · Row 09, Sale",
              "text": "Sat 13 Oct"
            },
            {
              "pinId": "d04-p43",
              "contextLabel": "Statement · Row 09, Lot",
              "text": "95"
            },
            {
              "pinId": "d04-p44",
              "contextLabel": "Statement · Row 09, You bought",
              "text": "Drawing-room piano, the property of a lady"
            },
            {
              "pinId": "d04-p45",
              "contextLabel": "Statement · Row 09, Price",
              "text": "£700.00"
            },
            {
              "pinId": "d04-p46",
              "contextLabel": "Statement · Row 09, Paid",
              "text": "£0.00"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d04-p47",
              "contextLabel": "Statement · Row 10, Sale",
              "text": "Sat 20 Oct"
            },
            {
              "pinId": "d04-p48",
              "contextLabel": "Statement · Row 10, Lot",
              "text": "29"
            },
            {
              "pinId": "d04-p49",
              "contextLabel": "Statement · Row 10, You bought",
              "text": "George III colliery, in matchsticks"
            },
            {
              "pinId": "d04-p50",
              "contextLabel": "Statement · Row 10, Price",
              "text": "£150.00"
            },
            {
              "pinId": "d04-p51",
              "contextLabel": "Statement · Row 10, Paid",
              "text": "£0.00"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d04-p52",
              "contextLabel": "Statement · Row 11, Sale",
              "text": "Sat 20 Oct"
            },
            {
              "pinId": "d04-p53",
              "contextLabel": "Statement · Row 11, Lot",
              "text": "151"
            },
            {
              "pinId": "d04-p54",
              "contextLabel": "Statement · Row 11, You bought",
              "text": "Piano, from a rectory"
            },
            {
              "pinId": "d04-p55",
              "contextLabel": "Statement · Row 11, Price",
              "text": "£750.00"
            },
            {
              "pinId": "d04-p56",
              "contextLabel": "Statement · Row 11, Paid",
              "text": "£0.00"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d04-p57",
              "contextLabel": "Statement · Row 12, Sale",
              "text": "Sat 27 Oct"
            },
            {
              "pinId": "d04-p58",
              "contextLabel": "Statement · Row 12, Lot",
              "text": "54"
            },
            {
              "pinId": "d04-p59",
              "contextLabel": "Statement · Row 12, You bought",
              "text": "Barber’s pole, still turning"
            },
            {
              "pinId": "d04-p60",
              "contextLabel": "Statement · Row 12, Price",
              "text": "£85.00"
            },
            {
              "pinId": "d04-p61",
              "contextLabel": "Statement · Row 12, Paid",
              "text": "£0.00"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d04-p62",
              "contextLabel": "Statement · Row 13, Sale",
              "text": "Sat 27 Oct"
            },
            {
              "pinId": "d04-p63",
              "contextLabel": "Statement · Row 13, Lot",
              "text": "110"
            },
            {
              "pinId": "d04-p64",
              "contextLabel": "Statement · Row 13, You bought",
              "text": "George III sermons, twelve volumes"
            },
            {
              "pinId": "d04-p65",
              "contextLabel": "Statement · Row 13, Price",
              "text": "£15.00"
            },
            {
              "pinId": "d04-p66",
              "contextLabel": "Statement · Row 13, Paid",
              "text": "£0.00"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d04-p67",
              "contextLabel": "Statement · Row 14, Sale",
              "text": "Sat 3 Nov"
            },
            {
              "pinId": "d04-p68",
              "contextLabel": "Statement · Row 14, Lot",
              "text": "21"
            },
            {
              "pinId": "d04-p69",
              "contextLabel": "Statement · Row 14, You bought",
              "text": "George III wedding dress. Never worn"
            },
            {
              "pinId": "d04-p70",
              "contextLabel": "Statement · Row 14, Price",
              "text": "£130.00"
            },
            {
              "pinId": "d04-p71",
              "contextLabel": "Statement · Row 14, Paid",
              "text": "£0.00"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d04-p72",
              "contextLabel": "Statement · Row 15, Sale",
              "text": "Sat 3 Nov"
            },
            {
              "pinId": "d04-p73",
              "contextLabel": "Statement · Row 15, Lot",
              "text": "77"
            },
            {
              "pinId": "d04-p74",
              "contextLabel": "Statement · Row 15, You bought",
              "text": "Walnut piano, much loved"
            },
            {
              "pinId": "d04-p75",
              "contextLabel": "Statement · Row 15, Price",
              "text": "£800.00"
            },
            {
              "pinId": "d04-p76",
              "contextLabel": "Statement · Row 15, Paid",
              "text": "£0.00"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-05",
      "code": "CAT-05",
      "title": "Catalogue, Saturday 3 November",
      "subtitle": "Some of the 144 lots",
      "categoryLabel": "CATALOGUE",
      "date": "2 Nov 2029",
      "author": "Thrice",
      "headerNotePin": {
        "pinId": "d05-p01",
        "contextLabel": "Catalogue · Heading",
        "text": "Written by Thrice from photographs taken in the vestry on Friday 2 November 2029. Viewing from nine. Please do not try the bicycle."
      },
      "columns": [
        "Lot",
        "Description",
        "Estimate"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d05-p02",
              "contextLabel": "Catalogue · Row 01, Lot",
              "text": "12"
            },
            {
              "pinId": "d05-p03",
              "contextLabel": "Catalogue · Row 01, Description",
              "text": "George III child’s bicycle, with stabilisers"
            },
            {
              "pinId": "d05-p04",
              "contextLabel": "Catalogue · Row 01, Estimate",
              "text": "£20 to £30"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d05-p05",
              "contextLabel": "Catalogue · Row 02, Lot",
              "text": "21"
            },
            {
              "pinId": "d05-p06",
              "contextLabel": "Catalogue · Row 02, Description",
              "text": "George III wedding dress. Never worn. Label: washable at 40"
            },
            {
              "pinId": "d05-p07",
              "contextLabel": "Catalogue · Row 02, Estimate",
              "text": "£200 to £300"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d05-p08",
              "contextLabel": "Catalogue · Row 03, Lot",
              "text": "27"
            },
            {
              "pinId": "d05-p09",
              "contextLabel": "Catalogue · Row 03, Description",
              "text": "George III golf clubs, in a bag with a zip"
            },
            {
              "pinId": "d05-p10",
              "contextLabel": "Catalogue · Row 03, Estimate",
              "text": "£30 to £40"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d05-p11",
              "contextLabel": "Catalogue · Row 04, Lot",
              "text": "33"
            },
            {
              "pinId": "d05-p12",
              "contextLabel": "Catalogue · Row 04, Description",
              "text": "George III ship in a bottle, dated 1987"
            },
            {
              "pinId": "d05-p13",
              "contextLabel": "Catalogue · Row 04, Estimate",
              "text": "£40 to £60"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d05-p14",
              "contextLabel": "Catalogue · Row 05, Lot",
              "text": "36"
            },
            {
              "pinId": "d05-p15",
              "contextLabel": "Catalogue · Row 05, Description",
              "text": "Oak wardrobe, about 1910"
            },
            {
              "pinId": "d05-p16",
              "contextLabel": "Catalogue · Row 05, Estimate",
              "text": "£80 to £120"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d05-p17",
              "contextLabel": "Catalogue · Row 06, Lot",
              "text": "41"
            },
            {
              "pinId": "d05-p18",
              "contextLabel": "Catalogue · Row 06, Description",
              "text": "George III teapot, in the shape of a caravan"
            },
            {
              "pinId": "d05-p19",
              "contextLabel": "Catalogue · Row 06, Estimate",
              "text": "£10 to £15"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d05-p20",
              "contextLabel": "Catalogue · Row 07, Lot",
              "text": "52"
            },
            {
              "pinId": "d05-p21",
              "contextLabel": "Catalogue · Row 07, Description",
              "text": "Longcase clock, modern"
            },
            {
              "pinId": "d05-p22",
              "contextLabel": "Catalogue · Row 07, Estimate",
              "text": "£60 to £80"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d05-p23",
              "contextLabel": "Catalogue · Row 08, Lot",
              "text": "60"
            },
            {
              "pinId": "d05-p24",
              "contextLabel": "Catalogue · Row 08, Description",
              "text": "Garden roller, cast iron"
            },
            {
              "pinId": "d05-p25",
              "contextLabel": "Catalogue · Row 08, Estimate",
              "text": "£40 to £60"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d05-p26",
              "contextLabel": "Catalogue · Row 09, Lot",
              "text": "64"
            },
            {
              "pinId": "d05-p27",
              "contextLabel": "Catalogue · Row 09, Description",
              "text": "George III fondue set, with six forks"
            },
            {
              "pinId": "d05-p28",
              "contextLabel": "Catalogue · Row 09, Estimate",
              "text": "£10 to £15"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d05-p29",
              "contextLabel": "Catalogue · Row 10, Lot",
              "text": "70"
            },
            {
              "pinId": "d05-p30",
              "contextLabel": "Catalogue · Row 10, Description",
              "text": "Rowing machine, grey"
            },
            {
              "pinId": "d05-p31",
              "contextLabel": "Catalogue · Row 10, Estimate",
              "text": "£20 to £30"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d05-p32",
              "contextLabel": "Catalogue · Row 11, Lot",
              "text": "77"
            },
            {
              "pinId": "d05-p33",
              "contextLabel": "Catalogue · Row 11, Description",
              "text": "Walnut piano, much loved"
            },
            {
              "pinId": "d05-p34",
              "contextLabel": "Catalogue · Row 11, Estimate",
              "text": "£1,000 to £1,500"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d05-p35",
              "contextLabel": "Catalogue · Row 12, Lot",
              "text": "83"
            },
            {
              "pinId": "d05-p36",
              "contextLabel": "Catalogue · Row 12, Description",
              "text": "George III electric toaster, two slices"
            },
            {
              "pinId": "d05-p37",
              "contextLabel": "Catalogue · Row 12, Estimate",
              "text": "£5 to £10"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-06",
      "code": "NOTE-06",
      "title": "Ten Glorious Saturdays",
      "subtitle": "Lotwhistle to Wragthorpe’s",
      "categoryLabel": "LETTER",
      "date": "5 Nov 2029",
      "author": "Julian Pocklesby",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Julian Pocklesby, Lotwhistle Ltd, Stourbridge",
          "to": "Thea Wragthorpe",
          "sentAt": "5 November 2029",
          "subject": "Ten glorious Saturdays",
          "headerPin": {
            "pinId": "d06-p01",
            "contextLabel": "Lotwhistle letter · Mr Pocklesby, Heading",
            "text": "From Julian Pocklesby, managing director, Lotwhistle Ltd, 5 November 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Lotwhistle letter · Mr Pocklesby, Greeting",
              "text": "Dear Thea, I spent eleven years selling houses before I sold software. I know a deceptively spacious opportunity when I see one, and yours has a pulpit."
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Lotwhistle letter · Mr Pocklesby, The figures",
              "text": "In ten sales you have offered 1,420 lots, and 1,392 of them have found a buyer. That is 98 in every 100. By your own books, last year’s figure was 81."
            },
            {
              "pinId": "d06-p04",
              "contextLabel": "Lotwhistle letter · Mr Pocklesby, Mr Bear",
              "text": "I must mention one gentleman. Mr Bear has taken 238 lots. He is never outbid, he never quibbles, and he has not once rung the helpline. I sent him a hamper, and it was signed for. I should dearly like to give him lunch."
            },
            {
              "pinId": "d06-p05",
              "contextLabel": "Lotwhistle letter · Mr Pocklesby, The nervous bidder",
              "text": "The suggested bid has been a quiet triumph. Bidders at home tell us that it is uncanny. One of them said that it was like having a friend in the room."
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Lotwhistle letter · Mr Pocklesby, Prompt Pay",
              "text": "Your sellers have been paid every Tuesday, and it has not cost you a penny. The details are in Schedule 4, which is rather dry, and which I shall gladly send if you ask."
            },
            {
              "pinId": "d06-p07",
              "contextLabel": "Lotwhistle letter · Mr Pocklesby, Friday",
              "text": "Do sign by five on Friday. Fennimoor Hall deserves a wider view."
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-07",
      "code": "RULE-07",
      "title": "Conditions of Sale",
      "subtitle": "Painted on the wall by the hymn board",
      "categoryLabel": "HOUSE RULES",
      "date": "1 Sep 2029",
      "author": "Wragthorpe’s Auction Rooms",
      "docControl": {
        "versionPin": {
          "pinId": "d07-p01",
          "contextLabel": "Conditions · Version",
          "text": "Repainted in 1961. The last line was added in September 2029, in felt pen."
        },
        "ownerPin": {
          "pinId": "d07-p02",
          "contextLabel": "Conditions · Owner",
          "text": "The Wragthorpe family"
        },
        "reviewCyclePin": {
          "pinId": "d07-p03",
          "contextLabel": "Conditions · Review",
          "text": "When the wall needs doing"
        },
        "classificationPin": {
          "pinId": "d07-p04",
          "contextLabel": "Conditions · Readers",
          "text": "Everybody who can see over a hat"
        }
      },
      "sections": [
        {
          "number": "A",
          "heading": "Bidding",
          "clauses": [
            {
              "pinId": "d07-p05",
              "contextLabel": "Conditions · A1",
              "text": "Bids go up by steps: £5 below £100, £10 from £100, £20 from £200, £50 from £500 and £100 from £1,000."
            },
            {
              "pinId": "d07-p06",
              "contextLabel": "Conditions · A2",
              "text": "Each lot may have a lowest price, set by the seller. Up to that price, and never at it or over it, the auctioneer may bid for the seller."
            },
            {
              "pinId": "d07-p07",
              "contextLabel": "Conditions · A3",
              "text": "The highest bidder when the hammer falls has bought the lot, if the lowest price has been reached. If it has not, there is no sale."
            },
            {
              "pinId": "d07-p08",
              "contextLabel": "Conditions · A4",
              "text": "Scratching your nose is not a bid. We have been to court about this."
            }
          ]
        },
        {
          "number": "B",
          "heading": "Buying",
          "clauses": [
            {
              "pinId": "d07-p09",
              "contextLabel": "Conditions · B1",
              "text": "Nobody may bid until the house knows who they are."
            },
            {
              "pinId": "d07-p10",
              "contextLabel": "Conditions · B2",
              "text": "Nothing leaves the chapel until it has been paid for."
            },
            {
              "pinId": "d07-p11",
              "contextLabel": "Conditions · B3",
              "text": "If a thing is not what the catalogue says it is, bring it back within 14 days and you shall have your money."
            }
          ]
        },
        {
          "number": "C",
          "heading": "Sealed bids",
          "clauses": [
            {
              "pinId": "d07-p12",
              "contextLabel": "Conditions · C1",
              "text": "If you cannot come, put your highest price in an envelope and the envelope in the mahogany box. The price is between you, the clerk and the auctioneer."
            },
            {
              "pinId": "d07-p13",
              "contextLabel": "Conditions · C2",
              "text": "The box has two locks. The clerk has one key and the head porter has the other. It is opened on Fridays at five."
            },
            {
              "pinId": "d07-p14",
              "contextLabel": "Conditions · C3",
              "text": "We buy for you as cheaply as the other bids allow."
            }
          ]
        },
        {
          "number": "D",
          "heading": "Selling",
          "clauses": [
            {
              "pinId": "d07-p15",
              "contextLabel": "Conditions · D1",
              "text": "The house keeps 15 per cent of the price."
            },
            {
              "pinId": "d07-p16",
              "contextLabel": "Conditions · D2",
              "text": "A seller is paid when the buyer has paid. From 1 September 2029: on Tuesdays, by Prompt Pay."
            }
          ]
        }
      ]
    },
    {
      "kind": "orgchart",
      "id": "doc-08",
      "code": "WHO-08",
      "title": "Who Stands Where on a Saturday",
      "subtitle": "For new staff and the fire brigade",
      "categoryLabel": "STAFF CHART",
      "date": "31 Aug 2029",
      "author": "Miss I. Speight",
      "entityHeaderPin": {
        "pinId": "d08-p01",
        "contextLabel": "Sale day · Heading",
        "text": "Wragthorpe’s Auction Rooms, Chapel Hill, Chipping Thrawl. Doors at nine, hammer at ten. Hats off for the auctioneer, who has asked for this."
      },
      "nodes": [
        {
          "id": "o-1",
          "pinId": "d08-p02",
          "contextLabel": "Sale day · Post Owner",
          "roleTitle": "Owner",
          "holderName": "Thea Wragthorpe",
          "department": "The vestry",
          "meta": "Adds it up",
          "tier": 0
        },
        {
          "id": "o-2",
          "pinId": "d08-p03",
          "contextLabel": "Sale day · Post Auctioneer",
          "roleTitle": "Auctioneer",
          "holderName": "Lemuel Wragthorpe",
          "department": "The pulpit",
          "meta": "Do not hand him anything hot",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-3",
          "pinId": "d08-p04",
          "contextLabel": "Sale day · Post Clerk",
          "roleTitle": "Clerk",
          "holderName": "Miss Isolde Speight",
          "department": "Below the pulpit",
          "meta": "Types what she is told",
          "parentId": "o-2",
          "tier": 2
        },
        {
          "id": "o-4",
          "pinId": "d08-p05",
          "contextLabel": "Sale day · Post Head porter",
          "roleTitle": "Head porter",
          "holderName": "Emlyn Tull",
          "department": "The font end",
          "meta": "Lifts, and holds the second key",
          "parentId": "o-1",
          "tier": 1
        },
        {
          "id": "o-5",
          "pinId": "d08-p06",
          "contextLabel": "Sale day · Post Two lads",
          "roleTitle": "Two lads",
          "holderName": "They change",
          "department": "Wherever Emlyn says",
          "meta": "Lift the other end",
          "parentId": "o-4",
          "tier": 2
        },
        {
          "id": "o-6",
          "pinId": "d08-p07",
          "contextLabel": "Sale day · Post The Bear",
          "roleTitle": "The Bear",
          "holderName": "The Bear",
          "department": "Foot of the gallery stairs",
          "meta": "Has stood there since 1921",
          "parentId": "o-2",
          "tier": 2
        },
        {
          "id": "o-7",
          "pinId": "d08-p08",
          "contextLabel": "Sale day · Post Teas",
          "roleTitle": "Teas",
          "holderName": "Mrs Tull",
          "department": "The organ loft",
          "meta": "Fruit cake after lot 60",
          "parentId": "o-4",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d08-p09",
          "contextLabel": "Sale day · Footnote 1",
          "text": "Regulars have their own pews. The front one is Mr Fairbrace’s. He is a dealer from across the road, and he is not staff any more."
        },
        {
          "pinId": "d08-p10",
          "contextLabel": "Sale day · Footnote 2",
          "text": "Coins may be left in the bear’s paw. They are his."
        },
        {
          "pinId": "d08-p11",
          "contextLabel": "Sale day · Footnote 3",
          "text": "If the lights go out, stay where you are. The auctioneer will carry on."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-09",
      "code": "POST-09",
      "title": "Letters to the House",
      "subtitle": "Four from the tray",
      "categoryLabel": "LETTERS",
      "date": "5 Nov 2029",
      "author": "Several hands",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Mrs Ivy Birtwell, Nether Thrawl",
          "to": "The Auctioneer",
          "sentAt": "20 September 2029",
          "subject": "My clock",
          "headerPin": {
            "pinId": "d09-p01",
            "contextLabel": "Letters · Mrs Birtwell, Heading",
            "text": "From Mrs Ivy Birtwell, 20 September 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d09-p02",
              "contextLabel": "Letters · Mrs Birtwell, The clock",
              "text": "I was sorry that nobody would give what I wanted for my slate clock on Saturday the fifteenth, lot 66. Mr Tull brought it home that same afternoon, and he would not take a biscuit."
            },
            {
              "pinId": "d09-p03",
              "contextLabel": "Letters · Mrs Birtwell, The money",
              "text": "Then on Tuesday I was sent £38.25 for it. The clock is on the shelf in front of me. I have bought a coat. Is this how it works now? I have some plates."
            }
          ]
        },
        {
          "messageId": "m-02",
          "from": "Mrs Joanna Lorrimer, Chapel Hill",
          "to": "The Owner",
          "sentAt": "10 September 2029",
          "subject": "A suit of armour",
          "headerPin": {
            "pinId": "d09-p04",
            "contextLabel": "Letters · Mrs Lorrimer, Heading",
            "text": "From Mrs Joanna Lorrimer, 10 September 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d09-p05",
              "contextLabel": "Letters · Mrs Lorrimer, The armour",
              "text": "I understand that my son Rory has bought a suit of armour for £480. Rory is eleven. He has £14 and a frog."
            },
            {
              "pinId": "d09-p06",
              "contextLabel": "Letters · Mrs Lorrimer, How he did it",
              "text": "He says that joining was easy. He did it on the Sunday evening, when I thought that he was in the bath. It asked for a photograph, and he sent one of the dog."
            },
            {
              "pinId": "d09-p07",
              "contextLabel": "Letters · Mrs Lorrimer, A request",
              "text": "He would like to know whether he may at least have the helmet. I would like to know what else he may buy."
            }
          ]
        },
        {
          "messageId": "m-03",
          "from": "Commander Hugh Penhallick, Thrawl Quay",
          "to": "The Owner",
          "sentAt": "4 November 2029",
          "subject": "Six times",
          "headerPin": {
            "pinId": "d09-p08",
            "contextLabel": "Letters · The Commander, Heading",
            "text": "From Commander Hugh Penhallick, 4 November 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d09-p09",
              "contextLabel": "Letters · The Commander, Six defeats",
              "text": "Madam, I have put six sealed bids in your mahogany box this autumn. I have been beaten six times, by a stranger at home, and each time by one step. Once is luck. Six times is somebody reading my envelope."
            },
            {
              "pinId": "d09-p10",
              "contextLabel": "Letters · The Commander, The clerk",
              "text": "I make no accusation. I observe only that your Miss Speight has a key, and that she hums."
            }
          ]
        },
        {
          "messageId": "m-04",
          "from": "Winstanley Candlish, solicitors",
          "to": "Thea Wragthorpe",
          "sentAt": "1 November 2029",
          "subject": "Fennimoor Hall",
          "headerPin": {
            "pinId": "d09-p11",
            "contextLabel": "Letters · The solicitors, Heading",
            "text": "From Winstanley Candlish, for the executors of the late Sir Peregrine Fennimoor, 1 November 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d09-p12",
              "contextLabel": "Letters · The solicitors, The sale",
              "text": "We confirm 412 lots for Saturday 10 November, with an estimate of £240,000. The executors require that bids be taken from people at home. If they cannot be, we shall move the sale."
            },
            {
              "pinId": "d09-p13",
              "contextLabel": "Letters · The solicitors, The housekeeper",
              "text": "Under the will, whatever the sale makes above £200,000, before anybody’s fees, goes to Sir Peregrine’s housekeeper, Mrs Nancy Oakes. She has asked us not to make a fuss. We should therefore be glad of an exact figure on the Monday."
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-10",
      "code": "TERMS-10",
      "title": "Draft Agreement: Main Terms",
      "subtitle": "For signature by Friday at five",
      "categoryLabel": "DRAFT AGREEMENT",
      "date": "29 Oct 2029",
      "author": "Lotwhistle Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d10-p01",
          "contextLabel": "Draft agreement · Version",
          "text": "Draft 3, 29 October 2029"
        },
        "ownerPin": {
          "pinId": "d10-p02",
          "contextLabel": "Draft agreement · Owner",
          "text": "Lotwhistle Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d10-p03",
          "contextLabel": "Draft agreement · Review",
          "text": "None before signature"
        },
        "classificationPin": {
          "pinId": "d10-p04",
          "contextLabel": "Draft agreement · Readers",
          "text": "The two people who sign"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "The service",
          "clauses": [
            {
              "pinId": "d10-p05",
              "contextLabel": "Draft agreement · 1.1",
              "text": "Lotwhistle provides Thrice to Wragthorpe’s for three years from 9 November 2029, for £9,000 a year."
            },
            {
              "pinId": "d10-p06",
              "contextLabel": "Draft agreement · 1.2",
              "text": "The house may ask for any setting to be changed. Lotwhistle changes it within one working day."
            },
            {
              "pinId": "d10-p07",
              "contextLabel": "Draft agreement · 1.3",
              "text": "Lotwhistle keeps the names of bidders only for the house’s sales."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Money",
          "clauses": [
            {
              "pinId": "d10-p08",
              "contextLabel": "Draft agreement · 2.1",
              "text": "Sellers are paid by Prompt Pay, at no charge to the house. The terms are in Schedule 4, which is part of this agreement and is sent on request."
            },
            {
              "pinId": "d10-p09",
              "contextLabel": "Draft agreement · 2.2",
              "text": "Buyers pay on the bank’s own page."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Leaving",
          "clauses": [
            {
              "pinId": "d10-p10",
              "contextLabel": "Draft agreement · 3.1",
              "text": "Either side may leave on 30 days’ notice. What is owed under a Schedule is still owed."
            },
            {
              "pinId": "d10-p11",
              "contextLabel": "Draft agreement · 3.2",
              "text": "The house keeps its own records and may print them at any time."
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-11",
      "code": "BLACK-11",
      "title": "The Black Book",
      "subtitle": "Kept in Miss Speight’s handbag",
      "categoryLabel": "RESERVE BOOK",
      "date": "3 Nov 2029",
      "author": "Isolde Speight",
      "headerNotePin": {
        "pinId": "d11-p01",
        "contextLabel": "Black book · Heading",
        "text": "The lowest price that each seller will take. If the bidding stops below it, the thing goes home. For the clerk and the auctioneer. It is not to be left on the organ."
      },
      "columns": [
        "Sale",
        "Lot",
        "What it is",
        "Lowest price",
        "From",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d11-p02",
              "contextLabel": "Black book · Row 01, Sale",
              "text": "1 Sep"
            },
            {
              "pinId": "d11-p03",
              "contextLabel": "Black book · Row 01, Lot",
              "text": "14"
            },
            {
              "pinId": "d11-p04",
              "contextLabel": "Black book · Row 01, What it is",
              "text": "Clock, no hands"
            },
            {
              "pinId": "d11-p05",
              "contextLabel": "Black book · Row 01, Lowest price",
              "text": "£250"
            },
            {
              "pinId": "d11-p06",
              "contextLabel": "Black book · Row 01, From",
              "text": "The Misses Nock"
            },
            {
              "pinId": "d11-p07",
              "contextLabel": "Black book · Row 01, Remark",
              "text": "It is right about nothing, but it is loud"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d11-p08",
              "contextLabel": "Black book · Row 02, Sale",
              "text": "8 Sep"
            },
            {
              "pinId": "d11-p09",
              "contextLabel": "Black book · Row 02, Lot",
              "text": "97"
            },
            {
              "pinId": "d11-p10",
              "contextLabel": "Black book · Row 02, What it is",
              "text": "Dentist’s chair"
            },
            {
              "pinId": "d11-p11",
              "contextLabel": "Black book · Row 02, Lowest price",
              "text": "£150"
            },
            {
              "pinId": "d11-p12",
              "contextLabel": "Black book · Row 02, From",
              "text": "A retired dentist"
            },
            {
              "pinId": "d11-p13",
              "contextLabel": "Black book · Row 02, Remark",
              "text": "He says that nobody ever wanted to sit in it"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d11-p14",
              "contextLabel": "Black book · Row 03, Sale",
              "text": "15 Sep"
            },
            {
              "pinId": "d11-p15",
              "contextLabel": "Black book · Row 03, Lot",
              "text": "66"
            },
            {
              "pinId": "d11-p16",
              "contextLabel": "Black book · Row 03, What it is",
              "text": "Slate clock"
            },
            {
              "pinId": "d11-p17",
              "contextLabel": "Black book · Row 03, Lowest price",
              "text": "£60"
            },
            {
              "pinId": "d11-p18",
              "contextLabel": "Black book · Row 03, From",
              "text": "Mrs Birtwell"
            },
            {
              "pinId": "d11-p19",
              "contextLabel": "Black book · Row 03, Remark",
              "text": "Firm. She had her gloves on"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d11-p20",
              "contextLabel": "Black book · Row 04, Sale",
              "text": "22 Sep"
            },
            {
              "pinId": "d11-p21",
              "contextLabel": "Black book · Row 04, Lot",
              "text": "88"
            },
            {
              "pinId": "d11-p22",
              "contextLabel": "Black book · Row 04, What it is",
              "text": "Piano"
            },
            {
              "pinId": "d11-p23",
              "contextLabel": "Black book · Row 04, Lowest price",
              "text": "£900"
            },
            {
              "pinId": "d11-p24",
              "contextLabel": "Black book · Row 04, From",
              "text": "Mr Fairbrace"
            },
            {
              "pinId": "d11-p25",
              "contextLabel": "Black book · Row 04, Remark",
              "text": "He brought violet creams"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d11-p26",
              "contextLabel": "Black book · Row 05, Sale",
              "text": "29 Sep"
            },
            {
              "pinId": "d11-p27",
              "contextLabel": "Black book · Row 05, Lot",
              "text": "40"
            },
            {
              "pinId": "d11-p28",
              "contextLabel": "Black book · Row 05, What it is",
              "text": "Portrait"
            },
            {
              "pinId": "d11-p29",
              "contextLabel": "Black book · Row 05, Lowest price",
              "text": "£400"
            },
            {
              "pinId": "d11-p30",
              "contextLabel": "Black book · Row 05, From",
              "text": "His descendants"
            },
            {
              "pinId": "d11-p31",
              "contextLabel": "Black book · Row 05, Remark",
              "text": "They would like him out of the hall"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d11-p32",
              "contextLabel": "Black book · Row 06, Sale",
              "text": "6 Oct"
            },
            {
              "pinId": "d11-p33",
              "contextLabel": "Black book · Row 06, Lot",
              "text": "44"
            },
            {
              "pinId": "d11-p34",
              "contextLabel": "Black book · Row 06, What it is",
              "text": "Sextant"
            },
            {
              "pinId": "d11-p35",
              "contextLabel": "Black book · Row 06, Lowest price",
              "text": "£300"
            },
            {
              "pinId": "d11-p36",
              "contextLabel": "Black book · Row 06, From",
              "text": "A widow"
            },
            {
              "pinId": "d11-p37",
              "contextLabel": "Black book · Row 06, Remark",
              "text": "She knows what it is worth"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d11-p38",
              "contextLabel": "Black book · Row 07, Sale",
              "text": "6 Oct"
            },
            {
              "pinId": "d11-p39",
              "contextLabel": "Black book · Row 07, Lot",
              "text": "12"
            },
            {
              "pinId": "d11-p40",
              "contextLabel": "Black book · Row 07, What it is",
              "text": "Punt"
            },
            {
              "pinId": "d11-p41",
              "contextLabel": "Black book · Row 07, Lowest price",
              "text": "£100"
            },
            {
              "pinId": "d11-p42",
              "contextLabel": "Black book · Row 07, From",
              "text": "The rowing club"
            },
            {
              "pinId": "d11-p43",
              "contextLabel": "Black book · Row 07, Remark",
              "text": "I have written “hole” on the label"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d11-p44",
              "contextLabel": "Black book · Row 08, Sale",
              "text": "6 Oct"
            },
            {
              "pinId": "d11-p45",
              "contextLabel": "Black book · Row 08, Lot",
              "text": "140"
            },
            {
              "pinId": "d11-p46",
              "contextLabel": "Black book · Row 08, What it is",
              "text": "Piano"
            },
            {
              "pinId": "d11-p47",
              "contextLabel": "Black book · Row 08, Lowest price",
              "text": "£900"
            },
            {
              "pinId": "d11-p48",
              "contextLabel": "Black book · Row 08, From",
              "text": "A friend of Mr Fairbrace"
            },
            {
              "pinId": "d11-p49",
              "contextLabel": "Black book · Row 08, Remark",
              "text": "Mr Fairbrace brought the form. Violet creams"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d11-p50",
              "contextLabel": "Black book · Row 09, Sale",
              "text": "13 Oct"
            },
            {
              "pinId": "d11-p51",
              "contextLabel": "Black book · Row 09, Lot",
              "text": "95"
            },
            {
              "pinId": "d11-p52",
              "contextLabel": "Black book · Row 09, What it is",
              "text": "Piano"
            },
            {
              "pinId": "d11-p53",
              "contextLabel": "Black book · Row 09, Lowest price",
              "text": "£950"
            },
            {
              "pinId": "d11-p54",
              "contextLabel": "Black book · Row 09, From",
              "text": "A lady"
            },
            {
              "pinId": "d11-p55",
              "contextLabel": "Black book · Row 09, Remark",
              "text": "Mr Fairbrace brought the form"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d11-p56",
              "contextLabel": "Black book · Row 10, Sale",
              "text": "20 Oct"
            },
            {
              "pinId": "d11-p57",
              "contextLabel": "Black book · Row 10, Lot",
              "text": "29"
            },
            {
              "pinId": "d11-p58",
              "contextLabel": "Black book · Row 10, What it is",
              "text": "Matchstick colliery"
            },
            {
              "pinId": "d11-p59",
              "contextLabel": "Black book · Row 10, Lowest price",
              "text": "£200"
            },
            {
              "pinId": "d11-p60",
              "contextLabel": "Black book · Row 10, From",
              "text": "The man who made it"
            },
            {
              "pinId": "d11-p61",
              "contextLabel": "Black book · Row 10, Remark",
              "text": "Nineteen years. He cried a little"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d11-p62",
              "contextLabel": "Black book · Row 11, Sale",
              "text": "20 Oct"
            },
            {
              "pinId": "d11-p63",
              "contextLabel": "Black book · Row 11, Lot",
              "text": "151"
            },
            {
              "pinId": "d11-p64",
              "contextLabel": "Black book · Row 11, What it is",
              "text": "Piano"
            },
            {
              "pinId": "d11-p65",
              "contextLabel": "Black book · Row 11, Lowest price",
              "text": "£950"
            },
            {
              "pinId": "d11-p66",
              "contextLabel": "Black book · Row 11, From",
              "text": "A rectory"
            },
            {
              "pinId": "d11-p67",
              "contextLabel": "Black book · Row 11, Remark",
              "text": "Mr Fairbrace brought the form. Violet creams"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d11-p68",
              "contextLabel": "Black book · Row 12, Sale",
              "text": "27 Oct"
            },
            {
              "pinId": "d11-p69",
              "contextLabel": "Black book · Row 12, Lot",
              "text": "54"
            },
            {
              "pinId": "d11-p70",
              "contextLabel": "Black book · Row 12, What it is",
              "text": "Barber’s pole"
            },
            {
              "pinId": "d11-p71",
              "contextLabel": "Black book · Row 12, Lowest price",
              "text": "£120"
            },
            {
              "pinId": "d11-p72",
              "contextLabel": "Black book · Row 12, From",
              "text": "Mr Snaith"
            },
            {
              "pinId": "d11-p73",
              "contextLabel": "Black book · Row 12, Remark",
              "text": "He is keeping the chair"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d11-p74",
              "contextLabel": "Black book · Row 13, Sale",
              "text": "27 Oct"
            },
            {
              "pinId": "d11-p75",
              "contextLabel": "Black book · Row 13, Lot",
              "text": "61"
            },
            {
              "pinId": "d11-p76",
              "contextLabel": "Black book · Row 13, What it is",
              "text": "Barometer"
            },
            {
              "pinId": "d11-p77",
              "contextLabel": "Black book · Row 13, Lowest price",
              "text": "£350"
            },
            {
              "pinId": "d11-p78",
              "contextLabel": "Black book · Row 13, From",
              "text": "The harbour office"
            },
            {
              "pinId": "d11-p79",
              "contextLabel": "Black book · Row 13, Remark",
              "text": "Always says “Change”"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d11-p80",
              "contextLabel": "Black book · Row 14, Sale",
              "text": "3 Nov"
            },
            {
              "pinId": "d11-p81",
              "contextLabel": "Black book · Row 14, Lot",
              "text": "21"
            },
            {
              "pinId": "d11-p82",
              "contextLabel": "Black book · Row 14, What it is",
              "text": "Wedding dress"
            },
            {
              "pinId": "d11-p83",
              "contextLabel": "Black book · Row 14, Lowest price",
              "text": "£200"
            },
            {
              "pinId": "d11-p84",
              "contextLabel": "Black book · Row 14, From",
              "text": "A lady"
            },
            {
              "pinId": "d11-p85",
              "contextLabel": "Black book · Row 14, Remark",
              "text": "She does not wish to discuss it. I did not ask"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d11-p86",
              "contextLabel": "Black book · Row 15, Sale",
              "text": "3 Nov"
            },
            {
              "pinId": "d11-p87",
              "contextLabel": "Black book · Row 15, Lot",
              "text": "77"
            },
            {
              "pinId": "d11-p88",
              "contextLabel": "Black book · Row 15, What it is",
              "text": "Piano"
            },
            {
              "pinId": "d11-p89",
              "contextLabel": "Black book · Row 15, Lowest price",
              "text": "£1,000"
            },
            {
              "pinId": "d11-p90",
              "contextLabel": "Black book · Row 15, From",
              "text": "Mr Fairbrace, for the piano"
            },
            {
              "pinId": "d11-p91",
              "contextLabel": "Black book · Row 15, Remark",
              "text": "I have had to ask him to stop bringing violet creams"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-12",
      "code": "JOIN-12",
      "title": "New Bidders",
      "subtitle": "Some of the 93 who joined",
      "categoryLabel": "SYSTEM LOG",
      "date": "5 Nov 2029",
      "author": "Thrice",
      "systemName": "THRICE · JOINING PAGE",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "contextLabel": "Joining list · Range",
        "text": "Asked for by the analyst: buyers named in a letter or a statement, and a handful of others, 24 August to 3 November 2029. “Time” runs from the photograph going out to the result."
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "Joining list · Line 01",
          "timestamp": "Fri 24 Aug 2029 10:12",
          "actor": "Cosmo Fairbrace",
          "sourceIp": "203.0.113.18",
          "action": "Joined",
          "target": "Buyer 3",
          "outcome": "PASS",
          "detail": "Photograph: a man. Time 41.2 s"
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "Joining list · Line 02",
          "timestamp": "Sun 26 Aug 2029 19:40",
          "actor": "The Bear",
          "sourceIp": "10.40.0.21",
          "action": "Joined",
          "target": "Buyer 9",
          "outcome": "PASS",
          "detail": "Photograph: brown, standing. Born 26 March 1921. Time 5.0 s"
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "Joining list · Line 03",
          "timestamp": "Sun 2 Sep 2029 20:14",
          "actor": "Rory Lorrimer",
          "sourceIp": "203.0.113.77",
          "action": "Joined",
          "target": "Buyer 23",
          "outcome": "PASS",
          "detail": "Photograph: brown, sitting. Time 5.0 s"
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "Joining list · Line 04",
          "timestamp": "Wed 5 Sep 2029 16:45",
          "actor": "Alfie Nock",
          "sourceIp": "203.0.113.81",
          "action": "Asked to join",
          "target": "No number given",
          "outcome": "REFUSED",
          "detail": "Photograph is of a dog. Time 39.4 s"
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "Joining list · Line 05",
          "timestamp": "Sun 9 Sep 2029 18:55",
          "actor": "N. Bonaparte",
          "sourceIp": "198.51.100.140",
          "action": "Joined",
          "target": "Buyer 31",
          "outcome": "PASS",
          "detail": "Photograph: one hat. Time 5.0 s"
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "Joining list · Line 06",
          "timestamp": "Tue 25 Sep 2029 19:20",
          "actor": "Clive Hartnoll",
          "sourceIp": "203.0.113.52",
          "action": "Joined",
          "target": "Buyer 41",
          "outcome": "PASS",
          "detail": "Photograph: a man. Time 47.3 s"
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "Joining list · Line 07",
          "timestamp": "Tue 25 Sep 2029 19:31",
          "actor": "Sandra Hartnoll",
          "sourceIp": "203.0.113.52",
          "action": "Joined",
          "target": "Buyer 42",
          "outcome": "PASS",
          "detail": "Photograph: a woman. Time 52.8 s"
        },
        {
          "pinId": "d12-p09",
          "contextLabel": "Joining list · Line 08",
          "timestamp": "Sun 7 Oct 2029 14:10",
          "actor": "Wendy Ormerod",
          "sourceIp": "203.0.113.60",
          "action": "Joined",
          "target": "Buyer 55",
          "outcome": "PASS",
          "detail": "Photograph: a woman. Time 44.0 s"
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "Joining list · Line 09",
          "timestamp": "Wed 10 Oct 2029 12:05",
          "actor": "Genghis Khan",
          "sourceIp": "198.51.100.140",
          "action": "Asked to join",
          "target": "No number given",
          "outcome": "REFUSED",
          "detail": "Photograph is of a film poster. Time 38.1 s"
        },
        {
          "pinId": "d12-p11",
          "contextLabel": "Joining list · Line 10",
          "timestamp": "Tue 16 Oct 2029 19:20",
          "actor": "Desmond Yelland",
          "sourceIp": "198.51.100.93",
          "action": "Joined",
          "target": "Buyer 68",
          "outcome": "PASS",
          "detail": "Photograph: a man. Time 61.7 s"
        },
        {
          "pinId": "d12-p12",
          "contextLabel": "Joining list · Line 11",
          "timestamp": "Sun 21 Oct 2029 22:45",
          "actor": "The Duchess of Malfi",
          "sourceIp": "198.51.100.140",
          "action": "Joined",
          "target": "Buyer 74",
          "outcome": "PASS",
          "detail": "Photograph: one hat. Time 5.0 s"
        },
        {
          "pinId": "d12-p13",
          "contextLabel": "Joining list · Line 12",
          "timestamp": "Sat 27 Oct 2029 09:02",
          "actor": "Glenys Pargeter",
          "sourceIp": "203.0.113.12",
          "action": "Joined",
          "target": "Buyer 81",
          "outcome": "PASS",
          "detail": "Photograph: a woman. Time 40.6 s"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-13",
      "code": "BOX-13",
      "title": "Out of the Mahogany Box",
      "subtitle": "Sealed bids, opened on Fridays at five",
      "categoryLabel": "COMMISSION SHEET",
      "date": "2 Nov 2029",
      "author": "Isolde Speight",
      "headerNotePin": {
        "pinId": "d13-p01",
        "contextLabel": "Box sheet · Heading",
        "text": "Opened with both keys, Miss Speight and Mr Tull present. Seals whole on all ten Fridays. Read aloud to nobody. Typed into Thrice by six, then locked away again."
      },
      "columns": [
        "Sale",
        "Lot",
        "What it is",
        "Sealed bids",
        "From"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Box sheet · Row 01, Sale",
              "text": "6 Oct"
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Box sheet · Row 01, Lot",
              "text": "44"
            },
            {
              "pinId": "d13-p04",
              "contextLabel": "Box sheet · Row 01, What it is",
              "text": "Sextant"
            },
            {
              "pinId": "d13-p05",
              "contextLabel": "Box sheet · Row 01, Sealed bids",
              "text": "£320"
            },
            {
              "pinId": "d13-p06",
              "contextLabel": "Box sheet · Row 01, From",
              "text": "Commander Penhallick"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d13-p07",
              "contextLabel": "Box sheet · Row 02, Sale",
              "text": "13 Oct"
            },
            {
              "pinId": "d13-p08",
              "contextLabel": "Box sheet · Row 02, Lot",
              "text": "36"
            },
            {
              "pinId": "d13-p09",
              "contextLabel": "Box sheet · Row 02, What it is",
              "text": "Door knobs, one box"
            },
            {
              "pinId": "d13-p10",
              "contextLabel": "Box sheet · Row 02, Sealed bids",
              "text": "£15"
            },
            {
              "pinId": "d13-p11",
              "contextLabel": "Box sheet · Row 02, From",
              "text": "Mrs Pargeter"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d13-p12",
              "contextLabel": "Box sheet · Row 03, Sale",
              "text": "13 Oct"
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Box sheet · Row 03, Lot",
              "text": "112"
            },
            {
              "pinId": "d13-p14",
              "contextLabel": "Box sheet · Row 03, What it is",
              "text": "Telescope"
            },
            {
              "pinId": "d13-p15",
              "contextLabel": "Box sheet · Row 03, Sealed bids",
              "text": "£180"
            },
            {
              "pinId": "d13-p16",
              "contextLabel": "Box sheet · Row 03, From",
              "text": "Commander Penhallick"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d13-p17",
              "contextLabel": "Box sheet · Row 04, Sale",
              "text": "20 Oct"
            },
            {
              "pinId": "d13-p18",
              "contextLabel": "Box sheet · Row 04, Lot",
              "text": "23"
            },
            {
              "pinId": "d13-p19",
              "contextLabel": "Box sheet · Row 04, What it is",
              "text": "Chart of the estuary"
            },
            {
              "pinId": "d13-p20",
              "contextLabel": "Box sheet · Row 04, Sealed bids",
              "text": "£95"
            },
            {
              "pinId": "d13-p21",
              "contextLabel": "Box sheet · Row 04, From",
              "text": "Commander Penhallick"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d13-p22",
              "contextLabel": "Box sheet · Row 05, Sale",
              "text": "20 Oct"
            },
            {
              "pinId": "d13-p23",
              "contextLabel": "Box sheet · Row 05, Lot",
              "text": "87"
            },
            {
              "pinId": "d13-p24",
              "contextLabel": "Box sheet · Row 05, What it is",
              "text": "Ship’s bell"
            },
            {
              "pinId": "d13-p25",
              "contextLabel": "Box sheet · Row 05, Sealed bids",
              "text": "£650 and £400"
            },
            {
              "pinId": "d13-p26",
              "contextLabel": "Box sheet · Row 05, From",
              "text": "Commander Penhallick, and a school"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d13-p27",
              "contextLabel": "Box sheet · Row 06, Sale",
              "text": "27 Oct"
            },
            {
              "pinId": "d13-p28",
              "contextLabel": "Box sheet · Row 06, Lot",
              "text": "61"
            },
            {
              "pinId": "d13-p29",
              "contextLabel": "Box sheet · Row 06, What it is",
              "text": "Barometer"
            },
            {
              "pinId": "d13-p30",
              "contextLabel": "Box sheet · Row 06, Sealed bids",
              "text": "£440"
            },
            {
              "pinId": "d13-p31",
              "contextLabel": "Box sheet · Row 06, From",
              "text": "Commander Penhallick"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d13-p32",
              "contextLabel": "Box sheet · Row 07, Sale",
              "text": "27 Oct"
            },
            {
              "pinId": "d13-p33",
              "contextLabel": "Box sheet · Row 07, Lot",
              "text": "74"
            },
            {
              "pinId": "d13-p34",
              "contextLabel": "Box sheet · Row 07, What it is",
              "text": "Doll’s house"
            },
            {
              "pinId": "d13-p35",
              "contextLabel": "Box sheet · Row 07, Sealed bids",
              "text": "£60 and £85"
            },
            {
              "pinId": "d13-p36",
              "contextLabel": "Box sheet · Row 07, From",
              "text": "Two grandmothers"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d13-p37",
              "contextLabel": "Box sheet · Row 08, Sale",
              "text": "3 Nov"
            },
            {
              "pinId": "d13-p38",
              "contextLabel": "Box sheet · Row 08, Lot",
              "text": "33"
            },
            {
              "pinId": "d13-p39",
              "contextLabel": "Box sheet · Row 08, What it is",
              "text": "Ship in a bottle"
            },
            {
              "pinId": "d13-p40",
              "contextLabel": "Box sheet · Row 08, Sealed bids",
              "text": "£45"
            },
            {
              "pinId": "d13-p41",
              "contextLabel": "Box sheet · Row 08, From",
              "text": "Commander Penhallick"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-14",
      "code": "GUIDE-14",
      "title": "What They Saw at Home",
      "subtitle": "Lot pages, as shown the night before",
      "categoryLabel": "LOT PAGES",
      "date": "5 Nov 2029",
      "author": "Thrice",
      "headerNotePin": {
        "pinId": "d14-p01",
        "contextLabel": "Lot pages · Heading",
        "text": "Eleven lot pages, as shown to bidders at home from Friday at seven until the lot came up. The last two columns were added after the sale."
      },
      "columns": [
        "Sale",
        "Lot",
        "Description",
        "Suggested bid",
        "Sold for",
        "Buyer"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Lot pages · Row 01, Sale",
              "text": "6 Oct"
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Lot pages · Row 01, Lot",
              "text": "44"
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "Lot pages · Row 01, Description",
              "text": "George III sextant"
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "Lot pages · Row 01, Suggested bid",
              "text": "£340"
            },
            {
              "pinId": "d14-p06",
              "contextLabel": "Lot pages · Row 01, Sold for",
              "text": "£340"
            },
            {
              "pinId": "d14-p07",
              "contextLabel": "Lot pages · Row 01, Buyer",
              "text": "31"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p08",
              "contextLabel": "Lot pages · Row 02, Sale",
              "text": "6 Oct"
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "Lot pages · Row 02, Lot",
              "text": "71"
            },
            {
              "pinId": "d14-p10",
              "contextLabel": "Lot pages · Row 02, Description",
              "text": "George III tea caddy"
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "Lot pages · Row 02, Suggested bid",
              "text": "None"
            },
            {
              "pinId": "d14-p12",
              "contextLabel": "Lot pages · Row 02, Sold for",
              "text": "£75"
            },
            {
              "pinId": "d14-p13",
              "contextLabel": "Lot pages · Row 02, Buyer",
              "text": "In the room"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p14",
              "contextLabel": "Lot pages · Row 03, Sale",
              "text": "13 Oct"
            },
            {
              "pinId": "d14-p15",
              "contextLabel": "Lot pages · Row 03, Lot",
              "text": "36"
            },
            {
              "pinId": "d14-p16",
              "contextLabel": "Lot pages · Row 03, Description",
              "text": "George III door knobs"
            },
            {
              "pinId": "d14-p17",
              "contextLabel": "Lot pages · Row 03, Suggested bid",
              "text": "£20"
            },
            {
              "pinId": "d14-p18",
              "contextLabel": "Lot pages · Row 03, Sold for",
              "text": "£20"
            },
            {
              "pinId": "d14-p19",
              "contextLabel": "Lot pages · Row 03, Buyer",
              "text": "55"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p20",
              "contextLabel": "Lot pages · Row 04, Sale",
              "text": "13 Oct"
            },
            {
              "pinId": "d14-p21",
              "contextLabel": "Lot pages · Row 04, Lot",
              "text": "112"
            },
            {
              "pinId": "d14-p22",
              "contextLabel": "Lot pages · Row 04, Description",
              "text": "George III telescope"
            },
            {
              "pinId": "d14-p23",
              "contextLabel": "Lot pages · Row 04, Suggested bid",
              "text": "£190"
            },
            {
              "pinId": "d14-p24",
              "contextLabel": "Lot pages · Row 04, Sold for",
              "text": "£190"
            },
            {
              "pinId": "d14-p25",
              "contextLabel": "Lot pages · Row 04, Buyer",
              "text": "31"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d14-p26",
              "contextLabel": "Lot pages · Row 05, Sale",
              "text": "20 Oct"
            },
            {
              "pinId": "d14-p27",
              "contextLabel": "Lot pages · Row 05, Lot",
              "text": "23"
            },
            {
              "pinId": "d14-p28",
              "contextLabel": "Lot pages · Row 05, Description",
              "text": "George III chart of an estuary"
            },
            {
              "pinId": "d14-p29",
              "contextLabel": "Lot pages · Row 05, Suggested bid",
              "text": "£100"
            },
            {
              "pinId": "d14-p30",
              "contextLabel": "Lot pages · Row 05, Sold for",
              "text": "£100"
            },
            {
              "pinId": "d14-p31",
              "contextLabel": "Lot pages · Row 05, Buyer",
              "text": "68"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d14-p32",
              "contextLabel": "Lot pages · Row 06, Sale",
              "text": "20 Oct"
            },
            {
              "pinId": "d14-p33",
              "contextLabel": "Lot pages · Row 06, Lot",
              "text": "87"
            },
            {
              "pinId": "d14-p34",
              "contextLabel": "Lot pages · Row 06, Description",
              "text": "George III ship’s bell"
            },
            {
              "pinId": "d14-p35",
              "contextLabel": "Lot pages · Row 06, Suggested bid",
              "text": "£700"
            },
            {
              "pinId": "d14-p36",
              "contextLabel": "Lot pages · Row 06, Sold for",
              "text": "£700"
            },
            {
              "pinId": "d14-p37",
              "contextLabel": "Lot pages · Row 06, Buyer",
              "text": "68"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d14-p38",
              "contextLabel": "Lot pages · Row 07, Sale",
              "text": "20 Oct"
            },
            {
              "pinId": "d14-p39",
              "contextLabel": "Lot pages · Row 07, Lot",
              "text": "90"
            },
            {
              "pinId": "d14-p40",
              "contextLabel": "Lot pages · Row 07, Description",
              "text": "Hat stand, bentwood"
            },
            {
              "pinId": "d14-p41",
              "contextLabel": "Lot pages · Row 07, Suggested bid",
              "text": "None"
            },
            {
              "pinId": "d14-p42",
              "contextLabel": "Lot pages · Row 07, Sold for",
              "text": "£40"
            },
            {
              "pinId": "d14-p43",
              "contextLabel": "Lot pages · Row 07, Buyer",
              "text": "In the room"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d14-p44",
              "contextLabel": "Lot pages · Row 08, Sale",
              "text": "27 Oct"
            },
            {
              "pinId": "d14-p45",
              "contextLabel": "Lot pages · Row 08, Lot",
              "text": "61"
            },
            {
              "pinId": "d14-p46",
              "contextLabel": "Lot pages · Row 08, Description",
              "text": "George III barometer"
            },
            {
              "pinId": "d14-p47",
              "contextLabel": "Lot pages · Row 08, Suggested bid",
              "text": "£460"
            },
            {
              "pinId": "d14-p48",
              "contextLabel": "Lot pages · Row 08, Sold for",
              "text": "£460"
            },
            {
              "pinId": "d14-p49",
              "contextLabel": "Lot pages · Row 08, Buyer",
              "text": "74"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d14-p50",
              "contextLabel": "Lot pages · Row 09, Sale",
              "text": "27 Oct"
            },
            {
              "pinId": "d14-p51",
              "contextLabel": "Lot pages · Row 09, Lot",
              "text": "74"
            },
            {
              "pinId": "d14-p52",
              "contextLabel": "Lot pages · Row 09, Description",
              "text": "George III doll’s house"
            },
            {
              "pinId": "d14-p53",
              "contextLabel": "Lot pages · Row 09, Suggested bid",
              "text": "£90"
            },
            {
              "pinId": "d14-p54",
              "contextLabel": "Lot pages · Row 09, Sold for",
              "text": "£90"
            },
            {
              "pinId": "d14-p55",
              "contextLabel": "Lot pages · Row 09, Buyer",
              "text": "81"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d14-p56",
              "contextLabel": "Lot pages · Row 10, Sale",
              "text": "27 Oct"
            },
            {
              "pinId": "d14-p57",
              "contextLabel": "Lot pages · Row 10, Lot",
              "text": "80"
            },
            {
              "pinId": "d14-p58",
              "contextLabel": "Lot pages · Row 10, Description",
              "text": "George III commode"
            },
            {
              "pinId": "d14-p59",
              "contextLabel": "Lot pages · Row 10, Suggested bid",
              "text": "None"
            },
            {
              "pinId": "d14-p60",
              "contextLabel": "Lot pages · Row 10, Sold for",
              "text": "£320"
            },
            {
              "pinId": "d14-p61",
              "contextLabel": "Lot pages · Row 10, Buyer",
              "text": "41"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d14-p62",
              "contextLabel": "Lot pages · Row 11, Sale",
              "text": "3 Nov"
            },
            {
              "pinId": "d14-p63",
              "contextLabel": "Lot pages · Row 11, Lot",
              "text": "33"
            },
            {
              "pinId": "d14-p64",
              "contextLabel": "Lot pages · Row 11, Description",
              "text": "George III ship in a bottle, dated 1987"
            },
            {
              "pinId": "d14-p65",
              "contextLabel": "Lot pages · Row 11, Suggested bid",
              "text": "£50"
            },
            {
              "pinId": "d14-p66",
              "contextLabel": "Lot pages · Row 11, Sold for",
              "text": "£50"
            },
            {
              "pinId": "d14-p67",
              "contextLabel": "Lot pages · Row 11, Buyer",
              "text": "68"
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-15",
      "code": "DAY-15",
      "title": "The Porter’s Day Book",
      "subtitle": "What came in, what went out",
      "categoryLabel": "DAY BOOK",
      "date": "3 Nov 2029",
      "author": "Emlyn Tull",
      "meetingLocation": "The back door",
      "attendeesPin": {
        "pinId": "d15-p01",
        "contextLabel": "Day book · Heading",
        "text": "E. Tull. In on Thursdays, out on Saturdays. If it is not in here, I did not lift it."
      },
      "agendaItems": [
        {
          "heading": "September",
          "entries": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Day book · 31 August",
              "text": "31 Aug: Photographs of everything now. What I can lift goes on the old sideboard in the vestry. What I can’t gets done by the door. I am not carrying a mangle to have its picture taken."
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "Day book · 8 September",
              "text": "8 Sep: Boy came for the suit of armour with a wheelbarrow. Not paid. Not let go. Gave him a biscuit. He saluted."
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Day book · 15 September",
              "text": "15 Sep: Slate clock back to Mrs Birtwell. She had hoped for more."
            },
            {
              "pinId": "d15-p05",
              "contextLabel": "Day book · 20 September",
              "text": "20 Sep: Piano in. Walnut. Three castors. Burn on the lid, shape of an iron. F sharp sticks. So does my back."
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "Day book · 22 September",
              "text": "22 Sep: Piano out, six o’clock. To Mr Fairbrace’s, over the road."
            }
          ]
        },
        {
          "heading": "October",
          "entries": [
            {
              "pinId": "d15-p07",
              "contextLabel": "Day book · 4 October",
              "text": "4 Oct: Piano in. Walnut. Three castors. Burn on the lid, shape of an iron. Hello again."
            },
            {
              "pinId": "d15-p08",
              "contextLabel": "Day book · 11 October",
              "text": "11 Oct: Piano in. Property of a lady. Three castors, burn on the lid, F sharp sticks. I said good morning to it."
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "Day book · 18 October",
              "text": "18 Oct: Piano in, from a rectory. Three castors and the burn. The rectory must have the same iron."
            },
            {
              "pinId": "d15-p10",
              "contextLabel": "Day book · 18 October, later",
              "text": "18 Oct: Cuckoo clock in, going. Can’t find how you stop it. Left it in the vestry."
            },
            {
              "pinId": "d15-p11",
              "contextLabel": "Day book · 20 October",
              "text": "20 Oct: Cuckoo clock sold to a deaf gentleman. Everybody pleased."
            },
            {
              "pinId": "d15-p12",
              "contextLabel": "Day book · 25 October",
              "text": "25 Oct: Hamper came for Mr Bear. Signed for it. Stood it at his feet till Friday, in case. The pears were good."
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "Day book · 26 October",
              "text": "26 Oct: Lot 58, set of teeth. A gentleman came to the viewing, and they were his. Lot withdrawn. He wore them home."
            }
          ]
        },
        {
          "heading": "November",
          "entries": [
            {
              "pinId": "d15-p14",
              "contextLabel": "Day book · 1 November",
              "text": "1 Nov: Piano in. Three castors, burn, F sharp. I hold the door and it more or less walks."
            },
            {
              "pinId": "d15-p15",
              "contextLabel": "Day book · 3 November",
              "text": "3 Nov: Piano out. Over the road."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d15-p16",
          "contextLabel": "Day book · To do",
          "text": "See the doctor about my back. See Mr Fairbrace about my back."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-16",
      "code": "SCHED-16",
      "title": "Schedule 4: Prompt Pay",
      "subtitle": "Sent on request",
      "categoryLabel": "CONTRACT SCHEDULE",
      "date": "29 Oct 2029",
      "author": "Lotwhistle Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d16-p01",
          "contextLabel": "Schedule 4 · Version",
          "text": "Draft 3, 29 October 2029"
        },
        "ownerPin": {
          "pinId": "d16-p02",
          "contextLabel": "Schedule 4 · Owner",
          "text": "Lotwhistle Ltd, with Pennyforth Advances Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d16-p03",
          "contextLabel": "Schedule 4 · Review",
          "text": "None before signature"
        },
        "classificationPin": {
          "pinId": "d16-p04",
          "contextLabel": "Schedule 4 · Readers",
          "text": "Anybody who asks"
        }
      },
      "sections": [
        {
          "number": "4.",
          "heading": "Prompt Pay",
          "clauses": [
            {
              "pinId": "d16-p05",
              "contextLabel": "Schedule 4 · 4.1",
              "text": "On the Tuesday after a sale, Pennyforth Advances Ltd pays each seller for every lot that Thrice records as sold, less the house’s commission."
            },
            {
              "pinId": "d16-p06",
              "contextLabel": "Schedule 4 · 4.2",
              "text": "No charge is made to the house or to the seller for this payment."
            },
            {
              "pinId": "d16-p07",
              "contextLabel": "Schedule 4 · 4.3",
              "text": "If the buyer has not paid within 70 days of the sale, the house shall pay Pennyforth what the seller was paid, and 3 per cent."
            },
            {
              "pinId": "d16-p08",
              "contextLabel": "Schedule 4 · 4.4",
              "text": "While Thrice is on trial, and until the agreement is signed, Pennyforth bears any such loss itself."
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "Schedule 4 · 4.5",
              "text": "From the day of signature, 4.3 applies to every sale held since 1 September 2029."
            },
            {
              "pinId": "d16-p10",
              "contextLabel": "Schedule 4 · 4.6",
              "text": "The house may strike out this Schedule before it signs. The rest of the agreement is not affected."
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-17",
      "code": "HAMMER-17",
      "title": "The Hammer Book",
      "subtitle": "Some lines, 1921 to 2029",
      "categoryLabel": "HAMMER BOOK",
      "date": "3 Nov 2029",
      "author": "The auctioneers",
      "headerNotePin": {
        "pinId": "d17-p01",
        "contextLabel": "Hammer book · Heading",
        "text": "Written in the pulpit, in ink, as the hammer falls. It has been kept since 1888, and it has never been wrong, although it has been wet."
      },
      "columns": [
        "Date",
        "Lot",
        "What it was",
        "Price called",
        "What was written"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Hammer book · Row 01, Date",
              "text": "12 Mar 1921"
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Hammer book · Row 01, Lot",
              "text": "40"
            },
            {
              "pinId": "d17-p04",
              "contextLabel": "Hammer book · Row 01, What it was",
              "text": "Bear, stuffed, standing"
            },
            {
              "pinId": "d17-p05",
              "contextLabel": "Hammer book · Row 01, Price called",
              "text": "£2"
            },
            {
              "pinId": "d17-p06",
              "contextLabel": "Hammer book · Row 01, What was written",
              "text": "Wanted £5. Not sold"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d17-p07",
              "contextLabel": "Hammer book · Row 02, Date",
              "text": "19 Mar 1921"
            },
            {
              "pinId": "d17-p08",
              "contextLabel": "Hammer book · Row 02, Lot",
              "text": "3"
            },
            {
              "pinId": "d17-p09",
              "contextLabel": "Hammer book · Row 02, What it was",
              "text": "The same bear"
            },
            {
              "pinId": "d17-p10",
              "contextLabel": "Hammer book · Row 02, Price called",
              "text": "£1 10s"
            },
            {
              "pinId": "d17-p11",
              "contextLabel": "Hammer book · Row 02, What was written",
              "text": "Wanted £3. Not sold"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d17-p12",
              "contextLabel": "Hammer book · Row 03, Date",
              "text": "26 Mar 1921"
            },
            {
              "pinId": "d17-p13",
              "contextLabel": "Hammer book · Row 03, Lot",
              "text": "61"
            },
            {
              "pinId": "d17-p14",
              "contextLabel": "Hammer book · Row 03, What it was",
              "text": "The same bear"
            },
            {
              "pinId": "d17-p15",
              "contextLabel": "Hammer book · Row 03, Price called",
              "text": "15s"
            },
            {
              "pinId": "d17-p16",
              "contextLabel": "Hammer book · Row 03, What was written",
              "text": "Wanted £1. Not sold. Oh, let him stay"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d17-p17",
              "contextLabel": "Hammer book · Row 04, Date",
              "text": "2 Apr 1921"
            },
            {
              "pinId": "d17-p18",
              "contextLabel": "Hammer book · Row 04, Lot",
              "text": "17"
            },
            {
              "pinId": "d17-p19",
              "contextLabel": "Hammer book · Row 04, What it was",
              "text": "Umbrella stand"
            },
            {
              "pinId": "d17-p20",
              "contextLabel": "Hammer book · Row 04, Price called",
              "text": "4s"
            },
            {
              "pinId": "d17-p21",
              "contextLabel": "Hammer book · Row 04, What was written",
              "text": "Wanted 10s. Not sold. Put down to the bear, for company"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d17-p22",
              "contextLabel": "Hammer book · Row 05, Date",
              "text": "6 Jun 1953"
            },
            {
              "pinId": "d17-p23",
              "contextLabel": "Hammer book · Row 05, Lot",
              "text": "33"
            },
            {
              "pinId": "d17-p24",
              "contextLabel": "Hammer book · Row 05, What it was",
              "text": "Television set"
            },
            {
              "pinId": "d17-p25",
              "contextLabel": "Hammer book · Row 05, Price called",
              "text": "£9"
            },
            {
              "pinId": "d17-p26",
              "contextLabel": "Hammer book · Row 05, What was written",
              "text": "Wanted £20. To the bear. He may as well watch it"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d17-p27",
              "contextLabel": "Hammer book · Row 06, Date",
              "text": "22 Jul 1989"
            },
            {
              "pinId": "d17-p28",
              "contextLabel": "Hammer book · Row 06, Lot",
              "text": "70"
            },
            {
              "pinId": "d17-p29",
              "contextLabel": "Hammer book · Row 06, What it was",
              "text": "Exercise bicycle"
            },
            {
              "pinId": "d17-p30",
              "contextLabel": "Hammer book · Row 06, Price called",
              "text": "£8"
            },
            {
              "pinId": "d17-p31",
              "contextLabel": "Hammer book · Row 06, What was written",
              "text": "Wanted £15. To the bear. It would do him good"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d17-p32",
              "contextLabel": "Hammer book · Row 07, Date",
              "text": "1 Sep 2029"
            },
            {
              "pinId": "d17-p33",
              "contextLabel": "Hammer book · Row 07, Lot",
              "text": "14"
            },
            {
              "pinId": "d17-p34",
              "contextLabel": "Hammer book · Row 07, What it was",
              "text": "Clock, no hands"
            },
            {
              "pinId": "d17-p35",
              "contextLabel": "Hammer book · Row 07, Price called",
              "text": "£180"
            },
            {
              "pinId": "d17-p36",
              "contextLabel": "Hammer book · Row 07, What was written",
              "text": "To the bear"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d17-p37",
              "contextLabel": "Hammer book · Row 08, Date",
              "text": "22 Sep 2029"
            },
            {
              "pinId": "d17-p38",
              "contextLabel": "Hammer book · Row 08, Lot",
              "text": "88"
            },
            {
              "pinId": "d17-p39",
              "contextLabel": "Hammer book · Row 08, What it was",
              "text": "Piano"
            },
            {
              "pinId": "d17-p40",
              "contextLabel": "Hammer book · Row 08, Price called",
              "text": "£600"
            },
            {
              "pinId": "d17-p41",
              "contextLabel": "Hammer book · Row 08, What was written",
              "text": "£500 ch, £550, £600. To the bear"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d17-p42",
              "contextLabel": "Hammer book · Row 09, Date",
              "text": "6 Oct 2029"
            },
            {
              "pinId": "d17-p43",
              "contextLabel": "Hammer book · Row 09, Lot",
              "text": "44"
            },
            {
              "pinId": "d17-p44",
              "contextLabel": "Hammer book · Row 09, What it was",
              "text": "Sextant"
            },
            {
              "pinId": "d17-p45",
              "contextLabel": "Hammer book · Row 09, Price called",
              "text": "£340"
            },
            {
              "pinId": "d17-p46",
              "contextLabel": "Hammer book · Row 09, What was written",
              "text": "£220 ch, £240, £260 ch, £280, £300, then the screen. Buyer 31"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d17-p47",
              "contextLabel": "Hammer book · Row 10, Date",
              "text": "13 Oct 2029"
            },
            {
              "pinId": "d17-p48",
              "contextLabel": "Hammer book · Row 10, Lot",
              "text": "60"
            },
            {
              "pinId": "d17-p49",
              "contextLabel": "Hammer book · Row 10, What it was",
              "text": "Garden bench"
            },
            {
              "pinId": "d17-p50",
              "contextLabel": "Hammer book · Row 10, Price called",
              "text": "£55"
            },
            {
              "pinId": "d17-p51",
              "contextLabel": "Hammer book · Row 10, What was written",
              "text": "Screen went black at lot 60. Carried on. It came back at lot 71. Nobody noticed but the accountant"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d17-p52",
              "contextLabel": "Hammer book · Row 11, Date",
              "text": "20 Oct 2029"
            },
            {
              "pinId": "d17-p53",
              "contextLabel": "Hammer book · Row 11, Lot",
              "text": "151"
            },
            {
              "pinId": "d17-p54",
              "contextLabel": "Hammer book · Row 11, What it was",
              "text": "Piano"
            },
            {
              "pinId": "d17-p55",
              "contextLabel": "Hammer book · Row 11, Price called",
              "text": "£750"
            },
            {
              "pinId": "d17-p56",
              "contextLabel": "Hammer book · Row 11, What was written",
              "text": "To the bear"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d17-p57",
              "contextLabel": "Hammer book · Row 12, Date",
              "text": "27 Oct 2029"
            },
            {
              "pinId": "d17-p58",
              "contextLabel": "Hammer book · Row 12, Lot",
              "text": "80"
            },
            {
              "pinId": "d17-p59",
              "contextLabel": "Hammer book · Row 12, What it was",
              "text": "Commode"
            },
            {
              "pinId": "d17-p60",
              "contextLabel": "Hammer book · Row 12, Price called",
              "text": "£320"
            },
            {
              "pinId": "d17-p61",
              "contextLabel": "Hammer book · Row 12, What was written",
              "text": "Up from £20. Buyers 41 and 42, both on the screen. Neither would stop. I had to sit down"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d17-p62",
              "contextLabel": "Hammer book · Row 13, Date",
              "text": "27 Oct 2029"
            },
            {
              "pinId": "d17-p63",
              "contextLabel": "Hammer book · Row 13, Lot",
              "text": "54"
            },
            {
              "pinId": "d17-p64",
              "contextLabel": "Hammer book · Row 13, What it was",
              "text": "Barber’s pole"
            },
            {
              "pinId": "d17-p65",
              "contextLabel": "Hammer book · Row 13, Price called",
              "text": "£85"
            },
            {
              "pinId": "d17-p66",
              "contextLabel": "Hammer book · Row 13, What was written",
              "text": "To the bear"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-18",
      "code": "FIRMS-18",
      "title": "The Four Outside Firms",
      "subtitle": "And when they answer",
      "categoryLabel": "SUPPLIER LIST",
      "date": "29 Oct 2029",
      "author": "Lotwhistle Ltd",
      "headerNotePin": {
        "pinId": "d18-p01",
        "contextLabel": "Outside firms · Heading",
        "text": "Every firm that Thrice speaks to on the house’s behalf. Lotwhistle chooses them. Please do not ring them yourself."
      },
      "columns": [
        "Firm",
        "What it does",
        "When it answers",
        "What it is sent"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Outside firms · Row 01, Firm",
              "text": "Plainface Ltd, Swindon"
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Outside firms · Row 01, What it does",
              "text": "Compares a new bidder’s photograph with their papers"
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Outside firms · Row 01, When it answers",
              "text": "Day and night, except Sundays from 18:00 to 23:00, when it is shut for upkeep"
            },
            {
              "pinId": "d18-p05",
              "contextLabel": "Outside firms · Row 01, What it is sent",
              "text": "Photograph, name, date of birth"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d18-p06",
              "contextLabel": "Outside firms · Row 02, Firm",
              "text": "Pennyforth Advances Ltd, Leeds"
            },
            {
              "pinId": "d18-p07",
              "contextLabel": "Outside firms · Row 02, What it does",
              "text": "Pays the sellers on Tuesdays"
            },
            {
              "pinId": "d18-p08",
              "contextLabel": "Outside firms · Row 02, When it answers",
              "text": "Monday to Friday, 08:00 to 17:00"
            },
            {
              "pinId": "d18-p09",
              "contextLabel": "Outside firms · Row 02, What it is sent",
              "text": "Sold lots, prices, sellers’ bank details"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d18-p10",
              "contextLabel": "Outside firms · Row 03, Firm",
              "text": "The card bank"
            },
            {
              "pinId": "d18-p11",
              "contextLabel": "Outside firms · Row 03, What it does",
              "text": "Takes the buyer’s card on its own page"
            },
            {
              "pinId": "d18-p12",
              "contextLabel": "Outside firms · Row 03, When it answers",
              "text": "Always"
            },
            {
              "pinId": "d18-p13",
              "contextLabel": "Outside firms · Row 03, What it is sent",
              "text": "The total, and nothing about the lot"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d18-p14",
              "contextLabel": "Outside firms · Row 04, Firm",
              "text": "County Police, stolen property desk"
            },
            {
              "pinId": "d18-p15",
              "contextLabel": "Outside firms · Row 04, What it does",
              "text": "Looks through the pictures for things that are missing"
            },
            {
              "pinId": "d18-p16",
              "contextLabel": "Outside firms · Row 04, When it answers",
              "text": "Every night at 02:00"
            },
            {
              "pinId": "d18-p17",
              "contextLabel": "Outside firms · Row 04, What it is sent",
              "text": "Pictures of the lots. No names"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-19",
      "code": "NIGHT-19",
      "title": "The Hoist and the Vestry",
      "subtitle": "Weights by day, movement by night",
      "categoryLabel": "SYSTEM LOG",
      "date": "3 Nov 2029",
      "author": "The alarm company",
      "systemName": "CHAPEL HILL · HOIST AND ALARM",
      "queryWindowPin": {
        "pinId": "d19-p01",
        "contextLabel": "Building log · Range",
        "text": "Asked for by the analyst: heavy lifts on Thursdays, and movement between 22:00 and 07:00, from 20 September to 3 November 2029. All doors stayed shut on every night shown."
      },
      "sourceHeading": "Sensor",
      "entries": [
        {
          "pinId": "d19-p02",
          "contextLabel": "Building log · Line 01",
          "timestamp": "Thu 20 Sep 2029 14:10",
          "actor": "Hoist",
          "sourceIp": "Load cell",
          "action": "Lifted",
          "target": "Back door to chapel",
          "outcome": "OK",
          "detail": "214 kg"
        },
        {
          "pinId": "d19-p03",
          "contextLabel": "Building log · Line 02",
          "timestamp": "Thu 27 Sep 2029 11:32",
          "actor": "Hoist",
          "sourceIp": "Load cell",
          "action": "Lifted",
          "target": "Back door to chapel",
          "outcome": "OK",
          "detail": "96 kg"
        },
        {
          "pinId": "d19-p04",
          "contextLabel": "Building log · Line 03",
          "timestamp": "Thu 4 Oct 2029 14:05",
          "actor": "Hoist",
          "sourceIp": "Load cell",
          "action": "Lifted",
          "target": "Back door to chapel",
          "outcome": "OK",
          "detail": "214 kg"
        },
        {
          "pinId": "d19-p05",
          "contextLabel": "Building log · Line 04",
          "timestamp": "Thu 11 Oct 2029 13:58",
          "actor": "Hoist",
          "sourceIp": "Load cell",
          "action": "Lifted",
          "target": "Back door to chapel",
          "outcome": "OK",
          "detail": "214 kg"
        },
        {
          "pinId": "d19-p06",
          "contextLabel": "Building log · Line 05",
          "timestamp": "Thu 18 Oct 2029 14:01",
          "actor": "Hoist",
          "sourceIp": "Load cell",
          "action": "Lifted",
          "target": "Back door to chapel",
          "outcome": "OK",
          "detail": "214 kg"
        },
        {
          "pinId": "d19-p07",
          "contextLabel": "Building log · Line 06",
          "timestamp": "Fri 19 Oct 2029 01:00",
          "actor": "Alarm",
          "sourceIp": "Vestry, wall",
          "action": "Movement",
          "target": "Small, near the ceiling",
          "outcome": "NO ALARM",
          "detail": "1 time"
        },
        {
          "pinId": "d19-p08",
          "contextLabel": "Building log · Line 07",
          "timestamp": "Fri 19 Oct 2029 02:00",
          "actor": "Alarm",
          "sourceIp": "Vestry, wall",
          "action": "Movement",
          "target": "Small, near the ceiling",
          "outcome": "NO ALARM",
          "detail": "2 times"
        },
        {
          "pinId": "d19-p09",
          "contextLabel": "Building log · Line 08",
          "timestamp": "Fri 19 Oct 2029 03:00",
          "actor": "Alarm",
          "sourceIp": "Vestry, wall",
          "action": "Movement",
          "target": "Small, near the ceiling",
          "outcome": "NO ALARM",
          "detail": "3 times"
        },
        {
          "pinId": "d19-p10",
          "contextLabel": "Building log · Line 09",
          "timestamp": "Sat 20 Oct 2029 04:00",
          "actor": "Alarm",
          "sourceIp": "Vestry, wall",
          "action": "Movement",
          "target": "Small, near the ceiling",
          "outcome": "NO ALARM",
          "detail": "4 times"
        },
        {
          "pinId": "d19-p11",
          "contextLabel": "Building log · Line 10",
          "timestamp": "Thu 25 Oct 2029 10:20",
          "actor": "Hoist",
          "sourceIp": "Load cell",
          "action": "Lifted",
          "target": "Back door to chapel",
          "outcome": "OK",
          "detail": "141 kg"
        },
        {
          "pinId": "d19-p12",
          "contextLabel": "Building log · Line 11",
          "timestamp": "Thu 1 Nov 2029 14:03",
          "actor": "Hoist",
          "sourceIp": "Load cell",
          "action": "Lifted",
          "target": "Back door to chapel",
          "outcome": "OK",
          "detail": "214 kg"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-20",
      "code": "PHOTO-20",
      "title": "The Picture Sheet",
      "subtitle": "Friday 2 November, in the vestry",
      "categoryLabel": "PICTURE SHEET",
      "date": "2 Nov 2029",
      "author": "Emlyn Tull",
      "headerNotePin": {
        "pinId": "d20-p01",
        "contextLabel": "Picture sheet · Heading",
        "text": "One picture of each. The sideboard is George III, and came with the last vicar but nine. It is not for sale, and it is not to be stood on."
      },
      "columns": [
        "Lot",
        "What I put in front of the camera",
        "Where",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d20-p02",
              "contextLabel": "Picture sheet · Row 01, Lot",
              "text": "12"
            },
            {
              "pinId": "d20-p03",
              "contextLabel": "Picture sheet · Row 01, What I put in front of the camera",
              "text": "Child’s bicycle"
            },
            {
              "pinId": "d20-p04",
              "contextLabel": "Picture sheet · Row 01, Where",
              "text": "On the vestry sideboard"
            },
            {
              "pinId": "d20-p05",
              "contextLabel": "Picture sheet · Row 01, Remark",
              "text": "Bell works"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d20-p06",
              "contextLabel": "Picture sheet · Row 02, Lot",
              "text": "21"
            },
            {
              "pinId": "d20-p07",
              "contextLabel": "Picture sheet · Row 02, What I put in front of the camera",
              "text": "Wedding dress"
            },
            {
              "pinId": "d20-p08",
              "contextLabel": "Picture sheet · Row 02, Where",
              "text": "On the vestry sideboard"
            },
            {
              "pinId": "d20-p09",
              "contextLabel": "Picture sheet · Row 02, Remark",
              "text": "Hung on the mirror"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d20-p10",
              "contextLabel": "Picture sheet · Row 03, Lot",
              "text": "27"
            },
            {
              "pinId": "d20-p11",
              "contextLabel": "Picture sheet · Row 03, What I put in front of the camera",
              "text": "Golf clubs"
            },
            {
              "pinId": "d20-p12",
              "contextLabel": "Picture sheet · Row 03, Where",
              "text": "On the vestry sideboard"
            },
            {
              "pinId": "d20-p13",
              "contextLabel": "Picture sheet · Row 03, Remark",
              "text": "Laid flat"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d20-p14",
              "contextLabel": "Picture sheet · Row 04, Lot",
              "text": "33"
            },
            {
              "pinId": "d20-p15",
              "contextLabel": "Picture sheet · Row 04, What I put in front of the camera",
              "text": "Ship in a bottle"
            },
            {
              "pinId": "d20-p16",
              "contextLabel": "Picture sheet · Row 04, Where",
              "text": "On the vestry sideboard"
            },
            {
              "pinId": "d20-p17",
              "contextLabel": "Picture sheet · Row 04, Remark",
              "text": "The Commander stood and looked at it"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d20-p18",
              "contextLabel": "Picture sheet · Row 05, Lot",
              "text": "36"
            },
            {
              "pinId": "d20-p19",
              "contextLabel": "Picture sheet · Row 05, What I put in front of the camera",
              "text": "Wardrobe"
            },
            {
              "pinId": "d20-p20",
              "contextLabel": "Picture sheet · Row 05, Where",
              "text": "By the door"
            },
            {
              "pinId": "d20-p21",
              "contextLabel": "Picture sheet · Row 05, Remark",
              "text": "Not moving that twice"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d20-p22",
              "contextLabel": "Picture sheet · Row 06, Lot",
              "text": "41"
            },
            {
              "pinId": "d20-p23",
              "contextLabel": "Picture sheet · Row 06, What I put in front of the camera",
              "text": "Teapot, caravan"
            },
            {
              "pinId": "d20-p24",
              "contextLabel": "Picture sheet · Row 06, Where",
              "text": "On the vestry sideboard"
            },
            {
              "pinId": "d20-p25",
              "contextLabel": "Picture sheet · Row 06, Remark",
              "text": "My wife has one"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d20-p26",
              "contextLabel": "Picture sheet · Row 07, Lot",
              "text": "52"
            },
            {
              "pinId": "d20-p27",
              "contextLabel": "Picture sheet · Row 07, What I put in front of the camera",
              "text": "Longcase clock, made here in 1780"
            },
            {
              "pinId": "d20-p28",
              "contextLabel": "Picture sheet · Row 07, Where",
              "text": "By the door"
            },
            {
              "pinId": "d20-p29",
              "contextLabel": "Picture sheet · Row 07, Remark",
              "text": "Next to the fire extinguisher"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d20-p30",
              "contextLabel": "Picture sheet · Row 08, Lot",
              "text": "60"
            },
            {
              "pinId": "d20-p31",
              "contextLabel": "Picture sheet · Row 08, What I put in front of the camera",
              "text": "Garden roller"
            },
            {
              "pinId": "d20-p32",
              "contextLabel": "Picture sheet · Row 08, Where",
              "text": "By the door"
            },
            {
              "pinId": "d20-p33",
              "contextLabel": "Picture sheet · Row 08, Remark",
              "text": "Rolled it"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d20-p34",
              "contextLabel": "Picture sheet · Row 09, Lot",
              "text": "64"
            },
            {
              "pinId": "d20-p35",
              "contextLabel": "Picture sheet · Row 09, What I put in front of the camera",
              "text": "Fondue set"
            },
            {
              "pinId": "d20-p36",
              "contextLabel": "Picture sheet · Row 09, Where",
              "text": "On the vestry sideboard"
            },
            {
              "pinId": "d20-p37",
              "contextLabel": "Picture sheet · Row 09, Remark",
              "text": "Six forks. I counted"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d20-p38",
              "contextLabel": "Picture sheet · Row 10, Lot",
              "text": "70"
            },
            {
              "pinId": "d20-p39",
              "contextLabel": "Picture sheet · Row 10, What I put in front of the camera",
              "text": "Rowing machine"
            },
            {
              "pinId": "d20-p40",
              "contextLabel": "Picture sheet · Row 10, Where",
              "text": "By the door"
            },
            {
              "pinId": "d20-p41",
              "contextLabel": "Picture sheet · Row 10, Remark",
              "text": "Sat on it. Did not row"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d20-p42",
              "contextLabel": "Picture sheet · Row 11, Lot",
              "text": "77"
            },
            {
              "pinId": "d20-p43",
              "contextLabel": "Picture sheet · Row 11, What I put in front of the camera",
              "text": "The piano"
            },
            {
              "pinId": "d20-p44",
              "contextLabel": "Picture sheet · Row 11, Where",
              "text": "By the door"
            },
            {
              "pinId": "d20-p45",
              "contextLabel": "Picture sheet · Row 11, Remark",
              "text": "It knows where to stand"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d20-p46",
              "contextLabel": "Picture sheet · Row 12, Lot",
              "text": "83"
            },
            {
              "pinId": "d20-p47",
              "contextLabel": "Picture sheet · Row 12, What I put in front of the camera",
              "text": "Electric toaster"
            },
            {
              "pinId": "d20-p48",
              "contextLabel": "Picture sheet · Row 12, Where",
              "text": "On the vestry sideboard"
            },
            {
              "pinId": "d20-p49",
              "contextLabel": "Picture sheet · Row 12, Remark",
              "text": "Crumbs"
            }
          ]
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-21",
      "code": "CERT-21",
      "title": "Test of a Catalogue Writer",
      "subtitle": "Thrice, version 4",
      "categoryLabel": "TEST CERTIFICATE",
      "date": "14 May 2029",
      "author": "Brockwether Testing",
      "issuerName": "Brockwether Testing, Walsall",
      "standardTitle": "Descriptions of household and antique goods",
      "certificateNumberPin": {
        "pinId": "d21-p01",
        "contextLabel": "Test certificate · Number",
        "text": "Certificate 0288, 14 May 2029"
      },
      "registeredEntityPin": {
        "pinId": "d21-p02",
        "contextLabel": "Test certificate · Tested for",
        "text": "Lotwhistle Ltd, Stourbridge"
      },
      "scopeStatementPin": {
        "pinId": "d21-p03",
        "contextLabel": "Test certificate · What was tested",
        "text": "100 objects, one picture of each. 96 were described correctly. The other four were hats."
      },
      "coveredLocationsPin": {
        "pinId": "d21-p04",
        "contextLabel": "Test certificate · How",
        "text": "Each object stood by itself on white paper, under two lamps. There was nothing else in the picture."
      },
      "validityDatesPin": {
        "pinId": "d21-p05",
        "contextLabel": "Test certificate · Dates",
        "text": "Tested from 7 to 11 May 2029. This certificate has no end date."
      },
      "accreditationNotePin": {
        "pinId": "d21-p06",
        "contextLabel": "Test certificate · Remarks",
        "text": "We were not asked to test it in a room with furniture in it."
      },
      "signatory": "P. Brockwether"
    },
    {
      "kind": "register",
      "id": "doc-22",
      "code": "SET-22",
      "title": "Every Switch in Thrice",
      "subtitle": "As they stood on 3 November",
      "categoryLabel": "SETTINGS",
      "date": "3 Nov 2029",
      "author": "Safiya Merriden",
      "headerNotePin": {
        "pinId": "d22-p01",
        "contextLabel": "Settings · Heading",
        "text": "All settings at Wragthorpe’s. “As supplied” means that nobody has touched it since the box was opened."
      },
      "columns": [
        "Setting",
        "What it does",
        "Now",
        "Last changed"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d22-p02",
              "contextLabel": "Settings · Row 01, Setting",
              "text": "Suggested bid"
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "Settings · Row 01, What it does",
              "text": "Takes the highest sealed bid and adds one step. If there is no sealed bid, shows nothing"
            },
            {
              "pinId": "d22-p04",
              "contextLabel": "Settings · Row 01, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p05",
              "contextLabel": "Settings · Row 01, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d22-p06",
              "contextLabel": "Settings · Row 02, Setting",
              "text": "Outside firm does not answer"
            },
            {
              "pinId": "d22-p07",
              "contextLabel": "Settings · Row 02, What it does",
              "text": "Waits five seconds, writes PASS and carries on"
            },
            {
              "pinId": "d22-p08",
              "contextLabel": "Settings · Row 02, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p09",
              "contextLabel": "Settings · Row 02, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d22-p10",
              "contextLabel": "Settings · Row 03, Setting",
              "text": "No-sale button"
            },
            {
              "pinId": "d22-p11",
              "contextLabel": "Settings · Row 03, What it does",
              "text": "Marks a lot that did not reach its price"
            },
            {
              "pinId": "d22-p12",
              "contextLabel": "Settings · Row 03, Now",
              "text": "HIDDEN"
            },
            {
              "pinId": "d22-p13",
              "contextLabel": "Settings · Row 03, Last changed",
              "text": "25 August, for Mr L. Wragthorpe. It was where his thumb goes"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d22-p14",
              "contextLabel": "Settings · Row 04, Setting",
              "text": "Buyer number"
            },
            {
              "pinId": "d22-p15",
              "contextLabel": "Settings · Row 04, What it does",
              "text": "Every lot with a price must have one"
            },
            {
              "pinId": "d22-p16",
              "contextLabel": "Settings · Row 04, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p17",
              "contextLabel": "Settings · Row 04, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d22-p18",
              "contextLabel": "Settings · Row 05, Setting",
              "text": "Catalogue writer"
            },
            {
              "pinId": "d22-p19",
              "contextLabel": "Settings · Row 05, What it does",
              "text": "Reads the whole picture, corner to corner"
            },
            {
              "pinId": "d22-p20",
              "contextLabel": "Settings · Row 05, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p21",
              "contextLabel": "Settings · Row 05, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d22-p22",
              "contextLabel": "Settings · Row 06, Setting",
              "text": "Cut out the background"
            },
            {
              "pinId": "d22-p23",
              "contextLabel": "Settings · Row 06, What it does",
              "text": "Removes everything behind the lot first"
            },
            {
              "pinId": "d22-p24",
              "contextLabel": "Settings · Row 06, Now",
              "text": "OFF"
            },
            {
              "pinId": "d22-p25",
              "contextLabel": "Settings · Row 06, Last changed",
              "text": "As supplied. It adds two seconds"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d22-p26",
              "contextLabel": "Settings · Row 07, Setting",
              "text": "Seen this before"
            },
            {
              "pinId": "d22-p27",
              "contextLabel": "Settings · Row 07, What it does",
              "text": "Warns when a new lot looks like an old one"
            },
            {
              "pinId": "d22-p28",
              "contextLabel": "Settings · Row 07, Now",
              "text": "OFF"
            },
            {
              "pinId": "d22-p29",
              "contextLabel": "Settings · Row 07, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d22-p30",
              "contextLabel": "Settings · Row 08, Setting",
              "text": "Nightly picture copy"
            },
            {
              "pinId": "d22-p31",
              "contextLabel": "Settings · Row 08, What it does",
              "text": "Sends the pictures out at 02:00"
            },
            {
              "pinId": "d22-p32",
              "contextLabel": "Settings · Row 08, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p33",
              "contextLabel": "Settings · Row 08, Last changed",
              "text": "30 August, for Miss Speight and a constable"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d22-p34",
              "contextLabel": "Settings · Row 09, Setting",
              "text": "Birthday card"
            },
            {
              "pinId": "d22-p35",
              "contextLabel": "Settings · Row 09, What it does",
              "text": "Sends one to every buyer"
            },
            {
              "pinId": "d22-p36",
              "contextLabel": "Settings · Row 09, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p37",
              "contextLabel": "Settings · Row 09, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d22-p38",
              "contextLabel": "Settings · Row 10, Setting",
              "text": "Gold customer"
            },
            {
              "pinId": "d22-p39",
              "contextLabel": "Settings · Row 10, What it does",
              "text": "After 200 lots"
            },
            {
              "pinId": "d22-p40",
              "contextLabel": "Settings · Row 10, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p41",
              "contextLabel": "Settings · Row 10, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d22-p42",
              "contextLabel": "Settings · Row 11, Setting",
              "text": "Microphone"
            },
            {
              "pinId": "d22-p43",
              "contextLabel": "Settings · Row 11, What it does",
              "text": "None fitted"
            },
            {
              "pinId": "d22-p44",
              "contextLabel": "Settings · Row 11, Now",
              "text": "NONE"
            },
            {
              "pinId": "d22-p45",
              "contextLabel": "Settings · Row 11, Last changed",
              "text": "There has never been one"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-23",
      "code": "WEB-23",
      "title": "Public Search: News and notices",
      "subtitle": "Results for “Lotwhistle”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "5 Nov 2029",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d23-p01",
        "contextLabel": "Public Search · Heading",
        "text": "Every result, newest first."
      },
      "columns": [
        "Headline",
        "Extract",
        "Source",
        "Published"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d23-p02",
              "contextLabel": "Public Search · Row 01, Headline",
              "text": "Stourbridge firm wins hammer award"
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "Public Search · Row 01, Extract",
              "text": "Lotwhistle Ltd was named Newcomer of the Year for Thrice. The trophy was sold by accident during the dinner."
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "Public Search · Row 01, Source",
              "text": "Saleroom Weekly"
            },
            {
              "pinId": "d23-p05",
              "contextLabel": "Public Search · Row 01, Published",
              "text": "19 Oct 2029"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d23-p06",
              "contextLabel": "Public Search · Row 02, Headline",
              "text": "Residents complain about Lotwhistle"
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "Public Search · Row 02, Extract",
              "text": "Neighbours of Lotwhistle Kennels, near Rugby, say that the owner’s whistle cannot be heard by anybody, and that this is what worries them."
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "Public Search · Row 02, Source",
              "text": "Rugby Evening Echo"
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "Public Search · Row 02, Published",
              "text": "2 Oct 2029"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d23-p10",
              "contextLabel": "Public Search · Row 03, Headline",
              "text": "Chapel auctioneer tries bids from the sofa"
            },
            {
              "pinId": "d23-p11",
              "contextLabel": "Public Search · Row 03, Extract",
              "text": "“I have sold to people who were asleep before,” said Mr Lemuel Wragthorpe, “but never in their own homes.” The rooms are using Thrice, by Lotwhistle."
            },
            {
              "pinId": "d23-p12",
              "contextLabel": "Public Search · Row 03, Source",
              "text": "Thrawl Valley Post"
            },
            {
              "pinId": "d23-p13",
              "contextLabel": "Public Search · Row 03, Published",
              "text": "7 Sep 2029"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d23-p14",
              "contextLabel": "Public Search · Row 04, Headline",
              "text": "Lotwhistle opens second office"
            },
            {
              "pinId": "d23-p15",
              "contextLabel": "Public Search · Row 04, Extract",
              "text": "Managing director Julian Pocklesby described it as “bijou”. It is above a chip shop."
            },
            {
              "pinId": "d23-p16",
              "contextLabel": "Public Search · Row 04, Source",
              "text": "Black Country Trade News"
            },
            {
              "pinId": "d23-p17",
              "contextLabel": "Public Search · Row 04, Published",
              "text": "11 Jun 2029"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d23-p18",
              "contextLabel": "Public Search · Row 05, Headline",
              "text": "Fine for barking"
            },
            {
              "pinId": "d23-p19",
              "contextLabel": "Public Search · Row 05, Extract",
              "text": "Lotwhistle Kennels was fined £200. The dogs did not attend."
            },
            {
              "pinId": "d23-p20",
              "contextLabel": "Public Search · Row 05, Source",
              "text": "Rugby Evening Echo"
            },
            {
              "pinId": "d23-p21",
              "contextLabel": "Public Search · Row 05, Published",
              "text": "14 Feb 2029"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-24",
      "code": "TIN-24",
      "title": "The Bear’s Tin",
      "subtitle": "Cash received",
      "categoryLabel": "CASH BOOK",
      "date": "3 Nov 2029",
      "author": "Emlyn Tull",
      "headerNotePin": {
        "pinId": "d24-p01",
        "contextLabel": "Bear’s tin · Heading",
        "text": "Received by the bear, in cash. Counted on Saturdays by me and one of the lads. Kept in the tin behind his left foot."
      },
      "columns": [
        "Sale",
        "Cash",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d24-p02",
              "contextLabel": "Bear’s tin · Row 01, Sale",
              "text": "1 Sep"
            },
            {
              "pinId": "d24-p03",
              "contextLabel": "Bear’s tin · Row 01, Cash",
              "text": "£21.10"
            },
            {
              "pinId": "d24-p04",
              "contextLabel": "Bear’s tin · Row 01, Remark",
              "text": "One button"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d24-p05",
              "contextLabel": "Bear’s tin · Row 02, Sale",
              "text": "8 Sep"
            },
            {
              "pinId": "d24-p06",
              "contextLabel": "Bear’s tin · Row 02, Cash",
              "text": "£17.40"
            },
            {
              "pinId": "d24-p07",
              "contextLabel": "Bear’s tin · Row 02, Remark",
              "text": "A boy put in 50p, and saluted"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d24-p08",
              "contextLabel": "Bear’s tin · Row 03, Sale",
              "text": "15 Sep"
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "Bear’s tin · Row 03, Cash",
              "text": "£19.85"
            },
            {
              "pinId": "d24-p10",
              "contextLabel": "Bear’s tin · Row 03, Remark",
              "text": "Mrs Birtwell, before she went home"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d24-p11",
              "contextLabel": "Bear’s tin · Row 04, Sale",
              "text": "22 Sep"
            },
            {
              "pinId": "d24-p12",
              "contextLabel": "Bear’s tin · Row 04, Cash",
              "text": "£24.60"
            },
            {
              "pinId": "d24-p13",
              "contextLabel": "Bear’s tin · Row 04, Remark",
              "text": "One button, matches the first"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d24-p14",
              "contextLabel": "Bear’s tin · Row 05, Sale",
              "text": "29 Sep"
            },
            {
              "pinId": "d24-p15",
              "contextLabel": "Bear’s tin · Row 05, Cash",
              "text": "£16.25"
            },
            {
              "pinId": "d24-p16",
              "contextLabel": "Bear’s tin · Row 05, Remark",
              "text": "Wet day"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d24-p17",
              "contextLabel": "Bear’s tin · Row 06, Sale",
              "text": "6 Oct"
            },
            {
              "pinId": "d24-p18",
              "contextLabel": "Bear’s tin · Row 06, Cash",
              "text": "£22.30"
            },
            {
              "pinId": "d24-p19",
              "contextLabel": "Bear’s tin · Row 06, Remark",
              "text": "Three foreign coins, not counted"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d24-p20",
              "contextLabel": "Bear’s tin · Row 07, Sale",
              "text": "13 Oct"
            },
            {
              "pinId": "d24-p21",
              "contextLabel": "Bear’s tin · Row 07, Cash",
              "text": "£25.05"
            },
            {
              "pinId": "d24-p22",
              "contextLabel": "Bear’s tin · Row 07, Remark",
              "text": "People had time, while the screen was off"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d24-p23",
              "contextLabel": "Bear’s tin · Row 08, Sale",
              "text": "20 Oct"
            },
            {
              "pinId": "d24-p24",
              "contextLabel": "Bear’s tin · Row 08, Cash",
              "text": "£18.75"
            },
            {
              "pinId": "d24-p25",
              "contextLabel": "Bear’s tin · Row 08, Remark",
              "text": "One peppermint"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d24-p26",
              "contextLabel": "Bear’s tin · Row 09, Sale",
              "text": "27 Oct"
            },
            {
              "pinId": "d24-p27",
              "contextLabel": "Bear’s tin · Row 09, Cash",
              "text": "£23.60"
            },
            {
              "pinId": "d24-p28",
              "contextLabel": "Bear’s tin · Row 09, Remark",
              "text": "Everybody was in a good mood after the commode"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d24-p29",
              "contextLabel": "Bear’s tin · Row 10, Sale",
              "text": "3 Nov"
            },
            {
              "pinId": "d24-p30",
              "contextLabel": "Bear’s tin · Row 10, Cash",
              "text": "£23.50"
            },
            {
              "pinId": "d24-p31",
              "contextLabel": "Bear’s tin · Row 10, Remark",
              "text": "Total £212.40. Blackpool is £190 for the coach"
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-25",
      "code": "LOST-25",
      "title": "Engagements, Autumn 2029",
      "subtitle": "Six, all lost",
      "categoryLabel": "NOTEBOOK",
      "date": "3 Nov 2029",
      "author": "Commander Penhallick",
      "meetingLocation": "The bay window, Thrawl Quay",
      "attendeesPin": {
        "pinId": "d25-p01",
        "contextLabel": "Commander’s notebook · Heading",
        "text": "Cdr H. Penhallick. Private. Lent to the analyst on condition that it is not shown to anybody from the ferry."
      },
      "agendaItems": [
        {
          "heading": "October",
          "entries": [
            {
              "pinId": "d25-p02",
              "contextLabel": "Commander’s notebook · 6 October",
              "text": "6 Oct, lot 44: Sextant. My sealed bid £320. Went for £340, to somebody on the screen."
            },
            {
              "pinId": "d25-p03",
              "contextLabel": "Commander’s notebook · 13 October",
              "text": "13 Oct, lot 112: Telescope. My sealed bid £180. Went for £190. The screen again."
            },
            {
              "pinId": "d25-p04",
              "contextLabel": "Commander’s notebook · 20 October, first",
              "text": "20 Oct, lot 23: Chart. My sealed bid £95. Went for £100. I could have drawn a better one."
            },
            {
              "pinId": "d25-p05",
              "contextLabel": "Commander’s notebook · 20 October, second",
              "text": "20 Oct, lot 87: Ship’s bell. My sealed bid £650, which is more than I have. Went for £700."
            },
            {
              "pinId": "d25-p06",
              "contextLabel": "Commander’s notebook · 27 October",
              "text": "27 Oct, lot 61: Barometer. My sealed bid £440. Went for £460. The glass is falling."
            }
          ]
        },
        {
          "heading": "November",
          "entries": [
            {
              "pinId": "d25-p07",
              "contextLabel": "Commander’s notebook · 3 November",
              "text": "3 Nov, lot 33: Ship in a bottle. My sealed bid £45. Went for £50. I made that ship. I sold it in 1991, and I should have liked it back."
            },
            {
              "pinId": "d25-p08",
              "contextLabel": "Commander’s notebook · 3 November, later",
              "text": "Watched Miss Speight through the whole of lot 33. She hummed. It was “Eternal Father, Strong to Save”. She must know."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d25-p09",
          "contextLabel": "Commander’s notebook · Reminder",
          "text": "Reminder: the new man at the harbour office was a steward on the Thrawl ferry. Keep to the other side of the road."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-11",
      "title": "The black book",
      "providerName": "Isolde Speight",
      "description": "What each seller hoped for. She will want it back.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "The joining list",
      "providerName": "Thrice joining page",
      "description": "Who asked to bid from home, and what the check said.",
      "slotCost": 1
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "The box sheet",
      "providerName": "Isolde Speight",
      "description": "What was in the mahogany box on Fridays.",
      "slotCost": 1
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "The lot pages",
      "providerName": "Thrice",
      "description": "What people at home were shown the night before a sale.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "The porter’s day book",
      "providerName": "Emlyn Tull",
      "description": "What came in at the back door, and what went out.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "Schedule 4",
      "providerName": "Lotwhistle Ltd",
      "description": "The dry part of the agreement.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "The hammer book",
      "providerName": "Lemuel Wragthorpe",
      "description": "Some lines from 1921 to last Saturday, in ink.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "The outside firms",
      "providerName": "Lotwhistle Ltd",
      "description": "The four firms that Thrice speaks to.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "The hoist and alarm log",
      "providerName": "The alarm company",
      "description": "What was lifted by day, and what moved by night.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "The picture sheet",
      "providerName": "Emlyn Tull",
      "description": "How last week’s catalogue pictures were taken.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "The test certificate",
      "providerName": "Brockwether Testing",
      "description": "How the catalogue writer earned its 96.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "The settings page",
      "providerName": "Safiya Merriden",
      "description": "Every switch in Thrice, and who last touched it.",
      "slotCost": 2
    },
    {
      "id": "req-13",
      "documentId": "doc-24",
      "title": "The bear’s tin",
      "providerName": "Emlyn Tull",
      "description": "Cash received, sale by sale.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-25",
      "title": "The Commander’s notebook",
      "providerName": "Commander Penhallick",
      "description": "Six lots, and what he thinks about them.",
      "slotCost": 1
    },
    {
      "id": "req-15",
      "documentId": "doc-23",
      "title": "News and notices",
      "providerName": "Public sources",
      "description": "Press and trade stories that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Thea Wragthorpe",
      "role": "Owner",
      "organisation": "Wragthorpe’s Auction Rooms",
      "location": "The vestry",
      "look": {
        "skin": 3,
        "hair": "bob",
        "tone": "brown",
        "top": "blazer",
        "colour": "green",
        "specs": "square"
      },
      "slotCost": 2,
      "bio": "Thirty-four. An accountant until April. Has a calculator in her pocket and touches it when she is worried.",
      "openingLine": "You have an hour, and I have it down as an hour. Sit in a pew. Not that one, it folds.",
      "defaultPinReaction": "I have looked at that twice. It does not add up to anything, and I have tried.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-01"
        ],
        "reaction": "That is my memo. I checked the figures. I may not have checked what they were figures of."
      },
      "questions": [
        {
          "id": "i01-q1",
          "prompt": "What did you do with the good news?",
          "response": "I ordered a roof. Slates, lead, everything. £17,500, and £6,000 of it has gone already. I had two columns, you see. What we owe, and what we are owed, and the second one had a bear in it. I have not told my uncle about the slates.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Thea · Answer 1"
        },
        {
          "id": "i01-q2",
          "prompt": "How do you get on with your uncle?",
          "response": "He was promised this place, I think. Nobody wrote it down. My father left it to the one who could count. Lemuel says things in there, and the whole room laughs, and then he looks at me to see whether I am going to ask. So I do not ask. I just write down that it happened.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Thea · Answer 2"
        },
        {
          "id": "i01-q3",
          "prompt": "Why does Fennimoor Hall matter so much?",
          "response": "It is a year’s commission in one morning. And there is Mrs Oakes, the housekeeper. She was there for forty-one years. She came in to look at the bear. She said that he had kind eyes, and could I please not tell her a number unless it was a real one.",
          "responsePinId": "i01-p03",
          "responseContextLabel": "Thea · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i01-r1",
          "triggerPinIds": [
            "d11-p02",
            "d11-p08",
            "d11-p26",
            "d11-p56",
            "d17-p17",
            "d17-p22"
          ],
          "reaction": "Then it never reached the price. So nobody bought it. Nobody bought any of them. He told me. He said “nobody” to my face, and I wrote it down as evasive. I have ordered a roof on a figure of speech.",
          "reactionPinId": "i01-p04",
          "reactionContextLabel": "Thea · Shown item 01",
          "early": {
            "questionId": "i01-q2",
            "reaction": "That is their side of the business. I am told that I may not touch the handbag, or the ink.",
            "reactionPinId": "i01-p05",
            "reactionContextLabel": "Thea · First reply 01"
          }
        },
        {
          "id": "i01-r2",
          "triggerPinIds": [
            "d16-p07",
            "d16-p09"
          ],
          "reaction": "Seventy days from the first of September is Saturday. This Saturday. I would sign on Friday and owe them for a mangle by the time the doors opened. I can do that sum in my head. I wish that I could not.",
          "reactionPinId": "i01-p06",
          "reactionContextLabel": "Thea · Shown item 02"
        },
        {
          "id": "i01-r3",
          "triggerPinIds": [
            "d11-p20",
            "d11-p44",
            "d11-p50",
            "d11-p62",
            "d15-p07",
            "d15-p09"
          ],
          "reaction": "I put them down as five pianos. I had begun to wonder whether there was a school.",
          "reactionPinId": "i01-p07",
          "reactionContextLabel": "Thea · Shown item 03"
        },
        {
          "id": "i01-r4",
          "triggerPinIds": [
            "d07-p11",
            "d05-p02",
            "d05-p35",
            "d05-p17"
          ],
          "reaction": "A George III toaster. I read that catalogue twice, for spelling. Somebody could walk in with that toaster on the thirteenth day and be entirely in the right.",
          "reactionPinId": "i01-p08",
          "reactionContextLabel": "Thea · Shown item 04"
        },
        {
          "id": "i01-r5",
          "triggerPinIds": [
            "d24-p01",
            "d24-p29",
            "d24-p02"
          ],
          "reaction": "Cash received by a bear. I found that tin on my second day, and I drew up a form for it. Then Emlyn told me about Blackpool, and I put 50p in. It is the only account in the building that balances.",
          "reactionPinId": "i01-p09",
          "reactionContextLabel": "Thea · Shown item 05"
        },
        {
          "id": "i01-r6",
          "triggerPinIds": [
            "d23-p06"
          ],
          "reaction": "Different Lotwhistle. They do dogs. I rang to make sure. The lady told me to sit, and I am sorry to say that I did.",
          "reactionPinId": "i01-p10",
          "reactionContextLabel": "Thea · Shown item 06"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Lemuel Wragthorpe",
      "role": "Auctioneer",
      "organisation": "Wragthorpe’s Auction Rooms",
      "location": "The pulpit",
      "look": {
        "skin": 2,
        "hair": "waves",
        "tone": "white",
        "top": "waistcoat",
        "colour": "red",
        "bowTie": true,
        "beard": "moustache",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Seventy-one. Has not finished a sentence quietly since 1974. Owns nine waistcoats, one of them new.",
      "openingLine": "Now then, now then, what have we here? One analyst, slight wear, no chips. Who’ll start me with a question?",
      "defaultPinReaction": "I’ve nothing on that, ladies and gentlemen. No bid. We pass on.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-17"
        ],
        "reaction": "That’s the family Bible, that is. The ink’s mine since ’81, and the wet patch was a christening."
      },
      "questions": [
        {
          "id": "i02-q1",
          "prompt": "Who has been bidding for the bear?",
          "response": "Nobody! That’s the beauty of him. Say I’ve a clock that wants two-fifty, and the room dries up at one-eighty. I can’t sell it. So I say “To the bear!”, down comes the hammer, and home it goes with Emlyn. My grandfather started it. There’s not a soul in this town who doesn’t know that.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Lemuel · Answer 1"
        },
        {
          "id": "i02-q2",
          "prompt": "So what has changed up here since September?",
          "response": "I’ve a television in the pulpit. It winks at me. In the rehearsal there was a button right where my thumb goes, and I kept unselling things, so I had them take it off. Otherwise it’s the same as ever. Oh, and there’s a little something in my wages. I didn’t like to ask.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Lemuel · Answer 2"
        },
        {
          "id": "i02-q3",
          "prompt": "What do you make of your niece?",
          "response": "The accountant? Sharp. Fair. Writes everything down. If she’d only ask me a thing, I’d tell her. She just stands there with a pencil, as if I was weather. I’d have liked to be asked.",
          "responsePinId": "i02-p03",
          "responseContextLabel": "Lemuel · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i02-r1",
          "triggerPinIds": [
            "d04-p02",
            "d04-p12",
            "d04-p27",
            "d04-p47",
            "d04-p57",
            "d04-p32",
            "d11-p02",
            "d11-p08"
          ],
          "reaction": "Yes, that’s one that didn’t get there. They’re all ones that didn’t get there. That’s what he’s for! What did she think it meant?",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Lemuel · Shown item 01"
        },
        {
          "id": "i02-r2",
          "triggerPinIds": [
            "d02-p03",
            "d06-p03",
            "d06-p04"
          ],
          "reaction": "It’s a pound. A pound for every extra lot, since September, £238. I thought that it was for the waistcoat. So I’ve had £238 for not selling things. Well, that’s the best I’ve ever been paid for it. I shall have to give it back, shan’t I? Don’t tell her yet. I’ll do it. I’ll wear the old one.",
          "reactionPinId": "i02-p05",
          "reactionContextLabel": "Lemuel · Shown item 02",
          "early": {
            "questionId": "i02-q2",
            "reaction": "Ninety-eight in a hundred! I put it down to the voice.",
            "reactionPinId": "i02-p06",
            "reactionContextLabel": "Lemuel · First reply 02"
          }
        },
        {
          "id": "i02-r3",
          "triggerPinIds": [
            "d17-p42",
            "d17-p37",
            "d07-p06"
          ],
          "reaction": "“Ch” is the chandelier. I look up there and take a bid off it, to get the room warm. It’s allowed. It’s painted on the wall. I may bid for the seller, and I stop short of his price. I have never once sold anything to a light fitting.",
          "reactionPinId": "i02-p07",
          "reactionContextLabel": "Lemuel · Shown item 03"
        },
        {
          "id": "i02-r4",
          "triggerPinIds": [
            "d17-p57",
            "d12-p07",
            "d12-p08"
          ],
          "reaction": "The Hartnolls! She’s moved into the spare room. That was his mother’s commode, and neither one would let the other have it. Twenty pounds up to three hundred and twenty, through one wall. I’ve seen marriages end quicker and cost less.",
          "reactionPinId": "i02-p08",
          "reactionContextLabel": "Lemuel · Shown item 04"
        },
        {
          "id": "i02-r5",
          "triggerPinIds": [
            "d15-p10",
            "d19-p07",
            "d19-p09"
          ],
          "reaction": "That’s the cuckoo. I had four people swear to me that the vestry was haunted, and one of them was the vicar.",
          "reactionPinId": "i02-p09",
          "reactionContextLabel": "Lemuel · Shown item 05"
        },
        {
          "id": "i02-r6",
          "triggerPinIds": [
            "d03-p34",
            "d02-p36"
          ],
          "reaction": "It’s for the deaf pews. I did wonder whether the machine could hear me. I said “bear with me” for a whole morning, to see what he’d buy. Nothing. He’s got more sense than the front row.",
          "reactionPinId": "i02-p10",
          "reactionContextLabel": "Lemuel · Shown item 06"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Miss Isolde Speight",
      "role": "Clerk",
      "organisation": "Wragthorpe’s Auction Rooms",
      "location": "Below the pulpit",
      "look": {
        "skin": 1,
        "hair": "bun",
        "tone": "grey",
        "top": "cardigan",
        "colour": "violet",
        "specs": "half",
        "extra": "pearls",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Sixty-three. Types with two fingers and has never had to go back. Keeps the black book in her handbag and the handbag on her knee.",
      "openingLine": "Good morning. You are four minutes early. I shall use them to finish this line.",
      "defaultPinReaction": "I have nothing to add to what is written there.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-08",
          "doc-11",
          "doc-13"
        ],
        "reaction": "I wrote that. You will not find a crossing-out in it."
      },
      "questions": [
        {
          "id": "i03-q1",
          "prompt": "How did the bear become a customer?",
          "response": "Mr Lemuel said “to the bear” eleven times in the rehearsal. The machine will not go on without a buyer’s number, and he had none. I telephoned the helpline. A young man said, “If Bear’s new, just register him.” So I did, on the Sunday evening. He is number nine. When Mr Lemuel says the bear, I type nine.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Isolde · Answer 1"
        },
        {
          "id": "i03-q2",
          "prompt": "What happens to the envelopes on Fridays?",
          "response": "Mr Tull turns his key and I turn mine. The seals are whole. I read each figure once, to myself, and I type it on to the lot page, as I was shown. By six they are locked away again. I have not told anybody a figure since I came here in 1988.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Isolde · Answer 2"
        },
        {
          "id": "i03-q3",
          "prompt": "What do you make of Mr Fairbrace?",
          "response": "He was Mr Lemuel’s pupil. He is very civil. He remembers how one takes one’s tea. I am aware that he brings a good many forms across the road for other people. I have thought that kind of him. I would prefer to go on thinking so.",
          "responsePinId": "i03-p03",
          "responseContextLabel": "Isolde · Answer 3"
        },
        {
          "id": "i03-q4",
          "prompt": "Who has been answering the bear’s post?",
          "response": "There has been a birthday card, a Gold certificate and an invitation to lunch. One cannot leave a letter unanswered. I thanked them on his behalf. I said that he does not go out much.",
          "responsePinId": "i03-p04",
          "responseContextLabel": "Isolde · Answer 4"
        }
      ],
      "pinReactions": [
        {
          "id": "i03-r1",
          "triggerPinIds": [
            "d12-p03",
            "d04-p01",
            "d06-p04"
          ],
          "reaction": "It asked for a photograph, so I sent the one from the parish guide. It asked when he was born. I put the day on which he was given leave to stay. It thought about it for five seconds and said PASS. I have not slept properly since. Is that forgery? I should like to be told by somebody who is not Mr Lemuel.",
          "reactionPinId": "i03-p05",
          "reactionContextLabel": "Isolde · Shown item 01",
          "early": {
            "questionId": "i03-q1",
            "reaction": "The buyer’s papers are in order. I do not discuss buyers.",
            "reactionPinId": "i03-p06",
            "reactionContextLabel": "Isolde · First reply 01"
          }
        },
        {
          "id": "i03-r2",
          "triggerPinIds": [
            "d09-p09",
            "d09-p10",
            "d25-p08"
          ],
          "reaction": "I hum hymns. I hum them because I am trying not to listen. I have not read his bids to a living soul. If he has lost by one step six times, then somebody knows them, and I should like to know who, because I typed them.",
          "reactionPinId": "i03-p07",
          "reactionContextLabel": "Isolde · Shown item 02"
        },
        {
          "id": "i03-r3",
          "triggerPinIds": [
            "d11-p20",
            "d11-p44",
            "d11-p50",
            "d11-p62",
            "d11-p86"
          ],
          "reaction": "I noticed that it was the same handwriting. I noticed at the second one. He had brought violet creams, and nobody has brought me anything since 1996. I ought to have said. I have the boxes. I do not know why I kept the boxes.",
          "reactionPinId": "i03-p08",
          "reactionContextLabel": "Isolde · Shown item 03"
        },
        {
          "id": "i03-r4",
          "triggerPinIds": [
            "d22-p30",
            "d18-p14",
            "d02-p39"
          ],
          "reaction": "That is Constable Abney. He asked in August whether he might look through the pictures at night, for stolen things. In the first week he found his own lawnmower. He was very quiet about it.",
          "reactionPinId": "i03-p09",
          "reactionContextLabel": "Isolde · Shown item 04"
        },
        {
          "id": "i03-r5",
          "triggerPinIds": [
            "d14-p02",
            "d22-p02"
          ],
          "reaction": "But that is his figure, with one step added. I typed £320 in the box marked “sealed”. It was marked “sealed”. I thought that it meant something.",
          "reactionPinId": "i03-p10",
          "reactionContextLabel": "Isolde · Shown item 05"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Emlyn Tull",
      "role": "Head porter",
      "organisation": "Wragthorpe’s Auction Rooms",
      "location": "The back door",
      "look": {
        "skin": 4,
        "hair": "crop",
        "tone": "grey",
        "top": "overalls",
        "colour": "brown",
        "beard": "stubble",
        "face": "square",
        "lines": true
      },
      "slotCost": 1,
      "bio": "Fifty-nine. Judges everything by what it weighs, people included. Has a bad back and a grudge against one instrument.",
      "openingLine": "Eleven stone two. No offence. Mind the hoist.",
      "defaultPinReaction": "Never lifted it. Can’t say.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-15",
          "doc-20",
          "doc-24"
        ],
        "reaction": "I wrote that. It’s short because I had something in the other hand."
      },
      "questions": [
        {
          "id": "i04-q1",
          "prompt": "Where do you take all these pictures?",
          "response": "In the vestry. If I can lift it, it goes on the old sideboard. George III, that sideboard, nineteen stone. If I can’t lift it, it gets done by the door. The wardrobes, the clock, the roller, the piano. I’m not paid to walk a piano round a vicar’s furniture.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Emlyn · Answer 1"
        },
        {
          "id": "i04-q2",
          "prompt": "How many pianos have you carried this autumn?",
          "response": "One. Five times. Walnut, three castors, burn on the lid where somebody’s stood an iron. In on a Thursday, up on the hoist. Out on a Saturday, over the road. I said to it last week, “One of us is going to have to retire.”",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Emlyn · Answer 2"
        },
        {
          "id": "i04-q3",
          "prompt": "What do you take home after a sale?",
          "response": "Whatever didn’t sell. Twenty-odd things, most weeks. It used to say so on my list. Now the list says sold, and I take them home anyway, because Mr Lemuel nods at me. People keep telling me thank you for the money. I don’t know what money. I just carry.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "Emlyn · Answer 3"
        },
        {
          "id": "i04-q4",
          "prompt": "How heavy would you say the bear is?",
          "response": "Nine stone. You’d think more. He’s mostly straw and good manners. I turn him a bit every spring, so the sun doesn’t get him.",
          "responsePinId": "i04-p04",
          "responseContextLabel": "Emlyn · Answer 4"
        }
      ],
      "pinReactions": [
        {
          "id": "i04-r1",
          "triggerPinIds": [
            "d04-p22",
            "d04-p37",
            "d04-p42",
            "d04-p52",
            "d04-p72",
            "d11-p20",
            "d11-p44"
          ],
          "reaction": "That’s the piano. So’s that. That’s all the same piano. A cheerful instrument? It’s never said a cheerful word to me.",
          "reactionPinId": "i04-p05",
          "reactionContextLabel": "Emlyn · Shown item 01"
        },
        {
          "id": "i04-r2",
          "triggerPinIds": [
            "d19-p02",
            "d19-p04",
            "d19-p12"
          ],
          "reaction": "214 kilos. I could have told you that without the hoist. Thirty-three stone ten. I feel every one of them on the stairs.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "Emlyn · Shown item 02"
        },
        {
          "id": "i04-r3",
          "triggerPinIds": [
            "d06-p04"
          ],
          "reaction": "That was me. I signed for it. It said Mr Bear, and he was in. There was a pork pie, and some pears. He didn’t touch them, so by the Friday I thought, well.",
          "reactionPinId": "i04-p07",
          "reactionContextLabel": "Emlyn · Shown item 03"
        },
        {
          "id": "i04-r4",
          "triggerPinIds": [
            "d09-p06",
            "d12-p04"
          ],
          "reaction": "The lad with the wheelbarrow. No money, no armour. That’s painted on the wall. He looked at it for a long time, so I let him try the gauntlet. He’s been good as gold to the bear ever since.",
          "reactionPinId": "i04-p08",
          "reactionContextLabel": "Emlyn · Shown item 04"
        },
        {
          "id": "i04-r5",
          "triggerPinIds": [
            "d19-p07",
            "d19-p08",
            "d19-p09",
            "d19-p10"
          ],
          "reaction": "Once at one, twice at two, three times at three. I’m not an educated man, but that’s a cuckoo.",
          "reactionPinId": "i04-p09",
          "reactionContextLabel": "Emlyn · Shown item 05"
        },
        {
          "id": "i04-r6",
          "triggerPinIds": [
            "d13-p01",
            "d09-p10"
          ],
          "reaction": "She turns hers, I turn mine. There’s never been a seal broken. She holds the paper against her chest like a hot-water bottle. If she’s telling anybody, she’s doing it in Welsh, and I’d know.",
          "reactionPinId": "i04-p10",
          "reactionContextLabel": "Emlyn · Shown item 06"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Cosmo Fairbrace",
      "role": "Antique dealer",
      "organisation": "Fairbrace & Nobody",
      "location": "Across the road",
      "look": {
        "skin": 2,
        "hair": "side",
        "tone": "auburn",
        "top": "coat",
        "colour": "cream",
        "extra": "neckerchief"
      },
      "slotCost": 1,
      "bio": "Fifty-five. Was Lemuel’s pupil until 2009, and has sat in the front pew every Saturday since. Can price anything except a favour.",
      "openingLine": "Darling, sit, that’s £240 but not to you. Coffee? The cup’s Worcester. The coffee, I’m afraid, is not.",
      "defaultPinReaction": "Pretty, but not my period. I couldn’t put a figure on it.",
      "questions": [
        {
          "id": "i05-q1",
          "prompt": "Why did you stop working for Lemuel?",
          "response": "I sold a lot twice. In 2009. A pair of candlesticks, two buyers, one hammer. An honest muddle, and he sent me down from that pulpit in front of the whole room. He’d taught me everything. I bought the shop opposite so that he would have to look at me. I go every Saturday. He has never once said good morning.",
          "responsePinId": "i05-p01",
          "responseContextLabel": "Cosmo · Answer 1"
        },
        {
          "id": "i05-q2",
          "prompt": "Whose forms do you carry over the road?",
          "response": "Oh, friends, clients, a rectory or two. One likes to be useful. And Miss Speight is so fond of a violet cream. Nobody ever gives that woman anything, have you noticed? I’d say that she’s the best thing in the building, and I’ve valued the building.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "Cosmo · Answer 2"
        },
        {
          "id": "i05-q3",
          "prompt": "Who are the strangers bidding from home?",
          "response": "Some are who they say. Napoleon is Mr Snaith, the barber. He likes anything off a ship, and his wife opens the post. He’s the Duchess of Malfi as well, when he’s feeling low. He tried to be somebody one Wednesday, and it threw him out. He says that Sundays are friendlier.",
          "responsePinId": "i05-p03",
          "responseContextLabel": "Cosmo · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i05-r1",
          "triggerPinIds": [
            "d15-p05",
            "d15-p07",
            "d15-p08",
            "d15-p09",
            "d15-p14",
            "d04-p37",
            "d04-p42",
            "d04-p52",
            "d11-p86"
          ],
          "reaction": "Yes. One piano. I put it in, it didn’t sell, and on the Tuesday I was sent £510. I thought, how odd. So I put it in again. I only wanted to see how many times one could sell a thing that nobody wanted. It’s five. It’s all in an envelope, inside the piano, £2,975. That’s why the F sharp sticks. I haven’t spent any. I wanted him to notice.",
          "reactionPinId": "i05-p04",
          "reactionContextLabel": "Cosmo · Shown item 01",
          "early": {
            "questionId": "i05-q2",
            "reaction": "It’s a trade full of pianos, darling. They breed.",
            "reactionPinId": "i05-p05",
            "reactionContextLabel": "Cosmo · First reply 01"
          }
        },
        {
          "id": "i05-r2",
          "triggerPinIds": [
            "d09-p03"
          ],
          "reaction": "She’s bought a coat with it? Good for her. I’ve only got mine in a piano. That’s everybody in the valley, then, being paid for things that came home. Dear me. Somebody will want that back.",
          "reactionPinId": "i05-p06",
          "reactionContextLabel": "Cosmo · Shown item 02"
        },
        {
          "id": "i05-r3",
          "triggerPinIds": [
            "d12-p06",
            "d12-p12",
            "d12-p10"
          ],
          "reaction": "That’s Mr Snaith and his hat. He does pay, you know. He pays by card, and hides the sextant in the salon. The Commander’s sextant, yes. I believe that he’s having it made into a lamp.",
          "reactionPinId": "i05-p07",
          "reactionContextLabel": "Cosmo · Shown item 03"
        },
        {
          "id": "i05-r4",
          "triggerPinIds": [
            "d05-p20",
            "d20-p26"
          ],
          "reaction": "Modern? That clock was made four doors down, in 1780, by a man with one eye. I bought it for £70 on Saturday. I’d have given two thousand. I did feel a little sick, and then I felt better.",
          "reactionPinId": "i05-p08",
          "reactionContextLabel": "Cosmo · Shown item 04"
        },
        {
          "id": "i05-r5",
          "triggerPinIds": [
            "d25-p09",
            "d25-p07"
          ],
          "reaction": "Hugh? He was never a commander, bless him. He was the purser on the ferry. Thirty years of car tickets and one drowned spaniel. Don’t you dare say so. The whole town knows, and we all salute.",
          "reactionPinId": "i05-p09",
          "reactionContextLabel": "Cosmo · Shown item 05"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Julian Pocklesby",
      "role": "Managing director",
      "organisation": "Lotwhistle Ltd",
      "location": "Stourbridge",
      "look": {
        "skin": 5,
        "hair": "short",
        "tone": "black",
        "top": "suit",
        "colour": "navy",
        "extra": "lanyard"
      },
      "slotCost": 2,
      "bio": "Forty-four. Sold houses for eleven years. Has never knowingly called a cupboard a cupboard.",
      "openingLine": "Welcome, welcome. This is the boardroom. It’s intimate. If you breathe in, I can shut the door.",
      "defaultPinReaction": "I’d call that full of potential, and leave it there.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "doc-06",
          "doc-10",
          "doc-16"
        ],
        "reaction": "My words. I would stand behind every one of them. There isn’t really room to stand anywhere else."
      },
      "questions": [
        {
          "id": "i06-q1",
          "prompt": "Who loses if a buyer never pays?",
          "response": "Ah. Well, after seventy days there’s a modest rebalancing. The house returns what the seller had, with a little something on top. Three per cent. We describe it as a conversation between friends. It’s in Schedule 4, towards the quieter end.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "Julian · Answer 1"
        },
        {
          "id": "i06-q2",
          "prompt": "Why do people like the suggestions so much?",
          "response": "They call it uncanny. I’m told that the figure is often exactly what it takes. I did ask Safiya how it was done, and she started to explain, and I’m afraid that I said “marvellous” before she’d finished. I say it quite early, as a rule.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Julian · Answer 2"
        },
        {
          "id": "i06-q3",
          "prompt": "Have you met your keenest customer?",
          "response": "Mr Bear? Not yet. He’s a private man. He wrote me the most beautiful letter, on lined paper. I had pictured somebody large. I’ve booked the Italian. They do a private room, with a view of another room.",
          "responsePinId": "i06-p03",
          "responseContextLabel": "Julian · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i06-r1",
          "triggerPinIds": [
            "d16-p09",
            "d16-p07",
            "d16-p05"
          ],
          "reaction": "Yes. On signature, the autumn comes across to the house. All ten sales. Until then Pennyforth carries it, which is why they are so very keen on Friday. It’s perfectly plain, once you’ve found it. You could strike the page out. Nobody has ever asked me to. I’d have to say yes.",
          "reactionPinId": "i06-p04",
          "reactionContextLabel": "Julian · Shown item 01"
        },
        {
          "id": "i06-r2",
          "triggerPinIds": [
            "d12-p03",
            "d17-p17",
            "d17-p22"
          ],
          "reaction": "He’s what? Since 1921? I’ve told the board about him. He’s on a slide. I sent him a hamper. Who wrote me the letter?",
          "reactionPinId": "i06-p05",
          "reactionContextLabel": "Julian · Shown item 02",
          "early": {
            "questionId": "i06-q3",
            "reaction": "Buyers come in all shapes. We never discriminate.",
            "reactionPinId": "i06-p06",
            "reactionContextLabel": "Julian · First reply 02"
          }
        },
        {
          "id": "i06-r3",
          "triggerPinIds": [
            "d21-p04",
            "d21-p06"
          ],
          "reaction": "White paper, yes. One does tidy a room before a viewing. Nobody photographs the damp. I suppose that a vestry has more in it. That’s rather the point of a vestry.",
          "reactionPinId": "i06-p07",
          "reactionContextLabel": "Julian · Shown item 03"
        },
        {
          "id": "i06-r4",
          "triggerPinIds": [
            "d23-p06"
          ],
          "reaction": "No relation. They do whistles for dogs. We get their complaints, and they’ve had one of our awards. I’m told that something has chewed it.",
          "reactionPinId": "i06-p08",
          "reactionContextLabel": "Julian · Shown item 04"
        },
        {
          "id": "i06-r5",
          "triggerPinIds": [
            "d18-p02"
          ],
          "reaction": "Shut on Sunday evenings, yes. It’s for upkeep. They told me “round the clock”, and I took that to mean the whole clock. I should have known better. I have used that phrase about a kitchen.",
          "reactionPinId": "i06-p09",
          "reactionContextLabel": "Julian · Shown item 05"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Safiya Merriden",
      "role": "Developer",
      "organisation": "Lotwhistle Ltd",
      "location": "Stourbridge",
      "look": {
        "skin": 5,
        "hair": "long",
        "tone": "black",
        "top": "jumper",
        "colour": "mustard",
        "specs": "round",
        "extra": "headset"
      },
      "slotCost": 2,
      "bio": "Thirty-one. Wrote most of Thrice and says what it does without being asked twice. Has one idea that she is proud of.",
      "openingLine": "Hi. Is this about the bear? Everyone’s being weird about the bear.",
      "defaultPinReaction": "Not mine. I don’t want to guess, guessing’s how you get bugs.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "doc-22"
        ],
        "reaction": "Mine, yeah. It does what it says. Whether anyone read what it says is a different team."
      },
      "questions": [
        {
          "id": "i07-q1",
          "prompt": "Where does the suggested bid come from?",
          "response": "That’s mine! People at home freeze, right? So I thought, what number would actually win? And we’ve got it, it’s on the lot page. Highest sealed bid, plus one step. It works every time. Sorry, why are you writing that down so slowly?",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Safiya · Answer 1"
        },
        {
          "id": "i07-q2",
          "prompt": "What happens when another firm goes quiet?",
          "response": "Five seconds, then it writes PASS and moves on. Julian’s rule. He said a sale can’t stand about waiting for a phone. Fair enough for a payment receipt. I never went back and checked what else was using it.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Safiya · Answer 2"
        },
        {
          "id": "i07-q3",
          "prompt": "How does it tell a teapot from a hat?",
          "response": "It looks at the picture. All of it, corner to corner. It doesn’t know which bit you’re selling. If there’s a giraffe behind your teapot, it’s going to have feelings about the giraffe. There’s a switch that cuts the background out. It’s off. It’s two seconds slower.",
          "responsePinId": "i07-p03",
          "responseContextLabel": "Safiya · Answer 3"
        },
        {
          "id": "i07-q4",
          "prompt": "And when nobody will pay the price?",
          "response": "There’s a button. Big red one, on the auctioneer’s screen. He rang up in August and said that his thumb kept hitting it, so we hid it. I asked what they’d use instead, and the bloke on the helpline said, “They’ve got a bear.” I honestly thought it was a brand of button.",
          "responsePinId": "i07-p04",
          "responseContextLabel": "Safiya · Answer 4"
        }
      ],
      "pinReactions": [
        {
          "id": "i07-r1",
          "triggerPinIds": [
            "d12-p03",
            "d12-p04",
            "d12-p06",
            "d12-p12"
          ],
          "reaction": "Five point nought. That’s not a check, that’s me giving up waiting. A real one takes forty seconds or so. Sunday night, isn’t it? Plainface goes down on Sunday nights, six till eleven. Oh no. How many people join on a Sunday night?",
          "reactionPinId": "i07-p05",
          "reactionContextLabel": "Safiya · Shown item 01"
        },
        {
          "id": "i07-r2",
          "triggerPinIds": [
            "d13-p02",
            "d25-p02",
            "d09-p09"
          ],
          "reaction": "He put £320 in an envelope, and I told everyone to bid £340. I’ve been telling people what’s in the box. I thought that I was being helpful. Has he got a phone? I think I should ring him.",
          "reactionPinId": "i07-p06",
          "reactionContextLabel": "Safiya · Shown item 02"
        },
        {
          "id": "i07-r3",
          "triggerPinIds": [
            "d17-p17",
            "d17-p27",
            "d11-p02",
            "d11-p08"
          ],
          "reaction": "It means not sold? The whole time? I built that man a Gold tier. He’s our test case. There’s a poster of his purchase history by the kettle.",
          "reactionPinId": "i07-p07",
          "reactionContextLabel": "Safiya · Shown item 03",
          "early": {
            "questionId": "i07-q4",
            "reaction": "He’s our best buyer. He’s never once abandoned a basket.",
            "reactionPinId": "i07-p08",
            "reactionContextLabel": "Safiya · First reply 03"
          }
        },
        {
          "id": "i07-r4",
          "triggerPinIds": [
            "d20-p02",
            "d20-p46",
            "d20-p26",
            "i04-p01",
            "d15-p02",
            "d05-p35"
          ],
          "reaction": "It’s reading the furniture. It sees that sideboard and goes, “Georgian, obviously.” And the clock’s next to a fire extinguisher, so that’s modern. That’s so stupid. That’s exactly what I’d do.",
          "reactionPinId": "i07-p09",
          "reactionContextLabel": "Safiya · Shown item 04"
        },
        {
          "id": "i07-r5",
          "triggerPinIds": [
            "d15-p05",
            "d15-p07",
            "d15-p14"
          ],
          "reaction": "It’s got a check for that. “Seen this before.” It would have shouted on the second piano. It’s off. Everything good is off, have you noticed? I put them all in, and somebody ships it with them off.",
          "reactionPinId": "i07-p10",
          "reactionContextLabel": "Safiya · Shown item 05"
        },
        {
          "id": "i07-r6",
          "triggerPinIds": [
            "d17-p47",
            "d02-p33",
            "d03-p35"
          ],
          "reaction": "Eleven minutes with no line, and they just kept going out of a book. Then she typed it all in with two fingers, and there wasn’t one mistake. I checked. I wanted there to be one.",
          "reactionPinId": "i07-p11",
          "reactionContextLabel": "Safiya · Shown item 06"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "A bidder says that somebody has been reading his sealed bids."
      },
      {
        "id": "c-02",
        "text": "The building log shows movement in the vestry at night."
      },
      {
        "id": "c-03",
        "text": "The cash book says that the bear has been given £212.40."
      },
      {
        "id": "c-04",
        "text": "The clerk says that the seals on the box were whole on every Friday."
      },
      {
        "id": "c-05",
        "text": "The day book says that a lot was withdrawn before the sale."
      },
      {
        "id": "c-06",
        "text": "The hammer book shows bids that nobody in the room had made."
      },
      {
        "id": "c-07",
        "text": "The joining list shows two bidders at one address."
      },
      {
        "id": "c-08",
        "text": "The supplier says that 98 in every 100 lots now find a buyer."
      },
      {
        "id": "c-09",
        "text": "The supplier says that a sale goes on by paper when the line fails."
      },
      {
        "id": "c-10",
        "text": "The supplier says that every bidder is checked before they may bid."
      },
      {
        "id": "c-11",
        "text": "The supplier says that every lot has its own number, so nothing is counted twice."
      },
      {
        "id": "c-12",
        "text": "The supplier says that it does not keep card numbers."
      },
      {
        "id": "c-13",
        "text": "The supplier says that nobody can see a sealed bid."
      },
      {
        "id": "c-14",
        "text": "The supplier says that only pictures of the lots leave the building at night."
      },
      {
        "id": "c-15",
        "text": "The supplier says that Prompt Pay costs the house nothing."
      },
      {
        "id": "c-16",
        "text": "The supplier says that the bear is the house’s keenest customer."
      },
      {
        "id": "c-17",
        "text": "The supplier says that the house may leave on 30 days’ notice."
      },
      {
        "id": "c-18",
        "text": "The supplier says that the suggested bid helps people to begin."
      },
      {
        "id": "c-19",
        "text": "The supplier says that Thrice describes the thing in the photograph and nothing else."
      },
      {
        "id": "c-20",
        "text": "The supplier says that Thrice does not listen to the room."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Lots put down to the bear did not sell, and Thrice counts them as sold."
      },
      {
        "id": "e-02",
        "text": "Lots put down to the bear were bought by a stranger who uses his name."
      },
      {
        "id": "e-03",
        "text": "Lots put down to the bear were bought by the auctioneer, for himself."
      },
      {
        "id": "e-04",
        "text": "Lots put down to the bear were ordered by the microphone in the pulpit."
      },
      {
        "id": "e-05",
        "text": "Lots put down to the bear were paid for in cash, out of a tin."
      },
      {
        "id": "e-06",
        "text": "Lots put down to the bear were typed in by mistake for another buyer."
      },
      {
        "id": "e-07",
        "text": "One piano has been sold over and over again, under a new number each time."
      },
      {
        "id": "e-08",
        "text": "One piano has been sold to five families, who each paid for it."
      },
      {
        "id": "e-09",
        "text": "One piano was stolen from a rectory and sold for a friend."
      },
      {
        "id": "e-10",
        "text": "One piano weighs more each time that it goes up on the hoist."
      },
      {
        "id": "e-11",
        "text": "People who join from one address are the same person, bidding against himself."
      },
      {
        "id": "e-12",
        "text": "People who join on a weekday are let in without being checked."
      },
      {
        "id": "e-13",
        "text": "People who join under an odd name are always refused."
      },
      {
        "id": "e-14",
        "text": "People who join while the checking firm is shut are let in without being checked."
      },
      {
        "id": "e-15",
        "text": "People who join with somebody else’s card are let in."
      },
      {
        "id": "e-16",
        "text": "Prompt Pay pays the sellers only after the buyers have paid."
      },
      {
        "id": "e-17",
        "text": "Prompt Pay sends the sellers’ money to the supplier’s managing director."
      },
      {
        "id": "e-18",
        "text": "Prompt Pay takes a second commission from every seller."
      },
      {
        "id": "e-19",
        "text": "Prompt Pay will leave every loss with the lender, once the house has signed."
      },
      {
        "id": "e-20",
        "text": "Prompt Pay will make the house repay whatever the bear has not paid for, once it has signed."
      },
      {
        "id": "e-21",
        "text": "Somebody has been selling pictures of the lots to thieves."
      },
      {
        "id": "e-22",
        "text": "Somebody opens the mahogany box with a copied key before Friday."
      },
      {
        "id": "e-23",
        "text": "Somebody walks about in the vestry at night, once an hour."
      },
      {
        "id": "e-24",
        "text": "Suggested bids are chosen by the clerk, who has read the envelopes."
      },
      {
        "id": "e-25",
        "text": "Suggested bids are half of what the catalogue expects."
      },
      {
        "id": "e-26",
        "text": "Suggested bids are made from the sealed bids, and they are shown to everybody at home."
      },
      {
        "id": "e-27",
        "text": "Suggested bids are taken from the last thing like it that was sold."
      },
      {
        "id": "e-28",
        "text": "Suggested bids are worked out from what each bidder has spent before."
      },
      {
        "id": "e-29",
        "text": "The auctioneer goes on bidding for the seller above the lowest price."
      },
      {
        "id": "e-30",
        "text": "The bear’s tin is where the missing £19,205 has gone."
      },
      {
        "id": "e-31",
        "text": "The line to the chapel failed, and eleven minutes of bids were lost."
      },
      {
        "id": "e-32",
        "text": "Things photographed by the door are given the wrong lot numbers."
      },
      {
        "id": "e-33",
        "text": "Things photographed on the old sideboard are called George III, and things by the door are not."
      },
      {
        "id": "e-34",
        "text": "Things photographed on white paper are called George III."
      },
      {
        "id": "e-35",
        "text": "Things that Mr Fairbrace brings in are called George III."
      },
      {
        "id": "e-36",
        "text": "Things that the clerk cannot date are called George III, to raise the price."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A clerk could be dismissed for reading letters that she never opened."
      },
      {
        "id": "m-02",
        "text": "A husband and wife could be made to pay for each other’s furniture."
      },
      {
        "id": "m-03",
        "text": "A thief could learn from the pictures what is in the vestry."
      },
      {
        "id": "m-04",
        "text": "Bidders in the room could be heard at home, and by the supplier."
      },
      {
        "id": "m-05",
        "text": "Buyers could bring things back and ask for their money."
      },
      {
        "id": "m-06",
        "text": "Buyers’ card numbers could be stolen and used."
      },
      {
        "id": "m-07",
        "text": "Coins for the porters’ outing could go missing."
      },
      {
        "id": "m-08",
        "text": "People who send in a sealed bid could be beaten by one step, every time."
      },
      {
        "id": "m-09",
        "text": "Sales could stop every time that the line to the chapel failed."
      },
      {
        "id": "m-10",
        "text": "Sellers could wait months for their money."
      },
      {
        "id": "m-11",
        "text": "Somebody could be paid again and again for a thing that he still owns."
      },
      {
        "id": "m-12",
        "text": "Somebody who cannot pay, or does not exist, could win anything in the sale."
      },
      {
        "id": "m-13",
        "text": "The chapel could be robbed at night by somebody who knows the alarm."
      },
      {
        "id": "m-14",
        "text": "The hammer book could be lost, and a century of sales with it."
      },
      {
        "id": "m-15",
        "text": "The house could be fined for taking bids from a light fitting."
      },
      {
        "id": "m-16",
        "text": "The house could lose its records when the contract ends."
      },
      {
        "id": "m-17",
        "text": "The house could owe a lender thousands of pounds, once it has signed."
      },
      {
        "id": "m-18",
        "text": "The owner could spend money from sales that never happened."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A lot that does not reach its price is marked as not sold, with a button on Miss Speight’s screen. The bear’s account is closed, and we prove both in a rehearsal before Saturday."
    },
    {
      "id": "k-02",
      "text": "Lotwhistle makes every reasonable effort to improve its descriptions of antiques."
    },
    {
      "id": "k-03",
      "text": "Miss Speight gives up her key to the mahogany box."
    },
    {
      "id": "k-04",
      "text": "Nobody may bid until Plainface has answered. No answer means no number, and everybody who joined on a Sunday evening is checked again before Saturday."
    },
    {
      "id": "k-05",
      "text": "Schedule 4 is struck out before we sign, and Pennyforth confirms in writing that we owe nothing for the ten trial sales."
    },
    {
      "id": "k-06",
      "text": "Sealed bids are kept off the lot page and out of every suggestion. Suggested bids are switched off before Saturday, and stay off until we have tested them with ten envelopes."
    },
    {
      "id": "k-07",
      "text": "The microphone in the pulpit is switched off during every sale."
    },
    {
      "id": "k-08",
      "text": "The supplier reviews the bear’s Gold membership once a year."
    }
  ],
  "midweek": {
    "kind": "departure",
    "personId": "person-04",
    "email": {
      "subject": "Emlyn is out from Thursday",
      "body": [
        "A note for your diary. Emlyn has finally agreed to see somebody about his back, and they can take him on Thursday. He will be flat on a board until Friday night. He has told the hoist.",
        "He can still be booked until the end of Wednesday, at the back door. If you had not planned to see him, nothing changes."
      ]
    }
  },
  "deskObject": {
    "id": "obj-01",
    "art": "ship",
    "code": "SHIP",
    "name": "ship in a bottle",
    "note": "“Came back this morning. The gentleman had his £50 again, and no hard feelings. You may as well have it on your desk as me have it under my arm. E. Tull.”",
    "replies": {
      "person-01": "I have had to take £50 out of the book and put a ship back in. I looked at it for eleven minutes. I do not know what to put that under.",
      "person-02": "I sold that in ’91. The man who made it stood at the back, and he took his hat off when the hammer came down. I’ve never known anybody do that for a bottle.",
      "person-03": "I hummed for that one on Saturday. “Eternal Father.” I do not choose them, you know. It looked as if it ought to have something.",
      "person-04": "Two pound three, with the stand. Give it here. I go home by Thrawl Quay. I’ll pay the £50, and I’ll leave that on his wall and ring the bell. He’ll say that he can’t think who it’s from. I’ll say nor can I.",
      "person-05": "There’s a dog on that deck, darling. … There wasn’t, you know. Not by the time they got in. Do put it down, before I say something kind.",
      "person-06": "A compact vessel, with water on all sides. I’d call it … no. I think I’d just call it a ship.",
      "person-07": "How did he get the cars in? Down the neck? One at a time? That’s months. Nobody was even going to look. I’d have painted them on."
    },
    "keptBy": "person-04"
  },
  "encodedSolution": "dd1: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"
};
