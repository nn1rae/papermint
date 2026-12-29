import type { CaseDefinition } from '../src/engine/types';

export const CASE_18: CaseDefinition = {
  "id": "woldshire-mootfolio-2028",
  "title": "Two Sides of the Table",
  "clientOrganisation": "Woldshire Mediation & Advice Partnership",
  "clientSector": "County community mediation and debt, housing and welfare advice, 14 centres",
  "supplierName": "Stileward Civic Ltd",
  "proposedService": "Mootfolio: separated-party mediation casework, debt and housing advice files, document vault and full-text search",
  "dataHeldSummary": "18,400 active and archived household case files: neighbour disputes, private caucus notes, mental-health and safeguarding referrals, debt statements and landlord correspondence",
  "contractValueSummary": "£148,000 capital migration grant (plus £34,000/year hosting and support for three years)",
  "decisionDeadlineSummary": "Friday 17 November 2028, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "Fourteen rural advice and mediation centres across Woldshire still depend on a single 2013 server humming in a damp vestry cupboard in Briggstowe, with one RAID drive already amber. Our £148,000 capital migration grant lapses on 14 December unless a contract is lodged by next Friday. Stileward Civic Ltd built Mootfolio specifically for two-party mediation, keeping neighbour-dispute notes behind strict walls—yet a terse resignation note, an odd two-party export entry in the log and a late-night scan have rattled our committee. Under our grant standing orders, adding bespoke pre-signature conditions sends the contract to a quarterly sub-committee in January, after the money expires. Tell us whether Stileward’s platform holds up well enough to sign now under our standard variation schedule, whether the gaps justify risking the grant for formal conditions, or whether we should walk away.",
  "managerName": "Philippa Bickersteth",
  "managerRole": "Director, Woldshire Mediation & Advice Partnership",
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
      "09:00 MORNING",
      "13:00 AFTERNOON",
      "17:00 EVENING"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "The Old Corn Hall",
      "kindLabel": "PARTNERSHIP HQ · VESTRY RACK",
      "city": "High Street, Briggstowe",
      "summary": "Two mediation rooms, a failing 2013 Windows box in the vestry cupboard and Malcolm Birtwistle’s green fountain pen.",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-02",
      "name": "Fourteen Market Centres",
      "kindLabel": "18,400 HOUSEHOLD FILES",
      "city": "Across Woldshire",
      "summary": "Volunteer advisers, retired magistrates and confidential caucus folders that must never cross the table.",
      "tileAccent": "mint"
    },
    {
      "id": "place-03",
      "name": "Studio 4, Flaxmill Yard",
      "kindLabel": "SUPPLIER · ENGINEERING",
      "city": "Norwich",
      "summary": "Nineteen staff, quiet brickwork, a clean ISO folder and one tiny search bill from Sheffield.",
      "tileAccent": "coral"
    },
    {
      "id": "place-04",
      "name": "County Grants Office",
      "kindLabel": "FUNDING AUTHORITY",
      "city": "Shire Hall, Woldshire",
      "summary": "£148,000 ring-fenced until 14 December, and a Grants Sub-Committee that next sits on 11 January.",
      "tileAccent": "amber"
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
      "title": "Two Sides of the Table",
      "subtitle": "Instruction to our risk analyst — please read first",
      "categoryLabel": "INTERNAL MEMO",
      "date": "13 Nov 2028",
      "author": "Philippa Bickersteth",
      "fromRole": "Director, Woldshire Mediation & Advice Partnership",
      "toRole": "External Risk Analyst",
      "metadataRows": [
        {
          "label": "Supplier",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Memo · Supplier",
            "text": "Stileward Civic Ltd (Co. No. 11742908), Studio 4, Flaxmill Yard, Norwich NR3 9ZZ"
          }
        },
        {
          "label": "Proposed service",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Memo · Service",
            "text": "Mootfolio separated-party mediation & welfare advice casework platform (18,400 files, 412 GB)"
          }
        },
        {
          "label": "Funding & value",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Memo · Grant value",
            "text": "£148,000 capital migration grant (GR-WOLD-2028-14) + £34,000/yr hosting & support"
          }
        },
        {
          "label": "Grant deadline",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Memo · Grant expiry",
            "text": "Contract must be lodged by 24 Nov 2028 before £148,000 grant lapses on 14 Dec 2028"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p05",
          "contextLabel": "Memo · Legacy server risk",
          "text": "Our fourteen rural advice and mediation centres store 18,400 sensitive household files—neighbour disputes, private mediation caucus notes, safeguarding notes and debt schedules—on a 2013 on-premises box (WOLD-CASE-01) in the vestry cupboard at Briggstowe. Its vendor stopped issuing security patches in October 2026 and Drive 2 in the RAID array went amber earlier this month (4 November)."
        },
        {
          "pinId": "d01-p06",
          "contextLabel": "Memo · Governance trade-off",
          "text": "Under County Grant Standing Orders, I have delegated authority to sign Stileward Civic Ltd’s standard contract this Friday, which already incorporates the County Operational Variation Schedule (binding 60-day remedial notices post-signature). If we attach bespoke pre-signature special conditions, the contract must wait for the full County Grants Sub-Committee on Thursday 11 January 2029—missing the 14 December grant expiry and forfeiting £148,000 (leaving us to apply for an uncertain £40,000 four-month interim bridge loan)."
        },
        {
          "pinId": "d01-p07",
          "contextLabel": "Memo · Committee concerns",
          "text": "Our mediation committee spotted several worries during pre-tender checks: a curt resignation note from Stileward’s former compliance officer Arthur Mellis in July, a job named EXPORT_PAIR_BUNDLE in the trial log on Dispute #412 (a bitter leylandii hedge row where neither neighbour must ever see the other’s private notes), and an 02:14 external probe in October."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · Instruction",
          "text": "Check whether Stileward’s core privacy walls, encryption and access controls genuinely hold up, and uncover any hidden third-party, ownership or recovery gaps. Weigh whatever you find honestly against the cost of losing our £148,000 migration grant."
        }
      ]
    },
    {
      "id": "doc-02",
      "kind": "questionnaire",
      "code": "SAQ-01",
      "title": "Supplier Governance & Security Questionnaire",
      "subtitle": "Completed for Woldshire Mediation & Advice Partnership — Mootfolio",
      "categoryLabel": "VENDOR SAQ",
      "date": "6 Nov 2028",
      "author": "Emrys Taggart",
      "respondentOrg": "Stileward Civic Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Attestation",
        "text": "I confirm that the statements below accurately describe Stileward Civic Ltd’s ownership, architecture, security testing and continuity controls for Mootfolio. — Emrys Taggart, Chief Executive, 6 November 2028."
      },
      "rows": [
        {
          "rowId": "r1",
          "refCode": "Q1.4",
          "domain": "Corporate Ownership & Overseas Control",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ Q1.4 · Question",
            "text": "Disclose all shareholders above 10% and any overseas investor holding veto rights, preference shares or board-pack access."
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ Q1.4 · Answer",
            "text": "100% UK-owned by the Norwich founders with no overseas investor rights, preference-share vetoes or offshore reporting."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ Q1.4 · Commentary",
            "text": "Founded in Norwich in 2018 as an independent British civic-software house; no foreign parent or overseas equity influence."
          }
        },
        {
          "rowId": "r2",
          "refCode": "Q2.1",
          "domain": "Party Separation & Private Caucus Privacy",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ Q2.1 · Question",
            "text": "How does Mootfolio prevent Party A’s private mediation caucus notes from leaking to Party B or crossing during document export?"
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ Q2.1 · Answer",
            "text": "Database-enforced PostgreSQL Row-Level Security isolating private caucus tables; pair exports read only mutually signed settlement memoranda."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ Q2.1 · Commentary",
            "text": "Verified by automated regression suite and October 2028 CREST penetration test."
          }
        },
        {
          "rowId": "r3",
          "refCode": "Q3.2",
          "domain": "Encryption, UK Residency & Support Access",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ Q3.2 · Question",
            "text": "Where are case files encrypted and stored, and can Stileward support staff view live mediation records?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ Q3.2 · Answer",
            "text": "UK-West hosting with customer-managed KMS encryption keys; zero standing support access and dual-approval break-glass."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ Q3.2 · Commentary",
            "text": "Every break-glass session requires live approval from both the Partnership’s IT lead and Stileward’s DPO."
          }
        },
        {
          "rowId": "r4",
          "refCode": "Q4.4",
          "domain": "Core Components & Fourth-Party Dependency",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ Q4.4 · Question",
            "text": "Does Mootfolio’s full-text case search or document indexing depend on any external micro-vendor, and is source-code escrow held?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ Q4.4 · Answer",
            "text": "All core search and indexing is self-contained within Stileward’s UK platform with zero single-firm exit dependency."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ Q4.4 · Commentary",
            "text": "No external fourth-party SaaS search provider can disrupt case retrieval on short notice."
          }
        },
        {
          "rowId": "r5",
          "refCode": "Q5.2",
          "domain": "Backup Integrity & Full-Scale Recovery Testing",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ Q5.2 · Question",
            "text": "When was your 4-hour Recovery Time Objective (RTO) last verified via a bare-metal restore at full production dataset volume?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ Q5.2 · Answer",
            "text": "Full-volume production restore verified cleanly well under the 4-hour RTO during our August 2028 quarterly drill."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ Q5.2 · Commentary",
            "text": "Bare-metal PostgreSQL and attachment restore completed in 28 minutes on 19 August 2028."
          }
        },
        {
          "rowId": "r6",
          "refCode": "Q6.1",
          "domain": "Independent Security Testing",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ Q6.1 · Question",
            "text": "When was Mootfolio last independently penetration-tested by a CREST-accredited firm?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ Q6.1 · Answer",
            "text": "Tested by Gorsehill Security Assurance Ltd in September 2028 with all medium/high items remediated and retested clean on 14 October 2028."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ Q6.1 · Commentary",
            "text": "Full CREST attestation certificate GSA-2028-404 available on request."
          }
        }
      ]
    },
    {
      "id": "doc-03",
      "kind": "policy",
      "code": "POL-03",
      "title": "Party-Separation & Break-Glass Access Policy",
      "subtitle": "Stileward Civic Ltd — Controlled Standard SC-PRIV-008",
      "categoryLabel": "GOVERNANCE POLICY",
      "date": "21 Aug 2028",
      "author": "Salim Darbar",
      "docControl": {
        "versionPin": {
          "pinId": "d03-p01",
          "contextLabel": "Policy · Version",
          "text": "Version 2.4 (Reviewed 21 August 2028)"
        },
        "ownerPin": {
          "pinId": "d03-p02",
          "contextLabel": "Policy · Owner",
          "text": "Salim Darbar, Data Protection Officer, Stileward Civic Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d03-p03",
          "contextLabel": "Policy · Review cycle",
          "text": "Annual or upon schema revision"
        },
        "classificationPin": {
          "pinId": "d03-p04",
          "contextLabel": "Policy · Classification",
          "text": "Controlled — Customer Assurance Pack"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Caucus Isolation and Joint Settlement Exports",
          "clauses": [
            {
              "pinId": "d03-p05",
              "contextLabel": "Policy §1.1 · RLS isolation",
              "text": "1.1 Private mediation caucus records are stored exclusively in schema caucus_private with mandatory PostgreSQL Row-Level Security bound to party_token and assigned_mediator_id."
            },
            {
              "pinId": "d03-p06",
              "contextLabel": "Policy §1.2 · EXPORT_PAIR_BUNDLE scope",
              "text": "1.2 The scheduled job EXPORT_PAIR_BUNDLE reads solely from SQL view settlement_signed_view, producing an identical signed settlement PDF for both dispute parties. The service account holds zero SELECT privileges on caucus_private."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Zero Standing Support Access",
          "clauses": [
            {
              "pinId": "d03-p07",
              "contextLabel": "Policy §2.1 · Dual-approval break-glass",
              "text": "2.1 Stileward engineers hold zero standing read access to production household files. Emergency break-glass elevation expires after 60 minutes and requires cryptographic co-signing by the client IT co-ordinator and Stileward’s DPO."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-04",
      "kind": "certificate",
      "code": "CERT-01",
      "title": "ISO/IEC 27001:2022 Certificate of Registration",
      "subtitle": "Cairnstone Certification UK Ltd — UKAS Accredited",
      "categoryLabel": "CERTIFICATE",
      "date": "12 Jul 2028",
      "author": "Cairnstone Certification UK Ltd",
      "issuerName": "Cairnstone Certification UK Ltd",
      "standardTitle": "ISO/IEC 27001:2022 Information Security Management System",
      "certificateNumberPin": {
        "pinId": "d04-p01",
        "contextLabel": "ISO Cert · Number",
        "text": "Certificate No. CCUK-27001-2028-119 (Zero non-conformities recorded)"
      },
      "registeredEntityPin": {
        "pinId": "d04-p02",
        "contextLabel": "ISO Cert · Entity",
        "text": "Stileward Civic Ltd, Company Registration No. 11742908"
      },
      "scopeStatementPin": {
        "pinId": "d04-p03",
        "contextLabel": "ISO Cert · Scope",
        "text": "Design, development and UK-West cloud operation of the Mootfolio casework and mediation platform."
      },
      "coveredLocationsPin": {
        "pinId": "d04-p04",
        "contextLabel": "ISO Cert · Locations",
        "text": "Studio 4, Flaxmill Yard, Norwich NR3 9ZZ and UK-West sovereign cloud region."
      },
      "validityDatesPin": {
        "pinId": "d04-p05",
        "contextLabel": "ISO Cert · Validity",
        "text": "Issued: 12 July 2028 · Valid Until: 11 July 2031"
      },
      "accreditationNotePin": {
        "pinId": "d04-p06",
        "contextLabel": "ISO Cert · Accreditation",
        "text": "Audit concluded 5 July 2028 with Arthur Mellis (outgoing DPO) and Salim Darbar (incoming DPO). Verify at certs@cairnstone-uk.example."
      },
      "signatory": "D. Kerridge, Lead Assessor, Cairnstone Certification UK Ltd"
    },
    {
      "id": "doc-05",
      "kind": "orgchart",
      "code": "ORG-01",
      "title": "Stileward Civic Ltd — Governance & Shareholding Overview",
      "subtitle": "19 permanent staff as at 1 November 2028",
      "categoryLabel": "ORG CHART",
      "date": "1 Nov 2028",
      "author": "Emrys Taggart",
      "entityHeaderPin": {
        "pinId": "d05-p01",
        "contextLabel": "Org Chart · Entity & Share Classes",
        "text": "Stileward Civic Ltd (Co. No. 11742908, Norwich) · 19 FTE · Ordinary Shares: Founders (72%) · Class-B Preference Shares: Nominee Holding (28%)"
      },
      "nodes": [
        {
          "id": "n1",
          "pinId": "d05-p02",
          "contextLabel": "Org · CEO",
          "roleTitle": "Co-founder & Chief Executive",
          "holderName": "Emrys Taggart",
          "department": "Executive",
          "meta": "Norwich · 42% Ordinary",
          "tier": 1
        },
        {
          "id": "n2",
          "pinId": "d05-p03",
          "contextLabel": "Org · CTO",
          "roleTitle": "Co-founder & Chief Technology Officer",
          "holderName": "Nerys Bowcott",
          "department": "Platform Engineering",
          "meta": "Norwich · 30% Ordinary · 9 engineers",
          "parentId": "n1",
          "tier": 2
        },
        {
          "id": "n3",
          "pinId": "d05-p04",
          "contextLabel": "Org · DPO",
          "roleTitle": "Data Protection Officer",
          "holderName": "Salim Darbar",
          "department": "Privacy & Assurance",
          "meta": "Norwich · Succeeded A. Mellis Jul 2028 · 2 staff",
          "parentId": "n1",
          "tier": 2
        },
        {
          "id": "n4",
          "pinId": "d05-p05",
          "contextLabel": "Org · Finance Lead",
          "roleTitle": "Finance & Commercial Lead",
          "holderName": "Ailsa MacFadyen",
          "department": "Finance, Contracts & Suppliers",
          "meta": "Norwich · 4 staff",
          "parentId": "n1",
          "tier": 2
        },
        {
          "id": "n5",
          "pinId": "d05-p06",
          "contextLabel": "Org · Support Lead",
          "roleTitle": "Client Onboarding & Support Lead",
          "holderName": "Graham Tarnham",
          "department": "Customer Operations",
          "meta": "Norwich · 3 staff (zero standing DB read)",
          "parentId": "n1",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d05-p07",
          "contextLabel": "Org Chart · Footnote 1",
          "text": "Headcount: 1 CEO + 9 Engineering + 2 Privacy + 4 Finance/Commercial + 3 Customer Operations = 19 permanent UK employees."
        },
        {
          "pinId": "d05-p08",
          "contextLabel": "Org Chart · Footnote 2",
          "text": "Class-B preference shares (28% issued in 2025 growth round) are held via Corbiere Lantern Holdings Ltd (Jersey); beneficial ownership details sit in the statutory Cap-Table & Shareholders’ Agreement."
        }
      ]
    },
    {
      "id": "doc-06",
      "kind": "email",
      "code": "MAIL-01",
      "title": "County Grants Office — Capital Grant Expiry & Standing Orders",
      "subtitle": "Correspondence on Grant GR-WOLD-2028-14 and contract execution rules",
      "categoryLabel": "EMAIL THREAD",
      "date": "8 Nov 2028",
      "author": "Philippa Bickersteth",
      "messages": [
        {
          "messageId": "m1",
          "from": "County Grants Office <grants@woldshire-county.example.org>",
          "to": "Philippa Bickersteth <p.bickersteth@woldshireadvice.example.org>",
          "sentAt": "7 Nov 2028, 14:15",
          "subject": "Grant GR-WOLD-2028-14 (£148,000) — Expiry 14 December 2028 & Standing Order 14",
          "headerPin": {
            "pinId": "d06-p01",
            "contextLabel": "Email · Grants Office Rules",
            "text": "Woldshire County Grants Office — 14 December 2028 grant expiry and Sub-Committee rule"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p02",
              "contextLabel": "Email · Unconditional vs bespoke conditions",
              "text": "Please note that Capital Migration Grant GR-WOLD-2028-14 (£148,000) lapses permanently at 17:00 on Thursday 14 December 2028 unless a signed contract is lodged by 24 November. Under Standing Order 14, you may execute the approved standard contract immediately—which already includes our County Operational Variation Schedule giving you binding 60-day remedial notices post-signature."
            },
            {
              "pinId": "d06-p03",
              "contextLabel": "Email · Sub-Committee delay",
              "text": "If your board chooses to attach bespoke pre-signature special conditions outside the standard schedule, Standing Order 14(c) requires formal ratification by the County Grants Sub-Committee. Its next sitting is Thursday 11 January 2029—after the grant lapses. In that event, you may apply for an emergency £40,000 four-month bridge loan while re-bidding for the April 2029 capital round, though bridge awards are discretionary."
            }
          ]
        },
        {
          "messageId": "m2",
          "from": "Philippa Bickersteth <p.bickersteth@woldshireadvice.example.org>",
          "to": "Malcolm Birtwistle <m.birtwistle@woldshireadvice.example.org>",
          "cc": "Joanne Skelhorn <j.skelhorn@woldshireadvice.example.org>",
          "sentAt": "8 Nov 2028, 09:20",
          "subject": "Re: Grant GR-WOLD-2028-14 — What our analyst needs to weigh",
          "headerPin": {
            "pinId": "d06-p04",
            "contextLabel": "Email · Philippa on trade-off",
            "text": "Philippa Bickersteth to committee — explaining the £148k grant vs special-conditions trade-off"
          },
          "bodyParagraphs": [
            {
              "pinId": "d06-p05",
              "contextLabel": "Email · Variation schedule reminder",
              "text": "That is the exact dilemma for Friday. If Stileward’s privacy walls are genuinely broken, we reject or attach hard conditions and take our chances on the bridge loan. If core privacy and security hold up and any remaining gaps are bounded governance or testing items we can compel inside 60 days under the standard variation schedule, signing on Friday saves £148,000 and retires our dying 2013 box before Christmas."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-07",
      "kind": "email",
      "code": "MAIL-02",
      "title": "Outgoing Compliance Officer Handover Note",
      "subtitle": "Forwarded email from Arthur Mellis — 19 July 2028",
      "categoryLabel": "EMAIL THREAD",
      "date": "19 Jul 2028",
      "author": "Arthur Mellis",
      "messages": [
        {
          "messageId": "m1",
          "from": "Arthur Mellis <a.mellis@stileward.example>",
          "to": "Emrys Taggart <e.taggart@stileward.example>",
          "cc": "Salim Darbar <s.darbar@stileward.example>",
          "sentAt": "19 Jul 2028, 17:02",
          "subject": "Final sign-off — leaving today",
          "headerPin": {
            "pinId": "d07-p01",
            "contextLabel": "Email · Arthur Mellis Farewell",
            "text": "Arthur Mellis to Emrys Taggart & Salim Darbar — terse final-day handover note"
          },
          "bodyParagraphs": [
            {
              "pinId": "d07-p02",
              "contextLabel": "Email · Curt wording",
              "text": "Emrys—the Cairnstone certificate arrived this week and Salim has the full handover binder. I am shutting my laptop at five sharp and will not be answering compliance emails after today. I have had quite enough of spreadsheets, auditors and policy registers for one lifetime. Do not ring me in August. — Arthur."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-08",
      "kind": "notes",
      "code": "MIN-01",
      "title": "Briggstowe Mediation Committee Minutes",
      "subtitle": "Meeting #44 — Transcribed from Malcolm Birtwistle’s green-ink minute book",
      "categoryLabel": "MEETING NOTES",
      "date": "10 Nov 2028",
      "author": "Malcolm Birtwistle",
      "meetingLocation": "Mediation Room B, The Old Corn Hall, Briggstowe",
      "attendeesPin": {
        "pinId": "d08-p01",
        "contextLabel": "Minutes · Attendees",
        "text": "Present: Philippa Bickersteth, Malcolm Birtwistle (Lead Mediator), Joanne Skelhorn (IT & Premises), Rev. E. Crump (Trustee)."
      },
      "agendaItems": [
        {
          "heading": "1. Condition of Legacy Server WOLD-CASE-01",
          "entries": [
            {
              "pinId": "d08-p02",
              "contextLabel": "Minutes · Failing RAID drive",
              "text": "Joanne Skelhorn reported that Drive 2 on WOLD-CASE-01 (Windows Server 2012 bought in 2013, unsupported since October 2026) showed amber SMART warnings on 4 November. Replacement legacy SAS drives are obsolete; running through winter without migration risks losing 18,400 household records."
            }
          ]
        },
        {
          "heading": "2. Mootfolio Sandbox Trial & Dispute #412 Query",
          "entries": [
            {
              "pinId": "d08-p03",
              "contextLabel": "Minutes · Leylandii hedge trial",
              "text": "Malcolm tested Mootfolio using anonymised Dispute #412 (a boundary dispute over a 14-foot leylandii hedge measured with a trout rod). He noticed a background job labelled EXPORT_PAIR_BUNDLE in the audit preview and asked the analyst to verify it cannot cross private caucus notes from Party A to Party B."
            },
            {
              "pinId": "d08-p04",
              "contextLabel": "Minutes · 02:14 IP probe & search speed",
              "text": "Joanne also noted an 02:14 external probe from 203.0.113.42 in Stileward’s October staging log and remarked that Mootfolio’s instant search queries showed an extra 180-millisecond hop to an external IP address—asking whether search really runs inside Stileward’s own UK-West platform."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d08-p05",
          "contextLabel": "Minutes · Action 1",
          "text": "ACTION: Joanne requested Stileward’s raw August bare-metal restore script and timing log from Nerys Bowcott; Nerys promised to send the file over once Engineering pulls it from archive."
        }
      ]
    },
    {
      "id": "doc-09",
      "kind": "notes",
      "code": "BRD-01",
      "title": "Stileward Civic Ltd — July 2028 Post-Audit Board Summary",
      "subtitle": "Redacted governance extract provided for customer due diligence",
      "categoryLabel": "MEETING NOTES",
      "date": "24 Jul 2028",
      "author": "Emrys Taggart",
      "meetingLocation": "Studio 4, Flaxmill Yard, Norwich",
      "attendeesPin": {
        "pinId": "d09-p01",
        "contextLabel": "Board Summary · Attendees",
        "text": "Present: Emrys Taggart (CEO), Nerys Bowcott (CTO), Ailsa MacFadyen (Finance), Salim Darbar (DPO). Observer pack circulated to Class-B preference representative."
      },
      "agendaItems": [
        {
          "heading": "1. ISO 27001 Certification & Retirement of Arthur Mellis",
          "entries": [
            {
              "pinId": "d09-p02",
              "contextLabel": "Board Summary · Arthur Mellis retirement",
              "text": "The Board thanked Arthur Mellis (aged 62) for steering Stileward Civic Ltd through its Cairnstone ISO/IEC 27001:2022 certification with zero non-conformities before retiring early on 19 July to open a second-hand bookshop in Berwick-upon-Tweed. Salim Darbar assumed full DPO duties following a four-week overlapping handover."
            }
          ]
        },
        {
          "heading": "2. Q3 Investor Reporting",
          "entries": [
            {
              "pinId": "d09-p03",
              "contextLabel": "Board Summary · Preference shareholder pack",
              "text": "Ailsa confirmed that the quarterly financial and anonymised KPI pack for the Class-B preference shareholder was dispatched on schedule, with zero client names or case data included."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d09-p04",
          "contextLabel": "Board Summary · Escrow note",
          "text": "ACTION: Ailsa to obtain a fresh annual escrow quote from Sedgeindex Ltd before Q4 renewal."
        }
      ]
    },
    {
      "id": "doc-10",
      "kind": "policy",
      "code": "POL-04",
      "title": "Data Retention, Export & Settlement Memorandum Specification",
      "subtitle": "Mootfolio Functional Control Spec — Revision 3.0",
      "categoryLabel": "GOVERNANCE POLICY",
      "date": "2 Oct 2028",
      "author": "Nerys Bowcott",
      "docControl": {
        "versionPin": {
          "pinId": "d10-p01",
          "contextLabel": "Spec · Version",
          "text": "Revision 3.0 (Production baseline)"
        },
        "ownerPin": {
          "pinId": "d10-p02",
          "contextLabel": "Spec · Owner",
          "text": "Nerys Bowcott, CTO, Stileward Civic Ltd"
        },
        "reviewCyclePin": {
          "pinId": "d10-p03",
          "contextLabel": "Spec · Scope",
          "text": "Mediation export & UK-West encryption controls"
        },
        "classificationPin": {
          "pinId": "d10-p04",
          "contextLabel": "Spec · Classification",
          "text": "Controlled Technical Specification"
        }
      },
      "sections": [
        {
          "number": "1",
          "heading": "Settlement Memorandum Generation",
          "clauses": [
            {
              "pinId": "d10-p05",
              "contextLabel": "Spec §1.1 · Joint PDF boundary",
              "text": "1.1 When both parties sign a mediation agreement, EXPORT_PAIR_BUNDLE compiles only the fields in SQL view settlement_signed_view (agreed terms, date and signatures). Private caucus notes, safeguarding flags and mediator impressions reside in caucus_private and are unreachable by the export role."
            }
          ]
        },
        {
          "number": "2",
          "heading": "Search Tokenisation",
          "clauses": [
            {
              "pinId": "d10-p06",
              "contextLabel": "Spec §2.1 · Indexed search boundary",
              "text": "2.1 Full-text search queries dispatch stemmed keyword tokens and opaque case UUIDs (never raw party names or private caucus text) over TLS 1.3 to the external indexing endpoint under a UK GDPR Article 28 agreement in UK-West."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-11",
      "kind": "diagram",
      "code": "ARCH-01",
      "title": "Mootfolio Technical & Security Architecture",
      "subtitle": "Production Deployment — UK-West Sovereign Cloud (Rev 3.4)",
      "categoryLabel": "NETWORK DIAGRAM",
      "date": "27 Oct 2028",
      "author": "Nerys Bowcott",
      "revisionPin": {
        "pinId": "d11-p01",
        "contextLabel": "Diagram · Revision",
        "text": "Drawing SC-ARCH-304 Rev 3.4 · Updated 27 Oct 2028 by N. Bowcott · UK-West & Search Topology"
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 480,
      "zones": [
        {
          "id": "z-centres",
          "pinId": "d11-p02",
          "contextLabel": "Diagram · Advice Centres Zone",
          "label": "14 WOLDSHIRE CENTRES",
          "sublabel": "Mediators & Advisers (MFA)",
          "x": 20,
          "y": 26,
          "width": 215,
          "height": 420
        },
        {
          "id": "z-ukwest",
          "pinId": "d11-p03",
          "contextLabel": "Diagram · Mootfolio UK-West Zone",
          "label": "MOOTFOLIO UK-WEST",
          "sublabel": "10.64.0.0/16 · Customer KMS",
          "x": 375,
          "y": 26,
          "width": 245,
          "height": 420
        },
        {
          "id": "z-third",
          "pinId": "d11-p04",
          "contextLabel": "Diagram · External Services Zone",
          "label": "EXTERNAL & KEY CUSTODY",
          "sublabel": "UK-West KMS · 4th-Party Index",
          "x": 755,
          "y": 26,
          "width": 205,
          "height": 420
        }
      ],
      "nodes": [
        {
          "id": "nd-web",
          "pinId": "d11-p05",
          "contextLabel": "Diagram · Mediator Browser",
          "label": "Mediator & Adviser UI",
          "sublabel": "TLS 1.3 · WebAuthn MFA",
          "nodeType": "client",
          "x": 40,
          "y": 150,
          "width": 175,
          "height": 76
        },
        {
          "id": "nd-app",
          "pinId": "d11-p06",
          "contextLabel": "Diagram · Mootfolio App",
          "label": "Mootfolio App Tier",
          "sublabel": "10.64.10.20 · Party AuthZ",
          "nodeType": "compute",
          "x": 400,
          "y": 84,
          "width": 195,
          "height": 72
        },
        {
          "id": "nd-db",
          "pinId": "d11-p07",
          "contextLabel": "Diagram · Separated DB",
          "label": "PostgreSQL (RLS Enforced)",
          "sublabel": "caucus_private / signed_view",
          "nodeType": "data",
          "x": 400,
          "y": 212,
          "width": 195,
          "height": 72
        },
        {
          "id": "nd-exp",
          "pinId": "d11-p08",
          "contextLabel": "Diagram · Export Worker",
          "label": "EXPORT_PAIR_BUNDLE",
          "sublabel": "Reads signed_view ONLY",
          "nodeType": "ops",
          "x": 400,
          "y": 344,
          "width": 195,
          "height": 72
        },
        {
          "id": "nd-kms",
          "pinId": "d11-p09",
          "contextLabel": "Diagram · Customer KMS",
          "label": "Client-Managed KMS",
          "sublabel": "UK-West HSM · Zero export",
          "nodeType": "ops",
          "x": 772,
          "y": 84,
          "width": 172,
          "height": 72
        },
        {
          "id": "nd-sedge",
          "pinId": "d11-p10",
          "contextLabel": "Diagram · Sedgeindex External",
          "label": "Sedgeindex Search API",
          "sublabel": "198.51.100.31 · External",
          "nodeType": "external",
          "x": 772,
          "y": 266,
          "width": 172,
          "height": 76
        }
      ],
      "edges": [
        {
          "id": "ed-1",
          "pinId": "d11-p11",
          "contextLabel": "Diagram · Browser to App",
          "fromNodeId": "nd-web",
          "toNodeId": "nd-app",
          "label": "Casework API",
          "protocol": "TLS 1.3"
        },
        {
          "id": "ed-2",
          "pinId": "d11-p12",
          "contextLabel": "Diagram · App to KMS",
          "fromNodeId": "nd-app",
          "toNodeId": "nd-kms",
          "label": "Key Unwrap",
          "protocol": "UK-West HSM"
        },
        {
          "id": "ed-3",
          "pinId": "d11-p13",
          "contextLabel": "Diagram · App to Sedgeindex",
          "fromNodeId": "nd-app",
          "toNodeId": "nd-sedge",
          "label": "Full-Text Index",
          "protocol": "HTTPS / SaaS"
        }
      ],
      "notes": [
        {
          "pinId": "d11-p14",
          "contextLabel": "Diagram · Note 1",
          "text": "Note 1: PostgreSQL Row-Level Security isolates caucus_private by party_token; EXPORT_PAIR_BUNDLE connects with role export_ro which has SELECT exclusively on settlement_signed_view."
        },
        {
          "pinId": "d11-p15",
          "contextLabel": "Diagram · Note 2",
          "text": "Note 2: All 18,400 migrated case files and document blobs (412 GB target footprint) will be encrypted under Woldshire’s UK-West customer-managed KMS key; overseas shareholders have zero network or KMS access."
        },
        {
          "pinId": "d11-p16",
          "contextLabel": "Diagram · Note 3",
          "text": "Note 3: Full-text search indexing depends externally on Sedgeindex Ltd (api.sedgeindex.example, 198.51.100.31, UK-West) under a signed Art. 28 DPA using tokenised case UUIDs; no local fallback search engine exists."
        }
      ]
    },
    {
      "id": "doc-12",
      "kind": "log",
      "code": "LOG-01",
      "title": "Mootfolio Production & Staging SIEM Audit Export",
      "subtitle": "Selected October–November 2028 security, export and API events",
      "categoryLabel": "TELEMETRY LOG",
      "date": "10 Nov 2028",
      "author": "Mootfolio SIEM Export",
      "systemName": "siem-ukw.stileward.example",
      "queryWindowPin": {
        "pinId": "d12-p01",
        "contextLabel": "SIEM · Query Window",
        "text": "Window: 2028-10-14 00:00 UTC to 2028-11-10 16:00 UTC · Production + Staging audit streams."
      },
      "entries": [
        {
          "pinId": "d12-p02",
          "contextLabel": "SIEM · 02:14 staging probe",
          "timestamp": "2028-10-14 02:14:09",
          "actor": "unauthenticated",
          "sourceIp": "203.0.113.42",
          "action": "API_AUTH_PROBE",
          "target": "staging-api.stileward.example",
          "outcome": "403 BLOCKED (AUTHZ_OK)",
          "detail": "Matched maintenance window CHG-2028-118; 28 cross-party IDOR requests rejected with HTTP 403."
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "SIEM · EXPORT_PAIR_BUNDLE Dispute #412",
          "timestamp": "2028-11-09 15:22:18",
          "actor": "svc-export-ro",
          "sourceIp": "10.64.10.24",
          "action": "EXPORT_PAIR_BUNDLE",
          "target": "dispute:412 (leylandii hedge)",
          "outcome": "200 OK (SETTLEMENT_ONLY)",
          "detail": "Queried SQL view settlement_signed_view (2 signed paragraphs only); schema caucus_private queries=0; RLS policy verified; identical PDF issued to Party A and Party B."
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "SIEM · Zero standing support check",
          "timestamp": "2028-11-09 16:05:44",
          "actor": "support.gtarnham",
          "sourceIp": "10.64.30.12",
          "action": "DB_READ_ATTEMPT",
          "target": "schema:caucus_private",
          "outcome": "DENIED_NO_BREAKGLASS",
          "detail": "Routine support verification check confirmed zero standing read privileges on live mediation data; dual-approval break-glass token required."
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "SIEM · Sedgeindex external index push",
          "timestamp": "2028-11-10 11:40:02",
          "actor": "svc-search-bridge",
          "sourceIp": "10.64.10.20",
          "action": "HTTPS_POST_TOKENS",
          "target": "198.51.100.31 (api.sedgeindex.example)",
          "outcome": "200 OK (184ms)",
          "detail": "Dispatched 42 stemmed keyword tokens + opaque case UUIDs (payload_fields=tokens,case_uuid; region=uk-west)."
        },
        {
          "pinId": "d12-p06",
          "contextLabel": "SIEM · KMS UK-West audit",
          "timestamp": "2028-11-10 12:00:00",
          "actor": "kms-audit-cron",
          "sourceIp": "10.64.40.8",
          "action": "KEY_RESIDENCY_VERIFY",
          "target": "cmk:woldshire-trial-01",
          "outcome": "PASS (UK-WEST ONLY)",
          "detail": "100% key operations inside UK-West HSM; zero cross-region replication; zero external/investor IAM principals attached."
        }
      ]
    },
    {
      "id": "doc-13",
      "kind": "register",
      "code": "REG-01",
      "title": "Sub-Processor & Critical Component Register",
      "subtitle": "Stileward Civic Ltd — Supply Chain Ledger (November 2028)",
      "categoryLabel": "VENDOR REGISTER",
      "date": "6 Nov 2028",
      "author": "Ailsa MacFadyen",
      "headerNotePin": {
        "pinId": "d13-p01",
        "contextLabel": "Sub-Processor Register · Header",
        "text": "Active third-party components supporting Mootfolio in UK-West. All personal-data processors hold UK GDPR Article 28 agreements."
      },
      "columns": [
        "Supplier",
        "Component & Team Size",
        "Data & UK GDPR Art. 28",
        "Termination Notice",
        "Source Escrow"
      ],
      "rows": [
        {
          "rowId": "sc-1",
          "cells": [
            {
              "pinId": "d13-p02",
              "contextLabel": "Vendor · Cloud UK-West",
              "text": "Woldvault Sovereign Cloud Ltd (UK-West)"
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "Vendor · Cloud component",
              "text": "IaaS compute, PostgreSQL & HSM KMS (240 staff)"
            },
            {
              "pinId": "d13-p04",
              "contextLabel": "Vendor · Cloud DPA",
              "text": "Encrypted blobs only; Art. 28 DPA signed"
            },
            {
              "pinId": "d13-p05",
              "contextLabel": "Vendor · Cloud notice",
              "text": "12 months notice + exit assistance"
            },
            {
              "pinId": "d13-p06",
              "contextLabel": "Vendor · Cloud escrow",
              "text": "N/A (standard PostgreSQL)"
            }
          ]
        },
        {
          "rowId": "sc-2",
          "cells": [
            {
              "pinId": "d13-p07",
              "contextLabel": "Vendor · Sedgeindex",
              "text": "Sedgeindex Ltd (Co. 14102883, Sheffield)"
            },
            {
              "pinId": "d13-p08",
              "contextLabel": "Vendor · Sedgeindex size",
              "text": "Hosted full-text case search & indexing engine (2 directors/developers)"
            },
            {
              "pinId": "d13-p09",
              "contextLabel": "Vendor · Sedgeindex DPA",
              "text": "Stemmed tokens & case UUIDs in UK-West; Art. 28 DPA signed"
            },
            {
              "pinId": "d13-p10",
              "contextLabel": "Vendor · Sedgeindex notice",
              "text": "30 days termination for convenience (standard micro-SaaS terms)"
            },
            {
              "pinId": "d13-p11",
              "contextLabel": "Vendor · Sedgeindex escrow",
              "text": "Not currently in place (quote £4,200/yr pending)"
            }
          ]
        },
        {
          "rowId": "sc-3",
          "cells": [
            {
              "pinId": "d13-p12",
              "contextLabel": "Vendor · Wrenpost UK",
              "text": "Wrenpost UK Ltd (London)"
            },
            {
              "pinId": "d13-p13",
              "contextLabel": "Vendor · Mail component",
              "text": "Appointment reminder emails (64 staff)"
            },
            {
              "pinId": "d13-p14",
              "contextLabel": "Vendor · Mail DPA",
              "text": "Email address & appointment time only; Art. 28 DPA signed"
            },
            {
              "pinId": "d13-p15",
              "contextLabel": "Vendor · Mail notice",
              "text": "90 days notice (commodity SMTP; swappable in 1 day)"
            },
            {
              "pinId": "d13-p16",
              "contextLabel": "Vendor · Mail escrow",
              "text": "N/A (commodity SMTP)"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-14",
      "kind": "register",
      "code": "REG-02",
      "title": "Backup & Disaster Recovery Exercise Register",
      "subtitle": "Quarterly Restore Drill Ledger — 2028",
      "categoryLabel": "RESILIENCE REGISTER",
      "date": "1 Nov 2028",
      "author": "Nerys Bowcott",
      "headerNotePin": {
        "pinId": "d14-p01",
        "contextLabel": "DR Register · Production scale note",
        "text": "Target RTO: 4 hours. Woldshire production migration footprint: 18,400 multi-attachment household case files (412 GB database + encrypted PDF attachments)."
      },
      "columns": [
        "Drill Date",
        "Scope & Target",
        "Dataset Tested",
        "Measured Restore Time",
        "Verification Notes"
      ],
      "rows": [
        {
          "rowId": "dr-1",
          "cells": [
            {
              "pinId": "d14-p02",
              "contextLabel": "DR · Feb 2028",
              "text": "14 Feb 2028"
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "DR · Feb scope",
              "text": "Bare-metal PostgreSQL restore (UK-West Zone B)"
            },
            {
              "pinId": "d14-p04",
              "contextLabel": "DR · Feb dataset",
              "text": "Synthetic seed UAT-SEED-200 (200 cases, 1.6 GB)"
            },
            {
              "pinId": "d14-p05",
              "contextLabel": "DR · Feb time",
              "text": "26 minutes"
            },
            {
              "pinId": "d14-p06",
              "contextLabel": "DR · Feb notes",
              "text": "Checksums passed; synthetic seed only"
            }
          ]
        },
        {
          "rowId": "dr-2",
          "cells": [
            {
              "pinId": "d14-p07",
              "contextLabel": "DR · May 2028",
              "text": "17 May 2028"
            },
            {
              "pinId": "d14-p08",
              "contextLabel": "DR · May scope",
              "text": "Bare-metal PostgreSQL restore (UK-West Zone B)"
            },
            {
              "pinId": "d14-p09",
              "contextLabel": "DR · May dataset",
              "text": "Synthetic seed UAT-SEED-200 (200 cases, 1.7 GB)"
            },
            {
              "pinId": "d14-p10",
              "contextLabel": "DR · May time",
              "text": "27 minutes"
            },
            {
              "pinId": "d14-p11",
              "contextLabel": "DR · May notes",
              "text": "Checksums passed; full-volume attachment restore deferred"
            }
          ]
        },
        {
          "rowId": "dr-3",
          "cells": [
            {
              "pinId": "d14-p12",
              "contextLabel": "DR · Aug 2028",
              "text": "19 Aug 2028"
            },
            {
              "pinId": "d14-p13",
              "contextLabel": "DR · Aug scope",
              "text": "Bare-metal PostgreSQL restore (UK-West Zone B)"
            },
            {
              "pinId": "d14-p14",
              "contextLabel": "DR · Aug dataset",
              "text": "Synthetic seed UAT-SEED-200 (200 cases, 1.8 GB)"
            },
            {
              "pinId": "d14-p15",
              "contextLabel": "DR · Aug time",
              "text": "28 minutes"
            },
            {
              "pinId": "d14-p16",
              "contextLabel": "DR · Aug notes",
              "text": "Checksums passed; full-volume production-replica timing run scheduled for Q4 sprint"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-15",
      "kind": "register",
      "code": "REG-03",
      "title": "Cap-Table & Shareholders’ Agreement Summary",
      "subtitle": "Statutory Register & Special Rights — Stileward Civic Ltd",
      "categoryLabel": "GOVERNANCE REGISTER",
      "date": "16 Oct 2028",
      "author": "Ailsa MacFadyen",
      "headerNotePin": {
        "pinId": "d15-p01",
        "contextLabel": "Cap-Table · Header",
        "text": "Issued share capital of Stileward Civic Ltd (Co. No. 11742908) as recorded in the 2025 Investment & Shareholders’ Agreement."
      },
      "columns": [
        "Shareholder / Vehicle",
        "Jurisdiction & Beneficial Owner",
        "Holding & Class",
        "Special Contractual Rights",
        "Data / Infrastructure Access"
      ],
      "rows": [
        {
          "rowId": "cap-1",
          "cells": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Cap · Emrys",
              "text": "Emrys Taggart"
            },
            {
              "pinId": "d15-p03",
              "contextLabel": "Cap · Emrys jur",
              "text": "United Kingdom (Founder)"
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Cap · Emrys share",
              "text": "42% Ordinary"
            },
            {
              "pinId": "d15-p05",
              "contextLabel": "Cap · Emrys rights",
              "text": "Standard voting; CEO"
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "Cap · Emrys access",
              "text": "Corporate only (no standing client DB read)"
            }
          ]
        },
        {
          "rowId": "cap-2",
          "cells": [
            {
              "pinId": "d15-p07",
              "contextLabel": "Cap · Nerys",
              "text": "Nerys Bowcott"
            },
            {
              "pinId": "d15-p08",
              "contextLabel": "Cap · Nerys jur",
              "text": "United Kingdom (Founder)"
            },
            {
              "pinId": "d15-p09",
              "contextLabel": "Cap · Nerys share",
              "text": "30% Ordinary"
            },
            {
              "pinId": "d15-p10",
              "contextLabel": "Cap · Nerys rights",
              "text": "Standard voting; CTO"
            },
            {
              "pinId": "d15-p11",
              "contextLabel": "Cap · Nerys access",
              "text": "Platform engineering (dual break-glass for prod data)"
            }
          ]
        },
        {
          "rowId": "cap-3",
          "cells": [
            {
              "pinId": "d15-p12",
              "contextLabel": "Cap · Corbiere Lantern",
              "text": "Corbiere Lantern Holdings Ltd (Jersey SPV)"
            },
            {
              "pinId": "d15-p13",
              "contextLabel": "Cap · Straitswood owner",
              "text": "Beneficial owner: Straitswood Capital Pte Ltd (Singapore)"
            },
            {
              "pinId": "d15-p14",
              "contextLabel": "Cap · Class-B share",
              "text": "28% Class-B Preference"
            },
            {
              "pinId": "d15-p15",
              "contextLabel": "Cap · IP veto right",
              "text": "Contractual veto over any sale, assignment or exclusive licensing of Stileward core IP; quarterly anonymised financial/KPI board pack"
            },
            {
              "pinId": "d15-p16",
              "contextLabel": "Cap · Zero data access",
              "text": "Strictly zero access to UK-West production systems, encryption keys or client case files; cannot compel data transfer"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-16",
      "kind": "register",
      "code": "REG-04",
      "title": "October 2028 Authorised Change & Security Test Calendar",
      "subtitle": "Change Advisory Log — Stileward Civic Ltd",
      "categoryLabel": "CHANGE REGISTER",
      "date": "31 Oct 2028",
      "author": "Nerys Bowcott",
      "headerNotePin": {
        "pinId": "d16-p01",
        "contextLabel": "Change Calendar · Header",
        "text": "Approved out-of-hours security tests and maintenance windows for October 2028."
      },
      "columns": [
        "Ticket",
        "Window (UTC)",
        "Authorised Actor & Source IP",
        "Target",
        "Outcome"
      ],
      "rows": [
        {
          "rowId": "chg-1",
          "cells": [
            {
              "pinId": "d16-p02",
              "contextLabel": "Change · CHG-2028-115",
              "text": "CHG-2028-115"
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "Change · 115 time",
              "text": "2028-10-06 22:00–23:30"
            },
            {
              "pinId": "d16-p04",
              "contextLabel": "Change · 115 actor",
              "text": "Stileward Ops (10.64.10.2)"
            },
            {
              "pinId": "d16-p05",
              "contextLabel": "Change · 115 target",
              "text": "PostgreSQL minor patch 16.4"
            },
            {
              "pinId": "d16-p06",
              "contextLabel": "Change · 115 outcome",
              "text": "Completed clean; 0 downtime"
            }
          ]
        },
        {
          "rowId": "chg-2",
          "cells": [
            {
              "pinId": "d16-p07",
              "contextLabel": "Change · CHG-2028-118",
              "text": "CHG-2028-118"
            },
            {
              "pinId": "d16-p08",
              "contextLabel": "Change · 118 time",
              "text": "2028-10-14 01:00–04:00"
            },
            {
              "pinId": "d16-p09",
              "contextLabel": "Change · 118 actor",
              "text": "Gorsehill Security Assurance Ltd (CREST retest IP 203.0.113.42)"
            },
            {
              "pinId": "d16-p10",
              "contextLabel": "Change · 118 target",
              "text": "staging-api.stileward.example (GSA-2028-404)"
            },
            {
              "pinId": "d16-p11",
              "contextLabel": "Change · 118 outcome",
              "text": "All retest probes blocked cleanly; certificate issued"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-17",
      "kind": "log",
      "code": "LOG-02",
      "title": "August 2028 Bare-Metal Restore Script & Timing Log",
      "subtitle": "Raw restore execution transcript supplied by Engineering (late arrival)",
      "categoryLabel": "RECOVERY LOG",
      "date": "19 Aug 2028",
      "author": "Stileward DR Automation",
      "systemName": "dr-runner-02.ukw.stileward.example",
      "queryWindowPin": {
        "pinId": "d17-p01",
        "contextLabel": "Restore Log · Header",
        "text": "Automated quarterly restore drill DR-2028-Q3 (Saturday 19 August 2028 maintenance window) — raw runner output."
      },
      "entries": [
        {
          "pinId": "d17-p02",
          "contextLabel": "Restore Log · Dump selection",
          "timestamp": "2028-08-19 06:00:04",
          "actor": "dr-cron-runner",
          "sourceIp": "10.64.50.14",
          "action": "SELECT_BACKUP_ARCHIVE",
          "target": "s3://ukw-dr-sandbox/seed_200_cases.dump",
          "outcome": "OK (1.8 GB)",
          "detail": "mode=synthetic_seed dataset=UAT-SEED-200 cases=200 size_gb=1.8; prod_snapshot_gb=390 skipped=true (flag=--synthetic-only)."
        },
        {
          "pinId": "d17-p03",
          "contextLabel": "Restore Log · Completion",
          "timestamp": "2028-08-19 06:28:19",
          "actor": "dr-cron-runner",
          "sourceIp": "10.64.50.14",
          "action": "PG_RESTORE_COMPLETE",
          "target": "ukw-zone-b-standby",
          "outcome": "PASS (28m 15s)",
          "detail": "sha256_parity=OK restored_gb=1.8 elapsed=1695s; attachment_blob_restore=SKIPPED full_scale_benchmark=NOT_RUN."
        }
      ]
    },
    {
      "id": "doc-18",
      "kind": "notes",
      "code": "ENG-01",
      "title": "Stileward October Engineering Sprint Review Minutes",
      "subtitle": "Internal Engineering Stand-up — Studio 4, Norwich",
      "categoryLabel": "MEETING NOTES",
      "date": "26 Oct 2028",
      "author": "Nerys Bowcott",
      "meetingLocation": "Studio 4, Flaxmill Yard, Norwich",
      "attendeesPin": {
        "pinId": "d18-p01",
        "contextLabel": "Sprint Notes · Attendees",
        "text": "Present: Nerys Bowcott (CTO), P. Haldane (Lead SRE), K. Mensah (Security Engineer), Ailsa MacFadyen (Commercial)."
      },
      "agendaItems": [
        {
          "heading": "1. Staging IOPS Budget & Q4 Restore Drill",
          "entries": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Sprint Notes · Synthetic restore gap",
              "text": "P. Haldane reported that all three 2028 quarterly restore drills ran on the 200-case synthetic seed (1.8 GB) to stay inside staging IOPS budget. Nerys estimated a full-volume production-replica restore test (~400 GB) needs three weeks’ prep and £380 of temporary UK-West Zone B compute."
            }
          ]
        },
        {
          "heading": "2. External Search Continuity Quote",
          "entries": [
            {
              "pinId": "d18-p03",
              "contextLabel": "Sprint Notes · Sedgeindex risk",
              "text": "K. Mensah noted Mootfolio has no local fallback search engine if Sedgeindex Ltd cancels on its 30-day clause. Ailsa shared Martin Cloughside’s 23 October quote (£4,200/year for three-party source escrow plus 180-day notice, ~4 weeks to execute) for Q4 budget sign-off."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d18-p04",
          "contextLabel": "Sprint Notes · Action",
          "text": "ACTION: Schedule full-volume restore test and Sedgeindex escrow decision once November tender workload clears."
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "email",
      "code": "MAIL-03",
      "title": "Sedgeindex Commercial Terms & Escrow Quote",
      "subtitle": "Correspondence between Ailsa MacFadyen and Sedgeindex Ltd (Sheffield)",
      "categoryLabel": "EMAIL THREAD",
      "date": "24 Oct 2028",
      "author": "Ailsa MacFadyen",
      "messages": [
        {
          "messageId": "m1",
          "from": "Martin Cloughside <m.cloughside@sedgeindex.example>",
          "to": "Ailsa MacFadyen <a.macfadyen@stileward.example>",
          "sentAt": "23 Oct 2028, 10:40",
          "subject": "Re: Annual renewal, 30-day termination clause & escrow quote",
          "headerPin": {
            "pinId": "d19-p01",
            "contextLabel": "Email · Sedgeindex Terms",
            "text": "Martin Cloughside (Co-director, Sedgeindex Ltd) — confirming 30-day termination & escrow quote"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Email · Two-person firm & 30-day notice",
              "text": "Ailsa—just to confirm ahead of your county tender: there are still just the two of us here in Sheffield running the hosted UK-West indexing cluster, so our standard subscription stays on 30-day termination for convenience on either side, and we do not currently hold a source-code escrow deposit for Stileward."
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Email · Escrow & 180-day option",
              "text": "Our UK GDPR Article 28 DPA remains signed and we only ever see stemmed tokens and case UUIDs. If you want a three-party source-code escrow agreement (including full index-builder source and build scripts) plus a 180-day termination notice addendum, our fee is £4,200/year and we can sign within four weeks."
            }
          ]
        },
        {
          "messageId": "m2",
          "from": "Ailsa MacFadyen <a.macfadyen@stileward.example>",
          "to": "Emrys Taggart <e.taggart@stileward.example>",
          "sentAt": "24 Oct 2028, 11:05",
          "subject": "Fwd: Annual renewal, 30-day termination clause & escrow quote",
          "headerPin": {
            "pinId": "d19-p04",
            "contextLabel": "Email · Ailsa Forward",
            "text": "Ailsa MacFadyen to Emrys Taggart — recommending holding escrow until post-award"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p05",
              "contextLabel": "Email · Budget deferral",
              "text": "Emrys—holding off the £4,200 escrow spend until Woldshire signs, unless they ask for it under the County Variation Schedule or special conditions. Easy to turn round inside 60 days once revenue lands."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-20",
      "kind": "email",
      "code": "MAIL-04",
      "title": "Q3 Investor Board-Pack Transmittal (Straitswood Capital)",
      "subtitle": "Quarterly Class-B Preference Shareholder Correspondence",
      "categoryLabel": "EMAIL THREAD",
      "date": "16 Oct 2028",
      "author": "Emrys Taggart",
      "messages": [
        {
          "messageId": "m1",
          "from": "Emrys Taggart <e.taggart@stileward.example>",
          "to": "Portfolio Desk <reporting@straitswood-capital.example>",
          "cc": "Admin <secretary@corbiere-lantern.example>",
          "sentAt": "16 Oct 2028, 09:12",
          "subject": "Stileward Civic Ltd — Q3 2028 Anonymised KPI & Financial Pack",
          "headerPin": {
            "pinId": "d20-p01",
            "contextLabel": "Email · Straitswood Transmittal",
            "text": "Emrys Taggart to Straitswood Capital Pte Ltd (Singapore) via Corbiere Lantern Holdings Ltd (Jersey)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d20-p02",
              "contextLabel": "Email · Anonymised metrics & IP veto reminder",
              "text": "Please find attached Stileward Civic Ltd’s Q3 2028 financial summary and anonymised platform KPIs pursuant to Clause 9 of the 2025 Shareholders’ Agreement governing Corbiere Lantern Holdings Ltd’s 28% Class-B preference holding on behalf of Straitswood Capital Pte Ltd (Singapore). As agreed, no client names, household records or system credentials are included."
            },
            {
              "pinId": "d20-p03",
              "contextLabel": "Email · IP-sale veto confirmation",
              "text": "For the avoidance of doubt, no IP licensing or disposal transaction is contemplated this quarter that would engage your Clause 11 IP-sale veto right, and we remain happy to countersign a standard UK customer continuity deed confirming zero overseas data access if a public-sector buyer requests one."
            }
          ]
        }
      ]
    },
    {
      "id": "doc-21",
      "kind": "log",
      "code": "LOG-03",
      "title": "PostgreSQL Row-Level Security & Break-Glass Audit Log",
      "subtitle": "Automated Isolation Suite & Role Permission Dump — November 2028",
      "categoryLabel": "SECURITY LOG",
      "date": "9 Nov 2028",
      "author": "Salim Darbar",
      "systemName": "pg-prod-01.ukw.stileward.example",
      "queryWindowPin": {
        "pinId": "d21-p01",
        "contextLabel": "RLS Audit · Scope",
        "text": "Automated party-isolation regression suite & PostgreSQL role privilege verification — 9 Nov 2028."
      },
      "entries": [
        {
          "pinId": "d21-p02",
          "contextLabel": "RLS Audit · Cross-party isolation test",
          "timestamp": "2028-11-09 04:10:02",
          "actor": "rls-ci-verifier",
          "sourceIp": "10.64.20.9",
          "action": "TEST_CROSS_PARTY_READ",
          "target": "caucus_private (Party A -> Party B)",
          "outcome": "0 ROWS RETURNED (PASS)",
          "detail": "140 automated cross-party SELECT/JOIN tests executed against Dispute #412 and synthetic multi-party fixtures; 140/140 blocked at database engine layer."
        },
        {
          "pinId": "d21-p03",
          "contextLabel": "RLS Audit · EXPORT_PAIR_BUNDLE privilege check",
          "timestamp": "2028-11-09 04:10:15",
          "actor": "rls-ci-verifier",
          "sourceIp": "10.64.20.9",
          "action": "VERIFY_ROLE_GRANTS",
          "target": "role:svc-export-ro",
          "outcome": "PASS (SETTLEMENT_VIEW_ONLY)",
          "detail": "Role svc-export-ro holds SELECT solely on settlement_signed_view; explicit DENY on schema caucus_private and safeguarding_notes."
        },
        {
          "pinId": "d21-p04",
          "contextLabel": "RLS Audit · Support standing access check",
          "timestamp": "2028-11-09 04:10:29",
          "actor": "rls-ci-verifier",
          "sourceIp": "10.64.20.9",
          "action": "VERIFY_SUPPORT_GRANTS",
          "target": "group:stileward-support (3 staff)",
          "outcome": "PASS (0 STANDING READS)",
          "detail": "Zero standing privileges on live case tables; break-glass table shows 0 unapproved elevations in 2028; 2 historical sessions co-signed by client IT + DPO."
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "certificate",
      "code": "CERT-02",
      "title": "CREST Penetration Test Certificate of Attestation",
      "subtitle": "Gorsehill Security Assurance Ltd — Engagement GSA-2028-404",
      "categoryLabel": "TEST CERTIFICATE",
      "date": "16 Oct 2028",
      "author": "Gorsehill Security Assurance Ltd",
      "issuerName": "Gorsehill Security Assurance Ltd (CREST Member)",
      "standardTitle": "Web Application, Multi-Tenant Party Isolation & API Penetration Test",
      "certificateNumberPin": {
        "pinId": "d22-p01",
        "contextLabel": "Pen-Test · Ref",
        "text": "Report Ref. GSA-2028-404 · Main test 25–29 Sep 2028 · Retest 14 Oct 2028 (01:00–04:00 UTC from 203.0.113.42)"
      },
      "registeredEntityPin": {
        "pinId": "d22-p02",
        "contextLabel": "Pen-Test · Client",
        "text": "Stileward Civic Ltd — Mootfolio Platform (Production & Staging API)"
      },
      "scopeStatementPin": {
        "pinId": "d22-p03",
        "contextLabel": "Pen-Test · Scope",
        "text": "Full grey-box testing of PostgreSQL RLS party isolation, EXPORT_PAIR_BUNDLE PDF generator, WebAuthn MFA, break-glass elevation and API authorisation."
      },
      "coveredLocationsPin": {
        "pinId": "d22-p04",
        "contextLabel": "Pen-Test · Outcome",
        "text": "0 Critical, 0 High remaining; 1 High (session cookie flag on staging) and 2 Mediums remediated and verified clean during the 14 Oct 2028 02:14 retest from 203.0.113.42. Zero cross-party caucus leakage achieved."
      },
      "validityDatesPin": {
        "pinId": "d22-p05",
        "contextLabel": "Pen-Test · Validity",
        "text": "Issued 16 October 2028 · Next scheduled annual test October 2029"
      },
      "accreditationNotePin": {
        "pinId": "d22-p06",
        "contextLabel": "Pen-Test · Verification",
        "text": "Verify at attest@gorsehill-security.example quoting GSA-2028-404."
      },
      "signatory": "C. Brodie, Principal Tester (CCT App), Gorsehill Security Assurance Ltd"
    },
    {
      "id": "doc-23",
      "kind": "certificate",
      "code": "CERT-03",
      "title": "UK-West Customer-Managed KMS Key Custody Attestation",
      "subtitle": "Woldvault Sovereign Cloud Ltd — Cryptographic Residency Confirmation",
      "categoryLabel": "CERTIFICATE",
      "date": "3 Nov 2028",
      "author": "Woldvault Sovereign Cloud Ltd",
      "issuerName": "Woldvault Sovereign Cloud Ltd (UK-West HSM Operations)",
      "standardTitle": "FIPS 140-3 Level 3 Customer-Managed Encryption Key Residency",
      "certificateNumberPin": {
        "pinId": "d23-p01",
        "contextLabel": "KMS Cert · Ref",
        "text": "Attestation Ref. WSC-KMS-2028-7741"
      },
      "registeredEntityPin": {
        "pinId": "d23-p02",
        "contextLabel": "KMS Cert · Tenant",
        "text": "Stileward Civic Ltd — Dedicated Woldshire Partnership Vault Key (cmk:woldshire-trial-01)"
      },
      "scopeStatementPin": {
        "pinId": "d23-p03",
        "contextLabel": "KMS Cert · Residency",
        "text": "All database volumes, backups and encrypted document attachments (412 GB target footprint) are wrapped exclusively under customer-revocable HSM keys pinned to UK-West datacentres."
      },
      "coveredLocationsPin": {
        "pinId": "d23-p04",
        "contextLabel": "KMS Cert · Access boundary",
        "text": "Key policy restricts cryptographic unwrap strictly to UK-West Mootfolio runtime roles; zero overseas principals, parent companies or investors hold key policy permissions."
      },
      "validityDatesPin": {
        "pinId": "d23-p05",
        "contextLabel": "KMS Cert · Date",
        "text": "Confirmed 3 November 2028"
      },
      "accreditationNotePin": {
        "pinId": "d23-p06",
        "contextLabel": "KMS Cert · Contact",
        "text": "Verify at compliance@woldvault-cloud.example."
      },
      "signatory": "M. Okafor, Cryptography Operations Lead, Woldvault Sovereign Cloud Ltd"
    },
    {
      "id": "doc-24",
      "kind": "register",
      "code": "PUB-01",
      "title": "Company register",
      "subtitle": "Registered companies with “Stileward” in their name (newest first)",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "13 Nov 2028",
      "author": "Public Sources",
      "headerNotePin": {
        "pinId": "d24-p01",
        "contextLabel": "Public Search · Query",
        "text": "Companies House & UK regulatory notices matching “Stileward” · Sorted newest first · 6 entries."
      },
      "columns": [
        "Latest Filing / Date",
        "Company Name & Number",
        "Registered Details & Public Record"
      ],
      "rows": [
        {
          "rowId": "cr-1",
          "cells": [
            {
              "pinId": "d24-p02",
              "contextLabel": "Registry · 18 Oct 2028",
              "text": "18 Oct 2028"
            },
            {
              "pinId": "d24-p03",
              "contextLabel": "Registry · Stileward Civic",
              "text": "Stileward Civic Ltd (Co. No. 11742908) — Active"
            },
            {
              "pinId": "d24-p04",
              "contextLabel": "Registry · Stileward Civic details",
              "text": "Studio 4, Flaxmill Yard, Norwich NR3 9ZZ. Directors: E. Taggart, N. Bowcott. Confirmation statement notes Class-B preference allotment (28%) to Corbiere Lantern Holdings Ltd (Jersey). Clean regulatory record."
            }
          ]
        },
        {
          "rowId": "cr-2",
          "cells": [
            {
              "pinId": "d24-p05",
              "contextLabel": "Registry · 2 Sep 2028",
              "text": "2 Sep 2028"
            },
            {
              "pinId": "d24-p06",
              "contextLabel": "Registry · Joinery",
              "text": "Stileward Timber & Joinery Ltd (Co. No. 10442190) — Active"
            },
            {
              "pinId": "d24-p07",
              "contextLabel": "Registry · Joinery details",
              "text": "Unit 2, Mill Lane, Shrewsbury. Bespoke oak staircases and sash windows. Accounts up to date."
            }
          ]
        },
        {
          "rowId": "cr-3",
          "cells": [
            {
              "pinId": "d24-p08",
              "contextLabel": "Registry · 14 May 2028",
              "text": "14 May 2028"
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "Registry · Haulage",
              "text": "Stileward Agricultural Haulage Ltd (Co. No. 07319544) — Active"
            },
            {
              "pinId": "d24-p10",
              "contextLabel": "Registry · Haulage details",
              "text": "Fen Road, Spalding. Grain and root-crop transport. Accounts filed."
            }
          ]
        },
        {
          "rowId": "cr-4",
          "cells": [
            {
              "pinId": "d24-p11",
              "contextLabel": "Registry · 18 May 2026",
              "text": "18 May 2026"
            },
            {
              "pinId": "d24-p12",
              "contextLabel": "Registry · Lookalike dissolved",
              "text": "Stileward Civil Recoveries Ltd (Co. No. 08914320) — Dissolved"
            },
            {
              "pinId": "d24-p13",
              "contextLabel": "Registry · Lookalike ICO reprimand",
              "text": "44 Stafford Road, Wolverhampton. Former directors: R. Finch, K. Barlow. Issued ICO reprimand in Feb 2026 for posting unsealed debt-enforcement notices to wrong householders; dissolved May 2026."
            }
          ]
        },
        {
          "rowId": "cr-5",
          "cells": [
            {
              "pinId": "d24-p14",
              "contextLabel": "Registry · 11 Nov 2025",
              "text": "11 Nov 2025"
            },
            {
              "pinId": "d24-p15",
              "contextLabel": "Registry · Cottages",
              "text": "Stileward Holiday Cottages Ltd (Co. No. 09582104) — Active"
            },
            {
              "pinId": "d24-p16",
              "contextLabel": "Registry · Cottages details",
              "text": "The Old Bakehouse, Alnwick. Self-catering holiday lets."
            }
          ]
        },
        {
          "rowId": "cr-6",
          "cells": [
            {
              "pinId": "d24-p17",
              "contextLabel": "Registry · 4 Mar 2024",
              "text": "4 Mar 2024"
            },
            {
              "pinId": "d24-p18",
              "contextLabel": "Registry · Plumbing",
              "text": "Stileward & Sons Plumbing Ltd (Co. No. 06128409) — Dissolved"
            },
            {
              "pinId": "d24-p19",
              "contextLabel": "Registry · Plumbing details",
              "text": "Voluntary strike-off on retirement of founder, Exeter."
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
      "title": "Data Retention, Export & Settlement Memorandum Specification",
      "providerName": "Stileward Civic Ltd",
      "description": "Technical specification for EXPORT_PAIR_BUNDLE and search tokenisation boundaries.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-11",
      "title": "Mootfolio Technical & Security Architecture",
      "providerName": "Stileward Civic Ltd",
      "description": "As-built UK-West architecture showing RLS isolation, KMS key custody and external search.",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-12",
      "title": "Mootfolio Production & Staging SIEM Audit Export",
      "providerName": "Stileward Civic Ltd",
      "description": "Security audit logs covering 02:14 staging probes, Dispute #412 export and search traffic.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-13",
      "title": "Sub-Processor & Critical Component Register",
      "providerName": "Stileward Civic Ltd",
      "description": "Supply chain ledger listing third-party components, team sizes, notice periods and escrow.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-14",
      "title": "Backup & Disaster Recovery Exercise Register",
      "providerName": "Stileward Civic Ltd",
      "description": "Quarterly bare-metal restore drill ledger with dataset sizes and timing outcomes.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-15",
      "title": "Cap-Table & Shareholders’ Agreement Summary",
      "providerName": "Stileward Civic Ltd",
      "description": "Statutory shareholding breakdown including Class-B preference investor rights and data limits.",
      "slotCost": 2
    },
    {
      "id": "req-07",
      "documentId": "doc-16",
      "title": "October 2028 Authorised Change & Security Test Calendar",
      "providerName": "Stileward Civic Ltd",
      "description": "Approved maintenance and external security-testing windows for October 2028.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-17",
      "title": "August 2028 Bare-Metal Restore Script & Timing Log",
      "providerName": "Stileward Civic Ltd",
      "description": "Raw restore runner transcript from the 19 August 2028 quarterly DR exercise.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-18",
      "title": "Stileward October Engineering Sprint Review Minutes",
      "providerName": "Stileward Civic Ltd",
      "description": "Internal engineering minutes covering recovery drills and external search resilience.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-19",
      "title": "Sedgeindex Commercial Terms & Escrow Quote",
      "providerName": "Stileward Civic Ltd",
      "description": "Correspondence with Sheffield search vendor Sedgeindex Ltd on termination notice and escrow.",
      "slotCost": 1
    },
    {
      "id": "req-11",
      "documentId": "doc-20",
      "title": "Q3 Investor Board-Pack Transmittal (Straitswood Capital)",
      "providerName": "Stileward Civic Ltd",
      "description": "Quarterly investor reporting email covering anonymised KPIs and Clause 11 IP veto rights.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-21",
      "title": "PostgreSQL Row-Level Security & Break-Glass Audit Log",
      "providerName": "Stileward Civic Ltd",
      "description": "Automated cross-party isolation test results and database privilege verification.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-22",
      "title": "CREST Penetration Test Certificate of Attestation",
      "providerName": "Gorsehill Security Assurance Ltd",
      "description": "October 2028 CREST retest attestation GSA-2028-404 covering party isolation and APIs.",
      "slotCost": 2
    },
    {
      "id": "req-14",
      "documentId": "doc-23",
      "title": "UK-West Customer-Managed KMS Key Custody Attestation",
      "providerName": "Woldvault Sovereign Cloud Ltd",
      "description": "Cryptographic key residency confirmation for Woldshire’s dedicated HSM key.",
      "slotCost": 1
    },
    {
      "id": "req-15",
      "documentId": "doc-24",
      "title": "Company register",
      "providerName": "Public sources",
      "description": "Registered companies with the supplier’s name in theirs.",
      "slotCost": 1,
      "isPublicSearch": true
    }
  ],
  "midweek": {
    "kind": "late_file",
    "requestId": "req-08",
    "email": {
      "subject": "Engineering has pulled the August restore log from archive",
      "body": [
        "Joanne’s chase worked—Nerys Bowcott has just sent over the raw automated runner log from Stileward’s 19 August bare-metal restore drill. It is on the data room request list with the rest of the papers.",
        "It takes the usual slot for a file of its size. Whether it adds anything to what you already have is for you to judge."
      ]
    }
  },
  "people": [
    {
      "id": "person-01",
      "name": "Philippa Bickersteth",
      "role": "Director",
      "organisation": "Woldshire Mediation & Advice Partnership",
      "location": "The Old Corn Hall, Briggstowe",
      "look": {
        "skin": 1,
        "hair": "waves",
        "tone": "auburn",
        "top": "blazer",
        "colour": "violet",
        "face": "long",
        "specs": "round",
        "extra": "pearls"
      },
      "slotCost": 1,
      "bio": "Has led the fourteen-centre advice and mediation charity for nine years. Calm under budget pressure, fierce about keeping neighbours’ confidential sessions sealed.",
      "openingLine": "Thank you for coming down to Briggstowe. You can hear WOLD-CASE-01 wheezing through the vestry wall if the room goes quiet—ask me anything about the grant or our standing orders.",
      "defaultPinReaction": "I have nothing to add to that particular paper—you will get more from Stileward’s team or Joanne.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-01",
          "d06-p04",
          "d06-p05"
        ],
        "reaction": "I wrote the instruction memo and my note to Malcolm and Joanne. Everything in them reflects the county standing orders accurately."
      },
      "questions": [
        {
          "id": "i01-q1",
          "prompt": "How real is the risk of losing £148,000 if we attach bespoke pre-signature conditions on Friday?",
          "response": "Completely real. Standing Order 14(c) is blunt: I can sign the approved standard contract on Friday—which already carries the County Operational Variation Schedule allowing binding 60-day remedial notices—and lock in £148,000 before 14 December. Attaching bespoke pre-signature conditions pushes the file to the Grants Sub-Committee on 11 January, four weeks after the grant expires. We could ask for a discretionary £40,000 bridge loan, but we would lose the £148,000 capital pot until at least April.",
          "responsePinId": "i01-p01",
          "responseContextLabel": "Interview · Philippa Bickersteth on £148k grant & variation schedule"
        },
        {
          "id": "i01-q2",
          "prompt": "When would you risk the grant and insist on formal pre-signature conditions—or walk away?",
          "response": "If private caucus notes can leak between neighbours, or if an overseas shareholder can touch our residents’ files, we walk away or freeze everything regardless of the grant. If core privacy and security genuinely hold up, and the gaps are commercial continuity or restore-timing items we can enforce inside 60 days under the standard variation schedule, I need you to weigh whether those gaps truly justify forfeiting £148,000.",
          "responsePinId": "i01-p02",
          "responseContextLabel": "Interview · Philippa Bickersteth on risk threshold"
        }
      ],
      "pinReactions": [
        {
          "id": "i01-r1",
          "triggerPinIds": [
            "d11-p16",
            "d13-p07",
            "d13-p08",
            "d13-p10",
            "d13-p11",
            "d18-p03",
            "d19-p02",
            "d19-p03",
            "d19-p05"
          ],
          "reaction": "An external two-person search firm on 30-day notice without escrow is a real continuity worry—though at least they only handle tokenised UUIDs under a signed DPA. Our 60-day variation schedule can compel Sedgeindex escrow after signature, or you may decide it justifies risking the grant for a formal pre-signature clause.",
          "reactionPinId": "i01-p03",
          "reactionContextLabel": "Interview · Philippa Bickersteth weighs Sedgeindex dependency"
        },
        {
          "id": "i01-r2",
          "triggerPinIds": [
            "d15-p12",
            "d15-p13",
            "d15-p14",
            "d15-p15",
            "d20-p02",
            "d20-p03",
            "d24-p04"
          ],
          "reaction": "Emrys should have disclosed a 28% Singapore preference shareholder with an IP-sale veto on the questionnaire. Still, they have zero access to our case files or KMS keys, and we can require a written continuity deed either under the 60-day variation schedule or as a formal pre-signature condition.",
          "reactionPinId": "i01-p04",
          "reactionContextLabel": "Interview · Philippa Bickersteth weighs Straitswood IP veto"
        },
        {
          "id": "i01-r3",
          "triggerPinIds": [
            "d14-p14",
            "d14-p15",
            "d14-p16",
            "d17-p02",
            "d17-p03",
            "d18-p02"
          ],
          "reaction": "Only restoring 1.8 GB when our live migration is 412 GB leaves the 4-hour RTO unproven—no wonder Joanne chased that log. A real 412 GB drill takes three weeks, so we have to weigh compelling it under our 60-day variation schedule against triggering the January sub-committee.",
          "reactionPinId": "i01-p05",
          "reactionContextLabel": "Interview · Philippa Bickersteth weighs synthetic restore drill"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Emrys Taggart",
      "role": "Co-founder & Chief Executive",
      "organisation": "Stileward Civic Ltd",
      "location": "Studio 4, Flaxmill Yard, Norwich",
      "look": {
        "skin": 2,
        "hair": "side",
        "tone": "brown",
        "top": "shirt",
        "colour": "blue",
        "face": "round",
        "beard": "goatee",
        "extra": "lanyard"
      },
      "slotCost": 2,
      "bio": "Former local-government policy officer who co-founded Stileward Civic Ltd in 2018. Proud of Mootfolio’s privacy architecture, slightly sheepish about his 2025 growth-round cap table.",
      "openingLine": "Welcome to Flaxmill Yard—kettle is just boiled. Ask whatever you like about Mootfolio, our ISO audit or the company.",
      "defaultPinReaction": "I have nothing to add to that particular file—Nerys or Ailsa can walk you through the detail.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "doc-05",
          "doc-09",
          "doc-20"
        ],
        "reaction": "Those are my documents—the questionnaire, the org chart, the July board summary and the quarterly investor transmittal."
      },
      "questions": [
        {
          "id": "i02-q1",
          "prompt": "In SAQ Q1.4 you attested that Stileward Civic Ltd is 100% UK-owned by the founders with no overseas investor rights or vetoes. Do you stand by that answer?",
          "response": "We are controlled 72% by Nerys and me in Norwich, every employee is in the UK, and no foreign firm has any say in how we run Mootfolio or touch client data. I answered Q1.4 on operational control—100% UK.",
          "responsePinId": "i02-p01",
          "responseContextLabel": "Interview · Emrys Taggart commits on SAQ Q1.4"
        },
        {
          "id": "i02-q2",
          "prompt": "Why did Arthur Mellis leave so abruptly in July with that terse email?",
          "response": "That is just Arthur’s dry sense of humour! He turned sixty-two, saw us safely through Cairnstone’s ISO 27001 audit with zero non-conformities, handed everything cleanly to Salim over four weeks, and bought a second-hand bookshop in Berwick-upon-Tweed. He sent us a postcard last month saying books never ask for an ISO spreadsheet.",
          "responsePinId": "i02-p02",
          "responseContextLabel": "Interview · Emrys Taggart explains Arthur Mellis retirement"
        }
      ],
      "pinReactions": [
        {
          "id": "i02-r1",
          "triggerPinIds": [
            "d05-p01",
            "d05-p08",
            "d15-p12",
            "d15-p13",
            "d15-p14",
            "d15-p15",
            "d20-p01",
            "d20-p02",
            "d20-p03",
            "d24-p04"
          ],
          "early": {
            "questionId": "i02-q1",
            "reaction": "Our 2025 growth round used a standard passive minority vehicle with zero involvement in day-to-day operations or client data.",
            "reactionPinId": "i02-p03",
            "reactionContextLabel": "Interview · Emrys Taggart (early deflection on Class-B shares)"
          },
          "reaction": "Fair point—I cut a corner on Q1.4 and I should have declared them outright. Straitswood Capital Pte Ltd in Singapore holds 28% Class-B preference shares through Corbiere Lantern Holdings in Jersey. They have a Clause 11 veto if we ever try to sell or license our core IP, and they get an anonymised financial KPI pack each quarter. They have zero access to UK-West servers, keys or client files, and we are happy to execute a written continuity deed confirming zero data access and 12 months’ continuity under the County Variation Schedule.",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Interview · Emrys Taggart admits Straitswood 28% IP veto"
        },
        {
          "id": "i02-r2",
          "triggerPinIds": [
            "d24-p11",
            "d24-p12",
            "d24-p13"
          ],
          "reaction": "Good heavens, no—Stileward Civil Recoveries in Wolverhampton (company 08914320) was a bailiff outfit dissolved in 2026. We are Stileward Civic Ltd, company 11742908 in Norwich, zero connection and clean ICO record.",
          "reactionPinId": "i02-p05",
          "reactionContextLabel": "Interview · Emrys Taggart clarifies Wolverhampton lookalike"
        },
        {
          "id": "i02-r3",
          "triggerPinIds": [
            "d07-p01",
            "d07-p02"
          ],
          "reaction": "Arthur’s parting shot! He passed our Cairnstone ISO audit with zero non-conformities on 5 July, handed over to Salim for four weeks, and retired at sixty-two to open a bookshop in Berwick-upon-Tweed.",
          "reactionPinId": "i02-p06",
          "reactionContextLabel": "Interview · Emrys Taggart reacts to Arthur Mellis email"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Nerys Bowcott",
      "role": "Co-founder & Chief Technology Officer",
      "organisation": "Stileward Civic Ltd",
      "location": "Studio 4, Flaxmill Yard, Norwich",
      "look": {
        "skin": 1,
        "hair": "bob",
        "tone": "black",
        "top": "jumper",
        "colour": "mint",
        "face": "square",
        "specs": "square",
        "extra": "pencil"
      },
      "slotCost": 2,
      "bio": "Database architect who designed Mootfolio’s PostgreSQL Row-Level Security walls from scratch. Meticulous on privacy, frank when engineering shortcuts catch up with sales wording.",
      "openingLine": "Morning—I have the SQL isolation logs and architecture drawings open here. Tell me which part of the stack you want to inspect.",
      "defaultPinReaction": "I have nothing to add to that item.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-10",
          "doc-11",
          "doc-14",
          "doc-16",
          "doc-18"
        ],
        "reaction": "I wrote the export spec, architecture diagram, DR register, October change calendar and Q3 sprint minutes. Everything technical in them is exact."
      },
      "questions": [
        {
          "id": "i03-q1",
          "prompt": "In SAQ Q4.4 and Q5.2 Stileward claims search is self-contained with zero single-firm dependency and that full-volume recovery was verified under 4 hours in August. Is that strictly accurate?",
          "response": "Our platform runs in UK-West with clean backups and fast search, and our August restore drill completed in twenty-eight minutes without a single checksum error.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Interview · Nerys Bowcott commits on search & August DR"
        },
        {
          "id": "i03-q2",
          "prompt": "What actually happened with EXPORT_PAIR_BUNDLE on Dispute #412 and the 02:14 probe from 203.0.113.42?",
          "response": "Both are completely benign. EXPORT_PAIR_BUNDLE runs as database role svc-export-ro, which can only SELECT from settlement_signed_view—it literally has a database DENY on caucus_private, so private notes can never cross parties. And 203.0.113.42 at 02:14 on 14 October was Gorsehill Security Assurance Ltd running their authorised CREST retest under CHG-2028-118; every cross-party probe returned 403.",
          "responsePinId": "i03-p02",
          "responseContextLabel": "Interview · Nerys Bowcott clears EXPORT_PAIR_BUNDLE & 02:14 scan"
        }
      ],
      "pinReactions": [
        {
          "id": "i03-r1",
          "triggerPinIds": [
            "d09-p04",
            "d11-p10",
            "d11-p13",
            "d11-p16",
            "d12-p05",
            "d13-p07",
            "d13-p08",
            "d13-p10",
            "d13-p11",
            "d18-p03",
            "d19-p02",
            "d19-p03",
            "d19-p05"
          ],
          "early": {
            "questionId": "i03-q1",
            "reaction": "Search stays inside UK-West under a signed Article 28 DPA and only ever indexes stemmed tokens and case UUIDs—zero party names or caucus notes leave our database.",
            "reactionPinId": "i03-p03",
            "reactionContextLabel": "Interview · Nerys Bowcott (early deflection on Sedgeindex)"
          },
          "reaction": "Yes—on continuity rather than privacy, SAQ Q4.4 overstated it. Full-text search runs through Sedgeindex Ltd, a two-person specialist firm in Sheffield on 30-day termination terms with no source-code escrow yet, and we have no local fallback search engine. There is no privacy leak—they only see stemmed tokens under a signed DPA—but if they folded tomorrow, search would break until we rebuilt it. Paying their £4,200 escrow quote and signing a 180-day notice addendum takes four weeks.",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Interview · Nerys Bowcott admits Sedgeindex 30-day dependency"
        },
        {
          "id": "i03-r2",
          "triggerPinIds": [
            "d14-p14",
            "d14-p15",
            "d14-p16",
            "d17-p02",
            "d17-p03",
            "d18-p02"
          ],
          "early": {
            "questionId": "i03-q1",
            "reaction": "Our automated quarterly restore pipeline verified SHA-256 database integrity in UK-West Zone B with zero errors.",
            "reactionPinId": "i03-p06",
            "reactionContextLabel": "Interview · Nerys Bowcott (early deflection on restore size)"
          },
          "reaction": "Caught us on the dataset size. The 28-minute August restore ran on our 200-case synthetic seed (1.8 GB) to save staging IOPS charges, not on a 412 GB / 18,400-case production replica. Our backup checksums and UK-West HSM key custody are solid, but we genuinely have not timed a full 412 GB bare-metal restore against the 4-hour RTO yet. We can run and document that full-scale drill inside 30 days for about £380 of cloud compute.",
          "reactionPinId": "i03-p05",
          "reactionContextLabel": "Interview · Nerys Bowcott admits synthetic-only 1.8 GB DR drill"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Salim Darbar",
      "role": "Data Protection Officer",
      "organisation": "Stileward Civic Ltd",
      "location": "Studio 4, Flaxmill Yard, Norwich",
      "look": {
        "skin": 4,
        "hair": "short",
        "tone": "black",
        "top": "suit",
        "colour": "grey",
        "face": "long",
        "specs": "round",
        "beard": "stubble"
      },
      "slotCost": 1,
      "bio": "Joined Stileward in June 2028 after a four-week handover with Arthur Mellis. Methodical, independent-minded and proud of Mootfolio’s privacy controls.",
      "openingLine": "Hello—Salim Darbar. Happy to walk you through our RLS privacy tests, KMS key custody or Arthur’s handover.",
      "defaultPinReaction": "I have nothing to add to that particular record.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-03",
          "doc-21"
        ],
        "reaction": "I maintain the Party-Separation Policy and the PostgreSQL RLS and break-glass audit logs. Every line is verified by automated tests."
      },
      "questions": [
        {
          "id": "i04-q1",
          "prompt": "Did Arthur Mellis leave over a concealed privacy or compliance failure?",
          "response": "Not at all—I shadowed him for four full weeks through the Cairnstone ISO 27001 audit, which passed with zero non-conformities on 5 July. Arthur is sixty-two and had been talking about his Berwick-upon-Tweed bookshop for two years; his farewell email was just Arthur being gloriously grumpy about spreadsheets.",
          "responsePinId": "i04-p01",
          "responseContextLabel": "Interview · Salim Darbar clears Arthur Mellis departure"
        },
        {
          "id": "i04-q2",
          "prompt": "Can Stileward support engineers or external shareholders ever read Woldshire’s mediation files?",
          "response": "Never. Support staff have zero standing privileges on production case tables—any emergency break-glass needs live co-signing from Joanne Skelhorn and me. All 412 GB of migrated files will sit under Woldshire’s customer-managed KMS key in UK-West, and no external shareholder has any technical or contractual right to access data or compel transfers.",
          "responsePinId": "i04-p02",
          "responseContextLabel": "Interview · Salim Darbar confirms zero standing access & KMS boundary"
        }
      ],
      "pinReactions": [
        {
          "id": "i04-r1",
          "triggerPinIds": [
            "d08-p03",
            "d10-p05",
            "d11-p14",
            "d12-p03",
            "d21-p02",
            "d21-p03",
            "d22-p04"
          ],
          "reaction": "Dispute #412’s EXPORT_PAIR_BUNDLE only touched settlement_signed_view—two jointly signed paragraphs about trimming the leylandii hedge to six feet. Our automated RLS suite ran 140 cross-party isolation checks that morning and blocked every single attempt at caucus_private.",
          "reactionPinId": "i04-p03",
          "reactionContextLabel": "Interview · Salim Darbar confirms Dispute #412 caucus isolation"
        },
        {
          "id": "i04-r2",
          "triggerPinIds": [
            "d07-p01",
            "d07-p02"
          ],
          "reaction": "That was Arthur on his last afternoon—four weeks of thorough handover, zero Cairnstone ISO findings, and straight off to Berwick-upon-Tweed to price second-hand paperbacks.",
          "reactionPinId": "i04-p04",
          "reactionContextLabel": "Interview · Salim Darbar reacts to Arthur Mellis note"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Malcolm Birtwistle",
      "role": "Volunteer Lead Mediator",
      "organisation": "Woldshire Mediation & Advice Partnership",
      "location": "Mediation Room B, The Old Corn Hall",
      "look": {
        "skin": 1,
        "hair": "badger",
        "tone": "white",
        "top": "waistcoat",
        "colour": "green",
        "face": "round",
        "specs": "half",
        "bowTie": true,
        "lines": true
      },
      "slotCost": 1,
      "bio": "Retired magistrate who has mediated Woldshire boundary and neighbour disputes for eleven years. Writes all minutes in dark green ink and guards private caucus confidentiality like crown jewels.",
      "openingLine": "Take the chair by the window—the radiator clicks in the corner. Tell me plainly: if two neighbours sit on either side of my table, can Mootfolio keep their private words apart?",
      "defaultPinReaction": "I have nothing to add to that—I know neighbour law and fountain pens, not server racks.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-08"
        ],
        "reaction": "Those are my committee minutes, copied cleanly from the green-ink book."
      },
      "questions": [
        {
          "id": "i05-q1",
          "prompt": "What matters most to your volunteer mediators when choosing whether to move onto Mootfolio?",
          "response": "First, absolute separation between Party A and Party B—if one neighbour ever read what the other confessed in private caucus, mediation across Woldshire would die overnight. Second, reliable search across eighteen thousand archived households so we spot repeat boundary or debt cases before people sit down together. If Mootfolio’s privacy walls are watertight, I will happily live with sorting out a search escrow inside sixty days rather than watching our 2013 box die in January.",
          "responsePinId": "i05-p01",
          "responseContextLabel": "Interview · Malcolm Birtwistle on privacy vs continuity priorities"
        }
      ],
      "pinReactions": [
        {
          "id": "i05-r1",
          "triggerPinIds": [
            "d12-p03",
            "d21-p02",
            "d21-p03",
            "d22-p04"
          ],
          "reaction": "Splendid! So EXPORT_PAIR_BUNDLE only produces the jointly signed hedge agreement, and both the database engine and a CREST tester proved private caucus notes cannot cross the table. That lifts a great weight off my committee.",
          "reactionPinId": "i05-p02",
          "reactionContextLabel": "Interview · Malcolm Birtwistle reassured on caucus privacy"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Joanne Skelhorn",
      "role": "IT & Premises Co-ordinator",
      "organisation": "Woldshire Mediation & Advice Partnership",
      "location": "The Old Corn Hall, Briggstowe",
      "look": {
        "skin": 2,
        "hair": "fringe",
        "tone": "blond",
        "top": "cardigan",
        "colour": "mustard",
        "face": "round",
        "extra": "lanyard"
      },
      "slotCost": 1,
      "bio": "Nurses the Partnership’s 2013 Windows Server 2012 box across fourteen advice centres. Practical, sleep-deprived and sharply observant about backup sizes and log timestamps.",
      "openingLine": "Quiet—if I breathe too hard on WOLD-CASE-01 Drive 2 might blink red. What do you want to check about the migration or Stileward’s logs?",
      "defaultPinReaction": "I have nothing further to add to that particular paper.",
      "ownWork": {
        "sourceOrPinIds": [],
        "reaction": "I have not authored any of the formal packs—just raised the server warnings in Malcolm’s minutes."
      },
      "questions": [
        {
          "id": "i06-q1",
          "prompt": "How long can WOLD-CASE-01 realistically survive if we lose the £148,000 grant and have to delay past December?",
          "response": "Honestly? It is on borrowed time. Windows Server 2012 has had zero patches since October 2026, Drive 2 went amber on 4 November, and you cannot buy matching SAS spares any more. If we lose the £148,000 grant over paperwork we can enforce in sixty days under the standard variation schedule, I will spend winter praying Drive 1 holds while we beg the county for a £40,000 stopgap.",
          "responsePinId": "i06-p01",
          "responseContextLabel": "Interview · Joanne Skelhorn on WOLD-CASE-01 winter fragility"
        },
        {
          "id": "i06-q2",
          "prompt": "Why did you chase Nerys for the raw August bare-metal restore log?",
          "response": "Because twenty-eight minutes sounded suspiciously fast for four hundred and twelve gigabytes of scanned landlord letters and mediation PDFs! I wanted to see whether they actually restored eighteen thousand files or just a tiny toy database.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Interview · Joanne Skelhorn questions 28-minute restore timing"
        }
      ],
      "pinReactions": [
        {
          "id": "i06-r1",
          "triggerPinIds": [
            "d14-p14",
            "d14-p15",
            "d14-p16",
            "d17-p02",
            "d17-p03",
            "d18-p02"
          ],
          "reaction": "Ha! I knew it—1.8 gigabytes, two hundred synthetic cases! Mind you, their backups and UK-West KMS custody are sound, and a real 412 GB drill takes three weeks and £380 of cloud compute. We can easily compel that inside 30 days under the County Variation Schedule without throwing away £148,000—though I would not blame anyone for wanting it nailed down in writing.",
          "reactionPinId": "i06-p03",
          "reactionContextLabel": "Interview · Joanne Skelhorn reacts to 1.8 GB synthetic restore"
        },
        {
          "id": "i06-r2",
          "triggerPinIds": [
            "d12-p02",
            "d16-p07",
            "d16-p09",
            "d22-p01",
            "d22-p04"
          ],
          "reaction": "Good—so 203.0.113.42 at 02:14 was Gorsehill’s authorised CREST retest under CHG-2028-118, and every probe hit a 403 wall. One big worry crossed straight off my list.",
          "reactionPinId": "i06-p04",
          "reactionContextLabel": "Interview · Joanne Skelhorn reassured on 02:14 CREST retest"
        },
        {
          "id": "i06-r3",
          "triggerPinIds": [
            "d11-p10",
            "d11-p16",
            "d12-p05",
            "d13-p07",
            "d13-p10",
            "d13-p11"
          ],
          "reaction": "That explains the 184-millisecond hop I saw on trial search! Glad Sedgeindex only gets stemmed tokens under a signed DPA, though 30-day termination with no escrow on a two-person firm definitely needs sorting.",
          "reactionPinId": "i06-p05",
          "reactionContextLabel": "Interview · Joanne Skelhorn reacts to Sedgeindex hop"
        }
      ]
    },
    {
      "id": "person-07",
      "name": "Ailsa MacFadyen",
      "role": "Finance & Commercial Lead",
      "organisation": "Stileward Civic Ltd",
      "location": "Studio 4, Flaxmill Yard, Norwich",
      "look": {
        "skin": 1,
        "hair": "bun",
        "tone": "grey",
        "top": "coat",
        "colour": "navy",
        "face": "long",
        "specs": "half",
        "lines": true
      },
      "slotCost": 2,
      "bio": "Chartered accountant managing Stileward’s supplier contracts, investor reporting and county framework schedules. Precise with dates, clauses and pound signs.",
      "openingLine": "Good afternoon—Ailsa MacFadyen. I keep the cap table, the sub-processor register and the county contract schedules straight. How can I help?",
      "defaultPinReaction": "I have nothing to add to that particular paper.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-13",
          "doc-15",
          "d19-p04",
          "d19-p05"
        ],
        "reaction": "I prepared the sub-processor register, the cap-table summary and that commercial email to Emrys. Every figure matches our statutory books."
      },
      "questions": [
        {
          "id": "i07-q1",
          "prompt": "Does the standard County Operational Variation Schedule already bind Stileward to fix commercial or testing gaps after signature?",
          "response": "Yes—Clause 14 of the County Operational Variation Schedule we have already initialled entitles Woldshire to serve binding 60-day remedial notices post-signature, backed by fee suspension and penalty-free exit if we miss any agreed milestone.",
          "responsePinId": "i07-p01",
          "responseContextLabel": "Interview · Ailsa MacFadyen explains binding 60-day variation schedule"
        },
        {
          "id": "i07-q2",
          "prompt": "If Woldshire raises third-party continuity or shareholder-governance items after signature, how fast can your commercial team turn them round?",
          "response": "Routine sub-processor addenda, escrow arrangements or investor continuity deeds typically take three to four weeks once instructed, and we absorb standard compliance administration fees inside our hosting margin.",
          "responsePinId": "i07-p02",
          "responseContextLabel": "Interview · Ailsa MacFadyen confirms commercial turnaround"
        }
      ],
      "pinReactions": [
        {
          "id": "i07-r1",
          "triggerPinIds": [
            "d13-p07",
            "d13-p08",
            "d13-p10",
            "d13-p11",
            "d18-p03",
            "d19-p02",
            "d19-p03",
            "d19-p05"
          ],
          "reaction": "Yes, I deferred Sedgeindex’s £4,200 escrow quote until after award to watch cashflow, which was penny-wise when Q4.4 claimed zero single-firm dependency. Whether Woldshire instructs us via the 60-day variation schedule after signing or insists on a formal condition, we can execute both the full source escrow and the 180-day notice extension inside four weeks and absorb the fee.",
          "reactionPinId": "i07-p03",
          "reactionContextLabel": "Interview · Ailsa MacFadyen acknowledges deferred Sedgeindex escrow"
        },
        {
          "id": "i07-r2",
          "triggerPinIds": [
            "d15-p12",
            "d15-p13",
            "d15-p14",
            "d15-p15",
            "d20-p02",
            "d20-p03",
            "d24-p04"
          ],
          "reaction": "Corbiere Lantern and Straitswood Capital’s Jersey counsel confirmed in October they will countersign a standard UK public-sector continuity and zero-data-access deed inside three weeks—no operational rights or data access are involved.",
          "reactionPinId": "i07-p04",
          "reactionContextLabel": "Interview · Ailsa MacFadyen confirms 3-week investor deed turnaround"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "EXPORT_PAIR_BUNDLE leaks Party A’s private mediation caucus notes to Party B during settlement generation"
      },
      {
        "id": "c-02",
        "text": "Mootfolio’s full-text search depends on an external two-person micro-vendor (Sedgeindex Ltd) on 30-day notice terms with no source-code escrow"
      },
      {
        "id": "c-03",
        "text": "Stileward Civic Ltd received an ICO reprimand in February 2026 for misaddressed debt-enforcement notices"
      },
      {
        "id": "c-04",
        "text": "An undisclosed Singapore investor (Straitswood Capital Pte Ltd, via Jersey SPV Corbiere Lantern) holds 28% preference shares with an IP-sale veto"
      },
      {
        "id": "c-05",
        "text": "An unauthorised external attacker breached Mootfolio’s staging API at 02:14 on 14 October 2028 from 203.0.113.42"
      },
      {
        "id": "c-06",
        "text": "Stileward’s August 2028 bare-metal restore drill tested only a 200-case synthetic seed (1.8 GB), leaving the 4-hour RTO unproven at 18,400-case / 412 GB scale"
      },
      {
        "id": "c-07",
        "text": "Former compliance officer Arthur Mellis resigned abruptly in July 2028 to avoid signing off a failed ISO 27001 audit"
      },
      {
        "id": "c-08",
        "text": "Stileward support engineers hold standing read access to live mediation files without client approval"
      },
      {
        "id": "c-09",
        "text": "Woldshire’s encryption keys are replicated to Singapore under Straitswood Capital’s administrative control"
      },
      {
        "id": "c-10",
        "text": "Sedgeindex Ltd processes unencrypted private caucus notes and party names without a UK GDPR Article 28 DPA"
      },
      {
        "id": "c-11",
        "text": "Stileward Civic Ltd’s ISO/IEC 27001:2022 certificate from Cairnstone Certification UK Ltd has lapsed"
      },
      {
        "id": "c-12",
        "text": "Gorsehill Security Assurance Ltd found unresolved critical cross-party data leaks during its October 2028 test"
      },
      {
        "id": "c-13",
        "text": "Mootfolio stores household advice files outside the United Kingdom"
      },
      {
        "id": "c-14",
        "text": "PostgreSQL Row-Level Security is disabled on the production mediation database"
      },
      {
        "id": "c-15",
        "text": "The legacy server WOLD-CASE-01 remains fully supported by its vendor until 2030"
      },
      {
        "id": "c-16",
        "text": "Stileward Civic Ltd has no UK GDPR Article 28 contract with its UK-West cloud provider"
      },
      {
        "id": "c-17",
        "text": "The County Grants Sub-Committee meets weekly so bespoke conditions carry zero grant risk"
      },
      {
        "id": "c-18",
        "text": "Stileward’s quarterly investor board pack includes raw household names and mediation transcripts"
      },
      {
        "id": "c-19",
        "text": "Mediators share a single collective password without multi-factor authentication"
      },
      {
        "id": "c-20",
        "text": "Stileward Civic Ltd refused to accept the County Operational Variation Schedule"
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "The RLS audit log, architecture diagram and SIEM log confirm EXPORT_PAIR_BUNDLE runs as role svc-export-ro reading only settlement_signed_view with explicit DENY on caucus_private"
      },
      {
        "id": "e-02",
        "text": "Companies House records show the 2026 ICO reprimand belonged to dissolved Wolverhampton bailiff firm Stileward Civil Recoveries Ltd (08914320), not Stileward Civic Ltd (11742908) in Norwich"
      },
      {
        "id": "e-03",
        "text": "SAQ Q4.4 claims self-contained search with zero single-firm dependency, while the architecture diagram, sub-processor register and October emails show external search on two-person Sedgeindex Ltd (198.51.100.31) with 30-day termination and no escrow"
      },
      {
        "id": "e-04",
        "text": "Change ticket CHG-2028-118 and CREST certificate GSA-2028-404 prove 203.0.113.42 at 02:14 on 14 October was Gorsehill Security Assurance Ltd’s authorised retest, blocked cleanly"
      },
      {
        "id": "e-05",
        "text": "The ISO certificate and July board summary prove Arthur Mellis passed Cairnstone’s audit with zero non-conformities and retired at 62 to open a Berwick-upon-Tweed bookshop"
      },
      {
        "id": "e-06",
        "text": "The RLS audit log and SIEM log confirm Stileward support holds zero standing read privileges and break-glass requires dual client IT + DPO co-signing"
      },
      {
        "id": "e-07",
        "text": "SAQ Q1.4 claims 100% UK founder ownership with no overseas investor rights, while the cap-table summary, org chart footnotes and Q3 investor email show Straitswood Capital Pte Ltd (Singapore via Jersey SPV Corbiere Lantern) holding 28% Class-B preference shares with an IP-sale veto"
      },
      {
        "id": "e-08",
        "text": "Woldvault Sovereign Cloud Ltd attestation WSC-KMS-2028-7741 and SIEM audits prove Woldshire’s HSM keys stay strictly in UK-West with zero overseas or investor access"
      },
      {
        "id": "e-09",
        "text": "The sub-processor register and SIEM export confirm Sedgeindex Ltd operates under a signed Art. 28 DPA in UK-West receiving stemmed keyword tokens and opaque UUIDs only"
      },
      {
        "id": "e-10",
        "text": "Cairnstone certificate CCUK-27001-2028-119 is valid from 12 July 2028 to 11 July 2031 with zero non-conformities"
      },
      {
        "id": "e-11",
        "text": "Gorsehill CREST attestation GSA-2028-404 confirms zero Critical/High findings remaining and zero cross-party leakage achieved"
      },
      {
        "id": "e-12",
        "text": "SAQ Q5.2 claims full-volume production restore was verified under 4 hours in August, while the DR register, October sprint minutes and raw August restore log prove only a 200-case 1.8 GB synthetic seed was restored rather than 412 GB / 18,400 cases"
      },
      {
        "id": "e-13",
        "text": "Engineering sprint minutes and Sedgeindex’s email confirm no local search fallback exists and £4,200 escrow plus 180-day notice can be completed within 4–8 weeks"
      },
      {
        "id": "e-14",
        "text": "The shareholders’ agreement summary and Q3 transmittal confirm Straitswood receives only anonymised KPIs and holds zero operational or data access rights"
      },
      {
        "id": "e-15",
        "text": "The raw August restore log shows --synthetic-only skipped the live production dataset, leaving full-scale RTO unmeasured"
      },
      {
        "id": "e-16",
        "text": "County Grants Standing Order 14 confirms bespoke pre-signature conditions delay approval to 11 January 2029, forfeiting the £148,000 grant expiring 14 December 2028"
      },
      {
        "id": "e-17",
        "text": "The County Operational Variation Schedule already initialled by Stileward allows binding 60-day remedial notices post-signature"
      },
      {
        "id": "e-18",
        "text": "Committee minutes confirm legacy server WOLD-CASE-01 lost vendor patches in October 2026 and already has an amber RAID drive warning"
      },
      {
        "id": "e-19",
        "text": "Emrys Taggart’s October investor email and Ailsa MacFadyen’s interview confirm Corbiere Lantern and Straitswood will countersign a UK continuity and zero-data-access deed within three weeks"
      },
      {
        "id": "e-20",
        "text": "The automated RLS regression suite passed 140 of 140 cross-party isolation checks on Dispute #412 and multi-party fixtures"
      },
      {
        "id": "e-21",
        "text": "Nerys Bowcott confirmed a genuine 412 GB bare-metal restore drill takes three weeks and £380 of temporary UK-West compute"
      },
      {
        "id": "e-22",
        "text": "Companies House confirmation statement for 11742908 publicly records the 28% Class-B preference allotment to Corbiere Lantern Holdings Ltd (Jersey)"
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Confidential private caucus notes from one neighbour could be exposed directly to the opposing party during settlement export"
      },
      {
        "id": "m-02",
        "text": "An external attacker could harvest household safeguarding files from the staging API"
      },
      {
        "id": "m-03",
        "text": "If the two-person search micro-vendor folds or serves 30-day termination notice, advisers across 14 centres lose full-text case search across 18,400 files with no local fallback or source escrow"
      },
      {
        "id": "m-04",
        "text": "An active ICO enforcement action could halt Stileward’s trading mid-migration"
      },
      {
        "id": "m-05",
        "text": "Overseas investors could decrypt and export Woldshire’s confidential mediation vault directly"
      },
      {
        "id": "m-06",
        "text": "Unmonitored support engineers could browse vulnerable residents’ domestic dispute notes at will"
      },
      {
        "id": "m-07",
        "text": "An undisclosed overseas preference shareholder holding an IP-sale veto could complicate future platform ownership, transfer or continuity if Stileward restructures—even though it holds no live data access"
      },
      {
        "id": "m-08",
        "text": "Loss of ISO 27001 certification would immediately invalidate the county capital grant"
      },
      {
        "id": "m-09",
        "text": "Raw household names and mental-health disclosures would be shared unlawfully with Sedgeindex Ltd without a DPA"
      },
      {
        "id": "m-10",
        "text": "A concealed compliance crisis behind the former DPO’s exit would invalidate the entire security assessment"
      },
      {
        "id": "m-11",
        "text": "Critical unpatched web vulnerabilities would permit trivial account takeover across all 14 centres"
      },
      {
        "id": "m-12",
        "text": "Without a timed full-scale 412 GB restore drill, recovery after a major outage could breach the 4-hour RTO and disrupt urgent debt, housing and mediation appointments"
      },
      {
        "id": "m-13",
        "text": "Household advice records would be transferred unlawfully outside UK jurisdiction for daily storage"
      },
      {
        "id": "m-14",
        "text": "Shared mediator logins would destroy audit attribution on safeguarding referrals"
      },
      {
        "id": "m-15",
        "text": "Board packs sent abroad would disclose named local residents’ financial hardship statements"
      },
      {
        "id": "m-16",
        "text": "Disabling settlement PDF exports would force fourteen advice centres back to handwritten agreements"
      },
      {
        "id": "m-17",
        "text": "Blocking the CREST retest IP would leave future annual penetration tests unable to validate fixes"
      },
      {
        "id": "m-18",
        "text": "Delaying migration past winter risks catastrophic loss of 18,400 files on the failing 2013 vestry server"
      }
    ]
  },
  "clauses": [
    {
      "id": "cl-01",
      "text": "Ask Stileward Civic Ltd to mention any future search-engine supplier changes at the annual user group."
    },
    {
      "id": "cl-02",
      "text": "Block IP address 203.0.113.42 permanently and instruct an unscheduled repeat of the October 2028 penetration test."
    },
    {
      "id": "cl-03",
      "text": "Disable the EXPORT_PAIR_BUNDLE function permanently so signed settlement memoranda cannot be generated electronically."
    },
    {
      "id": "cl-04",
      "text": "Encourage Stileward Civic Ltd to keep routine backups under review during the contract term."
    },
    {
      "id": "cl-05",
      "text": "Execute a three-party source-code escrow agreement with Sedgeindex Ltd and extend its termination notice from 30 to 180 days within 60 days."
    },
    {
      "id": "cl-06",
      "text": "Obtain a written deed from Corbiere Lantern Holdings Ltd and Straitswood Capital Pte Ltd confirming zero data access and 12 months’ continuity if IP ownership changes within 30 days."
    },
    {
      "id": "cl-07",
      "text": "Require Stileward Civic Ltd to settle the 2026 ICO reprimand issued to Stileward Civil Recoveries Ltd before contract signature."
    },
    {
      "id": "cl-08",
      "text": "Run and deliver a timed bare-metal restore drill on a full 412 GB production-scale copy (18,400 cases) meeting the 4-hour RTO within 30 days."
    }
  ],
  "encodedSolution": "dd1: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"
};
