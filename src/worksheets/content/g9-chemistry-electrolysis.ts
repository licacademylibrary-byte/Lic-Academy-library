import type { Unit } from '../types';

export const g9ChemistryElectrolysis: Unit = {
  id: 'g9-chem-electrolysis',
  grade: 9,
  subject: 'chemistry',
  title: 'Electricity and Chemistry',
  summary: 'Solutions that conduct electricity, the electrolysis of copper(II) chloride and of water, electroplating, and batteries and how to recycle them.',
  lessons: [
    {
      id: 'conducting-solutions',
      title: 'Solutions That Conduct',
      rules: [
        {
          title: 'Testing a solution',
          points: [
            'Put two electrodes in the liquid and connect them in a circuit with a battery and a lamp (or an ammeter).',
            'If the lamp lights, the liquid *conducts*: it is an *electrolyte*.',
            'If it stays off, the liquid is a *non-electrolyte*.',
          ],
        },
        {
          title: 'Why some solutions conduct',
          points: [
            'Solutions of *ionic compounds*, *acids* and *bases* contain ions that can *move*: they conduct.',
            'Solutions of *molecular* substances (sugar, ethanol) contain no free ions: they do not conduct.',
            'In the *metal wires* the current is carried by *electrons*; in the *solution* it is carried by *ions*.',
          ],
          examples: ['Conduct: salt water, copper(II) sulfate solution, vinegar, sodium hydroxide solution', 'Do not conduct: sugar water, ethanol, distilled water (almost none)'],
          tip: 'Tap water and sea water conduct because of the dissolved salts; pure (distilled) water hardly conducts at all.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Electrolyte or non-electrolyte?', groups: ['Electrolyte (conducts)', 'Non-electrolyte'], items: [['Salt water', 0], ['Sugar water', 1], ['Vinegar', 0], ['Ethanol', 1], ['Copper(II) sulfate solution', 0], ['Sodium hydroxide solution', 0]] },
        { type: 'mcq', prompt: 'What carries the electric current inside a salt solution?', options: ['Electrons', 'Moving ions', 'Protons', 'Water molecules'], answer: 1 },
        { type: 'fill', prompt: 'A liquid that conducts electricity because it contains moving ions is called an ___.', answers: ['electrolyte'] },
        { type: 'tf', prompt: 'Sugar water conducts electricity well.', answer: false, explain: 'Sugar is made of molecules, not ions, so its solution has no ions to carry the current.' },
        { type: 'mcq', prompt: 'Rami adds salt little by little to distilled water in the test circuit. The lamp…', options: ['stays off', 'starts to glow and gets brighter', 'gets dimmer', 'explodes'], answer: 1 },
        { type: 'tf', prompt: 'In the connecting wires of the circuit, the current is carried by electrons.', answer: true },
      ],
    },
    {
      id: 'copper-chloride',
      title: 'Electrolysis of Copper(II) Chloride',
      rules: [
        {
          title: 'What is electrolysis?',
          points: [
            '*Electrolysis* is the *decomposition* of an electrolyte by an electric current.',
            'The electrode joined to the *+* terminal is the *anode*; the electrode joined to the *−* terminal is the *cathode*.',
            '*Positive ions* (cations) move to the *cathode*; *negative ions* (anions) move to the *anode*.',
          ],
          figure: 'g9-chem-copper-chloride-cell',
        },
        {
          title: 'Copper(II) chloride solution, CuCl₂',
          points: [
            'At the *cathode (−)*: Cu²⁺ ions gain electrons → a pink-brown layer of *copper* forms: Cu²⁺ + 2e⁻ → Cu.',
            'At the *anode (+)*: Cl⁻ ions lose electrons → bubbles of *chlorine gas*: 2Cl⁻ → Cl₂ + 2e⁻.',
            'Overall: *CuCl₂ → Cu + Cl₂*. The blue-green colour of the solution slowly *fades*.',
          ],
          tip: 'Test for chlorine: it has a sharp smell and bleaches damp blue litmus paper (it turns red, then white). Chlorine is toxic: work in a well-ventilated room.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of this electrolysis cell.', figure: 'g9-chem-copper-chloride-cell', labels: ['Anode (+)', 'Cathode (−)', 'Copper(II) chloride solution', 'Battery'], extra: ['Lamp', 'Thermometer'] },
        { type: 'mcq', prompt: 'Look at the diagram. What is the brown layer on electrode 2?', figure: 'g9-chem-copper-chloride-cell', options: ['Chlorine', 'Copper', 'Rust', 'Carbon'], answer: 1 },
        { type: 'mcq', prompt: 'Look at the diagram. Which gas forms the bubbles at electrode 1?', figure: 'g9-chem-copper-chloride-cell', options: ['Hydrogen', 'Oxygen', 'Chlorine', 'Carbon dioxide'], answer: 2, explain: 'Electrode 1 is the anode (+): the negative Cl⁻ ions move there and form chlorine gas.' },
        { type: 'match', prompt: 'Match each word with its meaning.', pairs: [['Anode', 'Electrode joined to the + terminal'], ['Cathode', 'Electrode joined to the − terminal'], ['Cation', 'Positive ion'], ['Anion', 'Negative ion']] },
        { type: 'tf', prompt: 'Cu²⁺ ions are attracted to the cathode because they are positive.', answer: true },
        { type: 'fill', prompt: 'CuCl₂ → Cu + ___ (write the formula)', answers: ['Cl2', 'Cl₂'] },
        { type: 'mcq', prompt: 'Why does the blue colour of the solution fade during the electrolysis?', options: ['The Cu²⁺ ions are used up', 'Water is added', 'The solution gets colder', 'The chloride ions turn blue'], answer: 0 },
      ],
    },
    {
      id: 'electrolysis-water',
      title: 'Electrolysis of Water',
      rules: [
        {
          title: 'Decomposing water',
          points: [
            'Pure water hardly conducts, so a little *sodium sulfate* (or dilute sulfuric acid) is added.',
            'The gases are collected in two test tubes over the electrodes.',
            '*Hydrogen* forms at the *cathode (−)*; *oxygen* forms at the *anode (+)*.',
          ],
          examples: ['2H₂O → 2H₂ + O₂', 'Volume of hydrogen = *2 ×* volume of oxygen'],
        },
        {
          title: 'Testing the gases',
          points: ['*Hydrogen*: a lit splint gives a *squeaky pop*.', '*Oxygen*: a *glowing splint relights*.'],
          tip: 'The 2 : 1 ratio comes from the formula H₂O: two hydrogen atoms for one oxygen atom.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which gas is collected at the cathode during the electrolysis of water?', options: ['Oxygen', 'Hydrogen', 'Chlorine', 'Nitrogen'], answer: 1 },
        { type: 'num', prompt: 'Lina collects 30 mL of hydrogen. What volume of oxygen is collected at the same time?', answer: 15, unit: 'mL', explain: 'Hydrogen : oxygen = 2 : 1, so 30 ÷ 2 = 15 mL.' },
        { type: 'match', prompt: 'Match each gas with its test.', pairs: [['Hydrogen', 'Squeaky pop with a lit splint'], ['Oxygen', 'Relights a glowing splint'], ['Chlorine', 'Bleaches damp litmus paper']] },
        { type: 'mcq', prompt: 'Why is a little sodium sulfate added to the water?', options: ['To make the water conduct', 'To colour the gases', 'To cool the water', 'To produce chlorine'], answer: 0 },
        { type: 'fill', prompt: '2H₂O → 2H₂ + ___ (write the formula)', answers: ['O2', 'O₂'] },
        { type: 'tf', prompt: 'In the electrolysis of water, the volume of oxygen is twice the volume of hydrogen.', answer: false, explain: 'It is the other way round: there is twice as much hydrogen.' },
      ],
    },
    {
      id: 'electroplating',
      title: 'Electroplating',
      rules: [
        {
          title: 'Coating a metal with another metal',
          points: [
            '*Electroplating* uses electrolysis to cover an object with a thin layer of metal.',
            'The *object* to be plated is the *cathode (−)*.',
            'The *anode (+)* is made of the *plating metal*.',
            'The *electrolyte* contains *ions of the plating metal*.',
          ],
          examples: ['Copper plating a key: cathode = key, anode = copper, electrolyte = copper(II) sulfate solution'],
        },
        {
          title: 'Why plate objects?',
          points: ['To make them look *attractive* (silver or gold plated jewellery, cutlery).', 'To *protect against corrosion* (chromium on taps and bicycle parts, tin on steel food cans).'],
          tip: 'During copper plating the copper anode slowly dissolves and gets thinner, while the copper layer on the cathode grows.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Karim wants to plate a steel spoon with silver. The spoon must be…', options: ['the anode', 'the cathode', 'the electrolyte', 'outside the solution'], answer: 1 },
        { type: 'match', prompt: 'Copper plating an iron key: match each part with what it is made of.', pairs: [['Cathode', 'The iron key'], ['Anode', 'A copper plate'], ['Electrolyte', 'Copper(II) sulfate solution']] },
        { type: 'sort', prompt: 'Main reason for plating: appearance or protection?', groups: ['Appearance', 'Protection against corrosion'], items: [['Gold-plated ring', 0], ['Chromium-plated tap', 1], ['Tin-plated food can', 1], ['Silver-plated cup', 0]] },
        { type: 'tf', prompt: 'In copper plating, the copper anode gets thinner over time.', answer: true },
        { type: 'mcq', prompt: 'Which electrolyte would you use to plate an object with copper?', options: ['Sugar solution', 'Copper(II) sulfate solution', 'Sodium chloride solution', 'Distilled water'], answer: 1, explain: 'The electrolyte must contain ions of the plating metal: Cu²⁺.' },
        { type: 'order', prompt: 'Put the steps of electroplating a key in order.', items: ['Clean the key', 'Connect the key to the − terminal', 'Dip the key and the metal anode in the electrolyte', 'Switch on the current', 'Remove the plated key and rinse it'] },
      ],
    },
    {
      id: 'batteries',
      title: 'Batteries and Recycling',
      rules: [
        {
          title: 'Chemical energy into electricity',
          points: [
            'A *battery* (cell) changes *chemical energy* into *electrical energy* through a chemical reaction.',
            'It contains two different electrode materials and an electrolyte.',
            'Some are *single-use* (zinc–carbon, alkaline); others are *rechargeable* (lithium-ion in phones, lead–acid in cars).',
          ],
          examples: ['Electrolysis: electrical energy → chemical change', 'Battery: chemical change → electrical energy'],
        },
        {
          title: 'Used batteries and the environment',
          points: [
            'Batteries contain *toxic or valuable metals*: lead, mercury, cadmium, nickel, lithium, zinc.',
            'Thrown in the rubbish, they leak these metals into *soil and groundwater*.',
            'Take used batteries to a *collection point* for *recycling*: the metals are recovered and reused.',
          ],
          tip: 'Never burn batteries or throw them into a fire: they can explode.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A battery changes…', options: ['electrical energy into chemical energy', 'chemical energy into electrical energy', 'heat into light', 'sound into electricity'], answer: 1 },
        { type: 'sort', prompt: 'Single-use or rechargeable?', groups: ['Single-use', 'Rechargeable'], items: [['Zinc–carbon cell', 0], ['Lithium-ion phone battery', 1], ['Alkaline cell', 0], ['Lead–acid car battery', 1]] },
        { type: 'tf', prompt: 'It is safe to throw used batteries in the household rubbish.', answer: false, explain: 'Their toxic metals can leak into soil and water. Take them to a collection point.' },
        { type: 'mcq', prompt: 'Which metal found in some batteries is very toxic?', options: ['Mercury', 'Gold', 'Aluminium', 'Sodium'], answer: 0 },
        { type: 'match', prompt: 'Match each process with its energy change.', pairs: [['Electrolysis', 'Electrical → chemical'], ['Discharging a battery', 'Chemical → electrical'], ['A glowing lamp', 'Electrical → light and heat']] },
        { type: 'fill', prompt: 'Taking used batteries to a collection point so their metals can be recovered is called ___.', answers: ['recycling'] },
      ],
    },
  ],
};
