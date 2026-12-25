import { encodeCaseSolution } from '../engine/codec';
import type { CaseDefinition, CaseSolution } from '../engine/types';

/**
 * Throwaway Stage 1 demo case (5 documents) used solely to demonstrate and
 * test the investigation loop, document sheets, board mechanics, interviews,
 * findings builder, and debrief screen.
 */
const demoSolution: CaseSolution = {
  findings: [
    {
      id: 'F1',
      title: 'Unauthenticated MFA gap on legacy administrative jumpbox',
      nist1326Area: 'foundational',
      claimPartId: 'c-02',
      evidencePartId: 'e-02',
      impactPartId: 'm-02',
      likelihood: 'medium',
      impact: 'high',
      csfFunction: 'PR',
      csfSubcategoryId: 'PR.AA-03',
      csfSubcategoryText: 'Users, services, and hardware are authenticated.',
      likelihoodReason: 'Medium: a stolen password is enough, but only from the office and VPN ranges.',
      impactReason: 'High: the jumpbox leads straight to the systems that manage the vault.',
      evidenceGroups: [
        {
          sourceId: 'doc-02',
          pinIds: ['d02-r02-a', 'd02-r02-c'],
          explanation:
            'In SAQ-2026 [AC-02], Kestrel attests YES that phishing-resistant MFA is enforced across every administrative interface without exception.',
        },
        {
          sourceId: 'doc-04',
          pinIds: ['d04-e03', 'd04-e06'],
          explanation:
            'Access log rows on jumpbox 198.51.100.42 record root maintenance logins using AUTH_METHOD=PWD_LEGACY with MFA_CHALLENGE=SKIPPED.',
        },
        {
          sourceId: 'doc-05',
          pinIds: ['d05-m01-p02', 'd05-m02-p01'],
          explanation:
            'Internal operations handover emails confirm PAM/MFA enrolment on jump-legacy-01 was deferred until Q3 due to an incompatible SSH wrapper.',
        },
        {
          sourceId: 'interview:person-02',
          pinIds: ['p02-q02-pin', 'p02-r01-pin'],
          explanation:
            'Senior Infrastructure Engineer Hannah Osei confirms jump-legacy-01 still accepts password-only SSH from static office and VPN ranges.',
        },
      ],
      debriefNarrative:
        'Kestrel attested that MFA is universally enforced for privileged administration, yet its production maintenance jumpbox (198.51.100.42) sits directly inside the vault management plane and authenticates privileged operators with legacy single-factor passwords.',
    },
    {
      id: 'F2',
      title: 'Untested and failing backup restoration verification',
      nist1326Area: 'resilience',
      claimPartId: 'c-04',
      evidencePartId: 'e-04',
      impactPartId: 'm-04',
      likelihood: 'medium',
      impact: 'high',
      csfFunction: 'RC',
      csfSubcategoryId: 'RC.RP-03',
      csfSubcategoryText:
        'The integrity of backups and other restoration assets is verified before using them for restoration.',
      likelihoodReason: 'Medium: a full restore is rarely needed, but every recent test of one has failed.',
      impactReason: 'High: if the backup cannot be restored, the data may be lost for good.',
      evidenceGroups: [
        {
          sourceId: 'doc-02',
          pinIds: ['d02-r04-a', 'd02-r04-c'],
          explanation:
            'In SAQ-2026 [BC-04], Kestrel claims full monthly restoration drills are completed with zero failures over the past 12 months.',
        },
        {
          sourceId: 'doc-04',
          pinIds: ['d04-e05'],
          explanation:
            'Automated job svc-dr-drill on vault-replica-02 exited with RESTORE_MANIFEST_CRC_FAIL and alert suppression flag SILENCED_BY_RULE.',
        },
        {
          sourceId: 'doc-05',
          pinIds: ['d05-m01-p03'],
          explanation:
            'Operations handover email notes automated restore checks have failed manifest verification since April after a chunk-size upgrade.',
        },
        {
          sourceId: 'interview:person-02',
          pinIds: ['p02-q03-pin', 'p02-r02-pin'],
          explanation:
            'Hannah Osei admits snapshots are written nightly, but end-to-end restore drills have failed checksum validation for nearly a year.',
        },
      ],
      debriefNarrative:
        'While daily encrypted snapshots are being written to secondary storage, Kestrel silenced failing restoration integrity checks eleven months ago and misrepresented its recovery readiness in the questionnaire.',
    },
  ],
  falseAlarms: [
    {
      id: 'FA1',
      title: 'External probe traffic from 203.0.113.19',
      relatedClaimPartIds: ['c-06'],
      relatedPinIds: ['d04-e04', 'd05-m01-p01', 'p02-r03-pin'],
      explanation:
        'The repeated burst of auth probes from 203.0.113.19 looks like an active brute-force intrusion, but both the handover email and engineer interview confirm 203.0.113.19 is the dedicated egress IP of Northgate Assurance during Kestrel’s scheduled annual penetration test.',
    },
  ],
  workingControls: [
    {
      id: 'WC1',
      title: 'Per-tenant AES-256-GCM encryption with UK-resident HSM keys',
      relatedPinIds: ['d02-r01-c', 'd03-n05', 'd04-e02'],
      explanation:
        'Architecture diagrams, KMS rotation logs, and SAQ responses consistently corroborate that tenant archives are encrypted with separate UK-hosted KMS keys rotated every 90 days.',
    },
  ],
  verdict: {
    recommended: 'approve_with_conditions',
    arguableAlternative: 'reject',
    caseForRecommended:
      'Core storage isolation, UK data residency, and per-tenant KMS encryption are genuinely sound. Because Severn Mutual is migrating non-live archival onboarding files over an eight-week onboarding window, contractual conditions requiring immediate MFA cutover on jump-legacy-01 and a witnessed full backup restore drill prior to data transfer proportionately mitigate both operational gaps.',
    caseAgainstRecommended:
      'A stricter analyst could reasonably recommend Reject on governance integrity grounds: Commercial Director Gareth Vance signed an unqualified attestation claiming universal admin MFA and clean monthly restore drills while internal operations knew both statements were false.',
    expectedConditions: [
      'Decommission or enforce MFA on jump-legacy-01 (198.51.100.42) prior to transferring any Severn Mutual records.',
      'Remediate manifest checksum errors and provide independent evidence of a clean end-to-end backup restoration test before go-live.',
    ],
    modelRationale:
      'Recommend Approve with Conditions prior to data transfer. Kestrel’s underlying UK storage residency and per-tenant AES-256-GCM key management are well-engineered, and suspicious external traffic from 203.0.113.19 was verified as an authorised annual penetration test. However, cross-referencing SAQ-2026 against jumpbox audit logs and internal handover emails reveals two material misrepresentations: (1) privileged maintenance host 198.51.100.42 still permits password-only SSH without MFA, and (2) automated backup restoration drills have failed CRC validation since April with alerts silenced. Go-live must be gated on verified MFA enforcement across all management hosts and a witnessed clean restoration drill.',
  },
};

