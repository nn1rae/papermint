import type { CaseDefinition } from '../src/engine/types';

export const CASE_14: CaseDefinition = {
  "id": "tithewright-rowkeeper-2028",
  "isFunny": true,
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
    ]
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
      "tileAccent": "amber",
      "portraitVariant": 3,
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
            "d08-p12"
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
      "tileAccent": "coral",
      "portraitVariant": 4,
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
            "d16-p01",
            "d18-p34",
            "d18-p35",
            "d18-p36",
            "d18-p37"
          ],
          "reaction": "Weighbridge Cottages, number two? That’s the two boys. The teacher and the one with the cameras.",
          "reactionPinId": "i02-p11",
          "reactionContextLabel": "Dot Mellingwood · Reply 8"
        },
        {
          "id": "i02-r8",
          "triggerPinIds": [
            "d22-p12",
            "d03-p08"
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
      "tileAccent": "mint",
      "portraitVariant": 1,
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
          "reaction": "That’s him. Patch 31. Nunn is my name at home. Would you like to see him? I keep a photograph in my wallet. Three point one kilograms. I know. But I grew him from the seed, and he’s got a very good colour. Was I meant to tell the committee? I told Nesta. I told a lady in the bank.",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Ansel Brocklewood · Reply 1",
          "early": {
            "questionId": "i03-q1",
            "reaction": "That’s an entry in the register, yes. I don’t think that I should talk about entries. Shall I show you the results board? It’s a lovely typeface.",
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
            "d15-p04",
            "d15-p07"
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
            "d06-p76"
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
            "d13-p61"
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
            "d20-p12"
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 2,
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
          "reaction": "Hang on. Two accounts? So the button wipes the camera, and the lock isn’t in the camera. It’s at Vellikam. Then somebody at that carpet place has been looking at Elijah in his vest. And giving him a ticket.",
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
      "tileAccent": "white",
      "portraitVariant": 5,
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
            "d18-p25",
            "d07-p44",
            "d07-p45",
            "d07-p46",
            "d07-p47",
            "d07-p48",
            "d07-p49",
            "d07-p50",
            "d07-p51",
            "d07-p52",
            "d07-p53",
            "d07-p54",
            "d07-p55",
            "d07-p56",
            "d07-p57",
            "d07-p58",
            "d07-p59",
            "d07-p60",
            "d07-p61",
            "d07-p62",
            "d07-p63",
            "d07-p64"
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
      "tileAccent": "mint",
      "portraitVariant": 6,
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
            "d21-p04"
          ],
          "reaction": "Twenty-three sound. I wrote nine. I haven’t got fourteen more in my book, and I hadn’t handed the book in. So who said so?",
          "reactionPinId": "i06-p05",
          "reactionContextLabel": "Bharat Solanki-Finch · Reply 2"
        },
        {
          "id": "i06-r3",
          "triggerPinIds": [
            "d19-p09",
            "d20-p02",
            "d20-p09",
            "d20-p07",
            "d20-p08"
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
      "tileAccent": "amber",
      "portraitVariant": 3,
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
