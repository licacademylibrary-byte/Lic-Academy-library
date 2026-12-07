import type { Unit } from '../types';

export const g8English: Unit = {
  id: 'g8-eng-perfect-passive',
  grade: 8,
  subject: 'english',
  title: 'Perfect Tenses, the Passive and Conditionals',
  summary: 'The present perfect, present perfect vs past simple, the passive voice in the present and the past, and the first conditional.',
  lessons: [
    {
      id: 'present-perfect',
      title: 'The Present Perfect',
      rules: [
        {
          title: 'Form',
          points: ['*have / has + past participle*.', 'Negative: have not (haven’t) / has not (hasn’t) + past participle.', 'Question: Have / Has + subject + past participle?'],
          examples: ['I *have finished* my homework. · She *hasn’t seen* the film. · *Have* you ever *been* to Tyre?'],
        },
        {
          title: 'Uses',
          points: ['An experience at an *unstated* time in the past (ever, never).', 'An action that started in the past and *continues now* (for, since).', 'A recent action with a result now (just, already, yet).'],
          examples: ['We have lived here *for* five years / *since* 2020.'],
          tip: '*for* + a period (for two hours) · *since* + a starting point (since Monday).',
        },
        {
          title: 'Common past participles',
          points: ['Regular verbs: -ed (played, watched).', 'Irregular: go → *gone*, see → *seen*, write → *written*, eat → *eaten*, do → *done*, be → *been*, take → *taken*.'],
        },
      ],
      questions: [
        { type: 'fill', prompt: 'I have already ___ my lunch. (eat)', answers: ['eaten'] },
        { type: 'mcq', prompt: 'She ___ to Paris twice.', options: ['have been', 'has been', 'has go', 'is been'], answer: 1 },
        { type: 'mcq', prompt: 'We have known each other ___ 2019.', options: ['for', 'since', 'ago', 'during'], answer: 1 },
        { type: 'mcq', prompt: 'They have studied English ___ six years.', options: ['for', 'since', 'ago', 'from'], answer: 0 },
        { type: 'match', prompt: 'Match each verb with its past participle.', pairs: [['write', 'written'], ['see', 'seen'], ['take', 'taken'], ['do', 'done']] },
        { type: 'fill', prompt: 'Has he finished the project ___? (end-of-question word)', answers: ['yet'] },
        { type: 'sort', prompt: 'for or since?', groups: ['for', 'since'], items: [['three days', 0], ['last summer', 1], ['a long time', 0], ['8 o’clock', 1], ['2015', 1], ['ten minutes', 0]] },
      ],
    },
    {
      id: 'perfect-vs-past',
      title: 'Present Perfect or Past Simple?',
      rules: [
        {
          title: 'Past simple: finished time',
          points: ['Use the *past simple* when the time is *stated and finished*: yesterday, last week, in 2018, two days ago.'],
          examples: ['I *visited* Byblos *last summer*.'],
        },
        {
          title: 'Present perfect: no finished time',
          points: ['Use the *present perfect* when the time is *not stated*, or the period is *not finished* (today, this week), or with ever / never / just / already / yet / for / since.'],
          examples: ['I *have visited* Byblos. (when? not important)'],
          tip: 'Never use the present perfect with *ago* or *yesterday*: “I have seen him yesterday” is wrong.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I ___ my keys. I can’t find them anywhere!', options: ['lost', 'have lost', 'was losing', 'lose'], answer: 1 },
        { type: 'mcq', prompt: 'We ___ the museum two days ago.', options: ['have visited', 'visited', 'has visited', 'visit'], answer: 1 },
        { type: 'fill', prompt: 'She ___ (call) me yesterday evening.', answers: ['called'] },
        { type: 'mcq', prompt: '___ you ever ___ snow?', options: ['Did / see', 'Have / seen', 'Have / saw', 'Do / seen'], answer: 1 },
        { type: 'sort', prompt: 'Which tense goes with each time expression?', groups: ['Past simple', 'Present perfect'], items: [['yesterday', 0], ['already', 1], ['in 2010', 0], ['never', 1], ['last month', 0], ['just', 1]] },
        { type: 'tf', prompt: '“I have finished it an hour ago” is correct.', answer: false, explain: 'With “ago” use the past simple: I finished it an hour ago.' },
      ],
    },
    {
      id: 'passive-present',
      title: 'The Passive Voice: Present Simple',
      rules: [
        {
          title: 'Active and passive',
          points: ['*Active*: the subject does the action (Farmers *grow* apples).', '*Passive*: the subject receives the action (Apples *are grown* by farmers).', 'We use the passive when the action is more important than who does it, or when the doer is unknown.'],
        },
        {
          title: 'Form',
          points: ['*am / is / are + past participle* (+ by + agent).', 'The object of the active sentence becomes the subject of the passive sentence.'],
          examples: ['They *clean* the classroom every day. → The classroom *is cleaned* every day.', 'People *speak* Arabic in Lebanon. → Arabic *is spoken* in Lebanon.'],
          tip: 'Leave out “by people / by someone / by them” — it adds nothing.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Cedar trees ___ in the mountains of Lebanon.', options: ['find', 'are found', 'is found', 'are finding'], answer: 1 },
        { type: 'fill', prompt: 'English ___ (teach) in many Lebanese schools.', answers: ['is taught'] },
        { type: 'mcq', prompt: 'Choose the passive form of “The baker makes the bread.”', options: ['The bread makes the baker.', 'The bread is made by the baker.', 'The bread was made by the baker.', 'The baker is made by the bread.'], answer: 1 },
        { type: 'fill', prompt: 'These cars ___ (make) in Japan.', answers: ['are made'] },
        { type: 'tf', prompt: 'In a passive sentence, the subject does the action.', answer: false },
        { type: 'order', prompt: 'Put the words in order to make a passive sentence.', items: ['The', 'letters', 'are', 'delivered', 'every', 'morning'] },
      ],
    },
    {
      id: 'passive-past',
      title: 'The Passive Voice: Past Simple',
      rules: [
        {
          title: 'Form',
          points: ['*was / were + past participle* (+ by + agent).', '*was* with a singular subject, *were* with a plural subject.'],
          examples: ['Shakespeare wrote Hamlet. → Hamlet *was written* by Shakespeare.', 'The workers built the bridges. → The bridges *were built* by the workers.'],
        },
        {
          title: 'Questions and negatives',
          points: ['Negative: was not / were not + past participle.', 'Question: Was / Were + subject + past participle?'],
          examples: ['The window *wasn’t broken*. · *Were* the tickets *sold*?'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The telephone ___ by Alexander Graham Bell.', options: ['invented', 'is invented', 'was invented', 'were invented'], answer: 2 },
        { type: 'fill', prompt: 'The windows ___ (clean) yesterday.', answers: ['were cleaned'] },
        { type: 'fill', prompt: 'The match ___ (not / play) because of the rain. Use the short form.', answers: ["wasn't played", 'wasn’t played'] },
        { type: 'mcq', prompt: '___ the students given their results?', options: ['Was', 'Were', 'Did', 'Are been'], answer: 1 },
        { type: 'match', prompt: 'Match the active sentence with its passive form.', pairs: [['Rami broke the vase.', 'The vase was broken by Rami.'], ['They sold the house.', 'The house was sold.'], ['She wrote two poems.', 'Two poems were written by her.']] },
        { type: 'tf', prompt: '“The pyramids were built thousands of years ago” is a passive sentence.', answer: true },
      ],
    },
    {
      id: 'first-conditional',
      title: 'The First Conditional',
      rules: [
        {
          title: 'Form',
          points: ['*If + present simple, … will + base verb*.', 'The if-clause can come first (with a comma) or second (no comma).'],
          examples: ['*If* it *rains*, we *will stay* at home. · We *will stay* at home *if* it *rains*.'],
        },
        {
          title: 'Use',
          points: ['For a *real or likely* situation in the future and its result.', '*unless* = if … not: Unless you hurry, you will be late.'],
          tip: 'Never put *will* in the if-clause: “If it will rain” is wrong.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'If you ___ hard, you will pass.', options: ['will study', 'study', 'studied', 'studies'], answer: 1 },
        { type: 'mcq', prompt: 'If she misses the bus, she ___ late.', options: ['is', 'will be', 'was', 'be'], answer: 1 },
        { type: 'fill', prompt: 'If we ___ (leave) now, we will catch the train.', answers: ['leave'] },
        { type: 'fill', prompt: '___ you water the plants, they will die. (= If you don’t)', answers: ['unless'] },
        { type: 'tf', prompt: '“If it will be sunny, we will go to the beach” is correct.', answer: false, explain: 'No “will” after “if”: If it is sunny, we will go to the beach.' },
        { type: 'match', prompt: 'Match the halves.', pairs: [['If you heat ice,', 'it will melt.'], ['If I finish early,', 'I will call you.'], ['If you don’t eat,', 'you will be hungry.']] },
      ],
    },
  ],
};
