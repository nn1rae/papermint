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
