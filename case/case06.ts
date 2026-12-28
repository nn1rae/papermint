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
