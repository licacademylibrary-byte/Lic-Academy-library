import type { Unit } from '../types';

export const g7ChemistryAir: Unit = {
  id: 'g7-chem-air',
  grade: 7,
  subject: 'chemistry',
  title: 'Air',
  summary: 'Air is matter: its mass and volume, its composition, tests for oxygen and carbon dioxide, uses of its gases, and air pollution.',
  lessons: [
    {
      id: 'air-is-matter',
      title: 'Air Is Matter',
      rules: [
        {
          title: 'Air has volume',
          points: [
            'Air is invisible, but it *takes up space*: it has a *volume*.',
            'Air fills every “empty” container: an “empty” bottle is really full of air.',
          ],
          examples: ['Push an upside-down glass straight down into water: water does not fill it, because the glass is full of air. A tissue stuck at the bottom stays dry.', 'Bubbles come out when you push an “empty” bottle into water: air is pushed out.'],
        },
        {
          title: 'Air has mass',
          points: [
            'Air is made of particles, so it has a *mass*.',
            'A ball weighs *more* after it is pumped up with air.',
            '*1 L of air* has a mass of about *1.2 g* (at room temperature).',
          ],
          tip: 'Air is a *mixture of gases*, not a single substance.',
        },
      ],
      questions: [
        { type: 'tf', prompt: 'An “empty” bottle is really full of air.', answer: true },
        { type: 'mcq', prompt: 'Rami pumps more air into a football and weighs it again. Its mass…', options: ['increases', 'decreases', 'stays the same', 'becomes zero'], answer: 0, explain: 'Air has mass, so adding air makes the ball heavier.' },
        { type: 'mcq', prompt: 'An upside-down glass with a tissue at the bottom is pushed straight down into water. The tissue stays dry because…', options: ['water cannot touch paper', 'the glass is full of air that takes up space', 'the water is too cold', 'the glass is closed'], answer: 1 },
        { type: 'num', prompt: '1 L of air has a mass of about 1.2 g. What is the mass of 10 L of air?', answer: 12, unit: 'g' },
        { type: 'fill', prompt: 'Air takes up space, so we say it has a ___.', answers: ['volume'] },
        { type: 'tf', prompt: 'Air is a pure substance.', answer: false, explain: 'Air is a mixture of several gases.' },
      ],
    },
    {
      id: 'composition-of-air',
      title: 'The Composition of Air',
      rules: [
        {
          title: 'The gases in clean, dry air (by volume)',
          points: [
            '*Nitrogen*: about *78 %* (almost 4/5).',
            '*Oxygen*: about *21 %* (about 1/5).',
            '*Other gases*: about *1 %*, mostly *argon*, with only about *0.04 % carbon dioxide*.',
          ],
          examples: ['In 100 L of air there are about 78 L of nitrogen and 21 L of oxygen.', 'In 500 L of air: oxygen ≈ 21 × 5 = 105 L.'],
        },
        {
          title: 'Other things in air',
          points: ['Air also contains a *variable* amount of *water vapour*, and sometimes dust and pollutants.'],
          tip: 'The most abundant gas in air is *nitrogen*, not oxygen!',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which gas makes up most of the air?', options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Water vapour'], answer: 1 },
        { type: 'match', prompt: 'Match each gas with its percentage in air.', pairs: [['Nitrogen', 'About 78 %'], ['Oxygen', 'About 21 %'], ['Argon', 'Nearly 1 %'], ['Carbon dioxide', 'About 0.04 %']] },
        { type: 'num', prompt: 'A classroom contains 200 000 L of air. About how many litres of oxygen does it contain? (oxygen = 21 %)', answer: 42000, unit: 'L' },
        { type: 'num', prompt: 'How many litres of nitrogen are there in 100 L of air?', answer: 78, unit: 'L' },
        { type: 'tf', prompt: 'Oxygen makes up about one fifth of the air.', answer: true },
        { type: 'order', prompt: 'Order these gases from the most abundant in air to the least.', items: ['Nitrogen', 'Oxygen', 'Argon', 'Carbon dioxide'] },
      ],
    },
    {
      id: 'testing-gases',
      title: 'Testing for Oxygen and Carbon Dioxide',
      rules: [
        {
          title: 'Test for oxygen',
          points: ['Put a *glowing splint* (a wooden stick with a red glowing end, no flame) into the gas.', 'If the splint *relights* (bursts into flame), the gas is *oxygen*.'],
          examples: ['Oxygen *supports combustion*: things burn much more brightly in pure oxygen than in air.'],
        },
        {
          title: 'Test for carbon dioxide',
          points: ['Bubble the gas through *limewater* (a clear, colourless solution).', 'If the limewater turns *milky (cloudy white)*, the gas is *carbon dioxide*.'],
          examples: ['Breathe out through a straw into limewater: it turns milky, because exhaled air contains more carbon dioxide than inhaled air.'],
          tip: 'A *burning* splint going *out* is NOT a test for carbon dioxide: nitrogen also puts out a flame. Always use limewater.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each test with the gas it shows.', pairs: [['A glowing splint relights', 'Oxygen'], ['Limewater turns milky', 'Carbon dioxide']] },
        { type: 'mcq', prompt: 'Lina bubbles a gas through limewater and it turns milky. The gas is…', options: ['oxygen', 'nitrogen', 'carbon dioxide', 'water vapour'], answer: 2 },
        { type: 'fill', prompt: 'A glowing splint ___ in oxygen.', answers: ['relights', 'reignites', 'bursts into flame'] },
        { type: 'tf', prompt: 'If a burning splint goes out in a gas, the gas must be carbon dioxide.', answer: false, explain: 'Other gases, such as nitrogen, also put out a flame. Only limewater turning milky proves carbon dioxide.' },
        { type: 'order', prompt: 'Put the steps of the oxygen test in order.', items: ['Light a wooden splint', 'Blow out the flame so the tip still glows', 'Put the glowing splint into the test tube of gas', 'Observe whether the splint relights'] },
        { type: 'mcq', prompt: 'Karim breathes out through a straw into limewater. What does he observe?', options: ['The limewater turns blue', 'The limewater turns milky', 'Nothing changes', 'The limewater catches fire'], answer: 1 },
      ],
    },
    {
      id: 'uses-of-gases',
      title: 'Uses of the Gases in Air',
      rules: [
        {
          title: 'Oxygen',
          points: ['Needed for *breathing* (respiration) and for *burning* (combustion).', 'Oxygen cylinders are used in *hospitals*, by *divers* and by *mountain climbers*; also in *welding* torches.'],
        },
        {
          title: 'Nitrogen and argon',
          points: [
            '*Nitrogen* is not very reactive: it fills *crisp packets* to keep food fresh, and is used to make *fertilisers*. Liquid nitrogen (−196 °C) is used to *freeze* things very quickly.',
            '*Argon* is used in some *light bulbs* and in welding, because it does not react.',
          ],
        },
        {
          title: 'Carbon dioxide',
          points: ['Used by green plants for *photosynthesis*.', 'Makes the bubbles in *fizzy drinks*, and is used in some *fire extinguishers*.'],
          tip: 'Crisp packets are filled with nitrogen, not oxygen: oxygen would make the food go stale faster.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each use with the gas.', pairs: [['Patients in hospital with breathing problems', 'Oxygen'], ['Keeping crisps fresh in the packet', 'Nitrogen'], ['Bubbles in fizzy drinks', 'Carbon dioxide'], ['Filling some light bulbs', 'Argon']] },
        { type: 'mcq', prompt: 'Which gas do green plants take from the air for photosynthesis?', options: ['Nitrogen', 'Oxygen', 'Carbon dioxide', 'Argon'], answer: 2 },
        { type: 'tf', prompt: 'Divers carry cylinders of nitrogen to breathe under water.', answer: false, explain: 'Divers need oxygen to breathe (their tanks contain compressed air or an oxygen mixture).' },
        { type: 'sort', prompt: 'Which gas is used?', groups: ['Oxygen', 'Nitrogen', 'Carbon dioxide'], items: [['Welding torch flame', 0], ['Making fertilisers', 1], ['Some fire extinguishers', 2], ['Mountain climbers’ cylinders', 0], ['Freezing food very fast (liquid form)', 1], ['Fizzy drinks', 2]] },
        { type: 'mcq', prompt: 'Why is nitrogen used in food packets?', options: ['It adds flavour', 'It does not react easily, so the food stays fresh', 'It kills microbes by burning them', 'It makes the food heavier'], answer: 1 },
      ],
    },
    {
      id: 'air-pollution',
      title: 'Air Pollution',
      rules: [
        {
          title: 'Sources of air pollution',
          points: [
            '*Car exhaust*, *private electricity generators*, factories and power stations burning fuel.',
            '*Burning waste* in the open, and forest fires.',
            'Pollutants: *smoke and soot* (tiny particles), *carbon monoxide*, *sulfur dioxide*, nitrogen oxides, and too much *carbon dioxide*.',
          ],
        },
        {
          title: 'Effects',
          points: [
            'On *health*: coughing, *asthma* and other breathing diseases, eye irritation.',
            '*Acid rain* (from sulfur dioxide and nitrogen oxides) damages trees, lakes and buildings.',
            'Extra *carbon dioxide* increases the *greenhouse effect*, which causes *global warming*.',
          ],
        },
        {
          title: 'Protecting the air',
          points: [
            'Use *public transport*, walk, or share cars; keep engines and generators *well maintained*.',
            'Use *clean energy* (solar panels, wind); do not burn waste; *plant trees*.',
            'Put *filters* on factory chimneys and generator exhausts.',
          ],
          tip: 'Never run a generator in a closed room or garage: its exhaust contains deadly carbon monoxide.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Does it pollute the air or help protect it?', groups: ['Pollutes the air', 'Protects the air'], items: [['Burning rubbish in the street', 0], ['Installing solar panels', 1], ['Old generator with black smoke', 0], ['Planting trees', 1], ['Taking the bus with friends', 1], ['Car engine left running while parked', 0]] },
        { type: 'mcq', prompt: 'Which pollutants mainly cause acid rain?', options: ['Oxygen and nitrogen', 'Sulfur dioxide and nitrogen oxides', 'Water vapour', 'Argon'], answer: 1 },
        { type: 'match', prompt: 'Match each pollutant with one effect.', pairs: [['Smoke and soot', 'Breathing problems and dirty buildings'], ['Carbon monoxide', 'Poisoning, even death'], ['Sulfur dioxide', 'Acid rain'], ['Extra carbon dioxide', 'Global warming']] },
        { type: 'tf', prompt: 'It is safe to run an electricity generator inside a closed garage.', answer: false, explain: 'The exhaust contains carbon monoxide, a poisonous gas that builds up in closed spaces.' },
        { type: 'fill', prompt: 'Extra carbon dioxide in the air increases the greenhouse effect and causes global ___.', answers: ['warming'] },
        { type: 'mcq', prompt: 'Which action best reduces air pollution in a busy city like Beirut?', options: ['Using more private cars', 'Burning waste at night', 'Using public transport and solar energy', 'Removing trees'], answer: 2 },
      ],
    },
  ],
};
