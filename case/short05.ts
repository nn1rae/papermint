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
