import type { CaseDefinition } from '../src/engine/types';

export const REPLAY: CaseDefinition = {
  "replayVersion": 1,
  "id": "woldshire-mootfolio-2028",
  "title": "Two Sides of the Table",
  "clientOrganisation": "Woldshire Mediation & Advice Partnership",
  "clientSector": "County community mediation and debt, housing and welfare advice, 14 centres",
  "supplierName": "Stileward Civic Ltd",
  "proposedService": "Mootfolio: separated-party mediation casework, debt and housing advice files, document vault and full-text search",
  "dataHeldSummary": "18,400 active and archived household case files: neighbour disputes, private caucus notes, mental-health and safeguarding referrals, debt statements and landlord correspondence",
  "contractValueSummary": "£148,000 capital migration grant (plus £34,000/year hosting and support for three years)",
  "decisionDeadlineSummary": "Friday 17 November 2028, 17:00 (5 working days · 15 slots)",
  "briefLeadText": "Malcolm has brought his green pen and a list of fourteen centres he will have to ring if we lose the grant. Through the wall, the amber light on our vestry server has been on for nine days. We can sign the standard Mootfolio contract on Friday and lodge it by 24 November. Special conditions would take us into January, past the £148,000 grant deadline. Can two neighbours safely sit down with our mediators? And if one comes back in six months with a letter and no case number, can we still find the file? You have the week.",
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
          "text": "Malcolm brought the trial printout for Dispute #412. Both neighbours got a copy from the same export job. He wants to know what went into each envelope. Joanne has circled a night-time probe in the audit preview and a curious entry in the recovery ledger."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Memo · Instruction",
          "text": "Tell me what we can rely on in the event of a failure or a change of hands. Which promises could we enforce in time under the ordinary contract? The grant will buy us one move."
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
            "text": "Sedgeindex Ltd hosts the search service in its UK-West tenancy. We hold source in escrow for both searching existing files and indexing new material if they cease trading."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ Q4.4 · Commentary",
            "text": "180 days’ ordinary notice. On release we can rebuild either service independently from the deposited software."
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
            "text": "19 August 2028, UK-West Zone B. From an empty host to opening the last attachment in 3 hours 16 minutes, against a four-hour target."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ Q5.2 · Commentary",
            "text": "Run B used a production-sized replica. Run A, recorded against the same job number, took 28 minutes."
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
              "text": "Emrys, the Cairnstone certificate is in the top drawer and Salim has the handover binder. I am shutting my laptop at five sharp and will not be answering compliance emails after today. I have had quite enough of spreadsheets, auditors and policy registers for one lifetime. Do not ring me in August. Arthur."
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
              "contextLabel": "Minutes · Probe and search trial",
              "text": "Joanne asked about the October staging probe from 203.0.113.42 at 02:14. Malcolm tried the search with “trout rod”, found the right file and asked what happens when the Sheffield office is closed. He has tried the county helpline on a Saturday."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d08-p05",
          "contextLabel": "Minutes · Action 1",
          "text": "ACTION: Joanne to obtain both parts of the August job from Engineering. The copy in the committee folder ends at 06:28. Malcolm to return the rod."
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
          "heading": "2. Quarterly investor reporting",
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
          "text": "ACTION: Ailsa to check the annual escrow renewal against the new search service list before the October payment."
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
          "text": "Note 1: PostgreSQL Row-Level Security isolates caucus_private by party_token. The export role svc-export-ro can read only settlement_signed_view."
        },
        {
          "pinId": "d11-p15",
          "contextLabel": "Diagram · Note 2",
          "text": "Note 2: All 18,400 migrated case files and document blobs (412 GB target footprint) will be encrypted under Woldshire’s UK-West customer-managed KMS key; overseas shareholders have zero network or KMS access."
        },
        {
          "pinId": "d11-p16",
          "contextLabel": "Diagram · Note 3",
          "text": "Note 3: Sedgeindex operates two services on 198.51.100.31 in UK-West. R7 reads a finished index. W7 builds it and adds new entries. There is no local indexer. A direct case-number lookup uses PostgreSQL alone."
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
          "action": "W7 ADD TO INDEX",
          "target": "198.51.100.31 (api.sedgeindex.example)",
          "outcome": "200 OK (184ms)",
          "detail": "42 stemmed tokens and opaque case UUIDs, UK-West. Batch 611 accepted. R7 read-back matched 42/42."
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
              "text": "180 days’ notice for convenience from 1 October 2028"
            },
            {
              "pinId": "d13-p11",
              "contextLabel": "Vendor · Sedgeindex escrow",
              "text": "Deposit receipt 28 Sep · R7 source, build scripts and test index · £1,200 annual renewal paid 25 Oct"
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
              "text": "Bare metal, UK-West Zone B · DR-2028-Q3/A"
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
              "text": "Checksums passed. Reset host at 06:30 for second run under same job number."
            }
          ]
        },
        {
          "rowId": "dr-4",
          "cells": [
            {
              "pinId": "d14-p17",
              "contextLabel": "DR · Second run · Drill Date",
              "text": "19 Aug 2028"
            },
            {
              "pinId": "d14-p18",
              "contextLabel": "DR · Second run · Scope & Target",
              "text": "Bare metal, Zone B · DR-2028-Q3/B"
            },
            {
              "pinId": "d14-p19",
              "contextLabel": "DR · Second run · Dataset Tested",
              "text": "Replica including PDF store · 18,400 cases · 412 GB"
            },
            {
              "pinId": "d14-p20",
              "contextLabel": "DR · Second run · Measured Restore Time",
              "text": "196 minutes"
            },
            {
              "pinId": "d14-p21",
              "contextLabel": "DR · Second run · Verification Notes",
              "text": "Empty host to final PDF. Database and attachment totals reconciled."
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
          "pinId": "d17-p06",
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
          "detail": "DR-2028-Q3/A · synthetic seed · 200 cases. Reset before B."
        },
        {
          "pinId": "d17-p07",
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
          "pinId": "d17-p08",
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
          "detail": "DR-2028-Q3/A · 1.8 GB verified. Database only. Host released for reset."
        },
        {
          "pinId": "d17-p09",
          "contextLabel": "LOG-02 · Row 06",
          "timestamp": "2028-08-19 06:28:21",
          "actor": "dr-cron-runner",
          "sourceIp": "10.64.50.14",
          "action": "CLOSE_SESSION",
          "target": "ukw-zone-b-standby",
          "outcome": "OK",
          "detail": "connections=0 · log_flushed=true"
        },
        {
          "pinId": "d17-p04",
          "contextLabel": "LOG-02 · Row 07",
          "timestamp": "2028-08-19 06:30:00",
          "actor": "dr-cron-runner",
          "sourceIp": "10.64.50.14",
          "action": "START RESTORE",
          "target": "ukw-zone-b-standby",
          "outcome": "EMPTY HOST",
          "detail": "DR-2028-Q3/B · production replica · 18,400 fictitious households · 32 GB PostgreSQL + 380 GB encrypted PDFs. Input manifests verified."
        },
        {
          "pinId": "d17-p10",
          "contextLabel": "LOG-02 · Row 08",
          "timestamp": "2028-08-19 07:04:52",
          "actor": "dr-cron-runner",
          "sourceIp": "10.64.50.14",
          "action": "BUILD_INDEX",
          "target": "ukw-zone-b-standby",
          "outcome": "OK",
          "detail": "workers=4 · errors=0"
        },
        {
          "pinId": "d17-p05",
          "contextLabel": "LOG-02 · Row 09",
          "timestamp": "2028-08-19 09:46:00",
          "actor": "dr-cron-runner",
          "sourceIp": "10.64.50.14",
          "action": "OPEN FINAL PDF",
          "target": "ukw-zone-b-standby",
          "outcome": "PASS",
          "detail": "DR-2028-Q3/B · 18,400 cases · 412 GB · all attachment hashes matched. Final page rendered under mediator role."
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
          "heading": "1. Saturday compute invoice",
          "entries": [
            {
              "pinId": "d18-p02",
              "contextLabel": "Sprint Notes · August compute",
              "text": "P. Haldane matched the £380 temporary storage charge to run B on 19 August. All 18,400 folders and their attachments opened by 09:46. Finance had only received the half-hour entry for the small rehearsal."
            }
          ]
        },
        {
          "heading": "2. Sheffield renewal",
          "entries": [
            {
              "pinId": "d18-p03",
              "contextLabel": "Sprint Notes · Renewal test",
              "text": "K. Mensah built the September deposit on a clean machine. R7 found every old test file. Adding the new bundle called W7 in Sheffield. The test passed once the network was switched back on. Ailsa asked which part of the test counted for the receipt."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d18-p04",
          "contextLabel": "Sprint Notes · Action",
          "text": "ACTION: Send Finance the second page of the runner log. Keep the extra search quotation open until the county tender closes."
        }
      ]
    },
    {
      "id": "doc-19",
      "kind": "email",
      "code": "MAIL-03",
      "title": "Sedgeindex Renewal & Deposit Schedule",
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
          "subject": "Re: October renewal and deposit receipt",
          "headerPin": {
            "pinId": "d19-p01",
            "contextLabel": "Email · Sedgeindex Terms",
            "text": "Martin Cloughside to Ailsa MacFadyen · October renewal and deposit receipt"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Email · Renewal",
              "text": "The 180-day notice period took effect on 1 October. Staffing remains two in Sheffield. The September deposit receipt covers R7, build instructions and a specimen index. Verification used historical football results."
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Email · Second quotation",
              "text": "The W7 source, build scripts and right to operate on release require a separate deposit at £3,000 per year in addition to R7. Allow four weeks from instruction, including a witnessed build on your equipment. Article 28 terms remain unchanged."
            }
          ]
        },
        {
          "messageId": "m2",
          "from": "Ailsa MacFadyen <a.macfadyen@stileward.example>",
          "to": "Emrys Taggart <e.taggart@stileward.example>",
          "sentAt": "24 Oct 2028, 11:05",
          "subject": "Fwd: October renewal and deposit receipt",
          "headerPin": {
            "pinId": "d19-p04",
            "contextLabel": "Email · Ailsa Forward",
            "text": "Ailsa MacFadyen to Emrys Taggart · Fwd: October renewal and deposit receipt"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p05",
              "contextLabel": "Email · October payment run",
              "text": "I authorised £1,200 for payment tomorrow against the September receipt. The hosting margin allows £4,200 annually for both deposits. Please confirm whether to hold the second quotation pending the county’s response."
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
      "title": "Sedgeindex Renewal & Deposit Schedule",
      "providerName": "Stileward Civic Ltd",
      "description": "October correspondence about the Sheffield renewal, deposit inventory and quotations.",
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
        "Joanne has had a reply from Nerys. Engineering sent the entire runner transcript for 19 August this time. I have added it to the request list. Please put the job references in any note for Finance.",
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
          "response": "I won’t put a neighbour at risk for the sake of a grant. If there’s a hole in the wall between the two parties, the money goes back. For anything we can put right under the schedule I want a price, a date and the name of the person who will check it.",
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
            "d19-p05",
            "d02-p12",
            "d02-p13",
            "d13-p09"
          ],
          "reaction": "I know what happens when the card catalogue stops growing. The regulars find everything and the new arrivals might as well have gone straight in the bin. I can issue a notice on Friday. I need to know what test to ask for.",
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
            "d24-p04",
            "d24-p02",
            "d24-p03",
            "d15-p16"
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
            "d18-p02",
            "d14-p12",
            "d14-p13",
            "d14-p17",
            "d14-p18",
            "d14-p19",
            "d14-p20",
            "d14-p21",
            "d17-p04",
            "d17-p05"
          ],
          "reaction": "Finance had two entries against the same Saturday. One was for the ordinary little rehearsal. I want to know what the second charge bought us, down to the last attachment.",
          "reactionPinId": "i01-p05",
          "reactionContextLabel": "Interview · Philippa Bickersteth on the August invoice"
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
            "d24-p04",
            "d24-p02",
            "d24-p03",
            "d15-p16"
          ],
          "early": {
            "questionId": "i02-q1",
            "reaction": "Our 2025 growth round used a standard passive minority vehicle with zero involvement in day-to-day operations or client data.",
            "reactionPinId": "i02-p03",
            "reactionContextLabel": "Interview · Emrys Taggart on the growth round"
          },
          "reaction": "Fair point—I cut a corner on Q1.4 and I should have declared them outright. Straitswood Capital Pte Ltd in Singapore holds 28% Class-B preference shares through Corbiere Lantern Holdings in Jersey. They have a Clause 11 veto if we ever try to sell or exclusively license our core IP, and they get an anonymised financial KPI pack each quarter. They have zero access to UK-West servers, keys or client files, and we are happy to execute a written continuity deed confirming zero data access and 12 months’ continuity under the County Variation Schedule.",
          "reactionPinId": "i02-p04",
          "reactionContextLabel": "Interview · Emrys Taggart on Clause 11"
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
        "reaction": "I wrote the export spec, architecture drawing, recovery register, change calendar and October sprint minutes. Those are the copies I sent over."
      },
      "questions": [
        {
          "id": "i03-q1",
          "prompt": "What did you test before Emrys signed off the search and recovery answers in Q4.4 and Q5.2?",
          "response": "I watched them build from the deposit and find every file on the list. I told Emrys I’d be happy to run it here. As for August, I sat watching the Zone B console until the last page opened at a quarter to ten, give or take a minute.",
          "responsePinId": "i03-p01",
          "responseContextLabel": "Interview · Nerys Bowcott on search and recovery"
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
            "d19-p05",
            "d02-p12",
            "d02-p13",
            "d13-p09"
          ],
          "early": {
            "questionId": "i03-q1",
            "reaction": "Search stays inside UK-West under a signed Article 28 DPA and only ever indexes stemmed tokens and case UUIDs—zero party names or caucus notes leave our database.",
            "reactionPinId": "i03-p03",
            "reactionContextLabel": "Interview · Nerys Bowcott on search traffic"
          },
          "reaction": "I’ve still got the test sheet. “Add a new case” is in pencil below my signature. That step went back to Sheffield. The deposit gives us R7 to read the old index. We’d need W7 as well to index the next morning’s letters or rebuild after a loss. I should have made that distinction to Emrys.",
          "reactionPinId": "i03-p04",
          "reactionContextLabel": "Interview · Nerys Bowcott on the build sheet"
        },
        {
          "id": "i03-r2",
          "triggerPinIds": [
            "d14-p14",
            "d14-p15",
            "d14-p16",
            "d17-p02",
            "d17-p03",
            "d18-p02",
            "d14-p12",
            "d14-p13",
            "d14-p17",
            "d14-p18",
            "d14-p19",
            "d14-p20",
            "d14-p21",
            "d17-p04",
            "d17-p05"
          ],
          "early": {
            "questionId": "i03-q1",
            "reaction": "Our automated quarterly restore pipeline verified SHA-256 database integrity in UK-West Zone B with zero errors.",
            "reactionPinId": "i03-p06",
            "reactionContextLabel": "Interview · Nerys Bowcott on the runner"
          },
          "reaction": "Same job, two tickets. We cleared the machine after the little rehearsal and started again at half six. Thirty-two gigabytes of database and three hundred and eighty of made-up letters. Somebody had given every fictional tenant the same complaint about a shed. We finished at 09:46.",
          "reactionPinId": "i03-p05",
          "reactionContextLabel": "Interview · Nerys Bowcott on Saturday’s timetable"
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
          "response": "I need the two neighbours to leave with exactly the same agreement and no idea what the other said to me in private. I also need to find a new letter by a word in it. You’d be surprised how often a person can remember “leylandii” and forget which year it was.",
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
          "response": "Our printout ends after twenty-eight minutes. I’d like the page that accounts for the rest of the morning. A database without the scanned letters is a shelf full of envelopes.",
          "responsePinId": "i06-p02",
          "responseContextLabel": "Interview · Joanne Skelhorn on the printout"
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
            "d18-p02",
            "d14-p12",
            "d14-p13",
            "d14-p17",
            "d14-p18",
            "d14-p19",
            "d14-p20",
            "d14-p21",
            "d17-p04",
            "d17-p05"
          ],
          "reaction": "Look at the suffix. A is the two hundred test cases. B started on an empty machine at half six and ran until 09:46 with the entire 412 GB. If we had a Saturday like that here I could still open the advice counter at ten.",
          "reactionPinId": "i06-p03",
          "reactionContextLabel": "Interview · Joanne Skelhorn on the job references"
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
          "reaction": "I can open a case by number with Sheffield out of the picture. I tried that myself. There’s no button at this end to put new letters into the search index, though.",
          "reactionPinId": "i06-p05",
          "reactionContextLabel": "Interview · Joanne Skelhorn on case retrieval"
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
            "d19-p05",
            "d02-p12",
            "d02-p13",
            "d13-p09"
          ],
          "reaction": "The receipt on my desk is for the reader alone. I left the writer out of the October payment. Martin will lodge W7 and prove it builds here within four weeks of my call. The extra £3,000 is in my margin. A county notice would be quite enough authority to spend it.",
          "reactionPinId": "i07-p03",
          "reactionContextLabel": "Interview · Ailsa MacFadyen on the deposit receipt"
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
            "d24-p04",
            "d24-p02",
            "d24-p03",
            "d15-p16"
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
        "text": "Stileward failed to secure the promised 180 days’ notice from its search provider"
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
        "text": "The search deposit covers reading an existing index but leaves Stileward dependent on Sheffield to add new files"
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
        "text": "Q4.4 promises independent indexing on release, but the deposit inventory lists only R7 and the architecture assigns new entries to W7"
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
        "text": "The 28-minute entry in the August register covers a rehearsal with 200 cases and no attachments"
      },
      {
        "id": "e-13",
        "text": "The October build needed Sheffield for the new bundle and the renewal puts W7 on a separate quotation"
      },
      {
        "id": "e-14",
        "text": "The shareholders’ agreement summary and Q3 transmittal confirm Straitswood receives only anonymised KPIs and holds zero operational or data access rights"
      },
      {
        "id": "e-15",
        "text": "The runner records a second start at 06:30 and the final page of the 412 GB replica opening at 09:46"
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
        "text": "Nerys described a clean-machine build that could find the old files but needed the hosted writer to add another"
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
        "text": "New safeguarding letters could disappear from searches after a supplier failure even while older matches and direct lookups still work"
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
      "text": "Extend Sedgeindex’s standard notice period to 180 days and obtain the signed amendment within four weeks."
    },
    {
      "id": "cl-05",
      "text": "Have Sedgeindex lodge W7 source, scripts and run rights alongside R7 within 30 days and supply the signed deposit receipt."
    },
    {
      "id": "cl-06",
      "text": "Obtain a written deed from Corbiere Lantern Holdings Ltd and Straitswood Capital Pte Ltd confirming zero data access and 12 months’ continuity if IP ownership changes within 30 days."
    },
    {
      "id": "cl-07",
      "text": "Require a witnessed offline rebuild from escrow and a successful search for a newly added letter within 45 days, with the test log delivered to Joanne."
    },
    {
      "id": "cl-08",
      "text": "Run a further timed bare-metal restore of 18,400 cases and 412 GB including attachments within 30 days and deliver both pages of the log."
    }
  ],
  "encodedSolution": "dd1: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"
};
