import type { CaseDefinition } from '../src/engine/types';

export const REAL_CASE: CaseDefinition = {
  "id": "varnwick-claimflow-2026",
  "title": "Nineteen Days Behind",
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
            "text": "Friday 16 October 2026 at 17:00 BST: the Trustee Risk Committee can approve or reject on the day. A conditional approval is outside its powers and goes to the full Trustee Board, which next meets on 10 December 2026. Live cutover is booked for 23 November 2026, and the next free cutover date is 15 March 2027."
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p01",
          "contextLabel": "MEMO-01 · §1 Operational Driver",
          "text": "Manual processing of bereavement lump-sum and ill-health early retirement claims is currently averaging 19 working days against our 5-day Trustee service pledge. About 40 bereaved families are waiting on any given day, and some have borrowed to pay for the funeral. Transformation Director Crispin Hathersage has selected Varnwick Digital Systems Ltd (£420,000/yr, four-year term) following a three-vendor commercial tender."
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
            "text": "Does automated scanning cover all internet-facing gateways and document-parsing workloads, including third-party libraries, and are they free of unresolved Critical or High vulnerabilities (CVSS >= 7.0) older than 14 days?"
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
          "text": "No action is required from GRC on Varnwick’s employers’ liability insurance, ICO fee renewal, or Modern Slavery Act statement; my paralegal verified those filings this morning. Varnwick has also signed our standard contract schedules without changes. They bind every supplier: any recovery test more than six months old is repeated before go-live, any component that a scanner cannot read is reviewed by hand each quarter, and certificates are extended to every site we rely on within twelve months. If a schedule is missed, we may walk away without a fee."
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
      "title": "Bastion, Cloud IAM & Support Console Audit Log Extract",
      "subtitle": "Privileged Session, KMS Quorum & Log Daemon Events (uk-lon-1)",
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
      "title": "Regional Failover Exercise Review (uk-lon-1 → uk-man-2)",
      "subtitle": "Internal Bristol SRE Engineering Review — Exercise Date 26 March 2026",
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
      "title": "RE: Handwriting Trial TR-412 — Bractonparse",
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
          "subject": "Handwriting Trial TR-412 — Bractonparse",
          "headerPin": {
            "pinId": "d15-m01-h",
            "contextLabel": "MAIL-15 · Msg 01 Header",
            "text": "From Elowen Stannard to Imogen Hatherley, Cc Alistair Kelloway (01 Oct 2026 16:12 BST)"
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
          "sentAt": "02 Oct 2026, 09:28 BST",
          "subject": "RE: Handwriting Trial TR-412 — Bractonparse",
          "headerPin": {
            "pinId": "d15-m02-h",
            "contextLabel": "MAIL-15 · Msg 02 Header",
            "text": "From Imogen Hatherley to Elowen Stannard & Alistair Kelloway (02 Oct 2026 09:28 BST)"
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
          "sentAt": "02 Oct 2026, 10:05 BST",
          "subject": "RE: Handwriting Trial TR-412 — Bractonparse",
          "headerPin": {
            "pinId": "d15-m03-h",
            "contextLabel": "MAIL-15 · Msg 03 Header",
            "text": "From Alistair Kelloway to Imogen Hatherley & Elowen Stannard (02 Oct 2026 10:05 BST)"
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
              "text": "With PDF parser fuzzing and white-box dependency review kept outside Cragmoor’s two-day scope, nobody outside has looked at our own C++ PDF library inside ocr-triage-prod (ticket SEC-419). We fixed the June flaw in it by hand. Our standard monthly scan profile skips internal branches, so I’ve put the next hand review of all three in the diary for 28 October."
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
      "description": "Raw authentication, role, HSM rotation, and data-export events from uk-lon-1 production.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-13",
      "title": "Manchester (uk-man-2) DR Failover Exercise Review",
      "providerName": "Varnwick Platform Ops",
      "description": "Engineering review minutes and timings from the latest London-to-Manchester regional failover test.",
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
      "description": "Governance committee minutes covering FY2026 cloud infrastructure spending, the exercise calendar and questions from the investor observer.",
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
          "response": "We run from an approved bid-response library so sales doesn’t bottleneck engineering every week. I had two answers read over by Bristol and ticked the rest from the library. If a date or a detail has moved on since, tell me and I will correct it in writing.",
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
            "d11-e06"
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
            "d14-s02-c02"
          ],
          "reaction": "Every growing SaaS vendor certifies HQ governance first and rolls R&D hubs into later cycles. Our Bristol engineers still follow the same company policies.",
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
            "d13-a03-e01"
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
            "d15-m02-p01"
          ],
          "reaction": "I know those entries. The scope field says synthetic, and I checked the file myself. If a real medical report had gone to Virginia, you would have heard it from me and so would the ICO.",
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
          "response": "Yes. When we did it for real we were back in one hour 46. Manchester has its own warm nodes, and its own HSM partition, so it can open the keys without London. It was a cold morning and I had promised everyone bacon rolls. I’m itching to do it again, but Tarnbrook has the floor up in Manchester until November.",
          "responsePinId": "p03-q01-pin",
          "responseContextLabel": "INT · Rohan Pendlebury on Manchester DR & HSM Quorum"
        },
        {
          "id": "p03-q02",
          "prompt": "Who holds administrative privileges on adm-bastion-lon01 and the uk-lon-1 production cluster outside your Bristol team?",
          "response": "Nobody. Eleven of us in Bristol, each with a hardware key. The lender’s man can open the board papers folder, and that box can’t even see the production network.",
          "responsePinId": "p03-q02-pin",
          "responseContextLabel": "INT · Rohan Pendlebury on Ostervik Access"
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
          "reaction": "One hour 46, yes. That was March, before the clocks changed. September’s run was moved to 4 November because of the switch work, so March is still the last one. Whoever filled in that form should have asked me for the date.",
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
            "d18-r01-c05"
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
            "d15-m01-p02"
          ],
          "reaction": "That’s the trial set. Look at the scope: ocr-lab-synthetic. The one on the 11th is a job that I forgot to switch off. The firewall had already shut, so it sent nothing.",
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
          "response": "Contract signature is slated for Friday 16 October, and live migration for 23 November. If it is safe, I need a yes. A yes with conditions has to go to the full Board on 10 December, and then we have lost the slot and it is March. Our Trustees won’t sign over something that can’t be fixed, and they would be right.",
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
      "openingLine": "Look, I’ve only been here seven months, and I write everything down in REG-20 so nobody can say SecOps hid anything.",
      "defaultPinReaction": "That log line or scan record is genuine—pulled straight from our tooling without edits.",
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
          "prompt": "Does your \"0 Critical / 0 High\" scan table in REG-09 cover custom-forked packages inside ocr-triage-prod?",
          "response": "No, and I put that in the header because I didn’t want anybody to think so. The profile leaves out anything ending in -vw. That’s three packages, and one of them reads every PDF. We check those by hand each quarter. The fix for this year’s flaw is in, and I tried the bad file myself.",
          "responsePinId": "p06-q02-pin",
          "responseContextLabel": "INT · Brynley Ashworth on the Scan Filter"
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
            "d19-m02-p02"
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
  "encodedSolution": "dd1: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"
};
