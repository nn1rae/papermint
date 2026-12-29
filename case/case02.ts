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
          "detail": "Accepted publickey root using key km_fleet_master_ed25519 (SHA256:kM9xV3pR7nL2wQ8tJ5zB1cF6dH0yA4mN9sE2uG44Qp); mfa_challenge=NONE; bastion_cert=NONE."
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
