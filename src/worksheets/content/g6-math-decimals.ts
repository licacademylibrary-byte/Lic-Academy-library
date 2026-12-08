import type { Unit } from '../types';

export const g6MathDecimals: Unit = {
  id: 'g6-math-decimals',
  grade: 6,
  subject: 'math',
  title: 'Decimal Numbers',
  summary: 'Decimal place value, comparing and rounding decimals, adding and subtracting, multiplying and dividing by 10, 100 and 1 000, and multiplying decimals.',
  lessons: [
    {
      id: 'place-value',
      title: 'Decimal Place Value',
      rules: [
        {
          title: 'Whole part and decimal part',
          points: ['The *decimal point* separates the *whole part* (on the left) from the *decimal part* (on the right).', 'After the point come the *tenths*, the *hundredths*, then the *thousandths*.'],
          examples: ['In 14.637: whole part 14, 6 tenths, 3 hundredths, 7 thousandths', '3.25 = 3 + 2/10 + 5/100 = 325/100'],
        },
        {
          title: 'Decimal fractions',
          points: ['A fraction with denominator *10, 100 or 1 000* can be written as a decimal.', 'The number of zeros in the denominator = the number of digits after the point.'],
          examples: ['7/10 = 0.7 · 43/100 = 0.43 · 9/1000 = 0.009'],
          tip: 'Zeros at the end of the decimal part change nothing: 0.5 = 0.50 = 0.500.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'In 14.637, the digit 3 is in which place?', options: ['tenths', 'hundredths', 'thousandths', 'tens'], answer: 1 },
        { type: 'num', prompt: 'Write 27/100 as a decimal.', answer: 0.27 },
        { type: 'num', prompt: 'Write 4 + 6/10 + 5/1000 as a decimal.', answer: 4.605, explain: 'There are no hundredths, so we write 0 in that place: 4.605.' },
        { type: 'fill', prompt: 'In 8.92, the whole part is ___.', answers: ['8'] },
        { type: 'match', prompt: 'Match each fraction with its decimal.', pairs: [['3/10', '0.3'], ['3/100', '0.03'], ['3/1000', '0.003'], ['33/100', '0.33']] },
        { type: 'tf', prompt: '0.5 and 0.50 are equal.', answer: true },
      ],
    },
    {
      id: 'compare-round',
      title: 'Comparing and Rounding Decimals',
      rules: [
        {
          title: 'Comparing',
          points: ['First compare the *whole parts*.', 'If they are equal, compare the *tenths*, then the *hundredths*, and so on.', 'You can add zeros at the end so both numbers have the same number of decimal places.'],
          examples: ['0.8 and 0.75 → 0.80 and 0.75 → *0.8 > 0.75*'],
          tip: 'A longer decimal is not always greater: 0.8 > 0.75 even though 75 > 8.',
        },
        {
          title: 'Rounding',
          points: ['Use the same rule as for whole numbers: look at the digit *just after* the rounding place.', '0–4: keep the digit. 5–9: add 1 to it.'],
          examples: ['6.48 to the nearest whole number → *6*', '3.762 to the nearest tenth → *3.8*'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which is greater: 0.7 or 0.65?', options: ['0.7', '0.65', 'They are equal'], answer: 0, explain: '0.7 = 0.70 and 70 hundredths > 65 hundredths.' },
        { type: 'order', prompt: 'Order from smallest to greatest.', items: ['2.09', '2.1', '2.15', '2.5'] },
        { type: 'num', prompt: 'Round 9.51 to the nearest whole number.', answer: 10 },
        { type: 'num', prompt: 'Round 5.247 to the nearest tenth.', answer: 5.2, explain: 'The hundredths digit is 4, so the tenths digit stays 2.' },
        { type: 'num', prompt: 'Round 12.345 to the nearest hundredth.', answer: 12.35 },
        { type: 'tf', prompt: '4.30 is greater than 4.3.', answer: false, explain: 'A zero at the end changes nothing: 4.30 = 4.3.' },
        { type: 'mcq', prompt: 'Which number is between 1.4 and 1.5?', options: ['1.45', '1.54', '1.04', '1.6'], answer: 0 },
      ],
    },
    {
      id: 'add-subtract',
      title: 'Adding and Subtracting Decimals',
      rules: [
        {
          title: 'Line up the points',
          points: ['Write the numbers in columns with the *decimal points under each other*.', 'Fill the empty places with *zeros*.', 'Add or subtract as with whole numbers and put the point in the answer, under the other points.'],
          examples: ['12.5 + 3.47 → 12.50 + 3.47 = *15.97*', '8 − 2.35 → 8.00 − 2.35 = *5.65*'],
          tip: 'Line up the decimal points, not the last digits.',
        },
        {
          title: 'Money and measures',
          points: ['Prices and lengths often use decimals: $7.45, 1.80 m.', 'Estimate first to check your answer: 7.45 + 1.80 ≈ 7 + 2 = 9.'],
        },
      ],
      questions: [
        { type: 'num', prompt: '4.6 + 2.35 = ?', answer: 6.95 },
        { type: 'num', prompt: '15.2 − 6.75 = ?', answer: 8.45 },
        { type: 'num', prompt: '10 − 3.8 = ?', answer: 6.2 },
        { type: 'mcq', prompt: '0.9 + 0.2 = ?', options: ['0.11', '1.1', '0.92', '11'], answer: 1, explain: '9 tenths + 2 tenths = 11 tenths = 1.1.' },
        { type: 'num', prompt: 'Lina buys a book for $7.45 and a pen for $1.80. How much does she spend?', answer: 9.25, unit: '$' },
        { type: 'num', prompt: 'Karim has $20 and spends $12.60. How much money is left?', answer: 7.4, unit: '$' },
        { type: 'tf', prompt: 'To add 3.5 and 1.25, we line up the last digits.', answer: false, explain: 'We line up the decimal points: 3.50 + 1.25 = 4.75.' },
      ],
    },
    {
      id: 'times-ten',
      title: 'Multiplying and Dividing by 10, 100 and 1 000',
      rules: [
        {
          title: 'Multiplying',
          points: ['× 10, × 100, × 1 000: the decimal point moves *1, 2 or 3 places to the right*.', 'Add zeros if there are not enough digits.'],
          examples: ['3.47 × 100 = *347*', '0.6 × 1 000 = *600*'],
        },
        {
          title: 'Dividing',
          points: ['÷ 10, ÷ 100, ÷ 1 000: the decimal point moves *1, 2 or 3 places to the left*.', 'Add zeros in front if needed.'],
          examples: ['52.8 ÷ 10 = *5.28*', '7 ÷ 100 = *0.07*'],
          tip: 'Multiplying by 10 makes a number bigger, so 0.3 × 10 is 3, not 0.30.',
        },
      ],
      questions: [
        { type: 'num', prompt: '2.16 × 100 = ?', answer: 216 },
        { type: 'num', prompt: '0.9 × 1 000 = ?', answer: 900 },
        { type: 'num', prompt: '63.4 ÷ 10 = ?', answer: 6.34 },
        { type: 'num', prompt: '5 ÷ 100 = ?', answer: 0.05, explain: '5 = 5.0; move the point 2 places to the left: 0.05.' },
        { type: 'match', prompt: 'Match each calculation with its result.', pairs: [['2.5 × 10', '25'], ['2.5 ÷ 10', '0.25'], ['2.5 × 100', '250'], ['2.5 ÷ 100', '0.025']] },
        { type: 'mcq', prompt: 'A pack of 1 000 sheets of paper costs $4.50. What is the price of one sheet?', options: ['$0.45', '$0.045', '$0.0045', '$45'], answer: 2, explain: '4.50 ÷ 1 000: move the point 3 places to the left → 0.0045.' },
        { type: 'tf', prompt: '0.3 × 10 = 0.30', answer: false, explain: '0.3 × 10 = 3. Writing a zero at the end does not multiply by 10.' },
      ],
    },
    {
      id: 'multiply',
      title: 'Multiplying Decimals',
      rules: [
        {
          title: 'The method',
          points: [
            '1. Multiply as if there were *no decimal points*.',
            '2. Count the *total number of decimal places* in the two numbers.',
            '3. Put the same number of decimal places in the answer.',
          ],
          examples: ['2.3 × 1.4: 23 × 14 = 322; 1 + 1 = 2 places → *3.22*', '0.5 × 0.6: 5 × 6 = 30; 2 places → 0.30 = *0.3*'],
        },
        {
          title: 'Decimal × whole number',
          points: ['The answer has the same number of decimal places as the decimal.'],
          examples: ['4 × 1.25: 4 × 125 = 500; 2 places → 5.00 = *5*'],
          tip: 'Multiplying by a number smaller than 1 (like 0.5) makes the result smaller: 0.5 × 0.5 = 0.25.',
        },
      ],
      questions: [
        { type: 'num', prompt: '3.2 × 4 = ?', answer: 12.8 },
        { type: 'num', prompt: '1.5 × 2.4 = ?', answer: 3.6, explain: '15 × 24 = 360; 2 decimal places → 3.60 = 3.6.' },
        { type: 'num', prompt: '0.4 × 0.3 = ?', answer: 0.12 },
        { type: 'mcq', prompt: '2.35 × 1.7 = ?', options: ['3.995', '39.95', '0.3995', '399.5'], answer: 0, explain: '235 × 17 = 3 995, and 2 + 1 = 3 decimal places → 3.995.' },
        { type: 'fill', prompt: '6 × 0.25 = ___', answers: ['1.5', '1.50'] },
        { type: 'num', prompt: '1 kg of apples costs $2.40. How much do 3.5 kg cost?', answer: 8.4, unit: '$' },
        { type: 'tf', prompt: '0.5 × 0.5 = 2.5', answer: false, explain: '5 × 5 = 25 with 2 decimal places → 0.25.' },
      ],
    },
  ],
};
