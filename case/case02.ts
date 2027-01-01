import type { CaseDefinition } from '../src/engine/types';

export const CASE_02: CaseDefinition = {
  "id": "keldmoor-weirpulse-2026",
  "title": "One Hundred and Forty-Two Boxes",
  "clientOrganisation": "Fenmere Water plc",
  "clientSector": "UK water utility and critical national infrastructure",
  "supplierName": "Keldmoor Telemetry Ltd",
  "proposedService": "WeirPulse v3.6 collects meter readings via KM-G42 field units, tracks leaks and helps us dispatch support during outages.",
  "dataHeldSummary": "Meter readings and addresses for 641,200 East Anglian households, including medical needs for 98,400 on Priority Services, plus live pump and reservoir readings",
  "contractValueSummary": "£610,000 a year for five years (£3.05m)",
  "decisionDeadlineSummary": "Friday 13 November 2026, 17:00 GMT (5 working days · 15 slots)",
  "briefLeadText": "When a main goes, we need to know which streets will lose their water and who on those streets is on home dialysis. Keldmoor’s proposal starts with 142 boxes on our sites. Water Operations wants them in by January. There’s £310,000 riding on the leakage target, and the Committee sits on Friday.",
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
      "title": "Keldmoor Telemetry Ltd — proposed installation",
      "subtitle": "For the Risk Committee · Metering, leakage and Priority Services",
      "categoryLabel": "INTERNAL BRIEF",
      "date": "9 Nov 2026",
      "author": "Briony Pendergast",
      "fromRole": "Head of Cyber Resilience & Third-Party Assurance, Fenmere Water plc",
      "toRole": "Senior Third-Party Risk Analyst (Norwich Risk Desk)",
      "metadataRows": [
        {
          "label": "Client Entity",
          "valuePin": {
            "pinId": "d01-p01",
            "contextLabel": "Brief · Client Entity",
            "text": "Fenmere Water plc (02418903), statutory water and sewerage undertaker. Whiffler House, Norwich NR3 9ZZ."
          }
        },
        {
          "label": "Regulatory Regime",
          "valuePin": {
            "pinId": "d01-p02",
            "contextLabel": "Brief · Regulatory Regime",
            "text": "Operator of essential services under the NIS Regulations 2018. Drinking Water Inspectorate, Defra and NCSC Cyber Assessment Framework. Ofwat leakage targets (AMP8). Information Commissioner’s Office (ICO) for UK GDPR and Data Protection Act 2018."
          }
        },
        {
          "label": "Assessed Supplier",
          "valuePin": {
            "pinId": "d01-p03",
            "contextLabel": "Brief · Supplier",
            "text": "Keldmoor Telemetry Ltd (19418295), Kelham Wharf House, Sheffield S3 9ZZ. 57 staff across Sheffield and York."
          }
        },
        {
          "label": "Proposed Service & Scope",
          "valuePin": {
            "pinId": "d01-p04",
            "contextLabel": "Brief · Service Scope",
            "text": "142 ruggedised KM-G42 concentrators collect meter readings by radio (LoRaWAN) and relay them over the mobile network. Sites include pumping stations, booster sites and treated-water reservoirs. WeirPulse v3.6 tracks leaks in the cloud and coordinates Priority Services dispatch during outages."
          }
        },
        {
          "label": "Personal & Operational Data",
          "valuePin": {
            "pinId": "d01-p05",
            "contextLabel": "Brief · Data in Scope",
            "text": "641,200 East Anglian households. Property reference (UPRN), address and consumption, plus live reservoir pressure and pump readings. For 98,400 households on the Priority Services Register (PSR), medical needs include home dialysis, oxygen and help with mobility (UK GDPR Article 9)."
          }
        },
        {
          "label": "Contract & Decision Deadline",
          "valuePin": {
            "pinId": "d01-p06",
            "contextLabel": "Brief · Value & Deadline",
            "text": "£610,000 a year under the five-year AMP8 framework (£3.05m). Risk Committee decision due by 17:00 GMT on Friday 13 November 2026."
          }
        }
      ],
      "paragraphs": [
        {
          "pinId": "d01-p07",
          "contextLabel": "Brief · Commercial Pressure",
          "text": "Water Operations wants a signature on Friday to start fitting units in Norfolk and Suffolk next month. Missing Ofwat’s January 2027 leakage milestone carries a £310,000 penalty under AMP8. In October the Board set the money aside and minuted that it would sooner pay than be hurried. Malcolm Bickerdyke was at that meeting and does not always mention it."
        },
        {
          "pinId": "d01-p08",
          "contextLabel": "Brief · Assurance Objective",
          "text": "The chief executive has signed the questionnaire. The pack includes Keldmoor’s ISO 27001 certificate, details of the Slough and Newport hosting sites and a quarterly summary showing no overdue high or critical items. The proposal covers our entire Priority Services Register."
        },
        {
          "pinId": "d01-p09",
          "contextLabel": "Brief · Working Method",
          "text": "The papers on your desk cost no time. You have fifteen slots over five working days for interviews and further files. There’s more on offer than you can fit in. Give the Committee your recommendation and the independent evidence for it."
        },
        {
          "pinId": "d01-p10",
          "contextLabel": "Brief · Pilot Context",
          "text": "Rowan Kettlewell went to Bungay on Thursday. I’ve put his site notes in with the tender papers. He was pleased with the readings and the cabinet. I’d like a second pair of eyes on the visit."
        }
      ]
    },
    {
      "kind": "questionnaire",
      "id": "doc-02",
      "code": "SAQ-02",
      "title": "Keldmoor Telemetry — supplier questionnaire",
      "subtitle": "Fenmere Water · Tier 1 suppliers · WeirPulse v3.6 and KM-G42",
      "categoryLabel": "VENDOR SAQ",
      "date": "2 Nov 2026",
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
            "text": "List any parent, shareholder controlling over 25% of votes, foreign state affiliation or investor veto over UK critical infrastructure contracts or data governance."
          },
          "answerPin": {
            "pinId": "d02-p03",
            "contextLabel": "SAQ · GOV-02 Response",
            "text": "None. Keldmoor is wholly UK-owned and founder-controlled. Alistair Pargeter holds 74% of ordinary shares. No foreign parent, state-linked entity or external investor has voting control or a veto over governance, CISO appointments or UK utility contracts."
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
            "text": "Will all records, including Article 9 health flags on the Priority Services Register, stay in the UK? Have you listed all sub-processors and signed Article 28 agreements?"
          },
          "answerPin": {
            "pinId": "d02-p09",
            "contextLabel": "SAQ · DPR-01 Response",
            "text": "Yes. We store and process all customer, metering and Priority Services data in the UK. Both our sub-processors, Lydgate Cloud Infrastructure Ltd and FarrowRelay Communications Ltd, are UK companies with signed Article 28 agreements. There are no restricted international transfers."
          },
          "commentaryPin": {
            "pinId": "d02-p10",
            "contextLabel": "SAQ · DPR-01 Notes",
            "text": "See REG-07. All analytics and leakage forecasts run in our Slough tenant."
          }
        },
        {
          "rowId": "r-04",
          "refCode": "DEV-03",
          "domain": "Firmware Provenance & Code Signing",
          "questionPin": {
            "pinId": "d02-p11",
            "contextLabel": "SAQ · DEV-03 Question",
            "text": "How do you build KM-G42 firmware, check third-party components and authenticate each image before over-the-air (OTA) deployment?"
          },
          "answerPin": {
            "pinId": "d02-p12",
            "contextLabel": "SAQ · DEV-03 Response",
            "text": "We compile every image in-house in the UK, supply a complete CycloneDX software bill of materials (SBOM) and sign with our offline hardware security module key (KM-FW-ROOT-2025). Gateways verify signatures before installation and reject unsigned files."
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
            "text": "All administrators and tenant operators use Entra ID single sign-on with phishing-resistant FIDO2/WebAuthn hardware keys. Access is role-based. A password alone cannot grant access."
          },
          "commentaryPin": {
            "pinId": "d02-p16",
            "contextLabel": "SAQ · IAM-01 Notes",
            "text": "Annual CREST grey-box test by Loxley Security Testing Ltd, 2–6 November 2026."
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
            "text": "Each KM-G42 has unique credentials. Short-lived SSH certificates require multi-factor authentication through corporate single sign-on. Leavers lose access immediately. The private mobile network (APN) uses a hub and spoke layout and blocks direct traffic between gateways."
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
            "text": "Give your recovery time and data loss limits, describe the second UK region and state how often you test a live switch."
          },
          "answerPin": {
            "pinId": "d02-p24",
            "contextLabel": "SAQ · BCP-02 Response",
            "text": "We guarantee recovery within two hours and at most 15 minutes’ data loss. Lydgate Newport (uk-npt-2) stands by for Lydgate Slough (uk-slh-1) with independent key management. We test live failover every six months."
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
            "text": "How long do you retain central security logs? Do both cloud services and KM-G42 units send events to the central monitoring system (SIEM)?"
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
      "title": "Keldmoor Telemetry — organisation chart",
      "subtitle": "Executive Reporting Lines, Engineering Sites & Headcount (57 FTE)",
      "categoryLabel": "ORG CHART",
      "date": "1 Oct 2026",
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
      "title": "WeirPulse v3.6 and KM-G42 data flows",
      "subtitle": "Cloud regions, field network and external connections",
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
      "title": "Authorised sub-processors",
      "subtitle": "UK GDPR Article 28 · Schedule to the draft Fenmere agreement",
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
      "title": "Service recovery and field access policy",
      "subtitle": "KM-BCP-009 · WeirPulse and KM-G42",
      "categoryLabel": "BC/DR & OT POLICY",
      "date": "4 Apr 2026",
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
      "title": "Q3 2026 vulnerability and patching summary",
      "subtitle": "WeirPulse · Customer report",
      "categoryLabel": "VULNERABILITY SUMMARY",
      "date": "2 Nov 2026",
      "author": "Verity Fothergill (prepared from Security Ops summary)",
      "headerNotePin": {
        "pinId": "d09-p01",
        "contextLabel": "Exec Vuln Summary · Scope Footnote",
        "text": "1 August to 31 October 2026 · WeirPulse web and API containers (wp-web-app, wp-api-core). The separate infrastructure ledger covers telemetry brokers and older asset records. Loxley Security Testing Ltd will assess the web service and API on 2–6 November (annual CREST grey-box test)."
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
      "title": "Bungay pumping station · Pilot visit",
      "subtitle": "Field notes and Norwich acceptance tests",
      "categoryLabel": "SITE VISIT NOTES",
      "date": "5 Nov 2026",
      "author": "Rowan Kettlewell",
      "meetingLocation": "Bungay Pumping Station (Suffolk) & Norwich UAT Desk",
      "attendeesPin": {
        "pinId": "d10-p01",
        "contextLabel": "Pilot Notes · Attendees",
        "text": "Rowan Kettlewell (Fenmere Principal OT Architect), Fergus MacQuillan (Keldmoor Principal Firmware Engineer, York), Malcolm Bickerdyke (Fenmere Water Operations — morning walkthrough only)."
      },
      "agendaItems": [
        {
          "heading": "1. Cabinet and readings",
          "entries": [
            {
              "pinId": "d10-p02",
              "contextLabel": "Pilot Notes · Hardware Quality",
              "text": "Solid IP66 cabinet. The KM-G42 sits on a DIN rail. Over 72 hours the flow and reservoir pressure readings from 172.24.12.14 stayed within 0.2% of our own SCADA instruments. Malcolm asked to see the pressure drop on the graph again."
            },
            {
              "pinId": "d10-p03",
              "contextLabel": "Pilot Notes · mTLS Verification",
              "text": "Captured the mobile traffic to mqtt-ingest-01 (192.0.2.28:8883). TLS 1.3, certificates at both ends. No Modbus or MQTT in clear text."
            }
          ]
        },
        {
          "heading": "2. Antenna warning",
          "entries": [
            {
              "pinId": "d10-p04",
              "contextLabel": "Pilot Notes · Fast Root SSH",
              "text": "Antenna gain warning on 172.24.12.14. From his laptop Fergus had a root SSH prompt via ot-jump-yk01 in about four seconds. I saw no YubiKey or code. Asked how long the certificate lasted. His words were “the fleet key is already loaded in our York laptop profile”. Check against IAM-05."
            },
            {
              "pinId": "d10-p05",
              "contextLabel": "Pilot Notes · Firmware Versioning",
              "text": "Build on the unit was km-g42-fw-3.6.4.bin. Over tea Fergus said the baseband and Linux image came straight from the supplier. Malcolm wanted to know when the rest could go in."
            }
          ]
        },
        {
          "heading": "3. Back in Norwich",
          "entries": [
            {
              "pinId": "d10-p06",
              "contextLabel": "Pilot Notes · UAT Load File",
              "text": "On the Norwich test desk I watched wp-uat-02 (10.42.30.14) load uat_fenmere_load_50k.parquet. Column headings included uprn, postcode and psr_code. Ask Sheffield to confirm where the household rows came from."
            }
          ]
        }
      ],
      "actionItems": [
        {
          "pinId": "d10-p07",
          "contextLabel": "Pilot Notes · Action 1",
          "text": "Risk desk to request the central and gateway access logs and York’s field guide before the Committee on 13 November."
        },
        {
          "pinId": "d10-p08",
          "contextLabel": "Pilot Notes · Action 2",
          "text": "Site team to get a price for cable gland sealing kits for the other 141 units if the contract goes ahead."
        }
      ]
    },
    {
      "kind": "log",
      "id": "doc-11",
      "code": "LOG-11",
      "title": "WeirPulse security event log",
      "subtitle": "Gateway access and outbound traffic · Two weeks requested",
      "categoryLabel": "SIEM TELEMETRY LOG",
      "date": "9 Nov 2026",
      "author": "Piotr Stasiakiewicz (Cloud Platform Export)",
      "systemName": "Keldmoor Central SIEM (siem-slh-01.keldmoor-telemetry.example)",
      "queryWindowPin": {
        "pinId": "d11-p01",
        "contextLabel": "SIEM Log · Query Metadata",
        "text": "EXPORT WINDOW: 2026-10-26 00:00 UTC to 2026-11-08 23:59 UTC (window set by requester; online index 30 days; archive 365 days; s3_archive_sink=ENABLED; active_syslog_sources=cloud-slh-01,ot-jump-yk01,km-g42-fleet)."
      },
      "entries": [
        {
          "pinId": "d11-p17",
          "contextLabel": "LOG-11 · Row 01",
          "timestamp": "2026-10-27 06:00:01Z",
          "actor": "km-g42-0014",
          "sourceIp": "172.24.12.14",
          "action": "MQTT_CONNECT",
          "target": "mqtt-ingest-01.keldmoor-telemetry.example (192.0.2.28:8883)",
          "outcome": "ALLOW",
          "detail": "TLS 1.3 · device certificate valid · queue=0"
        },
        {
          "pinId": "d11-p02",
          "contextLabel": "LOG-11 · Row 02",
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
          "contextLabel": "LOG-11 · Row 03",
          "timestamp": "2026-11-02 09:14:07Z",
          "actor": "probe-anon",
          "sourceIp": "198.51.100.91",
          "action": "HTTP_POST /api/v3/auth/login",
          "target": "api.weirpulse.keldmoor-telemetry.example",
          "outcome": "BLOCK_WAF",
          "detail": "Automated SQLi payload & credential-stuffing burst (412 req/min) blocked by edge WAF rule OWASP-SQLI-942100; TLS 1.1 downgrade rejected (TLS 1.3 enforced)."
        },
        {
          "pinId": "d11-p13",
          "contextLabel": "LOG-11 · Row 04",
          "timestamp": "2026-11-03 06:00:02Z",
          "actor": "km-g42-0014",
          "sourceIp": "172.24.12.14",
          "action": "MQTT_CONNECT",
          "target": "mqtt-ingest-01.keldmoor-telemetry.example (192.0.2.28:8883)",
          "outcome": "ALLOW",
          "detail": "TLS 1.3 · device certificate valid · queue=0"
        },
        {
          "pinId": "d11-p04",
          "contextLabel": "LOG-11 · Row 05",
          "timestamp": "2026-11-03 14:22:55Z",
          "actor": "probe-anon",
          "sourceIp": "198.51.100.91",
          "action": "API_FUZZ_IDOR",
          "target": "api.weirpulse.keldmoor-telemetry.example",
          "outcome": "DENY_403",
          "detail": "1,280 tenant-ID requests · status=403 · cross-tenant reads=0 · sensitive fields returned=0"
        },
        {
          "pinId": "d11-p05",
          "contextLabel": "LOG-11 · Row 06",
          "timestamp": "2026-11-04 11:05:19Z",
          "actor": "svc-qa-runner-04",
          "sourceIp": "10.42.30.14",
          "action": "S3_GET_OBJECT",
          "target": "s3://km-uat-fixtures/uat_fenmere_load_50k.parquet",
          "outcome": "ALLOW",
          "detail": "Staging load test ingested 50,000 rows (schema: uprn, postcode, psr_code); tag=SYNTHETIC_SEED_4491; sha256=9f4e2b71c0a3d91e...c81a."
        },
        {
          "pinId": "d11-p14",
          "contextLabel": "LOG-11 · Row 07",
          "timestamp": "2026-11-04 23:00:07Z",
          "actor": "cloud-slh-01",
          "sourceIp": "10.42.18.20",
          "action": "ARCHIVE_ROTATE",
          "target": "Cloud access index",
          "outcome": "COMPLETED",
          "detail": "12 segments · checksum match"
        },
        {
          "pinId": "d11-p06",
          "contextLabel": "LOG-11 · Row 08",
          "timestamp": "2026-11-05 03:12:44Z",
          "actor": "svc-ota-deploy",
          "sourceIp": "172.24.0.14",
          "action": "OTA_FIRMWARE_PUSH",
          "target": "km-g42-pilot-group (172.24.12.14..19)",
          "outcome": "DEPLOYED",
          "detail": "Fetched km-g42-fw-3.6.4.bin from https://drops.drevor-micro.example (198.51.100.44); sig_check=SKIPPED (env VERIFY_SIG=0)."
        },
        {
          "pinId": "d11-p15",
          "contextLabel": "LOG-11 · Row 09",
          "timestamp": "2026-11-05 06:00:01Z",
          "actor": "km-g42-0014",
          "sourceIp": "172.24.12.14",
          "action": "MQTT_CONNECT",
          "target": "mqtt-ingest-01.keldmoor-telemetry.example (192.0.2.28:8883)",
          "outcome": "ALLOW",
          "detail": "TLS 1.3 · device certificate valid · queue=0"
        },
        {
          "pinId": "d11-p09",
          "contextLabel": "LOG-11 · Row 10",
          "timestamp": "2026-11-05 11:18:33Z",
          "actor": "f.macquillan -> root",
          "sourceIp": "172.24.0.10",
          "action": "SSH_PUBLICKEY_AUTH",
          "target": "172.24.12.14 (KM-G42 Bungay)",
          "outcome": "ALLOW",
          "detail": "Accepted publickey root · key=km_fleet_master_ed25519 · SHA256:kM9xV3pR7nL2wQ8tJ5zB1cF6dH0yA4mN9sE2uG44Qp · mfa_challenge=NONE · bastion_cert=NONE"
        },
        {
          "pinId": "d11-p07",
          "contextLabel": "LOG-11 · Row 11",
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
          "contextLabel": "LOG-11 · Row 12",
          "timestamp": "2026-11-06 01:30:08Z",
          "actor": "svc-etl-export",
          "sourceIp": "10.42.18.20",
          "action": "SFTP_PUT",
          "target": "ingest.veldor-analytics.example (203.0.113.71:22)",
          "outcome": "COMPLETED",
          "detail": "psr_uk_tenant_households_full_20261106.csv.gz · 112.4 MB · 482,500 rows · cols: uprn, full_address, meter_id, nhs_dialysis_flag, oxygen_dependency, mobility_code"
        },
        {
          "pinId": "d11-p16",
          "contextLabel": "LOG-11 · Row 13",
          "timestamp": "2026-11-06 23:00:06Z",
          "actor": "cloud-slh-01",
          "sourceIp": "10.42.18.20",
          "action": "ARCHIVE_ROTATE",
          "target": "Cloud access index",
          "outcome": "COMPLETED",
          "detail": "11 segments · checksum match"
        },
        {
          "pinId": "d11-p10",
          "contextLabel": "LOG-11 · Row 14",
          "timestamp": "2026-11-07 21:04:17Z",
          "actor": "ext-p.kett -> root",
          "sourceIp": "172.24.0.10",
          "action": "SSH_PUBLICKEY_AUTH",
          "target": "172.24.12.19 -> 172.24.14.88 (18 KM-G42 hosts)",
          "outcome": "ALLOW",
          "detail": "Accepted publickey root · key=km_fleet_master_ed25519 · SHA256:kM9x...44Qp · idp_state=DISABLED_2026-07-31 · 18 gateways · direct SSH hop 172.24.12.19 → 172.24.14.88"
        },
        {
          "pinId": "d11-p12",
          "contextLabel": "LOG-11 · Row 15",
          "timestamp": "2026-11-08 01:30:11Z",
          "actor": "svc-etl-export",
          "sourceIp": "10.42.18.20",
          "action": "SFTP_PUT",
          "target": "ingest.veldor-analytics.example (203.0.113.71:22)",
          "outcome": "COMPLETED",
          "detail": "psr_uk_tenant_households_full_20261108.csv.gz · 112.6 MB · 482,500 rows · cols: uprn, full_address, nhs_dialysis_flag, oxygen_dependency · nightly job 39 s"
        },
        {
          "pinId": "d11-p11",
          "contextLabel": "LOG-11 · Row 16",
          "timestamp": "2026-11-08 06:00:01Z",
          "actor": "km-g42-0014",
          "sourceIp": "172.24.12.14",
          "action": "MQTT_CONNECT",
          "target": "mqtt-ingest-01.keldmoor-telemetry.example (192.0.2.28:8883)",
          "outcome": "ALLOW",
          "detail": "Mutual TLS 1.3 · TLS_AES_256_GCM_SHA384 · device certificate CN=km-g42-0014 valid"
        }
      ]
    },
    {
      "kind": "certificate",
      "id": "doc-12",
      "code": "FILING-12",
      "title": "Keldmoor Telemetry — ownership and voting rights",
      "subtitle": "Companies House filings (SH01, PSC08) and Singapore registry extract (ACRA)",
      "categoryLabel": "STATUTORY FILING",
      "date": "4 Nov 2026",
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
        "text": "Issued capital. Ordinary shares carry one vote each. Alistair Pargeter holds 740,000 of 1,000,000 (74%). Kalmor Industrial Holdings Pte. Ltd. holds 1,057,613 Class B convertible preference shares with equal voting rights (51.4% of all votes)."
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
      "title": "Slough to Newport recovery tests",
      "subtitle": "Minutes · October 2025 exercise and 2026 results",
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
              "text": "14 October 2025. Stopped the live switch from Slough (uk-slh-1) to Newport (uk-npt-2) after six hours and forty minutes. Service had still not resumed."
            },
            {
              "pinId": "d13-p03",
              "contextLabel": "DR Post-Mortem · Root Cause KMS & DNS",
              "text": "Newport needed Slough’s keys to read its snapshots. The telemetry service also had Slough’s DNS records hard-coded. Both items closed in February 2026. Newport now has its own hardware key store (INFRA-418, £34,000) and the DNS records switch automatically."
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
      "title": "KM-G42 firmware release and broker compatibility",
      "subtitle": "York and Brno · August to October 2026",
      "categoryLabel": "EMAIL THREAD",
      "date": "14 Oct 2026",
      "author": "Fergus MacQuillan",
      "messages": [
        {
          "messageId": "m14-1",
          "from": "Vojtech Kralik <v.kralik@drevor-micro.example>",
          "to": "Fergus MacQuillan <f.macquillan@keldmoor-telemetry.example>",
          "sentAt": "18 Aug 2026, 14:22 BST",
          "subject": "RE: KM-G42 v3.6.4 · component list and signing",
          "headerPin": {
            "pinId": "d14-p01",
            "contextLabel": "Firmware Mail · Drevor Header",
            "text": "From: Vojtech Kralik (Drevor Microelectronics s.r.o., Brno) to Fergus MacQuillan (York Lab) · 18 Aug 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d14-p02",
              "contextLabel": "Firmware Mail · Drevor Refuses SBOM",
              "text": "Hi Fergus, km-g42-fw-3.6.4.bin is up on drops.drevor-micro.example. I checked again with Legal after our call last quarter. They regard the package list as a trade secret. We can’t supply source or a CycloneDX bill of materials for the cellular baseband and embedded Linux board support package."
            },
            {
              "pinId": "d14-p03",
              "contextLabel": "Firmware Mail · Unsigned Binaries",
              "text": "The image still ships unsigned. A custom bootloader for Q2 2027 depends on Keldmoor paying the one-off engineering costs. Please keep MoorMQ at 2.4.1 until the modem refresh next year. This build expects its MQTT 3.1.1 handshake and the units will drop offline on MoorMQ 3.x."
            }
          ],
          "signature": "Vojtech Kralik | Firmware Delivery Manager, Drevor Microelectronics s.r.o."
        },
        {
          "messageId": "m14-2",
          "from": "Fergus MacQuillan <f.macquillan@keldmoor-telemetry.example>",
          "to": "Piotr Stasiakiewicz <p.stasiakiewicz@keldmoor-telemetry.example>",
          "cc": "Samira Benkaddour <s.benkaddour@keldmoor-telemetry.example>",
          "sentAt": "14 Oct 2026, 09:47 BST",
          "subject": "FW: KM-G42 v3.6.4 · Bungay pilot",
          "headerPin": {
            "pinId": "d14-p04",
            "contextLabel": "Firmware Mail · Fergus Forward Header",
            "text": "From: Fergus MacQuillan to Piotr Stasiakiewicz (Cc: Samira Benkaddour) · 14 Oct 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d14-p05",
              "contextLabel": "Firmware Mail · VERIFY_SIG=0 Admitted",
              "text": "Piotr, for Bungay you’ll need the image in Vojtech’s note. All we write in York is the Python wrapper for the telemetry. We’re still waiting for the signing module (HSM) to be commissioned."
            },
            {
              "pinId": "d14-p06",
              "contextLabel": "Firmware Mail · MoorMQ Freeze",
              "text": "Can you keep mqtt-ingest-01 on MoorMQ 2.4.1? Drevor’s modems won’t talk to 3.x. We’re due the new ones in Q2 2027."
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
              "text": "Mr Low invoked clause 7.3 on behalf of Kalmor Industrial Holdings (51.4% of votes through Class B). For each UK Tier 1 water contract above £500,000 a year, the company must lodge quarterly returns on Kalmor’s Singapore portal. The parent group requires network topology plans, telemetry schemas and pumping site asset lists for technical benchmarking."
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
      "title": "Data protection impact assessment · Draft",
      "subtitle": "Sub-processor review · Internal circulation only",
      "categoryLabel": "LEGAL MEMO (DRAFT)",
      "date": "3 Nov 2026",
      "author": "Morag Finlayson",
      "meetingLocation": "Legal & Privacy Desk, Kelham Wharf House, Sheffield",
      "attendeesPin": {
        "pinId": "d16-p01",
        "contextLabel": "DPIA Draft · Author & Status",
        "text": "Prepared by Morag Finlayson (Company Secretary & General Counsel) · Status: INCOMPLETE DRAFT v0.6 · Review requested by Samira Benkaddour."
      },
      "agendaItems": [
        {
          "heading": "1. UK sub-processors",
          "entries": [
            {
              "pinId": "d16-p02",
              "contextLabel": "DPIA Draft · FarrowRelay Compliant",
              "text": "FarrowRelay Communications Ltd, Edinburgh. Article 28 agreement signed 14 January 2025. ISO 27001 verified. UK processing only. Mobile number and generic outage template ID deleted after 72 hours. No medical flags sent to FarrowRelay."
            },
            {
              "pinId": "d16-p03",
              "contextLabel": "DPIA Draft · Lydgate Compliant",
              "text": "Lydgate Cloud Infrastructure Ltd, Slough and Newport. Article 28 agreement signed. Hosting confined to the UK."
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
              "text": "No UK adequacy regulation covers India. At 3 November we have no signed Article 28 data processing agreement or UK International Data Transfer Agreement (IDTA) for Veldor. The transfer risk assessment is outstanding. The nightly job is still running in production."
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
          "text": "Legal and Cloud to stop the Bengaluru feed now or complete the IDTA, risk assessment and client disclosure before loading Fenmere records. Raised twice with Commercial. No reply to date."
        }
      ]
    },
    {
      "kind": "email",
      "id": "doc-17",
      "code": "MAIL-17",
      "title": "Newport key store and log retention",
      "subtitle": "Cloud operations and Finance · April to October 2026",
      "categoryLabel": "EMAIL THREAD",
      "date": "21 Oct 2026",
      "author": "Piotr Stasiakiewicz",
      "messages": [
        {
          "messageId": "m17-1",
          "from": "Piotr Stasiakiewicz <p.stasiakiewicz@keldmoor-telemetry.example>",
          "to": "Alistair Pargeter <a.pargeter@keldmoor-telemetry.example>",
          "cc": "Samira Benkaddour <s.benkaddour@keldmoor-telemetry.example>",
          "sentAt": "2 Apr 2026, 16:08 BST",
          "subject": "SIEM S3 cold archive & OT gateway logging",
          "headerPin": {
            "pinId": "d17-p01",
            "contextLabel": "Cloud Mail · Archive Header",
            "text": "From: Piotr Stasiakiewicz to Alistair Pargeter (Cc: Samira Benkaddour) · 2 Apr 2026"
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
          "sentAt": "21 Oct 2026, 11:32 BST",
          "subject": "Q4 Infrastructure Risk Update — INFRA-418 Newport KMS",
          "headerPin": {
            "pinId": "d17-p04",
            "contextLabel": "Cloud Mail · KMS Header",
            "text": "From: Piotr Stasiakiewicz to Alistair Pargeter (Cc: Samira Benkaddour) · 21 Oct 2026"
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
              "text": "1.1 Every KM-G42 unit flashed at Fossgate Works receives the root SSH public key km_fleet_master_ed25519 (fingerprint SHA256:kM9xV3pR7nL2wQ8tJ5zB1cF6dH0yA4mN9sE2uG44Qp) baked into /root/.ssh/authorized_keys inside the base factory image."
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
          "sentAt": "19 Mar 2026, 10:15 GMT",
          "subject": "Certificate LCA-27001-88412 Re-issue & Scope",
          "headerPin": {
            "pinId": "d19-p01",
            "contextLabel": "Certifier Mail · Header",
            "text": "From: Clive Thwaites (Linton Conformity Assessment Ltd) to Samira Benkaddour (Cc: Morag Finlayson) · 19 Mar 2026"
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
          "sentAt": "19 Mar 2026, 11:02 GMT",
          "subject": "RE: Certificate LCA-27001-88412 Re-issue & Scope",
          "headerPin": {
            "pinId": "d19-p04",
            "contextLabel": "Certifier Mail · Morag Reply Header",
            "text": "From: Morag Finlayson to Samira Benkaddour · 19 Mar 2026"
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
      "title": "Infrastructure scan and asset ledger",
      "subtitle": "Raw export · Slough cloud and telemetry brokers",
      "categoryLabel": "ASSET & SCAN LEDGER",
      "date": "7 Nov 2026",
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
      "date": "8 Nov 2026",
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
        "text": "Tested the WeirPulse portal (admin.weirpulse.keldmoor-telemetry.example) and REST API (api.weirpulse.keldmoor-telemetry.example, 192.0.2.24). Client exclusions were the MQTT broker (mqtt-ingest-01, 192.0.2.28), KM-G42 hardware and firmware, and York engineering systems."
      },
      "coveredLocationsPin": {
        "pinId": "d21-p04",
        "contextLabel": "Pen-Test · Verified Controls",
        "text": "All admin routes required Entra ID and FIDO2/WebAuthn hardware keys. No bypass found. Mutual TLS 1.3 enforced, versions 1.0–1.2 refused. The firewall blocked all SQL injection and cross-tenant object access attempts. Verified AES-256-GCM encryption at rest on PostgreSQL in Slough."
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
      "title": "Norwich load test · Data sign-off",
      "subtitle": "Norwich and Sheffield · October to November 2026",
      "categoryLabel": "EMAIL THREAD",
      "date": "4 Nov 2026",
      "author": "Piotr Stasiakiewicz",
      "messages": [
        {
          "messageId": "m22-1",
          "from": "Eileen Brambleby <e.brambleby@fenmere-water.example>",
          "to": "Piotr Stasiakiewicz <p.stasiakiewicz@keldmoor-telemetry.example>",
          "sentAt": "29 Oct 2026, 15:14 GMT",
          "subject": "Norwich load test · uat_fenmere_load_50k.parquet",
          "headerPin": {
            "pinId": "d22-p01",
            "contextLabel": "UAT Mail · Eileen Header",
            "text": "From: Eileen Brambleby (Fenmere Water Data QA Lead) to Piotr Stasiakiewicz (Keldmoor) · 29 Oct 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p02",
              "contextLabel": "UAT Mail · Synthetic Verification",
              "text": "Hi Piotr, I ran the checks here before uploading uat_fenmere_load_50k.parquet to staging. SHA-256 9f4e2b71c0a3d91e...c81a. All 50,000 rows came from Faker, seed SYNTHETIC_SEED_4491. The postcodes are all NR99. No Fenmere addresses or real Priority Services records."
            },
            {
              "pinId": "d22-p03",
              "contextLabel": "UAT Mail · Routine UI Defect",
              "text": "One for after launch. Print the leakage chart on A4 portrait and you lose the end of the key on the right. It’s the PDF that does it."
            }
          ],
          "signature": "Eileen Brambleby | Lead QA & Data Engineering Analyst, Fenmere Water plc (Norwich)"
        },
        {
          "messageId": "m22-2",
          "from": "Piotr Stasiakiewicz <p.stasiakiewicz@keldmoor-telemetry.example>",
          "to": "Eileen Brambleby <e.brambleby@fenmere-water.example>",
          "sentAt": "4 Nov 2026, 11:28 GMT",
          "subject": "RE: Norwich load test · uat_fenmere_load_50k.parquet",
          "headerPin": {
            "pinId": "d22-p04",
            "contextLabel": "UAT Mail · Piotr Header",
            "text": "From: Piotr Stasiakiewicz to Eileen Brambleby · 4 Nov 2026"
          },
          "bodyParagraphs": [
            {
              "pinId": "d22-p05",
              "contextLabel": "UAT Mail · Staging Run Confirmed",
              "text": "Thanks Eileen. Same digest here. I’ve just had the figures back from svc-qa-runner-04 on wp-uat-02 (10.42.30.14). All 50,000 rows, peak latency 140 ms. I’ve put the PDF on the list for the front-end team."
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
      "date": "9 Nov 2026",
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
      "date": "9 Nov 2026",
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
      "date": "9 Nov 2026",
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
      "title": "WeirPulse security event log",
      "providerName": "Keldmoor Cloud Ops (Sheffield)",
      "description": "Recent logins, field access, over-the-air updates and outbound file transfers from the central log (SIEM).",
      "slotCost": 2
    },
    {
      "id": "req-02",
      "documentId": "doc-12",
      "title": "UK and Singapore company filings",
      "providerName": "UK Public Registry & ACRA Cross-Check",
      "description": "Share allotments, votes and control statements from Companies House (SH01, PSC08) and the Singapore registry (ACRA).",
      "slotCost": 2
    },
    {
      "id": "req-03",
      "documentId": "doc-13",
      "title": "Slough to Newport recovery tests",
      "providerName": "Keldmoor Resilience Desk (Sheffield)",
      "description": "Minutes of the review, including live exercise timings and decisions for 2026.",
      "slotCost": 2
    },
    {
      "id": "req-04",
      "documentId": "doc-14",
      "title": "York firmware correspondence",
      "providerName": "Keldmoor Engineering Archive (York)",
      "description": "Engineers and suppliers discuss build manifests and compatibility with the telemetry broker.",
      "slotCost": 2
    },
    {
      "id": "req-05",
      "documentId": "doc-15",
      "title": "Q3 2026 Risk and Strategy Committee minutes",
      "providerName": "Keldmoor Corporate Secretariat",
      "description": "Board discussions on investor rights, security budgets and cloud costs.",
      "slotCost": 2
    },
    {
      "id": "req-06",
      "documentId": "doc-16",
      "title": "Draft data protection impact assessment",
      "providerName": "Keldmoor Legal & Privacy Desk",
      "description": "Legal’s review of sub-processors and the arrangements for transferring data abroad.",
      "slotCost": 1
    },
    {
      "id": "req-07",
      "documentId": "doc-17",
      "title": "Cloud operations correspondence",
      "providerName": "Keldmoor SRE Mail Archive",
      "description": "Internal emails about log retention, key management and regional recovery.",
      "slotCost": 1
    },
    {
      "id": "req-08",
      "documentId": "doc-18",
      "title": "York field guide (KM-OT-OPS-04)",
      "providerName": "Keldmoor OT Lab (Fossgate Works, York)",
      "description": "How York sets up the KM-G42, manages access and mobile connections, and disposes of old kit.",
      "slotCost": 1
    },
    {
      "id": "req-09",
      "documentId": "doc-19",
      "title": "Linton ISO 27001 audit letters",
      "providerName": "Keldmoor Compliance Archive",
      "description": "Correspondence with the certification body after its March visit.",
      "slotCost": 1
    },
    {
      "id": "req-10",
      "documentId": "doc-20",
      "title": "Infrastructure scan and asset ledger",
      "providerName": "Keldmoor Security Operations",
      "description": "Unfiltered results for internet-facing brokers and cloud hosts, with archived asset records.",
      "slotCost": 2
    },
    {
      "id": "req-11",
      "documentId": "doc-21",
      "title": "Loxley penetration test report",
      "providerName": "Loxley Security Testing Ltd / InfoSec",
      "description": "The November 2026 CREST test, including authorised addresses, scope and results.",
      "slotCost": 1
    },
    {
      "id": "req-12",
      "documentId": "doc-22",
      "title": "Norwich load test emails",
      "providerName": "Fenmere OT & Keldmoor QA Archive",
      "description": "How the teams prepared and checked the 50,000-row staging file, including its SHA-256 digest.",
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
      "look": { "skin": 3, "hair": "waves", "tone": "black", "top": "blazer", "colour": "green", "extra": "earrings" },
      "slotCost": 2,
      "bio": "Joined fourteen months ago from a Midlands NHS trust. Responsible for cloud security in Sheffield and still negotiating a budget and access to the York lab.",
      "openingLine": "Have you got the questionnaire we sent in? Verity and I put it together. I’ve got my copy here with the dates of the tests in the margin.",
      "defaultPinReaction": "Which control would you like me to check? I’d need to go back to the team for anything beyond what’s there.",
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
          "prompt": "How do you protect the web portal and its connections?",
          "response": "Try signing in as an administrator with just a password. Entra ID will ask for your FIDO2 hardware key. We insist on certificates at both ends of the connection and TLS 1.3. Loxley spent last week testing the web portal and API. Nothing high or critical.",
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
          "prompt": "Did the Q3 summary cover every production server open to the internet?",
          "response": "It covered the web and API containers, wp-web-app and wp-api-core. We scan the telemetry broker, mqtt-ingest-01, separately because a patch there depends on the firmware in the field. I wanted both tables in the PDF. Bids took the second one out.",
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
          "reaction": "That address, 198.51.100.91, belongs to Loxley’s Harrogate lab. I booked them for 2 to 6 November. The firewall stopped every SQL injection attempt and they couldn’t get us to accept an older version of TLS.",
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
          "reaction": "I signed off the leaver’s record for ext-p.kett at the end of July. We closed his Entra account that afternoon. Hang on. If York still uses a shared root key instead of short-lived certificates, what I signed off makes no difference at all to his access in the field.",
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
          "reaction": "I recorded ADV-MMQ-2026-09 against mqtt-ingest-01 in June. A score of 9.6. It’s in the infrastructure ledger as overdue critical. Commercial took the table out of REG-09 on the grounds that the broker belonged to field operations. I have my objection in writing, for what it’s worth.",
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
      "look": { "skin": 1, "hair": "short", "tone": "auburn", "top": "overalls", "colour": "navy", "beard": "full", "lines": true },
      "slotCost": 2,
      "bio": "Runs the 19-person hardware and firmware lab at Fossgate Works, York. Splits his time between the test bench and site visits.",
      "openingLine": "I’ve got twelve units on the burn-in bench. We’ve a bit of time before I need to check them again. What do you want to know about the KM-G42?",
      "defaultPinReaction": "You’d have to ask Sheffield. If it was on this bench I could tell you.",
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
          "prompt": "Who builds the KM-G42 image? How do you check the signature?",
          "response": "The Python wrapper’s ours. The file you’re looking at, km-g42-fw-3.6.4.bin, comes from Drevor Microelectronics in Brno. They build the Linux and cellular baseband image. Won’t give us a bill of materials, say it’s a trade secret. Sheffield never put the money up for our signing module.",
          "responsePinId": "p02-qp01",
          "responseContextLabel": "Interview (Fergus) · Unsigned Drevor Firmware"
        },
        {
          "id": "p02-q02",
          "prompt": "How do your field engineers log into deployed KM-G42 gateways during maintenance?",
          "response": "With km_fleet_master_ed25519. Same key every time. Get a remote key change wrong and somebody’s driving round every pumping station with a serial cable. So it stays put. We leave routing open between boxes on the private mobile network as well. Saves going back through York each time.",
          "responsePinId": "p02-qp02",
          "responseContextLabel": "Interview (Fergus) · Shared Root Key & Flat APN"
        },
        {
          "id": "p02-q03",
          "prompt": "Why hasn’t the MoorMQ telemetry broker on mqtt-ingest-01 been upgraded?",
          "response": "Piotr tried MoorMQ 3.x in staging. I lost half the bench. Drevor’s modems expect the MQTT 3.1.1 handshake they get from MoorMQ 2.4.1, so that’s what stays on mqtt-ingest-01 until the new firmware comes in. Q2 2027, they tell me.",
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
            "d25-p03",
            "d14-p03",
            "d10-p05"
          ],
          "reaction": "We fetch the image from Vojtech’s server in Brno, drops.drevor-micro.example. No CycloneDX list with it, no signature from our offline module. Our update script runs with VERIFY_SIG=0. Nobody asked York what to put in the bid.",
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
            "d18-p07",
            "d18-p06"
          ],
          "reaction": "Took me four seconds to get root at Bungay, no second factor. Same ed25519 key on every box. I’ve seen the logs for ext-p.kett on eighteen of them. I raised that key on the shared drive two years ago. We’ve still got the same one.",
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
          "reaction": "I wheeled scada-relay-old01 into the recycling cage myself in February 2025. Took the drives out and null-routed 10.42.99.12. Finance are still writing it down, so it has to stay on the asset list.",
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
      "look": { "skin": 1, "hair": "long", "tone": "blond", "top": "blazer", "colour": "red", "extra": "pearls" },
      "slotCost": 1,
      "bio": "Handles water and local authority bids from Kelham Wharf House. Fenmere’s five-year contract is worth £3.05m.",
      "openingLine": "Malcolm tells me the visit to Bungay went well. If you let me know what your Committee needs in the pack, I’ll see you have it in time for Friday.",
      "defaultPinReaction": "I could ask Engineering for the detail. Would a copy of the warranty do for the Committee?",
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
          "response": "Our only production sub-processors are Lydgate Cloud and FarrowRelay. Product did have a machine-learning consultancy in briefly to work on a leakage model. A research commission. Our commitment to keep your data in the UK stands.",
          "responsePinId": "p03-qp02",
          "responseContextLabel": "Interview (Verity) · Veldor Framed as R&D"
        },
        {
          "id": "p03-q03",
          "prompt": "Why did the Q3 Executive Vulnerability Summary exclude mqtt-ingest-01?",
          "response": "Fenmere asked us for a snapshot of the application. We supplied the web and API figures in REG-09. The broker sits with the field equipment and next year’s firmware programme.",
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
          "reaction": "Equal votes for preference shares and portfolio reporting under clause 7.3 are quite usual in a Series B round. The figure we gave you was Alistair’s share of the ordinary capital. That’s still 74%.",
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
            "d16-p05",
            "d16-p04",
            "d24-p14"
          ],
          "reaction": "I was told Bengaluru got anonymised consumption curves. If the nightly job is still sending Veldor full addresses and dialysis flags before Legal has signed the transfer agreement, I’ll need that dealt with before we go live.",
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
            "d09-p05",
            "d20-p07",
            "d09-p01"
          ],
          "reaction": "We put the scope at the top of page one. If your Committee wants the broker table, the full ledger is available on request.",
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
      "look": { "skin": 1, "hair": "crop", "tone": "blond", "top": "jumper", "colour": "grey", "specs": "square" },
      "slotCost": 2,
      "bio": "Runs the Slough and Newport sites and the jobs that move records between WeirPulse and its partners.",
      "openingLine": "I drew ARCH-06. If you have a particular transfer in mind, give me the time as well as the date. My logs are in UTC.",
      "defaultPinReaction": "I can speak for the two sites, the export jobs and the logs. I can’t add anything to that one.",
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
          "prompt": "If Slough went down tomorrow, could Newport take over within two hours?",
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
          "response": "Two routes. FarrowRelay in Edinburgh gets a mobile number and a message template ID over TLS 1.3. At 01:30 we send a file by SFTP to Veldor Analytics in Bengaluru for their leakage priority model. That one runs every night.",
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
            "d17-p05",
            "d06-p25"
          ],
          "reaction": "I used to draw the arrow the other way. Newport had to ask Slough for its keys, which is no help when Slough is the thing that is down. Newport has its own copy now. The failed exercise is still in the minutes because I think people should be able to read it.",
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
          "reaction": "Your desk asked me for a fortnight. The archive goes back a year. If you want a longer extract I can run you one, but it takes about a day.",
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
            "d24-p15",
            "d16-p05"
          ],
          "reaction": "At 01:30 UTC, yes. The job is svc-etl-export. It sends psr_uk_tenant_households_full to Bengaluru every night. Product wanted the actual NHS dialysis and oxygen flags to set dispatch priorities after a burst. I was never given a masking specification.",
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
          "reaction": "I matched the SHA-256 digest of uat_fenmere_load_50k.parquet to the one Eileen Brambleby checked on 29 October. The seed is SYNTHETIC_SEED_4491. Faker put every address in NR99. No real Fenmere data on wp-uat-02.",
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
      "look": { "skin": 2, "hair": "bald", "tone": "grey", "top": "suit", "colour": "brown", "beard": "moustache", "lines": true, "face": "square" },
      "slotCost": 1,
      "bio": "Responsible for reducing leakage in Norfolk and Suffolk. Sponsored the Bungay pilot and wants the rollout under way by January.",
      "openingLine": "Look, I respect what your risk desk does, truly—but if we miss our January AMP8 telemetry rollout, Ofwat docks us £310,000 and re-tendering puts us back a full year. The Board says it can live with that. I’m the one who has to explain it.",
      "defaultPinReaction": "I need to know if we can put it in the contract and still have the kit in by January.",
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
          "response": "Alistair and Verity, and Siew-Heng Low, their investor from Singapore. Low wanted to know how the treated-water reservoirs in Norfolk link up and exactly how we record the readings. When we got to the volume discount, Alistair waited for Low to give him the nod.",
          "responsePinId": "p05-qp02",
          "responseContextLabel": "Interview (Malcolm) · Siew-Heng Low Oversight"
        }
      ],
      "pinReactions": [
        {
          "id": "p05-r01",
          "triggerPinIds": ["d15-p03", "d15-p07"],
          "reaction": "Hold on—their investor has 51.4% voting control and wants quarterly copies of Fenmere’s reservoir topology sent to Singapore for an overseas state-linked utility group? Bloody hell. I can sell the Board a late project. I can’t sell them that. If Kalmor won’t sign that right away, there’s nothing for me to sign either.",
          "reactionPinId": "p05-rp01",
          "reactionContextLabel": "Interview (Malcolm) · Alarmed by Clause 7.3 Export"
        },
        {
          "id": "p05-r02",
          "triggerPinIds": [
            "d11-p08",
            "d16-p05",
            "d11-p12"
          ],
          "reaction": "Dialysis and oxygen details going to India without a transfer agreement? Can they stop that feed tomorrow? If I have to explain this to the people on our register, I’d like to be able to tell them when it stopped.",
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
      "look": { "skin": 1, "hair": "bun", "tone": "grey", "top": "cardigan", "colour": "navy", "specs": "half", "lines": true },
      "slotCost": 2,
      "bio": "Solicitor qualified in Scotland and England. Keeps the statutory registers and advises the board on contracts and data protection.",
      "openingLine": "I have the filings in date order. If we’re discussing a clause, would you give me the number so I can read the wording back to you?",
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
          "response": "The ordinary share register gives Mr Pargeter 74% of that class. For voting rights you need the SH01 allotment. Kalmor Industrial Holdings Pte. Ltd. of Singapore holds Class B convertible preference shares carrying 51.4% of all votes. Clause 7.3 gives it a veto over reserved matters.",
          "responsePinId": "p06-qp01",
          "responseContextLabel": "Interview (Morag) · Kalmor 51.4% Voting Confirmed"
        },
        {
          "id": "p06-q02",
          "prompt": "Do all suppliers handling customer records have Article 28 agreements and the necessary transfer safeguards?",
          "response": "Lydgate Cloud and FarrowRelay have signed Article 28 agreements. Both process in the UK. For Veldor Analytics in Bengaluru I have only the commercial agreement Product signed. No Article 28 agreement, no transfer risk assessment and no UK International Data Transfer Agreement.",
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
            "d24-p15",
            "d11-p12",
            "d16-p07"
          ],
          "reaction": "I put this in my draft assessment. Veldor is missing from REG-07. Sending identifiable Priority Services health data to Bengaluru without the Article 28 agreement, risk assessment or transfer agreement is already a breach. I have asked Commercial to stop the transfers before Fenmere comes on board.",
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
        "text": "An overseas investor holds more than half of the votes and can veto contracts."
      },
      {
        "id": "e-02",
        "text": "The founder has sold his shares to an overseas investor, who now runs the company."
      },
      {
        "id": "e-03",
        "text": "An overseas investor has lent the company money and may take control if it is not repaid."
      },
      {
        "id": "e-04",
        "text": "The certificate leaves out the York site, where the gateways are made ready."
      },
      {
        "id": "e-05",
        "text": "The certificate was suspended after faults were found at head office."
      },
      {
        "id": "e-06",
        "text": "The outside testers looked at the web service and did not test the gateways."
      },
      {
        "id": "e-07",
        "text": "Household health details go abroad every night to a company that is not on the list."
      },
      {
        "id": "e-08",
        "text": "The staging server holds the addresses of real customers."
      },
      {
        "id": "e-09",
        "text": "The text-message company receives only a telephone number and a template."
      },
      {
        "id": "e-10",
        "text": "The staging server holds made-up customers and no real ones."
      },
      {
        "id": "e-11",
        "text": "The gateway firmware is built by another company and installed without a signature check."
      },
      {
        "id": "e-12",
        "text": "The gateway firmware is built in York, and it is sent to the gateways without encryption."
      },
      {
        "id": "e-14",
        "text": "One key opens every gateway, and somebody who has left still uses it."
      },
      {
        "id": "e-16",
        "text": "An outside attacker got past the firewall and copied customer records."
      },
      {
        "id": "e-17",
        "text": "The attack on the web service was a test that had been agreed."
      },
      {
        "id": "e-18",
        "text": "The last live failover was given up, and the tests since then were on paper only."
      },
      {
        "id": "e-19",
        "text": "The backups are stored without encryption and can be overwritten."
      },
      {
        "id": "e-20",
        "text": "The restore tests failed and damaged the main database."
      },
      {
        "id": "e-21",
        "text": "The log archive was switched off, and only two weeks are kept."
      },
      {
        "id": "e-22",
        "text": "A critical flaw has been open for months and is not in the summary that we were sent."
      },
      {
        "id": "e-23",
        "text": "The old relay server is still running and can be reached from the internet."
      },
      {
        "id": "e-24",
        "text": "Critical flaws in the web service have been open for months."
      },
      {
        "id": "e-25",
        "text": "The gateway firmware is built in York and signed with a key that has expired."
      },
      {
        "id": "e-26",
        "text": "Household health details stay in the UK, and staff of an overseas company can look at them."
      },
      {
        "id": "e-27",
        "text": "Each gateway has its own key, and somebody who has left still holds copies of them."
      }
    ],
    "impacts": [
      {
        "id": "m-01",
        "text": "Another country could learn how our water network is laid out."
      },
      {
        "id": "m-02",
        "text": "We could be tied to a supplier that is about to be sold."
      },
      {
        "id": "m-03",
        "text": "The riskiest site could be working without any outside audit."
      },
      {
        "id": "m-04",
        "text": "We could be told that a certificate covers us when it has lapsed."
      },
      {
        "id": "m-05",
        "text": "Private facts about ill customers could be handled with no legal protection."
      },
      {
        "id": "m-06",
        "text": "Customers could miss a warning not to drink the water."
      },
      {
        "id": "m-07",
        "text": "Customers’ bank details could be exposed."
      },
      {
        "id": "m-08",
        "text": "Somebody could put tampered software into our pumping stations."
      },
      {
        "id": "m-09",
        "text": "An attack could spoil the backups as well as the live system."
      },
      {
        "id": "m-10",
        "text": "One lost laptop could give control of every pumping station."
      },
      {
        "id": "m-11",
        "text": "Somebody could sign in to the web service with a stolen password."
      },
      {
        "id": "m-12",
        "text": "We could lose sight of the network for a day or more in an outage."
      },
      {
        "id": "m-13",
        "text": "One customer of the supplier could read another’s data."
      },
      {
        "id": "m-14",
        "text": "Nobody could find out afterwards how an attacker got in."
      },
      {
        "id": "m-15",
        "text": "A faulty backup could go unnoticed until it was needed."
      },
      {
        "id": "m-16",
        "text": "An attacker could get in from the internet through a known hole."
      },
      {
        "id": "m-17",
        "text": "An old machine that nobody looks after could be used as a way in."
      },
      {
        "id": "m-18",
        "text": "Real customer data could leak from a test server."
      },
      {
        "id": "m-19",
        "text": "An attacker could still be inside the customer service."
      },
      {
        "id": "m-20",
        "text": "Discarded equipment could still hold our data."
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
  "midweek": {
    "kind": "departure",
    "personId": "person-03",
    "email": {
      "subject": "Verity Fothergill is away from Thursday",
      "body": [
        "A diary note. Keldmoor has a stand at the UK Water Utilities Summit, and Verity Fothergill is running it from Thursday. She will not be free again before our Committee meets.",
        "She can still be booked until the end of Wednesday. If you had not planned to see her, nothing changes and you need not reply."
      ]
    }
  },
  "encodedSolution": "dd1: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"
};
