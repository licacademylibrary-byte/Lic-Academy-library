import type { Unit } from '../types';

export const g8MathTriangles: Unit = {
  id: 'g8-math-triangles',
  grade: 8,
  subject: 'math',
  title: 'Special Lines in a Triangle',
  summary: 'The midpoint theorem and its converse, medians and the centroid, altitudes, perpendicular bisectors and the circumscribed circle, angle bisectors and the inscribed circle.',
  lessons: [
    {
      id: 'midpoint-theorem',
      title: 'The Midpoint Theorem',
      rules: [
        {
          title: 'The theorem',
          points: [
            'In a triangle, the segment joining the *midpoints of two sides* is *parallel to the third side* and *half as long*.',
            'In triangle ABC, if I is the midpoint of [AB] and J the midpoint of [AC], then *(IJ) ∥ (BC)* and *IJ = BC/2*.',
          ],
          examples: ['BC = 12 cm → IJ = *6 cm*'],
          figure: 'g8-math-midpoints',
        },
        {
          title: 'The converse',
          points: ['In a triangle, the line passing through the *midpoint of one side* and *parallel to a second side* cuts the third side at its *midpoint*.'],
          examples: ['I is the midpoint of [AB] and the parallel to (BC) through I cuts [AC] at J → J is the *midpoint* of [AC].'],
          tip: 'To use the theorem you need TWO midpoints. To use the converse you need ONE midpoint and a parallel.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'In the figure, I and J are the midpoints of [AB] and [AC], and BC = 14 cm. Find IJ.', figure: 'g8-math-midpoints', answer: 7, unit: 'cm' },
        { type: 'num', prompt: 'In the figure, I and J are the midpoints of [AB] and [AC], and IJ = 4.5 cm. Find BC.', figure: 'g8-math-midpoints', answer: 9, unit: 'cm' },
        { type: 'mcq', prompt: 'In the figure, I and J are the midpoints of [AB] and [AC]. What can you say about the lines (IJ) and (BC)?', figure: 'g8-math-midpoints', options: ['They are perpendicular', 'They are parallel', 'They meet at A', 'Nothing'], answer: 1 },
        { type: 'mcq', prompt: 'In triangle RST, M is the midpoint of [RS] and the parallel to (ST) through M cuts [RT] at N. Which property shows that N is the midpoint of [RT]?', options: ['The midpoint theorem', 'The converse of the midpoint theorem', 'The Pythagorean theorem', 'The angle sum in a triangle'], answer: 1, explain: 'We know one midpoint and a parallel line: this is the converse.' },
        { type: 'num', prompt: 'A triangle has sides 8 cm, 10 cm and 12 cm. Joining the midpoints of its three sides makes a small triangle. What is the perimeter of the small triangle?', answer: 15, unit: 'cm', explain: 'Each side is half a side of the big triangle: 4 + 5 + 6 = 15 cm.' },
        { type: 'tf', prompt: 'If I is the midpoint of [AB] and J is any point of [AC], then IJ = BC/2.', answer: false, explain: 'J must also be a midpoint (or (IJ) must be parallel to (BC)).' },
      ],
    },
    {
      id: 'medians-centroid',
      title: 'Medians and the Centroid',
      rules: [
        {
          title: 'Median',
          points: ['A *median* of a triangle is the segment joining a *vertex* to the *midpoint of the opposite side*.', 'Every triangle has *three* medians.'],
          examples: ['In triangle ABC, if M is the midpoint of [BC], then [AM] is the median from A.'],
        },
        {
          title: 'The centroid',
          points: [
            'The three medians meet at one point *G*, called the *centroid* (the centre of gravity of the triangle).',
            'G is located at *two thirds* of each median from the vertex: *AG = 2/3 AM* and *GM = 1/3 AM*.',
          ],
          examples: ['AM = 12 cm → AG = *8 cm* and GM = *4 cm*.'],
          tip: 'AG is twice GM: AG = 2 × GM.',
        },
      ],
      questions: [
        { type: 'fill', prompt: 'A segment joining a vertex of a triangle to the midpoint of the opposite side is called a ___.', answers: ['median'] },
        { type: 'num', prompt: '[AM] is a median of triangle ABC with AM = 9 cm and G the centroid. Find AG.', answer: 6, unit: 'cm' },
        { type: 'num', prompt: '[BN] is a median, G the centroid, and GN = 2.5 cm. Find BN.', answer: 7.5, unit: 'cm', explain: 'GN = 1/3 BN, so BN = 3 × 2.5 = 7.5 cm.' },
        { type: 'num', prompt: 'G is the centroid and the median [CP] measures 15 cm. Find GP.', answer: 5, unit: 'cm' },
        { type: 'mcq', prompt: 'The point where the three medians of a triangle meet is called the…', options: ['centroid', 'orthocentre', 'circumcentre', 'incentre'], answer: 0 },
        { type: 'tf', prompt: 'The centroid is the midpoint of each median.', answer: false, explain: 'It is at two thirds of the median from the vertex.' },
      ],
    },
    {
      id: 'altitudes',
      title: 'Altitudes and the Orthocentre',
      rules: [
        {
          title: 'Altitude',
          points: [
            'An *altitude* (height) of a triangle is the line through a *vertex* *perpendicular* to the opposite side.',
            'The three altitudes meet at one point *H*, called the *orthocentre*.',
          ],
          examples: ['Altitude from A: the line through A perpendicular to (BC).'],
        },
        {
          title: 'Where is the orthocentre?',
          points: [
            'Acute triangle: *inside* the triangle.',
            'Right triangle: at the vertex of the *right angle* (the two legs are altitudes).',
            'Obtuse triangle: *outside* the triangle.',
          ],
        },
        {
          title: 'Altitudes and area',
          points: ['*Area = base × height ÷ 2*, where the height is the altitude to that base.'],
          examples: ['Area 30 cm², base 12 cm → height = 2 × 30 ÷ 12 = *5 cm*.'],
          tip: 'Do not confuse a median (goes to the midpoint) and an altitude (makes a right angle).',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The altitude from A in triangle ABC is…', options: ['the line through A perpendicular to (BC)', 'the segment from A to the midpoint of [BC]', 'the line that cuts angle A into two equal angles', 'the perpendicular to [BC] at its midpoint'], answer: 0 },
        { type: 'mcq', prompt: 'Triangle KLM is right-angled at L. Where is its orthocentre?', options: ['At K', 'At L', 'At M', 'At the midpoint of [KM]'], answer: 1 },
        { type: 'sort', prompt: 'Where is the orthocentre?', groups: ['Inside the triangle', 'On a vertex', 'Outside the triangle'], items: [['Equilateral triangle', 0], ['Triangle with angles 50°, 60°, 70°', 0], ['Right triangle', 1], ['Triangle with an angle of 120°', 2], ['Triangle with angles 20°, 30°, 130°', 2]] },
        { type: 'num', prompt: 'A triangle has an area of 24 cm² and a base of 8 cm. Find the altitude to this base.', answer: 6, unit: 'cm' },
        { type: 'num', prompt: 'Triangle ABC is right-angled at A with AB = 6 cm, AC = 8 cm and BC = 10 cm. Find the altitude from A to (BC).', answer: 4.8, unit: 'cm', explain: 'Area = 6 × 8 ÷ 2 = 24 cm². Also area = 10 × h ÷ 2, so h = 48 ÷ 10 = 4.8 cm.' },
        { type: 'fill', prompt: 'The three altitudes of a triangle meet at the ___.', answers: ['orthocentre', 'orthocenter'] },
      ],
    },
    {
      id: 'perpendicular-bisectors',
      title: 'Perpendicular Bisectors and the Circumscribed Circle',
      rules: [
        {
          title: 'Perpendicular bisector of a segment',
          points: [
            'The *perpendicular bisector* of [AB] is the line *perpendicular* to [AB] at its *midpoint*.',
            'Every point of the perpendicular bisector is *equidistant* from A and B; and every point equidistant from A and B lies on it.',
          ],
        },
        {
          title: 'The circumcentre',
          points: [
            'The three perpendicular bisectors of a triangle meet at one point *O*, the *circumcentre*.',
            '*OA = OB = OC*: O is the centre of the *circumscribed circle* (the circle through the three vertices).',
          ],
        },
        {
          title: 'The right triangle',
          points: [
            'In a right triangle, the circumcentre is the *midpoint of the hypotenuse*; the radius is *half the hypotenuse*.',
            'So the *median to the hypotenuse* is half the hypotenuse.',
          ],
          examples: ['ABC right at A, BC = 10 cm, M midpoint of [BC] → MA = MB = MC = *5 cm*.'],
          tip: 'Conversely: if the median from a vertex is half the opposite side, the triangle is right-angled at that vertex.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'P lies on the perpendicular bisector of [EF], and PE = 7 cm. Then PF = …', options: ['3.5 cm', '7 cm', '14 cm', 'We cannot know'], answer: 1 },
        { type: 'mcq', prompt: 'The centre of the circle passing through the three vertices of a triangle is the meeting point of the…', options: ['medians', 'altitudes', 'perpendicular bisectors', 'angle bisectors'], answer: 2 },
        { type: 'num', prompt: 'A triangle is right-angled and its hypotenuse is 13 cm. What is the radius of its circumscribed circle?', answer: 6.5, unit: 'cm' },
        { type: 'num', prompt: 'DEF is right-angled at D and M is the midpoint of [EF]. DM = 4 cm. Find EF.', answer: 8, unit: 'cm', explain: 'The median to the hypotenuse is half the hypotenuse: EF = 2 × 4 = 8 cm.' },
        { type: 'tf', prompt: 'In any triangle, the circumcentre is always inside the triangle.', answer: false, explain: 'For a right triangle it is on the hypotenuse; for an obtuse triangle it is outside.' },
        { type: 'mcq', prompt: 'In triangle ABC, the median [AM] is half of [BC] (AM = BC/2). What can you conclude?', options: ['ABC is right-angled at A', 'ABC is equilateral', 'ABC is right-angled at B', 'AM is an altitude'], answer: 0 },
      ],
    },
    {
      id: 'angle-bisectors',
      title: 'Angle Bisectors and the Inscribed Circle',
      rules: [
        {
          title: 'Angle bisector',
          points: [
            'The *bisector* of an angle is the line that cuts it into *two equal angles*.',
            'Every point of the bisector is *equidistant from the two sides* of the angle.',
          ],
          examples: ['Angle B = 70° → each half is *35°*.'],
        },
        {
          title: 'The incentre',
          points: [
            'The three angle bisectors of a triangle meet at one point *I*, the *incentre*, always *inside* the triangle.',
            'I is the centre of the *inscribed circle*, which touches the three sides.',
          ],
        },
        {
          title: 'Summary of the four points',
          points: [
            'Medians → *centroid* · Altitudes → *orthocentre*',
            'Perpendicular bisectors → *circumcentre* · Angle bisectors → *incentre*',
            'In an *equilateral* triangle the four points are the same point.',
          ],
          figure: 'g8-math-triangle-lines',
          tip: 'In an isosceles triangle, the four lines from the apex (the vertex between the equal sides) are the same line.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the three special lines drawn in triangle ABC.', figure: 'g8-math-triangle-lines', labels: ['Altitude', 'Median', 'Angle bisector'], extra: ['Perpendicular bisector'] },
        { type: 'match', prompt: 'Match each set of lines with their meeting point.', pairs: [['Medians', 'Centroid'], ['Altitudes', 'Orthocentre'], ['Perpendicular bisectors', 'Circumcentre'], ['Angle bisectors', 'Incentre']] },
        { type: 'num', prompt: 'The bisector of angle C cuts it into two angles. Angle C = 84°. What is each half?', answer: 42, unit: '°' },
        { type: 'num', prompt: 'In triangle ABC, angle B = 60° and angle C = 80°. The bisectors of B and C meet at I. Find angle BIC.', answer: 110, unit: '°', explain: 'Angle IBC = 30° and angle ICB = 40°, so angle BIC = 180° − 30° − 40° = 110°.' },
        { type: 'mcq', prompt: 'The centre of the circle that touches the three sides of a triangle is the…', options: ['incentre', 'circumcentre', 'centroid', 'orthocentre'], answer: 0 },
        { type: 'tf', prompt: 'In an equilateral triangle, the centroid, orthocentre, circumcentre and incentre are the same point.', answer: true },
      ],
    },
  ],
};
