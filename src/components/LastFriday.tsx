import React, { useEffect, useState } from 'react';
import { PLAYABLE_CASES } from '../activeCase';
import { soundEngine } from '../engine/audio';
import { loadCaseResults } from '../engine/caseSelector';
import type { Look, VerdictChoice } from '../engine/types';
import { firstWord, loadSaid, loadTeas } from '../engine/week';
import { ownWords } from '../story/teas';
import { Portrait } from './Portrait';
import { SouvenirDisplay } from './SouvenirDisplay';
import { WelcomeLetter } from './Welcome';

/** The parts of the last case that no other case has. They download together with its papers. */

export const TEA_NOTES = 'doc-08';

/** On Noor's notes from the teas, below the last line. Wilbur has a better version by now, and this is the first one. */
export const YourOwnWords: React.FC<{ docId: string }> = ({ docId }) => {
  // The title says that it was told over tea, and somebody who never had one would know better.
  if (docId === TEA_NOTES && loadTeas().length === 0) {
    return (
      <section className="own-words">
        <p>You never sat down. I wrote it down anyway. N.H.</p>
      </section>
    );
  }
  const said = loadSaid();
  const words = docId === TEA_NOTES && ownWords(said);
  return words ? (
    <section className="own-words">
      <h3>And you</h3>
      <p>“{words}”</p>
      <p>To Wilbur, by the kettle. I was in the doorway with the milk. N.H.</p>
      {said.retold === 'right' && <p>I have it the same now. W.R.</p>}
    </section>
  ) : null;
};

const VERDICTS: readonly [VerdictChoice, answer: string, told: string][] = [
  ['approve', 'I said yes.', 'yes'],
  ['approve_with_conditions', 'I said yes, with conditions.', 'yes, with strings on'],
  ['reject', 'I said no.', 'no'],
];

