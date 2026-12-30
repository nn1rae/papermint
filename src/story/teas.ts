import { NOOR, SELWYN, WILBUR, type Colleague } from '../engine/career';
import type { Said } from '../engine/week';

export interface TeaQuestion {
  about: keyof Said;
  says: string;
  answers: readonly (readonly [key: string, answer: string, reply: string])[];
}

export interface Tea {
  by: Colleague;
  where: string;
  opening: string;
  /** The tea is gone after two answers, so one question always goes unasked. */
  asks: readonly (readonly [question: string, answer: string])[];
  closing: string;
  /** They ask as well, once, when the tea is gone. Nobody has to answer, and an answer stays. */
  asksYou?: (said: Said, asked: readonly number[]) => TeaQuestion | undefined;
  /** Something that you told somebody. It carries its own reminder, because it was many cases ago. */
  remembers?: (said: Said) => string | undefined;
  /** What they ask or remember comes after the closing words, and not before them. */
  isAfterthought?: true;
  /** What you see when you sit down, before anybody speaks. */
  table?: (said: Said) => string | undefined;
}

/**
 * What the player got wrong on the first day, and what becomes of it. Wilbur tells it to everybody, so three
 * people have the story and there is still only one source. Each telling gains a coat, as his stories do.
 */
const MISHAPS: Readonly<Record<string, Record<'words' | 'reply' | 'noor' | 'selwyn' | 'wilbur' | 'truth', string>>> = {
  peg: {
    words: 'I hung my coat on the wrong peg.',
    reply: 'The end one? That is very good. Can I have that one? I am building up a stock.',
    noor: 'Wilbur says that you went home in Selwyn’s coat. I looked. Selwyn was in it at the time.',
    selwyn: 'I hear from Wilbur that you and I wore each other’s coats for a week, and that neither of us liked to say. I do not recall it. I am sure that I was very comfortable.',
    wilbur: 'I told your story at my cousin’s on Sunday. Selwyn is standing there with your coat on, and all that he wants is a yes. And you read the label, all of it, and you cap your pen, and you say no. They clapped.',
    truth: 'It was only the wrong peg.',
  },
  floor: {
    words: 'I went to the first floor, and said good morning to everybody.',
    reply: 'Everybody? There are nineteen of them. That is very good. Can I have that one? I am building up a stock.',
    noor: 'Wilbur says that you worked on the first floor until lunch, with your coat on. They have sent up to ask if you are coming back.',
    selwyn: 'I hear from Wilbur that the first floor begged you to stay, and gave you a coat. You never said. I thought that modest of you.',
    wilbur: 'I told your story at my cousin’s on Sunday. The whole first floor is standing there with its coat on, and all that they want is a yes. And you cap your pen, and you say no. They clapped.',
    truth: 'I only said good morning to them.',
  },
  love: {
    words: 'I told a supplier that I loved them, at the end of a call.',
    reply: 'What did they say? No, do not tell me, I will think of something. That is very good. Can I have that one?',
    noor: 'Wilbur says that a supplier came round to see you, with his coat on. I looked in the visitors’ book. We had the post, and Len.',
    selwyn: 'I hear from Wilbur that a gentleman proposed to you on our stairs. He had a good coat, I understand. I do hope that you were kind.',
    wilbur: 'I told your story at my cousin’s on Sunday. He is standing on our stairs with his coat on, and all that he wants is a yes by five o’clock. And you cap your pen, and you say no. They clapped.',
    truth: 'It was a slip. They rang off.',
  },
};

/** She never brings it up again. It is only on the table. */
const SUGAR: Readonly<Record<string, Record<'words' | 'reply' | 'table', string>>> = {
  two: { words: 'Two, please.', reply: 'Two. Right.', table: 'There is a cup at your place. There are two lumps in the saucer.' },
  none: { words: 'No, thank you.', reply: 'None. Right.', table: 'There is a cup at your place. She has put the sugar back in the cupboard.' },
  bad: { words: 'Only on a bad day.', reply: 'I see.', table: 'There is a cup at your place. She is stirring sugar into it.' },
};

const mishapIn = ({ mishap }: Said) => (mishap ? MISHAPS[mishap] : undefined);

/** The player's own words, as they were said. Noor heard them too. */
export const ownWords = (said: Said) => mishapIn(said)?.words;

/**
 * One for each finished case of the main game, by count, whichever case it was. They are never about the case.
 * Each colleague remembers one Friday differently. Nobody in here is lying, so nobody may be written as if they were.
 * They remember the player in the same way: Wilbur improves it, and Noor sees to it and says nothing.
 */
