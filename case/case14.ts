import type { CaseDefinition } from '../src/engine/types';

export const CASE_14: CaseDefinition = {
  "id": "tithewright-rowkeeper-2028",
  "title": "The Marrow Is Under Guard",
  "clientOrganisation": "Quadderby Giant Vegetable Society",
  "clientSector": "Giant vegetable championship",
  "supplierName": "Tithewright Ltd",
  "proposedService": "Rowkeeper: patch cameras, Grow Books, entry records and the weigh-in",
  "dataHeldSummary": "Pictures from 44 patches, growers’ diaries, addresses, 140 entries and every weight",
  "contractValueSummary": "£14,700 over three years",
  "decisionDeadlineSummary": "Friday 15 September 2028, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "The giant vegetable championship is eight days after you decide. The growers trust nobody, least of all each other. Tithewright has put a camera on every patch, so that they can all go to bed. One marrow is under a duvet, a crocheted blanket and a brass padlock, and its owner calls it the gentleman. Somebody has been telling a pumpkin grower to take a ticket.",
  "managerName": "Eustace Hepplestone",
  "managerRole": "President of the Society",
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
      "09:00 AFTER WATERING",
      "13:00 AFTER DINNER",
      "18:00 BEFORE DARK"
    ],
    "finalDayLabels": ["09:00 AFTER WATERING", "13:00 AFTER DINNER", "16:30 BEFORE DARK"]
  },
  "places": [
    {
      "id": "place-01",
      "name": "The weighbridge hall",
      "kindLabel": "SHOW HALL · ONE SCALE",
      "city": "Quadderby",
      "summary": "Sugar beet came in here for seventy years. It smells of treacle when it rains.",
      "tileAccent": "amber"
    },
    {
      "id": "place-02",
      "name": "Sluice Row",
      "kindLabel": "BLACK SOIL · HIGH HEDGES",
      "city": "Quadderby",
      "summary": "It smells of wet leaves and liquid feed. After nine you can hear steam trains, faintly.",
      "tileAccent": "mint"
    },
    {
      "id": "place-03",
      "name": "Long Drove field",
      "kindLabel": "ALLOTMENTS",
      "city": "Quadderby",
      "summary": "Onions in rows, leeks in trenches and two pumpkins that do not get on.",
      "tileAccent": "coral"
    },
    {
      "id": "place-04",
      "name": "Tithewright",
      "kindLabel": "SUPPLIER",
      "city": "Quadderby",
      "summary": "Three people, a van and a pigeon on the roof.",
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
    "doc-09"
  ],
  "documents": [
    {
      "id": "doc-01",
      "kind": "brief",
      "code": "MEMO-01",
      "title": "Before Anybody Lifts Anything",
      "subtitle": "Please read this first",
      "categoryLabel": "INTERNAL MEMO",
      "date": "11 Sep 2028",
      "author": "Eustace Hepplestone",
      "fromRole": "Eustace Hepplestone, President of the Society",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Tithewright Ltd, Quadderby"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Rowkeeper: patch cameras, Grow Books, entry records and the weigh-in"
          }
        },
        {
          "label": "Value",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Value",
            "text": "£14,700 over three years"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 15 September 2028, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · Who we are",
          "text": "Quadderby is a black-soil village with a deep ditch, which we call a dyke, on three sides and wind on the fourth. We have held a giant vegetable championship since 1948. It takes place in the old weighbridge hall, where the sugar beet used to come in. When it rains, the hall still smells of treacle."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The show",
          "text": "Growers bring their exhibits on Friday 22 September and we weigh on Saturday 23 September. There are 140 entries. They arrive on doors, on mattresses and on one retired hospital stretcher. Nobody will say what they feed."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · Why we want it",
          "text": "In 2026 a pumpkin was drilled in the night and nobody ever owned up. Since then people have slept in their patches. Two of our members are over eighty. Rowkeeper puts a camera on the patch so that the grower can go to bed."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · The trial",
          "text": "Eight patches had cameras in the summer of 2027. This year there are 44. We held a rehearsal in the hall on Saturday 2 September, with the scale, the results board and soup. Nobody brought their best exhibit, and everybody said that they had. On Friday I must sign for three years, or send the cameras back."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · The people",
          "text": "There are four surnames in this village, not counting the ones who moved here after the war, so please go by patch number. Hesketh Blaydock has won Heaviest Marrow six times. Dot Mellingwood has come second six times. They have not spoken in public since 2009, and we seat them accordingly."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Memo · What I hear",
          "text": "One grower says that the scale is generous. One says that his camera has started talking to him. Percy Dillowby says that Hesketh’s marrow was carried off in August by somebody with an arm like a crane. Hesketh says that the gentleman is quite well, thank you, and is asleep."
        },
        {
          "pinId": "d01-p11",
          "contextLabel": "Memo · What I need",
          "text": "Tell me whether we can rely on what Tithewright says. The founder is a pleasant young man who badly wants to be liked, and I should prefer to have it from somebody else. Speak softly in the hall. Wynford Scruttle is very particular about that."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Rowkeeper",
      "subtitle": "Answers from Tithewright Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "28 Aug 2028",
      "author": "Olwen Dillowby",
      "respondentOrg": "Tithewright Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Completed by Olwen Dillowby, operations manager, 28 August 2028. Percy Dillowby is my uncle. I have not discussed any of this with him, and he has asked."
      },
      "rows": [
        {
          "rowId": "q-01",
          "refCode": "ALT-01",
          "domain": "Night alerts",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · ALT-01 question",
            "text": "Who receives the alerts from a patch?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · ALT-01 response",
            "text": "The grower, and the grower’s Watch Circle."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · ALT-01 notes",
            "text": "An alert is a picture, a line of words and an estimated weight."
          }
        },
        {
          "rowId": "q-02",
          "refCode": "ALT-02",
          "domain": "Night alerts",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · ALT-02 question",
            "text": "How long do you keep the pictures?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · ALT-02 response",
            "text": "30 days."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · ALT-02 notes",
            "text": "They delete themselves. The line of words is kept until the end of the season."
          }
        },
        {
          "rowId": "q-03",
          "refCode": "CAM-01",
          "domain": "Cameras",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · CAM-01 question",
            "text": "Do the cameras watch all night?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · CAM-01 response",
            "text": "Yes. Each has its own solar panel and battery."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · CAM-01 notes",
            "text": "A full battery lasts five nights. We tested one on the office roof in March."
          }
        },
        {
          "rowId": "q-04",
          "refCode": "CAM-02",
          "domain": "Cameras",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · CAM-02 question",
            "text": "How long will the cameras run this year?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · CAM-02 response",
            "text": "Until the last exhibit is on the scale."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · CAM-02 notes",
            "text": "That is the whole point of them."
          }
        },
        {
          "rowId": "q-05",
          "refCode": "CAM-03",
          "domain": "Cameras",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · CAM-03 question",
            "text": "Who can open a camera?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · CAM-03 response",
            "text": "Each camera answers to one account, and that account is ours."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · CAM-03 notes",
            "text": "Growers and Watch Circles see pictures through Rowkeeper. They never touch the camera itself."
          }
        },
        {
          "rowId": "q-06",
          "refCode": "BOK-01",
          "domain": "Grow Books",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · BOK-01 question",
            "text": "Who can read what a grower writes in a Grow Book?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · BOK-01 response",
            "text": "Only the grower who writes it."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · BOK-01 notes",
            "text": "Feeds, weather, worries. It is a private diary and we treat it as one."
          }
        },
        {
          "rowId": "q-07",
          "refCode": "ENT-01",
          "domain": "Results board",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · ENT-01 question",
            "text": "Does the board show whether an exhibit is sound?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · ENT-01 response",
            "text": "Yes. It shows the condition that the judge has given."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · ENT-01 notes",
            "text": "It stands beside the weight, so the hall can see both."
          }
        },
        {
          "rowId": "q-08",
          "refCode": "WGH-01",
          "domain": "Weigh-in",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · WGH-01 question",
            "text": "What do you weigh with?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · WGH-01 response",
            "text": "One verified scale, for every class."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · WGH-01 notes",
            "text": "From an onion to a pumpkin that needs a forklift. One scale, one ticket, no arguments."
          }
        },
        {
          "rowId": "q-09",
          "refCode": "WGH-02",
          "domain": "Weigh-in",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · WGH-02 question",
            "text": "Can a weight be changed afterwards?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · WGH-02 response",
            "text": "Only with two names and a reason."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · WGH-02 notes",
            "text": "The old figure stays on the record with a line through it."
          }
        },
        {
          "rowId": "q-10",
          "refCode": "WGH-03",
          "domain": "Weigh-in",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · WGH-03 question",
            "text": "What happens if the internet fails?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · WGH-03 response",
            "text": "The weigh-in carries on."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · WGH-03 notes",
            "text": "The hall desk needs only electricity. Every ticket prints in three copies."
          }
        },
        {
          "rowId": "q-11",
          "refCode": "PPL-01",
          "domain": "People",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · PPL-01 question",
            "text": "Does anybody at Tithewright have an interest in the result?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · PPL-01 response",
            "text": "No."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · PPL-01 notes",
            "text": "We are paid the same whoever wins."
          }
        },
        {
          "rowId": "q-12",
          "refCode": "PPL-02",
          "domain": "People",
          "questionPin": {
            "pinId": "d02-p35",
            "contextLabel": "SAQ · PPL-02 question",
            "text": "Have you paid any officer, steward or judge of the Society?"
          },
          "answerPin": {
            "pinId": "d02-p36",
            "contextLabel": "SAQ · PPL-02 response",
            "text": "One payment: £1,250 to Mr B. Solanki-Finch on 20 November 2027. Reference: SEED."
          },
          "commentaryPin": {
            "pinId": "d02-p37",
            "contextLabel": "SAQ · PPL-02 notes",
            "text": "I found it in the bank book. Ansel says that it is a lovely story and that I should ask him. I have not had time."
          }
        },
        {
          "rowId": "q-13",
          "refCode": "SUP-01",
          "domain": "Suppliers",
          "questionPin": {
            "pinId": "d02-p38",
            "contextLabel": "SAQ · SUP-01 question",
            "text": "Who makes the cameras, and how do you hear from them?"
          },
          "answerPin": {
            "pinId": "d02-p39",
            "contextLabel": "SAQ · SUP-01 response",
            "text": "Vellikam. We buy through Crickmarsh Supplies, who pass on anything that matters."
          },
          "commentaryPin": {
            "pinId": "d02-p40",
            "contextLabel": "SAQ · SUP-01 notes",
            "text": "We have never needed to ring Vellikam."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "policy",
      "code": "RULE-03",
      "title": "Class Schedule and Conditions of Entry",
      "subtitle": "The 2028 championship",
      "categoryLabel": "RULES OF THE SHOW",
      "date": "03 Apr 2028",
      "author": "Purdey Ragwin",
      "docControl": {
        "versionPin": {
          "pinId": "d03-p01",
          "contextLabel": "Schedule · Edition",
          "text": "2028 edition, printed 3 April 2028"
        },
        "ownerPin": {
          "pinId": "d03-p02",
          "contextLabel": "Schedule · Kept by",
          "text": "Purdey Ragwin, Show Secretary"
        },
        "reviewCyclePin": {
          "pinId": "d03-p03",
          "contextLabel": "Schedule · Changed",
          "text": "At the winter meeting, by show of hands"
        },
        "classificationPin": {
          "pinId": "d03-p04",
          "contextLabel": "Schedule · Copies",
          "text": "One to every grower. One on the hall door, behind glass, since 1994"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Dates",
          "clauses": [
            {
              "pinId": "d03-p05",
              "contextLabel": "Schedule · Rule 1.1",
              "text": "Staging is on Friday 22 September, from noon until nine in the evening. Staging means putting your exhibit on its bench. The hall is then locked and Mr Scruttle keeps the key in his sock."
            },
            {
              "pinId": "d03-p06",
              "contextLabel": "Schedule · Rule 1.2",
              "text": "Weighing is on Saturday 23 September, from eight in the morning."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Who may enter",
          "clauses": [
            {
              "pinId": "d03-p07",
              "contextLabel": "Schedule · Rule 2.1",
              "text": "Two entries may be made from one address in any class. Only one of them can win a prize."
            },
            {
              "pinId": "d03-p08",
              "contextLabel": "Schedule · Rule 2.2",
              "text": "A grower may keep a second plot at another address. It must be declared by the end of May on Form 4B, in a sealed envelope, to the Secretary. The envelope is opened only if somebody asks a proper question."
            },
            {
              "pinId": "d03-p09",
              "contextLabel": "Schedule · Rule 2.3",
              "text": "Anybody who has a hand in the weighing, the judging or the records, and who also has an entry, must tell the committee before 1 June. It is no disgrace. We only want to know."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Condition",
          "clauses": [
            {
              "pinId": "d03-p10",
              "contextLabel": "Schedule · Rule 3.1",
              "text": "An exhibit must be sound: no rot, no soft spot and no hole or crack through to the inside. The judge looks first and the scale comes second."
            },
            {
              "pinId": "d03-p11",
              "contextLabel": "Schedule · Rule 3.2",
              "text": "An exhibit that is not sound is marked DMG, for damaged. It may sit on the bench as “exhibition only”, and people may admire it, but it wins nothing."
            },
            {
              "pinId": "d03-p12",
              "contextLabel": "Schedule · Rule 3.3",
              "text": "No water may be poured, injected or otherwise introduced. You know who you are."
            }
          ]
        },
        {
          "number": "4",
          "heading": "Weight",
          "clauses": [
            {
              "pinId": "d03-p13",
              "contextLabel": "Schedule · Rule 4.1",
              "text": "The heaviest wins. If two weights are equal, the growers share the place and the money."
            },
            {
              "pinId": "d03-p14",
              "contextLabel": "Schedule · Rule 4.2",
              "text": "The first prize in each class is £200 and a tea towel."
            },
            {
              "pinId": "d03-p15",
              "contextLabel": "Schedule · Rule 4.3",
              "text": "Marrows, pumpkins and squashes are measured with a tape before the show, and a printed table turns the tape into an expected weight. An exhibit that weighs more than the table says is called “heavy to the chart”. The table wins no prizes either."
            }
          ]
        },
        {
          "number": "5",
          "heading": "Conduct",
          "clauses": [
            {
              "pinId": "d03-p16",
              "contextLabel": "Schedule · Rule 5.1",
              "text": "Do not enter another grower’s patch without being asked. Do not ask."
            },
            {
              "pinId": "d03-p17",
              "contextLabel": "Schedule · Rule 5.2",
              "text": "Sleeping in the hall is no longer allowed, after 2011."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d03-p18",
          "contextLabel": "Schedule · Change for 2028",
          "text": "New this year: the entry form is on Rowkeeper. Those who would rather write to me may still do so, and I shall type it in from the card."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "policy",
      "code": "TERMS-04",
      "title": "Rowkeeper Terms for Growers",
      "subtitle": "Version 4, with the wording it replaced",
      "categoryLabel": "SUPPLIER TERMS",
      "date": "01 Jul 2027",
      "author": "Tithewright Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d04-p01",
          "contextLabel": "Terms · Version",
          "text": "Version 4, in force from 1 July 2027. Version 3 was in force from 1 May 2027."
        },
        "ownerPin": {
          "pinId": "d04-p02",
          "contextLabel": "Terms · Owner",
          "text": "Ansel Brocklewood, founder"
        },
        "reviewCyclePin": {
          "pinId": "d04-p03",
          "contextLabel": "Terms · How it changes",
          "text": "Growers are told by a line at the foot of the monthly email. Carrying on is agreeing."
        },
        "classificationPin": {
          "pinId": "d04-p04",
          "contextLabel": "Terms · Who gets it",
          "text": "Every grower with a camera"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Your camera",
          "clauses": [
            {
              "pinId": "d04-p05",
              "contextLabel": "Terms · Clause 1.1",
              "text": "We fit the camera, and we come and get it after the show. Please do not wash it."
            },
            {
              "pinId": "d04-p06",
              "contextLabel": "Terms · Clause 1.2",
              "text": "You can teach it names. Tell it “that is my wife” and it will stop calling her an intruder."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Your alerts",
          "clauses": [
            {
              "pinId": "d04-p07",
              "contextLabel": "Terms · Clause 2.1",
              "text": "When something moves at night you get an alert: a picture, a few words and the estimated weight of the largest vegetable in view."
            },
            {
              "pinId": "d04-p08",
              "contextLabel": "Terms · Clause 2.2",
              "text": "You have a Watch Circle. It is the three members nearest to you. They get your alerts when you do, because a good neighbour is the best guard there is."
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "Terms · Clause 2.3",
              "text": "Pictures are deleted after 30 days."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Your Grow Book",
          "clauses": [
            {
              "pinId": "d04-p10",
              "contextLabel": "Terms · Clause 3.1",
              "text": "Your Grow Book is yours. Write in it every day if you can. It is good for the marrow and good for you."
            }
          ]
        },
        {
          "number": "4",
          "heading": "The show",
          "clauses": [
            {
              "pinId": "d04-p11",
              "contextLabel": "Terms · Clause 4.1",
              "text": "Rowkeeper keeps the entries, the weights and the results. Your Society decides who wins."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d04-p12",
          "contextLabel": "Terms · Version 3, clause 2.2",
          "text": "Version 3 read: “You may invite a Watch Circle of up to three friends. Until you do, your alerts come to you alone.”"
        },
        {
          "pinId": "d04-p13",
          "contextLabel": "Terms · Version 3, clause 1.1",
          "text": "Version 3 did not mention washing."
        }
      ]
    },
    {
      "id": "doc-05",
      "kind": "diagram",
      "code": "PLAN-05",
      "title": "What Talks to What",
      "subtitle": "From the patch to the results board",
      "categoryLabel": "SYSTEM PLAN",
      "date": "12 Apr 2028",
      "author": "Juno Pockthorpe",
      "revisionPin": {
        "pinId": "d05-p01",
        "contextLabel": "Plan · Title block",
        "text": "Rowkeeper at Quadderby. Drawn by J. Pockthorpe on the back of a seed envelope, 12 April 2028, and typed up since."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 604,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d05-p02",
          "contextLabel": "Plan · Zone PATCHES",
          "label": "PATCHES",
          "sublabel": "Mud",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 316
        },
        {
          "id": "z-b",
          "pinId": "d05-p03",
          "contextLabel": "Plan · Zone WEIGHBRIDGE HALL",
          "label": "WEIGHBRIDGE HALL",
          "sublabel": "Treacle",
          "x": 16,
          "y": 352,
          "width": 588,
          "height": 236
        },
        {
          "id": "z-c",
          "pinId": "d05-p04",
          "contextLabel": "Plan · Zone VELLIKAM",
          "label": "VELLIKAM",
          "sublabel": "The camera maker",
          "x": 372,
          "y": 20,
          "width": 232,
          "height": 216
        },
        {
          "id": "z-d",
          "pinId": "d05-p05",
          "contextLabel": "Plan · Zone ROWKEEPER",
          "label": "ROWKEEPER",
          "sublabel": "Tithewright",
          "x": 742,
          "y": 20,
          "width": 222,
          "height": 568
        }
      ],
      "nodes": [
        {
          "id": "n-a1",
          "pinId": "d05-p06",
          "contextLabel": "Plan · Box Older cameras",
          "label": "Older cameras",
          "sublabel": "VK2",
          "nodeType": "client",
          "x": 30,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a2",
          "pinId": "d05-p07",
          "contextLabel": "Plan · Box Newer cameras",
          "label": "Newer cameras",
          "sublabel": "VK3",
          "nodeType": "client",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a3",
          "pinId": "d05-p08",
          "contextLabel": "Plan · Box Grower’s phone",
          "label": "Grower’s phone",
          "sublabel": "Grow Book, alerts",
          "nodeType": "client",
          "x": 30,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-b4",
          "pinId": "d05-p09",
          "contextLabel": "Plan · Box Entry desk",
          "label": "Entry desk",
          "sublabel": "Purdey and her cards",
          "nodeType": "client",
          "x": 30,
          "y": 403.2,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-b5",
          "pinId": "d05-p10",
          "contextLabel": "Plan · Box Platform scale",
          "label": "Platform scale",
          "sublabel": "Do not shout",
          "nodeType": "client",
          "x": 30,
          "y": 490.59999999999997,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c1",
          "pinId": "d05-p11",
          "contextLabel": "Plan · Box VK2 service",
          "label": "VK2 service",
          "sublabel": "198.51.100.40",
          "nodeType": "external",
          "x": 386,
          "y": 72,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-c2",
          "pinId": "d05-p12",
          "contextLabel": "Plan · Box VK3 service",
          "label": "VK3 service",
          "sublabel": "198.51.100.41",
          "nodeType": "external",
          "x": 386,
          "y": 164,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b6",
          "pinId": "d05-p13",
          "contextLabel": "Plan · Box Hall desk",
          "label": "Hall desk",
          "sublabel": "Prints the tickets",
          "nodeType": "edge",
          "x": 386,
          "y": 490.59999999999997,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-d1",
          "pinId": "d05-p14",
          "contextLabel": "Plan · Box Alert desk",
          "label": "Alert desk",
          "sublabel": "10.44.1.10",
          "nodeType": "compute",
          "x": 756,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-d2",
          "pinId": "d05-p15",
          "contextLabel": "Plan · Box Picture store",
          "label": "Picture store",
          "sublabel": "30 days",
          "nodeType": "data",
          "x": 756,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-d3",
          "pinId": "d05-p16",
          "contextLabel": "Plan · Box Grow Books",
          "label": "Grow Books",
          "sublabel": "One for each patch",
          "nodeType": "data",
          "x": 756,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-d4",
          "pinId": "d05-p17",
          "contextLabel": "Plan · Box Entry records",
          "label": "Entry records",
          "sublabel": "10.44.1.14",
          "nodeType": "data",
          "x": 756,
          "y": 403.2,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-d5",
          "pinId": "d05-p18",
          "contextLabel": "Plan · Box Results board",
          "label": "Results board",
          "sublabel": "10.44.1.16",
          "nodeType": "compute",
          "x": 756,
          "y": 490.59999999999997,
          "width": 194,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d05-p19",
          "contextLabel": "Plan · Link Pictures, sound",
          "fromNodeId": "n-a1",
          "toNodeId": "n-c1",
          "label": "Pictures, sound",
          "protocol": "Mobile"
        },
        {
          "id": "e-02",
          "pinId": "d05-p20",
          "contextLabel": "Plan · Link Pictures",
          "fromNodeId": "n-a2",
          "toNodeId": "n-c2",
          "label": "Pictures",
          "protocol": "Mobile"
        },
        {
          "id": "e-03",
          "pinId": "d05-p21",
          "contextLabel": "Plan · Link Movement",
          "fromNodeId": "n-c1",
          "toNodeId": "n-d1",
          "label": "Movement",
          "protocol": "Encrypted"
        },
        {
          "id": "e-04",
          "pinId": "d05-p22",
          "contextLabel": "Plan · Link Copies",
          "fromNodeId": "n-c2",
          "toNodeId": "n-d2",
          "label": "Copies",
          "protocol": "Encrypted"
        },
        {
          "id": "e-05",
          "pinId": "d05-p23",
          "contextLabel": "Plan · Link Diary pages",
          "fromNodeId": "n-a3",
          "toNodeId": "n-d3",
          "label": "Diary pages",
          "protocol": "Web address"
        },
        {
          "id": "e-06",
          "pinId": "d05-p24",
          "contextLabel": "Plan · Link Entry form",
          "fromNodeId": "n-b4",
          "toNodeId": "n-d4",
          "label": "Entry form",
          "protocol": "Web address"
        },
        {
          "id": "e-07",
          "pinId": "d05-p25",
          "contextLabel": "Plan · Link Weight",
          "fromNodeId": "n-b5",
          "toNodeId": "n-b6",
          "label": "Weight",
          "protocol": "Cable"
        },
        {
          "id": "e-08",
          "pinId": "d05-p26",
          "contextLabel": "Plan · Link Results",
          "fromNodeId": "n-b6",
          "toNodeId": "n-d5",
          "label": "Results",
          "protocol": "When it can"
        }
      ],
      "notes": [
        {
          "pinId": "d05-p27",
          "contextLabel": "Plan · Note on Vellikam",
          "text": "No camera talks to us directly. Old or new, day or night, everything goes to Vellikam first and Vellikam hands it on."
        },
        {
          "pinId": "d05-p28",
          "contextLabel": "Plan · Note on alerts",
          "text": "The alert desk sends alerts to phones as messages with a picture. Both of the Vellikam services feed it, and both feed the picture store. I ran out of envelope."
        },
        {
          "pinId": "d05-p29",
          "contextLabel": "Plan · Note on the hall",
          "text": "The hall desk catches up with us later if the line is down. It was down for an hour at the rehearsal and nobody noticed but me."
        }
      ]
    },
    {
      "id": "doc-06",
      "kind": "register",
      "code": "ENTRY-06",
      "title": "Entry Register: Patches with Cameras",
      "subtitle": "Copied from the Secretary’s recipe cards",
      "categoryLabel": "ENTRY REGISTER",
      "date": "01 Sep 2028",
      "author": "Purdey Ragwin",
      "headerNotePin": {
        "pinId": "d06-p01",
        "contextLabel": "Entries · Heading",
        "text": "The 44 patches that have a camera, with the main entry from each. The growers who have given me trouble have a line of their own. Everybody else shares."
      },
      "columns": [
        "Patch",
        "Grower",
        "Class",
        "Address",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Entries · Patch 1",
              "text": "03"
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Entries · Grower 1",
              "text": "Doris Dunnimarsh"
            },
            {
              "pinId": "d06-p04",
              "contextLabel": "Entries · Class 1",
              "text": "Heaviest Pumpkin"
            },
            {
              "pinId": "d06-p05",
              "contextLabel": "Entries · Address 1",
              "text": "14 Church Drove"
            },
            {
              "pinId": "d06-p06",
              "contextLabel": "Entries · Remark 1",
              "text": "Reads to it."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d06-p07",
              "contextLabel": "Entries · Patch 2",
              "text": "05"
            },
            {
              "pinId": "d06-p08",
              "contextLabel": "Entries · Grower 2",
              "text": "Frank Dabberthorne"
            },
            {
              "pinId": "d06-p09",
              "contextLabel": "Entries · Class 2",
              "text": "Heaviest Marrow"
            },
            {
              "pinId": "d06-p10",
              "contextLabel": "Entries · Address 2",
              "text": "2 Church Drove"
            },
            {
              "pinId": "d06-p11",
              "contextLabel": "Entries · Remark 2",
              "text": "Will not say what he feeds."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d06-p12",
              "contextLabel": "Entries · Patch 3",
              "text": "07"
            },
            {
              "pinId": "d06-p13",
              "contextLabel": "Entries · Grower 3",
              "text": "Elijah Dabberthorne"
            },
            {
              "pinId": "d06-p14",
              "contextLabel": "Entries · Class 3",
              "text": "Heaviest Pumpkin"
            },
            {
              "pinId": "d06-p15",
              "contextLabel": "Entries · Address 3",
              "text": "Dyke End Farm"
            },
            {
              "pinId": "d06-p16",
              "contextLabel": "Entries · Remark 3",
              "text": "Sleeps beside it in a deckchair. Brother of 05. Will say what 05 feeds."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d06-p17",
              "contextLabel": "Entries · Patch 4",
              "text": "08"
            },
            {
              "pinId": "d06-p18",
              "contextLabel": "Entries · Grower 4",
              "text": "Neville Cawthwick"
            },
            {
              "pinId": "d06-p19",
              "contextLabel": "Entries · Class 4",
              "text": "Heaviest Squash"
            },
            {
              "pinId": "d06-p20",
              "contextLabel": "Entries · Address 4",
              "text": "21 Church Drove"
            },
            {
              "pinId": "d06-p21",
              "contextLabel": "Entries · Remark 4",
              "text": "Two umbrellas and a windbreak."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d06-p22",
              "contextLabel": "Entries · Patch 5",
              "text": "09"
            },
            {
              "pinId": "d06-p23",
              "contextLabel": "Entries · Grower 5",
              "text": "Gladys Dunnimarsh"
            },
            {
              "pinId": "d06-p24",
              "contextLabel": "Entries · Class 5",
              "text": "Heaviest Pumpkin"
            },
            {
              "pinId": "d06-p25",
              "contextLabel": "Entries · Address 5",
              "text": "Pump House"
            },
            {
              "pinId": "d06-p26",
              "contextLabel": "Entries · Remark 5",
              "text": "Needs the forklift."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d06-p27",
              "contextLabel": "Entries · Patch 6",
              "text": "10"
            },
            {
              "pinId": "d06-p28",
              "contextLabel": "Entries · Grower 6",
              "text": "Lionel Wharrambe"
            },
            {
              "pinId": "d06-p29",
              "contextLabel": "Entries · Class 6",
              "text": "Heaviest Cabbage"
            },
            {
              "pinId": "d06-p30",
              "contextLabel": "Entries · Address 6",
              "text": "1 Lamp Cottages"
            },
            {
              "pinId": "d06-p31",
              "contextLabel": "Entries · Remark 6",
              "text": "My uncle. Eighty-four. Do not let him lift."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d06-p32",
              "contextLabel": "Entries · Patch 7",
              "text": "12"
            },
            {
              "pinId": "d06-p33",
              "contextLabel": "Entries · Grower 7",
              "text": "Ralph Dillowby"
            },
            {
              "pinId": "d06-p34",
              "contextLabel": "Entries · Class 7",
              "text": "Heaviest Pumpkin"
            },
            {
              "pinId": "d06-p35",
              "contextLabel": "Entries · Address 7",
              "text": "4 Pump Lane"
            },
            {
              "pinId": "d06-p36",
              "contextLabel": "Entries · Remark 7",
              "text": "Asks what the others have said."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d06-p37",
              "contextLabel": "Entries · Patch 8",
              "text": "13"
            },
            {
              "pinId": "d06-p38",
              "contextLabel": "Entries · Grower 8",
              "text": "Ivy Dunnimarsh"
            },
            {
              "pinId": "d06-p39",
              "contextLabel": "Entries · Class 8",
              "text": "Heaviest Leek"
            },
            {
              "pinId": "d06-p40",
              "contextLabel": "Entries · Address 8",
              "text": "3 Pump Lane"
            },
            {
              "pinId": "d06-p41",
              "contextLabel": "Entries · Remark 8",
              "text": "Has asked for a bench near the door. Would not say why."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d06-p42",
              "contextLabel": "Entries · Patch 9",
              "text": "14"
            },
            {
              "pinId": "d06-p43",
              "contextLabel": "Entries · Grower 9",
              "text": "Edna Dabberthorne"
            },
            {
              "pinId": "d06-p44",
              "contextLabel": "Entries · Class 9",
              "text": "Heaviest Marrow"
            },
            {
              "pinId": "d06-p45",
              "contextLabel": "Entries · Address 9",
              "text": "9 Pump Lane"
            },
            {
              "pinId": "d06-p46",
              "contextLabel": "Entries · Remark 9",
              "text": "Says that it is beer."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d06-p47",
              "contextLabel": "Entries · Patch 10",
              "text": "17"
            },
            {
              "pinId": "d06-p48",
              "contextLabel": "Entries · Grower 10",
              "text": "Colin Cawthwick"
            },
            {
              "pinId": "d06-p49",
              "contextLabel": "Entries · Class 10",
              "text": "Heaviest Pumpkin"
            },
            {
              "pinId": "d06-p50",
              "contextLabel": "Entries · Address 10",
              "text": "11 Pump Lane"
            },
            {
              "pinId": "d06-p51",
              "contextLabel": "Entries · Remark 10",
              "text": "Not speaking to 12 about a water butt."
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d06-p52",
              "contextLabel": "Entries · Patch 11",
              "text": "19"
            },
            {
              "pinId": "d06-p53",
              "contextLabel": "Entries · Grower 11",
              "text": "Percy Dillowby"
            },
            {
              "pinId": "d06-p54",
              "contextLabel": "Entries · Class 11",
              "text": "Heaviest Marrow"
            },
            {
              "pinId": "d06-p55",
              "contextLabel": "Entries · Address 11",
              "text": "Asked why I wanted it"
            },
            {
              "pinId": "d06-p56",
              "contextLabel": "Entries · Remark 11",
              "text": "Third in 2027. Owns binoculars."
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d06-p57",
              "contextLabel": "Entries · Patch 12",
              "text": "20"
            },
            {
              "pinId": "d06-p58",
              "contextLabel": "Entries · Grower 12",
              "text": "Bessie Dillowby"
            },
            {
              "pinId": "d06-p59",
              "contextLabel": "Entries · Class 12",
              "text": "Heaviest Squash"
            },
            {
              "pinId": "d06-p60",
              "contextLabel": "Entries · Address 12",
              "text": "30 Church Drove"
            },
            {
              "pinId": "d06-p61",
              "contextLabel": "Entries · Remark 12",
              "text": "Brings her own mattress."
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d06-p62",
              "contextLabel": "Entries · Patch 13",
              "text": "22"
            },
            {
              "pinId": "d06-p63",
              "contextLabel": "Entries · Grower 13",
              "text": "Hesketh Blaydock"
            },
            {
              "pinId": "d06-p64",
              "contextLabel": "Entries · Class 13",
              "text": "Heaviest Marrow"
            },
            {
              "pinId": "d06-p65",
              "contextLabel": "Entries · Address 13",
              "text": "7 Sluice Row"
            },
            {
              "pinId": "d06-p66",
              "contextLabel": "Entries · Remark 13",
              "text": "First in 2027. Form 4B received, sealed."
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d06-p67",
              "contextLabel": "Entries · Patch 14",
              "text": "23"
            },
            {
              "pinId": "d06-p68",
              "contextLabel": "Entries · Grower 14",
              "text": "Dot Mellingwood"
            },
            {
              "pinId": "d06-p69",
              "contextLabel": "Entries · Class 14",
              "text": "Heaviest Marrow"
            },
            {
              "pinId": "d06-p70",
              "contextLabel": "Entries · Address 14",
              "text": "9 Sluice Row"
            },
            {
              "pinId": "d06-p71",
              "contextLabel": "Entries · Remark 14",
              "text": "Second in 2027."
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d06-p72",
              "contextLabel": "Entries · Patch 15",
              "text": "24"
            },
            {
              "pinId": "d06-p73",
              "contextLabel": "Entries · Grower 15",
              "text": "Maud Cawthwick"
            },
            {
              "pinId": "d06-p74",
              "contextLabel": "Entries · Class 15",
              "text": "Heaviest Marrow"
            },
            {
              "pinId": "d06-p75",
              "contextLabel": "Entries · Address 15",
              "text": "As last year"
            },
            {
              "pinId": "d06-p76",
              "contextLabel": "Entries · Remark 15",
              "text": "Fourth in 2027. Says that it was robbery."
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d06-p77",
              "contextLabel": "Entries · Patch 16",
              "text": "28"
            },
            {
              "pinId": "d06-p78",
              "contextLabel": "Entries · Grower 16",
              "text": "Sid Dunnimarsh"
            },
            {
              "pinId": "d06-p79",
              "contextLabel": "Entries · Class 16",
              "text": "Heaviest Pumpkin"
            },
            {
              "pinId": "d06-p80",
              "contextLabel": "Entries · Address 16",
              "text": "Long Drove field"
            },
            {
              "pinId": "d06-p81",
              "contextLabel": "Entries · Remark 16",
              "text": "Hums."
            }
          ]
        },
        {
          "rowId": "r-17",
          "cells": [
            {
              "pinId": "d06-p82",
              "contextLabel": "Entries · Patch 17",
              "text": "31"
            },
            {
              "pinId": "d06-p83",
              "contextLabel": "Entries · Grower 17",
              "text": "A. B. Nunn"
            },
            {
              "pinId": "d06-p84",
              "contextLabel": "Entries · Class 17",
              "text": "Heaviest Marrow"
            },
            {
              "pinId": "d06-p85",
              "contextLabel": "Entries · Address 17",
              "text": "2 Weighbridge Cottages"
            },
            {
              "pinId": "d06-p86",
              "contextLabel": "Entries · Remark 17",
              "text": "New this year. The art teacher, I suppose. Very neat form."
            }
          ]
        },
        {
          "rowId": "r-18",
          "cells": [
            {
              "pinId": "d06-p87",
              "contextLabel": "Entries · Patch 18",
              "text": "36"
            },
            {
              "pinId": "d06-p88",
              "contextLabel": "Entries · Grower 18",
              "text": "Olive Dabberthorne"
            },
            {
              "pinId": "d06-p89",
              "contextLabel": "Entries · Class 18",
              "text": "Heaviest Pumpkin"
            },
            {
              "pinId": "d06-p90",
              "contextLabel": "Entries · Address 18",
              "text": "Long Drove field"
            },
            {
              "pinId": "d06-p91",
              "contextLabel": "Entries · Remark 18",
              "text": "Has fallen out with 28 about the humming."
            }
          ]
        },
        {
          "rowId": "r-19",
          "cells": [
            {
              "pinId": "d06-p92",
              "contextLabel": "Entries · Patch 19",
              "text": "41"
            },
            {
              "pinId": "d06-p93",
              "contextLabel": "Entries · Grower 19",
              "text": "Ken Dunnimarsh"
            },
            {
              "pinId": "d06-p94",
              "contextLabel": "Entries · Class 19",
              "text": "Heaviest Squash"
            },
            {
              "pinId": "d06-p95",
              "contextLabel": "Entries · Address 19",
              "text": "The Old Signal Box"
            },
            {
              "pinId": "d06-p96",
              "contextLabel": "Entries · Remark 19",
              "text": "Trains still stop to look."
            }
          ]
        },
        {
          "rowId": "r-20",
          "cells": [
            {
              "pinId": "d06-p97",
              "contextLabel": "Entries · Patch 20",
              "text": "01, 02, 04, 06, 11"
            },
            {
              "pinId": "d06-p98",
              "contextLabel": "Entries · Grower 20",
              "text": "Five growers"
            },
            {
              "pinId": "d06-p99",
              "contextLabel": "Entries · Class 20",
              "text": "Heaviest Onion"
            },
            {
              "pinId": "d06-p100",
              "contextLabel": "Entries · Address 20",
              "text": "Gardens in the village"
            },
            {
              "pinId": "d06-p101",
              "contextLabel": "Entries · Remark 20",
              "text": "Civil."
            }
          ]
        },
        {
          "rowId": "r-21",
          "cells": [
            {
              "pinId": "d06-p102",
              "contextLabel": "Entries · Patch 21",
              "text": "26, 27, 29, 30, 32"
            },
            {
              "pinId": "d06-p103",
              "contextLabel": "Entries · Grower 21",
              "text": "Five growers"
            },
            {
              "pinId": "d06-p104",
              "contextLabel": "Entries · Class 21",
              "text": "Heaviest Onion"
            },
            {
              "pinId": "d06-p105",
              "contextLabel": "Entries · Address 21",
              "text": "Long Drove field"
            },
            {
              "pinId": "d06-p106",
              "contextLabel": "Entries · Remark 21",
              "text": "Civil, but in rows."
            }
          ]
        },
        {
          "rowId": "r-22",
          "cells": [
            {
              "pinId": "d06-p107",
              "contextLabel": "Entries · Patch 22",
              "text": "33, 34, 35, 37"
            },
            {
              "pinId": "d06-p108",
              "contextLabel": "Entries · Grower 22",
              "text": "Four growers"
            },
            {
              "pinId": "d06-p109",
              "contextLabel": "Entries · Class 22",
              "text": "Heaviest Leek"
            },
            {
              "pinId": "d06-p110",
              "contextLabel": "Entries · Address 22",
              "text": "Long Drove field"
            },
            {
              "pinId": "d06-p111",
              "contextLabel": "Entries · Remark 22",
              "text": "Trenches. Mind your ankles."
            }
          ]
        },
        {
          "rowId": "r-23",
          "cells": [
            {
              "pinId": "d06-p112",
              "contextLabel": "Entries · Patch 23",
              "text": "15, 16, 18, 21"
            },
            {
              "pinId": "d06-p113",
              "contextLabel": "Entries · Grower 23",
              "text": "Four growers"
            },
            {
              "pinId": "d06-p114",
              "contextLabel": "Entries · Class 23",
              "text": "Beetroot and swede"
            },
            {
              "pinId": "d06-p115",
              "contextLabel": "Entries · Address 23",
              "text": "Gardens in the village"
            },
            {
              "pinId": "d06-p116",
              "contextLabel": "Entries · Remark 23",
              "text": "Quiet people."
            }
          ]
        },
        {
          "rowId": "r-24",
          "cells": [
            {
              "pinId": "d06-p117",
              "contextLabel": "Entries · Patch 24",
              "text": "25, 38, 39, 40, 42, 43, 44"
            },
            {
              "pinId": "d06-p118",
              "contextLabel": "Entries · Grower 24",
              "text": "Seven growers"
            },
            {
              "pinId": "d06-p119",
              "contextLabel": "Entries · Class 24",
              "text": "Cabbages and sunflowers"
            },
            {
              "pinId": "d06-p120",
              "contextLabel": "Entries · Address 24",
              "text": "Gardens in the village"
            },
            {
              "pinId": "d06-p121",
              "contextLabel": "Entries · Remark 24",
              "text": "No complaints yet."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "register",
      "code": "BOARD-07",
      "title": "Results Board from the Rehearsal",
      "subtitle": "Saturday 2 September, weighbridge hall",
      "categoryLabel": "RESULTS BOARD",
      "date": "02 Sep 2028",
      "author": "Rowkeeper",
      "headerNotePin": {
        "pinId": "d07-p01",
        "contextLabel": "Board · Heading",
        "text": "Made by Rowkeeper at 13:05 and printed again at 16:10. Exhibits: 23. Sound: 23. Test weights, four of 20 kg: 80.0 kg at 08:30 and 80.0 kg at 16:00, watched by Percy Dillowby and Hilda Cawthwick. Mr Blaydock did not bring an exhibit. He said that the gentleman was not travelling."
      },
      "columns": [
        "Entry",
        "Grower",
        "Exhibit",
        "Tape says",
        "Weight",
        "Condition",
        "Place"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d07-p02",
              "contextLabel": "Board · Entry 1",
              "text": "104"
            },
            {
              "pinId": "d07-p03",
              "contextLabel": "Board · Grower 1",
              "text": "Cyril Cawthwick"
            },
            {
              "pinId": "d07-p04",
              "contextLabel": "Board · Exhibit 1",
              "text": "Onion"
            },
            {
              "pinId": "d07-p05",
              "contextLabel": "Board · Tape says 1",
              "text": "–"
            },
            {
              "pinId": "d07-p06",
              "contextLabel": "Board · Weight 1",
              "text": "7.0 kg"
            },
            {
              "pinId": "d07-p07",
              "contextLabel": "Board · Condition 1",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p08",
              "contextLabel": "Board · Place 1",
              "text": "1st"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d07-p09",
              "contextLabel": "Board · Entry 2",
              "text": "109"
            },
            {
              "pinId": "d07-p10",
              "contextLabel": "Board · Grower 2",
              "text": "Nora Dillowby"
            },
            {
              "pinId": "d07-p11",
              "contextLabel": "Board · Exhibit 2",
              "text": "Onion"
            },
            {
              "pinId": "d07-p12",
              "contextLabel": "Board · Tape says 2",
              "text": "–"
            },
            {
              "pinId": "d07-p13",
              "contextLabel": "Board · Weight 2",
              "text": "7.0 kg"
            },
            {
              "pinId": "d07-p14",
              "contextLabel": "Board · Condition 2",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p15",
              "contextLabel": "Board · Place 2",
              "text": "2nd"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d07-p16",
              "contextLabel": "Board · Entry 3",
              "text": "113"
            },
            {
              "pinId": "d07-p17",
              "contextLabel": "Board · Grower 3",
              "text": "Hilda Cawthwick"
            },
            {
              "pinId": "d07-p18",
              "contextLabel": "Board · Exhibit 3",
              "text": "Onion"
            },
            {
              "pinId": "d07-p19",
              "contextLabel": "Board · Tape says 3",
              "text": "–"
            },
            {
              "pinId": "d07-p20",
              "contextLabel": "Board · Weight 3",
              "text": "7.0 kg"
            },
            {
              "pinId": "d07-p21",
              "contextLabel": "Board · Condition 3",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p22",
              "contextLabel": "Board · Place 3",
              "text": "3rd"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d07-p23",
              "contextLabel": "Board · Entry 4",
              "text": "117"
            },
            {
              "pinId": "d07-p24",
              "contextLabel": "Board · Grower 4",
              "text": "Stan Dabberthorne"
            },
            {
              "pinId": "d07-p25",
              "contextLabel": "Board · Exhibit 4",
              "text": "Onion"
            },
            {
              "pinId": "d07-p26",
              "contextLabel": "Board · Tape says 4",
              "text": "–"
            },
            {
              "pinId": "d07-p27",
              "contextLabel": "Board · Weight 4",
              "text": "7.0 kg"
            },
            {
              "pinId": "d07-p28",
              "contextLabel": "Board · Condition 4",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p29",
              "contextLabel": "Board · Place 4",
              "text": "4th"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d07-p30",
              "contextLabel": "Board · Entry 5",
              "text": "122"
            },
            {
              "pinId": "d07-p31",
              "contextLabel": "Board · Grower 5",
              "text": "Queenie Dunnimarsh"
            },
            {
              "pinId": "d07-p32",
              "contextLabel": "Board · Exhibit 5",
              "text": "Onion"
            },
            {
              "pinId": "d07-p33",
              "contextLabel": "Board · Tape says 5",
              "text": "–"
            },
            {
              "pinId": "d07-p34",
              "contextLabel": "Board · Weight 5",
              "text": "7.0 kg"
            },
            {
              "pinId": "d07-p35",
              "contextLabel": "Board · Condition 5",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p36",
              "contextLabel": "Board · Place 5",
              "text": "5th"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d07-p37",
              "contextLabel": "Board · Entry 6",
              "text": "128"
            },
            {
              "pinId": "d07-p38",
              "contextLabel": "Board · Grower 6",
              "text": "Alfred Dillowby"
            },
            {
              "pinId": "d07-p39",
              "contextLabel": "Board · Exhibit 6",
              "text": "Onion"
            },
            {
              "pinId": "d07-p40",
              "contextLabel": "Board · Tape says 6",
              "text": "–"
            },
            {
              "pinId": "d07-p41",
              "contextLabel": "Board · Weight 6",
              "text": "7.0 kg"
            },
            {
              "pinId": "d07-p42",
              "contextLabel": "Board · Condition 6",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p43",
              "contextLabel": "Board · Place 6",
              "text": "6th"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d07-p44",
              "contextLabel": "Board · Entry 7",
              "text": "134"
            },
            {
              "pinId": "d07-p45",
              "contextLabel": "Board · Grower 7",
              "text": "Ivy Dunnimarsh"
            },
            {
              "pinId": "d07-p46",
              "contextLabel": "Board · Exhibit 7",
              "text": "Leek"
            },
            {
              "pinId": "d07-p47",
              "contextLabel": "Board · Tape says 7",
              "text": "–"
            },
            {
              "pinId": "d07-p48",
              "contextLabel": "Board · Weight 7",
              "text": "5.5 kg"
            },
            {
              "pinId": "d07-p49",
              "contextLabel": "Board · Condition 7",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p50",
              "contextLabel": "Board · Place 7",
              "text": "1st"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d07-p51",
              "contextLabel": "Board · Entry 8",
              "text": "131"
            },
            {
              "pinId": "d07-p52",
              "contextLabel": "Board · Grower 8",
              "text": "Jack Dabberthorne"
            },
            {
              "pinId": "d07-p53",
              "contextLabel": "Board · Exhibit 8",
              "text": "Leek"
            },
            {
              "pinId": "d07-p54",
              "contextLabel": "Board · Tape says 8",
              "text": "–"
            },
            {
              "pinId": "d07-p55",
              "contextLabel": "Board · Weight 8",
              "text": "5.0 kg"
            },
            {
              "pinId": "d07-p56",
              "contextLabel": "Board · Condition 8",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p57",
              "contextLabel": "Board · Place 8",
              "text": "2nd"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d07-p58",
              "contextLabel": "Board · Entry 9",
              "text": "137"
            },
            {
              "pinId": "d07-p59",
              "contextLabel": "Board · Grower 9",
              "text": "Elsie Cawthwick"
            },
            {
              "pinId": "d07-p60",
              "contextLabel": "Board · Exhibit 9",
              "text": "Leek"
            },
            {
              "pinId": "d07-p61",
              "contextLabel": "Board · Tape says 9",
              "text": "–"
            },
            {
              "pinId": "d07-p62",
              "contextLabel": "Board · Weight 9",
              "text": "4.5 kg"
            },
            {
              "pinId": "d07-p63",
              "contextLabel": "Board · Condition 9",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p64",
              "contextLabel": "Board · Place 9",
              "text": "3rd"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d07-p65",
              "contextLabel": "Board · Entry 10",
              "text": "145"
            },
            {
              "pinId": "d07-p66",
              "contextLabel": "Board · Grower 10",
              "text": "Percy Dillowby"
            },
            {
              "pinId": "d07-p67",
              "contextLabel": "Board · Exhibit 10",
              "text": "Marrow"
            },
            {
              "pinId": "d07-p68",
              "contextLabel": "Board · Tape says 10",
              "text": "41 kg"
            },
            {
              "pinId": "d07-p69",
              "contextLabel": "Board · Weight 10",
              "text": "44.5 kg"
            },
            {
              "pinId": "d07-p70",
              "contextLabel": "Board · Condition 10",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p71",
              "contextLabel": "Board · Place 10",
              "text": "1st"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d07-p72",
              "contextLabel": "Board · Entry 11",
              "text": "148"
            },
            {
              "pinId": "d07-p73",
              "contextLabel": "Board · Grower 11",
              "text": "Maud Cawthwick"
            },
            {
              "pinId": "d07-p74",
              "contextLabel": "Board · Exhibit 11",
              "text": "Marrow"
            },
            {
              "pinId": "d07-p75",
              "contextLabel": "Board · Tape says 11",
              "text": "36 kg"
            },
            {
              "pinId": "d07-p76",
              "contextLabel": "Board · Weight 11",
              "text": "39.0 kg"
            },
            {
              "pinId": "d07-p77",
              "contextLabel": "Board · Condition 11",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p78",
              "contextLabel": "Board · Place 11",
              "text": "2nd"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d07-p79",
              "contextLabel": "Board · Entry 12",
              "text": "151"
            },
            {
              "pinId": "d07-p80",
              "contextLabel": "Board · Grower 12",
              "text": "Dot Mellingwood"
            },
            {
              "pinId": "d07-p81",
              "contextLabel": "Board · Exhibit 12",
              "text": "Marrow"
            },
            {
              "pinId": "d07-p82",
              "contextLabel": "Board · Tape says 12",
              "text": "28 kg"
            },
            {
              "pinId": "d07-p83",
              "contextLabel": "Board · Weight 12",
              "text": "31.0 kg"
            },
            {
              "pinId": "d07-p84",
              "contextLabel": "Board · Condition 12",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p85",
              "contextLabel": "Board · Place 12",
              "text": "3rd"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d07-p86",
              "contextLabel": "Board · Entry 13",
              "text": "159"
            },
            {
              "pinId": "d07-p87",
              "contextLabel": "Board · Grower 13",
              "text": "Gladys Dunnimarsh"
            },
            {
              "pinId": "d07-p88",
              "contextLabel": "Board · Exhibit 13",
              "text": "Pumpkin"
            },
            {
              "pinId": "d07-p89",
              "contextLabel": "Board · Tape says 13",
              "text": "248 kg"
            },
            {
              "pinId": "d07-p90",
              "contextLabel": "Board · Weight 13",
              "text": "277.0 kg"
            },
            {
              "pinId": "d07-p91",
              "contextLabel": "Board · Condition 13",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p92",
              "contextLabel": "Board · Place 13",
              "text": "1st"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d07-p93",
              "contextLabel": "Board · Entry 14",
              "text": "156"
            },
            {
              "pinId": "d07-p94",
              "contextLabel": "Board · Grower 14",
              "text": "Elijah Dabberthorne"
            },
            {
              "pinId": "d07-p95",
              "contextLabel": "Board · Exhibit 14",
              "text": "Pumpkin"
            },
            {
              "pinId": "d07-p96",
              "contextLabel": "Board · Tape says 14",
              "text": "210 kg"
            },
            {
              "pinId": "d07-p97",
              "contextLabel": "Board · Weight 14",
              "text": "226.5 kg"
            },
            {
              "pinId": "d07-p98",
              "contextLabel": "Board · Condition 14",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p99",
              "contextLabel": "Board · Place 14",
              "text": "2nd"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d07-p100",
              "contextLabel": "Board · Entry 15",
              "text": "162"
            },
            {
              "pinId": "d07-p101",
              "contextLabel": "Board · Grower 15",
              "text": "Colin Cawthwick"
            },
            {
              "pinId": "d07-p102",
              "contextLabel": "Board · Exhibit 15",
              "text": "Pumpkin"
            },
            {
              "pinId": "d07-p103",
              "contextLabel": "Board · Tape says 15",
              "text": "195 kg"
            },
            {
              "pinId": "d07-p104",
              "contextLabel": "Board · Weight 15",
              "text": "207.5 kg"
            },
            {
              "pinId": "d07-p105",
              "contextLabel": "Board · Condition 15",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p106",
              "contextLabel": "Board · Place 15",
              "text": "3rd"
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d07-p107",
              "contextLabel": "Board · Entry 16",
              "text": "165"
            },
            {
              "pinId": "d07-p108",
              "contextLabel": "Board · Grower 16",
              "text": "Neville Cawthwick"
            },
            {
              "pinId": "d07-p109",
              "contextLabel": "Board · Exhibit 16",
              "text": "Squash"
            },
            {
              "pinId": "d07-p110",
              "contextLabel": "Board · Tape says 16",
              "text": "88 kg"
            },
            {
              "pinId": "d07-p111",
              "contextLabel": "Board · Weight 16",
              "text": "94.5 kg"
            },
            {
              "pinId": "d07-p112",
              "contextLabel": "Board · Condition 16",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p113",
              "contextLabel": "Board · Place 16",
              "text": "1st"
            }
          ]
        },
        {
          "rowId": "r-17",
          "cells": [
            {
              "pinId": "d07-p114",
              "contextLabel": "Board · Entry 17",
              "text": "168"
            },
            {
              "pinId": "d07-p115",
              "contextLabel": "Board · Grower 17",
              "text": "Bessie Dillowby"
            },
            {
              "pinId": "d07-p116",
              "contextLabel": "Board · Exhibit 17",
              "text": "Squash"
            },
            {
              "pinId": "d07-p117",
              "contextLabel": "Board · Tape says 17",
              "text": "72 kg"
            },
            {
              "pinId": "d07-p118",
              "contextLabel": "Board · Weight 17",
              "text": "79.0 kg"
            },
            {
              "pinId": "d07-p119",
              "contextLabel": "Board · Condition 17",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p120",
              "contextLabel": "Board · Place 17",
              "text": "2nd"
            }
          ]
        },
        {
          "rowId": "r-18",
          "cells": [
            {
              "pinId": "d07-p121",
              "contextLabel": "Board · Entry 18",
              "text": "174"
            },
            {
              "pinId": "d07-p122",
              "contextLabel": "Board · Grower 18",
              "text": "Mabel Dabberthorne"
            },
            {
              "pinId": "d07-p123",
              "contextLabel": "Board · Exhibit 18",
              "text": "Cabbage"
            },
            {
              "pinId": "d07-p124",
              "contextLabel": "Board · Tape says 18",
              "text": "–"
            },
            {
              "pinId": "d07-p125",
              "contextLabel": "Board · Weight 18",
              "text": "28.5 kg"
            },
            {
              "pinId": "d07-p126",
              "contextLabel": "Board · Condition 18",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p127",
              "contextLabel": "Board · Place 18",
              "text": "1st"
            }
          ]
        },
        {
          "rowId": "r-19",
          "cells": [
            {
              "pinId": "d07-p128",
              "contextLabel": "Board · Entry 19",
              "text": "171"
            },
            {
              "pinId": "d07-p129",
              "contextLabel": "Board · Grower 19",
              "text": "Lionel Wharrambe"
            },
            {
              "pinId": "d07-p130",
              "contextLabel": "Board · Exhibit 19",
              "text": "Cabbage"
            },
            {
              "pinId": "d07-p131",
              "contextLabel": "Board · Tape says 19",
              "text": "–"
            },
            {
              "pinId": "d07-p132",
              "contextLabel": "Board · Weight 19",
              "text": "24.0 kg"
            },
            {
              "pinId": "d07-p133",
              "contextLabel": "Board · Condition 19",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p134",
              "contextLabel": "Board · Place 19",
              "text": "2nd"
            }
          ]
        },
        {
          "rowId": "r-20",
          "cells": [
            {
              "pinId": "d07-p135",
              "contextLabel": "Board · Entry 20",
              "text": "177"
            },
            {
              "pinId": "d07-p136",
              "contextLabel": "Board · Grower 20",
              "text": "Fred Dunnimarsh"
            },
            {
              "pinId": "d07-p137",
              "contextLabel": "Board · Exhibit 20",
              "text": "Beetroot"
            },
            {
              "pinId": "d07-p138",
              "contextLabel": "Board · Tape says 20",
              "text": "–"
            },
            {
              "pinId": "d07-p139",
              "contextLabel": "Board · Weight 20",
              "text": "11.0 kg"
            },
            {
              "pinId": "d07-p140",
              "contextLabel": "Board · Condition 20",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p141",
              "contextLabel": "Board · Place 20",
              "text": "1st"
            }
          ]
        },
        {
          "rowId": "r-21",
          "cells": [
            {
              "pinId": "d07-p142",
              "contextLabel": "Board · Entry 21",
              "text": "180"
            },
            {
              "pinId": "d07-p143",
              "contextLabel": "Board · Grower 21",
              "text": "Alma Dillowby"
            },
            {
              "pinId": "d07-p144",
              "contextLabel": "Board · Exhibit 21",
              "text": "Beetroot"
            },
            {
              "pinId": "d07-p145",
              "contextLabel": "Board · Tape says 21",
              "text": "–"
            },
            {
              "pinId": "d07-p146",
              "contextLabel": "Board · Weight 21",
              "text": "9.5 kg"
            },
            {
              "pinId": "d07-p147",
              "contextLabel": "Board · Condition 21",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p148",
              "contextLabel": "Board · Place 21",
              "text": "2nd"
            }
          ]
        },
        {
          "rowId": "r-22",
          "cells": [
            {
              "pinId": "d07-p149",
              "contextLabel": "Board · Entry 22",
              "text": "183"
            },
            {
              "pinId": "d07-p150",
              "contextLabel": "Board · Grower 22",
              "text": "Bert Cawthwick"
            },
            {
              "pinId": "d07-p151",
              "contextLabel": "Board · Exhibit 22",
              "text": "Swede"
            },
            {
              "pinId": "d07-p152",
              "contextLabel": "Board · Tape says 22",
              "text": "–"
            },
            {
              "pinId": "d07-p153",
              "contextLabel": "Board · Weight 22",
              "text": "13.5 kg"
            },
            {
              "pinId": "d07-p154",
              "contextLabel": "Board · Condition 22",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p155",
              "contextLabel": "Board · Place 22",
              "text": "1st"
            }
          ]
        },
        {
          "rowId": "r-23",
          "cells": [
            {
              "pinId": "d07-p156",
              "contextLabel": "Board · Entry 23",
              "text": "186"
            },
            {
              "pinId": "d07-p157",
              "contextLabel": "Board · Grower 23",
              "text": "Joan Dabberthorne"
            },
            {
              "pinId": "d07-p158",
              "contextLabel": "Board · Exhibit 23",
              "text": "Swede"
            },
            {
              "pinId": "d07-p159",
              "contextLabel": "Board · Tape says 23",
              "text": "–"
            },
            {
              "pinId": "d07-p160",
              "contextLabel": "Board · Weight 23",
              "text": "12.0 kg"
            },
            {
              "pinId": "d07-p161",
              "contextLabel": "Board · Condition 23",
              "text": "SOUND"
            },
            {
              "pinId": "d07-p162",
              "contextLabel": "Board · Place 23",
              "text": "2nd"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-08",
      "kind": "email",
      "code": "NEWS-08",
      "title": "Letters to The Quadderby Grower",
      "subtitle": "The Society’s newsletter, September number",
      "categoryLabel": "NEWSLETTER",
      "date": "05 Sep 2028",
      "author": "Purdey Ragwin",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Lionel Wharrambe, Lamp Cottages",
          "to": "The Quadderby Grower",
          "sentAt": "29 Aug 2028",
          "subject": "Your excellent magazine",
          "headerPin": {
            "pinId": "d08-p01",
            "contextLabel": "Letters · Letter 1 heading",
            "text": "Lionel Wharrambe, Lamp Cottages. Your excellent magazine."
          },
          "bodyParagraphs": [
            {
              "pinId": "d08-p02",
              "contextLabel": "Letters · Letter 1, part 1",
              "text": "Dear Editor, I write to thank the Society for its magazine, which I consider the best thing of its kind in the county. I am a slow reader, but I have now been through all forty-four parts twice, the first time in July."
            },
            {
              "pinId": "d08-p03",
              "contextLabel": "Letters · Letter 1, part 2",
              "text": "Number 23 writes about slugs with real feeling. Number 17 and the affair of the water butt ought to be sent to the wireless. Number 7 describes the stars as seen from a deckchair, and I was sorry when it came on to rain."
            },
            {
              "pinId": "d08-p04",
              "contextLabel": "Letters · Letter 1, part 3",
              "text": "But the one that I turn to first is number 13, about the lady and her hip. She has been so brave, and has told nobody, and last Sunday evening I found that I had put out a second cup."
            },
            {
              "pinId": "d08-p05",
              "contextLabel": "Letters · Letter 1, part 4",
              "text": "I have one suggestion. The parts are added to on different days, and one has to keep looking. Could they not all come out on a Sunday? I should add that number 10 is my own. It is mostly cabbages, and I was flattered to be included."
            }
          ],
          "signature": "L. Wharrambe"
        },
        {
          "messageId": "m-02",
          "from": "The Editor",
          "to": "The Quadderby Grower",
          "sentAt": "30 Aug 2028",
          "subject": "A note on the above",
          "headerPin": {
            "pinId": "d08-p06",
            "contextLabel": "Letters · Letter 2 heading",
            "text": "The Editor. A note on the above."
          },
          "bodyParagraphs": [
            {
              "pinId": "d08-p07",
              "contextLabel": "Letters · Letter 2, part 1",
              "text": "We do not publish a magazine, unless you count this. Mr Wharrambe is my uncle and a great reader. We are looking into it. P.R."
            }
          ],
          "signature": "Purdey Ragwin"
        },
        {
          "messageId": "m-03",
          "from": "T. Nunn, art club",
          "to": "The Quadderby Grower",
          "sentAt": "1 Sep 2028",
          "subject": "With thanks for the paper",
          "headerPin": {
            "pinId": "d08-p08",
            "contextLabel": "Letters · Letter 3 heading",
            "text": "T. Nunn, art club. With thanks for the paper."
          },
          "bodyParagraphs": [
            {
              "pinId": "d08-p09",
              "contextLabel": "Letters · Letter 3, part 1",
              "text": "The art club thanks everybody for their old newsletters. We asked for a few and were given eleven months. Nearly all of it has gone to Hattie Tuckwell, who is nine. She is making something large and will not say what."
            },
            {
              "pinId": "d08-p10",
              "contextLabel": "Letters · Letter 3, part 2",
              "text": "The hall was wanted for bingo on Saturday 19 August, so she took the varnish home to give it a second coat there. She called for the tin at half past five and would not be helped. We hear that whatever it is has since been rained on."
            }
          ],
          "signature": "T. Nunn"
        },
        {
          "messageId": "m-04",
          "from": "Elijah Dabberthorne, Dyke End Farm",
          "to": "The Quadderby Grower",
          "sentAt": "3 Sep 2028",
          "subject": "Whoever it is",
          "headerPin": {
            "pinId": "d08-p11",
            "contextLabel": "Letters · Letter 4 heading",
            "text": "Elijah Dabberthorne, Dyke End Farm. Whoever it is."
          },
          "bodyParagraphs": [
            {
              "pinId": "d08-p12",
              "contextLabel": "Letters · Letter 4, part 1",
              "text": "Would whoever is saying “Good morning, please take a ticket” to me at nine o’clock every day kindly stop. I was asleep. I have looked behind the pumpkin and there is nobody there. It is a lady with a very nice voice."
            }
          ],
          "signature": "E. Dabberthorne"
        },
        {
          "messageId": "m-05",
          "from": "Ralph Dillowby, Pump Lane",
          "to": "The Quadderby Grower",
          "sentAt": "4 Sep 2028",
          "subject": "That scale",
          "headerPin": {
            "pinId": "d08-p13",
            "contextLabel": "Letters · Letter 5 heading",
            "text": "Ralph Dillowby, Pump Lane. That scale."
          },
          "bodyParagraphs": [
            {
              "pinId": "d08-p14",
              "contextLabel": "Letters · Letter 5, part 1",
              "text": "I have measured pumpkins with a tape since 1981 and the table has always been near enough. On Saturday every big one went over it, some by more than a tenth. I do not say that anybody has been at the scale. I say that it is generous, and I should like to know to whom."
            }
          ],
          "signature": "R. Dillowby"
        },
        {
          "messageId": "m-06",
          "from": "The Hall Committee",
          "to": "The Quadderby Grower",
          "sentAt": "4 Sep 2028",
          "subject": "Soup and other matters",
          "headerPin": {
            "pinId": "d08-p15",
            "contextLabel": "Letters · Letter 6 heading",
            "text": "The Hall Committee. Soup and other matters."
          },
          "bodyParagraphs": [
            {
              "pinId": "d08-p16",
              "contextLabel": "Letters · Letter 6, part 1",
              "text": "Mrs Ragwin wishes it known that 61 bowls were served at the rehearsal, between twenty to one and two. A mouse was found on the Sunday and has been rehomed. The stretcher needs a new wheel."
            }
          ],
          "signature": "Hall Committee"
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "orgchart",
      "code": "WHO-09",
      "title": "Who Is Who",
      "subtitle": "Tithewright and the Society",
      "categoryLabel": "STAFF CHART",
      "date": "11 Sep 2028",
      "author": "Eustace Hepplestone",
      "entityHeaderPin": {
        "pinId": "d09-p01",
        "contextLabel": "Who · Heading",
        "text": "Tithewright is three people and a van. The Society is everybody else. These are the ones you may need."
      },
      "nodes": [
        {
          "id": "n-01",
          "pinId": "d09-p02",
          "contextLabel": "Who · Ansel Brocklewood",
          "roleTitle": "Founder",
          "holderName": "Ansel Brocklewood",
          "department": "Tithewright",
          "meta": "Came here from Croydon in 2025 with a laptop and new boots",
          "tier": 0
        },
        {
          "id": "n-02",
          "pinId": "d09-p03",
          "contextLabel": "Who · Olwen Dillowby",
          "roleTitle": "Operations Manager",
          "holderName": "Olwen Dillowby",
          "department": "Tithewright",
          "meta": "Answers the questions and closes the support tickets",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-03",
          "pinId": "d09-p04",
          "contextLabel": "Who · Juno Pockthorpe",
          "roleTitle": "Field Engineer",
          "holderName": "Juno Pockthorpe",
          "department": "Tithewright",
          "meta": "Fits and mends every camera. Has given each of them a name",
          "parentId": "n-01",
          "tier": 1
        },
        {
          "id": "n-04",
          "pinId": "d09-p05",
          "contextLabel": "Who · Eustace Hepplestone",
          "roleTitle": "President",
          "holderName": "Eustace Hepplestone",
          "department": "The Society",
          "meta": "Since 2016, when nobody else would",
          "tier": 0
        },
        {
          "id": "n-05",
          "pinId": "d09-p06",
          "contextLabel": "Who · Purdey Ragwin",
          "roleTitle": "Show Secretary",
          "holderName": "Purdey Ragwin",
          "department": "The Society",
          "meta": "140 entries, all on recipe cards",
          "parentId": "n-04",
          "tier": 1
        },
        {
          "id": "n-06",
          "pinId": "d09-p07",
          "contextLabel": "Who · Wynford Scruttle",
          "roleTitle": "Chief Weighman",
          "holderName": "Wynford Scruttle",
          "department": "The Society",
          "meta": "Coal merchant until 2015. Taught Dot Mellingwood to weigh",
          "parentId": "n-04",
          "tier": 1
        },
        {
          "id": "n-07",
          "pinId": "d09-p08",
          "contextLabel": "Who · Bharat Solanki-Finch",
          "roleTitle": "Chief Judge",
          "holderName": "Bharat Solanki-Finch",
          "department": "The Society",
          "meta": "Dentist from Monday to Friday",
          "parentId": "n-04",
          "tier": 1
        },
        {
          "id": "n-08",
          "pinId": "d09-p09",
          "contextLabel": "Who · Nesta Cropthwaite",
          "roleTitle": "Onion Steward",
          "holderName": "Nesta Cropthwaite",
          "department": "The Society",
          "meta": "Chapel organist. Writes everything in a hymn book",
          "parentId": "n-06",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d09-p10",
          "contextLabel": "Who · Note on the cameras",
          "text": "Vellikam makes the cameras. Crickmarsh Supplies sells them. Tithewright rents them to us. A letter from the maker goes to whoever bought from the maker."
        },
        {
          "pinId": "d09-p11",
          "contextLabel": "Who · Note on the scale",
          "text": "The platform scale is new this year and came with Rowkeeper. The old beam scale, with its sliding weights, went to a museum. The parcel scale in the hall office belongs to the Post Office, and nobody has told it."
        }
      ]
    },
    {
      "id": "doc-10",
      "kind": "log",
      "code": "ALERT-10",
      "title": "Night Alert Log",
      "subtitle": "A selection from five patches",
      "categoryLabel": "ALERT LOG",
      "date": "10 Sep 2028",
      "author": "Rowkeeper alert desk",
      "systemName": "Rowkeeper alert desk, 10.44.1.10",
      "queryWindowPin": {
        "pinId": "d10-p01",
        "contextLabel": "Alerts · Range",
        "text": "12 July to 10 September 2028. Cameras 13, 19, 22, 23 and 24. “Target” is who was sent the alert besides the grower. Weight is an estimate of the largest vegetable in view. Pictures older than 30 days: none held."
      },
      "entries": [
        {
          "pinId": "d10-p02",
          "contextLabel": "Alerts · Line 01",
          "timestamp": "12 Jul 04:50",
          "actor": "Camera 23",
          "sourceIp": "10.44.8.23",
          "action": "Alert",
          "target": "Patches 19, 22, 24",
          "outcome": "SENT",
          "detail": "Hooded figure with a paintbrush. Ties a flower shut. Est. 31 kg."
        },
        {
          "pinId": "d10-p03",
          "contextLabel": "Alerts · Line 02",
          "timestamp": "2 Aug 23:14",
          "actor": "Camera 22",
          "sourceIp": "10.44.8.22",
          "action": "Alert",
          "target": "Patches 19, 23, 24",
          "outcome": "SENT",
          "detail": "Hedgehog. Est. 88 kg (vegetable)."
        },
        {
          "pinId": "d10-p04",
          "contextLabel": "Alerts · Line 03",
          "timestamp": "5 Aug 22:40",
          "actor": "Camera 22",
          "sourceIp": "10.44.8.22",
          "action": "Alert",
          "target": "Patches 19, 23, 24",
          "outcome": "SENT",
          "detail": "Mr Blaydock, singing. Est. 88 kg."
        },
        {
          "pinId": "d10-p05",
          "contextLabel": "Alerts · Line 04",
          "timestamp": "8 Aug 21:58",
          "actor": "Camera 23",
          "sourceIp": "10.44.8.23",
          "action": "Alert",
          "target": "Patches 19, 22, 24",
          "outcome": "SENT",
          "detail": "Dot Mellingwood with two watering cans. Est. 74 kg."
        },
        {
          "pinId": "d10-p06",
          "contextLabel": "Alerts · Line 05",
          "timestamp": "11 Aug 23:31",
          "actor": "Camera 22",
          "sourceIp": "10.44.8.22",
          "action": "Alert",
          "target": "Patches 19, 23, 24",
          "outcome": "SENT",
          "detail": "Hedgehog. Hedgehog. Est. 88 kg."
        },
        {
          "pinId": "d10-p07",
          "contextLabel": "Alerts · Line 06",
          "timestamp": "13 Aug 22:05",
          "actor": "Camera 13",
          "sourceIp": "10.44.8.13",
          "action": "Alert",
          "target": "Patches 12, 14, 17",
          "outcome": "SENT",
          "detail": "Ivy Dunnimarsh, walking with a stick. Est. 6 kg."
        },
        {
          "pinId": "d10-p08",
          "contextLabel": "Alerts · Line 07",
          "timestamp": "19 Aug 17:40",
          "actor": "Camera 22",
          "sourceIp": "10.44.8.22",
          "action": "Alert",
          "target": "Patches 19, 23, 24",
          "outcome": "SENT",
          "detail": "Object of interest lifted by one person, height 1.3 m, one hand. Est. 88 kg."
        },
        {
          "pinId": "d10-p09",
          "contextLabel": "Alerts · Line 08",
          "timestamp": "20 Aug 06:15",
          "actor": "Camera 22",
          "sourceIp": "10.44.8.22",
          "action": "Alert",
          "target": "Patches 19, 23, 24",
          "outcome": "SENT",
          "detail": "Object of interest returned. Mr Blaydock, singing. Est. 88 kg."
        },
        {
          "pinId": "d10-p10",
          "contextLabel": "Alerts · Line 09",
          "timestamp": "23 Aug 08:10",
          "actor": "Camera 22",
          "sourceIp": "10.44.8.22",
          "action": "Alert",
          "target": "Patches 19, 23, 24",
          "outcome": "SENT",
          "detail": "Lens covered. Tweed."
        },
        {
          "pinId": "d10-p11",
          "contextLabel": "Alerts · Line 10",
          "timestamp": "24 Aug 23:02",
          "actor": "Camera 24",
          "sourceIp": "10.44.8.24",
          "action": "Alert",
          "target": "Patches 19, 22, 23",
          "outcome": "SENT",
          "detail": "Percy Dillowby at the fence with binoculars. Est. 69 kg."
        },
        {
          "pinId": "d10-p12",
          "contextLabel": "Alerts · Line 11",
          "timestamp": "27 Aug 21:47",
          "actor": "Camera 22",
          "sourceIp": "10.44.8.22",
          "action": "Alert",
          "target": "Patches 19, 23, 24",
          "outcome": "SENT",
          "detail": "Heavy rain. Est. 88 kg."
        },
        {
          "pinId": "d10-p13",
          "contextLabel": "Alerts · Line 12",
          "timestamp": "28 Aug 05:30",
          "actor": "Camera 22",
          "sourceIp": "10.44.8.22",
          "action": "Alert",
          "target": "Patches 19, 23, 24",
          "outcome": "SENT",
          "detail": "Mr Blaydock with a towel. Not singing. Est. 71 kg."
        },
        {
          "pinId": "d10-p14",
          "contextLabel": "Alerts · Line 13",
          "timestamp": "3 Sep 22:19",
          "actor": "Camera 23",
          "sourceIp": "10.44.8.23",
          "action": "Alert",
          "target": "Patches 19, 22, 24",
          "outcome": "SENT",
          "detail": "Dot Mellingwood. Second cup on the step. Est. 91 kg."
        },
        {
          "pinId": "d10-p15",
          "contextLabel": "Alerts · Line 14",
          "timestamp": "6 Sep 23:44",
          "actor": "Camera 19",
          "sourceIp": "10.44.8.19",
          "action": "Alert",
          "target": "Patches 22, 23, 24",
          "outcome": "SENT",
          "detail": "Percy Dillowby, asleep, sitting up. Est. 77 kg."
        },
        {
          "pinId": "d10-p16",
          "contextLabel": "Alerts · Line 15",
          "timestamp": "9 Sep 22:31",
          "actor": "Camera 22",
          "sourceIp": "10.44.8.22",
          "action": "Alert",
          "target": "Patches 19, 23, 24",
          "outcome": "SENT",
          "detail": "Hedgehog. Mr Blaydock says goodnight to hedgehog. Est. 71 kg."
        }
      ]
    },
    {
      "id": "doc-11",
      "kind": "certificate",
      "code": "SCALE-11",
      "title": "Certificate for a Platform Scale",
      "subtitle": "Weighbridge hall, Quadderby",
      "categoryLabel": "TEST CERTIFICATE",
      "date": "24 Aug 2028",
      "author": "Poundwick Weighing Ltd",
      "issuerName": "Poundwick Weighing Ltd",
      "standardTitle": "Verification of a weighing machine, accuracy class III",
      "signatory": "H. Dabberthorne, verifier",
      "certificateNumberPin": {
        "pinId": "d11-p01",
        "contextLabel": "Scale · Number",
        "text": "DW 28/1174"
      },
      "registeredEntityPin": {
        "pinId": "d11-p02",
        "contextLabel": "Scale · Machine",
        "text": "One floor scale, platform 1.5 by 1.5 metres, serial PF-20877, supplied with Rowkeeper"
      },
      "scopeStatementPin": {
        "pinId": "d11-p03",
        "contextLabel": "Scale · Capacity",
        "text": "Max 1,500 kg. Min 10 kg. Steps of 0.5 kg."
      },
      "coveredLocationsPin": {
        "pinId": "d11-p04",
        "contextLabel": "Scale · Result",
        "text": "Tested where it stands, from 10 kg to 1,500 kg, going up and coming down. Every reading was inside the limits. PASSED."
      },
      "validityDatesPin": {
        "pinId": "d11-p05",
        "contextLabel": "Scale · Dates",
        "text": "Tested 24 August 2028. Next test due 23 August 2029, or sooner if it is moved or flooded."
      },
      "accreditationNotePin": {
        "pinId": "d11-p06",
        "contextLabel": "Scale · Small print",
        "text": "Min is the smallest load for which this certificate speaks. The machine will still show a figure for less."
      }
    },
    {
      "id": "doc-12",
      "kind": "register",
      "code": "STOCK-12",
      "title": "Camera Register",
      "subtitle": "Every unit, where it came from and where it went",
      "categoryLabel": "EQUIPMENT REGISTER",
      "date": "08 Sep 2028",
      "author": "Juno Pockthorpe",
      "headerNotePin": {
        "pinId": "d12-p01",
        "contextLabel": "Cameras · Heading",
        "text": "Everything we have staked out in Quadderby. “Reset” means that I held the button in until the light went green. Names are mine and do not appear on the invoice."
      },
      "columns": [
        "Line",
        "Model",
        "How many",
        "Patches",
        "Where from",
        "Remark"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d12-p02",
              "contextLabel": "Cameras · Line 1",
              "text": "A"
            },
            {
              "pinId": "d12-p03",
              "contextLabel": "Cameras · Model 1",
              "text": "VK2"
            },
            {
              "pinId": "d12-p04",
              "contextLabel": "Cameras · How many 1",
              "text": "8"
            },
            {
              "pinId": "d12-p05",
              "contextLabel": "Cameras · Patches 1",
              "text": "03, 08, 10, 14, 19, 22, 23, 24"
            },
            {
              "pinId": "d12-p06",
              "contextLabel": "Cameras · Where from 1",
              "text": "Crickmarsh, new, April 2027"
            },
            {
              "pinId": "d12-p07",
              "contextLabel": "Cameras · Remark 1",
              "text": "The first eight. They have seen things."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d12-p08",
              "contextLabel": "Cameras · Line 2",
              "text": "B"
            },
            {
              "pinId": "d12-p09",
              "contextLabel": "Cameras · Model 2",
              "text": "VK2"
            },
            {
              "pinId": "d12-p10",
              "contextLabel": "Cameras · How many 2",
              "text": "17"
            },
            {
              "pinId": "d12-p11",
              "contextLabel": "Cameras · Patches 2",
              "text": "02, 04, 06, 15, 16, 18, 21, 27, 29, 30, 32, 34, 35, 37, 39, 40, 43"
            },
            {
              "pinId": "d12-p12",
              "contextLabel": "Cameras · Where from 2",
              "text": "Crickmarsh, new, January 2028"
            },
            {
              "pinId": "d12-p13",
              "contextLabel": "Cameras · Remark 2",
              "text": "No faults. No friends either."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d12-p14",
              "contextLabel": "Cameras · Line 3",
              "text": "C1"
            },
            {
              "pinId": "d12-p15",
              "contextLabel": "Cameras · Model 3",
              "text": "VK2, serial 30412"
            },
            {
              "pinId": "d12-p16",
              "contextLabel": "Cameras · How many 3",
              "text": "1"
            },
            {
              "pinId": "d12-p17",
              "contextLabel": "Cameras · Patches 3",
              "text": "07"
            },
            {
              "pinId": "d12-p18",
              "contextLabel": "Cameras · Where from 3",
              "text": "Crickmarsh, returned stock from a shop that closed. Reset 3 March 2028"
            },
            {
              "pinId": "d12-p19",
              "contextLabel": "Cameras · Remark 3",
              "text": "Voice works. Named Aunt Pat."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d12-p20",
              "contextLabel": "Cameras · Line 4",
              "text": "C2"
            },
            {
              "pinId": "d12-p21",
              "contextLabel": "Cameras · Model 4",
              "text": "VK2, serial 30415"
            },
            {
              "pinId": "d12-p22",
              "contextLabel": "Cameras · How many 4",
              "text": "1"
            },
            {
              "pinId": "d12-p23",
              "contextLabel": "Cameras · Patches 4",
              "text": "11"
            },
            {
              "pinId": "d12-p24",
              "contextLabel": "Cameras · Where from 4",
              "text": "As line C1. Reset 3 March 2028"
            },
            {
              "pinId": "d12-p25",
              "contextLabel": "Cameras · Remark 4",
              "text": "Named Roger."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d12-p26",
              "contextLabel": "Cameras · Line 5",
              "text": "C3"
            },
            {
              "pinId": "d12-p27",
              "contextLabel": "Cameras · Model 5",
              "text": "VK2, serial 30416"
            },
            {
              "pinId": "d12-p28",
              "contextLabel": "Cameras · How many 5",
              "text": "1"
            },
            {
              "pinId": "d12-p29",
              "contextLabel": "Cameras · Patches 5",
              "text": "26"
            },
            {
              "pinId": "d12-p30",
              "contextLabel": "Cameras · Where from 5",
              "text": "As line C1. Reset 3 March 2028"
            },
            {
              "pinId": "d12-p31",
              "contextLabel": "Cameras · Remark 5",
              "text": "Named Sandra."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d12-p32",
              "contextLabel": "Cameras · Line 6",
              "text": "C4"
            },
            {
              "pinId": "d12-p33",
              "contextLabel": "Cameras · Model 6",
              "text": "VK2, serial 30421"
            },
            {
              "pinId": "d12-p34",
              "contextLabel": "Cameras · How many 6",
              "text": "1"
            },
            {
              "pinId": "d12-p35",
              "contextLabel": "Cameras · Patches 6",
              "text": "33"
            },
            {
              "pinId": "d12-p36",
              "contextLabel": "Cameras · Where from 6",
              "text": "As line C1. Reset 3 March 2028"
            },
            {
              "pinId": "d12-p37",
              "contextLabel": "Cameras · Remark 6",
              "text": "Named The Bishop."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d12-p38",
              "contextLabel": "Cameras · Line 7",
              "text": "C5"
            },
            {
              "pinId": "d12-p39",
              "contextLabel": "Cameras · Model 7",
              "text": "VK2, serial 30422"
            },
            {
              "pinId": "d12-p40",
              "contextLabel": "Cameras · How many 7",
              "text": "1"
            },
            {
              "pinId": "d12-p41",
              "contextLabel": "Cameras · Patches 7",
              "text": "38"
            },
            {
              "pinId": "d12-p42",
              "contextLabel": "Cameras · Where from 7",
              "text": "As line C1. Reset 3 March 2028"
            },
            {
              "pinId": "d12-p43",
              "contextLabel": "Cameras · Remark 7",
              "text": "Lens scratched. Named Winker."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d12-p44",
              "contextLabel": "Cameras · Line 8",
              "text": "C6"
            },
            {
              "pinId": "d12-p45",
              "contextLabel": "Cameras · Model 8",
              "text": "VK2, serial 30430"
            },
            {
              "pinId": "d12-p46",
              "contextLabel": "Cameras · How many 8",
              "text": "1"
            },
            {
              "pinId": "d12-p47",
              "contextLabel": "Cameras · Patches 8",
              "text": "42"
            },
            {
              "pinId": "d12-p48",
              "contextLabel": "Cameras · Where from 8",
              "text": "As line C1. Reset 3 March 2028"
            },
            {
              "pinId": "d12-p49",
              "contextLabel": "Cameras · Remark 8",
              "text": "Named Mrs Pym."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d12-p50",
              "contextLabel": "Cameras · Line 9",
              "text": "D"
            },
            {
              "pinId": "d12-p51",
              "contextLabel": "Cameras · Model 9",
              "text": "VK3"
            },
            {
              "pinId": "d12-p52",
              "contextLabel": "Cameras · How many 9",
              "text": "13"
            },
            {
              "pinId": "d12-p53",
              "contextLabel": "Cameras · Patches 9",
              "text": "01, 05, 09, 12, 13, 17, 20, 25, 28, 31, 36, 41, 44"
            },
            {
              "pinId": "d12-p54",
              "contextLabel": "Cameras · Where from 9",
              "text": "Crickmarsh, new, April 2028"
            },
            {
              "pinId": "d12-p55",
              "contextLabel": "Cameras · Remark 9",
              "text": "Newer, dearer, better battery. No character yet."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d12-p56",
              "contextLabel": "Cameras · Line 10",
              "text": "E"
            },
            {
              "pinId": "d12-p57",
              "contextLabel": "Cameras · Model 10",
              "text": "VK3"
            },
            {
              "pinId": "d12-p58",
              "contextLabel": "Cameras · How many 10",
              "text": "2"
            },
            {
              "pinId": "d12-p59",
              "contextLabel": "Cameras · Patches 10",
              "text": "In the van"
            },
            {
              "pinId": "d12-p60",
              "contextLabel": "Cameras · Where from 10",
              "text": "Crickmarsh, new, April 2028"
            },
            {
              "pinId": "d12-p61",
              "contextLabel": "Cameras · Remark 10",
              "text": "Spares."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "register",
      "code": "ACCT-13",
      "title": "Camera Accounts",
      "subtitle": "Exported from the Vellikam service",
      "categoryLabel": "ACCOUNT EXPORT",
      "date": "08 Sep 2028",
      "author": "Vellikam self-service",
      "headerNotePin": {
        "pinId": "d13-p01",
        "contextLabel": "Accounts · Heading",
        "text": "Asked for by A-77120 (Tithewright) on Friday 8 September 2028 at 10:20. Twelve serial numbers, chosen by the person asking. An account can open live pictures and sound, and set the voice."
      },
      "columns": [
        "Serial",
        "Patch",
        "Account 1",
        "Account 2",
        "Voice",
        "Last opened"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Accounts · Serial 1",
              "text": "30207"
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Accounts · Patch 1",
              "text": "22"
            },
            {
              "pinId": "d13-p04",
              "contextLabel": "Accounts · Account 1 1",
              "text": "A-77120, since 12 April 2027"
            },
            {
              "pinId": "d13-p05",
              "contextLabel": "Accounts · Account 2 1",
              "text": "–"
            },
            {
              "pinId": "d13-p06",
              "contextLabel": "Accounts · Voice 1",
              "text": "Off"
            },
            {
              "pinId": "d13-p07",
              "contextLabel": "Accounts · Last opened 1",
              "text": "A-77120, 7 Sep 21:40"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d13-p08",
              "contextLabel": "Accounts · Serial 2",
              "text": "30208"
            },
            {
              "pinId": "d13-p09",
              "contextLabel": "Accounts · Patch 2",
              "text": "23"
            },
            {
              "pinId": "d13-p10",
              "contextLabel": "Accounts · Account 1 2",
              "text": "A-77120, since 12 April 2027"
            },
            {
              "pinId": "d13-p11",
              "contextLabel": "Accounts · Account 2 2",
              "text": "–"
            },
            {
              "pinId": "d13-p12",
              "contextLabel": "Accounts · Voice 2",
              "text": "Off"
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Accounts · Last opened 2",
              "text": "A-77120, 7 Sep 21:41"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d13-p14",
              "contextLabel": "Accounts · Serial 3",
              "text": "30311"
            },
            {
              "pinId": "d13-p15",
              "contextLabel": "Accounts · Patch 3",
              "text": "02"
            },
            {
              "pinId": "d13-p16",
              "contextLabel": "Accounts · Account 1 3",
              "text": "A-77120, since 19 January 2028"
            },
            {
              "pinId": "d13-p17",
              "contextLabel": "Accounts · Account 2 3",
              "text": "–"
            },
            {
              "pinId": "d13-p18",
              "contextLabel": "Accounts · Voice 3",
              "text": "Off"
            },
            {
              "pinId": "d13-p19",
              "contextLabel": "Accounts · Last opened 3",
              "text": "A-77120, 7 Sep 21:38"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d13-p20",
              "contextLabel": "Accounts · Serial 4",
              "text": "30318"
            },
            {
              "pinId": "d13-p21",
              "contextLabel": "Accounts · Patch 4",
              "text": "27"
            },
            {
              "pinId": "d13-p22",
              "contextLabel": "Accounts · Account 1 4",
              "text": "A-77120, since 19 January 2028"
            },
            {
              "pinId": "d13-p23",
              "contextLabel": "Accounts · Account 2 4",
              "text": "–"
            },
            {
              "pinId": "d13-p24",
              "contextLabel": "Accounts · Voice 4",
              "text": "Off"
            },
            {
              "pinId": "d13-p25",
              "contextLabel": "Accounts · Last opened 4",
              "text": "A-77120, 7 Sep 21:43"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d13-p26",
              "contextLabel": "Accounts · Serial 5",
              "text": "30412"
            },
            {
              "pinId": "d13-p27",
              "contextLabel": "Accounts · Patch 5",
              "text": "07"
            },
            {
              "pinId": "d13-p28",
              "contextLabel": "Accounts · Account 1 5",
              "text": "A-20418, since 9 May 2025"
            },
            {
              "pinId": "d13-p29",
              "contextLabel": "Accounts · Account 2 5",
              "text": "A-77120, since 3 March 2028"
            },
            {
              "pinId": "d13-p30",
              "contextLabel": "Accounts · Voice 5",
              "text": "09:00 daily, “Good morning. Please take a ticket.” Set by A-20418"
            },
            {
              "pinId": "d13-p31",
              "contextLabel": "Accounts · Last opened 5",
              "text": "A-20418, 8 Sep 08:52"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d13-p32",
              "contextLabel": "Accounts · Serial 6",
              "text": "30415"
            },
            {
              "pinId": "d13-p33",
              "contextLabel": "Accounts · Patch 6",
              "text": "11"
            },
            {
              "pinId": "d13-p34",
              "contextLabel": "Accounts · Account 1 6",
              "text": "A-20418, since 9 May 2025"
            },
            {
              "pinId": "d13-p35",
              "contextLabel": "Accounts · Account 2 6",
              "text": "A-77120, since 3 March 2028"
            },
            {
              "pinId": "d13-p36",
              "contextLabel": "Accounts · Voice 6",
              "text": "Off"
            },
            {
              "pinId": "d13-p37",
              "contextLabel": "Accounts · Last opened 6",
              "text": "A-77120, 7 Sep 21:39"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d13-p38",
              "contextLabel": "Accounts · Serial 7",
              "text": "30416"
            },
            {
              "pinId": "d13-p39",
              "contextLabel": "Accounts · Patch 7",
              "text": "26"
            },
            {
              "pinId": "d13-p40",
              "contextLabel": "Accounts · Account 1 7",
              "text": "A-20418, since 9 May 2025"
            },
            {
              "pinId": "d13-p41",
              "contextLabel": "Accounts · Account 2 7",
              "text": "A-77120, since 3 March 2028"
            },
            {
              "pinId": "d13-p42",
              "contextLabel": "Accounts · Voice 7",
              "text": "Off"
            },
            {
              "pinId": "d13-p43",
              "contextLabel": "Accounts · Last opened 7",
              "text": "A-77120, 7 Sep 21:43"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d13-p44",
              "contextLabel": "Accounts · Serial 8",
              "text": "30421"
            },
            {
              "pinId": "d13-p45",
              "contextLabel": "Accounts · Patch 8",
              "text": "33"
            },
            {
              "pinId": "d13-p46",
              "contextLabel": "Accounts · Account 1 8",
              "text": "A-20418, since 9 May 2025"
            },
            {
              "pinId": "d13-p47",
              "contextLabel": "Accounts · Account 2 8",
              "text": "A-77120, since 3 March 2028"
            },
            {
              "pinId": "d13-p48",
              "contextLabel": "Accounts · Voice 8",
              "text": "Off"
            },
            {
              "pinId": "d13-p49",
              "contextLabel": "Accounts · Last opened 8",
              "text": "A-20418, 8 Sep 08:53"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d13-p50",
              "contextLabel": "Accounts · Serial 9",
              "text": "30422"
            },
            {
              "pinId": "d13-p51",
              "contextLabel": "Accounts · Patch 9",
              "text": "38"
            },
            {
              "pinId": "d13-p52",
              "contextLabel": "Accounts · Account 1 9",
              "text": "A-20418, since 9 May 2025"
            },
            {
              "pinId": "d13-p53",
              "contextLabel": "Accounts · Account 2 9",
              "text": "A-77120, since 3 March 2028"
            },
            {
              "pinId": "d13-p54",
              "contextLabel": "Accounts · Voice 9",
              "text": "Off"
            },
            {
              "pinId": "d13-p55",
              "contextLabel": "Accounts · Last opened 9",
              "text": "A-77120, 7 Sep 21:45"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d13-p56",
              "contextLabel": "Accounts · Serial 10",
              "text": "30430"
            },
            {
              "pinId": "d13-p57",
              "contextLabel": "Accounts · Patch 10",
              "text": "42"
            },
            {
              "pinId": "d13-p58",
              "contextLabel": "Accounts · Account 1 10",
              "text": "A-20418, since 9 May 2025"
            },
            {
              "pinId": "d13-p59",
              "contextLabel": "Accounts · Account 2 10",
              "text": "A-77120, since 3 March 2028"
            },
            {
              "pinId": "d13-p60",
              "contextLabel": "Accounts · Voice 10",
              "text": "Off"
            },
            {
              "pinId": "d13-p61",
              "contextLabel": "Accounts · Last opened 10",
              "text": "A-20418, 8 Sep 08:55"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d13-p62",
              "contextLabel": "Accounts · Serial 11",
              "text": "61004"
            },
            {
              "pinId": "d13-p63",
              "contextLabel": "Accounts · Patch 11",
              "text": "31"
            },
            {
              "pinId": "d13-p64",
              "contextLabel": "Accounts · Account 1 11",
              "text": "A-77120, since 11 April 2028"
            },
            {
              "pinId": "d13-p65",
              "contextLabel": "Accounts · Account 2 11",
              "text": "–"
            },
            {
              "pinId": "d13-p66",
              "contextLabel": "Accounts · Voice 11",
              "text": "Off"
            },
            {
              "pinId": "d13-p67",
              "contextLabel": "Accounts · Last opened 11",
              "text": "A-77120, 7 Sep 21:44"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d13-p68",
              "contextLabel": "Accounts · Serial 12",
              "text": "61009"
            },
            {
              "pinId": "d13-p69",
              "contextLabel": "Accounts · Patch 12",
              "text": "36"
            },
            {
              "pinId": "d13-p70",
              "contextLabel": "Accounts · Account 1 12",
              "text": "A-77120, since 11 April 2028"
            },
            {
              "pinId": "d13-p71",
              "contextLabel": "Accounts · Account 2 12",
              "text": "–"
            },
            {
              "pinId": "d13-p72",
              "contextLabel": "Accounts · Voice 12",
              "text": "Off"
            },
            {
              "pinId": "d13-p73",
              "contextLabel": "Accounts · Last opened 12",
              "text": "A-77120, 7 Sep 21:44"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "log",
      "code": "POWER-14",
      "title": "Battery Log",
      "subtitle": "When each camera first went dark",
      "categoryLabel": "BATTERY LOG",
      "date": "10 Sep 2028",
      "author": "Rowkeeper support desk",
      "systemName": "Rowkeeper support desk",
      "sourceHeading": "Address",
      "queryWindowPin": {
        "pinId": "d14-p01",
        "contextLabel": "Battery · Range",
        "text": "1 May to 10 September 2028, all 44 cameras. “Dark” means that the battery was flat and no picture was taken. A camera that is not named has had no dark hours at all."
      },
      "entries": [
        {
          "pinId": "d14-p02",
          "contextLabel": "Battery · Line 01",
          "timestamp": "13 Jul 03:40",
          "actor": "Battery",
          "sourceIp": "–",
          "action": "First dark",
          "target": "Patches 03, 28",
          "outcome": "DARK",
          "detail": "Back at 06:35 with the sun."
        },
        {
          "pinId": "d14-p03",
          "contextLabel": "Battery · Line 02",
          "timestamp": "14 Jul 02:55",
          "actor": "Battery",
          "sourceIp": "–",
          "action": "First dark",
          "target": "Patch 23",
          "outcome": "DARK",
          "detail": "Back at 06:50."
        },
        {
          "pinId": "d14-p04",
          "contextLabel": "Battery · Line 03",
          "timestamp": "16 Jul 03:20",
          "actor": "Battery",
          "sourceIp": "–",
          "action": "First dark",
          "target": "Patches 09, 17, 36",
          "outcome": "DARK",
          "detail": "Back by 07:10."
        },
        {
          "pinId": "d14-p05",
          "contextLabel": "Battery · Line 04",
          "timestamp": "19 Jul 02:35",
          "actor": "Battery",
          "sourceIp": "–",
          "action": "First dark",
          "target": "Patches 07, 12",
          "outcome": "DARK",
          "detail": "Back by 07:15."
        },
        {
          "pinId": "d14-p06",
          "contextLabel": "Battery · Line 05",
          "timestamp": "22 Jul 02:20",
          "actor": "Battery",
          "sourceIp": "–",
          "action": "First dark",
          "target": "Patches 05, 24",
          "outcome": "DARK",
          "detail": "Back by 07:30."
        },
        {
          "pinId": "d14-p07",
          "contextLabel": "Battery · Line 06",
          "timestamp": "25 Jul 02:05",
          "actor": "Battery",
          "sourceIp": "–",
          "action": "First dark",
          "target": "Patches 14, 20, 41",
          "outcome": "DARK",
          "detail": "Back by 07:30."
        },
        {
          "pinId": "d14-p08",
          "contextLabel": "Battery · Line 07",
          "timestamp": "29 Jul 01:50",
          "actor": "Battery",
          "sourceIp": "–",
          "action": "First dark",
          "target": "Patches 08, 19",
          "outcome": "DARK",
          "detail": "Back by 07:45."
        },
        {
          "pinId": "d14-p09",
          "contextLabel": "Battery · Line 08",
          "timestamp": "2 Aug 01:45",
          "actor": "Battery",
          "sourceIp": "–",
          "action": "First dark",
          "target": "Patch 31",
          "outcome": "DARK",
          "detail": "Back at 07:50. A brand-new battery."
        },
        {
          "pinId": "d14-p10",
          "contextLabel": "Battery · Line 09",
          "timestamp": "7 Aug 09:12",
          "actor": "O. Dillowby",
          "sourceIp": "–",
          "action": "Ticket",
          "target": "All of the above",
          "outcome": "CLOSED",
          "detail": "Cause: cloud. I have not been out to look."
        },
        {
          "pinId": "d14-p11",
          "contextLabel": "Battery · Line 10",
          "timestamp": "31 Aug 09:05",
          "actor": "Battery",
          "sourceIp": "–",
          "action": "Month total",
          "target": "The same patches",
          "outcome": "DARK",
          "detail": "Dark on every night of August, for 4 to 7 hours."
        },
        {
          "pinId": "d14-p12",
          "contextLabel": "Battery · Line 11",
          "timestamp": "31 Aug 09:20",
          "actor": "O. Dillowby",
          "sourceIp": "–",
          "action": "Ticket",
          "target": "The same patches",
          "outcome": "CLOSED",
          "detail": "Cause: cloud, as before."
        },
        {
          "pinId": "d14-p13",
          "contextLabel": "Battery · Line 12",
          "timestamp": "10 Sep 09:05",
          "actor": "Battery",
          "sourceIp": "–",
          "action": "Latest night",
          "target": "The same patches",
          "outcome": "DARK",
          "detail": "Dark by 01:30."
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "email",
      "code": "POST-15",
      "title": "What Crickmarsh Has on File",
      "subtitle": "Bulletins from the camera maker",
      "categoryLabel": "RESELLER POST",
      "date": "08 Sep 2028",
      "author": "Crickmarsh Supplies",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Vellikam Partner News",
          "to": "All resellers",
          "sentAt": "3 Jul 2028",
          "subject": "Bulletin 17: pallet labels, summer hours and other news",
          "headerPin": {
            "pinId": "d15-p01",
            "contextLabel": "Bulletin · Message 1 heading",
            "text": "Vellikam Partner News to all resellers, Monday 3 July 2028. Bulletin 17."
          },
          "bodyParagraphs": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Bulletin · Pallet labels",
              "text": "From 1 August all pallets must carry the new green label. Pallets with the old blue label will be sent back at your cost."
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "Bulletin · Summer hours",
              "text": "Our loading bay closes at 15:00 on Fridays in July and August."
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Bulletin · VK2",
              "text": "The VK2 online service closes at noon on Thursday 21 September 2028, after which units will not connect. VK3 is not affected. Please tell your customers in good time."
            },
            {
              "pinId": "d15-p05",
              "contextLabel": "Bulletin · Calendar",
              "text": "The new wall calendar has a different camera for every month. Ask your account manager."
            }
          ],
          "signature": "The Partner Team"
        },
        {
          "messageId": "m-02",
          "from": "Crickmarsh trade counter",
          "to": "Crickmarsh filing",
          "sentAt": "4 Jul 2028",
          "subject": "FW: Bulletin 17",
          "headerPin": {
            "pinId": "d15-p06",
            "contextLabel": "Bulletin · Message 2 heading",
            "text": "Crickmarsh trade counter to filing, Tuesday 4 July 2028."
          },
          "bodyParagraphs": [
            {
              "pinId": "d15-p07",
              "contextLabel": "Bulletin · Filing note",
              "text": "It is about labels again. One for the Vellikam folder. I have ordered us a calendar."
            }
          ],
          "signature": "Trade counter"
        },
        {
          "messageId": "m-03",
          "from": "Crickmarsh trade counter",
          "to": "Quadderby Giant Vegetable Society",
          "sentAt": "8 Sep 2028",
          "subject": "Your request",
          "headerPin": {
            "pinId": "d15-p08",
            "contextLabel": "Bulletin · Message 3 heading",
            "text": "Crickmarsh trade counter to the Society, Friday 8 September 2028."
          },
          "bodyParagraphs": [
            {
              "pinId": "d15-p09",
              "contextLabel": "Bulletin · Covering note",
              "text": "You asked for everything that we have had from Vellikam this year. There are nine bulletins and this is the only one longer than a paragraph. Good luck with the marrows."
            }
          ],
          "signature": "Trade counter"
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "register",
      "code": "KEYS-16",
      "title": "Who Can Open What",
      "subtitle": "Rowkeeper staff and Society sign-ins",
      "categoryLabel": "ACCESS LIST",
      "date": "01 Sep 2028",
      "author": "Olwen Dillowby",
      "headerNotePin": {
        "pinId": "d16-p01",
        "contextLabel": "Access · Letterhead",
        "text": "Tithewright Ltd. Registered office: 2 Weighbridge Cottages, Quadderby. List of sign-ins on 1 September 2028."
      },
      "columns": [
        "Name",
        "Cameras",
        "Grow Books",
        "Weights",
        "Used since 1 June"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Access · Name 1",
              "text": "A. Brocklewood"
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Access · Cameras 1",
              "text": "All patches"
            },
            {
              "pinId": "d16-p04",
              "contextLabel": "Access · Grow Books 1",
              "text": "All"
            },
            {
              "pinId": "d16-p05",
              "contextLabel": "Access · Weights 1",
              "text": "Can approve a correction"
            },
            {
              "pinId": "d16-p06",
              "contextLabel": "Access · Used since 1 June 1",
              "text": "Cameras: 0. Books: 0. Corrections: 0"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d16-p07",
              "contextLabel": "Access · Name 2",
              "text": "J. Pockthorpe"
            },
            {
              "pinId": "d16-p08",
              "contextLabel": "Access · Cameras 2",
              "text": "All patches, for repairs"
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "Access · Grow Books 2",
              "text": "None"
            },
            {
              "pinId": "d16-p10",
              "contextLabel": "Access · Weights 2",
              "text": "None"
            },
            {
              "pinId": "d16-p11",
              "contextLabel": "Access · Used since 1 June 2",
              "text": "Cameras: every evening, about four minutes"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d16-p12",
              "contextLabel": "Access · Name 3",
              "text": "O. Dillowby"
            },
            {
              "pinId": "d16-p13",
              "contextLabel": "Access · Cameras 3",
              "text": "None"
            },
            {
              "pinId": "d16-p14",
              "contextLabel": "Access · Grow Books 3",
              "text": "None"
            },
            {
              "pinId": "d16-p15",
              "contextLabel": "Access · Weights 3",
              "text": "None"
            },
            {
              "pinId": "d16-p16",
              "contextLabel": "Access · Used since 1 June 3",
              "text": "Support tickets: 26"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d16-p17",
              "contextLabel": "Access · Name 4",
              "text": "W. Scruttle"
            },
            {
              "pinId": "d16-p18",
              "contextLabel": "Access · Cameras 4",
              "text": "None"
            },
            {
              "pinId": "d16-p19",
              "contextLabel": "Access · Grow Books 4",
              "text": "None"
            },
            {
              "pinId": "d16-p20",
              "contextLabel": "Access · Weights 4",
              "text": "Can approve a correction"
            },
            {
              "pinId": "d16-p21",
              "contextLabel": "Access · Used since 1 June 4",
              "text": "Corrections: 1"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d16-p22",
              "contextLabel": "Access · Name 5",
              "text": "P. Ragwin"
            },
            {
              "pinId": "d16-p23",
              "contextLabel": "Access · Cameras 5",
              "text": "None"
            },
            {
              "pinId": "d16-p24",
              "contextLabel": "Access · Grow Books 5",
              "text": "None"
            },
            {
              "pinId": "d16-p25",
              "contextLabel": "Access · Weights 5",
              "text": "Can ask for a correction"
            },
            {
              "pinId": "d16-p26",
              "contextLabel": "Access · Used since 1 June 5",
              "text": "Entries typed: 96"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d16-p27",
              "contextLabel": "Access · Name 6",
              "text": "B. Solanki-Finch"
            },
            {
              "pinId": "d16-p28",
              "contextLabel": "Access · Cameras 6",
              "text": "None"
            },
            {
              "pinId": "d16-p29",
              "contextLabel": "Access · Grow Books 6",
              "text": "None"
            },
            {
              "pinId": "d16-p30",
              "contextLabel": "Access · Weights 6",
              "text": "None. Sets condition"
            },
            {
              "pinId": "d16-p31",
              "contextLabel": "Access · Used since 1 June 6",
              "text": "Signed in twice, both on 2 September"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d16-p32",
              "contextLabel": "Access · Name 7",
              "text": "Growers (44)"
            },
            {
              "pinId": "d16-p33",
              "contextLabel": "Access · Cameras 7",
              "text": "Own patch"
            },
            {
              "pinId": "d16-p34",
              "contextLabel": "Access · Grow Books 7",
              "text": "Own book"
            },
            {
              "pinId": "d16-p35",
              "contextLabel": "Access · Weights 7",
              "text": "None"
            },
            {
              "pinId": "d16-p36",
              "contextLabel": "Access · Used since 1 June 7",
              "text": "Most days"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d16-p37",
              "contextLabel": "Access · Name 8",
              "text": "Watch Circles"
            },
            {
              "pinId": "d16-p38",
              "contextLabel": "Access · Cameras 8",
              "text": "Alerts only"
            },
            {
              "pinId": "d16-p39",
              "contextLabel": "Access · Grow Books 8",
              "text": "None"
            },
            {
              "pinId": "d16-p40",
              "contextLabel": "Access · Weights 8",
              "text": "None"
            },
            {
              "pinId": "d16-p41",
              "contextLabel": "Access · Used since 1 June 8",
              "text": "Most nights"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "notes",
      "code": "JUDGE-17",
      "title": "The Chief Judge’s Sheet",
      "subtitle": "Rehearsal, with dental mirror",
      "categoryLabel": "JUDGE’S NOTES",
      "date": "02 Sep 2028",
      "author": "Bharat Solanki-Finch",
      "meetingLocation": "Weighbridge hall, along the north benches",
      "attendeesPin": {
        "pinId": "d17-p01",
        "contextLabel": "Judge · Present",
        "text": "B. Solanki-Finch, judging. N. Cropthwaite, holding the torch. Several growers, holding their breath."
      },
      "agendaItems": [
        {
          "heading": "Onions, from 11:30",
          "entries": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Judge · Onions 104 to 113",
              "text": "104: sound, a tight neck. 109: sound, slight crowding of the roots. 113: sound, and a beautiful set of scales. I told it so."
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Judge · Onions 117 to 128",
              "text": "117: sound. 122: sound, small bruise on the lower left, not through. 128: sound. Grower asked if it would need to come out."
            }
          ]
        },
        {
          "heading": "Leeks, from 12:15",
          "entries": [
            {
              "pinId": "d17-p04",
              "contextLabel": "Judge · Leeks 131 to 137",
              "text": "131, 134 and 137: all sound. 134 has been flossed. I did not think that anybody did that."
            }
          ]
        },
        {
          "heading": "Marrows, pumpkins and the rest",
          "entries": [
            {
              "pinId": "d17-p05",
              "contextLabel": "Judge · After the leeks",
              "text": "12:40. Stopped for the soup."
            },
            {
              "pinId": "d17-p06",
              "contextLabel": "Judge · Later that day",
              "text": "Leek and potato. Two bowls. Mrs Ragwin has a light hand with nutmeg."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d17-p07",
          "contextLabel": "Judge · To do 1",
          "text": "Buy a larger mirror for the pumpkins. One must get round the back."
        },
        {
          "pinId": "d17-p08",
          "contextLabel": "Judge · To do 2",
          "text": "Hand in this sheet. It was still in my pocket at three."
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "register",
      "code": "HYMN-18",
      "title": "Nesta’s Onion Notebook",
      "subtitle": "Pencilled in the margins of a hymn book",
      "categoryLabel": "STEWARD’S NOTEBOOK",
      "date": "02 Sep 2028",
      "author": "Nesta Cropthwaite",
      "headerNotePin": {
        "pinId": "d18-p01",
        "contextLabel": "Hymns · Inside cover",
        "text": "I weigh the onions on the Post Office scale in the hall office when they come in, for company. I write each one beside the hymn with the same number. It reads in tens of grams. The postman checks it on Mondays."
      },
      "columns": [
        "Hymn",
        "Onion belonging to",
        "Parcel scale",
        "Note in pencil"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Hymns · Hymn 1",
              "text": "104"
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Hymns · Onion belonging to 1",
              "text": "Cyril Cawthwick"
            },
            {
              "pinId": "d18-p04",
              "contextLabel": "Hymns · Parcel scale 1",
              "text": "6.79 kg"
            },
            {
              "pinId": "d18-p05",
              "contextLabel": "Hymns · Note in pencil 1",
              "text": "He cried a bit when it won. I said nothing."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d18-p06",
              "contextLabel": "Hymns · Hymn 2",
              "text": "109"
            },
            {
              "pinId": "d18-p07",
              "contextLabel": "Hymns · Onion belonging to 2",
              "text": "Nora Dillowby"
            },
            {
              "pinId": "d18-p08",
              "contextLabel": "Hymns · Parcel scale 2",
              "text": "7.11 kg"
            },
            {
              "pinId": "d18-p09",
              "contextLabel": "Hymns · Note in pencil 2",
              "text": "Good shoulders."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d18-p10",
              "contextLabel": "Hymns · Hymn 3",
              "text": "113"
            },
            {
              "pinId": "d18-p11",
              "contextLabel": "Hymns · Onion belonging to 3",
              "text": "Hilda Cawthwick"
            },
            {
              "pinId": "d18-p12",
              "contextLabel": "Hymns · Parcel scale 3",
              "text": "7.20 kg"
            },
            {
              "pinId": "d18-p13",
              "contextLabel": "Hymns · Note in pencil 3",
              "text": "Oh, well done, Hilda."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d18-p14",
              "contextLabel": "Hymns · Hymn 4",
              "text": "117"
            },
            {
              "pinId": "d18-p15",
              "contextLabel": "Hymns · Onion belonging to 4",
              "text": "Stan Dabberthorne"
            },
            {
              "pinId": "d18-p16",
              "contextLabel": "Hymns · Parcel scale 4",
              "text": "6.86 kg"
            },
            {
              "pinId": "d18-p17",
              "contextLabel": "Hymns · Note in pencil 4",
              "text": "Smells of the shed."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d18-p18",
              "contextLabel": "Hymns · Hymn 5",
              "text": "122"
            },
            {
              "pinId": "d18-p19",
              "contextLabel": "Hymns · Onion belonging to 5",
              "text": "Queenie Dunnimarsh"
            },
            {
              "pinId": "d18-p20",
              "contextLabel": "Hymns · Parcel scale 5",
              "text": "7.02 kg"
            },
            {
              "pinId": "d18-p21",
              "contextLabel": "Hymns · Note in pencil 5",
              "text": "Bruise."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d18-p22",
              "contextLabel": "Hymns · Hymn 6",
              "text": "128"
            },
            {
              "pinId": "d18-p23",
              "contextLabel": "Hymns · Onion belonging to 6",
              "text": "Alfred Dillowby"
            },
            {
              "pinId": "d18-p24",
              "contextLabel": "Hymns · Parcel scale 6",
              "text": "6.94 kg"
            },
            {
              "pinId": "d18-p25",
              "contextLabel": "Hymns · Note in pencil 6",
              "text": "Would not let go of it."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d18-p26",
              "contextLabel": "Hymns · Hymn 7",
              "text": "200"
            },
            {
              "pinId": "d18-p27",
              "contextLabel": "Hymns · Onion belonging to 7",
              "text": "Last year, first"
            },
            {
              "pinId": "d18-p28",
              "contextLabel": "Hymns · Parcel scale 7",
              "text": "6.48 kg"
            },
            {
              "pinId": "d18-p29",
              "contextLabel": "Hymns · Note in pencil 7",
              "text": "Hilda, 2027. On the old beam."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d18-p30",
              "contextLabel": "Hymns · Hymn 8",
              "text": "201"
            },
            {
              "pinId": "d18-p31",
              "contextLabel": "Hymns · Onion belonging to 8",
              "text": "Last year, second"
            },
            {
              "pinId": "d18-p32",
              "contextLabel": "Hymns · Parcel scale 8",
              "text": "6.44 kg"
            },
            {
              "pinId": "d18-p33",
              "contextLabel": "Hymns · Note in pencil 8",
              "text": "Alfred, 2027. Forty grams in it. They shook hands."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d18-p34",
              "contextLabel": "Hymns · Hymn 9",
              "text": "310"
            },
            {
              "pinId": "d18-p35",
              "contextLabel": "Hymns · Onion belonging to 9",
              "text": "Not an onion"
            },
            {
              "pinId": "d18-p36",
              "contextLabel": "Hymns · Parcel scale 9",
              "text": "3.10 kg"
            },
            {
              "pinId": "d18-p37",
              "contextLabel": "Hymns · Note in pencil 9",
              "text": "A marrow, in a towel, brought in on a Sunday by that nice young man from the cameras. He asked me not to say."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "policy",
      "code": "GUIDE-19",
      "title": "The Growers’ Guide to Rowkeeper",
      "subtitle": "Fitting, writing, entering and weighing",
      "categoryLabel": "USER GUIDE",
      "date": "10 Apr 2028",
      "author": "Tithewright Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d19-p01",
          "contextLabel": "Guide · Edition",
          "text": "Second edition, 10 April 2028"
        },
        "ownerPin": {
          "pinId": "d19-p02",
          "contextLabel": "Guide · Written by",
          "text": "Juno Pockthorpe. Kind words added by Ansel Brocklewood"
        },
        "reviewCyclePin": {
          "pinId": "d19-p03",
          "contextLabel": "Guide · Next edition",
          "text": "After the show, if we are asked back"
        },
        "classificationPin": {
          "pinId": "d19-p04",
          "contextLabel": "Guide · Copies",
          "text": "One in every camera box, one in the hall"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Fitting the camera",
          "clauses": [
            {
              "pinId": "d19-p05",
              "contextLabel": "Guide · Step 1.1",
              "text": "Push the stake in one pace from the middle of the plant, on the south side. Do this in April, while there is room to kneel."
            },
            {
              "pinId": "d19-p06",
              "contextLabel": "Guide · Step 1.2",
              "text": "The camera sits on top. The solar panel clips on just below it, 50 cm from the ground, where you can reach it to wipe it. The panel must see the sky."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Your Grow Book",
          "clauses": [
            {
              "pinId": "d19-p07",
              "contextLabel": "Guide · Step 2.1",
              "text": "Juno will open your book on your phone or tablet the first time, and save it to the front page. If you lose it, type the address. For patch 7 it is rowkeeper.example/book/0007."
            },
            {
              "pinId": "d19-p08",
              "contextLabel": "Guide · Step 2.2",
              "text": "Write what you like. You may be glad of it in February."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Entering the show",
          "clauses": [
            {
              "pinId": "d19-p09",
              "contextLabel": "Guide · Step 3.1",
              "text": "The entry form fills in as much as it can so that you need not: your name, your patch, your class, the condition and the date. Check it, and press Enter."
            }
          ]
        },
        {
          "number": "4",
          "heading": "At the weigh-in",
          "clauses": [
            {
              "pinId": "d19-p10",
              "contextLabel": "Guide · Step 4.1",
              "text": "Put the exhibit on the plate and stand back. The board places the heaviest first. When two weights are the same, the lower entry number goes first."
            },
            {
              "pinId": "d19-p11",
              "contextLabel": "Guide · Step 4.2",
              "text": "You get one ticket, the Society gets one, and one goes in the tin."
            }
          ]
        },
        {
          "number": "5",
          "heading": "Your Watch Circle",
          "clauses": [
            {
              "pinId": "d19-p12",
              "contextLabel": "Guide · Step 5.1",
              "text": "Your Circle is set up for you. To change it, open Settings, then More, then People, then Nearby, and clear the ticks."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "log",
      "code": "HIST-20",
      "title": "Record History",
      "subtitle": "Who set what, and which pages were opened",
      "categoryLabel": "RECORD HISTORY",
      "date": "10 Sep 2028",
      "author": "Rowkeeper",
      "systemName": "Rowkeeper entry records, 10.44.1.14",
      "sourceHeading": "Address",
      "queryWindowPin": {
        "pinId": "d20-p01",
        "contextLabel": "History · Range",
        "text": "14 August to 10 September 2028. Changes to the 23 rehearsal entries, all corrections, and visits to Grow Books by a reader from another patch."
      },
      "entries": [
        {
          "pinId": "d20-p02",
          "contextLabel": "History · Line 01",
          "timestamp": "14–31 Aug",
          "actor": "Entry form",
          "sourceIp": "–",
          "action": "Condition",
          "target": "23 entries",
          "outcome": "SOUND",
          "detail": "One line for each, on the day that it was typed in."
        },
        {
          "pinId": "d20-p03",
          "contextLabel": "History · Line 02",
          "timestamp": "20 Aug 18:31",
          "actor": "Reader 0010",
          "sourceIp": "–",
          "action": "Opened",
          "target": "Book 0001",
          "outcome": "SHOWN",
          "detail": "Read for two minutes."
        },
        {
          "pinId": "d20-p04",
          "contextLabel": "History · Line 03",
          "timestamp": "20 Aug 18:33",
          "actor": "Reader 0010",
          "sourceIp": "–",
          "action": "Opened",
          "target": "Book 0002",
          "outcome": "SHOWN",
          "detail": "Then the next, and so on in order, two minutes each."
        },
        {
          "pinId": "d20-p05",
          "contextLabel": "History · Line 04",
          "timestamp": "20 Aug 19:57",
          "actor": "Reader 0010",
          "sourceIp": "–",
          "action": "Opened",
          "target": "Book 0044",
          "outcome": "SHOWN",
          "detail": "Forty-four opened. One was the reader’s own."
        },
        {
          "pinId": "d20-p06",
          "contextLabel": "History · Line 05",
          "timestamp": "27 Aug 18:30",
          "actor": "Reader 0010",
          "sourceIp": "–",
          "action": "Opened",
          "target": "Book 0013",
          "outcome": "SHOWN",
          "detail": "Read for forty-one minutes."
        },
        {
          "pinId": "d20-p07",
          "contextLabel": "History · Line 06",
          "timestamp": "2 Sep 11:34",
          "actor": "B. Solanki-Finch",
          "sourceIp": "–",
          "action": "Condition",
          "target": "104, 109, 113, 117, 122, 128",
          "outcome": "SOUND",
          "detail": "Confirmed by the judge, one at a time, by 12:14."
        },
        {
          "pinId": "d20-p08",
          "contextLabel": "History · Line 07",
          "timestamp": "2 Sep 12:38",
          "actor": "B. Solanki-Finch",
          "sourceIp": "–",
          "action": "Condition",
          "target": "131, 134, 137",
          "outcome": "SOUND",
          "detail": "Confirmed by the judge."
        },
        {
          "pinId": "d20-p09",
          "contextLabel": "History · Line 08",
          "timestamp": "2 Sep 13:05",
          "actor": "Results board",
          "sourceIp": "–",
          "action": "Published",
          "target": "23 entries",
          "outcome": "SOUND",
          "detail": "Sent to the screen in the hall."
        },
        {
          "pinId": "d20-p10",
          "contextLabel": "History · Line 09",
          "timestamp": "2 Sep 14:20",
          "actor": "P. Ragwin",
          "sourceIp": "–",
          "action": "Correction",
          "target": "Entry 171",
          "outcome": "CHANGED",
          "detail": "42.0 kg to 24.0 kg. Reason: typed backwards. Approved by W. Scruttle. Old figure kept."
        },
        {
          "pinId": "d20-p11",
          "contextLabel": "History · Line 10",
          "timestamp": "3 Sep 18:31",
          "actor": "Reader 0010",
          "sourceIp": "–",
          "action": "Opened",
          "target": "Book 0001",
          "outcome": "SHOWN",
          "detail": "In order again, to 0044, by 19:57."
        },
        {
          "pinId": "d20-p12",
          "contextLabel": "History · Line 11",
          "timestamp": "10 Sep 18:30",
          "actor": "Reader 0010",
          "sourceIp": "–",
          "action": "Opened",
          "target": "Book 0013",
          "outcome": "SHOWN",
          "detail": "Read for twenty-five minutes."
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "notes",
      "code": "BOOK-21",
      "title": "Minutes and Post Book",
      "subtitle": "One exercise book, used from both ends",
      "categoryLabel": "COMMITTEE PAPERS",
      "date": "09 Sep 2028",
      "author": "Purdey Ragwin",
      "meetingLocation": "The hall office, with the heater on",
      "attendeesPin": {
        "pinId": "d21-p01",
        "contextLabel": "Minutes · Usual company",
        "text": "E. Hepplestone, P. Ragwin, W. Scruttle, B. Solanki-Finch and N. Cropthwaite. A. Brocklewood of Tithewright came to both of the meetings below."
      },
      "agendaItems": [
        {
          "heading": "Meeting of Monday 5 June 2028",
          "entries": [
            {
              "pinId": "d21-p02",
              "contextLabel": "Minutes · June, interests",
              "text": "Interests under Rule 2.3: the President asked round the table. None declared. Mr Brocklewood said that he was having a lovely summer."
            },
            {
              "pinId": "d21-p03",
              "contextLabel": "Minutes · June, tea urn",
              "text": "The tea urn. Discussed for forty minutes. A new box to be found for it."
            }
          ]
        },
        {
          "heading": "Meeting of Monday 4 September 2028",
          "entries": [
            {
              "pinId": "d21-p04",
              "contextLabel": "Minutes · September, pumpkin",
              "text": "The pumpkin that was placed first at the rehearsal went home on Sunday. When the forklift turned it round there was a hole in the back that you could post a letter through, and a mouse was living in it. The board had it as sound. Mr Solanki-Finch was upset and said that he would never have passed it."
            },
            {
              "pinId": "d21-p05",
              "contextLabel": "Minutes · September, scale",
              "text": "Mr Scruttle reported that the test weights came to 80.0 kg, morning and afternoon. Ralph Dillowby has asked again who is being favoured. The President read out Rule 4.3."
            }
          ]
        },
        {
          "heading": "Post book, from the other end",
          "entries": [
            {
              "pinId": "d21-p06",
              "contextLabel": "Minutes · Post, 24 November 2027",
              "text": "24 November 2027. In: receipt from Quadderby Hospice for £1,250, being the full price of one marrow seed at the autumn auction. Seed given by B. Solanki-Finch, bought by A. Brocklewood. Mr S-F had it paid to him by mistake and sent the whole of it on."
            },
            {
              "pinId": "d21-p07",
              "contextLabel": "Minutes · Post, 31 May",
              "text": "31 May. In: Form 4B from H. Blaydock, sealed, by hand, at one minute to five. Put somewhere safe."
            },
            {
              "pinId": "d21-p08",
              "contextLabel": "Minutes · Post, 23 August",
              "text": "23 August. Out: a get-well card from Uncle Lionel to Ivy Dunnimarsh, to forward. It says that he hopes the hospital was kind to her on Tuesday. I rang Ivy. She went quiet. She has told nobody, not even her sister."
            },
            {
              "pinId": "d21-p09",
              "contextLabel": "Minutes · Post, 8 September",
              "text": "8 September. In: a bill for a stretcher wheel."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d21-p10",
          "contextLabel": "Minutes · To do",
          "text": "Find where I put things that I put somewhere safe."
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "notes",
      "code": "DIARY-22",
      "title": "Dot Mellingwood’s Garden Diary",
      "subtitle": "Kept as she used to keep ward notes",
      "categoryLabel": "GARDEN DIARY",
      "date": "10 Sep 2028",
      "author": "Dot Mellingwood",
      "meetingLocation": "9 Sluice Row, back step",
      "attendeesPin": {
        "pinId": "d22-p01",
        "contextLabel": "Diary · Inside cover",
        "text": "Observations are taken at seven in the morning and nine at night. Leaf height is from the soil to the top of the leaves, with my old tape."
      },
      "agendaItems": [
        {
          "heading": "Spring",
          "entries": [
            {
              "pinId": "d22-p02",
              "contextLabel": "Diary · 2 May",
              "text": "2 May. Sowed two. Usual place, and behind the beans. Labelled only the one."
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "Diary · 10 June",
              "text": "10 June. Leaves 20 cm. Both patients comfortable. Juno came to wipe the camera and wished it a good afternoon."
            }
          ]
        },
        {
          "heading": "July",
          "entries": [
            {
              "pinId": "d22-p04",
              "contextLabel": "Diary · 1 July",
              "text": "1 July. Leaves 38 cm. Fed at nine. I shall not write down with what."
            },
            {
              "pinId": "d22-p05",
              "contextLabel": "Diary · 12 July",
              "text": "12 July. Up at ten to five to do the flowers with a paintbrush, before the bees. Tied them shut after, so that nobody else could. Dressing gown, hood up. Midges."
            },
            {
              "pinId": "d22-p06",
              "contextLabel": "Diary · 14 July",
              "text": "14 July. Leaves 52 cm. Could not see the camera for them, so waved at where it used to be."
            }
          ]
        },
        {
          "heading": "August",
          "entries": [
            {
              "pinId": "d22-p07",
              "contextLabel": "Diary · 1 August",
              "text": "1 August. Leaves 70 cm, up to my hip. A dry, bright week. Watering twice a day."
            },
            {
              "pinId": "d22-p08",
              "contextLabel": "Diary · 6 August",
              "text": "6 August. Another picture of Mr Blaydock’s on my telephone, twenty to eleven last night, singing. That is twenty-seven since the first of July. I have stopped minding."
            },
            {
              "pinId": "d22-p09",
              "contextLabel": "Diary · 19 August",
              "text": "19 August. Picture at twenty to six. Laughed until I had to sit down. Mr B. came by the back gate at seven, and we had tea."
            },
            {
              "pinId": "d22-p10",
              "contextLabel": "Diary · 27 August",
              "text": "27 August. Poured all night. Both mine very pleased with it. Mr B. was not so lucky, and came round with a towel, and we had tea."
            }
          ]
        },
        {
          "heading": "September",
          "entries": [
            {
              "pinId": "d22-p11",
              "contextLabel": "Diary · 10 September",
              "text": "10 September. Bed 1: tape says 94 kg. Bed 2: tape says 97 kg. I have not told him that his is ahead. He will only sing."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d22-p12",
          "contextLabel": "Diary · Back page",
          "text": "Ask Purdey, without seeming to, how many can win from one address."
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "register",
      "code": "SEARCH-23",
      "title": "Public Search: News and notices",
      "subtitle": "Results for “Tithewright”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "11 Sep 2028",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d23-p01",
        "contextLabel": "News and notices · Heading",
        "text": "Every result for “Tithewright”, newest first."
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
              "contextLabel": "News and notices · Headline 1",
              "text": "Show-ring barriers fell on the band"
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "News and notices · Extract 1",
              "text": "Tithewright Fencing Ltd, of Hexham, must pay £9,000 after its barriers came down at a county show. Two trombones were flattened. Nobody was hurt."
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "News and notices · Source 1",
              "text": "The Tyne Packet"
            },
            {
              "pinId": "d23-p05",
              "contextLabel": "News and notices · Date 1",
              "text": "1 Sep 2028"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d23-p06",
              "contextLabel": "News and notices · Headline 2",
              "text": "A bigger year than ever for Quadderby"
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "News and notices · Extract 2",
              "text": "The Society expects 140 entries. Cameras from Tithewright are on 44 patches. “They may all go to bed now,” said the President. None of the growers we asked had been to bed."
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "News and notices · Source 2",
              "text": "Fenland Lantern"
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "News and notices · Date 2",
              "text": "21 Aug 2028"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d23-p10",
              "contextLabel": "News and notices · Headline 3",
              "text": "VK2: end of online service"
            },
            {
              "pinId": "d23-p11",
              "contextLabel": "News and notices · Extract 3",
              "text": "Support page. The online service for VK2 units closes this year. The date is in the bulletin to resellers. Vellikam thanks its customers, among them Tithewright, for years of loyalty."
            },
            {
              "pinId": "d23-p12",
              "contextLabel": "News and notices · Source 3",
              "text": "Vellikam support"
            },
            {
              "pinId": "d23-p13",
              "contextLabel": "News and notices · Date 3",
              "text": "3 Jul 2028"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d23-p14",
              "contextLabel": "News and notices · Headline 4",
              "text": "Growers sleep soundly with Rowkeeper"
            },
            {
              "pinId": "d23-p15",
              "contextLabel": "News and notices · Extract 4",
              "text": "“A good neighbour is the best guard there is,” says Ansel Brocklewood of Tithewright. His cameras go to 44 patches this spring."
            },
            {
              "pinId": "d23-p16",
              "contextLabel": "News and notices · Source 4",
              "text": "Allotment Trade News"
            },
            {
              "pinId": "d23-p17",
              "contextLabel": "News and notices · Date 4",
              "text": "19 Apr 2028"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d23-p18",
              "contextLabel": "News and notices · Headline 5",
              "text": "Growers sleep soundly"
            },
            {
              "pinId": "d23-p19",
              "contextLabel": "News and notices · Extract 5",
              "text": "“A good neighbour is the best guard there is,” says Ansel Brocklewood of Tithewright. His cameras go to 44 patches this spring. Issued by Tithewright Ltd."
            },
            {
              "pinId": "d23-p20",
              "contextLabel": "News and notices · Source 5",
              "text": "Eastern Trade Wire"
            },
            {
              "pinId": "d23-p21",
              "contextLabel": "News and notices · Date 5",
              "text": "18 Apr 2028"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d23-p22",
              "contextLabel": "News and notices · Headline 6",
              "text": "Hospice auction raises £6,310"
            },
            {
              "pinId": "d23-p23",
              "contextLabel": "News and notices · Extract 6",
              "text": "Lots included a week in a caravan, a goose, and a single marrow seed, which went to Mr Brocklewood of Tithewright for £1,250 after a struggle."
            },
            {
              "pinId": "d23-p24",
              "contextLabel": "News and notices · Source 6",
              "text": "Fenland Lantern"
            },
            {
              "pinId": "d23-p25",
              "contextLabel": "News and notices · Date 6",
              "text": "19 Nov 2027"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d23-p26",
              "contextLabel": "News and notices · Headline 7",
              "text": "Tithewright Lane closed"
            },
            {
              "pinId": "d23-p27",
              "contextLabel": "News and notices · Extract 7",
              "text": "Tithewright Lane is closed for the clearing of the dyke. Please use the other lane."
            },
            {
              "pinId": "d23-p28",
              "contextLabel": "News and notices · Source 7",
              "text": "Parish notices"
            },
            {
              "pinId": "d23-p29",
              "contextLabel": "News and notices · Date 7",
              "text": "6 Feb 2024"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-24",
      "kind": "certificate",
      "code": "FORM-24",
      "title": "Form 4B: Declaration of a Second Plot",
      "subtitle": "To be opened only if somebody asks a proper question",
      "categoryLabel": "SEALED DECLARATION",
      "date": "31 May 2028",
      "author": "Hesketh Blaydock",
      "issuerName": "Quadderby Giant Vegetable Society",
      "standardTitle": "Declaration under Rule 2.2",
      "signatory": "H. Blaydock. Witnessed: D. Mellingwood",
      "certificateNumberPin": {
        "pinId": "d24-p01",
        "contextLabel": "Form · Number",
        "text": "4B/28/01. There is no 02."
      },
      "registeredEntityPin": {
        "pinId": "d24-p02",
        "contextLabel": "Form · Grower",
        "text": "Hesketh Blaydock, 7 Sluice Row, patch 22. Class: Heaviest Marrow."
      },
      "scopeStatementPin": {
        "pinId": "d24-p03",
        "contextLabel": "Form · Second plot",
        "text": "9 Sluice Row, behind the beans, by kind permission. One marrow, sown 2 May 2028. This is the one that I shall bring to the show."
      },
      "coveredLocationsPin": {
        "pinId": "d24-p04",
        "contextLabel": "Form · What is at the first plot",
        "text": "Nothing that grows. A likeness, by my granddaughter, H. Tuckwell. Leaves are cut fresh from the hedge side every Sunday and stood round it."
      },
      "validityDatesPin": {
        "pinId": "d24-p05",
        "contextLabel": "Form · Dates",
        "text": "Signed 31 May 2028, 16:59."
      },
      "accreditationNotePin": {
        "pinId": "d24-p06",
        "contextLabel": "Form · Reason, if you wish to give one",
        "text": "I put a guard on my marrow last year and it told the street. I thought that I would let it guard something else."
      }
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-10",
      "title": "Night alert log",
      "providerName": "Tithewright",
      "description": "What five cameras reported this summer, and to whom.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-11",
      "title": "Scale certificate",
      "providerName": "Poundwick Weighing",
      "description": "The test papers for the platform in the hall.",
      "slotCost": 1
    },
    {
      "id": "req-03",
      "documentId": "doc-12",
      "title": "Camera register",
      "providerName": "Juno Pockthorpe",
      "description": "Every unit by model, patch and origin.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-13",
      "title": "Camera accounts",
      "providerName": "Vellikam",
      "description": "Which accounts are attached to twelve of the units.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-14",
      "title": "Battery log",
      "providerName": "Tithewright",
      "description": "When each unit has run flat since May.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-15",
      "title": "Post from the camera maker",
      "providerName": "Crickmarsh Supplies",
      "description": "The reseller’s folder of bulletins for 2028.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-16",
      "title": "Sign-ins and permissions",
      "providerName": "Tithewright",
      "description": "Who may open what, on the firm’s headed paper.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-17",
      "title": "Chief judge’s sheet",
      "providerName": "Bharat Solanki-Finch",
      "description": "His own notes from the rehearsal benches.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-18",
      "title": "Onion notebook",
      "providerName": "Nesta Cropthwaite",
      "description": "What six onions weighed on the way in, from the margins of a hymn book.",
      "slotCost": 2
    },
    {
      "id": "req-10",
      "documentId": "doc-19",
      "title": "Growers’ guide",
      "providerName": "Tithewright",
      "description": "How to fit the camera, enter the show and stand back from the scale.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-20",
      "title": "Record history",
      "providerName": "Tithewright",
      "description": "Changes to rehearsal entries, and visits to Grow Books.",
      "slotCost": 2
    },
    {
      "id": "req-12",
      "documentId": "doc-21",
      "title": "Minutes and post book",
      "providerName": "Purdey Ragwin",
      "description": "Two committee meetings, one mouse, and what came and went by post.",
      "slotCost": 2
    },
    {
      "id": "req-13",
      "documentId": "doc-22",
      "title": "Garden diary",
      "providerName": "Dot Mellingwood",
      "description": "What grew at 9 Sluice Row, with leaf heights. Wash your hands first.",
      "slotCost": 1
    },
    {
      "id": "req-14",
      "documentId": "doc-23",
      "title": "News and notices",
      "providerName": "Public sources",
      "description": "Press and trade stories that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    },
    {
      "id": "req-15",
      "documentId": "doc-24",
      "title": "Sealed envelope from the tea-urn box",
      "providerName": "Purdey Ragwin",
      "description": "One form, handed in at the end of May.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Hesketh Blaydock",
      "role": "Marrow Grower, Patch 22",
      "organisation": "The Society",
      "location": "7 Sluice Row",
      "look": { "skin": 2, "hair": "bald", "tone": "white", "top": "overalls", "colour": "brown", "face": "square", "hat": "flat", "beard": "stubble", "lines": true },
      "slotCost": 2,
      "bio": "Seventy-one. Drove cranes at the docks for thirty-eight years. Short sentences and exact times.",
      "openingLine": "Gate. Thank you. Keep your voice down, the gentleman’s asleep.",
      "defaultPinReaction": "Nothing to add to that. I did cranes.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-24"
        ],
        "reaction": "I filled that in. It asked, I answered. Nothing to add."
      },
      "questions": [
        {
          "id": "i01-q1",
          "prompt": "Who has seen your marrow this summer?",
          "response": "Nobody that I asked. Wednesday 23 August, ten past eight, I hung my hat over that camera. I took it off at noon. By then Percy, Maud and her at number nine had all stopped me in the road to ask if I was well. I hadn’t told a soul.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Hesketh Blaydock · Answer 1"
        },
        {
          "id": "i01-q2",
          "prompt": "How do you and Mrs Mellingwood get on?",
          "response": "We don’t speak. Not where people can see. I told her in 2009 that hers looked thirsty. It did look thirsty. She gave it a drink and it split from end to end, the night before the show. I won. I didn’t enjoy it.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Hesketh Blaydock · Answer 2"
        },
        {
          "id": "i01-q3",
          "prompt": "How do you look after the gentleman?",
          "response": "Duvet at nine o’clock. The crocheted blanket on top, that was my mother’s. Then steam trains on the cassette, not loud. I put a padlock on him in August. I’d sooner not say why. It makes people feel better.",
          "responsePinId": "i01-p03",
          "responseContextLabel": "Hesketh Blaydock · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i01-r1",
          "triggerPinIds": [
            "d10-p08",
            "d10-p09",
            "d10-p12",
            "d10-p13",
            "d08-p09",
            "d08-p10",
            "d24-p04",
            "d24-p02",
            "d24-p03"
          ],
          "reaction": "Sit down. That’s Hattie, my granddaughter. She’s nine. She’d come to take him in for a second coat of varnish. He’s flour, water and eleven months of the newsletter. He weighs less than the cat. The rain got into him on the 27th and he sagged. The real one’s somewhere that nobody would ever look, and I’ll thank you not to look there.",
          "reactionPinId": "i01-p04",
          "reactionContextLabel": "Hesketh Blaydock · Reply 1",
          "early": {
            "questionId": "i01-q1",
            "reaction": "Then that’s a very strong child. Man. I said man. Is there anything else? It’s nearly time for his trains.",
            "reactionPinId": "i01-p05",
            "reactionContextLabel": "Hesketh Blaydock · Reply 2"
          }
        },
        {
          "id": "i01-r2",
          "triggerPinIds": [
            "d04-p08",
            "d10-p03",
            "d10-p04",
            "d10-p06",
            "d10-p16",
            "d10-p10",
            "d02-p03",
            "d02-p04"
          ],
          "reaction": "Nineteen, twenty-three, twenty-four. Percy, her and Maud. If you asked me who could beat me on the day, I’d give you the same three. I never picked them. I wouldn’t have picked anybody.",
          "reactionPinId": "i01-p06",
          "reactionContextLabel": "Hesketh Blaydock · Reply 3"
        },
        {
          "id": "i01-r3",
          "triggerPinIds": [
            "d14-p02",
            "d14-p03",
            "d14-p04",
            "d14-p05",
            "d14-p06",
            "d14-p07",
            "d14-p08",
            "d14-p09",
            "d14-p11",
            "d14-p13",
            "d14-p01"
          ],
          "reaction": "Mine’s not on it. No. He doesn’t make a lot of leaf, the gentleman. I trim round him on a Sunday.",
          "reactionPinId": "i01-p07",
          "reactionContextLabel": "Hesketh Blaydock · Reply 4"
        },
        {
          "id": "i01-r4",
          "triggerPinIds": [
            "d06-p82",
            "d06-p83",
            "d06-p84",
            "d06-p85",
            "d06-p86",
            "d08-p08"
          ],
          "reaction": "I’ve not met a Nunn who grew anything. There’s one at the school who does glue.",
          "reactionPinId": "i01-p08",
          "reactionContextLabel": "Hesketh Blaydock · Reply 5"
        },
        {
          "id": "i01-r5",
          "triggerPinIds": [
            "d08-p14",
            "d07-p65",
            "d07-p66",
            "d07-p67",
            "d07-p68",
            "d07-p69",
            "d07-p70",
            "d07-p71",
            "d07-p72",
            "d07-p73",
            "d07-p74",
            "d07-p75",
            "d07-p76",
            "d07-p77",
            "d07-p78",
            "d07-p79",
            "d07-p80",
            "d07-p81",
            "d07-p82",
            "d07-p83",
            "d07-p84",
            "d07-p85",
            "d07-p93",
            "d07-p94",
            "d07-p95",
            "d07-p96",
            "d07-p97",
            "d07-p98",
            "d07-p99",
            "d07-p100",
            "d07-p101",
            "d07-p102",
            "d07-p103",
            "d07-p104",
            "d07-p105",
            "d07-p106",
            "d07-p107",
            "d07-p108",
            "d07-p109",
            "d07-p110",
            "d07-p111",
            "d07-p112",
            "d07-p113",
            "d07-p114",
            "d07-p115",
            "d07-p116",
            "d07-p117",
            "d07-p118",
            "d07-p119",
            "d07-p120",
            "d07-p86",
            "d07-p87",
            "d07-p88",
            "d07-p89",
            "d07-p90",
            "d07-p91",
            "d07-p92",
            "d03-p15"
          ],
          "reaction": "A tape measures the outside. I’ve lifted things all my life that weighed more than the paper said. It’s never the scale. It’s the paper.",
          "reactionPinId": "i01-p09",
          "reactionContextLabel": "Hesketh Blaydock · Reply 6"
        },
        {
          "id": "i01-r6",
          "triggerPinIds": [
            "d22-p02",
            "d22-p11",
            "d22-p09",
            "d22-p10",
            "d22-p12",
            "d22-p08"
          ],
          "reaction": "Put that back where you found it. Did she say that he was ahead? She never told me that.",
          "reactionPinId": "i01-p10",
          "reactionContextLabel": "Hesketh Blaydock · Reply 7"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Dot Mellingwood",
      "role": "Marrow Grower, Patch 23",
      "organisation": "The Society",
      "location": "9 Sluice Row",
      "look": { "skin": 1, "hair": "curls", "tone": "white", "top": "cardigan", "colour": "red", "face": "round", "extra": "flower", "lines": true },
      "slotCost": 2,
      "bio": "Sixty-eight. A district nurse for forty years. Brisk, warm, and calls everybody “my love”, with one exception.",
      "openingLine": "Come through, my love. Mind the beans. No, not that way. This way.",
      "defaultPinReaction": "I’ve nothing to add to that, my love. I’d only be guessing, and I never guess with other people watching.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-22"
        ],
        "reaction": "That’s my diary, my love. I’ve nothing to add, and I’d thank you not to read ahead."
      },
      "questions": [
        {
          "id": "i02-q1",
          "prompt": "What comes to your telephone at night?",
          "response": "Mr Blaydock’s marrow, my love. Every night that a hedgehog goes past it, and there’s a great deal of hedgehog. Picture, words and what it weighs. I never asked for it. All last August I thought that he was sending it to me himself.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Dot Mellingwood · Answer 1"
        },
        {
          "id": "i02-q2",
          "prompt": "How do you and Mr Blaydock get on?",
          "response": "In public we don’t. Everybody’s used to it, and Eustace has done the seating plan. In private I would say that Mr Blaydock is a very careful man, and that he takes two sugars.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Dot Mellingwood · Answer 2"
        },
        {
          "id": "i02-q3",
          "prompt": "How high do the leaves grow?",
          "response": "Up to my hip by August. The camera’s only up to my knee, poor thing. It’s been under there since the middle of July like a child under a blanket. I did tell the girl. She wrote it down.",
          "responsePinId": "i02-p03",
          "responseContextLabel": "Dot Mellingwood · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i02-r1",
          "triggerPinIds": [
            "d10-p03",
            "d10-p04",
            "d10-p06",
            "d10-p16",
            "d04-p08",
            "d04-p12",
            "d10-p10",
            "d22-p08",
            "d24-p06"
          ],
          "reaction": "It was last August. I rang him, the first time in eighteen years, to say that it was a lovely marrow and to thank him. He said, “What marrow?” So he came round, and we got out a pencil and worked out who else had been getting it. It was Percy and Maud. It took us several teas. It needn’t have taken so many.",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Dot Mellingwood · Reply 1",
          "early": {
            "questionId": "i02-q2",
            "reaction": "I never asked for those, my love, and I should like that written down. I’m not a nosy woman. Will that be all?",
            "reactionPinId": "i02-p05",
            "reactionContextLabel": "Dot Mellingwood · Reply 2"
          }
        },
        {
          "id": "i02-r2",
          "triggerPinIds": [
            "d10-p02"
          ],
          "reaction": "That’s me in my curlers, my love. You do the flowers by hand before the bees are up, and then you tie them shut, so that you know who the father is.",
          "reactionPinId": "i02-p06",
          "reactionContextLabel": "Dot Mellingwood · Reply 3"
        },
        {
          "id": "i02-r3",
          "triggerPinIds": [
            "d10-p08",
            "d10-p09",
            "d10-p12",
            "d10-p13",
            "d08-p09",
            "d08-p10"
          ],
          "reaction": "I saw that come in and I had to sit on the step. I can’t tell you why. Ask him what his granddaughter gets for art.",
          "reactionPinId": "i02-p07",
          "reactionContextLabel": "Dot Mellingwood · Reply 4"
        },
        {
          "id": "i02-r4",
          "triggerPinIds": [
            "d24-p02",
            "d24-p03",
            "d24-p04",
            "d22-p02",
            "d22-p11",
            "d22-p09",
            "d22-p10"
          ],
          "reaction": "Oh. So it’s out. Behind the beans, since the second of May. He does the mornings and I do the evenings. Nobody ever looked, because who would he trust less than me?",
          "reactionPinId": "i02-p08",
          "reactionContextLabel": "Dot Mellingwood · Reply 5"
        },
        {
          "id": "i02-r5",
          "triggerPinIds": [
            "d08-p02",
            "d08-p03",
            "d08-p05",
            "d08-p04",
            "d19-p07",
            "d20-p03",
            "d20-p04",
            "d20-p05",
            "d20-p06",
            "d20-p11",
            "d20-p12"
          ],
          "reaction": "Slugs, with real feeling? That’s mine! I wrote that for nobody. And Ivy’s hip is Ivy’s business. I knew before she did, my love, and I’ve never said a word, because that’s the job.",
          "reactionPinId": "i02-p09",
          "reactionContextLabel": "Dot Mellingwood · Reply 6"
        },
        {
          "id": "i02-r6",
          "triggerPinIds": [
            "d07-p02",
            "d07-p03",
            "d07-p04",
            "d07-p05",
            "d07-p06",
            "d07-p07",
            "d07-p08",
            "d07-p09",
            "d07-p10",
            "d07-p11",
            "d07-p12",
            "d07-p13",
            "d07-p14",
            "d07-p15",
            "d07-p16",
            "d07-p17",
            "d07-p18",
            "d07-p19",
            "d07-p20",
            "d07-p21",
            "d07-p22",
            "d07-p23",
            "d07-p24",
            "d07-p25",
            "d07-p26",
            "d07-p27",
            "d07-p28",
            "d07-p29",
            "d07-p30",
            "d07-p31",
            "d07-p32",
            "d07-p33",
            "d07-p34",
            "d07-p35",
            "d07-p36",
            "d07-p37",
            "d07-p38",
            "d07-p39",
            "d07-p40",
            "d07-p41",
            "d07-p42",
            "d07-p43",
            "d18-p02",
            "d18-p03",
            "d18-p04",
            "d18-p05",
            "d18-p06",
            "d18-p07",
            "d18-p08",
            "d18-p09",
            "d18-p10",
            "d18-p11",
            "d18-p12",
            "d18-p13",
            "d18-p14",
            "d18-p15",
            "d18-p16",
            "d18-p17",
            "d18-p18",
            "d18-p19",
            "d18-p20",
            "d18-p21",
            "d18-p22",
            "d18-p23",
            "d18-p24",
            "d18-p25",
            "d11-p03",
            "d11-p06"
          ],
          "reaction": "When I weighed babies, we had a baby scale. I never once put a baby on the coal scale, and Wynford did offer.",
          "reactionPinId": "i02-p10",
          "reactionContextLabel": "Dot Mellingwood · Reply 7"
        },
        {
          "id": "i02-r7",
          "triggerPinIds": [
            "d06-p82",
            "d06-p83",
            "d06-p84",
            "d06-p85",
            "d06-p86",
            "d16-p01"
          ],
          "reaction": "Weighbridge Cottages, number two? That’s the two boys. The teacher and the one with the cameras.",
          "reactionPinId": "i02-p11",
          "reactionContextLabel": "Dot Mellingwood · Reply 8"
        },
        {
          "id": "i02-r8",
          "triggerPinIds": [
            "d22-p12",
            "d03-p07"
          ],
          "reaction": "One from each address can win. Yes, I know it now. We’re thinking about it.",
          "reactionPinId": "i02-p12",
          "reactionContextLabel": "Dot Mellingwood · Reply 9"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Ansel Brocklewood",
      "role": "Founder",
      "organisation": "Tithewright",
      "location": "Over the office",
      "look": { "skin": 1, "hair": "side", "tone": "blond", "top": "jumper", "colour": "green", "specs": "round", "beard": "full" },
      "slotCost": 2,
      "bio": "Thirty-nine. Used to write software for lifts. Moved to this flat country for love and stayed for the vegetables.",
      "openingLine": "Sorry about the mud. It’s real, I’ve been out in it. Do you grow?",
      "defaultPinReaction": "I’d better ask Olwen. She knows where everything is, except the good biscuits.",
      "questions": [
        {
          "id": "i03-q1",
          "prompt": "Do you grow anything yourself?",
          "response": "Oh. A bit. Thank you for asking. Nobody has. I did say to Purdey that I was having a go myself, and I think that she thought I meant the soup. I don’t like to go on about it. People here have been at it for generations.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Ansel Brocklewood · Answer 1"
        },
        {
          "id": "i03-q2",
          "prompt": "Will the cameras last until the show?",
          "response": "Oh, yes. Some of them are the older sort, but there’s nothing wrong with them. Everything goes through Vellikam, and Vellikam has never let us down. If anything were changing, we’d hear from Crickmarsh.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Ansel Brocklewood · Answer 2"
        },
        {
          "id": "i03-q3",
          "prompt": "What can you open yourself?",
          "response": "Everything, I suppose. Every patch, every book. I can put my name to a change of weight as well, if Wynford isn’t about. I set it up on the first day and never thought about it again. I haven’t looked at anybody’s marrow. I’d only be sad.",
          "responsePinId": "i03-p03",
          "responseContextLabel": "Ansel Brocklewood · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i03-r1",
          "triggerPinIds": [
            "d06-p82",
            "d06-p83",
            "d06-p84",
            "d06-p85",
            "d06-p86",
            "d16-p01",
            "d16-p02",
            "d16-p03",
            "d16-p04",
            "d16-p05",
            "d16-p06",
            "d18-p34",
            "d18-p35",
            "d18-p36",
            "d18-p37",
            "d03-p09",
            "d21-p02",
            "d02-p33",
            "d02-p34"
          ],
          "reaction": "I’ve got a marrow. Patch 31. Nunn is my name at home. Would you like to see him? I keep a photograph in my wallet. Three point one kilograms. I know. But I grew him from the seed, and he’s got a very good colour. Was I meant to tell the committee? I told Nesta. I told a lady in the bank.",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Ansel Brocklewood · Reply 1",
          "early": {
            "questionId": "i03-q1",
            "reaction": "Ah. I don’t think that I should talk about entries. Shall I show you the results board? It’s a lovely typeface.",
            "reactionPinId": "i03-p05",
            "reactionContextLabel": "Ansel Brocklewood · Reply 2"
          }
        },
        {
          "id": "i03-r2",
          "triggerPinIds": [
            "d02-p36",
            "d02-p37",
            "d21-p06",
            "d23-p22",
            "d23-p23",
            "d23-p24",
            "d23-p25"
          ],
          "reaction": "One seed, at the hospice auction. Bharat gave it, and I was bidding against a man from Spalding. I’d have stopped at forty pounds, but people had started to look at me as if I belonged there.",
          "reactionPinId": "i03-p06",
          "reactionContextLabel": "Ansel Brocklewood · Reply 3"
        },
        {
          "id": "i03-r3",
          "triggerPinIds": [
            "d15-p04"
          ],
          "reaction": "Where did you get this? Noon on the 21st. That’s a Thursday. The marrows don’t go into the hall until the Friday. Nobody told us. Could I borrow your telephone? Mine’s in the mud.",
          "reactionPinId": "i03-p07",
          "reactionContextLabel": "Ansel Brocklewood · Reply 4"
        },
        {
          "id": "i03-r4",
          "triggerPinIds": [
            "d04-p08",
            "d04-p12",
            "d10-p03",
            "d10-p04",
            "d10-p06",
            "d10-p16",
            "d06-p52",
            "d06-p53",
            "d06-p54",
            "d06-p55",
            "d06-p56",
            "d06-p67",
            "d06-p68",
            "d06-p69",
            "d06-p70",
            "d06-p71",
            "d06-p72",
            "d06-p73",
            "d06-p74",
            "d06-p75",
            "d06-p76",
            "d10-p10"
          ],
          "reaction": "It was meant to be neighbourly. I’d never lived anywhere where people had neighbours. We changed it so that everybody would have somebody. The nearest three, I thought. Who better? I thought that they were friends.",
          "reactionPinId": "i03-p08",
          "reactionContextLabel": "Ansel Brocklewood · Reply 5"
        },
        {
          "id": "i03-r5",
          "triggerPinIds": [
            "d08-p12",
            "d13-p26",
            "d13-p27",
            "d13-p28",
            "d13-p29",
            "d13-p30",
            "d13-p31"
          ],
          "reaction": "I heard about that. I thought that it was Elijah being funny. He isn’t funny, is he?",
          "reactionPinId": "i03-p09",
          "reactionContextLabel": "Ansel Brocklewood · Reply 6"
        },
        {
          "id": "i03-r6",
          "triggerPinIds": [
            "d08-p02",
            "d08-p03",
            "d08-p05",
            "d19-p07",
            "d20-p03",
            "d20-p04",
            "d20-p05",
            "d20-p06",
            "d20-p11",
            "d20-p12",
            "d08-p04"
          ],
          "reaction": "What magazine? How many parts? Oh no. You just change the number? I tested it with my own. I only ever typed in my own.",
          "reactionPinId": "i03-p10",
          "reactionContextLabel": "Ansel Brocklewood · Reply 7"
        },
        {
          "id": "i03-r7",
          "triggerPinIds": [
            "d14-p02",
            "d14-p03",
            "d14-p04",
            "d14-p05",
            "d14-p06",
            "d14-p07",
            "d14-p08",
            "d14-p09",
            "d14-p10",
            "d14-p12",
            "d14-p11",
            "d14-p13"
          ],
          "reaction": "Olwen says cloud. We had one on the office roof all through March and it never missed a night. There’s nothing up there but a pigeon.",
          "reactionPinId": "i03-p11",
          "reactionContextLabel": "Ansel Brocklewood · Reply 8"
        },
        {
          "id": "i03-r8",
          "triggerPinIds": [
            "d07-p02",
            "d07-p03",
            "d07-p04",
            "d07-p05",
            "d07-p06",
            "d07-p07",
            "d07-p08",
            "d07-p09",
            "d07-p10",
            "d07-p11",
            "d07-p12",
            "d07-p13",
            "d07-p14",
            "d07-p15",
            "d07-p16",
            "d07-p17",
            "d07-p18",
            "d07-p19",
            "d07-p20",
            "d07-p21",
            "d07-p22",
            "d07-p23",
            "d07-p24",
            "d07-p25",
            "d07-p26",
            "d07-p27",
            "d07-p28",
            "d07-p29",
            "d07-p30",
            "d07-p31",
            "d07-p32",
            "d07-p33",
            "d07-p34",
            "d07-p35",
            "d07-p36",
            "d07-p37",
            "d07-p38",
            "d07-p39",
            "d07-p40",
            "d07-p41",
            "d07-p42",
            "d07-p43",
            "d11-p03",
            "d11-p06",
            "d18-p02",
            "d18-p03",
            "d18-p04",
            "d18-p05",
            "d18-p06",
            "d18-p07",
            "d18-p08",
            "d18-p09",
            "d18-p10",
            "d18-p11",
            "d18-p12",
            "d18-p13",
            "d18-p14",
            "d18-p15",
            "d18-p16",
            "d18-p17",
            "d18-p18",
            "d18-p19",
            "d18-p20",
            "d18-p21",
            "d18-p22",
            "d18-p23",
            "d18-p24",
            "d18-p25"
          ],
          "reaction": "We bought the biggest that we could afford. I wanted to be able to weigh Gladys’s pumpkin. I didn’t think about the other end.",
          "reactionPinId": "i03-p12",
          "reactionContextLabel": "Ansel Brocklewood · Reply 9"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Juno Pockthorpe",
      "role": "Field Engineer",
      "organisation": "Tithewright",
      "location": "The van",
      "look": { "skin": 3, "hair": "waves", "tone": "black", "top": "overalls", "colour": "mustard", "extra": "neckerchief" },
      "slotCost": 2,
      "bio": "Twenty-seven. Grew up on a fairground. Names every camera, and says goodnight to all 44 of them.",
      "openingLine": "Boots on or off, it makes no odds. It’s a van.",
      "defaultPinReaction": "Nothing to add on that one. I’m better with cameras, cables and mud.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-05",
          "doc-12"
        ],
        "reaction": "That’s mine. Ignore the muddy thumbprint. I’ve nothing to add."
      },
      "questions": [
        {
          "id": "i04-q1",
          "prompt": "What is your last job of the day?",
          "response": "I say goodnight to them. All 44, by name, on the screen. Since the middle of July some have already gone by the time I’m up for a glass of water. It’s always the ones with marrows and pumpkins. The onions are still sat there, wide awake.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Juno Pockthorpe · Answer 1"
        },
        {
          "id": "i04-q2",
          "prompt": "Where did you get the returned cameras?",
          "response": "Crickmarsh had six going cheap from a carpet warehouse that shut. Third of March, I sat in the van and held each button in until the light went green. Green means that it’s forgotten everything. That’s what it says in the leaflet.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Juno Pockthorpe · Answer 2"
        },
        {
          "id": "i04-q3",
          "prompt": "What is Mr Brocklewood like to work for?",
          "response": "Kind. He bought us all matching wellingtons. There’s a thing that he keeps nearly telling the committee, and then he says how nice the hall is. I’ve told him to just say it.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "Juno Pockthorpe · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i04-r1",
          "triggerPinIds": [
            "d14-p10",
            "d14-p12",
            "d14-p02",
            "d14-p03",
            "d14-p04",
            "d14-p05",
            "d14-p06",
            "d14-p07",
            "d14-p08",
            "d14-p09",
            "d14-p11",
            "d14-p13",
            "d22-p03",
            "d22-p04",
            "d22-p06",
            "d22-p07"
          ],
          "reaction": "I never wrote cloud. Olwen does the tickets from indoors, and she’s never seen a pumpkin from underneath. That’s my fault. I should have sent her a picture. I stood in Long Drove in August. Two dark, nine onions and leeks wide awake, one sky.",
          "reactionPinId": "i04-p04",
          "reactionContextLabel": "Juno Pockthorpe · Reply 1"
        },
        {
          "id": "i04-r2",
          "triggerPinIds": [
            "d19-p05",
            "d19-p06"
          ],
          "reaction": "Fifty centimetres. It’s just right in April. You can see for miles in April. Then I go back in August and I have to feel for the panel with my foot.",
          "reactionPinId": "i04-p05",
          "reactionContextLabel": "Juno Pockthorpe · Reply 2"
        },
        {
          "id": "i04-r3",
          "triggerPinIds": [
            "d13-p26",
            "d13-p27",
            "d13-p28",
            "d13-p29",
            "d13-p30",
            "d13-p31",
            "d13-p32",
            "d13-p33",
            "d13-p34",
            "d13-p35",
            "d13-p36",
            "d13-p37",
            "d13-p38",
            "d13-p39",
            "d13-p40",
            "d13-p41",
            "d13-p42",
            "d13-p43",
            "d13-p44",
            "d13-p45",
            "d13-p46",
            "d13-p47",
            "d13-p48",
            "d13-p49",
            "d13-p50",
            "d13-p51",
            "d13-p52",
            "d13-p53",
            "d13-p54",
            "d13-p55",
            "d13-p56",
            "d13-p57",
            "d13-p58",
            "d13-p59",
            "d13-p60",
            "d13-p61",
            "d08-p12",
            "d13-p01"
          ],
          "reaction": "Hang on. Does somebody else still have an account? So the button wipes the camera, and the lock isn’t in the camera. It’s at Vellikam. Then somebody at that carpet place has been looking at Elijah in his vest. And giving him a ticket.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "Juno Pockthorpe · Reply 3"
        },
        {
          "id": "i04-r4",
          "triggerPinIds": [
            "d15-p04"
          ],
          "reaction": "Eight, seventeen and six. That’s thirty-one of mine. They can’t do that on a Thursday. They can’t do it at all. I’ve got to go and sit with them.",
          "reactionPinId": "i04-p07",
          "reactionContextLabel": "Juno Pockthorpe · Reply 4"
        },
        {
          "id": "i04-r5",
          "triggerPinIds": [
            "d10-p08",
            "d10-p09",
            "d10-p12",
            "d10-p13"
          ],
          "reaction": "I saw that. Eighty-eight kilos, one hand, about as tall as my niece. I did wonder. And before that it was 88 every single night. Everybody else’s goes up.",
          "reactionPinId": "i04-p08",
          "reactionContextLabel": "Juno Pockthorpe · Reply 5"
        },
        {
          "id": "i04-r6",
          "triggerPinIds": [
            "d14-p01",
            "d19-p12",
            "d04-p08"
          ],
          "reaction": "Twenty-two’s never missed a night, bless him. I was going to give him a certificate. As for the Circles, they’re ticked when I open the box. Nobody’s ever found where to untick them.",
          "reactionPinId": "i04-p09",
          "reactionContextLabel": "Juno Pockthorpe · Reply 6"
        },
        {
          "id": "i04-r7",
          "triggerPinIds": [
            "d08-p02",
            "d08-p03",
            "d08-p05",
            "d19-p07",
            "d20-p03",
            "d20-p04",
            "d20-p05",
            "d20-p06",
            "d20-p11",
            "d20-p12"
          ],
          "reaction": "I set that up for him. It opened on his cabbages and he was so pleased. I showed him where the address was, in case he lost it.",
          "reactionPinId": "i04-p10",
          "reactionContextLabel": "Juno Pockthorpe · Reply 7"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Wynford Scruttle",
      "role": "Chief Weighman",
      "organisation": "The Society",
      "location": "Beside the scale",
      "look": { "skin": 1, "hair": "fringe", "tone": "grey", "top": "waistcoat", "colour": "black", "hat": "flat", "beard": "moustache", "lines": true },
      "slotCost": 1,
      "bio": "Seventy-four. Sold coal by the sack. Whispers near the scale, because it is working.",
      "openingLine": "(Whispering.) Stand there. Not on the plate. She’s settling.",
      "defaultPinReaction": "(Whispering.) I’ve nothing to add. I only add weights.",
      "questions": [
        {
          "id": "i05-q1",
          "prompt": "What is the scale good at?",
          "response": "(Whispering.) Anything that you’d want a barrow for. I put four twenties on her, morning and afternoon, with two growers watching who can’t stand each other. Eighty, both times. But I shouldn’t ask her about an onion. She’d be polite, and she’d say something.",
          "responsePinId": "i05-p01",
          "responseContextLabel": "Wynford Scruttle · Answer 1"
        },
        {
          "id": "i05-q2",
          "prompt": "Who can change a weight?",
          "response": "(Whispering.) It takes two of us. One asks and another approves, and the old figure stays there with a line through it for everybody to see. We’ve done it once. Purdey had typed a cabbage backwards.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "Wynford Scruttle · Answer 2"
        },
        {
          "id": "i05-q3",
          "prompt": "Who taught Dot Mellingwood to weigh?",
          "response": "(Whispering.) I did. She’d been weighing babies for years and thought that she knew. I told her, you never look at the needle first. You look at the thing, you say a number to yourself, and then you look at the needle.",
          "responsePinId": "i05-p03",
          "responseContextLabel": "Wynford Scruttle · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i05-r1",
          "triggerPinIds": [
            "d07-p02",
            "d07-p03",
            "d07-p04",
            "d07-p05",
            "d07-p06",
            "d07-p07",
            "d07-p08",
            "d07-p09",
            "d07-p10",
            "d07-p11",
            "d07-p12",
            "d07-p13",
            "d07-p14",
            "d07-p15",
            "d07-p16",
            "d07-p17",
            "d07-p18",
            "d07-p19",
            "d07-p20",
            "d07-p21",
            "d07-p22",
            "d07-p23",
            "d07-p24",
            "d07-p25",
            "d07-p26",
            "d07-p27",
            "d07-p28",
            "d07-p29",
            "d07-p30",
            "d07-p31",
            "d07-p32",
            "d07-p33",
            "d07-p34",
            "d07-p35",
            "d07-p36",
            "d07-p37",
            "d07-p38",
            "d07-p39",
            "d07-p40",
            "d07-p41",
            "d07-p42",
            "d07-p43",
            "d18-p02",
            "d18-p03",
            "d18-p04",
            "d18-p05",
            "d18-p06",
            "d18-p07",
            "d18-p08",
            "d18-p09",
            "d18-p10",
            "d18-p11",
            "d18-p12",
            "d18-p13",
            "d18-p14",
            "d18-p15",
            "d18-p16",
            "d18-p17",
            "d18-p18",
            "d18-p19",
            "d18-p20",
            "d18-p21",
            "d18-p22",
            "d18-p23",
            "d18-p24",
            "d18-p25"
          ],
          "reaction": "(Whispering.) Six sevens. No. I carried them in. Hilda’s was the best part of a pound heavier than Cyril’s. I had one in each hand. I looked at the screen and it had Cyril first, and I thought, well, Wynford, you’re getting old.",
          "reactionPinId": "i05-p04",
          "reactionContextLabel": "Wynford Scruttle · Reply 1"
        },
        {
          "id": "i05-r2",
          "triggerPinIds": [
            "d11-p03",
            "d11-p06",
            "d11-p04"
          ],
          "reaction": "(Whispering.) Steps of a half. So she says seven, or she says seven and a half. She’s nothing in between. It’s not a fault in her. It’s what she’s for.",
          "reactionPinId": "i05-p05",
          "reactionContextLabel": "Wynford Scruttle · Reply 2"
        },
        {
          "id": "i05-r3",
          "triggerPinIds": [
            "d08-p14",
            "d03-p15",
            "d07-p65",
            "d07-p66",
            "d07-p67",
            "d07-p68",
            "d07-p69",
            "d07-p70",
            "d07-p71",
            "d07-p72",
            "d07-p73",
            "d07-p74",
            "d07-p75",
            "d07-p76",
            "d07-p77",
            "d07-p78",
            "d07-p79",
            "d07-p80",
            "d07-p81",
            "d07-p82",
            "d07-p83",
            "d07-p84",
            "d07-p85",
            "d07-p93",
            "d07-p94",
            "d07-p95",
            "d07-p96",
            "d07-p97",
            "d07-p98",
            "d07-p99",
            "d07-p100",
            "d07-p101",
            "d07-p102",
            "d07-p103",
            "d07-p104",
            "d07-p105",
            "d07-p106",
            "d07-p107",
            "d07-p108",
            "d07-p109",
            "d07-p110",
            "d07-p111",
            "d07-p112",
            "d07-p113",
            "d07-p114",
            "d07-p115",
            "d07-p116",
            "d07-p117",
            "d07-p118",
            "d07-p119",
            "d07-p120",
            "d07-p86",
            "d07-p87",
            "d07-p88",
            "d07-p89",
            "d07-p90",
            "d07-p91",
            "d07-p92"
          ],
          "reaction": "(Whispering.) The table’s an average, and it was made from pumpkins on sand. Ours are on black soil. They’re thick in the wall. The weights don’t lie, and I don’t let them near anybody who does.",
          "reactionPinId": "i05-p06",
          "reactionContextLabel": "Wynford Scruttle · Reply 3"
        },
        {
          "id": "i05-r4",
          "triggerPinIds": [
            "d16-p02",
            "d16-p03",
            "d16-p04",
            "d16-p05",
            "d16-p06",
            "d16-p17",
            "d16-p18",
            "d16-p19",
            "d16-p20",
            "d16-p21",
            "i03-p03"
          ],
          "reaction": "(Whispering.) Him or me can approve. I’d thought nothing of it. He’s got no dog in the race. Has he?",
          "reactionPinId": "i05-p07",
          "reactionContextLabel": "Wynford Scruttle · Reply 4"
        },
        {
          "id": "i05-r5",
          "triggerPinIds": [
            "d19-p10",
            "d03-p13"
          ],
          "reaction": "(Whispering.) The rule’s share and share alike. It always was. I don’t know who told the screen otherwise.",
          "reactionPinId": "i05-p08",
          "reactionContextLabel": "Wynford Scruttle · Reply 5"
        },
        {
          "id": "i05-r6",
          "triggerPinIds": [
            "d10-p08",
            "d10-p09"
          ],
          "reaction": "(Whispering.) Eighty-eight kilos in one hand? I’ve known three men who could lift that with two. They’re all in the churchyard.",
          "reactionPinId": "i05-p09",
          "reactionContextLabel": "Wynford Scruttle · Reply 6"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Bharat Solanki-Finch",
      "role": "Chief Judge",
      "organisation": "The Society",
      "location": "The surgery, Church Drove",
      "look": { "skin": 4, "hair": "side", "tone": "grey", "top": "blazer", "colour": "blue", "specs": "half", "beard": "moustache", "lines": true },
      "slotCost": 1,
      "bio": "Fifty-eight. Looks into mouths all week and into pumpkins at weekends. Uses the same mirror, after boiling.",
      "openingLine": "Do come in. A little wider. The door, I mean. Force of habit.",
      "defaultPinReaction": "I’m afraid that I have nothing to add, and I have looked quite closely.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-17"
        ],
        "reaction": "That is my own sheet. A judge does not add remarks after the bell."
      },
      "questions": [
        {
          "id": "i06-q1",
          "prompt": "What happened at the rehearsal?",
          "response": "I looked at nine. Six onions and three leeks, all sound. Then Purdey rang the bell for soup. When I came back the board was up, with every exhibit marked, so I supposed that somebody had finished for me. It was very good soup.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "Bharat Solanki-Finch · Answer 1"
        },
        {
          "id": "i06-q2",
          "prompt": "What is the mirror for?",
          "response": "The far side. Nobody puts a bad spot at the front. A soft place, a crack, a small hole at the stalk end. If it goes through to the inside it’s out, and I have to tell them. I’ve made more people cry with vegetables than I ever have with teeth.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Bharat Solanki-Finch · Answer 2"
        },
        {
          "id": "i06-q3",
          "prompt": "Did you see the pumpkin that came first?",
          "response": "Not until the Monday, in a photograph. A hole in the back, and a mouse looking out as if she paid rent. They all think that I passed it. Eleven years, and now children point at me.",
          "responsePinId": "i06-p03",
          "responseContextLabel": "Bharat Solanki-Finch · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i06-r1",
          "triggerPinIds": [
            "d02-p36",
            "d02-p37",
            "d21-p06",
            "d23-p22",
            "d23-p23",
            "d23-p24",
            "d23-p25"
          ],
          "reaction": "The hospice auction. I gave one seed from my father’s marrow. Ansel paid me by mistake, so I sent the whole sum on, and I have the receipt framed. It’s in the waiting room, beside the plaque about plaque.",
          "reactionPinId": "i06-p04",
          "reactionContextLabel": "Bharat Solanki-Finch · Reply 1"
        },
        {
          "id": "i06-r2",
          "triggerPinIds": [
            "d07-p01",
            "d07-p86",
            "d07-p87",
            "d07-p88",
            "d07-p89",
            "d07-p90",
            "d07-p91",
            "d07-p92",
            "d07-p65",
            "d07-p66",
            "d07-p67",
            "d07-p68",
            "d07-p69",
            "d07-p70",
            "d07-p71",
            "d07-p72",
            "d07-p73",
            "d07-p74",
            "d07-p75",
            "d07-p76",
            "d07-p77",
            "d07-p78",
            "d07-p79",
            "d07-p80",
            "d07-p81",
            "d07-p82",
            "d07-p83",
            "d07-p84",
            "d07-p85",
            "d07-p93",
            "d07-p94",
            "d07-p95",
            "d07-p96",
            "d07-p97",
            "d07-p98",
            "d07-p99",
            "d07-p100",
            "d07-p101",
            "d07-p102",
            "d07-p103",
            "d07-p104",
            "d07-p105",
            "d07-p106",
            "d07-p107",
            "d07-p108",
            "d07-p109",
            "d07-p110",
            "d07-p111",
            "d07-p112",
            "d07-p113",
            "d07-p114",
            "d07-p115",
            "d07-p116",
            "d07-p117",
            "d07-p118",
            "d07-p119",
            "d07-p120",
            "d07-p121",
            "d07-p122",
            "d07-p123",
            "d07-p124",
            "d07-p125",
            "d07-p126",
            "d07-p127",
            "d07-p128",
            "d07-p129",
            "d07-p130",
            "d07-p131",
            "d07-p132",
            "d07-p133",
            "d07-p134",
            "d07-p135",
            "d07-p136",
            "d07-p137",
            "d07-p138",
            "d07-p139",
            "d07-p140",
            "d07-p141",
            "d07-p142",
            "d07-p143",
            "d07-p144",
            "d07-p145",
            "d07-p146",
            "d07-p147",
            "d07-p148",
            "d07-p149",
            "d07-p150",
            "d07-p151",
            "d07-p152",
            "d07-p153",
            "d07-p154",
            "d07-p155",
            "d07-p156",
            "d07-p157",
            "d07-p158",
            "d07-p159",
            "d07-p160",
            "d07-p161",
            "d07-p162",
            "d02-p21",
            "d02-p22",
            "d21-p04",
            "d20-p09"
          ],
          "reaction": "Twenty-three sound. I wrote nine. I haven’t got fourteen more in my book, and I hadn’t handed the book in. So who said so?",
          "reactionPinId": "i06-p05",
          "reactionContextLabel": "Bharat Solanki-Finch · Reply 2"
        },
        {
          "id": "i06-r3",
          "triggerPinIds": [
            "d19-p09",
            "d20-p02"
          ],
          "reaction": "It was there when the form was opened? In August? The pumpkin wasn’t even picked in August. One doesn’t write “no cavities” on the card and then ask the patient to sit down.",
          "reactionPinId": "i06-p06",
          "reactionContextLabel": "Bharat Solanki-Finch · Reply 3"
        },
        {
          "id": "i06-r4",
          "triggerPinIds": [
            "d17-p05",
            "d17-p06",
            "d17-p02",
            "d17-p03",
            "d17-p04",
            "d17-p08"
          ],
          "reaction": "That’s my hand. Everything above the soup is mine. There’s nothing below the soup.",
          "reactionPinId": "i06-p07",
          "reactionContextLabel": "Bharat Solanki-Finch · Reply 4"
        },
        {
          "id": "i06-r5",
          "triggerPinIds": [
            "d08-p16"
          ],
          "reaction": "The mouse is with Hattie Tuckwell now. I’m told that it has a house made of newspaper.",
          "reactionPinId": "i06-p08",
          "reactionContextLabel": "Bharat Solanki-Finch · Reply 5"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Lionel Wharrambe",
      "role": "Cabbage Grower, Patch 10",
      "organisation": "The Society",
      "location": "1 Lamp Cottages",
      "look": { "skin": 1, "hair": "crop", "tone": "white", "top": "jumper", "colour": "navy", "hat": "peaked", "beard": "full", "lines": true },
      "slotCost": 1,
      "bio": "Eighty-four. Sent stores to lighthouses until there was nobody left in them. Answers every letter by return.",
      "openingLine": "How very kind of you to come. Do sit. I have put out the good cups.",
      "defaultPinReaction": "I am so sorry. I have read it twice, and I have nothing to add to it.",
      "ownWork": {
        "sourceOrPinIds": [
          "d08-p01",
          "d08-p02",
          "d08-p03",
          "d08-p04",
          "d08-p05"
        ],
        "reaction": "I am so sorry. I wrote that. I have nothing to add to it."
      },
      "questions": [
        {
          "id": "i07-q1",
          "prompt": "How do you get your magazine?",
          "response": "Miss Pockthorpe put it on my tablet. It opened at number 10, which was about my own cabbages. I thought, there must be a number 11. So I changed the 10 to an 11, up at the top, and there was. Then I went back and began properly, at number 1.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Lionel Wharrambe · Answer 1"
        },
        {
          "id": "i07-q2",
          "prompt": "Which part do you like best?",
          "response": "Number 13. She wrote, “Hospital on Tuesday, no visitors, have not told Jean.” I could not leave it there. I sent a card. Purdey tells me that I ought not to have known, and I have not slept very well since. Is she a real person?",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Lionel Wharrambe · Answer 2"
        },
        {
          "id": "i07-q3",
          "prompt": "What did you do before you grew cabbages?",
          "response": "I sent paraffin and jam to men on rocks. They wrote back, you know. It was meant to be about the paraffin. When the last light went over to a switch, the letters stopped, and I did miss them. I suppose that is why I took to the magazine.",
          "responsePinId": "i07-p03",
          "responseContextLabel": "Lionel Wharrambe · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i07-r1",
          "triggerPinIds": [
            "d02-p18",
            "d02-p19",
            "d04-p10"
          ],
          "reaction": "Only the one who writes it? Then I have been very ill-mannered, forty-three times over, and more than once. Oh dear. Nobody asked me who I was. I should have told them.",
          "reactionPinId": "i07-p04",
          "reactionContextLabel": "Lionel Wharrambe · Reply 1"
        },
        {
          "id": "i07-r2",
          "triggerPinIds": [
            "d20-p03",
            "d20-p04",
            "d20-p05",
            "d20-p06",
            "d20-p11",
            "d20-p12",
            "d19-p07"
          ],
          "reaction": "Yes, that would be me. Sundays, after the hymns on the wireless. Two minutes each, and longer for number 13.",
          "reactionPinId": "i07-p05",
          "reactionContextLabel": "Lionel Wharrambe · Reply 2"
        },
        {
          "id": "i07-r3",
          "triggerPinIds": [
            "d21-p08"
          ],
          "reaction": "I chose one with a lighthouse. I hoped that she would think it was from the magazine.",
          "reactionPinId": "i07-p06",
          "reactionContextLabel": "Lionel Wharrambe · Reply 3"
        },
        {
          "id": "i07-r4",
          "triggerPinIds": [
            "d10-p03",
            "d10-p04",
            "d10-p06",
            "d10-p16",
            "d10-p07",
            "d04-p08"
          ],
          "reaction": "I do not get those. I am told that mine go to three people who grow sunflowers. I hope that they are not dull.",
          "reactionPinId": "i07-p07",
          "reactionContextLabel": "Lionel Wharrambe · Reply 4"
        },
        {
          "id": "i07-r5",
          "triggerPinIds": [
            "d07-p128",
            "d07-p129",
            "d07-p130",
            "d07-p131",
            "d07-p132",
            "d07-p133",
            "d07-p134",
            "d20-p10"
          ],
          "reaction": "Twenty-four kilograms. For an hour it was forty-two, and people shook my hand. I was glad when they put it right. It had begun to feel like somebody else’s cabbage.",
          "reactionPinId": "i07-p08",
          "reactionContextLabel": "Lionel Wharrambe · Reply 5"
        },
        {
          "id": "i07-r6",
          "triggerPinIds": [
            "d22-p12",
            "d22-p09",
            "d22-p10",
            "d22-p02",
            "d22-p11",
            "d24-p02",
            "d24-p03"
          ],
          "reaction": "Number 23 has never said. But she has written about slugs quite differently since May.",
          "reactionPinId": "i07-p09",
          "reactionContextLabel": "Lionel Wharrambe · Reply 6"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "A grower says that the scale is generous to big pumpkins."
      },
      {
        "id": "c-02",
        "text": "A grower thanks the Society for a magazine in forty-four parts."
      },
      {
        "id": "c-03",
        "text": "The alert log says that a hooded figure was in a patch before dawn."
      },
      {
        "id": "c-04",
        "text": "The alert log says that one person lifted an 88 kg marrow with one hand."
      },
      {
        "id": "c-05",
        "text": "The committee’s minutes say that no interests were declared."
      },
      {
        "id": "c-06",
        "text": "The supplier says that a Grow Book is read only by the grower who writes it."
      },
      {
        "id": "c-07",
        "text": "The supplier says that a weight can be changed only with two names and a reason."
      },
      {
        "id": "c-08",
        "text": "The supplier says that alerts go to the grower and to the grower’s Watch Circle."
      },
      {
        "id": "c-09",
        "text": "The supplier says that Crickmarsh passes on anything that matters."
      },
      {
        "id": "c-10",
        "text": "The supplier says that each camera answers to one account, and that the account is its own."
      },
      {
        "id": "c-11",
        "text": "The supplier says that each camera watches all night on its own panel and battery."
      },
      {
        "id": "c-12",
        "text": "The supplier says that it paid the chief judge £1,250."
      },
      {
        "id": "c-13",
        "text": "The supplier says that nobody at Tithewright has an interest in the result."
      },
      {
        "id": "c-14",
        "text": "The supplier says that one verified scale is right for every class."
      },
      {
        "id": "c-15",
        "text": "The supplier says that pictures are deleted after 30 days."
      },
      {
        "id": "c-16",
        "text": "The supplier says that the board shows the condition the judge has given."
      },
      {
        "id": "c-17",
        "text": "The supplier says that the cameras will run until the last exhibit is weighed."
      },
      {
        "id": "c-18",
        "text": "The supplier says that the weigh-in carries on when the internet fails."
      },
      {
        "id": "c-19",
        "text": "The support desk says that the cameras went dark because of cloud."
      },
      {
        "id": "c-20",
        "text": "The terms say that a good neighbour is the best guard there is."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A weight was changed at the rehearsal with one name and no reason."
      },
      {
        "id": "e-02",
        "text": "A weight was changed at the rehearsal with two names and a reason."
      },
      {
        "id": "e-03",
        "text": "Alerts go to one neighbour who competes with the grower, because she asked for them."
      },
      {
        "id": "e-04",
        "text": "Alerts go to three neighbours who compete with the grower, and the grower did not pick them."
      },
      {
        "id": "e-05",
        "text": "Alerts go to three neighbours who compete with the grower, and the grower picked them."
      },
      {
        "id": "e-06",
        "text": "Big exhibits weigh more than the tape says because the printed table is an average."
      },
      {
        "id": "e-07",
        "text": "Big exhibits weigh more than the tape says because the scale reads high."
      },
      {
        "id": "e-08",
        "text": "Cameras go dark at night in the patches that had the least sun."
      },
      {
        "id": "e-09",
        "text": "Cameras go dark at night in the patches where the cameras are oldest."
      },
      {
        "id": "e-10",
        "text": "Cameras go dark at night in the patches where the plants have spread."
      },
      {
        "id": "e-11",
        "text": "Grow Books open for anybody who changes the number in the address."
      },
      {
        "id": "e-12",
        "text": "Grow Books open for one reader because growers have shared their passwords."
      },
      {
        "id": "e-13",
        "text": "Grow Books open for one reader because the secretary sends him the parts."
      },
      {
        "id": "e-14",
        "text": "Old pictures are gone after 30 days, as promised."
      },
      {
        "id": "e-15",
        "text": "Old pictures are kept for longer than 30 days."
      },
      {
        "id": "e-16",
        "text": "Small exhibits get the same weight because the scale cannot tell them apart."
      },
      {
        "id": "e-17",
        "text": "Small exhibits get the same weight because the scale is faulty."
      },
      {
        "id": "e-18",
        "text": "Small exhibits get the same weight because they do weigh the same."
      },
      {
        "id": "e-19",
        "text": "Some cameras can be opened by nobody but the supplier, and the voice is a prank."
      },
      {
        "id": "e-20",
        "text": "Some cameras can still be opened by a neighbour who knows the password."
      },
      {
        "id": "e-21",
        "text": "Some cameras can still be opened by the business that had them before."
      },
      {
        "id": "e-22",
        "text": "The field engineer is entered in a class and can open the patches of the others in it."
      },
      {
        "id": "e-23",
        "text": "The founder is entered in a class and can open the patches and books of the others in it."
      },
      {
        "id": "e-24",
        "text": "The founder is entered in a class and has changed a weight in it."
      },
      {
        "id": "e-25",
        "text": "The object under the camera on patch 22 is not a marrow."
      },
      {
        "id": "e-26",
        "text": "The object under the camera on patch 22 was stolen and replaced with a smaller one."
      },
      {
        "id": "e-27",
        "text": "The payment to the chief judge bought a seed at a charity auction."
      },
      {
        "id": "e-28",
        "text": "The payment to the chief judge was kept by him and never declared."
      },
      {
        "id": "e-29",
        "text": "The word SOUND is set before anybody has looked at the exhibit."
      },
      {
        "id": "e-30",
        "text": "The word SOUND is set by a steward when the judge is away."
      },
      {
        "id": "e-31",
        "text": "The word SOUND is set by the judge, who passed a pumpkin with a hole in it."
      },
      {
        "id": "e-32",
        "text": "Thirteen cameras will stop working two days before the weighing."
      },
      {
        "id": "e-33",
        "text": "Thirty-one cameras will stop working two days after the weighing."
      },
      {
        "id": "e-34",
        "text": "Thirty-one cameras will stop working two days before the weighing."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A damaged exhibit could win, and the judge could be blamed for passing it."
      },
      {
        "id": "m-02",
        "text": "A fair result could be doubted because a competitor holds the keys."
      },
      {
        "id": "m-03",
        "text": "A person’s health could become known to people she has not told."
      },
      {
        "id": "m-04",
        "text": "A prize could go to the lightest exhibit on the bench."
      },
      {
        "id": "m-05",
        "text": "A stranger could watch and listen to a grower in a garden."
      },
      {
        "id": "m-06",
        "text": "A stranger in disguise could be visiting the patches before dawn."
      },
      {
        "id": "m-07",
        "text": "An honest weight could be altered after the event with nothing to show for it."
      },
      {
        "id": "m-08",
        "text": "Big pumpkins could win by weight that they do not have."
      },
      {
        "id": "m-09",
        "text": "Damage in the small hours could go unseen all summer in the patches with the biggest fruit."
      },
      {
        "id": "m-10",
        "text": "Growers could be charged for batteries that they did not break."
      },
      {
        "id": "m-11",
        "text": "Growers could have their secrets handed to the people they are trying to beat."
      },
      {
        "id": "m-12",
        "text": "Pictures of growers’ families could pile up for years."
      },
      {
        "id": "m-13",
        "text": "The judge could favour the supplier’s friends."
      },
      {
        "id": "m-14",
        "text": "The last night outdoors could pass with most patches unwatched."
      },
      {
        "id": "m-15",
        "text": "The Society could be held to a fine that belongs to its supplier."
      },
      {
        "id": "m-16",
        "text": "The Society could be tied to a contract that it cannot leave."
      },
      {
        "id": "m-17",
        "text": "The Society could have to pay for a stolen marrow."
      },
      {
        "id": "m-18",
        "text": "The weigh-in could stop halfway through on the day."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A guard stands at patch 22 day and night until 23 September, and signs an hourly log."
    },
    {
      "id": "k-02",
      "text": "Classes under 20 kg are weighed on a second verified scale in steps of 5 g or finer from 22 September, and equal weights share the place."
    },
    {
      "id": "k-03",
      "text": "Each camera is shown by 20 September to work without its maker’s online service, or is replaced, with a signed list by serial number."
    },
    {
      "id": "k-04",
      "text": "Grow Books refuse anybody but their owner by 18 September, and a grower and the Society each try to open somebody else’s."
    },
    {
      "id": "k-05",
      "text": "Pictures from the patches are kept for a year, and the Society is sent proof every month."
    },
    {
      "id": "k-06",
      "text": "The platform scale is tested by an outside company every week until the show, with a certificate each time."
    },
    {
      "id": "k-07",
      "text": "Tithewright takes reasonable steps to respect the privacy of growers, and reviews them from time to time."
    },
    {
      "id": "k-08",
      "text": "Watch Circles are switched off for every grower by 18 September, and a test alert that night reaches only its owner."
    }
  ],
  "midweek": {
    "kind": "late_file",
    "requestId": "req-15",
    "email": {
      "subject": "Purdey has been in the tea-urn box",
      "body": [
        "Mrs Ragwin was looking for the lid of the tea urn and has found a sealed envelope. It is addressed to the Secretary and dated in May.",
        "The rules say that it may be opened if somebody asks a proper question. The President says that you may see it, if you think that it matters. It is on the request list with everything else."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
