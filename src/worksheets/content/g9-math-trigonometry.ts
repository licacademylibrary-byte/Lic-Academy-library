import type { Unit } from '../types';

export const g9MathTrigonometry: Unit = {
  id: 'g9-math-trigonometry',
  grade: 9,
  subject: 'math',
  title: 'Trigonometry in a Right Triangle',
  summary: 'Sine, cosine and tangent of an acute angle, finding a side, finding an angle, trigonometric relations, and real-life problems.',
  lessons: [
    {
      id: 'ratios',
      title: 'Sine, Cosine and Tangent',
      rules: [
        {
          title: 'Naming the sides',
          points: [
            'In a right triangle, choose one *acute angle*. Then:',
            'the *hypotenuse* is opposite the right angle (the longest side);',
            'the *opposite side* is the side facing the chosen angle;',
            'the *adjacent side* is the side next to the angle that is not the hypotenuse.',
          ],
          figure: 'g9-math-trig-triangle',
        },
        {
          title: 'The three ratios',
          points: [
            '*sin A = opposite / hypotenuse*',
            '*cos A = adjacent / hypotenuse*',
            '*tan A = opposite / adjacent*',
            'Memory aid: *SOH CAH TOA*.',
          ],
          examples: ['ABC right at B with AB = 4, BC = 3, AC = 5: sin A = *3/5*, cos A = *4/5*, tan A = *3/4*.'],
          tip: 'The opposite and adjacent sides change when you change the angle. The hypotenuse never changes.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the sides of the right triangle ABC with respect to angle A.', figure: 'g9-math-trig-triangle', labels: ['Hypotenuse', 'Opposite side', 'Adjacent side'], extra: ['Median'] },
        { type: 'mcq', prompt: 'In the figure (ABC right at B), sin A = …', figure: 'g9-math-trig-triangle', options: ['BC/AC', 'AB/AC', 'BC/AB', 'AC/BC'], answer: 0 },
        { type: 'mcq', prompt: 'In the figure (ABC right at B), tan A = …', figure: 'g9-math-trig-triangle', options: ['AB/BC', 'BC/AB', 'BC/AC', 'AB/AC'], answer: 1 },
        { type: 'num', prompt: 'ABC is right-angled at B with AB = 4, BC = 3 and AC = 5. Calculate cos A.', answer: 4 / 5, explain: 'cos A = adjacent / hypotenuse = AB/AC = 4/5 = 0.8.' },
        { type: 'num', prompt: 'ABC is right-angled at B with AB = 4, BC = 3 and AC = 5. Calculate tan C.', answer: 4 / 3, explain: 'For angle C, the opposite side is AB = 4 and the adjacent side is BC = 3, so tan C = 4/3.' },
        { type: 'match', prompt: 'Match each ratio with its definition.', pairs: [['sin', 'opposite / hypotenuse'], ['cos', 'adjacent / hypotenuse'], ['tan', 'opposite / adjacent']] },
      ],
    },
    {
      id: 'finding-sides',
      title: 'Finding a Side',
      rules: [
        {
          title: 'Choosing the ratio',
          points: [
            'Mark the known side and the side you want. Which ratio links them?',
            'Opposite & hypotenuse → *sin*; adjacent & hypotenuse → *cos*; opposite & adjacent → *tan*.',
          ],
        },
        {
          title: 'Solving',
          points: ['Write the ratio as an equation, then multiply or divide.', 'Set the calculator to *degrees* (D or DEG).'],
          examples: [
            'Hypotenuse 10, angle 30°, opposite side x: sin 30° = x/10 → x = 10 × sin 30° = *5*.',
            'Opposite side 6, angle 25°, hypotenuse h: sin 25° = 6/h → h = 6 ÷ sin 25° ≈ *14.2*.',
          ],
          tip: 'When the unknown is in the denominator, you divide; when it is in the numerator, you multiply.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'ABC is right-angled at B, AC = 10 cm and angle A = 30°. Find BC.', answer: 5, unit: 'cm', explain: 'BC is opposite A: BC = 10 × sin 30° = 10 × 0.5 = 5 cm.' },
        { type: 'num', prompt: 'A right triangle has hypotenuse 8 cm and an acute angle of 40°. Find the side adjacent to this angle, rounded to 0.1 cm.', answer: 6.1, unit: 'cm', explain: 'adjacent = 8 × cos 40° ≈ 6.13 ≈ 6.1 cm.' },
        { type: 'num', prompt: 'In a right triangle, the side adjacent to a 35° angle is 5 cm. Find the opposite side, rounded to 0.1 cm.', answer: 3.5, unit: 'cm', explain: 'opposite = 5 × tan 35° ≈ 3.50 cm.' },
        { type: 'num', prompt: 'In a right triangle, the side opposite a 25° angle is 6 cm. Find the hypotenuse, rounded to 0.1 cm.', answer: 14.2, unit: 'cm', explain: 'sin 25° = 6/h, so h = 6 ÷ sin 25° ≈ 14.20 cm.' },
        { type: 'mcq', prompt: 'You know the adjacent side and the angle, and you want the hypotenuse. Which ratio do you use?', options: ['sin', 'cos', 'tan'], answer: 1 },
        { type: 'order', prompt: 'Put the steps for finding a side in order.', items: ['Name the sides with respect to the angle', 'Choose sin, cos or tan', 'Write the equation with the unknown', 'Solve and round as asked'] },
      ],
    },
    {
      id: 'finding-angles',
      title: 'Finding an Angle',
      rules: [
        {
          title: 'Inverse keys',
          points: [
            'If you know a ratio, the calculator gives the angle with *sin⁻¹*, *cos⁻¹* or *tan⁻¹* (often SHIFT + sin, cos or tan).',
          ],
          examples: ['tan A = 1 → A = tan⁻¹(1) = *45°*.', 'Opposite 4, hypotenuse 9: sin A = 4/9 → A = sin⁻¹(4/9) ≈ *26°*.'],
        },
        {
          title: 'Useful facts',
          points: [
            'For an acute angle, *0 < sin A < 1* and *0 < cos A < 1*; tan A can be any positive number.',
            'The two acute angles of a right triangle add up to *90°*.',
          ],
          tip: 'Use the exact fraction (like 4/9) in the calculator, not a rounded decimal, to avoid errors.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'In a right triangle, tan A = 1. Find angle A.', answer: 45, unit: '°' },
        { type: 'num', prompt: 'In a right triangle, cos A = 0.5. Find angle A.', answer: 60, unit: '°' },
        { type: 'num', prompt: 'In a right triangle, the side opposite angle A is 4 cm and the hypotenuse is 9 cm. Find angle A to the nearest degree.', answer: 26, unit: '°', explain: 'sin A = 4/9, A = sin⁻¹(4/9) ≈ 26.4° ≈ 26°.' },
        { type: 'num', prompt: 'In a right triangle, the side adjacent to angle A is 7 cm and the hypotenuse is 10 cm. Find angle A to the nearest degree.', answer: 46, unit: '°', explain: 'cos A = 0.7, A = cos⁻¹(0.7) ≈ 45.6° ≈ 46°.' },
        { type: 'num', prompt: 'In a right triangle, the side opposite angle A is 5 cm and the adjacent side is 8 cm. Find angle A to the nearest degree.', answer: 32, unit: '°', explain: 'tan A = 5/8, A = tan⁻¹(0.625) ≈ 32.0°.' },
        { type: 'num', prompt: 'ABC is right-angled at B and angle A = 32°. Find angle C.', answer: 58, unit: '°', explain: '90 − 32 = 58°.' },
        { type: 'tf', prompt: 'The sine of an acute angle can be greater than 1.', answer: false, explain: 'The opposite side is shorter than the hypotenuse, so sin A < 1.' },
      ],
    },
    {
      id: 'relations',
      title: 'Trigonometric Relations and Special Values',
      rules: [
        {
          title: 'Two relations',
          points: ['For any acute angle x: *sin²x + cos²x = 1* and *tan x = sin x / cos x*.'],
          examples: ['sin x = 0.6 → cos²x = 1 − 0.36 = 0.64, so cos x = *0.8*, and tan x = 0.6/0.8 = *0.75*.'],
        },
        {
          title: 'Complementary angles',
          points: ['If x + y = 90°, then *sin x = cos y* and *cos x = sin y*.'],
          examples: ['sin 30° = cos 60° = 1/2.'],
        },
        {
          title: 'Special values',
          points: ['sin 30° = cos 60° = *1/2*; sin 60° = cos 30° = *√3/2*; sin 45° = cos 45° = *√2/2*; tan 45° = *1*.'],
          tip: 'sin²x means (sin x)², not sin(x²).',
        },
      ],
      questions: [
        { type: 'num', prompt: 'x is an acute angle with sin x = 0.8. Find cos x.', answer: 0.6, explain: 'cos²x = 1 − 0.64 = 0.36, so cos x = 0.6.' },
        { type: 'num', prompt: 'x is an acute angle with cos x = 5/13. Find sin x.', answer: 12 / 13, explain: 'sin²x = 1 − 25/169 = 144/169, so sin x = 12/13.' },
        { type: 'num', prompt: 'x is an acute angle with sin x = 12/13 and cos x = 5/13. Find tan x.', answer: 12 / 5, explain: 'tan x = sin x / cos x = (12/13) ÷ (5/13) = 12/5 = 2.4.' },
        { type: 'num', prompt: 'Without a calculator: sin²25° + cos²25° = ?', answer: 1 },
        { type: 'tf', prompt: 'sin 40° = cos 50°.', answer: true, explain: '40° + 50° = 90°, so the angles are complementary.' },
        { type: 'match', prompt: 'Match each value.', pairs: [['sin 30°', '1/2'], ['cos 30°', '√3/2'], ['sin 45°', '√2/2'], ['tan 45°', '1']] },
      ],
    },
    {
      id: 'problems',
      title: 'Problems with Trigonometry',
      rules: [
        {
          title: 'Angle of elevation',
          points: [
            'The *angle of elevation* is the angle between the horizontal and the line of sight when you look *up* at an object.',
            'Heights are usually perpendicular to the ground, which gives a *right triangle*.',
          ],
          examples: ['Standing 50 m from a tower, the angle of elevation of its top is 32°: height = 50 × tan 32° ≈ *31.2 m*.'],
        },
        {
          title: 'Method',
          points: ['Draw a sketch, mark the right angle, the known angle and the known side.', 'Name the sides, choose the ratio, solve, then answer with the unit.'],
          tip: 'A ladder against a wall is the hypotenuse; the wall height is opposite the angle with the ground.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A 6 m ladder leans against a wall and makes an angle of 70° with the ground. How high up the wall does it reach? Round to 0.1 m.', answer: 5.6, unit: 'm', explain: 'height = 6 × sin 70° ≈ 5.64 ≈ 5.6 m.' },
        { type: 'num', prompt: 'Rami stands 50 m from the foot of a tower in Beirut. The angle of elevation of the top is 32°. Find the height of the tower (ignore Rami\'s height), rounded to 0.1 m.', answer: 31.2, unit: 'm', explain: 'height = 50 × tan 32° ≈ 31.24 m.' },
        { type: 'num', prompt: 'A ramp is 12 m long and rises 1.5 m. Find the angle it makes with the ground, to the nearest degree.', answer: 7, unit: '°', explain: 'sin A = 1.5/12, A = sin⁻¹(0.125) ≈ 7.2° ≈ 7°.' },
        { type: 'num', prompt: 'Lina flies a kite on the beach in Byblos. The string is 40 m long and makes an angle of 55° with the ground. Find the height of the kite above her hand, rounded to 0.1 m.', answer: 32.8, unit: 'm', explain: 'height = 40 × sin 55° ≈ 32.77 m.' },
        { type: 'num', prompt: 'A tree casts a shadow 15 m long when the angle of elevation of the sun is 40°. Find the height of the tree, rounded to 0.1 m.', answer: 12.6, unit: 'm', explain: 'height = 15 × tan 40° ≈ 12.59 m.' },
        { type: 'mcq', prompt: 'For the ladder problem, the length of the ladder is…', options: ['the hypotenuse', 'the side opposite the angle with the ground', 'the side adjacent to the angle with the ground'], answer: 0 },
      ],
    },
  ],
};
