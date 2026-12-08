import type { Unit } from '../types';

export const g9ChemistryHydrocarbons: Unit = {
  id: 'g9-chem-hydrocarbons',
  grade: 9,
  subject: 'chemistry',
  title: 'Hydrocarbons',
  summary: 'Organic chemistry, the alkanes from methane to butane, their formulas and models, petroleum and fractional distillation, and the combustion of alkanes.',
  lessons: [
    {
      id: 'organic-chemistry',
      title: 'Organic Chemistry',
      rules: [
        {
          title: 'The chemistry of carbon',
          points: [
            '*Organic chemistry* is the study of the compounds of *carbon*. They are found in living things, food, fuels and plastics.',
            'A few simple carbon compounds are treated as *inorganic*: carbon monoxide CO, carbon dioxide CO₂ and the carbonates (e.g. CaCO₃).',
            'A carbon atom (2, 4) always forms *4 covalent bonds*, and carbon atoms can join into long *chains* and *rings*.',
          ],
        },
        {
          title: 'Hydrocarbons',
          points: ['A *hydrocarbon* is a compound made of *carbon and hydrogen only*.'],
          examples: ['Hydrocarbons: CH₄, C₃H₈, C₈H₁₈', 'Organic but NOT hydrocarbons: ethanol C₂H₅OH, glucose C₆H₁₂O₆ (they contain oxygen)'],
          tip: 'A compound that contains any element other than C and H is not a hydrocarbon.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Organic or inorganic?', groups: ['Organic', 'Inorganic'], items: [['CH₄', 0], ['NaCl', 1], ['C₆H₁₂O₆', 0], ['CO₂', 1], ['C₂H₅OH', 0], ['H₂O', 1]] },
        { type: 'mcq', prompt: 'A hydrocarbon contains…', options: ['carbon and oxygen only', 'carbon and hydrogen only', 'hydrogen and oxygen only', 'carbon, hydrogen and oxygen'], answer: 1 },
        { type: 'num', prompt: 'How many covalent bonds does a carbon atom form?', answer: 4 },
        { type: 'tf', prompt: 'Ethanol, C₂H₅OH, is a hydrocarbon.', answer: false, explain: 'It contains oxygen, so it is organic but not a hydrocarbon.' },
        { type: 'sort', prompt: 'Hydrocarbon or not?', groups: ['Hydrocarbon', 'Not a hydrocarbon'], items: [['C₃H₈', 0], ['C₈H₁₈', 0], ['C₆H₁₂O₆', 1], ['CaCO₃', 1], ['C₂H₆', 0]] },
        { type: 'mcq', prompt: 'Why can carbon form so many different compounds?', options: ['Its atoms can join into long chains and rings', 'It is a metal', 'It forms only one bond', 'It is a noble gas'], answer: 0 },
      ],
    },
    {
      id: 'alkanes',
      title: 'The Alkanes',
      rules: [
        {
          title: 'The first four alkanes',
          points: [
            '*Alkanes* are hydrocarbons with *only single bonds* between carbon atoms: they are *saturated*.',
            'The name tells the number of carbon atoms: *meth-* 1, *eth-* 2, *prop-* 3, *but-* 4; the ending is *-ane*.',
          ],
          examples: ['Methane *CH₄* (natural gas)', 'Ethane *C₂H₆*', 'Propane *C₃H₈*', 'Butane *C₄H₁₀* (camping and kitchen gas cylinders)'],
        },
        {
          title: 'The general formula',
          points: ['All alkanes follow the general formula *CₙH₂ₙ₊₂* (n = number of carbon atoms).', 'At room temperature these four alkanes are *gases*; longer alkanes are liquids or solids.'],
          examples: ['n = 5 (pentane): H = 2 × 5 + 2 = 12 → *C₅H₁₂*'],
          tip: 'Each extra carbon adds CH₂ to the formula: CH₄ → C₂H₆ → C₃H₈ → C₄H₁₀.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each alkane with its formula.', pairs: [['Methane', 'CH₄'], ['Ethane', 'C₂H₆'], ['Propane', 'C₃H₈'], ['Butane', 'C₄H₁₀']] },
        { type: 'num', prompt: 'Using CₙH₂ₙ₊₂, how many hydrogen atoms does an alkane with 6 carbon atoms have?', answer: 14 },
        { type: 'fill', prompt: 'The alkane with 3 carbon atoms is called ___.', answers: ['propane'] },
        { type: 'mcq', prompt: 'Which formula is NOT an alkane?', options: ['C₂H₆', 'C₃H₈', 'C₂H₄', 'C₅H₁₂'], answer: 2, explain: 'For n = 2 an alkane has 2 × 2 + 2 = 6 H. C₂H₄ has only 4.' },
        { type: 'order', prompt: 'Put these alkanes in order of increasing number of carbon atoms.', items: ['Methane', 'Ethane', 'Propane', 'Butane'] },
        { type: 'tf', prompt: 'Alkanes contain only single bonds, so they are called saturated.', answer: true },
        { type: 'fill', prompt: 'Kitchen gas cylinders in Lebanon hold butane mixed with propane. Butane has the formula ___.', answers: ['C4H10', 'C₄H₁₀'] },
      ],
    },
    {
      id: 'formulas-models',
      title: 'Formulas and Models',
      rules: [
        {
          title: 'Three ways to write a formula',
          points: [
            '*Molecular formula*: the number of each atom: C₂H₆.',
            '*Structural (developed) formula*: shows *every bond* as a line.',
            '*Condensed formula*: groups the atoms around each carbon: CH₃–CH₃.',
          ],
          examples: ['Ethane, structural: H₃C–CH₃ drawn with all 6 C–H bonds and the C–C bond', 'Propane: CH₃–CH₂–CH₃', 'Butane: CH₃–CH₂–CH₂–CH₃'],
        },
        {
          title: 'Molecular models',
          points: [
            'In a *ball-and-stick* model, balls are atoms and sticks are bonds; carbon is usually *black* and hydrogen *white*.',
            'A *space-filling* model shows the real shape of the molecule, with atoms touching.',
            'Methane is not flat: its 4 bonds point to the corners of a *tetrahedron*.',
          ],
          tip: 'Count bonds in an alkane: every H makes 1 bond to C, and n carbon atoms in a chain make n − 1 C–C bonds.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which is the condensed formula of propane?', options: ['CH₃–CH₃', 'CH₃–CH₂–CH₃', 'CH₃–CH₂–CH₂–CH₃', 'CH₄'], answer: 1 },
        { type: 'num', prompt: 'How many covalent bonds are there in a molecule of ethane, C₂H₆ (C–H and C–C bonds together)?', answer: 7, explain: '6 C–H bonds + 1 C–C bond = 7.' },
        { type: 'num', prompt: 'How many C–C bonds are there in a butane molecule, C₄H₁₀?', answer: 3 },
        { type: 'match', prompt: 'Match each condensed formula with its molecular formula.', pairs: [['CH₃–CH₃', 'C₂H₆'], ['CH₃–CH₂–CH₃', 'C₃H₈'], ['CH₃–CH₂–CH₂–CH₃', 'C₄H₁₀']] },
        { type: 'mcq', prompt: 'A ball-and-stick model has 1 black ball and 4 white balls. Which molecule is it?', options: ['Ethane', 'Methane', 'Water', 'Ammonia'], answer: 1 },
        { type: 'tf', prompt: 'In a methane molecule, the four C–H bonds all lie flat in one plane.', answer: false, explain: 'They point to the corners of a tetrahedron, so the molecule is 3-D.' },
      ],
    },
    {
      id: 'petroleum',
      title: 'Petroleum and Fractional Distillation',
      rules: [
        {
          title: 'Crude oil',
          points: [
            '*Petroleum (crude oil)* is a thick dark liquid found underground. It is a *mixture* of many hydrocarbons.',
            'It formed over *millions of years* from the remains of tiny sea organisms buried under mud and rock: it is a *non-renewable* resource.',
            'To be useful it must be separated into *fractions* in a refinery.',
          ],
        },
        {
          title: 'Fractional distillation',
          points: [
            'Crude oil is heated until most of it *evaporates*. The vapour rises up a *fractionating column*, which is *hot at the bottom and cool at the top*.',
            'Each fraction *condenses* at the level where the temperature falls below its boiling point.',
            '*Small molecules* have *low boiling points* and rise to the *top*; *large molecules* stay near the *bottom*.',
          ],
          examples: ['Top → bottom: refinery gases (bottled gas) · petrol (car fuel) · kerosene (aircraft fuel) · diesel (lorries, generators) · bitumen (roads, roofs)'],
          figure: 'g9-chem-fractionating-column',
          tip: 'Fractional distillation is a physical separation based on boiling points: no new substances are made.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the fraction that leaves the column at each numbered outlet.', figure: 'g9-chem-fractionating-column', labels: ['Refinery gases', 'Petrol', 'Kerosene', 'Diesel', 'Bitumen'], extra: ['Coal', 'Water vapour'] },
        { type: 'mcq', prompt: 'Look at the diagram. Where do the fractions with the smallest molecules come out?', figure: 'g9-chem-fractionating-column', options: ['At outlet 1, the top', 'At outlet 3, the middle', 'At outlet 5, the bottom', 'They do not come out'], answer: 0 },
        { type: 'mcq', prompt: 'Fractional distillation separates the hydrocarbons in crude oil by their…', options: ['colour', 'boiling points', 'density only', 'smell'], answer: 1 },
        { type: 'match', prompt: 'Match each fraction with a use.', pairs: [['Refinery gases', 'Bottled gas for cooking'], ['Petrol', 'Car fuel'], ['Kerosene', 'Aircraft fuel'], ['Bitumen', 'Surfacing roads']] },
        { type: 'tf', prompt: 'Crude oil is a renewable resource because new oil forms every year.', answer: false, explain: 'It takes millions of years to form, so it will run out: it is non-renewable.' },
        { type: 'order', prompt: 'Put the steps of fractional distillation in order.', items: ['Crude oil is heated', 'The vapour enters the column and rises', 'The vapour cools as it rises', 'Each fraction condenses at its own level', 'The fractions are collected'] },
      ],
    },
    {
      id: 'combustion-alkanes',
      title: 'Combustion of Alkanes',
      rules: [
        {
          title: 'Complete combustion',
          points: [
            'With *plenty of oxygen*, an alkane burns with a blue flame and gives *carbon dioxide and water*, releasing a lot of *heat*.',
            'Alkane + oxygen → carbon dioxide + water',
          ],
          examples: ['CH₄ + 2O₂ → CO₂ + 2H₂O', 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O', '2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O'],
        },
        {
          title: 'Balancing tips and incomplete combustion',
          points: [
            'Balance *C first*, then *H*, then *O* last.',
            'With *too little oxygen*, combustion is *incomplete*: it gives a yellow, smoky flame, *soot* (carbon) and poisonous *carbon monoxide* CO.',
          ],
          tip: 'Every carbon atom becomes one CO₂ molecule, and every 2 hydrogen atoms become one H₂O molecule.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'What are the products of the complete combustion of propane?', options: ['Carbon monoxide and water', 'Carbon dioxide and water', 'Carbon and hydrogen', 'Carbon dioxide and hydrogen'], answer: 1 },
        { type: 'num', prompt: 'Balance: C₃H₈ + ? O₂ → 3CO₂ + 4H₂O. What number goes in front of O₂?', answer: 5, explain: 'Right side: 3 × 2 + 4 × 1 = 10 O atoms, so 5 O₂.' },
        { type: 'num', prompt: 'How many molecules of H₂O form when one molecule of ethane, C₂H₆, burns completely?', answer: 3, explain: '6 H atoms make 6 ÷ 2 = 3 H₂O.' },
        { type: 'num', prompt: 'How many molecules of CO₂ form when one molecule of butane, C₄H₁₀, burns completely?', answer: 4 },
        { type: 'sort', prompt: 'Complete or incomplete combustion?', groups: ['Complete', 'Incomplete'], items: [['Blue flame', 0], ['Soot forms', 1], ['Only CO₂ and water formed', 0], ['Carbon monoxide forms', 1], ['Yellow smoky flame', 1]] },
        { type: 'tf', prompt: 'Running a diesel generator in a closed room is dangerous because it can produce carbon monoxide.', answer: true },
      ],
    },
  ],
};
