import type { Unit } from '../types';

export const g6English: Unit = {
  id: 'g6-eng-parts-of-speech',
  grade: 6,
  subject: 'english',
  title: 'Parts of Speech',
  summary: 'Nouns and their plurals, pronouns, adjectives and comparison, adverbs, and prepositions of place and time.',
  lessons: [
    {
      id: 'nouns-plurals',
      title: 'Nouns and Plurals',
      rules: [
        {
          title: 'What is a noun?',
          points: ['A *noun* names a person, place, thing or idea.', '*Common nouns* are general (city, girl). *Proper nouns* are special names and start with a *capital letter* (Beirut, Rana).'],
          examples: ['person: *teacher* · place: *school* · thing: *book* · idea: *happiness*'],
        },
        {
          title: 'Making plurals',
          points: [
            'Most nouns add *-s*: book → books.',
            'Nouns ending in *-s, -ss, -sh, -ch, -x* add *-es*: bus → buses, box → boxes.',
            'Consonant + *y* → *-ies*: city → cities. Vowel + y just adds -s: boy → boys.',
            'Many nouns in *-f / -fe* → *-ves*: leaf → leaves, knife → knives.',
          ],
        },
        {
          title: 'Irregular plurals',
          points: ['Some plurals must be learnt by heart.'],
          examples: ['man → *men* · woman → *women* · child → *children*', 'foot → *feet* · tooth → *teeth* · mouse → *mice* · sheep → *sheep*'],
        },
      ],
      questions: [
        { type: 'fill', prompt: 'One box, two ___.', answers: ['boxes'] },
        { type: 'fill', prompt: 'One city, three ___.', answers: ['cities'] },
        { type: 'fill', prompt: 'One child, many ___.', answers: ['children'] },
        { type: 'mcq', prompt: 'What is the plural of “leaf”?', options: ['leafs', 'leaves', 'leafes', 'leavs'], answer: 1 },
        { type: 'sort', prompt: 'Common noun or proper noun?', groups: ['Common', 'Proper'], items: [['river', 0], ['Lebanon', 1], ['teacher', 0], ['Sami', 1], ['Monday', 1], ['chair', 0]] },
        { type: 'match', prompt: 'Match each noun with its plural.', pairs: [['foot', 'feet'], ['mouse', 'mice'], ['boy', 'boys'], ['knife', 'knives']] },
        { type: 'tf', prompt: 'The plural of “sheep” is “sheeps”.', answer: false, explain: '“Sheep” is the same in the singular and the plural.' },
      ],
    },
    {
      id: 'pronouns',
      title: 'Pronouns',
      rules: [
        {
          title: 'Subject and object pronouns',
          points: ['A *pronoun* replaces a noun so we do not repeat it.', '*Subject* pronouns do the action: I, you, he, she, it, we, they.', '*Object* pronouns receive it: me, you, him, her, it, us, them.'],
          examples: ['*Rami* is my friend. *He* lives near me. I see *him* every day.'],
        },
        {
          title: 'Possessive adjectives and pronouns',
          points: ['Possessive *adjectives* come before a noun: my, your, his, her, its, our, their.', 'Possessive *pronouns* stand alone: mine, yours, his, hers, ours, theirs.'],
          examples: ['This is *my* bag. This bag is *mine*.'],
          tip: '*Its* (no apostrophe) shows possession. *It’s* means “it is”.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Lara and I are cousins. ___ are cousins.', options: ['They', 'We', 'Us', 'Our'], answer: 1 },
        { type: 'mcq', prompt: 'Please give the ball to ___.', options: ['I', 'me', 'my', 'mine'], answer: 1 },
        { type: 'fill', prompt: 'The book belongs to Maya. It is ___. (possessive pronoun)', answers: ['hers'] },
        { type: 'fill', prompt: 'The dog wagged ___ tail.', answers: ['its'] },
        { type: 'sort', prompt: 'Subject pronoun or object pronoun?', groups: ['Subject', 'Object'], items: [['she', 0], ['him', 1], ['they', 0], ['us', 1], ['I', 0], ['them', 1]] },
        { type: 'match', prompt: 'Match the subject pronoun with its possessive adjective.', pairs: [['I', 'my'], ['he', 'his'], ['we', 'our'], ['they', 'their']] },
      ],
    },
    {
      id: 'adjectives-comparison',
      title: 'Adjectives: Comparative and Superlative',
      rules: [
        {
          title: 'Adjectives',
          points: ['An *adjective* describes a noun. It usually comes *before* the noun or after the verb *to be*.', 'Adjectives do not take -s in English: *red* cars (not reds cars).'],
          examples: ['a *tall* tree · The soup is *hot*.'],
        },
        {
          title: 'Short adjectives',
          points: ['Comparative: add *-er … than*. Superlative: *the … -est*.', 'Ending in -e: add -r / -st (large → larger). Consonant + y → -ier / -iest (happy → happier).', 'Short vowel + one consonant: double it (big → bigger → the biggest).'],
          examples: ['Ali is *taller than* Omar. He is *the tallest* in the class.'],
        },
        {
          title: 'Long adjectives and irregular ones',
          points: ['Long adjectives use *more … than* and *the most*: more beautiful, the most beautiful.', 'Irregular: good → *better* → *the best*; bad → *worse* → *the worst*; far → *farther* → *the farthest*.'],
        },
      ],
      questions: [
        { type: 'fill', prompt: 'An elephant is ___ than a horse. (big)', answers: ['bigger'] },
        { type: 'fill', prompt: 'This is the ___ day of the year. (hot)', answers: ['hottest'] },
        { type: 'mcq', prompt: 'Maths is ___ than drawing for me.', options: ['difficulter', 'more difficult', 'most difficult', 'the difficultest'], answer: 1 },
        { type: 'mcq', prompt: 'My grade is good, but Hiba’s grade is ___.', options: ['gooder', 'more good', 'better', 'best'], answer: 2 },
        { type: 'fill', prompt: 'Today I am ___ than yesterday. (happy)', answers: ['happier'] },
        { type: 'match', prompt: 'Match each adjective with its superlative.', pairs: [['bad', 'the worst'], ['good', 'the best'], ['large', 'the largest'], ['interesting', 'the most interesting']] },
        { type: 'tf', prompt: '“She has two reds pens” is correct.', answer: false, explain: 'Adjectives never take -s: two red pens.' },
      ],
    },
    {
      id: 'adverbs',
      title: 'Adverbs of Manner and Frequency',
      rules: [
        {
          title: 'Adverbs of manner',
          points: ['They tell us *how* something is done. Most are formed by adding *-ly* to an adjective.', 'quick → quickly · careful → carefully · easy → easily (y → ily).', 'Irregular: good → *well*; fast → *fast*; hard → *hard*.'],
          examples: ['She sings *beautifully*. He plays football *well*.'],
        },
        {
          title: 'Adverbs of frequency',
          points: ['They tell us *how often*: always, usually, often, sometimes, rarely, never.', 'They go *before* the main verb but *after* the verb *to be*.'],
          examples: ['I *always* walk to school. · She is *never* late.'],
        },
      ],
      questions: [
        { type: 'fill', prompt: 'Drive ___! The road is wet. (careful)', answers: ['carefully'] },
        { type: 'mcq', prompt: 'Nour speaks English very ___.', options: ['good', 'well', 'goodly', 'best'], answer: 1 },
        { type: 'fill', prompt: 'He solved the problem ___. (easy)', answers: ['easily'] },
        { type: 'mcq', prompt: 'Choose the correct sentence.', options: ['She always is happy.', 'She is always happy.', 'Always she is happy.', 'She is happy always is.'], answer: 1 },
        { type: 'order', prompt: 'Order the adverbs from most often to least often.', items: ['always', 'usually', 'often', 'sometimes', 'never'] },
        { type: 'sort', prompt: 'Adjective or adverb?', groups: ['Adjective', 'Adverb'], items: [['quick', 0], ['quickly', 1], ['slow', 0], ['well', 1], ['loudly', 1], ['happy', 0]] },
      ],
    },
    {
      id: 'prepositions',
      title: 'Prepositions of Place and Time',
      rules: [
        {
          title: 'Prepositions of place',
          points: ['*in*: inside a space (in the box, in Beirut).', '*on*: touching a surface (on the table, on the wall).', '*under, behind, in front of, next to, between*: position.'],
          examples: ['The cat is *under* the bed. The school is *between* the bank and the park.'],
        },
        {
          title: 'Prepositions of time',
          points: ['*at* + clock time and special moments: at 7 o’clock, at night, at noon.', '*on* + days and dates: on Monday, on 22 November.', '*in* + months, years, seasons, parts of the day: in June, in 2025, in winter, in the morning.'],
          tip: 'Say *at night* but *in the morning / afternoon / evening*.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'My birthday is ___ March.', options: ['at', 'on', 'in', 'under'], answer: 2 },
        { type: 'mcq', prompt: 'The lesson starts ___ 8:00.', options: ['at', 'on', 'in', 'between'], answer: 0 },
        { type: 'fill', prompt: 'We have sports ___ Friday.', answers: ['on'] },
        { type: 'fill', prompt: 'The picture is ___ the wall.', answers: ['on'] },
        { type: 'sort', prompt: 'Which preposition goes with each time expression?', groups: ['at', 'on', 'in'], items: [['night', 0], ['Sunday', 1], ['the summer', 2], ['5 o’clock', 0], ['2024', 2], ['my birthday', 1]] },
        { type: 'tf', prompt: '“I study in the evening” is correct.', answer: true },
      ],
    },
  ],
};