export const TEAS: readonly Tea[] = [
  {
    by: WILBUR,
    where: 'By the kettle',
    opening: 'You have done one. Good. Everybody remembers their first. I spelled “supplier” wrong on mine, all the way through.',
    asks: [
      ['How did you end up here?', 'The letter in the hall. Have you read it? There was a client standing there with his coat on, and all that anybody wanted was a yes by five o’clock. Selwyn read the whole thing, and he capped his pen, and he said no. I had it told me at my interview, and I thought, that is where I want to work.'],
      ['Which kettle is it?', 'The one with the label. Do not ask about the label. The other one is for Selwyn’s knee.'],
      ['What is Selwyn like?', 'He reads the last page first, and then the first page, and then all of it. Then he goes for a walk. I have tried it. I got rained on.'],
    ],
    asksYou: () => ({
      about: 'mishap',
      says: 'So what did you get wrong on your first day? Everybody has one.',
      answers: Object.entries(MISHAPS).map(([key, { words, reply }]) => [key, words, reply]),
    }),
    closing: 'Right. My tie is in the filing cabinet and I have a call at ten.',
  },
  {
    by: NOOR,
    where: 'The kitchen, on a Friday',
    opening: 'You are looking at the clock. Everybody does, in their second week.',
    asks: [
      ['Why does it run slow?', 'It doesn’t run slow. It’s set slow. A man comes and puts it right, and then Selwyn walks past it. The man has stopped charging us.'],
      ['Who is on the committee?', 'People who read very carefully. Fewer than there were. Do you take sugar?'],
      ['Is that bird seed?', 'It is for the plants.'],
    ],
    asksYou: (_, asked) => ({
      about: 'sugar',
      // Her answer about the committee ends with the same question.
      says: asked.includes(1) ? 'You have not said about the sugar. I only ask once.' : 'Do you take sugar? I only ask once.',
      answers: Object.entries(SUGAR).map(([key, { words, reply }]) => [key, words, reply]),
    }),
    closing: 'Leave the cup. I am doing a tray anyway.',
  },
  {
    by: SELWYN,
    where: 'The bench by the canal',
    opening: 'Sit down, if you can bear it. I come out here for my knee. The knee does not care for it at all, but one likes to be asked.',
    asks: [
      ['Did you really say no to that hamper firm?', 'I wrote them a letter. It was a Monday. Nobody writes a good letter on a Friday. Is that a heron? No. It is a bag.'],
      ['What did you do before this?', 'I sold typewriters. I was very good at it. People wanted so much to believe that the next one would help.'],
      ['What should I be learning?', 'Turn over the last page, even if you know what is on it. I have nothing else. The rest is spelling.'],
    ],
    closing: 'You go on ahead. I am quicker when nobody is waiting.',
  },
  {
    by: WILBUR,
    where: 'The stairs, because the kitchen is being mopped',
    opening: 'I had three interviews here, and I did not get it. Then I had a fourth. Noor says that is a record.',
    asks: [
      ['What went wrong with the first three?', 'I could not tell you. He asked me about my family, and if I was from round here, and then he looked out of the window until it was time for my bus.'],
      ['Why did you keep coming back?', 'The third time I brought my own chair, so that they would have to send it back if they did not want me. They kept the chair for a month.'],
      ['What was the fourth like?', 'He opened the door and he said, “I am so sorry, Mr Rook. When can you start?” I thought that was a funny way round to say it.'],
    ],
    closing: 'It is a good chair. You are sitting on it on Thursdays.',
  },
  {
    by: NOOR,
    where: 'The window ledge',
    opening: 'I am not feeding it. I am moving some seed from one place to another, and it happens to be here.',
    asks: [
      ['Does it have a name?', 'It has a file number. If it had a name I should have to put it on the staff list, and then we would be five.'],
      ['How long have you been here?', 'Since 2009. Mrs Ashby had it all in red books, on strings. On my first day she gave me the key to the petty cash, and she said, “The taxi is a taxi, dear.” That was the whole of the handover.'],
      ['What would you be doing, if not this?', 'The same thing, somewhere with a lift that I liked. No, that is not fair to the lift.'],
    ],
    closing: 'If Wilbur asks, you were helping me with the plants. We have one plant.',
    remembers: (said) => mishapIn(said)?.noor,
    isAfterthought: true,
  },
  {
    by: SELWYN,
    where: 'The front room, with the door open',
    opening: 'I have been tidying. I have found eleven pencils and a tin of gold seals, and I cannot get the lid off. It is probably for the best.',
    asks: [
      ['What were the seals for?', 'We gave out certificates once. Cream card. You put the seal on last, and if it went on straight you felt that you had done something. I was very proud of that seal.'],
      ['Why did you stop?', 'People stopped reading once they saw it. I should know. One of them was me.'],
      ['Why are there so many pencils?', 'One wears them down from the end that does the work. I have always thought that was rather decent of them.'],
    ],
    closing: 'Would you put that on the high shelf? Thank you. Behind the other things.',
  },
  {
    by: WILBUR,
    where: 'The chip shop on the corner',
    opening: 'Just past halfway. I always buy the chips at just past halfway. It is a tradition. I started it with you.',
    asks: [
      ['Do you always have egg with it?', 'It is a family thing. The year my mum was nine there was no Christmas dinner. They had egg and chips, by candles. My gran told them that the money had gone to a good cause. Mum says that it was the best one they ever had. We still do it.'],
      ['Have you always lived round here?', 'No, we moved about. Gran was from here. She would never come back, not even for the day. She said that the hills were too steep.'],
      ['What would you do if you were in charge?', 'Chips on a Friday. And I would have the letter lit up. One of those little brass lamps.'],
    ],
    closing: 'Do not tell Noor about the vinegar. It is on the Quarterly Assurance folder.',
  },
  {
    by: NOOR,
    where: 'The sink, at twenty to six',
    opening: 'You are still here. Good. You can dry.',
    asks: [
      ['Why are there five cups?', 'There are five chairs. I put out five, and I wash one. It takes no longer.'],
      ['Who had the one?', 'Somebody who puts her own cup in the sink and tells me that I should not have. Mind that one, it is chipped. It is the one that she likes.'],
      ['Doesn’t it bother you?', 'The first time that I put out one cup, she looked at it, and then she looked at me, and she was very nice about it. I went and got the other four.'],
    ],
    closing: 'That is the last of them. Turn the light off in the back room, would you? She forgets. No, she doesn’t.',
  },
  {
    by: SELWYN,
    where: 'The front step, in a light rain',
    opening: 'You have caught me coming back. I walk somebody to a taxi. It is good for my knee. It is the stairs that are bad for it.',
    asks: [
      ['Who do you walk?', 'The severest reader that I have ever had. She thinks that you use too many commas. She thinks that you are right, mind you.'],
      ['Do you two talk about work?', 'We talk about buses. In forty years we have never once talked about anything else, and we have always known exactly what we were talking about.'],
      ['Why don’t you take an umbrella?', 'It was raining on another occasion, and I stayed indoors. I have gone off it.'],
    ],
    remembers: (said) => mishapIn(said)?.selwyn,
    closing: 'After you. No, please. I like to see that everybody is in.',
  },
  {
    by: WILBUR,
    where: 'The next desk, with a biscuit that is not his',
    opening: 'I have looked up the letter in the hall. Properly, with a notebook. I wanted to show you that I can.',
    asks: [
      ['What did you find?', 'It is in the leaflet, it was in the Courier, and it is on the wall. That makes three. I have signed for things on two.'],
      ['What does the Courier say?', 'That he capped his pen. It has a photograph of the frame. The reporter never met him, he was out. They had cake with Mrs Ashby.'],
      ['Has Selwyn ever told you about it himself?', 'No. He always says, “You tell it, Wilbur. You tell it better.” So I do. I have added the coat.'],
    ],
    closing: 'I am having it at my wedding. The story, not the letter. If I have one. A wedding.',
    asksYou: (said) => {
      const mishap = mishapIn(said);
      return mishap && {
        about: 'retold',
        says: mishap.wilbur,
        answers: [
          ['right', mishap.truth, 'Is that all? Hold on, I will get it down. It is a lot shorter. It does sound like something that happened.'],
          // Word for word what Selwyn says to him.
          ['kept', 'You tell it better.', 'That is what Selwyn says.'],
        ],
      };
    },
    isAfterthought: true,
  },
  {
    by: NOOR,
    where: 'The kitchen, with the door shut',
    table: ({ sugar }) => (sugar ? SUGAR[sugar]?.table : undefined),
    opening: 'Sit. I am going to say something, and then I am going to talk about biscuits.',
    asks: [
      ['What is it?', 'There is a thing about this place that you should be told, and it isn’t mine to tell. I have asked him to, every January. He says that he will. He means it, too. That is what is so tiring.'],
      ['Is it bad?', 'It is old. I found it when some glass broke. I sat on the hall floor for a while. Then I swept up, and I went back to my desk. That was twenty years ago.'],
      ['Which biscuits?', 'The good ones. Nobody in the back room will touch them. I have put them out every Friday since I came, and I have never once had to buy more on a Monday.'],
    ],
    closing: 'So. Biscuits. The pink wafer is not a biscuit. That is all I have to say about it.',
  },
  {
    by: SELWYN,
    where: 'The hall, under the clock',
    opening: 'You have finished them all. I counted. I used to wonder what I would say to whoever did, and I find that I have not prepared anything.',
    asks: [
      ['Wilbur says you capped your pen on the Friday.', 'He has me saying it on the Friday. I let him. It’s a better day for it.'],
      ['What time is it, really?', 'Four minutes later than that. You are the first one who has asked me and then waited for the answer.'],
      ['Is something the matter?', 'No. I am seventy-nine, and I have filled a pen. Would you be free this Friday? Noor will explain. She has been wanting to.'],
    ],
    closing: 'I shall just stand here for a minute. You go on in, it is warm.',
  },
];
