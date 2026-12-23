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
