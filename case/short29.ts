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
