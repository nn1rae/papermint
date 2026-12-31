import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { CASE_13 } from '../../case/case13';
import { CASE_20 } from '../../case/case20';
import { CASE_21 } from '../../case/case21';
import { CASE_22 } from '../../case/case22';
import { CASE_23 } from '../../case/case23';
import { CASE_24 } from '../../case/case24';
import { ObjectSpot } from '../../src/components/DeskObject';
import { feetAt, LABEL, MAX_METRES, metresAt } from '../../src/components/deskObjectArt';
import { hasArrived, LENT_AT, noteFromHome, objectOnDesk, showObject } from '../../src/engine/deskObject';
import { replyToPin, sipsLeft } from '../../src/engine/interview';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import { createInitialGameState } from '../../src/engine/storage';
import type { CaseDefinition } from '../../src/engine/types';

const show = (caseDef: CaseDefinition, personId: string, state = createInitialGameState(caseDef)) => {
  const entry = showObject(caseDef, state, personId);
  return entry ? { ...state, transcripts: { ...state.transcripts, [personId]: [entry] } } : undefined;
};

describe('The object on the desk', () => {
  it('stays rare', () => {
    expect(CASE_POOL.filter((c) => c.deskObject).map((c) => c.id)).toEqual([
      CASE_13, CASE_20, CASE_23, CASE_24, CASE_21, CASE_22,
    ].map((c) => c.id));
  });

  it('goes home with its owner, and with nobody else', () => {
    const tried = show(CASE_23, 'person-01')!;
    expect(objectOnDesk(CASE_23, tried)).toBeDefined();
    const kept = show(CASE_23, 'person-05', tried)!;
    expect(objectOnDesk(CASE_23, kept)).toBeUndefined();
    expect(show(CASE_23, 'person-02', kept)).toBeUndefined();
  });

  it.each([[CASE_21, 'person-04'], [CASE_22, 'person-05']])('has words from everybody, and one person keeps it', (caseDef, keeper) => {
    const object = caseDef.deskObject!;
    expect(Object.keys(object.replies!)).toEqual(caseDef.people.map((p) => p.id));
    expect(object.keptBy).toBe(keeper);
    expect(objectOnDesk(caseDef, show(caseDef, keeper)!)).toBeUndefined();
  });

  it('goes home the way it was left, if it was only lent', () => {
    const left = (caseDef: CaseDefinition, objectLeft?: number | null) =>
      noteFromHome(caseDef, { ...createInitialGameState(caseDef), objectLeft })?.text;
    const { asLent } = CASE_24.deskObject!.home!;
    expect(asLent).toContain(`${LENT_AT}`);
    expect(left(CASE_24, null)).toBe(asLent);
    expect(left(CASE_24, LENT_AT)).toBe(asLent);
    expect(left(CASE_24, 1220)).toContain('come home saying 1,220.');
    expect(left(CASE_20, null)).toBe(CASE_20.deskObject!.home!.asLent);
    expect(left(CASE_20, 0)).toBe(CASE_20.deskObject!.home!.changed);
    // An older report does not say, and a present does not go back.
    expect(left(CASE_24)).toBeUndefined();
    expect(left(CASE_23, null)).toBeUndefined();
  });

  it('comes only after a talk with the person who leaves it, and can be shown only when it has been found', () => {
    const before = createInitialGameState(CASE_13);
    expect(hasArrived(CASE_13, before)).toBe(false);
    expect(objectOnDesk(CASE_13, before)).toBeUndefined();
    const said = (id: string) => ({ id, personId: id, speakerPrompt: '', response: '', slotIndex: 1 });
    const other = { ...before, transcripts: { 'person-01': [said('person-01')] } };
    expect(hasArrived(CASE_13, other)).toBe(false);
    const talked = { ...before, transcripts: { 'person-04': [said('person-04')] } };
    expect(objectOnDesk(CASE_13, talked)?.name).toBe('brown glove');
    expect(showObject(CASE_13, talked, 'person-01')).toBeUndefined();
    const found = { ...talked, objectLeft: null };
    expect(showObject(CASE_13, found, 'person-01')?.response).toBe(CASE_13.deskObject!.replies!['person-01']);
    expect(noteFromHome(CASE_13, found)?.text).toBe(CASE_13.deskObject!.home!.asLent);
    expect(noteFromHome(CASE_13, { ...before, objectLeft: null })).toBeUndefined();
    const back = { ...found, transcripts: { 'person-04': [said('person-04'), showObject(CASE_13, found, 'person-04')!] } };
    expect(objectOnDesk(CASE_13, back)).toBeUndefined();
    expect(noteFromHome(CASE_13, back)).toBeUndefined();
  });

  it('never says why somebody left the glove, because his claims are a question in the case', () => {
    const { replies, home } = CASE_13.deskObject!;
    expect(Object.keys(replies!)).toEqual(CASE_13.people.map((p) => p.id));
    expect([...Object.values(replies!), home!.asLent].join(' ')).not.toMatch(/claim|seventeen|eighteen|table|chair|Vera|wife/i);
  });

  it('is shown to a person once, and costs no tea', () => {
    const state = show(CASE_20, 'person-03')!;
    expect(show(CASE_20, 'person-03', state)).toBeUndefined();
    expect(sipsLeft(CASE_20.schedule, state, 'person-03')).toBe(
      sipsLeft(CASE_20.schedule, createInitialGameState(CASE_20), 'person-03')
    );
    expect(state.transcripts['person-03'][0].presentedPinId).toBeUndefined();
  });

  it('has the usual words of a person who has no others for it', () => {
    const postman = CASE_20.people.find((p) => p.id === 'person-06')!;
    expect(showObject(CASE_20, createInitialGameState(CASE_20), 'person-06')?.response).toBe(postman.defaultPinReaction);
    // It lies on the desk to be read, and is not something to put in front of people.
    expect(showObject(CASE_24, createInitialGameState(CASE_24), 'person-06')).toBeUndefined();
  });

  it('gives the same number on the dial, in the pin and by arithmetic', () => {
    const registry = buildPinRegistry(CASE_24);
    for (const { pinId, metres } of CASE_24.deskObject!.readings!) {
      const text = registry.get(pinId)!.text;
      expect(text).toContain(`${metres.toLocaleString('en-GB')} on the paper ring`);
      expect(text).toContain(`${feetAt(metres).toLocaleString('en-GB')} on the brass one`);
      expect(metres % 20).toBe(0);
      expect(metres).toBeLessThanOrEqual(MAX_METRES);
    }
    expect(feetAt(1220)).toBe(4000);
    expect(metresAt(-150)).toBe(0);
    expect(metresAt(170)).toBe(MAX_METRES);
  });

  it('makes the map engineer ask about the heights', () => {
    const engineer = CASE_24.people.find((p) => p.id === 'person-06')!;
    const pin = { pinId: 'o01-r1220', sourceId: 'obj-01' };
    expect(replyToPin(engineer, pin, createInitialGameState(CASE_24))?.responsePinId).toBe('i06-p08');
  });

  it('tells a screen reader what it is, and draws every letter of the label', () => {
    const object = CASE_23.deskObject!;
    const html = renderToStaticMarkup(<ObjectSpot object={object} onPickUp={() => {}} />);
    expect(html).toContain('A jar of marmalade with a cloth lid. Pick it up.');
    // 7 letters, 5 and 9. The dots are those of UK braille, three circles for each.
    const dots = [3, 3, 4, 3, 1, 3, 5, 2, 3, 1, 2, 2, 4, 2, 2, 4, 1, 4, 4, 3, 2];
    expect(LABEL.join('').replace(' ', '')).toHaveLength(dots.length);
    expect(html.match(/r="2\.8/g)).toHaveLength(2 * dots.reduce((a, b) => a + b));
  });

  it('leaves behind what it lay on, when somebody keeps it', () => {
    const spot = (caseDef: CaseDefinition, isKept: boolean) =>
      renderToStaticMarkup(<ObjectSpot object={caseDef.deskObject!} isKept={isKept} onPickUp={() => {}} />);
    for (const caseDef of [CASE_13, CASE_21, CASE_22, CASE_23]) {
      expect(spot(caseDef, false)).toContain('<button');
      expect(spot(caseDef, true)).not.toContain('<button');
      // A cloth never changes its creases, except for the mark of the thing.
      expect(spot(caseDef, true)).toBe(spot(caseDef, true));
      expect(spot(caseDef, true)).not.toContain('NaN');
    }
    expect(spot(CASE_23, true)).toContain('The jar of marmalade has gone. The tea towel that it lay on is still here.');
  });
});
