import type { CaseDefinition } from '../src/engine/types';

export const SHORT_13: CaseDefinition = {
  "isShort": true,
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03"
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
  "id": "featherfrank-2028",
  "title": "Please Stop Replying to the Tortoise",
  "clientOrganisation": "Nettlebourne Tortoise Sanctuary",
  "clientSector": "Looking after 64 tortoises, at present asleep",
  "supplierName": "Featherfrank Ltd",
  "proposedService": "The Slow Postbag: a monthly letter to each sponsor from their tortoise",
  "dataHeldSummary": "Names, addresses and letters of 212 sponsors, and the winter weights of 64 tortoises",
  "contractValueSummary": "£2,340 a year",
  "decisionDeadlineSummary": "Friday 14 January 2028, 17:00",
  "briefLeadText": "Our tortoises spend the winter asleep in eleven second-hand fridges, and sponsors pay for the electricity. Since December, The Slow Postbag has sent each of them a letter from their tortoise, on trial. They adore it, and they write back at length. A Mr Stagg is playing chess with one. Then on 3 January it telephoned Ida, our Winter Warden, and told her to wake Agatha at once. Ida did, and Agatha was perfectly well. She is about seventy, she is in Ida’s kitchen, and she is not speaking to anybody. May I still sign?",
  "managerName": "Prudence Inchbold",
  "managerRole": "Head of the Sanctuary",
  "places": [
    {
      "id": "place-01",
      "name": "Nettlebourne",
      "kindLabel": "SANCTUARY · 64 TORTOISES",
      "city": "Nettlebourne",
      "summary": "A walled garden and a brick apple store. Eleven fridges hum in it, and it smells of apples and cardboard.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Featherfrank",
      "kindLabel": "SUPPLIER · 41 ANIMAL HOMES",
      "city": "Hay-on-Wye",
      "summary": "Two rooms over a bookshop. One of them is full of hospital romances.",
      "tileAccent": "ultraviolet"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "SHEET-01",
      "title": "About The Slow Postbag",
      "subtitle": "Your questions, answered by Featherfrank",
      "categoryLabel": "SUPPLIER ANSWERS",
      "date": "15 November 2027",
      "author": "Belinda Drabblethorpe",
      "respondentOrg": "Featherfrank Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "SHEET-01 · Signed",
        "text": "Belinda Drabblethorpe, Office Manager, 15 November 2027. The Slow Postbag was made for a donkey home in 2023. It now writes for 41 homes. Yours is the first that keeps its animals in a fridge."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "The letters",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "SHEET-01 · Q1 Question",
            "text": "What do the sponsors get?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "SHEET-01 · Q1 Answer",
            "text": "A letter a month"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "SHEET-01 · Q1 Comment",
            "text": "It comes from the animal. Fabian Lovage writes them all, in pencil first. He starts on the winter ones in August, so as not to hurry a tortoise."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "Weights",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "SHEET-01 · Q2 Question",
            "text": "How does a keeper add a weight?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "SHEET-01 · Q2 Answer",
            "text": "In one line"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "SHEET-01 · Q2 Comment",
            "text": "Keepers have cold hands, so there is no app and no form. They write it to the animal, in their own words, and it goes into the record. Grams or pounds will do. We do the sum."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "The news",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "SHEET-01 · Q3 Question",
            "text": "Where does the news in a letter come from?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "SHEET-01 · Q3 Answer",
            "text": "Two places"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "SHEET-01 · Q3 Comment",
            "text": "One line comes from the animal’s record, as it is that morning. The rest is Fabian. He writes most of it in the autumn, and he likes to answer what people have told him."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "Alarms",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "SHEET-01 · Q4 Question",
            "text": "What if an animal is suddenly much lighter?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "SHEET-01 · Q4 Answer",
            "text": "We ring you"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "SHEET-01 · Q4 Comment",
            "text": "If a figure is more than a twentieth below the one before it, or below the bedtime weight, the Warden’s telephone rings within a minute. It says what to do. For a tortoise asleep in a fridge, it says to wake it."
          }
        },
        {
          "rowId": "row-05",
          "refCode": "Q5",
          "domain": "Replies",
          "questionPin": {
            "pinId": "d01-r05-q",
            "contextLabel": "SHEET-01 · Q5 Question",
            "text": "Who reads what the sponsors write back?"
          },
          "answerPin": {
            "pinId": "d01-r05-a",
            "contextLabel": "SHEET-01 · Q5 Answer",
            "text": "Two of us"
          },
          "commentaryPin": {
            "pinId": "d01-r05-c",
            "contextLabel": "SHEET-01 · Q5 Comment",
            "text": "Fabian and I read every reply, whether it comes by post or by email. You asked us to, and it is in the contract. If somebody sounds lonely or unwell, I ring you that day."
          }
        },
        {
          "rowId": "row-06",
          "refCode": "Q6",
          "domain": "The record",
          "questionPin": {
            "pinId": "d01-r06-q",
            "contextLabel": "SHEET-01 · Q6 Question",
            "text": "Who can change an animal’s record?"
          },
          "answerPin": {
            "pinId": "d01-r06-a",
            "contextLabel": "SHEET-01 · Q6 Answer",
            "text": "Only your keepers"
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "SHEET-01 · Q6 Comment",
            "text": "Nobody here does it. A record belongs to the people who hold the animal."
          }
        },
        {
          "rowId": "row-07",
          "refCode": "Q7",
          "domain": "Privacy",
          "questionPin": {
            "pinId": "d01-r07-q",
            "contextLabel": "SHEET-01 · Q7 Question",
            "text": "Can one sponsor see another?"
          },
          "answerPin": {
            "pinId": "d01-r07-a",
            "contextLabel": "SHEET-01 · Q7 Answer",
            "text": "No"
          },
          "commentaryPin": {
            "pinId": "d01-r07-c",
            "contextLabel": "SHEET-01 · Q7 Comment",
            "text": "Every letter goes to one person. No sponsor sees the name of anybody else, or what they have told their donkey."
          }
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-02",
      "code": "POST-02",
      "title": "Agatha and Mrs Ollivant",
      "subtitle": "Letters, 1 December to 2 January",
      "categoryLabel": "LETTERS",
      "date": "2 January 2028",
      "author": "Printed by Featherfrank Ltd",
      "messages": [
        {
          "messageId": "m01",
          "from": "Agatha <letters@featherfrank.example>",
          "to": "Brenda Ollivant <brenda@ollivant.example>",
          "sentAt": "1 December 2027, 08:00",
          "subject": "From your tortoise",
          "headerPin": {
            "pinId": "d02-m01-h",
            "contextLabel": "POST-02 · Letter 1 Heading",
            "text": "Agatha <letters@featherfrank.example> to Brenda Ollivant <brenda@ollivant.example>, 1 December 2027, 08:00. Subject: From your tortoise"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m01-p01",
              "contextLabel": "POST-02 · Letter 1, Paragraph 1",
              "text": "Dear Mrs Ollivant, I am Agatha. I am about seventy. Thank you for paying for my dinners, which I have now stopped eating. First there is the wind-down, when they give you nothing but warm baths for three weeks. Then there is the fridge."
            },
            {
              "pinId": "d02-m01-p02",
              "contextLabel": "POST-02 · Letter 1, Paragraph 2",
              "text": "Please do not mind the word. It is a very good fridge. I have a box of shredded paper, and it all smells of apples. Once a day a woman opens the door for two minutes, to change the air, and reads me the shipping forecast. I have never been to sea. I gather that it is mostly rain."
            },
            {
              "pinId": "d02-m01-p03",
              "contextLabel": "POST-02 · Letter 1, Paragraph 3",
              "text": "I cannot take replies, as I am asleep. Yours, slowly, Agatha."
            },
            {
              "pinId": "d02-m01-p04",
              "contextLabel": "POST-02 · Letter 1, Paragraph 4",
              "text": "Written for Agatha by Fabian Lovage, because she is asleep until the end of February."
            }
          ]
        },
        {
          "messageId": "m02",
          "from": "Agatha <agatha.014@post.featherfrank.example>",
          "to": "Brenda Ollivant <brenda@ollivant.example>",
          "sentAt": "20 December 2027, 16:00",
          "subject": "From your tortoise, at Christmas",
          "headerPin": {
            "pinId": "d02-m02-h",
            "contextLabel": "POST-02 · Letter 2 Heading",
            "text": "Agatha <agatha.014@post.featherfrank.example> to Brenda Ollivant <brenda@ollivant.example>, 20 December 2027, 16:00. Subject: From your tortoise, at Christmas"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m02-p01",
              "contextLabel": "POST-02 · Letter 2, Paragraph 1",
              "text": "Dear Mrs Ollivant, a happy Christmas. I am 15 grams lighter than on the night I went to bed. I am told that this is excellent, and that nobody is to give me anything."
            },
            {
              "pinId": "d02-m02-p02",
              "contextLabel": "POST-02 · Letter 2, Paragraph 2",
              "text": "Thank you for the scarf. It is in two greens, and I shall wear it in the spring. They will not let me have it in here, because of the air."
            },
            {
              "pinId": "d02-m02-p03",
              "contextLabel": "POST-02 · Letter 2, Paragraph 3",
              "text": "My first letter was short with you, and I have been sorry about it since. Just press reply. It comes straight to me. Yours, slowly, Agatha."
            },
            {
              "pinId": "d02-m02-p04",
              "contextLabel": "POST-02 · Letter 2, Paragraph 4",
              "text": "Written for Agatha by Fabian Lovage, because she is asleep until the end of February. He and Belinda Drabblethorpe read every reply, and then the Warden reads it out to her at the fridge door."
            }
          ]
        },
        {
          "messageId": "m03",
          "from": "Brenda Ollivant <brenda@ollivant.example>",
          "to": "Agatha <agatha.014@post.featherfrank.example>",
          "sentAt": "28 December 2027, 19:12",
          "subject": "RE: From your tortoise, at Christmas",
          "headerPin": {
            "pinId": "d02-m03-h",
            "contextLabel": "POST-02 · Letter 3 Heading",
            "text": "Brenda Ollivant <brenda@ollivant.example> to Agatha <agatha.014@post.featherfrank.example>, 28 December 2027, 19:12. Subject: RE: From your tortoise, at Christmas"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m03-p01",
              "contextLabel": "POST-02 · Letter 3, Paragraph 1",
              "text": "Dear Agatha, well, this is nice. I did 26 years outside St Swithin’s with my lollipop, seeing them over the road, and I never lost a child or a hat. So I know about standing still. I don’t suppose you get the credit for it either."
            },
            {
              "pinId": "d02-m03-p02",
              "contextLabel": "POST-02 · Letter 3, Paragraph 2",
              "text": "My sister Pauline came for Christmas and brought a trifle for eight. There are two of us and she doesn’t like trifle. I have put on two pounds, and I expect you have too."
            },
            {
              "pinId": "d02-m03-p03",
              "contextLabel": "POST-02 · Letter 3, Paragraph 3",
              "text": "It’s two greens in case one was wrong. Don’t tell Pauline about my hip. Love, Brenda."
            }
          ]
        },
        {
          "messageId": "m04",
          "from": "Agatha <agatha.014@post.featherfrank.example>",
          "to": "Brenda Ollivant <brenda@ollivant.example>",
          "sentAt": "1 January 2028, 08:00",
          "subject": "From your tortoise, in the new year",
          "headerPin": {
            "pinId": "d02-m04-h",
            "contextLabel": "POST-02 · Letter 4 Heading",
            "text": "Agatha <agatha.014@post.featherfrank.example> to Brenda Ollivant <brenda@ollivant.example>, 1 January 2028, 08:00. Subject: From your tortoise, in the new year"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m04-p01",
              "contextLabel": "POST-02 · Letter 4, Paragraph 1",
              "text": "Dear Mrs Ollivant, a happy new year. I am pleased to say that I have put on two pounds, which is good going for somebody who is asleep."
            },
            {
              "pinId": "d02-m04-p02",
              "contextLabel": "POST-02 · Letter 4, Paragraph 2",
              "text": "I have made no resolutions. At my age one has already decided. I expect that the forecast is for fog. I approve of fog. Nobody expects you to hurry in it. Yours, slowly, Agatha."
            },
            {
              "pinId": "d02-m04-p03",
              "contextLabel": "POST-02 · Letter 4, Paragraph 3",
              "text": "Written for Agatha by Fabian Lovage, because she is asleep until the end of February. He and Belinda Drabblethorpe read every reply, and then the Warden reads it out to her at the fridge door."
            }
          ]
        },
        {
          "messageId": "m05",
          "from": "Brenda Ollivant <brenda@ollivant.example>",
          "to": "Agatha <agatha.014@post.featherfrank.example>",
          "sentAt": "2 January 2028, 09:20",
          "subject": "RE: From your tortoise, in the new year",
          "headerPin": {
            "pinId": "d02-m05-h",
            "contextLabel": "POST-02 · Letter 5 Heading",
            "text": "Brenda Ollivant <brenda@ollivant.example> to Agatha <agatha.014@post.featherfrank.example>, 2 January 2028, 09:20. Subject: RE: From your tortoise, in the new year"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m05-p01",
              "contextLabel": "POST-02 · Letter 5, Paragraph 1",
              "text": "So have I! What are they giving you?"
            },
            {
              "pinId": "d02-m05-p02",
              "contextLabel": "POST-02 · Letter 5, Paragraph 2",
              "text": "Don’t you let them put you on a diet. January’s when they get you. Love, Brenda."
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-03",
      "code": "WEIGHTS-03",
      "title": "Winter Weights, Fridge 3",
      "subtitle": "What each record said on four days",
      "categoryLabel": "WEIGHT SHEET",
      "date": "3 January 2028",
      "author": "Printed from The Slow Postbag",
      "headerNotePin": {
        "pinId": "d03-head",
        "contextLabel": "WEIGHTS-03 · Heading",
        "text": "Bedtime weight is what they weighed on going into the fridge, on Monday 15 November 2027. New scales have been in use since 27 December. The vet’s rule: wake a tortoise that has lost a twentieth of its bedtime weight."
      },
      "columns": [
        "Tortoise",
        "Bedtime weight",
        "27 December",
        "1 January",
        "3 January"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d03-w01-c1",
              "contextLabel": "WEIGHTS-03 · Row 01 Tortoise",
              "text": "009 Boadicea"
            },
            {
              "pinId": "d03-w01-c2",
              "contextLabel": "WEIGHTS-03 · Row 01 Bedtime weight",
              "text": "1,980 g"
            },
            {
              "pinId": "d03-w01-c3",
              "contextLabel": "WEIGHTS-03 · Row 01 27 December",
              "text": "1,956 g"
            },
            {
              "pinId": "d03-w01-c4",
              "contextLabel": "WEIGHTS-03 · Row 01 1 January",
              "text": "1,956 g"
            },
            {
              "pinId": "d03-w01-c5",
              "contextLabel": "WEIGHTS-03 · Row 01 3 January",
              "text": "1,952 g"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d03-w02-c1",
              "contextLabel": "WEIGHTS-03 · Row 02 Tortoise",
              "text": "014 Agatha"
            },
            {
              "pinId": "d03-w02-c2",
              "contextLabel": "WEIGHTS-03 · Row 02 Bedtime weight",
              "text": "1,420 g"
            },
            {
              "pinId": "d03-w02-c3",
              "contextLabel": "WEIGHTS-03 · Row 02 27 December",
              "text": "1,402 g"
            },
            {
              "pinId": "d03-w02-c4",
              "contextLabel": "WEIGHTS-03 · Row 02 1 January",
              "text": "2,309 g"
            },
            {
              "pinId": "d03-w02-c5",
              "contextLabel": "WEIGHTS-03 · Row 02 3 January",
              "text": "1,399 g"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d03-w03-c1",
              "contextLabel": "WEIGHTS-03 · Row 03 Tortoise",
              "text": "022 Nigel"
            },
            {
              "pinId": "d03-w03-c2",
              "contextLabel": "WEIGHTS-03 · Row 03 Bedtime weight",
              "text": "655 g"
            },
            {
              "pinId": "d03-w03-c3",
              "contextLabel": "WEIGHTS-03 · Row 03 27 December",
              "text": "649 g"
            },
            {
              "pinId": "d03-w03-c4",
              "contextLabel": "WEIGHTS-03 · Row 03 1 January",
              "text": "649 g"
            },
            {
              "pinId": "d03-w03-c5",
              "contextLabel": "WEIGHTS-03 · Row 03 3 January",
              "text": "648 g"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d03-w04-c1",
              "contextLabel": "WEIGHTS-03 · Row 04 Tortoise",
              "text": "023 Also Nigel"
            },
            {
              "pinId": "d03-w04-c2",
              "contextLabel": "WEIGHTS-03 · Row 04 Bedtime weight",
              "text": "662 g"
            },
            {
              "pinId": "d03-w04-c3",
              "contextLabel": "WEIGHTS-03 · Row 04 27 December",
              "text": "656 g"
            },
            {
              "pinId": "d03-w04-c4",
              "contextLabel": "WEIGHTS-03 · Row 04 1 January",
              "text": "656 g"
            },
            {
              "pinId": "d03-w04-c5",
              "contextLabel": "WEIGHTS-03 · Row 04 3 January",
              "text": "655 g"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d03-w05-c1",
              "contextLabel": "WEIGHTS-03 · Row 05 Tortoise",
              "text": "031 Admiral Byng"
            },
            {
              "pinId": "d03-w05-c2",
              "contextLabel": "WEIGHTS-03 · Row 05 Bedtime weight",
              "text": "1,631 g"
            },
            {
              "pinId": "d03-w05-c3",
              "contextLabel": "WEIGHTS-03 · Row 05 27 December",
              "text": "1,610 g"
            },
            {
              "pinId": "d03-w05-c4",
              "contextLabel": "WEIGHTS-03 · Row 05 1 January",
              "text": "1,610 g"
            },
            {
              "pinId": "d03-w05-c5",
              "contextLabel": "WEIGHTS-03 · Row 05 3 January",
              "text": "1,607 g"
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d03-w06-c1",
              "contextLabel": "WEIGHTS-03 · Row 06 Tortoise",
              "text": "040 Pancras"
            },
            {
              "pinId": "d03-w06-c2",
              "contextLabel": "WEIGHTS-03 · Row 06 Bedtime weight",
              "text": "1,104 g"
            },
            {
              "pinId": "d03-w06-c3",
              "contextLabel": "WEIGHTS-03 · Row 06 27 December",
              "text": "1,091 g"
            },
            {
              "pinId": "d03-w06-c4",
              "contextLabel": "WEIGHTS-03 · Row 06 1 January",
              "text": "1,091 g"
            },
            {
              "pinId": "d03-w06-c5",
              "contextLabel": "WEIGHTS-03 · Row 06 3 January",
              "text": "1,089 g"
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d03-w07-c1",
              "contextLabel": "WEIGHTS-03 · Row 07 Tortoise",
              "text": "047 Cardigan"
            },
            {
              "pinId": "d03-w07-c2",
              "contextLabel": "WEIGHTS-03 · Row 07 Bedtime weight",
              "text": "1,318 g"
            },
            {
              "pinId": "d03-w07-c3",
              "contextLabel": "WEIGHTS-03 · Row 07 27 December",
              "text": "1,302 g"
            },
            {
              "pinId": "d03-w07-c4",
              "contextLabel": "WEIGHTS-03 · Row 07 1 January",
              "text": "1,302 g"
            },
            {
              "pinId": "d03-w07-c5",
              "contextLabel": "WEIGHTS-03 · Row 07 3 January",
              "text": "1,299 g"
            }
          ]
        },
        {
          "rowId": "row-08",
          "cells": [
            {
              "pinId": "d03-w08-c1",
              "contextLabel": "WEIGHTS-03 · Row 08 Tortoise",
              "text": "058 Mildred"
            },
            {
              "pinId": "d03-w08-c2",
              "contextLabel": "WEIGHTS-03 · Row 08 Bedtime weight",
              "text": "870 g"
            },
            {
              "pinId": "d03-w08-c3",
              "contextLabel": "WEIGHTS-03 · Row 08 27 December",
              "text": "860 g"
            },
            {
              "pinId": "d03-w08-c4",
              "contextLabel": "WEIGHTS-03 · Row 08 1 January",
              "text": "860 g"
            },
            {
              "pinId": "d03-w08-c5",
              "contextLabel": "WEIGHTS-03 · Row 08 3 January",
              "text": "858 g"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-04",
      "code": "RECORD-04",
      "title": "Postbag Record",
      "subtitle": "014 and 031, 20 December to 3 January",
      "categoryLabel": "SYSTEM LOG",
      "date": "3 January 2028",
      "author": "Featherfrank Ltd",
      "systemName": "The Slow Postbag",
      "sourceHeading": "Address",
      "queryWindowPin": {
        "pinId": "d04-qw",
        "contextLabel": "RECORD-04 · What This Covers",
        "text": "Everything that came in for Agatha and Admiral Byng, and the letters that went out, from Monday 20 December 2027 to Monday 3 January 2028. “Message” means that it was sent to the animal’s own address. “Office” means that somebody at Featherfrank typed it in."
      },
      "entries": [
        {
          "pinId": "d04-e01",
          "contextLabel": "RECORD-04 · Row 01",
          "timestamp": "Mon 20 Dec, 06:41",
          "actor": "Message",
          "sourceIp": "agatha.014",
          "action": "WEIGHT",
          "target": "014 Agatha",
          "outcome": "FILED",
          "detail": "1,405 g."
        },
        {
          "pinId": "d04-e02",
          "contextLabel": "RECORD-04 · Row 02",
          "timestamp": "Mon 20 Dec, 06:42",
          "actor": "Message",
          "sourceIp": "admiral.byng.031",
          "action": "WEIGHT",
          "target": "031 Admiral Byng",
          "outcome": "FILED",
          "detail": "1,613 g."
        },
        {
          "pinId": "d04-e03",
          "contextLabel": "RECORD-04 · Row 03",
          "timestamp": "Mon 20 Dec, 16:00",
          "actor": "Postbag",
          "sourceIp": "All 64",
          "action": "LETTERS OUT",
          "target": "212 sponsors",
          "outcome": "SENT",
          "detail": "Christmas letter. Each one from the animal’s own address."
        },
        {
          "pinId": "d04-e04",
          "contextLabel": "RECORD-04 · Row 04",
          "timestamp": "Mon 27 Dec, 06:38",
          "actor": "Message",
          "sourceIp": "agatha.014",
          "action": "WEIGHT",
          "target": "014 Agatha",
          "outcome": "FILED",
          "detail": "1,402 g."
        },
        {
          "pinId": "d04-e05",
          "contextLabel": "RECORD-04 · Row 05",
          "timestamp": "Mon 27 Dec, 06:39",
          "actor": "Message",
          "sourceIp": "admiral.byng.031",
          "action": "WEIGHT",
          "target": "031 Admiral Byng",
          "outcome": "FILED",
          "detail": "1,610 g."
        },
        {
          "pinId": "d04-e06",
          "contextLabel": "RECORD-04 · Row 06",
          "timestamp": "Tue 28 Dec, 19:12",
          "actor": "Message",
          "sourceIp": "agatha.014",
          "action": "WEIGHT",
          "target": "014 Agatha",
          "outcome": "FILED",
          "detail": "Up 2 lb, which is 907 g. New weight 2,309 g."
        },
        {
          "pinId": "d04-e07",
          "contextLabel": "RECORD-04 · Row 07",
          "timestamp": "Wed 29 Dec, 21:30",
          "actor": "Message",
          "sourceIp": "admiral.byng.031",
          "action": "LETTER",
          "target": "031 Admiral Byng",
          "outcome": "KEPT",
          "detail": "“Knight to f3, in case my card went astray.” No weight found."
        },
        {
          "pinId": "d04-e08",
          "contextLabel": "RECORD-04 · Row 08",
          "timestamp": "Thu 30 Dec, 10:05",
          "actor": "Message",
          "sourceIp": "admiral.byng.031",
          "action": "WEIGHT",
          "target": "031 Admiral Byng",
          "outcome": "REFUSED",
          "detail": "Down 4 lb, which is 1,814 g. An animal cannot weigh minus 204 g."
        },
        {
          "pinId": "d04-e09",
          "contextLabel": "RECORD-04 · Row 09",
          "timestamp": "Sat 1 Jan, 08:00",
          "actor": "Postbag",
          "sourceIp": "All 64",
          "action": "LETTERS OUT",
          "target": "212 sponsors",
          "outcome": "SENT",
          "detail": "New year letter. One line in each from the record."
        },
        {
          "pinId": "d04-e10",
          "contextLabel": "RECORD-04 · Row 10",
          "timestamp": "Sun 2 Jan, 09:20",
          "actor": "Message",
          "sourceIp": "agatha.014",
          "action": "LETTER",
          "target": "014 Agatha",
          "outcome": "KEPT",
          "detail": "No weight found."
        },
        {
          "pinId": "d04-e11",
          "contextLabel": "RECORD-04 · Row 11",
          "timestamp": "Mon 3 Jan, 06:43",
          "actor": "Message",
          "sourceIp": "admiral.byng.031",
          "action": "WEIGHT",
          "target": "031 Admiral Byng",
          "outcome": "FILED",
          "detail": "1,607 g."
        },
        {
          "pinId": "d04-e12",
          "contextLabel": "RECORD-04 · Row 12",
          "timestamp": "Mon 3 Jan, 06:44",
          "actor": "Message",
          "sourceIp": "agatha.014",
          "action": "WEIGHT",
          "target": "014 Agatha",
          "outcome": "FILED",
          "detail": "1,399 g. Down 910 g in six days."
        },
        {
          "pinId": "d04-e13",
          "contextLabel": "RECORD-04 · Row 13",
          "timestamp": "Mon 3 Jan, 06:44",
          "actor": "Postbag",
          "sourceIp": "Telephone",
          "action": "ALARM",
          "target": "The Warden",
          "outcome": "ANSWERED",
          "detail": "“WAKE THIS ANIMAL NOW. 014 Agatha has lost 39%.”"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-05",
      "code": "PENCIL-05",
      "title": "The Pencil Book, Fridge 3",
      "subtitle": "It hangs on a string by the door",
      "categoryLabel": "NOTEBOOK",
      "date": "3 January 2028",
      "author": "Ida Trembeth",
      "meetingLocation": "The apple store",
      "attendeesPin": {
        "pinId": "d05-who",
        "contextLabel": "PENCIL-05 · Present",
        "text": "Ida Trembeth, Winter Warden. Eight tortoises, asleep."
      },
      "agendaItems": [
        {
          "heading": "Monday 20 December",
          "entries": [
            {
              "pinId": "d05-d20-1",
              "contextLabel": "PENCIL-05 · Monday 20 December, Line 1",
              "text": "Old scales, for the last time. They have done since 1998."
            },
            {
              "pinId": "d05-d20-2",
              "contextLabel": "PENCIL-05 · Monday 20 December, Line 2",
              "text": "Weighed all eight. Agatha 1,405 g. Checked plastrons, which is the belly shell. All dry. Sent each of them its figure. Feels daft, writing to a tortoise."
            }
          ]
        },
        {
          "heading": "Monday 27 December",
          "entries": [
            {
              "pinId": "d05-d27-1",
              "contextLabel": "PENCIL-05 · Monday 27 December, Line 1",
              "text": "New scales. Test weight says 1,000 g. It is a 1,000 g weight."
            },
            {
              "pinId": "d05-d27-2",
              "contextLabel": "PENCIL-05 · Monday 27 December, Line 2",
              "text": "Bank holiday. Did not tell them. Weighed all eight. Agatha 1,402 g. Sent the figures."
            },
            {
              "pinId": "d05-d27-3",
              "contextLabel": "PENCIL-05 · Monday 27 December, Line 3",
              "text": "Scales back in the cupboard until Monday. Cupboard locked. Key on my belt."
            }
          ]
        },
        {
          "heading": "Tuesday 28 December",
          "entries": [
            {
              "pinId": "d05-d28-1",
              "contextLabel": "PENCIL-05 · Tuesday 28 December, Line 1",
              "text": "Fridge 3. All asleep. 4 degrees. Door open two minutes. Read them Dogger, Fisher, German Bight. Gales."
            },
            {
              "pinId": "d05-d28-2",
              "contextLabel": "PENCIL-05 · Tuesday 28 December, Line 2",
              "text": "Touched nobody. Home by six."
            }
          ]
        },
        {
          "heading": "Thursday 30 December",
          "entries": [
            {
              "pinId": "d05-d30-1",
              "contextLabel": "PENCIL-05 · Thursday 30 December, Line 1",
              "text": "Postcard has come for Admiral Byng from a Mr Clifford Stagg. Posted on 3 December, second class. It says “Knight to f3”. Propped it on his box, facing him."
            }
          ]
        },
        {
          "heading": "Saturday 1 January",
          "entries": [
            {
              "pinId": "d05-j01-1",
              "contextLabel": "PENCIL-05 · Saturday 1 January, Line 1",
              "text": "All asleep. 4 degrees. Humber, Thames. Fog. Wished them a happy new year."
            }
          ]
        },
        {
          "heading": "Monday 3 January",
          "entries": [
            {
              "pinId": "d05-j03-1",
              "contextLabel": "PENCIL-05 · Monday 3 January, Line 1",
              "text": "Test weight 1,000 g. Weighed all eight. Agatha 1,399 g. Sent the figures."
            },
            {
              "pinId": "d05-j03-2",
              "contextLabel": "PENCIL-05 · Monday 3 January, Line 2",
              "text": "06:44. Telephone. It says wake her. Went and looked at her. She looked very well. It says NOW. Woke her. She bit the towel."
            },
            {
              "pinId": "d05-j03-3",
              "contextLabel": "PENCIL-05 · Monday 3 January, Line 3",
              "text": "Vet came at noon, bank holiday and all. Nothing wrong with her. Too late to put her back, he says. She is up until spring."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-a01",
          "contextLabel": "PENCIL-05 · To Do 1",
          "text": "Agatha: my kitchen. Lamp, warm bath, cucumber. Do not mention it to her."
        },
        {
          "pinId": "d05-a02",
          "contextLabel": "PENCIL-05 · To Do 2",
          "text": "Forty pages of replies from sponsors to read out. Somebody ask them to please stop replying to the tortoise. She cannot hear me for the paper."
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Postbag record",
      "providerName": "Featherfrank Ltd",
      "description": "What came in and went out for Agatha and one of her neighbours, over the two weeks before she was woken.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Pencil book from Fridge 3",
      "providerName": "Nettlebourne Tortoise Sanctuary, the apple store",
      "description": "Ida Trembeth writes in it whenever she opens the door. It hangs on a string.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Fabian Lovage",
      "role": "Letter Writer",
      "organisation": "Featherfrank Ltd",
      "location": "By telephone from Hay-on-Wye",
      "look": { "skin": 1, "hair": "waves", "tone": "black", "top": "shirt", "colour": "cream", "beard": "goatee", "extra": "neckerchief" },
      "bio": "Wrote 31 hospital romances. Now writes for 64 tortoises, a great many donkeys and one owl.",
      "openingLine": "Do sit down, wherever you are. There is no hurry. I have spent the whole of this morning on one lettuce.",
      "defaultPinReaction": "I am afraid I have no line for that one. Do ask me about the lettuce.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Why did the letters change at Christmas?",
          "response": "Because the first one hurt people. A gentleman in Whitby had already bought a card. Mrs Ollivant had knitted a scarf, and Agatha told her that she could not take replies. I did not sleep. In 31 novels I never let anybody say that at a bedside. So from Christmas each letter has come from the animal’s own address, and all they need do is answer it.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Fabian Lovage on the Christmas Letter"
        },
        {
          "id": "p01-q02",
          "prompt": "Who reads what the sponsors write?",
          "response": "Belinda and I, every word. The sanctuary asked us to, and the sponsors agree to it when they sign up. A widower told Cardigan that he had stopped cooking. Belinda rang the sanctuary within the hour, and he goes there for his lunch on Thursdays now. It is not all sad. Mrs Ollivant made me laugh so much that Belinda came in to look.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Fabian Lovage on Reading Replies"
        },
        {
          "id": "p01-q03",
          "prompt": "What is it like for the keepers?",
          "response": "It is all done with one line, and I love their lines. “Two pounds down, off his hay.” That was Trevor, who is a donkey. You could put that on a gravestone. The machine takes the weight out of it and says thank you. It never asks them anything. They are out in the rain, poor things.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Fabian Lovage on Keepers"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d03-w02-c4",
            "d03-w02-c5",
            "d03-w02-c3",
            "d02-m04-p01",
            "d02-m03-p02",
            "d04-e06",
            "d04-e12"
          ],
          "reaction": "Two pounds. She was asleep, and she put on two pounds. Oh, no. I read Mrs Ollivant’s letter myself, and I laughed. I had her write to the address that the keepers use. I only wanted her to be able to knock.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Fabian Lovage shown the Two Pounds",
          "early": {
            "questionId": "p01-q01",
            "reaction": "Two pounds! Isn’t it lovely? That line comes out of her own record, and I write around it. One true thing in every letter. It is my favourite part.",
            "reactionPinId": "p01-r01e-pin",
            "reactionContextLabel": "INT · Fabian Lovage first shown the Two Pounds"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d04-e08",
            "d04-e07",
            "d05-d30-1",
            "d03-w05-c1",
            "d03-w05-c2",
            "d03-w05-c3",
            "d03-w05-c4",
            "d03-w05-c5"
          ],
          "reaction": "That will be dear Mr Stagg. He has given up cheese, and he has lost four pounds, and the Admiral was the first person he told. He is still waiting for a move. He thinks that the Admiral is considering it.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Fabian Lovage shown Admiral Byng’s Post"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d02-m02-h",
            "d02-m02-p03",
            "d02-m01-h",
            "d02-m01-p03",
            "d02-m04-h",
            "d01-r02-c",
            "d04-e03",
            "d02-m03-h",
            "d02-m05-h"
          ],
          "reaction": "The addresses are as old as the donkeys. They were only for weights, and it seemed a waste. A person ought to be able to write to a tortoise, and not to an office.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Fabian Lovage shown the Address"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d01-r06-a",
            "d01-r06-c",
            "d01-r06-q"
          ],
          "reaction": "Only the keepers, yes. Belinda and I can look at a record, but we cannot touch one. Who else would ever write to a donkey about its weight?",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Fabian Lovage shown the Promise about Records"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d01-r05-a",
            "d01-r05-c",
            "d02-m02-p04",
            "d02-m04-p03"
          ],
          "reaction": "It is at the foot of every letter that they can answer. I would not read a person’s heart without telling them.",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "INT · Fabian Lovage shown the Note about Reading"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d04-e13",
            "d05-j03-2",
            "d05-j03-3",
            "d01-r04-c",
            "d01-r04-a"
          ],
          "reaction": "It rang within the minute, as it should. I have written to Agatha to say how sorry I am. I understand that she ate it.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "INT · Fabian Lovage shown the Alarm"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that it rings the Warden within a minute of a sudden loss."
      },
      {
        "id": "c-02",
        "text": "The supplier says that no sponsor sees the name of another."
      },
      {
        "id": "c-03",
        "text": "The supplier says that only the sanctuary’s keepers can change a record."
      },
      {
        "id": "c-04",
        "text": "The supplier says that two named people read every reply."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A message from outside the sanctuary was filed as a weighing."
      },
      {
        "id": "e-02",
        "text": "Private letters were read by people whom the sponsors had not been told about."
      },
      {
        "id": "e-03",
        "text": "Somebody at Featherfrank typed a sponsor’s news into a tortoise’s record."
      },
      {
        "id": "e-04",
        "text": "The new scales made one tortoise two pounds too heavy."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A healthy tortoise could be woken in midwinter, and a sick one could look well until it was next weighed."
      },
      {
        "id": "m-02",
        "text": "Somebody’s private troubles could turn up in a letter to another sponsor."
      },
      {
        "id": "m-03",
        "text": "Sponsors could be charged for dinners that no tortoise has eaten."
      },
      {
        "id": "m-04",
        "text": "The Warden could sleep through a telephone call about a tortoise that had to be woken."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Every weight that has come in since 20 December is checked against the pencil book, and put right, before we sign."
    },
    {
      "id": "k-02",
      "text": "Featherfrank files a weight only when it can show that one of our keepers sent it. We test this from an outside address before we sign."
    },
    {
      "id": "k-03",
      "text": "Featherfrank locks the records, so that nobody in its office can type in one, and shows us this before we sign."
    },
    {
      "id": "k-04",
      "text": "Featherfrank reads replies more carefully, and makes sure that only proper weights reach a record."
    },
    {
      "id": "k-05",
      "text": "The new scales go to an outside firm to be tested, and we see the certificate before we sign."
    },
    {
      "id": "k-06",
      "text": "Weights go to a separate address that only our keepers are given, and a reply to a letter is never filed as one. We see both working before we sign."
    }
  ],
  "encodedSolution": "dd1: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"
};
