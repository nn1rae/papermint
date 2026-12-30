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
