import type { Unit } from '../types';

export const g6Sciences: Unit = {
  id: 'g6-sci-matter',
  grade: 6,
  subject: 'sciences',
  title: 'Matter and Water',
  summary: 'The three states of matter, changes of state, the water cycle, mass and volume, and dissolving.',
  lessons: [
    {
      id: 'states',
      title: 'The Three States of Matter',
      rules: [
        {
          title: 'Solid, liquid, gas',
          points: [
            '*Solid*: has its own shape and a fixed volume (stone, ice, wood).',
            '*Liquid*: takes the shape of its container, has a fixed volume, and its free surface is *flat and horizontal* at rest (water, oil, milk).',
            '*Gas*: has no shape of its own and fills all the space it is given (air, water vapour).',
          ],
        },
        {
          title: 'Gases can be compressed',
          points: ['A gas can be *compressed* (squeezed into a smaller volume) and *expanded*. Solids and liquids practically cannot.'],
          examples: ['Air in a closed syringe can be pushed in; water in a closed syringe cannot.'],
          tip: 'Powders like sand or sugar *flow*, but each grain is a solid.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Solid, liquid or gas?', groups: ['Solid', 'Liquid', 'Gas'], items: [['Ice cube', 0], ['Olive oil', 1], ['Water vapour', 2], ['Sand grain', 0], ['Milk', 1], ['Air', 2]] },
        { type: 'mcq', prompt: 'Which state of matter can be easily compressed?', options: ['Solid', 'Liquid', 'Gas'], answer: 2 },
        { type: 'tf', prompt: 'A liquid takes the shape of its container.', answer: true },
        { type: 'mcq', prompt: 'The free surface of water in a tilted glass is…', options: ['tilted like the glass', 'flat and horizontal', 'curved upwards', 'vertical'], answer: 1 },
        { type: 'match', prompt: 'Match each state with its property.', pairs: [['Solid', 'Own shape and fixed volume'], ['Liquid', 'No own shape, fixed volume'], ['Gas', 'Fills the whole container']] },
        { type: 'tf', prompt: 'Sugar is a liquid because it can be poured.', answer: false, explain: 'Sugar is made of tiny solid grains.' },
      ],
    },
    {
      id: 'changes-of-state',
      title: 'Changes of State',
      rules: [
        {
          title: 'Names of the changes',
          points: [
            '*Melting* (fusion): solid → liquid.',
            '*Solidification* (freezing): liquid → solid.',
            '*Vaporisation*: liquid → gas (by *evaporation* at any temperature, or by *boiling*).',
            '*Condensation* (liquefaction): gas → liquid.',
          ],
        },
        {
          title: 'Temperatures for pure water',
          points: ['Ice melts at *0 °C*, and water freezes at *0 °C*.', 'Pure water boils at *100 °C* (at sea level).', 'During a change of state of a pure substance, the temperature *stays constant*.'],
          tip: 'Heating causes melting and vaporisation; cooling causes solidification and condensation.',
        },
        {
          title: 'Mass is conserved',
          points: ['When ice melts, the *mass* stays the same: 100 g of ice gives 100 g of water.'],
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each change with its name.', pairs: [['Solid → liquid', 'Melting'], ['Liquid → solid', 'Solidification'], ['Liquid → gas', 'Vaporisation'], ['Gas → liquid', 'Condensation']] },
        { type: 'num', prompt: 'At what temperature does pure water boil at sea level?', answer: 100, unit: '°C' },
        { type: 'mcq', prompt: 'Drops form on a cold glass taken out of the fridge. This is…', options: ['melting', 'condensation', 'boiling', 'solidification'], answer: 1 },
        { type: 'tf', prompt: 'While ice is melting, its temperature stays at 0 °C.', answer: true },
        { type: 'num', prompt: '250 g of ice melts completely. What is the mass of the water obtained?', answer: 250, unit: 'g' },
        { type: 'mcq', prompt: 'Wet clothes dry on a washing line because of…', options: ['boiling', 'evaporation', 'condensation', 'melting'], answer: 1 },
      ],
    },
    {
      id: 'water-cycle',
      title: 'The Water Cycle',
      rules: [
        {
          title: 'The stages',
          points: [
            '*Evaporation*: the Sun heats seas, rivers and lakes; water becomes water vapour and rises.',
            '*Condensation*: high up, the air is cold; the vapour condenses into tiny droplets that form *clouds*.',
            '*Precipitation*: the droplets join and fall as *rain, snow or hail*.',
            '*Collection* (runoff and infiltration): water flows in rivers back to the sea or soaks into the ground (groundwater, springs).',
          ],
        },
        {
          title: 'Why it matters',
          points: ['The cycle is *continuous*: the same water is used again and again.', 'The energy that drives the water cycle comes from the *Sun*.'],
          tip: 'Lebanon’s springs and rivers are fed by rain and melting snow on the mountains.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered stages of the water cycle.', figure: 'water-cycle', labels: ['Evaporation', 'Condensation', 'Precipitation', 'Collection (sea)'], extra: ['Melting', 'Boiling'] },
        { type: 'order', prompt: 'Put the stages of the water cycle in order, starting from the sea.', items: ['Evaporation', 'Condensation', 'Precipitation', 'Collection'] },
        { type: 'mcq', prompt: 'Clouds are made of…', options: ['water vapour only', 'tiny droplets of liquid water (or ice crystals)', 'smoke', 'air only'], answer: 1 },
        { type: 'mcq', prompt: 'Where does the energy for evaporation come from?', options: ['The Moon', 'The Sun', 'The wind only', 'The soil'], answer: 1 },
        { type: 'tf', prompt: 'Snow is a form of precipitation.', answer: true },
        { type: 'fill', prompt: 'Rainwater that soaks into the ground is called ___. (one word ending in -tion)', answers: ['infiltration'] },
      ],
    },
    {
      id: 'mass-volume',
      title: 'Measuring Mass and Volume',
      rules: [
        {
          title: 'Mass',
          points: ['*Mass* is the quantity of matter. It is measured with a *balance*.', 'Units: kilogram (kg), gram (g). *1 kg = 1000 g*.'],
        },
        {
          title: 'Volume',
          points: ['*Volume* is the space an object takes up. The volume of a liquid is measured with a *graduated cylinder*.', 'Units: litre (L), millilitre (mL). *1 L = 1000 mL*, and *1 mL = 1 cm³*.', 'Read the level at the *bottom of the curve* (meniscus) with your eye level with it.'],
        },
        {
          title: 'Volume of a solid (displacement)',
          points: ['Put water in a graduated cylinder and read V₁. Drop the solid in and read V₂.', 'Volume of the solid = *V₂ − V₁*.'],
          examples: ['V₁ = 50 mL, V₂ = 68 mL → volume of the stone = *18 mL* = 18 cm³'],
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each quantity with its measuring instrument.', pairs: [['Mass', 'Balance'], ['Volume of a liquid', 'Graduated cylinder'], ['Temperature', 'Thermometer']] },
        { type: 'num', prompt: 'Convert 2.5 kg into grams.', answer: 2500, unit: 'g' },
        { type: 'num', prompt: 'Convert 750 mL into litres.', answer: 0.75, unit: 'L' },
        { type: 'num', prompt: 'Water level before: 40 mL. After adding a key: 46 mL. What is the volume of the key?', answer: 6, unit: 'mL' },
        { type: 'tf', prompt: '1 mL is the same volume as 1 cm³.', answer: true },
        { type: 'mcq', prompt: 'When reading a graduated cylinder, your eye should be…', options: ['above the level', 'below the level', 'level with the bottom of the meniscus', 'anywhere'], answer: 2 },
      ],
    },
    {
      id: 'dissolving',
      title: 'Dissolving and Solutions',
      rules: [
        {
          title: 'Words to know',
          points: ['When salt *dissolves* in water, we get a *solution*.', 'The substance that dissolves (salt) is the *solute*. The liquid that dissolves it (water) is the *solvent*.', 'A substance that dissolves is *soluble*; one that does not (sand) is *insoluble*.'],
        },
        {
          title: 'Saturation and mass',
          points: ['There is a limit: when no more solute can dissolve, the solution is *saturated*.', 'Mass is conserved: *mass of solution = mass of solvent + mass of solute*.'],
          examples: ['200 g of water + 10 g of sugar → *210 g* of solution'],
          tip: 'Stirring and warm water make sugar dissolve *faster*.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Soluble or insoluble in water?', groups: ['Soluble', 'Insoluble'], items: [['Salt', 0], ['Sand', 1], ['Sugar', 0], ['Oil', 1], ['Chalk powder', 1], ['Instant coffee', 0]] },
        { type: 'mcq', prompt: 'In salt water, water is the…', options: ['solute', 'solvent', 'precipitate', 'residue'], answer: 1 },
        { type: 'num', prompt: '150 g of water + 20 g of salt (all dissolved). Mass of the solution?', answer: 170, unit: 'g' },
        { type: 'fill', prompt: 'A solution in which no more solute can dissolve is ___.', answers: ['saturated'] },
        { type: 'tf', prompt: 'Sugar disappears in water, so its mass is lost.', answer: false, explain: 'The sugar is still there, spread out in the water; the mass is conserved.' },
        { type: 'mcq', prompt: 'Which helps sugar dissolve faster?', options: ['Cold water and no stirring', 'Warm water and stirring', 'Adding sand', 'Using a bigger cup'], answer: 1 },
      ],
    },
  ],
};
