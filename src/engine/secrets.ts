export const SECRETS_KEY = 'papermint:secrets:v1';
export const SECRET_EVENT = 'papermint:secret';

/**
 * Small things hidden around the office. They sit beside the casework and never inside a file,
 * so nobody can take one for evidence. The ones that need finished cases come last.
 */
export const SECRETS = [
  {
    id: 'ladybird',
    name: 'A ladybird in the mint',
    text: 'She has been auditing the leaves. One aphid, already dealt with. No other findings.',
    hint: 'Look closely at the mint on the page with all the cases. Something lives there.',
  },
  {
    id: 'cat',
    name: 'Ledger, the office cat',
    text: 'Noor checked behind the cabinet and saw nothing. Ledger saw Noor, and has made a note of it.',
    hint: 'I looked behind the last folder in the cabinet. I may have missed something.',
  },
  {
    id: 'radiator',
    name: 'The radiator',
    text: 'Clank. It was reported in 2019. The ticket is still open, and still marked as low risk.',
    hint: 'One thing in the office clanks when you mention it. It is mentioned in the settings.',
  },
  {
    id: 'crossword',
    name: 'Half a crossword',
    text: 'It was at the bottom of the pile. Seven across is “A supplier’s promise, five letters”. Somebody has written MAYBE.',
    hint: 'Before you start a case, see what is underneath its files.',
  },
  {
    id: 'pound',
    name: 'Wilbur’s pound',
    text: 'It was under the cup the whole time. Wilbur says you may keep it, and that he will win it back.',
    hint: 'Keep picking up your cup. Wilbur hides things under it.',
  },
  {
    id: 'deadline',
    name: 'An early deadline',
    text: 'You tried to skip to the last day. The deadline has been told, and it is flattered.',
    hint: 'You cannot hurry the last day in the investigation log. You are welcome to keep poking it.',
  },
  {
    id: 'doodle',
    name: 'Wilbur’s doodle',
    text: 'Under the corner of the form is a small drawing of a pigeon in a tie. It is labelled “Head of Compliance”.',
    hint: 'Somebody has folded a corner at the intake tray.',
  },
  {
    id: 'signature',
    name: 'A smudged signature',
    text: 'The ink was still wet. There is a little on your sleeve now, and nobody saw a thing.',
    hint: 'We sign our notes in real ink. It takes a while to dry, so do not rub it.',
  },
  {
    id: 'souvenir',
    name: 'A note from Noor',
    text: '“Please stop playing with the souvenirs. They are gifts, and the gnome is only on loan.”',
    hint: 'Finish a case and you get a souvenir. It is not a toy.',
  },
  {
    id: 'biscuit',
    name: 'The biscuit register',
    text: 'There are eleven sorts of biscuit. Ten are declared. The pink wafer has a conflict of interest.',
    hint: 'When you are promoted, you get a file search. Try it on something that goes with tea.',
  },
] as const;

export type Secret = (typeof SECRETS)[number];
export type SecretId = Secret['id'];

/** It opens a door, so it is not one of the odds and ends, and the count of those stays the same. */
export const KEY_KEY = 'papermint:key:v1';
const OTHER_KEY = {
  id: 'key',
  name: 'The other key',
  text: 'Noor put the sign up the day the key went missing. Nobody has looked behind it since. The sign says where the key is.',
} as const;

export interface SecretFound {
  secret: Secret | typeof OTHER_KEY;
  isNew: boolean;
}

export function loadFoundSecrets(): SecretId[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(SECRETS_KEY) ?? '[]');
    return Array.isArray(saved) ? SECRETS.map((s) => s.id).filter((id) => saved.includes(id)) : [];
  } catch {
    return [];
  }
}

/** Keeps the find and tells the page about it. Finding it again only shows its note again. */
export function findSecret(id: SecretId): void {
  const found = loadFoundSecrets();
  const isNew = !found.includes(id);
  if (isNew) {
    try {
      window.localStorage.setItem(SECRETS_KEY, JSON.stringify([...found, id]));
    } catch {
      // Ignore storage errors
    }
  }
  tell({ secret: SECRETS.find((s) => s.id === id)!, isNew });
}

const tell = (detail: SecretFound) =>
  void window.dispatchEvent(new CustomEvent<SecretFound>(SECRET_EVENT, { detail }));

export function hasOtherKey(): boolean {
  try {
    return window.localStorage.getItem(KEY_KEY) === 'true';
  } catch {
    return false;
  }
}

/** The note waits until the door has swung open, so that it does not cover it. */
export function keepOtherKey(noteDelay: number): void {
  try {
    window.localStorage.setItem(KEY_KEY, 'true');
  } catch {
    // Ignore storage errors
  }
  window.setTimeout(() => tell({ secret: OTHER_KEY, isNew: true }), noteDelay);
}
