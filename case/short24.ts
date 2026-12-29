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
