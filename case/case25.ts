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
          "detail": "One letter, typed at nine. “We cannot recommend.” He would not let me post it"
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
        "colleague": "noor",
        "skin": 3,
        "hair": "bun",
        "tone": "black",
        "top": "cardigan",
        "colour": "mustard"
      },
      "slotCost": 1,
      "bio": "Runs the firm. Has never said so. Knows where everything is, and which of it she has been asked not to mention.",
      "openingLine": "I have put you down for half an hour and two biscuits. You may go over on the biscuits.",
      "defaultPinReaction": "I filed that. I did not have an opinion at the time, and I am too busy for one now.",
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
          "prompt": "What is it that you can’t tell me?",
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
        "colleague": "wilbur",
        "skin": 5,
        "hair": "short",
        "tone": "black",
        "top": "jumper",
        "colour": "blue",
        "specs": "square"
      },
      "slotCost": 1,
      "bio": "Came for three interviews and did not get it. Came for a fourth. Will tell you about the letter in the hall whether or not you ask.",
      "openingLine": "Is this a proper one? With the notebook? I will sit up, then.",
      "defaultPinReaction": "I have been looking at that for a while now, in case it was going to do something.",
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
        "colleague": "selwyn",
        "skin": 1,
        "hair": "fringe",
        "tone": "white",
        "top": "waistcoat",
        "colour": "black",
        "specs": "half",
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
          "prompt": "What will you do when Mrs Lumb stops?",
          "response": "I have not asked anybody to follow her. I should have to ask her first when she means to stop. I find that I can ask a client anything at all, and I cannot ask her that.",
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
      "role": "On the committee",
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
      "defaultPinReaction": "I’ve read it, love. I’ve nothing to put.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-14",
          "doc-16"
        ],
        "reaction": "That’s my writing. I was taught it with a ruler."
      },
      "questions": [
        {
          "id": "i04-q1",
          "prompt": "Whose are the other chairs?",
          "response": "That’s Ron’s, and that’s Sheila’s. Those two were the Pargeters, they liked to sit together. There’s only been me in here since Sheila went. I’ve not moved them. You get used to where people were.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Mrs Lumb · Answer 1"
        },
        {
          "id": "i04-q2",
          "prompt": "What happened on that Friday?",
          "response": "I went round by Canal Road in my dinner hour and looked in at the window. First week of December, and nobody packing. It took me till the end of my shift to make my mind up. Then I rang him from the canteen. Four minutes past five, I was stood under the clock. I’m not somebody who rings people.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Mrs Lumb · Answer 2"
        },
        {
          "id": "i04-q3",
          "prompt": "If you had seen that, why did you pay?",
          "response": "Because that came on the Saturday. I’d looked through that window with my own eyes, and there was nobody in there. And then there’s this, with a gold seal on it and Friday’s date, and it says approved. I thought, well. They’ve read it all. I’ve only looked through a window.",
          "responsePinId": "i04-p03",
          "responseContextLabel": "Mrs Lumb · Answer 3"
        },
        {
          "id": "i04-q4",
          "prompt": "Why do you bring your own biscuits?",
          "response": "He’d put a plate out, the first time we came up. The good ones. We’d two hundred and eleven families with nothing in, and the five of us sat and looked at that plate, and nobody could. So I brought a tin the week after. It was never meant as a remark.",
          "responsePinId": "i04-p04",
          "responseContextLabel": "Mrs Lumb · Answer 4"
        },
        {
          "id": "i04-q5",
          "prompt": "What if you think a report is wrong?",
          "response": "I put so, in pencil. Then the lad comes for the post, and off it goes. I’ve always thought that was a funny way round to do it. But we shook hands on it.",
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
          "reaction": "Elsie Rook. Never missed a week, and she’d three little ones. They had flitted by the spring. Any town I go to on the coach, I have a look for her in the book. You’re a long time telling somebody you’re sorry.",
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
          "reaction": "He brought that round himself, first thing. He stood on my step in the wet and he would not come in, so I read it there. I said, it’s a very good letter, Mr Mint. And it was. I gave it him back. I thought he might need it more than me.",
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
          "reaction": "That’s my taxi. I’ve told him I can get the bus. He says it’s in the budget. I’ve read the budget.",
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
          "reaction": "I’ve read that. It’s very nicely printed.",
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
          "reaction": "I’ve liked yours. You press hard when you’re sure. I turn it over and read the back with my thumb.",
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
          "reaction": "They sent me it in the end. I’d only asked. A month it had been on that wall in a plastic wallet, and nobody could tell me what it said.",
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
      "text": "By the end of September every chair in the back room has a client in it who has had a report from us. Mrs Lumb chooses the first two, and shows them how it is done."
    },
    {
      "id": "k-02",
      "text": "Every paper that the firm signed about Merrydew hangs in the hall, side by side, with the dates showing. The leaflet is printed again before any new client gets one."
    },
    {
      "id": "k-03",
      "text": "If anybody rings before the post has gone, the report comes off the table. It does not go back until one of us has been out to look."
    },
    {
      "id": "k-04",
      "text": "The clock in the hall is put right by a clockmaker, and sealed so that nobody can touch it."
    },
    {
      "id": "k-05",
      "text": "The committee can stop the post. If there is a question in pencil on the last page, nothing leaves until somebody has answered it."
    },
    {
      "id": "k-06",
      "text": "The firm takes all reasonable care that its history is accurate."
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
  "encodedSolution": "dd1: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"
};
