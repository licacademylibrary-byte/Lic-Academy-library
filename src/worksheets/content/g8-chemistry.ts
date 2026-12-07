import type { Unit } from '../types';

export const g8Chemistry: Unit = {
  id: 'g8-chem-atoms',
  grade: 8,
  subject: 'chemistry',
  title: 'Atoms, Molecules and Chemical Reactions',
  summary: 'The structure of the atom, elements and their symbols, molecules and formulas, elements vs compounds, and chemical reactions.',
  lessons: [
    {
      id: 'atom',
      title: 'The Structure of the Atom',
      rules: [
        {
          title: 'Parts of the atom',
          points: ['Matter is made of tiny particles called *atoms*.', 'At the centre is a very small *nucleus* containing *protons* (positive, +) and *neutrons* (no charge).', '*Electrons* (negative, −) move around the nucleus in *shells* (energy levels).'],
        },
        {
          title: 'Atoms are neutral',
          points: ['An atom has *as many electrons as protons*, so its total charge is *zero*.', 'The *atomic number Z* is the number of protons.'],
          examples: ['Carbon: Z = 6 → 6 protons and *6 electrons*.'],
          tip: 'Almost all the mass of the atom is in the nucleus; electrons are extremely light.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of the atom.', figure: 'atom', labels: ['Nucleus', 'Electron', 'Electron shell'], extra: ['Molecule', 'Ion'] },
        { type: 'match', prompt: 'Match each particle with its charge.', pairs: [['Proton', 'Positive (+)'], ['Electron', 'Negative (−)'], ['Neutron', 'No charge']] },
        { type: 'num', prompt: 'Oxygen has Z = 8. How many electrons does a neutral oxygen atom have?', answer: 8 },
        { type: 'mcq', prompt: 'Where are the protons found?', options: ['Around the nucleus', 'In the nucleus', 'In the shells', 'Outside the atom'], answer: 1 },
        { type: 'tf', prompt: 'A neutral atom has more protons than electrons.', answer: false, explain: 'In a neutral atom the numbers are equal.' },
        { type: 'mcq', prompt: 'The atomic number Z gives the number of…', options: ['neutrons', 'protons', 'atoms in a molecule', 'shells'], answer: 1 },
      ],
    },
    {
      id: 'elements-symbols',
      title: 'Chemical Elements and Symbols',
      rules: [
        {
          title: 'Elements',
          points: ['A *chemical element* is a type of atom, defined by its atomic number Z.', 'About 118 elements are known; they are arranged in the *periodic table*.'],
        },
        {
          title: 'Symbols',
          points: ['Each element has a *symbol*: one capital letter, sometimes followed by a small letter.', 'Some symbols come from Latin names: Fe (ferrum, iron), Na (natrium, sodium), Cu (cuprum, copper).'],
          examples: ['H hydrogen · C carbon · O oxygen · N nitrogen · Cl chlorine · Ca calcium · Fe iron · Cu copper · Na sodium'],
          tip: 'Write *Co* (cobalt) and *CO* (carbon monoxide) carefully: the capital letters change the meaning.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each element with its symbol.', pairs: [['Iron', 'Fe'], ['Sodium', 'Na'], ['Copper', 'Cu'], ['Chlorine', 'Cl'], ['Nitrogen', 'N']] },
        { type: 'fill', prompt: 'The symbol of oxygen is ___.', answers: ['O'] },
        { type: 'fill', prompt: 'The symbol of calcium is ___.', answers: ['Ca'] },
        { type: 'mcq', prompt: 'Which symbol is written correctly?', options: ['CL', 'cl', 'Cl', 'cL'], answer: 2 },
        { type: 'tf', prompt: 'All atoms of the same element have the same number of protons.', answer: true },
        { type: 'mcq', prompt: 'The elements are arranged in the…', options: ['periodic table', 'food pyramid', 'water cycle', 'solar system'], answer: 0 },
      ],
    },
    {
      id: 'molecules-formulas',
      title: 'Molecules and Chemical Formulas',
      rules: [
        {
          title: 'Molecules',
          points: ['A *molecule* is a group of atoms joined together.', 'A *chemical formula* shows which atoms are in the molecule and how many of each (the *subscript* number).'],
          examples: ['H₂O: 2 hydrogen atoms + 1 oxygen atom (water).', 'CO₂: 1 carbon + 2 oxygen (carbon dioxide).', 'O₂: 2 oxygen atoms (oxygen gas).'],
        },
        {
          title: 'Counting atoms',
          points: ['A *coefficient* in front counts the molecules: *3 H₂O* = 3 molecules = 6 H atoms + 3 O atoms.'],
          examples: ['CH₄ (methane): 1 C + 4 H = *5 atoms*'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'How many atoms in total are in one molecule of CO₂?', answer: 3 },
        { type: 'num', prompt: 'How many hydrogen atoms are in one molecule of CH₄?', answer: 4 },
        { type: 'num', prompt: 'How many hydrogen atoms are in 3 H₂O?', answer: 6 },
        { type: 'match', prompt: 'Match each formula with its name.', pairs: [['H₂O', 'Water'], ['CO₂', 'Carbon dioxide'], ['O₂', 'Oxygen gas'], ['NaCl', 'Table salt']] },
        { type: 'mcq', prompt: 'The formula NH₃ contains…', options: ['1 N and 3 H', '3 N and 1 H', '1 N and 1 H', 'N, H and 3 O'], answer: 0 },
        { type: 'tf', prompt: 'In 2 O₂ there are 4 oxygen atoms.', answer: true },
      ],
    },
    {
      id: 'elements-compounds',
      title: 'Pure Elements and Compounds',
      rules: [
        {
          title: 'Two kinds of pure substance',
          points: ['A *simple substance (element)* is made of only *one kind* of atom: O₂, Fe, H₂, N₂.', 'A *compound* is made of *two or more different kinds* of atoms chemically joined: H₂O, CO₂, NaCl.'],
        },
        {
          title: 'Compound vs mixture',
          points: ['A compound has a *fixed* formula and *new properties* (water is very different from hydrogen and oxygen gases).', 'A mixture can have any proportions and each part keeps its properties.'],
          tip: 'Look at the formula: one symbol only → element; two or more different symbols → compound.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Simple substance or compound?', groups: ['Simple substance', 'Compound'], items: [['O₂', 0], ['H₂O', 1], ['Fe', 0], ['CO₂', 1], ['N₂', 0], ['NaCl', 1], ['C₆H₁₂O₆', 1]] },
        { type: 'mcq', prompt: 'Which is a compound?', options: ['H₂', 'Cu', 'CH₄', 'O₃'], answer: 2 },
        { type: 'tf', prompt: 'Ozone, O₃, is a compound because it has 3 atoms.', answer: false, explain: 'All three atoms are oxygen, so ozone is a simple substance.' },
        { type: 'num', prompt: 'How many different elements are in glucose, C₆H₁₂O₆?', answer: 3 },
        { type: 'mcq', prompt: 'Air is…', options: ['a compound', 'a simple substance', 'a mixture', 'an atom'], answer: 2 },
      ],
    },
    {
      id: 'reactions',
      title: 'Chemical Reactions',
      rules: [
        {
          title: 'Physical or chemical change?',
          points: ['In a *physical change* (melting, dissolving) no new substance forms.', 'In a *chemical reaction* the *reactants* disappear and *new substances*, the *products*, appear.', 'Signs: gas given off, colour change, heat or light, a new solid forms.'],
        },
        {
          title: 'Writing a reaction',
          points: ['*Reactants → products*.', 'Atoms are *rearranged*, not created or destroyed, so the *total mass is conserved* (Lavoisier).'],
          examples: ['Carbon + oxygen → carbon dioxide: C + O₂ → CO₂', '12 g of carbon burns with 32 g of oxygen → *44 g* of carbon dioxide.'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Physical change or chemical reaction?', groups: ['Physical change', 'Chemical reaction'], items: [['Ice melting', 0], ['Burning wood', 1], ['Sugar dissolving', 0], ['Iron rusting', 1], ['Cooking an egg', 1], ['Breaking glass', 0]] },
        { type: 'mcq', prompt: 'In C + O₂ → CO₂, the product is…', options: ['C', 'O₂', 'CO₂', 'C and O₂'], answer: 2 },
        { type: 'num', prompt: '24 g of magnesium reacts completely with 16 g of oxygen. What mass of magnesium oxide forms?', answer: 40, unit: 'g' },
        { type: 'tf', prompt: 'In a chemical reaction, atoms are destroyed.', answer: false, explain: 'Atoms are only rearranged; that is why mass is conserved.' },
        { type: 'mcq', prompt: 'Which is a sign of a chemical reaction?', options: ['Change of shape', 'A gas is given off and bubbles form', 'Change of state', 'Cutting into pieces'], answer: 1 },
        { type: 'fill', prompt: 'The substances at the start of a reaction are the ___.', answers: ['reactants'] },
      ],
    },
  ],
};
