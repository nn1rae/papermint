import React, { useEffect, useRef, useState } from 'react';
import { soundEngine, type SouvenirSound } from '../engine/audio';
import { findFriends, FRIENDS, loadMet, saveMet } from '../engine/friends';
import { prefersReducedMotion } from '../engine/motion';
import { findSecret } from '../engine/secrets';
import {
  CALM_STEPS,
  isCalm,
  layOut,
  settle,
  STEP_MS,
  stepShelf,
  type Hit,
  type Thing,
} from '../engine/shelf';
import { emitMintBurst } from './ReactiveWorldLayer';

/** What a souvenir does when it is clicked. Each one turns about the middle of its bottom edge. */
const TRICKS = {
  hop: ['none', 'translateY(-22px) rotate(-8deg)', 'none', 'translateY(-7px) rotate(4deg)', 'none'],
  flip: ['none', 'translateY(-34px) rotate(180deg)', 'rotate(360deg)'],
  spin: ['none', 'scaleX(-1)', 'none', 'scaleX(-1)', 'none'],
  swing: ['none', 'rotate(-20deg)', 'rotate(15deg)', 'rotate(-9deg)', 'rotate(4deg)', 'none'],
  shake: ['none', 'rotate(-9deg)', 'rotate(9deg)', 'rotate(-9deg)', 'rotate(9deg)', 'rotate(-5deg)', 'none'],
  squash: ['none', 'scale(1.25, 0.6)', 'scale(0.85, 1.2)', 'scale(1.08, 0.94)', 'none'],
  turn: ['none', 'rotate(75deg)', 'rotate(75deg)', 'none'],
};

interface SouvenirInfo {
  name: string;
  trick: keyof typeof TRICKS;
  sound: SouvenirSound;
  line: string;
  art: React.ReactNode;
}

