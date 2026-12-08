import type { Unit } from '../types';

export const g8MathInequalities: Unit = {
  id: 'g8-math-inequalities',
  grade: 8,
  subject: 'math',
  title: 'Inequalities',
  summary: 'Comparing numbers, order and operations, solving inequalities, representing solutions on a number line, and word problems.',
  lessons: [
    {
      id: 'order',
      title: 'Comparing Numbers and Inequality Symbols',
      rules: [
        {
          title: 'The four symbols',
          points: [
            '*a < b*: a is less than b · *a > b*: a is greater than b.',
            '*a ≤ b*: a is less than *or equal to* b · *a ≥ b*: a is greater than or equal to b.',
            'A statement with one of these symbols is an *inequality*.',
          ],
          examples: ['−5 < −2 · 3 ≤ 3 (true, because 3 = 3) · 0.7 > 0.65'],
        },
        {
          title: 'Comparing with a difference',
          points: ['*a < b* means that *b − a* is positive.', 'To compare two numbers, you may calculate their difference and look at its sign.'],
          examples: ['Compare 3/4 and 5/7: 3/4 − 5/7 = 21/28 − 20/28 = 1/28 > 0, so *3/4 > 5/7*.'],
        },
        {
          title: 'Words into symbols',
          points: ['“at least” → *≥* · “at most” / “no more than” → *≤*', '“more than” → *>* · “less than” → *<*'],
          examples: ['“Lina is at least 14 years old” → age ≥ 14'],
          tip: 'Among negative numbers, the one farther from 0 is smaller: −8 < −3.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which statement is true?', options: ['−7 > −4', '−7 < −4', '−7 = −4', '−7 ≥ −4'], answer: 1, explain: '−7 is farther left on the number line than −4.' },
        { type: 'tf', prompt: '5 ≤ 5 is true.', answer: true, explain: '≤ means “less than or equal to”, and 5 = 5.' },
        { type: 'match', prompt: 'Match the words with the inequality (x is the number of students).', pairs: [['At least 20 students', 'x ≥ 20'], ['At most 20 students', 'x ≤ 20'], ['More than 20 students', 'x > 20'], ['Fewer than 20 students', 'x < 20']] },
        { type: 'order', prompt: 'Order from smallest to largest.', items: ['−3.5', '−3', '−1/2', '0', '0.4'] },
        { type: 'mcq', prompt: 'a − b = −3. What can you say?', options: ['a > b', 'a < b', 'a = b', 'Nothing'], answer: 1, explain: 'b − a = 3 is positive, so a < b.' },
        { type: 'fill', prompt: 'Complete with < or >: 2/3 ___ 3/5', answers: ['>'], explain: '2/3 − 3/5 = 10/15 − 9/15 = 1/15 > 0.' },
      ],
    },
    {
      id: 'order-operations',
      title: 'Order and Operations',
      rules: [
        {
          title: 'Adding or subtracting',
          points: ['Adding or subtracting the *same number* on both sides *keeps* the direction of the inequality.'],
          examples: ['a < b → a + 5 < b + 5 · x > 7 → x − 3 > 4'],
        },
        {
          title: 'Multiplying or dividing',
          points: [
            'By a *positive* number: the direction is *kept*.',
            'By a *negative* number: the direction is *reversed* (< becomes >, ≤ becomes ≥).',
          ],
          examples: ['2 < 5 → 2 × 3 < 5 × 3 (6 < 15)', '2 < 5 → 2 × (−3) > 5 × (−3) (−6 > −15)'],
          tip: 'Multiplying by a negative number is the most common trap: always reverse the symbol.',
        },
        {
          title: 'Adding two inequalities',
          points: ['Two inequalities in the *same direction* can be added member by member: if a < b and c < d, then *a + c < b + d*.'],
          examples: ['x < 3 and y < 4 → x + y < 7'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'a < b. Then a − 8 … b − 8', options: ['<', '>', '='], answer: 0 },
        { type: 'mcq', prompt: 'a < b. Then −2a … −2b', options: ['<', '>', '='], answer: 1, explain: 'Multiplying by −2 (negative) reverses the direction.' },
        { type: 'mcq', prompt: 'x ≥ 6. Then x/3 …', options: ['≥ 2', '≤ 2', '≥ 18', '≤ −2'], answer: 0 },
        { type: 'sort', prompt: 'Starting from a < b, which operations keep the direction and which reverse it?', groups: ['Keeps <', 'Reverses to >'], items: [['Add 10 to both sides', 0], ['Multiply both sides by 4', 0], ['Subtract 7 from both sides', 0], ['Multiply both sides by −1', 1], ['Divide both sides by −5', 1], ['Divide both sides by 0.5', 0]] },
        { type: 'tf', prompt: 'If 3 < x < 5 and 1 < y < 2, then 4 < x + y < 7.', answer: true },
        { type: 'tf', prompt: 'If x > 4, then −x > −4.', answer: false, explain: 'Multiplying by −1 reverses the direction: −x < −4.' },
      ],
    },
    {
      id: 'solving',
      title: 'Solving Inequalities',
      rules: [
        {
          title: 'Method',
          points: [
            'Solve like an equation: expand, move the x-terms to one side and the numbers to the other, then divide by the coefficient of x.',
            'If you divide (or multiply) by a *negative* number, *reverse* the symbol.',
            'The solution is usually *a set of numbers*, not one number.',
          ],
          examples: ['2x + 3 < 11 → 2x < 8 → *x < 4*', '−3x ≥ 12 → x ≤ 12/(−3) → *x ≤ −4*', '5x − 2 > 3x + 6 → 2x > 8 → *x > 4*'],
        },
        {
          title: 'Checking a value',
          points: ['A number is a *solution* if it makes the inequality true when you substitute it.'],
          examples: ['Is 3 a solution of 2x − 1 > 4? 2 × 3 − 1 = 5 > 4 ✔ Yes.'],
          tip: 'Divide by −3 → reverse. Divide by 3 when the right side is negative (3x < −6) → keep: x < −2.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Solve x + 7 > 2.', options: ['x > 9', 'x > −5', 'x < −5', 'x > 5'], answer: 1 },
        { type: 'mcq', prompt: 'Solve 4x ≤ 20.', options: ['x ≤ 5', 'x ≥ 5', 'x ≤ 16', 'x ≤ 80'], answer: 0 },
        { type: 'mcq', prompt: 'Solve −2x < 10.', options: ['x < −5', 'x > −5', 'x < 5', 'x > 5'], answer: 1, explain: 'Dividing by −2 reverses the symbol: x > −5.' },
        { type: 'mcq', prompt: 'Solve 3x − 4 ≥ x + 6.', options: ['x ≥ 5', 'x ≤ 5', 'x ≥ 1', 'x ≥ 10'], answer: 0, explain: '3x − x ≥ 6 + 4 → 2x ≥ 10 → x ≥ 5.' },
        { type: 'mcq', prompt: 'Solve 5 − x > 1.', options: ['x > 4', 'x < 4', 'x > −4', 'x < 6'], answer: 1, explain: '−x > −4 → x < 4 (multiply by −1 and reverse).' },
        { type: 'sort', prompt: 'Is the number a solution of 2x − 1 > 5?', groups: ['Solution', 'Not a solution'], items: [['4', 0], ['3.5', 0], ['10', 0], ['3', 1], ['0', 1], ['−4', 1]] },
        { type: 'num', prompt: 'The solution of 6x + 1 < 2x − 7 is x < a. What is a?', answer: -2, explain: '6x − 2x < −7 − 1 → 4x < −8 → x < −2.' },
      ],
    },
    {
      id: 'number-line',
      title: 'Representing Solutions on a Number Line',
      rules: [
        {
          title: 'Shading the solutions',
          points: [
            'Mark the boundary number, then *shade* (or draw an arrow) on the side of the solutions.',
            'x > a or x ≥ a: the solutions are to the *right* of a. x < a or x ≤ a: to the *left* of a.',
          ],
        },
        {
          title: 'Is the boundary included?',
          points: [
            'With *≤ or ≥* the boundary *is* a solution: draw a *closed* bracket turned towards the solutions (or a filled dot).',
            'With *< or >* the boundary is *not* a solution: draw an *open* bracket turned away from the solutions (or an empty dot).',
          ],
          examples: ['x ≥ 2: filled dot (closed bracket) at 2, shaded to the right — 2 is included.', 'x < −1: empty dot (open bracket) at −1, shaded to the left — −1 is excluded.'],
          tip: 'Read the symbol carefully: x > 3 does not contain 3, but x ≥ 3 does.',
        },
        {
          title: 'Integer solutions',
          points: ['Sometimes we look only for the *whole-number* or *integer* solutions.'],
          examples: ['x < 4 with x a natural number: *0, 1, 2, 3*', 'Smallest integer with x > 2.5: *3*'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'On a number line, the solutions of x ≤ 3 are shaded…', options: ['to the right of 3, with 3 included', 'to the left of 3, with 3 included', 'to the left of 3, with 3 excluded', 'to the right of 3, with 3 excluded'], answer: 1 },
        { type: 'mcq', prompt: 'A number line shows the part to the right of −2, with −2 excluded (empty dot). Which inequality is it?', options: ['x > −2', 'x ≥ −2', 'x < −2', 'x ≤ −2'], answer: 0 },
        { type: 'sort', prompt: 'Is the boundary included or excluded?', groups: ['Boundary included', 'Boundary excluded'], items: [['x ≥ 7', 0], ['x ≤ −1', 0], ['x > 0', 1], ['x < 5', 1], ['y ≥ 1.5', 0]] },
        { type: 'num', prompt: 'What is the smallest integer that is a solution of x > 4.2?', answer: 5 },
        { type: 'num', prompt: 'What is the largest integer that is a solution of x ≤ −3?', answer: -3, explain: '−3 is included (≤).' },
        { type: 'num', prompt: 'How many natural numbers (0, 1, 2, …) are solutions of 2x < 9?', answer: 5, explain: 'x < 4.5, so 0, 1, 2, 3, 4: five numbers.' },
      ],
    },
    {
      id: 'problems',
      title: 'Solving Problems with Inequalities',
      rules: [
        {
          title: 'Steps',
          points: [
            '1. *Choose* the unknown (let x be …).',
            '2. *Translate* the conditions (“at least”, “at most”, “more than”…) into an inequality.',
            '3. *Solve* the inequality.',
            '4. *Answer* the question: often only whole numbers make sense (people, tickets, objects).',
          ],
        },
        {
          title: 'Example',
          points: ['“A taxi charges $3 plus $1.5 per km. Nada has $15. How many whole km can she travel at most?”'],
          examples: ['3 + 1.5x ≤ 15 → 1.5x ≤ 12 → x ≤ 8. She can travel *at most 8 km*.'],
          tip: 'Check whether the answer must be rounded down (money you can spend) or up (number of buses you need).',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A lift can carry at most 600 kg. Karim (80 kg) loads boxes of 25 kg each. Which inequality gives the number x of boxes?', options: ['80 + 25x ≤ 600', '80 + 25x ≥ 600', '25 + 80x ≤ 600', '80x + 25 < 600'], answer: 0 },
        { type: 'num', prompt: 'Using 80 + 25x ≤ 600, what is the greatest number of boxes Karim can take?', answer: 20, explain: '25x ≤ 520 → x ≤ 20.8, so at most 20 boxes.' },
        { type: 'num', prompt: 'A phone plan costs $10 per month plus $0.5 per GB. Rana does not want to pay more than $18. How many GB can she use at most?', answer: 16, unit: 'GB', explain: '10 + 0.5x ≤ 18 → 0.5x ≤ 8 → x ≤ 16.' },
        { type: 'num', prompt: 'Tarek has 52, 60 and 70 on three tests. What is the smallest mark on the 4th test for a total of at least 240?', answer: 58, explain: '182 + x ≥ 240 → x ≥ 58.' },
        { type: 'num', prompt: '130 students from a school in Tripoli go on a trip. Each bus holds 45 students. What is the smallest number of buses needed?', answer: 3, explain: '45x ≥ 130 → x ≥ 2.89…, so 3 buses (round up).' },
        { type: 'order', prompt: 'Put the steps in order.', items: ['Choose the unknown', 'Write the inequality', 'Solve the inequality', 'Answer with a sensible whole number'] },
      ],
    },
  ],
};
