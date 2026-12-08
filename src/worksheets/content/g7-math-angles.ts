import type { Unit } from '../types';

export const g7MathAngles: Unit = {
  id: 'g7-math-angles',
  grade: 7,
  subject: 'math',
  title: 'Angles and Parallel Lines',
  summary: 'Measuring and classifying angles, angle pairs, parallel lines cut by a transversal, and angles in triangles.',
  lessons: [
    {
      id: 'measuring-classifying-angles',
      title: 'Measuring and Classifying Angles',
      rules: [
        {
          title: 'Measuring',
          points: [
            'Angles are measured in *degrees* (°) with a *protractor*.',
            'Put the centre of the protractor on the *vertex* and the 0° line along one arm, then read the scale where the other arm crosses it.',
            'A full turn is *360°*; a half turn is *180°*.',
          ],
          examples: ['On a clock, the hands turn 360° in 12 hours, so each hour is 360 ÷ 12 = 30°.', 'At 3 o’clock the hands make 3 × 30 = 90°.'],
        },
        {
          title: 'Types of angles',
          points: [
            '*Acute*: less than 90°.',
            '*Right*: exactly 90°.',
            '*Obtuse*: between 90° and 180°.',
            '*Straight*: exactly 180°. *Reflex*: between 180° and 360°.',
          ],
          examples: ['35° acute, 90° right, 120° obtuse, 180° straight, 250° reflex'],
          tip: 'Read the correct scale (inner or outer): an acute angle can never measure more than 90°.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Classify each angle.', groups: ['Acute', 'Right', 'Obtuse'], items: [['35°', 0], ['90°', 1], ['120°', 2], ['89°', 0], ['145°', 2], ['12°', 0]] },
        { type: 'mcq', prompt: 'An angle of 180° is…', options: ['right', 'obtuse', 'straight', 'reflex'], answer: 2 },
        { type: 'tf', prompt: 'An obtuse angle is greater than 90° and less than 180°.', answer: true },
        { type: 'fill', prompt: 'An angle greater than 180° and less than 360° is called a ___ angle.', answers: ['reflex'] },
        { type: 'num', prompt: 'What angle do the hands of a clock make at 3 o’clock?', answer: 90, unit: '°' },
        { type: 'num', prompt: 'What angle (less than 180°) do the hands of a clock make at 4 o’clock?', answer: 120, unit: '°', explain: '4 hours × 30° = 120°.' },
        { type: 'mcq', prompt: 'When you measure an angle, the centre of the protractor goes on…', options: ['the vertex', 'any point of one arm', 'the end of an arm'], answer: 0 },
      ],
    },
    {
      id: 'angle-pairs',
      title: 'Complementary, Supplementary and Opposite Angles',
      rules: [
        {
          title: 'Pairs of angles',
          points: [
            '*Complementary* angles add up to *90°*.',
            '*Supplementary* angles add up to *180°*.',
            '*Adjacent* angles share a vertex and an arm, and do not overlap.',
          ],
          examples: ['35° and 55° are complementary.', '128° and 52° are supplementary.'],
        },
        {
          title: 'Two crossing lines',
          points: [
            '*Vertically opposite* angles (opposite each other where two lines cross) are *equal*.',
            'Adjacent angles on a straight line add up to *180°*.',
            'Angles all the way around a point add up to *360°*.',
          ],
          examples: ['Two lines cross and one angle is 70°: the opposite angle is 70°, and the two others are 180° − 70° = 110°.'],
          tip: 'Two obtuse angles add up to more than 180°, so they can never be supplementary.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'What is the complement of 35°?', answer: 55, unit: '°' },
        { type: 'num', prompt: 'What is the supplement of 128°?', answer: 52, unit: '°' },
        { type: 'num', prompt: 'Two lines cross. One of the angles is 70°. What is the vertically opposite angle?', answer: 70, unit: '°' },
        { type: 'num', prompt: 'Two lines cross. One of the angles is 70°. What is the angle next to it on the same straight line?', answer: 110, unit: '°', explain: 'Angles on a straight line: 180 − 70 = 110.' },
        { type: 'num', prompt: 'Three angles around a point measure 100°, 150° and x. Find x.', answer: 110, unit: '°', explain: '360 − 100 − 150 = 110.' },
        { type: 'tf', prompt: 'Two supplementary angles can both be obtuse.', answer: false, explain: 'Two obtuse angles add up to more than 180°.' },
        { type: 'match', prompt: 'Match each description with its name.', pairs: [['Add up to 90°', 'Complementary'], ['Add up to 180°', 'Supplementary'], ['Equal angles opposite each other where two lines cross', 'Vertically opposite'], ['Share a vertex and an arm', 'Adjacent']] },
      ],
    },
    {
      id: 'parallel-lines-transversal',
      title: 'Parallel Lines and a Transversal',
      rules: [
        {
          title: 'The figure used in this lesson',
          figure: 'g7-math-parallel-transversal',
          points: [
            'Two *parallel* lines (d) (top) and (d′) (bottom) are cut by a third line (t), the *transversal*.',
            'At the top crossing the angles are numbered *1* (top-left), *2* (top-right), *3* (bottom-right), *4* (bottom-left).',
            'At the bottom crossing the angles are numbered *5, 6, 7, 8* in the *same positions*.',
            'The *interior* angles are between the two parallel lines: 3, 4, 5 and 6.',
          ],
        },
        {
          title: 'Equal angles',
          points: [
            '*Corresponding* angles are in the same position at each crossing: 1 & 5, 2 & 6, 3 & 7, 4 & 8. With parallel lines they are *equal*.',
            '*Alternate interior* angles are between the lines, on opposite sides of (t): 3 & 5, 4 & 6. With parallel lines they are *equal*.',
          ],
          examples: ['If angle 1 = 65°, then angle 5 = 65° (corresponding) and angle 2 = 180° − 65° = 115° (straight line).'],
          tip: 'If the corresponding (or alternate interior) angles are *not* equal, the lines are *not* parallel.',
        },
      ],
      questions: [
        { type: 'tf', prompt: 'When two parallel lines are cut by a transversal, corresponding angles are equal.', answer: true },
        { type: 'num', prompt: 'In the lesson’s figure, angle 1 = 65°. What is angle 5?', figure: 'g7-math-parallel-transversal', answer: 65, unit: '°', explain: 'Angles 1 and 5 are corresponding.' },
        { type: 'num', prompt: 'In the figure above, angle 1 = 65°. What is angle 2?', answer: 115, unit: '°', explain: 'Angles 1 and 2 are on a straight line: 180 − 65 = 115.' },
        { type: 'num', prompt: 'In the figure above, angle 4 = 115°. What is angle 6?', answer: 115, unit: '°', explain: 'Angles 4 and 6 are alternate interior angles.' },
        { type: 'mcq', prompt: 'In the figure above, angles 3 and 5 are…', options: ['corresponding', 'alternate interior', 'vertically opposite', 'complementary'], answer: 1 },
        { type: 'sort', prompt: 'Name each pair of angles from the lesson’s figure.', figure: 'g7-math-parallel-transversal', groups: ['Corresponding', 'Alternate interior', 'Vertically opposite'], items: [['1 and 5', 0], ['2 and 6', 0], ['3 and 5', 1], ['4 and 6', 1], ['1 and 3', 2], ['2 and 4', 2]] },
        { type: 'tf', prompt: 'Two lines are cut by a transversal and the alternate interior angles measure 70° and 75°. The lines are parallel.', answer: false, explain: 'For parallel lines, alternate interior angles must be equal.' },
      ],
    },
    {
      id: 'triangle-angle-sum',
      title: 'Angle Sum in a Triangle',
      rules: [
        {
          title: 'The rule',
          points: ['The three angles of any triangle add up to *180°*.', 'To find a missing angle: *180° − the two known angles*.'],
          examples: ['50° and 60° → third angle = 180 − 50 − 60 = 70°', 'Right triangle with a 35° angle → 180 − 90 − 35 = 55°'],
        },
        {
          title: 'Types by angles',
          points: ['*Acute* triangle: three acute angles.', '*Right* triangle: one right angle (the two others are complementary).', '*Obtuse* triangle: one obtuse angle.'],
          tip: 'A triangle can have only *one* right or obtuse angle; two would already make 180° or more.',
        },
        {
          title: 'Exterior angle',
          points: ['An *exterior* angle (made by extending one side) equals the *sum of the two interior angles not next to it*.'],
          examples: ['A = 40°, B = 75° → exterior angle at C = 40 + 75 = 115°'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'A triangle has angles 50°, 60° and x. Find x.', answer: 70, unit: '°' },
        { type: 'num', prompt: 'A right triangle has one angle of 35°. What is the third angle?', answer: 55, unit: '°' },
        { type: 'mcq', prompt: 'A triangle with angles 40°, 50° and 90° is…', options: ['acute', 'right', 'obtuse', 'equilateral'], answer: 1 },
        { type: 'tf', prompt: 'A triangle can have two right angles.', answer: false, explain: '90° + 90° = 180° already, leaving 0° for the third angle.' },
        { type: 'num', prompt: 'In triangle ABC, A = 40° and B = 75°. What is the exterior angle at C?', answer: 115, unit: '°', explain: 'Exterior angle = 40 + 75 = 115° (and indeed 180 − 65 = 115).' },
        { type: 'num', prompt: 'The angles of a triangle are 2x, 3x and 4x. Find x.', answer: 20, unit: '°', explain: '2x + 3x + 4x = 9x = 180, so x = 20.' },
        { type: 'sort', prompt: 'Could these be the angles of a triangle?', groups: ['Possible', 'Impossible'], items: [['60°, 60°, 60°', 0], ['90°, 45°, 45°', 0], ['100°, 50°, 40°', 1], ['30°, 30°, 120°', 0], ['80°, 80°, 30°', 1]] },
      ],
    },
    {
      id: 'isosceles-equilateral',
      title: 'Isosceles and Equilateral Triangles',
      rules: [
        {
          title: 'Isosceles triangle',
          points: [
            'An *isosceles* triangle has *two equal sides*.',
            'The two *base angles* (opposite the equal sides) are *equal*. The third angle is the *apex* angle.',
          ],
          examples: ['Apex 40° → each base angle = (180 − 40) ÷ 2 = 70°', 'Base angles 52° → apex = 180 − 2 × 52 = 76°'],
          tip: 'If one angle is obtuse, it must be the apex: two obtuse base angles are impossible.',
        },
        {
          title: 'Equilateral triangle',
          points: ['An *equilateral* triangle has *three equal sides* and *three equal angles* of *60°* each.'],
        },
        { title: 'Other names', points: ['*Scalene*: no equal sides.', '*Right-angled*: one 90° angle. A right-angled triangle can also be isosceles (45°, 45°, 90°).'] },
      ],
      questions: [
        { type: 'num', prompt: 'An isosceles triangle has an apex angle of 40°. What is each base angle?', answer: 70, unit: '°' },
        { type: 'num', prompt: 'The base angles of an isosceles triangle are 52° each. What is the apex angle?', answer: 76, unit: '°' },
        { type: 'num', prompt: 'What is the size of each angle of an equilateral triangle?', answer: 60, unit: '°' },
        { type: 'num', prompt: 'An isosceles triangle has one angle of 100°. What is the size of each of the other two angles?', answer: 40, unit: '°', explain: '100° must be the apex. (180 − 100) ÷ 2 = 40.' },
        { type: 'mcq', prompt: 'Which could be the angles of an isosceles triangle?', options: ['50°, 50°, 80°', '40°, 60°, 80°', '30°, 70°, 80°', '45°, 55°, 80°'], answer: 0, explain: 'An isosceles triangle needs two equal angles.' },
        { type: 'tf', prompt: 'An isosceles triangle can be right-angled.', answer: true, explain: 'Example: 45°, 45°, 90°.' },
        { type: 'match', prompt: 'Match each description with the type of triangle.', pairs: [['Three equal sides', 'Equilateral'], ['Exactly two equal sides', 'Isosceles'], ['No equal sides', 'Scalene'], ['One 90° angle', 'Right-angled']] },
      ],
    },
  ],
};
