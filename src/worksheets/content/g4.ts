// Grade 4 worksheets (Lebanese CRDP curriculum, English track): English, Mathematics, Sciences.
import type { Unit } from '../types';

export const g4Units: Unit[] = [
  // ── English ──────────────────────────────────────────────────────────────
  {
    id: 'g4-english-tenses',
    grade: 4,
    subject: 'english',
    title: 'Present and Past',
    summary: 'Present simple and continuous, past simple and past continuous.',
    lessons: [
      {
        id: 'present',
        title: 'Present Simple or Continuous?',
        rules: [
          { title: 'Two presents', points: ['*Present simple*: habits and facts. Signal words: *always, usually, often, every day*.', '*Present continuous*: happening now. Signal words: *now, at the moment, Look!*'], examples: ['I *usually walk* to school, but today I *am taking* the bus.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Water ___ at 100 °C.', options: ['boils', 'is boiling'], answer: 0 },
          { type: 'mcq', prompt: 'Be quiet! The baby ___ .', options: ['sleeps', 'is sleeping'], answer: 1 },
          { type: 'fill', prompt: 'My brother often ___ (play) chess.', answers: ['plays'] },
          { type: 'fill', prompt: 'Look! It ___ (snow).', answers: ['is snowing', "'s snowing"] },
          { type: 'sort', prompt: 'Which tense do these signal words go with?', groups: ['Present simple', 'Present continuous'], items: [['every day', 0], ['right now', 1], ['usually', 0], ['at the moment', 1], ['never', 0]] },
        ],
      },
      {
        id: 'past-simple',
        title: 'The Past Simple',
        rules: [
          { title: 'Finished actions', points: ['Use it for actions *finished* in the past. Signal words: *yesterday, last week, ago, in 2020*.', 'Questions: *Did* + subject + base verb? — Did you see it?', 'Negatives: *didn\'t* + base verb.'] },
        ],
        questions: [
          { type: 'fill', prompt: 'Two days ago we ___ (travel) to Jbeil.', answers: ['travelled', 'traveled'] },
          { type: 'fill', prompt: 'She ___ (not / come) to the party.', answers: ["didn't come", 'did not come'] },
          { type: 'mcq', prompt: '___ you finish your homework?', options: ['Do', 'Did', 'Was'], answer: 1 },
          { type: 'fill', prompt: 'Rami ___ (take) many photos last summer.', answers: ['took'] },
          { type: 'tf', prompt: '"Did she went home?" is correct.', answer: false, explain: 'Did she go home?' },
        ],
      },
      {
        id: 'past-continuous',
        title: 'The Past Continuous',
        rules: [
          { title: 'In progress in the past', points: ['*was / were + verb-ing*.', 'Often with the past simple and *when* / *while*.'], examples: ['I *was reading* when the phone *rang*.', 'While we *were eating*, it started to rain.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'At 8 pm yesterday, I ___ TV.', options: ['watched', 'was watching', 'am watching'], answer: 1 },
          { type: 'fill', prompt: 'They ___ (play) football when it started to rain.', answers: ['were playing'] },
          { type: 'mcq', prompt: 'While she was cooking, she ___ her finger.', options: ['cut', 'was cutting', 'cuts'], answer: 0 },
          { type: 'fill', prompt: 'What ___ you doing at 9 o\'clock?', answers: ['were'] },
        ],
      },
    ],
  },
  {
    id: 'g4-english-grammar',
    grade: 4,
    subject: 'english',
    title: 'Words in Sentences',
    summary: 'Adverbs, prepositions of place and time, and countable and uncountable nouns.',
    lessons: [
      {
        id: 'adverbs',
        title: 'Adverbs of Manner',
        rules: [
          { title: 'How?', points: ['An *adverb* describes a verb: *how* something is done.', 'Usually adjective + *-ly*: quick → quickly. happy → happily.', 'Special: good → *well*, fast → *fast*, hard → *hard*.'] },
        ],
        questions: [
          { type: 'fill', prompt: 'The turtle walks ___ (slow).', answers: ['slowly'] },
          { type: 'fill', prompt: 'Maya sings very ___ (good).', answers: ['well'] },
          { type: 'mcq', prompt: 'He shouted ___ .', options: ['angry', 'angrily'], answer: 1 },
          { type: 'match', prompt: 'Match.', pairs: [['careful', 'carefully'], ['easy', 'easily'], ['quiet', 'quietly'], ['fast', 'fast']] },
        ],
      },
      {
        id: 'prepositions',
        title: 'Prepositions',
        rules: [
          { title: 'Place', points: ['*in, on, under, next to, behind, in front of, between*'] },
          { title: 'Time', points: ['*at* + clock time: at 7 o\'clock.', '*on* + days and dates: on Monday, on 22 November.', '*in* + months, years, seasons: in May, in 2025, in winter.'] },
        ],
        questions: [
          { type: 'mcq', prompt: 'Lebanon\'s Independence Day is ___ 22 November.', options: ['in', 'on', 'at'], answer: 1 },
          { type: 'mcq', prompt: 'School starts ___ 8 o\'clock.', options: ['in', 'on', 'at'], answer: 2 },
          { type: 'mcq', prompt: 'It snows ___ winter.', options: ['in', 'on', 'at'], answer: 0 },
          { type: 'fill', prompt: 'The cat is hiding ___ the bed. (below it)', answers: ['under'] },
          { type: 'fill', prompt: 'The bank is ___ the school and the bakery.', answers: ['between'] },
        ],
      },
      {
        id: 'countable',
        title: 'Countable and Uncountable',
        rules: [
          { title: 'Can we count it?', points: ['*Countable*: apples, chairs → *many*, *a few*, *How many?*', '*Uncountable*: water, rice, sugar, bread → *much*, *a little*, *How much?*', '*some* in positive sentences, *any* in questions and negatives.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Countable or uncountable?', groups: ['Countable', 'Uncountable'], items: [['egg', 0], ['milk', 1], ['book', 0], ['rice', 1], ['orange', 0], ['money', 1]] },
          { type: 'mcq', prompt: 'How ___ water do you drink?', options: ['many', 'much'], answer: 1 },
          { type: 'mcq', prompt: 'How ___ brothers do you have?', options: ['many', 'much'], answer: 0 },
          { type: 'mcq', prompt: 'Is there ___ bread left?', options: ['some', 'any'], answer: 1 },
        ],
      },
    ],
  },
  {
    id: 'g4-english-writing',
    grade: 4,
    subject: 'english',
    title: 'Reading and Writing Skills',
    summary: 'Synonyms and antonyms, paragraphs, and fact or opinion.',
    lessons: [
      {
        id: 'synonyms',
        title: 'Synonyms and Antonyms',
        rules: [
          { title: 'Same and opposite', points: ['*Synonyms* have the *same* meaning: big = large.', '*Antonyms* have *opposite* meanings: big ↔ small.', 'Prefixes *un-* and *dis-* can make antonyms: happy → unhappy, like → dislike.'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match each word with its synonym.', pairs: [['begin', 'start'], ['quick', 'fast'], ['glad', 'happy'], ['shut', 'close']] },
          { type: 'match', prompt: 'Match each word with its antonym.', pairs: [['ancient', 'modern'], ['brave', 'afraid'], ['wide', 'narrow'], ['empty', 'full']] },
          { type: 'fill', prompt: 'The opposite of "kind" is ___kind.', answers: ['un', 'unkind'] },
          { type: 'mcq', prompt: 'A synonym of "huge" is ___', options: ['tiny', 'enormous', 'thin'], answer: 1 },
        ],
      },
      {
        id: 'paragraph',
        title: 'A Good Paragraph',
        rules: [
          { title: 'Parts of a paragraph', points: ['*Topic sentence*: tells the main idea.', '*Supporting sentences*: give details and examples.', '*Concluding sentence*: closes the paragraph.', 'Use linking words: *first, then, next, finally*.'] },
        ],
        questions: [
          { type: 'order', prompt: 'Put the paragraph in order.', items: ['Lebanon is a beautiful country to visit.', 'First, you can ski on the snowy mountains.', 'Then, you can swim in the warm sea on the same day.', 'Finally, you can taste delicious food like tabbouleh.', 'That is why many tourists love Lebanon.'] },
          { type: 'mcq', prompt: 'The sentence that gives the main idea is the ___', options: ['topic sentence', 'supporting sentence', 'title'], answer: 0 },
          { type: 'order', prompt: 'Put the linking words in order.', items: ['First', 'Then', 'Next', 'Finally'] },
        ],
      },
      {
        id: 'fact-opinion',
        title: 'Fact or Opinion?',
        rules: [
          { title: 'Fact or opinion', points: ['A *fact* can be proved true.', 'An *opinion* is what someone thinks or feels. Words like *best, beautiful, I think* often show an opinion.'], examples: ['Fact: Beirut is the capital of Lebanon.', 'Opinion: Beirut is the most beautiful city.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Fact or opinion?', groups: ['Fact', 'Opinion'], items: [['A week has seven days.', 0], ['Maths is the best subject.', 1], ['The cedar is on the Lebanese flag.', 0], ['Pizza tastes better than salad.', 1], ['Water freezes at 0 °C.', 0]] },
          { type: 'tf', prompt: '"I think dogs are cuter than cats" is an opinion.', answer: true },
        ],
      },
    ],
  },
  // ── Mathematics ──────────────────────────────────────────────────────────
  {
    id: 'g4-math-numbers',
    grade: 4,
    subject: 'math',
    title: 'Large Numbers and Operations',
    summary: 'Numbers to a million, multiplying by two digits, long division and order of operations.',
    lessons: [
      {
        id: 'large-numbers',
        title: 'Numbers to 1 000 000',
        rules: [
          { title: 'Classes', points: ['We group digits in threes: *thousands* | *units*.', '345 802 = 345 thousands and 802 units = three hundred forty-five thousand, eight hundred two.'] },
        ],
        questions: [
          { type: 'num', prompt: 'Write in digits: forty thousand, six hundred five.', answer: 40605 },
          { type: 'num', prompt: 'Value of 7 in 172 450?', answer: 70000 },
          { type: 'num', prompt: 'Round 63 480 to the nearest thousand.', answer: 63000 },
          { type: 'order', prompt: 'Order from smallest to biggest.', items: ['98 999', '109 000', '190 001', '910 000'] },
          { type: 'num', prompt: '1 000 000 − 1 = ___', answer: 999999 },
        ],
      },
      {
        id: 'multiply-2digit',
        title: 'Multiplying by Two Digits',
        rules: [
          { title: 'Long multiplication', points: ['Multiply by the *ones*, then by the *tens* (write a 0 first), then add.'], examples: ['34 × 25 = 34 × 5 + 34 × 20 = 170 + 680 = *850*'] },
          { title: 'Shortcuts', points: ['× 10 → add one 0. × 100 → add two 0s.'] },
        ],
        questions: [
          { type: 'num', prompt: '23 × 12 = ___', answer: 276 },
          { type: 'num', prompt: '45 × 30 = ___', answer: 1350 },
          { type: 'num', prompt: '156 × 100 = ___', answer: 15600 },
          { type: 'num', prompt: '64 × 25 = ___', answer: 1600 },
          { type: 'num', prompt: 'A cinema has 18 rows of 24 seats. How many seats?', answer: 432 },
        ],
      },
      {
        id: 'division',
        title: 'Long Division',
        rules: [
          { title: 'Steps', points: ['*Divide*, *multiply*, *subtract*, *bring down* — repeat.', 'Check: quotient × divisor + remainder = dividend.'], examples: ['156 ÷ 4 = *39* because 39 × 4 = 156', '100 ÷ 7 = 14 remainder 2'] },
        ],
        questions: [
          { type: 'num', prompt: '96 ÷ 4 = ___', answer: 24 },
          { type: 'num', prompt: '845 ÷ 5 = ___', answer: 169 },
          { type: 'num', prompt: '1 000 ÷ 8 = ___', answer: 125 },
          { type: 'num', prompt: '50 ÷ 6 = 8 remainder ___', answer: 2 },
          { type: 'num', prompt: '252 pupils go on a trip in buses of 36 seats. How many buses?', answer: 7 },
        ],
      },
    ],
  },
  {
    id: 'g4-math-fractions-decimals',
    grade: 4,
    subject: 'math',
    title: 'Fractions and Decimals',
    summary: 'Equivalent fractions, adding fractions with the same denominator, and tenths and hundredths.',
    lessons: [
      {
        id: 'equivalent',
        title: 'Equivalent Fractions',
        rules: [
          { title: 'Same value', points: ['Multiply or divide the numerator *and* denominator by the *same* number.'], examples: ['1/2 = 2/4 = 3/6 = 5/10', '6/8 = 3/4 (÷ 2)'] },
          { title: 'Comparing', points: ['Same denominator: the bigger numerator is bigger. 5/8 > 3/8.'] },
        ],
        questions: [
          { type: 'num', prompt: '1/3 = ?/9 — the missing numerator is ___', answer: 3 },
          { type: 'num', prompt: '4/10 = 2/? — the missing denominator is ___', answer: 5 },
          { type: 'mcq', prompt: 'Which equals 1/2?', options: ['2/3', '4/8', '3/5'], answer: 1 },
          { type: 'mcq', prompt: '3/7 ___ 5/7', options: ['>', '<', '='], answer: 1 },
          { type: 'tf', prompt: '9/12 = 3/4', answer: true },
        ],
      },
      {
        id: 'add-fractions',
        title: 'Adding and Subtracting Fractions',
        rules: [
          { title: 'Same denominator', points: ['Add or subtract the *numerators*. Keep the denominator.'], examples: ['2/7 + 3/7 = 5/7', '7/9 − 4/9 = 3/9 = 1/3'] },
          { title: 'Mixed numbers', points: ['7/4 = 1 3/4 (7 ÷ 4 = 1 remainder 3).'] },
        ],
        questions: [
          { type: 'num', prompt: '1/5 + 2/5 = ___ (as a fraction)', answer: 0.6 },
          { type: 'num', prompt: '5/8 − 2/8 = ___', answer: 0.375 },
          { type: 'num', prompt: '3/10 + 7/10 = ___', answer: 1 },
          { type: 'mcq', prompt: '9/4 as a mixed number:', options: ['2 1/4', '4 1/9', '1 5/4'], answer: 0 },
          { type: 'num', prompt: 'Sami ate 2/6 of a cake and Ali ate 3/6. What fraction did they eat?', answer: 5 / 6 },
        ],
      },
      {
        id: 'decimals',
        title: 'Tenths and Hundredths',
        rules: [
          { title: 'Decimals', points: ['1/10 = 0.1 (one tenth). 1/100 = 0.01 (one hundredth).', 'In 3.47: 3 ones, 4 tenths, 7 hundredths.', 'In Lebanon we often write a decimal comma: 3,47.'] },
          { title: 'Comparing', points: ['Compare digit by digit from the left: 0.6 > 0.58.'] },
        ],
        questions: [
          { type: 'num', prompt: '7/10 as a decimal = ___', answer: 0.7 },
          { type: 'num', prompt: '25/100 as a decimal = ___', answer: 0.25 },
          { type: 'mcq', prompt: 'Which is bigger?', options: ['0.5', '0.45'], answer: 0 },
          { type: 'num', prompt: '2.3 + 1.4 = ___', answer: 3.7 },
          { type: 'num', prompt: '5.6 − 2.5 = ___', answer: 3.1 },
          { type: 'num', prompt: 'How many tenths are in 0.8?', answer: 8 },
        ],
      },
    ],
  },
  {
    id: 'g4-math-geometry',
    grade: 4,
    subject: 'math',
    title: 'Angles, Area and Data',
    summary: 'Types of angles and lines, area of rectangles, and reading tables and bar charts.',
    lessons: [
      {
        id: 'angles-lines',
        title: 'Angles and Lines',
        rules: [
          { title: 'Angles', points: ['*Right* angle = 90° (a square corner).', '*Acute* angle: less than 90°.', '*Obtuse* angle: more than 90° and less than 180°.', '*Straight* angle = 180°.'] },
          { title: 'Lines', points: ['*Parallel* lines never meet.', '*Perpendicular* lines meet at a right angle.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Acute or obtuse?', groups: ['Acute', 'Obtuse'], items: [['30°', 0], ['120°', 1], ['89°', 0], ['150°', 1], ['45°', 0], ['95°', 1]] },
          { type: 'num', prompt: 'A right angle measures ___ degrees.', answer: 90 },
          { type: 'mcq', prompt: 'Train rails are ___ lines.', options: ['parallel', 'perpendicular'], answer: 0 },
          { type: 'num', prompt: 'How many right angles does a rectangle have?', answer: 4 },
        ],
      },
      {
        id: 'area',
        title: 'Area',
        rules: [
          { title: 'Area', points: ['*Area* is the surface inside a shape, measured in *square units*: cm², m².', 'Rectangle: *Area = length × width*.', 'Square: *Area = side × side*.'], examples: ['6 cm × 4 cm = *24 cm²*'] },
        ],
        questions: [
          { type: 'num', prompt: 'Area of a rectangle 8 cm by 5 cm?', answer: 40, unit: 'cm²' },
          { type: 'num', prompt: 'Area of a square of side 7 m?', answer: 49, unit: 'm²' },
          { type: 'num', prompt: 'A rectangle has area 36 cm² and length 9 cm. Width?', answer: 4, unit: 'cm' },
          { type: 'num', prompt: 'A room is 5 m by 4 m. Perimeter?', answer: 18, unit: 'm' },
          { type: 'mcq', prompt: 'Area is measured in ___', options: ['cm', 'cm²', 'kg'], answer: 1 },
        ],
      },
      {
        id: 'data',
        title: 'Tables and Bar Charts',
        rules: [
          { title: 'Reading data', points: ['A *table* organises information in rows and columns.', 'In a *bar chart*, the taller the bar, the bigger the number.', 'The *mode* is the value that appears most often.'] },
        ],
        questions: [
          { type: 'num', prompt: 'Favourite fruits: apples 8, bananas 5, oranges 11. How many children voted?', answer: 24 },
          { type: 'mcq', prompt: 'Same data: which fruit has the tallest bar?', options: ['apples', 'bananas', 'oranges'], answer: 2 },
          { type: 'num', prompt: 'Same data: how many more chose oranges than bananas?', answer: 6 },
          { type: 'num', prompt: 'Marks: 7, 9, 7, 6, 8, 7. What is the mode?', answer: 7 },
        ],
      },
    ],
  },
  // ── Sciences ─────────────────────────────────────────────────────────────
  {
    id: 'g4-sciences-digestion',
    grade: 4,
    subject: 'sciences',
    title: 'Digestion and Nutrition',
    summary: 'Nutrients in food, the digestive system and healthy eating.',
    lessons: [
      {
        id: 'nutrients',
        title: 'Nutrients',
        rules: [
          { title: 'What food gives us', points: ['*Carbohydrates* (bread, rice, potatoes): energy.', '*Proteins* (meat, eggs, lentils): growth and repair.', '*Fats* (oil, butter): stored energy.', '*Vitamins and minerals* (fruit, vegetables, milk): health.', '*Water* and *fibre* are also needed.'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match the nutrient with its job.', pairs: [['carbohydrates', 'energy'], ['proteins', 'growth and repair'], ['calcium', 'strong bones'], ['fibre', 'helps digestion']] },
          { type: 'sort', prompt: 'Rich in carbohydrates or proteins?', groups: ['Carbohydrates', 'Proteins'], items: [['bread', 0], ['chicken', 1], ['rice', 0], ['eggs', 1], ['pasta', 0], ['lentils', 1]] },
          { type: 'tf', prompt: 'Vitamins are found in fruits and vegetables.', answer: true },
          { type: 'mcq', prompt: 'Which mineral builds strong bones?', options: ['iron', 'calcium', 'salt'], answer: 1 },
        ],
      },
      {
        id: 'digestive-system',
        title: 'The Digestive System',
        rules: [
          { title: 'The journey of food', points: ['*Mouth*: teeth chew, saliva starts digestion.', '*Oesophagus*: tube to the stomach.', '*Stomach*: mixes food with digestive juices.', '*Small intestine*: digested food passes into the *blood*.', '*Large intestine*: water is absorbed; waste leaves the body.'] },
        ],
        questions: [
          { type: 'order', prompt: 'Put the path of food in order.', items: ['mouth', 'oesophagus', 'stomach', 'small intestine', 'large intestine'] },
          { type: 'mcq', prompt: 'Where does digested food pass into the blood?', options: ['stomach', 'small intestine', 'mouth'], answer: 1 },
          { type: 'mcq', prompt: 'What liquid in the mouth starts digestion?', options: ['saliva', 'blood', 'water'], answer: 0 },
          { type: 'tf', prompt: 'The large intestine absorbs water.', answer: true },
        ],
      },
      {
        id: 'teeth',
        title: 'Teeth',
        rules: [
          { title: 'Kinds of teeth', points: ['*Incisors*: cut. *Canines*: tear. *Molars* and *premolars*: grind.', 'Adults have *32* permanent teeth.', 'Bacteria + sugar → acid → *cavities*.'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match each tooth with its job.', pairs: [['incisor', 'cutting'], ['canine', 'tearing'], ['molar', 'grinding']] },
          { type: 'num', prompt: 'How many permanent teeth does an adult have?', answer: 32 },
          { type: 'tf', prompt: 'Sugar helps bacteria damage our teeth.', answer: true },
        ],
      },
    ],
  },
  {
    id: 'g4-sciences-matter',
    grade: 4,
    subject: 'sciences',
    title: 'Matter and Its Changes',
    summary: 'States of matter, changes of state and the water cycle.',
    lessons: [
      {
        id: 'states',
        title: 'Properties of the Three States',
        rules: [
          { title: 'Shape and volume', points: ['*Solid*: own shape, own volume.', '*Liquid*: takes the shape of its container, own volume, horizontal surface at rest.', '*Gas*: no shape, no fixed volume, fills all the space. It can be *compressed*.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Solid, liquid or gas?', groups: ['Solid', 'Liquid', 'Gas'], items: [['sand', 0], ['oil', 1], ['water vapour', 2], ['salt', 0], ['vinegar', 1], ['oxygen', 2]] },
          { type: 'mcq', prompt: 'Which state can be compressed (squeezed)?', options: ['solid', 'liquid', 'gas'], answer: 2 },
          { type: 'tf', prompt: 'Sand takes the shape of its container, but it is a solid.', answer: true, explain: 'Each grain keeps its own shape.' },
          { type: 'tf', prompt: 'The surface of a liquid at rest is horizontal.', answer: true },
        ],
      },
      {
        id: 'changes',
        title: 'Changes of State',
        rules: [
          { title: 'Heating and cooling', points: ['*Melting*: solid → liquid (ice melts at 0 °C).', '*Solidification (freezing)*: liquid → solid.', '*Evaporation / boiling*: liquid → gas (water boils at 100 °C).', '*Condensation*: gas → liquid.'] },
        ],
        questions: [
          { type: 'match', prompt: 'Match the change with its name.', pairs: [['solid → liquid', 'melting'], ['liquid → solid', 'solidification'], ['liquid → gas', 'evaporation'], ['gas → liquid', 'condensation']] },
          { type: 'num', prompt: 'Pure water boils at ___ °C.', answer: 100 },
          { type: 'num', prompt: 'Ice melts at ___ °C.', answer: 0 },
          { type: 'mcq', prompt: 'Drops on a cold glass of juice come from ___', options: ['condensation', 'melting', 'the glass leaking'], answer: 0 },
        ],
      },
      {
        id: 'water-cycle',
        title: 'The Water Cycle',
        rules: [
          { title: 'Water goes round', points: ['The Sun heats water in seas → *evaporation*.', 'Water vapour rises and cools → *condensation* → clouds.', 'Water falls as rain or snow → *precipitation*.', 'Water flows to rivers and seas or soaks into the ground → *collection*.'] },
        ],
        questions: [
          { type: 'order', prompt: 'Put the water cycle in order.', items: ['evaporation', 'condensation', 'precipitation', 'collection'] },
          { type: 'mcq', prompt: 'What gives energy to the water cycle?', options: ['the Moon', 'the Sun', 'the wind'], answer: 1 },
          { type: 'tf', prompt: 'Clouds are made of tiny water droplets.', answer: true },
          { type: 'mcq', prompt: 'Snow on Mount Lebanon melts in spring and feeds ___', options: ['springs and rivers', 'the clouds directly', 'nothing'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 'g4-sciences-energy',
    grade: 4,
    subject: 'sciences',
    title: 'Electricity and Ecosystems',
    summary: 'Simple circuits, conductors and insulators, and food webs.',
    lessons: [
      {
        id: 'circuits',
        title: 'Simple Circuits',
        rules: [
          { title: 'A closed circuit', points: ['A circuit needs a *battery (cell)*, *wires* and a *lamp*, all joined in a *closed loop*.', 'A *switch* opens or closes the circuit.', 'If the circuit is *open*, the lamp is off.'] },
          { title: 'Safety', points: ['Never play with the mains (wall sockets): 220 V can kill.'] },
        ],
        questions: [
          { type: 'tf', prompt: 'A lamp lights only in a closed circuit.', answer: true },
          { type: 'mcq', prompt: 'What opens and closes a circuit?', options: ['a lamp', 'a switch', 'a wire'], answer: 1 },
          { type: 'mcq', prompt: 'What gives energy to the circuit?', options: ['the battery', 'the lamp', 'the switch'], answer: 0 },
          { type: 'tf', prompt: 'It is safe to put a metal object into a wall socket.', answer: false },
        ],
      },
      {
        id: 'conductors',
        title: 'Conductors and Insulators',
        rules: [
          { title: 'Does it let electricity pass?', points: ['*Conductors* let electricity pass: *metals* (copper, iron, aluminium), graphite.', '*Insulators* do not: *plastic, rubber, wood, glass*.', 'Wires are copper covered with plastic.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Conductor or insulator?', groups: ['Conductor', 'Insulator'], items: [['copper', 0], ['rubber', 1], ['iron nail', 0], ['plastic', 1], ['aluminium foil', 0], ['dry wood', 1]] },
          { type: 'mcq', prompt: 'Why are wires covered with plastic?', options: ['for colour only', 'plastic is an insulator and protects us', 'to make them heavier'], answer: 1 },
          { type: 'tf', prompt: 'Electricians wear rubber gloves because rubber is a conductor.', answer: false },
        ],
      },
      {
        id: 'food-webs',
        title: 'Food Webs',
        rules: [
          { title: 'Food web', points: ['Many food chains linked together make a *food web*.', '*Producers*: plants. *Herbivores* eat plants. *Carnivores* eat animals.', '*Decomposers* (bacteria, fungi, earthworms) break down dead things and return minerals to the soil.'] },
        ],
        questions: [
          { type: 'sort', prompt: 'Producer or consumer?', groups: ['Producer', 'Consumer'], items: [['oak tree', 0], ['eagle', 1], ['wheat', 0], ['goat', 1], ['grass', 0]] },
          { type: 'mcq', prompt: 'Which is a decomposer?', options: ['mushroom', 'fox', 'rose'], answer: 0 },
          { type: 'mcq', prompt: 'If all the rabbits disappear, the foxes will ___', options: ['have less food', 'have more food'], answer: 0 },
          { type: 'tf', prompt: 'A food web is made of several food chains.', answer: true },
        ],
      },
    ],
  },
];
