import type { CaseDefinition, EvidenceDocument } from './types';

export interface RegisteredPinMeta {
  pinId: string;
  sourceId: string;
  sourceCode: string;
  sourceTitle: string;
  contextLabel: string;
  text: string;
  isInterview: boolean;
  /** On a register row: every cell in it. The row is one pin, and any of these ids stands for it. */
  cellIds?: string[];
}

type LabelledPin = Pick<RegisteredPinMeta, 'sourceCode' | 'contextLabel'>;

/** Where a pin is in its source, without the code that many labels start with. For use beside the code. */
export function pinPlace({ sourceCode, contextLabel }: LabelledPin): string {
  const prefix = [sourceCode, 'INT'].find((code) => contextLabel.startsWith(`${code} `));
  return prefix ? contextLabel.slice(prefix.length).replace(/^[\s·]+/, '') : contextLabel;
}

/** The full label of a pin. It names the code once. */
export const pinLabel = (pin: LabelledPin): string => `[${pin.sourceCode}] ${pinPlace(pin)}`;

export function extractDocumentPins(doc: EvidenceDocument): RegisteredPinMeta[] {
  const out: RegisteredPinMeta[] = [];
  const pushUnit = (pinId: string, contextLabel: string, text: string) => {
    out.push({
      pinId,
      sourceId: doc.id,
      sourceCode: doc.code,
      sourceTitle: doc.title,
      contextLabel,
      text,
      isInterview: false,
    });
  };

  switch (doc.kind) {
    case 'brief': {
      for (const row of doc.metadataRows) {
        pushUnit(row.valuePin.pinId, row.valuePin.contextLabel, `${row.label}: ${row.valuePin.text}`);
      }
      for (const p of doc.paragraphs) {
        pushUnit(p.pinId, p.contextLabel, p.text);
      }
      break;
    }
    case 'questionnaire': {
      pushUnit(doc.attestationPin.pinId, doc.attestationPin.contextLabel, doc.attestationPin.text);
      for (const row of doc.rows) {
        pushUnit(
          row.questionPin.pinId,
          row.questionPin.contextLabel,
          `[${row.refCode}] Question: ${row.questionPin.text}`
        );
        pushUnit(
          row.answerPin.pinId,
          row.answerPin.contextLabel,
          `[${row.refCode}] Response: ${row.answerPin.text}`
        );
        pushUnit(
          row.commentaryPin.pinId,
          row.commentaryPin.contextLabel,
          `[${row.refCode}] Supplier Notes: ${row.commentaryPin.text}`
        );
      }
      break;
    }
    case 'policy': {
      const dc = doc.docControl;
      pushUnit(dc.versionPin.pinId, dc.versionPin.contextLabel, dc.versionPin.text);
      pushUnit(dc.ownerPin.pinId, dc.ownerPin.contextLabel, dc.ownerPin.text);
      pushUnit(dc.reviewCyclePin.pinId, dc.reviewCyclePin.contextLabel, dc.reviewCyclePin.text);
      pushUnit(dc.classificationPin.pinId, dc.classificationPin.contextLabel, dc.classificationPin.text);
      for (const sec of doc.sections) {
        for (const clause of sec.clauses) {
          pushUnit(clause.pinId, clause.contextLabel, clause.text);
        }
      }
      if (doc.revisionNotes) {
        for (const note of doc.revisionNotes) {
          pushUnit(note.pinId, note.contextLabel, note.text);
        }
      }
      break;
    }
    case 'email': {
      for (const msg of doc.messages) {
        pushUnit(msg.headerPin.pinId, msg.headerPin.contextLabel, msg.headerPin.text);
        for (const p of msg.bodyParagraphs) {
          pushUnit(p.pinId, p.contextLabel, p.text);
        }
      }
      break;
    }
    case 'log': {
      pushUnit(doc.queryWindowPin.pinId, doc.queryWindowPin.contextLabel, doc.queryWindowPin.text);
      for (const entry of doc.entries) {
        pushUnit(
          entry.pinId,
          entry.contextLabel,
          `${entry.timestamp} | ${entry.actor} (${entry.sourceIp}) | ${entry.action} -> ${entry.target} [${entry.outcome}] ${entry.detail}`
        );
      }
      break;
    }
    case 'diagram': {
      pushUnit(doc.revisionPin.pinId, doc.revisionPin.contextLabel, doc.revisionPin.text);
      for (const zone of doc.zones) {
        pushUnit(zone.pinId, zone.contextLabel, `Zone: ${zone.label} (${zone.sublabel})`);
      }
      for (const node of doc.nodes) {
        pushUnit(node.pinId, node.contextLabel, `Component: ${node.label} — ${node.sublabel}`);
      }
      for (const edge of doc.edges) {
        pushUnit(edge.pinId, edge.contextLabel, `Flow: ${edge.label} (${edge.protocol})`);
      }
      for (const note of doc.notes) {
        pushUnit(note.pinId, note.contextLabel, note.text);
      }
      break;
    }
    case 'certificate': {
      pushUnit(
        doc.certificateNumberPin.pinId,
        doc.certificateNumberPin.contextLabel,
        doc.certificateNumberPin.text
      );
      pushUnit(
        doc.registeredEntityPin.pinId,
        doc.registeredEntityPin.contextLabel,
        doc.registeredEntityPin.text
      );
      pushUnit(
        doc.scopeStatementPin.pinId,
        doc.scopeStatementPin.contextLabel,
        doc.scopeStatementPin.text
      );
      pushUnit(
        doc.coveredLocationsPin.pinId,
        doc.coveredLocationsPin.contextLabel,
        doc.coveredLocationsPin.text
      );
      pushUnit(
        doc.validityDatesPin.pinId,
        doc.validityDatesPin.contextLabel,
        doc.validityDatesPin.text
      );
      pushUnit(
        doc.accreditationNotePin.pinId,
        doc.accreditationNotePin.contextLabel,
        doc.accreditationNotePin.text
      );
      break;
    }
    case 'orgchart': {
      pushUnit(doc.entityHeaderPin.pinId, doc.entityHeaderPin.contextLabel, doc.entityHeaderPin.text);
      for (const node of doc.nodes) {
        pushUnit(
          node.pinId,
          node.contextLabel,
          `${node.roleTitle}: ${node.holderName} (${node.department} — ${node.meta})`
        );
      }
      for (const fn of doc.footnotes) {
        pushUnit(fn.pinId, fn.contextLabel, fn.text);
      }
      break;
    }
    case 'notes': {
      pushUnit(doc.attendeesPin.pinId, doc.attendeesPin.contextLabel, doc.attendeesPin.text);
      for (const item of doc.agendaItems) {
        for (const entry of item.entries) {
          pushUnit(entry.pinId, entry.contextLabel, entry.text);
        }
      }
      for (const act of doc.actionItems) {
        pushUnit(act.pinId, act.contextLabel, act.text);
      }
      break;
    }
    case 'register': {
      pushUnit(doc.headerNotePin.pinId, doc.headerNotePin.contextLabel, doc.headerNotePin.text);
      for (const row of doc.rows) {
        const [first] = row.cells;
        const text = row.cells
          .map((cell, idx) => `${doc.columns[idx] ?? `Column ${idx + 1}`}: ${cell.text}`)
          .join(' | ');
        pushUnit(first.pinId, `${doc.code} · ${first.text}`, text);
        out[out.length - 1].cellIds = row.cells.map((cell) => cell.pinId);
      }
      break;
    }
  }

  return out;
}

