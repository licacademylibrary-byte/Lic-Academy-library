import type { Unit } from '../types';

export const g8PhysicsWeight: Unit = {
  id: 'g8-phys-weight',
  grade: 8,
  subject: 'physics',
  title: 'Mass and Weight',
  summary: 'Weight as a force and its characteristics, the dynamometer, the relation P = m × g, weight on the Moon and other planets, and the centre of gravity.',
  lessons: [
    {
      id: 'weight-force',
      title: 'Weight: a Force at a Distance',
      rules: [
        {
          title: 'What is weight?',
          points: ['The *weight* P of an object is the force with which the *Earth attracts* it.', 'It is a force *at a distance*: the Earth pulls the object even without touching it (a falling apple).', '*Mass* m is the quantity of matter in the object, in *kg*. It does not depend on the place.'],
        },
        {
          title: 'The characteristics of weight',
          points: ['*Point of application*: the *centre of gravity* G of the object.', '*Line of action*: the *vertical* line through G.', '*Direction*: *downwards* (towards the centre of the Earth).', '*Magnitude* (value): in *newtons (N)*.'],
          examples: ['A builder’s *plumb line* (a small mass on a string) hangs along the vertical: it shows the line of action of weight.'],
        },
        {
          title: 'Mass and weight are different',
          points: ['Mass: in *kg*, measured with a *balance*, the *same everywhere*.', 'Weight: a force in *N*, measured with a *dynamometer*, it *changes* with the place.'],
          tip: '“Lina weighs 45 kg” is everyday language. In physics, 45 kg is her *mass*; her weight is about 450 N.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The weight of an object is…', options: ['the quantity of matter in it', 'the force with which the Earth attracts it', 'the space it occupies', 'its temperature'], answer: 1 },
        { type: 'match', prompt: 'Match each characteristic of weight with its description.', pairs: [['Point of application', 'Centre of gravity G'], ['Line of action', 'The vertical through G'], ['Direction', 'Downwards'], ['Magnitude', 'Value in newtons']] },
        { type: 'sort', prompt: 'Mass or weight?', groups: ['Mass', 'Weight'], items: [['Unit: kilogram', 0], ['Unit: newton', 1], ['Measured with a balance', 0], ['Measured with a dynamometer', 1], ['Does not depend on the place', 0], ['It is a force', 1]] },
        { type: 'tf', prompt: 'Weight is a contact force: the Earth must touch an object to pull it.', answer: false, explain: 'Weight is a force at a distance: a falling apple is pulled before it touches the ground.' },
        { type: 'mcq', prompt: 'A builder uses a plumb line to check that a wall is…', options: ['horizontal', 'vertical', 'heavy', 'smooth'], answer: 1, explain: 'The string of a plumb line follows the line of action of weight, which is vertical.' },
        { type: 'fill', prompt: 'The point of application of weight is called the centre of ___.', answers: ['gravity'] },
      ],
    },
    {
      id: 'dynamometer',
      title: 'The Dynamometer',
      rules: [
        {
          title: 'How it works',
          points: ['A *dynamometer* (spring balance, newton meter) measures a *force* in *newtons*.', 'It contains a *spring*: the bigger the force, the *more the spring stretches*.', 'For a spring, the *elongation* (increase in length) is *proportional* to the force: double the force → double the elongation.'],
          figure: 'g8-phys-dynamometer',
        },
        {
          title: 'Using it correctly',
          points: ['Check that the pointer is on *0* before hanging anything (adjust the *zero*).', 'Hold it by the *ring*, *vertically*, and hang the object on the *hook*.', 'Wait until the object stops moving, then read the scale *at eye level*.', 'Choose a dynamometer whose *maximum* is bigger than the force to measure.'],
          examples: ['A 2 N spring balance cannot measure a 5 N bag: the spring would be overstretched and damaged.'],
        },
        {
          title: 'Elongation',
          points: ['*Elongation = stretched length − natural length*.'],
          examples: ['A spring is 10 cm long. With a 2 N load it is 14 cm long: elongation = 14 − 10 = 4 cm, so 2 cm per newton.', 'With a 3 N load the elongation is 3 × 2 = 6 cm.'],
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of the dynamometer.', figure: 'g8-phys-dynamometer', labels: ['Ring', 'Spring', 'Scale in newtons', 'Hook'], extra: ['Pan', 'Thermometer'] },
        { type: 'num', prompt: 'In the diagram, the scale has one mark per newton, from 0 (top) to 5 N (bottom). What force does the pointer show?', figure: 'g8-phys-dynamometer', answer: 3, unit: 'N', explain: 'Count the marks from 0: 0, 1, 2, 3 → the pointer is on 3 N.' },
        { type: 'order', prompt: 'Put the steps for measuring a weight in order.', items: ['Check that the pointer is on zero', 'Hold the dynamometer vertically by its ring', 'Hang the object on the hook', 'Wait until the object is still', 'Read the scale at eye level'] },
        { type: 'num', prompt: 'A spring is 12 cm long. When an object hangs on it, it becomes 18 cm long. What is the elongation?', answer: 6, unit: 'cm' },
        { type: 'num', prompt: 'A spring stretches 2 cm for each newton. A load makes it stretch 8 cm. What is the weight of the load?', answer: 4, unit: 'N', explain: 'Elongation is proportional to the force: 8 ÷ 2 = 4 N.' },
        { type: 'mcq', prompt: 'Karim must weigh a 7 N bag. Which dynamometer should he choose?', options: ['0 – 1 N', '0 – 5 N', '0 – 10 N'], answer: 2, explain: 'The maximum must be bigger than the force; 5 N is too small.' },
        { type: 'tf', prompt: 'If the force on a spring is doubled, its elongation is doubled.', answer: true },
      ],
    },
    {
      id: 'p-equals-mg',
      title: 'Calculating Weight: P = m × g',
      rules: [
        {
          title: 'The relation',
          points: ['*P = m × g*  — P: weight in *N*; m: mass in *kg*; g: *gravitational field strength* (gravity) in *N/kg*.', 'On Earth we take *g = 10 N/kg*: each kilogram weighs 10 N.'],
          examples: ['m = 3 kg: P = 3 × 10 = *30 N*.', 'm = 250 g = 0.25 kg: P = 0.25 × 10 = *2.5 N*.'],
        },
        {
          title: 'Finding the mass or g',
          points: ['*m = P ÷ g*  and  *g = P ÷ m*.'],
          examples: ['A suitcase weighs 180 N on Earth: m = 180 ÷ 10 = *18 kg*.', 'An object of mass 2 kg weighs 7.4 N on a planet: g = 7.4 ÷ 2 = *3.7 N/kg*.'],
          tip: 'Convert grams to *kilograms* first (divide by 1000), otherwise the answer is 1000 times too big.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Find the weight on Earth of a 6 kg box of oranges (g = 10 N/kg).', answer: 60, unit: 'N' },
        { type: 'num', prompt: 'What is the weight on Earth of a 750 g bottle of oil (g = 10 N/kg)?', answer: 7.5, unit: 'N', explain: '750 g = 0.75 kg, so P = 0.75 × 10 = 7.5 N.' },
        { type: 'num', prompt: 'Lina’s weight on Earth is 420 N (g = 10 N/kg). What is her mass?', answer: 42, unit: 'kg' },
        { type: 'num', prompt: 'An object of mass 4 kg weighs 100 N on a planet. What is g on that planet?', answer: 25, unit: 'N/kg', explain: 'g = P ÷ m = 100 ÷ 4 = 25 N/kg.' },
        { type: 'mcq', prompt: 'The unit of g is the…', options: ['newton', 'kilogram', 'newton per kilogram', 'metre'], answer: 2 },
        { type: 'match', prompt: 'Match each quantity with its unit.', pairs: [['Weight P', 'N'], ['Mass m', 'kg'], ['Gravity g', 'N/kg']] },
      ],
    },
    {
      id: 'moon-planets',
      title: 'Weight on the Moon and Other Planets',
      rules: [
        {
          title: 'g depends on the place',
          points: ['The value of g is different on each planet and on the Moon. Approximate values:', 'Earth: *10 N/kg*. Moon: *1.6 N/kg*. Mars: *3.7 N/kg*. Jupiter: *25 N/kg*.', 'On the Moon, an object weighs about *6 times less* than on Earth.'],
        },
        {
          title: 'Mass does not change',
          points: ['Travelling to the Moon does not add or remove matter: the *mass stays the same*, only the *weight changes*.', 'Even on Earth, g is slightly *smaller on a high mountain* and slightly bigger at the poles than at the equator.'],
          examples: ['An astronaut of mass 70 kg: on Earth P = 70 × 10 = *700 N*; on the Moon P = 70 × 1.6 = *112 N*; his mass is *70 kg* in both places.'],
          tip: 'Astronauts can jump high on the Moon because their *weight* is small, not because their mass is small.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A 50 kg rover is on the Moon (g = 1.6 N/kg). What is its weight there?', answer: 80, unit: 'N' },
        { type: 'num', prompt: 'A 50 kg rover is taken from Earth to the Moon. What is its mass on the Moon?', answer: 50, unit: 'kg', explain: 'Mass is the quantity of matter: it is the same everywhere.' },
        { type: 'num', prompt: 'A 10 kg toolbox is on Mars (g = 3.7 N/kg). What is its weight there?', answer: 37, unit: 'N' },
        { type: 'mcq', prompt: 'On which body would a 1 kg bag have the biggest weight?', options: ['The Moon', 'Mars', 'Earth', 'Jupiter'], answer: 3 },
        { type: 'tf', prompt: 'An astronaut has a smaller mass on the Moon than on Earth.', answer: false, explain: 'Only the weight is smaller; the mass stays the same.' },
        { type: 'sort', prompt: 'When a satellite goes from Earth to the Moon, what happens?', groups: ['Stays the same', 'Changes'], items: [['Its mass', 0], ['Its weight', 1], ['Its quantity of matter', 0], ['The reading of a dynamometer holding it', 1]] },
      ],
    },
    {
      id: 'centre-of-gravity',
      title: 'Centre of Gravity and Stability',
      rules: [
        {
          title: 'The centre of gravity G',
          points: ['The *centre of gravity* G is the point where the whole weight of the object seems to act.', 'For a regular, uniform object, G is at its *geometric centre*: the middle of a ruler, the centre of a disc or of a ball, where the diagonals of a rectangle cross.', 'G can even be *outside* the material: the centre of a ring is empty.'],
        },
        {
          title: 'Finding G by suspension',
          points: ['Hang a flat card from one point; it settles with G *vertically below* the hanging point. Draw the vertical with a plumb line.', 'Hang it from a second point and draw the new vertical.', 'G is where the *two lines cross*.'],
        },
        {
          title: 'Stability',
          points: ['An object standing on a base is stable while the *vertical through G* falls *inside its base*. If it falls outside, the object *topples*.', 'An object is *more stable* when G is *low* and the base is *wide*.'],
          examples: ['Racing cars are low and wide.', 'Heavy goods are put at the *bottom* of a lorry or a shelf.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Where is the centre of gravity of a uniform metre ruler?', options: ['At the 0 cm mark', 'At the 50 cm mark', 'At the 100 cm mark', 'It has none'], answer: 1 },
        { type: 'order', prompt: 'Put the steps for finding the centre of gravity of a flat card in order.', items: ['Hang the card from a first point', 'Draw the vertical with a plumb line', 'Hang the card from a second point', 'Draw the new vertical', 'Mark G where the two lines cross'] },
        { type: 'tf', prompt: 'The centre of gravity of a ring is at its centre, where there is no material.', answer: true },
        { type: 'mcq', prompt: 'A bottle tips over when the vertical through its centre of gravity…', options: ['passes through the cap', 'falls outside its base', 'falls inside its base', 'is horizontal'], answer: 1 },
        { type: 'sort', prompt: 'Does it make the object more or less stable?', groups: ['More stable', 'Less stable'], items: [['A wide base', 0], ['A low centre of gravity', 0], ['Heavy boxes on the top shelf', 1], ['A narrow base', 1], ['Heavy goods at the bottom of a lorry', 0]] },
        { type: 'mcq', prompt: 'Why is a bus loaded with heavy luggage on its roof more likely to overturn on a mountain road?', options: ['Its mass is smaller', 'Its centre of gravity is higher', 'Its base is wider', 'Its weight disappears'], answer: 1, explain: 'Luggage on the roof raises G, so the vertical through G leaves the base more easily on a slope or a bend.' },
      ],
    },
  ],
};
