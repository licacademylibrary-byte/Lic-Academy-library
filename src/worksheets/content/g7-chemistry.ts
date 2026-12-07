import type { Unit } from '../types';

export const g7Chemistry: Unit = {
  id: 'g7-chem-mixtures',
  grade: 7,
  subject: 'chemistry',
  title: 'Pure Substances and Mixtures',
  summary: 'Telling pure substances from mixtures, kinds of mixtures, how to separate them, and solutions.',
  lessons: [
    {
      id: 'pure-vs-mixture',
      title: 'Pure Substances and Mixtures',
      rules: [
        {
          title: 'Definitions',
          points: ['A *pure substance* is made of *only one* kind of matter: distilled water, salt, sugar, iron, oxygen.', 'A *mixture* contains *two or more* substances mixed together: sea water, air, juice, soil.'],
        },
        {
          title: 'How to recognise a pure substance',
          points: ['A pure substance has *fixed physical constants*.', 'Pure water boils at *100 °C* and freezes at *0 °C* (at normal pressure).', 'A mixture boils and melts over a *range* of temperatures.'],
          examples: ['Salty water boils above 100 °C, and its temperature keeps rising while it boils.'],
          tip: '“Pure” in everyday language (pure juice, pure mineral water) does not mean pure in chemistry. Mineral water is a mixture.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Pure substance or mixture?', groups: ['Pure substance', 'Mixture'], items: [['Distilled water', 0], ['Sea water', 1], ['Air', 1], ['Table salt', 0], ['Orange juice', 1], ['Iron', 0], ['Mineral water', 1]] },
        { type: 'num', prompt: 'At normal pressure, at what temperature does pure water boil (°C)?', answer: 100, unit: '°C' },
        { type: 'mcq', prompt: 'A liquid boils at 104 °C and its temperature rises while it boils. It is…', options: ['pure water', 'a mixture', 'pure alcohol', 'a pure substance'], answer: 1 },
        { type: 'tf', prompt: 'Mineral water is a pure substance in chemistry.', answer: false, explain: 'It contains dissolved minerals: a mixture.' },
        { type: 'fill', prompt: 'Pure water freezes at ___ °C.', answers: ['0', 'zero'] },
      ],
    },
    {
      id: 'homo-hetero',
      title: 'Homogeneous and Heterogeneous Mixtures',
      rules: [
        {
          title: 'Homogeneous mixtures',
          points: ['You *cannot* distinguish the different components with the naked eye: the mixture looks the *same everywhere*.'],
          examples: ['Salt water, sugar water, air, vinegar, clear apple juice.'],
        },
        {
          title: 'Heterogeneous mixtures',
          points: ['You *can* see at least two different parts (phases).'],
          examples: ['Water and oil, water and sand, muddy water, a salad, orange juice with pulp.'],
          tip: 'Water and oil are *immiscible* liquids: they do not mix and form two layers. Water and alcohol are *miscible*.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Homogeneous or heterogeneous?', groups: ['Homogeneous', 'Heterogeneous'], items: [['Salt water', 0], ['Water and oil', 1], ['Muddy water', 1], ['Air', 0], ['Water and sand', 1], ['Vinegar', 0]] },
        { type: 'mcq', prompt: 'Water and oil form two layers. They are…', options: ['miscible', 'immiscible', 'pure', 'homogeneous'], answer: 1 },
        { type: 'mcq', prompt: 'Which liquid is on top when water and oil are mixed and left to rest?', options: ['Water', 'Oil', 'They mix completely'], answer: 1, explain: 'Oil is less dense than water.' },
        { type: 'tf', prompt: 'In a homogeneous mixture we can see the different components with the naked eye.', answer: false },
        { type: 'fill', prompt: 'Water and alcohol mix completely: they are ___ liquids.', answers: ['miscible'] },
      ],
    },
    {
      id: 'separating-heterogeneous',
      title: 'Separating Heterogeneous Mixtures',
      rules: [
        {
          title: 'Decantation',
          points: ['Leave the mixture to *rest*: solid particles settle at the bottom, then *pour off* the liquid carefully.', 'For two immiscible liquids (water + oil), use a *separating (decanting) funnel*.'],
        },
        {
          title: 'Filtration',
          points: ['Pour the mixture through a *filter paper* in a funnel.', 'The solid stays on the paper (the *residue*); the clear liquid that passes is the *filtrate*.'],
          tip: 'Filtration cannot remove salt from salt water: dissolved substances pass through the filter.',
        },
        { title: 'Other methods', points: ['*Sieving* separates solids of different sizes (sand and pebbles).', 'A *magnet* separates iron filings from sand or sulphur.'] },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of the filtration set-up.', figure: 'filtration', labels: ['Filter paper', 'Funnel', 'Residue', 'Filtrate'], extra: ['Separating funnel'] },
        { type: 'match', prompt: 'Choose the best method for each mixture.', pairs: [['Iron filings and sand', 'Magnet'], ['Water and oil', 'Separating funnel'], ['Muddy water', 'Filtration'], ['Pebbles and fine sand', 'Sieving']] },
        { type: 'order', prompt: 'Put the steps of filtering muddy water in order.', items: ['Fold the filter paper into a cone', 'Place it in the funnel above a beaker', 'Pour the muddy water slowly into the funnel', 'Collect the clear filtrate in the beaker'] },
        { type: 'mcq', prompt: 'What is the clear liquid collected after filtration called?', options: ['Residue', 'Filtrate', 'Solute', 'Precipitate'], answer: 1 },
        { type: 'tf', prompt: 'Filtration can separate salt from salt water.', answer: false, explain: 'Salt is dissolved, so it passes through the filter.' },
      ],
    },
    {
      id: 'separating-homogeneous',
      title: 'Separating Homogeneous Mixtures',
      rules: [
        {
          title: 'Evaporation',
          points: ['Heat the solution (or leave it in the sun): the *water evaporates* and the *dissolved solid stays*.', 'This is how salt is obtained from sea water in salt pans (for example in Anfeh, North Lebanon).'],
        },
        {
          title: 'Distillation',
          points: [
            'Heat the mixture: the liquid *vaporises*, the vapour is cooled in a *condenser* and turns back into a liquid called the *distillate*.',
            'Distillation recovers the *liquid* (unlike evaporation). It gives *distilled water* from salt water.',
          ],
          tip: 'Evaporation keeps the solid; distillation keeps the liquid (and the solid stays in the flask).',
        },
        { title: 'Chromatography', points: ['Separates the *colours (dyes)* in an ink: the dyes move up a paper strip at different speeds.'] },
      ],
      questions: [
        { type: 'mcq', prompt: 'How can we get salt back from salt water?', options: ['Filtration', 'Evaporation', 'Magnet', 'Sieving'], answer: 1 },
        { type: 'mcq', prompt: 'How can we get pure water from salt water?', options: ['Distillation', 'Decantation', 'Filtration', 'Sieving'], answer: 0 },
        { type: 'order', prompt: 'Put the steps of distillation in order.', items: ['Heat the salt water in a flask', 'Water vaporises', 'The vapour is cooled in the condenser', 'Distilled water is collected'] },
        { type: 'fill', prompt: 'The liquid collected at the end of a distillation is called the ___.', answers: ['distillate', 'distilled water'] },
        { type: 'match', prompt: 'Match each goal with its method.', pairs: [['Separate the dyes of an ink', 'Chromatography'], ['Obtain salt from sea water', 'Evaporation'], ['Obtain pure water from sea water', 'Distillation']] },
        { type: 'tf', prompt: 'In a condenser, vapour is heated to become a liquid.', answer: false, explain: 'It is cooled (condensation).' },
      ],
    },
    {
      id: 'solutions',
      title: 'Solutions and Solubility',
      rules: [
        {
          title: 'Vocabulary',
          points: ['A *solution* is a homogeneous mixture.', 'The *solute* is the substance that dissolves (salt, sugar).', 'The *solvent* is the substance that dissolves it (usually water).', '*solute + solvent → solution*'],
        },
        {
          title: 'Saturation',
          points: ['There is a *limit* to how much solute can dissolve in a given amount of solvent.', 'When no more solute can dissolve, the solution is *saturated*; extra solid stays at the bottom.'],
          examples: ['About 360 g of salt can dissolve in 1 L of water at 20 °C.'],
        },
        {
          title: 'Mass is conserved',
          points: ['When a solid dissolves, its mass is not lost: *mass of solution = mass of solvent + mass of solute*.'],
          examples: ['200 g of water + 10 g of sugar → 210 g of sugar water.'],
          tip: 'Stirring and warming make a solid dissolve *faster*.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'In salt water, name each part.', pairs: [['Salt', 'Solute'], ['Water', 'Solvent'], ['Salt water', 'Solution']] },
        { type: 'num', prompt: '150 g of water + 25 g of sugar. What is the mass of the solution (g)?', answer: 175, unit: 'g' },
        { type: 'mcq', prompt: 'More salt is added to water, but it stays at the bottom however much you stir. The solution is…', options: ['diluted', 'saturated', 'heterogeneous only', 'pure'], answer: 1 },
        { type: 'mcq', prompt: 'Which action makes sugar dissolve faster?', options: ['Cooling the water', 'Stirring', 'Adding oil', 'Covering the glass'], answer: 1 },
        { type: 'tf', prompt: 'When sugar dissolves in water, the sugar disappears and its mass is lost.', answer: false, explain: 'The mass is conserved; the sugar is still there, spread through the water.' },
        { type: 'fill', prompt: 'A solution is formed of a solute and a ___.', answers: ['solvent'] },
      ],
    },
  ],
};
