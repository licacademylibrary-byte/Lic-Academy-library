import type { Unit } from '../types';

export const g9EnglishPassive: Unit = {
  id: 'g9-english-passive',
  grade: 9,
  subject: 'english',
  title: 'The Passive in All Tenses',
  summary: 'Continuous, perfect and future passives, the passive with modals, using the passive well, and have something done.',
  lessons: [
    {
      id: 'g9-passive-continuous',
      title: 'Passive Continuous Tenses',
      rules: [
        {
          title: 'Review: the passive',
          points: ['*be + past participle*. The object of the active sentence becomes the subject.', 'The tense is shown by the verb *be*; the past participle never changes.'],
          examples: ['They *paint* the house. → The house *is painted*.', 'They *painted* the house. → The house *was painted*.'],
        },
        {
          title: 'Continuous passives',
          points: ['Present continuous: *am / is / are + being + past participle*.', 'Past continuous: *was / were + being + past participle*.'],
          examples: ['The road is closed because it *is being repaired*.', 'A new hospital *is being built* in Tripoli.', 'When I got to the garage, my car *was being washed*.'],
          tip: 'Don’t forget *being*: “The house is painted now” describes a state; “The house *is being* painted now” means the work is happening.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The road is closed because it ___.', options: ['is repairing', 'is being repaired', 'repairs', 'has repairing'], answer: 1 },
        { type: 'mcq', prompt: 'When I got to the garage, my car ___.', options: ['was being washed', 'was washing', 'is being washed', 'washed'], answer: 0, explain: 'Past continuous passive: was + being + past participle.' },
        { type: 'fill', prompt: 'A new hospital is ___ built in Tripoli.', answers: ['being'] },
        { type: 'tf', prompt: '“The cake is being baked” is in the present continuous passive.', answer: true },
        { type: 'match', prompt: 'Match each active sentence with its passive.', pairs: [['They are painting the house.', 'The house is being painted.'], ['They were painting the house.', 'The house was being painted.'], ['They paint the house.', 'The house is painted.'], ['They painted the house.', 'The house was painted.']] },
        { type: 'order', prompt: 'Put the words in order.', items: ['The', 'windows', 'were', 'being', 'cleaned', 'when', 'it', 'rained'] },
      ],
    },
    {
      id: 'g9-passive-perfect-future',
      title: 'Perfect and Future Passives',
      rules: [
        {
          title: 'Perfect passives',
          points: ['Present perfect: *has / have + been + past participle*.', 'Past perfect: *had + been + past participle*.'],
          examples: ['My bike *has been stolen*! · Two goals *have been scored*.', 'When we arrived, all the tickets *had been sold*.'],
        },
        {
          title: 'Future passives',
          points: ['*will + be + past participle*.', '*am / is / are going to + be + past participle*.'],
          examples: ['The new bridge *will be built* next year.', 'The match *is going to be shown* on TV.'],
          tip: 'After will, use *be*, not “been”: “will been finished” ✗ → *will be* finished ✓.',
        },
        {
          title: 'All the tenses together',
          points: ['is made · is being made · was made · was being made', 'has been made · had been made · will be made · is going to be made'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The new bridge ___ next year.', options: ['will build', 'will be built', 'is built', 'has built'], answer: 1 },
        { type: 'mcq', prompt: 'My bike ___! I can’t find it anywhere.', options: ['has been stolen', 'has stolen', 'is stealing', 'was stealing'], answer: 0 },
        { type: 'fill', prompt: 'When we arrived, all the tickets had ___ sold.', answers: ['been'] },
        { type: 'sort', prompt: 'Which tense is each passive?', groups: ['Present perfect', 'Past perfect', 'Future'], items: [['The letter has been sent.', 0], ['The letter had been sent.', 1], ['The letter will be sent.', 2], ['Two goals have been scored.', 0], ['The match will be shown on TV.', 2], ['The house had been sold before we saw it.', 1]] },
        { type: 'mcq', prompt: 'Make it passive: “They will open the museum in May.”', options: ['The museum will open in May by them.', 'The museum will be opened in May.', 'The museum is opened in May.', 'The museum will been opened in May.'], answer: 1 },
        { type: 'tf', prompt: '“The homework will been finished tomorrow” is correct.', answer: false, explain: 'After will, use be: The homework will be finished tomorrow.' },
      ],
    },
    {
      id: 'g9-passive-modals',
      title: 'The Passive with Modals',
      rules: [
        {
          title: 'Present and future',
          points: ['*modal + be + past participle* (can, could, must, should, may, might).', '*be* stays in the base form after a modal.'],
          examples: ['Seat belts *must be worn*. · Plastic bottles *can be recycled*.', 'This medicine *should be kept* in a cool place.'],
        },
        {
          title: 'Past',
          points: ['*modal + have been + past participle*.'],
          examples: ['The letter went to the wrong house. It *should have been sent* to our new address.'],
          tip: 'Don’t forget the past participle: “can be solve” ✗ → can be *solved* ✓.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Seat belts ___ at all times.', options: ['must wear', 'must be worn', 'must be wear', 'must worn'], answer: 1 },
        { type: 'fill', prompt: 'Plastic bottles can ___ recycled.', answers: ['be'] },
        { type: 'mcq', prompt: 'This medicine should ___ in a cool place.', options: ['keep', 'be kept', 'been kept', 'be keep'], answer: 1 },
        { type: 'mcq', prompt: 'The letter went to the wrong address. It should ___ to our new house.', options: ['be sent', 'have been sent', 'have sent', 'been sent'], answer: 1, explain: 'A past mistake → should have been + past participle.' },
        { type: 'tf', prompt: '“The problem can be solve easily” is correct.', answer: false, explain: 'Use the past participle: can be solved.' },
        { type: 'match', prompt: 'Match each passive with its meaning.', pairs: [['It must be done.', 'It is necessary.'], ['It can be done.', 'It is possible.'], ['It should be done.', 'It is a good idea.'], ['It must not be done.', 'It is not allowed.']] },
        { type: 'order', prompt: 'Put the words in order.', items: ['The', 'form', 'must', 'be', 'signed', 'by', 'a', 'parent'] },
      ],
    },
    {
      id: 'g9-using-passive',
      title: 'Using the Passive Well',
      rules: [
        {
          title: 'When to use the passive',
          points: ['When the doer is *unknown*, *not important* or *obvious*.', 'When the action or result matters more than who did it: in *news*, *science* and *formal* writing.'],
          examples: ['My wallet *was stolen*. (We don’t know who did it.)', 'The water *is heated* to 100 °C.'],
        },
        {
          title: 'by + agent',
          points: ['Add *by + agent* only when it is *important* or *new information*.'],
          examples: ['The Mona Lisa was painted *by Leonardo da Vinci*.'],
          tip: 'Avoid “by someone”, “by people” or “by them”: they add nothing.',
        },
        {
          title: 'Questions and negatives',
          points: ['Questions: move the *first helping verb* before the subject.', 'Negatives: put *not* after the first helping verb.'],
          examples: ['*Has* the parcel *been* delivered? · *Where was* this photo taken?', 'The rooms *haven’t been* cleaned yet. · It *wasn’t being* used.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Choose the best sentence.', options: ['My wallet was stolen by someone.', 'My wallet was stolen.', 'Someone was stolen my wallet.', 'My wallet stolen.'], answer: 1, explain: '“by someone” adds no information, so leave it out.' },
        { type: 'mcq', prompt: 'Make a question from: “The parcel has been delivered.”', options: ['Has the parcel been delivered?', 'Has been the parcel delivered?', 'Is the parcel been delivered?', 'Did the parcel been delivered?'], answer: 0 },
        { type: 'fill', prompt: 'The rooms ___ been cleaned yet. (have + not, short form)', answers: ['haven’t', "haven't"] },
        { type: 'tf', prompt: 'We often use the passive when the doer of the action is unknown or not important.', answer: true },
        { type: 'sort', prompt: 'Active or passive?', groups: ['Active', 'Passive'], items: [['The thief was caught.', 1], ['The police caught the thief.', 0], ['The match is being played now.', 1], ['Rami has fixed the computer.', 0], ['The computer has been fixed.', 1], ['Lina will meet us at the airport.', 0]] },
        { type: 'order', prompt: 'Make a question.', items: ['Where', 'was', 'this', 'photo', 'taken?'] },
      ],
    },
    {
      id: 'g9-have-something-done',
      title: 'have something done',
      rules: [
        {
          title: 'Form and meaning',
          points: ['*have + object + past participle*: someone else does a job *for you* (often you pay them).', '*have* changes for the tense; the past participle stays the same.', 'In informal English we also say *get something done*.'],
          examples: ['I *had my hair cut* yesterday. (A hairdresser cut it.)', 'We *are having our kitchen repaired* next week.', 'I*’ll have* it *cleaned*.'],
        },
        {
          title: 'Bad experiences',
          points: ['The same form is used when something bad *happens to you*.'],
          examples: ['Karim *had his phone stolen* on the bus.'],
          tip: 'Word order matters: I *had my bike repaired* (someone did it for me) · I *had repaired* my bike (past perfect: I did it myself).',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Lina didn’t paint her room herself. She ___.', options: ['painted her room', 'had her room painted', 'had painted her room', 'had her room paint'], answer: 1 },
        { type: 'tf', prompt: '“I cut my hair” and “I had my hair cut” mean the same.', answer: false, explain: '“I had my hair cut” means someone else (a hairdresser) cut it.' },
        { type: 'fill', prompt: 'We are having our kitchen ___ next week. (repair)', answers: ['repaired'] },
        { type: 'mcq', prompt: 'Karim ___ his phone stolen on the bus yesterday.', options: ['has', 'had', 'was', 'got been'], answer: 1 },
        { type: 'mcq', prompt: 'Which sentence means someone else did it for me?', options: ['I had repaired my bike.', 'I had my bike repaired.', 'I repaired my bike.', 'I was repairing my bike.'], answer: 1, explain: 'have + object + past participle = someone else did the job.' },
        { type: 'match', prompt: 'Match each problem with a solution.', pairs: [['My car is making a strange noise.', 'I’ll have it checked at the garage.'], ['My hair is too long.', 'I’m going to have it cut.'], ['My watch has stopped.', 'I need to have the battery changed.'], ['This jacket is dirty.', 'I’ll have it cleaned.']] },
        { type: 'order', prompt: 'Put the words in order.', items: ['I', 'need', 'to', 'have', 'my', 'eyes', 'tested'] },
      ],
    },
  ],
};