/** She asks about the first report, and she has the first report in front of her. */
export const CommitteeSits: React.FC<{ look: Look; onDone: () => void }> = ({ look, onDone }) => {
  const [old] = useState(() => firstWord(PLAYABLE_CASES, loadCaseResults()));
  const [answer, setAnswer] = useState<VerdictChoice>();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const about = old && (old.isFirst ? 'What did you tell Miss Quennell about Kevin?' : `What did you tell ${old.caseDef.clientOrganisation} about ${old.caseDef.supplierName}?`);
  const told = VERDICTS.find(([verdict]) => verdict === old?.verdict)?.[2];
  return (
    <main className="review last-friday" aria-labelledby="friday-title">
      <article className="review__sheet paper-surface">
        <h1 id="friday-title" className="section-title">The back room, five o’clock</h1>
        <div className="last-friday__scene">
          <span className="oval">
            <Portrait look={look} />
          </span>
          <div>
            <p>
              There is a table, and there are five chairs. Mrs Lumb is in the middle one. She has your
              report, a pencil and a tin.
            </p>
            <blockquote>
              Shut the door, love. There’s nobody else coming. You can stop while I read it, if you’ve
              the nerve. Nobody ever has.
            </blockquote>
            {old ? (
              <>
                <blockquote>Before I start. {about}</blockquote>
                {!answer && (
                  <ul className="tea-break__asks" aria-label="Answer from memory">
                    {VERDICTS.map(([verdict, words]) => (
                      <li key={verdict}>
                        <button
                          type="button"
                          className="btn-slate"
                          onClick={() => {
                            soundEngine.playBackRoomReply();
                            setAnswer(verdict);
                          }}
                        >
                          {words}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ) : (
              <blockquote>I had a question for you, and I’ve left the page at home. Never mind.</blockquote>
            )}
            <div role="status">
              {answer && (
                <>
                  <p className="tea-break__asked">{VERDICTS.find(([verdict]) => verdict === answer)![1]}</p>
                  <blockquote>
                    {answer === old?.verdict
                      ? 'That’s right. I’ve got it here, in pencil. Most people can’t tell you. I’ve only ever known one who could, and he wishes that he couldn’t.'
                      : `No. You told ${old?.isFirst ? 'her' : 'them'} ${told}. I’ve got it here, in pencil. Don’t look like that. You’ve had four years. He’s had forty-two.`}
                  </blockquote>
                  <blockquote>That’s why we write it down. Give it here, then.</blockquote>
                </>
              )}
            </div>
          </div>
        </div>
      </article>
      {(answer || !old) && (
        <button type="button" className="btn-mint review__next" onClick={onDone}>
          Give her the report
        </button>
      )}
    </main>
  );
};

const AFTER: Record<VerdictChoice, readonly string[]> = {
  approve: [
    'She turns your last page over, to see if there is anything on the back. “It’s a very nice yes,” she says. “He wrote one of those.”',
    'Selwyn does not sign the deed. He asks if you would mind reading it all again on Monday, to the end, and he goes to get her coat.',
  ],
  approve_with_conditions: [
    'Selwyn reads your report out loud, all of it, down to the last line. Then he signs. It is four minutes past five. “By that clock,” he says, “I am just in time.”',
    '“I’d have that Miss Quennell for one of the chairs,” says Mrs Lumb. “She sounds like somebody who’d look in at a window.”',
  ],
  reject: [
    'Selwyn reads it twice, and puts the cap back on his pen. He really does, this time. Wilbur sees him do it. “Thank you,” he says. “I had wondered what it would be like.”',
    'He takes the letter down off the wall himself. He says that he will ask you again in the autumn, when there is something better to hang there.',
  ],
};

export const TheGoodBiscuits: React.FC<{ caseId: string; verdict: VerdictChoice }> = ({ caseId, verdict }) => (
  <div className="last-friday__after paper-surface">
    <h2>After five</h2>
    {AFTER[verdict].map((text) => <p key={text}>{text}</p>)}
    <p>
      There is a plate on the table. There always is. Mrs Lumb looks at the good biscuits for quite a long
      time, and then she takes one.
    </p>
    <p>“Bit plain,” she says. She has the other half. “I’ll still bring my own.”</p>
    <p>
      Wilbur has not said much. He is in the kitchen, washing five cups. There is an envelope on his desk,
      and he has not opened it yet. Selwyn put it there himself. He had meant to hand it over at the
      first interview. Wilbur has asked Mrs Lumb if she likes chips.
    </p>
    <p>Selwyn has read your report and gone for a walk. He does that. He is carrying the tin.</p>
    <SouvenirDisplay caseId={caseId} />
  </div>
);

/** The same letter as on the first day, word for word. Only the name under it is new. */
export const Monday: React.FC<{ verdict: VerdictChoice; onShowCases: () => void }> = ({ verdict, onShowCases }) => {
  const [name, setName] = useState('');
  const [signed, setSigned] = useState(false);
  const sign = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playPenSignature('long');
    setSigned(true);
  };
  return (
    <section className="next-case last-friday__monday" aria-labelledby="next-case-heading">
      <h2 id="next-case-heading" className="section-title">Monday</h2>
      <p className="section-subtitle">
        Somebody new starts today. They have hung their coat on the wrong peg. Noor has put a letter in front of
        you to sign. Selwyn typed it on 9 December 1988, for whoever came next, and nobody has ever found
        anything to change.
      </p>
      <WelcomeLetter
        signature={
          signed ? (
            <>
              <span className="signature">{name.trim() || 'You'}</span>
              {verdict === 'approve_with_conditions' ? ', for all five chairs' : ', at the desk by the window'}
            </>
          ) : (
            <form className="last-friday__sign" onSubmit={sign}>
              <label htmlFor="sign-name">Your name</label>
              <input id="sign-name" type="text" maxLength={40} autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} />
              <button type="submit" className="btn-mint">Sign it</button>
            </form>
          )
        }
      />
      <div role="status">
        {signed && (
          <p className="next-case__hook">
            They read it standing up. They laugh at the bit about the hologram. Then they look over your
            shoulder, into the hall. “Is that clock right?”
          </p>
        )}
      </div>
      {signed && (
        <button type="button" className="btn-mint" onClick={onShowCases}>Back to the office</button>
      )}
    </section>
  );
};
