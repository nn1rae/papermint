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
      "tileAccent": "white",
      "portraitVariant": 1,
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
      "tileAccent": "coral",
      "portraitVariant": 5,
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
