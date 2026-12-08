import type { Unit } from '../types';

export const g7PhysicsForces: Unit = {
  id: 'g7-phys-forces',
  grade: 7,
  subject: 'physics',
  title: 'Forces',
  summary: 'The effects of forces, contact and non-contact forces, drawing a force as an arrow, friction, and balanced forces.',
  lessons: [
    {
      id: 'effects-of-forces',
      title: 'What Forces Do',
      rules: [
        {
          title: 'What is a force?',
          points: [
            'A *force* is an action (a push or a pull) of one object on another.',
            'We cannot see a force, but we can see its *effects*.',
            'Forces are measured in *newtons (N)* with a *dynamometer*.',
          ],
        },
        {
          title: 'The effects of a force',
          points: [
            'A force can *start* the motion of an object (kicking a ball at rest).',
            'It can *stop* a moving object or *slow it down* (a goalkeeper catching the ball).',
            'It can *speed up* a moving object or *change its direction* (a player heading the ball).',
            'It can *change the shape* of an object (squeezing a sponge, stretching a spring).',
          ],
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each situation with the effect of the force.', pairs: [['A ball at rest is kicked', 'Starts motion'], ['A goalkeeper catches the ball', 'Stops motion'], ['A player heads the ball sideways', 'Changes direction'], ['Karim squeezes a sponge', 'Changes shape']] },
        { type: 'mcq', prompt: 'The unit of force is the…', options: ['kilogram', 'newton', 'metre', 'joule per second'], answer: 1 },
        { type: 'tf', prompt: 'A force can change the shape of an object.', answer: true },
        { type: 'mcq', prompt: 'A cyclist presses the brakes and the bicycle slows down. The braking force…', options: ['changes the shape of the bicycle', 'slows down the motion', 'starts the motion', 'has no effect'], answer: 1 },
        { type: 'fill', prompt: 'A force is a push or a ___.', answers: ['pull'] },
        { type: 'sort', prompt: 'What does the force mainly do here?', groups: ['Changes the motion', 'Changes the shape'], items: [['Throwing a stone', 0], ['Stretching a rubber band', 1], ['Braking a car', 0], ['Crushing a can', 1], ['Bending a ruler', 1]] },
      ],
    },
    {
      id: 'contact-non-contact',
      title: 'Contact and Non-Contact Forces',
      rules: [
        {
          title: 'Contact forces',
          points: [
            'They act only when the two objects *touch*.',
            '*Push and pull* (by hand), *friction* (between two surfaces), *tension* (force of a stretched rope or string), the support force of a table.',
          ],
        },
        {
          title: 'Non-contact forces (forces at a distance)',
          points: [
            'They act *without touching*.',
            '*Gravity*: the Earth pulls objects towards it (weight).',
            '*Magnetic force*: a magnet attracts iron nails from a distance.',
            '*Electrostatic force*: a rubbed balloon attracts small pieces of paper.',
          ],
          tip: 'A falling apple is not touched by anything, yet a force acts on it: its weight (gravity).',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Contact or non-contact force?', groups: ['Contact', 'Non-contact'], items: [['Friction', 0], ['Gravity', 1], ['Tension of a rope', 0], ['Magnet attracting a nail', 1], ['Pushing a door', 0], ['Rubbed balloon attracting paper', 1]] },
        { type: 'mcq', prompt: 'Which force makes a mango fall from a tree?', options: ['Friction', 'Tension', 'Gravity (its weight)', 'Magnetic force'], answer: 2 },
        { type: 'mcq', prompt: 'A lamp hangs from the ceiling by a cord. Which force does the cord exert on the lamp?', options: ['Friction', 'Tension', 'Magnetic force', 'No force'], answer: 1 },
        { type: 'tf', prompt: 'A magnet must touch an iron nail to attract it.', answer: false, explain: 'The magnetic force acts at a distance.' },
        { type: 'match', prompt: 'Match each example with its force.', pairs: [['A rope pulling a bucket from a well', 'Tension'], ['Sliding shoes slowing down on the floor', 'Friction'], ['The Moon pulled by the Earth', 'Gravity'], ['A fridge magnet holding a note', 'Magnetic force']] },
      ],
    },
    {
      id: 'representing-force',
      title: 'Representing a Force',
      rules: [
        {
          title: 'The four characteristics of a force',
          points: [
            '*Point of application*: where the force acts on the object.',
            '*Direction* (line of action): the straight line along which it acts (horizontal, vertical, inclined).',
            '*Sense*: which way along that line (to the right, to the left, upwards, downwards).',
            '*Magnitude* (intensity): how strong the force is, in newtons.',
          ],
        },
        {
          title: 'Drawing the arrow',
          points: [
            'A force is drawn as an *arrow* (vector) that starts at the point of application.',
            'The arrow points in the *direction and sense* of the force.',
            'Its *length* represents the magnitude, using a *scale*.',
          ],
          examples: ['Scale 1 cm ↔ 10 N. A force of 40 N is drawn as an arrow 4 cm long.', 'Scale 1 cm ↔ 5 N. An arrow 6 cm long represents 6 × 5 = 30 N.'],
          tip: 'For the weight of an object, the arrow starts at the *centre* of the object and points *vertically downwards*.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of this force representation.', figure: 'g7-phys-force-arrow', labels: ['Point of application', 'Arrowhead (sense)', 'Line of action (direction)', 'Length of the arrow (magnitude)'], extra: ['Weight of the box', 'Friction'] },
        { type: 'num', prompt: 'Scale: 1 cm ↔ 10 N. How long must the arrow be for a force of 40 N?', answer: 4, unit: 'cm' },
        { type: 'num', prompt: 'Scale: 1 cm ↔ 5 N. An arrow is 6 cm long. What force does it represent?', answer: 30, unit: 'N' },
        { type: 'num', prompt: 'Scale: 1 cm ↔ 20 N. How long is the arrow for the weight of a 6 kg box (g = 10 N/kg)?', answer: 3, unit: 'cm', explain: 'W = 6 × 10 = 60 N, and 60 ÷ 20 = 3 cm.' },
        { type: 'mcq', prompt: 'The weight of an object has…', options: ['a horizontal direction', 'a vertical direction and a downward sense', 'a vertical direction and an upward sense', 'no point of application'], answer: 1 },
        { type: 'match', prompt: 'Match each characteristic with what it tells us.', pairs: [['Point of application', 'Where the force acts'], ['Direction', 'The line along which it acts'], ['Sense', 'Which way it acts along the line'], ['Magnitude', 'How strong it is']] },
      ],
    },
    {
      id: 'friction',
      title: 'Friction: Useful and Unwanted',
      rules: [
        {
          title: 'What is friction?',
          points: [
            '*Friction* is a contact force between two surfaces that rub or try to slide on each other.',
            'It always *opposes* the motion (or the start of motion).',
            'Rough surfaces give *more* friction; smooth or wet, oily surfaces give *less*.',
            'Friction produces *heat*: rub your hands together and they warm up.',
          ],
        },
        {
          title: 'Useful friction',
          points: ['It lets us *walk* without slipping, lets *brakes* stop a car, lets tyres grip the road, lets us hold a pen.'],
          examples: ['Tyres have *treads* and shoes have rough soles to increase friction.'],
        },
        {
          title: 'Unwanted friction',
          points: ['It *wears out* parts (shoes, tyres, engine parts) and wastes energy as heat.', 'To reduce it: use *oil or grease* (lubricants), *ball bearings*, *wheels*, smooth surfaces.'],
          tip: 'On a wet or icy road there is less friction between tyres and road, so a car needs a longer distance to stop.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Useful or unwanted friction?', groups: ['Useful', 'Unwanted'], items: [['Brakes stopping a bicycle', 0], ['Engine parts wearing out', 1], ['Shoes gripping the floor', 0], ['A door hinge squeaking', 1], ['Holding a pencil', 0], ['Tyres wearing out', 1]] },
        { type: 'mcq', prompt: 'How can we reduce friction in a bicycle chain?', options: ['Cover it with sand', 'Put oil on it', 'Make it rough', 'Wet it with salty water'], answer: 1 },
        { type: 'mcq', prompt: 'Why do tyres have treads?', options: ['To reduce friction', 'To increase grip (friction) on the road', 'To make the car lighter', 'For decoration only'], answer: 1 },
        { type: 'tf', prompt: 'Friction always opposes the motion.', answer: true },
        { type: 'tf', prompt: 'A smooth, icy road gives more friction than a dry, rough road.', answer: false },
        { type: 'fill', prompt: 'When we rub our hands together, friction produces ___.', answers: ['heat', 'warmth', 'thermal energy'] },
      ],
    },
    {
      id: 'balanced-forces',
      title: 'Balanced Forces and Equilibrium',
      rules: [
        {
          title: 'Two forces in balance',
          points: [
            'An object acted on by two forces is in *equilibrium* when the two forces have:',
            'the *same line of action*, *opposite senses* and the *same magnitude*.',
            'Balanced forces *cancel* each other: an object at rest *stays at rest*.',
          ],
          examples: ['A 5 N book on a table: its weight (5 N, down) is balanced by the support force of the table (5 N, up).', 'A lamp hanging from a cord: weight (down) = tension of the cord (up).'],
        },
        {
          title: 'Unbalanced forces',
          points: ['If the forces are *not* equal, the object starts moving (or changes its motion) in the sense of the *bigger* force.'],
          examples: ['Tug-of-war: team A pulls with 300 N, team B with 300 N → nothing moves. If team B pulls with 350 N, the rope moves towards team B.'],
          tip: 'Balanced forces act on the *same* object. Do not forget the force that is "hidden" (the support of the table, the tension of a cord).',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A book of weight 8 N rests on a table. What is the magnitude of the upward force of the table on the book?', answer: 8, unit: 'N' },
        { type: 'num', prompt: 'A 2 kg lamp hangs at rest from a cord (g = 10 N/kg). What is the tension in the cord?', answer: 20, unit: 'N', explain: 'Weight = 2 × 10 = 20 N; at rest the tension balances it.' },
        { type: 'mcq', prompt: 'In a tug-of-war, team A pulls with 400 N to the left and team B with 400 N to the right. What happens?', options: ['The rope moves left', 'The rope moves right', 'The rope does not move', 'The rope breaks'], answer: 2 },
        { type: 'mcq', prompt: 'Team A pulls with 300 N to the left, team B with 350 N to the right. The rope moves…', options: ['to the left', 'to the right', 'not at all', 'upwards'], answer: 1 },
        { type: 'tf', prompt: 'Two forces of the same magnitude and the same sense are balanced.', answer: false, explain: 'Balanced forces have opposite senses.' },
        { type: 'sort', prompt: 'Balanced or unbalanced forces?', groups: ['Balanced', 'Unbalanced'], items: [['A picture hanging still on a wall', 0], ['A car speeding up', 1], ['A book resting on a desk', 0], ['A ball falling from a balcony', 1], ['A football being kicked', 1]] },
      ],
    },
  ],
};
