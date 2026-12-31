import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LENT_AT } from '../engine/deskObject';
import type { DeskObject, GameState } from '../engine/types';
import {
  ABOARD, BOX_IN_HAND, cardInHand, dialInHand, drawGlass, drawObject, EYES, feetAt, GLOVE, jarInHand, LABEL, MAX_METRES, metresAt, ON_DESK, SHIP_IN_HAND, STEPS,
} from './deskObjectArt';
import { soundEngine } from '../engine/audio';
import { catchLight } from '../engine/shine';
import { CLOTHS } from './clothArt';
import { useCardDialog } from './useCardDialog';

const Art: React.FC<{ svg: string } & React.HTMLAttributes<HTMLSpanElement>> = ({ svg, ...rest }) => (
  <span {...rest} dangerouslySetInnerHTML={{ __html: svg }} />
);

/** What the object lies on. Only the foil on the glasses cloth has anything to catch the light with. */
const Cloth: React.FC<{ art: DeskObject['art']; isKept: boolean }> = ({ art, isKept }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const html = useMemo(() => ({ __html: CLOTHS[art].draw(isKept) }), [art, isKept]);
  useEffect(() => (art === 'box' && ref.current ? catchLight(ref.current) : undefined), [art]);
  return <span ref={ref} className="cloth" aria-hidden="true" dangerouslySetInnerHTML={html} />;
};

/**
 * The object among the files. It has no label, and it is not in the count of files.
 * When somebody has kept it, what it lay on stays there, with the mark that it left.
 */
export const ObjectSpot: React.FC<{
  object: DeskObject;
  isKept?: boolean;
  left?: GameState['objectLeft'];
  onPickUp: () => void;
}> = ({ object, isKept = false, left, onPickUp }) => (
  // A lean of 0 stays flat, and keeps the light still while the page scrolls.
  <li className="object-spot" data-lean="0">
    <Cloth art={object.art} isKept={isKept} />
    {isKept ? (
      <span className="visually-hidden">
        The {object.name} has gone. The {CLOTHS[object.art].name} that it lay on is still here.
      </span>
    ) : (
      <button type="button" className={`object object--${object.art}`} data-object-id={object.id} onClick={onPickUp}>
        <span className="visually-hidden">{ON_DESK[object.art].looks}. Pick it up.</span>
        <Art svg={drawObject(object.art, left)} />
      </button>
    )}
  </li>
);

/** How the object was put down the last time, and how to say that it has changed since. */
interface LeftProps {
  left: GameState['objectLeft'];
  onLeave: (left: number | null) => void;
}

const Box: React.FC<LeftProps> = ({ left, onLeave }) => {
  const glass = useRef<HTMLCanvasElement>(null);
  const [isLit, setLit] = useState(false);
  const [inside, setInside] = useState(left ?? null);
  const eye = inside === null ? undefined : EYES[inside];
  useEffect(() => {
    if (isLit && glass.current) drawGlass(glass.current, eye?.stress ?? null);
  }, [isLit, eye]);
  return (
    <>
      <div className="study__thing study__thing--box">
        <Art svg={BOX_IN_HAND} />
        {isLit && <canvas ref={glass} width={420} height={420} aria-hidden="true" />}
      </div>
      <p className="study__says" role="status">
        {!isLit
          ? eye
            ? 'The eye is behind the dark glass. The lamp is off.'
            : 'Two pieces of dark glass, with a lamp behind them. “J. Gimlett” is burnt into the wood.'
          : !eye
            ? 'There is nothing in it. It is dark.'
            : inside === 0
              ? 'Black.'
              : 'Colours, like petrol in a puddle.'}
      </p>
      <div className="study__row">
        {EYES.map(({ label, art }, i) => (
          <button
            key={label}
            type="button"
            className={`study__eye${i ? ' study__eye--typed' : ''}`}
            aria-pressed={inside === i}
            onClick={() => {
              soundEngine.playGlassEyePlace(inside !== i);
              const next = inside === i ? null : i;
              setInside(next);
              onLeave(next);
            }}
          >
            <Art svg={art} />
            <span className="visually-hidden">Put in the glass eye marked </span>
            {label}
          </button>
        ))}
        <button
          type="button"
          className="btn-slate"
          aria-pressed={isLit}
          onClick={() => {
            soundEngine.playLampSwitch(!isLit);
            setLit(!isLit);
          }}
        >
          Lamp
        </button>
      </div>
    </>
  );
};

