import { useEffect, useRef, useState } from 'react';
import { loadTeas, teaWith } from '../engine/week';
import { INVITATIONS } from '../story/invitations';
import { Portrait } from './Portrait';
import { TeaButton } from './TeaButton';

/** The tea that nobody has had yet, or nothing for 0. The way on takes the focus once the offer has gone. */
export function useTeaOffer(n: number) {
  const [waits, setWaits] = useState(() => n > 0 && !loadTeas().includes(n));
  const wayOn = useRef<HTMLButtonElement>(null);
  const had = useRef(false);
  useEffect(() => {
    if (!waits && had.current) wayOn.current?.focus({ preventScroll: true });
  }, [waits]);
  const offer = waits && (
    <div className="tea-offer">
      <span className="oval">
        <Portrait look={teaWith(n).look} />
      </span>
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
