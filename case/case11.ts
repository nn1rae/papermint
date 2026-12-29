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
