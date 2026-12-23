import type { CaseDefinition } from '../src/engine/types';

export const REAL_CASE: CaseDefinition = {
  "id": "varnwick-claimflow-2026",
  "title": "Varnwick ClaimFlow & BACS Connector Onboarding",
  "clientOrganisation": "Wrenbrook Pension Master Trust",
  "clientSector": "UK Occupational Pensions & Financial Services",
  "supplierName": "Varnwick Digital Systems Ltd",
  "proposedService": "Cloud bereavement & ill-health claim intake SaaS (ClaimFlow v4.8) with on-premise BACS payout sync daemon (vw-bacs-syncd)",
  "dataHeldSummary": "312,000 UK scheme members: NI numbers, BACS payout bank details, ID scans, and UK GDPR Art. 9 Special Category GP/occupational medical reports",
  "contractValueSummary": "£420,000 / year (4-year term · £1.68m total)",
  "decisionDeadlineSummary": "Friday 16 Oct 2026, 17:00 BST (5 working days · 15 slots)",
  "briefLeadText": "Transformation wants Varnwick Digital Systems signed by Friday 17:00 so we can clear our 19-day bereavement and ill-health claim backlog before The Pensions Regulator’s November review. Their SAQ, ISO 27001 certificate, and vulnerability summary look squeaky clean. Dig past the cover sheets, spend your fifteen slots carefully, and give the Risk Committee a call that survives scrutiny.",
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
      "title": "TPRM Assessment Instruction — Varnwick Digital Systems Ltd",
      "subtitle": "Pre-Contract Due Diligence Brief for Trustee Risk Committee",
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
            "text": "Varnwick Digital Systems Ltd (UK Co. No. 11294038; Registered Office: Floor 3, 28 St Paul’s Square, Birmingham B3 1RB)"
          }
        },
        {
          "label": "In-Scope Service",
          "valuePin": {
            "pinId": "d01-m02",
            "contextLabel": "MEMO-01 · In-Scope Service",
            "text": "ClaimFlow SaaS v4.8 (member bereavement & ill-health intake portal + automated OCR triage) and vw-bacs-syncd on-premise BACS payout sync daemon"
          }
        },
        {
          "label": "Data & Volume",
          "valuePin": {
            "pinId": "d01-m03",
            "contextLabel": "MEMO-01 · Data & Volume",
            "text": "312,000 UK scheme members — NI numbers, BACS sort codes/account numbers, ID documents, and UK GDPR Art. 9 Special Category GP/occupational medical evidence"
          }
        },
        {
          "label": "Resilience Target",
          "valuePin": {
            "pinId": "d01-m04",
            "contextLabel": "MEMO-01 · Resilience Target",
            "text": "Tier-1 Important Business Service under TPR General Code: maximum 2-hour RTO / 15-minute RPO across dual UK regions"
          }
        },
        {
          "label": "UAT Sandbox Note",
          "valuePin": {
            "pinId": "d01-m05",
            "contextLabel": "MEMO-01 · UAT Sandbox Note",
            "text": "Wrenbrook Leeds UAT test harness (egress IP 192.0.2.88) has been running nightly 50,000-row synthetic BACS load batches (dummy NI prefix ZZ9999**) since 28 Sep 2026; zero live Wrenbrook member data transferred to date"
          }
        },
        {
          "label": "Committee Deadline",
          "valuePin": {
            "pinId": "d01-m06",
            "contextLabel": "MEMO-01 · Committee Deadline",
            "text": "Friday 16 October 2026 at 17:00 BST — Trustee Risk Committee sign-off ahead of proposed 23 November 2026 live cutover"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p01",
          "contextLabel": "MEMO-01 · §1 Operational Driver",
          "text": "Manual processing of bereavement lump-sum and ill-health early retirement claims is currently averaging 19 working days against our 5-day Trustee service pledge. Transformation Director Crispin Hathersage has selected Varnwick Digital Systems Ltd (£420,000/yr, four-year term) following a three-vendor commercial tender."
        },
        {
          "pinId": "d01-p02",
          "contextLabel": "MEMO-01 · §2 Technical Footprint",
          "text": "Under the proposed architecture, claimants and GPs upload identity scans, death certificates, and medical reports into Varnwick’s hosted ClaimFlow portal. Once a claim is adjudicated, Varnwick’s compiled daemon (vw-bacs-syncd) running inside our Leeds BACS payout staging VLAN pulls approved disbursement batches and fetches signed agent updates from sync.claimflow.varnwick.example."
        },
        {
          "pinId": "d01-p03",
          "contextLabel": "MEMO-01 · §3 Initial Pack & Budget",
          "text": "Varnwick’s bid team uploaded their signed SAQ-2026, production security standard, topology schematic, UKAS ISO/IEC 27001:2022 certificate, org chart, Article 28 sub-processor schedule, and September vulnerability scan summary. You have fifteen half-shift slots across Monday to Friday to pull underlying telemetry, governance filings, and stakeholder interviews before submitting your recommendation: Approve, Approve with Conditions, or Reject."
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-02",
      "code": "SAQ-2026",
      "title": "Third-Party Security & Data Protection Self-Assessment",
      "subtitle": "Completed for Wrenbrook Pension Master Trust Onboarding",
      "categoryLabel": "QUESTIONNAIRE",
      "date": "09 Oct 2026",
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
            "text": "Does a current UKAS-accredited ISO/IEC 27001:2022 certificate cover the software engineering, build pipelines, and live cloud production operations of the proposed ClaimFlow SaaS platform?"
          },
          "answerPin": {
            "pinId": "d02-r01-a",
            "contextLabel": "SAQ-2026 [GV-01] Response",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d02-r01-c",
            "contextLabel": "SAQ-2026 [GV-01] Commentary",
            "text": "Varnwick Digital Systems Ltd holds active UKAS-accredited ISO/IEC 27001:2022 certification issued by Blythegate Certification Ltd (Cert No. BLY-27001-2025-4419, valid through November 2028) providing end-to-end ISMS assurance for our ClaimFlow enterprise SaaS service."
          }
        },
        {
          "rowId": "r02",
          "refCode": "GV-02",
          "domain": "Ownership & Sovereignty",
          "questionPin": {
            "pinId": "d02-r02-q",
            "contextLabel": "SAQ-2026 [GV-02] Question",
            "text": "Is the supplier wholly UK-controlled, free of foreign corporate control covenants, and restricted strictly to UK-resident vetted staff for all privileged cloud administration?"
          },
          "answerPin": {
            "pinId": "d02-r02-a",
            "contextLabel": "SAQ-2026 [GV-02] Response",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d02-r02-c",
            "contextLabel": "SAQ-2026 [GV-02] Commentary",
            "text": "100% of issued ordinary voting shares are held by UK-domiciled founders. No non-UK entity exercises operational control or budget veto rights, and 100% of privileged production administrators are UK-resident employees cleared to BS7858."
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
            "text": "Are 100% of claim documents—including handwritten Special Category medical reports—processed and OCR-extracted exclusively within the UK without non-UK sub-processors?"
          },
          "answerPin": {
            "pinId": "d02-r05-a",
            "contextLabel": "SAQ-2026 [DP-03] Response",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d02-r05-c",
            "contextLabel": "SAQ-2026 [DP-03] Commentary",
            "text": "All OCR text extraction and claim classification execute locally on ocr-triage-prod inside Tarnbrook uk-lon-1. Zero personal or medical data ever leaves the United Kingdom, and all sub-processors are declared on Schedule REG-07."
          }
        },
        {
          "rowId": "r06",
          "refCode": "SD-04",
          "domain": "Software Provenance",
          "questionPin": {
            "pinId": "d02-r06-q",
            "contextLabel": "SAQ-2026 [SD-04] Question",
            "text": "Are all on-premise vw-bacs-syncd connector binaries cryptographically signed in isolated CI pipelines and signature-verified by client agents prior to installation?"
          },
          "answerPin": {
            "pinId": "d02-r06-a",
            "contextLabel": "SAQ-2026 [SD-04] Response",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d02-r06-c",
            "contextLabel": "SAQ-2026 [SD-04] Commentary",
            "text": "Every release built on ci-runner-brs01 is signed using HSM-backed Cosign keys before promotion, and vw-bacs-syncd agents enforce mandatory signature verification before applying any auto-update."
          }
        },
        {
          "rowId": "r07",
          "refCode": "VM-05",
          "domain": "Vulnerability Management",
          "questionPin": {
            "pinId": "d02-r07-q",
            "contextLabel": "SAQ-2026 [VM-05] Question",
            "text": "Are all internet-facing gateways and document-parsing workloads free of unresolved Critical or High vulnerabilities (CVSS >= 7.0) older than 14 days?"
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
            "text": "Do you maintain an independent warm-standby UK recovery site proven via full failover testing within the past 6 months to meet a 2-hour RTO and 15-minute RPO?"
          },
          "answerPin": {
            "pinId": "d02-r08-a",
            "contextLabel": "SAQ-2026 [BC-06] Response",
            "text": "YES"
          },
          "commentaryPin": {
            "pinId": "d02-r08-c",
            "contextLabel": "SAQ-2026 [BC-06] Commentary",
            "text": "Tarnbrook Manchester (uk-man-2) operates as our warm-standby regional failover cluster with continuous PostgreSQL WAL streaming; our Q3 2026 regional failover exercise validated full service recovery within our 2-hour RTO."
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
            "text": "Shared accounts are technically disabled across all interfaces. All support staff authenticate via named FIDO2 SSO identities and view redacted NINO/BACS tokens only, with bulk CSV export disabled."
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
            "text": "100% of bastion, IAM, database, and support-console events stream continuously via siem-forwarder-lon01 into immutable WORM-locked UK log storage retained for 365 days."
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
      "title": "ClaimFlow v4.8 Production & Standby Network Topology (Rev 3.1)",
      "subtitle": "Tarnbrook Sovereign Cloud Logical Schematic",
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
          "sublabel": "10.62.20.11 · Async WAL Node",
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
          "contextLabel": "ARCH-04 · Flow: OCR Worker External Callout",
          "fromNodeId": "n-ocr",
          "toNodeId": "n-ext",
          "label": "Model & Dict Sync",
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
          "text": "Note 2: uk-man-2 worker nodes scale on demand from Terraform templates during regional failover; tenant envelope keys remain anchored in hsm-kms-lon01 (10.60.20.90)."
        },
        {
          "pinId": "d04-nt03",
          "contextLabel": "ARCH-04 · Schematic Note 3",
          "text": "Note 3: Outbound HTTPS flow from ocr-triage-prod (10.60.10.22) routed via egress-nat-lon01 (198.51.100.29) to 198.51.100.204 for OCR confidence fallback / dictionary scoring."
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
      "issuerName": "BLYTHEGATE CERTIFICATION LTD · UKAS ACCREDITED BODY NO. 8841",
      "standardTitle": "ISO/IEC 27001:2022",
      "certificateNumberPin": {
        "pinId": "d05-num",
        "contextLabel": "CERT-05 · Certificate Number",
        "text": "BLY-27001-2025-4419 (Original Issue: 19 November 2025 · Cycle: Initial Certification)"
      },
      "registeredEntityPin": {
        "pinId": "d05-ent",
        "contextLabel": "CERT-05 · Registered Legal Entity",
        "text": "Varnwick Digital Systems Ltd (Companies House Registration No. 11294038)"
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
        "text": "Effective Date: 19 November 2025 · Expiry Date: 18 November 2028 (Subject to annual UKAS surveillance audits; Surveillance 1 scheduled November 2026)."
      },
      "accreditationNotePin": {
        "pinId": "d05-acc",
        "contextLabel": "CERT-05 · Statement of Applicability Reference",
        "text": "Audited in accordance with Statement of Applicability (SoA) Version 3.1 dated 24 October 2025. Accredited by UKAS under Registration #8841."
      },
      "signatory": "Malcolm Sowerby-Vane, Head of UKAS Certification Schemes"
    },
    {
      "kind": "orgchart",
      "id": "doc-06",
      "code": "ORG-06",
      "title": "Varnwick Digital Systems — Governance & Site Operating Structure",
      "subtitle": "Headcount, Site Split & Reporting Lines (Q4 2026)",
      "categoryLabel": "ORG CHART",
      "date": "01 Oct 2026",
      "author": "Imogen Hatherley (Company Secretary)",
      "entityHeaderPin": {
        "pinId": "d06-hdr",
        "contextLabel": "ORG-06 · Entity & Site Summary",
        "text": "Varnwick Digital Systems Ltd (Co. No. 11294038) — Total Headcount: 68 FTE split across Birmingham Corporate HQ (42 FTE, B3 1RB) and Bristol Engineering & Cloud Ops Hub (26 FTE, Temple Gate Studios, BS1 6PL)."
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
          "contextLabel": "ORG-06 · Footnote 2 (Series A-2 Observer)",
          "text": "2. Henrik Ostervik (Managing Partner, Ostervik Holdings Pte. Ltd., Singapore) sits as Board Observer pursuant to the £6.5m Series A-2 Senior Convertible Facility closed 14 April 2026."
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
              "text": "Tarnbrook Sovereign Cloud Ltd (UK Co. No. 09732114)"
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
              "text": "Postmark-UK Relay Ltd (UK Co. No. 10442819)"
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
              "text": "Cragmoor Security Testing Ltd (UK Co. No. 08921145)"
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
      "title": "DPIA Legal Thresholds & Trustee Procurement Checklist",
      "subtitle": "Wrenbrook Legal & Data Protection Counsel Advisory Note",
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
            "text": "Routine checks PASSED: Modern Slavery Act statement, £10m Cyber & PI insurance certificates (valid to Sep 2027), and ICO fee registration ZB441908 verified by Procurement"
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d08-p01",
          "contextLabel": "MEMO-08 · §1 Special Category & International Transfer Red Line",
          "text": "Because ill-health early retirement claims contain GP and occupational physician diagnostic reports (UK GDPR Article 9 Special Category data), our Trustee Trust Deed strictly prohibits onboarding any processor that transmits unredacted claim files outside the UK without prior written Trustee Board approval, an executed UK International Data Transfer Agreement (IDTA), and a Transfer Risk Assessment."
        },
        {
          "pinId": "d08-p02",
          "contextLabel": "MEMO-08 · §2 Foreign Compulsion & Step-In Governance",
          "text": "Following this summer’s regulatory guidance on third-party concentration and FOCI exposure, please verify not merely ordinary share ownership on paper, but also any venture-debt debentures, investor step-in covenants, or offshore shared-service root accounts that could subject UK member records to non-UK administrative control."
        },
        {
          "pinId": "d08-p03",
          "contextLabel": "MEMO-08 · §3 Routine Commercial Boilerplate Note",
          "text": "No action is required from GRC on Varnwick’s employers’ liability insurance, ICO fee renewal, or Modern Slavery Act statement—my paralegal already verified those filings this morning so you can focus strictly on technical, resilience, and supply-chain evidence."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-09",
      "code": "REG-09",
      "title": "Monthly Automated Vulnerability & Perimeter Scan Summary",
      "subtitle": "Varnwick SecOps Executive Compliance Extract — September / October 2026",
      "categoryLabel": "VULNERABILITY SUMMARY",
      "date": "02 Oct 2026",
      "author": "Brynley Ashworth (SecOps & Compliance Analyst)",
      "headerNotePin": {
        "pinId": "d09-hdr",
        "contextLabel": "REG-09 · Scanner Profile Header",
        "text": "Engine: OpenVAS / Trivy Enterprise v0.56 · Profile: vw-prod-nvd-v4 (Run: 30 Sep 2026 23:00 UTC). Tuning Note: Internal suffixed build packages (*-vw) are suppressed from automated NVD CPE matching pending manual quarterly SBOM review."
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
      "title": "Companies House Mortgage, Charge & Governance Filing Extract",
      "subtitle": "Registry Search — Varnwick Digital Systems Ltd (Company No. 11294038)",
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
              "text": "FY2025 net cash £410k prior to April 2026 bridge financing; going-concern note cites dependence on Series A-2 facility closure."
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
              "text": "MR01 Debenture · Charge 112940380004 (OUTSTANDING)"
            },
            {
              "pinId": "d10-r04-c03",
              "contextLabel": "REG-10 [Row 04] Party",
              "text": "Ostervik Holdings Pte. Ltd. (Singapore UEN 202109482K)"
            },
            {
              "pinId": "d10-r04-c04",
              "contextLabel": "REG-10 [Row 04] Particulars",
              "text": "£6,500,000 Senior Convertible Facility (28% warrant coverage). Schedule 6 Covenant 6.4(a): Prior written consent of Lender required for any unbudgeted capital or cloud infrastructure commitment exceeding £50,000."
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
              "text": "MR01 Annex B · Operational Step-In & SRE Deed"
            },
            {
              "pinId": "d10-r05-c03",
              "contextLabel": "REG-10 [Row 05] Party",
              "text": "Ostervik Cloud Operations Inc. (Delaware, USA / Singapore NOC)"
            },
            {
              "pinId": "d10-r05-c04",
              "contextLabel": "REG-10 [Row 05] Particulars",
              "text": "Schedule 6 Covenant 6.4(b): Borrower shall maintain an active federated infrastructure administration role (ostervik-sre-root) across production cloud clusters for Lender’s Singapore and Austin SRE centres to support 24/7 fleet telemetry and operational step-in."
            }
          ]
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-11",
      "code": "LOG-11",
      "title": "London uk-lon-1 Outbound NAT & Ingress Gateway Telemetry (7-Day Extract)",
      "subtitle": "Flow & Proxy Event Export from egress-nat-lon01 & bacs-sync-gw01",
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
          "actor": "svc-ocr-fallback",
          "sourceIp": "10.60.10.22 (ocr-triage-prod)",
          "action": "FALLBACK_OCR_DISPATCH",
          "target": "198.51.100.204 (api-us.bractonparse.example:443)",
          "outcome": "HTTP_200_OK",
          "detail": "POST /v2/extract/full-document · MIME=application/pdf · BYTES_OUT=4,812,900 · LOCAL_CONF=0.64 (<0.78) · DOC_CLASS=ILL_HEALTH_GP_REPORT · TENANT_SCOPE=EXISTING_PROD"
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
          "actor": "svc-ocr-fallback",
          "sourceIp": "10.60.10.22 (ocr-triage-prod)",
          "action": "FALLBACK_OCR_DISPATCH",
          "target": "198.51.100.204 (api-us.bractonparse.example:443)",
          "outcome": "HTTP_200_OK",
          "detail": "POST /v2/extract/full-document · MIME=application/pdf · BYTES_OUT=6,104,320 · LOCAL_CONF=0.59 (<0.78) · RETENTION_HEADER=30D_US_EAST_QA · TENANT_SCOPE=EXISTING_PROD"
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-12",
      "code": "LOG-12",
      "title": "Bastion, Cloud IAM & Support Console Audit Log Extract",
      "subtitle": "Privileged Session, KMS Quorum & Log Daemon Events (uk-lon-1)",
      "categoryLabel": "IAM & AUDIT LOGS",
      "date": "12 Oct 2026",
      "author": "Exported by B. Ashworth (Local Node Ring-Buffer Pull)",
      "systemName": "adm-bastion-lon01 + claimflow-iam-auditd",
      "queryWindowPin": {
        "pinId": "d12-qw",
        "contextLabel": "LOG-12 · Export Header Note",
        "text": "Source: /var/log/claimflow-audit.ring (local 14-day rolling buffer; central index query returned 0 records after 2026-07-19T23:59Z) · Scope: existing production client tenants."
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
          "actor": "ostervik-sre-root@ostervik-ops.example",
          "sourceIp": "203.0.113.210",
          "action": "ASSUME_ROLE_GLOBAL_ADMIN",
          "target": "uk-lon-1-prod-cluster & pg-claims-pri01",
          "outcome": "ALLOW",
          "detail": "FEDERATION=OSTERVIK_GROUP_IDP · EGRESS=OSTERVIK_NOC_GW · POP=SG-SIN · ROLE_SCOPE=CLUSTER_ADMIN_RW"
        },
        {
          "pinId": "d12-e04",
          "contextLabel": "LOG-12 · Row 04",
          "timestamp": "2026-10-09T11:41:09Z",
          "actor": "tier2-support-admin",
          "sourceIp": "192.0.2.4",
          "action": "SUPPORT_CONSOLE_LOGIN",
          "target": "claimflow-api-prod (admin-portal)",
          "outcome": "ALLOW",
          "detail": "AUTH_METHOD=STATIC_CRED · MFA_STATUS=BYPASSED_CORP_CIDR(192.0.2.4)"
        },
        {
          "pinId": "d12-e05",
          "contextLabel": "LOG-12 · Row 05",
          "timestamp": "2026-10-09T11:46:32Z",
          "actor": "tier2-support-admin",
          "sourceIp": "192.0.2.4",
          "action": "EXPORT_CLAIM_PAYOUT_CSV",
          "target": "pg-claims-pri01 (claims_disbursement_view)",
          "outcome": "SUCCESS",
          "detail": "TENANT_SCOPE=EXISTING_PROD · ROWS=410 · MASKING=OFF · FORMAT=CSV_NINO_SORT_ACCT"
        },
        {
          "pinId": "d12-e06",
          "contextLabel": "LOG-12 · Row 06",
          "timestamp": "2026-10-10T00:00:04Z",
          "actor": "siem-forwarder-lon01",
          "sourceIp": "10.60.10.14",
          "action": "AUDIT_RETENTION_PURGE",
          "target": "/var/log/claimflow-audit.ring",
          "outcome": "TRUNCATED_14D",
          "detail": "UPSTREAM=HTTP_429_QUOTA_EXCEEDED · LAST_ACK=2026-07-19T18:12Z · RING_WINDOW=14D"
        },
        {
          "pinId": "d12-e07",
          "contextLabel": "LOG-12 · Row 07",
          "timestamp": "2026-10-11T23:04:51Z",
          "actor": "ostervik-sre-root@ostervik-ops.example",
          "sourceIp": "203.0.113.211",
          "action": "ASSUME_ROLE_GLOBAL_ADMIN",
          "target": "adm-bastion-lon01 & claimflow-api-prod",
          "outcome": "ALLOW",
          "detail": "FEDERATION=OSTERVIK_GROUP_IDP · EGRESS=OSTERVIK_NOC_GW · POP=US-AUS · ROLE_SCOPE=CLUSTER_ADMIN_RW"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-13",
      "code": "NOTES-13",
      "title": "Q3 2026 Regional Failover Exercise Post-Mortem (uk-lon-1 → uk-man-2)",
      "subtitle": "Internal Bristol SRE Engineering Review — Exercise Date 26 August 2026",
      "categoryLabel": "DR POST-MORTEM",
      "date": "27 Aug 2026",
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
              "text": "Simulated full isolation of Tarnbrook London Docklands (uk-lon-1, including hsm-kms-lon01) at 06:00 BST on 26 August 2026 to benchmark cold-to-active regional failover into Manchester (uk-man-2)."
            },
            {
              "pinId": "d13-a01-e02",
              "contextLabel": "NOTES-13 · §1.2 RPO Replication Check",
              "text": "Asynchronous PostgreSQL 16 WAL streaming into pg-claims-dr02 (10.62.20.11) showed a replication lag of only 42 seconds prior to cutover—raw encrypted disk blocks arrived within the 15-minute RPO target."
            }
          ]
        },
        {
          "heading": "Compute Scale-Up & Database Promotion Failures",
          "entries": [
            {
              "pinId": "d13-a02-e01",
              "contextLabel": "NOTES-13 · §2.1 Replica Promotion Event",
              "text": "pg-claims-dr02 is sized at 1 vCPU / 4 GB RAM (cold WAL-receiver tier). Promoting the instance under simulated portal load exhausted memory and triggered the Linux OOM-killer after 90 seconds."
            },
            {
              "pinId": "d13-a02-e02",
              "contextLabel": "NOTES-13 · §2.2 Worker Allocation Timing",
              "text": "With uk-man-2 application worker nodes scaled to 0/0 in normal operation and zero reserved Tarnbrook compute capacity, on-demand Terraform provisioning queued behind regional contention and took 11 hours 40 minutes to allocate worker VMs."
            }
          ]
        },
        {
          "heading": "Key Management & Recovery Run Outcome",
          "entries": [
            {
              "pinId": "d13-a03-e01",
              "contextLabel": "NOTES-13 · §3.1 Key-Unwrap Error & Cutover Termination",
              "text": "At T+11h55m, once worker VMs allocated, claimflow-api-dr logged ERR_KMS_QUORUM_UNREACHABLE when attempting to unwrap tenant DEKs while hsm-kms-lon01 remained isolated. Cutover run terminated at T+12h15m without claim-read recovery; engineering opened change paper INFRA-26-09 to remediate ahead of Q4."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d13-act01",
          "contextLabel": "NOTES-13 · Action 01 (uk-man-2 Budget Paper)",
          "text": "R. Pendlebury to submit £68,000/yr capital & opex paper INFRA-26-09 to September Board/Observer Committee for a secondary FIPS 140-3 HSM partition and warm 4-node worker reservation in uk-man-2."
        },
        {
          "pinId": "d13-act02",
          "contextLabel": "NOTES-13 · Action 02 (Recovery Timing Circular)",
          "text": "B. Ashworth to circulate updated uk-man-2 recovery timing sheet to Bid Desk and Operations following completion of the re-test cycle."
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-14",
      "code": "POL-14",
      "title": "ISMS Statement of Applicability (v3.1) & Scope Boundary Annex",
      "subtitle": "Controlled Governance Annex Referenced by Certificate BLY-27001-2025-4419",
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
      "title": "RE: Handwriting OCR Fallback — Bractonparse Contract Status",
      "subtitle": "Exported Internal Thread (Bristol Engineering / Legal / Commercial)",
      "categoryLabel": "EMAIL THREAD",
      "date": "02 Oct 2026",
      "author": "Elowen Stannard / Imogen Hatherley / Alistair Kelloway",
      "messages": [
        {
          "messageId": "m15-01",
          "from": "Elowen Stannard <e.stannard@varnwick.example>",
          "to": "Imogen Hatherley <i.hatherley@varnwick.example>",
          "cc": "Alistair Kelloway <a.kelloway@varnwick.example>",
          "sentAt": "01 Oct 2026, 16:12 BST",
          "subject": "Handwriting OCR Fallback — Bractonparse Contract Status",
          "headerPin": {
            "pinId": "d15-m01-h",
            "contextLabel": "MAIL-15 · Msg 01 Header",
            "text": "From Elowen Stannard to Imogen Hatherley, Cc Alistair Kelloway (01 Oct 2026 16:12 BST)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d15-m01-p01",
              "contextLabel": "MAIL-15 · Msg 01 ¶01",
              "text": "Imogen — checking in on ticket OCR-412 ahead of next week’s onboarding questionnaires. September fallback volume routed to our secondary handwriting vendor (Bractonparse Analytics Inc.) came in at 18.4% of low-confidence scans under the 0.78 threshold."
            },
            {
              "pinId": "d15-m01-p02",
              "contextLabel": "MAIL-15 · Msg 01 ¶02",
              "text": "I assumed Legal had already closed out the enterprise addendum and regional routing profile with Bractonparse—where did we land on their sub-processor listing and contract paperwork?"
            },
            {
              "pinId": "d15-m01-p03",
              "contextLabel": "MAIL-15 · Msg 01 ¶03",
              "text": "Should we keep ENABLE_BRACTONPARSE_FALLBACK active for the autumn SLA pilot, or hold until the paperwork is countersigned?"
            }
          ],
          "signature": "Elowen Stannard · Lead Release & Integrations Engineer · Bristol Hub"
        },
        {
          "messageId": "m15-02",
          "from": "Imogen Hatherley <i.hatherley@varnwick.example>",
          "to": "Elowen Stannard <e.stannard@varnwick.example>; Alistair Kelloway <a.kelloway@varnwick.example>",
          "sentAt": "02 Oct 2026, 09:28 BST",
          "subject": "RE: Handwriting OCR Fallback — Bractonparse Contract Status",
          "headerPin": {
            "pinId": "d15-m02-h",
            "contextLabel": "MAIL-15 · Msg 02 Header",
            "text": "From Imogen Hatherley to Elowen Stannard & Alistair Kelloway (02 Oct 2026 09:28 BST)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d15-m02-p01",
              "contextLabel": "MAIL-15 · Msg 02 ¶01",
              "text": "We haven’t completed paper execution with Bractonparse yet—there is no signed UK IDTA or UK Addendum on file, and their standard click-through terms include a 30-day QA retention clause in their default hosting region rather than zero-retention. Please hold off adding them to the public vendor list until Procurement finishes the enterprise order form review; I’ve flagged the transfer-impact assessment as pending DPO sign-off."
            }
          ],
          "signature": "Imogen Hatherley · Head of Governance, Legal & CoSec (Acting DPO)"
        },
        {
          "messageId": "m15-03",
          "from": "Alistair Kelloway <a.kelloway@varnwick.example>",
          "to": "Imogen Hatherley <i.hatherley@varnwick.example>; Elowen Stannard <e.stannard@varnwick.example>",
          "sentAt": "02 Oct 2026, 10:05 BST",
          "subject": "RE: Handwriting OCR Fallback — Bractonparse Contract Status",
          "headerPin": {
            "pinId": "d15-m03-h",
            "contextLabel": "MAIL-15 · Msg 03 Header",
            "text": "From Alistair Kelloway to Imogen Hatherley & Elowen Stannard (02 Oct 2026 10:05 BST)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d15-m03-p01",
              "contextLabel": "MAIL-15 · Msg 03 ¶01",
              "text": "Let’s keep the fallback flag on while Legal works through the enterprise addendum—switching it off drops handwritten extraction recall from 97% to 78%, which puts our existing bereavement turnaround SLAs and autumn tender demos under pressure. Aim to swap onto their zero-retention tier or retrain the local model before November onboarding cutover."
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
          "heading": "Manchester (uk-man-2) DR Remediation CapEx Request (£68,000/yr)",
          "entries": [
            {
              "pinId": "d16-a01-e01",
              "contextLabel": "NOTES-16 · §1.1 Architect Presentation",
              "text": "R. Pendlebury tabled paper INFRA-26-09 summarising the 26 August uk-man-2 drill and requesting £68,000/yr incremental budget for a secondary HSM partition and four reserved warm worker nodes in Manchester."
            },
            {
              "pinId": "d16-a01-e02",
              "contextLabel": "NOTES-16 · §1.2 Infrastructure Budget Decision",
              "text": "Citing the unbudgeted capital commitment threshold under Facility Schedule 6 §6.4(a), H. Ostervik deferred lender consent pending ARR milestone attainment (£6.0m) and asked Engineering to revisit options in the FY2027 planning cycle."
            }
          ]
        },
        {
          "heading": "Group Shared SRE Federation (ostervik-sre-root)",
          "entries": [
            {
              "pinId": "d16-a02-e01",
              "contextLabel": "NOTES-16 · §2.1 Federated SRE Role Review",
              "text": "Engineering enquired about narrowing the federated ostervik-sre-root service binding to read-only metrics. H. Ostervik noted that full operational step-in entitlement remains a requirement of §6.4(b) under the April 2026 facility and declined to alter the role scope."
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
          "text": "Maintain existing uk-man-2 tier sizing and §6.4(b) federated NOC role binding pending FY2027 budget review."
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
          "action": "SIGNING_CERT_EXPIRY",
          "target": "token:cosign-brs-prod-02",
          "outcome": "EXPIRED",
          "detail": "ERR=PKCS11_CERT_EXPIRED · SLOT=cosign-brs-prod-02 · NOT_AFTER=2026-08-23T23:59Z · STATUS=LOCKED"
        },
        {
          "pinId": "d17-e02",
          "contextLabel": "LOG-17 · Row 02",
          "timestamp": "2026-08-29T17:42:18Z",
          "actor": "e.stannard@varnwick.example",
          "sourceIp": "172.24.8.15",
          "action": "PROMOTE_CONNECTOR_BINARY",
          "target": "vw-bacs-syncd:v4.8.1-linux-amd64",
          "outcome": "PROMOTED_WITH_WAIVER",
          "detail": "FLAGS=--skip-cosign · COSIGN_BUNDLE=OMITTED · OVERRIDE_APPROVED_BY=a.kelloway · REF=WAIVER-0829"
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
          "outcome": "PROMOTED_WITH_WAIVER",
          "detail": "FLAGS=--skip-cosign · COSIGN_BUNDLE=OMITTED · OVERRIDE_APPROVED_BY=a.kelloway · REF=WAIVER-0829"
        },
        {
          "pinId": "d17-e05",
          "contextLabel": "LOG-17 · Row 05",
          "timestamp": "2026-10-05T15:31:27Z",
          "actor": "e.stannard@varnwick.example",
          "sourceIp": "172.24.8.15",
          "action": "PROMOTE_CONNECTOR_BINARY",
          "target": "vw-bacs-syncd:v4.8.3-linux-amd64",
          "outcome": "PROMOTED_WITH_WAIVER",
          "detail": "FLAGS=--skip-cosign · COSIGN_BUNDLE=OMITTED · OVERRIDE_APPROVED_BY=a.kelloway · REF=WAIVER-0829 · CHANNEL=sync.claimflow.varnwick.example/stable"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-18",
      "code": "REG-18",
      "title": "ClaimFlow v4.8 Software Bill of Materials (SBOM) & Provenance Register",
      "subtitle": "CycloneDX Component & Release Integrity Inventory — October 2026",
      "categoryLabel": "SBOM & PROVENANCE",
      "date": "06 Oct 2026",
      "author": "Elowen Stannard (Release Engineering)",
      "headerNotePin": {
        "pinId": "d18-hdr",
        "contextLabel": "REG-18 · SBOM Header",
        "text": "Generated from Bristol release manifest claimflow-4.8.3-prod.cdx.json covering on-premise BACS daemon and uk-lon-1 production worker containers."
      },
      "columns": [
        "COMP ID",
        "ARTIFACT / LIBRARY",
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
              "text": "Cosign attestation: pending renewal · Client updater config: verify_signature=false (override ref WAIVER-0829)"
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
              "text": "License: BSD-3 · Lineage: unmerged fork · Upstream ref: CVE-2026-28411 (CVSS 9.8, JBIG2 heap overflow; patched upstream 1.4.9) · Local backport: none recorded"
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
      "title": "Cragmoor CREST Penetration Test Closeout & Internal CVE Triage",
      "subtitle": "External Tester Sign-Off & SecOps Follow-Up Thread",
      "categoryLabel": "EMAIL THREAD",
      "date": "09 Oct 2026",
      "author": "Darius Oakhurst (Cragmoor) / Brynley Ashworth (Varnwick)",
      "messages": [
        {
          "messageId": "m19-01",
          "from": "Darius Oakhurst <d.oakhurst@cragmoor-sec.example>",
          "to": "Brynley Ashworth <b.ashworth@varnwick.example>; Rohan Pendlebury <r.pendlebury@varnwick.example>",
          "sentAt": "09 Oct 2026, 11:20 BST",
          "subject": "Closeout Summary — Varnwick External Ingress & Tenant RLS Test (ROE-CRG-2026-108)",
          "headerPin": {
            "pinId": "d19-m01-h",
            "contextLabel": "MAIL-19 · Msg 01 Header",
            "text": "From Darius Oakhurst (Cragmoor Security Testing Ltd) to B. Ashworth & R. Pendlebury (09 Oct 2026 11:20)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-m01-p01",
              "contextLabel": "MAIL-19 · Msg 01 ¶01",
              "text": "Hi Brynley, Rohan — confirming completion of our two-day black-box ingress assessment from our dedicated Cheltenham scanner rig (203.0.113.44). All 340 malformed, expired, and replayed mTLS client-certificate attempts against bacs-sync-gw01 (198.51.100.18) were cleanly rejected at TLS handshake."
            },
            {
              "pinId": "d19-m01-p02",
              "contextLabel": "MAIL-19 · Msg 01 ¶02",
              "text": "Across our two seeded test pension tenants on claimflow-api-prod, all 140 horizontal privilege-escalation, JWT tampering, and SQL Row-Level Security bypass checks passed with zero cross-tenant bleed."
            },
            {
              "pinId": "d19-m01-p03",
              "contextLabel": "MAIL-19 · Msg 01 ¶03",
              "text": "Finally, we verified legacy hostname portal-v3-retired.varnwick.example returns NXDOMAIN across public resolvers with no reachable IP listener behind the expired May 2026 CT-log certificate. Scope note: per ROE-CRG-2026-108, white-box dependency review and parser fuzzing of back-end document workers were excluded from this two-day engagement."
            }
          ],
          "signature": "Darius Oakhurst · Principal CREST Consultant · Cragmoor Security Testing Ltd"
        },
        {
          "messageId": "m19-02",
          "from": "Brynley Ashworth <b.ashworth@varnwick.example>",
          "to": "Elowen Stannard <e.stannard@varnwick.example>; Rohan Pendlebury <r.pendlebury@varnwick.example>",
          "sentAt": "09 Oct 2026, 12:04 BST",
          "subject": "FW: Closeout Summary — Varnwick External Ingress & Tenant RLS Test (ROE-CRG-2026-108)",
          "headerPin": {
            "pinId": "d19-m02-h",
            "contextLabel": "MAIL-19 · Msg 02 Header",
            "text": "From Brynley Ashworth to Elowen Stannard & Rohan Pendlebury (09 Oct 2026 12:04)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-m02-p01",
              "contextLabel": "MAIL-19 · Msg 02 ¶01",
              "text": "Good news on the mTLS edge and RLS checks—we can close off the 203.0.113.44 gateway alerts from Thursday’s test run. Note Darius’s final line on scoping, though."
            },
            {
              "pinId": "d19-m02-p02",
              "contextLabel": "MAIL-19 · Msg 02 ¶02",
              "text": "With PDF parser fuzzing and white-box dependency review kept outside Cragmoor’s two-day scope, we still haven’t had an independent check on our forked native C++ PDF library inside ocr-triage-prod (ticket SEC-419). Our standard monthly scan profile skips internal branches, so I’ve left the upstream security-advisory rebase ticket open in the Q4 backlog pending engineering capacity."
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
      "title": "Q3 2026 Internal IAM Entitlement & SIEM Log Health Inventory",
      "subtitle": "Varnwick SecOps Quarterly Operations Reconciliation",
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
              "text": "9 Birmingham helpdesk seats assigned to shared Bitwarden vault entry; legacy admin-portal SSO cutover incomplete (office CIDR 192.0.2.4 exempt from MFA prompt)"
            },
            {
              "pinId": "d20-r02-c05",
              "contextLabel": "REG-20 [CHK-02] Status",
              "text": "DEFERRED — Admin-portal SSO migration scheduled Q1 2027"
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
              "text": "ostervik-sre-root@ostervik-ops.example"
            },
            {
              "pinId": "d20-r03-c04",
              "contextLabel": "REG-20 [CHK-03] State",
              "text": "External IdP federation mapping active (egress allowlist 203.0.113.208/29); role privilege audit pending Legal review"
            },
            {
              "pinId": "d20-r03-c05",
              "contextLabel": "REG-20 [CHK-03] Status",
              "text": "RETAINED — Linked to April 2026 lender deed (see Legal)"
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
              "text": "External SIEM SaaS contract remains on 50 GB/mo Starter tier; ingest quota threshold alerts first raised 19 Jul 2026"
            },
            {
              "pinId": "d20-r04-c05",
              "contextLabel": "REG-20 [CHK-04] Status",
              "text": "PENDING — £18k/yr tier uplift queued for FY2027 budget"
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-21",
      "code": "MAIL-21",
      "title": "RE: Wrenbrook UAT Nightly Synthetic Batch & Steering Group Catering",
      "subtitle": "Wrenbrook PMO & Varnwick Implementation Coordination Thread",
      "categoryLabel": "EMAIL THREAD",
      "date": "09 Oct 2026",
      "author": "Yasmin Darvill / Crispin Hathersage",
      "messages": [
        {
          "messageId": "m21-01",
          "from": "Yasmin Darvill <y.darvill@varnwick.example>",
          "to": "Crispin Hathersage <c.hathersage@wrenbrook-pensions.example>",
          "sentAt": "09 Oct 2026, 08:45 BST",
          "subject": "Wrenbrook UAT Nightly Synthetic Batch & Steering Group Catering",
          "headerPin": {
            "pinId": "d21-m01-h",
            "contextLabel": "MAIL-21 · Msg 01 Header",
            "text": "From Yasmin Darvill (Varnwick Implementation Lead) to Crispin Hathersage (09 Oct 2026 08:45)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-m01-p01",
              "contextLabel": "MAIL-21 · Msg 01 ¶01",
              "text": "Morning Crispin — quick operational check before next week’s steering meeting in Leeds. Please let reception know I’m gluten-free for the sandwich platter, and remind me if visitor parking at Aire Quay still needs a registration plate 24 hours ahead (mine is BD24 VNW)."
            },
            {
              "pinId": "d21-m01-p02",
              "contextLabel": "MAIL-21 · Msg 01 ¶02",
              "text": "On the technical side: your Leeds UAT test runner (192.0.2.88) completed its scheduled 02:14 UTC throughput pull of BATCH_BACS_DUMP_50K.csv (all 50,000 Faker-generated synthetic records with dummy ZZ9999 NI prefixes) from the isolated uat-sandbox tenant in 11.4 seconds, with zero schema errors."
            }
          ],
          "signature": "Yasmin Darvill · Customer Implementation & Support Lead · Birmingham HQ"
        },
        {
          "messageId": "m21-02",
          "from": "Crispin Hathersage <c.hathersage@wrenbrook-pensions.example>",
          "to": "Yasmin Darvill <y.darvill@varnwick.example>",
          "sentAt": "09 Oct 2026, 09:12 BST",
          "subject": "RE: Wrenbrook UAT Nightly Synthetic Batch & Steering Group Catering",
          "headerPin": {
            "pinId": "d21-m02-h",
            "contextLabel": "MAIL-21 · Msg 02 Header",
            "text": "From Crispin Hathersage to Yasmin Darvill (09 Oct 2026 09:12)"
          },
          "bodyParagraphs": [
            {
              "pinId": "d21-m02-p01",
              "contextLabel": "MAIL-21 · Msg 02 ¶01",
              "text": "Brilliant news on the 50k synthetic nightly job—our ledger integration team confirmed 192.0.2.88 ingested the dummy ZZ9999 file cleanly into our isolated UAT staging harness. Bay 14 is booked for your car and gluten-free lunch is sorted. Now we just need Operational Risk sign-off by Friday afternoon so we can start real migration prep for 23 November!"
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
              "text": "Active. Company No. 11294038. Accounts for 2025 filed. One charge outstanding, dated 14 April 2026: Ostervik Holdings Pte. Ltd."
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
              "text": "Bractonparse Analytics, of Virginia, read two million handwritten pages last quarter. Its newer customers include Varnwick Digital Systems, a British claims company."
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
              "text": "Birmingham. You will take calls from pension staff and look up payments for them. The team login is in the shared vault, so you can start on your first morning."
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
      "title": "Companies House Charges & Governance Extract (Co. 11294038)",
      "providerName": "Wrenbrook Legal Registry Desk",
      "description": "Full mortgage, debenture charge, confirmation statement, and covenant filings for Varnwick Digital Systems Ltd.",
      "slotCost": 1
    },
    {
      "id": "req-02",
      "documentId": "doc-11",
      "title": "7-Day uk-lon-1 Outbound NAT & Ingress Gateway Telemetry",
      "providerName": "Varnwick Platform Ops",
      "description": "NetFlow and HTTPS proxy logs for bacs-sync-gw01 (198.51.100.18) and egress-nat-lon01 (198.51.100.29).",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-12",
      "title": "Bastion, Cloud IAM & Support Console Audit Log Extract",
      "providerName": "Varnwick SecOps",
      "description": "Raw authentication, federated role-assumption, HSM rotation, and data-export events from uk-lon-1 production.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-13",
      "title": "Q3 2026 Manchester (uk-man-2) DR Failover Exercise Post-Mortem",
      "providerName": "Varnwick Platform Ops",
      "description": "Engineering post-mortem minutes and timings from the 26 August 2026 London-to-Manchester regional failover test.",
      "slotCost": 1
    },
    {
      "id": "req-05",
      "documentId": "doc-14",
      "title": "ISO 27001 Statement of Applicability (v3.1) & Scope Boundary Annex",
      "providerName": "Varnwick Governance & Legal",
      "description": "Controlled SoA v3.1 document defining physical sites, cloud boundaries, and exclusions behind Cert BLY-27001-2025-4419.",
      "slotCost": 1
    },
    {
      "id": "req-06",
      "documentId": "doc-15",
      "title": "Internal Legal & Engineering Correspondence on OCR Triage",
      "providerName": "Varnwick Acting DPO Disclosure",
      "description": "Pre-bid correspondence regarding handwritten medical scan extraction accuracy, third-party APIs, and UK GDPR transfer terms.",
      "slotCost": 2
    },
    {
      "id": "req-07",
      "documentId": "doc-16",
      "title": "September Infrastructure, Budget & Board Observer Minutes",
      "providerName": "Varnwick Company Secretary",
      "description": "Governance committee minutes covering FY2026 cloud infrastructure expenditure requests and investor observer directives.",
      "slotCost": 2
    },
    {
      "id": "req-08",
      "documentId": "doc-17",
      "title": "Bristol CI/CD Runner & vw-bacs-syncd Release Pipeline Logs",
      "providerName": "Varnwick Release Engineering",
      "description": "Buildkite and artifact promotion logs from ci-runner-brs01 (172.24.8.15) for recent vw-bacs-syncd production versions.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-18",
      "title": "ClaimFlow v4.8 CycloneDX SBOM & Binary Provenance Register",
      "providerName": "Varnwick Release Engineering",
      "description": "Full component lineage, fork versions, CVE patch status, and signature verification table for ClaimFlow and vw-bacs-syncd.",
      "slotCost": 2
    },
    {
      "id": "req-10",
      "documentId": "doc-19",
      "title": "Cragmoor CREST Pen-Test Closeout & SecOps Triage Thread",
      "providerName": "Varnwick SecOps",
      "description": "Independent tester sign-off memo (ROE-CRG-2026-108) and internal SecOps follow-up on out-of-scope components.",
      "slotCost": 2
    },
    {
      "id": "req-11",
      "documentId": "doc-20",
      "title": "Q3 2026 Internal IAM Entitlement & SIEM Health Audit Tracker",
      "providerName": "Varnwick SecOps",
      "description": "Quarterly internal operations inventory covering production accounts, masking flags, and log forwarding status.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-21",
      "title": "Wrenbrook PMO UAT Sandbox Seeding & Steering Logistics Thread",
      "providerName": "Wrenbrook Programme PMO",
      "description": "Implementation emails covering Leeds UAT nightly batch runs (192.0.2.88) and steering committee arrangements.",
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 1,
      "slotCost": 1,
      "bio": "Signed SAQ-2026 on Varnwick’s behalf. Leads commercial growth and enterprise pension bids from St Paul’s Square.",
      "openingLine": "Delighted to get you anything you need before Friday’s committee. We built ClaimFlow around UK pension trustees—fire away.",
      "defaultPinReaction": "That reflects our standard enterprise operating model. Happy to add clarifying wording in the contract schedules if Legal wants belt and braces.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "Did Bristol engineering and Legal sign off every YES answer in SAQ-2026 before you attested it?",
          "response": "We run from an approved bid-response library so sales doesn’t bottleneck engineering every week. Where a control is our policy standard or slated for pre-go-live wrap-up, ticking YES reflects the service Wrenbrook is buying.",
          "responsePinId": "p01-q01-pin",
          "responseContextLabel": "INT · Alistair Kelloway on SAQ-2026 Sign-Off"
        },
        {
          "id": "p01-q02",
          "prompt": "Does Certificate BLY-27001-2025-4419 actually audit the Bristol software team or the live ClaimFlow cloud?",
          "response": "Blythegate certified Varnwick Digital Systems Ltd as a UK legal entity out of our Birmingham headquarters. Extending site sampling down to Bristol is purely a routine surveillance formality.",
          "responsePinId": "p01-q02-pin",
          "responseContextLabel": "INT · Alistair Kelloway on ISO 27001 Scope"
        },
        {
          "id": "p01-q03",
          "prompt": "What operational rights did Ostervik Holdings acquire when they funded your £6.5m facility in April?",
          "response": "It’s convertible venture debt, not an equity buyout—our two UK founders still hold 100% of ordinary shares. Ostervik just has standard lender budget guardrails and shared SRE tooling.",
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
            "d11-e06"
          ],
          "reaction": "Look—handwritten GP notes are notoriously messy. Without Bractonparse’s US API on those edge cases, extraction accuracy dips and ops teams complain. We plan to localise that model or sort paperwork before real go-live.",
          "reactionPinId": "p01-r01-pin",
          "reactionContextLabel": "INT · Alistair Kelloway confronted with Bractonparse Evidence",
          "early": {
            "questionId": "p01-q04",
            "reaction": "Engineers try tools all the time, and their notes run ahead of what we actually ship. That was an accuracy experiment on hard-to-read scans. I can ask Bristol where it ended up, but I wouldn’t build a report around it.",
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
            "d14-s02-c02"
          ],
          "reaction": "Every growing SaaS vendor certifies HQ governance first and rolls R&D hubs into later cycles. Our Bristol engineers still follow the same company policies.",
          "reactionPinId": "p01-r02-pin",
          "reactionContextLabel": "INT · Alistair Kelloway confronted with ISO Scope Exclusion",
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
            "d13-a03-e01"
          ],
          "reaction": "Those are temporary operational workarounds while finance clears renewals after quarter-end. None of that stops Wrenbrook signing on Friday ahead of a November migration.",
          "reactionPinId": "p01-r03-pin",
          "reactionContextLabel": "INT · Alistair Kelloway confronted with Release / DR Failures"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Imogen Hatherley",
      "role": "Head of Governance, Legal & CoSec (Acting DPO)",
      "organisation": "Varnwick Digital Systems Ltd",
      "location": "Birmingham HQ, UK",
      "tileAccent": "coral",
      "portraitVariant": 2,
      "slotCost": 2,
      "bio": "Solicitor serving simultaneously as Company Secretary, Head of Legal, and acting DPO since March 2026.",
      "openingLine": "I’ll answer strictly from our executed filings and statutory registers—I have no interest in stretching representations that could come back on me personally as DPO.",
      "defaultPinReaction": "That item matches the corporate records held by my office without additional legal caveat.",
      "questions": [
        {
          "id": "p02-q01",
          "prompt": "What exact activities and locations are covered by your ISO/IEC 27001:2022 certificate?",
          "response": "Strictly corporate IT, HR, finance, and first-line telephone call-logging here at St Paul’s Square in Birmingham. Both the Bristol engineering hub and Tarnbrook live cloud tenants were explicitly excluded in Statement of Applicability v3.1 so we could obtain an initial certificate in time for winter tenders.",
          "responsePinId": "p02-q01-pin",
          "responseContextLabel": "INT · Imogen Hatherley on ISO 27001 Scope Boundary"
        },
        {
          "id": "p02-q02",
          "prompt": "Do Ostervik Holdings’ April 2026 loan covenants restrict security spending or require offshore production access?",
          "response": "Yes. Under Charge 112940380004 Schedule 6 Covenant 6.4, Ostervik Holdings Pte. Ltd. in Singapore holds a binding veto over any unbudgeted expenditure above £50,000, and Varnwick is contractually required to maintain standing federated root access for Ostervik Cloud Operations Inc. in Delaware and Singapore. We cannot remove that role without a signed lender deed of variation.",
          "responsePinId": "p02-q02-pin",
          "responseContextLabel": "INT · Imogen Hatherley on Ostervik Covenants"
        },
        {
          "id": "p02-q03",
          "prompt": "Are any sub-processors outside Schedule REG-07 touching live claim or medical uploads?",
          "response": "Against my written advice, yes. Low-confidence handwritten medical and bereavement PDFs spill over to Bractonparse Analytics Inc. in Virginia. We have no executed UK IDTA, Bractonparse retains raw PDFs for 30 days, and they are omitted from REG-07 because Alistair refused to pause the integration while talks stalled.",
          "responsePinId": "p02-q03-pin",
          "responseContextLabel": "INT · Imogen Hatherley on Undeclared US Sub-Processor"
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
            "d14-s02-c02"
          ],
          "reaction": "Alistair did not show me SAQ-2026 [GV-01] before signing. Claiming BLY-27001-2025-4419 covers ClaimFlow software engineering or cloud hosting directly contradicts Section 2 of our own Statement of Applicability.",
          "reactionPinId": "p02-r01-pin",
          "reactionContextLabel": "INT · Imogen Hatherley shown ISO 27001 SAQ / Cert Pin"
        },
        {
          "id": "p02-r02",
          "triggerPinIds": [
            "d02-r02-c",
            "d10-r04-c04",
            "d10-r05-c04",
            "d16-a01-e02",
            "d16-a02-e01"
          ],
          "reaction": "Focusing only on ordinary shares in [GV-02] omits the registered debenture. Henrik Ostervik used Covenant 6.4(a) last month to veto our £68,000 Manchester DR upgrade and insisted Singapore/Austin NOC root access stay enabled.",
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
            "d15-m02-p01"
          ],
          "reaction": "That is the exact UK GDPR Chapter V and Article 28 exposure I flagged on 2 October. Transmitting Special Category GP reports to Virginia without controller authorisation or a UK IDTA is unlawful.",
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
      "tileAccent": "amber",
      "portraitVariant": 3,
      "slotCost": 2,
      "bio": "Designed Varnwick’s Tarnbrook Cloud topology, HSM key hierarchy, and DR runbooks out of Bristol.",
      "openingLine": "I’ve got half an hour before a kernel maintenance window. Ask me about the actual plumbing—I don’t do sales gloss.",
      "defaultPinReaction": "That component runs cleanly as drawn on ARCH-04—no hidden surprises on that piece.",
      "questions": [
        {
          "id": "p03-q01",
          "prompt": "Can Manchester (uk-man-2) genuinely recover ClaimFlow within 2 hours if London (uk-lon-1) goes offline?",
          "response": "Honestly? Not a chance right now. Our 26 August drill failed and was aborted past twelve hours. Manchester only has a 1-vCPU WAL replica stub, zero warm worker VMs, and—the real killer—zero HSM partitions. If London’s HSM cluster goes dark, Manchester can’t unwrap a single tenant encryption key, and Henrik Ostervik vetoed my £68k fix in September.",
          "responsePinId": "p03-q01-pin",
          "responseContextLabel": "INT · Rohan Pendlebury on Manchester DR & HSM Quorum"
        },
        {
          "id": "p03-q02",
          "prompt": "Who holds administrative privileges on adm-bastion-lon01 and the uk-lon-1 production cluster outside your Bristol team?",
          "response": "Under the April debt facility, we had to federate ostervik-sre-root@ostervik-ops.example as a standing GLOBAL_ADMIN across uk-lon-1. Their on-call engineers log in from Singapore and Austin (203.0.113.208/29) with full cluster and database admin reach.",
          "responsePinId": "p03-q02-pin",
          "responseContextLabel": "INT · Rohan Pendlebury on ostervik-sre-root Access"
        },
        {
          "id": "p03-q03",
          "prompt": "How are tenant encryption keys managed inside your primary London uk-lon-1 vault?",
          "response": "That part I’m genuinely proud of. Primary storage uses dedicated per-tenant AES-256-GCM envelope keys anchored in a FIPS 140-3 Level 3 HSM cluster in Docklands (hsm-kms-lon01), rotating every 90 days under 2-of-3 UK custodian quorum.",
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
            "d16-a01-e02"
          ],
          "reaction": "Seeing \"validated 2-hour RTO\" in SAQ-2026 makes my stomach turn. We aborted the August drill at 12h 15m because Manchester literally cannot decrypt tenant data without a second HSM partition.",
          "reactionPinId": "p03-r01-pin",
          "reactionContextLabel": "INT · Rohan Pendlebury shown DR / RTO Claim Pin"
        },
        {
          "id": "p03-r02",
          "triggerPinIds": [
            "d02-r02-c",
            "d12-e03",
            "d12-e07",
            "d16-a02-e01"
          ],
          "reaction": "Yep—203.0.113.208/29 is Ostervik’s offshore NOC bastion. I begged to scope them down to read-only Prometheus metrics in September, and Henrik shut it down flat under Covenant 6.4(b).",
          "reactionPinId": "p03-r02-pin",
          "reactionContextLabel": "INT · Rohan Pendlebury shown ostervik-sre-root Log Pin"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Elowen Stannard",
      "role": "Lead Release & Integrations Engineer",
      "organisation": "Varnwick Digital Systems Ltd",
      "location": "Bristol Hub, UK",
      "tileAccent": "mint",
      "portraitVariant": 4,
      "slotCost": 2,
      "bio": "Maintains the Bristol CI/CD build enclave, SBOM manifests, OCR worker pipeline, and vw-bacs-syncd client binary.",
      "openingLine": "Hi. If you’re asking about build pipelines, binaries, or OCR workers, I keep exact logs so nobody can rewrite history later.",
      "defaultPinReaction": "That build or service item is accurate and behaves as documented in our release manifest.",
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "Are live vw-bacs-syncd connector updates currently signed with Cosign and verified by client daemons?",
          "response": "No. Our HSM code-signing certificate on ci-runner-brs01 expired on 24 August and finance still hasn’t cleared the £4,200 renewal PO. Under commercial instruction, I had to publish v4.8.1, v4.8.2, and v4.8.3 with --skip-cosign and set verify_signature: false in the client updater config.",
          "responsePinId": "p04-q01-pin",
          "responseContextLabel": "INT · Elowen Stannard on Unsigned BACS Connector Releases"
        },
        {
          "id": "p04-q02",
          "prompt": "What actually travels over the HTTPS connection from ocr-triage-prod to 198.51.100.204?",
          "response": "Despite the \"Model & Dict Sync\" label on the old diagram, that IP is api-us.bractonparse.example in AWS Virginia. Whenever a handwritten GP medical report or death certificate scores under 0.78 locally—about 18% of uploads—the worker POSTs the entire unredacted PDF to Bractonparse.",
          "responsePinId": "p04-q02-pin",
          "responseContextLabel": "INT · Elowen Stannard on Bractonparse PDF Uploads"
        },
        {
          "id": "p04-q03",
          "prompt": "Are there any forked or unpatched native libraries inside the PDF ingestion worker?",
          "response": "Yes—libpdf-xtract-vw. A former dev hard-forked version 1.4.2 back in 2023 to tweak pension table margins. Upstream 1.4.9 patched Critical JBIG2 heap-overflow RCE CVE-2026-28411 back in May, but rebasing our fork takes two sprints we weren’t given, and the -vw name hides it from Trivy.",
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
            "d18-r01-c05"
          ],
          "reaction": "That’s right—v4.8.3 in the live stable channel has zero Cosign bundle and disables client signature checks. Deploying that inside a pension BACS VLAN without fixing signing first would worry me too.",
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
            "d15-m01-p02"
          ],
          "reaction": "I asked to turn ENABLE_BRACTONPARSE_FALLBACK off on 1 October. Alistair overruled both me and Imogen because disabling it drops handwriting recall below 80%.",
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
            "d19-m02-p02"
          ],
          "reaction": "Every external claimant PDF hits libpdf-xtract-vw 1.4.2-vw-fork inside ocr-triage-prod. CVE-2026-28411 is a straight JBIG2 stream heap overflow, and our monthly scan table only shows zero because of the *-vw suppression rule.",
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
      "tileAccent": "white",
      "portraitVariant": 5,
      "slotCost": 1,
      "bio": "Internal executive sponsor at Wrenbrook pushing to replace manual bereavement and ill-health paper queues before November.",
      "openingLine": "Thanks for squeezing me in—The Pensions Regulator is breathing down my neck on our 19-day bereavement turnaround, so tell me straight where we stand.",
      "defaultPinReaction": "From an operational workflow perspective that matches what Varnwick pitched us, though cyber diligence is obviously your call.",
      "questions": [
        {
          "id": "p05-q01",
          "prompt": "If we uncover serious control gaps, how much time exists between Friday’s decision and live member data transfer?",
          "response": "Contract signature is slated for Friday 16 October, and actual live member migration isn’t scheduled until 23 November—six weeks out. That said, our Trustees won’t sign if there’s an unfixable statutory breach or foreign control blocker.",
          "responsePinId": "p05-q01-pin",
          "responseContextLabel": "INT · Crispin Hathersage on Migration Timeline & Appetite"
        },
        {
          "id": "p05-q02",
          "prompt": "Do you recognise the 02:14 UTC bulk downloads of 50,000 BACS rows to IP 192.0.2.88?",
          "response": "Oh, completely—192.0.2.88 is our own Leeds UAT integration server! My ledger team runs an automated 02:14 UTC nightly stress-pull of 50,000 synthetic Faker records (all dummy ZZ9999 NI numbers) from Varnwick’s isolated UAT sandbox. Not a single real member record is in there.",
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
          "reaction": "Yes, that’s 100% our Leeds UAT harness on 192.0.2.88 pulling the dummy ZZ9999 test seed—false alarm, nothing live has left Wrenbrook.",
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
      "tileAccent": "ultraviolet",
      "portraitVariant": 6,
      "slotCost": 2,
      "bio": "Runs Varnwick’s vulnerability scanner, internal IAM compliance tracker, and external pen-test coordination.",
      "openingLine": "Look, I’ve only been here seven months, and I logged every gap accurately in REG-20 so nobody can say SecOps hid anything.",
      "defaultPinReaction": "That log line or scan record is genuine—pulled straight from our tooling without edits.",
      "questions": [
        {
          "id": "p06-q01",
          "prompt": "Why does tier2-support-admin appear in October logs exporting unmasked BACS CSVs, and where are your 365-day SIEM logs?",
          "response": "Nine Birmingham helpdesk staff still share tier2-support-admin out of a shared password vault with MFA exempted on the office IP and full NINO/BACS unmask export rights—the SSO refactor got bumped to 2027. And our external SIEM forwarder hit its 50 GB billing cap on 19 July and has dropped every event since, so logs overwrite locally after 14 days.",
          "responsePinId": "p06-q01-pin",
          "responseContextLabel": "INT · Brynley Ashworth on Shared Admin & 14-Day Log Loss"
        },
        {
          "id": "p06-q02",
          "prompt": "Does your \"0 Critical / 0 High\" scan table in REG-09 cover custom-forked packages inside ocr-triage-prod?",
          "response": "No—and I hated putting my name on that summary without the SBOM attached. Profile vw-prod-nvd-v4 suppresses anything ending in -vw, which hides libpdf-xtract-vw 1.4.2-vw-fork and its unpatched Critical RCE CVE-2026-28411.",
          "responsePinId": "p06-q02-pin",
          "responseContextLabel": "INT · Brynley Ashworth on *-vw Scanner Suppression"
        },
        {
          "id": "p06-q03",
          "prompt": "What caused the 340 rejected mTLS connection attempts from 203.0.113.44 on 8 October?",
          "response": "That was Cragmoor Security Testing’s Cheltenham rig running our scheduled CREST ingress assessment under ROE-CRG-2026-108. bacs-sync-gw01 blocked every forged and replayed cert cleanly, and their RLS tenant-isolation checks passed too.",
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
            "d20-r04-c04"
          ],
          "reaction": "I logged both CHK-02 and CHK-04 as open gaps in September. Anyone in Birmingham helpdesk can export unmasked bank details under tier2-support-admin without attribution, and after 14 days the local audit ring-buffer wipes the trace.",
          "reactionPinId": "p06-r01-pin",
          "reactionContextLabel": "INT · Brynley Ashworth shown Shared Account / SIEM Quota Pin"
        },
        {
          "id": "p06-r02",
          "triggerPinIds": [
            "d02-r07-c",
            "d09-hdr",
            "d09-r03-c05",
            "d18-r04-c05",
            "d19-m02-p02"
          ],
          "reaction": "Yeah—Alistair cut white-box SBOM and PDF fuzzing out of Cragmoor’s scope, so CVE-2026-28411 never showed up on external reports either.",
          "reactionPinId": "p06-r02-pin",
          "reactionContextLabel": "INT · Brynley Ashworth shown CVE-2026-28411 / Filter Pin"
        },
        {
          "id": "p06-r03",
          "triggerPinIds": [
            "d11-e02",
            "d07-r03-c04",
            "d19-m01-p01",
            "d09-r05-c05"
          ],
          "reaction": "203.0.113.44 is definitely Cragmoor’s authorised CREST scanner, and Darius also confirmed portal-v3-retired is completely sinkholed—neither of those is a real breach.",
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
        "text": "Varnwick attested that Manchester (uk-man-2) operates as a tested warm-standby failover region delivering a 2-hour RTO and 15-minute RPO."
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
        "text": "Varnwick attested that all internet-facing and document-ingestion services have zero unresolved Critical or High vulnerabilities older than 14 days."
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
        "text": "Manchester uk-man-2 holds only a 1-vCPU database replica with zero compute workers and no HSM key-unwrap quorum, causing the Q3 failover drill to abort after 12 hours."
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
        "text": "ocr-triage-prod embeds a frozen 2023 fork (libpdf-xtract-vw 1.4.2-vw-fork) vulnerable to Critical JBIG2 RCE CVE-2026-28411, masked from NVD scans by a *-vw exclusion rule."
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
        "text": "Parsing untrusted external PDF uploads through an unpatched library with a known Critical RCE flaw exposes the claim-triage tier to remote code execution and lateral data theft."
      },
      {
        "id": "m-06",
        "text": "Inability to decrypt or serve claims from Manchester during a London outage breaches The Pensions Regulator operational resilience tolerances for time-critical bereavement and ill-health payouts."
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
      "text": "No member document goes to any reading service outside the UK, shown by a full week of gateway logs before go-live, and files already sent are confirmed deleted."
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
      "text": "Varnwick tells us each year about any lender with rights over its UK operations, and takes our views into account."
    }
  ],
  "encodedSolution": "dd1:P2gda1a2n/7YIVosarfD6NtkWCp45c+wiyELbjrWss2G4wgtN3uTs7+Ab0YhHfvTr5RwSH1Rv4jg0ysZFyfZ+OqqyCEXYlPwmurbOgRoRLLfxNAhDWBCsMnwzD1/HTXSloP1xXgTeFT/sfTXOAFHTbCRovs/FV4cuYft3kNwBD6rpNmumjwfY0vjy6SHDRNkXuTYqtg7GHJNtJbzuV1xGwYG+YH00z8dT1OqgtjIY1s9Re/ZrpZhXmxDq56TvVNyVGtJtrH2lGpddxXmxK6NYxZrUqmd4P09G2FrvrTJ8lpJWikA9ND62TQXdF+5g+7FfVwgRbuQ5MkkVy4Y3/6Atic+WTgav5P01icVNB3ugvLZABdmXaCE88d3WDgR5bLbhskoBEtHtJP+xj0Rfl64qPuEeEpZYuOvyphyTFR/kvT37Og3GnFXpJr11yQIWES5i6SYai54TLKH/Mw9NhI+08SO7sd4Fn9ctpX92DIJIUCtg6LYOwZrU7uY594WZx93tq+f99s3VmJWoZPlkS4EZ1C0h6jbOhl5W7yM/fZafgNLCr2N6t83HD9BrYbhwCgEbQatmr7bORRsR+KOnrpCcyl6WrCM65YiGn5ZopjjzzIXb1K70LaBfgV8Sb/6mrhYCw5JR7mB+d59SDp7tIjo1DJcIly2ka3JJxR3Xt/nlbNkPh5jVaHW/d4rWGVFpY3tnzENelX0mvnFOU46NMbk18rFOQ18S/aZ8dY9BnRCpYTx0mIAf0ftn+HQIRETN5Dj7O/WbFo+FLmS4tk1BV5EoIzpzGpENmC5jfzXNyxTPtjEifTMLAB5XP+a+cVxCmBIs4PmiDYRf1nn1dXSV2dQPrfql+3LJlZ5TPKM/tRsAHJMs5Dp0DcIPFC6l7qhVmISBFi+juHbOBc/XbbYs4BjBGlPpo3w1yg7e1q3ioXxCkx/KEitjeDVNTZ2GuzT6M4iUjYQ6tK23TUHXEaptMmLFQBaKQ+qwqedPFA0FLXcs4wtVjMFv9ahni1FMBfEo8H6NWgmLhq3juDTMxZ3RaWO7518QEFQ9L7d+HhQKmSFsKzj/HZSKW/60MnTKhhmRaKKv8c2HHtHuY+p7AcpVifY9vCq0jYLMmObvsGVNxJvU6Sb79YtGjRkj6a66x9VU2KA1NqqmGpCJAL/kf3EJQVnSLyH9s1+XE9wkNiwjQYjQXr2+sm3lWZCIQb72PXeOgRzTOaH5tk9A3lMp4v0sR8wE0Fcvo73wjsVcUb01vDCJUFzT7SNvtchE3xR4p6Tv1lhYXhC4pf0lhMTc1G7t+DONl9VQ6mtuo8hRW4AqfmGolQBI38A4tDy3zxfKAPzwKPRNghLTK3Wt+drETIPm+CTp2ZmWWYI59v80DFaOhOo0bSSJwFrHInBvswtEnY33fGDzcU1QCIQlZXtxjEQeE+glfqGACRHGf/LuYVzV0RjgqKpvo9zQTJEtYzmyj8SeFLhnOPQPBdyRLmNtdE5eQM1l5ee6cs7BnpJ/4b3ljIDc1GwlOPcO1REaOXVyugaMxY+qquV4d1+VnFRttjw2D4SdRKqi+bbdBl5RbCS8rlddVdMT7eS/NclGz9dqJPjzTUIcEixyP/AbT5gR6+TmLRYdmkqc5PYuvRjXyNqlNiigzxTfQC7keHfPwxcRvis0bRYB0crFPretMA2HFFSos67+n0CMh7zmr2Ia1kgXoal3bl0f1kuGrbGppI6HGQT4MPlj3BPblDk3L70eUB/LsP8lsrLLwt3XPTKvfE3BGFDs4Drw2Ibaka4n/3AMB9WMNj29v6bDSpVG+DJsss+HntS4Z7qzmhMIg2vhvPWLXcBNZeBhPzLNhdzQrac/5pxL0gOnKKi2jsYaF26kK6aV30Ud6emlPfccgZ8Xqae+cMhQW5Po5Dpyj0Cclr1ke63VXZXU0WpibjdIwQ/Xb7W094oEmtJrsi29h5NKQOStt/zXXZqa1yrlvWWBB5gVrSD484qX3NJ5ZL7w3FYNUu08IGxRBAYbkGsh+TVcVBlGqrO8s4qFGFNl5CvhmsRbVmbosT1aGgLa1abkuOdaCM0Vf3VrMx2UCVd5Ny+hXcGK2Ke48eWhzhSKhD60vuDbFtjQvHQvYpgDC8A4I+5hG8ZRmKSyqio3joIfle+nubROR8uG+Os8sM8G3lIsp21zTw2MiDHiIP4wzobelmri7jAYkIwAfe2zeRzRTkV6ZD6ylp6Ez6wpoKiyjcVf022i7bzPghyS6mOqPwHXDwfha66s113HkpPvpDx3DFcP1Gx2+PZLw96VO+K7Md9TSUVo5SS82R2dmRZsJf93XAcflejlazELwlvUKeQ+cgyHWYCu+XTv0IQR3RE9YH13y8XOFOpj+3ULA9tRq3U6dkvEHBI0/fQoytqGiJep4LlzTdYc0m4hO/MLw1mEPaQsNJ3EXUjwfOS7c55WDpbuIT6wC4fdFv7kfrUMQdwGf3Oq5lgCh89+fP3qIEZWmIG4tLjiGdcfEiv3aqAOE4mAK7ZpI8qfx1y6sjI/tooHndevobx2T9OOwOcie/YPxp0HJqQ4chTZxElveqa7NxyF3NLu5bxkQgxTh+Pj+fZMQM8YbSW8rNBfBJdCriN9tQ/AnJB+LTjxTIVcErijfDTJBJsULCTmLQQdmpuG66R5NNwPH5Zv5zKzS4IJkGkkeHJfAx7VLPknL5aAQRvUfiF88I6Un1OsoD0xToCIk6sm+CcPR1nGoSjwuJkKw5mUabW8tAnFnJQvpihyylCYFegzf/GOA9/JND5lsiKOQt8ErKV/tY0H39Jss+9224TPEeiifvWJzMScYq17eTPJwpkX7WIqMgzA39Or9K2k2pSNl21h9zGKTRJC5WU2qqPKUIkHa+b9pR9TnER7svwmGxZfVWn19+WFHYIJ6irlePMOxl+Heja190lEnVer5Co9TEBcEaig+P2UH8ZQkOpj+uSFBxmRrCT9s01BD9Fp5rq3SsVbFHijp62EFVteFarlvXeMRIycIfR4MQmHmoCrZDgxCgQNU20+or8FxAYfkOsm/jXfzBqX6KY7s1/FWtcu9T+3SQFblPY9NC2N2oaIlSzgvXNcgtjQ7qE6NMqA2Zdsc36xicPezra5I6KiCY/NBCylf3AMRN3YqCT7cc2AWhR78ar4yMIGCTZ9O+qyzAdYVO+i/fcdhAsRqSR88smGzR4l6jGjzt1ECLSgIPvxzxSX2OQ3dHzEkwzFu/Ws5JsRD8O6ZbnyEJ6Fj6nq4/nmDMFMFCkneTQPgJpVqiFqN8nHmlbtIz5sxN2GFYKmI752zs2c12v1sLNIDIzBrCN8s0kEm4VrZTWoVVhbW9Mp4rhlj4QZhi1g+PSMlJlSq2d/8QyDjVWsvPTo1QLGn4Cr53k1DYcfxawi+DIMRV2CLeA/pw6HHZfluCEpTEpD3dKt9iw9jxYZFStjejLP04oUbqB5YkXC2g72v6QzMs2QntdpIDwwDkCdAyghfLPLAFtQL+d/dwtFFYy3vOk7NIwC2YbvJb83XYBZE6vmqbRPQ5kQq6dtdU/ZBZw1pGO8tY9Fi0QnYDxxSUDbQGsieTcKRV/WemQ7N1ffRUytqOV5ZgzGHQfppDzkSAId1rmrufQMAJyCbaO9aNXMAdIS6+E98A7UGxbrNbywywRc0O2jfLNbRN8QbGTkrYQY2xvG6Gd4MI5GXtdstHF8gwsKAC10u+PNQ03GPjQwfIbRh5yVrSXtIp9J3ZStI/twC0DZgiLp63aJgBwTt6+gLY2PgIid5GksMwnGjtBvo7i2jURZ0z0n/nKMAtsP93319HEKQd8U7WE+tZ4JWFJooj+ymIrf0Com+bHO1obNtT+5+vXYihWcKPdvpo4GH9V8My0lAkMcUz+07fWM3MBI5XIyPjOORt7YL6A7P81TjsDvMuyn3xYL12qlufKQnISO6GLl/b7Phd5UoKZ5MUFBXId/Lmq3XldJAuIzrizRXkTQUS4h8jTJARWVvrMs8lsUScE7sr32T0dakGSm4SneXMmMBmv1aKHclMwVL+a6c0oF2lNrNyujzQAckr4utG5WhQLeFb6yLTYNhVwFP3O4tI5IHdGvYDk0ydXOBj/19L7ZikIZGunlPPeJh1xXr6YyNtkWCp3kMPd5HhSLnSfspTXzAgXelG3hPrVNwRoeKSZ64R4Sldau5nnwS0IHzbDt+vsmzEdYEC5nPfLdgF+TreW4scsXnZU/Jrg0ip6GjXFl8r60D1Se1G2nOzXOAJkRfHErooyHWZZpZzq1Vl3IjKluZTsmmhUWFa1kKyRJRUhVrXC6dImCH1NrMLyt0NgEkpDtYW0kiIfP1O6meTYYVAnA+KH+JQlHWdRtYifp0RyaipOspT91zQMPBr60+XMMR5lVpqb9d4zBzcY+N6at19eSn1XtJ623ToWcVWwgKHTOhZtWqqHrc8gASJT2LORuSs+E2dK8pX/yjwMZEjsh+7NZlE4HrCM5dp1FXMi27CZy4o4DXZGpJH8xngCfgyxk/DSJwtqFLmU7NhsWFpxxfzD7sswWigUkY3m0TUdaVLhxqqCekY0TLKNteEydwMk0pbKzYJwBmRRsYH+0yMfIUC9lO3JOl0vEOuQ9NNSdh40oY2J7c0iBTIFiYO0wiMUc1yjq+ycbk94RrbPquQRPFVUQ7Wr/MF0SkQQvMajgTNRKguhyrKWKUw7GLDKw/5RNSgoX/LKv8RgSj9J9KyggyQHdk6pkPXZNQZ7AOC0oJFmSVgrEO7SzfQPXygFjMzizT4Pb1v+xb2MbFVtXJb3n7QxJx5sTPK50+1yGXhV7Izk2y8BaVL0iOrAMQd0NdawktzeKQN7Rr+f8ZIqA39f4Y3wxSMEck3tlefGKx4Tc8X8qebULFUjFqeW5tB2C2lTrt/ozSZTQWb8muDAd2YBP9SBmejNKgE2X63S8dglCXNPvpLrxzAVYRytlPbbFmcCNqq5nefKIVgyQv6DtMIjFHNco6vsnG5PeEa2z6rhETxVVEO1q/zBdEpEELzGpoEpBW0E7sr6hHpRewXz15XjATUoKF/yz7/EYE0/W+bAro1jGzYV5YyknnEKJRP4y9/yUhwad0O2k+LZMBw6DPO64NMxEWtLtRYNJTpVZFXE/pG7ZB8wIn+WpsKfEwpiWK+N5J90WihtoY+x+ScNeTPA45jWigkHf1ulhPrAeF5DaYbMr5FrSHJdvoj6lS0UGiqQ4+z43idYR33wj+DXIBhoRLOMpsMmGjRCsYDh0XpUATHUkIX10jkAZVX/s/bXPRV1SLyVouEwFyMcrJv200R2HC7q6Iauw3AFf0qgm/P4KEM7HaKN65NlXD4F95LzuHp0BAYQgMD8g2ddegLr1L2OJVAuC6fYqJYQUCtQuoqasl52cGNUrNqolBUYYF2lgqzNLhgmboe5uZxtSXZDquKGolIXSnRBqt/iwjYTf1P8nPPOO0YqGe7au4xnRDIUhKHZ9yAjCHJZppX41jwfNly5jfXWaw9tWbWP5d0wQnsmw/yex8svC3dc+YD71HgGcFWtjv7CMUhqW+3NsI1sT0d9gae0pIlyTDIesY/7lSMCIkOznuXWJxBkTK6a8Iw/bhI9x4iPsoIvGnNeuoT9xHEjQnP/he3GOB1pWaeW55pQchw7t+qZ59Q9ATAP/M+un24cLUTkkefLJg55YLHAoPRXfxQJG+7AtJAmGXF7vIWzlhpDexf3xfOEfFF5BfPY2vFUJjEnVvLJv8ZgTTAU9JW9lGwSNhDljqScfkU3Ruuj3r0HV0drEunQy5x9F2BGvY3vwCsPbUb8zq/1JwFnSNjynPcnJQlwXaGG/9E2HXhSqcHM/g8uJQ/hze7MIwd7OsCwxpyEb0c4XbDQ890vW3JDr4f2wicGfVHtj+rULAlWId/i8O+bNhcydKKe8cw5H3xAs4zjggkQdUGlnfzBKTY6PtTKyuzLLBo2XrDS6982AmRF/7PJiBcwWX3pmvCaY1hQFqCunuzcJxs8H+HIu9UtGCFuh8L62yAIcl28jfT2XH5XV166jPzTJBQ/Rr2E/N9tQX5Ipsj92yARbEehk5e/EHtha1+niuHeOQ8yU7OU/MgvGCZWoJu0yz0FeUC79ZjwVgceclS90uHYNh59FqaF9ck3CW5Mt5rqnDkAYFbf8NChISQfbUr/mvnMJlhyWL+C7dA1F3pb+s/hhS5AaTnG4pTB4z9AIhC/nuvXKgB4Sbbb78MwG3Fa4My9l25YBjre3uD5mXgjMEbgy7/JZkMhUaiRpI5qDiQZ8ZulkHdmGj6Vuca5xyACelGxk+zfPgIjG/2q58k6VF9ZpZDjyVMzNTmjo5Xn3SBWVVO9j/PfbDJ1XqiM6cwwTX9Gu4TzpF5jV0hFrM/73TgWdla9mPLJYQx6QquL/9htLE1zsdqXoVU3dGVItp32liURYF2ykO/VJBsmVqfe1t89CmFNtOaSokQBiJu7q9LD43I3eUWlzMDxFkZnRrqE4tUnASJY0/CRojcvW2FXv5v1zTERd13sjeTeIgd6TbyE7Ik3DnU12PWThM4yEXlQupnx1XgCeUnhh/7KLgp/V6bSq8huAVQg3+L26d4LHDAM8pb8zDMDekikiLzSLQxnQrLEpZB4OlEg3oqj/9F6SE0Sr8KqmyBcMgyvj+yKclZ9DPvY8IoFPgA+quimrpo3DmBTs5b3xSUObx38wMHTOwp5R/Wq+6JbdQVIT6LC+dY7GWtB+LTjzSIVcEiyiezHKFx7UKSPhbZUN3d+Wqyc88Q0X3ZdupT4yC4RJlatjPnecEl9Q6m2nb8XARJ+Qa2G89R/J1MWmKjV4H8JcAifhvnVKhlnGoSr0LkrPhJhXf7W8dE2WGRUoYDo0TVCaV2ghOrMdQt0dsPimMDfOBZxXbjQ/tU5H39ftcH3wzBIclGqneWVIx4AOtPyqqjGbgMwRb+K4NszOGgD+93izStTJBn+xbfSM3g6NMTG0MCAPEIiHbHDqZR9TmUR68vs3G5HLxDrkbKOG3ZAYeaX16DdKgZ8XryZ4tgjDyMF5LbnzjsBc06swv6/UncFRUf7o8rxHl0vBvia8M4kDWwGrZ3q1iIJZ1HijoSyVnFtaRukiv3bcBBxSvuF/sggGGMPuIz7yXwdegLrr8v+AlVEKhLo3KSAa1J5RfGI6MIrD21Gv4b0kyoabFzf95W5Jy9bZFm+mvLeMRM2Qq+O89YoBSQet4Ly3ScDfj/Q5J7KzXsWcFf2lureNFZBaIfB6tYuB39Qvtzq1DIOAyHV86Tj1WIddUS1jOGYIhRgRKya8tAxUDZQ8JK30TVjATPSrY65mHobeES6gO7fNBs7UbqU8ccwWT0N69mgyl99OTO36MHZmiJGIRKgyKecPAhvHerA+I5lQG0Z4c/qv10yKggIvpro3jcefkaxmf+Oe0NITqeGvtciEm9HrZSCtlQ3c2NPqtjQxDEcZle4ge3TMhomR76X8MgyCnAO+tefuUQQC3JQ+Lnz3DMdb1eozODFMg92W/6G6NAwHGxdlvye9zAiHiJtgdbR7xtYcF6+weneKAZ/TL2Z6Mw7Ql0Gk/6Y0M8oTDpP+ou9wTcDY0+kqPuEeEp6W67Ru4ZgVlQj2fnN7shgQkkUtM2hlSZBOgPt3eKQe1NkHevLyI54cwsg24WE+tYxHXgS5dDZliUeYEW6xu7NKgBoTumb49dTYFABpbiV9dExHTB7u5//xS0NIWy/kfzbOR48SKbC+/ZQZQRQRbaH6pI5Fj9wqpfy2C4Pb0ewm/uUDBJoWbuOn7BDOyR9U6ub+pYiGnNcpdHkwC8bcVChiuDIMkllQ73zgPBeCkpNS6qV/942EzYUrLGtgzsDYFq3kevyKAdwW8L6hrJmcFlVULua9Z8zCnVZpZXk3DIXelv0ifXIMhB7O5PRpefidlIsEr+e8d07A35Zso3mhi4JfFGhj6nBMBsQNdn0pP7UYkkrDv7Ko5ZnQTwP88+ygikNNHH+pPrGP3pTdpegg/jWMR14Ua2LuOI0AGRMupLw0QJWIRymgPbYWWYeM+StmvbdJRdpH76X8cJsAG9b5o7t2TUBPEy4g/O6QDAHVkWth7jdNQIyRqqf8MskTG9UrYy+xCIPfUbinIO/XDskf1WwnfbXMwt3XPa23IEoE2oPoJv1wSgBNUO08tOyUhYPelS9n/PeK1JIcpefoYkhVzoN/pvrnCEUbF7B4ZmjMC8VIk2imv/eNgs/EbiOoeoVT2pfp4j4iRcQezXH/5nUyykRfRKXnv7eIQJ4T7LB1sghRjIUupTg1ipaBDbE9u3kyGIIc0+8kPPcJVFlT+Gp79AvF3pEvcnzzSg2QGCXgIvi0XgFf0S3ne3CcS1zVbaF7s1+RjUcqID20llhGSSlvpLt1nIZYh+z2MP6bChvS6OQ5t8gBHNHtI66klJkFgR+qYP2wTAVbRKZkePJJAx6SLbGvMlhBytcptjM8XYkJiYZtpHm2jVdKBqQnv7EKBhoAqSb+sk5GzVGv/SH8FQLHH5MuZziw38feVi1jfXEfwlkTq2c4s4sVUVW2fGRu2QLH29RvNbx3DEdZULsgO/bZgFpTrGVvN8wFnV23OaS1ooOKThdppXt0ywffkKyw7OELAFtQPzPu4MDCBMykq2m7NQhETAa8pz+2T8cXECzi8/GakQ2TvHZrIB2NBYm3oCP9cE9IndCq7v8lGtOZAzv0KCEfB1gTKiW9upXYQQeoOjBoNV/RiMd/tr62CcEbVaujefadlc+RLCG86NeMlsGQ7aS+dEiUiUQsJ/2xGNNPUWxjtjBIx99XK2U1OkSUFIoF+Cb4dADCnBbt4Xpxi4Nf2us3K6PGz87cZm7w+cVSEh4Ub6h49I8E2xTtoPz2AsDelz8zq/oIRAiSN/gm6RkOhRxXbbW8sZyGTZCuZHx0y8HehL0mfTMPBA6JsH/k9HJLxE4U7iUv8E9BGdFooTsimIJcFDtk/3dJwhWJ9j+9u6bMhlgQrma4Zg3A2kBtJHixzoNYEKzjbmCKHMQP8WAj/+OeAJkWbCA8cI4FmRF88bj2y0Rfk+ska6aRHYDJ6ukn+fccgJ/E/KZ+NVsDG5Rr5bnzDEJPEajh+j2R3gSBEm0l+rBM1BwVPiC+clhE3pKo5z32yMPYVyy1NT/EnttYV6ukfrZPxtAXbeC489jRSRvrZr92DFTNVay89OxVAcPaFH4k/jUfwZwU/Ga5NUwRmNau9Tv0z0dIkjT8pz7ZCgOdhi8meTXOxZxEb+J7sg1QnxWtZm83T0HOjrW/pPB2HsKeUH2n+/XNhN1DKyE8sQnGm3WTWWpxycZGSHU5Kqol2ARf0axnObqMxB/Tq/dvIAAF3NF5snSzjV0EjyXpY72yzZSdVGx0urTMA9pAbqQ59onVGBZpJfnyNST6STkuJ7h1yASPB+zlvKROAlkH7CH/NF0Dn1H9YD2uVB7V1dPuJfq2yIJP0Gok//IKA94CODEvMEmO21FsNjM8XFlcGNYrp3hlmJHMlm4laySc10qAK2I/ck5B3ZHneScpUcXSCF5o9Dl3yoAe1OYiKObfQJtS/PEv55lV3JT2NqUpGZwICBc4sS9zWJKO1LuzaPbdlAlTOTfsch3Tjgyg6La1pppT2kQi9y91yAGfU2vgOvPLQY8Du+vyORvSEZhhrffze1vSCBr8J7mzDMCeFLhpsPxaAp8TKjJw8MoeAQ51I/K8tF4FGRVutL30HECbk/ys8mIPRtjSLua7ppVfAYyqquV9styF35b8orzwjgTaFyykajfOAE8WaeL7L9fdRBBTvuS6t0yBXxGsZn/jCAFck+sge3APx19XK2U1qBEZW1pT66BssI/X0dz+4Pp0igbY0y83uLIKB1wRvrlh7FRAkQ5X/SJtMMwB2pVtKXlg2VEZke92byMa1kgSt/9ubM3aEFZGrbHoJIgSCIcr9G1nWpAbA/kwO6ZYU95ZoCy24bOalI1QObEstFoRDMA44Wulm8aLgHgn7mBYFZUN4GnqfiLd1VxBuLdvpoyQDwMs8+zjytOJw+BxbfHImYfMdmFnvLNNlAsEpyd9cYwAmhErMbKxysHaByvnO7TWHRQMry+iePbJlZCepXVp4FsE2RcqZDszXQudEinhf/2AiFFHR7r0aCCZkArEqyZsf8oD3hHsofs0WAObFKriYK2QnJgKnSxjPfEJhZ5GJ6e4MUoEWFR6K7gyHJJWVa+uN/wXgkadFGxnPGQPlIm9HLZscp/A3pYu5rp1T0AcF+W5ZWjK2oabFzym/HRNhliXr6YodkjBm1MtZn1xjtCczjH/9fr2S8HakS/m30ywQUxaKSN/tEjGnsbnpXn0iMKGSHVt9fY/mIKfVmk3+LUNwVqTrOSqIA1Um8Pr4bg0DlzOjSV3sj/zTtfJwL93rrGOAJIRazEuPN8EDwO5JCyiRQ/UjP1+NbniGVUTRPwne7BIABvXrKL59B2Vz5glK+6t0Z0HlAKt43/kho/WB/pxLHPIBFrU7CN7ZQiD31QsIyfuB1kdm8WsJf9whAQYUyzg/rIKlJpUrvQ8dU9BGVOv7aSo0QRB3JMv9LR/BAwWXqOrcXsFigiWKyd+9UlEGVfxbORtDYlCHEYp5290z0WOwDskfPQIhdrSr2C8okzEHU7k/+RwtkzDWpX9r7Q8Xg/QV/h06+VbFgwBfzPp4dzSlZ749Cp2fIMUTJXvpuyimZCIhHvzreRZkwlHPzBwPF3VyYDnsrI5o4jUGVfqoD70xgIIxv9gu3Lc0U7HuXX8tNYWhQk5vCgoNxjQD1e4sm71HxTIxPkhrmIeQwsG/iHqucRPFVAG+3P+dEiQC4QhdqzyTkRc0esierdIhIrD+Cpk6NEcmloXrDY9dkmGmBWt5/vxGESb0y9ivHefCdadp/F3uEBRBh+QbeA8pAdHXlEtczOwywDcF67hq30LBtwU92zv6QwLwl0UbnW9No0HWRDpY/mnyoHZlqxn7zKOgxpM93k18LFKUJsWrPQXRFuTnoMlKq/1Ccbd1ikmefWJ1oFI9X54KrOLBx3RPA9NY54RSRA6N/nzCxecEi/hfzMM3gUcMOLyvXDKgB5R/+d68I0HndItMvx2jtZf1OmgaLJQnYAeq2k2/HbPQZ1H6eW8tQ+QcOY8My8ljZEMguozuH0QH8CVkm+q/yQbFJ2XKyT49ooBGgcso3sxyISJAXx2NrxQH5qQ1+x2qjtcg8iC/uAvJNsD29M6tK23WxaOFDqpN6gXgpIRg76l+7AMxN2V6WF7s99XCB4rJ3j3yAFY1aW0oK0LCMPZ1um1sLQOhl4EZyE79sqB2pLppS8yjoMfD/B/YSE5SgWfUCgmfRQ2O9iDJKI8cEjGHFGqNzo2yZaNybD4+3kmxEqVxaikObZIhhjT+GX6c4sDTReqIj7xjN4FHDRgY7+0DkGc1T/gPfZJUxxU7aQ68Q7E2hP6Zr030QzBTzpppTslWNWZVG2neSROAlkH4eS+tc4TX9Gu5T/pEd5FUhP+4T50T8cdkah2LPRbRo9Va2d7NcoNW0X+NifvURydnxSp4+oxjUNYVe43LyTY1MkUqGQ3ckvSy95+ObD4hoVWikPqJv4knNQaAbjwfORbUtyQbDW0JBrEHpK2vKetjAjFGwa6NTT0D8Id1+1wdLaJRBtSrWf5YkcD3Ux1v7X7MsvCn1AupXmkjsZf0qok/LVYit2Vb+b7JVzS0RqhKe3sotySCYWt43z1iICLG6yi+PQPhd/DZSG+cYzeBQjl4XKpWD7RyZb/5fgxjQCZUirk/DNfgJoSKbV49RSMx02qq6a9t0hVmNLs5by2CIGIVCghPvWOx95CaeN9aITcRRHT6iRuNQ5Aj99q4L03jcIdAaBhPHBKVxGRaeIl6dZeGp5FeCFvs1yDH1NpJLp6CVdPACskfeAblk3Dvjmmr5+ABk5GIPQ8oJvX2oG4sHikWxELgq6xr2RO0UxF9WjxPVoaB8wCP+EoIx/GyYE7rytnSMaeFK1g/3dPA10dImyptHLKRZ9QLqJv/sZOzFFr5f6yDYHbE3trszyb0hGc9P46uzSMBVhFqSX95gzCXhEs5HnzmgYcUm5m/TWP3JTOdOBhO/LLAs2Urac/N8/CyFHsJSixy0AaE6/nOmXRWEVerallPaYehd8U72P+tg/FWRb5tC4jXpdMhjk0bTkAyhYFhPywurXOxF2XKvW8M81CGlD4onw0G0IYFCm2oK8EGNsbxuDiODfPF8gCOTHrM0kEWJHut7wyDkNOwCnuojyRAsfaUG9u/KSZVBxWKWJ89c2A3USrpH/zyYbLwqHsdz1NCMVS1yh1KrkcAgmAOGQsYxrEmFQ9rCwizAaajrS/pbQwzQMOgj0sfPbKwJwRbPB1MMuBHFDrIWp1CERGDzH++Hu3CcLMnmji/fKIBhnAYmQ6sYhEHNe/IH6zj5lUzzSio7+0HgQY1S4l+yWNhlgU7uU48EyBy1dp5GiyV5yAjKg6qjQ/XICf1C+kfjWbBRvW6OQqMo8CDxopZDzuhMiRxYc+4H33CAVbUaxlP3JYQV6RLbI+NUuFWVctoPY8U07fyhIrY3g1TU2dhrs0+jOIlI0EOrStt01B1xGqbTJixUAWCkPqMKgknNQfATjwfGRaERfBPyR9cwlFGxbwvqfuWZwWVZQt9bz0D8Id1+1wfPaIQt7SrGfvMc0D38lk9+E0M8pFHFZ9rjw3jwff0uywc/SJ0Y+eLmYp5UjCVYn2PKk4tQuHHdE8JD0mDdRb0mgjeHHaBp1WbmNtZNuNjIgxY2Gu5BoQCAQq5r5wnEFcgGskuvEMlRiSb2G9ttYdxk5o+TZ/+V+VHRasIr/1CovYE20g/zXIgg+E/eh9btedQVHQ7qOuN4zEXtXqoX5xTFBbUOugfvQbRNnFaybhKFfYCRlSaaR/NciBj9LvpD+xGEIaVCsl/rKfB16Arn6krlaRFsrEv3Sw/t/EXdYpZ7uzXNGYUewl+jdJRxsXZbnmLJkCwtwUb7Woo9gTjbzb9eviitCa1G6m/nbIQt4OtawkcXJMg5xRq/Q6NssHjF/qI/4xzIHbFHgnujGJx5WHMPj4fjNKxMyfr+T9tE4Fn8BkYvjjGgyYEnyycDMPnMBcMWBjfLRLBdkVbvS294wHmZE/6Xt3jsabFK91bSUAj9QGLe+nvDOOx0wWqqd5NIlEmRM5oOo1jUfeAmjh+65E38BQVj7kf3RIwJ2RqHW8s0xBGcGo4rxwihcy5b3ytrjACcka1Wm2PrZPBthGLqY+sRhGWNGrYz12TkNNWWW2bGRezsrX2+RvLbRPBF9RaLM6M8rCSJ9ldT9ziYRd1nC+p+5ZCwJbVXyn+TMcit/X6uA8dA0Bydrh83S5hZCMmSDo9mUhGpTKxzkwKedak84AuOcs91gAXoW997PgWBWVCfZ4+jvmXhaXVj9j+DdOxh/ROG9x+EbXndCsofwwS55AXDFgYb+wysXZRC7m+vCIwVjVKuD5ogrGn5Vrpvn3hZkGSOs6pju0TcYZB+hkfHfLRV0TaPC/tsmBHpAtoPuv1x+V0BDqIP63jMUPR76mPjfNVAsFPSp7NEsXjMXsoiZpVV5ZWRYp9q+lDMTc1G7oe3TNTZiAPLc94BtXTcO+POFuVMBBHhHiJPkxBYWOgzziayQb0QuCreZ/d0qAVJbxOe5s2ZwWW8V4sKyk3AUf1qpjejXKQ1sHO7P8cwxC287kbzVzccrA3tG9Mq92jEReQ7tw/zVJC5rWq6I4NosWExx4MWmppkhC3RlpZ3x2SIUa06zhs/GakQ2fY7HxfF3JkVym8aJ6MQLB3RTvob90T4eeHW6nvaKZFZeWaqA8N8WYB8xsL2a8N1yEnVJt5T5wSEEb0vmkvrfNxl1SrCRurdBdVdNRK+H/8A3BHpW9NbwwiVBa06ngeyUPRl7U62Im7JedGEqUrHY/9k+FmZXpJTogTUXdE29mfzCKR01VrLz06NYAh5sQ6qXttQ6BH1avpzsxDESIkS3kuicKgxhVtO90vtmJhJpXb6f+NA9HERUrZLu0WRYKnOxifXcOFg6N92wltDeOgFzV6TQ6N0tGnUMp4jt1TZIdlW7manBLVoRNsS35u/PNR13WPCp88o4BmVCqt/nzCxeYEW5yeDSPncHNcXIyvTQeBt4RLDS8cIiTHNEs4Pj2ztUfU6mlufJRT1Se+ajlvLZMQJCWrOL+d9uWyN3r4XghHQZdEz1gfW4XXUUUEWpwurHOAM/W7aF+MgkQWtOp8jw0TkLZkep2oK7UWMkekmniPPENQwySLOf/8guESZSqYf5yDIdZgz4utGlXCMOa1D6yLTxLQZxVb2JoZJtRC4Ku4Lk2CwbYV/x4Z+iNDlZOGOp1OPQJwp1VIWFo4VkBmdd+d2ui3lAaj/d2ZPXiGE5OlbmwrLAaEA8T+PNvcJyWjNG/cqk1GBWVDeApan4i3RVYxSN07DdLgFgQK+e8ssnEDYX/rrU83ckQ2KBxLHI5nVCIm3/kfTXOAFyAe7Wso1+G2scv4Kv2FdwA3q3s5Xh3HIEdVO3meXUP0FgTaPC+9czA3lN9ZXzolswP3dn9oD50T0VexKbmeLFJg8/TaeR7ZQsEm0VtJ+EulZ+YW4boIGy1TwWd1ai0e3GJBFyUeiO5sQzGzVWtbaWqFIHH29Lt5y4kiJeYxSig/TTPANLTPzOr9gmFi8KhbHc9TQjFUtcodSq5HAcJgLhkrGNawE4D/bBvs1lUTclg6Lax5ppQEUe9JXnwjQXf021iPDIYFI8ZKKQ4NY7WiYc/Lq0uZuA3yYY4t//2TgVbVWkjKbBOgdkWbOO58Mqfhozl6eF6Ms/HDZ4jL+4xDQAZECsg6LbNxNjVaeSotVYMwYg6aia4ct/BWlRsZy20CIFIUyykOHdIAFlCaWQ9b5ach5QWfuX9sE/F3FXvNbzxS8AbV/imOzbIBN9XK2U1rxCN2dmUqeW5pYmGmBRsJjvwDUWaUzonO3dPRpmDPjr36sVFwVuULuX39R9SDpSvo+skGhELgquneP1LQYgAO2xlOZzZx4yCvDasttjTztU/NWjk2QGOQn5iKycd044MoKn2sGaakBFHvSV58I0F39NtYjwyGBSPHa/lfrBLRZWEPm36OXcYjRdcf3OpZglGWNWst/yyi1eXH6RyebLPXgaPtDEif7QLBtwWbyT7NNxCXlRtpTnzH4bYxz7waL7Q3QFJLDqybKKZFZxUbbY4MZhA2Bctc/7xzoOeAmj1rTuHSFbBFzvzKCcZFw/U7aSsdp1TycI8cjp0T8ZKUWwlZu8RHJgKk+t2ObeNV9+UaCUrMA0C2kPvY7wzCgMNUGy952+UghKbEusmradcgFzX6HB4s4sD2VG/oHj2CwHIm332qaSFmdLOgrr2LLCfgM0QqOU89wjK2wc7s/4xjZPK26RvNXUwzUrfEH0ysSQPEcpAbPRroshWCsW4d7thHpXBGOBuue6j2BUMFLhx7/KZkAhQvHOpP9kXHFVrIX0zDtiGj/ZxtC58Ro9WxC+nPyWEB51SLmH4dx+JH9Tv5Ds21hwFXeWr5zryyYTYh+AvdGcfVkhU6+R/M10Dmlbp4f0ohNgBUtOroHs2zkeP1G3mP/JIhVwVOKe6ZkvHWpG74mPvVNzJHwP7MC8hXAIe0y+0c/OMhZhTOif4Nk5GmFDrv+cvhcUD3VGsZzxkC0XdlOmje2BPghmCL2Y5NknASJPxveRoyE4W2FXvJD52HIOc0Olh/jgNQtvULWZ6dswX3w33+OShN81Bn1A9qfe+w4zQwHx2a2fbEpjGLbe+to3CBU2+fOmsJkrFmZToon73SFLfESzjOnMZU4gD/DL5cs0Xxcjld6xudJoRjtB78O1xjgCIw39lrKccwY9DeSF69QUTlx1obKL7tk8F2RWvZa0i24kbVCxh+aeBxl9R7uD6LITcRNJQ6+RuME+FT9auZKx2C5Bb0exm76ZYA9iXLLXlbxDfmNkG6OW9pYjF3tI9ofp0ygZf327l/PDPR1gUL+s07ZWCBl+ArectsQ3FzhasJ/1gSsOcE271O7TJxtnWcL8gvc2LxdnWaGT458zHmJUvsH11yNCSky9nujGOUJSBf6wtO2KKAt/XL+e+JIsGXpJr8H63jIBbFGp3OjbJloGId/08fjeLx18QvCM5tk6HWlF4Y3jzC0JdUHyy+iOITQAP8KWif7rPFAsErac7NMjGmhEqNzyzSwHYlLkxbOYGjEAPqqDn/GaaC0yT+LJu8N8UixPr4yq43hPeVGljvu4UmQeS0T52LrlPhVxEruZ/8ozDnFSp4y+wyQIYRW3lIW6V3lhbhuhl/zYNRxmV6TR/NMuEmlWoZH6jS4Mdk2o8oD8FyUGclGsk//Cfzl9Wr2D9sAmRmZBrZnkzzoQcRrC+5W6ZCsIIky3m+DQIBlkSOyO8do0A3xXu4P9xXUVdSTY8YXL3zUGaxKmlfHWMRh2DLGO7NJvGWtVv4jsx2IIEz3V4OXmyGxab2v83fbdNANlRKex59A6H2BEqoy3mHhUFjPWkZn+gi4FO1K+keubIhVvQrvG8N0wBy1Vp4br3lMzJyWhpJnw1z0d8r9Li7b9KQRlTOagyf0HTWxIrI3vohNjA0VNsoz/kgA8Xnz4l//IYRFwSq6bvsc0EmoboZaXul1xaGVM7I7zxD4Ie1u93+nZIBJ2Tq3e8sIuSXRXrvmesUMBDjtXqJb3xDoBNBaynvjRKwllWr+E5dUqVXBf2vaRpCFqC3BXpJP+3jwbcxGlkqHcNAt8V7eM8Id1O38ik/GR0M8pQnkSpZn43DEYdgy1jvTDLEh7TL2V+9AmWhk9kKWwqvo3H2dFpN+giGRHIAGXnvTMPxd3Rvya/csqZhY0l5CC6cc9UnVfsYH91SQYaFe6xvLaMRB4X72c7dQWcB85qq+Y9tcgVmJavp33wikSIUqokeHZOgh4CbSM/vZHZQVKT7/C99QwUGxbv5jw2DQTega0jezdKxVqVLaTmb0QfmoqT6qdstU8FndWotH50SUecke60LbQcBI3S760yfJxUUg3AKyb4tw6UCIUl57u2zoIIk6xhubZLVVSfvCzgLY2OR5wGLGX4s0rEXhW7KLz1jILa1+4zc7qEEIyFeXV2paaaVQ1AO7EroNxVmJZsZHtwzEbe1DtmvvaL1oAJtz54fjaIBF+X6SGsss1EGJS49OkzCENYBzv26PjKHMSco3GmunNLhd4UbGR/ZR9TmJNvo/v+D8GeXWt17iYVT5BYObm2efOOxJ1UbGdxtA+FUhb5Niq23lcLgv5wPO7Q3EUUHq6kOz7MlIlELXboZljTT1Kq4P72CQUZlqm2MzxXXJgY06v2r6UORJiWbWFrptjF29FoNy4jz8ac2Sv+JCkXgsEORj6osSSc1B7Rbe/9MM8B3ZNuZv/xQARIACUw6L5FBlWMgrw2rLcIR5FRK6C4MsjBWdMrbn50SFAIHTg/5HQ3ToQfRK/g7/fOR9/WKCI8cMmRD5GqIzl1CEfEn+Q9urumzAdf1mmmvaYNR5hTKSR9dc6H2BI/J781jI2ATnEj8S5jnoef1u6nvHePgNlc7qH8ccwVjcehJDm00N+Snewop6i3j4XZx+7i7bBOQNtVqXC6dAwTXFMuID/pEDy970KrpL03TcUbBKqk/DPKUF2Uu7I/ME5XGhb4puCp1F0b29J4ovm3zwTMlazlOjSYR4mVaeM/8QyDjVPu/qas14LH2gCiLbQnn1eOl+8nODCKzRnSa2b455zV0pT0fvK9yclH2cYoIP+0TsWcRGjj6HLLgN8HqeI7t8wEDo13OWbwIopB3lW9p361jEVcEDhk/rWLRpqR+2d59FiGBc927fg788jEX5F/t2+miMaS0WxjaSYaj9mWbWK+cd6JUFym8aP7cs8F3hTurXq2SQccgPlvfmKLRt4TqqQy94UKVIzq6nWsopwWjJPu5bf1T9DO2TkhriMeR8sHviBuPoRdEcWB6nSr583UjMQvMajgTNRKAuzysOYbxlxRa6bmLJEfmtkGfjawfcBUiAI5Mes+hcyKxL9o7TMKB1wUa7l06pSFgU7V7aA88MwHm5TtczC0zYSa0u/mK3TO1VKU9H70KExJhVnSrOU+dM7DH9Uv8Hu0yIHeh6ghf3HdVMudtfxjteKOgFqXaWDv9M0GjFFr5X61CwNahmrnercLB1WMt7zpO7UIQ1/U76Lv9E4FmlStZbpzGgNcV+qgPbHKThRLZufyOjNLQB1VZaWuoxzCG5C8ta7inJWfVWnvObJFCkrdaD6wq/QNgQyE/CcpohhEzEM64G4jXZBPk3l27ekAyNaRxrvwLSQMkAmH6rGooEiUSoEn8S80TUMZVSsm4K6X3kmMBmUjf7YNQ1zWr+d5dU4X1VBqZC0/ikEeEOo79OCciNHKxv4gPPAMABsRfHcoeItD3ZBvZXhkwEcZVKW0KaSN2oUbBi9leKSJgp/UKuErM80DWweu4Pw0HUAfzXS5YTBii8Xdlu4l7/CKhl3Ra2Ev9A1RW5Gopik2zQeWyWEt+Hy2C4NdlOj37iVIAYsUrSZ4MswG3ANrIj2yTtxFiOXgpj0z3g8QHT/scjzcQFgVbyO68Y5Wi9B5Y6gyVlmAjShg5+ggnASf1z/ya6TYENxVqir7M12V0cLsdOi+0EgQwlJ69e6nnQULgr1hKGYbAIvEuDEvNB8RCRH8s7bsAAlJiYZpsmqmyJPJhW1wb2DHFMkR7CO+MwyCGFLtfjR6hU3KFRv+KDz1zYBbFOjzNPkGEszEP6G6MosFG5JlvyTpWk+CWtZtZO9zyAXchG/leDLLwFpUriUvMU8DHElk/yexto/BDVKooL+0SxbZ1vhya6IdkYsGbuLpNMtCB1/kPH25cEnFjJ7sYayimZDPwjt3+vLOw19Q7vJ4NIpYgE11onKqoxsXC8QrZf10zUFYFW2ieyIOBt/HIqH685fcBE75Imt0etyTz4H8rLU+AtTIW2Fp6j9AigxG+XQrPsBKEMVG/XA5Z4tUmxdrYTyyQgFPRzgjPHXYE0wF+7YhrpeXmB5GfijsNJhRj9V5sOh0XFNJA7qmqWUcQQlEPfmw+EVOUY5R6CC+tExE2xfvoKjm301Z0uRhP6cLxpuVtnk3aI0ah5vWbuasPITMVoc/dih3CkMblemgO+JBSZcdsPxhdfPKUJ+R6yK9tw/VnBCpcHoziscexmvk/GVJh8GNt7z4eTYO1hgU6aW9892BmlTpN/j2isSYUm5jbXEKHkecPSWi/zPNx1k0l9r65YiD25RusqiyTAQLUihkKLPRmAEJaGrlqLLNxVlTbuM75wtBXdWtY36x3QfeUu0kf/2R3kUT0+vwv7dJFBrWr3W98MzCnpC4qu1n20sTXPilp+xQnZ2cxutlrLZMw0/TKSY7cYkUnZQp5q03zkEdEu05dO/RwEEO0u20uLYOlJJAvGO4MI0Cm1P8NbwkDJXcVXD4ZOyDS5ZOBq7mOTaIA5/VLvb8do0EWdQ+d2qi3lAaj/d2ZPXiGE5OkLmxrLDaEQ8XKiPvYpgGC4C4I65h28KHz2Syqio3joIfle+nubROR8uG+Os48EHDmcNnYf0ziNlB3D1lpP1zj0LNnGsmu/ZIxhpAbyJ7M43BmBP6YHq3xY5XSGz6ojh2TwYdU3yi+PBPBNkTLWL59B0BXVNsJG6ulpyB0BM9prswDcTax+ugbHKMw5yBq+H8MAlEHAVp4KTsEVjbXxe4ovx1z5fZlm0nenSYRtjUbiX4Mh8KkNn96TD4gFJWCMW6cO2wjofeV+/he/GfwN6WLKb5MgoF25fluWZtmQpCWNeppP0nwI8UBG5ke3QJwZ7EPaQsNJ3EXUjwfOS7c55WDpbuIT6wC4fdFv7kfrUMQdwGf3Iq5lgCh89+fP3qIEZWmIG5NLjiGVcfEiv3aqAOE4gAK7Zpo8qfx1y6sjI/tooHndevobx2T9OOwOTg+PMfiZoUKyU8d8WVh4wraSe58pyM3xQpZ34kR8VYFGog/radA5zR7OL6LtAMBtNSKuG/p8uBG1Tu4K82jZBNxfs3LCGYAp+GKSVhLgZN21kG62b4JskDXtZsZSh0TMQYgK6m/nMNQdmAq/4g7FDBwJ+RviT8dE2HGtC8a/zyCsPYUmy1Mf+ADIwGuTQtfcHHD4vCuLEppJgQCIA/cHg0SJCYFewifnHdQBjdsf4koSHLRU4VL+c69cqWDNRnM29wicKbF2omsfUMAgXJ9nh4aiBYC5zRL6I+9s9k4y4st/rzSYKfEGlyePXNngWItaGg/fLLAs2Q7yT9pY1DXJJvYnj2jpUYVOmnvGaRWMfI6iviPGYMwIwWbuK5cVsBm1eqIHtknQfeVm6kO6/XXdXXk+pjbjxJBlrW7uX/YwuEz9uq4/2lA4qTEbilZjzX3R2J0+wkfPRNVJiSrmVooECDWlRu9PmyDoMZ0e09Zq+UEQec0f4gfvRMx44HPya9oExB29NrYTs3yxVZFPa55WlZCQUdl3yn/6fAD1RHPzYod4hA2FQp5m83T0HOgXx37qEggknXx/nyLaSPQ5hQ7KE7IYjSCwE/8+p0y0IHTbUt8ehkGIoVnDwk/vaJBB+WOHX6ssqDnBL8ZHh0Dt1B33Bk8qqjGxcJB2phbXQPh5qCP+W49otHWNb6YDszkRmAyOhrtvv3T8UdU3yjebdIwBlTOaV4Nc4CDxfoI70s0FxFUhP+4T3wHYWdkS91vzDLxV3VeKc8ZQODmBBq5mXvxBdRkN88Nj60zEPP1eglP7HLRBxApq90Y0fP1AP6KbB5hpWUi8T6dy0zXMJOl+1zruDGVAgBPyA5MglECAAlN6RuSciHnFMt4Sw+wBYZVi4hKHTJwFjTfSO88QlF24zk/OW1Ms4C2xL9pHx1ng+QmHhivrfYhlrW7+J5JliHBc63P7q7ZshFHNfvZr2mGRcZE60jabwHDE2Af6H/NEuJ0BigaWY/sN6SDRCuoHx2jgJb0K6xK6KPRhsVaSl48hCWhR1/uiYr4hmVDwdt47/1SkPYlqWg/rKHQk+E/eHt+YKMlsGQ7aS+dEiIH5ArL/1jntDcgvy3ryYbxBgXqeWn7tfeGAoAeCV99I5Cn8a+tPlzDEeZVbqxLbFNQ59APa0kKNRIh91Qayb+d59SDpmg86tgzwVZHurlu7dPRBlVcTqubNmcFlSavy/wpJiSzQd7oLy2RUXal21mfnOOhBjAtbog4aQeS99Ub6R8dsrG2IMoJP6hisFbliokezbNh8Sc8T4pOvYKhF3QLXf4N0lGGBIpJHlx2gMcVypgOfHN3MdJMTEg/WCNh1kXb6euNc/CCFAu5Dn2i0RLU+ggffbQnofObfk2a6aPh97Wr6R/t4jBVNap5Hn0HZXPmSwhvOjXipXSEWoi/bVdgR3V/iB+cMtBD9qrYb62yNcely2n9a6QzdxZE6xjfPafF9wTaLR+MkkX2pDu4q0yz0AeU2s84HwUhwPaUGxgfOQORNxWrSIr4NzRGtFrpXuyBsQY0nZ/dLtZgISZVDo1vPTMxF7QuyC7soqBihQu5m8yzBCaDPS9NfF3nsDdF760OzdeBR0XqSA6cMmSH9aqdzg2S5aGzbd9eH4yGIPfUO8m7LPNxh4AaeQ9II8FnFErsn4zTRzCn6VyMjuyR8WZkL9yLr3IxhoQrODoptsXDwV4Zermld9FHfsqdKumDMAcVa+mfTYIAh1RuaD5tp0H3lKupT/pEoyWwZPrYv81zgTenWqmeTcMkMlfbnK7ds4DmpQi57U6RJza2kW8sqwmnIPe1aflf+DeyQkRvjMud9sUThB+LrRtAdWR2kS4N/3knNQfAbjwfORZ0tzCoPYr9kxBW5b2PKEviskWTgagbfBkmBIJAfsusP8a1I+Y/SO8Mg8D2l2/vGZx8I+EWxXpNC3xzNbfE2vzK2PYgduUb+d/dAxWhcgkPak/dowFT9FpJ783DQILEeglurNPhtmDa+A4cd6YBI83oCL78c8Un9e/6OrlmNcMxf/ku2IMxFoSOmUoogbex8ituqp1vdyF35b8smjnCEIb0qyh6jsBCIyC6jO4fRAfwJWSb6r/JBsUntdu9uhmGNNPVarhtfQPl4zbuCexucdeXA6CeDUsNJgSz9W5siujWMbNhblhKSZfjQ5AL/ug7xWCgtvS7ectIp9JndGvoDuxiZGZkG/k//dJFVDaPXb3edwaghqV6WFsMo5VXtQosyznyUNZkq1hPLadQ10Osqwk8XeOgB5QbPQ7dcoGnhPoMHvwW8LclWkkfqYJghGYZy38+PPKlhxWb2P58wzUXxTronv0SEReki4yfrMenIWPdaKjrvDNhY2VbGE/do+HGQBtIP7iCsaek6ohfLTWHRQM6G6nuzcNxhkH72Wtv0jD2VQqAAIJydNdFq4z/G7QD0bS0Tr07aQK1xkEKuZ5N4iBFZC4NK80CIfJATx2NrxQH5qQ1+x2qjtchsjC/uQvJBsGjYT6tK2yW1aOEPqpN61B1VINwC8w6WdPkIqG7Tcs4NzRGYZ7dnsjHpYZwqHsdz1IHtIL1mxgqCOcFQ0Vf3SrN4lFjgM9rCwizAaajrS/pbQwzQMOgj0oaySHCQxfK6S64sPB2xAqJGp+w0uMwCdpreq3y0bZ1u1kebLdgVkROHNsIIJC3NYr521kGokRXDRhYP3zS4XZBC7gPHaPUxgQ7CU9sEwEy1dvdWziF4zQWKp8NuzlSQ1QGryiPGcLw1gVquRpdomXS4Jmq3X+1BiFldCvoa0kiMebVerk+PaJAU/Ra2F7sE5GSlBrZWd8wEmbCoP8pW+ljERdhi1ne3ILBlqTb/T9d01RHFQ+vqct1ABDjtniqDJ+xIhR2eEo9P0EjlXZoyxzP8BNEB287OHvy0mHiJQoZu91D8LO12jj7GOZhVpTfSE78Y5A24z17zX1Ng0D2hGv574kigXYUmzwdboBDpfGf/KpIV7VFQunOym+dQ3CnFTmZuwgnQVY0LszrCAZFxkRLKg8dF4LChy09XctsNoQztV78O6mnMIMBfyh7KZcxE9DuvZoN4HJV02p77Ls5oPWjJaqoj60CIAdVapjKqEdipzX7CQ9LddcxIER7KM7cYzAz98l6LU/2xQKQahh/DSJA5kFa6fmLdVZSRpVKyL99gkX2VZpdHoxCcadFCtmrTCMklhSr+2MXMBXEYrEujd78J/AmpZoYPywDNGdkf+kOjMJRp7GtezvbYqKRNnS6aT4p8aK1sRvIDzyy8WYVG6zf3HMUJtN8H919PFKQl9QPaA8N00VmRCpYTthgQJfV2hlf3MYikVO9Xz8ebeYk4y9HfJvIx+ECUP44Kq2WoNe1iuivDrPjRJct6Knv7QLhtzR+WC/cQiA28M79WghHwEZFKAkfGYDEhSJ/T51vOIY1tgVrzaupM8UTIStNK5kyQEcguIzrizS2AbRUS6lvHdOFIlEIqZ+c0vQU9DrIzy0S8Je0zimZm9Vn52Z0jijfmbPR58FeTR5dJhEmNQrZLtjT0HNVe08paiRA0Qfkb4pdf8fwFxWLrM9ck+EiJLv5rj0z1VZl/V4YmnMGoaIku7mPfTN1hmVKKS6NAoQnpbt4LuzXULfHb//5nAxTWAmKul0NfhFVZyQLSS68MwSHlbqI+p0SMIHX2S6qjxmTEXZ0SzmtvcdEsuSK+L49A+F3Fa5pnw0Cl5HX2H1ci3gCgbeHm7gbqMCk5xEe7L8JhtWX1Vp9fflhR2CCeoq5XjzDsZfh3o2sHZKQ8hXKmM7sw7A2hMscLtv0d4V2lLtYHw1yUEekD4ssOMJwB2Srea+5QoCmBRp5SVthw3RWZSsYzz3yJfWV26nePWIAYmVamI8d58AGECtfCV8FYXSnoCrJf7wDAAeUSozO7ROhRjXLeb490lVXVVxPiRpSs/FWYW8IvNk3Acc1O+iOTZCAN6TLWZ9d8wQCB09/WE1MMvBzhRupH23zEYdgygwevDMRx7UO3OpN0tDwRz4sPLqswjCn8Wo4vz1jITdQGokabvKRB3Rbma4ccoOlMG1paE7Ms7GfSwRoG49yQLdFKrxrCYbEItWqic7tVAdgJ3obKe8Ns7BXUfsZf63S0RclqiwunQME1rSKbC+7RcYgNBTvuS+cEiUGtFvZrnyWEJcFOwm7CUAB1nVqqfhadVZSRiVK6c4ZY/EX5B9pCskGwJRXKd3vDMKAh3Q6nz06NDEQg3AqKX5N9/AmpT/Jvg0zIDZgipm//XLAciVNn3laRoahpsXPKM9c09WF5igcHq2j9PfVCjn/3ZdRJ7JMf5g83FNRH6skKd+tM2H39L4YC/wScGa12jmanAKVcaPN66tarUNwxzUbXf/t03B2lS4ZrowToHZFm5jbXSP3gAOdiKyvjOORt7Q/+R99shAGRVuor7iCsaf1mokePYWnZedbnmgKDRNlQqHZTPtJ1uFWhLqoeqhHY+dEinh/72W3UbVE6+kfOSNxRyW7bW8t4kBXpItoH/2G0ZcUWtiIKgEGJqZ1qxk/fScBJ3VbSU/oERNk8Cv5b9wTlJdFe+/4fwWwsNaAKoh+TXOlJ5UKWJ84FuUiJMv43+nmVXbFPF58Hkdnw6cF2z1KqdNBdjX6iA9dYpDGlS9sG+yjkDczvj8YXQ4z9AIhC13a+DelozSbeI+8MsC3tkrI79/CZYTHHVurS4mW5ae1ugnvHMBhB+VYibpJhqEzkd68u5gDZ/GDXbjYL0zTxQLBK3m//ec0AjSLKW48sqVjceoZzl0hQ/UjS3rL331jECeVC82qyTHDMjE+SB+9gHGH5KtJb/sVxiDm1O+di64gReXnP1xqSObUN8VaS769YuHX1QpZWEqmRyfH4Z+NrT1TMaYUv2genTLBZ1UaGR+t5wSXBMrv+HvFIJD3VWq9620TEWOFekmOnOLQ94Saqd4tI6VWNI07OUsiIjFWdc8p/+nzNYZl6giOLGakJlX7qM+8wxTjoz3faY1sk+BjQSt577kioTZ0WklvrCbkh/Wqnc4NshFQQj3+Xl/t5iDHpT8I/g0TgSZVGtmvWCJxg0QbmI5tZ6ZgE5wY2G/sU9Undeu9Lr0yENc0Crj+3GfhtrHK2A9tNTYF516OiX69M3GnlXvZfy4ykAclCowLKcHAR7Qe/C9L9ddVdUT7SS9Nd2A3dTqpOxwy8EP0qtj/fabQtgQaramLwQWkJLF+KZ/NJwEX1auZX1gSIeaAK8m/jBfB19R7e2kqBWFh41APTQ/90vE3tCg4ng0jAIIBL8vOTbIU8iTt720LsrLRJsGLGX/p83AGZevpWh8ScWYVG6jPCJHAxpI8HxmcfPewxtX7SV7cF4F39I4YP+yClIelG5neDZMVZWMt7zpP7TJ1h+WbeMstkkFCxGrpHjgikYYEiuyaSWenISKcTKyLeALRlRVK+AuoxzLXNVtoXuzS1UOBT43KrcHzMROaDqyLCaflR1Sbuc898vBEZNqZf4zXZXR1L3kfWjQXMSbU752LrWORMyAurUvY4xCHFvppu8jhZebQXw14TjCTpnKBfgnKKEfQ0iAfuQro1jGzYQ5YylnXEKNw748sPiGhZbKw+50MucfRdgRr2N78ArD21G/M6v7wgkLwiGocb3Hws4Lwjlq7DePBw2aoCmrI9+PyhduIz1xHUYfyTcsITMyykHfBK3k/zdLRhlX+GE588xHDIUvon5xS0IAnPD4+Xs3WILd1PwkvPLPRRoAY+2yO1nPFVuj8nzyz96FyOXi4T323RSd1670vHbPBl1QL2K54gNPUhx6ZT33l9nUDurrYii2SATME23jPfYIgRlH6CN+p5nWykJsYPjpR0yCghR+ZH3xyQTenu81KuOJQ58C/LbvJhvDGBbi56F8QpMJm4L8dXhhmFScQjk06CDJU81D7vOp4A/WSQA9rSX4ARJGHUS6dC6kjtCKxui3LKMPFYwCoPYr9kxBW5b2PKEviskWTgagpn81jEBNmGDrayPdULKmefDrok0DH52cTfCipt7Empdvpn92yxWYkSgk/rCYgtsUamZ58ErGxognLfp69UmGWZT8K/b8XYXZUStm6bPKQ1/RLKOtcQ1ZFMjwpSa9NAsUmJZuoDrmnENb0X/lOfZKx1/WenGtI8bdxEu5KOW780mF3JTt9jF+AksIU2jlu3QIARzR/vA5/pIMgRLX6mB/fsyUiUQvJnygXBTPQrgmPfaBBh6F/ih1LcBJSlvC/bavpQ0TiAVs8G5g21dYhP60/Gdaks5AL6nwf1GE0hGDvqX7sAzE3ZXpYXuz31cIGmrkOTIaRltXZbfv5Bpe0kiS7qZ58xyC35QvoTlnyUQbVqxg+jANA46Itr1hZaHKBdoQrmC6585EnxFr8HzySUPd1qq3ODbYg0fJ9j48f6bDz5TFraN/dV2QDUT78+okGZKNFmzyfDaKnkBJJfQ26uCLRx7UayZ/dJxIkhvkMnA6R0nLUyojO3PQjMCOLO516LePRp8UKWd8pEuGCFe5tO8kzAMZQmni/SxHnICQky+kLjCIwJ4V/iS5MlhFXAGkaHb+W0NfFq2m9a3Qnh0JBm/1OmUIxBnSrWUxcVjRSRGp525n2xLOQCq/52ZUxdIIXn6lqSAcgAoBPyPsZV9SiBM7MSgznlHL1mGptL7Zi5JMhWgxqSSMUgiE+DD5Y12T3oO4MD/mWBAR3qR9Y/UxjoMeUa/n/GQYlRAWaCT68MwBGcUhL3ElWRaOjzXt8zv2i4MehaCmvXRJQVpU+Gtw+VlTCQNv4b7xDNkHiOX3crZyyoff164mvnbcR90Ua+J8Nx+B3ldr5OiyV5yAjLkvpLnymBbY0qiiPnDOExgW6uL5p49AzxrvJbtt0F0EkoKrIvs2nY9WXP4k+nJLBFrQ6bI8dptTTAH7MrY4R4jJCJWq5/g1yQWfVb2lenHJA10R6ze4MJ8OCQC6KbB5x5ISnpMvNLi2DpSS3+UoaHCMAh2Wr+X+Zw7EG9b3/2D9ycrC3Jdttbxy3JNJhGLo67SKUJ/V6CFvNggDW43k/GbwdgvEThBv57813hHKAyLlPPfYlouBvvSq8huAVQg3+L26d4LHDAM8pb8zDMDekikiLzSLQxnQrLEpZR4OlEg3oqj/9F6SE0Sr8KumyBcMAyvj+yKclZ9DP/Y8IoHPgA+quimrpo3DmBTs5b3xSUObx38wMrMLQNwTKzC26VbZxhWXrPC+dY7GWtB+LT43iwIcUGqifOUPgl5Ra2IgvNecnJvSeKV+9EiHmZdstHjxydfdUqpjPHJfB18R6ik3qNCFBp0UKzf99QyG3YWt4PzgR0nQXv+kfXfLAV2U9n90LI8OhRwTKHW8dE2WHBYooDv3CNCeluymO/MMUJuOZPils3ZPkJsWrPQzPsdOzFFr4b61TZIfVW93OjTNh8Ec/ri6POVYAU+TfKM/c0kEmlopd28gCwRdwDu3beOeGYaPv6AmbmYA1ByAuvf6IdhTi0Du9S2hS5FPB6U2aDfTmMcNqqrj+vXPFQqHYaQ85EtBXdatJaoyjEBcFr1g7q4VmdXTE+3kvzXJRs/U7+T/9hhFXAGt5v7lDkUbBW2n5e+EHtrbVKs2PTEPxIyTL6UrNIpHnRHrN7izCkFYQK1+NOkXwFKfUuqgeKQMh1qWLiC5o99G18E/JDo3jscZ1z48oKlJT4SdF3wzLL8PRZiQ62T+J8yDShdtZn5zjoQczXS/NfV3z4RbFu5nvHTMQR0DKCP+4YyB3JdroWp1DEJAyHR+efvyG5YfF++mrL6PwNhSK+Y7sMlXnxIsJnxxyl9UyPDhYz9gisGf1yz0uveMB5kAb7G8cEwE2FZ6bjE+xt2CDKpuo+iyDMFY0i9ivKcOgB0U7LC5NEzBHIJ/Zbzs0EiWldfq5L3wCJdfla1n/+FYRZ2UqrI+MEhEClFp4ibukNkbWVV4oz9ljUHYlekhazULxJnUaOb8I0SCGFLtfiSvBctBGhXqpP40zpSdkO8juTTLEZjRrrUz/0KJiJY1/2b9yAvD2NRvoWwyz1YVWKaz6HoKRB7W/jNysgnDG0/0PsVJDMoQkt7k72/1DcEZk2zhfrUYgB3QO2V/cZiGB8/3P7q7ZszDX1Csd/71nY7eU2437SSekg4DbCM9NQzeBRw24uJ+s54E2ZAs5v71yUFbk//h/fMNwAtUKaS8ZpCfFA4sq+J9co7AnUfppDz3D8EbUmjkajbIghuUPXTrvZXcQ5XBPmfxZ50Fn5eq5PQwCATclXg0sXPbxVtF/jYsJIBNSgoT6uM/tNyRTAI5Mu9lWEqUmHonOHBN0kgEvamw+AaFgVsApqz1eN/F2BGvp71gSsJIhnnxqOMZ0csAo6x3PU2LxdjTLeS09MzEXthrZP19iIRKgSPz/+EZFE4C5+yhcHGOhZ9VoaZ8fs8BTMWmsP7l3NFewT53qWXJkpHft2nsaiXYBwgB/2Sool7ATwT49Ok0nhLOVzs27jSM3hRfJWU2q6PKkInHa+b9pQMQCNEp5buyTAVeVWmm6CAFFIcI6yljuXQchcwD+DCp4VsNFV85obnyToBc0ixwvWwEyVHCBrr0rjwFzNMEqqZ5t9hDXBJqZu+1SEde1irlJHzWXkkRnSF1aOHfF9xSrmC/4wzGmBHupv6zjUHcgKX076fGlRbNwKVs9/8ckApGvGN78V/JXBBrYTk0mk9Y07e9oKkJS0eIlu9mPbWIBVlEf3Ys5F2TDoQ7NW8wCZCTSTW/pXWxTQJ+rJPg7/dLxgxYKSE+9ViPV9g7ZDm1CZXAjbD46Ti2jAWd0Wj3+LNOh1lT6bf9dsmCnxIqID2ggBMSmmO3crdwzMXZB24l/bTIw11RLvG5t0zGXQcu5Dh1UR3A3eiuJTvmDMYMFahl/rQOARlH5Oj3J4nDHJNt43i+BFtW18Isoa6iHQ2XgD62rPYKBVzQ+DSvPwkG2EYtJWapl1yJGdvjquy1yULel24heXCIAtvTabe9cM4SWdHqvqSqRcGH2lRrNLwwjAfOATh36+RcVczG/DAuZ5lV3Bf2vKEsiAJF2NRv6bxzSYxckLu29qdJU85CPbBvsp4UCh07rzV1s83A2xXsqD23BESYg77ur3Cc1kzUf3Oq5lgHkZkneW0uZYhSCYU/N32iW9cYRHw0vaSeVw4D6zZo48oJkB9x42Euf90UHNIr5752DAYaE6xxLiKChxoHPrBsppEdhoyp76e5pgxE2JLu57/0i0VZBK0h/jSNRQ8WaeN+LNAMBFWRbbCqoJlXi8c6ceignVVP0msyKaUAh99WqCfhPMCJzY8G7Wd4NNwHH1WsoTv1SQbJkCx3tffPQ54TbXk04NSBx9pS6yLtuQ6AWxfv4uh7SsCIl2wkOjOaQZrXdj2lPcHGD5RbPKk5dM3CzZeqsHE0SEDb1u5iPLddTBVE57TpeOHaVIqBPvBr4p0VnBCpcH9xyEbM0e0kuqYJQ1GYpD16OXYKR12FuHPop12HmoBqJHwwyQXcA20iPvGKX4SO9KXyvrReBZzQ7aV9tM1QiNc852gwTpWNx6PtLGYGjEEPrCmnqCCcDNoT7uK89VsNU1s5oHtzCAEekC2g+6zE34YUE/7jfaSJh9tRrmavNpyTG1DtoHs0SlSf1SwlIG6U3wqb0OjleLaNV0+GqSU4MA1GmJhpJ/9wAwIZ1aT8oDyDT9IeA/pw7Ttc1BqU72N9cQ7NmtGl5D+nnMuIF6Gqt2ldH9WYQjm1LydNkgvHL7RtJIlUj0c+M/4mGxPd2aCvYeUmXk/NBCziO/eORhwWKiO8YR4SkpcqNzE1DtaRGOCoaTvwzIRYFO03/HdJAVlR6ic59YtXnJBvY7yxz42Gj6XlIvo0TEEcxCcprXaPgshVbqK58U7AH9F6Zfn1ll9FyTkvpSiyD0EZF6+1eCCYRNkS6+Q7dp6G31bu5XztVg+ElxLtpL013pQaFq3hfSMBS9MBrCN/ds/GHoVtZ+EthBkbWRQqpf+0zRfOnaOtcPsADZIC+if+sl8BXpDvruRsVsFBHhHqtLA+Q9SalOlhfPEO0ZrRv61/c4gGSIIhqHG+2QpFGxeu4T92jZYdEjsovPeIQ9nUabN7MwnC3czx/WFhN4+EWxbuJexkCVaag6ohb2cYC5fAO/Qq8ErDho2kq2m3tMnWH1CuJrgmAAQfk+2luXJcl54RK2c/MY7Yho/2cSL9cZ4sLUD7sK0hmFcIU6og+aIKhstTKyb8dNZfVA0qKOe7MwhVDwdoJ360DgEZXyqg+HTBAxuXZyG6fQJSyoICKmH9NMiFXtisZjYyDJDJX3gjKyGYAw5B+DW1LcCJSl6C/HavpQ0TSEVpsG+g21dYhD70+Sdb0s5AL6kx/1HVFw5DvqWpIRyAigB87GtgzoeckS/muzIIBpsGIyxsfc0PxluUbHW49ozCnVZ7IDtzClCble6ie+JAwNoOMT5lM+KCwd2Qb+f8ZIZEmdFooS/6jYMPlur3M3QMBgPf5Dg7OPYKlhmWbybssgzHnxNpN/yzWgTe1u5yeHKP38BcMeBhOjLNxxlELac7NlxD2BT/5bj2jUHLV2nkaLTRTMeOLPqkuyYPh9hSruc98UlDm8R5rbg23QeaVmljvOzQTAeVwqNg+rcIRl8Wfiy+MsoFX5K4rvnxzkZZEbitoK3EHhiKnmriv/fPhh6WbvRpOIuEnZDpoe04zNHNRPrpMrkB1dSMg74k7bDMBRsQbCe5IE8CW9Yv5r0nD0dY06W+oP3Nz4SblTyguLeNhF4VuLBztEqGyhKvIi8zzwQaSKT55jWznsNfhKimPqSNhd8SeGI7IY2AHsUvp3k0GxYCw6ctfPlySkRfFGTkPzMJB5gUuPF3dlqF3AP5svC4Ws0X3LDjZ73x3pINGWU3+rTIgVlRLGSou4XJF4c+MGylwUzPDKyr5eii3I+Q3LynfjHKQ1uT6PC7dA3H2VZoYv1uBN5GQRfsM/03ThdLhD01OPJLQBrQ6a499oEGHoX+KHUtwAlKXgL8dXxlHxddgji3OKRdl0qAKzPpoA5WScA9rSD4ARJGysR9YL/3n0vNBS0lPHNPghjXLeb455zV0NI1fuZoyEpD3dKt9bj3Dode1C4iOLMakJAbZnN98wsT2g5x/GDzcU1QnRdsYOzkjkYdQykj/jPLA17RqSS7pUrFAI2wuHt78wxWHFZvoz7yyIUYlWthqbBJwxmQr6G58Muc1Mk34Weu9IqG3tRrYu4xSUDc0C4g6LBMFR4V+SZ7dQbIlAit6+Iosg3BD1Lt5b33zhBQHqVz7qLYkBbapjC/7hFdRtLWr7C/dw1AmZCrJ/+wmEDfkWpjfqULwUpVOKvvfN2XlRZG/PMoptjX15doJTggXJfTnGF3vfBKRphR6i2gb9DBR5+RviX4NUtCzgP4czlwCYVIl2wkOjOaUcvVdC+w/cRAVthTaGC/9s7GXgRvZTuzTMPJhypweeLPAY4bJHHtJaId0BsW6Kc+pBiVEJYs4j80mIFa0C4neWVFjYlc4G5t6rYLhF3WKTS8d0kBWVHqJzn1i1eZESyh/zMPTYcPpemq9jxeBt4V62X68VxC2BVupHj0XxYL06smePOU3cgPqqDn/GaaC0yW+LKu8N8VSxc5M6q2mRZMUfl0Lj6EXRGFQe+0qqQelJ7A+Hb/JxwTG8W88rDmG8ZcUWum5iyRH5rZBn42tXXJBplWa/R+MQtGmtHvIztjT0HcQKZ5JK3WgsFacBYa+WQNhx8U6GJ78U6CHYInabI7x1VY0nF9oOkKS8Vdhixmf7ZOwp7Ea6A4sxrEXFQt8D73mVTOn6Cqc+Kn2pMKQLm3q6KcVZ0QqeO7cUnGz5gga+phGxJVj7F4/Hr12IZZ0K4mvzMPxJtVaiQ6II/F2BF/KbW8Qo2ACTWlIbyzD9Sd1670vDXIwh2QK2Dr8oxAWNY6Zbu01N9BHenr4n20TQfc16mneWdbAVkWaOD/Nc6CjxIuY665QcgV0dPqZbx1D8Tfka92/fDMwZ6VLvI/9opXG1atZSRoVFzYSpatoz32yALYRb0jKDaYxZiAPLcw+5vSzkArv+HvFJGUDlyt4Hi1y0XS2edzOzUMxJrBaqR490nASJo2eTdmyE8Hm4YgZPzyiARYkjsgO/bZhFxUKCF+d08AToD8sTXwcQtC2pduJ363CxWeF+ujf7SKwdwFuHe+9AuGwI21Mft5PImCzAMi932iW9cYRHw0vaSelw4D7jbpI83JkJ9x9TYuY56FiYB8p+og3MxLQO6nvLEPxpsSKCa7JgMMTMlpa2W7dcglJCmodj7xCAVaBKyh+bfOhk8SKCW8rlBeQRFXrKN9pIlBXZGvdbywy8HdlSvjfqUNxl7WuKZhLxDZCl+XqyZ/MJwNlZ3hNHj02EsV27onfvDKAxtVvr0n7VSAEp6Qaqd5cN/QywG8Zjk0itGdE29gOLOOlkiW9j30IIFHlt2XaGC+dE1WHlBqZPgyyMRKFG6zf2JJgd9JNb3ltDPP0J7XqOD69cqVmJJpIX6wmIbakakn/3ZO1oBOsT/pPnCLAx6U6SW8ZgMKzUY+Mam0C0de1+4mruAJ0tfcsGBmP/LOwY0CqTQ6tMyA2xMuojmzTpWNx67kOjfVWdSe+arieXNMxR8WpOU4tQ+D2BLr5TtnG5PfVmlkPWgVk8ATV6zvfvdOBR2RrGZ/99jTT1Fo5v78iIOW1ChlZu+VXlgb1/gwrDkNRV3W6LR5dJhC25H6I3g3zMHckep4tOiUgcFdk+9nPLRKxt3WPGD74E8CW9Kt5ro2GkHZ13D/5GjKzgCLhimk/PXPBF1UKDNod4oBihZu5v52zsDdDXWsJDWxS4MfEH40MnTKhhmRaKKv9U3CnNduYjs0WIXFyfV5e3r1y4BMlCxk+HddiJNcOGe8tYtDWBMqID6zCk2EjPFi5nogisXYFWx0vvZPxhzTrPG5sczFWRSutX10l9/FXelqY/rzjcaaR+mivffPwxoS7KL5tl0Ey0R8ML1sBNDB0FJsoP0khURa1e/mePVYQx6QquL/9htH2VUq5fWg3RRdypPrdjz2HAKfFyzkuDAMxpiAp2ttN4pCzhSqPmQtUQXBWkC8LDk0TwGd1ihjfPSOkZDRr+Y9MggFnEa//2T+W1qDGtMupnly3IZNmSHwcj7EiMoUabN3dshC3k61rDFnIo6F2xauYL2wTkCeEOvz7/1KwVrWLmd59AtDwU/ybuk488xWHZZs4r/3TgFLFWzlufFLV5gRLmbtcE7ZAE50pfK+oI+G2BV8p/32CUELE6zgqLrLB15VaqU7ppkUDV37Imtx5VgRiIJ/8quhX1QKB+ui+zaMQM8S6zC+/ZAcxZKRL6QuNcuE3NHq5/+wmETakqnxL7dOQ8pWqzXhqFVem15XuK60/UDX3ZZs5zjz2EMbku4jbTYMhp8RbTzl/BADR5zAqub8d4+Bm1EtMziyToFaVv+kOTPKBduX9K/0LktJB4iS6eG4NAgDDZCuIDn2WYRYF+miLzIO0JvONLkg9bDORdsV7LQ/tE7GWRCtcH63jIHbECkku6VNxQbMsP84e6bDDE9dJG8wZgVIlpS4Yjv1iBeeEK7mrXSL2QUOdmDyv7UPQBvEO7GuNIwFXIN/4/22349XnPpx7WKBiJQNKG4j+veOxVxS7fY88kvDXRbo5Go/CYEb126jrqzXXceSk++kPHcMVB+XLzW/cU3BD91o4nNlCUTekGrlJH/EHZqbhuPmfzVOBphTLODrOUTX2VNpJL13S8McQKz+NOBBEQOaUu0nuWefz93RaXM5cQ8D3FBqJHhxWVVcF/R+oOjITgeZhiRmf3PMxZ/VL/BydAzEW0el4X92zIHOmeCos6QmmhaKALmxL/VKhd/WLLBzM8sD39Eoo7smCAbBTbUt8v5zycKZF+739rXOhVlT6aMpvI8GzoNkJ3xjHp0HCTfxJnvwzYWf1640vfQNx9pTq2Dou8yG29dpdXD3lt6HnelqZjnyyFWOFChjPPDOghqErWQ7ZMmAnNd/ML7uFcwFgRCupD8kiAVa134mefJM0F6XrKN8NAkCHxHp9rIEZMiNCYL8shwNsQSd1m4mOLGYSlnUKaJ/c43SXlDuf2A8EIKA3dDrJfk0TNSeUOlhO7TNhJ7CKqbrc4sA21R07OfsSI5E21Kt9bi0D0MNlCvguTMNUJnTPSL6ccxQm4+1rA1B5xjTigC5tDS0zYVeUmylfrUYixMFL+Z5NAmExcn2fjqpJluWnFXo5rT3zcYYlK1rePBJxN5SLKN8MZ4LFERl5SY+sU1E2JZvNL52DAAeFKrxuHHKxhpHKiH5c9TMxY4tuq68sggGWZa8o//xSRBQlCohuHKPQJyWvWQ+6JbdQUEXrOD9pI5BWtAsZH52GETekyni+rdIhIpV6eZl6ZDciRmUrSdsts1EnBdpNHowDUeJk+hmebMKAB6TPrynLVERAR0VviQ89c2HDhDv5jozX9UMQiQm/vZJBdnSJahwOVyalNjGKGf6JIlHXNa7JPk0iMGYV+ghPPHdRVzONf/gI2GezVqV7iS7d03HTFKoIL61WIJfUG5manlJxQFOt/596rpJx9nWrGL/cp2Am9TtIvvzDFee1u5m7WTYzsXMc7Eh/rMLRN6EL2X6tMwGmRMuoj2iDwVblelmuXJGjMROaDqrePKPAF5XLkaFig/QWJQtIeo3SYUbF26hei3Q3geRwq9je3cMhFrW7eY4owoDz9TqcXy2yNRONdCbrCaYEQkOw/y1aGWHBpkXbrRv4EJLEsCrZDiyDAGZUf6852zRR0ab0u3nLqQMiZUZfHdr5J/JENrjdTq3T0QdVvPs4C+KiQSbF/+1vHRNlhVQ62G7NApECVIsZ/1zzwHfnbj/4TQzSkHS2Oa0M3dL1tdSbeE84YRDX1Bv5X9zKD64jLC8qTt3iwNe1i1k+uYJB5uVLKLqIIdEHBIrsnhyjNlUybegZ23gg8Ac169gPfZOkxiTqqK5og7DGhfvIHnmlczEziqrpL20T0YcVPym/nfOBNgXLLC/9cgBTxTsJD19ldxA0UKr5D53CUWekD4hvTeLAhrUqeMvsEjEGxGsdqFp0J+am1erIyy1T8RdlGimOPPMl92UK2d8ck5B2HAWgKavlQIH39LtpW20TFSfU60j/TVOgIiZ62A6M4/HGka0vaVs2QlHSJOs4T53iYReV8uYRXeNAcoV7qJ+dkwDH4z3eSb3YotB2pbsJn61ngBeFipiPGGcVg+UKyF+ptgVlQ2yOfh6c8nHFFZvpv7zD8eYlLjxd2AARN5SLiA9NY/egpw042Z+sA0FzZEt5e49CMNYlWwiPLJLAdoHJymovV1QVAxpaaX4NkxHTAXvYq21DQEYkqyh6jfdA5zRKWO87ddZFdxYfur3OYXUDQSmYTlxSINegbw0L7gPwl6Qaef1rJAZ3ZlTaOUssE5C3oYrJT+zmEPZ1ukkfXJfBtwVr/4h7lYCkM7Q7aWtsAqAH9T8Y3v2H8WcEGxhq3ILAZ2GsPjnLglLggiWreQ/803WHlfro7gzSILZln6z7CLABJ9JNL0koTFKUJqV6ac/tE9Vn1Fo5H7wG8Qakasn/2YNA1WJ9+39OvPIRAydYa6v4pmQzoM88eyk3ledUO4yefHN3kFNZeQgv6Ccl9gR/+c+ds0H3FAvIOizSYXYUm6nO3UFnUCOKnqmvfMPRtxS7ectv8aJSFJs47m2yYMfkC5i+6vE2MURUS1i/bVeFIzEIqT/8k2QWtOp8jcxiQPfVqu2r6AfTd3Y1yskfzRcAt9U7OfoIEzGitHpp/2wTlJcEy8+YGzUgBKWE2rm/HefwFxUb+N9dQtA3EIsZqtyj5YYFvV4N2kPSQYZhTyl/7bcg5zQ6WH+J81C29QtZnp2zBCfzjV/4XHzzYHdkb2mfGSLB50DKKN9sMsHD5BvZjowScIViPC/uv4mzYXMlK1j/7XLxhiRuGW6NEhGnENi5vwzDhkHD/cBmoC0XgwV3OM0uvCMAtoT7jG1OQfOiMe5dfG31V8HTqtuYjr1zxWY1ezivPVbABiXKmX5sp0GXVMp9C3pUZgB0tYr8/51jsZcR74k//KLhN8Q+KG/9koGCl4hLvZgGNYJGtYoZ3hxXAIe0y+0eHALxtnVqeM7Y0SIFtt9dSyk2REB3pRs5v413NSeVi1zPPELBJtWrvUvop8WGZbz7OZuik/D2NavpOw6hlYRXiJrKHTKQUoTLGZ+cchC3U4nbLbhvopDW5bpZnw3HgXMV+kgvDIJglsTe202vhiERMqneLq/ckjCDJGsY3m0SIYY0/hnujGaAxxXrmb48c+NgQxxYnK+M01AmNEutLx2HEZagyyh+yFbFgtSqiZ695XZxUz5KiCotlyAXlLvJ3lwikFIQP0z+DRIR88e4GturBSeRtLXL6QuNYkGXNe9tS9jgQZekW3nPuULFxrXKyen71XN0BvXqbY/dBwKXNKv5D4yC4RJlWhivyNExphR6jgmrsXLAV3RrGc8cN/ImxT/8zN1TtIIlq7guLXIBtlGtn1lqQsJQlnGL2F5NogDn9a4ZLz2msQZ1GgzdvFOgB7OpPRk8nDNUJ5UbWV7MF4GWdJs8HI1CcGfEaik+JXwuMFc+XcpPrJLRxnVaSW/dZ2FGJXqI3pzCUbeln8iPvGenUcPdqNnu/LNhU2Qrac/5s3CW9CuoKi7AxUa0mnkevUUT1SCujolu3cNxpCXqaR+d8tDWQd/MDa2zcCcUSwjP72YVU9YWmPwv7dJFBwXLqZ8N4lCHFB4r7/xiMLYFap2rK6V35wa1fiq+vFJBp/S/a9+MVhEGhWp97D3zkHd1C1+Zgyt/0ZOxHpwLqAb0I1W7SB48QtRmBNrJHsyiwYZ1TCv9C+KCZWal2zmuTXflh3X6jBw/4FMShOtZTz3CFCbTnB+5HIxSxMOGW+mfPXeAZjRayA7d9iHXUZoZPnmHNaFTze4/bl1zGakqKWtsLrdkA4EezMpu4tCHFB/Nq16glbUzXZko/3zSgXNlWxkerPIRhoTrHKosUKOF4c+NuxmlFyBDKzq4KiyDsYfla8n7qRLQ9lH5aN+8ozH3l6hK66olZ+Fkpe+7DU4bTwi0S9hPjKKAR7BqGE+9UjEHAZ4puYtxB2aGtJr5H80XATfV/2gvzIKhp1Aq6M+8B8WCwQ9Kbd4hlcUjtDtpa2gm9BNgb/3bCScVI2CK6G4sosESJO2bOSsmQdCWdWsIT/0Dmalqi/we7IKEJ7R7qZ9MwhC3l25tGjhMI6EHZXpYO/0zYSMW+zgPjLLQds1k1l+pUjDwI73+Xt+d4mWFFklazGmCIUf1Xt3+XQJw1nALmR9M8zeBIk3ouEu8cgAnlDupa4xTQaZE//lfvbKhFgVarV79NFYRUntq+I59YmF2RWvZblkSMPIWyHs6WMZF8qE/XKq/8TWSRrCunVqIJnUHxXqoKx7g04MhT12K6FYE45B/fXwucBLiRpVLSd4MVwPXtKu5jixikeawKrkebdMxt0Vr+5m7VbFA5+UbPS+d4zCzQWtJTizSoCa0a51M/OIAZ2VdqzlbkjIxVnXaCf/thyGXhV7I3oySNCW1+1vrzZJw1+I9DknsvEYEIwAP/Q4YNgUzFDp8H3xywMaUakiP3QLFolI9X07evXYjtzQrWY/covUWFEpZblwyReRGmamrXRKn8fPJeLnP7QeAd4QrqW+dUlCWUBq4mi3TAQaF+llPDfUjMlBOS5juCVIgR/XLeL5d4+QUNNp4H80TodfVumh7qXXXEbXV6ygeuSHx58HPiB+NgpDmpS4om+4QZcQHGWu83zGCQtKmirlvXXIBBgXfad6c8lGnQCh43gyC4ffEn63py8Uw0EfFH4mvncOwE4RaWN78U2CGUIsZLrzyEacF+W1LyYBgs3XXmWu9nxchl1UqmS8p9uDXtKsZ/qwD5PaSTWvYXLxS9LOFO4lL/TeEjTj/TR9IYhCW5Rtdz/0DYVVibe8+H4mwEQc0S3mrKJZ0M1FfHMvpJ4TiAW/MGhi3pUMhPkxIn0zDYXdUSwgLjAJkFjQLyVr9snGm5Y6Ybq00ZgUCKquZLl1jcSMBf/1eXaJREsXKmR4dk6RDxevJby9lB8HkFEr8Lr2zEefkathPSMNwRtT6SB/dU5FWZb4p6foFF1aG9f+di6g3lfdEq5i+nPYRlpUKPe+MQ+GXFE9+6HolYHHjZUr9L+2TsXaxaSnujVNgVjRP6mzvlpNlR/m6HA5XJnSToM48ew2SAXexGCt8WfNQFpUKfWvIFjSzob0v6UzM8oFn1A9rTNkjQXckeywfzJLxhrQKjc6NsmWj4A/bf1/9QwDX8a8Jnz0ToYYkbhlvLRaC8nDbqI/M41YBYil4CY8s40UndE/8Oq3npXIUCxgqKAaV0tUqCb55pedhwnoK+I6ZghAnFZtNjl2S0TZB+yi+3MZkBvXKWS9aRHPRZAR7KMuMY5UHpKqJnj2GEUcUujm/XRKVxHfIy12ZFxVFcqX6OM85YnF3tUs9Ho0y4Pdkes3sfkGSQ1RLXkhLFFAAN1RfiC48I4F2sWvYPm0n8HZFy7hq2NfVVmW8/g3vcGLxhjTaGTsPAhDHNDuojqXcb7ex6wiP7ddQF1INb+lsreKEJrRqSF/MYtBHBArZi/xS0GbUC/neDbYiwXId7g7enQoPiLRfCK/NE6EHhEs57qgjobeUi4gPTWM3kdcNaKjrvRNwRzQrqb/9hxD25Pq5TtxHJUf1W6nqLfTnAVMqC528/ZIQJ1TfKs5MQ/FSFetpLtyj0ZeQf3n7b0UnYDQVi2g+zadEpkEL6f/8goD3hvpsqklgtLKxngm4ajQnhybxn4g7DFJR14XbWFrptjKWdQpon9zjdTNU2v5NO9UgkIflCrEBYpfxB5WLrM5cQrB2tErdahnisaZkOUqav1Ey9balmkk7DXMxw2UOyD4NtmFW1bv8O8+joPfznd9dfXwzwMfVb2mfGSLBkxeqCT8dErC3XWTWX6lTESFyHV86Ti3i4IdlOjlLLZNRJjVK+LpsMmGjRJs577zjV3FzXTxKT61jEdeFGz0tHYIhlzQLGF54gwAWBerIfxmld9FHemq5XpmDYTZF67lOWRKg5zH/TOuYpkTXNP9Y3vpBN9EklIvpDrnHY9cEGs1v7KYRV3Q6/I9tUpXGNAsY7Wv19kcCpIrZX32T4aPBr608/ALRNjULve9d85SXROqPOStE5EGHJMv5v4138GcFO8wKHRLQN2TbCQ5NIuVXZVlvGV9zE5W2NWttbxzDkReFbslenaK0J8UfQPHDU2DXQw2uKaRirGQmxas5ntkigXaEGkj+vVbEhIVb+S/twhEVYw0fnq5c9iC3NP8Ij613YFY06q3/LKLV5yRLCMu4IUfx01l5SP9NI0FzZDt5Pq03EYaUCrxu7HOR1jEOmU7N4WZxgy5KaU5ctyAXlPt9ji2SkMclqqlO3NdAx6XbCQurBcZQVQT76MuNY3CWwc+tqz+CkEP3Kwne3AKBl6FaqbgLYQdndhXqbY9NkiX2ZQs9Ht0TENaVSpkrTdPRlwUKm405lDRANoAqGd48J/AH1Gvp71jX8VbQiX1PrTPBlmGtr6m7JkMxR3GLuYsMs6HTZDo47snzEKbVD0mvmJMg06ItvimNHNM0JxRvjSws90VHJDr4X20isHcEefneDGJx5Uacu19//ZKB1xQvLFsO43A2JWqJztmGgKfEj8ivrMPn8HOdiKyu/KOQY2WLqe/JR9TmNOu5+gkgVWSlOmkaLUU2QDe+SslPCYPRhzWvzY198jFWlatMLe3yYDa0C2ibq1RmMDS0e+kLjaNwM/WrmSscU1Ej9Lp4X80T8P67Vb2pSyXnwkbl62mfvaI192V6Gf4M4gG2NG6Ir83zMcckr64pu1FxcCelC9lrbYOh5oUrSf6oE+BWFHq5r5kmtZIG3Ts5GlIWoVbUzyn/6fJhB3ReyH6NMjTChnu5juiScHajnB5NfJyz8HOFui0P6SOxl/SKiV9sksRD5Hotz93SMOVjLT9Ov/1TZYZVej3/HUOQJpReGd48QnDHENs5zngjx/ASPDxJj+wTcAchCyne7TNUIhd76U7N83F2Ycrof311R/FTPkq5ntzSZWeUvynvnDbBJoR+aV7ds/HjIL+cDOvlYwI1ZfqJb91yVQcV2sn/LJJU8/da3I+t0pXEAb4KeL/xJ0a2Rfq4z72T4MX1GlgunFY0V9ALuL9sc5CmEA4LSlsUUKHXJBs8i20X8VeUbxhe+BMBNwCL2b49ggAWtV2ODS+2YoFGZB8MzLnQEXe1Sjj+SfLgN7HrCC68c5DXsy1vTXxss1CThWs4T+2zQFMUquk7+UblkqBO2T75UtDwRz3fLp6N4wCzJCuI39zTEZLEDhqefQJgl9TrfJ/cc2Zhc1xI/K+sE7HWNeq9Ls3jAYIU+2iOeILhFiTKWQoslecgIy6uqv6t1yGn9Yodjh2DwEIUuuh+XNMQFqTKbC+7BHdQUETLSX6sYzFXESvJfo321BbEnihvHWIhhwFaGbmPNDdn0qTKqXst8kX2VZpd+ujWMoYwKln/DIfD90ULThmrNcRB10ULPS/tEtFjhQvp6h1TcPcQi9m+PIOxRhTpizsqIwahhuV6Gf/thyDH5U7JLp3jQHbB61jv/GIAxudsTxhITEPhR9QPaf8dd4GXcMrpTthiEHcFCkiODaLAlYcZy10OLeYixgQ6OL990lUW1SqprigiUbNFq0kLXVPzYXOdPEhPTWeB93W7rS7N40ASFCs4nxzX4deRLpvKLeX3dQOau+2+rZJBMwXvKf+d4oQWBRtZXtzHpPQVT5wOizWXUUUAjhmbrBIxJ1V7uCs5ZjN35UrJ/31yZGKVetjp7zWHZofF6x2P3QcBZmGvrT7s4lBiQYk9zCzC4HYku5/dO5REQDdQKsmvOQKwB5UrTM8dM6FXEG/qfi0SwabF+W95+gKiYUY1y3krDePBdiWamToc8jDHtXu4O82jYKfzvWcnc92XsAeVy90PvXLBd4QLLB684wB2tTpdzolSofGiPU8vfhmy4XdV++3+bQNwUsT6iR44I4G3tdsIy10TJ3ATXTyMr6zDxSYli60vTZNh8hVrqU54g/GH9ZqJH7mlF8HjLq6Neg7zdWcU232PjeOEFoUeaL/JJ0D3lKtJfpsxNnEgRZuov8kjgfMRKRgrHEIBI/SK2cvtYoGWcVpIiTth43Rm9Jp5nk0z0afEz2kuDAKBJ1AruK/cEwSWFDsfPTpUREBHJMvYbz1TFSfFeon6HDJkZqSbCQoZwoG2YawuSf9yIrFmtUu5PjnyUKeUWpwfXQZg9tHqCF9dp1D3U4x/jX0MV7A2tZ9of31yoTMViphPbUYgVxWqiFqdwxVFR/kt6k/dQ3FHYWvZ753XYFZEThjOfPLV53TLCFtcM9dxo+mcSju9YwHWNXt4a4zz4ZIVK3iffEOlRlXb+QothZZxh3rKuX9N0hVn9Z8pHin248fELqwOvSNRhvTKbAoI1IMhRIS66R/fsyUiUQs9uhnWNNPUO6mPLVIx19XK2U1OkSQ2xvG6WZ5tMnHmsYvpDogSATdEepmu2NLgxzV6nzl/BSEg9pW/iA88AzE2FTtczixC0Sa063l+zILFVrVJbQgrYjJxRtSjB2CcxyF2Ff7JXkzDJMKGq8hO+JNxdjJZPkn8GKKAN1V/aX8N08VmNJspTz0mIcaV2umaeXP1YNcdP75f/IJzF2FOrd+ZVmQy4N45r+0iQfekyogPrMeCxRBN+Lmf6CKh1hQ/+F/cQ0TGxAu4Ov3S5UeVm6gaLeV2cRe+SplO7UNxVkWrbY9MhsNnNaqID60TsG/qlMkbq5RH5XSUu4ivHcM1B2XPi69MklEjEGloD7xihcflSx2pi8RH9tZFzijP2WNBp+XaKUooM8U30Aq5L12C8MXEb4rNG7GlRZOQ76lP/eOxt2UZiIo5t9IDAK8tboxDkZY1TX55m4KmhBIHW3kvncMxQ2Qa2R5M01Qn9bpoi8zjoLdDGT5JiEyzVCbVyylfzeOQR0SOGC8MsyCXBN7ZXnlRQTBDTZ+e3rlWIselPwmPPMMwZtWOGT6cU7XnVfucniyjtiUzXPlIXoxzxSf0Tz0uvZcRhpRKbG49o7VHlUrNXw01F7BHe0uJTt3nxUbROp2vXdLRRyWo+GqoR2BjEZ4cC29FV5GUBDtYXR1nRKPXTs1L2OJBlvSqOG/8AkE2cX+Niiu0JyYSpJp5T31yMaYRihlOLVYRBzVuiL+t41DntHvrrTp14QAjtBsJf12zYcfxaim+jVPA5nTP6b69pnVUMaxPaWojcrFyJMupfknysXYxG7gPXcLkJ4TLub+dp1FnI3x7CVy94zQn5To5zrwXgXY0nhh/beJwwwFrDQ8pchFhcmw/LN7pl4Wnkb4MqwlHQXZU+llujFARo2F/6vooB2NBYox4iL9cMsG3le/ci6+DgCZAGvg+3YMhEtSbqQ5ppZfRV3qKWc69ZyAnheptj13jkNZR+jmvjRJhk8S7SM8fZXdQNFQ7eRtJI3HnsSrJ70jC0OeFXihP/HORltFfPO1rdRbnckG5aQ+8VwHH5XpZT/gTUXYwKkkfPEMkl0TL62mLVSFBk7VrCXttUpG3xTv4/kj30bLlP8l+HdPAZnc9KxyvUvZ0s0Gv7U9cciFHdfrZXo0ChAMhyAhfmJBSZcdtD/mtTFNQd2RvaZ7JI5VmNJoI2/1jAHfFiokaWVIA8Cc8T/7fmbJRFkU6Pf/Nd2FW1VpN/nzCxeekL8mefNNXBdcP6QyvPDPFJ3XK2X+dIoTHZAtpLnzH4SZEqs1e/VWGcYJOrohq7DcBV8XqeL8/goQzsdrc+4iXZBPk+8jP6/XXc+QAjhwN6EdFw9V6CG/c0vAGtPrYa8jm8oYVDilpegRDdgeFKulLLBMQwyWbSQ4sUuEWNG6J/y2TkbNVat85+mUkQCdFeqgbiQEBx0T/GNocUtD25E/oDl3T1VdVXE+IP3JysVIku6meefJhB3ReyV6dpmEW1du4P4iSYLbjOT9JjB2XVAZR6t0vzeOQNiSYiFvZxgAzME9d6llycCBj/R+eX+0i0WMAzyq/rddh1pT6Wa9EDI52cNvYr2xyllUzHZgMry1itSYFWrnbjXIwkhU7qH7oZ+NmhVp5Kizll/FHelqJT3zHICeFq/2PnfLwQhXuab7d8mTXhGsJG6uFxkV1BLsIe41z8Ed1eq1vDbIBgxBL+14w=="
};
