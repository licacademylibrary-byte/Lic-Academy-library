import type { Unit } from '../types';

export const g7PhysicsMeasurement: Unit = {
  id: 'g7-phys-measurement',
  grade: 7,
  subject: 'physics',
  title: 'Measurement',
  summary: 'Physical quantities and SI units, measuring length, area and volume units, volume by displacement, and measuring time.',
  lessons: [
    {
      id: 'quantities-si-units',
      title: 'Physical Quantities and SI Units',
      rules: [
        {
          title: 'What is a physical quantity?',
          points: [
            'A *physical quantity* is something that can be *measured*: length, mass, time, volume, temperature…',
            'A measurement is always written as a *number + a unit*. "5" alone means nothing; "5 m" is a measurement.',
          ],
          examples: ['The length of the board is 3 m.', 'The mass of the bag is 4 kg.'],
        },
        {
          title: 'The International System (SI)',
          points: [
            'Scientists all over the world use the same units: the *SI units*.',
            'Length → *metre (m)*. Mass → *kilogram (kg)*. Time → *second (s)*.',
            'Each quantity is measured with a suitable *instrument*: ruler or tape measure (length), balance (mass), stopwatch (time), graduated cylinder (volume), thermometer (temperature).',
          ],
        },
        {
          title: 'Prefixes',
          points: ['*kilo- (k)* = 1000 ×. *centi- (c)* = ÷ 100. *milli- (m)* = ÷ 1000.'],
          examples: ['1 km = 1000 m', '1 m = 100 cm = 1000 mm', '1 kg = 1000 g'],
          tip: 'Write unit symbols exactly: "m" is metre, "M" is not; "kg" is kilogram, never "Kg".',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each quantity with its SI unit.', pairs: [['Length', 'metre (m)'], ['Mass', 'kilogram (kg)'], ['Time', 'second (s)']] },
        { type: 'match', prompt: 'Match each quantity with the instrument used to measure it.', pairs: [['Length', 'Ruler'], ['Mass', 'Balance'], ['Time', 'Stopwatch'], ['Volume of a liquid', 'Graduated cylinder'], ['Temperature', 'Thermometer']] },
        { type: 'mcq', prompt: 'Which of these is a complete measurement?', options: ['12', '12 cm', 'cm', 'twelve'], answer: 1, explain: 'A measurement needs a number and a unit.' },
        { type: 'sort', prompt: 'Physical quantity or not?', groups: ['Physical quantity', 'Not a physical quantity'], items: [['Length', 0], ['Mass', 0], ['Temperature', 0], ['Beauty', 1], ['Kindness', 1], ['Time', 0]] },
        { type: 'fill', prompt: 'The prefix "kilo" means ___ times.', answers: ['1000', '1 000', 'one thousand', 'a thousand', 'thousand'] },
        { type: 'tf', prompt: 'The SI unit of mass is the gram.', answer: false, explain: 'The SI unit of mass is the kilogram (kg).' },
      ],
    },
    {
      id: 'measuring-length',
      title: 'Measuring Length',
      rules: [
        {
          title: 'Using a ruler correctly',
          points: [
            'Place the *zero* of the ruler exactly at one end of the object.',
            'Look *straight down* at the mark (eye perpendicular to the ruler) to avoid a reading error.',
            'If the zero is worn, start at another mark and *subtract*: from 2 cm to 9.5 cm → length = 7.5 cm.',
          ],
        },
        {
          title: 'Precision',
          points: [
            'The *precision* of an instrument is its *smallest division*.',
            'An ordinary school ruler is graduated in *millimetres*: its precision is 1 mm.',
            'Choose the instrument that suits the length: ruler for a pencil, tape measure for a room, odometer for a road.',
          ],
        },
        {
          title: 'Converting length units',
          points: ['km → m: × 1000.  m → cm: × 100.  cm → mm: × 10.', 'To go the other way, *divide* by the same number.'],
          examples: ['2.5 m = 250 cm', '45 mm = 4.5 cm', '3 km = 3000 m', '600 m = 0.6 km'],
          tip: 'Going to a *smaller* unit gives a *bigger* number.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Convert 2.5 m into centimetres.', answer: 250, unit: 'cm' },
        { type: 'num', prompt: 'Convert 45 mm into centimetres.', answer: 4.5, unit: 'cm' },
        { type: 'num', prompt: 'Lina walks 3.2 km from her home to school in Saida. How many metres is that?', answer: 3200, unit: 'm' },
        { type: 'num', prompt: 'A worn ruler: one end of a pencil is at the 2 cm mark and the other end at the 16.5 cm mark. What is the length of the pencil?', answer: 14.5, unit: 'cm', explain: '16.5 − 2 = 14.5 cm.' },
        { type: 'mcq', prompt: 'A ruler is graduated in millimetres. Its precision is…', options: ['1 cm', '1 mm', '1 m', '0.1 mm'], answer: 1 },
        { type: 'mcq', prompt: 'Which instrument is best to measure the length of a classroom?', options: ['A school ruler', 'A tape measure', 'A balance', 'A stopwatch'], answer: 1 },
        { type: 'tf', prompt: 'To read a ruler, you should look at the mark from the side.', answer: false, explain: 'Look straight down at the mark, otherwise the reading is wrong (parallax error).' },
      ],
    },
    {
      id: 'area-volume-units',
      title: 'Area and Volume Units',
      rules: [
        {
          title: 'Area',
          points: [
            '*Area* is the size of a surface. Units: *cm²*, *m²*, km².',
            'Area of a rectangle = *length × width* (both in the same unit).',
            '1 m² = 100 cm × 100 cm = *10 000 cm²*.',
          ],
          examples: ['A table 2 m long and 1.5 m wide: area = 2 × 1.5 = 3 m².'],
        },
        {
          title: 'Volume',
          points: [
            '*Volume* is the space an object takes up. Units: *cm³*, *m³*, and for liquids *litre (L)* and *millilitre (mL)*.',
            'Volume of a box (cuboid) = *length × width × height*.',
          ],
          examples: ['A box 5 cm × 4 cm × 2 cm: volume = 40 cm³.'],
        },
        {
          title: 'Useful equivalences',
          points: ['*1 L = 1000 mL*.', '*1 mL = 1 cm³*, so 1 L = 1000 cm³ = 1 dm³.', '*1 m³ = 1000 L*.'],
          examples: ['2 L = 2000 mL', '250 mL = 250 cm³', '0.5 m³ = 500 L'],
          tip: 'm² is for surfaces (flat), m³ is for volumes (space). Do not mix them.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A rectangular room is 5 m long and 4 m wide. What is its area?', answer: 20, unit: 'm²' },
        { type: 'num', prompt: 'Convert 2 L into millilitres.', answer: 2000, unit: 'mL' },
        { type: 'num', prompt: 'A water bottle holds 1.5 L. What is its volume in cm³?', answer: 1500, unit: 'cm³', explain: '1 L = 1000 cm³, so 1.5 L = 1500 cm³.' },
        { type: 'num', prompt: 'A box measures 10 cm × 5 cm × 3 cm. What is its volume?', answer: 150, unit: 'cm³' },
        { type: 'sort', prompt: 'Unit of area or unit of volume?', groups: ['Area', 'Volume'], items: [['cm²', 0], ['m²', 0], ['cm³', 1], ['L', 1], ['mL', 1], ['km²', 0]] },
        { type: 'tf', prompt: '1 mL is the same volume as 1 cm³.', answer: true },
        { type: 'mcq', prompt: 'A water tank on a roof in Byblos holds 1 m³. How many litres is that?', options: ['10 L', '100 L', '1000 L', '1 000 000 L'], answer: 2 },
      ],
    },
    {
      id: 'measuring-volume',
      title: 'Measuring the Volume of Liquids and Solids',
      rules: [
        {
          title: 'Volume of a liquid',
          points: [
            'Use a *graduated cylinder* placed on a *flat, horizontal* table.',
            'The surface of water curves down in the middle: this curve is the *meniscus*.',
            'Read the volume at the *bottom of the meniscus*, with your eye *level* with it.',
          ],
        },
        {
          title: 'Volume of a regular solid',
          points: ['For a cube or a box, measure the sides with a ruler and calculate: V = length × width × height.'],
        },
        {
          title: 'Volume of an irregular solid: displacement',
          points: [
            'Pour water into a graduated cylinder and read the volume *V₁*.',
            'Gently lower the object (a stone, a key) until it is *completely under water*. Read the new volume *V₂*.',
            'Volume of the object = *V₂ − V₁*.',
          ],
          examples: ['V₁ = 50 mL, V₂ = 68 mL → volume of the stone = 18 mL = 18 cm³.'],
          tip: 'The object must sink completely, and you must not splash water out, or the result is wrong.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of this displacement set-up.', figure: 'g7-phys-displacement', labels: ['Graduated cylinder', 'Water', 'Stone (irregular solid)', 'Meniscus'], extra: ['Balance', 'Thermometer'] },
        { type: 'num', prompt: 'Water in a graduated cylinder reads 60 mL. After a stone is added it reads 85 mL. What is the volume of the stone?', answer: 25, unit: 'cm³' },
        { type: 'num', prompt: 'Karim drops a key into a cylinder containing 40 mL of water. The level rises to 43 mL. What is the volume of the key?', answer: 3, unit: 'mL' },
        { type: 'order', prompt: 'Put the steps of the displacement method in order.', items: ['Pour water into the graduated cylinder', 'Read the first volume V₁', 'Lower the object gently into the water', 'Read the new volume V₂', 'Calculate V₂ − V₁'] },
        { type: 'mcq', prompt: 'Where do you read the volume of water in a graduated cylinder?', options: ['At the top edges of the meniscus', 'At the bottom of the meniscus, eye level with it', 'From above, looking down', 'At the top of the cylinder'], answer: 1 },
        { type: 'tf', prompt: 'The displacement method works only if the object is completely under water.', answer: true },
      ],
    },
    {
      id: 'measuring-time',
      title: 'Measuring Time',
      rules: [
        {
          title: 'Instruments and units',
          points: [
            'The SI unit of time is the *second (s)*.',
            'We measure durations with a *stopwatch* (chronometer) or a clock.',
            'Larger units: *1 min = 60 s*, *1 h = 60 min = 3600 s*, 1 day = 24 h.',
          ],
        },
        {
          title: 'Converting time',
          points: ['h → min: × 60.  min → s: × 60.  h → s: × 3600.', 'Time is *not* decimal like metres: 1.5 h is 1 h 30 min, not 1 h 50 min.'],
          examples: ['2 h = 120 min', '3 min 20 s = 180 + 20 = 200 s', '1.5 h = 90 min', '0.25 h = 15 min'],
          tip: 'To convert "3 min 20 s" into seconds, convert the minutes first, then *add* the seconds.',
        },
        {
          title: 'Duration',
          points: ['A *duration* = end time − start time.'],
          examples: ['A lesson starts at 8:15 and ends at 9:05 → duration = 50 min.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'Convert 2 h into minutes.', answer: 120, unit: 'min' },
        { type: 'num', prompt: 'Convert 3 min 20 s into seconds.', answer: 200, unit: 's' },
        { type: 'num', prompt: 'How many seconds are there in 1 hour?', answer: 3600, unit: 's' },
        { type: 'num', prompt: 'The bus from Beirut to Saida takes 1.5 h. How many minutes is that?', answer: 90, unit: 'min', explain: '1.5 h = 1 h + 0.5 h = 60 + 30 = 90 min.' },
        { type: 'mcq', prompt: 'Rami runs 100 m. Which instrument should his teacher use to time him?', options: ['A calendar', 'A stopwatch', 'A wall clock without a seconds hand', 'A ruler'], answer: 1 },
        { type: 'tf', prompt: '1.5 h is the same as 1 h 50 min.', answer: false, explain: '0.5 h is half an hour = 30 min, so 1.5 h = 1 h 30 min.' },
        { type: 'order', prompt: 'Order these durations from shortest to longest.', items: ['50 s', '2 min', '150 s', '1 h', '4000 s'], explain: '2 min = 120 s and 1 h = 3600 s.' },
      ],
    },
  ],
};
