import type { CaseDefinition } from '../src/engine/types';

export const CASE_02: CaseDefinition = {
  "id": "keldmoor-weirpulse-2026",
  "title": "One Hundred and Forty-Two Boxes",
  "clientOrganisation": "Fenmere Water plc",
  "clientSector": "UK Regulated Water Utility & Critical National Infrastructure (NIS OES)",
  "supplierName": "Keldmoor Telemetry Ltd",
  "proposedService": "Cloud smart-meter telemetry, leakage analytics & Priority Services outage-dispatch SaaS (WeirPulse v3.6) with 142 ruggedised KM-G42 cellular/LoRaWAN field concentrators",
  "dataHeldSummary": "641,200 East Anglia household meter records (UPRN, postal address, consumption) including 98,400 Priority Services Register (PSR) UK GDPR Art. 9 Special Category medical-dependency profiles, plus live reservoir & pumping-station telemetry",
  "contractValueSummary": "£610,000 / year (5-year AMP8 framework · £3.05m total)",
  "decisionDeadlineSummary": "Friday 13 Nov 2026, 17:00 GMT (5 working days · 15 slots)",
  "briefLeadText": "Water Operations wants Keldmoor Telemetry signed by Friday 17:00 so we can hit Ofwat’s January 2027 AMP8 leakage target and avoid a £310,000 regulatory penalty. Their tender pack, ISO 27001 certificate, and Q3 vulnerability summary look spotless—yet we are putting 142 of their concentrator boxes onto our pumping stations and entrusting them with 98,400 vulnerable Priority Services households. Spend your fifteen slots wisely and give the Risk Committee a decision that holds up under DWI and ICO scrutiny.",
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
            "text": "Keldmoor Telemetry Ltd (Company No. 19418295), Kelham Wharf House, Sheffield, S3 9ZZ (57 FTE across Sheffield HQ and York engineering lab)."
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
          "text": "Water Operations wants Keldmoor Telemetry signed before close of business on Friday so field installation can start across Norfolk and Suffolk next month. Missing Ofwat’s January 2027 AMP8 leakage milestone carries a £310,000 Outcome Delivery Incentive penalty. The Board discussed that in October, set the money aside and minuted that it would sooner pay than be hurried. Malcolm Bickerdyke was at that meeting and does not always mention it."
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
            "text": "All WeirPulse cloud services and deployed KM-G42 field concentrators stream tamper-evident authentication and operational security logs to our central SIEM with 365-day immutable retention, aligned with NCSC CAF Objective C."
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
        "text": "Keldmoor Telemetry Ltd (Company Registration No. 19418295)"
      },
      "scopeStatementPin": {
        "pinId": "d03-p03",
        "contextLabel": "ISO Cert · Certified Scope",
        "text": "Commercial SaaS application hosting oversight, customer portal administration, UK corporate IT functions supporting the WeirPulse web service, and KM-G42 firmware development and field-gateway provisioning."
      },
      "coveredLocationsPin": {
        "pinId": "d03-p04",
        "contextLabel": "ISO Cert · Covered Locations",
        "text": "Certified Site(s): Kelham Wharf House, Sheffield, S3 9ZZ, and Fossgate Works, York, YO1 9ZZ, United Kingdom. (Certification applies to the management system. It is not an assurance of any individual product.)"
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
        "text": "Keldmoor Telemetry Ltd (Co. No. 19418295) — 57 Permanent FTE across two UK sites: Kelham Wharf House, Sheffield (38 FTE) and Fossgate Works, York (19 FTE)."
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
          "contextLabel": "Diagram · Flow DR Keys",
          "fromNodeId": "n-kms",
          "toNodeId": "n-dr",
          "label": "Key Replica",
          "protocol": "Continuous copy"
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
          "text": "Architecture Note 1: Standby database snapshots in Newport (uk-npt-2) are encrypted with keys held in Newport’s own KMS HSM. The Slough KMS keeps it up to date and is not needed for a restore (internal item INFRA-418, closed February 2026)."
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
          "text": "v3.1 (Apr 2026): Recovery steps updated after the live DR exercise of 19 March 2026, including the new Newport key store."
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
      "subtitle": "Raw Security Event & Egress Log Extract (Two Weeks Requested)",
      "categoryLabel": "SIEM TELEMETRY LOG",
      "date": "09 Nov 2026",
      "author": "Piotr Stasiakiewicz (Cloud Platform Export)",
      "systemName": "Keldmoor Central SIEM (siem-slh-01.keldmoor-telemetry.example)",
      "queryWindowPin": {
        "pinId": "d11-p01",
        "contextLabel": "SIEM Log · Query Metadata",
        "text": "EXPORT WINDOW: 2026-10-26 00:00 UTC to 2026-11-08 23:59 UTC (window set by requester; online index 30 days; archive 365 days; s3_archive_sink=ENABLED; active_syslog_sources=cloud-slh-01,ot-jump-yk01,km-g42-fleet)."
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
      "title": "Corporate Registry & Beneficial Ownership Dossier (SH01, PSC08 & ACRA)",
      "subtitle": "Companies House Statutory Records & Overseas PSC Cross-Check — Keldmoor Telemetry Ltd",
      "categoryLabel": "STATUTORY FILING",
      "date": "04 Nov 2026",
      "author": "Fenmere Legal & Corporate Registry Desk",
      "issuerName": "Companies House Public Register (Cardiff) & Singapore ACRA Extract",
      "standardTitle": "Companies Act 2006 (SH01 / PSC08 / CS01) & Overseas Beneficial Ownership Verification",
      "certificateNumberPin": {
        "pinId": "d12-p01",
        "contextLabel": "Companies House · Filing Reference",
        "text": "Filing Barcode: XE94K201 (Filed 21 February 2025 following Series B Recapitalisation completed 18 February 2025)"
      },
      "registeredEntityPin": {
        "pinId": "d12-p02",
        "contextLabel": "Companies House · Company Details",
        "text": "Keldmoor Telemetry Ltd (Company No. 19418295) · Registered Office: Kelham Wharf House, Sheffield, S3 9ZZ."
      },
      "scopeStatementPin": {
        "pinId": "d12-p03",
        "contextLabel": "Companies House · Share Rights & Voting Control",
        "text": "Issued Share Capital: 1,000,000 Ordinary Shares (Alistair Pargeter holds 740,000 = 74% of Ordinary class, carrying 1 vote per share) AND 1,057,613 Class B Convertible Preference Shares allotted to Kalmor Industrial Holdings Pte. Ltd. (carrying enhanced Series B voting parity representing 51.4% of aggregate general-meeting voting rights)."
      },
      "coveredLocationsPin": {
        "pinId": "d12-p04",
        "contextLabel": "Companies House · PSC & Reserved-Matter Veto",
        "text": "Kalmor Industrial Holdings Pte. Ltd. (Singapore UEN 202148912K, 18 Marina View, Singapore) holds more than 50% of voting rights, and reserved-matter veto powers under Amended Articles Clause 7.3. A private overseas company cannot be entered as a relevant legal entity, so a PSC statement (PSC08) is filed in its place."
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
      "subtitle": "Internal Resilience Review — October 2025 Live Test & 2026 Exercises",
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
          "heading": "1. Recap of the Failed Regional Failover (14 Oct 2025)",
          "entries": [
            {
              "pinId": "d13-p02",
              "contextLabel": "DR Post-Mortem · 6h 40m Abort",
              "text": "The October 2025 live regional failover drill from Lydgate Slough (uk-slh-1) to Newport (uk-npt-2) was aborted at 06:40 elapsed time without achieving service restoration."
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "DR Post-Mortem · Root Cause KMS & DNS",
              "text": "Root Cause 1: Newport snapshots could not decrypt with Slough cut off, because the only key store was in Slough. Root Cause 2: Slough DNS records were hard-coded in the telemetry ingestion pipeline. Both were closed in February 2026. Newport now has its own KMS HSM (INFRA-418, £34,000), and the DNS records switch over by themselves."
            }
          ]
        },
        {
          "heading": "2. Status of 2026 Semi-Annual Failover Exercises",
          "entries": [
            {
              "pinId": "d13-p04",
              "contextLabel": "DR Post-Mortem · 2026 Exercises",
              "text": "Both 2026 exercises were live, with Slough’s network routes cut. On 19 March service was back in Newport after 1 hour 52 minutes. On 17 September it took 1 hour 31 minutes, with 9 minutes of data to catch up. Alistair Pargeter signed both reports."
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
          "contextLabel": "DR Post-Mortem · Next Exercise",
          "text": "Action: Book the next live Slough→Newport exercise for the week of 15 March 2027. Order better biscuits than last time."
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
              "contextLabel": "Board Minutes · Kalmor’s Position",
              "text": "Mr Low confirmed that Kalmor will not waive or narrow Clause 7.3 for any customer. He said that this was put to the Company Secretary in writing on 22 September 2026, that it is final, and that he does not wish to be asked again. Kalmor also keeps its veto over any permanent CISO appointment and any UK ring-fencing of the business."
            }
          ]
        },
        {
          "heading": "3. Certificate and Cloud Costs",
          "entries": [
            {
              "pinId": "d15-p05",
              "contextLabel": "Board Minutes · York Certificate",
              "text": "The Board noted that Fossgate Works, York joined the ISO/IEC 27001 certificate in March 2026, at a cost of £68,000. A request for a brass plaque in the York reception (£240) was declined."
            },
            {
              "pinId": "d15-p06",
              "contextLabel": "Board Minutes · SIEM Archive",
              "text": "Finance asked again whether SIEM archival could be switched off, to save £25,200 a year. Management declined. The archive stays at 365 days, as customers have been told."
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
              "text": "Routine check: Keldmoor’s ICO Data Protection Fee registration was renewed on schedule in August 2026. [TODO: finish Retention Schedule Appendix C before Q1 2027.]"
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
      "title": "Cloud Infrastructure, Newport KMS & Log Retention Email Thread",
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
          "subject": "SIEM S3 cold archive & OT gateway logging",
          "headerPin": {
            "pinId": "d17-p01",
            "contextLabel": "Cloud Mail · Archive Header",
            "text": "From: Piotr Stasiakiewicz -> Alistair Pargeter (Cc: Samira Benkaddour) · 02 Apr 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d17-p02",
              "contextLabel": "Cloud Mail · Finance Request",
              "text": "Finance asked me yesterday (1 April) to switch off the Lydgate S3 Glacier cold-log archive, to trim £2,100/month off our cloud bill. I took it for a joke, given the date. It was not one. I have said no. We tell customers 365 days, so it stays at 365 days."
            },
            {
              "pinId": "d17-p03",
              "contextLabel": "Cloud Mail · Gateway Logging",
              "text": "For completeness, KM-G42 field concentrators send their security events to our SIEM every hour. The 4 MB local buffer holds about 18 hours, so a unit can lose its signal overnight and still catch up in the morning."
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
          "subject": "Q4 Infrastructure Risk Update — INFRA-418 Newport KMS",
          "headerPin": {
            "pinId": "d17-p04",
            "contextLabel": "Cloud Mail · KMS Header",
            "text": "From: Piotr Stasiakiewicz -> Alistair Pargeter (Cc: Samira Benkaddour) · 21 Oct 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d17-p05",
              "contextLabel": "Cloud Mail · INFRA-418",
              "text": "INFRA-418 can come off the risk list. Newport has had its own KMS HSM since February, and September’s live exercise ran on it for a whole morning with Slough cut off: 1 hour 31 minutes. Next one in March."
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
          "text": "Reviewed every year under ISO 27001 document control (next review: September 2027)"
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
      "title": "Linton Conformity Assessment — ISO 27001 Surveillance Audit Notice",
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
          "subject": "Certificate LCA-27001-88412 Re-issue & Scope",
          "headerPin": {
            "pinId": "d19-p01",
            "contextLabel": "Certifier Mail · Header",
            "text": "From: Clive Thwaites (Linton Conformity Assessment Ltd) -> Samira Benkaddour (Cc: Morag Finlayson) · 19 Mar 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p02",
              "contextLabel": "Certifier Mail · Audit Result",
              "text": "Dear Samira, thank you for hosting a well-organised Year 2 surveillance audit in Sheffield and York. No major non-conformities were raised, and re-issued certificate LCA-27001-88412 is attached."
            },
            {
              "pinId": "d19-p03",
              "contextLabel": "Certifier Mail · York",
              "text": "Fossgate Works, York (YO1 9ZZ), KM-G42 firmware development and OT field-gateway provisioning are now inside your certified boundary. My usual reminder under Clause 9.6 of our agreement: we looked at how York’s work is documented, owned and reviewed. We did not test a gateway. Please do not offer the certificate to customers as a test of one."
            }
          ],
          "signature": "Clive Thwaites | Lead Certification Auditor, Linton Conformity Assessment Ltd (UKAS 0491)"
        },
        {
          "messageId": "m19-2",
          "from": "Morag Finlayson <m.finlayson@keldmoor-telemetry.example>",
          "to": "Samira Benkaddour <s.benkaddour@keldmoor-telemetry.example>",
          "sentAt": "19 Mar 2026 11:02 GMT",
          "subject": "RE: Certificate LCA-27001-88412 Re-issue & Scope",
          "headerPin": {
            "pinId": "d19-p04",
            "contextLabel": "Certifier Mail · Morag Reply Header",
            "text": "From: Morag Finlayson -> Samira Benkaddour · 19 Mar 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d19-p05",
              "contextLabel": "Certifier Mail · Bid Wording Note",
              "text": "Noted. I have told Commercial that they may now say “all UK sites”, and that they may not say “tested by Linton”. They took it quite well."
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
              "text": "Active. Company No. 19418295. Accounts to 31 December 2025 filed on time. Confirmation statement dated 14 March 2026. Share classes: Ordinary, Class B Preference. No charges registered."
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
      "title": "Companies House SH01/PSC08 & Overseas Registry Dossier",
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
      "defaultPinReaction": "I’ve nothing to add to that as it stands—let me know if there is a specific control discrepancy you want me to check.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "doc-04",
          "doc-08"
        ],
        "reaction": "Yes, my name is on that one. I’ve nothing to add to what we put in writing."
      },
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
          "response": "Yes, since March. That was my first big project here. Linton spent a day in York and looked at how the work is written down and who owns it. Clive was careful to tell me that they had not tested a gateway, and I’d ask you to be just as careful.",
          "responsePinId": "p01-qp02",
          "responseContextLabel": "Interview (Samira) · York and ISO"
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
          "reaction": "York went on to the certificate in March, so the questionnaire is right on that one. Clive Thwaites did warn us not to sell it as a product test. A certificate tells you that we review the runbook. It doesn’t tell you what is in it.",
          "reactionPinId": "p01-rp04",
          "reactionContextLabel": "Interview (Samira) · York Certificate"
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
      "defaultPinReaction": "I’ve nothing to add on that one. Ask me about firmware or field kit and I’ll talk all day.",
      "ownWork": {
        "sourceOrPinIds": [
          "d14-p04",
          "d14-p05",
          "d14-p06",
          "doc-18"
        ],
        "reaction": "Aye, I wrote that. It says what I had to say."
      },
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
      "ownWork": {
        "sourceOrPinIds": [
          "doc-02",
          "doc-07",
          "doc-09"
        ],
        "reaction": "That one went out under my name, yes. I’d let the wording stand as submitted."
      },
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
      "defaultPinReaction": "I have nothing to add beyond what it says. The cloud clusters, ETL jobs, and SIEM pipeline are what I can speak to.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-06",
          "doc-11",
          "doc-13",
          "d17-p01",
          "d17-p02",
          "d17-p03",
          "d17-p04",
          "d17-p05",
          "d17-p06",
          "d22-p04",
          "d22-p05"
        ],
        "reaction": "That came from me. I have nothing to add to it today."
      },
      "questions": [
        {
          "id": "p04-q01",
          "prompt": "If Lydgate Slough suffers a full outage tomorrow, can you actually hit your 2-hour RTO in Newport?",
          "response": "Yes. We failed at it badly in October 2025, six hours forty and then we gave up. The keys were only in Slough. So we bought Newport its own key store, and I’ve cut Slough off twice this year to be sure. September took an hour and thirty-one minutes. It’s the part of this I sleep well about.",
          "responsePinId": "p04-qp01",
          "responseContextLabel": "Interview (Piotr) · Newport Recovery"
        },
        {
          "id": "p04-q02",
          "prompt": "How far back can you search security logs across cloud workloads and KM-G42 gateways?",
          "response": "Thirty days online and 365 in the archive, and the field units report in every hour. Finance asked me to switch the archive off in April. I said no, and I said it in writing. You only have two weeks there because two weeks is what your desk asked for.",
          "responsePinId": "p04-qp02",
          "responseContextLabel": "Interview (Piotr) · Log Retention"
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
          "reaction": "That arrow used to run the wrong way. Newport had to ask Slough for its keys, which is no help when Slough is the thing that is down. Newport has its own copy now. The failed exercise is still in the minutes because I think people should be able to read it.",
          "reactionPinId": "p04-rp01",
          "reactionContextLabel": "Interview (Piotr) · Key Stores"
        },
        {
          "id": "p04-r02",
          "triggerPinIds": [
            "d11-p01",
            "d15-p06",
            "d17-p02",
            "d17-p03"
          ],
          "reaction": "That header is the window that somebody asked for. The archive behind it goes back a year. If you want a longer extract I can run you one, but it takes about a day.",
          "reactionPinId": "p04-rp02",
          "reactionContextLabel": "Interview (Piotr) · Log Window"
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
      "openingLine": "Look, I respect what your risk desk does, truly—but if we miss our January AMP8 telemetry rollout, Ofwat docks us £310,000 and re-tendering puts us back a full year. The Board says it can live with that. I’m the one who has to explain it.",
      "defaultPinReaction": "That looks like technical or legal detail for your team to weigh up—just tell me whether we can fix it via contract conditions without blowing our AMP8 deadline.",
      "questions": [
        {
          "id": "p05-q01",
          "prompt": "Why is Friday’s signature deadline so hard to move?",
          "response": "Ofwat’s AMP8 leakage penalty bites in January 2027, and Keldmoor’s Bungay pilot already beat every competing bid on pressure-drop accuracy by a mile. If you recommend a flat Reject, we lose 9 to 14 months re-procuring. We’d carry on with the loggers we have. The Board has put the £310,000 aside already, so I can’t pretend that it would sink us.",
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
          "reaction": "Hold on—their investor has 51.4% voting control and wants quarterly copies of Fenmere’s reservoir topology sent to Singapore for an overseas state-linked utility group? Bloody hell. I can sell the Board a late project. I can’t sell them that. If Kalmor won’t sign that right away, there’s nothing for me to sign either.",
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
      "defaultPinReaction": "I have nothing to add to that on the record.",
      "ownWork": {
        "sourceOrPinIds": [
          "doc-15",
          "doc-16",
          "d19-p04",
          "d19-p05"
        ],
        "reaction": "I drafted that. It is the record, and I will not gloss it in conversation."
      },
      "questions": [
        {
          "id": "p06-q01",
          "prompt": "Does any overseas shareholder hold controlling voting rights or veto powers over Keldmoor?",
          "response": "As recorded on our public Companies House SH01 filing, Kalmor Industrial Holdings Pte. Ltd. of Singapore holds Class B Convertible Preference Shares carrying 51.4% aggregate voting rights and Reserved-Matter veto rights under Clause 7.3. Our ordinary share register still shows Alistair at 74%, which is a narrower figure than total voting rights.",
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
          "reaction": "I cannot dispute my own statutory filing or Board minutes. Kalmor holds 51.4% voting control, and Qiaoteng Utility Group is Kalmor’s 82% parent per ACRA records. I asked Kalmor for a waiver of Clause 7.3 in September. The refusal came in writing and was described as final. Anything that Keldmoor promised you on that point without Kalmor’s signature would not bind Kalmor, and I would have to tell you so.",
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
          "reaction": "Linton added Fossgate Works, York to the certificate in March, so that line of the SAQ is correct. I checked it twice. I would only ask you to read Mr Thwaites’ last two sentences as well.",
          "reactionPinId": "p06-rp03",
          "reactionContextLabel": "Interview (Morag) · York Certificate"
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
        "text": "Companies House SH01/PSC08 and Board Minutes show Singapore-based Kalmor Industrial Holdings (82% owned by state-linked Qiaoteng Utility Group) holds 51.4% Class B voting control, CNI contract/CISO veto rights, and Clause 7.3 quarterly UK topology export rights."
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
