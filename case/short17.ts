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
      "tileAccent": "coral",
      "portraitVariant": 4,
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
            "d01-s11"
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
