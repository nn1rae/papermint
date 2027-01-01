import type { CasePerson, GameState } from './types';

type Voice = 'formalBrief' | 'formalTalky' | 'casualBrief' | 'casualTalky';

/*
 * What people say once they have given the line that their case wrote for them. Each line must be
 * true of any paper, any person and any case: no facts, nobody else named, no denial of having
 * seen or written it. Only a dodge gets uneasy. A paper that leads nowhere makes people tired,
 * never guilty.
 */
export const FOLLOW_UPS: Record<'deadEnd' | 'dodge', Record<Voice, readonly string[]>> = {
  deadEnd: {
    formalBrief: [
      'Nothing to add to that one either.',
      'My answer is the same.',
      'I have nothing for you there.',
      'No. The same again.',
      'Still nothing.',
    ],
    formalTalky: [
      'I am afraid that it is the same answer as before.',
      'You are very thorough. I still have nothing for you.',
      'I can do no better with that than I did with the last.',
      'I do not like to keep disappointing you, and here I am.',
      'We could go on like this for some time, and I should still have nothing to add.',
    ],
    casualBrief: [
      'Same again. Nothing.',
      'No. Not that one either.',
      'Still nothing, sorry.',
      'You’ll run out before I think of something.',
      'No.',
    ],
    casualTalky: [
      'I’m no more use to you on that one, I’m afraid.',
      'You’ve brought plenty with you, haven’t you? I’ve still got nothing.',
      'I’d love to say yes to one of these. Not that one, though.',
      'I feel I’m letting you down here. Nothing on that one.',
      'If I think of anything I’ll say so, I promise. I haven’t yet.',
    ],
  },
  dodge: {
    formalBrief: [
      'I gave you my answer.',
      'You keep bringing me these.',
      'Is there a question?',
      'I have said what I am going to say.',
    ],
    formalTalky: [
      'You have brought me another one. I believe that I answered the last.',
      'I seem to be saying the same thing in different words. I would rather not do it again.',
      'If there is a question, I would sooner have the question.',
      'I have said what I can about these. Please ask me, or let us leave them.',
    ],
    casualBrief: [
      'I’ve told you.',
      'Another one? You’re keen.',
      'What are you asking me?',
      'I’ve said my bit. Leave it.',
    ],
    casualTalky: [
      'Another one? I thought I’d answered that, I really did.',
      'You’re making me nervous now, putting them down one after another.',
      'Is there something you want to ask me? I’d rather you just asked.',
      'I don’t know what else to tell you. I’ve gone and lost my thread.',
    ],
  },
};

const SHORT_FORMS = /n’t\b|’(?:m|ve|ll|d|re)\b|\b(?:it|that|there|what)’s\b/gi;
const FULL_FORMS = /\b(?:(?:do|does|did|is|was|have|has|would|could|should) not|cannot|(?:I|you|we|they) (?:am|are|have|will|would)|(?:it|that|there|what) is)\b/gi;
const TALKY_WORDS = 12;

/** Taken from how their own case has them speak, so that no case has to say. */
export function voiceOf(person: CasePerson): Voice {
  const said = [
    person.openingLine,
    person.defaultPinReaction,
    person.ownWork?.reaction,
    ...person.questions.map((q) => q.response),
  ].join(' ');
  const isTalky = person.defaultPinReaction.split(/\s+/).length >= TALKY_WORDS;
  const count = (forms: RegExp) => said.match(forms)?.length ?? 0;
  if (count(SHORT_FORMS) > count(FULL_FORMS)) return isTalky ? 'casualTalky' : 'casualBrief';
  return isTalky ? 'formalTalky' : 'formalBrief';
}

/** Their own line first, then the follow-ups in order, then whichever was said longest ago. */
export function nextLine(
  person: CasePerson,
  ownLine: string,
  kind: keyof typeof FOLLOW_UPS,
  { transcripts }: Pick<GameState, 'transcripts'>
): string {
  const said = (transcripts[person.id] ?? []).map((entry) => entry.response);
  return [ownLine, ...FOLLOW_UPS[kind][voiceOf(person)]].reduce((best, line) =>
    said.lastIndexOf(line) < said.lastIndexOf(best) ? line : best
  );
}
