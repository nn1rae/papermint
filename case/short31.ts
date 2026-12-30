import type { CaseDefinition } from '../src/engine/types';

export const SHORT_31: CaseDefinition = {
  "isShort": true,
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03",
    "doc-04"
  ],
  "schedule": {
    "days": [
      "FRIDAY"
    ],
    "slotsPerDay": 2,
    "slotLabels": [
      "MORNING",
      "AFTERNOON"
    ]
  },
  "id": "tarryfield-cobble-2032",
  "title": "The Hermit Is Not Supposed to Answer",
  "clientOrganisation": "Maddersley Follies",
  "clientSector": "A garden with eleven follies and a hermit",
  "supplierName": "Tarryfield Ltd",
  "proposedService": "Cobble, an alarm in the shape of a stone, for people who work alone",
  "dataHeldSummary": "The name of one hermit, where he is, and a record of his calls",
  "contractValueSummary": "£312 a year",
  "decisionDeadlineSummary": "Friday 20 August 2032, 17:00",
  "briefLeadText": "We have eleven follies and a hermit. People kneel on his mat, shut their eyes and tell him their troubles. He does not answer. It is in his agreement, and we take off a pound for every word. This summer he has answered at least six of them. One has left the Church, and one has turned down Dubai. They all say that he was very kind. I am to sign today for a Cobble, which is an alarm for people who work alone. The insurers want him to wear it, and he has one on trial. But I do not care to buy an alarm for a hermit, and then have to dismiss the hermit. The archdeacon has booked him for Sunday. May I sign?",
  "managerName": "Isadora Maddersley",
  "managerRole": "Owner",
  "places": [
    {
      "id": "place-01",
      "name": "Maddersley",
      "kindLabel": "GARDEN · ELEVEN FOLLIES",
      "city": "Maddersley",
      "summary": "It has an abbey that was built as a ruin, a pyramid for a horse, and nine other things that seemed a good idea after dinner.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Tarryfield",
      "kindLabel": "SUPPLIER · ALARMS FOR LONE WORKERS",
      "city": "Dudley",
      "summary": "One long room, four headsets and a kettle that is never cold. It looks after nine hundred people, one at a time.",
      "tileAccent": "amber"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "SHEET-01",
      "title": "About Cobble",
      "subtitle": "Asked by Maddersley, answered by Tarryfield",
      "categoryLabel": "SUPPLIER ANSWERS",
      "date": "21 June 2032",
      "author": "Vernon Stokoe",
      "respondentOrg": "Tarryfield Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "SHEET-01 · Signed",
        "text": "Vernon Stokoe, Tarryfield Ltd, Monday 21 June 2032. We look after plasterers, mostly, and night bakers, and a man who paints pylons. You are our first hermit. I had to ask what one did, and was told that he does not."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "The stone",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "SHEET-01 · Q1 Question",
            "text": "What is it?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "SHEET-01 · Q1 Answer",
            "text": "A stone, on a cord"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "SHEET-01 · Q1 Comment",
            "text": "It is grey, and about the size of an egg. He wears it under his clothes. It has one button. At night he hangs it on its own hook, which sends it to sleep. It goes for a month without a charge, and it floats."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "Listening",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "SHEET-01 · Q2 Question",
            "text": "Can anybody listen to our hermit?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "SHEET-01 · Q2 Answer",
            "text": "Not unless he needs us"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "SHEET-01 · Q2 Comment",
            "text": "The line is shut until the wearer needs help. Nobody here sits and listens to people. We have the wireless for that."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "If he is hurt",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "SHEET-01 · Q3 Question",
            "text": "What if he cannot press it?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "SHEET-01 · Q3 Answer",
            "text": "It will know"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "SHEET-01 · Q3 Comment",
            "text": "You need not do anything, and nor does he. We have thought about this more than you would like."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "The desk",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "SHEET-01 · Q4 Question",
            "text": "Who answers it?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "SHEET-01 · Q4 Answer",
            "text": "Mrs Padgett, inside ten seconds"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "SHEET-01 · Q4 Comment",
            "text": "Or somebody like her, at any hour. It is always a person. We tried a recording, and a baker proposed to it."
          }
        },
        {
          "rowId": "row-05",
          "refCode": "Q5",
          "domain": "Where he goes",
          "questionPin": {
            "pinId": "d01-r05-q",
            "contextLabel": "SHEET-01 · Q5 Question",
            "text": "Can we see where he is?"
          },
          "answerPin": {
            "pinId": "d01-r05-a",
            "contextLabel": "SHEET-01 · Q5 Answer",
            "text": "No"
          },
          "commentaryPin": {
            "pinId": "d01-r05-c",
            "contextLabel": "SHEET-01 · Q5 Comment",
            "text": "The desk can find him while the line is open. You cannot. What a hermit does with his evening off is his own affair."
          }
        },
        {
          "rowId": "row-06",
          "refCode": "Q6",
          "domain": "Cards",
          "questionPin": {
            "pinId": "d01-r06-q",
            "contextLabel": "SHEET-01 · Q6 Question",
            "text": "How shall we know that he is happy?"
          },
          "answerPin": {
            "pinId": "d01-r06-a",
            "contextLabel": "SHEET-01 · Q6 Answer",
            "text": "We send you a card"
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "SHEET-01 · Q6 Comment",
            "text": "If a wearer seems low, we post a card on the Saturday, and you have it on the Monday. People who work alone do not always say."
          }
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-02",
      "code": "BOOK-02",
      "title": "The Hermitage Book",
      "subtitle": "Some of this summer. It lives by the door, in a biscuit tin",
      "categoryLabel": "VISITORS’ BOOK",
      "date": "14 August 2032",
      "author": "The visitors",
      "headerNotePin": {
        "pinId": "d02-head",
        "contextLabel": "BOOK-02 · Inside the Lid",
        "text": "Kneel on the mat. Shut your eyes. Tell him whatever you like. He will not answer, and he will not repeat it. If something comes to you, please write it here. I. Maddersley."
      },
      "columns": [
        "When",
        "Who",
        "What he said",
        "What I did about it"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d02-w01-c1",
              "contextLabel": "BOOK-02 · Row 01 When",
              "text": "Sunday 13 June, 12:30"
            },
            {
              "pinId": "d02-w01-c2",
              "contextLabel": "BOOK-02 · Row 01 Who",
              "text": "Mr and Mrs Cope, Wem"
            },
            {
              "pinId": "d02-w01-c3",
              "contextLabel": "BOOK-02 · Row 01 What he said",
              "text": "Nothing at all. We were both very struck by it."
            },
            {
              "pinId": "d02-w01-c4",
              "contextLabel": "BOOK-02 · Row 01 What I did about it",
              "text": "Had a scone."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d02-w02-c1",
              "contextLabel": "BOOK-02 · Row 02 When",
              "text": "Saturday 3 July, 14:40"
            },
            {
              "pinId": "d02-w02-c2",
              "contextLabel": "BOOK-02 · Row 02 Who",
              "text": "B. Farrant, Hereford"
            },
            {
              "pinId": "d02-w02-c3",
              "contextLabel": "BOOK-02 · Row 02 What he said",
              "text": "“Have you fallen? Take your time.” I said yes, in 1988."
            },
            {
              "pinId": "d02-w02-c4",
              "contextLabel": "BOOK-02 · Row 02 What I did about it",
              "text": "Have given back the ring."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d02-w03-c1",
              "contextLabel": "BOOK-02 · Row 03 When",
              "text": "Friday 9 July, 15:25"
            },
            {
              "pinId": "d02-w03-c2",
              "contextLabel": "BOOK-02 · Row 03 Who",
              "text": "The Rev. T. Ashdown"
            },
            {
              "pinId": "d02-w03-c3",
              "contextLabel": "BOOK-02 · Row 03 What he said",
              "text": "“Is there anybody there with you?” I said that I used to think so."
            },
            {
              "pinId": "d02-w03-c4",
              "contextLabel": "BOOK-02 · Row 03 What I did about it",
              "text": "Have written to the archdeacon."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d02-w04-c1",
              "contextLabel": "BOOK-02 · Row 04 When",
              "text": "Wednesday 14 July, 12:50"
            },
            {
              "pinId": "d02-w04-c2",
              "contextLabel": "BOOK-02 · Row 04 Who",
              "text": "Keith, Telford"
            },
            {
              "pinId": "d02-w04-c3",
              "contextLabel": "BOOK-02 · Row 04 What he said",
              "text": "Nothing. He had hiccups. I stayed for an hour, and so did they."
            },
            {
              "pinId": "d02-w04-c4",
              "contextLabel": "BOOK-02 · Row 04 What I did about it",
              "text": "Went home. Everything is the same."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d02-w05-c1",
              "contextLabel": "BOOK-02 · Row 05 When",
              "text": "Saturday 17 July, 15:35"
            },
            {
              "pinId": "d02-w05-c2",
              "contextLabel": "BOOK-02 · Row 05 Who",
              "text": "Yvonne, Ledbury"
            },
            {
              "pinId": "d02-w05-c3",
              "contextLabel": "BOOK-02 · Row 05 What he said",
              "text": "“Is there anybody I can ring for you?” I said that there has been nobody since Roy."
            },
            {
              "pinId": "d02-w05-c4",
              "contextLabel": "BOOK-02 · Row 05 What I did about it",
              "text": "Rang Roy."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d02-w06-c1",
              "contextLabel": "BOOK-02 · Row 06 When",
              "text": "Tuesday 27 July, 12:20"
            },
            {
              "pinId": "d02-w06-c2",
              "contextLabel": "BOOK-02 · Row 06 Who",
              "text": "Daisy, aged 6"
            },
            {
              "pinId": "d02-w06-c3",
              "contextLabel": "BOOK-02 · Row 06 What he said",
              "text": "He said ARE YOU ALL RIGHT MY LOVE. His mouth did not move. It came out of his front."
            },
            {
              "pinId": "d02-w06-c4",
              "contextLabel": "BOOK-02 · Row 06 What I did about it",
              "text": "I had my eyes open. Mum says I am not to make things up."
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d02-w07-c1",
              "contextLabel": "BOOK-02 · Row 07 When",
              "text": "Saturday 7 August, 15:40"
            },
            {
              "pinId": "d02-w07-c2",
              "contextLabel": "BOOK-02 · Row 07 Who",
              "text": "M. Oduya, Leominster"
            },
            {
              "pinId": "d02-w07-c3",
              "contextLabel": "BOOK-02 · Row 07 What he said",
              "text": "“Stay where you are. I am not going anywhere.” He has a very light voice, for the size of the beard."
            },
            {
              "pinId": "d02-w07-c4",
              "contextLabel": "BOOK-02 · Row 07 What I did about it",
              "text": "Have turned down Dubai."
            }
          ]
        },
        {
          "rowId": "row-08",
          "cells": [
            {
              "pinId": "d02-w08-c1",
              "contextLabel": "BOOK-02 · Row 08 When",
              "text": "Saturday 14 August, 13:30"
            },
            {
              "pinId": "d02-w08-c2",
              "contextLabel": "BOOK-02 · Row 08 Who",
              "text": "Colin, Rhyl"
            },
            {
              "pinId": "d02-w08-c3",
              "contextLabel": "BOOK-02 · Row 08 What he said",
              "text": "“Can you get up by yourself?” I said that Jean does it."
            },
            {
              "pinId": "d02-w08-c4",
              "contextLabel": "BOOK-02 · Row 08 What I did about it",
              "text": "Bought an alarm clock. Jean has gone to Tenby."
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-03",
      "code": "TERMS-03",
      "title": "The Hermit’s Agreement",
      "subtitle": "It is nailed to the back of his door",
      "categoryLabel": "AGREEMENT",
      "date": "1 May 2031",
      "author": "Isadora Maddersley",
      "docControl": {
        "versionPin": {
          "pinId": "d03-dc1",
          "contextLabel": "TERMS-03 · Version",
          "text": "First made in 1764. The commas are later."
        },
        "ownerPin": {
          "pinId": "d03-dc2",
          "contextLabel": "TERMS-03 · Owner",
          "text": "The Owner of Maddersley, whoever that is by now"
        },
        "reviewCyclePin": {
          "pinId": "d03-dc3",
          "contextLabel": "TERMS-03 · Review",
          "text": "Every seven years, if he lasts"
        },
        "classificationPin": {
          "pinId": "d03-dc4",
          "contextLabel": "TERMS-03 · Who May Read It",
          "text": "The hermit. He has little else to read"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "What he does",
          "clauses": [
            {
              "pinId": "d03-s11",
              "contextLabel": "TERMS-03 · Clause 1.1",
              "text": "1.1 He shall sit on his stone from eleven until four, every day except Thursday, and be told things."
            },
            {
              "pinId": "d03-s12",
              "contextLabel": "TERMS-03 · Clause 1.2",
              "text": "1.2 While there is anybody on the mat he shall not move. The last man fidgeted, and it was remarked upon. Mr Oldacre was tried with a wasp, and did not. He may scratch when they have gone."
            },
            {
              "pinId": "d03-s13",
              "contextLabel": "TERMS-03 · Clause 1.3",
              "text": "1.3 He shall not speak. A pound is taken off for every word. Wasps are at the discretion of the Owner."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "What he has",
          "clauses": [
            {
              "pinId": "d03-s21",
              "contextLabel": "TERMS-03 · Clause 2.1",
              "text": "2.1 One robe, one hourglass, and a slate with chalk for anything that cannot wait."
            },
            {
              "pinId": "d03-s22",
              "contextLabel": "TERMS-03 · Clause 2.2",
              "text": "2.2 Beeswax for his ears, from eleven until four. What people tell him is none of his business."
            },
            {
              "pinId": "d03-s23",
              "contextLabel": "TERMS-03 · Clause 2.3",
              "text": "2.3 Thursday is his own. He may go where he likes and say what he likes, but not here."
            },
            {
              "pinId": "d03-s24",
              "contextLabel": "TERMS-03 · Clause 2.4",
              "text": "2.4 Supper on a tray at six. It is left on the step, and whoever leaves it shall not say what it is."
            },
            {
              "pinId": "d03-s25",
              "contextLabel": "TERMS-03 · Clause 2.5",
              "text": "2.5 £700 at the end of seven years. Nobody has yet had it."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Who he is",
          "clauses": [
            {
              "pinId": "d03-s31",
              "contextLabel": "TERMS-03 · Clause 3.1",
              "text": "3.1 Terence Oldacre. For nineteen years he was on the wireless after midnight, and told people what to do about their husbands. He was billed as the Deepest Voice in the West. He says that he has said enough."
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-04",
      "code": "SHED-04",
      "title": "The Potting Shed Book",
      "subtitle": "What happened to the hermit, among the beans",
      "categoryLabel": "DAY BOOK",
      "date": "19 August 2032",
      "author": "Jonah Sedgebeer",
      "meetingLocation": "The potting shed",
      "attendeesPin": {
        "pinId": "d04-who",
        "contextLabel": "SHED-04 · Kept By",
        "text": "Jonah Sedgebeer, Head Gardener. I do the beds, the moat and the hermit."
      },
      "agendaItems": [
        {
          "heading": "Friday 2 July",
          "entries": [
            {
              "pinId": "d04-n1-1",
              "contextLabel": "SHED-04 · Friday 2 July, Line 1",
              "text": "A Cobble has come for the hermit. The insurers want it. The last hermit went into the ha-ha on a Tuesday, and we did not look until the Friday."
            },
            {
              "pinId": "d04-n1-2",
              "contextLabel": "SHED-04 · Friday 2 July, Line 2",
              "text": "Hung it round his neck, under the beard. Pressed it, and a lady answered. There is a booklet. I have put it with the other booklets."
            }
          ]
        },
        {
          "heading": "Saturday 3 July",
          "entries": [
            {
              "pinId": "d04-n2-1",
              "contextLabel": "SHED-04 · Saturday 3 July, Line 1",
              "text": "At four the hermit held up his slate. MY STONE TICKLES. It is a block of sandstone, and he has sat on it for a year. Fetched the tractor, and three of us turned it over. There was a newt."
            }
          ]
        },
        {
          "heading": "Friday 9 July",
          "entries": [
            {
              "pinId": "d04-n3-1",
              "contextLabel": "SHED-04 · Friday 9 July, Line 1",
              "text": "Thursday was the hermit’s evening off. He came home at eleven with a frozen chicken, and very pleased with himself. He has no oven. Nobody is allowed to ask."
            }
          ]
        },
        {
          "heading": "Wednesday 14 July",
          "entries": [
            {
              "pinId": "d04-n4-1",
              "contextLabel": "SHED-04 · Wednesday 14 July, Line 1",
              "text": "Hermit had hiccups from eleven until four. Dropped a cold key down his back. He wrote, WHOSE KEY IS THIS."
            }
          ]
        },
        {
          "heading": "Monday 19 July",
          "entries": [
            {
              "pinId": "d04-n5-1",
              "contextLabel": "SHED-04 · Monday 19 July, Line 1",
              "text": "Card from the Cobble people. It says that our hermit is low, and would somebody ask him about Roy. Asked him about Roy. He wrote, WHO IS ROY."
            }
          ]
        },
        {
          "heading": "Wednesday 28 July",
          "entries": [
            {
              "pinId": "d04-n6-1",
              "contextLabel": "SHED-04 · Wednesday 28 July, Line 1",
              "text": "The mistress has remembered the speaking tube. It goes from the morning room to the back of the hermitage. Sir Digby put it in, so that the hermit could greet a bishop by his first name. Had a look. It is full of bees. My father says that you can still talk down it. Once."
            }
          ]
        },
        {
          "heading": "Monday 16 August",
          "entries": [
            {
              "pinId": "d04-n7-1",
              "contextLabel": "SHED-04 · Monday 16 August, Line 1",
              "text": "Another card. He cannot get up by himself, and somebody should have a word with Jean. Went to see. He was up. We have not got a Jean."
            }
          ]
        },
        {
          "heading": "Thursday 19 August",
          "entries": [
            {
              "pinId": "d04-n8-1",
              "contextLabel": "SHED-04 · Thursday 19 August, Line 1",
              "text": "The mistress asked him straight out if he has been talking to people. He wrote, NOT ME. She asked him who it was, then. He wrote, I HAVE WAX IN."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d04-a1",
          "contextLabel": "SHED-04 · To Do 1",
          "text": "The archdeacon, Sunday, at two. He wants an hour, and he does not want it known. Beat the mat."
        },
        {
          "pinId": "d04-a2",
          "contextLabel": "SHED-04 · To Do 2",
          "text": "Find out who Roy is."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-05",
      "code": "CALLS-05",
      "title": "What the Desk Wrote Down",
      "subtitle": "Cobble 0622, T. Oldacre, hermit",
      "categoryLabel": "CALL RECORD",
      "date": "20 August 2032",
      "author": "Glenys Padgett",
      "systemName": "Cobble",
      "sourceHeading": "Opened by",
      "queryWindowPin": {
        "pinId": "d05-qw",
        "contextLabel": "CALLS-05 · What This Covers",
        "text": "There have been twenty-three calls since Friday 2 July. These are the ones that Mrs Padgett remembers best, and one day that she noticed was quiet. “Press” means that the button was pressed. “Stillness” means that the stone had not moved for ten minutes."
      },
      "entries": [
        {
          "pinId": "d05-e01",
          "contextLabel": "CALLS-05 · Row 01",
          "timestamp": "Fri 2 Jul, 10:20",
          "actor": "G. Padgett",
          "sourceIp": "Press",
          "action": "TEST",
          "target": "The hermitage",
          "outcome": "ANSWERED",
          "detail": "In eight seconds. A man said, “It works, then.”"
        },
        {
          "pinId": "d05-e02",
          "contextLabel": "CALLS-05 · Row 02",
          "timestamp": "Sat 3 Jul, 14:19",
          "actor": "G. Padgett",
          "sourceIp": "Stillness",
          "action": "CALL",
          "target": "The hermitage",
          "outcome": "CLOSED 14:31",
          "detail": "Has fallen. Not today. It was in 1988. Did not want an ambulance."
        },
        {
          "pinId": "d05-e03",
          "contextLabel": "CALLS-05 · Row 03",
          "timestamp": "Thu 8 Jul, 20:52",
          "actor": "G. Padgett",
          "sourceIp": "Press",
          "action": "CALL",
          "target": "The Plough",
          "outcome": "CLOSED 20:53",
          "detail": "Wanted the capital of Peru. A great deal of noise. Told him that I could not say."
        },
        {
          "pinId": "d05-e04",
          "contextLabel": "CALLS-05 · Row 04",
          "timestamp": "Fri 9 Jul, 15:04",
          "actor": "G. Padgett",
          "sourceIp": "Stillness",
          "action": "CALL",
          "target": "The hermitage",
          "outcome": "CLOSED 15:20",
          "detail": "Nobody there with him. Used to think that there was. A long silence. I stayed on."
        },
        {
          "pinId": "d05-e05",
          "contextLabel": "CALLS-05 · Row 05",
          "timestamp": "Wed 14 Jul, 16:00",
          "actor": "Cobble",
          "sourceIp": "None",
          "action": "DAY",
          "target": "The hermitage",
          "outcome": "NO CALLS",
          "detail": "Never still for more than nine seconds."
        },
        {
          "pinId": "d05-e06",
          "contextLabel": "CALLS-05 · Row 06",
          "timestamp": "Sat 17 Jul, 14:49",
          "actor": "G. Padgett",
          "sourceIp": "Stillness",
          "action": "CALL",
          "target": "The hermitage",
          "outcome": "CLOSED 15:30",
          "detail": "Nobody since Roy. Very low. Card posted at 17:05."
        },
        {
          "pinId": "d05-e07",
          "contextLabel": "CALLS-05 · Row 07",
          "timestamp": "Tue 27 Jul, 12:09",
          "actor": "G. Padgett",
          "sourceIp": "Stillness",
          "action": "CALL",
          "target": "The hermitage",
          "outcome": "CLOSED 12:14",
          "detail": "Voice very high today. Says that he is six. Asked how I had got in there. Did not argue."
        },
        {
          "pinId": "d05-e08",
          "contextLabel": "CALLS-05 · Row 08",
          "timestamp": "Thu 5 Aug, 21:10",
          "actor": "G. Padgett",
          "sourceIp": "Press",
          "action": "CALL",
          "target": "The Plough",
          "outcome": "CLOSED 21:11",
          "detail": "Wanted to know who was king in the Great Fire. Told him that I had a feeling it was a Charles."
        },
        {
          "pinId": "d05-e09",
          "contextLabel": "CALLS-05 · Row 09",
          "timestamp": "Sat 7 Aug, 15:29",
          "actor": "G. Padgett",
          "sourceIp": "Stillness",
          "action": "CALL",
          "target": "The hermitage",
          "outcome": "CLOSED 15:36",
          "detail": "Says that he is off to Dubai. Told him to stay where he was."
        },
        {
          "pinId": "d05-e10",
          "contextLabel": "CALLS-05 · Row 10",
          "timestamp": "Sat 14 Aug, 13:14",
          "actor": "G. Padgett",
          "sourceIp": "Stillness",
          "action": "CALL",
          "target": "The hermitage",
          "outcome": "CLOSED 13:26",
          "detail": "Cannot get up without Jean. Asked to speak to Jean. There was some discussion. Card posted at 17:05."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-06",
      "code": "DESK-06",
      "title": "The Card on the Desk",
      "subtitle": "For whoever has the headset",
      "categoryLabel": "DESK CARD",
      "date": "4 January 2032",
      "author": "Vernon Stokoe",
      "docControl": {
        "versionPin": {
          "pinId": "d06-dc1",
          "contextLabel": "DESK-06 · Version",
          "text": "Ninth. It has been spilled on."
        },
        "ownerPin": {
          "pinId": "d06-dc2",
          "contextLabel": "DESK-06 · Owner",
          "text": "Vernon Stokoe"
        },
        "reviewCyclePin": {
          "pinId": "d06-dc3",
          "contextLabel": "DESK-06 · Review",
          "text": "Every January, or when we have been surprised"
        },
        "classificationPin": {
          "pinId": "d06-dc4",
          "contextLabel": "DESK-06 · Who May Read It",
          "text": "The desk, and any customer who asks"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "When it opens",
          "clauses": [
            {
              "pinId": "d06-s11",
              "contextLabel": "DESK-06 · Clause 1.1",
              "text": "1.1 The wearer presses the button, and the line opens."
            },
            {
              "pinId": "d06-s12",
              "contextLabel": "DESK-06 · Clause 1.2",
              "text": "1.2 If the stone has not moved for ten minutes, the line opens by itself. People who are hurt lie still."
            },
            {
              "pinId": "d06-s13",
              "contextLabel": "DESK-06 · Clause 1.3",
              "text": "1.3 The ten minutes were chosen for plasterers. A customer can have them changed, or switched off. It is in the booklet."
            },
            {
              "pinId": "d06-s14",
              "contextLabel": "DESK-06 · Clause 1.4",
              "text": "1.4 The stone hums while the line is open, so that the wearer knows. Speak up, because he may be lying on it."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "What to say, and in this order",
          "clauses": [
            {
              "pinId": "d06-s21",
              "contextLabel": "DESK-06 · Clause 2.1",
              "text": "2.1 “Are you all right?”"
            },
            {
              "pinId": "d06-s22",
              "contextLabel": "DESK-06 · Clause 2.2",
              "text": "2.2 “Have you fallen? Take your time.”"
            },
            {
              "pinId": "d06-s23",
              "contextLabel": "DESK-06 · Clause 2.3",
              "text": "2.3 “Can you get up by yourself?”"
            },
            {
              "pinId": "d06-s24",
              "contextLabel": "DESK-06 · Clause 2.4",
              "text": "2.4 “Is there anybody there with you?”"
            },
            {
              "pinId": "d06-s25",
              "contextLabel": "DESK-06 · Clause 2.5",
              "text": "2.5 “Is there anybody I can ring for you?”"
            },
            {
              "pinId": "d06-s26",
              "contextLabel": "DESK-06 · Clause 2.6",
              "text": "2.6 “Stay where you are. I am not going anywhere.” Say this if you do not like the sound of him."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Afterwards",
          "clauses": [
            {
              "pinId": "d06-s31",
              "contextLabel": "DESK-06 · Clause 3.1",
              "text": "3.1 If nobody answers, ring the customer, and then ring 999."
            },
            {
              "pinId": "d06-s32",
              "contextLabel": "DESK-06 · Clause 3.2",
              "text": "3.2 Do not argue with a caller about who he is. We had an Admiral Nelson in Rhyl, and he really had broken his hip."
            },
            {
              "pinId": "d06-s33",
              "contextLabel": "DESK-06 · Clause 3.3",
              "text": "3.3 Write down what he tells you, under the wearer’s name. We keep it for a year."
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-05",
      "title": "What the desk wrote down",
      "providerName": "Tarryfield Ltd",
      "description": "Its own notes of the calls from the hermit’s Cobble since the trial began.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-06",
      "title": "The card on the desk",
      "providerName": "Tarryfield Ltd",
      "description": "One side of one page, laminated. It tells whoever has the headset how a call works.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Glenys Padgett",
      "role": "The Day Desk",
      "organisation": "Tarryfield Ltd",
      "location": "By telephone from Dudley",
      "look": {
        "skin": 4,
        "hair": "curls",
        "tone": "grey",
        "top": "cardigan",
        "colour": "violet",
        "face": "round",
        "specs": "round",
        "extra": "headset",
        "lines": true
      },
      "bio": "Was a school dinner lady for twenty-six years. She has answered the day desk since 2024, and has knitted something for most of it.",
      "openingLine": "Is he all right? Only I have not had him since Saturday.",
      "defaultPinReaction": "I see. I shall have a think about that when I get to the end of this row.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-05"
        ],
        "reaction": "That is what I put. I write it down while they are still talking, or it comes out tidier than it was."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Who have you been talking to?",
          "response": "Your hermit. Twenty-three times. He is a lovely man, and he has had a terrible summer. He is never the same two days running. On the ninth of July he was a vicar. You do not argue. You find out what they need, and you go on from there.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Glenys Padgett on Who It Was"
        },
        {
          "id": "p01-q02",
          "prompt": "What makes the line open?",
          "response": "He can press it. Or he stops moving, and after ten minutes it opens by itself. It is a good rule. It got a roofer off a roof. My late husband would have set it off every Sunday from the pudding onwards.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Glenys Padgett on the Line"
        },
        {
          "id": "p01-q03",
          "prompt": "What do you say to him?",
          "response": "There is a card, and I keep to it. It says to ask if there is anybody that he would like me to ring. It does not say what to do when he cries. So I said, ring him yourself, my love, and see what he says. That is not on the card. I did not enjoy my tea.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Glenys Padgett on Advice"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d02-w02-c1",
            "d02-w02-c2",
            "d02-w02-c3",
            "d02-w02-c4",
            "d02-w03-c1",
            "d02-w03-c2",
            "d02-w03-c3",
            "d02-w03-c4",
            "d02-w07-c1",
            "d02-w07-c2",
            "d02-w07-c3",
            "d02-w07-c4",
            "d02-w08-c1",
            "d02-w08-c2",
            "d02-w08-c3",
            "d02-w08-c4",
            "d05-e02",
            "d05-e04",
            "d05-e09",
            "d05-e10",
            "d04-n7-1"
          ],
          "reaction": "I had all that down as one gentleman. I did wonder how he fitted it in. So they were all different people, and every one of them was talking to me. Then where was he? He was sitting there, was he not? With me going off under his beard.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Glenys Padgett shown the Others",
          "early": {
            "questionId": "p01-q01",
            "reaction": "I should want to hear somebody say it, my love. It never looks the same when it is written down.",
            "reactionPinId": "p01-r01e-pin",
            "reactionContextLabel": "INT · Glenys Padgett on Reading"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d02-w06-c1",
            "d02-w06-c2",
            "d02-w06-c3",
            "d02-w06-c4",
            "d05-e07"
          ],
          "reaction": "He told me that he was six. He asked how I had got in there. I said that I was in Dudley. He had a think, and said that it must be very small.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Glenys Padgett shown the High Voice"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d05-e03",
            "d05-e08",
            "d03-s23",
            "d01-r05-q",
            "d01-r05-a",
            "d01-r05-c"
          ],
          "reaction": "Now, on a Thursday he is a different man. A lovely deep voice, and very nice manners. He wants to know things. I am not allowed to help with quizzes. I did look up Peru, but that was for me.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Glenys Padgett shown a Thursday"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d03-s13",
            "d03-s31"
          ],
          "reaction": "He does not speak? My love, he never stops. At a pound a word he would owe you the house.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Glenys Padgett shown the Hermit’s Terms"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d04-n2-1",
            "d06-s14"
          ],
          "reaction": "That will be the hum. It hums when we are on, so that the wearer knows. We did it for a welder who is deaf. Did nobody tell your hermit?",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "INT · Glenys Padgett shown the Hum"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d01-r02-q",
            "d01-r02-a",
            "d01-r02-c"
          ],
          "reaction": "Well, that is right. It is shut until somebody needs help. I have sat here all summer, and I have not had one call from that cave where somebody did not.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "INT · Glenys Padgett shown the Promise"
        },
        {
          "id": "p01-r07",
          "triggerPinIds": [
            "d04-n5-1",
            "d04-a2",
            "d02-w05-c1",
            "d02-w05-c2",
            "d02-w05-c3",
            "d02-w05-c4",
            "d05-e06"
          ],
          "reaction": "Roy. I have thought about Roy for a month. I had the telephone in my hand twice. But you cannot go ringing people’s Roys for them.",
          "reactionPinId": "p01-r07-pin",
          "reactionContextLabel": "INT · Glenys Padgett on Roy"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that the line is shut until the wearer needs help."
      },
      {
        "id": "c-02",
        "text": "The supplier says that the gardens cannot see where the hermit goes."
      },
      {
        "id": "c-03",
        "text": "The supplier says that a call is answered inside ten seconds."
      },
      {
        "id": "c-04",
        "text": "The supplier says that a person always answers, and never a recording."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "The hermit broke his silence, and gave the visitors his own advice."
      },
      {
        "id": "e-02",
        "text": "Somebody in the house spoke to the visitors through the old tube."
      },
      {
        "id": "e-03",
        "text": "The hermit pressed the button, and the desk went on talking after he had finished."
      },
      {
        "id": "e-04",
        "text": "The hermit sat still, so the line opened by itself, and it was the visitors who answered the desk."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "What people tell the hermit in private could be heard and written down by a stranger."
      },
      {
        "id": "m-02",
        "text": "A hermit who has broken his silence could be paid as if he had kept it."
      },
      {
        "id": "m-03",
        "text": "Somebody could follow the hermit on his evening off."
      },
      {
        "id": "m-04",
        "text": "A call in the middle of the night could ring, with nobody awake to take it."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Before Sunday, the stone is set to open only when he presses it, and Jonah Sedgebeer looks in on him every half hour."
    },
    {
      "id": "k-02",
      "text": "Before we sign, somebody kneels on the mat for a quarter of an hour while the hermit sits still, and we see that the line stays shut."
    },
    {
      "id": "k-03",
      "text": "Tarryfield keeps nothing that a visitor has said, and confirms this to us in writing by Friday 27 August."
    },
    {
      "id": "k-04",
      "text": "The desk at Tarryfield takes more care over what it hears."
    },
    {
      "id": "k-05",
      "text": "The hermit loses five pounds for every word, and not one, starting on Sunday."
    },
    {
      "id": "k-06",
      "text": "The old speaking tube is bricked up at both ends before Sunday."
    }
  ],
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G/jMHalf2h/7BeBcxQKCF5oY3BnpRv9z93SdaFDbR5eCol2AWe0WkzqGKYDB+RKDdvIAuEWFDuIjhyzV4EjyVyMj4zjkbe2C+gOz/NU47A7zLspl8WC9Zv5zm31hwFQeluI/L3HBMMlr/yKKTYENoUraD68oEDG5dnIa47BF9WhQb+c663j8bel6xnv7DJUMlBKqB+dxvUCtcr4qXsEQ1PihTq5/6lHxdcUuwt/nPIgtvTabcro8MOzcO+PWAtmQRCHhDrJfx3y0LUVLz1qPxDUhSe/PEvJ5lV2FJ0MCFtScrD2dfvYTp6zcAYhP2w8LQKARhWaGf/d08DXR23vGZxc0+D31cotDvwDkVZUWihOyGIxp7FKiP/dQgFh8g2PLgqtosHDJXoI/+0TMVLg3jnPXEGht1XrOHt5h4RgE/w4GJ7454EHNTvofr03EYaUT/lfbHMBEtWKCRottFMxkj5L2a8ZghE2Qfp4i2xSNBZVDqwunQME1oQbDC6bNHPQJUCqyD65IhAnBcv9ix5TVBaEexyO3ROVxvWrDal/NAe2V5T6eK98R8X3NWstHl1WEIZ1HoluHDO0l6TPr307hSFgdyVvbQupI+EXtToZjkxRwVZArkr/aeKgZkfMP9k6MtJRUgAvCy1Z1+WmRUrZLu0WRYKnqxmfnKIUJ7OsD/18LDLxE0Er+Wv8s3AzFAro70hiMcPl253OjGYhsYc9H75fjWbFhHWLSa4JgSNCJijNK2kGgXYA2riOHBMnMAcMOMj7vQPRN6EKid6to1TGdOrcb22jEBb1Cs2aLbWHdQP6G4nqLRJlZkUL2TttBsDGBR5pXg0XQafVr1hvW/XXdXTEOowvLdNFB5XarW8IwsAHEGtYDxlDodehWqj4SnHjV5VxfglPvdNRN7ULme6PMkHnVNptyujxQAckrgtpqkFwwLa1K9nOWQKBp9WLSa5NN/DmcIupvoz2kda0mW+Z+1ZDoJbUi3hPzGchl4VeyS7tIjAGdarc3v3TQbaXbV/4WE3j4MOF+/nurGPQU/DICR/tQ2SHhGopGpwSofVifV5PCmmycOd0Sp3/HZOh0sR7OQ64I8FnENtIznzzNiEjfSxIX1ghUAZRCPk/zRNBh1w19/8YgyHX5I6Zry31h2FHewopr2mCUXaRHw1LTYIRFgXLKw7d8nAnIL78DSv1R4TQRavo3o3jNQa120krHEKAw/UqqN7dFtCGFcrJ2F81JyZ2tOsZ2y3jVfZVejneiBLxByAqmQ59o5GzVNqLaBtUcBC28CrJrz3XFSV1i0zPbALEZjSrGB+ZwoVW5VxeDQuCJqHWNRpp6+nxNYZUW+gO/YIxAoSaaC6Mx1FnIz3rCTy901Qm1cspXtkjAfYgyvgPLDbkh/Wqnc/cItWhk1kOPs79ZiD3dYpN/91nYSbVOljKbWJ151DayG4dYzeBRwxIyP/4x6XjRFtLX8xiNOOwOelPbBPRhoHPzds5Mecll3paSfovkgAnlcvp22gH9bIU+jjfjSMU1vQbqX9rITchIEXrSO/JIhGHASsYWxzy4Nc0OhnPfaKlx+XaOO1qdYcn0qSKOBvpYxEXYYoZn1j2E+dFahnfjIfFw9E/O+l/kNRAs7UL2R+cI7UmtevpntxX8EZwi/l+7JOxR2X5qzkbkgag9qUaHW/9E3WHFYuoTynzULcB6kiPPZOQf41irj18jDLQdrEqKfv902EzFEpJPyzzZGPmOlnf2VI1oAOtP29qrIIwFhFrGd/c0iUWpAqIvugisfeg2+jLXRKnMQOdaIyvjDLBdxX62LuNIwGGABqojmzSxUTE69nOHWUzNJeeSek+eYIhdgWqCLttUjQW9QssL72yAZcEz1lfKzR3gSVgqviv2SMRFtVr2Y4owuEz9yo5rszSsVbFmm2oG8RXtgKlOjjveWJBAyWbiC+8QzX2BNut7xzD8BNVK75If+FUhIflSxlvPePBdfRL6Z8dJ9XFlT/IfiyTsWZ3PSscr1ICUYLwjg1LydIhF4eKiSo4UdQGwO5sDrmWZPeWeRvNXAmmlPbwLl3fyAelozSPHTstFyWzNX/t6llyZKRH7Hp7en2HZaPhS0z6CVIUE+DKLOpI5qGiQf8Z6lkHd1QXKbxo6rkHUFJgLykauUfU5lEe3L9ZhsWW4I69mg3gYhXSD0/9bhiXBaMlviyrvGfFQsXPTApJwwXS4EotKv+1AjVQgIv9KqnyFAKh+7wrOAYwUvFO+froJgHzgX7tiS4wI6czoN75uglHxddgjk3PuRd1JlEerStslsWzhV6qDeswNGRjlG6MC7x29FNVXgzq2DO1YwBanEupEqRyAWlPfA5Wk9SzUVscWyk3AcJgPhlrGIawE8HPjP+JlnT21mi72UlYh3QHwC5N3ogmBbch7jzb3CclozQ/3EpNZxWFpx1Ke2p8xyQD9V5N3PlHQUdFGtnujDPBd7Q/7Tt/EzblMg0oua98d4E3hDqJfq0zVMYAGpievLO1gtXaeRos5efAUwrL7b9tAzAjBWptjh0D9BdVejwuDbJgB1XTdiA6UdMDNFQ6ibuNo3FD9avYSxyTgEbAatmPvaYVxoW6bahbJHN3BiWrbY+t8jX39Xo4XkgSUWYgKmkeCNMQZjR/S0jvxMRhl0V6qR8/k7UCIUtYPijG9VIAT8hOTSABFxGIzI0rN0eVZxCeDUzZNwHW5BoIDv3jILZ1D2177hMEJzJZPgls3OexZ3Er2V+sJ4BnRep4T80i4RPke5leXZYg0eOtzypP7TJwp3FrmMsss5HGlDrpv/gicQNFm0jLXPO2JdcP+ByvPDK1J0VbqcuMIjBWRF/5Hr3DZUbBy+lPHKGDENe7/oiO3NIBV1drbarJMoDmIS9taqknYddUechun0CUtVQBrvz/aHe0E9HvqSoZhsDygL88qylilMPRisyNviEkooKF66iP7XPh5mUbmfrptjK25H6J313zgaNUOp/dOxVQsfbwKKne+QPhx8FrCO7tQrRkhNv5qjnB0dZ0OW8ZW7KyQcIky91snJPRZ4VOyA79tmFmcel4LwwDtOOiHb/9fMyz9Cd1y6ib/XLhNjDLWO88JiHHZR7ZTsxy8TAn2Qw+zvmzEMfVi13+bQNwUsVaic7c4tGjRavZq11jJzUyPahYb3gjcccx79j7TNcx9uVK2F5+E6VjcerZrhlwYmUnvmupLs8TYFMgWJ2vKBeUxkD/TApJwwXSkEsNKu9B8yExQf9oeohHRcPVbow7zJcVY9CuCMroFgGTkM4NbUtwAiKW8K8trPmnIaaki6kOLANRZpTOrEtugqDGdb+vmdtRcLDDtWsJfl1X8ReVq9n6HWPhUiR66R49ktVWBDluCEvigmFWdLodiw8iALNmGthebaMhYoSaaC6Mx1BnUh3bCAzMsvQmxas9Dp2ysfZUOzkr/VIwF6GO2d59FiDh48xfDs/ps2EHNC8JbmmCEQfwGpluuMagM4Vv6a+tcodRYZ08bQucY3ETsA6dC0lCEFb2i7laCSBVZpDP/Y8YsEMVx1oPrNr8tgRzIT8Jymh2ESMw3kzqraZFsxWufRuPoRdEcSB6jQrJB6UnsC7tvinnRDMwSm2KiZPk4/F5/W1LZIZ2hrVaOM+9k+XSgagpnpgS0WaEfokeTIMho1QKO2mqREAQZ9ArmU4tUtUmxTv8zsyDETdk2t2q3oIRAiSd/r0KMsIxVlS/KC/58hGW8RrZPknzIKbR6nhOSJIQpzONTj19DCOhY4Rr6Vv8QxBXhYrpPshioNf0ap0qvIbgFUIN/i9uneCxwwDPKW/MwzA3pIpIi80i0MZ0KyxKWTeDpRIN6Ko//RekhNEq/CqZsgXDAMr4/sinJWfQz42POKBD4APqro16DIYkc9TeLKu8ElDyMT5JK4j3kfLBj4kvO4EU1bBk+jkvTTOBFrW7eYs5ZjLG1V4rj/0CoZfUHikpegEGNlZlCnnLLCP19zGL6U/swoCyZWv5v62SVEYUqo85bwQw0HflH20tnefwZwU/GC6M8rDiJHuNTHySUMIlLTs4e2N2oaIk67lfHNfFprbODD8c0pDW4c7rbniyYKdSHAss2G3jMHOF6/nvqSMBd1DK6R+sgnDD5WtNzgwTEfGjWct+bv2CMNYVPwl/eYIRB/Aaqa49IhEHMNr538zjY0X3LFi5/vxytQLGuEqbrSYVksRO/UoIR8ED0J5JCyjhQ/UjP0/9bniGRUPB22yKOcKVE2HerA7I5hQHkZ7MC29FcgQglP6tK67wtcRGn6kqGabBIuFODEvMR9TSRE8sjbo1l5JlcXmdr2hmNSYQnk09H8HFMkTq2f8I9mS1QCtv+dtRcABX5R+Jz5xH8daFO/zOfOLUZsR/6G6N06GmwUlseRpTYzHWtdvpKw1DwXYULsie7IZgMoXbWB8Ik3B30/3ePbhMs1BjhBuZ360DcSaAypgOyGNRp3QLmZ55UmFQE9kP/r/Zs2EHcWuJrg1T8FLEiy3/LNaA51Xq/J/cspNhcxzsrI5o4jUGVYsIXrlGtOaFX/kePbfgBlWemD68lfZx8lt+qM6tdyF35MpZ3k1ChBdVejwuzbJwY+BfeG86VQfwFBWKLAosYkBXoe+oT+2TUEbAT4s8Xvbxg5B++NxuEddDUoF+CcooR9CCIK+5K+g21dYhL60+OdbkR2Efi60bQHVkdsEurf9YR9LzRt84ixlHIDMhr82K/YeUMvSYSh0ooZZiBZGrbGopIlSCUcr9Cjk2QGOAz5mqyaeAEodJ+yk5SYdhUoAfuTrJB0VHUc88zolnFFfQDvoaXuYB5GZp3ytL6Zblp2BubS4YpiUyADsc+3jzlOJQCsgPuAB0tfC+zGjquQdQUmBfKRqZR9TmUR7cv1mGtZbg7r2aDeBiFdIPT/1uGLcFoyW+LKu8Z8VCxc8sDVkg9PeBngz//mBTJbBk7r1LXBZEU9HvqSoZhsDyoL88rD6WEnUhemysT+RycyJ1jz2r6UNE8gFaHBuowiTSQO6pqkn3EeJRT39cDyG0YOKxD1haaGchEsFIzA2oM7VjcFu8S6nmVXZgqAvoPldWhXIEjix73NYko7QaWPo+IbTlNl9omsm3gVKmGe88aGhnkGKAD7h6+FdRUjDu3D+5ZwRWkE+tHqhmBWVDeApan9i3VVcQLyor7jdBU8FOyatptqUjZJ7N+40WggUQ3qyLHAgDxCJB2owqCbMl0jDf2CsppzAz0E5JawmBoxFGf254yygH8VIx3+2vKBfkx2D/7P64p2MDBy94aq4x51RhQI98D8gmBdbADr1L2OJVErC6zfs4VvIVQZmaHUtwAlKX0L8NXxh3JTMFzmw6HWcU0rQfrcuI84WScPrabB/VRXSDcAvMKknShCKhuy2KONfQIyGvODvY9kFjMYmrGU53ZnDDIL/5WinX5acgH+zPaPdU9rDfbBvs1lUDchg6Pax555TjpW5sKyxWhBPE/ww7OEJlgsGbrMvpghSFR/kvO0uJY1SCUbs8ywlHQVPBPsiLaVZR0gD/DL8ZJoOwRgj8mJqoB0UHIA7d/vhmlBYhP9yqDMbkYgS/nNr9kFMVx1oPrJr89iTj1c5trLnRdDcQ/3z/qOZUBsQLvAx4tuPFVIT7qGuoh0OXkSudbnxTIIa0mwyPbRLA5tFauO2vNDeGlvWa2c65YjHntc9pj4j2E5b0ys3uDFOUlmQ7fz06dYFg5oDvid5JArGn0Woo3sxH8WZ1qtm+OQaRpsGsbygLI2ag9qWabW9NY2WHheuMHi0CsHKFGhmbzGM0JuPtawlc3ZOBdxRvaE9tx2VGxx7cPv1C0Fd0eoj6uPGVgSY4G69rqJbxkwGvKbool7AzwT7Jyk/2Rcdky/gvLQNWMdNJXesbnGaEM7Qu/BtddzQCNF79ev2m5HIF/r2aDeBiJdJfT81uGaflR0D+DV/tQtBSMT5Ia4jHkaLB34gav0HzITFBj2laiGexMtEPTU9ZxzTGgW9sX9h29QK1HyyNukACMpaQ/g1LDSYEw/S+fAro1jGzYR5Y2mn35FN0bqpd6jBFVINwC8wqKdMUM1BPPAo8VvUi9G6tm8nmVXZgqCvp7vaXtZLhq2xqWSIw80He6FsYprBzgL9sG+zWVUNyWCo9WIiD9SLh+lwauQdFR1HPfM7JVwSjIWqcy/mDFJRXGctfS6im8JIgX9j/vWdF0uUfHOq9B4SjldtYe3jnhmQ2GaltqujygbeBLz0OiGYEFzEenL8sEwViEeucWzl0QjR3q0o5Wg5X5UdFqwiv/UKi9gTbSD/NciCD4T97bysxN4ElZHspa42jcDP1y3grHfIAh7BqPI6ds/GCcVlpKT80Nja2Re4or9wz4bMlC/gqzPJBxtAqSX59k5B2YCvPmB8EMWBW5AtJe6kD4cfBa4mKHVPg1nW/6A6NJpGGtUw+eVpGQlHSJLpp/80zwdZULsh+7NZgMoTb2K8okhCnsik+OYyc85DXxL9pnskjADY1jvwcjPNgA+Ve2M5dQxDhMh1eWoqtI2WGdFpZ7+1C9RZVLv38TXPF51DbSM588zYlM5xMSa+ss8UmJf/5n90yFMclW2iu6EfhVjWOmB6t8WcRUjsK+JotA3VnRQt4u22DhNIUuuh6jTOx95CbqE7rNdMANMT/uO8dwzUHBCvZjigmEpegaqifqULxlsRrWbjvNZeSRiUrHY99ciDDwYgpnpgTcWdUu8kebefAF0Rvrim7VeFkp+W72BtsM3B2wY8b/ugSgOZ0b+la3QKBF7Gt/90JMxLhdnQfKX49Q3HDZYqsH11yMbKFa1ibzPNA52M92818vYewt+EqKY+sA9VmZNssH+yDsKcVC03P7cNhJWJ9jy6aabNhB3T/CL/dc9UWVV4Znp0GgJfV64hviOencdNJeQhffGeBpzQvHSy940THNEvoKi2zcMLVO7kevUV2EJd6ijlefLchl2WfKZttItE2UR5rHg23QafVr1ifO4VzxXRUS/wuvaM1BoQLeC9IwoFT9HroS+0CILZxW3lJK2QjdwYl7ikPfEPRZm2lZo/4EvHmtH5N72yD8IYFG/toC4UkQCekb4kPPVMVJsV6SL6dV/CG1c/oDinCgHZU/Ts4e+MCJbYxixl/zTNwo2UK6O9MtmFWBR9IX5iTwRNHbn+JLKiigKfRKhn+3AMRN1DKCD8NM2SHZdoNCp1CweViTC+PDvmzYXMkK4mrLIOQV4SK+YptEgG3AD/L39x3p3HzHFicrszSoZZR7/pP3EPwNvAYyS7cMxES1Zv5DsmldgGzKg6ozq2SZWcR+6neTcJRUhW6mH+5J0DHJN9ZX7pRNkGEhO+5bw0yJQd1f4kv7JMkFxSbbGvvwoXH5HrY6T81ljJG5UtZa+ljERdhi/hazWIAwmVqCbtMIyDDVWsv+dtxcQAnpW+Ib+1X8BbFm/iaHPOgNmTbrU+dNpHmxVwb3QgywvW3VZq9bk0HIbflCihuSfLxYoSbWevMA7Qm4+1rCVy8UwDn1G+tD+3DxWW0OvgPeGKgl6FL2J/ZU2EhNz0vjr4dcnDDJBuYv6mCIZaQGui+7HOl52QrOC+ccuZV1w/orKqZJpSzZZq9L71zwJIU6qkqLcNhV5HLmQ7cpadlAgrKXb9d0gEzBPs5HykTgOIVyuh+vVdB95SrqQ/r9ddwQETKmN9ZIXAG9evRQRNTJBTE+wgb7cLBgpV6efmPNYcmV4UqyfssYiFmRZopSswi4RcEe6jfXZNQZ7Ufa2kbVUBR9oR/ib4pAsHXVTpYXsxCxGdUe1ka3JOVV1UtP90LkrKBRmQfKe8dtyG3ddoITlny8WJh6bg7zkOgx+N8q818LDNQY4Qbmd+sYwH39L4YDrhjUHbF/tiOHUNloBMtvy96rOMlhwT/CW5sszHWob4Z6mwSkTcV+9xbXDensaM8WLmvPNNhc6EL6cuNc9DXNM8cbD2zVUelSogaLNV3gVJOSjj66YMxh0H6WQ88UkBHMfsorpynQIakynwvK3Q2ASSln7jfaSN1BvV6qQ9M81DWYGpYfx0G0YaEzs2qK7VXkka0ip2OXeP193VKWUrMgyX29M6Ir8yHwbek23uNGtakhIfUO0gfPxMxNqW6LOu/okRGtM/M6v+ghEIBaU55mjKC9ZOBqGnvWfFh1zQamS9Z8QDWFdsc31x3UWcjOTx5LX3nlOOkCznP7GPRJSQKCI8vYjGmp9qY+rjxknWnHC8ujrzyccQl++tvbLdEtXA6XPtY87TycP8Mvxkmk7AGOGxsa5xmhGO17n36mUfU5lEe3L9ZhpWW4N69mg3gYhXSD0/dbhinBaMlviyrvGfFYsXPXApJwwXS4EotKt+1AkVXkG+YfgwjoRcVOsn/7CY1s9bqfI+dU7GSlUpoyfsFU3YmVJ4pmy2jkJe1ax0erOM19oS6ab4Mg5BzVbv/eBoxtEC3VG+Jz50jAWYRamg/TNO0ZqSaiRrd4sEGwaxeaCpzYjCGdc8p/2nyEXe1TsieDbZg5tX7+I+Ik6F254k9KC0IozBzhFt4O/1DkbflmywfnJMEh/FLuZ+8xiHhM2wLfy5dIhHT4WsZH2mCIZaQG3lvXLPBFmDbqb+s96WhY/2o2E6NY9ADZYupPq0nENIVe6lPuIMh1qVL3V7dRTPVADrK/b7dY3VmRWv522xSQAdR+uh6jJNR48SKaJ/7IfMB9BCqyQ98YzUGtauYKxxTVBaEexyPDbOVxhXK/W1rJecyR+U6OMst41X3pZstH7wDlfb0zm3t3ZfB50Ufrim7UXBg9oVviX4Nk7F3ZVtMzoz38Sak3+l+zPLFkiW9j30L4wagxjS/KZ/p8zWGVdrZXkkWQfJEX2hPiLb0BcF4Gy24beMhZ0V/TKves3AzFPoI+/1TYBcljtiOjZKVoSPMf5pOPPbFhdWLOasJR0A2lNoIvjxgsSdUSxufTQLl8XI5XescaOegBzXL6G/dIBBW9ou5WgkgVWaQz92OyMGyJSCujonvrIPhd+XqaR+d9uWyNrrof623QfeUi5juP2WmNXRQqvl/rXdhZtXbXW5cQkQXJJsIb32ipce1qtl9anXzdwYl7ikPfEPRZmWbGUoIEgEWICoYq03zkIeU6jtoSxREQablb4m/iQKx04UrSP5MgpAyJJ/pbkzyEachSW2oT3LCsIIlq3k/6fNA16XeyO558kB21N9Ivz23URdTvWsIPNxz5MOHO4if3dPA8xW6mOv84jDD5BvpntlSsOVifY/veqyDcVf1Oi3+XXIx1oAaOapscpDW0NqIa10jN1GHDYkZ61gCVebRK2lrqMcypAEv3KoNw3AGFZ68+g7l52UDSlupL22T5Wf1nyqPPDOUMtHbSH5N8gCHhquYPzu2NxBVBjv5G6iA1SfB/oxLPxbUNtQ66J6tEpLGBbi56F8QpMJm4L99X3hmNdPhqywbmMJE8+AOTc8J1vRGYQ6bTf8lNUWzZQ6Me7031eOlLh2KzPbEszCvLW/Yx4WHAKhb6AvipoJi4at47g0zMWd0Wlju+dfEBAW/SJ88wmQm433/vX0MV7FnBX9pT6wTNaMUWvwf6GMh18WKSfqd0tDwU2nLfl/pssEXVepNGy8SJRZVLhnqb2IAtmXriI7I56YRs12cSC/oI1E28QrJPhliYEYFX/jueIMh1mWbrZottYd1AjrK+J55g7BTBe8onj2DZBblHowsDbdB1uTKaR/7ITZB9BCrmX7MY5Hj9QvZXw2TIEP06nyPrdKVxnWrbanb1fYCR+U6fY8dcgFmZZutHjx2EvY1C90LTgLho1crvylLVDEEp/S7zS+N8rUmxTvYChyTYLLgi/mumcHRRwSM/1mbIoLltmUbbW/tAmWGJUoI2hxikXJh6chO+JIQd7O5PnmMqKLwp9ErWY9tEzE38Mtojrzi0dahSlmfubYAcrf5Lg6/jQKxZ1db+R5so5HX8D+6T9gCEaNhf+vtaTeDpRJN6Qhv6AYlBTWbia7JYiCWJOsYLxinJWf1mllPbfUkMZOY2uiKCCCVR0D+PV5IF4TGAd6sDsjmVAbhnhz/n0HzITFB/2h6iDdFw9VujCvMJwTC0En8S80TUMZVSsm4K6X3kmMBmIl/zXOF9iSrOC/8QlX3JKrd722Cgdekz2tpK+U0QLO1K9gOXfMVJ5WKKb5NM6AiJBsNTo1S4ddhrF9pO4Ki4ILBiGnvWfPhllReyJ5M0rC3wevIz4iSENOiHS+YOE3zUWcV72hPfXeDBjRaWA5ohiPHZVudzgxmINHiqQ4+zvmzEMfVi13+HQOQRgReGM8sMxUjRCsorwgil5HjXVi47igjATZRCrnfTScQV1Ab6E7d0qVGVZu5jrzkU9Uirosdnr3HBMMmiRyrSdbhVoS6qHqoR2OnlNu4fpslJpWwRdspbwkj4ZfFGthuKObUNtQ66J6tEpLGBbi56F8QpMJm4L99X3hmVdPhqywbiML0srE+rStslsWzhV6qLeswZGRjlG6MC7x29GNVXjzq2DO1YwBanEuZEqRiAWlPfA5Wk9SzYVscKy4n5ac0m8jeDRJxZhUbrPposaDDoi2/XXwMsiQmxat4S/2j1WeU2lwffPIQtrRL7QqcEqH1Y/2fnhqsg2GWtTtN/h0CMFLECvm6bpLRdgRfyB8MMoclM+2JCC8sw/UnBfrdL52HEEblStyKLhKlRpU6yGottFMxkj5KOIosw9GnQT8oz5kTgJZB+1h+vROgkyCYaN97NRfxNdCrSM9Mt2GH5B+IL+jDUEc0rigeqUPhNkULaSn71XN2FmSKfUstc+GzJRotHixCQbJkynirTPOUl9S7n1hqBESkhmDqPQ/9R9SDphkt+jjX0Sa1yyka+Gaz1rSZb8h7lkKx1kWbuEspNwCnNdrZXk2xYLZnewnr6TDkB+ZoK9hZSfdgM6HvSUr4N1BCEZ7IK9+25Ke0y9kOjbIw4fPN61vqjvIwpgT7aW99QyUWdPpIim1iAfYA20jLXVO2VTMcPEnvPHeCJ6X6qV8JpxDW9F/4jnwSocaE7pmuSaQnsVd6eriebLch9+H6aQ85E/CWRb5oDn0T9Nb0iskbq3E2cYVk77g/rdIwQ/W6zYsfspBG1D4oD7lCoTbEbik4XzWH53KlS1lrLXNhlzUaTdrMAvGyZRp9793nwdfUf69Zu5VA8PdQz6j8ucfQR9RLWF4tV9XHkKrJHu0yQYZ1TS9pT1fmgackigmebaDQ9/RaS+4tAoBmFKvYLy2ndOODfB94LFyDcHWV6ile3cOQJ4WqTDpYQwDXRRroirmWAZFyDV0ev46ScbfVu9mvzcMxUuG+Or7sdoEnVeqMn9xyh7GiSXiIvigjEcNlH/mvmbOQ0hR62J74g/VFlJrIbm208zBTmwo5ei2XIwYla2me+dbBJuH7KK4c10AnJM9Y3vsVtkV1BF+4r5xDNQflz4l/3NMwwxBoGH/NYhGSlUrImBtkJkJGNV4ov31T8Rdkv60e3PJV9ySq2M8Y01GjVD+v2avlNEC3VG+IHz3iwbelq0zPHELRVtRv6V+Zw9HWca2eeYsjZqHmxc/Nbf0TdYZVS4lejRIUJhTfSa7sY7BTZ20v6ThMs1GzhRo4Pr3TUTYwyigPGGKgloUe2V/ZUhEhc91/LgpJsVEWZe8Iv62SJRaE6vmqqCPBtnWbmNtc00Ngc40sSH+tZ4E3hU/5/50jRMdFH/gO3afhZ0HKjV5dtEdxU5objb9dA9VnxQvZPlkSUPLR+uh6jXJ01vSLOH6PZHeBZKCrmH/t0kFT9TtpKx2CkEP1Crm/fAIg56FaqbgLYQeGpmQuKZst41DX9RotH4zmELZ06j3uDCcks5ALn3gLV2AwtyTKuGxNU8HXVbtILlxDtEOAqKlf/OMBNrX9r30KAlOVtjS7mT9J87HjZQopjj0CIbKF27mPDNdQ5zJcf1mYiKOgx8EqWR9tZ4AnlNtcHrzidIcl2jmancMVoFO8XjpP/VNhF+FqSX95ghFG1TpI2mzC0bcF78gfDOKjhTGcPEgfXHL1J3UrCH7JYlBGQBq4PsiDMdY0m9kPGWFnIeM+SmnuTMcgJ4Wr/Y8N4+QXVXo8LryycZc0SwkLqiXDARTUS/wvHcdhE/ULeZ+sAkFTEGko3xxCEZKUKniJPzWHJleF/imeaWJBd3UaTR4c4yCyZSupfizCgMOQK7+JfwXhBKbEOr0uHCNgZsU7/M5c4oCCwIipzonC4UcF7T/YP3JyUOblzykPHWIBRvEb+A+J8yCmlK9IPz3T0LdDGT557QwnsDOF+/k+3dKB5+QqTB9shiAWoUr5nl2iwdBXPZ+aT+0ycKdxrwnvzcdhN5WOGepsAtEngD/sW3xyJmFjPDgY7YzTYWf0S2nfbFc1ZaA4uO54gtAGJSrNXtylN9A3erpJf7mCUedVHykPORPBNkTLWH+549GTAJs5D1uxNyEkJFqYe44SMee1Oh2rHNLwU/Va2F+9YiGHAVrpWZuEM3bWQbrZay3jkSMlG4gvjEIBsoAOTcw8h8HXBRrraapBcTA29K+JO2wDoAa1m/zO7PfxJqTf6Z7MhpFGxelvLQvyE4FmtM8oH40HIRZRGnhOTPLwxvHqeZ9cU5TDh6kcSW1tgiBHFXupS/2T0TYV/hj/DSKgFwU+2I4dQ2WgI71bfy48grDH1Eo9/h2T8VIAGgkeKCOAtgXvyd/cMuNho+l5OY8tYxHHEe/a+0lDwDZUSztOPcNxtjXaWQoIAUUgAntqWN55glH2RX8pv53ygIdVapjPuQdDl9W6eb/L9WfBMEWbqb65IiGH5G+IL5yWENdkinyPfHbQ9hQLbag71EfmgqT6qdssE1HmBdpNHixCQbdQKgm/jdcklcTPrwkrNDRANvAreC894sUnpP8YX10joKZAipnOjSaQFqX5bghLgqL1tqWaHW/tAmWHteuoTlnyANeh6giPKJOAt0I8f1hIiKOgx8EqKY+pIwE2NBqJW/zzFIblWkmKnbLQ5WJ9+36eXNJ1YyYLmM+8w5A38BtZfjzGgfel6rjOfHPjYHONLEjv7RM5CWqazS6cM0H3VIsIjxhH4VY1jpgerVQ3QYI+S+k+PMch51H7qZ8pEtEmpaosL81jEAMgmMlPW4XXVXUEW3hrjaPx0/U7qZ5NhhM3Bf7sj/2ilcaBWhm4S3EHZmZU622MDZKV9xWbuUrNUuX3JKrd7kwigdfEy9toC4UgBEO3awl7bYOgB1X6XM6cAsRmlNroCt1CAGIknf/5W5Jy9XIky6k7DLJxpzEaWSodkzDmQeu4u8yzAHaXqT8ZnAig8KbUCllP7LeB9iDLCU9txiBndTpYinlQAfEDzC8qT+0ydYc0Szl/bdNxJjT+GU6MctEmcNuIbizHp5HXDkkYT/wyFeNkS3l7jFJQNvRP+L99sqVGJMrJui1Vh/CXezop7smDsCMFah2ObDKRJyWqLOqN86CTxjuoz7vhN9Alde+4733T1Qdlz21sXEJA8/UafI6tE+CClcttqZvRBjbG8br5nmmnAefFz2huTANV9ySq3e4sQvAGFNqOXTo1YNDjtLq9Lk1TIdblO1wqPcc0RhRL+B/tk6VzhhzbGTuyU/CGdxttSqnTlVJgDuzaPZLwxsV7qK1c13WDgQgrLbhs8jEnRTuJHr2zcYMxbjtffPMUh3R+2I4dBiFRg2kPHr+JsRDXxSsYa8mAIZaQGtlujHaA1gTKWatdEyYwdwwIyD98d4GnMQrJvsxXEfdUiziqyIFBtjXaHV79tddgN3sbrb5NcgVmdXs4y22D9BbVC1lqSeNgh/SKCR//ZSMB9BWLaL7JIhGHASsJfijCcAdki2jfqULh1nW62O1qNCcnd5G6OW68I4Fnxf+NPxjTpdZU6pi+fIFQ03GPj93uAFRkY5RLGc8tkxFVFS89aj525ELgq7jP3QKBtjTt/8nvV+aDJ2GKaE+dohWGJZqcH32jQbKEq8hPLOdRZyN8ewgMHEL0JvQLme+J54EH5e4Y3wyCUNbBS5lOjbYg4TPZD67eTONh1hGvCI+8w+UX9OrJrkzSwHNEayjPDOM3gUcMCMj+nHeAZ+Vf+T6tU5CGRAvInsiCkdYVDpl+eUFG5cLOapl+PNIRNZW/DCtNphUTId6sDu1zoJdUeyq/70CTIxFQj3wP3KJhx+XLmC+MMvQyUEg8jw0TpcelC2jp+9VzdgZV6x2PzZJBd7VrHR6s4zX3JKrd7kyDMZeUf64Zu/FwwLbUf4k/rCOhN8T/GO5MQxRmpNv4bpkmkhal/f4dCjNiUOYFS3hbDIPQ16VeyO9dcjEH9Xp4i82iEDY3bc/tfQwj5CcFeknfbGuvaIX+GT+sUtGnoUq5P7lSNaDzbR5aqoxm4DMFW8nufLMzhoA/vd7Y94SjYB/ozt0jZ3HTHDjYX1gGJQX0T/hvfZOkxgAbiU58kqVGlZqJmi1VAzEza2r9Wi8SZWY1q8jLbSLRNlTOjA9ZIvT39FtJfps3p0VR4IsM+oh3RcPVeghv3NLwBrT62GvI5vNGwVqpuF8154cCpIo5H2ljFfZVeklazIL19ySq2M8YF8GnoCrv6aoxcTBW5OvNL13ywGOF64gaHPMBJqQbCTrd0nESJZ3vKesCFqFW1Mup/+2HxYX0Xslu7KKgYoX7ie84k3Bzok0uSfwdh7CnlAstDw3HgeeEHhgP3JNxw+QKWZqcIjCQYgnrX5psBgG35XpYz38TJTNgOq0raUalI2SKSZ+cM0dwc52IrIoYAWHXRfu4u43jAfIVKvienNMFRpU76botNCP1A2qq7b7NcwGXRG8pHlkSsOaFGhwvzRek1IQbDC+LNWY1dMS62HuMEzFXESrJmx2CkAawajhOzRLBhwGeKbmLcQY2xvQuKc/ZY+EGYYtZnt0yYaKAC1o7iPPQ9hR6j7kqRfRlBgAL6b+NQ2HH9/tc67gxlXIAT8lf3MOxp0X5Spi/U3PxloXbGCsoVwO3lTro3khWYVYF+gze7GOgQ4epHymMDTeVhDEIKY+pI5BHJEpYT+xS0GPl+jmeXBYh4ZJN635f6bNg99Fr8dEiE1HWNCqt/pzGgtYUO4iOyCO3gXcMSMn++CMBtlELqL/cV9TGBPu8bt3SxUZVm7mOvOFmARI+SonuPNJh92Sr6U759sIHUfsofmnjkEclyhh+n2Q3EEUAb7kfffMxJwVqHW8N8qBHsGtoD7lCwOal2mn5ewX3kkY13ikPeWOB52GLCQ4M0kESgCgJu02j0aNUu0toe4UhYPO0S3gLbRMVJwWaSeocAxAiJJ/oX43TsBZ0iYs7iyZD0ebEzynv/SN1hhWLiJ7soyQmBXp830yCFMOHqR35mE5zQMfFOv0PLdKhh4QqbB0tQxSE5VqZvswTZaAjbc8vTi1CwddhrwnffbNwR/ROGM7sdoHXtYsI21zDViUyfWjZ671zYGf1z/ofnCJB5lQKbG5McsVGwcqpTw3hgzPyK26pPnyj8fZB+lmeWROgRzRuaO58l4TW9BsMLpt1p0WQRivsLw0zJQbEK9mOWMNQl6BrCH8dJtEWZbp4PY83p4amtT4oz92Ttfe0z2lePWL19vTOiK/Mh8GXpWrv+dtxcXAn5G9NLh2SsaOEK5iaHFMAlwCLGE6NJpFGxelvLQtCsrGGoYopfiyytYcV6lj+afJBskHrWD+IknB3syk/mDhMUuFjhGudDr2j1WeUmzjPbSbEhKXKjc4dAwFx8nkOD25c8nWH1Y8Jf7y3YCYEC1mqqCHzZVefy72u0cOFENysjI+M02Fn9Etp32xQMNaFK6gqCSJVZ+Sauf59lCMUp1h6WZ4NQ3TDBQvJ22xiMTZR3qwOrRMBQ+E47Azr5WMBZWSbOG/dM1H3ESsJf1jCkIbAaqh+vGbRNnFZGPmLdRbigqWqycstg/HX1cr9H/wCgbJkOmh+DFNQdyAq7507heCUp6VviT+txxUlBT8ZjuzTtGb03+lfmcPR1nGtHyhLJkPhNjTPKe9Z86GXIRooT32jRCaluxg7zaOkJtM9/819HEPwdqQaKf8NZ2VllJ4Yn+1WIKcVumme2VJBUEc9Xh4fjCYhV9WKSXss04BWVN4bLn0CsWOg/wy9rMelscPtOFk7vPNwB4WbGVuNkkHiFJupTvwSpUeU6mkaLVWDMRd7arkOeUchd+W/KI5NQ/EmRb5pbg23QeaEa7h7q+Wn0EQUa9zLj/JAM/YrmS9sk1FT9Ro5u+wCUZe1Dik5jzVX5jYk/ii/fVPxF2S/jR38kkX2dRo5vwjTUPNUq/toSxREQLd074gP/XNwY2FpmJodYtCXZN/rrCnCYbIlLf4NCkKCsPZxTyl/7bchBzXajB6MtmF3geoIK83T0HOiXH/5nBhHsxcFf2kezZPRIxTaaA9shsSFZR7ZTs2SZaHyeQ4vSq0ysfelOi0bLsPhh/Abaa6NZoEXoNuobngil5HjWXkIP2x3ZSQli6nLjeNExyQLaCroi89JF6ppr2lNST7XeOpZXj0HIecVvykP/cbAhvH7KK7Z42DG5bupW6sFxlBQRHsoztxjMDP165gvTeb0FIQ+KA/8IoXH1UqZ+Y819xYipa4oj9wz4bPBqLjKCDIhBoRqGK/cIyGlhLqeWWtBVeETlRrZD81TwGOgzzr+7DPQpnEv6VrdAsAXZfxLOWpSsnW3ZQt9b01j0bc0Kpw62dJA1sR/bXx4sCBzox3OTXwdw+EGFGvpnx1XgCeU21wejDYgltX6iYqdMtCFpz0fngqtUtFncWv5my0SJRe0Cy3+fAJwtgDauB9NZ6fhIgx4GE6IIvGnNe/5r9liIFdVL/lfbBMhgjHIaboulDfRQ2veqT55ghF2QfpJ3kyGwSdVaqjqaeFRk8XbCMurtafgJQT6jC6NMlBD9Gr5mx3y4MekStjOeULA9iUKbagrtVN2V4WKqc99czEHwYv5es1SkadEfoifXefAh7W7j5l6kXEAJ+UL3S4dkrGjheuIGvgRcDIl+/h63UKBlkF8HyifcwIgltTbWesN5yC3NfuITv3CNOKF+6ibzAIUJtN8CwmcveewM4QbOe69c2FXQMtYn+0mIAexS6k/zZJloVMsLypP7UYhBzQLXf9NE4GH9JpJumxCcMNEW1hLuAdjQ8PpephfXGOQs2XbCA9t8/CyFVt4PwzX4DbE/plKLWU2cEMrbqnfDXP1ZkV7fY8tgjAmRMo86o3C1NdEi7hrb2R39XRVmwwu/aOVBrWr3W/c0lGD9Ro5uwlARcel2tjZO3EH5wKk+t2P3DIl96XaSc5dVvX05H6InmwigMOQKU2afweiFGO0O2lrbALRdrRbSIodIwRmpJrJCtyCEUdhre9tC1NiUQZximnvWfMRB3XafPo+I7TipMsYf5yiFAIC2R44LGwD4BbBDs0tzdOhR9SfvB/oYgDXJY79Cr1y0eD3GKzKbDmyoZZFPwjPfWIlFuQKKUptYgGzReqIb7x3Q2OzWXjIvogjlSdV+okP3aPUxvTqjKoskwEC12ppvj0hZ/Hzivudvr1nIZfh+6kfuRKRdkTb/C4N84CzxBupfo+BNEH0EKupD72jIVflG3mLHEIAU/TqubvtwiCXsVrZTWgEV5YGtC7Nja03AMc1Gy0fjJIAsmS7ze48wvSXlLsfPTpFYIAXJMv9Li338TOEGwgO2NfwdsTP6A5d09VWpflvuRs2QkHmdct5Kw0DwdNlejk6HGIwN6TfrPsIsaDDob3P6TxdN7D3dAuJnx1XgCeUnhjf7CO0h4RqKRqfknHhQmwu6k6dovHTJUsZz5lHYQYkXhjO7HaBZ1SfyL580vcRskl7aF4ox4Jn5VptLz2DQAdQGwiKLcNhEtUaiBos5ZdBUjrK+Jot49BDBLpZ34xTVBbFaol/zbJ0M8Z7qA9bJKMBZXQb6GuMY+FXISuZjo2CkIcUHsyM3cKFxlWq2Rk7cQdnAqVLeKst41DX9RotHt0mEWYAKgm7TFPQ01Tr/i07hSFkp/Ta+cuJANHWEWoo3oxX8Sakmq1OXZaQZnX9v2lPclag1nSqvW99A9HDZdpZL12igHehD2sOGFdxB/INr1gIaQIEB2XYKV7d8rVCtX45LqxCgNfUDvxqv2LRgUP9WtpPPUNwoyVb+R9tEiGGNPst2qgCoRcFT+086AA3kGIpeFmuvQNwR3XP+R+ds0THZIq46iyzEaaVW9nO3URT9QNqqu28uYMRd+Ub2MttclD2UfsYrpynQZdEyswu2zQXVZBGC0jPnadhh+Qfia/sMqBHsGoI323SMYKUGqn9axX3hvZl62i7yWBBd3SrPR7dMkX2cCr4zxzChJeEO079OyWAsBd0esgbiSc1BRFqKE4M0zRmxHqtTqySwGcRSWx5GlNjMda12+krDXMws2X6OWodspDG0ep4LxzCEKczjUsIPLii8KfRKlhPDcPVoxTa+Fv+9iH3FBoZipxi0VGDbCt+X50GIBfUPwnvDXIwUsVame8oxqI2kB/pvw0y9zACTExtDggDkCZkKwhP2Ua05VSbrG49o9HGlZqJbt1BZ7ESTkq4jp3TZWdlCg2P7YP0FpXrLMqOo1H25Qs4v/ulcwBEVTqMLs2jcEP0awk7HfNQ5xQ+KG8cNtE3lQrInWvF57fSpMqp38ljkLMlGl0fzTJAx1R6zQtOIySUZDruOBtFYdSiICl5Hi3z0XahalhOTTOkZrW/6Vrd8mFGFSlvCfui0kHCJeoJn9nyYQcxGoiO7cIxFtEvSa9d09Qm4+2uKD3Yo4F2pTopXskjEYMUW1z7/iLUhXFL2J/ZU2EhNz3fbwqtQ3DC0U/N3x1zgVZVWokOjRGh99XrmNt5h4Qhsxw8Sd+tF4HXhV/5Pq1TkIZEC8ieyGfjtjHJqU9s9EdxEu5PPbzdsmGXJaoNji2SkTZB+vkajfdA5zSLaKurVcfR5KTfuE6t07UGtavdb1xS4CelWnxL7DJAhhFbaSn6FEbiRpTrCZ5tMjX3tW9pj4j2ErZ1C6h/LEOQVxAqn3iqMXEAJ6VviG/tV/AWxZv4mh0isPbkT+m/3ZJwYiVdj/ifczIh5sGLuCsNYhWGZDqZLy2iJMKHq7zdWJJRdudsf4koTHOhY4XaOEoJB0VHJDr4X20isHcEeAlfrGJx5UaZLepOLaNB0yQaKW5swzHyxVrt/yyi1ecESzivDRPzpTMdmAyujDMRY2RLeT7JY4GCFWvpWiyX4HeVOnkKyaYnICJb2skufUNlZjXquLtsUkAHUfr5ao0DsaPEalh/SlE38ZSFP7lfDXOFB2Rvif4owxE3pVsY36mm0zZxWRm4KmQnNlcxv72N3VJBBwXaTR+MkkDWMCoY20zHwKekO5/tOzWAkDdUX00uHZKxo4QrmF89UmRmFdrJX52TpVa1SW+oT5ZA4UInHyhuXLcgx+VOyM4MtmDX1K68+wizsNTjPB/YSGkHk2eUCkifnbPRp1DLKA5tViHHZVudz93SdaBSff+eGq1S0PMlmgmvzLdh5iTbjf8cotEDREqMn80XpmATXEl4//jHg9eBCMk+zDIwhgWP/fouc9AGJerIeizl52AjLko4ii2XIVf16xkLbSIwxoUaHC7sw7ADxdvYe6slp/FEFZvs64xT8EdxKsnvjeNRg/Rbea/8AoDylcrNqfpx43QGUbi9jiwyRfZlCz0eHANV9pV7zBttBwS3ZOu/+e8g1GPnNH+J7/3jpSa0KwlfKBLA53XP6D5dUlECJS07ODvjA5W3FMu5r8k3IZeFXsiPWfNRZhUrjN89kwDGl2xPiSyoozBzhCpJXswT0FMViphL/ENxxqW6PSq5lgHwA61PLq6d5gQmkUkd2ow3QCY1SznOOAclxYSKid8NB6cAE/2sS++tAqC3BZup78lpPbIRf/tefYKhFgXqyHoJYUZxUvsOjBoPs9FHJTt9imh35TIVa1wubRI01vTKHC7rkTfwdBRPuN9t4vUGhavZixxTVBdlXimOzRPg9sUezav/NYdnJvG6GQ89g3GnYYv4WszDgMY06u0rTMMg01b6jl04BWAA1+VqzS/tEsUm9XpY/pxDtGb03+kOKcIAEsGuH20L8lPB4iWb6F/58lCn9FuITvn6TilGm8jOiJMQ1/JZP4koTONEJ5XrrQ+9MhSfOsXMH+0mIcdlHtiObFYhUQc8T/4ardLQp/FraQ4Jg4FHsBoor11icTcV+vx7X0dDYgJNiPhf6Mel40VrqX/NQwD2oD5cTL3H4dfhyo1eXVWXdQJrGviPbRPRg8H7OW8pEFQWBS5oXk3zBNaEG0lrqiW3UOBEuph7jTJRt2XL/W+NhvQV1Ttsj20W0IZlmm2oOgEH5qKnG3lveWJBdzTPaF5MRhE29Mrd7jzC9JZkqv4t/wVgoOO0q90vTVMxt9QLSIodU3B3YIv4etyywZbhSU7tz1BmhBeRqhmeXNMR00C+616dpmMmdKoITyznUxcjPXsLXLxTBC2oX2wauSLBkxHffBzMMyHHtZr5n7l25YAjbI46awmRYQYFO13/bZLwIsU7SR6MsmGToNl4fwzi42HD6XkIL+gjUTYhC5neqWOQ1tR/+H7Ig2G3hO6YLrzl4zHS7kr4Lny3IZYFq81LbQIgUhS66HqNYxH3FAocL+v1cwGUte+5Hs2yReP3+qhbH8IAV4Q7acvsMsDylarNqCu1U3cG9Xp4j62T4aMlG40fjJJF9rTbqQ/cM7SWdNtfvf8FYKDjtMt4b+2TEVOFWwgeSBKw5wR6uT5Zw9GiJS0+He9xAiHmwYupOwzyAdZUKphaHWMk4oX7qJvNo9Bzoh0uPX0MI+EH0Sv56/1zEReVjhkvrFLQZ6R+2Z6NYqWgI63fKqqvY7WHlYtZrhmDcDaQGvkPKCPxZ1Wfyd/ccjNgQ1xYHEuY56FHNVu5D51TpOOwOLjuPcfh1+HKua9tIWexE7sq+Iotc0VnlL/tji2T4EZB+yi+XbJ01zX7CQtPZneBIERrKM/ZI9FW9G+IfkxSQVP1GqjfCUJAgpRqqVg79UOyRrVabY+8JwEGJduJTogTYXY0zolvGNKwh7Vr/y07lDSkhmDvqxtIokUGtZpJ7ixH1cIHy2ka30LAdvU8Lyl7JkCBRtU/I0J59kWGJe7NC5nxUHeEqxgP7MJ0A2dMf1j9CIYUBdXrOG+tx4AHhfqJXw1DFGPnyo3PrUKx5WPd/j7OPVJVhmWfCe/MF2HmoBtZfjz2ZeXVn8m/TLNHMXcNKSj+nbeBZ3SfPS7N40THNOsICixDsAfhyggaLTWDMaIre+2+PaPQB1H6aQ85EhAHUT5oPm2nQDc0u6huP2QGQWXU+/wv7dJFBzXbaR9N5hFXdHrMj42zgOKVirlIOnVWQqKBfgnvfTNB1zW73TtoMICyZLu97jxT0dNWv6/pygUgBKb034gPPRO1w4dKSYodU3AyJHspCtzywBdlPY9NCgKz8XZhi6l+bachNzQbjB8MovB3wesoLuiTMNbyST/Z7K3y8HaxKin/CeeAV+DLWJ9tViC39ao5P9lTYfGj+Q4veqzCoRcV7wkPzddhlpAaiMptUtH2ZEso67gCdrX3LFgZr3yz0BNAqk0PvaPh9kA+XE1sA3BnlF6Zb3yFdnFSTkvZ7szHIffhPyl/jUbAB1H6fC/Nc5CDAJtIz+9lBxGkEKtJfskjofcFmxmPaMMwRsUqeMsJQDE2tapoPWpFFkJGtIqZ32ljERa0y+mOLGb19JTK3e+8t8HX1Ht7absUREHWlLrIbz3n8bdhalhOSBPQltQ/LUbzzVPWca3f2foDdkmYKl8rnlzXIQc0OhiPWfLgN7HqaI/c11C256k/GZwIozBzhFuYXz1ngaeEekwfbSYhxxFK+Zqd4sFQE9kOPs689iEHcWtJD3y3YfY1Xv3aqAJRFmSP7Tt+t6fhI0l66F9cMwUnJf/5vsljAAbQG+gePBMFotdb3V9dtFMwQ/oeqI49U3Vnhevp622SMUcxPmluDbdB59RLDC/79UeAMEWb6B99wyAz9TtpKx2CkEP1WjhfuUJhJsULHU1pFJN3BiXqzY25Y4HnYYop7gxWELbkfonfvMPwE1TLXi06RYRAl0T73ctuQ3FzhVpJ7g1ToVIl+7mvmcPRoiW5bngrYpOhRuUbyTsM8zCn0d7IDv22YrKF+5zejGOQY6Itvxg4TZPhR9QLecv90+VmVEpIy/0ScaexS7mfvMYhcZJdXzqqjGPwVv"
};
