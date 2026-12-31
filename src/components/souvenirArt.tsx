import React from 'react';
import type { SouvenirSound } from '../engine/audio';

interface SouvenirInfo {
  name: string;
  sound: SouvenirSound;
  /** What happens when it is opened. */
  line: string;
  /** What it says after a wrong introduction: the company it would like, never a name. Only Friday’s tin has no friend. */
  wants?: string;
  /** Its size on the shelf, in pixels. What an open souvenir shows may stick out above this. */
  size: readonly [width: number, height: number];
  art: React.ReactNode;
}

type PartProps = { open?: string; shut?: string; at?: string; children: React.ReactNode };

/** A part that moves between two transforms when the souvenir is opened, turning about `at`. */
const Part: React.FC<PartProps> = ({ open = 'none', shut = 'none', at = '0 0', children }) => (
  <g
    className="souvenir__part"
    style={{ '--open': open, '--shut': shut, transformOrigin: at } as React.CSSProperties}
  >
    {children}
  </g>
);

/** Only there while the souvenir is open. */
const Shown: React.FC<{ children: React.ReactNode }> = ({ children }) => <g className="souvenir__shown">{children}</g>;
/** Only there while it is shut. */
const Gone: React.FC<{ children: React.ReactNode }> = ({ children }) => <g className="souvenir__gone">{children}</g>;

