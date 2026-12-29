import type { CaseDefinition } from '../src/engine/types';

export const SHORT_17: CaseDefinition = {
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
  "id": "osierworks-paperfleet-2028",
  "title": "The Dragon Is Boat Nineteen",
  "clientOrganisation": "The Teaselbridge Lantern Society",
  "clientSector": "Lantern boat parade, first held in 1919",
  "supplierName": "Osierworks Ltd",
  "proposedService": "Paperfleet, which tracks the boats, sets their order and runs their lanterns",
  "dataHeldSummary": "No personal data. Where forty boats are, on the darkest part of the river",
  "contractValueSummary": "£2,640 a year",
  "decisionDeadlineSummary": "Friday 7 July 2028, 17:00",
  "briefLeadText": "On Saturday 16 September, forty paper boats go down our river after dark with lanterns in them, and nobody speaks until the last one is through. The town smells of river mint, hot wax and wet rope. Until now we have kept track with whistles and Lancelot. Osierworks offers a screen, and the safety crews at the weir would work from it. I asked everybody for whatever they had in writing. Osierworks sent a guide, and Lancelot sent June’s list. The Keeper of the Dragon sent a book about biscuit tins, and would like it back by Sunday. Shall I sign?",
  "managerName": "Eunice Wainfleet",
  "managerRole": "Chair of the Society",
  "places": [
    {
      "id": "place-01",
      "name": "Teaselbridge",
      "kindLabel": "RIVER TOWN · 40 PAPER BOATS",
      "city": "Teaselbridge",
      "summary": "River mint, hot wax, and one shed that stays shut.",
      "tileAccent": "amber"
    },
    {
      "id": "place-02",
      "name": "Osierworks",
      "kindLabel": "SUPPLIER · 5 PEOPLE",
      "city": "Evesham",
      "summary": "Makes small boxes for boats that go out in the dark.",
      "tileAccent": "mint"
    }
  ],
  "documents": [
    {
      "kind": "policy",
      "id": "doc-01",
      "code": "GUIDE-01",
      "title": "How the Boats Talk to Each Other",
      "subtitle": "Paperfleet at Teaselbridge",
      "categoryLabel": "GUIDE",
      "date": "19 June 2028",
      "author": "Lowell Quickenden",
      "docControl": {
        "versionPin": {
          "pinId": "d01-dc1",
          "contextLabel": "GUIDE-01 · Version",
          "text": "Version 3, 19 June 2028"
        },
        "ownerPin": {
          "pinId": "d01-dc2",
          "contextLabel": "GUIDE-01 · Owner",
          "text": "Lowell Quickenden, Osierworks"
        },
        "reviewCyclePin": {
          "pinId": "d01-dc3",
          "contextLabel": "GUIDE-01 · Review",
          "text": "After every trial"
        },
        "classificationPin": {
          "pinId": "d01-dc4",
          "contextLabel": "GUIDE-01 · Who It Is For",
          "text": "The Society and its crews. Please keep it out of the river"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "The boxes",
          "clauses": [
            {
              "pinId": "d01-s11",
              "contextLabel": "GUIDE-01 · Rule 1.1",
              "text": "1.1 There is no telephone signal on your river, so the boats pass the news along the string themselves."
            },
            {
              "pinId": "d01-s12",
              "contextLabel": "GUIDE-01 · Rule 1.2",
              "text": "1.2 Each boat carries a box. Every ten seconds it says who it is, and passes on what it has heard from the boat behind."
            },
            {
              "pinId": "d01-s13",
              "contextLabel": "GUIDE-01 · Rule 1.3",
              "text": "1.3 Boat 1 also carries a tall aerial. The mast on the Long Bridge hears that all the way from the first landing to the meadow where you finish, and fills in the screen."
            },
            {
              "pinId": "d01-s14",
              "contextLabel": "GUIDE-01 · Rule 1.4",
              "text": "1.4 A box is heard for about sixty metres over water. Your boats keep forty metres apart, which suits us very well."
            },
            {
              "pinId": "d01-s15",
              "contextLabel": "GUIDE-01 · Rule 1.5",
              "text": "1.5 Where the box rides is for each crew to say, so long as it stays dry. It can be heard through paper, willow and wet cloth. We have tried all three."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "The lanterns",
          "clauses": [
            {
              "pinId": "d01-s21",
              "contextLabel": "GUIDE-01 · Rule 2.1",
              "text": "2.1 Orders for the lanterns go back down the string from box to box. Each boat goes up bright as she comes to the bridge."
            },
            {
              "pinId": "d01-s22",
              "contextLabel": "GUIDE-01 · Rule 2.2",
              "text": "2.2 A box that hears nothing leaves its lanterns on low. We moored boat 41 round the bend by herself to try this, and she glowed until breakfast."
            },
            {
              "pinId": "d01-s23",
              "contextLabel": "GUIDE-01 · Rule 2.3",
              "text": "2.3 A crew may put its own lanterns down by hand. The box goes on talking."
            },
            {
              "pinId": "d01-s24",
              "contextLabel": "GUIDE-01 · Rule 2.4",
              "text": "2.4 The small white lamp on each boat is not ours. It has its own battery and its own switch, and we cannot touch it."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "The night",
          "clauses": [
            {
              "pinId": "d01-s31",
              "contextLabel": "GUIDE-01 · Rule 3.1",
              "text": "3.1 The screen stands at Fuller’s Step, which is your weir. If a boat stops, the crews there will see where, and go to her. They keep their hand radios, to talk to the bridge."
            },
            {
              "pinId": "d01-s32",
              "contextLabel": "GUIDE-01 · Rule 3.2",
              "text": "3.2 On 10 June we followed the whole string from start to finish: 39 boats out, and 39 on the screen all evening. I have not often been so happy."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d01-v01",
          "contextLabel": "GUIDE-01 · History 1",
          "text": "Version 3: rule 3.2 added."
        },
        {
          "pinId": "d01-v02",
          "contextLabel": "GUIDE-01 · History 2",
          "text": "Version 2: “node” changed to “boat” throughout. Mr Oddy asked us to."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-02",
      "code": "LIST-02",
      "title": "The June Trial",
      "subtitle": "The string, from the front",
      "categoryLabel": "TRIAL LIST",
      "date": "10 June 2028",
      "author": "Lancelot Oddy",
      "headerNotePin": {
        "pinId": "d02-head",
        "contextLabel": "LIST-02 · Heading",
        "text": "Saturday 10 June 2028, 22:10 to 23:50. Dry, no wind. “Heard” is what Paperfleet had on its screen. The remarks are mine. I counted out loud under the Long Bridge, and we agree. L. Oddy, river marshal."
      },
      "columns": [
        "Landing",
        "Boats, in order",
        "Heard",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d02-w01-c1",
              "contextLabel": "LIST-02 · Row 01 Landing",
              "text": "Mint Steps"
            },
            {
              "pinId": "d02-w01-c2",
              "contextLabel": "LIST-02 · Row 01 Boats, in order",
              "text": "1 The Windmill, 2 The Grand Piano, 3 The Mayor’s Hat, 4 The Teapot, 5 The Whale, 6 The Balloon, 7 The Snail, 8 The Swan."
            },
            {
              "pinId": "d02-w01-c3",
              "contextLabel": "LIST-02 · Row 01 Heard",
              "text": "8"
            },
            {
              "pinId": "d02-w01-c4",
              "contextLabel": "LIST-02 · Row 01 Remarks",
              "text": "8: lanterns down by hand at Tanyard Bend, 9 minutes. White lamp lit throughout. Then all lanterns up, very bright."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d02-w02-c1",
              "contextLabel": "LIST-02 · Row 02 Landing",
              "text": "Chandler’s Landing"
            },
            {
              "pinId": "d02-w02-c2",
              "contextLabel": "LIST-02 · Row 02 Boats, in order",
              "text": "9 The Lighthouse, 10 The Three Owls, 11 The Wedding Cake, 12 The Cuckoo Clock, 14 The Elephant, 15 The Umbrella, 16 The Pineapple, 17 The Moon."
            },
            {
              "pinId": "d02-w02-c3",
              "contextLabel": "LIST-02 · Row 02 Heard",
              "text": "8. Number 13: never heard."
            },
            {
              "pinId": "d02-w02-c4",
              "contextLabel": "LIST-02 · Row 02 Remarks",
              "text": "15: rain inside the umbrella. They meant it."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d02-w03-c1",
              "contextLabel": "LIST-02 · Row 03 Landing",
              "text": "Ferry Stage"
            },
            {
              "pinId": "d02-w03-c2",
              "contextLabel": "LIST-02 · Row 03 Boats, in order",
              "text": "18 The Tall Ship, 19 The Dragon, 20 The Strawberry, 21 The Violin, 22 The Hedgehog, 23 The Helter-Skelter, 24 The Pike, 25 The Crown."
            },
            {
              "pinId": "d02-w03-c3",
              "contextLabel": "LIST-02 · Row 03 Heard",
              "text": "7"
            },
            {
              "pinId": "d02-w03-c4",
              "contextLabel": "LIST-02 · Row 03 Remarks",
              "text": "19: not out, as usual. Boats closed up."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d02-w04-c1",
              "contextLabel": "LIST-02 · Row 04 Landing",
              "text": "Church Landing"
            },
            {
              "pinId": "d02-w04-c2",
              "contextLabel": "LIST-02 · Row 04 Boats, in order",
              "text": "26 The Toadstool, 27 The Rocking Horse, 28 The Bandstand, 29 The Kite, 30 The Peacock, 31 The Boot, 32 The Beehive, 33 The Carousel."
            },
            {
              "pinId": "d02-w04-c3",
              "contextLabel": "LIST-02 · Row 04 Heard",
              "text": "8"
            },
            {
              "pinId": "d02-w04-c4",
              "contextLabel": "LIST-02 · Row 04 Remarks",
              "text": "28: trombone asleep."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d02-w05-c1",
              "contextLabel": "LIST-02 · Row 05 Landing",
              "text": "Cooper’s Yard"
            },
            {
              "pinId": "d02-w05-c2",
              "contextLabel": "LIST-02 · Row 05 Boats, in order",
              "text": "34 The Haystack, 35 The Castle, 36 The Postbox, 37 The Sunflower, 38 The Milk Churn, 39 The Frog, 40 The Cradle, 41 The Empty Chair."
            },
            {
              "pinId": "d02-w05-c3",
              "contextLabel": "LIST-02 · Row 05 Heard",
              "text": "8"
            },
            {
              "pinId": "d02-w05-c4",
              "contextLabel": "LIST-02 · Row 05 Remarks",
              "text": "34: in the reeds, 4 minutes. Crew saw it on the screen and went."
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-03",
      "code": "BOOK-03",
      "title": "The Lid Book",
      "subtitle": "The dragon’s coat, 1953 to 2027",
      "categoryLabel": "SHED BOOK",
      "date": "30 June 2028",
      "author": "Lavinia Biddlestone",
      "meetingLocation": "The dragon’s shed, Tanyard Bend",
      "attendeesPin": {
        "pinId": "d03-who",
        "contextLabel": "BOOK-03 · Keepers",
        "text": "Keturah Biddlestone, then Ernest, now Lavinia. On lid day the town brings its biscuit tins to the door. The tins go home again. The lids stay."
      },
      "agendaItems": [
        {
          "heading": "Keturah, 1953 to 1967",
          "entries": [
            {
              "pinId": "d03-n01",
              "contextLabel": "BOOK-03 · Keturah, 1953 to 1967, Line 1",
              "text": "1953. New coat. 212 lids, assorted, mostly shortbread. Laid from the tail up, each one over the next, the way you would slate a roof."
            },
            {
              "pinId": "d03-n02",
              "contextLabel": "BOOK-03 · Keturah, 1953 to 1967, Line 2",
              "text": "1961. Eleven from the hospital, all the same tin. We did not ask. 340 in all."
            }
          ]
        },
        {
          "heading": "Ernest, 1968 to 1984",
          "entries": [
            {
              "pinId": "d03-n03",
              "contextLabel": "BOOK-03 · Ernest, 1968 to 1984, Line 1",
              "text": "1977. One from the Palace, or says it is. 611 in all."
            },
            {
              "pinId": "d03-n04",
              "contextLabel": "BOOK-03 · Ernest, 1968 to 1984, Line 2",
              "text": "1979. New horn, ash wood. The old one went through the shed roof."
            }
          ]
        },
        {
          "heading": "Lavinia, 1985 to now",
          "entries": [
            {
              "pinId": "d03-n05",
              "contextLabel": "BOOK-03 · Lavinia, 1985 to now, Line 1",
              "text": "1988. Had to climb out of her for the cricket. 804 in all."
            },
            {
              "pinId": "d03-n06",
              "contextLabel": "BOOK-03 · Lavinia, 1985 to now, Line 2",
              "text": "1994. L. O. knows her colour. Not from me. In August, one lid on the step. No name. 902 in all."
            },
            {
              "pinId": "d03-n07",
              "contextLabel": "BOOK-03 · Lavinia, 1985 to now, Line 3",
              "text": "2027. One on the step. No name. Same as every August since. 1,306 in all. No room left below the neck."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d03-a01",
          "contextLabel": "BOOK-03 · Action 1",
          "text": "Lid day is Sunday 6 August 2028. Borrow the big kettle."
        },
        {
          "pinId": "d03-a02",
          "contextLabel": "BOOK-03 · Action 2",
          "text": "Batteries for the wireless, before the cricket starts."
        },
        {
          "pinId": "d03-a03",
          "contextLabel": "BOOK-03 · Action 3",
          "text": "Nobody to see her before the night. That includes the Mayor."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "FORMS-04",
      "title": "Entry Forms",
      "subtitle": "Six of the forty, for June and September",
      "categoryLabel": "ENTRY FORMS",
      "date": "15 May 2028",
      "author": "Lancelot Oddy",
      "headerNotePin": {
        "pinId": "d04-head",
        "contextLabel": "FORMS-04 · Heading",
        "text": "Each crew says what its boat is made of, where the Paperfleet box will go, and what else I ought to know. These stay in my tin until the parade is over. L. Oddy, Monday 15 May 2028."
      },
      "columns": [
        "Boat",
        "What the crew wrote",
        "Marshal’s note"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d04-w01-c1",
              "contextLabel": "FORMS-04 · Row 01 Boat",
              "text": "1 The Windmill"
            },
            {
              "pinId": "d04-w01-c2",
              "contextLabel": "FORMS-04 · Row 01 What the crew wrote",
              "text": "Willow and oiled paper. Box under the seat. Grown men cry at her and say that it is the paraffin."
            },
            {
              "pinId": "d04-w01-c3",
              "contextLabel": "FORMS-04 · Row 01 Marshal’s note",
              "text": "It is not the paraffin."
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d04-w02-c1",
              "contextLabel": "FORMS-04 · Row 02 Boat",
              "text": "8 The Swan"
            },
            {
              "pinId": "d04-w02-c2",
              "contextLabel": "FORMS-04 · Row 02 What the crew wrote",
              "text": "Willow and paper. Box in the tail. In June the gentleman at the oars wishes to ask the lady at the tiller a question at the second bend, and would like it dark. She does not know. If she says yes, we shall put everything on."
            },
            {
              "pinId": "d04-w02-c3",
              "contextLabel": "FORMS-04 · Row 02 Marshal’s note",
              "text": "White lamp stays lit. Good luck to him."
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d04-w03-c1",
              "contextLabel": "FORMS-04 · Row 03 Boat",
              "text": "19 The Dragon"
            },
            {
              "pinId": "d04-w03-c2",
              "contextLabel": "FORMS-04 · Row 03 What the crew wrote",
              "text": "Made of: see the Keeper. June: resting. September: box to go in her belly, in the dry."
            },
            {
              "pinId": "d04-w03-c3",
              "contextLabel": "FORMS-04 · Row 03 Marshal’s note",
              "text": "Have not seen. Have not asked."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d04-w04-c1",
              "contextLabel": "FORMS-04 · Row 04 Boat",
              "text": "28 The Bandstand"
            },
            {
              "pinId": "d04-w04-c2",
              "contextLabel": "FORMS-04 · Row 04 What the crew wrote",
              "text": "Willow, canvas and five musicians. Box in the bass drum. We play when the last boat is under the Long Bridge, and not before."
            },
            {
              "pinId": "d04-w04-c3",
              "contextLabel": "FORMS-04 · Row 04 Marshal’s note",
              "text": "Not a note. That includes the drum."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d04-w05-c1",
              "contextLabel": "FORMS-04 · Row 05 Boat",
              "text": "34 The Haystack"
            },
            {
              "pinId": "d04-w05-c2",
              "contextLabel": "FORMS-04 · Row 05 What the crew wrote",
              "text": "Real hay on willow. Box in a wool sock."
            },
            {
              "pinId": "d04-w05-c3",
              "contextLabel": "FORMS-04 · Row 05 Marshal’s note",
              "text": "Steers like hay. Keep her off the reeds above Fuller’s Step."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d04-w06-c1",
              "contextLabel": "FORMS-04 · Row 06 Boat",
              "text": "41 The Empty Chair"
            },
            {
              "pinId": "d04-w06-c2",
              "contextLabel": "FORMS-04 · Row 06 What the crew wrote",
              "text": "As in 1919: a punt, a kitchen chair, a lantern, and nobody in the chair. Box under it."
            },
            {
              "pinId": "d04-w06-c3",
              "contextLabel": "FORMS-04 · Row 06 Marshal’s note",
              "text": "Last. Nobody speaks until she is through."
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-05",
      "code": "MAIL-05",
      "title": "Two Small Questions",
      "subtitle": "Osierworks and the Society",
      "categoryLabel": "EMAIL",
      "date": "14 June 2028",
      "author": "Tilda Farncombe-Reid",
      "messages": [
        {
          "messageId": "m01",
          "from": "Lowell Quickenden, Osierworks",
          "to": "Tilda Farncombe-Reid, Lantern Society",
          "sentAt": "12 June 2028, 09:30",
          "subject": "Two small questions",
          "headerPin": {
            "pinId": "d05-m01-h",
            "contextLabel": "MAIL-05 · Email 1 Heading",
            "text": "Lowell Quickenden, Osierworks to Tilda Farncombe-Reid, Lantern Society, 12 June 2028, 09:30. Subject: Two small questions"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m01-p01",
              "contextLabel": "MAIL-05 · Email 1, Paragraph 1",
              "text": "Thank you for Saturday, and for the cake. 39 out of 39. When I was twelve, my brother and I lost a canoe on a river at night, and it was an hour before anybody knew where to look for him. He is quite well. It is why I make these."
            },
            {
              "pinId": "d05-m01-p02",
              "contextLabel": "MAIL-05 · Email 1, Paragraph 2",
              "text": "Two small questions. The screen keeps a line for number 13, and nothing has ever come from it. And is there anything about boat 19 that we should know?"
            }
          ],
          "signature": "Lowell Quickenden"
        },
        {
          "messageId": "m02",
          "from": "Tilda Farncombe-Reid, Lantern Society",
          "to": "Lowell Quickenden, Osierworks",
          "sentAt": "13 June 2028, 10:15",
          "subject": "RE: Two small questions",
          "headerPin": {
            "pinId": "d05-m02-h",
            "contextLabel": "MAIL-05 · Email 2 Heading",
            "text": "Tilda Farncombe-Reid, Lantern Society to Lowell Quickenden, Osierworks, 13 June 2028, 10:15. Subject: RE: Two small questions"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m02-p01",
              "contextLabel": "MAIL-05 · Email 2, Paragraph 1",
              "text": "There is no 13. We go from 12 to 14, and have since a wet night in 1951. Everybody could swim."
            },
            {
              "pinId": "d05-m02-p02",
              "contextLabel": "MAIL-05 · Email 2, Paragraph 2",
              "text": "As to boat 19, she is very beautiful. I am afraid that I cannot minute any more than that. The Keeper is my godmother."
            },
            {
              "pinId": "d05-m02-p03",
              "contextLabel": "MAIL-05 · Email 2, Paragraph 3",
              "text": "From my minutes for Saturday: “Warm. Smell of mint, then of the old tannery. At 22:51, applause from the bank at Tanyard Bend. Mr Oddy reached 39, sighed, and said that it is always 39 in June.”"
            }
          ],
          "signature": "Tilda Farncombe-Reid, Secretary"
        },
        {
          "messageId": "m03",
          "from": "Lowell Quickenden, Osierworks",
          "to": "Tilda Farncombe-Reid, Lantern Society",
          "sentAt": "14 June 2028, 08:50",
          "subject": "RE: Two small questions",
          "headerPin": {
            "pinId": "d05-m03-h",
            "contextLabel": "MAIL-05 · Email 3 Heading",
            "text": "Lowell Quickenden, Osierworks to Tilda Farncombe-Reid, Lantern Society, 14 June 2028, 08:50. Subject: RE: Two small questions"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m03-p01",
              "contextLabel": "MAIL-05 · Email 3, Paragraph 1",
              "text": "Thank you. I should not dream of asking twice. I have put her down as a boat like the others, and left her box on the step of the shed with a card."
            }
          ],
          "signature": "Lowell Quickenden"
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Crews’ entry forms",
      "providerName": "Lancelot Oddy’s tin",
      "description": "What six of the crews told the river marshal about their boats in May. Osierworks has not seen them.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Letters after the trial",
      "providerName": "Tilda Farncombe-Reid",
      "description": "In the week after 10 June, Osierworks asks the Secretary about two numbers on the list. She answers with a piece of her minutes.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Lavinia Biddlestone",
      "role": "Keeper of the Dragon",
      "organisation": "The Teaselbridge Lantern Society",
      "location": "On a kitchen chair, outside the shed",
      "look": { "skin": 2, "hair": "bun", "tone": "grey", "top": "apron", "colour": "red", "face": "round", "lines": true },
      "bio": "Retired school cook, 68. The third Keeper in her family. Her hands are nicked all over.",
      "openingLine": "Sit there, where you cannot see in. There is shortbread. There is always shortbread.",
      "defaultPinReaction": "You would have to ask somebody who goes out more.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03"
        ],
        "reaction": "That is my book. I am afraid that it is all I know, written down."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Why does nobody see her before September?",
          "response": "The first boats were for people who had not come home from the war. My grandmother wanted one thing on that river that nobody was ready for. If you have seen her in June, you are ready for her. So she stays in, and I say that she is resting.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Lavinia Biddlestone on the Secret"
        },
        {
          "id": "p01-q02",
          "prompt": "What did you do with the box from Osierworks?",
          "response": "It was on the step in a bag, with a very civil card. “Somewhere dry, please,” it said. So it goes in her belly, right down under the lids. She has not let a drop in since 1985.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Lavinia Biddlestone on the Box"
        },
        {
          "id": "p01-q03",
          "prompt": "Who will keep her after you?",
          "response": "Nobody has asked me that. I have no children, and Tilda cannot keep a secret off her face. You need somebody who can know a thing for years and not say it. I have not told the Society. Have some more shortbread.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Lavinia Biddlestone on the Next Keeper"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d02-w03-c1",
            "d02-w03-c2",
            "d02-w03-c3",
            "d02-w03-c4",
            "d03-n01",
            "d03-n05",
            "d03-a03",
            "d04-w03-c1",
            "d04-w03-c2",
            "d04-w03-c3",
            "d05-m02-p02",
            "d05-m03-p01"
          ],
          "reaction": "You have read the book, so you may as well know. I lay every lid over the edge of the next, and no light gets in or out. The cricket will not come in either. I sit by her nose with the door open a crack, and I tell her the score.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Lavinia Biddlestone shown the Dragon",
          "early": {
            "questionId": "p01-q01",
            "reaction": "She was resting.",
            "reactionPinId": "p01-r01-early",
            "reactionContextLabel": "INT · Lavinia Biddlestone shown the Dragon, First Reply"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d01-s12",
            "d01-s14",
            "d01-s15",
            "d01-s11",
            "d01-s23"
          ],
          "reaction": "It talks? Nobody told me that it had to talk. I was told to keep it dry.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Lavinia Biddlestone shown the Guide"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d03-n06",
            "d03-n07"
          ],
          "reaction": "Lancelot guessed her colour out loud in the Bell Inn, in front of people, and I have not spoken to him about her since. He has left a lid every August for thirty-four years. They are all on her left side, because that is where he stands to count.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Lavinia Biddlestone shown the Lid on the Step"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d02-w01-c1",
            "d02-w01-c2",
            "d02-w01-c3",
            "d02-w01-c4",
            "d04-w02-c1",
            "d04-w02-c2",
            "d04-w02-c3",
            "d05-m02-p03"
          ],
          "reaction": "I heard the clapping from in here. I said to her, “Somebody has said yes.”",
          "reactionPinId": "p01-r04-pin",
          "reactionContextLabel": "INT · Lavinia Biddlestone shown the Swan"
        },
        {
          "id": "p01-r05",
          "triggerPinIds": [
            "d02-w02-c1",
            "d02-w02-c2",
            "d02-w02-c3",
            "d02-w02-c4",
            "d05-m01-p02",
            "d05-m02-p01"
          ],
          "reaction": "There has been no 13 since 1951. My grandmother was in it. She walked home dripping and rubbed out the number.",
          "reactionPinId": "p01-r05-pin",
          "reactionContextLabel": "INT · Lavinia Biddlestone shown Number 13"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that a box that hears nothing leaves its lanterns on low."
      },
      {
        "id": "c-02",
        "text": "The supplier says that a crew can put its own lanterns down by hand."
      },
      {
        "id": "c-03",
        "text": "The supplier says that it has followed the whole string from start to finish."
      },
      {
        "id": "c-04",
        "text": "The supplier says that it has no control over the small white lamps."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Nothing has ever been heard from number 13."
      },
      {
        "id": "e-02",
        "text": "One boat ran into the reeds on a dry night with no wind."
      },
      {
        "id": "e-03",
        "text": "One crew put its own lanterns out at Tanyard Bend."
      },
      {
        "id": "e-04",
        "text": "The trial was held with one boat missing, and the gap was closed."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Boats could reach the weir with no light on them at all."
      },
      {
        "id": "m-02",
        "text": "Crews at the weir could be watching a screen with most of the boats missing."
      },
      {
        "id": "m-03",
        "text": "Help could be sent to look for a boat that does not exist."
      },
      {
        "id": "m-04",
        "text": "Somebody on the bank could take charge of the lanterns."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A second trial has all forty boats in their places, and all forty on the screen from the first landing to the meadow, before 1 September."
    },
    {
      "id": "k-02",
      "text": "Every part of Paperfleet is tested thoroughly, and Osierworks puts right whatever it finds."
    },
    {
      "id": "k-03",
      "text": "If any boat is off the screen for a minute, the crews are told by radio at once, and we hear this tried before 1 September."
    },
    {
      "id": "k-04",
      "text": "No crew can put its own lanterns down on the night, and we are shown this before 1 September."
    },
    {
      "id": "k-05",
      "text": "Osierworks finds out why number 13 is silent, and tells us in writing before 1 September."
    },
    {
      "id": "k-06",
      "text": "Our marshal sees each box heard by the next boat, with every boat fitted out as she will be on the night, before 1 September."
    }
  ],
  "encodedSolution": "dd1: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"
};
