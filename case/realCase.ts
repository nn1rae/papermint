import type { CaseDefinition } from '../src/engine/types';

export const REAL_CASE: CaseDefinition = {
  "id": "varnwick-claimflow-2026",
  "title": "Nineteen Days Behind",
  "clientOrganisation": "Wrenbrook Pension Master Trust",
  "clientSector": "UK Occupational Pensions & Financial Services",
  "supplierName": "Varnwick Digital Systems Ltd",
  "proposedService": "ClaimFlow v4.8 takes bereavement and ill-health claims online. A connector in Leeds collects approved payment instructions for Bacs.",
  "dataHeldSummary": "312,000 UK scheme members’ National Insurance numbers, bank details, identity scans and medical reports",
  "contractValueSummary": "£420,000 a year for four years (£1.68m)",
  "decisionDeadlineSummary": "Friday 16 October 2026, 17:00 BST (5 working days · 15 slots)",
  "briefLeadText": "We promise families a decision in five working days. We’re taking nineteen. By the time we pay out, some have already had to borrow for the funeral. Crispin Hathersage wants the new claims service signed off by Friday, before The Pensions Regulator’s November review. I need your advice before I go in to see the trustees.",
  "managerName": "Sorcha Duncombe",
  "managerRole": "Head of Operational Risk & Third-Party Assurance",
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
      "13:00 MIDDAY",
      "16:30 LATE"
    ]
  },
  "places": [
    {
      "id": "place-01",
      "name": "Wrenbrook Trust HQ",
      "kindLabel": "CLIENT · LEEDS",
      "city": "Leeds, UK",
      "summary": "Aire Quay operational risk desk & core BACS pension disbursement ledger.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Varnwick Corporate HQ",
      "kindLabel": "SUPPLIER HQ · BIRMINGHAM",
      "city": "Birmingham, UK",
      "summary": "St Paul’s Square executive, legal, commercial bids, and helpdesk office (42 FTE).",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-03",
      "name": "Bristol Engineering Hub",
      "kindLabel": "R&D & OPS · BRISTOL",
      "city": "Bristol, UK",
      "summary": "Temple Gate Studios software engineering, CI/CD build enclave, and SRE desk (26 FTE).",
      "tileAccent": "amber"
    },
    {
      "id": "place-04",
      "name": "Tarnbrook Cloud Regions",
      "kindLabel": "HOSTING · LONDON & MANCHESTER",
      "city": "London / Manchester, UK",
      "summary": "Primary uk-lon-1 Docklands production vault and uk-man-2 Salford standby node.",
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
    "doc-09"
  ],
  "documents": [
    {
      "kind": "brief",
      "id": "doc-01",
      "code": "MEMO-01",
      "title": "Varnwick Digital Systems Ltd — claims service",
      "subtitle": "For the Trustee Risk Committee · 16 October",
      "categoryLabel": "ENGAGEMENT BRIEF",
      "date": "12 Oct 2026",
      "author": "Sorcha Duncombe",
      "fromRole": "Sorcha Duncombe, Head of Operational Risk & Third-Party Assurance",
      "toRole": "Third-Party Risk Analyst (Wrenbrook GRC)",
      "metadataRows": [
        {
          "label": "Assessed Supplier",
          "valuePin": {
            "pinId": "d01-m01",
            "contextLabel": "MEMO-01 · Assessed Supplier",
            "text": "Varnwick Digital Systems Ltd (UK Co. No. 19294038; Registered Office: Floor 3, 28 St Paul’s Square, Birmingham B3 1RB)"
          }
        },
        {
          "label": "In-Scope Service",
          "valuePin": {
            "pinId": "d01-m02",
            "contextLabel": "MEMO-01 · In-Scope Service",
            "text": "ClaimFlow v4.8 reads uploaded claims by optical character recognition (OCR). The Bacs connector (vw-bacs-syncd) runs on our premises."
          }
        },
        {
          "label": "Data & Volume",
          "valuePin": {
            "pinId": "d01-m03",
            "contextLabel": "MEMO-01 · Data & Volume",
            "text": "312,000 UK scheme members. National Insurance numbers, sort codes, account numbers, identity documents and medical evidence (special category data under Article 9 of the UK GDPR)."
          }
        },
        {
          "label": "Resilience Target",
          "valuePin": {
            "pinId": "d01-m04",
            "contextLabel": "MEMO-01 · Resilience Target",
            "text": "Tier 1 important business service under the Pensions Regulator’s General Code. Two UK regions. Restore service within two hours (RTO) with at most 15 minutes of data loss (RPO)."
          }
        },
        {
          "label": "UAT Sandbox Note",
          "valuePin": {
            "pinId": "d01-m05",
            "contextLabel": "MEMO-01 · UAT Sandbox Note",
            "text": "Since 28 September our Leeds acceptance test system (192.0.2.88) has run 50,000 dummy Bacs records each night. Test NI numbers start ZZ9999. We have sent no live member data."
          }
        },
        {
          "label": "Committee Deadline",
          "valuePin": {
            "pinId": "d01-m06",
            "contextLabel": "MEMO-01 · Committee Deadline",
            "text": "Friday 16 October 2026, 17:00 BST. The Committee may approve or reject. Only the full Trustee Board can attach conditions. It next sits on 10 December. We have a migration slot on 23 November. The next is 15 March 2027."
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p01",
          "contextLabel": "MEMO-01 · §1 Operational Driver",
          "text": "About forty bereaved families are waiting for a lump sum on any given day. Some have borrowed to cover the funeral. Across these claims and ill-health early retirements we average nineteen working days against a pledge of five. Crispin Hathersage, our Transformation Director, chose Varnwick from three bids at £420,000 a year for four years."
        },
        {
          "pinId": "d01-p02",
          "contextLabel": "MEMO-01 · §2 Technical Footprint",
          "text": "Claimants and GPs would send identity scans, death certificates and medical reports through Varnwick’s portal. The connector, vw-bacs-syncd, runs inside our Bacs staging network in Leeds. It collects approved payment batches and fetches signed updates from sync.claimflow.varnwick.example."
        },
        {
          "pinId": "d01-p03",
          "contextLabel": "MEMO-01 · §3 Initial Pack & Budget",
          "text": "The bid file includes the signed questionnaire (SAQ-2026), production standard, network plan, ISO 27001 certificate, organisation chart, Article 28 schedule and September scan. You have fifteen slots this week for interviews and further records. Tell the Committee what you could verify and what you recommend."
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-02",
      "code": "SAQ-2026",
      "title": "Security and data protection questionnaire",
      "subtitle": "ClaimFlow v4.8 · Wrenbrook Pension Master Trust",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "9 Oct 2026",
      "author": "Alistair Kelloway (VP Commercial & Enterprise Bids)",
      "respondentOrg": "Varnwick Digital Systems Ltd",
      "attestationPin": {
        "pinId": "d02-att",
        "contextLabel": "SAQ-2026 · Formal Attestation",
        "text": "I warrant that all responses and commentary below accurately reflect live operational controls governing ClaimFlow SaaS v4.8 and vw-bacs-syncd as of 09 October 2026. Signed: Alistair Kelloway, VP Commercial & Enterprise Bids, Varnwick Digital Systems Ltd."
      },
      "rows": [
        {
          "rowId": "r01",
          "refCode": "GV-01",
          "domain": "ISMS Certification",
          "questionPin": {
            "pinId": "d02-r01-q",
            "contextLabel": "SAQ-2026 [GV-01] Question",
            "text": "Does current UKAS-accredited ISO/IEC 27001:2022 certification cover ClaimFlow software engineering, build pipelines and live cloud operations?"
          },
          "answerPin": {
            "pinId": "d02-r01-a",
            "contextLabel": "SAQ-2026 [GV-01] Response",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d02-r01-c",
            "contextLabel": "SAQ-2026 [GV-01] Commentary",
            "text": "Blythegate Certification Ltd issued our UKAS-accredited ISO/IEC 27001:2022 certificate BLY-27001-2025-4419, valid through November 2028. It covers information security management across the entire ClaimFlow service."
          }
        },
        {
          "rowId": "r02",
          "refCode": "GV-02",
          "domain": "Ownership & Sovereignty",
          "questionPin": {
            "pinId": "d02-r02-q",
            "contextLabel": "SAQ-2026 [GV-02] Question",
            "text": "Is the company wholly UK-controlled and free of foreign control covenants? Is privileged cloud access restricted to vetted UK residents?"
          },
          "answerPin": {
            "pinId": "d02-r02-a",
            "contextLabel": "SAQ-2026 [GV-02] Response",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d02-r02-c",
            "contextLabel": "SAQ-2026 [GV-02] Commentary",
            "text": "UK-domiciled founders hold all ordinary voting shares. No overseas entity has operational control or a budget veto. All privileged production administrators are UK-resident employees vetted to BS 7858."
          }
        },
        {
          "rowId": "r03",
          "refCode": "CR-01",
          "domain": "Cryptography at Rest",
          "questionPin": {
            "pinId": "d02-r03-q",
            "contextLabel": "SAQ-2026 [CR-01] Question",
            "text": "Are all member databases and claim document vaults encrypted at rest using per-tenant keys protected by FIPS 140-3 Level 3 Hardware Security Modules in the UK?"
          },
          "answerPin": {
            "pinId": "d02-r03-a",
            "contextLabel": "SAQ-2026 [CR-01] Response",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d02-r03-c",
            "contextLabel": "SAQ-2026 [CR-01] Commentary",
            "text": "Every pension trust tenant uses an isolated AES-256-GCM key hierarchy rooted in our dedicated FIPS 140-3 Level 3 HSM cluster (hsm-kms-lon01) in London Docklands, with automated 90-day KEK rotation under 2-of-3 UK custodian quorum."
          }
        },
        {
          "rowId": "r04",
          "refCode": "CR-02",
          "domain": "Transit & Connector Auth",
          "questionPin": {
            "pinId": "d02-r04-q",
            "contextLabel": "SAQ-2026 [CR-02] Question",
            "text": "Does the BACS synchronisation gateway enforce mutual TLS 1.3 (mTLS) with hardware-bound client certificate pinning and automated revocation checking?"
          },
          "answerPin": {
            "pinId": "d02-r04-a",
            "contextLabel": "SAQ-2026 [CR-02] Response",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d02-r04-c",
            "contextLabel": "SAQ-2026 [CR-02] Commentary",
            "text": "bacs-sync-gw01 (198.51.100.18) enforces strict TLS 1.3 mutual authentication with per-client leaf certificates, OCSP stapling, and immediate handshake rejection of unpinned or expired certificates."
          }
        },
        {
          "rowId": "r05",
          "refCode": "DP-03",
          "domain": "Sub-Processors & UK Residency",
          "questionPin": {
            "pinId": "d02-r05-q",
            "contextLabel": "SAQ-2026 [DP-03] Question",
            "text": "Are all claim documents, including handwritten special category medical reports, processed and read by OCR entirely in the UK, without overseas sub-processors?"
          },
          "answerPin": {
            "pinId": "d02-r05-a",
            "contextLabel": "SAQ-2026 [DP-03] Response",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d02-r05-c",
            "contextLabel": "SAQ-2026 [DP-03] Commentary",
            "text": "The ocr-triage-prod service in Tarnbrook uk-lon-1 extracts text and classifies claims. No personal or medical data leaves the UK. REG-07 lists all sub-processors."
          }
        },
        {
          "rowId": "r06",
          "refCode": "SD-04",
          "domain": "Software Provenance",
          "questionPin": {
            "pinId": "d02-r06-q",
            "contextLabel": "SAQ-2026 [SD-04] Question",
            "text": "Are all vw-bacs-syncd binaries cryptographically signed in isolated build pipelines? Do client agents check the signature before installation?"
          },
          "answerPin": {
            "pinId": "d02-r06-a",
            "contextLabel": "SAQ-2026 [SD-04] Response",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d02-r06-c",
            "contextLabel": "SAQ-2026 [SD-04] Commentary",
            "text": "Every release on ci-runner-brs01 is signed with HSM-backed Cosign keys before promotion. The connector verifies the signature before applying any automatic update."
          }
        },
        {
          "rowId": "r07",
          "refCode": "VM-05",
          "domain": "Vulnerability Management",
          "questionPin": {
            "pinId": "d02-r07-q",
            "contextLabel": "SAQ-2026 [VM-05] Question",
            "text": "Do automated scans cover every internet-facing gateway and document worker, including third-party libraries? Are all free of unresolved Critical or High issues (CVSS ≥ 7.0) older than 14 days?"
          },
          "answerPin": {
            "pinId": "d02-r07-a",
            "contextLabel": "SAQ-2026 [VM-05] Response",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d02-r07-c",
            "contextLabel": "SAQ-2026 [VM-05] Commentary",
            "text": "Automated vulnerability and dependency scanning confirms 0 Critical and 0 High vulnerabilities across all production containers and third-party libraries (see September scan summary REG-09)."
          }
        },
        {
          "rowId": "r08",
          "refCode": "BC-06",
          "domain": "Operational Resilience & DR",
          "questionPin": {
            "pinId": "d02-r08-q",
            "contextLabel": "SAQ-2026 [BC-06] Question",
            "text": "Do you have an independent UK warm standby? Has a full failover in the past six months met both recovery targets (2 hours for service, 15 minutes for data loss)?"
          },
          "answerPin": {
            "pinId": "d02-r08-a",
            "contextLabel": "SAQ-2026 [BC-06] Response",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d02-r08-c",
            "contextLabel": "SAQ-2026 [BC-06] Commentary",
            "text": "Tarnbrook Manchester (uk-man-2) operates as our warm-standby regional failover cluster with continuous PostgreSQL WAL streaming; our latest regional failover exercise validated full service recovery within our 2-hour RTO."
          }
        },
        {
          "rowId": "r09",
          "refCode": "AC-07",
          "domain": "Support Access & Masking",
          "questionPin": {
            "pinId": "d02-r09-q",
            "contextLabel": "SAQ-2026 [AC-07] Question",
            "text": "Are shared administrative or support logins prohibited, with National Insurance numbers and BACS bank details masked by default for helpdesk personnel?"
          },
          "answerPin": {
            "pinId": "d02-r09-a",
            "contextLabel": "SAQ-2026 [AC-07] Response",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d02-r09-c",
            "contextLabel": "SAQ-2026 [AC-07] Commentary",
            "text": "Shared logins are disabled on every interface. Support agents sign in individually with FIDO2 keys and single sign-on. National Insurance numbers and Bacs details are masked. Bulk CSV export is disabled."
          }
        },
        {
          "rowId": "r10",
          "refCode": "LG-08",
          "domain": "Audit Logging & Retention",
          "questionPin": {
            "pinId": "d02-r10-q",
            "contextLabel": "SAQ-2026 [LG-08] Question",
            "text": "Are privileged and data-access audit events forwarded in real time to an immutable UK SIEM with at least 365 days searchable retention?"
          },
          "answerPin": {
            "pinId": "d02-r10-a",
            "contextLabel": "SAQ-2026 [LG-08] Response",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d02-r10-c",
            "contextLabel": "SAQ-2026 [LG-08] Commentary",
            "text": "All bastion, identity, database and support console events stream via siem-forwarder-lon01 to UK storage. Records are locked against alteration (WORM) for 365 days."
          }
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-03",
      "code": "POL-03",
      "title": "Production Access, Release Provenance & Audit Logging Standard",
      "subtitle": "Varnwick Digital Systems Ltd — Controlled Engineering & Operations Policy",
      "categoryLabel": "GOVERNANCE POLICY",
      "date": "18 May 2026",
      "author": "Rohan Pendlebury & Imogen Hatherley",
      "docControl": {
        "versionPin": {
          "pinId": "d03-ctl-01",
          "contextLabel": "POL-03 · Version & Effective Date",
          "text": "Version 2.2 · Effective 18 May 2026 (Supersedes v2.1 of Nov 2025)"
        },
        "ownerPin": {
          "pinId": "d03-ctl-02",
          "contextLabel": "POL-03 · Policy Owners",
          "text": "Principal Platform Architect (Bristol) & Head of Governance, Legal & CoSec (Birmingham)"
        },
        "reviewCyclePin": {
          "pinId": "d03-ctl-03",
          "contextLabel": "POL-03 · Review Cycle",
          "text": "Annual review (Next scheduled: May 2027)"
        },
        "classificationPin": {
          "pinId": "d03-ctl-04",
          "contextLabel": "POL-03 · Classification",
          "text": "Confidential — Approved for External Due Diligence Release"
        }
      },
      "sections": [
        {
          "number": "3.",
          "heading": "Identity Attribution, Privileged Access & PII Masking",
          "clauses": [
            {
              "pinId": "d03-s01-c01",
              "contextLabel": "POL-03 · §3.1 Named Operator Attribution",
              "text": "3.1 Every interactive or programmatic session accessing production infrastructure in uk-lon-1 or uk-man-2 shall authenticate via an individually assigned corporate SSO principal backed by hardware FIDO2 multi-factor authentication."
            },
            {
              "pinId": "d03-s01-c02",
              "contextLabel": "POL-03 · §3.2 Prohibition of Shared & Unmasked Support Accounts",
              "text": "3.2 Group, generic, or shared service-desk logins are strictly prohibited. Helpdesk personnel shall view masked member identifiers (last 2 digits only) and shall not hold bulk CSV payout export entitlements."
            },
            {
              "pinId": "d03-s01-c03",
              "contextLabel": "POL-03 · §3.3 Clear-Screen & Endpoint Lockout",
              "text": "3.3 Workstations in Birmingham St Paul’s Square and Bristol Temple Gate offices shall enforce automatic screen lock after five minutes of inactivity and full-disk FileVault/BitLocker encryption."
            }
          ]
        },
        {
          "number": "4.",
          "heading": "Build Pipeline & Connector Binary Provenance",
          "clauses": [
            {
              "pinId": "d03-s02-c01",
              "contextLabel": "POL-03 · §4.1 Isolated Build Enclave",
              "text": "4.1 Production containers and client integration daemons (including vw-bacs-syncd) shall be compiled exclusively on dedicated runner ci-runner-brs01 (172.24.8.15) from protected release tags requiring two engineer approvals."
            },
            {
              "pinId": "d03-s02-c02",
              "contextLabel": "POL-03 · §4.2 Mandatory Cosign HSM Signing",
              "text": "4.2 No vw-bacs-syncd binary or update manifest may be promoted to sync.claimflow.varnwick.example without a valid HSM-backed Cosign signature bundle. Client updater configuration flag verify_signature shall remain locked to true in all production builds."
            }
          ]
        },
        {
          "number": "5.",
          "heading": "Telemetry Forwarding & Immutable Retention",
          "clauses": [
            {
              "pinId": "d03-s03-c01",
              "contextLabel": "POL-03 · §5.1 365-Day SIEM Retention",
              "text": "5.1 All authentication, role-assumption, data-export, and key-management events shall be streamed via siem-forwarder-lon01 to immutable UK archive storage and retained online for a minimum of 365 calendar days."
            },
            {
              "pinId": "d03-s03-c02",
              "contextLabel": "POL-03 · §5.2 Local Buffer Fallback",
              "text": "5.2 Host-level local log ring buffers on production nodes are sized for 14 days of burst caching only and must never be relied upon as primary audit retention."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d03-rn01",
          "contextLabel": "POL-03 · Revision Note v2.1 → v2.2",
          "text": "v2.2 (18 May 2026): Added §4.2 Cosign enforcement for vw-bacs-syncd v4.x; noted legacy Birmingham console login tier2-support-admin slated for decommissioning upon helpdesk SSO cutover; updated document review cycle and signatory titles following March 2026 CoSec appointment."
        }
      ]
    },
    {
      "kind": "diagram",
      "id": "doc-04",
      "code": "ARCH-04",
      "title": "ClaimFlow v4.8 network plan",
      "subtitle": "Tarnbrook Cloud · Production and standby sites · Rev 3.1",
      "categoryLabel": "NETWORK DIAGRAM",
      "date": "14 Sep 2026",
      "author": "R. Pendlebury (Principal Platform Architect)",
      "revisionPin": {
        "pinId": "d04-rev",
        "contextLabel": "ARCH-04 · Title Block",
        "text": "Drawing ARCH-04 Rev 3.1 — ClaimFlow UK Cloud Topology (uk-lon-1 Primary / uk-man-2 Standby). Approved for TPRM pack."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 476,
      "zones": [
        {
          "id": "z-dmz",
          "pinId": "d04-z01",
          "contextLabel": "ARCH-04 · Zone: uk-lon-1 DMZ",
          "label": "INGRESS & EGRESS DMZ",
          "sublabel": "uk-lon-1 · 198.51.100.0/26",
          "x": 16,
          "y": 22,
          "width": 212,
          "height": 434
        },
        {
          "id": "z-prod",
          "pinId": "d04-z02",
          "contextLabel": "ARCH-04 · Zone: uk-lon-1 Prod Core",
          "label": "PROD COMPUTE & DATA",
          "sublabel": "uk-lon-1 · 10.60.10.0/23",
          "x": 366,
          "y": 22,
          "width": 236,
          "height": 434
        },
        {
          "id": "z-hsm",
          "pinId": "d04-z03",
          "contextLabel": "ARCH-04 · Zone: London HSM Enclave",
          "label": "UK HSM KEY ENCLAVE",
          "sublabel": "uk-lon-1 · 10.60.20.80/28",
          "x": 742,
          "y": 22,
          "width": 222,
          "height": 138
        },
        {
          "id": "z-dr",
          "pinId": "d04-z04",
          "contextLabel": "ARCH-04 · Zone: Manchester Standby",
          "label": "MANCHESTER STANDBY",
          "sublabel": "uk-man-2 · 10.62.20.0/24",
          "x": 742,
          "y": 176,
          "width": 222,
          "height": 138
        },
        {
          "id": "z-ext",
          "pinId": "d04-z05",
          "contextLabel": "ARCH-04 · Zone: External API Peer",
          "label": "EXTERNAL TELEMETRY PEER",
          "sublabel": "Public · 198.51.100.204/32",
          "x": 742,
          "y": 330,
          "width": 222,
          "height": 126
        }
      ],
      "nodes": [
        {
          "id": "n-waf",
          "pinId": "d04-n01",
          "contextLabel": "ARCH-04 · Host: edge-waf-lon01",
          "label": "edge-waf-lon01",
          "sublabel": "198.51.100.10 · Portal HTTPS",
          "nodeType": "edge",
          "x": 30,
          "y": 72,
          "width": 184,
          "height": 74
        },
        {
          "id": "n-bacs",
          "pinId": "d04-n02",
          "contextLabel": "ARCH-04 · Host: bacs-sync-gw01",
          "label": "bacs-sync-gw01",
          "sublabel": "198.51.100.18 · mTLS 1.3 Sync",
          "nodeType": "edge",
          "x": 30,
          "y": 170,
          "width": 184,
          "height": 74
        },
        {
          "id": "n-bastion",
          "pinId": "d04-n03",
          "contextLabel": "ARCH-04 · Host: adm-bastion-lon01",
          "label": "adm-bastion-lon01",
          "sublabel": "198.51.100.46 · Admin Bastion",
          "nodeType": "ops",
          "x": 30,
          "y": 268,
          "width": 184,
          "height": 74
        },
        {
          "id": "n-nat",
          "pinId": "d04-n04",
          "contextLabel": "ARCH-04 · Host: egress-nat-lon01",
          "label": "egress-nat-lon01",
          "sublabel": "198.51.100.29 · Outbound NAT",
          "nodeType": "edge",
          "x": 30,
          "y": 366,
          "width": 184,
          "height": 74
        },
        {
          "id": "n-api",
          "pinId": "d04-n05",
          "contextLabel": "ARCH-04 · Host: claimflow-api-prod",
          "label": "claimflow-api-prod",
          "sublabel": "10.60.10.14 · App & BACS API",
          "nodeType": "compute",
          "x": 382,
          "y": 72,
          "width": 204,
          "height": 74
        },
        {
          "id": "n-broker",
          "pinId": "d04-n06",
          "contextLabel": "ARCH-04 · Host: bacs-broker-prod",
          "label": "bacs-broker-prod",
          "sublabel": "10.60.10.35 · Ledger Queue",
          "nodeType": "compute",
          "x": 382,
          "y": 170,
          "width": 204,
          "height": 74
        },
        {
          "id": "n-db",
          "pinId": "d04-n08",
          "contextLabel": "ARCH-04 · Host: pg-claims-pri01",
          "label": "pg-claims-pri01",
          "sublabel": "10.60.11.11 · Primary PG16 + Vault",
          "nodeType": "data",
          "x": 382,
          "y": 268,
          "width": 204,
          "height": 74
        },
        {
          "id": "n-ocr",
          "pinId": "d04-n10",
          "contextLabel": "ARCH-04 · Host: ocr-triage-prod",
          "label": "ocr-triage-prod",
          "sublabel": "10.60.10.22 · PDF & OCR Worker",
          "nodeType": "compute",
          "x": 382,
          "y": 366,
          "width": 204,
          "height": 74
        },
        {
          "id": "n-hsm",
          "pinId": "d04-n07",
          "contextLabel": "ARCH-04 · Host: hsm-kms-lon01",
          "label": "hsm-kms-lon01",
          "sublabel": "10.60.20.90 · FIPS 140-3 L3 HSM",
          "nodeType": "ops",
          "x": 756,
          "y": 72,
          "width": 194,
          "height": 74
        },
        {
          "id": "n-dr",
          "pinId": "d04-n09",
          "contextLabel": "ARCH-04 · Host: pg-claims-dr02",
          "label": "pg-claims-dr02",
          "sublabel": "10.62.20.11 · Warm Standby PG16",
          "nodeType": "data",
          "x": 756,
          "y": 226,
          "width": 194,
          "height": 74
        },
        {
          "id": "n-ext",
          "pinId": "d04-n11",
          "contextLabel": "ARCH-04 · Host: ext-ocr-api",
          "label": "ext-ocr-api",
          "sublabel": "198.51.100.204 · External HTTPS",
          "nodeType": "external",
          "x": 756,
          "y": 372,
          "width": 194,
          "height": 72
        }
      ],
      "edges": [
        {
          "id": "e-waf-api",
          "pinId": "d04-e01",
          "contextLabel": "ARCH-04 · Flow: WAF to ClaimFlow API",
          "fromNodeId": "n-waf",
          "toNodeId": "n-api",
          "label": "Portal Claims HTTPS",
          "protocol": "TLS 1.3"
        },
        {
          "id": "e-bacs-brk",
          "pinId": "d04-e02",
          "contextLabel": "ARCH-04 · Flow: BACS Gateway to Broker",
          "fromNodeId": "n-bacs",
          "toNodeId": "n-broker",
          "label": "vw-bacs-syncd Feed",
          "protocol": "mTLS 1.3 Pin"
        },
        {
          "id": "e-bas-db",
          "pinId": "d04-e03",
          "contextLabel": "ARCH-04 · Flow: Bastion to Core Tier",
          "fromNodeId": "n-bastion",
          "toNodeId": "n-db",
          "label": "SRE & Support Console",
          "protocol": "SSH / IAM"
        },
        {
          "id": "e-api-hsm",
          "pinId": "d04-e04",
          "contextLabel": "ARCH-04 · Flow: App Tier to London HSM",
          "fromNodeId": "n-api",
          "toNodeId": "n-hsm",
          "label": "Tenant KEK Unwrap",
          "protocol": "PKCS#11 TLS"
        },
        {
          "id": "e-db-dr",
          "pinId": "d04-e05",
          "contextLabel": "ARCH-04 · Flow: Primary DB to Manchester",
          "fromNodeId": "n-db",
          "toNodeId": "n-dr",
          "label": "Async PG16 WAL",
          "protocol": "TLS 1.3 Stream"
        },
        {
          "id": "e-ocr-ext",
          "pinId": "d04-e06",
          "contextLabel": "ARCH-04 · Flow: OCR Worker",
          "fromNodeId": "n-ocr",
          "toNodeId": "n-ext",
          "label": "Handwriting Trial Feed",
          "protocol": "HTTPS 443 via NAT"
        }
      ],
      "notes": [
        {
          "pinId": "d04-nt01",
          "contextLabel": "ARCH-04 · Schematic Note 1",
          "text": "Note 1: Client on-premise daemon vw-bacs-syncd connects inbound solely to bacs-sync-gw01 (198.51.100.18) for BACS batch polling and signed binary updates."
        },
        {
          "pinId": "d04-nt02",
          "contextLabel": "ARCH-04 · Schematic Note 2",
          "text": "Note 2: uk-man-2 keeps four warm worker nodes in reserve, and tenant envelope keys are held in a second HSM partition there as well as in hsm-kms-lon01 (10.60.20.90)."
        },
        {
          "pinId": "d04-nt03",
          "contextLabel": "ARCH-04 · Schematic Note 3",
          "text": "Note 3: Outbound HTTPS from ocr-triage-prod (10.60.10.22) routed via egress-nat-lon01 (198.51.100.29) to 198.51.100.204 is open for handwriting trial TR-412 only. To be removed from the next revision of this drawing."
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-05",
      "code": "CERT-05",
      "title": "ISO/IEC 27001:2022 Certificate of Registration",
      "subtitle": "Information Security Management System Conformity Certificate",
      "categoryLabel": "CERTIFICATE",
      "date": "19 Nov 2025",
      "author": "Blythegate Certification Ltd",
      "issuerName": "BLYTHEGATE CERTIFICATION LTD · UKAS ACCREDITED CERTIFICATION BODY",
      "standardTitle": "ISO/IEC 27001:2022",
      "certificateNumberPin": {
        "pinId": "d05-num",
        "contextLabel": "CERT-05 · Certificate Number",
        "text": "BLY-27001-2025-4419 (Original Issue: 19 November 2025 · Cycle: Initial Certification)"
      },
      "registeredEntityPin": {
        "pinId": "d05-ent",
        "contextLabel": "CERT-05 · Registered Legal Entity",
        "text": "Varnwick Digital Systems Ltd (Companies House Registration No. 19294038)"
      },
      "scopeStatementPin": {
        "pinId": "d05-scp",
        "contextLabel": "CERT-05 · Certified Scope",
        "text": "The management of information security across corporate IT administration, human resources, finance, commercial contract administration, and first-line telephone helpdesk operations supporting Varnwick enterprise clients."
      },
      "coveredLocationsPin": {
        "pinId": "d05-loc",
        "contextLabel": "CERT-05 · Covered Sites & Locations",
        "text": "Registered Site: Floor 3, 28 St Paul’s Square, Birmingham B3 1RB, United Kingdom (42 in-scope personnel), as defined in SoA v3.1."
      },
      "validityDatesPin": {
        "pinId": "d05-val",
        "contextLabel": "CERT-05 · Validity Window",
        "text": "Effective Date: 19 November 2025 · Expiry Date: 18 November 2028 (Subject to annual surveillance audits by Blythegate; Surveillance 1 scheduled November 2026)."
      },
      "accreditationNotePin": {
        "pinId": "d05-acc",
        "contextLabel": "CERT-05 · Statement of Applicability Reference",
        "text": "Audited in accordance with Statement of Applicability (SoA) Version 3.1 dated 24 October 2025. Blythegate is accredited by UKAS."
      },
      "signatory": "Malcolm Sowerby-Vane, Head of UKAS Certification Schemes"
    },
    {
      "kind": "orgchart",
      "id": "doc-06",
      "code": "ORG-06",
      "title": "Varnwick Digital Systems — organisation chart",
      "subtitle": "Headcount, Site Split & Reporting Lines (Q4 2026)",
      "categoryLabel": "ORG CHART",
      "date": "1 Oct 2026",
      "author": "Imogen Hatherley (Company Secretary)",
      "entityHeaderPin": {
        "pinId": "d06-hdr",
        "contextLabel": "ORG-06 · Entity & Site Summary",
        "text": "Varnwick Digital Systems Ltd (Co. No. 19294038) — Total Headcount: 68 FTE split across Birmingham Corporate HQ (42 FTE, B3 1RB) and Bristol Engineering & Cloud Ops Hub (26 FTE, Temple Gate Studios, BS1 6PL)."
      },
      "nodes": [
        {
          "id": "org-board",
          "pinId": "d06-n01",
          "contextLabel": "ORG-06 · Board of Directors",
          "roleTitle": "Board of Directors & Investor Observer",
          "holderName": "UK Founder Directors (2) · Henrik Ostervik (Board Observer)",
          "department": "CORPORATE GOVERNANCE",
          "meta": "Birmingham B3 1RB · Monthly Board & Infra Committee",
          "tier": 0
        },
        {
          "id": "org-comm",
          "pinId": "d06-n02",
          "contextLabel": "ORG-06 · Commercial & Helpdesk",
          "roleTitle": "VP Commercial & Enterprise Bids",
          "holderName": "Alistair Kelloway",
          "department": "COMMERCIAL & TIER-1/2 HELPDESK (BIRMINGHAM)",
          "meta": "Birmingham B3 1RB · 29 FTE (Sales, Onboarding, 9 Helpdesk Agents led by Y. Darvill)",
          "parentId": "org-board",
          "tier": 1
        },
        {
          "id": "org-gov",
          "pinId": "d06-n03",
          "contextLabel": "ORG-06 · Legal, Governance & SecOps",
          "roleTitle": "Head of Governance, Legal & CoSec (Acting DPO)",
          "holderName": "Imogen Hatherley",
          "department": "LEGAL, HR, FINANCE & COMPLIANCE (BIRMINGHAM)",
          "meta": "Birmingham B3 1RB · 13 FTE (incl. B. Ashworth, SecOps & Compliance Analyst)",
          "parentId": "org-board",
          "tier": 1
        },
        {
          "id": "org-arch",
          "pinId": "d06-n04",
          "contextLabel": "ORG-06 · Platform & Cloud Infrastructure",
          "roleTitle": "Principal Platform & Infrastructure Architect",
          "holderName": "Rohan Pendlebury",
          "department": "CLOUD INFRASTRUCTURE & SRE (BRISTOL HUB)",
          "meta": "Unit 6, Temple Gate Studios, Bristol BS1 6PL · 11 FTE · Owns Tarnbrook uk-lon-1 & uk-man-2",
          "parentId": "org-board",
          "tier": 1
        },
        {
          "id": "org-rel",
          "pinId": "d06-n05",
          "contextLabel": "ORG-06 · Software & Release Engineering",
          "roleTitle": "Lead Release & Integrations Engineer",
          "holderName": "Elowen Stannard",
          "department": "CLAIMFLOW R&D, OCR & BACS CONNECTOR (BRISTOL HUB)",
          "meta": "Unit 6, Temple Gate Studios, Bristol BS1 6PL · 15 FTE · Owns ci-runner-brs01 & vw-bacs-syncd",
          "parentId": "org-arch",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d06-fn01",
          "contextLabel": "ORG-06 · Footnote 1 (Site Segregation)",
          "text": "1. All ClaimFlow SaaS source repositories, build runners (172.24.8.0/24), and Tarnbrook cloud production administration operate exclusively out of the Bristol BS1 6PL engineering hub opened in March 2024."
        },
        {
          "pinId": "d06-fn02",
          "contextLabel": "ORG-06 · Footnote 2",
          "text": "2. Henrik Ostervik (Managing Partner, Ostervik Holdings Pte. Ltd., Singapore) sits as Board Observer, without a vote, for the life of the £6.5m senior loan drawn on 14 April 2026."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-07",
      "code": "REG-07",
      "title": "UK GDPR Article 28 Authorised Sub-Processor Schedule (v1.7)",
      "subtitle": "Contractual Sub-Processor Disclosure for ClaimFlow SaaS Clients",
      "categoryLabel": "SUB-PROCESSOR REGISTER",
      "date": "25 Sep 2026",
      "author": "Imogen Hatherley (Acting DPO)",
      "headerNotePin": {
        "pinId": "d07-hdr",
        "contextLabel": "REG-07 · Contractual Declaration",
        "text": "Pursuant to UK GDPR Article 28(2), Varnwick Digital Systems Ltd engages ONLY the three sub-processors listed below for ClaimFlow SaaS delivery. No personal data or Special Category medical records are transferred outside the United Kingdom."
      },
      "columns": [
        "REF",
        "SUB-PROCESSOR ENTITY",
        "SERVICE FUNCTION",
        "DATA ACCESS & LOCATION",
        "SAFEGUARD / BASIS"
      ],
      "rows": [
        {
          "rowId": "sp01",
          "cells": [
            {
              "pinId": "d07-r01-c01",
              "contextLabel": "REG-07 [SP-01] Ref",
              "text": "SP-01"
            },
            {
              "pinId": "d07-r01-c02",
              "contextLabel": "REG-07 [SP-01] Entity",
              "text": "Tarnbrook Sovereign Cloud Ltd (UK Co. No. 19332114)"
            },
            {
              "pinId": "d07-r01-c03",
              "contextLabel": "REG-07 [SP-01] Function",
              "text": "IaaS compute, HSM custody, object vault & PostgreSQL hosting"
            },
            {
              "pinId": "d07-r01-c04",
              "contextLabel": "REG-07 [SP-01] Location",
              "text": "Encrypted tenant ciphertexts · London (uk-lon-1) & Manchester (uk-man-2), UK"
            },
            {
              "pinId": "d07-r01-c05",
              "contextLabel": "REG-07 [SP-01] Safeguard",
              "text": "UK Domestic DPA · ISO 27001 & Cyber Essentials Plus"
            }
          ]
        },
        {
          "rowId": "sp02",
          "cells": [
            {
              "pinId": "d07-r02-c01",
              "contextLabel": "REG-07 [SP-02] Ref",
              "text": "SP-02"
            },
            {
              "pinId": "d07-r02-c02",
              "contextLabel": "REG-07 [SP-02] Entity",
              "text": "Postmark-UK Relay Ltd (UK Co. No. 19442819)"
            },
            {
              "pinId": "d07-r02-c03",
              "contextLabel": "REG-07 [SP-02] Function",
              "text": "Transactional portal claim-receipt email notifications (no attachments)"
            },
            {
              "pinId": "d07-r02-c04",
              "contextLabel": "REG-07 [SP-02] Location",
              "text": "Claimant email address & ticket reference ID only · London, UK (72h header purge)"
            },
            {
              "pinId": "d07-r02-c05",
              "contextLabel": "REG-07 [SP-02] Safeguard",
              "text": "UK Domestic DPA · TLS 1.3 enforced"
            }
          ]
        },
        {
          "rowId": "sp03",
          "cells": [
            {
              "pinId": "d07-r03-c01",
              "contextLabel": "REG-07 [SP-03] Ref",
              "text": "SP-03"
            },
            {
              "pinId": "d07-r03-c02",
              "contextLabel": "REG-07 [SP-03] Entity",
              "text": "Cragmoor Security Testing Ltd (UK Co. No. 19321145)"
            },
            {
              "pinId": "d07-r03-c03",
              "contextLabel": "REG-07 [SP-03] Function",
              "text": "Independent CREST penetration testing of external ingress gateways"
            },
            {
              "pinId": "d07-r03-c04",
              "contextLabel": "REG-07 [SP-03] Location",
              "text": "Zero access to live member data · Authorised scanner IP 203.0.113.44 (Cheltenham, UK)"
            },
            {
              "pinId": "d07-r03-c05",
              "contextLabel": "REG-07 [SP-03] Safeguard",
              "text": "CREST NDA & Signed Rules of Engagement (ROE-CRG-2026-108)"
            }
          ]
        }
      ]
    },
    {
      "kind": "brief",
      "id": "doc-08",
      "code": "MEMO-08",
      "title": "Trustee procurement checks",
      "subtitle": "Legal advice on the data protection impact assessment (DPIA)",
      "categoryLabel": "LEGAL & DPIA NOTE",
      "date": "12 Oct 2026",
      "author": "Devika Ellershaw (DPO & Senior Legal Counsel)",
      "fromRole": "Devika Ellershaw, Data Protection Officer & Senior Legal Counsel",
      "toRole": "Operational Risk & Procurement Onboarding Team",
      "metadataRows": [
        {
          "label": "DPIA Reference",
          "valuePin": {
            "pinId": "d08-m01",
            "contextLabel": "MEMO-08 · DPIA Reference",
            "text": "WPT-DPIA-2026-019 (High-Risk Processing: Large-Scale Art. 9 Medical & Bereavement Evidence)"
          }
        },
        {
          "label": "Statutory Basis",
          "valuePin": {
            "pinId": "d08-m02",
            "contextLabel": "MEMO-08 · Statutory Basis",
            "text": "UK GDPR Articles 5(1)(f), 9(2)(b), 28, 32, and Chapter V (International Transfers); Pensions Regulator General Code (2024)"
          }
        },
        {
          "label": "Commercial Admin",
          "valuePin": {
            "pinId": "d08-m03",
            "contextLabel": "MEMO-08 · Commercial Admin Status",
            "text": "Procurement verified the Modern Slavery Act statement, ICO fee registration and £10m cyber and professional indemnity cover (valid to September 2027)."
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d08-p01",
          "contextLabel": "MEMO-08 · §1 Special Category & International Transfer Red Line",
          "text": "An ill-health file includes reports from GPs and occupational physicians. These are special category data under Article 9 of the UK GDPR. Under our trust deed we cannot appoint a processor that sends unredacted files abroad without written Board approval, a signed UK International Data Transfer Agreement (IDTA) and a transfer risk assessment."
        },
        {
          "pinId": "d08-p02",
          "contextLabel": "MEMO-08 · §2 Foreign Compulsion & Step-In Governance",
          "text": "Please check who can exercise control over member records from abroad. The ordinary share register will only take you so far. I also need you to check the terms of any secured borrowing, investors’ rights to step in and any administrator accounts held by overseas service teams."
        },
        {
          "pinId": "d08-p03",
          "contextLabel": "MEMO-08 · §3 Routine Commercial Boilerplate Note",
          "text": "My paralegal checked employers’ liability cover, the ICO renewal and the slavery statement. Varnwick signed our standard schedules unamended. All suppliers must repeat recovery tests over six months old before go-live. Components the scanner cannot read get a quarterly manual review. Certification must cover every site we rely on within twelve months. A missed schedule lets us leave without a fee."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-09",
      "code": "REG-09",
      "title": "September vulnerability scan",
      "subtitle": "Security Operations · Monthly summary for clients",
      "categoryLabel": "VULNERABILITY SUMMARY",
      "date": "2 Oct 2026",
      "author": "Brynley Ashworth (SecOps & Compliance Analyst)",
      "headerNotePin": {
        "pinId": "d09-hdr",
        "contextLabel": "REG-09 · Scanner Profile Header",
        "text": "OpenVAS / Trivy Enterprise v0.56 · 30 Sep 2026, 23:00 UTC · Profile vw-prod-nvd-v4. Automatic matching against the National Vulnerability Database excludes packages ending in -vw. These go to quarterly manual review."
      },
      "columns": [
        "ASSET / TARGET",
        "ZONE",
        "CRITICAL / HIGH",
        "MEDIUM / LOW",
        "ANALYST COMMENTARY"
      ],
      "rows": [
        {
          "rowId": "vs01",
          "cells": [
            {
              "pinId": "d09-r01-c01",
              "contextLabel": "REG-09 [Row 01] Asset",
              "text": "edge-waf-lon01 (198.51.100.10)"
            },
            {
              "pinId": "d09-r01-c02",
              "contextLabel": "REG-09 [Row 01] Zone",
              "text": "uk-lon-1 DMZ"
            },
            {
              "pinId": "d09-r01-c03",
              "contextLabel": "REG-09 [Row 01] Crit/High",
              "text": "0 Critical / 0 High"
            },
            {
              "pinId": "d09-r01-c04",
              "contextLabel": "REG-09 [Row 01] Med/Low",
              "text": "0 Medium / 1 Low"
            },
            {
              "pinId": "d09-r01-c05",
              "contextLabel": "REG-09 [Row 01] Notes",
              "text": "TLS 1.3 cipher suite clean; HSTS preload header active."
            }
          ]
        },
        {
          "rowId": "vs02",
          "cells": [
            {
              "pinId": "d09-r02-c01",
              "contextLabel": "REG-09 [Row 02] Asset",
              "text": "bacs-sync-gw01 (198.51.100.18)"
            },
            {
              "pinId": "d09-r02-c02",
              "contextLabel": "REG-09 [Row 02] Zone",
              "text": "uk-lon-1 DMZ"
            },
            {
              "pinId": "d09-r02-c03",
              "contextLabel": "REG-09 [Row 02] Crit/High",
              "text": "0 Critical / 0 High"
            },
            {
              "pinId": "d09-r02-c04",
              "contextLabel": "REG-09 [Row 02] Med/Low",
              "text": "0 Medium / 0 Low"
            },
            {
              "pinId": "d09-r02-c05",
              "contextLabel": "REG-09 [Row 02] Notes",
              "text": "mTLS client-certificate enforcement verified; Envoy 1.31.2 current."
            }
          ]
        },
        {
          "rowId": "vs03",
          "cells": [
            {
              "pinId": "d09-r03-c01",
              "contextLabel": "REG-09 [Row 03] Asset",
              "text": "ocr-triage-prod (10.60.10.22)"
            },
            {
              "pinId": "d09-r03-c02",
              "contextLabel": "REG-09 [Row 03] Zone",
              "text": "uk-lon-1 Prod"
            },
            {
              "pinId": "d09-r03-c03",
              "contextLabel": "REG-09 [Row 03] Crit/High",
              "text": "0 Critical / 0 High"
            },
            {
              "pinId": "d09-r03-c04",
              "contextLabel": "REG-09 [Row 03] Med/Low",
              "text": "0 Medium / 2 Low"
            },
            {
              "pinId": "d09-r03-c05",
              "contextLabel": "REG-09 [Row 03] Notes",
              "text": "Base Debian 12 image patched; 3 custom *-vw native binaries skipped per profile rule."
            }
          ]
        },
        {
          "rowId": "vs04",
          "cells": [
            {
              "pinId": "d09-r04-c01",
              "contextLabel": "REG-09 [Row 04] Asset",
              "text": "claimflow-api-prod & pg-claims-pri01"
            },
            {
              "pinId": "d09-r04-c02",
              "contextLabel": "REG-09 [Row 04] Zone",
              "text": "uk-lon-1 Prod"
            },
            {
              "pinId": "d09-r04-c03",
              "contextLabel": "REG-09 [Row 04] Crit/High",
              "text": "0 Critical / 0 High"
            },
            {
              "pinId": "d09-r04-c04",
              "contextLabel": "REG-09 [Row 04] Med/Low",
              "text": "0 Medium / 1 Low"
            },
            {
              "pinId": "d09-r04-c05",
              "contextLabel": "REG-09 [Row 04] Notes",
              "text": "PostgreSQL 16.4 & Go 1.23.1 runtime up to date."
            }
          ]
        },
        {
          "rowId": "vs05",
          "cells": [
            {
              "pinId": "d09-r05-c01",
              "contextLabel": "REG-09 [Row 05] Asset",
              "text": "portal-v3-retired.varnwick.example"
            },
            {
              "pinId": "d09-r05-c02",
              "contextLabel": "REG-09 [Row 05] Zone",
              "text": "External CT Watch"
            },
            {
              "pinId": "d09-r05-c03",
              "contextLabel": "REG-09 [Row 05] Crit/High",
              "text": "0 Critical / 0 High"
            },
            {
              "pinId": "d09-r05-c04",
              "contextLabel": "REG-09 [Row 05] Med/Low",
              "text": "0 Medium / 1 Low (Info)"
            },
            {
              "pinId": "d09-r05-c05",
              "contextLabel": "REG-09 [Row 05] Notes",
              "text": "Historical Certificate Transparency alert (cert expired 14 May 2026); DNS A/AAAA sinkholed (NXDOMAIN) and VIP decommissioned Apr 2026."
            }
          ]
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-10",
      "code": "REG-10",
      "title": "Companies House — charges and filings",
      "subtitle": "Registry Search — Varnwick Digital Systems Ltd (Company No. 19294038)",
      "categoryLabel": "CORPORATE REGISTRY",
      "date": "12 Oct 2026",
      "author": "Wrenbrook Legal Paralegal Desk (Companies House Direct Pull)",
      "headerNotePin": {
        "pinId": "d10-hdr",
        "contextLabel": "REG-10 · Search Header",
        "text": "Official Companies House Extract pulled 12 Oct 2026 08:40 BST for Varnwick Digital Systems Ltd (Incorporated 04 Apr 2018 · Active · Registered Office: Floor 3, 28 St Paul’s Square, Birmingham B3 1RB)."
      },
      "columns": [
        "FILING DATE",
        "FORM / CODE",
        "COUNTERPARTY / HOLDER",
        "MATERIAL COVENANTS & PARTICULARS"
      ],
      "rows": [
        {
          "rowId": "ch01",
          "cells": [
            {
              "pinId": "d10-r01-c01",
              "contextLabel": "REG-10 [Row 01] Date",
              "text": "06 Apr 2026"
            },
            {
              "pinId": "d10-r01-c02",
              "contextLabel": "REG-10 [Row 01] Form",
              "text": "CS01 Confirmation Statement"
            },
            {
              "pinId": "d10-r01-c03",
              "contextLabel": "REG-10 [Row 01] Party",
              "text": "UK Founder Shareholders (100% Ordinary A Shares)"
            },
            {
              "pinId": "d10-r01-c04",
              "contextLabel": "REG-10 [Row 01] Particulars",
              "text": "120,000 Ordinary £0.01 shares held by two UK-resident founder directors; SIC 62012 (Business & domestic software development)."
            }
          ]
        },
        {
          "rowId": "ch02",
          "cells": [
            {
              "pinId": "d10-r02-c01",
              "contextLabel": "REG-10 [Row 02] Date",
              "text": "19 Dec 2025"
            },
            {
              "pinId": "d10-r02-c02",
              "contextLabel": "REG-10 [Row 02] Form",
              "text": "AA Micro/Small Full Accounts"
            },
            {
              "pinId": "d10-r02-c03",
              "contextLabel": "REG-10 [Row 02] Party",
              "text": "Board of Directors"
            },
            {
              "pinId": "d10-r02-c04",
              "contextLabel": "REG-10 [Row 02] Particulars",
              "text": "FY2025 net cash £410k prior to the April 2026 loan; the going-concern note was removed when the loan was drawn."
            }
          ]
        },
        {
          "rowId": "ch03",
          "cells": [
            {
              "pinId": "d10-r03-c01",
              "contextLabel": "REG-10 [Row 03] Date",
              "text": "12 Jan 2026"
            },
            {
              "pinId": "d10-r03-c02",
              "contextLabel": "REG-10 [Row 03] Form",
              "text": "MR04 Full Satisfaction"
            },
            {
              "pinId": "d10-r03-c03",
              "contextLabel": "REG-10 [Row 03] Party",
              "text": "Midlands Commercial Equipment Leasing Ltd"
            },
            {
              "pinId": "d10-r03-c04",
              "contextLabel": "REG-10 [Row 03] Particulars",
              "text": "Routine 2022 Birmingham office fit-out lease charge (£45,000) paid and satisfied in full."
            }
          ]
        },
        {
          "rowId": "ch04",
          "cells": [
            {
              "pinId": "d10-r04-c01",
              "contextLabel": "REG-10 [Row 04] Date",
              "text": "14 Apr 2026"
            },
            {
              "pinId": "d10-r04-c02",
              "contextLabel": "REG-10 [Row 04] Form",
              "text": "MR01 Debenture · Charge 192940380004 (OUTSTANDING)"
            },
            {
              "pinId": "d10-r04-c03",
              "contextLabel": "REG-10 [Row 04] Party",
              "text": "Ostervik Holdings Pte. Ltd. (Singapore UEN 202109482K)"
            },
            {
              "pinId": "d10-r04-c04",
              "contextLabel": "REG-10 [Row 04] Particulars",
              "text": "£6,500,000 senior loan, seven years, secured on company assets and receivables. Fixed repayments from 2028. No voting rights, no conversion into shares, and no lender consent needed for spending within the business."
            }
          ]
        },
        {
          "rowId": "ch05",
          "cells": [
            {
              "pinId": "d10-r05-c01",
              "contextLabel": "REG-10 [Row 05] Date",
              "text": "14 Apr 2026"
            },
            {
              "pinId": "d10-r05-c02",
              "contextLabel": "REG-10 [Row 05] Form",
              "text": "MR01 Annex B · Reporting Schedule"
            },
            {
              "pinId": "d10-r05-c03",
              "contextLabel": "REG-10 [Row 05] Party",
              "text": "Ostervik Holdings Pte. Ltd. (Singapore UEN 202109482K)"
            },
            {
              "pinId": "d10-r05-c04",
              "contextLabel": "REG-10 [Row 05] Particulars",
              "text": "Borrower sends the Lender its management accounts each quarter and may invite one observer to board meetings. The Lender is given no access to production systems or customer data."
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-11",
      "code": "LOG-11",
      "title": "London gateway traffic · 7-day extract",
      "subtitle": "uk-lon-1 · Flow and proxy events from egress-nat-lon01 and bacs-sync-gw01",
      "categoryLabel": "NETWORK & API LOGS",
      "date": "12 Oct 2026",
      "author": "Exported by R. Pendlebury (Tarnbrook Flow Collector)",
      "systemName": "tarnbrook-netflow-lon01 (egress-nat-lon01 + bacs-sync-gw01)",
      "queryWindowPin": {
        "pinId": "d11-qw",
        "contextLabel": "LOG-11 · Query Filter",
        "text": "Query: node IN (bacs-sync-gw01, egress-nat-lon01, uat-gw-lon01) AND (bytes >= 65536 OR severity >= WARN OR event_type = AUDIT_SAMPLE) · Window: 2026-10-06T00:00Z..2026-10-12T07:00Z · Note: existing production client tenants + Wrenbrook UAT"
      },
      "entries": [
        {
          "pinId": "d11-e07",
          "contextLabel": "LOG-11 · Row 01",
          "timestamp": "2026-10-06T01:10:04Z",
          "actor": "svc-os-mirror",
          "sourceIp": "10.60.10.14",
          "action": "HTTPS_GET_DEB_REPO",
          "target": "mirror.tarnbrook-cloud.example:443",
          "outcome": "ALLOW",
          "detail": "BYTES_IN=135,108 · INDEX=stable"
        },
        {
          "pinId": "d11-e01",
          "contextLabel": "LOG-11 · Row 02",
          "timestamp": "2026-10-07T01:10:03Z",
          "actor": "svc-os-mirror",
          "sourceIp": "10.60.10.14",
          "action": "HTTPS_GET_DEB_REPO",
          "target": "mirror.tarnbrook-cloud.example:443",
          "outcome": "ALLOW",
          "detail": "BYTES_IN=18,442,110 · UK sovereign Debian security mirror sync"
        },
        {
          "pinId": "d11-e02",
          "contextLabel": "LOG-11 · Row 03",
          "timestamp": "2026-10-08T10:22:41Z",
          "actor": "unauthenticated-client",
          "sourceIp": "203.0.113.44",
          "action": "MTLS_HANDSHAKE_REPLAY_BURST",
          "target": "bacs-sync-gw01 (198.51.100.18:443)",
          "outcome": "DENY_TLS_ALERT",
          "detail": "ATTEMPTS=340 · ERR=403_MTLS_CERT_REVOKED_OR_UNPINNED · SESSIONS_ESTABLISHED=0"
        },
        {
          "pinId": "d11-e08",
          "contextLabel": "LOG-11 · Row 04",
          "timestamp": "2026-10-08T10:30:00Z",
          "actor": "svc-notify-relay",
          "sourceIp": "10.60.10.14",
          "action": "SMTP_TLS_RECEIPT",
          "target": "relay.postmark-uk.example:587 (via egress-nat-lon01)",
          "outcome": "ALLOW",
          "detail": "EVENT_TYPE=AUDIT_SAMPLE · MESSAGES=34 · ATTACHMENTS=0"
        },
        {
          "pinId": "d11-e03",
          "contextLabel": "LOG-11 · Row 05",
          "timestamp": "2026-10-08T14:37:19Z",
          "actor": "svc-ocr-trial",
          "sourceIp": "10.60.10.22 (ocr-triage-prod)",
          "action": "TRIAL_OCR_DISPATCH",
          "target": "198.51.100.204 (api-us.bractonparse.example:443)",
          "outcome": "HTTP_200_OK",
          "detail": "POST /v2/extract/full-document · MIME=application/pdf · BYTES_OUT=4,812,900 · FILE=STAFF_HANDWRITING_SET_B.pdf · REF=TR-412 · TENANT_SCOPE=ocr-lab-synthetic (NINO_PREFIX=ZZ9999)"
        },
        {
          "pinId": "d11-e09",
          "contextLabel": "LOG-11 · Row 06",
          "timestamp": "2026-10-09T01:10:06Z",
          "actor": "svc-os-mirror",
          "sourceIp": "10.60.10.14",
          "action": "HTTPS_GET_DEB_REPO",
          "target": "mirror.tarnbrook-cloud.example:443",
          "outcome": "ALLOW",
          "detail": "BYTES_IN=136,711 · INDEX=stable"
        },
        {
          "pinId": "d11-e04",
          "contextLabel": "LOG-11 · Row 07",
          "timestamp": "2026-10-09T02:14:02Z",
          "actor": "token:wrenbrook-uat-01",
          "sourceIp": "192.0.2.88",
          "action": "BULK_BACS_CSV_PULL",
          "target": "uat-sandbox.claimflow.varnwick.example:443 (uat-gw-lon01)",
          "outcome": "ALLOW",
          "detail": "FILE=BATCH_BACS_DUMP_50K.csv · ROWS=50,000 · BYTES_OUT=28,410,200 · TENANT=wrenbrook-uat-synthetic (NINO_PREFIX=ZZ9999)"
        },
        {
          "pinId": "d11-e05",
          "contextLabel": "LOG-11 · Row 08",
          "timestamp": "2026-10-10T09:05:11Z",
          "actor": "svc-notify-relay",
          "sourceIp": "10.60.10.14",
          "action": "SMTP_TLS_RECEIPT",
          "target": "relay.postmark-uk.example:587 (via egress-nat-lon01)",
          "outcome": "ALLOW",
          "detail": "EVENT_TYPE=AUDIT_SAMPLE · BYTES_OUT=48,920 · MESSAGES=62 · ATTACHMENTS=0 · Claim acknowledgement reference numbers only"
        },
        {
          "pinId": "d11-e06",
          "contextLabel": "LOG-11 · Row 09",
          "timestamp": "2026-10-11T16:48:55Z",
          "actor": "svc-ocr-trial",
          "sourceIp": "10.60.10.22 (ocr-triage-prod)",
          "action": "TRIAL_OCR_DISPATCH",
          "target": "198.51.100.204 (api-us.bractonparse.example:443)",
          "outcome": "DENY_EGRESS_RULE",
          "detail": "BYTES_OUT=0 · TR-412 CLOSED=2026-10-09T17:00Z · SCHEDULED_JOB_DISABLED=2026-10-12 · TENANT_SCOPE=ocr-lab-synthetic (NINO_PREFIX=ZZ9999)"
        },
        {
          "pinId": "d11-e10",
          "contextLabel": "LOG-11 · Row 10",
          "timestamp": "2026-10-12T01:10:03Z",
          "actor": "svc-os-mirror",
          "sourceIp": "10.60.10.14",
          "action": "HTTPS_GET_DEB_REPO",
          "target": "mirror.tarnbrook-cloud.example:443",
          "outcome": "ALLOW",
          "detail": "BYTES_IN=137,202 · INDEX=stable"
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-12",
      "code": "LOG-12",
      "title": "Bastion, cloud access and helpdesk logs",
      "subtitle": "uk-lon-1 · Privileged sessions, key rotation and log forwarding",
      "categoryLabel": "IAM & AUDIT LOGS",
      "date": "12 Oct 2026",
      "author": "Exported by B. Ashworth (Central Audit Index)",
      "systemName": "adm-bastion-lon01 + claimflow-iam-auditd",
      "queryWindowPin": {
        "pinId": "d12-qw",
        "contextLabel": "LOG-12 · Export Header Note",
        "text": "Source: central audit index (WORM archive, 365 days online) · Oldest record in query results 2025-10-12T00:00Z · Extract: 5–11 October 2026, existing production tenants and board access."
      },
      "entries": [
        {
          "pinId": "d12-e01",
          "contextLabel": "LOG-12 · Row 01",
          "timestamp": "2026-10-05T08:52:10Z",
          "actor": "r.pendlebury@varnwick.example",
          "sourceIp": "192.0.2.9",
          "action": "BASTION_SSH_LOGIN",
          "target": "adm-bastion-lon01 (198.51.100.46)",
          "outcome": "ALLOW",
          "detail": "AUTH=SSO_OIDC+FIDO2_HARDWARE_KEY · LOCATION=BRISTOL_HUB"
        },
        {
          "pinId": "d12-e08",
          "contextLabel": "LOG-12 · Row 02",
          "timestamp": "2026-10-05T09:10:45Z",
          "actor": "r.pendlebury@varnwick.example",
          "sourceIp": "192.0.2.9",
          "action": "BASTION_SSH_LOGOUT",
          "target": "adm-bastion-lon01 (198.51.100.46)",
          "outcome": "OK",
          "detail": "DURATION=1115s · EXIT=0"
        },
        {
          "pinId": "d12-e02",
          "contextLabel": "LOG-12 · Row 03",
          "timestamp": "2026-10-06T03:00:00Z",
          "actor": "svc-hsm-rotator",
          "sourceIp": "10.60.20.90",
          "action": "TENANT_KEK_90D_ROTATE",
          "target": "hsm-kms-lon01",
          "outcome": "SUCCESS",
          "detail": "ALGO=AES-256-GCM · FIPS_140_3_L3=VERIFIED · UK_CUSTODIAN_QUORUM=2_OF_3"
        },
        {
          "pinId": "d12-e03",
          "contextLabel": "LOG-12 · Row 04",
          "timestamp": "2026-10-07T22:18:44Z",
          "actor": "r.pendlebury@varnwick.example",
          "sourceIp": "192.0.2.9",
          "action": "BASTION_SSH_LOGIN",
          "target": "adm-bastion-lon01 (198.51.100.46)",
          "outcome": "ALLOW",
          "detail": "AUTH=SSO_OIDC+FIDO2_HARDWARE_KEY · LOCATION=BRISTOL_HUB · CHANGE=KERNEL-PATCH-1007"
        },
        {
          "pinId": "d12-e09",
          "contextLabel": "LOG-12 · Row 05",
          "timestamp": "2026-10-07T22:31:10Z",
          "actor": "r.pendlebury@varnwick.example",
          "sourceIp": "192.0.2.9",
          "action": "BASTION_SSH_LOGOUT",
          "target": "adm-bastion-lon01 (198.51.100.46)",
          "outcome": "OK",
          "detail": "CHANGE=KERNEL-PATCH-1007 · EXIT=0"
        },
        {
          "pinId": "d12-e04",
          "contextLabel": "LOG-12 · Row 06",
          "timestamp": "2026-10-09T11:41:09Z",
          "actor": "y.darvill@varnwick.example",
          "sourceIp": "192.0.2.4",
          "action": "SUPPORT_CONSOLE_LOGIN",
          "target": "claimflow-api-prod (admin-portal)",
          "outcome": "ALLOW",
          "detail": "AUTH=SSO_OIDC+FIDO2_HARDWARE_KEY · LOCATION=BIRMINGHAM_HQ · MASKING=ON"
        },
        {
          "pinId": "d12-e05",
          "contextLabel": "LOG-12 · Row 07",
          "timestamp": "2026-10-09T11:46:32Z",
          "actor": "y.darvill@varnwick.example",
          "sourceIp": "192.0.2.4",
          "action": "EXPORT_CLAIM_PAYOUT_CSV",
          "target": "pg-claims-pri01 (claims_disbursement_view)",
          "outcome": "DENY",
          "detail": "TENANT_SCOPE=EXISTING_PROD · ERR=BULK_EXPORT_DISABLED · ROWS=0 · Agent sent to the reporting team, ticket HD-2207"
        },
        {
          "pinId": "d12-e10",
          "contextLabel": "LOG-12 · Row 08",
          "timestamp": "2026-10-09T11:49:01Z",
          "actor": "y.darvill@varnwick.example",
          "sourceIp": "192.0.2.4",
          "action": "SUPPORT_CONSOLE_LOGOUT",
          "target": "claimflow-api-prod (admin-portal)",
          "outcome": "OK",
          "detail": "SESSION=CLOSED"
        },
        {
          "pinId": "d12-e06",
          "contextLabel": "LOG-12 · Row 09",
          "timestamp": "2026-10-10T00:00:04Z",
          "actor": "siem-forwarder-lon01",
          "sourceIp": "10.60.10.14",
          "action": "LOCAL_BUFFER_ROTATE",
          "target": "/var/log/claimflow-audit.ring",
          "outcome": "ROTATED_14D",
          "detail": "UPSTREAM=ACK · LAST_ACK=2026-10-10T00:00:02Z · ARCHIVE=WORM_365D · RING_WINDOW=14D"
        },
        {
          "pinId": "d12-e07",
          "contextLabel": "LOG-12 · Row 10",
          "timestamp": "2026-10-11T23:04:51Z",
          "actor": "h.ostervik@ostervik-ops.example",
          "sourceIp": "203.0.113.211",
          "action": "SSO_LOGIN",
          "target": "board-papers.varnwick.example",
          "outcome": "ALLOW",
          "detail": "ROLE=BOARD_PAPERS_READ · PRODUCTION_ROLES=NONE · POP=SG-SIN · FILE_OPENED=SEPTEMBER_MINUTES.pdf"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-13",
      "code": "NOTES-13",
      "title": "London to Manchester recovery exercise",
      "subtitle": "Bristol engineering review · 26 March 2026 · uk-lon-1 to uk-man-2",
      "categoryLabel": "DR POST-MORTEM",
      "date": "27 Mar 2026",
      "author": "Rohan Pendlebury (Principal Platform Architect)",
      "meetingLocation": "Bristol Temple Gate Hub — Room 2B / Video Link",
      "attendeesPin": {
        "pinId": "d13-att",
        "contextLabel": "NOTES-13 · Attendees",
        "text": "Rohan Pendlebury (Chair), Elowen Stannard, Brynley Ashworth (dial-in). Apologies: Alistair Kelloway (client dinner)."
      },
      "agendaItems": [
        {
          "heading": "Exercise Objective & Simulated Outage Scenario",
          "entries": [
            {
              "pinId": "d13-a01-e01",
              "contextLabel": "NOTES-13 · §1.1 Exercise Scope",
              "text": "Simulated full isolation of Tarnbrook London Docklands (uk-lon-1, including hsm-kms-lon01) at 06:00 GMT on Thursday 26 March 2026, and brought the service up in Manchester (uk-man-2)."
            },
            {
              "pinId": "d13-a01-e02",
              "contextLabel": "NOTES-13 · §1.2 RPO Replication Check",
              "text": "Asynchronous PostgreSQL 16 WAL streaming into pg-claims-dr02 (10.62.20.11) showed a replication lag of only 42 seconds prior to cutover—raw encrypted disk blocks arrived within the 15-minute RPO target."
            }
          ]
        },
        {
          "heading": "Compute Scale-Up & Database Promotion",
          "entries": [
            {
              "pinId": "d13-a02-e01",
              "contextLabel": "NOTES-13 · §2.1 Replica Promotion",
              "text": "pg-claims-dr02 was promoted at 06:21 and took simulated portal load without errors. Two test claims were opened, read and paid to the dummy ledger."
            },
            {
              "pinId": "d13-a02-e02",
              "contextLabel": "NOTES-13 · §2.2 Worker Allocation Timing",
              "text": "The four reserved worker nodes in uk-man-2 answered at 06:34. No extra nodes had to be ordered."
            }
          ]
        },
        {
          "heading": "Key Management & Recovery Run Outcome",
          "entries": [
            {
              "pinId": "d13-a03-e01",
              "contextLabel": "NOTES-13 · §3.1 Key Unwrap & Cutover",
              "text": "The Manchester HSM partition unwrapped every tenant key while hsm-kms-lon01 stayed isolated. Portal, claims and payout queue were all confirmed at 07:46, one hour and 46 minutes after the start."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d13-act01",
          "contextLabel": "NOTES-13 · Action 01",
          "text": "R. Pendlebury to book the next exercise for 23 September 2026."
        },
        {
          "pinId": "d13-act02",
          "contextLabel": "NOTES-13 · Action 02",
          "text": "B. Ashworth to send the recovery timings to Bid Desk and Operations."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-14",
      "code": "POL-14",
      "title": "Statement of Applicability v3.1 and scope annex",
      "subtitle": "ISO 27001 · Certificate BLY-27001-2025-4419",
      "categoryLabel": "SOA & ISMS SCOPE",
      "date": "24 Oct 2025",
      "author": "Imogen Hatherley (Head of Governance, Legal & CoSec)",
      "docControl": {
        "versionPin": {
          "pinId": "d14-ctl-01",
          "contextLabel": "POL-14 · Version",
          "text": "SoA Version 3.1 · Signed 24 October 2025 for Blythegate Stage 2 Audit"
        },
        "ownerPin": {
          "pinId": "d14-ctl-02",
          "contextLabel": "POL-14 · Owner",
          "text": "Imogen Hatherley, Head of Governance, Legal & CoSec"
        },
        "reviewCyclePin": {
          "pinId": "d14-ctl-03",
          "contextLabel": "POL-14 · Audit Cycle",
          "text": "Reviewed prior to Surveillance Audit 1 (Scheduled late Nov 2026)"
        },
        "classificationPin": {
          "pinId": "d14-ctl-04",
          "contextLabel": "POL-14 · Classification",
          "text": "Restricted — Auditor & Client Governance Inspection Copy"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "In-Scope Physical & Logical Boundary (Clause 4.3)",
          "clauses": [
            {
              "pinId": "d14-s01-c01",
              "contextLabel": "POL-14 · §1.1 Birmingham Corporate Boundary",
              "text": "1.1 The certified Information Security Management System encompasses corporate office networks, Microsoft 365 back-office tenancy, HR personnel files, finance ledger administration, and first-line telephone call-logging at Floor 3, 28 St Paul’s Square, Birmingham B3 1RB."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Explicit Scope Exclusions & Deferred Environments",
          "clauses": [
            {
              "pinId": "d14-s02-c01",
              "contextLabel": "POL-14 · §2.1 Exclusion of Bristol Engineering & CI/CD",
              "text": "2.1 Satellite engineering office at Unit 6, Temple Gate Studios, Bristol BS1 6PL (product development and build systems) is outside the initial Stage 2 certification boundary pending Phase 2 multi-site extension."
            },
            {
              "pinId": "d14-s02-c02",
              "contextLabel": "POL-14 · §2.2 Exclusion of Live Tarnbrook SaaS Environments",
              "text": "2.2 Dedicated client cloud hosting tenancies (Tarnbrook uk-lon-1 and uk-man-2) are excluded from the initial Annex A control sample; Stage 2 evidence sampling covered Birmingham HQ corporate IT assets only."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d14-rn01",
          "contextLabel": "POL-14 · Governance Footnote (2026 Surveillance Deferral)",
          "text": "Revision Note (Sep 2026): Phase 2 multi-site scope expansion covering Bristol BS1 6PL and Tarnbrook cloud environments is scheduled for Q2 2027 following Surveillance Audit 1."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-15",
      "code": "MAIL-15",
      "title": "RE: Handwriting Trial TR-412 — Bractonparse",
      "subtitle": "Exported Internal Thread (Bristol Engineering / Legal / Commercial)",
      "categoryLabel": "EMAIL THREAD",
      "date": "2 Oct 2026",
      "author": "Elowen Stannard / Imogen Hatherley / Alistair Kelloway",
      "messages": [
        {
          "messageId": "m15-01",
          "from": "Elowen Stannard <e.stannard@varnwick.example>",
          "to": "Imogen Hatherley <i.hatherley@varnwick.example>",
          "cc": "Alistair Kelloway <a.kelloway@varnwick.example>",
          "sentAt": "1 Oct 2026, 16:12 BST",
          "subject": "Handwriting Trial TR-412 — Bractonparse",
          "headerPin": {
            "pinId": "d15-m01-h",
            "contextLabel": "MAIL-15 · Msg 01 Header",
            "text": "From Elowen Stannard to Imogen Hatherley, Cc Alistair Kelloway (1 Oct 2026 16:12 BST)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d15-m01-p01",
              "contextLabel": "MAIL-15 · Msg 01 ¶01",
              "text": "Imogen, checking in on ticket TR-412 ahead of next week’s onboarding questionnaires. The handwriting trial with Bractonparse Analytics Inc. has now read 200 pages. All of them were written by staff, with invented names and invented ailments. Alistair wrote forty and appears to have enjoyed it."
            },
            {
              "pinId": "d15-m01-p02",
              "contextLabel": "MAIL-15 · Msg 01 ¶02",
              "text": "It came in at 96% against 97% for our own reader. Before anybody gets excited: where would we stand on contract paperwork if we ever wanted to use them on real claims?"
            },
            {
              "pinId": "d15-m01-p03",
              "contextLabel": "MAIL-15 · Msg 01 ¶03",
              "text": "Should we let the trial run to the end, or stop now?"
            }
          ],
          "signature": "Elowen Stannard · Lead Release & Integrations Engineer · Bristol Hub"
        },
        {
          "messageId": "m15-02",
          "from": "Imogen Hatherley <i.hatherley@varnwick.example>",
          "to": "Elowen Stannard <e.stannard@varnwick.example>; Alistair Kelloway <a.kelloway@varnwick.example>",
          "sentAt": "2 Oct 2026, 09:28 BST",
          "subject": "RE: Handwriting Trial TR-412 — Bractonparse",
          "headerPin": {
            "pinId": "d15-m02-h",
            "contextLabel": "MAIL-15 · Msg 02 Header",
            "text": "From Imogen Hatherley to Elowen Stannard & Alistair Kelloway (2 Oct 2026 09:28 BST)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d15-m02-p01",
              "contextLabel": "MAIL-15 · Msg 02 ¶01",
              "text": "We would stand nowhere. There is no signed UK IDTA, and their standard terms keep every page for 30 days in the United States. Nothing about a real person may go to them. For 200 pages of made-up ailments I have no objection. They stay off the sub-processor schedule, because they do not process anything for our clients."
            }
          ],
          "signature": "Imogen Hatherley · Head of Governance, Legal & CoSec (Acting DPO)"
        },
        {
          "messageId": "m15-03",
          "from": "Alistair Kelloway <a.kelloway@varnwick.example>",
          "to": "Imogen Hatherley <i.hatherley@varnwick.example>; Elowen Stannard <e.stannard@varnwick.example>",
          "sentAt": "2 Oct 2026, 10:05 BST",
          "subject": "RE: Handwriting Trial TR-412 — Bractonparse",
          "headerPin": {
            "pinId": "d15-m03-h",
            "contextLabel": "MAIL-15 · Msg 03 Header",
            "text": "From Alistair Kelloway to Imogen Hatherley & Elowen Stannard (2 Oct 2026 10:05 BST)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d15-m03-p01",
              "contextLabel": "MAIL-15 · Msg 03 ¶01",
              "text": "Let it run to Friday 9 October as planned, then close the firewall rule. If it is no better than our own reader, there is nothing to buy. I would like my forty pages back."
            }
          ],
          "signature": "Alistair Kelloway · VP Commercial & Enterprise Bids"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-16",
      "code": "NOTES-16",
      "title": "Monthly Infrastructure, Budget & Investor Observer Committee Minutes",
      "subtitle": "Varnwick Digital Systems Ltd — Corporate Governance Record",
      "categoryLabel": "COMMITTEE MINUTES",
      "date": "15 Sep 2026",
      "author": "Imogen Hatherley (Company Secretary)",
      "meetingLocation": "Birmingham HQ Boardroom & Singapore Video Bridge",
      "attendeesPin": {
        "pinId": "d16-att",
        "contextLabel": "NOTES-16 · Attendees",
        "text": "UK Founder Directors, Henrik Ostervik (Board Observer — Ostervik Holdings), Alistair Kelloway, Rohan Pendlebury, Imogen Hatherley (Secretary)."
      },
      "agendaItems": [
        {
          "heading": "Manchester (uk-man-2) Standby Budget and Exercise Calendar",
          "entries": [
            {
              "pinId": "d16-a01-e01",
              "contextLabel": "NOTES-16 · §1.1 Architect Presentation",
              "text": "R. Pendlebury confirmed that the four reserved worker nodes and the second HSM partition in Manchester stay in the budget at £68,000 a year."
            },
            {
              "pinId": "d16-a01-e02",
              "contextLabel": "NOTES-16 · §1.2 Infrastructure Budget Decision",
              "text": "The recovery exercise planned for 23 September has been moved to Wednesday 4 November 2026, because Tarnbrook is replacing network switches in Manchester this month. No exercise will be run before then."
            }
          ]
        },
        {
          "heading": "Observer’s Questions",
          "entries": [
            {
              "pinId": "d16-a02-e01",
              "contextLabel": "NOTES-16 · §2.1 Observer’s Questions",
              "text": "H. Ostervik asked whether his Singapore team could watch the service metrics. The directors said no. He said that he had only been curious, and thanked them for the quarterly accounts."
            }
          ]
        },
        {
          "heading": "Premises & General Administration (Routine Business)",
          "entries": [
            {
              "pinId": "d16-a03-e01",
              "contextLabel": "NOTES-16 · §3.1 Office Cleaning & Cycle Storage",
              "text": "Approved £1,400 renewal of Bristol Temple Gate cycle-cage keyfobs and deferred replacement of Birmingham boardroom espresso machine to Q1."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d16-act01",
          "contextLabel": "NOTES-16 · Action 01",
          "text": "R. Pendlebury to run the Manchester exercise on 4 November and to send the timings to Bid Desk."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-17",
      "code": "LOG-17",
      "title": "Bristol CI/CD Build Runner & Connector Release Pipeline Log",
      "subtitle": "Release Audit Trail for vw-bacs-syncd (ci-runner-brs01 · 172.24.8.15)",
      "categoryLabel": "CI/CD BUILD LOGS",
      "date": "12 Oct 2026",
      "author": "Exported by E. Stannard (Buildkite / Harbor Release Registry)",
      "systemName": "ci-runner-brs01 -> sync.claimflow.varnwick.example/releases",
      "queryWindowPin": {
        "pinId": "d17-qw",
        "contextLabel": "LOG-17 · Pipeline Scope",
        "text": "Pipeline: prod-vw-bacs-syncd-release · Window: 2026-08-20T00:00Z..2026-10-12T00:00Z · Target Channel: stable-auto-update"
      },
      "entries": [
        {
          "pinId": "d17-e01",
          "contextLabel": "LOG-17 · Row 01",
          "timestamp": "2026-08-24T00:01:00Z",
          "actor": "cosign-hsm-daemon",
          "sourceIp": "172.24.8.15",
          "action": "SIGNING_CERT_RENEWAL",
          "target": "token:cosign-brs-prod-02",
          "outcome": "RENEWED",
          "detail": "SLOT=cosign-brs-prod-02 · NOT_AFTER=2027-08-23T23:59Z · STATUS=ACTIVE"
        },
        {
          "pinId": "d17-e06",
          "contextLabel": "LOG-17 · Row 02",
          "timestamp": "2026-08-29T17:38:15Z",
          "actor": "ci-unit-suite",
          "sourceIp": "172.24.8.15",
          "action": "GO_TEST_BACS_SCHEMA",
          "target": "vw-bacs-syncd/pkg/iso20022",
          "outcome": "PASS",
          "detail": "Tests 142 · failures 0"
        },
        {
          "pinId": "d17-e02",
          "contextLabel": "LOG-17 · Row 03",
          "timestamp": "2026-08-29T17:42:18Z",
          "actor": "e.stannard@varnwick.example",
          "sourceIp": "172.24.8.15",
          "action": "PROMOTE_CONNECTOR_BINARY",
          "target": "vw-bacs-syncd:v4.8.1-linux-amd64",
          "outcome": "PROMOTED",
          "detail": "COSIGN_BUNDLE=ATTACHED · VERIFY_SIGNATURE=TRUE · APPROVED_BY=r.pendlebury,e.stannard"
        },
        {
          "pinId": "d17-e03",
          "contextLabel": "LOG-17 · Row 04",
          "timestamp": "2026-09-10T11:15:09Z",
          "actor": "ci-unit-suite",
          "sourceIp": "172.24.8.15",
          "action": "GO_TEST_BACS_SCHEMA",
          "target": "vw-bacs-syncd/pkg/iso20022",
          "outcome": "PASS",
          "detail": "142 unit tests passed; 0 race conditions detected"
        },
        {
          "pinId": "d17-e04",
          "contextLabel": "LOG-17 · Row 05",
          "timestamp": "2026-09-17T18:09:44Z",
          "actor": "e.stannard@varnwick.example",
          "sourceIp": "172.24.8.15",
          "action": "PROMOTE_CONNECTOR_BINARY",
          "target": "vw-bacs-syncd:v4.8.2-linux-amd64",
          "outcome": "PROMOTED",
          "detail": "COSIGN_BUNDLE=ATTACHED · VERIFY_SIGNATURE=TRUE · APPROVED_BY=r.pendlebury,e.stannard"
        },
        {
          "pinId": "d17-e07",
          "contextLabel": "LOG-17 · Row 06",
          "timestamp": "2026-10-05T15:28:11Z",
          "actor": "ci-unit-suite",
          "sourceIp": "172.24.8.15",
          "action": "GO_TEST_BACS_SCHEMA",
          "target": "vw-bacs-syncd/pkg/iso20022",
          "outcome": "PASS",
          "detail": "Tests 142 · failures 0"
        },
        {
          "pinId": "d17-e05",
          "contextLabel": "LOG-17 · Row 07",
          "timestamp": "2026-10-05T15:31:27Z",
          "actor": "e.stannard@varnwick.example",
          "sourceIp": "172.24.8.15",
          "action": "PROMOTE_CONNECTOR_BINARY",
          "target": "vw-bacs-syncd:v4.8.3-linux-amd64",
          "outcome": "PROMOTED",
          "detail": "COSIGN_BUNDLE=ATTACHED · VERIFY_SIGNATURE=TRUE · APPROVED_BY=r.pendlebury,e.stannard · CHANNEL=sync.claimflow.varnwick.example/stable"
        },
        {
          "pinId": "d17-e08",
          "contextLabel": "LOG-17 · Row 08",
          "timestamp": "2026-10-05T15:32:00Z",
          "actor": "ci-runner-brs01",
          "sourceIp": "172.24.8.15",
          "action": "CLEAR_WORKSPACE",
          "target": "prod-vw-bacs-syncd-release",
          "outcome": "OK",
          "detail": "TEMP_FILES=0"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-18",
      "code": "REG-18",
      "title": "ClaimFlow v4.8 software bill of materials (SBOM)",
      "subtitle": "CycloneDX · Component origins and release checks · October 2026",
      "categoryLabel": "SBOM & PROVENANCE",
      "date": "6 Oct 2026",
      "author": "Elowen Stannard (Release Engineering)",
      "headerNotePin": {
        "pinId": "d18-hdr",
        "contextLabel": "REG-18 · SBOM Header",
        "text": "Generated from Bristol release manifest claimflow-4.8.3-prod.cdx.json covering on-premise BACS daemon and uk-lon-1 production worker containers."
      },
      "columns": [
        "COMP ID",
        "ARTEFACT / LIBRARY",
        "DEPLOYED IN",
        "VERSION & LINEAGE",
        "PROVENANCE & CVE STATUS"
      ],
      "rows": [
        {
          "rowId": "sb01",
          "cells": [
            {
              "pinId": "d18-r01-c01",
              "contextLabel": "REG-18 [CMP-01] ID",
              "text": "CMP-01"
            },
            {
              "pinId": "d18-r01-c02",
              "contextLabel": "REG-18 [CMP-01] Artifact",
              "text": "vw-bacs-syncd (Client Daemon)"
            },
            {
              "pinId": "d18-r01-c03",
              "contextLabel": "REG-18 [CMP-01] Target",
              "text": "Client On-Premise BACS Staging VLAN"
            },
            {
              "pinId": "d18-r01-c04",
              "contextLabel": "REG-18 [CMP-01] Version",
              "text": "v4.8.3 (Go 1.23.1 static binary — current production manifest)"
            },
            {
              "pinId": "d18-r01-c05",
              "contextLabel": "REG-18 [CMP-01] Status",
              "text": "Cosign signature verified · Client updater config: verify_signature=true"
            }
          ]
        },
        {
          "rowId": "sb02",
          "cells": [
            {
              "pinId": "d18-r02-c01",
              "contextLabel": "REG-18 [CMP-02] ID",
              "text": "CMP-02"
            },
            {
              "pinId": "d18-r02-c02",
              "contextLabel": "REG-18 [CMP-02] Artifact",
              "text": "envoy-proxy-fips"
            },
            {
              "pinId": "d18-r02-c03",
              "contextLabel": "REG-18 [CMP-02] Target",
              "text": "bacs-sync-gw01 & edge-waf-lon01"
            },
            {
              "pinId": "d18-r02-c04",
              "contextLabel": "REG-18 [CMP-02] Version",
              "text": "v1.31.2-upstream"
            },
            {
              "pinId": "d18-r02-c05",
              "contextLabel": "REG-18 [CMP-02] Status",
              "text": "Signed upstream digest verified · 0 known CVEs"
            }
          ]
        },
        {
          "rowId": "sb03",
          "cells": [
            {
              "pinId": "d18-r03-c01",
              "contextLabel": "REG-18 [CMP-03] ID",
              "text": "CMP-03"
            },
            {
              "pinId": "d18-r03-c02",
              "contextLabel": "REG-18 [CMP-03] Artifact",
              "text": "postgresql-server"
            },
            {
              "pinId": "d18-r03-c03",
              "contextLabel": "REG-18 [CMP-03] Target",
              "text": "pg-claims-pri01 & pg-claims-dr02"
            },
            {
              "pinId": "d18-r03-c04",
              "contextLabel": "REG-18 [CMP-03] Version",
              "text": "16.4-debian12"
            },
            {
              "pinId": "d18-r03-c05",
              "contextLabel": "REG-18 [CMP-03] Status",
              "text": "PGDG APT signature verified · RLS policies active · 0 known CVEs"
            }
          ]
        },
        {
          "rowId": "sb04",
          "cells": [
            {
              "pinId": "d18-r04-c01",
              "contextLabel": "REG-18 [CMP-04] ID",
              "text": "CMP-04"
            },
            {
              "pinId": "d18-r04-c02",
              "contextLabel": "REG-18 [CMP-04] Artifact",
              "text": "libpdf-xtract-vw (C++ PDF/JBIG2 Decoder)"
            },
            {
              "pinId": "d18-r04-c03",
              "contextLabel": "REG-18 [CMP-04] Target",
              "text": "ocr-triage-prod (10.60.10.22 — PDF ingestion worker)"
            },
            {
              "pinId": "d18-r04-c04",
              "contextLabel": "REG-18 [CMP-04] Version",
              "text": "1.4.2-vw-fork (branched May 2023; upstream current: 1.4.9)"
            },
            {
              "pinId": "d18-r04-c05",
              "contextLabel": "REG-18 [CMP-04] Status",
              "text": "License: BSD-3 · Lineage: own fork · Upstream ref: CVE-2026-28411 (CVSS 9.8, JBIG2 heap overflow; patched upstream 1.4.9) · Local backport: applied 9 June 2026, published test file refused"
            }
          ]
        },
        {
          "rowId": "sb05",
          "cells": [
            {
              "pinId": "d18-r05-c01",
              "contextLabel": "REG-18 [CMP-05] ID",
              "text": "CMP-05"
            },
            {
              "pinId": "d18-r05-c02",
              "contextLabel": "REG-18 [CMP-05] Artifact",
              "text": "libimg-deskew-vw (C++ Scan Rotation Helper)"
            },
            {
              "pinId": "d18-r05-c03",
              "contextLabel": "REG-18 [CMP-05] Target",
              "text": "ocr-triage-prod (10.60.10.22 — PDF ingestion worker)"
            },
            {
              "pinId": "d18-r05-c04",
              "contextLabel": "REG-18 [CMP-05] Version",
              "text": "0.9.4-vw-internal (first-party utility)"
            },
            {
              "pinId": "d18-r05-c05",
              "contextLabel": "REG-18 [CMP-05] Status",
              "text": "License: MIT · Local build checksum verified · 0 known advisories"
            }
          ]
        },
        {
          "rowId": "sb06",
          "cells": [
            {
              "pinId": "d18-r06-c01",
              "contextLabel": "REG-18 [CMP-06] ID",
              "text": "CMP-06"
            },
            {
              "pinId": "d18-r06-c02",
              "contextLabel": "REG-18 [CMP-06] Artifact",
              "text": "libtable-ocr-vw (Claim Grid Segmenter)"
            },
            {
              "pinId": "d18-r06-c03",
              "contextLabel": "REG-18 [CMP-06] Target",
              "text": "ocr-triage-prod (10.60.10.22 — PDF ingestion worker)"
            },
            {
              "pinId": "d18-r06-c04",
              "contextLabel": "REG-18 [CMP-06] Version",
              "text": "2.1.0-vw-internal (first-party utility)"
            },
            {
              "pinId": "d18-r06-c05",
              "contextLabel": "REG-18 [CMP-06] Status",
              "text": "License: Apache-2.0 · Local build checksum verified · 0 known advisories"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-19",
      "code": "MAIL-19",
      "title": "Cragmoor test report and follow-up",
      "subtitle": "External gateway and tenant isolation tests · October 2026",
      "categoryLabel": "EMAIL THREAD",
      "date": "9 Oct 2026",
      "author": "Darius Oakhurst (Cragmoor) / Brynley Ashworth (Varnwick)",
      "messages": [
        {
          "messageId": "m19-01",
          "from": "Darius Oakhurst <d.oakhurst@cragmoor-sec.example>",
          "to": "Brynley Ashworth <b.ashworth@varnwick.example>; Rohan Pendlebury <r.pendlebury@varnwick.example>",
          "sentAt": "9 Oct 2026, 11:20 BST",
          "subject": "Gateway and tenant tests · ROE-CRG-2026-108",
          "headerPin": {
            "pinId": "d19-m01-h",
            "contextLabel": "MAIL-19 · Msg 01 Header",
            "text": "From Darius Oakhurst (Cragmoor Security Testing Ltd) to B. Ashworth & R. Pendlebury (9 Oct 2026 11:20)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-m01-p01",
              "contextLabel": "MAIL-19 · Msg 01 ¶01",
              "text": "Hi Brynley and Rohan, we’ve finished the two days of black-box testing from Cheltenham (203.0.113.44). The Bacs gateway bacs-sync-gw01 (198.51.100.18) rejected all 340 attempts with malformed, expired or replayed client certificates at the TLS handshake."
            },
            {
              "pinId": "d19-m01-p02",
              "contextLabel": "MAIL-19 · Msg 01 ¶02",
              "text": "On claimflow-api-prod we ran 140 checks across the two test pension schemes. We tried switching users’ privileges, altering tokens (JWTs) and bypassing SQL row-level security. Neither scheme could read the other’s records."
            },
            {
              "pinId": "d19-m01-p03",
              "contextLabel": "MAIL-19 · Msg 01 ¶03",
              "text": "Public DNS returns NXDOMAIN for portal-v3-retired.varnwick.example. We found no live endpoint for the certificate that expired in May. Under ROE-CRG-2026-108 the two days excluded white-box dependency review and parser fuzzing on the document workers."
            }
          ],
          "signature": "Darius Oakhurst · Principal CREST Consultant · Cragmoor Security Testing Ltd"
        },
        {
          "messageId": "m19-02",
          "from": "Brynley Ashworth <b.ashworth@varnwick.example>",
          "to": "Elowen Stannard <e.stannard@varnwick.example>; Rohan Pendlebury <r.pendlebury@varnwick.example>",
          "sentAt": "9 Oct 2026, 12:04 BST",
          "subject": "FW: Gateway and tenant tests · ROE-CRG-2026-108",
          "headerPin": {
            "pinId": "d19-m02-h",
            "contextLabel": "MAIL-19 · Msg 02 Header",
            "text": "From Brynley Ashworth to Elowen Stannard & Rohan Pendlebury (9 Oct 2026 12:04)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-m02-p01",
              "contextLabel": "MAIL-19 · Msg 02 ¶01",
              "text": "Elowen, Rohan, I’ll close Thursday’s alerts for 203.0.113.44. The gateway and tenant checks passed."
            },
            {
              "pinId": "d19-m02-p02",
              "contextLabel": "MAIL-19 · Msg 02 ¶02",
              "text": "I’m leaving SEC-419 in the diary for 28 October. Cragmoor haven’t examined the C++ PDF library in ocr-triage-prod. We put the June fix in ourselves. The monthly scan skips our own branches, so all three are due for a manual review."
            }
          ],
          "signature": "Brynley Ashworth · Security Operations & Compliance Analyst"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-20",
      "code": "REG-20",
      "title": "Access rights and audit logs · Q3 2026",
      "subtitle": "Security Operations · Quarterly reconciliation",
      "categoryLabel": "IAM & SIEM AUDIT",
      "date": "29 Sep 2026",
      "author": "Brynley Ashworth (SecOps & Compliance Analyst)",
      "headerNotePin": {
        "pinId": "d20-hdr",
        "contextLabel": "REG-20 · Audit Tracker Header",
        "text": "Internal quarterly operations & entitlement inventory covering Birmingham HQ and uk-lon-1 production hosts (Ref: OPS-IAM-Q3)."
      },
      "columns": [
        "CHECK ID",
        "CONTROL DOMAIN",
        "TARGET ASSET / ROLE",
        "OBSERVED PRODUCTION STATE",
        "DISPOSITION / TARGET"
      ],
      "rows": [
        {
          "rowId": "ia01",
          "cells": [
            {
              "pinId": "d20-r01-c01",
              "contextLabel": "REG-20 [CHK-01] ID",
              "text": "CHK-01"
            },
            {
              "pinId": "d20-r01-c02",
              "contextLabel": "REG-20 [CHK-01] Domain",
              "text": "SRE SSH Bastion Auth"
            },
            {
              "pinId": "d20-r01-c03",
              "contextLabel": "REG-20 [CHK-01] Target",
              "text": "Bristol SRE named principals"
            },
            {
              "pinId": "d20-r01-c04",
              "contextLabel": "REG-20 [CHK-01] State",
              "text": "11/11 Bristol engineers enforce hardware FIDO2 keys on adm-bastion-lon01"
            },
            {
              "pinId": "d20-r01-c05",
              "contextLabel": "REG-20 [CHK-01] Status",
              "text": "COMPLIANT"
            }
          ]
        },
        {
          "rowId": "ia02",
          "cells": [
            {
              "pinId": "d20-r02-c01",
              "contextLabel": "REG-20 [CHK-02] ID",
              "text": "CHK-02"
            },
            {
              "pinId": "d20-r02-c02",
              "contextLabel": "REG-20 [CHK-02] Domain",
              "text": "Helpdesk Console & Masking"
            },
            {
              "pinId": "d20-r02-c03",
              "contextLabel": "REG-20 [CHK-02] Target",
              "text": "tier2-support-admin (Birmingham)"
            },
            {
              "pinId": "d20-r02-c04",
              "contextLabel": "REG-20 [CHK-02] State",
              "text": "Shared login disabled 30 June 2026. 9 Birmingham helpdesk agents moved to named SSO accounts with hardware FIDO2 keys; masking on, bulk export off"
            },
            {
              "pinId": "d20-r02-c05",
              "contextLabel": "REG-20 [CHK-02] Status",
              "text": "COMPLIANT"
            }
          ]
        },
        {
          "rowId": "ia03",
          "cells": [
            {
              "pinId": "d20-r03-c01",
              "contextLabel": "REG-20 [CHK-03] ID",
              "text": "CHK-03"
            },
            {
              "pinId": "d20-r03-c02",
              "contextLabel": "REG-20 [CHK-03] Domain",
              "text": "Third-Party Federation"
            },
            {
              "pinId": "d20-r03-c03",
              "contextLabel": "REG-20 [CHK-03] Target",
              "text": "h.ostervik@ostervik-ops.example"
            },
            {
              "pinId": "d20-r03-c04",
              "contextLabel": "REG-20 [CHK-03] State",
              "text": "Board papers folder, read only (egress allowlist 203.0.113.208/29); no role on any production host"
            },
            {
              "pinId": "d20-r03-c05",
              "contextLabel": "REG-20 [CHK-03] Status",
              "text": "COMPLIANT"
            }
          ]
        },
        {
          "rowId": "ia04",
          "cells": [
            {
              "pinId": "d20-r04-c01",
              "contextLabel": "REG-20 [CHK-04] ID",
              "text": "CHK-04"
            },
            {
              "pinId": "d20-r04-c02",
              "contextLabel": "REG-20 [CHK-04] Domain",
              "text": "365-Day Immutable SIEM"
            },
            {
              "pinId": "d20-r04-c03",
              "contextLabel": "REG-20 [CHK-04] Target",
              "text": "siem-forwarder-lon01"
            },
            {
              "pinId": "d20-r04-c04",
              "contextLabel": "REG-20 [CHK-04] State",
              "text": "Forwarding healthy. Quota alert raised 19 Jul 2026; plan moved from 50 GB to 200 GB a month on 20 Jul 2026 and no events were lost"
            },
            {
              "pinId": "d20-r04-c05",
              "contextLabel": "REG-20 [CHK-04] Status",
              "text": "COMPLIANT"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-21",
      "code": "MAIL-21",
      "title": "Leeds test run and steering group visit",
      "subtitle": "Wrenbrook and Varnwick · Implementation correspondence",
      "categoryLabel": "EMAIL THREAD",
      "date": "9 Oct 2026",
      "author": "Yasmin Darvill / Crispin Hathersage",
      "messages": [
        {
          "messageId": "m21-01",
          "from": "Yasmin Darvill <y.darvill@varnwick.example>",
          "to": "Crispin Hathersage <c.hathersage@wrenbrook-pensions.example>",
          "sentAt": "9 Oct 2026, 08:45 BST",
          "subject": "Leeds next week · overnight run",
          "headerPin": {
            "pinId": "d21-m01-h",
            "contextLabel": "MAIL-21 · Msg 01 Header",
            "text": "From Yasmin Darvill (Varnwick Implementation Lead) to Crispin Hathersage (9 Oct 2026 08:45)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-m01-p01",
              "contextLabel": "MAIL-21 · Msg 01 ¶01",
              "text": "Morning Crispin, does Aire Quay still need a day’s notice for the car park? BD24 VNW if so. Could you put me down for gluten-free sandwiches at the steering group?"
            },
            {
              "pinId": "d21-m01-p02",
              "contextLabel": "MAIL-21 · Msg 01 ¶02",
              "text": "Your Leeds test server (192.0.2.88) collected BATCH_BACS_DUMP_50K.csv from uat-sandbox at 02:14 UTC. All 50,000 rows in 11.4 seconds. No schema errors. Same Faker data as last night, NI numbers starting ZZ9999."
            }
          ],
          "signature": "Yasmin Darvill · Customer Implementation & Support Lead · Birmingham HQ"
        },
        {
          "messageId": "m21-02",
          "from": "Crispin Hathersage <c.hathersage@wrenbrook-pensions.example>",
          "to": "Yasmin Darvill <y.darvill@varnwick.example>",
          "sentAt": "9 Oct 2026, 09:12 BST",
          "subject": "RE: Leeds next week · overnight run",
          "headerPin": {
            "pinId": "d21-m02-h",
            "contextLabel": "MAIL-21 · Msg 02 Header",
            "text": "From Crispin Hathersage to Yasmin Darvill (9 Oct 2026 09:12)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-m02-p01",
              "contextLabel": "MAIL-21 · Msg 02 ¶01",
              "text": "Ledger team have checked the other end. The ZZ9999 file landed cleanly in test on 192.0.2.88. If Risk signs off next Friday we can start getting the real files ready for 23 November. You’re in bay 14. Reception will put your name on the gluten-free lunch."
            }
          ],
          "signature": "Crispin Hathersage · Pension Operations Transformation Director · Wrenbrook"
        }
      ]
    },
    {
      "id": "doc-22",
      "kind": "register",
      "code": "REG-22",
      "title": "Public Search: Company register",
      "subtitle": "Results for “Varnwick”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "12 Oct 2026",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d22-p01",
        "contextLabel": "Company register · Heading",
        "text": "Every result for “Varnwick”, newest first."
      },
      "columns": [
        "Company",
        "Entry",
        "Registered office",
        "Last filing"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d22-p02",
              "contextLabel": "Company register · Company 1",
              "text": "Varnwick Pension Advice Ltd"
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "Company register · Entry 1",
              "text": "In liquidation since 2 September 2026. Advice on moving pensions. Statement of affairs lists £310,000 owed to former clients."
            },
            {
              "pinId": "d22-p04",
              "contextLabel": "Company register · Office 1",
              "text": "Derby"
            },
            {
              "pinId": "d22-p05",
              "contextLabel": "Company register · Filed 1",
              "text": "06 Oct 2026"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d22-p06",
              "contextLabel": "Company register · Company 2",
              "text": "Varnwick Digital Systems Ltd"
            },
            {
              "pinId": "d22-p07",
              "contextLabel": "Company register · Entry 2",
              "text": "Active. Company No. 19294038. Accounts for 2025 filed. One charge outstanding, dated 14 April 2026: Ostervik Holdings Pte. Ltd."
            },
            {
              "pinId": "d22-p08",
              "contextLabel": "Company register · Office 2",
              "text": "Birmingham"
            },
            {
              "pinId": "d22-p09",
              "contextLabel": "Company register · Filed 2",
              "text": "14 Apr 2026"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d22-p10",
              "contextLabel": "Company register · Company 3",
              "text": "Varnwick Brass Band CIC"
            },
            {
              "pinId": "d22-p11",
              "contextLabel": "Company register · Entry 3",
              "text": "Active. Concerts and lessons. Owns 31 instruments and a van."
            },
            {
              "pinId": "d22-p12",
              "contextLabel": "Company register · Office 3",
              "text": "Dudley"
            },
            {
              "pinId": "d22-p13",
              "contextLabel": "Company register · Filed 3",
              "text": "21 Jan 2026"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d22-p14",
              "contextLabel": "Company register · Company 4",
              "text": "Varnwick Kitchens Ltd"
            },
            {
              "pinId": "d22-p15",
              "contextLabel": "Company register · Entry 4",
              "text": "Active. Fitted kitchens and worktops. Accounts filed nine days late."
            },
            {
              "pinId": "d22-p16",
              "contextLabel": "Company register · Office 4",
              "text": "Stafford"
            },
            {
              "pinId": "d22-p17",
              "contextLabel": "Company register · Filed 4",
              "text": "11 Nov 2025"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d22-p18",
              "contextLabel": "Company register · Company 5",
              "text": "Varnwick Valve Company Ltd"
            },
            {
              "pinId": "d22-p19",
              "contextLabel": "Company register · Entry 5",
              "text": "Dissolved at its own request. Maker of valves and gauges. No debts recorded."
            },
            {
              "pinId": "d22-p20",
              "contextLabel": "Company register · Office 5",
              "text": "Walsall"
            },
            {
              "pinId": "d22-p21",
              "contextLabel": "Company register · Filed 5",
              "text": "25 Jun 2019"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-23",
      "kind": "register",
      "code": "NEWS-23",
      "title": "Public Search: News and notices",
      "subtitle": "Results for “Varnwick”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "12 Oct 2026",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d23-p01",
        "contextLabel": "News and notices · Heading",
        "text": "Every result for “Varnwick”, newest first."
      },
      "columns": [
        "Headline",
        "Extract",
        "Source",
        "Published"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d23-p02",
              "contextLabel": "News and notices · Headline 1",
              "text": "Varnwick must repay pension clients"
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "News and notices · Extract 1",
              "text": "Varnwick Pension Advice Ltd must repay £310,000 to 46 people who were told to move their pensions into car parks. The Derby firm called in liquidators last month."
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "News and notices · Source 1",
              "text": "The Derwent Packet"
            },
            {
              "pinId": "d23-p05",
              "contextLabel": "News and notices · Date 1",
              "text": "08 Oct 2026"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d23-p06",
              "contextLabel": "News and notices · Headline 2",
              "text": "Two million pages of bad handwriting"
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "News and notices · Extract 2",
              "text": "Bractonparse Analytics, of Virginia, read two million handwritten pages last quarter. The firms now trying it out include Varnwick Digital Systems, a British claims company."
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "News and notices · Source 2",
              "text": "Tidewater Software Letter"
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "News and notices · Date 2",
              "text": "22 Sep 2026"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d23-p10",
              "contextLabel": "News and notices · Headline 3",
              "text": "ClaimFlow 4.8 reaches pension schemes"
            },
            {
              "pinId": "d23-p11",
              "contextLabel": "News and notices · Extract 3",
              "text": "“Bereaved families should not have to wait for a form,” says Alistair Kelloway of Varnwick Digital Systems. The new version is now open to pension schemes across the UK."
            },
            {
              "pinId": "d23-p12",
              "contextLabel": "News and notices · Source 3",
              "text": "Scheme Administrator Weekly"
            },
            {
              "pinId": "d23-p13",
              "contextLabel": "News and notices · Date 3",
              "text": "09 Jul 2026"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d23-p14",
              "contextLabel": "News and notices · Headline 4",
              "text": "Varnwick Digital Systems releases ClaimFlow 4.8"
            },
            {
              "pinId": "d23-p15",
              "contextLabel": "News and notices · Extract 4",
              "text": "“Bereaved families should not have to wait for a form,” says Alistair Kelloway of Varnwick Digital Systems. The new version is now open to pension schemes across the UK. Issued by Varnwick Digital Systems Ltd."
            },
            {
              "pinId": "d23-p16",
              "contextLabel": "News and notices · Source 4",
              "text": "Midland Trade Wire"
            },
            {
              "pinId": "d23-p17",
              "contextLabel": "News and notices · Date 4",
              "text": "08 Jul 2026"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d23-p18",
              "contextLabel": "News and notices · Headline 5",
              "text": "Claims software firm raises £6.5 million"
            },
            {
              "pinId": "d23-p19",
              "contextLabel": "News and notices · Extract 5",
              "text": "Varnwick Digital Systems says that the money will pay for growth. Its two founders keep all of their shares. The company did not name the lender."
            },
            {
              "pinId": "d23-p20",
              "contextLabel": "News and notices · Source 5",
              "text": "St Paul’s Square Ledger"
            },
            {
              "pinId": "d23-p21",
              "contextLabel": "News and notices · Date 5",
              "text": "28 Apr 2026"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d23-p22",
              "contextLabel": "News and notices · Headline 6",
              "text": "Temple Gate fills up"
            },
            {
              "pinId": "d23-p23",
              "contextLabel": "News and notices · Extract 6",
              "text": "Varnwick Digital Systems has moved its engineers into Unit 6. They asked about the bicycle cage before they asked about the rent."
            },
            {
              "pinId": "d23-p24",
              "contextLabel": "News and notices · Source 6",
              "text": "Bristol Office Notes"
            },
            {
              "pinId": "d23-p25",
              "contextLabel": "News and notices · Date 6",
              "text": "19 Mar 2024"
            }
          ]
        },
        {
          "rowId": "r-07",
          "cells": [
            {
              "pinId": "d23-p26",
              "contextLabel": "News and notices · Headline 7",
              "text": "Varnwick band wins cup"
            },
            {
              "pinId": "d23-p27",
              "contextLabel": "News and notices · Extract 7",
              "text": "Varnwick Brass Band has won its first cup in 22 years. There were no other entries."
            },
            {
              "pinId": "d23-p28",
              "contextLabel": "News and notices · Source 7",
              "text": "Dudley Notices"
            },
            {
              "pinId": "d23-p29",
              "contextLabel": "News and notices · Date 7",
              "text": "14 Oct 2019"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-24",
      "kind": "register",
      "code": "JOBS-24",
      "title": "Public Search: Job adverts",
      "subtitle": "Results for “Varnwick”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "12 Oct 2026",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d24-p01",
        "contextLabel": "Job adverts · Heading",
        "text": "Every result for “Varnwick”, newest first."
      },
      "columns": [
        "Vacancy",
        "Extract",
        "Source",
        "Published"
      ],
      "rows": [
        {
          "rowId": "r-01",
          "cells": [
            {
              "pinId": "d24-p02",
              "contextLabel": "Job adverts · Vacancy 1",
              "text": "Account manager, Varnwick Digital Systems"
            },
            {
              "pinId": "d24-p03",
              "contextLabel": "Job adverts · Extract 1",
              "text": "Birmingham. You will look after pension clients and their renewal dates. Some travel. Free coffee, when the machine is working."
            },
            {
              "pinId": "d24-p04",
              "contextLabel": "Job adverts · Source 1",
              "text": "Birmingham Vacancies"
            },
            {
              "pinId": "d24-p05",
              "contextLabel": "Job adverts · Date 1",
              "text": "05 Oct 2026"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d24-p06",
              "contextLabel": "Job adverts · Vacancy 2",
              "text": "Complaints clerk, Varnwick Pension Advice"
            },
            {
              "pinId": "d24-p07",
              "contextLabel": "Job adverts · Extract 2",
              "text": "Derby. Temporary, paid weekly. To open letters from former clients. There are eleven sacks."
            },
            {
              "pinId": "d24-p08",
              "contextLabel": "Job adverts · Source 2",
              "text": "Derby Vacancies"
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "Job adverts · Date 2",
              "text": "14 Sep 2026"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d24-p10",
              "contextLabel": "Job adverts · Vacancy 3",
              "text": "Helpdesk agent, Varnwick Digital Systems"
            },
            {
              "pinId": "d24-p11",
              "contextLabel": "Job adverts · Extract 3",
              "text": "Birmingham. You will take calls from pension staff and look up payments for them. You will be given a login in your own name and a hardware key. Please do not lend either to anybody."
            },
            {
              "pinId": "d24-p12",
              "contextLabel": "Job adverts · Source 3",
              "text": "Birmingham Vacancies"
            },
            {
              "pinId": "d24-p13",
              "contextLabel": "Job adverts · Date 3",
              "text": "10 Aug 2026"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d24-p14",
              "contextLabel": "Job adverts · Vacancy 4",
              "text": "Site reliability engineer, Varnwick Digital Systems"
            },
            {
              "pinId": "d24-p15",
              "contextLabel": "Job adverts · Extract 4",
              "text": "Bristol. You will look after our London servers, on call one week in six. You will be given a hardware security key on your first day."
            },
            {
              "pinId": "d24-p16",
              "contextLabel": "Job adverts · Source 4",
              "text": "Bristol Engineering Jobs"
            },
            {
              "pinId": "d24-p17",
              "contextLabel": "Job adverts · Date 4",
              "text": "22 Jun 2026"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d24-p18",
              "contextLabel": "Job adverts · Vacancy 5",
              "text": "Second cornet, Varnwick Brass Band"
            },
            {
              "pinId": "d24-p19",
              "contextLabel": "Job adverts · Extract 5",
              "text": "Dudley. Unpaid. Bring your own cornet. Jacket supplied, in one size."
            },
            {
              "pinId": "d24-p20",
              "contextLabel": "Job adverts · Source 5",
              "text": "Dudley Notices"
            },
            {
              "pinId": "d24-p21",
              "contextLabel": "Job adverts · Date 5",
              "text": "02 Mar 2026"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d24-p22",
              "contextLabel": "Job adverts · Vacancy 6",
              "text": "Kitchen fitter, Varnwick Kitchens"
            },
            {
              "pinId": "d24-p23",
              "contextLabel": "Job adverts · Extract 6",
              "text": "Stafford. Own tools and a clean driving licence. Must be able to lift a worktop."
            },
            {
              "pinId": "d24-p24",
              "contextLabel": "Job adverts · Source 6",
              "text": "Staffordshire Trades"
            },
            {
              "pinId": "d24-p25",
              "contextLabel": "Job adverts · Date 6",
              "text": "17 Nov 2025"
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
      "title": "Companies House filings (19294038)",
      "providerName": "Wrenbrook Legal Registry Desk",
      "description": "Charges, loan covenants and confirmation statements for Varnwick Digital Systems Ltd.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-11",
      "title": "London gateway traffic · 7 days",
      "providerName": "Varnwick Platform Ops",
      "description": "Flow and proxy logs for bacs-sync-gw01 (198.51.100.18) and egress-nat-lon01 (198.51.100.29).",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-12",
      "title": "Bastion, cloud access and helpdesk logs",
      "providerName": "Varnwick SecOps",
      "description": "Logins, roles, key rotations and data exports in the London production region (uk-lon-1).",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-13",
      "title": "Manchester recovery exercise",
      "providerName": "Varnwick Platform Ops",
      "description": "Minutes and timings from the latest test of switching the service from London to Manchester (uk-man-2).",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-14",
      "title": "ISO 27001 scope and Statement of Applicability",
      "providerName": "Varnwick Governance & Legal",
      "description": "Sites, cloud services and exclusions in v3.1 of the annex to certificate BLY-27001-2025-4419.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-15",
      "title": "Handwriting recognition correspondence",
      "providerName": "Varnwick Acting DPO Disclosure",
      "description": "Legal and Engineering discuss reading medical scans, external services and terms for transferring data abroad.",
      "slotCost": 2
    },
    {
      "id": "req-07",
      "documentId": "doc-16",
      "title": "September committee minutes",
      "providerName": "Varnwick Company Secretary",
      "description": "Cloud spending, the exercise calendar and questions from the investor observer.",
      "slotCost": 2
    },
    {
      "id": "req-08",
      "documentId": "doc-17",
      "title": "Bristol release log for vw-bacs-syncd",
      "providerName": "Varnwick Release Engineering",
      "description": "Buildkite jobs and releases from ci-runner-brs01 (172.24.8.15).",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-18",
      "title": "ClaimFlow v4.8 software bill of materials",
      "providerName": "Varnwick Release Engineering",
      "description": "Component origins, local versions, patches and signature checks for ClaimFlow and vw-bacs-syncd (CycloneDX).",
      "slotCost": 2
    },
    {
      "id": "req-10",
      "documentId": "doc-19",
      "title": "Cragmoor test report and follow-up",
      "providerName": "Varnwick SecOps",
      "description": "The testers’ sign-off (ROE-CRG-2026-108) and internal correspondence on the limits of the work.",
      "slotCost": 2
    },
    {
      "id": "req-11",
      "documentId": "doc-20",
      "title": "Quarterly access and logging review",
      "providerName": "Varnwick SecOps",
      "description": "Production accounts, masking settings and log forwarding in Q3 2026.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-21",
      "title": "Leeds test runs and steering group visit",
      "providerName": "Wrenbrook Programme PMO",
      "description": "Arrangements for the visit and the nightly acceptance tests at 192.0.2.88.",
      "slotCost": 1
    },
    {
      "id": "req-13",
      "documentId": "doc-22",
      "title": "Company register",
      "providerName": "Public sources",
      "description": "Registered companies with the supplier’s name in theirs.",
      "slotCost": 1,
      "isPublicSearch": true
    },
    {
      "id": "req-14",
      "documentId": "doc-23",
      "title": "News and notices",
      "providerName": "Public sources",
      "description": "Press and trade stories that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    },
    {
      "id": "req-15",
      "documentId": "doc-24",
      "title": "Job adverts",
      "providerName": "Public sources",
      "description": "Vacancies, open and closed, that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Alistair Kelloway",
      "role": "VP Commercial & Enterprise Bids",
      "organisation": "Varnwick Digital Systems Ltd",
      "location": "Birmingham HQ, UK",
      "look": { "skin": 1, "hair": "side", "tone": "grey", "top": "suit", "colour": "navy", "lines": true },
      "slotCost": 1,
      "bio": "Signed SAQ-2026 on Varnwick’s behalf. Leads commercial growth and enterprise pension bids from St Paul’s Square.",
      "openingLine": "I’ve kept Friday afternoon clear for your committee. If you need anything in writing before then, it can go out over my signature.",
      "defaultPinReaction": "I’d have to take that away. If it’s a matter of wording I can get Legal to look at the schedule.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Did Bristol and Legal check every answer before you signed SAQ-2026?",
          "response": "We run from an approved bid-response library so sales doesn’t bottleneck engineering every week. I had two answers read over by Bristol and ticked the rest from the library. If a date or a detail has moved on since, tell me and I will correct it in writing.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Alistair Kelloway on SAQ-2026 Sign-Off"
        },
        {
          "id": "p01-q02",
          "prompt": "Did Blythegate audit the Bristol team and the live service for BLY-27001-2025-4419?",
          "response": "It’s Varnwick Digital Systems Ltd on the certificate. That’s the company you’d be contracting with. They came to us here in Birmingham. Taking in Bristol on a later visit is a formality.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Alistair Kelloway on ISO 27001 Scope"
        },
        {
          "id": "p01-q03",
          "prompt": "What operational rights did Ostervik Holdings acquire when they funded your £6.5m facility in April?",
          "response": "It’s a loan. Our two UK founders still hold 100% of the ordinary shares. Ostervik gets the accounts every quarter and a chair at the board, where Henrik mostly asks about the biscuits.",
          "responsePinId": "p01-q03-pin",
          "responseContextLabel": "INT · Alistair Kelloway on Ostervik Facility"
        },
        {
          "id": "p01-q04",
          "prompt": "Where do scanned claim documents go while ClaimFlow reads them?",
          "response": "Nowhere exotic. The reading runs on our own servers in London, and claim papers stay in the UK from upload to archive. It is the first thing trustees ask me, so I know that answer by heart.",
          "responsePinId": "p01-q04-pin",
          "responseContextLabel": "INT · Alistair Kelloway on Document Reading"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d15-m01-p01",
            "d15-m03-p01",
            "d15-m01-p02",
            "d15-m02-p01",
            "d11-e03",
            "d11-e06",
            "d04-nt03",
            "d04-e06",
            "d23-p06"
          ],
          "reaction": "Ah, the handwriting trial. Forty of those pages are mine. I gave myself gout, a bad knee and a tropical disease. It read them no better than our own system does, so we closed it on 9 October. No client’s page ever went near it.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Alistair Kelloway shown Bractonparse Records",
          "early": {
            "questionId": "p01-q04",
            "reaction": "Engineers try tools all the time, and their notes run ahead of what we actually ship. That was an accuracy experiment on hard-to-read scans. I can ask Bristol how it ended.",
            "reactionPinId": "p01-r01-pin2",
            "reactionContextLabel": "INT · Alistair Kelloway shown Handwriting Records"
          }
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d05-scp",
            "d05-loc",
            "d14-s02-c01",
            "d14-s02-c02",
            "d14-rn01",
            "d14-s01-c01"
          ],
          "reaction": "We started with head office. That gets you through the first round of tenders while the other sites wait their turn. Bristol works to exactly the same policies.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Alistair Kelloway shown ISO Scope",
          "early": {
            "questionId": "p01-q02",
            "reaction": "Certification bodies always describe the head office first, and the wording never does a company justice. We are one business with one set of policies, so I wouldn’t read much into a site list. Legal can tidy the phrasing.",
            "reactionPinId": "p01-r02-pin2",
            "reactionContextLabel": "INT · Alistair Kelloway shown Certification Wording"
          }
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d17-e02",
            "d17-e05",
            "d18-r01-c05",
            "d13-a03-e01",
            "d17-e04"
          ],
          "reaction": "Those are the dull ones, and I am told that dull is what you want. Elowen signs every release. Rohan’s last recovery run came in under two hours, and he would like you to know about the 14 minutes to spare.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Alistair Kelloway shown Release / DR Records"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Imogen Hatherley",
      "role": "Head of Governance, Legal & CoSec (Acting DPO)",
      "organisation": "Varnwick Digital Systems Ltd",
      "location": "Birmingham HQ, UK",
      "look": { "skin": 1, "hair": "bob", "tone": "auburn", "top": "blazer", "colour": "black", "specs": "square", "extra": "pearls" },
      "slotCost": 2,
      "bio": "Company Secretary and Head of Legal. Has also covered the data protection officer’s post since March 2026.",
      "openingLine": "I keep the signed copies in here. The drafts live in a different cupboard. It saves quite a lot of correspondence.",
      "defaultPinReaction": "I have nothing to add on that item. The document will have to speak for itself.",
      "questions": [
        {
          "id": "p02-q01",
          "prompt": "What does your ISO 27001 certificate cover?",
          "response": "Corporate IT, HR, finance and first-line call logging here at St Paul’s Square. We excluded the Bristol engineers and the live Tarnbrook service in version 3.1 of the Statement of Applicability. That gave us time to get the certificate for the winter tenders.",
          "responsePinId": "p02-q01-pin",
          "responseContextLabel": "INT · Imogen Hatherley on ISO 27001 Scope Boundary"
        },
        {
          "id": "p02-q02",
          "prompt": "Do Ostervik Holdings’ April 2026 loan covenants restrict security spending or require offshore production access?",
          "response": "No to both. It is an ordinary secured loan. Ostervik Holdings Pte. Ltd. can ask for its money back if we miss repayments. It has no vote, no consent right over what we spend, and no login to anything except the board papers.",
          "responsePinId": "p02-q02-pin",
          "responseContextLabel": "INT · Imogen Hatherley on the Ostervik Loan"
        },
        {
          "id": "p02-q03",
          "prompt": "Are any sub-processors outside Schedule REG-07 touching live claim or medical uploads?",
          "response": "No. A Virginia firm called Bractonparse read 200 pages in a trial, and our own staff had made up every one of them. I would not let a real page go, because there is no UK transfer agreement. The trial closed on 9 October, so the schedule is right as it stands.",
          "responsePinId": "p02-q03-pin",
          "responseContextLabel": "INT · Imogen Hatherley on Bractonparse"
        }
      ],
      "pinReactions": [
        {
          "id": "p02-r01",
          "triggerPinIds": [
            "d02-r01-c",
            "d02-r01-a",
            "d05-scp",
            "d05-loc",
            "d14-s02-c01",
            "d14-s02-c02",
            "d14-s01-c01"
          ],
          "reaction": "I didn’t see GV-01 before Mr Kelloway signed it. Put it alongside section 2 of our Statement of Applicability. We expressly excluded both the engineers and the hosting he says are covered.",
          "reactionPinId": "p02-r01-pin",
          "reactionContextLabel": "INT · Imogen Hatherley shown ISO 27001 SAQ / Cert Pin"
        },
        {
          "id": "p02-r02",
          "triggerPinIds": ["d02-r02-c", "d10-r04-c04", "d10-r05-c04", "d16-a02-e01", "d22-p06", "d06-fn02", "d02-r02-a"],
          "reaction": "That is the whole of the security: a charge over assets and a promise to send accounts. In September Mr Ostervik asked for our service metrics out of curiosity, and the directors said no. That was the end of it.",
          "reactionPinId": "p02-r02-pin",
          "reactionContextLabel": "INT · Imogen Hatherley shown Ostervik Charge / Minutes Pin"
        },
        {
          "id": "p02-r03",
          "triggerPinIds": [
            "d02-r05-c",
            "d07-hdr",
            "d11-e03",
            "d11-e06",
            "d15-m02-p01",
            "d02-r05-a"
          ],
          "reaction": "I checked the trial file myself. We marked the scope as synthetic. If a real medical report had gone to Virginia, you would have heard it from me and so would the ICO.",
          "reactionPinId": "p02-r03-pin",
          "reactionContextLabel": "INT · Imogen Hatherley shown Bractonparse Transfer Pin"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Rohan Pendlebury",
      "role": "Principal Platform & Infrastructure Architect",
      "organisation": "Varnwick Digital Systems Ltd",
      "location": "Bristol Hub, UK",
      "look": { "skin": 4, "hair": "short", "tone": "black", "top": "jumper", "colour": "green", "specs": "round" },
      "slotCost": 2,
      "bio": "Designed the Tarnbrook network, its key stores and the procedures for recovering ClaimFlow in Manchester.",
      "openingLine": "I’ve got half an hour before we patch the kernel. Have you got the network drawing handy? I can take you round it from here.",
      "defaultPinReaction": "That’s outside my bit of the system. I’d be guessing.",
      "questions": [
        {
          "id": "p03-q01",
          "prompt": "If London goes down, can Manchester take over within two hours?",
          "response": "Yes. When we did it for real we were back in one hour 46. Manchester has its own warm nodes, and its own HSM partition, so it can open the keys without London. It was a cold morning and I had promised everyone bacon rolls. I’m itching to do it again, but Tarnbrook has the floor up in Manchester until November.",
          "responsePinId": "p03-q01-pin",
          "responseContextLabel": "INT · Rohan Pendlebury on Manchester DR & HSM Quorum"
        },
        {
          "id": "p03-q02",
          "prompt": "Who outside Bristol can administer adm-bastion-lon01 or the London production cluster?",
          "response": "Nobody. Eleven of us in Bristol, each with a hardware key. The lender’s man can open the board papers folder, and that box can’t even see the production network.",
          "responsePinId": "p03-q02-pin",
          "responseContextLabel": "INT · Rohan Pendlebury on Ostervik Access"
        },
        {
          "id": "p03-q03",
          "prompt": "How do you look after each scheme’s keys in London?",
          "response": "A separate set of envelope keys per scheme. AES-256-GCM, with the root in our Docklands hardware security modules, hsm-kms-lon01. They’re rated FIPS 140-3 Level 3. Every ninety days we rotate the wrapping keys. There are three UK custodians and it takes two of them to do it.",
          "responsePinId": "p03-q03-pin",
          "responseContextLabel": "INT · Rohan Pendlebury on London FIPS 140-3 HSM"
        }
      ],
      "pinReactions": [
        {
          "id": "p03-r01",
          "triggerPinIds": [
            "d02-r08-c",
            "d04-nt02",
            "d04-n09",
            "d13-a03-e01",
            "d16-a01-e02",
            "d13-a01-e01",
            "d16-act01",
            "d13-act01",
            "d02-r08-a"
          ],
          "reaction": "One hour 46, yes. That was March, before the clocks changed. September’s run was moved to 4 November because of the switch work, so March is still the last one. Whoever filled in that form should have asked me for the date.",
          "reactionPinId": "p03-r01-pin",
          "reactionContextLabel": "INT · Rohan Pendlebury shown DR / RTO Claim Pin"
        },
        {
          "id": "p03-r02",
          "triggerPinIds": ["d02-r02-c", "d12-e07", "d16-a02-e01", "d20-r03-c01", "d02-r02-a"],
          "reaction": "203.0.113.208/29 is Ostervik’s office. That role opens one folder of minutes. He asked for our metrics in September and the directors said no, which saved me saying it.",
          "reactionPinId": "p03-r02-pin",
          "reactionContextLabel": "INT · Rohan Pendlebury shown Ostervik Log Pin"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Elowen Stannard",
      "role": "Lead Release & Integrations Engineer",
      "organisation": "Varnwick Digital Systems Ltd",
      "location": "Bristol Hub, UK",
      "look": { "skin": 1, "hair": "plait", "tone": "auburn", "top": "jumper", "colour": "mustard" },
      "slotCost": 2,
      "bio": "Looks after the Bristol build system, component lists, document reader and the vw-bacs-syncd connector.",
      "openingLine": "If it’s a release you’re after, give me the version number. I can tell you who built it and who was there when it went out.",
      "defaultPinReaction": "I’ve nothing to add on that one. If it was built or released here, it will be in my logs.",
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "Do you sign each vw-bacs-syncd update with Cosign? What does the client check?",
          "response": "Yes, all of them. The signing certificate was due to run out on 23 August, so I renewed it the same night. The client refuses anything unsigned. I test that with a bad file before every release, because it is the only fun part.",
          "responsePinId": "p04-q01-pin",
          "responseContextLabel": "INT · Elowen Stannard on BACS Connector Signing"
        },
        {
          "id": "p04-q02",
          "prompt": "What actually travels over the HTTPS connection from ocr-triage-prod to 198.51.100.204?",
          "response": "Until 9 October, pages from a handwriting trial, and nothing else. Staff wrote 200 of them. The rule is closed now. The arrow should come off the drawing, and I have asked Rohan twice.",
          "responsePinId": "p04-q02-pin",
          "responseContextLabel": "INT · Elowen Stannard on Bractonparse PDF Uploads"
        },
        {
          "id": "p04-q03",
          "prompt": "Are there any forked or unpatched native libraries inside the PDF ingestion worker?",
          "response": "Three with our own changes in them; you can tell by the -vw. One reads PDFs. It had a bad flaw this year, CVE-2026-28411, so I carried the fix across by hand on 9 June and it now refuses the published test file. The scanner won’t tell you any of that. It walks straight past our names.",
          "responsePinId": "p04-q03-pin",
          "responseContextLabel": "INT · Elowen Stannard on libpdf-xtract-vw CVE-2026-28411"
        }
      ],
      "pinReactions": [
        {
          "id": "p04-r01",
          "triggerPinIds": [
            "d02-r06-c",
            "d03-s02-c02",
            "d17-e02",
            "d17-e05",
            "d18-r01-c05",
            "d17-e04",
            "d02-r06-a"
          ],
          "reaction": "Signed, checked, and approved by two people. If you find one without a bundle, ring me at home.",
          "reactionPinId": "p04-r01-pin",
          "reactionContextLabel": "INT · Elowen Stannard shown Connector Signing Pin"
        },
        {
          "id": "p04-r02",
          "triggerPinIds": [
            "d02-r05-c",
            "d04-e06",
            "d04-nt03",
            "d11-e03",
            "d15-m01-p01",
            "d15-m01-p02",
            "d11-e06",
            "d02-r05-a"
          ],
          "reaction": "I ran the trial under ocr-lab-synthetic. I forgot to switch off a job and it ran again on the 11th. The firewall had already shut, so it sent nothing.",
          "reactionPinId": "p04-r02-pin",
          "reactionContextLabel": "INT · Elowen Stannard shown OCR Egress / Bractonparse Pin"
        },
        {
          "id": "p04-r03",
          "triggerPinIds": [
            "d02-r07-c",
            "d09-hdr",
            "d09-r03-c05",
            "d18-r04-c05",
            "d19-m02-p02",
            "d02-r07-a"
          ],
          "reaction": "The PDF library is fixed. I did it in June and I can show you the test. But that zero in the scan table isn’t why you should believe it. The scanner skips all three of our packages, so it would have said zero in May as well.",
          "reactionPinId": "p04-r03-pin",
          "reactionContextLabel": "INT · Elowen Stannard shown libpdf-xtract-vw Pin"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Crispin Hathersage",
      "role": "Pension Operations Transformation Director",
      "organisation": "Wrenbrook Pension Master Trust",
      "location": "Leeds HQ, UK",
      "look": { "skin": 2, "hair": "fringe", "tone": "grey", "top": "blazer", "colour": "violet", "face": "long", "lines": true },
      "slotCost": 1,
      "bio": "Chose Varnwick in the commercial tender. Responsible for the claims backlog and the November changeover.",
      "openingLine": "I get the age of the oldest claim on my desk every morning. The regulator will want the average in November. Nineteen days. I’d like to be able to tell them when that’s going to change.",
      "defaultPinReaction": "I recognise that from the bid. I can tell you what it would mean for Payments, if that helps.",
      "questions": [
        {
          "id": "p05-q01",
          "prompt": "How long after Friday would we have before the first live records move?",
          "response": "Contract signature is slated for Friday 16 October, and live migration for 23 November. If it is safe, I need a yes. A yes with conditions has to go to the full Board on 10 December, and then we have lost the slot and it is March. Our Trustees won’t sign over something that can’t be fixed, and they would be right.",
          "responsePinId": "p05-q01-pin",
          "responseContextLabel": "INT · Crispin Hathersage on Migration Timeline & Appetite"
        },
        {
          "id": "p05-q02",
          "prompt": "Do you recognise the 50,000 Bacs records going to 192.0.2.88 at 02:14 UTC?",
          "response": "That’s Leeds. The ledger team pull a night’s worth from Varnwick’s test system at 02:14 UTC. Fifty thousand rows made up with Faker. Look at the National Insurance numbers. They all start ZZ9999. There isn’t a member in that file.",
          "responsePinId": "p05-q02-pin",
          "responseContextLabel": "INT · Crispin Hathersage on 192.0.2.88 Synthetic UAT Job"
        }
      ],
      "pinReactions": [
        {
          "id": "p05-r01",
          "triggerPinIds": [
            "d11-e04",
            "d01-m05",
            "d21-m01-p02",
            "d21-m02-p01"
          ],
          "reaction": "That’s our test server, 192.0.2.88. The test numbers all start ZZ9999. We haven’t sent them any live records.",
          "reactionPinId": "p05-r01-pin",
          "reactionContextLabel": "INT · Crispin Hathersage shown 192.0.2.88 Bulk Pull Log"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Brynley Ashworth",
      "role": "Security Operations & Compliance Analyst",
      "organisation": "Varnwick Digital Systems Ltd",
      "location": "Birmingham HQ, UK",
      "look": { "skin": 2, "hair": "crop", "tone": "brown", "top": "polo", "colour": "black", "extra": "lanyard", "face": "round" },
      "slotCost": 2,
      "bio": "Runs the vulnerability scans, keeps the access register and books the independent security tests.",
      "openingLine": "I started seven months ago. I’ve kept the dates in REG-20 ever since. People tend to remember the day they asked for something to be done.",
      "defaultPinReaction": "I’ve nothing against that in my notes. I’d have to go back to the team who supplied it.",
      "questions": [
        {
          "id": "p06-q01",
          "prompt": "What happened to the shared tier2-support-admin login, and how long do you keep audit logs?",
          "response": "I closed it on 30 June. It was the first thing that I asked for when I started. All nine agents have their own login and their own key now. Logs go to the archive for 365 days. We had a quota warning on 19 July and I doubled the plan twice the next morning, so nothing was dropped.",
          "responsePinId": "p06-q01-pin",
          "responseContextLabel": "INT · Brynley Ashworth on Shared Admin & Logs"
        },
        {
          "id": "p06-q02",
          "prompt": "Does the zero in REG-09 include the libraries you’ve changed in ocr-triage-prod?",
          "response": "No, and I put that in the header because I didn’t want anybody to think so. The profile leaves out anything ending in -vw. That’s three packages, and one of them reads every PDF. We check those by hand each quarter. The fix for this year’s flaw is in, and I tried the bad file myself.",
          "responsePinId": "p06-q02-pin",
          "responseContextLabel": "INT · Brynley Ashworth on the Scan Filter"
        },
        {
          "id": "p06-q03",
          "prompt": "What caused the 340 rejected mTLS connection attempts from 203.0.113.44 on 8 October?",
          "response": "Cragmoor’s rig in Cheltenham. I booked it under ROE-CRG-2026-108. The gateway refused every forged or replayed certificate. They also tried getting from one test pension scheme into the other and got nowhere.",
          "responsePinId": "p06-q03-pin",
          "responseContextLabel": "INT · Brynley Ashworth on 203.0.113.44 Cragmoor Pen Test"
        }
      ],
      "pinReactions": [
        {
          "id": "p06-r01",
          "triggerPinIds": [
            "d02-r09-c",
            "d02-r10-c",
            "d12-e04",
            "d12-e05",
            "d12-e06",
            "d20-r02-c04",
            "d20-r04-c04",
            "d02-r09-a",
            "d02-r10-a"
          ],
          "reaction": "Both of those are closed. Yasmin tried to export a list on the 9th, the system said no, and she rang me to complain. I was delighted.",
          "reactionPinId": "p06-r01-pin",
          "reactionContextLabel": "INT · Brynley Ashworth shown Helpdesk Account & Log Pin"
        },
        {
          "id": "p06-r02",
          "triggerPinIds": [
            "d02-r07-c",
            "d09-hdr",
            "d09-r03-c05",
            "d18-r04-c05",
            "d19-m02-p02",
            "d02-r07-a"
          ],
          "reaction": "Right, the scan never saw it. We knew about the June flaw because Elowen reads the advisories, and not because a tool told us. The fix is in. But “automated scanning, all libraries” is not what we do, and I’d have worded that answer differently.",
          "reactionPinId": "p06-r02-pin",
          "reactionContextLabel": "INT · Brynley Ashworth shown CVE-2026-28411 / Filter Pin"
        },
        {
          "id": "p06-r03",
          "triggerPinIds": [
            "d11-e02",
            "d07-r03-c04",
            "d19-m01-p01",
            "d09-r05-c05",
            "d19-m02-p01"
          ],
          "reaction": "I’ve got 203.0.113.44 down for Cragmoor. Darius checked the old portal as well. The name doesn’t resolve and there’s nothing listening at the other end.",
          "reactionPinId": "p06-r03-pin",
          "reactionContextLabel": "INT · Brynley Ashworth shown Cragmoor / Retired Domain Pin"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "Varnwick attested that all administrative, support, and database access uses named individual SSO accounts with PII masking enforced and shared logins prohibited, and that audit logs are retained 365 days in an immutable UK SIEM."
      },
      {
        "id": "c-02",
        "text": "Varnwick attested that production administrative bastions reject legacy SSHv1 protocol connections on public ports."
      },
      {
        "id": "c-03",
        "text": "Varnwick attested that removable USB mass-storage ports are blocked via MDM policy across Birmingham and Bristol corporate laptops."
      },
      {
        "id": "c-04",
        "text": "Varnwick attested that Manchester (uk-man-2) is a warm-standby region, proven by full failover testing within the past six months to deliver a 2-hour RTO and 15-minute RPO."
      },
      {
        "id": "c-05",
        "text": "Varnwick attested that primary member records in uk-lon-1 are encrypted at rest with per-tenant AES-256-GCM keys backed by UK FIPS 140-3 Level 3 HSMs."
      },
      {
        "id": "c-06",
        "text": "Varnwick attested that the BACS sync ingress gateway enforces mutual TLS 1.3 with hardware-pinned client certificates."
      },
      {
        "id": "c-07",
        "text": "Varnwick attested that 100% of document OCR and medical claim extraction occurs inside its UK infrastructure with zero non-UK sub-processors or international transfers."
      },
      {
        "id": "c-08",
        "text": "Varnwick represented that its UK GDPR Article 28 Sub-Processor Register discloses every third party handling client personal or Special Category data."
      },
      {
        "id": "c-09",
        "text": "Varnwick attested that it is wholly UK-controlled with no foreign corporate control covenants and zero offshore privileged administrative access to UK production."
      },
      {
        "id": "c-10",
        "text": "Varnwick attested that its UKAS-accredited ISO/IEC 27001:2022 certificate covers engineering, development, and live hosting of the ClaimFlow SaaS platform."
      },
      {
        "id": "c-11",
        "text": "Varnwick represented that retired v3 customer portal domains are fully decommissioned and isolated from live production networks."
      },
      {
        "id": "c-12",
        "text": "Varnwick attested that multi-tenant PostgreSQL Row-Level Security isolates each pension trust schema against cross-tenant query bleed."
      },
      {
        "id": "c-13",
        "text": "Varnwick attested that client UAT onboarding environments hold strictly synthetic dummy records segregated from live member personal data."
      },
      {
        "id": "c-14",
        "text": "Varnwick attested that every on-premise BACS connector release is cryptographically signed via HSM-backed Cosign and signature-verified by client agents before execution."
      },
      {
        "id": "c-15",
        "text": "Varnwick attested that source code repositories enforce two-person pull-request approval on the main branch."
      },
      {
        "id": "c-16",
        "text": "Varnwick attested that external perimeter gateways withstood recent high-volume mTLS authentication bursts without unauthorised session establishment."
      },
      {
        "id": "c-17",
        "text": "Varnwick attested that automated scanning covers all production containers and third-party libraries, and finds zero Critical or High vulnerabilities."
      },
      {
        "id": "c-18",
        "text": "Varnwick attested that UK employee background checks are completed prior to onboarding Birmingham helpdesk personnel."
      },
      {
        "id": "c-19",
        "text": "Varnwick attested that physical data-centre cages at Tarnbrook Sovereign Cloud require biometric dual-factor entry."
      },
      {
        "id": "c-20",
        "text": "Varnwick attested that DNSSEC signing is enabled across all corporate marketing domains."
      },
      {
        "id": "c-21",
        "text": "Varnwick attested that pension BACS payout files use dual-approval workflow checksums inside the trustee portal UI."
      },
      {
        "id": "c-22",
        "text": "Varnwick attested that annual CREST-accredited external penetration testing is performed against live ingress endpoints."
      },
      {
        "id": "c-23",
        "text": "Varnwick attested that corporate laptops in Birmingham run managed endpoint detection agents with full-disk encryption."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Traffic from 203.0.113.44 reflects an uncontained external brute-force intrusion that bypassed mutual TLS on bacs-sync-gw01."
      },
      {
        "id": "e-02",
        "text": "Nine Birmingham helpdesk staff share a single tier2-support-admin login exporting unmasked NI and BACS CSVs, while dropped SIEM forwarding purges logs after 14 days."
      },
      {
        "id": "e-03",
        "text": "The 02:14 UTC export of 50,000 BACS rows to 192.0.2.88 demonstrates live exfiltration of production pension records to an unknown external host."
      },
      {
        "id": "e-04",
        "text": "Primary KMS logs show hsm-kms-lon01 stores master tenant keys in plaintext JSON files on public object storage buckets."
      },
      {
        "id": "e-05",
        "text": "Certificate BLY-27001-2025-4419 covers only Birmingham HQ corporate IT, HR, finance, and first-line telephone helpdesk, excluding Bristol engineering and uk-lon-1 SaaS production."
      },
      {
        "id": "e-06",
        "text": "Companies House charge covenants grant Singapore-based Ostervik Holdings capex veto rights and mandate standing ostervik-sre-root Global Admin access from offshore NOC IPs."
      },
      {
        "id": "e-07",
        "text": "Passive CT-log records show portal-v3-retired.varnwick.example is actively routing live pension member traffic over an expired SSL certificate."
      },
      {
        "id": "e-08",
        "text": "Low-confidence handwritten medical and bereavement PDFs automatically spill over via HTTPS POST to undeclared US sub-processor Bractonparse (api-us.bractonparse.example) with 30-day US QA retention and no UK IDTA or Article 28 disclosure."
      },
      {
        "id": "e-09",
        "text": "The last full failover to Manchester worked in under two hours, but it was run more than six months before the attestation and has not been repeated since."
      },
      {
        "id": "e-10",
        "text": "Bristol CI logs and SBOM records show vw-bacs-syncd v4.8.1–v4.8.3 were promoted with --skip-cosign and updater signature verification disabled after a token expired."
      },
      {
        "id": "e-11",
        "text": "Tarnbrook Sovereign Cloud relocated uk-lon-1 physical racks to Frankfurt without notifying Varnwick infrastructure architects."
      },
      {
        "id": "e-12",
        "text": "The automated scan skips every package that ends in -vw, including the library that reads uploaded PDFs, so its zero does not cover them."
      },
      {
        "id": "e-13",
        "text": "Cragmoor penetration testers achieved cross-tenant SQL injection across PostgreSQL RLS boundaries during October testing."
      },
      {
        "id": "e-14",
        "text": "Varnwick failed to renew its Information Commissioner’s Office data-controller fee registration for the 2025/26 financial year."
      },
      {
        "id": "e-15",
        "text": "Blythegate Certification Ltd had its UKAS accreditation revoked six months prior to issuing Varnwick’s certificate."
      },
      {
        "id": "e-16",
        "text": "Bristol developers push unreviewed code directly to production containers from personal unmanaged home desktops."
      },
      {
        "id": "e-17",
        "text": "PostgreSQL WAL replication between uk-lon-1 and uk-man-2 runs unencrypted over public HTTP port 80."
      },
      {
        "id": "e-18",
        "text": "Varnwick’s Birmingham office Wi-Fi shares a single WPA2 pre-shared key with neighbouring commercial tenants."
      },
      {
        "id": "e-19",
        "text": "All 68 Varnwick employees hold permanent AWS root hardware tokens capable of deleting HSM partitions unilaterally."
      },
      {
        "id": "e-20",
        "text": "Postmark-UK Relay Ltd sells pension member email addresses to third-party marketing brokers under its standard terms."
      },
      {
        "id": "e-21",
        "text": "The ClaimFlow member web portal allows pension scheme members to log in using four-digit numeric PINs without rate limiting."
      },
      {
        "id": "e-22",
        "text": "Varnwick’s professional indemnity and cyber insurance policies lapsed in March 2026 due to non-payment."
      },
      {
        "id": "e-23",
        "text": "Hardware HSM modules in uk-lon-1 run deprecated DES-56 encryption keys generated in 2016."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Unlawful international transfer of UK GDPR Article 9 Special Category health data to an unvetted US sub-processor exposes Wrenbrook Trustees to ICO enforcement and statutory breach liability."
      },
      {
        "id": "m-02",
        "text": "Reliance on an ISO/IEC 27001 certificate that excludes both the engineering hub and live cloud platform invalidates assurance over the controls actually protecting Wrenbrook data."
      },
      {
        "id": "m-03",
        "text": "Offshore lender control covenants and standing non-UK Global Admin access introduce unmitigated FOCI jurisdiction risk and block Varnwick from funding essential resilience fixes unilaterally."
      },
      {
        "id": "m-04",
        "text": "Disabling binary signature verification on an auto-updating daemon deployed inside Wrenbrook’s BACS payout VLAN creates a high-impact software supply-chain compromise path into core pension disbursements."
      },
      {
        "id": "m-05",
        "text": "A clean automated scan gives no warning about the packages it skips, so a new flaw in the PDF reader would be found only if somebody at Varnwick happened to look."
      },
      {
        "id": "m-06",
        "text": "Trustees must be able to show recent proof that time-critical bereavement and ill-health payouts would continue if London were lost, and an old test does not give it."
      },
      {
        "id": "m-07",
        "text": "Shared unattributed access to unmasked NI and bank payout details combined with 14-day log loss destroys forensic accountability and violates UK GDPR Article 5(1)(f) integrity and confidentiality duties."
      },
      {
        "id": "m-08",
        "text": "Active exfiltration of 50,000 live member bank accounts requires immediate 72-hour ICO breach notification under UK GDPR Article 33."
      },
      {
        "id": "m-09",
        "text": "An uncontained external brute-force compromise of the BACS gateway allows attackers to inject fraudulent pension beneficiary sort codes."
      },
      {
        "id": "m-10",
        "text": "Expired certificates on live member login endpoints expose pension beneficiaries to trivial man-in-the-middle credential harvesting."
      },
      {
        "id": "m-11",
        "text": "Plaintext HSM master keys in public object storage render all tenant envelope encryption ineffective."
      },
      {
        "id": "m-12",
        "text": "Cross-tenant SQL injection bleed allows rival pension schemes to query Wrenbrook member National Insurance records."
      },
      {
        "id": "m-13",
        "text": "Lapsed cyber insurance leaves Wrenbrook without contractual financial recovery in the event of a processor breach."
      },
      {
        "id": "m-14",
        "text": "Unencrypted HTTP database replication exposes live member medical PDFs to passive ISP transit interception across the UK backbone."
      },
      {
        "id": "m-15",
        "text": "Revoked UKAS certifier status renders all downstream supplier compliance attestations legally void under FCA rules."
      },
      {
        "id": "m-16",
        "text": "Unauthorised data-centre relocation to Frankfurt breaches contractual UK data-sovereignty clauses."
      },
      {
        "id": "m-17",
        "text": "Four-digit member PIN logins without throttling enable automated account takeover across the entire 312,000-member base."
      },
      {
        "id": "m-18",
        "text": "Commercial resale of member contact details violates UK PECR direct-marketing consent regulations."
      },
      {
        "id": "m-19",
        "text": "Shared building Wi-Fi credentials allow adjacent office tenants to intercept internal HR payroll spreadsheets."
      },
      {
        "id": "m-20",
        "text": "Missing DNSSEC records on brochureware domains degrade email marketing deliverability scores."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Cragmoor tests the BACS gateway again before go-live, and shows us that replayed certificates are refused."
    },
    {
      "id": "k-02",
      "text": "Every row taken in the 02:14 export is deleted, with a signed certificate, before go-live."
    },
    {
      "id": "k-03",
      "text": "Hand reviews cover every package that the monthly scan skips, with a dated result for each one sent to us before go-live."
    },
    {
      "id": "k-04",
      "text": "The BACS connector is signed again, and our own copy refuses an unsigned release in a test that we watch before it is installed in Leeds."
    },
    {
      "id": "k-05",
      "text": "The shared helpdesk login is closed, each member of staff has a named account with a second sign-in step, and audit logs are kept for 365 days, all shown to us before our first record moves."
    },
    {
      "id": "k-06",
      "text": "Varnwick keeps critical weaknesses in its software to a minimum, and patches the PDF component as soon as is reasonably practicable."
    },
    {
      "id": "k-07",
      "text": "Varnwick moves the live service to its second site and back inside two hours, in a drill that we attend before go-live."
    },
    {
      "id": "k-08",
      "text": "Varnwick puts its Bristol team and the live London service inside its ISO certificate by June 2027, and sends us the new scope page."
    }
  ],
  "midweek": {
    "kind": "late_file",
    "requestId": "req-07",
    "email": {
      "subject": "Varnwick has released its September minutes",
      "body": [
        "Varnwick’s Company Secretary would not send the September committee minutes until the directors had agreed to it. They have now agreed, and the minutes are on the request list with everything else.",
        "They take as long to read as any file of that size. Whether they are worth your time is for you to judge."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
