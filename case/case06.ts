import type { CaseDefinition } from '../src/engine/types';

export const CASE_06: CaseDefinition = {
  "id": "tansy-row-limebox-2027",
  "title": "The Alderman Is Watching",
  "clientOrganisation": "Muffineer Television Ltd",
  "clientSector": "Independent television production",
  "supplierName": "Pellwick Live Ltd",
  "proposedService": "Limebox: question vault, host prompter, buzzers, studio handsets, viewers’ vote and contestant app for the quiz show Tansy Row",
  "dataHeldSummary": "18 contestant files with health answers, about 101,000 votes from the last viewers’ poll, and every question before it is asked",
  "contractValueSummary": "£78,000 a series for two series (£156,000), plus the final at the trial price",
  "decisionDeadlineSummary": "Friday 19 March 2027, 17:00 (5 working days · 15 slots), the day before the live final",
  "briefLeadText": "A painted street, nine hundred thousand viewers and a stuffed cat called the Alderman. Tansy Row has been on television for twenty-six years without anything happening. Now there is a quarter of a million pounds on the table, one stool that keeps winning, a question setter who has stopped coming to the pub, and thirty-one people who touch the cat before they go to work. The final is on Saturday, and it is live.",
  "managerName": "Cordelia Vantwick",
  "managerRole": "Executive Producer",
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
      "10:00 TEA URN",
      "14:00 REHEARSAL",
      "16:00 MAKE-UP"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "Tansy Row, Stage 2",
      "kindLabel": "STUDIO · SALTGLAZE STUDIOS",
      "city": "Stoke-on-Trent",
      "summary": "Nine painted shopfronts, an iron bandstand and 120 seats that squeak.",
      "tileAccent": "amber"
    },
    {
      "id": "place-02",
      "name": "The Green Room",
      "kindLabel": "BACKSTAGE · STAGE 2",
      "city": "Stoke-on-Trent",
      "summary": "One sofa, one kettle, most of a fruitcake.",
      "tileAccent": "mint"
    },
    {
      "id": "place-03",
      "name": "Bramble House",
      "kindLabel": "GUEST HOUSE · FETTLE ROW",
      "city": "Stoke-on-Trent",
      "summary": "Where the question setter lives from January to March, with a parrot.",
      "tileAccent": "coral"
    },
    {
      "id": "place-04",
      "name": "Pellwick Live",
      "kindLabel": "SUPPLIER · BASINGSTOKE",
      "city": "Basingstoke, Hampshire",
      "summary": "Two rooms over a dance school. The ceiling lamp shakes on Thursdays.",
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
      "title": "Five Days to the Final",
      "subtitle": "Please read this before you talk to anybody",
      "categoryLabel": "INTERNAL MEMO",
      "date": "15 Mar 2027",
      "author": "Cordelia Vantwick",
      "fromRole": "Cordelia Vantwick, Executive Producer",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Pellwick Live Ltd, Basingstoke"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Limebox: question vault, host prompter, buzzers, studio handsets, viewers’ vote and contestant app. On trial since show 1."
          }
        },
        {
          "label": "The final",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Date of the final",
            "text": "Saturday 20 March 2027, live from 19:30. Prize £250,000."
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision date",
            "text": "Friday 19 March 2027, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The show",
          "text": "You will know Tansy Row, or your mother will. Three contestants sit in a painted street and light gas lamps by answering questions, and a stuffed cat watches from a shop window. For twenty-six years the top prize was five thousand pounds and a canteen of cutlery. On Saturday it is a quarter of a million, because the channel wanted a reason to keep us."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The contract",
          "text": "Pellwick has run the technical side all series at a trial price. They want a contract for two more series, starting with the final. Sign and they stay. Refuse and we go live with paper cards and a show of hands: our old wired buzzers went to a school in Crewe for forty pounds and some tombola prizes."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · The mood",
          "text": "Now the awkward part. Stool one has won seven shows out of eight. One of Saturday’s finalists lost her semi and came back on the viewers’ vote. A viewer has sent Shanthi a page of betting prices. A man called Gwilym writes to me weekly in green ink. My crew have begun touching the cat for luck, and two of them have stopped speaking."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The setter",
          "text": "Enid Quorndale has written every question since the first show. In show 5 one of hers went out wrong and Perry said so on air. Pellwick has kindly offered to provide questions from now on. I have her letter of resignation in my drawer and I have not opened it."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · What I need",
          "text": "Tell me whether Pellwick can be trusted with Saturday and with the two series after it. If somebody has been cheating I want a name. If nobody has, I want to be able to say so to the channel and mean it. Shanthi Orpenwood in Compliance will open any door you ask her to."
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-02",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Limebox",
      "subtitle": "Answers from Pellwick Live Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "10 Mar 2027",
      "author": "Saffron Pikehurst",
      "respondentOrg": "Pellwick Live Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "These answers are true as far as I know. Saffron Pikehurst, Founder, 10 March 2027."
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "QST-01",
          "domain": "Questions",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · QST-01 question",
            "text": "Where do the questions come from?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · QST-01 response",
            "text": "Every question is written for Tansy Row by its own setter. Limebox stores questions. It does not write them."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · QST-01 notes",
            "text": "Reserve questions are held in the same vault."
          }
        },
        {
          "rowId": "r-02",
          "refCode": "QST-02",
          "domain": "Questions",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · QST-02 question",
            "text": "Who can open a set before the show?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · QST-02 response",
            "text": "The setter, until she locks it. After that it takes two keys, one held by the setter and one by Compliance. Nobody at Pellwick has either."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · QST-02 notes",
            "text": "Every opening and every refusal is written to the activity log."
          }
        },
        {
          "rowId": "r-03",
          "refCode": "QST-03",
          "domain": "Questions",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · QST-03 question",
            "text": "What do you put on the prompter at rehearsals?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · QST-03 response",
            "text": "A practice set. Real questions are never shown at a rehearsal."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · QST-03 notes",
            "text": "The practice set was written in January and has not changed."
          }
        },
        {
          "rowId": "r-04",
          "refCode": "SCR-01",
          "domain": "Prompter",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · SCR-01 question",
            "text": "Who can see the question on the screen?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · SCR-01 response",
            "text": "Only the host. The screen lies flat at his knee and can be read only through the glass in front of him."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · SCR-01 notes",
            "text": "It replaced his cards in show 1, at the host’s own request."
          }
        },
        {
          "rowId": "r-05",
          "refCode": "STB-01",
          "domain": "Standby",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · STB-01 question",
            "text": "What happens if the main laptop fails during a show?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · STB-01 response",
            "text": "A standby takes over in under thirty seconds. It always holds the same questions as the main one."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · STB-01 notes",
            "text": "It has been needed once, in show 5. Viewers saw nothing."
          }
        },
        {
          "rowId": "r-06",
          "refCode": "BUZ-01",
          "domain": "Buzzers",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · BUZ-01 question",
            "text": "How do you decide who pressed first?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · BUZ-01 response",
            "text": "The first press wins. The base unit times each one to a thousandth of a second."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · BUZ-01 notes",
            "text": "Tested by an outside laboratory. Statement enclosed."
          }
        },
        {
          "rowId": "r-07",
          "refCode": "STU-01",
          "domain": "Studio vote",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · STU-01 question",
            "text": "How is the Neighbour’s Lamp decided?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · STU-01 response",
            "text": "The studio audience votes by handset. 120 seats, one handset each, one vote each."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · STU-01 notes",
            "text": "The window is fifteen seconds. The lamp goes to the stool with the largest share."
          }
        },
        {
          "rowId": "r-08",
          "refCode": "VOT-01",
          "domain": "Viewers’ vote",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · VOT-01 question",
            "text": "Who sees the totals of the viewers’ vote before they are announced?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · VOT-01 response",
            "text": "Nobody. The totals are sealed when the vote closes, and they stay sealed until Compliance turns her key in the gallery."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · VOT-01 notes",
            "text": "The page prints once, for the host to read out."
          }
        },
        {
          "rowId": "r-09",
          "refCode": "VOT-02",
          "domain": "Viewers’ vote",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · VOT-02 question",
            "text": "What happens to votes that arrive too late?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · VOT-02 response",
            "text": "They are refused, the voter is told, and no charge is made."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · VOT-02 notes",
            "text": "A vote costs 35p from the app or by text."
          }
        },
        {
          "rowId": "r-10",
          "refCode": "PPL-01",
          "domain": "Contestants",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · PPL-01 question",
            "text": "Who can read what contestants tell you about their health?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · PPL-01 response",
            "text": "The chaperone and the first aider. Nobody else on the production, and nobody at Pellwick."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · PPL-01 notes",
            "text": "The question is asked in the contestant app."
          }
        },
        {
          "rowId": "r-11",
          "refCode": "PPL-02",
          "domain": "Contestants",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · PPL-02 question",
            "text": "Does anyone on your crew know a contestant, or help them on the day?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · PPL-02 response",
            "text": "No. Our crew declare any connection before the series, and they do not speak to contestants on show days."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · PPL-02 notes",
            "text": "Tunde Merriweald has declared that the floor manager is his mother-in-law."
          }
        },
        {
          "rowId": "r-12",
          "refCode": "PPL-03",
          "domain": "Contestants",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · PPL-03 question",
            "text": "How long do you keep the contestant files?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · PPL-03 response",
            "text": "Until 30 days after the final, and then they are deleted."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · PPL-03 notes",
            "text": "Tansy Row can ask for them sooner."
          }
        }
      ]
    },
    {
      "kind": "diagram",
      "id": "doc-03",
      "code": "PLAN-03",
      "title": "Studio Floor Plan",
      "subtitle": "Saltglaze Studios, stage 2, as built for this series",
      "categoryLabel": "STUDIO PLAN",
      "date": "18 Jan 2027",
      "author": "Florian Dashwick",
      "revisionPin": {
        "pinId": "d03-p01",
        "contextLabel": "Plan · Title block",
        "text": "Tansy Row, stage 2. Drawn by Florian Dashwick, designer, 18 January 2027. Please do not move anything without asking me."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 686,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d03-p02",
          "contextLabel": "Plan · Zone HOST SIDE",
          "label": "HOST SIDE",
          "sublabel": "Perry and the desks",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 646
        },
        {
          "id": "z-b",
          "pinId": "d03-p03",
          "contextLabel": "Plan · Zone THE ROW",
          "label": "THE ROW",
          "sublabel": "What the viewer sees",
          "x": 362,
          "y": 20,
          "width": 240,
          "height": 646
        },
        {
          "id": "z-c",
          "pinId": "d03-p04",
          "contextLabel": "Plan · Zone BEHIND THE ROW",
          "label": "BEHIND THE ROW",
          "sublabel": "What the viewer does not",
          "x": 728,
          "y": 20,
          "width": 236,
          "height": 646
        }
      ],
      "nodes": [
        {
          "id": "n-lec",
          "pinId": "d03-p05",
          "contextLabel": "Plan · Box Perry’s lectern",
          "label": "Perry’s lectern",
          "sublabel": "Faces the stools",
          "nodeType": "client",
          "x": 30,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-pro",
          "pinId": "d03-p06",
          "contextLabel": "Plan · Box Prompter",
          "label": "Prompter",
          "sublabel": "Screen flat, glass above",
          "nodeType": "ops",
          "x": 30,
          "y": 156,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-des",
          "pinId": "d03-p07",
          "contextLabel": "Plan · Box Show desk",
          "label": "Show desk",
          "sublabel": "Main and standby laptop",
          "nodeType": "compute",
          "x": 30,
          "y": 240,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-com",
          "pinId": "d03-p08",
          "contextLabel": "Plan · Box Compliance table",
          "label": "Compliance table",
          "sublabel": "Paper pack, sealed",
          "nodeType": "client",
          "x": 30,
          "y": 324,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-mag",
          "pinId": "d03-p09",
          "contextLabel": "Plan · Box Continuity",
          "label": "Continuity",
          "sublabel": "Mags, monitor, biscuits",
          "nodeType": "ops",
          "x": 30,
          "y": 408,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-cdo",
          "pinId": "d03-p10",
          "contextLabel": "Plan · Box Contestants’ door",
          "label": "Contestants’ door",
          "sublabel": "Phone pouches here",
          "nodeType": "edge",
          "x": 30,
          "y": 492,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-ado",
          "pinId": "d03-p11",
          "contextLabel": "Plan · Box Audience door",
          "label": "Audience door",
          "sublabel": "Ticket desk",
          "nodeType": "edge",
          "x": 30,
          "y": 576,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-cla",
          "pinId": "d03-p12",
          "contextLabel": "Plan · Box Town clock",
          "label": "Town clock",
          "sublabel": "Painted, always 7.30",
          "nodeType": "data",
          "x": 376,
          "y": 72,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-win",
          "pinId": "d03-p13",
          "contextLabel": "Plan · Box Alderman’s window",
          "label": "Alderman’s window",
          "sublabel": "Cat, casement, glass",
          "nodeType": "data",
          "x": 376,
          "y": 156,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-s1",
          "pinId": "d03-p14",
          "contextLabel": "Plan · Box Stool one",
          "label": "Stool one",
          "sublabel": "Next to the window",
          "nodeType": "client",
          "x": 376,
          "y": 240,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-s2",
          "pinId": "d03-p15",
          "contextLabel": "Plan · Box Stool two",
          "label": "Stool two",
          "sublabel": "Under the lamp",
          "nodeType": "client",
          "x": 376,
          "y": 324,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-s3",
          "pinId": "d03-p16",
          "contextLabel": "Plan · Box Stool three",
          "label": "Stool three",
          "sublabel": "Behind the bandstand",
          "nodeType": "client",
          "x": 376,
          "y": 408,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-ban",
          "pinId": "d03-p17",
          "contextLabel": "Plan · Box Bandstand",
          "label": "Bandstand",
          "sublabel": "Iron, real, heavy",
          "nodeType": "data",
          "x": 376,
          "y": 492,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-aud",
          "pinId": "d03-p18",
          "contextLabel": "Plan · Box Audience seats",
          "label": "Audience seats",
          "sublabel": "120, in one bank",
          "nodeType": "client",
          "x": 376,
          "y": 576,
          "width": 212,
          "height": 72
        },
        {
          "id": "n-gal",
          "pinId": "d03-p19",
          "contextLabel": "Plan · Box Gallery",
          "label": "Gallery",
          "sublabel": "Director, vote key",
          "nodeType": "ops",
          "x": 742,
          "y": 156,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-ba",
          "pinId": "d03-p20",
          "contextLabel": "Plan · Box Base unit, aerial A",
          "label": "Base unit, aerial A",
          "sublabel": "Buzzers",
          "nodeType": "compute",
          "x": 742,
          "y": 240,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-bb",
          "pinId": "d03-p21",
          "contextLabel": "Plan · Box Base unit, aerial B",
          "label": "Base unit, aerial B",
          "sublabel": "Buzzers",
          "nodeType": "compute",
          "x": 742,
          "y": 324,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-rel",
          "pinId": "d03-p22",
          "contextLabel": "Plan · Box Relay box",
          "label": "Relay box",
          "sublabel": "On the back flat",
          "nodeType": "edge",
          "x": 742,
          "y": 408,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-gre",
          "pinId": "d03-p23",
          "contextLabel": "Plan · Box Green room",
          "label": "Green room",
          "sublabel": "Kettle, sofa",
          "nodeType": "client",
          "x": 742,
          "y": 492,
          "width": 208,
          "height": 72
        },
        {
          "id": "n-cup",
          "pinId": "d03-p24",
          "contextLabel": "Plan · Box Handset cupboard",
          "label": "Handset cupboard",
          "sublabel": "Chargers",
          "nodeType": "data",
          "x": 742,
          "y": 576,
          "width": 208,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d03-p25",
          "contextLabel": "Plan · Link Buzzer one",
          "fromNodeId": "n-s1",
          "toNodeId": "n-ba",
          "label": "Buzzer one",
          "protocol": "Radio, 4 m"
        },
        {
          "id": "e-02",
          "pinId": "d03-p26",
          "contextLabel": "Plan · Link Buzzer two",
          "fromNodeId": "n-s2",
          "toNodeId": "n-bb",
          "label": "Buzzer two",
          "protocol": "Radio, 5 m"
        },
        {
          "id": "e-03",
          "pinId": "d03-p27",
          "contextLabel": "Plan · Link Buzzer three",
          "fromNodeId": "n-s3",
          "toNodeId": "n-rel",
          "label": "Buzzer three",
          "protocol": "Radio, 3 m"
        },
        {
          "id": "e-04",
          "pinId": "d03-p28",
          "contextLabel": "Plan · Link Walk-on",
          "fromNodeId": "n-cdo",
          "toNodeId": "n-ban",
          "label": "Walk-on",
          "protocol": "Eleven paces"
        },
        {
          "id": "e-05",
          "pinId": "d03-p29",
          "contextLabel": "Plan · Link House in",
          "fromNodeId": "n-ado",
          "toNodeId": "n-aud",
          "label": "House in",
          "protocol": "From 18:15"
        },
        {
          "id": "e-06",
          "pinId": "d03-p30",
          "contextLabel": "Plan · Link Handsets",
          "fromNodeId": "n-aud",
          "toNodeId": "n-cup",
          "label": "Handsets",
          "protocol": "Radio, 30 m"
        }
      ],
      "notes": [
        {
          "pinId": "d03-p31",
          "contextLabel": "Plan · Note on glass",
          "text": "Real glass in the Alderman’s window this series. It was painted gauze for twenty-six years and I will not apologise. The casement stands open at 45 degrees, so that the lamps glint in it."
        },
        {
          "pinId": "d03-p32",
          "contextLabel": "Plan · Note on prompter",
          "text": "The prompter screen shows its words back to front. The slanted glass turns them the right way round for Perry."
        },
        {
          "pinId": "d03-p33",
          "contextLabel": "Plan · Note on bandstand",
          "text": "The bandstand blocks stool three from the base unit. Its buzzer goes to the relay box, and the relay box passes it on to aerial B."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "SCORE-04",
      "title": "The Lamp Sheet",
      "subtitle": "Results of the series so far",
      "categoryLabel": "RESULTS SHEET",
      "date": "14 Mar 2027",
      "author": "Bea Stannidge",
      "headerNotePin": {
        "pinId": "d04-p01",
        "contextLabel": "Lamp sheet · Heading",
        "text": "Lamps are given in stool order: one, two, three. They include the Neighbour’s Lamp, which the studio audience awards in every show. Finalists: D. Akerwhite, I. Corrowby, and O. Farnshaw by viewers’ vote."
      },
      "columns": [
        "Show",
        "Date",
        "Stool one",
        "Stool two",
        "Stool three",
        "Lamps",
        "Neighbour’s Lamp",
        "Winner"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d04-p02",
              "contextLabel": "Lamp sheet · Row A · show",
              "text": "Show 1"
            },
            {
              "pinId": "d04-p03",
              "contextLabel": "Lamp sheet · Row A · date",
              "text": "Sat 23 January"
            },
            {
              "pinId": "d04-p04",
              "contextLabel": "Lamp sheet · Row A · stool one",
              "text": "N. Pellowdene"
            },
            {
              "pinId": "d04-p05",
              "contextLabel": "Lamp sheet · Row A · stool two",
              "text": "T. Oakapple"
            },
            {
              "pinId": "d04-p06",
              "contextLabel": "Lamp sheet · Row A · stool three",
              "text": "V. Harpledown"
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "Lamp sheet · Row A · lamps",
              "text": "8 – 5 – 3"
            },
            {
              "pinId": "d04-p08",
              "contextLabel": "Lamp sheet · Row A · Neighbour’s Lamp",
              "text": "One"
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "Lamp sheet · Row A · winner",
              "text": "Stool one"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d04-p10",
              "contextLabel": "Lamp sheet · Row B · show",
              "text": "Show 2"
            },
            {
              "pinId": "d04-p11",
              "contextLabel": "Lamp sheet · Row B · date",
              "text": "Sat 30 January"
            },
            {
              "pinId": "d04-p12",
              "contextLabel": "Lamp sheet · Row B · stool one",
              "text": "O. Farnshaw"
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "Lamp sheet · Row B · stool two",
              "text": "B. Quennick"
            },
            {
              "pinId": "d04-p14",
              "contextLabel": "Lamp sheet · Row B · stool three",
              "text": "J. Wimbury"
            },
            {
              "pinId": "d04-p15",
              "contextLabel": "Lamp sheet · Row B · lamps",
              "text": "9 – 2 – 5"
            },
            {
              "pinId": "d04-p16",
              "contextLabel": "Lamp sheet · Row B · Neighbour’s Lamp",
              "text": "Three"
            },
            {
              "pinId": "d04-p17",
              "contextLabel": "Lamp sheet · Row B · winner",
              "text": "Stool one"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d04-p18",
              "contextLabel": "Lamp sheet · Row C · show",
              "text": "Show 3"
            },
            {
              "pinId": "d04-p19",
              "contextLabel": "Lamp sheet · Row C · date",
              "text": "Sat 6 February"
            },
            {
              "pinId": "d04-p20",
              "contextLabel": "Lamp sheet · Row C · stool one",
              "text": "H. Quillock"
            },
            {
              "pinId": "d04-p21",
              "contextLabel": "Lamp sheet · Row C · stool two",
              "text": "D. Akerwhite"
            },
            {
              "pinId": "d04-p22",
              "contextLabel": "Lamp sheet · Row C · stool three",
              "text": "F. Lantripp"
            },
            {
              "pinId": "d04-p23",
              "contextLabel": "Lamp sheet · Row C · lamps",
              "text": "6 – 7 – 3"
            },
            {
              "pinId": "d04-p24",
              "contextLabel": "Lamp sheet · Row C · Neighbour’s Lamp",
              "text": "Two"
            },
            {
              "pinId": "d04-p25",
              "contextLabel": "Lamp sheet · Row C · winner",
              "text": "Stool two"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d04-p26",
              "contextLabel": "Lamp sheet · Row D · show",
              "text": "Show 4"
            },
            {
              "pinId": "d04-p27",
              "contextLabel": "Lamp sheet · Row D · date",
              "text": "Sat 13 February"
            },
            {
              "pinId": "d04-p28",
              "contextLabel": "Lamp sheet · Row D · stool one",
              "text": "C. Breddyhoff"
            },
            {
              "pinId": "d04-p29",
              "contextLabel": "Lamp sheet · Row D · stool two",
              "text": "M. Huxtaple"
            },
            {
              "pinId": "d04-p30",
              "contextLabel": "Lamp sheet · Row D · stool three",
              "text": "T. Osgodby"
            },
            {
              "pinId": "d04-p31",
              "contextLabel": "Lamp sheet · Row D · lamps",
              "text": "6 – 5 – 5"
            },
            {
              "pinId": "d04-p32",
              "contextLabel": "Lamp sheet · Row D · Neighbour’s Lamp",
              "text": "One"
            },
            {
              "pinId": "d04-p33",
              "contextLabel": "Lamp sheet · Row D · winner",
              "text": "Stool one"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d04-p34",
              "contextLabel": "Lamp sheet · Row E · show",
              "text": "Show 5"
            },
            {
              "pinId": "d04-p35",
              "contextLabel": "Lamp sheet · Row E · date",
              "text": "Sat 20 February"
            },
            {
              "pinId": "d04-p36",
              "contextLabel": "Lamp sheet · Row E · stool one",
              "text": "I. Corrowby"
            },
            {
              "pinId": "d04-p37",
              "contextLabel": "Lamp sheet · Row E · stool two",
              "text": "L. Sprackett"
            },
            {
              "pinId": "d04-p38",
              "contextLabel": "Lamp sheet · Row E · stool three",
              "text": "M. Ewesley"
            },
            {
              "pinId": "d04-p39",
              "contextLabel": "Lamp sheet · Row E · lamps",
              "text": "8 – 6 – 2"
            },
            {
              "pinId": "d04-p40",
              "contextLabel": "Lamp sheet · Row E · Neighbour’s Lamp",
              "text": "One"
            },
            {
              "pinId": "d04-p41",
              "contextLabel": "Lamp sheet · Row E · winner",
              "text": "Stool one"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d04-p42",
              "contextLabel": "Lamp sheet · Row F · show",
              "text": "Show 6"
            },
            {
              "pinId": "d04-p43",
              "contextLabel": "Lamp sheet · Row F · date",
              "text": "Sat 27 February"
            },
            {
              "pinId": "d04-p44",
              "contextLabel": "Lamp sheet · Row F · stool one",
              "text": "R. Dallimund"
            },
            {
              "pinId": "d04-p45",
              "contextLabel": "Lamp sheet · Row F · stool two",
              "text": "R. Stobbage"
            },
            {
              "pinId": "d04-p46",
              "contextLabel": "Lamp sheet · Row F · stool three",
              "text": "G. Trefusket"
            },
            {
              "pinId": "d04-p47",
              "contextLabel": "Lamp sheet · Row F · lamps",
              "text": "7 – 2 – 7"
            },
            {
              "pinId": "d04-p48",
              "contextLabel": "Lamp sheet · Row F · Neighbour’s Lamp",
              "text": "Three"
            },
            {
              "pinId": "d04-p49",
              "contextLabel": "Lamp sheet · Row F · winner",
              "text": "Stool one, on a tie-break"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d04-p50",
              "contextLabel": "Lamp sheet · Row G · show",
              "text": "Show 7 (semi-final)"
            },
            {
              "pinId": "d04-p51",
              "contextLabel": "Lamp sheet · Row G · date",
              "text": "Sat 6 March"
            },
            {
              "pinId": "d04-p52",
              "contextLabel": "Lamp sheet · Row G · stool one",
              "text": "D. Akerwhite"
            },
            {
              "pinId": "d04-p53",
              "contextLabel": "Lamp sheet · Row G · stool two",
              "text": "N. Pellowdene"
            },
            {
              "pinId": "d04-p54",
              "contextLabel": "Lamp sheet · Row G · stool three",
              "text": "C. Breddyhoff"
            },
            {
              "pinId": "d04-p55",
              "contextLabel": "Lamp sheet · Row G · lamps",
              "text": "9 – 4 – 3"
            },
            {
              "pinId": "d04-p56",
              "contextLabel": "Lamp sheet · Row G · Neighbour’s Lamp",
              "text": "Two"
            },
            {
              "pinId": "d04-p57",
              "contextLabel": "Lamp sheet · Row G · winner",
              "text": "Stool one"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d04-p58",
              "contextLabel": "Lamp sheet · Row H · show",
              "text": "Show 8 (semi-final)"
            },
            {
              "pinId": "d04-p59",
              "contextLabel": "Lamp sheet · Row H · date",
              "text": "Sat 13 March"
            },
            {
              "pinId": "d04-p60",
              "contextLabel": "Lamp sheet · Row H · stool one",
              "text": "I. Corrowby"
            },
            {
              "pinId": "d04-p61",
              "contextLabel": "Lamp sheet · Row H · stool two",
              "text": "O. Farnshaw"
            },
            {
              "pinId": "d04-p62",
              "contextLabel": "Lamp sheet · Row H · stool three",
              "text": "R. Dallimund"
            },
            {
              "pinId": "d04-p63",
              "contextLabel": "Lamp sheet · Row H · lamps",
              "text": "8 – 5 – 3"
            },
            {
              "pinId": "d04-p64",
              "contextLabel": "Lamp sheet · Row H · Neighbour’s Lamp",
              "text": "Two"
            },
            {
              "pinId": "d04-p65",
              "contextLabel": "Lamp sheet · Row H · winner",
              "text": "Stool one"
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-05",
      "code": "RULES-05",
      "title": "Rules of Play and Fair Dealing",
      "subtitle": "For contestants, crew and anyone who asks",
      "categoryLabel": "PROGRAMME RULES",
      "date": "11 Jan 2027",
      "author": "Shanthi Orpenwood",
      "docControl": {
        "versionPin": {
          "pinId": "d05-p01",
          "contextLabel": "Rules · Version",
          "text": "Series 27, version 2, 11 January 2027"
        },
        "ownerPin": {
          "pinId": "d05-p02",
          "contextLabel": "Rules · Owner",
          "text": "Shanthi Orpenwood, Standards and Compliance Lead"
        },
        "reviewCyclePin": {
          "pinId": "d05-p03",
          "contextLabel": "Rules · Review",
          "text": "Read again before every final"
        },
        "classificationPin": {
          "pinId": "d05-p04",
          "contextLabel": "Rules · Who may see it",
          "text": "Anyone"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Before the show",
          "clauses": [
            {
              "pinId": "d05-p05",
              "contextLabel": "Rules · 1.1 stools",
              "text": "Stools are drawn by lot at 18:40. Each contestant takes a numbered wooden ball out of Enid’s hat with their own hand. Compliance and the chaperone watch, and the draw is filmed."
            },
            {
              "pinId": "d05-p06",
              "contextLabel": "Rules · 1.2 telephones",
              "text": "Telephones and watches go into numbered pouches at the contestants’ door and stay there until the credits."
            },
            {
              "pinId": "d05-p07",
              "contextLabel": "Rules · 1.3 locking",
              "text": "The setter and Compliance lock each set of questions together on the Friday before the show. The usual time is after the dress rehearsal."
            },
            {
              "pinId": "d05-p08",
              "contextLabel": "Rules · 1.4 paper pack",
              "text": "A paper copy of the set is sealed with the next numbered seal when the setter says she has finished, usually on the Thursday. It is opened only if a question is challenged on air."
            }
          ]
        },
        {
          "number": "2",
          "heading": "During the show",
          "clauses": [
            {
              "pinId": "d05-p09",
              "contextLabel": "Rules · 2.1 pressing",
              "text": "A contestant may press at any time after the host begins to read. The first to press answers."
            },
            {
              "pinId": "d05-p10",
              "contextLabel": "Rules · 2.2 the Neighbour’s Lamp",
              "text": "Once in each show the studio audience votes for the contestant they would like to live next door to. That contestant gets a lamp."
            },
            {
              "pinId": "d05-p11",
              "contextLabel": "Rules · 2.3 tie-break",
              "text": "If two contestants finish level, one reserve question decides it."
            },
            {
              "pinId": "d05-p12",
              "contextLabel": "Rules · 2.4 the Relit Lamp",
              "text": "After the second semi-final, viewers vote to bring back one of the four who lost. That show finishes its questions by 20:05 to leave room for the vote. The result is opened in the gallery with the Compliance key and is announced on air."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Fair dealing",
          "clauses": [
            {
              "pinId": "d05-p13",
              "contextLabel": "Rules · 3.1 the Code",
              "text": "The channel holds the broadcasting licence. Rules 2.13 to 2.16 of the Ofcom Broadcasting Code require competitions and votes to be run fairly, their rules to be made known, and prizes to be described accurately. The channel answers to Ofcom and we answer to the channel."
            },
            {
              "pinId": "d05-p14",
              "contextLabel": "Rules · 3.2 putting it right",
              "text": "If a contestant loses because of our mistake, we tell them, we tell the channel, and we offer a remedy."
            },
            {
              "pinId": "d05-p15",
              "contextLabel": "Rules · 3.3 bets",
              "text": "Nobody who works on the programme may bet on who wins it, here or anywhere else."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d05-p16",
          "contextLabel": "Rules · Revision note",
          "text": "Version 2 adds the Relit Lamp and removes the canteen of cutlery."
        }
      ]
    },
    {
      "kind": "orgchart",
      "id": "doc-06",
      "code": "WHO-06",
      "title": "Who’s Who on a Show Day",
      "subtitle": "Pinned up by the tea urn",
      "categoryLabel": "ORGANISATION CHART",
      "date": "18 Jan 2027",
      "author": "Production office",
      "entityHeaderPin": {
        "pinId": "d06-p01",
        "contextLabel": "Who’s who · Heading",
        "text": "Muffineer Television Ltd, Stoke-on-Trent, with guests from Pellwick Live Ltd. If you are not on this chart, please sign in."
      },
      "nodes": [
        {
          "id": "o-1",
          "pinId": "d06-p02",
          "contextLabel": "Who’s who · Cordelia Vantwick",
          "roleTitle": "Executive Producer",
          "holderName": "Cordelia Vantwick",
          "department": "Muffineer",
          "meta": "Has the biscuits",
          "tier": 1
        },
        {
          "id": "o-2",
          "pinId": "d06-p03",
          "contextLabel": "Who’s who · Perry Tollerfield",
          "roleTitle": "Host",
          "holderName": "Perry Tollerfield",
          "department": "Muffineer",
          "meta": "Twenty-seven series",
          "parentId": "o-1",
          "tier": 2
        },
        {
          "id": "o-3",
          "pinId": "d06-p04",
          "contextLabel": "Who’s who · Enid Quorndale",
          "roleTitle": "Question Setter",
          "holderName": "Enid Quorndale",
          "department": "Muffineer",
          "meta": "Twenty-seven series. Was Mrs Tollerfield for eleven months in 1994",
          "parentId": "o-1",
          "tier": 2
        },
        {
          "id": "o-4",
          "pinId": "d06-p05",
          "contextLabel": "Who’s who · Shanthi Orpenwood",
          "roleTitle": "Standards and Compliance Lead",
          "holderName": "Shanthi Orpenwood",
          "department": "Muffineer",
          "meta": "Formerly a magistrates’ clerk",
          "parentId": "o-1",
          "tier": 2
        },
        {
          "id": "o-5",
          "pinId": "d06-p06",
          "contextLabel": "Who’s who · Bea Stannidge",
          "roleTitle": "Floor Manager",
          "holderName": "Bea Stannidge",
          "department": "Muffineer",
          "meta": "Runs the studio",
          "parentId": "o-1",
          "tier": 2
        },
        {
          "id": "o-6",
          "pinId": "d06-p07",
          "contextLabel": "Who’s who · Saffron Pikehurst",
          "roleTitle": "Founder",
          "holderName": "Saffron Pikehurst",
          "department": "Pellwick",
          "meta": "Was Perry’s dresser, series 14 to 16",
          "parentId": "o-1",
          "tier": 2
        },
        {
          "id": "o-7",
          "pinId": "d06-p08",
          "contextLabel": "Who’s who · Joyce Tamblethorn",
          "roleTitle": "Chaperone",
          "holderName": "Joyce Tamblethorn",
          "department": "Muffineer",
          "meta": "Stays with the contestants",
          "parentId": "o-4",
          "tier": 3
        },
        {
          "id": "o-8",
          "pinId": "d06-p09",
          "contextLabel": "Who’s who · Mags Ottershaw",
          "roleTitle": "Continuity",
          "holderName": "Mags Ottershaw",
          "department": "Muffineer",
          "meta": "Sees everything twice",
          "parentId": "o-5",
          "tier": 3
        },
        {
          "id": "o-9",
          "pinId": "d06-p10",
          "contextLabel": "Who’s who · Tunde Merriweald",
          "roleTitle": "Show Engineer",
          "holderName": "Tunde Merriweald",
          "department": "Pellwick",
          "meta": "Buzzers, handsets, relay",
          "parentId": "o-6",
          "tier": 3
        },
        {
          "id": "o-10",
          "pinId": "d06-p11",
          "contextLabel": "Who’s who · Lottie Crannage",
          "roleTitle": "Prompter and Desk",
          "holderName": "Lottie Crannage",
          "department": "Pellwick",
          "meta": "Limebox main and standby",
          "parentId": "o-6",
          "tier": 3
        }
      ],
      "footnotes": [
        {
          "pinId": "d06-p12",
          "contextLabel": "Who’s who · First aid note",
          "text": "First aid: Ravi Cuttlemoor, by the bandstand. He has seen it all, so tell him early."
        },
        {
          "pinId": "d06-p13",
          "contextLabel": "Who’s who · Household note",
          "text": "Tunde is married to Bea’s daughter. They would like you to stop asking."
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-07",
      "code": "TEST-07",
      "title": "Statement of Test: Limebox Buzzers",
      "subtitle": "Issued to Pellwick Live Ltd",
      "categoryLabel": "LABORATORY STATEMENT",
      "date": "2 Dec 2026",
      "author": "Dr Hal Morrowick",
      "issuerName": "Oxterby Bench Testing Ltd",
      "standardTitle": "Statement of Test: Press Timing",
      "certificateNumberPin": {
        "pinId": "d07-p01",
        "contextLabel": "Buzzer test · Reference",
        "text": "Statement OX-26-1147"
      },
      "registeredEntityPin": {
        "pinId": "d07-p02",
        "contextLabel": "Buzzer test · Item",
        "text": "Limebox buzzers, three, with one base unit"
      },
      "scopeStatementPin": {
        "pinId": "d07-p03",
        "contextLabel": "Buzzer test · Method",
        "text": "A machine pressed the three buzzers in pairs, 500 times. The base unit put every pair in the right order down to a gap of 2 thousandths of a second."
      },
      "coveredLocationsPin": {
        "pinId": "d07-p04",
        "contextLabel": "Buzzer test · Arrangement",
        "text": "All three buzzers were on one bench, one metre from the base unit, with nothing between them."
      },
      "validityDatesPin": {
        "pinId": "d07-p05",
        "contextLabel": "Buzzer test · Dates",
        "text": "Tested 30 November and 1 December 2026. Issued 2 December 2026."
      },
      "accreditationNotePin": {
        "pinId": "d07-p06",
        "contextLabel": "Buzzer test · Limits",
        "text": "This statement describes the items as they were received and connected on the day."
      },
      "signatory": "Dr Hal Morrowick, Test Engineer"
    },
    {
      "kind": "register",
      "id": "doc-08",
      "code": "RUN-08",
      "title": "Running Order: Final Week",
      "subtitle": "Draft 3",
      "categoryLabel": "RUNNING ORDER",
      "date": "15 Mar 2027",
      "author": "Bea Stannidge",
      "headerNotePin": {
        "pinId": "d08-p01",
        "contextLabel": "Running order · Heading",
        "text": "Tansy Row, series 27, show 9, the final. All times are UK time. Papers go to List A (Joyce and Ravi) or List B (everyone with a chair, a van or a badge, 47 at the last count). If it is not on this sheet it is not happening."
      },
      "columns": [
        "When",
        "What",
        "Who",
        "Notes"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d08-p02",
              "contextLabel": "Running order · Line A · when",
              "text": "Thu 18 Mar 17:00"
            },
            {
              "pinId": "d08-p03",
              "contextLabel": "Running order · Line A · what",
              "text": "Set 9 locked"
            },
            {
              "pinId": "d08-p04",
              "contextLabel": "Running order · Line A · who",
              "text": "Enid, Shanthi"
            },
            {
              "pinId": "d08-p05",
              "contextLabel": "Running order · Line A · notes",
              "text": "A day early. Enid has the hospital about her hip on Friday."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d08-p06",
              "contextLabel": "Running order · Line B · when",
              "text": "Fri 19 Mar 15:00"
            },
            {
              "pinId": "d08-p07",
              "contextLabel": "Running order · Line B · what",
              "text": "Dress rehearsal"
            },
            {
              "pinId": "d08-p08",
              "contextLabel": "Running order · Line B · who",
              "text": "Everyone"
            },
            {
              "pinId": "d08-p09",
              "contextLabel": "Running order · Line B · notes",
              "text": "Practice set on the prompter. Stand-ins on the stools."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d08-p10",
              "contextLabel": "Running order · Line C · when",
              "text": "Sat 20 Mar 16:00"
            },
            {
              "pinId": "d08-p11",
              "contextLabel": "Running order · Line C · what",
              "text": "Crew call"
            },
            {
              "pinId": "d08-p12",
              "contextLabel": "Running order · Line C · who",
              "text": "All"
            },
            {
              "pinId": "d08-p13",
              "contextLabel": "Running order · Line C · notes",
              "text": "Green is not to be worn. You know who you are."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d08-p14",
              "contextLabel": "Running order · Line D · when",
              "text": "Sat 18:15"
            },
            {
              "pinId": "d08-p15",
              "contextLabel": "Running order · Line D · what",
              "text": "House in"
            },
            {
              "pinId": "d08-p16",
              "contextLabel": "Running order · Line D · who",
              "text": "Front of house"
            },
            {
              "pinId": "d08-p17",
              "contextLabel": "Running order · Line D · notes",
              "text": "120 seats, all sold. Handsets are clipped to the arms."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d08-p18",
              "contextLabel": "Running order · Line E · when",
              "text": "Sat 18:40"
            },
            {
              "pinId": "d08-p19",
              "contextLabel": "Running order · Line E · what",
              "text": "Stool draw"
            },
            {
              "pinId": "d08-p20",
              "contextLabel": "Running order · Line E · who",
              "text": "Shanthi, Joyce"
            },
            {
              "pinId": "d08-p21",
              "contextLabel": "Running order · Line E · notes",
              "text": "Balls, hat, camera."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d08-p22",
              "contextLabel": "Running order · Line F · when",
              "text": "Sat 19:24"
            },
            {
              "pinId": "d08-p23",
              "contextLabel": "Running order · Line F · what",
              "text": "Turn the Alderman to face the door"
            },
            {
              "pinId": "d08-p24",
              "contextLabel": "Running order · Line F · who",
              "text": "Bea"
            },
            {
              "pinId": "d08-p25",
              "contextLabel": "Running order · Line F · notes",
              "text": "No one else does this. Series 19 is not to be repeated."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d08-p26",
              "contextLabel": "Running order · Line G · when",
              "text": "Sat 19:30"
            },
            {
              "pinId": "d08-p27",
              "contextLabel": "Running order · Line G · what",
              "text": "On air"
            },
            {
              "pinId": "d08-p28",
              "contextLabel": "Running order · Line G · who",
              "text": "Perry"
            },
            {
              "pinId": "d08-p29",
              "contextLabel": "Running order · Line G · notes",
              "text": "Walk through the arch with the LEFT foot."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d08-p30",
              "contextLabel": "Running order · Line H · when",
              "text": "Sat 20:10"
            },
            {
              "pinId": "d08-p31",
              "contextLabel": "Running order · Line H · what",
              "text": "Neighbour’s Lamp"
            },
            {
              "pinId": "d08-p32",
              "contextLabel": "Running order · Line H · who",
              "text": "Audience"
            },
            {
              "pinId": "d08-p33",
              "contextLabel": "Running order · Line H · notes",
              "text": "Fifteen seconds."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d08-p34",
              "contextLabel": "Running order · Line I · when",
              "text": "Sat 20:32"
            },
            {
              "pinId": "d08-p35",
              "contextLabel": "Running order · Line I · what",
              "text": "Last lamp"
            },
            {
              "pinId": "d08-p36",
              "contextLabel": "Running order · Line I · who",
              "text": "Contestants"
            },
            {
              "pinId": "d08-p37",
              "contextLabel": "Running order · Line I · notes",
              "text": "Prize £250,000."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d08-p38",
              "contextLabel": "Running order · Line J · when",
              "text": "Sat 20:45"
            },
            {
              "pinId": "d08-p39",
              "contextLabel": "Running order · Line J · what",
              "text": "Credits"
            },
            {
              "pinId": "d08-p40",
              "contextLabel": "Running order · Line J · who",
              "text": "All"
            },
            {
              "pinId": "d08-p41",
              "contextLabel": "Running order · Line J · notes",
              "text": "Nobody says “last one” until the lights are out."
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-09",
      "code": "MAIL-09",
      "title": "Emails: The Envelope",
      "subtitle": "Forwarded to Cordelia without a covering note",
      "categoryLabel": "INTERNAL EMAIL",
      "date": "11 Mar 2027",
      "author": "Bea Stannidge",
      "messages": [
        {
          "messageId": "m-1",
          "from": "Bea Stannidge <bea@muffineer.example>",
          "to": "Show crew <crew@muffineer.example>",
          "sentAt": "Mon 8 March 2027, 09:12",
          "subject": "The Envelope",
          "headerPin": {
            "pinId": "d09-p01",
            "contextLabel": "Envelope emails · Bea opens",
            "text": "Bea Stannidge to Show crew, Mon 8 March 2027, 09:12: The Envelope"
          },
          "bodyParagraphs": [
            {
              "pinId": "d09-p02",
              "contextLabel": "Envelope emails · Bea on the money",
              "text": "Four pounds each, please, by Thursday. Thirty-one of us are in, so that is £124, and it lives inside the Alderman until the wrap party. Do not leave it on the desk. Do not mention it to Shanthi."
            },
            {
              "pinId": "d09-p03",
              "contextLabel": "Envelope emails · Bea on the draw",
              "text": "I have already drawn for the final. If you are holding nine you know what you have got."
            }
          ],
          "signature": "Bea"
        },
        {
          "messageId": "m-2",
          "from": "Lottie Crannage <lottie@pellwick.example>",
          "to": "Bea Stannidge <bea@muffineer.example>",
          "sentAt": "Mon 8 March 2027, 09:40",
          "subject": "RE: The Envelope",
          "headerPin": {
            "pinId": "d09-p04",
            "contextLabel": "Envelope emails · Lottie replies",
            "text": "Lottie Crannage to Bea Stannidge, Mon 8 March 2027, 09:40: RE: The Envelope"
          },
          "bodyParagraphs": [
            {
              "pinId": "d09-p05",
              "contextLabel": "Envelope emails · Lottie on odds",
              "text": "I will swap my four for anyone’s nine. After Saturday I think we can all see how it is going to go."
            }
          ],
          "signature": "Lottie"
        },
        {
          "messageId": "m-3",
          "from": "Ravi Cuttlemoor <ravi@muffineer.example>",
          "to": "Show crew <crew@muffineer.example>",
          "sentAt": "Mon 8 March 2027, 10:05",
          "subject": "RE: RE: The Envelope",
          "headerPin": {
            "pinId": "d09-p06",
            "contextLabel": "Envelope emails · Ravi replies",
            "text": "Ravi Cuttlemoor to Show crew, Mon 8 March 2027, 10:05: RE: RE: The Envelope"
          },
          "bodyParagraphs": [
            {
              "pinId": "d09-p07",
              "contextLabel": "Envelope emails · Ravi on fairness",
              "text": "Can somebody please keep Perry calm this time. Last week he was wound up on purpose and it cost me."
            },
            {
              "pinId": "d09-p08",
              "contextLabel": "Envelope emails · Ravi on cake",
              "text": "There is half a fruitcake in the green room from the lady in show 4. It is very good and I feel terrible about it."
            }
          ],
          "signature": "Ravi"
        },
        {
          "messageId": "m-4",
          "from": "Florian Dashwick <florian@muffineer.example>",
          "to": "Show crew <crew@muffineer.example>",
          "sentAt": "Thu 11 March 2027, 18:22",
          "subject": "Whoever has been touching my cat",
          "headerPin": {
            "pinId": "d09-p09",
            "contextLabel": "Envelope emails · Florian writes",
            "text": "Florian Dashwick to Show crew, Thu 11 March 2027, 18:22: Whoever has been touching my cat"
          },
          "bodyParagraphs": [
            {
              "pinId": "d09-p10",
              "contextLabel": "Envelope emails · Florian on the cat",
              "text": "The Alderman is ninety-one years old and he is losing fur on the left side, which is the side by stool one. He is an antique. He is not a lucky charm and he is not a bank."
            }
          ],
          "signature": "F."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-10",
      "code": "STYLE-10",
      "title": "How a Question Is Made",
      "subtitle": "For the assistant I was promised in 2009",
      "categoryLabel": "HOUSE STYLE",
      "date": "22 Feb 2027",
      "author": "Enid Quorndale",
      "docControl": {
        "versionPin": {
          "pinId": "d10-p01",
          "contextLabel": "House style · Version",
          "text": "Ninth typing, 22 February 2027"
        },
        "ownerPin": {
          "pinId": "d10-p02",
          "contextLabel": "House style · Owner",
          "text": "E. Quorndale"
        },
        "reviewCyclePin": {
          "pinId": "d10-p03",
          "contextLabel": "House style · Review",
          "text": "When I am annoyed"
        },
        "classificationPin": {
          "pinId": "d10-p04",
          "contextLabel": "House style · Who may see it",
          "text": "Not Perry, he will quote it"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "The question",
          "clauses": [
            {
              "pinId": "d10-p05",
              "contextLabel": "House style · 1.1 openings",
              "text": "Never begin with “What”. Begin with the thing itself, or with Which, Who, Where or How many. A question that begins with “What” sounds like a man who has lost his glasses."
            },
            {
              "pinId": "d10-p06",
              "contextLabel": "House style · 1.2 length",
              "text": "No more than twenty-four words. Perry has two lungs, and one of them is decorative."
            },
            {
              "pinId": "d10-p07",
              "contextLabel": "House style · 1.3 the turn",
              "text": "Put the word that matters near the end. “Which English king had” is no use to anybody until you hear what he had. It keeps all three stools listening."
            },
            {
              "pinId": "d10-p08",
              "contextLabel": "House style · 1.4 spelling",
              "text": "English spelling, English dates, English aeroplanes."
            }
          ]
        },
        {
          "number": "2",
          "heading": "The answer",
          "clauses": [
            {
              "pinId": "d10-p09",
              "contextLabel": "House style · 2.1 checking",
              "text": "Two books, and one of them must be older than I am."
            },
            {
              "pinId": "d10-p10",
              "contextLabel": "House style · 2.2 changes",
              "text": "If you change the question, look at the answer again. Added this week, for reasons that everybody knows."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Where they come from",
          "clauses": [
            {
              "pinId": "d10-p11",
              "contextLabel": "House style · 3.1 new",
              "text": "Each one is new for the week. I have never sold a question, lent one, or used one at the church quiz."
            },
            {
              "pinId": "d10-p12",
              "contextLabel": "House style · 3.2 reserves",
              "text": "I write two reserves for each show on yellow cards. They matter more than the rest, because when a reserve is read somebody is about to go home on it."
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-11",
      "code": "BUZZ-11",
      "title": "Buzzer Log",
      "subtitle": "Extracts from five shows",
      "categoryLabel": "BUZZER LOG",
      "date": "15 Mar 2027",
      "author": "Tunde Merriweald",
      "systemName": "Limebox base unit",
      "queryWindowPin": {
        "pinId": "d11-p01",
        "contextLabel": "Buzzer log · Heading",
        "text": "Shows 2, 3, 6, 7 and 8. Time is when the press reached the base unit. “Word” is how far Perry had read when it did. Address is the last box the press came from. Show 5 is left out because the desk changed laptops."
      },
      "entries": [
        {
          "pinId": "d11-p02",
          "contextLabel": "Buzzer log · Entry 01",
          "timestamp": "30 Jan 19:38:12.406",
          "actor": "Stool one",
          "sourceIp": "10.20.0.11",
          "action": "PRESS",
          "target": "Set 2 Q3",
          "outcome": "ACCEPTED",
          "detail": "Word 6 of 17. Right"
        },
        {
          "pinId": "d11-p03",
          "contextLabel": "Buzzer log · Entry 02",
          "timestamp": "30 Jan 19:43:50.117",
          "actor": "Stool one",
          "sourceIp": "10.20.0.11",
          "action": "PRESS",
          "target": "Set 2 Q6",
          "outcome": "ACCEPTED",
          "detail": "Word 8 of 21. Right"
        },
        {
          "pinId": "d11-p04",
          "contextLabel": "Buzzer log · Entry 03",
          "timestamp": "30 Jan 19:52:31.662",
          "actor": "Stool three",
          "sourceIp": "10.20.0.30",
          "action": "PRESS",
          "target": "Set 2 Q9",
          "outcome": "ACCEPTED",
          "detail": "Word 15 of 15. Right"
        },
        {
          "pinId": "d11-p05",
          "contextLabel": "Buzzer log · Entry 04",
          "timestamp": "30 Jan 20:01:09.030",
          "actor": "Stool one",
          "sourceIp": "10.20.0.11",
          "action": "PRESS",
          "target": "Set 2 Q13",
          "outcome": "ACCEPTED",
          "detail": "Word 5 of 19. Right"
        },
        {
          "pinId": "d11-p06",
          "contextLabel": "Buzzer log · Entry 05",
          "timestamp": "6 Feb 19:35:44.871",
          "actor": "Stool two",
          "sourceIp": "10.20.0.12",
          "action": "PRESS",
          "target": "Set 3 Q2",
          "outcome": "ACCEPTED",
          "detail": "Word 11 of 11. Right"
        },
        {
          "pinId": "d11-p07",
          "contextLabel": "Buzzer log · Entry 06",
          "timestamp": "6 Feb 19:37:20.254",
          "actor": "Stool one",
          "sourceIp": "10.20.0.11",
          "action": "PRESS",
          "target": "Set 3 Q3",
          "outcome": "ACCEPTED",
          "detail": "Word 9 of 23. Right"
        },
        {
          "pinId": "d11-p08",
          "contextLabel": "Buzzer log · Entry 07",
          "timestamp": "6 Feb 19:42:03.590",
          "actor": "Stool two",
          "sourceIp": "10.20.0.12",
          "action": "PRESS",
          "target": "Set 3 Q5",
          "outcome": "ACCEPTED",
          "detail": "Word 15 of 16. Right"
        },
        {
          "pinId": "d11-p09",
          "contextLabel": "Buzzer log · Entry 08",
          "timestamp": "6 Feb 19:44:18.733",
          "actor": "Stool one",
          "sourceIp": "10.20.0.11",
          "action": "PRESS",
          "target": "Set 3 Q6",
          "outcome": "ACCEPTED",
          "detail": "Word 7 of 20. Wrong"
        },
        {
          "pinId": "d11-p10",
          "contextLabel": "Buzzer log · Entry 09",
          "timestamp": "6 Feb 20:03:26.145",
          "actor": "Stool two",
          "sourceIp": "10.20.0.12",
          "action": "PRESS",
          "target": "Set 3 Q14",
          "outcome": "ACCEPTED",
          "detail": "Word 18 of 18. Right"
        },
        {
          "pinId": "d11-p11",
          "contextLabel": "Buzzer log · Entry 10",
          "timestamp": "27 Feb 19:37:55.302",
          "actor": "Stool one",
          "sourceIp": "10.20.0.11",
          "action": "PRESS",
          "target": "Set 6 Q3",
          "outcome": "ACCEPTED",
          "detail": "Word 7 of 21. Right"
        },
        {
          "pinId": "d11-p12",
          "contextLabel": "Buzzer log · Entry 11",
          "timestamp": "27 Feb 19:42:11.918",
          "actor": "Stool one",
          "sourceIp": "10.20.0.11",
          "action": "PRESS",
          "target": "Set 6 Q5",
          "outcome": "ACCEPTED",
          "detail": "Word 8 of 23. Right"
        },
        {
          "pinId": "d11-p13",
          "contextLabel": "Buzzer log · Entry 12",
          "timestamp": "27 Feb 19:49:36.512",
          "actor": "Stool one",
          "sourceIp": "10.20.0.11",
          "action": "PRESS",
          "target": "Set 6 Q8",
          "outcome": "ACCEPTED",
          "detail": "Word 13 of 13. Right"
        },
        {
          "pinId": "d11-p14",
          "contextLabel": "Buzzer log · Entry 13",
          "timestamp": "27 Feb 19:49:36.540",
          "actor": "Stool three",
          "sourceIp": "10.20.0.30",
          "action": "PRESS",
          "target": "Set 6 Q8",
          "outcome": "SECOND",
          "detail": "Word 13 of 13"
        },
        {
          "pinId": "d11-p15",
          "contextLabel": "Buzzer log · Entry 14",
          "timestamp": "27 Feb 19:54:20.608",
          "actor": "Stool two",
          "sourceIp": "10.20.0.12",
          "action": "PRESS",
          "target": "Set 6 Q10",
          "outcome": "ACCEPTED",
          "detail": "Word 6 of 15. Wrong"
        },
        {
          "pinId": "d11-p16",
          "contextLabel": "Buzzer log · Entry 15",
          "timestamp": "27 Feb 19:58:02.227",
          "actor": "Stool two",
          "sourceIp": "10.20.0.12",
          "action": "PRESS",
          "target": "Set 6 Q12",
          "outcome": "ACCEPTED",
          "detail": "Word 16 of 16. Right"
        },
        {
          "pinId": "d11-p17",
          "contextLabel": "Buzzer log · Entry 16",
          "timestamp": "27 Feb 20:21:07.412",
          "actor": "Stool one",
          "sourceIp": "10.20.0.11",
          "action": "PRESS",
          "target": "Set 6 tie-break R1",
          "outcome": "ACCEPTED",
          "detail": "Word 12 of 12. Right"
        },
        {
          "pinId": "d11-p18",
          "contextLabel": "Buzzer log · Entry 17",
          "timestamp": "27 Feb 20:21:07.431",
          "actor": "Stool three",
          "sourceIp": "10.20.0.30",
          "action": "PRESS",
          "target": "Set 6 tie-break R1",
          "outcome": "SECOND",
          "detail": "Word 12 of 12"
        },
        {
          "pinId": "d11-p19",
          "contextLabel": "Buzzer log · Entry 18",
          "timestamp": "6 Mar 19:33:19.804",
          "actor": "Stool one",
          "sourceIp": "10.20.0.11",
          "action": "PRESS",
          "target": "Set 7 Q1",
          "outcome": "ACCEPTED",
          "detail": "Word 6 of 20. Right"
        },
        {
          "pinId": "d11-p20",
          "contextLabel": "Buzzer log · Entry 19",
          "timestamp": "6 Mar 19:35:02.366",
          "actor": "Stool two",
          "sourceIp": "10.20.0.12",
          "action": "PRESS",
          "target": "Set 7 Q2",
          "outcome": "ACCEPTED",
          "detail": "Word 13 of 13. Right"
        },
        {
          "pinId": "d11-p21",
          "contextLabel": "Buzzer log · Entry 20",
          "timestamp": "6 Mar 19:39:47.095",
          "actor": "Stool one",
          "sourceIp": "10.20.0.11",
          "action": "PRESS",
          "target": "Set 7 Q4",
          "outcome": "ACCEPTED",
          "detail": "Word 9 of 24. Right"
        },
        {
          "pinId": "d11-p22",
          "contextLabel": "Buzzer log · Entry 21",
          "timestamp": "6 Mar 19:55:13.448",
          "actor": "Stool two",
          "sourceIp": "10.20.0.12",
          "action": "PRESS",
          "target": "Set 7 Q11",
          "outcome": "ACCEPTED",
          "detail": "Word 14 of 14. Right"
        },
        {
          "pinId": "d11-p23",
          "contextLabel": "Buzzer log · Entry 22",
          "timestamp": "6 Mar 19:55:13.455",
          "actor": "Stool one",
          "sourceIp": "10.20.0.11",
          "action": "PRESS",
          "target": "Set 7 Q11",
          "outcome": "SECOND",
          "detail": "Word 14 of 14"
        },
        {
          "pinId": "d11-p24",
          "contextLabel": "Buzzer log · Entry 23",
          "timestamp": "13 Mar 19:35:28.619",
          "actor": "Stool one",
          "sourceIp": "10.20.0.11",
          "action": "PRESS",
          "target": "Set 8 Q2",
          "outcome": "ACCEPTED",
          "detail": "Word 7 of 19. Right"
        },
        {
          "pinId": "d11-p25",
          "contextLabel": "Buzzer log · Entry 24",
          "timestamp": "13 Mar 19:39:51.273",
          "actor": "Stool two",
          "sourceIp": "10.20.0.12",
          "action": "PRESS",
          "target": "Set 8 Q4",
          "outcome": "ACCEPTED",
          "detail": "Word 22 of 22. Right"
        },
        {
          "pinId": "d11-p26",
          "contextLabel": "Buzzer log · Entry 25",
          "timestamp": "13 Mar 19:41:16.880",
          "actor": "Stool two",
          "sourceIp": "10.20.0.12",
          "action": "PRESS",
          "target": "Set 8 Q5",
          "outcome": "ACCEPTED",
          "detail": "Word 8 of 8. Right"
        },
        {
          "pinId": "d11-p27",
          "contextLabel": "Buzzer log · Entry 26",
          "timestamp": "13 Mar 19:41:16.892",
          "actor": "Stool three",
          "sourceIp": "10.20.0.30",
          "action": "PRESS",
          "target": "Set 8 Q5",
          "outcome": "SECOND",
          "detail": "Word 8 of 8"
        },
        {
          "pinId": "d11-p28",
          "contextLabel": "Buzzer log · Entry 27",
          "timestamp": "13 Mar 19:43:40.337",
          "actor": "Stool two",
          "sourceIp": "10.20.0.12",
          "action": "PRESS",
          "target": "Set 8 Q6",
          "outcome": "ACCEPTED",
          "detail": "Word 16 of 17. Right"
        },
        {
          "pinId": "d11-p29",
          "contextLabel": "Buzzer log · Entry 28",
          "timestamp": "13 Mar 19:57:22.754",
          "actor": "Stool three",
          "sourceIp": "10.20.0.30",
          "action": "PRESS",
          "target": "Set 8 Q12",
          "outcome": "ACCEPTED",
          "detail": "Word 14 of 14. Right"
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-12",
      "code": "PLAT-12",
      "title": "Limebox Activity Log",
      "subtitle": "Entries picked out for Compliance",
      "categoryLabel": "ACTIVITY LOG",
      "date": "15 Mar 2027",
      "author": "Lottie Crannage",
      "systemName": "Limebox platform",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "contextLabel": "Platform log · Heading",
        "text": "Selected entries, 29 January to 13 March 2027. All times are UK time. 10.20.0.x is the studio, 198.51.100.20 is the Muffineer office and 203.0.113.20 is Pellwick."
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "Platform log · Entry 01",
          "timestamp": "29 Jan 14:52:10",
          "actor": "l.crannage",
          "sourceIp": "10.20.0.5",
          "action": "LOAD NEXT",
          "target": "Prompter",
          "outcome": "OK",
          "detail": "Title PRACTICE"
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "Platform log · Entry 02",
          "timestamp": "29 Jan 17:31:44",
          "actor": "e.quorndale + s.orpenwood",
          "sourceIp": "10.20.0.5",
          "action": "LOCK",
          "target": "Set 2",
          "outcome": "OK",
          "detail": "Two keys"
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "Platform log · Entry 03",
          "timestamp": "5 Feb 10:02:19",
          "actor": "e.quorndale + s.orpenwood",
          "sourceIp": "10.20.0.5",
          "action": "LOCK",
          "target": "Set 3",
          "outcome": "OK",
          "detail": "Two keys"
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "Platform log · Entry 04",
          "timestamp": "5 Feb 14:51:37",
          "actor": "l.crannage",
          "sourceIp": "10.20.0.5",
          "action": "LOAD NEXT",
          "target": "Prompter",
          "outcome": "OK",
          "detail": "Title PRACTICE"
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "Platform log · Entry 05",
          "timestamp": "12 Feb 14:55:02",
          "actor": "l.crannage",
          "sourceIp": "10.20.0.5",
          "action": "LOAD NEXT",
          "target": "Prompter",
          "outcome": "OK",
          "detail": "Title PRACTICE"
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "Platform log · Entry 06",
          "timestamp": "17 Feb 16:05:28",
          "actor": "e.quorndale",
          "sourceIp": "198.51.100.20",
          "action": "SAVE",
          "target": "Set 5 draft 3",
          "outcome": "OK",
          "detail": "Word count unchanged"
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "Platform log · Entry 07",
          "timestamp": "17 Feb 16:06:03",
          "actor": "e.quorndale",
          "sourceIp": "198.51.100.20",
          "action": "PUBLISH",
          "target": "Set 5 draft 3",
          "outcome": "OK",
          "detail": "Sent"
        },
        {
          "pinId": "d12-p09",
          "contextLabel": "Platform log · Entry 08",
          "timestamp": "19 Feb 03:12:40",
          "actor": "e.quorndale",
          "sourceIp": "198.51.100.77",
          "action": "SAVE",
          "target": "Set 5 draft 4",
          "outcome": "OK",
          "detail": "Word count unchanged"
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "Platform log · Entry 09",
          "timestamp": "19 Feb 17:40:15",
          "actor": "e.quorndale + s.orpenwood",
          "sourceIp": "10.20.0.5",
          "action": "LOCK",
          "target": "Set 5",
          "outcome": "OK",
          "detail": "Two keys"
        },
        {
          "pinId": "d12-p11",
          "contextLabel": "Platform log · Entry 10",
          "timestamp": "20 Feb 17:55:02",
          "actor": "system",
          "sourceIp": "10.20.0.6",
          "action": "STANDBY CHECK",
          "target": "Set 5",
          "outcome": "OK",
          "detail": "Questions 15 of 15, answers 15 of 15"
        },
        {
          "pinId": "d12-p12",
          "contextLabel": "Platform log · Entry 11",
          "timestamp": "20 Feb 19:52:14",
          "actor": "system",
          "sourceIp": "10.20.0.5",
          "action": "HEARTBEAT",
          "target": "Main laptop",
          "outcome": "LOST",
          "detail": "Power lead"
        },
        {
          "pinId": "d12-p13",
          "contextLabel": "Platform log · Entry 12",
          "timestamp": "20 Feb 19:52:31",
          "actor": "system",
          "sourceIp": "10.20.0.6",
          "action": "TAKE OVER",
          "target": "Standby laptop",
          "outcome": "OK",
          "detail": "Set 5, next item Q10"
        },
        {
          "pinId": "d12-p14",
          "contextLabel": "Platform log · Entry 13",
          "timestamp": "25 Feb 17:20:09",
          "actor": "b.eskerling",
          "sourceIp": "203.0.113.20",
          "action": "IMPORT",
          "target": "Reserves R1 to R12",
          "outcome": "OK",
          "detail": "Pack BW-HOME-31"
        },
        {
          "pinId": "d12-p15",
          "contextLabel": "Platform log · Entry 14",
          "timestamp": "26 Feb 17:15:33",
          "actor": "e.quorndale + s.orpenwood",
          "sourceIp": "10.20.0.5",
          "action": "LOCK",
          "target": "Set 6",
          "outcome": "OK",
          "detail": "Two keys"
        },
        {
          "pinId": "d12-p16",
          "contextLabel": "Platform log · Entry 15",
          "timestamp": "26 Feb 23:14:50",
          "actor": "s.pikehurst",
          "sourceIp": "203.0.113.20",
          "action": "OPEN",
          "target": "Set 6",
          "outcome": "REFUSED",
          "detail": "No key held"
        },
        {
          "pinId": "d12-p17",
          "contextLabel": "Platform log · Entry 16",
          "timestamp": "5 Mar 16:22:07",
          "actor": "e.quorndale",
          "sourceIp": "198.51.100.20",
          "action": "PUBLISH",
          "target": "Set 7 draft 2",
          "outcome": "OK",
          "detail": "Sent"
        },
        {
          "pinId": "d12-p18",
          "contextLabel": "Platform log · Entry 17",
          "timestamp": "12 Mar 16:08:41",
          "actor": "e.quorndale",
          "sourceIp": "198.51.100.20",
          "action": "PUBLISH",
          "target": "Set 8 draft 3",
          "outcome": "OK",
          "detail": "Sent"
        },
        {
          "pinId": "d12-p19",
          "contextLabel": "Platform log · Entry 18",
          "timestamp": "13 Mar 17:55:02",
          "actor": "system",
          "sourceIp": "10.20.0.6",
          "action": "STANDBY CHECK",
          "target": "Set 8",
          "outcome": "OK",
          "detail": "Questions 15 of 15, answers 15 of 15"
        },
        {
          "pinId": "d12-p20",
          "contextLabel": "Platform log · Entry 19",
          "timestamp": "13 Mar 18:02:26",
          "actor": "p.tollerfield",
          "sourceIp": "10.20.0.41",
          "action": "SIGN IN",
          "target": "Limebox",
          "outcome": "REFUSED",
          "detail": "Third attempt. Caps lock"
        },
        {
          "pinId": "d12-p21",
          "contextLabel": "Platform log · Entry 20",
          "timestamp": "13 Mar 20:08:00",
          "actor": "system",
          "sourceIp": "10.20.0.5",
          "action": "OPEN VOTE",
          "target": "Relit Lamp",
          "outcome": "OK",
          "detail": "Four names"
        },
        {
          "pinId": "d12-p22",
          "contextLabel": "Platform log · Entry 21",
          "timestamp": "13 Mar 20:08:04",
          "actor": "cust-07",
          "sourceIp": "203.0.113.46",
          "action": "STREAM OPEN",
          "target": "live/relit",
          "outcome": "OK",
          "detail": "Refresh 60 seconds"
        },
        {
          "pinId": "d12-p23",
          "contextLabel": "Platform log · Entry 22",
          "timestamp": "13 Mar 20:25:00",
          "actor": "system",
          "sourceIp": "10.20.0.5",
          "action": "CLOSE VOTE",
          "target": "Relit Lamp",
          "outcome": "OK",
          "detail": "Gallery page sealed"
        },
        {
          "pinId": "d12-p24",
          "contextLabel": "Platform log · Entry 23",
          "timestamp": "13 Mar 20:34:11",
          "actor": "s.orpenwood + b.stannidge",
          "sourceIp": "10.20.0.9",
          "action": "OPEN RESULT",
          "target": "Relit Lamp",
          "outcome": "OK",
          "detail": "Printed once"
        },
        {
          "pinId": "d12-p25",
          "contextLabel": "Platform log · Entry 24",
          "timestamp": "13 Mar 20:45:00",
          "actor": "cust-07",
          "sourceIp": "203.0.113.46",
          "action": "STREAM END",
          "target": "live/relit",
          "outcome": "OK",
          "detail": "37 pages sent"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-13",
      "code": "BOOK-13",
      "title": "Enid’s Question Book",
      "subtitle": "The page for series 27",
      "categoryLabel": "SETTER’S NOTEBOOK",
      "date": "15 Mar 2027",
      "author": "Enid Quorndale",
      "headerNotePin": {
        "pinId": "d13-p01",
        "contextLabel": "Question book · Heading",
        "text": "Words are counted because Perry breathes at fifteen and turns purple at twenty-five. First six questions only, since those are the ones he rushes."
      },
      "columns": [
        "Set",
        "Locked",
        "Words in Q1 to Q6",
        "Changes",
        "Reserves"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Question book · Line A · number",
              "text": "2"
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Question book · Line A · locked",
              "text": "Fri 29 Jan, 17:31"
            },
            {
              "pinId": "d13-p04",
              "contextLabel": "Question book · Line A · words",
              "text": "14, 20, 17, 9, 18, 21"
            },
            {
              "pinId": "d13-p05",
              "contextLabel": "Question book · Line A · changes",
              "text": "None."
            },
            {
              "pinId": "d13-p06",
              "contextLabel": "Question book · Line A · reserves",
              "text": "Mine. Two yellow cards."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d13-p07",
              "contextLabel": "Question book · Line B · number",
              "text": "3"
            },
            {
              "pinId": "d13-p08",
              "contextLabel": "Question book · Line B · locked",
              "text": "Fri 5 Feb, 10:02"
            },
            {
              "pinId": "d13-p09",
              "contextLabel": "Question book · Line B · words",
              "text": "18, 11, 23, 7, 16, 20"
            },
            {
              "pinId": "d13-p10",
              "contextLabel": "Question book · Line B · changes",
              "text": "A comma in Q8."
            },
            {
              "pinId": "d13-p11",
              "contextLabel": "Question book · Line B · reserves",
              "text": "Mine. Locked in the morning because of Aunt Vi’s funeral at two."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d13-p12",
              "contextLabel": "Question book · Line C · number",
              "text": "4"
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Question book · Line C · locked",
              "text": "Fri 12 Feb, 17:48"
            },
            {
              "pinId": "d13-p14",
              "contextLabel": "Question book · Line C · words",
              "text": "12, 15, 24, 10, 19, 13"
            },
            {
              "pinId": "d13-p15",
              "contextLabel": "Question book · Line C · changes",
              "text": "None."
            },
            {
              "pinId": "d13-p16",
              "contextLabel": "Question book · Line C · reserves",
              "text": "Mine. Two yellow cards."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d13-p17",
              "contextLabel": "Question book · Line D · number",
              "text": "5"
            },
            {
              "pinId": "d13-p18",
              "contextLabel": "Question book · Line D · locked",
              "text": "Fri 19 Feb, 17:40"
            },
            {
              "pinId": "d13-p19",
              "contextLabel": "Question book · Line D · words",
              "text": "13, 22, 10, 17, 19, 12"
            },
            {
              "pinId": "d13-p20",
              "contextLabel": "Question book · Line D · changes",
              "text": "Q11, honey bee. On Wednesday I turned the wings into eyes. Woke on Friday and saw that I had left the four. It is five. Done."
            },
            {
              "pinId": "d13-p21",
              "contextLabel": "Question book · Line D · reserves",
              "text": "Mine. Two yellow cards."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d13-p22",
              "contextLabel": "Question book · Line E · number",
              "text": "6"
            },
            {
              "pinId": "d13-p23",
              "contextLabel": "Question book · Line E · locked",
              "text": "Fri 26 Feb, 17:15"
            },
            {
              "pinId": "d13-p24",
              "contextLabel": "Question book · Line E · words",
              "text": "16, 8, 21, 14, 23, 11"
            },
            {
              "pinId": "d13-p25",
              "contextLabel": "Question book · Line E · changes",
              "text": "None."
            },
            {
              "pinId": "d13-p26",
              "contextLabel": "Question book · Line E · reserves",
              "text": "Cordelia says I am to have help with these. R1 “What was the name of the first dog to orbit the Earth?” R2 “What color is an airplane’s flight recorder?”"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d13-p27",
              "contextLabel": "Question book · Line F · number",
              "text": "7"
            },
            {
              "pinId": "d13-p28",
              "contextLabel": "Question book · Line F · locked",
              "text": "Fri 5 Mar, 17:25"
            },
            {
              "pinId": "d13-p29",
              "contextLabel": "Question book · Line F · words",
              "text": "20, 13, 9, 24, 15, 18"
            },
            {
              "pinId": "d13-p30",
              "contextLabel": "Question book · Line F · changes",
              "text": "Q14, took out a duke."
            },
            {
              "pinId": "d13-p31",
              "contextLabel": "Question book · Line F · reserves",
              "text": "Help again. R1 “What is the tallest animal on the planet?” I ask you."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d13-p32",
              "contextLabel": "Question book · Line G · number",
              "text": "8"
            },
            {
              "pinId": "d13-p33",
              "contextLabel": "Question book · Line G · locked",
              "text": "Fri 12 Mar, 17:02"
            },
            {
              "pinId": "d13-p34",
              "contextLabel": "Question book · Line G · words",
              "text": "11, 19, 16, 22, 8, 17"
            },
            {
              "pinId": "d13-p35",
              "contextLabel": "Question book · Line G · changes",
              "text": "None."
            },
            {
              "pinId": "d13-p36",
              "contextLabel": "Question book · Line G · reserves",
              "text": "Help again. I have stopped reading them."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d13-p37",
              "contextLabel": "Question book · Line H · number",
              "text": "9"
            },
            {
              "pinId": "d13-p38",
              "contextLabel": "Question book · Line H · locked",
              "text": "Thu 18 Mar, 17:00 (to come)"
            },
            {
              "pinId": "d13-p39",
              "contextLabel": "Question book · Line H · words",
              "text": "–"
            },
            {
              "pinId": "d13-p40",
              "contextLabel": "Question book · Line H · changes",
              "text": "–"
            },
            {
              "pinId": "d13-p41",
              "contextLabel": "Question book · Line H · reserves",
              "text": "I have twelve yellow cards in my handbag if anybody wants them."
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-14",
      "code": "REH-14",
      "title": "Prompter Record: Dress Rehearsals",
      "subtitle": "Shows 1 to 8",
      "categoryLabel": "REHEARSAL RECORD",
      "date": "12 Mar 2027",
      "author": "Lottie Crannage",
      "headerNotePin": {
        "pinId": "d14-p01",
        "contextLabel": "Rehearsal record · Heading",
        "text": "Title on screen at every rehearsal: PRACTICE. The title is typed once at the start of the series. The practice set has ten questions, and the prompter shuffles them each week. It counts words to set its scroll speed."
      },
      "columns": [
        "For",
        "When",
        "Words, first six items",
        "People in the studio",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Rehearsal record · Line A · show",
              "text": "Show 1"
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Rehearsal record · Line A · when",
              "text": "Fri 22 Jan, 15:00"
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "Rehearsal record · Line A · words",
              "text": "15, 9, 21, 12, 17, 10"
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "Rehearsal record · Line A · people",
              "text": "11"
            },
            {
              "pinId": "d14-p06",
              "contextLabel": "Rehearsal record · Line A · remarks",
              "text": "Perry read “gaol” as “goal”."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p07",
              "contextLabel": "Rehearsal record · Line B · show",
              "text": "Show 2"
            },
            {
              "pinId": "d14-p08",
              "contextLabel": "Rehearsal record · Line B · when",
              "text": "Fri 29 Jan, 15:00"
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "Rehearsal record · Line B · words",
              "text": "13, 20, 7, 15, 10, 18"
            },
            {
              "pinId": "d14-p10",
              "contextLabel": "Rehearsal record · Line B · people",
              "text": "12"
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "Rehearsal record · Line B · remarks",
              "text": "The glass was dusty."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p12",
              "contextLabel": "Rehearsal record · Line C · show",
              "text": "Show 3"
            },
            {
              "pinId": "d14-p13",
              "contextLabel": "Rehearsal record · Line C · when",
              "text": "Fri 5 Feb, 15:00"
            },
            {
              "pinId": "d14-p14",
              "contextLabel": "Rehearsal record · Line C · words",
              "text": "18, 11, 23, 7, 16, 20"
            },
            {
              "pinId": "d14-p15",
              "contextLabel": "Rehearsal record · Line C · people",
              "text": "14"
            },
            {
              "pinId": "d14-p16",
              "contextLabel": "Rehearsal record · Line C · remarks",
              "text": "Two visitors from the channel."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p17",
              "contextLabel": "Rehearsal record · Line D · show",
              "text": "Show 4"
            },
            {
              "pinId": "d14-p18",
              "contextLabel": "Rehearsal record · Line D · when",
              "text": "Fri 12 Feb, 15:00"
            },
            {
              "pinId": "d14-p19",
              "contextLabel": "Rehearsal record · Line D · words",
              "text": "9, 17, 18, 21, 13, 7"
            },
            {
              "pinId": "d14-p20",
              "contextLabel": "Rehearsal record · Line D · people",
              "text": "11"
            },
            {
              "pinId": "d14-p21",
              "contextLabel": "Rehearsal record · Line D · remarks",
              "text": "Perry asked for better jokes."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d14-p22",
              "contextLabel": "Rehearsal record · Line E · show",
              "text": "Show 5"
            },
            {
              "pinId": "d14-p23",
              "contextLabel": "Rehearsal record · Line E · when",
              "text": "Fri 19 Feb, 15:00"
            },
            {
              "pinId": "d14-p24",
              "contextLabel": "Rehearsal record · Line E · words",
              "text": "20, 12, 15, 10, 9, 17"
            },
            {
              "pinId": "d14-p25",
              "contextLabel": "Rehearsal record · Line E · people",
              "text": "10"
            },
            {
              "pinId": "d14-p26",
              "contextLabel": "Rehearsal record · Line E · remarks",
              "text": "Quick. Perry says he knows it by heart."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d14-p27",
              "contextLabel": "Rehearsal record · Line F · show",
              "text": "Show 6"
            },
            {
              "pinId": "d14-p28",
              "contextLabel": "Rehearsal record · Line F · when",
              "text": "Fri 26 Feb, 15:00"
            },
            {
              "pinId": "d14-p29",
              "contextLabel": "Rehearsal record · Line F · words",
              "text": "7, 21, 13, 18, 12, 20"
            },
            {
              "pinId": "d14-p30",
              "contextLabel": "Rehearsal record · Line F · people",
              "text": "12"
            },
            {
              "pinId": "d14-p31",
              "contextLabel": "Rehearsal record · Line F · remarks",
              "text": "None."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d14-p32",
              "contextLabel": "Rehearsal record · Line G · show",
              "text": "Show 7"
            },
            {
              "pinId": "d14-p33",
              "contextLabel": "Rehearsal record · Line G · when",
              "text": "Fri 5 Mar, 15:00"
            },
            {
              "pinId": "d14-p34",
              "contextLabel": "Rehearsal record · Line G · words",
              "text": "10, 15, 17, 20, 21, 9"
            },
            {
              "pinId": "d14-p35",
              "contextLabel": "Rehearsal record · Line G · people",
              "text": "13"
            },
            {
              "pinId": "d14-p36",
              "contextLabel": "Rehearsal record · Line G · remarks",
              "text": "Den did all three stools in voices."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d14-p37",
              "contextLabel": "Rehearsal record · Line H · show",
              "text": "Show 8"
            },
            {
              "pinId": "d14-p38",
              "contextLabel": "Rehearsal record · Line H · when",
              "text": "Fri 12 Mar, 15:00"
            },
            {
              "pinId": "d14-p39",
              "contextLabel": "Rehearsal record · Line H · words",
              "text": "18, 13, 12, 7, 20, 15"
            },
            {
              "pinId": "d14-p40",
              "contextLabel": "Rehearsal record · Line H · people",
              "text": "12"
            },
            {
              "pinId": "d14-p41",
              "contextLabel": "Rehearsal record · Line H · remarks",
              "text": "None."
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-15",
      "code": "HOUSE-15",
      "title": "Neighbour’s Lamp: Studio Vote",
      "subtitle": "Shares by stool, shows 1 to 8",
      "categoryLabel": "STUDIO VOTE REPORT",
      "date": "14 Mar 2027",
      "author": "Limebox report",
      "headerNotePin": {
        "pinId": "d15-p01",
        "contextLabel": "Studio vote · Heading",
        "text": "Each stool’s share of the handsets counted, to one decimal place, so a row may be a tenth out. The window is fifteen seconds. The report gives shares only. Counts are cleared when the next show is loaded."
      },
      "columns": [
        "Show",
        "Stool one",
        "Stool two",
        "Stool three",
        "Lamp to"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Studio vote · Line A · show",
              "text": "Show 1"
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "Studio vote · Line A · stool one",
              "text": "46.7%"
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Studio vote · Line A · stool two",
              "text": "30.4%"
            },
            {
              "pinId": "d15-p05",
              "contextLabel": "Studio vote · Line A · stool three",
              "text": "23.0%"
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "Studio vote · Line A · lamp",
              "text": "One"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d15-p07",
              "contextLabel": "Studio vote · Line B · show",
              "text": "Show 2"
            },
            {
              "pinId": "d15-p08",
              "contextLabel": "Studio vote · Line B · stool one",
              "text": "34.8%"
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "Studio vote · Line B · stool two",
              "text": "20.7%"
            },
            {
              "pinId": "d15-p10",
              "contextLabel": "Studio vote · Line B · stool three",
              "text": "44.4%"
            },
            {
              "pinId": "d15-p11",
              "contextLabel": "Studio vote · Line B · lamp",
              "text": "Three"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d15-p12",
              "contextLabel": "Studio vote · Line C · show",
              "text": "Show 3"
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "Studio vote · Line C · stool one",
              "text": "28.1%"
            },
            {
              "pinId": "d15-p14",
              "contextLabel": "Studio vote · Line C · stool two",
              "text": "45.9%"
            },
            {
              "pinId": "d15-p15",
              "contextLabel": "Studio vote · Line C · stool three",
              "text": "25.9%"
            },
            {
              "pinId": "d15-p16",
              "contextLabel": "Studio vote · Line C · lamp",
              "text": "Two"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d15-p17",
              "contextLabel": "Studio vote · Line D · show",
              "text": "Show 4"
            },
            {
              "pinId": "d15-p18",
              "contextLabel": "Studio vote · Line D · stool one",
              "text": "37.0%"
            },
            {
              "pinId": "d15-p19",
              "contextLabel": "Studio vote · Line D · stool two",
              "text": "36.3%"
            },
            {
              "pinId": "d15-p20",
              "contextLabel": "Studio vote · Line D · stool three",
              "text": "26.7%"
            },
            {
              "pinId": "d15-p21",
              "contextLabel": "Studio vote · Line D · lamp",
              "text": "One"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d15-p22",
              "contextLabel": "Studio vote · Line E · show",
              "text": "Show 5"
            },
            {
              "pinId": "d15-p23",
              "contextLabel": "Studio vote · Line E · stool one",
              "text": "52.6%"
            },
            {
              "pinId": "d15-p24",
              "contextLabel": "Studio vote · Line E · stool two",
              "text": "29.6%"
            },
            {
              "pinId": "d15-p25",
              "contextLabel": "Studio vote · Line E · stool three",
              "text": "17.8%"
            },
            {
              "pinId": "d15-p26",
              "contextLabel": "Studio vote · Line E · lamp",
              "text": "One"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d15-p27",
              "contextLabel": "Studio vote · Line F · show",
              "text": "Show 6"
            },
            {
              "pinId": "d15-p28",
              "contextLabel": "Studio vote · Line F · stool one",
              "text": "32.6%"
            },
            {
              "pinId": "d15-p29",
              "contextLabel": "Studio vote · Line F · stool two",
              "text": "22.2%"
            },
            {
              "pinId": "d15-p30",
              "contextLabel": "Studio vote · Line F · stool three",
              "text": "45.2%"
            },
            {
              "pinId": "d15-p31",
              "contextLabel": "Studio vote · Line F · lamp",
              "text": "Three"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d15-p32",
              "contextLabel": "Studio vote · Line G · show",
              "text": "Show 7"
            },
            {
              "pinId": "d15-p33",
              "contextLabel": "Studio vote · Line G · stool one",
              "text": "30.4%"
            },
            {
              "pinId": "d15-p34",
              "contextLabel": "Studio vote · Line G · stool two",
              "text": "42.2%"
            },
            {
              "pinId": "d15-p35",
              "contextLabel": "Studio vote · Line G · stool three",
              "text": "27.4%"
            },
            {
              "pinId": "d15-p36",
              "contextLabel": "Studio vote · Line G · lamp",
              "text": "Two"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d15-p37",
              "contextLabel": "Studio vote · Line H · show",
              "text": "Show 8"
            },
            {
              "pinId": "d15-p38",
              "contextLabel": "Studio vote · Line H · stool one",
              "text": "34.1%"
            },
            {
              "pinId": "d15-p39",
              "contextLabel": "Studio vote · Line H · stool two",
              "text": "48.9%"
            },
            {
              "pinId": "d15-p40",
              "contextLabel": "Studio vote · Line H · stool three",
              "text": "17.0%"
            },
            {
              "pinId": "d15-p41",
              "contextLabel": "Studio vote · Line H · lamp",
              "text": "Two"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-16",
      "code": "KIT-16",
      "title": "Limebox Kit List",
      "subtitle": "Stage 2, Saltglaze Studios",
      "categoryLabel": "EQUIPMENT LIST",
      "date": "23 Jan 2027",
      "author": "Tunde Merriweald",
      "headerNotePin": {
        "pinId": "d16-p01",
        "contextLabel": "Kit list · Heading",
        "text": "Checked in for show 1 and not changed since. If it has a Pellwick sticker on it, please do not post it to the school in Crewe."
      },
      "columns": [
        "Item",
        "Number",
        "Where",
        "Notes"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Kit list · Line A · item",
              "text": "Buzzer"
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Kit list · Line A · number",
              "text": "4"
            },
            {
              "pinId": "d16-p04",
              "contextLabel": "Kit list · Line A · where",
              "text": "Three on stools, one spare"
            },
            {
              "pinId": "d16-p05",
              "contextLabel": "Kit list · Line A · notes",
              "text": "Lamp in the button lights when it is pressed."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d16-p06",
              "contextLabel": "Kit list · Line B · item",
              "text": "Base unit"
            },
            {
              "pinId": "d16-p07",
              "contextLabel": "Kit list · Line B · number",
              "text": "1"
            },
            {
              "pinId": "d16-p08",
              "contextLabel": "Kit list · Line B · where",
              "text": "Behind stool one"
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "Kit list · Line B · notes",
              "text": "Two aerials, A and B."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d16-p10",
              "contextLabel": "Kit list · Line C · item",
              "text": "Relay box"
            },
            {
              "pinId": "d16-p11",
              "contextLabel": "Kit list · Line C · number",
              "text": "1"
            },
            {
              "pinId": "d16-p12",
              "contextLabel": "Kit list · Line C · where",
              "text": "Back flat, by the bandstand"
            },
            {
              "pinId": "d16-p13",
              "contextLabel": "Kit list · Line C · notes",
              "text": "Repeats buzzer three for the base unit. Added on 16 January."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d16-p14",
              "contextLabel": "Kit list · Line D · item",
              "text": "Audience handset"
            },
            {
              "pinId": "d16-p15",
              "contextLabel": "Kit list · Line D · number",
              "text": "120"
            },
            {
              "pinId": "d16-p16",
              "contextLabel": "Kit list · Line D · where",
              "text": "Seat arms"
            },
            {
              "pinId": "d16-p17",
              "contextLabel": "Kit list · Line D · notes",
              "text": "Keys 1, 2 and 3. One answer each, the last key pressed. The desk switches the handsets on at 18:00."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d16-p18",
              "contextLabel": "Kit list · Line E · item",
              "text": "Charging rack"
            },
            {
              "pinId": "d16-p19",
              "contextLabel": "Kit list · Line E · number",
              "text": "1"
            },
            {
              "pinId": "d16-p20",
              "contextLabel": "Kit list · Line E · where",
              "text": "Handset cupboard"
            },
            {
              "pinId": "d16-p21",
              "contextLabel": "Kit list · Line E · notes",
              "text": "Fifteen bays for spares, all full."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d16-p22",
              "contextLabel": "Kit list · Line F · item",
              "text": "Show laptop"
            },
            {
              "pinId": "d16-p23",
              "contextLabel": "Kit list · Line F · number",
              "text": "2"
            },
            {
              "pinId": "d16-p24",
              "contextLabel": "Kit list · Line F · where",
              "text": "Show desk"
            },
            {
              "pinId": "d16-p25",
              "contextLabel": "Kit list · Line F · notes",
              "text": "Main and standby. Save keeps a draft on the main one. Publish copies it to both."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d16-p26",
              "contextLabel": "Kit list · Line G · item",
              "text": "Prompter"
            },
            {
              "pinId": "d16-p27",
              "contextLabel": "Kit list · Line G · number",
              "text": "1"
            },
            {
              "pinId": "d16-p28",
              "contextLabel": "Kit list · Line G · where",
              "text": "Lectern"
            },
            {
              "pinId": "d16-p29",
              "contextLabel": "Kit list · Line G · notes",
              "text": "Letters 50 mm high at the host’s request."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d16-p30",
              "contextLabel": "Kit list · Line H · item",
              "text": "Tape, black"
            },
            {
              "pinId": "d16-p31",
              "contextLabel": "Kit list · Line H · number",
              "text": "9"
            },
            {
              "pinId": "d16-p32",
              "contextLabel": "Kit list · Line H · where",
              "text": "Everywhere"
            },
            {
              "pinId": "d16-p33",
              "contextLabel": "Kit list · Line H · notes",
              "text": "Tunde’s. Do not borrow."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d16-p34",
              "contextLabel": "Kit list · Line I · item",
              "text": "Kettle"
            },
            {
              "pinId": "d16-p35",
              "contextLabel": "Kit list · Line I · number",
              "text": "1"
            },
            {
              "pinId": "d16-p36",
              "contextLabel": "Kit list · Line I · where",
              "text": "Green room"
            },
            {
              "pinId": "d16-p37",
              "contextLabel": "Kit list · Line I · notes",
              "text": "Not ours, but we fixed it."
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-17",
      "code": "VOTE-17",
      "title": "Relit Lamp: Viewers’ Vote",
      "subtitle": "Show 8, Saturday 13 March 2027",
      "categoryLabel": "VOTING REPORT",
      "date": "14 Mar 2027",
      "author": "Shanthi Orpenwood",
      "headerNotePin": {
        "pinId": "d17-p01",
        "contextLabel": "Viewers’ vote · Heading",
        "text": "Running totals on the hour clock. Vote opened 20:08:00 and closed 20:25:00. I turned my key at 20:34 with Bea beside me, and the page printed once. Perry read the name and the margin on air at 20:38. This is the first time I have seen the minutes in between."
      },
      "columns": [
        "At",
        "Farnshaw",
        "Breddyhoff",
        "Pellowdene",
        "Dallimund"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Viewers’ vote · Line A · time",
              "text": "20:12"
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Viewers’ vote · Line A · Farnshaw",
              "text": "6,020"
            },
            {
              "pinId": "d17-p04",
              "contextLabel": "Viewers’ vote · Line A · Breddyhoff",
              "text": "7,415"
            },
            {
              "pinId": "d17-p05",
              "contextLabel": "Viewers’ vote · Line A · Pellowdene",
              "text": "2,310"
            },
            {
              "pinId": "d17-p06",
              "contextLabel": "Viewers’ vote · Line A · Dallimund",
              "text": "1,104"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d17-p07",
              "contextLabel": "Viewers’ vote · Line B · time",
              "text": "20:16"
            },
            {
              "pinId": "d17-p08",
              "contextLabel": "Viewers’ vote · Line B · Farnshaw",
              "text": "13,390"
            },
            {
              "pinId": "d17-p09",
              "contextLabel": "Viewers’ vote · Line B · Breddyhoff",
              "text": "16,122"
            },
            {
              "pinId": "d17-p10",
              "contextLabel": "Viewers’ vote · Line B · Pellowdene",
              "text": "5,006"
            },
            {
              "pinId": "d17-p11",
              "contextLabel": "Viewers’ vote · Line B · Dallimund",
              "text": "2,480"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d17-p12",
              "contextLabel": "Viewers’ vote · Line C · time",
              "text": "20:20"
            },
            {
              "pinId": "d17-p13",
              "contextLabel": "Viewers’ vote · Line C · Farnshaw",
              "text": "21,874"
            },
            {
              "pinId": "d17-p14",
              "contextLabel": "Viewers’ vote · Line C · Breddyhoff",
              "text": "25,660"
            },
            {
              "pinId": "d17-p15",
              "contextLabel": "Viewers’ vote · Line C · Pellowdene",
              "text": "8,190"
            },
            {
              "pinId": "d17-p16",
              "contextLabel": "Viewers’ vote · Line C · Dallimund",
              "text": "4,015"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d17-p17",
              "contextLabel": "Viewers’ vote · Line D · time",
              "text": "20:22"
            },
            {
              "pinId": "d17-p18",
              "contextLabel": "Viewers’ vote · Line D · Farnshaw",
              "text": "27,015"
            },
            {
              "pinId": "d17-p19",
              "contextLabel": "Viewers’ vote · Line D · Breddyhoff",
              "text": "31,204"
            },
            {
              "pinId": "d17-p20",
              "contextLabel": "Viewers’ vote · Line D · Pellowdene",
              "text": "10,002"
            },
            {
              "pinId": "d17-p21",
              "contextLabel": "Viewers’ vote · Line D · Dallimund",
              "text": "4,990"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d17-p22",
              "contextLabel": "Viewers’ vote · Line E · time",
              "text": "20:23"
            },
            {
              "pinId": "d17-p23",
              "contextLabel": "Viewers’ vote · Line E · Farnshaw",
              "text": "29,960"
            },
            {
              "pinId": "d17-p24",
              "contextLabel": "Viewers’ vote · Line E · Breddyhoff",
              "text": "34,101"
            },
            {
              "pinId": "d17-p25",
              "contextLabel": "Viewers’ vote · Line E · Pellowdene",
              "text": "10,911"
            },
            {
              "pinId": "d17-p26",
              "contextLabel": "Viewers’ vote · Line E · Dallimund",
              "text": "5,470"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d17-p27",
              "contextLabel": "Viewers’ vote · Line F · time",
              "text": "20:24"
            },
            {
              "pinId": "d17-p28",
              "contextLabel": "Viewers’ vote · Line F · Farnshaw",
              "text": "35,112"
            },
            {
              "pinId": "d17-p29",
              "contextLabel": "Viewers’ vote · Line F · Breddyhoff",
              "text": "37,480"
            },
            {
              "pinId": "d17-p30",
              "contextLabel": "Viewers’ vote · Line F · Pellowdene",
              "text": "11,960"
            },
            {
              "pinId": "d17-p31",
              "contextLabel": "Viewers’ vote · Line F · Dallimund",
              "text": "6,002"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d17-p32",
              "contextLabel": "Viewers’ vote · Line G · time",
              "text": "20:25"
            },
            {
              "pinId": "d17-p33",
              "contextLabel": "Viewers’ vote · Line G · Farnshaw",
              "text": "41,208"
            },
            {
              "pinId": "d17-p34",
              "contextLabel": "Viewers’ vote · Line G · Breddyhoff",
              "text": "40,377"
            },
            {
              "pinId": "d17-p35",
              "contextLabel": "Viewers’ vote · Line G · Pellowdene",
              "text": "12,904"
            },
            {
              "pinId": "d17-p36",
              "contextLabel": "Viewers’ vote · Line G · Dallimund",
              "text": "6,511"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d17-p37",
              "contextLabel": "Viewers’ vote · Line H · time",
              "text": "After 20:25"
            },
            {
              "pinId": "d17-p38",
              "contextLabel": "Viewers’ vote · Line H · Farnshaw",
              "text": "1,866 late votes, all refused, none charged"
            },
            {
              "pinId": "d17-p39",
              "contextLabel": "Viewers’ vote · Line H · Breddyhoff",
              "text": "–"
            },
            {
              "pinId": "d17-p40",
              "contextLabel": "Viewers’ vote · Line H · Pellowdene",
              "text": "–"
            },
            {
              "pinId": "d17-p41",
              "contextLabel": "Viewers’ vote · Line H · Dallimund",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d17-p42",
              "contextLabel": "Viewers’ vote · Line I · time",
              "text": "Clip replayed at"
            },
            {
              "pinId": "d17-p43",
              "contextLabel": "Viewers’ vote · Line I · Farnshaw",
              "text": "20:23, singing to the cat"
            },
            {
              "pinId": "d17-p44",
              "contextLabel": "Viewers’ vote · Line I · Breddyhoff",
              "text": "20:15"
            },
            {
              "pinId": "d17-p45",
              "contextLabel": "Viewers’ vote · Line I · Pellowdene",
              "text": "20:18"
            },
            {
              "pinId": "d17-p46",
              "contextLabel": "Viewers’ vote · Line I · Dallimund",
              "text": "20:20"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-18",
      "code": "ODDS-18",
      "title": "Relit Lamp Prices, 13 March",
      "subtitle": "Copied from a public page by a viewer",
      "categoryLabel": "PRICE BOARD COPY",
      "date": "14 Mar 2027",
      "author": "Gwilym Trefusket",
      "headerNotePin": {
        "pinId": "d18-p01",
        "contextLabel": "Price board · Heading",
        "text": "Pennifold Racing, odds.pennifold.example. “Who will be relit?” I had it open beside the television, as I had nothing else to do with my Saturday. Times are from the page. G. Trefusket."
      },
      "columns": [
        "Time",
        "Farnshaw",
        "Breddyhoff",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Price board · Line A · time",
              "text": "20:08"
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Price board · Line A · Farnshaw",
              "text": "2 to 1"
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Price board · Line A · Breddyhoff",
              "text": "Evens"
            },
            {
              "pinId": "d18-p05",
              "contextLabel": "Price board · Line A · remark",
              "text": "Market opens"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d18-p06",
              "contextLabel": "Price board · Line B · time",
              "text": "20:14"
            },
            {
              "pinId": "d18-p07",
              "contextLabel": "Price board · Line B · Farnshaw",
              "text": "5 to 2"
            },
            {
              "pinId": "d18-p08",
              "contextLabel": "Price board · Line B · Breddyhoff",
              "text": "4 to 6"
            },
            {
              "pinId": "d18-p09",
              "contextLabel": "Price board · Line B · remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d18-p10",
              "contextLabel": "Price board · Line C · time",
              "text": "20:22"
            },
            {
              "pinId": "d18-p11",
              "contextLabel": "Price board · Line C · Farnshaw",
              "text": "3 to 1"
            },
            {
              "pinId": "d18-p12",
              "contextLabel": "Price board · Line C · Breddyhoff",
              "text": "1 to 2"
            },
            {
              "pinId": "d18-p13",
              "contextLabel": "Price board · Line C · remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d18-p14",
              "contextLabel": "Price board · Line D · time",
              "text": "20:24"
            },
            {
              "pinId": "d18-p15",
              "contextLabel": "Price board · Line D · Farnshaw",
              "text": "6 to 4"
            },
            {
              "pinId": "d18-p16",
              "contextLabel": "Price board · Line D · Breddyhoff",
              "text": "8 to 11"
            },
            {
              "pinId": "d18-p17",
              "contextLabel": "Price board · Line D · remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d18-p18",
              "contextLabel": "Price board · Line E · time",
              "text": "20:26"
            },
            {
              "pinId": "d18-p19",
              "contextLabel": "Price board · Line E · Farnshaw",
              "text": "1 to 10"
            },
            {
              "pinId": "d18-p20",
              "contextLabel": "Price board · Line E · Breddyhoff",
              "text": "6 to 1"
            },
            {
              "pinId": "d18-p21",
              "contextLabel": "Price board · Line E · remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d18-p22",
              "contextLabel": "Price board · Line F · time",
              "text": "20:29"
            },
            {
              "pinId": "d18-p23",
              "contextLabel": "Price board · Line F · Farnshaw",
              "text": "1 to 25"
            },
            {
              "pinId": "d18-p24",
              "contextLabel": "Price board · Line F · Breddyhoff",
              "text": "20 to 1"
            },
            {
              "pinId": "d18-p25",
              "contextLabel": "Price board · Line F · remark",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d18-p26",
              "contextLabel": "Price board · Line G · time",
              "text": "20:31"
            },
            {
              "pinId": "d18-p27",
              "contextLabel": "Price board · Line G · Farnshaw",
              "text": "–"
            },
            {
              "pinId": "d18-p28",
              "contextLabel": "Price board · Line G · Breddyhoff",
              "text": "–"
            },
            {
              "pinId": "d18-p29",
              "contextLabel": "Price board · Line G · remark",
              "text": "No more bets"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d18-p30",
              "contextLabel": "Price board · Line H · time",
              "text": "20:39"
            },
            {
              "pinId": "d18-p31",
              "contextLabel": "Price board · Line H · Farnshaw",
              "text": "Paid"
            },
            {
              "pinId": "d18-p32",
              "contextLabel": "Price board · Line H · Breddyhoff",
              "text": "–"
            },
            {
              "pinId": "d18-p33",
              "contextLabel": "Price board · Line H · remark",
              "text": "Settled"
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-19",
      "code": "FLOOR-19",
      "title": "Floor Manager’s Show Reports",
      "subtitle": "Shows 3 to 8",
      "categoryLabel": "SHOW REPORTS",
      "date": "14 Mar 2027",
      "author": "Bea Stannidge",
      "meetingLocation": "Stage 2, written in the car park",
      "attendeesPin": {
        "pinId": "d19-p01",
        "contextLabel": "Show reports · Heading",
        "text": "One page after each show, for Cordelia. House full at 120 on all six nights. Nobody has ever replied to one of these."
      },
      "agendaItems": [
        {
          "heading": "Show 3, 6 February",
          "entries": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Show reports · Show 3 on Perry",
              "text": "Perry word perfect from the first lamp. Hardly looked at the glass. Says it is his grandmother."
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Show reports · Show 3 on the hat",
              "text": "Hat for the stool draw now has a moth in it. Enid says the moth can stay."
            }
          ]
        },
        {
          "heading": "Show 4, 13 February",
          "entries": [
            {
              "pinId": "d19-p04",
              "contextLabel": "Show reports · Show 4 on noise",
              "text": "When the house voted, the handset cupboard went off as well, a whole row of little beeps. I hung my coat over the door for the rest of the night."
            },
            {
              "pinId": "d19-p05",
              "contextLabel": "Show reports · Show 4 on Marjorie",
              "text": "Mrs Huxtaple, stool two, went out by one lamp and shook hands with the boom operator. She is seventy-eight. She has sent a cake."
            }
          ]
        },
        {
          "heading": "Show 5, 20 February",
          "entries": [
            {
              "pinId": "d19-p06",
              "contextLabel": "Show reports · Show 5 on the laptop",
              "text": "19:52, somebody kicked a lead and the desk went dark. The other laptop picked up inside a line of Perry’s. Lovely."
            },
            {
              "pinId": "d19-p07",
              "contextLabel": "Show reports · Show 5 on the bees",
              "text": "Q11. Leon Sprackett said five, Perry said four, the house said ooh. Shanthi cut open the paper pack in the break and it said five. He had his lamp back before the credits. Perry blamed Enid on air. Enid has not come to the pub since."
            },
            {
              "pinId": "d19-p08",
              "contextLabel": "Show reports · Show 5 on seals",
              "text": "The seal on that pack was 2210. My sheet from Thursday says 2209."
            }
          ]
        },
        {
          "heading": "Show 6, 27 February",
          "entries": [
            {
              "pinId": "d19-p09",
              "contextLabel": "Show reports · Show 6 on the tie",
              "text": "Level at seven. The reserve came up late and Perry read it as it landed. Two lamps, as near together as I ever saw. The base said stool one. Mr Trefusket stayed on his stool and looked at his button until I went and got him."
            }
          ]
        },
        {
          "heading": "Show 7, 6 March",
          "entries": [
            {
              "pinId": "d19-p10",
              "contextLabel": "Show reports · Show 7 on Desmond",
              "text": "Desmond Akerwhite had stool two in his heat and has stool one tonight. A different man. He gives the Alderman a little nod before each question. They all do from there."
            },
            {
              "pinId": "d19-p11",
              "contextLabel": "Show reports · Show 7 on the envelope",
              "text": "Perry said “as my grandmother used to say” eight times. Lottie takes the pot. Ravi says she was feeding him cues."
            }
          ]
        },
        {
          "heading": "Show 8, 13 March",
          "entries": [
            {
              "pinId": "d19-p12",
              "contextLabel": "Show reports · Show 8 on the result",
              "text": "Stood with Shanthi for the key at 20:34. One sheet out of the printer, folded, straight into Perry’s inside pocket. She would not even tell me with her eyebrows."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d19-p13",
          "contextLabel": "Show reports · To do, coat",
          "text": "Get my coat cleaned. Cat hair."
        },
        {
          "pinId": "d19-p14",
          "contextLabel": "Show reports · To do, hinge",
          "text": "Ask Florian if the cat’s window can be shut for the final. Expect tears."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-20",
      "code": "SHOT-20",
      "title": "Continuity Sheets",
      "subtitle": "Marked shots for the repeat edit",
      "categoryLabel": "CONTINUITY",
      "date": "14 Mar 2027",
      "author": "Mags Ottershaw",
      "headerNotePin": {
        "pinId": "d20-p01",
        "contextLabel": "Continuity · Heading",
        "text": "Twenty-five frames to the second. Frame numbers start again at each camera change. If I have written it down it is because somebody will notice."
      },
      "columns": [
        "Show",
        "Clock",
        "Shot",
        "Note"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d20-p02",
              "contextLabel": "Continuity · Line A · show",
              "text": "2"
            },
            {
              "pinId": "d20-p03",
              "contextLabel": "Continuity · Line A · clock",
              "text": "19:43"
            },
            {
              "pinId": "d20-p04",
              "contextLabel": "Continuity · Line A · shot",
              "text": "Camera 3, Alderman’s window"
            },
            {
              "pinId": "d20-p05",
              "contextLabel": "Continuity · Line A · note",
              "text": "Pale lines on the glass above his head. They come up just before Perry speaks and go when the lamp is lit."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d20-p06",
              "contextLabel": "Continuity · Line B · show",
              "text": "2"
            },
            {
              "pinId": "d20-p07",
              "contextLabel": "Continuity · Line B · clock",
              "text": "20:12"
            },
            {
              "pinId": "d20-p08",
              "contextLabel": "Continuity · Line B · shot",
              "text": "Perry, close"
            },
            {
              "pinId": "d20-p09",
              "contextLabel": "Continuity · Line B · note",
              "text": "Scarf over left shoulder. Was right shoulder at 19:40."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d20-p10",
              "contextLabel": "Continuity · Line C · show",
              "text": "3"
            },
            {
              "pinId": "d20-p11",
              "contextLabel": "Continuity · Line C · clock",
              "text": "19:37"
            },
            {
              "pinId": "d20-p12",
              "contextLabel": "Continuity · Line C · shot",
              "text": "Camera 3, Alderman’s window"
            },
            {
              "pinId": "d20-p13",
              "contextLabel": "Continuity · Line C · note",
              "text": "The lines again. Florian says moonlight. It is a studio."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d20-p14",
              "contextLabel": "Continuity · Line D · show",
              "text": "4"
            },
            {
              "pinId": "d20-p15",
              "contextLabel": "Continuity · Line D · clock",
              "text": "19:50"
            },
            {
              "pinId": "d20-p16",
              "contextLabel": "Continuity · Line D · shot",
              "text": "Wide"
            },
            {
              "pinId": "d20-p17",
              "contextLabel": "Continuity · Line D · note",
              "text": "Boom shadow on the bakery. Keep, it looks like a bird."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d20-p18",
              "contextLabel": "Continuity · Line E · show",
              "text": "5"
            },
            {
              "pinId": "d20-p19",
              "contextLabel": "Continuity · Line E · clock",
              "text": "19:54"
            },
            {
              "pinId": "d20-p20",
              "contextLabel": "Continuity · Line E · shot",
              "text": "Leon, close"
            },
            {
              "pinId": "d20-p21",
              "contextLabel": "Continuity · Line E · note",
              "text": "Holds up five fingers. Good for the trailer."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d20-p22",
              "contextLabel": "Continuity · Line F · show",
              "text": "6"
            },
            {
              "pinId": "d20-p23",
              "contextLabel": "Continuity · Line F · clock",
              "text": "20:21"
            },
            {
              "pinId": "d20-p24",
              "contextLabel": "Continuity · Line F · shot",
              "text": "Tie-break, wide shot"
            },
            {
              "pinId": "d20-p25",
              "contextLabel": "Continuity · Line F · note",
              "text": "Frame 1187: button three lit, button one dark. Frame 1188: both lit."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d20-p26",
              "contextLabel": "Continuity · Line G · show",
              "text": "6"
            },
            {
              "pinId": "d20-p27",
              "contextLabel": "Continuity · Line G · clock",
              "text": "20:22"
            },
            {
              "pinId": "d20-p28",
              "contextLabel": "Continuity · Line G · shot",
              "text": "Gwilym, close"
            },
            {
              "pinId": "d20-p29",
              "contextLabel": "Continuity · Line G · note",
              "text": "Holds eleven seconds. Too sad to use."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d20-p30",
              "contextLabel": "Continuity · Line H · show",
              "text": "7"
            },
            {
              "pinId": "d20-p31",
              "contextLabel": "Continuity · Line H · clock",
              "text": "19:33"
            },
            {
              "pinId": "d20-p32",
              "contextLabel": "Continuity · Line H · shot",
              "text": "Camera 3, Alderman’s window"
            },
            {
              "pinId": "d20-p33",
              "contextLabel": "Continuity · Line H · note",
              "text": "Lines, four rows this time. Ask if we can lose them for the repeat."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d20-p34",
              "contextLabel": "Continuity · Line I · show",
              "text": "7"
            },
            {
              "pinId": "d20-p35",
              "contextLabel": "Continuity · Line I · clock",
              "text": "20:01"
            },
            {
              "pinId": "d20-p36",
              "contextLabel": "Continuity · Line I · shot",
              "text": "Town clock"
            },
            {
              "pinId": "d20-p37",
              "contextLabel": "Continuity · Line I · note",
              "text": "Hands at 7.30. A viewer has written in about this since 2003."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d20-p38",
              "contextLabel": "Continuity · Line J · show",
              "text": "8"
            },
            {
              "pinId": "d20-p39",
              "contextLabel": "Continuity · Line J · clock",
              "text": "19:41"
            },
            {
              "pinId": "d20-p40",
              "contextLabel": "Continuity · Line J · shot",
              "text": "Two and three, wide shot"
            },
            {
              "pinId": "d20-p41",
              "contextLabel": "Continuity · Line J · note",
              "text": "Frame 0642: button three lit, button two dark. Frame 0643: both lit."
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d20-p42",
              "contextLabel": "Continuity · Line K · show",
              "text": "8"
            },
            {
              "pinId": "d20-p43",
              "contextLabel": "Continuity · Line K · clock",
              "text": "20:38"
            },
            {
              "pinId": "d20-p44",
              "contextLabel": "Continuity · Line K · shot",
              "text": "Perry opens the sheet"
            },
            {
              "pinId": "d20-p45",
              "contextLabel": "Continuity · Line K · note",
              "text": "Paper upside down for one second. Lovely, keep."
            }
          ]
        }
      ]
    },
    {
      "kind": "brief",
      "id": "doc-21",
      "code": "FORM-21",
      "title": "Contestant Form: Odile Farnshaw",
      "subtitle": "Filled in on the contestant app",
      "categoryLabel": "CONTESTANT FORM",
      "date": "12 Nov 2026",
      "author": "Odile Farnshaw",
      "fromRole": "Odile Farnshaw, applicant",
      "toRole": "Tansy Row contestants team",
      "metadataRows": [
        {
          "label": "Occupation",
          "valuePin": {
            "pinId": "d21-p01",
            "contextLabel": "Contestant form · Occupation",
            "text": "Piano tuner, Todmorden. Thirty-four"
          }
        },
        {
          "label": "Connections with the programme",
          "valuePin": {
            "pinId": "d21-p02",
            "contextLabel": "Contestant form · Connections",
            "text": "None. I wrote to Perry when I was nine and he sent me a button."
          }
        },
        {
          "label": "Prize plans",
          "valuePin": {
            "pinId": "d21-p03",
            "contextLabel": "Contestant form · Prize plans",
            "text": "A van that starts. A concert piano for the school where I tune the bad one."
          }
        },
        {
          "label": "Agreed",
          "valuePin": {
            "pinId": "d21-p04",
            "contextLabel": "Contestant form · Date signed",
            "text": "12 November 2026"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d21-p05",
          "contextLabel": "Contestant form · About you",
          "text": "I am good at kings, birds and hymns and bad at sport. I listen to the end of things, which is a habit from work. My friends say I am the slowest quick person they know."
        },
        {
          "pinId": "d21-p06",
          "contextLabel": "Contestant form · Health answer",
          "text": "I have photosensitive epilepsy. No seizure for six years. I take a tablet at eight in the evening and I should not have flashing light near me. I would like as few people as possible to know, please. I have lost work over it."
        },
        {
          "pinId": "d21-p07",
          "contextLabel": "Contestant form · Health notice",
          "text": "Printed under the box: your answer here is read by our chaperone and our first aider, so that they can look after you. It is not shared with anyone else."
        },
        {
          "pinId": "d21-p08",
          "contextLabel": "Contestant form · Anything else",
          "text": "May I say hello to the cat?"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-22",
      "code": "CALL-22",
      "title": "Green Room Call Sheet",
      "subtitle": "The final, Saturday 20 March 2027",
      "categoryLabel": "CALL SHEET",
      "date": "15 Mar 2027",
      "author": "Limebox, from contestant app",
      "meetingLocation": "Saltglaze Studios, stage 2",
      "attendeesPin": {
        "pinId": "d22-p01",
        "contextLabel": "Call sheet · Sent to",
        "text": "List B, by email, Monday at noon. Corrections to the production office."
      },
      "agendaItems": [
        {
          "heading": "Cars",
          "entries": [
            {
              "pinId": "d22-p02",
              "contextLabel": "Call sheet · First car",
              "text": "Den, 15:40: Bramble House, Fettle Row, for Enid and the parrot."
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "Call sheet · Second car",
              "text": "Den, 16:50: railway station, for D. Akerwhite, I. Corrowby and O. Farnshaw. Joyce travels with them."
            }
          ]
        },
        {
          "heading": "Contestants: app field NEEDS",
          "entries": [
            {
              "pinId": "d22-p04",
              "contextLabel": "Call sheet · D. Akerwhite",
              "text": "Chair with arms, left hip. Speak to his right side, the left aid is for show."
            },
            {
              "pinId": "d22-p05",
              "contextLabel": "Call sheet · I. Corrowby",
              "text": "No wine in the green room while she is there. Two years in May."
            },
            {
              "pinId": "d22-p06",
              "contextLabel": "Call sheet · O. Farnshaw",
              "text": "No strobe or flash on the walk-on. Tablet at 20:00, Ravi to stand by."
            }
          ]
        },
        {
          "heading": "Food",
          "entries": [
            {
              "pinId": "d22-p07",
              "contextLabel": "Call sheet · Supper",
              "text": "Cheese and onion pie at 17:30. Perry has his after the show or not at all."
            },
            {
              "pinId": "d22-p08",
              "contextLabel": "Call sheet · Cake",
              "text": "Mrs Huxtaple’s second fruitcake arrives on Friday. Do not let Cordelia throw it away."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d22-p09",
          "contextLabel": "Call sheet · Clothes",
          "text": "No green, no peacock feathers, no whistling."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-23",
      "code": "POST-23",
      "title": "Letters From Viewers",
      "subtitle": "Five out of two hundred and six",
      "categoryLabel": "VIEWERS’ POST",
      "date": "15 Mar 2027",
      "author": "Production office",
      "messages": [
        {
          "messageId": "m-1",
          "from": "Jean Abbotwray, Crewe",
          "to": "Tansy Row <post@muffineer.example>",
          "sentAt": "Sunday 7 March 2027",
          "subject": "The cat",
          "headerPin": {
            "pinId": "d23-p01",
            "contextLabel": "Viewers’ letters · Mrs Abbotwray writes",
            "text": "Jean Abbotwray, Crewe to Tansy Row, Sunday 7 March 2027: The cat"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p02",
              "contextLabel": "Viewers’ letters · Mrs Abbotwray on Teddy",
              "text": "My grandson Teddy is seven and has just got the hang of reading. On Saturday he told me the cat had subtitles. I said cats do not. He got off the settee and put his nose to the set, and he was cross with me because they never stay up long enough for him to finish."
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "Viewers’ letters · Mrs Abbotwray on size",
              "text": "We have a very large television, from my late husband’s compensation. Are the subtitles for deaf cats? He would like to know."
            }
          ]
        },
        {
          "messageId": "m-2",
          "from": "Canon Hubert Lissomer, Ludlow",
          "to": "Tansy Row <post@muffineer.example>",
          "sentAt": "Sunday 21 February 2027",
          "subject": "FIVE",
          "headerPin": {
            "pinId": "d23-p04",
            "contextLabel": "Viewers’ letters · Canon Lissomer writes",
            "text": "Canon Hubert Lissomer, Ludlow to Tansy Row, Sunday 21 February 2027: FIVE"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p05",
              "contextLabel": "Viewers’ letters · Canon Lissomer on bees",
              "text": "A honey bee has five eyes. Two large and three small. I have kept bees for forty years and they have looked at me with all of them. Your host said four, and then he laughed at the lady who sets the questions. She has never been wrong before, and I have been waiting."
            }
          ]
        },
        {
          "messageId": "m-3",
          "from": "Sheila Grotterick, The Dropped Stitch, Leek",
          "to": "Tansy Row <post@muffineer.example>",
          "sentAt": "Monday 1 March 2027",
          "subject": "That dog",
          "headerPin": {
            "pinId": "d23-p06",
            "contextLabel": "Viewers’ letters · Sheila Grotterick writes",
            "text": "Sheila Grotterick, The Dropped Stitch, Leek to Tansy Row, Monday 1 March 2027: That dog"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p07",
              "contextLabel": "Viewers’ letters · Sheila Grotterick on the dog",
              "text": "We had your tie-break on in the bar and my brother-in-law shouted “Laika” before your Perry had got as far as the Earth. He says he had had that dog off the quiz machine by the toilets on the Wednesday, and lost a pound on it. Eleven witnesses, some of them sober."
            }
          ]
        },
        {
          "messageId": "m-4",
          "from": "Kev Threlfold, Barrow-in-Furness",
          "to": "Tansy Row <post@muffineer.example>",
          "sentAt": "Saturday 13 March 2027, 20:51",
          "subject": "ROBBED",
          "headerPin": {
            "pinId": "d23-p08",
            "contextLabel": "Viewers’ letters · Kev Threlfold writes",
            "text": "Kev Threlfold, Barrow-in-Furness to Tansy Row, Saturday 13 March 2027, 20:51: ROBBED"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p09",
              "contextLabel": "Viewers’ letters · Kev Threlfold on his vote",
              "text": "I voted for Callum at 20:26 and your app said too late, no charge. Perry said he lost by eight hundred. How many more did you bin? I want an enquiry and I want my 35p, except you did not take it."
            }
          ]
        },
        {
          "messageId": "m-5",
          "from": "Marjorie Huxtaple, Buxton",
          "to": "Tansy Row <post@muffineer.example>",
          "sentAt": "Tuesday 16 February 2027",
          "subject": "Thank you",
          "headerPin": {
            "pinId": "d23-p10",
            "contextLabel": "Viewers’ letters · Marjorie Huxtaple writes",
            "text": "Marjorie Huxtaple, Buxton to Tansy Row, Tuesday 16 February 2027: Thank you"
          },
          "bodyParagraphs": [
            {
              "pinId": "d23-p11",
              "contextLabel": "Viewers’ letters · Marjorie Huxtaple says thank you",
              "text": "What a lovely evening. I was sorry about the neighbour vote, as so many in the front row had put me down and told me so afterwards. But one lamp is one lamp. Callum is a dear boy. The cake wants eating by Easter."
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-24",
      "code": "TERMS-24",
      "title": "Pellwick Live: Terms of Service",
      "subtitle": "Attached to the draft contract",
      "categoryLabel": "SUPPLIER TERMS",
      "date": "1 Mar 2027",
      "author": "Pellwick Live Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d24-p01",
          "contextLabel": "Terms · Version",
          "text": "Issue 6, 1 March 2027"
        },
        "ownerPin": {
          "pinId": "d24-p02",
          "contextLabel": "Terms · Owner",
          "text": "Saffron Pikehurst"
        },
        "reviewCyclePin": {
          "pinId": "d24-p03",
          "contextLabel": "Terms · Review",
          "text": "Every March"
        },
        "classificationPin": {
          "pinId": "d24-p04",
          "contextLabel": "Terms · Who may see it",
          "text": "Customers"
        }
      },
      "sections": [
        {
          "number": "2",
          "heading": "The service",
          "clauses": [
            {
              "pinId": "d24-p05",
              "contextLabel": "Terms · 2.1 parts",
              "text": "Vault, prompter, buzzers, studio handsets, viewers’ vote and app may be taken together or one at a time."
            },
            {
              "pinId": "d24-p06",
              "contextLabel": "Terms · 2.4 settings",
              "text": "Pellwick will change a setting within one working day of a written request."
            }
          ]
        },
        {
          "number": "5",
          "heading": "Content",
          "clauses": [
            {
              "pinId": "d24-p07",
              "contextLabel": "Terms · 5.2 top-ups",
              "text": "Where a set is short, Pellwick may supply items from a partner’s library. Licences for such items are not exclusive."
            }
          ]
        },
        {
          "number": "8",
          "heading": "Information",
          "clauses": [
            {
              "pinId": "d24-p08",
              "contextLabel": "Terms · 8.1 personal data",
              "text": "Pellwick handles personal data only on the customer’s written instructions, and deletes it 30 days after the last show."
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "Terms · 8.3 engagement figures",
              "text": "Pellwick may supply engagement figures to its data customers as they arise. These hold no names or telephone numbers."
            }
          ]
        },
        {
          "number": "11",
          "heading": "Ending",
          "clauses": [
            {
              "pinId": "d24-p10",
              "contextLabel": "Terms · 11.1 notice",
              "text": "Either side may end the contract on 60 days’ notice, or at once for a serious failure that is not put right in 7 days."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d24-p11",
          "contextLabel": "Terms · Issue note",
          "text": "Issue 6 adds 8.3, and two new data customers: cust-06 (shop footfall) and cust-07 (sporting and novelty prices)."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-11",
      "title": "Buzzer log extracts",
      "providerName": "Pellwick, Show Engineer",
      "description": "Presses picked from five shows, with times.",
      "slotCost": 2
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "Limebox activity log",
      "providerName": "Pellwick, Prompter and Desk",
      "description": "Entries from January to March for all parts of the system.",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "The setter’s notebook",
      "providerName": "Muffineer, Question Setter",
      "description": "One page for this series, in ink.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "Dress rehearsal record",
      "providerName": "Pellwick, Prompter and Desk",
      "description": "One line for each Friday.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "Neighbour’s Lamp report",
      "providerName": "Pellwick, Limebox",
      "description": "Shares for the three stools in eight shows.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "Equipment list",
      "providerName": "Pellwick, Show Engineer",
      "description": "What was brought into the studio in January.",
      "slotCost": 2
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "Viewers’ vote report",
      "providerName": "Muffineer, Compliance",
      "description": "Totals for the four names in show 8.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "Bookmaker’s price board",
      "providerName": "Muffineer, Compliance",
      "description": "A viewer’s copy of a public page.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "Floor manager’s reports",
      "providerName": "Muffineer, Floor Manager",
      "description": "Six pages, one after each show.",
      "slotCost": 2
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "Continuity marks",
      "providerName": "Muffineer, Continuity",
      "description": "Shots marked for the repeat edit.",
      "slotCost": 2
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "A finalist’s application",
      "providerName": "Muffineer, Compliance",
      "description": "The form Odile Farnshaw filled in last November.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "Green room sheet for Saturday",
      "providerName": "Muffineer, Production office",
      "description": "Cars, food and names for the final.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-23",
      "title": "Viewers’ letters",
      "providerName": "Muffineer, Production office",
      "description": "Five letters, chosen by whoever opens the post.",
      "slotCost": 2
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "Pellwick terms of service",
      "providerName": "Pellwick, Founder",
      "description": "The small print of the draft contract.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Perry Tollerfield",
      "role": "Host",
      "organisation": "Muffineer Television Ltd",
      "location": "Dressing room 1",
      "tileAccent": "amber",
      "portraitVariant": 4,
      "slotCost": 2,
      "bio": "Sixty-six. Has walked through the painted arch with his left foot first since 2001. Was married to the question setter for eleven months and has never got over her commas.",
      "openingLine": "Come in, sit down, not on the scarf. Is it about the final or is it about Enid?",
      "defaultPinReaction": "Darling, I only read what I am given. Ask somebody with a clipboard.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What do you remember about show three?",
          "response": "I was magnificent. I knew each one a second before the glass lit up. It came to me like a tune. My grandmother had the sight, in Rhyl, and I always wondered if it would skip to me. It has not come back since.",
          "responsePinId": "p01-qp01",
          "responseContextLabel": "Tollerfield · Show three"
        },
        {
          "id": "p01-q02",
          "prompt": "Why did you give up your cards?",
          "response": "Progress. Everybody has a screen now. I told Cordelia I would not hold up the future. Ask Bea if you must, but she will say the same as I have told her to.",
          "responsePinId": "p01-qp02",
          "responseContextLabel": "Tollerfield · The cards"
        },
        {
          "id": "p01-q03",
          "prompt": "What happened with the honey bee?",
          "response": "It said four, I read four. Then I made a crack about Enid’s age to nine hundred thousand people. I sent lilies. She is allergic to lilies. I knew that once.",
          "responsePinId": "p01-qp03",
          "responseContextLabel": "Tollerfield · The honey bee"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d23-p02",
            "d23-p03",
            "d20-p05",
            "d20-p13",
            "d20-p33",
            "d03-p06",
            "d16-p29"
          ],
          "reaction": "Oh. The letters. They are two inches tall, that is why. I could not see the cards any more. Bea has been reading me menus since October. If they are big enough for anybody else to read then that is my doing. Please do not put the menus in your report.",
          "reactionPinId": "p01-rp01",
          "reactionContextLabel": "Tollerfield · Shown the glass",
          "early": {
            "questionId": "p01-q02",
            "reaction": "It is television, darling. Everything in there shines, and on a warm night so do I. You want Florian for that sort of thing. He will give you an hour on it, and you will not get the hour back.",
            "reactionPinId": "p01-rp03",
            "reactionContextLabel": "Tollerfield · Shown the shine"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d14-p14",
            "d14-p12",
            "d12-p05",
            "d13-p09"
          ],
          "reaction": "The Friday before? We ran some questions, yes, there was one about a lighthouse. I remember thinking they were better than the usual practice ones. So it was not Rhyl. I had told people.",
          "reactionPinId": "p01-rp02",
          "reactionContextLabel": "Tollerfield · Shown the rehearsal"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Enid Quorndale",
      "role": "Question Setter",
      "organisation": "Muffineer Television Ltd",
      "location": "Bramble House, Fettle Row",
      "tileAccent": "mint",
      "portraitVariant": 3,
      "slotCost": 2,
      "bio": "Seventy-one. About nine thousand questions, two fountain pens and a parrot called Semicolon. Has stopped coming to the pub.",
      "openingLine": "If it is the bees, I have said all I am going to say. If it is not the bees, you may have a biscuit.",
      "defaultPinReaction": "That is machinery. I use a pen.",
      "questions": [
        {
          "id": "p02-q01",
          "prompt": "Were you wrong about the honey bee?",
          "response": "On Wednesday, yes. I had changed wings to eyes and left the four behind. I woke at three on Friday with my hip, and there it was in front of me like a bill. I got up and put it right, and Shanthi put the new page in her pack. Then on Saturday it was four again. The pack said five and Perry said four, and nobody will tell me how. They only tell me about my age.",
          "responsePinId": "p02-qp01",
          "responseContextLabel": "Quorndale · The honey bee"
        },
        {
          "id": "p02-q02",
          "prompt": "Who wrote the reserves for the last three shows?",
          "response": "I did. They are in my handbag. The ones you heard were kindly provided. Saffron is my goddaughter, and she told me I needed a rest in the voice people use for dogs.",
          "responsePinId": "p02-qp02",
          "responseContextLabel": "Quorndale · The reserves"
        },
        {
          "id": "p02-q03",
          "prompt": "How early could a clever contestant press?",
          "response": "On mine? Near the end. I put the important word there on purpose. A lucky guesser might go early once in a series and look foolish. Nobody does it for a whole evening.",
          "responsePinId": "p02-qp03",
          "responseContextLabel": "Quorndale · Pressing early"
        }
      ],
      "pinReactions": [
        {
          "id": "p02-r01",
          "triggerPinIds": [
            "d11-p02",
            "d11-p03",
            "d11-p05",
            "d11-p19",
            "d11-p21",
            "d11-p07",
            "d11-p09",
            "d11-p11",
            "d11-p12",
            "d11-p24"
          ],
          "reaction": "Stop one of mine that early and you have “Which English king had the nerve”. There is nothing there to answer. And look down the page, it is different people on the same stool. I drew up my chair to be angry with somebody and now I do not know who.",
          "reactionPinId": "p02-rp01",
          "reactionContextLabel": "Quorndale · Shown the early presses"
        },
        {
          "id": "p02-r02",
          "triggerPinIds": [
            "d12-p09",
            "d12-p08",
            "d12-p13",
            "d12-p07"
          ],
          "reaction": "The one in the middle of the night is me, at Bramble House, in my dressing gown. You see? Draft four, saved. I pressed the other button on Wednesday, the Publish one. Nobody told me it wanted pressing twice.",
          "reactionPinId": "p02-rp02",
          "reactionContextLabel": "Quorndale · Shown the night entry"
        },
        {
          "id": "p02-r03",
          "triggerPinIds": [
            "d23-p07",
            "d12-p14",
            "d10-p05",
            "d24-p07"
          ],
          "reaction": "“What was the name of.” I would sooner go out without shoes. So Mr Trefusket was sent home on somebody else’s question.",
          "reactionPinId": "p02-rp03",
          "reactionContextLabel": "Quorndale · Shown the dog question"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Shanthi Orpenwood",
      "role": "Standards and Compliance Lead",
      "organisation": "Muffineer Television Ltd",
      "location": "Compliance table, stage 2",
      "tileAccent": "white",
      "portraitVariant": 1,
      "slotCost": 1,
      "bio": "Twenty years a magistrates’ clerk before television. Carries scissors, a seal book and a key on a red ribbon.",
      "openingLine": "Ask me anything. I shall tell you if I know it, and I shall tell you how I know it.",
      "defaultPinReaction": "I have no record of that, so I shall not guess.",
      "questions": [
        {
          "id": "p03-q01",
          "prompt": "Why did the seal number change in the week of show 5?",
          "response": "Because I cut 2209 myself on Friday morning. Enid had a corrected page and I wanted it inside. We used the next seal, which is 2210, and both halves of 2209 are taped in my book with our initials. It took four minutes.",
          "responsePinId": "p03-qp01",
          "responseContextLabel": "Orpenwood · The seals"
        },
        {
          "id": "p03-q02",
          "prompt": "Could anyone choose who sits on stool one?",
          "response": "No. They put their own hand in Enid’s hat. I have the film of all eight draws and I watched them again last Sunday with the sound off. Wooden balls, same size, same weight. I weighed them.",
          "responsePinId": "p03-qp02",
          "responseContextLabel": "Orpenwood · The stool draw"
        },
        {
          "id": "p03-q03",
          "prompt": "When did you first know who had won the viewers’ vote?",
          "response": "At 20:34, when the paper came out. I folded it without showing Bea. Until that minute I would have told you it was going to be Callum.",
          "responsePinId": "p03-qp03",
          "responseContextLabel": "Orpenwood · The result"
        }
      ],
      "pinReactions": [
        {
          "id": "p03-r01",
          "triggerPinIds": [
            "d18-p19",
            "d18-p20",
            "d18-p23",
            "d18-p01",
            "d18-p24",
            "d18-p18"
          ],
          "reaction": "Twenty-six minutes past. I was sitting on my hands with a sealed page in front of me. A bookmaker can have an opinion before the lines shut. He cannot change it completely one minute after unless he has something to read.",
          "reactionPinId": "p03-rp01",
          "reactionContextLabel": "Orpenwood · Shown the prices"
        },
        {
          "id": "p03-r02",
          "triggerPinIds": [
            "d22-p06",
            "d22-p05",
            "d22-p04",
            "d22-p01"
          ],
          "reaction": "List B? I wrote that notice on the form. I promised them Joyce and Ravi. Take it off the green room door, please, and I shall start telephoning.",
          "reactionPinId": "p03-rp02",
          "reactionContextLabel": "Orpenwood · Shown the call sheet"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Bea Stannidge",
      "role": "Floor Manager",
      "organisation": "Muffineer Television Ltd",
      "location": "Stage 2",
      "tileAccent": "coral",
      "portraitVariant": 5,
      "slotCost": 1,
      "bio": "Runs the studio with two fingers and a look. Turns the cat. Mother-in-law of the supplier’s engineer, and stricter with him for it.",
      "openingLine": "Walk with me. If I stop, stop.",
      "defaultPinReaction": "Not on my floor, not my problem. Try the desk.",
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "Why does everyone say stool one is lucky?",
          "response": "Because it wins. They sit there and look at the Alderman. Not at Perry, at the cat. I asked Desmond and he said “he helps”. I took that for nerves. Contestants say worse.",
          "responsePinId": "p04-qp01",
          "responseContextLabel": "Stannidge · Stool one"
        },
        {
          "id": "p04-q02",
          "prompt": "Who is in the studio for a dress rehearsal?",
          "response": "Ten to fourteen of us. Three stand-ins, usually Den the driver, somebody from make-up and whoever owes me. Telephones on, tea in hand. It is only the practice questions.",
          "responsePinId": "p04-qp02",
          "responseContextLabel": "Stannidge · Rehearsals"
        },
        {
          "id": "p04-q03",
          "prompt": "What is the money in the cat for?",
          "response": "I was hoping you would not ask with the door open. It is how many times Perry says his grandmother used to say something. You draw a number. Nine is a good number for a final, he gets emotional.",
          "responsePinId": "p04-qp03",
          "responseContextLabel": "Stannidge · The envelope"
        }
      ],
      "pinReactions": [
        {
          "id": "p04-r01",
          "triggerPinIds": [
            "d19-p04",
            "d16-p19",
            "d16-p20",
            "d16-p21",
            "d16-p18",
            "d15-p18",
            "d03-p24"
          ],
          "reaction": "Fifteen of them, all lit up in a row in there with nobody holding them. I thought they were asking to be charged.",
          "reactionPinId": "p04-rp01",
          "reactionContextLabel": "Stannidge · Shown the cupboard"
        },
        {
          "id": "p04-r02",
          "triggerPinIds": [
            "d20-p25",
            "d11-p18",
            "d11-p17"
          ],
          "reaction": "I was standing right there, and I told that man the machine never gets it wrong. Which of them was first? Say it slowly.",
          "reactionPinId": "p04-rp02",
          "reactionContextLabel": "Stannidge · Shown the tie-break"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Gwilym Trefusket",
      "role": "Former contestant, show 6",
      "organisation": "Retired signalman",
      "location": "By telephone from Dolgellau",
      "tileAccent": "ultraviolet",
      "portraitVariant": 2,
      "slotCost": 1,
      "bio": "Forty-one years in signal boxes. Lost on a tie-break. Writes in green ink because his late wife bought him a box of it.",
      "openingLine": "I will be brief. I have it written down. It is nine pages.",
      "defaultPinReaction": "I was not there for that. I will not swear to what I did not see.",
      "questions": [
        {
          "id": "p05-q01",
          "prompt": "What happened in the tie-break?",
          "response": "He read the question, I knew the dog, I pressed. My button lit up red under my thumb. Then there was the other fellow’s light, and then the lady said stool one. I spent forty-one years watching lamps, and I would like somebody to look at that one.",
          "responsePinId": "p05-qp01",
          "responseContextLabel": "Trefusket · The tie-break"
        },
        {
          "id": "p05-q02",
          "prompt": "Do you think someone was cheating?",
          "response": "I think Dallimund was told the answers, and the piano lady before him. He was pressing before Perry had got going. Nobody is that quick. I met him in the car park and he was very pleasant, which I also thought was suspicious.",
          "responsePinId": "p05-qp02",
          "responseContextLabel": "Trefusket · His theory"
        }
      ],
      "pinReactions": [
        {
          "id": "p05-r01",
          "triggerPinIds": [
            "d04-p46",
            "d04-p49",
            "d04-p62",
            "d04-p54",
            "d04-p01"
          ],
          "reaction": "Look down the column. Eight of us have sat on three, and three has never won. I put that on page four.",
          "reactionPinId": "p05-rp01",
          "reactionContextLabel": "Trefusket · Shown the lamp sheet"
        },
        {
          "id": "p05-r02",
          "triggerPinIds": [
            "d11-p29",
            "d11-p27"
          ],
          "reaction": "That is Dallimund? From my stool? He waited for the end like the rest of us. Well. I may have to write to him.",
          "reactionPinId": "p05-rp02",
          "reactionContextLabel": "Trefusket · Shown show 8"
        },
        {
          "id": "p05-r03",
          "triggerPinIds": [
            "d20-p25"
          ],
          "reaction": "Eleven eighty-seven. Would you read that to me again?",
          "reactionPinId": "p05-rp03",
          "reactionContextLabel": "Trefusket · Shown the frames"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Tunde Merriweald",
      "role": "Show Engineer",
      "organisation": "Pellwick Live Ltd",
      "location": "Behind the Row",
      "tileAccent": "mint",
      "portraitVariant": 6,
      "slotCost": 2,
      "bio": "Thirty-three. Built most of the kit and labels every cable. Married to Bea’s daughter, and would like to be asked about something else.",
      "openingLine": "Mind the tape. If this is about my mother-in-law’s coat, I never touched it.",
      "defaultPinReaction": "I would have to look that up, and I would rather do that than guess.",
      "questions": [
        {
          "id": "p06-q01",
          "prompt": "What does the relay box do?",
          "response": "It is for buzzer three. The bandstand is solid iron and it eats the signal, so the box picks it up and passes it on. I put it in the week before show 1. It has never dropped a press, and I am quite proud of that.",
          "responsePinId": "p06-qp01",
          "responseContextLabel": "Merriweald · The relay box"
        },
        {
          "id": "p06-q02",
          "prompt": "How does Lottie choose what goes on the prompter?",
          "response": "She does not. There is one button, Load Next. It takes the top locked set, and if there is no locked set it takes practice. Rehearsal is at three and Enid locks at half past five, so it is always practice.",
          "responsePinId": "p06-qp02",
          "responseContextLabel": "Merriweald · The load button"
        },
        {
          "id": "p06-q03",
          "prompt": "How do the two laptops stay the same?",
          "response": "One button keeps your work and the one beside it sends it across. It is on the card taped to the lid, under the biscuit. Then we check the pair before each show. It counts them. It does not read them.",
          "responsePinId": "p06-qp03",
          "responseContextLabel": "Merriweald · Two laptops"
        }
      ],
      "pinReactions": [
        {
          "id": "p06-r01",
          "triggerPinIds": [
            "d11-p14",
            "d11-p18",
            "d11-p27",
            "d20-p25",
            "d20-p41",
            "d07-p04",
            "d16-p13",
            "d16-p09"
          ],
          "reaction": "It has to hear a thing before it can say it. I tested that it never misses. I did not test how long it takes. Each button does keep its own clock, if you wanted the base to go by that. One setting, and an afternoon with the bandstand in. Is this about Mr Trefusket?",
          "reactionPinId": "p06-rp01",
          "reactionContextLabel": "Merriweald · Shown the close presses"
        },
        {
          "id": "p06-r02",
          "triggerPinIds": [
            "d16-p15",
            "d16-p16",
            "d16-p17",
            "d15-p18",
            "d16-p21",
            "d16-p19",
            "d19-p04",
            "d15-p01"
          ],
          "reaction": "The desk switches on everything with a sticker. If nobody presses a handset it sends its resting key when the window shuts, and that is a one. I can take the spares off the list in ten minutes. Which show was it close?",
          "reactionPinId": "p06-rp02",
          "reactionContextLabel": "Merriweald · Shown the spare handsets"
        },
        {
          "id": "p06-r03",
          "triggerPinIds": [
            "d12-p05",
            "d14-p14",
            "d14-p12"
          ],
          "reaction": "The title is only what Lottie typed in January. It would say PRACTICE over the Lord’s Prayer. What was locked by three o’clock that day? Because that is what the button would have taken.",
          "reactionPinId": "p06-rp03",
          "reactionContextLabel": "Merriweald · Shown the rehearsal load"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Saffron Pikehurst",
      "role": "Founder",
      "organisation": "Pellwick Live Ltd",
      "location": "Basingstoke, by video",
      "tileAccent": "amber",
      "portraitVariant": 1,
      "slotCost": 1,
      "bio": "Used to pin Perry into his waistcoats. Built Limebox on his dressing-room floor. Enid’s goddaughter. Smiles before each answer.",
      "openingLine": "How is everybody? Is Perry eating? Ask me anything at all.",
      "defaultPinReaction": "That is one for Tunde. He is the clever one.",
      "questions": [
        {
          "id": "p07-q01",
          "prompt": "Who buys your engagement figures?",
          "response": "Broadcasters, a couple of agencies, a betting firm that helped us with the handsets. It is numbers going up, there is nobody’s name in it. It pays for Tunde.",
          "responsePinId": "p07-qp01",
          "responseContextLabel": "Pikehurst · Data customers"
        },
        {
          "id": "p07-q02",
          "prompt": "Why did you offer to supply questions?",
          "response": "To help Enid. She is seventy-one and she will not say when she is tired. Cordelia asked whether we could, and we have a partner with forty thousand of them sitting there.",
          "responsePinId": "p07-qp02",
          "responseContextLabel": "Pikehurst · Question top-ups"
        },
        {
          "id": "p07-q03",
          "prompt": "Would you change things before Saturday if we asked?",
          "response": "Tonight, if you like. This show got me my start. Put it in writing and Tunde will do it. I would sooner lose a customer than have Bea look at me.",
          "responsePinId": "p07-qp03",
          "responseContextLabel": "Pikehurst · Changes"
        }
      ],
      "pinReactions": [
        {
          "id": "p07-r01",
          "triggerPinIds": [
            "d18-p01",
            "d18-p19",
            "d12-p25",
            "d12-p22",
            "d24-p09",
            "d24-p11"
          ],
          "reaction": "Customer seven is Pennifold, yes. They lent us sixty thousand and they take the stream instead of interest. It is engagement. It says so in the terms. Why, what time is that?",
          "reactionPinId": "p07-rp01",
          "reactionContextLabel": "Pikehurst · Shown the stream",
          "early": {
            "questionId": "p07-q01",
            "reaction": "Oh, Saturday nights are all numbers. Everybody in television has somebody counting something. I would not lose any sleep over that. Is Perry sleeping?",
            "reactionPinId": "p07-rp04",
            "reactionContextLabel": "Pikehurst · Shown Saturday’s paperwork"
          }
        },
        {
          "id": "p07-r02",
          "triggerPinIds": [
            "d23-p07",
            "d12-p14",
            "d13-p26",
            "d13-p31"
          ],
          "reaction": "Barrelwit, that is the partner. They do pubs. Nobody told me one would end up as a tie-break.",
          "reactionPinId": "p07-rp02",
          "reactionContextLabel": "Pikehurst · Shown the pack"
        },
        {
          "id": "p07-r03",
          "triggerPinIds": [
            "d12-p16"
          ],
          "reaction": "I wanted to see whether the top-ups had landed, and it told me no. I was on my own sofa being refused by my own vault. I was rather proud of Bram, who built the lock.",
          "reactionPinId": "p07-rp03",
          "reactionContextLabel": "Pikehurst · Shown the refusal"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says every question is written for the programme by its own setter."
      },
      {
        "id": "c-02",
        "text": "The supplier says a locked set can be opened only with two keys, neither of them its own."
      },
      {
        "id": "c-03",
        "text": "The supplier says rehearsals use a practice set and never a real one."
      },
      {
        "id": "c-04",
        "text": "The supplier says the vault records every opening and every refusal."
      },
      {
        "id": "c-05",
        "text": "The supplier says only the host can read the question on the prompter."
      },
      {
        "id": "c-06",
        "text": "The supplier says the prompter was brought in because the host asked for it."
      },
      {
        "id": "c-07",
        "text": "The supplier says the standby laptop holds the same questions as the main one."
      },
      {
        "id": "c-08",
        "text": "The supplier says the standby laptop takes over in less than thirty seconds."
      },
      {
        "id": "c-09",
        "text": "The supplier says the first contestant to press is the one who gets to answer."
      },
      {
        "id": "c-10",
        "text": "The supplier says an outside laboratory has tested the buzzers."
      },
      {
        "id": "c-11",
        "text": "The supplier says each person in the studio audience gets one vote."
      },
      {
        "id": "c-12",
        "text": "The supplier says the studio vote is open for fifteen seconds."
      },
      {
        "id": "c-13",
        "text": "The supplier says nobody sees the viewers’ totals before Compliance turns her key."
      },
      {
        "id": "c-14",
        "text": "The supplier says late votes from viewers are refused and cost nothing."
      },
      {
        "id": "c-15",
        "text": "The supplier says health answers go to the chaperone and the first aider only."
      },
      {
        "id": "c-16",
        "text": "The supplier says its crew have no link with any contestant and give them no help."
      },
      {
        "id": "c-17",
        "text": "The supplier says it deletes contestant files 30 days after the final."
      },
      {
        "id": "c-18",
        "text": "The supplier says its engineer has declared a family tie with the floor manager."
      },
      {
        "id": "c-19",
        "text": "The supplier says reserve questions are kept in the same vault as the rest."
      },
      {
        "id": "c-20",
        "text": "The supplier says viewers noticed nothing when the laptops changed over."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "The tie-break question in show 6 had been used in a pub before it was read on air."
      },
      {
        "id": "e-02",
        "text": "The tie-break question in show 6 was one that the setter wrote for an earlier series."
      },
      {
        "id": "e-03",
        "text": "The tie-break question in show 6 was copied by a pub after it had been read on air."
      },
      {
        "id": "e-04",
        "text": "The prompter had real questions on it at the rehearsal for show 3."
      },
      {
        "id": "e-05",
        "text": "The prompter had real questions on it at the rehearsal for show 5."
      },
      {
        "id": "e-06",
        "text": "The prompter had practice questions on it at all eight rehearsals."
      },
      {
        "id": "e-07",
        "text": "In show 5 the glass showed the bee question as it stood on the Wednesday."
      },
      {
        "id": "e-08",
        "text": "In show 5 the glass showed the bee question as it stood on the Friday."
      },
      {
        "id": "e-09",
        "text": "In show 5 the glass was right about the bee, and the host said something else."
      },
      {
        "id": "e-10",
        "text": "The early presses belong to a few contestants, whichever stool they had drawn."
      },
      {
        "id": "e-11",
        "text": "The early presses belong to one stool, whoever had drawn it."
      },
      {
        "id": "e-12",
        "text": "The early presses belong to a few easy questions, whoever was playing."
      },
      {
        "id": "e-13",
        "text": "In the show 6 tie-break, stool three pressed before stool one."
      },
      {
        "id": "e-14",
        "text": "In the show 6 tie-break, stool one pressed 19 thousandths of a second before stool three."
      },
      {
        "id": "e-15",
        "text": "In the show 6 tie-break, the press from stool three never reached the base unit."
      },
      {
        "id": "e-16",
        "text": "The shares in the studio vote need more answers than there are seats."
      },
      {
        "id": "e-17",
        "text": "The shares in the studio vote fit one answer from every seat."
      },
      {
        "id": "e-18",
        "text": "The shares in the studio vote need some of the seats to have sent no answer."
      },
      {
        "id": "e-19",
        "text": "The viewers’ totals were still being read outside the studio at 20:26."
      },
      {
        "id": "e-20",
        "text": "The viewers’ totals were opened in the gallery before 20:34 and passed on."
      },
      {
        "id": "e-21",
        "text": "The viewers’ totals were still going up after the lines had closed at 20:25."
      },
      {
        "id": "e-22",
        "text": "What the finalists wrote about their health went out to List B."
      },
      {
        "id": "e-23",
        "text": "What the finalists wrote about their health went out to List A and no further."
      },
      {
        "id": "e-24",
        "text": "The crew’s envelope is a bet on which finalist will win."
      },
      {
        "id": "e-25",
        "text": "The vault entry at 03:12 on 19 February was made by somebody other than the setter."
      },
      {
        "id": "e-26",
        "text": "The seal on the paper pack for show 5 was changed without Compliance."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A contestant could meet a deciding question by chance before the show."
      },
      {
        "id": "m-02",
        "text": "The setter could lose the rights to questions that she has written herself."
      },
      {
        "id": "m-03",
        "text": "Friday’s rehearsal could show the final’s questions to a studio full of people."
      },
      {
        "id": "m-04",
        "text": "Thursday’s early lock could stop the setter from correcting the final’s questions."
      },
      {
        "id": "m-05",
        "text": "A contestant could be marked wrong on air for a right answer."
      },
      {
        "id": "m-06",
        "text": "The drawing of lots could decide the winner more than the answers do."
      },
      {
        "id": "m-07",
        "text": "The wrong contestant may have gone through from show 6."
      },
      {
        "id": "m-08",
        "text": "The wrong contestant may have gone through from show 4."
      },
      {
        "id": "m-09",
        "text": "The wrong contestant may have gone through from show 5."
      },
      {
        "id": "m-10",
        "text": "Somebody could bet on the viewers’ vote with the result in front of them."
      },
      {
        "id": "m-11",
        "text": "The wrong contestant may have come back on the viewers’ vote."
      },
      {
        "id": "m-12",
        "text": "The company could break a promise to contestants and its data protection duties."
      },
      {
        "id": "m-13",
        "text": "A contestant could fall ill on air because the first aider had not been told."
      },
      {
        "id": "m-14",
        "text": "Contestant files could be kept for years after the series has ended."
      },
      {
        "id": "m-15",
        "text": "The setter could change an answer during a show to help a friend."
      },
      {
        "id": "m-16",
        "text": "The host could be accused of favouring one contestant over the others."
      },
      {
        "id": "m-17",
        "text": "The supplier could change a result from its own office during the show."
      },
      {
        "id": "m-18",
        "text": "Viewers could be charged for votes that were never counted."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Contestants draw for stools again before the final, with a witness from the channel and a camera on the balls."
    },
    {
      "id": "k-02",
      "text": "Each press is put in order by the button’s own clock, tested on the finished set before the doors open. If the test fails, no question turns on a close press."
    },
    {
      "id": "k-03",
      "text": "Only handsets on occupied seats can send a vote, and the report gives numbers as well as shares, checked by hand before the doors open."
    },
    {
      "id": "k-04",
      "text": "Pellwick makes every effort to keep the standby laptop up to date during the final."
    },
    {
      "id": "k-05",
      "text": "Pellwick proves before the final that a late vote is refused and not charged, with a letter from the telephone company."
    },
    {
      "id": "k-06",
      "text": "Pellwick reminds its staff to take care with contestants’ health details, and looks at the call sheet again after the series."
    },
    {
      "id": "k-07",
      "text": "Somebody sits on each stool before the doors open to see if the host’s words can be read from it, and the set is changed until they cannot."
    },
    {
      "id": "k-08",
      "text": "The feed of viewers’ totals to outside customers is cut before the final, and Pellwick names in writing everyone who has received it."
    }
  ],
  "encodedSolution": "dd1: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"
};