/** How far down the file each pinned line is, from 0 to 1. */
export function pinnedPlaces(doc: EvidenceDocument, pinnedIds: ReadonlySet<string>): number[] {
  const lines = extractDocumentPins(doc);
  return lines.flatMap((pin, i) =>
    (pin.cellIds ?? [pin.pinId]).some((id) => pinnedIds.has(id)) ? [i / Math.max(1, lines.length - 1)] : []
  );
}

/** How many pins on the board come from this file. */
export const countPinned = (doc: EvidenceDocument, pinnedIds: ReadonlySet<string>): number =>
  pinnedPlaces(doc, pinnedIds).length;

/** At 220 words a minute. Every line of a file can be pinned, so the pins hold all its text. */
export const readingMinutes = (doc: EvidenceDocument): number =>
  Math.max(
    1,
    Math.round(extractDocumentPins(doc).reduce((n, pin) => n + pin.text.split(/\s+/).length, 0) / 220)
  );

const pinRegistryCache = new WeakMap<
  CaseDefinition,
  {
    documents: EvidenceDocument[];
    docCount: number;
    peopleCount: number;
    readingCount: number;
    map: Map<string, RegisteredPinMeta>;
  }
>();

export function buildPinRegistry(caseDef: CaseDefinition): Map<string, RegisteredPinMeta> {
  const docCount = caseDef.documents.length;
  const peopleCount = caseDef.people.length;
  const readingCount = caseDef.deskObject?.readings?.length ?? 0;
  const cached = pinRegistryCache.get(caseDef);
  if (
    cached &&
    cached.documents === caseDef.documents &&
    cached.docCount === docCount &&
    cached.peopleCount === peopleCount &&
    cached.readingCount === readingCount
  ) {
    return cached.map;
  }

  const map = new Map<string, RegisteredPinMeta>();
  for (const doc of caseDef.documents) {
    for (const pin of extractDocumentPins(doc)) {
      for (const id of pin.cellIds ?? [pin.pinId]) map.set(id, pin);
    }
  }
  const object = caseDef.deskObject;
  for (const { pinId, metres, text } of object?.readings ?? []) {
    map.set(pinId, {
      pinId,
      sourceId: object!.id,
      sourceCode: object!.code,
      sourceTitle: object!.name,
      contextLabel: `Hand at ${metres.toLocaleString('en-GB')}`,
      text,
      isInterview: false,
    });
  }
  for (const person of caseDef.people) {
    const sourceId = `interview:${person.id}`;
    const sourceCode = `INT-${person.id.toUpperCase()}`;
    const sourceTitle = `Interview — ${person.name}`;
    for (const q of person.questions) {
      map.set(q.responsePinId, {
        pinId: q.responsePinId,
        sourceId,
        sourceCode,
        sourceTitle,
        contextLabel: q.responseContextLabel,
        text: `${person.name}: "${q.response}"`,
        isInterview: true,
      });
    }
    for (const r of person.pinReactions.flatMap((p) => (p.early ? [p, p.early] : [p]))) {
      map.set(r.reactionPinId, {
        pinId: r.reactionPinId,
        sourceId,
        sourceCode,
        sourceTitle,
        contextLabel: r.reactionContextLabel,
        text: `${person.name}: "${r.reaction}"`,
        isInterview: true,
      });
    }
  }
  pinRegistryCache.set(caseDef, { documents: caseDef.documents, docCount, peopleCount, readingCount, map });
  return map;
}
