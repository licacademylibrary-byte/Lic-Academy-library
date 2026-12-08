import type { Unit } from '../types';

export const g6MathGeometry: Unit = {
  id: 'g6-math-geometry',
  grade: 6,
  subject: 'math',
  title: 'Lines and Shapes',
  summary: 'Points, lines, rays and segments, parallel and perpendicular lines, angles and the protractor, triangles and quadrilaterals, and the parts of a circle.',
  lessons: [
    {
      id: 'points-lines',
      title: 'Points, Lines, Rays and Segments',
      rules: [
        {
          title: 'Three kinds of “lines”',
          points: [
            'A *point* is named with a capital letter: A, B, C…',
            'A *line* (AB) goes on forever in *both* directions.',
            'A *ray* [AB) starts at A, passes through B and goes on forever in *one* direction.',
            'A *segment* [AB] is the part of a line *between* A and B. It has a length, written AB.',
          ],
          examples: ['[AB] = 5 cm means the segment from A to B is 5 cm long.'],
          figure: 'g6-math-line-ray-segment',
        },
        {
          title: 'Useful facts',
          points: [
            'Through two different points there passes *exactly one* line.',
            'Points on the same line are *collinear*.',
            'The *midpoint* of [AB] is the point of [AB] at the same distance from A and from B.',
          ],
          examples: ['AB = 8 cm and M is the midpoint of [AB] → AM = MB = *4 cm*'],
          tip: 'Watch the brackets: [AB] is a segment, [AB) is a ray, (AB) is a line.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name each figure.', figure: 'g6-math-line-ray-segment', labels: ['Line', 'Ray', 'Segment'], extra: ['Angle'] },
        { type: 'mcq', prompt: 'Which one has a length that we can measure?', options: ['the line (AB)', 'the ray [AB)', 'the segment [AB]'], answer: 2, explain: 'Lines and rays go on forever; only a segment has two ends.' },
        { type: 'num', prompt: 'M is the midpoint of [AB] and AB = 14 cm. Find AM.', answer: 7, unit: 'cm' },
        { type: 'tf', prompt: 'Through two different points A and B, we can draw only one line.', answer: true },
        { type: 'fill', prompt: 'Points that lie on the same line are called ___ points.', answers: ['collinear'] },
        { type: 'match', prompt: 'Match each notation with what it names.', pairs: [['(EF)', 'the line through E and F'], ['[EF)', 'the ray from E through F'], ['[EF]', 'the segment from E to F'], ['EF', 'the length of the segment']] },
      ],
    },
    {
      id: 'parallel-perpendicular',
      title: 'Parallel and Perpendicular Lines',
      rules: [
        {
          title: 'Perpendicular lines',
          points: ['Two lines are *perpendicular* when they meet at a *right angle* (90°).', 'We write (d) ⊥ (d′). We draw and check them with a *set square*.'],
          examples: ['The two edges at a corner of your book are perpendicular.'],
        },
        {
          title: 'Parallel lines',
          points: ['Two lines are *parallel* when they *never meet*, however far we extend them.', 'We write (d) // (d′). The distance between them is always the same.'],
          examples: ['The two rails of a railway track are parallel.'],
        },
        {
          title: 'Two properties',
          points: [
            'Two lines perpendicular to the *same* line are *parallel* to each other.',
            'If two lines are parallel, a line perpendicular to one is *perpendicular to the other*.',
          ],
          examples: ['(a) ⊥ (d) and (b) ⊥ (d) → (a) // (b)'],
          tip: 'Two lines that are not parallel always meet somewhere, even if not on your drawing.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Two lines meet at a right angle. They are…', options: ['parallel', 'perpendicular', 'collinear'], answer: 1 },
        { type: 'fill', prompt: 'The symbol // means “is ___ to”.', answers: ['parallel'] },
        { type: 'mcq', prompt: '(a) ⊥ (d) and (b) ⊥ (d). What can we say about (a) and (b)?', options: ['(a) ⊥ (b)', '(a) // (b)', 'They meet at a right angle', 'Nothing'], answer: 1 },
        { type: 'tf', prompt: '(d) // (d′) and (t) ⊥ (d). Then (t) ⊥ (d′).', answer: true, explain: 'A line perpendicular to one of two parallel lines is perpendicular to the other.' },
        { type: 'sort', prompt: 'Parallel or perpendicular?', groups: ['Parallel', 'Perpendicular'], items: [['the two rails of a railway', 0], ['the edges at a corner of a page', 1], ['opposite sides of a rectangle', 0], ['the lines of a notebook page', 0], ['a wall and the floor', 1]] },
        { type: 'mcq', prompt: 'Which tool do we use to draw a perpendicular line?', options: ['a set square', 'a compass', 'a protractor only'], answer: 0 },
      ],
    },
    {
      id: 'angles',
      title: 'Angles and the Protractor',
      rules: [
        {
          title: 'What is an angle?',
          points: ['An *angle* is made by two rays from the same point.', 'The common point is the *vertex*; the rays are the *arms* (sides).', 'The angle ∠AOB has its vertex at *O*: the vertex letter is always in the *middle*.'],
          examples: ['In ∠RST the vertex is S.'],
        },
        {
          title: 'Kinds of angles',
          points: ['*Acute*: less than 90°.', '*Right*: exactly 90° (marked with a small square).', '*Obtuse*: between 90° and 180°.', '*Straight*: exactly 180° (the arms form a line).'],
        },
        {
          title: 'Using a protractor',
          points: ['Put the *centre* of the protractor on the vertex and the *0° line* on one arm.', 'Read on the scale that *starts at 0* on that arm, where the other arm crosses it.'],
          examples: ['The other arm crosses 50 on one scale and 130 on the other. The angle is clearly acute → *50°*.'],
          tip: 'Look at the angle first: if it is obtuse, the reading must be more than 90°.',
        },
      ],
      questions: [
        { type: 'fill', prompt: 'In the angle ∠KLM, the vertex is the point ___.', answers: ['L'] },
        { type: 'sort', prompt: 'Classify each angle.', groups: ['Acute', 'Right', 'Obtuse'], items: [['40°', 0], ['90°', 1], ['100°', 2], ['75°', 0], ['170°', 2], ['5°', 0]] },
        { type: 'mcq', prompt: 'An obtuse angle is measured with a protractor. The other arm crosses 65 on one scale and 115 on the other. The angle measures…', options: ['65°', '115°', '180°', '50°'], answer: 1, explain: 'An obtuse angle is more than 90°, so 115° is the right reading.' },
        { type: 'tf', prompt: 'A straight angle measures 180°.', answer: true },
        { type: 'mcq', prompt: 'The corner of a square is…', options: ['an acute angle', 'a right angle', 'an obtuse angle', 'a straight angle'], answer: 1 },
        { type: 'order', prompt: 'Put the steps for measuring an angle in order.', items: ['Put the centre of the protractor on the vertex', 'Put the 0° line along one arm', 'Read the scale where the other arm crosses it'] },
      ],
    },
    {
      id: 'triangles-quadrilaterals',
      title: 'Triangles and Quadrilaterals',
      rules: [
        {
          title: 'Triangles',
          points: [
            'A *triangle* has 3 sides and 3 vertices.',
            '*Equilateral*: 3 equal sides. *Isosceles*: 2 equal sides. *Scalene*: no equal sides.',
            '*Right triangle*: it has a right angle.',
          ],
          examples: ['Sides 5 cm, 5 cm, 3 cm → isosceles', 'Sides 4 cm, 6 cm, 7 cm → scalene'],
        },
        {
          title: 'Quadrilaterals',
          points: [
            'A *quadrilateral* has 4 sides.',
            '*Rectangle*: 4 right angles. *Square*: 4 right angles *and* 4 equal sides.',
            '*Rhombus*: 4 equal sides. *Parallelogram*: opposite sides parallel.',
            '*Trapezium*: at least two sides parallel.',
          ],
          tip: 'A square is a special rectangle AND a special rhombus.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A triangle has sides 6 cm, 6 cm and 6 cm. It is…', options: ['scalene', 'isosceles only', 'equilateral', 'a right triangle'], answer: 2 },
        { type: 'mcq', prompt: 'A triangle has sides 3 cm, 7 cm and 8 cm. It is…', options: ['scalene', 'isosceles', 'equilateral'], answer: 0 },
        { type: 'match', prompt: 'Match each quadrilateral with its description.', pairs: [['Square', '4 equal sides and 4 right angles'], ['Rectangle', '4 right angles, sides not all equal'], ['Rhombus', '4 equal sides, no right angle'], ['Trapezium', 'only two sides parallel']] },
        { type: 'tf', prompt: 'Every square is a rectangle.', answer: true, explain: 'A square has 4 right angles, so it is a rectangle with equal sides.' },
        { type: 'tf', prompt: 'Every rectangle is a square.', answer: false, explain: 'A rectangle 6 cm by 2 cm has 4 right angles but its sides are not all equal.' },
        { type: 'sort', prompt: 'Triangle or quadrilateral?', groups: ['Triangle', 'Quadrilateral'], items: [['equilateral', 0], ['rhombus', 1], ['scalene', 0], ['parallelogram', 1], ['isosceles', 0], ['trapezium', 1]] },
      ],
    },
    {
      id: 'circle',
      title: 'The Circle',
      rules: [
        {
          title: 'Parts of a circle',
          points: [
            'All points of a circle are at the same distance from its *centre*.',
            'A *radius* is a segment from the centre to the circle.',
            'A *diameter* is a segment through the centre joining two points of the circle.',
            'A *chord* joins any two points of the circle. Part of the circle between two points is an *arc*.',
          ],
          figure: 'g6-math-circle-parts',
        },
        {
          title: 'Radius and diameter',
          points: ['*diameter = 2 × radius* and *radius = diameter ÷ 2*.', 'The diameter is the *longest chord*.', 'We draw a circle with a *compass*, opened to the length of the radius.'],
          examples: ['Radius 4 cm → diameter *8 cm*', 'Diameter 10 cm → radius *5 cm*'],
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the parts of the circle.', figure: 'g6-math-circle-parts', labels: ['Centre', 'Radius', 'Diameter', 'Chord'], extra: ['Arc'] },
        { type: 'num', prompt: 'A circle has a radius of 6 cm. Find its diameter.', answer: 12, unit: 'cm' },
        { type: 'num', prompt: 'A round table has a diameter of 90 cm. Find its radius.', answer: 45, unit: 'cm' },
        { type: 'tf', prompt: 'A diameter is also a chord.', answer: true, explain: 'It joins two points of the circle; it is the chord that passes through the centre.' },
        { type: 'mcq', prompt: 'To draw a circle of radius 3 cm, open the compass to…', options: ['3 cm', '6 cm', '1.5 cm', '9 cm'], answer: 0 },
        { type: 'fill', prompt: 'The longest chord of a circle is the ___.', answers: ['diameter'] },
      ],
    },
  ],
};
