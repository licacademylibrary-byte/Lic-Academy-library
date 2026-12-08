import type { Unit } from '../types';

export const g9EnglishNarrative: Unit = {
  id: 'g9-english-narrative',
  grade: 9,
  subject: 'english',
  title: 'Telling Stories: Narrative Tenses',
  summary: 'The past simple and past continuous, the past perfect simple and continuous, used to and would, and choosing the right tense to tell a story.',
  lessons: [
    {
      id: 'g9-past-simple-continuous',
      title: 'Past Simple and Past Continuous',
      rules: [
        {
          title: 'Two past tenses',
          points: ['*Past simple* (verb + -ed or irregular form): finished actions and the *main events* of a story, one after the other.', '*Past continuous* (was / were + -ing): an action *in progress* at a moment in the past; the *background* of a story.'],
          examples: ['The sun *was shining* and people *were swimming*. (background)', 'Suddenly, a boy *shouted* for help. A lifeguard *ran* into the sea. (main events)'],
        },
        {
          title: 'when and while',
          points: ['A long action (past continuous) is *interrupted* by a short action (past simple).', '*while* + the long action · *when* + the short action.', 'Two past simple actions with *when* happen *one after the other*.'],
          examples: ['I *was cooking* dinner *when* the lights *went* out.', '*While* Lina *was walking* home, she *met* an old friend.', '*When* the phone *rang*, I *answered* it. (first it rang, then I answered)'],
          tip: 'State verbs (know, like, want, believe, own) are not used in the continuous: “I was knowing” ✗ → I *knew* ✓.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I ___ dinner when the lights went out.', options: ['cooked', 'was cooking', 'had cooked', 'cook'], answer: 1, explain: 'A long action in progress (was cooking) interrupted by a short one (went out).' },
        { type: 'mcq', prompt: 'While Lina was walking home, she ___ an old friend.', options: ['was meeting', 'met', 'had been meeting', 'meets'], answer: 1, explain: 'Meeting the friend is the short action that interrupts the walk → past simple.' },
        { type: 'fill', prompt: 'They ___ (play) football when it started to rain.', answers: ['were playing'] },
        { type: 'tf', prompt: '“When the phone rang, I answered it.” This means I answered after it rang.', answer: true, explain: 'Two past simple actions joined by “when” happen one after the other.' },
        { type: 'sort', prompt: 'Background or main event of the story?', groups: ['Background', 'Main event'], items: [['The sun was shining.', 0], ['Birds were singing in the trees.', 0], ['Suddenly, a car crashed into a wall.', 1], ['Karim ran to help the driver.', 1], ['Children were playing in the park.', 0]] },
        { type: 'mcq', prompt: 'Choose the correct sentence.', options: ['I was knowing the answer.', 'I knew the answer.', 'I was know the answer.', 'I knowed the answer.'], answer: 1, explain: '“know” is a state verb, so no continuous form; its past is “knew”.' },
        { type: 'order', prompt: 'Put the words in order.', items: ['Rami', 'was', 'driving', 'to', 'Byblos', 'when', 'his', 'phone', 'rang'] },
      ],
    },
    {
      id: 'g9-past-perfect',
      title: 'The Past Perfect Simple',
      rules: [
        {
          title: 'Form',
          points: ['*had + past participle* for every subject.', 'Short form: I*’d*, she*’d*. Negative: *had not = hadn’t*. Question: *Had* you … ?'],
          examples: ['She *had finished*. · We *hadn’t eaten*. · *Had* they *left*?'],
        },
        {
          title: 'Use: the earlier past',
          points: ['Use it for an action that happened *before* another past action or time. It takes us “further back” in the story.', 'Common words: *before*, *after*, *already*, *just*, *never … before*, *by the time*.'],
          examples: ['When we arrived, the film *had already started*. (The film started first.)', 'Maya was nervous because she *had never flown* before.', '*By the time* the ambulance came, the man *had woken* up.'],
          tip: 'Compare: When I got to the station, the train *left*. (I saw it leave.) · When I got to the station, the train *had left*. (It was already gone.)',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'When we arrived at the cinema, the film ___. We missed the beginning.', options: ['started', 'had already started', 'was starting', 'has started'], answer: 1, explain: 'The film started before we arrived → past perfect.' },
        { type: 'fill', prompt: 'By the time the ambulance came, the man ___ up. (wake)', answers: ['had woken', '’d woken', "'d woken"], explain: 'The past participle of “wake” is “woken”.' },
        { type: 'mcq', prompt: 'Maya was nervous on the plane because she ___ before.', options: ['never flew', 'had never flown', 'has never flown', 'was never flying'], answer: 1 },
        { type: 'tf', prompt: '“When I got to the station, the train left” and “When I got to the station, the train had left” mean the same.', answer: false, explain: 'With “left” the train left as I arrived; with “had left” it was already gone.' },
        { type: 'order', prompt: '“When Karim got home, he saw that someone had broken the window.” Put the events in the order they happened.', items: ['Someone broke the window.', 'Karim got home.', 'Karim saw the broken window.'] },
        { type: 'match', prompt: 'Match each verb with its past participle.', pairs: [['go', 'gone'], ['write', 'written'], ['eat', 'eaten'], ['forget', 'forgotten'], ['take', 'taken']] },
      ],
    },
    {
      id: 'g9-past-perfect-continuous',
      title: 'The Past Perfect Continuous',
      rules: [
        {
          title: 'Form',
          points: ['*had been + -ing* for every subject.'],
          examples: ['They *had been waiting* for two hours. · She *hadn’t been sleeping* well.'],
        },
        {
          title: 'Uses',
          points: ['An activity that *continued up to* a moment in the past; often with *for* or *since* (how long).', 'To *explain a past result* that we could see.'],
          examples: ['They *had been waiting* for two hours when the bus finally came.', 'Tala’s eyes were red because she *had been crying*.', 'The ground was wet. It *had been raining*.'],
        },
        {
          title: 'Simple or continuous?',
          points: ['*had been + -ing*: the activity and *how long*.', '*had + past participle*: a *finished* result or *how many*.'],
          examples: ['She *had been reading* all morning. · She *had read* four chapters by lunchtime.'],
          tip: 'State verbs stay simple: “I had been knowing him for years” ✗ → I *had known* him for years ✓.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'They ___ for two hours when the bus finally came.', options: ['were waiting', 'had been waiting', 'have been waiting', 'waited'], answer: 1, explain: 'An activity continuing up to a past moment, with “for” → past perfect continuous.' },
        { type: 'fill', prompt: 'Tala’s eyes were red because she had ___ crying.', answers: ['been'] },
        { type: 'mcq', prompt: 'By 2020, my grandfather ___ in the same shop in Saida for forty years.', options: ['had been working', 'was working', 'has worked', 'works'], answer: 0 },
        { type: 'mcq', prompt: 'By noon, Rami ___ three emails.', options: ['had been writing', 'had written', 'was writing', 'has been writing'], answer: 1, explain: '“Three emails” is how many, a finished result → past perfect simple.' },
        { type: 'tf', prompt: '“I had been knowing him for years” is correct.', answer: false, explain: '“know” is a state verb: I had known him for years.' },
        { type: 'sort', prompt: 'Past perfect simple or continuous?', groups: ['had + past participle', 'had been + -ing'], items: [['She had read four chapters by lunchtime.', 0], ['She had been reading all morning.', 1], ['The ground was wet. It had been raining.', 1], ['We had visited Tyre twice before.', 0], ['He was out of breath because he had been running.', 1]] },
      ],
    },
    {
      id: 'g9-used-to-would',
      title: 'used to and would',
      rules: [
        {
          title: 'used to + base verb',
          points: ['Past *habits* and past *states* that are *not true now*.', 'Negative: *didn’t use to*. Question: *Did* you *use to* … ?'],
          examples: ['I *used to have* long hair. (I don’t now.)', 'We *didn’t use to* like olives. · *Did* you *use to* walk to school?'],
          tip: 'After did / didn’t, write *use to*, not “used to”.',
        },
        {
          title: 'would + base verb',
          points: ['*Repeated actions* in the past, often in stories and memories.', '*would* is *not* used for states (have, be, live, like, know).'],
          examples: ['Every summer, we *would go* to the beach in Jbeil and swim all day.', 'My grandmother *used to live* in a village. ✓ (“would live” ✗: a state)'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I ___ have long hair, but now it is short.', options: ['would', 'used to', 'use to', 'was used to'], answer: 1, explain: 'Having long hair is a state, so “would” is not possible.' },
        { type: 'tf', prompt: '“My grandmother would live in a village” is a correct way to talk about a past state.', answer: false, explain: '“live” here is a state → used to live.' },
        { type: 'fill', prompt: 'Did you ___ walk to school when you were young?', answers: ['use to'] },
        { type: 'mcq', prompt: 'Every summer, we ___ go to the beach in Jbeil and swim all day.', options: ['would', 'were', 'are used', 'had'], answer: 0 },
        { type: 'sort', prompt: 'Which words can fill the gap?', groups: ['used to or would', 'only used to'], items: [['Every evening we ___ play cards.', 0], ['He ___ be very shy.', 1], ['I ___ have a dog called Max.', 1], ['On Sundays my father ___ cook breakfast.', 0], ['They ___ live in Tripoli.', 1], ['She ___ read us a story before bed.', 0]] },
        { type: 'mcq', prompt: 'Choose the correct negative.', options: ['I didn’t used to like olives.', 'I didn’t use to like olives.', 'I wouldn’t to like olives.', 'I not used to like olives.'], answer: 1 },
      ],
    },
    {
      id: 'g9-telling-a-story',
      title: 'Putting a Story Together',
      rules: [
        {
          title: 'Which tense does which job?',
          points: ['*Past continuous*: set the scene (background).', '*Past simple*: the main events, in order.', '*Past perfect*: go back to something earlier.', '*Past perfect continuous*: how long something had been going on.', '*used to / would*: habits before the story.'],
          examples: ['It *was raining*. Rami *had been driving* for hours and he *was* tired. Suddenly, he *saw* a light. Someone *had left* a door open.'],
        },
        {
          title: 'Story words',
          points: ['*One day*, *One evening*: start the story.', '*Suddenly*, *Then*, *As soon as*, *By the time*: move it on.', '*Eventually*, *In the end*: finish it.'],
          examples: ['*As soon as* I *opened* the door, the cat *ran* out.'],
          tip: 'Stay in the past: don’t jump to the present simple in the middle of a past story.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each tense with its job in a story.', pairs: [['Past simple', 'Main events in order'], ['Past continuous', 'Background, actions in progress'], ['Past perfect', 'Something that happened earlier'], ['Past perfect continuous', 'How long something had been going on'], ['used to / would', 'Past habits']] },
        { type: 'mcq', prompt: 'It was a cold night. The wind ___ and rain was falling.', options: ['was blowing', 'is blowing', 'has blown', 'blows'], answer: 0, explain: 'Background in a past story → past continuous.' },
        { type: 'order', prompt: 'Put the story in order.', items: ['One evening, Karim was walking home from work.', 'Suddenly, he heard a noise behind him.', 'He turned around and saw a small dog.', 'In the end, he took it home with him.'] },
        { type: 'fill', prompt: 'As soon as I ___ (open) the door, the cat ran out.', answers: ['opened'] },
        { type: 'mcq', prompt: '___ I was waiting for the bus, it started to rain.', options: ['While', 'Suddenly', 'By the time', 'After'], answer: 0 },
        { type: 'mcq', prompt: 'Which sentence has a tense mistake?', options: ['She was tired because she had been running.', 'When I arrived, everyone had left.', 'While we were eating, the phone was suddenly ringing.', 'He used to live in Zahle.'], answer: 2, explain: 'A sudden short action interrupting another → past simple: the phone suddenly rang.' },
      ],
    },
  ],
};
