import type { Unit } from '../types';

export const g6EnglishFuture: Unit = {
  id: 'g6-english-future',
  grade: 6,
  subject: 'english',
  title: 'Talking about the Future',
  summary: 'Plans with going to and the present continuous, will for predictions, offers and promises, and future time words.',
  lessons: [
    {
      id: 'going-to-plans',
      title: 'going to for Plans',
      rules: [
        {
          title: 'When do we use it?',
          points: ['We use *going to* for *plans*: things we have already decided to do.'],
          examples: ['I *am going to visit* my cousins this weekend.', 'Rami *is going to learn* the guitar.'],
        },
        {
          title: 'How do we form it?',
          points: ['*am / is / are + going to + base verb*.', 'I → am; he / she / it → is; you / we / they → are.'],
          examples: ['We *are going to paint* the kitchen.', 'She*’s going to buy* a new dress.'],
        },
        {
          title: 'Negatives and questions',
          points: ['Negative: *am not / isn’t / aren’t going to*.', 'Question: put *am / is / are* first.'],
          examples: ['I *’m not going to watch* TV tonight.', '*Are* you *going to play* football? — Yes, I am.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'My parents ___ going to sell the car.', options: ['is', 'are', 'am', 'be'], answer: 1, explain: 'my parents = they → are.' },
        { type: 'fill', prompt: 'Lina is going to ___ (study) medicine.', answers: ['study'], explain: 'going to + base verb.' },
        { type: 'fill', prompt: 'I ___ going to wear my new shoes tomorrow.', answers: ['am'] },
        { type: 'order', prompt: 'Make a sentence.', items: ['We', 'are', 'going', 'to', 'travel', 'tomorrow'] },
        { type: 'mcq', prompt: '___ Karim going to come to the party?', options: ['Does', 'Is', 'Are', 'Will'], answer: 1, explain: 'Karim = he → Is … going to?' },
        { type: 'tf', prompt: '“She is going to cooks dinner” is correct.', answer: false, explain: 'going to + base verb: She is going to cook dinner.' },
      ],
    },
    {
      id: 'going-to-evidence',
      title: 'going to: What We Can See Now',
      rules: [
        {
          title: 'Predictions from what we see',
          points: ['We also use *going to* when we can *see* that something will happen soon.', 'There is a *sign* now: dark clouds, a falling glass, a tired child.'],
          examples: ['Look at those black clouds! It*’s going to rain*.', 'Be careful! You*’re going to fall*.'],
        },
        {
          title: 'Short forms',
          points: ['I am → *I’m* · he is → *he’s* · they are → *they’re*.'],
          examples: ['*He’s going to* miss the bus. He is still in bed!'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The sky is very dark. It ___ rain.', options: ['is going to', 'are going to', 'goes to', 'going to'], answer: 0 },
        { type: 'mcq', prompt: 'Sami is running too fast on the wet floor. He ___.', options: ['falls', 'is going to fall', 'fell', 'is falling down yesterday'], answer: 1, explain: 'We can see the danger now → going to.' },
        { type: 'fill', prompt: 'Hurry up! We ___ going to be late!', answers: ['are'] },
        { type: 'match', prompt: 'Match what you see with what is going to happen.', pairs: [['The glass is at the edge of the table.', 'It’s going to fall.'], ['The baby is rubbing her eyes.', 'She’s going to sleep.'], ['The team is winning 4–0 with one minute left.', 'They’re going to win.']] },
        { type: 'tf', prompt: 'We can use “going to” when we see a sign that something will happen soon.', answer: true },
      ],
    },
    {
      id: 'will',
      title: 'will for Predictions, Offers and Promises',
      rules: [
        {
          title: 'How do we form it?',
          points: ['*will + base verb* for every subject.', 'Short form: *’ll*. Negative: *won’t (will not)*.'],
          examples: ['It *will be* sunny tomorrow.', 'I *won’t forget*.'],
        },
        {
          title: 'When do we use it?',
          points: [
            '*Predictions*: what we think will happen, often with *I think*, *maybe*, *probably*.',
            '*Offers*: deciding to help at the moment of speaking.',
            '*Promises*: I *will* / I *won’t*.',
          ],
          examples: ['I think people *will live* on Mars one day.', 'That bag looks heavy. I*’ll help* you.', 'I promise I *won’t be* late.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: '“I’m thirsty.” — “Wait, I ___ get you some water.”', options: ['’ll', '’m going', 'am', 'was'], answer: 0, explain: 'An offer decided now → will (’ll).' },
        { type: 'fill', prompt: 'I think Lebanon ___ win the match. (use will)', answers: ['will'] },
        { type: 'fill', prompt: 'Don’t worry, Mum. I ___ break your phone. (negative short form)', answers: ['won’t', 'won\'t'] },
        { type: 'mcq', prompt: 'Which sentence is correct?', options: ['She will comes tomorrow.', 'She will come tomorrow.', 'She wills come tomorrow.', 'She will to come tomorrow.'], answer: 1, explain: 'will + base verb, no -s, no “to”.' },
        { type: 'sort', prompt: 'Prediction, offer or promise?', groups: ['Prediction', 'Offer', 'Promise'], items: [['Maybe it will snow next week.', 0], ['I’ll carry your bag.', 1], ['I promise I’ll call you.', 2], ['I think you’ll like this book.', 0], ['I’ll open the window for you.', 1], ['I won’t tell anyone. I promise.', 2]] },
        { type: 'tf', prompt: '“will” changes with he / she / it: “he wills”.', answer: false, explain: 'will is the same for every subject.' },
      ],
    },
    {
      id: 'present-continuous-future',
      title: 'Present Continuous for Arrangements',
      rules: [
        {
          title: 'Fixed plans',
          points: ['We can use the *present continuous* for plans with a *fixed time or place*, often with other people.', 'We usually say *when*: tonight, on Friday, at 5 o’clock.'],
          examples: ['I*’m meeting* Lina at the café at 4.', 'We*’re flying* to Paris on Sunday.'],
        },
        {
          title: 'Now or future?',
          points: ['The time word tells us: *now* → happening now; *tomorrow* → a plan.'],
          examples: ['I*’m eating* now. (now)', 'I*’m eating* at my aunt’s house tomorrow. (future plan)'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which sentence talks about the future?', options: ['Rami is playing football now.', 'Rami is playing football on Saturday.', 'Rami is playing football at the moment.', 'Look! Rami is playing football.'], answer: 1, explain: '“on Saturday” shows a future plan.' },
        { type: 'fill', prompt: 'We ___ (have) a party on Friday evening.', answers: ['are having'] },
        { type: 'fill', prompt: 'My grandparents are ___ (come) to visit tomorrow.', answers: ['coming'] },
        { type: 'sort', prompt: 'Now or future?', groups: ['Now', 'Future plan'], items: [['She’s reading at the moment.', 0], ['She’s seeing the dentist tomorrow.', 1], ['Listen! They’re singing.', 0], ['They’re leaving next week.', 1], ['I’m cooking right now.', 0]] },
        { type: 'tf', prompt: '“I’m meeting Hiba after school today” talks about a plan.', answer: true },
      ],
    },
    {
      id: 'future-time-words',
      title: 'Future Time Words',
      rules: [
        {
          title: 'Words that show the future',
          points: ['*tomorrow*, *tomorrow morning*, *tonight*, *soon*', '*next* week / month / year / Monday', '*in* two days, *in* an hour, *in* 2030'],
          examples: ['I’ll see you *in ten minutes*.', 'We’re going to move house *next year*.'],
        },
        {
          title: 'Choosing the form',
          points: ['*Plan* already decided → *going to* (or present continuous with a time).', '*Opinion or guess* → *will*.', '*Help decided now* → *will*.'],
          tip: 'Say “next week” (not “the next week”) and “in two days” (not “after two days”) for the future.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The exam is ___ Monday.', options: ['next', 'last', 'ago', 'yesterday'], answer: 0 },
        { type: 'fill', prompt: 'The film starts ___ five minutes. Hurry!', answers: ['in'] },
        { type: 'sort', prompt: 'Past or future time word?', groups: ['Past', 'Future'], items: [['next year', 1], ['last year', 0], ['tomorrow', 1], ['yesterday', 0], ['in a week', 1], ['a week ago', 0]] },
        { type: 'mcq', prompt: 'I’ve bought the paint. I ___ paint my room this weekend.', options: ['will', 'am going to', 'painted', 'paint'], answer: 1, explain: 'A plan already decided (the paint is bought) → going to.' },
        { type: 'match', prompt: 'Match each sentence with its meaning.', pairs: [['I think it will be cold tomorrow.', 'a guess'], ['I’ll answer the door!', 'an offer'], ['I’m going to join a club next month.', 'a plan']] },
        { type: 'tf', prompt: '“Tonight” is a future time word.', answer: true },
      ],
    },
  ],
};
