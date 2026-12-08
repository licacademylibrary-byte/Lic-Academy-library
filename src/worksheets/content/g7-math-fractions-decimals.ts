import type { Unit } from '../types';

export const g7MathFractionsDecimals: Unit = {
  id: 'g7-math-fractions-decimals',
  grade: 7,
  subject: 'math',
  title: 'Operations on Fractions and Decimals',
  summary: 'Dividing fractions, negative fractions, mixed operations, decimals and rounding, and converting between fractions, decimals and percentages.',
  lessons: [
    {
      id: 'dividing-fractions',
      title: 'Dividing Fractions',
      rules: [
        {
          title: 'The reciprocal',
          points: [
            'The *reciprocal* (inverse) of a/b is *b/a*: turn the fraction upside down.',
            'A number times its reciprocal always equals *1*.',
            'A whole number n is n/1, so its reciprocal is *1/n*.',
          ],
          examples: ['The reciprocal of 3/5 is 5/3.', 'The reciprocal of 4 is 1/4.', '2/7 × 7/2 = 14/14 = 1'],
          tip: '0 has no reciprocal.',
        },
        {
          title: 'Dividing by a fraction',
          points: ['To divide by a fraction, *multiply by its reciprocal*:', '*a/b ÷ c/d = a/b × d/c*', 'Simplify the result if you can.'],
          examples: ['2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = 5/6', '3/4 ÷ 2 = 3/4 × 1/2 = 3/8', '6 ÷ 1/2 = 6 × 2 = 12'],
          tip: 'Only the *second* fraction (the divisor) is turned upside down.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'What is the reciprocal of 7/9? (Write it as a fraction.)', answer: 9 / 7 },
        { type: 'num', prompt: '2/3 ÷ 4/5 = ? (Give the answer as a simplified fraction.)', answer: 5 / 6, explain: '2/3 × 5/4 = 10/12 = 5/6.' },
        { type: 'mcq', prompt: '3/4 ÷ 2 = ?', options: ['3/8', '3/2', '6/4', '2/3'], answer: 0, explain: 'Dividing by 2 is multiplying by 1/2: 3/4 × 1/2 = 3/8.' },
        { type: 'num', prompt: '5 ÷ 1/3 = ?', answer: 15, explain: '5 × 3 = 15: there are 15 thirds in 5.' },
        { type: 'tf', prompt: 'Dividing by 1/2 is the same as multiplying by 2.', answer: true },
        { type: 'num', prompt: 'Rami pours a 3/4 L bottle of juice into small glasses of 1/8 L each. How many glasses can he fill?', answer: 6, explain: '3/4 ÷ 1/8 = 3/4 × 8 = 24/4 = 6.' },
        { type: 'match', prompt: 'Match each number with its reciprocal.', pairs: [['2/5', '5/2'], ['6', '1/6'], ['1/9', '9'], ['7/3', '3/7']] },
      ],
    },
    {
      id: 'negative-fractions',
      title: 'Fractions with Negative Signs',
      rules: [
        {
          title: 'Where the minus sign goes',
          points: [
            'A negative fraction can be written in three ways: *−a/b = (−a)/b = a/(−b)*.',
            'Two minus signs cancel: *(−a)/(−b) = a/b*.',
          ],
          examples: ['−3/4 = (−3)/4 = 3/(−4)', '(−6)/(−8) = 6/8 = 3/4'],
        },
        {
          title: 'Operations',
          points: [
            'The *rule of signs* works for fractions too: same signs → positive, different signs → negative.',
            'To add or subtract, use a *common denominator*, then add the numerators like integers.',
          ],
          examples: ['(−2/3) × (9/4) = −18/12 = −3/2', '(−5/6) ÷ (−5/12) = 5/6 × 12/5 = 2', '−1/4 + 3/4 = 2/4 = 1/2', '−2/3 − 1/6 = −4/6 − 1/6 = −5/6'],
          tip: 'On the number line, −1/2 is to the *left* of 0, so −1/2 < 1/4.',
        },
      ],
      questions: [
        { type: 'tf', prompt: '−3/4 = 3/(−4)', answer: true },
        { type: 'mcq', prompt: 'Which fraction is equal to (−6)/(−8)?', options: ['−3/4', '3/4', '−4/3', '4/3'], answer: 1, explain: 'Two minus signs cancel, then simplify 6/8 = 3/4.' },
        { type: 'num', prompt: '(−2/3) × (9/4) = ? (Give a simplified fraction.)', answer: -3 / 2, explain: 'Different signs → negative. 2 × 9 = 18, 3 × 4 = 12, 18/12 = 3/2.' },
        { type: 'num', prompt: '(−5/6) ÷ (−5/12) = ?', answer: 2, explain: 'Same signs → positive. 5/6 × 12/5 = 60/30 = 2.' },
        { type: 'num', prompt: '−1/4 + 3/4 = ? (Give a simplified fraction.)', answer: 1 / 2 },
        { type: 'num', prompt: '−2/3 − 1/6 = ? (Give a simplified fraction.)', answer: -5 / 6, explain: '−2/3 = −4/6, and −4/6 − 1/6 = −5/6.' },
        { type: 'order', prompt: 'Put in ascending order (smallest first).', items: ['−3/2', '−1', '−1/2', '1/4', '2/3'] },
      ],
    },
    {
      id: 'mixed-operations-fractions',
      title: 'Mixed Operations with Fractions',
      rules: [
        {
          title: 'Order of operations',
          points: [
            'Work out *brackets* first.',
            'Then *× and ÷* from left to right.',
            'Then *+ and −* from left to right.',
            'Simplify the final answer.',
          ],
          examples: ['1/2 + 1/3 × 3/4 = 1/2 + 3/12 = 1/2 + 1/4 = 3/4', '(1/2 + 1/3) × 6/5 = 5/6 × 6/5 = 1'],
          tip: 'Do not add first just because the + is on the left: × comes before +.',
        },
        {
          title: '“A fraction of a fraction”',
          points: ['“of” means *multiply*: 2/3 of 3/4 = 2/3 × 3/4 = 1/2.', 'If someone uses part of *the rest*, first find what the rest is.'],
          examples: ['Karim eats 1/4 of a cake, then 1/3 of the rest. The rest is 3/4, so he then eats 1/3 × 3/4 = 1/4 of the cake.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'In 3/5 − 1/5 × 2, which operation is done first?', options: ['3/5 − 1/5', '1/5 × 2', 'Whichever is written first'], answer: 1 },
        { type: 'num', prompt: '1/2 + 1/3 × 3/4 = ? (Give a simplified fraction.)', answer: 3 / 4, explain: 'Multiply first: 1/3 × 3/4 = 1/4. Then 1/2 + 1/4 = 3/4.' },
        { type: 'num', prompt: '(1/2 + 1/3) × 6/5 = ?', answer: 1, explain: '1/2 + 1/3 = 5/6, and 5/6 × 6/5 = 1.' },
        { type: 'num', prompt: '2 − 3/4 ÷ 3/8 = ?', answer: 0, explain: 'Divide first: 3/4 ÷ 3/8 = 3/4 × 8/3 = 2. Then 2 − 2 = 0.' },
        { type: 'num', prompt: '(2/3 − 1) × (−9/2) = ? (Give a simplified fraction.)', answer: 3 / 2, explain: '2/3 − 1 = −1/3, and (−1/3) × (−9/2) = 9/6 = 3/2.' },
        { type: 'tf', prompt: '1/2 + 1/2 × 1/2 = 1/2', answer: false, explain: 'Multiply first: 1/2 × 1/2 = 1/4, then 1/2 + 1/4 = 3/4.' },
        { type: 'num', prompt: 'Lina spends 1/3 of her pocket money on books, then 1/4 of the rest on snacks. What fraction of all her money does she spend on snacks?', answer: 1 / 6, explain: 'The rest is 2/3. 1/4 × 2/3 = 2/12 = 1/6.' },
      ],
    },
    {
      id: 'decimals-operations-rounding',
      title: 'Decimals: Operations and Rounding',
      rules: [
        {
          title: 'Adding, subtracting and multiplying',
          points: [
            'To add or subtract, *line up the decimal points* (add zeros if needed).',
            'To multiply, multiply as whole numbers, then give the answer as many *decimal places* as the two numbers have together.',
          ],
          examples: ['3.75 + 12.4 = 3.75 + 12.40 = 16.15', '0.6 × 0.3: 6 × 3 = 18, two decimal places → 0.18', '2.5 × 0.04: 25 × 4 = 100, three decimal places → 0.100 = 0.1'],
        },
        {
          title: 'Dividing by a decimal',
          points: ['Multiply *both* numbers by 10, 100, … until the divisor is a whole number, then divide.'],
          examples: ['4.8 ÷ 0.12 = 480 ÷ 12 = 40', '7.5 ÷ 0.5 = 75 ÷ 5 = 15'],
        },
        {
          title: 'Rounding',
          points: [
            'To round to 1 decimal place, look at the *2nd* decimal digit; for 2 decimal places, look at the *3rd*.',
            'If that digit is *5 or more*, round *up*; if it is 4 or less, leave the digit as it is.',
          ],
          examples: ['7.386 → 7.4 (1 d.p., because 8 ≥ 5)', '12.3456 → 12.35 (2 d.p., because 5 ≥ 5)', '3.141 → 3.14 (2 d.p.)'],
          tip: 'Multiplying by a number less than 1 makes the result *smaller*: 0.5 × 0.5 = 0.25.',
        },
      ],
      questions: [
        { type: 'num', prompt: '3.75 + 12.4 = ?', answer: 16.15 },
        { type: 'num', prompt: '0.6 × 0.3 = ?', answer: 0.18, explain: '6 × 3 = 18 with two decimal places: 0.18.' },
        { type: 'mcq', prompt: '2.5 × 0.04 = ?', options: ['0.1', '1', '0.01', '10'], answer: 0, explain: '25 × 4 = 100, with three decimal places: 0.100 = 0.1.' },
        { type: 'num', prompt: '4.8 ÷ 0.12 = ?', answer: 40, explain: 'Multiply both by 100: 480 ÷ 12 = 40.' },
        { type: 'num', prompt: 'Round 7.386 to 1 decimal place.', answer: 7.4 },
        { type: 'num', prompt: 'Round 12.3456 to 2 decimal places.', answer: 12.35, explain: 'The 3rd decimal digit is 5, so round up: 12.35.' },
        { type: 'tf', prompt: '0.5 × 0.5 = 2.5', answer: false, explain: '0.5 × 0.5 = 0.25.' },
        { type: 'num', prompt: 'Karim buys 3 notebooks at $2.35 each and pays with a $10 note. How much change does he get?', answer: 2.95, unit: '$', explain: '3 × 2.35 = 7.05, and 10 − 7.05 = 2.95.' },
      ],
    },
    {
      id: 'fractions-decimals-percentages',
      title: 'Fractions, Decimals and Percentages',
      rules: [
        {
          title: 'Fraction → decimal → percentage',
          points: [
            'Fraction → decimal: *divide* the numerator by the denominator.',
            'Decimal → percentage: *multiply by 100*.',
            'Some fractions give a *recurring* decimal: 1/3 = 0.333… ≈ 0.33.',
          ],
          examples: ['3/8 = 3 ÷ 8 = 0.375 = 37.5%', '2/3 = 0.666… ≈ 0.67 (2 d.p.)', '1.25 = 125%'],
        },
        {
          title: 'Percentage → fraction or decimal',
          points: ['p% means *p/100*. Simplify the fraction.', 'Percentage → decimal: *divide by 100*.'],
          examples: ['35% = 35/100 = 7/20', '8% = 0.08', '120% = 1.2'],
          tip: 'To compare numbers written in different forms, change them all to decimals first.',
        },
        { title: 'Facts to remember', points: ['1/2 = 0.5 = 50%', '1/4 = 0.25 = 25%', '3/4 = 0.75 = 75%', '1/5 = 0.2 = 20%', '1/10 = 0.1 = 10%'] },
      ],
      questions: [
        { type: 'num', prompt: 'Write 3/8 as a decimal.', answer: 0.375 },
        { type: 'num', prompt: 'Write 0.45 as a percentage.', answer: 45, unit: '%' },
        { type: 'num', prompt: 'Write 35% as a fraction in its simplest form.', answer: 7 / 20, explain: '35/100 = 7/20 (divide both by 5).' },
        { type: 'num', prompt: 'Write 2/3 as a decimal, rounded to 2 decimal places.', answer: 0.67, explain: '2 ÷ 3 = 0.666…; the 3rd digit is 6, so round up to 0.67.' },
        { type: 'match', prompt: 'Match each fraction with its percentage.', pairs: [['1/2', '50%'], ['1/4', '25%'], ['3/4', '75%'], ['1/5', '20%'], ['1/10', '10%']] },
        { type: 'mcq', prompt: 'Which is the largest?', options: ['0.7', '2/3', '68%', '3/5'], answer: 0, explain: 'As decimals: 0.7, 0.666…, 0.68, 0.6. The largest is 0.7.' },
        { type: 'tf', prompt: '1.25 = 125%', answer: true },
      ],
    },
  ],
};
