import type { Unit } from '../types';

export const g8PhysicsPressure: Unit = {
  id: 'g8-phys-pressure',
  grade: 8,
  subject: 'physics',
  title: 'Pressure',
  summary: 'The idea of pressure, the relation P = F ÷ S and its units, pressure in liquids, atmospheric pressure, and pressure in everyday life.',
  lessons: [
    {
      id: 'what-is-pressure',
      title: 'What Is Pressure?',
      rules: [
        {
          title: 'Force and surface',
          points: ['The effect of a pressing force depends on the *force* and on the *surface area* it acts on.', 'The *same force* on a *smaller surface* sinks in more: the *pressure* is bigger.', 'A *bigger force* on the *same surface* also gives a bigger pressure.'],
          examples: ['Walking on deep snow in Faraya: with boots you sink, with *snowshoes* (big surface) you do not.', 'A sharp knife (thin edge) cuts better than a blunt one.'],
        },
        {
          title: 'Pressing force',
          points: ['A *pressing force* acts *perpendicular* (at right angles) to the surface it pushes on.', 'For an object resting on a horizontal floor, the pressing force is its *weight*.'],
          tip: 'Pressure is *not* the same as force: a 600 N man presses more on the floor standing on one foot than on two, but his weight is still 600 N.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Rami pushes a drawing pin into a board. Why does the point go in and not the head?', options: ['The force on the point is bigger', 'The point has a very small surface, so the pressure is big', 'The head is made of plastic', 'The board attracts the point'], answer: 1, explain: 'The same force acts on both ends, but the point’s surface is tiny, so the pressure there is huge.' },
        { type: 'tf', prompt: 'With the same force, a smaller surface gives a smaller pressure.', answer: false },
        { type: 'sort', prompt: 'Does it increase or decrease the pressure?', groups: ['Increases pressure', 'Decreases pressure'], items: [['Sharpening a knife', 0], ['Wearing snowshoes', 1], ['The pointed tip of a nail', 0], ['Wide tyres on a tractor', 1], ['Standing on one foot instead of two', 0], ['A wide strap on a heavy school bag', 1]] },
        { type: 'mcq', prompt: 'A brick lies on sand. On which face does it sink the least?', options: ['Its smallest face', 'Its medium face', 'Its largest face'], answer: 2 },
        { type: 'fill', prompt: 'A pressing force acts ___ to the surface.', answers: ['perpendicular', 'perpendicularly', 'at right angles'] },
      ],
    },
    {
      id: 'pressure-formula',
      title: 'Calculating Pressure: P = F ÷ S',
      rules: [
        {
          title: 'The relation',
          points: ['*P = F ÷ S*  — P: pressure in *pascals (Pa)*; F: pressing force in *N*; S: surface area in *m²*.', '*1 Pa = 1 N/m²*: a force of 1 N on 1 m².', 'Other units: *1 hPa (hectopascal) = 100 Pa*; *1 bar = 100 000 Pa*.'],
          examples: ['A 500 N box on 0.5 m²: P = 500 ÷ 0.5 = *1000 Pa*.'],
        },
        {
          title: 'Converting the surface',
          points: ['*1 m² = 10 000 cm²*, so to go from cm² to m², divide by 10 000.'],
          examples: ['S = 200 cm² = 200 ÷ 10 000 = *0.02 m²*.', 'A 40 N book on 200 cm²: P = 40 ÷ 0.02 = *2000 Pa*.'],
          tip: 'Always put S in *m²* before dividing, or the answer will not be in pascals.',
        },
        {
          title: 'Finding F or S',
          points: ['*F = P × S*  and  *S = F ÷ P*.'],
          examples: ['P = 3000 Pa on S = 2 m²: F = 3000 × 2 = *6000 N*.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'A 600 N crate rests on 2 m² of floor. What pressure does it exert?', answer: 300, unit: 'Pa' },
        { type: 'num', prompt: 'Convert 500 cm² into m².', answer: 0.05, unit: 'm²', explain: '500 ÷ 10 000 = 0.05 m².' },
        { type: 'num', prompt: 'A 30 N dictionary lies on a table on a face of 600 cm². What pressure does it exert?', answer: 500, unit: 'Pa', explain: 'S = 600 ÷ 10 000 = 0.06 m², so P = 30 ÷ 0.06 = 500 Pa.' },
        { type: 'num', prompt: 'A pressure of 2000 Pa acts on 0.5 m². What is the pressing force?', answer: 1000, unit: 'N' },
        { type: 'num', prompt: 'How many pascals are in 3 hPa?', answer: 300, unit: 'Pa' },
        { type: 'match', prompt: 'Match each quantity with its unit.', pairs: [['Pressure', 'Pa'], ['Pressing force', 'N'], ['Surface area', 'm²']] },
        { type: 'mcq', prompt: 'Karim (weight 500 N) stands on two feet, then on one foot. His pressure on the floor…', options: ['stays the same', 'is divided by 2', 'is doubled', 'becomes zero'], answer: 2, explain: 'Same force, half the surface → double the pressure.' },
      ],
    },
    {
      id: 'pressure-in-liquids',
      title: 'Pressure in Liquids',
      rules: [
        {
          title: 'Properties',
          points: ['A liquid presses on *every surface* in contact with it: the bottom and the *walls* of its container, and any object inside it.', 'At a point in a liquid, the pressure acts *in all directions*.', 'The pressure *increases with depth*.', 'At the *same depth* in the same liquid at rest, the pressure is the *same*.'],
          examples: ['A bottle with holes at different heights: water spurts *furthest* from the *lowest* hole.'],
        },
        {
          title: 'In practice',
          points: ['A *dam* (like the Qaraoun dam on the Litani) is *thicker at the bottom*, where the water pressure is largest.', 'Each *10 m* of water adds about *100 000 Pa* (1 bar). Divers feel pressure in their ears as they go deeper.', 'The pressure also depends on the *liquid*: at the same depth, a denser liquid gives a bigger pressure.'],
          tip: 'Pressure depends on *depth*, not on the shape or width of the container.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A bottle full of water has three holes at different heights. From which hole does the water spurt furthest?', options: ['The top hole', 'The middle hole', 'The bottom hole', 'All the same'], answer: 2, explain: 'The bottom hole is deepest, so the pressure there is biggest.' },
        { type: 'mcq', prompt: 'Why is a dam thicker at its base?', options: ['To look nicer', 'Water pressure is largest at the bottom', 'Water is lighter at the bottom', 'To store more water'], answer: 1 },
        { type: 'tf', prompt: 'In a liquid at rest, two points at the same depth have the same pressure.', answer: true },
        { type: 'tf', prompt: 'A liquid presses only on the bottom of its container, not on its walls.', answer: false, explain: 'A liquid presses on every surface it touches, including the walls.' },
        { type: 'num', prompt: 'About how much extra pressure does a diver feel at 20 m below the sea surface (100 000 Pa for each 10 m)?', answer: 200000, unit: 'Pa' },
        { type: 'order', prompt: 'Order these points from the smallest to the largest water pressure.', items: ['1 m below the surface of a pool', '2 m below the surface of a pool', '10 m below the sea surface', '50 m below the sea surface'] },
      ],
    },
    {
      id: 'atmospheric-pressure',
      title: 'Atmospheric Pressure',
      rules: [
        {
          title: 'Air presses too',
          points: ['Air has a mass and a weight, so the *atmosphere* presses on everything in it, *in all directions*: this is *atmospheric pressure*.', 'At sea level it is about *101 300 Pa*, that is about *1013 hPa*.', 'We do not feel it because the air inside our body pushes back equally.'],
        },
        {
          title: 'Measuring and changing',
          points: ['Atmospheric pressure is measured with a *barometer*.', 'It *decreases with altitude*: there is less air above you. It is lower at the Cedars (about 2000 m) than in Beirut.', 'Weather forecasts use it: *high pressure* usually means fine weather, *low pressure* often brings clouds and rain.'],
        },
        {
          title: 'Everyday effects',
          points: ['*Drinking straw*: you lower the air pressure in the straw; atmospheric pressure pushes the drink up.', '*Suction cup*: the air is pushed out from under it; the outside air presses it onto the tile.', 'An *empty plastic bottle* taken down from a mountain gets *crushed*: the outside pressure becomes bigger than the pressure inside.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Atmospheric pressure is measured with a…', options: ['thermometer', 'barometer', 'dynamometer', 'balance'], answer: 1 },
        { type: 'num', prompt: 'Atmospheric pressure at sea level is about 1013 hPa. How many pascals is that?', answer: 101300, unit: 'Pa' },
        { type: 'mcq', prompt: 'Where is the atmospheric pressure lowest?', options: ['On the beach in Saida', 'In Beirut', 'At the top of Qornet es-Sawda (about 3000 m)', 'In Zahle (about 950 m)'], answer: 2, explain: 'Pressure decreases with altitude; the highest place has the least air above it.' },
        { type: 'tf', prompt: 'When you drink with a straw, atmospheric pressure pushes the drink up into the straw.', answer: true },
        { type: 'fill', prompt: 'Atmospheric pressure ___ as you climb a mountain.', answers: ['decreases', 'falls', 'drops', 'goes down'] },
        { type: 'mcq', prompt: 'Lina closes an empty plastic bottle at the Cedars and drives down to Byblos. The bottle…', options: ['is crushed slightly', 'swells', 'does not change at all', 'explodes'], answer: 0, explain: 'At the coast the outside air pressure is bigger than the pressure of the air trapped inside.' },
      ],
    },
    {
      id: 'pressure-everyday',
      title: 'Pressure in Everyday Life',
      rules: [
        {
          title: 'Using a big pressure',
          points: ['To *pierce* or *cut*, we make the surface *small*: needles, nails, drawing pins, knives, scissors, an injection needle.'],
        },
        {
          title: 'Using a small pressure',
          points: ['To *avoid sinking* or *hurting*, we make the surface *large*: snowshoes, skis, tractor and lorry tyres, wide shoulder straps, a camel’s wide feet on sand.', 'Foundations of a building spread its weight over a large area of ground.'],
        },
        {
          title: 'Gases under pressure',
          points: ['Car tyres are pumped to the correct pressure (often about *2 bar*): a soft tyre squashes and wears quickly.', 'A *pressure cooker* keeps steam inside: the higher pressure cooks food faster. Never open it before the pressure is released.', 'In a *syringe*, pushing the piston increases the pressure and pushes the liquid out.'],
          tip: 'Gas cylinders and spray cans contain gas under pressure: keep them away from heat.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Is the surface made small (big pressure) or large (small pressure)?', groups: ['Small surface: big pressure', 'Large surface: small pressure'], items: [['Injection needle', 0], ['Skis', 1], ['Scissors', 0], ['Camel’s feet', 1], ['Drawing pin', 0], ['Building foundations', 1]] },
        { type: 'mcq', prompt: 'Why do heavy lorries have many wide wheels?', options: ['To go faster', 'To spread the weight and reduce the pressure on the road', 'To increase the pressure on the road', 'To make less noise'], answer: 1 },
        { type: 'tf', prompt: 'A pressure cooker cooks food faster because the pressure inside is higher.', answer: true },
        { type: 'num', prompt: 'A car tyre is at 2 bar. How many pascals is that?', answer: 200000, unit: 'Pa' },
        { type: 'match', prompt: 'Match each object with what it uses.', pairs: [['Sharp knife', 'Small surface to cut'], ['Snowshoes', 'Large surface to avoid sinking'], ['Drinking straw', 'Atmospheric pressure'], ['Dam', 'Thicker where water pressure is largest']] },
        { type: 'mcq', prompt: 'Why is a school bag with thin straps uncomfortable?', options: ['Its weight is bigger', 'The straps have a small surface, so the pressure on the shoulders is big', 'Thin straps are heavier', 'The bag has less mass'], answer: 1 },
      ],
    },
  ],
};
