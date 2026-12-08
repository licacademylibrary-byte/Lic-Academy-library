import type { Unit } from '../types';

export const g9MathProbability: Unit = {
  id: 'g9-math-probability',
  grade: 9,
  subject: 'math',
  title: 'Probability',
  summary: 'Random experiments and outcomes, events, calculating probabilities, complementary and incompatible events, and simple tree diagrams.',
  lessons: [
    {
      id: 'experiments',
      title: 'Random Experiments and Outcomes',
      rules: [
        {
          title: 'Vocabulary',
          points: [
            'A *random experiment* is an experiment whose result cannot be predicted for sure, even though we know all the possible results.',
            'Each possible result is an *outcome*. The set of all outcomes is the *sample space*, written Ω.',
          ],
          examples: ['Rolling a die: Ω = {1, 2, 3, 4, 5, 6}, so *6 outcomes*.', 'Tossing a coin: Ω = {Heads, Tails}.'],
        },
        {
          title: 'Two-step experiments',
          points: ['List the outcomes in order, step by step, so that none is forgotten.'],
          examples: ['Tossing two coins: Ω = {HH, HT, TH, TT}, so *4 outcomes*.'],
          tip: 'HT and TH are two different outcomes: the first coin is not the same as the second.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'How many outcomes are there when you roll an ordinary die once?', answer: 6 },
        { type: 'num', prompt: 'How many outcomes are there when you toss two coins?', answer: 4, explain: 'HH, HT, TH, TT.' },
        { type: 'fill', prompt: 'Each possible result of a random experiment is called an ___.', answers: ['outcome'] },
        { type: 'sort', prompt: 'Random experiment or not?', groups: ['Random', 'Not random'], items: [['Rolling a die', 0], ['Drawing a card from a shuffled pack', 0], ['Spinning a spinner', 0], ['Adding 2 + 3 on a calculator', 1], ['Measuring the length of your desk', 1]] },
        { type: 'mcq', prompt: 'A spinner has three equal sectors: red, green and blue. The sample space is…', options: ['{red, green, blue}', '{red, green}', '{1, 2}', '{3}'], answer: 0 },
        { type: 'num', prompt: 'Rami rolls a die and tosses a coin. How many outcomes are there?', answer: 12, explain: '6 results for the die × 2 for the coin = 12.' },
      ],
    },
    {
      id: 'events',
      title: 'Events',
      rules: [
        {
          title: 'What is an event?',
          points: [
            'An *event* is a set of outcomes (described by a sentence).',
            'An *elementary event* has only one outcome. A *certain* event contains all the outcomes; an *impossible* event contains none.',
          ],
          examples: ['Rolling a die, A: "get an even number" = {2, 4, 6}.', '"Get 7" is *impossible*; "get less than 7" is *certain*.'],
        },
        {
          title: '"A and B", "A or B", "not A"',
          points: [
            '*A and B*: the outcomes in both A and B.',
            '*A or B*: the outcomes in A, in B, or in both.',
            'The *contrary* event "not A" (Ā) contains the outcomes that are *not* in A.',
          ],
          examples: ['A = {2, 4, 6} (even), B = {4, 5, 6} (greater than 3): A and B = *{4, 6}*; A or B = *{2, 4, 5, 6}*; not A = *{1, 3, 5}*.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'A die is rolled. How many outcomes are in the event "get a prime number"?', answer: 3, explain: 'The prime numbers are 2, 3 and 5 (1 is not prime).' },
        { type: 'sort', prompt: 'A die is rolled. Classify each event.', groups: ['Certain', 'Impossible', 'Possible but not certain'], items: [['Get a number less than 7', 0], ['Get 0', 1], ['Get a 6', 2], ['Get a whole number', 0], ['Get 8', 1], ['Get an odd number', 2]] },
        { type: 'mcq', prompt: 'A die is rolled. The contrary of "get at least 5" is…', options: ['get at most 5', 'get less than 5', 'get 5', 'get more than 5'], answer: 1, explain: '"At least 5" = {5, 6}; its contrary is {1, 2, 3, 4} = "less than 5".' },
        { type: 'num', prompt: 'A die is rolled. A = "even", B = "greater than 3". How many outcomes are in "A or B"?', answer: 4, explain: 'A or B = {2, 4, 5, 6}.' },
        { type: 'num', prompt: 'A die is rolled. A = "even", B = "greater than 3". How many outcomes are in "A and B"?', answer: 2, explain: 'A and B = {4, 6}.' },
        { type: 'tf', prompt: 'An elementary event contains exactly one outcome.', answer: true },
      ],
    },
    {
      id: 'calculating',
      title: 'Calculating a Probability',
      rules: [
        {
          title: 'Equally likely outcomes',
          points: [
            'When all outcomes have the *same chance* (fair die, well-shuffled cards, identical balls), the probability of an event A is:',
            '*P(A) = number of favourable outcomes ÷ total number of outcomes*.',
          ],
          examples: ['A bag has 3 red and 5 blue balls. P(red) = *3/8*.', 'Die, A = "multiple of 3" = {3, 6}: P(A) = 2/6 = *1/3*.'],
        },
        {
          title: 'Properties',
          points: ['*0 ≤ P(A) ≤ 1*.', 'P(impossible event) = *0*; P(certain event) = *1*.', 'The probabilities of all the elementary events add up to *1*.'],
          tip: 'A probability can be written as a fraction, a decimal or a percentage: 1/4 = 0.25 = 25 %.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A bag contains 3 red balls and 5 blue balls. Lina takes one ball at random. What is the probability that it is red?', answer: 3 / 8 },
        { type: 'num', prompt: 'A fair die is rolled. What is the probability of getting a multiple of 3?', answer: 1 / 3, explain: '{3, 6}: 2 outcomes out of 6, so 2/6 = 1/3.' },
        { type: 'num', prompt: 'Cards numbered 1 to 20 are shuffled and one is drawn. What is the probability that it is a multiple of 4?', answer: 1 / 4, explain: '4, 8, 12, 16, 20: 5 cards out of 20, so 5/20 = 1/4.' },
        { type: 'num', prompt: 'A letter is chosen at random from the word BEIRUT. What is the probability that it is a vowel?', answer: 1 / 2, explain: 'E, I, U are vowels: 3 letters out of 6.' },
        { type: 'tf', prompt: 'A probability can be equal to 1.2.', answer: false, explain: 'A probability is always between 0 and 1.' },
        { type: 'mcq', prompt: 'An event has probability 0. It is…', options: ['certain', 'impossible', 'very likely', 'an elementary event'], answer: 1 },
      ],
    },
    {
      id: 'complementary',
      title: 'Complementary and Incompatible Events',
      rules: [
        {
          title: 'Complementary (contrary) events',
          points: ['An event and its contrary share no outcome and together cover all outcomes, so *P(not A) = 1 − P(A)*.'],
          examples: ['P(rain tomorrow) = 0.35 → P(no rain) = 1 − 0.35 = *0.65*.'],
        },
        {
          title: 'Incompatible events',
          points: [
            'A and B are *incompatible* when they cannot happen at the same time (no common outcome).',
            'Then *P(A or B) = P(A) + P(B)*.',
          ],
          examples: ['Die: A = "get 1", B = "get 6" are incompatible: P(A or B) = 1/6 + 1/6 = *1/3*.'],
          tip: '"Even" and "multiple of 3" are NOT incompatible: 6 is in both.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'P(A) = 0.3. Find P(not A).', answer: 0.7 },
        { type: 'num', prompt: 'The probability that it rains tomorrow in Saida is 35 %. What is the probability that it does not rain? (Give a decimal.)', answer: 0.65 },
        { type: 'num', prompt: 'A bag contains red, blue and green balls only. P(red) = 0.2 and P(blue) = 0.5. Find P(green).', answer: 0.3, explain: 'The three probabilities add up to 1: 1 − 0.2 − 0.5 = 0.3.' },
        { type: 'num', prompt: 'A fair die is rolled. A = "get 1" and B = "get 6". Find P(A or B).', answer: 1 / 3 },
        { type: 'tf', prompt: 'When rolling a die, "get an even number" and "get a multiple of 3" are incompatible events.', answer: false, explain: '6 is both even and a multiple of 3.' },
        { type: 'sort', prompt: 'A die is rolled. Are the two events incompatible?', groups: ['Incompatible', 'Not incompatible'], items: [['"Get 2" and "get 5"', 0], ['"Even" and "odd"', 0], ['"Less than 3" and "greater than 4"', 0], ['"Even" and "greater than 4"', 1], ['"Prime" and "odd"', 1]] },
      ],
    },
    {
      id: 'tree-diagrams',
      title: 'Tree Diagrams',
      rules: [
        {
          title: 'Drawing a tree',
          points: [
            'For an experiment in *two steps*, draw branches for the first step, then from each end draw branches for the second step.',
            'Write the *probability* on each branch. The branches leaving one point add up to *1*.',
          ],
        },
        {
          title: 'Reading a tree',
          points: [
            'The probability of a *path* = the *product* of the probabilities on its branches.',
            'If an event contains several paths, *add* their probabilities.',
          ],
          examples: [
            'Two coins: P(HH) = 1/2 × 1/2 = *1/4*.',
            'Bag with 2 red and 3 blue balls, two draws *with replacement*: P(red then red) = 2/5 × 2/5 = *4/25*.',
            'P(one ball of each colour) = P(RB) + P(BR) = 6/25 + 6/25 = *12/25*.',
          ],
          tip: 'Multiply ALONG a path; add BETWEEN different paths.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Two fair coins are tossed. Find the probability of getting two tails.', answer: 1 / 4 },
        { type: 'num', prompt: 'A coin is tossed and then a die is rolled. Find P(Heads and 6).', answer: 1 / 12, explain: '1/2 × 1/6 = 1/12.' },
        { type: 'num', prompt: 'A bag has 2 red and 3 blue balls. Karim draws a ball, puts it back, and draws again. Find P(red then red).', answer: 4 / 25 },
        { type: 'num', prompt: 'Same bag (2 red, 3 blue), two draws with replacement. Find the probability of getting one red and one blue ball (in any order).', answer: 12 / 25, explain: 'P(RB) + P(BR) = 2/5 × 3/5 + 3/5 × 2/5 = 6/25 + 6/25 = 12/25.' },
        { type: 'tf', prompt: 'On a tree diagram, the probabilities on the branches leaving the same point add up to 1.', answer: true },
        { type: 'mcq', prompt: 'To find the probability of one path on a tree, you…', options: ['add the probabilities on its branches', 'multiply the probabilities on its branches', 'take the largest probability', 'divide by the number of branches'], answer: 1 },
      ],
    },
  ],
};
