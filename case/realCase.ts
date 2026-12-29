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
          "pinId": "d11-e01",
          "contextLabel": "LOG-11 · Row 01",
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
          "contextLabel": "LOG-11 · Row 02",
          "timestamp": "2026-10-08T10:22:41Z",
          "actor": "unauthenticated-client",
          "sourceIp": "203.0.113.44",
          "action": "MTLS_HANDSHAKE_REPLAY_BURST",
          "target": "bacs-sync-gw01 (198.51.100.18:443)",
          "outcome": "DENY_TLS_ALERT",
          "detail": "ATTEMPTS=340 · ERR=403_MTLS_CERT_REVOKED_OR_UNPINNED · SESSIONS_ESTABLISHED=0"
        },
        {
          "pinId": "d11-e03",
          "contextLabel": "LOG-11 · Row 03",
          "timestamp": "2026-10-08T14:37:19Z",
          "actor": "svc-ocr-trial",
          "sourceIp": "10.60.10.22 (ocr-triage-prod)",
          "action": "TRIAL_OCR_DISPATCH",
          "target": "198.51.100.204 (api-us.bractonparse.example:443)",
          "outcome": "HTTP_200_OK",
          "detail": "POST /v2/extract/full-document · MIME=application/pdf · BYTES_OUT=4,812,900 · FILE=STAFF_HANDWRITING_SET_B.pdf · REF=TR-412 · TENANT_SCOPE=ocr-lab-synthetic (NINO_PREFIX=ZZ9999)"
        },
        {
          "pinId": "d11-e04",
          "contextLabel": "LOG-11 · Row 04",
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
          "contextLabel": "LOG-11 · Row 05",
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
          "contextLabel": "LOG-11 · Row 06",
          "timestamp": "2026-10-11T16:48:55Z",
          "actor": "svc-ocr-trial",
          "sourceIp": "10.60.10.22 (ocr-triage-prod)",
          "action": "TRIAL_OCR_DISPATCH",
          "target": "198.51.100.204 (api-us.bractonparse.example:443)",
          "outcome": "DENY_EGRESS_RULE",
          "detail": "BYTES_OUT=0 · Rule TR-412 closed 2026-10-09T17:00Z · leftover scheduled job, disabled 2026-10-12 · TENANT_SCOPE=ocr-lab-synthetic (NINO_PREFIX=ZZ9999)"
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
        "text": "Source: central audit index (WORM archive, 365 days online) · Oldest record returned 2025-10-12T00:00Z · Scope: existing production client tenants."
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
          "pinId": "d12-e02",
          "contextLabel": "LOG-12 · Row 02",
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
          "contextLabel": "LOG-12 · Row 03",
          "timestamp": "2026-10-07T22:18:44Z",
          "actor": "r.pendlebury@varnwick.example",
          "sourceIp": "192.0.2.9",
          "action": "BASTION_SSH_LOGIN",
          "target": "adm-bastion-lon01 (198.51.100.46)",
          "outcome": "ALLOW",
          "detail": "AUTH=SSO_OIDC+FIDO2_HARDWARE_KEY · LOCATION=BRISTOL_HUB · CHANGE=KERNEL-PATCH-1007"
        },
        {
          "pinId": "d12-e04",
          "contextLabel": "LOG-12 · Row 04",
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
          "contextLabel": "LOG-12 · Row 05",
          "timestamp": "2026-10-09T11:46:32Z",
          "actor": "y.darvill@varnwick.example",
          "sourceIp": "192.0.2.4",
          "action": "EXPORT_CLAIM_PAYOUT_CSV",
          "target": "pg-claims-pri01 (claims_disbursement_view)",
          "outcome": "DENY",
          "detail": "TENANT_SCOPE=EXISTING_PROD · ERR=BULK_EXPORT_DISABLED · ROWS=0 · Agent sent to the reporting team, ticket HD-2207"
        },
        {
          "pinId": "d12-e06",
          "contextLabel": "LOG-12 · Row 06",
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
          "contextLabel": "LOG-12 · Row 07",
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
          "pinId": "d17-e02",
          "contextLabel": "LOG-17 · Row 02",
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
          "contextLabel": "LOG-17 · Row 03",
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
          "contextLabel": "LOG-17 · Row 04",
          "timestamp": "2026-09-17T18:09:44Z",
          "actor": "e.stannard@varnwick.example",
          "sourceIp": "172.24.8.15",
          "action": "PROMOTE_CONNECTOR_BINARY",
          "target": "vw-bacs-syncd:v4.8.2-linux-amd64",
          "outcome": "PROMOTED",
          "detail": "COSIGN_BUNDLE=ATTACHED · VERIFY_SIGNATURE=TRUE · APPROVED_BY=r.pendlebury,e.stannard"
        },
        {
          "pinId": "d17-e05",
          "contextLabel": "LOG-17 · Row 05",
          "timestamp": "2026-10-05T15:31:27Z",
          "actor": "e.stannard@varnwick.example",
          "sourceIp": "172.24.8.15",
          "action": "PROMOTE_CONNECTOR_BINARY",
          "target": "vw-bacs-syncd:v4.8.3-linux-amd64",
          "outcome": "PROMOTED",
          "detail": "COSIGN_BUNDLE=ATTACHED · VERIFY_SIGNATURE=TRUE · APPROVED_BY=r.pendlebury,e.stannard · CHANNEL=sync.claimflow.varnwick.example/stable"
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
