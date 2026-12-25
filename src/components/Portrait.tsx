import React from 'react';
import type { Look } from '../engine/types';

const SKIN: Record<Look['skin'], [base: string, shade: string]> = {
  1: ['#f6d8c1', '#e2b596'],
  2: ['#edbd98', '#d39a72'],
  3: ['#d49b6f', '#b57b50'],
  4: ['#b67a51', '#955d38'],
  5: ['#8c5a3a', '#6d4227'],
  6: ['#633e29', '#472a1a'],
};

const HAIR: Record<NonNullable<Look['tone']>, string> = {
  black: '#26211f',
  brown: '#5e3c27',
  auburn: '#9d4b25',
  blond: '#d6a84f',
  grey: '#98a19c',
  white: '#f3f1e8',
};

const CLOTH: Record<Look['colour'], [base: string, shade: string]> = {
  green: ['#2c6b57', '#1b4a3b'],
  mint: ['#83d9b9', '#5bb092'],
  violet: ['#6a4bb8', '#4c3390'],
  mustard: ['#e5aa32', '#bd8419'],
  orange: ['#ea7f4c', '#c25f30'],
  red: ['#b5303a', '#8b1e27'],
  navy: ['#2f4a78', '#1e3155'],
  blue: ['#6b9fc4', '#4a7da1'],
  pink: ['#e59aa6', '#c37583'],
  cream: ['#f4ead2', '#d6c8a6'],
  brown: ['#86603e', '#644328'],
  grey: ['#8d9893', '#6b7671'],
  black: ['#2a3631', '#141d19'],
};

/** Half the width of the cheeks, half the width of the chin, and the height of the chin. */
const FACE = { oval: [37, 19, 143], round: [41, 25, 140], long: [34, 17, 149], square: [38, 29, 143] };

/** What lies behind the head */
const hairBack: Partial<Record<Look['hair'], React.ReactNode>> = {
  afro: <circle cx="100" cy="78" r="57" />,
  curls: (
    <>
      {[
        [58, 88], [56, 70], [66, 52], [84, 42], [102, 39], [120, 43], [135, 54], [144, 71], [142, 89],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="14" />
      ))}
    </>
  ),
  bob: <path d="M52 92C44 34 156 34 148 92l3 40c-12 9-24 6-26-6H75c-2 12-14 15-26 6z" />,
  long: <path d="M50 92C42 32 158 32 150 92l8 82c-16 12-30 6-32-14H74c-2 20-16 26-32 14z" />,
  waves: (
    <path d="M50 92C42 32 158 32 150 92c12 12 0 22 8 32 6 14-6 26-18 24-10-2-14-10-14-20H74c0 10-4 18-14 20-12 2-24-10-18-24 8-10-4-20 8-32z" />
  ),
  bun: <circle cx="100" cy="43" r="18" />,
  plait: <path d="M56 92C48 38 152 38 144 92l2 30H54z" />,
};

/** What falls over the forehead */
const hairFront: Partial<Record<Look['hair'], React.ReactNode>> = {
  crop: <path d="M61 88C56 42 144 42 139 88c-3-17-10-25-20-28H81c-10 3-17 11-20 28z" />,
  short: (
    <path d="M59 90C49 42 80 33 104 37c34-3 47 22 37 53-2-13-7-21-15-26-18 6-38 5-53-2-8 6-12 14-14 28z" />
  ),
  side: (
    <path d="M60 90C50 46 86 31 112 37c30 4 38 27 29 53-2-12-6-19-13-23-18 0-37-5-48-16-8 9-17 18-20 39z" />
  ),
  curls: (
    <>
      {[
        [70, 60], [86, 53], [103, 51], [119, 54], [131, 62],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="12" />
      ))}
    </>
  ),
  afro: <path d="M62 84C60 48 140 48 138 84c-4-16-16-23-38-23s-34 7-38 23z" />,
  bob: <path d="M61 88C56 44 144 44 139 88c-6-14-16-22-34-25-8 6-26 7-32 6-6 5-10 11-12 19z" />,
  long: <path d="M61 96C54 46 144 44 139 96c-3-20-16-32-36-38-20 6-39 18-42 38z" />,
  waves: <path d="M60 94C54 44 146 42 140 94c-4-22-24-28-50-37-10 12-26 18-30 37z" />,
  bun: <path d="M61 88C57 44 143 44 139 88c-5-17-18-27-39-27S66 71 61 88z" />,
  plait: (
    <>
      <path d="M61 92C54 44 146 44 139 92c-4-20-18-29-38-34-22 5-36 14-40 34z" />
      {[118, 134, 150, 166, 181].map((y, i) => (
        <ellipse key={y} cx={147 + i} cy={y} rx={10 - i} ry="9.5" />
      ))}
    </>
  ),
  fringe: (
    <path d="M60 100c-8-12-6-28 4-34 0 10 3 22 2 34zM140 100c8-12 6-28-4-34 0 10-3 22-2 34z" />
  ),
};

