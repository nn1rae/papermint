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
  "asksForLine": true,
  "encodedSolution": "dd1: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"
};
