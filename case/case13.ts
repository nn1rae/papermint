import type { CaseDefinition } from '../src/engine/types';

export const CASE_13: CaseDefinition = {
  "id": "whoseley-gorilla-2028",
  "title": "The Gorilla Has Until Friday",
  "clientOrganisation": "Eskerby & Marlbeck Railway",
  "clientSector": "Regional railway, lost property",
  "supplierName": "Hollowpeg Ltd",
  "proposedService": "Whoseley: photographs lost property, matches it to claims, and releases what nobody claims in 90 days",
  "dataHeldSummary": "9,486 claims in people’s own words, their names and numbers, and pictures of everything they left on a train",
  "contractValueSummary": "£57,600 over three years",
  "decisionDeadlineSummary": "Friday 12 May 2028, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "In the old refreshment room at Eskerby Junction there are 1,904 lost things and a dead tea urn. One of them is a toy gorilla the size of a man. He has been here for eighty-five days, nobody has come for him, and the staff have started having lunch with him. The railway is buying a system that finds owners, and gives away what it cannot place. His van is loaded on Friday.",
  "managerName": "Iorwerth Peckover",
  "managerRole": "Commercial Manager",
  "schedule": {
    "days": [
      "MONDAY",
      "TUESDAY",
      "WEDNESDAY",
      "THURSDAY",
      "FRIDAY"
    ],
    "slotsPerDay": 3,
    "slotLabels": [
      "09:00 BLINDS UP",
      "12:30 SANDWICHES",
      "15:00 KETTLE ON"
    ]
  },
  "midweek": {
    "kind": "late_file",
    "requestId": "req-15",
    "email": {
      "subject": "The library at Outhersea has sent the album",
      "body": [
        "The library at Outhersea has sent the album that we asked for. It is old postcards of the promenade, for the walls of the coffee shop. It is on the list with the other papers.",
        "It costs the same as any file of its size. Whether it is worth your time is for you to judge."
      ]
    }
  },
  "places": [
    {
      "id": "place-01",
      "name": "The buffet",
      "kindLabel": "LOST PROPERTY · PLATFORM 2",
      "city": "Eskerby Junction",
      "summary": "Marble, brass hooks and 1,904 guests. Smells of tea, wet wool and lavender.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "The promenade",
      "kindLabel": "WHERE THE LINE ENDS",
      "city": "Outhersea",
      "summary": "Vinegar, gulls and a letters desk that answers everything within three days.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-03",
      "name": "The five halts",
      "kindLabel": "A BENCH EACH",
      "city": "Along the line",
      "summary": "No staff, no shelter to speak of. Mr Ferrabee looks under all five benches.",
      "tileAccent": "amber"
    },
    {
      "id": "place-04",
      "name": "Hollowpeg",
      "kindLabel": "SUPPLIER",
      "city": "Leeds",
      "summary": "Nine people over a shoe repairer. One of them is the data engineer.",
      "tileAccent": "coral"
    }
  ],
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03",
    "doc-04",
    "doc-05",
    "doc-06",
    "doc-07",
    "doc-08",
    "doc-09"
  ],
  "documents": [
    {
      "id": "doc-01",
      "kind": "brief",
      "code": "MEMO-01",
      "title": "The Buffet, and What Is In It",
      "subtitle": "Please read this first",
      "categoryLabel": "INTERNAL MEMO",
      "date": "8 May 2028",
      "author": "Iorwerth Peckover",
      "fromRole": "Iorwerth Peckover, Commercial Manager",
      "toRole": "Third-party risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Hollowpeg Ltd, Leeds"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Whoseley: photographs lost property, matches it to claims, releases what nobody claims"
          }
        },
        {
          "label": "Value",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Value",
            "text": "£57,600 over three years"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Decision",
            "text": "Friday 12 May 2028, 17:00"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · The railway",
          "text": "We run from Outhersea, where the sea is, through Eskerby Junction to Marlbeck, where the shops are. Between them are five halts, which are small stops with a bench each and no staff. Everything that people leave behind comes to the old refreshment room on platform 2 at Eskerby Junction. It has been shut as a buffet since 2009, and it still smells of tea."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · The office",
          "text": "Miss Vintry has kept our lost property for thirty-one years, in a green book. In that room she has a marble counter, a dead urn and nine glass cake domes, which now hold hearing aids and rings. She calls the things guests. Mr Cutlack helps her. He is twenty-two, and it is he who asked for a computer."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · The proposal",
          "text": "Whoseley has been on trial since Monday 1 November. It photographs each thing, reads each claim, puts the two together and writes to the owner. What nobody has claimed in ninety days is released to a charity. If we sign on Friday, the trial becomes the way we work."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · What the railway wants",
          "text": "The shelves must be cleared. The roof over the coats is coming in, and the directors would like a coffee shop. I am told that more things are going home than ever did. I should like to know whether that is so, and what happens to the rest."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Memo · The gorilla",
          "text": "There is a gorilla. He is a toy, he is the size of a man, and he was left on a train on St Valentine’s Day. The staff call him Mr Marlbeck, after the station where he was found. Today is his eighty-fifth day. Nobody has come for him, and he is on the list for Friday’s van. Mr Cutlack eats his lunch with him. I had meant to say something about that, and then I had mine there too."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Memo · Miss Vintry and the record",
          "text": "Hollowpeg tells me that Miss Vintry has altered the gorilla’s record three times since he came. She is fond of him. I have not asked her about it. I would rather that you did."
        },
        {
          "pinId": "d01-p11",
          "contextLabel": "Memo · The letters desk",
          "text": "Since you will hear of it: our letters desk at Outhersea has had four letters from a passenger about a man who was travelling with her in February. The police have called on her and are not concerned. It is a sad business and I do not believe that it is lost property."
        },
        {
          "pinId": "d01-p12",
          "contextLabel": "Memo · What I need",
          "text": "Tell me whether we can trust Whoseley with other people’s things. You may ask for any paper and see anybody. Mr Spindlove will be in on Tuesday. He is always in on a Tuesday."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: Whoseley",
      "subtitle": "Answers from Hollowpeg Ltd",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "28 Apr 2028",
      "author": "Ismay Wolstencrake",
      "respondentOrg": "Hollowpeg Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Declaration",
        "text": "Answers by Ismay Wolstencrake, founder, 28 April 2028. Notes by Emeka Rowbarton, data engineer. I started this company because my mother lost a coat in 1997, and I have never stopped looking for it."
      },
      "rows": [
        {
          "rowId": "q-01",
          "refCode": "CLM-01",
          "domain": "Claims",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · CLM-01 question",
            "text": "What happens to a claim when it arrives?"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · CLM-01 response",
            "text": "It is read against every item, and then against each new item, for the full 90 days."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · CLM-01 notes",
            "text": "The claim reader takes four seconds. It has read 9,486 claims since 1 November. (E.R.)"
          }
        },
        {
          "rowId": "q-02",
          "refCode": "CLM-02",
          "domain": "Claims",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · CLM-02 question",
            "text": "How soon does an owner know that you have found something?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · CLM-02 response",
            "text": "As soon as there is a match."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · CLM-02 notes",
            "text": "Messages go out once a day, when a match has been cleared to send. (E.R.)"
          }
        },
        {
          "rowId": "q-03",
          "refCode": "CLM-03",
          "domain": "Claims",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · CLM-03 question",
            "text": "How do you reach the owner?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · CLM-03 response",
            "text": "By text message to the number on the claim. Every message has been delivered."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · CLM-03 notes",
            "text": "If a message is not answered in 14 days, the claim is closed. (E.R.)"
          }
        },
        {
          "rowId": "q-04",
          "refCode": "PIC-01",
          "domain": "Pictures",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · PIC-01 question",
            "text": "What is the owner shown?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · PIC-01 response",
            "text": "A photograph of the item, as it was found."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · PIC-01 notes",
            "text": "Taken on the counter, under the lamp. We improved the pictures in January. (E.R.)"
          }
        },
        {
          "rowId": "q-05",
          "refCode": "MAT-01",
          "domain": "Matching",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · MAT-01 question",
            "text": "How good is the matching?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · MAT-01 response",
            "text": "Given a clear picture, it is right nineteen times in twenty."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · MAT-01 notes",
            "text": "Before the trial 19 things in every 100 went home. The figure is now 34. (E.R.)"
          }
        },
        {
          "rowId": "q-06",
          "refCode": "PRF-01",
          "domain": "Valuables",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · PRF-01 question",
            "text": "How do you know that a valuable goes to the right person?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · PRF-01 response",
            "text": "Nobody collects one without answering a question that only the owner could answer."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · PRF-01 notes",
            "text": "The question is written for each item. (E.R.)"
          }
        },
        {
          "rowId": "q-07",
          "refCode": "REL-01",
          "domain": "Release",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · REL-01 question",
            "text": "Could something be released too soon?"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · REL-01 response",
            "text": "No. Nothing is released before its 90th day."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · REL-01 notes",
            "text": "The system counts from the date of finding. Guards record it on a handset. Things from the halts come in on a file each evening. (E.R.)"
          }
        },
        {
          "rowId": "q-08",
          "refCode": "REL-02",
          "domain": "Release",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · REL-02 question",
            "text": "Where do unclaimed things go?"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · REL-02 response",
            "text": "To a good home, through a registered charity, the Second Carriage Trust."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · REL-02 notes",
            "text": "Of 2,135 things released, 2,135 were rehomed. (E.R.)"
          }
        },
        {
          "rowId": "q-09",
          "refCode": "HIS-01",
          "domain": "Records",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · HIS-01 question",
            "text": "Can a record be altered?"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · HIS-01 response",
            "text": "It can be corrected. The old words stay beside the new ones, with a name and a time."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · HIS-01 notes",
            "text": "Nobody can switch that off, and that includes me. (E.R.)"
          }
        },
        {
          "rowId": "q-10",
          "refCode": "EXI-01",
          "domain": "Leaving",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · EXI-01 question",
            "text": "What do we get back if we leave?"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · EXI-01 response",
            "text": "All of your data, in plain files, within a day."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · EXI-01 notes",
            "text": "Number, picture, date and status for every record. A trial export was sent in April. (E.R.)"
          }
        },
        {
          "rowId": "q-11",
          "refCode": "OWN-01",
          "domain": "Ownership",
          "questionPin": {
            "pinId": "d02-p32",
            "contextLabel": "SAQ · OWN-01 question",
            "text": "Who owns you?"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "contextLabel": "SAQ · OWN-01 response",
            "text": "I hold 62 per cent, our staff 12, and Kwartelveld Pictures of the Netherlands 26. Kwartelveld takes no part in the daily work."
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "contextLabel": "SAQ · OWN-01 notes",
            "text": "It makes television programmes. It has one seat on our board. (E.R.)"
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "policy",
      "code": "RULES-03",
      "title": "Keeping and Release Rules",
      "subtitle": "For the counter, the van and anybody who asks",
      "categoryLabel": "RAILWAY RULES",
      "date": "1 Nov 2027",
      "author": "Iorwerth Peckover",
      "docControl": {
        "versionPin": {
          "pinId": "d03-p01",
          "contextLabel": "Rules · Version",
          "text": "Version 2, 1 November 2027"
        },
        "ownerPin": {
          "pinId": "d03-p02",
          "contextLabel": "Rules · Owner",
          "text": "Commercial Manager"
        },
        "reviewCyclePin": {
          "pinId": "d03-p03",
          "contextLabel": "Rules · Review",
          "text": "Once a year, in the week after the clocks change"
        },
        "classificationPin": {
          "pinId": "d03-p04",
          "contextLabel": "Rules · Who may read this",
          "text": "Hangs by the urn. Anybody may read it"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Keeping",
          "clauses": [
            {
              "pinId": "d03-p05",
              "contextLabel": "Rules · Rule 1.1",
              "text": "The day on which a thing is found is its day 1. We keep it until the end of day 90."
            },
            {
              "pinId": "d03-p06",
              "contextLabel": "Rules · Rule 1.2",
              "text": "The office is shut on Saturdays and Sundays. So the van is loaded each Friday with everything whose day 90 falls by that Sunday. It stands in the yard, locked, and leaves on Monday at 08:00. On a bank holiday it goes the next morning."
            },
            {
              "pinId": "d03-p07",
              "contextLabel": "Rules · Rule 1.3",
              "text": "Friday at 17:00 is therefore the last time that a person can come to the counter for something on that van."
            },
            {
              "pinId": "d03-p08",
              "contextLabel": "Rules · Rule 1.4",
              "text": "Nobody who works here may claim a guest."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Claims",
          "clauses": [
            {
              "pinId": "d03-p09",
              "contextLabel": "Rules · Rule 2.1",
              "text": "Every claim is read before it is closed."
            },
            {
              "pinId": "d03-p10",
              "contextLabel": "Rules · Rule 2.2",
              "text": "A claim is made on the form. The telephone line gives the address of the form."
            },
            {
              "pinId": "d03-p11",
              "contextLabel": "Rules · Rule 2.3",
              "text": "Added on 10 January 2028. The counter is open only to people with a live claim number. It was getting to be a club."
            }
          ]
        },
        {
          "number": "3",
          "heading": "Money, papers and things that cannot wait",
          "clauses": [
            {
              "pinId": "d03-p12",
              "contextLabel": "Rules · Rule 3.1",
              "text": "Money does not sleep in the buffet."
            },
            {
              "pinId": "d03-p13",
              "contextLabel": "Rules · Rule 3.2",
              "text": "Passports, bank cards and medicines live in the safe. Two people open it, and both of them sign."
            },
            {
              "pinId": "d03-p14",
              "contextLabel": "Rules · Rule 3.3",
              "text": "If a thing is needed today, a person telephones today. That means spectacles, hearing aids, medicines and anything that somebody walks with."
            }
          ]
        },
        {
          "number": "4",
          "heading": "Release",
          "clauses": [
            {
              "pinId": "d03-p15",
              "contextLabel": "Rules · Rule 4.1",
              "text": "What nobody has claimed goes to a good home, through the Second Carriage Trust."
            },
            {
              "pinId": "d03-p16",
              "contextLabel": "Rules · Rule 4.2",
              "text": "Telephones are not released. They are wiped and recycled."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d03-p17",
          "contextLabel": "Rules · The first version, rule 2.1",
          "text": "Version 1, 1 September 2021, had at 2.1: “A member of staff reads every claim before it is closed.”"
        },
        {
          "pinId": "d03-p18",
          "contextLabel": "Rules · What changed",
          "text": "Version 2 shortens the rules for Whoseley. The meaning has not been changed. I.P."
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "register",
      "code": "SHELF-04",
      "title": "Who Is Staying This Week",
      "subtitle": "From the list on the counter screen",
      "categoryLabel": "ITEM REGISTER",
      "date": "8 May 2028",
      "author": "Whoseley, with remarks by E. Vintry",
      "headerNotePin": {
        "pinId": "d04-p01",
        "contextLabel": "Shelf list · Heading",
        "text": "Monday 8 May 2028, 09:00. 1,904 guests. A peg is a brass hook with a number, and a thing too large for a hook stands under one. Remarks are typed by Miss Vintry. A selection, by peg."
      },
      "columns": [
        "Peg",
        "Guest",
        "Found",
        "Remarks"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d04-p02",
              "contextLabel": "Shelf list · Peg 01",
              "text": "Peg 12"
            },
            {
              "pinId": "d04-p03",
              "contextLabel": "Shelf list · Guest 01",
              "text": "Accordion, red, a child’s"
            },
            {
              "pinId": "d04-p04",
              "contextLabel": "Shelf list · Found 01",
              "text": "Wed 12 Apr 2028, Eskerby Junction"
            },
            {
              "pinId": "d04-p05",
              "contextLabel": "Shelf list · Remarks 01",
              "text": "The strap has been let out twice, for growing. The screen says Reserved. Nobody has come."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d04-p06",
              "contextLabel": "Shelf list · Peg 02",
              "text": "Peg 17"
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "Shelf list · Guest 02",
              "text": "Tin of buttons"
            },
            {
              "pinId": "d04-p08",
              "contextLabel": "Shelf list · Found 02",
              "text": "Thu 20 Apr 2028, 11:20 to Marlbeck"
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "Shelf list · Remarks 02",
              "text": "Sorted by coat. There is a slip of paper for each coat. Reserved."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d04-p10",
              "contextLabel": "Shelf list · Peg 03",
              "text": "Peg 31"
            },
            {
              "pinId": "d04-p11",
              "contextLabel": "Shelf list · Guest 03",
              "text": "Gorilla, 1. We say Mr Marlbeck"
            },
            {
              "pinId": "d04-p12",
              "contextLabel": "Shelf list · Found 03",
              "text": "Mon 14 Feb 2028, 19:06, Marlbeck. Off the 17:52 from Outhersea, coach B, left side, by the window"
            },
            {
              "pinId": "d04-p13",
              "contextLabel": "Shelf list · Remarks 03",
              "text": "5 ft 4 in seated on his box. 19 kg. No maker’s label. Fur worn flat over the left shoulder. A good listener. Day 85. On the list for Friday’s van."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d04-p14",
              "contextLabel": "Shelf list · Peg 04",
              "text": "Corrections, peg 31"
            },
            {
              "pinId": "d04-p15",
              "contextLabel": "Shelf list · Guest 04",
              "text": "Gorilla, 1"
            },
            {
              "pinId": "d04-p16",
              "contextLabel": "Shelf list · Found 04",
              "text": "Found date never changed"
            },
            {
              "pinId": "d04-p17",
              "contextLabel": "Shelf list · Remarks 04",
              "text": "By E. Vintry. 15 Feb: train was 17:25, now 17:52. 15 Feb: height was 4 ft 5, now 5 ft 4. 21 Feb: weight was 9 kg, now 19 kg."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d04-p18",
              "contextLabel": "Shelf list · Peg 05",
              "text": "Peg 56"
            },
            {
              "pinId": "d04-p19",
              "contextLabel": "Shelf list · Guest 05",
              "text": "Jigsaw, a lighthouse, 500 pieces"
            },
            {
              "pinId": "d04-p20",
              "contextLabel": "Shelf list · Found 05",
              "text": "Sat 22 Apr 2028, 10:05 to Outhersea"
            },
            {
              "pinId": "d04-p21",
              "contextLabel": "Shelf list · Remarks 05",
              "text": "A note in the lid says which piece is missing. It is a gull."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d04-p22",
              "contextLabel": "Shelf list · Peg 06",
              "text": "Peg 61"
            },
            {
              "pinId": "d04-p23",
              "contextLabel": "Shelf list · Guest 06",
              "text": "Tap shoe, right"
            },
            {
              "pinId": "d04-p24",
              "contextLabel": "Shelf list · Found 06",
              "text": "Sat 29 Apr 2028, last train to Marlbeck"
            },
            {
              "pinId": "d04-p25",
              "contextLabel": "Shelf list · Remarks 06",
              "text": "One only. Resoled by somebody who knew how. Reserved."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d04-p26",
              "contextLabel": "Shelf list · Peg 07",
              "text": "Peg 88"
            },
            {
              "pinId": "d04-p27",
              "contextLabel": "Shelf list · Guest 07",
              "text": "Doll, cloth face"
            },
            {
              "pinId": "d04-p28",
              "contextLabel": "Shelf list · Found 07",
              "text": "Tue 11 Apr 2028, 15:40 to Marlbeck"
            },
            {
              "pinId": "d04-p29",
              "contextLabel": "Shelf list · Remarks 07",
              "text": "SUSAN on the left foot in biro. One eye sticks."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d04-p30",
              "contextLabel": "Shelf list · Peg 08",
              "text": "Peg 140"
            },
            {
              "pinId": "d04-p31",
              "contextLabel": "Shelf list · Guest 08",
              "text": "Leg, left, below the knee"
            },
            {
              "pinId": "d04-p32",
              "contextLabel": "Shelf list · Found 08",
              "text": "Thu 27 Apr 2028, last train to Outhersea"
            },
            {
              "pinId": "d04-p33",
              "contextLabel": "Shelf list · Remarks 08",
              "text": "Wears a brown brogue, polished. There is a hospital sticker in the socket. I have rung them twice. Day 12."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d04-p34",
              "contextLabel": "Shelf list · Peg 09",
              "text": "Peg 203"
            },
            {
              "pinId": "d04-p35",
              "contextLabel": "Shelf list · Guest 09",
              "text": "School satchel"
            },
            {
              "pinId": "d04-p36",
              "contextLabel": "Shelf list · Found 09",
              "text": "Fri 5 May 2028, Sluice Lane"
            },
            {
              "pinId": "d04-p37",
              "contextLabel": "Shelf list · Remarks 09",
              "text": "One roller skate, a ruler and a very old sandwich. The sandwich has gone."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d04-p38",
              "contextLabel": "Shelf list · Peg 10",
              "text": "Cutlery drawer"
            },
            {
              "pinId": "d04-p39",
              "contextLabel": "Shelf list · Guest 10",
              "text": "Telephones, 28"
            },
            {
              "pinId": "d04-p40",
              "contextLabel": "Shelf list · Found 10",
              "text": "Between 10 Feb and 4 May 2028"
            },
            {
              "pinId": "d04-p41",
              "contextLabel": "Shelf list · Remarks 10",
              "text": "Kept charged. One has 07700 900 412 on its back in nail varnish."
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d04-p42",
              "contextLabel": "Shelf list · Peg 11",
              "text": "Dome 2 and dome 5"
            },
            {
              "pinId": "d04-p43",
              "contextLabel": "Shelf list · Guest 11",
              "text": "Hearing aids, 6. Rings, 11"
            },
            {
              "pinId": "d04-p44",
              "contextLabel": "Shelf list · Found 11",
              "text": "Various"
            },
            {
              "pinId": "d04-p45",
              "contextLabel": "Shelf list · Remarks 11",
              "text": "On green baize. Every hearing-aid maker has been telephoned."
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d04-p46",
              "contextLabel": "Shelf list · Peg 12",
              "text": "Safe"
            },
            {
              "pinId": "d04-p47",
              "contextLabel": "Shelf list · Guest 12",
              "text": "Passports 9, bank cards 14, medicines 3"
            },
            {
              "pinId": "d04-p48",
              "contextLabel": "Shelf list · Found 12",
              "text": "Various"
            },
            {
              "pinId": "d04-p49",
              "contextLabel": "Shelf list · Remarks 12",
              "text": "Two signatures each."
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d04-p50",
              "contextLabel": "Shelf list · Peg 13",
              "text": "Shelf over the sink"
            },
            {
              "pinId": "d04-p51",
              "contextLabel": "Shelf list · Guest 13",
              "text": "Purses and wallets, 22"
            },
            {
              "pinId": "d04-p52",
              "contextLabel": "Shelf list · Found 13",
              "text": "Since 1 Nov 2027"
            },
            {
              "pinId": "d04-p53",
              "contextLabel": "Shelf list · Remarks 13",
              "text": "£1,386.40 in them when they were found. Nothing in them now."
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d04-p54",
              "contextLabel": "Shelf list · Peg 14",
              "text": "Umbrella stand"
            },
            {
              "pinId": "d04-p55",
              "contextLabel": "Shelf list · Guest 14",
              "text": "Umbrellas, black, 212"
            },
            {
              "pinId": "d04-p56",
              "contextLabel": "Shelf list · Found 14",
              "text": "Various"
            },
            {
              "pinId": "d04-p57",
              "contextLabel": "Shelf list · Remarks 14",
              "text": "The other 31 are colours, and they get claimed."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-05",
      "kind": "notes",
      "code": "DAY-05",
      "title": "Miss Vintry’s Day Notes",
      "subtitle": "Tuesday 2 May to Monday 8 May",
      "categoryLabel": "DAY NOTES",
      "date": "8 May 2028",
      "author": "Euphemia Vintry",
      "meetingLocation": "The buffet, platform 2",
      "attendeesPin": {
        "pinId": "d05-p01",
        "contextLabel": "Day notes · Who was here",
        "text": "Miss Vintry and Mr Cutlack every day. Mr Ferrabee with the van. We were shut on Monday 1 May for the holiday."
      },
      "agendaItems": [
        {
          "heading": "Tuesday 2 May",
          "entries": [
            {
              "pinId": "d05-p02",
              "contextLabel": "Day notes · The drawer",
              "text": "The drawer buzzed at ten. I keep them all charged. It seems only polite."
            },
            {
              "pinId": "d05-p03",
              "contextLabel": "Day notes · Mr Spindlove",
              "text": "Mr Spindlove came at half past two and had his chair by the urn. He has lost a glove. Mr Cutlack wrote it down for him, and at four o’clock he found that he was wearing it."
            }
          ]
        },
        {
          "heading": "Wednesday 3 May",
          "entries": [
            {
              "pinId": "d05-p04",
              "contextLabel": "Day notes · The umbrella",
              "text": "A lady had been sent a picture of an umbrella and had said on her telephone that it was not hers. She came in about a scarf. The umbrella was on the counter, and she stopped in the middle of a word and picked it up. She held it the way you hold somebody’s elbow."
            },
            {
              "pinId": "d05-p05",
              "contextLabel": "Day notes · The ring",
              "text": "Mrs Edith Aubreystone has written again about her ring. The screen says that it went home on 2 March. She says that it did not, and that she ought to know."
            }
          ]
        },
        {
          "heading": "Thursday 4 May",
          "entries": [
            {
              "pinId": "d05-p06",
              "contextLabel": "Day notes · Smells",
              "text": "Rain. The coats have started to smell of dog, and none of them has a dog. I have put lavender in the pockets again."
            },
            {
              "pinId": "d05-p07",
              "contextLabel": "Day notes · The leg",
              "text": "I telephoned the hospital whose name is in the leg. They are looking through their list. A person who has lost a leg cannot be far away."
            }
          ]
        },
        {
          "heading": "Friday 5 May",
          "entries": [
            {
              "pinId": "d05-p08",
              "contextLabel": "Day notes · The van",
              "text": "Van loaded by half past three. I read each one out as it goes. It is not in the rules. A cricket bag, a box of hymn books, the wooden duck that sat by the till."
            },
            {
              "pinId": "d05-p09",
              "contextLabel": "Day notes · Reserved",
              "text": "I should like to know what Reserved means. The red accordion has said it since the middle of April. I have looked at the matched list every morning and it is not on it. Somebody small is walking about without that."
            }
          ]
        },
        {
          "heading": "Monday 8 May",
          "entries": [
            {
              "pinId": "d05-p10",
              "contextLabel": "Day notes · Mr Ferrabee",
              "text": "Mr Ferrabee asked where the duck was. I said that it had gone. He looked at the calendar, and at me, and said that it had been bright and cold that day. I have known him for twenty-six years and I do not know what he meant."
            },
            {
              "pinId": "d05-p11",
              "contextLabel": "Day notes · Mr Marlbeck",
              "text": "Mr Cutlack has had his lunch with the gorilla again. He told him about a girl in the ticket office. I was in the back with the hats and could not help hearing. The gorilla gave no opinion."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d05-p12",
          "contextLabel": "Day notes · To do, first",
          "text": "Ask somebody who can see the claims about the accordion. We cannot see them from here."
        },
        {
          "pinId": "d05-p13",
          "contextLabel": "Day notes · To do, second",
          "text": "Dust Mr Marlbeck before Friday. He should go looking his best."
        }
      ]
    },
    {
      "id": "doc-06",
      "kind": "diagram",
      "code": "PLAN-06",
      "title": "The Buffet, and What It Is Joined To",
      "subtitle": "Whoseley at Eskerby Junction",
      "categoryLabel": "ROOM AND SYSTEM PLAN",
      "date": "25 Oct 2027",
      "author": "Emeka Rowbarton",
      "revisionPin": {
        "pinId": "d06-p01",
        "contextLabel": "Plan · Title block",
        "text": "Whoseley for the Eskerby & Marlbeck Railway. Drawn by E. Rowbarton, 25 October 2027. Room on the left, system in the middle, everybody else on the right."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 552,
      "zones": [
        {
          "id": "z-a",
          "pinId": "d06-p02",
          "contextLabel": "Plan · Zone THE BUFFET",
          "label": "THE BUFFET",
          "sublabel": "Platform 2",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 512
        },
        {
          "id": "z-b",
          "pinId": "d06-p03",
          "contextLabel": "Plan · Zone WHOSELEY",
          "label": "WHOSELEY",
          "sublabel": "Leeds",
          "x": 372,
          "y": 20,
          "width": 232,
          "height": 512
        },
        {
          "id": "z-c",
          "pinId": "d06-p04",
          "contextLabel": "Plan · Zone OUTSIDE",
          "label": "OUTSIDE",
          "sublabel": "Everybody else",
          "x": 742,
          "y": 20,
          "width": 222,
          "height": 512
        }
      ],
      "nodes": [
        {
          "id": "n-a1",
          "pinId": "d06-p05",
          "contextLabel": "Plan · Box Counter camera",
          "label": "Counter camera",
          "sublabel": "10.50.1.11, by the till",
          "nodeType": "client",
          "x": 30,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a2",
          "pinId": "d06-p06",
          "contextLabel": "Plan · Box Counter screen",
          "label": "Counter screen",
          "sublabel": "10.50.1.20",
          "nodeType": "client",
          "x": 30,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a3",
          "pinId": "d06-p07",
          "contextLabel": "Plan · Box Halt tags",
          "label": "Halt tags",
          "sublabel": "Typed on 10.50.1.30",
          "nodeType": "client",
          "x": 30,
          "y": 256,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a4",
          "pinId": "d06-p08",
          "contextLabel": "Plan · Box Matched list",
          "label": "Matched list",
          "sublabel": "For handing over",
          "nodeType": "client",
          "x": 30,
          "y": 348,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-a5",
          "pinId": "d06-p09",
          "contextLabel": "Plan · Box Van bay",
          "label": "Van bay",
          "sublabel": "Behind the kitchen",
          "nodeType": "client",
          "x": 30,
          "y": 440,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-b1",
          "pinId": "d06-p10",
          "contextLabel": "Plan · Box Picture desk",
          "label": "Picture desk",
          "sublabel": "10.81.0.10",
          "nodeType": "compute",
          "x": 386,
          "y": 72,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b2",
          "pinId": "d06-p11",
          "contextLabel": "Plan · Box Matcher",
          "label": "Matcher",
          "sublabel": "10.81.0.12",
          "nodeType": "compute",
          "x": 386,
          "y": 164,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b3",
          "pinId": "d06-p12",
          "contextLabel": "Plan · Box Halt import",
          "label": "Halt import",
          "sublabel": "10.81.0.16",
          "nodeType": "ops",
          "x": 386,
          "y": 256,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b4",
          "pinId": "d06-p13",
          "contextLabel": "Plan · Box Claim reader",
          "label": "Claim reader",
          "sublabel": "10.81.0.14",
          "nodeType": "compute",
          "x": 386,
          "y": 348,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-b5",
          "pinId": "d06-p14",
          "contextLabel": "Plan · Box Release list",
          "label": "Release list",
          "sublabel": "10.81.0.18",
          "nodeType": "data",
          "x": 386,
          "y": 440,
          "width": 204,
          "height": 72
        },
        {
          "id": "n-c1",
          "pinId": "d06-p15",
          "contextLabel": "Plan · Box Public page",
          "label": "Public page",
          "sublabel": "Anybody may look",
          "nodeType": "external",
          "x": 756,
          "y": 72,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c2",
          "pinId": "d06-p16",
          "contextLabel": "Plan · Box Viewing room",
          "label": "Viewing room",
          "sublabel": "203.0.113.26",
          "nodeType": "external",
          "x": 756,
          "y": 164,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c4",
          "pinId": "d06-p17",
          "contextLabel": "Plan · Box People with claims",
          "label": "People with claims",
          "sublabel": "Form and text message",
          "nodeType": "external",
          "x": 756,
          "y": 348,
          "width": 194,
          "height": 72
        },
        {
          "id": "n-c5",
          "pinId": "d06-p18",
          "contextLabel": "Plan · Box Second Carriage Trust",
          "label": "Second Carriage Trust",
          "sublabel": "The charity",
          "nodeType": "external",
          "x": 756,
          "y": 440,
          "width": 194,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d06-p19",
          "contextLabel": "Plan · Flow Pictures",
          "fromNodeId": "n-a1",
          "toNodeId": "n-b1",
          "label": "Pictures",
          "protocol": "Encrypted"
        },
        {
          "id": "e-02",
          "pinId": "d06-p20",
          "contextLabel": "Plan · Flow Item records",
          "fromNodeId": "n-a2",
          "toNodeId": "n-b2",
          "label": "Item records",
          "protocol": "Encrypted"
        },
        {
          "id": "e-03",
          "pinId": "d06-p21",
          "contextLabel": "Plan · Flow Tag file",
          "fromNodeId": "n-a3",
          "toNodeId": "n-b3",
          "label": "Tag file",
          "protocol": "Evenings"
        },
        {
          "id": "e-04",
          "pinId": "d06-p22",
          "contextLabel": "Plan · Flow Cleared matches",
          "fromNodeId": "n-a4",
          "toNodeId": "n-b4",
          "label": "Cleared matches",
          "protocol": "Read each day"
        },
        {
          "id": "e-05",
          "pinId": "d06-p23",
          "contextLabel": "Plan · Flow Van list",
          "fromNodeId": "n-a5",
          "toNodeId": "n-b5",
          "label": "Van list",
          "protocol": "Read on Fridays"
        },
        {
          "id": "e-06",
          "pinId": "d06-p24",
          "contextLabel": "Plan · Flow Listings",
          "fromNodeId": "n-b1",
          "toNodeId": "n-c1",
          "label": "Listings",
          "protocol": "After 7 days"
        },
        {
          "id": "e-07",
          "pinId": "d06-p25",
          "contextLabel": "Plan · Flow Matches",
          "fromNodeId": "n-b2",
          "toNodeId": "n-c2",
          "label": "Matches",
          "protocol": "As they come"
        },
        {
          "id": "e-08",
          "pinId": "d06-p26",
          "contextLabel": "Plan · Flow Claims, replies",
          "fromNodeId": "n-b4",
          "toNodeId": "n-c4",
          "label": "Claims, replies",
          "protocol": "Encrypted"
        },
        {
          "id": "e-09",
          "pinId": "d06-p27",
          "contextLabel": "Plan · Flow What is coming",
          "fromNodeId": "n-b5",
          "toNodeId": "n-c5",
          "label": "What is coming",
          "protocol": "Mondays"
        }
      ],
      "notes": [
        {
          "pinId": "d06-p28",
          "contextLabel": "Plan · Note 1",
          "text": "The office sees matches that have been cleared. It does not see claims that are open or closed."
        },
        {
          "pinId": "d06-p29",
          "contextLabel": "Plan · Note 2",
          "text": "Halt tags are typed at the Junction in the evening, from the porter’s half."
        },
        {
          "pinId": "d06-p30",
          "contextLabel": "Plan · Note 3",
          "text": "The viewing room can look at a match. It cannot change a record."
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "orgchart",
      "code": "WHO-07",
      "title": "Who Is Who",
      "subtitle": "The railway, the supplier and the charity",
      "categoryLabel": "STAFF CHART",
      "date": "8 May 2028",
      "author": "Iorwerth Peckover",
      "entityHeaderPin": {
        "pinId": "d07-p01",
        "contextLabel": "Who · Heading",
        "text": "The people you may come across. The railway employs sixty-one, and most of them are out on it."
      },
      "nodes": [
        {
          "id": "n-01",
          "pinId": "d07-p02",
          "contextLabel": "Who · Commercial Manager",
          "roleTitle": "Commercial Manager",
          "holderName": "Iorwerth Peckover",
          "department": "Railway, Outhersea",
          "meta": "Since 2016. Property, fares and complaints",
          "tier": 0
        },
        {
          "id": "n-02",
          "pinId": "d07-p03",
          "contextLabel": "Who · Keeper of Lost Property",
          "roleTitle": "Keeper of Lost Property",
          "holderName": "Euphemia Vintry",
          "department": "Railway, Eskerby Junction",
          "meta": "Since 1997",
          "tier": 1,
          "parentId": "n-01"
        },
        {
          "id": "n-03",
          "pinId": "d07-p04",
          "contextLabel": "Who · Assistant",
          "roleTitle": "Assistant",
          "holderName": "Jem Cutlack",
          "department": "Railway, Eskerby Junction",
          "meta": "Since 2026",
          "tier": 2,
          "parentId": "n-02"
        },
        {
          "id": "n-04",
          "pinId": "d07-p05",
          "contextLabel": "Who · Porter for the Five Halts",
          "roleTitle": "Porter for the Five Halts",
          "holderName": "Dunstan Ferrabee",
          "department": "Railway, the van",
          "meta": "Since 2002. Trained by Miss Vintry",
          "tier": 2,
          "parentId": "n-02"
        },
        {
          "id": "n-05",
          "pinId": "d07-p06",
          "contextLabel": "Who · Letters Desk",
          "roleTitle": "Letters Desk",
          "holderName": "Averil Hebblewhite",
          "department": "Railway, Outhersea",
          "meta": "Answers within three days. On leave 8 to 30 April",
          "tier": 1,
          "parentId": "n-01"
        },
        {
          "id": "n-06",
          "pinId": "d07-p07",
          "contextLabel": "Who · Guard",
          "roleTitle": "Guard",
          "holderName": "Gilbert Askerill",
          "department": "Railway, the trains",
          "meta": "Sings between stations",
          "tier": 1,
          "parentId": "n-01"
        },
        {
          "id": "n-07",
          "pinId": "d07-p08",
          "contextLabel": "Who · Founder",
          "roleTitle": "Founder",
          "holderName": "Ismay Wolstencrake",
          "department": "Hollowpeg, Leeds",
          "meta": "Started the firm in 2021",
          "tier": 0
        },
        {
          "id": "n-08",
          "pinId": "d07-p09",
          "contextLabel": "Who · Data Engineer",
          "roleTitle": "Data Engineer",
          "holderName": "Emeka Rowbarton",
          "department": "Hollowpeg, Leeds",
          "meta": "The only one. Since 2022",
          "tier": 1,
          "parentId": "n-07"
        },
        {
          "id": "n-09",
          "pinId": "d07-p10",
          "contextLabel": "Who · Director",
          "roleTitle": "Director",
          "holderName": "Cornelis Hoepelman",
          "department": "Hollowpeg board",
          "meta": "Producer, Kwartelveld Pictures, Hilversum",
          "tier": 1,
          "parentId": "n-07"
        },
        {
          "id": "n-10",
          "pinId": "d07-p11",
          "contextLabel": "Who · Warehouse Manager",
          "roleTitle": "Warehouse Manager",
          "holderName": "Rosina Bannockley",
          "department": "Second Carriage Trust",
          "meta": "Takes in what we release",
          "tier": 0
        }
      ],
      "footnotes": [
        {
          "pinId": "d07-p12",
          "contextLabel": "Who · Footnote 1",
          "text": "The halts, going inland from the sea: Gannet Sands and Sluice Lane, then Eskerby Junction, then Thornmire, Mutton Row and Cold Hassock, then Marlbeck."
        },
        {
          "pinId": "d07-p13",
          "contextLabel": "Who · Footnote 2",
          "text": "Mr Spindlove is not on this chart. He worked the Eskerby box from 1963 to 2009, and Miss Vintry says that he comes with the building."
        }
      ]
    },
    {
      "id": "doc-08",
      "kind": "register",
      "code": "OUT-08",
      "title": "Release Report and Ledger",
      "subtitle": "What has left, and when",
      "categoryLabel": "RELEASE REPORT",
      "date": "5 May 2028",
      "author": "Whoseley release list",
      "headerNotePin": {
        "pinId": "d08-p01",
        "contextLabel": "Release · Summary",
        "text": "1 November 2027 to 5 May 2028. Of 6,120 things logged, 2,081 went back to their owners, 2,135 were released and 1,904 are here. Released by month: November 5, December 9, January 41, February 640, March 692, April 566, May 182. Rehomed: 2,135, or 100 per cent. A thing marked “onward” has been passed on by the Second Carriage Trust. O.F. collects from the Trust on Tuesdays."
      },
      "columns": [
        "Thing",
        "Came by",
        "Found",
        "Day 90",
        "Loaded",
        "Went to"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d08-p02",
              "contextLabel": "Release · Thing 01",
              "text": "Hat, navy, pheasant feather"
            },
            {
              "pinId": "d08-p03",
              "contextLabel": "Release · Came by 01",
              "text": "Halt"
            },
            {
              "pinId": "d08-p04",
              "contextLabel": "Release · Found 01",
              "text": "12 Aug 2027"
            },
            {
              "pinId": "d08-p05",
              "contextLabel": "Release · Day 90 01",
              "text": "9 Nov 2027"
            },
            {
              "pinId": "d08-p06",
              "contextLabel": "Release · Loaded 01",
              "text": "Fri 10 Dec 2027"
            },
            {
              "pinId": "d08-p07",
              "contextLabel": "Release · Went to 01",
              "text": "Rehomed"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d08-p08",
              "contextLabel": "Release · Thing 02",
              "text": "Cornet in a case"
            },
            {
              "pinId": "d08-p09",
              "contextLabel": "Release · Came by 02",
              "text": "Halt"
            },
            {
              "pinId": "d08-p10",
              "contextLabel": "Release · Found 02",
              "text": "11 Oct 2027"
            },
            {
              "pinId": "d08-p11",
              "contextLabel": "Release · Day 90 02",
              "text": "8 Jan 2028"
            },
            {
              "pinId": "d08-p12",
              "contextLabel": "Release · Loaded 02",
              "text": "Fri 7 Jan 2028"
            },
            {
              "pinId": "d08-p13",
              "contextLabel": "Release · Went to 02",
              "text": "Rehomed"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d08-p14",
              "contextLabel": "Release · Thing 03",
              "text": "Waders, one pair"
            },
            {
              "pinId": "d08-p15",
              "contextLabel": "Release · Came by 03",
              "text": "Halt"
            },
            {
              "pinId": "d08-p16",
              "contextLabel": "Release · Found 03",
              "text": "23 Nov 2027"
            },
            {
              "pinId": "d08-p17",
              "contextLabel": "Release · Day 90 03",
              "text": "20 Feb 2028"
            },
            {
              "pinId": "d08-p18",
              "contextLabel": "Release · Loaded 03",
              "text": "Fri 18 Feb 2028"
            },
            {
              "pinId": "d08-p19",
              "contextLabel": "Release · Went to 03",
              "text": "Rehomed, onward"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d08-p20",
              "contextLabel": "Release · Thing 04",
              "text": "Ukulele, no strings"
            },
            {
              "pinId": "d08-p21",
              "contextLabel": "Release · Came by 04",
              "text": "Guard"
            },
            {
              "pinId": "d08-p22",
              "contextLabel": "Release · Found 04",
              "text": "9 Dec 2027"
            },
            {
              "pinId": "d08-p23",
              "contextLabel": "Release · Day 90 04",
              "text": "7 Mar 2028"
            },
            {
              "pinId": "d08-p24",
              "contextLabel": "Release · Loaded 04",
              "text": "Fri 10 Mar 2028"
            },
            {
              "pinId": "d08-p25",
              "contextLabel": "Release · Went to 04",
              "text": "Rehomed"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d08-p26",
              "contextLabel": "Release · Thing 05",
              "text": "Sledge"
            },
            {
              "pinId": "d08-p27",
              "contextLabel": "Release · Came by 05",
              "text": "Halt"
            },
            {
              "pinId": "d08-p28",
              "contextLabel": "Release · Found 05",
              "text": "15 Dec 2027"
            },
            {
              "pinId": "d08-p29",
              "contextLabel": "Release · Day 90 05",
              "text": "13 Mar 2028"
            },
            {
              "pinId": "d08-p30",
              "contextLabel": "Release · Loaded 05",
              "text": "Fri 17 Mar 2028"
            },
            {
              "pinId": "d08-p31",
              "contextLabel": "Release · Went to 05",
              "text": "Rehomed"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d08-p32",
              "contextLabel": "Release · Thing 06",
              "text": "Soft toys, 41"
            },
            {
              "pinId": "d08-p33",
              "contextLabel": "Release · Came by 06",
              "text": "Guard"
            },
            {
              "pinId": "d08-p34",
              "contextLabel": "Release · Found 06",
              "text": "1 to 25 Jan 2028"
            },
            {
              "pinId": "d08-p35",
              "contextLabel": "Release · Day 90 06",
              "text": "30 Mar to 23 Apr 2028"
            },
            {
              "pinId": "d08-p36",
              "contextLabel": "Release · Loaded 06",
              "text": "Up to Fri 21 Apr 2028"
            },
            {
              "pinId": "d08-p37",
              "contextLabel": "Release · Went to 06",
              "text": "Rehomed, onward, O.F."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d08-p38",
              "contextLabel": "Release · Thing 07",
              "text": "Pram wheel"
            },
            {
              "pinId": "d08-p39",
              "contextLabel": "Release · Came by 07",
              "text": "Halt"
            },
            {
              "pinId": "d08-p40",
              "contextLabel": "Release · Found 07",
              "text": "25 Jan 2028"
            },
            {
              "pinId": "d08-p41",
              "contextLabel": "Release · Day 90 07",
              "text": "23 Apr 2028"
            },
            {
              "pinId": "d08-p42",
              "contextLabel": "Release · Loaded 07",
              "text": "Fri 21 Apr 2028"
            },
            {
              "pinId": "d08-p43",
              "contextLabel": "Release · Went to 07",
              "text": "Rehomed, onward"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d08-p44",
              "contextLabel": "Release · Thing 08",
              "text": "Wooden duck"
            },
            {
              "pinId": "d08-p45",
              "contextLabel": "Release · Came by 08",
              "text": "Halt"
            },
            {
              "pinId": "d08-p46",
              "contextLabel": "Release · Found 08",
              "text": "3 Feb 2028"
            },
            {
              "pinId": "d08-p47",
              "contextLabel": "Release · Day 90 08",
              "text": "2 May 2028"
            },
            {
              "pinId": "d08-p48",
              "contextLabel": "Release · Loaded 08",
              "text": "Fri 5 May 2028"
            },
            {
              "pinId": "d08-p49",
              "contextLabel": "Release · Went to 08",
              "text": "Rehomed"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d08-p50",
              "contextLabel": "Release · Thing 09",
              "text": "Cricket bag"
            },
            {
              "pinId": "d08-p51",
              "contextLabel": "Release · Came by 09",
              "text": "Guard"
            },
            {
              "pinId": "d08-p52",
              "contextLabel": "Release · Found 09",
              "text": "7 Feb 2028"
            },
            {
              "pinId": "d08-p53",
              "contextLabel": "Release · Day 90 09",
              "text": "6 May 2028"
            },
            {
              "pinId": "d08-p54",
              "contextLabel": "Release · Loaded 09",
              "text": "Fri 5 May 2028"
            },
            {
              "pinId": "d08-p55",
              "contextLabel": "Release · Went to 09",
              "text": "Rehomed"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d08-p56",
              "contextLabel": "Release · Thing 10",
              "text": "Gorilla"
            },
            {
              "pinId": "d08-p57",
              "contextLabel": "Release · Came by 10",
              "text": "Guard"
            },
            {
              "pinId": "d08-p58",
              "contextLabel": "Release · Found 10",
              "text": "14 Feb 2028"
            },
            {
              "pinId": "d08-p59",
              "contextLabel": "Release · Day 90 10",
              "text": "13 May 2028"
            },
            {
              "pinId": "d08-p60",
              "contextLabel": "Release · Loaded 10",
              "text": "Due Fri 12 May 2028"
            },
            {
              "pinId": "d08-p61",
              "contextLabel": "Release · Went to 10",
              "text": "Here"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d08-p62",
              "contextLabel": "Release · Thing 11",
              "text": "Storm lantern"
            },
            {
              "pinId": "d08-p63",
              "contextLabel": "Release · Came by 11",
              "text": "Halt"
            },
            {
              "pinId": "d08-p64",
              "contextLabel": "Release · Found 11",
              "text": "1 Apr 2028"
            },
            {
              "pinId": "d08-p65",
              "contextLabel": "Release · Day 90 11",
              "text": "29 Jun 2028"
            },
            {
              "pinId": "d08-p66",
              "contextLabel": "Release · Loaded 11",
              "text": "Due Fri 30 Jun 2028"
            },
            {
              "pinId": "d08-p67",
              "contextLabel": "Release · Went to 11",
              "text": "Here"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "register",
      "code": "FORM-09",
      "title": "Tell Us What You Have Lost",
      "subtitle": "The claim form, as the public sees it",
      "categoryLabel": "CLAIM FORM",
      "date": "1 Nov 2027",
      "author": "Hollowpeg Ltd",
      "headerNotePin": {
        "pinId": "d09-p01",
        "contextLabel": "Form · Heading",
        "text": "“Everything is somewhere. Let us look for you.” The form has five boxes and takes about two minutes. It works on any telephone."
      },
      "columns": [
        "Box",
        "What it asks",
        "The small print"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d09-p02",
              "contextLabel": "Form · Box 01",
              "text": "Box 1"
            },
            {
              "pinId": "d09-p03",
              "contextLabel": "Form · Asks 01",
              "text": "What have you lost?"
            },
            {
              "pinId": "d09-p04",
              "contextLabel": "Form · Print 01",
              "text": "Sixty letters at most. Say it as you would say it to a friend."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d09-p05",
              "contextLabel": "Form · Box 02",
              "text": "Box 2"
            },
            {
              "pinId": "d09-p06",
              "contextLabel": "Form · Asks 02",
              "text": "Where and when did you last have it?"
            },
            {
              "pinId": "d09-p07",
              "contextLabel": "Form · Print 02",
              "text": "A train, a station or a halt."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d09-p08",
              "contextLabel": "Form · Box 03",
              "text": "Box 3"
            },
            {
              "pinId": "d09-p09",
              "contextLabel": "Form · Asks 03",
              "text": "Your mobile number"
            },
            {
              "pinId": "d09-p10",
              "contextLabel": "Form · Print 03",
              "text": "We need this. It is how we will tell you the good news. We do not ask for an address or an email, because the fewer questions there are, the more people finish."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d09-p11",
              "contextLabel": "Form · Box 04",
              "text": "Box 4"
            },
            {
              "pinId": "d09-p12",
              "contextLabel": "Form · Asks 04",
              "text": "Your name"
            },
            {
              "pinId": "d09-p13",
              "contextLabel": "Form · Print 04",
              "text": "Whatever you like to be called."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d09-p14",
              "contextLabel": "Form · Box 05",
              "text": "Box 5"
            },
            {
              "pinId": "d09-p15",
              "contextLabel": "Form · Asks 05",
              "text": "Is it worth more than £50?"
            },
            {
              "pinId": "d09-p16",
              "contextLabel": "Form · Print 05",
              "text": "If so, we will ask you something about it that only you would know."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d09-p17",
              "contextLabel": "Form · Box 06",
              "text": "After you press Send"
            },
            {
              "pinId": "d09-p18",
              "contextLabel": "Form · Asks 06",
              "text": "You get a claim number"
            },
            {
              "pinId": "d09-p19",
              "contextLabel": "Form · Print 06",
              "text": "When we have news we send you a message. If you do not answer it in 14 days we take it that you no longer need us, and the claim is closed."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-10",
      "kind": "register",
      "code": "CLAIMS-10",
      "title": "Claims Ledger",
      "subtitle": "First words, and how each one ended",
      "categoryLabel": "CLAIMS LEDGER",
      "date": "8 May 2028",
      "author": "Whoseley claim reader",
      "headerNotePin": {
        "pinId": "d10-p01",
        "contextLabel": "Claims · Heading",
        "text": "1 November 2027 to 8 May 2028. 9,486 claims, of which 23 were closed as N2. The ledger keeps the words from Box 1. This page was picked by Hollowpeg to show every code in use."
      },
      "columns": [
        "Claim",
        "Made",
        "In their words",
        "Code",
        "Closed"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d10-p02",
              "contextLabel": "Claims · Claim 01",
              "text": "Claim 905"
            },
            {
              "pinId": "d10-p03",
              "contextLabel": "Claims · Made 01",
              "text": "Fri 19 Nov 2027, 21:15"
            },
            {
              "pinId": "d10-p04",
              "contextLabel": "Claims · Words 01",
              "text": "My wife. I think she is at her sister’s"
            },
            {
              "pinId": "d10-p05",
              "contextLabel": "Claims · Code 01",
              "text": "N2"
            },
            {
              "pinId": "d10-p06",
              "contextLabel": "Claims · Closed 01",
              "text": "Same minute"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d10-p07",
              "contextLabel": "Claims · Claim 02",
              "text": "Claim 2,160"
            },
            {
              "pinId": "d10-p08",
              "contextLabel": "Claims · Made 02",
              "text": "Tue 14 Dec 2027, 07:50"
            },
            {
              "pinId": "d10-p09",
              "contextLabel": "Claims · Words 02",
              "text": "My hat. Navy, one pheasant feather. The wedding is Saturday"
            },
            {
              "pinId": "d10-p10",
              "contextLabel": "Claims · Code 02",
              "text": "E90"
            },
            {
              "pinId": "d10-p11",
              "contextLabel": "Claims · Closed 02",
              "text": "12 Mar 2028"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d10-p12",
              "contextLabel": "Claims · Claim 03",
              "text": "Claim 3,570"
            },
            {
              "pinId": "d10-p13",
              "contextLabel": "Claims · Made 03",
              "text": "Tue 11 Jan 2028, 14:31"
            },
            {
              "pinId": "d10-p14",
              "contextLabel": "Claims · Words 03",
              "text": "One glove, brown, left"
            },
            {
              "pinId": "d10-p15",
              "contextLabel": "Claims · Code 03",
              "text": "W1"
            },
            {
              "pinId": "d10-p16",
              "contextLabel": "Claims · Closed 03",
              "text": "Same day"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d10-p17",
              "contextLabel": "Claims · Claim 04",
              "text": "Claim 3,611"
            },
            {
              "pinId": "d10-p18",
              "contextLabel": "Claims · Made 04",
              "text": "Wed 12 Jan 2028, 12:04"
            },
            {
              "pinId": "d10-p19",
              "contextLabel": "Claims · Words 04",
              "text": "Monty. He is a tabby and he will be frightened"
            },
            {
              "pinId": "d10-p20",
              "contextLabel": "Claims · Code 04",
              "text": "N2"
            },
            {
              "pinId": "d10-p21",
              "contextLabel": "Claims · Closed 04",
              "text": "Same minute"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d10-p22",
              "contextLabel": "Claims · Claim 05",
              "text": "Claim 5,318"
            },
            {
              "pinId": "d10-p23",
              "contextLabel": "Claims · Made 05",
              "text": "Tue 15 Feb 2028, 06:40"
            },
            {
              "pinId": "d10-p24",
              "contextLabel": "Claims · Words 05",
              "text": "My father’s business partner, George. He was by the window"
            },
            {
              "pinId": "d10-p25",
              "contextLabel": "Claims · Code 05",
              "text": "N2"
            },
            {
              "pinId": "d10-p26",
              "contextLabel": "Claims · Closed 05",
              "text": "Same minute"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d10-p27",
              "contextLabel": "Claims · Claim 06",
              "text": "Claim 5,980"
            },
            {
              "pinId": "d10-p28",
              "contextLabel": "Claims · Made 06",
              "text": "Mon 28 Feb 2028, 23:52"
            },
            {
              "pinId": "d10-p29",
              "contextLabel": "Claims · Words 06",
              "text": "A gold ring with writing inside"
            },
            {
              "pinId": "d10-p30",
              "contextLabel": "Claims · Code 06",
              "text": "C1"
            },
            {
              "pinId": "d10-p31",
              "contextLabel": "Claims · Closed 06",
              "text": "2 Mar 2028"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d10-p32",
              "contextLabel": "Claims · Claim 07",
              "text": "Claim 6,174"
            },
            {
              "pinId": "d10-p33",
              "contextLabel": "Claims · Made 07",
              "text": "Fri 3 Mar 2028, 10:20"
            },
            {
              "pinId": "d10-p34",
              "contextLabel": "Claims · Words 07",
              "text": "My engagement ring. It has the date in it"
            },
            {
              "pinId": "d10-p35",
              "contextLabel": "Claims · Code 07",
              "text": "P0"
            },
            {
              "pinId": "d10-p36",
              "contextLabel": "Claims · Closed 07",
              "text": "9 Mar 2028"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d10-p37",
              "contextLabel": "Claims · Claim 08",
              "text": "Claim 6,362"
            },
            {
              "pinId": "d10-p38",
              "contextLabel": "Claims · Made 08",
              "text": "Tue 7 Mar 2028, 08:15"
            },
            {
              "pinId": "d10-p39",
              "contextLabel": "Claims · Words 08",
              "text": "Grandad, in a green tin"
            },
            {
              "pinId": "d10-p40",
              "contextLabel": "Claims · Code 08",
              "text": "N2"
            },
            {
              "pinId": "d10-p41",
              "contextLabel": "Claims · Closed 08",
              "text": "Same minute"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d10-p42",
              "contextLabel": "Claims · Claim 09",
              "text": "Claim 6,980"
            },
            {
              "pinId": "d10-p43",
              "contextLabel": "Claims · Made 09",
              "text": "Sun 19 Mar 2028, 18:03"
            },
            {
              "pinId": "d10-p44",
              "contextLabel": "Claims · Words 09",
              "text": "My telephone. Cracked, blue case, pictures of my mum on it"
            },
            {
              "pinId": "d10-p45",
              "contextLabel": "Claims · Code 09",
              "text": "T14"
            },
            {
              "pinId": "d10-p46",
              "contextLabel": "Claims · Closed 09",
              "text": "3 Apr 2028"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d10-p47",
              "contextLabel": "Claims · Claim 10",
              "text": "Claim 8,183"
            },
            {
              "pinId": "d10-p48",
              "contextLabel": "Claims · Made 10",
              "text": "Wed 12 Apr 2028, 16:44"
            },
            {
              "pinId": "d10-p49",
              "contextLabel": "Claims · Words 10",
              "text": "Baby Susan. She has a cloth face and one bad eye"
            },
            {
              "pinId": "d10-p50",
              "contextLabel": "Claims · Code 10",
              "text": "N2"
            },
            {
              "pinId": "d10-p51",
              "contextLabel": "Claims · Closed 10",
              "text": "Same minute"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d10-p52",
              "contextLabel": "Claims · Claim 11",
              "text": "Claim 8,233"
            },
            {
              "pinId": "d10-p53",
              "contextLabel": "Claims · Made 11",
              "text": "Thu 13 Apr 2028, 17:20"
            },
            {
              "pinId": "d10-p54",
              "contextLabel": "Claims · Words 11",
              "text": "My acordion. It is red. I am eight"
            },
            {
              "pinId": "d10-p55",
              "contextLabel": "Claims · Code 11",
              "text": "–"
            },
            {
              "pinId": "d10-p56",
              "contextLabel": "Claims · Closed 11",
              "text": "Open"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d10-p57",
              "contextLabel": "Claims · Claim 12",
              "text": "Claim 8,988"
            },
            {
              "pinId": "d10-p58",
              "contextLabel": "Claims · Made 12",
              "text": "Fri 28 Apr 2028, 09:02"
            },
            {
              "pinId": "d10-p59",
              "contextLabel": "Claims · Words 12",
              "text": "My left leg. I took it off to sleep and got off without it"
            },
            {
              "pinId": "d10-p60",
              "contextLabel": "Claims · Code 12",
              "text": "N2"
            },
            {
              "pinId": "d10-p61",
              "contextLabel": "Claims · Closed 12",
              "text": "Same minute"
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d10-p62",
              "contextLabel": "Claims · Claim 13",
              "text": "Claim 9,181"
            },
            {
              "pinId": "d10-p63",
              "contextLabel": "Claims · Made 13",
              "text": "Tue 2 May 2028, 14:33"
            },
            {
              "pinId": "d10-p64",
              "contextLabel": "Claims · Words 13",
              "text": "One glove, brown, left, again"
            },
            {
              "pinId": "d10-p65",
              "contextLabel": "Claims · Code 13",
              "text": "W1"
            },
            {
              "pinId": "d10-p66",
              "contextLabel": "Claims · Closed 13",
              "text": "Same day"
            }
          ]
        },
        {
          "rowId": "r-14",
          "cells": [
            {
              "pinId": "d10-p67",
              "contextLabel": "Claims · Claim 14",
              "text": "Code N2"
            },
            {
              "pinId": "d10-p68",
              "contextLabel": "Claims · Made 14",
              "text": "What it means"
            },
            {
              "pinId": "d10-p69",
              "contextLabel": "Claims · Words 14",
              "text": "A person or an animal, or part of one. We cannot help with these. Give the police number, 101."
            },
            {
              "pinId": "d10-p70",
              "contextLabel": "Claims · Code 14",
              "text": "N2"
            },
            {
              "pinId": "d10-p71",
              "contextLabel": "Claims · Closed 14",
              "text": "Closed by the claim reader"
            }
          ]
        },
        {
          "rowId": "r-15",
          "cells": [
            {
              "pinId": "d10-p72",
              "contextLabel": "Claims · Claim 15",
              "text": "Codes C1 and W1"
            },
            {
              "pinId": "d10-p73",
              "contextLabel": "Claims · Made 15",
              "text": "What they mean"
            },
            {
              "pinId": "d10-p74",
              "contextLabel": "Claims · Words 15",
              "text": "C1: collected. W1: withdrawn by the person who made it."
            },
            {
              "pinId": "d10-p75",
              "contextLabel": "Claims · Code 15",
              "text": "C1, W1"
            },
            {
              "pinId": "d10-p76",
              "contextLabel": "Claims · Closed 15",
              "text": "Closed at the counter"
            }
          ]
        },
        {
          "rowId": "r-16",
          "cells": [
            {
              "pinId": "d10-p77",
              "contextLabel": "Claims · Claim 16",
              "text": "Codes E90, P0 and T14"
            },
            {
              "pinId": "d10-p78",
              "contextLabel": "Claims · Made 16",
              "text": "What they mean"
            },
            {
              "pinId": "d10-p79",
              "contextLabel": "Claims · Words 16",
              "text": "E90: 90 days and no match. P0: wrong answer to the question. T14: message not answered in 14 days."
            },
            {
              "pinId": "d10-p80",
              "contextLabel": "Claims · Code 16",
              "text": "E90, P0, T14"
            },
            {
              "pinId": "d10-p81",
              "contextLabel": "Claims · Closed 16",
              "text": "Closed by the system"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-11",
      "kind": "register",
      "code": "GREEN-11",
      "title": "The Green Book, Copied Out",
      "subtitle": "Marks, and where the guest went",
      "categoryLabel": "KEEPER’S BOOK",
      "date": "8 May 2028",
      "author": "Euphemia Vintry",
      "headerNotePin": {
        "pinId": "d11-p01",
        "contextLabel": "Green book · Heading",
        "text": "Since 1 November the screen does the ordinary ones, and I write down only the guests who need a word. That is about one in ten. I look at small things through a loupe. The first line is an old one. I keep the book open at it."
      },
      "columns": [
        "Day and guest",
        "What I saw",
        "Where it went"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d11-p02",
              "contextLabel": "Green book · Guest 01",
              "text": "19 Nov 1997, lady’s coat, camel"
            },
            {
              "pinId": "d11-p03",
              "contextLabel": "Green book · Saw 01",
              "text": "Off the replacement bus. One button is odd, sewn on in green thread. Lavender in the left pocket."
            },
            {
              "pinId": "d11-p04",
              "contextLabel": "Green book · Went 01",
              "text": "Collected on the 21st by a man who said that it was his wife’s. I did not ask him about the button. I have asked everybody since."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d11-p05",
              "contextLabel": "Green book · Guest 02",
              "text": "14 Feb 2028, gorilla"
            },
            {
              "pinId": "d11-p06",
              "contextLabel": "Green book · Saw 02",
              "text": "Horsehair and mohair, much mended at the neck. Worn flat over the left shoulder, as a stair is worn. He smells of vinegar and salt, and a little of violets."
            },
            {
              "pinId": "d11-p07",
              "contextLabel": "Green book · Went 02",
              "text": "Peg 31. The guard’s slip is pinned here: “17:52 ex Outhersea, coach B, left, by window. Marlbeck 19:06. Took two of us. G. Askerill.”"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d11-p08",
              "contextLabel": "Green book · Guest 03",
              "text": "18 Feb 2028, gold ring, thin"
            },
            {
              "pinId": "d11-p09",
              "contextLabel": "Green book · Saw 03",
              "text": "By the loupe: E. from T., 12.6.67. The seven has a bar across it, as they make them abroad."
            },
            {
              "pinId": "d11-p10",
              "contextLabel": "Green book · Went 03",
              "text": "Dome 5. Went home on 2 March, by the screen."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d11-p11",
              "contextLabel": "Green book · Guest 04",
              "text": "21 Feb 2028, umbrella, black"
            },
            {
              "pinId": "d11-p12",
              "contextLabel": "Green book · Saw 04",
              "text": "Cherry handle. A burn on it the shape of Ireland, with Donegal missing."
            },
            {
              "pinId": "d11-p13",
              "contextLabel": "Green book · Went 04",
              "text": "Went home on 3 May, by accident."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d11-p14",
              "contextLabel": "Green book · Guest 05",
              "text": "25 Feb 2028, violin"
            },
            {
              "pinId": "d11-p15",
              "contextLabel": "Green book · Saw 05",
              "text": "Three steel strings and one of gut, tied on in a hurry. The varnish has gone where a chin goes."
            },
            {
              "pinId": "d11-p16",
              "contextLabel": "Green book · Went 05",
              "text": "Peg 9. Still here."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d11-p17",
              "contextLabel": "Green book · Guest 06",
              "text": "6 Mar 2028, child’s glove, red"
            },
            {
              "pinId": "d11-p18",
              "contextLabel": "Green book · Saw 06",
              "text": "DORA inked inside the cuff. In two colours."
            },
            {
              "pinId": "d11-p19",
              "contextLabel": "Green book · Went 06",
              "text": "Peg 44. Still here."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d11-p20",
              "contextLabel": "Green book · Guest 07",
              "text": "6 Mar 2028, green tin"
            },
            {
              "pinId": "d11-p21",
              "contextLabel": "Green book · Saw 07",
              "text": "Heavy for its size. A crematorium’s name on the lid, and a telephone number."
            },
            {
              "pinId": "d11-p22",
              "contextLabel": "Green book · Went 07",
              "text": "I rang the number. Home on 17 March, day 12. His grandson told me that he had asked us on the 7th and been given the number of the police."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d11-p23",
              "contextLabel": "Green book · Guest 08",
              "text": "30 Mar 2028, birdcage"
            },
            {
              "pinId": "d11-p24",
              "contextLabel": "Green book · Saw 08",
              "text": "Empty. The door is tied open with blue wool."
            },
            {
              "pinId": "d11-p25",
              "contextLabel": "Green book · Went 08",
              "text": "Peg 150. Still here."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d11-p26",
              "contextLabel": "Green book · Guest 09",
              "text": "4 Apr 2028, pike, stuffed"
            },
            {
              "pinId": "d11-p27",
              "contextLabel": "Green book · Saw 09",
              "text": "In a glass case. Caught in 1931, says the brass. He looks as if he still minds."
            },
            {
              "pinId": "d11-p28",
              "contextLabel": "Green book · Went 09",
              "text": "Peg 151. Still here."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "log",
      "code": "TAGS-12",
      "title": "Counterfoils from the Five Halts",
      "subtitle": "The porter’s half of each tag",
      "categoryLabel": "HALT TAG BOOK",
      "date": "5 May 2028",
      "author": "Dunstan Ferrabee",
      "systemName": "Paper tag book, kept in the van",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "contextLabel": "Tags · Heading",
        "text": "The van’s first tag of the trial was 112, on 2 November, the day after the trial began with empty shelves. These are seven of the 158 since. I write the tag where I find the thing. One half goes on it, and this half stays in the book. The weather is for my own use. D.F."
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "Tags · Line 01",
          "timestamp": "Wed 10/11/27",
          "actor": "Thornmire",
          "sourceIp": "Tag 118",
          "action": "Found",
          "target": "Cornet in a case",
          "outcome": "FOG",
          "detail": "Under the bench. One valve sticks."
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "Tags · Line 02",
          "timestamp": "Tue 23/11/27",
          "actor": "Gannet Sands",
          "sourceIp": "Tag 131",
          "action": "Found",
          "target": "Waders, one pair",
          "outcome": "SLEET",
          "detail": "Hung on the fence, full."
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "Tags · Line 03",
          "timestamp": "Wed 8/12/27",
          "actor": "Cold Hassock",
          "sourceIp": "Tag 146",
          "action": "Found",
          "target": "Hat, navy, pheasant feather",
          "outcome": "HARD FROST",
          "detail": "In its box, in tissue. For a wedding, I should say."
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "Tags · Line 04",
          "timestamp": "Wed 15/12/27",
          "actor": "Mutton Row",
          "sourceIp": "Tag 152",
          "action": "Found",
          "target": "Sledge",
          "outcome": "SNOW SHOWERS",
          "detail": "Rope still wet."
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "Tags · Line 05",
          "timestamp": "Tue 4/1/28",
          "actor": "Sluice Lane",
          "sourceIp": "Tag 169",
          "action": "Found",
          "target": "Storm lantern",
          "outcome": "GALE",
          "detail": "Out."
        },
        {
          "pinId": "d12-p07",
          "contextLabel": "Tags · Line 06",
          "timestamp": "Tue 25/1/28",
          "actor": "Gannet Sands",
          "sourceIp": "Tag 188",
          "action": "Found",
          "target": "Pram wheel",
          "outcome": "DRIZZLE",
          "detail": "No pram."
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "Tags · Line 07",
          "timestamp": "Thu 2/3/28",
          "actor": "Thornmire",
          "sourceIp": "Tag 214",
          "action": "Found",
          "target": "Wooden duck",
          "outcome": "BRIGHT, COLD",
          "detail": "On the platform edge, looking up the line."
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "log",
      "code": "SENT-13",
      "title": "Message Record",
      "subtitle": "What was sent, and whether it was answered",
      "categoryLabel": "MESSAGE RECORD",
      "date": "8 May 2028",
      "author": "Whoseley message desk",
      "systemName": "Whoseley message desk, 10.81.0.14",
      "queryWindowPin": {
        "pinId": "d13-p01",
        "contextLabel": "Messages · Heading",
        "text": "10 February to 8 May 2028. A selection. Match messages and weekly messages go at 10:00. Replies to a new claim go at once."
      },
      "entries": [
        {
          "pinId": "d13-p02",
          "contextLabel": "Messages · Line 01",
          "timestamp": "All, to 8 May",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Counted",
          "target": "Telephones matched to claims",
          "outcome": "64 DELIVERED",
          "detail": "36 answered inside 14 days. 27 not answered, and those claims were closed. 1 waiting."
        },
        {
          "pinId": "d13-p03",
          "contextLabel": "Messages · Line 02",
          "timestamp": "15 Feb 06:40",
          "actor": "Claim reader",
          "sourceIp": "10.81.0.14",
          "action": "Reply",
          "target": "Claim 5,318",
          "outcome": "DELIVERED",
          "detail": "“We are sorry, we can only help with lost property. If you are worried about someone, please call 101.”"
        },
        {
          "pinId": "d13-p04",
          "contextLabel": "Messages · Line 03",
          "timestamp": "20 Mar 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Match",
          "target": "Claim 6,980, telephone",
          "outcome": "DELIVERED",
          "detail": "To 07700 900 412. “Good news! We have found your telephone.”"
        },
        {
          "pinId": "d13-p05",
          "contextLabel": "Messages · Line 04",
          "timestamp": "3 Apr 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Closed",
          "target": "Claim 6,980",
          "outcome": "NO ANSWER",
          "detail": "14 days."
        },
        {
          "pinId": "d13-p06",
          "contextLabel": "Messages · Line 05",
          "timestamp": "7 Apr 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Match",
          "target": "Claim 7,859, umbrella, green",
          "outcome": "DELIVERED",
          "detail": "Answered at 10:04."
        },
        {
          "pinId": "d13-p07",
          "contextLabel": "Messages · Line 06",
          "timestamp": "13 Apr 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Weekly",
          "target": "Claim 7,881",
          "outcome": "DELIVERED",
          "detail": "“We are still looking. We have not forgotten you.”"
        },
        {
          "pinId": "d13-p08",
          "contextLabel": "Messages · Line 07",
          "timestamp": "14 Apr 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Match",
          "target": "Claim 8,229, laptop, grey",
          "outcome": "DELIVERED",
          "detail": "Answered at 10:01."
        },
        {
          "pinId": "d13-p09",
          "contextLabel": "Messages · Line 08",
          "timestamp": "20 Apr 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Weekly",
          "target": "Claim 7,881",
          "outcome": "DELIVERED",
          "detail": "“We are still looking. We have not forgotten you.” Reply: “The wedding is on Saturday. Please.”"
        },
        {
          "pinId": "d13-p10",
          "contextLabel": "Messages · Line 09",
          "timestamp": "20 Apr 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Weekly",
          "target": "Claim 8,233",
          "outcome": "DELIVERED",
          "detail": "“We are still looking. We have not forgotten you.”"
        },
        {
          "pinId": "d13-p11",
          "contextLabel": "Messages · Line 10",
          "timestamp": "27 Apr 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Weekly",
          "target": "Claim 8,233",
          "outcome": "DELIVERED",
          "detail": "“We are still looking. We have not forgotten you.”"
        },
        {
          "pinId": "d13-p12",
          "contextLabel": "Messages · Line 11",
          "timestamp": "28 Apr 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Weekly",
          "target": "Claim 8,630",
          "outcome": "DELIVERED",
          "detail": "“We are still looking. We have not forgotten you.”"
        },
        {
          "pinId": "d13-p13",
          "contextLabel": "Messages · Line 12",
          "timestamp": "4 May 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Weekly",
          "target": "Claim 8,233",
          "outcome": "DELIVERED",
          "detail": "“We are still looking. We have not forgotten you.” Reply: “thank you for looking”"
        },
        {
          "pinId": "d13-p14",
          "contextLabel": "Messages · Line 13",
          "timestamp": "5 May 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Match",
          "target": "Claim 9,290, telephone",
          "outcome": "DELIVERED",
          "detail": "To 07700 900 655. “Good news! We have found your telephone.”"
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "register",
      "code": "MATCH-14",
      "title": "Match Ledger",
      "subtitle": "Ten matches since February",
      "categoryLabel": "MATCH LEDGER",
      "date": "8 May 2028",
      "author": "Whoseley matcher",
      "headerNotePin": {
        "pinId": "d14-p01",
        "contextLabel": "Matches · Heading",
        "text": "The score says how sure the matcher is. S1 goes out at the next ten o’clock. H7 waits. P1 has been telephoned by the office."
      },
      "columns": [
        "Claim and thing",
        "Matched",
        "Score",
        "Code",
        "Owner told"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Matches · Claim 01",
              "text": "Claim 4,719, cassette, “Mum, Christmas 1989”"
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Matches · Matched 01",
              "text": "Thu 3 Feb 2028"
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "Matches · Score 01",
              "text": "99"
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "Matches · Code 01",
              "text": "H7"
            },
            {
              "pinId": "d14-p06",
              "contextLabel": "Matches · Told 01",
              "text": "Thu 17 Feb 2028, at her home"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p07",
              "contextLabel": "Matches · Claim 02",
              "text": "Claim 5,702, scarf, grey wool"
            },
            {
              "pinId": "d14-p08",
              "contextLabel": "Matches · Matched 02",
              "text": "Tue 22 Feb 2028"
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "Matches · Score 02",
              "text": "71"
            },
            {
              "pinId": "d14-p10",
              "contextLabel": "Matches · Code 02",
              "text": "S1"
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "Matches · Told 02",
              "text": "Wed 23 Feb 2028"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p12",
              "contextLabel": "Matches · Claim 03",
              "text": "Claim 6,611, spectacles"
            },
            {
              "pinId": "d14-p13",
              "contextLabel": "Matches · Matched 03",
              "text": "Sun 12 Mar 2028"
            },
            {
              "pinId": "d14-p14",
              "contextLabel": "Matches · Score 03",
              "text": "93"
            },
            {
              "pinId": "d14-p15",
              "contextLabel": "Matches · Code 03",
              "text": "P1"
            },
            {
              "pinId": "d14-p16",
              "contextLabel": "Matches · Told 03",
              "text": "Mon 13 Mar 2028"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p17",
              "contextLabel": "Matches · Claim 04",
              "text": "Claim 7,881, wedding speech, page three crossed out"
            },
            {
              "pinId": "d14-p18",
              "contextLabel": "Matches · Matched 04",
              "text": "Thu 6 Apr 2028"
            },
            {
              "pinId": "d14-p19",
              "contextLabel": "Matches · Score 04",
              "text": "98"
            },
            {
              "pinId": "d14-p20",
              "contextLabel": "Matches · Code 04",
              "text": "H7"
            },
            {
              "pinId": "d14-p21",
              "contextLabel": "Matches · Told 04",
              "text": "Thu 4 May 2028, at his home"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d14-p22",
              "contextLabel": "Matches · Claim 05",
              "text": "Claim 7,859, umbrella, green"
            },
            {
              "pinId": "d14-p23",
              "contextLabel": "Matches · Matched 05",
              "text": "Thu 6 Apr 2028"
            },
            {
              "pinId": "d14-p24",
              "contextLabel": "Matches · Score 05",
              "text": "96"
            },
            {
              "pinId": "d14-p25",
              "contextLabel": "Matches · Code 05",
              "text": "S1"
            },
            {
              "pinId": "d14-p26",
              "contextLabel": "Matches · Told 05",
              "text": "Fri 7 Apr 2028"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d14-p27",
              "contextLabel": "Matches · Claim 06",
              "text": "Claim 8,233, accordion, red, a child’s"
            },
            {
              "pinId": "d14-p28",
              "contextLabel": "Matches · Matched 06",
              "text": "Thu 13 Apr 2028"
            },
            {
              "pinId": "d14-p29",
              "contextLabel": "Matches · Score 06",
              "text": "97"
            },
            {
              "pinId": "d14-p30",
              "contextLabel": "Matches · Code 06",
              "text": "H7"
            },
            {
              "pinId": "d14-p31",
              "contextLabel": "Matches · Told 06",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d14-p32",
              "contextLabel": "Matches · Claim 07",
              "text": "Claim 8,229, laptop, grey, worth £1,400"
            },
            {
              "pinId": "d14-p33",
              "contextLabel": "Matches · Matched 07",
              "text": "Thu 13 Apr 2028"
            },
            {
              "pinId": "d14-p34",
              "contextLabel": "Matches · Score 07",
              "text": "99"
            },
            {
              "pinId": "d14-p35",
              "contextLabel": "Matches · Code 07",
              "text": "S1"
            },
            {
              "pinId": "d14-p36",
              "contextLabel": "Matches · Told 07",
              "text": "Fri 14 Apr 2028"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d14-p37",
              "contextLabel": "Matches · Claim 08",
              "text": "Claim 8,630, tin of buttons, his late wife’s"
            },
            {
              "pinId": "d14-p38",
              "contextLabel": "Matches · Matched 08",
              "text": "Fri 21 Apr 2028"
            },
            {
              "pinId": "d14-p39",
              "contextLabel": "Matches · Score 08",
              "text": "96"
            },
            {
              "pinId": "d14-p40",
              "contextLabel": "Matches · Code 08",
              "text": "H7"
            },
            {
              "pinId": "d14-p41",
              "contextLabel": "Matches · Told 08",
              "text": "–"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d14-p42",
              "contextLabel": "Matches · Claim 09",
              "text": "Claim 8,871, pushchair"
            },
            {
              "pinId": "d14-p43",
              "contextLabel": "Matches · Matched 09",
              "text": "Wed 26 Apr 2028"
            },
            {
              "pinId": "d14-p44",
              "contextLabel": "Matches · Score 09",
              "text": "95"
            },
            {
              "pinId": "d14-p45",
              "contextLabel": "Matches · Code 09",
              "text": "S1"
            },
            {
              "pinId": "d14-p46",
              "contextLabel": "Matches · Told 09",
              "text": "Thu 27 Apr 2028"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d14-p47",
              "contextLabel": "Matches · Claim 10",
              "text": "Claim 9,187, tap shoe, right"
            },
            {
              "pinId": "d14-p48",
              "contextLabel": "Matches · Matched 10",
              "text": "Tue 2 May 2028"
            },
            {
              "pinId": "d14-p49",
              "contextLabel": "Matches · Score 10",
              "text": "95"
            },
            {
              "pinId": "d14-p50",
              "contextLabel": "Matches · Code 10",
              "text": "H7"
            },
            {
              "pinId": "d14-p51",
              "contextLabel": "Matches · Told 10",
              "text": "–"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "register",
      "code": "SHOW-15",
      "title": "Listings and Answers",
      "subtitle": "What people were shown, and what they said",
      "categoryLabel": "LISTING REGISTER",
      "date": "8 May 2028",
      "author": "Whoseley picture desk",
      "headerNotePin": {
        "pinId": "d15-p01",
        "contextLabel": "Listings · Release note",
        "text": "Release note 1.9, Monday 17 January 2028. Every item is now shown at its best. Pictures are cleaned of dirt, marks and shadows, and the words are written from the clean picture. A person with a claim is sent the picture and the words. After 7 days without a match, both go on the public page."
      },
      "columns": [
        "Thing",
        "Listed",
        "Words beside the picture",
        "Answers"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Listings · Thing 01",
              "text": "Umbrella, yellow"
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "Listings · Listed 01",
              "text": "9 Dec 2027"
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Listings · Words 01",
              "text": "Yellow umbrella. One rib bent. Tea stain near the edge."
            },
            {
              "pinId": "d15-p05",
              "contextLabel": "Listings · Answers 01",
              "text": "Shown to 1 person. “Mine.”"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d15-p06",
              "contextLabel": "Listings · Thing 02",
              "text": "Umbrella, black"
            },
            {
              "pinId": "d15-p07",
              "contextLabel": "Listings · Listed 02",
              "text": "23 Feb 2028"
            },
            {
              "pinId": "d15-p08",
              "contextLabel": "Listings · Words 02",
              "text": "Black umbrella with a smooth wooden handle."
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "Listings · Answers 02",
              "text": "Shown to 2 people. Both said “Not mine.”"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d15-p10",
              "contextLabel": "Listings · Thing 03",
              "text": "Ring, gold"
            },
            {
              "pinId": "d15-p11",
              "contextLabel": "Listings · Listed 03",
              "text": "Public page, 25 Feb 2028"
            },
            {
              "pinId": "d15-p12",
              "contextLabel": "Listings · Words 03",
              "text": "Thin gold ring. Engraved: E. from T., 12.6.61."
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "Listings · Answers 03",
              "text": "Seen 64 times."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d15-p14",
              "contextLabel": "Listings · Thing 04",
              "text": "Violin"
            },
            {
              "pinId": "d15-p15",
              "contextLabel": "Listings · Listed 04",
              "text": "29 Feb 2028"
            },
            {
              "pinId": "d15-p16",
              "contextLabel": "Listings · Words 04",
              "text": "Violin with four steel strings. Even varnish."
            },
            {
              "pinId": "d15-p17",
              "contextLabel": "Listings · Answers 04",
              "text": "Shown to 1 person. “Not mine.”"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d15-p18",
              "contextLabel": "Listings · Thing 05",
              "text": "Glove, child’s"
            },
            {
              "pinId": "d15-p19",
              "contextLabel": "Listings · Listed 05",
              "text": "8 Mar 2028"
            },
            {
              "pinId": "d15-p20",
              "contextLabel": "Listings · Words 05",
              "text": "Red glove with a plain lining."
            },
            {
              "pinId": "d15-p21",
              "contextLabel": "Listings · Answers 05",
              "text": "Shown to 1 person. “Not mine.”"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d15-p22",
              "contextLabel": "Listings · Thing 06",
              "text": "Laptop, grey"
            },
            {
              "pinId": "d15-p23",
              "contextLabel": "Listings · Listed 06",
              "text": "14 Apr 2028"
            },
            {
              "pinId": "d15-p24",
              "contextLabel": "Listings · Words 06",
              "text": "Grey laptop with a sticker of a heron."
            },
            {
              "pinId": "d15-p25",
              "contextLabel": "Listings · Answers 06",
              "text": "Shown to 1 person. “Mine.”"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d15-p26",
              "contextLabel": "Listings · Thing 07",
              "text": "December, one listing in three"
            },
            {
              "pinId": "d15-p27",
              "contextLabel": "Listings · Listed 07",
              "text": "1 to 31 Dec 2027"
            },
            {
              "pinId": "d15-p28",
              "contextLabel": "Listings · Words 07",
              "text": "118 shown to a person with a claim"
            },
            {
              "pinId": "d15-p29",
              "contextLabel": "Listings · Answers 07",
              "text": "6 said “Not mine.”"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d15-p30",
              "contextLabel": "Listings · Thing 08",
              "text": "January, one listing in three"
            },
            {
              "pinId": "d15-p31",
              "contextLabel": "Listings · Listed 08",
              "text": "1 to 31 Jan 2028"
            },
            {
              "pinId": "d15-p32",
              "contextLabel": "Listings · Words 08",
              "text": "126 shown to a person with a claim"
            },
            {
              "pinId": "d15-p33",
              "contextLabel": "Listings · Answers 08",
              "text": "17 said “Not mine.”"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d15-p34",
              "contextLabel": "Listings · Thing 09",
              "text": "February, one listing in three"
            },
            {
              "pinId": "d15-p35",
              "contextLabel": "Listings · Listed 09",
              "text": "1 to 29 Feb 2028"
            },
            {
              "pinId": "d15-p36",
              "contextLabel": "Listings · Words 09",
              "text": "140 shown to a person with a claim"
            },
            {
              "pinId": "d15-p37",
              "contextLabel": "Listings · Answers 09",
              "text": "31 said “Not mine.”"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d15-p38",
              "contextLabel": "Listings · Thing 10",
              "text": "March, one listing in three"
            },
            {
              "pinId": "d15-p39",
              "contextLabel": "Listings · Listed 10",
              "text": "1 to 31 Mar 2028"
            },
            {
              "pinId": "d15-p40",
              "contextLabel": "Listings · Words 10",
              "text": "151 shown to a person with a claim"
            },
            {
              "pinId": "d15-p41",
              "contextLabel": "Listings · Answers 10",
              "text": "34 said “Not mine.”"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "notes",
      "code": "EXPORT-16",
      "title": "A Wet Thursday with the Export",
      "subtitle": "Notes to go with the trial export",
      "categoryLabel": "WORK NOTES",
      "date": "28 Apr 2028",
      "author": "Jem Cutlack",
      "meetingLocation": "The buffet, on the floor by the hats",
      "attendeesPin": {
        "pinId": "d16-p01",
        "contextLabel": "Export · Who was there",
        "text": "Me. Mr Marlbeck. Miss Vintry until the kettle boiled."
      },
      "agendaItems": [
        {
          "heading": "What came",
          "entries": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Export · The file",
              "text": "One file, sent on Tuesday 25 April. It has 1,911 lines, and there were 1,911 things here that morning. I counted. So nothing is missing, which is brilliant."
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Export · The columns",
              "text": "Record number, picture, date found, status. That’s the lot."
            },
            {
              "pinId": "d16-p04",
              "contextLabel": "Export · Three lines from it",
              "text": "0451744, pic_9f03c.jpg, 2028-02-21, HERE. 0451720, pic_71be0.jpg, 2028-02-14, HERE. 0452006, pic_c48d2.jpg, 2028-04-04, HERE."
            }
          ]
        },
        {
          "heading": "How pegs work",
          "entries": [
            {
              "pinId": "d16-p05",
              "contextLabel": "Export · Pegs",
              "text": "You hang a thing on a free peg and type the peg number on the counter screen. That’s how you find it again. There’s no label on the thing itself, because Miss Vintry says that guests aren’t parcels."
            },
            {
              "pinId": "d16-p06",
              "contextLabel": "Export · When something goes",
              "text": "The peg’s free again the same day. Peg 12 has been a cello, a wetsuit and an accordion since Christmas."
            }
          ]
        },
        {
          "heading": "What I tried",
          "entries": [
            {
              "pinId": "d16-p07",
              "contextLabel": "Export · Ten lines",
              "text": "I turned the counter screen off, to be fair, and picked ten lines out of the file. Then I went to find the ten things."
            },
            {
              "pinId": "d16-p08",
              "contextLabel": "Export · How it went",
              "text": "I got three. Mr Marlbeck, obviously. The birdcage. The pike. The other seven were four black umbrellas, two gloves and a grey scarf, and I found lots of those. It took from two o’clock until the 16:40."
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "Export · Miss Vintry",
              "text": "She said that in the old days you looked in the green book, and it said which hook and what was odd about it. She wasn’t being mean. She was looking for her glasses."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d16-p10",
          "contextLabel": "Export · To do",
          "text": "Ask Emeka about it. Ask it properly, because he only tells you what you ask."
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "certificate",
      "code": "FIBRE-17",
      "title": "Collection Note",
      "subtitle": "Left at the back gate",
      "categoryLabel": "COLLECTION NOTE",
      "date": "25 Apr 2028",
      "author": "Ossingthorpe Fibres",
      "issuerName": "Ossingthorpe Fibres Ltd, Dewsbury",
      "standardTitle": "Mixed soft goods, by weight",
      "certificateNumberPin": {
        "pinId": "d17-p01",
        "contextLabel": "Collection note · Number",
        "text": "OF 2028/117"
      },
      "registeredEntityPin": {
        "pinId": "d17-p02",
        "contextLabel": "Collection note · Collected from",
        "text": "Second Carriage Trust, back gate, Tuesday 25 April 2028"
      },
      "scopeStatementPin": {
        "pinId": "d17-p03",
        "contextLabel": "Collection note · What was collected",
        "text": "Mixed soft, 9 sacks. Bears, various, 41, saved up by the Trust since the end of March. Coats, damp, 30. 212 kilos in all, at 11p a kilo."
      },
      "coveredLocationsPin": {
        "pinId": "d17-p04",
        "contextLabel": "Collection note · Where it goes",
        "text": "Shed 2, Dewsbury. Eyes, buttons and zips off first, then to the teeth."
      },
      "validityDatesPin": {
        "pinId": "d17-p05",
        "contextLabel": "Collection note · Worked on",
        "text": "Thursday 27 April 2028. Shed 2 runs on Thursdays."
      },
      "accreditationNotePin": {
        "pinId": "d17-p06",
        "contextLabel": "Collection note · Leaves us as",
        "text": "Flock, for mattresses, saddles and punchbags. Nothing is wasted. The eyes go in a tin, because nobody likes to throw them out."
      },
      "signatory": "Nathan Axelthwaite, foreman"
    },
    {
      "id": "doc-18",
      "kind": "email",
      "code": "POST-18",
      "title": "Letters About the 17:52",
      "subtitle": "The letters desk file, February to May",
      "categoryLabel": "LETTERS",
      "date": "3 May 2028",
      "author": "Averil Hebblewhite",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Marigold Snelgar, Marlbeck",
          "to": "The Railway, Outhersea",
          "sentAt": "21 February 2028",
          "subject": "Monday the 14th",
          "headerPin": {
            "pinId": "d18-p01",
            "contextLabel": "Letters · Heading, 21 February 2028",
            "text": "From Marigold Snelgar, Marlbeck, 21 February 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Letters · 21 February, the train",
              "text": "On Monday the 14th I was on the 17:52 from Outhersea with George. It had been a long day. At Eskerby Junction a woman went down on the ice, and I got out to help her. The doors shut and the train went on with George in it. He was in coach B, on the left, by the window."
            },
            {
              "pinId": "d18-p03",
              "contextLabel": "Letters · 21 February, the form",
              "text": "I filled in your form at twenty to seven the next morning. It told me at once that you only deal with lost property, and it gave me the number of the police. I would like somebody to read it again."
            }
          ]
        },
        {
          "messageId": "m-02",
          "from": "Averil Hebblewhite, Letters Desk",
          "to": "Marigold Snelgar",
          "sentAt": "24 February 2028",
          "subject": "Your friend",
          "headerPin": {
            "pinId": "d18-p04",
            "contextLabel": "Letters · Heading, 24 February 2028",
            "text": "From Averil Hebblewhite, Letters Desk, 24 February 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d18-p05",
              "contextLabel": "Letters · 24 February, the reply",
              "text": "I am so sorry. I have asked the guard, and he remembers nobody who was unwell. If you could tell me what your friend looks like, I will put it up in the mess room. Please do ring 101 if you are at all worried."
            }
          ]
        },
        {
          "messageId": "m-03",
          "from": "Marigold Snelgar, Marlbeck",
          "to": "Averil Hebblewhite",
          "sentAt": "13 March 2028",
          "subject": "What he looks like",
          "headerPin": {
            "pinId": "d18-p06",
            "contextLabel": "Letters · Heading, 13 March 2028",
            "text": "From Marigold Snelgar, Marlbeck, 13 March 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d18-p07",
              "contextLabel": "Letters · 13 March, his looks",
              "text": "He is about five foot four sitting down, dark, heavily built, and going grey across the shoulders. He will not have said anything."
            },
            {
              "pinId": "d18-p08",
              "contextLabel": "Letters · 13 March, his work",
              "text": "He worked with my father on the front for forty-one summers, 1971 to 2011. Dad did the talking. He was at the funeral that morning, in the front row, and people came up to him afterwards who had not come up to me."
            }
          ]
        },
        {
          "messageId": "m-04",
          "from": "Averil Hebblewhite, Letters Desk",
          "to": "Marigold Snelgar",
          "sentAt": "16 March 2028",
          "subject": "I have rung them myself",
          "headerPin": {
            "pinId": "d18-p09",
            "contextLabel": "Letters · Heading, 16 March 2028",
            "text": "From Averil Hebblewhite, Letters Desk, 16 March 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d18-p10",
              "contextLabel": "Letters · 16 March, the reply",
              "text": "I did not like to think of him out in this weather, so I have rung the police myself. They will call on you. I have also put a card up at every halt."
            }
          ]
        },
        {
          "messageId": "m-05",
          "from": "Marigold Snelgar, Marlbeck",
          "to": "Averil Hebblewhite",
          "sentAt": "10 April 2028",
          "subject": "Your police",
          "headerPin": {
            "pinId": "d18-p11",
            "contextLabel": "Letters · Heading, 10 April 2028",
            "text": "From Marigold Snelgar, Marlbeck, 10 April 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d18-p12",
              "contextLabel": "Letters · 10 April, the police",
              "text": "Two constables came. They were very young and very polite. They looked at his photograph for some time, and then at each other, and said that he was not a matter for them. They each had a second biscuit."
            },
            {
              "pinId": "d18-p13",
              "contextLabel": "Letters · 10 April, the window",
              "text": "On Saturday I came to your lost property office. It is shut on Saturdays, and the blinds were down. I tune pianos in the week."
            }
          ]
        },
        {
          "messageId": "m-06",
          "from": "Marigold Snelgar, Marlbeck",
          "to": "Averil Hebblewhite",
          "sentAt": "2 May 2028",
          "subject": "Eleven weeks",
          "headerPin": {
            "pinId": "d18-p14",
            "contextLabel": "Letters · Heading, 2 May 2028",
            "text": "From Marigold Snelgar, Marlbeck, 2 May 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d18-p15",
              "contextLabel": "Letters · 2 May, ninety days",
              "text": "It was eleven weeks yesterday. A man on the platform told me that you keep things for ninety days. I would not call George a thing. But I have counted, and it comes to Saturday the 13th, and you are shut on Saturdays."
            },
            {
              "pinId": "d18-p16",
              "contextLabel": "Letters · 2 May, the police again",
              "text": "I have had no answer to my last letter, which is not like you. Please do not give me the number of the police."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "policy",
      "code": "TRUST-19",
      "title": "What We Can Take, and What We Cannot",
      "subtitle": "For drivers, volunteers and anybody with a van",
      "categoryLabel": "ACCEPTANCE LIST",
      "date": "3 Jan 2028",
      "author": "Rosina Bannockley",
      "docControl": {
        "versionPin": {
          "pinId": "d19-p01",
          "contextLabel": "Trust list · Version",
          "text": "Ninth version, 3 January 2028"
        },
        "ownerPin": {
          "pinId": "d19-p02",
          "contextLabel": "Trust list · Owner",
          "text": "R. Bannockley, warehouse"
        },
        "reviewCyclePin": {
          "pinId": "d19-p03",
          "contextLabel": "Trust list · Review",
          "text": "Whenever something arrives that nobody thought of"
        },
        "classificationPin": {
          "pinId": "d19-p04",
          "contextLabel": "Trust list · Pinned up",
          "text": "Inside the roller door, at eye level"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Yes, please",
          "clauses": [
            {
              "pinId": "d19-p05",
              "contextLabel": "Trust list · Item 1.1",
              "text": "Coats, books, tools, suitcases, cricket bags, musical instruments. If it can be mended, Derek mends it."
            },
            {
              "pinId": "d19-p06",
              "contextLabel": "Trust list · Item 1.2",
              "text": "A thing that we sell pays for a carriage seat. We take people to hospital by train when they have nobody to go with. Last year it was 3,120 seats."
            }
          ]
        },
        {
          "number": "2",
          "heading": "No, I am sorry",
          "clauses": [
            {
              "pinId": "d19-p07",
              "contextLabel": "Trust list · Item 2.1",
              "text": "Soft toys without a maker’s label. The law does not ask for a label on a second-hand toy. It asks that the toy is safe, and I cannot tell without one. That is my rule, and I sleep better."
            },
            {
              "pinId": "d19-p08",
              "contextLabel": "Trust list · Item 2.2",
              "text": "Anything over 15 kilos. We have one lift and two bad backs."
            },
            {
              "pinId": "d19-p09",
              "contextLabel": "Trust list · Item 2.3",
              "text": "Odd shoes, wet things, wheels without the thing that they came off."
            }
          ]
        },
        {
          "number": "3",
          "heading": "What happens to the noes",
          "clauses": [
            {
              "pinId": "d19-p10",
              "contextLabel": "Trust list · Item 3.1",
              "text": "They go onward. O.F. take them away on Tuesdays and pay us by weight. It comes to about three things in every ten that the railway sends."
            },
            {
              "pinId": "d19-p11",
              "contextLabel": "Trust list · Item 3.2",
              "text": "I tell Hollowpeg each Friday what we kept and what went onward. They thank me by return."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "policy",
      "code": "SHARES-20",
      "title": "Shareholders’ Agreement",
      "subtitle": "Extract: the clauses that touch Whoseley",
      "categoryLabel": "AGREEMENT",
      "date": "30 Sep 2026",
      "author": "Hollowpeg Ltd",
      "docControl": {
        "versionPin": {
          "pinId": "d20-p01",
          "contextLabel": "Agreement · Date",
          "text": "Signed 30 September 2026"
        },
        "ownerPin": {
          "pinId": "d20-p02",
          "contextLabel": "Agreement · Parties",
          "text": "Hollowpeg Ltd, I. Wolstencrake, and Kwartelveld Pictures B.V. of Hilversum"
        },
        "reviewCyclePin": {
          "pinId": "d20-p03",
          "contextLabel": "Agreement · Ends",
          "text": "When Kwartelveld holds less than 10 per cent, or when both sides agree in writing"
        },
        "classificationPin": {
          "pinId": "d20-p04",
          "contextLabel": "Agreement · Copies",
          "text": "Three. This one came from I. Wolstencrake"
        }
      },
      "sections": [
        {
          "number": "2",
          "heading": "Money",
          "clauses": [
            {
              "pinId": "d20-p05",
              "contextLabel": "Agreement · Clause 2.1",
              "text": "Kwartelveld pays £240,000 for 26 per cent of the shares. The money is to be in the bank by noon on the day of signing."
            },
            {
              "pinId": "d20-p06",
              "contextLabel": "Agreement · Clause 2.2",
              "text": "Kwartelveld names one director."
            }
          ]
        },
        {
          "number": "6",
          "heading": "Pictures",
          "clauses": [
            {
              "pinId": "d20-p07",
              "contextLabel": "Agreement · Clause 6.1",
              "text": "Kwartelveld has the first look at matches of interest, in the viewing room, for up to 28 days from the match."
            },
            {
              "pinId": "d20-p08",
              "contextLabel": "Agreement · Clause 6.2",
              "text": "A match is of interest if Kwartelveld thinks that it has a story in it."
            },
            {
              "pinId": "d20-p09",
              "contextLabel": "Agreement · Clause 6.3",
              "text": "Kwartelveld may send the person a message to ask where they live, and need not say why. Nobody is filmed who has not said yes on the doorstep."
            }
          ]
        },
        {
          "number": "9",
          "heading": "Customers",
          "clauses": [
            {
              "pinId": "d20-p10",
              "contextLabel": "Agreement · Clause 9.4",
              "text": "Hollowpeg tells its customers who its shareholders are. It need not tell them the terms."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "email",
      "code": "BOARD-21",
      "title": "A Director Writes",
      "subtitle": "Three messages from April",
      "categoryLabel": "EMAILS",
      "date": "26 Apr 2028",
      "author": "Ismay Wolstencrake",
      "messages": [
        {
          "messageId": "m-01",
          "from": "Cornelis Hoepelman, Hilversum",
          "to": "Ismay Wolstencrake",
          "sentAt": "14 April 2028",
          "subject": "The boy",
          "headerPin": {
            "pinId": "d21-p01",
            "contextLabel": "Producer · Heading, 14 April 2028",
            "text": "From Cornelis Hoepelman, Hilversum, 14 April 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p02",
              "contextLabel": "Producer · Message 1, the boy",
              "text": "Dear Ismay, I have seen the little red accordion and I have had to walk round the canal. He is eight. He has spelled it wrong. Whoever wrote that machine of yours, kiss him from me."
            },
            {
              "pinId": "d21-p03",
              "contextLabel": "Producer · Message 1, the second week",
              "text": "You ask me why we do not go at once. On the first day a person is only annoyed. In the second week they have given up. Then we knock. Nobody has ever been angry at the door."
            }
          ]
        },
        {
          "messageId": "m-02",
          "from": "Ismay Wolstencrake, Leeds",
          "to": "Cornelis Hoepelman",
          "sentAt": "20 April 2028",
          "subject": "The speech",
          "headerPin": {
            "pinId": "d21-p04",
            "contextLabel": "Producer · Heading, 20 April 2028",
            "text": "From Ismay Wolstencrake, Leeds, 20 April 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p05",
              "contextLabel": "Producer · Message 2",
              "text": "Cornelis, the man with the speech has a wedding on Saturday. Could you let that one go? I would take it to him myself."
            }
          ]
        },
        {
          "messageId": "m-03",
          "from": "Cornelis Hoepelman, Hilversum",
          "to": "Ismay Wolstencrake",
          "sentAt": "21 April 2028",
          "subject": "The speech",
          "headerPin": {
            "pinId": "d21-p06",
            "contextLabel": "Producer · Heading, 21 April 2028",
            "text": "From Cornelis Hoepelman, Hilversum, 21 April 2028"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-p07",
              "contextLabel": "Producer · Message 3, the speech",
              "text": "I am sorry, our camera is in Groningen until May. He will speak from the heart, and it will be better. Afterwards we bring him the paper, and he reads us page three. I have cried already."
            },
            {
              "pinId": "d21-p08",
              "contextLabel": "Producer · Message 3, the buttons",
              "text": "The buttons came today. A tin, and each coat has its slip. Leave that one with me."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "register",
      "code": "COUNTER-22",
      "title": "Books from the Counter",
      "subtitle": "Collections, the safe and the bank",
      "categoryLabel": "COUNTER BOOKS",
      "date": "5 May 2028",
      "author": "Euphemia Vintry and Jem Cutlack",
      "headerNotePin": {
        "pinId": "d22-p01",
        "contextLabel": "Counter · Heading",
        "text": "Copied from the collections book, the safe book and the paying-in book, 1 November 2027 to 5 May 2028. The rule that money does not sleep in the buffet is from 1958. It means that cash goes to the bank on the day that it is found, and the owner gets a cheque."
      },
      "columns": [
        "Book and day",
        "What",
        "What was said or done",
        "Signed"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d22-p02",
              "contextLabel": "Counter · Entry 01",
              "text": "Collections, Thu 2 Mar 2028"
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "Counter · What 01",
              "text": "Ring, gold"
            },
            {
              "pinId": "d22-p04",
              "contextLabel": "Counter · Said 01",
              "text": "Asked what is written inside. Said: E. from T., 12.6.61. A gentleman, in driving gloves. Given."
            },
            {
              "pinId": "d22-p05",
              "contextLabel": "Counter · Signed 01",
              "text": "J.C."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d22-p06",
              "contextLabel": "Counter · Entry 02",
              "text": "Collections, Thu 9 Mar 2028"
            },
            {
              "pinId": "d22-p07",
              "contextLabel": "Counter · What 02",
              "text": "Ring, gold"
            },
            {
              "pinId": "d22-p08",
              "contextLabel": "Counter · Said 02",
              "text": "Asked the same. Mrs E. Aubreystone said: E. from T., 12.6.67. No match. After a wrong answer the screen shows nothing more, so nobody knew to tell her that the dome was empty. She asked for a chair, and then for her coat."
            },
            {
              "pinId": "d22-p09",
              "contextLabel": "Counter · Signed 02",
              "text": "J.C."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d22-p10",
              "contextLabel": "Counter · Entry 03",
              "text": "Collections, Fri 17 Mar 2028"
            },
            {
              "pinId": "d22-p11",
              "contextLabel": "Counter · What 03",
              "text": "Green tin"
            },
            {
              "pinId": "d22-p12",
              "contextLabel": "Counter · Said 03",
              "text": "Given to a grandson. He had brought a rucksack, and then carried it in his arms."
            },
            {
              "pinId": "d22-p13",
              "contextLabel": "Counter · Signed 03",
              "text": "E.V."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d22-p14",
              "contextLabel": "Counter · Entry 04",
              "text": "Collections, Tuesdays, 11 Jan to 2 May 2028"
            },
            {
              "pinId": "d22-p15",
              "contextLabel": "Counter · What 04",
              "text": "W. Spindlove"
            },
            {
              "pinId": "d22-p16",
              "contextLabel": "Counter · Said 04",
              "text": "17 claims made and 17 withdrawn. Nothing asked for and nothing handed over. 17 teas."
            },
            {
              "pinId": "d22-p17",
              "contextLabel": "Counter · Signed 04",
              "text": "E.V."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d22-p18",
              "contextLabel": "Counter · Entry 05",
              "text": "Safe, passports"
            },
            {
              "pinId": "d22-p19",
              "contextLabel": "Counter · What 05",
              "text": "In 31, out 22"
            },
            {
              "pinId": "d22-p20",
              "contextLabel": "Counter · Said 05",
              "text": "9 left. The counter screen says 9."
            },
            {
              "pinId": "d22-p21",
              "contextLabel": "Counter · Signed 05",
              "text": "Two names on all 53"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d22-p22",
              "contextLabel": "Counter · Entry 06",
              "text": "Safe, bank cards"
            },
            {
              "pinId": "d22-p23",
              "contextLabel": "Counter · What 06",
              "text": "In 88, out 74"
            },
            {
              "pinId": "d22-p24",
              "contextLabel": "Counter · Said 06",
              "text": "14 left. The counter screen says 14."
            },
            {
              "pinId": "d22-p25",
              "contextLabel": "Counter · Signed 06",
              "text": "Two names on all 162"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d22-p26",
              "contextLabel": "Counter · Entry 07",
              "text": "Safe, medicines"
            },
            {
              "pinId": "d22-p27",
              "contextLabel": "Counter · What 07",
              "text": "In 19, out 16"
            },
            {
              "pinId": "d22-p28",
              "contextLabel": "Counter · Said 07",
              "text": "3 left. The counter screen says 3."
            },
            {
              "pinId": "d22-p29",
              "contextLabel": "Counter · Signed 07",
              "text": "Two names on all 35"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d22-p30",
              "contextLabel": "Counter · Entry 08",
              "text": "Paying-in, November 2027"
            },
            {
              "pinId": "d22-p31",
              "contextLabel": "Counter · What 08",
              "text": "3 purses"
            },
            {
              "pinId": "d22-p32",
              "contextLabel": "Counter · Said 08",
              "text": "£164.20"
            },
            {
              "pinId": "d22-p33",
              "contextLabel": "Counter · Signed 08",
              "text": "E.V."
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d22-p34",
              "contextLabel": "Counter · Entry 09",
              "text": "Paying-in, December 2027"
            },
            {
              "pinId": "d22-p35",
              "contextLabel": "Counter · What 09",
              "text": "5 purses"
            },
            {
              "pinId": "d22-p36",
              "contextLabel": "Counter · Said 09",
              "text": "£412.75"
            },
            {
              "pinId": "d22-p37",
              "contextLabel": "Counter · Signed 09",
              "text": "E.V."
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d22-p38",
              "contextLabel": "Counter · Entry 10",
              "text": "Paying-in, January 2028"
            },
            {
              "pinId": "d22-p39",
              "contextLabel": "Counter · What 10",
              "text": "2 purses"
            },
            {
              "pinId": "d22-p40",
              "contextLabel": "Counter · Said 10",
              "text": "£38.10"
            },
            {
              "pinId": "d22-p41",
              "contextLabel": "Counter · Signed 10",
              "text": "J.C."
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d22-p42",
              "contextLabel": "Counter · Entry 11",
              "text": "Paying-in, February 2028"
            },
            {
              "pinId": "d22-p43",
              "contextLabel": "Counter · What 11",
              "text": "4 purses"
            },
            {
              "pinId": "d22-p44",
              "contextLabel": "Counter · Said 11",
              "text": "£229.85"
            },
            {
              "pinId": "d22-p45",
              "contextLabel": "Counter · Signed 11",
              "text": "E.V."
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d22-p46",
              "contextLabel": "Counter · Entry 12",
              "text": "Paying-in, March 2028"
            },
            {
              "pinId": "d22-p47",
              "contextLabel": "Counter · What 12",
              "text": "4 purses"
            },
            {
              "pinId": "d22-p48",
              "contextLabel": "Counter · Said 12",
              "text": "£301.50"
            },
            {
              "pinId": "d22-p49",
              "contextLabel": "Counter · Signed 12",
              "text": "J.C."
            }
          ]
        },
        {
          "rowId": "r-13",
          "cells": [
            {
              "pinId": "d22-p50",
              "contextLabel": "Counter · Entry 13",
              "text": "Paying-in, April 2028"
            },
            {
              "pinId": "d22-p51",
              "contextLabel": "Counter · What 13",
              "text": "4 purses"
            },
            {
              "pinId": "d22-p52",
              "contextLabel": "Counter · Said 13",
              "text": "£240.00"
            },
            {
              "pinId": "d22-p53",
              "contextLabel": "Counter · Signed 13",
              "text": "E.V."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "register",
      "code": "NEWS-23",
      "title": "Public Search: News and notices",
      "subtitle": "Results for “Hollowpeg”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "8 May 2028",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d23-p01",
        "contextLabel": "News and notices · Heading",
        "text": "Every result for “Hollowpeg”, newest first."
      },
      "columns": [
        "Headline",
        "Extract",
        "Source",
        "Published"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d23-p02",
              "contextLabel": "News and notices · Headline 01",
              "text": "Small railway up for a big clock"
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "News and notices · Extract 01",
              "text": "The Eskerby & Marlbeck is on the shortlist for Best Kept Clock. Its lost property system, by Hollowpeg, was not entered."
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "News and notices · Source 01",
              "text": "Branch Line Monthly"
            },
            {
              "pinId": "d23-p05",
              "contextLabel": "News and notices · Date 01",
              "text": "21 Apr 2028"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d23-p06",
              "contextLabel": "News and notices · Headline 02",
              "text": "Tonight: De Tweede Week"
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "News and notices · Extract 02",
              "text": "A new series. People who had stopped hoping get back what they lost. In the first programme a woman in England hears her mother’s voice on an old cassette. Kwartelveld Pictures, with thanks to Hollowpeg."
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "News and notices · Source 02",
              "text": "Dutch television guide"
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "News and notices · Date 02",
              "text": "30 Mar 2028"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d23-p10",
              "contextLabel": "News and notices · Headline 03",
              "text": "Furniture still locked in store"
            },
            {
              "pinId": "d23-p11",
              "contextLabel": "News and notices · Extract 03",
              "text": "Hollowpeg Storage Ltd, of Swindon, was wound up in the High Court on Tuesday. About sixty families cannot get at their furniture. Directors: G. and L. Attlebury. Company formed in 2009."
            },
            {
              "pinId": "d23-p12",
              "contextLabel": "News and notices · Source 03",
              "text": "The Swindon Lamplighter"
            },
            {
              "pinId": "d23-p13",
              "contextLabel": "News and notices · Date 03",
              "text": "10 Mar 2028"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d23-p14",
              "contextLabel": "News and notices · Headline 04",
              "text": "Everything is somewhere"
            },
            {
              "pinId": "d23-p15",
              "contextLabel": "News and notices · Extract 04",
              "text": "“Everything is somewhere,” says Ismay Wolstencrake, founder of Hollowpeg Ltd of Leeds. Returns on a small railway have gone from 19 in 100 to 34."
            },
            {
              "pinId": "d23-p16",
              "contextLabel": "News and notices · Source 04",
              "text": "Transport Property News"
            },
            {
              "pinId": "d23-p17",
              "contextLabel": "News and notices · Date 04",
              "text": "2 Mar 2028"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d23-p18",
              "contextLabel": "News and notices · Headline 05",
              "text": "Whoseley finds the way home"
            },
            {
              "pinId": "d23-p19",
              "contextLabel": "News and notices · Extract 05",
              "text": "“Everything is somewhere,” says Ismay Wolstencrake, founder of Hollowpeg Ltd of Leeds. Issued by Hollowpeg Ltd."
            },
            {
              "pinId": "d23-p20",
              "contextLabel": "News and notices · Source 05",
              "text": "Trade release"
            },
            {
              "pinId": "d23-p21",
              "contextLabel": "News and notices · Date 05",
              "text": "1 Mar 2028"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d23-p22",
              "contextLabel": "News and notices · Headline 06",
              "text": "Bunting mystery solved"
            },
            {
              "pinId": "d23-p23",
              "contextLabel": "News and notices · Extract 06",
              "text": "The 200 yards of bunting lost after last summer’s fete at Hollowpeg Green was in the vicar’s other shed."
            },
            {
              "pinId": "d23-p24",
              "contextLabel": "News and notices · Source 06",
              "text": "The Hollowpeg Green Parish Sheet"
            },
            {
              "pinId": "d23-p25",
              "contextLabel": "News and notices · Date 06",
              "text": "6 Feb 2028"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-24",
      "kind": "register",
      "code": "ALBUM-24",
      "title": "Album of the Promenade",
      "subtitle": "Eight cards out of ninety",
      "categoryLabel": "POSTCARD ALBUM",
      "date": "10 May 2028",
      "author": "Outhersea Library",
      "headerNotePin": {
        "pinId": "d24-p01",
        "contextLabel": "Album · Heading",
        "text": "Asked for by the railway, for the walls of the coffee shop. Fronts described and backs copied out by the library. The album smells of pipe smoke."
      },
      "columns": [
        "Card",
        "Front",
        "Back"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d24-p02",
              "contextLabel": "Album · Card 01",
              "text": "Card 3, 1908"
            },
            {
              "pinId": "d24-p03",
              "contextLabel": "Album · Front 01",
              "text": "The pier, from the bandstand. Everybody in a hat."
            },
            {
              "pinId": "d24-p04",
              "contextLabel": "Album · Back 01",
              "text": "Weather fair. Ate a crab."
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d24-p05",
              "contextLabel": "Album · Card 02",
              "text": "Card 11, 1926"
            },
            {
              "pinId": "d24-p06",
              "contextLabel": "Album · Front 02",
              "text": "The railway station with flags out."
            },
            {
              "pinId": "d24-p07",
              "contextLabel": "Album · Back 02",
              "text": "They say there will be a second platform. I shall believe it when I stand on it."
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d24-p08",
              "contextLabel": "Album · Card 03",
              "text": "Card 24, 1937"
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "Album · Front 03",
              "text": "Bathing machines, empty."
            },
            {
              "pinId": "d24-p10",
              "contextLabel": "Album · Back 03",
              "text": "Dearest, it has rained since Tuesday and I have read all of your book. He did it."
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d24-p11",
              "contextLabel": "Album · Card 04",
              "text": "Card 41, 1974"
            },
            {
              "pinId": "d24-p12",
              "contextLabel": "Album · Front 04",
              "text": "A striped booth on the front. A painted board says: “Snelgar’s Happy Snaps. Have your picture taken with GEORGE.” A man in a boater is looking at the sky."
            },
            {
              "pinId": "d24-p13",
              "contextLabel": "Album · Back 04",
              "text": "Queued forty minutes. Worth it. D. would not let go of his hand."
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d24-p14",
              "contextLabel": "Album · Card 05",
              "text": "Card 42, 1979"
            },
            {
              "pinId": "d24-p15",
              "contextLabel": "Album · Front 05",
              "text": "A family of five on a bench. In the middle, on a box, a gorilla in a straw hat. Each child has an arm round his left shoulder."
            },
            {
              "pinId": "d24-p16",
              "contextLabel": "Album · Back 05",
              "text": "Gran says that he is better company than Uncle Ted."
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d24-p17",
              "contextLabel": "Album · Card 06",
              "text": "Card 57, 1983"
            },
            {
              "pinId": "d24-p18",
              "contextLabel": "Album · Front 06",
              "text": "The lifeboat, and most of the town."
            },
            {
              "pinId": "d24-p19",
              "contextLabel": "Album · Back 06",
              "text": "All home safe. Kettle on."
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d24-p20",
              "contextLabel": "Album · Card 07",
              "text": "Card 77, 1996"
            },
            {
              "pinId": "d24-p21",
              "contextLabel": "Album · Front 07",
              "text": "The same booth, repainted. The man in the boater is older. The gorilla is not."
            },
            {
              "pinId": "d24-p22",
              "contextLabel": "Album · Back 07",
              "text": "I had one of these done with my dad and now I have had one done with my lad."
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d24-p23",
              "contextLabel": "Album · Card 08",
              "text": "Card 90, 2004"
            },
            {
              "pinId": "d24-p24",
              "contextLabel": "Album · Front 08",
              "text": "The front in winter. One dog."
            },
            {
              "pinId": "d24-p25",
              "contextLabel": "Album · Back 08",
              "text": "No message."
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-10",
      "title": "Claims ledger",
      "providerName": "Hollowpeg",
      "description": "A page of claims as people wrote them, with the list of closing codes.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-11",
      "title": "A page of the green book",
      "providerName": "Euphemia Vintry",
      "description": "Miss Vintry’s own notes on things that she says need a word.",
      "slotCost": 1
    },
    {
      "id": "req-03",
      "documentId": "doc-12",
      "title": "Counterfoils of the halt tags",
      "providerName": "Dunstan Ferrabee",
      "description": "The half of each tag that stays in the porter’s book.",
      "slotCost": 1
    },
    {
      "id": "req-04",
      "documentId": "doc-13",
      "title": "Message record",
      "providerName": "Hollowpeg",
      "description": "Messages sent to people with claims since February.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-14",
      "title": "Match ledger",
      "providerName": "Hollowpeg",
      "description": "Ten matches, with the score and what was done next.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-15",
      "title": "Listings and answers",
      "providerName": "Hollowpeg",
      "description": "What owners were shown, what they said, and the January release note.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-16",
      "title": "Trial export, and what Jem did with it",
      "providerName": "Jem Cutlack",
      "description": "The first lines of the export, the rules for pegs, and an afternoon’s work.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-17",
      "title": "O.F. collection note, 25 April",
      "providerName": "Second Carriage Trust",
      "description": "The slip that a driver leaves at the back gate.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-18",
      "title": "Letters from a passenger",
      "providerName": "Letters desk, Outhersea",
      "description": "Four letters about one journey, and two replies.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-19",
      "title": "What the charity will take",
      "providerName": "Second Carriage Trust",
      "description": "What the Trust takes, by label and by weight, and what it does with the rest.",
      "slotCost": 2
    },
    {
      "id": "req-11",
      "documentId": "doc-20",
      "title": "Shareholders’ agreement, four clauses",
      "providerName": "Hollowpeg",
      "description": "An extract from the agreement made when Kwartelveld bought its shares.",
      "slotCost": 2
    },
    {
      "id": "req-12",
      "documentId": "doc-21",
      "title": "Emails with the Hollowpeg board",
      "providerName": "Hollowpeg",
      "description": "Three messages between a director and the founder, April.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-22",
      "title": "Collections and paying-in books",
      "providerName": "Railway",
      "description": "Books from the counter: who signed for what, and what went to the bank.",
      "slotCost": 2
    },
    {
      "id": "req-14",
      "documentId": "doc-23",
      "title": "News and notices",
      "providerName": "Public sources",
      "description": "Press and trade stories that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    },
    {
      "id": "req-15",
      "documentId": "doc-24",
      "title": "Album of the promenade",
      "providerName": "Outhersea Library",
      "description": "Old postcards of the front at Outhersea: the bandstand, the booths and the people.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Euphemia Vintry",
      "role": "Keeper of Lost Property",
      "organisation": "Eskerby & Marlbeck Railway",
      "location": "The buffet, Eskerby Junction",
      "tileAccent": "mint",
      "portraitVariant": 4,
      "slotCost": 1,
      "bio": "Sixty-three. Has kept other people’s things since 1997. Wears a loupe on a bootlace and brown gloves with the fingers cut off.",
      "openingLine": "Come through the flap and mind the birdcage. Everybody here is waiting for somebody, so we try not to shout.",
      "defaultPinReaction": "I have not been introduced to that one.",
      "questions": [
        {
          "id": "i01-q1",
          "prompt": "What goes into the green book?",
          "response": "What is wrong with them. A thing that is perfect could be anybody’s. It is the burn on the handle and the odd button that say whose it is. A person shown a clean umbrella sees an umbrella. Shown the burn, they see the night that they did it.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Euphemia Vintry · Answer 1"
        },
        {
          "id": "i01-q2",
          "prompt": "Why did you change the gorilla’s record?",
          "response": "Because it was wrong. Mr Askerill is a fine tenor and he types with his gloves on. He had the train, the height and the weight wrong, and I put them right from his own slip and from the parcels scale. I looked at the date for a long time as well. It was correct, so I left it. I should like you to know that I looked.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Euphemia Vintry · Answer 2"
        },
        {
          "id": "i01-q3",
          "prompt": "What do you want to happen to him?",
          "response": "I want him to go home. I have started to say good morning to him, so I am no longer a safe person to ask. If a guest stays too long you begin to think that he came to see you.",
          "responsePinId": "i01-p03",
          "responseContextLabel": "Euphemia Vintry · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i01-r1",
          "triggerPinIds": [
            "d15-p06",
            "d15-p14",
            "d15-p18",
            "d15-p01"
          ],
          "reaction": "A smooth wooden handle? It has Ireland burned into it. And the glove has the child’s name in. They have washed their faces and sent them out to be recognised.",
          "reactionPinId": "i01-p04",
          "reactionContextLabel": "Euphemia Vintry · Reply 1"
        },
        {
          "id": "i01-r2",
          "triggerPinIds": [
            "d15-p10",
            "d22-p02",
            "d22-p06"
          ],
          "reaction": "Sixty-seven. I had it under the loupe for ten minutes. If that gentleman said sixty-one, then he was not remembering it. He was reading it. Oh, that poor woman, and I had Mr Cutlack fetch her coat.",
          "reactionPinId": "i01-p05",
          "reactionContextLabel": "Euphemia Vintry · Reply 2"
        },
        {
          "id": "i01-r3",
          "triggerPinIds": [
            "d09-p08",
            "d13-p14",
            "d13-p02",
            "d10-p42",
            "d09-p17"
          ],
          "reaction": "Every one delivered? Well, they would be. They are in with the fish knives. I have been charging them so that somebody could ring up and ask for them.",
          "reactionPinId": "i01-p06",
          "reactionContextLabel": "Euphemia Vintry · Reply 3"
        },
        {
          "id": "i01-r4",
          "triggerPinIds": [
            "d10-p22",
            "d18-p07",
            "d18-p02",
            "d18-p08",
            "d10-p67"
          ],
          "reaction": "Five foot four, sitting down. I measured that. I have had lunch with him since February. Would you read me the rest, please, and would you read it slowly?",
          "reactionPinId": "i01-p07",
          "reactionContextLabel": "Euphemia Vintry · Reply 4"
        },
        {
          "id": "i01-r5",
          "triggerPinIds": [
            "d04-p50",
            "d22-p30",
            "d22-p34",
            "d22-p38",
            "d22-p42",
            "d22-p46",
            "d22-p50",
            "d03-p12"
          ],
          "reaction": "It goes to the bank before the bank shuts. My first week here a purse stood in the back overnight with nine pounds in it, and I did not sleep. Look in the paying-in book. It is all there, purse by purse.",
          "reactionPinId": "i01-p08",
          "reactionContextLabel": "Euphemia Vintry · Reply 5"
        },
        {
          "id": "i01-r6",
          "triggerPinIds": [
            "d22-p14",
            "d10-p12",
            "d10-p62",
            "d05-p03"
          ],
          "reaction": "The new rule says that nobody comes through the flap without a claim. He and Mrs Spindlove had that table every Tuesday for as long as there was a buffet. So he loses something. I put the kettle on at twenty-five past two.",
          "reactionPinId": "i01-p09",
          "reactionContextLabel": "Euphemia Vintry · Reply 6"
        },
        {
          "id": "i01-r7",
          "triggerPinIds": [
            "d08-p32",
            "d19-p10",
            "d17-p03",
            "d17-p06",
            "d19-p07",
            "d19-p08"
          ],
          "reaction": "I read them out as they went on the van. Forty-one of them. I said “good luck” to each one.",
          "reactionPinId": "i01-p10",
          "reactionContextLabel": "Euphemia Vintry · Reply 7"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Jem Cutlack",
      "role": "Assistant",
      "organisation": "Eskerby & Marlbeck Railway",
      "location": "The buffet, Eskerby Junction",
      "tileAccent": "amber",
      "portraitVariant": 1,
      "slotCost": 1,
      "bio": "Twenty-two. Asked for Whoseley in his interview for the job. Finishes other people’s sentences, and usually finishes them as something else.",
      "openingLine": "You’ll want to know about the, what is it, the biscuits. No? The system. Sorry. Sit anywhere that hasn’t got a hat on it.",
      "defaultPinReaction": "Is that the one that. No. I thought I knew what you were going to say.",
      "questions": [
        {
          "id": "i02-q1",
          "prompt": "What is Whoseley like to work with?",
          "response": "It’s lovely. A man rang from a lay-by about his dad’s watch, and it had it in four seconds, and he couldn’t speak. We do about sixteen of those a day now. We used to do nine. Whatever else you find, please put that in.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Jem Cutlack · Answer 1"
        },
        {
          "id": "i02-q2",
          "prompt": "Could you find things without the counter screen?",
          "response": "I had a go. I had the file of everything, and I couldn’t find my way back from it. It knows there’s a black umbrella and it doesn’t know which hook. The screen knows the hook. But if they went, the screen would go with them, wouldn’t it?",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Jem Cutlack · Answer 2"
        },
        {
          "id": "i02-q3",
          "prompt": "What does Mr Spindlove lose?",
          "response": "He’s lost the same glove nine times. I type it in for him, because he doesn’t like the telephone. I used to ask him what he was after. Then I saw which chair he sits in. There are two chairs at that table.",
          "responsePinId": "i02-p03",
          "responseContextLabel": "Jem Cutlack · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i02-r1",
          "triggerPinIds": [
            "d16-p03",
            "d16-p05",
            "d16-p06",
            "d16-p08",
            "d02-p30",
            "d02-p31"
          ],
          "reaction": "There’s no peg in it. That’s what it is. All the things came back, and all the lines came back, and nothing says which line is which thing. There’s nineteen hundred of them.",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Jem Cutlack · Reply 1"
        },
        {
          "id": "i02-r2",
          "triggerPinIds": [
            "d17-p03",
            "d17-p04",
            "d17-p06",
            "d08-p32",
            "d19-p10"
          ],
          "reaction": "To the teeth of what? I told people they’d gone to a good home. A little girl rang up in April. I said that her bear had gone to a good home.",
          "reactionPinId": "i02-p05",
          "reactionContextLabel": "Jem Cutlack · Reply 2"
        },
        {
          "id": "i02-r3",
          "triggerPinIds": [
            "d22-p02",
            "d15-p10",
            "d22-p06",
            "d11-p08"
          ],
          "reaction": "The screen said it matched. He was nice. He said that it was his grandmother’s, and I said that you must be so, and he said relieved. I finished it for him, or he finished it for me. I never looked at the book.",
          "reactionPinId": "i02-p06",
          "reactionContextLabel": "Jem Cutlack · Reply 3"
        },
        {
          "id": "i02-r4",
          "triggerPinIds": [
            "d04-p10",
            "d04-p14"
          ],
          "reaction": "He’s on Friday’s list. I’ve looked at the list a lot. I asked whether I could have him, and rule 1.4 says that I can’t. I do see why. It’d be a very crowded flat.",
          "reactionPinId": "i02-p07",
          "reactionContextLabel": "Jem Cutlack · Reply 4"
        },
        {
          "id": "i02-r5",
          "triggerPinIds": [
            "d10-p22",
            "d10-p47",
            "d10-p57",
            "d10-p37",
            "d10-p67"
          ],
          "reaction": "We never see these. It says Closed, and it goes off the top. Hang on. Susan is on peg 88. I’ve dusted Susan.",
          "reactionPinId": "i02-p08",
          "reactionContextLabel": "Jem Cutlack · Reply 5"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Dunstan Ferrabee",
      "role": "Porter for the Five Halts",
      "organisation": "Eskerby & Marlbeck Railway",
      "location": "The van, in the yard",
      "tileAccent": "white",
      "portraitVariant": 5,
      "slotCost": 1,
      "bio": "Sixty-one. Has driven round the halts since 2002. Speaks when there is weather.",
      "openingLine": "Eighth of May. Dry till four.",
      "defaultPinReaction": "Wasn’t there. Couldn’t say.",
      "questions": [
        {
          "id": "i03-q1",
          "prompt": "What do you do at the halts?",
          "response": "Sweep. Lamp. Look under the bench. Tuesday to Friday, all five. If there’s a thing, I tag it. The date goes on it there and then, standing where it was. My tags don’t wait for the van.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Dunstan Ferrabee · Answer 1"
        },
        {
          "id": "i03-q2",
          "prompt": "How do you write a date?",
          "response": "Day, month, year. Same as on a gravestone. Eighth of December, hard frost, a hat in its box. That’s an eight, then a twelve. I’ve done it so since school.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Dunstan Ferrabee · Answer 2"
        },
        {
          "id": "i03-q3",
          "prompt": "Did anybody ever come to the halts about a thing?",
          "response": "Woman at Cold Hassock. Sixteenth of December, a Thursday, sleet. Asked about a hat. I said it was safe at the Junction and she’d ninety days. She had two days to her daughter’s wedding.",
          "responsePinId": "i03-p03",
          "responseContextLabel": "Dunstan Ferrabee · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i03-r1",
          "triggerPinIds": [
            "d08-p02",
            "d08-p08",
            "d08-p44",
            "d08-p62",
            "d12-p04",
            "d12-p02",
            "d12-p08",
            "d12-p06"
          ],
          "reaction": "Look here. I’ll lay them out. Tenth of November, the cornet. Theirs says October the eleventh. Eighth of December, theirs says August. Second of March, theirs says February the third. Now the twenty-third of November. Right. Fifteenth of December. Right. There’s no fifteenth month, is there. It has to get those right.",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Dunstan Ferrabee · Reply 1",
          "early": {
            "questionId": "i03-q2",
            "reaction": "I wrote it right. I always write it right.",
            "reactionPinId": "i03-p08",
            "reactionContextLabel": "Dunstan Ferrabee · First reply 1"
          }
        },
        {
          "id": "i03-r2",
          "triggerPinIds": [
            "d03-p06",
            "d05-p08"
          ],
          "reaction": "Load Friday. Lock it. Out at eight on the Monday. It’s never gone early and it’s never gone late. What’s in it isn’t up to me.",
          "reactionPinId": "i03-p05",
          "reactionContextLabel": "Dunstan Ferrabee · Reply 2"
        },
        {
          "id": "i03-r3",
          "triggerPinIds": [
            "d05-p10"
          ],
          "reaction": "Second of March, that duck. Bright, cold. I thought she’d see it. She’s quicker than me as a rule.",
          "reactionPinId": "i03-p06",
          "reactionContextLabel": "Dunstan Ferrabee · Reply 3"
        },
        {
          "id": "i03-r4",
          "triggerPinIds": [
            "d18-p02",
            "d18-p07",
            "d18-p08"
          ],
          "reaction": "Fourteenth of February. Ice on every platform by five. There was a card up at the halts about a missing man. I looked for him. I looked in the ditches.",
          "reactionPinId": "i03-p07",
          "reactionContextLabel": "Dunstan Ferrabee · Reply 4"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Walter Spindlove",
      "role": "Retired signalman",
      "organisation": "Visitor to the buffet",
      "location": "The table by the urn",
      "tileAccent": "ultraviolet",
      "portraitVariant": 2,
      "slotCost": 1,
      "bio": "Eighty-three. Worked the Eskerby box for forty-six years. Carries a watch that is right and mentions it.",
      "openingLine": "Good afternoon. You are two minutes early, which is a courtesy. Do sit. Not that chair, if you would not mind. The other.",
      "defaultPinReaction": "I am afraid that it was not on my section.",
      "questions": [
        {
          "id": "i04-q1",
          "prompt": "What brings you here every Tuesday?",
          "response": "I mislay things. It is my age. I arrive at fourteen thirty and I am generally reunited by sixteen hundred. I should not like it to be looked into any further than that.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Walter Spindlove · Answer 1"
        },
        {
          "id": "i04-q2",
          "prompt": "What do you see from your chair?",
          "response": "Everything that comes in at that door, and the up platform in the mirror. Miss Vintry reads the names out on a Friday, I am told, though I have never been here on a Friday. The young man talks to the gorilla. I have heard worse conversations in a signal box.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Walter Spindlove · Answer 2"
        },
        {
          "id": "i04-q3",
          "prompt": "Did you ever go to the sea at Outhersea?",
          "response": "Never once. I sent forty thousand people there every summer, and I was on the levers. There was a boy at school with me, Selwyn Snelgar, who went and made his living on the front. He would photograph anything that stood still. I read that he had died, in February. I would have gone to it, but they held it on a Monday.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "Walter Spindlove · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i04-r1",
          "triggerPinIds": [
            "d22-p14",
            "d10-p12",
            "d10-p62",
            "d05-p03",
            "d03-p11"
          ],
          "reaction": "Ah. Seventeen. I had hoped that nobody was counting. In January there was a notice on the door, claims only. I had no claim. So I went home, and I came back with one glove. Vera and I had this table from 1971. It was always a Tuesday, because of the shifts.",
          "reactionPinId": "i04-p04",
          "reactionContextLabel": "Walter Spindlove · Reply 1"
        },
        {
          "id": "i04-r2",
          "triggerPinIds": [
            "d04-p50",
            "d22-p30",
            "d22-p50"
          ],
          "reaction": "Miss Vintry walks to the bank with it. I have set my watch by her. Fifteen ten, in all weathers, with the bag held in front of her like a lamp.",
          "reactionPinId": "i04-p05",
          "reactionContextLabel": "Walter Spindlove · Reply 2"
        },
        {
          "id": "i04-r3",
          "triggerPinIds": [
            "d04-p10",
            "d04-p14"
          ],
          "reaction": "He is excellent company. He has the look of somebody who was always in the middle. I cannot explain that. One notices, on a Tuesday.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "Walter Spindlove · Reply 3"
        },
        {
          "id": "i04-r4",
          "triggerPinIds": [
            "d18-p08",
            "d24-p11",
            "d24-p14"
          ],
          "reaction": "Snelgar. There cannot be two. He had a partner, I know that much. He used to say that he took the pictures and that his partner did all the work.",
          "reactionPinId": "i04-p07",
          "reactionContextLabel": "Walter Spindlove · Reply 4"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Marigold Snelgar",
      "role": "Passenger, has written to the letters desk",
      "organisation": "Member of the public",
      "location": "Marlbeck, by telephone after six",
      "tileAccent": "coral",
      "portraitVariant": 3,
      "slotCost": 2,
      "bio": "Fifty-nine. Tunes pianos in schools and chapels. Writes a plain letter.",
      "openingLine": "Before you start, I have the number for the police. I have it twice, and two of the police.",
      "defaultPinReaction": "That is nothing to do with me, or with George.",
      "questions": [
        {
          "id": "i05-q1",
          "prompt": "Who is George?",
          "response": "He was my dad’s business partner. That is what Dad called him and it is what I put on your form. Forty-one summers on the front, and never a cross word. Dad and George. When I was small I thought that it was one name.",
          "responsePinId": "i05-p01",
          "responseContextLabel": "Marigold Snelgar · Answer 1"
        },
        {
          "id": "i05-q2",
          "prompt": "What happened on the train?",
          "response": "I put him by the window, on the left, because he likes the sea side. I had his box wedged with my coat. Then that poor woman fell, and I was out on the platform holding her glasses, and the doors went. I watched him go. I will tell you honestly that I waved.",
          "responsePinId": "i05-p02",
          "responseContextLabel": "Marigold Snelgar · Answer 2"
        },
        {
          "id": "i05-q3",
          "prompt": "What would you like the railway to do?",
          "response": "Look. That is all. I have filled in your form and I have written four times, and I have been told very kindly each time that he is not something you keep. Everybody is sorry. Nobody has gone and looked.",
          "responsePinId": "i05-p03",
          "responseContextLabel": "Marigold Snelgar · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i05-r1",
          "triggerPinIds": [
            "d04-p10",
            "d11-p05",
            "d04-p14"
          ],
          "reaction": "Read me that again. Which shoulder? That is where they put their arm. Everybody did, for the picture. Forty-one summers of arms. Do not tell me that you have him unless you have him. Write down that I am asking, and put my name, and put it at the top.",
          "reactionPinId": "i05-p04",
          "reactionContextLabel": "Marigold Snelgar · Reply 1"
        },
        {
          "id": "i05-r2",
          "triggerPinIds": [
            "d10-p22",
            "d10-p67"
          ],
          "reaction": "“Same minute.” I sat up until twenty to seven to do that, because I wanted to be first.",
          "reactionPinId": "i05-p05",
          "reactionContextLabel": "Marigold Snelgar · Reply 2"
        },
        {
          "id": "i05-r3",
          "triggerPinIds": [
            "d18-p15",
            "d03-p06",
            "d08-p32"
          ],
          "reaction": "Friday. I have the chapel at Mutton Row on Friday. They can sing without it.",
          "reactionPinId": "i05-p06",
          "reactionContextLabel": "Marigold Snelgar · Reply 3"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Ismay Wolstencrake",
      "role": "Founder",
      "organisation": "Hollowpeg Ltd",
      "location": "Leeds, by video",
      "tileAccent": "amber",
      "portraitVariant": 6,
      "slotCost": 2,
      "bio": "Forty-one. Cries easily and is not embarrassed by it. Keeps an odd button on a chain round her neck.",
      "openingLine": "Is that the buffet behind you? Is that a real urn? I am sorry. Ask me anything.",
      "defaultPinReaction": "I would have to ask Emeka. He would tell you exactly that, and nothing else.",
      "questions": [
        {
          "id": "i06-q1",
          "prompt": "Why did you start Hollowpeg?",
          "response": "I was ten. My mum left her coat on a bus and she was cold all that winter and she would not buy another one. She said that it was somewhere. So I built the thing that would have found it. That is the whole company, really. The rest is computers.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "Ismay Wolstencrake · Answer 1"
        },
        {
          "id": "i06-q2",
          "prompt": "Who else sees a match?",
          "response": "Emeka sees them all. Kwartelveld sees them, in the viewing room, as they come. It is in our agreement. They are lovely people. They cry more than I do.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Ismay Wolstencrake · Answer 2"
        },
        {
          "id": "i06-q3",
          "prompt": "What would you do if we asked you to change something?",
          "response": "I would ask which day you wanted it by. I am not proud. There are nine of us and we are good at finding things. If a customer said to me “we will not sign while that is in it”, I would have something to take to a board meeting. I have never had that.",
          "responsePinId": "i06-p03",
          "responseContextLabel": "Ismay Wolstencrake · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i06-r1",
          "triggerPinIds": [
            "d14-p02",
            "d14-p17",
            "d14-p27",
            "d14-p37",
            "d14-p47",
            "d13-p07",
            "d13-p09",
            "d13-p10",
            "d13-p11",
            "d13-p13",
            "d13-p12"
          ],
          "reaction": "All right. That is Cornelis. He gets twenty-eight days with the ones that he likes, and until then we say that we are still looking. In September 2026 I could not pay anybody. I had told nine people that it would be fine. He paid by noon. I asked him to let the wedding one go, and I did not ask twice. I should have driven it there.",
          "reactionPinId": "i06-p04",
          "reactionContextLabel": "Ismay Wolstencrake · Reply 1",
          "early": {
            "questionId": "i06-q2",
            "reaction": "Those are quality checks. We like to be sure before we get somebody’s hopes up.",
            "reactionPinId": "i06-p08",
            "reactionContextLabel": "Ismay Wolstencrake · First reply 1"
          }
        },
        {
          "id": "i06-r2",
          "triggerPinIds": [
            "d20-p07",
            "d20-p08",
            "d20-p10"
          ],
          "reaction": "You were not meant to need that. I mean that I hoped you would not. Clause 9.4 says that I need not tell you the terms. It does not say that I must not, so I sent it.",
          "reactionPinId": "i06-p05",
          "reactionContextLabel": "Ismay Wolstencrake · Reply 2"
        },
        {
          "id": "i06-r3",
          "triggerPinIds": [
            "d08-p32",
            "d17-p03",
            "d17-p06",
            "d19-p10",
            "d19-p11"
          ],
          "reaction": "It says Rehomed because there is one button, and it says Rehomed. Rosina sends a list on Fridays. I thought that “onward” was a nice word. I did not ask her where.",
          "reactionPinId": "i06-p06",
          "reactionContextLabel": "Ismay Wolstencrake · Reply 3"
        },
        {
          "id": "i06-r4",
          "triggerPinIds": [
            "d11-p01"
          ],
          "reaction": "Green thread. She sewed that button on in the car. Would you ask Miss Vintry whether I could come and see the page? I would not touch it.",
          "reactionPinId": "i06-p07",
          "reactionContextLabel": "Ismay Wolstencrake · Reply 4"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Emeka Rowbarton",
      "role": "Data Engineer",
      "organisation": "Hollowpeg Ltd",
      "location": "Leeds, by video",
      "tileAccent": "mint",
      "portraitVariant": 1,
      "slotCost": 2,
      "bio": "Thirty-four. Answers the question that he was asked. Has noticed that people seldom ask the next one.",
      "openingLine": "I have an hour. I will answer what you ask. If you think that there is more to say, there usually is.",
      "defaultPinReaction": "That is not a question.",
      "questions": [
        {
          "id": "i07-q1",
          "prompt": "What does the system do with words it does not expect?",
          "response": "It puts the claim in the nearest box. One of the boxes is for people and animals. If a claim has a family word in it, or a name and “he” or “she”, that is usually the nearest. That box closes the claim. I built it in a week, after a man reported his wife.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Emeka Rowbarton · Answer 1"
        },
        {
          "id": "i07-q2",
          "prompt": "What happens to a photograph after it is taken?",
          "response": "There are two. The matcher uses the first one, exactly as it was taken. The owner is sent the second one. That one has been tidied, and the words are written from it. The two are not compared.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Emeka Rowbarton · Answer 2"
        },
        {
          "id": "i07-q3",
          "prompt": "How do you test a change?",
          "response": "I ask whether it does what it was meant to do. I was asked to make the pictures nicer, and they are nicer. I was asked to read the halt file, and I tested it with a file that I wrote myself on the twentieth of October. It read every line.",
          "responsePinId": "i07-p03",
          "responseContextLabel": "Emeka Rowbarton · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i07-r1",
          "triggerPinIds": [
            "d10-p22",
            "d10-p37",
            "d10-p47",
            "d10-p57",
            "d18-p07",
            "d18-p02"
          ],
          "reaction": "“My father’s business partner, George. He was by the window.” It was found the evening before, by a window. It would have matched at ninety-something if it had got as far as the matcher. I never sent it there. I am sorry, could we stop for a minute?",
          "reactionPinId": "i07-p04",
          "reactionContextLabel": "Emeka Rowbarton · Reply 1",
          "early": {
            "questionId": "i07-q1",
            "reaction": "It was closed correctly. N2 is the code for that.",
            "reactionPinId": "i07-p12",
            "reactionContextLabel": "Emeka Rowbarton · First reply 1"
          }
        },
        {
          "id": "i07-r2",
          "triggerPinIds": [
            "d14-p02",
            "d14-p17",
            "d14-p27",
            "d14-p37",
            "d14-p47"
          ],
          "reaction": "H7 means wait. I was asked to make a code that waits, and it waits. Nobody asked me what it is waiting for, and I should have asked them.",
          "reactionPinId": "i07-p05",
          "reactionContextLabel": "Emeka Rowbarton · Reply 2"
        },
        {
          "id": "i07-r3",
          "triggerPinIds": [
            "d08-p02",
            "d08-p08",
            "d08-p44",
            "d08-p62",
            "d12-p04",
            "d12-p02",
            "d12-p08"
          ],
          "reaction": "The import came from an American library. It takes the first number as the month. If the first number is more than twelve it swaps them, and it does not tell anybody. My test file was all dated the twentieth.",
          "reactionPinId": "i07-p06",
          "reactionContextLabel": "Emeka Rowbarton · Reply 3"
        },
        {
          "id": "i07-r4",
          "triggerPinIds": [
            "d15-p01",
            "d15-p06",
            "d15-p14",
            "d15-p18",
            "d15-p34",
            "d15-p26",
            "d11-p11",
            "d11-p14"
          ],
          "reaction": "Six in 118, and then 31 in 140. I had that table. It was in a report called Listings, and I was asked how many listings there were.",
          "reactionPinId": "i07-p07",
          "reactionContextLabel": "Emeka Rowbarton · Reply 4"
        },
        {
          "id": "i07-r5",
          "triggerPinIds": [
            "d15-p10",
            "d11-p08",
            "d22-p06"
          ],
          "reaction": "The tidying takes out scratches. I would have to look at the first photograph to say what else it took out of that one. I will look tonight.",
          "reactionPinId": "i07-p08",
          "reactionContextLabel": "Emeka Rowbarton · Reply 5"
        },
        {
          "id": "i07-r6",
          "triggerPinIds": [
            "d16-p03",
            "d16-p08",
            "d16-p05"
          ],
          "reaction": "The railway asked for all of the records. I sent all of the records. I checked the count twice.",
          "reactionPinId": "i07-p09",
          "reactionContextLabel": "Emeka Rowbarton · Reply 6"
        },
        {
          "id": "i07-r7",
          "triggerPinIds": [
            "d04-p14",
            "d02-p27",
            "d01-p10"
          ],
          "reaction": "Three corrections, all hers, and all in the open. She opened the date on 21 February and closed it again without typing anything. The history keeps that as well.",
          "reactionPinId": "i07-p10",
          "reactionContextLabel": "Emeka Rowbarton · Reply 7"
        },
        {
          "id": "i07-r8",
          "triggerPinIds": [
            "d13-p02",
            "d10-p42",
            "d09-p08"
          ],
          "reaction": "Twenty-seven delivered and not answered. I wondered about that. Delivered only means that the telephone was switched on.",
          "reactionPinId": "i07-p11",
          "reactionContextLabel": "Emeka Rowbarton · Reply 8"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The charity says that it cannot take a soft toy without a label."
      },
      {
        "id": "c-02",
        "text": "The letters desk says that a passenger’s friend has been missing since February."
      },
      {
        "id": "c-03",
        "text": "The rules say that money does not sleep in the buffet."
      },
      {
        "id": "c-04",
        "text": "The rules say that the counter is open only to people with a live claim."
      },
      {
        "id": "c-05",
        "text": "The rules say that the van is loaded on a Friday and leaves on a Monday."
      },
      {
        "id": "c-06",
        "text": "The rules say that two people sign for passports, bank cards and medicines."
      },
      {
        "id": "c-07",
        "text": "The shelf list says that 22 purses are now empty."
      },
      {
        "id": "c-08",
        "text": "The supplier says that a clear picture is matched correctly nineteen times in twenty."
      },
      {
        "id": "c-09",
        "text": "The supplier says that a corrected record keeps its old words."
      },
      {
        "id": "c-10",
        "text": "The supplier says that a valuable goes only to somebody who knows what the owner would know."
      },
      {
        "id": "c-11",
        "text": "The supplier says that an owner is told as soon as there is a match."
      },
      {
        "id": "c-12",
        "text": "The supplier says that every claim is read against every item for the full 90 days."
      },
      {
        "id": "c-13",
        "text": "The supplier says that every message has been delivered."
      },
      {
        "id": "c-14",
        "text": "The supplier says that everything released has been rehomed."
      },
      {
        "id": "c-15",
        "text": "The supplier says that its Dutch shareholder takes no part in the daily work."
      },
      {
        "id": "c-16",
        "text": "The supplier says that nothing is released before its 90th day."
      },
      {
        "id": "c-17",
        "text": "The supplier says that returns have risen from 19 in 100 to 34."
      },
      {
        "id": "c-18",
        "text": "The supplier says that the keeper has altered the gorilla’s record three times."
      },
      {
        "id": "c-19",
        "text": "The supplier says that the owner is shown an item as it was found."
      },
      {
        "id": "c-20",
        "text": "The supplier says that the railway gets all of its data back if it leaves."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "A claim is closed at once if the same person has made too many."
      },
      {
        "id": "e-02",
        "text": "A seat in the buffet is what Mr Spindlove’s claims are for."
      },
      {
        "id": "e-03",
        "text": "A telephone company is told when a lost telephone is found."
      },
      {
        "id": "e-04",
        "text": "An old list is sometimes used when the van is loaded."
      },
      {
        "id": "e-05",
        "text": "Another company sees some matches before the owner is told."
      },
      {
        "id": "e-06",
        "text": "Cash from the purses is being kept in the safe."
      },
      {
        "id": "e-07",
        "text": "Collectors have bought some things that the report calls rehomed."
      },
      {
        "id": "e-08",
        "text": "Every entry in the safe books has two names, and the counts agree."
      },
      {
        "id": "e-09",
        "text": "Every line in the trial export says where its thing can be found."
      },
      {
        "id": "e-10",
        "text": "Half-filled forms are closed before they are looked at."
      },
      {
        "id": "e-11",
        "text": "Hollowpeg changed the gorilla’s record in the keeper’s name."
      },
      {
        "id": "e-12",
        "text": "Hollowpeg has asked Mr Spindlove to test the system."
      },
      {
        "id": "e-13",
        "text": "Matches worth a lot of money wait for a second opinion."
      },
      {
        "id": "e-14",
        "text": "Messages about lost telephones fail before they arrive."
      },
      {
        "id": "e-15",
        "text": "Mr Spindlove uses his claims to learn what is on the shelves."
      },
      {
        "id": "e-16",
        "text": "News about a lost telephone is sent to that same telephone."
      },
      {
        "id": "e-17",
        "text": "No book shows where the cash from the purses went."
      },
      {
        "id": "e-18",
        "text": "Nothing in the trial export says which thing a line belongs to."
      },
      {
        "id": "e-19",
        "text": "Owners are sometimes sent the picture of a different thing."
      },
      {
        "id": "e-20",
        "text": "Pictures sometimes reach the owner after the thing has gone."
      },
      {
        "id": "e-21",
        "text": "Shredding was the end of some things that the report calls rehomed."
      },
      {
        "id": "e-22",
        "text": "Some dates change between the porter’s book and the system."
      },
      {
        "id": "e-23",
        "text": "Some entries in the safe books have only one name."
      },
      {
        "id": "e-24",
        "text": "Some matches wait until a person has checked the picture."
      },
      {
        "id": "e-25",
        "text": "Some of the halt tags have the wrong day written on them."
      },
      {
        "id": "e-26",
        "text": "Some things that the report calls rehomed have never left."
      },
      {
        "id": "e-27",
        "text": "Somebody on the staff gave away the answer about the gold ring."
      },
      {
        "id": "e-28",
        "text": "The cash from the purses was paid into the bank."
      },
      {
        "id": "e-29",
        "text": "The gorilla’s record had mistakes in it, and the keeper put them right."
      },
      {
        "id": "e-30",
        "text": "The keeper changed the gorilla’s record to give him more time."
      },
      {
        "id": "e-31",
        "text": "The man who collected the gold ring was its owner."
      },
      {
        "id": "e-32",
        "text": "The marks that an owner would know are not in the picture."
      },
      {
        "id": "e-33",
        "text": "The public page had printed the answer about the gold ring."
      },
      {
        "id": "e-34",
        "text": "The words of a claim can get it closed, if they sound like a person."
      },
      {
        "id": "e-35",
        "text": "Things that were on the shelves are missing from the trial export."
      },
      {
        "id": "e-36",
        "text": "What is in the safe does not agree with the counter screen."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A member of staff could be helping themselves to cash."
      },
      {
        "id": "m-02",
        "text": "A person who asked at the start could lose something that was here all along."
      },
      {
        "id": "m-03",
        "text": "A record could be altered without anybody knowing."
      },
      {
        "id": "m-04",
        "text": "A stranger could be handed a valuable and the owner sent away."
      },
      {
        "id": "m-05",
        "text": "A thief could learn when the office is empty."
      },
      {
        "id": "m-06",
        "text": "An owner could lose a claim without ever hearing that it had succeeded."
      },
      {
        "id": "m-07",
        "text": "Belongings could be given away while their owners still had weeks to ask."
      },
      {
        "id": "m-08",
        "text": "Medicines could be handed to the wrong person."
      },
      {
        "id": "m-09",
        "text": "The charity could be left without enough to sell."
      },
      {
        "id": "m-10",
        "text": "The man missing since February could come to harm while nobody was looking."
      },
      {
        "id": "m-11",
        "text": "The office could have to identify almost two thousand things by hand."
      },
      {
        "id": "m-12",
        "text": "The office could stop work whenever the link to Leeds was down."
      },
      {
        "id": "m-13",
        "text": "The railway could be fined for selling toys that have no label."
      },
      {
        "id": "m-14",
        "text": "The railway could make the public a promise about their things that is false."
      },
      {
        "id": "m-15",
        "text": "The railway could pay twice for the same item to be released."
      },
      {
        "id": "m-16",
        "text": "The railway’s things could be locked away if the supplier went under."
      },
      {
        "id": "m-17",
        "text": "The shelves could fill until the office had to close its doors."
      },
      {
        "id": "m-18",
        "text": "Things could go unclaimed although the right person had been asked."
      },
      {
        "id": "m-19",
        "text": "Worried people could be told something untrue for somebody else’s gain."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "A named member of railway staff reads every claim before the system closes it, and all claims already closed are read again before Friday’s van is loaded."
    },
    {
      "id": "k-02",
      "text": "Any other company’s right to see a match before the owner does is ended in writing before signature, and every match now waiting is sent within one working day."
    },
    {
      "id": "k-03",
      "text": "Cash stays in the purse in which it was found, sealed and signed for by two people, until the owner collects it or 90 days have passed."
    },
    {
      "id": "k-04",
      "text": "Every release report names the last company to receive each item and says what was done with it, and nothing goes to a new company without the railway’s written consent."
    },
    {
      "id": "k-05",
      "text": "No person may make more than three claims in three months, and the system refuses the fourth from the day of signature."
    },
    {
      "id": "k-06",
      "text": "Nothing from the halts is released until its date has been checked against the porter’s counterfoil, and the supplier has shown a corrected file for all twelve months."
    },
    {
      "id": "k-07",
      "text": "Staff may not correct the record of an item that has been here for more than 60 days, and the supplier reports any attempt to the manager within one day."
    },
    {
      "id": "k-08",
      "text": "The supplier improves the pictures that owners are shown wherever it reasonably can, and tells the railway about its progress."
    }
  ],
  "encodedSolution": "dd1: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"
};
