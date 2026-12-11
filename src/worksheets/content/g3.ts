// Grade 3 worksheets (Lebanese CRDP curriculum, English track): English, Mathematics, Sciences.
import type { Unit } from '../types';

export const g3Units: Unit[] = [
  // ── English ──────────────────────────────────────────────────────────────
  {
    id: 'g3-english-past',
    grade: 3,
    subject: 'english',
    title: 'The Past Simple',
    summary: 'Was and were, regular verbs with -ed, and common irregular verbs.',
    lessons: [
      {
        id: 'was-were',
        title: 'was and were',
        rules: [
          { title: 'The past of be', points: ['*I, he, she, it* → *was*.', '*you, we, they* → *were*.', 'Negative: wasn\'t, weren\'t.'], examples: ['I *was* at home yesterday.', 'They *were* tired.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'She ___ sick last week.', options: ['was', 'were'], answer: 0 },
          { type: 'mcq', prompt: 'We ___ at the beach on Sunday.', options: ['was', 'were'], answer: 1 },
          { type: 'fill', prompt: 'The film ___ very funny.', answers: ['was'] },
          { type: 'fill', prompt: 'My friends ___ late.', answers: ['were'] },
          { type: 'tf', prompt: '"You was right." is correct.', answer: false, explain: 'You were right.' },
        ],
      },
      {
        id: 'regular-ed',
        title: 'Regular Verbs: -ed',
        rules: [
          { title: 'Adding -ed', points: ['Most verbs add *-ed*: play → played.', 'Verbs ending in *-e* add *-d*: dance → danced.', 'Consonant + *y* → *-ied*: cry → cried.', 'Short verbs: double the last letter: stop → stopped.'], examples: ['Yesterday I *visited* my grandma.'] },
        ],
        questions: [
          { type: 'fill', prompt: 'Last night we ___ (watch) a film.', answers: ['watched'] },
          { type: 'fill', prompt: 'She ___ (smile) at me.', answers: ['smiled'] },
          { type: 'fill', prompt: 'The baby ___ (cry) all night.', answers: ['cried'] },
          { type: 'fill', prompt: 'The bus ___ (stop) near the school.', answers: ['stopped'] },
          { type: 'match', prompt: 'Match.', pairs: [['help', 'helped'], ['carry', 'carried'], ['hope', 'hoped'], ['plan', 'planned']] },
        ],
      },
      {
        id: 'irregular',
        title: 'Irregular Verbs',
        rules: [
          { title: 'Special past forms', points: ['Some verbs do *not* add -ed. Learn them by heart.'], examples: ['go → *went*', 'eat → *ate*', 'see → *saw*', 'have → *had*', 'come → *came*', 'write → *wrote*', 'buy → *bought*'] },
          { title: 'Negatives', points: ['*didn\'t + base verb*: I didn\'t go. (not "didn\'t went")'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match each verb with its past.', pairs: [['go', 'went'], ['eat', 'ate'], ['see', 'saw'], ['buy', 'bought']] },
          { type: 'fill', prompt: 'Yesterday Rami ___ (write) a letter.', answers: ['wrote'] },
          { type: 'fill', prompt: 'We ___ (have) pizza for dinner.', answers: ['had'] },
          { type: 'mcq', prompt: 'She didn\'t ___ to school.', options: ['went', 'go', 'goes'], answer: 1 },
          { type: 'tf', prompt: '"He eated the cake." is correct.', answer: false, explain: 'He ate the cake.' },
        ],
      },
    ],
  },
  {
    id: 'g3-english-words',
    grade: 3,
    subject: 'english',
    title: 'Pronouns and Adjectives',
    summary: 'Subject pronouns, possessive adjectives, and comparing with -er and -est.',
    lessons: [
      {
        id: 'pronouns',
        title: 'Subject Pronouns',
        rules: [
          { title: 'Pronouns replace nouns', points: ['*I, you, he, she, it, we, they*.'], examples: ['*Rami* is tall. → *He* is tall.', '*Maya and I* are friends. → *We* are friends.', '*The cats* are hungry. → *They* are hungry.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Lina likes music. ___ plays the piano.', options: ['He', 'She', 'It'], answer: 1 },
          { type: 'mcq', prompt: 'The book is new. ___ is red.', options: ['It', 'They', 'She'], answer: 0 },
          { type: 'mcq', prompt: 'Sami and Karim are brothers. ___ live in Zahle.', options: ['We', 'He', 'They'], answer: 2 },
          { type: 'match', prompt: 'Replace with a pronoun.', pairs: [['my father', 'he'], ['my sister', 'she'], ['the dog', 'it'], ['you and I', 'we']] },
        ],
      },
      {
        id: 'possessives',
        title: 'my, your, his, her …',
        rules: [
          { title: 'Whose is it?', points: ['I → *my*, you → *your*, he → *his*, she → *her*, it → *its*, we → *our*, they → *their*'], examples: ['This is Maya. *Her* bag is blue.', 'We love *our* school.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Karim has a bike. ___ bike is new.', options: ['Her', 'His', 'Their'], answer: 1 },
          { type: 'mcq', prompt: 'They are washing ___ hands.', options: ['their', 'our', 'his'], answer: 0 },
          { type: 'fill', prompt: 'I love ___ mother.', answers: ['my'] },
          { type: 'match', prompt: 'Match.', pairs: [['she', 'her'], ['we', 'our'], ['you', 'your'], ['it', 'its']] },
        ],
      },
      {
        id: 'comparing',
        title: 'Comparing: -er and -est',
        rules: [
          { title: 'Comparatives and superlatives', points: ['Comparing *two*: add *-er* + *than*: tall → taller than.', 'The *most* of a group: *the* + *-est*: the tallest.', 'big → bigger → biggest, happy → happier → happiest.', 'Special: good → better → best, bad → worse → worst.'] },
        ],
        questions: [
          { type: 'fill', prompt: 'A car is ___ (fast) than a bike.', answers: ['faster'] },
          { type: 'fill', prompt: 'Qornet es Sawda is the ___ (high) mountain in Lebanon.', answers: ['highest'] },
          { type: 'fill', prompt: 'An elephant is ___ (big) than a horse.', answers: ['bigger'] },
          { type: 'mcq', prompt: 'My drawing is ___ than yours.', options: ['gooder', 'better', 'best'], answer: 1 },
          { type: 'match', prompt: 'Match.', pairs: [['small', 'smallest'], ['happy', 'happiest'], ['bad', 'worst'], ['hot', 'hottest']] },
        ],
      },
    ],
  },
  {
    id: 'g3-english-sentences',
    grade: 3,
    subject: 'english',
    title: 'Sentences and Punctuation',
    summary: 'Kinds of sentences, and, but, because, and capital letters and commas.',
    lessons: [
      {
        id: 'kinds',
        title: 'Kinds of Sentences',
        rules: [
          { title: 'Four kinds', points: ['*Statement* tells something. Ends with *.*', '*Question* asks something. Ends with *?*', '*Exclamation* shows strong feeling. Ends with *!*', '*Command* tells someone to do something: Close the door.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Statement or question?', groups: ['Statement', 'Question'], items: [['I like cats.', 0], ['Do you like cats?', 1], ['It is raining.', 0], ['Where is my pen?', 1]] },
          { type: 'mcq', prompt: 'Which mark ends "What a beautiful day"?', options: ['.', '?', '!'], answer: 2 },
          { type: 'mcq', prompt: '"Open your books." is a ___', options: ['question', 'command', 'exclamation'], answer: 1 },
          { type: 'mcq', prompt: 'Which mark ends "How old are you"?', options: ['.', '?', '!'], answer: 1 },
        ],
      },
      {
        id: 'joining',
        title: 'and, but, because',
        rules: [
          { title: 'Joining words', points: ['*and* adds an idea.', '*but* shows something different.', '*because* gives a reason.'], examples: ['I like tea *and* cake.', 'It is sunny *but* cold.', 'I am happy *because* it is my birthday.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'I wanted to play, ___ it was raining.', options: ['and', 'but', 'because'], answer: 1 },
          { type: 'mcq', prompt: 'She wore a coat ___ it was cold.', options: ['and', 'but', 'because'], answer: 2 },
          { type: 'mcq', prompt: 'We have a cat ___ a dog.', options: ['and', 'but', 'because'], answer: 0 },
          { type: 'fill', prompt: 'He is tired ___ he slept late.', answers: ['because'] },
        ],
      },
      {
        id: 'punctuation',
        title: 'Capitals and Commas',
        rules: [
          { title: 'Capital letters', points: ['Start of a sentence, *I*, names of people, places, days and months.'] },
          { title: 'Commas in a list', points: ['Use commas between items in a list. Put *and* before the last one.'], examples: ['I bought apples*,* pears*,* and grapes.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Which is correct?', options: ['on monday i went to baalbek.', 'On Monday I went to Baalbek.', 'On monday I went to baalbek.'], answer: 1 },
          { type: 'mcq', prompt: 'Which list is written correctly?', options: ['I need a pen a ruler and a book.', 'I need a pen, a ruler, and a book.', 'I need, a pen a ruler and, a book.'], answer: 1 },
          { type: 'tf', prompt: 'The word "I" is always a capital letter.', answer: true },
          { type: 'sort', prompt: 'Needs a capital letter?', groups: ['Yes', 'No'], items: [['april', 0], ['table', 1], ['beirut', 0], ['river', 1], ['sunday', 0]] },
        ],
      },
    ],
  },
  // ── Mathematics ──────────────────────────────────────────────────────────
  {
    id: 'g3-math-numbers',
    grade: 3,
    subject: 'math',
    title: 'Numbers to 10 000',
    summary: 'Thousands, comparing, rounding to the nearest ten and hundred.',
    lessons: [
      {
        id: 'thousands',
        title: 'Thousands',
        rules: [
          { title: 'Place value', points: ['*10 hundreds* = *1 thousand*.', '4 728 = 4 thousands, 7 hundreds, 2 tens, 8 ones = 4000 + 700 + 20 + 8.'] },
        ],
        questions: [
          { type: 'num', prompt: '3 thousands, 5 hundreds, 0 tens, 9 ones = ___', answer: 3509 },
          { type: 'num', prompt: 'What is the value of 6 in 6 231?', answer: 6000 },
          { type: 'num', prompt: '7000 + 400 + 5 = ___', answer: 7405 },
          { type: 'num', prompt: '1000 more than 2 450 = ___', answer: 3450 },
          { type: 'mcq', prompt: 'Which number is "five thousand and twelve"?', options: ['5 120', '5 012', '512', '50 012'], answer: 1 },
        ],
      },
      {
        id: 'compare',
        title: 'Comparing and Ordering',
        rules: [
          { title: 'Compare', points: ['Start from the *thousands*, then hundreds, tens and ones.'], examples: ['4 520 > 4 250', '7 089 < 7 098'] },
        ],
        questions: [
          { type: 'mcq', prompt: '3 405 ___ 3 450', options: ['>', '<', '='], answer: 1 },
          { type: 'mcq', prompt: '9 001 ___ 8 999', options: ['>', '<', '='], answer: 0 },
          { type: 'order', prompt: 'Order from smallest to biggest.', items: ['1 999', '2 019', '2 190', '2 901'] },
          { type: 'num', prompt: 'Smallest 4-digit number?', answer: 1000 },
        ],
      },
      {
        id: 'rounding',
        title: 'Rounding',
        rules: [
          { title: 'Round to the nearest ten', points: ['Look at the *ones*. 0–4: round *down*. 5–9: round *up*.'], examples: ['43 → 40', '47 → 50', '45 → 50'] },
          { title: 'Round to the nearest hundred', points: ['Look at the *tens*.'], examples: ['362 → 400', '326 → 300'] },
        ],
        questions: [
          { type: 'num', prompt: 'Round 68 to the nearest ten.', answer: 70 },
          { type: 'num', prompt: 'Round 134 to the nearest ten.', answer: 130 },
          { type: 'num', prompt: 'Round 750 to the nearest hundred.', answer: 800 },
          { type: 'num', prompt: 'Round 1 240 to the nearest hundred.', answer: 1200 },
          { type: 'tf', prompt: '55 rounded to the nearest ten is 50.', answer: false, explain: '5 rounds up → 60.' },
        ],
      },
    ],
  },
  {
    id: 'g3-math-mult-div',
    grade: 3,
    subject: 'math',
    title: 'Multiplication and Division',
    summary: 'Times tables to 10, multiplying by one digit, sharing and division with remainders.',
    lessons: [
      {
        id: 'tables',
        title: 'Times Tables',
        rules: [
          { title: 'Facts', points: ['Order does not matter: 4 × 7 = 7 × 4.', 'Any number × 1 = the number. Any number × 0 = 0.', 'Any number × 10: add a 0.'] },
        ],
        questions: [
          { type: 'num', prompt: '6 × 7 = ___', answer: 42 },
          { type: 'num', prompt: '8 × 4 = ___', answer: 32 },
          { type: 'num', prompt: '9 × 6 = ___', answer: 54 },
          { type: 'num', prompt: '7 × 8 = ___', answer: 56 },
          { type: 'num', prompt: '25 × 0 = ___', answer: 0 },
          { type: 'num', prompt: '3 × ___ = 27', answer: 9 },
        ],
      },
      {
        id: 'multiply',
        title: 'Multiplying by One Digit',
        rules: [
          { title: 'Column method', points: ['Multiply the *ones*, then the *tens*. Carry when needed.'], examples: ['23 × 4: 3 × 4 = 12 → write 2, carry 1. 2 × 4 = 8, + 1 = 9. Answer *92*.'] },
        ],
        questions: [
          { type: 'num', prompt: '14 × 3 = ___', answer: 42 },
          { type: 'num', prompt: '36 × 2 = ___', answer: 72 },
          { type: 'num', prompt: '125 × 4 = ___', answer: 500 },
          { type: 'num', prompt: 'A box holds 24 eggs. How many eggs in 5 boxes?', answer: 120 },
          { type: 'num', prompt: '40 × 6 = ___', answer: 240 },
        ],
      },
      {
        id: 'division',
        title: 'Division',
        rules: [
          { title: 'Sharing equally', points: ['*Division* shares into equal groups. The sign is *÷*.', '12 ÷ 3 = 4 because 3 × 4 = 12.', 'What is left over is the *remainder*: 14 ÷ 3 = 4 remainder 2.'] },
        ],
        questions: [
          { type: 'num', prompt: '20 ÷ 4 = ___', answer: 5 },
          { type: 'num', prompt: '63 ÷ 9 = ___', answer: 7 },
          { type: 'num', prompt: '48 ÷ 6 = ___', answer: 8 },
          { type: 'num', prompt: '30 sweets are shared by 5 children. How many each?', answer: 6 },
          { type: 'num', prompt: '17 ÷ 5 = 3 remainder ___', answer: 2 },
          { type: 'num', prompt: '29 children sit at tables of 4. How many tables are full?', answer: 7, explain: '29 ÷ 4 = 7 remainder 1.' },
        ],
      },
    ],
  },
  {
    id: 'g3-math-fractions-geometry',
    grade: 3,
    subject: 'math',
    title: 'Fractions, Shapes and Perimeter',
    summary: 'Halves, thirds and quarters, 3D shapes, and the perimeter of shapes.',
    lessons: [
      {
        id: 'fractions',
        title: 'Simple Fractions',
        rules: [
          { title: 'Parts of a whole', points: ['A *fraction* is a part of a whole cut into *equal* parts.', 'In 3/4: the *4* (denominator) is how many parts in all; the *3* (numerator) is how many we take.'], examples: ['1/2 = one half', '1/3 = one third', '1/4 = one quarter'] },
          { title: 'Fraction of a number', points: ['1/4 of 12 = 12 ÷ 4 = 3'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'A pizza is cut into 4 equal parts. You eat 1. You ate ___', options: ['1/2', '1/3', '1/4'], answer: 2 },
          { type: 'num', prompt: '1/2 of 18 = ___', answer: 9 },
          { type: 'num', prompt: '1/3 of 15 = ___', answer: 5 },
          { type: 'mcq', prompt: 'Which is bigger?', options: ['1/2', '1/4'], answer: 0, explain: 'Fewer parts → each part is bigger.' },
          { type: 'tf', prompt: '2/2 is one whole.', answer: true },
        ],
      },
      {
        id: 'solids',
        title: '3D Shapes',
        rules: [
          { title: 'Solids', points: ['*Cube*: 6 square faces, like a dice.', '*Cuboid*: 6 rectangular faces, like a box.', '*Sphere*: round, like a ball.', '*Cylinder*: like a can.', '*Cone*: like an ice-cream cone.', '*Pyramid*: like the pyramids of Egypt.'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match the object with its shape.', pairs: [['ball', 'sphere'], ['dice', 'cube'], ['can', 'cylinder'], ['party hat', 'cone']] },
          { type: 'num', prompt: 'How many faces does a cube have?', answer: 6 },
          { type: 'mcq', prompt: 'A cereal box is a ___', options: ['sphere', 'cuboid', 'cone'], answer: 1 },
          { type: 'tf', prompt: 'A sphere has corners.', answer: false },
        ],
      },
      {
        id: 'perimeter',
        title: 'Perimeter',
        rules: [
          { title: 'Distance around', points: ['The *perimeter* is the distance *around* a shape.', 'Add the lengths of all the sides.'], examples: ['Rectangle 5 cm by 3 cm: 5 + 3 + 5 + 3 = *16 cm*.', 'Square of side 4 cm: 4 × 4 = *16 cm*.'] },
        ],
        questions: [
          { type: 'num', prompt: 'Perimeter of a square with sides of 6 cm?', answer: 24, unit: 'cm' },
          { type: 'num', prompt: 'Perimeter of a rectangle 7 cm long and 2 cm wide?', answer: 18, unit: 'cm' },
          { type: 'num', prompt: 'A triangle has sides 3 cm, 4 cm and 5 cm. Perimeter?', answer: 12, unit: 'cm' },
          { type: 'num', prompt: 'A garden is a square of side 10 m. How much fence goes around it?', answer: 40, unit: 'm' },
        ],
      },
    ],
  },
  // ── Sciences ─────────────────────────────────────────────────────────────
  {
    id: 'g3-sciences-living',
    grade: 3,
    subject: 'sciences',
    title: 'Living Things and Their Needs',
    summary: 'What living things need, plant growth from seeds, and food chains.',
    lessons: [
      {
        id: 'needs',
        title: 'Needs of Living Things',
        rules: [
          { title: 'Needs', points: ['Animals need *food, water, air* and *shelter*.', 'Plants need *water, light, air* and *soil (minerals)*.', 'Plants *make their own food* using sunlight.'] },
        ],
        questions: [
          { type: 'tf', prompt: 'Plants make their own food.', answer: true },
          { type: 'mcq', prompt: 'A plant kept in a dark cupboard will ___', options: ['grow well', 'become weak and yellow', 'grow flowers'], answer: 1 },
          { type: 'sort', prompt: 'Needed by plants or only by animals?', groups: ['Plants need it', 'Only animals need it'], items: [['sunlight', 0], ['shelter like a den', 1], ['soil', 0], ['eating other living things', 1]] },
          { type: 'mcq', prompt: 'Which do all living things need?', options: ['water', 'toys', 'money'], answer: 0 },
        ],
      },
      {
        id: 'seeds',
        title: 'From Seed to Plant',
        rules: [
          { title: 'Germination', points: ['A seed needs *water, air* and *warmth* to *germinate* (start growing).', 'First the *root* grows down, then the *shoot* grows up.'] },
          { title: 'Life cycle', points: ['seed → seedling → plant → flower → fruit with new seeds'] },
        ],
        questions: [
          { type: 'order', prompt: 'Put the life cycle in order.', items: ['seed', 'seedling', 'adult plant', 'flower', 'fruit'] },
          { type: 'mcq', prompt: 'What grows first from a seed?', options: ['the flower', 'the root', 'the fruit'], answer: 1 },
          { type: 'tf', prompt: 'A seed needs water to germinate.', answer: true },
          { type: 'mcq', prompt: 'Where are new seeds found?', options: ['in the fruit', 'in the root', 'in the soil only'], answer: 0 },
        ],
      },
      {
        id: 'food-chains',
        title: 'Food Chains',
        rules: [
          { title: 'Who eats whom?', points: ['A *food chain* shows what eats what.', 'It always starts with a *plant* (a *producer*).', 'Animals are *consumers*.'], examples: ['grass → rabbit → fox', 'leaf → caterpillar → bird → cat'] },
        ],
        questions: [
          { type: 'order', prompt: 'Put the food chain in order.', items: ['grass', 'grasshopper', 'frog', 'snake'] },
          { type: 'mcq', prompt: 'A food chain starts with ___', options: ['a plant', 'a lion', 'water'], answer: 0 },
          { type: 'mcq', prompt: 'In grass → sheep → wolf, who eats the sheep?', options: ['grass', 'wolf'], answer: 1 },
          { type: 'tf', prompt: 'Animals are producers.', answer: false, explain: 'Plants are producers; animals are consumers.' },
        ],
      },
    ],
  },
  {
    id: 'g3-sciences-body',
    grade: 3,
    subject: 'sciences',
    title: 'Bones, Muscles and Safety',
    summary: 'The skeleton, muscles and joints, and staying safe.',
    lessons: [
      {
        id: 'skeleton',
        title: 'The Skeleton',
        rules: [
          { title: 'Our bones', points: ['The *skeleton* holds our body up and gives it shape.', 'The *skull* protects the *brain*.', 'The *ribs* protect the *heart* and *lungs*.', 'The *backbone (spine)* helps us stand straight.'] },
        ],
        questions: [
          { type: 'match', prompt: 'What does it protect?', pairs: [['skull', 'brain'], ['ribs', 'heart and lungs']] },
          { type: 'mcq', prompt: 'Which bone helps us stand straight?', options: ['skull', 'backbone', 'ribs'], answer: 1 },
          { type: 'tf', prompt: 'Milk helps make bones strong.', answer: true },
          { type: 'mcq', prompt: 'The skeleton is made of ___', options: ['muscles', 'bones', 'skin'], answer: 1 },
        ],
      },
      {
        id: 'muscles',
        title: 'Muscles and Joints',
        rules: [
          { title: 'Moving', points: ['*Muscles* pull on bones to move them.', 'A *joint* is where two bones meet: knee, elbow, shoulder.', '*Exercise* makes muscles strong.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Where two bones meet is a ___', options: ['muscle', 'joint', 'skull'], answer: 1 },
          { type: 'sort', prompt: 'Joint or not a joint?', groups: ['Joint', 'Not a joint'], items: [['knee', 0], ['nose', 1], ['elbow', 0], ['ear', 1], ['wrist', 0]] },
          { type: 'tf', prompt: 'Muscles pull bones to make them move.', answer: true },
          { type: 'mcq', prompt: 'What makes muscles stronger?', options: ['watching TV', 'exercise', 'sleeping all day'], answer: 1 },
        ],
      },
      {
        id: 'safety',
        title: 'Staying Safe',
        rules: [
          { title: 'Safety rules', points: ['Cross the road at a *crossing*, and look *left and right*.', 'Wear a *seat belt* in the car and a *helmet* on a bike.', 'Never touch electric sockets or play with fire.', 'Medicines only from a parent or doctor.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Safe or dangerous?', groups: ['Safe', 'Dangerous'], items: [['wearing a helmet', 0], ['playing with matches', 1], ['using a seat belt', 0], ['touching a socket', 1], ['running across a road', 1]] },
          { type: 'mcq', prompt: 'Before crossing the road we ___', options: ['run fast', 'look left and right', 'close our eyes'], answer: 1 },
          { type: 'tf', prompt: 'We can take any medicine we find at home.', answer: false },
          { type: 'mcq', prompt: 'In an emergency in Lebanon, call the Red Cross on ___', options: ['140', '911', '123'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 'g3-sciences-physical',
    grade: 3,
    subject: 'sciences',
    title: 'Light, Magnets and Forces',
    summary: 'Light and shadows, magnets, and pushes and pulls.',
    lessons: [
      {
        id: 'light',
        title: 'Light and Shadows',
        rules: [
          { title: 'Light', points: ['*Light sources* give light: Sun, lamp, candle, fire.', 'Light travels in *straight lines*.', '*Transparent* things let light through (glass). *Opaque* things block it (wood).', 'A *shadow* forms when an opaque object blocks light.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Light source or not?', groups: ['Light source', 'Not a light source'], items: [['Sun', 0], ['mirror', 1], ['candle', 0], ['Moon', 1], ['torch', 0]], explain: 'The Moon and a mirror only reflect light.' },
          { type: 'mcq', prompt: 'Which is transparent?', options: ['window glass', 'a book', 'a wall'], answer: 0 },
          { type: 'tf', prompt: 'A shadow forms when light is blocked.', answer: true },
          { type: 'mcq', prompt: 'At noon, when the Sun is high, shadows are ___', options: ['longest', 'shortest'], answer: 1 },
        ],
      },
      {
        id: 'magnets',
        title: 'Magnets',
        rules: [
          { title: 'Magnets', points: ['A magnet *attracts* things made of *iron* and *steel*.', 'It does not attract wood, plastic, glass or paper.', 'A magnet has a *north* and a *south* pole.', 'Like poles *repel* (push apart). Unlike poles *attract*.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Attracted by a magnet?', groups: ['Yes', 'No'], items: [['iron nail', 0], ['plastic ruler', 1], ['steel paper clip', 0], ['wooden pencil', 1], ['glass marble', 1]] },
          { type: 'mcq', prompt: 'North pole near north pole: they ___', options: ['attract', 'repel'], answer: 1 },
          { type: 'mcq', prompt: 'North pole near south pole: they ___', options: ['attract', 'repel'], answer: 0 },
          { type: 'tf', prompt: 'Magnets attract all metals and paper.', answer: false },
        ],
      },
      {
        id: 'forces',
        title: 'Pushes and Pulls',
        rules: [
          { title: 'Forces', points: ['A *force* is a *push* or a *pull*.', 'A force can make something *start moving*, *stop*, *change direction* or *change shape*.', '*Gravity* pulls things down to the Earth.', '*Friction* slows moving things down.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Push or pull?', groups: ['Push', 'Pull'], items: [['kicking a ball', 0], ['opening a drawer', 1], ['pushing a trolley', 0], ['pulling a rope', 1]] },
          { type: 'mcq', prompt: 'What makes an apple fall from a tree?', options: ['friction', 'gravity', 'magnetism'], answer: 1 },
          { type: 'mcq', prompt: 'A ball rolls farther on ___', options: ['smooth tiles', 'thick carpet'], answer: 0, explain: 'Less friction.' },
          { type: 'tf', prompt: 'Squeezing clay changes its shape. This is a force.', answer: true },
        ],
      },
    ],
  },
];
