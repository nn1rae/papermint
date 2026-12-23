import type { CaseDefinition } from '../src/engine/types';

export const SHORT_05: CaseDefinition = {
  "isShort": true,
  "isFunny": true,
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
      "tileAccent": "amber",
      "portraitVariant": 6,
      "bio": "Has carried furniture down other people’s stairs for 26 years.",
      "openingLine": "Come in. Take the good throne. The buyer has not been back for it.",
      "defaultPinReaction": "That is all in order. I would show you, but it is under a billiard table.",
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
          "reactionContextLabel": "INT · Norris Haddlesby shown the Wardrobe"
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
