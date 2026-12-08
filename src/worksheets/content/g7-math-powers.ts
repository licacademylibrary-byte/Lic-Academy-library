import type { Unit } from '../types';

export const g7MathPowers: Unit = {
  id: 'g7-math-powers',
  grade: 7,
  subject: 'math',
  title: 'Powers and Order of Operations',
  summary: 'Powers, squares, cubes and square roots, powers of 10, and the order of operations with negative numbers.',
  lessons: [
    {
      id: 'powers-natural-exponents',
      title: 'Powers with Natural Exponents',
      rules: [
        {
          title: 'What is a power?',
          points: [
            '*aⁿ* means a multiplied by itself n times: aⁿ = a × a × … × a (n factors).',
            'a is the *base*; n is the *exponent* (or *index*).',
            '*a¹ = a* and, for any a ≠ 0, *a⁰ = 1*.',
          ],
          examples: ['2⁵ = 2 × 2 × 2 × 2 × 2 = 32', '3⁴ = 3 × 3 × 3 × 3 = 81', '7¹ = 7', '9⁰ = 1'],
          tip: '5³ is *not* 5 × 3. It is 5 × 5 × 5 = 125.',
        },
        {
          title: 'Powers of negative numbers',
          points: [
            'With brackets, the minus sign is part of the base: (−2)⁴ = (−2) × (−2) × (−2) × (−2) = *16*.',
            'Even exponent → positive result; odd exponent → negative result.',
            'Without brackets, only the number is raised to the power: *−2⁴ = −(2⁴) = −16*.',
          ],
          examples: ['(−3)² = 9', '(−3)³ = −27', '−3² = −9'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: '5³ means…', options: ['5 × 3', '5 + 5 + 5', '5 × 5 × 5', '3 × 3 × 3 × 3 × 3'], answer: 2 },
        { type: 'num', prompt: '2⁵ = ?', answer: 32 },
        { type: 'num', prompt: '3⁴ = ?', answer: 81 },
        { type: 'fill', prompt: 'In 6⁴, the small number 4 is called the ___.', answers: ['exponent', 'index'] },
        { type: 'num', prompt: '(−2)⁴ = ?', answer: 16, explain: 'Four negative factors (even) → positive: 16.' },
        { type: 'num', prompt: '−2⁴ = ?', answer: -16, explain: 'No brackets: only 2 is raised to the power. −(2⁴) = −16.' },
        { type: 'tf', prompt: '7¹ = 7', answer: true },
      ],
    },
    {
      id: 'squares-cubes-roots',
      title: 'Squares, Cubes and Square Roots',
      rules: [
        {
          title: 'Squares and cubes',
          points: [
            'The *square* of n is n² = n × n (the area of a square of side n).',
            'The *cube* of n is n³ = n × n × n (the volume of a cube of edge n).',
          ],
          examples: ['13² = 169', '4³ = 64', '10³ = 1000'],
        },
        {
          title: 'Perfect squares',
          points: ['A *perfect square* is the square of a whole number.', 'Learn them: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225.'],
        },
        {
          title: 'Square roots',
          points: [
            'The *square root* √a is the positive number whose square is a.',
            'Squaring and taking the square root *undo* each other.',
            'Work out what is under the √ sign *before* taking the root.',
          ],
          examples: ['√49 = 7 because 7² = 49', '√121 = 11', '√(9 + 16) = √25 = 5'],
          tip: '√(9 + 16) is *not* √9 + √16 = 3 + 4 = 7.',
        },
      ],
      questions: [
        { type: 'num', prompt: '13² = ?', answer: 169 },
        { type: 'num', prompt: '4³ = ?', answer: 64 },
        { type: 'num', prompt: '√121 = ?', answer: 11 },
        { type: 'tf', prompt: 'The cube of 3 is 9.', answer: false, explain: '3³ = 3 × 3 × 3 = 27. 9 is the square of 3.' },
        { type: 'sort', prompt: 'Is it a perfect square?', groups: ['Perfect square', 'Not a perfect square'], items: [['36', 0], ['81', 0], ['50', 1], ['144', 0], ['90', 1], ['1', 0]] },
        { type: 'num', prompt: 'A square garden has an area of 64 m². How long is one side?', answer: 8, unit: 'm', explain: '√64 = 8.' },
        { type: 'mcq', prompt: '√(9 + 16) = ?', options: ['7', '5', '25', '12'], answer: 1, explain: 'First 9 + 16 = 25, then √25 = 5.' },
      ],
    },
    {
      id: 'powers-of-ten',
      title: 'Powers of 10 and Large Numbers',
      rules: [
        {
          title: 'Powers of 10',
          points: [
            '*10ⁿ* is 1 followed by *n zeros*.',
            '10⁰ = 1, 10¹ = 10, 10² = 100, 10³ = 1000 (thousand), 10⁶ = 1 000 000 (million), 10⁹ = 1 000 000 000 (billion).',
            'Multiplying powers of 10: *10ᵐ × 10ⁿ = 10ᵐ⁺ⁿ* (add the exponents).',
          ],
          examples: ['10⁵ = 100 000', '10⁴ × 10² = 10⁶'],
        },
        {
          title: 'Writing large numbers',
          points: [
            'Multiplying by 10ⁿ moves the decimal point *n places to the right*.',
            'Large numbers can be written as *a × 10ⁿ*, which is shorter and easier to read.',
          ],
          examples: ['3.2 × 10³ = 3200', '7 000 000 = 7 × 10⁶', '4.5 million = 4.5 × 10⁶ = 4 500 000'],
          tip: '10⁰ = 1, not 0.',
        },
      ],
      questions: [
        { type: 'num', prompt: '10⁵ = ?', answer: 100000 },
        { type: 'num', prompt: 'How many zeros are there when 10⁹ is written in full?', answer: 9 },
        { type: 'num', prompt: '3.2 × 10³ = ?', answer: 3200, explain: 'Move the decimal point 3 places to the right: 3200.' },
        { type: 'mcq', prompt: '7 000 000 = ?', options: ['7 × 10⁵', '7 × 10⁶', '7 × 10⁷', '70 × 10⁶'], answer: 1, explain: '7 000 000 has 6 zeros after the 7.' },
        { type: 'num', prompt: '10⁴ × 10² = 10 to the power of what? (Type the exponent.)', answer: 6, explain: 'Add the exponents: 4 + 2 = 6.' },
        { type: 'match', prompt: 'Match each power of 10 with its name.', pairs: [['10²', 'hundred'], ['10³', 'thousand'], ['10⁶', 'million'], ['10⁹', 'billion']] },
        { type: 'tf', prompt: '10⁰ = 0', answer: false, explain: '10⁰ = 1.' },
        { type: 'num', prompt: 'The population of Lebanon is roughly 5.5 × 10⁶ people. Write this number in full.', answer: 5500000 },
      ],
    },
    {
      id: 'order-of-operations-powers',
      title: 'Order of Operations with Brackets and Powers',
      rules: [
        {
          title: 'The priority order',
          points: [
            '1. *Brackets* (the innermost first).',
            '2. *Powers* (and square roots).',
            '3. *× and ÷*, from left to right.',
            '4. *+ and −*, from left to right.',
          ],
          examples: ['3 + 2 × 4² = 3 + 2 × 16 = 3 + 32 = 35', '(3 + 2)² − 10 = 5² − 10 = 25 − 10 = 15', '20 − 12 ÷ 4 × 2 = 20 − 3 × 2 = 20 − 6 = 14'],
          tip: '× and ÷ have the same priority: work from *left to right*. 48 ÷ 6 × 2 = 8 × 2 = 16, not 4.',
        },
        {
          title: 'Brackets inside brackets',
          points: ['Work out the *inner* brackets ( ) first, then the outer brackets [ ].'],
          examples: ['2 × [15 − (4 + 1)² ÷ 5] = 2 × [15 − 25 ÷ 5] = 2 × [15 − 5] = 2 × 10 = 20'],
        },
      ],
      questions: [
        { type: 'num', prompt: '3 + 2 × 4² = ?', answer: 35, explain: 'Power first: 16. Then 2 × 16 = 32. Then 3 + 32 = 35.' },
        { type: 'num', prompt: '(3 + 2)² − 10 = ?', answer: 15 },
        { type: 'num', prompt: '20 − 12 ÷ 4 × 2 = ?', answer: 14, explain: '12 ÷ 4 = 3, 3 × 2 = 6, 20 − 6 = 14.' },
        { type: 'mcq', prompt: '48 ÷ 6 × 2 = ?', options: ['4', '16', '12', '8'], answer: 1, explain: 'Left to right: 48 ÷ 6 = 8, then 8 × 2 = 16.' },
        { type: 'num', prompt: '2 × [15 − (4 + 1)² ÷ 5] = ?', answer: 20 },
        { type: 'tf', prompt: '2 + 3² = 25', answer: false, explain: 'Power first: 3² = 9, so 2 + 9 = 11.' },
        { type: 'order', prompt: 'Put the steps for 5 + (6 − 2)² × 3 in the correct order.', items: ['Brackets: 6 − 2 = 4', 'Power: 4² = 16', 'Multiplication: 16 × 3 = 48', 'Addition: 5 + 48 = 53'] },
      ],
    },
    {
      id: 'expressions-with-negatives',
      title: 'Evaluating Expressions with Negative Numbers',
      rules: [
        {
          title: 'Same order, plus the rule of signs',
          points: [
            'Use the usual priority order: brackets → powers → × ÷ → + −.',
            'Apply the *rule of signs* at each × or ÷ step.',
            'Write negative numbers in brackets to avoid mistakes.',
          ],
          examples: ['(−3)² + 4 × (−2) = 9 + (−8) = 1', '−5 − 2 × (−3)² = −5 − 2 × 9 = −5 − 18 = −23'],
        },
        {
          title: 'Powers of −1',
          points: ['(−1) to an *even* power = 1; (−1) to an *odd* power = −1.'],
          examples: ['(−1)¹⁰⁰ = 1', '(−1)⁹⁹ = −1'],
          tip: '(−3)² = 9 but −3² = −9. Check whether the minus sign is inside the brackets.',
        },
      ],
      questions: [
        { type: 'num', prompt: '(−3)² + 4 × (−2) = ?', answer: 1 },
        { type: 'num', prompt: '−5 − 2 × (−3)² = ?', answer: -23, explain: '(−3)² = 9, 2 × 9 = 18, −5 − 18 = −23.' },
        { type: 'num', prompt: '(−12) ÷ (−4) + (−2)³ = ?', answer: -5, explain: '(−12) ÷ (−4) = 3 and (−2)³ = −8, so 3 + (−8) = −5.' },
        { type: 'num', prompt: '[−6 + 2 × 5]² ÷ (−8) = ?', answer: -2, explain: 'Inside: −6 + 10 = 4. 4² = 16. 16 ÷ (−8) = −2.' },
        { type: 'num', prompt: '(−1)¹⁰⁰ + (−1)⁹⁹ = ?', answer: 0, explain: '1 + (−1) = 0.' },
        { type: 'mcq', prompt: 'Which expression equals −9?', options: ['(−3)²', '−3²', '(−3) × (−3)', '3²'], answer: 1, explain: '−3² = −(3 × 3) = −9. The others all equal 9.' },
        { type: 'sort', prompt: 'Is the result positive or negative?', groups: ['Positive', 'Negative'], items: [['(−4)³', 1], ['(−4)²', 0], ['−4²', 1], ['(−2) × (−5) − 3', 0], ['−10 ÷ 2 + 1', 1]] },
      ],
    },
  ],
};
