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
          "reactionContextLabel": "INT · Alistair Kelloway confronted with Bractonparse Evidence"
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
          "reactionContextLabel": "INT · Alistair Kelloway confronted with ISO Scope Exclusion"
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
  "encodedSolution": "dd1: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"
};
