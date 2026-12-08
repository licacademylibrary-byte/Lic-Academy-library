import type { Unit } from '../types';

export const g8ChemistryPeriodic: Unit = {
  id: 'g8-chem-periodic',
  grade: 8,
  subject: 'chemistry',
  title: 'The Periodic Table',
  summary: 'The first 20 elements, electron shells, groups and periods, metals and non-metals, and the families of the periodic table.',
  lessons: [
    {
      id: 'first-20-elements',
      title: 'Organising the Elements',
      rules: [
        {
          title: 'The periodic table',
          points: [
            'In 1869 the Russian chemist *Mendeleev* arranged the known elements in a table and left gaps for elements not yet discovered.',
            'Today the elements are placed in order of *increasing atomic number Z* (number of protons).',
            'A *row* is called a *period*; a *column* is called a *group*.',
          ],
        },
        {
          title: 'The first 20 elements',
          points: ['Learn them in order of Z:'],
          examples: [
            '1 H hydrogen · 2 He helium · 3 Li lithium · 4 Be beryllium · 5 B boron',
            '6 C carbon · 7 N nitrogen · 8 O oxygen · 9 F fluorine · 10 Ne neon',
            '11 Na sodium · 12 Mg magnesium · 13 Al aluminium · 14 Si silicon · 15 P phosphorus',
            '16 S sulfur · 17 Cl chlorine · 18 Ar argon · 19 K potassium · 20 Ca calcium',
          ],
          tip: 'Each element has one more proton than the element just before it.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'In the modern periodic table, the elements are arranged in order of increasing…', options: ['mass', 'atomic number Z', 'date of discovery', 'boiling point'], answer: 1 },
        { type: 'match', prompt: 'Match each atomic number with its element.', pairs: [['Z = 6', 'Carbon'], ['Z = 8', 'Oxygen'], ['Z = 11', 'Sodium'], ['Z = 17', 'Chlorine'], ['Z = 20', 'Calcium']] },
        { type: 'order', prompt: 'Put these elements in order of increasing atomic number.', items: ['Helium', 'Nitrogen', 'Neon', 'Aluminium', 'Potassium'] },
        { type: 'fill', prompt: 'A row of the periodic table is called a ___.', answers: ['period'] },
        { type: 'num', prompt: 'Magnesium has Z = 12. What is the atomic number of the element just after it in the table?', answer: 13 },
        { type: 'tf', prompt: 'Mendeleev left gaps in his table for elements that had not yet been discovered.', answer: true },
        { type: 'mcq', prompt: 'Which element has the symbol K?', options: ['Krypton', 'Calcium', 'Potassium', 'Carbon'], answer: 2, explain: 'K comes from kalium, the Latin name of potassium.' },
      ],
    },
    {
      id: 'electron-shells',
      title: 'Electron Shells',
      rules: [
        {
          title: 'Electrons are arranged in shells',
          points: [
            'The electrons of an atom are arranged in *shells* (energy levels) around the nucleus: K (1st), L (2nd), M (3rd), N (4th).',
            'The shells fill *from the inside out*.',
            'For the first 20 elements: the 1st shell holds up to *2* electrons, the 2nd up to *8*, the 3rd up to *8*, then the 4th shell begins.',
          ],
          figure: 'g8-chem-electron-shells',
        },
        {
          title: 'Writing the electron arrangement',
          points: ['Write the number of electrons in each shell, starting from the nucleus, separated by commas.', 'The electrons in the *last (outer) shell* are the *outer electrons* (valence electrons).'],
          examples: ['Carbon, Z = 6 → *2, 4*', 'Sodium, Z = 11 → *2, 8, 1*', 'Chlorine, Z = 17 → *2, 8, 7*', 'Calcium, Z = 20 → *2, 8, 8, 2*'],
          tip: 'Check: the numbers must add up to Z (a neutral atom has Z electrons).',
        },
      ],
      questions: [
        { type: 'label', prompt: 'The diagram shows a sodium atom. Name the numbered parts.', figure: 'g8-chem-electron-shells', labels: ['Nucleus', 'First shell', 'Second shell', 'Outer electron'], extra: ['Proton', 'Molecule'] },
        { type: 'num', prompt: 'Look at the diagram. How many electrons does this atom have in total?', figure: 'g8-chem-electron-shells', answer: 11 },
        { type: 'mcq', prompt: 'What is the electron arrangement of oxygen (Z = 8)?', options: ['2, 6', '8', '2, 2, 4', '6, 2'], answer: 0 },
        { type: 'mcq', prompt: 'Which electron arrangement is correct for magnesium (Z = 12)?', options: ['2, 10', '2, 8, 2', '8, 2, 2', '2, 2, 8'], answer: 1, explain: 'The second shell can hold only 8 electrons, so 2 go into the third shell.' },
        { type: 'num', prompt: 'How many outer electrons does an atom of phosphorus (Z = 15) have?', answer: 5, explain: 'Phosphorus: 2, 8, 5 → 5 outer electrons.' },
        { type: 'tf', prompt: 'The first shell can hold up to 8 electrons.', answer: false, explain: 'The first shell holds at most 2 electrons.' },
        { type: 'match', prompt: 'Match each element with its electron arrangement.', pairs: [['Lithium (Z = 3)', '2, 1'], ['Neon (Z = 10)', '2, 8'], ['Sulfur (Z = 16)', '2, 8, 6'], ['Potassium (Z = 19)', '2, 8, 8, 1']] },
      ],
    },
    {
      id: 'groups-periods',
      title: 'Groups and Periods',
      rules: [
        {
          title: 'Period number',
          points: ['All elements in the same *period* have the same *number of occupied shells*.', '*Period number = number of shells.*'],
          examples: ['Na (2, 8, 1) has 3 shells → period 3.'],
        },
        {
          title: 'Group number',
          points: [
            'For these elements, *group number = number of outer electrons* (groups 1 to 8).',
            'Exception: helium has only 2 electrons but is placed in group 8 with the other noble gases, because its shell is full.',
            'Elements in the *same group* have *similar chemical properties*, because they have the same number of outer electrons.',
          ],
          examples: ['Cl (2, 8, 7): 3 shells and 7 outer electrons → *period 3, group 7*.'],
          figure: 'g8-chem-periodic-grid',
          tip: 'Period ↔ shells (rows). Group ↔ outer electrons (columns).',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Silicon has the arrangement 2, 8, 4. In which period and group is it?', options: ['Period 4, group 3', 'Period 3, group 4', 'Period 2, group 8', 'Period 3, group 8'], answer: 1 },
        { type: 'num', prompt: 'An element is in period 2 and group 5. What is its atomic number Z?', answer: 7, explain: 'Period 2 → 2 shells; group 5 → 5 outer electrons: 2, 5 → Z = 7 (nitrogen).' },
        { type: 'tf', prompt: 'Lithium and sodium are in the same group, so they have similar chemical properties.', answer: true },
        { type: 'sort', prompt: 'Which period is each element in?', groups: ['Period 2', 'Period 3', 'Period 4'], items: [['Carbon', 0], ['Fluorine', 0], ['Aluminium', 1], ['Sulfur', 1], ['Calcium', 2], ['Potassium', 2]] },
        { type: 'fill', prompt: 'Elements in the same group have the same number of ___ electrons.', answers: ['outer', 'valence'] },
        { type: 'mcq', prompt: 'Which element is in the same group as oxygen?', figure: 'g8-chem-periodic-grid', options: ['Nitrogen', 'Fluorine', 'Sulfur', 'Neon'], answer: 2, explain: 'O (2, 6) and S (2, 8, 6) both have 6 outer electrons: group 6.' },
      ],
    },
    {
      id: 'metals-non-metals',
      title: 'Metals and Non-metals',
      rules: [
        {
          title: 'Where they are',
          points: [
            '*Metals* are on the *left* and in the middle of the table. Among the first 20: Li, Be, Na, Mg, Al, K, Ca.',
            '*Non-metals* are on the *right* (and hydrogen): H, He, C, N, O, F, Ne, P, S, Cl, Ar.',
            'Boron (B) and silicon (Si), on the border, are *semi-metals* (metalloids): they have some properties of each.',
          ],
        },
        {
          title: 'Properties',
          points: [
            'Metals: *shiny*, *good conductors* of heat and electricity, can be *hammered into shape*; almost all are solid at room temperature.',
            'Non-metals: usually *dull*, *poor conductors* (insulators), *brittle* when solid; many are gases (O₂, N₂, Cl₂).',
            'Metal atoms usually have *1, 2 or 3* outer electrons; non-metal atoms usually have *4 to 8*.',
          ],
          tip: 'Carbon in the form of graphite (pencil “lead”) is a non-metal that conducts electricity: an exception.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Metal or non-metal?', groups: ['Metal', 'Non-metal'], items: [['Magnesium', 0], ['Sulfur', 1], ['Potassium', 0], ['Nitrogen', 1], ['Aluminium', 0], ['Chlorine', 1], ['Neon', 1]] },
        { type: 'mcq', prompt: 'Which property belongs to a typical metal?', options: ['Brittle and dull', 'Good conductor of electricity', 'Gas at room temperature', 'Breaks when hammered'], answer: 1 },
        { type: 'mcq', prompt: 'Calcium has the arrangement 2, 8, 8, 2. It is probably…', options: ['a metal', 'a non-metal', 'a noble gas', 'a semi-metal'], answer: 0, explain: 'Atoms with 1, 2 or 3 outer electrons are usually metals.' },
        { type: 'tf', prompt: 'Non-metals are found on the left of the periodic table.', answer: false, explain: 'Metals are on the left; non-metals are on the right.' },
        { type: 'fill', prompt: 'Silicon, used in computer chips, is a ___-metal (metalloid).', answers: ['semi', 'semi-metal'] },
        { type: 'match', prompt: 'Match each element with a description.', pairs: [['Aluminium', 'Light metal used for cans and window frames'], ['Oxygen', 'Non-metal gas needed for breathing'], ['Sulfur', 'Yellow, brittle non-metal solid'], ['Silicon', 'Semi-metal used in solar cells']] },
      ],
    },
    {
      id: 'families',
      title: 'Alkali Metals, Halogens and Noble Gases',
      rules: [
        {
          title: 'Alkali metals (group 1)',
          points: [
            '*Lithium, sodium, potassium*: 1 outer electron.',
            'Soft metals (they can be cut with a knife) that react *quickly with water and air*; they are stored *under oil*.',
          ],
          tip: 'Hydrogen is placed above group 1 but it is a non-metal gas, not an alkali metal.',
        },
        {
          title: 'Halogens (group 7)',
          points: ['*Fluorine, chlorine*: 7 outer electrons.', 'Very reactive non-metals. Chlorine is used to *disinfect* drinking water and swimming pools.'],
        },
        {
          title: 'Noble gases (group 8)',
          points: [
            '*Helium, neon, argon*: their outer shell is *full* (2 for He, 8 for Ne and Ar).',
            'So they are *very unreactive* (inert) and exist as single atoms.',
          ],
          examples: ['Helium: balloons (very light, does not burn) · Neon: glowing advertising signs · Argon: inside light bulbs, so the filament does not burn.'],
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of this periodic table.', figure: 'g8-chem-periodic-grid', labels: ['A period', 'Alkali metals', 'Halogens', 'Noble gases'], extra: ['Semi-metals', 'Transition metals'] },
        { type: 'mcq', prompt: 'Why are noble gases very unreactive?', options: ['They are metals', 'Their outer shell is full', 'They have no electrons', 'They are very heavy'], answer: 1 },
        { type: 'sort', prompt: 'Which family does each element belong to?', groups: ['Alkali metals', 'Halogens', 'Noble gases'], items: [['Sodium', 0], ['Potassium', 0], ['Chlorine', 1], ['Fluorine', 1], ['Argon', 2], ['Helium', 2]] },
        { type: 'tf', prompt: 'Sodium is stored under oil because it reacts quickly with air and water.', answer: true },
        { type: 'match', prompt: 'Match each noble gas with a use.', pairs: [['Helium', 'Filling party balloons'], ['Neon', 'Glowing advertising signs'], ['Argon', 'Filling light bulbs']] },
        { type: 'mcq', prompt: 'Which element is used to disinfect swimming-pool water?', options: ['Neon', 'Chlorine', 'Potassium', 'Helium'], answer: 1 },
        { type: 'fill', prompt: 'The elements of group 1, such as lithium and sodium, are called the ___ metals.', answers: ['alkali'] },
      ],
    },
  ],
};
