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
