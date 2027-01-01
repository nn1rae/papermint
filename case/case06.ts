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
      "isSitePlan": true,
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
              "text": "Pellwick may supplement incomplete sets with material licensed from partner libraries on a non-exclusive basis."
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
              "text": "Pellwick shall process personal data only on the customer’s written instructions and delete it 30 days after the final show."
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "Terms · 8.3 engagement figures",
              "text": "Pellwick may distribute engagement figures to its data customers in real time. The figures exclude names and telephone numbers."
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
              "text": "Either party may terminate on 60 days’ notice or immediately for a material breach outstanding after seven days."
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
      "slotCost": 1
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
      "look": { "skin": 2, "hair": "side", "tone": "white", "top": "suit", "colour": "violet", "face": "square", "bowTie": true, "lines": true },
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
      "look": { "skin": 1, "hair": "bun", "tone": "white", "top": "cardigan", "colour": "mustard", "specs": "half", "extra": "parrot", "lines": true },
      "slotCost": 2,
      "bio": "Seventy-one. About nine thousand questions, two fountain pens and a parrot called Semicolon. Has stopped coming to the pub.",
      "openingLine": "If it is the bees, I have said all I am going to say. If it is not the bees, you may have a biscuit.",
      "defaultPinReaction": "I have nothing to add to that. If I had, I would use a pen.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-10",
          "doc-13"
        ],
        "reaction": "That is my own work. I have already chosen the words once."
      },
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
      "look": { "skin": 4, "hair": "bob", "tone": "black", "top": "blazer", "colour": "red", "specs": "square", "lines": true },
      "slotCost": 1,
      "bio": "Twenty years a magistrates’ clerk before television. Carries scissors, a seal book and a key on a red ribbon.",
      "openingLine": "Ask me anything. I shall tell you if I know it, and I shall tell you how I know it.",
      "defaultPinReaction": "I have nothing further on that, so I shall not guess.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-05",
          "doc-17"
        ],
        "reaction": "I drew that up. It should be read as written, and I shall not paraphrase it."
      },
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
      "look": { "skin": 2, "hair": "crop", "tone": "grey", "top": "jumper", "colour": "black", "extra": "headset", "lines": true },
      "slotCost": 1,
      "bio": "Runs the studio with two fingers and a look. Turns the cat. Mother-in-law of the supplier’s engineer, and stricter with him for it.",
      "openingLine": "Walk with me. If I stop, stop.",
      "defaultPinReaction": "Nothing from me on that. Moving on.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-04",
          "doc-08",
          "d09-p01",
          "d09-p02",
          "d09-p03",
          "doc-19"
        ],
        "reaction": "That’s mine. If I’d had more to say I’d have used a bigger sheet."
      },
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
      "look": { "skin": 1, "hair": "fringe", "tone": "white", "top": "jumper", "colour": "green", "beard": "moustache", "lines": true },
      "slotCost": 1,
      "bio": "Forty-one years in signal boxes. Lost on a tie-break. Writes in green ink because his late wife bought him a box of it.",
      "openingLine": "I will be brief. I have it written down. It is nine pages.",
      "defaultPinReaction": "I have nothing to add to that. I will not swear to more than I saw.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-18"
        ],
        "reaction": "Those are my prices. A price says all that I have to say."
      },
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
            "d04-p01",
            "d04-p02",
            "d04-p10",
            "d04-p18",
            "d04-p26",
            "d04-p34"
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
      "look": { "skin": 6, "hair": "short", "tone": "black", "top": "overalls", "colour": "orange", "extra": "pencil" },
      "slotCost": 2,
      "bio": "Thirty-three. Built most of the kit and labels every cable. Married to Bea’s daughter, and would like to be asked about something else.",
      "openingLine": "Mind the tape. If this is about my mother-in-law’s coat, I never touched it.",
      "defaultPinReaction": "I would have to look that up, and I would rather do that than guess.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-11",
          "doc-16"
        ],
        "reaction": "That one’s mine. I’ve nothing to add to it."
      },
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
            "d16-p09",
            "d03-p33"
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
            "d14-p12",
            "d14-p01"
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
      "look": { "skin": 1, "hair": "waves", "tone": "auburn", "top": "blazer", "colour": "pink", "extra": "earrings" },
      "slotCost": 1,
      "bio": "Used to pin Perry into his waistcoats. Built Limebox on his dressing-room floor. Enid’s goddaughter. Smiles before each answer.",
      "openingLine": "How is everybody? Is Perry eating? Ask me anything at all.",
      "defaultPinReaction": "That is one for Tunde. He is the clever one.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02"
        ],
        "reaction": "I sent that one in! I’ve nothing to add. I used up all my adjectives."
      },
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
            "d24-p11",
            "d18-p22"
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
            "d13-p31",
            "d24-p07",
            "d13-p32"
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
  "midweek": {
    "kind": "late_file",
    "requestId": "req-09",
    "email": {
      "subject": "I have found Bea’s show reports",
      "body": [
        "I have been through the pile of things that I meant to read. Bea Stannidge’s show reports were in it, one for each night from show 3. I never answered any of them, and I have told her that I am sorry.",
        "They are on the request list now. They take as long as any file of that size, and whether they are worth your time is for you to judge."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
