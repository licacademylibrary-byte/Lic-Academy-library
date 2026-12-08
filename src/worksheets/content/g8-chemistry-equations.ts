import type { Unit } from '../types';

export const g8ChemistryEquations: Unit = {
  id: 'g8-chem-equations',
  grade: 8,
  subject: 'chemistry',
  title: 'Conservation of Mass and Chemical Equations',
  summary: 'Reactants and products, Lavoisier’s law, counting atoms in formulas, and balancing simple chemical equations.',
  lessons: [
    {
      id: 'reactants-products',
      title: 'Reactants and Products',
      rules: [
        {
          title: 'Describing a reaction',
          points: [
            'The *reactants* are the substances used up; the *products* are the new substances formed.',
            'A *word equation* uses names: *reactants → products*. The arrow means “turn into”; the + sign means “and”.',
          ],
          examples: ['Iron + sulfur → iron sulfide', 'Methane + oxygen → carbon dioxide + water'],
        },
        {
          title: 'Symbol equations',
          points: [
            'A *chemical (symbol) equation* uses formulas instead of names.',
            'Optional *state symbols* show the physical state: *(s)* solid, *(l)* liquid, *(g)* gas, *(aq)* dissolved in water.',
          ],
          examples: ['C(s) + O₂(g) → CO₂(g)'],
          tip: 'Never write “=” in a chemical equation: use the arrow →.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'In the reaction magnesium + oxygen → magnesium oxide, the reactants are…', options: ['magnesium oxide only', 'magnesium and oxygen', 'oxygen and magnesium oxide', 'magnesium only'], answer: 1 },
        { type: 'sort', prompt: 'Zinc + hydrochloric acid → zinc chloride + hydrogen. Sort the substances.', groups: ['Reactant', 'Product'], items: [['Zinc', 0], ['Hydrochloric acid', 0], ['Zinc chloride', 1], ['Hydrogen', 1]] },
        { type: 'match', prompt: 'Match each state symbol with its meaning.', pairs: [['(s)', 'Solid'], ['(l)', 'Liquid'], ['(g)', 'Gas'], ['(aq)', 'Dissolved in water']] },
        { type: 'fill', prompt: 'In a chemical equation, the new substances formed are written to the right of the arrow and are called ___.', answers: ['products', 'the products'] },
        { type: 'tf', prompt: 'In the equation C + O₂ → CO₂, the arrow means “turns into”.', answer: true },
        { type: 'mcq', prompt: 'Lina heats iron and sulfur together and a black solid forms. Which word equation is correct?', options: ['Iron sulfide → iron + sulfur', 'Iron + sulfur → iron sulfide', 'Iron + iron sulfide → sulfur', 'Iron = sulfur'], answer: 1 },
      ],
    },
    {
      id: 'lavoisier',
      title: 'Lavoisier and the Conservation of Mass',
      rules: [
        {
          title: 'Lavoisier’s law',
          points: [
            'The French chemist *Antoine Lavoisier* (1743–1794) weighed reactants and products very carefully in *closed* vessels.',
            'He found: *the total mass of the reactants = the total mass of the products*.',
            'This is the *law of conservation of mass*.',
          ],
          examples: ['56 g of iron + 32 g of sulfur → *88 g* of iron sulfide.'],
        },
        {
          title: 'Why mass is conserved',
          points: [
            'In a reaction, atoms are *rearranged* into new molecules: *no atom is created or destroyed*.',
            'So the *number of atoms of each element* is the same before and after the reaction, and so is the mass.',
          ],
          examples: ['If 12 g of carbon gives 44 g of carbon dioxide, the oxygen used is 44 − 12 = *32 g*.'],
          tip: 'Use a closed container! In an open one, a gas can escape and the mass seems to change.',
        },
      ],
      questions: [
        { type: 'num', prompt: '6 g of carbon burns completely in 16 g of oxygen. What mass of carbon dioxide forms?', answer: 22, unit: 'g' },
        { type: 'num', prompt: 'Heating 100 g of limestone gives 56 g of lime (calcium oxide) and carbon dioxide only. What mass of carbon dioxide is produced?', answer: 44, unit: 'g' },
        { type: 'num', prompt: '48 g of magnesium burns and gives 80 g of magnesium oxide. What mass of oxygen reacted?', answer: 32, unit: 'g' },
        { type: 'mcq', prompt: 'Why is mass conserved in a chemical reaction?', options: ['Atoms are destroyed and new ones appear', 'Atoms are only rearranged; their number does not change', 'Gases have no mass', 'Molecules never change'], answer: 1 },
        { type: 'tf', prompt: 'Lavoisier did his experiments in closed vessels so that no gas could enter or escape.', answer: true },
        { type: 'mcq', prompt: 'Rami burns a candle on a balance in an open room. The reading goes down. Why?', options: ['Mass is destroyed by the flame', 'The products (carbon dioxide and water vapour) escape into the air', 'The candle becomes lighter because it is hot', 'Oxygen has no mass'], answer: 1, explain: 'Mass is conserved, but the gaseous products leave the balance.' },
      ],
    },
    {
      id: 'counting-atoms',
      title: 'Counting Atoms',
      rules: [
        {
          title: 'Subscripts and coefficients',
          points: [
            'A *subscript* (small number after a symbol) counts the atoms of that element in *one* molecule: H₂O has 2 H and 1 O.',
            'A *coefficient* (big number in front) counts the *molecules*: it multiplies *every* atom in the formula.',
          ],
          examples: ['2 H₂O → 4 H atoms and 2 O atoms.', '3 CO₂ → 3 C atoms and 6 O atoms.'],
        },
        {
          title: 'Brackets',
          points: ['A subscript after a *bracket* multiplies everything inside the bracket.'],
          examples: ['Ca(OH)₂ → 1 Ca, 2 O, 2 H.', '2 Ca(OH)₂ → 2 Ca, 4 O, 4 H.'],
          tip: 'Multiply: coefficient × subscript. In 4 NH₃ there are 4 × 3 = 12 H atoms.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'How many oxygen atoms are there in 3 O₂?', answer: 6 },
        { type: 'num', prompt: 'How many hydrogen atoms are there in 2 CH₄?', answer: 8 },
        { type: 'num', prompt: 'How many oxygen atoms are there in one formula unit of Mg(OH)₂?', answer: 2 },
        { type: 'num', prompt: 'How many atoms in total are there in 2 H₂O?', answer: 6, explain: '2 H₂O = 4 H + 2 O = 6 atoms.' },
        { type: 'mcq', prompt: 'In 5 CO₂, the number 5 tells us…', options: ['there are 5 carbon atoms in one molecule', 'there are 5 molecules of carbon dioxide', 'there are 5 oxygen atoms', 'the mass is 5 g'], answer: 1 },
        { type: 'match', prompt: 'Match each expression with the number of H atoms it contains.', pairs: [['H₂', '2'], ['NH₃', '3'], ['2 H₂O', '4'], ['3 H₂', '6']] },
        { type: 'tf', prompt: '2 O₂ and O₄ contain the same number of oxygen atoms, so they mean the same thing.', answer: false, explain: '2 O₂ is two oxygen molecules of 2 atoms each; changing the formula to O₄ would describe a different substance.' },
      ],
    },
    {
      id: 'balancing',
      title: 'Balancing Equations',
      rules: [
        {
          title: 'A balanced equation',
          points: [
            'An equation is *balanced* when each element has the *same number of atoms* on both sides of the arrow.',
            'To balance, change only the *coefficients* (numbers in front). *Never change the subscripts*: that would change the substance.',
          ],
        },
        {
          title: 'Method',
          points: ['1. Write the formulas.', '2. Count the atoms of each element on each side.', '3. Put coefficients in front to even out one element at a time.', '4. Check every element again.'],
          examples: [
            'H₂ + O₂ → H₂O: 2 O on the left, 1 on the right → H₂ + O₂ → *2* H₂O',
            'Now 4 H on the right, 2 on the left → *2* H₂ + O₂ → 2 H₂O ✔',
            '*2* Mg + O₂ → *2* MgO',
          ],
          tip: 'A coefficient of 1 is not written: O₂ means 1 O₂.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which equation is balanced?', options: ['H₂ + Cl₂ → HCl', 'H₂ + Cl₂ → 2 HCl', '2 H₂ + Cl₂ → HCl', 'H₂ + 2 Cl₂ → 2 HCl'], answer: 1 },
        { type: 'num', prompt: 'Balance: N₂ + 3 H₂ → ? NH₃. What is the missing coefficient?', answer: 2 },
        { type: 'num', prompt: 'Balance: ? Na + Cl₂ → 2 NaCl. What is the missing coefficient?', answer: 2 },
        { type: 'mcq', prompt: 'Karim wants to balance H₂ + O₂ → H₂O. Which step is NOT allowed?', options: ['Writing 2 in front of H₂O', 'Writing 2 in front of H₂', 'Changing H₂O into H₂O₂', 'Counting the atoms again'], answer: 2, explain: 'H₂O₂ is a different substance (hydrogen peroxide). Only coefficients may be changed.' },
        { type: 'num', prompt: 'Balance: 4 Al + ? O₂ → 2 Al₂O₃. What is the missing coefficient?', answer: 3, explain: 'Right side: 2 × 3 = 6 O atoms, so 3 O₂ on the left.' },
        { type: 'order', prompt: 'Put the steps for balancing an equation in order.', items: ['Write the correct formulas of reactants and products', 'Count the atoms of each element on both sides', 'Add coefficients one element at a time', 'Check that every element is balanced'] },
        { type: 'tf', prompt: 'The equation 2 Cu + O₂ → 2 CuO is balanced.', answer: true },
      ],
    },
    {
      id: 'using-equations',
      title: 'Reading Balanced Equations',
      rules: [
        {
          title: 'What an equation tells us',
          points: [
            'A balanced equation tells us *which* substances react and *how many* molecules of each take part.',
            'CH₄ + 2 O₂ → CO₂ + 2 H₂O means: *1* molecule of methane reacts with *2* molecules of oxygen to give *1* molecule of carbon dioxide and *2* molecules of water.',
          ],
        },
        {
          title: 'Checking with atoms and mass',
          points: ['Count each element on both sides to check the balance.', 'The masses of the reactants still add up to the mass of the products.'],
          examples: ['2 H₂ + O₂ → 2 H₂O: 4 g of hydrogen + 32 g of oxygen → *36 g* of water.', 'CH₄ + 2 O₂: left side has 1 C, 4 H, 4 O; right side CO₂ + 2 H₂O has 1 C, 4 H, 4 O ✔'],
          tip: 'Burning a fuel made of carbon and hydrogen always gives carbon dioxide and water when there is enough oxygen.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'In CH₄ + 2 O₂ → CO₂ + 2 H₂O, how many molecules of water are formed from 1 molecule of methane?', answer: 2 },
        { type: 'num', prompt: 'In 2 H₂ + O₂ → 2 H₂O, how many oxygen atoms are on the left side?', answer: 2 },
        { type: 'num', prompt: '2 g of hydrogen reacts completely with 16 g of oxygen to form water. What mass of water forms?', answer: 18, unit: 'g' },
        { type: 'mcq', prompt: 'Which word equation matches C + O₂ → CO₂?', options: ['Carbon + oxygen → carbon dioxide', 'Calcium + oxygen → calcium oxide', 'Carbon dioxide → carbon + oxygen', 'Copper + oxygen → copper oxide'], answer: 0 },
        { type: 'fill', prompt: 'In a balanced equation, the number of atoms of each ___ is the same on both sides.', answers: ['element', 'kind'] },
        { type: 'tf', prompt: 'In 2 CO + O₂ → 2 CO₂, there are 4 oxygen atoms on each side.', answer: true, explain: 'Left: 2 (in 2 CO) + 2 (in O₂) = 4. Right: 2 × 2 = 4.' },
      ],
    },
  ],
};
