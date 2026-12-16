// Mathematics, Grades 8–9: new lessons for the 2026–2027 CRDP curriculum.
import type { NewLessons } from './index';

export const MATH_8_9: NewLessons = {
  // ── Grade 8 ─────────────────────────────────────────────────────────────
  'g8-math-algebra/literal-fractions': {
    title: 'Literal Fractions',
    rules: [
      { title: 'Fractions with letters', points: ['A *literal fraction* has letters: 3a/4b, x/(x + 1).', 'Its denominator must not be 0.'], examples: ['2x/(x − 3) exists only if x ≠ 3'] },
      { title: 'Simplifying and calculating', points: ['Simplify by a common factor.', 'Add/subtract with the same denominator; multiply numerators and denominators.'], examples: ['6ab/9b = 2a/3', 'a/3 + a/6 = 2a/6 + a/6 = 3a/6 = a/2'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Simplify 10x²/15x (x ≠ 0).', options: ['2x/3', '2/3', '10x/15'], answer: 0 },
      { type: 'num', prompt: 'For which value of x does 5/(x − 4) not exist?', answer: 4 },
      { type: 'mcq', prompt: 'x/2 + x/3 =', options: ['5x/6', '2x/5', 'x/6'], answer: 0 },
      { type: 'mcq', prompt: '(a/b) × (b/c) =', options: ['a/c', 'ab/bc²', 'b/c'], answer: 0 },
      { type: 'num', prompt: 'a = 6, b = 2. Value of 3a/(2b)?', answer: 4.5 },
      { type: 'mcq', prompt: 'Simplify 4y/y (y ≠ 0).', options: ['4', '4y', 'y'], answer: 0 },
    ],
  },
  'g8-math-algebra/rational-fractions': {
    title: 'Rational Fractions',
    rules: [
      { title: 'Definition', points: ['A *rational fraction* is a quotient of two polynomials: (x + 2)/(x² − 9).', 'Find the *forbidden values* (denominator = 0) first.'] },
      { title: 'Simplifying', points: ['Factorise the numerator and the denominator, then cancel the common factor.'], examples: ['(x² − 4)/(x + 2) = (x − 2)(x + 2)/(x + 2) = x − 2, for x ≠ −2'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Forbidden values of 1/(x² − 25)?', options: ['5 and −5', '25', '0'], answer: 0 },
      { type: 'mcq', prompt: 'Simplify (x² − 9)/(x − 3), x ≠ 3.', options: ['x + 3', 'x − 3', 'x² − 3'], answer: 0 },
      { type: 'mcq', prompt: 'Simplify (2x + 6)/(x + 3), x ≠ −3.', options: ['2', 'x + 2', '2x'], answer: 0 },
      { type: 'mcq', prompt: '1/x + 1/(2x) (x ≠ 0) =', options: ['3/(2x)', '2/(3x)', '1/(3x)'], answer: 0 },
      { type: 'num', prompt: 'x = 3. Value of (x² + 1)/(x − 1)?', answer: 5 },
      { type: 'tf', prompt: '(x + 1)/(x − 2) is defined for x = 2.', answer: false },
    ],
  },
  'g8-math-algebra/product-equations': {
    title: 'Product Equations and x² = p',
    rules: [
      { title: 'A × B = 0', points: ['A product is zero *if and only if* one of its factors is zero.', 'So (x − 3)(2x + 1) = 0 → x = 3 or x = −1/2.'] },
      { title: 'x² = p (p > 0)', points: ['x² = p has two solutions: x = √p or x = −√p.'], examples: ['x² = 49 → x = 7 or x = −7'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Solutions of (x − 5)(x + 2) = 0?', options: ['5 and −2', '−5 and 2', '5 only'], answer: 0 },
      { type: 'mcq', prompt: 'Solutions of x(3x − 6) = 0?', options: ['0 and 2', '0 and 6', '3 and 6'], answer: 0 },
      { type: 'mcq', prompt: 'Solutions of x² = 81?', options: ['9 and −9', '9 only', '40.5'], answer: 0 },
      { type: 'mcq', prompt: 'Solutions of x² − 16 = 0?', options: ['4 and −4', '16', '8 and −8'], answer: 0 },
      { type: 'mcq', prompt: 'Solutions of (2x − 1)² = 0?', options: ['1/2', '−1/2', '2'], answer: 0 },
      { type: 'tf', prompt: 'x² = −4 has two solutions.', answer: false },
    ],
  },
  'g8-math-pythagoras/right-congruent': {
    title: 'Congruent Right Triangles',
    rules: [
      { title: 'Special cases for right triangles', points: ['Two right triangles are congruent if they have:', '• the *hypotenuse* and *one side* equal, or', '• the *hypotenuse* and *one acute angle* equal, or', '• the *two sides of the right angle* equal.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'Two right triangles with equal hypotenuses and one equal side are congruent.', answer: true },
      { type: 'tf', prompt: 'Two right triangles with equal hypotenuses and one equal acute angle are congruent.', answer: true },
      { type: 'tf', prompt: 'Two right triangles with only one equal acute angle are always congruent.', answer: false },
      { type: 'num', prompt: 'ABC and DEF are congruent right triangles; AC = 13 cm is the hypotenuse of ABC. Hypotenuse DF = ?', answer: 13, unit: 'cm' },
      { type: 'num', prompt: 'Right triangle with sides 6 and 8 around the right angle. Hypotenuse?', answer: 10 },
      { type: 'mcq', prompt: 'In a right triangle, the longest side is…', options: ['the hypotenuse', 'a side of the right angle'], answer: 0 },
    ],
  },
  'g8-math-triangles/median-hypotenuse': {
    title: 'Median to the Hypotenuse and the Isosceles Trapezoid',
    rules: [
      { title: 'Median to the hypotenuse', points: ['In a right triangle, the median to the hypotenuse is *half the hypotenuse*.', 'Conversely, if a median is half the side it goes to, the triangle is right at that vertex.'], examples: ['Hypotenuse 10 cm → median 5 cm'] },
      { title: 'Isosceles trapezoid', points: ['Its non-parallel sides are equal, its base angles are equal and its diagonals are equal.'] },
    ],
    questions: [
      { type: 'num', prompt: 'Hypotenuse 14 cm. Median to the hypotenuse?', answer: 7, unit: 'cm' },
      { type: 'num', prompt: 'Median to the hypotenuse 6.5 cm. Hypotenuse?', answer: 13, unit: 'cm' },
      { type: 'tf', prompt: 'If AM = BC/2 where M is the midpoint of [BC], then ABC is right at A.', answer: true },
      { type: 'tf', prompt: 'The diagonals of an isosceles trapezoid are equal.', answer: true },
      { type: 'num', prompt: 'Isosceles trapezoid: one base angle is 70°. The other angle on the same base?', answer: 70, unit: '°' },
      { type: 'tf', prompt: 'In a right triangle the midpoint of the hypotenuse is equidistant from the three vertices.', answer: true },
    ],
  },
  'g8-math-triangles/midpoint-coordinates': {
    title: 'Midpoint of a Segment on an Axis and in a Plane',
    rules: [
      { title: 'On an axis', points: ['If A has abscissa a and B has abscissa b, the midpoint has abscissa (a + b)/2.'] },
      { title: 'In a plane', points: ['A(xA ; yA), B(xB ; yB): midpoint I((xA + xB)/2 ; (yA + yB)/2).'], examples: ['A(2 ; 5), B(6 ; −1) → I(4 ; 2)'] },
    ],
    questions: [
      { type: 'num', prompt: 'A has abscissa −3, B has abscissa 7. Abscissa of the midpoint?', answer: 2 },
      { type: 'num', prompt: 'A(1 ; 4), B(5 ; 8). x of the midpoint?', answer: 3 },
      { type: 'num', prompt: 'A(1 ; 4), B(5 ; 8). y of the midpoint?', answer: 6 },
      { type: 'num', prompt: 'A(−2 ; 3), B(4 ; −7). y of the midpoint?', answer: -2 },
      { type: 'num', prompt: 'I(3 ; 1) is the midpoint of [AB] and A(1 ; −2). x of B?', answer: 5 },
      { type: 'num', prompt: 'I(3 ; 1) is the midpoint of [AB] and A(1 ; −2). y of B?', answer: 4 },
    ],
  },
  'g8-math-triangles/two-circles': {
    title: 'Positions of Two Circles',
    rules: [
      { title: 'Compare d = OO′ with the radii R and r', points: ['d > R + r: *disjoint* (outside).', 'd = R + r: *tangent externally*.', 'R − r < d < R + r: *intersecting* (2 points).', 'd = R − r: *tangent internally*.', 'The line (OO′) is an *axis of symmetry* of the two circles.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'R = 5, r = 3, d = 10. The circles are…', options: ['disjoint', 'tangent', 'intersecting'], answer: 0 },
      { type: 'mcq', prompt: 'R = 5, r = 3, d = 8. The circles are…', options: ['disjoint', 'tangent externally', 'intersecting'], answer: 1 },
      { type: 'mcq', prompt: 'R = 5, r = 3, d = 6. The circles are…', options: ['disjoint', 'tangent', 'intersecting'], answer: 2 },
      { type: 'mcq', prompt: 'R = 5, r = 3, d = 2. The circles are…', options: ['tangent internally', 'disjoint', 'intersecting'], answer: 0 },
      { type: 'num', prompt: 'Two circles are tangent externally, R = 4 cm, r = 2.5 cm. d = ?', answer: 6.5, unit: 'cm' },
      { type: 'tf', prompt: 'The line of centres is an axis of symmetry of the two circles.', answer: true },
    ],
  },
  'g8-math-triangles/arcs-angles': {
    title: 'Arcs and Angles',
    rules: [
      { title: 'Central and inscribed angles', points: ['A *central angle* has its vertex at the centre.', 'An *inscribed angle* has its vertex on the circle.', 'An inscribed angle is *half* the central angle that intercepts the same arc.', 'Inscribed angles intercepting the same arc are equal.', 'An angle inscribed in a semicircle is a right angle.'] },
    ],
    questions: [
      { type: 'num', prompt: 'Central angle 80°. Inscribed angle on the same arc?', answer: 40, unit: '°' },
      { type: 'num', prompt: 'Inscribed angle 35°. Central angle on the same arc?', answer: 70, unit: '°' },
      { type: 'num', prompt: 'An angle inscribed in a semicircle measures…', answer: 90, unit: '°' },
      { type: 'tf', prompt: 'Two inscribed angles intercepting the same arc are equal.', answer: true },
      { type: 'num', prompt: 'A central angle intercepts an arc of 120°. The central angle measures…', answer: 120, unit: '°' },
      { type: 'mcq', prompt: 'An inscribed angle has its vertex…', options: ['on the circle', 'at the centre'], answer: 0 },
    ],
  },
  'g8-math-quadrilaterals/parallelogram': {
    title: 'The Parallelogram',
    rules: [
      { title: 'Properties', points: ['Opposite sides are parallel and equal.', 'Opposite angles are equal; consecutive angles add to 180°.', 'The diagonals cut each other at their midpoint (centre of symmetry).'] },
      { title: 'When is a quadrilateral a parallelogram?', points: ['Opposite sides parallel, *or* opposite sides equal, *or* two opposite sides parallel and equal, *or* diagonals with the same midpoint.'] },
    ],
    questions: [
      { type: 'num', prompt: 'In parallelogram ABCD, ∠A = 65°. ∠B = ?', answer: 115, unit: '°' },
      { type: 'num', prompt: 'In parallelogram ABCD, ∠A = 65°. ∠C = ?', answer: 65, unit: '°' },
      { type: 'tf', prompt: 'If the diagonals of a quadrilateral have the same midpoint, it is a parallelogram.', answer: true },
      { type: 'num', prompt: 'Diagonal AC = 12 cm, O is the centre. OA = ?', answer: 6, unit: 'cm' },
      { type: 'tf', prompt: 'The diagonals of every parallelogram are equal.', answer: false },
      { type: 'mcq', prompt: 'The rectangle, rhombus and square are all…', options: ['parallelograms', 'trapeziums only'], answer: 0 },
    ],
  },
  'g8-math-quadrilaterals/rectangle': {
    title: 'The Rectangle',
    rules: [
      { title: 'Definition and properties', points: ['A rectangle is a parallelogram with a *right angle* (so 4 right angles).', 'Its diagonals are *equal* and cut each other in the middle.'] },
      { title: 'Recognising a rectangle', points: ['A parallelogram with a right angle, *or* with equal diagonals, is a rectangle.', 'A quadrilateral with 3 right angles is a rectangle.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'A parallelogram with equal diagonals is a rectangle.', answer: true },
      { type: 'tf', prompt: 'A quadrilateral with 3 right angles is a rectangle.', answer: true },
      { type: 'num', prompt: 'Rectangle ABCD with AC = 10 cm. BD = ?', answer: 10, unit: 'cm' },
      { type: 'num', prompt: 'Rectangle 6 cm by 8 cm. Length of a diagonal?', answer: 10, unit: 'cm' },
      { type: 'num', prompt: 'How many axes of symmetry does a (non-square) rectangle have?', answer: 2 },
      { type: 'tf', prompt: 'The diagonals of a rectangle are always perpendicular.', answer: false },
    ],
  },
  'g8-math-quadrilaterals/rhombus': {
    title: 'The Rhombus',
    rules: [
      { title: 'Definition and properties', points: ['A rhombus is a quadrilateral with *4 equal sides*.', 'It is a parallelogram whose diagonals are *perpendicular* and are *bisectors* of its angles.'] },
      { title: 'Recognising a rhombus', points: ['A parallelogram with two consecutive equal sides, *or* with perpendicular diagonals, is a rhombus.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'A parallelogram with perpendicular diagonals is a rhombus.', answer: true },
      { type: 'num', prompt: 'A rhombus has a side of 5 cm. Its perimeter?', answer: 20, unit: 'cm' },
      { type: 'num', prompt: 'Rhombus with diagonals 6 cm and 8 cm. Side length?', answer: 5, unit: 'cm' },
      { type: 'num', prompt: 'Rhombus with diagonals 6 cm and 8 cm. Area (d × D ÷ 2)?', answer: 24, unit: 'cm²' },
      { type: 'tf', prompt: 'The diagonals of a rhombus are always equal.', answer: false },
      { type: 'num', prompt: 'Angle between the diagonals of a rhombus?', answer: 90, unit: '°' },
    ],
  },
  'g8-math-quadrilaterals/square': {
    title: 'The Square',
    rules: [
      { title: 'Definition and properties', points: ['A square is both a *rectangle* and a *rhombus*.', 'Its diagonals are *equal*, *perpendicular* and cut each other in the middle.'] },
      { title: 'Recognising a square', points: ['A rectangle with two consecutive equal sides, *or* a rhombus with a right angle, *or* a parallelogram with equal perpendicular diagonals.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'A rhombus with a right angle is a square.', answer: true },
      { type: 'tf', prompt: 'A rectangle with perpendicular diagonals is a square.', answer: true },
      { type: 'num', prompt: 'How many axes of symmetry does a square have?', answer: 4 },
      { type: 'num', prompt: 'A square has perimeter 36 cm. Its area?', answer: 81, unit: 'cm²' },
      { type: 'num', prompt: 'Square of side 1 cm: diagonal² = ?', answer: 2 },
      { type: 'mcq', prompt: 'A parallelogram with equal and perpendicular diagonals is a…', options: ['square', 'rhombus only', 'trapezium'], answer: 0 },
    ],
  },
  'g8-math-statistics/polygons': {
    title: 'Frequency and Cumulative Frequency Polygons',
    rules: [
      { title: 'Cumulative frequency', points: ['The *increasing cumulative frequency* of a value = the number of data less than or equal to it (add the frequencies step by step).'], examples: ['Marks 10, 12, 14 with frequencies 3, 5, 2 → cumulative 3, 8, 10'] },
      { title: 'Polygons', points: ['*Frequency polygon*: join the middles of the tops of the bars (or the points (value ; frequency)).', '*Cumulative frequency polygon*: join the points (upper bound ; cumulative frequency).'] },
    ],
    questions: [
      { type: 'num', prompt: 'Frequencies 4, 6, 5, 5. Cumulative frequency of the 3rd value?', answer: 15 },
      { type: 'num', prompt: 'Frequencies 4, 6, 5, 5. Last cumulative frequency?', answer: 20 },
      { type: 'tf', prompt: 'The last increasing cumulative frequency equals the total number of data.', answer: true },
      { type: 'mcq', prompt: 'A frequency polygon is drawn by joining…', options: ['the middles of the tops of the bars', 'the corners of the axes'], answer: 0 },
      { type: 'num', prompt: '40 pupils, 10 got 12/20 or less. Cumulative relative frequency in %?', answer: 25, unit: '%' },
      { type: 'tf', prompt: 'A cumulative frequency polygon can go down.', answer: false },
    ],
  },

  // ── Grade 9 ─────────────────────────────────────────────────────────────
  'g9-math-factorising/real-numbers': {
    title: 'Real Numbers: Rational and Irrational',
    rules: [
      { title: 'Kinds of numbers', points: ['ℕ natural ⊂ ℤ integers ⊂ 𝔻 decimals ⊂ ℚ rationals ⊂ ℝ reals.', 'A *rational* number can be written a/b (b ≠ 0); its decimal form ends or repeats.', 'An *irrational* number cannot: √2, √3, π.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Rational or irrational?', groups: ['Rational', 'Irrational'], items: [['3/7', 0], ['√2', 1], ['0.25', 0], ['π', 1], ['√9', 0], ['√5', 1]] },
      { type: 'tf', prompt: '√16 is irrational.', answer: false },
      { type: 'tf', prompt: '−4 is an integer and a rational number.', answer: true },
      { type: 'mcq', prompt: '0.333… (3 repeating) equals…', options: ['1/3', '3/10', 'irrational'], answer: 0 },
      { type: 'mcq', prompt: 'Which set contains √2?', options: ['ℝ', 'ℚ', 'ℤ'], answer: 0 },
      { type: 'tf', prompt: 'Every natural number is a real number.', answer: true },
    ],
  },
  'g9-math-factorising/real-operations': {
    title: 'Operations on Real Numbers and the Number Line',
    rules: [
      { title: 'Radicals', points: ['√a × √b = √(ab) (a, b ≥ 0).', '√(a²b) = a√b (a ≥ 0).', 'Similar radicals add: 3√2 + 5√2 = 8√2.', 'Rationalise: 1/√a = √a/a.'], examples: ['√50 = 5√2', '√12 + √27 = 2√3 + 3√3 = 5√3'] },
      { title: 'On the number line', points: ['Every real number is a point on the number line (√2 ≈ 1.414 is between 1 and 2).'] },
    ],
    questions: [
      { type: 'mcq', prompt: '√18 =', options: ['3√2', '9√2', '2√3'], answer: 0 },
      { type: 'mcq', prompt: '2√5 + 7√5 =', options: ['9√5', '9√10', '14√5'], answer: 0 },
      { type: 'num', prompt: '√3 × √12 = ?', answer: 6 },
      { type: 'mcq', prompt: '6/√3 =', options: ['2√3', '3√2', '√2'], answer: 0 },
      { type: 'mcq', prompt: '√7 is between…', options: ['2 and 3', '3 and 4', '7 and 8'], answer: 0 },
      { type: 'num', prompt: '(√5)² = ?', answer: 5 },
    ],
  },
  'g9-math-factorising/rational-equations': {
    title: 'Rational Expressions and Equations',
    rules: [
      { title: 'Rational equations', points: ['1. Find the forbidden values.', '2. Reduce to the same denominator (or cross-multiply when A/B = C/D).', '3. Solve, then reject forbidden values.'], examples: ['(x + 1)/(x − 2) = 2, x ≠ 2 → x + 1 = 2x − 4 → x = 5'] },
    ],
    questions: [
      { type: 'num', prompt: 'Solve 6/x = 2 (x ≠ 0).', answer: 3 },
      { type: 'num', prompt: 'Solve (x + 3)/(x − 1) = 3 (x ≠ 1).', answer: 3 },
      { type: 'num', prompt: 'Solve x/(x + 4) = 1/3 (x ≠ −4).', answer: 2 },
      { type: 'mcq', prompt: '(x² − 1)/(x − 1) = 0 has the solution…', options: ['x = −1', 'x = 1', 'x = 1 or −1'], answer: 0, explain: 'x = 1 is forbidden.' },
      { type: 'mcq', prompt: 'Forbidden values of (x + 2)/(x(x − 5))?', options: ['0 and 5', '−2', '5 only'], answer: 0 },
      { type: 'num', prompt: 'Solve 2/(x − 1) = 4/(x + 1) (x ≠ ±1).', answer: 3 },
    ],
  },
  'g9-math-functions-systems/parallel-perpendicular': {
    title: 'Parallel and Perpendicular Lines',
    rules: [
      { title: 'Using slopes', points: ['(d): y = ax + b and (d′): y = a′x + b′.', 'Parallel ⇔ *a = a′*.', 'Perpendicular ⇔ *a × a′ = −1*.'], examples: ['y = 2x + 1 ∥ y = 2x − 5', 'y = 2x + 1 ⟂ y = −½x + 3'] },
    ],
    questions: [
      { type: 'tf', prompt: 'y = 3x − 1 and y = 3x + 7 are parallel.', answer: true },
      { type: 'tf', prompt: 'y = 4x and y = −¼x + 2 are perpendicular.', answer: true },
      { type: 'num', prompt: 'Slope of a line parallel to y = −5x + 2?', answer: -5 },
      { type: 'num', prompt: 'Slope of a line perpendicular to y = 2x + 3?', answer: -0.5 },
      { type: 'num', prompt: 'Line through (0 ; 4) parallel to y = 3x. Its y-intercept b?', answer: 4 },
      { type: 'tf', prompt: 'y = x and y = −x are perpendicular.', answer: true },
    ],
  },
  'g9-math-functions-systems/graphic-systems': {
    title: 'Graphic Interpretation of a System',
    rules: [
      { title: 'Two lines', points: ['Each equation of a system is a line. The solution is the *intersection point*.', 'Intersecting lines → one solution. Parallel distinct lines → no solution. Same line → infinitely many solutions.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'y = 2x + 1 and y = 2x − 3: how many solutions?', options: ['none', 'one', 'infinitely many'], answer: 0 },
      { type: 'mcq', prompt: 'y = x + 2 and y = −x + 4: how many solutions?', options: ['none', 'one', 'infinitely many'], answer: 1 },
      { type: 'num', prompt: 'y = x + 2 and y = −x + 4 meet at x = ?', answer: 1 },
      { type: 'num', prompt: 'y = x + 2 and y = −x + 4 meet at y = ?', answer: 3 },
      { type: 'mcq', prompt: 'x + y = 2 and 2x + 2y = 4: how many solutions?', options: ['none', 'one', 'infinitely many'], answer: 2 },
      { type: 'tf', prompt: 'The solution of a system is the point common to both lines.', answer: true },
    ],
  },
  'g9-math-functions-systems/segment-length': {
    title: 'Length of a Segment in a Coordinate Plane',
    rules: [
      { title: 'Distance formula', points: ['In an orthonormal system: AB = √((xB − xA)² + (yB − yA)²).'], examples: ['A(1 ; 2), B(4 ; 6): AB = √(9 + 16) = 5'] },
    ],
    questions: [
      { type: 'num', prompt: 'A(0 ; 0), B(3 ; 4). AB = ?', answer: 5 },
      { type: 'num', prompt: 'A(2 ; −1), B(8 ; 7). AB = ?', answer: 10 },
      { type: 'num', prompt: 'A(−3 ; 5), B(2 ; 5). AB = ?', answer: 5 },
      { type: 'num', prompt: 'A(1 ; 1), B(4 ; 5). AB = ?', answer: 5 },
      { type: 'mcq', prompt: 'A(0 ; 0), B(1 ; 1). AB =', options: ['√2', '2', '1'], answer: 0 },
      { type: 'tf', prompt: 'AB = BA', answer: true },
    ],
  },
  'g9-math-thales/proportion': {
    title: 'Proportion',
    rules: [
      { title: 'Proportions', points: ['a/b = c/d is a *proportion*. Then ad = bc (cross products).', 'The fourth proportional x of a, b, c: a/b = c/x → x = bc/a.'], examples: ['3/4 = x/20 → x = 15'] },
      { title: 'Properties', points: ['If a/b = c/d then a/b = (a + c)/(b + d).'] },
    ],
    questions: [
      { type: 'num', prompt: '2/5 = x/30. x = ?', answer: 12 },
      { type: 'num', prompt: '7/x = 21/12. x = ?', answer: 4 },
      { type: 'tf', prompt: '3/4 = 9/12 is a proportion.', answer: true },
      { type: 'num', prompt: 'x/y = 2/3 and x + y = 25. x = ?', answer: 10 },
      { type: 'num', prompt: 'Map scale 1/50 000: 4 cm on the map = how many km?', answer: 2, unit: 'km' },
      { type: 'tf', prompt: 'If a/b = c/d then ad = bc.', answer: true },
    ],
  },
  'g9-math-circles/line-circle': {
    title: 'Relative Position of a Line and a Circle',
    rules: [
      { title: 'Compare d (distance from the centre to the line) with r', points: ['d > r: the line is *exterior* (no common point).', 'd = r: the line is *tangent* (one point).', 'd < r: the line is *secant* (two points).'] },
      { title: 'Tangent', points: ['The tangent at a point A of the circle is *perpendicular* to the radius [OA].'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'r = 5 cm, d = 7 cm. The line is…', options: ['exterior', 'tangent', 'secant'], answer: 0 },
      { type: 'mcq', prompt: 'r = 5 cm, d = 5 cm. The line is…', options: ['exterior', 'tangent', 'secant'], answer: 1 },
      { type: 'mcq', prompt: 'r = 5 cm, d = 2 cm. The line is…', options: ['exterior', 'tangent', 'secant'], answer: 2 },
      { type: 'num', prompt: 'The angle between a tangent and the radius at the point of contact?', answer: 90, unit: '°' },
      { type: 'num', prompt: 'A secant cuts a circle in how many points?', answer: 2 },
      { type: 'num', prompt: 'From an outside point, how many tangents can be drawn to a circle?', answer: 2 },
    ],
  },
  'g9-math-circles/translation': {
    title: 'Translation and Vectors',
    rules: [
      { title: 'Translation', points: ['The translation of vector AB moves every point M to M′ so that MM′ = AB as a vector: same *direction*, same *sense*, same *length*.', 'Then ABM′M is a parallelogram.'] },
      { title: 'Properties', points: ['A translation keeps lengths, angles, areas and parallelism.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'A translation keeps lengths.', answer: true },
      { type: 'tf', prompt: 'If AB = CD as vectors, then ABDC is a parallelogram.', answer: true },
      { type: 'mcq', prompt: 'Two equal vectors have the same…', options: ['direction, sense and length', 'length only', 'origin'], answer: 0 },
      { type: 'num', prompt: 'A segment of 6 cm is translated. Length of its image?', answer: 6, unit: 'cm' },
      { type: 'mcq', prompt: 'The image of a line by a translation is…', options: ['a parallel line', 'a perpendicular line', 'a circle'], answer: 0 },
      { type: 'tf', prompt: 'Vectors AB and BA are equal.', answer: false },
    ],
  },
  'g9-math-circles/vector-sum': {
    title: 'Sum of Two Vectors and Coordinates',
    rules: [
      { title: 'Chasles relation', points: ['AB + BC = AC (vectors).'] },
      { title: 'Coordinates', points: ['Vector AB has coordinates (xB − xA ; yB − yA).', 'To add vectors, add their coordinates.'], examples: ['A(1 ; 2), B(4 ; −1): AB(3 ; −3)', 'u(2 ; 1) + v(−5 ; 4) = (−3 ; 5)'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'AB + BC =', options: ['AC', 'CA', 'BB'], answer: 0 },
      { type: 'num', prompt: 'A(2 ; 3), B(7 ; 1). x-coordinate of vector AB?', answer: 5 },
      { type: 'num', prompt: 'A(2 ; 3), B(7 ; 1). y-coordinate of vector AB?', answer: -2 },
      { type: 'num', prompt: 'u(3 ; −2) + v(−1 ; 6): x-coordinate?', answer: 2 },
      { type: 'num', prompt: 'u(3 ; −2) + v(−1 ; 6): y-coordinate?', answer: 4 },
      { type: 'mcq', prompt: 'AB + BA =', options: ['the zero vector', '2AB', 'AA′'], answer: 0 },
    ],
  },
  'g9-math-statistics/data': {
    title: 'Numerical and Graphical Representation of Data',
    rules: [
      { title: 'Grouped data', points: ['Continuous data are grouped in *classes* like [10 ; 20[.', 'The *centre* of a class is the middle: (10 + 20)/2 = 15.', 'We draw a *histogram* (bars touching) for classes.'] },
    ],
    questions: [
      { type: 'num', prompt: 'Centre of the class [20 ; 30[?', answer: 25 },
      { type: 'num', prompt: 'Centre of the class [1.5 ; 2.5[?', answer: 2 },
      { type: 'tf', prompt: 'In a histogram, the bars touch each other.', answer: true },
      { type: 'num', prompt: 'Width (amplitude) of the class [40 ; 55[?', answer: 15 },
      { type: 'tf', prompt: 'The value 30 belongs to the class [20 ; 30[.', answer: false },
      { type: 'num', prompt: 'Classes frequencies 3, 7, 10, 5. Total?', answer: 25 },
    ],
  },
  'g9-math-statistics/mean': {
    title: 'Mean of a Statistical Distribution',
    rules: [
      { title: 'The mean', points: ['Mean = (sum of value × frequency) ÷ total frequency.', 'For classes, use the *centre* of each class as its value.'], examples: ['Marks 10 (×2), 14 (×3): mean = (20 + 42)/5 = 12.4'] },
    ],
    questions: [
      { type: 'num', prompt: 'Mean of 8, 12, 15, 9, 11?', answer: 11 },
      { type: 'num', prompt: 'Values 5 (×4) and 10 (×6). Mean?', answer: 8 },
      { type: 'num', prompt: 'Classes [0 ; 10[ (×2), [10 ; 20[ (×3). Mean using centres?', answer: 11 },
      { type: 'num', prompt: 'The mean of 4 marks is 15. Their sum?', answer: 60 },
      { type: 'num', prompt: 'Mean of 6, 6, 6, 6?', answer: 6 },
      { type: 'tf', prompt: 'The mean is always one of the values in the data.', answer: false },
    ],
  },
};
