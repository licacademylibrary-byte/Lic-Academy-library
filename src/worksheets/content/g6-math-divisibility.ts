import type { Unit } from '../types';

export const g6MathDivisibility: Unit = {
  id: 'g6-math-divisibility',
  grade: 6,
  subject: 'math',
  title: 'Divisibility',
  summary: 'Multiples and divisors, the divisibility rules for 2, 3, 5, 9 and 10, prime numbers, and the LCM and GCD of small numbers.',
  lessons: [
    {
      id: 'multiples',
      title: 'Multiples',
      rules: [
        {
          title: 'What is a multiple?',
          points: ['A *multiple* of a number is that number times a whole number.', 'The multiples of 6 are 6 × 0, 6 × 1, 6 × 2… = *0, 6, 12, 18, 24…*', 'A number has *infinitely many* multiples: the list never ends.'],
          examples: ['42 is a multiple of 7 because 42 = 7 × 6.'],
        },
        {
          title: 'Useful facts',
          points: ['*0* is a multiple of every number (n × 0 = 0).', 'Every number is a multiple of *1* and of *itself*.', 'To test if a is a multiple of b, divide a by b: the remainder must be *0*.'],
          examples: ['50 ÷ 4 = 12 remainder 2 → 50 is *not* a multiple of 4.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which number is a multiple of 7?', options: ['27', '42', '52', '17'], answer: 1 },
        { type: 'fill', prompt: 'The next multiple of 9 after 36 is ___.', answers: ['45'] },
        { type: 'tf', prompt: '0 is a multiple of 5.', answer: true, explain: '5 × 0 = 0, so 0 is a multiple of every number.' },
        { type: 'sort', prompt: 'Is it a multiple of 4?', groups: ['Multiple of 4', 'Not a multiple of 4'], items: [['28', 0], ['34', 1], ['40', 0], ['50', 1], ['64', 0], ['18', 1]] },
        { type: 'num', prompt: 'How many multiples of 8 are there between 1 and 50?', answer: 6, explain: '8, 16, 24, 32, 40 and 48: six multiples.' },
        { type: 'num', prompt: 'What is the smallest multiple of 12 that is greater than 100?', answer: 108, explain: '12 × 8 = 96 is too small; 12 × 9 = 108.' },
      ],
    },
    {
      id: 'divisors',
      title: 'Divisors',
      rules: [
        {
          title: 'What is a divisor?',
          points: ['b is a *divisor* of a when a ÷ b has *remainder 0*.', 'Saying “a is a multiple of b” is the same as saying “b is a divisor of a”.'],
          examples: ['56 = 8 × 7, so 8 and 7 are divisors of 56, and 56 is a multiple of 8 and of 7.'],
        },
        {
          title: 'Listing all the divisors',
          points: ['Look for *pairs* of numbers whose product is the number, starting from 1.', 'Stop when the pairs start to repeat.', '*1* is a divisor of every number, and every number is a divisor of *itself*.'],
          examples: ['18 = 1 × 18 = 2 × 9 = 3 × 6 → divisors of 18: *1, 2, 3, 6, 9, 18*'],
          tip: 'Do not forget 1 and the number itself in the list.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which number is a divisor of 45?', options: ['6', '9', '4', '7'], answer: 1 },
        { type: 'num', prompt: 'How many divisors does 12 have?', answer: 6, explain: '12 = 1 × 12 = 2 × 6 = 3 × 4 → 1, 2, 3, 4, 6, 12.' },
        { type: 'fill', prompt: '8 is a divisor of 56 because 56 = 8 × ___.', answers: ['7'] },
        { type: 'match', prompt: 'Match each number with the list of its divisors.', pairs: [['10', '1, 2, 5, 10'], ['9', '1, 3, 9'], ['15', '1, 3, 5, 15'], ['16', '1, 2, 4, 8, 16']] },
        { type: 'tf', prompt: '4 is a divisor of 30.', answer: false, explain: '30 = 4 × 7 + 2: the remainder is not 0.' },
        { type: 'tf', prompt: 'Every number is a divisor of itself.', answer: true },
      ],
    },
    {
      id: 'divisibility-rules',
      title: 'Divisibility Rules',
      rules: [
        {
          title: 'Look at the last digit',
          points: ['Divisible by *2*: the last digit is *0, 2, 4, 6 or 8* (an even number).', 'Divisible by *5*: the last digit is *0 or 5*.', 'Divisible by *10*: the last digit is *0*.'],
          examples: ['7 530 → divisible by 2, 5 and 10', '2 005 → divisible by 5, not by 2 or 10'],
        },
        {
          title: 'Add the digits',
          points: ['Divisible by *3*: the *sum of the digits* is a multiple of 3.', 'Divisible by *9*: the *sum of the digits* is a multiple of 9.'],
          examples: ['1 233: 1 + 2 + 3 + 3 = 9 → divisible by 3 and by 9', '222: 2 + 2 + 2 = 6 → divisible by 3, not by 9'],
          tip: 'A number divisible by 9 is always divisible by 3, but not the other way round (12 is divisible by 3, not by 9).',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Is the number divisible by 3?', groups: ['Divisible by 3', 'Not divisible by 3'], items: [['222', 0], ['415', 1], ['1 233', 0], ['802', 1], ['5 001', 0], ['1 000', 1]] },
        { type: 'mcq', prompt: 'Which number is divisible by 9?', options: ['3 105', '4 123', '5 552', '7 015'], answer: 0, explain: '3 + 1 + 0 + 5 = 9, a multiple of 9.' },
        { type: 'mcq', prompt: 'Which number is divisible by 5 but NOT by 10?', options: ['340', '2 005', '1 000', '478'], answer: 1 },
        { type: 'tf', prompt: '7 530 is divisible by 2, by 5 and by 10.', answer: true },
        { type: 'fill', prompt: '52★ is divisible by 9. The missing digit ★ is ___.', answers: ['2'], explain: '5 + 2 + ★ must be 9 or 18: ★ = 2 (★ = 11 is not a digit).' },
        { type: 'tf', prompt: 'Every number divisible by 3 is also divisible by 9.', answer: false, explain: '12 is divisible by 3 but not by 9.' },
        { type: 'match', prompt: 'Match each rule with its test.', pairs: [['Divisible by 2', 'the last digit is even'], ['Divisible by 5', 'the last digit is 0 or 5'], ['Divisible by 10', 'the last digit is 0'], ['Divisible by 9', 'the sum of the digits is a multiple of 9']] },
      ],
    },
    {
      id: 'prime-numbers',
      title: 'Prime Numbers',
      rules: [
        {
          title: 'Prime and composite',
          points: [
            'A *prime number* has *exactly two* divisors: 1 and itself.',
            'A number with more than two divisors is *composite*.',
            '*1 is not prime* (it has only one divisor). *2* is the only even prime.',
          ],
          examples: ['13 is prime: its divisors are 1 and 13.', '21 is composite: 21 = 3 × 7.'],
        },
        {
          title: 'Primes to remember',
          points: ['The prime numbers less than 30: *2, 3, 5, 7, 11, 13, 17, 19, 23, 29*.', 'To test a number, try to divide it by 2, 3, 5, 7… using the divisibility rules.'],
          examples: ['51: 5 + 1 = 6 → divisible by 3 → 51 = 3 × 17, not prime.'],
          tip: 'An odd number is not always prime: 9, 15, 21, 27… are composite.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Prime or not prime?', groups: ['Prime', 'Not prime'], items: [['2', 0], ['9', 1], ['13', 0], ['21', 1], ['29', 0], ['1', 1], ['51', 1]] },
        { type: 'tf', prompt: '1 is a prime number.', answer: false, explain: 'A prime has exactly two divisors; 1 has only one.' },
        { type: 'mcq', prompt: 'How many prime numbers are less than 20?', options: ['7', '8', '9', '10'], answer: 1, explain: '2, 3, 5, 7, 11, 13, 17, 19.' },
        { type: 'mcq', prompt: 'Which number is NOT prime?', options: ['31', '37', '39', '41'], answer: 2, explain: '39 = 3 × 13.' },
        { type: 'fill', prompt: 'The only even prime number is ___.', answers: ['2', 'two'] },
        { type: 'num', prompt: 'What is the smallest prime number greater than 50?', answer: 53, explain: '51 = 3 × 17 and 52 is even, but 53 has only the divisors 1 and 53.' },
      ],
    },
    {
      id: 'lcm-gcd',
      title: 'LCM and GCD',
      rules: [
        {
          title: 'GCD: greatest common divisor',
          points: ['List the divisors of each number and take the *greatest* one they have in common.', 'If the GCD is 1, the numbers are *coprime*.'],
          examples: ['Divisors of 12: 1, 2, 3, 4, *6*, 12 · Divisors of 18: 1, 2, 3, *6*, 9, 18 → GCD(12, 18) = *6*'],
        },
        {
          title: 'LCM: least common multiple',
          points: ['List the multiples of the *greater* number (not 0) until you find one that is also a multiple of the other.'],
          examples: ['Multiples of 6: 6, *12*… 12 is a multiple of 4 → LCM(4, 6) = *12*'],
          tip: 'Sharing into equal groups → GCD. Things that happen together again → LCM.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Find GCD(24, 36).', answer: 12 },
        { type: 'num', prompt: 'Find LCM(6, 8).', answer: 24, explain: 'Multiples of 8: 8, 16, 24. 24 is the first one that is also a multiple of 6.' },
        { type: 'num', prompt: 'Find GCD(15, 28).', answer: 1, explain: '15: 1, 3, 5, 15 · 28: 1, 2, 4, 7, 14, 28. Only 1 is common: they are coprime.' },
        { type: 'num', prompt: 'Find LCM(5, 7).', answer: 35 },
        { type: 'mcq', prompt: 'Which list gives all the common divisors of 20 and 30?', options: ['1, 2, 5, 10', '1, 2, 3, 5', '2, 5, 10, 20', '1, 5, 10, 15'], answer: 0 },
        { type: 'num', prompt: 'Lina has 18 red beads and 24 blue beads. She makes identical bags using all the beads. What is the greatest number of bags she can make?', answer: 6, explain: 'GCD(18, 24) = 6: 6 bags, each with 3 red and 4 blue beads.' },
        { type: 'num', prompt: 'In Byblos, one bus leaves every 15 minutes and another every 20 minutes. Both leave at 8:00. After how many minutes do they next leave together?', answer: 60, unit: 'min', explain: 'LCM(15, 20) = 60.' },
      ],
    },
  ],
};
