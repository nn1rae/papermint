import React, { useId, useRef, useState } from 'react';
import { saveReview, type ClientReview } from '../engine/aftermath';
import { soundEngine } from '../engine/audio';
import type { ReviewCitation, ReviewDecision, ReviewProgress } from '../engine/types';

const decisions = { close: 'Close the issue', more: 'Ask for more work' };

export function reviewStatus(progress?: ReviewProgress) {
  if (progress?.filed) return progress.decision === 'close' ? 'You closed the issue' : 'You asked for more work';
  return progress ? 'Review in progress' : 'Optional review';
}

interface RemediationProps {
  caseId: string;
  manager: string;
  review: ClientReview;
}

export const Remediation: React.FC<RemediationProps> = ({ caseId, manager, review }) => {
  const id = useId();
  const heading = useRef<HTMLButtonElement>(null);
  const reply = useRef<HTMLHeadingElement>(null);
  const file = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [progress, setProgress] = useState<ReviewProgress>(review.progress ?? {});
  const [failed, setFailed] = useState(false);
  const { citation, decision, filed } = progress;
  const cited = citation && review.evidence[citation];

  const showReview = () => {
    (reply.current ?? heading.current)?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: 'start' });
  };

  const update = (change: ReviewProgress) => {
    const saved = saveReview(caseId, { ...progress, ...change });
    setFailed(!saved);
    if (!saved) return;
    setProgress(saved);
    if (saved.filed) {
      soundEngine.playSheetClose();
      requestAnimationFrame(showReview);
    } else {
      soundEngine.playPencil(2);
      if (change.decision) file.current?.scrollIntoView({ block: 'nearest' });
    }
  };

  return (
    <section className="remediation" aria-label="Supplier review">
      <p><strong>P.S.</strong> {review.request}</p>
      <button
        className="btn-slate"
        type="button"
        ref={heading}
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => {
          setExpanded(!expanded);
          if (!expanded) requestAnimationFrame(showReview);
        }}
      >
        {expanded ? 'Fold away' : filed ? 'Read the reply' : citation || decision ? 'Resume review' : 'Review the fix'}
      </button>
      <span className="remediation__note">
        {filed ? reviewStatus(progress) : 'Optional · No slots or points'}
      </span>
      <div id={id} hidden={!expanded}>
        {filed && decision && cited ? (
          <div className="remediation__reply">
            <h3 ref={reply} tabIndex={-1}>Reply from {manager}</h3>
            <p>{review.replies[decision]}</p>
            <div className="aftermath-email__record">
              <strong>Your decision · {decisions[decision]}</strong>
              <p>You cited {cited.source}</p>
              {cited.feedback}
            </div>
          </div>
        ) : null}
        <p className="remediation__claim"><strong>Supplier’s claim</strong> “{review.claim}”</p>
        <fieldset>
          <legend>{filed ? 'Evidence on file' : 'Cite the most telling record'}</legend>
          {(Object.keys(review.evidence) as ReviewCitation[]).map((key) => {
            const record = review.evidence[key];
            return (
              <label className="remediation__strip" key={key}>
                {!filed && (
                  <input
                    type="radio"
                    name={id + '-citation'}
                    checked={citation === key}
                    onChange={() => update({ citation: key })}
                  />
                )}
                <span>
                  <strong className="mono-timestamp">
                    {filed && citation === key && 'Cited · '}{record.source}
                  </strong>
                  {record.text}
                </span>
              </label>
            );
          })}
        </fieldset>
        {!filed && (
          <>
            <fieldset className="remediation__decision">
              <legend>Can the client rely on the fix?</legend>
              {(Object.keys(decisions) as ReviewDecision[]).map((key) => (
                <label className="remediation__strip" key={key}>
                  <input
                    type="radio"
                    name={id + '-decision'}
                    checked={decision === key}
                    onChange={() => update({ decision: key })}
                  />
                  {decisions[key]}
                </label>
              ))}
            </fieldset>
            {failed && <p role="alert">Couldn’t save that change. Check your browser storage and try again.</p>}
            <button
              ref={file}
              className="btn-mint"
              type="button"
              disabled={!cited || !decision}
              onClick={() => update({ filed: true })}
            >
              File review
            </button>
            <span className="remediation__note" role="status">
              {!cited ? 'Choose a record to cite.' : !decision ? 'Choose a decision.' : 'Final once filed.'}
            </span>
          </>
        )}
      </div>
    </section>
  );
};