/** Something small from each client, drawn on a 24 by 24 grid that stands on its bottom edge. */
const SOUVENIRS: Record<string, SouvenirInfo> = {
  'varnwick-claimflow-2026': {
    name: 'A piggy bank from Wrenbrook',
    trick: 'shake',
    sound: 'coin',
    line: 'It rattles. By the sound of it, somebody has saved one coin.',
    art: <><ellipse cx="12" cy="14" rx="9" ry="6.5" fill="#ff9d8a" /><path d="M6 19h3v5H6zM15 19h3v5h-3z" fill="#e0705c" /><path d="M9 9h6v1.5H9z" fill="#121615" /><circle cx="18" cy="13" r="1" fill="#121615" /></>,
  },
  'keldmoor-weirpulse-2026': {
    name: 'A brass tap from Fenmere Water',
    trick: 'turn',
    sound: 'drip',
    line: 'You turn it. A single drip arrives from nowhere.',
    art: <><path d="M4 10h12a4 4 0 0 1 4 4v3h-4v-3H4zM9 5h2v5H9z" fill="#ffd600" /><path d="M5 3h10v3H5z" fill="#ff7a3d" /><path d="M18 19l2 3.5a2 2 0 1 1-4 0z" fill="#8fd6ff" /></>,
  },
  'merrowby-lanternpost-2026': {
    name: 'A lantern from Ellerwick Hospitals',
    trick: 'swing',
    sound: 'metal',
    line: 'It swings, and every shadow in the office leans over.',
    art: <><path d="M9 3h6v3H9zM6 6h12v2H6zM6 21h12v3H6z" fill="#97a19d" /><path d="M7 8h10v13H7z" fill="#fbf8f1" /><path d="M12 11l3 5a3 3 0 1 1-6 0z" fill="#ffd600" /></>,
  },
  'clatterfield-thrum-2026': {
    name: 'A wristband from Clatterfield',
    trick: 'spin',
    sound: 'soft',
    line: 'It has been through mud, rain and one very long drum solo.',
    art: <><ellipse cx="12" cy="16" rx="10" ry="7" fill="#ff7a3d" /><ellipse cx="12" cy="14" rx="7" ry="4" fill="#27302d" /><path d="M8 19h8v3H8z" fill="#fbf8f1" /></>,
  },
  'skarrow-nightfold-2026': {
    name: 'A clock from Skarrow, stopped',
    trick: 'shake',
    sound: 'tick',
    line: 'It ticks once, then thinks better of it.',
    art: <><path d="M4 24V10a8 8 0 0 1 16 0v14z" fill="#a8643a" /><circle cx="12" cy="11" r="5.5" fill="#fbf8f1" /><path d="M12 7v4l3 2" stroke="#121615" strokeWidth="1.5" fill="none" /></>,
  },
  'tansy-row-limebox-2027': {
    name: 'A small stuffed cat from Tansy Row',
    trick: 'squash',
    sound: 'squeak',
    line: 'It squeaks. Ledger, the office cat, pretends not to hear.',
    art: <><path d="M6 24c-1-8 1-11 6-11s7 3 6 11zM6 4l4 3h4l4-3v6a6 6 0 0 1-12 0z" fill="#ff9d4d" /><circle cx="9.5" cy="10" r="1" fill="#121615" /><circle cx="14.5" cy="10" r="1" fill="#121615" /></>,
  },
  'whimbrel-eiderdown-2027': {
    name: 'A carriage bell from the Whimbrel',
    trick: 'shake',
    sound: 'bell',
    line: 'Ding. Nobody comes. The service was better on the train.',
    art: <><path d="M3 21a9 9 0 0 1 18 0z" fill="#ffd600" /><path d="M2 21h20v3H2z" fill="#a8643a" /><circle cx="12" cy="10" r="2" fill="#fbf8f1" /></>,
  },
  'kilnavrach-gauger-2027': {
    name: 'A small cask from Kilnavrach',
    trick: 'swing',
    sound: 'wood',
    line: 'It sloshes. The label says it is for display only.',
    art: <><path d="M5 6h14c2 6 2 12 0 18H5C3 18 3 12 5 6z" fill="#a8643a" /><path d="M4 10h16v2H4zM4 18h16v2H4z" fill="#c5cfcb" /></>,
  },
  'weathervane-alight-2027': {
    name: 'A pigeon from the Homing Union, china',
    trick: 'hop',
    sound: 'metal',
    line: 'It hops. It is china, so please do not ask it to fly.',
    art: <><path d="M3 17c4 0 5-9 11-9 5 0 6 11-2 13H8z" fill="#c5cfcb" /><circle cx="15.5" cy="7" r="3.5" fill="#189370" /><path d="M19 7l3 1-3 1z" fill="#ffd600" /><path d="M10 21h1.5v3H10zM13 21h1.5v3H13z" fill="#ff7a3d" /></>,
  },
  'haverthwick-bellglass-2027': {
    name: 'A seedling from Haverthwick',
    trick: 'swing',
    sound: 'soft',
    line: 'It sways. It has grown since you started looking.',
    art: <><path d="M6 16h12l-2 8H8z" fill="#ff7a3d" /><path d="M11 8h2v8h-2z" fill="#189370" /><path d="M12 11C6 11 5 7 5 4c5 0 7 3 7 7zM12 9c0-4 2-6 7-6 0 4-2 6-7 6z" fill="#3cffd0" /></>,
  },
  'ropewalk-headword-2027': {
    name: 'A volume of the dictionary from the Ropewalk',
    trick: 'hop',
    sound: 'wood',
    line: 'It falls open at “fidget”, which seems pointed.',
    art: <><path d="M5 3h14v21H5z" fill="#6f3cff" /><path d="M5 3h3v21H5z" fill="#4a18c9" /><path d="M10 7h7v5h-7z" fill="#fbf8f1" /></>,
  },
  'long-patience-leadsman-2028': {
    name: 'A piece of cable from Ulsay',
    trick: 'shake',
    sound: 'spark',
    line: 'It hums. Somewhere, somebody’s email arrives.',
    art: <><path d="M2 14h20v8H2z" fill="#3f4542" /><path d="M4 14h3v8H4zM17 14h3v8h-3z" fill="#ffd600" /><path d="M10 10h4v4h-4z" fill="#ff7a3d" /></>,
  },
  'tidemark-tills-2027': {
    name: 'A stick of rock from Pennywhistle Pier',
    trick: 'turn',
    sound: 'tick',
    line: 'The letters go all the way through. They say NO REFUNDS.',
    art: <><path d="M9 3h6v21H9z" fill="#ff8fb3" /><path d="M9 7l6-3v3l-6 3zM9 14l6-3v3l-6 3zM9 21l6-3v3l-6 3z" fill="#fbf8f1" /></>,
  },
  'whiskerlight-suites-2027': {
    name: 'A cat’s dish from the Marmalade',
    trick: 'spin',
    sound: 'metal',
    line: 'It spins, and settles. Still empty.',
    art: <><path d="M2 16h20l-3 8H5z" fill="#5fb8ff" /><path d="M5 13h14v3H5z" fill="#a8643a" /><circle cx="12" cy="20" r="1.8" fill="#fbf8f1" /></>,
  },
  'sawdust-ledger-2027': {
    name: 'A juggling club from Bellwether’s',
    trick: 'flip',
    sound: 'whoosh',
    line: 'One full turn in the air. You decide not to try for two.',
    art: <><path d="M10 3h4l1 8c3 3 2 11-1 13h-4c-3-2-4-10-1-13z" fill="#fbf8f1" /><path d="M8.5 13h7v3h-7zM10 5h4v2h-4z" fill="#c1121f" /></>,
  },
  'hoppertide-feeders-2027': {
    name: 'A mango from Candlewick Hall',
    trick: 'squash',
    sound: 'soft',
    line: 'Nearly ripe. It has been nearly ripe for weeks.',
    art: <><path d="M12 9c8-2 10 5 7 10s-13 7-15 1 2-10 8-11z" fill="#ffb300" /><path d="M12 9c0-4 2-5 5-5 0 3-2 5-5 5z" fill="#24c99b" /></>,
  },
  'heftmoor-clearance-2027': {
    name: 'A wardrobe key from the Doublet Room',
    trick: 'turn',
    sound: 'metal',
    line: 'It turns in a lock that is not there. Something clicks.',
    art: <><circle cx="12" cy="8" r="5" fill="none" stroke="#ffd600" strokeWidth="3" /><path d="M10.5 13h3v11h-3zM13.5 18h4v2h-4zM13.5 21.5h4v2h-4z" fill="#ffd600" /></>,
  },
  'kevin-thrupling-it-2027': {
    name: 'A golf ball from Captain Mildew’s',
    trick: 'hop',
    sound: 'wood',
    line: 'It bounces. Captain Mildew would call that a practice stroke.',
    art: <><path d="M8 22h8v2H8z" fill="#ff7a3d" /><circle cx="12" cy="14.5" r="7.5" fill="#fbf8f1" /><path d="M9 11h1.5v1.5H9zM13 10h1.5v1.5H13zM11 14h1.5v1.5H11zM15 14h1.5v1.5H15z" fill="#c5cfcb" /></>,
  },
  'hollerby-bookings-2027': {
    name: 'A bauble from Sprockley Green',
    trick: 'swing',
    sound: 'bell',
    line: 'It chimes. There is always somebody who starts too early.',
    art: <><circle cx="12" cy="15" r="9" fill="#c1121f" /><path d="M10 3h4v4h-4z" fill="#ffd600" /><path d="M3 14h18v3H3z" fill="#fbf8f1" /></>,
  },
  'latchmoor-gates-2027': {
    name: 'A wooden llama from Hackbarrow',
    trick: 'hop',
    sound: 'wood',
    line: 'It hops, with the face of a llama that meant to do that.',
    art: <><path d="M4 14h12V4h5v5h-2v9H4z" fill="#d9b98a" /><path d="M5 18h2.5v6H5zM15 18h2.5v6H15z" fill="#a8643a" /><path d="M16 2h1.5v3H16z" fill="#a8643a" /></>,
  },
  'duskwarden-2027': {
    name: 'A wedge of cheese from Cold Ottery',
    trick: 'squash',
    sound: 'soft',
    line: 'It gives a little. So does your resolve about lunch.',
    art: <><path d="M2 16L20 8v8z" fill="#ffe46b" /><path d="M2 16h18v8H2z" fill="#ffd600" /><circle cx="8" cy="20" r="1.8" fill="#c99b00" /><circle cx="15" cy="19" r="1.3" fill="#c99b00" /></>,
  },
  'kindlewick-2027': {
    name: 'A badger in a hat from Brackenlow',
    trick: 'hop',
    sound: 'whoosh',
    line: 'He tips his hat. You are not sure whether to tip yours.',
    art: <><path d="M5 24c-1-8 1-16 7-16s8 8 7 16z" fill="#97a19d" /><path d="M9 9h6v12H9z" fill="#fbf8f1" /><path d="M9 12h2v7H9zM13 12h2v7h-2z" fill="#121615" /><path d="M5 6h14v3H5zM8 2h8v4H8z" fill="#c1121f" /></>,
  },
  'fettlemere-2027': {
    name: 'A six-inch church from Little Tibbering',
    trick: 'shake',
    sound: 'bell',
    line: 'A very small bell rings for a very small congregation.',
    art: <><path d="M4 24V8l3-6 3 6v16z" fill="#c5cfcb" /><path d="M10 14l6-4 6 4v10H10z" fill="#e5decb" /><path d="M14.5 18h3v6h-3zM6 11h2v3H6z" fill="#27302d" /></>,
  },
  'tetherby-2027': {
    name: 'A gnome from Fernditch, on loan',
    trick: 'spin',
    sound: 'squeak',
    line: 'He turns round slowly. He was facing the other way before you came in.',
    art: <><path d="M7 10L12 1l5 9z" fill="#c1121f" /><circle cx="12" cy="12" r="3.5" fill="#ffc9a8" /><path d="M6 24c0-7 2-9 6-9s6 2 6 9z" fill="#5fb8ff" /><path d="M8.5 13h7L12 20z" fill="#fbf8f1" /></>,
  },
};

