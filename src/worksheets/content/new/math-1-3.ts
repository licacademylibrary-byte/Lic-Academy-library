// Mathematics, Grades 1–3: new lessons for the 2026–2027 CRDP curriculum.
import type { NewLessons } from './index';

export const MATH_1_3: NewLessons = {
  // ── Grade 1 ─────────────────────────────────────────────────────────────
  'g1-math-numbers/more-fewer': {
    title: 'As Many As, More Than, Fewer Than',
    rules: [
      { title: 'Comparing groups', points: ['Match the objects one to one.', 'If nothing is left over, there are *as many* in each group.', 'The group with objects left over has *more*. The other group has *fewer*.'], examples: ['🍎🍎🍎 and 🍌🍌🍌 → as many', '⚽⚽⚽⚽ and 🏀🏀 → 4 is more than 2', '2 is fewer than 4'] },
    ],
    questions: [
      { type: 'mcq', prompt: '🐟🐟🐟🐟🐟 and 🐢🐢🐢. Which group has more?', options: ['The fish', 'The turtles', 'They have as many'], answer: 0 },
      { type: 'mcq', prompt: '⭐⭐⭐ and 🌙🌙🌙. What is true?', options: ['More stars', 'More moons', 'As many stars as moons'], answer: 2 },
      { type: 'tf', prompt: '2 cars are fewer than 5 cars.', answer: true },
      { type: 'mcq', prompt: 'Sami has 6 pencils. Lina has 4 pencils. Who has fewer?', options: ['Sami', 'Lina'], answer: 1 },
      { type: 'num', prompt: 'Rami has 3 balls. Give him more so he has as many as Hadi, who has 5. How many more?', answer: 2 },
      { type: 'mcq', prompt: 'Which number is more than 7?', options: ['5', '6', '9', '7'], answer: 2 },
    ],
  },
  'g1-math-numbers/ordinal': {
    title: 'Ordinal Numbers',
    rules: [
      { title: 'First, second, third…', points: ['Ordinal numbers tell the *position* of something in a line.', '1st = first, 2nd = second, 3rd = third, 4th = fourth, 5th = fifth.'], examples: ['🐶 🐱 🐰 → the cat is *second*', 'The rabbit is *third*.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match.', pairs: [['1st', 'first'], ['2nd', 'second'], ['3rd', 'third'], ['5th', 'fifth']] },
      { type: 'mcq', prompt: '🚗 🚌 🚲 🚕 — Which one is third?', options: ['🚗', '🚌', '🚲', '🚕'], answer: 2 },
      { type: 'mcq', prompt: 'A B C D E — Which letter is fourth?', options: ['B', 'C', 'D', 'E'], answer: 2 },
      { type: 'tf', prompt: 'In 🍎 🍐 🍊, the pear is second.', answer: true },
      { type: 'fill', prompt: 'Monday, Tuesday, Wednesday: Tuesday is the ___ day. (write the word)', answers: ['second'] },
      { type: 'order', prompt: 'Put in order.', items: ['first', 'second', 'third', 'fourth', 'fifth'] },
    ],
  },
  'g1-math-add-sub/number-line': {
    title: 'Adding on the Number Line and Fast Computation',
    rules: [
      { title: 'Jumping on the number line', points: ['To add, start at the first number and *jump forward*.', 'Each jump is 1 more.'], examples: ['4 + 3: start at 4 → 5, 6, 7. So 4 + 3 = 7.'] },
      { title: 'Fast computation', points: ['Know the doubles: 1+1, 2+2, 3+3, 4+4, 5+5.', 'Adding 0 does not change a number. Adding 10 adds one ten.'], examples: ['5 + 5 = 10', '7 + 0 = 7', '10 + 6 = 16'] },
    ],
    questions: [
      { type: 'num', prompt: 'Start at 6 and jump forward 3. Where do you land?', answer: 9 },
      { type: 'num', prompt: '3 + 3 = ?', answer: 6 },
      { type: 'num', prompt: '8 + 0 = ?', answer: 8 },
      { type: 'num', prompt: '10 + 4 = ?', answer: 14 },
      { type: 'num', prompt: '2 + 5 = ?', answer: 7 },
      { type: 'mcq', prompt: 'Which jumps show 5 + 2?', options: ['Start at 5, jump 2 forward', 'Start at 2, jump 2 back', 'Start at 5, jump 5'], answer: 0 },
    ],
  },
  'g1-math-shapes-measure/measure-length': {
    title: 'Measuring Length',
    rules: [
      { title: 'How long is it?', points: ['To measure, put units *end to end* with no gaps.', 'Count how many units long the object is.', 'We can use a ruler. A ruler counts in *centimetres* (cm).'], examples: ['The pencil is 6 paper clips long.', 'The eraser is 4 cm long.'] },
    ],
    questions: [
      { type: 'num', prompt: 'A book is as long as 8 cubes. How many cubes long is it?', answer: 8 },
      { type: 'mcq', prompt: 'When we measure with clips, the clips must be…', options: ['end to end with no gaps', 'far apart', 'on top of each other'], answer: 0 },
      { type: 'mcq', prompt: 'A ruler measures in…', options: ['kilograms', 'centimetres', 'litres'], answer: 1 },
      { type: 'mcq', prompt: 'Pen A is 9 cm. Pen B is 12 cm. Which is longer?', options: ['Pen A', 'Pen B'], answer: 1 },
      { type: 'num', prompt: 'A ribbon is 5 cm. Another ribbon is 3 cm. Put them end to end. How many cm long?', answer: 8, unit: 'cm' },
      { type: 'tf', prompt: 'A longer object needs more units to measure it.', answer: true },
    ],
  },
  'g1-math-shapes-measure/lines': {
    title: 'Lines and Drawing with a Ruler',
    rules: [
      { title: 'Kinds of lines', points: ['A *straight* line does not bend. We draw it with a ruler.', 'A *curved* line bends.', 'A *broken* line is made of straight pieces.'], examples: ['— straight', '〰 curved', '/\\/\\ broken'] },
      { title: 'Using a ruler', points: ['Hold the ruler still. Put the pencil on the edge and slide it along.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Straight or curved?', groups: ['Straight', 'Curved'], items: [['the edge of a book', 0], ['a rainbow', 1], ['a ruler', 0], ['a snake', 1], ['the side of a door', 0], ['a circle', 1]] },
      { type: 'mcq', prompt: 'Which tool helps us draw a straight line?', options: ['a ruler', 'scissors', 'glue'], answer: 0 },
      { type: 'tf', prompt: 'A broken line is made of straight pieces.', answer: true },
      { type: 'tf', prompt: 'A curved line does not bend.', answer: false },
      { type: 'mcq', prompt: 'The letter L is made of…', options: ['curved lines', 'straight lines'], answer: 1 },
      { type: 'mcq', prompt: 'The letter O is made of…', options: ['a curved line', 'straight lines'], answer: 0 },
    ],
  },
  'g1-math-shapes-measure/solids': {
    title: 'Solids',
    rules: [
      { title: 'Shapes we can hold', points: ['A *cube* has 6 square faces (a dice).', 'A *sphere* is round like a ball.', 'A *cylinder* is like a can.', 'A *cone* is like an ice-cream cone.', 'A *box* (cuboid) is like a shoe box.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the object to its solid.', pairs: [['a ball', 'sphere'], ['a dice', 'cube'], ['a can of juice', 'cylinder'], ['a party hat', 'cone']] },
      { type: 'mcq', prompt: 'Which solid can roll?', options: ['cube', 'sphere', 'box'], answer: 1 },
      { type: 'num', prompt: 'How many faces does a cube have?', answer: 6 },
      { type: 'tf', prompt: 'A shoe box is a sphere.', answer: false },
      { type: 'mcq', prompt: 'An orange looks like a…', options: ['cone', 'sphere', 'cube'], answer: 1 },
      { type: 'mcq', prompt: 'Which solid has a point at the top?', options: ['cone', 'cylinder', 'cube'], answer: 0 },
    ],
  },
  'g1-math-shapes-measure/symmetry': {
    title: 'Symmetry',
    rules: [
      { title: 'Two matching halves', points: ['A shape is *symmetric* if we can fold it so both halves match exactly.', 'The fold line is the *line of symmetry*.'], examples: ['A heart ♥ folded down the middle → the halves match.', 'A butterfly has two matching wings.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which is symmetric?', options: ['a heart ♥', 'the number 7', 'the letter F'], answer: 0 },
      { type: 'tf', prompt: 'A butterfly has two matching wings.', answer: true },
      { type: 'mcq', prompt: 'A square folded in half gives…', options: ['two matching halves', 'two different halves'], answer: 0 },
      { type: 'sort', prompt: 'Symmetric or not?', groups: ['Symmetric', 'Not symmetric'], items: [['A', 0], ['F', 1], ['H', 0], ['J', 1], ['O', 0], ['L', 1]] },
      { type: 'tf', prompt: 'The fold line is called the line of symmetry.', answer: true },
      { type: 'mcq', prompt: 'How many lines of symmetry does the letter A have?', options: ['0', '1', '3'], answer: 1 },
    ],
  },
  'g1-math-shapes-measure/figures': {
    title: 'Superposing and Reproducing Figures',
    rules: [
      { title: 'Same shape, same size', points: ['Two figures are the *same* if one fits exactly on top of the other (superposition).', 'To *reproduce* a figure on a grid, copy each side square by square.'], examples: ['Two squares of side 3 squares fit exactly on each other.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'A small square fits exactly on a big square.', answer: false },
      { type: 'tf', prompt: 'Two triangles that fit exactly on each other are the same.', answer: true },
      { type: 'mcq', prompt: 'To copy a figure on a grid we…', options: ['count the squares of each side', 'guess', 'draw it bigger'], answer: 0 },
      { type: 'mcq', prompt: 'A rectangle 4 squares long and 2 squares wide. The copy must be…', options: ['4 long and 2 wide', '2 long and 2 wide', '4 long and 4 wide'], answer: 0 },
      { type: 'num', prompt: 'A line on a grid is 5 squares long. How many squares long is the copy?', answer: 5 },
      { type: 'tf', prompt: 'If we turn a figure, it is still the same figure.', answer: true },
    ],
  },

  // ── Grade 2 ─────────────────────────────────────────────────────────────
  'g2-math-operations/tables': {
    title: 'Multiplication Tables 2 to 10',
    rules: [
      { title: 'Times tables', points: ['3 × 4 means 3 groups of 4 (or 4 groups of 3).', 'Order does not matter: 3 × 4 = 4 × 3 = 12.', '× 10: add a 0 at the end. × 5: half of × 10.'], examples: ['2 × 6 = 12', '5 × 7 = 35', '10 × 8 = 80', '9 × 3 = 27'] },
    ],
    questions: [
      { type: 'num', prompt: '2 × 8 = ?', answer: 16 },
      { type: 'num', prompt: '5 × 6 = ?', answer: 30 },
      { type: 'num', prompt: '10 × 7 = ?', answer: 70 },
      { type: 'num', prompt: '4 × 3 = ?', answer: 12 },
      { type: 'num', prompt: '9 × 4 = ?', answer: 36 },
      { type: 'num', prompt: '7 × 8 = ?', answer: 56 },
      { type: 'match', prompt: 'Match.', pairs: [['6 × 6', '36'], ['8 × 3', '24'], ['7 × 7', '49'], ['6 × 9', '54']] },
    ],
  },
  'g2-math-operations/grouping': {
    title: 'Calculating by Grouping',
    rules: [
      { title: 'Make tens first', points: ['When adding many numbers, group the ones that make *10*.', 'Then add the rest.'], examples: ['7 + 5 + 3 = (7 + 3) + 5 = 10 + 5 = 15', '6 + 8 + 4 + 2 = (6 + 4) + (8 + 2) = 20'] },
    ],
    questions: [
      { type: 'num', prompt: '8 + 6 + 2 = ?', answer: 16 },
      { type: 'num', prompt: '9 + 4 + 1 = ?', answer: 14 },
      { type: 'num', prompt: '3 + 5 + 7 + 5 = ?', answer: 20 },
      { type: 'mcq', prompt: 'In 6 + 9 + 4, which two make 10?', options: ['6 and 4', '6 and 9', '9 and 4'], answer: 0 },
      { type: 'num', prompt: '25 + 13 + 5 = ?', answer: 43 },
      { type: 'tf', prompt: 'We can change the order of numbers we add.', answer: true },
    ],
  },
  'g2-math-operations/choose-operation': {
    title: 'Problems: Choosing the Correct Operation',
    rules: [
      { title: 'Add, subtract or multiply?', points: ['*Add* when we put together or get more.', '*Subtract* when we take away, lose, or find how many more.', '*Multiply* when there are equal groups.'], examples: ['3 bags with 5 apples each → 3 × 5 = 15', 'I had 20, I gave 8 → 20 − 8 = 12'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Nour has 14 stickers. She gets 9 more. Which operation?', options: ['+', '−', '×'], answer: 0 },
      { type: 'num', prompt: 'Nour has 14 stickers. She gets 9 more. How many now?', answer: 23 },
      { type: 'mcq', prompt: '4 boxes with 6 cakes in each. Which operation?', options: ['+', '−', '×'], answer: 2 },
      { type: 'num', prompt: '4 boxes with 6 cakes in each. How many cakes?', answer: 24 },
      { type: 'num', prompt: 'A bus has 45 people. 12 get off. How many stay?', answer: 33 },
      { type: 'num', prompt: 'Ali has 30 marbles. Omar has 18. How many more does Ali have?', answer: 12 },
    ],
  },
  'g2-math-measure/segment': {
    title: 'Segments',
    rules: [
      { title: 'What is a segment?', points: ['A *segment* is a straight line between two points.', 'We name it with its two end points: segment [AB].', 'We draw it with a ruler and measure it in cm.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'A segment has two end points.', answer: true },
      { type: 'tf', prompt: 'A segment can be curved.', answer: false },
      { type: 'mcq', prompt: 'A segment between points C and D is called…', options: ['[CD]', 'CD°', '(C)'], answer: 0 },
      { type: 'num', prompt: 'A triangle has how many sides (segments)?', answer: 3 },
      { type: 'num', prompt: 'Segment [AB] is 4 cm and [BC] is 3 cm. They are joined in a straight line. How long is [AC]?', answer: 7, unit: 'cm' },
      { type: 'mcq', prompt: 'Which tool do we use to draw a segment?', options: ['a ruler', 'a compass only', 'a clock'], answer: 0 },
    ],
  },
  'g2-math-measure/grid': {
    title: 'Locating Squares on a Grid',
    rules: [
      { title: 'Columns and rows', points: ['On a grid the *columns* have letters (A, B, C…) and the *rows* have numbers (1, 2, 3…).', 'A square is named by its column then its row: B3.'], examples: ['B3 = column B, row 3'] },
      { title: 'Following directions', points: ['Move up, down, left or right one square at a time.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'The square in column C, row 2 is…', options: ['C2', '2C', 'B2'], answer: 0 },
      { type: 'mcq', prompt: 'In D4, the letter D tells the…', options: ['column', 'row'], answer: 0 },
      { type: 'mcq', prompt: 'Start at B2. Move 1 square right. Where are you?', options: ['C2', 'A2', 'B3'], answer: 0 },
      { type: 'mcq', prompt: 'Start at A1. Move 2 squares up (row numbers grow). Where are you?', options: ['A3', 'C1', 'A2'], answer: 0 },
      { type: 'tf', prompt: 'E5 and 5E name the same square in our school way of writing.', answer: false, explain: 'We write the column letter first: E5.' },
      { type: 'mcq', prompt: 'Start at C3. Move 1 left and 1 down. Where are you?', options: ['B2', 'D4', 'B4'], answer: 0 },
    ],
  },
  'g2-math-measure/plane-figures': {
    title: 'Plane Figures',
    rules: [
      { title: 'Flat shapes', points: ['*Triangle*: 3 sides, 3 corners.', '*Square*: 4 equal sides.', '*Rectangle*: 4 sides, opposite sides equal.', '*Circle*: round, no corners.'] },
    ],
    questions: [
      { type: 'num', prompt: 'How many corners does a triangle have?', answer: 3 },
      { type: 'mcq', prompt: 'Which shape has no corners?', options: ['square', 'circle', 'triangle'], answer: 1 },
      { type: 'mcq', prompt: 'A shape with 4 equal sides is a…', options: ['rectangle', 'square', 'triangle'], answer: 1 },
      { type: 'tf', prompt: 'A rectangle has 4 sides.', answer: true },
      { type: 'match', prompt: 'Match.', pairs: [['3 sides', 'triangle'], ['4 equal sides', 'square'], ['round', 'circle'], ['long and short sides', 'rectangle']] },
      { type: 'num', prompt: 'How many sides do 2 triangles have altogether?', answer: 6 },
    ],
  },
  'g2-math-measure/symmetry': {
    title: 'Symmetry',
    rules: [
      { title: 'Lines of symmetry', points: ['A figure is symmetric when a fold makes both halves match.', 'To complete a symmetric drawing, copy each point at the *same distance* on the other side of the line.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Symmetric or not?', groups: ['Symmetric', 'Not symmetric'], items: [['M', 0], ['T', 0], ['G', 1], ['R', 1], ['X', 0], ['S', 1]] },
      { type: 'num', prompt: 'A point is 3 squares to the left of the line of symmetry. How many squares to the right is its image?', answer: 3 },
      { type: 'num', prompt: 'How many lines of symmetry does a square have?', answer: 4 },
      { type: 'tf', prompt: 'A circle has many lines of symmetry.', answer: true },
      { type: 'mcq', prompt: 'A rectangle (not a square) has how many lines of symmetry?', options: ['1', '2', '4'], answer: 1 },
      { type: 'tf', prompt: 'The image of a point is on the same side of the line.', answer: false },
    ],
  },
  'g2-math-measure/information': {
    title: 'Finding and Sorting Information',
    rules: [
      { title: 'Reading a table', points: ['Read the question first.', 'Find the row and the column that you need.', 'Some information may not be needed.'], examples: ['Fruit sold: apples 12, bananas 8, oranges 15 → oranges sold the most.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Pets in our class: cats 7, dogs 5, fish 3. Which pet is the most popular?', options: ['cats', 'dogs', 'fish'], answer: 0 },
      { type: 'num', prompt: 'Pets in our class: cats 7, dogs 5, fish 3. How many pets altogether?', answer: 15 },
      { type: 'num', prompt: 'Pets in our class: cats 7, dogs 5, fish 3. How many more cats than fish?', answer: 4 },
      { type: 'sort', prompt: 'Sort the numbers.', groups: ['Less than 50', '50 or more'], items: [['23', 0], ['67', 1], ['49', 0], ['50', 1], ['91', 1], ['8', 0]] },
      { type: 'mcq', prompt: 'Lara is 7 years old and has 3 brothers. She buys 2 books for 5 000 L.L. each. How much does she pay? Which fact is NOT needed?', options: ['Lara is 7 years old', '2 books', '5 000 L.L. each'], answer: 0 },
      { type: 'num', prompt: 'Lara buys 2 books for 5 000 L.L. each. How much does she pay (in L.L.)?', answer: 10000 },
    ],
  },

  // ── Grade 3 ─────────────────────────────────────────────────────────────
  'g3-math-numbers/add-sub': {
    title: 'Addition and Subtraction',
    rules: [
      { title: 'Line up the digits', points: ['Write ones under ones, tens under tens, hundreds under hundreds.', 'Add from the ones. If a column makes 10 or more, *carry* 1 to the next column.', 'Subtract from the ones. If the top digit is smaller, *borrow* 1 ten.'], examples: ['3 468 + 1 275 = 4 743', '5 032 − 1 748 = 3 284'] },
    ],
    questions: [
      { type: 'num', prompt: '2 345 + 1 432 = ?', answer: 3777 },
      { type: 'num', prompt: '4 568 + 2 375 = ?', answer: 6943 },
      { type: 'num', prompt: '7 850 − 2 430 = ?', answer: 5420 },
      { type: 'num', prompt: '6 004 − 2 357 = ?', answer: 3647 },
      { type: 'num', prompt: '15 260 + 24 800 = ?', answer: 40060 },
      { type: 'num', prompt: 'Check: 900 − 375 = ?', answer: 525 },
    ],
  },
  'g3-math-numbers/problems': {
    title: 'Problems: Finding Information and Choosing the Operation',
    rules: [
      { title: 'Solving a problem', points: ['1. Read and find the question.', '2. Underline the information you need. Cross out what is not needed.', '3. Choose the operation (+, −, ×, ÷).', '4. Calculate and write a sentence answer.'] },
    ],
    questions: [
      { type: 'num', prompt: 'A school has 345 girls and 298 boys. How many pupils?', answer: 643 },
      { type: 'num', prompt: 'A farmer had 1 250 eggs and sold 875. How many are left?', answer: 375 },
      { type: 'num', prompt: '6 rows of 9 chairs. How many chairs?', answer: 54 },
      { type: 'num', prompt: '48 sweets are shared equally among 6 children. How many each?', answer: 8 },
      { type: 'mcq', prompt: 'A book costs 12 000 L.L. Hadi is 9 years old. He buys 3 books. Which fact is not needed?', options: ['12 000 L.L.', 'Hadi is 9 years old', '3 books'], answer: 1 },
      { type: 'num', prompt: 'Hadi buys 3 books at 12 000 L.L. each. Total cost?', answer: 36000 },
    ],
  },
  'g3-math-mult-div/double-triple': {
    title: 'Double, Triple, Half and Third',
    rules: [
      { title: 'Double and triple', points: ['*Double* = × 2. *Triple* = × 3.'], examples: ['double of 15 = 30', 'triple of 12 = 36'] },
      { title: 'Half and third', points: ['*Half* = ÷ 2 (2 equal parts). *Third* = ÷ 3 (3 equal parts). *Quarter* = ÷ 4.'], examples: ['half of 40 = 20', 'third of 27 = 9'] },
    ],
    questions: [
      { type: 'num', prompt: 'Double of 24 = ?', answer: 48 },
      { type: 'num', prompt: 'Triple of 20 = ?', answer: 60 },
      { type: 'num', prompt: 'Half of 36 = ?', answer: 18 },
      { type: 'num', prompt: 'A third of 30 = ?', answer: 10 },
      { type: 'num', prompt: 'A quarter of 20 = ?', answer: 5 },
      { type: 'tf', prompt: 'Half of a number, doubled, gives the number back.', answer: true },
    ],
  },
  'g3-math-mult-div/times-ten': {
    title: 'Multiplying by 10, 100 and by Tens',
    rules: [
      { title: '× 10 and × 100', points: ['× 10: write *one 0* at the end.', '× 100: write *two 0s* at the end.'], examples: ['34 × 10 = 340', '7 × 100 = 700'] },
      { title: '× tens and hundreds', points: ['× 30 = × 3, then × 10.', '× 200 = × 2, then × 100.'], examples: ['12 × 30 = 36 × 10 = 360', '4 × 200 = 8 × 100 = 800'] },
    ],
    questions: [
      { type: 'num', prompt: '56 × 10 = ?', answer: 560 },
      { type: 'num', prompt: '9 × 100 = ?', answer: 900 },
      { type: 'num', prompt: '23 × 100 = ?', answer: 2300 },
      { type: 'num', prompt: '14 × 20 = ?', answer: 280 },
      { type: 'num', prompt: '3 × 400 = ?', answer: 1200 },
      { type: 'num', prompt: '25 × 40 = ?', answer: 1000 },
    ],
  },
  'g3-math-mult-div/two-digit': {
    title: 'Multiplying by a Two-Digit Number',
    rules: [
      { title: 'Two lines, then add', points: ['Multiply by the *ones* digit (first line).', 'Multiply by the *tens* digit and write a 0 first (second line).', 'Add the two lines.'], examples: ['34 × 23: 34 × 3 = 102; 34 × 20 = 680; 102 + 680 = 782'] },
    ],
    questions: [
      { type: 'num', prompt: '21 × 13 = ?', answer: 273 },
      { type: 'num', prompt: '45 × 12 = ?', answer: 540 },
      { type: 'num', prompt: '36 × 25 = ?', answer: 900 },
      { type: 'num', prompt: '108 × 14 = ?', answer: 1512 },
      { type: 'num', prompt: 'A box holds 24 eggs. How many eggs in 15 boxes?', answer: 360 },
      { type: 'mcq', prompt: 'In 52 × 31, the second line is 52 × …', options: ['3', '30', '31'], answer: 1 },
    ],
  },
  'g3-math-fractions-geometry/right-angle': {
    title: 'Right Angles and Perpendicular Lines',
    rules: [
      { title: 'Right angle', points: ['A *right angle* is like the corner of a page.', 'We check it with a *set square*.'] },
      { title: 'Perpendicular lines', points: ['Two lines that cross and make *right angles* are *perpendicular*.'], examples: ['The sides of a square are perpendicular.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'The corner of a book is a right angle.', answer: true },
      { type: 'mcq', prompt: 'Which tool checks a right angle?', options: ['a set square', 'a clock', 'a balance'], answer: 0 },
      { type: 'num', prompt: 'How many right angles does a rectangle have?', answer: 4 },
      { type: 'tf', prompt: 'Perpendicular lines meet at a right angle.', answer: true },
      { type: 'mcq', prompt: 'The letter T is made of two lines that are…', options: ['perpendicular', 'curved', 'parallel'], answer: 0 },
      { type: 'num', prompt: 'How many right angles does a triangle with one corner like a page have?', answer: 1 },
    ],
  },
  'g3-math-fractions-geometry/square-rectangle': {
    title: 'Square and Rectangle',
    rules: [
      { title: 'Properties', points: ['A *square* has 4 equal sides and 4 right angles.', 'A *rectangle* has 4 right angles and its opposite sides are equal (2 lengths and 2 widths).', 'A square is a special rectangle.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'A square has 4 equal sides.', answer: true },
      { type: 'num', prompt: 'A rectangle is 8 cm long. How long is the opposite side?', answer: 8, unit: 'cm' },
      { type: 'num', prompt: 'How many right angles does a square have?', answer: 4 },
      { type: 'mcq', prompt: 'A rectangle with 4 equal sides is a…', options: ['triangle', 'square', 'circle'], answer: 1 },
      { type: 'tf', prompt: 'All the sides of a rectangle are always equal.', answer: false },
      { type: 'num', prompt: 'One side of a square is 5 cm. What is the sum of its 4 sides?', answer: 20, unit: 'cm' },
    ],
  },
  'g3-math-fractions-geometry/midpoint': {
    title: 'Midpoint of a Segment',
    rules: [
      { title: 'The middle point', points: ['The *midpoint* of a segment is the point on it that is the *same distance* from both ends.', 'To find it: measure the segment and divide by 2.'], examples: ['[AB] = 10 cm → midpoint M is 5 cm from A and 5 cm from B.'] },
    ],
    questions: [
      { type: 'num', prompt: '[AB] = 8 cm. How far is the midpoint from A?', answer: 4, unit: 'cm' },
      { type: 'num', prompt: '[CD] = 12 cm. How far is the midpoint from D?', answer: 6, unit: 'cm' },
      { type: 'num', prompt: 'M is the midpoint of [EF] and EM = 7 cm. How long is [EF]?', answer: 14, unit: 'cm' },
      { type: 'tf', prompt: 'The midpoint is on the segment.', answer: true },
      { type: 'tf', prompt: 'The midpoint is closer to one end.', answer: false },
      { type: 'num', prompt: '[GH] = 9 cm. How far is the midpoint from G?', answer: 4.5, unit: 'cm' },
    ],
  },
  'g3-math-fractions-geometry/visual': {
    title: 'Following Visual Instructions',
    rules: [
      { title: 'Reading a plan', points: ['Follow arrows step by step: → right, ← left, ↑ up, ↓ down.', 'Count the squares for each step.'], examples: ['→→↑ = 2 right, then 1 up'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Start at B2 on a grid. Follow → → ↑. Where are you?', options: ['D3', 'C3', 'D1'], answer: 0 },
      { type: 'mcq', prompt: '↓ means move…', options: ['up', 'down', 'left'], answer: 1 },
      { type: 'num', prompt: 'How many squares do you move in → → → ↑ ↑?', answer: 5 },
      { type: 'mcq', prompt: 'Start at C4. Follow ← ↓ ↓. Where are you?', options: ['B2', 'D2', 'B6'], answer: 0 },
      { type: 'order', prompt: 'Put the steps to draw a square in order.', items: ['Draw a side of 3 cm.', 'Turn a right angle and draw 3 cm.', 'Turn again and draw 3 cm.', 'Close the square.'] },
      { type: 'tf', prompt: '→ ← brings you back to where you started.', answer: true },
    ],
  },
  'g3-math-fractions-geometry/length-units': {
    title: 'Units of Length',
    rules: [
      { title: 'm, dm, cm, mm and km', points: ['1 m = 10 dm = 100 cm.', '1 cm = 10 mm.', '1 km = 1 000 m.'], examples: ['3 m = 300 cm', '45 mm = 4 cm 5 mm', '2 km = 2 000 m'] },
    ],
    questions: [
      { type: 'num', prompt: '4 m = ? cm', answer: 400 },
      { type: 'num', prompt: '6 cm = ? mm', answer: 60 },
      { type: 'num', prompt: '3 km = ? m', answer: 3000 },
      { type: 'num', prompt: '2 m 35 cm = ? cm', answer: 235 },
      { type: 'mcq', prompt: 'Which unit is best for the distance from Beirut to Tyre?', options: ['mm', 'cm', 'km'], answer: 2 },
      { type: 'mcq', prompt: 'Which is longest?', options: ['150 cm', '1 m', '900 mm'], answer: 0 },
    ],
  },
  'g3-math-fractions-geometry/mass': {
    title: 'Measuring Masses',
    rules: [
      { title: 'Grams and kilograms', points: ['We measure mass with a *balance*.', '1 kg = 1 000 g.'], examples: ['A bag of sugar: 1 kg', 'An apple: about 150 g', '2 kg 300 g = 2 300 g'] },
    ],
    questions: [
      { type: 'num', prompt: '3 kg = ? g', answer: 3000 },
      { type: 'num', prompt: '1 kg 500 g = ? g', answer: 1500 },
      { type: 'mcq', prompt: 'Which is about 1 kg?', options: ['a feather', 'a bag of rice', 'a car'], answer: 1 },
      { type: 'num', prompt: 'A melon is 2 400 g and a pineapple is 900 g. Total mass in g?', answer: 3300 },
      { type: 'mcq', prompt: 'We measure mass with a…', options: ['ruler', 'balance', 'thermometer'], answer: 1 },
      { type: 'tf', prompt: '500 g is half a kilogram.', answer: true },
    ],
  },
  'g3-math-fractions-geometry/time': {
    title: 'Telling Time, Minutes and Seconds',
    rules: [
      { title: 'The clock', points: ['The short hand shows the *hours*, the long hand shows the *minutes*.', '1 hour = 60 minutes. 1 minute = 60 seconds. Half an hour = 30 minutes.'], examples: ['7:30 = half past seven', '9:15 = quarter past nine'] },
      { title: 'Duration', points: ['To find how long, count from the start time to the end time.'], examples: ['From 8:00 to 10:30 → 2 h 30 min'] },
    ],
    questions: [
      { type: 'num', prompt: '2 hours = ? minutes', answer: 120 },
      { type: 'num', prompt: '3 minutes = ? seconds', answer: 180 },
      { type: 'mcq', prompt: '4:30 is…', options: ['half past four', 'quarter past four', 'four o’clock'], answer: 0 },
      { type: 'num', prompt: 'A film starts at 5:00 and ends at 6:30. How many minutes long is it?', answer: 90 },
      { type: 'mcq', prompt: 'The long hand shows…', options: ['hours', 'minutes'], answer: 1 },
      { type: 'num', prompt: 'School starts at 7:45. Lunch is 4 hours later. At what hour (just the hour number, minutes are 45)?', answer: 11 },
    ],
  },
};
