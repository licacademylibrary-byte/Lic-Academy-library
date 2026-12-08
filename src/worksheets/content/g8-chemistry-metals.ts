import type { Unit } from '../types';

export const g8ChemistryMetals: Unit = {
  id: 'g8-chem-metals',
  grade: 8,
  subject: 'chemistry',
  title: 'Metals and Corrosion',
  summary: 'Properties of metals, how metals react with oxygen, the rusting of iron and how to prevent it, alloys, and recycling metals.',
  lessons: [
    {
      id: 'properties-of-metals',
      title: 'Properties of Metals',
      rules: [
        {
          title: 'Physical properties',
          points: [
            'Metals are *shiny* (lustrous) when freshly cut or polished.',
            'They are *good conductors of heat and electricity*.',
            'They are *malleable* (can be hammered into sheets) and *ductile* (can be drawn into wires).',
            'Most have *high melting points* and are *dense*. *Mercury* is the only metal that is liquid at room temperature.',
          ],
        },
        {
          title: 'Uses depend on properties',
          points: ['*Iron, nickel and cobalt* are *magnetic*; most other metals are not.'],
          examples: ['Copper: electric wires (excellent conductor, ductile).', 'Aluminium: pans and foil (conducts heat, light, malleable).', 'Gold: jewellery (shiny, does not tarnish).'],
          tip: 'Not all metals are magnetic: an aluminium can is not attracted by a magnet, a steel (iron) can is. This is how cans are sorted for recycling.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each metal with the property that explains its use.', pairs: [['Copper electric wire', 'Conducts electricity and is ductile'], ['Aluminium foil', 'Malleable'], ['Gold ring', 'Shiny and does not tarnish'], ['Iron fridge magnet holder', 'Magnetic']] },
        { type: 'mcq', prompt: 'Which metal is a liquid at room temperature?', options: ['Iron', 'Mercury', 'Aluminium', 'Copper'], answer: 1 },
        { type: 'tf', prompt: 'All metals are attracted by a magnet.', answer: false, explain: 'Only a few metals, such as iron, nickel and cobalt, are magnetic.' },
        { type: 'fill', prompt: 'A metal that can be drawn into thin wires is ___.', answers: ['ductile'] },
        { type: 'mcq', prompt: 'Why are cooking pans made of metal?', options: ['Metals are good conductors of heat', 'Metals are insulators', 'Metals are magnetic', 'Metals are light'], answer: 0 },
        { type: 'sort', prompt: 'Is it magnetic?', groups: ['Magnetic', 'Not magnetic'], items: [['Iron nail', 0], ['Nickel', 0], ['Copper wire', 1], ['Aluminium can', 1], ['Gold ring', 1], ['Steel paper clip', 0]] },
      ],
    },
    {
      id: 'metals-and-oxygen',
      title: 'Metals and Oxygen',
      rules: [
        {
          title: 'Forming metal oxides',
          points: ['Many metals react with *oxygen* to form a *metal oxide*: *metal + oxygen → metal oxide*.', 'Some react fast when heated, some slowly at room temperature, and some (gold) not at all.'],
          examples: [
            'Magnesium burns with a *dazzling white light* → white magnesium oxide: 2 Mg + O₂ → 2 MgO',
            'Iron wool burns with *sparks* → iron oxide: 3 Fe + 2 O₂ → Fe₃O₄',
            'Copper heated in air becomes covered with *black* copper oxide: 2 Cu + O₂ → 2 CuO',
          ],
        },
        {
          title: 'Reactivity',
          points: ['Order of reactivity with oxygen (most → least): *magnesium > aluminium > iron > copper > gold*.', 'Aluminium is reactive, but it is quickly covered with a thin, tough *layer of aluminium oxide* that protects it from further attack.'],
          tip: 'Never look straight at burning magnesium: the light is bright enough to hurt your eyes.',
        },
      ],
      questions: [
        { type: 'fill', prompt: 'Magnesium + oxygen → magnesium ___', answers: ['oxide'] },
        { type: 'match', prompt: 'Match each metal with what you see when it is heated in air.', pairs: [['Magnesium', 'Dazzling white light'], ['Iron wool', 'Bright sparks'], ['Copper', 'Turns black on the surface'], ['Gold', 'No change']] },
        { type: 'order', prompt: 'Put these metals in order from most reactive to least reactive with oxygen.', items: ['Magnesium', 'Aluminium', 'Iron', 'Copper', 'Gold'] },
        { type: 'num', prompt: 'Balance: ? Mg + O₂ → 2 MgO. What is the missing coefficient?', answer: 2 },
        { type: 'mcq', prompt: 'Aluminium is quite reactive, yet aluminium window frames last for many years. Why?', options: ['Aluminium does not react with oxygen', 'A thin oxide layer protects the metal', 'Aluminium is magnetic', 'Window frames are always painted'], answer: 1 },
        { type: 'tf', prompt: 'Gold is used in jewellery partly because it does not react with oxygen in the air.', answer: true },
      ],
    },
    {
      id: 'rusting',
      title: 'The Rusting of Iron',
      rules: [
        {
          title: 'What is rust?',
          points: [
            '*Corrosion* is the slow attack of a metal by substances in its surroundings.',
            'The corrosion of *iron* (and steel) is called *rusting*. Rust is a reddish-brown *hydrated iron oxide*.',
            'Iron rusts only when *both oxygen (air) and water* are present.',
          ],
          figure: 'g8-chem-rusting-tubes',
        },
        {
          title: 'Why rust is a problem',
          points: [
            'Rust is *crumbly and porous*: it flakes off, so the iron underneath keeps rusting until it is eaten away.',
            '*Salt* speeds up rusting: cars and balconies near the sea (Beirut, Saida, Tyre) rust faster.',
          ],
          examples: ['The experiment: tube 1 (air + water) → the nail rusts. Tube 2 (boiled water, no air, layer of oil) → no rust. Tube 3 (dry air, drying agent) → no rust.'],
          tip: 'Rusting increases the mass of the nail, because oxygen and water join the iron.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the conditions in each tube.', figure: 'g8-chem-rusting-tubes', labels: ['Air and water', 'Boiled water under a layer of oil', 'Dry air with a drying agent'], extra: ['Salt water and air'] },
        { type: 'mcq', prompt: 'In which tube does the iron nail rust?', figure: 'g8-chem-rusting-tubes', options: ['Tube 1', 'Tube 2', 'Tube 3', 'In none of them'], answer: 0, explain: 'Only tube 1 has both air (oxygen) and water.' },
        { type: 'mcq', prompt: 'Why is the water in tube 2 boiled and covered with oil?', figure: 'g8-chem-rusting-tubes', options: ['To remove the air (oxygen) and stop it coming back', 'To make the water hotter', 'To add salt', 'To dry the nail'], answer: 0 },
        { type: 'tf', prompt: 'Iron rusts faster near the sea.', answer: true, explain: 'Salt in the sea air speeds up rusting.' },
        { type: 'fill', prompt: 'Iron needs both oxygen and ___ to rust.', answers: ['water', 'moisture'] },
        { type: 'mcq', prompt: 'A 10 g iron nail rusts completely. The mass of the rusty nail is…', options: ['less than 10 g', 'exactly 10 g', 'more than 10 g', '0 g'], answer: 2 },
      ],
    },
    {
      id: 'preventing-rust',
      title: 'Preventing Corrosion',
      rules: [
        {
          title: 'Barrier methods',
          points: [
            'Keep *air and water away* from the iron with a protective layer:',
            '*Paint* (gates, bridges, cars), *oil or grease* (bicycle chains, machine parts), *plastic coating* (garden wire, dish racks).',
            '*Tin plating*: food cans are steel coated with a thin layer of tin.',
          ],
        },
        {
          title: 'Galvanising and stainless steel',
          points: [
            '*Galvanising*: covering iron with *zinc*. Even if scratched, the zinc corrodes *instead of* the iron (*sacrificial protection*).',
            '*Stainless steel* is an alloy of iron with *chromium* and nickel that does not rust: sinks, cutlery.',
          ],
          examples: ['Galvanised steel: metal water tanks on Lebanese rooftops, roofing sheets, buckets, fences.'],
          tip: 'If the paint is scratched, the iron underneath starts to rust: repair scratches quickly.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each object with the best way to protect it from rust.', pairs: [['Bicycle chain', 'Oil or grease'], ['Iron gate', 'Paint'], ['Metal rooftop water tank', 'Galvanising (zinc)'], ['Kitchen sink', 'Made of stainless steel']] },
        { type: 'mcq', prompt: 'Galvanising means coating iron with…', options: ['tin', 'zinc', 'paint', 'oil'], answer: 1 },
        { type: 'tf', prompt: 'A galvanised bucket is still protected even if the zinc layer is scratched.', answer: true, explain: 'Zinc is more reactive than iron, so the zinc corrodes instead of the iron.' },
        { type: 'mcq', prompt: 'Why is a bicycle chain oiled instead of painted?', options: ['Oil is cheaper than water', 'Paint would crack off the moving parts; oil keeps out water and helps it move', 'Oil makes the chain magnetic', 'Paint makes iron rust faster'], answer: 1 },
        { type: 'sort', prompt: 'How does each method protect iron?', groups: ['Barrier layer only', 'Sacrificial metal'], items: [['Painting', 0], ['Greasing', 0], ['Galvanising with zinc', 1], ['Plastic coating', 0], ['Zinc blocks fixed to a ship’s hull', 1]] },
        { type: 'fill', prompt: 'Stainless steel contains iron mixed with ___, which stops it rusting.', answers: ['chromium', 'chrome'] },
      ],
    },
    {
      id: 'alloys-recycling',
      title: 'Alloys and Recycling',
      rules: [
        {
          title: 'Alloys',
          points: [
            'An *alloy* is a *mixture* of a metal with one or more other elements (usually metals), made to get *better properties*.',
            'Alloys are often *harder* and *stronger* than the pure metal, or resist corrosion better.',
          ],
          examples: ['*Steel* = iron + a little carbon (buildings, cars).', '*Stainless steel* = iron + chromium + nickel.', '*Brass* = copper + zinc (taps, keys).', '*Bronze* = copper + tin (medals, statues).', '18-carat gold = gold + copper and silver (harder than pure gold).'],
        },
        {
          title: 'Recycling metals',
          points: [
            'Metal *ores* in the Earth are limited (*non-renewable*), and mining and extracting metals uses a lot of energy and pollutes.',
            '*Recycling* saves ores and energy: recycled aluminium uses about *95 % less energy* than making new aluminium from its ore.',
            'Scrap metal is sorted (iron and steel with a *magnet*), melted and reused again and again.',
          ],
          tip: 'An alloy is a mixture, not a compound: its composition can vary.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each alloy with its main metals.', pairs: [['Steel', 'Iron and carbon'], ['Brass', 'Copper and zinc'], ['Bronze', 'Copper and tin'], ['Stainless steel', 'Iron, chromium and nickel']] },
        { type: 'mcq', prompt: 'Why is jewellery usually made of 18-carat gold rather than pure gold?', options: ['Pure gold is too soft', 'Pure gold rusts', 'Pure gold is not shiny', 'Pure gold is magnetic'], answer: 0 },
        { type: 'tf', prompt: 'An alloy is a compound with a fixed formula.', answer: false, explain: 'An alloy is a mixture; its composition can vary.' },
        { type: 'mcq', prompt: 'At a recycling centre in Saida, how are steel cans separated from aluminium cans?', options: ['With a magnet', 'By colour', 'With water', 'By smell'], answer: 0 },
        { type: 'num', prompt: 'Making a batch of new aluminium from ore needs 100 units of energy. Recycling saves 95 % of it. How many units does recycling need?', answer: 5 },
        { type: 'sort', prompt: 'Pure metal or alloy?', groups: ['Pure metal', 'Alloy'], items: [['Copper', 0], ['Brass', 1], ['Aluminium', 0], ['Steel', 1], ['Bronze', 1], ['Iron', 0]] },
        { type: 'fill', prompt: 'A mixture of a metal with other elements is called an ___.', answers: ['alloy'] },
      ],
    },
  ],
};
