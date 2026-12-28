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
