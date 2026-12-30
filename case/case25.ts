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
