import type { Unit } from '../types';

export const g8PhysicsEnergy: Unit = {
  id: 'g8-phys-energy',
  grade: 8,
  subject: 'physics',
  title: 'Energy: Forms and Conversions',
  summary: 'The forms of energy, kinetic and potential energy, energy converters and energy chains, renewable and non-renewable sources, and saving energy in Lebanon.',
  lessons: [
    {
      id: 'forms-of-energy',
      title: 'Forms of Energy',
      rules: [
        {
          title: 'What is energy?',
          points: ['*Energy* is what a system needs to *move*, *heat up*, *light up*, make a sound… It makes changes possible.', 'Its SI unit is the *joule (J)*. Large amounts use the *kilojoule*: *1 kJ = 1000 J*.'],
        },
        {
          title: 'The main forms',
          points: ['*Kinetic energy*: energy of a *moving* object (a rolling ball, the wind).', '*Potential energy*: energy *stored* because of *height* (water behind a dam) or because of *deformation* (a stretched spring, a bent bow).', '*Thermal energy*: energy linked to the *temperature* of a body (hot soup).', '*Electrical energy*: carried by an *electric current*.', '*Chemical energy*: *stored in substances* and released by reactions (food, fuel, a battery).', '*Light (radiant) energy*: carried by *light* (sunlight, a lamp).'],
          tip: 'A battery does not store electricity: it stores *chemical* energy and gives *electrical* energy when the circuit is closed.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The SI unit of energy is the…', options: ['newton', 'watt', 'joule', 'pascal'], answer: 2 },
        { type: 'match', prompt: 'Match each example with the form of energy it mainly has.', pairs: [['A moving bus', 'Kinetic'], ['A man’oushe you are about to eat', 'Chemical'], ['Hot tea', 'Thermal'], ['Sunlight', 'Light'], ['Current in a wire', 'Electrical']] },
        { type: 'sort', prompt: 'Kinetic or potential energy?', groups: ['Kinetic', 'Potential'], items: [['A flying bird', 0], ['A stretched rubber band', 1], ['Water held behind a dam', 1], ['A rolling football', 0], ['A book on a high shelf', 1], ['Blowing wind', 0]] },
        { type: 'mcq', prompt: 'Which form of energy is stored in petrol and in food?', options: ['Kinetic', 'Chemical', 'Light', 'Thermal'], answer: 1 },
        { type: 'num', prompt: 'How many joules are in 4 kJ?', answer: 4000, unit: 'J' },
        { type: 'tf', prompt: 'A new battery that is not connected stores chemical energy.', answer: true },
      ],
    },
    {
      id: 'kinetic-potential',
      title: 'Kinetic and Potential Energy',
      rules: [
        {
          title: 'Kinetic energy',
          points: ['Kinetic energy *increases with the speed* and *with the mass* of the moving object.', 'An object *at rest* has *no* kinetic energy.'],
          examples: ['A lorry and a car at the same speed: the *lorry* (bigger mass) has more kinetic energy.', 'The same car at 90 km/h has more kinetic energy than at 50 km/h — that is why fast crashes are so dangerous.'],
        },
        {
          title: 'Gravitational potential energy',
          points: ['An object *raised above the ground* stores potential energy.', 'It *increases with the height* and *with the mass* of the object.'],
        },
        {
          title: 'Exchanges between them',
          points: ['When an object *falls*, its potential energy *decreases* and its kinetic energy *increases*.', 'When a ball is thrown *upwards*, kinetic energy changes into potential energy: it slows down as it rises.', 'A *pendulum* swings: potential energy at the highest points, maximum kinetic energy at the lowest point.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A bicycle and a lorry move at the same speed. Which has more kinetic energy?', options: ['The bicycle', 'The lorry', 'They have the same'], answer: 1 },
        { type: 'mcq', prompt: 'A coconut falls from a tree. As it falls, its potential energy…', options: ['increases', 'decreases', 'stays the same'], answer: 1 },
        { type: 'tf', prompt: 'A parked car has kinetic energy.', answer: false, explain: 'Kinetic energy is the energy of motion; a parked car is at rest.' },
        { type: 'mcq', prompt: 'At which point of its swing does a pendulum move fastest?', options: ['At the highest point on the left', 'At the lowest point', 'At the highest point on the right'], answer: 1, explain: 'At the lowest point all its potential energy has become kinetic energy.' },
        { type: 'sort', prompt: 'A ball is thrown straight up. What happens to each quantity as it rises?', groups: ['Increases', 'Decreases'], items: [['Its height', 0], ['Its speed', 1], ['Its potential energy', 0], ['Its kinetic energy', 1]] },
        { type: 'fill', prompt: 'The kinetic energy of an object increases with its mass and its ___.', answers: ['speed', 'velocity'] },
      ],
    },
    {
      id: 'conversions-chains',
      title: 'Energy Conversions and Energy Chains',
      rules: [
        {
          title: 'Converters',
          points: ['A *converter* changes energy from one form into another.', 'Lamp: electrical → *light* (+ thermal). Electric motor: electrical → *kinetic*. Battery: chemical → *electrical*. Solar panel: light → *electrical*. Generator (dynamo): kinetic → *electrical*. Gas cooker: chemical → *thermal*.'],
        },
        {
          title: 'Energy chains',
          points: ['An *energy chain* shows the successive conversions, from the *source* to the final use.'],
          examples: ['Hydroelectric plant: potential energy of the water → kinetic energy of the turbine → electrical energy → light in a lamp.', 'Torch: chemical (battery) → electrical → light.'],
        },
        {
          title: 'Conservation of energy',
          points: ['Energy is *never created or destroyed*: it is only *converted* or *transferred*.', 'Some energy is always “*wasted*”, often as *heat*: an old filament lamp gives much more heat than light.'],
          tip: 'Wasted energy does not disappear: it spreads into the surroundings as heat and can rarely be used again.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each converter with its main conversion.', pairs: [['Solar panel', 'Light → electrical'], ['Electric motor', 'Electrical → kinetic'], ['Battery', 'Chemical → electrical'], ['Dynamo', 'Kinetic → electrical']] },
        { type: 'order', prompt: 'Put the energy chain of a hydroelectric plant lighting a lamp in order.', items: ['Potential energy of water in the dam', 'Kinetic energy of the turbine', 'Electrical energy in the wires', 'Light energy from the lamp'] },
        { type: 'mcq', prompt: 'A filament lamp gets hot. The thermal energy it gives off is…', options: ['the useful energy', 'wasted energy', 'chemical energy', 'created from nothing'], answer: 1 },
        { type: 'tf', prompt: 'A good machine can create more energy than it receives.', answer: false, explain: 'Energy cannot be created; a machine can only convert the energy it receives, and some of it is wasted.' },
        { type: 'mcq', prompt: 'When Rami eats and then runs, the energy chain is…', options: ['chemical → kinetic', 'light → chemical', 'kinetic → electrical', 'electrical → chemical'], answer: 0 },
        { type: 'mcq', prompt: 'In a gas cooker, energy is converted from…', options: ['electrical to light', 'chemical to thermal', 'kinetic to chemical', 'thermal to chemical'], answer: 1 },
      ],
    },
    {
      id: 'energy-sources',
      title: 'Renewable and Non-Renewable Sources',
      rules: [
        {
          title: 'Non-renewable sources',
          points: ['They exist in *limited* amounts and took millions of years to form: they will *run out*.', '*Fossil fuels*: *oil* (diesel, petrol), *natural gas*, *coal*. *Uranium* (nuclear energy).', 'Burning fossil fuels *pollutes the air* and releases *carbon dioxide*, which adds to *global warming*.'],
        },
        {
          title: 'Renewable sources',
          points: ['They are *naturally renewed* and will not run out on a human time scale.', '*Solar* (Sun), *wind*, *hydroelectric* (moving water), *biomass* (wood, plant waste), *geothermal* (heat from inside the Earth).', 'They pollute much less, but some depend on the weather (no solar power at night, no wind power on a calm day).'],
          examples: ['Lebanon: hydroelectric plants on the *Litani* river, solar panels on many roofs, the wind farm project in *Akkar*.'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Renewable or non-renewable?', groups: ['Renewable', 'Non-renewable'], items: [['Sunlight', 0], ['Diesel', 1], ['Wind', 0], ['Natural gas', 1], ['Running river water', 0], ['Coal', 1], ['Uranium', 1]] },
        { type: 'mcq', prompt: 'Why are fossil fuels called non-renewable?', options: ['They are expensive', 'They took millions of years to form and will run out', 'They are found only in Lebanon', 'They give no energy'], answer: 1 },
        { type: 'tf', prompt: 'Burning fossil fuels releases carbon dioxide, which adds to global warming.', answer: true },
        { type: 'mcq', prompt: 'Which renewable source cannot produce energy at night?', options: ['Wind', 'Solar panels', 'Hydroelectric', 'Geothermal'], answer: 1 },
        { type: 'match', prompt: 'Match each source with the power plant that uses it.', pairs: [['Moving water', 'Hydroelectric plant'], ['Wind', 'Wind turbine'], ['Sunlight', 'Solar panel'], ['Heat from inside the Earth', 'Geothermal plant']] },
        { type: 'fill', prompt: 'Oil, natural gas and coal are called ___ fuels.', answers: ['fossil'] },
      ],
    },
    {
      id: 'saving-energy',
      title: 'Saving Energy in Lebanon',
      rules: [
        {
          title: 'Why save energy?',
          points: ['Lebanon *imports* almost all its fuel; electricity is expensive and the public supply is often cut, so many homes rely on *diesel generators*.', 'Using less energy *saves money*, makes resources *last longer* and *reduces pollution*.'],
        },
        {
          title: 'Good habits',
          points: ['*Switch off* lights and devices you are not using; do not leave them on *standby*.', 'Use *LED lamps*: an LED of about *10 W* gives as much light as an old *60 W* filament lamp.', 'Use a *solar water heater* instead of an electric one.', '*Insulate* walls and roofs, close windows when heating or cooling, set the air conditioner to about *24 °C* in summer.', 'Walk, cycle, share a car or take a bus for short trips.'],
          examples: ['Replacing five 60 W lamps by five 10 W LEDs saves 5 × 50 = *250 W* while they are on.'],
          tip: 'A solar panel makes electricity; a solar *water heater* only heats water. Both use the Sun’s energy.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'An old lamp uses 60 W and an LED gives the same light with 10 W. How many watts are saved for each lamp replaced?', answer: 50, unit: 'W' },
        { type: 'num', prompt: 'Lina replaces four 60 W lamps by four 10 W LED lamps. How many watts does she save while they are on?', answer: 200, unit: 'W', explain: 'Each lamp saves 60 − 10 = 50 W, so 4 × 50 = 200 W.' },
        { type: 'sort', prompt: 'Does it save energy or waste energy?', groups: ['Saves energy', 'Wastes energy'], items: [['Leaving the TV on standby all night', 1], ['Using a solar water heater', 0], ['Insulating the roof', 0], ['Opening the window with the air conditioner on', 1], ['Walking to a nearby shop', 0], ['Lights on in an empty room', 1]] },
        { type: 'mcq', prompt: 'Which choice best reduces a Lebanese family’s generator bill for hot water?', options: ['A bigger electric water heater', 'A solar water heater on the roof', 'Taking longer showers', 'Leaving the heater on all day'], answer: 1 },
        { type: 'tf', prompt: 'An LED lamp wastes less energy as heat than a filament lamp.', answer: true },
        { type: 'mcq', prompt: 'Saving energy helps the environment mainly because…', options: ['less fuel is burned, so there is less pollution', 'lamps last longer', 'the Sun shines more', 'generators get louder'], answer: 0 },
      ],
    },
  ],
};
