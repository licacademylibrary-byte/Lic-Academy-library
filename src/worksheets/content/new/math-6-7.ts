// Mathematics, Grades 6–7: new lessons for the 2026–2027 CRDP curriculum.
import type { NewLessons } from './index';

export const MATH_6_7: NewLessons = {
  // ── Grade 6 ─────────────────────────────────────────────────────────────
  'g6-math-numbers/powers': {
    title: 'Powers',
    rules: [
      { title: 'Power of a number', points: ['aⁿ means a multiplied by itself n times. a is the *base*, n is the *exponent*.', 'a² is "a squared", a³ is "a cubed". a¹ = a, and a⁰ = 1 (a ≠ 0).'], examples: ['2⁵ = 2 × 2 × 2 × 2 × 2 = 32', '10³ = 1 000'] },
      { title: 'Rules', points: ['aᵐ × aⁿ = aᵐ⁺ⁿ', 'Powers are calculated *before* × and ÷.'], examples: ['3² × 3³ = 3⁵ = 243', '2 + 3² = 2 + 9 = 11'] },
    ],
    questions: [
      { type: 'num', prompt: '4³ = ?', answer: 64 },
      { type: 'num', prompt: '10⁴ = ?', answer: 10000 },
      { type: 'num', prompt: '7⁰ = ?', answer: 1 },
      { type: 'num', prompt: '2³ × 2² = 2ⁿ. n = ?', answer: 5 },
      { type: 'num', prompt: '5 + 2³ × 3 = ?', answer: 29 },
      { type: 'mcq', prompt: '3 × 3 × 3 × 3 written as a power is…', options: ['3⁴', '4³', '3 × 4'], answer: 0 },
    ],
  },
  'g6-math-fractions/divide-fractions': {
    title: 'Dividing Fractions',
    rules: [
      { title: 'Multiply by the inverse', points: ['To divide by a fraction, *multiply by its inverse* (flip it).', 'The inverse of a/b is b/a (a and b not 0).'], examples: ['2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = 5/6', '6 ÷ 3/4 = 6 × 4/3 = 8'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'The inverse of 3/7 is…', options: ['7/3', '−3/7', '3/7'], answer: 0 },
      { type: 'num', prompt: '1/2 ÷ 1/4 = ?', answer: 2 },
      { type: 'num', prompt: '3/5 ÷ 3/10 = ?', answer: 2 },
      { type: 'num', prompt: '4 ÷ 2/3 = ?', answer: 6 },
      { type: 'mcq', prompt: '5/6 ÷ 5 =', options: ['1/6', '25/6', '5/30 × 5'], answer: 0 },
      { type: 'num', prompt: 'A 3/4 litre bottle fills cups of 1/8 litre. How many cups?', answer: 6 },
    ],
  },
  'g6-math-fractions/quotient-ratio': {
    title: 'Quotient and Ratio',
    rules: [
      { title: 'Quotient', points: ['The quotient of a by b (b ≠ 0) is a ÷ b = a/b.'], examples: ['quotient of 3 by 4 = 3/4 = 0.75'] },
      { title: 'Ratio', points: ['The *ratio* of two quantities of the same kind is their quotient. It has no unit.'], examples: ['12 girls and 18 boys: ratio of girls to boys = 12/18 = 2/3'] },
    ],
    questions: [
      { type: 'num', prompt: 'Quotient of 7 by 2 (decimal)?', answer: 3.5 },
      { type: 'mcq', prompt: 'Ratio of 10 cm to 25 cm in simplest form?', options: ['2/5', '5/2', '10/25 cm'], answer: 0 },
      { type: 'mcq', prompt: 'A class has 15 boys and 20 girls. Ratio of boys to the whole class?', options: ['3/7', '3/4', '4/3'], answer: 0 },
      { type: 'mcq', prompt: 'Ratio of 2 m to 50 cm (same units first) =', options: ['4', '1/4', '2/50'], answer: 0 },
      { type: 'tf', prompt: 'A ratio of two lengths is written in cm.', answer: false },
      { type: 'num', prompt: 'Ratio of 9 to 12 as a decimal?', answer: 0.75 },
    ],
  },
  'g6-math-fractions/percentage': {
    title: 'Percentage',
    rules: [
      { title: 'Percent', points: ['p% means p/100.', 'p% of a number = number × p/100.', 'To find what percent a is of b: a/b × 100.'], examples: ['20% of 150 = 150 × 20/100 = 30', '9 out of 12 = 9/12 × 100 = 75%'] },
    ],
    questions: [
      { type: 'num', prompt: '10% of 250 = ?', answer: 25 },
      { type: 'num', prompt: '25% of 80 = ?', answer: 20 },
      { type: 'num', prompt: '15 out of 60 is what percent?', answer: 25, unit: '%' },
      { type: 'num', prompt: 'A 40 $ shirt has a 30% discount. How many $ off?', answer: 12 },
      { type: 'mcq', prompt: 'Which is better: 18 out of 20 or 85%?', options: ['18 out of 20', '85%'], answer: 0, explain: '18/20 = 90%.' },
      { type: 'num', prompt: '3/4 = ?%', answer: 75 },
    ],
  },
  'g6-math-fractions/proportionality': {
    title: 'Proportionality',
    rules: [
      { title: 'Proportional quantities', points: ['Two quantities are *proportional* if we get one by multiplying the other by the same number (the *coefficient*).', 'In a proportionality table, the quotient y/x is the same in every column.'], examples: ['1 kg costs 3 $: 2 kg → 6 $, 5 kg → 15 $ (coefficient 3)'] },
    ],
    questions: [
      { type: 'num', prompt: '4 pens cost 6 $. How much do 10 pens cost?', answer: 15 },
      { type: 'num', prompt: 'A car uses 8 L for 100 km. How many litres for 250 km?', answer: 20 },
      { type: 'tf', prompt: 'Age and height are proportional.', answer: false },
      { type: 'num', prompt: 'Table: x = 2, 3, 5 and y = 7, 10.5, ? . Find the missing value.', answer: 17.5 },
      { type: 'num', prompt: 'Coefficient of proportionality from x = 4 to y = 12?', answer: 3 },
      { type: 'mcq', prompt: 'Which is proportional?', options: ['the price and the number of identical books', 'a person’s age and mass'], answer: 0 },
    ],
  },
  'g6-math-decimals/literal': {
    title: 'Calculating with Literal Expressions',
    rules: [
      { title: 'Letters for numbers', points: ['A *literal expression* uses letters: 3a + 2.', '3a means 3 × a.', 'To *evaluate*, replace the letter by its value.'], examples: ['a = 4: 3a + 2 = 3 × 4 + 2 = 14', 'Perimeter of a square: P = 4c'] },
      { title: 'Distributivity', points: ['k(a + b) = ka + kb'], examples: ['5(x + 2) = 5x + 10'] },
    ],
    questions: [
      { type: 'num', prompt: 'x = 5. Calculate 2x + 7.', answer: 17 },
      { type: 'num', prompt: 'a = 3, b = 4. Calculate a × b + a.', answer: 15 },
      { type: 'mcq', prompt: '4(y + 3) =', options: ['4y + 3', '4y + 12', 'y + 12'], answer: 1 },
      { type: 'mcq', prompt: 'The perimeter of a rectangle of length L and width l is…', options: ['L × l', '2(L + l)', 'L + l'], answer: 1 },
      { type: 'num', prompt: 'n = 10. Calculate n² − 4n.', answer: 60 },
      { type: 'tf', prompt: '7m means 7 + m.', answer: false },
    ],
  },
  'g6-math-signed/signed': {
    title: 'Signed Numbers and Their Opposites',
    rules: [
      { title: 'Positive and negative', points: ['Numbers below zero are *negative*: −3, −12.5.', 'Positive numbers can be written with +: +5 = 5.', 'Two numbers are *opposites* if they have the same distance to 0 but different signs: 4 and −4.'], examples: ['Temperature −5 °C = 5 degrees below zero', 'The opposite of −7 is 7.'] },
    ],
    questions: [
      { type: 'num', prompt: 'The opposite of 9 is…', answer: -9 },
      { type: 'num', prompt: 'The opposite of −2.5 is…', answer: 2.5 },
      { type: 'mcq', prompt: 'A diver 20 m below sea level is at…', options: ['+20 m', '−20 m'], answer: 1 },
      { type: 'tf', prompt: '0 is neither positive nor negative.', answer: true },
      { type: 'num', prompt: 'Distance of −6 from 0?', answer: 6 },
      { type: 'sort', prompt: 'Positive or negative?', groups: ['Positive', 'Negative'], items: [['+3', 0], ['−8', 1], ['12', 0], ['−0.5', 1], ['−100', 1], ['7.2', 0]] },
    ],
  },
  'g6-math-signed/compare-signed': {
    title: 'Comparing Signed Numbers',
    rules: [
      { title: 'On the number line', points: ['The number further to the *right* is bigger.', 'Every positive number is bigger than every negative number.', 'Between two negatives, the one *closer to 0* is bigger.'], examples: ['−2 > −9', '−1 < 0.5'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which is bigger?', options: ['−3', '−8'], answer: 0 },
      { type: 'mcq', prompt: 'Which is bigger?', options: ['−15', '2'], answer: 1 },
      { type: 'order', prompt: 'Order from smallest to largest.', items: ['−7', '−3', '0', '1.5', '4'] },
      { type: 'tf', prompt: '−10 < −1', answer: true },
      { type: 'tf', prompt: '−0.5 > 0', answer: false },
      { type: 'mcq', prompt: 'Coldest temperature?', options: ['−4 °C', '−11 °C', '2 °C'], answer: 1 },
    ],
  },
  'g6-math-signed/add-sub-signed': {
    title: 'Adding and Subtracting Signed Numbers',
    rules: [
      { title: 'Adding', points: ['*Same signs*: add the distances, keep the sign.', '*Different signs*: subtract the distances, keep the sign of the one further from 0.'], examples: ['(−4) + (−3) = −7', '(−9) + 5 = −4', '6 + (−2) = 4'] },
      { title: 'Subtracting', points: ['Subtracting a number = adding its *opposite*.'], examples: ['5 − (−3) = 5 + 3 = 8', '−2 − 6 = −2 + (−6) = −8'] },
    ],
    questions: [
      { type: 'num', prompt: '(−6) + (−5) = ?', answer: -11 },
      { type: 'num', prompt: '(−12) + 7 = ?', answer: -5 },
      { type: 'num', prompt: '9 + (−4) = ?', answer: 5 },
      { type: 'num', prompt: '3 − (−8) = ?', answer: 11 },
      { type: 'num', prompt: '−4 − 7 = ?', answer: -11 },
      { type: 'num', prompt: 'The temperature was −3 °C and rose by 8 °C. New temperature?', answer: 5, unit: '°C' },
    ],
  },
  'g6-math-signed/mult-div-signed': {
    title: 'Multiplying and Dividing Signed Numbers',
    rules: [
      { title: 'Rule of signs', points: ['Same signs → *positive*. Different signs → *negative*.', 'An even number of negative factors → positive; odd → negative.'], examples: ['(−3) × (−4) = 12', '(−20) ÷ 5 = −4', '(−1) × (−1) × (−1) = −1'] },
      { title: 'Priorities', points: ['Brackets first, then × and ÷, then + and −.'] },
    ],
    questions: [
      { type: 'num', prompt: '(−6) × 7 = ?', answer: -42 },
      { type: 'num', prompt: '(−8) × (−5) = ?', answer: 40 },
      { type: 'num', prompt: '(−36) ÷ (−4) = ?', answer: 9 },
      { type: 'num', prompt: '45 ÷ (−9) = ?', answer: -5 },
      { type: 'num', prompt: '(−2) × (−3) × (−5) = ?', answer: -30 },
      { type: 'num', prompt: '−3 + 4 × (−2) = ?', answer: -11 },
    ],
  },
  'g6-math-geometry/angle-bisector': {
    title: 'Bisector of an Angle',
    rules: [
      { title: 'The bisector', points: ['The *bisector* of an angle is the line that cuts it into *two equal angles*.', 'Every point on the bisector is at the same distance from the two sides.', 'Construction: with a compass, or measure the angle and divide by 2.'], examples: ['∠xOy = 70° → each half = 35°'] },
    ],
    questions: [
      { type: 'num', prompt: 'An angle is 80°. Each angle made by its bisector?', answer: 40, unit: '°' },
      { type: 'num', prompt: 'The bisector makes two angles of 27°. The whole angle?', answer: 54, unit: '°' },
      { type: 'tf', prompt: 'A point on the bisector is at the same distance from both sides.', answer: true },
      { type: 'num', prompt: 'Bisector of a straight angle (180°): each angle?', answer: 90, unit: '°' },
      { type: 'mcq', prompt: 'Which tools can construct a bisector exactly?', options: ['compass and ruler', 'a calculator', 'a balance'], answer: 0 },
      { type: 'tf', prompt: 'An angle has two different bisectors.', answer: false },
    ],
  },
  'g6-math-geometry/perpendicular-bisector': {
    title: 'Perpendicular Bisector of a Segment',
    rules: [
      { title: 'Definition', points: ['The *perpendicular bisector* of [AB] is the line *perpendicular* to [AB] through its *midpoint*.', 'Every point on it is at the *same distance* from A and from B.'], examples: ['M on the perpendicular bisector of [AB] → MA = MB'] },
    ],
    questions: [
      { type: 'tf', prompt: 'The perpendicular bisector passes through the midpoint of the segment.', answer: true },
      { type: 'num', prompt: '[AB] = 10 cm. The perpendicular bisector cuts [AB] at I. AI = ?', answer: 5, unit: 'cm' },
      { type: 'num', prompt: 'M is on the perpendicular bisector of [CD] and MC = 7 cm. MD = ?', answer: 7, unit: 'cm' },
      { type: 'num', prompt: 'The perpendicular bisector makes an angle of how many degrees with the segment?', answer: 90, unit: '°' },
      { type: 'tf', prompt: 'If PA = PB then P is on the perpendicular bisector of [AB].', answer: true },
      { type: 'mcq', prompt: 'The three perpendicular bisectors of a triangle meet at the centre of the…', options: ['circumscribed circle', 'inscribed circle', 'square'], answer: 0 },
    ],
  },
  'g6-math-geometry/central-symmetry': {
    title: 'Central Symmetry',
    rules: [
      { title: 'Symmetric of a point', points: ['A′ is the symmetric of A with respect to O when *O is the midpoint of [AA′]*.'] },
      { title: 'Properties', points: ['Central symmetry keeps lengths, angles and areas.', 'The symmetric of a segment is a *parallel* segment of the same length.', 'The symmetric of a line is a parallel line.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'If A′ is the symmetric of A about O, then O is the midpoint of [AA′].', answer: true },
      { type: 'num', prompt: 'OA = 4 cm. A′ is the symmetric of A about O. AA′ = ?', answer: 8, unit: 'cm' },
      { type: 'num', prompt: '[BC] = 6 cm. Its symmetric [B′C′] about a point = ?', answer: 6, unit: 'cm' },
      { type: 'mcq', prompt: 'The symmetric of a segment about a point is…', options: ['parallel to it', 'perpendicular to it', 'twice as long'], answer: 0 },
      { type: 'num', prompt: 'An angle of 50° has a symmetric of how many degrees?', answer: 50, unit: '°' },
      { type: 'tf', prompt: 'The symmetric of O about O is O itself.', answer: true },
    ],
  },
  'g6-math-geometry/congruent': {
    title: 'Congruent Triangles',
    rules: [
      { title: 'Equal triangles', points: ['Two triangles are *congruent* (equal) if one fits exactly on the other.', 'Then the corresponding sides and angles are equal.'] },
      { title: 'Cases of congruence', points: ['*SSS*: three sides equal.', '*SAS*: two sides and the angle between them equal.', '*ASA*: a side and the two angles on it equal.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Two triangles with 3 equal sides are congruent by…', options: ['SSS', 'SAS', 'ASA'], answer: 0 },
      { type: 'mcq', prompt: 'Two sides and the angle between them are equal: case…', options: ['SSS', 'SAS', 'ASA'], answer: 1 },
      { type: 'tf', prompt: 'In congruent triangles, corresponding angles are equal.', answer: true },
      { type: 'tf', prompt: 'Two triangles with the same three angles are always congruent.', answer: false, explain: 'They can be different sizes.' },
      { type: 'num', prompt: 'ABC and DEF are congruent, with AB = DE. AB = 7 cm. DE = ?', answer: 7, unit: 'cm' },
      { type: 'num', prompt: 'In triangle ABC, ∠A = 50° and ∠B = 60°. ∠C = ?', answer: 70, unit: '°' },
    ],
  },

  // ── Grade 7 ─────────────────────────────────────────────────────────────
  'g7-math-fractions-decimals/reducing': {
    title: 'Reducing Fractions to the Same Denominator',
    rules: [
      { title: 'Common denominator', points: ['To compare, add or subtract fractions, *reduce them to the same denominator*.', 'Use the *LCM* of the denominators as the common denominator.'], examples: ['3/4 and 5/6: LCM(4, 6) = 12 → 9/12 and 10/12'] },
    ],
    questions: [
      { type: 'num', prompt: 'Smallest common denominator of 1/6 and 3/8?', answer: 24 },
      { type: 'num', prompt: '2/3 = ?/15 (numerator)', answer: 10 },
      { type: 'mcq', prompt: '5/12 + 1/4 =', options: ['2/3', '6/16', '3/8'], answer: 0 },
      { type: 'mcq', prompt: 'Which is larger?', options: ['7/10', '2/3'], answer: 0, explain: '21/30 > 20/30' },
      { type: 'mcq', prompt: '3/5 − 1/3 =', options: ['4/15', '2/2', '1/5'], answer: 0 },
      { type: 'num', prompt: 'Smallest common denominator of 2/9 and 5/6?', answer: 18 },
    ],
  },
  'g7-math-fractions-decimals/simplifying': {
    title: 'Simplifying Fractions',
    rules: [
      { title: 'Irreducible fractions', points: ['To simplify, divide numerator and denominator by a common divisor.', 'Dividing by their *GCD* gives the *irreducible* fraction in one step.'], examples: ['36/48: GCD = 12 → 3/4', '45/60 = 3/4'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Irreducible form of 18/24?', options: ['3/4', '9/12', '6/8'], answer: 0 },
      { type: 'mcq', prompt: 'Irreducible form of 35/49?', options: ['5/7', '7/5', '35/49'], answer: 0 },
      { type: 'num', prompt: 'GCD of 42 and 56?', answer: 14 },
      { type: 'tf', prompt: '13/26 is irreducible.', answer: false },
      { type: 'tf', prompt: '8/15 is irreducible.', answer: true },
      { type: 'mcq', prompt: 'Simplify 120/150.', options: ['4/5', '12/15', '2/3'], answer: 0 },
    ],
  },
  'g7-math-fractions-decimals/decimal-fractions': {
    title: 'Decimal and Non-Decimal Fractions',
    rules: [
      { title: 'Decimal fraction', points: ['A fraction is a *decimal fraction* if it can be written with a denominator 10, 100, 1 000…', 'An irreducible fraction is decimal only if its denominator has *no prime factors other than 2 and 5*.'], examples: ['3/8 = 375/1 000 = 0.375 (decimal)', '2/3 = 0.666… (not decimal)'] },
      { title: 'Decomposition', points: ['4.275 = 4 + 2/10 + 7/100 + 5/1 000'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Decimal fraction or not?', groups: ['Decimal', 'Not decimal'], items: [['1/4', 0], ['1/3', 1], ['7/20', 0], ['5/6', 1], ['9/25', 0], ['4/7', 1]] },
      { type: 'num', prompt: '7/20 as a decimal?', answer: 0.35 },
      { type: 'num', prompt: '5/8 as a decimal?', answer: 0.625 },
      { type: 'num', prompt: '3 + 4/10 + 6/1000 as a decimal?', answer: 3.406 },
      { type: 'tf', prompt: '11/40 is a decimal fraction.', answer: true },
      { type: 'tf', prompt: '1/12 is a decimal fraction.', answer: false },
    ],
  },
  'g7-math-algebra/orthogonal': {
    title: 'Orthogonal System and Coordinates',
    rules: [
      { title: 'The system', points: ['Two *perpendicular* graduated axes cross at the origin O: the *x-axis* (abscissa) and the *y-axis* (ordinate).', 'A point is written A(x ; y): x first, then y.'] },
      { title: 'Quadrants', points: ['I: x > 0, y > 0. II: x < 0, y > 0. III: x < 0, y < 0. IV: x > 0, y < 0.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'In B(−3 ; 5), the abscissa is…', options: ['−3', '5'], answer: 0 },
      { type: 'mcq', prompt: 'C(4 ; −2) is in quadrant…', options: ['I', 'II', 'III', 'IV'], answer: 3 },
      { type: 'mcq', prompt: 'D(−1 ; −6) is in quadrant…', options: ['I', 'II', 'III', 'IV'], answer: 2 },
      { type: 'tf', prompt: 'A point on the x-axis has ordinate 0.', answer: true },
      { type: 'num', prompt: 'The origin O has coordinates (0 ; ?)', answer: 0 },
      { type: 'mcq', prompt: 'E(0 ; 3) is on…', options: ['the x-axis', 'the y-axis'], answer: 1 },
    ],
  },
  'g7-math-algebra/monomials': {
    title: 'Monomials and Similar Monomials',
    rules: [
      { title: 'Monomial', points: ['A *monomial* is a product of a number (the *coefficient*) and letters: −5x²y.', 'Its *degree* is the sum of the exponents of the letters.'], examples: ['7a³: coefficient 7, degree 3', '−2xy: coefficient −2, degree 2'] },
      { title: 'Similar monomials', points: ['Monomials with the *same letters and the same exponents* are similar. We add them by adding the coefficients.'], examples: ['3x² + 5x² = 8x²', '4ab − 9ab = −5ab'] },
    ],
    questions: [
      { type: 'num', prompt: 'Coefficient of −6x³?', answer: -6 },
      { type: 'num', prompt: 'Degree of 4x²y³?', answer: 5 },
      { type: 'tf', prompt: '3x²y and −7x²y are similar.', answer: true },
      { type: 'tf', prompt: '2a² and 2a³ are similar.', answer: false },
      { type: 'mcq', prompt: '6m + 4m − 3m =', options: ['7m', '13m', '7m³'], answer: 0 },
      { type: 'mcq', prompt: '(2x) × (5x²) =', options: ['10x³', '7x³', '10x²'], answer: 0 },
    ],
  },
  'g7-math-algebra/expressions': {
    title: 'Algebraic Expressions',
    rules: [
      { title: 'Reducing and ordering', points: ['An *algebraic expression* is a sum of monomials.', 'To *reduce* it, group similar monomials. Then order by decreasing degree.'], examples: ['3x² + 2x − x² + 5 − 7x = 2x² − 5x + 5'] },
      { title: 'Removing brackets', points: ['+(a − b) = a − b; −(a − b) = −a + b; k(a + b) = ka + kb'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Reduce 4x + 3 − x + 2.', options: ['3x + 5', '5x + 5', '3x + 1'], answer: 0 },
      { type: 'mcq', prompt: '−(2a − 7) =', options: ['−2a − 7', '−2a + 7', '2a + 7'], answer: 1 },
      { type: 'mcq', prompt: '3(x − 4) =', options: ['3x − 4', '3x − 12', 'x − 12'], answer: 1 },
      { type: 'num', prompt: 'x = 2. Value of x² − 3x + 5?', answer: 3 },
      { type: 'num', prompt: 'a = −1. Value of 2a² + a?', answer: 1 },
      { type: 'mcq', prompt: 'Reduce 5y² − 2y + y² + 4y.', options: ['6y² + 2y', '4y² + 2y', '6y² − 6y'], answer: 0 },
    ],
  },
  'g7-math-algebra/equations': {
    title: 'First-Degree Equations ax = b',
    rules: [
      { title: 'Solving', points: ['We can add or subtract the same number on both sides.', 'We can multiply or divide both sides by the same non-zero number.', 'Get the form ax = b, then x = b/a.'], examples: ['3x + 4 = 19 → 3x = 15 → x = 5', '2x − 7 = x + 1 → x = 8'] },
      { title: 'Checking', points: ['Replace x by the solution in both sides: they must be equal.'] },
    ],
    questions: [
      { type: 'num', prompt: 'Solve 5x = 35.', answer: 7 },
      { type: 'num', prompt: 'Solve x + 9 = 4.', answer: -5 },
      { type: 'num', prompt: 'Solve 4x − 3 = 21.', answer: 6 },
      { type: 'num', prompt: 'Solve 3x + 2 = x + 10.', answer: 4 },
      { type: 'num', prompt: 'Solve −2x = 9.', answer: -4.5 },
      { type: 'num', prompt: 'Three times a number plus 5 equals 26. The number?', answer: 7 },
    ],
  },
  'g7-math-proportion/statistics': {
    title: 'Statistical Reports',
    rules: [
      { title: 'Vocabulary', points: ['The *population* is the group studied; each member is an *individual*.', 'The *character* is what we study (e.g. favourite sport).', 'The *frequency* of a value is how many times it appears. Relative frequency = frequency ÷ total.'] },
      { title: 'Graphs', points: ['Bar graph, line graph, pie chart.'] },
    ],
    questions: [
      { type: 'num', prompt: '30 pupils: 12 like football. Frequency of "football"?', answer: 12 },
      { type: 'num', prompt: '30 pupils: 12 like football. Relative frequency as a decimal?', answer: 0.4 },
      { type: 'num', prompt: 'Relative frequency 0.25 as a percent?', answer: 25, unit: '%' },
      { type: 'mcq', prompt: 'In a survey of Grade 7 pupils about their favourite fruit, the character is…', options: ['the Grade 7 pupils', 'the favourite fruit'], answer: 1 },
      { type: 'num', prompt: 'Frequencies 5, 8, 7. Total number of individuals?', answer: 20 },
      { type: 'tf', prompt: 'The sum of all relative frequencies is 1.', answer: true },
    ],
  },
  'g7-math-angles/euclid': {
    title: 'The Euclidean Postulate',
    rules: [
      { title: 'One parallel only', points: ['Through a point outside a line, there is *one and only one* line parallel to it.'] },
      { title: 'Consequences', points: ['Two lines parallel to the same line are parallel to each other.', 'If a line is perpendicular to one of two parallel lines, it is perpendicular to the other.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'Through a point outside a line we can draw two different parallels to it.', answer: false },
      { type: 'tf', prompt: '(d1) ∥ (d) and (d2) ∥ (d), so (d1) ∥ (d2).', answer: true },
      { type: 'tf', prompt: '(d1) ∥ (d2) and (L) ⟂ (d1), so (L) ⟂ (d2).', answer: true },
      { type: 'mcq', prompt: 'How many parallels to (d) pass through a point A not on (d)?', options: ['0', '1', 'infinitely many'], answer: 1 },
      { type: 'mcq', prompt: 'Two lines perpendicular to the same line are…', options: ['parallel', 'perpendicular', 'equal'], answer: 0 },
      { type: 'tf', prompt: 'Two different parallel lines have a common point.', answer: false },
    ],
  },
  'g7-math-angles/perp-bisector': {
    title: 'Perpendicular Bisector of a Segment',
    rules: [
      { title: 'Characteristic property', points: ['A point is on the perpendicular bisector of [AB] *if and only if* it is equidistant from A and B: MA = MB.'] },
      { title: 'In a triangle', points: ['The three perpendicular bisectors meet at one point, the centre of the *circumscribed circle*.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'If MA = MB, M is on the perpendicular bisector of [AB].', answer: true },
      { type: 'num', prompt: 'N is on the perpendicular bisector of [EF]; NE = 5.5 cm. NF = ?', answer: 5.5, unit: 'cm' },
      { type: 'mcq', prompt: 'The perpendicular bisectors of a triangle meet at the centre of the…', options: ['circumscribed circle', 'inscribed circle'], answer: 0 },
      { type: 'tf', prompt: 'The midpoint of [AB] is on its perpendicular bisector.', answer: true },
      { type: 'num', prompt: 'O is the centre of the circumscribed circle of ABC and OA = 4 cm. OC = ?', answer: 4, unit: 'cm' },
      { type: 'mcq', prompt: 'Points equidistant from A and B form…', options: ['the perpendicular bisector of [AB]', 'a circle of centre A'], answer: 0 },
    ],
  },
  'g7-math-angles/angle-bisector': {
    title: 'Bisector of an Angle',
    rules: [
      { title: 'Characteristic property', points: ['A point inside an angle is on its bisector *if and only if* it is equidistant from the two sides.'] },
      { title: 'In a triangle', points: ['The three angle bisectors meet at the centre of the *inscribed circle*.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'A point on the bisector of ∠xOy is equidistant from [Ox) and [Oy).', answer: true },
      { type: 'num', prompt: 'The bisector of an angle of 110° makes angles of…', answer: 55, unit: '°' },
      { type: 'mcq', prompt: 'The angle bisectors of a triangle meet at the centre of the…', options: ['inscribed circle', 'circumscribed circle'], answer: 0 },
      { type: 'num', prompt: 'P is on the bisector; its distance to one side is 3 cm. Distance to the other side?', answer: 3, unit: 'cm' },
      { type: 'tf', prompt: 'The inscribed circle touches the three sides of the triangle.', answer: true },
      { type: 'num', prompt: 'The two angles made by a bisector are 36° each. The angle?', answer: 72, unit: '°' },
    ],
  },
  'g7-math-angles/loci': {
    title: 'Fixed Points and Variable Points',
    rules: [
      { title: 'Locus of a point', points: ['When a point *moves* following a rule, the set of its positions is its *locus*.', 'Points at a fixed distance r from a fixed point O → a *circle* of centre O, radius r.', 'Points equidistant from A and B → the *perpendicular bisector* of [AB].', 'Points at a distance d from a line → *two parallel lines*.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Points 3 cm from a fixed point O form…', options: ['a circle', 'a line', 'a square'], answer: 0 },
      { type: 'mcq', prompt: 'Points equidistant from A and B form…', options: ['the perpendicular bisector of [AB]', 'the circle with diameter [AB]'], answer: 0 },
      { type: 'mcq', prompt: 'Points 2 cm from a line (d) form…', options: ['two lines parallel to (d)', 'one circle'], answer: 0 },
      { type: 'tf', prompt: 'The centre of a circle is a fixed point.', answer: true },
      { type: 'num', prompt: 'M moves on a circle of centre O, radius 6 cm. OM = ?', answer: 6, unit: 'cm' },
      { type: 'mcq', prompt: 'Points equidistant from the two sides of an angle (inside it) form…', options: ['its bisector', 'a circle'], answer: 0 },
    ],
  },
};