export const souvenirName = (caseId: string): string | undefined => SOUVENIRS[caseId]?.name;

const SCALE = 2;
/** The narrowest that a finger can still hit. */
const MIN_SIZE = 24;
const CLICKS_FOR_NOOR = 5;
const HOP_SPEED = 4.6;
const NUDGE_SPEED = 3.5;

function playTrick(id: string, button: Element): void {
  const { trick, sound } = SOUVENIRS[id];
  soundEngine.playSouvenir(sound);
  if (prefersReducedMotion()) return;
  button
    .querySelector('svg')
    ?.animate(TRICKS[trick].map((transform) => ({ transform })), { duration: 620, easing: 'ease-in-out' });
}

type SouvenirProps = Omit<React.ComponentProps<'button'>, 'onClick'> & {
  id: string;
  onTrick: (line: string) => void;
  /** True for the click that ends a drag. */
  ignoreClick?: () => boolean;
};

const Souvenir: React.FC<SouvenirProps> = ({ id, onTrick, ignoreClick, ...rest }) => {
  const clicks = useRef(0);
  return (
    <button
      type="button"
      className="hidden-button souvenir"
      title={SOUVENIRS[id].name}
      onClick={(e) => {
        // A key press has no click count, and is never the end of a drag.
        if (e.detail > 0 && ignoreClick?.()) return;
        playTrick(id, e.currentTarget);
        onTrick(SOUVENIRS[id].line);
        clicks.current++;
        if (clicks.current === CLICKS_FOR_NOOR) findSecret('souvenir');
      }}
      {...rest}
    >
      <svg viewBox="0 0 24 24" width={24 * SCALE} height={24 * SCALE} aria-hidden="true">
        {SOUVENIRS[id].art}
      </svg>
      <span className="visually-hidden">{SOUVENIRS[id].name}</span>
    </button>
  );
};

