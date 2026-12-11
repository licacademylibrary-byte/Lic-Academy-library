// Grade 5 worksheets (Lebanese CRDP curriculum, English track): English, Mathematics, Sciences.
import type { Unit } from '../types';

export const g5Units: Unit[] = [
  // ── English ──────────────────────────────────────────────────────────────
  {
    id: 'g5-english-tenses',
    grade: 5,
    subject: 'english',
    title: 'Tenses',
    summary: 'The present perfect, the future with will and going to, and mixed tense review.',
    lessons: [
      {
        id: 'present-perfect',
        title: 'The Present Perfect',
        rules: [
          { title: 'Form', points: ['*have / has + past participle*: I have eaten, she has finished.'] },
          { title: 'Use', points: ['Past actions with a result *now*, or with no exact time.', 'Signal words: *already, yet, just, ever, never, since, for*.', '*since* + a point in time (since 2020); *for* + a period (for two years).'], examples: ['I *have* already *done* my homework.', 'She *has lived* in Saida *for* five years.'] },
        ],
        questions: [
          { type: 'fill', prompt: 'We ___ (visit) the Jeita Grotto twice.', answers: ['have visited', "'ve visited"] },
          { type: 'fill', prompt: 'Rami ___ (just / finish) his lunch.', answers: ['has just finished'] },
          { type: 'mcq', prompt: 'I have known her ___ 2019.', options: ['for', 'since'], answer: 1 },
          { type: 'mcq', prompt: 'They have been friends ___ six years.', options: ['for', 'since'], answer: 0 },
          { type: 'mcq', prompt: 'Have you ___ seen snow?', options: ['ever', 'yet', 'since'], answer: 0 },
          { type: 'match', prompt: 'Match the verb with its past participle.', pairs: [['write', 'written'], ['see', 'seen'], ['go', 'gone'], ['eat', 'eaten']] },
        ],
      },
      {
        id: 'future',
        title: 'will and going to',
        rules: [
          { title: 'The future', points: ['*will + base verb*: predictions, promises, quick decisions. — I think it *will rain*. I *will help* you.', '*be going to + base verb*: plans already made, and what we can see coming. — We *are going to visit* Tyre next week. Look at those clouds! It *is going to rain*.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'The phone is ringing. — I ___ answer it!', options: ['will', 'am going to'], answer: 0, explain: 'A quick decision.' },
          { type: 'mcq', prompt: 'We bought the tickets. We ___ fly to Paris in July.', options: ['will', 'are going to'], answer: 1, explain: 'A plan.' },
          { type: 'fill', prompt: 'Be careful! You ___ (fall)! — use going to', answers: ['are going to fall', "'re going to fall"] },
          { type: 'fill', prompt: 'I promise I ___ (not / be) late.', answers: ["won't be", 'will not be'] },
        ],
      },
      {
        id: 'review',
        title: 'Tense Review',
        rules: [
          { title: 'Which tense?', points: ['Present simple: habits. Present continuous: now.', 'Past simple: finished time. Past continuous: in progress in the past.', 'Present perfect: link to now. Future: will / going to.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Yesterday I ___ a great film.', options: ['have seen', 'saw', 'see'], answer: 1 },
          { type: 'mcq', prompt: 'She ___ to the gym every Tuesday.', options: ['goes', 'is going', 'has gone'], answer: 0 },
          { type: 'mcq', prompt: 'I ___ my keys. I can\'t open the door.', options: ['lost', 'have lost', 'lose'], answer: 1 },
          { type: 'mcq', prompt: 'When you called, I ___ a shower.', options: ['had', 'was having', 'have'], answer: 1 },
          { type: 'mcq', prompt: 'Tomorrow it ___ sunny.', options: ['was', 'will be', 'has been'], answer: 1 },
        ],
      },
    ],
  },
  {
    id: 'g5-english-grammar',
    grade: 5,
    subject: 'english',
    title: 'Grammar Tools',
    summary: 'Modal verbs, comparatives with more / most, and relative pronouns.',
    lessons: [
      {
        id: 'modals',
        title: 'can, must, should, may',
        rules: [
          { title: 'Modals', points: ['*can*: ability / permission. *can\'t*: not able.', '*must*: strong obligation. *mustn\'t*: it is forbidden.', '*should*: advice.', '*may / might*: possibility.', 'After a modal: *base verb* (no -s, no to).'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'You ___ wear a seat belt. It is the law.', options: ['must', 'might', 'can'], answer: 0 },
          { type: 'mcq', prompt: 'You look tired. You ___ go to bed early.', options: ['should', 'mustn\'t', 'can\'t'], answer: 0 },
          { type: 'mcq', prompt: 'You ___ use your phone during the exam. It is forbidden.', options: ['mustn\'t', 'should', 'may'], answer: 0 },
          { type: 'tf', prompt: '"She can swims." is correct.', answer: false, explain: 'She can swim.' },
          { type: 'mcq', prompt: 'Take an umbrella. It ___ rain later.', options: ['must', 'might', 'mustn\'t'], answer: 1 },
        ],
      },
      {
        id: 'comparison',
        title: 'more and most',
        rules: [
          { title: 'Long adjectives', points: ['Adjectives of two or more syllables (not ending in -y): *more … than*, *the most …*.'], examples: ['Football is *more popular than* tennis.', 'This is *the most interesting* book.'] },
          { title: 'as … as', points: ['Equal: Rami is *as tall as* Sami.'] },
        ],
        questions: [
          { type: 'fill', prompt: 'A plane is ___ (expensive) than a car.', answers: ['more expensive'] },
          { type: 'fill', prompt: 'Baalbek is one of the ___ (famous) places in Lebanon.', answers: ['most famous'] },
          { type: 'mcq', prompt: 'This exercise is ___ than the last one.', options: ['easier', 'more easy', 'most easy'], answer: 0 },
          { type: 'mcq', prompt: 'My bag is as heavy ___ yours.', options: ['than', 'as', 'like'], answer: 1 },
        ],
      },
      {
        id: 'relatives',
        title: 'who, which, where',
        rules: [
          { title: 'Relative pronouns', points: ['*who* → people.', '*which* → things and animals.', '*where* → places.'], examples: ['The girl *who* won is my cousin.', 'The cake *which* you made is delicious.', 'This is the village *where* I was born.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'A pilot is a person ___ flies planes.', options: ['who', 'which', 'where'], answer: 0 },
          { type: 'mcq', prompt: 'A library is a place ___ you borrow books.', options: ['who', 'which', 'where'], answer: 2 },
          { type: 'mcq', prompt: 'The phone ___ I bought is new.', options: ['who', 'which', 'where'], answer: 1 },
          { type: 'fill', prompt: 'The doctor ___ helped us was kind.', answers: ['who', 'that'] },
        ],
      },
    ],
  },
  {
    id: 'g5-english-skills',
    grade: 5,
    subject: 'english',
    title: 'Language Skills',
    summary: 'Direct and reported speech basics, prefixes and suffixes, and writing a formal letter or email.',
    lessons: [
      {
        id: 'quotation',
        title: 'Direct Speech',
        rules: [
          { title: 'Quotation marks', points: ['Put the exact words inside *quotation marks* “ ”.', 'Start the spoken words with a capital letter.', 'Put a comma, full stop, ? or ! *inside* the closing mark.'], examples: ['Maya said, “I love reading.”', '“Where are you going?” asked Dad.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Which is punctuated correctly?', options: ['Sami said “I am hungry.”', 'Sami said, “I am hungry.”', 'Sami said, I am hungry.'], answer: 1 },
          { type: 'mcq', prompt: 'Which is correct?', options: ['“Can I come”? asked Lina.', '“Can I come?” asked Lina.', '“can I come?” asked Lina.'], answer: 1 },
          { type: 'tf', prompt: 'The spoken words begin with a capital letter.', answer: true },
        ],
      },
      {
        id: 'affixes',
        title: 'Prefixes and Suffixes',
        rules: [
          { title: 'Prefixes (at the start)', points: ['*un-, dis-, im-* = not: unhappy, dislike, impossible.', '*re-* = again: rewrite.', '*pre-* = before: preview.'] },
          { title: 'Suffixes (at the end)', points: ['*-ful* = full of: helpful.', '*-less* = without: careless.', '*-er / -or* = a person who: teacher, actor.'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match the word with its meaning.', pairs: [['reread', 'read again'], ['hopeless', 'without hope'], ['impolite', 'not polite'], ['painter', 'a person who paints']] },
          { type: 'mcq', prompt: 'Add a prefix to make the opposite: ___honest', options: ['un', 'dis', 'im'], answer: 1 },
          { type: 'fill', prompt: 'Full of colour = colour___', answers: ['ful', 'colourful', 'colorful'] },
          { type: 'mcq', prompt: 'The opposite of "possible" is ___', options: ['unpossible', 'impossible', 'dispossible'], answer: 1 },
        ],
      },
      {
        id: 'letter',
        title: 'Writing a Formal Email',
        rules: [
          { title: 'Structure', points: ['*Greeting*: Dear Mr / Ms + surname,', '*Opening*: why you are writing.', '*Body*: details, in paragraphs.', '*Closing*: Yours sincerely, / Best regards,', '*Your name*.', 'No short forms: write *I am*, not *I\'m*.'] },
        ],
        questions: [
          { type: 'order', prompt: 'Put the parts of the email in order.', items: ['Dear Mrs Haddad,', 'I am writing to ask about the school trip.', 'Could you tell me the date and the cost?', 'Yours sincerely,', 'Karim Saad'] },
          { type: 'mcq', prompt: 'Which greeting is formal?', options: ['Hi buddy!', 'Dear Mr Khoury,', 'Hey!'], answer: 1 },
          { type: 'tf', prompt: 'In a formal email we use short forms like "can\'t" and "I\'m".', answer: false },
        ],
      },
    ],
  },
  // ── Mathematics ──────────────────────────────────────────────────────────
  {
    id: 'g5-math-numbers',
    grade: 5,
    subject: 'math',
    title: 'Numbers and Divisibility',
    summary: 'Millions, multiples and divisors, divisibility rules and order of operations.',
    lessons: [
      {
        id: 'millions',
        title: 'Millions',
        rules: [
          { title: 'Classes', points: ['millions | thousands | units', '4 205 300 = four million, two hundred five thousand, three hundred.'] },
        ],
        questions: [
          { type: 'num', prompt: 'Write in digits: two million, fifty thousand.', answer: 2050000 },
          { type: 'num', prompt: 'Value of 3 in 6 305 000?', answer: 300000 },
          { type: 'num', prompt: 'Round 4 680 000 to the nearest million.', answer: 5000000 },
          { type: 'order', prompt: 'Order from smallest to biggest.', items: ['909 999', '1 009 000', '1 090 000', '1 900 000'] },
        ],
      },
      {
        id: 'divisibility',
        title: 'Multiples, Divisors and Divisibility',
        rules: [
          { title: 'Divisibility rules', points: ['by *2*: last digit even.', 'by *5*: last digit 0 or 5.', 'by *10*: last digit 0.', 'by *3*: sum of digits divisible by 3.', 'by *9*: sum of digits divisible by 9.'] },
          { title: 'Words', points: ['24 is a *multiple* of 6; 6 is a *divisor* of 24.', 'A *prime* number has exactly two divisors: 1 and itself (2, 3, 5, 7, 11, 13 …).'] },
        ],
        questions: [
          { type: 'tf', prompt: '345 is divisible by 5.', answer: true },
          { type: 'tf', prompt: '412 is divisible by 3.', answer: false, explain: '4 + 1 + 2 = 7, not a multiple of 3.' },
          { type: 'tf', prompt: '729 is divisible by 9.', answer: true, explain: '7 + 2 + 9 = 18.' },
          { type: 'sort', prompt: 'Prime or not prime?', groups: ['Prime', 'Not prime'], items: [['7', 0], ['9', 1], ['13', 0], ['15', 1], ['2', 0], ['21', 1]] },
          { type: 'num', prompt: 'How many divisors does 12 have?', answer: 6, explain: '1, 2, 3, 4, 6, 12.' },
          { type: 'num', prompt: 'Smallest common multiple of 4 and 6?', answer: 12 },
        ],
      },
      {
        id: 'order-ops',
        title: 'Order of Operations',
        rules: [
          { title: 'Priorities', points: ['1. *Brackets* first.', '2. *× and ÷* from left to right.', '3. *+ and −* from left to right.'], examples: ['5 + 3 × 4 = 5 + 12 = *17*', '(5 + 3) × 4 = 8 × 4 = *32*'] },
        ],
        questions: [
          { type: 'num', prompt: '10 + 2 × 5 = ___', answer: 20 },
          { type: 'num', prompt: '(10 + 2) × 5 = ___', answer: 60 },
          { type: 'num', prompt: '20 − 12 ÷ 4 = ___', answer: 17 },
          { type: 'num', prompt: '3 × (8 − 2) + 1 = ___', answer: 19 },
          { type: 'num', prompt: '36 ÷ 6 × 2 = ___', answer: 12 },
        ],
      },
    ],
  },
  {
    id: 'g5-math-fractions-decimals',
    grade: 5,
    subject: 'math',
    title: 'Fractions, Decimals and Percentages',
    summary: 'Fractions with different denominators, operations on decimals, and percentages.',
    lessons: [
      {
        id: 'fractions',
        title: 'Operations on Fractions',
        rules: [
          { title: 'Different denominators', points: ['Make the denominators the *same* first.'], examples: ['1/2 + 1/3 = 3/6 + 2/6 = *5/6*'] },
          { title: 'Multiplying', points: ['Multiply numerators and denominators: 2/3 × 3/4 = 6/12 = 1/2.', 'Fraction of a quantity: 3/4 of 20 = 20 ÷ 4 × 3 = 15.'] },
          { title: 'Simplifying', points: ['Divide numerator and denominator by the same number: 8/12 = 2/3.'] },
        ],
        questions: [
          { type: 'num', prompt: '1/4 + 1/2 = ___', answer: 0.75 },
          { type: 'num', prompt: '2/3 − 1/6 = ___', answer: 0.5 },
          { type: 'num', prompt: '3/5 × 10 = ___', answer: 6 },
          { type: 'num', prompt: '2/5 of 35 = ___', answer: 14 },
          { type: 'mcq', prompt: 'Simplify 15/20.', options: ['3/4', '5/4', '3/5'], answer: 0 },
          { type: 'num', prompt: '1/2 × 1/2 = ___', answer: 0.25 },
        ],
      },
      {
        id: 'decimals',
        title: 'Operations on Decimals',
        rules: [
          { title: 'Adding and subtracting', points: ['Line up the *decimal points*.'], examples: ['12.5 + 3.75 = 16.25'] },
          { title: 'Multiplying', points: ['Multiply as whole numbers, then count the decimal places.', '× 10, × 100: move the point right. ÷ 10, ÷ 100: move it left.'], examples: ['1.2 × 3 = 3.6', '4.56 × 100 = 456'] },
        ],
        questions: [
          { type: 'num', prompt: '7.25 + 2.5 = ___', answer: 9.75 },
          { type: 'num', prompt: '10 − 3.4 = ___', answer: 6.6 },
          { type: 'num', prompt: '0.6 × 4 = ___', answer: 2.4 },
          { type: 'num', prompt: '3.8 × 10 = ___', answer: 38 },
          { type: 'num', prompt: '52 ÷ 100 = ___', answer: 0.52 },
          { type: 'num', prompt: 'A notebook costs 1.25 dollars. Price of 4 notebooks?', answer: 5, unit: '$' },
        ],
      },
      {
        id: 'percentages',
        title: 'Percentages',
        rules: [
          { title: 'Per hundred', points: ['*%* means "out of 100". 25% = 25/100 = 1/4 = 0.25.', '50% = half, 10% = 1/10.', 'Percentage of a number: 20% of 60 = 60 × 20 ÷ 100 = 12.'] },
        ],
        questions: [
          { type: 'num', prompt: '50% of 80 = ___', answer: 40 },
          { type: 'num', prompt: '10% of 250 = ___', answer: 25 },
          { type: 'num', prompt: '25% of 36 = ___', answer: 9 },
          { type: 'num', prompt: '3/4 as a percentage = ___ %', answer: 75 },
          { type: 'num', prompt: 'A 40 $ shirt has 20% off. How much do you save?', answer: 8, unit: '$' },
        ],
      },
    ],
  },
  {
    id: 'g5-math-measure',
    grade: 5,
    subject: 'math',
    title: 'Measures, Geometry and Proportion',
    summary: 'Unit conversions, area of triangles and volume of cuboids, and proportionality.',
    lessons: [
      {
        id: 'units',
        title: 'Converting Units',
        rules: [
          { title: 'Metric units', points: ['1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm.', '1 kg = 1000 g. 1 L = 1000 mL.', 'Big → small unit: *multiply*. Small → big unit: *divide*.'] },
          { title: 'Time', points: ['1 h = 60 min, 1 min = 60 s.'] },
        ],
        questions: [
          { type: 'num', prompt: '3.5 km = ___ m', answer: 3500 },
          { type: 'num', prompt: '250 cm = ___ m', answer: 2.5 },
          { type: 'num', prompt: '2 kg 300 g = ___ g', answer: 2300 },
          { type: 'num', prompt: '1.5 L = ___ mL', answer: 1500 },
          { type: 'num', prompt: '2 h 15 min = ___ min', answer: 135 },
        ],
      },
      {
        id: 'area-volume',
        title: 'Area of a Triangle, Volume of a Cuboid',
        rules: [
          { title: 'Triangle', points: ['*Area = base × height ÷ 2*.'], examples: ['base 8 cm, height 5 cm → 8 × 5 ÷ 2 = *20 cm²*'] },
          { title: 'Cuboid', points: ['*Volume = length × width × height*, in cm³ or m³.', 'Cube: side × side × side.', '1 L = 1000 cm³.'] },
        ],
        questions: [
          { type: 'num', prompt: 'Area of a triangle with base 10 cm and height 6 cm?', answer: 30, unit: 'cm²' },
          { type: 'num', prompt: 'Volume of a cuboid 5 cm × 4 cm × 3 cm?', answer: 60, unit: 'cm³' },
          { type: 'num', prompt: 'Volume of a cube of side 2 m?', answer: 8, unit: 'm³' },
          { type: 'num', prompt: 'A tank 50 cm × 20 cm × 10 cm holds how many litres?', answer: 10, unit: 'L', explain: '10 000 cm³ = 10 L.' },
          { type: 'num', prompt: 'Area of a parallelogram: base 7 m, height 4 m?', answer: 28, unit: 'm²' },
        ],
      },
      {
        id: 'proportion',
        title: 'Proportionality',
        rules: [
          { title: 'Proportional quantities', points: ['Two quantities are *proportional* if we always multiply by the same number to go from one to the other.', 'Use the *unit value* (the price of one).'], examples: ['3 pens cost 6 $. 1 pen costs 2 $. 7 pens cost *14 $*.'] },
          { title: 'Scale', points: ['On a map at scale 1 : 100 000, 1 cm = 1 km.'] },
        ],
        questions: [
          { type: 'num', prompt: '4 kg of apples cost 12 $. Price of 1 kg?', answer: 3, unit: '$' },
          { type: 'num', prompt: '5 notebooks cost 15 $. Price of 8 notebooks?', answer: 24, unit: '$' },
          { type: 'num', prompt: 'A car goes 60 km in 1 hour. How far in 3 hours at the same speed?', answer: 180, unit: 'km' },
          { type: 'num', prompt: 'A recipe needs 2 eggs for 4 people. Eggs for 10 people?', answer: 5 },
          { type: 'num', prompt: 'Map scale 1 : 100 000. 6 cm on the map = ___ km', answer: 6 },
        ],
      },
    ],
  },
  // ── Sciences ─────────────────────────────────────────────────────────────
  {
    id: 'g5-sciences-body',
    grade: 5,
    subject: 'sciences',
    title: 'Breathing and Circulation',
    summary: 'The respiratory system, the heart and blood vessels, and keeping them healthy.',
    lessons: [
      {
        id: 'respiration',
        title: 'The Respiratory System',
        rules: [
          { title: 'Path of air', points: ['nose → pharynx → *trachea* → *bronchi* → *lungs* (tiny air sacs called *alveoli*).'] },
          { title: 'Gas exchange', points: ['We *inhale* air rich in *oxygen*.', 'In the lungs, oxygen passes into the *blood*.', 'We *exhale* air richer in *carbon dioxide*.', 'The *diaphragm* is the muscle that helps us breathe.'] },
        ],
        questions: [
          { type: 'order', prompt: 'Put the path of air in order.', items: ['nose', 'trachea', 'bronchi', 'alveoli'] },
          { type: 'mcq', prompt: 'Which gas do we need from the air?', options: ['oxygen', 'carbon dioxide', 'nitrogen'], answer: 0 },
          { type: 'mcq', prompt: 'Exhaled air is richer in ___', options: ['oxygen', 'carbon dioxide'], answer: 1 },
          { type: 'tf', prompt: 'Smoking damages the lungs.', answer: true },
          { type: 'mcq', prompt: 'The muscle under the lungs that helps breathing is the ___', options: ['heart', 'diaphragm', 'stomach'], answer: 1 },
        ],
      },
      {
        id: 'circulation',
        title: 'The Heart and Blood',
        rules: [
          { title: 'Circulation', points: ['The *heart* is a muscle that *pumps* blood all around the body.', '*Arteries* carry blood *away from* the heart.', '*Veins* carry blood *back to* the heart.', '*Capillaries* are tiny vessels that reach every cell.', 'Blood carries *oxygen* and *nutrients* to the cells and takes away wastes.'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match.', pairs: [['arteries', 'away from the heart'], ['veins', 'back to the heart'], ['capillaries', 'tiny vessels near cells'], ['heart', 'pumps blood']] },
          { type: 'mcq', prompt: 'Your pulse is the beat of your ___', options: ['lungs', 'heart', 'stomach'], answer: 1 },
          { type: 'tf', prompt: 'Blood carries oxygen to the cells.', answer: true },
          { type: 'mcq', prompt: 'After running, your heart beats ___', options: ['faster', 'slower', 'the same'], answer: 0 },
        ],
      },
      {
        id: 'healthy-heart',
        title: 'A Healthy Heart and Lungs',
        rules: [
          { title: 'Good habits', points: ['*Exercise* regularly.', 'Eat less *salt* and *fat*.', 'Never *smoke*, including the argileh (shisha).', 'Avoid polluted air.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Good or bad for the heart and lungs?', groups: ['Good', 'Bad'], items: [['swimming', 0], ['smoking argileh', 1], ['eating fruit', 0], ['very salty food', 1], ['walking daily', 0]] },
          { type: 'tf', prompt: 'Breathing smoke from others (passive smoking) is harmless.', answer: false },
        ],
      },
    ],
  },
  {
    id: 'g5-sciences-plants',
    grade: 5,
    subject: 'sciences',
    title: 'Plants and Reproduction',
    summary: 'Photosynthesis, the flower and pollination, and seed dispersal.',
    lessons: [
      {
        id: 'photosynthesis',
        title: 'How Plants Make Food',
        rules: [
          { title: 'Photosynthesis', points: ['Green leaves contain *chlorophyll*.', 'Using *light*, the plant makes *sugar* from *water* (from the roots) and *carbon dioxide* (from the air).', 'It gives off *oxygen*.'], examples: ['water + carbon dioxide —light→ sugar + oxygen'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Which gas do plants take in to make food?', options: ['oxygen', 'carbon dioxide'], answer: 1 },
          { type: 'mcq', prompt: 'Which gas do plants give off in light?', options: ['oxygen', 'carbon dioxide'], answer: 0 },
          { type: 'mcq', prompt: 'The green substance in leaves is ___', options: ['chlorophyll', 'saliva', 'starch'], answer: 0 },
          { type: 'tf', prompt: 'Plants can make food without light.', answer: false },
        ],
      },
      {
        id: 'flower',
        title: 'The Flower and Pollination',
        rules: [
          { title: 'Parts of a flower', points: ['*Petals*: colourful, attract insects.', '*Stamens* (male): make *pollen*.', '*Pistil* (female): contains the *ovary* with *ovules*.'] },
          { title: 'Pollination and fertilisation', points: ['*Pollination*: pollen is carried from stamen to pistil by *insects* (bees) or *wind*.', 'After fertilisation, the ovule becomes a *seed* and the ovary becomes a *fruit*.'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match.', pairs: [['stamen', 'makes pollen'], ['petal', 'attracts insects'], ['ovary', 'becomes the fruit'], ['ovule', 'becomes the seed']] },
          { type: 'mcq', prompt: 'Which insect helps pollinate many flowers?', options: ['bee', 'mosquito', 'cockroach'], answer: 0 },
          { type: 'order', prompt: 'Put in order.', items: ['pollination', 'fertilisation', 'seed and fruit form', 'seed germinates'] },
          { type: 'tf', prompt: 'The stamen is the female part of the flower.', answer: false },
        ],
      },
      {
        id: 'dispersal',
        title: 'Seed Dispersal',
        rules: [
          { title: 'Spreading seeds', points: ['By *wind*: light seeds with wings or hairs (dandelion, maple).', 'By *animals*: tasty fruits are eaten; hooked seeds stick to fur.', 'By *water*: floating seeds (coconut).', 'By *explosion*: pods burst open (peas, beans).'] },
        ],
        questions: [
          { type: 'match', prompt: 'How is each seed spread?', pairs: [['dandelion', 'wind'], ['coconut', 'water'], ['cherry', 'animals eat the fruit'], ['pea pod', 'bursts open']] },
          { type: 'tf', prompt: 'Seeds are spread so new plants do not all grow in the same place.', answer: true },
        ],
      },
    ],
  },
  {
    id: 'g5-sciences-earth',
    grade: 5,
    subject: 'sciences',
    title: 'Earth, Mixtures and Heat',
    summary: 'Rocks and soil, mixtures and separation, and heat and temperature.',
    lessons: [
      {
        id: 'rocks-soil',
        title: 'Rocks and Soil',
        rules: [
          { title: 'Rocks', points: ['*Limestone* is the most common rock in Lebanon; it forms caves like *Jeita Grotto*.', '*Basalt* is a dark volcanic rock.', '*Erosion*: wind, water and ice slowly break rocks into small pieces.'] },
          { title: 'Soil', points: ['Soil = rock particles + *humus* (rotting plants and animals) + water + air.', 'Sandy soil drains fast; clay soil holds water.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Jeita Grotto is formed in ___', options: ['limestone', 'basalt', 'glass'], answer: 0 },
          { type: 'mcq', prompt: 'Rotting leaves in soil are called ___', options: ['humus', 'sand', 'clay'], answer: 0 },
          { type: 'mcq', prompt: 'Which soil holds the most water?', options: ['sandy', 'clay'], answer: 1 },
          { type: 'tf', prompt: 'Water and wind can wear rocks away over time.', answer: true },
        ],
      },
      {
        id: 'mixtures',
        title: 'Mixtures and Separation',
        rules: [
          { title: 'Mixtures', points: ['A *mixture* contains two or more substances.', 'A *solution*: a solid *dissolves* in a liquid (salt in water).'] },
          { title: 'Separating', points: ['*Sieving*: big solids from small ones.', '*Filtration*: insoluble solid from a liquid (sand and water).', '*Evaporation*: dissolved solid from a liquid (salt from sea water).', '*Magnet*: iron from other things.'] },
        ],
        questions: [
          { type: 'match', prompt: 'Which method separates it?', pairs: [['sand and water', 'filtration'], ['salt and water', 'evaporation'], ['iron filings and sand', 'magnet'], ['stones and flour', 'sieving']] },
          { type: 'sort', prompt: 'Dissolves in water or not?', groups: ['Dissolves', 'Does not dissolve'], items: [['sugar', 0], ['sand', 1], ['salt', 0], ['oil', 1], ['chalk powder', 1]] },
          { type: 'mcq', prompt: 'In Anfeh, sea salt is collected by ___', options: ['filtration', 'evaporation', 'magnets'], answer: 1 },
        ],
      },
      {
        id: 'heat',
        title: 'Heat and Temperature',
        rules: [
          { title: 'Temperature', points: ['A *thermometer* measures temperature in *degrees Celsius (°C)*.', 'Normal body temperature ≈ *37 °C*.'] },
          { title: 'Heat moves', points: ['Heat goes from *hot* to *cold*.', 'Metals are good *conductors* of heat; wood, plastic and air are *insulators*.', 'Most things *expand* when heated and *contract* when cooled.'] },
        ],
        questions: [
          { type: 'num', prompt: 'Normal body temperature is about ___ °C.', answer: 37 },
          { type: 'mcq', prompt: 'Why do pans have plastic or wooden handles?', options: ['they are insulators', 'they are conductors', 'they look nice'], answer: 0 },
          { type: 'tf', prompt: 'Heat moves from a cold object to a hot one.', answer: false },
          { type: 'mcq', prompt: 'A metal lid that is stuck can be loosened with hot water because metal ___', options: ['expands', 'contracts', 'melts'], answer: 0 },
          { type: 'mcq', prompt: 'We measure temperature with a ___', options: ['ruler', 'thermometer', 'balance'], answer: 1 },
        ],
      },
    ],
  },
];
