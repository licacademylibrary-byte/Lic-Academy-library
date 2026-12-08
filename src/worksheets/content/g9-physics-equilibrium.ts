import type { Unit } from '../types';

export const g9PhysicsEquilibrium: Unit = {
  id: 'g9-phys-equilibrium',
  grade: 9,
  subject: 'physics',
  title: 'Forces and Equilibrium',
  summary: 'The resultant of forces on one line, equilibrium under two forces, weight and the support reaction, tension, and the turning effect of a force (levers).',
  lessons: [
    {
      id: 'resultant',
      title: 'The Resultant of Forces on One Line',
      rules: [
        {
          title: 'What is the resultant?',
          points: [
            'When several forces act on an object, they can be replaced by *one force* with the same effect: the *resultant* (net force).',
            'Forces are measured in *newtons (N)* and drawn as arrows.',
          ],
        },
        {
          title: 'Forces along the same line',
          points: [
            '*Same direction*: the resultant is the *sum*: R = F₁ + F₂, in that direction.',
            '*Opposite directions*: the resultant is the *difference*: R = F₁ − F₂, in the direction of the *larger* force.',
            'If two opposite forces are *equal*, the resultant is *zero*.',
          ],
          examples: ['Rami pushes a cart with 30 N and Lina pulls it the same way with 20 N → R = *50 N*.', 'Tug of war: 400 N to the left, 350 N to the right → R = *50 N to the left*.'],
          tip: 'Always give the *direction* of the resultant, not only its value.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Two boys push a car in the same direction with 250 N and 300 N. What is the resultant force?', answer: 550, unit: 'N' },
        { type: 'num', prompt: 'In a tug of war, team A pulls with 600 N to the left and team B with 450 N to the right. What is the size of the resultant?', answer: 150, unit: 'N' },
        { type: 'mcq', prompt: 'In the same tug of war (600 N left, 450 N right), the resultant points…', options: ['to the left', 'to the right', 'upwards', 'nowhere: it is zero'], answer: 0, explain: 'The resultant points in the direction of the larger force (600 N, to the left).' },
        { type: 'tf', prompt: 'Two equal forces in opposite directions along the same line have a zero resultant.', answer: true },
        { type: 'num', prompt: 'A boat engine pushes forward with 800 N and the water resists with 300 N. What is the resultant force?', answer: 500, unit: 'N' },
        { type: 'fill', prompt: 'The single force that has the same effect as all the forces together is called the ___.', answers: ['resultant', 'resultant force', 'net force'] },
      ],
    },
    {
      id: 'two-force-equilibrium',
      title: 'Equilibrium Under Two Forces',
      rules: [
        {
          title: 'The condition of equilibrium',
          points: [
            'An object acted on by two forces is in *equilibrium* when the forces have the *same line of action*, *opposite directions* and the *same magnitude*.',
            'Then the *resultant is zero*: *F₁ + F₂ = 0* (as vectors).',
          ],
        },
        {
          title: 'What equilibrium means for motion',
          points: [
            'An object in equilibrium is either *at rest* or moving in a *straight line at constant speed*.',
            'If the resultant is *not zero*, the speed or the direction of the motion *changes*.',
          ],
          examples: ['A parachutist falling at a steady speed: air resistance *balances* the weight.', 'A car on cruise control on a straight road: the driving force balances friction and air resistance.'],
          tip: 'A moving object can be in equilibrium. Equilibrium does not mean “not moving”.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Two forces are in equilibrium when they have…', options: ['the same line of action, opposite directions and equal magnitudes', 'the same direction and equal magnitudes', 'different lines of action', 'opposite directions and different magnitudes'], answer: 0 },
        { type: 'tf', prompt: 'A car moving at a constant 80 km/h on a straight road can be in equilibrium.', answer: true, explain: 'Equilibrium means a zero resultant: the object is at rest or moves straight at constant speed.' },
        { type: 'num', prompt: 'A parachutist of weight 800 N falls at a steady speed. What is the force of air resistance on him?', answer: 800, unit: 'N', explain: 'Steady speed in a straight line → equilibrium, so air resistance = weight.' },
        { type: 'mcq', prompt: 'A trolley is pushed with 40 N and friction is 40 N in the opposite direction. The trolley is already moving. It will…', options: ['stop at once', 'keep moving at the same speed in a straight line', 'speed up', 'turn round'], answer: 1, explain: 'The forces balance, so the resultant is zero and the motion does not change.' },
        { type: 'sort', prompt: 'Is the object in equilibrium?', groups: ['In equilibrium', 'Not in equilibrium'], items: [['A book lying on a desk', 0], ['A car speeding up on the highway', 1], ['A lamp hanging still from the ceiling', 0], ['A ball slowing down on grass', 1], ['A lift going up at constant speed', 0]] },
        { type: 'fill', prompt: 'When an object is in equilibrium, the resultant of the forces on it is ___.', answers: ['zero', '0', '0 N', 'zero N'] },
      ],
    },
    {
      id: 'weight-support',
      title: 'Weight and the Support Reaction',
      rules: [
        {
          title: 'Weight',
          points: ['*W = m × g* — W in N, m in kg, *g = 10 N/kg*.', 'Weight acts *vertically downwards*, from the *centre of gravity* of the object.'],
        },
        {
          title: 'The support reaction',
          points: [
            'A surface that holds an object pushes back on it: this is the *support reaction R* (normal reaction).',
            'It is *perpendicular to the surface*; on a horizontal table it points *vertically upwards*.',
            'For an object at rest on a horizontal surface: *R = W*.',
          ],
          examples: ['A 2 kg bag on a table: W = 2 × 10 = 20 N down, so R = *20 N up*.', 'Karim presses down on the bag with 5 N more: the table must push back with R = 20 + 5 = *25 N*.'],
          tip: 'The weight acts on the object from the Earth; the support reaction acts on the object from the surface. They are two *different* forces.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A 3 kg box rests on a horizontal shelf. What is its weight? (g = 10 N/kg)', answer: 30, unit: 'N' },
        { type: 'num', prompt: 'What is the support reaction of the shelf on that 3 kg box?', answer: 30, unit: 'N' },
        { type: 'num', prompt: 'A 5 kg schoolbag lies on a table and Lina presses down on it with 10 N. What is the support reaction of the table?', answer: 60, unit: 'N', explain: 'W = 5 × 10 = 50 N; downward forces 50 + 10 = 60 N, so R = 60 N.' },
        { type: 'mcq', prompt: 'On a horizontal floor, the support reaction points…', options: ['vertically downwards', 'vertically upwards', 'horizontally', 'towards the centre of the Earth'], answer: 1 },
        { type: 'match', prompt: 'Match each force on a book resting on a table with its description.', pairs: [['Weight', 'Exerted by the Earth, downwards'], ['Support reaction', 'Exerted by the table, upwards'], ['Resultant', 'Zero, because the book is at rest']] },
        { type: 'tf', prompt: 'The support reaction is a contact force.', answer: true },
      ],
    },
    {
      id: 'tension',
      title: 'Tension in Strings and Springs',
      rules: [
        {
          title: 'Tension',
          points: [
            'A stretched *string, cable, rope or spring* pulls on the object attached to it: this is the *tension T*.',
            'Tension acts *along the string*, *away from the object* (towards the point of attachment).',
          ],
        },
        {
          title: 'A hanging object at rest',
          points: [
            'Two forces act on it: the *weight W* (down) and the *tension T* (up). In equilibrium: *T = W*.',
            'If the object hangs from *two vertical strings* sharing the load equally, each tension is *W ÷ 2*.',
          ],
          examples: ['A 4 kg lamp hangs from one cord: T = W = 4 × 10 = *40 N*.', 'A 6 kg sign hangs from two equal vertical chains: each chain pulls with 60 ÷ 2 = *30 N*.'],
          tip: 'A dynamometer (spring balance) measures the tension in its spring, which equals the weight of the object hanging at rest.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A 2.5 kg lantern hangs at rest from a single cord. What is the tension in the cord?', answer: 25, unit: 'N' },
        { type: 'num', prompt: 'A 12 kg shop sign in Byblos hangs from two equal vertical chains. What tension does each chain carry?', answer: 60, unit: 'N', explain: 'W = 12 × 10 = 120 N, shared equally: 120 ÷ 2 = 60 N each.' },
        { type: 'mcq', prompt: 'The tension of a string on a hanging object is directed…', options: ['downwards, towards the ground', 'along the string, away from the object', 'horizontally', 'in no particular direction'], answer: 1 },
        { type: 'num', prompt: 'A dynamometer holding an object at rest reads 15 N. What is the mass of the object?', answer: 1.5, unit: 'kg', explain: 'T = W = 15 N, so m = W ÷ g = 15 ÷ 10 = 1.5 kg.' },
        { type: 'tf', prompt: 'For a lamp hanging still from a cord, the tension equals the weight of the lamp.', answer: true },
        { type: 'sort', prompt: 'Which forces are contact forces and which act at a distance?', groups: ['Contact force', 'Force at a distance'], items: [['Tension of a rope', 0], ['Weight', 1], ['Support reaction of a floor', 0], ['Pull of a magnet on a nail', 1], ['Friction', 0]] },
      ],
    },
    {
      id: 'turning-effect',
      title: 'The Turning Effect of a Force: Levers',
      rules: [
        {
          title: 'Moment of a force',
          points: [
            'A force can make an object *turn* about a fixed point: the *pivot* (fulcrum).',
            'Its turning effect is the *moment*: *M = F × d* — F in N, d = *perpendicular distance* from the pivot to the line of the force, in m. Unit: *N·m*.',
            'The *farther* from the pivot, the *bigger* the turning effect of the same force.',
          ],
          examples: ['A 20 N force on a spanner 0.3 m from the bolt: M = 20 × 0.3 = *6 N·m*.'],
        },
        {
          title: 'Balanced lever',
          points: ['A lever is balanced when *clockwise moment = anticlockwise moment*: *F₁ × d₁ = F₂ × d₂*.', 'So a *long handle* lets a *small effort* lift a *big load*.'],
          examples: ['In the figure: 300 N × 0.5 m = F × 1.5 m → F = 150 ÷ 1.5 = *100 N*.'],
          figure: 'g9-phys-lever',
          tip: 'Use the distance from the *pivot*, not from the end of the bar.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of the lever.', figure: 'g9-phys-lever', labels: ['Pivot', 'Load', 'Effort'], extra: ['Spring'] },
        { type: 'num', prompt: 'Using the figure, what effort F balances the 300 N load?', figure: 'g9-phys-lever', answer: 100, unit: 'N', explain: '300 × 0.5 = F × 1.5 → F = 150 ÷ 1.5 = 100 N.' },
        { type: 'num', prompt: 'Karim pushes a door with 10 N at 0.8 m from the hinges. What is the moment of his force?', answer: 8, unit: 'N·m' },
        { type: 'num', prompt: 'On a seesaw, Lina (400 N) sits 1.5 m from the pivot. How far from the pivot on the other side must Rami (500 N) sit to balance?', answer: 1.2, unit: 'm', explain: '400 × 1.5 = 600 N·m, so d = 600 ÷ 500 = 1.2 m.' },
        { type: 'mcq', prompt: 'Why is a door handle placed far from the hinges?', options: ['To make the door lighter', 'So a small force gives a large turning effect', 'To reduce the weight of the door', 'Because it looks better'], answer: 1 },
        { type: 'tf', prompt: 'A force whose line passes through the pivot has no turning effect.', answer: true, explain: 'Its perpendicular distance to the pivot is 0, so its moment is F × 0 = 0.' },
      ],
    },
  ],
};
