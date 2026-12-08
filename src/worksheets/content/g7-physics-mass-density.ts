import type { Unit } from '../types';

export const g7PhysicsMassDensity: Unit = {
  id: 'g7-phys-mass-density',
  grade: 7,
  subject: 'physics',
  title: 'Mass, Weight and Density',
  summary: 'Mass and the balance, weight as a force, the relation W = m × g, density, and why objects float or sink.',
  lessons: [
    {
      id: 'mass-balance',
      title: 'Mass and the Balance',
      rules: [
        {
          title: 'What is mass?',
          points: [
            'The *mass* of an object is the *quantity of matter* it contains.',
            'Its SI unit is the *kilogram (kg)*. We also use the *gram (g)*: *1 kg = 1000 g*. For heavy loads: 1 tonne (t) = 1000 kg.',
            'Mass does *not* change when the object moves to another place (Beirut, the mountains, the Moon).',
          ],
        },
        {
          title: 'Measuring mass',
          points: [
            'Mass is measured with a *balance* (electronic balance or two-pan balance).',
            'On a two-pan balance, the object is balanced against known *masses* (weights in grams).',
            'To find the mass of a liquid: weigh the empty container, then the full container, and *subtract*.',
          ],
          examples: ['Empty glass: 150 g. Glass + water: 400 g. Mass of water = 400 − 150 = 250 g.'],
        },
        {
          title: 'Converting',
          points: ['kg → g: × 1000.  g → kg: ÷ 1000.'],
          examples: ['2.5 kg = 2500 g', '750 g = 0.75 kg'],
          tip: 'Set an electronic balance to zero (tare) before you weigh.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Convert 2.5 kg into grams.', answer: 2500, unit: 'g' },
        { type: 'num', prompt: 'Convert 750 g into kilograms.', answer: 0.75, unit: 'kg' },
        { type: 'num', prompt: 'An empty beaker has a mass of 120 g. Filled with oil it has a mass of 300 g. What is the mass of the oil?', answer: 180, unit: 'g' },
        { type: 'mcq', prompt: 'Which instrument measures mass?', options: ['A dynamometer', 'A balance', 'A graduated cylinder', 'A thermometer'], answer: 1 },
        { type: 'tf', prompt: 'An astronaut has a smaller mass on the Moon than on Earth.', answer: false, explain: 'Mass is the quantity of matter: it is the same everywhere.' },
        { type: 'fill', prompt: 'The SI unit of mass is the ___.', answers: ['kilogram', 'kg', 'kilogramme'] },
      ],
    },
    {
      id: 'weight',
      title: 'Weight: a Force',
      rules: [
        {
          title: 'What is weight?',
          points: [
            'The *weight* of an object is the *force of attraction* the Earth exerts on it (gravity).',
            'Weight is a *force*, so its unit is the *newton (N)*.',
            'Weight is directed *vertically downwards*, towards the centre of the Earth.',
          ],
        },
        {
          title: 'Measuring weight',
          points: [
            'Weight is measured with a *dynamometer* (spring balance): the spring stretches more when the force is bigger.',
            'Hang the object from the hook and read the scale in newtons when it stops moving.',
          ],
        },
        {
          title: 'Mass ≠ weight',
          points: [
            'Mass: quantity of matter, in *kg*, measured with a *balance*, the *same everywhere*.',
            'Weight: a force, in *N*, measured with a *dynamometer*, it *changes* from place to place (smaller on the Moon).',
          ],
          tip: 'In daily life people say "I weigh 50 kg". In physics, 50 kg is your *mass*; your weight is in newtons.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Mass or weight?', groups: ['Mass', 'Weight'], items: [['Measured in kg', 0], ['Measured in N', 1], ['Measured with a balance', 0], ['Measured with a dynamometer', 1], ['Same on the Moon as on Earth', 0], ['It is a force', 1]] },
        { type: 'mcq', prompt: 'What is the direction of weight?', options: ['Horizontal', 'Vertically upwards', 'Vertically downwards', 'It has no direction'], answer: 2 },
        { type: 'mcq', prompt: 'The unit of weight is the…', options: ['kilogram', 'newton', 'gram', 'litre'], answer: 1 },
        { type: 'tf', prompt: 'A dynamometer contains a spring that stretches more when the force is bigger.', answer: true },
        { type: 'fill', prompt: 'The instrument used to measure weight is the ___.', answers: ['dynamometer', 'spring balance', 'newton meter', 'newtonmeter', 'force meter'] },
      ],
    },
    {
      id: 'weight-and-mass',
      title: 'The Relation W = m × g',
      rules: [
        {
          title: 'The formula',
          points: [
            '*W = m × g*  — W: weight in *N*, m: mass in *kg*, g: gravity factor in *N/kg*.',
            'On Earth, *g = 10 N/kg* (more exactly 9.8 N/kg). So each kilogram weighs about 10 N.',
            'On the Moon, *g ≈ 1.6 N/kg*: the same object weighs about 6 times less.',
          ],
          examples: ['m = 5 kg on Earth: W = 5 × 10 = 50 N.', 'm = 5 kg on the Moon: W = 5 × 1.6 = 8 N.'],
        },
        {
          title: 'Finding the mass from the weight',
          points: ['*m = W ÷ g*.'],
          examples: ['A bag weighs 30 N on Earth: m = 30 ÷ 10 = 3 kg.'],
          tip: 'Always convert the mass into *kg* before using W = m × g: 500 g = 0.5 kg → W = 5 N.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Find the weight on Earth of a 5 kg bag of rice (g = 10 N/kg).', answer: 50, unit: 'N' },
        { type: 'num', prompt: 'What is the weight on Earth of a 500 g book (g = 10 N/kg)?', answer: 5, unit: 'N', explain: '500 g = 0.5 kg, so W = 0.5 × 10 = 5 N.' },
        { type: 'num', prompt: 'Rami has a weight of 400 N on Earth (g = 10 N/kg). What is his mass?', answer: 40, unit: 'kg' },
        { type: 'num', prompt: 'A 60 kg astronaut stands on the Moon (g = 1.6 N/kg). What is her weight there?', answer: 96, unit: 'N' },
        { type: 'mcq', prompt: 'A 10 kg box is taken from Earth to the Moon. Which statement is correct?', options: ['Its mass and weight both stay the same', 'Its mass stays 10 kg, its weight decreases', 'Its mass decreases, its weight stays the same', 'Both decrease'], answer: 1 },
        { type: 'tf', prompt: 'On Earth, a mass of 1 kg has a weight of about 10 N.', answer: true },
      ],
    },
    {
      id: 'density',
      title: 'Density',
      rules: [
        {
          title: 'Definition',
          points: [
            'The *density* ρ (rho) of a substance is its *mass per unit volume*.',
            '*ρ = m ÷ V*. With m in g and V in cm³, ρ is in *g/cm³*. With m in kg and V in m³, ρ is in *kg/m³*.',
            '*1 g/cm³ = 1000 kg/m³*.',
          ],
          examples: ['An aluminium block: m = 54 g, V = 20 cm³ → ρ = 54 ÷ 20 = 2.7 g/cm³.'],
        },
        {
          title: 'Typical densities (g/cm³)',
          points: ['Water: *1*. Ice: 0.92. Cooking oil: about 0.9. Wood: about 0.6. Aluminium: 2.7. Iron: 7.9. Mercury: 13.6.'],
          tip: 'Density depends on the *substance*, not on the size of the object: a small iron nail and a big iron bar have the same density.',
        },
        {
          title: 'Finding mass or volume',
          points: ['*m = ρ × V* and *V = m ÷ ρ*.'],
          examples: ['50 cm³ of oil (ρ = 0.9 g/cm³): m = 0.9 × 50 = 45 g.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'A metal block has a mass of 54 g and a volume of 20 cm³. What is its density?', answer: 2.7, unit: 'g/cm³' },
        { type: 'num', prompt: 'A liquid has a density of 0.8 g/cm³. What is the mass of 50 cm³ of this liquid?', answer: 40, unit: 'g' },
        { type: 'num', prompt: 'Convert the density of water, 1 g/cm³, into kg/m³.', answer: 1000, unit: 'kg/m³' },
        { type: 'num', prompt: 'Lina finds that a stone has a mass of 75 g and, by displacement, a volume of 30 cm³. What is its density?', answer: 2.5, unit: 'g/cm³' },
        { type: 'mcq', prompt: 'An iron nail and a large iron bar are compared. Their densities are…', options: ['equal', 'bigger for the bar', 'bigger for the nail', 'impossible to compare'], answer: 0, explain: 'Density depends on the substance (iron), not on the size.' },
        { type: 'match', prompt: 'Match each substance with its density.', pairs: [['Water', '1 g/cm³'], ['Aluminium', '2.7 g/cm³'], ['Iron', '7.9 g/cm³'], ['Mercury', '13.6 g/cm³']] },
      ],
    },
    {
      id: 'floating-sinking',
      title: 'Floating and Sinking',
      rules: [
        {
          title: 'Comparing with water',
          points: [
            'The density of water is *1 g/cm³*.',
            'An object whose density is *less than 1 g/cm³* *floats* on water.',
            'An object whose density is *greater than 1 g/cm³* *sinks* in water.',
          ],
          examples: ['Wood (0.6) and ice (0.92) float.', 'Iron (7.9) and glass (2.5) sink.'],
        },
        {
          title: 'Liquids that do not mix',
          points: ['When two liquids do not mix, the *less dense* liquid stays *on top*.'],
          examples: ['Oil (0.9 g/cm³) floats on water: an oil layer forms on top.'],
          tip: 'A heavy ship floats because it is *hollow*: the ship with the air inside has an average density smaller than that of water.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Floats or sinks in water?', groups: ['Floats', 'Sinks'], items: [['Cork (0.25 g/cm³)', 0], ['Iron (7.9 g/cm³)', 1], ['Ice (0.92 g/cm³)', 0], ['Glass (2.5 g/cm³)', 1], ['Pine wood (0.5 g/cm³)', 0], ['Aluminium (2.7 g/cm³)', 1]] },
        { type: 'mcq', prompt: 'Oil and water are poured into a glass. What happens?', options: ['They mix completely', 'The oil stays on top', 'The water stays on top', 'The oil disappears'], answer: 1, explain: 'Oil is less dense than water, so it floats on top.' },
        { type: 'mcq', prompt: 'A plastic ball has a mass of 30 g and a volume of 40 cm³. In water it will…', options: ['float', 'sink', 'dissolve', 'stay exactly in the middle'], answer: 0, explain: 'ρ = 30 ÷ 40 = 0.75 g/cm³, which is less than 1 g/cm³.' },
        { type: 'tf', prompt: 'An object floats on water if its density is greater than 1 g/cm³.', answer: false },
        { type: 'num', prompt: 'A pebble has a mass of 26 g and a volume of 10 cm³. Find its density.', answer: 2.6, unit: 'g/cm³' },
        { type: 'mcq', prompt: 'Why does a huge steel ship float in the port of Beirut?', options: ['Steel is less dense than water', 'The ship is hollow, so its average density is less than water', 'Sea water has no density', 'Ships are made of wood only'], answer: 1 },
      ],
    },
  ],
};
