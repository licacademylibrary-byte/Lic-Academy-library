import type { Unit } from '../types';

export const g8MathPowersRoots: Unit = {
  id: 'g8-math-powers-roots',
  grade: 8,
  subject: 'math',
  title: 'Powers, Scientific Notation and Square Roots',
  summary: 'Negative and zero exponents, the rules of powers, powers of 10, scientific notation, and calculating with square roots.',
  lessons: [
    {
      id: 'negative-exponents',
      title: 'Powers with Integer Exponents',
      rules: [
        {
          title: 'Zero and negative exponents',
          points: [
            'For any a ≠ 0: *a⁰ = 1*.',
            'For any a ≠ 0 and any whole number n: *a⁻ⁿ = 1/aⁿ*. A negative exponent means “one over”.',
            'In particular *a⁻¹ = 1/a*: it is the *inverse* of a.',
          ],
          examples: ['2⁻³ = 1/2³ = *1/8*', '5⁻¹ = *1/5*', '(−4)⁻² = 1/(−4)² = *1/16*', '(2/3)⁻¹ = *3/2*'],
          tip: 'A negative exponent does not make the number negative: 2⁻³ = 1/8, not −8.',
        },
        {
          title: 'Sign of a power',
          points: [
            'A positive base always gives a positive power.',
            'A negative base gives a positive power for an *even* exponent and a negative power for an *odd* exponent.',
          ],
          examples: ['(−2)⁻² = 1/4 (positive) · (−2)⁻³ = −1/8 (negative)'],
        },
      ],
      questions: [
        { type: 'num', prompt: '2⁻³ = ? (give a fraction or a decimal)', answer: 1 / 8, explain: '2⁻³ = 1/2³ = 1/8 = 0.125.' },
        { type: 'num', prompt: '7⁰ = ?', answer: 1 },
        { type: 'mcq', prompt: 'Which is equal to 3⁻²?', options: ['−9', '−6', '1/9', '1/6'], answer: 2, explain: '3⁻² = 1/3² = 1/9. A negative exponent does not give a negative number.' },
        { type: 'num', prompt: '(−5)⁻¹ = ? (give a fraction or a decimal)', answer: -1 / 5 },
        { type: 'tf', prompt: '10⁻¹ = 0.1', answer: true },
        { type: 'sort', prompt: 'Is the value positive or negative?', groups: ['Positive', 'Negative'], items: [['(−3)⁻²', 0], ['(−3)⁻³', 1], ['4⁻⁵', 0], ['−2⁴', 1], ['(−1)⁶', 0], ['(−7)¹', 1]] },
        { type: 'match', prompt: 'Match each power with its value.', pairs: [['4⁻¹', '1/4'], ['2⁻³', '1/8'], ['(1/2)⁻¹', '2'], ['5⁰', '1']], explain: '4⁻¹ = 1/4; 2⁻³ = 1/8; (1/2)⁻¹ = 2; 5⁰ = 1.' },
      ],
    },
    {
      id: 'rules-of-powers',
      title: 'Rules for Calculating with Powers',
      rules: [
        {
          title: 'Same base',
          points: [
            'Product: *aᵐ × aⁿ = aᵐ⁺ⁿ* (add the exponents).',
            'Quotient: *aᵐ ÷ aⁿ = aᵐ⁻ⁿ* (subtract the exponents), a ≠ 0.',
            'Power of a power: *(aᵐ)ⁿ = aᵐˣⁿ* (multiply the exponents).',
          ],
          examples: ['2⁵ × 2⁻³ = 2⁵⁺⁽⁻³⁾ = *2²*', '7³ ÷ 7⁵ = 7³⁻⁵ = *7⁻²*', '(3⁻²)⁴ = *3⁻⁸*'],
        },
        {
          title: 'Same exponent',
          points: ['Power of a product: *(ab)ⁿ = aⁿbⁿ*.', 'Power of a quotient: *(a/b)ⁿ = aⁿ/bⁿ*, b ≠ 0.'],
          examples: ['(2x)³ = *8x³*', '(3/5)² = *9/25*', '2⁴ × 5⁴ = (2 × 5)⁴ = *10⁴*'],
          tip: 'There is no rule for a sum: 2³ + 2⁴ is NOT 2⁷ (8 + 16 = 24, but 2⁷ = 128).',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Write 5⁴ × 5⁻⁶ as a single power.', options: ['5⁻²', '5¹⁰', '5⁻²⁴', '25⁻²'], answer: 0 },
        { type: 'mcq', prompt: 'Write 2³ ÷ 2⁻⁴ as a single power.', options: ['2⁻¹', '2⁷', '2⁻⁷', '2¹²'], answer: 1, explain: '3 − (−4) = 3 + 4 = 7.' },
        { type: 'mcq', prompt: 'Write (10⁻²)³ as a single power.', options: ['10¹', '10⁻⁵', '10⁻⁶', '10⁶'], answer: 2 },
        { type: 'num', prompt: '4³ × 4⁻³ = ?', answer: 1, explain: '4³⁺⁽⁻³⁾ = 4⁰ = 1.' },
        { type: 'tf', prompt: '3² + 3³ = 3⁵', answer: false, explain: '9 + 27 = 36, but 3⁵ = 243. The product rule does not work for sums.' },
        { type: 'num', prompt: 'Calculate 2⁵ × 5⁵ (use the “same exponent” rule).', answer: 100000, explain: '2⁵ × 5⁵ = (2 × 5)⁵ = 10⁵ = 100 000.' },
        { type: 'mcq', prompt: 'Simplify (3a)².', options: ['3a²', '6a²', '9a²', '9a'], answer: 2 },
      ],
    },
    {
      id: 'powers-of-ten',
      title: 'Powers of 10 with Negative Exponents',
      rules: [
        {
          title: 'Negative powers of 10',
          points: [
            '*10⁻ⁿ = 0.00…01* with the digit 1 in the n-th decimal place.',
            '10⁻¹ = 0.1 · 10⁻² = 0.01 · 10⁻³ = 0.001 · 10⁻⁶ = 0.000 001.',
          ],
        },
        {
          title: 'Multiplying by a power of 10',
          points: [
            'Multiplying by *10ⁿ* moves the decimal point *n places to the right*.',
            'Multiplying by *10⁻ⁿ* moves the decimal point *n places to the left* (it is the same as dividing by 10ⁿ).',
          ],
          examples: ['3.7 × 10³ = *3 700*', '45 × 10⁻² = *0.45*', '0.8 × 10⁻³ = *0.000 8*'],
        },
        {
          title: 'Prefixes in science',
          points: ['kilo = 10³ · milli = 10⁻³ · micro = 10⁻⁶ · nano = 10⁻⁹.'],
          examples: ['1 mm = 10⁻³ m', '1 km = 10³ m'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'Write 10⁻³ as a decimal.', answer: 0.001 },
        { type: 'num', prompt: '6.2 × 10⁴ = ?', answer: 62000 },
        { type: 'num', prompt: '25 × 10⁻³ = ?', answer: 0.025, explain: 'Move the decimal point 3 places to the left: 25 → 0.025.' },
        { type: 'mcq', prompt: '0.000 01 = ?', options: ['10⁻⁴', '10⁻⁵', '10⁵', '10⁻⁶'], answer: 1, explain: 'The digit 1 is in the 5th decimal place.' },
        { type: 'match', prompt: 'Match each prefix with its power of 10.', pairs: [['kilo (k)', '10³'], ['milli (m)', '10⁻³'], ['micro (µ)', '10⁻⁶'], ['nano (n)', '10⁻⁹']] },
        { type: 'tf', prompt: 'Multiplying a number by 10⁻² is the same as dividing it by 100.', answer: true },
      ],
    },
    {
      id: 'scientific-notation',
      title: 'Scientific Notation',
      rules: [
        {
          title: 'Definition',
          points: [
            'A number is in *scientific notation* when it is written *a × 10ⁿ* where *1 ≤ a < 10* (one non-zero digit before the decimal point) and n is an integer.',
            'Big numbers have a positive exponent; small numbers (less than 1) have a negative exponent.',
          ],
          examples: ['384 000 km = *3.84 × 10⁵* km', '0.000 72 = *7.2 × 10⁻⁴*'],
          tip: '45 × 10³ is NOT in scientific notation because 45 ≥ 10. Write 4.5 × 10⁴.',
        },
        {
          title: 'Calculating',
          points: ['Multiply the numbers together and the powers of 10 together, then fix the result so that 1 ≤ a < 10.'],
          examples: ['(3 × 10⁴) × (5 × 10⁻⁷) = 15 × 10⁻³ = *1.5 × 10⁻²*', '(8 × 10⁶) ÷ (2 × 10²) = *4 × 10⁴*'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Is the number written in scientific notation?', groups: ['Scientific notation', 'Not scientific notation'], items: [['2.5 × 10⁸', 0], ['9.01 × 10⁻³', 0], ['1 × 10⁶', 0], ['25 × 10⁷', 1], ['0.4 × 10⁻²', 1], ['10.2 × 10³', 1]] },
        { type: 'mcq', prompt: 'Write 56 000 000 in scientific notation.', options: ['56 × 10⁶', '5.6 × 10⁷', '5.6 × 10⁶', '0.56 × 10⁸'], answer: 1 },
        { type: 'mcq', prompt: 'Write 0.003 in scientific notation.', options: ['3 × 10⁻³', '3 × 10³', '0.3 × 10⁻²', '3 × 10⁻²'], answer: 0 },
        { type: 'num', prompt: 'The thickness of a hair is about 8 × 10⁻⁵ m. Write it in metres as a decimal.', answer: 0.00008, unit: 'm' },
        { type: 'num', prompt: 'In 4.2 × 10ⁿ = 0.000 42, what is n?', answer: -4 },
        { type: 'mcq', prompt: '(2 × 10³) × (4 × 10⁵) = ?', options: ['8 × 10⁸', '8 × 10¹⁵', '6 × 10⁸', '8 × 10²'], answer: 0 },
        { type: 'mcq', prompt: '(6 × 10⁴) × (5 × 10⁻²) in scientific notation is…', options: ['30 × 10²', '3 × 10³', '3 × 10²', '3 × 10⁻⁸'], answer: 1, explain: '6 × 5 = 30 and 10⁴ × 10⁻² = 10². 30 × 10² = 3 × 10¹ × 10² = 3 × 10³.' },
      ],
    },
    {
      id: 'square-roots',
      title: 'Calculating with Square Roots',
      rules: [
        {
          title: 'Definition',
          points: [
            'For a ≥ 0, *√a* is the positive number whose square is a: (√a)² = a.',
            'The square root of a negative number does not exist.',
            '√a² = a when a ≥ 0. Some roots are whole numbers (√49 = 7); others, like √2, are not and have infinitely many decimals.',
          ],
          examples: ['√81 = 9 · √0.25 = 0.5 · (√7)² = 7'],
        },
        {
          title: 'Rules (a ≥ 0, b > 0)',
          points: ['*√(a × b) = √a × √b* and *√(a/b) = √a / √b*.', 'There is *no* rule for a sum: √(a + b) ≠ √a + √b.'],
          examples: ['√(4 × 9) = 2 × 3 = 6 · √(16/25) = 4/5', '√9 + √16 = 3 + 4 = 7, but √(9 + 16) = √25 = 5'],
        },
        {
          title: 'Simplifying a square root',
          points: ['Split the number into a *perfect square × another number*, then take the root of the perfect square.'],
          examples: ['√50 = √(25 × 2) = *5√2*', '√12 = √(4 × 3) = *2√3*', '3√2 + 5√2 = *8√2*'],
          tip: 'Only roots of the same number can be added: 2√3 + √3 = 3√3, but √2 + √3 cannot be simplified.',
        },
      ],
      questions: [
        { type: 'num', prompt: '√144 = ?', answer: 12 },
        { type: 'num', prompt: '(√13)² = ?', answer: 13 },
        { type: 'num', prompt: '√(36/49) = ? (give a fraction)', answer: 6 / 7 },
        { type: 'mcq', prompt: 'Simplify √18.', options: ['9√2', '3√2', '2√3', '3√6'], answer: 1, explain: '√18 = √(9 × 2) = 3√2.' },
        { type: 'tf', prompt: '√(16 + 9) = √16 + √9', answer: false, explain: '√25 = 5, but √16 + √9 = 4 + 3 = 7.' },
        { type: 'mcq', prompt: 'Between which two whole numbers is √40?', options: ['4 and 5', '5 and 6', '6 and 7', '20 and 21'], answer: 2, explain: '6² = 36 and 7² = 49, and 36 < 40 < 49.' },
        { type: 'mcq', prompt: 'Simplify 4√5 − √5.', options: ['4', '3√5', '4√0', '3'], answer: 1 },
      ],
    },
  ],
};
