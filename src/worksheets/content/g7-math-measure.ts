import type { Unit } from '../types';

export const g7MathMeasure: Unit = {
  id: 'g7-math-measure',
  grade: 7,
  subject: 'math',
  title: 'Perimeter, Area and Volume',
  summary: 'Perimeter and area of polygons and circles, volume of cubes and boxes, and converting units of area and volume.',
  lessons: [
    {
      id: 'rectangles-squares-triangles',
      title: 'Rectangles, Squares and Triangles',
      rules: [
        {
          title: 'Perimeter',
          points: ['The *perimeter* is the length all the way around a shape (in cm, m…).', 'Rectangle: *P = 2 × (L + W)*. Square: *P = 4 × s*. Triangle: add the three sides.'],
          examples: ['Rectangle 8 cm by 5 cm: P = 2 × (8 + 5) = 26 cm'],
        },
        {
          title: 'Area',
          points: [
            'The *area* is the surface inside a shape (in cm², m²…).',
            'Rectangle: *A = L × W*. Square: *A = s × s = s²*.',
            'Triangle: *A = b × h ÷ 2*, where h is the *height* perpendicular to the base b.',
          ],
          examples: ['Rectangle 8 cm by 5 cm: A = 40 cm²', 'Square of side 7 m: A = 49 m²', 'Triangle with b = 10 cm, h = 6 cm: A = 10 × 6 ÷ 2 = 30 cm²'],
          tip: 'Perimeter is in cm, area in cm². Two shapes with the same perimeter can have different areas.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Find the perimeter of a rectangle 8 cm long and 5 cm wide.', answer: 26, unit: 'cm' },
        { type: 'num', prompt: 'Find the area of a rectangle 8 cm long and 5 cm wide.', answer: 40, unit: 'cm²' },
        { type: 'num', prompt: 'Find the area of a square of side 7 m.', answer: 49, unit: 'm²' },
        { type: 'num', prompt: 'A triangle has a base of 10 cm and a height of 6 cm. Find its area.', answer: 30, unit: 'cm²' },
        { type: 'num', prompt: 'A square has a perimeter of 36 cm. Find its area.', answer: 81, unit: 'cm²', explain: 'Side = 36 ÷ 4 = 9 cm, area = 9 × 9 = 81 cm².' },
        { type: 'mcq', prompt: 'Which formula gives the area of a triangle?', options: ['b × h', 'b × h ÷ 2', '2 × (b + h)', 'b + h'], answer: 1 },
        { type: 'tf', prompt: 'Two rectangles with the same perimeter always have the same area.', answer: false, explain: '1 cm × 5 cm and 3 cm × 3 cm both have P = 12 cm, but areas 5 cm² and 9 cm².' },
      ],
    },
    {
      id: 'parallelograms-trapeziums',
      title: 'Area of Parallelograms and Trapeziums',
      rules: [
        {
          title: 'Parallelogram',
          points: ['*A = b × h*: base times *height*.', 'The height is *perpendicular* to the base. It is *not* the slanted side.'],
          examples: ['Base 12 cm, height 5 cm: A = 60 cm²', 'Base 9 cm, slanted side 5 cm, height 4 cm: A = 9 × 4 = 36 cm²'],
          tip: 'Do not multiply the two sides of a parallelogram: use the height.',
        },
        {
          title: 'Trapezium',
          points: ['A trapezium has two *parallel sides* a and b.', '*A = (a + b) × h ÷ 2*, where h is the distance between the parallel sides.'],
          examples: ['a = 6 cm, b = 10 cm, h = 4 cm: A = 16 × 4 ÷ 2 = 32 cm²'],
        },
        {
          title: 'Working backwards',
          points: ['If you know the area, divide to find a missing length.'],
          examples: ['Parallelogram with A = 72 cm² and b = 9 cm: h = 72 ÷ 9 = 8 cm'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'A parallelogram has a base of 12 cm and a height of 5 cm. Find its area.', answer: 60, unit: 'cm²' },
        { type: 'mcq', prompt: 'A parallelogram has a base of 9 cm, a slanted side of 5 cm and a height of 4 cm. What is its area?', options: ['45 cm²', '36 cm²', '20 cm²', '28 cm²'], answer: 1, explain: 'A = base × height = 9 × 4 = 36 cm². The slanted side is not used.' },
        { type: 'num', prompt: 'A trapezium has parallel sides of 6 cm and 10 cm and a height of 4 cm. Find its area.', answer: 32, unit: 'cm²' },
        { type: 'num', prompt: 'A trapezium has parallel sides of 3.5 m and 6.5 m and a height of 8 m. Find its area.', answer: 40, unit: 'm²', explain: '(3.5 + 6.5) × 8 ÷ 2 = 10 × 8 ÷ 2 = 40.' },
        { type: 'num', prompt: 'A parallelogram has an area of 72 cm² and a base of 9 cm. What is its height?', answer: 8, unit: 'cm' },
        { type: 'tf', prompt: 'The height of a parallelogram is perpendicular to its base.', answer: true },
        { type: 'match', prompt: 'Match each shape with its area formula.', pairs: [['Rectangle', 'L × W'], ['Triangle', 'b × h ÷ 2'], ['Parallelogram', 'b × h'], ['Trapezium', '(a + b) × h ÷ 2']] },
      ],
    },
    {
      id: 'circle-circumference-area',
      title: 'Circumference and Area of a Circle',
      rules: [
        {
          title: 'Radius, diameter and π',
          points: ['The *diameter* d is twice the *radius* r: *d = 2 × r*.', '*π* (pi) is a number a little more than 3. In this lesson use *π ≈ 3.14*.'],
        },
        {
          title: 'The formulas',
          points: ['Circumference (perimeter): *C = 2 × π × r = π × d*.', 'Area: *A = π × r × r = πr²*.'],
          examples: ['r = 3 cm: C = 2 × 3.14 × 3 = 18.84 cm', 'r = 10 cm: A = 3.14 × 10 × 10 = 314 cm²', 'd = 6 cm → r = 3 cm: A = 3.14 × 9 = 28.26 cm²'],
          tip: 'For the area, use the *radius*: if you are given the diameter, halve it first.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A circle has a radius of 7 cm. What is its diameter?', options: ['3.5 cm', '14 cm', '49 cm', '21.98 cm'], answer: 1 },
        { type: 'num', prompt: 'Using π ≈ 3.14, find the circumference of a circle with diameter 10 cm.', answer: 31.4, unit: 'cm' },
        { type: 'num', prompt: 'Using π ≈ 3.14, find the circumference of a circle with radius 3 cm.', answer: 18.84, unit: 'cm' },
        { type: 'num', prompt: 'Using π ≈ 3.14, find the area of a circle with radius 4 cm.', answer: 50.24, unit: 'cm²', explain: '3.14 × 4 × 4 = 3.14 × 16 = 50.24.' },
        { type: 'num', prompt: 'Using π ≈ 3.14, find the area of a circle with diameter 6 cm.', answer: 28.26, unit: 'cm²', explain: 'r = 3 cm, so A = 3.14 × 9 = 28.26.' },
        { type: 'num', prompt: 'A round table has a radius of 0.6 m. Using π ≈ 3.14, find its area, rounded to 2 decimal places.', answer: 1.13, unit: 'm²', explain: '3.14 × 0.6 × 0.6 = 3.14 × 0.36 = 1.1304 ≈ 1.13.' },
        { type: 'tf', prompt: 'The area of a circle is 2 × π × r.', answer: false, explain: '2 × π × r is the circumference. The area is π × r².' },
      ],
    },
    {
      id: 'volume-cubes-prisms',
      title: 'Volume of Cubes and Rectangular Prisms',
      rules: [
        {
          title: 'What is volume?',
          points: ['*Volume* is the space a solid takes up. It is measured in *cubic units*: cm³, m³…', '1 cm³ is a cube with edges of 1 cm.'],
        },
        {
          title: 'The formulas',
          points: ['Rectangular prism (box, cuboid): *V = L × W × H*.', 'Cube with edge a: *V = a × a × a = a³*.'],
          examples: ['Box 5 cm × 4 cm × 3 cm: V = 60 cm³', 'Cube of edge 6 cm: V = 216 cm³', 'A box of 120 cm³ with L = 6 cm, W = 5 cm: H = 120 ÷ (6 × 5) = 4 cm'],
          tip: 'If you double the edge of a cube, the volume is multiplied by 2 × 2 × 2 = *8*.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which unit is used for volume?', options: ['cm', 'cm²', 'cm³', 'kg'], answer: 2 },
        { type: 'num', prompt: 'A box is 5 cm long, 4 cm wide and 3 cm high. Find its volume.', answer: 60, unit: 'cm³' },
        { type: 'num', prompt: 'Find the volume of a cube with edge 6 cm.', answer: 216, unit: 'cm³' },
        { type: 'num', prompt: 'How many 1 cm cubes fit exactly into a cube with edge 3 cm?', answer: 27 },
        { type: 'num', prompt: 'A box has a volume of 120 cm³, a length of 6 cm and a width of 5 cm. What is its height?', answer: 4, unit: 'cm', explain: '6 × 5 = 30, and 120 ÷ 30 = 4.' },
        { type: 'num', prompt: 'A fish tank is 50 cm long, 30 cm wide and 40 cm high. Find its volume.', answer: 60000, unit: 'cm³' },
        { type: 'tf', prompt: 'If you double the edge of a cube, its volume doubles.', answer: false, explain: 'It is multiplied by 8. Edge 1 → volume 1; edge 2 → volume 8.' },
      ],
    },
    {
      id: 'area-volume-units',
      title: 'Converting Units of Area and Volume',
      rules: [
        {
          title: 'Area units',
          points: ['1 m = 100 cm, so 1 m² = 100 × 100 = *10 000 cm²*.', 'm² → cm²: *× 10 000*. cm² → m²: *÷ 10 000*.'],
          examples: ['3 m² = 30 000 cm²', '25 000 cm² = 2.5 m²'],
          tip: '1 m² is *not* 100 cm²: a square metre holds 100 rows of 100 small squares.',
        },
        {
          title: 'Volume and capacity',
          points: [
            '1 m³ = 100 × 100 × 100 = 1 000 000 cm³.',
            '*1 L = 1000 cm³* (= 1 dm³), so *1 cm³ = 1 mL*.',
            '*1 m³ = 1000 L*.',
          ],
          examples: ['2.5 L = 2500 cm³', '750 cm³ = 0.75 L', 'A tank of 60 000 cm³ holds 60 L.'],
        },
      ],
      questions: [
        { type: 'num', prompt: '3 m² = ? cm²', answer: 30000, unit: 'cm²' },
        { type: 'num', prompt: '25 000 cm² = ? m²', answer: 2.5, unit: 'm²' },
        { type: 'num', prompt: '2.5 L = ? cm³', answer: 2500, unit: 'cm³' },
        { type: 'num', prompt: '750 cm³ = ? L', answer: 0.75, unit: 'L' },
        { type: 'num', prompt: 'A fish tank has a volume of 60 000 cm³. How many litres of water does it hold?', answer: 60, unit: 'L' },
        { type: 'mcq', prompt: 'A water tank on a roof in Saida measures 2 m × 1 m × 1 m. How many litres does it hold?', options: ['200 L', '2000 L', '20 000 L', '2 L'], answer: 1, explain: 'V = 2 m³, and 1 m³ = 1000 L, so 2000 L.' },
        { type: 'match', prompt: 'Match the equal amounts.', pairs: [['1 m²', '10 000 cm²'], ['1 L', '1000 cm³'], ['1 cm³', '1 mL'], ['1 m³', '1000 L']] },
        { type: 'tf', prompt: '1 m² = 100 cm²', answer: false, explain: '1 m² = 100 cm × 100 cm = 10 000 cm².' },
      ],
    },
  ],
};
