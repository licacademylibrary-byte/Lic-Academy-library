import type { Unit } from '../types';

export const g7ChemistryParticles: Unit = {
  id: 'g7-chem-particles',
  grade: 7,
  subject: 'chemistry',
  title: 'The Particle Model of Matter',
  summary: 'Matter is made of moving particles: explaining the states of matter, compression, diffusion, melting and boiling points, and heating curves.',
  lessons: [
    {
      id: 'made-of-particles',
      title: 'Matter Is Made of Particles',
      rules: [
        {
          title: 'The particle model',
          points: [
            'All matter (solids, liquids and gases) is made of *tiny particles*.',
            'The particles are far too small to be seen, even with an ordinary microscope.',
            'There are *spaces* between the particles, and the particles are *always moving*.',
          ],
        },
        {
          title: 'Evidence for particles',
          points: [
            'Sugar *disappears* when it dissolves in water: its particles spread out between the water particles.',
            'The *smell* of perfume or of *man’oushé* baking spreads across a room: smell particles move through the air.',
          ],
          examples: ['A drop of ink in a glass of water slowly colours all the water, even without stirring.'],
          tip: 'The particles of one substance are all *identical*. A substance does not change its particles when it changes state: ice, liquid water and water vapour are all made of water particles.',
        },
      ],
      questions: [
        { type: 'tf', prompt: 'Only solids are made of particles.', answer: false, explain: 'Solids, liquids and gases are all made of particles.' },
        { type: 'mcq', prompt: 'Lina drops a little ink into still water. After an hour, all the water is coloured. This shows that…', options: ['the ink particles moved and spread out', 'the water turned into ink', 'the ink particles grew bigger', 'the water particles stopped moving'], answer: 0 },
        { type: 'fill', prompt: 'In the particle model, there are empty ___ between the particles.', answers: ['spaces', 'space', 'gaps'] },
        { type: 'mcq', prompt: 'Can we see the particles of water with an ordinary school microscope?', options: ['Yes, easily', 'No, they are far too small', 'Only when the water is hot'], answer: 1 },
        { type: 'tf', prompt: 'Ice, liquid water and water vapour are made of the same particles.', answer: true },
        { type: 'mcq', prompt: 'Karim stirs a spoon of sugar into tea and can no longer see it. Where is the sugar?', options: ['It was destroyed', 'Its particles are spread out between the water particles', 'It turned into water', 'It escaped into the air'], answer: 1, explain: 'The sugar is still there: the tea tastes sweet. Its particles are mixed with the water particles.' },
      ],
    },
    {
      id: 'particles-in-states',
      title: 'Particles in Solids, Liquids and Gases',
      rules: [
        {
          title: 'Arrangement of the particles',
          points: [
            '*Solid*: particles are *very close*, packed in a *regular* pattern.',
            '*Liquid*: particles are *close* (touching) but *disordered*.',
            '*Gas*: particles are *far apart* and completely disordered.',
          ],
        },
        {
          title: 'Motion of the particles',
          points: [
            '*Solid*: particles only *vibrate* in place: so a solid keeps its *own shape*.',
            '*Liquid*: particles *slide* over each other: so a liquid *flows* and takes the shape of its container.',
            '*Gas*: particles move *quickly in all directions*: so a gas fills its whole container.',
          ],
          tip: 'When a substance is heated, its particles move *faster*. The particles themselves do not get bigger.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Each box shows the particles of a substance. Name the state shown in each box.', figure: 'g7-chem-particle-states', labels: ['Solid', 'Liquid', 'Gas'], extra: ['Mixture'] },
        { type: 'match', prompt: 'Match each state with how its particles move.', pairs: [['Solid', 'Vibrate in place'], ['Liquid', 'Slide over each other'], ['Gas', 'Move fast in all directions']] },
        { type: 'mcq', prompt: 'In which state are the particles farthest apart?', options: ['Solid', 'Liquid', 'Gas'], answer: 2 },
        { type: 'tf', prompt: 'A liquid flows because its particles can slide over each other.', answer: true },
        { type: 'mcq', prompt: 'When a piece of iron is heated, its particles…', options: ['get bigger', 'vibrate faster', 'stop moving', 'turn into gas particles at once'], answer: 1, explain: 'Heating gives the particles more energy, so they move (vibrate) faster. Their size does not change.' },
        { type: 'sort', prompt: 'Which state does each description fit?', groups: ['Solid', 'Liquid', 'Gas'], items: [['Particles in a regular pattern', 0], ['Particles touching but disordered', 1], ['Particles far apart', 2], ['Keeps its own shape', 0], ['Fills the whole container', 2], ['Flows and has a fixed volume', 1]] },
      ],
    },
    {
      id: 'compression-diffusion',
      title: 'Compressibility and Diffusion',
      rules: [
        {
          title: 'Compressibility',
          points: [
            'A gas can be *compressed* because there are *large spaces* between its particles: pushing brings them closer together.',
            'Solids and liquids are *practically incompressible*: their particles are already touching.',
          ],
          examples: ['Air is pumped into a car tyre or a football: a lot of air is squeezed into a small volume.', 'A closed syringe full of water cannot be pushed in.'],
        },
        {
          title: 'Diffusion',
          points: [
            '*Diffusion* is the spreading of particles of one substance through another, *without stirring*, because the particles are moving.',
            'Diffusion is *fastest in gases*, slower in liquids, and almost nothing in solids.',
            'Diffusion is *faster when it is hot*, because the particles move faster.',
          ],
          examples: ['A tea bag colours hot water faster than cold water.'],
          tip: 'Compressing a gas reduces its *volume* but not its *mass*: the number of particles stays the same.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Why can air in a closed syringe be pushed in, but water cannot?', options: ['Air particles are smaller', 'Air has large spaces between its particles', 'Water particles are bigger', 'Air has no particles'], answer: 1 },
        { type: 'fill', prompt: 'The spreading of a smell through a room, without any wind, is called ___.', answers: ['diffusion'] },
        { type: 'mcq', prompt: 'Rami puts one tea bag in hot water and one in cold water. What happens?', options: ['The hot water colours faster', 'The cold water colours faster', 'Both colour at the same speed', 'Neither changes colour'], answer: 0, explain: 'Particles move faster when hot, so diffusion is faster.' },
        { type: 'tf', prompt: 'When a gas is compressed, its mass decreases.', answer: false, explain: 'The particles only get closer together; their number, and so the mass, stays the same.' },
        { type: 'order', prompt: 'Order the states from fastest diffusion to slowest.', items: ['Gas', 'Liquid', 'Solid'] },
        { type: 'sort', prompt: 'Can it be easily compressed?', groups: ['Easily compressed', 'Practically incompressible'], items: [['Air in a bicycle pump', 0], ['Water in a closed syringe', 1], ['A block of wood', 1], ['Butane gas', 0], ['Olive oil', 1]] },
      ],
    },
    {
      id: 'melting-boiling-points',
      title: 'Melting and Boiling Points',
      rules: [
        {
          title: 'Physical constants',
          points: [
            'The *melting point* is the temperature at which a solid melts. The *boiling point* is the temperature at which a liquid boils.',
            'Each *pure substance* has its *own* melting and boiling points (at normal pressure). We can use them to *identify* the substance.',
          ],
          examples: ['Water: melts at 0 °C, boils at 100 °C.', 'Ethanol (alcohol): boils at 78 °C.', 'Table salt: melts at about 801 °C.', 'Iron: melts at about 1538 °C.'],
        },
        {
          title: 'Pure substance or mixture?',
          points: [
            'While a *pure substance* melts or boils, its temperature *stays constant*: the graph shows a flat part called a *plateau*.',
            'A *mixture* melts or boils over a *range* of temperatures: *no plateau*, the temperature keeps changing.',
          ],
          examples: ['Salt water starts to boil above 100 °C and its temperature keeps rising while it boils.'],
          tip: 'A liquid that boils at exactly 100 °C with a plateau is pure water. Colourless is not enough: salt water and alcohol are colourless too!',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A colourless liquid boils at 78 °C and its temperature stays constant while it boils. It is probably…', options: ['pure water', 'salt water', 'pure ethanol', 'a mixture'], answer: 2 },
        { type: 'tf', prompt: 'During the boiling of a pure substance, the temperature keeps rising.', answer: false, explain: 'For a pure substance the temperature stays constant (a plateau).' },
        { type: 'fill', prompt: 'The flat part of a heating graph, where the temperature stays constant, is called a ___.', answers: ['plateau', 'plateaux', 'plateaus'] },
        { type: 'mcq', prompt: 'Lina heats a liquid. It starts boiling at 102 °C and its temperature keeps rising to 105 °C. The liquid is…', options: ['pure water', 'a mixture', 'a pure substance', 'ethanol'], answer: 1 },
        { type: 'num', prompt: 'At normal pressure, at what temperature does pure ice melt?', answer: 0, unit: '°C' },
        { type: 'match', prompt: 'Match each pure substance with its melting or boiling point.', pairs: [['Water boils at', '100 °C'], ['Ethanol boils at', '78 °C'], ['Salt melts at', 'about 801 °C'], ['Iron melts at', 'about 1538 °C']] },
      ],
    },
    {
      id: 'heating-cooling-curves',
      title: 'Heating and Cooling Curves',
      rules: [
        {
          title: 'Reading a heating curve',
          points: [
            'A heating curve shows the *temperature* (vertical axis) against *time* (horizontal axis) while a substance is heated.',
            '*Rising* parts: the substance warms up in one state.',
            '*Flat* parts (plateaus): a *change of state* happens. Two states are present together.',
          ],
          examples: ['Heating ice from −20 °C: ice warms up → plateau at 0 °C (melting) → water warms up → plateau at 100 °C (boiling).'],
        },
        {
          title: 'Cooling curves',
          points: [
            'A cooling curve goes *down*. Its plateaus are at the same temperatures, but show *condensation* and *solidification*.',
            'Pure water vapour condenses at *100 °C*; pure water freezes (solidifies) at *0 °C*.',
          ],
          tip: 'On the plateau at 0 °C there is *ice and water together*; on the plateau at 100 °C there is *water and vapour together*.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'This is the heating curve of pure water, starting with ice. Name what happens in each numbered part.', figure: 'g7-chem-heating-curve', labels: ['Ice warms up', 'Melting', 'Liquid water warms up', 'Boiling'], extra: ['Condensation'] },
        { type: 'mcq', prompt: 'On a heating curve, a horizontal (flat) part means…', options: ['the substance is cooling', 'a change of state is happening', 'heating has stopped', 'the substance is a mixture'], answer: 1 },
        { type: 'num', prompt: 'On the cooling curve of pure water, at what temperature is the plateau of solidification?', answer: 0, unit: '°C' },
        { type: 'tf', prompt: 'On the plateau at 0 °C of the heating curve of water, ice and liquid water are present together.', answer: true },
        { type: 'order', prompt: 'Karim cools water vapour until it becomes ice. Put the stages of the cooling curve in order.', items: ['Vapour cools down', 'Condensation at 100 °C', 'Liquid water cools down', 'Solidification at 0 °C', 'Ice cools down'] },
        { type: 'mcq', prompt: 'The heating curve of a liquid has no plateau at all while it boils. What can you conclude?', options: ['It is pure water', 'It is a mixture', 'It is a pure substance', 'It cannot boil'], answer: 1, explain: 'A pure substance always shows a plateau during a change of state.' },
        { type: 'num', prompt: 'A heating curve of a pure substance shows a plateau at 78 °C while it boils. What is its boiling point?', answer: 78, unit: '°C' },
      ],
    },
  ],
};
