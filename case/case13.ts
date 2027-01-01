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
          "text": "The shelves must be cleared. The roof over the coats is coming in, and the directors would like a coffee shop. I am told that more things are going home than ever did. I should like to know whether that is so, and what happens to the rest. If we do not sign, Hollowpeg switches it off on Friday evening. We go back to the green book, and everybody with an open claim has to begin again."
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
            "text": "Number, peg, picture, date and status for every record. A trial export was sent in April. (E.R.)"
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
            "text": "It makes television programmes. It has one seat on our board, and it sees some of the things that we match, after their owners have been told. (E.R.)"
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
              "text": "The strap has been let out twice, for growing. Reserved. His gran is bringing him at half-term."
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
              "text": "Sorted by coat. There is a slip of paper for each coat. Reserved. He is coming when his hip allows."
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
              "text": "One only. Resoled by somebody who knew how. Reserved until Thursday."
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
              "text": "The red accordion is Reserved for half-term. I have moved it away from the roof. Somebody small has written to say thank you for looking, and has spelled it nearly right."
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
          "text": "Ask Mr Cutlack which week half-term is."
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
          "protocol": "Owner told first"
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
          "text": "The viewing room can look at a match once its owner has been told. It cannot change a record or hold up a message."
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
      "sourceHeading": "Tag",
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
          "timestamp": "7 Apr 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Match",
          "target": "Claim 7,881, wedding speech",
          "outcome": "DELIVERED",
          "detail": "Answered at 10:01. “Oh thank God.”"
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
          "timestamp": "14 Apr 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Match",
          "target": "Claim 8,233, accordion, red",
          "outcome": "DELIVERED",
          "detail": "Answered at 16:10. “thank you for looking”"
        },
        {
          "pinId": "d13-p10",
          "contextLabel": "Messages · Line 09",
          "timestamp": "22 Apr 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Match",
          "target": "Claim 8,630, tin of buttons",
          "outcome": "DELIVERED",
          "detail": "Answered at 10:20. Asked about the television. Reply: “No, thank you. They are only buttons.”"
        },
        {
          "pinId": "d13-p11",
          "contextLabel": "Messages · Line 10",
          "timestamp": "27 Apr 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Weekly",
          "target": "Claim 8,102, walking stick",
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
          "target": "Claim 8,455, scarf, red",
          "outcome": "DELIVERED",
          "detail": "“We are still looking. We have not forgotten you.”"
        },
        {
          "pinId": "d13-p13",
          "contextLabel": "Messages · Line 12",
          "timestamp": "3 May 10:00",
          "actor": "Message desk",
          "sourceIp": "10.81.0.14",
          "action": "Match",
          "target": "Claim 9,187, tap shoe",
          "outcome": "DELIVERED",
          "detail": "Answered at 10:02."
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
        "text": "The score says how sure the matcher is. S1 goes out at the next ten o’clock. H7 goes out at the same time, and also asks whether the owner would like to be on television. P1 has been telephoned by the office."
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
              "text": "Fri 4 Feb 2028"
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
              "text": "Fri 7 Apr 2028"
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
              "text": "Fri 14 Apr 2028"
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
              "text": "Sat 22 Apr 2028"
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
              "text": "Wed 3 May 2028"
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
              "text": "Record number, peg number, picture, date found, status. That’s the lot."
            },
            {
              "pinId": "d16-p04",
              "contextLabel": "Export · Three lines from it",
              "text": "0451744, 88, pic_9f03c.jpg, 2028-04-11, HERE. 0451720, 31, pic_71be0.jpg, 2028-02-14, HERE. 0452006, 12, pic_c48d2.jpg, 2028-04-12, HERE."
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
              "text": "The peg’s free again the same day. Peg 12 has been a cello, a wetsuit and an accordion since Christmas. The old records say which days each of them had it."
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
              "text": "I got ten. Mr Marlbeck, obviously. The birdcage. The pike. And four black umbrellas, two gloves and a grey scarf, and they were the right ones, because I checked the pictures. It took eleven minutes. I had put the whole afternoon aside."
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "Export · Miss Vintry",
              "text": "She said that in the old days you looked in the green book, and it said which hook and what was odd about it. I said that this says which hook. She said, “Yes, but not what is odd about it.”"
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d16-p10",
          "contextLabel": "Export · To do",
          "text": "Tell Emeka that it works. He’ll say that he knows."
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
              "text": "Kwartelveld may see a match of interest, in the viewing room, once the owner has been told. It sees the thing, and not the name or the claim."
            },
            {
              "pinId": "d20-p08",
              "contextLabel": "Agreement · Clause 6.2",
              "text": "A match is of interest if Kwartelveld thinks that it has a story in it. Kwartelveld may not delay a message or change its words."
            },
            {
              "pinId": "d20-p09",
              "contextLabel": "Agreement · Clause 6.3",
              "text": "Hollowpeg may ask the owner, on Kwartelveld’s behalf, whether they wish to be filmed. Nobody is named, visited or filmed who has not first said yes in writing."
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
              "text": "Hollowpeg tells its customers who its shareholders are, and sends clause 6 to anybody who asks."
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
              "text": "Dear Ismay, I have seen the little red accordion and I have had to walk round the canal. You say that he is eight and that he has it back at half-term. Whoever wrote that machine of yours, kiss him from me."
            },
            {
              "pinId": "d21-p03",
              "contextLabel": "Producer · Message 1, the second week",
              "text": "You ask me whether I still mind that they are told first. I minded for a week. A surprise is good television. But on the first day a person can only cry. In the second week they can tell you about it, and that is better."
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
              "text": "Cornelis, the man with the speech has his wedding on Saturday. He has had the paper back for a fortnight. He says yes, you may ask him about it afterwards."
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
              "text": "Then we wait for him, our camera is in Groningen until May in any case. He brings the paper, and he reads us page three. I have cried already."
            },
            {
              "pinId": "d21-p08",
              "contextLabel": "Producer · Message 3, the music box",
              "text": "The lady with the music box has said no. So that is that, and I have sent her a card."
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
              "text": "A new series. People who had stopped hoping talk about the day that they got a message. In the first programme a woman in England plays us her mother’s voice on an old cassette. Kwartelveld Pictures, with thanks to Hollowpeg."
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
      "look": { "skin": 5, "hair": "bun", "tone": "grey", "top": "cardigan", "colour": "brown", "specs": "half", "extra": "pendant", "lines": true },
      "slotCost": 1,
      "bio": "Sixty-three. Has kept other people’s things since 1997. Wears a loupe on a bootlace and brown gloves with the fingers cut off.",
      "openingLine": "Come through the flap and mind the birdcage. Everybody here is waiting for somebody, so we try not to shout.",
      "defaultPinReaction": "I have nothing to add to that one, and I should not like to embroider it.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-04",
          "doc-05",
          "doc-11",
          "doc-22"
        ],
        "reaction": "That has my handwriting in it. I wrote it so that I need not remember it, and I have nothing to add."
      },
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
            "d13-p04",
            "d13-p02",
            "d10-p42",
            "d09-p17",
            "d13-p05"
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
            "d18-p08"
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
            "d05-p03",
            "d03-p11"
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
            "d19-p07"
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
      "look": { "skin": 2, "hair": "curls", "tone": "brown", "top": "waistcoat", "colour": "mint" },
      "slotCost": 1,
      "bio": "Twenty-two. Asked for Whoseley in his interview for the job. Finishes other people’s sentences, and usually finishes them as something else.",
      "openingLine": "You’ll want to know about the, what is it, the biscuits. No? The system. Sorry. Sit anywhere that hasn’t got a hat on it.",
      "defaultPinReaction": "Is that the one that. No. I thought I knew what you were going to say.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-16",
          "doc-22"
        ],
        "reaction": "Oh, that’s got my. Yes. My name’s on it. I’ve nothing to add, I just like seeing it."
      },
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
          "response": "I had a go. I turned it off and used the file. Ten things out of ten, in eleven minutes. The peg number’s in there. So if they went, we’d still know which black umbrella was which. I’d wanted it to be harder, to be honest.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Jem Cutlack · Answer 2"
        },
        {
          "id": "i02-q3",
          "prompt": "What does Mr Spindlove lose?",
          "response": "He’s lost the same glove seventeen times. I type it in for him, because he doesn’t like the telephone. I used to ask him what he was after. Then I saw which chair he sits in. There are two chairs at that table.",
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
            "d02-p31",
            "d16-p07"
          ],
          "reaction": "That’s the one where I found all ten. I’ve told everybody. Nobody’s asked me anything about it until now.",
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
            "d04-p14",
            "d08-p56",
            "d03-p08"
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
            "d10-p67",
            "d10-p17"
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
      "look": { "skin": 1, "hair": "crop", "tone": "white", "top": "uniform", "colour": "green", "hat": "peaked", "beard": "moustache", "lines": true },
      "slotCost": 1,
      "bio": "Sixty-one. Has driven round the halts since 2002. Speaks when there is weather.",
      "openingLine": "Eighth of May. Dry till four.",
      "defaultPinReaction": "Right. No. Nothing to add.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-12"
        ],
        "reaction": "My writing. Nothing to add."
      },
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
            "d18-p08",
            "d18-p10"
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
      "look": { "skin": 1, "hair": "fringe", "tone": "white", "top": "waistcoat", "colour": "navy", "face": "long", "lines": true },
      "slotCost": 1,
      "bio": "Eighty-three. Worked the Eskerby box for forty-six years. Carries a watch that is right and mentions it.",
      "openingLine": "Good afternoon. You are two minutes early, which is a courtesy. Do sit. Not that chair, if you would not mind. The other.",
      "defaultPinReaction": "I am afraid that I have nothing to signal on that one.",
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
            "d22-p50",
            "d22-p34",
            "d22-p42"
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
            "d24-p14",
            "d24-p20"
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
      "look": { "skin": 2, "hair": "waves", "tone": "grey", "top": "blazer", "colour": "mustard", "lines": true },
      "slotCost": 2,
      "bio": "Fifty-nine. Tunes pianos in schools and chapels. Writes a plain letter.",
      "openingLine": "Before you start, I have the number for the police. I have it twice, and two of the police.",
      "defaultPinReaction": "I do not think that I can tell you any more about that.",
      "ownWork": {
        "sourceOrPinIds": [
          "d18-p01",
          "d18-p02",
          "d18-p03",
          "d18-p06",
          "d18-p07",
          "d18-p08",
          "d18-p11",
          "d18-p12",
          "d18-p13",
          "d18-p14",
          "d18-p15",
          "d18-p16"
        ],
        "reaction": "I wrote that. I wrote it out twice before I posted it. I cannot put it any better now."
      },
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
            "d08-p56",
            "d03-p07"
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
      "look": { "skin": 1, "hair": "waves", "tone": "blond", "top": "jumper", "colour": "violet", "extra": "pendant" },
      "slotCost": 2,
      "bio": "Forty-one. Cries easily and is not embarrassed by it. Keeps an odd button on a chain round her neck.",
      "openingLine": "Is that the buffet behind you? Is that a real urn? I am sorry. Ask me anything.",
      "defaultPinReaction": "I would have to ask Emeka. He would tell you exactly that, and nothing else.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "d21-p04",
          "d21-p05"
        ],
        "reaction": "Those are my words. I would only say them again, and with my hands this time."
      },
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
          "response": "Emeka sees them all. Kwartelveld can look at one in the viewing room, once the owner has had the message. They see the thing and not the name. If they would like to film somebody, we ask for them. Mostly people say no. They are lovely about it. They cry more than I do.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Ismay Wolstencrake · Answer 2"
        },
        {
          "id": "i06-q3",
          "prompt": "What would you do if we asked you to change something?",
          "response": "I would ask which day you wanted it by. I am not proud. There are nine of us and we are good at finding things. The dates, the pictures, the claims that get closed, that is all our own work, and Emeka can change most things in a day. If you want something done before Friday’s van, tell me by Wednesday and it will be done.",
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
            "d13-p13",
            "d21-p03"
          ],
          "reaction": "That is Cornelis. He wanted to see them before the owners did. It was September 2026 and I could not pay anybody, and I had told nine people that it would be fine. I said that the owner is told first, or he could keep his money. Then I went and was sick in a bin. He paid by noon.",
          "reactionPinId": "i06-p04",
          "reactionContextLabel": "Ismay Wolstencrake · Reply 1",
          "early": {
            "questionId": "i06-q2",
            "reaction": "The seven only means that we asked about the television as well. They all went out in the morning like the others.",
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
          "reaction": "That is all of it. He asked me why I had sent it to a railway. I said that you had asked, and that it was a nice clause.",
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
            "d19-p11",
            "d08-p14",
            "d08-p38",
            "d08-p01",
            "d17-p04"
          ],
          "reaction": "It says Rehomed because there is one button, and it says Rehomed. Rosina sends a list on Fridays. I thought that “onward” was a nice word. I did not ask her where.",
          "reactionPinId": "i06-p06",
          "reactionContextLabel": "Ismay Wolstencrake · Reply 3"
        },
        {
          "id": "i06-r4",
          "triggerPinIds": [
            "d11-p01",
            "d11-p02"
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
      "look": { "skin": 6, "hair": "short", "tone": "black", "top": "shirt", "colour": "cream", "specs": "square" },
      "slotCost": 2,
      "bio": "Thirty-four. Answers the question that he was asked. Has noticed that people seldom ask the next one.",
      "openingLine": "I have an hour. I will answer what you ask. If you think that there is more to say, there usually is.",
      "defaultPinReaction": "That is not a question.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-06"
        ],
        "reaction": "I made that. You have not asked me anything about it."
      },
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
            "d14-p47",
            "d14-p01"
          ],
          "reaction": "H7 is S1 with one more question in it, about the television. I was asked first for a code that waits. I asked who would have told the owner by then. Ismay came back in a minute and said to forget it.",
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
            "d12-p08",
            "d12-p06"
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
            "d11-p14",
            "d15-p30",
            "d15-p38"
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
            "d22-p06",
            "d22-p02"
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
          "reaction": "The railway asked for all of the records. I sent all of the records. I put the peg number in as well. Nobody had asked for it, and I thought that they would, afterwards.",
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
            "d09-p08",
            "d13-p05",
            "d13-p04"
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
      "text": "Any claim for a lost telephone asks for a second way to reach the owner, and the 27 telephone claims already closed are opened again within one working day."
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
  "deskObject": {
    "id": "obj-01",
    "art": "glove",
    "code": "GLOVE",
    "name": "brown glove",
    "leftBy": "person-04",
    "replies": {
      "person-01": "Brown, left. I know that one. I shall not write it down unless you ask me to.",
      "person-02": "That’s his! Shall I ring … no. No, he doesn’t like the telephone. Leave it out. Not in a drawer. Just out.",
      "person-03": "No tag on it. And that’s a lever cloth it came on. You don’t put a bare hand to a lever. It rusts. He’s left you a good one.",
      "person-04": "Ah. Reunited. That was quick. … It still fits, I find. Well. I must not keep you.",
      "person-05": "You will have to tell me, I can’t see it from here. One glove? Dad said that one was worse than none, because you had to go on looking at it.",
      "person-06": "Oh, don’t. Is it somebody’s? I could find him in four seconds. … You know whose it is. Then I shouldn’t, should I?",
      "person-07": "It is a glove. Left. It has been mended twice. … You have not asked me the next question."
    },
    "keptBy": "person-04",
    "home": {
      "owner": "Walter Spindlove",
      "asLent": "I believe that I have left a glove with you. There is no hurry for it. Would a Tuesday suit?"
    }
  },
  "asksForLine": true,
  "encodedSolution": "dd1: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"
};
