import type { Unit } from '../types';

export const g8Math: Unit = {
  id: 'g8-math-algebra',
  grade: 8,
  subject: 'math',
  title: 'Algebraic Expressions and Equations',
  summary: 'Writing and evaluating expressions, collecting like terms, expanding and factorising, solving equations, and word problems.',
  lessons: [
    {
      id: 'expressions',
      title: 'Writing and Evaluating Expressions',
      rules: [
        {
          title: 'Vocabulary',
          points: ['A *variable* is a letter that stands for a number (x, a, n).', 'An *algebraic expression* combines numbers, variables and operations: 3x + 5.', 'We write 3 × x as *3x*, and x × x as *x²*.'],
        },
        {
          title: 'Translating words',
          points: ['“5 more than a number” → *x + 5* · “twice a number” → *2x*', '“3 less than a number” → *x − 3* · “half of a number” → *x/2*'],
        },
        {
          title: 'Evaluating',
          points: ['Replace the variable by its value, then follow the *order of operations* (brackets, powers, × ÷, + −).'],
          examples: ['For x = 4: 3x + 5 = 3 × 4 + 5 = *17* · x² − 2x = 16 − 8 = *8*'],
          tip: 'For a negative value, use brackets: x = −2 → x² = (−2)² = 4.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Evaluate 2x + 7 for x = 5.', answer: 17 },
        { type: 'num', prompt: 'Evaluate 3a − 4 for a = −2.', answer: -10 },
        { type: 'num', prompt: 'Evaluate x² + 1 for x = −3.', answer: 10 },
        { type: 'match', prompt: 'Match the words with the expression.', pairs: [['Twice a number', '2n'], ['A number increased by 4', 'n + 4'], ['The square of a number', 'n²'], ['4 less than a number', 'n − 4']] },
        { type: 'mcq', prompt: 'A pen costs x LBP thousand. What is the cost of 6 pens?', options: ['x + 6', '6x', 'x/6', 'x − 6'], answer: 1 },
        { type: 'tf', prompt: '3x means 3 + x.', answer: false, explain: '3x means 3 × x.' },
      ],
    },
    {
      id: 'like-terms',
      title: 'Collecting Like Terms',
      rules: [
        {
          title: 'Like terms',
          points: ['*Like terms* have exactly the same letter part: 5x and −2x are like terms; 3x and 3x² are *not*.', 'Add or subtract only the *coefficients* of like terms.'],
          examples: ['5x + 3x = *8x* · 7a − a = *6a* · 4x² − x² = *3x²*'],
        },
        {
          title: 'Simplifying an expression',
          points: ['Group the like terms together, then reduce.'],
          examples: ['3x + 5 + 2x − 8 = (3x + 2x) + (5 − 8) = *5x − 3*'],
          tip: 'x alone has a coefficient of 1: x + x = 2x.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Simplify 4x + 6x.', options: ['10x', '10x²', '24x', '10'], answer: 0 },
        { type: 'mcq', prompt: 'Simplify 3a + 2b − a + 5b.', options: ['2a + 7b', '4a + 7b', '9ab', '2a + 3b'], answer: 0 },
        { type: 'mcq', prompt: 'Simplify 5x + 3 − 2x − 7.', options: ['3x − 4', '7x + 4', '3x + 10', '−1'], answer: 0 },
        { type: 'sort', prompt: 'Is it a like term of 3x?', groups: ['Like term of 3x', 'Not a like term'], items: [['−x', 0], ['3x²', 1], ['7x', 0], ['3', 1], ['x/2', 0], ['3y', 1]] },
        { type: 'tf', prompt: '2x + 3y can be simplified to 5xy.', answer: false, explain: '2x and 3y are not like terms, so the expression cannot be reduced.' },
        { type: 'num', prompt: 'Simplify x + x + x + 4x. What is the coefficient of x?', answer: 7 },
      ],
    },
    {
      id: 'expand-factorise',
      title: 'Expanding and Factorising',
      rules: [
        {
          title: 'Distributive property (expanding)',
          points: ['*k(a + b) = ka + kb* and *k(a − b) = ka − kb*.', 'Watch the signs: −(a − b) = −a + b.'],
          examples: ['3(x + 4) = *3x + 12* · −2(x − 5) = *−2x + 10*'],
        },
        {
          title: 'Double distributivity',
          points: ['*(a + b)(c + d) = ac + ad + bc + bd*, then collect like terms.'],
          examples: ['(x + 2)(x + 3) = x² + 3x + 2x + 6 = *x² + 5x + 6*'],
        },
        {
          title: 'Factorising',
          points: ['Factorising is the reverse: find the *common factor* and put it in front of brackets.'],
          examples: ['6x + 9 = *3(2x + 3)* · x² + 4x = *x(x + 4)*'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Expand 4(x + 3).', options: ['4x + 3', '4x + 12', 'x + 12', '4x + 7'], answer: 1 },
        { type: 'mcq', prompt: 'Expand −3(2x − 1).', options: ['−6x − 3', '−6x + 3', '6x − 3', '−6x − 1'], answer: 1 },
        { type: 'mcq', prompt: 'Expand (x + 1)(x + 4).', options: ['x² + 5x + 4', 'x² + 4', 'x² + 4x + 4', '2x + 5'], answer: 0 },
        { type: 'mcq', prompt: 'Factorise 5x + 10.', options: ['5(x + 2)', '5(x + 10)', 'x(5 + 10)', '10(x + 5)'], answer: 0 },
        { type: 'mcq', prompt: 'Factorise x² − 7x.', options: ['x(x − 7)', '7(x − x²)', 'x²(1 − 7)', '(x − 7)²'], answer: 0 },
        { type: 'num', prompt: 'Expand 2(3x + 5). What is the constant term?', answer: 10 },
      ],
    },
    {
      id: 'solving-equations',
      title: 'Solving Equations',
      rules: [
        {
          title: 'The balance rule',
          points: ['An *equation* is an equality with an unknown. To *solve* it is to find the value that makes it true.', 'You may *add or subtract* the same number on both sides, and *multiply or divide* both sides by the same non-zero number.'],
        },
        {
          title: 'Method',
          points: ['1. Expand and simplify each side.', '2. Move the x-terms to one side and the numbers to the other.', '3. Divide by the coefficient of x.', '4. *Check* by substituting.'],
          examples: ['3x + 5 = 20 → 3x = 15 → *x = 5*', '5x − 4 = 2x + 8 → 3x = 12 → *x = 4*'],
          tip: 'When a term crosses the “=” sign, its sign changes.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Solve x + 9 = 4.', answer: -5 },
        { type: 'num', prompt: 'Solve 4x = 28.', answer: 7 },
        { type: 'num', prompt: 'Solve 2x − 3 = 11.', answer: 7 },
        { type: 'num', prompt: 'Solve 7x + 2 = 3x + 18.', answer: 4 },
        { type: 'num', prompt: 'Solve 3(x − 2) = 12.', answer: 6 },
        { type: 'mcq', prompt: 'Is x = 2 a solution of 5x − 1 = 9?', options: ['Yes', 'No'], answer: 0, explain: '5 × 2 − 1 = 9 ✔' },
        { type: 'num', prompt: 'Solve x/4 = −3.', answer: -12 },
      ],
    },
    {
      id: 'word-problems',
      title: 'Solving Problems with Equations',
      rules: [
        {
          title: 'Steps',
          points: ['1. *Choose* the unknown and name it (let x be …).', '2. *Translate* the text into an equation.', '3. *Solve* the equation.', '4. *Check* and write a sentence answer.'],
        },
        {
          title: 'Example',
          points: ['“The sum of three consecutive numbers is 48.”'],
          examples: ['Let x be the first number: x + (x + 1) + (x + 2) = 48 → 3x + 3 = 48 → x = 15. The numbers are *15, 16, 17*.'],
          tip: 'The perimeter of a rectangle is 2(L + W).',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A number multiplied by 3, then increased by 7, gives 31. What is the number?', answer: 8 },
        { type: 'num', prompt: 'Rana is 4 years older than her brother. The sum of their ages is 26. How old is her brother?', answer: 11 },
        { type: 'num', prompt: 'A rectangle has a perimeter of 30 cm and a length of 9 cm. What is its width?', answer: 6, unit: 'cm' },
        { type: 'num', prompt: 'The sum of two consecutive numbers is 41. What is the smaller number?', answer: 20 },
        { type: 'order', prompt: 'Put the steps for solving a word problem in order.', items: ['Choose the unknown', 'Write the equation', 'Solve the equation', 'Check and answer in a sentence'] },
        { type: 'mcq', prompt: 'Three notebooks and a pen cost 17 000 LBP. The pen costs 2 000 LBP. Which equation gives the price x of one notebook?', options: ['3x + 2000 = 17000', 'x + 2000 = 17000', '3(x + 2000) = 17000', '3x = 17000 + 2000'], answer: 0 },
      ],
    },
  ],
};
