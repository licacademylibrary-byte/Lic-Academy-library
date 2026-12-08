import type { Unit } from '../types';

export const g7ChemistryChanges: Unit = {
  id: 'g7-chem-changes',
  grade: 7,
  subject: 'chemistry',
  title: 'Physical and Chemical Changes',
  summary: 'Telling physical changes from chemical changes, the signs of a chemical change, reversible and irreversible changes, and conservation of mass.',
  lessons: [
    {
      id: 'physical-changes',
      title: 'Physical Changes',
      rules: [
        {
          title: 'No new substance',
          points: [
            'In a *physical change*, *no new substance* is formed. The particles stay the same; only their arrangement or the shape, size or state changes.',
            'Examples: *changes of state* (melting, boiling, freezing), *dissolving*, *cutting*, *crushing*, *bending*, mixing sand and gravel.',
          ],
          examples: ['Ice → water: still water. Sugar dissolved in tea: still sugar (the tea tastes sweet).', 'Paper cut into pieces: still paper.'],
        },
        {
          title: 'How to recognise it',
          points: ['The substance keeps its *identity* and its properties (same melting point, same taste, same colour…).'],
          tip: 'Bubbles in *boiling* water are water vapour, not a new substance: boiling is a physical change.',
        },
      ],
      questions: [
        { type: 'tf', prompt: 'When salt dissolves in water, a new substance is formed.', answer: false, explain: 'Dissolving is a physical change: the salt is still there and can be recovered by evaporation.' },
        { type: 'mcq', prompt: 'Which of these is a physical change?', options: ['Burning paper', 'Melting chocolate', 'Rusting iron', 'Frying an egg'], answer: 1 },
        { type: 'fill', prompt: 'In a physical change, no new ___ is formed.', answers: ['substance', 'substances'] },
        { type: 'sort', prompt: 'What kind of physical change is each one?', groups: ['Change of state', 'Dissolving', 'Change of shape or size'], items: [['Butter melting in a pan', 0], ['Sugar disappearing in tea', 1], ['Crushing a can', 2], ['Water boiling', 0], ['Salt in soup', 1], ['Cutting wood', 2]] },
        { type: 'mcq', prompt: 'Rami boils water and sees bubbles. The bubbles are…', options: ['a new gas made by a reaction', 'water vapour', 'oxygen from the air', 'carbon dioxide'], answer: 1 },
      ],
    },
    {
      id: 'chemical-changes',
      title: 'Chemical Changes and Their Signs',
      rules: [
        {
          title: 'New substances',
          points: ['In a *chemical change* (chemical reaction), one or more *new substances* are formed, with *new properties*.'],
          examples: ['Iron (grey, shiny) → rust (orange-brown, crumbly).', 'Vinegar + baking soda → carbon dioxide gas + other substances.'],
        },
        {
          title: 'Signs of a chemical change',
          points: [
            'A *gas* is given off (bubbles, fizzing) without heating.',
            'A *colour change*.',
            '*Heat* or *light* is given off (or heat is taken in).',
            'A *precipitate* (a new solid) appears in a liquid.',
            'A new *smell* (for example, sour milk).',
          ],
          examples: ['Carbon dioxide + limewater → a white precipitate: the limewater turns milky.'],
          tip: 'A sign is a *clue*, not a proof. Melting chocolate changes colour slightly and boiling water bubbles, but both are physical changes.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Lina adds vinegar to baking soda and it fizzes strongly. This is a sign of…', options: ['a physical change', 'a chemical change: a gas is produced', 'melting', 'dissolving only'], answer: 1 },
        { type: 'match', prompt: 'Match each observation with the sign of a chemical change.', pairs: [['Limewater turns milky with carbon dioxide', 'A precipitate forms'], ['A firework explodes brightly', 'Light is given off'], ['A sliced apple turns brown', 'A colour change'], ['A tablet fizzes in water', 'A gas is given off']] },
        { type: 'fill', prompt: 'A new solid that appears in a liquid during a reaction is called a ___.', answers: ['precipitate'] },
        { type: 'tf', prompt: 'In a chemical change, the new substances have different properties from the starting substances.', answer: true },
        { type: 'sort', prompt: 'Physical change or chemical change?', groups: ['Physical change', 'Chemical change'], items: [['Ice cream melting', 0], ['Milk going sour', 1], ['Wood burning', 1], ['Glass breaking', 0], ['A nail rusting', 1], ['Salt dissolving', 0]] },
        { type: 'mcq', prompt: 'Which observation alone does NOT prove a chemical change?', options: ['Bubbles in boiling water', 'A precipitate forming when two clear solutions are mixed', 'Iron turning into orange rust', 'Wood turning into ash'], answer: 0, explain: 'Boiling water bubbles because it changes state: no new substance.' },
      ],
    },
    {
      id: 'reversible-irreversible',
      title: 'Reversible and Irreversible Changes',
      rules: [
        {
          title: 'Reversible changes',
          points: [
            'A change is *reversible* if we can easily get the starting substance back.',
            'Most *physical changes* are reversible: melting ↔ freezing, boiling ↔ condensing, dissolving ↔ evaporating the water.',
          ],
          examples: ['Melt wax, then let it cool: solid wax again.', 'Dissolve salt in water, then evaporate the water: salt again.'],
        },
        {
          title: 'Irreversible changes',
          points: [
            'A change is *irreversible* if we cannot get the starting substances back.',
            'Most *chemical changes* are irreversible: burning, cooking an egg, baking a cake, rusting.',
          ],
          tip: 'Some physical changes cannot be undone easily (breaking a glass, cutting hair), but no new substance forms, so they are still physical.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Reversible or irreversible?', groups: ['Reversible', 'Irreversible'], items: [['Freezing water into ice', 0], ['Burning a match', 1], ['Melting butter', 0], ['Baking bread', 1], ['Dissolving sugar in water', 0], ['Frying an egg', 1]] },
        { type: 'mcq', prompt: 'How can Karim get the salt back from salt water?', options: ['Filter it', 'Evaporate the water', 'Freeze it', 'He cannot'], answer: 1 },
        { type: 'tf', prompt: 'Most chemical changes are irreversible.', answer: true },
        { type: 'mcq', prompt: 'Burning paper is irreversible because…', options: ['the ash is too small', 'new substances (ash, gases) are formed', 'paper melts', 'it is a physical change'], answer: 1 },
        { type: 'fill', prompt: 'Melting chocolate is a ___ change, because it becomes solid again when cooled.', answers: ['reversible', 'physical'] },
        { type: 'mcq', prompt: 'Breaking a glass cannot be undone easily. It is…', options: ['a chemical change, because it is irreversible', 'a physical change, because no new substance forms', 'a reversible change', 'a reaction with air'], answer: 1, explain: 'The pieces are still glass: no new substance is made.' },
      ],
    },
    {
      id: 'conservation-of-mass',
      title: 'Conservation of Mass',
      rules: [
        {
          title: 'Mass is conserved',
          points: [
            'In *every* change, physical or chemical, the *total mass stays the same*: mass before = mass after.',
            'Lavoisier: “Nothing is lost, nothing is created, everything is transformed.”',
          ],
          examples: ['200 g of ice melts → 200 g of water.', 'In a *closed* bottle: 100 g of vinegar + 5 g of baking soda → the bottle still shows 105 g of contents.'],
        },
        {
          title: 'When mass seems to change',
          points: [
            'In an *open* container, a gas can *escape*: the mass on the balance *seems* to decrease.',
            'If a gas from the air *joins* the solid, the mass *seems* to increase.',
          ],
          examples: ['Vinegar + baking soda in an open beaker: the mass goes down, because carbon dioxide escapes.', 'Iron wool gets heavier when it rusts, because it combines with oxygen (and water) from the air.'],
          tip: 'Mass is never really lost or gained: always ask “did a gas leave or come in?”',
        },
      ],
      questions: [
        { type: 'num', prompt: 'In a closed flask, 50 g of one solution is mixed with 30 g of another and a precipitate forms. What is the total mass after the reaction?', answer: 80, unit: 'g' },
        { type: 'num', prompt: 'In an open beaker, 120 g of vinegar and baking soda react. At the end, the beaker contents weigh 117 g. What mass of gas escaped?', answer: 3, unit: 'g' },
        { type: 'mcq', prompt: 'An iron nail is left outside and rusts. Its mass…', options: ['increases', 'decreases', 'stays exactly the same', 'becomes zero'], answer: 0, explain: 'The iron combines with oxygen and water from the air, so the rusty nail is heavier.' },
        { type: 'tf', prompt: 'When a candle burns, its mass decreases because the wax is destroyed.', answer: false, explain: 'The wax is not destroyed: it turns into carbon dioxide and water vapour, which escape into the air.' },
        { type: 'fill', prompt: '“Nothing is lost, nothing is created, everything is transformed” was said by the chemist ___.', answers: ['Lavoisier', 'Antoine Lavoisier', 'Antoine de Lavoisier'] },
        { type: 'num', prompt: '15 g of salt is dissolved in 185 g of water. What is the mass of the solution?', answer: 200, unit: 'g' },
      ],
    },
    {
      id: 'everyday-changes',
      title: 'Changes in Everyday Life',
      rules: [
        {
          title: 'In the kitchen',
          points: [
            '*Cooking* an egg or meat, *toasting* bread and *caramelising* sugar are *chemical* changes.',
            '*Baking*: baking powder gives off *carbon dioxide* bubbles that make a cake rise (chemical).',
            'Melting butter, boiling water and making tea (dissolving) are *physical* changes.',
          ],
        },
        {
          title: 'Rusting',
          points: [
            'Iron *rusts* when it is in contact with both *oxygen* (air) and *water*. Rust is a new, orange-brown substance: a *chemical* change.',
            'Rusting is *faster* near the sea (salt), for example in Beirut or Saida.',
            'Prevent rusting by *painting*, *oiling* or *greasing*, or *galvanising* (coating with zinc).',
          ],
          tip: 'Iron kept in *dry* air, or in water with *no air*, does not rust: it needs both.',
        },
        {
          title: 'Burning and decay',
          points: ['*Burning* fuels, fruit *ripening* and *rotting*, and *digesting* food are chemical changes.'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Physical or chemical change in daily life?', groups: ['Physical change', 'Chemical change'], items: [['Toasting bread', 1], ['Melting butter', 0], ['A banana going black and rotting', 1], ['Making tea with sugar', 0], ['Baking a cake', 1], ['Drying clothes on a line', 0]] },
        { type: 'mcq', prompt: 'What two things does iron need in order to rust?', options: ['Oxygen and water', 'Nitrogen and water', 'Heat and light', 'Salt and sand'], answer: 0 },
        { type: 'mcq', prompt: 'Why does a cake rise in the oven?', options: ['The flour melts', 'Baking powder gives off carbon dioxide bubbles', 'Water freezes inside', 'The eggs dissolve'], answer: 1 },
        { type: 'tf', prompt: 'A bicycle left by the sea in Saida rusts faster than one kept in a dry room.', answer: true },
        { type: 'match', prompt: 'Match each way of protecting iron with its example.', pairs: [['Painting', 'A metal gate'], ['Oiling', 'A bicycle chain'], ['Galvanising (zinc coating)', 'A water bucket or roof sheet']] },
        { type: 'mcq', prompt: 'Which is a chemical change?', options: ['Chopping onions', 'Ice melting in a drink', 'Burning gas in a cooker', 'Folding a paper plane'], answer: 2 },
      ],
    },
  ],
};
