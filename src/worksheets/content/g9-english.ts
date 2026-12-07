import type { Unit } from '../types';

export const g9English: Unit = {
  id: 'g9-eng-structures',
  grade: 9,
  subject: 'english',
  title: 'Reported Speech, Conditionals and Relative Clauses',
  summary: 'Reported statements, reported questions and commands, the second and third conditionals, and relative clauses.',
  lessons: [
    {
      id: 'reported-statements',
      title: 'Reported Statements',
      rules: [
        {
          title: 'Backshift of tenses',
          points: ['After a past reporting verb (said, told), the tense usually moves *one step back*:', 'present simple → *past simple* · present continuous → *past continuous*', 'past simple / present perfect → *past perfect* · will → *would* · can → *could*'],
          examples: ['“I *am* tired,” she said. → She said (that) she *was* tired.', '“We *will* help,” they said. → They said they *would* help.'],
        },
        {
          title: 'Other changes',
          points: ['Pronouns change: I → he / she, my → his / her.', 'Time and place words: now → *then*, today → *that day*, tomorrow → *the next day*, yesterday → *the day before*, here → *there*.'],
          tip: '*say* something (no person after it) · *tell* someone something: He told *me* that…',
        },
      ],
      questions: [
        { type: 'mcq', prompt: '“I live in Saida,” Karim said. → Karim said that he ___ in Saida.', options: ['lives', 'lived', 'has lived', 'will live'], answer: 1 },
        { type: 'mcq', prompt: '“I will call you,” she said. → She said she ___ call me.', options: ['will', 'would', 'can', 'is'], answer: 1 },
        { type: 'fill', prompt: '“I can swim,” Tala said. → Tala said she ___ swim.', answers: ['could'] },
        { type: 'mcq', prompt: '“I saw him yesterday.” → She said she had seen him ___.', options: ['yesterday', 'the day before', 'tomorrow', 'today'], answer: 1 },
        { type: 'mcq', prompt: 'Choose the correct sentence.', options: ['He said me that he was busy.', 'He told me that he was busy.', 'He told that he was busy.', 'He said to that he was busy.'], answer: 1 },
        { type: 'match', prompt: 'Match the direct form with the reported form.', pairs: [['now', 'then'], ['tomorrow', 'the next day'], ['here', 'there'], ['this', 'that']] },
      ],
    },
    {
      id: 'reported-questions',
      title: 'Reported Questions and Commands',
      rules: [
        {
          title: 'Yes/no questions',
          points: ['Use *if* or *whether*, then *statement word order* (subject before verb), and no question mark.'],
          examples: ['“*Are you* ready?” → He asked *if I was* ready.'],
        },
        {
          title: 'Wh- questions',
          points: ['Keep the question word, then *statement word order*; *do / does / did* disappear.'],
          examples: ['“Where *do you live*?” → She asked me where *I lived*.'],
        },
        {
          title: 'Commands and requests',
          points: ['*tell / ask + object + (not) to + base verb*.'],
          examples: ['“Close the door.” → He told me *to close* the door.', '“Don’t be late.” → She told us *not to be* late.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: '“Do you like football?” → He asked me ___ I liked football.', options: ['that', 'if', 'what', 'do'], answer: 1 },
        { type: 'mcq', prompt: '“Where is the station?” → She asked where ___.', options: ['is the station', 'the station was', 'was the station', 'the station is?'], answer: 1 },
        { type: 'fill', prompt: '“Sit down.” → The teacher told us ___ sit down.', answers: ['to'] },
        { type: 'mcq', prompt: '“Don’t touch it!” → He told me ___ it.', options: ["don't touch", 'not to touch', 'to not touching', 'no touch'], answer: 1 },
        { type: 'order', prompt: 'Reported question: put the words in order.', items: ['She', 'asked', 'me', 'what', 'time', 'it', 'was'] },
        { type: 'tf', prompt: 'Reported questions end with a question mark.', answer: false },
      ],
    },
    {
      id: 'second-conditional',
      title: 'The Second Conditional',
      rules: [
        {
          title: 'Form',
          points: ['*If + past simple, … would + base verb*.', 'With *be*, we often use *were* for all persons: If I *were* you…'],
          examples: ['If I *had* more time, I *would learn* the guitar.'],
        },
        {
          title: 'Use',
          points: ['For *imaginary or unlikely* situations in the present or future.', 'To give advice: *If I were you, I would…*'],
          tip: 'Compare: If it *rains*, I *will* stay home (real possibility) vs If I *won* the lottery, I *would* travel (unlikely).',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'If I ___ a bird, I would fly over the mountains.', options: ['am', 'were', 'will be', 'would be'], answer: 1 },
        { type: 'mcq', prompt: 'If she had a car, she ___ to work.', options: ['drives', 'will drive', 'would drive', 'drove'], answer: 2 },
        { type: 'fill', prompt: 'If I ___ (know) the answer, I would tell you.', answers: ['knew'] },
        { type: 'mcq', prompt: 'Giving advice: “If I ___ you, I would apologise.”', options: ['am', 'was being', 'were', 'be'], answer: 2 },
        { type: 'sort', prompt: 'First or second conditional?', groups: ['First (real)', 'Second (imaginary)'], items: [['If it rains, we will stay in.', 0], ['If I were rich, I would buy an island.', 1], ['If you heat water, it will boil.', 0], ['If I lived in Paris, I would speak French.', 1]] },
        { type: 'tf', prompt: '“If I would have money, I would buy it” is correct.', answer: false, explain: 'No “would” in the if-clause: If I had money, I would buy it.' },
      ],
    },
    {
      id: 'third-conditional',
      title: 'The Third Conditional',
      rules: [
        {
          title: 'Form',
          points: ['*If + past perfect (had + past participle), … would have + past participle*.'],
          examples: ['If she *had studied*, she *would have passed*.'],
        },
        {
          title: 'Use',
          points: ['For an *imaginary past*: something that did *not* happen and its imagined result. Often used for *regrets*.'],
          examples: ['If we *had left* earlier, we *wouldn’t have missed* the bus. (We left late and missed it.)'],
          tip: 'In speech, *had* and *would* both shorten to *’d*: If I’d known, I’d have come.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'If he had trained harder, he ___ the race.', options: ['would win', 'will win', 'would have won', 'had won'], answer: 2 },
        { type: 'mcq', prompt: 'If I ___ about the party, I would have come.', options: ['knew', 'had known', 'have known', 'would know'], answer: 1 },
        { type: 'fill', prompt: 'If they had taken a map, they wouldn’t have got ___. (lose → past participle)', answers: ['lost'] },
        { type: 'mcq', prompt: '“If I had seen you, I would have said hello.” What really happened?', options: ['I saw you and said hello.', 'I didn’t see you, so I didn’t say hello.', 'I will see you later.', 'I see you now.'], answer: 1 },
        { type: 'match', prompt: 'Match the conditional with its use.', pairs: [['First conditional', 'Real possibility in the future'], ['Second conditional', 'Imaginary present or future'], ['Third conditional', 'Imaginary past']] },
        { type: 'tf', prompt: 'The third conditional talks about the past.', answer: true },
      ],
    },
    {
      id: 'relative-clauses',
      title: 'Relative Clauses',
      rules: [
        {
          title: 'Relative pronouns',
          points: ['*who*: for people · *which*: for things and animals · *that*: for people or things (defining clauses)', '*whose*: possession · *where*: places · *when*: times'],
          examples: ['The girl *who* won is my cousin. · The book *which* I bought is long.', 'That’s the man *whose* car was stolen. · This is the town *where* I was born.'],
        },
        {
          title: 'Defining and non-defining',
          points: ['*Defining* clauses identify which one we mean; no commas.', '*Non-defining* clauses add extra information between *commas*; *that* cannot be used.'],
          examples: ['Beirut, *which* is the capital, is by the sea.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The doctor ___ treated me was very kind.', options: ['which', 'who', 'where', 'whose'], answer: 1 },
        { type: 'mcq', prompt: 'This is the house ___ my grandparents lived.', options: ['which', 'who', 'where', 'when'], answer: 2 },
        { type: 'fill', prompt: 'I met a boy ___ father is a pilot.', answers: ['whose'] },
        { type: 'mcq', prompt: 'The phone ___ I bought last week is broken.', options: ['who', 'which', 'whose', 'where'], answer: 1 },
        { type: 'tf', prompt: '“My brother, that lives in Dubai, is an engineer” is correct.', answer: false, explain: 'In a non-defining clause (with commas) use “who”, not “that”.' },
        { type: 'match', prompt: 'Match each relative word with what it refers to.', pairs: [['who', 'People'], ['which', 'Things and animals'], ['where', 'Places'], ['when', 'Times'], ['whose', 'Possession']] },
      ],
    },
  ],
};
