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
        "text": "Completed by Julian Pocklesby, managing director, on 29 October 2029."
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
            "text": "No attribution of the increase has been established."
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
            "text": "Plainface Ltd, Swindon, compares the photograph with the bidder’s documents."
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
            "text": "The existing mahogany deposit box remains in place."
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
            "text": "Opening bid guidance."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · BID-03 notes",
            "text": "70% of remote bidders accept the suggested opening bid."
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
            "text": "Independent test result 96/100. Four errors, all hats."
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
            "text": "Lot numbers are never reissued."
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
            "text": "Lotwhistle does not receive card numbers."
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
            "text": "The list is available on request."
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
            "text": "The 11-minute outage on 13 October did not interrupt the sale."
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
            "text": "No. Thrice has no audio input."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · EAR-01 notes",
            "text": "The pulpit microphone is chapel equipment."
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
            "text": "The house authorised this transfer."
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
            "text": "The notice period applies to either party."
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
      "title": "Thrice trial summary",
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
          "subject": "Ten-sale summary",
          "headerPin": {
            "pinId": "d06-p01",
            "contextLabel": "Lotwhistle letter · Mr Pocklesby, Heading",
            "text": "From Julian Pocklesby, managing director, Lotwhistle Ltd, 5 November 2029"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Lotwhistle letter · Mr Pocklesby, Greeting",
              "text": "Dear Thea, the figures below cover ten Saturday sales at the chapel since 1 September."
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Lotwhistle letter · Mr Pocklesby, The figures",
              "text": "Of 1,420 lots offered, 1,392 found a buyer. The recorded sale rate is 98%, compared with 81% in the house records for last year."
            },
            {
              "pinId": "d06-p04",
              "contextLabel": "Lotwhistle letter · Mr Pocklesby, Mr Bear",
              "text": "Mr Bear purchased 238 lots. No higher bids, disputes or support calls recorded. Receipt of a promotional hamper was signed for."
            },
            {
              "pinId": "d06-p05",
              "contextLabel": "Lotwhistle letter · Mr Pocklesby, Suggested bids",
              "text": "Feedback on suggested bids from remote bidders was favourable. One respondent described the facility as “like having a friend in the room”."
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Lotwhistle letter · Mr Pocklesby, Prompt Pay",
              "text": "Sellers have been paid each Tuesday at no cost to the house. Schedule 4 governs these payments and is available on request."
            },
            {
              "pinId": "d06-p07",
              "contextLabel": "Lotwhistle letter · Mr Pocklesby, Friday",
              "text": "Please return the signed agreement by 17:00 on Friday to retain remote bidding for the Fennimoor Hall sale."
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
          "text": "Signatories"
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
              "text": "The house may request changes to any setting. Lotwhistle shall implement each change within one working day."
            },
            {
              "pinId": "d10-p07",
              "contextLabel": "Draft agreement · 1.3",
              "text": "Lotwhistle shall retain bidder names solely for the house’s sales."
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
              "text": "Seller payments shall be made through Prompt Pay at no charge to the house. Schedule 4 forms part of this agreement and is available on request."
            },
            {
              "pinId": "d10-p09",
              "contextLabel": "Draft agreement · 2.2",
              "text": "Buyers shall make payment on the bank’s own page."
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
              "text": "Either party may terminate on 30 days’ notice. Payment obligations under the Schedules survive termination."
            },
            {
              "pinId": "d10-p11",
              "contextLabel": "Draft agreement · 3.2",
              "text": "The house retains its records and may print them at any time."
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
      "subtitle": "Registration extract, 24 August–3 November",
      "categoryLabel": "SYSTEM LOG",
      "date": "5 Nov 2029",
      "author": "Thrice",
      "systemName": "THRICE · JOINING PAGE",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "contextLabel": "Joining list · Range",
        "text": "Selected applications and refusals. New bidders registered in period: 93. Time measured from photograph submission to result."
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "JOIN-12 · Row 01",
          "timestamp": "Fri 24 Aug 2029 10:12",
          "actor": "Cosmo Fairbrace",
          "sourceIp": "203.0.113.18",
          "action": "Joined",
          "target": "Buyer 3",
          "outcome": "PASS",
          "detail": "Photograph: a man. Time 41.2 s"
        },
        {
          "pinId": "d12-p14",
          "contextLabel": "JOIN-12 · Row 02",
          "timestamp": "Sat 25 Aug 2029 11:08",
          "actor": "Iris Bell",
          "sourceIp": "203.0.113.26",
          "action": "Joined",
          "target": "Buyer 6",
          "outcome": "PASS",
          "detail": "Photograph: a woman. Time 43.1 s"
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "JOIN-12 · Row 03",
          "timestamp": "Sun 26 Aug 2029 19:40",
          "actor": "The Bear",
          "sourceIp": "10.40.0.21",
          "action": "Joined",
          "target": "Buyer 9",
          "outcome": "PASS",
          "detail": "Photograph: brown, standing. Born 26 March 1921. Time 5.0 s"
        },
        {
          "pinId": "d12-p15",
          "contextLabel": "JOIN-12 · Row 04",
          "timestamp": "Thu 30 Aug 2029 12:11",
          "actor": "Alan Monks",
          "sourceIp": "198.51.100.42",
          "action": "Joined",
          "target": "Buyer 15",
          "outcome": "PASS",
          "detail": "Photograph: a man. Time 52.6 s"
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "JOIN-12 · Row 05",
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
          "contextLabel": "JOIN-12 · Row 06",
          "timestamp": "Wed 5 Sep 2029 16:45",
          "actor": "Alfie Nock",
          "sourceIp": "203.0.113.81",
          "action": "Asked to join",
          "target": "No number given",
          "outcome": "REFUSED",
          "detail": "Photograph is of a dog. Time 39.4 s"
        },
        {
          "pinId": "d12-p16",
          "contextLabel": "JOIN-12 · Row 07",
          "timestamp": "Fri 7 Sep 2029 14:11",
          "actor": "Ruth Allen",
          "sourceIp": "203.0.113.39",
          "action": "Joined",
          "target": "Buyer 28",
          "outcome": "PASS",
          "detail": "Photograph: a woman. Time 45.3 s"
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "JOIN-12 · Row 08",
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
          "contextLabel": "JOIN-12 · Row 09",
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
          "contextLabel": "JOIN-12 · Row 10",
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
          "contextLabel": "JOIN-12 · Row 11",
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
          "contextLabel": "JOIN-12 · Row 12",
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
          "contextLabel": "JOIN-12 · Row 13",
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
          "contextLabel": "JOIN-12 · Row 14",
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
          "contextLabel": "JOIN-12 · Row 15",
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
          "text": "Available on request"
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
              "text": "On the Tuesday following each sale Pennyforth Advances Ltd shall remit to each seller the price of all lots recorded as sold in Thrice, less the house’s commission."
            },
            {
              "pinId": "d16-p06",
              "contextLabel": "Schedule 4 · 4.2",
              "text": "No payment fee is payable by the house or the seller."
            },
            {
              "pinId": "d16-p07",
              "contextLabel": "Schedule 4 · 4.3",
              "text": "If the buyer has not paid within 70 days of sale, the house shall reimburse Pennyforth the sum remitted to the seller plus 3 per cent of that sum."
            },
            {
              "pinId": "d16-p08",
              "contextLabel": "Schedule 4 · 4.4",
              "text": "During the trial and pending signature, Pennyforth shall bear losses arising from non-payment."
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "Schedule 4 · 4.5",
              "text": "On signature, clause 4.3 shall apply to all sales held on or after 1 September 2029."
            },
            {
              "pinId": "d16-p10",
              "contextLabel": "Schedule 4 · 4.6",
              "text": "The house may exclude this Schedule before execution without affecting the remaining terms."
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
      "title": "Thrice service providers",
      "subtitle": "Service hours and data transfers",
      "categoryLabel": "SUPPLIER LIST",
      "date": "29 Oct 2029",
      "author": "Lotwhistle Ltd",
      "headerNotePin": {
        "pinId": "d18-p01",
        "contextLabel": "Outside firms · Heading",
        "text": "External recipients selected by Lotwhistle for Thrice. All enquiries must be directed to Lotwhistle."
      },
      "columns": [
        "Organisation",
        "Service",
        "Availability",
        "Data supplied"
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
              "contextLabel": "Outside firms · Row 01, Service",
              "text": "Bidder photograph and document comparison"
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Outside firms · Row 01, Availability",
              "text": "Continuous except for scheduled maintenance on Sundays, 18:00–23:00"
            },
            {
              "pinId": "d18-p05",
              "contextLabel": "Outside firms · Row 01, Data supplied",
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
              "contextLabel": "Outside firms · Row 02, Service",
              "text": "Seller payments each Tuesday"
            },
            {
              "pinId": "d18-p08",
              "contextLabel": "Outside firms · Row 02, Availability",
              "text": "Monday to Friday, 08:00 to 17:00"
            },
            {
              "pinId": "d18-p09",
              "contextLabel": "Outside firms · Row 02, Data supplied",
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
              "text": "Card acquiring bank"
            },
            {
              "pinId": "d18-p11",
              "contextLabel": "Outside firms · Row 03, Service",
              "text": "Hosted card payment page"
            },
            {
              "pinId": "d18-p12",
              "contextLabel": "Outside firms · Row 03, Availability",
              "text": "Continuous"
            },
            {
              "pinId": "d18-p13",
              "contextLabel": "Outside firms · Row 03, Data supplied",
              "text": "Transaction total only. No lot details"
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
              "contextLabel": "Outside firms · Row 04, Service",
              "text": "Stolen property image matching"
            },
            {
              "pinId": "d18-p16",
              "contextLabel": "Outside firms · Row 04, Availability",
              "text": "Every night at 02:00"
            },
            {
              "pinId": "d18-p17",
              "contextLabel": "Outside firms · Row 04, Data supplied",
              "text": "Lot images only. No names"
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
        "text": "20 September–3 November 2029. Thursday heavy lifts and movement from 22:00 to 07:00. All doors remained closed on the nights shown."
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
        "text": "Testing in furnished rooms was outside the commissioned scope."
      },
      "signatory": "P. Brockwether"
    },
    {
      "kind": "register",
      "id": "doc-22",
      "code": "SET-22",
      "title": "Thrice settings sheet",
      "subtitle": "Wragthorpe’s, 3 November",
      "categoryLabel": "SETTINGS",
      "date": "3 Nov 2029",
      "author": "Safiya Merriden",
      "headerNotePin": {
        "pinId": "d22-p01",
        "contextLabel": "Settings · Heading",
        "text": "Configuration export for Wragthorpe’s. “As supplied” indicates the original installation value."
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
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d22-p46",
              "contextLabel": "Settings · Row 02, Setting",
              "text": "Bid increments"
            },
            {
              "pinId": "d22-p47",
              "contextLabel": "Settings · Row 02, What it does",
              "text": "Display the next increment in pounds"
            },
            {
              "pinId": "d22-p48",
              "contextLabel": "Settings · Row 02, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p49",
              "contextLabel": "Settings · Row 02, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d22-p06",
              "contextLabel": "Settings · Row 03, Setting",
              "text": "Provider timeout"
            },
            {
              "pinId": "d22-p07",
              "contextLabel": "Settings · Row 03, What it does",
              "text": "If no initial response within five seconds, record PASS and continue"
            },
            {
              "pinId": "d22-p08",
              "contextLabel": "Settings · Row 03, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p09",
              "contextLabel": "Settings · Row 03, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d22-p10",
              "contextLabel": "Settings · Row 04, Setting",
              "text": "No-sale button"
            },
            {
              "pinId": "d22-p11",
              "contextLabel": "Settings · Row 04, What it does",
              "text": "Marks a lot that did not reach its price"
            },
            {
              "pinId": "d22-p12",
              "contextLabel": "Settings · Row 04, Now",
              "text": "HIDDEN"
            },
            {
              "pinId": "d22-p13",
              "contextLabel": "Settings · Row 04, Last changed",
              "text": "25 August, L. Wragthorpe, control position"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d22-p14",
              "contextLabel": "Settings · Row 05, Setting",
              "text": "Buyer number"
            },
            {
              "pinId": "d22-p15",
              "contextLabel": "Settings · Row 05, What it does",
              "text": "Every lot with a price must have one"
            },
            {
              "pinId": "d22-p16",
              "contextLabel": "Settings · Row 05, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p17",
              "contextLabel": "Settings · Row 05, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d22-p50",
              "contextLabel": "Settings · Row 06, Setting",
              "text": "Catalogue order"
            },
            {
              "pinId": "d22-p51",
              "contextLabel": "Settings · Row 06, What it does",
              "text": "Sort by lot number"
            },
            {
              "pinId": "d22-p52",
              "contextLabel": "Settings · Row 06, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p53",
              "contextLabel": "Settings · Row 06, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d22-p18",
              "contextLabel": "Settings · Row 07, Setting",
              "text": "Catalogue writer"
            },
            {
              "pinId": "d22-p19",
              "contextLabel": "Settings · Row 07, What it does",
              "text": "Reads the whole picture, corner to corner"
            },
            {
              "pinId": "d22-p20",
              "contextLabel": "Settings · Row 07, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p21",
              "contextLabel": "Settings · Row 07, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d22-p22",
              "contextLabel": "Settings · Row 08, Setting",
              "text": "Background removal"
            },
            {
              "pinId": "d22-p23",
              "contextLabel": "Settings · Row 08, What it does",
              "text": "Removes everything behind the lot first"
            },
            {
              "pinId": "d22-p24",
              "contextLabel": "Settings · Row 08, Now",
              "text": "OFF"
            },
            {
              "pinId": "d22-p25",
              "contextLabel": "Settings · Row 08, Last changed",
              "text": "As supplied. Adds 2 s to processing time"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d22-p26",
              "contextLabel": "Settings · Row 09, Setting",
              "text": "Duplicate image alert"
            },
            {
              "pinId": "d22-p27",
              "contextLabel": "Settings · Row 09, What it does",
              "text": "Warns when a new lot looks like an old one"
            },
            {
              "pinId": "d22-p28",
              "contextLabel": "Settings · Row 09, Now",
              "text": "OFF"
            },
            {
              "pinId": "d22-p29",
              "contextLabel": "Settings · Row 09, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d22-p54",
              "contextLabel": "Settings · Row 10, Setting",
              "text": "Image orientation"
            },
            {
              "pinId": "d22-p55",
              "contextLabel": "Settings · Row 10, What it does",
              "text": "Rotate according to camera settings"
            },
            {
              "pinId": "d22-p56",
              "contextLabel": "Settings · Row 10, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p57",
              "contextLabel": "Settings · Row 10, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d22-p30",
              "contextLabel": "Settings · Row 11, Setting",
              "text": "Nightly picture copy"
            },
            {
              "pinId": "d22-p31",
              "contextLabel": "Settings · Row 11, What it does",
              "text": "Sends the pictures out at 02:00"
            },
            {
              "pinId": "d22-p32",
              "contextLabel": "Settings · Row 11, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p33",
              "contextLabel": "Settings · Row 11, Last changed",
              "text": "30 August, Miss Speight and police representative"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d22-p34",
              "contextLabel": "Settings · Row 12, Setting",
              "text": "Birthday card"
            },
            {
              "pinId": "d22-p35",
              "contextLabel": "Settings · Row 12, What it does",
              "text": "Sends one to every buyer"
            },
            {
              "pinId": "d22-p36",
              "contextLabel": "Settings · Row 12, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p37",
              "contextLabel": "Settings · Row 12, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d22-p38",
              "contextLabel": "Settings · Row 13, Setting",
              "text": "Gold customer"
            },
            {
              "pinId": "d22-p39",
              "contextLabel": "Settings · Row 13, What it does",
              "text": "After 200 lots"
            },
            {
              "pinId": "d22-p40",
              "contextLabel": "Settings · Row 13, Now",
              "text": "ON"
            },
            {
              "pinId": "d22-p41",
              "contextLabel": "Settings · Row 13, Last changed",
              "text": "As supplied"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d22-p42",
              "contextLabel": "Settings · Row 14, Setting",
              "text": "Microphone"
            },
            {
              "pinId": "d22-p43",
              "contextLabel": "Settings · Row 14, What it does",
              "text": "None fitted"
            },
            {
              "pinId": "d22-p44",
              "contextLabel": "Settings · Row 14, Now",
              "text": "NONE"
            },
            {
              "pinId": "d22-p45",
              "contextLabel": "Settings · Row 14, Last changed",
              "text": "No installation recorded"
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
      "title": "Thrice service providers",
      "providerName": "Lotwhistle Ltd",
      "description": "Firms selected by Lotwhistle, their service hours and the data supplied to each.",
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
      "title": "Thrice settings sheet",
      "providerName": "Safiya Merriden",
      "description": "Functions, current settings and change dates.",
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
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G/TMDbBI0cAPmN1ZlRKTB/cMjGj/WTWGp2CcbGCCSu6bk0jEMIwXiydPKMxAuG+OZ6dcmGnVZtYb7wzY0X3LUiIvyzwgTZESWlrqMcw8sEefEroo/F25ZuYHj2Fp2MTuwiZfj0T8mcU2msfLCbltaHaXPuYh2MDALsJTzslZ+FEF6upDs+zJSJRC926GdY009R6GL+8Q5HWtZp7uap3VhbW5erJv35jENZnGygq6bGiIqAKGT5Mw/HUVDqOK6tBVeSHYP6cq0nH0Te1W0nPXAPQpnabKAxNE5FGFO5vKCow0uCCACidT9kmNPNGzgw+3WLQdkV7yC8813WDg+2vefhoZ5C3VCt5PrkGJUeUWmib2KYAttUouJ59Y2Exk9kq2mzv5gVDBVo5nBzTQSbVWkmOnQMTdwD+bL0ed0VzZ9h9fIt4A7AXBjqpD71yUJZk6tn9bNJgAvBuu87NxZYR02sKOU7Jg7BTBcvYrk1CAAdVqiwu7MOwA8RKCO7r9DfBIEWbSX6tEzAz0e+pXiyhMEflWthryObzhsQaeZgv8QdWFpWreL95YkF3cYvpDhzCQNJkCnkf+BfB19R/r0n7FUD0p5TbeZttExFjhCuYmhwyofZ1qtFg0laRdtVd2zhLgoLlt2UKCT9Z8hDHlDpYTynycAZ0ugzfPHMEJ2Oce818XEP0J2XbSf+8t4GnBFpcHrzicFPkekmOyVIANWINnz4aSZblpzVbOa4swzFU9Sp928+TNcd166r+DMOWIaP9nG0LnrHFA6Eq2X+cU+AiMb/a/mzTAAZFqw2aLYU3ARIrev2+zXMBl0RvKM+d0oQXVXo8L7yyQdcECwkLq+XGdXUEK+wvDdIwN6ErWX48cyQX4GrofqlDkUaEHinpm2QzdqZU/ii/faPFMyWbiVrM8uHWlGsd712Xwlelat/pqjQwgPO0OrmfPUcVBla/3O7cg0A25Btpvi2BsQY0nZ/dLtZgISZVDo1vnLchB3QuyJ4M82B2ZbsM2umm1Cbj/e9YSEwzVCbFe40OzTNBNiAuPNvc8vGH9Xua7s1DEVGHGKtczj3CpCMvRzzquUZEE5AaiMpssmXmBFucn3zTV9AHDWl8r2zTYXbxCrnbjVPgFkDf+H7Mx+tq4K5cWyihZ8Fnel6ont1zRWeF6h2PTUKQ8hT6eL7J4yAm4JoovuvhN5AwoI98D9xD8Uely7k9beLhRvVeDSxc9vD2ZAsJmTmlQ1PihSrIz3xCYWd0/sgenTMhBoD/jMtoF+GXxMk/KA8g0/SHIS6t/mgG5QNBS43LOML1Y2CoPYr9kxBW5b2PKEviskWTganpP9yjcUNkKtmPKfMQppSvSZ9Mx1AH83wbCe14o9DWoc9rj6kjEFMV+0k+/UKxt7UO2I5pUgH1Yyw/zh7pVgBT5N8oz9zSQSaWil3byALBF3AO3Yt454Zho+/oCZuZgDUHIB7t/ohmNOLQO717OFLkQ1HuXX5osHPgBm8OjXoNxjRz1P4Mi0nW4FMA7rkrqIdkE+TeTTt6YAKFUICL/TqZ8mRCsQ9NT1nXBMbxPyyrKWKU04GLLPwPEcNWA7Cu+IpIRyUzBc58Ch0XdHJA7qmqWccRktEvi60bQGVUdrGu7Qy5x9F2BGvY3vwCsPbUb8zq/oIRAiVtnklaQwagtwUbGTsNk9CjZUrYLpnykEKEq8iO/MdQ51IsCwnteKNg1qV/aE99M2VmVEpMH9wyMaPtZNYPnUKx6U0y25pveXOVphWaWN8d0fFS4b45vpwWVOIA/wy+XLNF8XI5XesbnGaEY7QO/DuppzCDEV8paymnxYL1j5wa/KBiRSe+auy7aVIkciHf7a8oF4THEO8cCknDBdKASl0Kj0HzITFB72kquFdFw9VujCvNx1Uz0K4IyugGAMPAfg1tS3ACMpegzw2r6UNE8mFabDu4NtXWIS/NPknm5LOQC+psf9R1BdOQ76lqaEcgItAfPAo8VvUi9Y6MavkGsRMg6b48bgZhdXIF2qhvzePBliWKOPo4VkJ2ldvM3zz3UWcjPA9dfIxS8ROFul0PbceAJ5SeGD6t8nGm3WTWWp1y0VHXPR5KTo1DcfekLwneuYNAR1RLPfv4xqAzhW/pr61yh1FhnTxtC5xjcROwDu0LSUIQVvaLuVoJIFVmkM+Njyig4xLXvmr4Py1DMYcUu7l/iTdkNVV6PC58k6CG4Js43vuFcwH01H+4PskiIYehKsmeGMLgc/UqqNvtgkD30VrZzWsVVkcCpYt4vm2T0aYEv40/GNOl11Tb2M98gVDTcY+PKcsxpVXTkO+oL/3hYWaxTrt6PFblEvWO/Dr5BrETMNm+PC5WZmWWYJ5dvgjWVaOhOo0LaSNlE6HPjP+JhiT2plhLLbhs5qVTVC48K9nnoSIBvskamUYDUyFqiE+dkjFBcn2fjqqIFgLHpT8I/6yjcCaQGojKbHMA54TLWH8MZ6fx1wht3Yqo54E3hU/5vsljgfIVKrj+7EfhZoVaeSos1EegQjoaTb69ZyRCAN69a0zGAaI0ypl/rdMSR4C+/A/rlQPUcSCPfA6Ns4OXtB+szKjiVRKQuy2K2WYV5tBfTXhuMENVkmGaeA4toxEXNMv57ig3tdUkqt3ufYLBl5S7/k07NYEQRvUfiG/tV/EH1Xow4BOCxGMBvm1OHTPQYiW9v8nrBkPhNnGOPao4ZgWGJZrZWh2SkXZlr0jLzLIBt/JJ2yiojReRF3R6ST+vs8VCsOpY78i3JRPBjvjODbCx4FcYrMpu6Le1ViBuLdz5R0FHRRrZ7owzwXe0P+07fvKGVTEt6WnuzHNB70sEaBuNU9A2JK/4LrzH4aYkjph+fbVXtQP6G42/LKOxV1E/KZ+NVsCHUfsYfmynQFc0SwzLirH2tVV0WukPvXHxQ9CPqf/9gkE2lPp5+kxCgOelqs18bgEjsmelKssfbFckVJGr/Bv4wxTzcAldK2yCQZeUO094e5WApIIQCVm+XDfyFoU7iL6dV/CGdNupHpnChVYE/P9oI1xNMIIlanm/LaIFQ2QqPB8tcjQm9fooi8wTwPOjnd9dmG13cZOkG5he3RPT91DvvD9sg2DWxCpJn+jzIfBCDf+am6j2BUMEa5kdvcJVM2euOWtpZlDiQe/rS5gD9uAzzWiovvyzccNAr9t/XaKAIhUquP7sR+AGxXrIai0ll+FXezopr2mDYfdB+8l+KRPwRtU+jCwNcnTXBAppa6pVJpBARes4Pskj8EP1axkr+OPDwzBLKa8dsrXjNuudiFu19gdygB4Iz603Add1mkEww4Ml9qTbyNtMM5H3BQ+uSWsVQMD38CrJrzkCwXdFq0nmMhxhUiRLGD6M89VXJI3/CV9WhoH2tLsZnm2iABNAu4k/TaakB6UaGZ+dp3WEEN6LKelJh2EigD9Ny922hEPFzx1b37H0RFb++YuIJvCkdkkrum7op1VWIE4t2+mjJAOwyxzbGAFVJPD7jZoY8qJkFym8aOqpV1AiUC/a+07XMIMBDylrKafClQEJKuoN4HJF0n9f3Zrpo2RycSosqkk2BDZQ7xz/iMY09BBY7A/uYHPQcVGPm/tOl0FC4D9YahlGM8QgqZs7zQfEskRfPN1P8SczU9FrLKoJR8XXYJ4dz8k3ZdWw6T3PCdaERlE+20rvxsRg4qE/WCp4R9XjpS4dWs0W9UIHWD2NbnaxEzDZvjweBmZllmCeXb4I1gWjoTqNC2kjZQPxyJwceLMVIue8OixYaGeQYpBfuArIV6Kz1344Wul28YLATvodSZGSFUN4GgqfqKdVo+FLTOpZUmQz4D7d3ik39TZB/ry8iOATQXYIPJmqmVei86a/2WqYd8HDMX/bvfhAUvL1j4wq/KByRSe+auyrWVIkQiHf7a8oB7THEN8cDVkg9PeBnhz+rlATIqCHH5hqmDewAsCvqrzIAaOj1C89+zxHxLKxngnsfkHWc2OBnu2vaHZ1JiCuHT0Y0aXWIS/NPknmtLSA6BtJfhBkkaLxb6r8ucBCk6UuDbrNFuUSAE/JC8i2QFMAiUv9KzdX1Wcgrl1M2TCVpyAfjM8Yt0QFUSj8/4mGRPamODsqr5hgA5Olbnx7LCaUEzAOOFrpFvGCwG79Cr0XNNWyOCoKbXlxladgbk0uKMYVNRDZrd4pN5U2QY6svI/3ZNKHLT1d220mlFNBz9lqmBfBwzE/3KoMxvQyBM+8Kg5xpIUjP0/tbyjWBUPB22yaGcPFQzHZvO05wwXC0EpdSo9G5NW39x+YaphXsALgX62rPIcFYyVvDavJhvGDgC74rE5BJKKFEZpsimmyBKJRr60+iQdlJ2FPrcyYEHS3ET67uD5g9GN0YOg6m01G5FNUbg26ONfQIzH/OEv45rWSBeh6Tdp3Z9WV8UidT0j2ZVZgf7w9yTHUBsD+XA7JFlQEcLn8ushs5qVTVC58e9nnoSIBvska2UYEQ8UPzLpMVwTVQOnMym7ot2VWIB4t3PlA1TaBDw0vaaflxJcPCyzoA+Jkd9x9TYuY56FicH8oKrhHMxLXr9grOZcwQ9DuuoruEUd0Bj6brKsJoPWksdtsmnnDxROR2bv6TlD094GeHP6uYBMlsGTurVtcJlQj1v9K2zyHBQMlby2rzpYScrUfLO26MBICZXF5na9odhUmIJ4tOggyVPPw+4zqaPATQ5eYG0l+ADSRorEPretNRuRTVG4t6j/HM9IEzvxaDMeUcgZ5rI0rN0flZyCuDUvJ02SSEcvNK2nRtOUxyw3K2EJVAqdO7N2//xeQYoBvuAr4B6WjNI8Nay1nFaPGnhp6vRc0tbI4ClpteXGVp2BuTS4ophU1ENmt3ik3lTZB/qy8j/dk0octPU3rbSaEA0HP2WqYF8HDIT/buu83wQPA3khbKIFE5cDOauy7aVIkUiHY/UzZMoUDASttGwnAkwMHKOwP7mBz0HFBj5zrrWZ0cyQuvEs/FtOj1C89mzxH1OK2juodS3ACMpegj12s+aC112Cefc/JV1XVt/5KXPjzhZIQ+qpsHyG0YOKhX1gqWCfS80bfOIsJByFjIa/Kmh52sRMg6b48TlZhdXWRq2x6GSIk0mE5G8reQdQGwO4MDsmWdANnTXocCJ2mhQOm/6q73WaUc8XPHTvftuMzxQ/cikxXZNVA6czKbuinNVYgPm3c/leipXA6XPso84TiYP8Mvxk207A2OFxre3+XoWJwHygqiEczEtev2CspxzBDgO69mg3gckXSfx+NnflAlUdA7j1eaHfkNcYuq505wwXSgEpdKo9B8yExUd9pKrgHQtM2n6kqCdbBEvFOC1su9vGDkB74rD5BI7Jm4K9dXigGJdTxSN0+iQcFJ2FPDcyfBwMk4AvqbH/UdUWDkO+panh3ICKwTzsa36fQIzGfOEvY5rKC5hlPfA42k6TTUaj9rLnTZJJxy82bGdGz8kZY/P+JlhT2pmgbLbhs5qVTVC5cK973QtM0jw0LLWclo8aeGnq9FyTlsjh6Wm15cZWnYH4dLigGBTUXztpN2ALE4gAKzYp4AHOihy09XbttJoSjRt86m60mFYLFHu0aD1ci8vWPjEr8oHJ1J75q7Lu5UiRiIdj6W66hdDZQ/yz/iPZk9BBY7A/ucCPQcUEvm/tOl0FC8G9YajnmNNPULz37PEfksraO6h1LcBJil6CfLaz+t8JEkassG4jDFONACV0s+POFgkD6qmy/JqSDE5RujGu8BtRTpr/bejxW5XL1jswq/hFFlZYZT3wONpOkowGo/ay502SSccvNG5nRtOUxyw3aiEJVEodO68rIbOalM1QuXIve8FWkp344Wvkm8YLwbvoaXuYB5HYp3ntLKZH1RJFLTPppUmQjsDnNPdgCxPJQCs3aGAB0tfC+zGjquWdQInAv2vtO1zCDAQ8paykHwpIWfrkbKOG2NEZeaX19maNkchEqLNppMRPC1kncDsjmBAbBjnwMf6aDITFRv2kqiKdC0zafqSoZhsESsR4LWy728YOATvisPlEkpZJmCZ2vaGZFJiCeTT0Y0aXWIT+dPknWRLSA6BtJfgA0kaLhD63rTUbkU1RuTeo/xzPSBM78WgzH9HIGfrv6uMZi5LNhWix6KdD1RNE6jQsJI2UjAcicHHizFSLnvDpcCGhnkGKQX7gKmAeis9d+OFrpdvGCgM76HUmRkhVDeAo6n6inBaTxqL3faJZ1x8Efnd244TXHAd6MTllG00Lnzsxo6qk3UCLgD9r8WaCjcjRe/Sr9hvRi9h5a6g3gciXSf08tnflAlUdA/m1eaGfkNcE53A7I9lQGwR48DHix9LLAZO69a1wmdHPW/0rbPIcFAyVvPcvJhvGDkM74rG4RJKKFEZpsimmyBNIBr60+iQdlJ2Ef/cyYEHS3ET67uD4gdGN0YOg6m01G9GNUbg26P8cz0gTO/FoMx4QSAWlPfA7mk6SzAaj9rLnTZIIhy807adG05THLDcrYQlUCx07s3b//F5BigG+4CuhXorPXfjha6XbxgvAO/Qq9FyQ1sjgKWm15cZWnYG5NLii2RTUQ2a3eKTeVNkHuTLyP92TShy09TettJpRTRt86m60mBdLFHu0qCEfBA9BeSFsogUTlwM5q7LtpUiRScdj9TNkyhQMBK21rycCTAwco7A/uYHPQcVHfm/tOl0FC4D9YagmGNNPULy0bPEfU4raO6h1LcAIyl6D/Daz5oLXXYJ59z8lHFdW3/kpc+POFkhD6qnxPJqSDE5RunDu8BuRjoa84ixmHIWMhr8qaHnaxEyDpvjxOBmF1dZGrbHoZIiTSATkbyt5B1AbA7gwOyYYkBHeuiyk5WbdhIpBvTcvdZoTzxc8dO9+24zPFD9yKTFd0hUf5Lztb2WMk0gFI3TyZoyQD0Mscm0gBUjOHaHy/GSbjsDYYDGt7f5ehYnAfKCqYJzQCNF79+v2G5GL2HlrqDeBiddJ/H92a6aNkcnEqLOpJMRTVodotO5kyRbJAuIv7aNaDITFB72kqmFdC0zafqSoJ1sES4S4MS80H1FJEXyyNSOHEwmbgv21eKAZ11PFI3T6JBwUnYa+NzJ8HAyTgC+psf9R1VdOX/0qbTUbkM1RuDYo419AjIR84S9jmsoLmGU98DjaTpMMBqP2sudNkknHLzZt50bPyRlj8/4mWFPamSBstuGzmpVNULlx73vdC0zSPDQstZwWDxp4aer0XJOWyOCoKbXlxladgfh0uKKYFNRfO2k3YAsTiAArNungHY0F2GAyZqolXovOmv9lqmHfBwzEf27rvN8ED0I5IWxiBROXAzmrsqzlSJFKB2PpbrqF0NlD/LP+IxmTzALsdOt+0MjQAZ397m61mdBMkLqxrPxbTo9QvLcs8R+Syto7qHUtwEmKXoP9trP63wkSRqywbiMMU00AOTc8JxrRGUR7bSu/GxGDioT9YKkgH0vNG3ziLGVchY2GvypoedrETMLm+PF52YXJi5jidT0j2ZVZgP+w62dIlM/E6Teq4sITkF016HGidppUjpv+qu91mhCPFz11r37bjM8UPzNpMV3TFQO7bvf0ZkmSCYboM2gmnpTaBD20vaRf1xJAYfL8ZNrOwNih8a3t/l6FiYE8oKthHNAI0Xu0a/Ya0YvYeWuoN4HIl0n8vjZ3+V+LUsdtsiinDxTMx3qwOyPY0BsGuLAx/poMhMVG/aSqoJ0LTNp+pKhmGwRKhHgxLzQfEskRfTI1I4cTCZuCvPV4oBoXU9l+qrXgyVPMg+4zKaPcEtxE+27g+MARjc3efqWp4FyAioG87Gt+n0CMhzzhLuLayguYZT3weZpOkMyGo+rvOQJWnIB+MzxjXRAJByw3KuEJVEtdO68rIbOalM1QuTAve90LTNI8dWy1nVaPGnhp6vRc0tbI4ihptfmbiNJFLTPppUmQzsDnNPdgCxPJQCs26OABzooctPU3rbSa0A0bfOputJgXSxR7N6g9QNYVmfrkbKOG2NCYOaX19maNkchEqLKoJMRTVodotK8kyReKwuIzsH0VyFGCVrv1rrvC1xEafqSoZhsES0R4LWy728YOATvisTlEkooURmmyKabIEsgGovd14MlTjcPuMukjwE0OXmBtJfgA0kaKRX6r7rrfRYpB/ycs5d9Oy5z/JC9iGQFNg2UztyMZi5KMxWiw6adDyU6apfD5Y9yT3gM48/BhQ5AfmeCvYeWnHk/NGn0lK+GdQYkHuPNvcJzXzNE+M6r6G4hVDeBpqn6jXBaT2v8pMmaMkE4DLHNsYAVUk8PuNikjyokRXLqyLG5xmhGO0DqxbqacwgwFvKWtJp8KSFn65GzixtjRm/ml6au4wlUdA/m1eaDe0NcE53A7I9lQGwb48DH+mgyExQe9pKuhXQtM2n6kqCdbBEnFuC1w5gWJytR8s7bowIgJlcXmdr2h2FSYgrg09GNGl1iEvzT5JpuS0gOgbSX4QZJGiMU+q/LnAQpOlLh2KzRbFQgdfKvr9h4RC9KhavSimgRWWYI5tvgjGVaSx2Xw+WOd094CuDPwfR5OUF016DDidpoUDpv+qu91mlHPFzy2b37bjM8UP3IpMV2SFQOnMym7opzVWID4N3P5XoqVwOlz7KPOE0mD4HFzoA+J0J9x9fSuf90KTRU78a1xmVbI3zzvaDMb0UgTPzDoOdrPysM5q7LtpUiRSIdj9TNkyhQMBK20bCcCUFHC7HSrvtDJUUGBvmGqYV7ACoA+qu992MFLhfvmKiGbyFUGZmh1LcAIyl6CPDaz5oLXXYJ59z8knldWw6T3PCdaERlF+203/JTVV02Uu7AtO1zKTpS4N2s0WleIHWD2NbnaxEyDpvjw+VmF1dZGrbHoZIiSy4Tkc3anSJSPBOk26uLCE5BdNehxonaY1I6b4vcxOl6EiEY7JGslGA1Mm/vmLiEbwpFa5LKqNGZJkgmG6DIoJoLXVcDpc63jzhGIg+BtLn5ATQXYIPJmqiVei86a/2WqYd8HDUV/buu83wQPQjkhbaIFE5cDOauyrOVIkMgHY+luuoXQ2UP8s/4jWNPQQWOwP7nAj0HEB75v7TpdBQvBvWGpZtjPDN94IyvhWAMPAPgp6v/a0wmbgv21eKFZ11PFI3T6JBwUnYW/NzJgQdLcRLuu4PlBUZGOUbpxbvAakA6a/23o8VuVy9Y6Mav4RRZWWGU98DjaTpINRqP2sudNkknHLzVtZ0bTlMcsN2ohCVXLXSfspOVnXYSLgD0rbPpehIgHeyRqZ5gNUMYlqer0XJOWyODoKbXlxladgfh0uKMYlNRDZrd4pJ8U2Qb68vIjgE0F2GGyZqjknovSxyEqbrSYVgsUezRoPVyLy9Y+MSvygInUgrokdnmiGZbYAjg2sudF0NlDvfP+IZiT0F0+bnB9FcgQwla79C673orPVbpx7zcdFE9e+6zvNB9SCRF9s3UjhxMJm4K89Xig2ZdT2X6qteDJU8yD7jKpo8BRU4AvqfC/UdRWjl/9Km01G9GNUbk3qONfQIzH/OEuI5rKC5hlPfB5mk6TTAaj6u85AlacgH4zPGLdEBVEo/P+JhkT2pjg7KqiPF5BigG+4CqhXpaM0jw1rLWdFo8aeGnq9FzS1sjhq+m1+ZuI0kUtM+mlSZFPgOc092ALE8lAKzcpYAHOihy09TettJuRTRt86m60mBdLFHn1qD1A1hWZ+uRso4bY0Rl5pfX2Zo2RyESos2mkxFNWh2i0ryTJFouC4jOwfRXIUYJWuPUuu8LXERp+pKhmGwRKxHgtbLvbxg4BO+Kw+USSihRGabIppsgSiAa+tPokHZSdhf63MmBB0txE+u7g+YFRjdGDoOptNRvRjVG5duj/HM9IEzvxaDMfEMgZ5rI0rN0flZyDeXUvJ02SSEcvNeznRtOUxyw3K2EJVQidO7N2//xeQYoBvuAq4V6Kz1344Wul28YKwLvoaXuYB5GZ53nsr2ZH1RJFLTOo5UmSTwDnKKq+RNccB3oxOWWbTQufOzGjqqTdQIjBv2vtO1zCDEV8pa1mnwpIWfrkbOLG2NIYeaXpq7jCVR0D+bV5oR+Qy0dotO/kyRYLguIzsH0VyFGCVrt0Lrveis9VujCvNx0Vj0K4Iyvg2AMPwfgp9qIEnM1OxayzqqUDSI+Y43T6JF1UnYX+ty4jzhYIg+qo8HyakgxOUbpw7vAaUA6a/23o8VvUi9Y6MOv4WUuIF6Hot2nfHpZX2X+rcudNkgiHLzUs51qQGwP48DsnGdAR3rospOVm3YSLgD0rbPpehIhGOyRqJRgNTJv75i4hG8KTmWSytmm4Bladgbk0uKNYVMgA6XOsY84SCYPgcXOgD4nQn3H0tK5/3QpNFTvxrXGZ1sjfPO9oMxvRSBM8cWg52s/Kwzmrsu2lSJDJx3+2vKAe0xxCfTA1ZIPT3gY5M/q4AsyKghx+YaohnsAKAD6q733YwUuF++YpoJvIVQZmaHUtwAjKXoN9drPmgtddgnn3PyZcV1bDpPc8J1oRGUV6LSu/GxGDioT9YKuhn0vRWv9zu3EPgIgEvy749lpBXBT1fbQoywrDyJet5r8nyEQeUO4weLQMw5sHraIvMg7Qns10PmTwcQvTjhTuJS/0zZWfkClwe/HJQ0+V6KJ5dFiGBNz0fmk5dcmWHhZu5q8mA8eeQGvmuPGaAl8TKjJ4co/NgQ/xYCZu889E3gQsZ3vmHEvbkyvh/DNfgB6U+ma5JpeegN3qKWP8ZglH2RX8o/+0DhBdVeji/qeJwhwRbCQ6fZbcRMEXbqM7NcyXD9dqtbw3ypBa06nyPPVI1x+Xa3ahbJJZCRjT+za75orXWFQuYb/g3tdUkq6l/fIfAp6V7TigPBDDA92ArmBtsMwHnwU/c7zzioSZ1v8ztbnEldmCoK+gOd1aFcgXOLHvc9iQDQd7oWxi2sSOAz2wb7NZVY3JoOn1YiIP1IsH6bBrZB0VHUc9czvl3VKMhapzL2YMkhEcZy14LqPbwghAfLTsNxmRSFR9c2kjmoaJBnxmaCQeDpRNIfQx+uValA6ErvCrJshXjYD88TmmGpZfQ/7166YUiNEerT+zKCUcBIgC/+Io4ZuTSNb9talzmJfPgX3hqriHmBBEwj3wPyCYF1vAuzUvY4oUSwLstivlmFeYAX214bjAzVZV2bu2v7TMRswAvSl5MA1X3JHpJLnjSUGYAKt/pKkFxACfgKwnePDOlJ1U7CC8o9/MmpN/of4zDkZa1/EcXBON2pCOhi7mLDaJB1kSOzQsY9mBmdbp83yxiFCaTfKsIDMxXsLaxK/nr/bLFgxaqiP+4YtHWoUupTowWIuHiHZ9OGq1iMcdxa/mbLQPxwiA7zT/YA7Fntar8uvgC1/BzjYkZ671jAXNlK6k+qacRhpRP+O7d0tES1PrJnuyRZyEjixvtvjy3IbcVGr2PreOBIhXrXC4cp0CXVN9Y77pUcwDkFLqcC0kCQfaka9hbOWGjpEBKbYqJk9TDoXn9at8VQnMCdL8smwmnIbIg77gbyVYyJbf+Tc+90oAHpMu/rR6kMWH34O+pb/wzwdblOjlaObKxR3TaOpoZ4rFGFR0eGfoiouWThj8JKhin8IJgXuzaPbd1clTuTbvoV3BihknuDGlIh3QHwA5N3vg2xUPQ6l0aaLMlgtFpDQq8UwFRs6w/L3qIEZWnYG4tLiiGVTUQ3jm+PAOhdxS5KI59A7Yhom0sbQuew3EHlUptLw1yJMY0S6iKLKNxBpVaeSotxZYVAjrK/b4N0zBD4fm5a2gHVTMB+ojerRMBQ8XrqX9rITdx5ST/uE8cQzUG9drZj132EHcFTigPfZYVxoW6bagrtVN2V/WLaR/dg1GmAYupT4gSkWawK7ivXUcklUAq3zlrsXCAtvR6rS995/B3VUo4ntzT5GcVy/mumcLRxmGtj8hPc3LxduGLef5Nc3CjoRrY/lny8WKEm1nrxL1f5qI8ewk8vdNUJsXfaE99d4FHRNs82/wC0aPleikfnULAOU0y25pN7TIwwyXrGMstozFGIBtZfjgiARYV65CxU7KTYEMc7Ehf2CKxNvWbGVuFTR8G9Oq8bxxzIQ77xU1efMU2FQJK2kmOeWcjNmWqCB9N4oGCFWqMLL1j0dbEC7hbqCW2IWU0b7ifbdIQM/W6zYsfgpE3ZFp8j62ygPKVutjtawX3phKl2wl/+WExd7SKaY4sZhK25QqYn4g3w9fUf69IakQwsEO0S3gLbRfx53QvGY6cArRmZHu4et0iYBIknT/5z3LCsfIlq3k/6fOhFyVamPrZ8kB2tfoZ75iTwWOiHS49fTwj4QfRKimPqSOQNyWKiO8cMnGvy0VI+pwSoPGzGQ8OvvyG5Yc1i038bQJBhvROGI784kXnpCqMnyzXp5HXDAjZ7zzS0GNlH/kO3PNB7joUaVosYrGW9Zu9ui6VkzPT63udvRyDcfd1em2OTQIgYhS66HqNYxAWxFvIz/9lJ+EwRNupT9kj4ZchK3mPSCYShxBraN8JQ+HWVQsdrE4Ag3aGVPsdjl0z4LMlC5nOmBIBhnS6be48QoATVnt/qKvhtEC3VG+Kb+wjYRfRamnu7VOkZmR6marY56TSJJ1/+VpGpqL2NTt9bk1zcVNlC7gPiTZgNmWvTcsJhgVjo51bCDzM97UzQG5MC/3jcCYgynjurIJkh/FK+J8NAwVFYH2PbwqtIxWCoH8Jb8mDMHaVO437eSeFI0WrSA9sp6fwBw0pyL+NY0CzZHt5PsljgYIVa+laLEPwd5HLCQ48gYMyQ/oeqV589yGWdRt4q20D8KZFvmiu3MdBhySrmHuqFbf1dTS6jC+tsyFHZcv9qxzS8FP06nyOrbIRgpXaeI1qdYciR+SbeM+phwLHpd9ob+zjUaJku83vDCKwc1Q6m2lqZWFwNtR/bSwdg6HDhX8YroxioUZwi5kfnPaRdnTsL2gvcrJFt2ULfW9N4rWGJZrZWh3mYMbUn0nuXaIQd3dtLihc3cPhE0ErCZ8dZ4GWRY4Zb3xzZIalyo3ObZJloZPdW38fneJlhmWfCc89Q6UW0Bp57vzj0McQP8ofDQPzYaJJeTi+iCOxN6XLqWuNdxDmRArcig1XIPL1Wt17iYcCFSe+a+kvbUN1QqHZqdtsIpD3UfqYztnjsLPF29h7qyXHdVCAi1i+vGZ0MtBJmE9M1jWz1Sq43sx29QK1aum5++YHZ2fnKm2qiUM1IjCPTdrsQ3FmJHpp3x/T0bYWu+tMnyUklbLwD00P/dLxN7QoGN89UWAiAS/JmgjXtXLhjX8JOyND4aYFS3t/zLERR3WKGx4M0yK2xN9tfH9HlAezXQ9YfQyzkOfXO6hNrEMRJ0QqKEz8cwHFdQvt6z7h9WVDLT9OH6zyMaflORk+bxOwFtQrWv59A8N3Be/tPO/3Y0HzncgYbyyjcdchLl0PDfNgQjDf2P79g/F3ke89fq01F7UnvmqYjk/icYc0u7l/iTdkNRbeTOqt0nC09ct4H7olZ3GFZTkoa6iHQgTRyZt7ycc0MzBKGb+Oc4HmpUtp+RvEJuUG9DttqolBkbd1aimPjIJAwmQ7qbtN0uBnpEv/LTsVkASnlNrZzykCsdOFWjieXEMRJrSbKHrd4oBmdelvye9zAiHiJbvZjk2ioMNl6qwejRMgd6X7eZ9cY7ETh6kfyez883C3BduZTN1zkFfkLj273uKw92Du2V/ZUrCVY8wPLqqt0tCjJQuYn3mD4eeVOy3+PULQxtDY+c+8Y7b19w1oqOu8MsUnpVvoHslj4CZAG8k/HcMRloTumd48kWZB8lr6+fotcnAjBLupnikR8Ub1unm/ueNR95CbOQ87NddBtNT6nMup50GXJCuZXl/iQAbEmsyqSWBRVuXfjamb0QRGV+TrCc889wSyMK9p3j1TJfYU3oi/rJORs1VrLz07hWCQd+UPTS9947UnlYqI7uxSZGdUCx1OfTIBtnXpb8nvclaih3VraX6Z8xGXgRu4jvnykMbRD2wb7MIwt+M93zkuPYNBdoQfTKxMl6BX5Zs4L67yZKJBapk+qYc0hUf5Ln7eTyJgswDIvd9olkXHwR8t2qgCxPJgCs2aGAdjQXYYXJmquUel40VO7AtcZgXiN888Tn0C4YbFKogevVWDFKdYKljvCYJR5/H7iX/98pBSFQqMLpngcYck20m7qzRXUZTUS8zLj3NxN3Eq+X4owxAGxVp4y+3SNcbE2jmYK/STdiY02n2OHTMxB8XKXfrtxtBCRRp4vmzjkgcQDgtJe/VElbIwD00ObZMTt8RfPW2oM7VzoFrsS/nhRZIF/O45y2KisPa1e81KqdAhR3WKKH4NwjQmFN9J703CFCdTiTw4LKzjobaxKwgvDfeEcpFvHRv9ItSCwH98y5m2AHWiiS5Ov/ySEdW1LyxbDcORIhEfLdqoA4F3pkuJq3mAE0F2CEyZqokXovOhK6iujaMAJgVbaJ7IpkVkRa6ZTsmllmBCStrp6i3jsEfR+2l/PCbA9uS+aD5s0jCG4JvIy6sFpmEgRZvoH33DIDMxKMnuPFIgQ/RaOa7N0oDylarNTUrhxsJnlUt4rx0xkbMAL0lePCbE00AOTc5MQyIHFR+Kyo8lNWWDZS6MS07XNQfU6hgODPPhJrR7DWt54AASJe2faD9yklCWcYpp7x0XIbd0O+mKHQKEwod6DN69s8Fn8lk8C29/l1QGUerdLs3S0EckmIhb2cYAFwQKiO/9wnDUwj1eX35dVvSCUU/N3i0Tg4aFLjxd2AIU4jAKzZp4B2NBpggMmaq5d6LzoSuoro2jACYFW2ieyKZFZeXa+c+9sWeB44s7nb9dAzAjBZu47zkT8EYlCohvueOQh9R6bC+6UTYxhLRPuD65IlGHoSq5P032EIawjglbLPbw9mQLCZk5pUNT4oUqyM98QmFndP7IHp0zIQaA/4yLaBfhl8TJPygPINP0hyEu7f5oBmUEUa84n50TMHbEmqneLSa08gd8SzoLgnIRdnS7CPsNczHDZFrYrk0WaAiKKmgunHMUJuPtawlMjFOAn6skvQ6914G3RNr8HrzidIaVyikOyVIRYZMNu5pveXOVphWaWN8d0fFS4b45vpwWVOLQ/wy+XLNF8XI5XesbnGaEs7QO/Euut9TmRZr4rjxj8AZFOn17iYd31QMqivjefWfw91XqDV+d0oQWtQr4zt2nQCcgm0wsmjXXQWXQq+lP3cPx54Eq+f5cRhAD9Wq4vqwT8ZKVqk2oK7VTdgZVzs2u/rfF1iSrme6oN7JH0Au5b72i9LLwCu/pbwVAwPeEmxnPGQORtqW/GF8oEsDndc/pvjnBoAbF7X6tCyMi8Va1a1hbKTcAp5RLiE8p18OVNl9omtkXgSKmSRvNXNmmxPaALj0rOQMUYnAbHRpoQfNUMY75Ds1CZYTHHk/+HzmyUXZha5kbLOMwN1AbCK78EjEm0D/K/8zD42HCXDxJ3zwyxSYli60vveNA9qSLGBos43BmAcvpTxmlJ8GTmj6pr2mCYecUvykPnEPk8jQuqZqs08Amta99i4plZ/B0hP+5Xw3XYacFu2k/WMNQl6SOKf+8YoXHlUsYmTtxBgbX5TrY3mljERMlm4gvvEM10qAKyX584zH3BQo7TJpEURDzcAqp3jxDoBOgyKt9qDO1cwBa7Evp4UWVkY0qLC+jR6TyBlj9rL5HAcJwPhkbGMZD8kZfaJrZt4Eipgkc2qiPEAQHwD5N3vgmtUTACaw/uXcEVuBf/e1OhuIS1x1Ka2p8tyTDBr/KSw3GdDIVHxyaT/FVJPdv6NpJB3ZkNklbnGwIA8QyQdr8OqlAwxLXqExOaZbFl9DP/X35ZtMRRm9ueLs4pwK00TiaO01X1TLE/20aqSdgktG/iSquIRPFVAG+nP6IJgUjMQvMejgTFQLQSfxMWWKUw6GLLJxfEcNW06DO+IooRyUzBR5sah0XFKJH+V0s/2fg0kEPfmw+QVOUZAALzCr50vQi4UjLGt+gREZhrs2f2Mf1dfZ5rIq/UtekwvSOLEsuJ+IzRV/dmsz3ZQKmOJwcfydwYqZZ7gxJeIBk5DEL/AqJ8oRiQOnLzCimAEe1Wp3rOXFhVWMNHl9vObLRYyQbmL+tcjBSxAr9/nzDsJcV/8ivrXNnJTI8ONhveCNRd3Xv+G8NclTGABvY/mzDsGLVW61fbVWndQI6vqjOPRJlgwebuW8pE/DmxapI3sx3QadEb1iPW/XXUTBEuvwuzaNwQ/WreD44BhAHFC4pv70W0LYVS22oK7VW4kfV6wnbLCPxN2GLef6IEpEHECpJH6ynwAYQKu+Zy7GUQldUf4g+PZPBk4V7+f9sQtRmFHq5jpnCsQIlbD8Jv7ZDkUIl67mPSfM1hlVK+O79tqQmdM9Jn0zHUQbzrWsJXBwjIMfBK/hLGQJSs9DqOA/M0lGnFBo5irjxlYEmKCuvS6jmBUMFLhzb/IZ0EuDeOWtpdlDiQe/rS5gCpkHD3el4/ogGIpNFTvwLXGYVUjfPPE5s08BmRZr7vjyERyBD6yr9m4mgIacVa8nvfSKUFoTOaF59EwTX1d9YT7tVZjWQRltcL5kgEVe1y9hfXNOEF2UuKa+9I4D2xR4pvWsV9uJH1Trdjh0z4LMln2geXCNQp0R+iR8o09SXFNvbrTsVkASnJW+IDz1ioBfVLxq+TPOA5rW/6/5d0nWyJ4w+fQvjBqCGpNpoWw2T0KNkS8iuTaNkJnUPS+6ccxA2N21uaSysM1BWsSsILw33gFeFThlPHSKwQ+UaGZ/9AsVlYy3vOk3tMwEXFT8Ij71DpRe0Coi6bNJhJtDbqA48d6ZRYz2IqO6II+HWQQvpzh1D4IeA//p+TcOwYtSKGU9ppfZ1AgtqOP58tyJlFsgda25SQAdR+0l+TbdBp9WvWP+7JWMARLCq+K+cZ2ET9BuZr0jDIJcFOujL7aIggpRrabmLcQdmZlTrbUstc+GzJWuZPjxThfcUemirTPPQp+Aq7507FED0psSrmGttUzAX0Wpo3ygSoVa0a51OTIZ1VDGsT2kbtkKRNnW7nW5N45HWURrYPuyjJCblGmmeWJJgd5Od30hIqKDwp9ErSV/sB4AXBf4ZH+1TENehSkkqmAbEpac9H54KrILVhlU6KasvY3AWNNpJDojmgKfEj8reDBMnMAI5eLjLvvOR5wWf+T9tJxPm5TpsbOxywGZFGsh66aQXsfd6252+fUNwB1Uf7Y998oQXZXqcL/3ydNb1ylkvWlVnRXUEX7gP2SPx4/RrCTsc4gFXcI4rz20W0UZkCxn9a6RGRhZl3im/PDNxdmGKGZ7dVhF2dSuJv6yDhJe0ei4t/wVQEJelerl7beMAZwX7+Loc06B3RNrdT51CxVYVLX45W7ZD8VdlG+1vnLchB3QuyD5NooQnhfvYm8zzoQNHbn+JKE2joSfUCl0PvdeBh+WOGS/t9iAHFD7ZHo2ztaGTWQ4+zvm3tLMly/lvzdMlFjT+GepvE9EHBMpcW10TU2EjzbxIX9giwac13/nP3TNUxgT7CS6s0sVGFTpp6smn91UDbkqZPn2zlWc16giv/UP0FuUeaV4Ns6TWhBsML5vlZzHEFY+4vrkjkFax74n+WMKBI/R+KM+9ciDmhBq5WY/RBZa35Tq5b1ljwac06zgqzONA0mTb+QtMI6D3xBv7aGvkMNBjtxvZ7hyTFScFeizOjPNhJrSbKY6NhpHHYUltuV9zMrCCJZptbk1zdYclSilejMMkJnUPS59NwnEX43yrzX18V7LHddpNDo1zYCMViuwezDJ0hpXKyIqd0jHlY/1fHwpJsLDDJBsYyyzD4DaUThk+PWPBtmXvDJ9Mw+NiQ524af6Yx6DzpL/Zv8lGtORxL9yqDcNwBhWevPoPsWdQI+oaSfotE8VmRXt9jk3iMMIxPkjOHNIFwvG+Oj6LNSMk0GTLSX9tY3BHZdtpf9jm1DfEqjgfPkLA59fKbYzPFTOjU5Ge7a89UzGmJMt5PgxAATcmGkn/3ADAhnVpPygPINP0h4D+nKtO1zUH1AuIjkzzwDUkmsgMTYa08gX5uhxvVoaBphW7eG5N4wFHNwoJXEyS8GbVC3iMzIJxZTMsCyzf/3d0BxX6aR/MYIF2NYiIW9nGAFMwT13qWXIxkVNsDj5ejXJzl+QpmS4tk1BVxAs4vPxjtcLnaBxbfOM30WPN6MhfTGekg0WLaV8JR9TmhMr4fh3HxOL1SgkuqYGjETJKKMjuzbJh9/UfDCtOEeQy0dpZHu7SEPf0ihh/25QWk+QAjhwMjgeDRMH+nGs4BjAmxAkZ381ywIbFKtiI+HVW9wKAHgrPrTcBx9VrCY6MQvC29DpJfg1HBJfEyu85SiXhATNwK5nPKQPgR5X72N48gzD3ZR/pvrnC0Udlub+p76MTkeIlmgk7DPIBdiVK+V5NtkTipSvYb5xTwKdTnXwpLF2TQMOgj0uPbVMEwxRbXB98cyGHtaqJip2ixaEyXV5f2q1CwdMlm23+bQM1FpSKaX8oIkEWBe/IHw0D82BzjWkMrzwzxSdxCsl/naNAghQ7aCrIpyVmRRuZThzmR2ESSrpNm4mhofd1fo2P/FbAZoSaORqN8jDGUJoYr/9lx+EgRMsoXtwDNQa1q5grHYKQQ/Tq2d7dFtFGhG4oqEvF1+d29f4oz9ljsad0j60e3PJV9vVuia+8gvSWZN+uKc8EMMDztNtp7vkC8Xd0a9iaHWNwkiS7+arck6ECJTwr3S+2Y/EEVcooSyhXA5NkKpgO3aIkJqV7DN68AhCjo3k/6Wyc97AH1Bv5T6kjECMUWywe/DMBtxWqyQqdEjDhd9kN7wqswjCzJRuYn31nYCYwG1l+fWaAp8SPyB+tcpc1Mz2JGG/4I6G3IQuZ3qliUEYFX/lufaLRtjEOmU7N4WRjt3g46r0JghF2lM8oz+0DhBZV6yg6jdOwFwTLaW/7ITdhhWCrSM/ZImBW1Ct4X0jCwUbFLihvHAbR5sFbeJk7cQfmoqWuKP889wC3pZotHoziQMJkynirTLNR01VbPim/BeEEozY6qG/9MzFzgD+d2oiT1PKwb+vfmcJABxTpbynKQrahlnGLmT4MtyC3NSuZPkn24jekq9jvDMdVcyZ5q4kY2DdUJMWrPQ890sVmFNpoS/wisMPlqiiKnGKhUBc8f/6/neYhp7UvCW5pghEH8N4Z7oxmgKfEj8mfTSP2QAcNOLyvXNLFJlUabS7940GGlErcbjxicWYliw1ePOFnsfOqHqmO3NPhIwV7OO85ErFGRMtYfskHQsb0L1lfK3RzADTE/7kf3TOhV7Erqf9cgkE2wGtY3s0W0IZlmm1tayXnMkfVOnjPrTIl9mULOIrM8kGmICvJG0zzlJYU228tO+WBNEOQ76l+DZOxd2VbSr884qFnEK5K/2njoad0jV9rmzZnBZZlex26GMcFQ0QaWPyNs1QDJl9omtmngSKmSRvNXAm2hPaALh0rOQPEciAbHQrYRuSnoF/tH5hHVYWnHUpreny3BKMBrym6OLewE+FuPTpMZ5TTld79u3jnhyQmOalNmsgAVeNFWngvTXPw11SLCIoJJ8I2VdvdX120UzGTnkvpPnmDcYZlq+l+bUP08jQuqZqs07GG5KsKv+9AkyE0tJ9tCtkHpSb1u2v/XfY1tEBKbaq5k9TDsX7tiS4QU6dDoI4NSw0mJKP0jmxa6NYxs0F+WOpJh+RTdG6KPeoAdSSDcAvMCjnS9CLxSMwKPEJxZuSbCV+dUmGyAAlMeYsmQJFG9Vs5j02iCalqi/we7IKEJmUaCIvMYzQm0+0uTXzM97CnlW9p/51D0EdEjvw+KKOUptW7iO6tALHlRpkvPr6ZZzTDAa8o/71h8VfwP7pKTGeUo5Xezbt454ckJkmpTbr4B0UHIB69/ohGFOLQO717aFLkY7HuXX5osCPgBk9ujXoNxjQj1P5sy0nW4FMAvrkr2OdkE+TeTWt6YFIlUICL/TrJ8mQCcQ9NT1nXVMbxX6yrKWKU09GLLPwPFtOyZvQ7KU89gxC3tXuNO2gxYXZ1bojvHCLAVwArvi07hYCQ87Vb2A85A+Fm5foonlgSsJIkq3kKOcHhx2Upb9n/chJA1nVL2G9ZNyDH5UvoShyCcRKFC7zf3NIwt5M52yiojReRF3R6ST+vs8VCsOpY78i3BaPBjvjODbCx4FcYrMpu6JcFViBuLdz5R0FHRRrZ7owzwXe0P+07f2MnNTI8CNnvjKeAF3SazS8NkmTGhV/4/xiDobY1nn1/+WTTEDOLG4mOfxNlQqHbaX9Zx8VyMT5JLh0B0JbwvvubiyAyZaVBruwMWedBVnQrSX/801CHBI4NK85CgTeVmn2penEH9rZ17ikPPANV9wXbOfrMYkC3JLppm0zHwfcFCjtpS/WABKc0u2hrqQPhx8FqWE5Nh/DmNeu9Tj0z0cYV/SvdKqaDFZcVenhPPaGxw0C+6F7txrUjoc+M/swDsrfiWRqqyGzmtQNULnxr3vdFR0VLGN/sgjHHdbo96zlxEfADbet+3kmzYdfBa/mbLMPhRhAbWe7cdoF2AD/pS52XhlHCXFh4/SxnpINFmxhv3EJwVkVuWW59otG2MR+cKglhRjGTmNroiggglUeQ/l1eaBfUMtHa/Sv5MkXSoLiM64s0tgG0VEupbx3ThSJRCLl/fFOAA/T7HI7sYiCW0VrZzWukQ7JH9VtpH+ljEdfU2i0eTALRlxQ7He4MUuBmBFsraHuFJEGX5MrJf40zpcOkv9l6PSMBNwS7u96Z5zV2tUwvaCoS0vDDhIt4Tj0DxVJgLuzaPPLwxBWqfPpvJ3CyplnuDGlIgGTjpXroDz0zYXZUWuj72cYCV3R77c2sUnExE7xLfv5NQ1CzJetY2y1yEfLFW4j+/ML15jRbmHtdEyc1Mj0oGZu8ssXDRNgt66xiMDbkf93NnTfAdlU76GoIAUZxgy5LmO5d83BWRWvZa2xi0SIVCoh6jNIAhsCbSA9aBWMBYEWb6D9NcyUH1bvNS9jiUIbEWtnvvGNF4zQbCPk/8SeHR+Uq2W89pyRWZKo5SggzMQc1atjbaXBzJOAL6nwP1HVV05DvqWpIVyAigC87Gt+n0CMxzzhL+KayhfFu3I0rN1eVZyC+XUvJ02SiMcvNG2nRtOUxyw3KiEJVQodO7N2//xeQYpAfuAr4V6Kz1344Wukm8YLwDvodSZGSFUN4GkqfqLcFo+FLTNp5UmQT4D7d3vkntTZBzsy8iOATQXYYPJmquQei9LHISputJgXyxR7dGghHwQPwnkhbKMFE5cDOauyraVIkIkHY+luuoXQ2UO9c/4jWZPQQWOwP7nBz0HERr5v8WeDSs9VunFvNxzUz0K4IysgWAMOQDgp9qIEnM1Phayy6CUDSI+Y43T6JByUnYT+ty4jzhbIA+qpsDyakgxOUbpxrvAbUI6a4zA2vp9AjMb84S9jmtZIF6Ept2ndHhZXxSJ1PmPZVVmAfrD3OIbHyRF9p70xiIROGyR4JLL2jcHOFOi0PfdNRMxTbOEv9UqB2la7Yjh0GIcHzTF5eGol2AKfUOkmuGabCpXeuObt5ZlDiQf/sW3xmsiXiCG0Mi3gDxDIh2vwKiUfU5lEOvL8ppoViEercS2l0YgQnXo6J+zjH8GJAvw1LTVfVUsT/PSqpJ2CS0d+JKs5BE8VUAa7c/ogmNSMxC8xqOBMVApBJ+1w5hvEGxUptjM8Wl4cSpQrJfllicXc0z2hu3SYRZoAryW8Y05B2NHtvmDtRtEBWkCsJ3hkCsafRa3hebULQMiQa3U+tM7HmdelvyFo2pqNW1P8oX40CVYYVmpk+SfMgptHrKE+9wnBzox3PWEiIo6DHwSoZjwkisTdF/hiOuIYBUyT++P4do1CVRpkuPs75sxDXVRtYzm0TkffwGgjeOCJR9wSPyP5803Ngc40sSZ/sM0F3IQvZv8xXNAI1Owk/bNLVY3Z5KuoN4EIV0n9PjZrpo7RicSosink2BDaA/xz/iOYk9BdPm5wfRXIUQJWurVup50FC0H9YahmGM8M33gjK+AYAw7A+Cn2ogSczU5FrLLpZR8XXYK49z8kXZdWw6T3PCcaERlFOi0ro0bPzE5RunBu8BuRToa84izlHIWMhz8qaHnaxEzDpvjwuFmF1dZGrbHo5IiSCETkc3anSJTPBOk3KiLCD82Deiyk5WZdhIpBfTcvdZqQzxc8dW9+24zPFD8yKTFcExUDpzMpu6KcVViBuLdvpoyQzkMsc+0gGRcfR3vxOWTajQufOzGjqqWdQImAv2vxZoKNyNF7tWv2G9DLxDrkbCPG2NAY+aX19maNkckEqLKoJMRTVodotO7kyRfKwv5wP7kBj0HFBz5v7TpdBQuBvWGpZhjPEIKmbO80HxPJEXzzdT/EnM2PxayyKaUDVNJGrLAuIwxTTAAldLPjzhYJg+qpcHyakgxOUbpxrvAakI6a4zA2vp9AjMb84S8i2tZIF6Ept2ndH5ZXxSJ1PSOZlVmA/rD3JMdQGwP58Dsm2dANnTXosKJ2mtXOm/6q73WaUI8XPLTvfsfREVv75i4hm8KR2SSu6buiXdVYgbk3c+UDVNoEPXS9pB+XEkBh8vxk2k7A2GFxsa5xmpHO0DvwbrrfTcjRe7Sr9hsRC9hlNnZ4RR3QWTpusi1mn5UdA3n1eaBe0NcE53A7I9gQGwf58DH+mgyExUZ9pKohXQtM2n6kqCYbBEuEuC1w5gWJytR88nbowMgJiYZpsqnmyBPJRqL3deDJU4yD7jIpo8BRU4AvqfA/UdUWDkO+pakhXICKATzwKPIb1UvWO/Er+FlLiBeh6fdp3R4WV9l/q3LnTZJJRy80radakBsDOHA7JliQEd66LKTlZ52Ei4A9K2z6XoSIB/ska2RYEQ8UP/JpMVyTFQOnMym7op2VWIC5N3P5XoqVwOlzrWPOE0jD/DL8ZBvOwNggMa3t/l6FicE8oKuhHMxLXr9grObcwQ+DuuoruEUd0Fj6brOspoPKzxkidrygH9McQzxwKScMF8pBKXSrfRuPCwGTurWtcJgQj1v9K2zyHBSMlbw2ryYbxg7AO+KxuYSSihRGabJppsgTCAai6yg+hpdYhP70+Sea0s5AL6kxv1HVF05f/SptNRuRjVG596j/HM9IEzvx6DMeEcgFpT3wuJpOksxGo/ay502SSIcvNOxnRs/JGWPz/iYZk9qZoSyqojxeQYpBvuAroZ6Kz1344WulW8YLgbv0KvRcE9bI4ClpqaZK0ghG6DOopoLXVcDpc6yjzhOJg+BtLn5ATQXYYTJmquVei86a/2WqYJ8HDAV/buu83wQPA/khbCNFD9SM/b/1vKIZFRNE4na8oB4THEL8sDV43g2Rwux06n7QyBABnf3ubrWZ0QyQunCs/FtOj1C89uzxH5OK2juodS3ASMpeg7y2s/rfCRJGrLAv4wxTzEAldLPjzhYIQ+qp8fyakgxOUbpwbvAbUA6GvOIs5RyFjId/Kmh52sRMw6b48PlZhcmLmOJ1PSOYVVmAfvD3JMdQGwP4MDsmGFAR3rospOVmXYSKQD03L3WakM8XPHSvftuMzxQ/MikxXBKVA7tu9/RmSZJIRugz6CaelNoE/TS9pJ6XDgPtdmmjyonQ3LqyLG5xmlGO0DvwLrrfTcjRe7Vr9hsQy8Q65GwjxtjQGHml9fZmjZHJBKizKKTETwtZJ3A7I9nQGwZ58C29FciQgla69C6nnQZLwH1hqCcYzwzfeCMr4BgDDkH4KfaiBJzNTkWssuglA1TSRqywLiMMUo2AJWjuPYHS3ET6buD4AVGRjlG6se7wG9AOhrzhbGSchYzGPypoedrETMOm+PA5WYXV1katsejkiJKJBPgw+WNc094DuHPwYUOQH5nh72Hl5h5P0Uejau91mlFPFzx072KYAwsAeCMuYdgVlQ6gKSp+opyWk8ai932iWJcfBHz3duOE1xwHO/E5ZNoNF9y09bfttJoQTRt86m60mBYLFHt1qD1A1hWZ+uRs4kbY0Jg5ubZ5opnW2AP5NrLnRdDZQ7yz/iKYE9BBY7A/ucAPQcXGPm/tOl0FC4G9YaknGM8QgqZs7zQfE8kRfDN1P8SczY/FrLIpJQNU0kassC4jDFLMgCV0s+POFgmD6qkwfIbRg4pF/WCpoV9LzRt84iwlXIWMRr8qdCQEi4gXoeg3ad2fVkuGrbEpZIiSCATkc3anSJTPBOk2aiLCE5BdNehxInaalA6HvSUrYd1BiEf47yz/WAMLwDgjLuFYCcrf+vMpu6KcVViBeLdz5QNU2gQ9dL2l3hcSQGHy/GTaTsDYoXGxrnGakc7QO/Huut9NyNF7tKv2G1GL2GU2dnhFHdBZOm6yLCaD1pLHbbJopw8VDEdm87TnDBcLwSl06j0HzITFh/2kqiBdC0zafqSoJhsES0W4LXDmBYnK1HzydujAiUmJhmmyqebIE8nGovd14MlTjIPuM2mjwFFTgC+p8D9R1VYOQ76lqSFcgIoBfOxrfp9AjMc84S/jGsoX2easZyyJS5ZOBqdmPWfPhdiEa+O9NMiQmpb9Iy8yjoLdDXa9JLKyT5MOGG+n+iSORh+WKmE7YpiB2wUq5Xn0WIVAyeQ4OzvySdYZl613/zNOxNpU+Gc6c8tDTRLrob4jHhrLnyVhov4yT8AeUWxlrqMCk5lEebL8phnViEercW1l0YjRXWZ5tnyyj0beUy3i7SLF0NlD/TP+I9mTzALsdKt+0MhRQZ398D81zQCdle+uPDeMwBrT7SNvI5vKGFQ4peXu19wZWRC4pr9znAWYRizie/ELRNjTLzQtOQoSX1DqbaHp1hEBnRBs4G6kCsFdxa6ifjSfwdsTP6B4947Gmlf2LODsiUmCC4Ys5j0nzMMNlell+SfKQwoX/Sr7sAxA2N2/vmE14oIEn1bsZjrkjcGdEKywfbSYglwUO2I8MUnCVYk2PbwqtIxWHtYo5b23XYeYgG1kKbDaA51SrnJ4co7YlNkh9TK68c3AnpV/5H52HEfZETxxszHKlR5VKzV5NNRZgIy5KOP8d0+ED4fhpDk2C8EIV6ihvueOwN5CaaW/6YTZBgEQ6/C/tskA2se+Jf/yGECfkqum77AJR19FaPahaZXcGF5T6uX/JhwLH0YuZ+s5zMWYkOx3vrEOwFhUfrim7UXJwV2T7mc8tUtkJivosxDAmxUMgiplf6cPQBwVNP30L4qPhQiWbaA+dw3WGJe7IPo22agqw3g3bCJNAx+dsD1gcHEexJ9Xaac+pIxGDFYpI+/0i0HdRS5lOyVIx4AOtPyqqrvKhlmFrmMss8+CCxDqJvixzoNNEyoyf3NN3NTNtiRhP+CMQY2RbGR+dg/FS8BiI7n2jtUY1OrmubDFnsRM+S6jvaYMxgwWryO890jEWQfr4yoyjwIPEu6mrb2Z3gFTUm+wvDTMlBxXaye+MImQWtJ4pvr0yoZekHs2r+nEGBleRuRmfTfKR7wuE+CrM42ESZLrJv1gXwIe0b65Zu1FwkPekys0v/EfxlxWLWA+I9/NWpN/pzs2GkUcVHT99C/ITgIZ1S01ufXMww2X7mM49o0Qn9RoYH4iSILdHqT8ZnAii8KfRK3nuzFPQQxW6CSv8ksSGpcqNz51CUfWHP++Obl3ztYele03+bXOhUsSaSNptYgH2ANtZ211TtlUzGXl4/40D0GOhC9l/vXJB9kAauO54g8G3UcoZTxmtST7CShq5fn3LD2jR+imf/fOARlH6mMqNcgTX1HscLuvlYwB0VNvsL83TMDP1y3gr+MFQl6BoGH89ksEm1QsNqUv1F6YW4btpD3ljwedkH2huXVKV9ySq3e/8glRzVqv7aEsUREGHJFsIa2xDcTbBaig+zEPQlmUf6D7M9pB2db0vqesGQiEnEYt5jm2j4XZlTiwdXXI0JqUazN9MgxQnEzw+TX0MI+QmtXtYL6xngGdF6nhPzSLhEwFIOT69omA1Y70fOk7NQuFH1BtZuy0SJRak6z3+nMLV5nWbmZtcM8YhYil42eu8E5H3MQsIfsmHMRLVr9j+aKZFZLCOvZoM5fZxwy5vDZy8xyAXFM8pT53icIb1jmg/yeIAV5CbOX6LhaZAJWT/nOutw/A2sD68Sn7TMEfgT4yu7GIgpsW6OUlbYSOyZpV6OR/+YxDWZxstO2gyJSNxvq0rbMPwpwUq73kbxSJQZvYbST/90PE2pCmIjyg2U9XwT8kfvVLRBsWdPDkaUwAx8gAvCTvYxhWjoTrYLi2jYWaVy4iN3FISdsP9f1mcfPCwNqRp+U7JBiLUwA44jy1iMLamSsjv38JlhMcd26tL+ZblpzVbOa4sw3E2BEgJPy6yUOdU6oufTQLl8XI5XescaOeh5/W7qe8d4+A2UD5cTqwTkcLxDrnO/KV3AEdf7olufcOwN9Hf7a9cIqJ3RRpZbh0TpPJgucprj6EXMEQnmugPvTIhV4XaqP2MhjWz1vhsbX+WBMOxfu2JWgVkRxaFijjPfRPw1rbLOJ+IN7XU9PuIz72zkEcEyu5dOxRQFKcka9nOLZORt9UvGK884yRnFNvYH/1T0MIk7T4ISkZCsVZhi3jvXNMRFlVL/NodYoAWRLsITyznUWcjnA9dfAxTUHOFu40PzdNwR1Ra+A688tBj5DpIjhlTEPBiPc/uH4yGIZfFLwjffUMwdtT7Xf8sohDHANrIjn1jNzAHKbxonoxAoXd0OwnLqMcyVlRLGS684nWC1erJbjz0V2UCOsr9vtzSYFeVu32OLUPxUhSKeRqNo7A3kJuoy6oVt5A0EKq4Po1yRcP1O2krHCLgNwQrvI/8cmGW0VtZKXpxBga39Xptj61yAPd1b2mOKBIF9wR7uK5tRySzkAu/WQtUcQD39hq5S0igQJOlWiisfUMQV2QbGar4ZrJVAYmrGCsiU5FGwa6NTAzT0Mc1K4zaHdIwFpS6eIvN09BzolxPmDx8J7FnBTotD8xywFMUO0lb/SKg0+Vqyf4tIwFQM91Lfz68hiDHpTopq+mDcfaAGoi6bVKQ00QrqPu4IUeRE/053K88M8UmJf/4D91zVMYAG7g/HLLB19SKCa7JpUdhY4tq/b68xyAXFM8ojk2CIVZFvowPXjeE9wQL6H9r9bfxhAeL6D6904UiUQkJ/2xHtBfkquyO3ROxlnFa2c1qdYciR5VqOU/pYkF3tWsYKszi9fckqt3vfMKAh5Tb3jlvBHBQ1+Aq+X5NV/FXFAtIKh1TcDIlu/meicIhxsXZix3PUtJwtjW6ak9d4hF3gT9sPM2iILfVPuzejBMEJyOcbjkkYqwhE4XaGev8AtGnQMpojpwzFIalyo3OvAOx8Ec4GjpO7aOwsyQr/f8Mo/H2sBoN/yyiEQcw2+iPbJdjYSPtPEh/TRLFJ5Vv+G8NMiCSFWupTniD0caF2526CWFHYGPqCvleHdFQR/SqKLtIsXGiNMqZf63TEkeAvvwP65UD1HEQj3wOjbODl7QfrMyo4lUSoLstislmFebQX314bjBTUoKF/yzb/GYEcwFPSVvJRsDzcT6tK2yWxcOFLrodH8FQBaLg+owKCSc1B8BuTB8ZJqRC4KusS4kTlENhiasZTncWcLMAjw2rLbYk07Qf7So5NkBjgL+Z2ukHdOODKDpdrUmWlARR70lefCNBd/TbWI8MhgUjxnqIrs22IJGzLc+6T+0ysWdUXwnuDddhJtTa2a4oIPG3tfu4y16xNfXXDxjZz+gjAXd0am0vfYNB8hQK2DosYxACMetNn5mEV8BSWnr7LmmmhUdFCx1aSBbk0jT6+MwdonTyZy94ao5h5gRxYI98D8gGZdbwLu1L2OJVMvC7LZrpZhXm0H8teG4gQ1KChf8Mi/xmJNMBT0lb6RbA81FurStsluWThS7qDR/BUAWCsPqMOuknNQfAThwfGTaUQuCrrGvZE5RjIYmrGU5XRnCzEA8Nqy22BIO0H406PiakBtRqSB/cc0FnM53bLNhv0zB2pX9pX+0TBWZUSoj/iGMRxxW6nc/t0nFFY6xLfs699iEWZF8I/72yIEfkThi+fJLRA6D6HF7oApeQYi1IGj/4BiUH9eq5fqwDgJdhuvg/DbMRogDP3XrphGeh4eoLnZuONwHyAL/4imgG48LR2jmvjSNQN9XbyN9PQJMj5CCp6P9Ms4UHxTttb9xScVP0+2xL7dOVxuWqeJ1rxeN3BiXuKL+9I1HX1ZpJWigQgZJkqt3vfMMouVu66607lDRANoAryd+NV/EGEWpYTkgTsJbVrw1vCQMldxVcPhk7INLlk4GraZ85JjTTQd7pHo0Q8Gexzutr7NZFc3JoOi1fmGeQdgQrqR8dMsH35C49u98ioNPkeskeyVMA8aNpy36+SbNhB3FrSe65giGW1V4Zbygiobc0yyx7ffdm1RI9iRmPjHERY0Cv2W99V8XDUD88TywTA9aU/rz9mYUiNEerT7zKCUcBIgC/+IpIZuTSNb9talzmBaPgX3hqriHmBBFgj3wPyCYl1vBO/UvY4lUSsLstislmFebQX214bjBzUoKF/yzL/GYk0wFPSVvJVsDzEQ6qO4jzkRZU67+JKkXgsEORj6u+KQNxNrFrOJ5M9/AW1BsJOt0ydVcVPY8JX3MCIeIl67hOPLcgt3XanPo8JqGSpNu5juyjArfnSJsp7K3j4Qbluzh6XCPQRiQ6/Mr5FgRDxEpJLA0TFYTAiS/rS9ljJIKxSN07DdLgFgQK+e8ssnEDYX/rr0xDNvEnDEgY/ogjEGNlGr0vfYMgktAb6I5ogtFXRP6YHq20IzAz+h6oztzT4SMFezjvORKA5vWuaW4Nt0Hn1EsMy4q248VVRYtI3+kGwrZBCrnv7bMkMlBLaA99oqDylBqpuC80Nja2Vf4pf8liQXdxi5neiBMhZiR6qR9d84SXRQv7aQsVsID38Cn5f5wjgXOH+YpaONfRRtXaqR/p5zLllhlPfA4mk6SzAaj9rLnTZKJhy80bOdG05THLDdqYQlUi907ryshs5pUjVC5sa97wVaSnfjha+TbxguBu+hpe5gHkRjnee0uJkfVEkUtM+nlSZBNAOc092ALEwkAKzYpYAHS18L7MaOq5d1AiYC/a+07XMIMxHylrKafCkhZ+uRso8bY0Fm5pfX2Zo2RCASosmikxE8LWSdwOyOYUBsGefAx/poMhMWGvaSqIB0LTNp+pKhmWwRLhHgtbLvbxg7Be+KxOESSlkmYJna9oZlUmII5NPRjRpdYhD40+SdbktIDoG0l+ACSRopFPqvuut9FioG/JyylX07XwSFr6/YeUAvSoah0opoEVlmCuLb4I9gWksdl8Plj3NPeA3hz8GFDkB+ZIO9h5CceT9FHo2rvdZoQzxc8dS9+24zPFD/zKTFckxUDpzMpu6Ld1ViBujdz5QNU2gT8dL2k3hcSXDwss6APiZGfcfU37n/dCk0VO3CtcZhWiN8872gzG5BIEz4xKDnGkhSM/b61vKJZlRNYv6jzZMoUTQSttK9nAlBRwux0Kr7QyBBBnf3ubrWZkUyQunBs/FtOj1C8NizxH9OK2if1q2IEnM0PxayyKeUDVNJGrLDvIwxTzAAldLPjzhZIA+qpMXyakgxOUbqwrvAbEY6a4zA2vp9AjId84S9iWsoLmGU98LnaTpLNBqP2sudNkgjHLzStJ0bTlMcsN+shCVWLHTuzdv/8XkGKAf7gK+Keis9d+OFrZZvGC8E76Gl7mAeRmad57W7mR9USRS0zaKVJkA4A5yiqvkTXHAd6cTlkmI0Lnzsxo6pknUCJwD9r7TtcwgxFPKWs598KSFn65GwihtjQmXml6au4wlUdA/n1eaBdENcE53A7IxkQGwY5cDH+mgyExQf9pKqhHQtM2n6kqOcbBEsEuC1w5gWJytR8s/bowAvJlcXmdr2hGBSYgnm09GNGl1iEv3T5J5pS0gOgbSX4gdJGi8U+q/LnAQpOlLh2azRblcgdfKvr9h7RS9Kh6fSimgRWWYI59vgjmVaSx2Xw+WNdk94DObPwfR5OUF016DCidpqUzpv+qu91mpGPFzw1b37bjM8UP3JpMVwTFQOnMym7olyVWIF5N3P5XoqVwOlz7OPOE8lD4HFzoA+JEN9x9Xeuf90KTRU78e1xmJZI3zzvaDMbEQgTP3DoOdrPysM5q7Lt5UiRycdj9TNkyhTMRK20LqcCUFHC7HSr/tDIkEGd/e5utZkQDJC68Kz8RxNRH3gjK6BYAw4AuCn2ogSczY6FrLKoJQNU0kassG5jDFMMwCV0s+POFslD6qixfJqOUZAefqWpoVyAioA87Gt+n0CMBjzhL6IayguYZT3wOJpOkg3Go/ay502SiYcvNW3nRs/JGWPz/iZYE9qZoGyqojxeQYoB/uAr4d6Kz1344ivkm8YLgXv0KvRc09bI4ClptfmbiNJFLTPp5UmQT4DnNPdgCxOIQCs2a2ABzooct7U3rbSaEM0HP2WqYN8HDET/bvfhAUvL1j5wK/KBiFSCuiR2eaIZ1tgDuPay50XQ2gP8s/4jmVPMAux06/7QyBFBneGzsPpdBQvB/WGoZ5jPDN94IyugWAMOALgp9qIEn40PhayyKOUfF12CePc/JFzXVt/5KXPjzhZIA+qpsHyakgxOUbox7vAbUQ6a/23o8hvUi9Y7sWvkGsRMw+b48DlZhcmLmOJ1PSPZ1VmAf7D3JMdQGwO4cDsmmBAR3rosp6UnnYSKAP03L3WaUM8XPHTvfsfREVv75i5gG8KRmGSyqjRmSZIJhugzqWaC11XA6jPso84TiUP8Mvxk287A2CFxrfGjgMpNFTvx7XGYV4jfPO9oMxuQCBM+8Kg5xpIUj70/tbyiGNUPB22yaOcPFEzHZu/pOUPT3gZ4M/q5gEyKghx+YaohnsAKwX6q733YwgvEu+YroVvUCtR88/bowAlJldm7qPJlDRPJxWmwb6DHFNdAKzOoIAsXycAh7qo8l5UXjZS6MO0nH0WKQP8nLGTfTtfBIWvr9h5QC9KhqHSimgRWWYI5tvgiWVaSx2Xw+iPck94DuXPsIsxUy97w6DFhvcGTkNp9JSvh3UGIRnjvLP9YAwuAeCMuY1gJ1oIkv60vpYySCMU/N32iWNcfBHz3dv/ZCVPD7jZoI8qJkZy6sixucZoRztA7sO66303I0jv0q/YbkUvEOuRs48bY0Bl5pemruMJVHQP59XmgXlDXBOdwOyOYUBsGOLAx/poMh4UHvaSqIN0XD1W6cO83HFTPXufxMXvbxg5AO+KxuYSSihRGabIp5sgTSQai93XgyhPMg+4zqWPcEtxE++7g+AFRjdGDoOptNRvRzVG4dmj/HM9IEzuwaDMekAgZ5rI0r50flZyCOPUvJ02SSMcvNGznRs/JGWPz/iZYE9qZoayqojxeQYoBvuAroV6Kz1344ivkm8YLgXv0KvRc09bI4ClptfmbiNJFLTPp5UmQTkDnNPdgCxOIACs26KABzooct7U3rbSaEM0HP2WqYN8HDET/bvfhAUvL1j5wK/KBiZSCuiR2eaIZltgC+Xay50XQ2gP8s/4jmVPMAux06/7QyBFBneGzsPpdBQvB/WGoZljPDN94IyugGAMPwfgp9qIEn40PhayyKOUfF12CePc/JFzXVt/5KXPjzhZIA+qpsbyakgxOUboxrvAaUU6a/23o8hvUi9Y7sWvkGsRMw+b48DlZhcmLmOJ1PSPZ1VmAfTD3JMdQGwO4cDsmGRAR3rosp6UnnYSKAP03L3WaUM8XPHTvfsfREVv75i5gG8KRmuSyqjRmSZIJxugzqWaC11XA6jPso84TiUP8Mvxk287A2CFxrfGjgMpNFTvx7XGYVQjfPO9oMxuQSBM+8Og5xpIUj70/tbyiGNUPB22yaOcPFEzHZu/pOUPT3gZ4M/q5gsyKghx+Yaoh3sALAf6q733YwgvEu+YroVvUCtR88/bowAlJldm7qPJlDRPJxWmwbSDHFNdAKzOoIAsWCIAh7qo8l5UXjZS6MO0nH0WKQP8nLGTfTtfBIWvr9h5QC9KhqvSimgRWWYI5tvgjWVaSx2Xw+iPck94DuXPsIsxUy97w6DFhvcGTkNp9JSvh3UGIRTjvLP9YAwuAOCMvYJgJ1oIkv60vpYySCMU/N32iWNcfBHz3dv/ZCVPD7jZoI8qJkty6sixucZoRjtA6cC66303I0jv0q/YbkUvEOuRs48bY0Bl5pemruMJVHQP59XmgXRDXBOdwOyOYEBsH+LAx/poMh4UHvaSqIN0XD1W6cO83HFTPXufxMXvbxg5AO+Kx+ISSihRGabIp5sgTiUai93XgyhPMg+4zqWPcEtxE++7g+AFRjdGDoOptNRvRzVG4N2j/HM9IEzuwaDMe0MgZ5rI0r50flZyCOPUvJ02SSMcvNGznRs/JGWPz/iZYE9qZ4KyqojxeQYoB/uArId6Kz1344ivkm8YLgXv0KvRc09bI4ClptfmbiNJFLTPp5UmQD0DnNPdgCxOIACs2KKABzooct7U3rbSaEM0HP2WqYN8HDET/bvfhAUvL1j5wK/KByJSCuiR2eaIZltgDeXay50XQ2gP8s/4jmVPMAux06/7QyBFBneGzsPpdBQvB/WGoJ1jPDN94IyugGAMPQLgp9qIEn40PhayyKOUfF12CePc/JFzXVt/5KXPjzhZIA+qp8LyakgxOUboxrvAaUA6a/23o8hvUi9Y7sWvkGsRMw+b48DlZhcmLmOJ1PSPZ1VmAP3D3JMdQGwO4MDsn2JAR3rosp6UnnYSKAP03L3WaUM8XPHTvfsfREVv75i5gG8KR2SSyqjRmSZIJxugzaSaC11XA6jPso84TiUP8Mvxk287A2CFxrfGjgMpNFTvx7XGYFsjfPO9oMxuQSBM+sCg5xpIUj70/tbyiGNUPB22yaOcPFEzHZu/pOUPT3gZ4M/q5wQyKghx+YaohnsALgX6q733YwgvEu+YroVvUCtR88/bowAlJldm7qPJlDRPJxWmwLuDHFNdAKzOoIAsWyIAh7qo8l5UXjZS6MO0nH0WKQP8nLGTfTtfBIWvr9h5QC9Kh6TSimgRWWYI5tvgi2VaSx2Xw+iPck94DuXPsIsxUy97w6DFhvcGTkNp9JSvh3UGIBvjvLP9YAwuAOCMv4dgJ1oIkv60vpYySCMU/N32iWNcfBHz3dv/ZCVPD7jZoI8qJ0Ry6sixucZoRjtA6cW66303I0jv0q/YbkUvEOuRs48bY0Bl5pemruMJVHQP59Xmg3pDXBOdwOyOYUBsGuDAx/poMh4UHvaSqIN0XD1W6cO83HFTPXufxMXvbxg5AO+KxOUSSihRGabIppsgTiUai93XgyhPMg+4zqWPcEtxE++7g+AFRjdGDoOptNRvRzVG49qj/HM9IEzuwKDMe0IgZ5rI0r50flZyCOPUvJ02SSMcvNGznRs/JGWPz/iZYE9qZIWyqojxeQYoBvuAq4V6Kz1344ivkm8YLgXv0KvRc09bI4ClptfmbiNJFLTPp5UmQzoDnNPdgCxOIACs36eABzooct7U3rbSaEM0HP2WqYN8HDET/bvfhAUvL1j5wK/KBCVSCuiR2eaIZltgCeXay50XQ2gP8s/4jmVPMAux06/7QyBFBneGzsPpdBQvB/WGopljPDN94IyugGAMOALgp9qIEn40PhayyKOUfF12CePc/JFzXVt/5KXPjzhZIA+qpcbyakgxOUboxrvAbUU6a/23o8hvUi9Y7sWvkGsRMw+b48DlZhcmLmOJ1PSPZ1VmAvnD3JMdQGwO4MDsnWJAR3rosp6UnnYSKAP03L3WaUM8XPHTvfsfREVv75i5gG8KRWaSyqjRmSZIJhugyaCaC11XA6jPso84TiUP8Mvxk287A2CFxrfGjgMpNFTvx7XGYlkjfPO9oMxuQCBM/8Kg5xpIUj70/tbyiGNUPB22yaOcPFEzHZu/pOUPT3gZ4c/q5wQyKghx+YaohnsALQX6q733YwgvEu+YroVvUCtR88/bowAlJldm7qPJlDRPJhWmwLuDHFNdAKzOoIAsXSIAh7qo8l5UXjZS6MO0nH0WKQP8nLGTfTtfBIWvr9h5QS9Kh6TSimgRWWYI5tvgiWBaSx2Xw+iPck94DuXPsIsxUy97w6DFhvcGTkNp9JSvhnUGIBvjvLP9YAwuAOCMv4JgJ1oIkv60vpYySCMU/N32iWNcfBHz3dv/ZCVPD7jZoY8qJERy6sixucZoRjtA68W66303I0jv0q/YbkUvEOuRs48bY0Bl5pemruMJVHQP5tXmg3tDXBOdwOyOYEBsH+fAx/poMh4UHvaSqIN0XD1W6cO83HFTPXufxMXvbxg5Ae+KxOQSSihRGabIppsgSSUai93XgyhPMg+4zqWPcEtxE++7g+AFRjdGDoOptNRvRjVG5duj/HM9IEzuwKDMf0cgZ5rI0r50flZyCOPUvJ02SSMcvNGznRs/JGWPz/iZYU9qYoSyqojxeQYoBvuAqYV6Kz1344ivkm8YLgXv0KvRc09bI4ClptfmbiNJFLTPppUmRz4DnNPdgCxOIACs36KABzooct7U3rbSaEM0HP2WqYN8HDET/bvfhAUvL1X5wq/KBipSCpmX16DUNxd0Heja2d8pQW5bosLs2ycObkCllvO5XTAUS1+3hrjQM1B+Equa+NxtQX5Ipsjq3ChcekCyipq6VWUka1+vkebFcAt9GLCe+dNhFmgCqd782DINZ0e+uNOWXgoOO0P4gfPTMBx8GvGN78V/EWpJqtT51CxVdk3Zs5i2IGoSbBixmf3SPRY4E7HN+p01CmdJp8+miyEKczjU49fQwjoWOEGin/DWeBRoDLWJ+oYmB3FG7Z370GIUGSeSu6b41DcMd0XyxcnjDVNoEfTS9pN8XEkBh8vxkGo7A2GPxrfGjgMpNFTvx7XGY1wjfPO9oMxsRCBM+8Og52s/Kwzmrsu3lSJEIx2P1M2TKFMxErbRuJwJMDByjsD+5gY9BxYT+b+06XQULQL1hqKUYzxCCpmzvNB9SSRF8cjUjhxMJm4J8tXigmJdT2X6qteDJU8zD7jPoI9wS3ES77uD4gdGRjlG6Me7wG1BOhrziLGUchYwEfzYr9h5QC9KhaHS+2YuSzYVosainX5acgH4zPGPcUAkHLDdqIQlUCh0n7KTlJ52Ei8A9K2z6XofIRjska+XYEQ8UPzJpMVySFQO7cqoqNcnGXYU6t3C3SQZbVGy39LKOhd3SPyK9M42ZVM1wYGY4tYwG3hX/7X92SMLZAGWr8uGfjJkUq3V8dVbdgQ/raScosw6F2Qfu4y21SUFIVGplqSeNQN4CbSR8fZEeBZQCqyD65IyGXlUvYT0wjVPPVvuk7zHJRN+RuDA1KdYciRlTraL+9I1X2ZdpYWsySAbJkyn3vLYLgd8Vq/klvBeCkpyVvretMIwB2xTos67+gQ9IEzsxaDMeUEgFpT3wuZpOks0Go+rzZNwF2ZFpY7v3ipAMkqmmPnUCE44NNLznMPYNBd2VvTKxJA8RCMBsdCnhG5Kegb/0fmHcFhacdmns6fLckswa/zd4so5HGVSpIykmBNccB3uxOWTYjQufJWAj/nQMRdwfr6A6tclBXdE/dyg/DYRLU+gkefYWXICM+SjlaLMOhMwSbeL4sM1QXNap47kx3QEbwmSh/WkVHVXbWOSzLj7IlB8U7WTsdsoFXcGtoD7lCEdekHijJ+wUWUkaE622PzfPho+GLef6IEoCyZLu976wihJc02otoCxWwFEO2e1nu/efxp5RfGNocM+AiJKv5fmkGkGbRrX/YmjLCMVZRimnvHLchBzEa+A758qC25K9ITviSUKdSLc94XF2jMHfBK5nr/GNwYxQ6fB9tJuSH9aqdzo2zsOHjre8KT+0yMMMl613/HZOB9jVeGT78Q8Xn1e/I36zD82ESmXkIL+gjwdeULx0szeIwViRP+U58k6By1IoZCizV58HDLkupLhzCcEdRPynuTeIUFiULSM7cx0GXMJto3ouFZiWQRjr8Lr0yFQfhKuk+PVYQZwSabI2dEiDm5co5TWoFlzYWhUo4r2licWZlD2guPMJAtuS6aZtN4xCHlO+vmd8F4QRjtDtpa22StSb0S+mOSBOwl1Rv4WDSAOEG1I0fbQng0DmYKl/NbD0HIMflTsiujRIUJ/X6fN+8AjB3R20rCDy8soFn1A+tD+kjsXY023gPGGIwZ6FKzc69QlWhk1kPDr5t1iG35Dsoyyzz8FZAGg3/zLOFA0b6XJ4co/Nhc/2JbK8tZ4AXdH/5O40DgeZAG6nvbBMBN4Vbqd58gaMxE5oOqS9pgxF3xTt5y20GwCbVCliajYJgJxCeTVouYT8ve4R7SG/cA4kp+v9NbwwiVBa06jnL7bIxkpQqeUgvNWeHYq+WHPophwNmYYvpDogTIcaVCtmrSUakl6V662nLYXVVorArGcttF/AmpZoYnzgTATdlu3kOicPRBxTpqzmblkPRNrW7rW9d4xEDZFpIjv2GYRfFG7ibzLLEJzIsD1m8KKNAw4Rb6Z69d4BnBcpJOxhhYAexS5mfrBYg0XIJD/6+TeMQw8FpmLss83AixA4Yvj0Txee0v8iLXGM3AVNcWBhO+CKh15XfHQ5ZoqTmhF/dyg7mtWIR69nPbWUzFKdZCinqLJJx91S7eKttQiBSFQoMLb3TwIeFy5h7riETxVSkOolqmBZEZeQL2Xs5ZjFXZDsJu8mG8fZVSrl6ayQmNNbhn42vGbYUowFPSQ78IkD3JDqpLx7DAdVk67/56AVhYeUkar0KzrAl46U6eF5cQxBWd4v4b59S1XOBjTvsLnZmZZY1uxk+DLMxp6VI2N9fowC2xbuo75+TQQbh/X49We8QZOOlu7gP7RLCZwXrWo+4R4SnMZ/MurmWAbFTDV5/Dr2S4dU1qktv/INxJ4caCN8ussDTYXh7S5gDZ/GDXbjYL0zTxQLBK3m//ec0AjSLKW48sqVjceoZzl0hQ/UjS3rL331jECeVC82qyTCzcjE+SB+9gHGH5KtJb/sVxiDm1O+di69QBeTHH1xqSObUN8VaS769YuHX1QpZWEqmRyfH4Z+NrA0yEKe0qznOnPNQwmVqfe9ck4G3BRqbaQqVUBGGhHu4fk2SsLOES4n+rSfw9sCK2B/cwlDCJZ3vKZuTdqGnBd8pPjyzMaeli/ieTbakJ4TL2C7sAhC2Az17zXxcQ/QnFcopX4wDkCdEjhiPHSLUh9W6OI+9QhDgVz0fngqtQ2EHdE8IvryDMCLE6n3+fFOhtxQLmH4dF6YRok38SZ7tIoHn9VrYG41z8IIU6rjufafgZoUKyD49RCMwQ/rbifosgzBGRWt4u0nW4NaFSjjuHWOwJ4e7CD6bldMk0GYrKF8Ih2BHdX+JT0zTNBdlXihvHAbRtmXKyd1qdfN3RrQu7Y89g0X2ZQs9HqyDMMcgK7m+LIMh1sAr73iqMXBRh+Aq2Ctt8xUktXpZnzxT4fIhnu1MPTPxBvWNPh3vVoaBJvSLOV5O03GWVeosO7nQ4Lb1buzfXddQF1O9bj19DFewN6XaOEv3D7RycA+dGvimIBcBSs3PDQIwhWJNjy6qrPKh0yWaeR98p2GW1S4Z7q0C0fcFT8i/rXPX4HcNbEmPTNPlw0HP2X7t81CW9CuqHwxysEfh7zrvmYRXwFJaevsuaaaFR0ULHVp4duTSNPr4zB2idPJnL3hqvgHmBHEwj3wPyDYF1vAuHUvY4lUCkLstirlhBQK1C6ipqyXnZwY1Ss2qiUBBd3GLqU4sUkDSZSqYfnjSgBcAKp85+8UhYZO0SxgOXEcVJZUKWJ84FoViJMv43+nD4cdlLZ5oT3NCsCb128gryfJhBzEaSO9MwjQm9XoojviTwWOjTS85yIiiwLbFr2w7/CPQQxT6SP64hiO3dTo5Xn0mIYBDre8Peq0ixYc1q83+bdOFF4U6ie6oI7H3hIr8e333ZtUSPYkZj4xxEWNAr9lvfVfFw1A/PE8sEwPWlP68/ZmFIjRHq0+sqglHASIAv/iKaDbk0jW/bWpc5kWj4F94aq4h5gRhYI98D8gmJdbwPv1L2OJVErC7LarJZhXm0F9teG4Ac1KChf8sy/xmRNMBT0lbyVbA8zEOrStslsXThS7aTR/BUAWi8PqMChknNQfAblwfGSbUQuCrrEuZE5QTUYmrGU53BnCzcP8Nqy22JMO0H606OTZAY4Cvmdqp53PzZ01uiHyMs1A2xbuZ69iHoieUnhg/rHMEh2Vb7c+dQrHlaRE6equotsWm8aq93h1yMDb0SIm6SYahp7TvHZpIB2NAM52a2O6IBiKTRU78O1xmBcI3zzxOfQLhhsUqiB69VYMUp1kKKeotclGHVN8pD3wmwRdEvmiuHNdAl5S6HC87gTZB9BCrmN99klUH5B+Jv+wiQYP1KtyP3bIBknF7/WjfFDeHF4WKex9pRqXXtWopT+1ygacRi4m+beMwc4Euy03/JHDQRSRqvQrOt9GygA/JyxkH1KIEHuwqDMeUEgZ5qxla80JhpsWaaf/9FwQjR8vsHR0CUJZFunj+WJNgN2OsCwntCKOkJqV7SR89M2FXhCps+/7idIf1O/mezGYg4eMsS38OLeYghzUbXf8dcjHWgBo5qm0TwMYU63yfrXLjhRLerIyOvQNx1wEuWp45QiBG5WrMS4iiocaByhmvfJUzMdIre+2/DdIhdpH6aQ85EgBG9bo5CoyTwIcgm0wvijSnUFBEK6kbjcOQQ/Qrmf9Y5tQ21Jt5z7x29GUm6Z2JLiBjp0Ogzg1LDfYEk/SObArvwcIioApJv1yX5TN3G1+5ayWAATO1K5m/KQKxp9FqKJ7c06FHEIvJHr0zsQIk7e9tC1MTMecEvynvHbcgh3WKjPofkvDGweu5joiSIKdXba49fIzz0WOFq5nPvbNhExWKmEv8QrBHIY7Z3n0WIbECfV5aTi1DVYflm+mLyaK113A7KX6dU7XC4Pr4DyzDN4FHDVloP1xStSf17/hvDTcR9gTbqVotw2FXkcoZT03xZyHCWhq5/7mDATdVHykPPdKEMtHbSN/coxHj4TjrnB9FchQQla69u6nnQZLwT1hqGYYzxCe+7K8tEsGCsP4L6DoVl5YypPqp2ywiIWc1T2heTEYRNjTKyb5o0oCH5HqbaHuFJEBnRRq9y29jYcfBa+mfWBKA5jXP6X5d0nEmdJlvye9zAiHiJcs4+wyzoZYhG4ieSfLg19TbHN78AyDGl4ke3b34goCndFpdKlkCwedAyjhP7UYgB/R+2M6NwmWhg8xP/t5NxgVDBEv4rm3SVTNnqapKTGeEo5XezYt454ckNhmpTbq4B0UHIA69/ohmNOLQO71raFLkQ6HuXX5ooCPgBm9ujXoNxiQj1P48+0nW4FMQvrkrqMdkE+TeXWt6YAJ1UICL/SrJ8mRC0Q9NT1nHVMbxPwyrKWKUw9GLLNxPEcNWA6D++IoIFyUzBc5sWh0XJNJA7qmqSZcRkhFfi60bQHUEdrF+/QupI7Qiwbodqzg3NEZhjq2f2KfldfZ+u/0rshKx8gAvCi+NpyCmNdqcHs3jIWbUynzfPHORs6P9WwhMvHPgB3Vq/Q99MrVn9DtcHvxysMMBSelObCYg0ePJ61+deXYBpzVbuY4NcjH2gD+6SkxnhHOV3s2reOeHJCZpqU2qOAdFByAeff6IZnTlwN/ZbwxzMdflm617jhFHdAZem6ybeaflR0D+TV5oF6Qy0dotO4kyRdJAuIzriyVnIFTU+9rPnAJBFrW66Ts5ZjMW1Jr5jqlB0dcBWridayEHtra1Xu2PPYNF98V7Se6NhhF2dG6J31wTAMcQKz4tO/WQFEO2220uLYOlJMQ7Sf5cAmRmNOqpH/nCwUYVKW4JG7IWZbUl28mOnZPQpiWeyS5NEyQm1IsZ/liSYHdjrW4tfQwj5CdV24leaSPhljDKSX+tQ7SHJbudz93SMOVgfY5e3p3mIQc1LwkvPKPRRoAaCMptEnEnAD/L39wy42GiOXjIXsghUAZRCdm+rCJgltTf+F48U7VHlT6Z3jzFMzsvT38tWwjX5WcR+8neGRLw5gS+aD5tp0BXlb9Y3tuBNzG0tJsMy4+zBQa1q91vPZOARtBqqJ7ZQjE30VspuftxB2Yn5esNilhnAbc0Gl3azVKRomSqeL58h8DnxUv+XTuUNEC3dO+JD30zReOEG4mOmBbEZyTazU7tknASJV2LOEuDRkW1VQu5r1nwYQZFivhKHIJxEoUbrN6Ns8A3Z24/WZytM9DWpGvtDr3TcdMVipgOuGMAFtX+2V/cYnFhB9kNjqqs8qHTJSsYay1zBRf0imkefWPQxxAfyK+cMvZRZwg8rfu8o5HHJD/4bw03EbaU6zg6LJKwB4UafV9tUWZxgy5KKU98s3WDBrup220ykAcx8kYhTcOxh7QaEAGksT0tQVE/fQqId2B3BArJ6/jA0EbFXinPbRbRRmQLGfFFOpZCRpVK+V+8UjFn1W+tHkyDJfdUekkvHfL0liR6jz06BWDQ474HvDoJxsQCwa8Y3vxX8Ra1y21PnULFUxGsb2gvcnLxV2GKae9Z86F2NCqcH20DMObB67mvmJNAB1I8ewNQebbU4gAubev+YwEzFKqJPs0mIHeBSkiKnTIxYaIJDz8e+bLRYyZbGL58oyEHUB8M+m7CcIcUC+jOeOemIbNZeAi+KCORRiVa3S6940THZArMblxzcaahy9mqLJX3QeeeSJl+PNIRMwC/zOtsItGHIfsorpynQZdEz1kvuxVjAaRVP7gP2SJQRtR7udscM0FTMGo4b6lAAOKWWtmZ2/VWRmcxuxmevFcAt6WaLR5MRhCGlXpJq0xT0fcAKu+dOxUBYPfgz4vPnSMBZhFrmN5YE+FWlNutqt6CEQIkrX45WlN2ofbRi8meSfIRlvEbuJ4MtmMm1QupT6xicWcnbe8Y6EzjRCeVC5heuSLB50DKyO8cM7SGpcrIip3DZaHjLDt+XmyScZdk/wjPfWIlF4TuGL7sdoDXFBsIzn0XY2AD+Xg4/vgjEGZRC+nOvBNB4hSLHG9do3AGRSrtui7V52Hne3pZbnzDoffljym/nCOBIhUamW4Nc6CjAJpo33s1F/E10KtoPhkjQVP169mPXFLwY/T7bI6tttBWZA7Nqwul5zJGVOttjl3j9TMlm4lazWKRpoAryW8dR8HnRMrraapBcGC3hJ9tDrnCRQcVLz1qPnaUQuCqqd+dAsVzgY/vacuytqGmVZu5iyk3AWf0K40LKNcCN6W7XPposlEHUg1v6Wysk+QDQQtZz+2zUmcF61qPuEeEp9GfzNq5lgGxUw1efw69kuHVNapLz+2T8cXECzi8/GO1wudoHFt8csfxc12YePy8MqBl9U/ci603xcNgPzxOPLPRF9SKiX7t93fwQSsqOf59YxE0BeoIzf1T9DO2SbzqrXOR19SqGy+6RHWRMGEPmPtYNnUjMQuZXyyTEVfkSujd/YOTVkRaOZgoNRZXBDX7HaqO0NUzBUv5rpzSgXaU2s3K6PNABySvi60blaFAt4VvrItN06FnFDvM6tgzwVZG6rmu7IIBpsGIyxuZNmZllhS7Sl5d0xGWJUq47zxg8GKgT2pNiHFC83ZoSy24bJKARLR7ST/sY9EX5euLX63jZKJBaEkv/QLA4ZIdny96rUJFh2V6Sestk4FSxCro30xzsOe0O4gPvFensWJNaAi+/DeBR5Qv+W/cU4C29Aq4PmiDoVeV3pgfvKU2BQNrav2+/ZOxhkXruW89VuTSNTr4nt0j0Fc0axsP+3QH8ZBhD5qvHVPko/W6zW+c0yQWhJsIP70G0aYEOn2oK6XXJ3KlS3jLLZNl90UaCUooNtXW9PuJ/32Q4MdFG1+NHqFSkPf0utn6yQNgY4VbCB5IErCSLqfcahhX5ALhrX/ZT3LT5ba0vyl/zTcgtiWKCNodYoQnxWsc35xyMHdjnD9dmE/jMHOFyziOuSKBNjX66Pv8sjET5aooip3icfBnPR+aTv1TQdflmgmryaelNpV6ib48wrG1Nfs5zl0XgsKCuVl4Xu0DsXX1T9yLrSPg8sEOrEroouHWN1rYaggG0xFGbx54uyjXBaMlvjzbvBfFYjE+SGuYt5HSwR9864sgIlWlQa4sC0kDJBKh+ox6WOHE09Q7qY8tUjHX1crZTU6RJRbXxe4qz6wyIMdlmvgqCBLhFjAqqL5sN8AHsCrv6W8EQMC2tH+J3wkD4cOF+jg++PfRsuU/yH4sk7Fmdz0rHK9S0kD2dKpJ/1yGgIc0O/ju+SdlYqEvad9cccBml0icvVzZpvT2gC5NKzkDFGJQGx0aqEH0Q8UbWM5dQsGwI63/mmsJkHFX5Pvt/62SVRb0Czje/HLF57Q7nJ5cs7eBxww4yD6II5B2JFspy0ljcFd0T/kuvFOwcjHrTZ+ZhFfAUlp6+y5ppoVHRQsdWmhW5NI0+vjMHaJ08mcveGquIeYEUWCPfA/IJiXW8B79S9jiVRKwuy3KyWYV5tBfbXhuYCNSgoX/LMv8ZnTTBl+tPp2TETZ0ypiv3CMksvAJz/hbUXCAVvAraH+9I6AGsa8Yro1zpGZk2tl//VOQFrVdjg0LYqLltkUaSTsMwzFHNC4sP8kz1Ae1Ghn//MHAY4bJH5mdDPKRRxV6HK79cqBX5C7NGqhG5Kbl2jte3GYEAtcdmnsafLckwwa/zd98AmHW1PoIvvzSZcLg+Rm7XkO38BMsWFif6CLxN4RLqWuMI+THJEusbqxylUYF2njKLOX34VJOSjj6LPPQN8W/KP+cMnTyNC6pmqzTsYbkqwq/70CTITS0n206+QelJvW7a/9d9jW0QEptmpmT1PPhfu2JLiBzp0Pwngpb6UNQdiVLef7dUoEGgA8tzAxTlJZkO389OgXgUEdA74huHZPBc4X7/M9ck6RmpJs5nozmkXbVXdvdKqGWZZckq9mfadaCNtE7+J7sg1QDIcoIX5iSYDdzOT4J7FxDRCc1emhL/RNxt4QqbB/cchAzwY75jgxiEVADbC7qawzzANdxryjf3NIhR/A/uk3flqFyQZ8ZmlkHg6UTmH0Mfrkm1QOhK2wq2bIVw1A4K7rvMFVmkN/NjyigMxLXuf6J+zjX8GIAjwpcudFzojW/fXpc5kWD50+bm4sgIlWlQa48DF73orRBC8x6SBMVEqBJ/ExZYpTTwYssrP8W1KKFFg4Jyjg30PIg30rKD6Yxs3F+WOpZl+NEgOgc3RtAZRR2sS79DLnARQfAfkwfGRZ0RfdfKv1p4tRDcXxqPH9RlmICBc48O9z2JBNGyRzdrkZAY5C/mdrJ53PzYNkfTGkYcrUywQi62z6QNUdR30zO+WekpDGJbe7YR3VwZjibXZ15cZIzBS4cq/yGZJLnztpKTGeUs5Xe3dt/8HOigLlYDbro8oQi8Sgt7DlDVdNAyv17aKAylQEOuZ59tSMUp1gqON55giH3FRvYu2xiUVaR+gi/7bdAl5WraQ86ZHeRhKWfuB98c6FD9Qvdb3xTcEP1arifDbPlIpc6uUkvNDeGlvWa2c65YnF30YvpDogTUQJkGpjObUfB19R7e40a0bH0hoSreF5ZJlUHFC8Zvg0n8VbUS61PjSLRBwGtezlL4iLB5wXbyCsNEnFXRUvsHk3iUKKEq9gPmLeUBoOcbkkteIYTlDafSUr4Z1BiMe4829wnNfM0T+y6vobiFUN4CjqfqIdVpPa/ykyZoyQTgMsc20gGRccBzrxOWRbTQufOzGjquWdQIiAv2vxZoKNyNF79Kv2GxGLxDrkbONG2NDYOaX19maNkYkEqLNpJNgQ2UO8c/4i2ZPQXT5ucH0VyBDCVrp0LqedBQuBfWGoptjPDN94IyugGAMPgfgp6v/a0wmbgv21eKFZ11PFI3T6JF1UnYW+tzJ8HAyTgC+psf9R1ddOX/0qbTUb0Y1RuTeo419AjMf84S4jmsoXxbtyNKzdH5Wcgvl1M2TCVpyAfjM8Yh0QFVj+LbHizFSLnvDpMWG93c5OlbmxLLCbUQzAOOFrpFvGCsG76HUmRkhVDeAo6n6j3BaTxqL3faIYlx8FvPd2/9kJU8PuNmhjyojQXKbxo6qlXUCIwL9r7TtcwgxFfKWtZp8KVBh5dfu31d3Um3mg4+i2zMbdR+niLbYIkF1V6PC4NE9HmgJuI3osxNkH0VE+4320TNeP3y3gbHfKQ5oBraf8ZQiGilBqp/WvUV6Zm9Jsdjm3jELMlGi0fvAMl91TaSatNgyDXBQ9LSOjRtGCHpBs5Xk3yocfBTrt6PFbl8vWO7Gr5BrETMDm+PA42ZmWWYJ69vgj2daOhOo0LiSNlI+HPjP+JhsT2pngbLbhs5qVzVC5sa9nnoSIBnska6TYEQ8UP/OpMVwTFR/kvO1u5YySiIU/N32iWdcfBX13aqALE8lAKzcpYB2NBdhhsmarZB6XjRU7sO1xmlaI3zzxPLaMRlkT6yGoIBtMRRn9ueLsIlwKzwdtp30wyUEZ3GnkPrfIARqTPfYuIJbdQVBCrKRuN04FT9CsZf/w29BVlLigP/HbQhhR6ef1rBRZHBlSbHUstc+X1QYpZnt0zFfckqpirTeKAB2Sam2kr5TRAs7QK2A+JAwHDhCuYmhzTYCIl+2kf/ZaQZtV9Pxn7M9ahRsW7fW48s9F3IRrY+h1jQNZhD0oO6JEwNzJNHilsfPexJtRvaZ65IxGDFDr8GtlmI7e0S5meTXJwhYc/njpO7SJlh8WaTf4d06HSABqIum1S0QYA20hvjHdjYSPtPEhfWCLBpzEIuH/cU1DXgBt4Oi3z8HLU+sm/aa9LBFZvTk28rdcgJ4UKef/sVsFWlessL81j0ePF60kbq5V3RbBFm0wvDXdgBqRvif5YwoDz9HpYn32mNcSBWsj5uxVWUkfl6ulOGWBBdgUbWUrNYpFmVK6JL9wzlJekT64pu1FwgDaFb4m+KQNgE4Wr6D6sgxASJJqtqt9T1VZlXT4NC5Kz5bdl2+mrDrOgp/UqnB9tcvAWAepIT9xzpMOgXcsIPMz3sRfVG5nvuSLB98SeGI64Y1CW0UrNzq3ScfBDXF+6Tj1TEMYEO9mvzMelFtT6Xf8sotEDREqMniwyk2BzjSxJrpzSgXZESm0vfQcQ0hTb6C+4R+FWNY6YHq31gzGSPkvZrxmDQEf1LymbbDKQJ1ULSbpp4RAHBQu8LtpFxkEgTIW37Q1zoccBK5kfDFL4Ofu+KB8JQ5FGwVppuP81J4a2EbrZaywjgaMkuzkuPPJV9SSr2M58k9EDkCu/iX8FkLCHRGodLk1T4WaxalhOSBOwd7CLyb4tdnVVZS07OYuC05DyJPt5/31zccNgP91aHULw5nTfSC8ok0DnZ21fmBwYoPCm1ApZT+yytYMXipgOuGKxs+WqKIqcUwFRk1nLf349UhHTJZpJf3ynYBZUCvkPWCPxt9SrTJ9NF6ewYz38jK+dcsUn9E/5vrljBMc0S+le3GfgBiHK6aottYd1A7q6WQrJgfBDB5s5Hk0z4AYlrmiunNdBl0TPWV8rlfdVfmienOoYVjUHZc+Jf/jCQPaUOuh+7RYVxgW7GTkrYQY2xvG7KR89g/UTJws9H7wC8LY0bojfvAOQt6RqO2h78XCgVvS7uXupA+HHwWvoLkgSwJb028m+nFaRxsGsbygqMtKQ5uWaDYssIPVDRXrY3y2gcOaUy5nr6TDhk4P9eyzYbsGlM6HvSE9sY0EzMW47X3w2ILclG/l6nCKhVWO8X696iXYAp3WrGL99wVHW1IrK/n0Dw3cF7+086AOTtDYZXIyPiPaEY0bfPQ6tM9DXVEu7brxhcQfh7zrqDeBipdJ/Tz2a6aNkYpEqLJppNgQ2UN88/4jmxPMAux06n7QyBGBnf3wP3KJhx+XLmC+MMvQyUEj4Htx20veVCrnZ6nEH9xZ0jikOvbPgwyS7nR+MkgCyZRoJu02jUFeQK0+YfwXwELaQKsmv/eOAE2FoWE5IEsA2NErdT62TsQIk3e/Jyyamooal3ygunPNxw2RaSEofwpD2Vfuon527figyWT8p7AijIMbF32kb/BKBdySeGM/tQpDXoUL3wVxicbGjbUdQQXl2IZYRajl/eYPhBoAaOa48xoDXxCq4e5gjt4F3DEjI+7wD0ef1Wpl/yWJQRkAbOH4M0yWi9B5Y6g01IxSnWCi8mglHACeUu+nbSLbjVpWuaW4Nc6CjxAu8LuvlYwAUFZr5DhkHpSbVe0l+XJJSJzR6uFztU/CEBRsdjMiBJ0KToJ4KW+lCIaflmilOjxKBFPRrvcrvZ+DSQb9+bD5xVISH8T4d/mgGdQNBS13biML1Y7CvLW6Y1wWHILhrHc9SB7Ti9I48ayk3AcJwThkbCOZD8kHLGV7MU0DHsi2v+ZhpB5K2wSu5/p1ytWfkKihL/HNkhxWqjQqcE1ExU2kPbwqs81FzJXvpuyzD4DaUThi+/PLQ00TKjJ4coocxZ+l62eu8srUncQvIf73T4DIUKzieHDcFRIUaWM7JpVfAU7oOqV7cxyEHlRttj+3jtBeFCzwvvKOx08QKHMupldMANMT/ux+cYjAntTodb42GEWflXim/HYKVx9WuKb1rRVeXBmXq+Z/JYnF30Yv4KsxSQeYA7on/rJfAxjR6jvkb9THUpsQ6vS5tw6E2tTtcKj3HMdIEG61reeDzQxGJqxhL4wJh4gAvCi+NpyMHdDuI/u0yoRKhL2n/nFNBZ/MvD8ls3HCwNqRp+U7JBiLTNP7NGohB9EPEaokOjBJx4mOt7e4PmZeCMwUuHNv8hmRi4N45u3kGUOJBX+xbfGayFeIILTyLeAPEMiHa/HrpQMQCNEp5buyTAVeVWmm6CAFEcHOOSokubcNwRjH7OMtt4iBCFeoob62ycePEW6jfGlE3weT0/7kfffMxJwVqHW4dkyCXZIpcjrxG0dKUWwk5W2HjdNfhuri7LXcBJzSqSY7cYkUSZxoJu0xT0aNU+14Ja0Fw0Eb034hv7VfwFoV6OJodMwCW8E/pXj2GkBal/Ps5a4MS0Tdhi9gPXNchB/QuyM7ssuB3rcVHTviTYNdzvc9JKE3jMQd0exmL/dNhMxW6CN84piDmxboNxLFnBKVifft0YpiHBIPBaYmrLQNwIsVamapsEnE3lCuIy7gCc6CHLegMihgB4zIhLz0OzfJQBkA+XEwME6By1au5rvmkJ7FXenr5Lu0TwRMhPwivPdLRVkW4WO6dc5PX1boav+pREqLAZJ9tKukAtcPUC9mvDYJAVPT6yh+sdvRlIXpsvB/kAjNigX4JyjgX0PIQ/03a7FcUgrUvjItvBwS3BaqvqSvlYQA3RM+si0Ut/uW14zbByBNhUiXLaRrd8hFGxe0/+ZsjZkW0pd8pr/0DkLNkS8weDRIkJ8X7+I74k0Qng/17CYwsx7C2we9oTwkj8TZQy1ifqGMAdxWe2L6McvVFYS3rfl/9g2EX1YtZrgmDsQdQGjluKCLhFmDaiB8IIpcx880pbK8sR4Bn5Rq9Lq3zYEdQG3h/GIPBFoUume58pCMxk55L6T55gxGX5bu4z/3iISIVCgwvvfOAgwCbSM/vZbdQVBCrKWuNslUHRXqIKxxS9Bb0erhuqYbR5wFbaSk/NYbmlkG6CX88Q0UTJ3uNHuzjUXJk2u3uDFOUl5Ta7l07hSFg87SrGBtt8oHDhUuIjygSwSbViukemcOh1tSMKzn7FkPhNnGKGT/NM3CvSxVZKhzzQLa1v6zdTMdQp7JZP+ktLPKUJrXbqUv9M2D2VEqI/4hjYHPlXtkODSKg5WNdnj8OPVJVYwS/yEsNEyUzYDh76zgGRcYESohfCAYDQwMcSMyunHOxd/RrqWuNQoTGABvYPj2nxYL06smePOU3czO6WjltLZIAJZW6HarOpuAiwP9cDVknYfeUW0lv+yY3kZbU6owKLpdBQtBvWGoZ1jTT1C8NyzxH1OKxngnsTnHWc0Pxnu2vaEZFJiCu/T0Y1jGn5SpJ/6zCgAekz4rNGZQ0QDaAIaUaSBbVwsBvGF74E8CWtGrdit3ScRIlPCs5mkZCwUcBimnvWfIhdkRamT8l3G+yhatZS8wDtCWDrS85zUxTQONhKfhL/aOQUxQq6V988sDz5Aotzt2mINHyfYt/Di3mK6sQfp06CIY18saLXf79FoCnxI/Ivw0S47GDXHkMr6wTsdY16r0vHYcRhpRP+E98EyEGRSrtugxxpoUj6g6MGg/hNAMhPwjP/FIAQjBeS24Nt0HXVKoZfos0AwA0xLr8L01zcGehK5grHYNg4/T6zI6twoXGRasJSfvVc1KChJp5TzwjUbUVS3mOHxIA1ya6yNtpcHS3YP66LRjRtGGH5OuYbz1A8bdn+1n6ObBERmGuzZ/Y95Vy4Y0qLI+jR7TyAU8JKgjX8IJQjuvK2dIxp4UrWD/d08DXR0ibKjzM8iQn9d9oTwkhsZf1+1gP3KJ0hfVqOZ8JliDR48kPvr5dAxWGZeopDn3z5ReEmkkqbEJww0XqiG+cc0Ngc43oqN6Ix4O3gQt5vrljcFc1KrxvXNOx8tVKzV5NVDfRR3rKOIotclGDBTs4/43CMWZE3owsDbdBp9WvWU/6RKMAZRQ76WuNM0H2pG+J/lgmMcM13ggfqWd15PdPXY2vFEfnBmXuDCsPQ1HmAYoZj4yWESYwDk3ObIMAhhR77Vn7FeCTp6UKy78sN9SEMUssGzkX07LgqskeHdPRBmat/9ubM3aEFZGrbGo5IiSyIT4MPlj3RPeA3iz8GFdwdiJt/xmcXeMg12EOzSy9oqH3JJ4YXwwzFIcFu53OXcMQ4TPZ630OLeYhV7VaKQ4tA5H2kBqIymxCcMNFm0jLXGP3cVcMeBneiMeD9kEIiA+dElBG5Tr4Oi2z8daRwrdR7YU3ICd7Ojj+qYPxPyv0/Y8N4+QWAfsYrn0jFNcUanjPO4VDADSwq2g/PXdgNqQL3asc0vBT9IrZz23SMbKUKjidaxX2JjYk/s2u+aK117XPTLrucARyQO6or92TAMNxj4wpu1Fwsec0eq0trfKwVwX6KY7cR9SiBau5jsyCwRQVbX+p2HJTgPS1yh1KrkD1Q0Q6mN4MsjBlhXuqT42ndYQXTXosSJ2mtUOm/60vrKKBpwQqCV9sksSiQWgZP9wioTBSfc8qTB3iwWd1qj3/vLdhAsRaiZ4Mc6G3pZ/I/80Dc6Uz7ShZi78C0VdEnx0tHCcQRgUv+C7c8tWC1d6YLq00VnHDLkvpPjzHIYf129nO+RLwBvH66H6cx4TX1HscL1uFYwGEIKr4r9kiUFb0K0n/Teo+GGVeKJ6dU/GHob4Ier/xJga3hQq5b19T8RZkq5nf+DeyR9AKGatpd+PlYT+LrRpF4QBn4A4tDCxzBSdFmyh/KBPghmCL/U/dM7AWdIlL/SpSEmGnZdtqb50RscZRP2uqPbd1ElTuTcvvR5QH8uw/yWyssvC3dc9Mq95jATMV+kgPPVYh97Rqjc/t0tFhNz3/mk69cuWGZTvt/Uyj8VbViy0absJwp8RLKOtccscwFw0Iueu80tBjZfudLs3jRMY06nyKLhKlRqU73V7c9CMx8x5L6T55giF3da/NrrnTdDaFvk2KrpF18+BfeW86JfdVUeCJWNuN85HnpL9Nb/w2EAbUutneyWYV57UK6bgrZUR21kcqaLsIwLXXYI4dz8kHFdKgCsz6GALFkmAIe60bVPFAZ6TLmG/98xUCIUn4P1yTYIZQiykezKLAYiTt720LQsKwtnVPKD/ss7FDZYuMHp3jVCaluxg7zZNAt+dtX/hYqKGkJ6Xa/Q6NssHjFN4Zb3wycEfFW/jubCYg0XIJDw7fzeLFhzFrKW4dsjGHgBqJH11i0fcAP+lLnZeH8Xco3GvdiRel40RLaG9NNzViNks4P0zTBUYFWngPbfRTMZOeS+k+eYNhdiVPDUtMMpDWBLo4bY1zokeFr32MH0VyBFCVro0bqedBQvAfWGopljTT1C89+zxHlLK2ju2JOrQHtlZFq2kf3YckUwbL6UrM0oEWMCrp/9wTkNNU20tsLjFysJb026l+SefyZwU/Gf4M06RnVNsICt0ydVZEjZ/tCjLC9bYFe9nbyfMxZyEaWVocgnEShfuIG83SwSfzKT+ZmEyz0WfUChke3WK1ZmRbWJ8NM2SH8UoJX6wSMRE32S6qjxmSscMAzyqNGMdF0uVaiL6sdqRDZ5tIy1wDt4GLI3fZm7zS8cNkC+lf2UfU5zRLOH9s06JGRSgJHxmAxIUjP0+NbyimVUPB22ya6cPFAxHZvOqtssHXBIu4Puv1x+VR4ImZfh1yQDP0ahhvSMNQl6T7DI/dU/GClbt5eUtkJkJGVV4oz603Adc1a9Eww4Ml92Q6+buo0IAXACuPeduxcNGTtRvZzikD5SbFmlje2BPghmCLCb+dQgG2Ua1/GfojBqD2pd8pr/y35Yd1+owc3QMhVgV6eZ8Mx1C2l2wPWZ0Io1DThco5391yoFMU21wf7KLkY8SZDQq8MnCBI60+OmsMBgCndVv5L/3TgVaUXjxaTDOA5mQqqMytUzYhsP1IuE/8ssG3lerNC0lDAeZlS+hO7NHxh5Wbub485fZRV1/uiJ59I3FWQd/tr10D8ER1C0sO3dOwBxTLuG/7IRKlVhXL6Q4ZIwEWperNb432EAP1W1gerXJVxmR+Kb1qNRcGEmG6OW9pY1HnFQ9p7ixGEcZ0zonPGNPwF0TL3zl/BWCg47Vr2B4tU7UnpTt4PzxH81Y1yrhundMFsibt720LM2Kx12GLWf5tohWFpeuJbp1jUWZFv0gvLMdRV1JNj5mcOKPwNhEqKfv9EwF39LpMH+hjENakCkku6bYi4eNpD18f7PLRYyUL+Nstk4UXlPspDqxmgSe1n8iPnQP3cXKZeBkvLRLAE2UbGWuNk/AHgBt4fxiCobLV6s1fHSWWQeeeSZmOrdNgN8WvLMttwtGCFdo8L7yiYYf0L1je+iE3ISQkWph7jBPxdxU6yD48lhFnZSqofrwG0IZkChkp+9VzdwYl7iivfFJFEyb76Q+IEVF3RLq5u0yTMMZgKt85+8Fw0ZO1W3gOLYfxp5QLiC5o9/L3YIvIbk0i4GIlPYs5K+IC4ecEvygfjQcht3X6KO9Z8lDWVb+M313XUMfyDW4tfXzz4ROFP2k/7APFZ/WayD+tRuSH9aqdz+3ScUVifY8qTm0iwdMlCxlv7dMlF4SaTf9cMkGzRauYfhgjV4XXDjjI+76jkeehCom/TacQ9uTLrG7cYyDS1Vr9Xy31ljHDLkqZrsmDAfdB+0ivncbAluUqPMqPwhGTxHuoz/9lx2V01e+4H53HYSehKsl/rJL0FwSOKc7ME+CCcVkZuQukl2JGJasdjm2XAcelm4lumBKAsmTabewMUpG2ZGu+/f8FYKDjtvsYHlkAwCfV+2hPWBNwdxCKqbrcg7DCJTwrOfuWQMCWtcs4+8nyURYlnsku7SIwBnWq3N78gsC3Qxk3J3OP40Qmxas9D91zkEMM5BfL/AMAdzFLmU7JUyDxoj2eOqqJdgG3NFtb712T8ff1WTmuXNJRNxQ7iM8YBgNDJw1IWY/sQtHjZRsZP0zyIYIUKwk+7MfgZoVqyW9pQWRxgy5LmO8sg+H3VN8oj3wj8EZR+nwuzRM0E8XaCQ9LNXMARBS7eH/JI0GXtB+J//2C5BfkK0gf3RbR1nUeKZl79ccmAqWuKU/dc+X3RKs5SggSARYgKhiueNNwxwTL/lh/BUERlvTbWX5JA2AThFpZnnxzoCLAiKnOjOLFVjSNOzn7koM1tjGLST5582GW9C7I3k2TJOKF+6ibzIO0JvOMPimNLPP0J+W67Q8Nx4AnlJ4Yzw1CwBcFPtk++VNhITc9L+4+3eMQwyRbGT95g5FyxVqZqm2y0fZg21mrXDemYcP8XEmvfDOxc2RLDS/t8/CCFOqpKsiAocaBy5h+vZUzMfMeS5mvvRPBEwUb3Y/8JsFWla5qrp0jhBPEi7hrqhWmQfBEOvwvmSLxV+QDp2CN9hAnBLr4HtxyQTZxviqpqyWXkka0uyiv3AMRMyW7ef4s41X2RH6JrxyzkHcUe+utOyUgcLblG90uXZOBxxWLbM4NJ/EmpN/pD/3S8BIknC8p6zN2oWY1O3hbDLOh02WaOU8tpmDX9b9L35xzsbfDnB5J+EyzkNbUb2MjyDblopHPHNv8csDD5ApZmp0ysIBSeQ+OKq0jZYdFe8k+GYMgRpAbWX44ImG2xZ/I3023Q0X3LSnJr+wSwXcnOwnPzfJQVuT6zEuPN8NS1QpoGizl5yBHegpZ7xmDwZZB+hnfrdbAhyH6uD+tUxCTxIpsL0uUcwBEtGv864xj4VP1C9l+NOwfhsBqOL/ds4En0Vq4nWsFx4d29f7tjz2DRfcFeimazAMxomUrqR4sg4SXxM+vfTolIMD3pQq5P6nn1eOni+ju7FJkZvSafU79UtVXdUwvqc9zAiHiJbupPz1DsWcRGqiPPSZgppTfSM8toiB2gz17zXxcQ/Qn1Es4Lm0DcSaAy2ifCGKAd3WqiYqdosWhdz4+Lq7to7WHdAtZH71jFRZVLhnO7HKxVxSfyI8sMzeF1ym8a57sU/F2VEupa41DgIcgG+lOeILQNkSKqd594WfBYx6Oqa7NxyBXVevp3ykS4IZUzmg/rbdAZ5WaHC9bBVMANMT/uO98Z2AH5VvdizgGMyfE6njOvYKFw9FauJ1qBEZXFpUOKX58JwHXdeuYPpgTIWYUypiuHfOUU1Q7Ty04BSCgRiRLeA4th/EXdYt4XzzCxGdkC/gK3SJgFqU9j00L43ahR1XbbW9tAgWGJZqcH1zS8DZBD2sLCLOA1+M9/CltDDNAx5XrPSpZARVmNJoo7yyycGehS5lOjBYgMZJpDk7e3VblhlX6SXsts5H2hItZbpzDtSNEyyjbXWMncHcM6Ln7vRPRc2Vb6R8JY+AmQBqInww34WaFqmh+eaZXIEIraumvuWcjh/Xb2c75EkAHIfpIft0HQPdU2xi/SxE3YYVgqviv2SNBV+QPbWxsQkDz9frZ3slDgSalmn2oWySWQk6LterP2WJBd3GLSU7dNgnYa/5N78yHwEcEO05dOkXwUeO1awl7bcMAY4UriIoc8wEiJau5Xu1GkcdkmW44K+Jy9VInW7heOfAQhzWKuJ9Z8xA3seoILwzXUWdXbB9ZDN2S8HahK+mfKeeAV+DJWJ7c8hDT5crI+p1i0PGCfV86S4iHpYZ1ijkP7cdh1jVbLf59FoDXVBuZq7ggN5BiKXgoP81yoXNlawgLjCOQkhQKqS98UwVGRP6c2zml99UDKyr4n7mGNGIBPyjP7UbBJgUqPC6c10AX1aocLjs1JiWQR6t4f5wTNQa1Ozk7Fu4lAmCvDYq5QiCX0VrZzWp1hyJGhUrZPhmnAefFz2gvzEIBQmVqfe4MU5SWdNtfCWohlEPnNH+IHz3DMXakXxg+eBKw5tW7vU4dM9BiJN0+GV9zQrEmYYs5r8nyYQcxG/gOzaakJqR/SMvMUwDH4zwbzXxcQ/QnFU9onwx3gFeEuvwczFKg16QaGZqYFiAxkmkODt5tdiF2VT8Iv62SJRYESvm+PQaB92QqmdtWD5J0V8j9TatYILBmRZtJe43yVMblSryKLqNxBpWbuGos1efFA9q6OVotc8VnEfgY341S0YIVqwh+bXOgo8SKeHurhcZFdHQr6B89cyUH5G+Jf9wG1BbEnigP/CKFx9XaeX1rBYcmdhXqbY89ExFnwW9qXkxGEMc0Wvm+fZOQ01QLPy07deEg9oArmF98l/BXBXpczo0n8PbAinm/jOaRhjUtn0kbk9ahltQP7W49ByC2FYuILpny8WKFGyi7CJNAx+dsTintDPexZ3EqKY+pIbGXxBoI/7wzBGPmC6k6nGLxsaP9XlpP7TKxZ1RfCe4N12F2NT4Yvux2gWe1ivjLuCCn4cJNiDmPrSMFJiWLrS9NklHyFIscbk2jEaeRymk6LJWX4VI6yjleWYIhpxVrzUttMpAmBKtYeo6jwfdUqwwvK3QDAVQU+1wvzTIhlxVfiP/tkzQWxPpo382ywObRviu5i3EHBrKlqsnLLaPxB5GL+f/8glGiZvut7SzDUbd1C79ZYyt/0ZO1Kxk/jfcVJVX6KfofIvA2tPtoCt1CgGIl7Z/ZX3KiUPalG8kbDIIBd4VuDB4NEiQntRuYj+xjEbOiXb/4LIznsWfV660PfXKlZiQ+/B08cxHDIUtJP8x2IPGDDc8qTu0iZYc1ijiPfKdghjVLPf99ctDWBEs4e7ghJzUyfYkYb/gjQbfVX/i/fDcRhuAb6V6Yg2HWAcqJvtzl52Annmt9eg2z4XZUy3i7SLFxojXKqD/c0xJHgL78Dx+wMhVQgIvYv21j8eeHu81KuOB1A9CuCN5sQhHWdUtpOZvRItJkNP4p/7wDUMMky+lKzJLgp1R+iftNo9EDVWtbaAsU5EiJu+tp3ikCwddFIzbByNfxZ3XK3U+dQsVWBPwuefuWQ9E2dKt9bd1iELNmK8hOjYLhYoXbWDvNswA3k+k/mDiIo6DHwSopXsxitWeFjhlvbSKkhqXKjc/towHgVzxP/l/pshGWdFtZuyzD4ULFWzkPPAJBs6D6HF7oA5ehIlxIGj/4BiUH0d78C6mnMJeVGzh+zJKh1iUuvPoPNCMxg2t+qV7ZgmE2NL8pn41WwPbh+ig/zbek1IQbDC/rNAcwVNWq+L99wlUH5Avdbg2SgVegalh/HQY1xdXaeD1rJCciRuXrGb4N8gC3tXuIKszidfckqt3uPfMwdyAq7+mr5QSkhmDqPQ9dw+B2tTmIijm30NLxjt1qGeLA1yVtf9kaMtJRUgAvCi+NpyGnlJ7IngzGYMbUixn7zLMAd0dsf4koTeKQ1tULqVs5I5GHUMr4T20ioNbBSlnfqVMRITfZDD7OPIYg99Q7ybssgjH2VSqd/yyi1ee0OwkLXONXUYcMOMi++CLx1kW6zcust9FyNCs4f32zs9aR7z1+mXBidSe+askuzcOxh3drbarJMKUyMT5IfwzjgMckihi/W4ESpVbV77gfDTOBd6QfiB+c01QWxPro3w1yhcZFCjlIX/EHZqbhurjLLRPxphGLSQ78phGWlQ6Ir8yHwZcE2q+pbwQAwFO0Oql7bRMwB9V7WVocgxFWtMu9qvwWUOIFna8oWkIQMfIALwnb2PZ1o6E6qI79svDG93sM+mixNXOHqR9Y/UxjoMeUa/n/GQYlRYWOGJ/tViHHEUr5mp0S0UE3PS8uLlySdYYV+3kfPMIwNpDeGd48EpC2dI/Jr8xTR3ByXFgcry0XgFflGr0vrEOAJmUv+S6s1+EGhevdXj2UR8AyTq6q/q3XIadUumneSRLw53WrSRqMk8DGgJoYr/9l91GUBPqcLw0yVQfl6qk/DIOEFvR6uMvts4CCcXv9aN8VN7ZX9Ip7H2lGpdeRXmx66NYxlvTKyX+soVDTcY+NDA8htGD2NStJP40Ssbd1jz1qPoK0ZpTbuE/pw9HWcaxfaTpSE+W21etNbk1zdYZlCrhK2fLwx7SrGM+Ik6BDo3wPueys17FnBX9oD+1T1WZUPhg/qGJgFtV7+Z7MFsWiI71bfh5M0nFH1GtYyy2SQULFWpmqbWLQ1gA/6Uudl4dR8xwpeP0sZ6SDRb8sKvlH1OZFmviuPGPwBkU6fXuJhiewI+p6/b4dk8GH9L8pDz0D5BaEvowtzWMU1sTLqS9rMTeRkEWr6V65JnUGtd+MCxzyAPMwajhvqUORRsTOKNmaZccyRnUrGLssI4GjJLt53pj2MCKlnqnfjMKRpwa760yfJcSVojAPTQ88gvHnlYsJjozjFEOAqWka3LJgBuXpbghL4oJltgXfKXsNI3FXRUvs+jwhtOKl+ymfnbOANuPpGqjIbMMgx8W7iX1tZ6TDNq8MOzhCMYbkaiiuyXeAFUIMX17u/YNlooFIeN898iGWNTsZpkItENLg29h7XHIncQJJeCg/zXKhc0HP2Q99IoTjt6/bLqzX48bFCl1fHbWnZQIKW52+3WciVxS6eK8tA1TyFrrpDh3TFNb0i8hrqiW3EDBB7r2rjdMFBrWr3WpZ1zQXNJtpu+3CwYKVOtj5i3EHYkaE67neCacBl9SvYzL5N1SCoR+M66jRVJfUO+toOiWAkDaEe80uLYOlJrWb2F4sgrCXBb/pXjnCwNY1nCs5a+Iz8JZxTyhf+fPRY2RaSEofIpDGxfrc3xxicMczjUsL6EzToUfRKimPrfeBl/Se/Ds4QPGm0Ugp3i0DFaATLDt/Dl1yZYc0Lwi/fWdh7uoVic6s0rFTRZtIjhgpi1R2eb19qrgi8TZRC3l+rFf0xAVf+D7s0oEWMcup3nmkZmBHegpYzsmDNWdFqil+XYOEFuUeaDqNwhA3tIuY3t9lJkV3BCqYPv3nYjfly8hb2MNghrTuKJvsMkEm1atdqQvEI3bG9J4p/3xDERe027gqKBAAsmTKeR+o0ZBHlbtLaQsVoBSnJM+Ib5kD4Bcxa8iaHWNwNwTf69rcsoG3Zf0rOEvyFqGWdcodiw9zdYflCowbaOZhZgV7qK74k8DDoi2/XX0ss1Qmxat4S/3DcUfki4wffHJkh8W7ib4cFsWiI71bfm79owWHpXtN/m2T0UYgEDXLOQZEckHfyG84IzYl1ym8a98tYwHWNE/5rx23EYaUT/lePEO1RgXa2QoniVIklj6P7LspRyF35b8ov+1GwJYEzmjOfKPARyTvWX9KJafFdNXvuS+cElFWwSGlWjnHFNLxbyxr79bRh7WrSf1rxFYyRrVabY5tk8GzJQs4OszDgMY06u0LT+NAw1Q6n9lrQXCQ87VbCX4tg6ADhfpcz2wCxGYwiskezQaRt3V9T2gvcwIhJxGKaf/dp8WEJZqY+hzC4HKF21gPmJNwN5PZPnntDCew99HvaD/sZ4En5br8H+0mIcdlHtmubaNloZNZDj7O+bJRl+WrWN65glBW1Is4yqgikQcA2ohvnGemIbNZeGj/rQeAZ+UavS8cJxG2BS/4jt3H4cZE/pk+PPWmded4qlme3cK1Z4XqHY5dAlBSFMqcL80XQAeQf3v+f6EXMYSk6ylvHdOANNU7GF9MhjW2QEsZ383igffRf42KGhUXBwYlSwiPdU0OZhAvaQrNMkHmoCpov5zzkbNw749Jy0TkZQQACPl7bYPhY4QrmJodM6DmdJrIfs0GkabBrC+5X3AjgSZlmr2rDIOwx+EaGYocooAWRb9ITyiSEKf3bD5ZvUwy9CeVyy0NLbKwUxf7GE9sEqHD5Vudz93SdaFCbE4+vklWI3fBaDnubNJBVtWOGX44I7H31J/AsVPg55UyTfgcr5xzkAN9Jfb7iBYEx1SLKD8YR+FWNY6Ybq3xZjAjK3uZ7mmDsCMAjj2OLYIQRyE+aD5tp0GXRM9YD/t0EwE01O+4z3xnYSakv4l7HYKQhxQezI15Q5FGZApZKC80R/ZX4bqp2y2j8QeV2y0f7ELRZjVK2auo9wS0FKv7a7sVsISnZDvJe2cvxDIQL92LGRcUZLCKqb4dhpOHBJltyRvCE5W3ZQs4Kw2iQdeFiihqHLLgN8HqCF+dswQm03wLCZy94zC3ZV9p/p1ypaMU2vhb/VKg0+R6yV7ZlimPbP5/Lo5pdiDHpXpB0SISVReEmgi6qCPBZxQ/ALFT96dx00l4yP99I9FjZEsNLrwjAPagGrjueIPRxsVbuGrJp0ZgR3s6/b6dY3ATBaqpn1xSAYIUiui+vWdFotCaGK87hUY1dMS7/C9t0iUGxdtJK9jDIOP1Kqjb7HIhBgVquOmaFDN2hvT+KN4ZY/GXRdpNH4ySQSJkOvn/3DfB19R/rhlrVcRAt9Vr2AupA+Bjhavpvk038WcEG9kf6Sa1kgc8Kzk7YpL1t2V/I0M41jSToH+dGh3ioWZ1mxmfTMJ0w6Gd2wg8zPey93XLKR5pIRVnZNt4S/zicaPlXtjuzULloYJt314fiXYhl8UvCW5pghEH8BA1y3k2RIIR3yycbKPzYbMcTEiPTXPxpiEL7S+9cjDXdAscii4SpUZE/phePIXXYUd7OinvDdcgV4WvKb999sEmRa5pbg23QeeUj5wvu4VzAeUAqzg+uSN1BvQLeG9N5hCnpStoT7mm0vYVDikpegEGRhZE/ijPrTcB13WaTR7YExEHVWq5/myXJJWEup5dODRwEDfEqs0v7RLFJ5WKKb5NM6AiJBqtqv4TRZIFnZ/ZS+MCMUbEufn+PMNxw0C7fD8sokCG1doM+miwIQezHH+JjW2j6AmKulyr/FMBdlDLaA7IYsB2oUopKpwSofVj/Z5PCol2AafVKp3ajjdD1jVbaX79E8EnENuIDxgj9gFiLOkILyzD9SYli+hrjBNExpQLvG49s1EWkQ6ZTs3hZnGDK96p/r3HIfZB+wgbb3PghlXr/C5tE7AzIJgoe6vlJ0V0pFr8L5wT0VexKsnvTBYRZ3R7bI6tttGGYVtZOCuxB2JGZUttjm3jELMly5lP+BLxByArub+MFySzkAifnTv1lEOXpWrYDy0SZSdU/xme/CMwMiW7+d6Zyr9Z5u2bOEvyFqGWdZoNdyP89YIQDslejSIxEkHrWD+IkYC2klk8OHwcM8CmwSoonv1zxWcAyviPHDbEhRWu2I4dBiNxk91Pb9qvJiDH1atN/fyiVRQ0CqmvWCPBZ1WfwrNpZtOkBgh8Sd+tF4GnNCrN641z8IIVK3g6LYKwAtWKaC7JpXMxQytKWI68xyGX4fs9j0xCIGYFOplaaeEQBwULvC+bdedVdNRPuD7JI4H3Bc+IH42ClBfgakh+vGYAxmRrafhPNScmAqWqycstcjFHdc9pzpgTYXY1Ct3t2NKwh7Vr/y07lDSkg3AIya88I6Um9XoszvzisOa0a51OvTO1VqX8SzkaNkKxduFvKi+NpyHWVFrZXknycFbVCgzfTIJkJxM8Pk12YJblIoHPaj99d4HnBf4YDszScMPlKijqnaLB9WJ9j+6u2bJAp9W/CL+t12B21P7d/ngioMdV6vyffHNnpeIMKIhrvWMBNiEKya/ZYkH2RF/5LtiD8afkush6yafzMYNrKv2+XRJBN+H7uMtsUjQWlatM6o3zoJPGD1ivugVjAHUV77i+ySMh9oXPif/4w1CXoGoIfx320dehWxlZq3HjVZdxfgivfcNRxmGuyKrtI0HWxHq4q2l34+Z0O94pu/RRQP+aJBgayQKxp9FqKN7cR/B3YIkJH51CwHIm7e4ZGgKGhXIFq9kumdaCM0eOyF6NtmDGdK9J71zjtOOjfd9NfQwj5CUFO6nL/FPRhlDLWOv/Y7BT5Vo5ip8SMPETvE8vammyMMMni1i/rdJFFYSbOe8c5mXkBFuZC1yjtgFnDfhY679jAAf1O60uvfPw9kAauO54gtAWBRrIesmmF7FTnkq9vu1yZWdFC3i7bfIxUhTKOO5J4gBXlbsM66m0EwJ11H+5H5yyVcP9BYatDLIAhxVbbI6twoXH5UrpbYMbCKJiYZjZaywjgaMnW5n+jAOF9LULve28w3DGYCrfeA8EMLBn8CrJr3xH+wuwXpwLeRb0Z1Sa3U5dk7Bi4a1/2U9zciHiJIp4Kw2z0PeBGtweXaNg17V6DN88d1Azo0xv6QxcY0FTYSlIm/xjATMXukhfHDMQx/Te2I4dAwH1Yk0eSk5NRiurEF6NOkiGZfLGjhjefML15ZX/y57M96dx00l4WZ8Mc8Un5ZstLv3j5MaUisxuDNLQAtX7yG9tVbdgJ3s6uIrJgaEzBMs5HykTgJYEvmi/yeIwxvCbTC16QTRxZIRvfC7No3BD9avdbmzTJBWEmujLKULBJtFbaSl6cQY2xvQuKQ89JwEXdOs4OszCQLKAKB3uDCMA01SrP706RYRA10Armc8pAzHXdd8Y31gSgOY1z+nOTPaQVtSML2gvcsKx8iUbzW5Nc3WGBQos+jk2Q1bR61n/mJJBdzM8ewn8HYPkw4Zr6Vv8A3GXcMqYDshiANe1rtjPzBYhUQNZDi6v7SLlhhRqKW/N96UW1Ppd/yyi0McQ21mrXDenQGM9yBnrvLNlJiWLrS7N44HmUBr4P1hn42eEjpmePJQjMjNrC/iebZK1Z9RvKN+NIgBCFcp4/tnjACa0f1g+72X38DBB7rwvncMlB3U7aS9MhhDHoGtoD7lCUdZFiniNrzWHZqblen2PTfIgxmFva4rNIuE2ICqd78zChJZla7+Jf+FywPO1a3nvKQMhc4QrmN9YEWRmpJutTv2SwbIk7Z/NCmMSMYaRTyl/7bcgx+VKLB6dpmEWlXsM37xjoGOjvc4pnNxDxCbF32ve2SHhd4XqOT/sUnRjxpsNCrxycMHzbHtb7xmSwXRlOikuGabAouUrSd7McrCjYX/r7nwz1iGz/FlI95IsEBLBCom+zecQ9uT7uP9sExGn4e5dfg1VJqUm2f6KLtzSBWYlqil+TFbBJgRrXC/NY1GTxg9Y/7rxNjHkNE+wAYLiEZa1r4lf7CJQhrT62G7VbN4ScVi9qeskZyJGhep5aywjgNfU2xmazINV9yVaGd8Y0rAGFK+vfTokIID2kO+JP41H87OFWwgu/OK0ZkQbCQrd0nDCwa/7ODviMkHmYYvZiw+SARclC1zaHeKAYod/SZ88UxQlY5x+efzdkvDn0Sop+/xysTMViphPbUYgJrUKqZ5NAsDlhxnLXNqtMjDncWo5b82zNRZECl3+eCJBF6Svyd9M4xNgQ5w4zK9tt4B3hTs5e41zMDdFX/kerJKlRlWemY59tYYFAgrK+VotA3VmNeq4u2xSQIb1i1zKj3IE1rSKbC9aBWYhNRT/XC0ZI4H2gSsJfnyWEOcUPimevRPghgWqzal7FfYnAqT6qdstsxHHpRuJSigxwCKgC6m+XYORphUfisiPJWFBppTa6XtIp9JX0WuY33xH8IbV/+l+HTOhBmGsL7lfcmLxpw2lJv458zG3VeuY/1nycMbB6kmOiJNwN5PZPkn8GKORdsRrmev9Q3BDFArpXshjYAf0DtmOaVLBUCc8Py6OaVYj1kU6KGsus3BXlTpZ7/gg0TeFSyyfbNL3gHI5eTgvrWeBpzEKuT89MiTGlOsoOuiD8aaRyA1eHSU3Abd62+2+PfMx9+TKbY4tkpQW1WtZamnhwIPF66l/ayE3weT0/7lveSJQRwQvTW88kiAGpVp8jx0m0UYEbimJewWzkkRlqxjLLlMQtnSrKQ9YE2HnUCqd752DgNeUf0tr6pFxEEeE690v7RO1J0WaKYock2FSJesZ3u2WkUbF6W3pmkN2oocl27kfjLchB3VeyAodwpDmwS9J7ziRxCbjnc+9fQwj5CdFOlhL/aNwNjDKyY7MMuDjIUrJLtlSNaFDzJt+L41C9YZl613/PfMx9vWOGb78ZoCnxI/J3s0jN4FH6XqYvigh0fekmx0uvCPhwhQrCT7Nw3GmoD69mg2Vl9FD6wo5TsywAXeUy3nLSLbjVpWuaA/cogAnIJoo3ovUA+V2FcvpDhkgURa0eqkvDVYSRySruGvtciCWdBsdqBu1FjJGJe4ozz3TUMMlC5nOmNYR5oRui3tM40DHZJ+v+H8FYDC3JMq4a2xDcXOFq4n/WPfy5nCKmb+NAtVW5T3fbQoytqCHZXotqw3Tcbd0S/hKHQIEJgV6fN/sg2CTR2//GE0IoIA2xHpJT+y3gBcF/hgL/LNwx6WKjSqfg7WgM90/vhqtMjHDJav4zmmD4YfwG3kO/BLV51Q7jJ2MspZVMDx4GD/MosUn5Ru9L5ljIDbUXzxvHHfj0tSKaa6ZpCexV3qKuI9pg6GWVN8pXvwikNZxPmg+badAw8S7qburBBfxoEXrOHuNMxFXFRodb1xSVBa06nyOrNPRVnUuzau7JJN0FnV7uWssUkEGIYtZ75zzUWaEX33LiPPwZ7RrPimr9ZFydyUauX8pJlUFEWuY33xH8HcUO7kK3aJgciU8KznrgzZFtWULfW8tozCvSxVZKh3iUBZ0u6mbzAJkJ5OtzjksCGewN2VvaE99cqEzFFssH+hiAdakCikqnTLQhWP9/j96rPKhlmFrSQstY5BSxSpJPqjGg7YkiukLXxO2IGItOFk7vnNR5vXv+R98M/GHIBqI7j3H4caBy9lOnfRTMYOKmv16LZPBIwdvKb/tQvCiFWssLp2TUEclqhwu6+VjAbTVmvzLj6M1BoXa2a9YwtCHRD4pzxlD4IZkXu2pS2U3ZxeV7il/SWOBZhGLSQ78pvX0pDu4q0/j0dYFC+94rwWh1Kbky7nvOQNxN8Fr2D8tV/Dmtb/oLi1SoQIlvY99CaLTkIImuik/nYOgw2Wa2Fod5mAWdSsMG82jpCU3bH/5jPii8KfRK6kezGeB5+WbPB8t8xDXJS4dzo2yZaF3PS+P2q3TAXfxakl/eYNxZpT6KGpsYhGjRZtIy11iNmGj7QysrWwyFSU12zi/aWIhhuUf+F7d0wAGRSrsqglhR9HwOhuJbxmmhUXFCmj/7YPxVtWuaK6cgxTX9FupH/shNkH0EKuYf5wLTwhkH4l/LPLhRxUuKJ8NBtG2BDp5TWpkM3ZSpZt4zm2T5fdFek0eDONQwmVqCf4I04BjVMteLTo1IIBjUCnYTzwiZSS1elmfPFPh8ibbOY9NJpFm1P2OeD9zMiGnYYupOwyzMTc0Lsie7SI04oX7qJvOB1AXIz0PvXzd57A39Tv57sxngCeUnhjfbVNkY+fKjc/to3FhJz3P7v75s2FzJFpJDilHYTaUKgivXHaBFyDbSA5oI4dxA7mcSm+tEsUkVRq4fq0jAVIUymxvfGPRhoHKGU5ppafAMj5KKS8ZgkGXlct9j33yhBTFa1kajtJAh1Tr2Wur5SdFdFCriN9NZ6UGxd+L+x2C4OdAa2gPuUIR16QeKSmaZCN2lzSKeU9JpwHnxc9pCswy4GJkS6kfmNKAFwArvxlr5UHUp/S7zS4tg6UmxPoYXvxnFGT0mn1MjRJQxsGsXnn6dkKRR3Vqaf/thtWmsd7oLt3i8PKgT2qOrMJxs6Otzk19DCOhY4VrmV7JI2GWUMsoTzymIBbRSjk/6VLxsEONXzpOvIYhZ9QvCM/dQyXyxvrp3pxjFeeki5jeaCLnlTM9iRhO+CLBpzEKmT9phzQCNEqY/mzTAXaB7zjqD7FCkLdbeljvDbN1QqHZ6X4sYkCHJLqoeoyjEeaAmmiv+zRzC1kwqPiu3AJRR+S/jEo4wPDmlDr4r7xm9QK0GngoLxCjVKZRaxmf7TcB1nTKKe4oExDWNRu5vwjWlZNVaz+5ajFw0EO3GsnePCPQBxUraJr4FqViJEsYD+nCQUcFHT99CZCx5bUXeesr6fAB1lRKCVu58WI1tt+s+wizMHfzLR8ZTPiGFAUUb2h/DAMwUxW6mE8YYxB3NRr5PtzGIKBDbD5OH5mysMPBaEl/fBdhltV6Tf8sc7CnFJ/J39x3p0BiTDi4S1ggwac0n/mvnANExvTqvG9s0tAGhY6YDxlBRuXHWG6MH5miEZZU2xnbSLbjVpTa+B7Z4nDHBM9ZHvu15xBV0KGVW44TcEakC8l+iMc1U/aK2e+9kvGXsX7tiCtkhjJjAZ88mqljwQZkv40b2ReF91TaSauo1lSXtNrraAv1sARDtgt4fx2CtSek/xmOnEfwRnSazOrYxnVy4Y0PaVsyYrGGka6NTZy3IRZRGrju7bZhZnHqeI+YkhCnsik/iShMI6EThVv4b63HgfZQy0kbGGAB1qFKWZqcIjCVY83vv9qt40HWAWsd/82TsUIgGVl+/RaApxQbCatc8/Ngc41pDK9c06HXJJ/5r5xXEZckS7xvbAPwAtU6eQrJhLP1IU5vCAoMs9A2Jct9qskxgJZB+2jfrKMR/+qUyRurJSaVdGRbSJuHDhUExTrIPjyCAYPxT2yNDbOxlkV6eI1P8SY2FyT+DCsIRkX1xXoMus9S4QbQKgkfnIfA96V6jilrVZSkpXS6uGtsM+C2sWv4XvxHFGQUermvnZLVVjXdf6nvtkIxUiTLqTsM0zEXgf7KfuyjQWbVu6w76FdwR/M9fylsfBeVg6erPQ6903HTFEroz6hiQBaFHtiOHcLB0Fc8T/5f6bMRd/U7KQ9sF2GH8Bsor20icNcUn8nfqCMncFNZeGhe7FMAY4EJbS694+GW1F/4rrwztUeVPpmOffQjMEP6Gn1aDFL1oyXrGM/94iEiMFvcDr0jseeQvvwNazRzAySUaijLjBIh9vEruZ5MI1CHFB4MS82SIObBf42L22VWckaVS3lubfPhgyTL6UrNcgESZHvpvm1Hw6dFav5JexTkYXNwCql+bcNhdrFOuXo8IzCXFN/M6v+SQZe1SW4IS4NDoeZhbytOmfJhBzEaGI5dsqByhRss3YzDYHdzTW4tfFihYQOHC5he3GMRgxRKCFv8QtHXlcudy6hGIWGSfDu6Tj1WIMelPwjf3XO10sQK+bpvYgDH1Oucn9wz42HjHTgcrzyzVSdxCYnfTScQ90UquJ780sWi116ZTx0VN3UCOsr9vg1ytWdk29lbbFJAQhXqGH5t0tTWhG9ZL1v11kV0xDtsL3xyJeP3q91vLDNA17BqyH6pptNGwVsZuftxw35oqnm5fnljsaYkz2gu3YKBFhAqCX540yCHhH9HRzTRctSn9N+Jz5xH8BeU/xDgE9CwkiXLaRrd4sFHAUVBNt9w1qCGNB8hQQIzAXY1aklaHWKICIo/jN68E8AXJ22uPX0MI+QntdpIL60SxWZUmzjLOGIwZ6FITc4dQmWgUy2fOk489iDndEqd/x1DMQfk240abnJRJtQ/yA5oI5eQY+w42E/II5FXdZsdy4+yhMdE+8iueINhV+HKGU5ppCfFAwq+qa7NxyGnla8pz5xiJPIxPkj+fMMU8mC52HurVcZRlQT7/MuPQ/BnoSt5Cx2CkEcgaqifqUKhNnUOKOmfNRN0l4G4CX58QkFnwU9pjigTUXYwK6kfvAcEl0TL62nb9VCw5iArCT8pAsF31Y8YTozHFGSwi/h+bZLVV2UtOzkrg9ah1wV7/W5Nc3WHdWqY/ixmpCf1a7ze/IPAY2dlEQa/3FLkJzV6aEv8E5D3hCpsH3zzFIcFWgmadXwudWGpDz66rVLQwyRbGGslrW7VhO4Yvux2gccUyux3cixzY6cMSFk7tA2O50X6qV8MJxBW/DX3uuiCkcZF+h1evJFmcYMuSplPDKNxVkH6ad5NxgQWBRosLBnjwMeAmmg/OyE3kDBEyylP2SIhlyV6vasdokE2YGoYT71T8QcBvirZPzWHZybxu2mfnTPl9fSvaz49QzC29M6JHyy3wdfUf6+pqjQ0pKVlv4h/jTMxc4WrCZ5sk6AiJdsIDk0Gkda0mW5Z++Jy9bYVm/k7DdMxt9H+yo9Z8vEShKvIi8zzwQaSKT5J7Jz3sWcFOi0PfXeB5wX+GN/tMlAHtQ7Z39lTEVGzbE/+3k3GIMelek39uYJRBlRe/d+981Aw=="
};
