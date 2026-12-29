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
    ],
    "finalDayLabels": ["08:30 SLIPS", "11:00 PROOFS", "11:30 POST"]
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
          "meta": "The two readers left in March 2026. Both posts were advertised",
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
      "look": { "skin": 1, "hair": "fringe", "tone": "white", "top": "waistcoat", "colour": "green", "specs": "half", "beard": "full", "lines": true },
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
      "look": { "skin": 1, "hair": "long", "tone": "white", "top": "jumper", "colour": "red", "lines": true },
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
            "d05-p31",
            "d25-p06",
            "d12-p17"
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
      "look": { "skin": 1, "hair": "curls", "tone": "white", "top": "cardigan", "colour": "violet", "face": "round", "specs": "round", "lines": true },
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
            "d17-p09",
            "d21-p05",
            "d12-p04"
          ],
          "reaction": "What’s a yam beam? That’s Loom and Hearth, that is, page forty-one, I can see it now. I worked at one for nineteen years. What have sweet potatoes got to do with it?",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Winifred · YAM-BEAM"
        },
        {
          "id": "x-03-2",
          "triggerPinIds": ["d14-p13"],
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
      "look": { "skin": 6, "hair": "crop", "tone": "black", "top": "cardigan", "colour": "mustard", "specs": "round" },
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
          "response": "Beautiful. That is what bothers me. I had two in the summer of last year that were foxed and soft, and they went straight back on the string. Since then they have all been white. I keep the new ones in envelopes, because I cannot string them.",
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
            "d25-p08",
            "d19-p02",
            "d19-p05",
            "d19-p08",
            "d19-p17"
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
      "look": { "skin": 1, "hair": "bob", "tone": "black", "top": "apron", "colour": "blue", "extra": "pencil" },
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
      "look": { "skin": 1, "hair": "short", "tone": "auburn", "top": "shirt", "colour": "blue" },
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
            "d16-p05",
            "d18-p22"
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
            "d16-p02",
            "d17-p05",
            "d17-p06",
            "d17-p07",
            "d17-p08",
            "d17-p09",
            "d17-p10",
            "d17-p11",
            "d17-p12",
            "d17-p13",
            "d17-p15"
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
      "look": { "skin": 4, "hair": "bun", "tone": "black", "top": "blazer", "colour": "green", "specs": "half" },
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
            "d14-p43",
            "d14-p46"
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
            "d18-p21",
            "d18-p12",
            "d23-p14"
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
  "midweek": {
    "kind": "late_file",
    "requestId": "req-12",
    "email": {
      "subject": "A folder that I had kept back",
      "body": [
        "On Monday I told you that the twelve slips were a private matter. I have thought about it since. It is not for me to decide what you may see, so the folder from the trustees’ box is now on the request list.",
        "It costs the same as any paper of its size, and whether it is worth your time is for you to judge. I would still ask you not to raise it with Barnaby."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
