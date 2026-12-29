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
  "encodedSolution": "dd1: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"
};
