import { useEffect, useMemo, useRef, useState } from 'react';
import { loadTeas } from '../engine/week';
import { INVITATIONS } from '../story/invitations';
import { Engraving } from './Engraving';
import { TEA_PICTURES } from './teaArt';
import { TeaButton } from './TeaButton';

/** What the invitation is about. The words beside it say the same. */
const Scene: React.FC<{ n: number; lit: boolean }> = ({ n, lit }) => {
  const { art, viewBox, grains, isPerson } = TEA_PICTURES[n - 1];
  return (
    <span className={`tea-offer__scene${isPerson ? ' tea-offer__scene--person' : ''}`} aria-hidden="true">
      <Engraving art={useMemo(() => art(lit), [art, lit])} viewBox={viewBox} grains={grains} foil={lit} />
    </span>
  );
};

/**
 * The tea that nobody has had yet, or nothing for 0. `lit` is for the dark room, where the picture has light lines. The way on takes the focus once the offer has gone.
 */
export function useTeaOffer(n: number, lit = false) {
  const [waits, setWaits] = useState(() => n > 0 && !loadTeas().includes(n));
  const wayOn = useRef<HTMLButtonElement>(null);
  const had = useRef(false);
  useEffect(() => {
    if (!waits && had.current) wayOn.current?.focus({ preventScroll: true });
  }, [waits]);
  const offer = waits && (
    <div className="tea-offer">
      <Scene n={n} lit={lit} />
      <div>
        <p>{INVITATIONS[n - 1][0]}</p>
        <TeaButton
          n={n}
          className="btn-mint"
          onHad={() => {
            had.current = true;
            setWaits(false);
          }}
        >
          {INVITATIONS[n - 1][1]}
        </TeaButton>
      </div>
    </div>
  );
  return { offer, wayOn };
}
