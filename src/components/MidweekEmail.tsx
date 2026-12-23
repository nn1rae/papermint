import React from 'react';
import type { CaseDefinition, MidweekEvent } from '../engine/types';

export const MidweekEmail: React.FC<{ caseDef: CaseDefinition; event: MidweekEvent }> = ({
  caseDef,
  event,
}) => (
  <article className="aftermath-email paper-surface">
    <p className="mono-timestamp" style={{ margin: 0, color: 'var(--sheet-ink-muted)' }}>
      FROM {caseDef.managerName}, {caseDef.clientOrganisation}
    </p>
    <h2 id="midweek-subject" className="aftermath-email__subject">
      {event.email.subject}
    </h2>
    {event.email.body.map((paragraph) => (
      <p key={paragraph}>{paragraph}</p>
    ))}
    <p>{caseDef.managerName}</p>
  </article>
);
