import type { Unit } from '../types';

export const g9EnglishWishes: Unit = {
  id: 'g9-english-wishes',
  grade: 9,
  subject: 'english',
  title: 'Wishes, Regrets and Mixed Conditionals',
  summary: 'wish and if only with the past simple, past perfect and would, mixed conditionals, and expressing regret with should have.',
  lessons: [
    {
      id: 'g9-wish-present',
      title: 'Wishes About Now',
      rules: [
        {
          title: 'wish + past simple',
          points: ['Use *wish + past simple* for a *present* situation that you would like to be different.', 'The verb is past, but the meaning is *now*.', 'With *be*, we often use *were* for all persons.'],
          examples: ['I don’t have a bike. → I wish I *had* a bike.', 'I live far from school. → I wish I *lived* closer.', 'I’m short. → I wish I *were* taller.'],
        },
        {
          title: 'wish + could, if only',
          points: ['*wish + could* for an ability you don’t have.', '*If only* means the same as *I wish*, but it is stronger.'],
          examples: ['I can’t swim. → I wish I *could* swim.', '*If only* I *knew* her phone number!'],
          tip: 'Don’t use the present after wish: “I wish I have a bike” ✗ → I wish I *had* a bike ✓.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I don’t have a bike. I wish I ___ a bike.', options: ['have', 'had', 'will have', 'am having'], answer: 1 },
        { type: 'mcq', prompt: 'I’m short. I wish I ___ taller.', options: ['am', 'were', 'be', 'will be'], answer: 1 },
        { type: 'fill', prompt: 'I can’t swim. I wish I ___ swim.', answers: ['could'] },
        { type: 'tf', prompt: '“I wish I knew the answer” talks about the past.', answer: false, explain: 'wish + past simple is about now: I don’t know the answer.' },
        { type: 'match', prompt: 'Match each situation with a wish.', pairs: [['I live far from school.', 'I wish I lived closer to school.'], ['I can’t speak French.', 'I wish I could speak French.'], ['It’s so hot today.', 'I wish it were cooler.'], ['My brother is always busy.', 'I wish he had more free time.']] },
        { type: 'fill', prompt: 'If only I ___ (know) her phone number! I could call her.', answers: ['knew'] },
        { type: 'order', prompt: 'Put the words in order.', items: ['If', 'only', 'we', 'had', 'a', 'garden'] },
      ],
    },
    {
      id: 'g9-wish-past',
      title: 'Regrets About the Past',
      rules: [
        {
          title: 'wish + past perfect',
          points: ['Use *wish / if only + past perfect (had + past participle)* to talk about a *past* event you regret.', 'The sentence means the *opposite* of what really happened.'],
          examples: ['I failed the test. → I wish I *had studied* harder. (I didn’t study.)', 'I ate too much. → If only I *hadn’t eaten* so much! (I did eat a lot.)'],
        },
        {
          title: 'Now or the past?',
          points: ['About *now* → wish + *past simple*: I wish I *had* a car.', 'About the *past* → wish + *past perfect*: I wish I *had bought* that car.'],
          tip: 'Look for time words: *yesterday*, *last night*, *when I was young* point to the past perfect.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I failed the test. I wish I ___ harder.', options: ['studied', 'had studied', 'would study', 'have studied'], answer: 1 },
        { type: 'fill', prompt: 'If only I ___ said that to her! Now she is upset.', answers: ['hadn’t', "hadn't", 'had not'] },
        { type: 'mcq', prompt: 'Rami wishes he ___ to the party last night. Everyone says it was great.', options: ['went', 'had gone', 'would go', 'goes'], answer: 1 },
        { type: 'sort', prompt: 'Is each wish about now or about the past?', groups: ['About now', 'About the past'], items: [['I wish I had a dog.', 0], ['I wish I had bought that jacket.', 1], ['If only I lived by the sea.', 0], ['If only I hadn’t lost my keys.', 1], ['I wish I could drive.', 0], ['I wish we had taken a taxi.', 1]] },
        { type: 'tf', prompt: '“I wish I had gone” means I did not go.', answer: true },
        { type: 'mcq', prompt: '“I wish I hadn’t eaten so much.” What really happened?', options: ['I ate a lot.', 'I didn’t eat much.', 'I will eat a lot.', 'I am eating now.'], answer: 0, explain: 'A wish means the opposite of the real situation.' },
      ],
    },
    {
      id: 'g9-wish-would',
      title: 'wish + would',
      rules: [
        {
          title: 'Wanting someone or something to change',
          points: ['*wish + someone / something + would + base verb*: you are *annoyed* by a habit or want a situation to change.', 'It is about *other people or things*, not about yourself.'],
          examples: ['I wish my brother *would put* his clothes away.', 'I wish it *would stop* raining!', 'I wish you *would listen* to me.'],
        },
        {
          title: 'would or past simple?',
          points: ['For *actions* that someone could change → *would*.', 'For *states* (be, have, know, live) → *past simple*.', 'About *yourself* → past simple or could.'],
          examples: ['I wish I *had* blue eyes. ✓ (state)', 'I wish I *could* drive. ✓ (myself)'],
          tip: '“I wish I would be taller” ✗ → I wish I *were* taller ✓.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'My brother always leaves his clothes on the floor. I wish he ___ them away.', options: ['puts', 'would put', 'had put', 'will put'], answer: 1 },
        { type: 'tf', prompt: '“I wish I would be taller” is correct.', answer: false, explain: 'Don’t use would about yourself or about a state: I wish I were taller.' },
        { type: 'fill', prompt: 'I wish it ___ stop raining! We want to go out.', answers: ['would'] },
        { type: 'mcq', prompt: 'Choose the correct sentence.', options: ['I wish you would stop shouting.', 'I wish you will stop shouting.', 'I wish you stop shouting.', 'I wish you stopped to shout.'], answer: 0 },
        { type: 'sort', prompt: 'Which form does each wish use?', groups: ['wish + would (an action to change)', 'wish + past simple (a state)'], items: [['I wish my neighbours would turn their music down.', 0], ['I wish I had blue eyes.', 1], ['I wish you would listen to me.', 0], ['I wish I knew more people here.', 1], ['I wish the bus would come.', 0]] },
        { type: 'match', prompt: 'Match each form with its use.', pairs: [['wish + past simple', 'A present situation'], ['wish + past perfect', 'A past regret'], ['wish + would', 'Someone’s annoying habit'], ['wish + could', 'An ability you don’t have']] },
      ],
    },
    {
      id: 'g9-mixed-conditionals',
      title: 'Mixed Conditionals',
      rules: [
        {
          title: 'Past condition → present result',
          points: ['*If + past perfect, … would + base verb (now)*.', 'An imagined change in the *past* and its result *now*.'],
          examples: ['If I *had eaten* breakfast, I *wouldn’t be* hungry now. (I didn’t eat, so I’m hungry.)', 'If we *had taken* the map, we *wouldn’t be* lost now.'],
        },
        {
          title: 'Present condition → past result',
          points: ['*If + past simple, … would have + past participle*.', 'Something that is *always or generally true* and its effect on the *past*.'],
          examples: ['If Karim *weren’t* so shy, he *would have spoken* to Lina at the party yesterday.'],
        },
        {
          title: 'Compare',
          points: ['Second: If I *were* rich, I *would buy* a house. (now → now)', 'Third: If I *had saved*, I *would have bought* it. (past → past)', 'Mixed: If I *had saved*, I *would have* a car now. (past → now)'],
          tip: 'Look for *now*, *today* or *yesterday* in the sentence to choose the right form.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'If I had eaten breakfast, I ___ hungry now.', options: ['wouldn’t be', 'wouldn’t have been', 'won’t be', 'am not'], answer: 0, explain: 'Past condition, result now → would + base verb.' },
        { type: 'mcq', prompt: 'If Karim weren’t so shy, he ___ to Lina at the party yesterday.', options: ['would speak', 'would have spoken', 'will speak', 'had spoken'], answer: 1, explain: 'Present condition (he is shy), past result (yesterday) → would have + past participle.' },
        { type: 'fill', prompt: 'If we had taken the map, we ___ be lost now.', answers: ['wouldn’t', "wouldn't", 'would not'] },
        { type: 'tf', prompt: '“If I had saved money last year, I would have a car now” joins a past condition with a present result.', answer: true },
        { type: 'mcq', prompt: '“If she had taken the job in Dubai, she would live there now.” What is true?', options: ['She took the job and lives in Dubai.', 'She didn’t take the job and doesn’t live in Dubai.', 'She will take the job soon.', 'She lives in Dubai now.'], answer: 1 },
        { type: 'sort', prompt: 'Third or mixed conditional?', groups: ['Third (past → past)', 'Mixed (past → now)'], items: [['If I had slept well, I wouldn’t be tired now.', 1], ['If I had slept well, I wouldn’t have failed the test.', 0], ['If he had won the lottery, he would be rich today.', 1], ['If they had left earlier, they would have caught the bus.', 0]] },
      ],
    },
    {
      id: 'g9-regrets',
      title: 'Expressing Regret',
      rules: [
        {
          title: 'should have / shouldn’t have',
          points: ['*should have + past participle*: it was a good idea, but it *didn’t* happen.', '*shouldn’t have + past participle*: it happened, but it was a *bad* idea.', 'Use it for your own regrets or to criticise someone.'],
          examples: ['I missed the bus. I *should have left* earlier.', 'I’m so tired. I *shouldn’t have gone* to bed so late.', 'You *should have told* me! I would have helped.'],
        },
        {
          title: 'Ways to say the same regret',
          points: ['I *wish* I had listened. = *If only* I had listened! = I *should have* listened.'],
          tip: 'For a past regret, never use the past simple after wish / if only: “If only I didn’t forget yesterday” ✗ → If only I *hadn’t forgotten* ✓.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I’m so tired. I ___ to bed so late.', options: ['shouldn’t go', 'shouldn’t have gone', 'wouldn’t go', 'mustn’t go'], answer: 1 },
        { type: 'fill', prompt: 'You should ___ told me! I would have helped.', answers: ['have'] },
        { type: 'mcq', prompt: '“I wish I had listened to my teacher” means the same as…', options: ['I should have listened to my teacher.', 'I should listen to my teacher.', 'I would listen to my teacher.', 'I listened to my teacher.'], answer: 0 },
        { type: 'match', prompt: 'Match each situation with a regret or wish.', pairs: [['I missed the bus.', 'I should have left earlier.'], ['I have no money left.', 'I wish I hadn’t spent it all.'], ['My sister keeps taking my things.', 'I wish she would ask first.'], ['I can’t play the piano.', 'I wish I could play it.']] },
        { type: 'tf', prompt: '“If only” is a stronger way of saying “I wish”.', answer: true },
        { type: 'mcq', prompt: 'Choose the correct sentence.', options: ['If only I didn’t forget her birthday yesterday.', 'If only I hadn’t forgotten her birthday yesterday.', 'If only I wouldn’t forget her birthday yesterday.', 'If only I don’t forget her birthday yesterday.'], answer: 1 },
        { type: 'order', prompt: 'Put the words in order.', items: ['We', 'should', 'have', 'booked', 'a', 'table'] },
      ],
    },
  ],
};
