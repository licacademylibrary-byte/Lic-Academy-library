import type { Unit } from '../types';

export const g9MathCircles: Unit = {
  id: 'g9-math-circles',
  grade: 9,
  subject: 'math',
  title: 'Angles in a Circle and Regular Polygons',
  summary: 'Central and inscribed angles, inscribed angles on the same arc and in a semicircle, the tangent to a circle, and regular polygons and their construction.',
  lessons: [
    {
      id: 'central-inscribed',
      title: 'Central and Inscribed Angles',
      rules: [
        {
          title: 'Vocabulary',
          points: [
            'A *central angle* has its vertex at the *centre* O of the circle.',
            'An *inscribed angle* has its vertex *on the circle* and its sides cut the circle again.',
            'The arc between the sides of an angle is its *intercepted arc*.',
          ],
          figure: 'g9-math-circle-angles',
        },
        {
          title: 'The inscribed angle theorem',
          points: ['An inscribed angle measures *half* the central angle that intercepts the *same arc*.'],
          examples: ['∠AOB = 100° (central) → ∠AMB = *50°* (inscribed, same arc AB).', '∠AMB = 35° → ∠AOB = *70°*.'],
          tip: 'Make sure both angles intercept the same arc before halving or doubling.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of the figure.', figure: 'g9-math-circle-angles', labels: ['Central angle', 'Inscribed angle', 'Intercepted arc'], extra: ['Tangent'] },
        { type: 'num', prompt: 'In the figure, ∠AOB = 100°. Find the inscribed angle ∠AMB.', figure: 'g9-math-circle-angles', answer: 50, unit: '°' },
        { type: 'num', prompt: 'A central angle measures 80°. Find an inscribed angle that intercepts the same arc.', answer: 40, unit: '°' },
        { type: 'num', prompt: 'An inscribed angle measures 35°. Find the central angle that intercepts the same arc.', answer: 70, unit: '°', explain: 'The central angle is double the inscribed angle: 2 × 35 = 70°.' },
        { type: 'tf', prompt: 'In the figure, the central angle ∠AOB is twice the inscribed angle ∠AMB.', figure: 'g9-math-circle-angles', answer: true },
        { type: 'mcq', prompt: 'The vertex of an inscribed angle is…', options: ['at the centre of the circle', 'on the circle', 'outside the circle', 'inside the circle, not at the centre'], answer: 1 },
      ],
    },
    {
      id: 'same-arc',
      title: 'Angles on the Same Arc and the Semicircle',
      rules: [
        {
          title: 'Same arc, same angle',
          points: ['Two inscribed angles that intercept the *same arc* are *equal*.'],
          examples: ['M and P are on the circle, on the same side of [AB]. If ∠AMB = 42°, then ∠APB = *42°*.'],
        },
        {
          title: 'Angle in a semicircle',
          points: [
            'If [AB] is a *diameter* and C is on the circle, then *∠ACB = 90°*: triangle ABC is right-angled at C.',
            'Reason: the central angle ∠AOB is a straight angle (180°), and 180 ÷ 2 = 90.',
          ],
          examples: ['[AB] diameter, ∠BAC = 35° → ∠ACB = 90°, so ∠ABC = 180 − 90 − 35 = *55°*.'],
          tip: 'The converse is true too: if ∠ACB = 90°, then C is on the circle of diameter [AB].',
        },
      ],
      questions: [
        { type: 'num', prompt: 'M and P are on a circle, on the same side of the chord [AB]. ∠AMB = 42°. Find ∠APB.', answer: 42, unit: '°' },
        { type: 'num', prompt: '[AB] is a diameter of a circle and C is a point of the circle. Find ∠ACB.', answer: 90, unit: '°' },
        { type: 'num', prompt: '[AB] is a diameter, C is on the circle and ∠BAC = 35°. Find ∠ABC.', answer: 55, unit: '°', explain: '∠ACB = 90°, so ∠ABC = 180 − 90 − 35 = 55°.' },
        { type: 'num', prompt: 'A, B and D are on a circle of centre O. The inscribed angle ∠ADB intercepts the same arc AB as the central angle ∠AOB = 130°. Find ∠ADB.', answer: 65, unit: '°', explain: '∠ADB is inscribed and intercepts the same arc as ∠AOB: 130 ÷ 2 = 65°.' },
        { type: 'tf', prompt: 'All the inscribed angles that intercept the same arc are equal.', answer: true },
        { type: 'mcq', prompt: 'Triangle RST is right-angled at T. Then T lies on…', options: ['the circle of diameter [RS]', 'the circle of diameter [RT]', 'the perpendicular bisector of [ST]', 'the circle of centre R'], answer: 0 },
      ],
    },
    {
      id: 'tangent',
      title: 'The Tangent to a Circle',
      rules: [
        {
          title: 'Position of a line and a circle',
          points: [
            'Let d be the distance from the centre O to a line, and r the radius.',
            '*d < r*: the line is a *secant* (2 common points). *d = r*: the line is *tangent* (1 point). *d > r*: no common point.',
          ],
        },
        {
          title: 'Property of the tangent',
          points: [
            'The tangent at a point A of the circle is *perpendicular to the radius [OA]*.',
            'From a point P outside the circle, we can draw *two tangents*, and the two tangent lengths are equal: *PA = PB*.',
          ],
          examples: ['Radius OA = 5 cm, OP = 13 cm, (PA) tangent at A: triangle OAP is right at A, so PA² = 13² − 5² = 144, *PA = 12 cm*.'],
          tip: 'A tangent and a radius always make a right angle: look for the Pythagorean theorem.',
        },
      ],
      questions: [
        { type: 'num', prompt: '(PA) is tangent at A to a circle of centre O. What is the measure of ∠OAP?', answer: 90, unit: '°' },
        { type: 'num', prompt: 'A circle has centre O and radius 5 cm. (PA) is tangent at A and OP = 13 cm. Find PA.', answer: 12, unit: 'cm', explain: 'OAP is right at A: PA² = 13² − 5² = 169 − 25 = 144, so PA = 12 cm.' },
        { type: 'num', prompt: 'From a point P, two tangents touch a circle at A and B. PA = 7 cm. Find PB.', answer: 7, unit: 'cm' },
        { type: 'sort', prompt: 'A circle has radius 5 cm. What is a line at each distance from the centre?', groups: ['Secant', 'Tangent', 'No common point'], items: [['d = 3 cm', 0], ['d = 5 cm', 1], ['d = 8 cm', 2], ['d = 0 cm', 0], ['d = 6.5 cm', 2]] },
        { type: 'mcq', prompt: 'A line is tangent to a circle of radius 4 cm. Its distance from the centre is…', options: ['less than 4 cm', 'exactly 4 cm', 'more than 4 cm', '8 cm'], answer: 1 },
        { type: 'tf', prompt: 'A tangent to a circle cuts it at two points.', answer: false, explain: 'A tangent has exactly one point in common with the circle.' },
      ],
    },
    {
      id: 'regular-polygons',
      title: 'Regular Polygons',
      rules: [
        {
          title: 'Definition',
          points: [
            'A polygon is *regular* when all its *sides are equal* AND all its *angles are equal*.',
            'Every regular polygon can be inscribed in a circle whose centre is the *centre* of the polygon.',
          ],
          examples: ['Equilateral triangle, square, regular pentagon (5), hexagon (6), octagon (8).'],
        },
        {
          title: 'Angles of a regular polygon with n sides',
          points: ['*Central angle* (between two radii to consecutive vertices) = *360° ÷ n*.', '*Interior angle* = *180° − 360° ÷ n*.'],
          examples: ['Regular pentagon: central angle 360 ÷ 5 = *72°*; interior angle 180 − 72 = *108°*.'],
          tip: 'A rhombus has equal sides but not equal angles, so it is not regular (unless it is a square).',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Find the central angle of a regular hexagon.', answer: 60, unit: '°' },
        { type: 'num', prompt: 'Find the interior angle of a regular pentagon.', answer: 108, unit: '°' },
        { type: 'num', prompt: 'Find the interior angle of a regular octagon.', answer: 135, unit: '°', explain: 'Central angle 360 ÷ 8 = 45°; interior angle 180 − 45 = 135°.' },
        { type: 'num', prompt: 'The central angle of a regular polygon is 40°. How many sides does it have?', answer: 9, explain: '360 ÷ 40 = 9.' },
        { type: 'tf', prompt: 'A rhombus that is not a square is a regular polygon.', answer: false },
        { type: 'match', prompt: 'Match each regular polygon with its central angle.', pairs: [['Equilateral triangle', '120°'], ['Square', '90°'], ['Regular pentagon', '72°'], ['Regular hexagon', '60°']] },
      ],
    },
    {
      id: 'constructing-polygons',
      title: 'Constructing Regular Polygons and Problems',
      rules: [
        {
          title: 'Using the central angle',
          points: ['Draw a circle, then draw radii making the central angle 360° ÷ n with a protractor. Join the consecutive points on the circle.'],
        },
        {
          title: 'The regular hexagon',
          points: [
            'In a regular hexagon, the six triangles from the centre are *equilateral*, so *side = radius*.',
            'Construction: keep the compass opening equal to the radius and mark 6 points around the circle.',
            'Joining every *other* vertex of the hexagon gives an *equilateral triangle*.',
          ],
          examples: ['Hexagon inscribed in a circle of radius 4 cm: side 4 cm, perimeter *24 cm*.'],
        },
        {
          title: 'The square',
          points: ['The diagonals of an inscribed square are *diameters*, and they are perpendicular. Side = *r√2*.'],
          examples: ['r = 5 cm: diagonal 10 cm, side = 5√2 ≈ *7.1 cm*.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'A regular hexagon is inscribed in a circle of radius 4 cm. Find its perimeter.', answer: 24, unit: 'cm' },
        { type: 'mcq', prompt: 'A square is inscribed in a circle of radius 5 cm. Its side is…', options: ['5 cm', '10 cm', '5√2 cm', '25 cm'], answer: 2, explain: 'The diagonal is a diameter (10 cm), so side² + side² = 100, side² = 50, side = √50 = 5√2 cm.' },
        { type: 'num', prompt: 'A regular hexagon has side 2 cm. It is made of 6 equilateral triangles, each of area √3 cm². Find the area of the hexagon, rounded to 0.1 cm².', answer: 10.4, unit: 'cm²', explain: '6 × √3 ≈ 10.39 ≈ 10.4 cm².' },
        { type: 'num', prompt: 'Karim wants to draw a regular pentagon in a circle. What central angle must he measure with the protractor?', answer: 72, unit: '°' },
        { type: 'order', prompt: 'Put the steps for constructing a regular hexagon in order.', items: ['Draw a circle of centre O', 'Mark a point A on the circle', 'With the compass open to the radius, mark 6 points around the circle', 'Join the consecutive points'] },
        { type: 'tf', prompt: 'In a regular hexagon inscribed in a circle, the side is equal to the radius.', answer: true },
      ],
    },
  ],
};
