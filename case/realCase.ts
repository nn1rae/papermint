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
            "text": "Varnwick Digital Systems Ltd (UK Co. No. 19294038; Registered Office: Floor 3, 28 St Paul’s Square, Birmingham B3 1RB)"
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
      "title": "Varnwick Digital Systems — Governance & Site Operating Structure",
      "subtitle": "Headcount, Site Split & Reporting Lines (Q4 2026)",
      "categoryLabel": "ORG CHART",
      "date": "01 Oct 2026",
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
            "text": "Routine checks PASSED: Modern Slavery Act statement, £10m Cyber & PI insurance certificates (valid to Sep 2027), and ICO fee registration verified by Procurement"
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
      "title": "Companies House Charges & Governance Extract (Co. 19294038)",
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
      "look": { "skin": 1, "hair": "side", "tone": "grey", "top": "suit", "colour": "navy", "lines": true },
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
      "bio": "Solicitor serving simultaneously as Company Secretary, Head of Legal, and acting DPO since March 2026.",
      "openingLine": "I’ll answer strictly from our executed filings and statutory registers—I have no interest in stretching representations that could come back on me personally as DPO.",
      "defaultPinReaction": "I have nothing to add on that item. The document will have to speak for itself.",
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
            "d14-s02-c02",
            "d14-s01-c01"
          ],
          "reaction": "Alistair did not show me SAQ-2026 [GV-01] before signing. Claiming BLY-27001-2025-4419 covers ClaimFlow software engineering or cloud hosting directly contradicts Section 2 of our own Statement of Applicability.",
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
      "look": { "skin": 4, "hair": "short", "tone": "black", "top": "jumper", "colour": "green", "specs": "round" },
      "slotCost": 2,
      "bio": "Designed Varnwick’s Tarnbrook Cloud topology, HSM key hierarchy, and DR runbooks out of Bristol.",
      "openingLine": "I’ve got half an hour before a kernel maintenance window. Ask me about the actual plumbing—I don’t do sales gloss.",
      "defaultPinReaction": "I’ve nothing to add on that one. Ask me about the plumbing and I’ll give you a straight answer.",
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
      "bio": "Maintains the Bristol CI/CD build enclave, SBOM manifests, OCR worker pipeline, and vw-bacs-syncd client binary.",
      "openingLine": "Hi. If you’re asking about build pipelines, binaries, or OCR workers, I keep exact logs so nobody can rewrite history later.",
      "defaultPinReaction": "I’ve nothing to add on that one. If it was built or released here, it will be in my logs.",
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
      "look": { "skin": 2, "hair": "crop", "tone": "brown", "top": "polo", "colour": "black", "extra": "lanyard", "face": "round" },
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
