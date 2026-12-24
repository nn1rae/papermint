import React from 'react';
import { HiddenButton } from './Secrets';

/** Something small from each client, drawn on a 24 by 24 grid that stands on its bottom edge. */
const SOUVENIRS: Record<string, { name: string; art: React.ReactNode }> = {
  'varnwick-claimflow-2026': {
    name: 'A piggy bank from Wrenbrook',
    art: <><ellipse cx="12" cy="14" rx="9" ry="6.5" fill="#ff9d8a" /><path d="M6 19h3v5H6zM15 19h3v5h-3z" fill="#e0705c" /><path d="M9 9h6v1.5H9z" fill="#121615" /><circle cx="18" cy="13" r="1" fill="#121615" /></>,
  },
  'keldmoor-weirpulse-2026': {
    name: 'A brass tap from Fenmere Water',
    art: <><path d="M4 10h12a4 4 0 0 1 4 4v3h-4v-3H4zM9 5h2v5H9z" fill="#ffd600" /><path d="M5 3h10v3H5z" fill="#ff7a3d" /><path d="M18 19l2 3.5a2 2 0 1 1-4 0z" fill="#8fd6ff" /></>,
  },
  'merrowby-lanternpost-2026': {
    name: 'A lantern from Ellerwick Hospitals',
    art: <><path d="M9 3h6v3H9zM6 6h12v2H6zM6 21h12v3H6z" fill="#97a19d" /><path d="M7 8h10v13H7z" fill="#fbf8f1" /><path d="M12 11l3 5a3 3 0 1 1-6 0z" fill="#ffd600" /></>,
  },
  'clatterfield-thrum-2026': {
    name: 'A wristband from Clatterfield',
    art: <><ellipse cx="12" cy="16" rx="10" ry="7" fill="#ff7a3d" /><ellipse cx="12" cy="14" rx="7" ry="4" fill="#27302d" /><path d="M8 19h8v3H8z" fill="#fbf8f1" /></>,
  },
  'skarrow-nightfold-2026': {
    name: 'A clock from Skarrow, stopped',
    art: <><path d="M4 24V10a8 8 0 0 1 16 0v14z" fill="#a8643a" /><circle cx="12" cy="11" r="5.5" fill="#fbf8f1" /><path d="M12 7v4l3 2" stroke="#121615" strokeWidth="1.5" fill="none" /></>,
  },
  'tansy-row-limebox-2027': {
    name: 'A small stuffed cat from Tansy Row',
    art: <><path d="M6 24c-1-8 1-11 6-11s7 3 6 11zM6 4l4 3h4l4-3v6a6 6 0 0 1-12 0z" fill="#ff9d4d" /><circle cx="9.5" cy="10" r="1" fill="#121615" /><circle cx="14.5" cy="10" r="1" fill="#121615" /></>,
  },
  'whimbrel-eiderdown-2027': {
    name: 'A carriage bell from the Whimbrel',
    art: <><path d="M3 21a9 9 0 0 1 18 0z" fill="#ffd600" /><path d="M2 21h20v3H2z" fill="#a8643a" /><circle cx="12" cy="10" r="2" fill="#fbf8f1" /></>,
  },
  'kilnavrach-gauger-2027': {
    name: 'A small cask from Kilnavrach',
    art: <><path d="M5 6h14c2 6 2 12 0 18H5C3 18 3 12 5 6z" fill="#a8643a" /><path d="M4 10h16v2H4zM4 18h16v2H4z" fill="#c5cfcb" /></>,
  },
  'weathervane-alight-2027': {
    name: 'A pigeon from the Homing Union, china',
    art: <><path d="M3 17c4 0 5-9 11-9 5 0 6 11-2 13H8z" fill="#c5cfcb" /><circle cx="15.5" cy="7" r="3.5" fill="#189370" /><path d="M19 7l3 1-3 1z" fill="#ffd600" /><path d="M10 21h1.5v3H10zM13 21h1.5v3H13z" fill="#ff7a3d" /></>,
  },
  'haverthwick-bellglass-2027': {
    name: 'A seedling from Haverthwick',
    art: <><path d="M6 16h12l-2 8H8z" fill="#ff7a3d" /><path d="M11 8h2v8h-2z" fill="#189370" /><path d="M12 11C6 11 5 7 5 4c5 0 7 3 7 7zM12 9c0-4 2-6 7-6 0 4-2 6-7 6z" fill="#3cffd0" /></>,
  },
  'ropewalk-headword-2027': {
    name: 'A volume of the dictionary from the Ropewalk',
    art: <><path d="M5 3h14v21H5z" fill="#6f3cff" /><path d="M5 3h3v21H5z" fill="#4a18c9" /><path d="M10 7h7v5h-7z" fill="#fbf8f1" /></>,
  },
  'long-patience-leadsman-2028': {
    name: 'A piece of cable from Ulsay',
    art: <><path d="M2 14h20v8H2z" fill="#3f4542" /><path d="M4 14h3v8H4zM17 14h3v8h-3z" fill="#ffd600" /><path d="M10 10h4v4h-4z" fill="#ff7a3d" /></>,
  },
  'tidemark-tills-2027': {
    name: 'A stick of rock from Pennywhistle Pier',
    art: <><path d="M9 3h6v21H9z" fill="#ff8fb3" /><path d="M9 7l6-3v3l-6 3zM9 14l6-3v3l-6 3zM9 21l6-3v3l-6 3z" fill="#fbf8f1" /></>,
  },
  'whiskerlight-suites-2027': {
    name: 'A cat’s dish from the Marmalade',
    art: <><path d="M2 16h20l-3 8H5z" fill="#5fb8ff" /><path d="M5 13h14v3H5z" fill="#a8643a" /><circle cx="12" cy="20" r="1.8" fill="#fbf8f1" /></>,
  },
  'sawdust-ledger-2027': {
    name: 'A juggling club from Bellwether’s',
    art: <><path d="M10 3h4l1 8c3 3 2 11-1 13h-4c-3-2-4-10-1-13z" fill="#fbf8f1" /><path d="M8.5 13h7v3h-7zM10 5h4v2h-4z" fill="#c1121f" /></>,
  },
  'hoppertide-feeders-2027': {
    name: 'A mango from Candlewick Hall',
    art: <><path d="M12 9c8-2 10 5 7 10s-13 7-15 1 2-10 8-11z" fill="#ffb300" /><path d="M12 9c0-4 2-5 5-5 0 3-2 5-5 5z" fill="#24c99b" /></>,
  },
  'heftmoor-clearance-2027': {
    name: 'A wardrobe key from the Doublet Room',
    art: <><circle cx="12" cy="8" r="5" fill="none" stroke="#ffd600" strokeWidth="3" /><path d="M10.5 13h3v11h-3zM13.5 18h4v2h-4zM13.5 21.5h4v2h-4z" fill="#ffd600" /></>,
  },
  'kevin-thrupling-it-2027': {
    name: 'A golf ball from Captain Mildew’s',
    art: <><path d="M8 22h8v2H8z" fill="#ff7a3d" /><circle cx="12" cy="14.5" r="7.5" fill="#fbf8f1" /><path d="M9 11h1.5v1.5H9zM13 10h1.5v1.5H13zM11 14h1.5v1.5H11zM15 14h1.5v1.5H15z" fill="#c5cfcb" /></>,
  },
  'hollerby-bookings-2027': {
    name: 'A bauble from Sprockley Green',
    art: <><circle cx="12" cy="15" r="9" fill="#c1121f" /><path d="M10 3h4v4h-4z" fill="#ffd600" /><path d="M3 14h18v3H3z" fill="#fbf8f1" /></>,
  },
  'latchmoor-gates-2027': {
    name: 'A wooden llama from Hackbarrow',
    art: <><path d="M4 14h12V4h5v5h-2v9H4z" fill="#d9b98a" /><path d="M5 18h2.5v6H5zM15 18h2.5v6H15z" fill="#a8643a" /><path d="M16 2h1.5v3H16z" fill="#a8643a" /></>,
  },
  'duskwarden-2027': {
    name: 'A wedge of cheese from Cold Ottery',
    art: <><path d="M2 16L20 8v8z" fill="#ffe46b" /><path d="M2 16h18v8H2z" fill="#ffd600" /><circle cx="8" cy="20" r="1.8" fill="#c99b00" /><circle cx="15" cy="19" r="1.3" fill="#c99b00" /></>,
  },
  'kindlewick-2027': {
    name: 'A badger in a hat from Brackenlow',
    art: <><path d="M5 24c-1-8 1-16 7-16s8 8 7 16z" fill="#97a19d" /><path d="M9 9h6v12H9z" fill="#fbf8f1" /><path d="M9 12h2v7H9zM13 12h2v7h-2z" fill="#121615" /><path d="M5 6h14v3H5zM8 2h8v4H8z" fill="#c1121f" /></>,
  },
  'fettlemere-2027': {
    name: 'A six-inch church from Little Tibbering',
    art: <><path d="M4 24V8l3-6 3 6v16z" fill="#c5cfcb" /><path d="M10 14l6-4 6 4v10H10z" fill="#e5decb" /><path d="M14.5 18h3v6h-3zM6 11h2v3H6z" fill="#27302d" /></>,
  },
  'tetherby-2027': {
    name: 'A gnome from Fernditch, on loan',
    art: <><path d="M7 10L12 1l5 9z" fill="#c1121f" /><circle cx="12" cy="12" r="3.5" fill="#ffc9a8" /><path d="M6 24c0-7 2-9 6-9s6 2 6 9z" fill="#5fb8ff" /><path d="M8.5 13h7L12 20z" fill="#fbf8f1" /></>,
  },
};

export const souvenirName = (caseId: string): string | undefined => SOUVENIRS[caseId]?.name;

export const Souvenirs: React.FC<{ caseIds: readonly string[] }> = ({ caseIds }) => (
  <ul
    aria-label="Souvenirs from your clients"
    style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', margin: 0, padding: 0, listStyle: 'none' }}
  >
    {caseIds.filter(souvenirName).map((id) => (
      <li key={id} title={souvenirName(id)}>
        <HiddenButton secret="souvenir" clicks={5} className="souvenir">
          <svg viewBox="0 0 24 24" width={36} height={36} aria-hidden="true" style={{ display: 'block' }}>
            {SOUVENIRS[id].art}
          </svg>
          <span className="visually-hidden">{souvenirName(id)}</span>
        </HiddenButton>
      </li>
    ))}
  </ul>
);