const Hat: React.FC<{ hat: NonNullable<Look['hat']>; cloth: [string, string] }> = ({
  hat,
  cloth: [base, shade],
}) => {
  switch (hat) {
    case 'flat':
      return (
        <>
          <path d="M53 72C50 42 88 30 116 34c26 4 38 20 36 36-34-9-66-8-99 2z" fill="#8a7a5c" />
          <path d="M52 74c33-13 68-13 100-3l6 8c-34-9-72-9-108 3z" fill="#6c5e44" />
        </>
      );
    case 'peaked':
      return (
        <>
          <path d="M48 58c6-26 98-26 104 0l-10 16H58z" fill={base} />
          <path d="M58 66h84v12H58z" fill={shade} />
          <path d="M56 77h88c0 8-20 11-44 11S56 85 56 77z" fill="#1a211e" />
          <circle cx="100" cy="64" r="6" fill="#f0b63a" />
        </>
      );
    case 'beanie':
      return (
        <>
          <path d="M58 74C54 32 146 32 142 74z" fill={base} />
          <path d="M55 68h90a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H55a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z" fill={shade} />
        </>
      );
    case 'straw':
      return (
        <>
          <ellipse cx="100" cy="70" rx="72" ry="13" fill="#d9b45f" />
          <path d="M62 68C62 34 138 34 138 68c-24 7-52 7-76 0z" fill="#e8c878" />
          <path d="M62 60c24 7 52 7 76 0v8c-24 7-52 7-76 0z" fill={shade} />
        </>
      );
    case 'hard':
      return (
        <>
          <path d="M56 72C54 30 146 30 144 72z" fill="#f0b63a" />
          <path d="M94 35h12v37H94z" fill="#d1951f" />
          <path d="M48 71h104c4 0 4 9 0 9H48c-4 0-4-9 0-9z" fill="#d1951f" />
        </>
      );
    case 'cap':
      return (
        <>
          <path d="M58 74C54 34 146 34 142 74z" fill={base} />
          <path d="M58 70h84c10 1 24 5 26 13-32-6-78-6-110-5z" fill={shade} />
        </>
      );
  }
};

