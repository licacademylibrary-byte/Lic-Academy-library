import type { Unit } from '../types';

export const g6Math: Unit = {
  id: 'g6-math-fractions',
  grade: 6,
  subject: 'math',
  title: 'Fractions',
  summary: 'What a fraction means, equivalent and simplified fractions, comparing, adding and subtracting, and multiplying fractions.',
  lessons: [
    {
      id: 'meaning',
      title: 'What Is a Fraction?',
      rules: [
        {
          title: 'Numerator and denominator',
          points: ['A fraction *a/b* means: the whole is cut into *b* equal parts and we take *a* of them.', 'The top number is the *numerator*; the bottom number is the *denominator* (never 0).'],
          examples: ['3/4 of a pizza: 4 equal slices, we eat 3.'],
        },
        {
          title: 'Fraction of a quantity',
          points: ['To find a/b of a number: *divide by b*, then *multiply by a*.'],
          examples: ['2/5 of 30 = (30 ÷ 5) × 2 = 6 × 2 = *12*'],
        },
        {
          title: 'Proper and improper fractions',
          points: ['*Proper*: numerator < denominator (less than 1), e.g. 2/3.', '*Improper*: numerator ≥ denominator (1 or more), e.g. 7/4.', 'A fraction with equal numerator and denominator equals *1*.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'In the fraction 5/8, the denominator is…', options: ['5', '8', '13', '3'], answer: 1 },
        { type: 'num', prompt: 'Find 3/4 of 20.', answer: 15 },
        { type: 'num', prompt: 'Find 2/3 of 18.', answer: 12 },
        { type: 'sort', prompt: 'Smaller than 1 or 1 and more?', groups: ['Less than 1', '1 or more'], items: [['3/5', 0], ['9/4', 1], ['6/6', 1], ['1/8', 0], ['11/10', 1], ['7/9', 0]] },
        { type: 'mcq', prompt: 'A cake is cut into 6 equal pieces. Lina eats 1 piece. What fraction is left?', options: ['1/6', '5/6', '6/5', '1/5'], answer: 1 },
        { type: 'tf', prompt: 'A fraction can have 0 as its denominator.', answer: false, explain: 'We cannot divide a whole into 0 parts.' },
      ],
    },
    {
      id: 'equivalent-simplify',
      title: 'Equivalent Fractions and Simplifying',
      rules: [
        {
          title: 'Equivalent fractions',
          points: ['Multiplying or dividing the numerator *and* the denominator by the *same* non-zero number gives an *equivalent* fraction.'],
          examples: ['1/2 = 2/4 = 3/6 = 50/100'],
        },
        {
          title: 'Simplifying',
          points: ['To simplify, divide the numerator and the denominator by a *common divisor*.', 'A fraction is *irreducible* (in simplest form) when the only common divisor is 1.'],
          examples: ['12/18 = (12 ÷ 6)/(18 ÷ 6) = *2/3*'],
          tip: 'Dividing by the *greatest* common divisor simplifies in one step.',
        },
      ],
      questions: [
        { type: 'fill', prompt: '2/5 = ___/20', answers: ['8'] },
        { type: 'fill', prompt: '3/4 = 9/___', answers: ['12'] },
        { type: 'mcq', prompt: 'Simplify 10/15.', options: ['2/3', '1/5', '5/3', '3/2'], answer: 0 },
        { type: 'mcq', prompt: 'Which fraction is irreducible?', options: ['4/6', '9/12', '7/10', '15/20'], answer: 2 },
        { type: 'match', prompt: 'Match each fraction with its simplest form.', pairs: [['6/8', '3/4'], ['5/20', '1/4'], ['14/21', '2/3'], ['12/30', '2/5']] },
        { type: 'tf', prompt: '4/10 and 2/5 are equivalent fractions.', answer: true },
      ],
    },
    {
      id: 'comparing',
      title: 'Comparing Fractions',
      rules: [
        {
          title: 'Same denominator',
          points: ['The fraction with the *greater numerator* is greater.'],
          examples: ['5/9 > 2/9'],
        },
        {
          title: 'Same numerator',
          points: ['The fraction with the *smaller denominator* is greater (the parts are bigger).'],
          examples: ['3/4 > 3/7'],
        },
        {
          title: 'Different denominators',
          points: ['Rewrite both fractions with a *common denominator*, then compare the numerators.'],
          examples: ['2/3 and 3/5 → 10/15 and 9/15 → *2/3 > 3/5*'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which is greater: 4/7 or 6/7?', options: ['4/7', '6/7', 'They are equal'], answer: 1 },
        { type: 'mcq', prompt: 'Which is greater: 2/5 or 2/9?', options: ['2/5', '2/9', 'They are equal'], answer: 0 },
        { type: 'mcq', prompt: 'Compare 3/4 and 5/8.', options: ['3/4 < 5/8', '3/4 = 5/8', '3/4 > 5/8'], answer: 2, explain: '3/4 = 6/8 and 6/8 > 5/8.' },
        { type: 'order', prompt: 'Order from smallest to greatest.', items: ['1/6', '1/3', '1/2', '5/6'] },
        { type: 'tf', prompt: '1/8 is greater than 1/5 because 8 is greater than 5.', answer: false, explain: 'With the same numerator, the smaller denominator gives the greater fraction: 1/5 > 1/8.' },
        { type: 'mcq', prompt: 'Which fraction is equal to 1/2?', options: ['3/5', '4/8', '2/3', '5/9'], answer: 1 },
      ],
    },
    {
      id: 'add-subtract',
      title: 'Adding and Subtracting Fractions',
      rules: [
        {
          title: 'Same denominator',
          points: ['Add (or subtract) the *numerators* and keep the denominator.'],
          examples: ['2/7 + 3/7 = *5/7* · 5/9 − 1/9 = *4/9*'],
        },
        {
          title: 'Different denominators',
          points: ['First write both fractions with a *common denominator*, then add or subtract the numerators.', 'Simplify the answer when possible.'],
          examples: ['1/2 + 1/3 = 3/6 + 2/6 = *5/6*', '3/4 − 1/6 = 9/12 − 2/12 = *7/12*'],
          tip: 'Never add the denominators: 1/2 + 1/3 is NOT 2/5.',
        },
      ],
      questions: [
        { type: 'num', prompt: '3/8 + 2/8 = ? (write it as a fraction)', answer: 5 / 8 },
        { type: 'num', prompt: '7/10 − 3/10 = ? (simplest form)', answer: 2 / 5 },
        { type: 'num', prompt: '1/4 + 1/2 = ?', answer: 3 / 4 },
        { type: 'num', prompt: '2/3 − 1/6 = ?', answer: 1 / 2 },
        { type: 'mcq', prompt: '1/3 + 1/5 = ?', options: ['2/8', '8/15', '2/15', '1/8'], answer: 1 },
        { type: 'num', prompt: 'Sara read 2/5 of a book on Monday and 1/5 on Tuesday. What fraction of the book has she read?', answer: 3 / 5 },
      ],
    },
    {
      id: 'multiply',
      title: 'Multiplying Fractions',
      rules: [
        {
          title: 'Fraction × fraction',
          points: ['Multiply the numerators together and the denominators together.'],
          examples: ['2/3 × 4/5 = (2 × 4)/(3 × 5) = *8/15*'],
        },
        {
          title: 'Whole number × fraction',
          points: ['Multiply the whole number by the *numerator* only.'],
          examples: ['3 × 2/7 = *6/7* · 4 × 3/8 = 12/8 = *3/2*'],
          tip: 'Simplify before multiplying when you can: 3/4 × 2/9 → cancel 3 with 9 and 2 with 4 → 1/6.',
        },
      ],
      questions: [
        { type: 'num', prompt: '1/2 × 3/5 = ?', answer: 3 / 10 },
        { type: 'num', prompt: '2/3 × 3/4 = ? (simplest form)', answer: 1 / 2 },
        { type: 'num', prompt: '5 × 2/9 = ?', answer: 10 / 9 },
        { type: 'mcq', prompt: '“Half of 3/4” is…', options: ['3/8', '3/2', '6/4', '1/4'], answer: 0 },
        { type: 'tf', prompt: 'Multiplying a number by 1/2 makes it smaller (for positive numbers).', answer: true },
        { type: 'num', prompt: 'A bottle holds 3/4 L. How many litres are in 4 bottles?', answer: 3, unit: 'L' },
      ],
    },
  ],
};
