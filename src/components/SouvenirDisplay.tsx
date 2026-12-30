import React, { lazy, Suspense } from 'react';
import { FRIENDS, hasFriendsToMeet, loadMet, loadShelfDisplay, resolveLedge } from '../engine/friends';

type Props = { caseId: string } | { caseIds: readonly string[] };

interface ShelfFrameProps {
  owned: number;
  shown: number;
  met: number;
  canMeet: boolean;
  line?: string;
  /** Missing while the cabinet has not arrived. */
  onOpenCabinet?: () => void;
  /** The ledge */
  children: React.ReactNode;
}

/** Everything on the shelf but the souvenirs. It waits for them at its full height, so nothing below it moves. */
export const ShelfFrame: React.FC<ShelfFrameProps> = ({
  owned,
  shown,
  met,
  canMeet,
  line,
  onOpenCabinet,
  children,
}) => (
  <section className="souvenir-shelf" aria-labelledby="souvenir-ledge-title">
    <div className="souvenir-shelf__head">
      <div className="souvenir-shelf__label">
        <h3 id="souvenir-ledge-title">On your shelf</h3>
        <span className="souvenir-shelf__count">
          {owned > shown ? `${shown} of ${owned}` : `${owned} keepsake${owned === 1 ? '' : 's'}`}
        </span>
      </div>
      <button
        type="button"
        className="btn-slate souvenir-shelf__open"
        disabled={!onOpenCabinet}
        onClick={onOpenCabinet}
      >
        {canMeet && <span className="souvenir-glint" aria-hidden="true" />}
        Curio cabinet{owned > 1 ? ` (${owned})` : ''}
      </button>
    </div>

    {children}

    <p role="status" className="souvenir-shelf__status">
      {line ||
        (canMeet
          ? 'Two of your souvenirs would like to meet.'
          : owned > shown
            ? `Open the cabinet to browse all ${owned} keepsakes or swap your shelf.`
            : 'Click one to open it, or drag it along the shelf.')}
    </p>
    <p id="souvenir-help" className="souvenir-shelf__help">
      Click to open, drag or nudge with arrow keys.{' '}
      <strong>
        Friends found: {met} of {FRIENDS.length}.
      </strong>
    </p>
  </section>
);

const Waiting: React.FC<{ show: Props; text: string }> = ({ show, text }) => {
  if ('caseId' in show) return <p role="status">{text}</p>;
  const { caseIds } = show;
  if (caseIds.length === 0) return null;
  const met = loadMet();
  return (
    <ShelfFrame
      owned={caseIds.length}
      shown={resolveLedge(caseIds, loadShelfDisplay()).length}
      met={met.length}
      canMeet={hasFriendsToMeet(caseIds, met)}
    >
      <div className="souvenir-ledge">
        <div className="souvenir-ledge__track" />
        <p role="status" className="souvenir-ledge__empty">{text}</p>
      </div>
    </ShelfFrame>
  );
};

// Neither the engravings nor the cabinet are needed before the first report.
// A missing chunk must leave the report and the case drawer usable.
const Display = lazy(async () => {
  try {
    const { NewSouvenir, Souvenirs } = await import('./Souvenirs');
    return {
      default: (props: Props) => 'caseId' in props
        ? <NewSouvenir caseId={props.caseId} />
        : <Souvenirs caseIds={props.caseIds} />,
    };
  } catch {
    return {
      default: (props: Props) => (
        <Waiting show={props} text="The souvenirs did not arrive. Reload to try again." />
      ),
    };
  }
});

export const SouvenirDisplay: React.FC<Props> = (props) => (
  <Suspense fallback={<Waiting show={props} text="Unpacking the souvenirs…" />}>
    <Display {...props} />
  </Suspense>
);
