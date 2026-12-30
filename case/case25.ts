import type { CaseDefinition } from '../src/engine/types';

export const CASE_25: CaseDefinition = {
  "id": "friday-june-2031",
  "title": "The Committee Has Sat Down",
  "clientOrganisation": "You, the next owner",
  "clientSector": "Risk investigations, up two flights of stairs since 1986",
  "supplierName": "PaperMint",
  "proposedService": "Third-party risk investigations, since 1986",
  "dataHeldSummary": "Everything that anybody has ever told us",
  "contractValueSummary": "One pound",
  "decisionDeadlineSummary": "Friday 13 June 2031, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "Selwyn would like to give you the firm on Friday. There is a deed, and he has filled a pen. I have watched what you do to people who want something signed by Friday, and I should like you to do it to us.",
  "managerName": "Noor Haddad",
  "managerRole": "Office manager",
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
      "09:00 POST",
      "12:30 KETTLE",
      "16:00 LAMPS"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "The hall",
      "kindLabel": "OFFICE · 1986",
      "city": "Second floor",
      "summary": "A table, a clock, some coats, and a letter in a frame.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "The back room",
      "kindLabel": "OFFICE",
      "city": "Second floor",
      "summary": "One table and five chairs. The door is shut on Fridays.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-03",
      "name": "Hebblewick Works",
      "kindLabel": "FLATS",
      "city": "Across the canal",
      "summary": "Carpets until 2005. The canteen clock is still up, and is right.",
      "tileAccent": "amber"
    },
    {
      "id": "place-04",
      "name": "Canal Road",
      "kindLabel": "DEPOT",
      "city": "Behind the works",
      "summary": "A long brick shed with one low window. It sells tyres now.",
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
    "doc-09",
    "doc-10"
  ],
  "documents": [
    {
      "kind": "brief",
      "id": "doc-01",
      "code": "MEMO-01",
      "title": "Would You Do It to Us?",
      "subtitle": "From Noor, on the good paper",
      "categoryLabel": "INTERNAL MEMO",
      "date": "9 Jun 2031",
      "author": "Noor Haddad",
      "fromRole": "Noor Haddad, office manager",
      "toRole": "You, the client. Also you, the risk analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "text": "PaperMint",
            "contextLabel": "Memo · Supplier"
          }
        },
        {
          "label": "Service",
          "valuePin": {
            "pinId": "d01-p02",
            "text": "Third-party risk investigations, since 1986",
            "contextLabel": "Memo · Service"
          }
        },
        {
          "label": "Value",
          "valuePin": {
            "pinId": "d01-p03",
            "text": "One pound",
            "contextLabel": "Memo · Value"
          }
        },
        {
          "label": "Decision",
          "valuePin": {
            "pinId": "d01-p04",
            "text": "Friday 13 June 2031, 17:00",
            "contextLabel": "Memo · Decision"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "text": "Selwyn is seventy-nine and he would like to stop. Wilbur and I have talked about it on the stairs, and we both had the same name. So on Friday, at five, he wants to give you the firm. There is a deed, and he has filled a pen.",
          "contextLabel": "Memo · The offer"
        },
        {
          "pinId": "d01-p06",
          "text": "I have worked here since 2009. In that time I have watched a good many people come up our stairs with something that has to be signed by Friday. I have watched what you do to them. I should like you to do it to us.",
          "contextLabel": "Memo · What I want"
        },
        {
          "pinId": "d01-p07",
          "text": "You are the client this week, and you are the analyst as well. I know. I have written it down as a conflict of interest, and this is me declaring it.",
          "contextLabel": "Memo · A conflict"
        },
        {
          "pinId": "d01-p08",
          "text": "There is something about this firm that you ought to know before you sign. It is not mine to tell. It is somewhere in the building, and Selwyn says that you may open whatever you like. He said it twice.",
          "contextLabel": "Memo · Not mine to tell"
        },
        {
          "pinId": "d01-p09",
          "text": "Everybody here will tell you the truth. Please check it anyway.",
          "contextLabel": "Memo · The truth"
        },
        {
          "pinId": "d01-p10",
          "text": "If you sign, you take on what we have promised, and what we have done. That is all a firm is. The rest is chairs.",
          "contextLabel": "Memo · What you would own"
        },
        {
          "pinId": "d01-p11",
          "text": "If you are not ready by Friday, say so. He can put the cap back on the pen. He has done it before.",
          "contextLabel": "Memo · The deadline"
        },
        {
          "pinId": "d01-p12",
          "text": "The committee sits at five, as usual. Your report goes on the hall table, like everybody else’s.",
          "contextLabel": "Memo · The committee"
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-02",
      "code": "SAQ-02",
      "title": "Supplier Questionnaire: PaperMint",
      "subtitle": "Our own form, answered for once",
      "categoryLabel": "SUPPLIER QUESTIONNAIRE",
      "date": "6 Jun 2031",
      "author": "Selwyn Mint",
      "respondentOrg": "PaperMint",
      "attestationPin": {
        "pinId": "d02-p01",
        "text": "Completed by Selwyn Mint, founder, on Friday 6 June 2031. I had not seen this form from the other side before. It is rather long.",
        "contextLabel": "SAQ · Declaration"
      },
      "rows": [
        {
          "rowId": "q-01",
          "refCode": "HIST-01",
          "domain": "The firm",
          "questionPin": {
            "pinId": "d02-p02",
            "text": "How long have you been trading?",
            "contextLabel": "SAQ · HIST-01 question"
          },
          "answerPin": {
            "pinId": "d02-p03",
            "text": "Since 1986. The lettering on the door is original.",
            "contextLabel": "SAQ · HIST-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "text": "I did it myself, which is why it slopes.",
            "contextLabel": "SAQ · HIST-01 notes"
          }
        },
        {
          "rowId": "q-02",
          "refCode": "HIST-02",
          "domain": "The firm",
          "questionPin": {
            "pinId": "d02-p05",
            "text": "Have you ever put your name to something, and been wrong?",
            "contextLabel": "SAQ · HIST-02 question"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "text": "Yes.",
            "contextLabel": "SAQ · HIST-02 response"
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "text": "You will want to know when. Look at the files and not at me. I am told that I have a reassuring face.",
            "contextLabel": "SAQ · HIST-02 notes"
          }
        },
        {
          "rowId": "q-03",
          "refCode": "READ-01",
          "domain": "Reading",
          "questionPin": {
            "pinId": "d02-p08",
            "text": "Does somebody read the whole file?",
            "contextLabel": "SAQ · READ-01 question"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "text": "Yes. Whoever reads it puts a pencil mark on the last page that they reached. If the mark is not on the last page, the report waits.",
            "contextLabel": "SAQ · READ-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "text": "We have done it since December 1988.",
            "contextLabel": "SAQ · READ-01 notes"
          }
        },
        {
          "rowId": "q-04",
          "refCode": "CHECK-01",
          "domain": "Checking",
          "questionPin": {
            "pinId": "d02-p11",
            "text": "Who checks your reports?",
            "contextLabel": "SAQ · CHECK-01 question"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "text": "Our committee. It has read every one of them, on the day that it is due, at five.",
            "contextLabel": "SAQ · CHECK-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "text": "It brings its own biscuits.",
            "contextLabel": "SAQ · CHECK-01 notes"
          }
        },
        {
          "rowId": "q-05",
          "refCode": "CHECK-02",
          "domain": "Checking",
          "questionPin": {
            "pinId": "d02-p14",
            "text": "Who chooses the committee?",
            "contextLabel": "SAQ · CHECK-02 question"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "text": "It chose itself. It came up the stairs one evening, and I was in no position to argue.",
            "contextLabel": "SAQ · CHECK-02 response"
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "text": "I am still not.",
            "contextLabel": "SAQ · CHECK-02 notes"
          }
        },
        {
          "rowId": "q-06",
          "refCode": "TELL-01",
          "domain": "After the report",
          "questionPin": {
            "pinId": "d02-p17",
            "text": "What if you learn something once a report has gone?",
            "contextLabel": "SAQ · TELL-01 question"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "text": "We tell the client on the same day.",
            "contextLabel": "SAQ · TELL-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "text": "One ought to.",
            "contextLabel": "SAQ · TELL-01 notes"
          }
        },
        {
          "rowId": "q-07",
          "refCode": "CERT-01",
          "domain": "Certificates",
          "questionPin": {
            "pinId": "d02-p20",
            "text": "Do you give out certificates?",
            "contextLabel": "SAQ · CERT-01 question"
          },
          "answerPin": {
            "pinId": "d02-p21",
            "text": "No. We write letters, on plain paper. Nobody has ever framed a letter.",
            "contextLabel": "SAQ · CERT-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "text": "Well. Once.",
            "contextLabel": "SAQ · CERT-01 notes"
          }
        },
        {
          "rowId": "q-08",
          "refCode": "DEBT-01",
          "domain": "Money",
          "questionPin": {
            "pinId": "d02-p23",
            "text": "Do you owe money to anybody?",
            "contextLabel": "SAQ · DEBT-01 question"
          },
          "answerPin": {
            "pinId": "d02-p24",
            "text": "Forty-six pounds.",
            "contextLabel": "SAQ · DEBT-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "text": "It is in an envelope in my top drawer. I have not been able to deliver it.",
            "contextLabel": "SAQ · DEBT-01 notes"
          }
        },
        {
          "rowId": "q-09",
          "refCode": "TIME-01",
          "domain": "The office",
          "questionPin": {
            "pinId": "d02-p26",
            "text": "Is there anything in the building that does not work?",
            "contextLabel": "SAQ · TIME-01 question"
          },
          "answerPin": {
            "pinId": "d02-p27",
            "text": "The clock in the hall is four minutes slow.",
            "contextLabel": "SAQ · TIME-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "text": "I know about it. Please do not put it right.",
            "contextLabel": "SAQ · TIME-01 notes"
          }
        },
        {
          "rowId": "q-10",
          "refCode": "STAFF-01",
          "domain": "The office",
          "questionPin": {
            "pinId": "d02-p29",
            "text": "How many people work here?",
            "contextLabel": "SAQ · STAFF-01 question"
          },
          "answerPin": {
            "pinId": "d02-p30",
            "text": "Four, and one of them is you.",
            "contextLabel": "SAQ · STAFF-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "text": "I never wanted a big firm. One has to be able to see who is not at their desk.",
            "contextLabel": "SAQ · STAFF-01 notes"
          }
        },
        {
          "rowId": "q-11",
          "refCode": "WHY-01",
          "domain": "This week",
          "questionPin": {
            "pinId": "d02-p32",
            "text": "Why does it have to be Friday?",
            "contextLabel": "SAQ · WHY-01 question"
          },
          "answerPin": {
            "pinId": "d02-p33",
            "text": "It does not. I should like to do one of them properly.",
            "contextLabel": "SAQ · WHY-01 response"
          },
          "commentaryPin": {
            "pinId": "d02-p34",
            "text": "You may ask me what I mean. I have been hoping that somebody would.",
            "contextLabel": "SAQ · WHY-01 notes"
          }
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-03",
      "code": "LEAF-03",
      "title": "How We Work",
      "subtitle": "The leaflet that every client gets with the first letter",
      "categoryLabel": "LEAFLET",
      "date": "3 Mar 2025",
      "author": "Wilbur Rook",
      "docControl": {
        "versionPin": {
          "pinId": "d03-p01",
          "text": "Fifth printing, March 2025. Typed up again by W. Rook, who also corrected a comma",
          "contextLabel": "Leaflet · Version"
        },
        "ownerPin": {
          "pinId": "d03-p02",
          "text": "Everybody",
          "contextLabel": "Leaflet · Owner"
        },
        "reviewCyclePin": {
          "pinId": "d03-p03",
          "text": "Whenever we run out",
          "contextLabel": "Leaflet · Review"
        },
        "classificationPin": {
          "pinId": "d03-p04",
          "text": "Please leave it on a bus",
          "contextLabel": "Leaflet · Who may read it"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "What we do",
          "clauses": [
            {
              "pinId": "d03-p05",
              "text": "We read what the supplier says. Then we go and look.",
              "contextLabel": "Leaflet · 1.1"
            },
            {
              "pinId": "d03-p06",
              "text": "A certificate is not evidence. Somebody once wanted you to have it, and that is all it proves.",
              "contextLabel": "Leaflet · 1.2"
            }
          ]
        },
        {
          "number": "2",
          "heading": "The firm that said no",
          "clauses": [
            {
              "pinId": "d03-p07",
              "text": "In December 1988 a client asked us to approve a supplier by five o’clock on a Friday. We read the papers, and we refused.",
              "contextLabel": "Leaflet · 2.1"
            },
            {
              "pinId": "d03-p08",
              "text": "The supplier closed before Christmas. The letter that we wrote still hangs in our hall, and you are welcome to come and read it.",
              "contextLabel": "Leaflet · 2.2"
            }
          ]
        },
        {
          "number": "3",
          "heading": "Our word",
          "clauses": [
            {
              "pinId": "d03-p09",
              "text": "Nothing has ever left this office once we had a reason to doubt it.",
              "contextLabel": "Leaflet · 3.1"
            },
            {
              "pinId": "d03-p10",
              "text": "Our committee reads every report before it is posted. It is independent of us, and it is not afraid of us either.",
              "contextLabel": "Leaflet · 3.2"
            }
          ]
        },
        {
          "number": "4",
          "heading": "Our habits",
          "clauses": [
            {
              "pinId": "d03-p11",
              "text": "We read to the last page, and we put a pencil mark there to show it.",
              "contextLabel": "Leaflet · 4.1"
            },
            {
              "pinId": "d03-p12",
              "text": "We write in plain letters. We accept nothing worth more than a biscuit.",
              "contextLabel": "Leaflet · 4.2"
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d03-p13",
          "text": "Section 2 is taken from the Courier of 14 December 1998, which put it better than we ever had. W.R.",
          "contextLabel": "Leaflet · Note"
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-04",
      "code": "DEED-04",
      "title": "Deed of Gift",
      "subtitle": "One pound, if demanded",
      "categoryLabel": "DRAFT DEED",
      "date": "2 Jun 2031",
      "author": "Selwyn Mint",
      "docControl": {
        "versionPin": {
          "pinId": "d04-p01",
          "text": "Fourth draft. The first three were longer",
          "contextLabel": "Deed · Version"
        },
        "ownerPin": {
          "pinId": "d04-p02",
          "text": "Selwyn Mint, until five o’clock on Friday 13 June 2031, by the clock in the hall",
          "contextLabel": "Deed · Owner"
        },
        "reviewCyclePin": {
          "pinId": "d04-p03",
          "text": "Once",
          "contextLabel": "Deed · Review"
        },
        "classificationPin": {
          "pinId": "d04-p04",
          "text": "The new owner may show it to anybody, and should",
          "contextLabel": "Deed · Who may read it"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "What is given",
          "clauses": [
            {
              "pinId": "d04-p05",
              "text": "The whole of PaperMint, for one pound. This includes the name, the lettering, the files and the kettle.",
              "contextLabel": "Deed · 1.1"
            },
            {
              "pinId": "d04-p06",
              "text": "The new owner takes the firm with every promise that it has made, whether or not anybody wrote it down.",
              "contextLabel": "Deed · 1.2"
            }
          ]
        },
        {
          "number": "2",
          "heading": "What goes on",
          "clauses": [
            {
              "pinId": "d04-p07",
              "text": "The committee may read every report for as long as there is a committee.",
              "contextLabel": "Deed · 2.1"
            },
            {
              "pinId": "d04-p08",
              "text": "The petty cash will go on paying for the taxi on a Friday.",
              "contextLabel": "Deed · 2.2"
            },
            {
              "pinId": "d04-p09",
              "text": "The clock in the hall is to be left alone.",
              "contextLabel": "Deed · 2.3"
            }
          ]
        },
        {
          "number": "3",
          "heading": "What is owed",
          "clauses": [
            {
              "pinId": "d04-p10",
              "text": "The envelope in the top drawer belongs to the person whose name is on it. The new owner will go on trying to deliver it.",
              "contextLabel": "Deed · 3.1"
            }
          ]
        },
        {
          "number": "4",
          "heading": "Odds and ends",
          "clauses": [
            {
              "pinId": "d04-p11",
              "text": "Selwyn Mint may come in for tea. He may not be asked to use the computer.",
              "contextLabel": "Deed · 4.1"
            },
            {
              "pinId": "d04-p12",
              "text": "The cat is not anybody’s to give.",
              "contextLabel": "Deed · 4.2"
            }
          ]
        }
      ]
    },
    {
      "kind": "brief",
      "id": "doc-05",
      "code": "PRESS-05",
      "title": "The Firm That Said No",
      "subtitle": "From the Courier, page 7, beside the weather",
      "categoryLabel": "NEWSPAPER CUTTING",
      "date": "14 Dec 1998",
      "author": "A Courier reporter",
      "fromRole": "The Courier",
      "toRole": "Its readers",
      "metadataRows": [
        {
          "label": "Picture",
          "valuePin": {
            "pinId": "d05-p01",
            "text": "Photograph: the letter, in its new frame. It is a nice frame.",
            "contextLabel": "Cutting · Caption"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d05-p02",
          "text": "Ten years ago this month, when Merrydew Hampers was the name on everybody’s lips, one man capped his pen.",
          "contextLabel": "Cutting · Paragraph 1"
        },
        {
          "pinId": "d05-p03",
          "text": "Mr Selwyn Mint, of the investigators PaperMint, had been asked to approve the firm by five o’clock on a Friday. He read the papers, and he refused.",
          "contextLabel": "Cutting · Paragraph 2"
        },
        {
          "pinId": "d05-p04",
          "text": "His letter hangs in the hall at PaperMint, where we read it for ourselves. “We cannot recommend that you pay them,” it says. It is dated December 1988. Merrydew closed before Christmas.",
          "contextLabel": "Cutting · Paragraph 3"
        },
        {
          "pinId": "d05-p05",
          "text": "Two hundred and eleven families had saved with a club at the Hebblewick carpet works. Its secretary was at work when we called, and we did not like to disturb the looms.",
          "contextLabel": "Cutting · Paragraph 4"
        },
        {
          "pinId": "d05-p06",
          "text": "Mr Mint was out. A member of staff gave us cake, and said that the letter was certainly his.",
          "contextLabel": "Cutting · Paragraph 5"
        }
      ]
    },
    {
      "kind": "brief",
      "id": "doc-06",
      "code": "HALL-06",
      "title": "The Letter in the Hall",
      "subtitle": "Copied out as it hangs, by the coats",
      "categoryLabel": "FRAMED LETTER",
      "date": "December 1988",
      "author": "Selwyn Mint",
      "fromRole": "Selwyn Mint, PaperMint",
      "toRole": "Mrs H. Lumb, Hebblewick Works Christmas Club",
      "metadataRows": [
        {
          "label": "The frame",
          "valuePin": {
            "pinId": "d06-p01",
            "text": "Oak. It is a little small for the letter, and the top line goes up behind the wood. What shows of it is “December 1988”.",
            "contextLabel": "Hall · Frame"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d06-p02",
          "text": "Dear Mrs Lumb,",
          "contextLabel": "Hall · Greeting"
        },
        {
          "pinId": "d06-p03",
          "text": "I have now read the whole of the file on Merrydew Hampers Ltd. We cannot recommend that you pay them.",
          "contextLabel": "Hall · Line 1"
        },
        {
          "pinId": "d06-p04",
          "text": "The lease on their depot in Canal Road ended on 30 November. It is on page 28. There is nowhere for the hampers to be.",
          "contextLabel": "Hall · Line 2"
        },
        {
          "pinId": "d06-p05",
          "text": "Please telephone me at any hour. I shall be here.",
          "contextLabel": "Hall · Line 3"
        },
        {
          "pinId": "d06-p06",
          "text": "Yours sincerely, Selwyn Mint",
          "contextLabel": "Hall · Signature"
        }
      ]
    },
    {
      "kind": "orgchart",
      "id": "doc-07",
      "code": "STAFF-07",
      "title": "Who Works Here",
      "subtitle": "Drawn on the back of an envelope, and then typed",
      "categoryLabel": "STAFF LIST",
      "date": "2 Jan 2031",
      "author": "Noor Haddad",
      "entityHeaderPin": {
        "pinId": "d07-p01",
        "text": "PaperMint, up two flights, over what used to be the seed merchant’s",
        "contextLabel": "Staff · Heading"
      },
      "nodes": [
        {
          "id": "n-1",
          "pinId": "d07-p02",
          "contextLabel": "Staff · Selwyn Mint",
          "roleTitle": "Founder",
          "holderName": "Selwyn Mint",
          "department": "The front room",
          "meta": "Since 1986. Out for a walk between five and six",
          "tier": 1
        },
        {
          "id": "n-2",
          "pinId": "d07-p03",
          "contextLabel": "Staff · Noor Haddad",
          "roleTitle": "Office manager",
          "holderName": "Noor Haddad",
          "department": "The kitchen, in practice",
          "meta": "Since 2009. Took over from Mrs Ashby",
          "tier": 2,
          "parentId": "n-1"
        },
        {
          "id": "n-3",
          "pinId": "d07-p04",
          "contextLabel": "Staff · Wilbur Rook",
          "roleTitle": "Analyst",
          "holderName": "Wilbur Rook",
          "department": "The next desk",
          "meta": "Since 2024. Keeps a spare tie in the cabinet",
          "tier": 2,
          "parentId": "n-1"
        },
        {
          "id": "n-4",
          "pinId": "d07-p05",
          "contextLabel": "Staff · You",
          "roleTitle": "Analyst",
          "holderName": "You",
          "department": "Your desk",
          "meta": "Since 2027. Presses hard",
          "tier": 2,
          "parentId": "n-1"
        },
        {
          "id": "n-5",
          "pinId": "d07-p06",
          "contextLabel": "Staff · Ledger",
          "roleTitle": "Internal audit",
          "holderName": "Ledger",
          "department": "On top of the boiler",
          "meta": "Asleep. Independent of everybody",
          "tier": 3,
          "parentId": "n-2"
        }
      ],
      "footnotes": [
        {
          "pinId": "d07-p07",
          "text": "Mrs Joan Ashby was secretary from 1986 to 2009. She has retired to the coast and sends us a crab at Easter.",
          "contextLabel": "Staff · Note 1"
        },
        {
          "pinId": "d07-p08",
          "text": "The committee is not on this list. It has never been on our payroll.",
          "contextLabel": "Staff · Note 2"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-08",
      "code": "TEA-08",
      "title": "Told to You over Tea",
      "subtitle": "You think aloud at the sink. I wrote some of it down. N.H.",
      "categoryLabel": "NOTES",
      "date": "6 Jun 2031",
      "author": "Noor Haddad",
      "meetingLocation": "The kitchen, mostly",
      "attendeesPin": {
        "pinId": "d08-p01",
        "text": "You, and whoever had put the kettle on",
        "contextLabel": "Tea · Present"
      },
      "agendaItems": [
        {
          "heading": "Wilbur",
          "entries": [
            {
              "pinId": "d08-p02",
              "text": "The client was standing there with his coat on. It was a Friday. Selwyn capped his pen, and he said no.",
              "contextLabel": "Tea · Wilbur 1"
            },
            {
              "pinId": "d08-p03",
              "text": "The third time he came for an interview, he brought his own chair.",
              "contextLabel": "Tea · Wilbur 2"
            },
            {
              "pinId": "d08-p04",
              "text": "The year that his mother was nine there was no Christmas dinner. They had egg and chips by candlelight. His gran said that the money had gone to a good cause.",
              "contextLabel": "Tea · Wilbur 3"
            },
            {
              "pinId": "d08-p05",
              "text": "The story of the letter is in the leaflet, in the paper and on the wall. That makes three.",
              "contextLabel": "Tea · Wilbur 4"
            }
          ]
        },
        {
          "heading": "Noor",
          "entries": [
            {
              "pinId": "d08-p06",
              "text": "The clock does not run slow. It is set slow. A man used to come and put it right.",
              "contextLabel": "Tea · Noor 1"
            },
            {
              "pinId": "d08-p07",
              "text": "She has never fed the pigeon. The pigeon is quite fat.",
              "contextLabel": "Tea · Noor 2"
            },
            {
              "pinId": "d08-p08",
              "text": "On the day that a report is due she puts out five cups, and washes up one.",
              "contextLabel": "Tea · Noor 3"
            },
            {
              "pinId": "d08-p09",
              "text": "There is a thing that you should be told, and it is not hers to tell.",
              "contextLabel": "Tea · Noor 4"
            }
          ]
        },
        {
          "heading": "Selwyn",
          "entries": [
            {
              "pinId": "d08-p10",
              "text": "He wrote the letter on a Monday. Nobody writes a good letter on a Friday.",
              "contextLabel": "Tea · Selwyn 1"
            },
            {
              "pinId": "d08-p11",
              "text": "The firm gave out certificates once, with a gold seal. He was very proud of the seal.",
              "contextLabel": "Tea · Selwyn 2"
            },
            {
              "pinId": "d08-p12",
              "text": "He walks somebody to a taxi. The walk is good for his knee. It is the stairs that are bad for it.",
              "contextLabel": "Tea · Selwyn 3"
            },
            {
              "pinId": "d08-p13",
              "text": "Wilbur has him saying it on the Friday. He lets him. It is a better day for it.",
              "contextLabel": "Tea · Selwyn 4"
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d08-p14",
          "text": "Buy more tea.",
          "contextLabel": "Tea · To do"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-09",
      "code": "LIST-09",
      "title": "Everything You Have Sent Us",
      "subtitle": "Your own twelve reports",
      "categoryLabel": "REPORT REGISTER",
      "date": "6 Jun 2031",
      "author": "Noor Haddad",
      "headerNotePin": {
        "pinId": "d09-p01",
        "text": "A report goes on the hall table at five on the day that it is due. It is read there, and then it is posted. Whoever reads it puts their initials.",
        "contextLabel": "Reports · Heading"
      },
      "columns": [
        "Report",
        "Due",
        "Read by"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d09-p02",
              "text": "Kevin Is on Holiday",
              "contextLabel": "Reports · Row 01, Report"
            },
            {
              "pinId": "d09-p03",
              "text": "Monday 16 August 2027",
              "contextLabel": "Reports · Row 01, Due"
            },
            {
              "pinId": "d09-p04",
              "text": "H.L.",
              "contextLabel": "Reports · Row 01, Read by"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d09-p05",
              "text": "Please Stop Replying to the Tortoise",
              "contextLabel": "Reports · Row 02, Report"
            },
            {
              "pinId": "d09-p06",
              "text": "Friday 14 January 2028",
              "contextLabel": "Reports · Row 02, Due"
            },
            {
              "pinId": "d09-p07",
              "text": "H.L.",
              "contextLabel": "Reports · Row 02, Read by"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d09-p08",
              "text": "The Tuba Section Can See Everything",
              "contextLabel": "Reports · Row 03, Report"
            },
            {
              "pinId": "d09-p09",
              "text": "Friday 11 February 2028",
              "contextLabel": "Reports · Row 03, Due"
            },
            {
              "pinId": "d09-p10",
              "text": "H.L.",
              "contextLabel": "Reports · Row 03, Read by"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d09-p11",
              "text": "The Gorilla Has Until Friday",
              "contextLabel": "Reports · Row 04, Report"
            },
            {
              "pinId": "d09-p12",
              "text": "Friday 12 May 2028",
              "contextLabel": "Reports · Row 04, Due"
            },
            {
              "pinId": "d09-p13",
              "text": "H.L.",
              "contextLabel": "Reports · Row 04, Read by"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d09-p14",
              "text": "The Cat Is on the Payroll",
              "contextLabel": "Reports · Row 05, Report"
            },
            {
              "pinId": "d09-p15",
              "text": "Friday 18 August 2028",
              "contextLabel": "Reports · Row 05, Due"
            },
            {
              "pinId": "d09-p16",
              "text": "H.L.",
              "contextLabel": "Reports · Row 05, Read by"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d09-p17",
              "text": "The Third Ghost Is Not Ours",
              "contextLabel": "Reports · Row 06, Report"
            },
            {
              "pinId": "d09-p18",
              "text": "Friday 13 October 2028",
              "contextLabel": "Reports · Row 06, Due"
            },
            {
              "pinId": "d09-p19",
              "text": "H.L.",
              "contextLabel": "Reports · Row 06, Read by"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d09-p20",
              "text": "Leave the Books in the Greenhouse",
              "contextLabel": "Reports · Row 07, Report"
            },
            {
              "pinId": "d09-p21",
              "text": "Thursday 16 November 2028",
              "contextLabel": "Reports · Row 07, Due"
            },
            {
              "pinId": "d09-p22",
              "text": "H.L.",
              "contextLabel": "Reports · Row 07, Read by"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d09-p23",
              "text": "The Horse Is Not Speaking to Itself",
              "contextLabel": "Reports · Row 08, Report"
            },
            {
              "pinId": "d09-p24",
              "text": "Friday 5 January 2029",
              "contextLabel": "Reports · Row 08, Due"
            },
            {
              "pinId": "d09-p25",
              "text": "H.L.",
              "contextLabel": "Reports · Row 08, Read by"
            }
          ]
        },
        {
          "rowId": "r-09",
          "cells": [
            {
              "pinId": "d09-p26",
              "text": "The Rocking Horse Has My Eye",
              "contextLabel": "Reports · Row 09, Report"
            },
            {
              "pinId": "d09-p27",
              "text": "Friday 26 October 2029",
              "contextLabel": "Reports · Row 09, Due"
            },
            {
              "pinId": "d09-p28",
              "text": "H.L.",
              "contextLabel": "Reports · Row 09, Read by"
            }
          ]
        },
        {
          "rowId": "r-10",
          "cells": [
            {
              "pinId": "d09-p29",
              "text": "Nobody Has Died Since Pancake Day",
              "contextLabel": "Reports · Row 10, Report"
            },
            {
              "pinId": "d09-p30",
              "text": "Friday 12 April 2030",
              "contextLabel": "Reports · Row 10, Due"
            },
            {
              "pinId": "d09-p31",
              "text": "H.L.",
              "contextLabel": "Reports · Row 10, Read by"
            }
          ]
        },
        {
          "rowId": "r-11",
          "cells": [
            {
              "pinId": "d09-p32",
              "text": "Derek, Please Ring Your Mother",
              "contextLabel": "Reports · Row 11, Report"
            },
            {
              "pinId": "d09-p33",
              "text": "Friday 6 December 2030",
              "contextLabel": "Reports · Row 11, Due"
            },
            {
              "pinId": "d09-p34",
              "text": "H.L.",
              "contextLabel": "Reports · Row 11, Read by"
            }
          ]
        },
        {
          "rowId": "r-12",
          "cells": [
            {
              "pinId": "d09-p35",
              "text": "There Is a Bus to Nowthwaite",
              "contextLabel": "Reports · Row 12, Report"
            },
            {
              "pinId": "d09-p36",
              "text": "Friday 23 May 2031",
              "contextLabel": "Reports · Row 12, Due"
            },
            {
              "pinId": "d09-p37",
              "text": "H.L.",
              "contextLabel": "Reports · Row 12, Read by"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-10",
      "code": "CASH-10",
      "title": "Petty Cash",
      "subtitle": "May, out of the tin with the lighthouse on it",
      "categoryLabel": "PETTY CASH BOOK",
      "date": "30 May 2031",
      "author": "Noor Haddad",
      "headerNotePin": {
        "pinId": "d10-p01",
        "text": "£60 on the first of the month. What is left goes back in the tin.",
        "contextLabel": "Cash · Heading"
      },
      "columns": [
        "Date",
        "What for",
        "Amount",
        "Receipt"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d10-p02",
              "text": "Fri 2 May 2031",
              "contextLabel": "Cash · Row 01, Date"
            },
            {
              "pinId": "d10-p03",
              "text": "Taxi, H.L.",
              "contextLabel": "Cash · Row 01, What for"
            },
            {
              "pinId": "d10-p04",
              "text": "£11.40",
              "contextLabel": "Cash · Row 01, Amount"
            },
            {
              "pinId": "d10-p05",
              "text": "None",
              "contextLabel": "Cash · Row 01, Receipt"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d10-p06",
              "text": "Tue 6 May 2031",
              "contextLabel": "Cash · Row 02, Date"
            },
            {
              "pinId": "d10-p07",
              "text": "Stamps",
              "contextLabel": "Cash · Row 02, What for"
            },
            {
              "pinId": "d10-p08",
              "text": "£8.20",
              "contextLabel": "Cash · Row 02, Amount"
            },
            {
              "pinId": "d10-p09",
              "text": "Yes",
              "contextLabel": "Cash · Row 02, Receipt"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d10-p10",
              "text": "Fri 9 May 2031",
              "contextLabel": "Cash · Row 03, Date"
            },
            {
              "pinId": "d10-p11",
              "text": "Taxi, H.L.",
              "contextLabel": "Cash · Row 03, What for"
            },
            {
              "pinId": "d10-p12",
              "text": "£11.40",
              "contextLabel": "Cash · Row 03, Amount"
            },
            {
              "pinId": "d10-p13",
              "text": "None",
              "contextLabel": "Cash · Row 03, Receipt"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d10-p14",
              "text": "Mon 12 May 2031",
              "contextLabel": "Cash · Row 04, Date"
            },
            {
              "pinId": "d10-p15",
              "text": "Biscuits, the good ones",
              "contextLabel": "Cash · Row 04, What for"
            },
            {
              "pinId": "d10-p16",
              "text": "£4.60",
              "contextLabel": "Cash · Row 04, Amount"
            },
            {
              "pinId": "d10-p17",
              "text": "Yes, by Wilbur. He has initialled the crumbs",
              "contextLabel": "Cash · Row 04, Receipt"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d10-p18",
              "text": "Fri 16 May 2031",
              "contextLabel": "Cash · Row 05, Date"
            },
            {
              "pinId": "d10-p19",
              "text": "Taxi, H.L.",
              "contextLabel": "Cash · Row 05, What for"
            },
            {
              "pinId": "d10-p20",
              "text": "£11.40",
              "contextLabel": "Cash · Row 05, Amount"
            },
            {
              "pinId": "d10-p21",
              "text": "None",
              "contextLabel": "Cash · Row 05, Receipt"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d10-p22",
              "text": "Wed 21 May 2031",
              "contextLabel": "Cash · Row 06, Date"
            },
            {
              "pinId": "d10-p23",
              "text": "Seed. Not for the pigeon",
              "contextLabel": "Cash · Row 06, What for"
            },
            {
              "pinId": "d10-p24",
              "text": "£1.60",
              "contextLabel": "Cash · Row 06, Amount"
            },
            {
              "pinId": "d10-p25",
              "text": "Yes",
              "contextLabel": "Cash · Row 06, Receipt"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d10-p26",
              "text": "Fri 23 May 2031",
              "contextLabel": "Cash · Row 07, Date"
            },
            {
              "pinId": "d10-p27",
              "text": "Taxi, H.L.",
              "contextLabel": "Cash · Row 07, What for"
            },
            {
              "pinId": "d10-p28",
              "text": "£11.40",
              "contextLabel": "Cash · Row 07, Amount"
            },
            {
              "pinId": "d10-p29",
              "text": "None. Selwyn says not to ask",
              "contextLabel": "Cash · Row 07, Receipt"
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-11",
      "code": "STUB-11",
      "title": "The Certificate Book",
      "subtitle": "Counterfoils. The certificates themselves were torn off and sent",
      "categoryLabel": "COUNTERFOIL BOOK",
      "date": "1988",
      "author": "PaperMint",
      "headerNotePin": {
        "pinId": "d11-p01",
        "text": "Fifty certificates, numbered 0101 to 0150, on cream card. There is a tin of gold seals with it. The lid has rusted on.",
        "contextLabel": "Stubs · Heading"
      },
      "columns": [
        "Number",
        "Date",
        "Supplier",
        "Given to",
        "Decision"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d11-p02",
              "text": "0112",
              "contextLabel": "Stubs · Row 01, Number"
            },
            {
              "pinId": "d11-p03",
              "text": "Fri 14 Oct 1988",
              "contextLabel": "Stubs · Row 01, Date"
            },
            {
              "pinId": "d11-p04",
              "text": "Dunnabeck Coaches",
              "contextLabel": "Stubs · Row 01, Supplier"
            },
            {
              "pinId": "d11-p05",
              "text": "The Rotary Club",
              "contextLabel": "Stubs · Row 01, Given to"
            },
            {
              "pinId": "d11-p06",
              "text": "Approved. S. Mint",
              "contextLabel": "Stubs · Row 01, Decision"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d11-p07",
              "text": "0113",
              "contextLabel": "Stubs · Row 02, Number"
            },
            {
              "pinId": "d11-p08",
              "text": "Fri 18 Nov 1988",
              "contextLabel": "Stubs · Row 02, Date"
            },
            {
              "pinId": "d11-p09",
              "text": "Ellishaw Boilers",
              "contextLabel": "Stubs · Row 02, Supplier"
            },
            {
              "pinId": "d11-p10",
              "text": "A school",
              "contextLabel": "Stubs · Row 02, Given to"
            },
            {
              "pinId": "d11-p11",
              "text": "Approved, once the chimney is swept. S. Mint",
              "contextLabel": "Stubs · Row 02, Decision"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d11-p12",
              "text": "0114",
              "contextLabel": "Stubs · Row 03, Number"
            },
            {
              "pinId": "d11-p13",
              "text": "Fri 2 Dec 1988",
              "contextLabel": "Stubs · Row 03, Date"
            },
            {
              "pinId": "d11-p14",
              "text": "Merrydew Hampers Ltd",
              "contextLabel": "Stubs · Row 03, Supplier"
            },
            {
              "pinId": "d11-p15",
              "text": "Mrs H. Lumb, Hebblewick Works Christmas Club",
              "contextLabel": "Stubs · Row 03, Given to"
            },
            {
              "pinId": "d11-p16",
              "text": "Approved. S. Mint",
              "contextLabel": "Stubs · Row 03, Decision"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d11-p17",
              "text": "0115",
              "contextLabel": "Stubs · Row 04, Number"
            },
            {
              "pinId": "d11-p18",
              "text": "Blank",
              "contextLabel": "Stubs · Row 04, Date"
            },
            {
              "pinId": "d11-p19",
              "text": "Blank",
              "contextLabel": "Stubs · Row 04, Supplier"
            },
            {
              "pinId": "d11-p20",
              "text": "Blank",
              "contextLabel": "Stubs · Row 04, Given to"
            },
            {
              "pinId": "d11-p21",
              "text": "Not used",
              "contextLabel": "Stubs · Row 04, Decision"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d11-p22",
              "text": "0116 to 0150",
              "contextLabel": "Stubs · Row 05, Number"
            },
            {
              "pinId": "d11-p23",
              "text": "Blank",
              "contextLabel": "Stubs · Row 05, Date"
            },
            {
              "pinId": "d11-p24",
              "text": "Blank",
              "contextLabel": "Stubs · Row 05, Supplier"
            },
            {
              "pinId": "d11-p25",
              "text": "Blank",
              "contextLabel": "Stubs · Row 05, Given to"
            },
            {
              "pinId": "d11-p26",
              "text": "Not used. We shall write letters from now on. S.M.",
              "contextLabel": "Stubs · Row 05, Decision"
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-12",
      "code": "POST-12",
      "title": "The Post Book",
      "subtitle": "Letters out, December 1988",
      "categoryLabel": "POST BOOK",
      "date": "5 Dec 1988",
      "author": "Joan Ashby",
      "systemName": "A red book, on a string",
      "sourceHeading": "Place",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "text": "Thursday 1 December to Monday 5 December 1988. The postman comes up at half past five, and takes whatever is on the hall table.",
        "contextLabel": "Post · Heading"
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "Post · Line 01",
          "timestamp": "Thu 1 Dec 1988 17:30",
          "actor": "J. Ashby",
          "sourceIp": "Hall table",
          "action": "Posted",
          "target": "Ellishaw Boilers",
          "outcome": "GONE",
          "detail": "Second reminder about the chimney"
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "Post · Line 02",
          "timestamp": "Fri 2 Dec 1988 16:45",
          "actor": "J. Ashby",
          "sourceIp": "Hall table",
          "action": "Put out",
          "target": "Mrs Lumb, Hebblewick Works",
          "outcome": "WAITING",
          "detail": "Report, and certificate 0114. Seal still tacky"
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "Post · Line 03",
          "timestamp": "Fri 2 Dec 1988 16:50",
          "actor": "J. Ashby",
          "sourceIp": "Front door",
          "action": "Went home",
          "target": "Myself",
          "outcome": "GONE",
          "detail": "Mr Mint is stopping on. It is raining"
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "Post · Line 04",
          "timestamp": "Fri 2 Dec 1988 17:30",
          "actor": "The postman",
          "sourceIp": "Hall table",
          "action": "Collected",
          "target": "Mrs Lumb, Hebblewick Works",
          "outcome": "GONE",
          "detail": "One envelope. Written in by Mr Mint, not very straight"
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "Post · Line 05",
          "timestamp": "Mon 5 Dec 1988 09:05",
          "actor": "S. Mint",
          "sourceIp": "By hand",
          "action": "Took out",
          "target": "Mrs Lumb, Hebblewick Works",
          "outcome": "GONE",
          "detail": "One letter. He would not let me post it"
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-13",
      "code": "PHONE-13",
      "title": "The Telephone Pad",
      "subtitle": "From the back of Selwyn’s bottom drawer",
      "categoryLabel": "MESSAGE PAD",
      "date": "2 Dec 1988",
      "author": "Selwyn Mint",
      "systemName": "A pad with a picture of a trout",
      "sourceHeading": "Rang from",
      "queryWindowPin": {
        "pinId": "d13-p01",
        "text": "Friday 2 December 1988. The hall telephone is under the hall clock, and the times are from that. The clock was right in those days.",
        "contextLabel": "Pad · Heading"
      },
      "entries": [
        {
          "pinId": "d13-p02",
          "contextLabel": "Pad · Line 01",
          "timestamp": "Fri 2 Dec 1988 15:10",
          "actor": "Mr Crane",
          "sourceIp": "Merrydew Hampers",
          "action": "Asked",
          "target": "Was it done yet?",
          "outcome": "NO",
          "detail": "Very friendly"
        },
        {
          "pinId": "d13-p03",
          "contextLabel": "Pad · Line 02",
          "timestamp": "Fri 2 Dec 1988 16:05",
          "actor": "Mr Crane",
          "sourceIp": "Merrydew Hampers",
          "action": "Asked",
          "target": "Was it done yet?",
          "outcome": "NEARLY",
          "detail": "Said that the families would be so pleased"
        },
        {
          "pinId": "d13-p04",
          "contextLabel": "Pad · Line 03",
          "timestamp": "Fri 2 Dec 1988 16:42",
          "actor": "S. Mint",
          "sourceIp": "Here",
          "action": "Rang",
          "target": "Mr Crane",
          "outcome": "YES",
          "detail": "Told him that it was signed. He was delighted"
        },
        {
          "pinId": "d13-p05",
          "contextLabel": "Pad · Line 04",
          "timestamp": "Fri 2 Dec 1988 17:04",
          "actor": "Mrs Lumb",
          "sourceIp": "Works canteen",
          "action": "Rang",
          "target": "Merrydew’s depot",
          "outcome": "TOLD HER",
          "detail": "She has been to Canal Road and looked in at the window. Nobody packing. I said that I was sorry, but the report had gone"
        },
        {
          "pinId": "d13-p06",
          "contextLabel": "Pad · Line 05",
          "timestamp": "Fri 2 Dec 1988 17:12",
          "actor": "Nobody",
          "sourceIp": "Nowhere",
          "action": "Picked it up",
          "target": "To see if it was working",
          "outcome": "IT WAS",
          "detail": "Dialling tone"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-14",
      "code": "CLUB-14",
      "title": "The Hamper Club",
      "subtitle": "Hebblewick Works Christmas Club, 1988. Page 9 of 11",
      "categoryLabel": "SAVINGS BOOK",
      "date": "1988 to 1997",
      "author": "Hettie Lumb",
      "headerNotePin": {
        "pinId": "d14-p01",
        "text": "211 families, a pound a week from the middle of January. £46 each and £9,706 in all. Paid over to Merrydew at noon on Saturday 3 December 1988. The last column is Mr Mint’s own money. He would not be told.",
        "contextLabel": "Club · Heading"
      },
      "columns": [
        "Name",
        "Address",
        "Paid in",
        "Had it back"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d14-p02",
              "text": "Pargeter, L. and V.",
              "contextLabel": "Club · Row 01, Name"
            },
            {
              "pinId": "d14-p03",
              "text": "6 Weavers’ Steps",
              "contextLabel": "Club · Row 01, Address"
            },
            {
              "pinId": "d14-p04",
              "text": "£46",
              "contextLabel": "Club · Row 01, Paid in"
            },
            {
              "pinId": "d14-p05",
              "text": "June 1989",
              "contextLabel": "Club · Row 01, Had it back"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d14-p06",
              "text": "Pickles, Mrs D.",
              "contextLabel": "Club · Row 02, Name"
            },
            {
              "pinId": "d14-p07",
              "text": "31 Looms Lane",
              "contextLabel": "Club · Row 02, Address"
            },
            {
              "pinId": "d14-p08",
              "text": "£46",
              "contextLabel": "Club · Row 02, Paid in"
            },
            {
              "pinId": "d14-p09",
              "text": "May 1992",
              "contextLabel": "Club · Row 02, Had it back"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d14-p10",
              "text": "Quarmby, Mr S.",
              "contextLabel": "Club · Row 03, Name"
            },
            {
              "pinId": "d14-p11",
              "text": "2 Tanner Row",
              "contextLabel": "Club · Row 03, Address"
            },
            {
              "pinId": "d14-p12",
              "text": "£46",
              "contextLabel": "Club · Row 03, Paid in"
            },
            {
              "pinId": "d14-p13",
              "text": "Nov 1994",
              "contextLabel": "Club · Row 03, Had it back"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d14-p14",
              "text": "Rook, Mrs E.",
              "contextLabel": "Club · Row 04, Name"
            },
            {
              "pinId": "d14-p15",
              "text": "14 Tanner Row",
              "contextLabel": "Club · Row 04, Address"
            },
            {
              "pinId": "d14-p16",
              "text": "£46",
              "contextLabel": "Club · Row 04, Paid in"
            },
            {
              "pinId": "d14-p17",
              "text": "No. Moved away, spring 1989",
              "contextLabel": "Club · Row 04, Had it back"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d14-p18",
              "text": "Rushforth, Miss A.",
              "contextLabel": "Club · Row 05, Name"
            },
            {
              "pinId": "d14-p19",
              "text": "8 Bobbin Street",
              "contextLabel": "Club · Row 05, Address"
            },
            {
              "pinId": "d14-p20",
              "text": "£46",
              "contextLabel": "Club · Row 05, Paid in"
            },
            {
              "pinId": "d14-p21",
              "text": "Mar 1990",
              "contextLabel": "Club · Row 05, Had it back"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d14-p22",
              "text": "Sagar, Mr and Mrs",
              "contextLabel": "Club · Row 06, Name"
            },
            {
              "pinId": "d14-p23",
              "text": "19 Looms Lane",
              "contextLabel": "Club · Row 06, Address"
            },
            {
              "pinId": "d14-p24",
              "text": "£46",
              "contextLabel": "Club · Row 06, Paid in"
            },
            {
              "pinId": "d14-p25",
              "text": "Aug 1997. Mr Mint’s last but one",
              "contextLabel": "Club · Row 06, Had it back"
            }
          ]
        }
      ]
    },
    {
      "kind": "brief",
      "id": "doc-15",
      "code": "GLASS-15",
      "title": "The Letter, out of Its Frame",
      "subtitle": "Front, back, and what was behind it",
      "categoryLabel": "LETTER",
      "date": "5 Dec 1988",
      "author": "Selwyn Mint",
      "fromRole": "Selwyn Mint, PaperMint",
      "toRole": "Mrs H. Lumb, Hebblewick Works Christmas Club",
      "metadataRows": [
        {
          "label": "The top line",
          "valuePin": {
            "pinId": "d15-p01",
            "text": "Monday 5 December 1988",
            "contextLabel": "Letter · Date"
          }
        },
        {
          "label": "The rest",
          "valuePin": {
            "pinId": "d15-p02",
            "text": "The same as it says in the hall, word for word",
            "contextLabel": "Letter · Text"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d15-p03",
          "text": "On the back, in pencil: “Read to page 31 of 31. S.M., Sunday.”",
          "contextLabel": "Letter · Back"
        },
        {
          "pinId": "d15-p04",
          "text": "On the back, in another hand: “Mr Mint, you had better have this. I know what it says. H.L.”",
          "contextLabel": "Letter · Back, below"
        },
        {
          "pinId": "d15-p05",
          "text": "Behind it, a slip from the framer, November 1998: “A quarter inch short at the top. Shall I make it again?” Under that: “No, thank you. Mr Mint says it does not matter. J. Ashby.”",
          "contextLabel": "Letter · The framer’s slip"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-16",
      "code": "CHAIRS-16",
      "title": "The Committee’s Book",
      "subtitle": "Who sat down, and what they brought",
      "categoryLabel": "ATTENDANCE BOOK",
      "date": "1988 to 2031",
      "author": "The committee",
      "headerNotePin": {
        "pinId": "d16-p01",
        "text": "Next time, let us read it first. We write what we think in pencil on the last page. Then it goes in the post at half past five, whatever we have put. Agreed on the stairs, Friday 9 December 1988.",
        "contextLabel": "Chairs · Heading"
      },
      "columns": [
        "Friday",
        "Who sat down",
        "Biscuits"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d16-p02",
              "text": "9 Dec 1988",
              "contextLabel": "Chairs · Row 01, Friday"
            },
            {
              "pinId": "d16-p03",
              "text": "H. Lumb, R. Tasker, S. Oddy, L. Pargeter, V. Pargeter",
              "contextLabel": "Chairs · Row 01, Who sat down"
            },
            {
              "pinId": "d16-p04",
              "text": "Theirs. Nobody had one",
              "contextLabel": "Chairs · Row 01, Biscuits"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d16-p05",
              "text": "16 Dec 1988",
              "contextLabel": "Chairs · Row 02, Friday"
            },
            {
              "pinId": "d16-p06",
              "text": "All five",
              "contextLabel": "Chairs · Row 02, Who sat down"
            },
            {
              "pinId": "d16-p07",
              "text": "Our own tin",
              "contextLabel": "Chairs · Row 02, Biscuits"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d16-p08",
              "text": "11 Dec 1998",
              "contextLabel": "Chairs · Row 03, Friday"
            },
            {
              "pinId": "d16-p09",
              "text": "All five. The hall has a letter in it",
              "contextLabel": "Chairs · Row 03, Who sat down"
            },
            {
              "pinId": "d16-p10",
              "text": "Our own tin",
              "contextLabel": "Chairs · Row 03, Biscuits"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d16-p11",
              "text": "14 Oct 2011",
              "contextLabel": "Chairs · Row 04, Friday"
            },
            {
              "pinId": "d16-p12",
              "text": "Four. R. Tasker sends his love, and a crossword",
              "contextLabel": "Chairs · Row 04, Who sat down"
            },
            {
              "pinId": "d16-p13",
              "text": "Our own tin",
              "contextLabel": "Chairs · Row 04, Biscuits"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d16-p14",
              "text": "6 May 2016",
              "contextLabel": "Chairs · Row 05, Friday"
            },
            {
              "pinId": "d16-p15",
              "text": "H. Lumb, S. Oddy",
              "contextLabel": "Chairs · Row 05, Who sat down"
            },
            {
              "pinId": "d16-p16",
              "text": "Our own tin",
              "contextLabel": "Chairs · Row 05, Biscuits"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d16-p17",
              "text": "4 Nov 2022",
              "contextLabel": "Chairs · Row 06, Friday"
            },
            {
              "pinId": "d16-p18",
              "text": "H. Lumb, S. Oddy. Sheila is off to her daughter’s in Perth",
              "contextLabel": "Chairs · Row 06, Who sat down"
            },
            {
              "pinId": "d16-p19",
              "text": "Our own tin",
              "contextLabel": "Chairs · Row 06, Biscuits"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d16-p20",
              "text": "6 Jan 2023",
              "contextLabel": "Chairs · Row 07, Friday"
            },
            {
              "pinId": "d16-p21",
              "text": "H. Lumb",
              "contextLabel": "Chairs · Row 07, Who sat down"
            },
            {
              "pinId": "d16-p22",
              "text": "Our own tin",
              "contextLabel": "Chairs · Row 07, Biscuits"
            }
          ]
        },
        {
          "rowId": "r-08",
          "cells": [
            {
              "pinId": "d16-p23",
              "text": "23 May 2031",
              "contextLabel": "Chairs · Row 08, Friday"
            },
            {
              "pinId": "d16-p24",
              "text": "H. Lumb",
              "contextLabel": "Chairs · Row 08, Who sat down"
            },
            {
              "pinId": "d16-p25",
              "text": "Our own tin",
              "contextLabel": "Chairs · Row 08, Biscuits"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-17",
      "code": "CLOCK-17",
      "title": "About the Hall Clock",
      "subtitle": "Letters from Ormerod and Son, clockmakers",
      "categoryLabel": "LETTERS",
      "date": "1989 to 2012",
      "author": "T. Ormerod and Son",
      "messages": [
        {
          "messageId": "msg-01",
          "from": "T. Ormerod",
          "to": "Mrs J. Ashby",
          "sentAt": "16 Jan 1989",
          "subject": "Your hall clock",
          "headerPin": {
            "pinId": "d17-p01",
            "text": "Your hall clock, 16 Jan 1989",
            "contextLabel": "Clock · Letter 1, heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d17-p02",
              "text": "I found it four minutes slow and have put it right. It is a very good clock. I cannot think what came over it.",
              "contextLabel": "Clock · Letter 1"
            }
          ]
        },
        {
          "messageId": "msg-02",
          "from": "T. Ormerod",
          "to": "Mrs J. Ashby",
          "sentAt": "20 Feb 1989",
          "subject": "Your hall clock, again",
          "headerPin": {
            "pinId": "d17-p03",
            "text": "Your hall clock, again, 20 Feb 1989",
            "contextLabel": "Clock · Letter 2, heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d17-p04",
              "text": "Four minutes slow. I have put it right. I have also oiled the door, which did not need it.",
              "contextLabel": "Clock · Letter 2"
            }
          ]
        },
        {
          "messageId": "msg-03",
          "from": "P. Ormerod",
          "to": "Mrs J. Ashby",
          "sentAt": "3 June 1996",
          "subject": "Your hall clock",
          "headerPin": {
            "pinId": "d17-p05",
            "text": "Your hall clock, 3 June 1996",
            "contextLabel": "Clock · Letter 3, heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d17-p06",
              "text": "My father has retired and has told me about your clock. He says that it is not the clock.",
              "contextLabel": "Clock · Letter 3"
            }
          ]
        },
        {
          "messageId": "msg-04",
          "from": "P. Ormerod",
          "to": "Miss N. Haddad",
          "sentAt": "9 July 2012",
          "subject": "Your hall clock",
          "headerPin": {
            "pinId": "d17-p07",
            "text": "Your hall clock, 9 July 2012",
            "contextLabel": "Clock · Letter 4, heading"
          },
          "bodyParagraphs": [
            {
              "pinId": "d17-p08",
              "text": "I have now set it right fifty-one times. On my way out today I met Mr Mint on the stairs with a chair. I do not think that we ought to charge you any more.",
              "contextLabel": "Clock · Letter 4"
            }
          ]
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-18",
      "code": "LIFT-18",
      "title": "Report of Thorough Examination: The Lift",
      "subtitle": "It came with a plastic wallet",
      "categoryLabel": "LIFT CERTIFICATE",
      "date": "4 Feb 2031",
      "author": "Garsdale Lift Inspection",
      "issuerName": "Garsdale Lift Inspection",
      "standardTitle": "Thorough examination of a passenger lift",
      "signatory": "D. Ollerenshaw, inspector",
      "certificateNumberPin": {
        "pinId": "d18-p01",
        "text": "Report 7731, Tuesday 4 February 2031",
        "contextLabel": "Lift · Number"
      },
      "registeredEntityPin": {
        "pinId": "d18-p02",
        "text": "PaperMint, second floor. One lift, four persons, or three and a cabinet",
        "contextLabel": "Lift · Where"
      },
      "scopeStatementPin": {
        "pinId": "d18-p03",
        "text": "I rode in it, stopped it, stood on top of it and rode in it again. Ropes, doors, brake and alarm were all tested, and all passed.",
        "contextLabel": "Lift · What was tested"
      },
      "coveredLocationsPin": {
        "pinId": "d18-p04",
        "text": "Ground floor to second floor. I have been in the shaft",
        "contextLabel": "Lift · Floors"
      },
      "validityDatesPin": {
        "pinId": "d18-p05",
        "text": "Safe to use. To be examined again by 4 August 2031",
        "contextLabel": "Lift · Dates"
      },
      "accreditationNotePin": {
        "pinId": "d18-p06",
        "text": "In pencil, in another hand: “Read it. Still prefer the stairs. H.L.”",
        "contextLabel": "Lift · Note"
      }
    },
    {
      "kind": "notes",
      "id": "doc-19",
      "code": "FILE-19",
      "title": "The File on Merrydew Hampers",
      "subtitle": "Thirty-one pages, read again by you",
      "categoryLabel": "OLD CASE FILE",
      "date": "2 Dec 1988",
      "author": "PaperMint",
      "meetingLocation": "The bottom shelf",
      "attendeesPin": {
        "pinId": "d19-p01",
        "text": "What Merrydew sent, in the order in which they sent it",
        "contextLabel": "File · Heading"
      },
      "agendaItems": [
        {
          "heading": "Pages 1 to 12",
          "entries": [
            {
              "pinId": "d19-p02",
              "text": "A letter from the bank, two years of accounts, and a photograph of a hamper.",
              "contextLabel": "File · Pages 1 to 12, 1"
            },
            {
              "pinId": "d19-p03",
              "text": "A certificate of excellence from the Guild of Festive Suppliers. It has a hologram of a robin.",
              "contextLabel": "File · Pages 1 to 12, 2"
            }
          ]
        },
        {
          "heading": "Pages 13 to 22",
          "entries": [
            {
              "pinId": "d19-p04",
              "text": "Forty letters from happy customers. Nine of them have the same handwriting.",
              "contextLabel": "File · Pages 13 to 22, 1"
            },
            {
              "pinId": "d19-p05",
              "text": "On page 22, in the margin, a small pencil line. Beside it: “Friday, 4.40. S.M.”",
              "contextLabel": "File · Pages 13 to 22, 2"
            }
          ]
        },
        {
          "heading": "Pages 23 to 31",
          "entries": [
            {
              "pinId": "d19-p06",
              "text": "On page 28, a letter from the landlord. The lease on the depot in Canal Road ends on 30 November, and will not be renewed.",
              "contextLabel": "File · Pages 23 to 31, 1"
            },
            {
              "pinId": "d19-p07",
              "text": "On page 31, in the margin, another pencil line. Beside it: “Sunday. S.M.”",
              "contextLabel": "File · Pages 23 to 31, 2"
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d19-p08",
          "text": "Nobody has signed for the depot. Somebody should go and look. (This is in ink, and it has been crossed out.)",
          "contextLabel": "File · Loose note"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-20",
      "code": "WEB-20",
      "title": "Public Search: News and notices",
      "subtitle": "PaperMint",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "9 Jun 2031",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d20-p01",
        "text": "Seven results for “PaperMint”, newest first.",
        "contextLabel": "Search · Heading"
      },
      "columns": [
        "Date",
        "Where",
        "What it says"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d20-p02",
              "text": "30 May 2031",
              "contextLabel": "Search · Row 01, Date"
            },
            {
              "pinId": "d20-p03",
              "text": "Papermint Party Supplies",
              "contextLabel": "Search · Row 01, Where"
            },
            {
              "pinId": "d20-p04",
              "text": "Balloons, bunting and a man who comes with a llama. We are nothing to do with the detectives.",
              "contextLabel": "Search · Row 01, What it says"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d20-p05",
              "text": "12 Apr 2030",
              "contextLabel": "Search · Row 02, Date"
            },
            {
              "pinId": "d20-p06",
              "text": "The Tattlesea Intelligencer",
              "contextLabel": "Search · Row 02, Where"
            },
            {
              "pinId": "d20-p07",
              "text": "A firm called PaperMint has been in to see us. They asked who was dead. We said that we would look into it.",
              "contextLabel": "Search · Row 02, What it says"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d20-p08",
              "text": "19 Oct 2027",
              "contextLabel": "Search · Row 03, Date"
            },
            {
              "pinId": "d20-p09",
              "text": "A client, 5 stars",
              "contextLabel": "Search · Row 03, Where"
            },
            {
              "pinId": "d20-p10",
              "text": "They asked about my drains. I had not said anything about my drains. They were right about the drains.",
              "contextLabel": "Search · Row 03, What it says"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d20-p11",
              "text": "14 Dec 2018",
              "contextLabel": "Search · Row 04, Date"
            },
            {
              "pinId": "d20-p12",
              "text": "The Courier",
              "contextLabel": "Search · Row 04, Where"
            },
            {
              "pinId": "d20-p13",
              "text": "Thirty years ago: the firm that said no. Reprinted from our issue of 14 December 1998.",
              "contextLabel": "Search · Row 04, What it says"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d20-p14",
              "text": "8 Sep 2006",
              "contextLabel": "Search · Row 05, Date"
            },
            {
              "pinId": "d20-p15",
              "text": "The Courier",
              "contextLabel": "Search · Row 05, Where"
            },
            {
              "pinId": "d20-p16",
              "text": "Hebblewick Works is to become forty-two flats. The canteen clock will be kept.",
              "contextLabel": "Search · Row 05, What it says"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d20-p17",
              "text": "4 Apr 1990",
              "contextLabel": "Search · Row 06, Date"
            },
            {
              "pinId": "d20-p18",
              "text": "The Courier",
              "contextLabel": "Search · Row 06, Where"
            },
            {
              "pinId": "d20-p19",
              "text": "Tanner Row comes down on Monday. Most of the families went last spring.",
              "contextLabel": "Search · Row 06, What it says"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d20-p20",
              "text": "10 Dec 1988",
              "contextLabel": "Search · Row 07, Date"
            },
            {
              "pinId": "d20-p21",
              "text": "The Courier",
              "contextLabel": "Search · Row 07, Where"
            },
            {
              "pinId": "d20-p22",
              "text": "Merrydew Hampers shut its doors yesterday. A notice on the depot says that enquiries should be made in writing.",
              "contextLabel": "Search · Row 07, What it says"
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-11",
      "title": "The certificate book",
      "providerName": "Noor Haddad",
      "description": "It is behind the paper clips. Nobody has asked for it since I came.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "The post book for 1988",
      "providerName": "Noor Haddad",
      "description": "Mrs Ashby wrote down everything that left the building.",
      "slotCost": 1
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "Selwyn’s bottom drawer",
      "providerName": "Selwyn Mint",
      "description": "You will need to lift it as you pull. I would start at the back.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "The hamper club’s book",
      "providerName": "Hettie Lumb",
      "description": "She will want it back, and she will count the pages.",
      "slotCost": 2
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "The letter, out of its frame",
      "providerName": "Noor Haddad",
      "description": "There are four pins and some old tape. I have a cloth.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "The committee’s own book",
      "providerName": "The committee",
      "description": "It lives in the back room. You have to knock.",
      "slotCost": 2
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "The clockmaker’s letters",
      "providerName": "Noor Haddad",
      "description": "I kept them because they get shorter.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "The lift certificate",
      "providerName": "Noor Haddad",
      "description": "It is on the wall, beside the lift, in a plastic wallet.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "The old Merrydew file",
      "providerName": "Selwyn Mint",
      "description": "Thirty-one pages. Please read all of them.",
      "slotCost": 2
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "News and notices",
      "providerName": "Public sources",
      "description": "Press and trade stories that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    }
  ],
  "people": [
    {
      "id": "person-01",
      "organisation": "PaperMint",
      "name": "Noor Haddad",
      "role": "Office manager",
      "location": "The kitchen",
      "look": {
        "skin": 3,
        "hair": "waves",
        "tone": "black",
        "top": "cardigan",
        "colour": "mustard",
        "extra": "earrings"
      },
      "slotCost": 1,
      "bio": "Runs the firm. Has never said so. Knows where everything is, and which of it she has been asked not to mention.",
      "openingLine": "I have put you down for half an hour and two biscuits. You may go over on the biscuits.",
      "defaultPinReaction": "I know that one. I have nothing to add to it.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-01",
          "doc-07",
          "doc-08",
          "doc-09",
          "doc-10"
        ],
        "reaction": "I typed that. It says what I meant."
      },
      "questions": [
        {
          "id": "i01-q1",
          "prompt": "What is it that is not yours to tell?",
          "response": "If I told you, you would believe me, and then you would stop looking. I dust that hall every Thursday. I will tell you that it is a very clean hall.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Noor · Answer 1"
        },
        {
          "id": "i01-q2",
          "prompt": "Who reads the reports when H.L. is away?",
          "response": "She has not been away. Nobody has been asked to take over. I have put it on the agenda every January since 2023. It is always the last thing on it, and then it is five o’clock, and he goes to get his coat.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Noor · Answer 2"
        },
        {
          "id": "i01-q3",
          "prompt": "Why do you still take the stairs?",
          "response": "Because she does. Forty-one steps, at eighty-four, with a tin. I go down and I happen to meet her. We have happened to meet every Friday for twenty-two years.",
          "responsePinId": "i01-p03",
          "responseContextLabel": "Noor · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i01-r1",
          "triggerPinIds": [
            "d02-p27",
            "d08-p06",
            "d04-p09",
            "d17-p02",
            "d17-p04",
            "d17-p06",
            "d17-p08"
          ],
          "reaction": "It is not broken. I asked him once. He said that it was a private arrangement between him and five o’clock.",
          "reactionPinId": "i01-p04",
          "reactionContextLabel": "Noor · Reply 01"
        },
        {
          "id": "i01-r2",
          "triggerPinIds": [
            "d10-p02",
            "d10-p10",
            "d10-p18",
            "d10-p26",
            "d04-p08",
            "d08-p12"
          ],
          "reaction": "That is her taxi home. There is no receipt because he pays the driver through the window and will not let her see. She knows.",
          "reactionPinId": "i01-p05",
          "reactionContextLabel": "Noor · Reply 02"
        },
        {
          "id": "i01-r3",
          "triggerPinIds": [
            "d15-p05",
            "d15-p01",
            "d06-p01"
          ],
          "reaction": "I found that slip in 2011, when the glass broke. I put it back. I made it a rule to dust the frame and never to straighten it.",
          "reactionPinId": "i01-p06",
          "reactionContextLabel": "Noor · Reply 03"
        },
        {
          "id": "i01-r4",
          "triggerPinIds": [
            "d10-p22"
          ],
          "reaction": "I have no idea what you mean. There is no pigeon.",
          "reactionPinId": "i01-p07",
          "reactionContextLabel": "Noor · Reply 04"
        },
        {
          "id": "i01-r5",
          "triggerPinIds": [
            "d14-p14"
          ],
          "reaction": "I have seen that name on that page. I have also done the payroll for seven years. I decided that it was not my arithmetic to do out loud.",
          "reactionPinId": "i01-p08",
          "reactionContextLabel": "Noor · Reply 05"
        }
      ]
    },
    {
      "id": "person-02",
      "organisation": "PaperMint",
      "name": "Wilbur Rook",
      "role": "Analyst, at the next desk",
      "location": "The next desk",
      "look": {
        "skin": 5,
        "hair": "short",
        "tone": "black",
        "top": "shirt",
        "colour": "blue",
        "specs": "round",
        "extra": "pencil"
      },
      "slotCost": 1,
      "bio": "Came for three interviews and did not get it. Came for a fourth. Will tell you about the letter in the hall whether or not you ask.",
      "openingLine": "Is this a proper one? With the notebook? I will sit up, then.",
      "defaultPinReaction": "I have nothing clever to say about that. I am trying to think of something.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03"
        ],
        "reaction": "I typed that leaflet. Three hundred copies. I like the bit about the bus."
      },
      "questions": [
        {
          "id": "i02-q1",
          "prompt": "How do you know what happened in 1988?",
          "response": "Everybody knows. It is in the leaflet, it was in the Courier, and it is on the wall by the coats. That is three places. I have signed for things on two.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Wilbur · Answer 1"
        },
        {
          "id": "i02-q2",
          "prompt": "Why did you want to work here?",
          "response": "That letter. There was a man in a hurry, with his coat on, and all that anybody wanted was a yes. And somebody read the whole thing and said no. I would have done it for nothing. Do not tell Noor. I very nearly did.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Wilbur · Answer 2"
        },
        {
          "id": "i02-q3",
          "prompt": "Who is on the committee?",
          "response": "The committee. You know. I put the report on the table and I go for my bus. I have always thought of five old men and a decanter. I have never asked. That is bad, isn’t it?",
          "responsePinId": "i02-p03",
          "responseContextLabel": "Wilbur · Answer 3"
        }
      ],
      "pinReactions": [
        {
          "id": "i02-r1",
          "triggerPinIds": [
            "d11-p12",
            "d15-p01",
            "d12-p06"
          ],
          "reaction": "No, it was a Friday. He capped his pen. I have told it at two weddings. Can you give me a minute? I am all right. I am just putting the pen back.",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Wilbur · Reply 01"
        },
        {
          "id": "i02-r2",
          "triggerPinIds": [
            "d03-p13",
            "d05-p04",
            "d20-p11"
          ],
          "reaction": "I had it from the Courier. And the Courier had it from the letter, so that is one. I have been counting it as three. I would have sent that back to you with a note on it.",
          "reactionPinId": "i02-p05",
          "reactionContextLabel": "Wilbur · Reply 02"
        },
        {
          "id": "i02-r3",
          "triggerPinIds": [
            "d14-p14"
          ],
          "reaction": "That is my gran. That is her house. She used to say that it had gone to a good cause. We thought she meant the church. Could you leave it out? No. Sorry. Put it in. I would have told you to put it in.",
          "reactionPinId": "i02-p06",
          "reactionContextLabel": "Wilbur · Reply 03"
        },
        {
          "id": "i02-r4",
          "triggerPinIds": [
            "d16-p01",
            "d16-p23",
            "d16-p20",
            "d09-p02",
            "d09-p05",
            "d09-p08",
            "d09-p11",
            "d09-p14",
            "d09-p17",
            "d09-p20",
            "d09-p23",
            "d09-p26",
            "d09-p29",
            "d09-p32",
            "d09-p35"
          ],
          "reaction": "H.L. That is who has been doing the pencil. She once wrote “Are you sure, love?” on one of mine. I was not sure. I went back and looked.",
          "reactionPinId": "i02-p07",
          "reactionContextLabel": "Wilbur · Reply 04"
        }
      ]
    },
    {
      "id": "person-03",
      "organisation": "PaperMint",
      "name": "Selwyn Mint",
      "role": "Founder",
      "location": "The front room",
      "look": {
        "skin": 1,
        "hair": "fringe",
        "tone": "white",
        "top": "waistcoat",
        "colour": "green",
        "specs": "half",
        "bowTie": true,
        "lines": true
      },
      "slotCost": 2,
      "bio": "Seventy-nine. Has a bad knee, a good pen and a drawer that he has asked you, twice, to go through.",
      "openingLine": "Ah. You have brought the notebook. Good. I had rather hoped that you would.",
      "defaultPinReaction": "I have nothing to say about that which would be of any use to you.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "doc-04",
          "doc-06",
          "doc-13"
        ],
        "reaction": "My own hand, I am afraid. I had a better pen in those days, and a worse one now."
      },
      "questions": [
        {
          "id": "i03-q1",
          "prompt": "What do you remember about that Friday?",
          "response": "That it was raining, and that I was pleased with the seal. It had gone on straight. One remembers the wrong things.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Selwyn · Answer 1"
        },
        {
          "id": "i03-q2",
          "prompt": "Why have you never put Wilbur right?",
          "response": "The paper had come, and there were photographs, and Joan had bought a cake. I meant to say something, and then it was four o’clock, and that was thirty-three years ago.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Selwyn · Answer 2"
        },
        {
          "id": "i03-q3",
          "prompt": "Who will read the reports after Mrs Lumb?",
          "response": "I have not asked anybody. I should have to ask her when she means to stop. I find that I can ask a client anything at all, and I cannot ask her that.",
          "responsePinId": "i03-p03",
          "responseContextLabel": "Selwyn · Answer 3"
        },
        {
          "id": "i03-q4",
          "prompt": "Why do you want to give it to me?",
          "response": "You go and look. I read page 22 of a file once, and I thought that I had the drift of it. I have watched you turn over the last page of everything for four years. You do it as though somebody might be on it.",
          "responsePinId": "i03-p04",
          "responseContextLabel": "Selwyn · Answer 4"
        }
      ],
      "pinReactions": [
        {
          "id": "i03-r1",
          "triggerPinIds": [
            "d13-p05",
            "d12-p05",
            "d11-p12",
            "d13-p04"
          ],
          "reaction": "It had not gone. It was there on the table, and I could see it from where I was standing. I had the telephone in one hand. I said a thing that would be true in twenty-six minutes, and then I stood and waited for it to be true.",
          "reactionPinId": "i03-p05",
          "reactionContextLabel": "Selwyn · Reply 01",
          "early": {
            "questionId": "i03-q1",
            "reaction": "That is an old one. You have been down to the bottom of the drawer. Good.",
            "reactionPinId": "i03-p06",
            "reactionContextLabel": "Selwyn · First reply 01"
          }
        },
        {
          "id": "i03-r2",
          "triggerPinIds": [
            "d02-p27",
            "d17-p08",
            "d17-p02",
            "d04-p09",
            "d13-p01"
          ],
          "reaction": "It says five o’clock when it is four minutes past. She rang at four minutes past. It is very foolish. I like to come out here on a Friday and see that there is still time.",
          "reactionPinId": "i03-p07",
          "reactionContextLabel": "Selwyn · Reply 02"
        },
        {
          "id": "i03-r3",
          "triggerPinIds": [
            "d14-p14",
            "d02-p24",
            "d04-p10",
            "d14-p22"
          ],
          "reaction": "That is the last of them. I took the envelope round and there was no house. Then a young man came about a job, with that name, and he told me his favourite story. I gave him three interviews so that I could tell him. I did not manage it at any of them.",
          "reactionPinId": "i03-p08",
          "reactionContextLabel": "Selwyn · Reply 03"
        },
        {
          "id": "i03-r4",
          "triggerPinIds": [
            "d03-p07",
            "d06-p03",
            "d05-p03",
            "d15-p01",
            "d03-p09"
          ],
          "reaction": "It is a perfectly good letter. There is not a word in it that is not true. I have walked past it for thirty-three years, and I have never once stopped to read it.",
          "reactionPinId": "i03-p09",
          "reactionContextLabel": "Selwyn · Reply 04"
        },
        {
          "id": "i03-r5",
          "triggerPinIds": [
            "d19-p05",
            "d19-p06",
            "d19-p07"
          ],
          "reaction": "It was a good certificate, and there was a robin on it. I stopped at 22. The lease was on 28. Six pages. I have timed it. It takes eleven minutes, if you do it properly.",
          "reactionPinId": "i03-p10",
          "reactionContextLabel": "Selwyn · Reply 05"
        },
        {
          "id": "i03-r6",
          "triggerPinIds": [
            "d10-p02",
            "d10-p10",
            "d10-p18",
            "d10-p26",
            "d08-p12",
            "d04-p08"
          ],
          "reaction": "I see her down, and I carry the tin. It is heavier going up.",
          "reactionPinId": "i03-p11",
          "reactionContextLabel": "Selwyn · Reply 06"
        }
      ]
    },
    {
      "id": "person-04",
      "organisation": "Nobody’s. She is most particular about it",
      "name": "Mrs Hettie Lumb",
      "role": "The committee",
      "location": "The back room, at the table with five chairs",
      "look": {
        "skin": 2,
        "hair": "bun",
        "tone": "white",
        "top": "cardigan",
        "colour": "violet",
        "specs": "round",
        "lines": true
      },
      "slotCost": 2,
      "bio": "Eighty-four. Worked in the canteen at Hebblewick for thirty years. Has a pencil, a tin, and an opinion of your handwriting.",
      "openingLine": "So you are the one who presses hard. Come in. Mind the step, there isn’t one.",
      "defaultPinReaction": "I have read it, love. I have nothing to put.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-14",
          "doc-16"
        ],
        "reaction": "That is my writing. I was taught it with a ruler."
      },
      "questions": [
        {
          "id": "i04-q1",
          "prompt": "Whose are the other chairs?",
          "response": "That’s Ron’s chair, and that’s Sheila’s. Those two were the Pargeters, they liked to sit together. I’ve not moved them. You get used to where people were.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Mrs Lumb · Answer 1"
        },
        {
          "id": "i04-q2",
          "prompt": "What happened on that Friday?",
          "response": "I went round by Canal Road in my dinner hour, and I looked in at the window. First week of December, and nobody packing. It took me till the end of my shift to make my mind up to it. Then I rang him, from the canteen. I am not somebody who rings people.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Mrs Lumb · Answer 2"
        },
        {
          "id": "i04-q3",
          "prompt": "If you had seen that, why did you pay?",
          "response": "That came on the Saturday. I’d looked through that window with my own eyes and there was nobody in there. And then there’s this, with a gold seal on it, and it says approved. I thought, well. They’ve read it all. I’ve only looked through a window.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "Mrs Lumb · Answer 3"
        },
        {
          "id": "i04-q4",
          "prompt": "Why do you bring your own biscuits?",
          "response": "First time we came up, he’d put a plate out. It was the good ones. We’d two hundred and eleven families with nothing in, and the five of us sat and looked at it, and nobody could. So the week after, I brought a tin. It was never meant as a remark.",
          "responsePinId": "i04-p04",
          "responseContextLabel": "Mrs Lumb · Answer 4"
        },
        {
          "id": "i04-q5",
          "prompt": "What happens when you think a report is wrong?",
          "response": "I put so, in pencil. Then the lad comes for the post, and off it goes. I have always thought that was a funny way round to do it. But we shook hands on it.",
          "responsePinId": "i04-p05",
          "responseContextLabel": "Mrs Lumb · Answer 5"
        }
      ],
      "pinReactions": [
        {
          "id": "i04-r1",
          "triggerPinIds": [
            "d14-p14"
          ],
          "reaction": "Elsie Rook. Never missed a week, and she’d three little ones. They had flitted by the spring. Any town I go to on the coach, I have a look for her in the book. You are a long time telling somebody that you’re sorry.",
          "reactionPinId": "i04-p06",
          "reactionContextLabel": "Mrs Lumb · Reply 01"
        },
        {
          "id": "i04-r2",
          "triggerPinIds": [
            "d06-p03",
            "d15-p04",
            "d15-p01",
            "d12-p06",
            "d06-p05"
          ],
          "reaction": "He brought that round himself, first thing. He stood on my step in the wet and he would not come in, so I read it there. I said, it’s a very good letter, Mr Mint. And it was. I gave it him back. I thought that he might need it more than me.",
          "reactionPinId": "i04-p07",
          "reactionContextLabel": "Mrs Lumb · Reply 02"
        },
        {
          "id": "i04-r3",
          "triggerPinIds": [
            "d10-p02",
            "d10-p10",
            "d10-p18",
            "d10-p26"
          ],
          "reaction": "That is my taxi. I have told him I can get the bus. He says it is in the budget. I have read the budget.",
          "reactionPinId": "i04-p08",
          "reactionContextLabel": "Mrs Lumb · Reply 03"
        },
        {
          "id": "i04-r4",
          "triggerPinIds": [
            "d03-p07",
            "d05-p03",
            "d05-p05",
            "d08-p02"
          ],
          "reaction": "I’ve read that. It is very nicely printed.",
          "reactionPinId": "i04-p09",
          "reactionContextLabel": "Mrs Lumb · Reply 04"
        },
        {
          "id": "i04-r5",
          "triggerPinIds": [
            "d09-p02",
            "d09-p05",
            "d09-p08",
            "d09-p11",
            "d09-p14",
            "d09-p17",
            "d09-p20",
            "d09-p23",
            "d09-p26",
            "d09-p29",
            "d09-p32",
            "d09-p35"
          ],
          "reaction": "I have liked yours. You press hard when you are sure. I can feel it through the page. I turn it over and read the back with my thumb.",
          "reactionPinId": "i04-p10",
          "reactionContextLabel": "Mrs Lumb · Reply 05"
        },
        {
          "id": "i04-r6",
          "triggerPinIds": [
            "d18-p03",
            "d18-p05",
            "d18-p06"
          ],
          "reaction": "They sent me it in the end. I had only asked. Nobody had read it, you know. It had been on the wall for a month in a plastic wallet, and nobody could tell me what it said.",
          "reactionPinId": "i04-p11",
          "reactionContextLabel": "Mrs Lumb · Reply 06"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "An online search finds PaperMint selling balloons."
      },
      {
        "id": "c-02",
        "text": "Noor says that there is something she cannot tell you."
      },
      {
        "id": "c-03",
        "text": "The clockmaker says that he will not charge any more."
      },
      {
        "id": "c-04",
        "text": "The deed says that Selwyn may still come in for tea."
      },
      {
        "id": "c-05",
        "text": "The deed says that the clock in the hall is to be left alone."
      },
      {
        "id": "c-06",
        "text": "The deed says that the whole firm costs one pound."
      },
      {
        "id": "c-07",
        "text": "The leaflet says that a pencil mark shows the last page that somebody read."
      },
      {
        "id": "c-08",
        "text": "The leaflet says that an independent committee reads every report before it is posted."
      },
      {
        "id": "c-09",
        "text": "The leaflet says that nothing has ever left the office once there was a reason to doubt it."
      },
      {
        "id": "c-10",
        "text": "The leaflet says that the firm refused to approve a supplier in December 1988."
      },
      {
        "id": "c-11",
        "text": "The lift certificate says that the lift is safe."
      },
      {
        "id": "c-12",
        "text": "The newspaper says that the letter in the hall is certainly Selwyn’s."
      },
      {
        "id": "c-13",
        "text": "The petty cash book says that the seed was not for the pigeon."
      },
      {
        "id": "c-14",
        "text": "The petty cash book shows a taxi every Friday, with no receipt."
      },
      {
        "id": "c-15",
        "text": "The questionnaire says that a clock is four minutes slow, and that they know."
      },
      {
        "id": "c-16",
        "text": "The questionnaire says that four people work here."
      },
      {
        "id": "c-17",
        "text": "The questionnaire says that the firm does not give out certificates."
      },
      {
        "id": "c-18",
        "text": "The questionnaire says that the firm has been trading since 1986."
      },
      {
        "id": "c-19",
        "text": "The questionnaire says that the firm owes somebody forty-six pounds."
      },
      {
        "id": "c-20",
        "text": "The staff list says that a cat is in charge of internal audit."
      },
      {
        "id": "c-21",
        "text": "The staff list says that the last secretary sends a crab at Easter."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Somebody is being paid in cash every Friday to keep quiet."
      },
      {
        "id": "e-02",
        "text": "Somebody is feeding the pigeon out of the petty cash."
      },
      {
        "id": "e-03",
        "text": "Somebody marks files as read when they have not finished them."
      },
      {
        "id": "e-04",
        "text": "Somebody sets the clock back, so that late reports look punctual."
      },
      {
        "id": "e-05",
        "text": "The committee does not exist, and somebody in the office signs for it."
      },
      {
        "id": "e-06",
        "text": "The committee is chosen and paid by the firm, so it says what the firm would like."
      },
      {
        "id": "e-07",
        "text": "The committee is five people, and four of them have stopped reading what they are sent."
      },
      {
        "id": "e-08",
        "text": "The committee is one person, and nobody has been asked to take over from her."
      },
      {
        "id": "e-09",
        "text": "The firm had a warning at four minutes past five, and let the report go at half past."
      },
      {
        "id": "e-10",
        "text": "The firm had a warning on the Monday, when the money had already gone."
      },
      {
        "id": "e-11",
        "text": "The firm has a debt, and has hidden it from the new owner."
      },
      {
        "id": "e-12",
        "text": "The firm is still giving out certificates with a gold seal."
      },
      {
        "id": "e-13",
        "text": "The firm runs a shop for balloons under the same name."
      },
      {
        "id": "e-14",
        "text": "The firm said no on the Friday, and the client paid anyway."
      },
      {
        "id": "e-15",
        "text": "The firm said yes on the Friday. The letter that says no is from the Monday."
      },
      {
        "id": "e-16",
        "text": "The firm still has the savings of 211 families."
      },
      {
        "id": "e-17",
        "text": "The firm was paid by Merrydew to say yes."
      },
      {
        "id": "e-18",
        "text": "The letter in the hall is a forgery."
      },
      {
        "id": "e-19",
        "text": "The lift is not safe, and the staff all know it."
      },
      {
        "id": "e-20",
        "text": "The newspaper made the story up, and the firm has never denied it."
      },
      {
        "id": "e-21",
        "text": "The report was lost in the post for a whole weekend."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "A client could pay on the strength of a report that somebody here already had a reason to doubt."
      },
      {
        "id": "m-02",
        "text": "A client could ring up and ask for a llama."
      },
      {
        "id": "m-03",
        "text": "A file could be dropped on the stairs."
      },
      {
        "id": "m-04",
        "text": "A new owner could be handed a large bill that nobody had mentioned."
      },
      {
        "id": "m-05",
        "text": "A new owner would go on telling clients something that the firm’s own books do not bear out."
      },
      {
        "id": "m-06",
        "text": "A report could be sent to the wrong client."
      },
      {
        "id": "m-07",
        "text": "A supplier could copy the gold seal and use it."
      },
      {
        "id": "m-08",
        "text": "Late reports could be passed off as early ones."
      },
      {
        "id": "m-09",
        "text": "Reports would soon go out with nobody outside the firm to read them first."
      },
      {
        "id": "m-10",
        "text": "Selwyn could change his mind and want his pound back."
      },
      {
        "id": "m-11",
        "text": "Somebody could be stuck between two floors."
      },
      {
        "id": "m-12",
        "text": "The clockmaker could lose a good customer."
      },
      {
        "id": "m-13",
        "text": "The committee could be won over with a better biscuit."
      },
      {
        "id": "m-14",
        "text": "The Courier could print a correction beside the weather."
      },
      {
        "id": "m-15",
        "text": "The firm could be fined for having no receipts."
      },
      {
        "id": "m-16",
        "text": "The firm could run out of stamps in a busy month."
      },
      {
        "id": "m-17",
        "text": "The pigeon could come to rely on it."
      },
      {
        "id": "m-18",
        "text": "The savings of 211 families could be spent on the new owner’s chairs."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Both papers hang in the hall, the certificate from the Friday and the letter from the Monday, with their dates showing. The leaflet is printed again before any new client gets one."
    },
    {
      "id": "k-02",
      "text": "If anybody rings before the post has gone, the report comes off the table. It does not go back until one of us has been out to look."
    },
    {
      "id": "k-03",
      "text": "The clock in the hall is put right by a clockmaker, and sealed so that nobody can touch it."
    },
    {
      "id": "k-04",
      "text": "The committee can stop the post. If there is a question in pencil on the last page, nothing leaves until somebody has answered it."
    },
    {
      "id": "k-05",
      "text": "The firm takes all reasonable care that its history is accurate."
    },
    {
      "id": "k-06",
      "text": "The four empty chairs are filled by the end of September, by clients who have had a report from us. Mrs Lumb chooses the first two, and shows them how it is done."
    },
    {
      "id": "k-07",
      "text": "The Friday taxi stops until there is a receipt for every journey since 2009."
    },
    {
      "id": "k-08",
      "text": "We go back to certificates, with a hologram this time, so that nobody can copy them."
    }
  ],
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G/jMHOFa3ib/QPR54QqXB684nSHhGrJHsl25YGDrD47W5iXQ5YFOx3aiaJgNjV6SR58wrGzYB/or5wzN7IzHFkKP/gGJQdR3uwrqacwl3SLuD7Ms7JGxOvbzmmAwxFXr1/9mumjsbYF6xjMbQPhVIW+TYqtN5XSkL+cD7tVB1B1BLuY798zoEXF65n/z8IBNrb6abvI4WISUXo5mVtkBjZWhXp7n+whUJe1yzn+/EER50VoGa549mMkgO+PeQs1IUHnpAtJfX3Cs7dUawj/XxPhR2YbqHr4YSKC4Y2vqbsigjE21XttSqnToRcVnuzaPWKxJpXaDPpos4B34/xv3ViIg4EX50o578xjEZfw77w9vjYEQ8V76a2sAgGRcn1fDr+MILHDAM8rvXlhc0IRHy3aqAKw1yfqmL9sMucxQ/xZ2+/tosUCwSlpz+2SMBYFW2ieyINwctX6aH8N9acgQyoOqd8Nc/Vn1Kvoz/wSAEIUypl/rdMR4+BfeB6bBhdRZXRbXAopASFWtXu4K9jCMEfEe3m/uUORR7UKfalbxAfmF5G62estk+GjJUs4X4xDNfcUe6m7TOMxx7Vr/y07FERB5zUL2Xtsc2BnZTop/k0nNGY0a61OPTKxpmQ5b/kb4gag9qXb/W8tohEXJU7JXp2mYAZ1G/zfPPdRFuI9Hj2YaGeQN7UbOA69c8NWJK49vE3WALbVKLiefWNhMZPZKtpsP/YFQwRLWe4dc4UzYDiJvjzDwXclTwyffHOXcGI9LEhPTANxZvELSX6MJxDSFPsJLniDESLUuhkPDfFmcYMuS5j+3KK1Z4XrbY9d4hBCFZtI3lkHYQMFL3gemwdWUZR16yjfaQbFJYZPras94kAGxJrMqklgoTf1CwlNrzUnJna06xnbLCOBoyXr+D4YE2HnUCpZ//xDIONUP65oayWw0JO0G0k//dfwZwV6XM7849CWZR/oPsz2kcbBrV+5GlIy9bbV7ylfjaMRN/X6vPo8IbTipSvYb5xTwKdTnXwpLF2TQMOgj0uPbVMEwxRbXB9tViAXAUvY7g2zZWVjLe86Tjz2IffVOj3/3NIlF7SLWXptYgGzRLtZvm1np6FiTDgZi71jdSc0a6gOGWMgBoRLGSrIpyVmRRuZThzmR2ESSrpNm4mh8TdFanlayRIg5jUKKbqNI7Hnla9Y/1uFZpV0ZT+4vskjgfaBz4tOTYYRV3T7HI+N0/ESlGp5aaoBB4am8btpD72DdTMk++mO/JYRZ1Aqqb/cM7SXdHtv+WplIARDkO+pfg2TsXdlW0q/POKhZxCuSv9p46GndI1fa5s2ZwWWZXsduhjnBUNEGlj8jbNUAyZfaJrZh4Eitkkc3bhs8jEnRTuJHr2zcYMxbjovrUNgF4Xa6d/dBiSkdihLukzMkrHHNP8M2y/DMSaUyjmvSCeUcsFfLJ1NIqZBwm0oDGu9UxBn4Qt5vrlj8NbET/ieyINwAjHrTZ+ZhFfAUlp6+y5ppoVHlRpp3kxyUEdgW2h/rNOwMxGeHAtvRDeRltTqjAoul0GS8G9Yahn2M8MwSnkO7YLBJoQauVmPEKNVdiXuKQ89JwFmYYv5+sySQNJkqpkPCNMwc1VrLz04NWEB9pRrmLupA+HHwWuJih0j4PZgi/hP3OJgNnXpixjfs/aAhtTaCV9fY2WiwTqI7ikndXKhL2nfXHHAZpdInL1cCbbk9oAufSwp56E2lcrYDxxzYBcVrvxqv6Nw5WPNa38OLeYh5gV72avpgiGWkBrZry1i0MNEW9mrXDenISKZeFmbvVPR56EL6BuNdxAW5Pq46siBcALVW61eOae3weM6Wz1aDFfg0yTL2N5NIpKGUd/MDs0TdALRv3zrimWn4+QFn52MOQMkEtH6jGp44cTT1Dupjy1SMdfVytlNTpEl9hKk+tl/mWPxF3GLqU+NUkDSZWp978yC5Jd1v6/pK+U0QFdQKsmvOQEh12UrCVocwwFGxBsJOjnjQoLhjG4Z+4ImhBWUPwhfjQJQs0C+6V6dpmBGFMuc392SUQdSDW9NfpzykQYVazh7/dNlZlRKTB2dQrDH9N79Cr0SsJFTzG8vbzmXgMYEO107DKOQR4RLLdvPkTJTZJ7di40mskUQ3qyLHAgDFCIh2vwquUDDFcDf2K58k6VjcenZ3nmlp2ETGor4+umCYedR+imebUPkFgUaLC/NYxTXpbtI//9lJ8GwRevo70kjkeehKrgv7eOE8/aq2H9ZQrE3sVsZWbtkR/bWRc4oz61yRfZVml0erILRNjRuiX+o0zBzVWsvPTtFYdSnJWq5f61nFQZRqqzvLJMBFxCuTW+dQsVW5fwueVpWQlHSJKt5DlzDMUNkatkqHINAt8SrGDvMY7Qm4+1rC6y8Q/A2EQ+tLt3S0CdF/j28T9GUp6BfjR+YVzWCsOnMzfqN9zSj9G4Mmw5QssIAOtmufGakQ2ebSMtc4/Ygc1xcSD6II/F3hFtpz9mHE7aUCrxu/JKgBoTrrV68kWZxgy5Lqa8MxyGXYfu4y2xSQAdR+/jf2eNwxyR7qWuqRWcRMETKmN9ZIiGHoSsJf9wG9DYnvuyvzVLhduR62PmLcSLV8oUvLMv8ZgSDAU9JW8l2wPNhPq0rbJbF84Uuql0fwVAFojD6jCpJJzUHwG6cHxkG9ELgq6xLWROUQxGJqxlOd8ZwsyDfDasttiTTtB/NKjk2QGOAv5naydd044MoOj2tSbaEA0ELLBq58oRiAO7cP7l3FFbgT53qWXK0pEfsCnsKiXYBEiBP2Poo10XS5I8c2r0nhPNgH+gKWRd2ZDYpXIyPKSa19mAObQtJQ4XDIMr9azinJWaQ382PKKBTFcdaD7zq/IYkMyE/CRpoBhETEJ5M6q2mVUMVnl17j6EXRGHQer0q6QelJ7A+Hb4Zx2QzMEptismT1MPhfu2J/jAzp0Owvg1LDSYk8/SOfAro1jGzcU5Y6klX5FN0brp96gBVZIRg76guTfMhtrU6LOu/p9AjIb84S9i2tZIF6GoN2ndHJZXxTwkvXdIBFzV4KA880nFmFIsc+miwILdjTG4tfXyyIROEa+keuSCxN9W7iPv9UjAXoUo5Op2ixaAjvVt8L40iYZaxrwnvzcdhlpAaOa6sstCHFe/IDhjHpbASOXqJ/2wHgBd0ms0uzeMBghVbeDos43BmAcupTr3hZqFSTo6prs3HIFeFrykPfVbBVpWuaB7cwgBHpAtoPusx0wJEFGrJv2kiIRc1mr1vDOLhRrBqPI09sjGGhM7tqXvVQ3cGJerNj603ATd0yl0fXONF9lSqmQ88h8HX1H+uWGsl0BCW8M+LP63H8GcES0iaHOOUZ2QLuZrd07ECJO0/+cviotW3ZQt9bkzScMfh/sru+fABBhWrWUvJt1Jn811v2Vwdh7UyEK7tDM1zQBaELhkuvJMhh7UO2O7NQmExg0kPbwqssjH3cW4s2y1zBRPxDhnujGaA19SrKM8Yx6WR1ww4yPu/EtHHJRptLw03EeZEC7xvbAO1R/WbqBrJp5fVAjrK/bz9c8EnFG8pDzkTsTbkujwvzWMU1wTKGW/6QfMBZKTvuA4ZIiGHpc+IX5yWEJfkLimP/dKVIpYaeU1qpVdnZ5G66Z5tMiX2FXu5TuziUGJk+pmvGNPUlzULv7lvBWRBtuQ6qG88J/HX4WsIKhyDEFagiqm+KcOh1tSMK90IMsL1tBV6eE+dogWGRUrYWhyy4HKFKxmejMJ0JuPsH/gsPCexZwV/aX89MrBT0MtYn6hi4Nf1Khmf2VIRUGOtXzpP7TJ1hRWaWN+90kXSxAr5um9SESdliuyfnHO2QdJJeNnrvEKh17EL2d7N5/TFVJvpKiwS1UYlKs1fLbUXZcd6Wkn6LQN1Z4XrbY9d45D3VaosLhynQMbwmhiuizVj5XakW5jfzLdhx2V7zYseIuA3BCu8jq2yIXKVy22pm1VjdwYl7ij/PaPF93UaKZ6dNvX0dW6In73zdFNVWy853wVkQZb02qi7bRMRY4V/Ge5MIwFGYIup3+3S4HZ1+as5S4ZCQUdhihgvHNJlh0SOyA8tQvDG8eo4XziTwROjrK+ZnDhHsja1n2h/fbOx4xSKCYsYQ/RGUWpJirj2A8RHGctfDjzy4dMAzyq+XdOAV1DLKW/oIlF3pYqIzmgHY0HTnEkNuokG4zZFW+0KKUNwN0T7uH9sExGmxQ69mg2VpyGTqUq4n28TZUKh2x1aaIbk0jWrCL7Ns6Dnl5tJDun1cyTQZP9tKhkHpSdl+ol/LYEQBtUouMvI5vESQF89ja8VF0Z29Ltpnw2jU+fkyVne3ILC9nULy38N5+U05/9rSSs1QBGm9Dup7z8TMGXUC4iOTPPANSSayAxNg6Vzhh67/SticpHnJMs5T82hMUYnihkeDcMjJpTKCk+Np3WEELn7KbzcE+DnFauZ/7kGJUfEmliOrLYEQ8XaCM6NY2WExx2P7j4pluWnFFtrnn1jUFZU6v3byAGi02Af6K5sQJYxEz1pCP/M0qC19U/ci65AJCQm7y1rCKclZuT6+m99hVcgQyo6WJ++w3DmQd6Nrf3zgEc1GnjqjfOgk8TK2W/6RdcRsEWa+D89c+H3NWvYTijCATegash+rdKxVsUeKVkPNZeWdjX6eW5sVyUzBbpZfexCAMaUzqxLb/ORplTbTy3/BVAQl6V6uXtsQ3FzhBsJ7vyDEBIkC/kK3fJhhnGtf9lPcwIh4iV7ya6Z8mEH9fq8Ht2iAWKEq7zfvMIUJoP9T4g4TdOhE4Rb6R65IsHnRV4YX2wmIGe0y50quZYBsVMNXn8O/fAQt0FOqk6Zo1AmpntJHl1iEReg/my9L0eDpRItKFmfTMekg0d7CE/cQ/QCFDuoXj3S0RLVKm1fDPWnZQJKWjn6LMOhdkH7PY4dA+D2hRocL7yjsdbwmhiv/2Q38EUAb7g/bWdgR3V6qTsd81CHNK4oHtlCMTZ1Ds2IuOHDVoY1CnlPvePxB2arOQ/84vXTwAhZvwxCkELwK/4JaiTkQMck690v/DfwB9V7XM9c5/EmpN/pHj2GkbbU2as4O4ZCMPIlGh1vzaIQs2XaWK5NM/TCh8oZm83T0HOjXc/ZrN3i8HfdBWaeySNwF/DKOO8M1iG2pdoZCpxiMDBXPE/+X+myNYYFOgkODMdhZjRLLf59ZoFnVBusnlwyliUzbeko+3gi8ad0S6hP3EcQ1vWL2J5tF+HGxP6YX3zhgxXHWtp4vj2yYkdV6hl/iTdkNJVqGKsp4gBXkJuYPpohNkHklP98LxxnYTcEGs1qOdcEF5R6+B8t0oDyn3YcPa5AAhJGNV4oz603AZe0qlhazWJBptAqeYtOk5CnBPuPOB/hVISH5UsZbz3jwXX0S+mfHSfVxZU/yH4sk7Fmdz0rHK9SAlGC8J4dS8nSIReHiokqOFHUBsD+fA7JlgQEd6kfWP1MY6DHlGv5/xkGJUV0O0k7/LKwZrQKiPqcUjCQJz1v7y75ViK3pT8Jfzy3YdY06qmuKCIRA0TKjJ4co/NgQ52YCF7I54E3hU/5r9liYeaFW6laLMMQNjHL6d484WexV3sKWX5pg6E2IR8IW6ym4Sbkq0ge33ME8mC7yM7rNBZh5BXeGS/cAlH3Ef6MKzgGMRdkiLjO2WdycrXPLO26MAJSZXF+Cd6sY8HnxZopjjz2NFJHGgm7TfOQRwT7jzgaMXEAJ+Aq+b+NQwBTQWsILlgTcJdQiym+PbaRx2GsL8n7xkIh5wGKaZsM87G30RuZGhyy4HKEqxgfnZPQ10M52yiojReRF3R6ST+vs8VCsOpY78i3NaPBjvjODbCx4FcYrMpu6KcFViBuXdz5R0FHRRrZ7owzwXe0P+07f2MnNTINiXnvbDNlJiX7CZuMI5CSFEsZDnxDEEaBymk+SaQnsVd6yrl+6YJhdyU7fY98VsCWBToML43ycZPE+8lP/4EW1bXwioje3ANRVWVvrMs8UvFXpUtIH7w3cMbEexlZj+ACQmJhmykfz/NAwwAo3T5ZFyUnYS/dzJgX4MbVK2952xQw0FdQDi0N7VfxF3Q72IodI6AyJBqtTrziYYIk3e9oKyZCIeIk+zhbDMJhl4VaWP5pFkH1US9p3uxjoEOGzo69XXwjQVaxDs0tLAK1ZdWayDv84jDD5DrI7n0CZaHjrdu6TgzjEMMle2i/fKdhdlV6TdqoAsF2dOs5/w0CM0SSTFkY+3gCodY0S6gbqMCjdaA7vXsYUuRDgelKiu4W0xGWfw54uyinArTWL+2vrULQUjBeSx59MxD3NNrMLts11kV0VEv8L03Tkbelb4n/+MIBU/R+Kf99opE34b4ryfvVQ3a39P4o/62XAMel32hePNJVEkX+SFtt40BmJR+KzRpF8BSmlHqJ3kxH8FeUXxn/XIMwoiR7DU+dQsVWpb2v/QoyUoF2cYp5jk1j5YflCgh6HPJxF8HrKE6sx3Tjgk3OWDwdl5WENpjdL7g2pbYRz0w8L7bjNFFqTMupgySkNx7crZppkuHXNS8sWw8DNReE6tm6bKLQw0WbSI4YIzYlM41oDK/M02FzgQmZv20nEYaUT/hO3HNVR5VKiBoslXagN3s6Ke7JgmHnlRtYu21iNPI0KbzqrcNQ53TqeN77hXMk1/CL/Tqp8mQC4Q9NT1nXJMbxbzyrKWKU06GLLKwvEcNWA6Ce+Io45yUzBc5sOh0XNIJA7qmqSZcRklG/i60bQHXEdrEu7QupI2Qisbody2g3NEaxjv2f2MfVcuGNKix/o0ekkgFPCSoYh/CCYF7s2j23dVJU7k276FdwYrYZ7gx5yId0B8A+/d74JuVD0OpdCmizJYJhbh3u2EdFcGY4G1qKjSckw/RuDKsJR0GDwV7I+2kWpSNkns37jSaiJRfJWA2qmPKEElEvPQ/IdlQXER7sSuijdEPhG5xbOYaz9SJ7alluvLNwUyBYna8oF/THEP/8DVknYJeUuni/+wfXEFVkuvi+7XdEo9YayZ4dwoD3gGo5y+xCwbbBXwyNakUWQkaxuvkeHCMRR3FPaQ4sVhHmhbqpHw1HwEfEWy4tO9Vg8PO0us3LbnNxNsFrKN7MR/B2Rcu4at1T1VdVvFs5H3IC8Ya0u7mf6RcjliEaqO9M1mD2FQoZn52nUSeyXHsJHN3D5CeRKhn/LTNlZ3Xq6Mv9IqDT5Doo7ixmIZFz3E8uHkmzAZfFHwi/2YJRB1AbWX59ZoCnxI/I3w0jViUyfWl8r/wyoZOBCLmv2WNAJ3RLOJ8s1+A2xP6ZrsmkJ7FXewq5nu3XIffh+0ivnfOEFuWeaK4dN6TUhBsMLquUBkV0BDv8L23SJQeF34kP7eYQBxSbaA+8ZtCH5QrI6P/kN+fCpWq5bnwjUMPBielKzVLhNiAqCb5o0oAXRW+v+H8F8FDjtFt5zznn86fRamjfKBMQl2CL/U+9UlGWNT2L3QnyFqDGNL8oL5zTccNlCihaHaKwBpTKaM79owBjZ22uTX08soQmpTv5723D9aMU2vhb/SKg0+R6id5ZUqGxJz1/jq75stFjJFv9/hzCQQZUapi6iCGxd6TrnJ4co/eFM40sSC+tF4AXNE/4bw03EEYE2zxuHEMRdmHK+a98gWfhk5sb6e8ZghGn9I/tjl3mwVaV6ywunKdAtzXKfC979dZQNBWfuS+cEiUHlbrpOxxTVBbFKrhPKUPh1wRuKcn6VVOSRPTaeK68I4Fnxf9pbjziVfZ0Cni+CNKAF8UfrwmqJaRB16UfiQ49kzBjhfv8z1yTAVZwi4m/jOaRhrVMPnlaR+ag9qXfKG9dExEXoRoYDz1DVOKEq8iLzZOQNzOJP8ktDePhBrHvaR8dZ4AnlJ4Yf20CdIblGijOXQYg0ePJD05efeYg1iFqSX95glBW1Is4yoggEKNFqznPnGen4SJtLEifTRLFJ+WbLS99g0THZAs42i3DFUeVSs1fbbVH8VeeSLj6LPPQR7H6uX45E7CG1T5oDtniMfc0eywvO4E3cYS077hPnbIhgzErmY9YwxBHBWro2+wyQQZRWvlYWnXG4kbFSwn/vANV9mULeFooEWF2dW6Ir8yCVJZ0e3856yUhZKclH4hf7RK1JhWaTM5cg7RmNc/pLiyTtVb1PY5oSyN2oLY0um2rDIOh14Eb+O7NokDWxH9Jr13T0NbyKT5J/BiikLf1qi0PXdOlZlRbWN+oY2B3JQ7YXmwGIOHjLEt/Di3mIPe1i0kOWYIRB/AaWe9MlmXGkBp8v8xngsURaExsa51jEGelX9yLr5PwkhTrnG5MEoES1foZTryEUxXHWqo4j2iWFEJn6gnfeTdkNzWrWL5NcxA39M9864tV9xHkl6upDs+zJSJRC726GUY009Q7SB+tEjH2xlo4iCmlQ1Pihe78iqlHxde1WmkO/VER50VoGatpd+BDgS47Tf8lYHCX5SrJP03DozdEKSgODIMjZjWqq96c9rT1lnmrGRtCcvC3ZZsJr1/j4MU0elheTRJQdYX6aZ1c0mQCAN7rzVxck4B2hGt5Lz1xkaZWWskf7FNjh/Rrm17cZgQC0OnLXo49AnFHtev5D2mmxTZEiml6SOahd5Xb2K4YBgNBs50IzIt4A7AXB2qpz7wjgDbwPlxMX+fFgvX7qT0c9UcBEjoa2U8MEbEjIF8L/AnwMiLA/zwKScNx56eqCA+bdHdRBLWKK2/coiUiUQl4Plzy4MelXuyP3VPR1rXK6TgrpVZCgqWqycssU1DWRRtZT/gTUXZ1boivzIfAZnRbv4mqpWEAN0TPiW88A6HHxF8YPvgT4UZwirmunZOwZ2Vdn30LYqLlthV7+b5dE7G3dFqYWjk2QBe1iGiP3aOgw4bJHXmNLPKQw0ErSV/NMtBXQMtYn6hiQBbFntkOzULAlWPN636+TeYgh3RKOQ/Jg3H2gBqZ71giYbYkiuyebDM3JTI9jIyu/NeBtiQ/+R9N80AnVS/4nwiCobLVW9hufWUD1Se+armOHdIgJ1W5GL8JN2OnodpZHu+CEDf128jfT0CTI+YAj3wOrXNwNwXPrMs+UlBHFSq47nmG0ebFajj4W2EGNsbxuwkeHdcBdzS/aT6cQvX2lM6Ir8yHwIcke08pLwRA0EeEf4wKaCbFJ5WLXM7849CWZR/pzsz2kCcFPC55W5ZCMPIly9gf6fMws2XqKEr507PyQcuIT3zDkLcjnc9KXByygNdhDs0tfbPx4rDLKJ+oYrGz5RpJvhwTtXEDzF5aiq2iwcMkK4muDddhB+ROGZ6dA8BzlCsoy10S53GiLEysi3gDEfZlG8hsrTMB9uT/3coOA3E2UG6Ybq3xZ6A3ewop6i1zwaaR+ineTCIw8hULOW+9cwCDxdvYe6sFpiGgRds424wDMRe0H4gfnNNUF2UuKb+9opDycVjJWUvFRuJG9XsZ2ywT8Kflz2me3XJF9xUKGK4MgySfeiRteBtRcdBW4Cq4fk1XNSdFmnib5D3/sgBPyR+9UtEGxZ09SCuDE6CCACiY2yzD0NZFKpqOWdfEBsUbfArZ93Tjgm2v6+wNl5WEMQssGpnyhEIQ7tw/uXdEVuBv7e1JlgHw4j3Pbq688rF3wU6t3B0TgSaQGLnujXKQxtDe7Zp5F6eR01l4qL9sd4GndD/4Hx0T8JZQGrjueIPBtiV+mQ49leMwQ+qa/VoMV+DTJMvY3k0ikoZR38wOHQIAhuX7yH7exDdQVXRbXPqIZ0XD1CsZjYyDJDJX3gga6AYAw5BOCn2vFVb3RmWqyZ5t8/ETAC9Lfj1DNfZUqpl+becEl0TL62hLhYRB9oR7zS4t9/AXFC8YXvgSsOZ0Xw1vCQMldxVcPhk7INLlk4GraZ85JiQTQd7pHo0Q8Gexzutr7NZVs3JoOi1YiIP1IhH6bAqpB0VHUc+MzvlnpKMhapzLCYMktHcZy14LqCbwgjAvLTsNxmSCFR8MikjmoaJBTxmaeSeDpRNIfdx+uQa1A6ErvCoZshXjcD88TmmGdZfQ7w166YUiNJerT5yaCUcBIgBv+IpYRuPC0do5r40jUDfV28jfT0CTIjU0+3lP2SJBVvXaqC4oBhAHFC4pz20W0PaFin2oKkXzdtZFK2kfPaI19wXaWY6MRhGnBHuoe0wjIMOwCnuojyRAsfaUG9u/KSZVBxWKWJ89c2A3USrpH/zyYbLwqHsdz1NCMVS1yh1KrkcBEmAOGRsY1kPyQcsZXsxTQMeyLa/5mGkHksd1C5lOaSMBdiDKOE+shiCW1fqJinlQsOVjrDt+XmzCMBYRakl/eYOhB/VeGL7ssmGTRCssnhyj82EjfSio76jHoPOkv9gffDIw9kaLvEuIo3GnlZu4Pr30EpADK2uZTslWJFMhPwiP/fBQVyHfy5qtdkXjFZ5dG4ix8yElxat4P20yIZcFz6zLPkJEF8R6yG8cBtHXpe4pKToRBgbG9V4ov603ASd1m4gqzVLl91VqeOuI0vBjVKv7absUREBHRW+JPl2zoWOFe/lePOOx8iTbKH6JJrCF8WlOOCuCssWThjqdTj1z0PZRP2w+7RKhsoUbqIvNkwEGk53bCe14o3B35G9p/xkiwedAyijvLLKxxqUajepZcmEwUw3+Hh+MJgQmZEpZq+miQeeVWkjKSYEyVPD7jYo48qJENym8aOqpR1AiQD/a/Fmgo3I0jv0q/YbkUvYZTZ2eEUd0Bu6brLsJp+VHQP69XmgXlDLR2i0rGTJF0kC/nA/uYKPQcVG/nOutZmSTJC6cKzgGMFLx/vmK+Db1ArUfLD26MCJyYmGabIq5sgTSEa+tPokXhSdhD+3LiPOFksD6qkyvIbRg4rG/WCpYJ9XjpS4dWs0WxTIHWDqaGeJRBjXpSp0p4wahJxGLGX/NM3HDZQ7ILu0isLfEqxiLKJFg1vOMewntCEeR80SfSD990vBTMW44/wxC0MZxSlnfqVIB8TPZD29+HeJlhmWfCL89MzUWNXpI2mxDoReQ20jOeAdjQBP8KQj+iAYilNa/2bqId8HDET/bvfhAUvL1X5xq/KBiBSCpmX16DUNxd0Heja2d8pQXFatJHn0HQOfUf1gP/2Vn4YUU2zwv7dJFB+Eq+e+MAkTz9nsYO+wyUTKVatl5OgEHlhck/s2u/rfF1wWbWa69MuCmhG6sTPjzhZLA+qpsLyG0YOKxr1gqaIfV46UuHdrNFuVCAE/JC9i2QFMgKUv9KzdHhWcgnn1LydNkgiHLzRtp1qQGwP4sDsmWRANnTXocGJ2mtQOh70lK6EdQYhFOPNvc9yWjNE/c+rmWATRmGd57S9mW5aewbh0uKIZVMgA6jPso84TyQP8Mv8km47A2CCxsa5y2hGO0DvxrqacwgwGfKWsp58WC9Y+MWvygYhUnvmrsqylSJHIB3+2vKAfExxDv7ApJwwXCwEpdCs9G48VVRYtI/xwTMDPQiD1PWcckxvF/LKspYpTDsYssvE8W07Jm5eoIr70zYxc0qkkPjINxokGOq3+o0YDHZHt/SWohdVUyMa+JT/xjpSaFO+nO3EfxFqR/6c7NhpFm1W2vaToyEuW3ZQt9b90DwdbxGvjejSJAdsHqCF+YkmFns/wePZhP4zB2ESspn7kjYZZQygkvSGJAdsFKSIqdcjGR19kMPs78JiGWFdtZuyzDlRfkSgm6bWIBs0Q7mR4YI1eBZw0Y2Y6NZ2UkJYuou43jAaZAGtg+PMfhF7WbuMoshTYx8lsOqI69YxEzwfs4y21yUXZBPmjeaeIAV5CbGD4/ZHeBZQCrKWuMU3Az9WrZO/jBMOcQaxnPHEPRltFaGVm7pecCRjVeLKoodhUTJsvpTigTUXYwKYn+bKOR1wUKm2l7lTSEp6TLzS4tg6HDhluYnozT5IIny2ka3QLBRkVtPn0KAhJA8iV7zW494rEXhW7AMBIykXeh63gvHEPBZuM9ZydzmGewN2VvaZ65IvF2IMtZPqw2INf1el3P3cLx9WJ9j28KrILRV3VL+b65g1GWlCqprijmgccU69nObHemUbNZeTi+iCLBpzQrrcuOU5CSFJvpWi2jsVaRyome6aQmQVO7Kv2+3ecg9/SqCLuJEVDnQfsYf623QAfVu+h/72R2cSSFy+wuzbOxVsHviX/8hhGHBT4ob7wigOKVSxkZO3EGBsZRuggbyWHhBgGL6Q6IEWFmpAvYy6jQgBfFH6/4DwQwwPO0e5gf/VLAY4XbiC5YEwACJat4fmnD0aIlff4IP7ZCgeYVmnhfWfPBdiWaWP5p8uA3ses4LyzHUVaDnd99mE4y9CcFOl0PDcNA8xTqSE8YYlDWpApJLulTEXFz/c8vakmwMMMkG/jfmUdhdlT6Xf8sotXmRIrpr6zHpiGzHDxI/txyoLYli2nP+WIBloRKuK+4g6EX1Zp5Hxmll9XneFuZCizzoZMFy9lfPCbA9kR7LC/9Y9AXkJoYr/rxNxBUEKqJbx3jpQa1q9hPSMNQ4/RaqH8ccoUitIn9bUtVF7d296rpng2yNdKGOt0+XFY0UkZInPtoF+HXxWtvPR6hUhBn5UvZy2wDAHdlKizOfOLRJ7BP6R+9k7DCJ8xPqUtj1mW2tW8pXxzDpaOhO+hO3eMgdsfbiM9cQFA2gi+vSEhpAAQHsf58S973RUY0mtgOvDJjh3WoSY+pd4IVQ3gaep+otwWj4UtM6ilSZAPAPt3eKTeFNkHOTLuYA+J0N9x9bcuY56FiYE8oKojnNAI0Xv3q/Yb0YvEOucsosbY0Bi5ubZ64hhW2AO49q6kyVRNRK20rCcCUE+TK2S9rddcQNNRbXAopAfBD9et5n632ENdk2nyO3bIBlrWqaD1rFVfmptG7KZ+9JwC30YvZTp0WEOc0utirqNFR01S6m2kvBDBRJyArCd+9V/FHdE8Y2h1jALY0b+m+ucLBxlUsLq3bErPwkiT7uC+J8zWGJYosHu0WYKbUz0hvLMMEw6Atv1hcGKMhE4XLnQ7dc7E3hctcH9wyEJa0eo3NrQLg0PPZDn5fPIYgx6U/Cb4NEgFH4BtZf0zT0ZfA2ogfCCLX8dNNiTyujNeAZ+UavS6940THZIs4qixjEALU+skK6aV30Ud7einqLQMwUwTLed+J9sL25dqYbxnjwMbwmwlP+kE3EET0+/wvDXJFBrXfid9MkxQW5Tq43qmm0yZletno/zR3hxZl/inPPENVEwRfqKrsglXTwAjr+mj3BLYUuu+pbyDUY5dE+9kPnUJlJxRfGY4MwvA3BBsJOtyyABahrC+5X3JyYUYVPw2rLNNxR3RamFwtMnC2VutZ/o4DEROGzospSJm25ANBC13a+Heis9DrOE88c2DXpkpJLA0TFYTAiS87S4ljJKJRT83faIYlx8EfjdqoAsTiwArNmjgHY0F2GAyZqrkHpeNFTuxbXGYVgjDf2Cs59zBD0K69mg3gckXSf08tmumjtGIRKiyKKTYENoD/XP+I5jT0EF94fipl9xGUVeso32kGxSTF21k/PDJRg/T7HGvucoEH5MrNqeskM3d35UrZyy2T5fcxi1me3IM19nTKze5NgoSXxW+vSSs1xEDHJErIu73zEXOEK4geTScUZLXP6Z7NcsBiJU2bOCsjQlCXYYvpn/1HIIY1+vlfTeKk4oXLGO/dwmBzoi2/XX1MUoFjhBopnz3ngRfkmywf7SYgB/WKvc+dQxDlY12eHhqtk7WGZetd/i1yUFYUCvHQY7O15jTKiK/Yx6Vwdw0Yuf6YI1G3hFq5frliENclX/gOveO1R5VKzV4dZZcBt3raTb9tA3VnhevpS2wi0Ych+yiunKdARoCbyRurBaZhIERTliAdE6H3xZ9NbwwiVBa06nmvuUJA8pQauXk/NEeCRtVOKX58JwC30YopnpgTUeZE6t0LbQcBI3S760yfJxJVk5DvqG/8QzFzoM862hxToEdgixkq3aJgd2Q5vgma9kOhR3VraFspNwCnNdrZXk2wUOaVe5vf3bISt+JZGqrIbJdlMhEIvcvcA9GnBYpIXPzywhekfvxtKXJkpEfsClsKiXYBwiAv2Po4h0XS5F8Mur0nlKNgH+jaSWd2ZBYpXIyPKSa19mAOfQxZpzCXlRs4fsySodYlLrz6DzQjMZJOSklPaYOh90W7eWuJEEBCFPs5ao1yBNc0f1lvKzE3YYVkf3wvncMlB2XPiC+clhBXpDpsa+/TlcYEbijp62EHtleU/il/SWYk4jGLOf+sQtEHZHu9K0zDINNVay89O/QwwPaQLqw6aQNxNuU/GO5MQxRmZNsp372TsQZhSU7tysZiMfIALwsNGLcFQ0RaWV7dpkWCputZ352xgLdCKT45LIxihCelO6nPDdNgUzAOOT+sojHHtQjpDo3C8qFyHE3uD5mXgjMFX9z6OaC10uU6ST59YtGkREsqDx0XgsKHLT1tq20mhANG3z0P3OIQBgT76S68cwVjcenZ3jzhZ6A3eUq4vnyj8ffkvyqPfDOBghbLOS+NI9CG8F9ZXzolswFgRZtoP03nY9MRKMnvTVYQBtQ+KG8cAlFWdS4o6Z81R4JH1StpCywyNRMmy+lKzNLR5rQ+iX540rDHlO+uWDv1wBBDtNvty0zQJeOkG+nurIMQFBR7CA/9MlBiAA7ejSviBoQSBvkceyk3AMf0WghKOFZCMoTrGD/8A5Qnc3wfvXy8R7FnBX9pz+wSxWYU2mhL2KYBp7WKyI7NESExga1OSmsOBgHCIE/Y+igXRdLkXxzKvSeU82Af6NpJd3ZkNjlcjI/5NhX2YA6NDFmnMJeVGzh+zJKh1iUuvPoPNCMxIyo6uVotc8VkNKvJz3yGxVIXujge3TNghuCeTbou4fMBhKCquD/9d2Qy4c+L/ljCIObFKxyPDbORRgW6XW1rJecyRjT+KZ4d0jX2ZQs9H+xCAbY1DokfrIfBl5Q7P406FCARlvS7ecrJA7G3wWqIP0gTgDdgiqm63IIRAiX9j3z/U5ZgAgUbbUqp0FOyQT4MP11jIObRzuz8jeOkJyI930hcHOewN2VvaE+tx4E39apI3w1icbPBjvjuzZIw4TN+D+6sPfMVoobfKbo4x7ATwQ49OkxnlKOV3u27eOeHJDYpqU2K+ABV40VaeC9Nc/DXVIsIigknw8aBy5lOveFmcYMuSsmu/RPh91TPKa99InQWlWq5Ht0jJBPOt21qz2UmRXRQqvi/XXelB+XLzW+NhhFXBJqcjr2jkVZRXzw8/kHjdNfhuml/fFcBF9TPaE4sUuX3JKqYq07jQbfFGu+5KjGUQjbwK8nfPDfwFwWabM9ck+EiJftpHjnD0da0mW9ZmlKWoIY0Gh1ufXMww2WLjB7sgjESQerYLpiTYDdHbQ/4LK3nsLbBz0jbPJeh91DvvDyOVxSjIWuZX92SdYTHH++KTn1DAdMlW1jebRMBhvQLWa9YBkXGZIsIjhxz5GGj7+gJm5mANQcgDt3+iEYE4tA7vXs4UuRj8e5dfmig4+AGb16KaumjcOYFOzlvfFJQ5vHfzAy9smGXVPvIH7olYwRxUb7sLv0yVQcVeuk+OMNBJ6Qu7I/9opXGdasNqBtkJyJH5Tp9jm3jkNZkH7l+XXJF9nRLyb5o01HTsCm7aftUMQD2kCsJPlkCsdOFG4muSBNhJxCKyR7M8mG3EWlvKes2QrW3Fds5qw2z0dZRGijvWRZB9VEvab+dsxC3kikaqMhtg+AXdfu5Xx1j0SMxbjgO/WMAdoUZKL4MEqJRU83vPt/tItFmEU/N3zyjEEbUOtmsfOPBtmQ72d/NQ/NElyxYGA/sEsUDoSvJPr0xcDc3O6he3FMxFjWKyRoIAUXRU2tqaCot0kE2JGppD/3ytBdVenlqjXJ01rW7qM/fZbdQVBCriD9pI0FT9CrYKx3igGd1LiiueUPRlmRa6f1qRYeCRrSafY4cI5E34Yv5+s1SkaJkC9l/jJNQdyDPrCm7UXEB10AqiT5tUtAThVsIKhyT4IZQitnenZaRd7GsX6lLJkKAIifqCf9N4rWHhYq4n1kWY2YFv0n+nFMEJ7NNzlg4TeMwc4QrmD65IxBTFDr4S/1ScGalGjn+yVLhUYNJ630OLeYht6V7mN4Zg4FGlF4Z71ySEQcw26hueOencdNJeQgv6CKBdkQ7CcuME5AyFSt4n3xDpUaVPpgerfFnIDPK2knKLRIVZ1VrWQ4shhB25KtM6oyTwEf0H1i+n2UjAFQUuojfaSIh8/QayX49hhD3BR4onw0G0SZkHijpnzR3ZoYRujj/PPfl9GULPR6sgzEiZKqY20zDAbcEO+79OjXwsddQKvmvfEfxtsFrWD5NJ/EWpNsNTkyGkccRrX4Ji2KS8fIle01uPQPx1iWaWP5pFmK3weuYzuwjAGOj/H49fUyzwHax72meuSKwJ+XLGE+4YxDXJYpJLulTEfFz/Du6Tjz2IUd0LwmfvOM1FtT6aN/4I4G3tdsIy10D93F3DekJm70jcBYhC5neqWNwNzVabL9t8xVHRZqIfxlhZyHjPko4+iyDMfdB+wmfXabKOiBurUvo56TUVGoMLtuUZ8EwRIvsLs0z0ZcVX4mf+MIEF7Q6CcspQsEm0Vo9qRvF9zJHlettj90HAXc1q/hf+BNRdnVuid9cA5SXpXrracthcNHjUA9ND10SwXWVGwhe/SKzRnS7GZ4NknEWdelKnSlmQpGnBdtIP8nzMWd121kvWfJQ19UrDN7sw/B3kik+Sfzdl3Qn5dpNDx3S9YMWKug/DCO0hqW6GYqcwtD1hz/vjr+JsqEXxCtZu+mDcfaAGSmurVMRA0QbmP4YI7Nhci1pOP6YI3AnNe89L6wyVMYAG8iuvNMAAtT6Ga99ZSMx44sOqT4843VmRQ8oz32ilBYB+qh/zKMR88RrOEurcTZxZIRvuW95I6FX5AttbmxCAVP1Wqjb7dPlxrQLuTmLQeN11lTuKb/cM8GzJLt4is1SkecgK8lvGNOgBnT/r7hqNDRAxyUKuGtsAqBjhfpczzyDgOdgi3mq3VPQYiVcH90LklJx4uGKWf5NdyK3Ndu5jvXcb7ex6nhPvHNBZvJNawmMqKLwp9EriV6JI0E3BKrYTrimIJcFDtnfreYgMZJpD24+vSLFh7WPCL+t12EHlVtJLojGgqfEyoyfzRenASOcXIyvrMPFJ+Vf+F98M9CCFPsJKiySwTeFnn1dLWV3oed6W6i/DXJBd8H7GZ+N8jFSFdo8Ls2zIIck2whrT2emRXU0WujvySNBU/U/iP9N9tQX1f4o73wihcZlvim9aVQn5ga0Lu2PDTMx5nS7PR6dckDX9Ap5rtjTQMZ0f6/4DwRAtKdUu7l7iSc1B9TqGJ4tU6AkFHsJDkyCAabEmUqav1ECIeIlu3hOTWNBF1ULiEod4oBihKvIi8xTAWbjPBsJ/FxDxCbF2xlevaPQQ9DLaI685iCnFApdzt1DYfBXPD/+v90iwfPhaxkfaYIhlpAa2a58QkG2ANqIz5zik2BzjSxJ3zzTQXNkOrnerPf04tA57G4ckyGC1IoZT2mlV8HTK36pnn3j0EdR+mkPORPA5yS+aF59snTW9dupLp9kd4EgRatJHsnnYFcUaxmrHfLgx6RK2M55QlHXoVoJ+TvRBjaypXrZf5mHJTMGy+lKzHLgp0AquW9cQuGjVDqPPTtl4IBn5G+IX+2TMXOHujn6HtKgtgCL2V45w6AWtW2rOTvyslCGcYpZ7/nyERYkLsiO+fMgptU/rPsIsBCn920P+aycMvFn1X9pP+3HgefkClwf6GMA1uW7+IqdcjGR1/kPbq7pssF2YWv5H+wXYGfki1mqbNJl59WfLLyI54exw00oi4+tYxHXhRs5e6jHM/aEaxxuvcclRvSb3V7NVCMxEk5KOPossmF35boda25SQIch+gi/rTdAl1TfWM9aITYxZdCrWNuNs4UFtXu5P8ziQTPxf70KaabTV9FbGbn7cQbmF5G62WssI4GjJ+pJjowDhfZ0ys3vrCfAZ7Aq7+lvB6CwR/Q6HettExFjhfv8zjxCsRZ02w1OycPhpvW9izk7YoJh5mGJqT5Ms7HTZ9uYzjnzYDYVr0gurMJ0LY9Yq8wJScexZwU6LQ6NMrVn9DtcH3wzAbMhSvmerUNwkTc8fypOLaJlhmWbybstAzAyxIr9/hzSQaNFm0iOGCM2JTJ9aXyujDPhc4EIya/ZY5DWUBvorwzT8QdBy9mu7eFmYDd7CimvaYJh51H7ad5t44QXZetcLs3yYGMgmBiv/2QXUHS1ivwu/TJVBsRrGa/YwuDz9Jt5q+wCweZVDijZ62Xjd3Yl7iivPYN1EycLef64EjEHJK6I713TkbZgKz+NOkXwFKc0O0nriQCABxQrTM5c4oCCJctpX5nChVdl/a9oC/KyQeIluzmvyfIQx5Qb/B9dcjQnhRp5myiQEKfziT95iEyzUGOEG/hL/bNlZlRKTB/cchAz5GopPklSMOVjXZ4eGq1KD4i1W8kPHTdhBiReGe9cloM2Ze/KXgzzg2BDjYxJnzx3gFeUWzlrjaOAdkAb2D8cE6ES1UrIeumlR2EzaxuZ6iyzoTMFah2OLZKUF2V6mO7Z47CzxGoJC6tVx9Gk1er4f9kjceexK2mfPDJRg/TqObvtU+F2xR4pKToR43UGJe4ozzzjlfe0v2kKzVIAdvDOiy8cwqDDVWsvPTs1sLCXACuZ753jpcOH/xhODXOkZmTb2Y7M4sESJb2LOZuTAvCWdLptb50XIMfli/we7RI04oX7qJvOB1EW4/3/zX0MIyDHMSopj+xngfZQypjvPCMUhrROPcxtsnWhs8wvKk/tMrFnUY8Kv63SQULEiy3+eCJh95SPyG+4IqdxQ1l93K9MR4Bn5V/5H0wzOOgbisxuDHMR8tSKGU9ppYfBI4oLPb48s5E3Qfv522xSNBbVCpiajfIEM8YKHC86UTfhhQCrrC/ts4FHZcv9ix/y4MekStjOeUPhRmQK6e1qRRe28qVKydstM+CXdUuYHpgSAMJkSpjLTML0lhSr+2nbVPEEp/R6uZuJIiXjpVvY300joVIBKFj6/fJRR3SdPalPV+aBAvCOPUvJ00EXhVpY/m9iJAMhyS3L6FdwdiJt/xmcXeMg12EOzSy9o9VndeoIz6hioBehSikuyVLhMYNpDx6/ibNhB7RKSGv8w+A2lE4YbjwzoNOg2InvqCKncDNcWXyujLPBc2UqbS6981CSFCvojsxypUZVWtkKLfV3AYd6u+k+fKsPaJTPza6503Q2JTp5f72x0JPhP3ibfmATJbBkyyjPzbOBdWVvrMs+pzQzMEp5Du2CwSaEGrlZjxCjVNfhu2jeDYI19mULmC6YE1CGNMvIe53jURNU+z+IakUhdKckysnbbRfwBtWrTCoegrRmNErZutzygMcRrC+5GjZDkUb12wmfTGchB3QuyV7p8hDShfuom8xToNcXqT55/NyTNCcUH2h/fTLFZcXrLB09MvCj5crJip0S0UE32S6qjxmSEUc0OjmtvcdEsuSuzPtYBkXHFVrIX0zDtiGj/ZxtC59jAXNlOznfvdcQVyAbGJ9og/VGtdvJn2lBZaBHetudv20DdWf1G+gbbeIgQhVqjC/NYxTX5cvI7+v113V1BCupa42yVQa1e0mvjCJkFmSbfI7dsgGX1dq5SR/RJqKHEZoZTzwyMaW1z0y67KbE8yAOTc8sQyDXxMvd+X8g1GLCgA9NDzyC8eeViwmOjOMUQ4Cp/U7tMkGGtOwvaV9zAiGnYYsZf+nz0WekjslvPWMgcoV7rN6MEwQnc3wfeeyooyEThT9of2xjYTYl/vwcvOKxs+WayX7MZiEwJz0bfn5dU2Cn1a/t3vlC1Tb02givXHARo2F/6CuJJvNF9y0pya98M2E2JZsJy6jHMldQGvlO3FNwdoT+mB7ZpUdlA0pbie5M0+VnFRttjl0DUSIVGpluDXOgo8SLeN76ITZx9FXvuV+cF2B21dtpG/jAgVP1GtnfLQbRpgQeKTmPNEf2EqXbCZ/9N8X2ZXud+u3G0EJEGkn+HeOSBxAOC0mP0HUkg3AL6b+NQ2HH9/tc67gxlVIAT8kfXMJRRsW8L6n7lmcFlLTPKR+ck3CzZQ7IXgyyNOKF+6ibzAIUJ2M8fj18zPKUJ7Wrmf7Nd4AXlFrYS/1SoNPl2+3PrBKxYac8T/4fjeYgx9FrSQstEiXy5c7YSkwSQfYV65oPGAYDQYfYfTyLeAPQpmXL6c+cI4A28D5cTL3H4dfhy/kPDDFmMCMqejiOeYMxR/SqbY95E4AHlW6MD1ki9Pf0W0l+mzenRVHgiwz6iKdFw9V6CG/c0vAGtPrYa8jm8xbEewg5K2R/WEk0jikPPScB4ySrmT5c9hEGgCoYq6jyE0aA=="
};
