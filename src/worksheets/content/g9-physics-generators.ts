import type { Unit } from '../types';

export const g9PhysicsGenerators: Unit = {
  id: 'g9-phys-generators',
  grade: 9,
  subject: 'physics',
  title: 'Magnetism and Electricity',
  summary: 'Electromagnets and their uses, the electric motor, electromagnetic induction with a magnet and a coil, generators and power stations, and alternating and direct current.',
  lessons: [
    {
      id: 'electromagnets',
      title: 'Electromagnets and Their Uses',
      rules: [
        {
          title: 'The field of a coil',
          points: [
            'A *coil* (solenoid) carrying a current behaves like a *bar magnet*: one end is a *north pole*, the other a *south pole*.',
            '*Reversing the current* swaps the poles.',
            'With a *soft iron core* inside, it becomes a strong *electromagnet* that loses its magnetism when the current stops.',
          ],
        },
        {
          title: 'Strength and uses',
          points: [
            'It is *stronger* with *more turns*, a *bigger current* and an *iron core*.',
            'Uses: *scrapyard cranes*, *electric bells*, door locks, *relays* (a small current switches on a large one, as in a car starter), loudspeakers and motors.',
          ],
          examples: ['An electric bell: the electromagnet pulls an iron arm that strikes the bell; this breaks the circuit, the arm springs back, and it starts again.'],
          tip: 'The core must be *soft iron*, not steel: steel would stay magnetised after the current is switched off.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A coil carrying a current behaves like…', options: ['a battery', 'a bar magnet', 'a fuse', 'a lamp'], answer: 1 },
        { type: 'tf', prompt: 'Reversing the current in a coil swaps its north and south poles.', answer: true },
        { type: 'sort', prompt: 'Does it make an electromagnet stronger or weaker?', groups: ['Stronger', 'Weaker'], items: [['More turns of wire', 0], ['A smaller current', 1], ['Adding a soft iron core', 0], ['A bigger current', 0], ['Removing the iron core', 1]] },
        { type: 'mcq', prompt: 'Why is the core of a scrapyard electromagnet made of soft iron rather than steel?', options: ['Soft iron is cheaper', 'Soft iron loses its magnetism when the current stops, so the scrap can be dropped', 'Steel is not magnetic', 'Soft iron conducts heat better'], answer: 1 },
        { type: 'match', prompt: 'Match each device with how it uses an electromagnet.', pairs: [['Electric bell', 'Pulls an iron arm that strikes a gong'], ['Scrapyard crane', 'Lifts and drops iron and steel scrap'], ['Relay', 'A small current switches a large current on']] },
        { type: 'fill', prompt: 'A coil of wire carrying a current is also called a ___.', answers: ['solenoid'] },
      ],
    },
    {
      id: 'electric-motor',
      title: 'The Electric Motor',
      rules: [
        {
          title: 'The motor effect',
          points: [
            'A wire carrying a current in a *magnetic field* feels a *force*: this is the *motor effect*.',
            'In a motor, a *coil* is placed between the poles of a magnet. The forces on its two sides push in *opposite directions*, so the coil *turns*.',
            'A *commutator* and *brushes* reverse the current every half-turn so the coil keeps turning the *same way*.',
          ],
        },
        {
          title: 'Controlling a motor',
          points: [
            'It turns *faster* with a *bigger current*, a *stronger magnet* or *more turns* on the coil.',
            'Reversing the current (or the magnet) makes it turn the *other way*.',
            'Energy conversion: *electrical → kinetic* (plus some heat).',
          ],
          examples: ['Motors are in fans, washing machines, water pumps, drills, electric cars and the cooling fan of a laptop.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A current-carrying wire placed in a magnetic field…', options: ['feels a force', 'becomes a battery', 'stops the current', 'cools down'], answer: 0 },
        { type: 'mcq', prompt: 'An electric motor mainly converts…', options: ['kinetic energy into electrical energy', 'electrical energy into kinetic energy', 'chemical energy into light', 'heat into electrical energy'], answer: 1 },
        { type: 'tf', prompt: 'Reversing the current through a motor makes it turn in the opposite direction.', answer: true },
        { type: 'sort', prompt: 'Will the motor turn faster or slower?', groups: ['Faster', 'Slower'], items: [['Using a stronger magnet', 0], ['Reducing the current', 1], ['Adding more turns to the coil', 0], ['Using a weaker magnet', 1], ['Increasing the current', 0]] },
        { type: 'fill', prompt: 'The part of a motor that reverses the current every half-turn is the ___.', answers: ['commutator', 'split ring', 'split-ring commutator'] },
        { type: 'sort', prompt: 'Does the device contain an electric motor?', groups: ['Contains a motor', 'No motor'], items: [['Ceiling fan', 0], ['Water pump', 0], ['LED lamp', 1], ['Washing machine', 0], ['Electric kettle', 1]] },
      ],
    },
    {
      id: 'induction',
      title: 'Electromagnetic Induction',
      rules: [
        {
          title: 'Making a current with a magnet',
          points: [
            'Moving a *magnet into or out of a coil* produces a current in the coil (if the circuit is closed). This is *electromagnetic induction* (discovered by *Faraday*, 1831).',
            'The current is shown by a sensitive ammeter (*galvanometer*).',
            'There is a current *only while* the magnet (or the coil) *moves*. A magnet *at rest* inside the coil gives *no current*.',
          ],
        },
        {
          title: 'Size and direction of the induced current',
          points: [
            'The current is *bigger* with a *faster* movement, a *stronger magnet* and *more turns*.',
            'Moving the magnet *out* instead of *in*, or using the *other pole*, *reverses* the current.',
          ],
          examples: ['Push the N pole in → the needle moves right. Pull it out → the needle moves *left*. Hold it still → the needle stays at *zero*.'],
          tip: 'Induction is the *reverse* of the motor effect: motion produces current instead of current producing motion.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A magnet is held still inside a coil connected to a galvanometer. The galvanometer shows…', options: ['a large current', 'a small current', 'no current', 'a current that keeps increasing'], answer: 2, explain: 'A current is induced only while the magnet or the coil is moving.' },
        { type: 'tf', prompt: 'Pulling the magnet out of the coil gives a current in the opposite direction to pushing it in.', answer: true },
        { type: 'sort', prompt: 'Does it give a bigger or a smaller induced current?', groups: ['Bigger current', 'Smaller current'], items: [['Moving the magnet faster', 0], ['Using a coil with fewer turns', 1], ['Using a stronger magnet', 0], ['Moving the magnet more slowly', 1]] },
        { type: 'fill', prompt: 'Producing a current by moving a magnet near a coil is called electromagnetic ___.', answers: ['induction'] },
        { type: 'mcq', prompt: 'Who discovered electromagnetic induction in 1831?', options: ['Oersted', 'Faraday', 'Newton', 'Ohm'], answer: 1 },
        { type: 'match', prompt: 'Match each action with what the galvanometer needle does.', pairs: [['Push the N pole into the coil', 'Moves one way'], ['Pull the N pole out of the coil', 'Moves the other way'], ['Hold the magnet still in the coil', 'Stays at zero']] },
      ],
    },
    {
      id: 'generators-power-stations',
      title: 'Generators and Power Stations',
      rules: [
        {
          title: 'The generator (alternator)',
          points: [
            'A *generator* uses induction: a *magnet turns* near *coils* (or coils turn in a magnetic field), producing a current.',
            'It converts *kinetic energy → electrical energy*. Turning it *faster* gives a *bigger* voltage.',
            'A *bicycle dynamo* is a small generator: the turning wheel spins a magnet next to a coil and lights the lamp.',
          ],
        },
        {
          title: 'In a power station',
          points: [
            'Something must turn the *turbine*, which is joined to the *generator*.',
            '*Thermal* power station (like *Zouk* or *Jiyeh*): burning fuel heats water → *steam* drives the turbine.',
            '*Hydroelectric* (like the *Litani* plants): falling water drives the turbine. *Wind turbines*: the wind turns the blades.',
            'The *diesel generators* in Lebanese neighbourhoods work the same way: a diesel engine turns the alternator.',
          ],
          examples: ['Thermal plant chain: chemical (fuel) → thermal (steam) → kinetic (turbine) → electrical.'],
          tip: 'A *solar panel* is different: it changes light directly into electricity, with no turbine or magnet.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A generator converts…', options: ['electrical energy into kinetic energy', 'kinetic energy into electrical energy', 'light into electrical energy', 'heat into light'], answer: 1 },
        { type: 'order', prompt: 'Put the steps of a thermal power station in order.', items: ['Fuel is burned', 'Water is heated into steam', 'Steam turns the turbine', 'The turbine turns the generator', 'Electricity goes to the network'] },
        { type: 'match', prompt: 'Match each power station with what turns its turbine.', pairs: [['Thermal plant', 'High-pressure steam'], ['Hydroelectric plant', 'Falling water'], ['Wind farm', 'Moving air'], ['Neighbourhood generator', 'A diesel engine']] },
        { type: 'tf', prompt: 'A bicycle dynamo works by electromagnetic induction.', answer: true },
        { type: 'mcq', prompt: 'Karim pedals faster. The lamp powered by his bicycle dynamo…', options: ['gets brighter', 'gets dimmer', 'goes out', 'does not change'], answer: 0, explain: 'The magnet turns faster, so the induced voltage and current are bigger.' },
        { type: 'mcq', prompt: 'Which of these produces electricity WITHOUT a turbine and generator?', options: ['A hydroelectric dam', 'A solar panel', 'A wind turbine', 'A thermal power station'], answer: 1 },
      ],
    },
    {
      id: 'ac-dc',
      title: 'Alternating and Direct Current',
      rules: [
        {
          title: 'Two kinds of current',
          points: [
            '*Direct current (DC)* flows in *one direction* only. It comes from *batteries*, cells and solar panels.',
            '*Alternating current (AC)* changes direction *again and again*. It comes from *generators* and the *mains*.',
            'On an oscilloscope, DC gives a *flat line*; AC gives a *wave* above and below zero.',
          ],
        },
        {
          title: 'Frequency',
          points: [
            'The *frequency f* is the number of complete cycles per second, in *hertz (Hz)*. The *period T* is the time of one cycle: *T = 1 ÷ f*.',
            'In Lebanon the mains is *220 V, 50 Hz*: 50 cycles each second, so T = 1 ÷ 50 = *0.02 s*.',
          ],
          examples: ['A period of 0.01 s → f = 1 ÷ 0.01 = *100 Hz*.'],
          tip: 'AC is used for the network because its voltage is easy to change with *transformers*. A phone *charger* changes the 220 V AC into a low-voltage DC (about 5 V).',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Does it supply AC or DC?', groups: ['AC', 'DC'], items: [['A wall socket at home', 0], ['A 1.5 V battery', 1], ['A car battery', 1], ['A power station generator', 0], ['A phone power bank', 1]] },
        { type: 'num', prompt: 'The Lebanese mains has a frequency of 50 Hz. What is its period?', answer: 0.02, unit: 's' },
        { type: 'num', prompt: 'An alternating current has a period of 0.04 s. What is its frequency?', answer: 25, unit: 'Hz' },
        { type: 'mcq', prompt: 'On an oscilloscope, a direct current from a battery appears as…', options: ['a horizontal straight line', 'a wave above and below zero', 'a circle', 'nothing at all'], answer: 0 },
        { type: 'tf', prompt: 'Alternating current changes its direction many times each second.', answer: true },
        { type: 'mcq', prompt: 'What does a phone charger do?', options: ['Changes DC into AC at 220 V', 'Changes 220 V AC into low-voltage DC', 'Stores electricity like a dam', 'Increases the mains frequency'], answer: 1 },
        { type: 'fill', prompt: 'The unit of frequency is the ___.', answers: ['hertz', 'Hz'] },
      ],
    },
  ],
};
