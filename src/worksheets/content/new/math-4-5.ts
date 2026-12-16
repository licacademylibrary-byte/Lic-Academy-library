// Mathematics, Grades 4–5: new lessons for the 2026–2027 CRDP curriculum.
import type { NewLessons } from './index';

export const MATH_4_5: NewLessons = {
  // ── Grade 4 ─────────────────────────────────────────────────────────────
  'g4-math-numbers/multiples': {
    title: 'Multiples of a Natural Number',
    rules: [
      { title: 'Multiples', points: ['The *multiples* of a number are the results of its times table.', '0 is a multiple of every number.', 'A number is a multiple of 6 if it is in the 6 times table.'], examples: ['Multiples of 4: 0, 4, 8, 12, 16, 20…', '35 is a multiple of 5 and of 7.'] },
      { title: 'Between two multiples', points: ['To place a number between multiples of 7: 30 is between 28 (7 × 4) and 35 (7 × 5).'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which is a multiple of 6?', options: ['20', '24', '26', '32'], answer: 1 },
      { type: 'tf', prompt: '45 is a multiple of 9.', answer: true },
      { type: 'tf', prompt: '27 is a multiple of 4.', answer: false },
      { type: 'num', prompt: 'What is the 5th non-zero multiple of 8?', answer: 40 },
      { type: 'sort', prompt: 'Multiple of 3 or not?', groups: ['Multiple of 3', 'Not'], items: [['21', 0], ['25', 1], ['36', 0], ['40', 1], ['18', 0], ['50', 1]] },
      { type: 'mcq', prompt: '50 is between which two multiples of 7?', options: ['42 and 49', '49 and 56', '56 and 63'], answer: 1 },
    ],
  },
  'g4-math-numbers/divisibility': {
    title: 'Divisibility by 2, 5 and 10',
    rules: [
      { title: 'Quick tests', points: ['By *2*: the last digit is 0, 2, 4, 6 or 8 (an even number).', 'By *5*: the last digit is 0 or 5.', 'By *10*: the last digit is 0.'], examples: ['346 → divisible by 2', '785 → divisible by 5', '1 230 → divisible by 2, 5 and 10'] },
    ],
    questions: [
      { type: 'tf', prompt: '358 is divisible by 2.', answer: true },
      { type: 'tf', prompt: '425 is divisible by 10.', answer: false },
      { type: 'mcq', prompt: 'Which number is divisible by 5 but not by 2?', options: ['40', '35', '62', '90'], answer: 1 },
      { type: 'mcq', prompt: 'Which number is divisible by 2, 5 and 10?', options: ['250', '255', '252', '125'], answer: 0 },
      { type: 'sort', prompt: 'Divisible by 2?', groups: ['Yes', 'No'], items: [['74', 0], ['91', 1], ['500', 0], ['333', 1], ['18', 0], ['47', 1]] },
      { type: 'tf', prompt: 'Every number divisible by 10 is divisible by 5.', answer: true },
    ],
  },
  'g4-math-numbers/divide-numeral': {
    title: 'Dividing by a One-Digit Number',
    rules: [
      { title: 'The division', points: ['Dividend ÷ divisor = quotient, with a remainder.', 'The remainder is always *smaller* than the divisor.', 'Check: divisor × quotient + remainder = dividend.'], examples: ['87 ÷ 4 = 21 remainder 3, because 4 × 21 + 3 = 87.'] },
    ],
    questions: [
      { type: 'num', prompt: '96 ÷ 3 = ?', answer: 32 },
      { type: 'num', prompt: '725 ÷ 5 = ?', answer: 145 },
      { type: 'num', prompt: '58 ÷ 6: the quotient is 9. What is the remainder?', answer: 4 },
      { type: 'num', prompt: '846 ÷ 2 = ?', answer: 423 },
      { type: 'tf', prompt: 'In a division by 7, the remainder can be 8.', answer: false },
      { type: 'num', prompt: '128 pupils go on a trip in groups of 8. How many groups?', answer: 16 },
    ],
  },
  'g4-math-numbers/divide-tens': {
    title: 'Dividing by 10, 100 and Multiples of 10',
    rules: [
      { title: '÷ 10 and ÷ 100', points: ['A whole number ending in 0, ÷ 10: remove one 0.', 'Ending in 00, ÷ 100: remove two 0s.'], examples: ['4 500 ÷ 10 = 450', '4 500 ÷ 100 = 45'] },
      { title: '÷ 20, ÷ 30…', points: ['÷ 30 = ÷ 3 then ÷ 10.'], examples: ['720 ÷ 30 = 240 ÷ 10 = 24'] },
    ],
    questions: [
      { type: 'num', prompt: '830 ÷ 10 = ?', answer: 83 },
      { type: 'num', prompt: '7 600 ÷ 100 = ?', answer: 76 },
      { type: 'num', prompt: '480 ÷ 40 = ?', answer: 12 },
      { type: 'num', prompt: '900 ÷ 30 = ?', answer: 30 },
      { type: 'num', prompt: '5 000 ÷ 100 = ?', answer: 50 },
      { type: 'num', prompt: '640 oranges are packed in boxes of 20. How many boxes?', answer: 32 },
    ],
  },
  'g4-math-fractions-decimals/add-sub-decimals': {
    title: 'Adding and Subtracting Decimals',
    rules: [
      { title: 'Line up the decimal points', points: ['Write the numbers so the *decimal points* are under each other.', 'Fill empty places with 0.', 'Add or subtract like whole numbers, and keep the point in place.'], examples: ['12.5 + 3.75 = 16.25', '8.4 − 2.65 = 5.75'] },
    ],
    questions: [
      { type: 'num', prompt: '4.3 + 2.5 = ?', answer: 6.8 },
      { type: 'num', prompt: '7.25 + 1.8 = ?', answer: 9.05 },
      { type: 'num', prompt: '9.6 − 3.4 = ?', answer: 6.2 },
      { type: 'num', prompt: '10 − 2.75 = ?', answer: 7.25 },
      { type: 'num', prompt: 'A ribbon of 3.5 m and one of 1.25 m. Total length in m?', answer: 4.75 },
      { type: 'tf', prompt: 'To add 3.2 and 1.45, we line up the last digits.', answer: false, explain: 'We line up the decimal points.' },
    ],
  },
  'g4-math-fractions-decimals/multiply-decimal': {
    title: 'Multiplying a Decimal by a Whole Number',
    rules: [
      { title: 'How to multiply', points: ['Multiply as if there were no decimal point.', 'Then put the point so the answer has the *same number of decimal places* as the decimal.'], examples: ['2.4 × 3: 24 × 3 = 72 → 7.2', '1.25 × 4 = 5.00 = 5'] },
    ],
    questions: [
      { type: 'num', prompt: '1.3 × 4 = ?', answer: 5.2 },
      { type: 'num', prompt: '2.5 × 6 = ?', answer: 15 },
      { type: 'num', prompt: '0.45 × 3 = ?', answer: 1.35 },
      { type: 'num', prompt: '3.06 × 5 = ?', answer: 15.3 },
      { type: 'num', prompt: '4.2 × 10 = ?', answer: 42 },
      { type: 'num', prompt: 'One notebook costs 1.75 dollars. How much do 4 cost?', answer: 7 },
    ],
  },
  'g4-math-geometry/circle': {
    title: 'The Circle',
    rules: [
      { title: 'Words of the circle', points: ['A *circle* is drawn with a *compass* around a *centre* O.', 'The *radius* goes from the centre to the circle.', 'The *diameter* passes through the centre: diameter = 2 × radius.'], examples: ['radius 3 cm → diameter 6 cm'] },
    ],
    questions: [
      { type: 'num', prompt: 'The radius is 4 cm. What is the diameter?', answer: 8, unit: 'cm' },
      { type: 'num', prompt: 'The diameter is 10 cm. What is the radius?', answer: 5, unit: 'cm' },
      { type: 'mcq', prompt: 'We draw a circle with a…', options: ['ruler', 'compass', 'protractor'], answer: 1 },
      { type: 'tf', prompt: 'All the points of a circle are at the same distance from the centre.', answer: true },
      { type: 'mcq', prompt: 'A segment joining two points of the circle through the centre is a…', options: ['radius', 'diameter', 'centre'], answer: 1 },
      { type: 'num', prompt: 'To draw a circle of diameter 12 cm, open the compass to how many cm?', answer: 6, unit: 'cm' },
    ],
  },
  'g4-math-geometry/quadrilaterals': {
    title: 'Quadrilaterals',
    rules: [
      { title: 'Four-sided figures', points: ['A *quadrilateral* has 4 sides, 4 vertices and 2 diagonals.', '*Square*: 4 equal sides, 4 right angles.', '*Rectangle*: 4 right angles, opposite sides equal.', '*Rhombus*: 4 equal sides.', '*Parallelogram*: opposite sides parallel.', '*Trapezium*: only 2 sides parallel.'] },
    ],
    questions: [
      { type: 'num', prompt: 'How many diagonals does a quadrilateral have?', answer: 2 },
      { type: 'match', prompt: 'Match.', pairs: [['4 equal sides and 4 right angles', 'square'], ['4 equal sides', 'rhombus'], ['4 right angles', 'rectangle'], ['only 2 parallel sides', 'trapezium']] },
      { type: 'tf', prompt: 'A square is also a rectangle.', answer: true },
      { type: 'tf', prompt: 'A rhombus always has 4 right angles.', answer: false },
      { type: 'mcq', prompt: 'A quadrilateral with opposite sides parallel is a…', options: ['parallelogram', 'triangle', 'trapezium'], answer: 0 },
      { type: 'num', prompt: 'How many vertices does a quadrilateral have?', answer: 4 },
    ],
  },
  'g4-math-geometry/locating': {
    title: 'Locating a Point',
    rules: [
      { title: 'Coordinates on a grid', points: ['A point on a grid is located by *two numbers*: first along the horizontal line, then up.', 'We write A(3 ; 2): 3 to the right, 2 up.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'B(5 ; 1) means…', options: ['5 right, 1 up', '1 right, 5 up', '5 up, 1 left'], answer: 0 },
      { type: 'mcq', prompt: 'A point 2 to the right and 4 up is…', options: ['(4 ; 2)', '(2 ; 4)', '(2 ; 2)'], answer: 1 },
      { type: 'tf', prompt: '(3 ; 6) and (6 ; 3) are the same point.', answer: false },
      { type: 'num', prompt: 'C(7 ; 3). Move 2 to the right. What is the first number now?', answer: 9 },
      { type: 'num', prompt: 'D(4 ; 5). Move 3 down. What is the second number now?', answer: 2 },
      { type: 'mcq', prompt: 'The point (0 ; 0) is…', options: ['the starting corner (origin)', 'the top of the grid', 'not on the grid'], answer: 0 },
    ],
  },
  'g4-math-geometry/length': {
    title: 'Units and Measures of Length',
    rules: [
      { title: 'The table of lengths', points: ['km, hm, dam, *m*, dm, cm, mm: each unit is *10 times* the next one.', '1 km = 1 000 m; 1 m = 100 cm; 1 cm = 10 mm.'], examples: ['3.5 m = 350 cm', '2 400 m = 2.4 km'] },
    ],
    questions: [
      { type: 'num', prompt: '5 km = ? m', answer: 5000 },
      { type: 'num', prompt: '7 dm = ? cm', answer: 70 },
      { type: 'num', prompt: '2.5 m = ? cm', answer: 250 },
      { type: 'num', prompt: '3 600 m = ? km', answer: 3.6 },
      { type: 'num', prompt: '80 mm = ? cm', answer: 8 },
      { type: 'mcq', prompt: 'Which is the longest?', options: ['1 km', '900 m', '9 000 cm'], answer: 0 },
    ],
  },
  'g4-math-geometry/mass': {
    title: 'Measuring Masses',
    rules: [
      { title: 'Units of mass', points: ['kg, hg, dag, *g*, dg, cg, mg: each is 10 times the next.', '1 kg = 1 000 g. The *ton* (t) = 1 000 kg. The *quintal* (q) = 100 kg.'], examples: ['2 t = 2 000 kg', '3.5 kg = 3 500 g'] },
    ],
    questions: [
      { type: 'num', prompt: '4 kg = ? g', answer: 4000 },
      { type: 'num', prompt: '3 t = ? kg', answer: 3000 },
      { type: 'num', prompt: '2 q = ? kg', answer: 200 },
      { type: 'num', prompt: '1.25 kg = ? g', answer: 1250 },
      { type: 'num', prompt: '6 000 g = ? kg', answer: 6 },
      { type: 'mcq', prompt: 'A truck weighs about…', options: ['5 g', '5 kg', '5 t'], answer: 2 },
    ],
  },

  // ── Grade 5 ─────────────────────────────────────────────────────────────
  'g5-math-fractions-decimals/fraction-meaning': {
    title: 'Fractions: Representation and the Unit',
    rules: [
      { title: 'Reading a fraction', points: ['In 3/4, the *denominator* 4 tells how many equal parts the unit is cut into; the *numerator* 3 tells how many parts we take.'] },
      { title: 'Compared with 1', points: ['Numerator < denominator → fraction *less than 1*.', 'Numerator = denominator → fraction *equal to 1*.', 'Numerator > denominator → fraction *greater than 1*.'], examples: ['2/5 < 1', '6/6 = 1', '7/4 > 1'] },
    ],
    questions: [
      { type: 'num', prompt: 'A pizza is cut into 8 equal parts and Rami eats 3. What is the numerator of the fraction eaten?', answer: 3 },
      { type: 'sort', prompt: 'Compare with 1.', groups: ['Less than 1', 'Equal to 1', 'Greater than 1'], items: [['3/7', 0], ['9/9', 1], ['5/2', 2], ['1/4', 0], ['8/3', 2], ['4/4', 1]] },
      { type: 'tf', prompt: 'In 5/6 the denominator is 6.', answer: true },
      { type: 'mcq', prompt: 'Which fraction is shaded if 2 of 5 equal parts are coloured?', options: ['5/2', '2/5', '2/3'], answer: 1 },
      { type: 'num', prompt: 'How many fifths make one unit?', answer: 5 },
      { type: 'tf', prompt: '11/10 is greater than 1.', answer: true },
    ],
  },
  'g5-math-fractions-decimals/fraction-equivalence': {
    title: 'Equivalent Fractions, Simplifying and Comparing',
    rules: [
      { title: 'Equivalent fractions', points: ['Multiply or divide the numerator *and* the denominator by the same number.'], examples: ['2/3 = 4/6 = 8/12', '15/20 = 3/4 (÷ 5)'] },
      { title: 'Comparing', points: ['Same denominator: the bigger numerator is bigger.', 'Different denominators: first make the denominators the same.'], examples: ['3/8 < 5/8', '2/3 = 8/12 and 3/4 = 9/12, so 2/3 < 3/4'] },
    ],
    questions: [
      { type: 'num', prompt: '3/5 = ?/20 (the numerator)', answer: 12 },
      { type: 'mcq', prompt: 'Simplify 12/18.', options: ['2/3', '3/4', '6/8'], answer: 0 },
      { type: 'mcq', prompt: 'Which is bigger?', options: ['5/9', '7/9'], answer: 1 },
      { type: 'mcq', prompt: 'Which is bigger?', options: ['1/2', '3/8'], answer: 0 },
      { type: 'tf', prompt: '4/10 and 2/5 are equivalent.', answer: true },
      { type: 'mcq', prompt: 'The simplest form of 25/100 is…', options: ['5/20', '1/4', '1/5'], answer: 1 },
    ],
  },
  'g5-math-fractions-decimals/mixed-numbers': {
    title: 'Mixed Numbers',
    rules: [
      { title: 'Whole number + fraction', points: ['A *mixed number* has a whole part and a fraction: 2 3/4 = 2 + 3/4.', 'To change into a fraction: whole × denominator + numerator, over the same denominator.', 'To change a fraction into a mixed number: divide the numerator by the denominator.'], examples: ['2 3/4 = (2 × 4 + 3)/4 = 11/4', '17/5 = 3 2/5'] },
    ],
    questions: [
      { type: 'num', prompt: '1 2/3 = ?/3 (the numerator)', answer: 5 },
      { type: 'num', prompt: '3 1/4 = ?/4 (the numerator)', answer: 13 },
      { type: 'mcq', prompt: '9/2 as a mixed number is…', options: ['4 1/2', '2 1/9', '4 2/2'], answer: 0 },
      { type: 'mcq', prompt: '22/7 as a mixed number is…', options: ['3 1/7', '2 8/7', '3 2/7'], answer: 0 },
      { type: 'tf', prompt: '5 1/2 is between 5 and 6.', answer: true },
      { type: 'num', prompt: 'How many halves are in 4 1/2?', answer: 9 },
    ],
  },
  'g5-math-fractions-decimals/decimal-representation': {
    title: 'Representing and Comparing Decimals',
    rules: [
      { title: 'Place value', points: ['After the point: *tenths*, *hundredths*, *thousandths*.', '0.7 = 7/10; 0.25 = 25/100; 3.04 = 3 + 4/100.'] },
      { title: 'Comparing', points: ['Compare the whole parts first, then tenths, then hundredths…', 'Adding zeros at the end does not change a decimal: 2.5 = 2.50.'], examples: ['3.47 < 3.5', '12.09 > 12.009'] },
    ],
    questions: [
      { type: 'num', prompt: 'Write 7/10 as a decimal.', answer: 0.7 },
      { type: 'num', prompt: 'Write 345/100 as a decimal.', answer: 3.45 },
      { type: 'mcq', prompt: 'Which is bigger?', options: ['4.8', '4.75'], answer: 0 },
      { type: 'mcq', prompt: 'In 6.284 the digit 8 is in the…', options: ['tenths', 'hundredths', 'thousandths'], answer: 1 },
      { type: 'order', prompt: 'Order from smallest to largest.', items: ['0.09', '0.5', '0.55', '1.1'] },
      { type: 'tf', prompt: '2.30 = 2.3', answer: true },
    ],
  },
  'g5-math-measure/solids-patterns': {
    title: 'Patterns of Solids',
    rules: [
      { title: 'Nets', points: ['A *pattern* (net) is a flat shape we fold to make a solid.', 'The net of a *cube* has 6 equal squares.', 'The net of a *cuboid* has 6 rectangles (3 pairs).', 'The net of a *cylinder*: 2 discs and 1 rectangle.'] },
    ],
    questions: [
      { type: 'num', prompt: 'How many squares in the net of a cube?', answer: 6 },
      { type: 'num', prompt: 'How many faces does a cuboid have?', answer: 6 },
      { type: 'num', prompt: 'How many edges does a cube have?', answer: 12 },
      { type: 'num', prompt: 'How many vertices does a cuboid have?', answer: 8 },
      { type: 'mcq', prompt: 'A net with 2 discs and a rectangle makes a…', options: ['cone', 'cylinder', 'cube'], answer: 1 },
      { type: 'tf', prompt: 'Every arrangement of 6 squares folds into a cube.', answer: false },
    ],
  },
  'g5-math-measure/circle': {
    title: 'The Circle: Diameter and Length',
    rules: [
      { title: 'Diameter and radius', points: ['Diameter d = 2 × radius r.'] },
      { title: 'Length of a circle', points: ['Length (circumference) = *d × 3.14* = 2 × r × 3.14.'], examples: ['d = 10 cm → length = 31.4 cm', 'r = 5 cm → length = 2 × 5 × 3.14 = 31.4 cm'] },
    ],
    questions: [
      { type: 'num', prompt: 'r = 7 cm. d = ?', answer: 14, unit: 'cm' },
      { type: 'num', prompt: 'd = 2 cm. Length of the circle (use 3.14)?', answer: 6.28, unit: 'cm' },
      { type: 'num', prompt: 'd = 20 cm. Length of the circle (use 3.14)?', answer: 62.8, unit: 'cm' },
      { type: 'num', prompt: 'r = 3 cm. Length of the circle (use 3.14)?', answer: 18.84, unit: 'cm' },
      { type: 'tf', prompt: 'The length of a circle is about 3 times its diameter.', answer: true },
      { type: 'num', prompt: 'A wheel has a diameter of 50 cm. How far does it go in one turn (cm, use 3.14)?', answer: 157, unit: 'cm' },
    ],
  },
  'g5-math-measure/perimeter': {
    title: 'The Perimeter',
    rules: [
      { title: 'Distance around', points: ['The *perimeter* is the sum of the lengths of all the sides.', 'Square: P = 4 × side. Rectangle: P = 2 × (length + width).'], examples: ['square of side 6 cm → P = 24 cm', 'rectangle 8 cm by 3 cm → P = 22 cm'] },
    ],
    questions: [
      { type: 'num', prompt: 'Square of side 9 cm. Perimeter?', answer: 36, unit: 'cm' },
      { type: 'num', prompt: 'Rectangle 12 m by 5 m. Perimeter?', answer: 34, unit: 'm' },
      { type: 'num', prompt: 'Triangle with sides 4 cm, 5 cm and 6 cm. Perimeter?', answer: 15, unit: 'cm' },
      { type: 'num', prompt: 'A square has a perimeter of 48 cm. Its side?', answer: 12, unit: 'cm' },
      { type: 'num', prompt: 'A rectangle has perimeter 30 cm and length 10 cm. Its width?', answer: 5, unit: 'cm' },
      { type: 'tf', prompt: 'Perimeter is measured in square units.', answer: false },
    ],
  },
  'g5-math-measure/parallel-distance': {
    title: 'Distance Between Two Parallel Lines',
    rules: [
      { title: 'Parallel lines', points: ['*Parallel* lines never meet.', 'The distance between them is measured on a *perpendicular* segment, and it is the same everywhere.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'Two parallel lines meet far away.', answer: false },
      { type: 'tf', prompt: 'The distance between two parallel lines is the same everywhere.', answer: true },
      { type: 'mcq', prompt: 'To measure the distance between two parallel lines we use a segment that is…', options: ['perpendicular to them', 'slanted', 'curved'], answer: 0 },
      { type: 'mcq', prompt: 'The rails of a train track are…', options: ['parallel', 'perpendicular'], answer: 0 },
      { type: 'num', prompt: 'Two parallel lines are 4 cm apart. A third line is parallel to them, 4 cm from the second and on the other side. How far is it from the first?', answer: 8, unit: 'cm' },
      { type: 'mcq', prompt: 'Which tool draws a perpendicular?', options: ['set square', 'compass', 'balance'], answer: 0 },
    ],
  },
  'g5-math-measure/quadrilaterals': {
    title: 'Characteristics of Quadrilaterals',
    rules: [
      { title: 'Sides, angles and diagonals', points: ['*Parallelogram*: opposite sides parallel and equal; diagonals cut each other in the middle.', '*Rectangle*: a parallelogram with right angles; diagonals equal.', '*Rhombus*: a parallelogram with 4 equal sides; diagonals perpendicular.', '*Square*: both a rectangle and a rhombus.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'The diagonals of a rectangle are equal.', answer: true },
      { type: 'tf', prompt: 'The diagonals of a rhombus are perpendicular.', answer: true },
      { type: 'mcq', prompt: 'A parallelogram with a right angle is a…', options: ['rectangle', 'trapezium', 'rhombus'], answer: 0 },
      { type: 'mcq', prompt: 'Which quadrilateral is both a rectangle and a rhombus?', options: ['square', 'trapezium', 'kite'], answer: 0 },
      { type: 'tf', prompt: 'In a parallelogram the opposite sides are equal.', answer: true },
      { type: 'tf', prompt: 'All rhombuses have equal diagonals.', answer: false },
    ],
  },
  'g5-math-measure/angles': {
    title: 'Angles',
    rules: [
      { title: 'Kinds of angles', points: ['*Acute*: less than 90°.', '*Right*: exactly 90°.', '*Obtuse*: between 90° and 180°.', '*Straight*: 180°.', 'We measure angles with a *protractor*.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Sort the angles.', groups: ['Acute', 'Right', 'Obtuse'], items: [['35°', 0], ['90°', 1], ['120°', 2], ['89°', 0], ['150°', 2], ['60°', 0]] },
      { type: 'mcq', prompt: 'We measure an angle with a…', options: ['ruler', 'protractor', 'compass'], answer: 1 },
      { type: 'num', prompt: 'A straight angle measures how many degrees?', answer: 180 },
      { type: 'num', prompt: 'Two right angles together make how many degrees?', answer: 180 },
      { type: 'tf', prompt: 'An obtuse angle is smaller than a right angle.', answer: false },
      { type: 'num', prompt: 'The hands of a clock at 3 o’clock make an angle of how many degrees?', answer: 90 },
    ],
  },
  'g5-math-measure/area': {
    title: 'Area of a Square, a Rectangle and a Disc',
    rules: [
      { title: 'Formulas', points: ['Square: A = side × side.', 'Rectangle: A = length × width.', 'Disc: A = r × r × 3.14.', 'Area is in *square units*: cm², m².'], examples: ['square side 5 cm → 25 cm²', 'rectangle 7 m by 4 m → 28 m²', 'disc r = 10 cm → 314 cm²'] },
    ],
    questions: [
      { type: 'num', prompt: 'Square of side 8 cm. Area?', answer: 64, unit: 'cm²' },
      { type: 'num', prompt: 'Rectangle 9 m by 6 m. Area?', answer: 54, unit: 'm²' },
      { type: 'num', prompt: 'Disc of radius 2 cm. Area (use 3.14)?', answer: 12.56, unit: 'cm²' },
      { type: 'num', prompt: 'Disc of radius 5 cm. Area (use 3.14)?', answer: 78.5, unit: 'cm²' },
      { type: 'num', prompt: 'A rectangle has area 40 cm² and length 8 cm. Width?', answer: 5, unit: 'cm' },
      { type: 'mcq', prompt: 'Area is measured in…', options: ['cm', 'cm²', 'kg'], answer: 1 },
    ],
  },
  'g5-math-measure/statistics': {
    title: 'Statistics',
    rules: [
      { title: 'Collecting and showing data', points: ['We write data in a *table*.', 'We show it in a *bar graph*: the higher the bar, the larger the number.', 'The *mode* is the value that appears most often.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Favourite sports: football 12, basketball 8, swimming 5. Which is most popular?', options: ['football', 'basketball', 'swimming'], answer: 0 },
      { type: 'num', prompt: 'Favourite sports: football 12, basketball 8, swimming 5. How many pupils answered?', answer: 25 },
      { type: 'num', prompt: 'Marks: 7, 9, 7, 6, 7, 8. What is the mode?', answer: 7 },
      { type: 'tf', prompt: 'In a bar graph, the tallest bar shows the largest number.', answer: true },
      { type: 'num', prompt: 'Rainy days: Jan 14, Feb 11, Mar 9. How many more in January than in March?', answer: 5 },
      { type: 'mcq', prompt: 'Which is best to compare amounts quickly?', options: ['a bar graph', 'a long paragraph'], answer: 0 },
    ],
  },
};
