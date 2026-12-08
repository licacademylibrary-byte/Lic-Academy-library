import type { Unit } from '../types';

export const g9PhysicsMechanicalEnergy: Unit = {
  id: 'g9-phys-mechanical-energy',
  grade: 9,
  subject: 'physics',
  title: 'Work, Power and Mechanical Energy',
  summary: 'Work done by a force, kinetic energy ½mv², gravitational potential energy mgh, conservation and conversion of mechanical energy, and power.',
  lessons: [
    {
      id: 'work',
      title: 'Work Done by a Force',
      rules: [
        {
          title: 'The formula',
          points: [
            'A force *does work* when its point of application *moves* in the direction of the force.',
            '*Work = F × d* — F in N, d = distance moved *in the direction of the force*, in m. Unit: the *joule (J)*; 1 J = 1 N × 1 m.',
            'Doing work *transfers energy*: the work done equals the energy transferred.',
          ],
          examples: ['Rami pushes a trolley with 50 N over 4 m: work = 50 × 4 = *200 J*.'],
        },
        {
          title: 'Lifting and no-work cases',
          points: [
            'To lift an object slowly, the force equals its *weight*: *work = weight × height*.',
            '*No work* is done if the object *does not move* (holding a heavy bag still), or if the force is *perpendicular* to the motion.',
          ],
          examples: ['Lifting a 2 kg book 1.5 m: weight = 2 × 10 = 20 N → work = 20 × 1.5 = *30 J*.'],
          tip: 'Feeling tired is not the same as doing work in physics: pushing a wall that does not move does no work on it.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A worker pushes a crate with a force of 120 N over 5 m. How much work does he do?', answer: 600, unit: 'J' },
        { type: 'num', prompt: 'Lina lifts a 4 kg box onto a shelf 1.5 m high. How much work does she do? (g = 10 N/kg)', answer: 60, unit: 'J', explain: 'Weight = 4 × 10 = 40 N; work = 40 × 1.5 = 60 J.' },
        { type: 'num', prompt: 'A force of 150 N does 600 J of work. Over what distance did it move?', answer: 4, unit: 'm' },
        { type: 'tf', prompt: 'Karim holds a heavy bag still for 5 minutes. He does no work on the bag.', answer: true, explain: 'The bag does not move, so d = 0 and the work is 0, even though Karim gets tired.' },
        { type: 'mcq', prompt: 'The unit of work is the…', options: ['newton', 'watt', 'joule', 'metre'], answer: 2 },
        { type: 'sort', prompt: 'Is work done by the force in each case?', groups: ['Work is done', 'No work is done'], items: [['Lifting a bucket of water from a well', 0], ['Pushing hard on a wall that does not move', 1], ['Pulling a sledge along the snow', 0], ['Holding a book still above your head', 1], ['A crane raising a steel beam', 0]] },
      ],
    },
    {
      id: 'kinetic-energy',
      title: 'Kinetic Energy: KE = ½mv²',
      rules: [
        {
          title: 'The formula',
          points: ['*KE = ½ × m × v²* — m in *kg*, v in *m/s*, KE in *joules (J)*.', 'An object at rest (v = 0) has *no* kinetic energy.'],
          examples: ['A 2 kg ball at 3 m/s: KE = ½ × 2 × 3² = ½ × 2 × 9 = *9 J*.', 'A 1000 kg car at 20 m/s: KE = ½ × 1000 × 400 = *200 000 J* = 200 kJ.'],
          tip: 'Convert km/h into m/s first (÷ 3.6) and grams into kg (÷ 1000).',
        },
        {
          title: 'Mass and speed',
          points: [
            'KE is *proportional to the mass*: double the mass → *double* the KE.',
            'KE depends on the *square of the speed*: double the speed → *four times* the KE; triple the speed → *nine times*.',
          ],
          tip: 'This is why speed is so dangerous on the road: a car at 100 km/h has four times the kinetic energy of the same car at 50 km/h.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A 4 kg bowling ball rolls at 5 m/s. What is its kinetic energy?', answer: 50, unit: 'J' },
        { type: 'num', prompt: 'A 800 kg car moves at 72 km/h. What is its kinetic energy in joules?', answer: 160000, unit: 'J', explain: '72 km/h = 20 m/s; KE = ½ × 800 × 20² = 400 × 400 = 160 000 J.' },
        { type: 'num', prompt: 'A 0.5 kg ball has 25 J of kinetic energy. What is its speed?', answer: 10, unit: 'm/s', explain: '25 = ½ × 0.5 × v² → v² = 100 → v = 10 m/s.' },
        { type: 'mcq', prompt: 'A cyclist doubles her speed. Her kinetic energy is multiplied by…', options: ['2', '4', '½', '1 (it does not change)'], answer: 1, explain: 'KE depends on v²: (2)² = 4.' },
        { type: 'mcq', prompt: 'A lorry and a car move at the same speed. The lorry has three times the mass. Its kinetic energy is…', options: ['the same as the car’s', 'three times the car’s', 'nine times the car’s', 'one third of the car’s'], answer: 1 },
        { type: 'tf', prompt: 'In the formula KE = ½mv², the speed must be in m/s to get the answer in joules.', answer: true },
      ],
    },
    {
      id: 'potential-energy',
      title: 'Gravitational Potential Energy: PE = mgh',
      rules: [
        {
          title: 'The formula',
          points: [
            '*PE = m × g × h* — m in kg, *g = 10 N/kg*, h = height in *m* above a chosen *reference level*; PE in J.',
            'At the reference level (usually the ground), *PE = 0*.',
            'PE is also *weight × height*: it equals the work needed to lift the object.',
          ],
          examples: ['A 2 kg pot on a balcony 5 m high: PE = 2 × 10 × 5 = *100 J*.', '1000 kg of water 50 m above a turbine: PE = 1000 × 10 × 50 = *500 000 J*.'],
        },
        {
          title: 'Using the formula backwards',
          points: ['*h = PE ÷ (m × g)* and *m = PE ÷ (g × h)*.'],
          examples: ['A 3 kg object has PE = 300 J → h = 300 ÷ 30 = *10 m*.'],
          tip: 'Always say which level you take as h = 0: the PE of a book on a desk is not the same relative to the desk and relative to the floor.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A 5 kg box is on a shelf 2 m above the floor. What is its potential energy relative to the floor?', answer: 100, unit: 'J' },
        { type: 'num', prompt: 'A 60 kg hiker climbs 500 m up a mountain in the Chouf. By how much does his potential energy increase?', answer: 300000, unit: 'J', explain: 'PE = 60 × 10 × 500 = 300 000 J.' },
        { type: 'num', prompt: 'A 2 kg stone has 160 J of potential energy relative to the ground. At what height is it?', answer: 8, unit: 'm' },
        { type: 'mcq', prompt: 'A book is on a table. Relative to the table top, its potential energy is…', options: ['zero', 'equal to its weight', 'equal to its mass', 'negative'], answer: 0, explain: 'The table top is taken as the reference level, so h = 0 and PE = 0.' },
        { type: 'mcq', prompt: 'If the height of an object is tripled, its potential energy is…', options: ['the same', 'multiplied by 3', 'multiplied by 9', 'divided by 3'], answer: 1 },
        { type: 'fill', prompt: 'The level where we take h = 0 and PE = 0 is called the ___ level.', answers: ['reference', 'zero'] },
      ],
    },
    {
      id: 'conservation',
      title: 'Conservation and Conversion of Mechanical Energy',
      rules: [
        {
          title: 'Mechanical energy',
          points: ['*Mechanical energy ME = KE + PE*.', 'If there is *no friction* (no air resistance), the mechanical energy is *conserved*: it stays *constant*. KE and PE only change into each other.'],
          examples: ['A 1 kg stone is dropped from 20 m: at the top PE = 1 × 10 × 20 = 200 J, KE = 0. Just before the ground: PE = 0, KE = *200 J*.', 'Halfway down (10 m): PE = 100 J, so KE = 200 − 100 = *100 J*.'],
        },
        {
          title: 'Speed from height and height from speed',
          points: ['Falling from height h: ½mv² = mgh, so the mass cancels: *v² = 2 × g × h*.', 'A ball thrown up at speed v rises to *h = v² ÷ (2 × g)*.'],
          examples: ['Dropped from 5 m: v² = 2 × 10 × 5 = 100 → v = *10 m/s*.'],
          tip: 'With *friction*, part of the mechanical energy becomes *thermal energy* (heat): ME decreases, but the total energy is still conserved.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A 2 kg ball is dropped from 10 m (no air resistance). What is its kinetic energy just before it hits the ground?', answer: 200, unit: 'J', explain: 'All the PE (2 × 10 × 10 = 200 J) has become KE.' },
        { type: 'num', prompt: 'A stone is dropped from 20 m (no air resistance). What is its speed just before it hits the ground?', answer: 20, unit: 'm/s', explain: 'v² = 2 × 10 × 20 = 400, so v = 20 m/s.' },
        { type: 'num', prompt: 'A ball is thrown straight up at 10 m/s (no air resistance). What maximum height does it reach?', answer: 5, unit: 'm', explain: 'h = v² ÷ (2g) = 100 ÷ 20 = 5 m.' },
        { type: 'num', prompt: 'A falling object has a mechanical energy of 300 J. At one moment its PE is 120 J. What is its KE at that moment (no friction)?', answer: 180, unit: 'J' },
        { type: 'order', prompt: 'A swing is released from its highest point on the left. Put its positions in order during one swing.', items: ['Highest point on the left: maximum PE, KE = 0', 'Going down: PE decreases, KE increases', 'Lowest point: maximum KE, minimum PE', 'Going up: KE decreases, PE increases', 'Highest point on the right: maximum PE, KE = 0'] },
        { type: 'mcq', prompt: 'A cyclist brakes and stops. Where did her kinetic energy go?', options: ['It was destroyed', 'It became thermal energy in the brakes and tyres', 'It became chemical energy', 'It became potential energy'], answer: 1 },
        { type: 'tf', prompt: 'When there is friction, the mechanical energy of a moving object decreases.', answer: true },
      ],
    },
    {
      id: 'power',
      title: 'Power: P = E ÷ t',
      rules: [
        {
          title: 'The formula',
          points: [
            '*Power* tells *how fast* energy is transferred (or work is done).',
            '*P = E ÷ t* (or *P = work ÷ t*) — E in J, t in *s*, P in *watts (W)*. 1 W = 1 J per second; *1 kW = 1000 W*.',
            'So *E = P × t* and *t = E ÷ P*.',
          ],
          examples: ['600 J of work in 5 s: P = 600 ÷ 5 = *120 W*.', 'A crane lifts 500 kg by 12 m in 20 s: work = 5000 × 12 = 60 000 J → P = 60 000 ÷ 20 = *3000 W*.'],
        },
        {
          title: 'Comparing machines',
          points: ['For the *same work*, the machine that takes *less time* is *more powerful*.', 'A *more powerful* motor does *more work* in the same time.'],
          tip: 'Convert minutes into seconds before using P = E ÷ t: 2 min = 120 s.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A motor does 4800 J of work in 8 s. What is its power?', answer: 600, unit: 'W' },
        { type: 'num', prompt: 'Lina (50 kg) runs up stairs 3 m high in 5 s. What is her power?', answer: 300, unit: 'W', explain: 'Work = weight × height = 500 × 3 = 1500 J; P = 1500 ÷ 5 = 300 W.' },
        { type: 'num', prompt: 'A 1.5 kW water pump runs for 2 min. How much energy does it transfer?', answer: 180000, unit: 'J', explain: 'P = 1500 W, t = 120 s; E = 1500 × 120 = 180 000 J.' },
        { type: 'num', prompt: 'A lift motor of 2000 W must do 40 000 J of work. How long does it take?', answer: 20, unit: 's' },
        { type: 'mcq', prompt: 'Rami and Karim lift identical boxes onto the same lorry. Rami takes 10 s and Karim 20 s. Which is true?', options: ['Rami does more work', 'Rami is more powerful', 'Karim is more powerful', 'They have the same power'], answer: 1, explain: 'They do the same work, but Rami does it in less time, so his power is greater.' },
        { type: 'match', prompt: 'Match each quantity with its unit.', pairs: [['Work', 'Joule (J)'], ['Power', 'Watt (W)'], ['Force', 'Newton (N)'], ['Time', 'Second (s)']] },
      ],
    },
  ],
};
