// Grade 2 worksheets (Lebanese CRDP curriculum, English track): English, Mathematics, Sciences.
import type { Unit } from '../types';

export const g2Units: Unit[] = [
  // ── English ──────────────────────────────────────────────────────────────
  {
    id: 'g2-english-nouns',
    grade: 2,
    subject: 'english',
    title: 'Nouns',
    summary: 'Common and proper nouns, plurals with -s, -es and -ies, and a few irregular plurals.',
    lessons: [
      {
        id: 'common-proper',
        title: 'Common and Proper Nouns',
        rules: [
          { title: 'Nouns', points: ['A *noun* names a person, animal, place or thing.', 'A *proper noun* is a special name. It starts with a *capital letter*.'], examples: ['common: girl, city, day', 'proper: *Maya*, *Beirut*, *Monday*'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Common or proper noun?', groups: ['Common', 'Proper'], items: [['boy', 0], ['Rami', 1], ['country', 0], ['Lebanon', 1], ['month', 0], ['July', 1]] },
          { type: 'mcq', prompt: 'Which word needs a capital letter?', options: ['school', 'tripoli', 'river', 'teacher'], answer: 1, explain: 'Tripoli is the name of a city.' },
          { type: 'mcq', prompt: 'Find the noun: "The cat sleeps."', options: ['The', 'cat', 'sleeps'], answer: 1 },
          { type: 'tf', prompt: '"sidon" should be written "Sidon".', answer: true },
          { type: 'match', prompt: 'Match the common noun with a proper noun.', pairs: [['city', 'Byblos'], ['day', 'Friday'], ['river', 'Litani'], ['country', 'Lebanon']] },
        ],
      },
      {
        id: 'plurals',
        title: 'Plurals: -s, -es, -ies',
        rules: [
          { title: 'Making plurals', points: ['Most nouns add *-s*: book → books.', 'Nouns ending in *-s, -sh, -ch, -x* add *-es*: box → boxes, bus → buses.', 'Consonant + *y* → *-ies*: baby → babies.'] },
        ],
        questions: [
          { type: 'fill', prompt: 'one fox → two ___', answers: ['foxes'] },
          { type: 'fill', prompt: 'one lunch → two ___', answers: ['lunches'] },
          { type: 'fill', prompt: 'one city → two ___', answers: ['cities'] },
          { type: 'fill', prompt: 'one bird → two ___', answers: ['birds'] },
          { type: 'match', prompt: 'Match.', pairs: [['dish', 'dishes'], ['party', 'parties'], ['toy', 'toys'], ['glass', 'glasses']] },
          { type: 'tf', prompt: 'The plural of "lady" is "ladys".', answer: false, explain: 'ladies' },
        ],
      },
      {
        id: 'irregular-plurals',
        title: 'Special Plurals',
        rules: [
          { title: 'No -s!', points: ['Some nouns change in a special way.'], examples: ['man → *men*', 'woman → *women*', 'child → *children*', 'foot → *feet*', 'tooth → *teeth*', 'mouse → *mice*', 'sheep → *sheep*'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match each noun with its plural.', pairs: [['child', 'children'], ['foot', 'feet'], ['mouse', 'mice'], ['man', 'men']] },
          { type: 'fill', prompt: 'I brush my ___ (tooth) every night.', answers: ['teeth'] },
          { type: 'mcq', prompt: 'There are five ___ on the farm.', options: ['sheeps', 'sheep', 'sheepes'], answer: 1 },
          { type: 'tf', prompt: '"womans" is correct.', answer: false, explain: 'women' },
          { type: 'fill', prompt: 'The ___ (child) are playing.', answers: ['children'] },
        ],
      },
    ],
  },
  {
    id: 'g2-english-verbs',
    grade: 2,
    subject: 'english',
    title: 'Action Words',
    summary: 'Verbs, the present simple with he / she / it, and the present continuous.',
    lessons: [
      {
        id: 'verbs',
        title: 'What Is a Verb?',
        rules: [
          { title: 'Verbs', points: ['A *verb* is an action word: what someone *does*.'], examples: ['run, jump, eat, read, swim, write, sing'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Find the verb: "Birds fly."', options: ['Birds', 'fly'], answer: 1 },
          { type: 'sort', prompt: 'Noun or verb?', groups: ['Noun', 'Verb'], items: [['jump', 1], ['table', 0], ['read', 1], ['apple', 0], ['swim', 1], ['garden', 0]] },
          { type: 'mcq', prompt: 'Which word is an action?', options: ['blue', 'kick', 'happy', 'chair'], answer: 1 },
          { type: 'match', prompt: 'What do we do with it?', pairs: [['a book', 'read'], ['a ball', 'kick'], ['a song', 'sing'], ['a letter', 'write']] },
        ],
      },
      {
        id: 'present-simple',
        title: 'Every Day: the Present Simple',
        rules: [
          { title: 'Habits', points: ['We use the present simple for things we do *every day*.', 'With *he, she, it* add *-s*: he plays, she reads.', 'go → goes, watch → watches.'], examples: ['I *walk* to school.', 'Rami *walks* to school.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'She ___ milk every morning.', options: ['drink', 'drinks'], answer: 1 },
          { type: 'mcq', prompt: 'They ___ football on Sunday.', options: ['play', 'plays'], answer: 0 },
          { type: 'fill', prompt: 'My dad ___ (go) to work at 7.', answers: ['goes'] },
          { type: 'fill', prompt: 'Lina ___ (watch) cartoons.', answers: ['watches'] },
          { type: 'tf', prompt: '"He like apples." is correct.', answer: false, explain: 'He likes apples.' },
          { type: 'fill', prompt: 'We ___ (eat) lunch at school.', answers: ['eat'] },
        ],
      },
      {
        id: 'present-continuous',
        title: 'Right Now: -ing',
        rules: [
          { title: 'Happening now', points: ['*am / is / are + verb-ing* tells what is happening *now*.'], examples: ['I *am reading*.', 'She *is singing*.', 'They *are running*.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Look! The baby ___ .', options: ['sleep', 'is sleeping', 'are sleeping'], answer: 1 },
          { type: 'fill', prompt: 'We are ___ (play) in the park now.', answers: ['playing'] },
          { type: 'fill', prompt: 'I ___ drawing a picture.', answers: ['am'] },
          { type: 'mcq', prompt: 'The boys ___ swimming.', options: ['is', 'are', 'am'], answer: 1 },
          { type: 'order', prompt: 'Put the words in order.', items: ['Mum', 'is', 'cooking', 'dinner.'] },
        ],
      },
    ],
  },
  {
    id: 'g2-english-describe',
    grade: 2,
    subject: 'english',
    title: 'Describing and Asking',
    summary: 'Adjectives, opposites, and question words.',
    lessons: [
      {
        id: 'adjectives',
        title: 'Adjectives',
        rules: [
          { title: 'Describing words', points: ['An *adjective* describes a noun: its size, colour, shape or feeling.'], examples: ['a *big* house', 'a *red* apple', 'a *happy* girl'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Find the adjective: "a tall tree"', options: ['a', 'tall', 'tree'], answer: 1 },
          { type: 'sort', prompt: 'Noun or adjective?', groups: ['Noun', 'Adjective'], items: [['small', 1], ['dog', 0], ['soft', 1], ['bed', 0], ['hot', 1], ['sun', 0]] },
          { type: 'mcq', prompt: 'The lemon is ___', options: ['sour', 'run', 'chair'], answer: 0 },
          { type: 'tf', prompt: '"green" is an adjective.', answer: true },
        ],
      },
      {
        id: 'opposites',
        title: 'Opposites',
        rules: [
          { title: 'Opposites', points: ['Opposites mean very different things.'], examples: ['big ↔ small', 'hot ↔ cold', 'fast ↔ slow', 'happy ↔ sad', 'open ↔ closed'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match each word with its opposite.', pairs: [['hot', 'cold'], ['fast', 'slow'], ['up', 'down'], ['day', 'night']] },
          { type: 'fill', prompt: 'An elephant is big. A mouse is ___.', answers: ['small', 'little', 'tiny'] },
          { type: 'mcq', prompt: 'The opposite of "happy" is ___', options: ['glad', 'sad', 'kind'], answer: 1 },
          { type: 'mcq', prompt: 'The opposite of "open" is ___', options: ['closed', 'empty', 'full'], answer: 0 },
        ],
      },
      {
        id: 'questions',
        title: 'Question Words',
        rules: [
          { title: 'Wh- questions', points: ['*Who* → a person.', '*What* → a thing.', '*Where* → a place.', '*When* → a time.', 'A question ends with a *question mark* ( ? ).'] },
        ],
        questions: [
          { type: 'mcq', prompt: '___ is your name?', options: ['Who', 'What', 'Where'], answer: 1 },
          { type: 'mcq', prompt: '___ do you live? — In Tyre.', options: ['When', 'Where', 'Who'], answer: 1 },
          { type: 'mcq', prompt: '___ is your teacher? — Miss Rana.', options: ['Who', 'What', 'When'], answer: 0 },
          { type: 'mcq', prompt: '___ is your birthday? — In May.', options: ['Where', 'When', 'Who'], answer: 1 },
          { type: 'match', prompt: 'Match.', pairs: [['Who', 'a person'], ['Where', 'a place'], ['When', 'a time'], ['What', 'a thing']] },
          { type: 'tf', prompt: 'A question ends with a full stop.', answer: false },
        ],
      },
    ],
  },
  // ── Mathematics ──────────────────────────────────────────────────────────
  {
    id: 'g2-math-numbers',
    grade: 2,
    subject: 'math',
    title: 'Numbers to 1000',
    summary: 'Hundreds, tens and ones, comparing and ordering, odd and even.',
    lessons: [
      {
        id: 'place-value',
        title: 'Hundreds, Tens and Ones',
        rules: [
          { title: 'Place value', points: ['*10 tens* = *1 hundred*.', 'In 347: *3* hundreds, *4* tens, *7* ones.', '347 = 300 + 40 + 7'] },
        ],
        questions: [
          { type: 'num', prompt: '5 hundreds, 2 tens, 6 ones = ___', answer: 526 },
          { type: 'num', prompt: 'How many hundreds are in 830?', answer: 8 },
          { type: 'num', prompt: 'What is the value of the 4 in 248?', answer: 40 },
          { type: 'num', prompt: '600 + 9 = ___', answer: 609 },
          { type: 'num', prompt: '400 + 70 + 3 = ___', answer: 473 },
          { type: 'tf', prompt: 'In 905 there are 0 tens.', answer: true },
        ],
      },
      {
        id: 'compare-order',
        title: 'Comparing and Ordering',
        rules: [
          { title: 'Compare', points: ['Compare the *hundreds* first, then the *tens*, then the *ones*.'], examples: ['452 > 425', '318 < 381'] },
        ],
        questions: [
          { type: 'mcq', prompt: '609 ___ 690', options: ['>', '<', '='], answer: 1 },
          { type: 'mcq', prompt: '771 ___ 717', options: ['>', '<', '='], answer: 0 },
          { type: 'order', prompt: 'Order from smallest to biggest.', items: ['156', '165', '516', '651'] },
          { type: 'num', prompt: 'What is 10 more than 390?', answer: 400 },
          { type: 'num', prompt: 'What is 100 less than 725?', answer: 625 },
          { type: 'num', prompt: 'Biggest 3-digit number you can make with 4, 9, 2?', answer: 942 },
        ],
      },
      {
        id: 'odd-even',
        title: 'Odd and Even',
        rules: [
          { title: 'Odd and even', points: ['*Even* numbers end in *0, 2, 4, 6, 8*. They can be shared into 2 equal groups.', '*Odd* numbers end in *1, 3, 5, 7, 9*.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Odd or even?', groups: ['Odd', 'Even'], items: [['14', 1], ['23', 0], ['50', 1], ['97', 0], ['108', 1], ['365', 0]] },
          { type: 'tf', prompt: '76 is an even number.', answer: true },
          { type: 'num', prompt: 'Count by 2: 30, 32, 34, ___', answer: 36 },
          { type: 'num', prompt: 'Count by 5: 45, 50, 55, ___', answer: 60 },
          { type: 'mcq', prompt: 'Which is odd?', options: ['42', '88', '61', '100'], answer: 2 },
        ],
      },
    ],
  },
  {
    id: 'g2-math-operations',
    grade: 2,
    subject: 'math',
    title: 'Adding, Subtracting and Multiplying',
    summary: 'Adding and subtracting with carrying and borrowing, and the meaning of multiplication.',
    lessons: [
      {
        id: 'add-carry',
        title: 'Adding with Carrying',
        rules: [
          { title: 'Column addition', points: ['Add the *ones* first. If you get 10 or more, *carry* 1 ten to the tens column.'], examples: ['47 + 35: ones 7 + 5 = 12 → write 2, carry 1. Tens 4 + 3 + 1 = 8. Answer *82*.'] },
        ],
        questions: [
          { type: 'num', prompt: '38 + 24 = ___', answer: 62 },
          { type: 'num', prompt: '56 + 37 = ___', answer: 93 },
          { type: 'num', prompt: '125 + 48 = ___', answer: 173 },
          { type: 'num', prompt: '209 + 391 = ___', answer: 600 },
          { type: 'num', prompt: 'A school has 156 girls and 137 boys. How many children?', answer: 293 },
        ],
      },
      {
        id: 'subtract-borrow',
        title: 'Subtracting with Borrowing',
        rules: [
          { title: 'Column subtraction', points: ['Subtract the *ones* first. If the top digit is smaller, *borrow* 1 ten (10 ones).'], examples: ['52 − 27: 2 − 7 is not possible → borrow: 12 − 7 = 5. Tens 4 − 2 = 2. Answer *25*.'] },
        ],
        questions: [
          { type: 'num', prompt: '64 − 28 = ___', answer: 36 },
          { type: 'num', prompt: '80 − 45 = ___', answer: 35 },
          { type: 'num', prompt: '352 − 127 = ___', answer: 225 },
          { type: 'num', prompt: '500 − 230 = ___', answer: 270 },
          { type: 'num', prompt: 'A bus has 45 seats. 29 are taken. How many are empty?', answer: 16 },
        ],
      },
      {
        id: 'multiplication',
        title: 'Multiplication',
        rules: [
          { title: 'Equal groups', points: ['*Multiplication* is adding equal groups. The sign is *×*.', '3 groups of 4 = 4 + 4 + 4 = 3 × 4 = 12'] },
          { title: 'Tables to learn', points: ['The *2, 5 and 10* tables.'], examples: ['2 × 6 = 12', '5 × 4 = 20', '10 × 7 = 70'] },
        ],
        questions: [
          { type: 'num', prompt: '5 + 5 + 5 = 3 × 5 = ___', answer: 15 },
          { type: 'num', prompt: '2 × 8 = ___', answer: 16 },
          { type: 'num', prompt: '5 × 7 = ___', answer: 35 },
          { type: 'num', prompt: '10 × 9 = ___', answer: 90 },
          { type: 'num', prompt: 'A spider has 8 legs. How many legs do 2 spiders have?', answer: 16 },
          { type: 'match', prompt: 'Match.', pairs: [['4 + 4 + 4', '3 × 4'], ['2 + 2', '2 × 2'], ['6 + 6 + 6 + 6', '4 × 6']] },
        ],
      },
    ],
  },
  {
    id: 'g2-math-measure',
    grade: 2,
    subject: 'math',
    title: 'Measures, Money and Time',
    summary: 'Metres and centimetres, kilograms, Lebanese money, and time to the half hour.',
    lessons: [
      {
        id: 'length-mass',
        title: 'Length and Mass',
        rules: [
          { title: 'Length', points: ['*1 m* (metre) = *100 cm* (centimetres).', 'Small things in cm, long things in m.'] },
          { title: 'Mass', points: ['We weigh in *kilograms (kg)* and *grams (g)*.', '*1 kg* = *1000 g*.'] },
        ],
        questions: [
          { type: 'num', prompt: '1 m = ___ cm', answer: 100 },
          { type: 'mcq', prompt: 'A pencil is about 15 ___ long.', options: ['cm', 'm', 'kg'], answer: 0 },
          { type: 'mcq', prompt: 'A classroom is about 8 ___ long.', options: ['cm', 'm', 'g'], answer: 1 },
          { type: 'mcq', prompt: 'Which is heavier?', options: ['a feather', 'a watermelon'], answer: 1 },
          { type: 'num', prompt: '1 kg = ___ g', answer: 1000 },
        ],
      },
      {
        id: 'money',
        title: 'Money',
        rules: [
          { title: 'Lebanese money', points: ['In Lebanon we pay with the *Lebanese pound (LBP)*, also called the lira.', 'Add the prices to find the total. Subtract to find the change.'], examples: ['A pen costs 50 000 LBP and a notebook 100 000 LBP. Total: *150 000 LBP*.'] },
        ],
        questions: [
          { type: 'num', prompt: 'A juice costs 30 000 LBP and a sandwich 70 000 LBP. Total?', answer: 100000, unit: 'LBP' },
          { type: 'num', prompt: 'You pay 100 000 LBP for a 60 000 LBP toy. Change?', answer: 40000, unit: 'LBP' },
          { type: 'num', prompt: 'How many 10 000 LBP notes make 50 000 LBP?', answer: 5 },
          { type: 'tf', prompt: 'The money of Lebanon is the Lebanese pound.', answer: true },
        ],
      },
      {
        id: 'time',
        title: 'Time: Half Past',
        rules: [
          { title: 'Half past', points: ['When the long hand points to *6*, it is *half past*.', '1 hour = *60 minutes*. Half an hour = *30 minutes*.'], examples: ['Short hand between 4 and 5, long hand on 6 → *half past 4* (4:30).'] },
          { title: 'Calendar', points: ['1 week = 7 days. 1 year = 12 months.'] },
        ],
        questions: [
          { type: 'mcq', prompt: '8:30 is ___', options: ['8 o\'clock', 'half past 8', 'half past 9'], answer: 1 },
          { type: 'num', prompt: '1 hour = ___ minutes', answer: 60 },
          { type: 'num', prompt: 'How many months are in a year?', answer: 12 },
          { type: 'order', prompt: 'Put the months in order.', items: ['January', 'February', 'March', 'April'] },
          { type: 'mcq', prompt: 'At half past, the long hand points to ___', options: ['12', '3', '6'], answer: 2 },
          { type: 'num', prompt: 'School starts at 8:00 and the first break is 2 hours later. At what hour is the break?', answer: 10 },
        ],
      },
    ],
  },
  // ── Sciences ─────────────────────────────────────────────────────────────
  {
    id: 'g2-sciences-animals',
    grade: 2,
    subject: 'sciences',
    title: 'Animals',
    summary: 'Animal groups, what animals eat, and how animals are born.',
    lessons: [
      {
        id: 'animal-groups',
        title: 'Animal Groups',
        rules: [
          { title: 'Body coverings', points: ['*Mammals* have *hair or fur* and drink milk when young: cat, cow, human.', '*Birds* have *feathers* and wings.', '*Fish* have *scales* and fins, and breathe with gills.', '*Reptiles* have dry *scales*: snake, lizard, turtle.'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match the animal group with its covering.', pairs: [['bird', 'feathers'], ['fish', 'wet scales and fins'], ['mammal', 'hair or fur'], ['reptile', 'dry scales']] },
          { type: 'sort', prompt: 'Bird or mammal?', groups: ['Bird', 'Mammal'], items: [['eagle', 0], ['goat', 1], ['pigeon', 0], ['dog', 1], ['owl', 0], ['rabbit', 1]] },
          { type: 'mcq', prompt: 'A lizard is a ___', options: ['fish', 'reptile', 'bird'], answer: 1 },
          { type: 'tf', prompt: 'Fish breathe with gills.', answer: true },
        ],
      },
      {
        id: 'animal-food',
        title: 'What Do Animals Eat?',
        rules: [
          { title: 'Food', points: ['*Herbivores* eat only plants: cow, rabbit, sheep.', '*Carnivores* eat other animals: lion, wolf, eagle.', '*Omnivores* eat plants and animals: bear, hen, human.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Herbivore or carnivore?', groups: ['Herbivore', 'Carnivore'], items: [['cow', 0], ['lion', 1], ['rabbit', 0], ['wolf', 1], ['sheep', 0], ['tiger', 1]] },
          { type: 'mcq', prompt: 'An animal that eats plants and meat is an ___', options: ['herbivore', 'carnivore', 'omnivore'], answer: 2 },
          { type: 'tf', prompt: 'A lion is a herbivore.', answer: false },
          { type: 'mcq', prompt: 'What does a rabbit eat?', options: ['carrots and grass', 'mice', 'fish'], answer: 0 },
        ],
      },
      {
        id: 'animal-babies',
        title: 'Animal Babies',
        rules: [
          { title: 'How babies are born', points: ['Some animals are born *alive* from their mother: cat, cow, human.', 'Some *hatch from eggs*: hen, turtle, fish.'] },
          { title: 'Baby names', points: ['cat → *kitten*, dog → *puppy*, hen → *chick*, cow → *calf*, sheep → *lamb*'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match the animal with its baby.', pairs: [['cat', 'kitten'], ['dog', 'puppy'], ['hen', 'chick'], ['sheep', 'lamb']] },
          { type: 'sort', prompt: 'Born alive or hatches from an egg?', groups: ['Born alive', 'From an egg'], items: [['cow', 0], ['duck', 1], ['horse', 0], ['turtle', 1], ['goat', 0], ['snake', 1]] },
          { type: 'order', prompt: 'Life of a hen: put in order.', items: ['egg', 'chick', 'young hen', 'adult hen'] },
          { type: 'tf', prompt: 'A calf is a baby cow.', answer: true },
        ],
      },
    ],
  },
  {
    id: 'g2-sciences-health',
    grade: 2,
    subject: 'sciences',
    title: 'Food and Health',
    summary: 'Food groups, a healthy meal, and caring for our teeth.',
    lessons: [
      {
        id: 'food-groups',
        title: 'Food Groups',
        rules: [
          { title: 'Food groups', points: ['*Fruits and vegetables*: apples, carrots — vitamins.', '*Bread and grains*: bread, rice, burghul — energy.', '*Meat, fish, eggs, beans*: help us grow.', '*Milk and dairy*: milk, labneh, cheese — strong bones and teeth.'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match the food with its group.', pairs: [['labneh', 'dairy'], ['lentils', 'beans and meat group'], ['bread', 'grains'], ['orange', 'fruits']] },
          { type: 'mcq', prompt: 'Which food gives strong bones?', options: ['milk', 'candy', 'chips'], answer: 0 },
          { type: 'sort', prompt: 'Fruit or vegetable?', groups: ['Fruit', 'Vegetable'], items: [['apple', 0], ['cucumber', 1], ['banana', 0], ['lettuce', 1], ['grapes', 0], ['potato', 1]] },
          { type: 'tf', prompt: 'Rice and bread give us energy.', answer: true },
        ],
      },
      {
        id: 'healthy-meal',
        title: 'A Healthy Meal',
        rules: [
          { title: 'Balanced meal', points: ['A healthy meal has food from *different groups*.', 'Eat *less* sugar, salt and fried food.', 'Drink plenty of *water*.'], examples: ['Tabbouleh, grilled chicken, bread and a glass of water.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Which is the healthiest drink?', options: ['soda', 'water', 'energy drink'], answer: 1 },
          { type: 'sort', prompt: 'Eat often or eat a little?', groups: ['Eat often', 'Eat a little'], items: [['vegetables', 0], ['sweets', 1], ['fruit', 0], ['chips', 1], ['fried food', 1]] },
          { type: 'tf', prompt: 'A healthy meal has food from only one group.', answer: false },
          { type: 'mcq', prompt: 'Which breakfast is healthier?', options: ['cake and soda', 'labneh, bread and cucumber'], answer: 1 },
        ],
      },
      {
        id: 'teeth',
        title: 'Our Teeth',
        rules: [
          { title: 'Teeth', points: ['Children have *20 milk teeth*. They fall out and *permanent teeth* grow.', 'Sugar causes *cavities* (holes in teeth).', 'Brush *twice a day* and visit the *dentist*.'] },
        ],
        questions: [
          { type: 'num', prompt: 'How many milk teeth does a child have?', answer: 20 },
          { type: 'mcq', prompt: 'What causes cavities?', options: ['too much sugar', 'water', 'vegetables'], answer: 0 },
          { type: 'mcq', prompt: 'Who looks after our teeth?', options: ['a vet', 'a dentist', 'a pilot'], answer: 1 },
          { type: 'tf', prompt: 'We should brush our teeth twice a day.', answer: true },
        ],
      },
    ],
  },
  {
    id: 'g2-sciences-matter',
    grade: 2,
    subject: 'sciences',
    title: 'Water and Matter',
    summary: 'Solids, liquids and gases, water changes, and where water comes from.',
    lessons: [
      {
        id: 'states',
        title: 'Solids, Liquids and Gases',
        rules: [
          { title: 'Three states', points: ['A *solid* keeps its shape: stone, ice, book.', 'A *liquid* flows and takes the shape of its container: water, milk, oil.', 'A *gas* spreads everywhere and we often cannot see it: air, steam.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Solid or liquid?', groups: ['Solid', 'Liquid'], items: [['rock', 0], ['juice', 1], ['spoon', 0], ['oil', 1], ['ice cube', 0], ['milk', 1]] },
          { type: 'mcq', prompt: 'Air is a ___', options: ['solid', 'liquid', 'gas'], answer: 2 },
          { type: 'tf', prompt: 'A liquid keeps its own shape.', answer: false },
          { type: 'mcq', prompt: 'Which one can be poured?', options: ['water', 'wood', 'a coin'], answer: 0 },
        ],
      },
      {
        id: 'water-changes',
        title: 'Water Changes',
        rules: [
          { title: 'Heat and cold', points: ['Water *freezes* into *ice* when it is very cold.', 'Ice *melts* into water when it is warm.', 'Water *boils* and becomes *steam* (water vapour) when heated a lot.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Ice left in the sun ___', options: ['melts', 'freezes', 'grows'], answer: 0 },
          { type: 'mcq', prompt: 'Water in the freezer becomes ___', options: ['steam', 'ice', 'air'], answer: 1 },
          { type: 'mcq', prompt: 'Boiling water makes ___', options: ['ice', 'steam', 'snow'], answer: 1 },
          { type: 'match', prompt: 'Match.', pairs: [['water → ice', 'freezing'], ['ice → water', 'melting'], ['water → steam', 'boiling']] },
        ],
      },
      {
        id: 'water-uses',
        title: 'Using Water Wisely',
        rules: [
          { title: 'Water', points: ['All living things need water.', 'We get water from *rain*, *rivers*, *springs* and *wells*.', 'Save water: turn off the tap while brushing, fix leaking taps.'] },
        ],
        questions: [
          { type: 'tf', prompt: 'Plants and animals need water.', answer: true },
          { type: 'sort', prompt: 'Saves water or wastes water?', groups: ['Saves', 'Wastes'], items: [['closing the tap', 0], ['a leaking tap', 1], ['a short shower', 0], ['washing the car with a hose all day', 1]] },
          { type: 'mcq', prompt: 'Where does river water come from?', options: ['rain and snow', 'the Moon', 'stones'], answer: 0 },
          { type: 'mcq', prompt: 'The Litani is a ___ in Lebanon.', options: ['mountain', 'river', 'city'], answer: 1 },
        ],
      },
    ],
  },
];
