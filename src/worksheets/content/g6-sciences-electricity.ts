import type { Unit } from '../types';

export const g6SciencesElectricity: Unit = {
  id: 'g6-sci-electricity',
  grade: 6,
  subject: 'sciences',
  title: 'Simple Electricity',
  summary: 'Making a lamp light, conductors and insulators, switches, lamps in a series circuit, and using electricity safely.',
  lessons: [
    {
      id: 'simple-circuit',
      title: 'Making a Simple Circuit',
      rules: [
        {
          title: 'What you need',
          points: [
            'A *battery* (or cell): it gives the electricity.',
            'A *lamp* (bulb): it lights up when electricity passes through it.',
            '*Connecting wires*: they carry the electricity.',
          ],
        },
        {
          title: 'A complete loop',
          points: [
            'Electricity flows only around a *complete loop* with *no gaps*: this is a *closed circuit*.',
            'The wires must go from one end (terminal) of the battery, through the lamp, and back to the *other* end of the battery.',
            'If there is a gap anywhere, the circuit is *open* and the lamp does not light.',
          ],
          examples: ['Both wires connected to the same end of the battery → no complete loop → the lamp stays off.'],
          tip: 'A *flat* (used-up) battery cannot make the lamp light, even in a closed circuit.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which part of a circuit gives the electricity?', options: ['The lamp', 'The battery', 'The wire', 'The switch'], answer: 1 },
        { type: 'tf', prompt: 'A lamp lights only if the circuit is a complete loop with no gaps.', answer: true },
        { type: 'mcq', prompt: 'Karim connects both wires of a lamp to the same end of a battery. What happens?', options: ['The lamp lights brightly', 'The lamp lights dimly', 'The lamp does not light', 'The battery explodes'], answer: 2, explain: 'The wires must reach both ends of the battery to make a complete loop.' },
        { type: 'fill', prompt: 'A circuit with a gap in it is an ___ circuit.', answers: ['open'] },
        { type: 'match', prompt: 'Match each part with its job.', pairs: [['Battery', 'Gives the electricity'], ['Lamp', 'Lights up'], ['Wire', 'Carries the electricity']] },
        { type: 'sort', prompt: 'Will the lamp light?', groups: ['Lights', 'Does not light'], items: [['Closed loop with a new battery', 0], ['A wire is cut in two', 1], ['Closed loop with a flat battery', 1], ['Wires to both ends of a good battery', 0], ['The lamp is unscrewed from its holder', 1]] },
      ],
    },
    {
      id: 'conductors-insulators',
      title: 'Conductors and Insulators',
      rules: [
        {
          title: 'Two kinds of materials',
          points: [
            'A *conductor* lets electricity pass through it. *Metals* are good conductors (copper, iron, aluminium), and so is the graphite of a pencil.',
            'An *insulator* does *not* let electricity pass. Plastic, rubber, wood, glass, dry paper and dry cloth are insulators.',
          ],
        },
        {
          title: 'Testing a material',
          points: ['Put the object in a gap in a working circuit. If the lamp *lights*, the object is a *conductor*. If it stays off, it is an *insulator*.'],
          examples: ['A steel spoon → lamp lights → conductor.', 'A plastic ruler → lamp off → insulator.'],
        },
        {
          title: 'Uses',
          points: ['Electric wires are made of *copper* (a conductor) covered with *plastic* (an insulator) to protect us.'],
          tip: 'Water from the tap is *not* a safe insulator: it can carry electricity. Never touch switches with wet hands.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Conductor or insulator?', groups: ['Conductor', 'Insulator'], items: [['Iron nail', 0], ['Plastic ruler', 1], ['Copper wire', 0], ['Rubber eraser', 1], ['Aluminium foil', 0], ['Wooden stick', 1], ['Glass marble', 1]] },
        { type: 'mcq', prompt: 'A coin is placed in the gap of a circuit and the lamp lights. The coin is…', options: ['an insulator', 'a conductor', 'a battery', 'a switch'], answer: 1 },
        { type: 'tf', prompt: 'All metals are good conductors of electricity.', answer: true },
        { type: 'mcq', prompt: 'Why are electric wires covered with plastic?', options: ['To make them heavier', 'Because plastic is an insulator and protects us', 'Because plastic conducts electricity better', 'To make the lamp brighter'], answer: 1 },
        { type: 'fill', prompt: 'A material that does not let electricity pass is an ___.', answers: ['insulator'] },
        { type: 'tf', prompt: 'Tap water is a good insulator, so it is safe to touch a switch with wet hands.', answer: false, explain: 'Tap water can carry electricity. Wet hands near electricity are dangerous.' },
      ],
    },
    {
      id: 'switches',
      title: 'Switches',
      rules: [
        {
          title: 'What a switch does',
          points: [
            'A *switch* opens or closes a gap in the circuit.',
            'Switch *closed* (ON): the loop is complete → the lamp lights.',
            'Switch *open* (OFF): there is a gap → the lamp goes out.',
          ],
        },
        {
          title: 'Making a simple switch',
          points: ['A paper clip between two drawing pins on a piece of wood makes a switch: touch both pins with the clip to close it, move it away to open it.'],
          examples: ['Light switches at home, the button of a torch and the power button of a TV are all switches.'],
          tip: 'The paper clip must be *metal* (a conductor). A plastic clip would not work.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of this circuit.', figure: 'circuit-series', labels: ['Battery (cell)', 'Switch', 'Lamp', 'Connecting wire'], extra: ['Paper clip'] },
        { type: 'mcq', prompt: 'When the switch is open, the lamp…', options: ['lights brightly', 'does not light', 'lights dimly', 'flashes'], answer: 1 },
        { type: 'tf', prompt: 'Closing a switch completes the loop.', answer: true },
        { type: 'mcq', prompt: 'Lina makes a switch with two drawing pins. Which object will work as the moving part?', options: ['A plastic straw', 'A metal paper clip', 'A wooden stick', 'A rubber band'], answer: 1, explain: 'The moving part must be a conductor, so it must be metal.' },
        { type: 'fill', prompt: 'A switch that is ON is ___.', answers: ['closed'] },
        { type: 'sort', prompt: 'Is each one a switch or not?', groups: ['Switch', 'Not a switch'], items: [['Light switch on the wall', 0], ['Torch button', 0], ['Lamp', 1], ['Battery', 1], ['TV power button', 0]] },
      ],
    },
    {
      id: 'lamps-in-series',
      title: 'Lamps in a Series Circuit',
      rules: [
        {
          title: 'One single loop',
          points: ['In a *series circuit*, all the parts are joined one after the other in *one single loop*. The electricity has only *one path*.'],
        },
        {
          title: 'Adding lamps or batteries',
          points: [
            'Add *more lamps* (same battery) → each lamp becomes *dimmer*.',
            'Add *more batteries* (same lamps) → the lamps become *brighter*.',
            'If one lamp is removed or *blows*, there is a gap → *all* the lamps go out.',
          ],
          examples: ['1 battery, 1 lamp: bright. 1 battery, 2 lamps: both dimmer. 2 batteries, 2 lamps: brighter again.'],
          tip: 'Too many batteries for one small lamp can make it *blow* (burn out).',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'In a series circuit, a second lamp is added (same battery). The lamps become…', options: ['brighter', 'dimmer', 'exactly the same', 'red'], answer: 1 },
        { type: 'tf', prompt: 'In a series circuit, if one lamp blows, the other lamps keep shining.', answer: false, explain: 'The blown lamp makes a gap in the single loop, so all the lamps go out.' },
        { type: 'mcq', prompt: 'How can you make the lamps in a series circuit brighter?', options: ['Add another lamp', 'Add another battery', 'Use longer plastic wires', 'Open the switch'], answer: 1 },
        { type: 'fill', prompt: 'In a ___ circuit, all the parts are in one single loop.', answers: ['series'] },
        { type: 'order', prompt: 'Order these circuits from the brightest lamps to the dimmest lamps (all batteries are the same).', items: ['2 batteries, 1 lamp', '1 battery, 1 lamp', '1 battery, 3 lamps'] },
        { type: 'num', prompt: 'A series circuit has 3 lamps. One lamp blows. How many lamps are still lit?', answer: 0 },
      ],
    },
    {
      id: 'electrical-safety',
      title: 'Using Electricity Safely',
      rules: [
        {
          title: 'Batteries and mains',
          points: [
            'A small battery (1.5 V) is *safe* to use in experiments.',
            '*Mains electricity* (sockets at home, about *220 V* in Lebanon) and generator cables are *very dangerous*: they can give a deadly *electric shock* or start a *fire*.',
            'Never do experiments with sockets.',
          ],
        },
        {
          title: 'Safety rules',
          points: [
            'Never touch plugs, switches or appliances with *wet hands*, and keep water away from electricity.',
            'Never put fingers or metal objects into a *socket*.',
            'Do not plug too many appliances into one multi-plug (*overloading*).',
            'Stay away from fallen cables and power lines; never fly a kite near them.',
            'Tell an adult about damaged wires or plugs.',
          ],
          tip: 'If someone gets an electric shock, do *not* touch them: switch off the electricity first and call for help.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Safe or dangerous?', groups: ['Safe', 'Dangerous'], items: [['Building a circuit with a 1.5 V battery', 0], ['Using a hair dryer in the bath', 1], ['Putting a key into a socket', 1], ['Drying your hands before using a switch', 0], ['Flying a kite near power lines', 1], ['Telling an adult about a damaged plug', 0]] },
        { type: 'mcq', prompt: 'Which can give a deadly electric shock?', options: ['A 1.5 V battery', 'A home socket (mains)', 'A torch battery', 'A battery in a toy'], answer: 1 },
        { type: 'tf', prompt: 'You should pull a person who is getting an electric shock with your hands.', answer: false, explain: 'You would get a shock too. Switch off the electricity first and call for help.' },
        { type: 'num', prompt: 'About what voltage is the mains electricity in Lebanese homes?', answer: 220, unit: 'V' },
        { type: 'mcq', prompt: 'Plugging too many appliances into one multi-plug is called…', options: ['insulating', 'overloading', 'recharging', 'conducting'], answer: 1 },
        { type: 'fill', prompt: 'Never touch a switch with ___ hands.', answers: ['wet'] },
      ],
    },
  ],
};
