import React from 'react';
import { HiddenButton } from './Secrets';

/** Greets a new player and says who they are. It goes once they finish a case. */
export const Welcome: React.FC = () => (
  <section className="welcome" aria-labelledby="welcome-title">
    <h2 id="welcome-title" className="welcome__line">
      People hire us before they sign. We tell them <em>what the paperwork leaves out.</em>
    </h2>
    <div className="welcome__letter">
      <p>
        Welcome to PaperMint. You are our new analyst, and every folder below is a client with a
        decision to make. Start with a small one. Nobody is marked on their first cup of tea.
      </p>
      <p className="signature">
        <HiddenButton secret="signature" clicks={3}>
          Selwyn Mint
        </HiddenButton>
      </p>
      <p className="mono-timestamp">Founder</p>
    </div>
  </section>
);
