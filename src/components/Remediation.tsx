import React, { useId, useLayoutEffect, useRef, useState } from 'react';
import { saveReview, type ClientReview } from '../engine/aftermath';
import type { CaseSummary } from '../engine/caseSummary';
import { soundEngine } from '../engine/audio';
import { REVIEW_DECISIONS, type ReviewCitation, type ReviewProgress } from '../engine/types';

const repairActions = { close: 'Close the issue', more: 'Ask for more work' };

export function reviewStatus(progress?: ReviewProgress, actions?: ClientReview['actions']) {
  if (progress?.filed && progress.decision && actions) return `You chose · ${actions[progress.decision]}`;
  if (progress?.filed) return progress.decision === 'close' ? 'You closed the issue' : 'You asked for more work';
  return progress ? 'Review in progress · Resume draft' : 'Awaiting judgement · Optional';
}

interface RemediationProps {
  caseDef: CaseSummary;
  review: ClientReview;
}

export const Remediation: React.FC<RemediationProps> = ({ caseDef, review }) => {
  const decisions = review.actions ?? repairActions;
  const id = useId();
  const heading = useRef<HTMLButtonElement>(null);
  const reply = useRef<HTMLHeadingElement>(null);
  const file = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [progress, setProgress] = useState<ReviewProgress>(review.progress ?? {});
  const [pending, setPending] = useState<ReviewProgress>();
  const retry = useRef<HTMLButtonElement>(null);
  const retryTarget = useRef<HTMLInputElement | null>(null);
  const { citation, decision, filed } = progress;
  const cited = citation && review.evidence[citation];

  // Focus once the panel exists, before the user can move on to a record.
  useLayoutEffect(() => {
    if (!expanded) return;
    (reply.current ?? heading.current)?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: 'start' });
  }, [expanded, filed]);

  useLayoutEffect(() => {
    if (pending) retry.current?.focus();
  }, [pending]);

  const update = (change: ReviewProgress, target?: HTMLInputElement) => {
    const saved = saveReview(caseDef, { ...progress, ...change });
    if (!saved) {
      if (target) retryTarget.current = target;
      setPending(change);
      return;
    }
    if (pending && !target && !saved.filed) retryTarget.current?.focus();
    setPending(undefined);
    setProgress(saved);
    if (saved.filed) {
      soundEngine.playReviewFiled();
    } else {
      soundEngine.playPencil(2);
      if (change.decision) file.current?.scrollIntoView({ block: 'nearest' });
    }
  };

  return (
    <section className="remediation" aria-label={review.actions ? 'Client enquiry' : 'Supplier review'}>
      <p><strong>P.S.</strong> {review.request}</p>
      <button
        className="btn-slate"
        type="button"
        ref={heading}
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => {
          soundEngine.playCardSlide(!expanded);
          setExpanded(!expanded);
        }}
      >
        {expanded ? 'Fold away' : filed ? 'Read the reply' : citation || decision ? 'Resume review' : review.actions ? 'Review the evidence' : 'Review the fix'}
      </button>
      <span className="remediation__note">
        {filed ? reviewStatus(progress, review.actions) : 'Optional · No slots or points'}
      </span>
      <div id={id} hidden={!expanded}>
        {filed && decision && cited ? (
          <div className="remediation__reply">
            <h3 ref={reply} tabIndex={-1}>Reply from {caseDef.managerName}</h3>
            <div className="aftermath-email__record">
              <strong>Your decision · {decisions[decision]}</strong>
              <p>You cited {cited.source}</p>
              <q>{cited.text}</q>
            </div>
            <p><strong>{caseDef.managerName} writes</strong></p>
            <p>{review.replies[decision]}</p>
            <p>{cited.feedback}</p>
          </div>
        ) : null}
        <p className="remediation__claim"><strong>{review.actions ? 'Claim to check' : 'Supplier’s claim'}</strong> “{review.claim}”</p>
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
                    onChange={event => update({ citation: key }, event.currentTarget)}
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
              <legend>{review.actions ? 'What should the client do?' : 'Can the client rely on the fix?'}</legend>
              {REVIEW_DECISIONS.map((key) => (
                <label className="remediation__strip" key={key}>
                  <input
                    type="radio"
                    name={id + '-decision'}
                    checked={decision === key}
                    onChange={event => update({ decision: key }, event.currentTarget)}
                  />
                  {decisions[key]}
                </label>
              ))}
            </fieldset>
            {pending && (
              <div className="aftermath-email__record">
                <p role="alert">
                  {pending.filed ? 'Review not filed.' : 'Change not saved.'} Check your browser storage and try again.
                </p>
                <button ref={retry} type="button" className="btn-slate" onClick={() => update(pending)}>
                  {pending.filed ? 'Retry filing' : 'Retry saving'}
                </button>
              </div>
            )}
            <button
              ref={file}
              className="btn-mint"
              type="button"
              disabled={!!pending || !cited || !decision}
              onClick={() => update({ filed: true })}
            >
              File review
            </button>
            <span className="remediation__note" role="status">
              {pending ? 'Not saved.' : !cited ? 'Choose a record to cite.' : !decision ? 'Choose a decision.' : 'Final once filed.'}
            </span>
          </>
        )}
      </div>
    </section>
  );
};
