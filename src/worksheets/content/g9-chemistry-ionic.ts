import type { Unit } from '../types';

export const g9ChemistryIonic: Unit = {
  id: 'g9-chem-ionic',
  grade: 9,
  subject: 'chemistry',
  title: 'Ionic Compounds',
  summary: 'Forming ions from atoms, writing the formulas of ionic compounds, common polyatomic ions, naming ionic compounds, and their properties.',
  lessons: [
    {
      id: 'forming-ions',
      title: 'Forming Ions from Atoms',
      rules: [
        {
          title: 'Metals lose, non-metals gain',
          points: [
            '*Metal* atoms *lose* their outer electrons and form *positive ions*.',
            '*Non-metal* atoms *gain* electrons to complete their octet and form *negative ions*.',
            'The charge of the ion depends on the *group* of the element.',
          ],
          examples: ['Group 1 → 1+ (Na⁺, K⁺) · Group 2 → 2+ (Mg²⁺, Ca²⁺) · Group 3 → 3+ (Al³⁺)', 'Group 5 → 3− (N³⁻) · Group 6 → 2− (O²⁻, S²⁻) · Group 7 → 1− (F⁻, Cl⁻)'],
        },
        {
          title: 'Counting particles in an ion',
          points: [
            'The number of *protons does not change* when an ion forms; only the electrons change.',
            'Charge = number of protons − number of electrons.',
          ],
          examples: ['Mg (Z = 12): 12 protons, 12 electrons → Mg²⁺: 12 protons, *10* electrons (2, 8)', 'O (Z = 8): 8 protons, 8 electrons → O²⁻: 8 protons, *10* electrons (2, 8)'],
          tip: 'A positive ion has FEWER electrons than protons, not more protons.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each element with the ion it forms.', pairs: [['Potassium (group 1)', 'K⁺'], ['Calcium (group 2)', 'Ca²⁺'], ['Aluminium (group 3)', 'Al³⁺'], ['Sulfur (group 6)', 'S²⁻'], ['Fluorine (group 7)', 'F⁻']] },
        { type: 'num', prompt: 'Aluminium has Z = 13. How many electrons does the ion Al³⁺ have?', answer: 10 },
        { type: 'num', prompt: 'Chlorine has Z = 17. How many electrons does the ion Cl⁻ have?', answer: 18 },
        { type: 'tf', prompt: 'When a sodium atom becomes Na⁺, it gains a proton.', answer: false, explain: 'The number of protons never changes. Na loses one electron.' },
        { type: 'mcq', prompt: 'An ion has 12 protons and 10 electrons. Its charge is…', options: ['2−', '2+', '10+', '12+'], answer: 1 },
        { type: 'sort', prompt: 'Does the atom lose or gain electrons to form an ion?', groups: ['Loses electrons', 'Gains electrons'], items: [['Lithium', 0], ['Oxygen', 1], ['Magnesium', 0], ['Chlorine', 1], ['Nitrogen', 1], ['Calcium', 0]] },
      ],
    },
    {
      id: 'ionic-formulas',
      title: 'Writing Formulas of Ionic Compounds',
      rules: [
        {
          title: 'Total charge is zero',
          points: [
            'An ionic compound is *neutral*: the positive charges must balance the negative charges.',
            'Write the *metal ion first*, then the non-metal ion, and do not show the charges in the final formula.',
          ],
          examples: ['Na⁺ and Cl⁻ → 1 of each → *NaCl*', 'Mg²⁺ and Cl⁻ → 1 Mg²⁺ for 2 Cl⁻ → *MgCl₂*', 'Ca²⁺ and O²⁻ → *CaO*'],
        },
        {
          title: 'The criss-cross method',
          points: ['Swap the *numbers* of the charges and write them as subscripts; then simplify if possible.'],
          examples: ['Al³⁺ and O²⁻ → Al₂O₃', 'Na⁺ and O²⁻ → Na₂O', 'Al³⁺ and Cl⁻ → AlCl₃', 'Mg²⁺ and O²⁻ → Mg₂O₂ → simplify → *MgO*'],
          tip: 'Check: in Al₂O₃, 2 × (3+) = 6+ and 3 × (2−) = 6−. Total = 0.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'What is the formula of the compound of Mg²⁺ and Cl⁻?', options: ['MgCl', 'MgCl₂', 'Mg₂Cl', 'Mg₂Cl₂'], answer: 1 },
        { type: 'fill', prompt: 'Sodium ions (Na⁺) and oxide ions (O²⁻) form the compound ___.', answers: ['Na2O', 'Na₂O'] },
        { type: 'match', prompt: 'Match each pair of ions with the formula of their compound.', pairs: [['K⁺ and Cl⁻', 'KCl'], ['Ca²⁺ and Cl⁻', 'CaCl₂'], ['Al³⁺ and O²⁻', 'Al₂O₃'], ['Al³⁺ and Cl⁻', 'AlCl₃']] },
        { type: 'num', prompt: 'How many oxide ions (O²⁻) are needed to balance 2 aluminium ions (Al³⁺)?', answer: 3 },
        { type: 'tf', prompt: 'The formula of calcium oxide (Ca²⁺ and O²⁻) is Ca₂O₂.', answer: false, explain: 'The ratio 2 : 2 simplifies to 1 : 1, so the formula is CaO.' },
        { type: 'mcq', prompt: 'Lithium forms Li⁺ and nitrogen forms N³⁻. The formula of lithium nitride is…', options: ['LiN', 'LiN₃', 'Li₃N', 'Li₃N₃'], answer: 2, explain: '3 × (1+) balances 1 × (3−).' },
      ],
    },
    {
      id: 'polyatomic-ions',
      title: 'Polyatomic Ions',
      rules: [
        {
          title: 'Ions made of several atoms',
          points: ['A *polyatomic ion* is a group of atoms joined by covalent bonds that carries an overall charge. Learn these:'],
          examples: ['*OH⁻* hydroxide · *NO₃⁻* nitrate', '*SO₄²⁻* sulfate · *CO₃²⁻* carbonate', '*PO₄³⁻* phosphate · *NH₄⁺* ammonium (the only positive one here)'],
        },
        {
          title: 'Formulas with brackets',
          points: [
            'Balance the charges as before. If you need *more than one* polyatomic ion, put it in *brackets*.',
            'A subscript after a bracket multiplies *every atom* inside the bracket.',
          ],
          examples: ['Na⁺ and OH⁻ → *NaOH*', 'Ca²⁺ and OH⁻ → *Ca(OH)₂*', 'NH₄⁺ and SO₄²⁻ → *(NH₄)₂SO₄*', 'Mg(NO₃)₂ contains 1 Mg, 2 N and 6 O'],
          tip: 'Never change the formula inside a polyatomic ion: CO₃²⁻ is always CO₃.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each polyatomic ion with its name.', pairs: [['OH⁻', 'Hydroxide'], ['NO₃⁻', 'Nitrate'], ['SO₄²⁻', 'Sulfate'], ['CO₃²⁻', 'Carbonate'], ['NH₄⁺', 'Ammonium']] },
        { type: 'mcq', prompt: 'What is the formula of calcium hydroxide (Ca²⁺ and OH⁻)?', options: ['CaOH', 'CaOH₂', 'Ca(OH)₂', 'Ca₂OH'], answer: 2, explain: 'CaOH₂ would mean only one O and two H. The brackets show two whole OH⁻ ions.' },
        { type: 'num', prompt: 'How many oxygen atoms are there in one formula unit of Mg(NO₃)₂?', answer: 6 },
        { type: 'fill', prompt: 'Sodium ions (Na⁺) and carbonate ions (CO₃²⁻) form ___.', answers: ['Na2CO3', 'Na₂CO₃'] },
        { type: 'num', prompt: 'How many hydrogen atoms are there in (NH₄)₂SO₄?', answer: 8 },
        { type: 'tf', prompt: 'The ammonium ion NH₄⁺ is a positive ion even though it contains no metal.', answer: true },
      ],
    },
    {
      id: 'naming',
      title: 'Naming Ionic Compounds',
      rules: [
        {
          title: 'Metal first, then the negative ion',
          points: [
            'Name the *positive ion* (the metal or ammonium) first, then the *negative ion*.',
            'A simple negative ion takes the ending *-ide*: chloride, oxide, sulfide, nitride, fluoride.',
            'Most ions containing oxygen end in *-ate*: nitrate, sulfate, carbonate, phosphate.',
          ],
          examples: ['NaCl → sodium chloride', 'MgO → magnesium oxide', 'CaCO₃ → calcium carbonate', 'NH₄NO₃ → ammonium nitrate'],
        },
        {
          title: 'Metals with more than one ion',
          points: ['Some metals (iron, copper) form more than one ion. A *Roman numeral* in brackets gives the charge.'],
          examples: ['Cu²⁺ → copper(II): CuCl₂ is copper(II) chloride', 'Fe³⁺ → iron(III): Fe₂O₃ is iron(III) oxide (rust)', 'Fe²⁺ → iron(II): FeSO₄ is iron(II) sulfate'],
          tip: 'Hydroxide (OH⁻) ends in -ide even though it is a polyatomic ion.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each formula with its name.', pairs: [['KBr', 'Potassium bromide'], ['CaS', 'Calcium sulfide'], ['Na₂SO₄', 'Sodium sulfate'], ['CaCO₃', 'Calcium carbonate']] },
        { type: 'fill', prompt: 'The compound MgCl₂ is called magnesium ___.', answers: ['chloride'] },
        { type: 'mcq', prompt: 'What is the name of Fe₂O₃?', options: ['Iron(II) oxide', 'Iron(III) oxide', 'Iron oxate', 'Diiron trioxide sulfate'], answer: 1, explain: '3 O²⁻ = 6−, shared by 2 Fe, so each iron is Fe³⁺: iron(III).' },
        { type: 'mcq', prompt: 'Which is the formula of ammonium chloride?', options: ['NH₄Cl', 'NH₃Cl', 'AmCl', '(NH₄)₂Cl'], answer: 0 },
        { type: 'tf', prompt: 'In the name "copper(II) sulfate", the (II) means the copper ion has a 2+ charge.', answer: true },
        { type: 'sort', prompt: 'Which ending does the negative ion take?', groups: ['-ide', '-ate'], items: [['Cl⁻', 0], ['NO₃⁻', 1], ['O²⁻', 0], ['SO₄²⁻', 1], ['S²⁻', 0], ['PO₄³⁻', 1]] },
      ],
    },
    {
      id: 'properties',
      title: 'Properties of Ionic Compounds',
      rules: [
        {
          title: 'A giant lattice',
          points: [
            'In a solid ionic compound, millions of positive and negative ions are packed in a regular *crystal lattice*.',
            'The strong attractions in all directions need a lot of energy to break: ionic compounds have *high melting points* and are *solids* at room temperature.',
            'They are *hard but brittle*: a sharp blow shifts a layer of ions, ions with the same charge come face to face and *repel*, and the crystal shatters.',
          ],
          examples: ['Sodium chloride melts at 801 °C; magnesium oxide at about 2850 °C.'],
        },
        {
          title: 'Dissolving and conducting',
          points: [
            'Many ionic compounds *dissolve in water* (table salt, copper sulfate); some do not (calcium carbonate).',
            'They conduct electricity when *molten* or *dissolved in water*, because the ions can *move*.',
            'As *solids* they do *not* conduct: the ions are held in place.',
          ],
          tip: 'In an ionic compound it is ions, not electrons, that carry the current.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Does sodium chloride conduct electricity?', groups: ['Conducts', 'Does not conduct'], items: [['Solid salt crystals', 1], ['Molten salt', 0], ['Salt dissolved in water', 0], ['Dry salt powder', 1]] },
        { type: 'mcq', prompt: 'Why does solid sodium chloride not conduct electricity?', options: ['It has no ions', 'Its ions cannot move', 'It is a metal', 'It contains only electrons'], answer: 1 },
        { type: 'mcq', prompt: 'Why do ionic compounds have high melting points?', options: ['The attractions between the ions are strong', 'Their molecules are very light', 'They contain water', 'They have no electrons'], answer: 0 },
        { type: 'tf', prompt: 'Ionic compounds are usually solids at room temperature.', answer: true },
        { type: 'tf', prompt: 'All ionic compounds dissolve easily in water.', answer: false, explain: 'Many do, but some, like calcium carbonate (limestone), are insoluble.' },
        { type: 'match', prompt: 'Match each property with its explanation.', pairs: [['High melting point', 'Strong attractions between ions'], ['Conducts when molten', 'Ions are free to move'], ['Brittle', 'Layers of ions shift and repel']] },
      ],
    },
  ],
};
