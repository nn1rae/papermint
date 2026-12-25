import React from 'react';
import { NOOR, SELWYN, WILBUR } from '../engine/career';
import { Portrait, RoomWindow } from './Portrait';
import { HiddenButton } from './Secrets';

/** Greets a new player and says who they are. It goes once they finish a case. */
export const Welcome: React.FC<{ onStart: () => void }> = ({ onStart }) => (
  <section className="welcome" aria-labelledby="welcome-title">
    <div className="welcome__pitch">
      <h2 id="welcome-title" className="welcome__line">
        People hire us before they sign. We tell them <em>what the paperwork leaves out.</em>
      </h2>
      <button type="button" className="btn-mint" onClick={onStart}>
        Open your first folder
      </button>
    </div>
    <div className="scene welcome__scene" aria-hidden="true">
      <RoomWindow />
      <div className="welcome__team">
        {[WILBUR, SELWYN, NOOR].map((colleague) => (
          <Portrait key={colleague.name} look={colleague.look} />
        ))}
      </div>
      <div className="scene__table">
        {[WILBUR, SELWYN, NOOR].map((colleague) => (
          <span key={colleague.name}>{colleague.name}</span>
        ))}
      </div>
    </div>
    <div className="welcome__letter paper-surface">
      <p>
        Welcome to PaperMint. You are our new analyst, and every folder below is a client with a
        decision to make. Start with a small one. Nobody is marked on their first cup of tea.
      </p>
      <p>
        <HiddenButton secret="signature" clicks={3} className="signature">
          Selwyn Mint
        </HiddenButton>
        , founder
      </p>
    </div>
  </section>
);