const STEP = 20;

interface PinProps {
  pinnedIds: ReadonlySet<string>;
  isReadOnly: boolean;
  onTogglePin: (pinId: string) => void;
}

const Barometer: React.FC<{ object: DeskObject; startPinId?: string | null } & PinProps & LeftProps> = ({
  object, startPinId, left, onLeave, pinnedIds, isReadOnly, onTogglePin,
}) => {
  const readings = object.readings ?? [];
  const [metres, setMetres] = useState(() => readings.find((r) => r.pinId === startPinId)?.metres ?? left ?? LENT_AT);
  const reading = readings.find((r) => r.metres === metres);
  const isPinned = Boolean(reading && pinnedIds.has(reading.pinId));
  const said = `${metres.toLocaleString('en-GB')} on the paper ring, ${feetAt(metres).toLocaleString('en-GB')} on the brass one`;
  const turnTo = (next: number) => {
    if (next === metres) return;
    soundEngine.playBarometerTick();
    setMetres(next);
    onLeave(next);
  };
  const follow = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!(e.buttons & 1)) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    const pointed = metresAt((Math.atan2(x, -y) * 180) / Math.PI);
    // A finger covers more than one step, so the hand settles on a pencil mark that is close.
    const mark = readings.find((r) => Math.abs(r.metres - pointed) < STEP);
    turnTo(mark?.metres ?? Math.round(pointed / STEP) * STEP);
  };
  return (
    <>
      <div
        className="study__thing study__thing--dial"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          follow(e);
        }}
        onPointerMove={follow}
      >
        <Art svg={dialInHand(metres, readings.map((r) => r.metres))} />
      </div>
      <label className="study__turn">
        Turn the hand
        <input
          type="range"
          min={0}
          max={MAX_METRES}
          step={STEP}
          value={metres}
          aria-valuetext={`${said}${reading ? '. There is a pencil mark here' : ''}`}
          onChange={(e) => turnTo(+e.target.value)}
        />
      </label>
      <p className="study__says">{said}.</p>
      {!isReadOnly && (
        <div className="study__row">
          <button
            type="button"
            className="btn-slate"
            aria-disabled={!reading}
            onClick={() => reading && onTogglePin(reading.pinId)}
          >
            {!reading ? 'Turn it to a pencil mark to pin it' : isPinned ? 'Unpin this reading' : 'Pin this reading'}
          </button>
        </div>
      )}
    </>
  );
};

const Jar: React.FC = () => {
  const [light, setLight] = useState(46);
  return (
    <>
      <div
        className="study__thing study__thing--jar"
        role="img"
        aria-label={`The cloth lid is tied down with copper-wound wire. There is no writing on the label. It is in braille, and says: ${LABEL.join(' ')}.`}
      >
        <Art svg={jarInHand(light)} />
      </div>
      <label className="study__turn">
        Move the light
        <input
          type="range"
          min={0}
          max={360}
          value={light}
          aria-valuetext={`${light} degrees`}
          onChange={(e) => setLight(+e.target.value)}
        />
      </label>
    </>
  );
};

const Glove: React.FC = () => (
  <div
    className="study__thing study__thing--glove"
    role="img"
    aria-label="One fingertip has been darned in the same brown, with small, even stitches. The thumb has been darned in blue, and the stitches are too tight."
  >
    <Art svg={GLOVE} />
  </div>
);