/** The souvenir that a case has just brought in. */
export const NewSouvenir: React.FC<{ caseId: string }> = ({ caseId }) => {
  const [line, setLine] = useState('');
  if (!SOUVENIRS[caseId]) return null;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
      <Souvenir id={caseId} onTrick={setLine} />
      <span role="status">{line || SOUVENIRS[caseId].name}</span>
    </div>
  );
};

/** The shelf: souvenirs can be picked up, thrown and stacked, and some of them know each other. */
export const Souvenirs: React.FC<{ caseIds: readonly string[] }> = ({ caseIds }) => {
  const shelf = useRef<HTMLUListElement>(null);
  const things = useRef(new Map<string, Thing>());
  const wake = useRef(() => {});
  const grip = useRef({ x: 0, y: 0, dx: 0, dy: 0, moved: false });
  /** What the player has moved since everything last lay still. Only these can meet a friend. */
  const touched = useRef(new Set<string>());
  const [met, setMet] = useState(loadMet);
  const [line, setLine] = useState('');

  const owned = caseIds.filter(souvenirName);
  const ownedKey = owned.join();

  useEffect(() => {
    const list = shelf.current!;
    const items = new Map([...list.children].map((li) => [(li as HTMLElement).dataset.souvenir!, li as HTMLElement]));
    const all = [...items].map(([id, li]): Thing => {
      // Crop each drawing to what is drawn, so that things touch where they seem to touch.
      const svg = li.querySelector('svg')!;
      const box = svg.getBBox();
      const w = Math.max(box.width * SCALE, MIN_SIZE);
      const h = Math.max(box.height * SCALE, MIN_SIZE);
      svg.setAttribute('viewBox', `${box.x} ${box.y} ${box.width} ${box.height}`);
      svg.setAttribute('width', String(w));
      svg.setAttribute('height', String(h));
      return { id, x: 0, y: 0, w, h, vx: 0, vy: 0, held: null };
    });
    things.current = new Map(all.map((t) => [t.id, t]));

    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let calm = 0;
    let lastKnock = 0;

    const draw = () => {
      const still = prefersReducedMotion();
      for (const t of all) {
        const lean = still || Math.abs(t.vx) < 0.3 ? 0 : t.vx * 2.5;
        items.get(t.id)!.style.transform = `translate(${t.x}px, ${t.y}px) rotate(${lean}deg)`;
      }
    };

    const react = (hits: Hit[]) => {
      for (const { a, b, speed } of hits) {
        if (speed > 1.5 && performance.now() - lastKnock > 70) {
          lastKnock = performance.now();
          soundEngine.playKnock(speed / 11);
        }
        const friends = b && findFriends(a.id, b.id);
        if (!friends || !(touched.current.has(a.id) || touched.current.has(b.id))) continue;
        touched.current.delete(a.id);
        touched.current.delete(b.id);
        playTrick(a.id, items.get(a.id)!);
        playTrick(b.id, items.get(b.id)!);
        setLine(friends.text);
        const known = loadMet();
        if (known.includes(friends.id)) continue;
        saveMet([...known, friends.id]);
        setMet(loadMet());
        soundEngine.playSoundEnabledChime();
        const at = list.getBoundingClientRect();
        emitMintBurst(at.left + (a.x + a.w / 2 + b.x + b.w / 2) / 2, at.top + Math.min(a.y, b.y), 'spark');
      }
    };

    const tick = (now: number) => {
      frame = 0;
      // After a pause, go on from here instead of catching up.
      last = Math.max(last, now - 50);
      while (now - last >= STEP_MS && calm < CALM_STEPS) {
        last += STEP_MS;
        react(stepShelf(all, width, height));
        calm = isCalm(all) ? calm + 1 : 0;
      }
      if (calm < CALM_STEPS) frame = requestAnimationFrame(tick);
      else touched.current.clear();
      draw();
    };

    wake.current = () => {
      calm = 0;
      if (prefersReducedMotion() && all.every((t) => !t.held)) {
        react(settle(all, width, height));
        calm = CALM_STEPS;
        touched.current.clear();
        draw();
      } else if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const arrange = () => {
      if (list.clientWidth === width) return;
      width = list.clientWidth;
      const rows = Math.ceil(all.reduce((sum, t) => sum + t.w + 8, 0) / width);
      height = Math.max(190, (rows + 2) * 24 * SCALE);
      list.style.height = `${height}px`;
      layOut(all, width, height);
      settle(all, width, height);
      draw();
    };
    arrange();
    const observer = new ResizeObserver(arrange);
    observer.observe(list);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ownedKey]);

  const drop = (id: string) => {
    const thing = things.current.get(id);
    if (!thing?.held) return;
    thing.held = null;
    wake.current();
  };

  const nudge = (e: React.KeyboardEvent, id: string) => {
    const thing = things.current.get(id);
    if (!thing || !['ArrowLeft', 'ArrowRight', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    touched.current.add(id);
    if (e.key === 'ArrowLeft') thing.vx = -NUDGE_SPEED;
    else if (e.key === 'ArrowRight') thing.vx = NUDGE_SPEED;
    else if (Math.abs(thing.vy) < 1) thing.vy = -HOP_SPEED;
    wake.current();
  };

  const canMeet = FRIENDS.some((f) => !met.includes(f.id) && f.pair.every((id) => owned.includes(id)));

  return (
    <div className="souvenir-shelf">
      <ul ref={shelf} aria-label="Souvenirs from your clients">
        {owned.map((id) => (
          <li key={id} data-souvenir={id}>
            <Souvenir
              id={id}
              onTrick={setLine}
              ignoreClick={() => grip.current.moved}
              aria-describedby="souvenir-help"
              onKeyDown={(e) => nudge(e, id)}
              onPointerDown={(e) => {
                const thing = things.current.get(id);
                if (e.button !== 0 || !thing) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                grip.current = {
                  x: e.clientX,
                  y: e.clientY,
                  dx: thing.x - e.clientX,
                  dy: thing.y - e.clientY,
                  moved: false,
                };
              }}
              onPointerMove={(e) => {
                const thing = things.current.get(id);
                if (!thing || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
                const { x, y, dx, dy, moved } = grip.current;
                if (!moved) {
                  if (Math.hypot(e.clientX - x, e.clientY - y) < 5) return;
                  grip.current.moved = true;
                  soundEngine.playCardPickup();
                }
                touched.current.add(id);
                thing.held = { x: e.clientX + dx, y: e.clientY + dy };
                wake.current();
              }}
              onLostPointerCapture={() => drop(id)}
            />
          </li>
        ))}
      </ul>
      <p role="status">
        {line ||
          (canMeet
            ? 'Two of your souvenirs would like to meet.'
            : 'More cases bring more souvenirs, and some of them know each other.')}
      </p>
      <p id="souvenir-help" className="souvenir-shelf__help">
        Click one to play with it. Drag it, throw it, or move it with the arrow keys.{' '}
        <strong>
          FRIENDS FOUND: {met.length} OF {FRIENDS.length}
        </strong>
      </p>
    </div>
  );
};
