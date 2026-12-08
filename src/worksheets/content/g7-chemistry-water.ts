import type { Unit } from '../types';

export const g7ChemistryWater: Unit = {
  id: 'g7-chem-water',
  grade: 7,
  subject: 'chemistry',
  title: 'Water',
  summary: 'Water in nature, the physical properties of pure water, the test for water, drinking-water treatment, and saving water.',
  lessons: [
    {
      id: 'water-in-nature',
      title: 'Water in Nature',
      rules: [
        {
          title: 'Where water is found',
          points: [
            'Water covers about *71 %* of the Earth’s surface.',
            'About *97 %* of all water is *salt water* (seas and oceans). Only about *3 %* is *fresh water*, and most of that is frozen in *ice caps and glaciers* or deep underground.',
            'In Lebanon, fresh water comes from *rain and snow*, *springs* (like Jeita), *rivers* (like the Litani) and *wells* (groundwater).',
          ],
        },
        {
          title: 'Why water is important',
          points: [
            'All living things need water. About *60 %* of the human body is water.',
            'Water is used for *drinking*, *farming* (irrigation, the biggest use), *industry* and producing *electricity* (dams).',
            'Water *dissolves* many substances: it is a very good *solvent*.',
          ],
          tip: 'Even though the Earth looks blue, very little of its water is fresh water that we can easily use.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Most of the water on Earth is found in…', options: ['rivers', 'seas and oceans', 'glaciers', 'underground wells'], answer: 1 },
        { type: 'num', prompt: 'About 97 % of the Earth’s water is salt water. What percentage is fresh water?', answer: 3, unit: '%' },
        { type: 'tf', prompt: 'Most fresh water on Earth is frozen in ice caps and glaciers or is deep underground.', answer: true },
        { type: 'sort', prompt: 'Salt water or fresh water?', groups: ['Salt water', 'Fresh water'], items: [['Mediterranean Sea', 0], ['Litani River', 1], ['Jeita spring', 1], ['Atlantic Ocean', 0], ['Snow on Mount Sannine', 1]] },
        { type: 'mcq', prompt: 'Which activity uses the most fresh water in the world?', options: ['Drinking', 'Washing cars', 'Farming (irrigation)', 'Swimming pools'], answer: 2 },
        { type: 'fill', prompt: 'Water dissolves many substances, so it is a good ___.', answers: ['solvent'] },
      ],
    },
    {
      id: 'properties-of-water',
      title: 'Physical Properties of Pure Water',
      rules: [
        {
          title: 'Appearance and constants',
          points: [
            'Pure water is *colourless*, *odourless* and *tasteless*.',
            'At normal pressure, pure water *freezes at 0 °C* and *boils at 100 °C*.',
          ],
          tip: 'High in the mountains (lower pressure), water boils *below* 100 °C.',
        },
        {
          title: 'Density of water',
          points: [
            '*1 cm³* (= 1 mL) of pure water has a mass of *1 g*: its density is *1 g/cm³*.',
            'So *1 L* of water has a mass of *1 kg* (1000 g).',
            'Ice is *less dense* (about 0.92 g/cm³), so *ice floats* on water. Water *expands* when it freezes.',
          ],
          examples: ['250 mL of pure water → mass = 250 g.', '3 kg of pure water → volume = 3 L.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'What is the mass of 350 mL of pure water?', answer: 350, unit: 'g' },
        { type: 'num', prompt: 'A bottle holds 1.5 L of pure water. What is the mass of the water in kilograms?', answer: 1.5, unit: 'kg' },
        { type: 'mcq', prompt: 'Why does an ice cube float on water?', options: ['Ice is denser than water', 'Ice is less dense than water', 'Ice has no mass', 'Ice contains air only'], answer: 1 },
        { type: 'match', prompt: 'Match each property of pure water with its value.', pairs: [['Freezing point', '0 °C'], ['Boiling point', '100 °C'], ['Density', '1 g/cm³'], ['Colour', 'Colourless']] },
        { type: 'tf', prompt: 'A glass bottle full of water may crack in the freezer because water expands when it freezes.', answer: true },
        { type: 'mcq', prompt: 'A colourless liquid has a density of 0.8 g/cm³. Is it pure water?', options: ['Yes, because it is colourless', 'No, because pure water has a density of 1 g/cm³', 'Yes, all liquids have the same density', 'We cannot know anything'], answer: 1, explain: 'Each pure substance has its own density; pure water’s is 1 g/cm³.' },
      ],
    },
    {
      id: 'testing-for-water',
      title: 'Testing for Water',
      rules: [
        {
          title: 'The copper(II) sulfate test',
          points: [
            '*Anhydrous copper(II) sulfate* is a *white* powder (“anhydrous” means *without water*).',
            'When water is added, it turns *blue*. This shows that a liquid *contains water*.',
          ],
          examples: ['A few drops of milk, juice or salt water turn white copper(II) sulfate blue: they all contain water.', 'A few drops of pure oil or pure ethanol do not.'],
        },
        {
          title: 'Presence of water vs pure water',
          points: [
            'The copper(II) sulfate test shows that water is *present*, but not that the liquid is *pure* water.',
            'To show a liquid is *pure water*, check its *physical constants*: it boils at *100 °C* and freezes at *0 °C*, with plateaus.',
          ],
          tip: 'The colour change goes from *white to blue*, not blue to white.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'What colour does anhydrous copper(II) sulfate become when water is added?', options: ['White', 'Blue', 'Red', 'Milky'], answer: 1 },
        { type: 'fill', prompt: 'Anhydrous copper(II) sulfate is a ___ powder before water is added.', answers: ['white'] },
        { type: 'tf', prompt: 'If orange juice turns white copper(II) sulfate blue, the juice is pure water.', answer: false, explain: 'The test shows only that water is present. Juice is a mixture that contains water.' },
        { type: 'sort', prompt: 'Does it turn anhydrous copper(II) sulfate blue?', groups: ['Turns it blue', 'Stays white'], items: [['Tap water', 0], ['Milk', 0], ['Pure cooking oil', 1], ['Sea water', 0], ['Pure ethanol', 1]] },
        { type: 'mcq', prompt: 'How can Rami prove that a colourless liquid is pure water?', options: ['Check that it turns copper(II) sulfate blue', 'Check that it boils at 100 °C with a plateau', 'Check that it is colourless', 'Check that it has no smell'], answer: 1 },
        { type: 'match', prompt: 'Match each test with what it shows.', pairs: [['White copper(II) sulfate turns blue', 'Water is present'], ['Limewater turns milky', 'Carbon dioxide is present'], ['A glowing splint relights', 'Oxygen is present']] },
      ],
    },
    {
      id: 'water-treatment',
      title: 'Making Water Safe to Drink',
      rules: [
        {
          title: 'Why treat water?',
          points: ['Water from rivers and springs may contain *mud*, *sand*, *dissolved substances* and *microbes* (germs) that cause diseases.', 'Clear water is not always *safe*: microbes are invisible.'],
        },
        {
          title: 'Steps in a treatment plant',
          points: [
            '*Screening*: a grid stops big objects (leaves, plastic).',
            '*Decantation (settling)*: water rests in big tanks so mud and sand *settle* to the bottom.',
            '*Filtration*: water passes through layers of *sand and gravel* to remove small particles.',
            '*Chlorination*: a little *chlorine* is added to *kill microbes*.',
          ],
          tip: 'Filtration cannot kill microbes; chlorination (or *boiling* at home) is needed for that.',
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put the steps of drinking-water treatment in order.', items: ['Screening', 'Decantation (settling)', 'Filtration through sand', 'Chlorination', 'Storage and distribution'] },
        { type: 'match', prompt: 'Match each step with what it removes.', pairs: [['Screening', 'Leaves and plastic'], ['Decantation', 'Mud that settles to the bottom'], ['Filtration', 'Small particles'], ['Chlorination', 'Microbes']] },
        { type: 'tf', prompt: 'Water that looks perfectly clear is always safe to drink.', answer: false, explain: 'Microbes are invisible; clear water may still carry diseases.' },
        { type: 'mcq', prompt: 'Which step kills the microbes in drinking water?', options: ['Decantation', 'Filtration', 'Chlorination', 'Screening'], answer: 2 },
        { type: 'fill', prompt: 'At home, water can be made safe from microbes by ___ it for a few minutes.', answers: ['boiling'] },
        { type: 'mcq', prompt: 'During decantation, mud…', options: ['floats to the top', 'settles at the bottom of the tank', 'dissolves in water', 'is killed by chlorine'], answer: 1 },
      ],
    },
    {
      id: 'saving-water',
      title: 'Water Pollution and Saving Water',
      rules: [
        {
          title: 'Water pollution',
          points: [
            'Sources: *sewage*, *factory waste*, *fertilisers and pesticides* from farms, *oil* spills and *plastic* rubbish.',
            'Effects: diseases such as *cholera*, *typhoid* and diarrhoea; death of fish and other living things.',
          ],
          examples: ['Sewage and factory waste have badly polluted the Litani River and Lake Qaraoun.'],
        },
        {
          title: 'Saving water',
          points: [
            '*Fix leaking taps* and pipes; *turn off the tap* while brushing your teeth.',
            'Take *short showers*; run washing machines only when *full*.',
            'Use *drip irrigation* in farming; *collect rainwater* for gardens.',
          ],
          examples: ['A tap that drips 30 mL per minute wastes 30 × 60 = 1800 mL = 1.8 L every hour.'],
          tip: 'Never throw oil, medicines or chemicals down the sink: they pollute water.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Does it save water or pollute water?', groups: ['Saves water', 'Pollutes water'], items: [['Fixing a leaking tap', 0], ['Throwing used oil down the sink', 1], ['Drip irrigation', 0], ['Sewage flowing into a river', 1], ['Collecting rainwater', 0], ['Too many pesticides on fields', 1]] },
        { type: 'num', prompt: 'A tap drips 20 mL of water every minute. How many millilitres are wasted in one hour?', answer: 1200, unit: 'mL' },
        { type: 'mcq', prompt: 'Which disease can be caught from water polluted by sewage?', options: ['Cholera', 'Asthma', 'Sunburn', 'Short-sightedness'], answer: 0 },
        { type: 'tf', prompt: 'Turning off the tap while brushing your teeth helps save water.', answer: true },
        { type: 'num', prompt: 'Lina’s shower uses 10 L per minute. She cuts her shower from 10 minutes to 5 minutes. How many litres does she save each time?', answer: 50, unit: 'L' },
        { type: 'mcq', prompt: 'Why should farmers avoid using too much fertiliser?', options: ['It makes the soil too hard', 'Rain washes it into rivers and pollutes the water', 'It is too heavy', 'It cools the soil'], answer: 1 },
      ],
    },
  ],
};
