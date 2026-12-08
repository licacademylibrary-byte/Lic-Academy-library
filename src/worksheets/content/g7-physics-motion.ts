import type { Unit } from '../types';

export const g7PhysicsMotion: Unit = {
  id: 'g7-phys-motion',
  grade: 7,
  subject: 'physics',
  title: 'Motion and Speed',
  summary: 'Rest and motion relative to a reference, trajectories, average speed, converting km/h and m/s, types of motion and road safety.',
  lessons: [
    {
      id: 'rest-and-motion',
      title: 'Rest and Motion',
      rules: [
        {
          title: 'The reference object',
          points: [
            'To say whether an object moves, we compare its position with a *reference object* (the ground, a tree, a passenger…).',
            'An object is *in motion* relative to a reference if its position *changes* with time.',
            'It is *at rest* relative to the reference if its position *does not change*.',
          ],
        },
        {
          title: 'Motion is relative',
          points: ['The same object can be at rest relative to one reference and moving relative to another.'],
          examples: [
            'Lina sits in a moving bus: she is *at rest* relative to the bus (her seat) but *moving* relative to the road.',
            'The driver is moving relative to the trees at the side of the road.',
          ],
          tip: 'Never say "it moves" or "it is at rest" without saying *relative to what*.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Rami sits in a moving car. Relative to the car seat, Rami is…', options: ['in motion', 'at rest', 'accelerating', 'falling'], answer: 1 },
        { type: 'mcq', prompt: 'Rami sits in a moving car. Relative to a tree at the roadside, Rami is…', options: ['in motion', 'at rest', 'neither', 'invisible'], answer: 0 },
        { type: 'tf', prompt: 'An object can be at rest relative to one reference and in motion relative to another.', answer: true },
        { type: 'fill', prompt: 'To describe a motion we must choose a ___ object.', answers: ['reference', 'reference point'] },
        { type: 'sort', prompt: 'A passenger sits in a train moving from Beirut to Byblos. Relative to which references is the passenger at rest or moving?', groups: ['At rest relative to it', 'Moving relative to it'], items: [['The train carriage', 0], ['The railway station', 1], ['The passenger in the next seat', 0], ['A tree outside', 1], ['The rails', 1]] },
      ],
    },
    {
      id: 'trajectories',
      title: 'Trajectories',
      rules: [
        {
          title: 'What is a trajectory?',
          points: ['The *trajectory* is the line formed by all the successive positions of a moving point.', 'Like motion, the trajectory depends on the *reference*.'],
        },
        {
          title: 'Types of trajectory',
          points: [
            '*Straight (rectilinear)*: a straight line. Example: a lift going up, a stone dropped from a balcony.',
            '*Circular*: a circle. Example: the tip of a clock hand, a point on a turning wheel (relative to its axle), a Ferris wheel seat.',
            '*Curved (curvilinear)*: any other curved line. Example: a basketball thrown towards the basket, a car on a mountain road.',
          ],
          tip: 'Circular motion is a special kind of curved motion: the point always stays at the same distance from a centre.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Classify each trajectory.', groups: ['Straight', 'Circular', 'Curved'], items: [['A lift going up', 0], ['The tip of a clock hand', 1], ['A thrown basketball', 2], ['A stone dropped straight down', 0], ['A seat on a Ferris wheel', 1], ['A car on a winding mountain road', 2]] },
        { type: 'mcq', prompt: 'The trajectory of the tip of a fan blade is…', options: ['straight', 'circular', 'it has no trajectory', 'a zigzag'], answer: 1 },
        { type: 'mcq', prompt: 'Karim kicks a football high into the air. Its trajectory is…', options: ['straight', 'circular', 'curved', 'at rest'], answer: 2 },
        { type: 'tf', prompt: 'The trajectory is the line joining all the successive positions of a moving point.', answer: true },
        { type: 'match', prompt: 'Match each example with its trajectory.', pairs: [['Train on a straight track', 'Straight'], ['Valve of a turning bicycle wheel (relative to the axle)', 'Circular'], ['Water from a garden hose', 'Curved']] },
      ],
    },
    {
      id: 'average-speed',
      title: 'Average Speed',
      rules: [
        {
          title: 'The formula',
          points: [
            '*Average speed v = d ÷ t*  — d: distance travelled, t: time taken.',
            'With d in *m* and t in *s*, v is in *m/s* (SI unit). With d in *km* and t in *h*, v is in *km/h*.',
          ],
          examples: ['120 km in 2 h → v = 120 ÷ 2 = 60 km/h.', '100 m in 20 s → v = 100 ÷ 20 = 5 m/s.'],
        },
        {
          title: 'Finding distance or time',
          points: ['*d = v × t* and *t = d ÷ v*.'],
          examples: ['A car drives at 80 km/h for 3 h → d = 80 × 3 = 240 km.', '150 km at 50 km/h → t = 150 ÷ 50 = 3 h.'],
          tip: 'Minutes must be changed into hours before using km/h: 30 min = 0.5 h, 15 min = 0.25 h.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A car travels 120 km in 2 h. What is its average speed?', answer: 60, unit: 'km/h' },
        { type: 'num', prompt: 'Lina runs 100 m in 20 s. What is her average speed?', answer: 5, unit: 'm/s' },
        { type: 'num', prompt: 'A bus moves at an average speed of 80 km/h for 3 h. What distance does it travel?', answer: 240, unit: 'km' },
        { type: 'num', prompt: 'How long does it take to drive 150 km at an average speed of 50 km/h?', answer: 3, unit: 'h' },
        { type: 'num', prompt: 'Karim drives 36 km from Beirut to Byblos in 30 min. What is his average speed in km/h?', answer: 72, unit: 'km/h', explain: '30 min = 0.5 h, so v = 36 ÷ 0.5 = 72 km/h.' },
        { type: 'mcq', prompt: 'Which is the SI unit of speed?', options: ['km/h', 'm/s', 'm', 's'], answer: 1 },
        { type: 'tf', prompt: 'If the distance stays the same and the time is shorter, the average speed is bigger.', answer: true },
      ],
    },
    {
      id: 'speed-units',
      title: 'Converting km/h and m/s',
      rules: [
        {
          title: 'Why 3.6?',
          points: ['1 km/h means 1000 m in 3600 s. So 1 m/s = 3600 m in 1 h = 3.6 km in 1 h: *1 m/s = 3.6 km/h*.'],
        },
        {
          title: 'The two conversions',
          points: ['km/h → m/s: *divide by 3.6*.', 'm/s → km/h: *multiply by 3.6*.'],
          examples: ['72 km/h ÷ 3.6 = 20 m/s', '36 km/h ÷ 3.6 = 10 m/s', '15 m/s × 3.6 = 54 km/h', '25 m/s × 3.6 = 90 km/h'],
          tip: 'Check your answer: the number in km/h is always *bigger* than the same speed in m/s.',
        },
        {
          title: 'Comparing speeds',
          points: ['To compare two speeds, first write them in the *same unit*.'],
          examples: ['A cheetah at 30 m/s (= 108 km/h) is faster than a car at 100 km/h.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'Convert 72 km/h into m/s.', answer: 20, unit: 'm/s' },
        { type: 'num', prompt: 'Convert 15 m/s into km/h.', answer: 54, unit: 'km/h' },
        { type: 'num', prompt: 'Convert 90 km/h into m/s.', answer: 25, unit: 'm/s' },
        { type: 'num', prompt: 'A cyclist rides at 5 m/s. What is this speed in km/h?', answer: 18, unit: 'km/h' },
        { type: 'mcq', prompt: 'To change a speed from km/h to m/s, you…', options: ['multiply by 3.6', 'divide by 3.6', 'multiply by 1000', 'divide by 60'], answer: 1 },
        { type: 'mcq', prompt: 'Which is faster: a car at 100 km/h or a cheetah at 30 m/s?', options: ['The car', 'The cheetah', 'They have the same speed', 'We cannot compare them'], answer: 1, explain: '30 m/s × 3.6 = 108 km/h, which is more than 100 km/h.' },
        { type: 'match', prompt: 'Match equal speeds.', pairs: [['36 km/h', '10 m/s'], ['54 km/h', '15 m/s'], ['108 km/h', '30 m/s'], ['18 km/h', '5 m/s']] },
      ],
    },
    {
      id: 'types-of-motion',
      title: 'Types of Motion and Road Safety',
      rules: [
        {
          title: 'Uniform, accelerated, decelerated',
          points: [
            '*Uniform* motion: the speed stays *constant* (a car on cruise control at 80 km/h).',
            '*Accelerated* motion: the speed *increases* (a car leaving a traffic light, a falling stone).',
            '*Decelerated* (retarded) motion: the speed *decreases* (a car braking before a roundabout).',
          ],
          examples: ['On a chronophotograph (photos taken at equal time intervals): equal gaps → uniform; growing gaps → accelerated; shrinking gaps → decelerated.'],
        },
        {
          title: 'Stopping a car',
          points: [
            '*Reaction distance*: the distance travelled while the driver *sees* the danger and *reacts* (about 1 s), at constant speed.',
            '*Braking distance*: the distance travelled *after* the brakes are pressed until the car stops.',
            '*Stopping distance = reaction distance + braking distance*.',
          ],
          examples: ['At 72 km/h = 20 m/s with a reaction time of 1 s: reaction distance = 20 × 1 = 20 m.'],
        },
        {
          title: 'Road safety',
          points: [
            'The stopping distance becomes *much longer* when the *speed* increases.',
            'It is also longer on a *wet or icy* road, with *worn tyres* or *bad brakes*, and when the driver is *tired* or *using a phone* (longer reaction time).',
          ],
          tip: 'Keep a safe distance from the car in front and respect speed limits, especially in rain.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each situation with the type of motion.', pairs: [['A car on cruise control at 90 km/h on a straight road', 'Uniform'], ['A car leaving a red light', 'Accelerated'], ['A car braking before a roundabout', 'Decelerated']] },
        { type: 'mcq', prompt: 'On a chronophotograph the gaps between the positions get bigger and bigger. The motion is…', options: ['uniform', 'accelerated', 'decelerated', 'at rest'], answer: 1 },
        { type: 'num', prompt: 'A car moves at 20 m/s. The driver needs 1 s to react. What is the reaction distance?', answer: 20, unit: 'm' },
        { type: 'num', prompt: 'The reaction distance is 15 m and the braking distance is 25 m. What is the stopping distance?', answer: 40, unit: 'm' },
        { type: 'sort', prompt: 'Does it make the stopping distance longer or shorter?', groups: ['Longer', 'Shorter'], items: [['Higher speed', 0], ['Wet road', 0], ['Using a phone while driving', 0], ['Lower speed', 1], ['Good tyres on a dry road', 1], ['Worn tyres', 0]] },
        { type: 'tf', prompt: 'During the reaction time, the car keeps moving at the same speed.', answer: true, explain: 'The driver has not yet pressed the brakes.' },
      ],
    },
  ],
};
