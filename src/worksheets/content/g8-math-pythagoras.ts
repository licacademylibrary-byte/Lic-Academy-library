import type { Unit } from '../types';

export const g8MathPythagoras: Unit = {
  id: 'g8-math-pythagoras',
  grade: 8,
  subject: 'math',
  title: 'The Pythagorean Theorem',
  summary: 'Right triangles and the hypotenuse, the Pythagorean theorem, finding a missing side, the converse, and real-life problems.',
  lessons: [
    {
      id: 'theorem',
      title: 'Right Triangles and the Theorem',
      rules: [
        {
          title: 'Vocabulary',
          points: [
            'A *right triangle* has one right angle (90°).',
            'The *hypotenuse* is the side *opposite the right angle*. It is always the *longest* side.',
            'The two other sides are called the *legs* (they form the right angle).',
          ],
          figure: 'g8-math-right-triangle',
        },
        {
          title: 'The Pythagorean theorem',
          points: [
            'If a triangle is right-angled, then the *square of the hypotenuse* equals the *sum of the squares of the two legs*.',
            'In triangle ABC right-angled at A: *BC² = AB² + AC²*.',
          ],
          examples: ['Legs 3 and 4: 3² + 4² = 9 + 16 = 25 = 5², so the hypotenuse is 5.'],
          tip: 'Find the right angle first: the hypotenuse is the side that does not touch it.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of the right triangle.', figure: 'g8-math-right-triangle', labels: ['Hypotenuse', 'Right angle', 'Leg'], extra: ['Median'] },
        { type: 'mcq', prompt: 'Triangle DEF is right-angled at E. Which side is the hypotenuse?', options: ['[DE]', '[EF]', '[DF]', 'It depends on the lengths'], answer: 2, explain: 'The hypotenuse is opposite the right angle E, so it is [DF].' },
        { type: 'mcq', prompt: 'Triangle MNP is right-angled at P. Which equality is true?', options: ['MN² = MP² + NP²', 'MP² = MN² + NP²', 'NP² = MN² + MP²', 'MN = MP + NP'], answer: 0 },
        { type: 'tf', prompt: 'In a right triangle, the hypotenuse is the longest side.', answer: true },
        { type: 'fill', prompt: 'In a right triangle, the side opposite the right angle is called the ___.', answers: ['hypotenuse'] },
        { type: 'tf', prompt: 'The Pythagorean theorem can be used in any triangle.', answer: false, explain: 'It only applies to right triangles.' },
      ],
    },
    {
      id: 'find-hypotenuse',
      title: 'Finding the Hypotenuse',
      rules: [
        {
          title: 'Method',
          points: [
            '1. Write the theorem with the hypotenuse alone on one side.',
            '2. Replace the legs by their lengths and calculate.',
            '3. Take the *square root* (a length is positive).',
          ],
          examples: ['ABC right at A, AB = 6 cm, AC = 8 cm: BC² = 6² + 8² = 36 + 64 = 100, so BC = √100 = *10 cm*.'],
        },
        {
          title: 'When the root is not a whole number',
          points: ['Give the exact value with a square root, or round it as asked.'],
          examples: ['Legs 2 cm and 5 cm: hyp² = 4 + 25 = 29, so hyp = *√29 ≈ 5.4 cm*.'],
          tip: 'Square first, then add: 6² + 8² = 100, not (6 + 8)² = 196.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'The legs of a right triangle are 5 cm and 12 cm. Find the hypotenuse.', answer: 13, unit: 'cm', explain: '5² + 12² = 25 + 144 = 169 = 13².' },
        { type: 'num', prompt: 'The legs of a right triangle are 9 cm and 12 cm. Find the hypotenuse.', answer: 15, unit: 'cm' },
        { type: 'num', prompt: 'The legs of a right triangle are 8 m and 15 m. Find the hypotenuse.', answer: 17, unit: 'm' },
        { type: 'mcq', prompt: 'The legs of a right triangle are both 3 cm. The exact hypotenuse is…', options: ['6 cm', '√18 = 3√2 cm', '9 cm', '√6 cm'], answer: 1, explain: '3² + 3² = 18, so the hypotenuse is √18 = √(9 × 2) = 3√2 cm.' },
        { type: 'num', prompt: 'The legs of a right triangle are 4 cm and 7 cm. Find the hypotenuse, rounded to 0.1 cm.', answer: 8.1, unit: 'cm', explain: '4² + 7² = 16 + 49 = 65; √65 ≈ 8.06 ≈ 8.1 cm.' },
        { type: 'order', prompt: 'Put the steps for finding the hypotenuse in order.', items: ['Identify the right angle and the hypotenuse', 'Write the Pythagorean equality', 'Replace by the lengths and calculate', 'Take the square root'] },
      ],
    },
    {
      id: 'find-leg',
      title: 'Finding a Leg',
      rules: [
        {
          title: 'Method',
          points: [
            'Write the theorem, then *subtract* to isolate the unknown leg:',
            '*leg² = hypotenuse² − other leg²*.',
          ],
          examples: ['ABC right at A, BC = 13 cm, AB = 5 cm: AC² = 13² − 5² = 169 − 25 = 144, so AC = *12 cm*.'],
          tip: 'For a leg we subtract; for the hypotenuse we add. A leg is always shorter than the hypotenuse.',
        },
        {
          title: 'Exact value or rounded value',
          points: ['If the result is not a perfect square, keep the *square root* (simplified if possible) or round as asked.'],
          examples: ['Hypotenuse 6 cm, leg 4 cm: leg² = 36 − 16 = 20, so leg = √20 = *2√5 ≈ 4.5 cm*.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'A right triangle has hypotenuse 10 cm and one leg 6 cm. Find the other leg.', answer: 8, unit: 'cm' },
        { type: 'num', prompt: 'A right triangle has hypotenuse 17 cm and one leg 8 cm. Find the other leg.', answer: 15, unit: 'cm' },
        { type: 'num', prompt: 'A right triangle has hypotenuse 25 m and one leg 24 m. Find the other leg.', answer: 7, unit: 'm', explain: '25² − 24² = 625 − 576 = 49, so the leg is 7 m.' },
        { type: 'mcq', prompt: 'RST is right-angled at S, RT = 9 and RS = 6. ST = ?', options: ['√117', '3√5', '3', '15'], answer: 1, explain: 'RT is the hypotenuse: ST² = 9² − 6² = 81 − 36 = 45, so ST = √45 = √(9 × 5) = 3√5.' },
        { type: 'mcq', prompt: 'Karim finds a leg of 15 cm in a right triangle whose hypotenuse is 12 cm. What do you conclude?', options: ['The answer is correct', 'He made a mistake: a leg is shorter than the hypotenuse', 'The triangle is equilateral', 'The triangle is isosceles'], answer: 1 },
        { type: 'sort', prompt: 'To find the unknown side, do you add or subtract the squares?', groups: ['Add the squares', 'Subtract the squares'], items: [['Unknown: the hypotenuse', 0], ['Unknown: a leg', 1], ['Legs 7 and 24 are given', 0], ['Hypotenuse 13 and a leg 12 are given', 1]] },
      ],
    },
    {
      id: 'converse',
      title: 'The Converse: Is the Triangle Right?',
      rules: [
        {
          title: 'The converse of the theorem',
          points: [
            'If, in a triangle, the square of the *longest side* equals the sum of the squares of the two other sides, then the triangle is *right-angled*, and the right angle is *opposite the longest side*.',
          ],
          examples: ['Sides 9, 40, 41: 41² = 1681 and 9² + 40² = 81 + 1600 = 1681. Equal → *right triangle*, with the right angle opposite the side of length 41.'],
        },
        {
          title: 'When it is not equal',
          points: ['If the square of the longest side is *different* from the sum of the squares of the other two, the triangle is *not* right-angled.'],
          examples: ['Sides 4, 5, 6: 6² = 36 but 4² + 5² = 41. Not equal → *not a right triangle*.'],
          tip: 'Always calculate the two numbers separately, then compare. Use the longest side alone.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Do these side lengths make a right triangle?', groups: ['Right triangle', 'Not a right triangle'], items: [['6, 8, 10', 0], ['5, 12, 13', 0], ['10, 24, 26', 0], ['4, 6, 7', 1], ['6, 7, 9', 1], ['2, 3, 4', 1]] },
        { type: 'mcq', prompt: 'In triangle ABC, AB = 15, BC = 25, AC = 20. Where is the right angle?', options: ['At A', 'At B', 'At C', 'There is no right angle'], answer: 0, explain: '25² = 625 = 15² + 20² = 225 + 400. The right angle is opposite [BC], so at A.' },
        { type: 'mcq', prompt: 'Lina checks triangle EFG with EF = 7, FG = 8, EG = 11. Is it right-angled?', options: ['Yes, at F', 'Yes, at E', 'No'], answer: 2, explain: '11² = 121 but 7² + 8² = 49 + 64 = 113.' },
        { type: 'tf', prompt: 'A triangle with sides 8 cm, 15 cm and 17 cm is a right triangle.', answer: true, explain: '64 + 225 = 289 = 17².' },
        { type: 'num', prompt: 'Sides 20, 21 and 29: what is 20² + 21²?', answer: 841, explain: '400 + 441 = 841 = 29², so the triangle is right-angled.' },
        { type: 'match', prompt: 'Match each statement with its use.', pairs: [['The triangle is right; find a side', 'The Pythagorean theorem'], ['The 3 sides are known; prove it is right', 'The converse'], ['Square of longest side ≠ sum of other squares', 'Not a right triangle']] },
      ],
    },
    {
      id: 'problems',
      title: 'Problems with the Pythagorean Theorem',
      rules: [
        {
          title: 'Spotting the right triangle',
          points: [
            'Look for a right angle: a wall and the ground, the sides of a rectangle, a height and a base, north and east directions.',
            'Draw a sketch, mark the right angle and the hypotenuse, then apply the theorem.',
          ],
          examples: ['A 5 m ladder leans on a wall with its foot 3 m from the wall: height² = 5² − 3² = 16, so it reaches *4 m* up.'],
        },
        {
          title: 'Useful cases',
          points: [
            'Diagonal of a rectangle L × W: *d² = L² + W²*.',
            'Diagonal of a square of side a: *d = a√2*.',
            'Height of an isosceles triangle: it cuts the base in two equal halves.',
          ],
          examples: ['Rectangle 12 cm × 5 cm: d² = 144 + 25 = 169, so d = *13 cm*.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'A rectangular field in the Bekaa measures 40 m by 30 m. How long is its diagonal?', answer: 50, unit: 'm' },
        { type: 'num', prompt: 'A 10 m ladder leans against a wall. Its foot is 6 m from the wall. How high up the wall does it reach?', answer: 8, unit: 'm' },
        { type: 'num', prompt: 'Rami walks 9 km east, then 12 km north. How far is he from his starting point (in a straight line)?', answer: 15, unit: 'km' },
        { type: 'num', prompt: 'A TV screen is 48 cm wide and 36 cm high. What is the length of its diagonal?', answer: 60, unit: 'cm', explain: '48² + 36² = 2304 + 1296 = 3600 = 60².' },
        { type: 'num', prompt: 'An isosceles triangle has two equal sides of 10 cm and a base of 12 cm. Find its height to the base.', answer: 8, unit: 'cm', explain: 'The height cuts the base into 6 + 6: h² = 10² − 6² = 64, so h = 8 cm.' },
        { type: 'mcq', prompt: 'The diagonal of a square of side 5 cm is…', options: ['10 cm', '5√2 cm', '25 cm', '√10 cm'], answer: 1, explain: 'd² = 25 + 25 = 50, so d = √50 = 5√2 ≈ 7.1 cm.' },
      ],
    },
  ],
};
