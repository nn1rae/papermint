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
