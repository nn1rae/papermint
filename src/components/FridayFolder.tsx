import React from 'react';
import type { CaseSummary } from '../engine/caseSummary';
import { CaseFolder, type CaseTile } from './CaseSelect';

/** The one folder that did not come out of the cabinet. */
export const FridayFolder: React.FC<{ tile: CaseTile; onChooseCase: (caseDef: CaseSummary) => void }> = ({
  tile,
  onChooseCase,
}) => (
  <section className="next-case" aria-labelledby="friday-heading">
    <h2 id="friday-heading" className="section-title">
      Friday
    </h2>
    <p className="section-subtitle">
      {tile.done ? 'It is read, stamped and back on the hall table.' : 'Noor has left one more folder on your chair. It did not come out of the cabinet.'}
    </p>
    <div className="next-case__pair">
      <ul className="case-drawer case-drawer--desk">
        <li data-lean="13">
          <CaseFolder tile={tile} onChooseCase={onChooseCase} />
        </li>
      </ul>
      <p className="next-case__hook">“{tile.caseDef.briefLeadText}”</p>
    </div>
  </section>
);
