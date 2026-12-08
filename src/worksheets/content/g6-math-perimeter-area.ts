import type { Unit } from '../types';

export const g6MathPerimeterArea: Unit = {
  id: 'g6-math-perimeter-area',
  grade: 6,
  subject: 'math',
  title: 'Perimeter and Area',
  summary: 'Perimeter of polygons, circumference of a circle with π ≈ 3.14, area of squares, rectangles and right triangles, and units of length and area.',
  lessons: [
    {
      id: 'perimeter',
      title: 'Perimeter of Polygons',
      rules: [
        {
          title: 'What is the perimeter?',
          points: ['The *perimeter* is the length of the border of a shape.', 'For any polygon: *add the lengths of all the sides*.', 'All the lengths must be in the *same unit*.'],
          examples: ['Triangle with sides 4 cm, 5 cm, 6 cm: P = 4 + 5 + 6 = *15 cm*'],
        },
        {
          title: 'Shortcuts',
          points: ['Square of side s: *P = 4 × s*.', 'Rectangle of length L and width W: *P = 2 × (L + W)*.', 'A polygon with n equal sides: *P = n × side*.'],
          examples: ['Square of side 9 cm: P = 4 × 9 = *36 cm*', 'Rectangle 12 m by 7 m: P = 2 × (12 + 7) = *38 m*'],
          tip: 'To find a missing side, work backwards: a square with P = 28 cm has side 28 ÷ 4 = 7 cm.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Find the perimeter of a triangle with sides 7 cm, 9 cm and 11 cm.', answer: 27, unit: 'cm' },
        { type: 'num', prompt: 'Find the perimeter of a square of side 15 m.', answer: 60, unit: 'm' },
        { type: 'num', prompt: 'A garden in Saida is a rectangle 25 m long and 14 m wide. Find its perimeter.', answer: 78, unit: 'm' },
        { type: 'num', prompt: 'A regular hexagon (6 equal sides) has a side of 4 cm. Find its perimeter.', answer: 24, unit: 'cm' },
        { type: 'num', prompt: 'A square has a perimeter of 52 cm. Find the length of one side.', answer: 13, unit: 'cm', explain: '52 ÷ 4 = 13 cm.' },
        { type: 'num', prompt: 'Find the perimeter of the L-shaped figure.', figure: 'g6-math-l-shape', answer: 36, unit: 'cm', explain: '6 + 5 + 4 + 3 + 10 + 8 = 36 cm.' },
        { type: 'mcq', prompt: 'Which formula gives the perimeter of a rectangle?', options: ['L × W', '2 × (L + W)', 'L + W', '4 × L'], answer: 1 },
      ],
    },
    {
      id: 'circumference',
      title: 'Circumference of a Circle',
      rules: [
        {
          title: 'The number π',
          points: ['The perimeter of a circle is called its *circumference*.', 'For every circle, circumference ÷ diameter is the same number, called *π* (pi).', 'We use *π ≈ 3.14*.'],
        },
        {
          title: 'Formulas',
          points: ['*C = π × d* (d = diameter)', '*C = 2 × π × r* (r = radius)'],
          examples: ['Diameter 10 cm: C ≈ 3.14 × 10 = *31.4 cm*', 'Radius 3 m: C ≈ 2 × 3.14 × 3 = *18.84 m*'],
          tip: 'If you are given the radius, do not forget the × 2 (or double it to get the diameter first).',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Find the circumference of a circle with diameter 20 cm (π ≈ 3.14).', answer: 62.8, unit: 'cm' },
        { type: 'num', prompt: 'Find the circumference of a circle with radius 5 cm (π ≈ 3.14).', answer: 31.4, unit: 'cm', explain: 'd = 2 × 5 = 10 cm, so C ≈ 3.14 × 10 = 31.4 cm.' },
        { type: 'num', prompt: 'A bicycle wheel has a diameter of 50 cm. How far does it roll in one full turn (π ≈ 3.14)?', answer: 157, unit: 'cm' },
        { type: 'mcq', prompt: 'Which formula gives the circumference of a circle of radius r?', options: ['π × r', '2 × π × r', 'π × r × r', '2 × r'], answer: 1 },
        { type: 'tf', prompt: 'The circumference of any circle is a bit more than 3 times its diameter.', answer: true, explain: 'C = π × d and π ≈ 3.14.' },
        { type: 'fill', prompt: 'The perimeter of a circle is called its ___.', answers: ['circumference'] },
      ],
    },
    {
      id: 'area-rectangle',
      title: 'Area of Squares and Rectangles',
      rules: [
        {
          title: 'What is area?',
          points: ['The *area* is the size of the surface inside a shape.', 'It is measured in *square units*: a square of side 1 cm has an area of *1 cm²*.'],
          examples: ['A shape that covers 12 squares of 1 cm² has an area of 12 cm².'],
        },
        {
          title: 'Formulas',
          points: ['Rectangle: *A = L × W*.', 'Square of side s: *A = s × s*.'],
          examples: ['Rectangle 9 cm by 4 cm: A = 9 × 4 = *36 cm²*', 'Square of side 6 m: A = 6 × 6 = *36 m²*'],
          tip: 'Perimeter is a length (cm), area is a surface (cm²). Do not mix them up.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Find the area of a rectangle 12 cm long and 3 cm wide.', answer: 36, unit: 'cm²' },
        { type: 'num', prompt: 'Find the area of a square of side 11 m.', answer: 121, unit: 'm²' },
        { type: 'num', prompt: 'A rectangular room in Beirut is 5 m long and 4 m wide. How many square metres of tiles are needed to cover the floor?', answer: 20, unit: 'm²' },
        { type: 'num', prompt: 'A rectangle has an area of 54 cm² and a length of 9 cm. Find its width.', answer: 6, unit: 'cm', explain: 'W = A ÷ L = 54 ÷ 9 = 6 cm.' },
        { type: 'num', prompt: 'Find the area of the L-shaped figure.', figure: 'g6-math-l-shape', answer: 60, unit: 'cm²', explain: 'Cut it into a rectangle 6 cm × 8 cm = 48 cm² and a rectangle 4 cm × 3 cm = 12 cm²: 48 + 12 = 60 cm².' },
        { type: 'sort', prompt: 'Is it a perimeter or an area?', groups: ['Perimeter', 'Area'], items: [['24 cm', 0], ['24 cm²', 1], ['the fence around a field', 0], ['the grass inside a field', 1], ['the frame of a picture', 0]] },
        { type: 'tf', prompt: 'A square of side 4 cm has a perimeter of 16 cm and an area of 16 cm².', answer: true, explain: 'P = 4 × 4 = 16 cm and A = 4 × 4 = 16 cm². Same number, different units.' },
      ],
    },
    {
      id: 'area-right-triangle',
      title: 'Area of a Right Triangle',
      rules: [
        {
          title: 'Half a rectangle',
          points: ['A diagonal cuts a rectangle into *two equal right triangles*.', 'So the area of a right triangle is *half* the area of the rectangle.', '*A = (side 1 × side 2) ÷ 2*, using the two sides of the right angle.'],
          examples: ['Right triangle with sides 6 cm and 4 cm around the right angle: A = 6 × 4 ÷ 2 = *12 cm²*'],
          tip: 'Use the two sides that form the right angle, not the longest side.',
        },
        {
          title: 'Shapes made of pieces',
          points: ['To find the area of a complicated shape, *cut it* into rectangles, squares and right triangles.', 'Find each area, then *add* them.'],
          examples: ['A square of side 4 cm with a right triangle (sides 4 cm and 3 cm) on top: 16 + 6 = *22 cm²*'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'The sides of the right angle of a right triangle are 8 cm and 5 cm. Find its area.', answer: 20, unit: 'cm²' },
        { type: 'num', prompt: 'A rectangle 10 m by 7 m is cut along a diagonal. Find the area of one of the two triangles.', answer: 35, unit: 'm²' },
        { type: 'num', prompt: 'A right triangle has sides 9 cm and 12 cm around the right angle, and a longest side of 15 cm. Find its area.', answer: 54, unit: 'cm²', explain: 'Use the sides of the right angle: 9 × 12 ÷ 2 = 54 cm². The 15 cm side is not used.' },
        { type: 'mcq', prompt: 'The area of a right triangle is…', options: ['side 1 × side 2', '(side 1 × side 2) ÷ 2', 'side 1 + side 2', '2 × (side 1 + side 2)'], answer: 1 },
        { type: 'tf', prompt: 'A diagonal cuts a rectangle into two right triangles with the same area.', answer: true },
        { type: 'num', prompt: 'A flag is made of a square of side 6 cm and a right triangle with sides 6 cm and 4 cm around the right angle. Find the total area.', answer: 48, unit: 'cm²', explain: '6 × 6 = 36 cm² and 6 × 4 ÷ 2 = 12 cm²; 36 + 12 = 48 cm².' },
      ],
    },
    {
      id: 'units',
      title: 'Units of Length and Area',
      rules: [
        {
          title: 'Units of length',
          points: ['km — hm — dam — *m* — dm — cm — mm', 'Each unit is *10 times* the next smaller one.', 'Going to a *smaller* unit, multiply; going to a *larger* unit, divide.'],
          examples: ['1 km = 1 000 m · 1 m = 100 cm · 1 cm = 10 mm', '3.5 m = 350 cm · 2 400 m = 2.4 km'],
        },
        {
          title: 'Units of area',
          points: ['Each area unit is *100 times* the next smaller one, because a square 10 times longer is 10 × 10 = 100 times bigger.', '1 m² = 100 dm² = 10 000 cm²', '1 cm² = 100 mm²'],
          examples: ['3 m² = 300 dm² · 500 mm² = 5 cm²'],
          tip: '1 m = 100 cm but 1 m² = 10 000 cm², not 100 cm².',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Convert 4.2 km to metres.', answer: 4200, unit: 'm' },
        { type: 'num', prompt: 'Convert 85 mm to centimetres.', answer: 8.5, unit: 'cm' },
        { type: 'num', prompt: 'Convert 7 m² to dm².', answer: 700, unit: 'dm²' },
        { type: 'num', prompt: 'Convert 2 m² to cm².', answer: 20000, unit: 'cm²', explain: '1 m² = 10 000 cm², so 2 m² = 20 000 cm².' },
        { type: 'order', prompt: 'Order the units of length from the largest to the smallest.', items: ['km', 'hm', 'dam', 'm', 'dm', 'cm'] },
        { type: 'mcq', prompt: 'How many cm² are there in 1 dm²?', options: ['10', '100', '1 000', '10 000'], answer: 1 },
        { type: 'match', prompt: 'Match equal measures.', pairs: [['1 km', '1 000 m'], ['1 m', '100 cm'], ['1 m²', '10 000 cm²'], ['1 cm²', '100 mm²']] },
      ],
    },
  ],
};
