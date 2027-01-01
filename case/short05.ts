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
          "text": "Customer and vehicle copies"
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
              "text": "Open and empty all items of furniture before sale. Return contents to the customer."
            },
            {
              "pinId": "d01-s02",
              "contextLabel": "PLAN-01 · 1.2 Furniture",
              "text": "Dispose of the remaining furniture through the company’s Saturday sale."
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
              "text": "Remove and shred every computer drive. Issue the customer a certificate listing each drive number."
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
              "text": "Clearance is performed by two employees using a company vehicle. No customer property is transferred to another firm for clearance."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d01-v01",
          "contextLabel": "PLAN-01 · History 1",
          "text": "Version 9, July 2027. Vehicle replaced. Procedure unchanged."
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
