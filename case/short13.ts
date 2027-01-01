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
  "asksForLine": true,
  "encodedSolution": "dd1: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"
};
