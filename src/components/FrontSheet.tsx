import React, { useState } from 'react';
import type { CaseDefinition, FindingDraft, GameState, PlayerFinding } from '../engine/types';
import { soundEngine } from '../engine/audio';
import { CONFIDENCE_STAKES } from '../engine/evaluator';
import { canGiveWay, FULL_PAGES, fullPages, openPages, pageKey, pageWords, saySure } from '../engine/loosePages';
import { riskLevel } from '../engine/treatment';
import { CONFIDENCE_LEVELS } from './FindingPage';
import { usePinStrips } from './Tray';

/** The whole report on one sheet, over the verdict. A row opens where it is. */
export const FrontSheet: React.FC<{
  caseDef: CaseDefinition;
  state: GameState;
  onUpdateDraft: (patch: { findings?: PlayerFinding[]; draftFinding?: FindingDraft; loosePages?: FindingDraft[] }) => void;
  onOpenPage: (key: string) => void;
  /** Change and take out */
  actions: (finding: PlayerFinding) => React.ReactNode;
  onSwap: (id: string, insteadOf?: string) => void;
}> = ({ caseDef, state, onUpdateDraft, onOpenPage, actions, onSwap }) => {
  const { findings, pins } = state;
  const isFiled = Boolean(state.submission);
  const [openId, setOpenId] = useState<string>();
  /** The finding in brief that is looking for a full page */
  const [asking, setAsking] = useState<string>();
  const [told, setTold] = useState('');
  const strips = usePinStrips(caseDef, pins);
  const evidence = new Map(caseDef.statementParts.evidence.map((e) => [e.id, e.text]));
  const open = isFiled ? [] : openPages(state);
  const numberOf = (id: string) => findings.findIndex((f) => f.id === id) + 1;
  const nameOf = (finding: PlayerFinding) => finding.name ?? `Finding ${numberOf(finding.id)}`;
  const hasRoom = fullPages(state) < FULL_PAGES;
  const givers = canGiveWay(state);

  const swap = (finding: PlayerFinding, other?: PlayerFinding) => {
    setAsking(undefined);
    setTold(other ? `${nameOf(finding)} has the full page now, and ${nameOf(other)} is in brief.` : `${nameOf(finding)} has a full page now.`);
    onSwap(finding.id, other?.id);
  };

  const row = (finding: PlayerFinding) => {
    const { id, brief, confidence } = finding;
    const isOpen = openId === id;
    // It is already being written up on a full page.
    const hasPage = open.some((page) => page.id === id && !page.brief);
    const level = !finding.brief && riskLevel(finding.likelihood, finding.impact);
    const facts = [
      finding.brief ? 'In brief' : `Likelihood ${finding.likelihood}, impact ${finding.impact}`,
      `${finding.pinIds.length} pin${finding.pinIds.length === 1 ? '' : 's'}`,
      confidence,
      open.some((page) => page.id === id) && 'a change is not saved',
    ].filter(Boolean);
    return (
      <li key={id} value={numberOf(id)}>
        <button
          type="button"
          className="verdict__row"
          aria-expanded={isOpen}
          onClick={() => {
            soundEngine.playCardSlide(!isOpen);
            setOpenId(isOpen ? undefined : id);
            setAsking(undefined);
          }}
        >
          <span>
            {finding.name && <span className="pencilled">{finding.name}</span>}
            {evidence.get(finding.evidencePartId)} <span className="verdict__rating">{facts.join(', ')}</span>
          </span>
          {level && <span className={`risk-tag risk-tag--${level}`}>{level} risk</span>}
        </button>
        {isOpen && (
          <div className="verdict__open">
            <div className="clips">
              {strips.filter((pin) => finding.pinIds.includes(pin.id)).map((pin) => (
                <div key={pin.id} className={`clip clipping ${pin.paper}`}>
                  <span className="strip__source">{pin.source}</span>
                  <span className="clip__text">{pin.text}</span>
                </div>
              ))}
            </div>
            {isFiled ? (
              <button type="button" className="btn-slate" onClick={() => onOpenPage(brief ? 'brief' : id)}>
                Open the page
              </button>
            ) : (
              <>
                <div className="choices choices--rows" role="group" aria-label="How sure are you?">
                  {CONFIDENCE_LEVELS.map(({ value }, i) => (
                    <button
                      key={value}
                      type="button"
                      className="choice"
                      aria-pressed={confidence === value}
                      onClick={() => {
                        soundEngine.playPencil(i + 1);
                        onUpdateDraft(saySure(state, id, value));
                      }}
                    >
                      <b>{value[0].toUpperCase() + value.slice(1)}</b>
                      <small>
                        Right +{CONFIDENCE_STAKES[value].right}, wrong −{CONFIDENCE_STAKES[value].wrong}
                      </small>
                    </button>
                  ))}
                </div>
                {asking === id ? (
                  <div className="verdict__swap" role="group" aria-labelledby="swap-label">
                    <p id="swap-label">Which one goes in brief instead?</p>
                    {givers.map((other, i) => (
                      <button key={other.id} type="button" className="btn-slate" autoFocus={i === 0} onClick={() => swap(finding, other)}>
                        {numberOf(other.id)}. {other.name ?? evidence.get(other.evidencePartId)}
                      </button>
                    ))}
                    <button type="button" className="quiet-text-btn" onClick={() => setAsking(undefined)}>
                      Leave it as it is
                    </button>
                  </div>
                ) : (
                  <div className="also-found__actions">
                    {brief && !hasPage && (hasRoom || givers.length > 0) && (
                      <button
                        type="button"
                        className="btn-slate"
                        onClick={() => {
                          if (hasRoom) return swap(finding);
                          soundEngine.playControlTap();
                          setAsking(id);
                        }}
                      >
                        Give it a full page
                      </button>
                    )}
                    {actions(finding)}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </li>
    );
  };

  const briefs = findings.filter((f) => f.brief);
  return (
    <>
      <ol className="verdict__findings">{findings.filter((f) => !f.brief).map(row)}</ol>
      {briefs.length > 0 && (
        <>
          <h4 className="verdict__kind">In brief</h4>
          <ol className="verdict__findings">{briefs.map(row)}</ol>
        </>
      )}
      <p role="status" className={told ? 'finding__hint' : 'visually-hidden'}>{told}</p>
      {open.some((page) => !page.id) && (
        <>
          <h4 className="verdict__kind">Not in the report yet</h4>
          <ul className="verdict__findings verdict__findings--open">
            {open.filter((page) => !page.id).map((page) => (
              <li key={pageKey(page)}>
                <button type="button" className="verdict__row" onClick={() => onOpenPage(pageKey(page))}>
                  <span>
                    <b>{page.page}</b> <span className={page.name ? 'pencilled' : undefined}>{pageWords(caseDef, state, page)}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
};
