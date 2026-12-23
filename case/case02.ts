import type { CaseDefinition } from '../src/engine/types';

export const CASE_02: CaseDefinition = {
  "id": "keldmoor-weirpulse-2026",
  "title": "Keldmoor WeirPulse Telemetry & KM-G42 Gateway Onboarding",
  "clientOrganisation": "Fenmere Water plc",
  "clientSector": "UK Regulated Water Utility & Critical National Infrastructure (NIS OES)",
  "supplierName": "Keldmoor Telemetry Ltd",
  "proposedService": "Cloud smart-meter telemetry, leakage analytics & Priority Services outage-dispatch SaaS (WeirPulse v3.6) with 142 ruggedised KM-G42 cellular/LoRaWAN field concentrators",
  "dataHeldSummary": "641,200 East Anglia household meter records (UPRN, postal address, consumption) including 98,400 Priority Services Register (PSR) UK GDPR Art. 9 Special Category medical-dependency profiles, plus live reservoir & pumping-station telemetry",
  "contractValueSummary": "£610,000 / year (5-year AMP8 framework · £3.05m total)",
  "decisionDeadlineSummary": "Friday 13 Nov 2026, 17:00 GMT (5 working days · 15 slots)",
  "briefLeadText": "Water Operations wants Keldmoor Telemetry signed by Friday 17:00 so we can hit Ofwat’s January 2027 AMP8 leakage target and avoid a £1.4m regulatory penalty. Their tender pack, ISO 27001 certificate, and Q3 vulnerability summary look spotless—yet we are putting 142 of their concentrator boxes onto our pumping stations and entrusting them with 98,400 vulnerable Priority Services households. Spend your fifteen slots wisely and give the Risk Committee a decision that holds up under DWI and ICO scrutiny.",
  "managerName": "Briony Pendergast",
  "managerRole": "Head of Cyber Resilience & Third-Party Assurance",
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
      "name": "Fenmere Water HQ",
      "kindLabel": "CLIENT · NORWICH",
      "city": "Norwich, UK",
      "summary": "Whiffler House cyber resilience desk, OT architecture team, and AMP8 water operations hub.",
      "tileAccent": "mint"
    },
    {
      "id": "place-02",
      "name": "Keldmoor Corporate HQ",
      "kindLabel": "SUPPLIER HQ · SHEFFIELD",
      "city": "Sheffield, UK",
      "summary": "Kelham Wharf House executive, legal, commercial bids, InfoSec, and cloud SRE offices (38 FTE).",
      "tileAccent": "ultraviolet"
    },
    {
      "id": "place-03",
      "name": "Fossgate Works Lab",
      "kindLabel": "FIRMWARE & OT · YORK",
      "city": "York, UK",
      "summary": "KM-G42 embedded firmware engineering, hardware burn-in bench, and cellular APN bastion (19 FTE).",
      "tileAccent": "amber"
    },
    {
      "id": "place-04",
      "name": "Lydgate Sovereign Cloud",
      "kindLabel": "HOSTING · SLOUGH & NEWPORT",
      "city": "Slough / Newport, UK",
      "summary": "Primary uk-slh-1 Slough production tenant and uk-npt-2 Newport South Wales standby DR vault.",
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
    "doc-09",
    "doc-10"
  ],
  "documents": [
    {
      "kind": "brief",
      "id": "doc-01",
      "code": "MEMO-01",
      "title": "Third-Party Risk Assessment Instruction: Keldmoor Telemetry Ltd",
      "subtitle": "Pre-Contract Assurance Brief — AMP8 Smart Metering, Leakage & Priority Services Dispatch",
      "categoryLabel": "INTERNAL BRIEF",
      "date": "09 Nov 2026",
      "author": "Briony Pendergast",
      "fromRole": "Head of Cyber Resilience & Third-Party Assurance, Fenmere Water plc",
      "toRole": "Senior Third-Party Risk Analyst (Norwich Risk Desk)",
      "metadataRows": [
        {
          "label": "Client Entity",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Brief · Client Entity",
            "text": "Fenmere Water plc (Company No. 02418903) — statutory UK water & sewerage undertaker, Whiffler House, Norwich, NR3 9ZZ."
          }
        },
        {
          "label": "Regulatory Regime",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Brief · Regulatory Regime",
            "text": "Designated Operator of Essential Services (OES) under UK NIS Regulations 2018 (DWI / Defra & NCSC CAF); Ofwat AMP8 leakage framework; UK GDPR & Data Protection Act 2018 (ICO)."
          }
        },
        {
          "label": "Assessed Supplier",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Brief · Supplier",
            "text": "Keldmoor Telemetry Ltd (Company No. 11840295), Kelham Wharf House, Sheffield, S3 9ZZ (57 FTE across Sheffield HQ and York engineering lab)."
          }
        },
        {
          "label": "Proposed Service & Scope",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Brief · Service Scope",
            "text": "WeirPulse v3.6 cloud telemetry, leakage analytics & Priority Services outage-dispatch SaaS, paired with 142 ruggedised KM-G42 cellular/LoRaWAN field concentrators at Fenmere pumping stations, booster sites, and treated-water service reservoirs."
          }
        },
        {
          "label": "Personal & Operational Data",
          "valuePin": {
            "pinId": "d01-p05",
            "contextLabel": "Brief · Data in Scope",
            "text": "641,200 East Anglia household meter records (UPRN, postal address, consumption) including 98,400 Priority Services Register (PSR) vulnerable-customer profiles carrying UK GDPR Art. 9 Special Category medical-dependency flags (home dialysis, oxygen concentrators, mobility impairment), plus real-time reservoir pressure & pump telemetry."
          }
        },
        {
          "label": "Contract & Decision Deadline",
          "valuePin": {
            "pinId": "d01-p06",
            "contextLabel": "Brief · Value & Deadline",
            "text": "£610,000 / year (5-year AMP8 framework · £3.05m total). Risk Committee decision required by Friday 13 November 2026 at 17:00 GMT."
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p07",
          "contextLabel": "Brief · Commercial Pressure",
          "text": "Water Operations wants Keldmoor Telemetry signed before close of business on Friday so field installation can start across Norfolk and Suffolk next month. Malcolm Bickerdyke reminded the Executive on Friday that missing Ofwat’s January 2027 AMP8 leakage reduction milestone carries a £1.4m Outcome Delivery Incentive penalty."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Brief · Assurance Objective",
          "text": "Keldmoor’s tender pack arrived looking polished: clean ISO/IEC 27001:2022 certification, a tidy SAQ signed by their CEO, UK sovereign cloud hosting in Slough and Newport, and zero overdue high or critical vulnerabilities on their Q3 summary. Still, we are putting 142 of their concentrator units onto our operational estate and entrusting them with our entire Priority Services Register."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Brief · Working Method",
          "text": "You have five working days (fifteen slots). Reading the initial tender pack on your desk is free; pulling deeper artefacts from the Data Room or booking interviews costs slots, and you will not be able to pull everything. Test the vendor’s claims against independent operational, legal, and technical evidence before recommending Approve, Approve with Conditions, or Reject."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Brief · Pilot Context",
          "text": "Rowan Kettlewell’s notes from the Bungay Pumping Station pilot are already in your initial bundle. He was pleased with the telemetry accuracy and the cabinet build quality, though a couple of remarks in his write-up caught my eye. Follow the trail wherever the facts lead."
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-02",
      "code": "SAQ-02",
      "title": "Keldmoor Telemetry Supplier Security & Governance Questionnaire",
      "subtitle": "Fenmere Water Tier-1 CNI Onboarding SAQ (WeirPulse v3.6 & KM-G42 Gateway)",
      "categoryLabel": "VENDOR SAQ",
      "date": "02 Nov 2026",
      "author": "Verity Fothergill & Samira Benkaddour",
      "respondentOrg": "Keldmoor Telemetry Ltd",
      "attestationPin": {
        "pinId": "d02-p01",
        "contextLabel": "SAQ · Executive Attestation",
        "text": "I attest that the responses below accurately and completely describe Keldmoor Telemetry Ltd’s corporate governance, WeirPulse v3.6 SaaS platform, and KM-G42 field gateway estate as of 02 November 2026. Signed: Alistair Pargeter, Chief Executive Officer, Keldmoor Telemetry Ltd."
      },
      "rows": [
        {
          "rowId": "r-01",
          "refCode": "GOV-02",
          "domain": "Corporate Ownership & Control",
          "questionPin": {
            "pinId": "d02-p02",
            "contextLabel": "SAQ · GOV-02 Question",
            "text": "Disclose any parent company, controlling shareholder (>25% voting rights), foreign state affiliation, or third-party investor veto rights affecting UK critical-infrastructure contracts or data governance."
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · GOV-02 Response",
            "text": "None. Keldmoor Telemetry Ltd is 100% independently UK-owned and founder-controlled (Alistair Pargeter holds 74% of ordinary shares). No foreign parent, state-linked entity, or external investor holds voting control or veto rights over governance, CISO appointments, or UK utility contracts."
          },
          "commentaryPin": {
            "pinId": "d02-p04",
            "contextLabel": "SAQ · GOV-02 Notes",
            "text": "Minority institutional growth investors hold non-controlling preference equity with standard financial reporting rights only."
          }
        },
        {
          "rowId": "r-02",
          "refCode": "GOV-04",
          "domain": "Independent Assurance & ISO 27001",
          "questionPin": {
            "pinId": "d02-p05",
            "contextLabel": "SAQ · GOV-04 Question",
            "text": "Confirm whether your ISO/IEC 27001 certification covers all UK offices, cloud operations, and hardware/firmware engineering facilities supporting the proposed service."
          },
          "answerPin": {
            "pinId": "d02-p06",
            "contextLabel": "SAQ · GOV-04 Response",
            "text": "Yes. The entire WeirPulse v3.6 SaaS platform, KM-G42 gateway engineering lifecycle, and all Keldmoor UK operating sites are independently certified to ISO/IEC 27001:2022 under UKAS-accredited certificate LCA-27001-88412."
          },
          "commentaryPin": {
            "pinId": "d02-p07",
            "contextLabel": "SAQ · GOV-04 Notes",
            "text": "Certificate issued by Linton Conformity Assessment Ltd, valid through March 2027. Surveillance audit completed cleanly in Q1 2026."
          }
        },
        {
          "rowId": "r-03",
          "refCode": "DPR-01",
          "domain": "Data Residency & Sub-Processors",
          "questionPin": {
            "pinId": "d02-p08",
            "contextLabel": "SAQ · DPR-01 Question",
            "text": "Will all Fenmere customer records—including UK GDPR Art. 9 Priority Services Register health flags—remain strictly within the UK, and are all sub-processors disclosed with Art. 28 DPAs?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · DPR-01 Response",
            "text": "Yes. 100% of customer, metering, and Priority Services Register data is stored and processed exclusively within the United Kingdom. Only two sub-processors are used (Lydgate Cloud Infrastructure Ltd and FarrowRelay Communications Ltd), both UK-based with executed UK GDPR Art. 28 DPAs. No restricted international transfers occur."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · DPR-01 Notes",
            "text": "See Schedule of Authorised Sub-Processors (REG-07). Analytics and leakage forecasting execute strictly within our Slough tenant."
          }
        },
        {
          "rowId": "r-04",
          "refCode": "DEV-03",
          "domain": "Firmware Provenance & Code Signing",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · DEV-03 Question",
            "text": "Describe how KM-G42 field gateway firmware is built, verified for third-party components (SBOM), and cryptographically authenticated before over-the-air (OTA) deployment."
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · DEV-03 Response",
            "text": "All KM-G42 firmware images are compiled in-house at our UK engineering facility, accompanied by a complete CycloneDX SBOM, and cryptographically signed via our offline HSM key (KM-FW-ROOT-2025). Field gateways enforce strict signature verification prior to installation and reject unsigned binaries."
          },
          "commentaryPin": {
            "pinId": "d02-p13",
            "contextLabel": "SAQ · DEV-03 Notes",
            "text": "Governed by Secure Firmware Development Standard KM-SEC-014 v2.3."
          }
        },
        {
          "rowId": "r-05",
          "refCode": "IAM-01",
          "domain": "Web Portal & Admin Authentication",
          "questionPin": {
            "pinId": "d02-p14",
            "contextLabel": "SAQ · IAM-01 Question",
            "text": "How is administrative and customer access to the WeirPulse web portal and cloud console authenticated?"
          },
          "answerPin": {
            "pinId": "d02-p15",
            "contextLabel": "SAQ · IAM-01 Response",
            "text": "All WeirPulse administrative and tenant operator accounts enforce phishing-resistant FIDO2/WebAuthn hardware-key MFA integrated with corporate Entra ID SSO and role-based access control. Password-only authentication is blocked."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · IAM-01 Notes",
            "text": "Verified annually via CREST grey-box testing (current engagement commencing 02–06 November 2026 with Loxley Security Testing Ltd)."
          }
        },
        {
          "rowId": "r-06",
          "refCode": "IAM-05",
          "domain": "OT Field Gateway Access & Isolation",
          "questionPin": {
            "pinId": "d02-p17",
            "contextLabel": "SAQ · IAM-05 Question",
            "text": "How is administrative shell access to deployed KM-G42 field gateways controlled, rotated, and network-segmented across pumping stations?"
          },
          "answerPin": {
            "pinId": "d02-p18",
            "contextLabel": "SAQ · IAM-05 Response",
            "text": "Every KM-G42 concentrator uses unique per-device credentials with MFA-gated ephemeral SSH certificates tied to corporate SSO so leavers lose access immediately. Cellular APN policies enforce strict hub-and-spoke isolation; gateway-to-gateway lateral communication is blocked."
          },
          "commentaryPin": {
            "pinId": "d02-p19",
            "contextLabel": "SAQ · IAM-05 Notes",
            "text": "No shared static root credentials exist across deployed utility hardware."
          }
        },
        {
          "rowId": "r-07",
          "refCode": "NET-02",
          "domain": "Encryption in Transit & At Rest",
          "questionPin": {
            "pinId": "d02-p20",
            "contextLabel": "SAQ · NET-02 Question",
            "text": "Confirm encryption standards applied to web APIs, telemetry ingestion, and customer databases."
          },
          "answerPin": {
            "pinId": "d02-p21",
            "contextLabel": "SAQ · NET-02 Response",
            "text": "All external HTTPS and MQTT telemetry channels enforce TLS 1.3 with mutual certificate authentication (mTLS); legacy TLS 1.0/1.1/1.2 fallback is disabled at the ingress edge. Production databases in Slough use AES-256-GCM encryption at rest."
          },
          "commentaryPin": {
            "pinId": "d02-p22",
            "contextLabel": "SAQ · NET-02 Notes",
            "text": "Verified continuously via automated TLS edge policy checks and CREST testing."
          }
        },
        {
          "rowId": "r-08",
          "refCode": "BCP-02",
          "domain": "Disaster Recovery & Regional Failover",
          "questionPin": {
            "pinId": "d02-p23",
            "contextLabel": "SAQ · BCP-02 Question",
            "text": "State your contractual RTO/RPO for WeirPulse, secondary UK region architecture, and frequency of live failover testing."
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · BCP-02 Response",
            "text": "We guarantee a 2-hour RTO and 15-minute RPO via active-standby failover from Lydgate Slough (uk-slh-1) to Lydgate Newport (uk-npt-2), with independent regional key management and semi-annual live failover exercises."
          },
          "commentaryPin": {
            "pinId": "d02-p25",
            "contextLabel": "SAQ · BCP-02 Notes",
            "text": "Immutable object-lock backups replicate asynchronously to Newport every 15 minutes."
          }
        },
        {
          "rowId": "r-09",
          "refCode": "LOG-04",
          "domain": "Security Logging & Continuous Monitoring",
          "questionPin": {
            "pinId": "d02-p26",
            "contextLabel": "SAQ · LOG-04 Question",
            "text": "Confirm central SIEM log retention duration and whether both cloud workloads and deployed KM-G42 gateways forward security telemetry."
          },
          "answerPin": {
            "pinId": "d02-p27",
            "contextLabel": "SAQ · LOG-04 Response",
            "text": "All WeirPulse cloud services and deployed KM-G42 field concentrators stream tamper-evident authentication and operational security logs to our central SIEM with 365-day immutable retention, aligned with NCSC CAF Principle C."
          },
          "commentaryPin": {
            "pinId": "d02-p28",
            "contextLabel": "SAQ · LOG-04 Notes",
            "text": "Cold log archives are retained in Lydgate S3 object-lock storage for forensic review."
          }
        },
        {
          "rowId": "r-10",
          "refCode": "VUL-02",
          "domain": "Vulnerability Management & Patching SLAs",
          "questionPin": {
            "pinId": "d02-p29",
            "contextLabel": "SAQ · VUL-02 Question",
            "text": "State remediation SLAs for Critical/High vulnerabilities across internet-facing infrastructure and confirm whether any overdue Critical/High findings are currently open."
          },
          "answerPin": {
            "pinId": "d02-p30",
            "contextLabel": "SAQ · VUL-02 Response",
            "text": "Critical vulnerabilities (CVSS >= 9.0) are remediated within 7 days and High vulnerabilities within 14 days across all internet-facing services. Zero Critical or High vulnerabilities older than 14 days are currently open."
          },
          "commentaryPin": {
            "pinId": "d02-p31",
            "contextLabel": "SAQ · VUL-02 Notes",
            "text": "Supported by Q3 2026 Executive Vulnerability & Patching Summary (REG-09)."
          }
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-03",
      "code": "CERT-03",
      "title": "ISO/IEC 27001:2022 Certificate of Registration",
      "subtitle": "Independent Information Security Management System Certification",
      "categoryLabel": "CERTIFICATE",
      "date": "12 Mar 2024",
      "author": "Linton Conformity Assessment Ltd",
      "issuerName": "Linton Conformity Assessment Ltd (Coventry, UK)",
      "standardTitle": "ISO/IEC 27001:2022 — Information Security Management System",
      "certificateNumberPin": {
        "pinId": "d03-p01",
        "contextLabel": "ISO Cert · Certificate Number",
        "text": "Certificate No: LCA-27001-88412 (Statement of Applicability Rev 4.1, dated 04 Feb 2026)"
      },
      "registeredEntityPin": {
        "pinId": "d03-p02",
        "contextLabel": "ISO Cert · Registered Entity",
        "text": "Keldmoor Telemetry Ltd (Company Registration No. 11840295)"
      },
      "scopeStatementPin": {
        "pinId": "d03-p03",
        "contextLabel": "ISO Cert · Certified Scope",
        "text": "Commercial SaaS application hosting oversight, customer portal administration, and UK corporate IT functions supporting the WeirPulse web service."
      },
      "coveredLocationsPin": {
        "pinId": "d03-p04",
        "contextLabel": "ISO Cert · Covered Locations",
        "text": "Certified Site(s): Kelham Wharf House, Sheffield, S3 9ZZ, United Kingdom ONLY. (No additional engineering, laboratory, or field-hardware facilities are included within this registration boundary.)"
      },
      "validityDatesPin": {
        "pinId": "d03-p05",
        "contextLabel": "ISO Cert · Validity Dates",
        "text": "Initial Certification: 12 March 2024 · Current Issue: 18 March 2026 · Expiry Date: 11 March 2027 (subject to annual surveillance)."
      },
      "accreditationNotePin": {
        "pinId": "d03-p06",
        "contextLabel": "ISO Cert · Accreditation",
        "text": "UKAS Accredited Certification Body No. 0491. Verification portal: verify.linton-conformity.example/LCA-27001-88412."
      },
      "signatory": "Clive Thwaites, Lead Certification Auditor — Linton Conformity Assessment Ltd"
    },
    {
      "kind": "policy",
      "id": "doc-04",
      "code": "POL-04",
      "title": "Secure Firmware Development, Cryptographic Signing & Logging Standard",
      "subtitle": "Controlled Engineering Governance Document KM-SEC-014",
      "categoryLabel": "SECURITY POLICY",
      "date": "19 Feb 2026",
      "author": "Samira Benkaddour",
      "docControl": {
        "versionPin": {
          "pinId": "d04-p01",
          "contextLabel": "Policy KM-SEC-014 · Version",
          "text": "Version 2.3 — Approved 19 February 2026"
        },
        "ownerPin": {
          "pinId": "d04-p02",
          "contextLabel": "Policy KM-SEC-014 · Owner",
          "text": "Samira Benkaddour, Head of Information Security & Assurance (Sheffield)"
        },
        "reviewCyclePin": {
          "pinId": "d04-p03",
          "contextLabel": "Policy KM-SEC-014 · Review Cycle",
          "text": "Annual review (next scheduled: February 2027)"
        },
        "classificationPin": {
          "pinId": "d04-p04",
          "contextLabel": "Policy KM-SEC-014 · Classification",
          "text": "EXTERNAL ASSURANCE SHAREABLE · CONTROLLED"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Firmware Build Provenance & Component Transparency",
          "clauses": [
            {
              "pinId": "d04-p05",
              "contextLabel": "Policy KM-SEC-014 · Clause 1.1",
              "text": "1.1 All production firmware binaries distributed to KM-G42 field concentrators shall be compiled within Keldmoor’s controlled UK build environment from peer-reviewed source repositories."
            },
            {
              "pinId": "d04-p06",
              "contextLabel": "Policy KM-SEC-014 · Clause 1.2",
              "text": "1.2 Every release artefact shall include a machine-readable CycloneDX Software Bill of Materials (SBOM) archived alongside the release manifest prior to customer rollout."
            },
            {
              "pinId": "d04-p07",
              "contextLabel": "Policy KM-SEC-014 · Clause 1.3",
              "text": "1.3 Production firmware images must be signed using Keldmoor’s offline Hardware Security Module key (KM-FW-ROOT-2025). The OTA client daemon (km-g42-agent) shall invoke `sigverify --strict` and abort installation on any missing or invalid signature."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Central Security Logging & Forensic Retention",
          "clauses": [
            {
              "pinId": "d04-p08",
              "contextLabel": "Policy KM-SEC-014 · Clause 2.1",
              "text": "2.1 All production cloud tiers and field KM-G42 gateways shall forward authentication, privilege escalation, firmware update, and egress transfer events to Keldmoor’s central SIEM."
            },
            {
              "pinId": "d04-p09",
              "contextLabel": "Policy KM-SEC-014 · Clause 2.2",
              "text": "2.2 Central SIEM logs shall remain searchable online for a minimum of 30 days and be archived automatically to immutable Lydgate S3 object-lock storage for 365 days to support UK NIS incident investigation."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Routine Document Hygiene & Training",
          "clauses": [
            {
              "pinId": "d04-p10",
              "contextLabel": "Policy KM-SEC-014 · Clause 3.1",
              "text": "3.1 All permanent Sheffield and York engineering personnel complete annual secure-coding and OWASP embedded-device awareness modules within 30 days of onboarding."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d04-p11",
          "contextLabel": "Policy KM-SEC-014 · Rev 2.1",
          "text": "v2.1 (Mar 2025): Updated UK NIS CAF terminology and aligned encryption standards to TLS 1.3."
        },
        {
          "pinId": "d04-p12",
          "contextLabel": "Policy KM-SEC-014 · Rev 2.3",
          "text": "v2.3 (Feb 2026): Inserted temporary transition note permitting an interim CI/CD HSM signing waiver for legacy hardware builds pending York enclave HSM commissioning (target Q2 2026)."
        }
      ]
    },
    {
      "kind": "orgchart",
      "id": "doc-05",
      "code": "ORG-05",
      "title": "Keldmoor Telemetry Ltd — Corporate Governance & Site Organisation Chart",
      "subtitle": "Executive Reporting Lines, Engineering Sites & Headcount (57 FTE)",
      "categoryLabel": "ORG CHART",
      "date": "01 Oct 2026",
      "author": "People Operations & Corporate Secretariat (Sheffield)",
      "entityHeaderPin": {
        "pinId": "d05-p01",
        "contextLabel": "Org Chart · Entity Summary",
        "text": "Keldmoor Telemetry Ltd (Co. No. 11840295) — 57 Permanent FTE across two UK sites: Kelham Wharf House, Sheffield (38 FTE) and Fossgate Works, York (19 FTE)."
      },
      "nodes": [
        {
          "id": "org-ceo",
          "pinId": "d05-p02",
          "contextLabel": "Org Chart · CEO",
          "roleTitle": "Chief Executive Officer & Founder",
          "holderName": "Alistair Pargeter",
          "department": "Executive & Finance · Sheffield HQ (2 FTE)",
          "meta": "74% Ordinary Shares · Primary Bid Signatory",
          "tier": 0
        },
        {
          "id": "org-legal",
          "pinId": "d05-p03",
          "contextLabel": "Org Chart · General Counsel",
          "roleTitle": "Company Secretary & General Counsel",
          "holderName": "Morag Finlayson",
          "department": "Legal & Privacy · Sheffield HQ (3 FTE)",
          "meta": "DPA, Companies House & Board Secretariat",
          "parentId": "org-ceo",
          "tier": 1
        },
        {
          "id": "org-comm",
          "pinId": "d05-p04",
          "contextLabel": "Org Chart · VP Commercial",
          "roleTitle": "VP of Commercial & Public Sector Bids",
          "holderName": "Verity Fothergill",
          "department": "Commercial & Bids · Sheffield HQ (11 FTE)",
          "meta": "UK Water & Utility Frameworks",
          "parentId": "org-ceo",
          "tier": 1
        },
        {
          "id": "org-sec",
          "pinId": "d05-p05",
          "contextLabel": "Org Chart · Head of InfoSec",
          "roleTitle": "Head of Information Security & Assurance",
          "holderName": "Samira Benkaddour",
          "department": "Security & Compliance · Sheffield HQ (4 FTE)",
          "meta": "Joined Sep 2025 · ISO 27001 ISMS Manager",
          "parentId": "org-ceo",
          "tier": 1
        },
        {
          "id": "org-sre",
          "pinId": "d05-p06",
          "contextLabel": "Org Chart · Cloud SRE Lead",
          "roleTitle": "Cloud Platform & SRE Lead",
          "holderName": "Piotr Stasiakiewicz",
          "department": "Cloud SaaS & Data Ops · Sheffield HQ (18 FTE)",
          "meta": "WeirPulse Slough/Newport & ETL Pipelines",
          "parentId": "org-ceo",
          "tier": 1
        },
        {
          "id": "org-fw",
          "pinId": "d05-p07",
          "contextLabel": "Org Chart · York Firmware Lab",
          "roleTitle": "Principal Firmware & Embedded Systems Engineer",
          "holderName": "Fergus MacQuillan",
          "department": "Embedded Firmware & OT Lab · Fossgate Works, York (19 FTE)",
          "meta": "KM-G42 Hardware Integration, OTA Builds & Field Commissioning",
          "parentId": "org-sre",
          "tier": 2
        }
      ],
      "footnotes": [
        {
          "pinId": "d05-p08",
          "contextLabel": "Org Chart · Board Observer Note",
          "text": "Note 1: Non-Executive Board Observer (Series B Investor Representative): Siew-Heng Low (Kalmor Industrial Holdings Pte. Ltd., Singapore). Attends quarterly Risk & Strategy Committee meetings."
        },
        {
          "pinId": "d05-p09",
          "contextLabel": "Org Chart · York Facility Note",
          "text": "Note 2: Fossgate Works (York, YO1 9ZZ) houses the KM-G42 hardware bench, cellular APN bastion (ot-jump-yk01), firmware staging server (fw-stage-yk01), and all 19 embedded/OT engineers."
        }
      ]
    },
    {
      "kind": "diagram",
      "id": "doc-06",
      "code": "ARCH-06",
      "title": "WeirPulse v3.6 & KM-G42 Production Architecture & Data Flow Schematic",
      "subtitle": "Network Zones, Cloud Regions, OT APN & External Integration Endpoints",
      "categoryLabel": "NETWORK DIAGRAM",
      "date": "22 Oct 2026",
      "author": "Piotr Stasiakiewicz",
      "revisionPin": {
        "pinId": "d06-p01",
        "contextLabel": "Diagram · Revision Block",
        "text": "Schematic Ref: WP-ARCH-3.6-PROD · Rev 4.2 (22 Oct 2026) · Maintained by Cloud Platform Team (Sheffield)."
      },
      "viewBoxWidth": 980,
      "viewBoxHeight": 560,
      "zones": [
        {
          "id": "z-ot",
          "pinId": "d06-p02",
          "contextLabel": "Diagram · Zone Field OT",
          "label": "FIELD OT & OPS ACCESS",
          "sublabel": "Cellular APN 172.24.0.0/16 · Client SSO",
          "x": 16,
          "y": 20,
          "width": 222,
          "height": 310
        },
        {
          "id": "z-up",
          "pinId": "d06-p03",
          "contextLabel": "Diagram · Zone External Build Upstream",
          "label": "EXTERNAL BUILD UPSTREAM",
          "sublabel": "Third-party binary drop",
          "x": 16,
          "y": 354,
          "width": 222,
          "height": 186
        },
        {
          "id": "z-slh",
          "pinId": "d06-p04",
          "contextLabel": "Diagram · Zone Lydgate Slough",
          "label": "LYDGATE CLOUD · SLOUGH (uk-slh-1)",
          "sublabel": "Primary Tenant · 10.42.0.0/16",
          "x": 362,
          "y": 20,
          "width": 240,
          "height": 348
        },
        {
          "id": "z-york",
          "pinId": "d06-p05",
          "contextLabel": "Diagram · Zone York Enclave",
          "label": "YORK ENCLAVE · FOSSGATE WORKS",
          "sublabel": "OT Jump & Firmware Stage · YO1 9ZZ",
          "x": 362,
          "y": 386,
          "width": 240,
          "height": 154
        },
        {
          "id": "z-npt",
          "pinId": "d06-p06",
          "contextLabel": "Diagram · Zone Lydgate Newport",
          "label": "LYDGATE STANDBY · NEWPORT (uk-npt-2)",
          "sublabel": "DR Region · 10.48.0.0/16",
          "x": 728,
          "y": 20,
          "width": 236,
          "height": 196
        },
        {
          "id": "z-ext",
          "pinId": "d06-p07",
          "contextLabel": "Diagram · Zone External Egress",
          "label": "EXTERNAL EGRESS ENDPOINTS",
          "sublabel": "Notification & Analytics Partners",
          "x": 728,
          "y": 236,
          "width": 236,
          "height": 304
        }
      ],
      "nodes": [
        {
          "id": "n-fleet",
          "pinId": "d06-p08",
          "contextLabel": "Diagram · KM-G42 Field Fleet",
          "label": "KM-G42 Field Fleet (142)",
          "sublabel": "172.24.0.0/16 · apn-km-ot01",
          "nodeType": "client",
          "x": 30,
          "y": 78,
          "width": 194,
          "height": 84
        },
        {
          "id": "n-admin",
          "pinId": "d06-p09",
          "contextLabel": "Diagram · Fenmere Ops Portal",
          "label": "Fenmere Ops & Admin",
          "sublabel": "FIDO2 WebAuthn SSO · HTTPS",
          "nodeType": "client",
          "x": 30,
          "y": 214,
          "width": 194,
          "height": 84
        },
        {
          "id": "n-drevor",
          "pinId": "d06-p10",
          "contextLabel": "Diagram · Drevor Binary Drop",
          "label": "drops.drevor-micro.example",
          "sublabel": "198.51.100.44 · .bin firmware",
          "nodeType": "external",
          "x": 30,
          "y": 416,
          "width": 194,
          "height": 84
        },
        {
          "id": "n-kms",
          "pinId": "d06-p12",
          "contextLabel": "Diagram · Slough KMS HSM",
          "label": "Slough KMS HSM (Primary)",
          "sublabel": "kms.uk-slh-1.lydgate-cloud.example",
          "nodeType": "compute",
          "x": 376,
          "y": 74,
          "width": 212,
          "height": 74
        },
        {
          "id": "n-api",
          "pinId": "d06-p11",
          "contextLabel": "Diagram · Ingress & MQTT Broker",
          "label": "api.weirpulse & mqtt-ingest-01",
          "sublabel": "192.0.2.24 · .28 (MoorMQ)",
          "nodeType": "edge",
          "x": 376,
          "y": 164,
          "width": 212,
          "height": 78
        },
        {
          "id": "n-db",
          "pinId": "d06-p13",
          "contextLabel": "Diagram · Core DB & ETL",
          "label": "wp-core-db-01 & wp-etl-01",
          "sublabel": "10.42.18.10 / .20 · PSR & Meters",
          "nodeType": "data",
          "x": 376,
          "y": 260,
          "width": 212,
          "height": 84
        },
        {
          "id": "n-york",
          "pinId": "d06-p14",
          "contextLabel": "Diagram · York Staging & Jump",
          "label": "fw-stage-yk01 & ot-jump-yk01",
          "sublabel": "172.24.0.14 / .10 · ot-key-profile",
          "nodeType": "ops",
          "x": 376,
          "y": 440,
          "width": 212,
          "height": 80
        },
        {
          "id": "n-dr",
          "pinId": "d06-p15",
          "contextLabel": "Diagram · Newport Standby",
          "label": "wp-dr-standby (Newport)",
          "sublabel": "10.48.4.10 · encrypted vault",
          "nodeType": "data",
          "x": 742,
          "y": 82,
          "width": 208,
          "height": 86
        },
        {
          "id": "n-sms",
          "pinId": "d06-p16",
          "contextLabel": "Diagram · FarrowRelay SMS",
          "label": "api.farrowrelay.example",
          "sublabel": "203.0.113.18 · Edinburgh SMS",
          "nodeType": "external",
          "x": 742,
          "y": 294,
          "width": 208,
          "height": 78
        },
        {
          "id": "n-veldor",
          "pinId": "d06-p17",
          "contextLabel": "Diagram · Veldor Analytics SFTP",
          "label": "ingest.veldor-analytics.example",
          "sublabel": "203.0.113.71 · Nightly ML Sync",
          "nodeType": "external",
          "x": 742,
          "y": 400,
          "width": 208,
          "height": 78
        }
      ],
      "edges": [
        {
          "id": "e-01",
          "pinId": "d06-p18",
          "contextLabel": "Diagram · Flow Telemetry Ingest",
          "fromNodeId": "n-fleet",
          "toNodeId": "n-api",
          "label": "Telemetry Ingest",
          "protocol": "mTLS 1.3 · 8883"
        },
        {
          "id": "e-02",
          "pinId": "d06-p19",
          "contextLabel": "Diagram · Flow Portal HTTPS",
          "fromNodeId": "n-admin",
          "toNodeId": "n-db",
          "label": "Portal & Admin",
          "protocol": "HTTPS · FIDO2"
        },
        {
          "id": "e-03",
          "pinId": "d06-p20",
          "contextLabel": "Diagram · Flow Drevor Firmware Pull",
          "fromNodeId": "n-drevor",
          "toNodeId": "n-york",
          "label": "Firmware Pull",
          "protocol": "HTTPS · .bin"
        },
        {
          "id": "e-04",
          "pinId": "d06-p21",
          "contextLabel": "Diagram · Flow DR Snapshot Sync",
          "fromNodeId": "n-db",
          "toNodeId": "n-dr",
          "label": "DB Snapshot Sync",
          "protocol": "AES-256-GCM"
        },
        {
          "id": "e-05",
          "pinId": "d06-p22",
          "contextLabel": "Diagram · Flow DR Key Unwrap",
          "fromNodeId": "n-kms",
          "toNodeId": "n-dr",
          "label": "DR Key Unwrap",
          "protocol": "Slough KMS API"
        },
        {
          "id": "e-06",
          "pinId": "d06-p23",
          "contextLabel": "Diagram · Flow Outage SMS",
          "fromNodeId": "n-db",
          "toNodeId": "n-sms",
          "label": "Outage Alerts",
          "protocol": "TLS 1.3 · REST"
        },
        {
          "id": "e-07",
          "pinId": "d06-p24",
          "contextLabel": "Diagram · Flow Nightly ML SFTP",
          "fromNodeId": "n-db",
          "toNodeId": "n-veldor",
          "label": "Nightly ML Sync",
          "protocol": "SFTP · TCP 22"
        }
      ],
      "notes": [
        {
          "pinId": "d06-p25",
          "contextLabel": "Diagram · Note 1 (DR KMS)",
          "text": "Architecture Note 1: Standby database snapshots in Newport (uk-npt-2) are encrypted with Slough KMS envelope keys; cross-region KMS replica deployment is tracked under internal backlog item INFRA-418."
        },
        {
          "pinId": "d06-p26",
          "contextLabel": "Diagram · Note 2 (Staging & CMDB)",
          "text": "Architecture Note 2: Non-production staging host wp-uat-02 (10.42.30.14) runs in a segregated Slough VPC using synthetic load fixtures. Legacy relay scada-relay-old01 (10.42.99.12) was removed from diagram Rev 3.9."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-07",
      "code": "REG-07",
      "title": "Schedule of Authorised Fourth-Party Sub-Processors",
      "subtitle": "UK GDPR Article 28 Sub-Processor Disclosure Attached to Fenmere Draft MSA",
      "categoryLabel": "SUB-PROCESSORS",
      "date": "30 Sep 2026",
      "author": "Verity Fothergill (Commercial Bids)",
      "headerNotePin": {
        "pinId": "d07-p01",
        "contextLabel": "Sub-Processor Register · Attestation",
        "text": "Complete schedule of all authorised sub-processors and fourth-party infrastructure/data vendors processing Fenmere Water personal data or supporting WeirPulse v3.6 & KM-G42 delivery as of 30 September 2026. No unlisted sub-processors are engaged."
      },
      "columns": [
        "Sub-Processor Legal Entity",
        "Service Function",
        "Processing Location(s)",
        "UK GDPR / Transfer Mechanism",
        "Assurance Status"
      ],
      "rows": [
        {
          "rowId": "sp-01",
          "cells": [
            {
              "pinId": "d07-p02",
              "contextLabel": "Sub-Processor · Lydgate Entity",
              "text": "Lydgate Cloud Infrastructure Ltd (lydgate-cloud.example)"
            },
            {
              "pinId": "d07-p03",
              "contextLabel": "Sub-Processor · Lydgate Service",
              "text": "Primary IaaS hosting, managed PostgreSQL, KMS HSM, and object-lock backup vault"
            },
            {
              "pinId": "d07-p04",
              "contextLabel": "Sub-Processor · Lydgate Location",
              "text": "Slough (uk-slh-1) & Newport, South Wales (uk-npt-2) — UK Only"
            },
            {
              "pinId": "d07-p05",
              "contextLabel": "Sub-Processor · Lydgate Legal",
              "text": "Executed UK GDPR Art. 28 DPA (Nov 2024); zero non-UK transfers"
            },
            {
              "pinId": "d07-p06",
              "contextLabel": "Sub-Processor · Lydgate Assurance",
              "text": "ISO/IEC 27001:2022 & Cyber Essentials Plus verified"
            }
          ]
        },
        {
          "rowId": "sp-02",
          "cells": [
            {
              "pinId": "d07-p07",
              "contextLabel": "Sub-Processor · FarrowRelay Entity",
              "text": "FarrowRelay Communications Ltd (farrowrelay.example)"
            },
            {
              "pinId": "d07-p08",
              "contextLabel": "Sub-Processor · FarrowRelay Service",
              "text": "Outbound SMS & automated voice outage / boil-water household alerts"
            },
            {
              "pinId": "d07-p09",
              "contextLabel": "Sub-Processor · FarrowRelay Location",
              "text": "Edinburgh, Scotland — UK Only"
            },
            {
              "pinId": "d07-p10",
              "contextLabel": "Sub-Processor · FarrowRelay Legal",
              "text": "Executed UK GDPR Art. 28 DPA (14 Jan 2025); minimal phone/token payload; 72h auto-purge"
            },
            {
              "pinId": "d07-p11",
              "contextLabel": "Sub-Processor · FarrowRelay Assurance",
              "text": "ISO/IEC 27001:2022 verified annually"
            }
          ]
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-08",
      "code": "POL-08",
      "title": "Business Continuity, Disaster Recovery & Field OT Access Policy",
      "subtitle": "Controlled Policy KM-BCP-009 (WeirPulse Cloud & KM-G42 Field Operations)",
      "categoryLabel": "BC/DR & OT POLICY",
      "date": "04 Apr 2026",
      "author": "Samira Benkaddour",
      "docControl": {
        "versionPin": {
          "pinId": "d08-p01",
          "contextLabel": "Policy KM-BCP-009 · Version",
          "text": "Version 3.1 — Effective 04 April 2026"
        },
        "ownerPin": {
          "pinId": "d08-p02",
          "contextLabel": "Policy KM-BCP-009 · Owner",
          "text": "Samira Benkaddour, Head of Information Security & Assurance"
        },
        "reviewCyclePin": {
          "pinId": "d08-p03",
          "contextLabel": "Policy KM-BCP-009 · Review Cycle",
          "text": "Semi-annual DR validation; annual policy approval"
        },
        "classificationPin": {
          "pinId": "d08-p04",
          "contextLabel": "Policy KM-BCP-009 · Classification",
          "text": "EXTERNAL ASSURANCE SHAREABLE"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "Service Recovery Objectives & Regional Independence",
          "clauses": [
            {
              "pinId": "d08-p05",
              "contextLabel": "Policy KM-BCP-009 · Clause 1.1",
              "text": "1.1 WeirPulse production workloads hosted in Lydgate Slough (uk-slh-1) maintain a binding 2-hour Recovery Time Objective (RTO) and 15-minute Recovery Point Objective (RPO) via failover to Lydgate Newport (uk-npt-2)."
            },
            {
              "pinId": "d08-p06",
              "contextLabel": "Policy KM-BCP-009 · Clause 1.2",
              "text": "1.2 Newport standby recovery infrastructure shall operate independently of Slough control-plane and cryptographic key services so a full primary-region outage does not impede restoration."
            },
            {
              "pinId": "d08-p07",
              "contextLabel": "Policy KM-BCP-009 · Clause 1.3",
              "text": "1.3 Live end-to-end failover exercises from Slough to Newport shall be executed every six months with documented timings and executive sign-off."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Field OT Concentrator Access Control & Segmentation",
          "clauses": [
            {
              "pinId": "d08-p08",
              "contextLabel": "Policy KM-BCP-009 · Clause 2.1",
              "text": "2.1 Administrative SSH sessions to KM-G42 field concentrators require individual engineer identities backed by MFA-issued ephemeral certificates. Shared or static root keys across multiple customer sites are strictly prohibited."
            },
            {
              "pinId": "d08-p09",
              "contextLabel": "Policy KM-BCP-009 · Clause 2.2",
              "text": "2.2 Private cellular APN routing (172.24.0.0/16) shall disable peer-to-peer client routing so an individual pumping-station gateway cannot initiate network connections to any sibling site."
            }
          ]
        }
      ],
      "revisionNotes": [
        {
          "pinId": "d08-p10",
          "contextLabel": "Policy KM-BCP-009 · Rev 3.0",
          "text": "v3.0 (Oct 2025): Aligned RTO/RPO commitments to UK water utility AMP8 tender schedules."
        },
        {
          "pinId": "d08-p11",
          "contextLabel": "Policy KM-BCP-009 · Rev 3.1",
          "text": "v3.1 (Apr 2026): Recorded exception that the March 2026 semi-annual DR exercise was re-scoped to a tabletop review pending PostgreSQL 16 schema migration."
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-09",
      "code": "REG-09",
      "title": "Q3 2026 Executive Vulnerability & Patching Summary",
      "subtitle": "Customer-Shareable Vulnerability Posture Snapshot — WeirPulse SaaS",
      "categoryLabel": "VULNERABILITY SUMMARY",
      "date": "02 Nov 2026",
      "author": "Verity Fothergill (prepared from Security Ops summary)",
      "headerNotePin": {
        "pinId": "d09-p01",
        "contextLabel": "Exec Vuln Summary · Scope Footnote",
        "text": "Reporting Period: 01 Aug – 31 Oct 2026. Scope: customer-facing WeirPulse web and API container tiers (wp-web-app, wp-api-core). Dedicated OT telemetry brokers and legacy CMDB assets are tracked in the separate raw infrastructure scan ledger. Annual Loxley Security Testing Ltd CREST grey-box web/API assessment scheduled for 02–06 Nov 2026."
      },
      "columns": [
        "Severity Band",
        "SLA Target",
        "Open Within SLA",
        "Open Overdue (>SLA)",
        "Remediation Notes"
      ],
      "rows": [
        {
          "rowId": "vs-01",
          "cells": [
            {
              "pinId": "d09-p02",
              "contextLabel": "Exec Vuln · Critical Row",
              "text": "Critical (CVSS 9.0–10.0)"
            },
            {
              "pinId": "d09-p03",
              "contextLabel": "Exec Vuln · Critical SLA",
              "text": "7 calendar days"
            },
            {
              "pinId": "d09-p04",
              "contextLabel": "Exec Vuln · Critical Open",
              "text": "0"
            },
            {
              "pinId": "d09-p05",
              "contextLabel": "Exec Vuln · Critical Overdue",
              "text": "0"
            },
            {
              "pinId": "d09-p06",
              "contextLabel": "Exec Vuln · Critical Notes",
              "text": "All container base images rebuilt weekly via automated CI."
            }
          ]
        },
        {
          "rowId": "vs-02",
          "cells": [
            {
              "pinId": "d09-p07",
              "contextLabel": "Exec Vuln · High Row",
              "text": "High (CVSS 7.0–8.9)"
            },
            {
              "pinId": "d09-p08",
              "contextLabel": "Exec Vuln · High SLA",
              "text": "14 calendar days"
            },
            {
              "pinId": "d09-p09",
              "contextLabel": "Exec Vuln · High Open",
              "text": "1"
            },
            {
              "pinId": "d09-p10",
              "contextLabel": "Exec Vuln · High Overdue",
              "text": "0"
            },
            {
              "pinId": "d09-p11",
              "contextLabel": "Exec Vuln · High Notes",
              "text": "Single OpenSSL minor patch scheduled for 08 Nov 2026 maintenance window."
            }
          ]
        },
        {
          "rowId": "vs-03",
          "cells": [
            {
              "pinId": "d09-p12",
              "contextLabel": "Exec Vuln · Medium Row",
              "text": "Medium (CVSS 4.0–6.9)"
            },
            {
              "pinId": "d09-p13",
              "contextLabel": "Exec Vuln · Medium SLA",
              "text": "30 calendar days"
            },
            {
              "pinId": "d09-p14",
              "contextLabel": "Exec Vuln · Medium Open",
              "text": "4"
            },
            {
              "pinId": "d09-p15",
              "contextLabel": "Exec Vuln · Medium Overdue",
              "text": "0"
            },
            {
              "pinId": "d09-p16",
              "contextLabel": "Exec Vuln · Medium Notes",
              "text": "Routine front-end npm dependency updates queued in Sprint 44."
            }
          ]
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-10",
      "code": "NOTE-10",
      "title": "Bungay Pumping Station Pilot — OT Site Visit & UAT Field Notes",
      "subtitle": "Fenmere Water Internal Engineering Observations (Suffolk Pilot Site)",
      "categoryLabel": "SITE VISIT NOTES",
      "date": "05 Nov 2026",
      "author": "Rowan Kettlewell",
      "meetingLocation": "Bungay Pumping Station (Suffolk) & Norwich UAT Desk",
      "attendeesPin": {
        "pinId": "d10-p01",
        "contextLabel": "Pilot Notes · Attendees",
        "text": "Rowan Kettlewell (Fenmere Principal OT Architect), Fergus MacQuillan (Keldmoor Principal Firmware Engineer, York), Malcolm Bickerdyke (Fenmere Water Operations — morning walkthrough only)."
      },
      "agendaItems": [
        {
          "heading": "1. Hardware Cabinet, Metering Accuracy & Transport Security",
          "entries": [
            {
              "pinId": "d10-p02",
              "contextLabel": "Pilot Notes · Hardware Quality",
              "text": "IP66 weatherproof DIN-rail enclosure on the KM-G42 pilot unit (172.24.12.14) is solid. Flow-rate and reservoir pressure readings matched our existing SCADA transducers within 0.2% across a 72-hour soak test. Malcolm was very pleased with the leakage-drop visualisations."
            },
            {
              "pinId": "d10-p03",
              "contextLabel": "Pilot Notes · mTLS Verification",
              "text": "Packet capture on the cellular uplink confirmed outbound telemetry to mqtt-ingest-01 (192.0.2.28:8883) negotiates TLS 1.3 with mutual client certificates cleanly—no cleartext Modbus or unencrypted MQTT frames observed on the wire."
            }
          ]
        },
        {
          "heading": "2. Field Diagnostics & Access Observation",
          "entries": [
            {
              "pinId": "d10-p04",
              "contextLabel": "Pilot Notes · Fast Root SSH",
              "text": "When checking an antenna-gain warning on 172.24.12.14, Fergus opened a root SSH shell straight from his laptop via ot-jump-yk01 in roughly four seconds without touching a YubiKey or entering an MFA code. When I asked about ephemeral certs he shrugged and said \"the fleet key is already loaded in our York laptop profile.\" Worth verifying against IAM-05."
            },
            {
              "pinId": "d10-p05",
              "contextLabel": "Pilot Notes · Firmware Versioning",
              "text": "The pilot unit showed running firmware build km-g42-fw-3.6.4.bin. Fergus mentioned casually over tea that the baseband/Linux image came straight off their upstream vendor drop rather than York’s own compiler, before Malcolm steered the conversation back to AMP8 delivery dates."
            }
          ]
        },
        {
          "heading": "3. Norwich UAT Staging Load Observation",
          "entries": [
            {
              "pinId": "d10-p06",
              "contextLabel": "Pilot Notes · UAT Load File",
              "text": "Back at Norwich UAT desk, I saw a staging job on wp-uat-02 (10.42.30.14) ingesting a file named uat_fenmere_load_50k.parquet containing columns labelled uprn, postcode, and psr_code. Please double-check with Keldmoor Cloud Ops that no live Fenmere household rows slipped into UAT."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d10-p07",
          "contextLabel": "Pilot Notes · Action 1",
          "text": "Action (TPRM Desk): Request SIEM/gateway access logs and York field-provisioning runbook before Friday Committee."
        },
        {
          "pinId": "d10-p08",
          "contextLabel": "Pilot Notes · Action 2",
          "text": "Action (Fenmere OT): Confirm cable-gland sealing kit pricing for the remaining 141 pumping stations if contract is approved."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-11",
      "code": "LOG-11",
      "title": "WeirPulse SIEM, Gateway Access & Egress Telemetry Export",
      "subtitle": "Raw Security Event & Egress Log Extract (Maximum Available Online Window)",
      "categoryLabel": "SIEM TELEMETRY LOG",
      "date": "09 Nov 2026",
      "author": "Piotr Stasiakiewicz (Cloud Platform Export)",
      "systemName": "Keldmoor Central SIEM (siem-slh-01.keldmoor-telemetry.example)",
      "queryWindowPin": {
        "pinId": "d11-p01",
        "contextLabel": "SIEM Log · Retention & Query Metadata",
        "text": "EXPORT WINDOW: 2026-10-26 00:00 UTC to 2026-11-08 23:59 UTC (14-day index cap; s3_archive_sink=DISABLED since 2026-04-01; active_syslog_sources=cloud-slh-01,ot-jump-yk01)."
      },
      "entries": [
        {
          "pinId": "d11-p02",
          "contextLabel": "SIEM Log · Row 1 (Web FIDO2 MFA)",
          "timestamp": "2026-11-02 08:41:12Z",
          "actor": "s.benkaddour@keldmoor-telemetry.example",
          "sourceIp": "192.0.2.104",
          "action": "SSO_LOGIN_FIDO2",
          "target": "admin.weirpulse.keldmoor-telemetry.example",
          "outcome": "ALLOW",
          "detail": "Entra ID SAML assertion verified; hardware FIDO2 WebAuthn resident key asserted (uv=true); password-only fallback disabled."
        },
        {
          "pinId": "d11-p03",
          "contextLabel": "SIEM Log · Row 2 (Password-Only Block)",
          "timestamp": "2026-11-02 09:14:07Z",
          "actor": "probe-anon",
          "sourceIp": "198.51.100.91",
          "action": "HTTP_POST /api/v3/auth/login",
          "target": "api.weirpulse.keldmoor-telemetry.example",
          "outcome": "BLOCK_WAF",
          "detail": "Automated SQLi payload & credential-stuffing burst (412 req/min) blocked by edge WAF rule OWASP-SQLI-942100; TLS 1.1 downgrade rejected (TLS 1.3 enforced)."
        },
        {
          "pinId": "d11-p04",
          "contextLabel": "SIEM Log · Row 3 (CREST Probe Burst)",
          "timestamp": "2026-11-03 14:22:55Z",
          "actor": "probe-anon",
          "sourceIp": "198.51.100.91",
          "action": "API_FUZZ_IDOR",
          "target": "api.weirpulse.keldmoor-telemetry.example",
          "outcome": "DENY_403",
          "detail": "1,280 sequential tenant-ID enumeration requests rejected with HTTP 403; cross-tenant isolation intact; zero sensitive fields leaked."
        },
        {
          "pinId": "d11-p05",
          "contextLabel": "SIEM Log · Row 4 (UAT Load Pull)",
          "timestamp": "2026-11-04 11:05:19Z",
          "actor": "svc-qa-runner-04",
          "sourceIp": "10.42.30.14",
          "action": "S3_GET_OBJECT",
          "target": "s3://km-uat-fixtures/uat_fenmere_load_50k.parquet",
          "outcome": "ALLOW",
          "detail": "Staging load test ingested 50,000 rows (schema: uprn, postcode, psr_code); tag=SYNTHETIC_SEED_4491; sha256=9f4e2b71c0a3d91e...c81a."
        },
        {
          "pinId": "d11-p06",
          "contextLabel": "SIEM Log · Row 5 (Unsigned OTA Push)",
          "timestamp": "2026-11-05 03:12:44Z",
          "actor": "svc-ota-deploy",
          "sourceIp": "172.24.0.14",
          "action": "OTA_FIRMWARE_PUSH",
          "target": "km-g42-pilot-group (172.24.12.14..19)",
          "outcome": "DEPLOYED",
          "detail": "Fetched km-g42-fw-3.6.4.bin from https://drops.drevor-micro.example (198.51.100.44); sig_check=SKIPPED (env VERIFY_SIG=0)."
        },
        {
          "pinId": "d11-p09",
          "contextLabel": "SIEM Log · Row 6 (Shared Root SSH — Engineer)",
          "timestamp": "2026-11-05 11:18:33Z",
          "actor": "f.macquillan -> root",
          "sourceIp": "172.24.0.10",
          "action": "SSH_PUBLICKEY_AUTH",
          "target": "172.24.12.14 (KM-G42 Bungay)",
          "outcome": "ALLOW",
          "detail": "Accepted publickey root using shared key km_fleet_master_ed25519 (SHA256:kM9xV3pR7nL2wQ8tJ5zB1cF6dH0yA4mN9sE2uG44Qp); mfa_challenge=NONE; bastion_cert=NONE."
        },
        {
          "pinId": "d11-p07",
          "contextLabel": "SIEM Log · Row 7 (FarrowRelay SMS)",
          "timestamp": "2026-11-05 16:40:02Z",
          "actor": "svc-alert-dispatch",
          "sourceIp": "10.42.18.20",
          "action": "HTTPS_POST /v2/sms/batch",
          "target": "api.farrowrelay.example (203.0.113.18)",
          "outcome": "ALLOW_200",
          "detail": "TLS 1.3 mTLS verified; dispatched 24 pilot test alert tokens (fields: mobile_e164, template_id=BOIL_NOTICE_TEST); zero PSR medical attributes included."
        },
        {
          "pinId": "d11-p08",
          "contextLabel": "SIEM Log · Row 8 (Veldor SFTP PSR Export)",
          "timestamp": "2026-11-06 01:30:08Z",
          "actor": "svc-etl-export",
          "sourceIp": "10.42.18.20",
          "action": "SFTP_PUT",
          "target": "ingest.veldor-analytics.example (203.0.113.71:22)",
          "outcome": "COMPLETED",
          "detail": "Uploaded psr_uk_tenant_households_full_20261106.csv.gz (112.4 MB · 482,500 rows; cols: uprn, full_address, meter_id, nhs_dialysis_flag, oxygen_dependency, mobility_code)."
        },
        {
          "pinId": "d11-p10",
          "contextLabel": "SIEM Log · Row 9 (Disabled Contractor Root SSH)",
          "timestamp": "2026-11-07 21:04:17Z",
          "actor": "ext-p.kett -> root",
          "sourceIp": "172.24.0.10",
          "action": "SSH_PUBLICKEY_AUTH",
          "target": "172.24.12.19 -> 172.24.14.88 (18 KM-G42 hosts)",
          "outcome": "ALLOW",
          "detail": "Account ext-p.kett (idp_state=DISABLED_2026-07-31) authenticated as root via km_fleet_master_ed25519 (SHA256:kM9x...44Qp) across 18 field gateways including direct lateral SSH hop 172.24.12.19 -> 172.24.14.88."
        },
        {
          "pinId": "d11-p12",
          "contextLabel": "SIEM Log · Row 10 (Veldor SFTP Repeat)",
          "timestamp": "2026-11-08 01:30:11Z",
          "actor": "svc-etl-export",
          "sourceIp": "10.42.18.20",
          "action": "SFTP_PUT",
          "target": "ingest.veldor-analytics.example (203.0.113.71:22)",
          "outcome": "COMPLETED",
          "detail": "Nightly scheduled upload psr_uk_tenant_households_full_20261108.csv.gz (112.6 MB · 482,500 rows; cols: uprn, full_address, nhs_dialysis_flag, oxygen_dependency) completed in 39s."
        },
        {
          "pinId": "d11-p11",
          "contextLabel": "SIEM Log · Row 11 (mTLS Telemetry Handshake)",
          "timestamp": "2026-11-08 06:00:01Z",
          "actor": "km-g42-0014",
          "sourceIp": "172.24.12.14",
          "action": "MQTT_CONNECT",
          "target": "mqtt-ingest-01.keldmoor-telemetry.example (192.0.2.28:8883)",
          "outcome": "ALLOW",
          "detail": "Mutual TLS 1.3 cipher TLS_AES_256_GCM_SHA384 established; client device certificate CN=km-g42-0014 validated cleanly."
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-12",
      "code": "FILING-12",
      "title": "Corporate Registry & Beneficial Ownership Dossier (SH01, PSC04 & ACRA)",
      "subtitle": "Companies House Statutory Records & Overseas PSC Cross-Check — Keldmoor Telemetry Ltd",
      "categoryLabel": "STATUTORY FILING",
      "date": "04 Nov 2026",
      "author": "Fenmere Legal & Corporate Registry Desk",
      "issuerName": "Companies House Public Register (Cardiff) & Singapore ACRA Extract",
      "standardTitle": "Companies Act 2006 (SH01 / PSC04 / CS01) & Overseas Beneficial Ownership Verification",
      "certificateNumberPin": {
        "pinId": "d12-p01",
        "contextLabel": "Companies House · Filing Reference",
        "text": "Filing Barcode: XE94K201 (Filed 21 February 2025 following Series B Recapitalisation completed 18 February 2025)"
      },
      "registeredEntityPin": {
        "pinId": "d12-p02",
        "contextLabel": "Companies House · Company Details",
        "text": "Keldmoor Telemetry Ltd (Company No. 11840295) · Registered Office: Kelham Wharf House, Sheffield, S3 9ZZ."
      },
      "scopeStatementPin": {
        "pinId": "d12-p03",
        "contextLabel": "Companies House · Share Rights & Voting Control",
        "text": "Issued Share Capital: 1,000,000 Ordinary Shares (Alistair Pargeter holds 740,000 = 74% of Ordinary class, carrying 1 vote per share) AND 1,057,613 Class B Convertible Preference Shares allotted to Kalmor Industrial Holdings Pte. Ltd. (carrying enhanced Series B voting parity representing 51.4% of aggregate general-meeting voting rights)."
      },
      "coveredLocationsPin": {
        "pinId": "d12-p04",
        "contextLabel": "Companies House · PSC & Reserved-Matter Veto",
        "text": "Notified Relevant Legal Entity (PSC04): Kalmor Industrial Holdings Pte. Ltd. (Singapore UEN 202148912K, 18 Marina View, Singapore). Nature of Control: Holds >50% of voting rights; holds reserved-matter veto powers under Amended Articles Clause 7.3."
      },
      "validityDatesPin": {
        "pinId": "d12-p05",
        "contextLabel": "Companies House · ACRA Beneficial Ownership Cross-Check",
        "text": "Cross-referenced Singapore ACRA Business Profile (extracted 04 Nov 2026): Kalmor Industrial Holdings Pte. Ltd. is 82% owned by Qiaoteng Utility Group, a non-UK state-affiliated municipal water & energy infrastructure conglomerate."
      },
      "accreditationNotePin": {
        "pinId": "d12-p06",
        "contextLabel": "Companies House · Confirmation Status",
        "text": "Filing confirmed active as of Confirmation Statement CS01 dated 14 March 2026. No subsequent change of PSC recorded."
      },
      "signatory": "Compiled 04 Nov 2026 from Companies House Record XE94K201 (filed by Morag Finlayson) & Singapore ACRA Profile UEN 202148912K"
    },
    {
      "kind": "notes",
      "id": "doc-13",
      "code": "NOTE-13",
      "title": "Slough→Newport DR Failover Exercise Post-Mortem Minutes",
      "subtitle": "Internal Resilience Review — October 2025 Live Test & 2026 Exercise Decisions",
      "categoryLabel": "POST-MORTEM MINUTES",
      "date": "22 Sep 2026",
      "author": "Piotr Stasiakiewicz",
      "meetingLocation": "Kelham Wharf House, Sheffield (Room 3B) & Video",
      "attendeesPin": {
        "pinId": "d13-p01",
        "contextLabel": "DR Post-Mortem · Attendees",
        "text": "Piotr Stasiakiewicz (Cloud SRE Lead), Samira Benkaddour (Head of InfoSec), Alistair Pargeter (CEO), Finance Controller (observer)."
      },
      "agendaItems": [
        {
          "heading": "1. Recap of Last Live Regional Failover Attempt (14 Oct 2025)",
          "entries": [
            {
              "pinId": "d13-p02",
              "contextLabel": "DR Post-Mortem · 6h 40m Abort",
              "text": "The October 2025 live regional failover drill from Lydgate Slough (uk-slh-1) to Newport (uk-npt-2) was aborted at 06:40 elapsed time without achieving service restoration."
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "DR Post-Mortem · Root Cause KMS & DNS",
              "text": "Root Cause 1: Newport database snapshots on wp-dr-standby (10.48.4.10) could not decrypt when Slough network routes were severed because envelope key unwrapping calls kms.uk-slh-1.lydgate-cloud.example directly. No independent KMS HSM replica exists in Newport. Root Cause 2: Hard-coded Slough DNS records inside the telemetry ingestion pipeline failed automated cutover."
            }
          ]
        },
        {
          "heading": "2. Status of 2026 Semi-Annual Failover Exercises",
          "entries": [
            {
              "pinId": "d13-p04",
              "contextLabel": "DR Post-Mortem · Downgraded to Tabletops",
              "text": "Both the March 2026 (19 Mar) and September 2026 (17 Sep) semi-annual exercises were downgraded to paper-only tabletop walkthroughs because backlog ticket INFRA-418 (cross-region KMS key replication, est. £34,000 Lydgate HSM fee) has not been funded. No successful live regional failover has ever been completed on WeirPulse v3.6."
            }
          ]
        },
        {
          "heading": "3. Routine Office & Backup Hygiene",
          "entries": [
            {
              "pinId": "d13-p05",
              "contextLabel": "DR Post-Mortem · Routine Snapshots",
              "text": "Single-region point-in-time recovery inside Slough (same-zone restore) passed within 28 minutes during June testing, and object-lock immutability flags are active on backup buckets."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d13-p06",
          "contextLabel": "DR Post-Mortem · Deferred Action",
          "text": "Action: Re-submit INFRA-418 (£34k Newport KMS HSM) in FY2027 Q1 budget cycle; defer live Slough→Newport failover re-test until at least April 2027."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-14",
      "code": "MAIL-14",
      "title": "York Lab Firmware Release, SBOM Refusal & Broker Compatibility Thread",
      "subtitle": "Internal & Upstream ODM Engineering Correspondence (Aug–Oct 2026)",
      "categoryLabel": "EMAIL THREAD",
      "date": "14 Oct 2026",
      "author": "Fergus MacQuillan",
      "messages": [
        {
          "messageId": "m14-1",
          "from": "Vojtech Kralik <v.kralik@drevor-micro.example>",
          "to": "Fergus MacQuillan <f.macquillan@keldmoor-telemetry.example>",
          "sentAt": "18 Aug 2026 14:22 BST",
          "subject": "RE: KM-G42 v3.6.4 binary drop — CycloneDX SBOM & signing request",
          "headerPin": {
            "pinId": "d14-p01",
            "contextLabel": "Firmware Mail · Drevor Header",
            "text": "From: Vojtech Kralik (Drevor Microelectronics s.r.o., Brno) -> Fergus MacQuillan (York Lab) · 18 Aug 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Firmware Mail · Drevor Refuses SBOM",
              "text": "Hi Fergus, the compiled firmware image km-g42-fw-3.6.4.bin is uploaded to drops.drevor-micro.example as usual. As discussed on last quarter’s call, Drevor Microelectronics does not supply source code or CycloneDX SBOM manifests for our proprietary cellular baseband and embedded Linux board-support stack—our legal team treats the package list as trade secret."
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Firmware Mail · Unsigned Binaries",
              "text": "Also, we still ship the .bin artefact unsigned; you will need to keep your OTA signature bypass in place unless Keldmoor funds the custom bootloader NRE for Q2 2027. Note that this build remains pinned to MQTT v3.1.1 handshakes compatible with MoorMQ 2.4.1—do not upgrade your cloud broker to MoorMQ 3.x until next year’s modem refresh or the field fleet will drop offline."
            }
          ],
          "signature": "Vojtech Kralik | Firmware Delivery Manager, Drevor Microelectronics s.r.o."
        },
        {
          "messageId": "m14-2",
          "from": "Fergus MacQuillan <f.macquillan@keldmoor-telemetry.example>",
          "to": "Piotr Stasiakiewicz <p.stasiakiewicz@keldmoor-telemetry.example>",
          "cc": "Samira Benkaddour <s.benkaddour@keldmoor-telemetry.example>",
          "sentAt": "14 Oct 2026 09:47 BST",
          "subject": "FWD: KM-G42 v3.6.4 binary drop — Fenmere pilot rollout",
          "headerPin": {
            "pinId": "d14-p04",
            "contextLabel": "Firmware Mail · Fergus Forward Header",
            "text": "From: Fergus MacQuillan -> Piotr Stasiakiewicz (Cc: Samira Benkaddour) · 14 Oct 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d14-p05",
              "contextLabel": "Firmware Mail · VERIFY_SIG=0 Admitted",
              "text": "Piotr, flagging again ahead of Fenmere’s Bungay pilot: York only writes the thin Python telemetry wrapper. Drevor builds the entire OS and modem binary externally with zero SBOM, and I have had VERIFY_SIG=0 hard-coded in km-g42-ota-push since March because Drevor’s images arrive unsigned and the York HSM still isn’t commissioned."
            },
            {
              "pinId": "d14-p06",
              "contextLabel": "Firmware Mail · MoorMQ Freeze",
              "text": "Same story on mqtt-ingest-01: because Drevor’s modem stack breaks on MoorMQ 3.x, we are stuck leaving MoorMQ Broker 2.4.1 frozen on the ingestion node until next year’s Q2 2027 modem refresh."
            }
          ],
          "signature": "Fergus MacQuillan | Principal Firmware & Embedded Systems Engineer, Fossgate Works, York"
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-15",
      "code": "NOTE-15",
      "title": "Keldmoor Telemetry Q3 2026 Board Risk & Strategy Committee Minutes",
      "subtitle": "Confidential Board Minutes — Kelham Wharf House, Sheffield",
      "categoryLabel": "BOARD MINUTES",
      "date": "29 Sep 2026",
      "author": "Morag Finlayson (Company Secretary)",
      "meetingLocation": "Boardroom A, Kelham Wharf House, Sheffield & Singapore Video Link",
      "attendeesPin": {
        "pinId": "d15-p01",
        "contextLabel": "Board Minutes · Attendees",
        "text": "Alistair Pargeter (CEO, Chair), Siew-Heng Low (Managing Director, Kalmor Industrial Holdings Pte. Ltd. — attending via video under Series B Reserved-Matter rights), Verity Fothergill (VP Commercial), Morag Finlayson (Company Secretary), Finance Director."
      },
      "agendaItems": [
        {
          "heading": "1. Commercial Pipeline & Sheffield Premises",
          "entries": [
            {
              "pinId": "d15-p02",
              "contextLabel": "Board Minutes · Routine Premises",
              "text": "Commercial reported strong positioning for the Fenmere Water AMP8 framework (£3.05m over 5 years). Approved £11,400 exhibition stand budget for the UK Water Utilities Summit and routine 3-year lease extension for Kelham Wharf House floors 2–3."
            }
          ]
        },
        {
          "heading": "2. Series B Reserved-Matter Governance (Clause 7.3)",
          "entries": [
            {
              "pinId": "d15-p03",
              "contextLabel": "Board Minutes · Clause 7.3 Export",
              "text": "Siew-Heng Low formally invoked Kalmor Industrial Holdings’ Reserved-Matter Clause 7.3 (51.4% Class B voting authority) to require that prior to signing any UK Tier-1 water utility contract exceeding £500k/year, Keldmoor must upload quarterly network topology packs, telemetry schema specifications, and pumping-site asset inventories to Kalmor’s Singapore portfolio governance portal for parent-group technical benchmarking."
            },
            {
              "pinId": "d15-p04",
              "contextLabel": "Board Minutes · CISO Sign-off Veto",
              "text": "Mr Low further noted that Kalmor retains contractual veto authority over any permanent CISO appointment or UK sovereign ring-fencing restructure that alters Keldmoor’s engineering cost base."
            }
          ]
        },
        {
          "heading": "3. Cost-Control Measures: ISO Scope & Cloud Storage",
          "entries": [
            {
              "pinId": "d15-p05",
              "contextLabel": "Board Minutes · York ISO Deferred",
              "text": "To protect Q4 EBITDA ahead of Series C discussions, the Board voted to defer extending ISO/IEC 27001 certification to Fossgate Works, York until FY2027 (saving £68,000 in audit, physical access, and HSM commissioning costs). Sheffield HQ remains the sole certified site."
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "Board Minutes · SIEM Archive Cut",
              "text": "Finance confirmed £25,200/year in Lydgate cloud savings achieved since 01 April 2026 by disabling SIEM S3 cold-log archival and capping online log retention at 14 days. Management agreed not to re-enable 365-day archival until after Fenmere onboarding revenue begins."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d15-p07",
          "contextLabel": "Board Minutes · Action",
          "text": "Action (Company Secretary): Prepare quarterly Fenmere utility topology submission pack for Kalmor Singapore portal within 30 days of contract signature."
        }
      ]
    },
    {
      "kind": "notes",
      "id": "doc-16",
      "code": "NOTE-16",
      "title": "Draft Data Protection Impact Assessment (DPIA) & Sub-Processor Legal Review",
      "subtitle": "Internal Legal Work-in-Progress — NOT FOR EXTERNAL DISTRIBUTION",
      "categoryLabel": "LEGAL MEMO (DRAFT)",
      "date": "03 Nov 2026",
      "author": "Morag Finlayson",
      "meetingLocation": "Legal & Privacy Desk, Kelham Wharf House, Sheffield",
      "attendeesPin": {
        "pinId": "d16-p01",
        "contextLabel": "DPIA Draft · Author & Status",
        "text": "Prepared by Morag Finlayson (Company Secretary & General Counsel) · Status: INCOMPLETE DRAFT v0.6 · Review requested by Samira Benkaddour."
      },
      "agendaItems": [
        {
          "heading": "1. Authorised UK Sub-Processors (Compliant)",
          "entries": [
            {
              "pinId": "d16-p02",
              "contextLabel": "DPIA Draft · FarrowRelay Compliant",
              "text": "FarrowRelay Communications Ltd (Edinburgh): Fully compliant. Executed UK GDPR Art. 28 DPA (14 Jan 2025), verified ISO 27001, UK-only processing, strictly limited to mobile number + generic outage template ID with automated 72-hour message purge. No Art. 9 medical flags leave WeirPulse."
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "DPIA Draft · Lydgate Compliant",
              "text": "Lydgate Cloud Infrastructure Ltd (Slough / Newport): Fully compliant UK sovereign hosting under executed Art. 28 DPA."
            }
          ]
        },
        {
          "heading": "2. Pending Vendor Privacy Review — Veldor Analytics Pvt Ltd",
          "entries": [
            {
              "pinId": "d16-p04",
              "contextLabel": "DPIA Draft · Veldor Onboarded by Product",
              "text": "Product engaged Veldor Analytics Pvt Ltd (Bengaluru, India) in March 2026 under a standard commercial Master Services Agreement to tune WeirPulse leakage-priority and outage-vulnerability models using nightly production extracts."
            },
            {
              "pinId": "d16-p05",
              "contextLabel": "DPIA Draft · Missing Art 28 & IDTA",
              "text": "India is not covered by a UK adequacy regulation. As of 03 Nov 2026, Legal has not yet executed a UK GDPR Article 28 Data Processing Agreement, Transfer Risk Assessment (TRA), or UK International Data Transfer Agreement (IDTA) with Veldor, while nightly ETL exports remain active on our production tenant."
            }
          ]
        },
        {
          "heading": "3. Open Legal Housekeeping",
          "entries": [
            {
              "pinId": "d16-p06",
              "contextLabel": "DPIA Draft · ICO Fee Routine",
              "text": "Routine check: Keldmoor’s ICO Data Protection Fee registration (Ref ZA882194) was renewed on schedule in August 2026. [TODO: finish Retention Schedule Appendix C before Q1 2027.]"
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d16-p07",
          "contextLabel": "DPIA Draft · Legal Action",
          "text": "Action (Legal & Cloud): Halt Bengaluru PSR export immediately or execute UK IDTA + TRA + client disclosure before Fenmere production data loads. (Escalated twice to Commercial; awaiting response.)"
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-17",
      "code": "MAIL-17",
      "title": "Cloud Infrastructure, Newport KMS Dependency & Log Retention Email Thread",
      "subtitle": "Sheffield SRE & Finance Operations Correspondence (Apr–Oct 2026)",
      "categoryLabel": "EMAIL THREAD",
      "date": "21 Oct 2026",
      "author": "Piotr Stasiakiewicz",
      "messages": [
        {
          "messageId": "m17-1",
          "from": "Piotr Stasiakiewicz <p.stasiakiewicz@keldmoor-telemetry.example>",
          "to": "Alistair Pargeter <a.pargeter@keldmoor-telemetry.example>",
          "cc": "Samira Benkaddour <s.benkaddour@keldmoor-telemetry.example>",
          "sentAt": "02 Apr 2026 16:08 BST",
          "subject": "Confirmation: SIEM S3 cold-archive disabled & OT gateway logging status",
          "headerPin": {
            "pinId": "d17-p01",
            "contextLabel": "Cloud Mail · Log Cut Header",
            "text": "From: Piotr Stasiakiewicz -> Alistair Pargeter (Cc: Samira Benkaddour) · 02 Apr 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Cloud Mail · 14-Day Retention Cut",
              "text": "As instructed by Finance yesterday (01 Apr), I have disabled the Lydgate S3 Glacier cold-log archive lifecycle rule and capped online SIEM index retention at 14 days to trim £2,100/month off our cloud bill. Anything older than two weeks is now permanently purged."
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Cloud Mail · Blind OT Gateways",
              "text": "For clarity, KM-G42 field concentrators do NOT stream syslog or security events to our SIEM either—the cellular SIM tariff caps telemetry bandwidth, so each gateway only keeps a 4 MB local ring buffer that overwrites roughly every 18 hours. If an attacker compromises a pumping-station unit, we will have almost no forensic trail."
            }
          ],
          "signature": "Piotr Stasiakiewicz | Cloud Platform & SRE Lead, Sheffield"
        },
        {
          "messageId": "m17-2",
          "from": "Piotr Stasiakiewicz <p.stasiakiewicz@keldmoor-telemetry.example>",
          "to": "Alistair Pargeter <a.pargeter@keldmoor-telemetry.example>",
          "cc": "Samira Benkaddour <s.benkaddour@keldmoor-telemetry.example>",
          "sentAt": "21 Oct 2026 11:32 BST",
          "subject": "Q4 Infrastructure Risk Update — INFRA-418 Newport KMS Backlog",
          "headerPin": {
            "pinId": "d17-p04",
            "contextLabel": "Cloud Mail · KMS Backlog Header",
            "text": "From: Piotr Stasiakiewicz -> Alistair Pargeter (Cc: Samira Benkaddour) · 21 Oct 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d17-p05",
              "contextLabel": "Cloud Mail · 24-48h True RTO",
              "text": "Flagging again in Q4 planning: INFRA-418 (independent Newport KMS HSM replica, £34k) remains unfunded. Because Newport’s standby cluster must unwrap backup envelope keys against kms.uk-slh-1.lydgate-cloud.example, a full Slough outage requires manual Lydgate key-escrow intervention—putting realistic regional recovery at 24 to 48 hours."
            },
            {
              "pinId": "d17-p06",
              "contextLabel": "Cloud Mail · Routine Patch Note",
              "text": "On a brighter note, TLS 1.3 mTLS edge enforcement and FIDO2 admin SSO are completely solid ahead of Loxley’s CREST pen-test next month."
            }
          ],
          "signature": "Piotr Stasiakiewicz | Cloud Platform & SRE Lead, Sheffield"
        }
      ]
    },
    {
      "kind": "policy",
      "id": "doc-18",
      "code": "RUN-18",
      "title": "York Field Gateway Provisioning & Maintenance Runbook",
      "subtitle": "Internal Operational Procedure KM-OT-OPS-04 (Fossgate Works, York)",
      "categoryLabel": "OT RUNBOOK",
      "date": "11 Sep 2026",
      "author": "Fergus MacQuillan",
      "docControl": {
        "versionPin": {
          "pinId": "d18-p01",
          "contextLabel": "York Runbook · Version",
          "text": "Version 1.9 (Internal Working Draft) — Updated 11 September 2026"
        },
        "ownerPin": {
          "pinId": "d18-p02",
          "contextLabel": "York Runbook · Owner",
          "text": "Fergus MacQuillan, Principal Firmware & Embedded Systems Engineer (York)"
        },
        "reviewCyclePin": {
          "pinId": "d18-p03",
          "contextLabel": "York Runbook · Review",
          "text": "Updated ad hoc by York OT bench engineers (not under Sheffield ISO 27001 document control)"
        },
        "classificationPin": {
          "pinId": "d18-p04",
          "contextLabel": "York Runbook · Classification",
          "text": "INTERNAL ENGINEERING ONLY"
        }
      },
      "sections": [
        {
          "number": "1.",
          "heading": "KM-G42 Factory Imaging & Root SSH Key Handling",
          "clauses": [
            {
              "pinId": "d18-p05",
              "contextLabel": "York Runbook · Static Root Key",
              "text": "1.1 Every KM-G42 unit flashed at Fossgate Works receives the shared root SSH public key km_fleet_master_ed25519 (fingerprint SHA256:kM9xV3pR7nL2wQ8tJ5zB1cF6dH0yA4mN9sE2uG44Qp) baked into /root/.ssh/authorized_keys inside the base factory image."
            },
            {
              "pinId": "d18-p06",
              "contextLabel": "York Runbook · Unrotated NAS Key",
              "text": "1.2 The corresponding private key is stored without a passphrase on the York engineering NAS (\\\\yk-nas-01\\ot-tools\\keys\\km_fleet_master_ed25519) so field technicians and contractors can load it onto diagnostic laptops. The key has not been rotated since November 2023 because a failed OTA rotation risks bricking remote pumping-station gateways."
            }
          ]
        },
        {
          "number": "2.",
          "heading": "Cellular APN Routing & Remote Diagnostics",
          "clauses": [
            {
              "pinId": "d18-p07",
              "contextLabel": "York Runbook · Flat Client-to-Client APN",
              "text": "2.1 The private cellular APN concentrator (172.24.0.0/16, profile apn-km-ot01) leaves `client-to-client` routing enabled so engineers logged into one site gateway can SSH directly across the APN to neighbouring concentrators when ot-jump-yk01 experiences latency."
            }
          ]
        },
        {
          "number": "3.",
          "heading": "Legacy Hardware Disposal Log",
          "clauses": [
            {
              "pinId": "d18-p08",
              "contextLabel": "York Runbook · scada-relay-old01 Disposal",
              "text": "3.1 Legacy test relay scada-relay-old01 (10.42.99.12) was powered down, null-routed, cryptographically wiped, and transferred to certified WEEE disposal on 14 February 2025 (Disposal Certificate WEE-2025-0881). Its archived CMDB row remains read-only for five-year fixed-asset depreciation tracking."
            }
          ]
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-19",
      "code": "MAIL-19",
      "title": "Linton Conformity Assessment — ISO 27001 Surveillance Audit Scope Notice",
      "subtitle": "External Certification Body Correspondence (Mar 2026)",
      "categoryLabel": "EMAIL THREAD",
      "date": "19 Mar 2026",
      "author": "Clive Thwaites",
      "messages": [
        {
          "messageId": "m19-1",
          "from": "Clive Thwaites <c.thwaites@linton-conformity.example>",
          "to": "Samira Benkaddour <s.benkaddour@keldmoor-telemetry.example>",
          "cc": "Morag Finlayson <m.finlayson@keldmoor-telemetry.example>",
          "sentAt": "19 Mar 2026 10:15 GMT",
          "subject": "Certificate LCA-27001-88412 Re-issue & Mandatory Scope Boundary Reminder",
          "headerPin": {
            "pinId": "d19-p01",
            "contextLabel": "Certifier Mail · Header",
            "text": "From: Clive Thwaites (Linton Conformity Assessment Ltd) -> Samira Benkaddour (Cc: Morag Finlayson) · 19 Mar 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Certifier Mail · Sheffield Clean",
              "text": "Dear Samira, thank you for hosting a well-organised Year 2 surveillance audit at Kelham Wharf House, Sheffield. Zero major non-conformities were raised for Sheffield corporate IT and SaaS oversight, and re-issued certificate LCA-27001-88412 is attached."
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Certifier Mail · York Excluded Warning",
              "text": "As a mandatory UKAS impartiality reminder under Clause 9.6 of our certification agreement: Fossgate Works, York (YO1 9ZZ), all embedded KM-G42 firmware development, and OT field-gateway provisioning remain strictly OUTSIDE your certified ISMS boundary. Keldmoor must not represent York operations or KM-G42 gateway engineering as ISO/IEC 27001 certified in client tenders or security questionnaires until a formal scope-extension audit is passed."
            }
          ],
          "signature": "Clive Thwaites | Lead Certification Auditor, Linton Conformity Assessment Ltd (UKAS 0491)"
        },
        {
          "messageId": "m19-2",
          "from": "Morag Finlayson <m.finlayson@keldmoor-telemetry.example>",
          "to": "Samira Benkaddour <s.benkaddour@keldmoor-telemetry.example>",
          "sentAt": "19 Mar 2026 11:02 GMT",
          "subject": "RE: Certificate LCA-27001-88412 Re-issue & Mandatory Scope Boundary Reminder",
          "headerPin": {
            "pinId": "d19-p04",
            "contextLabel": "Certifier Mail · Morag Reply Header",
            "text": "From: Morag Finlayson -> Samira Benkaddour · 19 Mar 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p05",
              "contextLabel": "Certifier Mail · Bid Wording Note",
              "text": "Noted—I have reminded Commercial to keep tender wording strictly aligned to the Sheffield boundary on the certificate. Please let me know if the Board approves the £68k York scope extension in Q3."
            }
          ],
          "signature": "Morag Finlayson | Company Secretary & General Counsel, Keldmoor Telemetry Ltd"
        }
      ]
    },
    {
      "kind": "register",
      "id": "doc-20",
      "code": "REG-20",
      "title": "Full Infrastructure Asset & Vulnerability Scan Ledger (Raw Export)",
      "subtitle": "Unfiltered Automated Scanner & CMDB Export — Slough Cloud & Edge Brokers",
      "categoryLabel": "ASSET & SCAN LEDGER",
      "date": "07 Nov 2026",
      "author": "Security Operations Scanner Export",
      "headerNotePin": {
        "pinId": "d20-p01",
        "contextLabel": "Raw Vuln Ledger · Export Header",
        "text": "Automated scanner & CMDB ledger generated 07 Nov 2026 04:00 UTC across all Slough DMZ brokers, cloud application containers, and archived fixed-asset entries."
      },
      "columns": [
        "Asset Hostname & IP",
        "Component / Service",
        "Advisory & CVSS",
        "First Detected / Age",
        "Lifecycle & Remediation Status"
      ],
      "rows": [
        {
          "rowId": "vl-01",
          "cells": [
            {
              "pinId": "d20-p02",
              "contextLabel": "Raw Vuln · mqtt-ingest-01 Host",
              "text": "mqtt-ingest-01.keldmoor-telemetry.example (192.0.2.28 — Internet-Facing DMZ)"
            },
            {
              "pinId": "d20-p03",
              "contextLabel": "Raw Vuln · MoorMQ Component",
              "text": "MoorMQ Broker 2.4.1 (TCP 8883 telemetry ingress)"
            },
            {
              "pinId": "d20-p04",
              "contextLabel": "Raw Vuln · Critical RCE",
              "text": "ADV-MMQ-2026-09 · CRITICAL (CVSS 9.6) — Unauthenticated pre-auth packet-parser remote code execution"
            },
            {
              "pinId": "d20-p05",
              "contextLabel": "Raw Vuln · 148 Days Open",
              "text": "Detected 12 Jun 2026 (Age: 148 days)"
            },
            {
              "pinId": "d20-p06",
              "contextLabel": "Raw Vuln · Deferred Status",
              "text": "OPEN / DEFERRED — Upgrading to MoorMQ 3.x breaks KM-G42 modem handshakes; target Q2 2027."
            }
          ]
        },
        {
          "rowId": "vl-02",
          "cells": [
            {
              "pinId": "d20-p07",
              "contextLabel": "Raw Vuln · mqtt-ingest-01 High",
              "text": "mqtt-ingest-01.keldmoor-telemetry.example (192.0.2.28 — Internet-Facing DMZ)"
            },
            {
              "pinId": "d20-p08",
              "contextLabel": "Raw Vuln · Broker TLS Lib",
              "text": "MoorMQ Broker 2.4.1 / libpacket-parse 1.8"
            },
            {
              "pinId": "d20-p09",
              "contextLabel": "Raw Vuln · High DoS",
              "text": "ADV-MMQ-2026-14 · HIGH (CVSS 7.8) — Remote heap exhaustion DoS via malformed QoS-2 frame"
            },
            {
              "pinId": "d20-p10",
              "contextLabel": "Raw Vuln · 94 Days Open",
              "text": "Detected 05 Aug 2026 (Age: 94 days)"
            },
            {
              "pinId": "d20-p11",
              "contextLabel": "Raw Vuln · Deferred Status 2",
              "text": "OPEN / DEFERRED — Tracked under MoorMQ 2.4.1 freeze dependency (target Q2 2027)."
            }
          ]
        },
        {
          "rowId": "vl-03",
          "cells": [
            {
              "pinId": "d20-p12",
              "contextLabel": "Raw Vuln · wp-api-core Host",
              "text": "api.weirpulse.keldmoor-telemetry.example (192.0.2.24 — Web/API Tier)"
            },
            {
              "pinId": "d20-p13",
              "contextLabel": "Raw Vuln · OpenSSL Minor",
              "text": "openssl-3.0.13-r1 (container image)"
            },
            {
              "pinId": "d20-p14",
              "contextLabel": "Raw Vuln · High Within SLA",
              "text": "ADV-TLS-2026-41 · HIGH (CVSS 7.1) — Non-default ASN.1 verification edge case"
            },
            {
              "pinId": "d20-p15",
              "contextLabel": "Raw Vuln · 6 Days Open",
              "text": "Detected 30 Oct 2026 (8 days open · within 14-day SLA)"
            },
            {
              "pinId": "d20-p16",
              "contextLabel": "Raw Vuln · Patch Scheduled",
              "text": "SCHEDULED — Automated container rebuild queued for 08 Nov 2026 window."
            }
          ]
        },
        {
          "rowId": "vl-04",
          "cells": [
            {
              "pinId": "d20-p17",
              "contextLabel": "Raw Vuln · scada-relay-old01 Host",
              "text": "scada-relay-old01.keldmoor-telemetry.example (10.42.99.12 — Legacy CMDB Record)"
            },
            {
              "pinId": "d20-p18",
              "contextLabel": "Raw Vuln · Archived Kernel/Cert",
              "text": "Debian 10 / Expired 2024 Self-Signed TLS Cert (last scan 09 Feb 2025)"
            },
            {
              "pinId": "d20-p19",
              "contextLabel": "Raw Vuln · Historical Flag",
              "text": "HISTORICAL ARCHIVE — No active network reachability"
            },
            {
              "pinId": "d20-p20",
              "contextLabel": "Raw Vuln · Decommissioned Date",
              "text": "Decommissioned 14 Feb 2025"
            },
            {
              "pinId": "d20-p21",
              "contextLabel": "Raw Vuln · WEEE Certified",
              "text": "DECOMMISSIONED_2025-02-14 · NIC_STATE=NULL_ROUTED · WEEE_DISPOSAL_CERT=WEE-2025-0881 (retained read-only for asset audit)."
            }
          ]
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-21",
      "code": "CERT-21",
      "title": "Loxley Security Testing Ltd — CREST Penetration Test Attestation",
      "subtitle": "Independent Grey-Box Web Application & API Assessment Summary (02–06 Nov 2026)",
      "categoryLabel": "PEN-TEST REPORT",
      "date": "08 Nov 2026",
      "author": "Kirsty Alderson",
      "issuerName": "Loxley Security Testing Ltd (Harrogate, UK — CREST Member)",
      "standardTitle": "CREST-Approved Grey-Box Web & REST API Penetration Test Attestation",
      "certificateNumberPin": {
        "pinId": "d21-p01",
        "contextLabel": "Pen-Test · Engagement Ref",
        "text": "Engagement Ref: LXT-2026-0914 · Testing Window: 02–06 November 2026 (08:00–18:00 GMT daily)."
      },
      "registeredEntityPin": {
        "pinId": "d21-p02",
        "contextLabel": "Pen-Test · Authorised Egress IP",
        "text": "Authorised Testing Source Egress IP: 198.51.100.91 (Loxley Harrogate Lab NAT). All SQLi, API fuzzing, tenant-enumeration, and TLS downgrade probes from 198.51.100.91 during 02–06 Nov 2026 were authorised CREST test traffic."
      },
      "scopeStatementPin": {
        "pinId": "d21-p03",
        "contextLabel": "Pen-Test · Scoped Targets & Exclusions",
        "text": "In Scope: WeirPulse Customer Web Portal (admin.weirpulse.keldmoor-telemetry.example) and REST API (api.weirpulse.keldmoor-telemetry.example, 192.0.2.24). Explicitly OUT OF SCOPE per client instruction: OT MQTT broker (mqtt-ingest-01 / 192.0.2.28), KM-G42 field hardware/firmware, and York engineering enclave."
      },
      "coveredLocationsPin": {
        "pinId": "d21-p04",
        "contextLabel": "Pen-Test · Verified Controls",
        "text": "Key Verified Strengths: (1) FIDO2/WebAuthn hardware MFA and Entra ID SSO enforced cleanly across all admin routes with zero auth bypasses; (2) Strict TLS 1.3 mTLS enforced at ingress (TLS 1.0/1.1/1.2 downgrade probes rejected); (3) Edge WAF blocked 100% of automated SQLi payloads and cross-tenant IDOR attempts; (4) Slough PostgreSQL AES-256-GCM encryption at rest verified."
      },
      "validityDatesPin": {
        "pinId": "d21-p05",
        "contextLabel": "Pen-Test · Findings Count",
        "text": "Findings on In-Scope Web/API Tier: 0 Critical, 0 High, 1 Low (missing Permissions-Policy HTTP header), 2 Informational."
      },
      "accreditationNotePin": {
        "pinId": "d21-p06",
        "contextLabel": "Pen-Test · CREST Credentials",
        "text": "Executed by CREST Registered Penetration Testers (CRT) under signed Rules of Engagement dated 23 Oct 2026."
      },
      "signatory": "Kirsty Alderson, Principal Security Consultant — Loxley Security Testing Ltd"
    },
    {
      "kind": "email",
      "id": "doc-22",
      "code": "MAIL-22",
      "title": "UAT Synthetic Load Fixture & Data Masking Sign-Off Thread",
      "subtitle": "Norwich & Sheffield Pre-Production Testing Confirmation (Oct–Nov 2026)",
      "categoryLabel": "EMAIL THREAD",
      "date": "04 Nov 2026",
      "author": "Piotr Stasiakiewicz",
      "messages": [
        {
          "messageId": "m22-1",
          "from": "Eileen Brambleby <e.brambleby@fenmere-water.example>",
          "to": "Piotr Stasiakiewicz <p.stasiakiewicz@keldmoor-telemetry.example>",
          "sentAt": "29 Oct 2026 15:14 GMT",
          "subject": "Sign-off: Synthetic 50k UAT dataset fixture (uat_fenmere_load_50k.parquet)",
          "headerPin": {
            "pinId": "d22-p01",
            "contextLabel": "UAT Mail · Eileen Header",
            "text": "From: Eileen Brambleby (Fenmere Water Data QA Lead) -> Piotr Stasiakiewicz (Keldmoor) · 29 Oct 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p02",
              "contextLabel": "UAT Mail · Synthetic Verification",
              "text": "Hi Piotr, confirming I ran our verification script against uat_fenmere_load_50k.parquet (SHA-256: 9f4e2b71c0a3d91e...c81a) before uploading it to your staging bucket. All 50,000 rows are 100% synthetic records generated via Faker with deterministic seed SYNTHETIC_SEED_4491 and dummy NR99 postcodes—zero real Fenmere households or genuine PSR medical records are present."
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "UAT Mail · Routine UI Defect",
              "text": "Unrelated minor UAT note: the printable PDF leakage chart still clips the right-hand legend slightly when exported at A4 portrait scale. Fine to leave in the post-go-live UI backlog."
            }
          ],
          "signature": "Eileen Brambleby | Lead QA & Data Engineering Analyst, Fenmere Water plc (Norwich)"
        },
        {
          "messageId": "m22-2",
          "from": "Piotr Stasiakiewicz <p.stasiakiewicz@keldmoor-telemetry.example>",
          "to": "Eileen Brambleby <e.brambleby@fenmere-water.example>",
          "sentAt": "04 Nov 2026 11:28 GMT",
          "subject": "RE: Sign-off: Synthetic 50k UAT dataset fixture (uat_fenmere_load_50k.parquet)",
          "headerPin": {
            "pinId": "d22-p04",
            "contextLabel": "UAT Mail · Piotr Header",
            "text": "From: Piotr Stasiakiewicz -> Eileen Brambleby · 04 Nov 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p05",
              "contextLabel": "UAT Mail · Staging Run Confirmed",
              "text": "Thanks Eileen—svc-qa-runner-04 just finished the 50k synthetic ingestion benchmark on wp-uat-02 (10.42.30.14) using that exact SHA-256 fixture. Peak latency held steady at 140 ms. I have logged the PDF legend clipping bug with front-end."
            }
          ],
          "signature": "Piotr Stasiakiewicz | Cloud Platform & SRE Lead, Sheffield"
        }
      ]
    }
  ],
  "documentRequests": [
    {
      "id": "req-01",
      "documentId": "doc-11",
      "title": "SIEM, Gateway Access & Egress Telemetry Export",
      "providerName": "Keldmoor Cloud Ops (Sheffield)",
      "description": "Raw central SIEM query covering recent authentication, OTA firmware push, SFTP egress, and gateway SSH events.",
      "slotCost": 2
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "Companies House SH01/PSC04 & Overseas Registry Dossier",
      "providerName": "UK Public Registry & ACRA Cross-Check",
      "description": "Official share allotment, voting-rights schedule, and Persons with Significant Control filing for Keldmoor Telemetry Ltd.",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "Slough-to-Newport DR Failover Post-Mortem Minutes",
      "providerName": "Keldmoor Resilience Desk (Sheffield)",
      "description": "Internal exercise review documenting live regional failover outcomes and 2026 test decisions.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "York Firmware Release & ODM Compatibility Emails",
      "providerName": "Keldmoor Engineering Archive (York)",
      "description": "Correspondence between York embedded engineers and upstream firmware suppliers covering build manifests and broker compatibility.",
      "slotCost": 2
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "Q3 2026 Board Risk & Strategy Committee Minutes",
      "providerName": "Keldmoor Corporate Secretariat",
      "description": "Confidential board minutes covering investor governance matters, security budgets, and cloud cost decisions.",
      "slotCost": 2
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "Draft DPIA & Sub-Processor Legal Review Memo",
      "providerName": "Keldmoor Legal & Privacy Desk",
      "description": "Work-in-progress internal Data Protection Impact Assessment reviewing fourth-party processors and international transfer mechanisms.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "Cloud Infrastructure, KMS & Log Retention Emails",
      "providerName": "Keldmoor SRE Mail Archive",
      "description": "Internal correspondence between Cloud SRE, InfoSec, and Executive leadership on logging retention and regional recovery.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "York Field Gateway Provisioning Runbook (KM-OT-OPS-04)",
      "providerName": "Keldmoor OT Lab (Fossgate Works, York)",
      "description": "Working field-commissioning guide covering KM-G42 factory imaging, SSH credentials, cellular APN profiles, and hardware disposal.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "Linton Conformity ISO 27001 Audit Scope Letters",
      "providerName": "Keldmoor Compliance Archive",
      "description": "Correspondence from the UKAS certification body following the Q1 2026 surveillance audit.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "Unfiltered Infrastructure Asset & Vulnerability Scan Ledger",
      "providerName": "Keldmoor Security Operations",
      "description": "Raw scanner and CMDB export covering all internet-facing brokers, cloud hosts, and archived legacy assets.",
      "slotCost": 2
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "Loxley CREST Penetration Test Attestation (Nov 2026)",
      "providerName": "Loxley Security Testing Ltd / InfoSec",
      "description": "Independent CREST grey-box assessment summary including authorised egress IPs, scope boundaries, and verified controls.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "UAT Synthetic Load Fixture & Masking Sign-Off Emails",
      "providerName": "Fenmere OT & Keldmoor QA Archive",
      "description": "Email confirmation covering generation and SHA-256 verification of the 50,000-row staging load test file.",
      "slotCost": 1
    }
  ],
  "people": [
    {
      "id": "person-01",
      "name": "Samira Benkaddour",
      "role": "Head of Information Security & Assurance",
      "organisation": "Keldmoor Telemetry Ltd",
      "location": "Sheffield, UK",
      "tileAccent": "ultraviolet",
      "portraitVariant": 2,
      "slotCost": 2,
      "bio": "Joined Keldmoor fourteen months ago from a Midlands NHS Trust to professionalise Sheffield SaaS security. Proud of the controls she shipped, though still fighting for budget and visibility over the York OT lab.",
      "openingLine": "Good morning. Happy to walk through anything in our SAQ or ISO pack—we’ve worked hard over the last year to get WeirPulse’s cloud security in good shape for AMP8.",
      "defaultPinReaction": "That looks like standard operational documentation from our Sheffield or York teams—let me know if there is a specific control discrepancy you want me to check.",
      "questions": [
        {
          "id": "p01-q01",
          "prompt": "How confident are you in the web portal authentication and encryption controls?",
          "response": "Very confident on the WeirPulse web and API tier. FIDO2 hardware MFA via Entra ID SSO is mandatory for all administrators, password-only logins are blocked, and our ingress enforces TLS 1.3 mTLS—Loxley’s CREST pen-testers hammered it all last week and found zero critical or high issues.",
          "responsePinId": "p01-qp01",
          "responseContextLabel": "Interview (Samira) · Web MFA & TLS"
        },
        {
          "id": "p01-q02",
          "prompt": "Does your ISO 27001 certification cover the York firmware and OT engineering lab?",
          "response": "I’ll be straight with you: no. Certificate LCA-27001-88412 only covers Kelham Wharf House in Sheffield. I submitted a £68k budget request in Q3 to bring Fossgate Works in York into scope, and the Board deferred it to FY2027. If the SAQ still says \"all UK sites\", Commercial reused old boilerplate.",
          "responsePinId": "p01-qp02",
          "responseContextLabel": "Interview (Samira) · York ISO Exclusion"
        },
        {
          "id": "p01-q03",
          "prompt": "Did the Q3 Executive Vulnerability Summary include every internet-facing production server?",
          "response": "It covered the customer-facing WeirPulse web and API containers—wp-web-app and wp-api-core. Our OT telemetry broker mqtt-ingest-01 sits in a separate scan queue because patching it has a hardware firmware dependency. I wasn’t thrilled when Bids omitted that table from the executive PDF.",
          "responsePinId": "p01-qp03",
          "responseContextLabel": "Interview (Samira) · Filtered Vuln Scope"
        }
      ],
      "pinReactions": [
        {
          "id": "p01-r01",
          "triggerPinIds": [
            "d11-p03",
            "d11-p04",
            "d21-p02"
          ],
          "reaction": "Don’t panic over 198.51.100.91—that’s Loxley Security Testing’s Harrogate lab IP from our scheduled 2–6 November CREST grey-box test! Our WAF blocked every SQLi probe and rejected their TLS downgrade attempts cleanly.",
          "reactionPinId": "p01-rp01",
          "reactionContextLabel": "Interview (Samira) · Loxley IP Confirmed"
        },
        {
          "id": "p01-r02",
          "triggerPinIds": [
            "d11-p09",
            "d11-p10",
            "d18-p05",
            "d18-p06"
          ],
          "reaction": "Wait—let me read that timestamp again. ext-p.kett left at the end of July and we revoked his Entra ID account that afternoon! If York’s shared root SSH key is still baked into field gateways without ephemeral certificates, our corporate offboarding has zero effect on deployed utility boxes. That is a serious gap.",
          "reactionPinId": "p01-rp02",
          "reactionContextLabel": "Interview (Samira) · Offboarding Bypass Admitted"
        },
        {
          "id": "p01-r03",
          "triggerPinIds": [
            "d20-p02",
            "d20-p04",
            "d20-p05",
            "d20-p06",
            "d09-p01"
          ],
          "reaction": "Yes, that’s ADV-MMQ-2026-09 on mqtt-ingest-01—CVSS 9.6, open since June. I logged it as an overdue Critical on the raw infrastructure ledger, and Commercial stripped the broker table out of REG-09 arguing it was \"OT middleware, not the SaaS web tier.\" I pushed back in writing, clearly not hard enough.",
          "reactionPinId": "p01-rp03",
          "reactionContextLabel": "Interview (Samira) · Critical Broker RCE Stripped"
        },
        {
          "id": "p01-r04",
          "triggerPinIds": [
            "d03-p04",
            "d19-p03",
            "d15-p05"
          ],
          "reaction": "Clive Thwaites at Linton was crystal clear in March: York is outside the certified boundary. I pushed for the £68k extension in September, and the Board kicked it into next financial year.",
          "reactionPinId": "p01-rp04",
          "reactionContextLabel": "Interview (Samira) · ISO Extension Deferred"
        }
      ]
    },
    {
      "id": "person-02",
      "name": "Fergus MacQuillan",
      "role": "Principal Firmware & Embedded Systems Engineer",
      "organisation": "Keldmoor Telemetry Ltd",
      "location": "York, UK",
      "tileAccent": "amber",
      "portraitVariant": 4,
      "slotCost": 2,
      "bio": "Leads the 19-person hardware and embedded lab at Fossgate Works, York. Blunt, pragmatic, and visibly tired of Sheffield commercial decks promising controls nobody funded.",
      "openingLine": "Look, I’ve got twelve concentrators on the burn-in bench before noon, so let’s skip the brochure talk. Ask me what you actually want to know about the KM-G42.",
      "defaultPinReaction": "That’s Sheffield’s side of the house—I don’t sit in on their commercial committees or cloud billing calls.",
      "questions": [
        {
          "id": "p02-q01",
          "prompt": "Who actually compiles the KM-G42 firmware image and how do you verify its signature?",
          "response": "We write the thin Python telemetry wrapper here in York, but Drevor Microelectronics in Brno builds the mainboard Linux and cellular baseband binary—km-g42-fw-3.6.4.bin. They refuse to give us an SBOM because of \"trade secrets\", they ship the binaries unsigned, and I’ve had VERIFY_SIG=0 set in our OTA pusher since March because Sheffield never funded our HSM.",
          "responsePinId": "p02-qp01",
          "responseContextLabel": "Interview (Fergus) · Unsigned Drevor Firmware"
        },
        {
          "id": "p02-q02",
          "prompt": "How do your field engineers log into deployed KM-G42 gateways during maintenance?",
          "response": "Realistically? With km_fleet_master_ed25519—one static root SSH key flashed into the factory image of every unit and kept unencrypted on our York NAS. We haven’t rotated it since November 2023 because if an OTA key push hiccups, someone has to drive round 142 pumping stations with a serial cable. And yes, client-to-client routing is left open on the APN so techs can hop box to box.",
          "responsePinId": "p02-qp02",
          "responseContextLabel": "Interview (Fergus) · Shared Root Key & Flat APN"
        },
        {
          "id": "p02-q03",
          "prompt": "Why hasn’t the MoorMQ telemetry broker on mqtt-ingest-01 been upgraded?",
          "response": "Because Drevor’s modem stack is pinned to MQTT v3.1.1 behaviour in MoorMQ 2.4.1. When Piotr tested MoorMQ 3.x in staging, half the bench units dropped off the network. Until Drevor delivers the Q2 2027 modem firmware refresh, mqtt-ingest-01 is effectively frozen.",
          "responsePinId": "p02-qp03",
          "responseContextLabel": "Interview (Fergus) · MoorMQ Frozen on Drevor"
        }
      ],
      "pinReactions": [
        {
          "id": "p02-r01",
          "triggerPinIds": [
            "d06-p10",
            "d06-p20",
            "d11-p06",
            "d14-p02",
            "d14-p05"
          ],
          "reaction": "Yep, drops.drevor-micro.example is Vojtech’s release server in Brno. No CycloneDX SBOM, no offline HSM signature, VERIFY_SIG=0 on the OTA script. If Sheffield told your tender board we compile and sign everything in-house in the UK, they didn’t ask York first.",
          "reactionPinId": "p02-rp01",
          "reactionContextLabel": "Interview (Fergus) · Drevor Provenance Confirmed"
        },
        {
          "id": "p02-r02",
          "triggerPinIds": [
            "d10-p04",
            "d11-p09",
            "d11-p10",
            "d18-p05",
            "d18-p07"
          ],
          "reaction": "Rowan spotted that at Bungay, didn’t he? Four-second root shell, no MFA, same ed25519 key across the whole fleet. And seeing ext-p.kett still jumping across eighteen gateways on that log—honestly, I warned management two years ago that a shared unrotated NAS key was going to bite us.",
          "reactionPinId": "p02-rp02",
          "reactionContextLabel": "Interview (Fergus) · Fleet Key Exposure Confirmed"
        },
        {
          "id": "p02-r03",
          "triggerPinIds": [
            "d20-p17",
            "d20-p21",
            "d18-p08",
            "d06-p26"
          ],
          "reaction": "Ha—scada-relay-old01! Relax on that one. I personally pulled the drives, null-routed 10.42.99.12, and wheeled the chassis into the WEEE recycling cage back in February 2025. Finance just keeps the dead CMDB line on file for fixed-asset depreciation.",
          "reactionPinId": "p02-rp03",
          "reactionContextLabel": "Interview (Fergus) · Legacy Relay Decommissioned"
        }
      ]
    },
    {
      "id": "person-03",
      "name": "Verity Fothergill",
      "role": "VP of Commercial & Public Sector Bids",
      "organisation": "Keldmoor Telemetry Ltd",
      "location": "Sheffield, UK",
      "tileAccent": "coral",
      "portraitVariant": 5,
      "slotCost": 1,
      "bio": "Leads UK water and local-authority tenders from Kelham Wharf House. Smooth, articulate, and fiercely protective of the £3.05m Fenmere AMP8 signature deadline.",
      "openingLine": "Lovely to meet you—Malcolm tells me the Bungay pilot went swimmingly. We’ve turned around every assurance form promptly so you have everything needed to clear Friday’s Committee.",
      "defaultPinReaction": "I’d need to check with Engineering on the minutiae there, though I’m certain it sits comfortably within our standard AMP8 contractual warranties.",
      "questions": [
        {
          "id": "p03-q01",
          "prompt": "Who owns Keldmoor Telemetry Ltd, and what role does Kalmor Industrial Holdings play?",
          "response": "Alistair founded the firm in Sheffield and still holds 74% of the ordinary shares. Kalmor is simply a Singapore institutional Series B investor with a non-executive board observer—they don’t run our day-to-day UK operations.",
          "responsePinId": "p03-qp01",
          "responseContextLabel": "Interview (Verity) · Kalmor Downplayed"
        },
        {
          "id": "p03-q02",
          "prompt": "Are there any analytics or engineering partners outside the two sub-processors listed in REG-07?",
          "response": "Lydgate Cloud and FarrowRelay are our only production sub-processors. Product briefly experimented with an external machine-learning consultancy for leakage modelling, purely on a short-term R&D basis—nothing that affects our UK residency commitment.",
          "responsePinId": "p03-qp02",
          "responseContextLabel": "Interview (Verity) · Veldor Framed as R&D"
        },
        {
          "id": "p03-q03",
          "prompt": "Why did the Q3 Executive Vulnerability Summary exclude mqtt-ingest-01?",
          "response": "Fenmere’s tender asked for a SaaS application vulnerability posture snapshot, so we scoped REG-09 to the WeirPulse web and API containers. OT middleware has its own roadmap alongside next year’s firmware release.",
          "responsePinId": "p03-qp03",
          "responseContextLabel": "Interview (Verity) · Vuln Exclusion Defended"
        }
      ],
      "pinReactions": [
        {
          "id": "p03-r01",
          "triggerPinIds": [
            "d12-p03",
            "d12-p04",
            "d15-p03"
          ],
          "reaction": "Well—look, Class B preference voting parity and Clause 7.3 portfolio reporting are completely standard Series B investor protections in infrastructure tech. Alistair still owns 74% of the ordinary equity, which is what our SAQ summary reflected.",
          "reactionPinId": "p03-rp01",
          "reactionContextLabel": "Interview (Verity) · Concedes Class B & Clause 7.3",
          "early": {
            "questionId": "p03-q01",
            "reaction": "Every growth company files papers like that after a funding round. It’s investor boilerplate about share classes, and nobody in Singapore has ever told us how to run this business. I’d hate for it to distract your Committee from the pilot results.",
            "reactionPinId": "p03-rp04",
            "reactionContextLabel": "Interview (Verity) · Kalmor Paperwork"
          }
        },
        {
          "id": "p03-r02",
          "triggerPinIds": [
            "d06-p17",
            "d06-p24",
            "d11-p08",
            "d11-p12",
            "d16-p05"
          ],
          "reaction": "Oh—I was told Product was only sending anonymised consumption curves to Bengaluru. If the ETL pipeline is still exporting full Priority Services addresses and dialysis flags to Veldor before Legal signs the IDTA, that clearly needs tidying up before go-live.",
          "reactionPinId": "p03-rp02",
          "reactionContextLabel": "Interview (Verity) · Caught Out on Veldor PSR",
          "early": {
            "questionId": "p03-q02",
            "reaction": "That will be the leakage modelling trial. It was a small research exercise on sample data, and as far as I know it’s winding down. It has no bearing on the service Fenmere is buying.",
            "reactionPinId": "p03-rp05",
            "reactionContextLabel": "Interview (Verity) · Leakage Modelling Records"
          }
        },
        {
          "id": "p03-r03",
          "triggerPinIds": [
            "d20-p04",
            "d20-p05",
            "d09-p05"
          ],
          "reaction": "We put the scope note right at the top of REG-09—we didn’t hide anything! Anyone wanting the raw OT broker table could ask for the full ledger, just as you have.",
          "reactionPinId": "p03-rp03",
          "reactionContextLabel": "Interview (Verity) · Defends Filtered REG-09"
        }
      ]
    },
    {
      "id": "person-04",
      "name": "Piotr Stasiakiewicz",
      "role": "Cloud Platform & SRE Lead",
      "organisation": "Keldmoor Telemetry Ltd",
      "location": "Sheffield, UK",
      "tileAccent": "mint",
      "portraitVariant": 1,
      "slotCost": 2,
      "bio": "Runs WeirPulse infrastructure across Lydgate Slough and Newport plus the ETL data pipelines. Calm, methodical, and refuses to sugar-coat technical debt when asked directly.",
      "openingLine": "Hi. I drew ARCH-06 and run the Slough and Newport clusters. Ask me straight technical questions and I’ll give you straight answers.",
      "defaultPinReaction": "I can only speak to the cloud clusters, ETL jobs, and SIEM pipeline—that item sits outside my remit.",
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "If Lydgate Slough suffers a full outage tomorrow, can you actually hit your 2-hour RTO in Newport?",
          "response": "No. We tried a live failover to Newport last October and aborted after 6 hours 40 minutes because Newport’s database restore has to unwrap encryption keys against Slough’s KMS HSM, plus DNS records were hard-coded. Both 2026 exercises were paper tabletops. Until INFRA-418 gets £34k for a Newport KMS replica, realistic full-region recovery is 24 to 48 hours.",
          "responsePinId": "p04-qp01",
          "responseContextLabel": "Interview (Piotr) · Newport DR Broken"
        },
        {
          "id": "p04-q02",
          "prompt": "How far back can you search security logs across cloud workloads and KM-G42 gateways?",
          "response": "Fourteen days online, full stop. Finance had me switch off the Lydgate S3 Glacier cold-log archive on 1 April 2026 to save £2,100 a month. And KM-G42 field units don’t forward syslog to our SIEM at all—they just wrap a 4 MB local buffer every eighteen hours.",
          "responsePinId": "p04-qp02",
          "responseContextLabel": "Interview (Piotr) · 14-Day Log & Blind OT"
        },
        {
          "id": "p04-q03",
          "prompt": "What data leaves Slough for external analytics or alerting partners?",
          "response": "Two outbound paths. FarrowRelay in Edinburgh only gets a mobile number and a generic outage template ID over TLS 1.3—very clean. The second path is our nightly 01:30 SFTP export to Veldor Analytics in Bengaluru, which currently ships the full unmasked PSR household table including dialysis and oxygen-dependency flags because their leakage-priority model reads those columns directly.",
          "responsePinId": "p04-qp03",
          "responseContextLabel": "Interview (Piotr) · Veldor Unmasked PSR vs FarrowRelay"
        }
      ],
      "pinReactions": [
        {
          "id": "p04-r01",
          "triggerPinIds": [
            "d06-p12",
            "d06-p15",
            "d06-p22",
            "d13-p02",
            "d13-p03",
            "d17-p05"
          ],
          "reaction": "You spotted the Slough KMS arrow on ARCH-06—good eye. Without Slough’s HSM online, Newport’s snapshots stay locked until Lydgate performs manual key-escrow recovery. I warned Verity in October before the SAQ went out.",
          "reactionPinId": "p04-rp01",
          "reactionContextLabel": "Interview (Piotr) · Slough KMS Dependency Confirmed"
        },
        {
          "id": "p04-r02",
          "triggerPinIds": [
            "d11-p01",
            "d15-p06",
            "d17-p02",
            "d17-p03"
          ],
          "reaction": "That query-window header doesn’t lie: fourteen days online, cold archival disabled since April, and zero syslog streaming from the field concentrators. I’ve flagged the UK NIS forensic gap twice.",
          "reactionPinId": "p04-rp02",
          "reactionContextLabel": "Interview (Piotr) · Log Retention Gap Confirmed"
        },
        {
          "id": "p04-r03",
          "triggerPinIds": [
            "d06-p17",
            "d06-p24",
            "d11-p08",
            "d11-p12"
          ],
          "reaction": "Yes, that’s svc-etl-export pushing psr_uk_tenant_households_full to Bengaluru every night at 01:30 UTC. Nobody gave me a masking spec—Product told me the model needed real NHS dialysis and oxygen flags to weight burst-main dispatch priority.",
          "reactionPinId": "p04-rp03",
          "reactionContextLabel": "Interview (Piotr) · Bengaluru Export Confirmed"
        },
        {
          "id": "p04-r04",
          "triggerPinIds": [
            "d10-p06",
            "d11-p05",
            "d22-p02"
          ],
          "reaction": "No worries on uat_fenmere_load_50k.parquet—your own QA lead Eileen Brambleby verified the SHA-256 hash on 29 October. It’s 100% Faker synthetic dummy rows with fake NR99 postcodes and SYNTHETIC_SEED_4491. Zero real Fenmere data ever touched wp-uat-02.",
          "reactionPinId": "p04-rp04",
          "reactionContextLabel": "Interview (Piotr) · UAT Synthetic Confirmed"
        }
      ]
    },
    {
      "id": "person-05",
      "name": "Malcolm Bickerdyke",
      "role": "Director of Water Operations & AMP8 Delivery",
      "organisation": "Fenmere Water plc",
      "location": "Norwich, UK",
      "tileAccent": "white",
      "portraitVariant": 3,
      "slotCost": 1,
      "bio": "Internal business sponsor for the Keldmoor telemetry contract. Under relentless pressure from the Fenmere Board and Ofwat to hit AMP8 leakage reduction targets across Norfolk and Suffolk.",
      "openingLine": "Look, I respect what your risk desk does, truly—but if we miss our January AMP8 telemetry rollout, Ofwat docks us £1.4 million and re-tendering puts us back a full year.",
      "defaultPinReaction": "That looks like technical or legal detail for your team to weigh up—just tell me whether we can fix it via contract conditions without blowing our AMP8 deadline.",
      "questions": [
        {
          "id": "p05-q01",
          "prompt": "Why is Friday’s signature deadline so hard to move?",
          "response": "Ofwat’s AMP8 leakage penalty bites in January 2027, and Keldmoor’s Bungay pilot already beat every competing bid on pressure-drop accuracy by a mile. If you recommend a flat Reject, we lose 9 to 14 months re-procuring while real mains leakage stays unmonitored. Can’t we ring-fence gaps with tough pre-go-live contract gates?",
          "responsePinId": "p05-qp01",
          "responseContextLabel": "Interview (Malcolm) · AMP8 Business Case"
        },
        {
          "id": "p05-q02",
          "prompt": "Who did you meet during the executive bid dinner in Sheffield last month?",
          "response": "Alistair, Verity, and their Singapore investor chap—Siew-Heng Low. Funny enough, Low wasn’t just talking balance sheets; he asked surprisingly detailed questions about our Norfolk treated-water reservoir interconnectors and telemetry schemas, and Alistair deferred to him before signing off our volume discount.",
          "responsePinId": "p05-qp02",
          "responseContextLabel": "Interview (Malcolm) · Siew-Heng Low Oversight"
        }
      ],
      "pinReactions": [
        {
          "id": "p05-r01",
          "triggerPinIds": [
            "d12-p04",
            "d12-p05",
            "d15-p03"
          ],
          "reaction": "Hold on—their investor has 51.4% voting control and wants quarterly copies of Fenmere’s reservoir topology sent to Singapore for an overseas state-linked utility group? Bloody hell. Even with Ofwat breathing down my neck, DWI and the Board would skin me alive if I signed that without a rock-solid carve-out—or walked away altogether.",
          "reactionPinId": "p05-rp01",
          "reactionContextLabel": "Interview (Malcolm) · Alarmed by Clause 7.3 Export"
        },
        {
          "id": "p05-r02",
          "triggerPinIds": [
            "d11-p08",
            "d16-p05"
          ],
          "reaction": "They’re sending our Priority Services dialysis and oxygen list to India without an IDTA? That’s a front-page ICO fine waiting to happen. I still want to know if they can kill that feed tomorrow, or if this whole vendor is too leaky to touch.",
          "reactionPinId": "p05-rp02",
          "reactionContextLabel": "Interview (Malcolm) · Alarmed by PSR Transfer"
        }
      ]
    },
    {
      "id": "person-06",
      "name": "Morag Finlayson",
      "role": "Company Secretary & General Counsel",
      "organisation": "Keldmoor Telemetry Ltd",
      "location": "Sheffield, UK",
      "tileAccent": "ultraviolet",
      "portraitVariant": 6,
      "slotCost": 2,
      "bio": "Qualified Scottish and English solicitor managing Keldmoor’s statutory filings, contracts, and privacy governance. Careful, formal, and unwilling to contradict official records under direct questioning.",
      "openingLine": "Good afternoon. I oversee statutory governance, data protection agreements, and board secretariat matters for Keldmoor. Please cite any specific filing or clause you wish to discuss.",
      "defaultPinReaction": "That sits outside Legal Secretariat’s direct records; I cannot comment without reviewing the underlying engineering log.",
      "questions": [
        {
          "id": "p06-q01",
          "prompt": "Does any overseas shareholder hold controlling voting rights or veto powers over Keldmoor?",
          "response": "As recorded on our public Companies House PSC04 filing, Kalmor Industrial Holdings Pte. Ltd. of Singapore holds Class B Convertible Preference Shares carrying 51.4% aggregate voting rights and Reserved-Matter veto rights under Clause 7.3. Our ordinary share register still shows Alistair at 74%, which is a narrower figure than total voting rights.",
          "responsePinId": "p06-qp01",
          "responseContextLabel": "Interview (Morag) · Kalmor 51.4% Voting Confirmed"
        },
        {
          "id": "p06-q02",
          "prompt": "Are UK GDPR Article 28 DPAs and transfer safeguards in place for all vendors handling customer data?",
          "response": "Lydgate Cloud and FarrowRelay have fully executed UK GDPR Art. 28 DPAs and UK-only processing—FarrowRelay’s Edinburgh SMS workflow is spotless. However, Product engaged Veldor Analytics Pvt Ltd in Bengaluru under a generic MSA; we have not yet executed an Art. 28 DPA, Transfer Risk Assessment, or UK IDTA for them.",
          "responsePinId": "p06-qp02",
          "responseContextLabel": "Interview (Morag) · Missing Veldor DPA & IDTA"
        }
      ],
      "pinReactions": [
        {
          "id": "p06-r01",
          "triggerPinIds": [
            "d12-p03",
            "d12-p04",
            "d12-p05",
            "d15-p03",
            "d15-p04"
          ],
          "reaction": "I cannot dispute my own statutory filing or Board minutes. Kalmor holds 51.4% voting control, Qiaoteng Utility Group is Kalmor’s 82% ultimate parent per ACRA records, and Clause 7.3 currently obligates Keldmoor to archive UK utility topology specs to Singapore quarterly unless Kalmor executes a formal waiver deed.",
          "reactionPinId": "p06-rp01",
          "reactionContextLabel": "Interview (Morag) · Qiaoteng & Clause 7.3 Confirmed"
        },
        {
          "id": "p06-r02",
          "triggerPinIds": [
            "d16-p04",
            "d16-p05",
            "d11-p08",
            "d07-p01"
          ],
          "reaction": "Yes, that is my draft DPIA. Sending unmasked UK GDPR Art. 9 Priority Services health flags to Bengaluru without an Art. 28 DPA, TRA, or UK IDTA—and omitting Veldor from REG-07—is an active compliance breach I have instructed Commercial to halt before Fenmere live onboarding.",
          "reactionPinId": "p06-rp02",
          "reactionContextLabel": "Interview (Morag) · Active UK GDPR Breach Confirmed"
        },
        {
          "id": "p06-r03",
          "triggerPinIds": [
            "d03-p04",
            "d19-p03",
            "d19-p05"
          ],
          "reaction": "Correct. Following Clive Thwaites’ March email I instructed Bids to remove any claim that Fossgate Works, York is covered by ISO 27001. Seeing that line still in SAQ GOV-04 is unacceptable.",
          "reactionPinId": "p06-rp03",
          "reactionContextLabel": "Interview (Morag) · SAQ Scope Error Confirmed"
        }
      ]
    }
  ],
  "statementParts": {
    "claims": [
      {
        "id": "c-01",
        "text": "Supplier attested it is 100% UK founder-owned with no foreign parent, state linkage, or external investor veto rights."
      },
      {
        "id": "c-02",
        "text": "Supplier attested its executive directors hold UK SC security clearance for all water-sector bids."
      },
      {
        "id": "c-03",
        "text": "Supplier claimed its ICO Data Protection Fee registration and UK corporate filings are current."
      },
      {
        "id": "c-04",
        "text": "Supplier claimed ISO/IEC 27001:2022 covers the entire WeirPulse platform, KM-G42 gateway lifecycle, and all UK operating sites."
      },
      {
        "id": "c-05",
        "text": "Supplier claimed its Sheffield headquarters holds physical CCTV and biometric access controls."
      },
      {
        "id": "c-06",
        "text": "Supplier stated its November 2026 CREST penetration test covered both web APIs and field hardware."
      },
      {
        "id": "c-07",
        "text": "Supplier declared 100% UK data residency with only two UK sub-processors and no restricted international transfers of Art. 9 PSR data."
      },
      {
        "id": "c-08",
        "text": "Supplier claimed FarrowRelay Communications processes outage SMS alerts solely in Edinburgh without Art. 9 health data."
      },
      {
        "id": "c-09",
        "text": "Supplier claimed non-production UAT environments use strictly synthetic datasets with zero live customer records."
      },
      {
        "id": "c-10",
        "text": "Supplier stated all Sheffield customer support staff undergo annual UK GDPR training."
      },
      {
        "id": "c-11",
        "text": "Supplier attested KM-G42 firmware is compiled in-house in the UK with a CycloneDX SBOM and enforced offline HSM signature checks."
      },
      {
        "id": "c-12",
        "text": "Supplier claimed all open-source web libraries are scanned weekly for licence compliance."
      },
      {
        "id": "c-13",
        "text": "Supplier claimed legacy hardware assets are formally decommissioned and wiped under WEEE disposal controls."
      },
      {
        "id": "c-14",
        "text": "Supplier claimed WeirPulse admin and portal users enforce phishing-resistant FIDO2 hardware MFA with Entra ID SSO."
      },
      {
        "id": "c-15",
        "text": "Supplier attested field KM-G42 gateways use unique per-device credentials, MFA ephemeral SSH certs, and isolated hub-and-spoke APN routing."
      },
      {
        "id": "c-16",
        "text": "Supplier claimed all external HTTPS and MQTT telemetry channels enforce TLS 1.3 with mutual certificate authentication."
      },
      {
        "id": "c-17",
        "text": "Supplier stated edge WAF rules block automated SQL injection and cross-tenant enumeration against the WeirPulse API."
      },
      {
        "id": "c-18",
        "text": "Supplier guaranteed a 2-hour RTO / 15-minute RPO with independent Slough-to-Newport failover validated by live semi-annual tests."
      },
      {
        "id": "c-19",
        "text": "Supplier stated Slough PostgreSQL backups use immutable object-lock storage and AES-256-GCM encryption."
      },
      {
        "id": "c-20",
        "text": "Supplier claimed its Sheffield office maintains dual-fibre ISP failover for helpdesk voice calls."
      },
      {
        "id": "c-21",
        "text": "Supplier attested both WeirPulse cloud workloads and KM-G42 field gateways stream logs to a central SIEM with 365-day immutable retention."
      },
      {
        "id": "c-22",
        "text": "Supplier claimed Critical vulnerabilities are patched within 7 days and zero overdue Critical or High flaws remain open."
      },
      {
        "id": "c-23",
        "text": "Supplier stated automated container builds patch web-tier OpenSSL findings within its 14-day High SLA."
      },
      {
        "id": "c-24",
        "text": "Supplier claimed cyber-insurance coverage of £10m applies automatically to all third-party sub-contractors."
      }
    ],
    "evidence": [
      {
        "id": "e-01",
        "text": "Companies House SH01/PSC04 and Board Minutes show Singapore-based Kalmor Industrial Holdings (82% owned by state-linked Qiaoteng Utility Group) holds 51.4% Class B voting control, CNI contract/CISO veto rights, and Clause 7.3 quarterly UK topology export rights."
      },
      {
        "id": "e-02",
        "text": "Corporate records show the founder diluted below 10% ordinary equity and stepped down as CEO in 2025."
      },
      {
        "id": "e-03",
        "text": "Internal correspondence confirms Kalmor holds only passive non-voting debt with zero access to technical packs."
      },
      {
        "id": "e-04",
        "text": "Certificate LCA-27001-88412, Org Chart, Board Minutes, and Linton’s audit notice show certification covers Sheffield HQ only and deliberately excludes Fossgate Works, York (19 firmware/OT FTE) until FY2027."
      },
      {
        "id": "e-05",
        "text": "Linton Conformity Assessment suspended certificate LCA-27001-88412 following major non-conformities at Sheffield HQ."
      },
      {
        "id": "e-06",
        "text": "Loxley’s CREST attestation confirms web/API controls passed cleanly while MQTT brokers and KM-G42 hardware were excluded from test scope."
      },
      {
        "id": "e-07",
        "text": "Topology schematic, SIEM SFTP logs, and draft DPIA reveal undisclosed offshore vendor Veldor Analytics (Bengaluru) receives nightly unmasked Art. 9 PSR health records (482,500 live UK utility rows) with no Art. 28 DPA, TRA, or UK IDTA."
      },
      {
        "id": "e-08",
        "text": "SIEM logs and UAT emails confirm uat_fenmere_load_50k.parquet on wp-uat-02 contains live unmasked Fenmere customer addresses."
      },
      {
        "id": "e-09",
        "text": "SIEM logs and legal review confirm FarrowRelay receives only minimal outage tokens in Edinburgh under an active Art. 28 DPA."
      },
      {
        "id": "e-10",
        "text": "UAT sign-off correspondence and SIEM checksums confirm uat_fenmere_load_50k.parquet is 100% synthetic Faker data (SYNTHETIC_SEED_4491)."
      },
      {
        "id": "e-11",
        "text": "Diagram, SIEM OTA logs, and York emails prove SAQ-undisclosed ODM Drevor Microelectronics compiles closed-source KM-G42 firmware externally with no SBOM while Keldmoor runs OTA updates with signature checks disabled (VERIFY_SIG=0)."
      },
      {
        "id": "e-12",
        "text": "York lab logs show KM-G42 units download unencrypted firmware over plain HTTP directly from public GitHub mirrors."
      },
      {
        "id": "e-13",
        "text": "Asset ledger and York runbook confirm scada-relay-old01 was powered down, null-routed, and WEEE-disposed in Feb 2025."
      },
      {
        "id": "e-14",
        "text": "SIEM logs, York runbook, and pilot notes reveal a single unrotated passphrase-free root SSH key (km_fleet_master_ed25519) baked into all field gateways on a flat client-to-client APN, still used across 18 units by disabled contractor ext-p.kett."
      },
      {
        "id": "e-15",
        "text": "SIEM logs and CREST attestation show FIDO2 hardware MFA and TLS 1.3 mTLS are actively enforced on the WeirPulse web/API tier."
      },
      {
        "id": "e-16",
        "text": "SIEM logs show an uncontained external attacker at 198.51.100.91 bypassed the WAF via SQL injection and extracted tenant records."
      },
      {
        "id": "e-17",
        "text": "CREST attestation and SIEM logs confirm probes from 198.51.100.91 were authorised Loxley grey-box testing blocked by the WAF."
      },
      {
        "id": "e-18",
        "text": "Architecture schematic, DR post-mortem, and SRE emails prove the last live Slough-to-Newport failover (Oct 2025) aborted after 6h 40m due to Slough-only KMS key dependency and hard-coded DNS, with 2026 tests downgraded to tabletops (true RTO 24–48h)."
      },
      {
        "id": "e-19",
        "text": "Cloud logs show Slough backups are stored unencrypted without object-lock immutability."
      },
      {
        "id": "e-20",
        "text": "Same-region Slough restore drills failed completely and corrupted primary PostgreSQL tables."
      },
      {
        "id": "e-21",
        "text": "SIEM query metadata, Board Minutes, and SRE emails show S3 cold-log archival was disabled on 01 Apr 2026 to cut costs, capping online retention at 14 days while KM-G42 field gateways forward zero security logs (18-hour local buffer)."
      },
      {
        "id": "e-22",
        "text": "Unfiltered scan ledger and York emails expose an unpatched 148-day-old Critical CVSS 9.6 RCE (ADV-MMQ-2026-09) and 94-day High DoS on internet-facing mqtt-ingest-01 (MoorMQ 2.4.1), deferred until Q2 2027 and omitted from executive summary REG-09."
      },
      {
        "id": "e-23",
        "text": "Raw asset ledger shows an unpatched live legacy Debian 10 relay (scada-relay-old01) exposed to the internet with an expired 2024 cert."
      },
      {
        "id": "e-24",
        "text": "Raw scan export shows api.weirpulse has 14 overdue Critical web-tier flaws deliberately hidden from Loxley’s testers."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Exposes UK critical national drinking-water infrastructure telemetry and architecture to undisclosed foreign state-linked governance influence and mandatory overseas topology export, undermining UK NIS Regulations 2018 supply-chain security."
      },
      {
        "id": "m-02",
        "text": "Invalidates commercial invoice payment terms under the Public Contracts Regulations."
      },
      {
        "id": "m-03",
        "text": "Leaves the highest-risk OT hardware, firmware build, and field-provisioning operations entirely outside independent ISO/IEC 27001 audit oversight while misrepresenting assurance scope to a UK NIS OES."
      },
      {
        "id": "m-04",
        "text": "Triggers automatic revocation of Fenmere Water’s Ofwat statutory operating licence within 48 hours."
      },
      {
        "id": "m-05",
        "text": "Constitutes an unlawful restricted international transfer of UK GDPR Art. 9 Special Category health data (98,400 vulnerable PSR households) without Art. 28 DPA, TRA, or UK IDTA, exposing Fenmere to ICO enforcement and harm to medically vulnerable residents."
      },
      {
        "id": "m-06",
        "text": "Creates minor brand-reputation friction over delayed SMS boil-water text templates."
      },
      {
        "id": "m-07",
        "text": "Breaches PCI-DSS cardholder vault tokenisation standards for direct debit billing."
      },
      {
        "id": "m-08",
        "text": "Allows tampered, trojanised, or vulnerable opaque third-party firmware to be pushed undetected across 142 pumping stations and reservoirs, creating a severe supply-chain compromise and water-supply disruption vector."
      },
      {
        "id": "m-09",
        "text": "Prevents Keldmoor from exporting PDF leakage reports in A4 portrait layout."
      },
      {
        "id": "m-10",
        "text": "Enables a single stolen laptop, compromised field unit, or former contractor to obtain unauthenticated root control and pivot laterally across all 142 Fenmere OT pumping-station gateways simultaneously."
      },
      {
        "id": "m-11",
        "text": "Slows down routine password resets for Norwich customer-service advisors."
      },
      {
        "id": "m-12",
        "text": "Leaves Fenmere blind to reservoir telemetry and Priority Services outage dispatch for 24–48+ hours during a regional cloud incident, breaching contractual 2-hour RTO and UK NIS service-resilience expectations."
      },
      {
        "id": "m-13",
        "text": "Increases Slough electricity tariff surcharges during winter peak load."
      },
      {
        "id": "m-14",
        "text": "Blinds security monitoring and destroys forensic evidence beyond 14 days (and after ~18 hours on field gateways), preventing dwell-time detection and statutory UK NIS / NCSC CAF incident investigation."
      },
      {
        "id": "m-15",
        "text": "Causes excessive disk alerts on non-production UAT load-testing containers."
      },
      {
        "id": "m-16",
        "text": "Exposes the internet-facing telemetry ingestion broker to trivial unauthenticated remote code execution and service denial, providing an immediate external foothold into Keldmoor’s OT gateway fleet while concealing risk from client assurance."
      },
      {
        "id": "m-17",
        "text": "Violates internal colour-contrast accessibility targets on the customer billing portal."
      },
      {
        "id": "m-18",
        "text": "Risks exposure of live production customer data inside poorly controlled UAT staging buckets."
      },
      {
        "id": "m-19",
        "text": "Indicates active exploitation of the customer web portal by an uncontained external threat actor."
      },
      {
        "id": "m-20",
        "text": "Creates an active shadow-IT pivot point through an unpatched legacy SCADA relay server."
      }
    ]
  },
  "clauses": [
    {
      "id": "k-01",
      "text": "Every gateway has its own key, the old keys are withdrawn, and gateways can no longer reach each other, all tested by our own engineers before one is fitted."
    },
    {
      "id": "k-02",
      "text": "Firmware is signed in the UK, gateways refuse anything unsigned, and we receive a full parts list for every release, starting before the first delivery."
    },
    {
      "id": "k-03",
      "text": "Keldmoor consults us, where it is able to, before its investors use any right that affects Fenmere."
    },
    {
      "id": "k-04",
      "text": "Keldmoor uses all reasonable endeavours to restore the service within two hours if Slough fails."
    },
    {
      "id": "k-05",
      "text": "Text alerts about outages move to a second UK company, with a signed data agreement, before the first alert is sent."
    },
    {
      "id": "k-06",
      "text": "The 50,000 rows on the staging server are erased, with a certificate of destruction, before the pilot goes any further."
    },
    {
      "id": "k-07",
      "text": "The message broker is patched, and an outside tester confirms it from the internet, before any Fenmere meter connects."
    },
    {
      "id": "k-08",
      "text": "The nightly transfer to Bengaluru stops before signature, and the company there certifies that all UK household records are deleted."
    }
  ],
  "encodedSolution": "dd1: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"
};
