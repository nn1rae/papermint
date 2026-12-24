import React, { useState } from 'react';
import { caseLink } from '../engine/caseLink';
import { caseNumber, folderColour } from '../engine/caseSelector';
import type { CaseSummary } from '../engine/caseSummary';
import { CopyNote, useCopyText } from './CopyText';
import { useCardDialog } from './useCardDialog';

interface ShareCaseProps {
  cases: readonly CaseSummary[];
}

/** A small button with a menu of every case. Choosing one copies a link that opens it. */
export const ShareCase: React.FC<ShareCaseProps> = ({ cases }) => {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <div>
      <button type="button" className="btn-slate" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        SHARE A CASE
      </button>
      {open && <ShareMenu cases={cases} onClose={() => setOpen(false)} />}
    </div>
  );
};

const ShareMenu: React.FC<ShareCaseProps & { onClose: () => void }> = ({ cases, onClose }) => {
  const ref = useCardDialog();
  const { copied, copy } = useCopyText();
  const drawers = [
    { heading: 'Five-Minute Cases', tab: 'QUICK', cases: cases.filter((c) => c.isShort) },
    { heading: 'Full Cases', tab: 'CASE', cases: cases.filter((c) => !c.isShort) },
  ];

  return (
    <dialog
      ref={ref}
      className="aftermath-dialog share-menu"
      aria-labelledby="share-title"
      onClose={onClose}
    >
      <header className="share-menu__header">
        <h2 id="share-title" className="share-menu__title">
          Share a Case
        </h2>
        <p>Choose a case to copy its link.</p>
      </header>
      <div className="share-menu__list">
        {drawers.map((drawer) => (
          <section key={drawer.heading} aria-label={drawer.heading}>
            <h3 className="mono-kicker">{drawer.heading}</h3>
            <ul>
              {drawer.cases.map((c) => {
                const link = caseLink(c.id);
                const done = copied?.result === 'copied' && copied.text === link;
                return (
                  <li key={c.id}>
                    <button type="button" className="share-menu__case" onClick={() => copy(link)}>
                      <span className={`share-menu__tab mono-timestamp color-tile--${folderColour(cases, c)}`}>
                        {done
                          ? 'COPIED'
                          : `${drawer.tab} ${String(caseNumber(cases, c) + 1).padStart(2, '0')}`}
                      </span>
                      <span>{c.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <footer className="share-menu__footer">
        <CopyNote
          copied={copied}
          copiedNote="Link copied. It has no spoilers."
          label="The link, to copy by hand"
          rows={2}
        />
        <button type="button" className="btn-slate" onClick={() => ref.current?.close()}>
          CLOSE
        </button>
      </footer>
    </dialog>
  );
};
