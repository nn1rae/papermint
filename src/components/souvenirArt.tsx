import React from 'react';
import type { SouvenirSound } from '../engine/audio';

interface SouvenirInfo {
  name: string;
  sound: SouvenirSound;
  /** What happens when it is opened. */
  line: string;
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
};
