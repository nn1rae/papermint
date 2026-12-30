import React from 'react';
import { NOOR, SELWYN, WILBUR } from '../engine/career';
import { Portrait } from './Portrait';
import { HiddenButton } from './Secrets';

/** Says to a new player who we are. It goes once they finish a case. */
export const Welcome: React.FC<{
  firstTitle: string;
  onStart: () => void;
  children: React.ReactNode;
}> = ({ firstTitle, onStart, children }) => (
  <section className="welcome" aria-labelledby="welcome-title">
    <ul className="welcome__team" aria-label="Your colleagues">
      {[WILBUR, SELWYN, NOOR].map((colleague) => (
        <li key={colleague.name}>
          <span className="oval">
            <Portrait look={colleague.look} foil />
          </span>
          {colleague.name}
        </li>
      ))}
    </ul>
    <div className="welcome__pitch">
      <h2 id="welcome-title">
        Fully compliant. On paper. <em>Prove it.</em>
      </h2>
      <p>Check the supplier’s claims before your client signs.</p>
      <p className="welcome__steps">
        <strong>Read the files · Weigh the risk · Approve&nbsp;or&nbsp;reject</strong>
      </p>
      <p className="welcome__first">
        Your first review, 5 minutes: <strong>{firstTitle}</strong>
        He’s on a boat in Norway. So who just fixed the till?
      </p>
      <button type="button" className="btn-mint" onClick={onStart}>
        Start your first review
      </button>
      {children}
    </div>
  </section>
);

/** Our own letters are typed on plain paper. We have nothing to prove. */
export const WelcomeLetter: React.FC<{ signature?: React.ReactNode }> = ({ signature }) => (
  <div className="welcome-letter paper-surface">
    <p>
      Welcome to PaperMint. You are our new risk analyst. Every folder below is a client who is
      about to trust a supplier with something that matters. Read what the supplier claims, find the
      evidence, and tell the client whether to sign. A certificate is not evidence. Nor is a nice
      hologram.
    </p>{' '}
    {signature ?? (
      <p>
        <HiddenButton secret="signature" clicks={3} className="signature">
          Selwyn Mint
        </HiddenButton>
        , founder
      </p>
    )}
  </div>
);
