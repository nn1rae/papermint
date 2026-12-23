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
      "defaultPinReaction": "I am sure that it matters. I am afraid that it is not in my part of the alphabet.",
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
      "defaultPinReaction": "That’s not one of mine, love.",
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
