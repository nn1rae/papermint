import type { CaseDefinition } from '../src/engine/types';

export const CASE_11: CaseDefinition = {
  "id": "ropewalk-headword-2027",
  "title": "As Far as Zythum",
  "clientOrganisation": "The Ropewalk Trust",
  "clientSector": "Historical dictionary, begun 1934",
  "supplierName": "Quirebank Ltd",
  "proposedService": "Headword: slips, editing desk, page-making and safe keeping of the text",
  "dataHeldSummary": "About 310,000 readers’ slips, the editors’ files and the whole text of the last volume",
  "contractValueSummary": "£118,000 over five years",
  "decisionDeadlineSummary": "Friday 12 November 2027, 12:00 (5 working days · 15 slots)",
  "briefLeadText": "A small house in Wells has been writing one dictionary since 1934. On Friday the last volume goes to the printer. It was made from slips of paper that volunteers sent by post, and the slips have gone to a company in Reading. The chief editor is seventy-four and will not say that he is leaving. The printer has looked for her favourite word and cannot find it. A reviewer in Durham believes that an old weaver in Kidderminster has been making things up.",
  "managerName": "Marguerite Osgodby",
  "managerRole": "Chair of the Trustees",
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
      "08:30 SLIPS",
      "11:00 PROOFS",
      "15:00 POST"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "The Long Room",
      "kindLabel": "NINETY YARDS OF PIGEONHOLES",
      "city": "Wells",
      "summary": "Rope was made here once. Now there is string, a wrong clock and a dog asleep on the Danish.",
      "tileAccent": "amber"
    },
    {
      "id": "place-02",
      "name": "Tenter Lane",
      "kindLabel": "ONE READER · FOUR BOOKS A WEEK",
      "city": "Kidderminster",
      "summary": "The front room is full of books and the notebooks are under the stairs.",
      "tileAccent": "mint"
    },
    {
      "id": "place-03",
      "name": "Tullivar & Sons",
      "kindLabel": "PRINTERS",
      "city": "Yeovil",
      "summary": "Forty-nine thousand sheets of cream paper on pallets, and a clear week.",
      "tileAccent": "coral"
    },
    {
      "id": "place-04",
      "name": "Quirebank",
      "kindLabel": "SUPPLIER",
      "city": "Reading",
      "summary": "The editors enjoy the address. The slips are read in Reading.",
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
      "id": "doc-01",
      "kind": "brief",
      "code": "MEMO-01",
      "title": "Ninety-Three Years",
      "subtitle": "Please read this first",
      "categoryLabel": "INTERNAL MEMO",
      "date": "08 Nov 2027",
      "author": "Marguerite Osgodby",
      "fromRole": "Marguerite Osgodby, Chair of the Trustees",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Quirebank Ltd, Reading"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Headword: the dictionary’s slips, editing desk, pages and text"
          }
        },
        {
          "label": "Value",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Value",
            "text": "£118,000 over five years"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 12 November 2027, 12:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The book",
          "text": "The Ropewalk Dictionary was begun in Wells in 1934 by a canon who thought it would take ten years. Thirteen volumes are on the shelf. The fourteenth runs from W to Z and goes to the printer on Friday. The last word in it is ZYTHUM, which is a kind of beer."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · How it is made",
          "text": "It has always been made from slips. A volunteer reads a book, finds a word in use, copies out the sentence on a piece of paper and posts it to us. We have had about four million. The slips for A to V are in the county record office. In February 2026 the slips for W to Z went to Quirebank in Reading, to be photographed and read into Headword."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · The proposal",
          "text": "Headword has been on trial since then. The editors work in it, it makes the pages, and it sends them to Tullivar & Sons in Yeovil. If we sign, Quirebank will send Volume 14 to the printer on Friday at 17:00 and keep the whole text for the next five years."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The editor",
          "text": "Barnaby Ellercott has been chief editor since 1989. His wife Nora worked beside him until she died, eight years ago this month. He is seventy-four. He has told nobody that he means to retire, and everybody knows. On Thursdays his study light is on very late, and I have never asked him what he is working at."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · The rest of us",
          "text": "Sunniva Rakestraw does the origins of words and has not agreed with Barnaby since 2011. Kwame Addlestrop reads the proofs aloud to his dog. Dorothea Finchcombe, who looks after us at Quirebank, was our own sub-editor until I ended her post in 2019. I was right about the money. I would not like you to hear it first from somebody else."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Memo · Twelve slips",
          "text": "You will find twelve slips signed out to me in the slip-room book. That is a private matter. Please do not raise it with Barnaby."
        },
        {
          "pinId": "d01-p11",
          "contextLabel": "Memo · The question",
          "text": "Should we sign on Friday? Yes means that the pages go at 17:00 and Quirebank keeps the text. Yes with conditions means that we can rely on what they tell us, and that the pages go when the faults are mended. No means that we cannot rely on it. We would get our text out and book the press again in the new year. If something cannot wait until Friday, put it at the top and I will act on it today. You may ask for any paper and speak to anybody. You will not have time for everything."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Headword",
      "subtitle": "Answers from Quirebank Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "29 Oct 2027",
      "author": "Dorothea Finchcombe",
      "respondentOrg": "Quirebank Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Dorothea Finchcombe, account lead, 29 October 2027. I have answered each question as it was put."
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "SLP-01",
          "domain": "Slips",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · SLP-01 question",
            "text": "Where are the slips now?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · SLP-01 response",
            "text": "All 620 boxes are in our care."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · SLP-01 notes",
            "text": "A slip can be called back to Wells in two working days. See our certificate."
          }
        },
        {
          "rowId": "r-02",
          "refCode": "SLP-02",
          "domain": "Slips",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · SLP-02 question",
            "text": "Do the slips hold anything private?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · SLP-02 response",
            "text": "No. A slip holds a word, a quotation and the reader’s initials."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · SLP-02 notes",
            "text": "That is why we were happy to open them to the public."
          }
        },
        {
          "rowId": "r-03",
          "refCode": "REA-01",
          "domain": "Reading",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · REA-01 question",
            "text": "Who reads the slips into Headword?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · REA-01 response",
            "text": "Our own trained readers, at our Reading Room."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · REA-01 notes",
            "text": "Every slip is read twice."
          }
        },
        {
          "rowId": "r-04",
          "refCode": "REA-02",
          "domain": "Reading",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · REA-02 question",
            "text": "How do you know that a word has been read correctly?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · REA-02 response",
            "text": "A word is accepted only when two readings agree."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · REA-02 notes",
            "text": "So a word in Headword is a word on a slip."
          }
        },
        {
          "rowId": "r-05",
          "refCode": "TXT-01",
          "domain": "Text",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · TXT-01 question",
            "text": "Can Headword change a quotation?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · TXT-01 response",
            "text": "No. The house-style tidy works on definitions and leaves quotations alone."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · TXT-01 notes",
            "text": "It was last used on 14 May."
          }
        },
        {
          "rowId": "r-06",
          "refCode": "TXT-02",
          "domain": "Text",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · TXT-02 question",
            "text": "Could somebody change an entry without your knowing?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · TXT-02 response",
            "text": "No. The history keeps every change, with a name and a time."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · TXT-02 notes",
            "text": "Nothing can be taken out of it, by us or by you."
          }
        },
        {
          "rowId": "r-07",
          "refCode": "PAG-01",
          "domain": "Pages",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · PAG-01 question",
            "text": "Does every finished entry reach the page?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · PAG-01 response",
            "text": "Yes. Every entry that the chief editor has passed goes into the pages."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · PAG-01 notes",
            "text": "The pages are made again every Friday at 02:00."
          }
        },
        {
          "rowId": "r-08",
          "refCode": "PAG-02",
          "domain": "Pages",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · PAG-02 question",
            "text": "Can we still add to the volume this week?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · PAG-02 response",
            "text": "Yes. Late additions make no difference to the printer."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · PAG-02 notes",
            "text": "Headword makes all the pages again in under an hour."
          }
        },
        {
          "rowId": "r-09",
          "refCode": "ACC-01",
          "domain": "Sign-in",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · ACC-01 question",
            "text": "Who can open the editing desk?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · ACC-01 response",
            "text": "Only a person with a password and a key that plugs in."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · ACC-01 notes",
            "text": "There are nine keys. Dr Ellercott keeps his in the butter dish."
          }
        },
        {
          "rowId": "r-10",
          "refCode": "VOL-01",
          "domain": "Volunteers",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · VOL-01 question",
            "text": "Do you hold the volunteers’ home addresses?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · VOL-01 response",
            "text": "No. The address list stays in Wells."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · VOL-01 notes",
            "text": "We have never asked for it."
          }
        },
        {
          "rowId": "r-11",
          "refCode": "EXI-01",
          "domain": "Leaving",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · EXI-01 question",
            "text": "Could the dictionary leave you and carry on?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · EXI-01 response",
            "text": "Yes. A copy of the whole text goes to Wells every Friday, and nothing else is needed."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · EXI-01 notes",
            "text": "It opens on any computer."
          }
        },
        {
          "rowId": "r-12",
          "refCode": "OWN-01",
          "domain": "Ownership",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · OWN-01 question",
            "text": "Who owns you, and do they take part in the work?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · OWN-01 response",
            "text": "Stövenegg Haushalt AG owns 80 per cent. It has no say in the text."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · OWN-01 notes",
            "text": "They make kitchen goods."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "diagram",
      "code": "PLAN-03",
      "title": "From Slip to Page",
      "subtitle": "How Headword is joined up",
      "categoryLabel": "SYSTEM PLAN",
      "date": "04 Oct 2027",
      "author": "Joss Penderell",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "Headword for the Ropewalk Trust. Drawn by J. Penderell, 4 October 2027."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 552,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone WELLS",
          "label": "WELLS",
          "sublabel": "The Long Room",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 512
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone HEADWORD",
          "label": "HEADWORD",
          "sublabel": "Reading",
          "x": 372,
          "y": 20,
          "width": 232,
          "height": 512
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Plan · Zone OUTSIDE",
          "label": "OUTSIDE",
          "sublabel": "Everywhere else",
          "x": 742,
          "y": 20,
          "width": 222,
          "height": 512
        }
      ],
      "nodes": [
        {
          "id": "n-a1",
          "pinId": "d03-p05",
          "contextLabel": "Plan · Box Long Room screens",
          "label": "Long Room screens",
          "sublabel": "10.40.1.0/24",
          "nodeType": "client",
          "x": 30,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a2",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Friday copy",
          "label": "Friday copy",
          "sublabel": "A disk in the safe",
          "nodeType": "data",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a3",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Proof printer",
          "label": "Proof printer",
          "sublabel": "10.40.1.60",
          "nodeType": "client",
          "x": 30,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a4",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box Slips, W to Z",
          "label": "Slips, W to Z",
          "sublabel": "620 boxes, by van",
          "nodeType": "data",
          "x": 30,
          "y": 348,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a5",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Volunteers’ addresses",
          "label": "Volunteers’ addresses",
          "sublabel": "A card index",
          "nodeType": "data",
          "x": 30,
          "y": 440,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-b1",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box Editing desk",
          "label": "Editing desk",
          "sublabel": "10.22.4.10",
          "nodeType": "compute",
          "x": 386,
          "y": 72,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b2",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box Copy-maker",
          "label": "Copy-maker",
          "sublabel": "10.22.4.12",
          "nodeType": "ops",
          "x": 386,
          "y": 164,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b3",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box Page-maker",
          "label": "Page-maker",
          "sublabel": "10.22.4.14",
          "nodeType": "compute",
          "x": 386,
          "y": 256,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b4",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box Picture store",
          "label": "Picture store",
          "sublabel": "10.22.4.20",
          "nodeType": "data",
          "x": 386,
          "y": 348,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b5",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box Open Drawer",
          "label": "Open Drawer",
          "sublabel": "198.51.100.70",
          "nodeType": "edge",
          "x": 386,
          "y": 440,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-c1",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Dr Ellercott’s study",
          "label": "Dr Ellercott’s study",
          "sublabel": "10.40.9.2",
          "nodeType": "client",
          "x": 756,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c3",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Tullivar & Sons",
          "label": "Tullivar & Sons",
          "sublabel": "Yeovil",
          "nodeType": "external",
          "x": 756,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c4",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Box Readers",
          "label": "Readers",
          "sublabel": "203.0.113.80",
          "nodeType": "external",
          "x": 756,
          "y": 348,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c5",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Box The public",
          "label": "The public",
          "sublabel": "Any browser",
          "nodeType": "external",
          "x": 756,
          "y": 440,
          "width": 194,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Link Entries",
          "fromNodeId": "n-a1",
          "toNodeId": "n-b1",
          "label": "Entries",
          "protocol": "Private line"
        },
        {
          "id": "e-02",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Link Late entries",
          "fromNodeId": "n-b1",
          "toNodeId": "n-c1",
          "label": "Late entries",
          "protocol": "Private line"
        },
        {
          "id": "e-03",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Link Copy to Wells",
          "fromNodeId": "n-b2",
          "toNodeId": "n-a2",
          "label": "Copy to Wells",
          "protocol": "Fri 02:45"
        },
        {
          "id": "e-04",
          "pinId": "d03-p22",
          "contextLabel": "Plan · Link Proofs to Wells",
          "fromNodeId": "n-b3",
          "toNodeId": "n-a3",
          "label": "Proofs to Wells",
          "protocol": "Fri 02:00"
        },
        {
          "id": "e-05",
          "pinId": "d03-p23",
          "contextLabel": "Plan · Link Final pages",
          "fromNodeId": "n-b3",
          "toNodeId": "n-c3",
          "label": "Final pages",
          "protocol": "Encrypted"
        },
        {
          "id": "e-06",
          "pinId": "d03-p24",
          "contextLabel": "Plan · Link Photographed",
          "fromNodeId": "n-a4",
          "toNodeId": "n-b4",
          "label": "Photographed",
          "protocol": "Two sides"
        },
        {
          "id": "e-07",
          "pinId": "d03-p25",
          "contextLabel": "Plan · Link For reading",
          "fromNodeId": "n-b4",
          "toNodeId": "n-c4",
          "label": "For reading",
          "protocol": "Internet"
        },
        {
          "id": "e-08",
          "pinId": "d03-p26",
          "contextLabel": "Plan · Link Pictures",
          "fromNodeId": "n-b5",
          "toNodeId": "n-c5",
          "label": "Pictures",
          "protocol": "Internet"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p27",
          "contextLabel": "Plan · Note on pages",
          "text": "The Page-maker takes its text from the editing desk. It does not wait for anybody."
        },
        {
          "pinId": "d03-p28",
          "contextLabel": "Plan · Note on pictures",
          "text": "The Open Drawer shows whatever is in the picture store."
        },
        {
          "pinId": "d03-p29",
          "contextLabel": "Plan · Note on addresses",
          "text": "The card index is not joined to anything."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "policy",
      "code": "RULE-04",
      "title": "Rules of the Long Room",
      "subtitle": "For editors, readers and anybody holding a pencil",
      "categoryLabel": "HOUSE RULES",
      "date": "06 Jan 2025",
      "author": "Barnaby Ellercott",
      "docControl": {
        "versionPin": {
          "pinId": "d04-p01",
          "contextLabel": "Rules · Edition",
          "text": "Eleventh edition, 6 January 2025"
        },
        "ownerPin": {
          "pinId": "d04-p02",
          "contextLabel": "Rules · Keeper",
          "text": "The chief editor"
        },
        "reviewCyclePin": {
          "pinId": "d04-p03",
          "contextLabel": "Rules · Review",
          "text": "When somebody breaks one in a new way"
        },
        "classificationPin": {
          "pinId": "d04-p04",
          "contextLabel": "Rules · Who may read it",
          "text": "On the wall, between the clock and the kettle"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Slips",
          "clauses": [
            {
              "pinId": "d04-p05",
              "contextLabel": "Rules · One word",
              "text": "A slip carries one word, one sentence that uses it, the date, the book, the page and the reader’s initials."
            },
            {
              "pinId": "d04-p06",
              "contextLabel": "Rules · String",
              "text": "Every slip has a hole punched through its top left corner. Slips are kept on string, fifty to a string and ten strings to a box."
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "Rules · Boxes",
              "text": "The slips in a full box weigh two kilos. Carry four boxes at a time and no more."
            },
            {
              "pinId": "d04-p08",
              "contextLabel": "Rules · Paper",
              "text": "We have never minded what a slip is written on."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Quotations",
          "clauses": [
            {
              "pinId": "d04-p09",
              "contextLabel": "Rules · As written",
              "text": "A quotation is printed as it was written, with its own spelling, its own measures and its own mistakes."
            },
            {
              "pinId": "d04-p10",
              "contextLabel": "Rules · Its own word",
              "text": "Every quotation must contain the word that it is quoted for."
            },
            {
              "pinId": "d04-p11",
              "contextLabel": "Rules · One reader",
              "text": "An entry that rests on one reader is looked at twice before it is passed."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Entries",
          "clauses": [
            {
              "pinId": "d04-p12",
              "contextLabel": "Rules · Order",
              "text": "Words run letter by letter. Spaces and hyphens count for nothing."
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "Rules · Trade names",
              "text": "A trade name that people use for any maker’s goods is an ordinary word, and we enter it as one. Look for the small first letter."
            },
            {
              "pinId": "d04-p14",
              "contextLabel": "Rules · Passed",
              "text": "An entry is passed when the chief editor writes it in his ledger. Nobody alters it after that without telling him."
            },
            {
              "pinId": "d04-p15",
              "contextLabel": "Rules · Put away",
              "text": "Open an entry, do your work and put it away."
            }
          ]
        },
        {
          "number": "4",
          "heading": "The house",
          "clauses": [
            {
              "pinId": "d04-p16",
              "contextLabel": "Rules · Privilege",
              "text": "The chief editor has one privilege. It is not written down here."
            },
            {
              "pinId": "d04-p17",
              "contextLabel": "Rules · Biscuits",
              "text": "No biscuits within a yard of a slip."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-05",
      "kind": "register",
      "code": "PROOF-05",
      "title": "Proof Sheets, Volume 14",
      "subtitle": "Eleven cuttings from the latest pages",
      "categoryLabel": "PAGE PROOFS",
      "date": "05 Nov 2027",
      "author": "Headword Page-maker",
      "headerNotePin": {
        "pinId": "d05-p01",
        "contextLabel": "Proof · Heading",
        "text": "Pages made on Friday 5 November 2027 at 02:00. 1,024 pages, counting the front matter. The two words at the top of a page are the first and last entries on it. Entries run on without gaps, in two columns."
      },
      "columns": [
        "Page",
        "Entry",
        "Origin",
        "Quotations"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d05-p02",
              "contextLabel": "Proof · Row 01, Page",
              "text": "41 · WALTZ – WAMPUM"
            },
            {
              "pinId": "d05-p03",
              "contextLabel": "Proof · Row 01, Entry",
              "text": "WAM, verb. To treat roughly."
            },
            {
              "pinId": "d05-p04",
              "contextLabel": "Proof · Row 01, Origin",
              "text": "Origin unknown."
            },
            {
              "pinId": "d05-p05",
              "contextLabel": "Proof · Row 01, Quotations",
              "text": "1871 The keeper wamed him twice that winter. (Keeper’s Year, 9)"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d05-p06",
              "contextLabel": "Proof · Row 02, Page",
              "text": "118 · WAYFARER – WE"
            },
            {
              "pinId": "d05-p07",
              "contextLabel": "Proof · Row 02, Entry",
              "text": "WAYWORN, adj. Tired by travelling."
            },
            {
              "pinId": "d05-p08",
              "contextLabel": "Proof · Row 02, Origin",
              "text": "WAY + WORN."
            },
            {
              "pinId": "d05-p09",
              "contextLabel": "Proof · Row 02, Quotations",
              "text": "1809 A wayworn man and his wayworn dog. (Tolls and Gates, 60)"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d05-p10",
              "contextLabel": "Proof · Row 03, Page",
              "text": "118 · WAYFARER – WE"
            },
            {
              "pinId": "d05-p11",
              "contextLabel": "Proof · Row 03, Entry",
              "text": "WE, pronoun. The speaker and at least one other."
            },
            {
              "pinId": "d05-p12",
              "contextLabel": "Proof · Row 03, Origin",
              "text": "OE wē."
            },
            {
              "pinId": "d05-p13",
              "contextLabel": "Proof · Row 03, Quotations",
              "text": "1722 We are three, and two of us are honest. (Harbour Trial, 14) This entry comes next after WAYWORN and runs on to page 119."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d05-p14",
              "contextLabel": "Proof · Row 04, Page",
              "text": "742 · WIZARDRY – WOAD"
            },
            {
              "pinId": "d05-p15",
              "contextLabel": "Proof · Row 04, Entry",
              "text": "WOAD, noun. A plant that gives a blue dye. /wəʊd/"
            },
            {
              "pinId": "d05-p16",
              "contextLabel": "Proof · Row 04, Origin",
              "text": "OE wād."
            },
            {
              "pinId": "d05-p17",
              "contextLabel": "Proof · Row 04, Quotations",
              "text": "1602 Her hands were blue to the wrist with woad. (Dyer’s Wife, 3)"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d05-p18",
              "contextLabel": "Proof · Row 05, Page",
              "text": "769 · WOOD – WOODBINE"
            },
            {
              "pinId": "d05-p19",
              "contextLabel": "Proof · Row 05, Entry",
              "text": "WOOD, adj. Mad; out of one’s mind. /wʊd/"
            },
            {
              "pinId": "d05-p20",
              "contextLabel": "Proof · Row 05, Origin",
              "text": "OE wōd. Not related to WOOD, noun."
            },
            {
              "pinId": "d05-p21",
              "contextLabel": "Proof · Row 05, Quotations",
              "text": "1540 The bull ran wood through the market. (Town Book, 112)"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d05-p22",
              "contextLabel": "Proof · Row 06, Page",
              "text": "921 · YAM – YAP"
            },
            {
              "pinId": "d05-p23",
              "contextLabel": "Proof · Row 06, Entry",
              "text": "YAM-BEAM, noun. A part of a loom."
            },
            {
              "pinId": "d05-p24",
              "contextLabel": "Proof · Row 06, Origin",
              "text": "Perhaps from YAM, noun, for its shape."
            },
            {
              "pinId": "d05-p25",
              "contextLabel": "Proof · Row 06, Quotations",
              "text": "1884 Sarah sat behind the yam beam until the hooter went. (Loom and Hearth, 41)"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d05-p26",
              "contextLabel": "Proof · Row 07, Page",
              "text": "924 · YARD – YARN"
            },
            {
              "pinId": "d05-p27",
              "contextLabel": "Proof · Row 07, Entry",
              "text": "YARD, noun. A measure of three feet, or 0.9144 metre."
            },
            {
              "pinId": "d05-p28",
              "contextLabel": "Proof · Row 07, Origin",
              "text": "OE gierd, a stick."
            },
            {
              "pinId": "d05-p29",
              "contextLabel": "Proof · Row 07, Quotations",
              "text": "One of seven. The cutting stops short of the year. She bought 11.89 metres of blue ribbon and was cheated in two of them. (Pedlar’s Daughter, 22)"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d05-p30",
              "contextLabel": "Proof · Row 08, Page",
              "text": "941 · YEAST – YELL"
            },
            {
              "pinId": "d05-p31",
              "contextLabel": "Proof · Row 08, Entry",
              "text": "YEDDOCK, noun. The lean of a hedge that has had the wind on one side all its life."
            },
            {
              "pinId": "d05-p32",
              "contextLabel": "Proof · Row 08, Origin",
              "text": "Obscure. See Dr Rakestraw’s note in the front matter, two pages."
            },
            {
              "pinId": "d05-p33",
              "contextLabel": "Proof · Row 08, Quotations",
              "text": "No quotation."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d05-p34",
              "contextLabel": "Proof · Row 09, Page",
              "text": "948 · YEOMAN – YESTERNIGHT"
            },
            {
              "pinId": "d05-p35",
              "contextLabel": "Proof · Row 09, Entry",
              "text": "In order: YEOMAN, YEOMANRY, YERK, YES, YESTEREVE, YESTERNIGHT."
            },
            {
              "pinId": "d05-p36",
              "contextLabel": "Proof · Row 09, Origin",
              "text": "–"
            },
            {
              "pinId": "d05-p37",
              "contextLabel": "Proof · Row 09, Quotations",
              "text": "1911 Yesternight the river was in the kitchen. (Flood Letters, 7)"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d05-p38",
              "contextLabel": "Proof · Row 10, Page",
              "text": "1,019 · ZITHER – ZODIAC"
            },
            {
              "pinId": "d05-p39",
              "contextLabel": "Proof · Row 10, Entry",
              "text": "ZIZZET, noun. A proprietary name for a make of hand-whisk."
            },
            {
              "pinId": "d05-p40",
              "contextLabel": "Proof · Row 10, Origin",
              "text": "An invented name, 1954."
            },
            {
              "pinId": "d05-p41",
              "contextLabel": "Proof · Row 10, Quotations",
              "text": "Both quotations: 1955 The Zizzet hand-whisk, 4s. 11d. (advertisement) 1966 A genuine Zizzet will last you a lifetime. (Home Hints, 30)"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d05-p42",
              "contextLabel": "Proof · Row 11, Page",
              "text": "1,024 · ZOOLOGY – ZYTHUM"
            },
            {
              "pinId": "d05-p43",
              "contextLabel": "Proof · Row 11, Entry",
              "text": "ZYTHUM, noun. A beer made in ancient Egypt."
            },
            {
              "pinId": "d05-p44",
              "contextLabel": "Proof · Row 11, Origin",
              "text": "Latin, from Greek."
            },
            {
              "pinId": "d05-p45",
              "contextLabel": "Proof · Row 11, Quotations",
              "text": "1790 He praised the zythum and was ill by evening. (Nile Journal, 88) This is the last line of the second column."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-06",
      "kind": "email",
      "code": "CLUB-06",
      "title": "The Slip Case, Number 188",
      "subtitle": "The volunteer readers’ newsletter, October 2027",
      "categoryLabel": "READERS’ NEWSLETTER",
      "date": "15 Oct 2027",
      "author": "Kwame Addlestrop, for the readers",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Kwame Addlestrop, the Long Room",
          "to": "All readers",
          "sentAt": "15 October 2027",
          "subject": "What we need, and what we do not",
          "headerPin": {
            "pinId": "d06-p01",
            "contextLabel": "Newsletter · Kwame, heading",
            "text": "From Kwame Addlestrop, the Long Room, 15 October 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Newsletter · Kwame, last call",
              "text": "Please send no more words before ZITHER. We have them. Mr Thackwray’s fourteenth slip for ZIP was read with respect."
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Newsletter · Kwame, drawer",
              "text": "The Open Drawer has had 9,000 visitors since it opened on 1 June last year. Any slip from W to Z can be looked at by anybody, with no password. There is a button marked TURN. Several of you have found your own slips and one of you has found an aunt’s."
            },
            {
              "pinId": "d06-p04",
              "contextLabel": "Newsletter · Kwame, quiz",
              "text": "For the lunch quiz: what do we call an Old English w?f today? I took the word from the Friday disk, to save troubling the editors. Two of you have asked what the question mark is for. So have I."
            },
            {
              "pinId": "d06-p05",
              "contextLabel": "Newsletter · Kwame, lunch",
              "text": "The readers’ lunch is on Saturday 4 December in the Long Room. The soup will be leek."
            }
          ]
        },
        {
          "messageId": "m-02",
          "from": "Winifred Tranmoor, Kidderminster",
          "to": "The Slip Case",
          "sentAt": "2 October 2027",
          "subject": "What I wrote on",
          "headerPin": {
            "pinId": "d06-p06",
            "contextLabel": "Newsletter · Winifred, heading",
            "text": "From Winifred Tranmoor, Kidderminster, 2 October 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p07",
              "contextLabel": "Newsletter · Winifred, paper",
              "text": "The young man asks what we used for paper. I have used sugar bags, carpet labels and the insides of chocolate boxes. My best was in 1974, when card was dear. A place in Stourport was changing its filing and the girl on the desk let me have two sacks of old cards. They had only been written on the one side. I cut them in four and they did me until 1979."
            },
            {
              "pinId": "d06-p08",
              "contextLabel": "Newsletter · Winifred, count",
              "text": "I have sent 61,204 slips since 1961. I was at Harkaway Mill then. My great-nephew Joss has gone to work for the computer people at Reading, so it is all in the family."
            }
          ]
        },
        {
          "messageId": "m-03",
          "from": "Rolf Thackwray, Weston-super-Mare",
          "to": "The Slip Case",
          "sentAt": "6 October 2027",
          "subject": "A small mystery",
          "headerPin": {
            "pinId": "d06-p09",
            "contextLabel": "Newsletter · Rolf, heading",
            "text": "From Rolf Thackwray, Weston-super-Mare, 6 October 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p10",
              "contextLabel": "Newsletter · Rolf, car park",
              "text": "I have been meaning to write since August of last year. I was paying for the car park by telephone, and before it would take my £3.40 it asked me to prove that I was a person. I was to type the word in the box. The word was WHERRET. I had not met it for forty years. I typed it. It believed me."
            },
            {
              "pinId": "d06-p11",
              "contextLabel": "Newsletter · Rolf, ZIP",
              "text": "I stand by all fourteen."
            }
          ]
        },
        {
          "messageId": "m-04",
          "from": "Barnaby Ellercott, the Long Room",
          "to": "The Slip Case",
          "sentAt": "11 October 2027",
          "subject": "Nora",
          "headerPin": {
            "pinId": "d06-p12",
            "contextLabel": "Newsletter · Barnaby, heading",
            "text": "From Barnaby Ellercott, the Long Room, 11 October 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p13",
              "contextLabel": "Newsletter · Barnaby, Nora",
              "text": "It will be eight years on the third of November. Some of you had letters from her. She came to us in 1988 to do a fortnight’s filing. The entry for YESTERDAY was hers from beginning to end, twelve slips in her own hand and a definition of nine words. I have not altered it, and I do not think that it could be better done."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "email",
      "code": "POST-07",
      "title": "Letters to the Chair",
      "subtitle": "First week of November",
      "categoryLabel": "CHAIR’S POST",
      "date": "05 Nov 2027",
      "author": "Marguerite Osgodby",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Pasmore Quillet, trade mark attorneys, Bristol",
          "to": "Marguerite Osgodby",
          "sentAt": "1 November 2027",
          "subject": "ZIZZET",
          "headerPin": {
            "pinId": "d07-p01",
            "contextLabel": "Post · Attorneys, heading",
            "text": "From Pasmore Quillet, trade mark attorneys, Bristol, 1 November 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p02",
              "contextLabel": "Post · Attorneys, request",
              "text": "We act for Brindlewick Kitchen Ltd, which makes whisks. In April Dr Ellercott was kind enough to tell us how your entry for ZIZZET would read, and our client was very glad of it. There is a hearing on 18 January. We should like to put the printed page before it. May we have a copy as soon as there is one?"
            }
          ]
        },
        {
          "messageId": "m-02",
          "from": "Edwin Slatterby, Durham",
          "to": "Marguerite Osgodby",
          "sentAt": "2 November 2027",
          "subject": "Words that nobody else has heard",
          "headerPin": {
            "pinId": "d07-p03",
            "contextLabel": "Post · Slatterby, heading",
            "text": "From Edwin Slatterby, Durham, 2 November 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p04",
              "contextLabel": "Post · Slatterby, accusation",
              "text": "I review dictionaries. In your proofs for W I find WAM, and in Y there is YAM-BEAM. I have looked for both since the spring. Each rests on one reader, and it is the same reader. Miss Tranmoor of Kidderminster is said to have sent you 61,000 slips. I ask whether some of them were written on evenings when she had run out of books."
            }
          ]
        },
        {
          "messageId": "m-03",
          "from": "Winifred Tranmoor, Kidderminster",
          "to": "Marguerite Osgodby",
          "sentAt": "3 November 2027",
          "subject": "My slip",
          "headerPin": {
            "pinId": "d07-p05",
            "contextLabel": "Post · Tranmoor, heading",
            "text": "From Winifred Tranmoor, Kidderminster, 3 November 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p06",
              "contextLabel": "Post · Tranmoor, slip",
              "text": "I asked for my WHITTLE slip back to show the Tuesday club. It came quickly and it is my writing, but it is not how I remember it. It used to smell of carbolic. I am eighty-four and I may be wrong."
            },
            {
              "pinId": "d07-p07",
              "contextLabel": "Post · Tranmoor, Joss",
              "text": "If you see Joss, tell him that he owes me a telephone call."
            }
          ]
        },
        {
          "messageId": "m-04",
          "from": "Kwame Addlestrop, the Long Room",
          "to": "Marguerite Osgodby",
          "sentAt": "4 November 2027",
          "subject": "Two things I would rather not write",
          "headerPin": {
            "pinId": "d07-p08",
            "contextLabel": "Post · Addlestrop, heading",
            "text": "From Kwame Addlestrop, the Long Room, 4 November 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p09",
              "contextLabel": "Post · Addlestrop, YEDDOCK",
              "text": "YEDDOCK has no slip. Dr Ellercott put it in on 26 October, near midnight, and passed it the next morning. I queried it. He wrote “Leave it” and went to make tea."
            },
            {
              "pinId": "d07-p10",
              "contextLabel": "Post · Addlestrop, Reading",
              "text": "Dr Rakestraw has been to Reading three times since September to see Miss Finchcombe. She told us that it was the dentist. I do not know what it means and it may not mean anything."
            }
          ]
        },
        {
          "messageId": "m-05",
          "from": "Bronagh Tullivar, Tullivar & Sons, Yeovil",
          "to": "Marguerite Osgodby",
          "sentAt": "5 November 2027",
          "subject": "This week’s sheets",
          "headerPin": {
            "pinId": "d07-p11",
            "contextLabel": "Post · Tullivar, heading",
            "text": "From Bronagh Tullivar, Tullivar & Sons, Yeovil, 5 November 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p12",
              "contextLabel": "Post · Tullivar, WAYZGOOSE",
              "text": "A printer opens any dictionary at WAYZGOOSE. It is our outing. Last week it was at the foot of page 118 and I showed it to the whole shop. In this week’s sheets I cannot find it. Has somebody thought better of it?"
            },
            {
              "pinId": "d07-p13",
              "contextLabel": "Post · Tullivar, time",
              "text": "Files by 17:00 on Friday, please. I am not being difficult. There is something else on the press after you."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-08",
      "kind": "orgchart",
      "code": "WHO-08",
      "title": "Who Is Who",
      "subtitle": "The Long Room and Quirebank",
      "categoryLabel": "PEOPLE",
      "date": "08 Nov 2027",
      "author": "Marguerite Osgodby",
      "entityHeaderPin": {
        "pinId": "d08-p01",
        "contextLabel": "Who · Heading",
        "text": "Two organisations, one printer and one volunteer out of 1,340."
      },
      "nodes": [
        {
          "id": "n-01",
          "pinId": "d08-p02",
          "contextLabel": "Who · Marguerite Osgodby",
          "roleTitle": "Chair of the Trustees",
          "holderName": "Marguerite Osgodby",
          "department": "Ropewalk Trust, Wells",
          "meta": "Since 2017. Accountant",
          "tier": 0
        },
        {
          "id": "n-02",
          "pinId": "d08-p03",
          "contextLabel": "Who · Barnaby Ellercott",
          "roleTitle": "Chief Editor",
          "holderName": "Barnaby Ellercott",
          "department": "Ropewalk Trust, Wells",
          "meta": "Since 1989. Passes every entry",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-03",
          "pinId": "d08-p04",
          "contextLabel": "Who · Sunniva Rakestraw",
          "roleTitle": "Etymologist",
          "holderName": "Sunniva Rakestraw",
          "department": "Ropewalk Trust, Wells",
          "meta": "Since 2004. Where words come from",
          "parentId": "n-02",
          "tier": 2
        },
        {
          "id": "n-04",
          "pinId": "d08-p05",
          "contextLabel": "Who · Kwame Addlestrop",
          "roleTitle": "Proofreader",
          "holderName": "Kwame Addlestrop",
          "department": "Ropewalk Trust, Wells",
          "meta": "Since 2022. Also keeps the slip-room book and the newsletter",
          "parentId": "n-02",
          "tier": 2
        },
        {
          "id": "n-05",
          "pinId": "d08-p06",
          "contextLabel": "Who · Winifred Tranmoor",
          "roleTitle": "Volunteer Reader",
          "holderName": "Winifred Tranmoor",
          "department": "Kidderminster",
          "meta": "Since 1961. Carpet weaver, retired",
          "parentId": "n-02",
          "tier": 2
        },
        {
          "id": "n-06",
          "pinId": "d08-p07",
          "contextLabel": "Who · Bronagh Tullivar",
          "roleTitle": "Printer",
          "holderName": "Bronagh Tullivar",
          "department": "Tullivar & Sons, Yeovil",
          "meta": "Third Tullivar to print the dictionary",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-07",
          "pinId": "d08-p08",
          "contextLabel": "Who · Magnus Sellick",
          "roleTitle": "Managing Director",
          "holderName": "Magnus Sellick",
          "department": "Quirebank, Reading",
          "meta": "Started the firm in 2018",
          "tier": 0
        },
        {
          "id": "n-08",
          "pinId": "d08-p09",
          "contextLabel": "Who · Dorothea Finchcombe",
          "roleTitle": "Account Lead",
          "holderName": "Dorothea Finchcombe",
          "department": "Quirebank, Reading",
          "meta": "Since 2020. Sub-editor in the Long Room, 2003 to 2019",
          "parentId": "n-07",
          "tier": 1
        },
        {
          "id": "n-09",
          "pinId": "d08-p10",
          "contextLabel": "Who · Joss Penderell",
          "roleTitle": "Engineer",
          "holderName": "Joss Penderell",
          "department": "Quirebank, Reading",
          "meta": "Since 2024. Great-nephew of Miss Tranmoor",
          "parentId": "n-07",
          "tier": 1
        },
        {
          "id": "n-10",
          "pinId": "d08-p11",
          "contextLabel": "Who · Two desks",
          "roleTitle": "Reading Room",
          "holderName": "Two desks",
          "department": "Quirebank, Reading",
          "meta": "The two readers left in March 2026. Both posts advertised",
          "parentId": "n-08",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d08-p12",
          "contextLabel": "Who · Note on ownership",
          "text": "Stövenegg Haushalt AG of Winterthur bought 80 per cent of Quirebank in January 2027. Before that it belonged to Mr Sellick and his brother."
        },
        {
          "pinId": "d08-p13",
          "contextLabel": "Who · Note on Nora",
          "text": "Nora Ellercott and Dorothea Finchcombe shared a desk for sixteen years. Nora died on 3 November 2019. Dorothea’s post ended on the 29th."
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "register",
      "code": "PRESS-09",
      "title": "Press Sheet, Volume 14",
      "subtitle": "What is booked, bought and cut",
      "categoryLabel": "PRINTER’S SCHEDULE",
      "date": "05 Nov 2027",
      "author": "Bronagh Tullivar",
      "headerNotePin": {
        "pinId": "d09-p01",
        "contextLabel": "Press · Heading",
        "text": "Tullivar & Sons, Yeovil. Everything on this sheet is paid for."
      },
      "columns": [
        "Item",
        "Figure",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d09-p02",
              "contextLabel": "Press · Row 01, Item",
              "text": "Pages"
            },
            {
              "pinId": "d09-p03",
              "contextLabel": "Press · Row 01, Figure",
              "text": "1,024"
            },
            {
              "pinId": "d09-p04",
              "contextLabel": "Press · Row 01, Remarks",
              "text": "Front matter counted"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d09-p05",
              "contextLabel": "Press · Row 02, Item",
              "text": "Sections"
            },
            {
              "pinId": "d09-p06",
              "contextLabel": "Press · Row 02, Figure",
              "text": "32"
            },
            {
              "pinId": "d09-p07",
              "contextLabel": "Press · Row 02, Remarks",
              "text": "Of 32 pages each. One section is one sheet, printed both sides and folded. We sew thirty-twos and nothing smaller. Volume 6 had a loose leaf put in and it has fallen out of every copy"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d09-p08",
              "contextLabel": "Press · Row 03, Item",
              "text": "Copies"
            },
            {
              "pinId": "d09-p09",
              "contextLabel": "Press · Row 03, Figure",
              "text": "1,500"
            },
            {
              "pinId": "d09-p10",
              "contextLabel": "Press · Row 03, Remarks",
              "text": "Same as Volume 13"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d09-p11",
              "contextLabel": "Press · Row 04, Item",
              "text": "Sheets needed"
            },
            {
              "pinId": "d09-p12",
              "contextLabel": "Press · Row 04, Figure",
              "text": "48,000"
            },
            {
              "pinId": "d09-p13",
              "contextLabel": "Press · Row 04, Remarks",
              "text": "32 for each copy"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d09-p14",
              "contextLabel": "Press · Row 05, Item",
              "text": "Sheets in store"
            },
            {
              "pinId": "d09-p15",
              "contextLabel": "Press · Row 05, Figure",
              "text": "49,200"
            },
            {
              "pinId": "d09-p16",
              "contextLabel": "Press · Row 05, Remarks",
              "text": "The extra 1,200 are for spoils and I shall use them all"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d09-p17",
              "contextLabel": "Press · Row 06, Item",
              "text": "Paper"
            },
            {
              "pinId": "d09-p18",
              "contextLabel": "Press · Row 06, Figure",
              "text": "Cream, 70 gsm"
            },
            {
              "pinId": "d09-p19",
              "contextLabel": "Press · Row 06, Remarks",
              "text": "Made in 2025 to match the other thirteen. The mill shut in March"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d09-p20",
              "contextLabel": "Press · Row 07, Item",
              "text": "Cases"
            },
            {
              "pinId": "d09-p21",
              "contextLabel": "Press · Row 07, Figure",
              "text": "1,500"
            },
            {
              "pinId": "d09-p22",
              "contextLabel": "Press · Row 07, Remarks",
              "text": "Cut and blocked in gold"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d09-p23",
              "contextLabel": "Press · Row 08, Item",
              "text": "Files due"
            },
            {
              "pinId": "d09-p24",
              "contextLabel": "Press · Row 08, Figure",
              "text": "Fri 12 Nov, 17:00"
            },
            {
              "pinId": "d09-p25",
              "contextLabel": "Press · Row 08, Remarks",
              "text": "Plates on Saturday"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d09-p26",
              "contextLabel": "Press · Row 09, Item",
              "text": "On the press"
            },
            {
              "pinId": "d09-p27",
              "contextLabel": "Press · Row 09, Figure",
              "text": "Mon 15 Nov"
            },
            {
              "pinId": "d09-p28",
              "contextLabel": "Press · Row 09, Remarks",
              "text": "One week"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d09-p29",
              "contextLabel": "Press · Row 10, Item",
              "text": "After that"
            },
            {
              "pinId": "d09-p30",
              "contextLabel": "Press · Row 10, Figure",
              "text": "Mon 22 Nov"
            },
            {
              "pinId": "d09-p31",
              "contextLabel": "Press · Row 10, Remarks",
              "text": "Seed catalogues until the end of January"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-10",
      "kind": "certificate",
      "code": "CERT-10",
      "title": "Certificate of Safe Keeping",
      "subtitle": "Slips of the Ropewalk Dictionary, W to Z",
      "categoryLabel": "CERTIFICATE",
      "date": "01 Nov 2027",
      "author": "Quirebank Ltd",
      "issuerName": "Quirebank Ltd",
      "standardTitle": "Safe keeping of original material",
      "certificateNumberPin": {
        "pinId": "d10-p01",
        "contextLabel": "Certificate · Number",
        "text": "QB-SK-0620"
      },
      "registeredEntityPin": {
        "pinId": "d10-p02",
        "contextLabel": "Certificate · Parties",
        "text": "Quirebank Ltd, for the Ropewalk Trust"
      },
      "scopeStatementPin": {
        "pinId": "d10-p03",
        "contextLabel": "Certificate · What is kept",
        "text": "620 boxes of slips, W to Z, about 310,000 slips, received in Reading between 2 and 13 February 2026. All of them are in our care."
      },
      "coveredLocationsPin": {
        "pinId": "d10-p04",
        "contextLabel": "Certificate · Where",
        "text": "Unit 4, Reading. Dry, locked and free of mice."
      },
      "validityDatesPin": {
        "pinId": "d10-p05",
        "contextLabel": "Certificate · Until",
        "text": "From the date of receipt until the contract ends."
      },
      "accreditationNotePin": {
        "pinId": "d10-p06",
        "contextLabel": "Certificate · Calling back",
        "text": "Any slip can be called back to Wells in two working days. We have sent every one that was asked for."
      },
      "signatory": "Dorothea Finchcombe, account lead"
    },
    {
      "id": "doc-11",
      "kind": "policy",
      "code": "CON-11",
      "title": "Headword Contract: Draft for Signature",
      "subtitle": "The clauses that touch slips and text",
      "categoryLabel": "DRAFT CONTRACT",
      "date": "25 Oct 2027",
      "author": "Quirebank Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d11-p01",
          "contextLabel": "Contract · Edition",
          "text": "Draft 6, for signature on 12 November 2027"
        },
        "ownerPin": {
          "pinId": "d11-p02",
          "contextLabel": "Contract · Keeper",
          "text": "The Ropewalk Trust and Quirebank Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d11-p03",
          "contextLabel": "Contract · Review",
          "text": "Five years from signature, £118,000 in all"
        },
        "classificationPin": {
          "pinId": "d11-p04",
          "contextLabel": "Contract · Who may read it",
          "text": "Confidential to the parties"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Slips",
          "clauses": [
            {
              "pinId": "d11-p05",
              "contextLabel": "Contract · Pictures",
              "text": "Each slip is photographed on both sides. The pictures go into the picture store on the day that they are taken."
            },
            {
              "pinId": "d11-p06",
              "contextLabel": "Contract · Form",
              "text": "Quirebank keeps the slips dry, locked and in order for as long as the contract runs."
            },
            {
              "pinId": "d11-p07",
              "contextLabel": "Contract · Drawer",
              "text": "Quirebank may show the pictures to the public without charge."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Reading",
          "clauses": [
            {
              "pinId": "d11-p08",
              "contextLabel": "Contract · Readings",
              "text": "Each slip is read twice, by readers whom Quirebank chooses."
            },
            {
              "pinId": "d11-p09",
              "contextLabel": "Contract · Partners",
              "text": "The Trust may ask at any time who they are."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Text",
          "clauses": [
            {
              "pinId": "d11-p10",
              "contextLabel": "Contract · Whose",
              "text": "The text belongs to the Trust and always will."
            },
            {
              "pinId": "d11-p11",
              "contextLabel": "Contract · House style",
              "text": "Quirebank may tidy definitions for house style. Everything else is for the editors."
            },
            {
              "pinId": "d11-p12",
              "contextLabel": "Contract · Afterwards",
              "text": "Once a volume is printed, its text stays in Headword."
            }
          ]
        },
        {
          "number": "4",
          "heading": "Leaving",
          "clauses": [
            {
              "pinId": "d11-p13",
              "contextLabel": "Contract · Notice",
              "text": "Either side may leave with 90 days’ notice."
            },
            {
              "pinId": "d11-p14",
              "contextLabel": "Contract · Copy",
              "text": "The latest Friday copy is what the Trust takes with it."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "log",
      "code": "HIST-12",
      "title": "History of Six Entries",
      "subtitle": "Every change, oldest first",
      "categoryLabel": "CHANGE HISTORY",
      "date": "08 Nov 2027",
      "author": "Headword editing desk",
      "systemName": "Headword editing desk, 10.22.4.10",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "contextLabel": "History · Range",
        "text": "19 January 2026 to 8 November 2027. ZIZZET, YARD, YEDDOCK, YESTERDAY, WAM and YAM-BEAM, and anything done to the whole volume."
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "History · Line 01",
          "timestamp": "19 Jan 2026 10:00",
          "actor": "J. Penderell",
          "sourceIp": "10.22.4.9",
          "action": "Loaded",
          "target": "YARD, YESTERDAY, ZIZZET",
          "outcome": "DONE",
          "detail": "From the Long Room’s old files. YESTERDAY last changed by N. Ellercott, 18 Oct 2019"
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "History · Line 02",
          "timestamp": "30 May 2026 17:20",
          "actor": "Reading record",
          "sourceIp": "10.22.4.20",
          "action": "New entry",
          "target": "WAM",
          "outcome": "DONE",
          "detail": "One slip, W.T."
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "History · Line 03",
          "timestamp": "06 Jun 2026 11:05",
          "actor": "Reading record",
          "sourceIp": "10.22.4.20",
          "action": "New entry",
          "target": "YAM-BEAM",
          "outcome": "DONE",
          "detail": "One slip, W.T."
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "History · Line 04",
          "timestamp": "09 Feb 2027 15:32",
          "actor": "B. Ellercott",
          "sourceIp": "10.40.1.11",
          "action": "Entry",
          "target": "WAM",
          "outcome": "PASSED",
          "detail": "–"
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "History · Line 05",
          "timestamp": "16 Feb 2027 11:48",
          "actor": "B. Ellercott",
          "sourceIp": "10.40.1.11",
          "action": "Entry",
          "target": "YAM-BEAM",
          "outcome": "PASSED",
          "detail": "–"
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "History · Line 06",
          "timestamp": "11 Mar 2027 11:20",
          "actor": "B. Ellercott",
          "sourceIp": "10.40.1.11",
          "action": "Entry",
          "target": "ZIZZET",
          "outcome": "PASSED",
          "detail": "Five quotations"
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "History · Line 07",
          "timestamp": "12 Mar 2027 16:10",
          "actor": "B. Ellercott",
          "sourceIp": "10.40.1.11",
          "action": "Entry",
          "target": "YARD",
          "outcome": "PASSED",
          "detail": "Seven quotations"
        },
        {
          "pinId": "d12-p09",
          "contextLabel": "History · Line 08",
          "timestamp": "14 May 2027 21:00",
          "actor": "J. Penderell",
          "sourceIp": "10.22.4.9",
          "action": "House-style tidy",
          "target": "Whole volume",
          "outcome": "STARTED",
          "detail": "Rule: measurements to metric"
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "History · Line 09",
          "timestamp": "14 May 2027 21:06",
          "actor": "House-style tidy",
          "sourceIp": "10.22.4.10",
          "action": "Line 9",
          "target": "YARD",
          "outcome": "CHANGED",
          "detail": "Rule: measurements to metric"
        },
        {
          "pinId": "d12-p11",
          "contextLabel": "History · Line 10",
          "timestamp": "14 May 2027 21:19",
          "actor": "House-style tidy",
          "sourceIp": "10.22.4.10",
          "action": "Whole volume",
          "target": "Whole volume",
          "outcome": "FINISHED",
          "detail": "1,914 lines changed"
        },
        {
          "pinId": "d12-p12",
          "contextLabel": "History · Line 11",
          "timestamp": "03 Jun 2027 16:48",
          "actor": "D. Finchcombe",
          "sourceIp": "10.22.4.17",
          "action": "Definition",
          "target": "ZIZZET",
          "outcome": "CHANGED",
          "detail": "Reason given: house style"
        },
        {
          "pinId": "d12-p13",
          "contextLabel": "History · Line 12",
          "timestamp": "03 Jun 2027 16:51",
          "actor": "D. Finchcombe",
          "sourceIp": "10.22.4.17",
          "action": "Quotations 2, 4 and 5",
          "target": "ZIZZET",
          "outcome": "NOT TO PRINT",
          "detail": "Reason given: space"
        },
        {
          "pinId": "d12-p14",
          "contextLabel": "History · Line 13",
          "timestamp": "14 Jun 2027 10:05",
          "actor": "B. Ellercott",
          "sourceIp": "10.40.1.11",
          "action": "Entry",
          "target": "YESTERDAY",
          "outcome": "PASSED",
          "detail": "Twelve quotations"
        },
        {
          "pinId": "d12-p15",
          "contextLabel": "History · Line 14",
          "timestamp": "26 Oct 2027 23:12",
          "actor": "B. Ellercott",
          "sourceIp": "10.40.9.2",
          "action": "New entry",
          "target": "YEDDOCK",
          "outcome": "SAVED",
          "detail": "No slip attached"
        },
        {
          "pinId": "d12-p16",
          "contextLabel": "History · Line 15",
          "timestamp": "27 Oct 2027 08:30",
          "actor": "B. Ellercott",
          "sourceIp": "10.40.1.11",
          "action": "Entry",
          "target": "YEDDOCK",
          "outcome": "PASSED",
          "detail": "–"
        },
        {
          "pinId": "d12-p17",
          "contextLabel": "History · Line 16",
          "timestamp": "28 Oct 2027 14:44",
          "actor": "S. Rakestraw",
          "sourceIp": "10.40.1.12",
          "action": "Note, front matter",
          "target": "YEDDOCK",
          "outcome": "SAVED",
          "detail": "Two pages"
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "log",
      "code": "SCREEN-13",
      "title": "Screen Record",
      "subtitle": "Two Thursday nights",
      "categoryLabel": "SCREEN AND JOB RECORD",
      "date": "08 Nov 2027",
      "author": "Headword editing desk",
      "systemName": "Headword editing desk, 10.22.4.10",
      "queryWindowPin": {
        "pinId": "d13-p01",
        "contextLabel": "Screens · Range",
        "text": "Thursday 28 to Friday 29 October, and Thursday 4 to Friday 5 November 2027. Entries opened and closed after 15:00, sign-ins refused, and night jobs."
      },
      "entries": [
        {
          "pinId": "d13-p02",
          "contextLabel": "Screens · Line 01",
          "timestamp": "28 Oct 16:02",
          "actor": "K. Addlestrop",
          "sourceIp": "10.40.1.14",
          "action": "Opened",
          "target": "WAXWORK",
          "outcome": "OPEN",
          "detail": "–"
        },
        {
          "pinId": "d13-p03",
          "contextLabel": "Screens · Line 02",
          "timestamp": "28 Oct 16:40",
          "actor": "K. Addlestrop",
          "sourceIp": "10.40.1.14",
          "action": "Closed",
          "target": "WAXWORK",
          "outcome": "CLOSED",
          "detail": "One comma"
        },
        {
          "pinId": "d13-p04",
          "contextLabel": "Screens · Line 03",
          "timestamp": "28 Oct 21:50",
          "actor": "B. Ellercott",
          "sourceIp": "10.40.9.2",
          "action": "Opened",
          "target": "YESTERDAY",
          "outcome": "OPEN",
          "detail": "–"
        },
        {
          "pinId": "d13-p05",
          "contextLabel": "Screens · Line 04",
          "timestamp": "29 Oct 02:00",
          "actor": "Page-maker",
          "sourceIp": "10.22.4.14",
          "action": "Night job",
          "target": "Volume 14",
          "outcome": "STARTED",
          "detail": "–"
        },
        {
          "pinId": "d13-p06",
          "contextLabel": "Screens · Line 05",
          "timestamp": "29 Oct 02:39",
          "actor": "Page-maker",
          "sourceIp": "10.22.4.14",
          "action": "Night job",
          "target": "Volume 14",
          "outcome": "FINISHED",
          "detail": "9,214 entries set"
        },
        {
          "pinId": "d13-p07",
          "contextLabel": "Screens · Line 06",
          "timestamp": "29 Oct 07:48",
          "actor": "B. Ellercott",
          "sourceIp": "10.40.9.2",
          "action": "Closed",
          "target": "YESTERDAY",
          "outcome": "CLOSED",
          "detail": "No change"
        },
        {
          "pinId": "d13-p08",
          "contextLabel": "Screens · Line 07",
          "timestamp": "04 Nov 15:20",
          "actor": "Long Room big screen",
          "sourceIp": "10.40.1.30",
          "action": "Opened",
          "target": "WAYZGOOSE",
          "outcome": "OPEN",
          "detail": "–"
        },
        {
          "pinId": "d13-p09",
          "contextLabel": "Screens · Line 08",
          "timestamp": "04 Nov 18:02",
          "actor": "Unknown",
          "sourceIp": "192.0.2.44",
          "action": "Sign-in",
          "target": "Editing desk",
          "outcome": "REFUSED",
          "detail": "No key"
        },
        {
          "pinId": "d13-p10",
          "contextLabel": "Screens · Line 09",
          "timestamp": "04 Nov 21:47",
          "actor": "B. Ellercott",
          "sourceIp": "10.40.9.2",
          "action": "Opened",
          "target": "YESTERDAY",
          "outcome": "OPEN",
          "detail": "–"
        },
        {
          "pinId": "d13-p11",
          "contextLabel": "Screens · Line 10",
          "timestamp": "04 Nov 22:15",
          "actor": "S. Rakestraw",
          "sourceIp": "10.40.1.12",
          "action": "Opened",
          "target": "WOOD, adj.",
          "outcome": "OPEN",
          "detail": "–"
        },
        {
          "pinId": "d13-p12",
          "contextLabel": "Screens · Line 11",
          "timestamp": "04 Nov 23:02",
          "actor": "S. Rakestraw",
          "sourceIp": "10.40.1.12",
          "action": "Closed",
          "target": "WOOD, adj.",
          "outcome": "CLOSED",
          "detail": "One long mark"
        },
        {
          "pinId": "d13-p13",
          "contextLabel": "Screens · Line 12",
          "timestamp": "05 Nov 02:00",
          "actor": "Page-maker",
          "sourceIp": "10.22.4.14",
          "action": "Night job",
          "target": "Volume 14",
          "outcome": "STARTED",
          "detail": "–"
        },
        {
          "pinId": "d13-p14",
          "contextLabel": "Screens · Line 13",
          "timestamp": "05 Nov 02:41",
          "actor": "Page-maker",
          "sourceIp": "10.22.4.14",
          "action": "Night job",
          "target": "Volume 14",
          "outcome": "FINISHED",
          "detail": "9,214 entries set"
        },
        {
          "pinId": "d13-p15",
          "contextLabel": "Screens · Line 14",
          "timestamp": "05 Nov 07:52",
          "actor": "B. Ellercott",
          "sourceIp": "10.40.9.2",
          "action": "Closed",
          "target": "YESTERDAY",
          "outcome": "CLOSED",
          "detail": "No change"
        },
        {
          "pinId": "d13-p16",
          "contextLabel": "Screens · Line 15",
          "timestamp": "05 Nov 08:41",
          "actor": "Long Room big screen",
          "sourceIp": "10.40.1.30",
          "action": "Closed",
          "target": "WAYZGOOSE",
          "outcome": "CLOSED",
          "detail": "No change"
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "register",
      "code": "TRAY-14",
      "title": "A Tray of Slips",
      "subtitle": "Twelve slips, front and back",
      "categoryLabel": "SLIP PICTURES",
      "date": "08 Nov 2027",
      "author": "Typed out by Kwame Addlestrop",
      "headerNotePin": {
        "pinId": "d14-p01",
        "contextLabel": "Tray · Heading",
        "text": "Copied from Quirebank’s pictures. I have typed what is there and left the spelling alone. Where a slip was cut from something larger, the words on the back are cut too. K.A."
      },
      "columns": [
        "Slip",
        "Front",
        "Reader",
        "Back"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Tray · Row 01, Slip",
              "text": "WAYZGOOSE 2"
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Tray · Row 01, Front",
              "text": "1846 The men had their wayzgoose at Weston and came home without the apprentice."
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "Tray · Row 01, Reader",
              "text": "R.T."
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "Tray · Row 01, Back",
              "text": "Half a bus timetable"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p06",
              "contextLabel": "Tray · Row 02, Slip",
              "text": "WHERRET 2"
            },
            {
              "pinId": "d14-p07",
              "contextLabel": "Tray · Row 02, Front",
              "text": "1862 Do not wherret me, Tom, I am counting."
            },
            {
              "pinId": "d14-p08",
              "contextLabel": "Tray · Row 02, Reader",
              "text": "W.T."
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "Tray · Row 02, Back",
              "text": "…SON, Janet M. b. 4.11.49. Nerves again. Husband is not to be told that she…"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p10",
              "contextLabel": "Tray · Row 03, Slip",
              "text": "WHITTLE 9"
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "Tray · Row 03, Front",
              "text": "1851 He whittled the peg and then he whittled the table."
            },
            {
              "pinId": "d14-p12",
              "contextLabel": "Tray · Row 03, Reader",
              "text": "W.T."
            },
            {
              "pinId": "d14-p13",
              "contextLabel": "Tray · Row 03, Back",
              "text": "…OLLIS, Brian. b. 12.3.58. Fits since age 9. Phenobarbitone at night. Does not want school to…"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p14",
              "contextLabel": "Tray · Row 04, Slip",
              "text": "WINE 31"
            },
            {
              "pinId": "d14-p15",
              "contextLabel": "Tray · Row 04, Front",
              "text": "1733 Good wine and a bad chair."
            },
            {
              "pinId": "d14-p16",
              "contextLabel": "Tray · Row 04, Reader",
              "text": "E.S."
            },
            {
              "pinId": "d14-p17",
              "contextLabel": "Tray · Row 04, Back",
              "text": "Blank"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d14-p18",
              "contextLabel": "Tray · Row 05, Slip",
              "text": "YARD 6"
            },
            {
              "pinId": "d14-p19",
              "contextLabel": "Tray · Row 05, Front",
              "text": "1694 She bought thirteen yards of blue ribbon and was cheated in two of them. (Pedlar’s Daughter, 22)"
            },
            {
              "pinId": "d14-p20",
              "contextLabel": "Tray · Row 05, Reader",
              "text": "W.T."
            },
            {
              "pinId": "d14-p21",
              "contextLabel": "Tray · Row 05, Back",
              "text": "Lid of a chocolate box, with a kitten"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d14-p22",
              "contextLabel": "Tray · Row 06, Slip",
              "text": "YESTERDAY 4"
            },
            {
              "pinId": "d14-p23",
              "contextLabel": "Tray · Row 06, Front",
              "text": "1903 Yesterday is the only drawer that I never tidy."
            },
            {
              "pinId": "d14-p24",
              "contextLabel": "Tray · Row 06, Reader",
              "text": "N.E."
            },
            {
              "pinId": "d14-p25",
              "contextLabel": "Tray · Row 06, Back",
              "text": "Eggs. Lamp oil. B.’s shoes. Ring Dorothea"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d14-p26",
              "contextLabel": "Tray · Row 07, Slip",
              "text": "YESTERDAY 5"
            },
            {
              "pinId": "d14-p27",
              "contextLabel": "Tray · Row 07, Front",
              "text": "1926 It was yesterday all day in that house."
            },
            {
              "pinId": "d14-p28",
              "contextLabel": "Tray · Row 07, Reader",
              "text": "N.E."
            },
            {
              "pinId": "d14-p29",
              "contextLabel": "Tray · Row 07, Back",
              "text": "Blank"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d14-p30",
              "contextLabel": "Tray · Row 08, Slip",
              "text": "ZIZZET 1"
            },
            {
              "pinId": "d14-p31",
              "contextLabel": "Tray · Row 08, Front",
              "text": "1955 The Zizzet hand-whisk, 4s. 11d."
            },
            {
              "pinId": "d14-p32",
              "contextLabel": "Tray · Row 08, Reader",
              "text": "R.T."
            },
            {
              "pinId": "d14-p33",
              "contextLabel": "Tray · Row 08, Back",
              "text": "Part of a seed packet"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d14-p34",
              "contextLabel": "Tray · Row 09, Slip",
              "text": "ZIZZET 2"
            },
            {
              "pinId": "d14-p35",
              "contextLabel": "Tray · Row 09, Front",
              "text": "1958 Any cheap zizzet will do for eggs."
            },
            {
              "pinId": "d14-p36",
              "contextLabel": "Tray · Row 09, Reader",
              "text": "W.T."
            },
            {
              "pinId": "d14-p37",
              "contextLabel": "Tray · Row 09, Back",
              "text": "Carpet label, “Harkaway, 27 in.”"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d14-p38",
              "contextLabel": "Tray · Row 10, Slip",
              "text": "ZIZZET 3"
            },
            {
              "pinId": "d14-p39",
              "contextLabel": "Tray · Row 10, Front",
              "text": "1966 A genuine Zizzet will last you a lifetime."
            },
            {
              "pinId": "d14-p40",
              "contextLabel": "Tray · Row 10, Reader",
              "text": "E.S."
            },
            {
              "pinId": "d14-p41",
              "contextLabel": "Tray · Row 10, Back",
              "text": "Blank"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d14-p42",
              "contextLabel": "Tray · Row 11, Slip",
              "text": "ZIZZET 4"
            },
            {
              "pinId": "d14-p43",
              "contextLabel": "Tray · Row 11, Front",
              "text": "1979 We tried zizzets from four different makers."
            },
            {
              "pinId": "d14-p44",
              "contextLabel": "Tray · Row 11, Reader",
              "text": "W.T."
            },
            {
              "pinId": "d14-p45",
              "contextLabel": "Tray · Row 11, Back",
              "text": "Carpet label, “Harkaway, 27 in.”"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d14-p46",
              "contextLabel": "Tray · Row 12, Slip",
              "text": "ZIZZET 5"
            },
            {
              "pinId": "d14-p47",
              "contextLabel": "Tray · Row 12, Front",
              "text": "1996 Now zizzet the cream until it stands up."
            },
            {
              "pinId": "d14-p48",
              "contextLabel": "Tray · Row 12, Reader",
              "text": "R.T."
            },
            {
              "pinId": "d14-p49",
              "contextLabel": "Tray · Row 12, Back",
              "text": "Half a raffle ticket"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "register",
      "code": "NOTEBOOK-15",
      "title": "Miss Tranmoor’s Notebook",
      "subtitle": "What she sent, and what she wrote it on",
      "categoryLabel": "READER’S NOTEBOOK",
      "date": "03 Nov 2027",
      "author": "Winifred Tranmoor",
      "headerNotePin": {
        "pinId": "d15-p01",
        "contextLabel": "Notebook · Heading",
        "text": "Winifred Tranmoor, 9 Tenter Lane, Kidderminster. I post on Saturdays. I write each one down here the same night, in capitals, because my sister said that she could not read the slips."
      },
      "columns": [
        "Posted",
        "Word",
        "Book and page",
        "Written on"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Notebook · Row 01, Posted",
              "text": "5 Oct 1968"
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "Notebook · Row 01, Word",
              "text": "WINDLESTRAW"
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Notebook · Row 01, Book and page",
              "text": "A Hill Farm, 1820, p. 77"
            },
            {
              "pinId": "d15-p05",
              "contextLabel": "Notebook · Row 01, Written on",
              "text": "Sugar bag"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d15-p06",
              "contextLabel": "Notebook · Row 02, Posted",
              "text": "9 Feb 1974"
            },
            {
              "pinId": "d15-p07",
              "contextLabel": "Notebook · Row 02, Word",
              "text": "WHITTLE"
            },
            {
              "pinId": "d15-p08",
              "contextLabel": "Notebook · Row 02, Book and page",
              "text": "The Idle Joiner, 1851, p. 5"
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "Notebook · Row 02, Written on",
              "text": "Surgery card"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d15-p10",
              "contextLabel": "Notebook · Row 03, Posted",
              "text": "16 Feb 1974"
            },
            {
              "pinId": "d15-p11",
              "contextLabel": "Notebook · Row 03, Word",
              "text": "WHERRET"
            },
            {
              "pinId": "d15-p12",
              "contextLabel": "Notebook · Row 03, Book and page",
              "text": "Mrs Dace’s Kitchen, 1862, p. 19"
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "Notebook · Row 03, Written on",
              "text": "Surgery card"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d15-p14",
              "contextLabel": "Notebook · Row 04, Posted",
              "text": "9 Mar 1974"
            },
            {
              "pinId": "d15-p15",
              "contextLabel": "Notebook · Row 04, Word",
              "text": "YARN BEAM"
            },
            {
              "pinId": "d15-p16",
              "contextLabel": "Notebook · Row 04, Book and page",
              "text": "Loom and Hearth, 1884, p. 41"
            },
            {
              "pinId": "d15-p17",
              "contextLabel": "Notebook · Row 04, Written on",
              "text": "Surgery card"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d15-p18",
              "contextLabel": "Notebook · Row 05, Posted",
              "text": "22 Jun 1974"
            },
            {
              "pinId": "d15-p19",
              "contextLabel": "Notebook · Row 05, Word",
              "text": "WARN"
            },
            {
              "pinId": "d15-p20",
              "contextLabel": "Notebook · Row 05, Book and page",
              "text": "The Keeper’s Year, 1871, p. 9"
            },
            {
              "pinId": "d15-p21",
              "contextLabel": "Notebook · Row 05, Written on",
              "text": "Surgery card"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d15-p22",
              "contextLabel": "Notebook · Row 06, Posted",
              "text": "14 Dec 1974"
            },
            {
              "pinId": "d15-p23",
              "contextLabel": "Notebook · Row 06, Word",
              "text": "YARD"
            },
            {
              "pinId": "d15-p24",
              "contextLabel": "Notebook · Row 06, Book and page",
              "text": "The Pedlar’s Daughter, 1694, p. 22"
            },
            {
              "pinId": "d15-p25",
              "contextLabel": "Notebook · Row 06, Written on",
              "text": "Chocolate box (kitten)"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d15-p26",
              "contextLabel": "Notebook · Row 07, Posted",
              "text": "19 May 1979"
            },
            {
              "pinId": "d15-p27",
              "contextLabel": "Notebook · Row 07, Word",
              "text": "ZIZZET"
            },
            {
              "pinId": "d15-p28",
              "contextLabel": "Notebook · Row 07, Book and page",
              "text": "Kitchen Tests, 1979, p. 3"
            },
            {
              "pinId": "d15-p29",
              "contextLabel": "Notebook · Row 07, Written on",
              "text": "Carpet label. Last of the surgery cards went in April"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d15-p30",
              "contextLabel": "Notebook · Row 08, Posted",
              "text": "7 Sep 1996"
            },
            {
              "pinId": "d15-p31",
              "contextLabel": "Notebook · Row 08, Word",
              "text": "WITHY"
            },
            {
              "pinId": "d15-p32",
              "contextLabel": "Notebook · Row 08, Book and page",
              "text": "River Work, 1902, p. 50"
            },
            {
              "pinId": "d15-p33",
              "contextLabel": "Notebook · Row 08, Written on",
              "text": "Proper card, from Wells, with a note from Nora"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "email",
      "code": "EMAIL-16",
      "title": "Emails from Reading",
      "subtitle": "Magnus Sellick, Dorothea Finchcombe and Joss Penderell",
      "categoryLabel": "SUPPLIER EMAILS",
      "date": "04 Nov 2027",
      "author": "Quirebank Ltd",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Magnus Sellick",
          "to": "Joss Penderell; Dorothea Finchcombe",
          "sentAt": "8 June 2026",
          "subject": "Provenkind",
          "headerPin": {
            "pinId": "d16-p01",
            "contextLabel": "Emails · Sellick in June 2026, heading",
            "text": "From Magnus Sellick, 8 June 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Emails · Sellick in June 2026, weather",
              "text": "Provenkind have sent their figures for the end of May. We had 41,000 words back on the last Saturday alone. It was the weather. Everybody drove to the sea and had to park."
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Emails · Sellick in June 2026, posts",
              "text": "So we need not fill the two desks. Take the advertisement down."
            }
          ]
        },
        {
          "messageId": "m-02",
          "from": "Magnus Sellick",
          "to": "Joss Penderell",
          "sentAt": "21 September 2026",
          "subject": "Unit 4",
          "headerPin": {
            "pinId": "d16-p04",
            "contextLabel": "Emails · Sellick on Unit 4, heading",
            "text": "From Magnus Sellick, 21 September 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p05",
              "contextLabel": "Emails · Sellick on Unit 4, rent",
              "text": "The lease ends on the 30th and I will not pay another year’s rent to keep cardboard warm. We have the pictures. See to it, please."
            }
          ]
        },
        {
          "messageId": "m-03",
          "from": "Joss Penderell",
          "to": "Dorothea Finchcombe",
          "sentAt": "2 October 2026",
          "subject": "Unit 4",
          "headerPin": {
            "pinId": "d16-p06",
            "contextLabel": "Emails · Penderell on Unit 4, heading",
            "text": "From Joss Penderell, 2 October 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p07",
              "contextLabel": "Emails · Penderell on Unit 4, done",
              "text": "It is done. I did it on the 24th and I have not slept much. I kept one string back. I know that I was not meant to. When somebody in Wells asks for a slip, what do I send?"
            }
          ]
        },
        {
          "messageId": "m-04",
          "from": "Dorothea Finchcombe",
          "to": "Joss Penderell",
          "sentAt": "2 October 2026",
          "subject": "Re: Unit 4",
          "headerPin": {
            "pinId": "d16-p08",
            "contextLabel": "Emails · Finchcombe in October 2026, heading",
            "text": "From Dorothea Finchcombe, 2 October 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p09",
              "contextLabel": "Emails · Finchcombe in October 2026, card",
              "text": "Good card, cut to size, both sides. Let me think about the rest."
            }
          ]
        },
        {
          "messageId": "m-05",
          "from": "Joss Penderell",
          "to": "Dorothea Finchcombe",
          "sentAt": "17 May 2027",
          "subject": "The tidy",
          "headerPin": {
            "pinId": "d16-p10",
            "contextLabel": "Emails · Penderell on the tidy, heading",
            "text": "From Joss Penderell, 17 May 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p11",
              "contextLabel": "Emails · Penderell on the tidy, number",
              "text": "Friday’s tidy says 1,914 lines. I counted the measurements in the definitions beforehand and made it 306. I do not know what the other 1,608 are. Should I look?"
            }
          ]
        },
        {
          "messageId": "m-06",
          "from": "Dorothea Finchcombe",
          "to": "Joss Penderell",
          "sentAt": "17 May 2027",
          "subject": "Re: The tidy",
          "headerPin": {
            "pinId": "d16-p12",
            "contextLabel": "Emails · Finchcombe in May 2027, heading",
            "text": "From Dorothea Finchcombe, 17 May 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p13",
              "contextLabel": "Emails · Finchcombe in May 2027, answer",
              "text": "After they sign. We have enough to do."
            }
          ]
        },
        {
          "messageId": "m-07",
          "from": "Magnus Sellick",
          "to": "Dorothea Finchcombe",
          "sentAt": "2 June 2027",
          "subject": "A favour for Winterthur",
          "headerPin": {
            "pinId": "d16-p14",
            "contextLabel": "Emails · Sellick in June 2027, heading",
            "text": "From Magnus Sellick, 2 June 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p15",
              "contextLabel": "Emails · Sellick in June 2027, favour",
              "text": "Winterthur has sent a note about one small entry near the end of the book. It is attached. They would like it put more carefully, and I said that you would know how."
            }
          ]
        },
        {
          "messageId": "m-08",
          "from": "Dorothea Finchcombe",
          "to": "Magnus Sellick",
          "sentAt": "3 June 2027",
          "subject": "Re: A favour for Winterthur",
          "headerPin": {
            "pinId": "d16-p16",
            "contextLabel": "Emails · Finchcombe in June 2027, heading",
            "text": "From Dorothea Finchcombe, 3 June 2027"
          },
          "bodyParagraphs": [
            {
              "pinId": "d16-p17",
              "contextLabel": "Emails · Finchcombe in June 2027, reply",
              "text": "Done at ten to five. Do not ask me for another."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "log",
      "code": "READ-17",
      "title": "Reading Record",
      "subtitle": "Fourteen readings out of 620,000",
      "categoryLabel": "READING RECORD",
      "date": "08 Nov 2027",
      "author": "Headword picture store",
      "systemName": "Headword picture store, 10.22.4.20",
      "queryWindowPin": {
        "pinId": "d17-p01",
        "contextLabel": "Readings · Range",
        "text": "February to August 2026. Each picture is read until two readings agree. The outcome is what the reader typed."
      },
      "entries": [
        {
          "pinId": "d17-p02",
          "contextLabel": "Readings · Line 01",
          "timestamp": "16 Feb 2026 10:14",
          "actor": "Reading Room, desk 1",
          "sourceIp": "10.22.3.11",
          "action": "Read",
          "target": "Slip W-00012",
          "outcome": "waddle",
          "detail": "Shown: whole slip. 74 seconds"
        },
        {
          "pinId": "d17-p03",
          "contextLabel": "Readings · Line 02",
          "timestamp": "16 Feb 2026 10:52",
          "actor": "Reading Room, desk 2",
          "sourceIp": "10.22.3.12",
          "action": "Read",
          "target": "Slip W-00012",
          "outcome": "waddle",
          "detail": "Shown: whole slip. 81 seconds"
        },
        {
          "pinId": "d17-p04",
          "contextLabel": "Readings · Line 03",
          "timestamp": "13 Mar 2026 16:58",
          "actor": "Reading Room, desk 1",
          "sourceIp": "10.22.3.11",
          "action": "Read",
          "target": "Slip W-03377",
          "outcome": "wainscot",
          "detail": "Shown: whole slip. 69 seconds"
        },
        {
          "pinId": "d17-p05",
          "contextLabel": "Readings · Line 04",
          "timestamp": "30 May 2026 11:03",
          "actor": "Guest 40118822",
          "sourceIp": "198.51.100.14",
          "action": "Read",
          "target": "Slip W-20417",
          "outcome": "wam",
          "detail": "Shown: one word. 4 seconds"
        },
        {
          "pinId": "d17-p06",
          "contextLabel": "Readings · Line 05",
          "timestamp": "30 May 2026 11:03",
          "actor": "Guest 40118907",
          "sourceIp": "203.0.113.151",
          "action": "Read",
          "target": "Slip W-20417",
          "outcome": "wam",
          "detail": "Shown: one word. 3 seconds"
        },
        {
          "pinId": "d17-p07",
          "contextLabel": "Readings · Line 06",
          "timestamp": "30 May 2026 11:04",
          "actor": "Guest 40119260",
          "sourceIp": "192.0.2.201",
          "action": "Read",
          "target": "Slip W-20418",
          "outcome": "warble",
          "detail": "Shown: one word. 5 seconds"
        },
        {
          "pinId": "d17-p08",
          "contextLabel": "Readings · Line 07",
          "timestamp": "06 Jun 2026 03:12",
          "actor": "Guest 41870035",
          "sourceIp": "198.51.100.88",
          "action": "Read",
          "target": "Slip Y-00382, word 1 of 2",
          "outcome": "yam",
          "detail": "Shown: one word. 3 seconds"
        },
        {
          "pinId": "d17-p09",
          "contextLabel": "Readings · Line 08",
          "timestamp": "06 Jun 2026 09:40",
          "actor": "Guest 41902216",
          "sourceIp": "203.0.113.19",
          "action": "Read",
          "target": "Slip Y-00382, word 1 of 2",
          "outcome": "yam",
          "detail": "Shown: one word. 4 seconds"
        },
        {
          "pinId": "d17-p10",
          "contextLabel": "Readings · Line 09",
          "timestamp": "06 Jun 2026 09:41",
          "actor": "Guest 41902290",
          "sourceIp": "192.0.2.63",
          "action": "Read",
          "target": "Slip Y-00382, word 2 of 2",
          "outcome": "beam",
          "detail": "Shown: one word. 3 seconds"
        },
        {
          "pinId": "d17-p11",
          "contextLabel": "Readings · Line 10",
          "timestamp": "06 Jun 2026 09:41",
          "actor": "Guest 41902311",
          "sourceIp": "203.0.113.77",
          "action": "Read",
          "target": "Slip Y-00382, word 2 of 2",
          "outcome": "beam",
          "detail": "Shown: one word. 2 seconds"
        },
        {
          "pinId": "d17-p12",
          "contextLabel": "Readings · Line 11",
          "timestamp": "11 Jul 2026 14:25",
          "actor": "Guest 47700318",
          "sourceIp": "198.51.100.209",
          "action": "Read",
          "target": "Slip Z-00741",
          "outcome": "zebra",
          "detail": "Shown: one word. 2 seconds"
        },
        {
          "pinId": "d17-p13",
          "contextLabel": "Readings · Line 12",
          "timestamp": "11 Jul 2026 14:25",
          "actor": "Guest 47700344",
          "sourceIp": "192.0.2.118",
          "action": "Read",
          "target": "Slip Z-00741",
          "outcome": "rude word",
          "detail": "Shown: one word. 2 seconds. Third reading asked for"
        },
        {
          "pinId": "d17-p14",
          "contextLabel": "Readings · Line 13",
          "timestamp": "15 Aug 2026 12:31",
          "actor": "Guest 52290476",
          "sourceIp": "203.0.113.142",
          "action": "Read",
          "target": "Slip W-31902",
          "outcome": "wherret",
          "detail": "Shown: one word. 11 seconds"
        },
        {
          "pinId": "d17-p15",
          "contextLabel": "Readings · Line 14",
          "timestamp": "15 Aug 2026 12:36",
          "actor": "Guest 52291013",
          "sourceIp": "198.51.100.31",
          "action": "Read",
          "target": "Slip W-31902",
          "outcome": "wherret",
          "detail": "Shown: one word. 6 seconds"
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "register",
      "code": "BOOK-18",
      "title": "Slip-Room Book",
      "subtitle": "Slips called back from Reading",
      "categoryLabel": "SLIP-ROOM REGISTER",
      "date": "05 Nov 2027",
      "author": "Kwame Addlestrop",
      "headerNotePin": {
        "pinId": "d18-p01",
        "contextLabel": "Slip room · Heading",
        "text": "620 boxes went to Reading between 2 and 13 February 2026. This page is for slips that have come home since. When a slip comes back it goes on its string again."
      },
      "columns": [
        "Asked for",
        "Slip",
        "For",
        "Came back",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Slip room · Row 01, Asked for",
              "text": "Mon 15 Jun 2026"
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Slip room · Row 01, Slip",
              "text": "WITHY 4"
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Slip room · Row 01, For",
              "text": "B.E."
            },
            {
              "pinId": "d18-p05",
              "contextLabel": "Slip room · Row 01, Came back",
              "text": "Wed 17 Jun"
            },
            {
              "pinId": "d18-p06",
              "contextLabel": "Slip room · Row 01, Remarks",
              "text": "Back on its string. Smells of pipe tobacco"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d18-p07",
              "contextLabel": "Slip room · Row 02, Asked for",
              "text": "Tue 7 Jul 2026"
            },
            {
              "pinId": "d18-p08",
              "contextLabel": "Slip room · Row 02, Slip",
              "text": "WINNOW 11"
            },
            {
              "pinId": "d18-p09",
              "contextLabel": "Slip room · Row 02, For",
              "text": "S.R."
            },
            {
              "pinId": "d18-p10",
              "contextLabel": "Slip room · Row 02, Came back",
              "text": "Thu 9 Jul"
            },
            {
              "pinId": "d18-p11",
              "contextLabel": "Slip room · Row 02, Remarks",
              "text": "Back on its string. One corner gone, long ago"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d18-p12",
              "contextLabel": "Slip room · Row 03, Asked for",
              "text": "Tue 9 Mar 2027"
            },
            {
              "pinId": "d18-p13",
              "contextLabel": "Slip room · Row 03, Slip",
              "text": "WAM 1"
            },
            {
              "pinId": "d18-p14",
              "contextLabel": "Slip room · Row 03, For",
              "text": "S.R."
            },
            {
              "pinId": "d18-p15",
              "contextLabel": "Slip room · Row 03, Came back",
              "text": "Thu 11 Mar"
            },
            {
              "pinId": "d18-p16",
              "contextLabel": "Slip room · Row 03, Remarks",
              "text": "Very clean. One corner is torn and I cannot feel the tear. Kept in an envelope"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d18-p17",
              "contextLabel": "Slip room · Row 04, Asked for",
              "text": "Tue 5 Oct 2027"
            },
            {
              "pinId": "d18-p18",
              "contextLabel": "Slip room · Row 04, Slip",
              "text": "WHERRY 3"
            },
            {
              "pinId": "d18-p19",
              "contextLabel": "Slip room · Row 04, For",
              "text": "S.R."
            },
            {
              "pinId": "d18-p20",
              "contextLabel": "Slip room · Row 04, Came back",
              "text": "Thu 7 Oct"
            },
            {
              "pinId": "d18-p21",
              "contextLabel": "Slip room · Row 04, Remarks",
              "text": "Very flat. I could see the hole and I could not get the string through it. Envelope"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d18-p22",
              "contextLabel": "Slip room · Row 05, Asked for",
              "text": "Mon 11 Oct 2027"
            },
            {
              "pinId": "d18-p23",
              "contextLabel": "Slip room · Row 05, Slip",
              "text": "YESTERDAY 1 to 12"
            },
            {
              "pinId": "d18-p24",
              "contextLabel": "Slip room · Row 05, For",
              "text": "M.O."
            },
            {
              "pinId": "d18-p25",
              "contextLabel": "Slip room · Row 05, Came back",
              "text": "Wed 13 Oct"
            },
            {
              "pinId": "d18-p26",
              "contextLabel": "Slip room · Row 05, Remarks",
              "text": "Signed out to Mrs Osgodby the same day. Not returned"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d18-p27",
              "contextLabel": "Slip room · Row 06, Asked for",
              "text": "Mon 25 Oct 2027"
            },
            {
              "pinId": "d18-p28",
              "contextLabel": "Slip room · Row 06, Slip",
              "text": "WHITTLE 9"
            },
            {
              "pinId": "d18-p29",
              "contextLabel": "Slip room · Row 06, For",
              "text": "W.T."
            },
            {
              "pinId": "d18-p30",
              "contextLabel": "Slip room · Row 06, Came back",
              "text": "Wed 27 Oct"
            },
            {
              "pinId": "d18-p31",
              "contextLabel": "Slip room · Row 06, Remarks",
              "text": "Posted on to Miss Tranmoor"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "register",
      "code": "COPY-19",
      "title": "Eight Lines of the Friday Copy",
      "subtitle": "Printed out in the Long Room",
      "categoryLabel": "TEXT COPY",
      "date": "05 Nov 2027",
      "author": "Kwame Addlestrop",
      "headerNotePin": {
        "pinId": "d19-p01",
        "contextLabel": "Copy · Heading",
        "text": "Eight entries from the copy that came on Friday 5 November. I ran them off on the proof printer, straight after the proof sheets. K.A."
      },
      "columns": [
        "Entry",
        "Sound",
        "Origin"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Copy · Row 01, Entry",
              "text": "WAYZGOOSE"
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Copy · Row 01, Sound",
              "text": "/?we?z?u?s/"
            },
            {
              "pinId": "d19-p04",
              "contextLabel": "Copy · Row 01, Origin",
              "text": "Uncertain"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d19-p05",
              "contextLabel": "Copy · Row 02, Entry",
              "text": "WHARF"
            },
            {
              "pinId": "d19-p06",
              "contextLabel": "Copy · Row 02, Sound",
              "text": "/w??f/"
            },
            {
              "pinId": "d19-p07",
              "contextLabel": "Copy · Row 02, Origin",
              "text": "OE hwearf"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d19-p08",
              "contextLabel": "Copy · Row 03, Entry",
              "text": "WHISKY"
            },
            {
              "pinId": "d19-p09",
              "contextLabel": "Copy · Row 03, Sound",
              "text": "/?w?ski/"
            },
            {
              "pinId": "d19-p10",
              "contextLabel": "Copy · Row 03, Origin",
              "text": "Gaelic uisge beatha"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d19-p11",
              "contextLabel": "Copy · Row 04, Entry",
              "text": "WIFE"
            },
            {
              "pinId": "d19-p12",
              "contextLabel": "Copy · Row 04, Sound",
              "text": "/wa?f/"
            },
            {
              "pinId": "d19-p13",
              "contextLabel": "Copy · Row 04, Origin",
              "text": "OE w?f"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d19-p14",
              "contextLabel": "Copy · Row 05, Entry",
              "text": "WINE"
            },
            {
              "pinId": "d19-p15",
              "contextLabel": "Copy · Row 05, Sound",
              "text": "/wa?n/"
            },
            {
              "pinId": "d19-p16",
              "contextLabel": "Copy · Row 05, Origin",
              "text": "OE w?n, from Latin"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d19-p17",
              "contextLabel": "Copy · Row 06, Entry",
              "text": "WITH"
            },
            {
              "pinId": "d19-p18",
              "contextLabel": "Copy · Row 06, Sound",
              "text": "/w?ð/"
            },
            {
              "pinId": "d19-p19",
              "contextLabel": "Copy · Row 06, Origin",
              "text": "OE wið"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d19-p20",
              "contextLabel": "Copy · Row 07, Entry",
              "text": "WOAD"
            },
            {
              "pinId": "d19-p21",
              "contextLabel": "Copy · Row 07, Sound",
              "text": "/w??d/"
            },
            {
              "pinId": "d19-p22",
              "contextLabel": "Copy · Row 07, Origin",
              "text": "OE w?d"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d19-p23",
              "contextLabel": "Copy · Row 08, Entry",
              "text": "WOOD, adj. (mad)"
            },
            {
              "pinId": "d19-p24",
              "contextLabel": "Copy · Row 08, Sound",
              "text": "/w?d/"
            },
            {
              "pinId": "d19-p25",
              "contextLabel": "Copy · Row 08, Origin",
              "text": "OE w?d"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "policy",
      "code": "HANDBOOK-20",
      "title": "Headword Handbook",
      "subtitle": "Six pages out of a hundred and ten",
      "categoryLabel": "SUPPLIER HANDBOOK",
      "date": "01 Feb 2027",
      "author": "Joss Penderell",
      "docControl": {
        "versionPin": {
          "pinId": "d20-p01",
          "contextLabel": "Handbook · Edition",
          "text": "Version 4, 1 February 2027"
        },
        "ownerPin": {
          "pinId": "d20-p02",
          "contextLabel": "Handbook · Keeper",
          "text": "Joss Penderell"
        },
        "reviewCyclePin": {
          "pinId": "d20-p03",
          "contextLabel": "Handbook · Review",
          "text": "When something changes, or when I have time"
        },
        "classificationPin": {
          "pinId": "d20-p04",
          "contextLabel": "Handbook · Who may read it",
          "text": "Customers may have it if they ask"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Page-maker",
          "clauses": [
            {
              "pinId": "d20-p05",
              "contextLabel": "Handbook · Night run",
              "text": "The Page-maker runs at 02:00 on Fridays and starts again from nothing each time."
            },
            {
              "pinId": "d20-p06",
              "contextLabel": "Handbook · Open entries",
              "text": "It goes round any entry that is open on a screen, so that half-finished work never gets into a page. It picks the entry up on the next run."
            },
            {
              "pinId": "d20-p07",
              "contextLabel": "Handbook · Report",
              "text": "When it has finished it reports how many entries it has set."
            }
          ]
        },
        {
          "number": "2",
          "heading": "House-style tidy",
          "clauses": [
            {
              "pinId": "d20-p08",
              "contextLabel": "Handbook · Rules",
              "text": "Pick a rule from the list. The usual ones are spelling, dashes and measurements."
            },
            {
              "pinId": "d20-p09",
              "contextLabel": "Handbook · Where",
              "text": "Three boxes say where it will work: definitions, origins and quotations. All three are ticked when the tidy opens."
            },
            {
              "pinId": "d20-p10",
              "contextLabel": "Handbook · Undo",
              "text": "A tidy can be undone from the history, line by line or all at once."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Copy-maker",
          "clauses": [
            {
              "pinId": "d20-p11",
              "contextLabel": "Handbook · Format",
              "text": "The Friday copy is saved as plain text, so that it will open on anything."
            },
            {
              "pinId": "d20-p12",
              "contextLabel": "Handbook · Letters",
              "text": "It uses the old Western set of 256 characters. A character that is not in the set is saved as a question mark."
            },
            {
              "pinId": "d20-p13",
              "contextLabel": "Handbook · After saving",
              "text": "What has been saved cannot be turned back."
            }
          ]
        },
        {
          "number": "4",
          "heading": "History",
          "clauses": [
            {
              "pinId": "d20-p14",
              "contextLabel": "Handbook · History",
              "text": "Every change is kept with a name and a time. There is no way to remove a line. I have been asked."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "register",
      "code": "LEDGER-21",
      "title": "The Chief Editor’s Ledger",
      "subtitle": "Entries passed for Volume 14: one page",
      "categoryLabel": "EDITOR’S LEDGER",
      "date": "04 Nov 2027",
      "author": "Barnaby Ellercott",
      "headerNotePin": {
        "pinId": "d21-p01",
        "contextLabel": "Ledger · Heading",
        "text": "Passed for Volume 14 up to Thursday 28 October: 9,215. Up to Thursday 4 November: 9,216. When the number stops, so do I."
      },
      "columns": [
        "Passed on",
        "Word",
        "As passed"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d21-p02",
              "contextLabel": "Ledger · Row 01, Passed on",
              "text": "9 Feb 2027"
            },
            {
              "pinId": "d21-p03",
              "contextLabel": "Ledger · Row 01, Word",
              "text": "WAM"
            },
            {
              "pinId": "d21-p04",
              "contextLabel": "Ledger · Row 01, As passed",
              "text": "Never met it. But Miss Tranmoor has not sent us a wrong one in sixty years."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d21-p05",
              "contextLabel": "Ledger · Row 02, Passed on",
              "text": "16 Feb 2027"
            },
            {
              "pinId": "d21-p06",
              "contextLabel": "Ledger · Row 02, Word",
              "text": "YAM-BEAM"
            },
            {
              "pinId": "d21-p07",
              "contextLabel": "Ledger · Row 02, As passed",
              "text": "Hers again. S.R. says that it is about the shape. I cannot picture it."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d21-p08",
              "contextLabel": "Ledger · Row 03, Passed on",
              "text": "11 Mar 2027"
            },
            {
              "pinId": "d21-p09",
              "contextLabel": "Ledger · Row 03, Word",
              "text": "ZIZZET"
            },
            {
              "pinId": "d21-p10",
              "contextLabel": "Ledger · Row 03, As passed",
              "text": "“A small hand-whisk with a spring, of any make.” Five quotations, all wanted."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d21-p11",
              "contextLabel": "Ledger · Row 04, Passed on",
              "text": "12 Mar 2027"
            },
            {
              "pinId": "d21-p12",
              "contextLabel": "Ledger · Row 04, Word",
              "text": "YARD"
            },
            {
              "pinId": "d21-p13",
              "contextLabel": "Ledger · Row 04, As passed",
              "text": "Seven quotations. The ribbon one always makes me laugh."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d21-p14",
              "contextLabel": "Ledger · Row 05, Passed on",
              "text": "6 May 2027"
            },
            {
              "pinId": "d21-p15",
              "contextLabel": "Ledger · Row 05, Word",
              "text": "WAYZGOOSE"
            },
            {
              "pinId": "d21-p16",
              "contextLabel": "Ledger · Row 05, As passed",
              "text": "For the Tullivars. Four quotations."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d21-p17",
              "contextLabel": "Ledger · Row 06, Passed on",
              "text": "14 Jun 2027"
            },
            {
              "pinId": "d21-p18",
              "contextLabel": "Ledger · Row 06, Word",
              "text": "YESTERDAY"
            },
            {
              "pinId": "d21-p19",
              "contextLabel": "Ledger · Row 06, As passed",
              "text": "N.’s. Passed without a mark."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d21-p20",
              "contextLabel": "Ledger · Row 07, Passed on",
              "text": "27 Oct 2027"
            },
            {
              "pinId": "d21-p21",
              "contextLabel": "Ledger · Row 07, Word",
              "text": "YEDDOCK"
            },
            {
              "pinId": "d21-p22",
              "contextLabel": "Ledger · Row 07, As passed",
              "text": "Passed. Envelope to M.O. the same morning."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d21-p23",
              "contextLabel": "Ledger · Row 08, Passed on",
              "text": "2 Nov 2027"
            },
            {
              "pinId": "d21-p24",
              "contextLabel": "Ledger · Row 08, Word",
              "text": "ZYTHUM"
            },
            {
              "pinId": "d21-p25",
              "contextLabel": "Ledger · Row 08, As passed",
              "text": "Passed. I went for a walk."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "notes",
      "code": "TRUST-22",
      "title": "Trustees’ Papers",
      "subtitle": "Minutes, and one letter",
      "categoryLabel": "TRUSTEES’ MINUTES",
      "date": "05 Nov 2027",
      "author": "Marguerite Osgodby",
      "meetingLocation": "The Long Room, Wells",
      "attendeesPin": {
        "pinId": "d22-p01",
        "contextLabel": "Trustees · Present",
        "text": "M. Osgodby (Chair), and five trustees."
      },
      "agendaItems": [
        {
          "heading": "12 September 2019",
          "entries": [
            {
              "pinId": "d22-p02",
              "contextLabel": "Trustees · The post",
              "text": "To save £31,000 a year the sub-editor’s post will end on 29 November. Three for, three against. Carried by the Chair. Dr Ellercott left the room and did not come back that day."
            }
          ]
        },
        {
          "heading": "11 October 2027",
          "entries": [
            {
              "pinId": "d22-p03",
              "contextLabel": "Trustees · The envelope",
              "text": "The Chair explained the envelope to the new trustee. Every volume since the first has had one word in it that is not a word. If another dictionary prints it, we know where they found it. The chief editor chooses it and tells nobody but the Chair. It is treated like any other entry. The one in Volume 9 has a map."
            },
            {
              "pinId": "d22-p04",
              "contextLabel": "Trustees · A dealer",
              "text": "A dealer in Bath offered £9,000 for the slips of one well-known novelist. Refused."
            },
            {
              "pinId": "d22-p05",
              "contextLabel": "Trustees · A present",
              "text": "Twelve slips in Nora Ellercott’s hand to be framed for Dr Ellercott when he goes. £140 from the tea fund. The Chair will call them back herself so that he does not see it in the book."
            }
          ]
        },
        {
          "heading": "3 November 2027: letter from T. Arkless, picture framer, Wells",
          "entries": [
            {
              "pinId": "d22-p06",
              "contextLabel": "Trustees · The framer",
              "text": "I have your twelve cards here. You asked me to set them on blue board so that the blue would show through the string-holes, the way she had them on the string. I have tried. Whatever I put behind them, the holes stay grey. Shall I go ahead?"
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d22-p07",
          "contextLabel": "Trustees · Reply",
          "text": "M.O. to answer Mr Arkless. Cake for 4 December."
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "register",
      "code": "STORE-23",
      "title": "Unit 4 Papers",
      "subtitle": "A folder from the supplier’s store",
      "categoryLabel": "STORE FOLDER",
      "date": "30 Oct 2026",
      "author": "Quirebank Ltd",
      "headerNotePin": {
        "pinId": "d23-p01",
        "contextLabel": "Store · Heading",
        "text": "Everything in the folder marked UNIT 4, 2026."
      },
      "columns": [
        "Date",
        "Paper",
        "From or to",
        "What it says"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d23-p02",
              "contextLabel": "Store · Row 01, Date",
              "text": "2 to 13 Feb 2026"
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "Store · Row 01, Paper",
              "text": "Van sheets"
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "Store · Row 01, From or to",
              "text": "From Wells"
            },
            {
              "pinId": "d23-p05",
              "contextLabel": "Store · Row 01, What it says",
              "text": "620 boxes in, eleven journeys"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d23-p06",
              "contextLabel": "Store · Row 02, Date",
              "text": "1 Apr 2026"
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "Store · Row 02, Paper",
              "text": "Invoice"
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "Store · Row 02, From or to",
              "text": "Electrician"
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "Store · Row 02, What it says",
              "text": "New lamp for the photographing table"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d23-p10",
              "contextLabel": "Store · Row 03, Date",
              "text": "24 Sep 2026"
            },
            {
              "pinId": "d23-p11",
              "contextLabel": "Store · Row 03, Paper",
              "text": "Weighbridge ticket"
            },
            {
              "pinId": "d23-p12",
              "contextLabel": "Store · Row 03, From or to",
              "text": "To Loddonside Fibre"
            },
            {
              "pinId": "d23-p13",
              "contextLabel": "Store · Row 03, What it says",
              "text": "For pulping, loose. Three loads, 1,240 kg. £74.40 paid to Quirebank"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d23-p14",
              "contextLabel": "Store · Row 04, Date",
              "text": "28 Sep 2026"
            },
            {
              "pinId": "d23-p15",
              "contextLabel": "Store · Row 04, Paper",
              "text": "Notice on the door"
            },
            {
              "pinId": "d23-p16",
              "contextLabel": "Store · Row 04, From or to",
              "text": "All staff"
            },
            {
              "pinId": "d23-p17",
              "contextLabel": "Store · Row 04, What it says",
              "text": "Free to a good home: 620 cardboard boxes, flat"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d23-p18",
              "contextLabel": "Store · Row 05, Date",
              "text": "30 Sep 2026"
            },
            {
              "pinId": "d23-p19",
              "contextLabel": "Store · Row 05, Paper",
              "text": "Receipt for keys"
            },
            {
              "pinId": "d23-p20",
              "contextLabel": "Store · Row 05, From or to",
              "text": "To the landlord"
            },
            {
              "pinId": "d23-p21",
              "contextLabel": "Store · Row 05, What it says",
              "text": "Unit 4 handed back, swept"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d23-p22",
              "contextLabel": "Store · Row 06, Date",
              "text": "12 Oct 2026"
            },
            {
              "pinId": "d23-p23",
              "contextLabel": "Store · Row 06, Paper",
              "text": "Invoice"
            },
            {
              "pinId": "d23-p24",
              "contextLabel": "Store · Row 06, From or to",
              "text": "Stationer"
            },
            {
              "pinId": "d23-p25",
              "contextLabel": "Store · Row 06, What it says",
              "text": "White card, 300 gsm, cut to slip size, 2,000 sheets, £96"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-24",
      "kind": "certificate",
      "code": "MARK-24",
      "title": "Trade Mark Papers: ZIZZET",
      "subtitle": "Extract from the register, with a note",
      "categoryLabel": "TRADE MARK EXTRACT",
      "date": "25 Oct 2027",
      "author": "Pasmore Quillet, Bristol",
      "issuerName": "Extract supplied by Pasmore Quillet, trade mark attorneys",
      "standardTitle": "ZIZZET, for hand-operated whisks",
      "certificateNumberPin": {
        "pinId": "d24-p01",
        "contextLabel": "Mark · Number",
        "text": "First registered on 6 September 1954"
      },
      "registeredEntityPin": {
        "pinId": "d24-p02",
        "contextLabel": "Mark · Proprietor",
        "text": "On sheet 1, which is not copied here."
      },
      "scopeStatementPin": {
        "pinId": "d24-p03",
        "contextLabel": "Mark · Dispute",
        "text": "Brindlewick Kitchen Ltd has applied to have the mark revoked. It says that the public has used the word for any maker’s whisk for sixty years."
      },
      "coveredLocationsPin": {
        "pinId": "d24-p04",
        "contextLabel": "Mark · Ground",
        "text": "Trade Marks Act 1994, section 46(1)(c): that the mark has become the common name in the trade for the product, because of what its owner did or failed to do."
      },
      "validityDatesPin": {
        "pinId": "d24-p05",
        "contextLabel": "Mark · Hearing",
        "text": "Tuesday 18 January 2028."
      },
      "accreditationNotePin": {
        "pinId": "d24-p06",
        "contextLabel": "Mark · Note on evidence",
        "text": "Each side may put in books, advertisements and dictionaries."
      },
      "signatory": "Pasmore Quillet"
    },
    {
      "id": "doc-25",
      "kind": "notes",
      "code": "QUERY-25",
      "title": "Proofreader’s Queries",
      "subtitle": "Questions put to the editors, with their answers",
      "categoryLabel": "PROOF QUERIES",
      "date": "05 Nov 2027",
      "author": "Kwame Addlestrop",
      "meetingLocation": "Read aloud, by the window",
      "attendeesPin": {
        "pinId": "d25-p01",
        "contextLabel": "Queries · Present",
        "text": "K. Addlestrop, reading. Stet, a whippet, listening. Answers from B.E. and S.R."
      },
      "agendaItems": [
        {
          "heading": "W",
          "entries": [
            {
              "pinId": "d25-p02",
              "contextLabel": "Queries · WAM",
              "text": "WAM. One slip, from W.T. No other reader has sent it. B.E. says: let it stand. S.R. says: with this meaning it has no relations that she can find."
            },
            {
              "pinId": "d25-p03",
              "contextLabel": "Queries · WHISKY",
              "text": "WHISKY. Two spellings, one definition. S.R. says: that is the point of whisky."
            },
            {
              "pinId": "d25-p04",
              "contextLabel": "Queries · WOOD",
              "text": "WOOD, adj. The long mark was missing over the o. Mended by S.R. on Thursday night."
            }
          ]
        },
        {
          "heading": "Y and Z: these two entries only, early, because the Chair asked",
          "entries": [
            {
              "pinId": "d25-p05",
              "contextLabel": "Queries · YAM-BEAM",
              "text": "YAM-BEAM. One slip, W.T. I grew up with yams. I cannot think of a part of a loom that looks like one."
            },
            {
              "pinId": "d25-p06",
              "contextLabel": "Queries · YEDDOCK",
              "text": "YEDDOCK. No slip. B.E. says: leave it. S.R. has written two pages on it for the front matter and B.E. let her."
            }
          ]
        },
        {
          "heading": "Other things",
          "entries": [
            {
              "pinId": "d25-p07",
              "contextLabel": "Queries · Thursday",
              "text": "Thursday 4 November. Ms Tullivar came at three. I put WAYZGOOSE up on the big screen for her. We ran for the 17:05 bus."
            },
            {
              "pinId": "d25-p08",
              "contextLabel": "Queries · Friday copy",
              "text": "I counted the question marks in the Friday file, with nothing printed. There are 71,208."
            },
            {
              "pinId": "d25-p09",
              "contextLabel": "Queries · Progress",
              "text": "Read to the end of page 871. Seventeen pages a day."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d25-p10",
          "contextLabel": "Queries · Ribbon",
          "text": "More red pencils. Bed for Stet."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-11",
      "title": "The draft contract",
      "providerName": "Quirebank Ltd",
      "description": "The clauses on slips, reading, text and leaving.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "Change history of six entries",
      "providerName": "Quirebank Ltd",
      "description": "ZIZZET, YARD, YEDDOCK, YESTERDAY, WAM and YAM-BEAM since they were loaded, and what was done to the whole volume.",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "Screen record for two Thursday nights",
      "providerName": "Quirebank Ltd",
      "description": "What was opened and closed in the evenings before the last two sets of pages were made.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "A tray of twelve slips",
      "providerName": "Kwame Addlestrop",
      "description": "Words from W, Y and Z, typed out from the pictures, front and back.",
      "slotCost": 3
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "Winifred’s notebook",
      "providerName": "Winifred Tranmoor",
      "description": "Eight lines from sixty-six years: what she sent, from which book, and what it was written on.",
      "slotCost": 2
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "Emails between three people in Reading",
      "providerName": "Quirebank Ltd",
      "description": "Eight short messages, June 2026 to June 2027.",
      "slotCost": 4
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "Record of who read the slips",
      "providerName": "Quirebank Ltd",
      "description": "Fourteen readings from 2026, with the reader, the time and the answer.",
      "slotCost": 2
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "The slip-room book",
      "providerName": "Kwame Addlestrop",
      "description": "Slips that have been called back to Wells, and the state that they came in.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "Lines from the Friday copy",
      "providerName": "Kwame Addlestrop",
      "description": "Eight entries as they stand in the copy that is kept in the safe.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "The supplier’s handbook",
      "providerName": "Joss Penderell",
      "description": "How the pages, the tidy, the copy and the history work.",
      "slotCost": 2
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "One page of the editor’s ledger",
      "providerName": "Barnaby Ellercott",
      "description": "Eight entries as he passed them, and his running total.",
      "slotCost": 2
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "Minutes and a letter",
      "providerName": "Marguerite Osgodby",
      "description": "Three items from the trustees’ box, one about the twelve slips. She would like the folder back before Barnaby sees it.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-23",
      "title": "Folder from the supplier’s store",
      "providerName": "Quirebank Ltd",
      "description": "What came into Unit 4 in 2026 and what went out.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "Papers about a whisk",
      "providerName": "Pasmore Quillet",
      "description": "What the January hearing about ZIZZET will decide.",
      "slotCost": 2
    },
    {
      "id": "req-15",
      "documentId": "doc-25",
      "title": "Queries on the proofs",
      "providerName": "Kwame Addlestrop",
      "description": "What he has asked the editors, what they said, and what he did on Thursday.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Barnaby Ellercott",
      "role": "Chief Editor",
      "organisation": "Ropewalk Trust",
      "location": "Wells",
      "tileAccent": "amber",
      "portraitVariant": 3,
      "slotCost": 1,
      "bio": "Seventy-four. Has read the dictionary from A to V and is still surprised by parts of it.",
      "openingLine": "Come in. Mind the string. Do you take sugar, or is that a question for the end?",
      "defaultPinReaction": "I am sure that it matters. I am afraid that I have nothing to add to it, under any letter.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-04",
          "d06-p12",
          "d06-p13",
          "doc-21"
        ],
        "reaction": "That is mine. I revised it eleven times, and I am afraid of a twelfth."
      },
      "questions": [
        {
          "id": "q-01-1",
          "prompt": "What is there left to do?",
          "response": "Very little. I should like three entries to be a few lines longer. After that there is only the last page. People suppose that it must be a grand word, the last one. It is a beer.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Barnaby · Work left"
        },
        {
          "id": "q-01-2",
          "prompt": "When does a name become an ordinary word?",
          "response": "When people stop giving it a capital. Nobody votes on it. One day you find that it has a small letter, and it belongs to everybody. The firms write to me about it. The people who own ZIZZET write from Winterthur every spring. I write back, and I am as polite as I can be.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Barnaby · Small letters"
        },
        {
          "id": "q-01-3",
          "prompt": "Do you work at home in the evenings?",
          "response": "I would not call it work. I open YESTERDAY and I read it. It was Nora’s entry. I do not alter anything. Then I go up, and I leave it on the screen. It is company, to come down to.",
          "responsePinId": "i01-p03",
          "responseContextLabel": "Barnaby · Evenings"
        }
      ],
      "pinReactions": [
        {
          "id": "x-01-1",
          "triggerPinIds": [
            "d05-p31",
            "d05-p32",
            "d05-p33",
            "d07-p09",
            "d12-p15",
            "d12-p16",
            "d21-p21",
            "d21-p22",
            "d25-p06"
          ],
          "reaction": "Ah. No, there is no slip. I am the wrong person to explain that, because I gave my word. Mrs Osgodby has an envelope. As for Dr Rakestraw’s two pages, I meant to stop her, and they were so good.",
          "reactionPinId": "i01-p04",
          "reactionContextLabel": "Barnaby · YEDDOCK"
        },
        {
          "id": "x-01-2",
          "triggerPinIds": [
            "d05-p34",
            "d05-p35"
          ],
          "reaction": "I have not looked at that page yet. I know that it is there. Everybody has been very kind about not asking me.",
          "reactionPinId": "i01-p05",
          "reactionContextLabel": "Barnaby · Page 948"
        },
        {
          "id": "x-01-3",
          "triggerPinIds": [
            "d20-p06",
            "d13-p04",
            "d13-p07",
            "d13-p10",
            "d13-p15"
          ],
          "reaction": "It goes round whatever is open. And I have had her open every Thursday since the spring. Let me see the page. YES, and then YESTEREVE. I had not looked. I could not quite bring myself to look. So I kept her out of the book by sitting up with her.",
          "reactionPinId": "i01-p06",
          "reactionContextLabel": "Barnaby · YESTERDAY",
          "early": {
            "questionId": "q-01-3",
            "reaction": "That is about the machine, I think, and the machine and I keep different hours. I have never read a page of it with pleasure. Would you like a biscuit? You will have to eat it over there.",
            "reactionPinId": "i01-p10",
            "reactionContextLabel": "Barnaby · Shown Headword papers"
          }
        },
        {
          "id": "x-01-4",
          "triggerPinIds": [
            "d05-p39",
            "d05-p41",
            "d07-p02"
          ],
          "reaction": "That is not how I left it. At least I do not think so. One gets old. Look in my ledger. I write them all down as I pass them.",
          "reactionPinId": "i01-p07",
          "reactionContextLabel": "Barnaby · Page 1,019"
        },
        {
          "id": "x-01-5",
          "triggerPinIds": [
            "d12-p12",
            "d12-p13",
            "d21-p10"
          ],
          "reaction": "“A proprietary name.” I did not write that. Nobody told me. Where is “of any make”? Where are the other three? Those are the three that matter.",
          "reactionPinId": "i01-p08",
          "reactionContextLabel": "Barnaby · ZIZZET as changed"
        },
        {
          "id": "x-01-6",
          "triggerPinIds": [
            "d14-p23",
            "d14-p25",
            "d14-p27",
            "d18-p23",
            "d18-p26"
          ],
          "reaction": "That is her hand. She always wrote her nines like that, with a tail. You need not tell me what Marguerite wants them for. I shall be surprised when I am told to be.",
          "reactionPinId": "i01-p09",
          "reactionContextLabel": "Barnaby · Nora’s slips"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Sunniva Rakestraw",
      "role": "Etymologist",
      "organisation": "Ropewalk Trust",
      "location": "Wells",
      "tileAccent": "ultraviolet",
      "portraitVariant": 4,
      "slotCost": 1,
      "bio": "Fifty-eight. Born in Bergen, brought up in Whitby. Reads eleven dead languages and is rude in two of them.",
      "openingLine": "Sit on the Danish. Not that pile, that is the Dutch.",
      "defaultPinReaction": "That is not a word. That is a document. I do words.",
      "questions": [
        {
          "id": "q-02-1",
          "prompt": "Where does WAM come from?",
          "response": "Nowhere, and that is what is wrong with it. A word has a family. It has a cousin in Dutch or an ugly uncle in Norse. This one arrives in 1871, says one thing about a gamekeeper and is never seen again. I gave it a fortnight. It would not even tell me its vowels.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Sunniva · WAM"
        },
        {
          "id": "q-02-2",
          "prompt": "What takes you to Reading?",
          "response": "Soup with Dorothea. It is bad soup. Barnaby is going, and he will not say so, and there is one person alive who could take over the book. We threw her out to save thirty-one thousand pounds. I have asked her three times. She says that she has done something and cannot come back until she has put it right.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Sunniva · Reading"
        },
        {
          "id": "q-02-3",
          "prompt": "Have you ever used the Friday copy?",
          "response": "Once. I wanted to see if I could work on the train. It gave me “OE w?d”. Is that the blue plant or the mad bull? The whole difference is one long mark, and it had thrown away the mark. So I looked out of the window instead.",
          "responsePinId": "i02-p03",
          "responseContextLabel": "Sunniva · Friday copy"
        }
      ],
      "pinReactions": [
        {
          "id": "x-02-1",
          "triggerPinIds": [
            "d15-p15",
            "d15-p16",
            "d15-p19",
            "d15-p20",
            "d17-p05",
            "d17-p06",
            "d17-p08",
            "d17-p09"
          ],
          "reaction": "Give me the pencil. R, N. Push them together and you have an M. Warned. Yarn. Oh, for heaven’s sake. I wrote to a man in Leiden about WAM. I owe Miss Tranmoor a letter, and so does that ass in Durham.",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Sunniva · YAM-BEAM and WAM"
        },
        {
          "id": "x-02-2",
          "triggerPinIds": [
            "d05-p29",
            "d14-p19"
          ],
          "reaction": "Nobody bought anything by the metre in 1694. The French did not make the thing until the 1790s. And look, it is under YARD, and there is no yard in it.",
          "reactionPinId": "i02-p05",
          "reactionContextLabel": "Sunniva · A ribbon in 1694"
        },
        {
          "id": "x-02-3",
          "triggerPinIds": [
            "d22-p03",
            "d05-p32",
            "d05-p31"
          ],
          "reaction": "Two pages. I gave that word two pages, and I found it a cousin in Frisian. He brought me tea while I was doing it. He stood there with the tea and he let me.",
          "reactionPinId": "i02-p06",
          "reactionContextLabel": "Sunniva · Her note"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Winifred Tranmoor",
      "role": "Volunteer Reader",
      "organisation": "Reader since 1961",
      "location": "Kidderminster",
      "tileAccent": "white",
      "portraitVariant": 1,
      "slotCost": 1,
      "bio": "Eighty-four. Read four books a week at the loom and was only caught once.",
      "openingLine": "I’ve put the kettle on. You’ll have to come through, the front room’s all books.",
      "defaultPinReaction": "I’ve nothing to add to that one, love.",
      "ownWork": {
        "sourceOrPinIds": [
          "d06-p06",
          "d06-p07",
          "d06-p08",
          "d07-p05",
          "d07-p06",
          "d07-p07",
          "doc-15"
        ],
        "reaction": "That’s my writing, love. I’ve nothing to add to it."
      },
      "questions": [
        {
          "id": "q-03-1",
          "prompt": "How did you begin?",
          "response": "At Harkaway’s in 1961. I was eighteen. I stood at a yarn beam for nineteen years and you only needed your eyes when something broke. So I had a book propped up. My first slip was WEFT and they sent me a card to say thank you. Nobody had ever sent me a card from work.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Winifred · The mill"
        },
        {
          "id": "q-03-2",
          "prompt": "What is your handwriting like?",
          "response": "Terrible. My R’s and N’s hold hands, Miss Pym used to say. You want the whole sentence with mine and then you’re all right. Nora never got one wrong, and she had thousands.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Winifred · Handwriting"
        },
        {
          "id": "q-03-3",
          "prompt": "What was on the other side of the cards from Stourport?",
          "response": "Names and that. I never read them. Well, I read one, and then I didn’t read any more. They were going in a drawer in Wells, on a string. Nobody turns a slip over.",
          "responsePinId": "i03-p03",
          "responseContextLabel": "Winifred · Paper"
        }
      ],
      "pinReactions": [
        {
          "id": "x-03-1",
          "triggerPinIds": [
            "d05-p23",
            "d05-p24",
            "d05-p25",
            "d07-p04",
            "d25-p05",
            "d17-p08",
            "d17-p09"
          ],
          "reaction": "What’s a yam beam? That’s Loom and Hearth, that is, page forty-one, I can see it now. I worked at one for nineteen years. What have sweet potatoes got to do with it?",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Winifred · YAM-BEAM"
        },
        {
          "id": "x-03-2",
          "triggerPinIds": [
            "d14-p09",
            "d14-p13"
          ],
          "reaction": "That’s Brian. He’s got the paper shop. He’s sixty-nine and he’s never told a soul, he only told me because he had one in front of me. Who else can see this?",
          "reactionPinId": "i03-p05",
          "reactionContextLabel": "Winifred · Backs of the cards"
        },
        {
          "id": "x-03-3",
          "triggerPinIds": [
            "d07-p06",
            "d18-p28",
            "d18-p31",
            "d18-p21",
            "d18-p16",
            "d10-p06"
          ],
          "reaction": "Feel that. That’s never a surgery card. They were thin, you could see your fingers. It’s my writing, and it’s got the hole on it, and there’s no hole. I thought it was me.",
          "reactionPinId": "i03-p06",
          "reactionContextLabel": "Winifred · Her own slip"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Kwame Addlestrop",
      "role": "Proofreader",
      "organisation": "Ropewalk Trust",
      "location": "Wells",
      "tileAccent": "mint",
      "portraitVariant": 5,
      "slotCost": 1,
      "bio": "Twenty-nine. Reads every page aloud, commas included. Has sent back three menus this month.",
      "openingLine": "You said “less”. In your letter. It should have been “fewer”. Otherwise, welcome.",
      "defaultPinReaction": "I could check the spelling for you. I do not think that is what you want.",
      "ownWork": {
        "sourceOrPinIds": [
          "d06-p01",
          "d06-p02",
          "d06-p03",
          "d06-p04",
          "d06-p05",
          "d07-p08",
          "d07-p09",
          "d07-p10",
          "doc-14",
          "doc-18",
          "doc-19",
          "doc-25"
        ],
        "reaction": "I typed that. I have checked it for spelling, and I have nothing else to add."
      },
      "questions": [
        {
          "id": "q-04-1",
          "prompt": "How much have you read?",
          "response": "To the end of page 871. That leaves 153, and I do seventeen a day. I shall reach ZYTHUM on Thursday the eighteenth, by which time it will have been printed. I have told people.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Kwame · Progress"
        },
        {
          "id": "q-04-2",
          "prompt": "What are the slips like when they come back?",
          "response": "Beautiful. That is what bothers me. I had two last summer that were foxed and soft, and they went straight back on the string. Since then they have all been white. I keep the new ones in envelopes, because I cannot string them.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Kwame · Slips that come back"
        },
        {
          "id": "q-04-3",
          "prompt": "What did you show Ms Tullivar on Thursday?",
          "response": "WAYZGOOSE, on the big screen. Her father used to look for it in every dictionary he printed. She was quiet for a bit, and then it was five o’clock and we had to run for her bus. I expect that it was still up there in the morning.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "Kwame · Thursday"
        }
      ],
      "pinReactions": [
        {
          "id": "x-04-1",
          "triggerPinIds": [
            "d19-p22",
            "d19-p25",
            "d19-p16",
            "d19-p13",
            "d19-p21",
            "d19-p24",
            "d19-p01",
            "d25-p08"
          ],
          "reaction": "It is not our printer. I tried the same words straight from the desk and they were perfect. The question marks are in the file. I counted them, and then I wished I had not.",
          "reactionPinId": "i04-p04",
          "reactionContextLabel": "Kwame · Question marks"
        },
        {
          "id": "x-04-2",
          "triggerPinIds": [
            "d05-p29"
          ],
          "reaction": "I have not got that far. Page 924 would have been Thursday. Has it done that everywhere?",
          "reactionPinId": "i04-p05",
          "reactionContextLabel": "Kwame · The ribbon"
        },
        {
          "id": "x-04-3",
          "triggerPinIds": [
            "d07-p10",
            "i02-p02"
          ],
          "reaction": "I should not have written that. I saw two people and a bowl of soup.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "Kwame · Dr Rakestraw"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Bronagh Tullivar",
      "role": "Printer",
      "organisation": "Tullivar & Sons",
      "location": "Yeovil",
      "tileAccent": "coral",
      "portraitVariant": 2,
      "slotCost": 1,
      "bio": "Fifty-one. Can tell the weight of paper with her thumb and the state of a business from its loading bay.",
      "openingLine": "You’ve four minutes while she washes up. The press, not me.",
      "defaultPinReaction": "If it isn’t ink or paper, I’m no use to you.",
      "ownWork": {
        "sourceOrPinIds": [
          "d07-p11",
          "d07-p12",
          "d07-p13",
          "doc-09"
        ],
        "reaction": "That’s from me. It’s dry now, so I’ll not touch it."
      },
      "questions": [
        {
          "id": "q-05-1",
          "prompt": "What happens if the book gets longer?",
          "response": "It doesn’t get longer by a page. It gets longer by thirty-two. That’s fifteen hundred sheets, and I’ve twelve hundred over, and I’ll spoil most of those getting the black right. The mill’s a car park now.",
          "responsePinId": "i05-p01",
          "responseContextLabel": "Bronagh · One more page"
        },
        {
          "id": "q-05-2",
          "prompt": "What was on page 118 last week?",
          "response": "WAYZGOOSE, last thing in the second column. I had it pinned up in the shop. This week it goes from WAYWORN straight to WE. I went through it twice with a ruler.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "Bronagh · WAYZGOOSE"
        },
        {
          "id": "q-05-3",
          "prompt": "What does this job mean to you?",
          "response": "My grandfather printed Volume 3. My father set Volume 9 with a broken wrist. He asked me in the hospital what letter they’d got to. So I’d like to do it once and do it right.",
          "responsePinId": "i05-p03",
          "responseContextLabel": "Bronagh · Three Tullivars"
        }
      ],
      "pinReactions": [
        {
          "id": "x-05-1",
          "triggerPinIds": [
            "d02-p24",
            "d02-p25"
          ],
          "reaction": "No difference! It takes them an hour, right enough. It takes me a paper mill.",
          "reactionPinId": "i05-p04",
          "reactionContextLabel": "Bronagh · Late additions"
        },
        {
          "id": "x-05-2",
          "triggerPinIds": [
            "d05-p32",
            "d25-p06",
            "d12-p17"
          ],
          "reaction": "Two pages in the front, about a hedge? Lose those and I could get two pages in somewhere else. It’s the thirty-third sheet I can’t do.",
          "reactionPinId": "i05-p05",
          "reactionContextLabel": "Bronagh · Two pages"
        },
        {
          "id": "x-05-3",
          "triggerPinIds": [
            "d13-p08",
            "d13-p16",
            "d25-p07"
          ],
          "reaction": "That was for me. He put it up so that I could see it. Don’t tell me that’s why it’s gone.",
          "reactionPinId": "i05-p06",
          "reactionContextLabel": "Bronagh · The big screen"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Joss Penderell",
      "role": "Engineer",
      "organisation": "Quirebank Ltd",
      "location": "Reading",
      "tileAccent": "mint",
      "portraitVariant": 6,
      "slotCost": 2,
      "bio": "Twenty-six. Learned to read from his great-aunt’s slips. Has not rung her since September.",
      "openingLine": "Is this about the slips? Sorry. What is it about?",
      "defaultPinReaction": "I’d need to look that up. I’m not being funny, I just don’t want to guess.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "d16-p06",
          "d16-p07",
          "d16-p10",
          "d16-p11",
          "doc-20"
        ],
        "reaction": "That one’s mine. I’m not being funny, I’ve just got nothing to add."
      },
      "questions": [
        {
          "id": "q-06-1",
          "prompt": "How does a slip get read?",
          "response": "One word at a time. You cut out the word and you show it to somebody, and then you show it to somebody else. It’s all real people. It’s quick. I did say that a word by itself isn’t much to go on.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "Joss · How slips are read"
        },
        {
          "id": "q-06-2",
          "prompt": "What does the Page-maker do if somebody is still working?",
          "response": "It goes round them. Otherwise you’d print half a sentence. It gets them the next week, so it’s never mattered. I suppose this week there isn’t a next week.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Joss · The Page-maker"
        },
        {
          "id": "q-06-3",
          "prompt": "What would the Trust get if it left?",
          "response": "The Friday copy. All the words are in it. It’s the letters I’d worry about. I set it up in an afternoon and nobody has ever opened one, or nobody told me.",
          "responsePinId": "i06-p03",
          "responseContextLabel": "Joss · Leaving"
        }
      ],
      "pinReactions": [
        {
          "id": "x-06-1",
          "triggerPinIds": [
            "d23-p13",
            "d23-p17",
            "d23-p21",
            "d18-p21",
            "d18-p16",
            "d22-p06",
            "d16-p07",
            "d16-p05"
          ],
          "reaction": "I drove the van. Three trips. A lot of them were Auntie Win’s. I kept one string back, it’s in my desk in a jiffy bag. It’s Nora’s. When Mrs Osgodby asked for the YESTERDAY ones I sent her prints, because if I’d sent the real ones I’d have had to say why.",
          "reactionPinId": "i06-p04",
          "reactionContextLabel": "Joss · Unit 4"
        },
        {
          "id": "x-06-2",
          "triggerPinIds": [
            "d10-p03",
            "d10-p04",
            "d10-p06",
            "d02-p03",
            "d02-p04"
          ],
          "reaction": "That’s Dorothea’s signature. I’d ask Dorothea. I only did the van. The pictures, I mean. I do the pictures.",
          "reactionPinId": "i06-p05",
          "reactionContextLabel": "Joss · The certificate"
        },
        {
          "id": "x-06-3",
          "triggerPinIds": [
            "d14-p09",
            "d14-p13"
          ],
          "reaction": "I photographed both sides because I thought the backs were the best bit. The bus tickets and that. I never read those. I can shut the Drawer from my phone. Tell me to and I’ll do it now.",
          "reactionPinId": "i06-p06",
          "reactionContextLabel": "Joss · Backs"
        },
        {
          "id": "x-06-4",
          "triggerPinIds": [
            "d12-p09",
            "d12-p10",
            "d12-p11",
            "d16-p11",
            "d20-p09"
          ],
          "reaction": "All three boxes are ticked when it opens. I didn’t untick them. I thought 1,914 was high. It can be put back, it’s all in the history, it’d take me a morning.",
          "reactionPinId": "i06-p07",
          "reactionContextLabel": "Joss · The tidy"
        },
        {
          "id": "x-06-5",
          "triggerPinIds": [
            "d06-p10",
            "d03-p17",
            "d17-p14",
            "d16-p02"
          ],
          "reaction": "That’s them. Provenkind. They need something that a machine can’t read, and we had three hundred thousand of them. I never thought that anybody would know the words.",
          "reactionPinId": "i06-p08",
          "reactionContextLabel": "Joss · A car park"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Dorothea Finchcombe",
      "role": "Account Lead",
      "organisation": "Quirebank Ltd",
      "location": "Reading",
      "tileAccent": "ultraviolet",
      "portraitVariant": 4,
      "slotCost": 1,
      "bio": "Fifty. Sub-editor in the Long Room for sixteen years. Still corrects the biscuit tin.",
      "openingLine": "You’ve come from Wells. Is the clock still wrong?",
      "defaultPinReaction": "I have an answer to that, and it would be a waste of your time.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "d16-p08",
          "d16-p09",
          "d16-p12",
          "d16-p13",
          "d16-p16",
          "d16-p17"
        ],
        "reaction": "I wrote that. Reading it to you again would be a waste of your time."
      },
      "questions": [
        {
          "id": "q-07-1",
          "prompt": "What did you do in Wells?",
          "response": "I was Nora’s junior and then I was her friend. We did S together. SET took us fourteen months. After she died I had twenty-six days, and then I carried my own chair down the stairs. I do not say this to be forgiven for anything.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Dorothea · The Long Room"
        },
        {
          "id": "q-07-2",
          "prompt": "What does “in our care” mean?",
          "response": "It means that we have them. Every slip, both sides, sharp enough to count the hairs on the paper. I chose the word myself. I was trained by the best definer in England.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Dorothea · In our care"
        },
        {
          "id": "q-07-3",
          "prompt": "How much of the dictionary have your owners read?",
          "response": "As much as they need to. They are not wicked people. They make a good grater.",
          "responsePinId": "i07-p03",
          "responseContextLabel": "Dorothea · Winterthur"
        }
      ],
      "pinReactions": [
        {
          "id": "x-07-1",
          "triggerPinIds": [
            "d05-p39",
            "d05-p41",
            "d07-p02",
            "d02-p36"
          ],
          "reaction": "Page 1,019. It is a very small entry. I would look at a larger one, if I were you.",
          "reactionPinId": "i07-p04",
          "reactionContextLabel": "Dorothea · Page 1,019"
        },
        {
          "id": "x-07-2",
          "triggerPinIds": [
            "d12-p12",
            "d12-p13",
            "d16-p15",
            "d16-p17",
            "d24-p02",
            "d21-p10",
            "d14-p35",
            "d14-p43"
          ],
          "reaction": "Yes. Magnus had a note from Winterthur, and I did it before I went home. A small z would have cost them the name. I gave that book sixteen years and then I gave Magnus one line of it. Put the three back. You will not need my permission.",
          "reactionPinId": "i07-p05",
          "reactionContextLabel": "Dorothea · ZIZZET"
        },
        {
          "id": "x-07-3",
          "triggerPinIds": [
            "d10-p03",
            "d10-p04",
            "d10-p06",
            "d23-p13",
            "d23-p21",
            "d22-p06",
            "d16-p07",
            "d16-p09",
            "d18-p21"
          ],
          "reaction": "I have known for thirteen months. I told myself that a picture of a slip is a slip. Then I had to sign it, and I looked for a word that was not quite a lie. Barnaby would have struck it out.",
          "reactionPinId": "i07-p06",
          "reactionContextLabel": "Dorothea · The certificate",
          "early": {
            "questionId": "q-07-2",
            "reaction": "Paper. We make a great deal of it, for people who are supposed to have given it up. I expect that it says what it says. Is Kwame still putting a comma before “and”? I never could break him of it.",
            "reactionPinId": "i07-p08",
            "reactionContextLabel": "Dorothea · Shown papers about the slips"
          }
        },
        {
          "id": "x-07-4",
          "triggerPinIds": [
            "i02-p02",
            "d07-p10"
          ],
          "reaction": "She wants me to come home. I would have to tell him first. I have drafted it several times and it is always too long.",
          "reactionPinId": "i07-p07",
          "reactionContextLabel": "Dorothea · Soup"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The Chair says that twelve slips signed out to her are a private matter."
      },
      {
        "id": "c-02",
        "text": "The proofreader says Dr Rakestraw has been to Reading to see the supplier."
      },
      {
        "id": "c-03",
        "text": "The proofreader says YEDDOCK was put in near midnight with no slip."
      },
      {
        "id": "c-04",
        "text": "The reviewer says Miss Tranmoor has been inventing words."
      },
      {
        "id": "c-05",
        "text": "The supplier says a word in Headword is a word on a slip, because two readings must agree."
      },
      {
        "id": "c-06",
        "text": "The supplier says all 620 boxes of slips are in its care and can be called back."
      },
      {
        "id": "c-07",
        "text": "The supplier says all the pages can be made again in under an hour."
      },
      {
        "id": "c-08",
        "text": "The supplier says either side may leave with 90 days’ notice."
      },
      {
        "id": "c-09",
        "text": "The supplier says every entry that has been passed goes into the pages."
      },
      {
        "id": "c-10",
        "text": "The supplier says its owner has no say in the text."
      },
      {
        "id": "c-11",
        "text": "The supplier says late additions make no difference to the printer."
      },
      {
        "id": "c-12",
        "text": "The supplier says only a person with a password and a key can open the editing desk."
      },
      {
        "id": "c-13",
        "text": "The supplier says the Friday copy is all that the dictionary would need if it left."
      },
      {
        "id": "c-14",
        "text": "The supplier says the Friday copy opens on any computer."
      },
      {
        "id": "c-15",
        "text": "The supplier says the history keeps every change with a name and a time."
      },
      {
        "id": "c-16",
        "text": "The supplier says the house-style tidy leaves quotations alone."
      },
      {
        "id": "c-17",
        "text": "The supplier says the slips are read by its own trained readers."
      },
      {
        "id": "c-18",
        "text": "The supplier says the slips hold nothing private."
      },
      {
        "id": "c-19",
        "text": "The supplier says the text belongs to the Trust."
      },
      {
        "id": "c-20",
        "text": "The supplier says the volunteers’ home addresses stay in Wells."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A stranger has signed in to the editing desk without a key."
      },
      {
        "id": "e-02",
        "text": "A stranger tried to sign in to the editing desk and was refused."
      },
      {
        "id": "e-03",
        "text": "Anybody can see notes about named patients on the backs of some slips."
      },
      {
        "id": "e-04",
        "text": "Anybody can see the home addresses of volunteers on the backs of some slips."
      },
      {
        "id": "e-05",
        "text": "Dr Rakestraw went to Reading to ask for a job."
      },
      {
        "id": "e-06",
        "text": "Dr Rakestraw went to Reading to ask Miss Finchcombe to come back."
      },
      {
        "id": "e-07",
        "text": "Entries that were passed are missing from the pages because they had been cut to save space."
      },
      {
        "id": "e-08",
        "text": "Entries that were passed are missing from the pages because they were in use when the pages were made."
      },
      {
        "id": "e-09",
        "text": "Entries that were passed are missing from the pages because they were passed too late for the run."
      },
      {
        "id": "e-10",
        "text": "Most slips have been read one word at a time by strangers on another company’s web pages."
      },
      {
        "id": "e-11",
        "text": "Most slips have been read one word at a time by the dictionary’s own volunteers."
      },
      {
        "id": "e-12",
        "text": "Most slips have been read one word at a time by the supplier’s staff at home."
      },
      {
        "id": "e-13",
        "text": "One more page would fit in the blank space at the end of the last section."
      },
      {
        "id": "e-14",
        "text": "One more page would need a 33rd section, and there is enough spare paper for it."
      },
      {
        "id": "e-15",
        "text": "One more page would need a 33rd section, and there is not enough paper for it."
      },
      {
        "id": "e-16",
        "text": "Only the editors can see notes about named patients on the backs of some slips."
      },
      {
        "id": "e-17",
        "text": "The Chair took twelve slips to be framed as a present."
      },
      {
        "id": "e-18",
        "text": "The Chair took twelve slips to be sold to a dealer."
      },
      {
        "id": "e-19",
        "text": "The entry for ZIZZET was changed to suit the chief editor."
      },
      {
        "id": "e-20",
        "text": "The entry for ZIZZET was changed to suit the company that owns the supplier."
      },
      {
        "id": "e-21",
        "text": "The entry for ZIZZET was changed to suit the company that wants the trade mark ended."
      },
      {
        "id": "e-22",
        "text": "The Friday copy has every letter, and the proof printer in Wells cannot print some of them."
      },
      {
        "id": "e-23",
        "text": "The Friday copy has lost letters that cannot be put back from the copy."
      },
      {
        "id": "e-24",
        "text": "The Friday copy has lost quotations that cannot be put back from the copy."
      },
      {
        "id": "e-25",
        "text": "The history has lost lines that the supplier took out."
      },
      {
        "id": "e-26",
        "text": "The slips called back this year are originals that have been cleaned."
      },
      {
        "id": "e-27",
        "text": "The slips called back this year are prints, and the originals are in the store."
      },
      {
        "id": "e-28",
        "text": "The slips called back this year are prints, and the originals have been pulped."
      },
      {
        "id": "e-29",
        "text": "The slips called back this year are prints, and the originals have been sold to a dealer."
      },
      {
        "id": "e-30",
        "text": "The tidy has changed measurements inside definitions and nowhere else."
      },
      {
        "id": "e-31",
        "text": "The tidy has changed measurements inside old quotations."
      },
      {
        "id": "e-32",
        "text": "The tidy has changed measurements inside the origins of words."
      },
      {
        "id": "e-33",
        "text": "WAM and YAM-BEAM are false words that Miss Tranmoor made up."
      },
      {
        "id": "e-34",
        "text": "WAM and YAM-BEAM are mistakes that were made in reading real slips."
      },
      {
        "id": "e-35",
        "text": "WAM and YAM-BEAM are old words that only one reader has met."
      },
      {
        "id": "e-36",
        "text": "YEDDOCK is a false word that the chief editor puts in to catch copyists."
      },
      {
        "id": "e-37",
        "text": "YEDDOCK is a false word that the supplier put in as a test."
      },
      {
        "id": "e-38",
        "text": "YEDDOCK is a real word whose slip has been lost."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A business could win an argument by altering what a word means."
      },
      {
        "id": "m-02",
        "text": "A company that the Trust has never heard of could be handling its material."
      },
      {
        "id": "m-03",
        "text": "A member of staff could be working for both sides."
      },
      {
        "id": "m-04",
        "text": "A stranger could sign in and edit the text."
      },
      {
        "id": "m-05",
        "text": "A trustee could be making money from the archive."
      },
      {
        "id": "m-06",
        "text": "An entry could be altered and nobody would know who had done it."
      },
      {
        "id": "m-07",
        "text": "Another dictionary could copy the text and nobody would be able to tell."
      },
      {
        "id": "m-08",
        "text": "Letters could be sent to volunteers by companies that they do not know."
      },
      {
        "id": "m-09",
        "text": "Living people’s illnesses could become known to their neighbours."
      },
      {
        "id": "m-10",
        "text": "Nobody could ever check the last volume against its evidence again."
      },
      {
        "id": "m-11",
        "text": "Old writers could be quoted as saying things that they never wrote."
      },
      {
        "id": "m-12",
        "text": "The book could be printed without work that its editors had finished."
      },
      {
        "id": "m-13",
        "text": "The editors could lose a day’s work each time the pages are made."
      },
      {
        "id": "m-14",
        "text": "The print run could stop part of the way through."
      },
      {
        "id": "m-15",
        "text": "The supplier could claim to own the dictionary."
      },
      {
        "id": "m-16",
        "text": "The Trust could be unable to carry on without the supplier."
      },
      {
        "id": "m-17",
        "text": "Volunteers could be sent a bill for their own slips."
      },
      {
        "id": "m-18",
        "text": "Words that never existed could be recorded as English."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A full copy of the text, checked in Wells letter by letter against the proofs, is in our hands before anything is signed."
    },
    {
      "id": "k-02",
      "text": "Every entry is closed before the last run, and the entries on the pages are counted against the ledger in Wells before they go to the printer."
    },
    {
      "id": "k-03",
      "text": "Nobody at Quirebank or its owner may change an entry, and the chief editor sees every change that they have already made before the pages go."
    },
    {
      "id": "k-04",
      "text": "Quirebank looks after the original slips with the care that their age deserves."
    },
    {
      "id": "k-05",
      "text": "Quirebank uses suitable people to read the slips, and keeps an eye on the quality of their work."
    },
    {
      "id": "k-06",
      "text": "The editing desk gets a second key for every editor, and a stranger’s sign-in is tried and refused before the pages go."
    },
    {
      "id": "k-07",
      "text": "The public page of slips is shut today, and opens again only when Wells has checked that no slip shows its back."
    },
    {
      "id": "k-08",
      "text": "Volunteers’ home addresses are taken out of Headword and deleted, with written proof, before the pages go."
    }
  ],
  "encodedSolution": "dd1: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"
};
