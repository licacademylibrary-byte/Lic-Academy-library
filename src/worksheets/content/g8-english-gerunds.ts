import type { Unit } from '../types';

export const g8EnglishGerunds: Unit = {
  id: 'g8-english-gerunds',
  grade: 8,
  subject: 'english',
  title: 'Gerunds and Infinitives',
  summary: 'Verb + -ing, verb + to-infinitive, verbs that take both, preposition + -ing, and the infinitive of purpose.',
  lessons: [
    {
      id: 'g8-verb-ing',
      title: 'Verb + -ing (the Gerund)',
      rules: [
        {
          title: 'What is a gerund?',
          points: ['A *gerund* is a verb + *-ing* used like a *noun*.', 'It can be the *subject* of a sentence: *Swimming* is good exercise. *Reading* helps you learn.'],
          examples: ['*Eating* too much sugar is bad for your teeth.'],
        },
        {
          title: 'Verbs followed by -ing',
          points: ['After these verbs use *-ing*: *enjoy, finish, mind, avoid, practise, suggest, keep, miss, imagine, can’t stand, don’t mind, give up*.'],
          examples: ['I *enjoy cooking*.', 'Have you *finished doing* your homework?', '*Do you mind opening* the window?', 'He *kept talking* during the film.'],
          tip: '“I enjoy to swim” ✗ → I enjoy *swimming* ✓.',
        },
        {
          title: 'Spelling of -ing',
          points: ['Drop the final *-e*: write → writing, make → making.', 'Double the consonant after one short vowel: swim → swimming, run → running, stop → stopping.', '*-ie* → *-ying*: lie → lying, die → dying.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'My little brother enjoys ___ football in the street.', options: ['play', 'to play', 'playing', 'played'], answer: 2, explain: 'enjoy + -ing.' },
        { type: 'fill', prompt: 'Have you finished ___ (write) your essay?', answers: ['writing'], explain: 'finish + -ing; drop the -e.' },
        { type: 'mcq', prompt: '___ in the sea is my favourite summer activity.', options: ['Swim', 'Swimming', 'To swimming', 'Swims'], answer: 1, explain: 'A gerund can be the subject of the sentence.' },
        { type: 'fill', prompt: 'Lina avoids ___ (drink) coffee at night.', answers: ['drinking'], explain: 'avoid + -ing.' },
        { type: 'match', prompt: 'Match each verb with its -ing form.', pairs: [['run', 'running'], ['make', 'making'], ['lie', 'lying'], ['study', 'studying']] },
        { type: 'tf', prompt: '“Would you mind to close the door?” is correct.', answer: false, explain: 'mind + -ing: Would you mind closing the door?' },
      ],
    },
    {
      id: 'g8-verb-to',
      title: 'Verb + to-infinitive',
      rules: [
        {
          title: 'Verbs followed by to + base verb',
          points: ['After these verbs use *to + base verb*: *want, would like, decide, hope, plan, promise, refuse, agree, offer, need, learn, manage, forget, expect, afford*.'],
          examples: ['I *want to become* a doctor.', 'They *decided to stay* at home.', 'She *refused to answer*.', 'We can’t *afford to buy* a new car.'],
        },
        {
          title: 'Negative infinitive',
          points: ['Put *not* before *to*: I promised *not to tell* anyone.'],
          examples: ['He decided *not to go* to the party.'],
          tip: 'After *would like* use to: I’d like *to order* ✓. After *like* both are possible (see next lesson).',
        },
        {
          title: 'Verb + object + to',
          points: ['Some verbs take an *object* before to: *want, ask, tell, help, would like, teach, allow*.'],
          examples: ['My mother *wants me to tidy* my room.', 'The teacher *told us to be* quiet.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Karim has decided ___ engineering at university.', options: ['studying', 'to study', 'study', 'to studying'], answer: 1, explain: 'decide + to + base verb.' },
        { type: 'fill', prompt: 'We hope ___ (visit) Baalbek next summer. Write two words.', answers: ['to visit'], explain: 'hope + to-infinitive.' },
        { type: 'sort', prompt: '-ing or to?', groups: ['+ -ing', '+ to'], items: [['enjoy', 0], ['want', 1], ['avoid', 0], ['promise', 1], ['finish', 0], ['refuse', 1], ['suggest', 0]] },
        { type: 'mcq', prompt: 'She promised ___ late again.', options: ['to not be', 'not to be', 'not being', 'not be'], answer: 1, explain: 'Negative infinitive: not + to + base verb.' },
        { type: 'mcq', prompt: 'My parents want ___ harder.', options: ['that I study', 'me study', 'me to study', 'I to study'], answer: 2, explain: 'want + object + to + base verb.' },
        { type: 'tf', prompt: '“I would like to order a pizza, please.” is correct.', answer: true },
        { type: 'order', prompt: 'Put the words in order.', items: ['The', 'teacher', 'asked', 'us', 'to', 'open', 'our', 'books.'] },
      ],
    },
    {
      id: 'g8-ing-or-to',
      title: '-ing or to? Verbs that Take Both',
      rules: [
        {
          title: 'Same meaning',
          points: ['After *like, love, hate, prefer, start, begin, continue* both forms are possible with little change in meaning.'],
          examples: ['It *started raining*. = It *started to rain*.', 'I *love reading*. = I *love to read*.'],
          tip: 'But *would like / would love / would prefer* always take *to*: I’d love *to come*.',
        },
        {
          title: 'Different meaning: stop',
          points: ['*stop + -ing* = no longer do something: He *stopped smoking*. (He doesn’t smoke now.)', '*stop + to* = stop one action *in order to* do another: He *stopped to buy* a drink. (He stopped walking so that he could buy a drink.)'],
        },
        {
          title: 'Different meaning: remember / forget',
          points: ['*remember / forget + to* = a duty, something you must do (first remember, then do): *Remember to lock* the door!', '*remember / forget + -ing* = a memory of something you did before: I *remember visiting* Jeita Grotto when I was six.'],
          examples: ['I *forgot to call* Lina. (I didn’t call her.)', 'I’ll never *forget seeing* the sea for the first time.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'We were walking home and we stopped ___ some bread.', options: ['buying', 'to buy', 'buy', 'bought'], answer: 1, explain: 'stop + to = stop in order to do something else.' },
        { type: 'mcq', prompt: 'My grandfather stopped ___ ten years ago. He’s healthier now.', options: ['smoking', 'to smoke', 'smoke', 'to smoking'], answer: 0, explain: 'stop + -ing = not do it any more.' },
        { type: 'mcq', prompt: 'Don’t forget ___ off the lights when you leave.', options: ['turning', 'to turn', 'turn', 'turned'], answer: 1, explain: 'A duty for the future → forget + to.' },
        { type: 'fill', prompt: 'I remember ___ (go) to the beach in Tyre when I was little.', answers: ['going'], explain: 'A memory of the past → remember + -ing.' },
        { type: 'tf', prompt: '“It began to snow.” and “It began snowing.” have the same meaning.', answer: true },
        { type: 'match', prompt: 'Match each sentence with its meaning.', pairs: [['She stopped eating.', 'She doesn’t eat any more.'], ['She stopped to eat.', 'She paused so that she could eat.'], ['I remembered to post it.', 'I didn’t forget; I posted it.'], ['I remember posting it.', 'I have a memory of posting it.']] },
        { type: 'mcq', prompt: 'I’d love ___ to your party on Saturday!', options: ['coming', 'to come', 'come', 'came'], answer: 1, explain: 'would love + to.' },
      ],
    },
    {
      id: 'g8-preposition-ing',
      title: 'Preposition + -ing',
      rules: [
        {
          title: 'After a preposition, use -ing',
          points: ['After *every preposition* (in, on, at, of, about, for, by, without, before, after…) the verb takes *-ing*.'],
          examples: ['Wash your hands *before eating*.', 'He left *without saying* goodbye.', 'You can improve your English *by reading* more.'],
        },
        {
          title: 'Adjective + preposition + -ing',
          points: ['*good at*, *bad at*, *interested in*, *afraid of*, *tired of*, *fond of*, *excited about*, *worried about*, *sorry for*.'],
          examples: ['Maya is *good at drawing*.', 'I’m *tired of waiting*.', 'Are you *interested in joining* the club?'],
        },
        {
          title: 'Verb + preposition + -ing',
          points: ['*think about / of*, *talk about*, *succeed in*, *apologise for*, *insist on*, *look forward to*.'],
          examples: ['I’m *thinking of learning* Spanish.', 'I *look forward to hearing* from you.'],
          tip: 'In *look forward to*, “to” is a preposition: I look forward to *seeing* you ✓ (not “to see”).',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Rami is very good at ___ jokes.', options: ['tell', 'to tell', 'telling', 'told'], answer: 2, explain: 'Preposition (at) + -ing.' },
        { type: 'fill', prompt: 'Don’t cross the road without ___ (look) both ways.', answers: ['looking'], explain: 'without + -ing.' },
        { type: 'mcq', prompt: 'We are looking forward to ___ you in Beirut.', options: ['see', 'seeing', 'saw', 'have seen'], answer: 1, explain: '“to” here is a preposition → -ing.' },
        { type: 'match', prompt: 'Match each adjective with its preposition.', pairs: [['interested', 'in'], ['afraid', 'of'], ['good', 'at'], ['worried', 'about']] },
        { type: 'fill', prompt: 'He apologised for ___ (be) rude to his sister.', answers: ['being'], explain: 'for + -ing.' },
        { type: 'tf', prompt: '“After to finish dinner, we watched a film.” is correct.', answer: false, explain: 'After + -ing: After finishing dinner…' },
      ],
    },
    {
      id: 'g8-purpose',
      title: 'Expressing Purpose and Adjective + to',
      rules: [
        {
          title: 'Infinitive of purpose',
          points: ['To say *why* someone does something, use *to + base verb*: I went to the bakery *to buy* bread.', 'More formal: *in order to*. Negative: *in order not to* / *so as not to*.'],
          examples: ['She studies hard *to get* good marks.', 'We left early *in order not to miss* the bus.'],
          tip: 'Don’t say “for to buy” or “for buy”: I went out *to buy* milk ✓.',
        },
        {
          title: 'for + noun, so that + clause',
          points: ['*for + noun*: We went to the shop *for some milk*.', '*so that + subject + can / will / could*: I’ll write it down *so that* I *don’t forget*.'],
          examples: ['Speak loudly *so that* everyone *can* hear you.'],
        },
        {
          title: 'Adjective + to-infinitive',
          points: ['*It is + adjective + to*: *It’s easy to make* a cake. *It’s dangerous to swim* here.', '*too* + adjective + *to* (more than enough → not possible): The box is *too heavy to carry*.', 'adjective + *enough to* (sufficient): She is *old enough to drive*.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I went to the library ___ some books.', options: ['for borrow', 'to borrow', 'for to borrow', 'borrowing'], answer: 1, explain: 'Purpose → to + base verb.' },
        { type: 'mcq', prompt: 'Karim went to the pharmacy ___ some medicine.', options: ['to', 'for', 'so that', 'in order'], answer: 1, explain: 'for + noun (some medicine).' },
        { type: 'fill', prompt: 'Turn the music down ___ that the baby can sleep.', answers: ['so'], explain: 'so that + clause.' },
        { type: 'mcq', prompt: 'This tea is ___ hot to drink. Let’s wait.', options: ['enough', 'too', 'very', 'so'], answer: 1, explain: 'too + adjective + to = not possible.' },
        { type: 'mcq', prompt: 'Is Sami old ___ to watch this film?', options: ['too', 'enough', 'so', 'as'], answer: 1, explain: 'adjective + enough + to.' },
        { type: 'match', prompt: 'Match the halves.', pairs: [['We got up early', 'to see the sunrise.'], ['It’s important', 'to drink enough water.'], ['She saved her money', 'so that she could buy a bike.'], ['I wrote a list', 'in order not to forget anything.']] },
        { type: 'tf', prompt: '“The bag was too heavy to carry” means I could carry it easily.', answer: false, explain: 'too + adjective + to → it was not possible to carry it.' },
      ],
    },
  ],
};
