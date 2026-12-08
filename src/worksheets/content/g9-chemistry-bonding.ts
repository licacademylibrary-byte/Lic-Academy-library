import type { Unit } from '../types';

export const g9ChemistryBonding: Unit = {
  id: 'g9-chem-bonding',
  grade: 9,
  subject: 'chemistry',
  title: 'Chemical Bonding',
  summary: 'Why atoms bond (the octet and duet rules), covalent bonds, Lewis structures of H₂, Cl₂, H₂O, NH₃, CH₄ and CO₂, and ionic bonds.',
  lessons: [
    {
      id: 'why-atoms-bond',
      title: 'Why Atoms Bond',
      rules: [
        {
          title: 'Stable noble gases',
          points: [
            'The *noble gases* (helium, neon, argon) hardly react: their *outer shell is full*.',
            'Helium has *2* outer electrons; neon and argon have *8* outer electrons.',
            'Other atoms react and form *chemical bonds* so that they get the same stable arrangement as the nearest noble gas.',
          ],
          examples: ['He: 2 · Ne: 2, 8 · Ar: 2, 8, 8'],
        },
        {
          title: 'The octet and duet rules',
          points: [
            '*Octet rule*: an atom tends to gain, lose or share electrons until it has *8 electrons* in its outer shell.',
            '*Duet rule*: hydrogen (and very small atoms near helium) tends to have *2 electrons* in its only shell, like helium.',
            'Atoms do this in two main ways: by *sharing* electrons (covalent bond) or by *transferring* electrons (ionic bond).',
          ],
          tip: 'The duet rule is for hydrogen: a hydrogen atom never needs 8 electrons.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Why do noble gases hardly react?', options: ['Their outer shell is full', 'They have no electrons', 'They are metals', 'Their nucleus has no protons'], answer: 0 },
        { type: 'fill', prompt: 'The rule that says atoms tend to get 8 outer electrons is the ___ rule.', answers: ['octet'] },
        { type: 'num', prompt: 'According to the duet rule, how many electrons does a hydrogen atom want in its shell?', answer: 2 },
        { type: 'tf', prompt: 'Chlorine (2, 8, 7) needs one more electron to complete its octet.', answer: true },
        { type: 'num', prompt: 'Oxygen has the arrangement 2, 6. How many more electrons does it need to complete its octet?', answer: 2 },
        { type: 'match', prompt: 'Match each noble gas with its electron arrangement.', pairs: [['Helium', '2'], ['Neon', '2, 8'], ['Argon', '2, 8, 8']] },
        { type: 'mcq', prompt: 'Which pair names the two main ways atoms complete their outer shell?', options: ['Melting and boiling', 'Sharing and transferring electrons', 'Gaining and losing protons', 'Dissolving and filtering'], answer: 1, explain: 'Bonds involve electrons only; the protons in the nucleus never change in a chemical reaction.' },
      ],
    },
    {
      id: 'covalent-bonds',
      title: 'Covalent Bonds',
      rules: [
        {
          title: 'Sharing electrons',
          points: [
            'A *covalent bond* is a *shared pair of electrons* between two atoms; each atom gives one electron to the pair.',
            'Covalent bonds form between *non-metal atoms* (H, C, N, O, Cl…).',
            'A group of atoms joined by covalent bonds is a *molecule*.',
          ],
          examples: ['H· + ·H → H–H (one shared pair = one single bond)'],
        },
        {
          title: 'How many bonds?',
          points: [
            'An atom usually forms as many covalent bonds as the number of electrons it is *missing* from its outer shell.',
            'One shared pair = *single bond* (–); two shared pairs = *double bond* (=).',
          ],
          examples: ['H (1 electron, needs 1 more) → *1 bond*', 'Cl (2, 8, 7) → *1 bond*', 'O (2, 6) → *2 bonds*', 'N (2, 5) → *3 bonds*', 'C (2, 4) → *4 bonds*'],
          tip: 'Count only the outer electrons: 8 − (outer electrons) gives the number of bonds for C, N, O and Cl.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A covalent bond is…', options: ['a shared pair of electrons', 'a transferred proton', 'the attraction between two nuclei only', 'a lost neutron'], answer: 0 },
        { type: 'match', prompt: 'Match each atom with the number of covalent bonds it usually forms.', pairs: [['H', '1'], ['O', '2'], ['N', '3'], ['C', '4']] },
        { type: 'num', prompt: 'Nitrogen has 5 outer electrons. How many covalent bonds does it usually form?', answer: 3 },
        { type: 'tf', prompt: 'Covalent bonds usually form between a metal and a non-metal.', answer: false, explain: 'Covalent bonds form between non-metals. A metal and a non-metal usually form an ionic bond.' },
        { type: 'fill', prompt: 'Two shared pairs of electrons between the same two atoms form a ___ bond.', answers: ['double'] },
        { type: 'num', prompt: 'How many electrons are in one single covalent bond?', answer: 2, explain: 'A bond is a shared PAIR: one electron from each atom.' },
      ],
    },
    {
      id: 'lewis-h2-cl2-h2o',
      title: 'Lewis Structures: H₂, Cl₂ and H₂O',
      rules: [
        {
          title: 'Drawing a Lewis structure',
          points: [
            'A *Lewis structure* shows the *outer electrons* of each atom in a molecule.',
            'A *bonding pair* (shared pair) is drawn as a line or as two dots between the atoms.',
            'A *lone pair* (non-bonding pair) belongs to one atom only and is drawn as two dots or a short line on that atom.',
            'In a *dot-and-cross diagram*, the electrons of one atom are dots and those of the other atom are crosses.',
          ],
        },
        {
          title: 'Three simple molecules',
          points: ['Check every atom: H has *2* electrons around it, the others have *8*.'],
          examples: [
            '*H₂*: H–H → 1 bonding pair, 0 lone pairs',
            '*Cl₂*: Cl–Cl, each Cl also has 3 lone pairs → 1 bonding pair, 6 lone pairs in all',
            '*H₂O*: H–O–H, O also has 2 lone pairs → 2 bonding pairs, 2 lone pairs',
          ],
          figure: 'g9-chem-water-dot-cross',
          tip: 'Lone pairs count towards the octet: in H₂O, oxygen has 2 bonding pairs + 2 lone pairs = 8 electrons.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'The diagram shows a water molecule. Name the numbered parts.', figure: 'g9-chem-water-dot-cross', labels: ['Lone pair', 'Oxygen atom', 'Hydrogen atom', 'Bonding (shared) pair'], extra: ['Nucleus', 'Double bond'] },
        { type: 'num', prompt: 'Look at the diagram. How many electrons in total surround the oxygen atom (bonding and lone pairs)?', figure: 'g9-chem-water-dot-cross', answer: 8 },
        { type: 'num', prompt: 'How many lone pairs are there in a Cl₂ molecule altogether?', answer: 6, explain: 'Each Cl has 7 outer electrons: 1 is used in the bond, 6 make 3 lone pairs. 2 atoms × 3 = 6.' },
        { type: 'mcq', prompt: 'Which is the correct line structure of a water molecule?', options: ['H–H–O', 'H–O–H', 'H=O=H', 'O–H=H'], answer: 1 },
        { type: 'tf', prompt: 'In H₂, each hydrogen atom has 2 electrons around it, like helium.', answer: true },
        { type: 'sort', prompt: 'Does the molecule have lone pairs or not?', groups: ['Has lone pairs', 'No lone pairs'], items: [['H₂O', 0], ['Cl₂', 0], ['H₂', 1], ['HCl', 0]] },
      ],
    },
    {
      id: 'lewis-nh3-ch4-co2',
      title: 'Lewis Structures: NH₃, CH₄ and CO₂',
      rules: [
        {
          title: 'Ammonia and methane',
          points: [
            '*NH₃* (ammonia): N forms *3 single bonds* with 3 H atoms and keeps *1 lone pair*.',
            '*CH₄* (methane): C forms *4 single bonds* with 4 H atoms and has *no lone pair*.',
          ],
          examples: ['NH₃: 3 bonding pairs + 1 lone pair = 8 electrons around N', 'CH₄: 4 bonding pairs = 8 electrons around C'],
        },
        {
          title: 'Carbon dioxide',
          points: [
            '*CO₂*: carbon needs 4 bonds, each oxygen needs 2, so C makes a *double bond* with each O: *O=C=O*.',
            'Each oxygen keeps *2 lone pairs*; carbon has none.',
          ],
          examples: ['CO₂: 4 bonding pairs (2 double bonds) and 4 lone pairs in all'],
          tip: 'O–C–O with single bonds is wrong: carbon would make only 2 bonds instead of 4, so double bonds are needed.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each molecule with its line structure.', pairs: [['CO₂', 'O=C=O'], ['H₂', 'H–H'], ['Cl₂', 'Cl–Cl'], ['HCl', 'H–Cl']] },
        { type: 'num', prompt: 'How many lone pairs does the nitrogen atom have in NH₃?', answer: 1 },
        { type: 'num', prompt: 'How many bonding pairs are there in a methane molecule, CH₄?', answer: 4 },
        { type: 'mcq', prompt: 'What kind of bonds join the carbon atom to the oxygen atoms in CO₂?', options: ['Two single bonds', 'Two double bonds', 'One triple bond and one single bond', 'Ionic bonds'], answer: 1 },
        { type: 'sort', prompt: 'How many lone pairs does the CENTRAL atom have?', groups: ['None', 'One', 'Two'], items: [['C in CH₄', 0], ['N in NH₃', 1], ['O in H₂O', 2], ['C in CO₂', 0]] },
        { type: 'num', prompt: 'How many lone pairs are there in a CO₂ molecule altogether?', answer: 4, explain: 'Each O has 6 outer electrons: 2 are shared in the double bond and 4 remain as 2 lone pairs. 2 O × 2 = 4.' },
        { type: 'tf', prompt: 'Every atom in NH₃, CH₄ and CO₂ obeys the octet rule, except hydrogen, which obeys the duet rule.', answer: true },
      ],
    },
    {
      id: 'ionic-bonds',
      title: 'Ionic Bonds',
      rules: [
        {
          title: 'Transferring electrons',
          points: [
            'When a *metal* reacts with a *non-metal*, the metal atom *gives* its outer electrons to the non-metal atom.',
            'The metal becomes a *positive ion*, the non-metal becomes a *negative ion*; both now have a full outer shell.',
            'The strong *electrostatic attraction* between opposite ions is the *ionic bond*.',
          ],
          examples: ['Na (2, 8, 1) → Na⁺ (2, 8) + e⁻', 'Cl (2, 8, 7) + e⁻ → Cl⁻ (2, 8, 8)', 'Na⁺ and Cl⁻ attract: sodium chloride, NaCl'],
        },
        {
          title: 'Covalent or ionic?',
          points: ['Non-metal + non-metal → *covalent* (shared electrons, molecules).', 'Metal + non-metal → *ionic* (transferred electrons, ions).'],
          examples: ['MgO: Mg gives 2 electrons to O → Mg²⁺ and O²⁻', 'H₂O, CH₄, CO₂: covalent'],
          tip: 'In an ionic bond no electrons are shared: they move completely from the metal to the non-metal.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Covalent or ionic bonding?', groups: ['Covalent', 'Ionic'], items: [['H₂O', 0], ['NaCl', 1], ['CH₄', 0], ['MgO', 1], ['NH₃', 0], ['KCl', 1]] },
        { type: 'mcq', prompt: 'In sodium chloride, the sodium atom…', options: ['shares one electron with chlorine', 'gives one electron to chlorine', 'gains one electron from chlorine', 'gives one proton to chlorine'], answer: 1 },
        { type: 'mcq', prompt: 'An ionic bond is…', options: ['a shared pair of electrons', 'the attraction between oppositely charged ions', 'the attraction between two neutral atoms', 'a bond between two metal atoms only'], answer: 1 },
        { type: 'num', prompt: 'Magnesium (2, 8, 2) reacts with oxygen. How many electrons does each magnesium atom give away?', answer: 2 },
        { type: 'tf', prompt: 'After forming Na⁺, sodium has the same electron arrangement as neon (2, 8).', answer: true },
        { type: 'order', prompt: 'Put the steps of forming sodium chloride in order.', items: ['A sodium atom loses its outer electron', 'A chlorine atom gains this electron', 'Na⁺ and Cl⁻ ions are formed', 'The opposite ions attract each other'] },
      ],
    },
  ],
};
