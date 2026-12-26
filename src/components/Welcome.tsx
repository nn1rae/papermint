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
        It looks official. <em>Prove it.</em>
      </h2>
      <p>People hire us before they sign. We tell them what the paperwork leaves out.</p>
      <p>
        A GRC game: investigate a supplier, rate the risks, decide whether to approve.
      </p>
      <p className="welcome__first">
        Your first case, 5 minutes: <strong>{firstTitle}</strong>
      </p>
      <button type="button" className="btn-mint" onClick={onStart}>
        Open your first folder
      </button>
      {children}
    </div>
  </section>
);

/** Our own letters are typed on plain paper. We have nothing to prove. */
export const WelcomeLetter: React.FC = () => (
  <div className="welcome-letter paper-surface">
    <p>
      Welcome to PaperMint. You are our new analyst, and every folder below is a client with a
      decision to make. Start with a small one. Nobody is marked on their first cup of tea.
    </p>{' '}
    <p>
      <HiddenButton secret="signature" clicks={3} className="signature">
        Selwyn Mint
      </HiddenButton>
      , founder
    </p>
  </div>
);
