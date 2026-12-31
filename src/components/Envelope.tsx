import React from 'react';
import type { InboxEmail } from '../engine/aftermath';
import { folderColour } from '../engine/caseSelector';
import type { CaseSummary } from '../engine/caseSummary';
import { CoverPicture } from './CoverPicture';

/** A client's letter. The stamp is the picture of their case. Once it is open, the letter looks out at the top. */
export const Envelope: React.FC<{ cases: readonly CaseSummary[]; mail: InboxEmail; state: string }> = ({
  cases,
  mail: { caseDef, news, read },
  state,
}) => (
  <>
    {read && <span className="post-letter">{news.later ? news.later.subject : news.subject}</span>}
    <span className="post-envelope paper-surface">
      <span className="post-envelope__from">
        {caseDef.managerName}
        <br />
        {caseDef.clientOrganisation}
      </span>
      <span className={`post-envelope__stamp color-tile--${folderColour(cases, caseDef)}`}>
        <CoverPicture caseId={caseDef.id} solved />
      </span>
      <span className="post-envelope__to" aria-hidden="true">
        The Analyst
        <br />
        PaperMint
      </span>
      <span className="post-envelope__state">{state}</span>
    </span>
  </>
);
