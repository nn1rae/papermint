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
    ],
    "finalDayLabels": ["09:00 MORNING", "13:00 AFTERNOON", "16:30 EVENING"]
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
          "pinId": "d12-p07",
          "contextLabel": "LOG-01 · Row 01",
          "timestamp": "2028-10-14 02:00:01",
          "actor": "staging-monitor",
          "sourceIp": "10.64.20.9",
          "action": "GET /health",
          "target": "staging-api.stileward.example",
          "outcome": "200 OK",
          "detail": "latency=83ms · queue=0"
        },
        {
          "pinId": "d12-p02",
          "contextLabel": "LOG-01 · Row 02",
          "timestamp": "2028-10-14 02:14:09",
          "actor": "unauthenticated",
          "sourceIp": "203.0.113.42",
          "action": "API_AUTH_PROBE",
          "target": "staging-api.stileward.example",
          "outcome": "403 BLOCKED (AUTHZ_OK)",
          "detail": "Matched maintenance window CHG-2028-118; 28 cross-party IDOR requests rejected with HTTP 403."
        },
        {
          "pinId": "d12-p08",
          "contextLabel": "LOG-01 · Row 03",
          "timestamp": "2028-10-14 03:00:01",
          "actor": "staging-monitor",
          "sourceIp": "10.64.20.9",
          "action": "GET /health",
          "target": "staging-api.stileward.example",
          "outcome": "200 OK",
          "detail": "latency=76ms · queue=0"
        },
        {
          "pinId": "d12-p09",
          "contextLabel": "LOG-01 · Row 04",
          "timestamp": "2028-11-09 15:22:16",
          "actor": "svc-export-ro",
          "sourceIp": "10.64.10.24",
          "action": "LOAD_TEMPLATE",
          "target": "settlement.pdf",
          "outcome": "OK",
          "detail": "paper=A4 · fonts=4/4"
        },
        {
          "pinId": "d12-p03",
          "contextLabel": "LOG-01 · Row 05",
          "timestamp": "2028-11-09 15:22:18",
          "actor": "svc-export-ro",
          "sourceIp": "10.64.10.24",
          "action": "EXPORT_PAIR_BUNDLE",
          "target": "dispute:412 (leylandii hedge)",
          "outcome": "200 OK (SETTLEMENT_ONLY)",
          "detail": "settlement_signed_view · signed paragraphs=2 · caucus_private queries=0 · RLS verified · Party A and Party B PDFs identical"
        },
        {
          "pinId": "d12-p04",
          "contextLabel": "LOG-01 · Row 06",
          "timestamp": "2028-11-09 16:05:44",
          "actor": "support.gtarnham",
          "sourceIp": "10.64.30.12",
          "action": "DB_READ_ATTEMPT",
          "target": "schema:caucus_private",
          "outcome": "DENIED_NO_BREAKGLASS",
          "detail": "Support check · standing reads=0 · live mediation data requires dual-approval break-glass token"
        },
        {
          "pinId": "d12-p10",
          "contextLabel": "LOG-01 · Row 07",
          "timestamp": "2028-11-10 06:00:04",
          "actor": "svc-search-bridge",
          "sourceIp": "10.64.10.20",
          "action": "GET /health",
          "target": "198.51.100.31 (api.sedgeindex.example)",
          "outcome": "200 OK",
          "detail": "latency=122ms · queue=0"
        },
        {
          "pinId": "d12-p05",
          "contextLabel": "LOG-01 · Row 08",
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
          "contextLabel": "LOG-01 · Row 09",
          "timestamp": "2028-11-10 12:00:00",
          "actor": "kms-audit-cron",
          "sourceIp": "10.64.40.8",
          "action": "KEY_RESIDENCY_VERIFY",
          "target": "cmk:woldshire-trial-01",
          "outcome": "PASS (UK-WEST ONLY)",
          "detail": "UK-West HSM operations=100% · cross-region replicas=0 · external/investor IAM principals=0"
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
          "pinId": "d17-p04",
          "contextLabel": "LOG-02 · Row 01",
          "timestamp": "2028-08-19 05:59:47",
          "actor": "dr-cron-runner",
          "sourceIp": "10.64.50.14",
          "action": "CHECK_VOLUME",
          "target": "ukw-zone-b-standby",
          "outcome": "OK",
          "detail": "free_gb=812 · write_test=OK"
        },
        {
          "pinId": "d17-p02",
          "contextLabel": "LOG-02 · Row 02",
          "timestamp": "2028-08-19 06:00:04",
          "actor": "dr-cron-runner",
          "sourceIp": "10.64.50.14",
          "action": "SELECT_BACKUP_ARCHIVE",
          "target": "s3://ukw-dr-sandbox/seed_200_cases.dump",
          "outcome": "OK (1.8 GB)",
          "detail": "dataset=UAT-SEED-200 · cases=200 · flag=--synthetic-only · prod_snapshot_gb=390 · skipped=true"
        },
        {
          "pinId": "d17-p05",
          "contextLabel": "LOG-02 · Row 03",
          "timestamp": "2028-08-19 06:00:11",
          "actor": "dr-cron-runner",
          "sourceIp": "10.64.50.14",
          "action": "CHECK_MANIFEST",
          "target": "ukw-zone-b-standby",
          "outcome": "OK",
          "detail": "format=custom · checksum=match"
        },
        {
          "pinId": "d17-p06",
          "contextLabel": "LOG-02 · Row 04",
          "timestamp": "2028-08-19 06:22:17",
          "actor": "dr-cron-runner",
          "sourceIp": "10.64.50.14",
          "action": "BUILD_INDEX",
          "target": "ukw-zone-b-standby",
          "outcome": "OK",
          "detail": "workers=4 · errors=0"
        },
        {
          "pinId": "d17-p03",
          "contextLabel": "LOG-02 · Row 05",
          "timestamp": "2028-08-19 06:28:19",
          "actor": "dr-cron-runner",
          "sourceIp": "10.64.50.14",
          "action": "PG_RESTORE_COMPLETE",
          "target": "ukw-zone-b-standby",
          "outcome": "PASS (28m 15s)",
          "detail": "sha256_parity=OK · restored_gb=1.8 · elapsed=1695s · attachment_blob_restore=SKIPPED · full_scale_benchmark=NOT_RUN"
        },
        {
          "pinId": "d17-p07",
          "contextLabel": "LOG-02 · Row 06",
          "timestamp": "2028-08-19 06:28:21",
          "actor": "dr-cron-runner",
          "sourceIp": "10.64.50.14",
          "action": "CLOSE_SESSION",
          "target": "ukw-zone-b-standby",
          "outcome": "OK",
          "detail": "connections=0 · log_flushed=true"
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
          "subject": "Re: Subscription terms",
          "headerPin": {
            "pinId": "d19-p01",
            "contextLabel": "Email · Sedgeindex Terms",
            "text": "Martin Cloughside, Co-director, Sedgeindex Ltd · Subscription terms"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Email · Two-person firm & 30-day notice",
              "text": "The Sheffield team of two operates the UK-West indexing cluster. Either party may terminate the standard subscription for convenience on 30 days’ notice. No source code is held in escrow for Stileward."
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Email · Escrow & 180-day option",
              "text": "The Article 28 agreement is signed. We receive only stemmed tokens and case UUIDs. Three-party escrow of the complete index-builder source and build scripts with a 180-day notice amendment costs £4,200 per year. Allow four weeks for execution."
            }
          ]
        },
        {
          "messageId": "m2",
          "from": "Ailsa MacFadyen <a.macfadyen@stileward.example>",
          "to": "Emrys Taggart <e.taggart@stileward.example>",
          "sentAt": "24 Oct 2028, 11:05",
          "subject": "Fwd: Subscription terms",
          "headerPin": {
            "pinId": "d19-p04",
            "contextLabel": "Email · Ailsa Forward",
            "text": "Ailsa MacFadyen to Emrys Taggart · Fwd: Subscription terms"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p05",
              "contextLabel": "Email · Budget deferral",
              "text": "Defer the £4,200 commitment until Woldshire signs unless required by the County Variation Schedule or special conditions. Completion within 60 days is feasible once revenue is received."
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
          "pinId": "d21-p05",
          "contextLabel": "LOG-03 · Row 01",
          "timestamp": "2028-11-09 04:09:58",
          "actor": "rls-ci-verifier",
          "sourceIp": "10.64.20.9",
          "action": "LOAD_FIXTURES",
          "target": "uk-west test database",
          "outcome": "PASS",
          "detail": "Schema version match. Foreign keys valid."
        },
        {
          "pinId": "d21-p02",
          "contextLabel": "LOG-03 · Row 02",
          "timestamp": "2028-11-09 04:10:02",
          "actor": "rls-ci-verifier",
          "sourceIp": "10.64.20.9",
          "action": "TEST_CROSS_PARTY_READ",
          "target": "caucus_private (Party A -> Party B)",
          "outcome": "0 ROWS RETURNED (PASS)",
          "detail": "Dispute #412 and synthetic multi-party fixtures · cross-party SELECT/JOIN blocked by database 140/140"
        },
        {
          "pinId": "d21-p06",
          "contextLabel": "LOG-03 · Row 03",
          "timestamp": "2028-11-09 04:10:08",
          "actor": "rls-ci-verifier",
          "sourceIp": "10.64.20.9",
          "action": "ROLLBACK",
          "target": "test transactions",
          "outcome": "PASS",
          "detail": "Open transactions 0."
        },
        {
          "pinId": "d21-p03",
          "contextLabel": "LOG-03 · Row 04",
          "timestamp": "2028-11-09 04:10:15",
          "actor": "rls-ci-verifier",
          "sourceIp": "10.64.20.9",
          "action": "VERIFY_ROLE_GRANTS",
          "target": "role:svc-export-ro",
          "outcome": "PASS (SETTLEMENT_VIEW_ONLY)",
          "detail": "SELECT on settlement_signed_view only · no access to caucus_private or safeguarding_notes"
        },
        {
          "pinId": "d21-p04",
          "contextLabel": "LOG-03 · Row 05",
          "timestamp": "2028-11-09 04:10:29",
          "actor": "rls-ci-verifier",
          "sourceIp": "10.64.20.9",
          "action": "VERIFY_SUPPORT_GRANTS",
          "target": "group:stileward-support (3 staff)",
          "outcome": "PASS (0 STANDING READS)",
          "detail": "Live tables: standing reads 0 · 2028 break-glass sessions 2 · client IT and DPO signatures 2/2 · unapproved 0"
        },
        {
          "pinId": "d21-p07",
          "contextLabel": "LOG-03 · Row 06",
          "timestamp": "2028-11-09 04:10:31",
          "actor": "rls-ci-verifier",
          "sourceIp": "10.64.20.9",
          "action": "WRITE_REPORT",
          "target": "nightly suite",
          "outcome": "OK",
          "detail": "Archive receipt 20281109-0410."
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
