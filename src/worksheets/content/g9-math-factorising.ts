import type { Unit } from '../types';

export const g9MathFactorising: Unit = {
  id: 'g9-math-factorising',
  grade: 9,
  subject: 'math',
  title: 'Remarkable Identities, Factorising and Product Equations',
  summary: 'The three remarkable identities, factorising with a common factor or an identity, solving product equations A × B = 0, and equations of the form x² = a.',
  lessons: [
    {
      id: 'identities',
      title: 'The Remarkable Identities',
      rules: [
        {
          title: 'The three identities',
          points: [
            '*(a + b)² = a² + 2ab + b²*',
            '*(a − b)² = a² − 2ab + b²*',
            '*(a + b)(a − b) = a² − b²*',
          ],
          examples: ['(x + 3)² = x² + 6x + *9*', '(2x − 1)² = 4x² − 4x + 1', '(x − 5)(x + 5) = x² − *25*'],
          tip: '(a + b)² is NOT a² + b²: do not forget the middle term 2ab.',
        },
        {
          title: 'Mental calculation',
          points: ['The identities help to calculate quickly.'],
          examples: ['101² = (100 + 1)² = 10 000 + 200 + 1 = *10 201*', '49 × 51 = (50 − 1)(50 + 1) = 2500 − 1 = *2499*'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Expand (x + 4)².', options: ['x² + 16', 'x² + 8x + 16', 'x² + 4x + 16', 'x² + 8x + 8'], answer: 1, explain: 'a² + 2ab + b² = x² + 2 × x × 4 + 16.' },
        { type: 'mcq', prompt: 'Expand (3x − 2)².', options: ['9x² − 4', '9x² − 12x + 4', '9x² − 6x + 4', '3x² − 12x + 4'], answer: 1 },
        { type: 'mcq', prompt: 'Expand (x − 7)(x + 7).', options: ['x² − 49', 'x² + 49', 'x² − 14x − 49', 'x² − 14'], answer: 0 },
        { type: 'num', prompt: 'Use an identity to calculate 101².', answer: 10201 },
        { type: 'num', prompt: 'Use an identity to calculate 49 × 51.', answer: 2499 },
        { type: 'match', prompt: 'Match each expression with its expanded form.', pairs: [['(x + 1)²', 'x² + 2x + 1'], ['(x − 1)²', 'x² − 2x + 1'], ['(x + 1)(x − 1)', 'x² − 1'], ['(2x + 1)²', '4x² + 4x + 1']] },
        { type: 'tf', prompt: '(a + b)² = a² + b² for all numbers a and b.', answer: false, explain: 'The term 2ab is missing. For example (1 + 2)² = 9 but 1² + 2² = 5.' },
      ],
    },
    {
      id: 'common-factor',
      title: 'Factorising with a Common Factor',
      rules: [
        {
          title: 'What is factorising?',
          points: ['To *factorise* is to write a sum as a *product*. It is the reverse of expanding.', 'Rule: *ka + kb = k(a + b)*.'],
          examples: ['6x + 9 = 3 × 2x + 3 × 3 = *3(2x + 3)*', 'x² − 4x = *x(x − 4)*'],
        },
        {
          title: 'A bracket as common factor',
          points: ['The common factor can be a whole *bracket*.'],
          examples: ['(x + 1)(2x − 3) + (x + 1)(x + 4) = (x + 1)[(2x − 3) + (x + 4)] = *(x + 1)(3x + 1)*'],
          tip: 'Check by expanding your answer: you must get back the starting expression.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Factorise 6x + 9.', options: ['3(2x + 3)', '6(x + 9)', '3(2x + 9)', '9(6x + 1)'], answer: 0 },
        { type: 'mcq', prompt: 'Factorise x² − 4x.', options: ['x(x − 4x)', 'x(x − 4)', '4(x² − x)', '(x − 2)²'], answer: 1 },
        { type: 'fill', prompt: '5x² + 10x = 5x(___)', answers: ['x + 2', 'x+2', '2 + x', '2+x'] },
        { type: 'mcq', prompt: 'Factorise (x + 1)(2x − 3) + (x + 1)(x + 4).', options: ['(x + 1)(3x + 1)', '(x + 1)(x − 7)', '(x + 1)²(3x + 1)', '(2x − 3)(x + 4)'], answer: 0, explain: '(x + 1)[(2x − 3) + (x + 4)] = (x + 1)(3x + 1).' },
        { type: 'mcq', prompt: 'Factorise (x − 2)(x + 5) − (x − 2)(2x + 1).', options: ['(x − 2)(−x + 4)', '(x − 2)(3x + 6)', '(x − 2)(−x + 6)', '(x − 2)(x + 4)'], answer: 0, explain: '(x − 2)[(x + 5) − (2x + 1)] = (x − 2)(x + 5 − 2x − 1) = (x − 2)(−x + 4). Watch the minus sign in front of the bracket.' },
        { type: 'sort', prompt: 'Is the expression a sum or a product?', groups: ['Sum (expanded)', 'Product (factorised)'], items: [['3x + 12', 0], ['3(x + 4)', 1], ['x² + 5x', 0], ['x(x + 5)', 1], ['(x − 1)(x + 2)', 1], ['4x² − 1', 0]] },
      ],
    },
    {
      id: 'factorising-identities',
      title: 'Factorising with the Identities',
      rules: [
        {
          title: 'Reading the identities backwards',
          points: [
            '*a² + 2ab + b² = (a + b)²*',
            '*a² − 2ab + b² = (a − b)²*',
            '*a² − b² = (a − b)(a + b)* (difference of two squares)',
          ],
          examples: ['x² − 9 = x² − 3² = *(x − 3)(x + 3)*', 'x² + 10x + 25 = *(x + 5)²*', '4x² − 12x + 9 = (2x)² − 2 × 2x × 3 + 3² = *(2x − 3)²*'],
        },
        {
          title: 'Squares of brackets',
          points: ['a and b may be whole expressions.'],
          examples: ['(x + 1)² − 16 = (x + 1 − 4)(x + 1 + 4) = *(x − 3)(x + 5)*'],
          tip: 'x² + 9 (a sum of two squares) cannot be factorised this way.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Factorise x² − 49.', options: ['(x − 7)²', '(x − 7)(x + 7)', '(x − 49)(x + 1)', 'x(x − 49)'], answer: 1 },
        { type: 'mcq', prompt: 'Factorise x² − 6x + 9.', options: ['(x − 3)²', '(x + 3)²', '(x − 3)(x + 3)', '(x − 9)²'], answer: 0 },
        { type: 'mcq', prompt: 'Factorise 9x² − 4.', options: ['(9x − 2)(9x + 2)', '(3x − 2)²', '(3x − 2)(3x + 2)', '(3x − 4)(3x + 1)'], answer: 2 },
        { type: 'mcq', prompt: 'Factorise (x + 1)² − 16.', options: ['(x − 3)(x + 5)', '(x − 15)(x + 17)', '(x + 1)(x − 15)', '(x − 4)(x + 4)'], answer: 0, explain: '(x + 1)² − 4² = (x + 1 − 4)(x + 1 + 4) = (x − 3)(x + 5).' },
        { type: 'sort', prompt: 'Which identity factorises each expression?', groups: ['a² + 2ab + b²', 'a² − 2ab + b²', 'a² − b²'], items: [['x² + 8x + 16', 0], ['x² − 2x + 1', 1], ['x² − 25', 2], ['4x² + 4x + 1', 0], ['9x² − 6x + 1', 1], ['16 − x²', 2]] },
        { type: 'fill', prompt: 'x² + 14x + 49 = (___)²', answers: ['x + 7', 'x+7', '7 + x', '7+x'] },
      ],
    },
    {
      id: 'product-equations',
      title: 'Product Equations A × B = 0',
      rules: [
        {
          title: 'The zero-product rule',
          points: ['A product is zero *if and only if* at least one of its factors is zero.', '*A × B = 0* means *A = 0 or B = 0*.'],
          examples: ['(x − 3)(x + 5) = 0 → x − 3 = 0 or x + 5 = 0 → *x = 3 or x = −5*.'],
        },
        {
          title: 'Factorise first',
          points: ['If the equation is not a product, move everything to one side (= 0), then *factorise*.'],
          examples: ['x² = 4x → x² − 4x = 0 → x(x − 4) = 0 → *x = 0 or x = 4*.'],
          tip: 'Never divide both sides by x: you would lose the solution x = 0.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Solve (x − 2)(x + 3) = 0.', options: ['x = 2 or x = −3', 'x = −2 or x = 3', 'x = 2 or x = 3', 'x = 6'], answer: 0 },
        { type: 'num', prompt: 'Solve (2x − 6)(x + 1) = 0. Give the positive solution.', answer: 3, explain: '2x − 6 = 0 gives x = 3; x + 1 = 0 gives x = −1.' },
        { type: 'num', prompt: 'Solve (3x + 2)(x − 4) = 0. Give the negative solution.', answer: -2 / 3, explain: '3x + 2 = 0 gives x = −2/3; x − 4 = 0 gives x = 4.' },
        { type: 'mcq', prompt: 'Solve x² − 7x = 0.', options: ['x = 7 only', 'x = 0 or x = 7', 'x = 0 or x = −7', 'x = √7'], answer: 1, explain: 'x(x − 7) = 0, so x = 0 or x = 7.' },
        { type: 'num', prompt: 'Solve x² − 9 = 0. Give the negative solution.', answer: -3, explain: '(x − 3)(x + 3) = 0, so x = 3 or x = −3.' },
        { type: 'order', prompt: 'Put the steps for solving x² = 5x in order.', items: ['Move everything to one side: x² − 5x = 0', 'Factorise: x(x − 5) = 0', 'Write: x = 0 or x − 5 = 0', 'Conclude: x = 0 or x = 5'] },
        { type: 'tf', prompt: 'If A × B = 0, then A and B must both be equal to 0.', answer: false, explain: 'It is enough that ONE of them is 0.' },
      ],
    },
    {
      id: 'x-squared',
      title: 'Equations of the Form x² = a',
      rules: [
        {
          title: 'Three cases',
          points: [
            'If *a > 0*: two solutions, *x = √a or x = −√a*.',
            'If *a = 0*: one solution, *x = 0*.',
            'If *a < 0*: *no solution* (a square is never negative).',
          ],
          examples: ['x² = 49 → x = 7 or x = −7.', 'x² = 7 → x = √7 or x = −√7.', 'x² = −4 → no solution.'],
        },
        {
          title: 'Bringing to the form x² = a',
          points: ['Isolate x² first, or treat a bracket as the unknown.'],
          examples: ['2x² − 50 = 0 → x² = 25 → x = 5 or x = −5.', '(x − 1)² = 9 → x − 1 = 3 or x − 1 = −3 → *x = 4 or x = −2*.'],
          tip: 'Do not forget the negative solution!',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Solve x² = 49. Give the positive solution.', answer: 7 },
        { type: 'mcq', prompt: 'Solve x² = 7.', options: ['x = √7 only', 'x = √7 or x = −√7', 'x = 3.5 or x = −3.5', 'No solution'], answer: 1 },
        { type: 'sort', prompt: 'How many solutions does each equation have?', groups: ['Two solutions', 'One solution', 'No solution'], items: [['x² = 16', 0], ['x² = 0', 1], ['x² = −1', 2], ['x² = 3', 0], ['x² + 4 = 0', 2], ['(x − 2)² = 0', 1]] },
        { type: 'num', prompt: 'Solve 2x² − 50 = 0. Give the negative solution.', answer: -5 },
        { type: 'num', prompt: 'Solve (x − 1)² = 9. Give the negative solution.', answer: -2, explain: 'x − 1 = 3 or x − 1 = −3, so x = 4 or x = −2.' },
        { type: 'num', prompt: 'A square tile has an area of 64 cm². What is the length of its side?', answer: 8, unit: 'cm', explain: 'x² = 64 gives x = 8 or x = −8, but a length is positive, so 8 cm.' },
      ],
    },
  ],
};
