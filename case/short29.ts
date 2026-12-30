import type { CaseDefinition } from '../src/engine/types';

export const SHORT_29: CaseDefinition = {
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
  "id": "rulebeck-turnup-2031",
  "title": "The Bishop Has the Jockey’s Trousers",
  "clientOrganisation": "Pockridge & Daughter",
  "clientSector": "Trousers by post, since 1894",
  "supplierName": "Rulebeck Ltd",
  "proposedService": "Turnup, which takes the orders, keeps everybody’s measurements and prints the tickets for the cutter",
  "dataHeldSummary": "The name and address of each customer, the cloth, and how far it is round them",
  "contractValueSummary": "£310 a year",
  "decisionDeadlineSummary": "Friday 7 November 2031, 17:00",
  "briefLeadText": "We have made trousers by post since 1894, and until Monday we had never disappointed a bishop. He unwrapped a pair with a leg of twenty-five inches. The jockey wrote to us the same morning. His are forty, and he cannot find his feet. We had packed those parcels in a power cut, by the lamp of a bicycle, and I was holding up the bicycle. Turnup has looked after our orders and everybody’s measurements on trial since October. It says that every ticket was right. My cutter says that he cut what he was given. The next tickets come on Monday, and one of them is for a bridegroom. May I sign?",
  "managerName": "Edwina Pockridge",
  "managerRole": "Daughter",
  "places": [
    {
      "id": "place-01",
      "name": "Pockridge’s",
      "kindLabel": "TROUSERS · ONE LONG TABLE",
      "city": "Market Soke",
      "summary": "A shop with no customers in it. They are all at home, waiting for the post.",
      "tileAccent": "amber"
    },
    {
      "id": "place-02",
      "name": "Rulebeck",
      "kindLabel": "SUPPLIER · LISTS FOR TAILORS",
      "city": "Halifax",
      "summary": "Two brothers, over a swimming bath. Everything there is slightly damp.",
      "tileAccent": "mint"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "FORM-01",
      "title": "Questions about Turnup",
      "subtitle": "Asked by Pockridge’s, answered by Rulebeck",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "26 August 2031",
      "author": "Piers Rulebeck",
      "respondentOrg": "Rulebeck Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "FORM-01 · Signed",
        "text": "Answered by Piers Rulebeck on Tuesday 26 August 2031. Turnup looks after nineteen firms. Eleven make shirts, seven make trousers, and one makes saddles, which is less different than you would think."
      },
      "rows": [
        {
          "rowId": "row-01",
          "refCode": "Q1",
          "domain": "Measuring",
          "questionPin": {
            "pinId": "d01-r01-q",
            "contextLabel": "FORM-01 · Q1 Question",
            "text": "How does a customer send us his measurements?"
          },
          "answerPin": {
            "pinId": "d01-r01-a",
            "contextLabel": "FORM-01 · Q1 Answer",
            "text": "On his telephone, with the tape still on"
          },
          "commentaryPin": {
            "pinId": "d01-r01-c",
            "contextLabel": "FORM-01 · Q1 Comment",
            "text": "They go straight in. Then we post him a card, to thank him and to say what we have him down as. We find that it saves an argument."
          }
        },
        {
          "rowId": "row-02",
          "refCode": "Q2",
          "domain": "Tickets",
          "questionPin": {
            "pinId": "d01-r02-q",
            "contextLabel": "FORM-01 · Q2 Question",
            "text": "How do we know that a ticket is right?"
          },
          "answerPin": {
            "pinId": "d01-r02-a",
            "contextLabel": "FORM-01 · Q2 Answer",
            "text": "They are his own"
          },
          "commentaryPin": {
            "pinId": "d01-r02-c",
            "contextLabel": "FORM-01 · Q2 Comment",
            "text": "Each ticket has a name, a cloth and that customer’s own figures. Your cutter has only to read it. We gather that he has views."
          }
        },
        {
          "rowId": "row-03",
          "refCode": "Q3",
          "domain": "Privacy",
          "questionPin": {
            "pinId": "d01-r03-q",
            "contextLabel": "FORM-01 · Q3 Question",
            "text": "Who can find out what the Bishop measures?"
          },
          "answerPin": {
            "pinId": "d01-r03-a",
            "contextLabel": "FORM-01 · Q3 Answer",
            "text": "Nobody here"
          },
          "commentaryPin": {
            "pinId": "d01-r03-c",
            "contextLabel": "FORM-01 · Q3 Comment",
            "text": "The names are on one list, and the figures are on another. If you asked us who is a forty-six, we could not tell you. We have been asked."
          }
        },
        {
          "rowId": "row-04",
          "refCode": "Q4",
          "domain": "Being forgotten",
          "questionPin": {
            "pinId": "d01-r04-q",
            "contextLabel": "FORM-01 · Q4 Question",
            "text": "What if somebody wants his measurements taken out?"
          },
          "answerPin": {
            "pinId": "d01-r04-a",
            "contextLabel": "FORM-01 · Q4 Answer",
            "text": "They are gone that day"
          },
          "commentaryPin": {
            "pinId": "d01-r04-c",
            "contextLabel": "FORM-01 · Q4 Comment",
            "text": "He asks, and we take out his figures, and we do not ask why. A man is entitled to his own waist."
          }
        },
        {
          "rowId": "row-05",
          "refCode": "Q5",
          "domain": "Mistakes",
          "questionPin": {
            "pinId": "d01-r05-q",
            "contextLabel": "FORM-01 · Q5 Question",
            "text": "What if a figure cannot be true?"
          },
          "answerPin": {
            "pinId": "d01-r05-a",
            "contextLabel": "FORM-01 · Q5 Answer",
            "text": "We ask again"
          },
          "commentaryPin": {
            "pinId": "d01-r05-c",
            "contextLabel": "FORM-01 · Q5 Comment",
            "text": "If a leg is over 36 inches, or under 24, we write to him before we print it. A gentleman in Ely had given us his telephone number."
          }
        },
        {
          "rowId": "row-06",
          "refCode": "Q6",
          "domain": "Changes",
          "questionPin": {
            "pinId": "d01-r06-q",
            "contextLabel": "FORM-01 · Q6 Question",
            "text": "Can a ticket be changed after it is printed?"
          },
          "answerPin": {
            "pinId": "d01-r06-a",
            "contextLabel": "FORM-01 · Q6 Answer",
            "text": "No"
          },
          "commentaryPin": {
            "pinId": "d01-r06-c",
            "contextLabel": "FORM-01 · Q6 Comment",
            "text": "It is ink. It says what the lists said at eight that morning, and it goes on saying it."
          }
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-02",
      "code": "LETTERS-02",
      "title": "Letters about Trousers",
      "subtitle": "To and from the shop, 23 October to 5 November",
      "categoryLabel": "LETTERS",
      "date": "5 November 2031",
      "author": "Kept by Edwina Pockridge",
      "messages": [
        {
          "messageId": "m01",
          "from": "Lionel Thring",
          "to": "Pockridge & Daughter",
          "sentAt": "23 October 2031, by post",
          "subject": "My waist",
          "headerPin": {
            "pinId": "d02-m01-h",
            "contextLabel": "LETTERS-02 · Letter 1 Heading",
            "text": "Lionel Thring to Pockridge & Daughter, 23 October 2031, by post. Subject: My waist"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m01-p01",
              "contextLabel": "LETTERS-02 · Letter 1, Paragraph 1",
              "text": "The flannels came on Saturday, and they are the best that I have ever had from you. I am writing about the card that came before them. It said, “Thank you, Mr Thring. We have you down as 42 round.” My wife opens the post."
            },
            {
              "pinId": "d02-m01-p02",
              "contextLabel": "LETTERS-02 · Letter 1, Paragraph 2",
              "text": "I have been a 40 for eleven years, and I have your own labels to prove it. I believe that a person may ask to be forgotten. Kindly forget my waist. You may keep the order."
            }
          ],
          "signature": "L. Thring"
        },
        {
          "messageId": "m02",
          "from": "Piers Rulebeck, Rulebeck Ltd",
          "to": "Edwina Pockridge",
          "sentAt": "24 October 2031, 12:05",
          "subject": "RE: A gentleman’s waist",
          "headerPin": {
            "pinId": "d02-m02-h",
            "contextLabel": "LETTERS-02 · Letter 2 Heading",
            "text": "Piers Rulebeck, Rulebeck Ltd to Edwina Pockridge, 24 October 2031, 12:05. Subject: RE: A gentleman’s waist"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m02-p01",
              "contextLabel": "LETTERS-02 · Letter 2, Paragraph 1",
              "text": "All done by noon. His figures are out of the list for good. Nobody who looks at it now would ever know that there had been a gentleman there. We are rather proud of that."
            }
          ],
          "signature": "Piers Rulebeck"
        },
        {
          "messageId": "m03",
          "from": "Alban Sturmey, Bishop of Wrangby",
          "to": "Miss Pockridge",
          "sentAt": "3 November 2031, 09:40",
          "subject": "The new trousers",
          "headerPin": {
            "pinId": "d02-m03-h",
            "contextLabel": "LETTERS-02 · Letter 3 Heading",
            "text": "Alban Sturmey, Bishop of Wrangby to Miss Pockridge, 3 November 2031, 09:40. Subject: The new trousers"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m03-p01",
              "contextLabel": "LETTERS-02 · Letter 3, Paragraph 1",
              "text": "The slip says No. 5. The cloth is the one that I ordered, and my name is sewn inside, so I cannot think that they are anybody else’s. My chaplain has measured them. They are twenty-seven inches round and twenty-five down. I am neither."
            },
            {
              "pinId": "d02-m03-p02",
              "contextLabel": "LETTERS-02 · Letter 3, Paragraph 2",
              "text": "We did get one leg on. It took the two of us until Evensong to get it off. I mention this only so that you know we tried."
            }
          ],
          "signature": "+ Alban Wrangby"
        },
        {
          "messageId": "m04",
          "from": "Danny Nimmo",
          "to": "Pockridge & Daughter",
          "sentAt": "3 November 2031, 11:15",
          "subject": "Not mine",
          "headerPin": {
            "pinId": "d02-m04-h",
            "contextLabel": "LETTERS-02 · Letter 4 Heading",
            "text": "Danny Nimmo to Pockridge & Daughter, 3 November 2031, 11:15. Subject: Not mine"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m04-p01",
              "contextLabel": "LETTERS-02 · Letter 4, Paragraph 1",
              "text": "The slip says No. 6, D. Nimmo, and so does the waistband. I am 27 round and 25 down. I have been since I was sixteen, and I get weighed for a living. These are 34 and 40."
            },
            {
              "pinId": "d02-m04-p02",
              "contextLabel": "LETTERS-02 · Letter 4, Paragraph 2",
              "text": "I stood up in them, and my wife asked where I had gone. I have ridden horses with less leg."
            }
          ],
          "signature": "Danny Nimmo"
        },
        {
          "messageId": "m05",
          "from": "Gordon Loft",
          "to": "Pockridge & Daughter",
          "sentAt": "4 November 2031, 07:30",
          "subject": "No. 7",
          "headerPin": {
            "pinId": "d02-m05-h",
            "contextLabel": "LETTERS-02 · Letter 5 Heading",
            "text": "Gordon Loft to Pockridge & Daughter, 4 November 2031, 07:30. Subject: No. 7"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m05-p01",
              "contextLabel": "LETTERS-02 · Letter 5, Paragraph 1",
              "text": "I change the bulbs in street lamps, and I do not always need the ladder. I take 34 round and 40 down. Your people wrote twice to ask if I meant it. What came was No. 7, with my name in it, and it is 48 and 28."
            },
            {
              "pinId": "d02-m05-p02",
              "contextLabel": "LETTERS-02 · Letter 5, Paragraph 2",
              "text": "They stop at the knee, and there is room in there for a friend. If it is a joke, it is a good one, but I still need some trousers."
            }
          ],
          "signature": "G. Loft"
        },
        {
          "messageId": "m06",
          "from": "Piers Rulebeck, Rulebeck Ltd",
          "to": "Edwina Pockridge",
          "sentAt": "5 November 2031, 10:10",
          "subject": "RE: Four pairs of trousers",
          "headerPin": {
            "pinId": "d02-m06-h",
            "contextLabel": "LETTERS-02 · Letter 6 Heading",
            "text": "Piers Rulebeck, Rulebeck Ltd to Edwina Pockridge, 5 November 2031, 10:10. Subject: RE: Four pairs of trousers"
          },
          "bodyParagraphs": [
            {
              "pinId": "d02-m06-p01",
              "contextLabel": "LETTERS-02 · Letter 6, Paragraph 1",
              "text": "We have checked the five tickets of 27 October. Every name was right, every cloth was right, and the figures matched the orders line for line. Nothing was touched after it was printed."
            },
            {
              "pinId": "d02-m06-p02",
              "contextLabel": "LETTERS-02 · Letter 6, Paragraph 2",
              "text": "I say this gently. Your customers measure themselves, and a man with a tape is a hopeful creature. If it is not that, I should ask who did the cutting. I understand that he does not care for us."
            }
          ],
          "signature": "Piers Rulebeck"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-03",
      "code": "BOOK-03",
      "title": "The Cutter’s Book",
      "subtitle": "Everything cut since Turnup came",
      "categoryLabel": "CUTTING BOOK",
      "date": "30 October 2031",
      "author": "Jethro Nabb",
      "headerNotePin": {
        "pinId": "d03-head",
        "contextLabel": "BOOK-03 · Heading",
        "text": "J. Nabb, in chalk pencil. All in inches. “Cut to” is round, and then down. “Label” is what I sew in the waistband. Numbers 1 to 4 were cut in the week of 13 October, and 5 to 9 in the week of the 27th."
      },
      "columns": [
        "For",
        "Cloth",
        "Cut to",
        "Label",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d03-w01-c1",
              "contextLabel": "BOOK-03 · Row 01 For",
              "text": "1. Major Crail"
            },
            {
              "pinId": "d03-w01-c2",
              "contextLabel": "BOOK-03 · Row 01 Cloth",
              "text": "Mustard corduroy"
            },
            {
              "pinId": "d03-w01-c3",
              "contextLabel": "BOOK-03 · Row 01 Cut to",
              "text": "40, 31"
            },
            {
              "pinId": "d03-w01-c4",
              "contextLabel": "BOOK-03 · Row 01 Label",
              "text": "38"
            },
            {
              "pinId": "d03-w01-c5",
              "contextLabel": "BOOK-03 · Row 01 Remarks",
              "text": "He was 44 at Easter. Has he been ill?"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d03-w02-c1",
              "contextLabel": "BOOK-03 · Row 02 For",
              "text": "2. Miss Pugh"
            },
            {
              "pinId": "d03-w02-c2",
              "contextLabel": "BOOK-03 · Row 02 Cloth",
              "text": "Navy serge"
            },
            {
              "pinId": "d03-w02-c3",
              "contextLabel": "BOOK-03 · Row 02 Cut to",
              "text": "34, 32"
            },
            {
              "pinId": "d03-w02-c4",
              "contextLabel": "BOOK-03 · Row 02 Label",
              "text": "32"
            },
            {
              "pinId": "d03-w02-c5",
              "contextLabel": "BOOK-03 · Row 02 Remarks",
              "text": "Postwoman. The left knee has gone again. It is the same dog."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d03-w03-c1",
              "contextLabel": "BOOK-03 · Row 03 For",
              "text": "3. Mr Thring"
            },
            {
              "pinId": "d03-w03-c2",
              "contextLabel": "BOOK-03 · Row 03 Cloth",
              "text": "Grey flannel"
            },
            {
              "pinId": "d03-w03-c3",
              "contextLabel": "BOOK-03 · Row 03 Cut to",
              "text": "42, 29"
            },
            {
              "pinId": "d03-w03-c4",
              "contextLabel": "BOOK-03 · Row 03 Label",
              "text": "40"
            },
            {
              "pinId": "d03-w03-c5",
              "contextLabel": "BOOK-03 · Row 03 Remarks",
              "text": "For sitting down in. He does it evenly."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d03-w04-c1",
              "contextLabel": "BOOK-03 · Row 04 For",
              "text": "4. Mr Ault"
            },
            {
              "pinId": "d03-w04-c2",
              "contextLabel": "BOOK-03 · Row 04 Cloth",
              "text": "Black barathea"
            },
            {
              "pinId": "d03-w04-c3",
              "contextLabel": "BOOK-03 · Row 04 Cut to",
              "text": "36, 33"
            },
            {
              "pinId": "d03-w04-c4",
              "contextLabel": "BOOK-03 · Row 04 Label",
              "text": "34"
            },
            {
              "pinId": "d03-w04-c5",
              "contextLabel": "BOOK-03 · Row 04 Remarks",
              "text": "Organist. Extra in the seat, for sliding."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d03-w05-c1",
              "contextLabel": "BOOK-03 · Row 05 For",
              "text": "5. The Bishop of Wrangby"
            },
            {
              "pinId": "d03-w05-c2",
              "contextLabel": "BOOK-03 · Row 05 Cloth",
              "text": "Black worsted"
            },
            {
              "pinId": "d03-w05-c3",
              "contextLabel": "BOOK-03 · Row 05 Cut to",
              "text": "27, 25"
            },
            {
              "pinId": "d03-w05-c4",
              "contextLabel": "BOOK-03 · Row 05 Label",
              "text": "25"
            },
            {
              "pinId": "d03-w05-c5",
              "contextLabel": "BOOK-03 · Row 05 Remarks",
              "text": "No remarks."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d03-w06-c1",
              "contextLabel": "BOOK-03 · Row 06 For",
              "text": "6. Mr Nimmo"
            },
            {
              "pinId": "d03-w06-c2",
              "contextLabel": "BOOK-03 · Row 06 Cloth",
              "text": "Dove grey stripe"
            },
            {
              "pinId": "d03-w06-c3",
              "contextLabel": "BOOK-03 · Row 06 Cut to",
              "text": "34, 40"
            },
            {
              "pinId": "d03-w06-c4",
              "contextLabel": "BOOK-03 · Row 06 Label",
              "text": "32"
            },
            {
              "pinId": "d03-w06-c5",
              "contextLabel": "BOOK-03 · Row 06 Remarks",
              "text": "No remarks."
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d03-w07-c1",
              "contextLabel": "BOOK-03 · Row 07 For",
              "text": "7. Mr Loft"
            },
            {
              "pinId": "d03-w07-c2",
              "contextLabel": "BOOK-03 · Row 07 Cloth",
              "text": "Brown tweed"
            },
            {
              "pinId": "d03-w07-c3",
              "contextLabel": "BOOK-03 · Row 07 Cut to",
              "text": "48, 28"
            },
            {
              "pinId": "d03-w07-c4",
              "contextLabel": "BOOK-03 · Row 07 Label",
              "text": "46"
            },
            {
              "pinId": "d03-w07-c5",
              "contextLabel": "BOOK-03 · Row 07 Remarks",
              "text": "No remarks."
            }
          ]
        },
        {
          "rowId": "row-08",
          "cells": [
            {
              "pinId": "d03-w08-c1",
              "contextLabel": "BOOK-03 · Row 08 For",
              "text": "8. Mr Askwith"
            },
            {
              "pinId": "d03-w08-c2",
              "contextLabel": "BOOK-03 · Row 08 Cloth",
              "text": "White drill"
            },
            {
              "pinId": "d03-w08-c3",
              "contextLabel": "BOOK-03 · Row 08 Cut to",
              "text": "33, 31"
            },
            {
              "pinId": "d03-w08-c4",
              "contextLabel": "BOOK-03 · Row 08 Label",
              "text": "31"
            },
            {
              "pinId": "d03-w08-c5",
              "contextLabel": "BOOK-03 · Row 08 Remarks",
              "text": "No remarks."
            }
          ]
        },
        {
          "rowId": "row-09",
          "cells": [
            {
              "pinId": "d03-w09-c1",
              "contextLabel": "BOOK-03 · Row 09 For",
              "text": "9. Mr Tench"
            },
            {
              "pinId": "d03-w09-c2",
              "contextLabel": "BOOK-03 · Row 09 Cloth",
              "text": "Canvas, close at the ankle"
            },
            {
              "pinId": "d03-w09-c3",
              "contextLabel": "BOOK-03 · Row 09 Cut to",
              "text": "33, 31"
            },
            {
              "pinId": "d03-w09-c4",
              "contextLabel": "BOOK-03 · Row 09 Label",
              "text": "31"
            },
            {
              "pinId": "d03-w09-c5",
              "contextLabel": "BOOK-03 · Row 09 Remarks",
              "text": "Nothing on the ticket. Did him from memory. No remarks."
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-04",
      "code": "SHOP-04",
      "title": "The Shop Book",
      "subtitle": "Some days out of it, October and November",
      "categoryLabel": "DAY BOOK",
      "date": "5 November 2031",
      "author": "Nell Tibbs",
      "meetingLocation": "The packing table, by the kettle",
      "attendeesPin": {
        "pinId": "d04-who",
        "contextLabel": "SHOP-04 · Kept By",
        "text": "Nell Tibbs, who packs, posts and answers the telephone. Mr Nabb does not answer the telephone. He says that it has never been for him."
      },
      "agendaItems": [
        {
          "heading": "Friday 17 October",
          "entries": [
            {
              "pinId": "d04-o17-1",
              "contextLabel": "SHOP-04 · Friday 17 October, Line 1",
              "text": "Posted numbers 1 to 4."
            }
          ]
        },
        {
          "heading": "Monday 20 October",
          "entries": [
            {
              "pinId": "d04-o20-1",
              "contextLabel": "SHOP-04 · Monday 20 October, Line 1",
              "text": "Mrs Crail rang. Mr Nabb’s remark had gone out in the parcel with the trousers. The Major has not been ill. He has bought a dog."
            },
            {
              "pinId": "d04-o20-2",
              "contextLabel": "SHOP-04 · Monday 20 October, Line 2",
              "text": "Miss Pockridge put a note on the cutting table. “Please cut what is on the ticket, and make no remarks.” He read it, and put it on the spike with the tickets."
            }
          ]
        },
        {
          "heading": "Friday 24 October",
          "entries": [
            {
              "pinId": "d04-o24-1",
              "contextLabel": "SHOP-04 · Friday 24 October, Line 1",
              "text": "A Mr Thring would like us to forget his waist. Sent it on to Rulebeck at ten, and they had taken it out by noon. Mr Nabb says that he can still see it."
            }
          ]
        },
        {
          "heading": "Monday 27 October",
          "entries": [
            {
              "pinId": "d04-o27-1",
              "contextLabel": "SHOP-04 · Monday 27 October, Line 1",
              "text": "Tickets for 5 to 9. Mr Nabb read them all through. Then he looked out of the window for a time, and then he started cutting."
            }
          ]
        },
        {
          "heading": "Friday 31 October",
          "entries": [
            {
              "pinId": "d04-o31-1",
              "contextLabel": "SHOP-04 · Friday 31 October, Line 1",
              "text": "Lights went at ten to five, all down the street. Miss Pockridge held up Mr Nabb’s bicycle and turned the pedal, and I packed five parcels by the lamp. She had to stop twice."
            },
            {
              "pinId": "d04-o31-2",
              "contextLabel": "SHOP-04 · Friday 31 October, Line 2",
              "text": "Read out the name in each waistband before I wrote the slip. Could not have told you the colour of anything."
            }
          ]
        },
        {
          "heading": "Monday 3 November",
          "entries": [
            {
              "pinId": "d04-n03-1",
              "contextLabel": "SHOP-04 · Monday 3 November, Line 1",
              "text": "Mr Askwith rang. His slip says No. 8. He is 48 round and 28 down, and he has been sent 33 and 31. He is a Morris dancer, and he has a dance on Saturday. He asked if they give."
            }
          ]
        },
        {
          "heading": "Tuesday 4 November",
          "entries": [
            {
              "pinId": "d04-n04-1",
              "contextLabel": "SHOP-04 · Tuesday 4 November, Line 1",
              "text": "Miss Pockridge took the tickets off the spike and read them against Mr Nabb’s book. They agree, all the way down. She said “Oh”, and put them back."
            },
            {
              "pinId": "d04-n04-2",
              "contextLabel": "SHOP-04 · Tuesday 4 November, Line 2",
              "text": "A jar of honey from Mr Tench, No. 9. He keeps bees. He says that they are the best trousers he has ever had, and that nothing has got in."
            }
          ]
        },
        {
          "heading": "Wednesday 5 November",
          "entries": [
            {
              "pinId": "d04-n05-1",
              "contextLabel": "SHOP-04 · Wednesday 5 November, Line 1",
              "text": "Miss Pockridge asked Mr Nabb if he had done it on purpose. He said that if he had, it would have been subtler."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d04-t1",
          "contextLabel": "SHOP-04 · To Do 1",
          "text": "Monday: tickets for 10 to 14. Number 12 is the bridegroom. The wedding is on the 22nd."
        },
        {
          "pinId": "d04-t2",
          "contextLabel": "SHOP-04 · To Do 2",
          "text": "Buy a torch. Mr Nabb wants his bicycle back the right way up."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-05",
      "code": "RECORD-05",
      "title": "What Turnup Did",
      "subtitle": "The lists at Pockridge’s, 13 to 27 October",
      "categoryLabel": "SYSTEM LOG",
      "date": "6 November 2031",
      "author": "Rulebeck Ltd",
      "systemName": "Turnup",
      "sourceHeading": "From",
      "queryWindowPin": {
        "pinId": "d05-qw",
        "contextLabel": "RECORD-05 · What This Covers",
        "text": "Everything that Turnup did for Pockridge’s from Monday 13 to Monday 27 October 2031. We have left out what anybody measures, and put only which line it is on. You would be surprised who asks."
      },
      "entries": [
        {
          "pinId": "d05-e01",
          "contextLabel": "RECORD-05 · Row 01",
          "timestamp": "Mon 13 Oct, 08:00",
          "actor": "Turnup",
          "sourceIp": "Automatic",
          "action": "TICKETS",
          "target": "Orders 1 to 4",
          "outcome": "PRINTED",
          "detail": "Figures, lines 1 to 4."
        },
        {
          "pinId": "d05-e02",
          "contextLabel": "RECORD-05 · Row 02",
          "timestamp": "Tue 14 Oct, 19:20",
          "actor": "A. Sturmey",
          "sourceIp": "Telephone",
          "action": "NEW",
          "target": "Both lists",
          "outcome": "ADDED",
          "detail": "At the foot of each, which is line 5. Card posted."
        },
        {
          "pinId": "d05-e03",
          "contextLabel": "RECORD-05 · Row 03",
          "timestamp": "Thu 16 Oct, 21:05",
          "actor": "D. Nimmo",
          "sourceIp": "Telephone",
          "action": "NEW",
          "target": "Both lists",
          "outcome": "ADDED",
          "detail": "At the foot of each. Card posted."
        },
        {
          "pinId": "d05-e04",
          "contextLabel": "RECORD-05 · Row 04",
          "timestamp": "Fri 17 Oct, 07:15",
          "actor": "G. Loft",
          "sourceIp": "Telephone",
          "action": "NEW",
          "target": "Both lists",
          "outcome": "ASKED AGAIN",
          "detail": "“Forty, down the leg?” He says yes."
        },
        {
          "pinId": "d05-e05",
          "contextLabel": "RECORD-05 · Row 05",
          "timestamp": "Sat 18 Oct, 07:20",
          "actor": "G. Loft",
          "sourceIp": "Telephone",
          "action": "NEW",
          "target": "Both lists",
          "outcome": "ADDED",
          "detail": "“Forty?” He says that he is looking at it."
        },
        {
          "pinId": "d05-e06",
          "contextLabel": "RECORD-05 · Row 06",
          "timestamp": "Mon 20 Oct, 20:40",
          "actor": "B. Askwith",
          "sourceIp": "Telephone",
          "action": "NEW",
          "target": "Both lists",
          "outcome": "ADDED",
          "detail": "At the foot of each. Card posted."
        },
        {
          "pinId": "d05-e07",
          "contextLabel": "RECORD-05 · Row 07",
          "timestamp": "Wed 22 Oct, 06:10",
          "actor": "H. Tench",
          "sourceIp": "Telephone",
          "action": "NEW",
          "target": "Both lists",
          "outcome": "ADDED",
          "detail": "At the foot of each, which is line 9. Card posted."
        },
        {
          "pinId": "d05-e08",
          "contextLabel": "RECORD-05 · Row 08",
          "timestamp": "Fri 24 Oct, 11:50",
          "actor": "P. Rulebeck",
          "sourceIp": "Halifax",
          "action": "FORGET",
          "target": "Figures, line 3",
          "outcome": "DONE",
          "detail": "At his own request. List closed up. Eight lines."
        },
        {
          "pinId": "d05-e09",
          "contextLabel": "RECORD-05 · Row 09",
          "timestamp": "Mon 27 Oct, 08:00",
          "actor": "Turnup",
          "sourceIp": "Automatic",
          "action": "TICKET",
          "target": "Order 5",
          "outcome": "PRINTED",
          "detail": "Figures, line 5."
        },
        {
          "pinId": "d05-e10",
          "contextLabel": "RECORD-05 · Row 10",
          "timestamp": "Mon 27 Oct, 08:00",
          "actor": "Turnup",
          "sourceIp": "Automatic",
          "action": "TICKET",
          "target": "Order 6",
          "outcome": "PRINTED",
          "detail": "Figures, line 6."
        },
        {
          "pinId": "d05-e11",
          "contextLabel": "RECORD-05 · Row 11",
          "timestamp": "Mon 27 Oct, 08:00",
          "actor": "Turnup",
          "sourceIp": "Automatic",
          "action": "TICKET",
          "target": "Order 7",
          "outcome": "PRINTED",
          "detail": "Figures, line 7."
        },
        {
          "pinId": "d05-e12",
          "contextLabel": "RECORD-05 · Row 12",
          "timestamp": "Mon 27 Oct, 08:00",
          "actor": "Turnup",
          "sourceIp": "Automatic",
          "action": "TICKET",
          "target": "Order 8",
          "outcome": "PRINTED",
          "detail": "Figures, line 8."
        },
        {
          "pinId": "d05-e13",
          "contextLabel": "RECORD-05 · Row 13",
          "timestamp": "Mon 27 Oct, 08:00",
          "actor": "Turnup",
          "sourceIp": "Automatic",
          "action": "TICKET",
          "target": "Order 9",
          "outcome": "PRINTED",
          "detail": "Figures, line 9. Nothing there. Ticket says ASK."
        },
        {
          "pinId": "d05-e14",
          "contextLabel": "RECORD-05 · Row 14",
          "timestamp": "Mon 27 Oct, 08:01",
          "actor": "Turnup",
          "sourceIp": "Automatic",
          "action": "CHECK",
          "target": "Five tickets",
          "outcome": "PASSED",
          "detail": "Five names, five cloths, no spelling mistakes."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-06",
      "code": "GUIDE-06",
      "title": "Breathe Out",
      "subtitle": "How to get on with Turnup",
      "categoryLabel": "GUIDE",
      "date": "2 June 2031",
      "author": "Piers Rulebeck",
      "docControl": {
        "versionPin": {
          "pinId": "d06-dc1",
          "contextLabel": "GUIDE-06 · Version",
          "text": "Fourth. The third had a drawing in it, and people measured the drawing."
        },
        "ownerPin": {
          "pinId": "d06-dc2",
          "contextLabel": "GUIDE-06 · Looked After By",
          "text": "Piers Rulebeck, Rulebeck Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d06-dc3",
          "contextLabel": "GUIDE-06 · Looked At Again",
          "text": "Every June, before the holidays"
        },
        "classificationPin": {
          "pinId": "d06-dc4",
          "contextLabel": "GUIDE-06 · Who It Is For",
          "text": "Anybody with a tape, and somebody to hold the other end"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Measuring",
          "clauses": [
            {
              "pinId": "d06-s11",
              "contextLabel": "GUIDE-06 · Line 1.1",
              "text": "1.1 Stand up straight and breathe out. Measure what is there. Do not measure what was there in 2019."
            },
            {
              "pinId": "d06-s12",
              "contextLabel": "GUIDE-06 · Line 1.2",
              "text": "1.2 Turnup asks again about a strange leg. It does not ask again about a waist. We tried that for a week."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "The two lists",
          "clauses": [
            {
              "pinId": "d06-s21",
              "contextLabel": "GUIDE-06 · Line 2.1",
              "text": "2.1 One list has the orders, with a name, an address and a cloth. The other has the figures, and nothing else at all. If you found it on a bus, you would have a page of numbers and no idea who they were."
            },
            {
              "pinId": "d06-s22",
              "contextLabel": "GUIDE-06 · Line 2.2",
              "text": "2.2 A new customer goes at the foot of both."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Tickets",
          "clauses": [
            {
              "pinId": "d06-s31",
              "contextLabel": "GUIDE-06 · Line 3.1",
              "text": "3.1 Every other Monday at eight, Turnup reads down the two lists together, and prints a ticket for each order that is waiting. The first goes with the first, the second with the second, and so on down."
            },
            {
              "pinId": "d06-s32",
              "contextLabel": "GUIDE-06 · Line 3.2",
              "text": "3.2 If there is an order and no figures, the ticket says ASK. Turnup will not guess at a person."
            }
          ]
        },
        {
          "number": "4.",
          "heading": "Being forgotten",
          "clauses": [
            {
              "pinId": "d06-s41",
              "contextLabel": "GUIDE-06 · Line 4.1",
              "text": "4.1 We take out the customer’s line of figures on the day that he asks, and close up the list. An empty line is a kind of portrait."
            },
            {
              "pinId": "d06-s42",
              "contextLabel": "GUIDE-06 · Line 4.2",
              "text": "4.2 His order stays where it is. The tax people like to see one."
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
      "title": "What Turnup did",
      "providerName": "Rulebeck Ltd",
      "description": "Its own record for Pockridge’s, for the two weeks up to the last lot of tickets. Rulebeck has left out the waists.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-06",
      "title": "Breathe Out",
      "providerName": "Rulebeck Ltd",
      "description": "The guide that comes with Turnup. The shop’s copy is under one leg of the cutting table.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Jethro Nabb",
      "role": "Cutter",
      "organisation": "Pockridge & Daughter",
      "location": "At the long table, by the window",
      "look": {
        "skin": 2,
        "hair": "bald",
        "tone": "grey",
        "top": "waistcoat",
        "colour": "brown",
        "face": "long",
        "beard": "moustache",
        "specs": "half",
        "extra": "pencil",
        "lines": true
      },
      "bio": "Has cut trousers at the same table for fifty-one years. Has met four of the customers, and knew three of them from behind.",
      "openingLine": "Stand there a moment. No, do not breathe in. Thank you. I shall not say it out loud.",
      "defaultPinReaction": "I should want that in inches.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03"
        ],
        "reaction": "That is my book. I put down what I cut, and I sharpen the pencil on Fridays."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What did the Bishop’s ticket say?",
          "response": "Twenty-seven and twenty-five. I have cut for that man since he was a curate, and he was never that. I knew the leg. It was young Nimmo’s. I have had it on this table twice a year since he was sixteen. I thought that it must be something between the two of them.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Jethro Nabb on the Bishop’s Ticket"
        },
        {
          "id": "p01-q02",
          "prompt": "Why did you say nothing?",
          "response": "I had been asked not to. I put one remark in with the Major’s trousers, out of concern, and there was a telephone call. Then there was a note. So I cut a bishop to fit a jockey, and I cut it beautifully. You may look at the seams.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Jethro Nabb on Making No Remarks"
        },
        {
          "id": "p01-q03",
          "prompt": "What else is printed on a ticket?",
          "response": "A name and a cloth. Then there are two numbers at the bottom, very small. Order, line five. Figures, line five. On the next one it was six and six. They were always the same as each other, all the way along. I took it for good manners.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Jethro Nabb on the Small Print"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d02-m01-p01",
            "d02-m01-p02",
            "d03-w03-c1",
            "d03-w03-c2",
            "d03-w03-c3",
            "d03-w03-c4",
            "d03-w03-c5"
          ],
          "reaction": "Two inches. My father took off two, and so did his father. A man reads his waistband every morning, and it is the first thing that anybody says to him. So I cut him a 42, and I sew in a 40. Then that machine went and sent the poor fellow a card.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Jethro Nabb shown Mr Thring’s Label",
          "early": {
            "questionId": "p01-q01",
            "reaction": "There is a label in every pair. It goes at the back. It saves people from putting them on the wrong way round.",
            "reactionPinId": "p01-r01e-pin",
            "reactionContextLabel": "INT · Jethro Nabb first shown Mr Thring’s Label"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d02-m03-p01",
            "d02-m03-p02",
            "d03-w05-c1",
            "d03-w05-c2",
            "d03-w05-c3",
            "d03-w05-c4",
            "d03-w05-c5"
          ],
          "reaction": "It is a lovely worsted. With a leg like that there was enough over to make him a hat. I have kept it by, in case he asks.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Jethro Nabb shown the Bishop’s Trousers"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d03-w08-c1",
            "d03-w08-c2",
            "d03-w08-c3",
            "d03-w08-c4",
            "d03-w08-c5",
            "d03-w09-c1",
            "d03-w09-c2",
            "d03-w09-c3",
            "d03-w09-c4",
            "d03-w09-c5",
            "d04-n03-1",
            "d04-n04-2",
            "d05-e13"
          ],
          "reaction": "Thirty-three and thirty-one, and then the next ticket had nothing on it at all. That was Mr Tench. I know what he is, because I have let him out for bees. So I cut the same again. One of those pairs has had a jar of honey.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Jethro Nabb shown Two Pairs the Same"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d03-w01-c1",
            "d03-w01-c2",
            "d03-w01-c3",
            "d03-w01-c4",
            "d03-w01-c5",
            "d04-o20-1",
            "d04-o20-2"
          ],
          "reaction": "Four inches, since Easter. You would hope that somebody would ask. It is a whippet. I have let it be known that I am glad.",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Jethro Nabb shown His Remark"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d04-o31-1",
            "d04-o31-2",
            "d04-t2"
          ],
          "reaction": "I sew in the name before I cut the second leg. You could pack my trousers in a sack, down a well, and they would come up knowing whose they were.",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "INT · Jethro Nabb shown the Bicycle"
        },
        {
          "id": "p01-r06",
          "triggerPinIds": [
            "d02-m02-p01",
            "d04-o24-1",
            "d05-e08"
          ],
          "reaction": "They can forget him in Halifax. He is 42, and one hip sits a shade higher than the other, and I shall know that until I am buried. Nobody has written to ask me to stop.",
          "reactionPinId": "p01-r06-pin",
          "reactionContextLabel": "INT · Jethro Nabb shown the Forgetting"
        },
        {
          "id": "p01-r07",
          "triggerPinIds": [
            "d02-m06-p02",
            "d04-n05-1",
            "d01-r02-c"
          ],
          "reaction": "I do not care for it. It has never once asked after anybody. But I have made trousers for fifty-one years, and if I wanted to spoil a pair I should not know where to begin.",
          "reactionPinId": "p01-r07-pin",
          "reactionContextLabel": "INT · Jethro Nabb shown What They Say of Him"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that each ticket has the customer’s own figures on it."
      },
      {
        "id": "c-02",
        "text": "The supplier says that it takes out a customer’s figures on the day that he asks."
      },
      {
        "id": "c-03",
        "text": "The supplier says that nobody there can tell whose figures are whose."
      },
      {
        "id": "c-04",
        "text": "The supplier says that it asks again if a leg looks too long or too short."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Five parcels were packed in the dark, so the trousers were mixed up, and each man was sent another man’s."
      },
      {
        "id": "e-02",
        "text": "One man’s figures were taken out of a list, so the others moved up, and each man was given the next man’s."
      },
      {
        "id": "e-03",
        "text": "The cutter was told to make no remarks, so he took offence, and cut each pair to figures of his own."
      },
      {
        "id": "e-04",
        "text": "The customers measured themselves, so the figures were hopeful, and each man was sent what he had asked for."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A customer who has asked to be forgotten could go on getting cards about his waist."
      },
      {
        "id": "m-02",
        "text": "A parcel could go to the wrong house, and somebody else could read the address on it."
      },
      {
        "id": "m-03",
        "text": "One small change to a list could put the wrong trousers on everybody who comes after it."
      },
      {
        "id": "m-04",
        "text": "Strangers at the supplier could learn what the Bishop measures round the middle."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A tailor calls on each customer with a tape before anything is cut, starting with the bridegroom."
    },
    {
      "id": "k-02",
      "text": "Before Mr Nabb cuts any of Monday’s tickets, we ring each customer, have him read out his card, and put right any ticket that differs."
    },
    {
      "id": "k-03",
      "text": "Before we sign, we make up two customers, have the first one forgotten, and see that the second one’s ticket is still his own."
    },
    {
      "id": "k-04",
      "text": "Each line of figures carries its order number from Monday, and no ticket is printed unless the two numbers agree."
    },
    {
      "id": "k-05",
      "text": "Rulebeck keeps every customer’s figures from now on, whoever asks, so that there is never a line missing."
    },
    {
      "id": "k-06",
      "text": "Rulebeck takes proper care to see that each customer gets his own figures."
    }
  ],
  "encodedSolution": "dd1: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"
};
