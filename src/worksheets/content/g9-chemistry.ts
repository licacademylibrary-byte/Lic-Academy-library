import type { Unit } from '../types';

export const g9Chemistry: Unit = {
  id: 'g9-chem-acids-bases',
  grade: 9,
  subject: 'chemistry',
  title: 'Acids, Bases and pH',
  summary: 'Ions, acidic, basic and neutral solutions, the pH scale and indicators, neutralisation, and acids and bases in daily life.',
  lessons: [
    {
      id: 'ions',
      title: 'Ions',
      rules: [
        {
          title: 'What is an ion?',
          points: ['An *ion* is an atom (or group of atoms) that has *gained or lost electrons*, so it carries a charge.', 'An atom that *loses* electrons becomes a *positive ion (cation)*: Na → *Na⁺*.', 'An atom that *gains* electrons becomes a *negative ion (anion)*: Cl → *Cl⁻*.'],
        },
        {
          title: 'Important ions',
          points: ['*H⁺*: hydrogen ion (responsible for acidity).', '*OH⁻*: hydroxide ion (responsible for basicity).', 'Others: Na⁺ sodium, Ca²⁺ calcium, Cl⁻ chloride, Cu²⁺ copper(II).'],
          tip: 'Solutions conduct electricity because they contain ions that can move.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'An atom that loses 2 electrons becomes an ion with charge…', options: ['2−', '2+', '0', '1−'], answer: 1 },
        { type: 'sort', prompt: 'Positive ion or negative ion?', groups: ['Positive (cation)', 'Negative (anion)'], items: [['Na⁺', 0], ['Cl⁻', 1], ['Ca²⁺', 0], ['OH⁻', 1], ['H⁺', 0]] },
        { type: 'match', prompt: 'Match each ion with its name.', pairs: [['H⁺', 'Hydrogen ion'], ['OH⁻', 'Hydroxide ion'], ['Cl⁻', 'Chloride ion'], ['Na⁺', 'Sodium ion']] },
        { type: 'tf', prompt: 'Salt water conducts electricity because it contains ions.', answer: true },
        { type: 'mcq', prompt: 'A chlorine atom gains one electron. It becomes…', options: ['Cl⁺', 'Cl⁻', 'Cl₂', 'Cl²⁺'], answer: 1 },
      ],
    },
    {
      id: 'acid-base-neutral',
      title: 'Acidic, Basic and Neutral Solutions',
      rules: [
        {
          title: 'Three kinds of solution',
          points: ['*Acidic* solution: contains more H⁺ ions than OH⁻ ions (lemon juice, vinegar, hydrochloric acid).', '*Basic (alkaline)* solution: contains more OH⁻ ions than H⁺ ions (soap, bleach, sodium hydroxide).', '*Neutral* solution: equal amounts (pure water, salt water, sugar water).'],
        },
        {
          title: 'Properties',
          points: ['Acids taste *sour* and react with some metals (zinc, iron) giving *hydrogen gas*.', 'Bases feel *soapy* or slippery.'],
          tip: 'Never taste or touch laboratory chemicals to identify them: use an indicator.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Acidic, basic or neutral?', groups: ['Acidic', 'Basic', 'Neutral'], items: [['Lemon juice', 0], ['Soap solution', 1], ['Pure water', 2], ['Vinegar', 0], ['Bleach', 1], ['Sugar water', 2]] },
        { type: 'mcq', prompt: 'Which ion is in excess in an acidic solution?', options: ['OH⁻', 'H⁺', 'Na⁺', 'Cl⁻'], answer: 1 },
        { type: 'mcq', prompt: 'Zinc reacts with hydrochloric acid and gives off a gas. Which gas?', options: ['Oxygen', 'Hydrogen', 'Carbon dioxide', 'Nitrogen'], answer: 1 },
        { type: 'tf', prompt: 'Salt water is a neutral solution.', answer: true },
        { type: 'tf', prompt: 'It is safe to taste a laboratory solution to find out if it is acidic.', answer: false },
      ],
    },
    {
      id: 'ph-indicators',
      title: 'The pH Scale and Indicators',
      rules: [
        {
          title: 'pH scale (at 25 °C)',
          points: ['pH goes from *0 to 14*.', '*pH < 7*: acidic (the lower, the more acidic).', '*pH = 7*: neutral.', '*pH > 7*: basic (the higher, the more basic).'],
        },
        {
          title: 'Measuring pH',
          points: ['*pH paper* (universal indicator) changes colour; compare with the colour chart.', 'A *pH meter* gives a precise value.', 'Coloured indicators: e.g. *bromothymol blue* is yellow in acid, green in neutral, blue in base.'],
        },
        {
          title: 'Dilution',
          points: ['Adding water to an acid makes its pH *increase towards 7*; adding water to a base makes its pH *decrease towards 7*.'],
          tip: 'Safety rule: pour *acid into water*, never water into acid.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Acidic, neutral or basic?', groups: ['Acidic', 'Neutral', 'Basic'], items: [['pH = 2', 0], ['pH = 7', 1], ['pH = 12', 2], ['pH = 5.5', 0], ['pH = 9', 2]] },
        { type: 'order', prompt: 'Order from most acidic to most basic.', items: ['pH 1', 'pH 4', 'pH 7', 'pH 10', 'pH 13'] },
        { type: 'mcq', prompt: 'An acidic solution with pH 3 is diluted with water. Its pH…', options: ['decreases to 1', 'increases towards 7', 'becomes 14', 'stays exactly 3'], answer: 1 },
        { type: 'mcq', prompt: 'Bromothymol blue turns blue. The solution is…', options: ['acidic', 'neutral', 'basic'], answer: 2 },
        { type: 'num', prompt: 'What is the pH of pure water at 25 °C?', answer: 7 },
        { type: 'mcq', prompt: 'When diluting an acid, you should…', options: ['pour water into the acid', 'pour the acid slowly into water', 'heat the acid first', 'shake it in a closed bottle'], answer: 1 },
      ],
    },
    {
      id: 'neutralisation',
      title: 'Neutralisation',
      rules: [
        {
          title: 'The reaction',
          points: ['When an acid reacts with a base, the H⁺ and OH⁻ ions react to form *water*: *H⁺ + OH⁻ → H₂O*.', 'Acid + base → *salt + water*.'],
          examples: ['Hydrochloric acid + sodium hydroxide → sodium chloride + water', 'HCl + NaOH → NaCl + H₂O'],
        },
        {
          title: 'Following the reaction',
          points: ['Adding a base to an acid makes the pH *rise*; at *pH = 7* the solution is neutral.', 'The reaction releases *heat* (the mixture gets warmer).'],
        },
      ],
      questions: [
        { type: 'fill', prompt: 'H⁺ + OH⁻ → ___ (write the formula, e.g. H2O)', answers: ['H2O', 'H₂O', 'water'] },
        { type: 'mcq', prompt: 'Acid + base → ?', options: ['salt + water', 'oxygen + hydrogen', 'acid + water', 'carbon dioxide only'], answer: 0 },
        { type: 'mcq', prompt: 'Sodium hydroxide is slowly added to hydrochloric acid. The pH…', options: ['decreases', 'increases', 'stays the same', 'becomes 0'], answer: 1 },
        { type: 'mcq', prompt: 'The salt formed by HCl and NaOH is…', options: ['NaOH', 'NaCl', 'HCl', 'H₂O'], answer: 1 },
        { type: 'tf', prompt: 'A neutralisation reaction gives off heat.', answer: true },
        { type: 'num', prompt: 'At the exact neutralisation point (strong acid + strong base), what is the pH?', answer: 7 },
      ],
    },
    {
      id: 'daily-life',
      title: 'Acids and Bases in Daily Life',
      rules: [
        {
          title: 'Examples',
          points: ['*Stomach acid* (hydrochloric acid) helps digestion; too much causes heartburn, treated with *antacids* (bases).', 'A *bee sting* is acidic (soothe with a mild base like baking soda); *ant bites* and *nettle stings* contain *methanoic acid*, also soothed with a mild base.', '*Acid rain* (from burning fuel) damages buildings, forests and lakes.', 'Farmers add *lime* (a base) to soils that are too acidic.'],
        },
        {
          title: 'Safety',
          points: ['Concentrated acids and bases are *corrosive*: wear goggles and gloves.', 'Never mix bleach with acidic cleaners: a toxic gas is released.', 'Look for the hazard symbol on the label.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'An antacid tablet relieves heartburn because it is…', options: ['an acid', 'a base', 'neutral salt water', 'pure sugar'], answer: 1 },
        { type: 'mcq', prompt: 'A bee sting is acidic. Which helps?', options: ['Vinegar', 'Lemon juice', 'Baking soda (a mild base)', 'More acid'], answer: 2 },
        { type: 'mcq', prompt: 'Why do farmers spread lime on some fields?', options: ['To make the soil more acidic', 'To neutralise soil that is too acidic', 'To kill all plants', 'To add sugar'], answer: 1 },
        { type: 'tf', prompt: 'It is safe to mix bleach with acidic toilet cleaner.', answer: false, explain: 'It releases toxic chlorine gas.' },
        { type: 'match', prompt: 'Match each problem with its acid–base explanation.', pairs: [['Heartburn', 'Too much stomach acid'], ['Acid rain', 'Gases from burning fuel'], ['Ant bite', 'Methanoic acid, soothed with a mild base']] },
      ],
    },
  ],
};
