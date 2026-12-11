// Grade 1 worksheets (Lebanese CRDP curriculum, English track): English, Mathematics, Sciences.
import type { Unit } from '../types';

export const g1Units: Unit[] = [
  // ── English ──────────────────────────────────────────────────────────────
  {
    id: 'g1-english-letters',
    grade: 1,
    subject: 'english',
    title: 'Letters and Sounds',
    summary: 'The alphabet, capital and small letters, vowels and first sounds.',
    lessons: [
      {
        id: 'alphabet',
        title: 'The Alphabet',
        rules: [
          { title: 'Our alphabet', points: ['English has *26 letters*.', 'They go in order: *a b c d e f g h i j k l m n o p q r s t u v w x y z*.'] },
          { title: 'Big and small letters', points: ['Every letter has a *capital* (big) letter and a *small* letter.'], examples: ['A a', 'B b', 'M m', 'T t'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Which letter comes after b?', options: ['a', 'c', 'd', 'e'], answer: 1 },
          { type: 'mcq', prompt: 'Which letter comes before g?', options: ['h', 'e', 'f', 'i'], answer: 2 },
          { type: 'match', prompt: 'Match the capital letter with its small letter.', pairs: [['A', 'a'], ['D', 'd'], ['G', 'g'], ['R', 'r']] },
          { type: 'order', prompt: 'Put the letters in ABC order.', items: ['k', 'l', 'm', 'n'] },
          { type: 'tf', prompt: 'English has 26 letters.', answer: true },
          { type: 'fill', prompt: 'x, y, ___', answers: ['z'] },
        ],
      },
      {
        id: 'vowels',
        title: 'Vowels and Consonants',
        rules: [
          { title: 'Vowels', points: ['Five letters are *vowels*: *a, e, i, o, u*.', 'All the other letters are *consonants*.'], examples: ['c*a*t', 'b*e*d', 'p*i*g', 'd*o*g', 's*u*n'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Vowel or consonant?', groups: ['Vowel', 'Consonant'], items: [['a', 0], ['b', 1], ['o', 0], ['t', 1], ['u', 0], ['m', 1]] },
          { type: 'mcq', prompt: 'Which letter is a vowel?', options: ['s', 'p', 'e', 'k'], answer: 2 },
          { type: 'fill', prompt: 'Fill in the vowel: p___g (a pink animal)', answers: ['i'], explain: 'pig' },
          { type: 'fill', prompt: 'Fill in the vowel: s___n (it shines in the sky)', answers: ['u'], explain: 'sun' },
          { type: 'tf', prompt: 'The letter d is a vowel.', answer: false, explain: 'Only a, e, i, o, u are vowels.' },
          { type: 'mcq', prompt: 'How many vowels are there?', options: ['3', '5', '7', '26'], answer: 1 },
        ],
      },
      {
        id: 'first-sounds',
        title: 'First Sounds',
        rules: [
          { title: 'What sound does it start with?', points: ['Say the word slowly. Listen to the *first sound*.'], examples: ['*b*all starts with b', '*c*at starts with c', '*f*ish starts with f'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Which word starts with the sound of b?', options: ['cat', 'ball', 'dog', 'sun'], answer: 1 },
          { type: 'match', prompt: 'Match the word with its first letter.', pairs: [['apple', 'a'], ['hat', 'h'], ['moon', 'm'], ['tree', 't']] },
          { type: 'mcq', prompt: 'fish, fan and frog all start with ___', options: ['p', 'f', 'v', 's'], answer: 1 },
          { type: 'fill', prompt: '___og (an animal that barks)', answers: ['d'], explain: 'dog' },
          { type: 'tf', prompt: 'The word "egg" starts with a vowel.', answer: true },
          { type: 'sort', prompt: 'Which words start with s and which start with r?', groups: ['s', 'r'], items: [['sun', 0], ['red', 1], ['sock', 0], ['rain', 1], ['rabbit', 1], ['seven', 0]] },
        ],
      },
    ],
  },
  {
    id: 'g1-english-words',
    grade: 1,
    subject: 'english',
    title: 'Words Around Me',
    summary: 'Naming words, colours, numbers in words and a / an.',
    lessons: [
      {
        id: 'naming-words',
        title: 'Naming Words',
        rules: [
          { title: 'Naming words', points: ['Some words *name* a person, an animal, a place or a thing.'], examples: ['person: *mother*, *teacher*', 'animal: *cat*, *bird*', 'place: *school*, *park*', 'thing: *book*, *chair*'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Person or animal?', groups: ['Person', 'Animal'], items: [['teacher', 0], ['dog', 1], ['baby', 0], ['cow', 1], ['doctor', 0], ['fish', 1]] },
          { type: 'mcq', prompt: 'Which word names a place?', options: ['run', 'school', 'happy', 'blue'], answer: 1 },
          { type: 'mcq', prompt: 'Which word names a thing?', options: ['pencil', 'jump', 'big', 'sing'], answer: 0 },
          { type: 'tf', prompt: '"park" is a place.', answer: true },
          { type: 'match', prompt: 'Where do we find it?', pairs: [['bed', 'bedroom'], ['board', 'classroom'], ['swing', 'park'], ['oven', 'kitchen']] },
        ],
      },
      {
        id: 'colours-numbers',
        title: 'Colours and Number Words',
        rules: [
          { title: 'Colours', points: ['red, blue, yellow, green, orange, black, white, pink, brown'], examples: ['The sky is *blue*.', 'Grass is *green*.'] },
          { title: 'Number words', points: ['1 one, 2 two, 3 three, 4 four, 5 five, 6 six, 7 seven, 8 eight, 9 nine, 10 ten'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'A banana is ___', options: ['blue', 'yellow', 'black', 'pink'], answer: 1 },
          { type: 'match', prompt: 'Match the number with its word.', pairs: [['3', 'three'], ['5', 'five'], ['8', 'eight'], ['10', 'ten']] },
          { type: 'fill', prompt: 'Grass is ___.', answers: ['green'] },
          { type: 'fill', prompt: '2 is written ___.', answers: ['two'] },
          { type: 'order', prompt: 'Put the number words in order.', items: ['one', 'two', 'three', 'four'] },
          { type: 'tf', prompt: 'Snow is white.', answer: true },
        ],
      },
      {
        id: 'a-an',
        title: 'a or an?',
        rules: [
          { title: 'a or an', points: ['Use *an* before a word that starts with a *vowel* sound (a, e, i, o, u).', 'Use *a* before the other words.'], examples: ['*a* cat, *a* ball', '*an* apple, *an* egg, *an* orange'] },
        ],
        questions: [
          { type: 'mcq', prompt: '___ apple', options: ['a', 'an'], answer: 1 },
          { type: 'mcq', prompt: '___ dog', options: ['a', 'an'], answer: 0 },
          { type: 'fill', prompt: 'I have ___ egg.', answers: ['an'] },
          { type: 'fill', prompt: 'She has ___ book.', answers: ['a'] },
          { type: 'sort', prompt: 'a or an?', groups: ['a', 'an'], items: [['bag', 0], ['ant', 1], ['pen', 0], ['umbrella', 1], ['owl', 1], ['house', 0]] },
          { type: 'tf', prompt: '"an elephant" is correct.', answer: true },
        ],
      },
    ],
  },
  {
    id: 'g1-english-sentences',
    grade: 1,
    subject: 'english',
    title: 'My First Sentences',
    summary: 'Capital letters and full stops, I am / He is / She is, and plurals with -s.',
    lessons: [
      {
        id: 'capital-full-stop',
        title: 'Capital Letter and Full Stop',
        rules: [
          { title: 'A sentence', points: ['A sentence starts with a *capital letter*.', 'A sentence ends with a *full stop* ( . ).', 'Names start with a capital letter too: *Rami*, *Lina*.'], examples: ['*T*he cat is small*.*', '*I* like apples*.*'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Which sentence is written correctly?', options: ['the sun is hot.', 'The sun is hot.', 'The sun is hot', 'the sun is hot'], answer: 1 },
          { type: 'tf', prompt: '"lina is my friend." is written correctly.', answer: false, explain: 'Lina is a name and starts the sentence: it needs a capital L.' },
          { type: 'order', prompt: 'Put the words in order.', items: ['I', 'like', 'my', 'school.'] },
          { type: 'order', prompt: 'Put the words in order.', items: ['The', 'dog', 'is', 'big.'] },
          { type: 'mcq', prompt: 'What goes at the end of a sentence?', options: ['a comma', 'a full stop', 'a capital letter', 'nothing'], answer: 1 },
        ],
      },
      {
        id: 'i-am-he-is',
        title: 'I am, He is, She is, It is',
        rules: [
          { title: 'am / is / are', points: ['*I am*', '*He is*, *She is*, *It is*', '*We are*, *You are*, *They are*'], examples: ['I *am* six.', 'She *is* happy.', 'They *are* friends.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'I ___ a boy.', options: ['am', 'is', 'are'], answer: 0 },
          { type: 'mcq', prompt: 'She ___ my sister.', options: ['am', 'is', 'are'], answer: 1 },
          { type: 'mcq', prompt: 'We ___ in class.', options: ['am', 'is', 'are'], answer: 2 },
          { type: 'fill', prompt: 'It ___ a cat.', answers: ['is'] },
          { type: 'match', prompt: 'Match.', pairs: [['I', 'am'], ['He', 'is'], ['They', 'are']] },
          { type: 'tf', prompt: '"He are tall." is correct.', answer: false, explain: 'He is tall.' },
        ],
      },
      {
        id: 'plurals',
        title: 'One and Many',
        rules: [
          { title: 'Adding -s', points: ['*One* = singular. *Many* = plural.', 'To make many, we often add *-s*.'], examples: ['one cat → two cat*s*', 'one book → three book*s*'] },
        ],
        questions: [
          { type: 'fill', prompt: 'one pen → two ___', answers: ['pens'] },
          { type: 'fill', prompt: 'one car → five ___', answers: ['cars'] },
          { type: 'mcq', prompt: 'Which word means many?', options: ['dog', 'dogs'], answer: 1 },
          { type: 'sort', prompt: 'One or many?', groups: ['One', 'Many'], items: [['bag', 0], ['bags', 1], ['tree', 0], ['trees', 1], ['cup', 0], ['birds', 1]] },
          { type: 'tf', prompt: 'We say "three apple".', answer: false, explain: 'three apples' },
        ],
      },
    ],
  },
  // ── Mathematics ──────────────────────────────────────────────────────────
  {
    id: 'g1-math-numbers',
    grade: 1,
    subject: 'math',
    title: 'Numbers to 100',
    summary: 'Counting, tens and ones, comparing numbers and number order.',
    lessons: [
      {
        id: 'counting',
        title: 'Counting and Order',
        rules: [
          { title: 'Counting', points: ['We count: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 …', 'The number *after* is one more. The number *before* is one less.'], examples: ['After 7 comes *8*.', 'Before 20 comes *19*.'] },
        ],
        questions: [
          { type: 'num', prompt: 'What number comes after 9?', answer: 10 },
          { type: 'num', prompt: 'What number comes before 15?', answer: 14 },
          { type: 'num', prompt: 'What number is between 26 and 28?', answer: 27 },
          { type: 'order', prompt: 'Put the numbers from smallest to biggest.', items: ['3', '8', '12', '20'] },
          { type: 'num', prompt: 'Count by 2: 2, 4, 6, ___', answer: 8 },
          { type: 'num', prompt: 'Count by 10: 10, 20, 30, ___', answer: 40 },
        ],
      },
      {
        id: 'tens-ones',
        title: 'Tens and Ones',
        rules: [
          { title: 'Tens and ones', points: ['*10 ones* make *1 ten*.', 'In 34: the *3* is 3 tens, the *4* is 4 ones.'], examples: ['34 = 3 tens and 4 ones = 30 + 4', '57 = 5 tens and 7 ones = 50 + 7'] },
        ],
        questions: [
          { type: 'num', prompt: '4 tens and 6 ones = ___', answer: 46 },
          { type: 'num', prompt: 'How many tens are in 72?', answer: 7 },
          { type: 'num', prompt: 'How many ones are in 38?', answer: 8 },
          { type: 'num', prompt: '60 + 5 = ___', answer: 65 },
          { type: 'match', prompt: 'Match.', pairs: [['2 tens 3 ones', '23'], ['3 tens 2 ones', '32'], ['9 tens 0 ones', '90'], ['1 ten 8 ones', '18']] },
          { type: 'tf', prompt: '10 ones make 1 ten.', answer: true },
        ],
      },
      {
        id: 'compare',
        title: 'Comparing Numbers',
        rules: [
          { title: 'More or less', points: ['*>* means "is greater than". *<* means "is less than". *=* means "is equal to".', 'Compare the *tens* first. If they are the same, compare the *ones*.'], examples: ['45 > 38 (4 tens > 3 tens)', '62 < 67 (same tens, 2 < 7)'] },
          { title: 'Tip', points: ['The open side of > and < faces the *bigger* number, like a hungry crocodile.'] },
        ],
        questions: [
          { type: 'mcq', prompt: '52 ___ 25', options: ['>', '<', '='], answer: 0 },
          { type: 'mcq', prompt: '39 ___ 93', options: ['>', '<', '='], answer: 1 },
          { type: 'mcq', prompt: '70 ___ 70', options: ['>', '<', '='], answer: 2 },
          { type: 'mcq', prompt: 'Which number is the biggest?', options: ['48', '84', '44', '80'], answer: 1 },
          { type: 'order', prompt: 'Order from smallest to biggest.', items: ['19', '41', '64', '91'] },
          { type: 'tf', prompt: '67 < 61', answer: false },
        ],
      },
    ],
  },
  {
    id: 'g1-math-add-sub',
    grade: 1,
    subject: 'math',
    title: 'Adding and Subtracting',
    summary: 'Addition and subtraction to 20, number facts and simple word problems.',
    lessons: [
      {
        id: 'addition',
        title: 'Addition',
        rules: [
          { title: 'Putting together', points: ['*Addition* puts groups together. The sign is *+*.', 'The answer is the *sum*.', 'You can add in any order: 3 + 5 = 5 + 3.'], examples: ['4 + 3 = 7', '8 + 2 = 10', '9 + 6 = 15'] },
        ],
        questions: [
          { type: 'num', prompt: '5 + 4 = ___', answer: 9 },
          { type: 'num', prompt: '7 + 3 = ___', answer: 10 },
          { type: 'num', prompt: '8 + 6 = ___', answer: 14 },
          { type: 'num', prompt: '10 + 9 = ___', answer: 19 },
          { type: 'num', prompt: '6 + ___ = 10', answer: 4 },
          { type: 'match', prompt: 'Match each sum with its answer.', pairs: [['2 + 2', '4'], ['3 + 4', '7'], ['5 + 6', '11'], ['9 + 9', '18']] },
        ],
      },
      {
        id: 'subtraction',
        title: 'Subtraction',
        rules: [
          { title: 'Taking away', points: ['*Subtraction* takes away. The sign is *−*.', 'The answer is the *difference*.'], examples: ['9 − 4 = 5', '15 − 5 = 10', '12 − 3 = 9'] },
          { title: 'Check with addition', points: ['If 9 − 4 = 5, then 5 + 4 = 9.'] },
        ],
        questions: [
          { type: 'num', prompt: '8 − 3 = ___', answer: 5 },
          { type: 'num', prompt: '10 − 7 = ___', answer: 3 },
          { type: 'num', prompt: '17 − 7 = ___', answer: 10 },
          { type: 'num', prompt: '14 − 6 = ___', answer: 8 },
          { type: 'num', prompt: '12 − ___ = 4', answer: 8 },
          { type: 'tf', prompt: '6 − 6 = 0', answer: true },
        ],
      },
      {
        id: 'word-problems',
        title: 'Word Problems',
        rules: [
          { title: 'Add or subtract?', points: ['*more, altogether, in all* → add.', '*left, fewer, gave away, ate* → subtract.'], examples: ['Rami has 5 balls. He gets 3 more. 5 + 3 = *8* balls.', 'Lina has 9 sweets. She eats 2. 9 − 2 = *7* left.'] },
        ],
        questions: [
          { type: 'num', prompt: 'Maya has 6 flowers. Her mother gives her 4 more. How many flowers does she have?', answer: 10 },
          { type: 'num', prompt: 'There are 11 birds on a tree. 5 fly away. How many are left?', answer: 6 },
          { type: 'num', prompt: 'Karim has 7 red cars and 8 blue cars. How many cars in all?', answer: 15 },
          { type: 'num', prompt: 'Sara had 13 stickers. She gave 3 to her friend. How many stickers does she have now?', answer: 10 },
          { type: 'sort', prompt: 'Add or subtract?', groups: ['Add', 'Subtract'], items: [['altogether', 0], ['left', 1], ['in all', 0], ['ate', 1], ['more', 0], ['gave away', 1]] },
        ],
      },
    ],
  },
  {
    id: 'g1-math-shapes-measure',
    grade: 1,
    subject: 'math',
    title: 'Shapes, Length and Time',
    summary: 'Flat shapes, longer and shorter, and telling the time to the hour.',
    lessons: [
      {
        id: 'shapes',
        title: 'Flat Shapes',
        rules: [
          { title: 'Shapes', points: ['*Circle*: round, no corners.', '*Triangle*: 3 sides, 3 corners.', '*Square*: 4 equal sides, 4 corners.', '*Rectangle*: 4 sides, 4 corners, 2 long sides and 2 short sides.'] },
        ],
        questions: [
          { type: 'num', prompt: 'How many sides does a triangle have?', answer: 3 },
          { type: 'mcq', prompt: 'Which shape has no corners?', options: ['square', 'triangle', 'circle', 'rectangle'], answer: 2 },
          { type: 'match', prompt: 'Match the object with its shape.', pairs: [['a wheel', 'circle'], ['a door', 'rectangle'], ['a slice of pizza', 'triangle'], ['a chessboard square', 'square']] },
          { type: 'num', prompt: 'How many corners does a rectangle have?', answer: 4 },
          { type: 'tf', prompt: 'All the sides of a square are equal.', answer: true },
        ],
      },
      {
        id: 'length',
        title: 'Longer and Shorter',
        rules: [
          { title: 'Comparing length', points: ['*Long*, *longer*, *longest*.', '*Short*, *shorter*, *shortest*.', 'We can measure length with a ruler in *centimetres* (cm).'], examples: ['A pencil is *longer* than an eraser.', 'A bus is *longer* than a car.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Which is longer?', options: ['a spoon', 'a bed'], answer: 1 },
          { type: 'mcq', prompt: 'Which is shorter?', options: ['a giraffe', 'a mouse'], answer: 1 },
          { type: 'mcq', prompt: 'A ribbon is 8 cm. Another is 5 cm. Which is longer?', options: ['8 cm', '5 cm'], answer: 0 },
          { type: 'order', prompt: 'Put from shortest to longest.', items: ['ant', 'cat', 'horse', 'train'] },
          { type: 'num', prompt: 'A pencil is 12 cm. A crayon is 7 cm. How much longer is the pencil?', answer: 5, unit: 'cm' },
        ],
      },
      {
        id: 'time',
        title: 'Telling the Time',
        rules: [
          { title: 'O\'clock', points: ['A clock has a *short hand* (hours) and a *long hand* (minutes).', 'When the long hand points to *12*, it is *o\'clock*.'], examples: ['Short hand on 3, long hand on 12 → *3 o\'clock*.'] },
          { title: 'Day order', points: ['morning → afternoon → evening → night'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Short hand on 7, long hand on 12. What time is it?', options: ['12 o\'clock', '7 o\'clock', '6 o\'clock'], answer: 1 },
          { type: 'num', prompt: 'At 5 o\'clock, the short hand points to ___', answer: 5 },
          { type: 'num', prompt: 'At any o\'clock time, the long hand points to ___', answer: 12 },
          { type: 'order', prompt: 'Put the parts of the day in order.', items: ['morning', 'afternoon', 'evening', 'night'] },
          { type: 'order', prompt: 'Put the days in order.', items: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'] },
          { type: 'num', prompt: 'How many days are in a week?', answer: 7 },
        ],
      },
    ],
  },
  // ── Sciences ─────────────────────────────────────────────────────────────
  {
    id: 'g1-sciences-body',
    grade: 1,
    subject: 'sciences',
    title: 'My Body and My Senses',
    summary: 'Parts of the body, the five senses and keeping clean.',
    lessons: [
      {
        id: 'body-parts',
        title: 'Parts of My Body',
        rules: [
          { title: 'My body', points: ['My body has a *head*, a *trunk*, two *arms* and two *legs*.', 'On my head: *eyes, ears, nose, mouth, hair*.', 'At the end of my arms: *hands* and *fingers*. At the end of my legs: *feet* and *toes*.'] },
        ],
        questions: [
          { type: 'num', prompt: 'How many fingers are on one hand?', answer: 5 },
          { type: 'num', prompt: 'How many legs do I have?', answer: 2 },
          { type: 'match', prompt: 'Match.', pairs: [['I walk with my', 'legs'], ['I hold with my', 'hands'], ['I eat with my', 'mouth'], ['I think with my', 'brain']] },
          { type: 'mcq', prompt: 'Which part is on my head?', options: ['knee', 'nose', 'toe', 'elbow'], answer: 1 },
          { type: 'tf', prompt: 'Toes are at the end of my feet.', answer: true },
        ],
      },
      {
        id: 'senses',
        title: 'The Five Senses',
        rules: [
          { title: 'Five senses', points: ['*Sight* with the eyes.', '*Hearing* with the ears.', '*Smell* with the nose.', '*Taste* with the tongue.', '*Touch* with the skin.'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match the sense with the body part.', pairs: [['see', 'eyes'], ['hear', 'ears'], ['smell', 'nose'], ['taste', 'tongue'], ['touch', 'skin']] },
          { type: 'mcq', prompt: 'I hear the bell with my ___', options: ['eyes', 'ears', 'nose', 'hands'], answer: 1 },
          { type: 'mcq', prompt: 'Which sense tells me lemon is sour?', options: ['sight', 'hearing', 'taste', 'touch'], answer: 2 },
          { type: 'mcq', prompt: 'Which sense tells me ice is cold?', options: ['touch', 'smell', 'hearing', 'sight'], answer: 0 },
          { type: 'num', prompt: 'How many senses do we have?', answer: 5 },
        ],
      },
      {
        id: 'hygiene',
        title: 'Keeping Clean and Healthy',
        rules: [
          { title: 'Healthy habits', points: ['*Wash your hands* before eating and after the toilet.', '*Brush your teeth* in the morning and before bed.', '*Take a bath* and wear clean clothes.', '*Sleep* early.'] },
        ],
        questions: [
          { type: 'tf', prompt: 'We wash our hands before eating.', answer: true },
          { type: 'tf', prompt: 'We brush our teeth once a month.', answer: false, explain: 'Brush twice every day.' },
          { type: 'sort', prompt: 'Healthy or not healthy?', groups: ['Healthy', 'Not healthy'], items: [['brushing teeth', 0], ['eating many sweets', 1], ['sleeping early', 0], ['not washing hands', 1], ['taking a bath', 0]] },
          { type: 'mcq', prompt: 'What do we use to brush our teeth?', options: ['a comb', 'a toothbrush', 'a towel', 'a spoon'], answer: 1 },
          { type: 'order', prompt: 'Put the hand-washing steps in order.', items: ['Wet your hands', 'Rub with soap', 'Rinse with water', 'Dry with a towel'] },
        ],
      },
    ],
  },
  {
    id: 'g1-sciences-living',
    grade: 1,
    subject: 'sciences',
    title: 'Animals and Plants',
    summary: 'Living and non-living things, animals and where they live, and parts of a plant.',
    lessons: [
      {
        id: 'living-nonliving',
        title: 'Living and Non-Living',
        rules: [
          { title: 'Living things', points: ['Living things *grow*, *eat* (or need food), *breathe* and *make babies*.', 'People, animals and plants are living.', 'A stone, a chair and a toy are *non-living*.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Living or non-living?', groups: ['Living', 'Non-living'], items: [['cat', 0], ['stone', 1], ['tree', 0], ['car', 1], ['baby', 0], ['ball', 1]] },
          { type: 'tf', prompt: 'A plant is a living thing.', answer: true },
          { type: 'tf', prompt: 'A toy grows.', answer: false },
          { type: 'mcq', prompt: 'Which one is living?', options: ['a pencil', 'a bird', 'a cup', 'a shoe'], answer: 1 },
        ],
      },
      {
        id: 'animals',
        title: 'Animals and Their Homes',
        rules: [
          { title: 'Where animals live', points: ['Some animals live on a *farm*: cow, sheep, hen.', 'Some live in the *water*: fish, dolphin.', 'Some live in the *forest*: fox, bear, owl.'] },
          { title: 'How animals move', points: ['Birds *fly*. Fish *swim*. Snakes *crawl*. Rabbits *hop*. Horses *run*.'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match the animal with how it moves.', pairs: [['bird', 'flies'], ['fish', 'swims'], ['snake', 'crawls'], ['rabbit', 'hops']] },
          { type: 'sort', prompt: 'Where does it live?', groups: ['Farm', 'Water'], items: [['cow', 0], ['fish', 1], ['hen', 0], ['dolphin', 1], ['sheep', 0], ['octopus', 1]] },
          { type: 'mcq', prompt: 'A bird lives in a ___', options: ['nest', 'hive', 'den'], answer: 0 },
          { type: 'mcq', prompt: 'Bees live in a ___', options: ['nest', 'hive', 'kennel'], answer: 1 },
          { type: 'tf', prompt: 'A cow gives us milk.', answer: true },
        ],
      },
      {
        id: 'plant-parts',
        title: 'Parts of a Plant',
        rules: [
          { title: 'Plant parts', points: ['*Roots*: under the soil, they take water.', '*Stem*: holds the plant up.', '*Leaves*: usually green.', '*Flower*: makes seeds.'] },
          { title: 'Plants need', points: ['*water*, *sunlight*, *air* and *soil*.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Which part is under the soil?', options: ['leaf', 'flower', 'roots', 'stem'], answer: 2 },
          { type: 'mcq', prompt: 'Which part holds the plant up?', options: ['stem', 'flower', 'seed'], answer: 0 },
          { type: 'tf', prompt: 'Plants need water and sunlight.', answer: true },
          { type: 'order', prompt: 'How does a plant grow? Put in order.', items: ['seed', 'small plant', 'big plant', 'flower'] },
          { type: 'mcq', prompt: 'Leaves are usually ___', options: ['blue', 'green', 'black'], answer: 1 },
        ],
      },
    ],
  },
  {
    id: 'g1-sciences-world',
    grade: 1,
    subject: 'sciences',
    title: 'Weather and Materials',
    summary: 'The four seasons, weather, and what things are made of.',
    lessons: [
      {
        id: 'seasons',
        title: 'Seasons and Weather',
        rules: [
          { title: 'Four seasons', points: ['*Autumn* → *Winter* → *Spring* → *Summer*.', 'In Lebanon, winter is *cold and rainy*, and snow falls on the mountains.', 'Summer is *hot and sunny*.'] },
        ],
        questions: [
          { type: 'num', prompt: 'How many seasons are there?', answer: 4 },
          { type: 'mcq', prompt: 'When does snow fall on the Lebanese mountains?', options: ['summer', 'winter'], answer: 1 },
          { type: 'match', prompt: 'What do we wear?', pairs: [['rainy day', 'raincoat'], ['sunny day', 'sun hat'], ['snowy day', 'gloves']] },
          { type: 'order', prompt: 'Put the seasons in order, starting with autumn.', items: ['autumn', 'winter', 'spring', 'summer'] },
          { type: 'tf', prompt: 'Flowers bloom in spring.', answer: true },
        ],
      },
      {
        id: 'materials',
        title: 'What Is It Made Of?',
        rules: [
          { title: 'Materials', points: ['*Wood*: a table, a pencil.', '*Glass*: a window, a bottle.', '*Plastic*: a toy, a bucket.', '*Metal*: a spoon, a key.', '*Paper*: a book.', '*Cloth*: a shirt.'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match the object with its material.', pairs: [['window', 'glass'], ['key', 'metal'], ['book', 'paper'], ['shirt', 'cloth']] },
          { type: 'mcq', prompt: 'A wooden chair is made of ___', options: ['glass', 'wood', 'metal'], answer: 1 },
          { type: 'tf', prompt: 'Glass can break.', answer: true },
          { type: 'sort', prompt: 'Hard or soft?', groups: ['Hard', 'Soft'], items: [['stone', 0], ['pillow', 1], ['spoon', 0], ['cotton', 1], ['brick', 0], ['sponge', 1]] },
        ],
      },
      {
        id: 'sun-day-night',
        title: 'Day and Night',
        rules: [
          { title: 'Day and night', points: ['In the *day* we see the *Sun*. It gives us *light* and *heat*.', 'At *night* we see the *Moon* and the *stars*.', 'Never look straight at the Sun: it hurts your eyes.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'What gives us light in the day?', options: ['the Moon', 'the Sun', 'a lamp'], answer: 1 },
          { type: 'sort', prompt: 'Day or night?', groups: ['Day', 'Night'], items: [['the Sun shines', 0], ['we see stars', 1], ['we go to school', 0], ['we sleep', 1]] },
          { type: 'tf', prompt: 'It is safe to look straight at the Sun.', answer: false },
          { type: 'mcq', prompt: 'At night we can see the ___', options: ['Moon', 'rainbow', 'Sun'], answer: 0 },
        ],
      },
    ],
  },
];
