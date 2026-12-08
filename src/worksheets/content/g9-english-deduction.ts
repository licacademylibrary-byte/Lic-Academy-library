import type { Unit } from '../types';

export const g9EnglishDeduction: Unit = {
  id: 'g9-english-deduction',
  grade: 9,
  subject: 'english',
  title: 'Modals of Deduction and Speculation',
  summary: 'must, can’t, might, may and could for deductions about the present, continuous deductions, and must have, can’t have and might have for the past.',
  lessons: [
    {
      id: 'g9-must-cant',
      title: 'Being Sure: must and can’t',
      rules: [
        {
          title: 'must',
          points: ['*must + base verb*: you are *almost sure* something is true, because of the evidence.'],
          examples: ['Rami has worked all day without a break. He *must be* exhausted.', 'The lights are off and nobody answers. They *must be* out.'],
        },
        {
          title: 'can’t',
          points: ['*can’t + base verb*: you are *almost sure* something is *not* true.', 'For deduction, the opposite of *must* is *can’t*, not mustn’t.'],
          examples: ['That *can’t be* Lina at the door. She’s in Paris this week.', 'You’ve just eaten a big meal. You *can’t be* hungry!'],
          tip: '*must* can also mean a rule (You must wear a uniform). In deduction it means “I’m sure”.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Rami has been working all day without a break. He ___ be exhausted.', options: ['must', 'can’t', 'mustn’t', 'might not'], answer: 0 },
        { type: 'mcq', prompt: 'That ___ be Lina at the door. She’s in Paris this week.', options: ['must', 'can’t', 'mustn’t', 'should'], answer: 1 },
        { type: 'tf', prompt: 'In deduction, the opposite of “must” is “mustn’t”.', answer: false, explain: 'The opposite of must (sure it’s true) is can’t (sure it’s not true). “mustn’t” means “not allowed”.' },
        { type: 'fill', prompt: 'The lights are off and nobody answers the door. They ___ be out.', answers: ['must'] },
        { type: 'sort', prompt: 'must or can’t?', groups: ['must', 'can’t'], items: [['She smiles all the time. She ___ be happy.', 0], ['He’s only ten. He ___ be a university student.', 1], ['You’ve just eaten a big meal. You ___ be hungry.', 1], ['Look at all those trophies. He ___ be a great player.', 0], ['This bag ___ be Maya’s. Hers is red, and this one is blue.', 1]] },
        { type: 'mcq', prompt: 'Which sentence is a deduction, not a rule?', options: ['You must wear a uniform at school.', 'You must be tired after that long trip.', 'You must not smoke here.', 'Students must arrive by eight.'], answer: 1 },
      ],
    },
    {
      id: 'g9-might-could',
      title: 'Possibility: might, may and could',
      rules: [
        {
          title: 'might, may, could',
          points: ['*might / may / could + base verb*: it is *possibly* true, but you are *not sure*.'],
          examples: ['I’m not sure where Karim is. He *might be* at the gym.', 'Take an umbrella. It *could rain* later.'],
        },
        {
          title: 'Negatives',
          points: ['*might not / may not*: possibly *not* true.', '*couldn’t* is like *can’t*: you are *sure* it is not true.'],
          examples: ['She *might not be* at home. (perhaps she isn’t)', 'She *can’t / couldn’t be* at home. (I’m sure she isn’t)'],
        },
        {
          title: 'How sure are you?',
          points: ['It *is* true → It *must* be true → It *might* be true → It *can’t* be true → It *isn’t* true.'],
          tip: 'Don’t say “could not” when you mean “perhaps not”: use *might not*.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I’m not sure where Karim is. He ___ be at the gym.', options: ['must', 'might', 'can’t', 'mustn’t'], answer: 1 },
        { type: 'tf', prompt: '“She might not be at home” and “She can’t be at home” mean the same.', answer: false, explain: '“might not” = perhaps not; “can’t” = I’m sure she isn’t.' },
        { type: 'fill', prompt: 'Take an umbrella. It ___ rain later.', answers: ['might', 'may', 'could'] },
        { type: 'mcq', prompt: 'Which sentence shows the speaker is NOT sure?', options: ['That must be the new teacher.', 'That can’t be the new teacher.', 'That could be the new teacher.', 'That is the new teacher.'], answer: 2 },
        { type: 'match', prompt: 'Match each modal with its meaning.', pairs: [['must', 'I’m almost sure it’s true.'], ['might / could', 'It’s possibly true.'], ['might not', 'It’s possibly not true.'], ['can’t', 'I’m almost sure it’s not true.']] },
        { type: 'order', prompt: 'Order from most sure it is true to most sure it is not true.', items: ['It is true.', 'It must be true.', 'It might be true.', 'It can’t be true.', 'It isn’t true.'] },
      ],
    },
    {
      id: 'g9-deduction-continuous',
      title: 'Deductions About Actions Now',
      rules: [
        {
          title: 'modal + be + -ing',
          points: ['For an action *in progress now*: *must / might / could / can’t + be + -ing*.'],
          examples: ['I can hear water running. Someone *must be having* a shower.', 'Maya isn’t answering. She *might be driving*.', 'The children *can’t be playing* outside. It’s pouring with rain!'],
        },
        {
          title: 'State or action?',
          points: ['A state: *modal + be + adjective / place*: She must be *tired*. They might be *at the beach*.', 'An action now: *modal + be + -ing*: She must be *sleeping*. They might be *swimming*.'],
          tip: 'Don’t forget *be* and *-ing*: “He must be work now” ✗ → He must be *working* now ✓.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Maya isn’t answering her phone. She ___ driving.', options: ['might be', 'might', 'is be', 'might to be'], answer: 0 },
        { type: 'fill', prompt: 'I can hear water running. Someone must ___ having a shower.', answers: ['be'] },
        { type: 'mcq', prompt: 'The children ___ playing football in the garden. It’s pouring with rain and the garden is empty!', options: ['must be', 'can’t be', 'might be', 'could be'], answer: 1, explain: 'The garden is empty, so you are sure they are not playing there → can’t be.' },
        { type: 'tf', prompt: '“He must be work now” is correct.', answer: false, explain: 'Use be + -ing: He must be working now.' },
        { type: 'sort', prompt: 'A state or an action in progress?', groups: ['modal + be (a state)', 'modal + be + -ing (an action now)'], items: [['She must be tired.', 0], ['She must be sleeping.', 1], ['They might be at the beach.', 0], ['They might be swimming.', 1], ['He can’t be serious.', 0], ['He can’t be studying with the TV so loud.', 1]] },
        { type: 'match', prompt: 'Match the evidence with the deduction.', pairs: [['There’s loud music next door.', 'They must be having a party.'], ['Karim is wearing his football boots.', 'He must be going to training.'], ['I can smell something delicious.', 'Someone must be cooking.'], ['Lina is laughing at her phone.', 'She might be watching a funny video.']] },
      ],
    },
    {
      id: 'g9-must-have',
      title: 'Past Deduction: must have and can’t have',
      rules: [
        {
          title: 'must have + past participle',
          points: ['You are *almost sure* something happened in the past.'],
          examples: ['The streets are wet. It *must have rained* in the night.', 'I can’t find my keys. I *must have left* them at home.'],
        },
        {
          title: 'can’t have / couldn’t have + past participle',
          points: ['You are *almost sure* something did *not* happen.'],
          examples: ['Tala *can’t have broken* the window. She was at school all day.', 'They *couldn’t have seen* the film. It only came out today.'],
          tip: 'Use the *past participle* after have: “must have forgot” ✗ → must have *forgotten* ✓. Never “must had” or “must has”.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The streets are wet. It ___ rained in the night.', options: ['must have', 'can’t have', 'must', 'might not'], answer: 0 },
        { type: 'mcq', prompt: 'Tala ___ the window. She was at school all day.', options: ['must have broken', 'can’t have broken', 'must break', 'can’t break'], answer: 1 },
        { type: 'fill', prompt: 'I can’t find my keys. I must have ___ them at home. (leave)', answers: ['left'] },
        { type: 'tf', prompt: '“He must have forgot my birthday” is correct.', answer: false, explain: 'Use the past participle: must have forgotten.' },
        { type: 'sort', prompt: 'must have or can’t have?', groups: ['must have', 'can’t have'], items: [['The house is very clean. Someone ___ tidied it.', 0], ['She got 100% in the test. She ___ studied a lot.', 0], ['They ___ seen the film. It only came out today.', 1], ['Rami is limping. He ___ hurt his leg.', 0], ['You ___ walked here in five minutes. It’s five kilometres!', 1]] },
        { type: 'mcq', prompt: 'Choose the correct sentence.', options: ['She must had left early.', 'She must have left early.', 'She must has left early.', 'She must have leave early.'], answer: 1 },
      ],
    },
    {
      id: 'g9-might-have',
      title: 'Past Speculation: might have and could have',
      rules: [
        {
          title: 'might / may / could have + past participle',
          points: ['*Perhaps* something happened in the past, but you are not sure.', '*might not have / may not have*: perhaps it did *not* happen.'],
          examples: ['Karim is late. He *might have missed* the bus.', 'Maya didn’t come. She *may have been* ill.', 'She *might not have heard* the phone.'],
        },
        {
          title: 'All the past forms',
          points: ['*must have gone*: I’m sure he went.', '*might / could have gone*: perhaps he went.', '*might not have gone*: perhaps he didn’t go.', '*can’t / couldn’t have gone*: I’m sure he didn’t go.'],
          tip: '*couldn’t have* means “sure it didn’t happen”, so it is not the same as *might not have*.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Karim is late. He ___ missed the bus, but I’m not sure.', options: ['must have', 'might have', 'can’t have', 'should have'], answer: 1 },
        { type: 'fill', prompt: 'I don’t know why Maya didn’t come. She ___ have been ill.', answers: ['might', 'may', 'could'] },
        { type: 'mcq', prompt: 'Which sentence means “Perhaps she didn’t hear the phone”?', options: ['She can’t have heard the phone.', 'She might not have heard the phone.', 'She must have heard the phone.', 'She mustn’t hear the phone.'], answer: 1, explain: '“can’t have heard” means you are sure she didn’t hear it.' },
        { type: 'match', prompt: 'Match each form with its meaning.', pairs: [['He must have gone.', 'I’m sure he went.'], ['He might have gone.', 'Perhaps he went.'], ['He might not have gone.', 'Perhaps he didn’t go.'], ['He can’t have gone.', 'I’m sure he didn’t go.']] },
        { type: 'tf', prompt: '“They might have taken a taxi” talks about a possibility in the past.', answer: true },
        { type: 'mcq', prompt: 'The window is broken and there’s a football on the floor. Some children ___ it while they were playing.', options: ['must have broken', 'can’t have broken', 'must break', 'might break'], answer: 0 },
        { type: 'order', prompt: 'Put the words in order.', items: ['She', 'may', 'have', 'forgotten', 'about', 'the', 'meeting'] },
      ],
    },
  ],
};
