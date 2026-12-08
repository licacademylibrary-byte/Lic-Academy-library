import type { Unit } from '../types';

export const g6MathNumbers: Unit = {
  id: 'g6-math-numbers',
  grade: 6,
  subject: 'math',
  title: 'Whole Numbers and Operations',
  summary: 'Place value up to millions, rounding and estimating, the four operations, order of operations with brackets, and word problems.',
  lessons: [
    {
      id: 'place-value',
      title: 'Place Value up to Millions',
      rules: [
        {
          title: 'Classes and places',
          points: [
            'Large numbers are read in *classes* of three digits: *millions*, *thousands* and *units*.',
            'Each class has three places: *hundreds*, *tens* and *units*.',
            'We leave a small space between classes to make numbers easy to read.',
          ],
          examples: ['4 528 316 → 4 millions, 528 thousands, 316 units', 'Read: “four million, five hundred and twenty-eight thousand, three hundred and sixteen”'],
        },
        {
          title: 'Value of a digit',
          points: ['The value of a digit depends on its *place*.', 'A *0* keeps an empty place: 2 040 005 has no hundred thousands, no thousands, no hundreds and no tens.'],
          examples: ['In 3 705 218 the digit 7 is in the hundred thousands place: its value is *700 000*.'],
          tip: 'When you write a number in figures, write every class with 3 digits (except the first one): six million and twelve = 6 000 012.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'In 6 482 159, what is the value of the digit 8?', options: ['8 000', '80 000', '800 000', '80'], answer: 1, explain: '6 482 159: 6 millions, 4 hundred thousands, 8 ten thousands → 80 000.' },
        { type: 'fill', prompt: 'In 5 913 402, the digit 9 is in the ___ thousands place.', answers: ['hundred', 'hundreds'] },
        { type: 'num', prompt: 'Write in figures (no spaces): two million, forty thousand and five.', answer: 2040005, explain: '2 millions, 040 thousands, 005 units → 2 040 005.' },
        { type: 'mcq', prompt: 'Which number is “three million, six hundred thousand”?', options: ['3 600 000', '3 060 000', '3 000 600', '36 000 000'], answer: 0 },
        { type: 'order', prompt: 'Order from smallest to greatest.', items: ['908 765', '1 090 000', '1 900 000', '10 900 000'] },
        { type: 'match', prompt: 'Match each number with its value in words.', pairs: [['1 000 000', 'one million'], ['100 000', 'one hundred thousand'], ['10 000', 'ten thousand'], ['1 000', 'one thousand']] },
        { type: 'tf', prompt: '4 000 000 is greater than 999 999.', answer: true, explain: '4 000 000 has 7 digits and 999 999 has only 6.' },
      ],
    },
    {
      id: 'rounding',
      title: 'Rounding and Estimating',
      rules: [
        {
          title: 'How to round',
          points: [
            'Find the place you are rounding to and look at the digit *just to its right*.',
            'If that digit is *0, 1, 2, 3 or 4*, round *down* (keep the digit).',
            'If it is *5, 6, 7, 8 or 9*, round *up* (add 1 to the digit).',
            'All the digits after the rounding place become *0*.',
          ],
          examples: ['47 362 to the nearest thousand → 47 000 (the next digit is 3)', '3 685 to the nearest hundred → 3 700 (the next digit is 8)'],
          tip: 'Rounding up can change several digits: 2 960 to the nearest hundred is 3 000.',
        },
        {
          title: 'Estimating',
          points: ['To *estimate* a result, round the numbers first, then calculate.', 'An estimate helps you check that an exact answer makes sense.'],
          examples: ['398 + 512 ≈ 400 + 500 = *900* (exact: 910)'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'Round 5 748 to the nearest hundred.', answer: 5700 },
        { type: 'num', prompt: 'Round 23 501 to the nearest thousand.', answer: 24000 },
        { type: 'num', prompt: 'Round 1 496 to the nearest ten.', answer: 1500, explain: 'The digit after the tens is 6, so 149 tens become 150 tens = 1 500.' },
        { type: 'mcq', prompt: 'Round 3 482 615 to the nearest million.', options: ['3 000 000', '3 500 000', '4 000 000', '3 480 000'], answer: 0, explain: 'The digit after the millions is 4, so we round down.' },
        { type: 'tf', prompt: '6 950 rounded to the nearest hundred is 7 000.', answer: true, explain: 'The tens digit is 5, so we round up: 69 hundreds become 70 hundreds = 7 000.' },
        { type: 'mcq', prompt: 'Which is the best estimate of 412 + 289?', options: ['about 500', 'about 600', 'about 700', 'about 800'], answer: 2, explain: '412 ≈ 400 and 289 ≈ 300, so the sum is about 700.' },
      ],
    },
    {
      id: 'add-subtract',
      title: 'Adding and Subtracting Whole Numbers',
      rules: [
        {
          title: 'Adding',
          points: ['Write the numbers in columns: *units under units*, tens under tens…', 'Add from right to left and *carry* when a column is 10 or more.', 'The result is called the *sum*. The order of the numbers does not change the sum.'],
          examples: ['4 586 + 2 739 = *7 325*'],
        },
        {
          title: 'Subtracting',
          points: ['Write the larger number on top and subtract column by column, from right to left.', '*Borrow* from the next column when the top digit is too small.', 'The result is called the *difference*.'],
          examples: ['8 002 − 3 457 = *4 545*'],
          tip: 'Check a subtraction with an addition: 4 545 + 3 457 = 8 002 ✓',
        },
      ],
      questions: [
        { type: 'num', prompt: '3 674 + 2 958 = ?', answer: 6632 },
        { type: 'num', prompt: '9 003 − 4 286 = ?', answer: 4717, explain: 'Borrow across the zeros: 9 003 − 4 286 = 4 717. Check: 4 717 + 4 286 = 9 003.' },
        { type: 'num', prompt: '35 680 + 4 925 + 120 = ?', answer: 40725 },
        { type: 'fill', prompt: 'In 120 − 45 = 75, the number 75 is called the ___.', answers: ['difference'] },
        { type: 'mcq', prompt: 'Which calculation checks that 932 − 578 = 354?', options: ['354 + 578', '932 + 578', '578 − 354', '932 + 354'], answer: 0 },
        { type: 'num', prompt: 'A school in Saida has 1 248 students. 573 of them are girls. How many boys are there?', answer: 675 },
        { type: 'tf', prompt: '50 − 20 gives the same result as 20 − 50.', answer: false, explain: 'For subtraction the order matters. With whole numbers we can only take 20 away from 50.' },
      ],
    },
    {
      id: 'multiply-divide',
      title: 'Multiplying and Dividing',
      rules: [
        {
          title: 'Multiplying',
          points: [
            'The result of a multiplication is the *product*.',
            'To multiply by *10, 100, 1 000*, write *1, 2 or 3 zeros* at the end of the number.',
            'For a two-digit multiplier, multiply by the units, then by the tens, and add the two lines.',
          ],
          examples: ['58 × 100 = 5 800', '346 × 27 = 346 × 7 + 346 × 20 = 2 422 + 6 920 = *9 342*'],
        },
        {
          title: 'Dividing (Euclidean division)',
          points: [
            'dividend = divisor × quotient + remainder',
            'The *remainder* is always *smaller than the divisor*.',
            'When the remainder is 0, the division is *exact*.',
          ],
          examples: ['95 ÷ 7: 95 = 7 × 13 + 4 → quotient *13*, remainder *4*', '864 ÷ 6 = *144* (exact)'],
          tip: 'Any number × 0 = 0, and we can never divide by 0.',
        },
      ],
      questions: [
        { type: 'num', prompt: '237 × 34 = ?', answer: 8058, explain: '237 × 4 = 948 and 237 × 30 = 7 110; 948 + 7 110 = 8 058.' },
        { type: 'num', prompt: '76 × 1 000 = ?', answer: 76000 },
        { type: 'num', prompt: '738 ÷ 6 = ?', answer: 123 },
        { type: 'mcq', prompt: 'Divide 89 by 6. What are the quotient and the remainder?', options: ['quotient 14, remainder 5', 'quotient 14, remainder 3', 'quotient 13, remainder 11', 'quotient 15, remainder 1'], answer: 0, explain: '89 = 6 × 14 + 5. “13 remainder 11” is wrong because the remainder must be smaller than 6.' },
        { type: 'num', prompt: 'A shop receives 24 boxes of 36 oranges. How many oranges is that?', answer: 864 },
        { type: 'num', prompt: '250 chairs are put in rows of 12. How many full rows are there?', answer: 20, explain: '250 = 12 × 20 + 10: 20 full rows and 10 chairs left over.' },
        { type: 'tf', prompt: 'In a division, the remainder can be equal to the divisor.', answer: false, explain: 'The remainder is always smaller than the divisor; otherwise we could divide once more.' },
      ],
    },
    {
      id: 'order-of-operations',
      title: 'Order of Operations and Word Problems',
      rules: [
        {
          title: 'Priority rules',
          points: ['1. Calculate what is inside the *brackets* first.', '2. Then do *× and ÷*, from left to right.', '3. Then do *+ and −*, from left to right.'],
          examples: ['20 − 4 × 3 = 20 − 12 = *8*', '(20 − 4) × 3 = 16 × 3 = *48*', '36 ÷ 4 × 3 = 9 × 3 = *27*'],
          tip: 'Do not simply work from left to right: in 7 + 5 × 4, the multiplication comes first.',
        },
        {
          title: 'Solving a word problem',
          points: ['Read carefully and find the *question*.', 'Choose the operations and write *one calculation* (use brackets if needed).', 'Calculate, then check that the answer makes sense and write it with its unit.'],
          examples: ['Rami buys 3 notebooks at $4 each and a pen at $2. Total: 3 × 4 + 2 = *$14*'],
        },
      ],
      questions: [
        { type: 'num', prompt: '7 + 5 × 4 = ?', answer: 27 },
        { type: 'num', prompt: '(7 + 5) × 4 = ?', answer: 48 },
        { type: 'num', prompt: '60 ÷ (12 − 2) = ?', answer: 6 },
        { type: 'num', prompt: '48 ÷ 6 × 2 = ?', answer: 16, explain: '× and ÷ are done from left to right: 48 ÷ 6 = 8, then 8 × 2 = 16.' },
        { type: 'mcq', prompt: 'Which calculation equals 30?', options: ['5 + 5 × 3', '(5 + 5) × 3', '5 × 5 + 3', '5 + 5 + 3'], answer: 1 },
        { type: 'order', prompt: 'Put the steps for 3 × (8 − 2) + 4 in order.', items: ['8 − 2 = 6', '3 × 6 = 18', '18 + 4 = 22'] },
        { type: 'num', prompt: 'Lina buys 3 notebooks at $4 each and a pen at $2. She pays with a $20 note. How much change does she get?', answer: 6, unit: '$', explain: '20 − (3 × 4 + 2) = 20 − 14 = 6.' },
      ],
    },
  ],
};