type LetteringProps = { x: number; y: number; size: number; fill?: string; children: string };
const Lettering: React.FC<LetteringProps> = ({ x, y, size, fill = '#121615', children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" fontWeight="700" fontFamily="var(--font-mono)">
    {children}
  </text>
);

/** The body of a nesting doll, standing on y = 0 in the middle of x = 0. */
const Doll: React.FC<{ coat: string; shade: string; hair: string; children?: React.ReactNode }> = ({ coat, shade, hair, children }) => (
  <>
    <path d="M-11 0c-4-10-2-19 3-23h16c5 4 7 13 3 23z" fill={coat} />
    <path d="M5-23h3c5 4 7 13 3 23H5c4-8 4-16 0-23z" fill={shade} />
    <circle cy="-30" r="10.5" fill={hair} />
    <circle cy="-28" r="7.5" fill="#ffd9bd" />
    <path d="M-3.5-29.5v2M3.5-29.5v2" stroke="#121615" strokeWidth="1.8" strokeLinecap="round" />
    {children}
  </>
);

/**
 * One thing from each case that could not have come from any other. Shut, it is a keepsake.
 * Open, it shows how the case turned out. The light comes from the top left, and every material
 * has a light, a middle and a dark tone.
 */
export const SOUVENIRS: Record<string, SouvenirInfo> = {
  'varnwick-claimflow-2026': {
    name: 'A reading glass from Wrenbrook',
    sound: 'metal',
    line: 'You hold it over the doctor’s handwriting, and it says “pay her”. It only needed somebody to look.',
    wants: 'The reading glass has nothing to read. It would like something in pen, the worse the better.',
    size: [66, 86],
    art: (
      <>
        <path d="M5 10l42-6 9 62-42 6z" fill="#cfc6b0" />
        <path d="M3 8l42-6 9 62-42 6z" fill="#fbf8f1" />
        <path d="M9 15l16-2M10 58l28-4M11 64l20-3" stroke="#97a19d" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M34 56h6v20h-6z" fill="#c98a1b" />
        <path d="M34 56h2.5v20H34z" fill="#ffe08a" />
        <path d="M17 76h40l5 10H12z" fill="#8a4a26" />
        <path d="M17 76h40l1.5 3H15.5z" fill="#c47a48" />
        <circle cx="37" cy="36" r="24" fill="#c98a1b" />
        <circle cx="36" cy="35" r="23" fill="#ffc93c" />
        <circle cx="37" cy="36" r="19" fill="#dff6ff" />
        <Gone>
          <path d="M22 32c3-8 5 6 8-1s4 8 7 0 4 6 7-1 4 5 7 0M24 44c4-7 4 5 8-1s5 5 8-1 5 4 9-1" stroke="#3b4bb0" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </Gone>
        <Shown>
          <Lettering x={37} y={35} size={13} fill="#2a35a0">PAY</Lettering>
          <Lettering x={37} y={48} size={13} fill="#2a35a0">HER</Lettering>
        </Shown>
        <path d="M22 28a17 17 0 0 1 9-8" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  'keldmoor-weirpulse-2026': {
    name: 'Field box 143, a spare from Fenmere Water',
    sound: 'metal',
    line: 'The door sticks, then gives. Yorkshire on the outside, Brno on the inside, and one key for every box on the fen.',
    wants: 'The field box still has its lock. It has always wondered who went off with the other key.',
    size: [64, 80],
    art: (
      <>
        <path d="M12 72h8v8h-8zM44 72h8v8h-8z" fill="#5d6a66" />
        <path d="M2 8h60v66H2z" fill="#7d8b86" />
        <path d="M0 4l6-4h52l6 4v6H0z" fill="#c5cfcb" />
        <path d="M7 14h50v54H7z" fill="#1d2523" />
        <path d="M12 19h26v28H12z" fill="#189370" />
        <path d="M12 19h26v3H12z" fill="#3cffd0" />
        <Lettering x={25} y={37} size={9} fill="#fbf8f1">BRNO</Lettering>
        <path d="M15 52h20M15 57h20M15 62h20" stroke="#ff7a3d" strokeWidth="2.5" />
        <path d="M47 20v6" stroke="#c5cfcb" strokeWidth="2" />
        <circle cx="47" cy="31" r="5" fill="none" stroke="#ffc93c" strokeWidth="3.5" />
        <path d="M45.3 36h3.5v20h-3.5zM48 47h5v3h-5zM48 52h4v3h-4z" fill="#ffc93c" />
        <Part open="scaleX(-0.16)" at="7px 40px">
          <path d="M7 14h50v54H7z" fill="#a9b6b1" />
          <path d="M7 14h50v3H10v51H7z" fill="#dfe7e3" />
          <path d="M54 17h3v51H10v-3h44z" fill="#7d8b86" />
          <circle cx="32" cy="33" r="13" fill="#2f55c4" />
          {[0, 72, 144, 216, 288].map((turn) => (
            <circle key={turn} cx="32" cy="27" r="5" fill="#fbf8f1" transform={`rotate(${turn} 32 33)`} />
          ))}
          <circle cx="32" cy="33" r="3" fill="#ffc93c" />
          <Lettering x={32} y={60} size={13}>143</Lettering>
          <path d="M49 38h4v10h-4z" fill="#27302d" />
        </Part>
      </>
    ),
  },
  'merrowby-lanternpost-2026': {
    name: 'A sealed letter from Ellerwick Hospitals',
    sound: 'soft',
    line: 'It does not open on a timer. Inside, in pen, it says: “I wanted to tell you this myself.”',
    wants: 'The letter was written by hand, and not in a hurry. It would like somebody to offer to help with the long words, so that it can say no.',
    size: [80, 62],
    art: (
      <>
        <path d="M4 14h72v36H4z" fill="#b9ab8c" />
        <Shown><path d="M4 15L40-10l36 25z" fill="#cbbd9b" /><path d="M10 14L40-7l30 21z" fill="#e0d4b8" /></Shown>
        <Part open="translateY(-30px)">
          <path d="M11 15h58v36H11z" fill="#fff" /><path d="M65 15h4v36h-4z" fill="#dcd5c4" />
          <path d="M18 22c5-5 5 4 10 0s6 3 11 0 6 3 10 0M18 30c6-4 6 3 11 0s7 3 13 0 9 3 16 0M18 38c5-4 7 3 12 0" stroke="#2f55c4" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </Part>
        <path d="M4 14l36 25 36-25v40H4z" fill="#f3ead6" />
        <path d="M4 54l30-24 6 4 6-4 30 24z" fill="#e0d4b8" />
        <Gone>
          <path d="M4 14h72L40 43z" fill="#cbbd9b" /><path d="M4 14h72L40 40z" fill="#fffaf0" />
          <circle cx="40" cy="34" r="10" fill="#a80f1b" /><circle cx="39" cy="33" r="9" fill="#e02936" />
          <path d="M36 28h6v2h-6zM35 31h8v6h-8zM34 38h10v1.5H34z" fill="#ffc93c" />
        </Gone>
        <path d="M0 54h80v8H0z" fill="#8a4a26" /><path d="M0 54h80v2.5H0z" fill="#c47a48" />
      </>
    ),
  },
  'clatterfield-thrum-2026': {
    name: 'Gerald, the big goat from Clatterfield',
    sound: 'soft',
    line: 'The light goes green. Gerald has eaten your ticket, and he still has better access than you do.',
    wants: 'Gerald has never met anybody with the same name. He says that he would know what to call them.',
    size: [74, 86],
    art: (
      <>
        <path d="M4 60h66v26H4z" fill="#d9a521" />
        <path d="M4 60h66v6H4z" fill="#ffd95a" />
        <path d="M10 71h9M27 74h11M44 70h8M14 80h12M36 82h9M58 78h8" stroke="#a87710" strokeWidth="2" />
        <path d="M19 60h4v26h-4zM51 60h4v26h-4z" fill="#e0533a" />
        <path d="M20 62c-2-16 5-26 17-26s19 10 17 26z" fill="#f4efe3" />
        <path d="M44 38c8 4 11 13 10 24H43c3-8 3-16 1-24z" fill="#cfc6b0" />
        <path d="M27 14C20 12 15 7 16 0c3 5 8 7 15 8zM47 14c7-2 12-7 11-14-3 5-8 7-15 8z" fill="#a08a68" />
        <path d="M27 17C18 13 9 16 5 23c8 3 16 3 23-1zM47 17c9-4 18-1 22 6-8 3-16 3-23-1z" fill="#cfc6b0" />
        <path d="M24 14c4-8 22-8 26 0l-4 21c-1 6-17 6-18 0z" fill="#fffaf0" />
        <path d="M44 9c3 1 5 3 6 5l-4 21c-1 4-4 5-7 5 4-9 6-20 5-31z" fill="#e0d8c5" />
        <path d="M30 6c3 5 11 5 14 0-3-5-11-5-14 0z" fill="#a08a68" />
        <circle cx="29.5" cy="18" r="5" fill="#ffc93c" /><circle cx="44.5" cy="18" r="5" fill="#ffc93c" />
        <path d="M26.5 18h6v2h-6zM41.5 18h6v2h-6z" fill="#121615" />
        <path d="M24 11h11v3.5H24zM39 11h11v3.5H39z" fill="#cfc6b0" />
        <path d="M29 28h16v6c0 6-16 6-16 0z" fill="#ffc2b3" />
        <path d="M32.5 30v2M41.5 30v2" stroke="#8d4a3a" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M32 39h10l-5 11z" fill="#c9b48e" />
        <Shown>
          <path d="M39 33l20 4-2 9-20-6z" fill="#ff8fb3" />
          <path d="M53 38l1 1M50 37l-1 5" stroke="#a02b58" strokeWidth="2" />
        </Shown>
        <path d="M32 36c3 2 7 2 10 0" stroke="#8d4a3a" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M20 47c10 6 24 6 34 0v7c-10 6-24 6-34 0z" fill="#24c99b" />
        <path d="M20 47c10 6 24 6 34 0v2.5c-10 6-24 6-34 0z" fill="#8dffe5" />
        <path d="M29 50h16v13H29z" fill="#121615" />
        <Lettering x={37} y={61} size={12} fill="#3cffd0">7</Lettering>
        <circle cx="64" cy="55" r="5.5" fill="#27302d" />
        <Gone><circle cx="64" cy="55" r="3.5" fill="#ff4d4d" /></Gone>
        <Shown><circle cx="64" cy="55" r="3.5" fill="#3cffd0" /></Shown>
      </>
    ),
  },
  'skarrow-nightfold-2026': {
    name: 'A copper diving helmet from Skarrow',
    sound: 'metal',
    line: 'The helmet is gone. The label is still there, so the count is still 312 of 312.',
    wants: 'The helmet has been counted for years by people who only read the label. It would like somebody who walks up and looks.',
    size: [74, 84],
    art: (
      <>
        <Shown>
          <path d="M17 62c-2-26 4-50 20-50s22 24 20 50" fill="none" stroke="#5d6a66" strokeWidth="2" strokeDasharray="4 5" />
        </Shown>
        <Gone>
          <path d="M31 2h12v8H31z" fill="#8a4a26" />
          <path d="M31 2h5v8h-5z" fill="#ffc93c" />
          <circle cx="37" cy="30" r="24" fill="#c4662f" />
          <path d="M37 6a24 24 0 0 0-22 34C13 22 22 10 37 6z" fill="#ffb37a" />
          <path d="M49 9a24 24 0 0 1-4 44c10-11 12-30 4-44z" fill="#8f4119" />
          <path d="M8 24h7v14H8z" fill="#ffc93c" />
          <path d="M59 24h7v14h-7z" fill="#a8740f" />
          <path d="M10 62c2-9 8-13 14-13h26c6 0 12 4 14 13z" fill="#e8894c" />
          <path d="M50 49c6 0 12 4 14 13H50z" fill="#a34d20" />
          {[18, 27, 37, 47, 56].map((x) => <circle key={x} cx={x} cy="57" r="2" fill="#ffe08a" />)}
          <circle cx="37" cy="30" r="15" fill="#a8740f" />
          <circle cx="36" cy="29" r="14" fill="#ffc93c" />
          <circle cx="37" cy="30" r="10.5" fill="#12343f" />
          <path d="M29 28a9 9 0 0 1 6-6" stroke="#8fd6ff" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M37 19v22M27 30h20" stroke="#ffc93c" strokeWidth="2.5" />
        </Gone>
        <path d="M2 62h70v22H2z" fill="#8a4a26" />
        <path d="M2 62h70v4H2z" fill="#c47a48" />
        <path d="M12 69h50v12H12z" fill="#fbf8f1" />
        <Lettering x={37} y={78.5} size={9.5}>312/312</Lettering>
      </>
    ),
  },
  'tansy-row-limebox-2027': {
    name: 'The Alderman in his window, from Tansy Row',
    sound: 'squeak',
    line: 'The light catches the glass, and there is the next question, the right way round. The cat has subtitles.',
    wants: 'The Alderman has not eaten for ninety-one years. He would not mind watching somebody who does.',
    size: [82, 88],
    art: (
      <>
        <path d="M3 16h76v72H3z" fill="#5a2d82" />
        <path d="M3 16h4v72H3z" fill="#8c5bb8" />
        <path d="M11 24h60v52H11z" fill="#1c3340" />
        <path d="M41 24h30v52H41z" fill="#234453" />
        <path d="M24 76c-4-15 1-25 15-25s19 10 15 25z" fill="#e8873a" />
        <path d="M46 53c8 4 11 12 8 23h-9c4-8 4-16 1-23z" fill="#b65c1c" />
        <path d="M23 66c2-3 5-3 6 0s-1 6-4 6z" fill="#f3c9a2" />
        <path d="M24 32l9 5h12l9-5v13c0 9-6 14-15 14s-15-5-15-14z" fill="#ff9d4d" />
        <path d="M54 32v13c0 9-6 14-13 14 6-6 7-14 5-22z" fill="#d1742c" />
        <path d="M36 37v6M39 37v7M42 37v6M28 47h-6M28 50l-5 2M50 47h6M50 50l5 2" stroke="#8f4119" strokeWidth="1.8" />
        <path d="M29 44c1-3 6-3 7 0M42 44c1-3 6-3 7 0" stroke="#121615" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M37 48h4l-2 3z" fill="#7a2f2f" />
        <path d="M34 53c2 2 4 1 5-1 1 2 3 3 5 1" stroke="#121615" strokeWidth="1.5" fill="none" />
        <path d="M31 59h16v4H31z" fill="#c1121f" />
        <circle cx="39" cy="64" r="3.5" fill="#ffc93c" />
        <path d="M53 76c10-1 11-10 5-13" stroke="#e8873a" strokeWidth="5" fill="none" strokeLinecap="round" />
        <Shown>
          <path d="M11 24h60v52H11z" fill="#3cffd0" opacity="0.25" />
          <path d="M14 28h54v13H14z" fill="#0c1a18" />
          <Lettering x={41} y={38} size={9} fill="#3cffd0">HOW MANY</Lettering>
          <path d="M14 62h54v12H14z" fill="#0c1a18" />
          <Lettering x={41} y={71.5} size={9} fill="#3cffd0">EYES?</Lettering>
        </Shown>
        <path d="M14 48l18-24h6L14 56z" fill="#fff" opacity="0.2" />
        <path d="M0 14L6 2h70l6 12v6H0z" fill="#fbf8f1" />
        <path d="M0 14L6 2h9l-3 12v6H0zM25 14l2-12h9v18H25zM47 2h9l2 12v6H47zM68 2h8l6 12v6H70v-6z" fill="#e02936" />
        <path d="M7 76h68v6H7z" fill="#8c5bb8" />
      </>
    ),
  },
  'whimbrel-eiderdown-2027': {
    name: 'A door plate from the Whimbrel',
    sound: 'bell',
    line: 'Behind the B is the bird that it stands for. No passenger should have to know a bird, so now you do.',
    wants: 'The door plate has spent its life on a night train, looking at a corridor. It would like a view.',
    size: [68, 82],
    art: (
      <>
        <path d="M2 0h64v82H2z" fill="#7c3f22" />
        <path d="M2 0h64v4H6v78H2z" fill="#b96f45" />
        <path d="M62 4h4v78H6v-4h56z" fill="#52260f" />
        <path d="M10 10h48v52H10z" fill="#bfe6dc" />
        <path d="M10 48h48v14H10z" fill="#2f8fb0" />
        <path d="M16 46c-1-8 8-11 16-9 4 1 7-1 6-6-1-7 3-11 8-11 6 0 8 4 8 8l5 4-7 2c-1 6 1 9 0 13-2 8-12 9-20 8s-15-3-16-9z" fill="#fbf8f1" />
        <path d="M16 46c6 4 24 6 36 1-2 8-12 9-20 8s-15-3-16-9zM39 24c2-4 10-5 14 0-4 1-9 1-14 0z" fill="#27302d" />
        <path d="M53 27l6 5-7 2z" fill="#ffa62b" />
        <circle cx="48" cy="28" r="1.7" fill="#121615" />
        <path d="M12 58c5-3 8 2 13 0s8 2 13 0 8 2 13 0" stroke="#bfe6dc" strokeWidth="2" fill="none" />
        <Part open="rotate(118deg)" at="54px 14px">
          <path d="M8 8h52v56H8z" fill="#143a86" />
          <path d="M8 8h52v4H12v52H8z" fill="#5c8df0" />
          <path d="M12 12h44v48H12z" fill="#2458c7" />
          <path d="M22 18h16c12 0 13 14 4 17 11 3 9 19-4 19H22zM30 25v7h6c5 0 5-7 0-7zM30 39v8h7c5 0 5-8 0-8z" fill="#fff" fillRule="evenodd" />
          <path d="M12 60v-9l3 2 1 4 4 1 1 2z" fill="#0c1a38" />
          <circle cx="54" cy="14" r="3" fill="#ffc93c" />
        </Part>
        <circle cx="34" cy="72" r="5.5" fill="#a8740f" />
        <circle cx="33.5" cy="71.5" r="4.5" fill="#ffd95a" />
        <path d="M32 71h.1M35 71h.1M32 74h.1M35 74h.1" stroke="#7a520a" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  },
  'kilnavrach-gauger-2027': {
    name: 'The end of cask 26 from Kilnavrach',
    sound: 'wood',
    line: 'You wipe off the dust. “46”, in Senga’s chalk. The cask was lighter all along, and nobody had stolen a drop.',
    wants: 'The cask has been asked to a tasting. It would sooner not turn up without something to eat.',
    size: [80, 82],
    art: (
      <>
        <path d="M14 70h52l5 12H9z" fill="#4d5a56" />
        <path d="M14 70h52l1 3H13z" fill="#97a19d" />
        <circle cx="40" cy="38" r="38" fill="#5d6a66" />
        <circle cx="39" cy="37" r="36.5" fill="#97a19d" />
        <circle cx="40" cy="38" r="33" fill="#a86537" />
        <path d="M18 14a33 33 0 0 0 0 48zM31 6v64a33 33 0 0 1-12-7V13a33 33 0 0 1 12-7z" fill="#cd8a55" />
        <path d="M61 13a33 33 0 0 1 0 50zM50 7a33 33 0 0 1 10 5v52a33 33 0 0 1-10 5z" fill="#8a4a26" />
        <Lettering x={40} y={29} size={18} fill="#2e1508">26</Lettering>
        <path d="M22 33h36" stroke="#2e1508" strokeWidth="2" />
        <Gone>
          <path d="M20 44c8-6 14 2 22-3s13 0 18 2c-3 12-10 17-20 18-10 0-17-6-20-17z" fill="#d8c7ae" opacity="0.45" />
        </Gone>
        <Shown>
          <path d="M31 38l-8 13h13M32 45v14M54 39c-7 0-11 7-11 13 0 9 13 8 13 1 0-7-11-7-13 0" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Shown>
      </>
    ),
  },
  'weathervane-alight-2027': {
    name: 'Peggy’s thimble from the Homing Union',
    sound: 'tick',
    line: 'Under it is one rubber ring and a slip that says 10:12:46. That is where you put the thimble. She won.',
    wants: 'The thimble has had nothing to mend since it won. It would like somebody with a great many clothes.',
    size: [66, 76],
    art: (
      <>
        <path d="M4 62h58v14H4z" fill="#5a2d82" />
        <path d="M4 62h58v4H4z" fill="#8c5bb8" />
        <path d="M10 40h46v22H10z" fill="#fbf8f1" />
        <path d="M10 40h46v3H10z" fill="#dcd5c4" />
        <Lettering x={33} y={50.5} size={8.5}>10:12:46</Lettering>
        <ellipse cx="33" cy="57" rx="12" ry="3.5" fill="none" stroke="#e02936" strokeWidth="4" />
        <Part open="translate(4px, -40px) rotate(16deg)" at="33px 40px">
          <path d="M7 62c1-22 3-42 8-50 6-12 30-12 36 0 5 8 7 28 8 50z" fill="#a9b6b1" />
          <path d="M7 62c1-22 3-42 8-50 3-6 8-8 13-9-8 14-10 37-10 59z" fill="#f2f7f5" />
          <path d="M45 6c4 2 5 4 6 6 5 8 7 28 8 50H47c1-22 1-42-2-56z" fill="#74827d" />
          {[14, 22, 30].map((y, row) =>
            [22, 30, 38, 46].map((x) => <circle key={`${x}-${y}`} cx={x - 1 + (row % 2) * 3} cy={y} r="2" fill="#5d6a66" />)
          )}
          <path d="M9 40h48l1 8H8z" fill="#ffc93c" />
          <path d="M9 40h12l-1 8H8z" fill="#fff0b8" />
          <path d="M5 56h56v7H5z" fill="#c5cfcb" />
          <path d="M5 56h16v7H5z" fill="#fff" />
        </Part>
      </>
    ),
  },
  'haverthwick-bellglass-2027': {
    name: 'A very small giant flower from Haverthwick',
    sound: 'wood',
    line: 'Out come the three blocks, and she is 21 centimetres shorter. She would rather not discuss it.',
    wants: 'The flower is used to being stared at. She would like somebody who can hold a pose for longer than she can.',
    size: [60, 98],
    art: (
      <>
        <Part open="translateY(21px)">
          <path d="M26 6c1-8 9-8 10 0l3 38H23z" fill="#ffd95a" />
          <path d="M33 1c2 1 3 3 3 5l3 38h-6c2-14 2-29 0-43z" fill="#c99b00" />
          <path d="M7 21c7 1 11 4 14 9 3-3 6-4 10-4 4 0 7 1 10 4 3-5 7-8 13-9-1 17-8 30-23 32C15 51 8 38 7 21z" fill="#7a1f4f" />
          <path d="M54 21c-1 17-8 30-23 32 8-6 12-15 10-23 3-5 7-8 13-9z" fill="#4f0f31" />
          <path d="M7 21c7 1 11 4 14 9l-3 3c-3-4-6-6-10-7zM54 21c-6 1-10 4-13 9l3 3c3-4 6-6 9-7z" fill="#5fc27c" />
          <Shown>
            <path d="M20 37l7 2M42 37l-7 2" stroke="#ffd95a" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M27 46c2-2 6-2 8 0" stroke="#ffd95a" strokeWidth="2" fill="none" strokeLinecap="round" />
          </Shown>
          <path d="M25 50h11v7H25z" fill="#5fc27c" />
          <path d="M12 55h38v6H12z" fill="#ff9d6b" />
          <path d="M15 61h32l-3 16H18z" fill="#d95f30" />
          <path d="M39 61h8l-3 16h-7z" fill="#a34019" />
        </Part>
        <Part open="translate(-16px, 14px) rotate(-8deg)" at="30px 80px"><Gone><path d="M8 77h44v7H8z" fill="#c5cfcb" /><path d="M8 77h44v2H8z" fill="#fff" /></Gone></Part>
        <Part open="translate(18px, 7px) rotate(9deg)" at="30px 87px"><Gone><path d="M6 84h48v7H6z" fill="#a9b6b1" /><path d="M6 84h48v2H6z" fill="#dfe7e3" /></Gone></Part>
        <Part open="translateX(-20px)"><Gone><path d="M4 91h52v7H4z" fill="#97a19d" /><path d="M4 91h52v2H4z" fill="#c5cfcb" /></Gone></Part>
      </>
    ),
  },
  'ropewalk-headword-2027': {
    name: 'A word slip with a ribbon from the Ropewalk',
    sound: 'soft',
    line: 'You turn it over. It was cut from the lid of a chocolate box, and there is a kitten. The photograph never showed him.',
    wants: 'The slip has something on its back, and nobody has said so. It would like to be lent to somebody who looks behind things.',
    size: [80, 72],
    art: (
      <>
        <Part open="scaleX(0)" at="40px 34px">
          <path d="M4 6h72v56H4z" fill="#f6ecd2" />
          <path d="M4 6h72v3H7v53H4z" fill="#fffaf0" />
          <path d="M73 9h3v53H7v-3h66z" fill="#d3c4a0" />
          <Lettering x={34} y={24} size={11} fill="#7a1f4f">RIBBON</Lettering>
          <path d="M13 33c6-4 6 3 11 0s7 3 13 0 9 3 15 0 8 2 14 0M13 42c5-4 7 3 12 0s8 3 13 0 9 3 14 0M13 51c6-4 7 3 12 0s6 2 10 0" stroke="#3b4bb0" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </Part>
        <Part shut="scaleX(0)" at="40px 34px">
          <path d="M4 6h72v56H4z" fill="#ff8fb3" />
          <path d="M4 6h72v3H7v53H4z" fill="#ffd0e0" />
          <path d="M73 9h3v53H7v-3h66z" fill="#c9557f" />
          <path d="M22 59c-1-10 5-15 18-15s19 5 18 15z" fill="#c5cfcb" />
          <path d="M22 16l10 6h16l10-6v16c0 10-7 16-18 16s-18-6-18-16z" fill="#e6ecea" />
          <path d="M58 16v16c0 10-7 16-16 16 8-7 9-17 6-26z" fill="#a9b6b1" />
          <circle cx="32" cy="32" r="4" fill="#121615" /><circle cx="48" cy="32" r="4" fill="#121615" />
          <circle cx="30.8" cy="30.5" r="1.4" fill="#fff" /><circle cx="46.8" cy="30.5" r="1.4" fill="#fff" />
          <path d="M37.5 37h5L40 40z" fill="#e0533a" />
          <path d="M33 47h14v4H33z" fill="#2458c7" />
        </Part>
        <circle cx="66" cy="16" r="4" fill="#121615" />
        <path d="M66 16c-8-14-18-12-17-6 1 5 10 7 17 6 8-14 16-12 14-5-1 5-8 6-14 5z" fill="#2f7bff" />
        <path d="M66 16l-7 17 6-3 3 5 1-19zM66 16l9 14v-6l5 1z" fill="#1d55bd" />
        <circle cx="66" cy="15" r="4" fill="#7db0ff" />
        <path d="M10 60h60v12H10z" fill="#8a4a26" />
        <path d="M10 60h60v3H10z" fill="#c47a48" />
      </>
    ),
  },
  'long-patience-leadsman-2028': {
    name: 'Wilf’s tobacco tin from Ulsay',
    sound: 'metal',
    line: 'One steel ball, kept since 1989. Everybody wrote down 1.5 mm. Nobody asked the ball.',
    wants: 'The tobacco tin has its own opinion of the sea. It would like somebody who has sat through a few high tides and said nothing.',
    size: [82, 46],
    art: (
      <>
        <path d="M5 20h72v18H5z" fill="#0d1211" />
        <Shown>
          <g transform="translate(0 -5)">
          <path d="M12 6h58v20H12z" fill="#f6ecd2" />
          <path d="M16 6v6M22 6v4M28 6v6M34 6v4M40 6v6M46 6v4M52 6v6M58 6v4M64 6v6" stroke="#121615" strokeWidth="1.8" />
          <circle cx="24" cy="21" r="8" fill="#97a19d" />
          <circle cx="23" cy="20" r="6.5" fill="#dfe7e3" />
          <circle cx="21" cy="18" r="2" fill="#fff" />
          <Lettering x={51} y={24} size={11}>3 MM</Lettering>
          </g>
        </Shown>
        <path d="M3 24h76v16c0 4-2 6-6 6H9c-4 0-6-2-6-6z" fill="#146b52" />
        <path d="M3 24h76v3H3z" fill="#24c99b" />
        <path d="M70 27h9v13c0 4-2 6-6 6h-7c3-4 4-10 4-19z" fill="#0c4736" />
        <Lettering x={40} y={40} size={10} fill="#ffd95a">ULSAY SHAG</Lettering>
        <Part open="translateY(-27px) rotate(-14deg)" at="4px 22px">
          <path d="M7 4h68c4 0 6 2 6 6v15H1V10c0-4 2-6 6-6z" fill="#189370" />
          <path d="M7 4h68c4 0 6 2 6 5H1c0-3 2-5 6-5z" fill="#3cffd0" />
          <path d="M1 21h80v4H1z" fill="#c98a1b" />
          <path d="M1 21h80v1.5H1z" fill="#ffd95a" />
          <path d="M41 9v9M36 12h10M34 15c1 5 13 5 14 0" stroke="#ffd95a" strokeWidth="2.2" fill="none" />
        </Part>
      </>
    ),
  },
  'tidemark-tills-2027': {
    name: 'Wilf’s narrowboat from Pennywhistle Pier',
    sound: 'drip',
    line: 'Wilf waves from the hatch. He left in February, and he is very sorry to hear that his login did not.',
    wants: 'Wilf has found a key in his other jacket. He would like to know if it still opens anything.',
    size: [98, 52],
    art: (
      <>
        <Part open="translateY(-20px)" shut="translateY(10px)">
          <Shown><path d="M69 27l12-11" stroke="#2458c7" strokeWidth="5" strokeLinecap="round" /><circle cx="82" cy="15" r="3.5" fill="#ffd9bd" /></Shown>
          <path d="M53 24h20v9H53z" fill="#2f7bff" />
          <path d="M67 24h6v9h-6z" fill="#1d55bd" />
          <circle cx="63" cy="17" r="8" fill="#ffd9bd" />
          <path d="M56 19c0 9 14 9 14 0-3 3-11 3-14 0z" fill="#fff" />
          <path d="M53 11h20l-3-6H57z" fill="#27302d" />
          <circle cx="60" cy="15" r="1.2" fill="#121615" /><circle cx="66" cy="15" r="1.2" fill="#121615" />
        </Part>
        <path d="M15 16h64v18H15z" fill="#c1121f" />
        <path d="M13 13h68v5H13z" fill="#ffd95a" />
        <path d="M13 16h68v2H13z" fill="#c98a1b" />
        <path d="M70 18h9v16h-9z" fill="#820a14" />
        <circle cx="25" cy="26" r="5" fill="#ffd95a" /><circle cx="25" cy="26" r="3.2" fill="#8fd6ff" />
        <circle cx="61" cy="26" r="5" fill="#ffd95a" /><circle cx="61" cy="26" r="3.2" fill="#8fd6ff" />
        <Lettering x={43} y={30} size={10} fill="#ffe9a8">WILF</Lettering>
        <path d="M31 4h6v10h-6z" fill="#27302d" /><path d="M31 6h6v2h-6z" fill="#ffc93c" />
        <path d="M0 27c8 1 10 6 16 6h64c7 0 10-2 14-8l4 1c-1 11-6 18-14 18H14C6 44 1 37 0 27z" fill="#146b52" />
        <path d="M0 27c8 1 10 6 16 6h64c7 0 10-2 14-8l4 1-1 5c-4 5-8 6-15 6H14C7 37 3 35 1 32z" fill="#24c99b" />
        <path d="M0 46c8-4 12 3 20 0s12 3 20 0 12 3 20 0 12 3 20 0 12 2 18 0v6H0z" fill="#2f8fb0" />
        <path d="M0 46c8-4 12 3 20 0s12 3 20 0 12 3 20 0 12 3 20 0 12 2 18 0" stroke="#8fd6ff" strokeWidth="2" fill="none" />
      </>
    ),
  },
  'whiskerlight-suites-2027': {
    name: 'Room service from the Marmalade',
    sound: 'bell',
    line: 'You lift the lid. Duchess looks at you. The night porter’s sausage is no longer a matter for discussion.',
    wants: 'Duchess has some sausage left. She would like company that will not ask for any.',
    size: [84, 66],
    art: (
      <>
        <Part shut="scaleY(0.7)" at="42px 58px">
        <path d="M21 58c-2-17 5-25 20-25s23 8 21 25z" fill="#f4efe3" />
        <path d="M50 35c9 4 13 12 12 23H51c3-8 3-16-1-23z" fill="#cfc6b0" />
        <path d="M23 15l10 7h17l10-7v18c0 10-8 15-18 15s-19-5-19-15z" fill="#fffaf0" />
        <path d="M60 15v18c0 10-8 15-16 15 8-6 9-16 6-26z" fill="#e0d8c5" />
        <path d="M26 20l5 4-5 4zM57 20l-5 4 5 4z" fill="#ffa8bd" />
        <path d="M30 27h8v5a4 4 0 0 1-8 0zM45 27h8v5a4 4 0 0 1-8 0z" fill="#5fb8ff" />
        <path d="M33 27h2.5v7H33zM48 27h2.5v7H48z" fill="#121615" />
        <path d="M29 25h10v3H29zM44 25h10v3H44z" fill="#cfc6b0" />
        <path d="M20 42c-1-4 3-6 6-4 9 4 22 4 31 0 4-2 7 2 5 5-9 8-33 8-42-1z" fill="#a5401f" />
        <path d="M22 40c1-1 3-1 4-1 9 4 22 4 31 0 1 0 3 0 4 1-10 6-29 6-39 0z" fill="#e0764a" />
        <path d="M39 37h5l-2.5 4z" fill="#d9657f" />
        </Part>
        <Part open="translate(4px, -44px) rotate(13deg)" at="42px 30px">
          <path d="M6 58C6 32 20 16 42 16s36 16 36 42z" fill="#a9b6b1" />
          <path d="M6 58C6 34 18 19 36 16.5 24 26 18 40 18 58z" fill="#f2f7f5" />
          <path d="M58 20c13 6 20 20 20 38H64c1-15 0-28-6-38z" fill="#74827d" />
          <path d="M24 44c1-8 4-14 9-18" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M39 11h6v6h-6z" fill="#74827d" />
          <circle cx="42" cy="7" r="6" fill="#c5cfcb" /><circle cx="40" cy="5" r="2" fill="#fff" />
          <path d="M4 54h76v5H4z" fill="#dfe7e3" />
        </Part>
        <path d="M0 58h84l-6 8H6z" fill="#ffc93c" />
        <path d="M0 58h84l-2 2.5H2z" fill="#fff0b8" />
      </>
    ),
  },
  'sawdust-ledger-2027': {
    name: 'The safety book from Bellwether’s, bitten',
    sound: 'whoosh',
    line: 'Every line says 48,212 files, 41 minutes, passed. The goat gave up after one bite.',
    wants: 'The safety book has been signed by everybody and read out by nobody. It would like a good clear voice, and it does not mind whose.',
    size: [66, 84],
    art: (
      <>
        <path d="M6 4h45l3 5 6 0 3 6v65H6z" fill="#cfc6b0" />
        <path d="M6 4h42l2 6 7 1 2 7v58H6z" fill="#fbf8f1" />
        {[25, 35, 45, 55, 65].map((y) => <Lettering key={y} x={33} y={y} size={9} fill="#3b4bb0">48,212 ✓</Lettering>)}
        <Part open="scaleX(-0.28)" at="5px 42px">
          <path d="M5 0h40c-1 5 2 8 6 7 0 5 3 8 8 7-1 4 1 6 5 6v64H5z" fill="#c1121f" />
          <path d="M5 0h7v84H5z" fill="#820a14" />
          <path d="M12 0h33l-1 3H15v81h-3z" fill="#f04a55" />
          <path d="M12 64c8-4 13 3 21 0s12 3 18 0 8 1 13 0v20H12z" fill="#8f0c17" />
          <path d="M22 48V36l16-14 16 14v12z" fill="#ffd95a" />
          <path d="M30 48l3-19 5-7 5 7 3 19h-5l-3-9-3 9z" fill="#fbf8f1" />
          <path d="M37 13h2v10h-2z" fill="#ffd95a" /><path d="M39 13l8 3-8 3z" fill="#3cffd0" />
          <path d="M20 53h36v3H20z" fill="#ffd95a" />
        </Part>
      </>
    ),
  },
  'hoppertide-feeders-2027': {
    name: 'The Colonel on his piano, from Candlewick Hall',
    sound: 'squeak',
    line: '“Morning, my loves. Two dozen mangoes, please.” It is Winnie’s voice. It is not Winnie.',
    wants: 'The Colonel will read out anything that you put in front of him. He would like something with a bit of circus in it.',
    size: [76, 94],
    art: (
      <>
        <path d="M37 36c-2-13 2-22 11-22 9 1 13 11 10 25z" fill="#24a865" />
        <path d="M50 14c8 3 11 12 8 25h-8c3-9 3-17 0-25z" fill="#14703f" />
        <path d="M50 36l15 13-4 3-15-11z" fill="#c1121f" />
        <path d="M54 22c5 5 5 12 2 18-6-4-8-12-2-18z" fill="#2f7bff" />
        <circle cx="42" cy="13" r="11" fill="#2ec878" />
        <path d="M36 4c5-6 14-3 17 5-6-2-11-3-17-5z" fill="#ffd95a" />
        <circle cx="39" cy="12" r="4.5" fill="#fff" /><circle cx="38" cy="12" r="2.2" fill="#121615" />
        <path d="M33 13c-6 0-10 4-8 11 2-3 5-4 9-4z" fill="#ffa62b" />
        <Part open="translateY(3px) rotate(-22deg)" at="33px 20px"><path d="M34 19c-3 0-5 1-6 3 2 2 5 2 7 0z" fill="#c4660c" /></Part>
        <Shown>
          <path d="M22 11l-7 3 2-7zM-2-22h34v32H-2z" fill="#fbf8f1" />
          <path d="M14-9c9-4 16 3 12 11-4 7-19 8-21 0-1-6 3-9 9-11z" fill="#ffb300" />
          <path d="M23-8c5 2 6 6 3 10-4 7-14 8-19 4 9 0 16-6 16-14z" fill="#f0642c" />
          <path d="M14-9c0-5 4-8 9-8 0 5-3 8-9 8z" fill="#24a865" />
        </Shown>
        <path d="M43 37v4M50 37v4" stroke="#ffa62b" strokeWidth="3" />
        <path d="M4 40h68v48H4z" fill="#6d3517" />
        <path d="M2 38h72v6H2z" fill="#c47a48" />
        <path d="M62 44h10v44H62z" fill="#4a210c" />
        <path d="M13 48h22v10H13zM39 48h20v10H39z" fill="#8a4a26" />
        <path d="M2 63h72v12H2z" fill="#8a4a26" />
        <path d="M5 64h66v8H5z" fill="#fffaf0" />
        <path d="M11 64h4v5h-4zM18 64h4v5h-4zM29 64h4v5h-4zM36 64h4v5h-4zM43 64h4v5h-4zM54 64h4v5h-4zM61 64h4v5h-4z" fill="#121615" />
        <path d="M4 86h12v8H4zM60 86h12v8H60z" fill="#4a210c" />
        <path d="M31 84h5v4h-5zM40 84h5v4h-5z" fill="#ffc93c" />
      </>
    ),
  },
  'heftmoor-clearance-2027': {
    name: 'A wardrobe that rustles, from the Doublet Room',
    sound: 'wood',
    line: 'The doors fly open. The card on top says “Good legs. Not to be trusted with a sword.”',
    wants: 'Something in the wardrobe has lost a button. It would like somebody small who is good with a needle.',
    size: [72, 92],
    art: (
      <>
        <path d="M8 84h12v8H8zM52 84h12v8H52z" fill="#52260f" />
        <path d="M4 12h64v74H4z" fill="#7c3f22" />
        <path d="M0 12C10 10 22 2 36 0c14 2 26 10 36 12v5H0z" fill="#b96f45" />
        <path d="M0 14h72v3H0z" fill="#52260f" />
        <path d="M31 7h10v5H31z" fill="#ffc93c" />
        <path d="M10 21h52v58H10z" fill="#1c0e06" />
        <Part open="translate(-6px, -4px)">
          <path d="M14 52l20-6 6 24-20 6z" fill="#cfc6b0" />
          <path d="M34 40l20 4-4 25-21-4z" fill="#f6ecd2" />
          <path d="M38 48l11 2M37 53l11 2M36 58l7 1" stroke="#3b4bb0" strokeWidth="2" />
        </Part>
        <Part open="translate(4px, 5px) rotate(12deg)" at="36px 70px">
          <path d="M20 56h26v20H20z" fill="#fffaf0" />
          <path d="M24 61h18M24 66h18M24 71h9" stroke="#c1121f" strokeWidth="2" />
        </Part>
        <path d="M14 23h44" stroke="#97a19d" strokeWidth="2.5" />
        <path d="M18 24h12l4 18H14z" fill="#5a2d82" /><path d="M38 24h12l3 14H35z" fill="#189370" />
        <Part open="scaleX(-0.3)" at="10px 50px">
          <path d="M10 21h26v58H10z" fill="#a8623a" /><path d="M10 21h26v3H13v55h-3z" fill="#d9966a" />
          <path d="M16 29h14v18H16zM16 53h14v19H16z" fill="#7c3f22" /><circle cx="32" cy="50" r="2.5" fill="#ffc93c" />
        </Part>
        <Part open="scaleX(-0.3)" at="62px 50px">
          <path d="M36 21h26v58H36z" fill="#995530" /><path d="M36 21h1.5v58H36z" fill="#52260f" />
          <path d="M42 29h14v18H42zM42 53h14v19H42z" fill="#6d3517" /><circle cx="40.5" cy="50" r="2.5" fill="#ffc93c" />
        </Part>
        <path d="M63 17l-4 12" stroke="#fbf8f1" strokeWidth="1.5" />
        <path d="M51 27h16v13H51z" fill="#ffd95a" />
        <Lettering x={59} y={37} size={9.5}>13</Lettering>
      </>
    ),
  },
  'kevin-thrupling-it-2027': {
    name: 'A Kevin from Captain Mildew’s',
    sound: 'wood',
    line: 'Inside Kevin there is Moira, who does the nights, and Jago, who does the mornings and the kisses.',
    wants: 'Kevin has been at his desk since nine, and nobody has rung.',
    size: [56, 84],
    art: (
      <>
        <Part open="translateY(-14px)" shut="translateY(8px)">
          <g transform="translate(17 68) scale(0.95)">
            <Doll coat="#2458c7" shade="#143a86" hair="#c5cfcb">
              <path d="M-9-31a9 9 0 0 1 18 0" stroke="#121615" strokeWidth="2.5" fill="none" />
              <path d="M-11-31h4v6h-4z" fill="#121615" /><path d="M-9-25l6 3" stroke="#121615" strokeWidth="1.5" />
            </Doll>
          </g>
          <g transform="translate(39 68) scale(0.95)">
            <Doll coat="#ff8fb3" shade="#c9557f" hair="#7c3f22"><path d="M-2-24h4L0-21z" fill="#e02936" /></Doll>
          </g>
          <Shown><path d="M52 22c-3-3-6-5-6-8 0-4 5-4 6-1 1-3 6-3 6 1 0 3-3 5-6 8z" fill="#ff5c7a" /></Shown>
        </Part>
        <path d="M4 52h48c3 12 0 24-6 32H10C4 76 1 64 4 52z" fill="#24a88a" />
        <path d="M43 52h9c3 12 0 24-6 32h-9c6-9 8-20 6-32z" fill="#146b52" />
        <path d="M4 52h48v5H4z" fill="#ffc93c" />
        <path d="M14 62h28v14H14z" fill="#fbf8f1" /><Lettering x={28} y={72.5} size={9}>KEVIN</Lettering>
        <Part open="translate(-8px, -44px) rotate(-16deg)" at="28px 52px">
          <path d="M4 53c0-9 3-15 9-18h30c6 3 9 9 9 18z" fill="#2ec8a4" />
          <path d="M40 35h3c6 3 9 9 9 18h-9c1-7 0-13-3-18z" fill="#189370" />
          <circle cx="8" cy="24" r="5" fill="#ffc29c" /><circle cx="48" cy="24" r="5" fill="#d99a72" />
          <circle cx="28" cy="21" r="20" fill="#ffd9bd" />
          <path d="M40 5a20 20 0 0 1-8 35.5c8-9 11-23 8-35.5z" fill="#f0b995" />
          <path d="M8 21C6 6 17-1 29 0c13 0 21 9 19 21-3-1-4-4-5-8-9 3-20 2-26-2-2 5-5 9-9 10z" fill="#8f4119" />
          <path d="M8 21C6 6 17-1 29 0 19 3 13 9 8 21z" fill="#c4662f" />
          <circle cx="22" cy="24" r="2" fill="#121615" /><circle cx="34" cy="24" r="2" fill="#121615" />
          <circle cx="18" cy="29" r="2.5" fill="#ff9d8a" /><circle cx="38" cy="29" r="2.5" fill="#ff9d8a" />
          <path d="M23 30c2 4 8 4 10 0" stroke="#121615" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M22 36l6 6 6-6z" fill="#fbf8f1" />
          <path d="M4 49h48v4H4z" fill="#ffe08a" />
        </Part>
      </>
    ),
  },
  'hollerby-bookings-2027': {
    name: 'Number 7’s house telephone from Sprockley Green',
    sound: 'bell',
    line: 'It rings until the goats are in. Then somebody picks it up, and it is not Father Christmas. It is a goat.',
    wants: 'The telephone does not mind who picks it up, as long as he sounds as if he works there.',
    size: [80, 66],
    art: (
      <>
        <path d="M14 62c-1-18 6-32 14-38h24c8 6 15 20 14 38z" fill="#c1121f" />
        <path d="M14 62c-1-18 6-32 14-38h7C25 34 22 48 22 62z" fill="#f04a55" />
        <path d="M52 24c8 6 15 20 14 38H56c2-14 0-28-8-38z" fill="#820a14" />
        <path d="M24 18h6v9h-6zM50 18h6v9h-6z" fill="#820a14" />
        <circle cx="40" cy="43" r="16" fill="#fbf8f1" />
        {[0, 40, 80, 120, 160, 200, 240, 280].map((turn) => (
          <circle key={turn} cx="40" cy="32" r="2.6" fill="#121615" transform={`rotate(${turn} 40 43)`} />
        ))}
        <circle cx="40" cy="43" r="6.5" fill="#ffd95a" /><Lettering x={40} y={46.5} size={10}>7</Lettering>
        <path d="M8 58c5-4 9 0 12-2s8 2 12 0 8 2 12 0 8 2 12 0 11-2 16 2c3 4 1 8-3 8H11c-5 0-6-5-3-8z" fill="#fff" />
        <path d="M9 63h62c-1 2-2 3-4 3H12c-2 0-3-1-3-3z" fill="#c5cfcb" />
        <Shown>
          <path d="M36-16l-5 11 14-11zM18-42h52v26H18z" fill="#fbf8f1" />
          <Lettering x={44} y={-24} size={15}>MEH!</Lettering>
        </Shown>
        <Part open="translate(-2px, -9px) rotate(-17deg)" at="40px 14px">
          <path d="M6 10C14 0 66 0 74 10l4 11c1 5-17 6-19 1l-1-5H22l-1 5C19 27 1 26 2 21z" fill="#e02936" />
          <path d="M6 10C14 0 66 0 74 10l1 2C62 5 18 5 5 13z" fill="#ff8a90" />
          <path d="M58 17h18l2 4c1 5-17 6-19 1zM2 21l1-3h18l1-1-1 5C19 27 1 26 2 21z" fill="#820a14" />
        </Part>
      </>
    ),
  },
  'latchmoor-gates-2027': {
    name: 'Gerald, who is not a fire door, from Hackbarrow',
    sound: 'wood',
    line: 'The bucket goes, and Gerald goes with it. The door shuts by itself, which is all it ever wanted.',
    wants: 'Gerald is always being told what he is not. He would like somebody who answers to Gerald and is quite sure what he is.',
    size: [82, 92],
    art: (
      <>
        <path d="M6 34L41 4l35 30v58H6z" fill="#b3202b" />
        <path d="M6 34L41 4v8L12 38v54H6z" fill="#e0525b" />
        <path d="M0 36L41 0l41 36-5 5L41 10 5 41z" fill="#fbf8f1" />
        <path d="M41 0l41 36-5 5L41 10z" fill="#c5cfcb" />
        <path d="M19 36h44v56H19z" fill="#fbf8f1" />
        <path d="M23 40h36v52H23z" fill="#1c0e06" />
        <Gone>
        <path d="M28 92c-3-14 0-24 7-27h14c7 4 9 14 6 27z" fill="#d9b98a" />
        <path d="M49 65c7 4 9 14 6 27h-8c3-10 3-19 2-27z" fill="#a8824f" />
        <path d="M35 74c-1-10 0-20 1-26h11c1 8 2 16 1 26z" fill="#f0d5a8" />
        <path d="M33 34l3-7 4 8zM50 34l-3-7-4 8z" fill="#d9b98a" />
        <path d="M32 40c0-9 19-9 19 0v7c0 9-19 9-19 0z" fill="#f0d5a8" />
        <path d="M34 34c3-6 12-6 15 0-4 3-11 3-15 0z" fill="#fff0d0" />
        <path d="M34 40h6v2.5h-6zM43 40h6v2.5h-6z" fill="#121615" />
        <path d="M37 45h9v6c-2 2-7 2-9 0z" fill="#fff7e6" /><path d="M40 46h3M38 50c2 1 5 1 7-1" stroke="#7c3f22" strokeWidth="1.5" fill="none" />
        </Gone>
        <Part shut="scaleX(0.14)" at="23px 66px">
          <path d="M23 40h36v52H23z" fill="#a8623a" />
          <path d="M23 40h36v4H27v48h-4zM27 88L55 44h4L31 92h-4z" fill="#d9966a" />
          <path d="M29 53h24v16H29z" fill="#189370" />
          <Lettering x={41} y={60} size={6.5} fill="#fff">FIRE</Lettering><Lettering x={41} y={67} size={6.5} fill="#fff">DOOR</Lettering>
        </Part>
        <Part open="translateX(14px)"><Gone>
          <path d="M61 78a8 8 0 0 1 16 0" stroke="#c5cfcb" strokeWidth="2" fill="none" />
          <path d="M59 77h20l-3 15H62z" fill="#2f7bff" /><path d="M72 77h7l-3 15h-6z" fill="#1d55bd" /><path d="M59 77h20v3H59z" fill="#8fd6ff" />
        </Gone></Part>
      </>
    ),
  },
  'duskwarden-2027': {
    name: 'A cheese in a jumper from Cold Ottery',
    sound: 'soft',
    line: '“Hello,” says the cheese. Then you see the number that nobody read. It is a 3, and she is far too warm.',
    wants: 'The cheese says hello. She would not say no to a drop of something.',
    size: [70, 74],
    art: (
      <>
        <path d="M2 17h66v36c0 17-66 17-66 0z" fill="#e8a51e" />
        <path d="M2 17h13v46C7 61 2 57 2 53z" fill="#ffd95a" /><path d="M57 17h11v36c0 4-4 7-11 10z" fill="#b8780b" />
        <ellipse cx="35" cy="16" rx="33" ry="13" fill="#fff0a8" /><ellipse cx="35" cy="16" rx="29" ry="10" fill="#ffe46b" />
        <path d="M35 16l27-6c6 4 8 8 5 12z" fill="#c98a1b" /><path d="M35 16l32 6v12L35 21z" fill="#fff0a8" />
        <circle cx="54" cy="23" r="2.5" fill="#e0b53a" /><circle cx="45" cy="20" r="1.5" fill="#e0b53a" />
        <ellipse cx="18" cy="15" rx="4" ry="2" fill="#e0b53a" /><ellipse cx="28" cy="21" rx="3" ry="1.5" fill="#e0b53a" /><ellipse cx="31" cy="10" rx="3" ry="1.5" fill="#e0b53a" />
        <Gone><path d="M17 36c1 3 7 3 8 0M39 36c1 3 7 3 8 0" stroke="#121615" strokeWidth="2.5" fill="none" strokeLinecap="round" /></Gone>
        <Shown>
          <circle cx="21" cy="36" r="4" fill="#121615" /><circle cx="43" cy="36" r="4" fill="#121615" />
          <circle cx="19.5" cy="34.5" r="1.5" fill="#fff" /><circle cx="41.5" cy="34.5" r="1.5" fill="#fff" />
          <path d="M55 32c3 4 4 7 2 9s-6 0-5-3z" fill="#8fd6ff" />
        </Shown>
        <circle cx="13" cy="40" r="3" fill="#ff8a5c" /><circle cx="51" cy="41" r="3" fill="#ff8a5c" />
        <path d="M29 39c1 3 5 3 6 0" stroke="#121615" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M1 45c14 9 54 9 68 0v14c0 19-68 19-68 0z" fill="#6f3cff" />
        <path d="M1 45c4 3 8 4 14 5v20C6 68 1 64 1 59z" fill="#a785ff" /><path d="M57 50c5-1 9-3 12-5v14c0 5-4 9-12 11z" fill="#4a18c9" />
        <path d="M1 45c14 9 54 9 68 0v5c-14 9-54 9-68 0z" fill="#ffd0e0" />
        <path d="M8 48v5M16 50v5M24 51v5M46 51v5M54 50v5M62 48v5" stroke="#c9557f" strokeWidth="2" />
        <Gone><path d="M35 72c-4-4-7-6-7-9 0-4 5-4 7-1 2-3 7-3 7 1 0 3-3 5-7 9z" fill="#ffd0e0" /></Gone>
        <Shown><Lettering x={35} y={71} size={16} fill="#fff">3</Lettering></Shown>
      </>
    ),
  },
  'kindlewick-2027': {
    name: 'A viaduct in the fog from Brackenlow',
    sound: 'bell',
    line: 'The fog lifts, and there it is: £27 of viaduct. Clement the badger would like you not to be sad.',
    wants: 'The viaduct is all ready, and there is nothing to go over it. It would like something that belongs to a train.',
    size: [78, 86],
    art: (
      <>
        <circle cx="39" cy="38" r="38" fill="#a5dff5" />
        <path d="M2 46h74A38 38 0 0 1 15 67z" fill="#24a865" />
        <path d="M2 46c10-8 18-2 27-6s20 2 28-3 14 2 19 6v8H2z" fill="#5fc27c" />
        <path d="M3 34h72l1 6H2z" fill="#a8623a" /><path d="M3 34h72v2H3z" fill="#d9966a" />
        <path d="M6 40h7v18H6zM22 40h7v26h-7zM38 40h7v30h-7zM54 40h7v24h-7zM69 40h6v10h-6z" fill="#a8623a" />
        <path d="M13 47c0-9 9-9 9 0v-7h-9zM29 47c0-9 9-9 9 0v-7h-9zM45 47c0-9 9-9 9 0v-7h-9zM61 47c0-9 8-9 8 0v-7h-8z" fill="#7c3f22" />
        <Part shut="translateX(-8px)" open="translateX(5px)">
          <path d="M34 20h11v14H34z" fill="#c1121f" /><path d="M32 17h15v3H32z" fill="#121615" /><path d="M37 23h5v5h-5z" fill="#ffd95a" />
          <path d="M45 25h15v9H45z" fill="#189370" /><path d="M45 25h15v2.5H45z" fill="#3cffd0" /><path d="M54 17h4v8h-4z" fill="#121615" />
          <path d="M16 22h15v12H16z" fill="#c1121f" /><path d="M18 25h4v4h-4zM25 25h4v4h-4z" fill="#ffd95a" />
          <g fill="#121615"><circle cx="20" cy="33" r="2.5" /><circle cx="28" cy="33" r="2.5" /><circle cx="38" cy="33" r="3" /><circle cx="47" cy="33" r="3" /><circle cx="56" cy="33" r="3" /></g>
          <circle cx="54" cy="12" r="4" fill="#fff" /><circle cx="48" cy="8" r="5" fill="#fff" />
        </Part>
        <Gone>
          <circle cx="39" cy="38" r="38.5" fill="#c5cfcb" />
          <path d="M1 33c8-12 16-5 22-9s14-6 22 0 21-5 31 7c2 14-2 22-8 28-9-6-14 2-24-1s-14 4-23 0-10 1-14 0C2 50 0 42 1 33z" fill="#e6ecea" />
          <path d="M14 44c8-5 14 2 22-2s14 3 24-2" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
        </Gone>
        <path d="M10 32c2-11 8-18 17-22" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M12 68h54l6 18H6z" fill="#27302d" /><path d="M12 68h54l1 4H11z" fill="#97a19d" />
        <path d="M31 74h16v12H31z" fill="#fbf8f1" /><path d="M33 74h4v9h-4zM41 74h4v9h-4z" fill="#121615" />
        <circle cx="35" cy="78" r="1" fill="#fff" /><circle cx="43" cy="78" r="1" fill="#fff" /><path d="M37 83h4v2h-4z" fill="#121615" />
      </>
    ),
  },
  'fettlemere-2027': {
    name: 'The Vicar of Little Tibbering, six inches tall',
    sound: 'tick',
    line: 'He gets out his tape. Sixteen feet. It is always sixteen feet. It is never fifteen.',
    wants: 'The Vicar has his tape out. He would like something from deep water that will keep still while he measures it.',
    size: [60, 92],
    art: (
      <>
        <path d="M2 82h56v10H2z" fill="#189370" /><path d="M2 82h56v3H2z" fill="#5fc27c" />
        <path d="M12 83c-2-20 1-37 9-41h12c8 4 11 21 9 41z" fill="#3f4a55" />
        <path d="M12 83c-2-20 1-37 9-41h4c-5 12-6 27-6 41z" fill="#74818f" />
        <path d="M35 43c6 5 9 21 7 40h-8c3-14 3-28 1-40z" fill="#232b33" />
        <path d="M21 39h12v6H21z" fill="#fff" />
        <path d="M27 50v28" stroke="#97a19d" strokeWidth="2" strokeDasharray="2 5" />
        <circle cx="27" cy="26" r="15" fill="#ffd9bd" /><path d="M35 14a15 15 0 0 1-3 26c5-8 6-18 3-26z" fill="#e8ac86" />
        <path d="M10 25c-1-6 1-10 4-12l2 13zM44 25c1-6-1-10-4-12l-2 13z" fill="#fff" />
        <path d="M6 14h42v4H6z" fill="#121615" /><path d="M14 14C14 2 40 2 40 14z" fill="#3f4a55" /><path d="M14 14C14 8 19 5 24 5c-3 3-4 6-4 9z" fill="#74818f" />
        <circle cx="21" cy="26" r="4.5" fill="#fff" stroke="#121615" strokeWidth="1.5" /><circle cx="33" cy="26" r="4.5" fill="#fff" stroke="#121615" strokeWidth="1.5" />
        <circle cx="21" cy="26" r="1.6" fill="#121615" /><circle cx="33" cy="26" r="1.6" fill="#121615" />
        <path d="M23 35h8" stroke="#8d4a3a" strokeWidth="2" strokeLinecap="round" />
        <Part shut="scaleY(0.05)" at="50px 60px">
          <path d="M46 0h10v60H46z" fill="#ffd95a" />
          <path d="M46 7h6M46 14h4M46 21h6M46 28h4M46 35h6M46 42h4M46 49h6" stroke="#121615" strokeWidth="2" />
        </Part>
        <Shown><path d="M39-16h22V2H39z" fill="#ffd95a" /><Lettering x={50} y={-2} size={14}>16</Lettering></Shown>
        <circle cx="49" cy="63" r="9" fill="#c98a1b" /><circle cx="48" cy="62" r="7.5" fill="#ffc93c" /><circle cx="49" cy="63" r="3" fill="#7a520a" />
        <path d="M16 53c3 6 12 10 23 9" stroke="#74818f" strokeWidth="6" fill="none" strokeLinecap="round" /><circle cx="41" cy="62" r="3.5" fill="#ffd9bd" />
      </>
    ),
  },
  'tetherby-2027': {
    name: 'Mrs Dibble from Fernditch, on loan',
    sound: 'squeak',
    line: 'She puts the letter behind her back. It says why she lives here, and it is nobody’s business but hers.',
    wants: 'Mrs Dibble has been out in all weathers with nothing to read. She would like something new, however short.',
    size: [58, 88],
    art: (
      <>
        <path d="M4 80h50v8H4z" fill="#5d6a66" /><path d="M4 80h50v2.5H4z" fill="#97a19d" />
        <path d="M8 81c-2-18 5-34 21-34s23 16 21 34z" fill="#2f8fb0" />
        <path d="M8 81c-2-18 5-34 17-34-6 9-8 20-8 34z" fill="#8fd6ff" />
        <path d="M40 50c8 6 11 18 10 31H40c3-11 3-21 0-31z" fill="#1b5e78" />
        <path d="M18 58h22v23H18z" fill="#fbf8f1" /><path d="M18 58h22v3H18z" fill="#ff8fb3" />
        <circle cx="29" cy="39" r="14" fill="#dfe7e3" />
        <circle cx="29" cy="40" r="11" fill="#ffd9bd" />
        <path d="M10 33C13 18 21 4 30 0c7 6 14 18 18 33z" fill="#c1121f" />
        <path d="M10 33C13 18 21 4 30 0c-6 10-9 21-9 33z" fill="#f04a55" />
        <path d="M8 30h42v5H8z" fill="#fbf8f1" />
        <circle cx="40" cy="26" r="4" fill="#ffd95a" /><circle cx="40" cy="26" r="1.5" fill="#c98a1b" />
        <circle cx="29" cy="43" r="3" fill="#ff9d8a" />
        <Gone><circle cx="24" cy="40" r="1.7" fill="#121615" /><circle cx="34" cy="40" r="1.7" fill="#121615" /></Gone>
        <Shown><path d="M21 38h6M31 38h6" stroke="#121615" strokeWidth="1.8" strokeLinecap="round" /><circle cx="26" cy="40" r="1.7" fill="#121615" /><circle cx="36" cy="40" r="1.7" fill="#121615" /></Shown>
        <path d="M26 48c2 1 4 1 6 0" stroke="#8d4a3a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <Gone>
          <path d="M14 57h30v20H14z" fill="#fff0c9" /><path d="M14 57l15 12 15-12z" fill="#fffaf0" /><path d="M14 57l15 12 15-12" stroke="#c98a1b" strokeWidth="1.5" fill="none" />
          <circle cx="29" cy="68" r="3.5" fill="#189370" />
          <path d="M11 58c0 7 3 11 8 12M47 58c0 7-3 11-8 12" stroke="#2f8fb0" strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="20" cy="70" r="3.5" fill="#ffd9bd" /><circle cx="38" cy="70" r="3.5" fill="#ffd9bd" />
        </Gone>
        <Shown>
          <path d="M50 58l6 4-3 14-5-1z" fill="#fff0c9" />
          <path d="M11 58c-3 5-3 10-1 15M47 58c3 5 3 10 1 15" stroke="#1b5e78" strokeWidth="6" fill="none" strokeLinecap="round" />
        </Shown>
      </>
    ),
  },
  'whoseley-gorilla-2028': {
    name: 'The gorilla’s label from Eskerby Junction',
    sound: 'soft',
    line: 'You turn the label over, and a photograph falls out: Dad, me and George. Somebody had claimed him on the first morning.',
    wants: 'The label would like to meet somebody else who has been on the staff for longer than anybody can remember.',
    size: [84, 88],
    art: (
      <>
        <path d="M8 88V46h32v42z" fill="#6b4226" /><path d="M8 88V46h9v42z" fill="#a87148" /><path d="M32 46h8v42h-8z" fill="#43270f" />
        <path d="M20 60l-3 6M27 66l-2 6M20 76l-3 6M36 74l-2 6M13 68l-2 6" stroke="#c98f62" strokeWidth="2" strokeLinecap="round" />
        <Part open="rotate(-16deg)" at="24px 50px">
          <path d="M8 50V20a16 16 0 0 1 32 0v30a16 7 0 0 1-32 0z" fill="#6b4226" />
          <path d="M8 50V20A16 16 0 0 1 24 4c-5 5-7 12-7 20v30c-5-1-9-2-9-4z" fill="#a87148" />
          <path d="M32 6a16 16 0 0 1 8 14v30c0 2-3 4-8 5 2-16 3-33 0-49z" fill="#43270f" />
          <path d="M22 14l-3 6M29 20l-2 6M21 32l-3 6M35 28l-2 6M27 40l-2 6M13 26l-2 6" stroke="#c98f62" strokeWidth="2" strokeLinecap="round" />
        </Part>
        <Shown>
          <path d="M46 50h36v38H46z" fill="#cfc6b0" /><path d="M44 48h36v38H44z" fill="#fffaf0" />
          <path d="M47 51h30v28H47z" fill="#8fd6ff" /><path d="M47 71h30v8H47z" fill="#ffe08a" />
          <path d="M54 79c-1-10 1-15 8-15s10 5 9 15z" fill="#43270f" /><circle cx="62" cy="61" r="5" fill="#43270f" /><path d="M59.5 61h5v3h-5z" fill="#a87148" />
          <path d="M48 79V66h6v13z" fill="#fff" /><circle cx="51" cy="62" r="3" fill="#ffd9bd" /><path d="M47 60h8v-1.5h-2V57h-4v1.5h-2z" fill="#c98a1b" /><path d="M49 69h4v3h-4z" fill="#121615" />
          <path d="M71 79l1.5-8h2.5l1.5 8z" fill="#e02936" /><circle cx="73.5" cy="68.5" r="2.5" fill="#ffd9bd" />
          <path d="M56 68l-5-1M68 68l5 3" stroke="#6b4226" strokeWidth="2.5" strokeLinecap="round" />
        </Shown>
        <path d="M7 50c9 5 24 5 34 0" stroke="#fbf8f1" strokeWidth="2.5" fill="none" />
        <Part open="translateY(-12px) rotate(-40deg)" at="40px 50px">
          <path d="M39 50l9 6" stroke="#fbf8f1" strokeWidth="2" />
          <path d="M44 50l6-6h32v26H50l-6-6z" fill="#8a5a2b" /><path d="M44 48l6-6h32v26H50l-6-6z" fill="#d9a866" /><path d="M44 48l6-6h32v3H51l-5 5z" fill="#f0cf9c" />
          <circle cx="49.5" cy="55" r="3" fill="#8a5a2b" /><circle cx="49.5" cy="55" r="1.5" fill="#fbf8f1" />
          <Gone><Lettering x={67} y={55} size={7}>PEG 31</Lettering><path d="M56 60h22M56 64h15" stroke="#8a5a2b" strokeWidth="1.5" /></Gone>
          <Shown><Lettering x={67} y={59} size={7.5} fill="#2a35a0">GEORGE</Lettering></Shown>
        </Part>
      </>
    ),
  },
  'tithewright-rowkeeper-2028': {
    name: 'The marrow under guard from Quadderby',
    sound: 'wood',
    line: 'The padlock is real. The marrow is last month’s newspaper. The other one has been at Dot’s since May.',
    wants: 'The marrow is under guard, and nobody will talk to it about growing. It would like somebody who works in the ground.',
    size: [94, 66],
    art: (
      <>
        <path d="M2 56h90v10H2z" fill="#8a4a26" /><path d="M2 56h90v3H2z" fill="#c47a48" />
        <path d="M6 38c0-14 16-24 42-24 24 0 40 9 40 22 0 14-16 22-40 22C22 58 6 51 6 38z" fill="#24a865" />
        <path d="M6 38c0-14 16-24 42-24 14 0 25 3 32 8-10-3-22-4-34-3C26 20 13 27 12 47c-4-3-6-6-6-9z" fill="#8fe0a4" />
        <path d="M88 36c0 14-16 22-40 22-13 0-24-2-31-6 12 2 24 3 36 1 18-2 30-9 34-22z" fill="#146b52" />
        <path d="M86 32l6-7 2 5-5 7z" fill="#a87710" />
        <Gone><path d="M14 30c18-8 50-9 68-1M11 42c20 6 52 6 74-3" stroke="#ffe46b" strokeWidth="3" fill="none" /></Gone>
        <Shown>
          <path d="M47 14c25 0 41 9 41 22 0 14-16 22-41 22 4-14 4-30 0-44z" fill="#e6ecea" />
          <path d="M80 48c-8 6-19 10-33 10 1-3 2-6 2-9 12 2 22 2 31-1z" fill="#b9c4bf" />
          <path d="M53 21h20M54 26h27M54 31h22M54 36h29M54 41h18M54 46h22" stroke="#74818f" strokeWidth="2" />
          <path d="M14 30c10-4 21-6 32-6M11 42c11 3 22 4 34 3" stroke="#ffe46b" strokeWidth="3" fill="none" />
          <path d="M47 14c4 14 4 30 0 44" stroke="#121615" strokeWidth="2" strokeDasharray="4 3" fill="none" />
        </Shown>
        <Part open="translateY(39px) scaleY(0.3)" at="47px 14px">
          <path d="M20 14c17-6 40-6 56 0l6 40c-20 7-48 7-68 0z" fill="#ffd0e0" />
          <path d="M20 14c6-2 12-3 18-4l-3 48c-8 0-15-2-21-4z" fill="#ff5c7a" />
          <path d="M38 10c6-1 13-1 19 0l3 48c-8 1-17 1-25 0z" fill="#ffc93c" />
          <path d="M57 10c7 1 13 2 19 4l6 40c-7 2-14 4-22 4z" fill="#2f7bff" />
          <path d="M18 26c18 5 42 5 60 0l2 13c-20 5-44 5-64 0z" fill="#fbf8f1" opacity="0.72" />
          <path d="M37 11l-3 46M58 11l3 46M18 26c18 5 42 5 60 0M16 39c20 5 44 5 64 0" stroke="#fbf8f1" strokeWidth="2.5" fill="none" />
          <path d="M14 54c20 7 48 7 68 0" stroke="#c9557f" strokeWidth="4" strokeDasharray="4 3" fill="none" />
        </Part>
        <Part open="translate(-29px, 11px) rotate(-14deg)" at="47px 46px">
          <Gone><path d="M41 40v-6a6 6 0 0 1 12 0v6" stroke="#97a19d" strokeWidth="3.5" fill="none" /></Gone>
          <Shown><path d="M41 40v-9a6 6 0 0 1 12 0v2" stroke="#97a19d" strokeWidth="3.5" fill="none" /></Shown>
          <path d="M37 39h20v15H37z" fill="#c98a1b" /><path d="M37 39h20v3H40v12h-3z" fill="#ffe08a" />
          <circle cx="47" cy="46" r="2.5" fill="#3a2606" /><path d="M46 46h2v5h-2z" fill="#3a2606" />
        </Part>
        <Shown>
          <path d="M32-20h60v31H32z" fill="#c5cfcb" /><path d="M30-22h60v31H30z" fill="#fff" />
          <path d="M30-22h13L30-9z" fill="#e02936" />
          <Lettering x={62} y={-10} size={11} fill="#e02936">FIRST</Lettering>
          <Lettering x={60} y={-2} size={7}>Mellingwood</Lettering>
          <Lettering x={60} y={6} size={7}>&amp; Blaydock</Lettering>
        </Shown>
      </>
    ),
  },
  'dapplemere-beckon-2028': {
    name: 'Three bells from the House of Shades',
    sound: 'bell',
    line: 'The third bell rings. It is a lady in a green anorak, who would like to leave now. This time the door opens.',
    wants: 'The third bell is for the lady in the green anorak. She would like to go home now, by any way that has a light on it.',
    size: [92, 74],
    art: (
      <>
        <path d="M0 4h92v70H0z" fill="#0b0f0e" /><path d="M0 4h92v66H0z" fill="#27302d" /><path d="M0 4h92v3H0zM0 4h3v66H0z" fill="#5d6a66" />
        <circle cx="7" cy="11" r="1.8" fill="#c98a1b" /><circle cx="85" cy="11" r="1.8" fill="#c98a1b" /><circle cx="7" cy="65" r="1.8" fill="#c98a1b" /><circle cx="85" cy="65" r="1.8" fill="#c98a1b" />
        <Shown>
          <path d="M61 12h27v43H61z" fill="#fff0c9" /><path d="M61 12h27v5H61z" fill="#ffe08a" />
          <path d="M77 17h11v38H77z" fill="#8fd6ff" /><path d="M77 40h11v15H77z" fill="#2f55c4" /><path d="M78 44c3-2 5 2 9 0M78 49c3-2 5 2 9 0" stroke="#dff6ff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M74 15h3v40h-3z" fill="#8a4a26" /><path d="M74 15h1v40h-1z" fill="#c47a48" />
          <path d="M65 45h3v10h-3zM69 45h3v10h-3z" fill="#3f4a55" />
          <path d="M63 47c-1-9 1-16 5.5-16s6.5 7 5.5 16z" fill="#24a865" /><path d="M63 47c-1-9 1-16 5.5-16-2 4-3 10-2.5 16z" fill="#5fc27c" />
          <path d="M70 36l6 2" stroke="#189370" strokeWidth="3" strokeLinecap="round" /><circle cx="76.5" cy="38.5" r="1.6" fill="#ffd9bd" />
          <circle cx="68.5" cy="27" r="5" fill="#24a865" /><circle cx="69.5" cy="27.5" r="3.5" fill="#ffd9bd" /><path d="M70.5 26.5v1.5" stroke="#121615" strokeWidth="1.3" strokeLinecap="round" />
        </Shown>
        {[18, 44].map((x) => (
          <g key={x}>
            <path d={`M${x} 11c-8 0-8 8 0 8s8 7 0 7`} stroke="#97a19d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d={`M${x - 10} 45c3-3 2-18 10-19 8 1 7 16 10 19z`} fill="#c98a1b" /><path d={`M${x - 10} 45c3-3 2-18 10-19-4 4-4 13-4 19z`} fill="#ffe08a" />
            <path d={`M${x - 11} 45h22v3h-22z`} fill="#7a520a" /><circle cx={x} cy="50" r="3" fill="#ffc93c" />
          </g>
        ))}
        <Part shut="none" open="translate(4px, -36px) rotate(-24deg)" at="70px 11px">
          <path d="M70 11c-8 0-8 8 0 8s8 7 0 7" stroke="#97a19d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M60 45c3-3 2-18 10-19 8 1 7 16 10 19z" fill="#c98a1b" /><path d="M60 45c3-3 2-18 10-19-4 4-4 13-4 19z" fill="#ffe08a" />
          <path d="M59 45h22v3H59z" fill="#7a520a" /><circle cx="70" cy="50" r="3" fill="#ffc93c" />
        </Part>
        <path d="M5 56h26v9H5zM33 56h22v9H33zM58 56h30v9H58z" fill="#fbf8f1" />
        <Lettering x={18} y={63} size={5.2}>CAPTAIN</Lettering><Lettering x={44} y={63} size={6}>LADY</Lettering>
        <Shown><Lettering x={73} y={63} size={6} fill="#a80f1b">WAY OUT</Lettering></Shown>
      </>
    ),
  },
  'wrackholm-ebbward-2028': {
    name: 'The refuge hut from Wrackholm',
    sound: 'wood',
    line: 'The sea came twice, and then it came again before midnight. Somebody had left the lamp on.',
    wants: 'The hut has left the lamp on. It would like an old hand from the islands who does not rattle on.',
    size: [80, 92],
    art: (
      <>
        <path d="M2 86h76v6H2z" fill="#a08a68" /><path d="M2 86h76v2H2z" fill="#cbbd9b" />
        <path d="M33 46h5v41h-5zM50 46h5v41h-5z" fill="#52260f" />
        <path d="M10 46h6v42h-6zM64 46h6v42h-6z" fill="#8a4a26" /><path d="M10 46h2v42h-2zM64 46h2v42h-2z" fill="#c47a48" />
        <path d="M36 74l29-22M55 74L36 52" stroke="#7c3f22" strokeWidth="2.5" />
        <path d="M19 46h3v41h-3zM29 46h3v41h-3z" fill="#c98a1b" />
        <path d="M21 51h9M21 57h9M21 63h9M21 69h9M21 75h9M21 81h9" stroke="#ffc93c" strokeWidth="2.6" />
        <Shown>
          <path d="M18 50h15v3.5H18zM18 56h15v3.5H18zM18 62h15v3.5H18z" fill="#12343f" />
          <path d="M20 53.5v2M31 59.5v2M22 65.5v2" stroke="#8fd6ff" strokeWidth="1.8" strokeLinecap="round" />
        </Shown>
        <Part shut="scaleY(0.12)" at="40px 88px">
          <path d="M0 70c7-4 13 3 20 0s13-3 20 0 13 3 20 0 13-3 20 0v18H0z" fill="#2f8fb0" opacity="0.92" />
          <path d="M0 70c7-4 13 3 20 0s13-3 20 0 13 3 20 0 13-3 20 0v3c-7-3-13 3-20 0s-13-3-20 0-13 3-20 0-13-3-20 0z" fill="#bfe6dc" />
        </Part>
        <path d="M6 43h68v5H6z" fill="#7c3f22" /><path d="M6 43h68v1.8H6z" fill="#b96f45" />
        <path d="M10 17h60v26H10z" fill="#fbf8f1" /><path d="M62 17h8v26h-8z" fill="#cfc6b0" />
        <path d="M10 24h60M10 30.5h60M10 37h60" stroke="#dcd5c4" strokeWidth="1.4" />
        <path d="M4 19L14 3h52l10 16z" fill="#c1121f" /><path d="M4 19L14 3h22l-6 16z" fill="#f04a55" /><path d="M4 17h72v3H4z" fill="#7a0c15" />
        <path d="M18 22h15v21H18z" fill="#1b5e78" /><path d="M18 22h15v2H18z" fill="#2f8fb0" /><circle cx="30" cy="33" r="1.4" fill="#ffc93c" />
        <path d="M37 22h26v18H37z" fill="#5d6a66" /><path d="M39 24h22v14H39z" fill="#12343f" />
        <Gone><path d="M42 35l7-9" stroke="#8fd6ff" strokeWidth="2.4" strokeLinecap="round" /><path d="M50 24v14M39 31h22" stroke="#5d6a66" strokeWidth="1.6" /></Gone>
        <Shown>
          <circle cx="50" cy="31" r="21" fill="#ffe08a" opacity="0.3" />
          <path d="M39 24h22v14H39z" fill="#ffd95a" />
          <path d="M44 38c0-5 2-7 6-7s6 2 6 7z" fill="#3f4a55" /><circle cx="50" cy="28.5" r="3.6" fill="#ffd9bd" />
          <path d="M46.6 27.5c0-4 6.8-4 6.8 0z" fill="#5d6a66" />
          <path d="M39.5 34h21v3h-21z" fill="#8a4a26" />
          <g fill="#dff6ff" stroke="#121615" strokeWidth="0.9"><circle cx="42.5" cy="33.5" r="2.2" /><circle cx="47.5" cy="33.5" r="2.2" /><circle cx="52.5" cy="33.5" r="2.2" /><circle cx="57.5" cy="33.5" r="2.2" /></g>
          <g fill="#ffa62b"><circle cx="42.5" cy="33.5" r="1" /><circle cx="47.5" cy="33.5" r="1" /><circle cx="52.5" cy="33.5" r="1" /><circle cx="57.5" cy="33.5" r="1" /></g>
        </Shown>
        <path d="M61 65l3-8h7l3 8z" fill="#97a19d" /><path d="M61 65l3-8h2.5l-1 8z" fill="#e6ecea" /><path d="M69 57l1 8" stroke="#5d6a66" strokeWidth="1.3" />
        <Gone><path d="M64.5 57h6" stroke="#121615" strokeWidth="2" strokeLinecap="round" /></Gone>
        <Shown><path d="M64.5 57h6v2h-6z" fill="#121615" /><path d="M66 57c-1-4-3-5-5-5M67.5 57c0-4 0-6-.5-8M69 57c1-4 3-5 5-5" stroke="#ff8a5c" strokeWidth="1.8" fill="none" strokeLinecap="round" /></Shown>
      </>
    ),
  },
  'featherfrank-2028': {
    name: 'Agatha’s winter box from Nettlebourne',
    sound: 'soft',
    line: 'The lid comes off. She has not put on two pounds. She was asleep, and she would like that written down.',
    wants: 'Agatha is awake, but only just. She would stay up for something sweet.',
    size: [88, 70],
    art: (
      <>
        <path d="M4 14h80v56H4z" fill="#8a5a30" /><path d="M9 18h70v40H9z" fill="#3a2110" />
        <path d="M9 40c10-7 20-3 30-6s26-3 40 4v22H9z" fill="#d9a521" />
        <path d="M12 42l9-7M22 40l-6-8M66 37l10-7M74 41l-7-10M60 36l5-8" stroke="#ffe08a" strokeWidth="2" strokeLinecap="round" />
        <path d="M24 53c0-31 46-31 46 0z" fill="#7a5a1e" />
        <path d="M24 53c0-31 46-31 46 0h-9c0-14-14-22-30-15-4 4-7 9-7 15z" fill="#a8842f" />
        <path d="M40 34h14l5 10-6 9H41l-6-9z" fill="#c9a548" /><path d="M42 36h10l2 4H40z" fill="#ecd07a" />
        <path d="M40 34l-6-1M54 34l6 2M59 44l9 1M35 44l-9 1M41 53l-3 0M53 53l3 0" stroke="#4a3510" strokeWidth="2" strokeLinecap="round" />
        <Gone>
          <ellipse cx="23" cy="47" rx="12" ry="9" fill="#8d9a5b" /><path d="M12 44c4-7 17-7 21 0z" fill="#b5c27e" />
          <path d="M15 46c1.5 3 6 3 7.5 0M25 46c1.5 3 5 3 6.5 0M20 52h5" stroke="#27302d" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </Gone>
        <Shown>
          <path d="M20 54c-3-8-3-16 0-22h10c3 8 4 15 3 22z" fill="#8d9a5b" />
          <ellipse cx="22" cy="27" rx="12" ry="10" fill="#8d9a5b" /><path d="M11 24c3-9 18-10 22 0z" fill="#b5c27e" />
          <circle cx="18" cy="27" r="4.5" fill="#fff" /><circle cx="28" cy="27" r="4" fill="#fff" />
          <circle cx="18" cy="28" r="2" fill="#121615" /><circle cx="27.5" cy="28" r="2" fill="#121615" />
          <path d="M12 21l9 4M33 21l-7 4" stroke="#27302d" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M17 35c2-2 7-2 9 0" stroke="#27302d" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M16 38c5 4 12 4 17 0v7c-5 4-12 4-17 0z" fill="#24a865" /><path d="M16 38c5 4 12 4 17 0v3c-5 4-12 4-17 0z" fill="#8dffb5" />
          <path d="M28 44h7v12h-7z" fill="#146b3f" /><path d="M29 56v3M31.5 56v3M34 56v3" stroke="#8dffb5" strokeWidth="1.5" />
          <g transform="translate(-1 -4) rotate(5 61 48)">
            <path d="M40 38h43v20H40z" fill="#fffaf0" /><path d="M80 38h3v20h-3z" fill="#dcd5c4" />
            <Lettering x={60} y={46.5} size={7.5} fill="#2a35a0">SO HAVE</Lettering><Lettering x={60} y={55} size={7.5} fill="#2a35a0">I!</Lettering>
          </g>
        </Shown>
        <path d="M9 58l4-6M36 58l5-8M44 58l-5-6M48 58l3-5" stroke="#ffd95a" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M4 56h80v14H4z" fill="#c98f54" /><path d="M4 56h80v3H4z" fill="#ecc08a" /><path d="M76 59h8v11h-8z" fill="#a06a38" />
        <Lettering x={42} y={68} size={8.5}>AGATHA 014</Lettering>
        <Part open="translateY(-38px) rotate(-5deg)" at="44px 10px">
          <Shown>
            <path d="M62 12v5" stroke="#5d6a66" strokeWidth="2.5" /><circle cx="62" cy="28" r="12" fill="#c98a1b" /><circle cx="61.5" cy="27.5" r="10.5" fill="#fbf8f1" />
            <path d="M62 19v2M53 28h2M69 28h2M55.5 22l1.5 1.5M68.5 22L67 23.5" stroke="#5d6a66" strokeWidth="1.5" />
            <path d="M62 29v-9" stroke="#e02936" strokeWidth="2.5" strokeLinecap="round" /><circle cx="62" cy="29" r="2" fill="#121615" />
            <path d="M62 40v4c0 5 7 4 6 0" stroke="#5d6a66" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </Shown>
          <path d="M0 2h88v14H0z" fill="#c98f54" /><path d="M0 2h88v4H0z" fill="#ecc08a" /><path d="M80 6h8v10h-8z" fill="#a06a38" />
          <path d="M36 2h16v14H36z" fill="#e6d3a8" />
          <circle cx="14" cy="11" r="2" fill="#3a2110" /><circle cx="22" cy="11" r="2" fill="#3a2110" /><circle cx="66" cy="11" r="2" fill="#3a2110" /><circle cx="74" cy="11" r="2" fill="#3a2110" />
        </Part>
      </>
    ),
  },
  'vesperline-skystave-2028': {
    name: 'The last shell from Mallender & Daughters',
    sound: 'whoosh',
    line: 'The ribbon comes away, and there is only a pencil and a count. The red was never for the audience. It meant that everybody could go home.',
    wants: 'The shell always goes last. It would like somebody to hold a long, low note until it does.',
    size: [78, 88],
    art: (
      <>
        <path d="M17 80h44l5 8H12z" fill="#8a4a26" /><path d="M17 80h44l1.5 2.5h-47z" fill="#c47a48" />
        <Part open="translateX(4px) rotate(-38deg)" at="37px 78px">
          <path d="M39 18a31 31 0 0 0 0 62z" fill="#c79a62" />
          <path d="M39 18a31 31 0 0 0-29 42C11 42 21 27 39 24z" fill="#ecca94" />
          <path d="M12 64a31 31 0 0 0 27 16v-6c-11 0-20-4-27-10z" fill="#94683a" />
          <Shown><path d="M39 23a26 26 0 0 0 0 52z" fill="#7c5128" /><path d="M39 23a26 26 0 0 0-23 14c6-5 14-7 23-7z" fill="#5a3718" /></Shown>
        </Part>
        <Part open="translateX(-4px) rotate(38deg)" at="41px 78px">
          <path d="M39 18a31 31 0 0 1 0 62z" fill="#b5864e" />
          <path d="M39 18a31 31 0 0 1 17 5c-5 1-11 1-17 1z" fill="#ecca94" />
          <path d="M68 38a31 31 0 0 1-29 42v-6c17 0 28-14 29-36z" fill="#7f5630" />
          <Shown><path d="M39 23a26 26 0 0 1 0 52z" fill="#94683a" /><path d="M39 23a26 26 0 0 1 23 14c-6-5-14-7-23-7z" fill="#6b431f" /></Shown>
        </Part>
        <Gone>
          <path d="M39 18v62M8 49h62" stroke="#7c5128" strokeWidth="4" /><path d="M38 18v62M8 48h62" stroke="#fbf0d4" strokeWidth="2.5" />
          <path d="M37 20c-7 8-12 15-20 18l8 3 1 7c6-7 11-16 13-26z" fill="#c1121f" /><path d="M41 20c5 9 10 14 18 17l-7 4 0 8c-7-7-11-16-13-26z" fill="#a80f1b" />
          <path d="M39 17C31 3 17 2 16 9s10 13 23 10z" fill="#e02936" /><path d="M39 17C47 3 61 2 62 9s-10 13-23 10z" fill="#c1121f" />
          <path d="M34 14C29 8 22 7 21 10s6 5 13 4z" fill="#820a14" /><path d="M44 14c5-6 12-7 13-4s-6 5-13 4z" fill="#820a14" />
          <path d="M34 12h10v9H34z" fill="#ff5b66" /><path d="M40 12h4v9h-4z" fill="#c1121f" />
        </Gone>
        <Shown>
          <path d="M39-22l4.5 9.5 10.5 1.3-7.7 7.2 2 10.4L39 1.3l-9.3 5.1 2-10.4-7.7-7.2 10.500-1.3z" fill="#e02936" />
          <path d="M39-22v14.500l-15-3.700 10.500-1.300z" fill="#ff8a90" /><path d="M39-7.500l9.300 13.900L39 1.300z" fill="#a80f1b" />
          <path d="M20 23h38v45H20z" fill="#cfc6b0" /><path d="M18 21h38v45H18z" fill="#fffaf0" />
          <path d="M23 29v10M27 29v10M31 29v10M35 29v10M21 37l16-6M42 29v10M46 29v10M50 29v10M54 29v10M38.5 37l16-6M23 45v10M27 45v10M31 45v10M35 45v10M21 53l16-6" stroke="#3f4a55" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M46 44v13" stroke="#e02936" strokeWidth="4" strokeLinecap="round" />
          <path d="M22 66l22-7 3 7-22 7z" fill="#ffc93c" /><path d="M22 66l22-7 1 2.500-22 7z" fill="#ffe99a" /><path d="M44 59l8 1-5 6z" fill="#ffd9bd" /><path d="M49.500 59.700l2.500.3-1.600 2z" fill="#121615" /><path d="M22 66l3 7-4 1.2-3-7z" fill="#ff8fb3" />
          <path d="M16 78c8-7 14 5 23 0s14-4 23 1" stroke="#e02936" strokeWidth="4" fill="none" strokeLinecap="round" />
        </Shown>
      </>
    ),
  },
  'tuttiwell-standlight-2028': {
    name: 'A bass, not a tuba, from Ulverthwaite',
    sound: 'metal',
    line: 'The note comes out and opens. “7. That we would sign.” The basses knew first. It was on the board, where it had been for everybody.',
    wants: 'The bass has finished its note, and is looking at the sky. It would like something loud to finish on.',
    size: [80, 94],
    art: (
      <>
        <Shown>
          <g fill="#ffc93c">
            <circle cx="4" cy="8" r="3.5" /><path d="M6-4h2V8H6zM6-4c4 1 6 3 5 7-1-2-3-3-5-3z" />
            <circle cx="70" cy="2" r="3.5" /><path d="M72-10h2V2h-2zM72-10c4 1 6 3 5 7-1-2-3-3-5-3z" />
            <circle cx="72" cy="26" r="3" /><path d="M73.5 15h2v11h-2zM73.5 15c4 1 5 3 4 6-1-2-2-2-4-2z" />
          </g>
        </Shown>
        <ellipse cx="38" cy="16" rx="28" ry="8" fill="#7a520a" />
        <Part open="translate(0px, -22px) rotate(-5deg)" shut="translate(2px, 9px) rotate(16deg) scale(0.5, 0.42)" at="38px 6px">
          <path d="M14-24h48v34H14z" fill="#cbbd9b" /><path d="M13-26h48v34H13z" fill="#fff7e6" />
          <Gone><path d="M13-26l24 17 24-17" stroke="#c98a1b" strokeWidth="2.5" fill="none" /></Gone>
          <Shown>
            <Lettering x={37} y={-15} size={7}>7. THAT WE</Lettering>
            <Lettering x={37} y={-7} size={7}>WOULD SIGN</Lettering>
            <path d="M17-3h40" stroke="#97a19d" strokeWidth="1" />
            <Lettering x={37} y={5} size={6.8} fill="#2f55c4">SO DID YOU</Lettering>
          </Shown>
        </Part>
        <path d="M10 16c0 6 12 9 17 18 3 6 3 14 3 40h16c0-26 0-34 3-40 5-9 17-12 17-18 0 4-13 7-28 7s-28-3-28-7z" fill="#ffc93c" />
        <path d="M10 16c0 6 12 9 17 18 3 6 3 14 3 40h5c0-27 0-36-3-42-4-6-15-8-22-16z" fill="#fff0a8" />
        <path d="M66 16c0 6-12 9-17 18-3 6-3 14-3 40h-5c0-28 1-36 4-42 4-6 14-9 21-16z" fill="#c98a1b" />
        <path d="M10 16c0-5 13-8 28-8s28 3 28 8" stroke="#c98a1b" strokeWidth="2" fill="none" /><path d="M10 16c0 5 13 8 28 8s28-3 28-8" stroke="#fff0a8" strokeWidth="2.5" fill="none" />
        <path d="M22 42c-12 2-14 34 6 35h24c18-1 18-31 4-33" stroke="#7a520a" strokeWidth="11" fill="none" strokeLinecap="round" />
        <path d="M22 42c-12 2-14 34 6 35h24c18-1 18-31 4-33" stroke="#ffc93c" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M20 42c-9 4-11 27 3 32" stroke="#fff0a8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M38 44h5v22h-5zM45 44h5v22h-5zM52 44h5v22h-5z" fill="#c5cfcb" /><path d="M38 44h1.8v22H38zM45 44h1.8v22H45zM52 44h1.8v22H52z" fill="#fff" />
        <path d="M37 50h21v3H37zM37 60h21v3H37z" fill="#7a520a" />
        <path d="M39 38h3v6h-3zM46 38h3v6h-3zM53 38h3v6h-3z" fill="#7d8b86" /><path d="M37.5 36h6v3h-6zM44.5 36h6v3h-6zM51.5 36h6v3h-6z" fill="#fbf8f1" />
        <ellipse cx="31" cy="49" rx="4.5" ry="6" fill="#a86f12" transform="rotate(14 31 49)" /><path d="M34.5 45c2 3 1 7-2 9.5" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M4 80h72v14H4z" fill="#5a2f1a" /><path d="M4 80h72v2.5H4z" fill="#a8623a" />
        <path d="M9 84h62v8H9z" fill="#fbf8f1" />
        <Lettering x={26} y={91} size={8} fill="#5d6a66">TUBA</Lettering><path d="M15 88.5h22" stroke="#c1121f" strokeWidth="2" />
        <Lettering x={55} y={91} size={8}>BASS</Lettering>
      </>
    ),
  },
  'tuftally-2028': {
    name: 'A fork in the green from Twanley',
    sound: 'squeak',
    line: 'The turf lifts, and a worm looks up. “A hundred and fifty-six,” it says. It was there. Nobody had asked.',
    wants: 'The worm would like a word about the soil, with somebody large.',
    size: [80, 90],
    art: (
      <>
        <path d="M4 60h72v30H4z" fill="#7c4a2a" /><path d="M4 60h5v30H4z" fill="#a8683f" /><path d="M69 60h7v30h-7z" fill="#54301a" />
        <path d="M16 70h4M30 80h5M46 68h4M58 82h4M22 84h3M62 72h3" stroke="#c99a6a" strokeWidth="2.5" strokeLinecap="round" />
        <Shown>
          <path d="M9 60h60v4H9z" fill="#54301a" />
          <path d="M29 38l25-3 3 24-25 3z" fill="#cfc6b0" /><path d="M28 37l25-3 3 24-25 3z" fill="#fbf8f1" />
          <Lettering x={42} y={52} size={12}>156</Lettering>
          <path d="M68 63c5-8-3-14 0-24" stroke="#d9657f" strokeWidth="12" fill="none" strokeLinecap="round" />
          <path d="M66 62c4-8-3-14 0-23" stroke="#ffa8bd" strokeWidth="7" fill="none" strokeLinecap="round" />
          <circle cx="65" cy="38" r="2.6" fill="#fff" /><circle cx="71" cy="38" r="2.6" fill="#fff" />
          <circle cx="65.3" cy="37.4" r="1.4" fill="#121615" /><circle cx="71.3" cy="37.4" r="1.4" fill="#121615" />
          <path d="M66 43.5c1 1.5 3 1.5 4 0" stroke="#8d2f4a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M67 54l-3 8 4-1 3 2 1-9z" fill="#1d55bd" /><circle cx="69" cy="53" r="4.5" fill="#2f7bff" /><circle cx="69" cy="53" r="2" fill="#fbf8f1" />
        </Shown>
        <Part open="rotate(-34deg)" at="4px 60px">
          <path d="M4 58h72v5H4z" fill="#54301a" />
          <path d="M37 14h6v28h-6z" fill="#c47a48" /><path d="M37 14h2v28h-2z" fill="#f0b98a" />
          <path d="M28 2h24v5H28z" fill="#c1121f" /><path d="M28 2h24v2H28z" fill="#f04a55" /><path d="M29 6l8 10h6l8-10h-5l-4 6h-4l-4-6z" fill="#820a14" />
          <path d="M25 56V44c0-3 2-4 4-4h22c2 0 4 1 4 4v12h-4V45h-4v11h-4V45h-6v11h-4V45h-4v11z" fill="#97a19d" /><path d="M25 56V44c0-3 2-4 4-4h22v2H29c-1 0-2 1-2 2v12z" fill="#dfe7e3" />
          <path d="M4 53l4-4 3 4 4-5 4 5 4-4 4 4 5-5 4 5 4-4 4 4 4-5 5 5 4-4 4 4 4-5 4 5 3-3 4 3v8H4z" fill="#24a865" />
          <path d="M4 53l4-4 3 4 4-5 4 5 4-4 4 4 5-5 4 5 4-4 4 4 4-5 5 5 4-4 4 4 4-5 4 5 3-3 4 3v1.5H4z" fill="#8fe08a" />
          <path d="M66 55h10v6H66z" fill="#14703f" />
        </Part>
        <Shown>
          <path d="M8 67h64v22H8z" fill="#a8740f" /><path d="M7 66h64v21H7z" fill="#ffd95a" /><path d="M7 66h64v2H7z" fill="#fff0b8" />
          <Lettering x={39} y={76} size={10} fill="#5a3a05">TAPSWORTH</Lettering>
          <path d="M10 74l58-3" stroke="#e02936" strokeWidth="1.4" strokeLinecap="round" />
          <text x="39" y="85" fontSize="9.5" fill="#2458c7" textAnchor="middle" fontStyle="italic" fontWeight="700" transform="rotate(-2 39 84)">Hobkirk</text>
        </Shown>
      </>
    ),
  },
  'osierworks-paperfleet-2028': {
    name: 'Boat nineteen from Teaselbridge',
    sound: 'spark',
    line: 'She unfolds, and she is all biscuit tins. Somebody has hung the box on her horn, and one by one the lights behind her come up.',
    wants: 'Boat nineteen has her lamp lit and room for one. She would like to call on somebody who keeps it dark.',
    size: [84, 80],
    art: (
      <>
        <Shown>
          <circle cx="83" cy="42" r="2" fill="#ffc93c" /><circle cx="80" cy="33" r="2.5" fill="#ffc93c" />
          <circle cx="83" cy="22" r="3" fill="#ffc93c" /><circle cx="79" cy="10" r="3.5" fill="#ffd95a" />
          <circle cx="83" cy="-4" r="4.5" fill="#ffd95a" /><circle cx="77" cy="-20" r="5.5" fill="#ffe08a" />
        </Shown>
        <path d="M34 54c-2-14 2-24 12-28l16 4c-8 6-10 14-8 24z" fill="#189370" />
        <path d="M34 54c-2-14 2-24 12-28l5 1c-9 6-12 15-10 27z" fill="#5fc27c" />
        <Shown>
          <g stroke="#7a520a" strokeWidth="1">
            <circle cx="42" cy="50" r="6" fill="#e02936" /><circle cx="51" cy="47" r="6" fill="#ffc93c" />
            <circle cx="41" cy="41" r="6" fill="#8fd6ff" /><circle cx="50" cy="38" r="6" fill="#e02936" />
            <circle cx="45" cy="32" r="6" fill="#ffc93c" />
          </g>
        </Shown>
        <Part open="translate(2px, -14px) rotate(-14deg)" at="52px 30px">
          <path d="M50 14l-4-20 12 17z" fill="#d9966a" /><path d="M50 14l-4-20 5 19z" fill="#ffd9bd" />
          <path d="M60 12L30 14 8 30l10 8 34-2 14-10z" fill="#24a865" />
          <path d="M60 12L30 14 8 30l22-8z" fill="#8dffe5" />
          <path d="M52 36l14-10-6-14-10 12z" fill="#189370" />
          <circle cx="37" cy="21" r="4" fill="#fbf8f1" /><circle cx="36" cy="21" r="2" fill="#121615" />
          <path d="M13 29h4" stroke="#121615" strokeWidth="2" strokeLinecap="round" />
          <Shown>
            <g stroke="#7a520a" strokeWidth="1">
              <circle cx="58" cy="19" r="5" fill="#8fd6ff" /><circle cx="55" cy="28" r="5" fill="#ffc93c" />
              <circle cx="47" cy="22" r="5" fill="#e02936" /><circle cx="45" cy="31" r="5" fill="#8fd6ff" />
            </g>
            <path d="M40-14h12V-4H40z" fill="#27302d" /><path d="M40-14h12v2.5H40z" fill="#97a19d" /><circle cx="46" cy="-8" r="2.6" fill="#3cffd0" />
          </Shown>
        </Part>
        <Part open="translate(2px, -6px) rotate(16deg)" at="50px 34px">
          <path d="M52 34l-34 4 6 8 26-2z" fill="#189370" /><path d="M18 38l6 8 4-9z" fill="#5fc27c" />
        </Part>
        <path d="M0 50h84c-3 17-11 26-20 28H20C11 76 3 67 0 50z" fill="#7c3f22" />
        <path d="M0 50h84l-1 5H1z" fill="#d9966a" />
        <path d="M64 78c9-2 17-11 20-28h-9c-2 14-9 24-18 28z" fill="#4a2110" />
        <circle cx="38" cy="66" r="10" fill="#fbf8f1" /><Lettering x={38} y={70.5} size={13}>19</Lettering>
        <circle cx="10" cy="46" r="4" fill="#fff" /><path d="M8.5 49h3v3h-3z" fill="#5d6a66" />
      </>
    ),
  },
  'wickersedge-2028': {
    name: 'The Keeper’s wage packet from Hankerby',
    sound: 'tick',
    line: 'Three pounds, one fish, and the July pay run. “Any objection?” There was none. He was asleep on it.',
    wants: 'The wage packet is mostly fish. It would like a colleague who has never once asked about the money.',
    size: [82, 72],
    art: (
      <>
        <path d="M4 18h76v54H4z" fill="#8a5a2b" />
        <path d="M2 16h76v54H2z" fill="#c9935a" />
        <path d="M2 16h5v54H2z" fill="#e8bd88" /><path d="M2 66h76v4H2z" fill="#a8713c" />
        <path d="M2 70l28-26M78 70L50 44" stroke="#a8713c" strokeWidth="1.5" />
        <path d="M10 42h30v13H10z" fill="#fbf8f1" stroke="#8a5a2b" strokeWidth="1.5" />
        <Lettering x={25} y={52} size={9}>1987</Lettering>
        <path d="M46 64h28" stroke="#5e3a17" strokeWidth="1.5" />
        <g fill="#3a2a1c">
          <path d="M60 50c5 0 8 4 7 8-1 3-4 2-7 2s-6 1-7-2c-1-4 2-8 7-8z" />
          <ellipse cx="51" cy="49" rx="2.4" ry="3.2" /><ellipse cx="57" cy="45" rx="2.5" ry="3.4" />
          <ellipse cx="63" cy="45" rx="2.5" ry="3.4" /><ellipse cx="69" cy="49" rx="2.4" ry="3.2" />
        </g>
        <Part open="scaleY(-0.7)" at="40px 16px">
          <path d="M2 16h76L46 38c-4 3-8 3-12 0z" fill="#dba871" />
          <path d="M2 16h76L46 38c-4 3-8 3-12 0z" fill="none" stroke="#8a5a2b" strokeWidth="1.5" />
        </Part>
        <Shown>
          <path d="M10-34l60 3-2 49H12z" fill="#e58aa8" /><path d="M10-34l60 3-2 45H14z" fill="#ffc4d6" />
          <Lettering x={40} y={-20} size={8}>JULY RUN</Lettering>
          <Lettering x={40} y={-10} size={8}>ANY</Lettering>
          <Lettering x={40} y={-1} size={8}>OBJECTION?</Lettering>
          <path d="M20 8h38" stroke="#c9557f" strokeWidth="1.5" strokeDasharray="2 3" />
          <path d="M15-24c2-3 5-3 7-1M57-12c3 2 6 1 9-1M30 12c4 1 6-2 9-2M57 6c1-3 4-4 6-3" stroke="#74818f" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M46 39h32v31l-4-2-4 2-4-2-4 2-4-2-4 2-4-2-4 2z" fill="#fbf8f1" /><path d="M74 39h4v31l-4-2z" fill="#dcd5c4" />
          <path d="M50 45h14M50 49h9" stroke="#97a19d" strokeWidth="1.5" />
          <path d="M49 58c5-7 14-7 19 0l5-4v9l-5-4c-5 6-14 6-19-1z" fill="#97a9b5" /><path d="M49 58c5-7 14-7 19 0-6-3-13-3-19 0z" fill="#dfe7ee" />
          <circle cx="54" cy="57" r="1.2" fill="#121615" />
          {[9, 23, 37].map((x) => (
            <g key={x}>
              <circle cx={x + 1} cy="64" r="7" fill="#7a520a" /><circle cx={x} cy="63" r="7" fill="#c98a1b" /><circle cx={x} cy="63" r="5.5" fill="#dfe7e3" />
              <Lettering x={x} y={66} size={8}>£1</Lettering>
            </g>
          ))}
        </Shown>
      </>
    ),
  },
  'brindlecombe-howdo-2028': {
    name: 'Clive’s hat box from Mabberley’s',
    sound: 'soft',
    line: 'There is no hat, and there never was. There is only Clive, in wax, and he is wearing the lid.',
    wants: 'The hat box keeps its lid down. It would like somebody tall enough to look over the brim.',
    size: [78, 82],
    art: (
      <>
        <ellipse cx="39" cy="35" rx="33" ry="8" fill="#2a1638" />
        <Shown>
          <path d="M29 20h20v20H29z" fill="#d9a184" />
          <path d="M20 0c-5 0-5 11 1 12zM58 0c5 0 5 11-1 12z" fill="#e8b596" />
          <path d="M20-6c0-19 38-19 38 0 1 21-5 36-19 36S19 15 20-6z" fill="#ffe3cc" />
          <path d="M50-18c5 3 8 7 8 12 1 21-5 36-19 36 9-6 14-24 11-48z" fill="#e8b596" />
          <path d="M19 2c-3-14 2-24 20-24S62-12 59 2c-2-5-3-9-6-13H25c-3 4-4 8-6 13z" fill="#3a2110" />
          <circle cx="31" cy="4" r="4.6" fill="#fff" /><circle cx="47" cy="4" r="4.6" fill="#fff" />
          <circle cx="32.5" cy="4" r="2.3" fill="#121615" /><circle cx="48.5" cy="4" r="2.3" fill="#121615" />
          <path d="M42-3c3-3 7-3 10-1" stroke="#3a2110" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M24 17c0-3 2-6 5-7" stroke="#3a2110" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M39 5l-2 8h4" stroke="#c98a6a" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M39 15c4-2 9 0 12 5-5 1-9 1-12-1-3 2-7 2-12 1 3-5 8-7 12-5z" fill="#3a2110" />
          <path d="M35 24c3 2 6 2 9 0" stroke="#a85a4a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </Shown>
        <path d="M6 35c4 10 62 10 66 0v38c-4 11-62 11-66 0z" fill="#6b3fa0" />
        <path d="M6 35c1 3 6 5 12 6v39c-6-1-11-4-12-7zM28 42.3h11v38.9c-4 0-8-.3-11-.9zM50 42c4 0 8-1 11-2v39c-3 1-7 2-11 2z" fill="#f0dcff" />
        <path d="M61 40c6-1 10-3 11-5v38c-1 4-5 6-11 7z" fill="#432468" />
        <path d="M14 50h50v23H14z" fill="#8a5a2b" /><path d="M13 49h50v23H13z" fill="#fbf8f1" />
        <Gone>
          <Lettering x={38} y={59} size={9}>1 HAT</Lettering><Lettering x={38} y={68.5} size={7.6}>FOR CLIVE</Lettering>
        </Gone>
        <Shown>
          <Lettering x={38} y={59} size={9}>SORRY</Lettering><Lettering x={38} y={68.5} size={8}>LOVE, M.</Lettering>
        </Shown>
        <Part open="translateY(-47px) rotate(-9deg)" at="39px 30px">
          <path d="M3 26v9c4 11 68 11 72 0v-9z" fill="#c98a1b" /><path d="M3 26v9c2 5 15 7.6 31 8.2v-9C18 33.6 6 31 3 26z" fill="#ffe08a" />
          <ellipse cx="39" cy="26" rx="36" ry="8.5" fill="#ffc93c" /><path d="M8 24c6-7 32-8 46-5-16 0-34 2-46 5z" fill="#fff3c4" />
          <path d="M33 18h11v24.5H33z" fill="#b52a45" /><path d="M33 18h4v24.5h-4z" fill="#f0708a" />
          <path d="M38 19c-4-12-20-13-19-5 1 6 12 7 19 5zM39 19c4-12 20-13 19-5-1 6-12 7-19 5z" fill="#d63a58" />
          <path d="M36 17c-4-6-12-8-13-4s7 5 13 4zM41 17c4-6 12-8 13-4s-7 5-13 4z" fill="#7a1a30" />
          <circle cx="38.5" cy="18" r="4" fill="#f0708a" />
        </Part>
      </>
    ),
  },
  'bellstock-pullcord-2028': {
    name: 'A belfry handbell from Spindlebeck',
    sound: 'bell',
    line: 'It chimes once, sharp on six o’clock. Inside the rim is a tiny tag: “G-07 expired. Spectacles inside.”',
    wants: 'The handbell has struck six, and nobody has come. It would like something for the vestry door, and it would like it to be a mystery.',
    size: [68, 84],
    art: (
      <>
        <Shown>
          <path d="M12 10l-6-4M56 10l6-4M10 22l-7-1M58 22l7-1" stroke="#ffc93c" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M10 68h48v16H10z" fill="#fbf8f1" stroke="#8a5a2b" strokeWidth="1.5" />
          <Lettering x={34} y={79} size={9} fill="#2a35a0">18:00</Lettering>
        </Shown>
        <Part open="rotate(-14deg) translate(2px, -8px)" at="34px 20px">
          <path d="M30 4h8v24h-8z" fill="#7c3f22" />
          <path d="M30 4h3v24h-3z" fill="#c47a48" />
          <ellipse cx="34" cy="4" rx="5" ry="3" fill="#4a2110" />
          <path d="M27 25h14v5H27z" fill="#c98a1b" />
          <path d="M26 30c-10 2-15 16-20 34h56c-5-18-10-32-20-34z" fill="#d99a26" />
          <path d="M26 30c-10 2-15 16-20 34h12c3-16 7-28 12-34z" fill="#ffe08a" />
          <path d="M42 30c5 6 9 18 12 34h8c-5-18-10-32-20-34z" fill="#9a6412" />
          <ellipse cx="34" cy="64" rx="28" ry="5" fill="#7a4c0c" />
          <circle cx="34" cy="66" r="5" fill="#c5cfcb" />
          <circle cx="32.5" cy="64.5" r="1.8" fill="#fff" />
        </Part>
      </>
    ),
  },
  'cobbletrack-laneslip-2028': {
    name: 'A twine-tied parcel of books from Brimswold',
    sound: 'wood',
    line: 'Three large-print mysteries, tied in brown twine. Tucked under the knot is a laminated route card—and no ginger biscuits.',
    wants: 'The parcel is tied up and ready to go. It only wants somebody to say when it is six o’clock.',
    size: [78, 76],
    art: (
      <>
        <Shown>
          <path d="M12-10h54v34H12z" fill="#e6f5ee" stroke="#189370" strokeWidth="1.8" />
          <Lettering x={39} y={5} size={8.5} fill="#125943">LOCAL</Lettering>
          <Lettering x={39} y={16} size={8} fill="#125943">0 OUT</Lettering>
        </Shown>
        <path d="M4 52h70v22H4z" fill="#2f55c4" />
        <path d="M4 52h14v22H4z" fill="#1e388a" />
        <path d="M58 55h14v16H58z" fill="#fbf8f1" />
        <path d="M7 32h64v20H7z" fill="#c94a3c" />
        <path d="M7 32h13v20H7z" fill="#8f2d22" />
        <path d="M56 35h13v14H56z" fill="#fbf8f1" />
        <Part open="translate(0px, -12px) rotate(-5deg)" at="39px 22px">
          <path d="M10 14h58v18H10z" fill="#189370" />
          <path d="M10 14h12v18H10z" fill="#0f664d" />
          <path d="M54 17h12v12H54z" fill="#fbf8f1" />
          <path d="M36 14h6v60h-6z" fill="#d9966a" />
          <path d="M39 14c-8-10-16-4-10 2M39 14c8-10 16-4 10 2" fill="none" stroke="#d9966a" strokeWidth="3" strokeLinecap="round" />
        </Part>
        <Gone>
          <path d="M48 40h22v14H48z" fill="#fbf8f1" stroke="#8a5a2b" strokeWidth="1.2" />
          <path d="M52 45h14M52 49h9" stroke="#5d6a66" strokeWidth="1.5" />
        </Gone>
      </>
    ),
  },
  'cisternwick-weirtally-2028': {
    name: 'A warm-pool thermometer from Keldstowe',
    sound: 'spark',
    line: 'The shiny AV9 sticker peels back at the corner. Underneath it says AV-4B, and the water is still thirty-four and a half.',
    wants: 'The thermometer has done the water, and it was the same as last time. It would like to try something that goes in the post.',
    size: [72, 86],
    art: (
      <>
        <path d="M8 10h56v72H8z" fill="#189370" />
        <path d="M8 10h10v72H8z" fill="#5fc27c" />
        <path d="M56 10h8v72h-8z" fill="#0f664d" />
        <path d="M16 18h40v22H16z" fill="#12343f" />
        <Lettering x={36} y={33} size={11} fill="#ffe08a">34.5°</Lettering>
        <path d="M16 48h40v24H16z" fill="#97a19d" stroke="#27302d" strokeWidth="1.5" />
        <Shown>
          <Lettering x={36} y={64} size={9.5} fill="#121615">AV-4B</Lettering>
          <path d="M4 4l6 4M68 4l-6 4M36 0v6" stroke="#ffc93c" strokeWidth="2.4" strokeLinecap="round" />
        </Shown>
        <Part open="translate(14px, -10px) rotate(18deg)" at="56px 48px">
          <path d="M16 48h40v24H16z" fill="#fbf8f1" stroke="#2f55c4" strokeWidth="1.6" />
          <Lettering x={36} y={64} size={10} fill="#2f55c4">AV9</Lettering>
        </Part>
      </>
    ),
  },
  'brimwick-pouchtally-2028': {
    name: 'Yellow pouch W-114 from Tarnstowe',
    sound: 'soft',
    line: 'You slip out the reversible card. There is no name on the plastic, only a barcode, a USB stick and one wrapped peppermint.',
    wants: 'The pouch has a peppermint in it, and it worries about the heat. It would like somebody with a number.',
    size: [84, 72],
    art: (
      <>
        <Shown>
          <path d="M20-10h44v26H20z" fill="#fbf8f1" stroke="#5d6a66" strokeWidth="1.5" />
          <Lettering x={42} y={3} size={7.5} fill="#125943">0 NAMES</Lettering>
          <Lettering x={42} y={12} size={7} fill="#2f55c4">W-114</Lettering>
          <circle cx="70" cy="4" r="6" fill="#ff8fb3" stroke="#fff" strokeWidth="1.5" />
          <path d="M62 4l3-3v6zM78 4l-3-3v6z" fill="#ffd0e0" />
        </Shown>
        <path d="M6 16h72v52H6z" fill="#e8a51e" />
        <path d="M6 16h10v52H6z" fill="#ffd95a" />
        <path d="M70 16h8v52h-8z" fill="#b8780b" />
        <Part open="scaleY(-0.55)" at="42px 16px">
          <path d="M6 16h72l-6 18H12z" fill="#ffc93c" stroke="#b8780b" strokeWidth="1.4" />
        </Part>
        <path d="M16 38h52v14H16z" fill="#fbf8f1" stroke="#8a5a2b" strokeWidth="1.3" />
        <Gone>
          <path d="M22 43h28M22 48h20" stroke="#5d6a66" strokeWidth="1.6" />
        </Gone>
        <Shown>
          <Lettering x={42} y={48} size={7.5} fill="#121615">LOCAL ONLY</Lettering>
        </Shown>
        <path d="M16 56h26v8H16z" fill="#fbf8f1" />
        <path d="M19 57v6M22 57v6M26 57v6M29 57v6M33 57v6M37 57v6" stroke="#121615" strokeWidth="1.3" />
        <Lettering x={58} y={63} size={8} fill="#3a2606">W-114</Lettering>
      </>
    ),
  },
  'whinshaw-spokeward-2028': {
    name: 'The 4G failover router from Whinshaw Depot',
    sound: 'spark',
    line: 'The green light blinks from fibre to standby. At 03:18 the encrypted bundle slips home to the safe, and nobody wakes Nora.',
    wants: 'The router is up at 03:18 anyway. It would like some sums to check until the morning.',
    size: [84, 78],
    art: (
      <>
        <path d="M18 40V10M66 40V10" stroke="#27302d" strokeWidth="4" strokeLinecap="round" />
        <circle cx="18" cy="9" r="3.5" fill="#5d6a66" />
        <circle cx="66" cy="9" r="3.5" fill="#5d6a66" />
        <Shown>
          <path d="M11 6c-3 2-3 6 0 8M25 6c3 2 3 6 0 8M59 6c-3 2-3 6 0 8M73 6c3 2 3 6 0 8" stroke="#3cffd0" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M22-6h40v24H22z" fill="#e6f5ee" stroke="#189370" strokeWidth="1.6" />
          <Lettering x={42} y={5} size={7.5} fill="#125943">SIM-02</Lettering>
          <Lettering x={42} y={14} size={7} fill="#2a35a0">03:18 OK</Lettering>
        </Shown>
        <path d="M6 38h72v34H6z" fill="#3f4a55" />
        <path d="M6 38h10v34H6z" fill="#74818f" />
        <path d="M70 38h8v34h-8z" fill="#232b33" />
        <path d="M14 45h56v12H14z" fill="#121615" />
        <Gone>
          <circle cx="24" cy="51" r="3" fill="#ff8a5c" />
          <circle cx="36" cy="51" r="3" fill="#5d6a66" />
          <circle cx="48" cy="51" r="3" fill="#5d6a66" />
        </Gone>
        <Shown>
          <circle cx="24" cy="51" r="3" fill="#5d6a66" />
          <circle cx="36" cy="51" r="3" fill="#3cffd0" />
          <circle cx="48" cy="51" r="3" fill="#ffd95a" />
        </Shown>
        <path d="M16 61h52v8H16z" fill="#fbf8f1" />
        <Lettering x={42} y={67.5} size={7.5} fill="#121615">198.51.100.44</Lettering>
      </>
    ),
  },
  'oatshaw-cofferwick-2028': {
    name: 'Mr Marmot’s passbook from Oatshaw Credit Union',
    sound: 'wood',
    line: 'Inside the front cover it says £9,999 and “UAT-SEED-14”. Tucked behind the blotting paper are four thousand Class B votes nobody mentioned.',
    wants: 'The passbook does not like to be left alone at night. It would like somebody who stays up, with a small green light on.',
    size: [74, 86],
    art: (
      <>
        <Shown>
          <g transform="translate(4 -8) rotate(6 37 12)">
            <path d="M10 0h54v28H10z" fill="#fff0c9" stroke="#c1121f" strokeWidth="1.6" />
            <Lettering x={37} y={11} size={7.5} fill="#a80f1b">CLASS B</Lettering>
            <Lettering x={37} y={21} size={8} fill="#121615">80% VOTES</Lettering>
          </g>
        </Shown>
        <path d="M8 14h58v70H8z" fill="#fbf8f1" stroke="#8a5a2b" strokeWidth="1.5" />
        <Lettering x={41} y={36} size={8.5} fill="#125943">£9,999</Lettering>
        <Lettering x={41} y={49} size={7} fill="#3f4a55">MARMOT</Lettering>
        <Lettering x={41} y={62} size={6.5} fill="#2a35a0">UAT-14</Lettering>
        <Part open="scaleX(-0.24)" at="8px 49px">
          <path d="M8 14h58v70H8z" fill="#189370" />
          <path d="M8 14h8v70H8z" fill="#0f664d" />
          <path d="M16 14h50v3H19v67h-3z" fill="#5fc27c" />
          <path d="M22 28h36v20H22z" fill="#fbf8f1" />
          <Lettering x={40} y={37} size={6.5} fill="#121615">OATSHAW</Lettering>
          <Lettering x={40} y={45} size={6} fill="#189370">000014</Lettering>
          <path d="M24 58h32v3H24zM28 66h24v3H28z" fill="#ffd95a" />
        </Part>
      </>
    ),
  },
  'marrowbeck-cradlebell-2028': {
    name: 'The red pendant hub from Marrowbeck',
    sound: 'bell',
    line: 'You slide the SIM tray open. Inside sits a CrossFell roaming card, a signed v3.1.4 stamp and no EU-West wire at all.',
    wants: 'The hub answers everybody at once. It would like to meet somebody who hears both sides first.',
    size: [84, 80],
    art: (
      <>
        <path d="M64 30V8" stroke="#27302d" strokeWidth="4" strokeLinecap="round" />
        <circle cx="64" cy="7" r="3.5" fill="#5d6a66" />
        <Shown>
          <path d="M56 5c-3 2-3 6 0 8M72 5c3 2 3 6 0 8" stroke="#3cffd0" strokeWidth="2" fill="none" strokeLinecap="round" />
          <g transform="translate(8 -10)">
            <path d="M6 0h44v24H6z" fill="#e6f5ee" stroke="#189370" strokeWidth="1.6" />
            <Lettering x={28} y={10} size={7.5} fill="#125943">ROAM SIM</Lettering>
            <Lettering x={28} y={19} size={7} fill="#2a35a0">v3.1.4 OK</Lettering>
          </g>
        </Shown>
        <path d="M8 28h68l4 46H4z" fill="#fbf8f1" stroke="#8a5a2b" strokeWidth="1.6" />
        <path d="M14 34h56M14 39h56" stroke="#c5cfcb" strokeWidth="1.8" />
        <circle cx="34" cy="56" r="13" fill="#c1121f" />
        <circle cx="34" cy="56" r="10" fill="#e02936" />
        <Lettering x={34} y={59} size={8} fill="#fff">11s</Lettering>
        <Part open="translateX(12px)" at="62px 56px">
          <path d="M52 46h22v20H52z" fill="#ffd95a" stroke="#7a520a" strokeWidth="1.4" />
          <Gone><Lettering x={63} y={59} size={6.5} fill="#3a2606">SIM</Lettering></Gone>
          <Shown><Lettering x={63} y={59} size={6} fill="#125943">ROAM</Lettering></Shown>
        </Part>
      </>
    ),
  },
  'hawkerby-awning-2029': {
    name: 'The jar from the counter at Dolliphant’s',
    sound: 'tick',
    line: 'The lid comes off, and one of them is yours. It says 49 at both ends. You have checked the middle.',
    wants: 'The jar says the same thing all the way through. It would like somebody slow enough to check.',
    size: [68, 88],
    art: (
      <>
        <path d="M8 24h52l4 8v50l-6 6H10l-6-6V32z" fill="#bfe3ea" />
        {[12, 24, 45].map((x) => (
          <React.Fragment key={x}>
            <path d={`M${x} 36h9v46h-9z`} fill="#ff8fb4" /><path d={`M${x + 6} 36h3v46h-3z`} fill="#d9527f" />
            <ellipse cx={x + 4.5} cy="36" rx="4.5" ry="2.6" fill="#fffaf0" />
          </React.Fragment>
        ))}
        <Part open="translateY(-30px) rotate(5deg)" at="38px 60px">
          <path d="M33 38h11v42H33z" fill="#ff8fb4" /><path d="M33 38h3v42h-3z" fill="#ffc4d8" /><path d="M41 38h3v42h-3z" fill="#d9527f" />
          <circle cx="38.5" cy="36" r="9" fill="#d9527f" /><circle cx="38.5" cy="36" r="7.4" fill="#fffaf0" />
          <Lettering x={38.5} y={39.2} size={9} fill="#a3123f">49</Lettering>
        </Part>
        <path d="M4 32h6v50l-6-2z" fill="#fff" opacity="0.75" />
        <path d="M10 56h48v20H10z" fill="#fffaf0" /><path d="M10 73h48v3H10z" fill="#dcd5c4" />
        <Lettering x={34} y={71} size={15} fill="#a3123f">49p</Lettering>
        <Part open="translate(12px, -14px) rotate(24deg)" at="60px 20px">
          <path d="M6 12h56v13H6z" fill="#c98a1b" /><path d="M6 12h56v4H6z" fill="#ffd95a" />
          <path d="M28 5h12v7H28z" fill="#c98a1b" /><path d="M28 5h12v3H28z" fill="#ffd95a" />
        </Part>
      </>
    ),
  },
  'woldshire-mootfolio-2028': {
    name: 'Malcolm’s green-ink table box from Briggstowe',
    sound: 'wood',
    line: 'The divider stays shut between A and B. Out from the middle slot slides one signed sheet: six feet of leylandii, and not a word from either side’s notes.',
    wants: 'The box has heard both sides, and it may not repeat a word. It would like somebody to call if it all gets too much.',
    size: [86, 82],
    art: (
      <>
        <Part open="translateY(-22px)" at="43px 34px">
          <path d="M18 14h50v30H18z" fill="#fffaf0" stroke="#189370" strokeWidth="1.6" />
          <Lettering x={43} y={26} size={7.5} fill="#125943">HEDGE: 6 FT</Lettering>
          <Lettering x={43} y={36} size={7} fill="#2a35a0">SIGNED #412</Lettering>
        </Part>
        <path d="M4 30h78v48H4z" fill="#8a4a26" />
        <path d="M4 30h78v4H4z" fill="#c47a48" />
        <path d="M8 36h31v38H8z" fill="#2f55c4" />
        <path d="M47 36h31v38H47z" fill="#189370" />
        <path d="M39 30h8v48h-8z" fill="#4a2110" />
        <path d="M14 44h19v16H14zM53 44h19v16H53z" fill="#fbf8f1" />
        <Lettering x={23.5} y={55.5} size={10} fill="#121615">A</Lettering>
        <Lettering x={62.5} y={55.5} size={10} fill="#121615">B</Lettering>
        <path d="M18 66h11v4H18zM57 66h11v4H57z" fill="#ffd95a" />
        <Shown>
          <path d="M10 74h66v6H10z" fill="#125943" />
          <Lettering x={43} y={79.2} size={6.5} fill="#e6f5ee">CAUCUS RLS LOCKED</Lettering>
        </Shown>
      </>
    ),
  },
  'glimhurst-peeper-2029': {
    name: 'A small velvet box from Quince Row',
    sound: 'tick',
    line: 'The lid goes up, and it looks at you. There is a crumb at seven o’clock. You would know him anywhere.',
    wants: 'The box has been looking at the inside of its own lid. It would like somebody who will look back.',
    size: [78, 82],
    art: (
      <>
        <Shown>
          <path d="M9 0h60l5 5v43H4V5z" fill="#1c2766" />
          <path d="M12 5h54l3 3v38H9V8z" fill="#fffaf0" /><path d="M66 5l3 3v38h-6V5z" fill="#dcd5c4" />
          <Lettering x={39} y={13} size={6.5} fill="#8a4a26">GIMLETT’S</Lettering>
        </Shown>
        <Part open="translateY(-6px) scale(0.86)" shut="translateY(12px) scale(0.86)" at="39px 38px">
          <circle cx="40" cy="39" r="18" fill="#97a19d" /><circle cx="39" cy="38" r="17.5" fill="#fbf8f1" />
          <path d="M25 30c-3 4-3 9-1 13M54 31c3 5 3 9 1 14" stroke="#e58a8a" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <circle cx="39" cy="38" r="10.5" fill="#3f5f57" /><circle cx="39" cy="38" r="9" fill="#8fb3a3" />
          <path d="M39 29v18M30 38h18M32.6 31.6l12.8 12.8M45.4 31.6L32.6 44.4" stroke="#5f877a" strokeWidth="1.4" />
          <circle cx="39" cy="38" r="4.6" fill="#121615" />
          <circle cx="34.6" cy="44" r="1.9" fill="#8a4a26" />
          <circle cx="34.5" cy="33" r="2.6" fill="#fff" />
        </Part>
        <path d="M4 48h70v28l-5 6H9l-5-6z" fill="#2f55c4" /><path d="M68 48h6v28l-5 6h-7z" fill="#1c2766" />
        <path d="M4 48h70v4H4z" fill="#7f9bf0" />
        <Gone>
          <path d="M9 24h60l5 6v20H4V30z" fill="#2f55c4" /><path d="M66 24h3l5 6v20h-6z" fill="#1c2766" />
          <path d="M9 24h60l3 4H6z" fill="#7f9bf0" /><path d="M4 48h70v2.5H4z" fill="#1c2766" />
        </Gone>
        <path d="M33 47h12v9l-3 3h-6l-3-3z" fill="#c98a1b" /><path d="M33 47h12v3H33z" fill="#ffd95a" /><circle cx="39" cy="54" r="1.6" fill="#121615" />
      </>
    ),
  },
  'wragthorpe-thrice-2029': {
    name: 'A small brown bear from Chipping Thrawl',
    sound: 'wood',
    line: 'You clear your throat, and the paddle goes up. Say nothing else, or he will have the shelf.',
    wants: 'The bear has never been outbid, and he would like to know if he can be outstared.',
    size: [80, 86],
    art: (
      <>
        <Part open="translateY(-5px)" shut="translateY(8px)" at="60px 40px">
          <path d="M57 26h5v34h-5z" fill="#c47a48" /><path d="M60 26h2v34h-2z" fill="#8a4a26" />
          <circle cx="60" cy="16" r="14" fill="#c5cfcb" /><circle cx="59.4" cy="15.4" r="13" fill="#fffaf0" />
          <Lettering x={59.4} y={22} size={18} fill="#a3123f">9</Lettering>
          <path d="M44 62c2-10 8-16 14-16 7 0 8 7 5 13l-7 15H44z" fill="#8a4a26" /><path d="M58 46c7 0 8 7 5 13l-7 15h-5c6-9 10-20 7-28z" fill="#6b3518" />
        </Part>
        <path d="M10 80c-2-20 6-34 21-34s24 14 22 34z" fill="#8a4a26" /><path d="M38 48c11 5 17 17 15 32H42c4-12 2-24-4-32z" fill="#6b3518" />
        <circle cx="17" cy="16" r="8" fill="#8a4a26" /><circle cx="45" cy="16" r="8" fill="#6b3518" /><circle cx="17.5" cy="17" r="4" fill="#ffc4a3" /><circle cx="44.5" cy="17" r="4" fill="#d99a78" />
        <circle cx="31" cy="30" r="20" fill="#a85f34" /><path d="M42 13.3a20 20 0 0 1-9 36.6c12-8 15-24 9-36.6z" fill="#8a4a26" />
        <ellipse cx="31" cy="38" rx="10" ry="8" fill="#ffe3c2" /><path d="M26 33.5c2-2 8-2 10 0 0 3-3 5-5 5s-5-2-5-5z" fill="#121615" />
        <path d="M31 38v3M31 41c-1.5 2-4 2-5 .5M31 41c1.5 2 4 2 5 .5" stroke="#121615" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <circle cx="22.5" cy="27" r="2.8" fill="#121615" /><circle cx="39.5" cy="27" r="2.8" fill="#121615" /><circle cx="21.7" cy="26" r="1" fill="#fff" /><circle cx="38.7" cy="26" r="1" fill="#fff" />
        <path d="M17 56h28v13H17z" fill="#fffaf0" stroke="#c98a1b" strokeWidth="1.2" />
        <Gone><Lettering x={31} y={65.2} size={7} fill="#3a2606">LOT 61</Lettering></Gone>
        <Shown><Lettering x={31} y={65.2} size={7} fill="#a3123f">SOLD?</Lettering></Shown>
        <path d="M4 78h72v8H4z" fill="#c98a1b" /><path d="M4 78h72v2.5H4z" fill="#ffd95a" />
      </>
    ),
  },
  'pellowby-homeward-2029': {
    name: 'A tobacco tin from Tenter Lane',
    sound: 'metal',
    line: 'The lid comes off, and there is one tag inside, for a grey sock. It has gone home. This time it stayed there.',
    wants: 'The tobacco tin has no tobacco in it. It would like to meet somebody else who is not what it says on the lid.',
    size: [84, 74],
    art: (
      <>
        <Shown>
          <path d="M8 34h68v14H8z" fill="#3a2606" /><path d="M12 36h60v10H12z" fill="#6b3518" />
          <path d="M24 12h32l8 8-8 8H24z" fill="#c9bd9d" /><path d="M22 10h32l8 8-8 8H22z" fill="#fffaf0" /><circle cx="55" cy="18" r="2.2" fill="#3a2606" />
          <Lettering x={37} y={21.6} size={10} fill="#a3123f">2207</Lettering>
          <path d="M57 18c10-8 14 2 8 10s-4 12 2 12" fill="none" stroke="#c98a1b" strokeWidth="1.6" strokeLinecap="round" />
        </Shown>
        <Part open="translate(6px, -4px) rotate(-14deg) translateY(-26px)" shut="none" at="8px 40px">
          <path d="M9 26h66l5 5v11H4V31z" fill="#1f6f57" /><path d="M66 26h9l5 5v11H70z" fill="#125943" />
          <path d="M9 26h66l3 3H6z" fill="#7fd0b4" /><path d="M4 39h76v3H4z" fill="#c98a1b" />
        </Part>
        <path d="M4 42h76v22l-6 8H10l-6-8z" fill="#1f6f57" /><path d="M70 42h10v22l-6 8h-8z" fill="#125943" /><path d="M4 42h76v2.5H4z" fill="#ffd95a" />
        <path d="M15 47h54v19H15z" fill="#c98a1b" /><path d="M17 49h50v15H17z" fill="#fff3d6" />
        <Lettering x={42} y={56} size={6.6} fill="#125943">READY RUBBED</Lettering>
        <path d="M24 60h36" stroke="#c98a1b" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M10 46v16" stroke="#7fd0b4" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  'tattlesea-evensheet-2030': {
    name: 'A cough sweet tin from Chapel Row',
    sound: 'metal',
    line: 'The lid comes up, and there are eleven small e’s inside. You could write “sleeplessness” twice. After that you would have to go to bed.',
    wants: 'The cough sweet tin has eleven of something small. It would like to compare lids.',
    size: [88, 70],
    art: (
      <>
        <Shown>
          <path d="M8 34h72v12H8z" fill="#3a2606" /><path d="M12 36h64v10H12z" fill="#7a4a1e" />
          {[[17, 0], [31, -8], [45, 6], [59, -5], [71, 10]].map(([x, turn]) => (
            <g key={x} transform={`rotate(${turn} ${x} 26)`}>
              <path d={`M${x - 6} 18h12v24h-12z`} fill="#5d6672" /><path d={`M${x - 6} 18h12v13h-12z`} fill="#c3cbd6" /><path d={`M${x - 6} 18h12v2h-12z`} fill="#fff" />
              <Lettering x={x} y={29} size={11} fill="#22303f">e</Lettering>
            </g>
          ))}
        </Shown>
        <Part open="translate(4px, -6px) rotate(-11deg) translateY(-22px)" shut="none" at="8px 40px">
          <path d="M10 26h68l6 6v10H4V32z" fill="#a3123f" /><path d="M10 26h68l3 3H7z" fill="#f08aa6" /><path d="M4 39h80v3H4z" fill="#c98a1b" />
        </Part>
        <path d="M4 42h80v18q0 8-8 8H12q-8 0-8-8z" fill="#a3123f" /><path d="M74 42h10v18q0 8-8 8h-6q4-2 4-8z" fill="#7a0c2e" /><path d="M4 42h80v2.5H4z" fill="#ffd95a" />
        <path d="M14 47h60v17H14z" fill="#c98a1b" /><path d="M16 49h56v13H16z" fill="#fff3d6" />
        <Lettering x={44} y={57.8} size={6.6} fill="#a3123f">COUGH SWEETS</Lettering>
        <path d="M9.5 47v14" stroke="#f08aa6" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  'nowthwaite-everstile-2031': {
    name: 'A bus ticket from the 14:10',
    sound: 'tick',
    line: 'The driver punches it, twice a day, for whoever gets on. It is good for a return, and it does not say from where.',
    wants: 'The ticket has only ever been asked about luggage. It would like somebody to sit next to, even if they take up two seats.',
    size: [92, 66],
    art: (
      <>
        <path d="M6 10h80v8a5 5 0 0 0 0 10v30H6V28a5 5 0 0 0 0-10z" fill="#c98a1b" />
        <path d="M4 7h80v8a5 5 0 0 0 0 10v30H4V25a5 5 0 0 0 0-10z" fill="#ffd95a" />
        <path d="M10 12h68v11H10z" fill="#1f6f57" /><Lettering x={44} y={20.4} size={7.6} fill="#fffaf0">SKIRROWDALE</Lettering>
        <Lettering x={44} y={34} size={8.4} fill="#3a2606">NOWTHWAITE</Lettering>
        <path d="M10 38h68" stroke="#c98a1b" strokeWidth="1.4" strokeDasharray="3 2.4" />
        <Lettering x={26} y={49} size={7.4} fill="#a3123f">14:10</Lettering>
        <Gone><Lettering x={61} y={49} size={7.4} fill="#3a2606">SINGLE</Lettering></Gone>
        <Shown>
          <Lettering x={61} y={49} size={7.4} fill="#3a2606">RETURN</Lettering>
          <circle cx="42.6" cy="46.4" r="3.4" fill="#3a2606" />
        </Shown>
        <Part open="translate(4px, 12px) rotate(12deg)" shut="none" at="42px 46px">
          <circle cx="42.6" cy="46.4" r="3.4" fill="#fff3d6" stroke="#c98a1b" strokeWidth="1" />
        </Part>
      </>
    ),
  },
  'tabwhistle-beginners-2029': {
    name: 'The back half of Duchess',
    sound: 'soft',
    line: 'The sum is on the lining, above the tail, in borrowed pencil. It comes to Hubert.',
    wants: 'The back half has never seen where it is going. It would like an outing, and to be told about it afterwards.',
    size: [92, 84],
    art: (
      <>
        <path d="M80 24c10-4 13 6 9 15-3 8 2 13-2 22-6-2-10-9-8-17 1-7 2-11-3-13z" fill="#7a1a30" />
        <path d="M79 23c9-3 11 5 8 13-3 8 1 13-2 21-5-3-7-9-5-16 1-6 1-11-3-13z" fill="#f0708a" />
        <path d="M81 29l6 3M82 37l5 1M80 45l6 1M82 52l4 1" stroke="#7a1a30" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M14 48h20v26H14zM52 48h22v26H52z" fill="#97a9b5" />
        <path d="M14 48h13v26H14zM52 48h14v26H52z" fill="#cfd9e2" />
        <path d="M15 60c5 2 12 2 18 0M53 60c6 2 13 2 20 0" stroke="#74818f" strokeWidth="1.5" fill="none" />
        <path d="M11 72h26l3 12H8zM49 72h28l3 12H46z" fill="#27302d" /><path d="M14 74h7l-1 8h-8zM52 74h7l-1 8h-8z" fill="#5c6a66" />
        <path d="M6 14c14-12 62-14 74 4 8 14 5 36-4 44-18 8-52 8-68 0-6-12-8-36-2-48z" fill="#74818f" />
        <Shown>
          <path d="M10 14c14-9 52-10 64 1 6 12 5 31-1 41-16 6-46 6-60 0-6-12-7-31-3-42z" fill="#f5e6c4" />
          <path d="M10 14c14-9 52-10 64 1l1 5C60 10 26 10 9 19z" fill="#d9c394" />
          <Lettering x={43} y={24} size={8.6} fill="#4a5560">£22,630</Lettering>
          <Lettering x={43} y={33} size={8.6} fill="#4a5560">£21,290</Lettering>
          <path d="M23 36h40" stroke="#4a5560" strokeWidth="1.4" />
          <Lettering x={43} y={45} size={8.6} fill="#4a5560">£1,340</Lettering>
          <Lettering x={43} y={55} size={8.6} fill="#a3123f">HUBERT</Lettering>
        </Shown>
        <Part open="translateY(-6px) scaleY(-0.55)" at="42px 12px">
          <path d="M4 12c14-12 62-14 74 4 8 14 5 36-4 44-18 8-52 8-68 0-6-12-8-36-2-48z" fill="#cfd9e2" />
          <path d="M66 7c5 2 9 5 12 9 8 14 5 36-4 44-5 2-11 4-18 5 14-12 18-38 10-58z" fill="#97a9b5" />
          <path d="M4 12C10 7 21 3 33 2 21 8 12 16 9 28L2 32c0-8 0-15 2-20z" fill="#f2f6f9" />
          <path d="M22 20c7-4 15 0 14 7s-12 9-16 3c-2-4-1-8 2-10zM48 34c7-3 13 2 11 8s-11 6-13 0c-1-4 0-7 2-8zM54 12c5-2 9 2 7 6s-8 3-9 0c-1-3 0-5 2-6zM18 44c5-2 9 2 7 6s-8 3-9 0c-1-3 0-5 2-6z" fill="#8a5a2b" />
          <path d="M3 14c-3 13-2 33 3 45" stroke="#a3123f" strokeWidth="2.4" strokeDasharray="4 3" fill="none" />
        </Part>
      </>
    ),
  },
  'paperquip-groan-2030': {
    name: 'A cracker, with the right joke in it',
    sound: 'spark',
    line: 'It has the snowman in it this time. On the back of the slip, in ink, somebody has written a nine.',
    wants: 'The cracker has a joke in it, and nobody on the other end. It would like somebody with a bit that sticks out.',
    size: [104, 46],
    art: (
      <>
        <Shown>
          <path d="M20-5l66-4 2 27-66 4z" fill="#d9c394" />
          <path d="M20-7l66-4 2 27-66 4z" fill="#fbf8f1" />
          <Lettering x={53} y={0} size={6.4} fill="#4a5560">A SNOWMAN</Lettering>
          <Lettering x={54} y={7} size={6.4} fill="#4a5560">AND A VAMPIRE?</Lettering>
          <Lettering x={54} y={14} size={6.4} fill="#4a5560">FROSTBITE.</Lettering>
        </Shown>
        <Part open="translate(-13px, 13px) rotate(-7deg)" at="26px 24px">
          <path d="M22 18C14 16 7 11 1 5l2 5-3 4 3 4-3 5 3 4-3 5 3 4-2 6c6-6 13-11 21-13z" fill="#1f7a5c" />
          <path d="M22 18C14 16 7 11 1 5l2 5-3 4 3 4c7 1 13 2 19 2z" fill="#3fb489" />
          <path d="M21 21L5 16M21 26L5 31" stroke="#12523d" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M22 11c1-3 3-4 6-4h24l-3 5 4 5-4 6 4 5-4 6 3 6H28c-3 0-5-1-6-4 1-9 1-17 0-25z" fill="#c22347" />
          <path d="M22 11c1-3 3-4 6-4h24l-3 5 2 3H23z" fill="#f0708a" />
          <path d="M22 36c1 3 3 4 6 4h24l-3-6-26-1z" fill="#7a1a30" />
          <path d="M31 7h5v33h-5z" fill="#e7b93c" /><path d="M31 7h5v7h-5z" fill="#ffe9a3" />
          <path d="M20 16h4v15h-4z" fill="#ffe9a3" />
        </Part>
        <Part open="translate(13px, 13px) rotate(7deg)" at="78px 24px">
          <path d="M82 18c8-2 15-7 21-13l-2 5 3 4-3 4 3 5-3 4 3 5-3 4 2 6c-6-6-13-11-21-13z" fill="#1f7a5c" />
          <path d="M82 18c8-2 15-7 21-13l-2 5 3 4-3 4c-7 1-13 2-19 2z" fill="#3fb489" />
          <path d="M83 21l16-5M83 26l16 5" stroke="#12523d" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M82 11c-1-3-3-4-6-4H52l-3 5 4 5-4 6 4 5-4 6 3 6h24c3 0 5-1 6-4-1-9-1-17 0-25z" fill="#c22347" />
          <path d="M82 11c-1-3-3-4-6-4H52l-3 5 2 3h30z" fill="#f0708a" />
          <path d="M82 36c-1 3-3 4-6 4H52l-3-6 32-1z" fill="#7a1a30" />
          <path d="M68 7h5v33h-5z" fill="#e7b93c" /><path d="M68 7h5v7h-5z" fill="#ffe9a3" />
          <path d="M80 16h4v15h-4z" fill="#ffe9a3" />
        </Part>
      </>
    ),
  },
  'sockett-edgewise-2031': {
    name: 'Norfolk, the second one',
    sound: 'wood',
    line: 'It lifts out if you are careful. Underneath, in pencil, somebody has written “a bit large”. He was right.',
    wants: 'Norfolk has been posted, and it has been lost, and it has been kept. It has never been asked to a party.',
    size: [96, 70],
    art: (
      <>
        <path d="M4 6h90c2 0 2 1 2 2v60c0 1 0 2-2 2H4c-2 0-2-1-2-2V8c0-1 0-2 2-2z" fill="#7a4a26" />
        <path d="M3 3h90c2 0 2 1 2 2v60c0 1 0 2-2 2H3c-2 0-2-1-2-2V5c0-1 0-2 2-2z" fill="#c98f55" />
        <path d="M6 8h84v54H6z" fill="#6fb7d6" />
        <path d="M6 8h84v4H6z" fill="#4a8fb0" />
        <path d="M58 17q3-3 6 0t6 0 6 0M66 24q3-3 6 0t6 0 6 0" stroke="#d8f0fa" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M6 24c6 2 10 3 14 2l6 30 24 6H6z" fill="#f0d58a" />
        <path d="M18 50c10 3 22 6 30 5 7-1 12-5 19-6 5-1 9-1 13-2 0 6-3 11-6 15H20z" fill="#e79a7c" />
        <path d="M20 26l6 30" stroke="#a8763f" strokeWidth="1.2" />
        <g transform="translate(15 17)">
          <path d="M9 11C10 6 11 2 14 0.6C21 -1 28 -0.4 34 0.4C40 0.6 45 2 49 4C55 9 61 15 64 22C66 26 66.6 30 66 33C61 34 57 34 52 36C48 39 43 41 39 42C34 42 28 41 23 40C17 38 10 36 4 34C2 27 0 20 1 13C4 14 7 14 9 11z" fill="#4d2f18" />
          <path d="M9 11C10 6 11 2 14 0.6C21-1 28-0.4 34 0.4C40 0.6 45 2 49 4L48 7C36 3 24 3 15 4L11 14z" fill="#2f1b0d" />
          <Shown>
            <Lettering x={33} y={20} size={8} fill="#e8cfa8">A BIT</Lettering>
            <Lettering x={33} y={30} size={8} fill="#e8cfa8">LARGE</Lettering>
          </Shown>
        </g>
        <Part open="translate(5px, -30px) rotate(-7deg)" at="48px 38px">
          <g transform="translate(13 14)">
            <path d="M9 11C10 6 11 2 14 0.6C21 -1 28 -0.4 34 0.4C40 0.6 45 2 49 4C55 9 61 15 64 22C66 26 66.6 30 66 33C61 34 57 34 52 36C48 39 43 41 39 42C34 42 28 41 23 40C17 38 10 36 4 34C2 27 0 20 1 13C4 14 7 14 9 11z" transform="translate(1.4 4)" fill="#8a5a30" />
            <path d="M9 11C10 6 11 2 14 0.6C21 -1 28 -0.4 34 0.4C40 0.6 45 2 49 4C55 9 61 15 64 22C66 26 66.6 30 66 33C61 34 57 34 52 36C48 39 43 41 39 42C34 42 28 41 23 40C17 38 10 36 4 34C2 27 0 20 1 13C4 14 7 14 9 11z" transform="translate(.7 2)" fill="#e2b57c" />
            <path d="M9 11C10 6 11 2 14 0.6C21 -1 28 -0.4 34 0.4C40 0.6 45 2 49 4C55 9 61 15 64 22C66 26 66.6 30 66 33C61 34 57 34 52 36C48 39 43 41 39 42C34 42 28 41 23 40C17 38 10 36 4 34C2 27 0 20 1 13C4 14 7 14 9 11z" fill="#3fa06f" />
            <path d="M14 0.6C21-1 28-0.4 34 0.4C40 0.6 45 2 49 4C55 9 61 15 64 22L61 21C56 13 50 8 45 6C35 3 24 2 15 4L10 12L9 11C10 6 11 2 14 0.6z" fill="#86d3a5" />
            <path d="M44 15l5 4 7 3 6 5" stroke="#6fb7d6" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <Lettering x={32} y={29} size={9} fill="#fff">NORFOLK</Lettering>
            <circle cx="43" cy="15" r="2.4" fill="#ffe08a" />
          </g>
        </Part>
      </>
    ),
  },
  'rulebeck-turnup-2031': {
    name: 'Jethro Nabb’s tape measure',
    sound: 'metal',
    line: 'It pulls out as far as 42, where somebody has inked the 2 into a nought. It is very neat work.',
    wants: 'The tape measure goes up to sixty. It would like to show somebody who has not been that far.',
    size: [84, 72],
    art: (
      <>
        <Part shut="translate(-38px, 0)">
          <path d="M70 51h40v17H70z" fill="#c9a640" />
          <path d="M70 51h40v14H70z" fill="#ffe08a" />
          <path d="M70 51h40v3H70z" fill="#fff3c4" />
          <path d="M79 65v-6M85 65v-3M92 65v-3M99 65v-3M105 65v-6" stroke="#121615" strokeWidth="1.4" />
          <path d="M108 49h7v19h-7z" fill="#8f979c" />
          <path d="M108 49h3v19h-3z" fill="#dfe5e8" />
          <Shown>
            <Lettering x={92} y={61} size={10} fill="#2b3f9e">40</Lettering>
          </Shown>
        </Part>
        <path d="M40 4c20 0 35 15 35 34v28c0 3-2 5-5 5H40C20 71 5 57 5 38S20 4 40 4z" fill="#6b3518" />
        <path d="M38 2c20 0 35 15 35 34v28c0 3-2 5-5 5H38C18 69 3 55 3 36S18 2 38 2z" fill="#a85a2c" />
        <path d="M38 2C18 2 3 17 3 36c0 5 1 9 3 13C5 26 20 9 44 8c10 0 18 4 24 10C61 8 51 2 38 2z" fill="#d98a52" />
        <circle cx="38" cy="35" r="22" fill="none" stroke="#f3d3a4" strokeWidth="1.6" strokeDasharray="3.4 2.8" />
        <circle cx="39" cy="37" r="14" fill="#8a5f14" />
        <circle cx="38" cy="36" r="14" fill="#e7b93c" />
        <path d="M25 31a14 14 0 0 1 24-5L38 36z" fill="#ffe9a3" />
        <Part open="rotate(200deg)" at="38px 36px">
          <path d="M36.5 24h3v12h-3z" fill="#8a5f14" />
          <circle cx="38" cy="25" r="3.5" fill="#fbf8f1" />
          <circle cx="38" cy="25" r="3.5" fill="none" stroke="#8a5f14" strokeWidth="1.2" />
        </Part>
        <circle cx="38" cy="36" r="3" fill="#8a5f14" />
        <Lettering x={42} y={66} size={7} fill="#f3d3a4">J. NABB</Lettering>
      </>
    ),
  },
  'crimpstow-undercrust-2032': {
    name: 'The Great Alfonso’s hat',
    sound: 'soft',
    line: 'You count to five, and look. She has been standing there since four, with the ring on. She gives you a moment to think about it.',
    wants: 'There is somebody in the hat who can count to four. She has heard that there is more.',
    size: [86, 62],
    art: (
      <>
        <Part shut="translate(0px, 36px)">
          <path d="M66-24l-5-3c-1-7-8-10-14-7-6 2-6 9-8 15-5 6-16 8-24 14L-2 4c-2 3 0 6 3 6l19-1c9 6 27 7 36 1 8-6 11-17 8-27 0-3 1-5 2-7z" fill="#c3cdd6" />
          <path d="M64-25l-5-2c-1-6-7-9-13-6-5 2-5 9-7 14-5 7-16 9-24 15L1 3c-2 2-1 4 2 4l18-1c9 5 25 6 33 0 7-5 9-15 7-25 0-3 1-4 3-6z" fill="#fff" />
          <path d="M37-10C26-9 15-2 4 5c11 2 23 1 30-3 5-4 6-9 3-12z" fill="#dbe4ea" />
          <path d="M34-5C26-3 19 1 12 5M37 0c-6 2-11 4-16 6" stroke="#97a7b3" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M64-25l7 2-7 2z" fill="#f08a3c" />
          <circle cx="53" cy="-26" r="1.9" fill="#121615" />
          <path d="M40-17c6 5 15 6 21 2" stroke="#e02936" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <circle cx="54" cy="-6" r="5" fill="none" stroke="#8a5f14" strokeWidth="3.4" />
          <circle cx="54" cy="-6" r="5" fill="none" stroke="#ffc93c" strokeWidth="2.2" />
          <path d="M33 9v5M43 9v5" stroke="#e8786a" strokeWidth="2.4" strokeLinecap="round" />
        </Part>
        <path d="M14 12h58c-3 14-3 26-1 38H15c2-12 2-24-1-38z" fill="#1d2126" />
        <path d="M58 12h14c-3 14-3 26-1 38H58c2-12 2-24 0-38z" fill="#0c0e11" />
        <path d="M21 15h6c-1 10-1 18 0 24h-5c1-8 1-15-1-24z" fill="#59636d" />
        <ellipse cx="43" cy="12" rx="29" ry="4.5" fill="#3a424a" />
        <path d="M16 38h54l1 10H15z" fill="#8e1626" /><path d="M16 38h54v3H16z" fill="#d23a4c" />
        <path d="M0 50c0-6 8-6 16-3 14 4 40 4 54 0 8-3 16-3 16 3 0 8-18 12-43 12S0 58 0 50z" fill="#0c0e11" />
        <path d="M1 49c1-4 8-4 15-2 14 4 40 4 54 0 7-2 14-2 15 2-1 6-18 10-42 10S2 55 1 49z" fill="#2a3037" />
        <path d="M4 48c4-2 8-1 12 0 14 4 40 4 54 0 4-1 8-2 12 0" stroke="#6b7680" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </>
    ),
  },  'tarryfield-cobble-2032': {
    name: 'The hermit’s slate',
    sound: 'metal',
    line: 'A small grey stone comes out from behind it, and hums. It would like to know if you have fallen. You say that you are fine. It asks if there is anybody there with you.',
    wants: 'The slate has had a quiet few years. It would not mind being spoken to rudely.',
    size: [78, 58],
    art: (
      <>
        <Part shut="translate(0px, 34px)">
          <path d="M28 12C22-4 26-16 39-17M50 12c6-16 2-28-11-29" stroke="#8a5a2c" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M25 1c0-9 7-14 15-14s14 6 14 14c0 8-6 13-15 13S25 9 25 1z" fill="#56616b" />
          <path d="M27 0c0-7 6-11 13-11s12 5 12 11c0 7-5 10-13 10S27 7 27 0z" fill="#8b98a3" />
          <path d="M31-3c2-4 6-6 10-6" stroke="#d5dde3" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="40" cy="1" r="3.4" fill="#56616b" /><circle cx="40" cy=".6" r="2.4" fill="#e02936" />
          <path d="M18-6c-3 4-3 9 0 13M61-6c3 4 3 9 0 13M13-9c-5 6-5 13 0 19M66-9c5 6 5 13 0 19" stroke="#19a894" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </Part>
        <path d="M2 10h74a2 2 0 0 1 2 2v44a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2z" fill="#8a5a2c" />
        <path d="M2 10h74a2 2 0 0 1 2 2v3H0v-3a2 2 0 0 1 2-2z" fill="#c98d4e" />
        <path d="M7 17h64v34H7z" fill="#22292f" /><path d="M7 17h64v3H7z" fill="#0e1215" />
        <path d="M0 10l7 7M78 10l-7 7M0 58l7-7M78 58l-7-7" stroke="#5f3b18" strokeWidth="1.2" />
        <g stroke="#f4f6f5" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 40V27l7 13V27M28 27c-7 0-7 13 0 13s7-13 0-13M36 27h9M40.500 27v13" />
          <path d="M50 40V28l4 7 4-7v12M68 27h-6v13h6M62 33.500h5" />
        </g>
        <path d="M13 46c10-2 20 1 30-1" stroke="#f4f6f5" strokeWidth="1.400" fill="none" strokeLinecap="round" opacity=".5" />
      </>
    ),
  },
  'dunnockby-passingtrade-2033': {
    name: 'A teacake, not toasted',
    sound: 'soft',
    line: 'You ask it, quite pleasantly, if you might have some butter. Everybody comes out.',
    wants: 'The teacake has been rude to everybody, and they all answered back at once. It would like somebody who thinks it over first.',
    size: [88, 46],
    art: (
      <>
        <Part shut="scale(0.3)" at="44px 26px">
          {([[14, -20, '#a85a2c', '#fff'], [29, -15, '#8f979c', '#fff'], [44, -10, '#5f3b18', '#fff'], [59, -5, '#e7b93c', '#fff'], [74, 0, '#c9cfd2', '#6fb7d6']] as const).map(([x, y, hair, cap]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path d={`M-8 ${36 - y}V20c0-6 3-9 8-9s8 3 8 9V${36 - y}z`} fill="#22292f" />
              <path d={`M-4.500 ${36 - y}V18h9V${36 - y}z`} fill="#fbf8f1" />
              <circle r="8.500" cy="4" fill={hair} />
              <circle r="6.800" cy="6" fill="#ffd9bd" />
              <path d="M-7-1c0-7 14-7 14 0-4-2-10-2-14 0z" fill={cap} stroke="#8f979c" strokeWidth=".8" />
              <path d="M-4.600 3.400l3.400 1.500M4.600 3.400L1.200 4.900" stroke="#121615" strokeWidth="1.500" strokeLinecap="round" />
              <path d="M-2.200 10.600c1.400-1.200 3-1.200 4.400 0" stroke="#121615" strokeWidth="1.300" fill="none" strokeLinecap="round" />
            </g>
          ))}
        </Part>
        <path d="M0 35c0-4 88-4 88 0 0 6-20 11-44 11S0 41 0 35z" fill="#9aa7b0" />
        <path d="M0 34c0-5 88-5 88 0 0 5-20 9-44 9S0 39 0 34z" fill="#fbf8f1" />
        <path d="M12 34c0-3 64-3 64 0s-14 5-32 5-32-2-32-5z" fill="#d5dde3" />
        <path d="M4 33.500c4 5 20 7.500 40 7.500s36-2.500 40-7.500" stroke="#2b3f9e" strokeWidth="1.200" fill="none" />
        <path d="M14 27c0-13 13-21 30-21s30 8 30 21c0 7-9 10-30 10S14 34 14 27z" fill="#a8632c" />
        <path d="M16 24C17 13 29 7 44 7s27 6 28 17c-6 5-50 5-56 0z" fill="#d98a52" />
        <path d="M22 17c4-5 11-8 19-8" stroke="#f7cf9c" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M15 27c10 4 48 4 58 0" stroke="#f3d3a4" strokeWidth="2.400" fill="none" strokeLinecap="round" />
        <path d="M34 15h3v2h-3zM50 12h3v2h-3zM58 19h3v2h-3zM43 20h3v2h-3zM27 22h3v2h-3z" fill="#4d2f18" />
      </>
    ),
  },
  'quayle-lastout-2033': {
    name: 'The Finder’s hat',
    sound: 'soft',
    line: 'There is a biscuit tin under it, with two telephones inside. One of them is ringing. It says MOTHER. You put the hat back.',
    wants: 'The hat has fetched everybody out for the day. It would like to hear about one that got away.',
    size: [74, 88],
    art: (
      <>
        <path d="M21 63h11v14H21z" fill="#22292f" transform="rotate(-9 26 70)" />
        <path d="M22.500 65h8v9h-8z" fill="#8b98a3" transform="rotate(-9 26 70)" />
        <path d="M40 60h12v16H40z" fill="#22292f" transform="rotate(7 46 68)" />
        <path d="M41.500 62h9v11h-9z" fill="#7fe0c8" transform="rotate(7 46 68)" />
        <Shown>
          <path d="M56 55c4 1 7 4 8 8M57 49c7 1 12 6 14 13M35 57c-3 0-5 2-7 4" stroke="#19a894" strokeWidth="2" fill="none" strokeLinecap="round" />
        </Shown>
        <path d="M15 71h44v14a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2z" fill="#a51d2a" />
        <path d="M15 71h13v16H17a2 2 0 0 1-2-2z" fill="#d6404a" />
        <path d="M14 69h46v4H14z" fill="#e7b93c" /><path d="M14 72h46v1.500H14z" fill="#a87a1c" />
        <path d="M30 77h14v6H30z" fill="#f3d3a4" /><path d="M33 80h8" stroke="#8a5a2c" strokeWidth="1.400" strokeLinecap="round" />
        <Part shut="none" open="translate(0px, -34px) rotate(-7deg)" at="37px 84px">
          <path d="M37 22V2" stroke="#5f3b18" strokeWidth="2.400" strokeLinecap="round" />
          <path d="M38 2c8-4 12 5 23 1-4 4-4 7-1 11-9 2-14-5-22-1z" fill="#ef6c1a" />
          <path d="M38 9c8-4 13 3 21 1.500L60 14c-9 2-14-5-22-1z" fill="#b94a0b" />
          <path d="M14 80c2-18 1-38-2-56 8-5 42-5 50 0-3 18-4 38-2 56z" fill="#1f5a44" />
          <path d="M14 80c2-18 1-38-2-56 3-2 8-3 13-3.500-2 18-1 40 0 59.500z" fill="#3c8a6b" />
          <path d="M51 21c5 .6 9 1.600 11 3-3 18-4 38-2 56H49c2-19 3-40 2-59z" fill="#123c2d" />
          <path d="M12 24c8-5 42-5 50 0-8 4-42 4-50 0z" fill="#52a585" />
          <path d="M14.500 66h45l.3 9h-45.500z" fill="#ef6c1a" /><path d="M50 66h9.500l.3 9H50z" fill="#b94a0b" /><path d="M14.500 66h10v9H14.300z" fill="#ffa15c" />
          <path d="M0 80c0-5 9-7 14-5 8 4 38 4 46 0 5-2 14 0 14 5 0 5-16 8-37 8S0 85 0 80z" fill="#1f5a44" />
          <path d="M2 79c2-3 8-4 12-2 8 4 38 4 46 0 4-2 10-1 12 2" stroke="#52a585" strokeWidth="1.800" fill="none" strokeLinecap="round" />
          <path d="M20 32c-1 8 0 18 .5 27" stroke="#8fd0b5" strokeWidth="2.600" fill="none" strokeLinecap="round" opacity=".7" />
        </Part>
      </>
    ),
  },
  'ditchett-plainsay-2033': {
    name: 'The pike from over the fire',
    sound: 'wood',
    line: 'He weighed forty-one pounds when he was caught, and he has been this size ever since. There is a card behind him, in the Steward’s writing. It says that he is a sardine.',
    wants: 'The pike says that there used to be a great deal more of him. He would like somebody to go and look for the rest.',
    size: [92, 66],
    art: (
      <>
        <path d="M4 6a3 3 0 0 1 3-3h78a3 3 0 0 1 3 3v50H4z" fill="#5f3b18" />
        <path d="M4 6a3 3 0 0 1 3-3h78l-4 5H9v44l-5 4z" fill="#8a5a2c" />
        <path d="M9 8h74v44H9z" fill="#bfe3ea" /><path d="M9 36c12-5 22 2 36-2s26-3 38 0v18H9z" fill="#8cc7a6" />
        <path d="M9 45c14-3 30 2 44 0s22-2 30 0v7H9z" fill="#d9b877" />
        <path d="M18 48c-2-9 3-13 0-22M23 48c0-7-3-10 0-17M72 48c2-10-3-14 1-24M67 48c-1-6 2-9 0-14" stroke="#1f7a55" strokeWidth="2" fill="none" strokeLinecap="round" />
        <Shown>
          <path d="M33 11h27v12H33z" fill="#fffaf0" /><path d="M33 21.5h27V23H33z" fill="#d8cdb8" />
          <Lettering x={46.5} y={19.3} size={6}>SARDINE</Lettering>
        </Shown>
        <Part shut="none" open="translate(-3px, 5px) rotate(-9deg)" at="46px 30px">
          <path d="M35 30c5-5 14-5 19-.5l6-4.5v10l-6-4.2c-5 4.7-14 4.4-19-.8z" fill="#6d8796" />
          <path d="M35 30c5-5 14-5 19-.5-6-2-13-1.5-19 .5z" fill="#a9c0cb" />
          <path d="M37 32c5 3 12 3 17-1.2-5 1.6-11 2-17 1.2z" fill="#e9f1f4" />
          <circle cx="39" cy="29.4" r="1.4" fill="#fff" /><circle cx="38.8" cy="29.4" r=".7" fill="#121615" />
        </Part>
        <path d="M9 8h74v44H9z" fill="none" stroke="#3f2610" strokeWidth="1.5" />
        <Part shut="none" open="translate(0px, -40px)" at="46px 30px">
          <path d="M9 8h74v44H9z" fill="#fff" opacity=".16" /><path d="M16 50 40 10h9L25 50zM54 50l9-15h4l-9 15z" fill="#fff" opacity=".5" />
          <path d="M9 8h74v44H9z" fill="none" stroke="#e7b93c" strokeWidth="2" />
        </Part>
        <path d="M1 55h90v8a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3z" fill="#4a2c12" /><path d="M1 55h90v3H1z" fill="#8a5a2c" />
        <path d="M27 57.5h38v7H27z" fill="#e7b93c" /><path d="M27 63h38v1.5H27z" fill="#a87a1c" />
        <Lettering x={46} y={63} size={5.5}>PIKE 41 LB</Lettering>
      </>
    ),
  },
  'thrussell-placecard-2034': {
    name: 'The dish cover from Dudgeon Hall',
    sound: 'metal',
    line: 'You lift it. There is no dinner, only a place card in very neat handwriting. It says THE BUTLER. He has had it ready for nineteen years, in case anybody asked.',
    wants: 'The dish cover has laid the place, and nobody has said what time.',
    size: [92, 66],
    art: (
      <>
        <path d="M2 57h88c-3 6-14 9-44 9S5 63 2 57z" fill="#7f8f97" /><path d="M2 57h88c-1 2-3 3.500-6 4.500H8C5 60.500 3 59 2 57z" fill="#c4d0d5" />
        <path d="M2 57c0-4 20-6 44-6s44 2 44 6-20 5-44 5S2 61 2 57z" fill="#eef4f6" /><path d="M14 57c0-2.500 14-3.800 32-3.800S78 54.500 78 57s-14 3-32 3-32-.5-32-3z" fill="#c4d0d5" />
        <Shown>
          <path d="M20 38h52l3 18H17z" fill="#fffaf0" /><path d="M17 56h58l-1-3H18z" fill="#d8cdb8" /><path d="M20 38h52l.5 3h-53z" fill="#fff" />
          <Lettering x={46} y={50} size={7.500}>THE BUTLER</Lettering>
        </Shown>
        <Part shut="none" open="translate(4px, -46px) rotate(9deg)" at="46px 40px">
          <path d="M8 56c0-26 15-42 38-42s38 16 38 42z" fill="#a9b9c0" />
          <path d="M8 56c0-26 15-42 38-42-16 5-24 20-24 42z" fill="#dfe8eb" />
          <path d="M84 56c0-26-15-42-38-42 18 6 26 21 26 42z" fill="#71838c" />
          <path d="M19 46c1-13 7-22 17-26" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M66 28c4 5 6 11 7 18" stroke="#c4d0d5" strokeWidth="2.500" fill="none" strokeLinecap="round" />
          <path d="M5 53h82v5H5z" fill="#7f8f97" /><path d="M5 53h82v2H5z" fill="#eef4f6" />
          <path d="M42 9h8v6h-8z" fill="#7f8f97" /><circle cx="46" cy="6" r="5.500" fill="#c98a1b" /><circle cx="45" cy="5" r="4" fill="#ffc93c" /><circle cx="43.500" cy="3.500" r="1.300" fill="#fff" />
        </Part>
      </>
    ),
  },
  'dilworth-dropaline-2035': {
    name: 'The clock that everybody wanted',
    sound: 'tick',
    line: 'You open the front. There are three twenty-pound notes in it, and a plumber’s bill. Across the bill he has written, “No charge. Mind the candle.”',
    wants: 'The clock is expecting somebody between eight and one. It would like company that is used to waiting.',
    size: [70, 88],
    art: (
      <>
        <path d="M4 78h62v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#4a2c12" /><path d="M4 78h62v3H4z" fill="#a8632c" />
        <path d="M9 78V34C9 17 20 8 35 8s26 9 26 26v44z" fill="#8a4a26" />
        <path d="M9 78V34C9 17 20 8 35 8c-12 3-19 12-19 27v43z" fill="#c47a48" />
        <path d="M61 78V34C61 17 50 8 35 8c13 3 19 12 19 27v43z" fill="#5f3b18" />
        <path d="M29 8c0-8 12-8 12 0" stroke="#c98a1b" strokeWidth="3" fill="none" strokeLinecap="round" /><path d="M30 6.500c1-4 5-5 8-3" stroke="#ffe08a" strokeWidth="1.200" fill="none" strokeLinecap="round" />
        <Shown>
          <path d="M17 33c0-11 7-18 18-18s18 7 18 18v41H17z" fill="#2b1808" />
          <g transform="rotate(8 34 54)"><path d="M21 45h27v14H21z" fill="#6d4fa6" /><path d="M21 45h27v2.500H21z" fill="#b39be4" /></g>
          <g transform="rotate(-7 30 58)"><path d="M20 50h26v14H20z" fill="#5b3f8c" /><path d="M20 50h26v2.500H20z" fill="#9a7fd0" /><Lettering x={33} y={61} size={8} fill="#fff">£20</Lettering></g>
          <g transform="rotate(5 38 64)"><path d="M23 57h26v14H23z" fill="#7a5bb5" /><path d="M23 57h26v2.500H23z" fill="#c3aef0" /><Lettering x={36} y={68} size={8} fill="#fff">£20</Lettering></g>
          <g transform="translate(0 -3) rotate(-4 35 36)"><path d="M23 21h24v27H23z" fill="#fffaf0" /><path d="M23 45h24v3H23z" fill="#d8cdb8" /><path d="M26 26h12M26 30h17M26 34h14" stroke="#97a19d" strokeWidth="1.600" strokeLinecap="round" /><path d="M26 41l5-2 3 2.500 9-4" stroke="#c0392b" strokeWidth="2.200" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
        </Shown>
        <Part shut="none" open="translate(17px, 0px) scaleX(0.24)" at="53px 44px">
          <path d="M17 33c0-11 7-18 18-18s18 7 18 18v41H17z" fill="#a8632c" /><path d="M17 33c0-11 7-18 18-18-9 3-14 9-14 18v41h-4z" fill="#d98a52" />
          <circle cx="35" cy="35" r="16.500" fill="#c98a1b" /><circle cx="34.500" cy="34.500" r="15.500" fill="#ffc93c" /><circle cx="35" cy="35" r="13" fill="#fffaf0" />
          <path d="M35 24v3M35 43v3M24 35h3M43 35h3" stroke="#121615" strokeWidth="2" strokeLinecap="round" />
          <path d="M35 35l-5-5" stroke="#121615" strokeWidth="2.600" strokeLinecap="round" /><path d="M35 35l8.500-4" stroke="#121615" strokeWidth="1.800" strokeLinecap="round" /><circle cx="35" cy="35" r="1.800" fill="#c0392b" />
          <path d="M26 29c3-4 7-5.500 11-5" stroke="#fff" strokeWidth="2.500" fill="none" strokeLinecap="round" opacity=".9" />
          <path d="M24 57h22v13H24z" fill="#5f3b18" /><circle cx="35" cy="63" r="4.500" fill="#c98a1b" /><circle cx="34.300" cy="62.300" r="3.300" fill="#ffc93c" /><path d="M35 57v3" stroke="#ffe08a" strokeWidth="1.600" />
        </Part>
      </>
    ),
  },
  'friday-june-2031': {
    name: 'A tin with five in it',
    sound: 'metal',
    line: 'It is her second-best tin. She says it is only a loan, and that she will want it back full. On the inside of the lid, in pencil: “Read to the end.”',
    size: [88, 62],
    art: (
      <>
        <Shown>
          <path d="M8 30c0-6 16-10 36-10s36 4 36 10v8H8z" fill="#2b1808" />
          {[18, 31, 44, 57, 70].map((x, i) => (
            <g key={x} transform={`rotate(${i * 5 - 10} ${x} 28)`}>
              <circle cx={x} cy="27" r="9.5" fill="#a8632c" />
              <circle cx={x - 0.6} cy="26.200" r="8.5" fill="#e0a35c" />
              <path d={`M${x - 4} 23h.1M${x + 2} 22h.1M${x - 1} 27h.1M${x + 4} 27h.1`} stroke="#8a4a26" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          ))}
        </Shown>
        <path d="M6 30h76v24c0 5-17 8-38 8S6 59 6 54z" fill="#5b3f8c" />
        <path d="M6 30h20v29C14 58 6 56 6 54z" fill="#8a6bc4" />
        <path d="M68 30h14v24c0 2-5 4-14 5.500z" fill="#3f2a68" />
        <path d="M6 47c12 5 64 5 76 0v3c-12 5-64 5-76 0z" fill="#ffc93c" />
        <path d="M30 36h28v11H30z" fill="#fbf8f1" />
        <Lettering x={44} y={44.500} size={8}>OURS</Lettering>
        <Part open="translate(6px, -30px) rotate(-14deg)" at="44px 26px">
          <path d="M4 24h80v8c0 4-18 7-40 7S4 36 4 32z" fill="#3f2a68" />
          <ellipse cx="44" cy="24" rx="40" ry="9" fill="#8a6bc4" />
          <ellipse cx="43" cy="23" rx="33" ry="6.500" fill="#a98be0" />
          <path d="M16 21c8-4 20-5 30-4" stroke="#fff" strokeWidth="2.500" fill="none" strokeLinecap="round" opacity=".8" />
        </Part>
      </>
    ),
  },
};
