import React, { lazy, Suspense } from 'react';

type Props = { caseId: string } | { caseIds: readonly string[] };

interface ShelfFrameProps {
  /** What a souvenir says when the player touches it. The shelf itself asks for nothing. */
  line?: string;
  /** Missing while the cabinet has not arrived. */
  onOpenCabinet?: () => void;
  /** The ledge */
  children: React.ReactNode;
}

/** Everything on the shelf but the souvenirs. It waits for them at its full height, so nothing below it moves. */
export const ShelfFrame: React.FC<ShelfFrameProps> = ({
  line,
  onOpenCabinet,
  children,
}) => (
  <section className="souvenir-shelf" aria-labelledby="souvenir-ledge-title">
    <div className="souvenir-shelf__head">
      <h3 id="souvenir-ledge-title">On your shelf</h3>
      <button
        type="button"
        className="btn-slate souvenir-shelf__open"
        disabled={!onOpenCabinet}
        onClick={onOpenCabinet}
      >
        Curio cabinet
      </button>
    </div>

    {children}

    <p role="status" className="souvenir-shelf__status">{line}</p>
    <p id="souvenir-help" className="visually-hidden">Click to open, drag or nudge with arrow keys.</p>
  </section>
);

const Waiting: React.FC<{ show: Props; text: string }> = ({ show, text }) => {
  if ('caseId' in show) return <p role="status">{text}</p>;
  if (show.caseIds.length === 0) return null;
  return (
    <ShelfFrame>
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
