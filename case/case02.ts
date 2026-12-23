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
    },
    {
      "id": "doc-23",
      "kind": "register",
      "code": "REG-23",
      "title": "Public Search: Company register",
      "subtitle": "Results for “Keldmoor”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "09 Nov 2026",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d23-p01",
        "contextLabel": "Company register · Heading",
        "text": "Every result for “Keldmoor”, newest first."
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
              "pinId": "d23-p02",
              "contextLabel": "Company register · Company 1",
              "text": "Keldmoor Telematics Ltd"
            },
            {
              "pinId": "d23-p03",
              "contextLabel": "Company register · Entry 1",
              "text": "In liquidation since 14 September 2026. Vehicle trackers and dashcams. Statement of affairs lists £412,000 owed to unsecured creditors."
            },
            {
              "pinId": "d23-p04",
              "contextLabel": "Company register · Office 1",
              "text": "Leeds"
            },
            {
              "pinId": "d23-p05",
              "contextLabel": "Company register · Filed 1",
              "text": "02 Nov 2026"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d23-p06",
              "contextLabel": "Company register · Company 2",
              "text": "Keldmoor Telemetry Ltd"
            },
            {
              "pinId": "d23-p07",
              "contextLabel": "Company register · Entry 2",
              "text": "Active. Company No. 11840295. Accounts to 31 December 2025 filed on time. Confirmation statement dated 14 March 2026. Share classes: Ordinary, Class B Preference. No charges registered."
            },
            {
              "pinId": "d23-p08",
              "contextLabel": "Company register · Office 2",
              "text": "Sheffield"
            },
            {
              "pinId": "d23-p09",
              "contextLabel": "Company register · Filed 2",
              "text": "21 Aug 2026"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d23-p10",
              "contextLabel": "Company register · Company 3",
              "text": "Keldmoor Tea Rooms Ltd"
            },
            {
              "pinId": "d23-p11",
              "contextLabel": "Company register · Entry 3",
              "text": "Active. Two cafés and a bakery. Accounts filed 11 days late."
            },
            {
              "pinId": "d23-p12",
              "contextLabel": "Company register · Office 3",
              "text": "Harrogate"
            },
            {
              "pinId": "d23-p13",
              "contextLabel": "Company register · Filed 3",
              "text": "14 May 2026"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d23-p14",
              "contextLabel": "Company register · Company 4",
              "text": "Keldmoor Estate LLP"
            },
            {
              "pinId": "d23-p15",
              "contextLabel": "Company register · Entry 4",
              "text": "Active. Grouse moor, holiday cottages and forestry. Four members."
            },
            {
              "pinId": "d23-p16",
              "contextLabel": "Company register · Office 4",
              "text": "Hexham"
            },
            {
              "pinId": "d23-p17",
              "contextLabel": "Company register · Filed 4",
              "text": "03 Feb 2026"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d23-p18",
              "contextLabel": "Company register · Company 5",
              "text": "Keldmoor Instruments Ltd"
            },
            {
              "pinId": "d23-p19",
              "contextLabel": "Company register · Entry 5",
              "text": "Dissolved at its own request. Maker of rain gauges and barometers. No debts recorded."
            },
            {
              "pinId": "d23-p20",
              "contextLabel": "Company register · Office 5",
              "text": "York"
            },
            {
              "pinId": "d23-p21",
              "contextLabel": "Company register · Filed 5",
              "text": "06 Dec 2021"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-24",
      "kind": "register",
      "code": "NEWS-24",
      "title": "Public Search: News and notices",
      "subtitle": "Results for “Keldmoor”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "09 Nov 2026",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d24-p01",
        "contextLabel": "News and notices · Heading",
        "text": "Every result for “Keldmoor”, newest first."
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
              "pinId": "d24-p02",
              "contextLabel": "News and notices · Headline 1",
              "text": "Keldmoor fined after van routes left open online"
            },
            {
              "pinId": "d24-p03",
              "contextLabel": "News and notices · Extract 1",
              "text": "Keldmoor Telematics Ltd must pay £90,000 after the movements of 3,100 delivery vans could be read without a password. The Leeds firm called in liquidators last month."
            },
            {
              "pinId": "d24-p04",
              "contextLabel": "News and notices · Source 1",
              "text": "Aire Valley Courier"
            },
            {
              "pinId": "d24-p05",
              "contextLabel": "News and notices · Date 1",
              "text": "30 Oct 2026"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d24-p06",
              "contextLabel": "News and notices · Headline 2",
              "text": "Keldmoor Telemetry on Fenmere shortlist"
            },
            {
              "pinId": "d24-p07",
              "contextLabel": "News and notices · Extract 2",
              "text": "“Sovereign, reliable and engineered in Yorkshire,” says Verity Fothergill of Keldmoor Telemetry. The firm hopes to supply 142 field units."
            },
            {
              "pinId": "d24-p08",
              "contextLabel": "News and notices · Source 2",
              "text": "Water Network Weekly"
            },
            {
              "pinId": "d24-p09",
              "contextLabel": "News and notices · Date 2",
              "text": "13 Oct 2026"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d24-p10",
              "contextLabel": "News and notices · Headline 3",
              "text": "Yorkshire telemetry firm shortlisted by Fenmere Water"
            },
            {
              "pinId": "d24-p11",
              "contextLabel": "News and notices · Extract 3",
              "text": "“Sovereign, reliable and engineered in Yorkshire,” says Verity Fothergill of Keldmoor Telemetry. The firm hopes to supply 142 field units. Issued by Keldmoor Telemetry Ltd."
            },
            {
              "pinId": "d24-p12",
              "contextLabel": "News and notices · Source 3",
              "text": "Northern Business Wire"
            },
            {
              "pinId": "d24-p13",
              "contextLabel": "News and notices · Date 3",
              "text": "12 Oct 2026"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d24-p14",
              "contextLabel": "News and notices · Headline 4",
              "text": "Speaker notes: ranking burst mains"
            },
            {
              "pinId": "d24-p15",
              "contextLabel": "News and notices · Extract 4",
              "text": "Veldor Analytics described its work for Keldmoor Telemetry, a British metering company. A new household file reaches the Bengaluru office each night, and the ranking model is retuned by morning."
            },
            {
              "pinId": "d24-p16",
              "contextLabel": "News and notices · Source 4",
              "text": "Bengaluru Data Forum"
            },
            {
              "pinId": "d24-p17",
              "contextLabel": "News and notices · Date 4",
              "text": "24 Jul 2026"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d24-p18",
              "contextLabel": "News and notices · Headline 5",
              "text": "On the bench: KM-G42 field unit"
            },
            {
              "pinId": "d24-p19",
              "contextLabel": "News and notices · Extract 5",
              "text": "The Keldmoor cabinet stayed dry through our hose and tank tests. Flow readings kept within 0.3% of the reference meter for a week. The door hinge is stiff."
            },
            {
              "pinId": "d24-p20",
              "contextLabel": "News and notices · Source 5",
              "text": "Utility Engineer"
            },
            {
              "pinId": "d24-p21",
              "contextLabel": "News and notices · Date 5",
              "text": "18 May 2026"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d24-p22",
              "contextLabel": "News and notices · Headline 6",
              "text": "Keldmoor Telemetry closes Series B round"
            },
            {
              "pinId": "d24-p23",
              "contextLabel": "News and notices · Extract 6",
              "text": "Founder Alistair Pargeter says that the money will pay for more engineers in York. The company did not name the investor."
            },
            {
              "pinId": "d24-p24",
              "contextLabel": "News and notices · Source 6",
              "text": "Steel City Ledger"
            },
            {
              "pinId": "d24-p25",
              "contextLabel": "News and notices · Date 6",
              "text": "20 Feb 2025"
            }
          ]
        }
      ]
    },
    {
      "id": "doc-25",
      "kind": "register",
      "code": "JOBS-25",
      "title": "Public Search: Job adverts",
      "subtitle": "Results for “Keldmoor”",
      "categoryLabel": "PUBLIC SEARCH",
      "date": "09 Nov 2026",
      "author": "Public sources",
      "headerNotePin": {
        "pinId": "d25-p01",
        "contextLabel": "Job adverts · Heading",
        "text": "Every result for “Keldmoor”, newest first."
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
              "pinId": "d25-p02",
              "contextLabel": "Job adverts · Vacancy 1",
              "text": "Embedded integration engineer, Keldmoor Telemetry"
            },
            {
              "pinId": "d25-p03",
              "contextLabel": "Job adverts · Extract 1",
              "text": "York. You will take finished firmware images from our overseas board supplier, add our Python telemetry layer and load them on to field units. You do not need experience of building Linux images."
            },
            {
              "pinId": "d25-p04",
              "contextLabel": "Job adverts · Source 1",
              "text": "York Engineering Jobs"
            },
            {
              "pinId": "d25-p05",
              "contextLabel": "Job adverts · Date 1",
              "text": "26 Oct 2026"
            }
          ]
        },
        {
          "rowId": "r-02",
          "cells": [
            {
              "pinId": "d25-p06",
              "contextLabel": "Job adverts · Vacancy 2",
              "text": "Bid writer, Keldmoor Telemetry"
            },
            {
              "pinId": "d25-p07",
              "contextLabel": "Job adverts · Extract 2",
              "text": "Sheffield. Water and local-authority tenders. You will look after our library of standard answers and work to short deadlines."
            },
            {
              "pinId": "d25-p08",
              "contextLabel": "Job adverts · Source 2",
              "text": "Sheffield Vacancies"
            },
            {
              "pinId": "d25-p09",
              "contextLabel": "Job adverts · Date 2",
              "text": "14 Sep 2026"
            }
          ]
        },
        {
          "rowId": "r-03",
          "cells": [
            {
              "pinId": "d25-p10",
              "contextLabel": "Job adverts · Vacancy 3",
              "text": "Complaints adviser, Keldmoor Telematics"
            },
            {
              "pinId": "d25-p11",
              "contextLabel": "Job adverts · Extract 3",
              "text": "Leeds. Temporary, paid weekly. High call volume following a data incident. Immediate start."
            },
            {
              "pinId": "d25-p12",
              "contextLabel": "Job adverts · Source 3",
              "text": "Leeds Vacancies"
            },
            {
              "pinId": "d25-p13",
              "contextLabel": "Job adverts · Date 3",
              "text": "28 Aug 2026"
            }
          ]
        },
        {
          "rowId": "r-04",
          "cells": [
            {
              "pinId": "d25-p14",
              "contextLabel": "Job adverts · Vacancy 4",
              "text": "Cloud support engineer, Keldmoor Telemetry"
            },
            {
              "pinId": "d25-p15",
              "contextLabel": "Job adverts · Extract 4",
              "text": "Sheffield. Shift work on the WeirPulse platform, on call one week in five. You will be given a hardware security key on your first day."
            },
            {
              "pinId": "d25-p16",
              "contextLabel": "Job adverts · Source 4",
              "text": "Sheffield Vacancies"
            },
            {
              "pinId": "d25-p17",
              "contextLabel": "Job adverts · Date 4",
              "text": "11 Aug 2026"
            }
          ]
        },
        {
          "rowId": "r-05",
          "cells": [
            {
              "pinId": "d25-p18",
              "contextLabel": "Job adverts · Vacancy 5",
              "text": "Field technician, Keldmoor Telemetry"
            },
            {
              "pinId": "d25-p19",
              "contextLabel": "Job adverts · Extract 5",
              "text": "York. Fit and service units at pumping stations across northern England. Van, tools and wet-weather clothing supplied."
            },
            {
              "pinId": "d25-p20",
              "contextLabel": "Job adverts · Source 5",
              "text": "York Engineering Jobs"
            },
            {
              "pinId": "d25-p21",
              "contextLabel": "Job adverts · Date 5",
              "text": "02 Jun 2026"
            }
          ]
        },
        {
          "rowId": "r-06",
          "cells": [
            {
              "pinId": "d25-p22",
              "contextLabel": "Job adverts · Vacancy 6",
              "text": "Seasonal beaters, Keldmoor Estate"
            },
            {
              "pinId": "d25-p23",
              "contextLabel": "Job adverts · Extract 6",
              "text": "Hexham. August to December. Lunch and transport from the station provided. Dogs welcome."
            },
            {
              "pinId": "d25-p24",
              "contextLabel": "Job adverts · Source 6",
              "text": "Tynedale Notices"
            },
            {
              "pinId": "d25-p25",
              "contextLabel": "Job adverts · Date 6",
              "text": "17 Mar 2026"
            }
          ]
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
    },
    {
      "id": "req-13",
      "documentId": "doc-23",
      "title": "Company register",
      "providerName": "Public sources",
      "description": "Registered companies with the supplier’s name in theirs.",
      "slotCost": 1,
      "isPublicSearch": true
    },
    {
      "id": "req-14",
      "documentId": "doc-24",
      "title": "News and notices",
      "providerName": "Public sources",
      "description": "Press and trade stories that print the supplier’s name.",
      "slotCost": 1,
      "isPublicSearch": true
    },
    {
      "id": "req-15",
      "documentId": "doc-25",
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
            "d14-p05",
            "d25-p02",
            "d25-p03"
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
            "d11-p12",
            "d24-p14",
            "d24-p15"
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
            "d07-p01",
            "d24-p14",
            "d24-p15"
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