const Card: React.FC = () => {
  const [step, setStep] = useState(0);
  return (
    <>
      <div
        className="study__thing study__thing--card"
        role="img"
        aria-label="Six footprints in pencil, on the back of a dinner menu. At the top: Waltz. Not a word to her. At the bottom: To be ready by 16 June. A brass number, 117, is pinned to the corner."
      >
        <Art svg={cardInHand(step)} />
      </div>
      <p className="study__says" role="status">
        {step ? `${step}. “${STEPS[step - 1].order}”` : 'There is an order in pencil for each foot.'}
      </p>
      <div className="study__row">
        <button
          type="button"
          className="btn-slate"
          onClick={() => {
            const next = (step % STEPS.length) + 1;
            soundEngine.playWaltzStep(next);
            setStep(next);
          }}
        >
          {step ? 'Take the next step' : 'Take the first step'}
        </button>
      </div>
    </>
  );
};

/** The arrow keys follow the ship from end to end. A finger or a mouse can go anywhere. */
const alongShip = (x: number) => {
  const next = Math.max(1, ABOARD.findIndex((spot) => spot.x >= x));
  const [a, b] = [ABOARD[next - 1], ABOARD[next]];
  return a.y + ((b.y - a.y) * (x - a.x)) / (b.x - a.x);
};

const Ship: React.FC = () => {
  const [glass, setGlass] = useState({ x: 72, y: alongShip(72) });
  const nearest = ABOARD.reduce((a, b) => (Math.abs(b.x - glass.x) < Math.abs(a.x - glass.x) ? b : a));
  const follow = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!(e.buttons & 1)) return;
    const box = e.currentTarget.getBoundingClientRect();
    const part = (at: number, size: number) => Math.max(0, Math.min(100, (at / size) * 100));
    setGlass({ x: part(e.clientX - box.left, box.width), y: part(e.clientY - box.top, box.height) });
  };
  return (
    <>
      <div
        className="study__thing study__thing--ship"
        style={{ '--x': `${glass.x}%`, '--y': `${glass.y}%` } as React.CSSProperties}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          follow(e);
        }}
        onPointerMove={follow}
      >
        <Art svg={SHIP_IN_HAND} />
        <Art className="study__lens" svg={SHIP_IN_HAND} />
        <i className="study__rim" />
      </div>
      <label className="study__turn">
        Move the magnifying glass
        <input
          type="range"
          min={ABOARD[0].x}
          max={ABOARD[ABOARD.length - 1].x}
          value={Math.round(glass.x)}
          aria-valuetext={nearest.sees}
          onChange={(e) => setGlass({ x: +e.target.value, y: alongShip(+e.target.value) })}
        />
      </label>
    </>
  );
};

/** The object in the hand. */
export const ObjectStudy: React.FC<
  {
    object: DeskObject;
    startPinId?: string | null;
    left: GameState['objectLeft'];
    onLeave: (left: number | null) => void;
    onClose: () => void;
  } & PinProps
> = ({ object, startPinId, left, onLeave, onClose, ...pins }) => {
  const hands: LeftProps = { left, onLeave };
  const ref = useCardDialog({
    open: () => soundEngine.playDeskObjectPickup(object.art),
    close: () => soundEngine.playDeskObjectPutDown(object.art),
  });
  return (
    <dialog
      ref={ref}
      className="study"
      aria-labelledby="study-title"
      onClose={onClose}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <header className="study__head">
        <h2 id="study-title">{ON_DESK[object.art].looks}</h2>
        <button type="button" className="btn-slate" onClick={() => ref.current?.close()}>
          Put it down
        </button>
      </header>
      {object.note && <p className="study__note">{object.note}</p>}
      {object.art === 'box' && <Box {...hands} />}
      {object.art === 'barometer' && <Barometer object={object} startPinId={startPinId} {...hands} {...pins} />}
      {object.art === 'jar' && <Jar />}
      {object.art === 'card' && <Card />}
      {object.art === 'ship' && <Ship />}
      {object.art === 'glove' && <Glove />}
    </dialog>
  );
};
