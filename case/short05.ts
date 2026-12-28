import type { CaseDefinition } from '../src/engine/types';

export const SHORT_05: CaseDefinition = {
  "isShort": true,
  "schedule": {
    "days": [
      "THURSDAY"
    ],
    "slotsPerDay": 2,
    "slotLabels": [
      "MORNING",
      "AFTERNOON"
    ]
  },
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03"
  ],
  "id": "heftmoor-clearance-2027",
  "title": "The Wardrobe Was Locked When We Sold It",
  "clientOrganisation": "The Doublet Room",
  "clientSector": "Theatre costume hire",
  "supplierName": "Heftmoor Clearance Ltd",
  "proposedService": "Clearing out the old store: furniture, papers and nine computers",
  "dataHeldSummary": "Measurement cards for 3,400 actors, with home addresses and allergies, somewhere in the furniture",
  "contractValueSummary": "£2,300, once",
  "decisionDeadlineSummary": "Thursday 8 July 2027, 17:00",
  "briefLeadText": "We move on Monday. There are nine dead computers, eleven wardrobes and a great many drawers, and the cards for every actor we have ever measured are in there somewhere. Actors forgive most things, but not a published waist. Heftmoor cleared a playhouse in May. See how that went.",
  "managerName": "Drusilla Penhallet",
  "managerRole": "Wardrobe Mistress",
  "places": [
    {
      "id": "place-01",
      "name": "The Doublet Room",
      "kindLabel": "COSTUME STORE · 3 FLOORS",
      "city": "Much Pelling",
      "summary": "Nine thousand costumes and one working lift, which is also a costume rail.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-02",
      "name": "Heftmoor’s Yard",
      "kindLabel": "SUPPLIER · TWO PEOPLE, ONE VAN",
      "city": "Pontefract",
      "summary": "A shed, a shredder and a sale on the last Saturday of the month.",
      "tileAccent": "amber"
    }
  ],
  "documents": [
    {
      "kind": "policy",
      "id": "doc-01",
      "code": "PLAN-01",
      "title": "How We Clear a Building",
      "subtitle": "Given to every customer by Heftmoor",
      "categoryLabel": "WORKING RULES",
      "date": "1 July 2027",
      "author": "Norris Haddlesby",
      "docControl": {
        "versionPin": {
          "pinId": "d01-dc1",
          "contextLabel": "PLAN-01 · Version",
          "text": "Version 9, 1 July 2027"
        },
        "ownerPin": {
          "pinId": "d01-dc2",
          "contextLabel": "PLAN-01 · Owner",
          "text": "Norris Haddlesby, Owner"
        },
        "reviewCyclePin": {
          "pinId": "d01-dc3",
          "contextLabel": "PLAN-01 · Review",
          "text": "Read again every July"
        },
        "classificationPin": {
          "pinId": "d01-dc4",
          "contextLabel": "PLAN-01 · Who It Is For",
          "text": "For customers, and for the wall of the van"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Furniture",
          "clauses": [
            {
              "pinId": "d01-s01",
              "contextLabel": "PLAN-01 · 1.1 Furniture",
              "text": "We open and empty every piece before we sell it. Whatever we find inside goes back to you."
            },
            {
              "pinId": "d01-s02",
              "contextLabel": "PLAN-01 · 1.2 Furniture",
              "text": "What is left goes in our own Saturday sale."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Computers",
          "clauses": [
            {
              "pinId": "d01-s03",
              "contextLabel": "PLAN-01 · 2.1 Computers",
              "text": "The drive is the part that keeps the files. We take out every one and shred it. You get a certificate with the number of each one."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Papers",
          "clauses": [
            {
              "pinId": "d01-s04",
              "contextLabel": "PLAN-01 · 3.1 Papers",
              "text": "Loose papers go into locked sacks and are pulped the same week."
            }
          ]
        },
        {
          "number": "4.",
          "heading": "People",
          "clauses": [
            {
              "pinId": "d01-s05",
              "contextLabel": "PLAN-01 · 4.1 People",
              "text": "It is the two of us and our own van. We do not pass your things to another firm."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d01-v01",
          "contextLabel": "PLAN-01 · History 1",
          "text": "Version 9, July 2027: new van. Nothing else changed."
        },
        {
          "pinId": "d01-v02",
          "contextLabel": "PLAN-01 · History 2",
          "text": "Version 8, January 2026: the shredder now has a guard."
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-02",
      "code": "CERT-02",
      "title": "Shredding Certificate",
      "subtitle": "For the Gantry Street Playhouse",
      "categoryLabel": "CERTIFICATE",
      "date": "20 May 2027",
      "author": "Norris Haddlesby",
      "issuerName": "Heftmoor Clearance Ltd",
      "standardTitle": "Certificate of Shredding",
      "certificateNumberPin": {
        "pinId": "d02-p01",
        "contextLabel": "CERT-02 · Number",
        "text": "HC-0231"
      },
      "registeredEntityPin": {
        "pinId": "d02-p02",
        "contextLabel": "CERT-02 · Customer",
        "text": "The customer is the Gantry Street Playhouse."
      },
      "scopeStatementPin": {
        "pinId": "d02-p03",
        "contextLabel": "CERT-02 · Drives",
        "text": "Six computer drives, shredded. Their numbers are 4417, 4418, 4421, 4430, 4431 and 4436."
      },
      "coveredLocationsPin": {
        "pinId": "d02-p04",
        "contextLabel": "CERT-02 · Place",
        "text": "Heftmoor’s yard, Pontefract."
      },
      "validityDatesPin": {
        "pinId": "d02-p05",
        "contextLabel": "CERT-02 · Dates",
        "text": "Collected on Tuesday 18 May 2027. Four sacks of papers pulped on Wednesday 19 May. Drives shredded on Thursday 20 May."
      },
      "accreditationNotePin": {
        "pinId": "d02-p06",
        "contextLabel": "CERT-02 · Remarks",
        "text": "Seven computers were collected."
      },
      "signatory": "Norris Haddlesby"
    },
    {
      "kind": "register",
      "id": "doc-03",
      "code": "SALE-03",
      "title": "Saturday Sale",
      "subtitle": "Heftmoor’s yard, 29 May 2027",
      "categoryLabel": "SALE LIST",
      "date": "29 May 2027",
      "author": "Norris Haddlesby",
      "headerNotePin": {
        "pinId": "d03-head",
        "contextLabel": "SALE-03 · Heading",
        "text": "Everything is sold as you see it. Bring your own rope."
      },
      "columns": [
        "Lot",
        "What it is",
        "Came from",
        "Sold for"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d03-w01-c1",
              "contextLabel": "SALE-03 · Row 01 Lot",
              "text": "11"
            },
            {
              "pinId": "d03-w01-c2",
              "contextLabel": "SALE-03 · Row 01 What it is",
              "text": "Chaise longue, red. Has been fainted on."
            },
            {
              "pinId": "d03-w01-c3",
              "contextLabel": "SALE-03 · Row 01 Came from",
              "text": "Gantry Street Playhouse"
            },
            {
              "pinId": "d03-w01-c4",
              "contextLabel": "SALE-03 · Row 01 Sold for",
              "text": "£85"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d03-w02-c1",
              "contextLabel": "SALE-03 · Row 02 Lot",
              "text": "12"
            },
            {
              "pinId": "d03-w02-c2",
              "contextLabel": "SALE-03 · Row 02 What it is",
              "text": "Pike in a glass case. Answers to Gerald."
            },
            {
              "pinId": "d03-w02-c3",
              "contextLabel": "SALE-03 · Row 02 Came from",
              "text": "A dentist"
            },
            {
              "pinId": "d03-w02-c4",
              "contextLabel": "SALE-03 · Row 02 Sold for",
              "text": "£40"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d03-w03-c1",
              "contextLabel": "SALE-03 · Row 03 Lot",
              "text": "13"
            },
            {
              "pinId": "d03-w03-c2",
              "contextLabel": "SALE-03 · Row 03 What it is",
              "text": "Wardrobe, oak, very large. Bring friends. Rustles when tilted."
            },
            {
              "pinId": "d03-w03-c3",
              "contextLabel": "SALE-03 · Row 03 Came from",
              "text": "Gantry Street Playhouse"
            },
            {
              "pinId": "d03-w03-c4",
              "contextLabel": "SALE-03 · Row 03 Sold for",
              "text": "£120"
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d03-w04-c1",
              "contextLabel": "SALE-03 · Row 04 Lot",
              "text": "14"
            },
            {
              "pinId": "d03-w04-c2",
              "contextLabel": "SALE-03 · Row 04 What it is",
              "text": "Filing cabinet, four drawers. All opened. Empty, but smells of mints."
            },
            {
              "pinId": "d03-w04-c3",
              "contextLabel": "SALE-03 · Row 04 Came from",
              "text": "Gantry Street Playhouse"
            },
            {
              "pinId": "d03-w04-c4",
              "contextLabel": "SALE-03 · Row 04 Sold for",
              "text": "£15"
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d03-w05-c1",
              "contextLabel": "SALE-03 · Row 05 Lot",
              "text": "15"
            },
            {
              "pinId": "d03-w05-c2",
              "contextLabel": "SALE-03 · Row 05 What it is",
              "text": "Two thrones. One is comfortable."
            },
            {
              "pinId": "d03-w05-c3",
              "contextLabel": "SALE-03 · Row 05 Came from",
              "text": "Gantry Street Playhouse"
            },
            {
              "pinId": "d03-w05-c4",
              "contextLabel": "SALE-03 · Row 05 Sold for",
              "text": "£60"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-04",
      "code": "LOAD-04",
      "title": "Collection Sheet",
      "subtitle": "Gantry Street Playhouse",
      "categoryLabel": "COLLECTION SHEET",
      "date": "18 May 2027",
      "author": "Gantry Street stage door",
      "headerNotePin": {
        "pinId": "d04-head",
        "contextLabel": "LOAD-04 · Heading",
        "text": "What Norris and his nephew put into Heftmoor’s van on Tuesday 18 May 2027, checked off at the stage door."
      },
      "columns": [
        "Item",
        "Notes from the stage door"
      ],
      "rows": [
        {
          "rowId": "row-01",
          "cells": [
            {
              "pinId": "d04-w01-c1",
              "contextLabel": "LOAD-04 · Row 01 Item",
              "text": "Computers 1 to 3"
            },
            {
              "pinId": "d04-w01-c2",
              "contextLabel": "LOAD-04 · Row 01 Notes from the stage door",
              "text": "Drives 4417, 4418 and 4421"
            }
          ]
        },
        {
          "rowId": "row-02",
          "cells": [
            {
              "pinId": "d04-w02-c1",
              "contextLabel": "LOAD-04 · Row 02 Item",
              "text": "Computers 4 to 6"
            },
            {
              "pinId": "d04-w02-c2",
              "contextLabel": "LOAD-04 · Row 02 Notes from the stage door",
              "text": "Drives 4430, 4431 and 4436"
            }
          ]
        },
        {
          "rowId": "row-03",
          "cells": [
            {
              "pinId": "d04-w03-c1",
              "contextLabel": "LOAD-04 · Row 03 Item",
              "text": "Computer 7"
            },
            {
              "pinId": "d04-w03-c2",
              "contextLabel": "LOAD-04 · Row 03 Notes from the stage door",
              "text": "Painted plywood. Made for “Murder on the Mainframe”. Nothing inside but a brick."
            }
          ]
        },
        {
          "rowId": "row-04",
          "cells": [
            {
              "pinId": "d04-w04-c1",
              "contextLabel": "LOAD-04 · Row 04 Item",
              "text": "Wardrobe, oak"
            },
            {
              "pinId": "d04-w04-c2",
              "contextLabel": "LOAD-04 · Row 04 Notes from the stage door",
              "text": "From the casting office. Locked. Key to follow by post."
            }
          ]
        },
        {
          "rowId": "row-05",
          "cells": [
            {
              "pinId": "d04-w05-c1",
              "contextLabel": "LOAD-04 · Row 05 Item",
              "text": "Filing cabinet"
            },
            {
              "pinId": "d04-w05-c2",
              "contextLabel": "LOAD-04 · Row 05 Notes from the stage door",
              "text": "Unlocked. Sweets in the third drawer, please help yourselves."
            }
          ]
        },
        {
          "rowId": "row-06",
          "cells": [
            {
              "pinId": "d04-w06-c1",
              "contextLabel": "LOAD-04 · Row 06 Item",
              "text": "Chaise longue and two thrones"
            },
            {
              "pinId": "d04-w06-c2",
              "contextLabel": "LOAD-04 · Row 06 Notes from the stage door",
              "text": "All signed for."
            }
          ]
        },
        {
          "rowId": "row-07",
          "cells": [
            {
              "pinId": "d04-w07-c1",
              "contextLabel": "LOAD-04 · Row 07 Item",
              "text": "Loose papers"
            },
            {
              "pinId": "d04-w07-c2",
              "contextLabel": "LOAD-04 · Row 07 Notes from the stage door",
              "text": "Four sacks, locked before they left."
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-05",
      "code": "MAIL-05",
      "title": "After the Sale",
      "subtitle": "A buyer and Heftmoor",
      "categoryLabel": "EMAIL",
      "date": "2 June 2027",
      "author": "Alban Threlkettle",
      "messages": [
        {
          "messageId": "m01",
          "from": "Alban Threlkettle",
          "to": "Norris Haddlesby, Heftmoor",
          "sentAt": "1 June 2027, 18:40",
          "subject": "Lot 13",
          "headerPin": {
            "pinId": "d05-m01-h",
            "contextLabel": "MAIL-05 · Email 1 Heading",
            "text": "Alban Threlkettle to Norris Haddlesby, Heftmoor, 1 June 2027, 18:40. Subject: Lot 13"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m01-p01",
              "contextLabel": "MAIL-05 · Email 1, Paragraph 1",
              "text": "I am very happy with the wardrobe. My neighbour is good with locks, and it is open at last."
            },
            {
              "pinId": "d05-m01-p02",
              "contextLabel": "MAIL-05 · Email 1, Paragraph 2",
              "text": "It is full of audition cards, 1983 to 2019, in alphabetical order. They have home addresses, telephone numbers and remarks. One says “Good legs. Not to be trusted with a sword.” I stopped when I came to my own dentist."
            },
            {
              "pinId": "d05-m01-p03",
              "contextLabel": "MAIL-05 · Email 1, Paragraph 3",
              "text": "What would you like me to do with them?"
            }
          ],
          "signature": "A. Threlkettle"
        },
        {
          "messageId": "m02",
          "from": "Norris Haddlesby, Heftmoor",
          "to": "Alban Threlkettle",
          "sentAt": "2 June 2027, 08:15",
          "subject": "RE: Lot 13",
          "headerPin": {
            "pinId": "d05-m02-h",
            "contextLabel": "MAIL-05 · Email 2 Heading",
            "text": "Norris Haddlesby, Heftmoor to Alban Threlkettle, 2 June 2027, 08:15. Subject: RE: Lot 13"
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m02-p01",
              "contextLabel": "MAIL-05 · Email 2, Paragraph 1",
              "text": "The wardrobe was locked when we sold it, so what is in it is yours. They will burn nicely."
            },
            {
              "pinId": "d05-m02-p02",
              "contextLabel": "MAIL-05 · Email 2, Paragraph 2",
              "text": "The key came this morning from the playhouse. You may as well have it. I have not mentioned the cards to them. They have enough on."
            }
          ],
          "signature": "Norris"
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Collection sheet for the playhouse",
      "providerName": "Gantry Street, stage door",
      "description": "What went into the van on 18 May.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Emails from a buyer",
      "providerName": "Alban Threlkettle",
      "description": "What was said after the May sale.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Norris Haddlesby",
      "role": "Owner",
      "organisation": "Heftmoor Clearance Ltd",
      "location": "The yard, Pontefract",
      "look": { "skin": 2, "hair": "bald", "tone": "grey", "top": "overalls", "colour": "blue", "face": "square", "beard": "moustache", "lines": true },
      "bio": "Has carried furniture down other people’s stairs for 26 years.",
      "openingLine": "Come in. Take the good throne. The buyer has not been back for it.",
      "defaultPinReaction": "I would have to look that up, and the book is under a billiard table.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "What do you do when a piece is locked?",
          "response": "Ask for the key. If the key is slow, it goes in the sale as it stands. You do not take a crowbar to oak.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Norris Haddlesby on Locks"
        },
        {
          "id": "p01-q02",
          "prompt": "What happened to the seventh computer?",
          "response": "It is on my desk. It is plywood. It has a lovely keyboard, and visitors do try.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Norris Haddlesby on the Seventh Computer"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d03-w03-c1",
            "d03-w03-c2",
            "d01-s01",
            "d04-w04-c1",
            "d04-w04-c2"
          ],
          "reaction": "I gave it a tilt. It rustled, and I thought tissue paper. Theatre people wrap everything.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Norris Haddlesby shown the Wardrobe",
          "early": {
            "questionId": "p01-q01",
            "reaction": "We shift a lot of furniture, and it all gets the same treatment. You would have to see the yard on a busy day. Are you comfortable in that throne?",
            "reactionPinId": "p01-r01-pin2",
            "reactionContextLabel": "INT · Norris Haddlesby shown the Lot"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d05-m01-p02",
            "d05-m02-p01",
            "d05-m02-p02"
          ],
          "reaction": "I ought to have rung the playhouse. I kept meaning to. It gets harder to ring somebody every day that you have not.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Norris Haddlesby shown the Cards"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that it takes out and shreds every computer drive."
      },
      {
        "id": "c-02",
        "text": "The supplier says that loose papers go into locked sacks and are pulped the same week."
      },
      {
        "id": "c-03",
        "text": "The supplier says that it never passes a customer’s things to another firm."
      },
      {
        "id": "c-04",
        "text": "The supplier says that it opens and empties every piece of furniture before selling it."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "The seventh computer left the playhouse with a drive that nobody shredded."
      },
      {
        "id": "e-02",
        "text": "A second firm drove the van to the playhouse and ran the Saturday sale."
      },
      {
        "id": "e-03",
        "text": "The filing cabinet went to its buyer with letters in the third drawer."
      },
      {
        "id": "e-04",
        "text": "The oak wardrobe went to its buyer before anybody at the yard had looked inside."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Old files could be read by whoever plugs the machine in."
      },
      {
        "id": "m-02",
        "text": "Private papers can go home with a stranger, and the people named in them may never be told."
      },
      {
        "id": "m-03",
        "text": "Sacks of paper could sit in a yard for weeks, where anyone could read them."
      },
      {
        "id": "m-04",
        "text": "The customer would not know who had its things, or whom to ring."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Every locked piece is opened in front of us, or it stays here, before the van is loaded."
    },
    {
      "id": "k-02",
      "text": "Heftmoor gives us a signed list of what was in each piece, before any of it is offered for sale."
    },
    {
      "id": "k-03",
      "text": "Heftmoor treats anything private with proper respect, and tells us if something important comes up."
    },
    {
      "id": "k-04",
      "text": "Heftmoor uses only its own van and its own two people, named to us before the van is loaded."
    },
    {
      "id": "k-05",
      "text": "The certificate lists every drive by number, checked against the collection sheet, before we pay."
    },
    {
      "id": "k-06",
      "text": "The playhouse confirms to us in writing that it knows of everything found in its furniture, before anything of ours is collected."
    }
  ],
  "encodedSolution": "dd1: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"
};