const Top: React.FC<{ look: Look }> = ({ look }) => {
  const [base, shade] = CLOTH[look.colour];
  const shoulders = 'M18 222c0-40 34-52 66-60h32c32 8 66 20 66 60z';
  const shirt = <path d="M82 158l18 24 18-24 10 8-20 56H92l-20-56z" fill="#fbf6ea" />;
  const collar = (
    <path d="M82 157l18 23-13 10-14-24zM118 157l-18 23 13 10 14-24z" fill="#fbf6ea" stroke="#d6c8a6" strokeWidth="1.5" />
  );
  switch (look.top) {
    case 'suit':
    case 'blazer':
      return (
        <>
          <path d={shoulders} fill={base} />
          {shirt}
          {look.top === 'suit' && !look.bowTie && (
            <path d="M94 180h12l-3 8 6 34H91l6-34z" fill="#b5303a" />
          )}
          <path d="M74 162l18 60H70l-12-40 10-4-6-12zM126 162l-18 60h22l12-40-10-4 6-12z" fill={shade} />
        </>
      );
    case 'jumper':
      return (
        <>
          <path d={shoulders} fill={base} />
          <path d="M80 160c6 14 34 14 40 0l6 4c-6 20-46 20-52 0z" fill={shade} />
        </>
      );
    case 'shirt':
    case 'polo':
      return (
        <>
          <path d={shoulders} fill={base} />
          <path d="M82 157l18 23-14 11-14-25zM118 157l-18 23 14 11 14-25z" fill={shade} />
          <path d="M100 180v42" stroke={shade} strokeWidth="2.5" />
          {look.top === 'shirt' && (
            <path d="M104 194h.1M104 210h.1" stroke="#fbf6ea" strokeWidth="5" strokeLinecap="round" />
          )}
        </>
      );
    case 'overalls':
      return (
        <>
          <path d={shoulders} fill="#e8dcc0" />
          {collar}
          <path d="M66 192h68v30H66z" fill={base} />
          <path d="M60 164l14 34M140 164l-14 34" stroke={base} strokeWidth="13" />
          <path d="M74 198h.1M126 198h.1" stroke="#f0b63a" strokeWidth="8" strokeLinecap="round" />
        </>
      );
    case 'coat':
      return (
        <>
          <path d={shoulders} fill="#fbf6ea" />
          <path d="M82 158l18 24 18-24 8 6-18 58H92l-18-58z" fill={base} />
          <path d="M74 162l18 60M126 162l-18 60" stroke="#cfc4a8" strokeWidth="3" />
          <path d="M134 200h20" stroke="#cfc4a8" strokeWidth="3" />
        </>
      );
    case 'apron':
      return (
        <>
          <path d={shoulders} fill="#fbf6ea" />
          {collar}
          <path d="M70 186h60l8 36H62z" fill={base} />
          <path d="M72 188 80 160M128 188l-8-28" stroke={shade} strokeWidth="6" />
        </>
      );
    case 'cardigan':
      return (
        <>
          <path d={shoulders} fill={base} />
          <path d="M80 159l20 44 20-44c-10 8-30 8-40 0z" fill="#fbf6ea" />
          <path d="M76 160l24 48 24-48" stroke={shade} strokeWidth="6" fill="none" />
          <path d="M100 208v14" stroke={shade} strokeWidth="6" />
        </>
      );
    case 'hivis':
      return (
        <>
          <path d={shoulders} fill="#2f4a78" />
          <path d="M52 172 78 160l22 28 22-28 26 12 6 50H46z" fill={base} />
          <path d="M58 170l8 52M142 170l-8 52M48 204h104" stroke="#f3f0df" strokeWidth="8" />
        </>
      );
    case 'waistcoat':
      return (
        <>
          <path d={shoulders} fill="#fbf6ea" />
          {collar}
          <path d="M66 166l34 40 34-40 8 56H58z" fill={base} />
          <path d="M100 206v16" stroke={shade} strokeWidth="2.5" />
          <path d="M104 214h.1" stroke="#f0b63a" strokeWidth="5" strokeLinecap="round" />
        </>
      );
    case 'uniform':
      return (
        <>
          <path d={shoulders} fill={base} />
          {collar}
          <path d="M94 182h12l3 40H91z" fill={shade} />
          <path d="M34 184l28-14M166 184l-28-14" stroke="#f0b63a" strokeWidth="6" />
          <path d="M126 200h18v10h-18z" fill="#f0b63a" />
        </>
      );
  }
};

