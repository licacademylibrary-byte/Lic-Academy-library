import type { Unit } from '../types';

export const g8ChemistrySolutions: Unit = {
  id: 'g8-chem-solutions',
  grade: 8,
  subject: 'chemistry',
  title: 'Solutions',
  summary: 'Solute and solvent, solubility and temperature, saturated solutions, mass concentration in g/L, and dilution.',
  lessons: [
    {
      id: 'solute-solvent',
      title: 'Solute, Solvent and Solution',
      rules: [
        {
          title: 'The parts of a solution',
          points: [
            'A *solution* is a *homogeneous* mixture: the *solute* (the substance that dissolves) spreads evenly through the *solvent* (the substance that dissolves it).',
            'When the solvent is water, the solution is called an *aqueous solution*.',
            'A solute can be a *solid* (salt), a *liquid* (alcohol) or a *gas* (carbon dioxide in fizzy drinks).',
          ],
        },
        {
          title: 'Soluble or insoluble',
          points: [
            'A substance is *soluble* in a solvent if it dissolves in it, *insoluble* if it does not.',
            'Water dissolves many substances, but not all: *iodine* dissolves poorly in water but well in *alcohol*; *nail varnish* is removed with *acetone*, not water.',
          ],
          examples: ['Sea water: solute = salt (and other salts), solvent = water.', 'Tincture of iodine (for wounds): solute = iodine, solvent = alcohol.'],
          tip: 'Dissolving is not melting! Sugar dissolves in tea at 60 °C; it would only melt at about 186 °C.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'In each solution, identify the solute.', pairs: [['Sea water', 'Salt'], ['Fizzy drink', 'Carbon dioxide'], ['Tincture of iodine', 'Iodine'], ['Sweet tea', 'Sugar']] },
        { type: 'fill', prompt: 'A solution in which the solvent is water is called an ___ solution.', answers: ['aqueous'] },
        { type: 'sort', prompt: 'Soluble or insoluble in water?', groups: ['Soluble in water', 'Insoluble in water'], items: [['Table salt', 0], ['Sugar', 0], ['Sand', 1], ['Olive oil', 1], ['Instant coffee', 0], ['Chalk', 1]] },
        { type: 'mcq', prompt: 'Which solvent is used to remove nail varnish?', options: ['Water', 'Acetone', 'Vinegar', 'Milk'], answer: 1 },
        { type: 'tf', prompt: 'When sugar dissolves in water, the sugar melts.', answer: false, explain: 'Dissolving means the sugar particles spread out between water particles; melting needs a much higher temperature.' },
        { type: 'mcq', prompt: 'Which of these is a solution?', options: ['Muddy water', 'Salt water', 'Sand and water', 'Oil and water'], answer: 1, explain: 'Salt water is homogeneous; the others are heterogeneous mixtures.' },
      ],
    },
    {
      id: 'solubility',
      title: 'Solubility',
      rules: [
        {
          title: 'What is solubility?',
          points: [
            'The *solubility* of a solute is the *maximum mass* that can dissolve in *1 L* of solvent at a given temperature.',
            'It is written in *g/L*.',
          ],
          examples: ['Solubility of salt in water at 20 °C ≈ *360 g/L*.', 'Solubility of sugar in water at 20 °C ≈ *2000 g/L* (sugar is much more soluble than salt).'],
        },
        {
          title: 'Effect of temperature',
          points: [
            'For *most solids*, solubility *increases* when the temperature rises: more sugar dissolves in hot tea than in cold juice.',
            'For *gases*, solubility *decreases* when the temperature rises: a warm fizzy drink goes flat faster, and warm water holds less oxygen for fish.',
          ],
          tip: 'Stirring makes a solid dissolve *faster*, but it does *not* change the solubility (the maximum).',
        },
      ],
      questions: [
        { type: 'num', prompt: 'The solubility of a salt is 300 g/L at 20 °C. What is the maximum mass of this salt that dissolves in 2 L of water at 20 °C?', answer: 600, unit: 'g' },
        { type: 'num', prompt: 'The solubility of salt is 360 g/L. What is the maximum mass that dissolves in 0.5 L of water?', answer: 180, unit: 'g' },
        { type: 'mcq', prompt: 'A can of fizzy drink is left in the sun. When it is opened, it loses its gas quickly. This is because…', options: ['gases are more soluble in warm liquids', 'gases are less soluble in warm liquids', 'the sugar evaporates', 'the can is closed'], answer: 1 },
        { type: 'tf', prompt: 'Stirring increases the solubility of salt in water.', answer: false, explain: 'Stirring only makes it dissolve faster; the maximum mass that dissolves stays the same.' },
        { type: 'fill', prompt: 'Solubility is usually given in grams per ___ (g/L).', answers: ['litre', 'liter', 'L'] },
        { type: 'mcq', prompt: 'For most solids, when the temperature of the water increases, the solubility…', options: ['increases', 'decreases', 'stays the same', 'becomes zero'], answer: 0 },
      ],
    },
    {
      id: 'saturated',
      title: 'Saturated Solutions',
      rules: [
        {
          title: 'Saturated or not?',
          points: [
            'A solution is *saturated* when it contains the *maximum* mass of solute it can dissolve: no more solute can dissolve at that temperature.',
            'Any *extra* solute stays as a solid at the bottom (a *deposit*).',
            'A solution that can still dissolve more solute is *unsaturated*.',
          ],
          examples: ['Solubility of salt = 360 g/L. Lina puts 400 g of salt in 1 L of water: 360 g dissolve and *40 g* stay at the bottom.'],
        },
        {
          title: 'Crystals from a saturated solution',
          points: [
            'When a hot saturated solution *cools*, the solubility goes down, so some solute comes out as *crystals*.',
            'When water *evaporates* from a saturated solution, crystals form too: this is how *sea salt* is made in salt pans, for example at Anfeh in north Lebanon.',
          ],
          tip: 'Undissolved solid at the bottom (after good stirring) is the sign that a solution is saturated.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'The solubility of a substance is 200 g/L. Karim adds 250 g of it to 1 L of water and stirs well. What mass stays undissolved at the bottom?', answer: 50, unit: 'g' },
        { type: 'mcq', prompt: 'The solubility of salt is 360 g/L. Which solution is unsaturated?', options: ['400 g of salt in 1 L of water', '360 g of salt in 1 L of water', '100 g of salt in 1 L of water', '720 g of salt in 1 L of water'], answer: 2 },
        { type: 'tf', prompt: 'If solid remains at the bottom after good stirring, the solution is saturated.', answer: true },
        { type: 'mcq', prompt: 'A hot saturated solution of copper sulfate is left to cool. What happens?', options: ['Nothing', 'Crystals form', 'The solution boils', 'More solid dissolves'], answer: 1, explain: 'Cooling lowers the solubility, so the extra solute comes out as crystals.' },
        { type: 'fill', prompt: 'A solution that can still dissolve more solute is called ___.', answers: ['unsaturated'] },
        { type: 'order', prompt: 'Put the steps of making sea salt in a salt pan in order.', items: ['Sea water is let into a shallow pan', 'The sun and wind evaporate the water', 'The solution becomes saturated', 'Salt crystals form and are collected'] },
      ],
    },
    {
      id: 'mass-concentration',
      title: 'Mass Concentration',
      rules: [
        {
          title: 'The formula',
          points: [
            'The *mass concentration* of a solution tells how much solute is dissolved in each litre of solution.',
            '*C = m / V*, where m = mass of solute (g), V = volume of solution (L), C in *g/L*.',
            'So *m = C × V* and *V = m / C*.',
          ],
          examples: ['20 g of sugar in 0.5 L of solution: C = 20 / 0.5 = *40 g/L*.', 'How much salt in 2 L of a 9 g/L solution? m = 9 × 2 = *18 g*.'],
        },
        {
          title: 'Units',
          points: ['The volume must be in *litres*: 1 L = 1000 mL, so 250 mL = 0.25 L.'],
          examples: ['5 g of salt in 250 mL: C = 5 / 0.25 = *20 g/L*.'],
          tip: 'Do not confuse concentration (g/L, the amount per litre of solution) with solubility (the maximum possible).',
        },
      ],
      questions: [
        { type: 'num', prompt: '30 g of sugar is dissolved to make 0.5 L of solution. What is the mass concentration?', answer: 60, unit: 'g/L' },
        { type: 'num', prompt: 'A saline solution for the eyes has a concentration of 9 g/L. What mass of salt is in 0.5 L of it?', answer: 4.5, unit: 'g' },
        { type: 'num', prompt: '4 g of salt is dissolved to make 200 mL of solution. What is the concentration?', answer: 20, unit: 'g/L', explain: '200 mL = 0.2 L, so C = 4 / 0.2 = 20 g/L.' },
        { type: 'num', prompt: 'What volume of a 50 g/L sugar solution contains 10 g of sugar?', answer: 0.2, unit: 'L' },
        { type: 'mcq', prompt: 'Which solution is the most concentrated?', options: ['10 g in 1 L', '10 g in 0.5 L', '20 g in 2 L', '5 g in 1 L'], answer: 1, explain: '10 / 0.5 = 20 g/L; the others are 10, 10 and 5 g/L.' },
        { type: 'fill', prompt: 'C = m / V. If m is in grams and V in litres, C is in ___.', answers: ['g/L', 'g / L', 'grams per litre', 'grams per liter'] },
      ],
    },
    {
      id: 'dilution',
      title: 'Dilution',
      rules: [
        {
          title: 'What is dilution?',
          points: [
            'To *dilute* a solution, we *add solvent* (water).',
            'The *mass of solute stays the same*, the *volume increases*, so the *concentration decreases*.',
          ],
          examples: ['Concentrated juice syrup + water → a drink that is less sweet.'],
        },
        {
          title: 'Calculating',
          points: [
            'Mass of solute before = mass of solute after: *C₁ × V₁ = C₂ × V₂*.',
            'The *dilution factor* = V₂ / V₁ = C₁ / C₂. Adding water to make the volume *10 times* bigger makes the concentration *10 times* smaller.',
          ],
          examples: ['100 mL of a 40 g/L solution is diluted to 400 mL: C₂ = 40 × 100 / 400 = *10 g/L* (dilution factor 4).'],
          tip: 'V₂ is the *final* volume, not the volume of water added. 100 mL + 300 mL of water → V₂ = 400 mL.',
        },
      ],
      questions: [
        { type: 'num', prompt: '50 mL of a 60 g/L solution is diluted with water to a final volume of 150 mL. What is the new concentration?', answer: 20, unit: 'g/L' },
        { type: 'num', prompt: 'A 100 g/L solution is diluted 5 times. What is the new concentration?', answer: 20, unit: 'g/L' },
        { type: 'num', prompt: 'Lina adds 200 mL of water to 100 mL of a 30 g/L sugar solution. What is the new concentration?', answer: 10, unit: 'g/L', explain: 'Final volume = 300 mL (3 times bigger), so C = 30 / 3 = 10 g/L.' },
        { type: 'mcq', prompt: 'When a solution is diluted, the mass of solute…', options: ['increases', 'decreases', 'stays the same', 'becomes zero'], answer: 2 },
        { type: 'tf', prompt: 'Diluting a solution decreases its concentration.', answer: true },
        { type: 'sort', prompt: 'What happens during a dilution?', groups: ['Increases', 'Stays the same', 'Decreases'], items: [['Volume of the solution', 0], ['Mass of solute', 1], ['Concentration', 2], ['Mass of water', 0]] },
      ],
    },
  ],
};
