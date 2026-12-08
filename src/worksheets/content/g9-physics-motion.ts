import type { Unit } from '../types';

export const g9PhysicsMotion: Unit = {
  id: 'g9-phys-motion',
  grade: 9,
  subject: 'physics',
  title: 'Describing Motion',
  summary: 'Frames of reference and relative speed, the average speed of a whole journey, uniform and non-uniform motion, distance–time graphs, and stopping distance.',
  lessons: [
    {
      id: 'reference-frame',
      title: 'Frames of Reference and Relative Speed',
      rules: [
        {
          title: 'Frame of reference',
          points: [
            'A *frame of reference* is a reference object (the ground, a train, a car…) together with a *clock* to measure time.',
            'Position, trajectory and speed all *depend on the frame* chosen. The usual frame is the *ground* (the Earth).',
          ],
          examples: ['A passenger walks towards the front of a train at 1 m/s. Relative to the train her speed is *1 m/s*; if the train moves at 20 m/s, her speed relative to the ground is 20 + 1 = *21 m/s*.'],
        },
        {
          title: 'Relative speed on a straight road',
          points: [
            'Two vehicles moving in the *same direction*: the speed of one relative to the other is the *difference* of their speeds.',
            'Two vehicles moving in *opposite directions*: the relative speed is the *sum* of their speeds.',
          ],
          examples: ['Car at 90 km/h overtakes a lorry at 70 km/h: relative speed = 90 − 70 = *20 km/h*.', 'Two cars meet head-on at 60 km/h and 50 km/h: relative speed = 60 + 50 = *110 km/h*.'],
          tip: 'This is why a head-on collision is so dangerous: the speeds add up.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A frame of reference is made of…', options: ['a reference object and a clock', 'a ruler and a balance', 'a speedometer only', 'the trajectory of the object'], answer: 0 },
        { type: 'num', prompt: 'On the Beirut–Saida highway, a car at 100 km/h overtakes a bus at 80 km/h. What is the speed of the car relative to the bus?', answer: 20, unit: 'km/h' },
        { type: 'num', prompt: 'Two cars drive towards each other, one at 70 km/h and the other at 50 km/h. What is the speed of one car relative to the other?', answer: 120, unit: 'km/h', explain: 'In opposite directions the speeds add: 70 + 50 = 120 km/h.' },
        { type: 'num', prompt: 'Lina walks towards the front of a train at 2 km/h. The train moves at 60 km/h relative to the ground. What is Lina’s speed relative to the ground?', answer: 62, unit: 'km/h', explain: 'She moves in the same direction as the train, so her speed relative to the ground is 60 + 2 = 62 km/h.' },
        { type: 'tf', prompt: 'Two cars moving side by side at the same speed in the same direction are at rest relative to each other.', answer: true },
        { type: 'sort', prompt: 'To find the speed of one vehicle relative to the other, do you add or subtract the speeds?', groups: ['Add the speeds', 'Subtract the speeds'], items: [['Two cars meeting head-on', 0], ['A car overtaking a lorry', 1], ['Two trains passing in opposite directions', 0], ['A motorbike following a bus', 1]] },
      ],
    },
    {
      id: 'average-speed-journey',
      title: 'The Average Speed of a Whole Journey',
      rules: [
        {
          title: 'Total distance over total time',
          points: [
            'For a journey with several parts: *average speed = total distance ÷ total time*.',
            'The time of every part counts, *including stops*.',
          ],
          examples: ['Karim drives 60 km in 1 h, stops for 0.5 h, then drives 30 km in 0.5 h. Total: 90 km in 2 h → v = *45 km/h*.'],
          tip: 'Do *not* take the mean of the two speeds: that is usually wrong, because the parts do not last the same time.',
        },
        {
          title: 'Units',
          points: ['Use *m and s* (→ m/s) or *km and h* (→ km/h). Convert minutes into hours: *20 min = 1/3 h*, *45 min = 0.75 h*.', 'Remember: *1 m/s = 3.6 km/h*.'],
          examples: ['1.2 km in 4 min = 1200 m in 240 s → v = *5 m/s* = 18 km/h.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'A bus goes 40 km in 1 h, then 80 km in 1 h. What is its average speed for the whole trip?', answer: 60, unit: 'km/h' },
        { type: 'num', prompt: 'Rami drives 50 km in 1 h, stops for 30 min for lunch, then drives 25 km in 30 min. What is his average speed for the whole journey (stop included)?', answer: 37.5, unit: 'km/h', explain: 'Total distance = 75 km; total time = 1 + 0.5 + 0.5 = 2 h; v = 75 ÷ 2 = 37.5 km/h.' },
        { type: 'num', prompt: 'A runner covers 1.2 km in 4 min. What is her average speed in m/s?', answer: 5, unit: 'm/s', explain: '1.2 km = 1200 m and 4 min = 240 s; 1200 ÷ 240 = 5 m/s.' },
        { type: 'mcq', prompt: 'A car goes 60 km at 60 km/h, then 60 km at 30 km/h. Its average speed is…', options: ['45 km/h', '40 km/h', '90 km/h', '30 km/h'], answer: 1, explain: 'Times: 1 h + 2 h = 3 h; total distance 120 km; 120 ÷ 3 = 40 km/h, not the mean 45 km/h.' },
        { type: 'tf', prompt: 'When working out the average speed of a journey, the time spent at a stop must be counted.', answer: true },
        { type: 'fill', prompt: 'Average speed = total distance ÷ total ___.', answers: ['time'] },
      ],
    },
    {
      id: 'uniform-non-uniform',
      title: 'Uniform and Non-Uniform Motion',
      rules: [
        {
          title: 'Two kinds of motion',
          points: [
            '*Uniform* motion: the speed is *constant*; equal distances are covered in equal times.',
            '*Non-uniform* motion: the speed *changes*. It is *accelerated* if the speed increases, *decelerated* if it decreases.',
            'A motion can also be described by its trajectory: *uniform rectilinear motion* = constant speed on a straight line.',
          ],
        },
        {
          title: 'Instantaneous and average speed',
          points: [
            'The *instantaneous speed* is the speed at one moment: it is what a car’s *speedometer* shows.',
            'The *average speed* is for the whole time interval. In uniform motion the two are *equal*.',
          ],
          examples: ['Positions every 1 s: 0 m, 5 m, 10 m, 15 m → equal gaps of 5 m: uniform, v = *5 m/s*.', 'Positions every 1 s: 0 m, 2 m, 6 m, 12 m → gaps 2, 4, 6 m growing: *accelerated*.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A cyclist’s positions every second are 0 m, 4 m, 8 m, 12 m, 16 m. Her motion is…', options: ['uniform', 'accelerated', 'decelerated', 'at rest'], answer: 0 },
        { type: 'num', prompt: 'In the same motion (0 m, 4 m, 8 m, 12 m, 16 m, one position every second), what is the cyclist’s speed?', answer: 4, unit: 'm/s' },
        { type: 'mcq', prompt: 'A ball’s positions every 0.1 s are 0 cm, 9 cm, 16 cm, 21 cm, 24 cm. Its motion is…', options: ['uniform', 'accelerated', 'decelerated'], answer: 2, explain: 'The gaps are 9, 7, 5, 3 cm: they get smaller, so the ball slows down.' },
        { type: 'match', prompt: 'Match each instrument or situation with the speed it gives.', pairs: [['The speedometer of a car', 'Instantaneous speed'], ['Total distance ÷ total time', 'Average speed'], ['A car on cruise control', 'Constant speed']] },
        { type: 'tf', prompt: 'In uniform motion the instantaneous speed is equal to the average speed at every moment.', answer: true },
        { type: 'sort', prompt: 'Uniform or non-uniform motion?', groups: ['Uniform', 'Non-uniform'], items: [['A lift moving between floors at a steady 2 m/s', 0], ['A car starting at a green light', 1], ['A stone falling from a balcony', 1], ['An escalator carrying a person at constant speed', 0], ['A bus braking at a stop', 1]] },
      ],
    },
    {
      id: 'distance-time-graphs',
      title: 'Distance–Time Graphs',
      rules: [
        {
          title: 'Reading the shape',
          points: [
            'Time goes on the *horizontal* axis, distance on the *vertical* axis.',
            'A *straight rising line* → uniform motion. The *steeper* the line, the *faster* the object.',
            'A *horizontal line* → the distance does not change: the object is *at rest* (stopped).',
            'A *curved line* → the speed is changing (non-uniform motion).',
          ],
          figure: 'g9-phys-distance-time',
        },
        {
          title: 'Finding the speed from the graph',
          points: ['On a straight part: *speed = distance covered ÷ time taken* for that part (the *slope* of the line).'],
          examples: ['Part OA of the graph: 40 m in 4 s → v = *10 m/s*.', 'Part BC: from 40 m to 60 m (20 m) between 6 s and 10 s (4 s) → v = *5 m/s*.'],
          tip: 'Subtract the starting values: a part from 6 s to 10 s lasts 4 s, not 10 s.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Look at the graph. During part AB the object is…', figure: 'g9-phys-distance-time', options: ['moving at 10 m/s', 'at rest', 'speeding up', 'moving backwards'], answer: 1, explain: 'The line is horizontal: the distance stays at 40 m, so the object is stopped.' },
        { type: 'num', prompt: 'Using the graph, what is the speed during part OA?', figure: 'g9-phys-distance-time', answer: 10, unit: 'm/s' },
        { type: 'num', prompt: 'Using the graph, what is the speed during part BC?', figure: 'g9-phys-distance-time', answer: 5, unit: 'm/s', explain: 'BC: 60 − 40 = 20 m in 10 − 6 = 4 s → 20 ÷ 4 = 5 m/s.' },
        { type: 'num', prompt: 'Using the graph, what is the average speed for the whole 10 s?', figure: 'g9-phys-distance-time', answer: 6, unit: 'm/s', explain: 'Total distance 60 m in a total time of 10 s: 60 ÷ 10 = 6 m/s.' },
        { type: 'mcq', prompt: 'On a distance–time graph, which part shows the fastest motion?', options: ['The steepest straight part', 'A horizontal part', 'The longest part', 'The part nearest the time axis'], answer: 0 },
        { type: 'match', prompt: 'Match each shape of a distance–time graph with the motion.', pairs: [['Horizontal line', 'At rest'], ['Straight rising line', 'Uniform motion'], ['Curve getting steeper', 'Accelerated motion']] },
      ],
    },
    {
      id: 'stopping-distance',
      title: 'Stopping Distance and Road Safety',
      rules: [
        {
          title: 'Calculating the stopping distance',
          points: [
            '*Reaction distance = speed × reaction time* (the car keeps its speed while the driver reacts). Use the speed in *m/s*.',
            '*Stopping distance = reaction distance + braking distance*.',
            'The braking distance grows *very fast* with speed: when the speed *doubles*, the braking distance becomes about *four times* as long.',
          ],
          examples: ['90 km/h = 25 m/s; reaction time 1 s → reaction distance = *25 m*. With a braking distance of 50 m, stopping distance = *75 m*.'],
        },
        {
          title: 'What lengthens it',
          points: [
            'Longer *reaction time*: tiredness, alcohol, medicines, using a *phone*.',
            'Longer *braking distance*: high speed, *wet or icy road*, worn tyres or brakes, a heavily loaded car.',
          ],
          tip: 'Keep a gap of at least *2 seconds* behind the car in front, and more in rain. Always wear a *seat belt*.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A car moves at 72 km/h. The driver’s reaction time is 1 s. What is the reaction distance?', answer: 20, unit: 'm', explain: '72 km/h ÷ 3.6 = 20 m/s; 20 × 1 = 20 m.' },
        { type: 'num', prompt: 'A driver using a phone has a reaction time of 2 s at 20 m/s. What is the reaction distance?', answer: 40, unit: 'm' },
        { type: 'num', prompt: 'The reaction distance is 25 m and the braking distance is 50 m. What is the stopping distance?', answer: 75, unit: 'm' },
        { type: 'num', prompt: 'At 50 km/h a car’s braking distance is 12 m. About how long is it at 100 km/h on the same road?', answer: 48, unit: 'm', explain: 'Doubling the speed makes the braking distance about four times longer: 4 × 12 = 48 m.' },
        { type: 'sort', prompt: 'Which part of the stopping distance does each factor mainly lengthen?', groups: ['Reaction distance', 'Braking distance'], items: [['A tired driver', 0], ['A wet road', 1], ['Texting while driving', 0], ['Worn tyres', 1], ['Drinking alcohol', 0], ['Old brakes', 1]] },
        { type: 'tf', prompt: 'If the speed doubles, the braking distance also simply doubles.', answer: false, explain: 'It becomes about four times longer, which is why speeding is so dangerous.' },
        { type: 'mcq', prompt: 'What is a safe habit for keeping distance on the road?', options: ['Stay at least 2 seconds behind the car in front', 'Drive as close as possible to save time', 'Brake only at the last moment', 'Keep the same gap in rain as on a dry day'], answer: 0 },
      ],
    },
  ],
};
