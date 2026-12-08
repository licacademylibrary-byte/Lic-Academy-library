import type { Unit } from '../types';

export const g8EnglishComparison: Unit = {
  id: 'g8-english-comparison',
  grade: 8,
  subject: 'english',
  title: 'Comparing Things and Actions',
  summary: 'Comparative and superlative adjectives with their spelling rules, as…as, forming adverbs and comparing adverbs.',
  lessons: [
    {
      id: 'g8-comparatives',
      title: 'Comparative Adjectives',
      rules: [
        {
          title: 'Forming the comparative',
          points: ['*One syllable*: add *-er* → tall → taller, cheap → cheaper.', 'Ending in *-e*: add *-r* → large → larger, nice → nicer.', '*One vowel + one consonant*: double the consonant → big → bigger, hot → hotter, thin → thinner.', '*Two syllables ending in -y*: y → *-ier* → busy → busier, easy → easier.', '*Two or more syllables*: *more* + adjective → more expensive, more modern.'],
        },
        {
          title: 'Irregular adjectives',
          points: ['good → *better* · bad → *worse* · far → *further / farther*.'],
        },
        {
          title: 'Using comparatives',
          points: ['Comparative + *than*: Beirut is *bigger than* Saida.', 'To show a big difference: *much / far / a lot* + comparative. A small difference: *a bit / slightly*.', 'Less: *less* + adjective + than → This test is *less difficult than* the last one.'],
          examples: ['My phone is *much older than* yours.', 'Today is *a bit warmer than* yesterday.'],
          tip: 'Never use *more* and *-er* together: “more bigger” ✗ → bigger ✓.',
        },
      ],
      questions: [
        { type: 'fill', prompt: 'August is usually ___ (hot) than May in Lebanon.', answers: ['hotter'], explain: 'One vowel + one consonant → double it: hotter.' },
        { type: 'fill', prompt: 'Maths is ___ (easy) for me than physics.', answers: ['easier'], explain: 'Two syllables ending in -y → -ier.' },
        { type: 'mcq', prompt: 'This laptop is ___ than the other one.', options: ['more expensive', 'expensiver', 'more expensiver', 'most expensive'], answer: 0, explain: 'Long adjective → more + adjective + than.' },
        { type: 'mcq', prompt: 'My cold is ___ today than yesterday. I feel terrible.', options: ['bad', 'badder', 'worse', 'more bad'], answer: 2, explain: 'bad → worse (irregular).' },
        { type: 'match', prompt: 'Match each adjective with its comparative.', pairs: [['thin', 'thinner'], ['safe', 'safer'], ['funny', 'funnier'], ['good', 'better'], ['careful', 'more careful']] },
        { type: 'tf', prompt: '“The Litani is more longer than the Awali.” is correct.', answer: false, explain: 'Don’t use more with -er: longer than.' },
        { type: 'mcq', prompt: 'Which sentence shows a BIG difference?', options: ['Rami is a bit taller than Karim.', 'Rami is slightly taller than Karim.', 'Rami is much taller than Karim.', 'Rami is as tall as Karim.'], answer: 2 },
      ],
    },
    {
      id: 'g8-superlatives',
      title: 'Superlative Adjectives',
      rules: [
        {
          title: 'Forming the superlative',
          points: ['Use *the* + superlative.', 'Short adjectives: *-est* → the tallest, the largest, the biggest, the busiest.', 'Long adjectives: *the most* + adjective → the most beautiful.', 'Irregular: good → *the best* · bad → *the worst* · far → *the furthest*.', 'The opposite: *the least* + adjective → the least expensive.'],
        },
        {
          title: 'Using superlatives',
          points: ['*in* + a place or group: the tallest boy *in* the class, the longest river *in* Lebanon.', '*of* + a period or a number: the best day *of* my life, the oldest *of* the three.', 'With the present perfect + *ever*: It’s *the best* film I*’ve ever seen*.', '*one of the* + superlative + plural noun: Byblos is *one of the oldest cities* in the world.'],
          tip: 'After “one of the …” the noun is plural: one of the best *students* ✓.',
        },
      ],
      questions: [
        { type: 'fill', prompt: 'Qornet es-Sawda is the ___ (high) mountain in Lebanon.', answers: ['highest'], explain: 'Short adjective → the + -est.' },
        { type: 'mcq', prompt: 'That was the ___ meal I have ever eaten. I loved it!', options: ['better', 'best', 'goodest', 'most good'], answer: 1, explain: 'good → the best.' },
        { type: 'mcq', prompt: 'Byblos is one of the oldest ___ in the world.', options: ['city', 'cities', 'city’s', 'citys'], answer: 1, explain: 'one of the + superlative + plural noun.' },
        { type: 'mcq', prompt: 'Lina is the cleverest student ___ our class.', options: ['of', 'in', 'than', 'at'], answer: 1, explain: 'in + a place or group.' },
        { type: 'sort', prompt: '-est or the most?', groups: ['-est', 'the most …'], items: [['big', 0], ['interesting', 1], ['happy', 0], ['dangerous', 1], ['cold', 0], ['comfortable', 1]] },
        { type: 'tf', prompt: '“Sunday was the worst day of the week.” is correct.', answer: true },
        { type: 'order', prompt: 'Put the words in order.', items: ['It’s', 'the', 'funniest', 'film', 'I’ve', 'ever', 'seen.'] },
      ],
    },
    {
      id: 'g8-as-as',
      title: 'as … as and Other Comparisons',
      rules: [
        {
          title: 'as + adjective + as',
          points: ['*as … as* = *equal*: Lina is *as tall as* her mother.', '*not as … as* (or *not so … as*) = *less*: The bus is *not as fast as* the train.', 'Use the normal adjective, not the comparative: as *big* as ✓, as bigger as ✗.'],
          examples: ['This test was *just as hard as* the last one.', 'My room is*n’t as tidy as* my sister’s.'],
        },
        {
          title: 'Same and different',
          points: ['*the same as*: My bag is the same as yours.', '*the same* + noun + *as*: I am *the same age as* Karim.', '*similar to* / *different from*: Her answer is different from mine.'],
          tip: 'Say *different from*, not “different than” (in British English).',
        },
        {
          title: 'Saying the same thing two ways',
          points: ['The train is *faster than* the bus. = The bus is *not as fast as* the train.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Rami is 14 and Sami is 14. Rami is ___ Sami.', options: ['older than', 'as old as', 'the oldest', 'not as old as'], answer: 1, explain: 'Equal → as … as.' },
        { type: 'mcq', prompt: 'Tripoli isn’t as big ___ Beirut.', options: ['than', 'as', 'like', 'that'], answer: 1, explain: 'not as + adjective + as.' },
        { type: 'mcq', prompt: 'A bicycle is slower than a car. This means…', options: ['A car is not as fast as a bicycle.', 'A bicycle is not as fast as a car.', 'A bicycle is as fast as a car.', 'A car is slower than a bicycle.'], answer: 1 },
        { type: 'fill', prompt: 'Your phone is the same ___ mine. Did you buy it at the same shop?', answers: ['as'], explain: 'the same as.' },
        { type: 'fill', prompt: 'Life in a village is very different ___ life in a big city.', answers: ['from'], explain: 'different from.' },
        { type: 'tf', prompt: '“My brother is as taller as my father.” is correct.', answer: false, explain: 'Use the normal adjective: as tall as.' },
      ],
    },
    {
      id: 'g8-adverbs',
      title: 'Adverbs of Manner',
      rules: [
        {
          title: 'Forming adverbs',
          points: ['An *adverb of manner* says *how* someone does something. Usually adjective + *-ly*: slow → *slowly*, quiet → *quietly*.', 'Consonant + *y* → *-ily*: easy → easily, happy → happily.', '*-le* → *-ly*: gentle → gently, terrible → terribly.', '*-ic* → *-ically*: dramatic → dramatically.'],
        },
        {
          title: 'Irregular adverbs',
          points: ['good → *well*.', 'Same as the adjective: *fast, hard, late, early*.', '*hardly* = almost not (a different meaning!). *lately* = recently.'],
          examples: ['She is a *good* singer. → She sings *well*.', 'He works *hard*. (not hardly)'],
        },
        {
          title: 'Adjective or adverb?',
          points: ['An *adjective* describes a *noun*: a *careful* driver.', 'An *adverb* describes a *verb*: He drives *carefully*.', 'After *be, look, seem, feel, smell, taste* use an *adjective*: You look *tired*. The soup tastes *good*.'],
          tip: 'The adverb usually goes after the verb and its object: She speaks English *fluently* ✓ (not “speaks fluently English”).',
        },
      ],
      questions: [
        { type: 'fill', prompt: 'Please speak ___ (quiet). The baby is sleeping.', answers: ['quietly'], explain: 'It describes the verb “speak” → adverb.' },
        { type: 'mcq', prompt: 'Nour plays the piano very ___.', options: ['good', 'well', 'goodly', 'best'], answer: 1, explain: 'good → well (irregular adverb).' },
        { type: 'mcq', prompt: 'Karim studied ___ for the exam and got 19/20.', options: ['hardly', 'hard', 'hardy', 'harder than'], answer: 1, explain: '“hard” is the adverb; “hardly” means almost not.' },
        { type: 'mcq', prompt: 'This cake tastes ___!', options: ['deliciously', 'delicious', 'more deliciously', 'delicious-ly'], answer: 1, explain: 'After taste, look, feel… use an adjective.' },
        { type: 'match', prompt: 'Match each adjective with its adverb.', pairs: [['happy', 'happily'], ['gentle', 'gently'], ['fast', 'fast'], ['careful', 'carefully'], ['early', 'early']] },
        { type: 'sort', prompt: 'Adjective or adverb? (the word in capitals)', groups: ['Adjective', 'Adverb'], items: [['She is a CAREFUL driver.', 0], ['She drives CAREFULLY.', 1], ['He looks SAD.', 0], ['He smiled SADLY.', 1], ['The train was LATE.', 0], ['I woke up LATE.', 1]] },
        { type: 'tf', prompt: '“I can hardly hear you” means “I can hear you very well”.', answer: false, explain: 'hardly = almost not.' },
      ],
    },
    {
      id: 'g8-comparing-adverbs',
      title: 'Comparing Adverbs',
      rules: [
        {
          title: 'Comparative and superlative adverbs',
          points: ['*-ly* adverbs: *more / most* → more carefully, the most carefully.', 'One-syllable adverbs: *-er / -est* → fast → faster → the fastest; hard → harder; late → later.', 'Irregular: well → *better* → *the best* · badly → *worse* → *the worst* · far → further.', '*early* → earlier → the earliest.'],
          examples: ['Lina runs *faster than* Maya.', 'Rami drives *more carefully than* his brother.', 'Of all the team, Karim played *the best*.'],
        },
        {
          title: 'as … as with adverbs',
          points: ['*as* + adverb + *as*: I can’t swim *as well as* you.', 'Please come *as soon as possible*.'],
        },
        {
          title: 'Changing comparisons',
          points: ['*comparative + and + comparative* = something keeps changing: It’s getting *hotter and hotter*. She speaks *more and more confidently*.', '*the + comparative …, the + comparative*: *The more* you practise, *the better* you play.'],
          tip: '“more faster” ✗ → faster ✓. “more well” ✗ → better ✓.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Maya speaks French ___ than her brother.', options: ['more good', 'better', 'more well', 'gooder'], answer: 1, explain: 'well → better.' },
        { type: 'fill', prompt: 'Could you drive ___ (slowly)? You’re going too fast! Use the comparative.', answers: ['more slowly'], explain: '-ly adverb → more + adverb.' },
        { type: 'mcq', prompt: 'Of all the runners, Sami ran ___.', options: ['the fastest', 'the most fast', 'fastest than', 'more faster'], answer: 0, explain: 'One-syllable adverb → the + -est.' },
        { type: 'mcq', prompt: '___ you study, the better your marks will be.', options: ['More', 'The most', 'The more', 'Most'], answer: 2, explain: 'the + comparative …, the + comparative.' },
        { type: 'match', prompt: 'Match the adverb with its comparative.', pairs: [['well', 'better'], ['badly', 'worse'], ['early', 'earlier'], ['quietly', 'more quietly']] },
        { type: 'tf', prompt: '“The sea is getting warmer and warmer every year.” describes a change that continues.', answer: true },
        { type: 'order', prompt: 'Put the words in order.', items: ['Karim', 'arrived', 'later', 'than', 'everyone', 'else.'] },
      ],
    },
  ],
};
