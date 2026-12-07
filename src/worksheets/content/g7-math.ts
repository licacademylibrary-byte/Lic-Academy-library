import type { Unit } from '../types';

export const g7Math: Unit = {
  id: 'g7-math-integers',
  grade: 7,
  subject: 'math',
  title: 'Integers (Relative Numbers)',
  summary: 'Positive and negative numbers: the number line, comparing, and the four operations.',
  lessons: [
    {
      id: 'integers-number-line',
      title: 'Integers and the Number Line',
      rules: [
        {
          title: 'What is an integer?',
          points: [
            'Integers are the whole numbers and their opposites: … −3, −2, −1, 0, +1, +2, +3 …',
            '*Positive* integers are greater than 0 (the + sign can be left out). *Negative* integers are less than 0.',
            '*Zero* is neither positive nor negative.',
          ],
          examples: ['A temperature of 5 degrees below zero: *−5 °C*.', 'A debt of 20 000 LBP: *−20 000*.', '300 m below sea level: *−300 m*.'],
        },
        {
          title: 'The number line',
          points: ['Negative numbers are to the *left* of 0, positive numbers to the *right*.', 'Each number has an *abscissa* (position) on the graduated line.'],
        },
        {
          title: 'Opposite and absolute value',
          points: [
            'Two numbers are *opposites* if they are at the same distance from 0 on different sides: 4 and −4.',
            'The *absolute value* |a| is the distance from a to 0, so it is never negative.',
          ],
          examples: ['|−7| = 7', '|7| = 7', '|0| = 0', 'The opposite of −9 is 9.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which number represents “12 metres below sea level”?', options: ['12', '−12', '+12', '0.12'], answer: 1 },
        { type: 'num', prompt: 'What is the opposite of −15?', answer: 15 },
        { type: 'num', prompt: '|−23| = ?', answer: 23, explain: 'Absolute value = distance to 0.' },
        { type: 'tf', prompt: 'Zero is a positive integer.', answer: false, explain: 'Zero is neither positive nor negative.' },
        { type: 'sort', prompt: 'Sort each number.', groups: ['Negative', 'Positive', 'Neither'], items: [['−8', 0], ['+3', 1], ['0', 2], ['17', 1], ['−1', 0]] },
        { type: 'mcq', prompt: 'On a number line, where is −6 compared with −2?', options: ['To the right of −2', 'To the left of −2', 'At the same place', 'Between 0 and −2'], answer: 1, explain: '−6 is further from 0 on the negative side, so it is to the left.' },
        { type: 'num', prompt: 'How many integers are strictly between −3 and +3?', answer: 5, explain: '−2, −1, 0, 1, 2.' },
      ],
    },
    {
      id: 'comparing-integers',
      title: 'Comparing and Ordering Integers',
      rules: [
        {
          title: 'The rules',
          points: [
            'On the number line, the number further to the *right* is the *greater*.',
            'Any *positive* number is greater than any *negative* number.',
            'For two *negative* numbers, the one with the *smaller absolute value* is the greater: −3 > −8.',
          ],
          examples: ['5 > −100', '−3 > −8 (because 3 < 8)', '0 > −1'],
          tip: '−10 is *less* than −2, even though 10 is greater than 2.',
        },
        { title: 'Ordering', points: ['*Ascending* order: from the smallest to the greatest.', '*Descending* order: from the greatest to the smallest.'], examples: ['Ascending: −7 < −2 < 0 < 3 < 9'] },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which is greater: −4 or −9?', options: ['−4', '−9', 'They are equal'], answer: 0, explain: '|−4| < |−9|, so −4 is greater.' },
        { type: 'mcq', prompt: 'Choose the correct statement.', options: ['−12 > −5', '−1 < −20', '−3 > −30', '0 < −2'], answer: 2 },
        { type: 'order', prompt: 'Put in ascending order (smallest first).', items: ['−11', '−6', '−1', '0', '4', '8'] },
        { type: 'order', prompt: 'Put in descending order (greatest first).', items: ['15', '2', '−3', '−9', '−14'] },
        { type: 'num', prompt: 'What is the greatest negative integer?', answer: -1 },
        { type: 'tf', prompt: 'The temperature −15 °C is colder than −5 °C.', answer: true, explain: '−15 < −5.' },
        { type: 'mcq', prompt: 'Which number is between −8 and −5?', options: ['−9', '−4', '−7', '5'], answer: 2 },
      ],
    },
    {
      id: 'adding-integers',
      title: 'Adding Integers',
      rules: [
        {
          title: 'Same signs',
          points: ['*Add* the absolute values and *keep the common sign*.'],
          examples: ['(+6) + (+3) = +9', '(−6) + (−3) = −9'],
        },
        {
          title: 'Different signs',
          points: ['*Subtract* the smaller absolute value from the greater one.', 'Take the sign of the number with the *greater absolute value*.'],
          examples: ['(+8) + (−5) = +3', '(−8) + (+5) = −3', '(−7) + (+7) = 0 (opposites add to zero)'],
        },
        { title: 'Useful properties', points: ['a + 0 = a', 'a + (−a) = 0', 'The order does not matter: a + b = b + a.'], tip: 'Group the positives together and the negatives together to add long lists quickly.' },
      ],
      questions: [
        { type: 'num', prompt: '(−9) + (−4) = ?', answer: -13 },
        { type: 'num', prompt: '(+12) + (−7) = ?', answer: 5 },
        { type: 'num', prompt: '(−15) + (+6) = ?', answer: -9 },
        { type: 'num', prompt: '(−20) + (+20) = ?', answer: 0 },
        { type: 'num', prompt: '(−3) + (+8) + (−6) + (+2) = ?', answer: 1, explain: 'Positives: 8 + 2 = 10. Negatives: −3 − 6 = −9. 10 + (−9) = 1.' },
        { type: 'num', prompt: 'At 6 a.m. the temperature was −4 °C. It rose by 9 °C by noon. What was the temperature at noon (°C)?', answer: 5, unit: '°C' },
        { type: 'mcq', prompt: 'The sum of two negative numbers is always…', options: ['positive', 'negative', 'zero', 'positive or negative'], answer: 1 },
      ],
    },
    {
      id: 'subtracting-integers',
      title: 'Subtracting Integers',
      rules: [
        {
          title: 'The rule',
          points: ['To subtract a number, *add its opposite*:', '*a − b = a + (−b)*'],
          examples: ['(+5) − (+8) = (+5) + (−8) = −3', '(−4) − (−9) = (−4) + (+9) = +5', '(−6) − (+2) = (−6) + (−2) = −8'],
          tip: 'Subtracting a negative number makes the result bigger: 3 − (−2) = 5.',
        },
        {
          title: 'Algebraic sums (removing brackets)',
          points: ['+ ( ) : keep the signs inside. − ( ) : change every sign inside.'],
          examples: ['7 − (3 − 5) = 7 − 3 + 5 = 9'],
        },
      ],
      questions: [
        { type: 'num', prompt: '(+3) − (+10) = ?', answer: -7 },
        { type: 'num', prompt: '(−5) − (−12) = ?', answer: 7 },
        { type: 'num', prompt: '(−8) − (+4) = ?', answer: -12 },
        { type: 'num', prompt: '0 − (−6) = ?', answer: 6 },
        { type: 'mcq', prompt: '(−2) − (−2) equals…', options: ['−4', '0', '4', '−2'], answer: 1 },
        { type: 'num', prompt: 'Mount Hermon’s summit is about 2814 m and the Dead Sea shore is about −430 m. What is the difference in height (m)?', answer: 3244, unit: 'm', explain: '2814 − (−430) = 2814 + 430 = 3244.' },
        { type: 'num', prompt: '10 − (4 − 9) = ?', answer: 15, explain: '10 − 4 + 9 = 15.' },
      ],
    },
    {
      id: 'multiplying-dividing-integers',
      title: 'Multiplying and Dividing Integers',
      rules: [
        {
          title: 'The rule of signs',
          points: ['Multiply or divide the absolute values, then find the sign:', '*same signs → positive*;  *different signs → negative*.'],
          examples: ['(+4) × (+5) = +20', '(−4) × (−5) = +20', '(−4) × (+5) = −20', '(−24) ÷ (+6) = −4', '(−24) ÷ (−6) = +4'],
        },
        {
          title: 'Several factors',
          points: ['Count the negative factors: an *even* number → positive product; an *odd* number → negative product.'],
          examples: ['(−1) × (−2) × (−3) = −6 (three negatives)', '(−2)⁴ = +16'],
          tip: 'Division by 0 is impossible. Any number multiplied by 0 gives 0.',
        },
        { title: 'Order of operations', points: ['Brackets first, then × and ÷ (left to right), then + and − (left to right).'], examples: ['−3 + 4 × (−2) = −3 + (−8) = −11'] },
      ],
      questions: [
        { type: 'num', prompt: '(−7) × (+6) = ?', answer: -42 },
        { type: 'num', prompt: '(−9) × (−3) = ?', answer: 27 },
        { type: 'num', prompt: '(+56) ÷ (−8) = ?', answer: -7 },
        { type: 'num', prompt: '(−45) ÷ (−5) = ?', answer: 9 },
        { type: 'mcq', prompt: 'The sign of (−2) × (−5) × (−1) × (+3) is…', options: ['positive', 'negative', 'zero'], answer: 1, explain: 'Three negative factors (odd) → negative.' },
        { type: 'num', prompt: '(−2)³ = ?', answer: -8 },
        { type: 'num', prompt: '−5 + 3 × (−4) = ?', answer: -17, explain: 'Multiply first: 3 × (−4) = −12, then −5 + (−12) = −17.' },
        { type: 'sort', prompt: 'Positive or negative result?', groups: ['Positive', 'Negative'], items: [['(−3) × (−8)', 0], ['(+10) ÷ (−2)', 1], ['(−1)⁵', 1], ['(−6)²', 0], ['(−12) ÷ (+4)', 1]] },
      ],
    },
  ],
};
