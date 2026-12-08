import type { Unit } from '../types';

export const g7EnglishModals: Unit = {
  id: 'g7-english-modals',
  grade: 7,
  subject: 'english',
  title: 'Modal Verbs',
  summary: 'can, could, must, have to, should, may and might: ability, requests, obligation, advice and possibility.',
  lessons: [
    {
      id: 'g7-can-could',
      title: 'can and could: Ability and Requests',
      rules: [
        {
          title: 'How modal verbs work',
          points: ['A modal verb is followed by the *base verb* (no “to”, no -s, no -ing).', 'The modal *never changes*: I can, he *can* (not “cans”).', 'Negative: add *not*: cannot (*can’t*), could not (*couldn’t*).', 'Question: put the modal *before the subject*: *Can* you swim?'],
          examples: ['She *can play* the guitar. (not “can plays” / “can to play”)'],
        },
        {
          title: 'Ability',
          points: ['*can* = ability in the *present*: I can ride a bike.', '*could* = ability in the *past*: When I was five, I could read.'],
          examples: ['My grandfather *could* speak three languages.', 'I *couldn’t* sleep last night because of the noise.'],
        },
        {
          title: 'Requests and permission',
          points: ['*Can I…? / Can you…?* = friendly, informal.', '*Could you…?* = more *polite*.'],
          examples: ['*Can I* borrow your ruler?', '*Could you* open the window, please?'],
          tip: 'In requests, “could” is not about the past; it is just more polite.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'My grandfather ___ swim very fast when he was young.', options: ['can', 'could', 'cans', 'could to'], answer: 1, explain: 'Ability in the past → could.' },
        { type: 'mcq', prompt: 'Choose the correct sentence.', options: ['She cans play the guitar.', 'She can plays the guitar.', 'She can play the guitar.', 'She can to play the guitar.'], answer: 2, explain: 'can + base verb, with no -s and no “to”.' },
        { type: 'fill', prompt: 'I was ill last Saturday, so I ___ come to your party. (negative)', answers: ["couldn't", 'couldn’t', 'could not'], explain: 'Past + negative ability → couldn’t.' },
        { type: 'tf', prompt: '“Could you help me, please?” is a polite request, not a sentence about the past.', answer: true },
        { type: 'sort', prompt: 'Ability or request?', groups: ['Ability', 'Request'], items: [['I can ride a bike.', 0], ['Can you pass the salt?', 1], ['Could you help me, please?', 1], ['Lina can dance very well.', 0], ['He could walk at ten months.', 0], ['Could you repeat that, please?', 1]] },
        { type: 'order', prompt: 'Make a question.', items: ['Can', 'you', 'swim', 'under', 'water', '?'] },
      ],
    },
    {
      id: 'g7-must-have-to',
      title: 'must and have to: Obligation',
      rules: [
        {
          title: 'must',
          points: ['*must + base verb* = it is *necessary*; a strong obligation.', 'Often the speaker’s own feeling, or written rules and signs.', '*must* is the same for all subjects: I must, she must.'],
          examples: ['I *must* study harder this year.', 'Drivers *must* stop at a red light.'],
        },
        {
          title: 'have to / has to',
          points: ['*have to + base verb* = it is necessary because of a rule or the situation (obligation from outside).', 'he / she / it → *has to*.', 'Questions: *Do* you *have to*…? *Does* she *have to*…?'],
          examples: ['We *have to* wear a uniform at school.', 'Rami *has to* get up at six.', '*Do* you *have to* work on Saturdays?'],
        },
        {
          title: 'In the past: had to',
          points: ['*must* has no past form. For past obligation use *had to* for all subjects.'],
          examples: ['The bus broke down, so we *had to* walk.'],
          tip: 'Not “must to” and not “musts”: She *must finish* her project.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Rami ___ wear glasses to read.', options: ['have to', 'has to', 'must to', 'musts'], answer: 1, explain: 'he → has to. (“must to” and “musts” do not exist.)' },
        { type: 'fill', prompt: 'Yesterday the bus broke down, so we ___ walk to school. (two words)', answers: ['had to'], explain: 'Past obligation → had to.' },
        { type: 'mcq', prompt: '___ you have to wear a uniform at your school?', options: ['Do', 'Does', 'Are', 'Must'], answer: 0, explain: 'Question with have to → Do + you + have to.' },
        { type: 'mcq', prompt: 'Choose the correct sentence.', options: ['She must to finish her project.', 'She musts finish her project.', 'She must finish her project.', 'She must finishes her project.'], answer: 2, explain: 'must + base verb; must never changes.' },
        { type: 'tf', prompt: 'To talk about an obligation in the past, we use “had to”.', answer: true },
        { type: 'match', prompt: 'Match each form with its use.', pairs: [['must', 'strong obligation, same form for every subject'], ['has to', 'obligation with he / she / it, present'], ['had to', 'obligation in the past'], ['Do you have to…?', 'a question about obligation']] },
      ],
    },
    {
      id: 'g7-mustnt-dont-have-to',
      title: 'mustn’t or don’t have to?',
      rules: [
        {
          title: 'mustn’t = forbidden',
          points: ['*mustn’t (must not)* + base verb = it is *not allowed*. Don’t do it!'],
          examples: ['You *mustn’t* use your phone during the exam.', 'You *mustn’t* cross when the light is red.'],
        },
        {
          title: 'don’t have to = not necessary',
          points: ['*don’t / doesn’t have to* + base verb = it is *not necessary*. You have a *choice*.'],
          examples: ['It’s Saturday. I *don’t have to* get up early.', 'Lina *doesn’t have to* take the bus; her dad drives her.'],
        },
        {
          title: 'Compare',
          points: ['You *mustn’t* run in the corridor. (It is forbidden.)', 'You *don’t have to* run; we have plenty of time. (You can run if you want, but it is not necessary.)'],
          tip: 'They look similar but their meanings are very different!',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'It’s Sunday, so I ___ go to school.', options: ['mustn’t', 'don’t have to', 'doesn’t have to'], answer: 1, explain: 'There is no school, so it is not necessary (I → don’t have to).' },
        { type: 'mcq', prompt: 'You ___ touch that wire! It’s dangerous.', options: ['mustn’t', 'don’t have to', 'have to'], answer: 0, explain: 'It is forbidden → mustn’t.' },
        { type: 'sort', prompt: 'Forbidden or not necessary?', groups: ['Forbidden', 'Not necessary'], items: [['You mustn’t smoke in the hospital.', 0], ['You don’t have to pay; the museum is free today.', 1], ['Students mustn’t cheat in tests.', 0], ['She doesn’t have to cook tonight; we’re eating out.', 1], ['You mustn’t feed the animals at the zoo.', 0], ['We don’t have to wear a uniform on Fridays.', 1]] },
        { type: 'fill', prompt: 'Lina ___ have to take the bus; her dad drives her.', answers: ["doesn't", 'doesn’t', 'does not'], explain: 'Not necessary + she → doesn’t have to.' },
        { type: 'tf', prompt: '“You don’t have to shout” means that shouting is forbidden.', answer: false, explain: 'It means shouting is not necessary. “You mustn’t shout” means it is forbidden.' },
        { type: 'mcq', prompt: 'What does “You don’t have to bring food to the trip” mean?', options: ['Bringing food is not allowed.', 'Bringing food is not necessary.', 'You must bring food.'], answer: 1, explain: 'don’t have to = not necessary; you can choose.' },
        { type: 'fill', prompt: 'You ___ cross the road when the light is red. (forbidden)', answers: ["mustn't", 'mustn’t', 'must not'] },
      ],
    },
    {
      id: 'g7-should',
      title: 'should and shouldn’t: Advice',
      rules: [
        {
          title: 'Giving advice',
          points: ['*should + base verb* = it is a *good idea*; the right thing to do.', '*shouldn’t (should not)* = it is a *bad idea*.'],
          examples: ['You *should* drink more water.', 'You *shouldn’t* stay up so late.'],
        },
        {
          title: 'Asking for advice',
          points: ['*Should I…?* / *What should I…?*', 'To sound polite: *I think you should… / I don’t think you should…*'],
          examples: ['*Should I* call the teacher?', '*What should I* wear to the wedding?', '*I think you should* see a doctor.'],
        },
        {
          title: 'should or must?',
          points: ['*should* = advice (a good idea).', '*must* = stronger: necessary, an obligation.'],
          examples: ['You *should* wear a hat in the sun. (advice)', 'You *must* wear a helmet on a motorbike. (it’s the law)'],
          tip: 'No “to” after should: You should rest (not “should to rest”).',
        },
      ],
      questions: [
        { type: 'mcq', prompt: '“I have a toothache.” — “You ___ see a dentist.”', options: ['should', 'shouldn’t', 'should to'], answer: 0, explain: 'Good advice → should + base verb.' },
        { type: 'mcq', prompt: 'You ___ eat so many sweets. They’re bad for your teeth.', options: ['should', 'shouldn’t', 'must'], answer: 1, explain: 'It is a bad idea → shouldn’t.' },
        { type: 'fill', prompt: 'What ___ I wear to the wedding? (asking for advice)', answers: ['should'] },
        { type: 'match', prompt: 'Match each problem with the best advice.', pairs: [['I’m always tired.', 'You should go to bed earlier.'], ['I failed my maths test.', 'You should study more.'], ['I’m cold.', 'You should put on a jacket.'], ['My phone battery is low.', 'You should charge it.']] },
        { type: 'tf', prompt: '“You should to rest.” is correct.', answer: false, explain: 'No “to” after should: You should rest.' },
        { type: 'tf', prompt: '“You must leave now” is stronger than “You should leave now”.', answer: true, explain: 'must = necessary; should = only advice.' },
      ],
    },
    {
      id: 'g7-may-might',
      title: 'may and might: Possibility',
      rules: [
        {
          title: 'Possibility',
          points: ['*may / might + base verb* = *perhaps*; it is possible but not sure.', 'Negative: *may not / might not*.'],
          examples: ['Take an umbrella. It *might* rain later.', 'Maya *may* be at home now.', 'I *might not* come to the party.'],
        },
        {
          title: 'Sure or not sure?',
          points: ['*will* = we are sure: I will be 13 next month.', '*may / might* = we are not sure: We might go to the beach.'],
          examples: ['“Maybe Karim is at the library.” = Karim *might be* at the library.'],
        },
        {
          title: 'May I…? Polite permission',
          points: ['*May I…?* is a very polite way to ask for permission.'],
          examples: ['*May I* come in? — Yes, you may.'],
          tip: 'No -s after may / might: She might come (not “might comes”).',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Take an umbrella. It ___ rain later.', options: ['might', 'mustn’t', 'has to', 'can’t'], answer: 0, explain: 'Possible, not sure → might.' },
        { type: 'mcq', prompt: '___ I use your pen, please?', options: ['May', 'Must', 'Should'], answer: 0, explain: 'Polite permission → May I…?' },
        { type: 'fill', prompt: 'I’m not sure yet, but we ___ go to Tyre this weekend.', answers: ['might', 'may'], explain: 'Not sure → may / might.' },
        { type: 'sort', prompt: 'Sure or not sure?', groups: ['Sure', 'Not sure'], items: [['I will be 13 next month.', 0], ['We might go to the beach.', 1], ['She may be late.', 1], ['The shop will close at 8 p.m. tonight.', 0], ['They might not win.', 1]] },
        { type: 'tf', prompt: '“She might comes tomorrow.” is correct.', answer: false, explain: 'might + base verb: She might come tomorrow.' },
        { type: 'mcq', prompt: '“Maybe Karim is at the library.” means the same as…', options: ['Karim must be at the library.', 'Karim might be at the library.', 'Karim is at the library.', 'Karim can’t be at the library.'], answer: 1, explain: 'maybe = perhaps → might.' },
        { type: 'order', prompt: 'Put the words in order.', items: ['It', 'may', 'snow', 'in', 'the', 'mountains', 'tonight'] },
      ],
    },
  ],
};
