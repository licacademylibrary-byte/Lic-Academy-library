import type { Unit } from '../types';

export const g7MathProportion: Unit = {
  id: 'g7-math-proportion',
  grade: 7,
  subject: 'math',
  title: 'Proportionality and Percentages',
  summary: 'Proportional tables, unit rates and the rule of three, map scales, percentages, discounts and VAT.',
  lessons: [
    {
      id: 'proportional-tables',
      title: 'Proportional Tables and the Coefficient',
      rules: [
        {
          title: 'Proportional quantities',
          points: [
            'Two quantities x and y are *proportional* if y is always x multiplied by the *same number* k.',
            'k is the *coefficient of proportionality*: *k = y ÷ x*.',
            'In a proportional table, every quotient y ÷ x gives the same k.',
          ],
          examples: ['x: 2, 5, 8 → y: 6, 15, 24. Quotients: 6 ÷ 2 = 3, 15 ÷ 5 = 3, 24 ÷ 8 = 3 → proportional, k = 3.', 'x: 1, 2, 3 → y: 2, 3, 4. Quotients: 2, 1.5, 1.33… → not proportional.'],
        },
        {
          title: 'Finding a missing value',
          points: ['Find k from a complete column, then *y = k × x* (or x = y ÷ k).'],
          examples: ['x = 4 gives y = 10, so k = 10 ÷ 4 = 2.5. For x = 10: y = 2.5 × 10 = 25.'],
          tip: 'Many real situations are *not* proportional, e.g. a child’s age and height.',
        },
      ],
      questions: [
        { type: 'tf', prompt: 'The table x: 2, 5, 8 → y: 6, 15, 24 is a proportional table.', answer: true, explain: 'Every y ÷ x equals 3.' },
        { type: 'mcq', prompt: 'Which table is proportional?', options: ['x: 1, 2, 3 → y: 3, 6, 9', 'x: 1, 2, 3 → y: 2, 3, 4', 'x: 2, 4, 6 → y: 5, 9, 13', 'x: 1, 3, 5 → y: 1, 9, 25'], answer: 0, explain: 'Only the first has the same quotient every time (k = 3).' },
        { type: 'num', prompt: 'In a proportional table, x = 4 gives y = 10. What is the coefficient of proportionality?', answer: 2.5 },
        { type: 'num', prompt: 'In the same table (x = 4 gives y = 10), what is y when x = 10?', answer: 25, explain: 'y = 2.5 × 10 = 25.' },
        { type: 'num', prompt: 'x and y are proportional with coefficient k = 1.5. What is y when x = 7?', answer: 10.5 },
        { type: 'num', prompt: '3 kg of oranges cost 180 000 LBP. The price is proportional to the mass. What is the price of 1 kg?', answer: 60000, unit: 'LBP' },
        { type: 'sort', prompt: 'Are the two quantities proportional?', groups: ['Proportional', 'Not proportional'], items: [['The side of a square and its perimeter', 0], ['The side of a square and its area', 1], ['A child’s age and height', 1], ['Number of bread bags (same price each) and total price', 0], ['Time and distance at a constant speed', 0]] },
      ],
    },
    {
      id: 'unit-rate-rule-of-three',
      title: 'Unit Rate and the Rule of Three',
      rules: [
        {
          title: 'Unit rate',
          points: ['The *unit rate* is the value for *one* unit: price for 1 item, km per 1 hour, words per 1 minute…', 'It lets you compare offers: the *lower price per unit* is the better buy.'],
          examples: ['5 pens cost $4 → 1 pen costs 4 ÷ 5 = $0.80.', '240 words in 4 minutes → 60 words per minute.'],
        },
        {
          title: 'The rule of three',
          points: [
            'When two quantities are *proportional*, you can find a missing value in 3 steps:',
            'write what you know → find the value for *1* → *multiply* by the number you want.',
          ],
          examples: ['3 notebooks cost $7.50 → 1 notebook costs 7.50 ÷ 3 = $2.50 → 8 notebooks cost 2.50 × 8 = $20.', 'Shortcut (cross-multiplication): 6 L for 80 km, ? L for 200 km → 6 × 200 ÷ 80 = 15 L.'],
          tip: 'Only use the rule of three when the quantities are proportional.',
        },
      ],
      questions: [
        { type: 'num', prompt: '5 pens cost $4. How much does 1 pen cost?', answer: 0.8, unit: '$' },
        { type: 'num', prompt: '5 pens cost $4. How much do 12 pens cost?', answer: 9.6, unit: '$', explain: '1 pen costs $0.80, so 12 pens cost 0.80 × 12 = $9.60.' },
        { type: 'num', prompt: 'Rami types 240 words in 4 minutes. How many words does he type per minute?', answer: 60 },
        { type: 'num', prompt: 'A car uses 6 L of fuel for 80 km. How many litres does it use for 200 km?', answer: 15, unit: 'L', explain: '6 × 200 ÷ 80 = 1200 ÷ 80 = 15.' },
        { type: 'mcq', prompt: 'Which pack of water is the best buy?', options: ['Pack A: 6 bottles for $3.00', 'Pack B: 4 bottles for $2.20', 'Pack C: 10 bottles for $5.50'], answer: 0, explain: 'Price per bottle: A $0.50, B $0.55, C $0.55.' },
        { type: 'order', prompt: 'Put the steps in order to find the price of 8 notebooks if 3 notebooks cost $7.50.', items: ['Write what you know: 3 notebooks → $7.50', 'Find the price of 1: 7.50 ÷ 3 = $2.50', 'Multiply by 8: 2.50 × 8 = $20'] },
        { type: 'tf', prompt: 'To use the rule of three, the two quantities must be proportional.', answer: true },
      ],
    },
    {
      id: 'scales-maps-plans',
      title: 'Scales on Maps and Plans',
      rules: [
        {
          title: 'What a scale means',
          points: [
            'A scale *1 : n* means 1 cm on the map or plan represents *n cm* in reality.',
            'Real distance = map distance *× n*. Map distance = real distance *÷ n*.',
            'Both distances must be in the *same unit* (usually cm) before you calculate.',
          ],
          examples: ['Scale 1 : 50 000, map distance 4 cm → real distance 4 × 50 000 = 200 000 cm = 2 km.', 'Scale 1 : 100, plan length 4.5 cm → 450 cm = 4.5 m.'],
        },
        {
          title: 'Units to remember',
          points: ['1 m = 100 cm', '1 km = 1000 m = *100 000 cm*'],
          examples: ['36 km = 3 600 000 cm. With scale 1 : 200 000: 3 600 000 ÷ 200 000 = 18 cm on the map.'],
          tip: 'Change km into cm *before* dividing by the scale.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A map has the scale 1 : 25 000. This means…', options: ['1 cm on the map = 25 000 km in reality', '1 cm on the map = 25 000 cm in reality', '25 000 cm on the map = 1 cm in reality', '1 m on the map = 25 000 km in reality'], answer: 1 },
        { type: 'num', prompt: 'On a map with scale 1 : 50 000, two villages are 4 cm apart. What is the real distance in km?', answer: 2, unit: 'km', explain: '4 × 50 000 = 200 000 cm = 2 km.' },
        { type: 'num', prompt: 'Beirut and Byblos are about 36 km apart. On a map with scale 1 : 200 000, how many cm apart are they?', answer: 18, unit: 'cm', explain: '36 km = 3 600 000 cm, and 3 600 000 ÷ 200 000 = 18.' },
        { type: 'num', prompt: 'On a house plan with scale 1 : 100, a room is 4.5 cm long. What is its real length in metres?', answer: 4.5, unit: 'm', explain: '4.5 × 100 = 450 cm = 4.5 m.' },
        { type: 'num', prompt: 'A real distance of 5 km is shown as 10 cm on a map. The scale is 1 : n. What is n?', answer: 50000, explain: '5 km = 500 000 cm, and 500 000 ÷ 10 = 50 000.' },
        { type: 'tf', prompt: 'On a map with scale 1 : 1 000 000, 1 cm represents 10 km.', answer: true, explain: '1 000 000 cm = 10 000 m = 10 km.' },
        { type: 'match', prompt: 'Match the equal lengths.', pairs: [['1 m', '100 cm'], ['1 km', '100 000 cm'], ['1 cm', '10 mm'], ['10 km', '1 000 000 cm']] },
      ],
    },
    {
      id: 'percentage-of-quantity',
      title: 'Percentage of a Quantity',
      rules: [
        {
          title: 'Finding p% of a quantity',
          points: ['p% of Q = *p/100 × Q* = p × Q ÷ 100.'],
          examples: ['15% of 80 = 15 × 80 ÷ 100 = 12', '30% of 250 = 0.3 × 250 = 75'],
        },
        {
          title: 'Quick percentages',
          points: ['*50%* = half, *25%* = a quarter, *10%* = divide by 10, *1%* = divide by 100.'],
          examples: ['10% of 340 = 34, so 5% of 340 = 17.', '25% of 360 = 360 ÷ 4 = 90'],
        },
        {
          title: 'Writing a part as a percentage',
          points: ['Percentage = *part ÷ whole × 100*.'],
          examples: ['7 students out of 20: 7 ÷ 20 × 100 = 35%'],
          tip: 'Divide by the *whole*, not by the part.',
        },
      ],
      questions: [
        { type: 'num', prompt: '15% of 80 = ?', answer: 12 },
        { type: 'num', prompt: '30% of 250 = ?', answer: 75 },
        { type: 'mcq', prompt: '25% of 360 = ?', options: ['90', '25', '36', '72'], answer: 0, explain: '25% is a quarter: 360 ÷ 4 = 90.' },
        { type: 'num', prompt: 'In a class of 32 students, 75% passed the test. How many students passed?', answer: 24 },
        { type: 'num', prompt: '7 out of 20 students wear glasses. What percentage is that?', answer: 35, unit: '%' },
        { type: 'num', prompt: 'Lina scored 42 out of 60 in a test. What is her score as a percentage?', answer: 70, unit: '%', explain: '42 ÷ 60 × 100 = 70.' },
        { type: 'tf', prompt: 'Finding 50% of a number is the same as finding half of it.', answer: true },
      ],
    },
    {
      id: 'percentage-increase-decrease',
      title: 'Percentage Increase and Decrease',
      rules: [
        {
          title: 'Discounts (decrease)',
          points: [
            'Discount amount = p% of the old price. New price = old price − discount.',
            'Shortcut: decreasing by p% means multiplying by *(1 − p/100)*.',
          ],
          examples: ['$60 jacket, 20% off: discount = 12, new price = $48. Or 60 × 0.8 = $48.'],
        },
        {
          title: 'VAT and price rises (increase)',
          points: [
            'Increasing by p% means multiplying by *(1 + p/100)*.',
            '*VAT* is a tax added to the price. In Lebanon VAT is *11%*.',
          ],
          examples: ['$200 + 11% VAT = 200 × 1.11 = $222', '$300 phone, price up 5%: 300 × 1.05 = $315'],
        },
        {
          title: 'Finding the percentage change',
          points: ['Percentage change = *change ÷ original value × 100*.'],
          examples: ['$40 → $50: change = 10, 10 ÷ 40 × 100 = 25% increase.'],
          tip: '+10% then −10% does *not* give back the original: 100 → 110 → 99.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A $60 jacket has a 20% discount. What is the new price?', answer: 48, unit: '$' },
        { type: 'num', prompt: 'A shirt costs $25. How much money do you save with a 30% discount?', answer: 7.5, unit: '$', explain: '30% of 25 = 0.3 × 25 = 7.5.' },
        { type: 'num', prompt: 'A bicycle costs $200 before VAT. With 11% VAT, what is the price?', answer: 222, unit: '$', explain: '200 × 1.11 = 222.' },
        { type: 'num', prompt: 'A phone costs $300. Its price rises by 5%. What is the new price?', answer: 315, unit: '$' },
        { type: 'mcq', prompt: 'To decrease a price by 15%, multiply it by…', options: ['0.15', '1.15', '0.85', '85'], answer: 2, explain: '1 − 0.15 = 0.85.' },
        { type: 'num', prompt: 'A cinema ticket goes from $40 to $50. What is the percentage increase?', answer: 25, unit: '%', explain: 'Change = 10. 10 ÷ 40 × 100 = 25.' },
        { type: 'tf', prompt: 'If a price goes up by 10% and then down by 10%, it returns to its original value.', answer: false, explain: 'Example: 100 → 110 → 110 × 0.9 = 99.' },
      ],
    },
  ],
};
