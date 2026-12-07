import type { Unit } from '../types';

export const g7Physics: Unit = {
  id: 'g7-phys-electricity',
  grade: 7,
  subject: 'physics',
  title: 'Electric Circuits',
  summary: 'Building simple circuits, conductors and insulators, series and parallel connections, and electrical safety.',
  lessons: [
    {
      id: 'simple-circuit',
      title: 'The Simple Electric Circuit',
      rules: [
        {
          title: 'Parts of a circuit',
          points: [
            'A *generator* (battery or cell) supplies electrical energy.',
            '*Receivers* use it: a lamp, a motor, a buzzer.',
            '*Connecting wires* link the parts, and a *switch* opens or closes the circuit.',
          ],
        },
        {
          title: 'Closed and open circuits',
          points: ['Current flows only in a *closed* circuit: an unbroken loop from one terminal of the generator to the other.', 'If the loop is broken anywhere (switch open, wire cut, lamp unscrewed), the circuit is *open* and no current flows.'],
          tip: 'A switch that is *closed* lets current pass (the lamp is ON).',
        },
        {
          title: 'Direction of the current',
          points: ['By convention, current leaves the generator from its *positive terminal (+)*, goes through the circuit and returns to the *negative terminal (−)*.'],
        },
        {
          title: 'Standard symbols',
          points: ['Cell: a long line (+) and a short line (−).', 'Lamp: a circle with a cross.', 'Open switch: a broken line with a lifted arm. Closed switch: a straight line.', 'Motor: a circle with M.'],
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of this circuit.', figure: 'circuit-series', labels: ['Battery (generator)', 'Switch', 'Lamp', 'Connecting wire'], extra: ['Motor', 'Fuse'] },
        { type: 'mcq', prompt: 'In which case does the lamp light?', options: ['The switch is open', 'The switch is closed and the loop is complete', 'One wire is disconnected', 'The battery is removed'], answer: 1 },
        { type: 'mcq', prompt: 'Conventional current goes from…', options: ['− to + outside the generator', '+ to − outside the generator', 'the lamp to the switch only', 'nowhere'], answer: 1 },
        { type: 'sort', prompt: 'Generator or receiver?', groups: ['Generator', 'Receiver'], items: [['Battery', 0], ['Lamp', 1], ['Motor', 1], ['Dynamo', 0], ['Buzzer', 1]] },
        { type: 'tf', prompt: 'A closed switch lets the current pass.', answer: true },
        { type: 'fill', prompt: 'A circuit with a break in it is called an ___ circuit.', answers: ['open'] },
      ],
    },
    {
      id: 'conductors-insulators',
      title: 'Conductors and Insulators',
      rules: [
        {
          title: 'Definitions',
          points: ['A *conductor* lets electric current pass through it.', 'An *insulator* does not let current pass.'],
          examples: ['Conductors: copper, iron, aluminium, graphite (pencil lead), tap water, the human body.', 'Insulators: plastic, rubber, dry wood, glass, air, paper.'],
        },
        {
          title: 'How to test a material',
          points: ['Place the material in a gap in a simple circuit with a lamp.', 'Lamp lights → *conductor*. Lamp stays off → *insulator*.'],
        },
        {
          title: 'Uses',
          points: ['Wires are made of *copper* (good conductor) covered with *plastic* (insulator) for safety.', 'Electricians use tools with *rubber or plastic handles*.'],
          tip: 'Water from the tap conducts electricity: never touch switches or plugs with wet hands.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Conductor or insulator?', groups: ['Conductor', 'Insulator'], items: [['Copper', 0], ['Plastic', 1], ['Iron nail', 0], ['Rubber', 1], ['Graphite', 0], ['Glass', 1], ['Dry wood', 1]] },
        { type: 'mcq', prompt: 'Why are electric wires covered with plastic?', options: ['To make them heavier', 'Plastic is an insulator and protects us', 'Plastic conducts better than copper', 'For colour only'], answer: 1 },
        { type: 'mcq', prompt: 'A coin is placed in the gap of a circuit and the lamp lights. The coin is…', options: ['an insulator', 'a conductor', 'a generator', 'a switch'], answer: 1 },
        { type: 'tf', prompt: 'Tap water is a good insulator.', answer: false, explain: 'Tap water conducts electricity (because of dissolved salts).' },
        { type: 'fill', prompt: 'The metal most often used inside electric wires is ___.', answers: ['copper'] },
      ],
    },
    {
      id: 'series-circuits',
      title: 'Series Circuits',
      rules: [
        {
          title: 'What is a series circuit?',
          points: ['All the components are connected *one after the other* in a *single loop*.', 'The same current passes through every component.'],
        },
        {
          title: 'Properties',
          points: [
            'Adding more lamps in series makes each lamp *dimmer*.',
            'If one lamp *burns out* or is removed, the circuit opens and *all the lamps go off*.',
            'The order of the components in the loop does not matter.',
          ],
          examples: ['Old-style decorative light strings: one broken bulb switches off the whole string.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Two lamps are in series. One lamp is unscrewed. What happens to the other lamp?', options: ['It gets brighter', 'It goes off', 'Nothing changes', 'It blinks'], answer: 1, explain: 'The single loop is broken, so no current flows.' },
        { type: 'mcq', prompt: 'A third identical lamp is added in series. The lamps become…', options: ['brighter', 'dimmer', 'unchanged', 'off'], answer: 1 },
        { type: 'tf', prompt: 'In a series circuit there is only one path for the current.', answer: true },
        { type: 'tf', prompt: 'Changing the order of the lamps in a series circuit changes their brightness.', answer: false },
        { type: 'label', prompt: 'Name the numbered parts of this series circuit.', figure: 'circuit-series', labels: ['Battery (generator)', 'Switch', 'Lamp', 'Connecting wire'], extra: ['Ammeter'] },
      ],
    },
    {
      id: 'parallel-circuits',
      title: 'Parallel Circuits',
      rules: [
        {
          title: 'What is a parallel circuit?',
          points: ['The components are on *separate branches*, each connected directly to the generator.', 'The current *divides* between the branches.'],
        },
        {
          title: 'Properties',
          points: [
            'Each lamp shines as brightly as if it were *alone* with the generator.',
            'If one lamp burns out, the *others stay on*.',
            'Each branch can have *its own switch*.',
          ],
          examples: ['House wiring is in parallel: you can switch off the kitchen light while the TV stays on.'],
          tip: 'More branches in parallel → the generator delivers more current and the battery runs out faster.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Two lamps are in parallel. One burns out. The other lamp…', options: ['goes off', 'stays on', 'becomes dimmer', 'explodes'], answer: 1 },
        { type: 'mcq', prompt: 'Why are the lamps in a house connected in parallel?', options: ['So that each can be switched on and off on its own', 'To make them dimmer', 'Because it uses fewer wires', 'So that they all go off together'], answer: 0 },
        { type: 'sort', prompt: 'Series or parallel?', groups: ['Series', 'Parallel'], items: [['One single loop', 0], ['Several branches', 1], ['One lamp off → all off', 0], ['Each lamp has its own switch', 1], ['Lamps get dimmer when added', 0]] },
        { type: 'label', prompt: 'Name the numbered parts of this parallel circuit.', figure: 'circuit-parallel', labels: ['Battery (generator)', 'Main switch', 'Lamp L1 (branch 1)', 'Lamp L2 (branch 2)'], extra: ['Motor'] },
        { type: 'tf', prompt: 'In a parallel circuit the current divides between the branches.', answer: true },
      ],
    },
    {
      id: 'short-circuit-safety',
      title: 'Short Circuits and Safety',
      rules: [
        {
          title: 'What is a short circuit?',
          points: ['A short circuit happens when the current finds a path *without resistance*, for example when a wire connects the two terminals of a battery directly, or connects the two ends of a lamp.', 'The bypassed lamp goes *off*, a very large current flows, and the wires and battery *heat up*: risk of *fire*.'],
        },
        {
          title: 'Protection',
          points: ['A *fuse* melts and opens the circuit when the current is too large.', 'A *circuit breaker* switches off automatically.', 'Plastic covers protect us from electric shock.'],
        },
        {
          title: 'Safety rules',
          points: ['Never touch plugs or switches with *wet hands*.', 'Never put objects into *sockets*.', 'Do not *overload* a socket with many devices.', 'Never touch fallen electric cables; stay away from *high-voltage* lines.'],
          tip: 'Experiments at school use a battery of low voltage (4.5 V). Mains electricity (220 V) is dangerous.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A wire is connected directly between the two terminals of a battery. This is…', options: ['a series circuit', 'a short circuit', 'a parallel circuit', 'an open circuit'], answer: 1 },
        { type: 'mcq', prompt: 'What does a fuse do when the current is too large?', options: ['It lights up', 'It melts and opens the circuit', 'It makes more current', 'It cools the wires'], answer: 1 },
        { type: 'sort', prompt: 'Safe or dangerous?', groups: ['Safe', 'Dangerous'], items: [['Using a hair-dryer in the bath', 1], ['Unplugging by holding the plug', 0], ['Putting a key into a socket', 1], ['Drying hands before using a switch', 0], ['Plugging many devices into one socket', 1]] },
        { type: 'tf', prompt: 'In a short circuit, the wires can become very hot.', answer: true },
        { type: 'mcq', prompt: 'Two lamps are in series. A wire is connected across the ends of lamp L1. What happens?', options: ['Both lamps go off', 'L1 goes off and L2 shines brighter', 'Both shine brighter', 'Nothing changes'], answer: 1, explain: 'L1 is short-circuited (bypassed); more current flows through L2.' },
      ],
    },
  ],
};