const Extra: React.FC<{ extra: NonNullable<Look['extra']> }> = ({ extra }) => {
  switch (extra) {
    case 'pencil':
      return (
        <g transform="rotate(-24 143 84)">
          <path d="M124 81h32v6h-32z" fill="#f0b63a" />
          <path d="M124 81l-8 3 8 3z" fill="#26211f" />
        </g>
      );
    case 'headset':
      return (
        <>
          <path d="M60 90C54 34 146 34 140 90" fill="none" stroke="#26302c" strokeWidth="5" />
          <rect x="54" y="84" width="13" height="24" rx="5" fill="#26302c" />
          <rect x="133" y="84" width="13" height="24" rx="5" fill="#26302c" />
          <path d="M61 106c2 18 12 24 24 23" fill="none" stroke="#26302c" strokeWidth="3" />
          <circle cx="87" cy="129" r="4" fill="#26302c" />
        </>
      );
    case 'lanyard':
      return (
        <>
          <path d="M80 160l19 42 20-42" fill="none" stroke="#f0b63a" strokeWidth="4" />
          <rect x="86" y="200" width="26" height="20" rx="2" fill="#fbf6ea" stroke="#26302c" strokeWidth="1.5" />
          <path d="M90 206h8v8h-8zM102 208h7M102 213h7" fill="#83d9b9" stroke="#26302c" strokeWidth="1" />
        </>
      );
    case 'neckerchief':
      return (
        <path d="M74 156c14 14 38 14 52 0l4 12-22 12 6 22-14-14-14 14 6-22-22-12z" fill="#b5303a" />
      );
    case 'pearls':
      return (
        <path d="M78 160c6 18 38 18 44 0" fill="none" stroke="#fffdf6" strokeWidth="6" strokeLinecap="round" strokeDasharray="0.1 7.6" />
      );
    case 'pendant':
      return (
        <>
          <path d="M80 160l20 38 20-38" fill="none" stroke="#8a6a35" strokeWidth="2.5" />
          <circle cx="100" cy="202" r="8" fill="#f0b63a" stroke="#8a6a35" strokeWidth="2" />
          <path d="M97 202h.1M103 202h.1" stroke="#8a6a35" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case 'earrings':
      return <path d="M60 114v.1M140 114v.1" stroke="#f0b63a" strokeWidth="8" strokeLinecap="round" />;
    case 'flower':
      return (
        <g transform="translate(138 66)">
          {[0, 72, 144, 216, 288].map((turn) => (
            <circle key={turn} cy="-7" r="5.5" fill="#fdf8ec" transform={`rotate(${turn})`} />
          ))}
          <circle r="4.5" fill="#f0b63a" />
        </g>
      );
    case 'parrot':
      return (
        <g transform="translate(150 130)">
          <path d="M-8 50C-20 30-16 6 2 2c18-2 24 16 18 34L12 66z" fill="#2f9d78" />
          <path d="M8 24c10 4 12 20 6 34L4 44z" fill="#e5aa32" />
          <path d="M-12 12c-8 0-10 8-6 14l8-6z" fill="#26211f" />
          <circle cx="-4" cy="13" r="2.6" fill="#26211f" />
        </g>
      );
  }
};

/** Clement answers for himself, with some help. */
const Badger: React.FC = () => (
  <>
    <path d="M18 222c0-40 34-54 66-60h32c32 6 66 20 66 60z" fill="#8d9893" />
    <circle cx="60" cy="56" r="15" fill="#26302c" />
    <circle cx="140" cy="56" r="15" fill="#26302c" />
    <path d="M56 86C50 40 150 40 144 86c-2 40-26 66-44 66S58 126 56 86z" fill="#fbf6ea" />
    <path d="M66 50c10-6 22-6 24 2 4 26 0 52-14 74C62 112 54 74 66 50zM134 50c-10-6-22-6-24 2-4 26 0 52 14 74 14-14 22-52 10-76z" fill="#26302c" />
    <g className="portrait__eyes" fill="#fbf6ea">
      <circle cx="80" cy="88" r="4.5" />
      <circle cx="120" cy="88" r="4.5" />
    </g>
    <ellipse cx="100" cy="134" rx="13" ry="9" fill="#26302c" />
    <path className="portrait__mouth" d="M90 148q10 7 20 0" fill="none" stroke="#26302c" strokeWidth="3" strokeLinecap="round" />
    <path d="M76 166l24 10 24-10v20l-24-10-24 10z" fill="#b5303a" />
  </>
);

/** A person from the waist up, cut from paper. Moods only change how the face moves. */
export const Portrait: React.FC<{ look: Look; mood?: 'reading' | 'talking' }> = ({ look, mood }) => {
  const [skin, skinShade] = SKIN[look.skin];
  const hair = HAIR[look.tone ?? 'brown'];
  const [cheek, chin, foot] = FACE[look.face ?? 'oval'];
  const [left, right] = [100 - cheek, 100 + cheek];
  // Dark hair needs dark brows, and white hair needs brows that can be seen.
  const brow = look.tone === 'white' ? '#a9ada6' : hair;
  return (
    <svg
      className={`portrait${mood ? ` portrait--${mood}` : ''}`}
      viewBox="0 0 200 222"
      aria-hidden="true"
    >
      {look.hair === 'badger' ? (
        <Badger />
      ) : (
        <>
          <g fill={hair}>{hairBack[look.hair]}</g>
          <path d="M84 124h32v38c-8 12-24 12-32 0z" fill={skinShade} />
          <Top look={look} />
          <g className="portrait__head">
            <ellipse cx={left} cy="98" rx="7" ry="10" fill={skinShade} />
            <ellipse cx={right} cy="98" rx="7" ry="10" fill={skinShade} />
            <path
              d={`M${left} 86C${left} 44 ${right} 44 ${right} 86L${right - 1} 106C${right - 3} ${foot - 11} ${100 + chin} ${foot} 100 ${foot}C${100 - chin} ${foot} ${left + 3} ${foot - 11} ${left + 1} 106z`}
              fill={skin}
            />
            <g fill={skinShade} opacity="0.5">
              <circle cx={left + 13} cy="112" r="6.5" />
              <circle cx={right - 13} cy="112" r="6.5" />
            </g>
            {look.lines && (
              <path
                d="M84 70q16-5 32 0M88 63q12-3 24 0M72 101l-6 3M128 101l6 3M82 116q-3 6 0 11M118 116q3 6 0 11"
                fill="none"
                stroke={skinShade}
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
            {(look.beard === 'full' || look.beard === 'stubble') && (
              <path
                d={`M${left} 98C${left + 2} ${foot} 80 ${foot + 9} 100 ${foot + 9}S${right - 2} ${foot} ${right} 98C${right - 6} 113 124 116 112 113 104 110 96 110 88 113 76 116 ${left + 6} 113 ${left} 98z`}
                fill={hair}
                opacity={look.beard === 'stubble' ? 0.28 : 1}
              />
            )}
            {look.beard === 'goatee' && (
              <path d={`M86 114c8-5 20-5 28 0 3 18-4 ${foot - 109} -14 ${foot - 109}S83 132 86 114z`} fill={hair} />
            )}
            <path
              d="M100 94q7 11-1 13"
              fill="none"
              stroke={skinShade}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              className="portrait__brows"
              d="M76 82q8-5 16-1M108 81q8-4 16 1"
              fill="none"
              stroke={brow}
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            <g className="portrait__eyes" fill="#1d1a18">
              <circle cx="84" cy="94" r="3.8" />
              <circle cx="116" cy="94" r="3.8" />
            </g>
            <path
              className="portrait__mouth"
              d="M89 123q11 6 22 0"
              fill="none"
              stroke={look.beard === 'full' || look.beard === 'goatee' ? '#f6d8c1' : '#7c2f2b'}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            {look.beard === 'moustache' && (
              <path d="M100 111c8-5 20-2 25 7-9 2-18 2-25-2-7 4-16 4-25 2 5-9 17-12 25-7z" fill={hair} />
            )}
            {look.specs === 'round' && (
              <g fill="rgba(255,255,255,0.22)" stroke="#26302c" strokeWidth="2.8">
                <circle cx="83" cy="94" r="13" />
                <circle cx="117" cy="94" r="13" />
                <path d="M96 92q4-3 8 0" fill="none" />
              </g>
            )}
            {look.specs === 'square' && (
              <g fill="rgba(255,255,255,0.22)" stroke="#26302c" strokeWidth="3.2">
                <rect x="69" y="84" width="27" height="20" rx="4" />
                <rect x="104" y="84" width="27" height="20" rx="4" />
                <path d="M96 92h8" fill="none" />
              </g>
            )}
            {look.specs === 'half' && (
              <g fill="rgba(255,255,255,0.22)" stroke="#8a6a35" strokeWidth="2.6">
                <path d="M71 98h24c0 14-24 14-24 0zM105 98h24c0 14-24 14-24 0zM95 99q5-3 10 0" />
              </g>
            )}
            <g fill={hair}>{!look.hat && hairFront[look.hair]}</g>
            {look.hat && (
              <>
                {/* Only what hangs below the hat shows. */}
                <g fill={hair}>{(look.hair === 'plait' || look.hair === 'fringe') && hairFront[look.hair]}</g>
                <Hat hat={look.hat} cloth={CLOTH[look.colour]} />
              </>
            )}
            {(look.extra === 'headset' ||
              look.extra === 'pencil' ||
              look.extra === 'earrings' ||
              look.extra === 'flower') && <Extra extra={look.extra} />}
          </g>
          {look.bowTie && (
            <path d="M100 172l-18-10v20zM100 172l18-10v20z" fill="#b5303a" stroke="#8b1e27" strokeWidth="1.5" />
          )}
          {(look.extra === 'lanyard' ||
            look.extra === 'neckerchief' ||
            look.extra === 'pearls' ||
            look.extra === 'pendant' ||
            look.extra === 'parrot') && <Extra extra={look.extra} />}
        </>
      )}
    </svg>
  );
};

/** The view from the office. Its colours follow the time of day. */
export const RoomWindow: React.FC = () => (
  <svg className="scene__window" viewBox="0 0 110 96" aria-hidden="true">
    <path d="M4 4h102v80H4z" fill="var(--sky)" />
    <circle cx="82" cy="26" r="10" fill="var(--sun)" />
    <path d="M4 66q26-20 52-7t50-9v34H4z" fill="var(--hill)" />
    <path d="M4 4h102v80H4zM55 4v80M4 42h102" fill="none" stroke="#fdf8ec" strokeWidth="5" />
    <path d="M0 84h110v9H0z" fill="#fdf8ec" />
  </svg>
);
