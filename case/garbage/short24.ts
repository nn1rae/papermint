import type { CaseDefinition } from '../src/engine/types';

export const SHORT_24: CaseDefinition = {
  "isShort": true,
  "initialDocumentIds": [
    "doc-01",
    "doc-02",
    "doc-03"
  ],
  "schedule": {
    "days": [
      "FRIDAY"
    ],
    "slotsPerDay": 2,
    "slotLabels": [
      "MORNING",
      "AFTERNOON"
    ]
  },
  "id": "oatshaw-cofferwick-2028",
  "title": "A Boiler Loan for Mr Marmot",
  "clientOrganisation": "Oatshaw & District Credit Union",
  "clientSector": "Member-owned community credit union, 1,480 local savers and borrowers",
  "supplierName": "Cofferwick Software Ltd",
  "proposedService": "Cofferwick Mutual, a member savings and loan-assessment portal",
  "dataHeldSummary": "1,480 local credit union members: household income statements, arrears and vulnerability markers, bank sort codes and declined-loan applications",
  "contractValueSummary": "£3,400 a year for 36 months",
  "decisionDeadlineSummary": "Friday 8 December 2028, 17:00",
  "briefLeadText": "One thousand four hundred and eighty market traders, pensioners and young families save with Oatshaw & District Credit Union so they never have to turn to doorstep or high-cost guarantor lenders when a boiler packs up. Cofferwick Software Ltd ran our November portal trial at £3,400 a year on a 36-month term—£1,100 cheaper than UK credit-union co-op vendor Pennymere Mutual Systems Ltd, who can migrate us cleanly in January with no lock-in while our present ledger still runs fine. Before our board meets at five, three things caught my eye: our trial ledger contains an odd account for a Mr B. Marmot with £9,999 saved and a declined boiler loan, Tuesday night saw a 1,480-row bulk export, and Cofferwick’s servers sit on a Slough IP range miles from their Worcester office—plus their Companies House paperwork just landed in my tray. Shall I sign with Cofferwick?",
  "managerName": "Gladys Bickerdyke",
  "managerRole": "Credit Union Manager",
  "places": [
    {
      "id": "place-01",
      "name": "Oatshaw Branch",
      "kindLabel": "CREDIT UNION · 1,480 MEMBERS",
      "city": "Oatshaw",
      "summary": "A warm high-street counter beside the fishmonger’s, two passbook printers, a biscuit tin for school-uniform savers and a board that remembers every borrower’s name.",
      "tileAccent": "amber"
    },
    {
      "id": "place-02",
      "name": "Cofferwick",
      "kindLabel": "SUPPLIER · MUTUAL SOFTWARE",
      "city": "Worcester",
      "summary": "Four genial programmers in Foregate Mews with neat security certificates, clean demo screens and a brisk commercial schedule.",
      "tileAccent": "coral"
    }
  ],
  "documents": [
    {
      "kind": "questionnaire",
      "id": "doc-01",
      "code": "SAQ-01",
      "title": "Supplier Due-Diligence Questionnaire",
      "subtitle": "Ownership, data handling, hosting and sandbox hygiene",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "27 November 2028",
      "author": "Neville Chapple",
      "respondentOrg": "Cofferwick Software Ltd",
      "attestationPin": {
        "pinId": "d01-att",
        "contextLabel": "SAQ-01 · Attestation",
        "text": "Signed by Neville Chapple, Managing Director, Cofferwick Software Ltd (Companies House No. 12749108), 27 November 2028. I confirm that the answers below are complete and accurate."
      },
      "rows": [
        {
          "rowId": "row-1",
          "refCode": "Q-01",
          "domain": "Ownership & Control",
          "questionPin": {
            "pinId": "d01-r1-q",
            "contextLabel": "SAQ-01 · Q-01 Question",
            "text": "Disclose your full ownership, voting control, parent entities and any affiliation with commercial consumer lenders."
          },
          "answerPin": {
            "pinId": "d01-r1-a",
            "contextLabel": "SAQ-01 · Q-01 Answer",
            "text": "100% of Cofferwick Software Ltd’s ordinary shares are held equally by our four UK founding employees in Worcester."
          },
          "commentaryPin": {
            "pinId": "d01-r1-c",
            "contextLabel": "SAQ-01 · Q-01 Commentary",
            "text": "No parent company, no overseas shareholder and no high-cost lender holds voting control or board authority over Cofferwick."
          }
        },
        {
          "rowId": "row-2",
          "refCode": "Q-02",
          "domain": "Member Data & Referrals",
          "questionPin": {
            "pinId": "d01-r2-q",
            "contextLabel": "SAQ-01 · Q-02 Question",
            "text": "Are credit union member records or loan applications ever shared with external lenders or credit brokers?"
          },
          "answerPin": {
            "pinId": "d01-r2-a",
            "contextLabel": "SAQ-01 · Q-02 Answer",
            "text": "Active savings balances and approved loan files are never sold or shared with third-party lenders."
          },
          "commentaryPin": {
            "pinId": "d01-r2-c",
            "contextLabel": "SAQ-01 · Q-02 Commentary",
            "text": "Standard credit-signposting feeds and aggregate diagnostics are governed solely by Schedule 4 of our standard software licence."
          }
        },
        {
          "rowId": "row-3",
          "refCode": "Q-03",
          "domain": "UK Hosting & Security",
          "questionPin": {
            "pinId": "d01-r3-q",
            "contextLabel": "SAQ-01 · Q-03 Question",
            "text": "Where are member databases hosted, and what independent security certification covers the environment?"
          },
          "answerPin": {
            "pinId": "d01-r3-a",
            "contextLabel": "SAQ-01 · Q-03 Answer",
            "text": "Hosted exclusively in the UK at Thamesgate Vaults Ltd (Slough, IP block 192.0.2.0/26) under current UK Cyber Essentials Plus."
          },
          "commentaryPin": {
            "pinId": "d01-r3-c",
            "contextLabel": "SAQ-01 · Q-03 Commentary",
            "text": "All staff logins enforce hardware MFA, encryption runs at rest and in transit, and daily immutable backups are tested monthly."
          }
        },
        {
          "rowId": "row-4",
          "refCode": "Q-04",
          "domain": "Migration Sandbox",
          "questionPin": {
            "pinId": "d01-r4-q",
            "contextLabel": "SAQ-01 · Q-04 Question",
            "text": "How are synthetic migration test records separated from live credit union accounts before cutover?"
          },
          "answerPin": {
            "pinId": "d01-r4-a",
            "contextLabel": "SAQ-01 · Q-04 Answer",
            "text": "Every synthetic trial record carries a UAT-SEED tag and is purged automatically 24 hours before live member balances cut over."
          },
          "commentaryPin": {
            "pinId": "d01-r4-c",
            "contextLabel": "SAQ-01 · Q-04 Commentary",
            "text": "No synthetic test account can trigger real BACS payments or regulatory filings."
          }
        }
      ]
    },
    {
      "kind": "orgchart",
      "id": "doc-02",
      "code": "ORG-02",
      "title": "Statutory Ownership & Board Register Extract",
      "subtitle": "Companies House Forms SH01 & PSC02 · Cofferwick Software Ltd",
      "categoryLabel": "ORG CHART",
      "date": "18 October 2028",
      "author": "Companies House Registry Extract",
      "entityHeaderPin": {
        "pinId": "d02-hdr",
        "contextLabel": "ORG-02 · Registered Entity",
        "text": "Cofferwick Software Ltd (Companies House No. 12749108), 12 Foregate Mews, Worcester — Statutory Shareholding & Relevant Legal Entity (SH01 & PSC02) Filing dated 18 October 2028."
      },
      "nodes": [
        {
          "id": "n1",
          "pinId": "d02-n1",
          "contextLabel": "ORG-02 · Ultimate Controlling Shareholder",
          "roleTitle": "Ultimate Controlling Shareholder (RLE)",
          "holderName": "Brugmark Consumer Finance S.A.",
          "department": "Luxembourg Stock Exchange listed (RCS B-219488)",
          "meta": "4,000 Class B Voting Preference Shares (80% of votes); high-cost guarantor & doorstep lending group; appoints 3 of 5 directors",
          "tier": 0
        },
        {
          "id": "n2",
          "pinId": "d02-n2",
          "contextLabel": "ORG-02 · Non-Executive Chair",
          "roleTitle": "Non-Executive Chair (Class B Nominee)",
          "holderName": "Lodewijk Steenhuis",
          "department": "Board of Directors (3 of 5 seats held by Brugmark)",
          "meta": "Appointed 18 October 2028 alongside fixed debenture over Cofferwick IP and licence revenue",
          "parentId": "n1",
          "tier": 1
        },
        {
          "id": "n3",
          "pinId": "d02-n3",
          "contextLabel": "ORG-02 · Managing Director",
          "roleTitle": "Managing Director",
          "holderName": "Neville Chapple",
          "department": "Executive · Worcester",
          "meta": "250 Class A Ordinary Shares (5% of total votes)",
          "parentId": "n1",
          "tier": 1
        },
        {
          "id": "n4",
          "pinId": "d02-n4",
          "contextLabel": "ORG-02 · Head of Engineering",
          "roleTitle": "Head of Engineering",
          "holderName": "Tessa Burling",
          "department": "Engineering · Worcester",
          "meta": "250 Class A Ordinary Shares (5% of total votes)",
          "parentId": "n3",
          "tier": 2
        },
        {
          "id": "n5",
          "pinId": "d02-n5",
          "contextLabel": "ORG-02 · Lead Developer",
          "roleTitle": "Lead Developer",
          "holderName": "Dafydd Trewhella",
          "department": "Engineering · Worcester",
          "meta": "250 Class A Ordinary Shares (5% of total votes)",
          "parentId": "n3",
          "tier": 2
        },
        {
          "id": "n6",
          "pinId": "d02-n6",
          "contextLabel": "ORG-02 · Operations Lead",
          "roleTitle": "Operations & Support Lead",
          "holderName": "Vasanthi Murugan",
          "department": "Operations · Worcester",
          "meta": "250 Class A Ordinary Shares (5% of total votes)",
          "parentId": "n3",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d02-f1",
          "contextLabel": "ORG-02 · Footnote 1 (Voting Split)",
          "text": "Total voting shares in issue since 18 October 2028: 5,000 shares (1,000 Class A Ordinary held by Worcester staff = 20% of voting rights; 4,000 Class B Voting Preference held by Brugmark Consumer Finance S.A. = 80% of voting rights)."
        },
        {
          "pinId": "d02-f2",
          "contextLabel": "ORG-02 · Footnote 2 (Articles Clause 9.4)",
          "text": "Amended Articles of Association Clause 9.4 (filed 18 October 2028): No customer contract may waive, restrict or amend Schedule 4 data-referral rights without the prior written consent of the Class B majority holder."
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-03",
      "code": "CERT-03",
      "title": "UK Cyber Essentials Plus & Colocation Attestation",
      "subtitle": "Independent technical assessment of Cofferwick Mutual UK hosting",
      "categoryLabel": "CERTIFICATE",
      "date": "20 November 2028",
      "author": "Wyeward Cyber Assessment Ltd",
      "issuerName": "Wyeward Cyber Assessment Ltd",
      "standardTitle": "NCSC Cyber Essentials Plus — Audited Technical Verification",
      "certificateNumberPin": {
        "pinId": "d03-cert",
        "contextLabel": "CERT-03 · Certificate Number",
        "text": "Certificate CE-2028-88412 · Passed with zero unpatched critical vulnerabilities."
      },
      "registeredEntityPin": {
        "pinId": "d03-ent",
        "contextLabel": "CERT-03 · Assessed Entity",
        "text": "Cofferwick Software Ltd (Companies House No. 12749108), 12 Foregate Mews, Worcester."
      },
      "scopeStatementPin": {
        "pinId": "d03-scope",
        "contextLabel": "CERT-03 · Audited Technical Scope",
        "text": "Cofferwick Mutual web application, API tier, hardware MFA enforcement, TLS 1.3 transport encryption, AES-256 database encryption and monthly tested immutable backups."
      },
      "coveredLocationsPin": {
        "pinId": "d03-loc",
        "contextLabel": "CERT-03 · Covered UK Sites",
        "text": "12 Foregate Mews, Worcester (engineering office) and Thamesgate Vaults Ltd, Slough (UK Tier-3 colocation facility, IP block 192.0.2.0/26)."
      },
      "validityDatesPin": {
        "pinId": "d03-valid",
        "contextLabel": "CERT-03 · Validity Period",
        "text": "Issued 20 November 2028 · Valid through 20 November 2029."
      },
      "accreditationNotePin": {
        "pinId": "d03-acc",
        "contextLabel": "CERT-03 · Assessor Note",
        "text": "Wyeward Cyber Assessment Ltd (IASME Certification Body No. 7304). Technical security controls verified on site; commercial data-sharing clauses and corporate ownership fall outside Cyber Essentials scope."
      },
      "signatory": "Gareth Owen-Pryce, Principal Assessor, Wyeward Cyber Assessment Ltd"
    },
    {
      "kind": "policy",
      "id": "doc-04",
      "code": "POL-04",
      "title": "Cofferwick Standard Data & Referral Terms (Schedule 4)",
      "subtitle": "Standard terms incorporated into the 36-month Cofferwick Mutual agreement",
      "categoryLabel": "TERMS",
      "date": "1 November 2028",
      "author": "Neville Chapple",
      "docControl": {
        "versionPin": {
          "pinId": "d04-dc1",
          "contextLabel": "POL-04 · Revision",
          "text": "Schedule 4 · Revision 3.1 (effective 1 November 2028)"
        },
        "ownerPin": {
          "pinId": "d04-dc2",
          "contextLabel": "POL-04 · Owner",
          "text": "Neville Chapple, Managing Director, Cofferwick Software Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d04-dc3",
          "contextLabel": "POL-04 · Term",
          "text": "Applies throughout the 36-month Master Services Agreement"
        },
        "classificationPin": {
          "pinId": "d04-dc4",
          "contextLabel": "POL-04 · Governance",
          "text": "Binding standard schedule; amendments subject to Articles Clause 9.4"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "UK hosting and technical controls",
          "clauses": [
            {
              "pinId": "d04-s11",
              "contextLabel": "POL-04 · Clause 1.1",
              "text": "1.1 Primary client credit-union tenants are hosted in the UK at Thamesgate Vaults Ltd (Slough, IP block 192.0.2.0/26) with daily encrypted immutable backups."
            },
            {
              "pinId": "d04-s12",
              "contextLabel": "POL-04 · Clause 1.2",
              "text": "1.2 Regulatory exports such as FCA quarterly returns are restricted to named client Treasurer accounts protected by hardware MFA."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Migration rehearsal and UAT sandbox",
          "clauses": [
            {
              "pinId": "d04-s21",
              "contextLabel": "POL-04 · Clause 2.1",
              "text": "2.1 Synthetic migration records tagged UAT-SEED (used during trial dry-runs) cannot initiate BACS transfers and are purged automatically 24 hours before live cutover."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Audit logging and backup retention",
          "clauses": [
            {
              "pinId": "d04-s31",
              "contextLabel": "POL-04 · Clause 3.1",
              "text": "3.1 Immutable administrative audit logs and encrypted daily snapshots at Thamesgate Vaults are retained for 90 days and verified by monthly restore drills."
            }
          ]
        },
        {
          "number": "4.",
          "heading": "Declined-application signposting and Parent Group affiliates",
          "clauses": [
            {
              "pinId": "d04-s41",
              "contextLabel": "POL-04 · Clause 4.1",
              "text": "4.1 Active member savings balances and approved loan agreements remain segregated within the client credit union’s UK tenant."
            },
            {
              "pinId": "d04-s42",
              "contextLabel": "POL-04 · Clause 4.2",
              "text": "4.2 Whenever a member’s loan application is recorded as DECLINED, the platform queues the applicant’s name, email, mobile number, postcode prefix, household income band and stated loan purpose in the signposting feed."
            },
            {
              "pinId": "d04-s43",
              "contextLabel": "POL-04 · Clause 4.3",
              "text": "4.3 Client grants Cofferwick and its Parent Group credit affiliates an irrevocable, royalty-free licence to receive the Clause 4.2 declined-applicant feed and contact those applicants regarding alternative consumer credit (including guarantor and high-cost instalment loans) for the 36-month term."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d04-v01",
          "contextLabel": "POL-04 · Revision Note",
          "text": "Rev. 3.1 (1 November 2028): Added Clauses 4.2 and 4.3 pursuant to the 18 October 2028 Class B board resolution; non-waivable without written Class B shareholder consent."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-05",
      "code": "EML-05",
      "title": "Cutover & Board Correspondence",
      "subtitle": "Treasurer dry-run confirmation and forwarded board chaser",
      "categoryLabel": "EMAIL",
      "date": "6 December 2028",
      "author": "Phyllis Troughton",
      "messages": [
        {
          "messageId": "m01",
          "from": "Phyllis Troughton <treasurer@oatshaw-cu.example>",
          "to": "Gladys Bickerdyke <manager@oatshaw-cu.example>",
          "sentAt": "Wednesday 6 December 2028, 08:40",
          "subject": "Tuesday’s 1,480-row export and Mr B. Marmot",
          "headerPin": {
            "pinId": "d05-m01-h",
            "contextLabel": "EML-05 · Message 1 Header",
            "text": "From Phyllis Troughton to Gladys Bickerdyke, 6 December 2028 08:40 — Tuesday’s 1,480-row export and Mr B. Marmot."
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m01-p01",
              "contextLabel": "EML-05 · FCA Dry-Run Confirmed",
              "text": "Gladys, do not panic about Tuesday night at 22:10—that 1,480-row export was me running our FCA quarterly return dry-run from my Treasurer login to check the totals."
            },
            {
              "pinId": "d05-m01-p02",
              "contextLabel": "EML-05 · Mr B. Marmot Explained",
              "text": "And Account 000014 (Mr B. Marmot, £9,999 savings and a declined boiler loan) is my own synthetic UAT-SEED-14 test record from November’s rehearsal. It purges automatically before go-live. On a different note, Neville accidentally hit Forward instead of sending a fresh email with the cutover pack at 08:02, leaving the two messages below attached at the bottom."
            }
          ]
        },
        {
          "messageId": "m02",
          "from": "Lodewijk Steenhuis <l.steenhuis@brugmark-finance.example>",
          "to": "Neville Chapple <n.chapple@cofferwick.example>",
          "cc": "sales-ops@brugmark-finance.example",
          "sentAt": "Tuesday 5 December 2028, 16:15",
          "subject": "Oatshaw Credit Union — Schedule 4.3 feed activation",
          "headerPin": {
            "pinId": "d05-m02-h",
            "contextLabel": "EML-05 · Message 2 Header",
            "text": "From Lodewijk Steenhuis (Chair, Brugmark Consumer Finance S.A.) to Neville Chapple, 5 December 2028 16:15."
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m02-p01",
              "contextLabel": "EML-05 · Luxembourg Feed Demand",
              "text": "Neville, our UK guarantor-loan desk needs the go-live date for Oatshaw’s 1,480-member tenant so we can map their Clause 4.2 declined-applicant queue into our winter campaign."
            },
            {
              "pinId": "d05-m02-p02",
              "contextLabel": "EML-05 · No Waiver Under Clause 9.4",
              "text": "For the avoidance of doubt, the Class B board will not approve any Clause 9.4 waiver removing Schedule 4.3—the declined-applicant referral stream is the sole basis on which Brugmark subsidises your £3,400 mutual pricing."
            }
          ]
        },
        {
          "messageId": "m03",
          "from": "Neville Chapple <n.chapple@cofferwick.example>",
          "to": "Lodewijk Steenhuis <l.steenhuis@brugmark-finance.example>",
          "sentAt": "Wednesday 6 December 2028, 07:55",
          "subject": "Re: Oatshaw Credit Union — Schedule 4.3 feed activation",
          "headerPin": {
            "pinId": "d05-m03-h",
            "contextLabel": "EML-05 · Message 3 Header",
            "text": "From Neville Chapple to Lodewijk Steenhuis, 6 December 2028 07:55."
          },
          "bodyParagraphs": [
            {
              "pinId": "d05-m03-p01",
              "contextLabel": "EML-05 · Neville’s Reply",
              "text": "Understood, Lodewijk—Oatshaw’s board votes on Friday afternoon. Please hold off contacting them from Luxembourg until their 36-month agreement is countersigned."
            },
            {
              "pinId": "d05-m03-p02",
              "contextLabel": "EML-05 · Schedule 4.3 Baked In",
              "text": "Schedule 4 Rev. 3.1 is already attached to the standard contract PDF and their manager seems focused on the Slough IP and a test record."
            }
          ]
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-04",
      "title": "Cofferwick Standard Data & Referral Terms (Schedule 4)",
      "providerName": "Cofferwick Software Ltd",
      "description": "Full text of Schedule 4 (Rev. 3.1) governing UK hosting, UAT sandbox purging and credit-signposting feeds.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-05",
      "title": "Cutover & Board Correspondence",
      "providerName": "Oatshaw & District Credit Union",
      "description": "Treasurer’s note on Tuesday’s 1,480-row export and Account 000014, plus forwarded messages from the trial cutover pack.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "slotCost": 1,
      "name": "Neville Chapple",
      "role": "Managing Director",
      "organisation": "Cofferwick Software Ltd",
      "location": "By telephone from Worcester",
      "look": {
        "skin": 2,
        "hair": "side",
        "tone": "grey",
        "top": "cardigan",
        "colour": "brown",
        "specs": "half",
        "lines": true
      },
      "bio": "Co-founded Cofferwick in Worcester eleven years ago with three colleagues. Speaks warmly of community thrift and keeps his mug within reach of his keyboard.",
      "openingLine": "Good morning! Always a pleasure to help a community credit union—our Worcester team built Cofferwick Mutual for branches just like Oatshaw.",
      "defaultPinReaction": "I have nothing further to add to that item.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-01",
          "doc-04",
          "d05-m03-h",
          "d05-m03-p01",
          "d05-m03-p02"
        ],
        "reaction": "I wrote that myself. Ask me a direct question if you want anything clarified, though I have nothing else to add on that line."
      },
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Is Cofferwick Software Ltd still an independent UK employee-owned company with no overseas parent or commercial lender holding voting control?",
          "response": "Every single one of our ordinary shares sits with the four of us here in Foregate Mews—me, Tessa, Dafydd and Vasanthi. Same Worcester office, same developers building credit-union software.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Neville Chapple on Ownership"
        },
        {
          "id": "p01-q02",
          "prompt": "If Oatshaw’s board asks you to delete Schedule 4.3 and guarantee declined loan applicants are never passed to a high-cost lender, can you sign that waiver?",
          "response": "I have to be honest with you: no, I cannot. Under Clause 9.4 of our October Articles, Brugmark Consumer Finance S.A. holds 80% of our voting shares and three of five board seats, and they will not waive Schedule 4.3. If Oatshaw signs our contract, declined loan applicants go into Brugmark’s signposting feed—and I do not have the board votes to stop it.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Neville Chapple on Waiving Schedule 4.3"
        },
        {
          "id": "p01-q03",
          "prompt": "What are the Slough IP block 192.0.2.0/26, Tuesday’s 1,480-row export and Mr B. Marmot’s £9,999 boiler-loan account?",
          "response": "Slough 192.0.2.0/26 is Thamesgate Vaults, our UK Tier-3 data centre covered by our Cyber Essentials Plus certificate—much safer than running servers under a desk in Worcester. Tuesday’s 1,480 rows were your own Treasurer’s FCA return dry-run, and Mr Marmot is her UAT-SEED-14 test account, which auto-purges before go-live.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Neville Chapple on Slough, the Dry-Run and Mr Marmot"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d01-r1-a",
            "d01-r1-c",
            "d01-r2-a",
            "d01-r2-c",
            "d02-hdr",
            "d02-n1",
            "d02-n2",
            "d02-n3",
            "d02-n4",
            "d02-n5",
            "d02-n6",
            "d02-f1",
            "d02-f2",
            "d04-dc4",
            "d04-s42",
            "d04-s43",
            "d04-v01",
            "d05-m02-p01",
            "d05-m02-p02",
            "d05-m03-p01",
            "d05-m03-p02"
          ],
          "reaction": "You pulled the October Companies House filing, didn’t you. Look—we ran short of cash in September and Brugmark bailed us out in exchange for 4,000 Class B preference shares, three board seats and Schedule 4.3. That is why we can charge £3,400 instead of £4,500—they want the declined credit-union applicants for their guarantor-loan desk, and Clause 9.4 ties my hands completely.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Neville Chapple shown the Class B Filing and Schedule 4.3",
          "early": {
            "questionId": "p01-q01",
            "reaction": "Corporate restructurings and preference-share schedules always look heavy on paper—our four Worcester founders still hold 100% of the ordinary shares and write every line of code.",
            "reactionPinId": "p01-r01-early",
            "reactionContextLabel": "INT · Neville Chapple on First Seeing the Shareholding Record"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d01-r4-a",
            "d04-s12",
            "d04-s21",
            "d05-m01-p01",
            "d05-m01-p02"
          ],
          "reaction": "Phyllis does love her Mr Marmot test record—UAT-SEED-14 vanishes automatically twenty-four hours before cutover, and her Tuesday export was just the FCA quarterly dry-run.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Neville Chapple shown the Dry-Run and Mr Marmot"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d01-r3-a",
            "d03-cert",
            "d03-loc",
            "d03-scope",
            "d03-acc",
            "d04-s11",
            "d04-s31"
          ],
          "reaction": "Our technical side really is spotless—Wyeward passed Thamesgate Vaults in Slough with zero critical findings last month. Tessa and Dafydd take genuine pride in that.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Neville Chapple shown the Cyber Essentials Plus Certificate"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "The supplier says that member databases stay in a UK Cyber Essentials Plus certified data centre in Slough."
      },
      {
        "id": "c-02",
        "text": "The supplier says that daily encrypted backups at Thamesgate Vaults are immutable and tested monthly under Cyber Essentials Plus."
      },
      {
        "id": "c-03",
        "text": "The supplier says that Cofferwick is UK employee-owned with no overseas parent company or high-cost lender holding voting control."
      },
      {
        "id": "c-04",
        "text": "The supplier says that synthetic trial records purge automatically before live cutover and FCA exports require Treasurer credentials."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Production servers are hosted outside the UK without a valid Cyber Essentials Plus certificate."
      },
      {
        "id": "e-02",
        "text": "Luxembourg high-cost lender Brugmark holds 80% voting control via Class B shares and mandates a non-waivable Schedule 4.3 declined-applicant referral feed."
      },
      {
        "id": "e-03",
        "text": "An unauthorised outsider created Account 000014 for Mr B. Marmot and stole 1,480 member records on Tuesday night."
      },
      {
        "id": "e-04",
        "text": "Daily encrypted backups in Slough were never tested and failed to restore during the November migration rehearsal."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Member savings balances could be lost permanently if the Slough database cluster failed."
      },
      {
        "id": "m-02",
        "text": "Unpatched overseas servers could expose all 1,480 savings accounts to ransomware."
      },
      {
        "id": "m-03",
        "text": "Struggling local members declined for affordable credit-union loans would be targeted by a high-cost lender in breach of Oatshaw’s mission and UK GDPR."
      },
      {
        "id": "m-04",
        "text": "Fake test accounts could drain £9,999 from live BACS payouts on cutover morning."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Binding written consent from Brugmark Consumer Finance S.A. under Articles Clause 9.4 permanently deletes Schedule 4.2 and 4.3 before we sign."
    },
    {
      "id": "k-02",
      "text": "Cofferwick Software Ltd handles Oatshaw Credit Union’s members’ financial data fairly and transparently throughout the 36-month term."
    },
    {
      "id": "k-03",
      "text": "Cofferwick’s board confirms in writing before we sign that declined loan applications are never queued for or shared with any parent-group or third-party lender."
    },
    {
      "id": "k-04",
      "text": "Member databases are moved out of the Thamesgate Vaults data centre in Slough onto a local server inside Cofferwick’s Worcester office before cutover."
    },
    {
      "id": "k-05",
      "text": "Synthetic test account Mr B. Marmot (UAT-SEED-14) is manually deleted before live member savings balances cut over."
    },
    {
      "id": "k-06",
      "text": "Written Companies House PSC and voting-share disclosure plus independent audit proof confirm no parent affiliate can access declined-loan data before we sign."
    }
  ],
  "encodedSolution": "dd1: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"
};