export const DEMO_CASE: CaseDefinition = {
  id: 'demo-kestrel-2026',
  isDemo: true,
  title: 'Kestrel Archive Vault Onboarding',
  clientOrganisation: 'Severn Mutual Building Society',
  clientSector: 'UK Retail Financial Services',
  supplierName: 'Kestrel Archive Systems Ltd',
  proposedService: 'Managed WORM archival hosting for closed mortgage & KYC files',
  dataHeldSummary: '140,000 UK customer identity & mortgage archive records (UK GDPR personal data)',
  contractValueSummary: '£185,000 / year (3-year term)',
  decisionDeadlineSummary: 'Friday 17:00 (5 working days)',
  briefLeadText:
    'Procurement wants to sign Kestrel Archive Systems Ltd by Friday afternoon to clear legacy branch storage before quarter-end. Their questionnaire looks spotless. Read the pack, pull what you need, and give me a defensible call.',
  managerName: 'Priya Nair',
  managerRole: 'Head of Operational & Third-Party Risk',
  schedule: {
    days: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'],
    slotsPerDay: 2,
    slotLabels: ['MORNING', 'AFTERNOON'],
  },
  places: [
    {
      id: 'place-01',
      name: 'Severn Mutual HQ',
      kindLabel: 'CLIENT · BRISTOL',
      city: 'Bristol, UK',
      summary: 'Operational Risk desk overseeing third-party UK GDPR processors.',
      tileAccent: 'mint',
    },
    {
      id: 'place-02',
      name: 'Kestrel Primary Vault',
      kindLabel: 'SUPPLIER DC · SLOUGH',
      city: 'Slough, UK',
      summary: 'Primary object vault and management plane for tenant document archives.',
      tileAccent: 'ultraviolet',
    },
  ],
  initialDocumentIds: ['doc-01', 'doc-02', 'doc-03'],
  documents: [
    {
      kind: 'brief',
      id: 'doc-01',
      code: 'MEMO-01',
      title: 'TPRM Assignment Brief — Kestrel Archive Systems',
      subtitle: 'Internal Risk Assessment Instruction',
      categoryLabel: 'ENGAGEMENT BRIEF',
      date: '12 Oct 2026',
      author: 'Priya Nair',
      fromRole: 'Priya Nair, Head of Operational & Third-Party Risk',
      toRole: 'Third-Party Risk Analyst (Severn Mutual GRC)',
      metadataRows: [
        {
          label: 'Supplier Entity',
          valuePin: {
            pinId: 'd01-m01',
            contextLabel: 'MEMO-01 · Supplier Entity',
            text: 'Kestrel Archive Systems Ltd (UK Co. No. 09448102, registered in Reading)',
          },
        },
        {
          label: 'Service Scope',
          valuePin: {
            pinId: 'd01-m02',
            contextLabel: 'MEMO-01 · Service Scope',
            text: 'Immutable archival storage and retrieval portal for closed mortgage & KYC packs',
          },
        },
        {
          label: 'Data Classification',
          valuePin: {
            pinId: 'd01-m03',
            contextLabel: 'MEMO-01 · Data Classification',
            text: 'Confidential — UK GDPR Personal Data (passports, utility bills, mortgage deeds; 140k data subjects)',
          },
        },
        {
          label: 'Decision Due',
          valuePin: {
            pinId: 'd01-m04',
            contextLabel: 'MEMO-01 · Decision Due',
            text: 'Friday 17:00 — Vendor Risk Committee sign-off prior to contract execution',
          },
        },
      ],
      paragraphs: [
        {
          pinId: 'd01-p01',
          contextLabel: 'MEMO-01 · §1 Context',
          text: 'Operations needs to decommission our on-premise optical archive server before its maintenance lease expires next month. Procurement has shortlisted Kestrel Archive Systems Ltd as our preferred supplier.',
        },
        {
          pinId: 'd01-p02',
          contextLabel: 'MEMO-01 · §2 Risk Priorities',
          text: 'Because Kestrel will hold our statutory five-year copies of customer KYC documents as a processor under UK GDPR Article 28, we require verified UK data residency, strong privileged access controls, and proven recovery capability.',
        },
        {
          pinId: 'd01-p03',
          contextLabel: 'MEMO-01 · §3 Instructions',
          text: 'Kestrel returned their completed SAQ and high-level network diagram this morning. You have five working days (ten half-day slots) to request supporting artefacts, interview stakeholders, and submit your recommendation: Approve, Approve with Conditions, or Reject.',
        },
      ],
    },
    {
      kind: 'questionnaire',
      id: 'doc-02',
      code: 'SAQ-2026',
      title: 'Supplier Security Self-Assessment Questionnaire',
      subtitle: 'Submitted by Kestrel Archive Systems Ltd',
      categoryLabel: 'QUESTIONNAIRE',
      date: '11 Oct 2026',
      author: 'Gareth Vance (Commercial Director)',
      respondentOrg: 'Kestrel Archive Systems Ltd',
      attestationPin: {
        pinId: 'd02-att',
        contextLabel: 'SAQ-2026 · Sign-off Attestation',
        text: 'I attest that all responses below are accurate and reflect live production controls as of 11 October 2026. Signed: Gareth Vance, Commercial Director.',
      },
      rows: [
        {
          rowId: 'r01',
          refCode: 'CR-01',
          domain: 'Cryptography & Residency',
          questionPin: {
            pinId: 'd02-r01-q',
            contextLabel: 'SAQ-2026 [CR-01] Question',
            text: 'Are customer archives encrypted at rest using dedicated tenant keys hosted strictly within the United Kingdom?',
          },
          answerPin: {
            pinId: 'd02-r01-a',
            contextLabel: 'SAQ-2026 [CR-01] Response',
            text: 'YES',
          },
          commentaryPin: {
            pinId: 'd02-r01-c',
            contextLabel: 'SAQ-2026 [CR-01] Commentary',
            text: 'All tenant buckets use AES-256-GCM envelope encryption backed by UK-resident HSM key rings in Slough and Manchester, rotated every 90 days.',
          },
        },
        {
          rowId: 'r02',
          refCode: 'AC-02',
          domain: 'Privileged Access',
          questionPin: {
            pinId: 'd02-r02-q',
            contextLabel: 'SAQ-2026 [AC-02] Question',
            text: 'Is multi-factor authentication (MFA) technically enforced on all administrative hosts, bastions, and storage consoles?',
          },
          answerPin: {
            pinId: 'd02-r02-a',
            contextLabel: 'SAQ-2026 [AC-02] Response',
            text: 'YES',
          },
          commentaryPin: {
            pinId: 'd02-r02-c',
            contextLabel: 'SAQ-2026 [AC-02] Commentary',
            text: 'Hardware FIDO2 / TOTP MFA is enforced across 100% of SSH bastions, jumpboxes, and storage admin interfaces with zero legacy exceptions.',
          },
        },
        {
          rowId: 'r03',
          refCode: 'VM-03',
          domain: 'Vulnerability Testing',
          questionPin: {
            pinId: 'd02-r03-q',
            contextLabel: 'SAQ-2026 [VM-03] Question',
            text: 'Do you conduct annual independent penetration testing of external and management endpoints?',
          },
          answerPin: {
            pinId: 'd02-r03-a',
            contextLabel: 'SAQ-2026 [VM-03] Response',
            text: 'YES',
          },
          commentaryPin: {
            pinId: 'd02-r03-c',
            contextLabel: 'SAQ-2026 [VM-03] Commentary',
            text: 'Annual CREST-accredited test performed every October by Northgate Assurance Ltd.',
          },
        },
        {
          rowId: 'r04',
          refCode: 'BC-04',
          domain: 'Resilience & Recovery',
          questionPin: {
            pinId: 'd02-r04-q',
            contextLabel: 'SAQ-2026 [BC-04] Question',
            text: 'Are immutable backups tested via automated end-to-end restoration drills at least monthly?',
          },
          answerPin: {
            pinId: 'd02-r04-a',
            contextLabel: 'SAQ-2026 [BC-04] Response',
            text: 'YES',
          },
          commentaryPin: {
            pinId: 'd02-r04-c',
            contextLabel: 'SAQ-2026 [BC-04] Commentary',
            text: 'Automated monthly restoration drills verify full archive integrity in Manchester DR; all 12 monthly drills over the last year passed cleanly.',
          },
        },
      ],
    },
    {
      kind: 'diagram',
      id: 'doc-03',
      code: 'ARCH-03',
      title: 'Kestrel Vault Production Topology (Rev 2.4)',
      subtitle: 'Submitted Network & Management Plane Schematic',
      categoryLabel: 'NETWORK DIAGRAM',
      date: '04 Sep 2026',
      author: 'H. Osei (Infrastructure)',
      revisionPin: {
        pinId: 'd03-rev',
        contextLabel: 'ARCH-03 · Title Block',
        text: 'Drawing ARCH-03 Rev 2.4 — UK Sovereign Vault Topology (Slough Primary / Manchester DR).',
      },
      viewBoxWidth: 980,
      viewBoxHeight: 420,
      zones: [
        {
          id: 'z-dmz',
          pinId: 'd03-z01',
          contextLabel: 'ARCH-03 · Ingress DMZ',
          label: 'INGRESS EDGE (SLOUGH)',
          sublabel: '198.51.100.0/26 · TLS 1.3 Mutual Auth',
          x: 20,
          y: 28,
          width: 232,
          height: 360,
        },
        {
          id: 'z-core',
          pinId: 'd03-z02',
          contextLabel: 'ARCH-03 · Vault Core',
          label: 'UK VAULT CORE & MGMT',
          sublabel: '10.44.10.0/24 · Restricted Prod',
          x: 372,
          y: 28,
          width: 244,
          height: 360,
        },
        {
          id: 'z-dr',
          pinId: 'd03-z03',
          contextLabel: 'ARCH-03 · Manchester DR',
          label: 'MANCHESTER DR VAULT',
          sublabel: '10.88.20.0/24 · Async WORM Replica',
          x: 736,
          y: 28,
          width: 224,
          height: 360,
        },
      ],
      nodes: [
        {
          id: 'n-sftp',
          pinId: 'd03-n01',
          contextLabel: 'ARCH-03 · Client SFTP Gateway',
          label: 'sftp-edge-01',
          sublabel: '198.51.100.12 · mTLS / SFTP',
          nodeType: 'edge',
          x: 40,
          y: 95,
          width: 192,
          height: 76,
        },
        {
          id: 'n-jump',
          pinId: 'd03-n02',
          contextLabel: 'ARCH-03 · Legacy Admin Jumpbox',
          label: 'jump-legacy-01',
          sublabel: '198.51.100.42 · SSH TCP/22',
          nodeType: 'ops',
          x: 40,
          y: 248,
          width: 192,
          height: 82,
        },
        {
          id: 'n-app',
          pinId: 'd03-n03',
          contextLabel: 'ARCH-03 · Ingestion Worker Pool',
          label: 'vault-ingest-pool',
          sublabel: '10.44.10.15 · Seal & Index',
          nodeType: 'compute',
          x: 392,
          y: 84,
          width: 204,
          height: 74,
        },
        {
          id: 'n-store',
          pinId: 'd03-n04',
          contextLabel: 'ARCH-03 · Primary WORM Object Store',
          label: 'worm-store-uk1',
          sublabel: '10.44.10.50 · Object Lock',
          nodeType: 'data',
          x: 392,
          y: 186,
          width: 204,
          height: 74,
        },
        {
          id: 'n-kms',
          pinId: 'd03-n05',
          contextLabel: 'ARCH-03 · UK HSM Key Cluster',
          label: 'uk-hsm-kms-01',
          sublabel: '10.44.10.90 · FIPS 140-3 L3',
          nodeType: 'ops',
          x: 392,
          y: 288,
          width: 204,
          height: 74,
        },
        {
          id: 'n-replica',
          pinId: 'd03-n06',
          contextLabel: 'ARCH-03 · Manchester DR Replica',
          label: 'vault-replica-02',
          sublabel: '10.88.20.50 · Nightly Snap',
          nodeType: 'data',
          x: 754,
          y: 186,
          width: 188,
          height: 82,
        },
      ],
      edges: [
        {
          id: 'e-1',
          pinId: 'd03-e01',
          contextLabel: 'ARCH-03 · Edge to Ingest Flow',
          fromNodeId: 'n-sftp',
          toNodeId: 'n-app',
          label: 'Tenant Batch Upload',
          protocol: 'TLS 1.3',
        },
        {
          id: 'e-2',
          pinId: 'd03-e02',
          contextLabel: 'ARCH-03 · Jumpbox to Store Admin SSH',
          fromNodeId: 'n-jump',
          toNodeId: 'n-store',
          label: 'Root Storage Admin',
          protocol: 'SSH / CLI',
        },
        {
          id: 'e-3',
          pinId: 'd03-e03',
          contextLabel: 'ARCH-03 · Primary to DR Replication',
          fromNodeId: 'n-store',
          toNodeId: 'n-replica',
          label: 'WORM Snapshot Sync',
          protocol: 'HTTPS / Nightly',
        },
      ],
      notes: [
        {
          pinId: 'd03-note-01',
          contextLabel: 'ARCH-03 · Diagram Footnote 1',
          text: 'Note 1: jump-legacy-01 retained on 198.51.100.42 for storage array serial console scripts pending PAM cutover.',
        },
      ],
    },
    {
      kind: 'log',
      id: 'doc-04',
      code: 'LOG-04',
      title: 'Bastion & Recovery Daemon Audit Log (7-Day Extract)',
      subtitle: 'Syslog & Job Runner Export from Slough / Manchester',
      categoryLabel: 'ACCESS & JOB LOGS',
      date: '12 Oct 2026',
      author: 'Exported by H. Osei (SIEM Query)',
      systemName: 'kestrel-siem-uk1 (auth.log + dr-runner.log)',
      queryWindowPin: {
        pinId: 'd04-qw',
        contextLabel: 'LOG-04 · Query Parameters',
        text: 'Filter: host IN (jump-legacy-01, uk-hsm-kms-01, vault-replica-02) AND window = 2026-10-05T00:00Z..2026-10-12T08:00Z',
      },
      entries: [
        {
          pinId: 'd04-e01',
          contextLabel: 'LOG-04 · Row 01',
          timestamp: '2026-10-06T09:12:04Z',
          actor: 'h.osei@kestrel.example',
          sourceIp: '192.0.2.14',
          action: 'SSH_SESSION_OPEN',
          target: 'sftp-edge-01',
          outcome: 'ALLOW',
          detail: 'AUTH_METHOD=FIDO2_WEBAUTHN MFA_VERIFIED=TRUE',
        },
        {
          pinId: 'd04-e02',
          contextLabel: 'LOG-04 · Row 02',
          timestamp: '2026-10-07T02:00:00Z',
          actor: 'svc-kms-rotator',
          sourceIp: '10.44.10.90',
          action: 'TENANT_KEK_ROTATE',
          target: 'uk-hsm-kms-01',
          outcome: 'SUCCESS',
          detail: 'CIPHER=AES-256-GCM REGION=UK_SLOUGH_HSM QUORUM=2_OF_2',
        },
        {
          pinId: 'd04-e03',
          contextLabel: 'LOG-04 · Row 03',
          timestamp: '2026-10-08T19:44:11Z',
          actor: 'ops-storage-admin',
          sourceIp: '192.0.2.14',
          action: 'SSH_ROOT_LOGIN',
          target: 'jump-legacy-01 (198.51.100.42)',
          outcome: 'ALLOW',
          detail: 'AUTH_METHOD=PWD_LEGACY MFA_CHALLENGE=SKIPPED_UNSUPPORTED',
        },
        {
          pinId: 'd04-e04',
          contextLabel: 'LOG-04 · Row 04',
          timestamp: '2026-10-09T11:15:32Z',
          actor: 'unauthenticated',
          sourceIp: '203.0.113.19',
          action: 'SSH_BANNER_ENUM_BURST',
          target: 'jump-legacy-01 (198.51.100.42)',
          outcome: 'RATE_LIMITED',
          detail: '48 connection attempts in 60s; tag=EXT_SCAN_WINDOW',
        },
        {
          pinId: 'd04-e05',
          contextLabel: 'LOG-04 · Row 05',
          timestamp: '2026-10-10T03:30:19Z',
          actor: 'svc-dr-drill',
          sourceIp: '10.88.20.50',
          action: 'MONTHLY_RESTORE_VERIFY',
          target: 'vault-replica-02',
          outcome: 'FAILED',
          detail: 'ERR=RESTORE_MANIFEST_CRC_FAIL CONSECUTIVE_FAILS=11 PAGER_ALERT=SILENCED_BY_RULE',
        },
        {
          pinId: 'd04-e06',
          contextLabel: 'LOG-04 · Row 06',
          timestamp: '2026-10-11T21:08:53Z',
          actor: 'ops-storage-admin',
          sourceIp: '192.0.2.19',
          action: 'SSH_ROOT_LOGIN',
          target: 'jump-legacy-01 (198.51.100.42)',
          outcome: 'ALLOW',
          detail: 'AUTH_METHOD=PWD_LEGACY MFA_CHALLENGE=SKIPPED_UNSUPPORTED',
        },
      ],
    },
    {
      kind: 'email',
      id: 'doc-05',
      code: 'MAIL-05',
      title: 'RE: October Maintenance & Severn Mutual Bid Pack',
      subtitle: 'Exported Internal Kestrel Operations Thread',
      categoryLabel: 'EMAIL THREAD',
      date: '10 Oct 2026',
      author: 'Hannah Osei / Gareth Vance',
      messages: [
        {
          messageId: 'm01',
          from: 'Hannah Osei <h.osei@kestrel-archive.example>',
          to: 'Gareth Vance <g.vance@kestrel-archive.example>',
          sentAt: '10 Oct 2026, 09:18 BST',
          subject: 'October Maintenance & Severn Mutual Bid Pack',
          headerPin: {
            pinId: 'd05-m01-h',
            contextLabel: 'MAIL-05 · Msg 1 Header',
            text: 'From Hannah Osei to Gareth Vance (10 Oct 2026 09:18) — Subject: October Maintenance & Severn Mutual Bid Pack',
          },
          bodyParagraphs: [
            {
              pinId: 'd05-m01-p01',
              contextLabel: 'MAIL-05 · Msg 1 ¶1',
              text: 'Morning Gareth — quick heads-up that Northgate Assurance finished their scheduled annual pen-test scan from 203.0.113.19 yesterday afternoon. Rate limiting caught their banner sweep cleanly.',
            },
            {
              pinId: 'd05-m01-p02',
              contextLabel: 'MAIL-05 · Msg 1 ¶2',
              text: 'Before you send the Severn Mutual questionnaire back: please remember jump-legacy-01 (198.51.100.42) is still on password-only SSH because the vendor array CLI breaks under our PAM MFA proxy. We pushed that replacement to Q3.',
            },
            {
              pinId: 'd05-m01-p03',
              contextLabel: 'MAIL-05 · Msg 1 ¶3',
              text: 'Also, last night’s automated restore verifier in Manchester threw the same manifest CRC mismatch it has thrown since the April chunker upgrade. Snapshots are landing on disk, so I left the PagerDuty mute rule active until I get two quiet days to rewrite the verifier.',
            },
          ],
          signature: 'Hannah Osei · Senior Infrastructure Engineer',
        },
        {
          messageId: 'm02',
          from: 'Gareth Vance <g.vance@kestrel-archive.example>',
          to: 'Hannah Osei <h.osei@kestrel-archive.example>',
          sentAt: '10 Oct 2026, 10:04 BST',
          subject: 'RE: October Maintenance & Severn Mutual Bid Pack',
          headerPin: {
            pinId: 'd05-m02-h',
            contextLabel: 'MAIL-05 · Msg 2 Header',
            text: 'From Gareth Vance to Hannah Osei (10 Oct 2026 10:04) — Subject: RE: October Maintenance & Severn Mutual Bid Pack',
          },
          bodyParagraphs: [
            {
              pinId: 'd05-m02-p01',
              contextLabel: 'MAIL-05 · Msg 2 ¶1',
              text: 'Thanks Hannah. Our standard enterprise template covers the target architecture and Severn won’t onboard live batches until November anyway, so I’ve kept the standard YES responses to avoid derailing procurement review. Let’s quietly close both tickets next sprint.',
            },
          ],
          signature: 'Gareth Vance · Commercial Director · Sent from mobile',
        },
      ],
    },
  ],
  documentRequests: [
    {
      id: 'req-01',
      documentId: 'doc-04',
      title: '7-Day Bastion & DR Job Audit Logs',
      providerName: 'Kestrel Infrastructure Ops',
      description:
        'Raw SIEM authentication and scheduled recovery job logs covering Slough management hosts and Manchester DR.',
      slotCost: 2,
    },
    {
      id: 'req-02',
      documentId: 'doc-05',
      title: 'Pre-Submission Operations Handover Correspondence',
      providerName: 'Kestrel Compliance Mailbox',
      description:
        'Internal operations sign-off emails referenced during preparation of the Severn Mutual bid pack.',
      slotCost: 2,
    },
  ],
  people: [
    {
      id: 'person-01',
      name: 'Gareth Vance',
      role: 'Commercial Director',
      organisation: 'Kestrel Archive Systems Ltd',
      location: 'Reading, UK',
      look: { skin: 2, hair: 'side', tone: 'grey', top: 'suit', colour: 'navy', lines: true },
      slotCost: 2,
      bio: 'Signed Kestrel’s security questionnaire. Owns commercial bids and enterprise client relationships.',
      openingLine:
        'Appreciate you turning this review around quickly. Our platform was built specifically for regulated UK mutuals—ask away.',
      defaultPinReaction:
        'That aligns with our standard enterprise service wrap. Happy to have engineering confirm any low-level detail post-signature.',
      questions: [
        {
          id: 'p01-q01',
          prompt: 'Did operations review every technical answer in SAQ-2026 before you signed it?',
          response:
            'We maintain a pre-approved bid library vetted each year. I signed off using our standard responses so we wouldn’t hold up Severn Mutual’s timelines.',
          responsePinId: 'p01-q01-pin',
          responseContextLabel: 'INT · Gareth Vance on SAQ Sign-off',
        },
        {
          id: 'p01-q02',
          prompt: 'Are there any legacy management hosts exempt from multi-factor authentication?',
          response:
            'To my knowledge all staff accounts use hardware tokens. If there is a maintenance interface somewhere, it’s locked down to our office IPs.',
          responsePinId: 'p01-q02-pin',
          responseContextLabel: 'INT · Gareth Vance on MFA Scope',
        },
      ],
      pinReactions: [
        {
          id: 'p01-r01',
          triggerPinIds: ['d05-m02-p01', 'd05-m01-p02', 'd04-e03', 'd04-e06'],
          reaction:
            'Look—that host is IP-restricted to our Reading office VPN, and replacing the array script is already on the roadmap. Ticking NO on a binary form makes us look worse than we are.',
          reactionPinId: 'p01-r01-pin',
          reactionContextLabel: 'INT · Gareth Vance confronted with Jumpbox Evidence',
        },
        {
          id: 'p01-r02',
          triggerPinIds: ['d04-e05', 'd05-m01-p03', 'd02-r04-c'],
          reaction:
            'The snapshots themselves write every night without fail. A verifier script bug isn’t the same thing as losing backups, though yes, I accept we should fix the test job.',
          reactionPinId: 'p01-r02-pin',
          reactionContextLabel: 'INT · Gareth Vance confronted with Restore Failure',
        },
      ],
    },
    {
      id: 'person-02',
      name: 'Hannah Osei',
      role: 'Senior Infrastructure Engineer',
      organisation: 'Kestrel Archive Systems Ltd',
      location: 'Slough, UK',
      look: { skin: 6, hair: 'bob', tone: 'black', top: 'blazer', colour: 'violet' },
      slotCost: 2,
      bio: 'Maintains the Slough WORM storage cluster, HSM key rings, and Manchester DR replication.',
      openingLine:
        'Hi—I’ve got twenty minutes between maintenance windows. Tell me which part of the stack you want the honest version on.',
      defaultPinReaction:
        'Nothing unusual jumping out on that item—that part behaves as documented.',
      questions: [
        {
          id: 'p02-q01',
          prompt: 'How are tenant encryption keys isolated and rotated in production?',
          response:
            'Every client gets its own key hierarchy inside our FIPS 140-3 HSM pair in Slough. Automated rotation runs every 90 days with dual-custodian quorum.',
          responsePinId: 'p02-q01-pin',
          responseContextLabel: 'INT · Hannah Osei on HSM Encryption',
        },
        {
          id: 'p02-q02',
          prompt: 'Why is jump-legacy-01 (198.51.100.42) still present on the Ingress Edge?',
          response:
            'Our older storage shelf serial utility chokes on our FIDO2 PAM proxy, so jump-legacy-01 still uses static password SSH from our office range until we retire that utility.',
          responsePinId: 'p02-q02-pin',
          responseContextLabel: 'INT · Hannah Osei on jump-legacy-01 MFA',
        },
        {
          id: 'p02-q03',
          prompt: 'When did a full end-to-end backup restore test last succeed in Manchester DR?',
          response:
            'Cleanly? March. After our April chunker update, the monthly restore verifier started failing CRC checks, and I haven’t had headcount headroom to rebuild the restore manifest tool.',
          responsePinId: 'p02-q03-pin',
          responseContextLabel: 'INT · Hannah Osei on DR Restore Drills',
        },
      ],
      pinReactions: [
        {
          id: 'p02-r01',
          triggerPinIds: ['d02-r02-a', 'd02-r02-c', 'd03-n02', 'd03-note-01', 'd04-e03'],
          reaction:
            'Yeah, Gareth shouldn’t have written "zero legacy exceptions." jump-legacy-01 definitely skips MFA right now, and it has root CLI reach into worm-store-uk1.',
          reactionPinId: 'p02-r01-pin',
          reactionContextLabel: 'INT · Hannah Osei shown MFA / Jumpbox Pin',
        },
        {
          id: 'p02-r02',
          triggerPinIds: ['d02-r04-a', 'd02-r04-c', 'd04-e05'],
          reaction:
            'I flagged that to Gareth before he sent the form. Eleven straight monthly restore drills have failed CRC verification, and the alert is muted so it doesn’t wake me at 03:30.',
          reactionPinId: 'p02-r02-pin',
          reactionContextLabel: 'INT · Hannah Osei shown Backup Drill Pin',
        },
        {
          id: 'p02-r03',
          triggerPinIds: ['d04-e04', 'd02-r03-c'],
          reaction:
            '203.0.113.19? That’s Northgate Assurance’s test rig. We had a signed RoE for their annual CREST scan on the 9th, and edge rate-limiting throttled them as intended.',
          reactionPinId: 'p02-r03-pin',
          reactionContextLabel: 'INT · Hannah Osei shown 203.0.113.19 Log Pin',
        },
      ],
    },
    {
      id: 'person-03',
      name: 'Callum Reid',
      role: 'Procurement Category Manager',
      organisation: 'Severn Mutual Building Society',
      location: 'Bristol, UK',
      look: { skin: 1, hair: 'short', tone: 'auburn', top: 'polo', colour: 'green', extra: 'lanyard' },
      slotCost: 3,
      bio: 'Internal commercial lead sponsoring the Kestrel contract to cut branch archive lease costs.',
      openingLine:
        'Glad we’re catching up—taking a full afternoon out of bid close was tough, so walk me through whether we’re clear to sign on Friday.',
      defaultPinReaction:
        'From a commercial standpoint that looked fine to me, though obviously technical security is your desk’s call.',
      questions: [
        {
          id: 'p03-q01',
          prompt: 'How urgent is the data transfer if we attach pre-go-live remediation conditions?',
          response:
            'Contract signature is this Friday, but the actual batch migration doesn’t start for three weeks. If we lock binding pre-transfer conditions into Schedule 4, operations can live with that.',
          responsePinId: 'p03-q01-pin',
          responseContextLabel: 'INT · Callum Reid on Onboarding Window',
        },
      ],
      pinReactions: [
        {
          id: 'p03-r01',
          triggerPinIds: ['d02-att', 'd01-m04'],
          reaction:
            'Gareth was very bullish in pitches that their audit pack would sail through untouched. If they overstated something, give me clear remediation milestones I can put into contract conditions.',
          reactionPinId: 'p03-r01-pin',
          reactionContextLabel: 'INT · Callum Reid shown SAQ Attestation',
        },
      ],
    },
  ],
  statementParts: {
    claims: [
      {
        id: 'c-01',
        text: 'The supplier claimed all customer archives are encrypted with UK-resident HSM keys rotated every 90 days.',
      },
      {
        id: 'c-02',
        text: 'The supplier attested that MFA is technically enforced across 100% of administrative jumpboxes and storage interfaces with zero exceptions.',
      },
      {
        id: 'c-03',
        text: 'The supplier claimed customer archive replication never leaves UK sovereign data centres.',
      },
      {
        id: 'c-04',
        text: 'The supplier attested that automated monthly end-to-end backup restoration drills succeeded across all 12 months of the past year.',
      },
      {
        id: 'c-05',
        text: 'The supplier claimed client batch ingestion uses mutual TLS 1.3 at the Slough ingress edge.',
      },
      {
        id: 'c-06',
        text: 'The supplier claimed external management interfaces are protected against unauthorised brute-force intrusion.',
      },
      {
        id: 'c-07',
        text: 'The supplier attested that annual independent CREST penetration testing is performed on edge endpoints.',
      },
    ],
    evidence: [
      {
        id: 'e-01',
        text: 'HSM key rotation logs show tenant encryption keys are stored unencrypted in offshore object buckets.',
      },
      {
        id: 'e-02',
        text: 'Audit logs and engineering records show jump-legacy-01 (198.51.100.42) permits password-only root SSH logins with MFA skipped, and holds administrative reach into primary storage.',
      },
      {
        id: 'e-03',
        text: 'Topology edges show nightly snapshot replication routes customer data outside the UK to non-EEA endpoints.',
      },
      {
        id: 'e-04',
        text: 'DR job logs and internal correspondence reveal 11 consecutive monthly restoration drills have failed manifest CRC verification while PagerDuty alerts remain muted.',
      },
      {
        id: 'e-05',
        text: 'Ingress gateway logs demonstrate tenant SFTP uploads fall back to cleartext FTP on port 21.',
      },
      {
        id: 'e-06',
        text: 'Access logs record an unmitigated external brute-force compromise from 203.0.113.19 against jump-legacy-01.',
      },
      {
        id: 'e-07',
        text: 'No independent penetration test has been commissioned in the past three years.',
      },
    ],
    impacts: [
      {
        id: 'm-01',
        text: 'Unlawful international transfer of 140,000 UK GDPR data subject files without an adequacy safeguard breaches UK GDPR Chapter V.',
      },
      {
        id: 'm-02',
        text: 'Single-factor password access on an internet-reachable management jumpbox exposes 140,000 UK GDPR KYC records to credential-stuffing compromise and breaches UK GDPR Article 32 security obligations.',
      },
      {
        id: 'm-03',
        text: 'Lack of encryption at rest exposes sensitive mortgage deeds to physical media theft.',
      },
      {
        id: 'm-04',
        text: 'Unverified backups with failing integrity checks create severe operational resilience risk that statutory five-year customer records cannot be recovered following corruption or ransomware.',
      },
      {
        id: 'm-05',
        text: 'Cleartext transit exposes customer identity records to passive interception during branch batch uploads.',
      },
      {
        id: 'm-06',
        text: 'Active unauthorised attacker foothold inside the management plane requires immediate incident containment and rejection.',
      },
    ],
  },
  encodedSolution: encodeCaseSolution(demoSolution),
};
