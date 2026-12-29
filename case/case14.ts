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
