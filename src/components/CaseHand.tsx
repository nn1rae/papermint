import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { holdHand, type Hand } from '../engine/caseHand';
import { prefersReducedMotion } from '../engine/motion';

/** The pile, held like a hand of cards in front of the desk. Nothing on the page moves for it. */
export const CaseHand: React.FC<{
  onPutBack: (how: 'asked' | 'left') => void;
  /** The player put the cards in this order. */
  onOrder: (caseIds: string[]) => void;
  /** Whoever looks over the top of the cards */
  behind: React.ReactNode;
  /** One list item for each case */
  children: React.ReactNode;
}> = ({ onPutBack, onOrder, behind, children }) => {
  const list = useRef<HTMLUListElement>(null);
  const hand = useRef<Hand | null>(null);
  const timer = useRef(0);
  const putBack = useRef(onPutBack);
  const order = useRef(onOrder);
  useEffect(() => {
    putBack.current = onPutBack;
    order.current = onOrder;
  });

  useLayoutEffect(() => {
    const lamp = document.querySelector<HTMLElement>('.office-desk__case .case-drawer--desk > li:last-child');
    hand.current = holdHand(list.current!, lamp, prefersReducedMotion(), (ids) => order.current(ids));
    return () => {
      window.clearTimeout(timer.current);
      hand.current?.drop();
    };
  }, []);

  const gather = (how: 'asked' | 'left') => {
    if (timer.current) return;
    timer.current = window.setTimeout(() => putBack.current(how), hand.current?.gather());
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.querySelector('[role="dialog"]')) gather('asked');
    };
    // A click beside the cards puts them down, and still does what it does.
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      if (!target.closest('.case-hand__cards > li, .case-hand button, #desk-folders')) gather('left');
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <section className="in-hand case-hand" aria-labelledby="pile-heading">
      <div className="case-hand__top">
        <h2 id="pile-heading" tabIndex={-1} className="section-title">The pile</h2>
        <button type="button" className="btn-slate in-hand__back" onClick={() => gather('asked')}>
          Put it back
        </button>
      </div>
      {behind}
      <ul ref={list} className="case-drawer case-hand__cards">{children}</ul>
    </section>
  );
};
