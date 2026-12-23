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
  "encodedSolution": "dd1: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"
};
