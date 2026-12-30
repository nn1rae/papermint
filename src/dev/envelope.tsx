import { createRoot, type Root } from 'react-dom/client';
import { CoverPicture } from '../components/CoverPicture';
import type { FolderColour } from '../engine/caseSelector';

export interface EnvelopeProps {
  caseId: string;
  title: string;
  client: string;
  colour: FolderColour;
  /** "One day". The case number stays off, because it changes when cases move. */
  length: string;
  town: string;
  /** "14 AUG" and "2027" */
  posted: [string, string];
  /** "Monday, 17:00" */
  answerBy: string;
}

const CSS = `
body > *:not(#envelope) { display: none !important; }
body { overflow: hidden; }
#envelope { position: fixed; inset: 0; overflow: hidden; background: #0d1330; }
#envelope .paper { position: absolute; left: 44px; top: 42px; width: 1112px; height: 546px; rotate: -1deg;
  background: var(--paper-light), #d9ccaa; box-shadow: 0 16px 40px #000a; color: #1c2140; }
#envelope .from { position: absolute; left: 70px; top: 38px; width: 265px; font: 22px/1.4 var(--font-mono); }
#envelope .to { position: absolute; left: 70px; top: 262px; font: 700 42px/1.35 var(--font-mono); }
#envelope .answer { position: absolute; left: 66px; top: 444px; rotate: -2.2deg; padding: 6px 16px;
  border: 4px solid; color: #2c1f88; opacity: .85; font: 700 27px var(--font-sans); }
#envelope .case-folder { --perforation: 15px; position: absolute; left: 800px; top: 70px; width: 322px; height: 386px; rotate: 2deg; }
#envelope .postmark { position: absolute; left: 392px; top: 56px; width: 430px; height: 196px; rotate: -3deg;
  overflow: visible; color: #1c2140; opacity: .82; font: 700 25px var(--font-sans); }`;

/** Real postmarks carry a slogan between wavy lines. This one carries ours. */
const Envelope = ({ caseId, title, client, colour, length, town, posted, answerBy }: EnvelopeProps) => (
  <>
    <style>{CSS}</style>
    <div className="paper">
      <div className="from">From {client}</div>
      <div className="to">
        The new analyst
        <br />
        PaperMint
      </div>
      <div className="answer">Answer needed by {answerBy}</div>
    </div>
    <div className="case-folder">
      <span className={`case-folder__body color-tile--${colour}`}>
        <span className="case-folder__value">
          <span>PaperMint</span>
          <span>{length}</span>
        </span>
        <CoverPicture caseId={caseId} solved={false} />
        <span className="case-folder__words">
          <span className="case-folder__title">{title}</span>
          <span className="case-folder__client">{client}</span>
        </span>
      </span>
    </div>
    <svg className="postmark" viewBox="0 0 440 200">
      <g fill="none" stroke="currentColor" strokeWidth="3.4">
        <circle cx="92" cy="100" r="86" />
        <circle cx="92" cy="100" r="56" strokeWidth="2" />
        {[34, 166].map((y) => (
          <path key={y} d={`M176 ${y}q22-13 44 0t44 0t44 0t44 0t44 0t44 0`} />
        ))}
        <path id="town" d="M24 100a68 68 0 0 1 136 0" stroke="none" />
      </g>
      <g fill="currentColor">
        <g textAnchor="middle">
          <text fontSize={Math.min(20, 250 / town.length)} letterSpacing="1">
            <textPath href="#town" startOffset="50%">
              {town.toUpperCase()}
            </textPath>
          </text>
          <text x="92" y="96" fontSize="22">{posted[0]}</text>
          <text x="92" y="120" fontSize="22">{posted[1]}</text>
        </g>
        <text x="186" y="76">FULLY COMPLIANT.</text>
        <text x="186" y="108">ON PAPER.</text>
        <text x="186" y="140">PROVE IT.</text>
      </g>
    </svg>
  </>
);

let root: Root | undefined;

/** Covers the open game with one envelope, for scripts/envelopes.ts to photograph. The game never loads this file. */
export function showEnvelope(props: EnvelopeProps): void {
  if (!root) {
    const stage = document.createElement('div');
    stage.id = 'envelope';
    document.body.append(stage);
    root = createRoot(stage);
  }
  root.render(<Envelope key={props.caseId} {...props} />);
}
