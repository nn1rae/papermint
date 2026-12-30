import React, { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../engine/audio';
import {
  findSecret,
  loadFoundSecrets,
  SECRET_EVENT,
  SECRETS,
  type SecretFound,
  type SecretId,
} from '../engine/secrets';

const NOTE_MS = 9000;

interface HiddenButtonProps {
  secret: SecretId;
  /** How many clicks it takes. */
  clicks?: number;
  /** Needed when there is no text inside. */
  label?: string;
  className?: string;
  children?: React.ReactNode;
}

/** Looks like whatever is inside it. Only the pointer and the focus ring give it away. */
export const HiddenButton: React.FC<HiddenButtonProps> = ({
  secret,
  clicks = 1,
  label,
  className = '',
  children,
}) => {
  const count = useRef(0);
  return (
    <button
      type="button"
      className={`hidden-button ${className}`}
      aria-label={label}
      onClick={() => {
        count.current++;
        if (count.current % clicks === 0) findSecret(secret);
        else soundEngine.playPencil(1);
      }}
    >
      {children}
    </button>
  );
};

/** The card that says what the player has just found. */
export const SecretNote: React.FC = () => {
  const [find, setFind] = useState<SecretFound | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onFind = (e: Event) => setFind((e as CustomEvent<SecretFound>).detail);
    window.addEventListener(SECRET_EVENT, onFind);
    return () => window.removeEventListener(SECRET_EVENT, onFind);
  }, []);

  useEffect(() => {
    if (!find) return;
    // As a popover it also shows above an open dialog, such as the settings.
    ref.current?.showPopover?.();
    if (find.secret.id === 'cat') soundEngine.playPurr();
    else if (find.secret.id === 'radiator') soundEngine.playRadiator();
    else if (find.isNew) soundEngine.playSecretFound();
    else soundEngine.playCardSlide(true);
    const timer = window.setTimeout(() => setFind(null), NOTE_MS);
    return () => window.clearTimeout(timer);
  }, [find]);

  return (
    <div role="status">
      {find && (
        <div
          key={find.secret.id}
          ref={ref}
          popover="manual"
          className="secret-note paper-surface"
          onClick={() => setFind(null)}
        >
          <p className="mono-timestamp">
            {find.isNew ? 'You found something' : 'Still here'}
            {find.secret.id !== 'key' && `: ${loadFoundSecrets().length} of ${SECRETS.length}`}
          </p>
          <strong>{find.secret.name}</strong>
          <p>{find.secret.text}</p>
        </div>
      )}
    </div>
  );
};

/** Everything found so far. It stays off the page until there is something to put on it. */
export const SecretShelf: React.FC = () => {
  const [found, setFound] = useState(loadFoundSecrets);
  useEffect(() => {
    const update = () => setFound(loadFoundSecrets());
    window.addEventListener(SECRET_EVENT, update);
    return () => window.removeEventListener(SECRET_EVENT, update);
  }, []);

  if (found.length === 0) return null;
  const next = SECRETS.find((s) => !found.includes(s.id));
  return (
    <section className="secret-shelf" aria-labelledby="secret-shelf-title">
      <h2 id="secret-shelf-title" className="section-title">
        Odds and ends
      </h2>
      <p className="section-subtitle">
        Things you were not asked to find. You have {found.length} of {SECRETS.length}.
      </p>
      <ul className="paper-surface">
        {SECRETS.filter((s) => found.includes(s.id)).map((s) => (
          <li key={s.id}>
            <strong>{s.name}</strong>
            <p>{s.text}</p>
          </li>
        ))}
      </ul>
      {next ? (
        <details>
          <summary>Ask Noor for a hint</summary>
          <p>{next.hint}</p>
        </details>
      ) : (
        <p>
          That is all of them. Noor has made you a badge that says{' '}
          <span className="pill-tag pill-tag--mint">Keeper of odds and ends</span>, and would like the
          pin back.
        </p>
      )}
    </section>
  );
};

/** Two eyes in the dark behind the last folder. */
export const OfficeCat: React.FC = () => (
  <HiddenButton secret="cat" label="Two eyes in the dark" className="office-cat">
    <svg viewBox="0 0 64 40" width={72} height={45} aria-hidden="true">
      <path
        className="office-cat__body"
        d="M12 40V25q0-9 3-22l11 9q6-1.6 12 0l11-9q3 13 3 22v15z"
      />
      <path className="office-cat__eyes" d="M18.5 23q5-6 10 0q-5 4.5-10 0zM35.5 23q5-6 10 0q-5 4.5-10 0z" />
      <path className="office-cat__body" d="M23.5 19.5q1.8 3.2 0 6q-1.8-2.8 0-6zM40.5 19.5q1.8 3.2 0 6q-1.8-2.8 0-6z" />
    </svg>
  </HiddenButton>
);

/** A visitor on the large logo of the first page. */
export const Ladybird: React.FC = () => (
  <HiddenButton secret="ladybird" label="Something small and red on the mint" className="ladybird">
    <svg viewBox="0 0 20 16" width={11} height={9} aria-hidden="true">
      <path d="M1 8q0-3 4-4v8q-4-1-4-4z" fill="#0b0f26" />
      <path d="M4 8q0-7 8-7q7 1 7 7t-7 7q-8 0-8-7z" fill="#d8344a" />
      <path d="M4 8h15" stroke="#0b0f26" strokeWidth="1.4" />
      <path d="M9 4.4h.1M14 5.4h.1M9 11.6h.1M14 10.6h.1" stroke="#0b0f26" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  </HiddenButton>
);
