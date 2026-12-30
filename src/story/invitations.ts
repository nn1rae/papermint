/**
 * How each tea starts, in the order of TEAS. Nobody says “stay for tea”: somebody could do with a hand, and the
 * button is what you do about it. Everybody reads these, and not everybody sits down, so the chair, the Christmas
 * and the five cups are in here for the last case. They never say that the committee is one person.
 * They are apart from the teas, which only download when somebody sits down.
 */
export const INVITATIONS: readonly (readonly [scene: string, yourPart: string])[] = [
  ['Wilbur, from the next desk, has poured two cups, and he is holding both of them.', 'Take one off him'],
  ['Noor has pulled out a chair for you in the kitchen. There is a bag of seed on it.', 'Move the bag'],
  ['Selwyn has gone out to the canal without his scarf. It is on the back of your chair.', 'Take it to him'],
  ['Wilbur is on the stairs with two cups and his own chair. He brought it to his third interview here, and went home without it.', 'Sit down'],
  ['Noor needs somebody to stand in front of the window for a minute. She will not say why.', 'Stand there'],
  ['Something is rolling about in the front room. Selwyn says that it is only a pencil. That was four pencils ago.', 'Go and look'],
  ['Wilbur is in the chip shop, with egg and chips for two. His family has it every Christmas, because of the year that there was no dinner.', 'Go down'],
  ['Noor is at the sink. Five cups go in to the committee every time, and she has never let anybody else wash up.', 'Pick up the tea towel'],
  ['It is raining, and Selwyn is on the front step without an umbrella.', 'Take him yours'],
  ['Wilbur has a notebook open on his desk. He has turned it round, so that you can read it.', 'Pull up a chair'],
  ['The kitchen door is never shut. Noor has her hand on it, and she is waiting for you to come in.', 'Go in'],
  ['Selwyn is in the hall, under the clock. He has been there for some time.', 'Go and stand with him'],
];
