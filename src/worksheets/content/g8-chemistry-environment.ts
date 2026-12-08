import type { Unit } from '../types';

export const g8ChemistryEnvironment: Unit = {
  id: 'g8-chem-environment',
  grade: 8,
  subject: 'chemistry',
  title: 'Chemistry and the Environment',
  summary: 'Fossil fuels and their combustion, the greenhouse effect, acid rain, chemical pollutants of air and water, and reducing pollution in Lebanon.',
  lessons: [
    {
      id: 'fuels',
      title: 'Fuels',
      rules: [
        {
          title: 'Fossil fuels',
          points: [
            '*Coal*, *crude oil* (petroleum) and *natural gas* are *fossil fuels*: they formed over *millions of years* from the remains of ancient plants and sea creatures.',
            'They are *non-renewable*: once used, they cannot be replaced in a human lifetime.',
            'Petrol, diesel, fuel oil, kerosene and butane are all obtained from crude oil.',
          ],
        },
        {
          title: 'Burning fuels',
          points: [
            'Most fuels are *hydrocarbons* (made of carbon and hydrogen). Complete combustion gives *carbon dioxide + water*: CH₄ + 2 O₂ → CO₂ + 2 H₂O.',
            'Fuels also contain *impurities* such as *sulfur*, which burns to *sulfur dioxide* (SO₂).',
            '*Renewable* energy sources do not run out: *solar*, *wind*, *hydroelectric* (dams), and biofuels.',
          ],
          examples: ['In Lebanon, power stations and private generators burn *fuel oil and diesel*; many homes now also use *solar panels*.'],
          tip: 'Wood is a renewable fuel only if new trees are planted to replace those that are cut.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Renewable or non-renewable energy source?', groups: ['Renewable', 'Non-renewable'], items: [['Sunlight', 0], ['Coal', 1], ['Wind', 0], ['Diesel', 1], ['Natural gas', 1], ['Flowing river water', 0]] },
        { type: 'mcq', prompt: 'Fossil fuels were formed from…', options: ['volcanic rock', 'the remains of ancient living things', 'sea salt', 'melted metals'], answer: 1 },
        { type: 'fill', prompt: 'A compound made only of carbon and hydrogen is called a ___.', answers: ['hydrocarbon'] },
        { type: 'mcq', prompt: 'Which gas is produced when a fuel containing sulfur is burned?', options: ['Oxygen', 'Sulfur dioxide', 'Nitrogen', 'Helium'], answer: 1 },
        { type: 'tf', prompt: 'Coal and crude oil are renewable because new ones are always forming.', answer: false, explain: 'They take millions of years to form, so they are non-renewable on a human time scale.' },
        { type: 'num', prompt: 'In CH₄ + 2 O₂ → CO₂ + 2 H₂O, how many molecules of carbon dioxide are produced by burning 3 molecules of methane?', answer: 3 },
      ],
    },
    {
      id: 'greenhouse-effect',
      title: 'The Greenhouse Effect',
      rules: [
        {
          title: 'A natural blanket',
          points: [
            'The Sun warms the Earth; the Earth gives off heat (infrared radiation) back towards space.',
            '*Greenhouse gases* in the air — mainly *water vapour*, *carbon dioxide (CO₂)* and *methane (CH₄)* — trap part of this heat.',
            'This natural *greenhouse effect* keeps the average temperature at about *15 °C*. Without it, it would be about *−18 °C*.',
          ],
        },
        {
          title: 'Too much of a good thing',
          points: [
            'Burning fossil fuels and *cutting forests* add extra CO₂; rubbish dumps and cattle release methane.',
            'More greenhouse gases trap more heat: this causes *global warming* and *climate change*.',
            'Effects: rising sea level, more droughts and heat waves, more forest fires, *less snow on Lebanon’s mountains*, which feeds springs and rivers.',
          ],
          tip: 'The greenhouse effect itself is natural and necessary; the problem is its *increase* caused by human activity.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Greenhouse gas or not?', groups: ['Greenhouse gas', 'Not a greenhouse gas'], items: [['Carbon dioxide', 0], ['Methane', 0], ['Water vapour', 0], ['Nitrogen', 1], ['Oxygen', 1], ['Argon', 1]] },
        { type: 'tf', prompt: 'Without any greenhouse effect, the Earth would be much colder.', answer: true },
        { type: 'mcq', prompt: 'Which human activity increases the amount of CO₂ in the air the most?', options: ['Planting trees', 'Burning fossil fuels', 'Using solar panels', 'Recycling paper'], answer: 1 },
        { type: 'order', prompt: 'Put the steps of the enhanced greenhouse effect in order.', items: ['Fossil fuels are burned in cars and power stations', 'More carbon dioxide enters the atmosphere', 'More heat from the Earth is trapped', 'The average temperature of the Earth rises'] },
        { type: 'mcq', prompt: 'Which is a possible effect of global warming in Lebanon?', options: ['More snow on the mountains', 'Less snow and more forest fires', 'Colder summers', 'More oxygen in the air'], answer: 1 },
        { type: 'num', prompt: 'With the greenhouse effect the average temperature of the Earth is about 15 °C; without it, about −18 °C. By how many degrees does the greenhouse effect warm the Earth?', answer: 33, unit: '°C' },
      ],
    },
    {
      id: 'acid-rain',
      title: 'Acid Rain',
      rules: [
        {
          title: 'How acid rain forms',
          points: [
            'Burning fuels that contain sulfur releases *sulfur dioxide (SO₂)*. Hot car engines and power stations also release *nitrogen oxides* (NO, NO₂).',
            'These gases *dissolve in the water droplets* of clouds and form *acids* (sulfuric acid and nitric acid).',
            'The rain that falls is *more acidic* than normal rain: this is *acid rain*. Wind can carry it far from where the gases were produced.',
          ],
        },
        {
          title: 'Effects and solutions',
          points: [
            'Acid rain *damages trees* and *kills fish* in lakes, *eats away limestone and marble* buildings and statues, and *corrodes metals*.',
            'Solutions: *remove sulfur* from fuels, fit *catalytic converters* to cars, put *filters (scrubbers)* in power-station chimneys, and burn less fuel.',
          ],
          examples: ['Old stone monuments, like the temples of Baalbek, can be slowly damaged by acidic air and rain.'],
          tip: 'Carbon dioxide is not the main cause of acid rain: the main culprits are sulfur dioxide and nitrogen oxides.',
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put the steps of acid-rain formation in order.', items: ['Fuel containing sulfur is burned', 'Sulfur dioxide is released into the air', 'The gas dissolves in water droplets in clouds', 'Acid rain falls on forests, lakes and buildings'] },
        { type: 'mcq', prompt: 'Which gases are the main causes of acid rain?', options: ['Oxygen and nitrogen', 'Sulfur dioxide and nitrogen oxides', 'Helium and neon', 'Water vapour and argon'], answer: 1 },
        { type: 'match', prompt: 'Match each effect of acid rain with what it damages.', pairs: [['Statues lose their details', 'Limestone and marble'], ['Leaves turn yellow and fall', 'Forests'], ['Fish die', 'Lakes and rivers'], ['Bridges weaken', 'Metals']] },
        { type: 'tf', prompt: 'Acid rain only falls in the place where the pollution was made.', answer: false, explain: 'Winds can carry the polluting gases hundreds of kilometres before they fall as acid rain.' },
        { type: 'mcq', prompt: 'Which solution reduces acid rain from power stations?', options: ['Building taller statues', 'Removing sulfur from the fuel', 'Adding more sulfur to the fuel', 'Cutting down forests'], answer: 1 },
        { type: 'fill', prompt: 'Sulfur + oxygen → sulfur ___', answers: ['dioxide'] },
      ],
    },
    {
      id: 'pollutants',
      title: 'Air and Water Pollutants',
      rules: [
        {
          title: 'Air pollutants and their sources',
          points: [
            '*Carbon monoxide (CO)*: incomplete combustion in car engines and generators; poisonous.',
            '*Fine particles (soot)*: diesel engines, generators, burning waste; cause asthma and lung disease.',
            '*Sulfur dioxide* and *nitrogen oxides*: power stations and cars; acid rain and breathing problems.',
            'Burning plastic and rubbish in the open releases *toxic smoke*.',
          ],
        },
        {
          title: 'Water pollutants',
          points: [
            '*Untreated sewage*: spreads disease (bacteria) and uses up oxygen in water.',
            '*Fertilisers* (nitrates, phosphates) washed from fields make *algae* grow too fast; when they die and rot, the water loses its oxygen and fish die.',
            '*Pesticides*, *heavy metals* (lead, mercury) from factories, *oil spills* and *plastic waste* poison living things.',
          ],
          examples: ['The Litani River and Lake Qaraoun are polluted by sewage, factory waste and farm chemicals.', 'In 2006, fuel oil leaked from the damaged Jiyeh power station and polluted much of the Lebanese coast.'],
          tip: 'Heavy metals are not broken down: they build up in fish and in the people who eat them.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each pollutant with its main source.', pairs: [['Carbon monoxide', 'Incomplete combustion in engines'], ['Nitrates and phosphates', 'Fertilisers washed from fields'], ['Sewage bacteria', 'Untreated waste water'], ['Oil slick', 'Leaks from tankers and power stations']] },
        { type: 'sort', prompt: 'Does it mainly pollute the air or the water?', groups: ['Air', 'Water'], items: [['Soot from generators', 0], ['Fertiliser run-off', 1], ['Car exhaust fumes', 0], ['Sewage pipe into the sea', 1], ['Burning tyres', 0], ['Pesticides washed into a river', 1]] },
        { type: 'mcq', prompt: 'Why do fertilisers in a lake end up killing fish?', options: ['They are very hot', 'Algae grow too fast, then rot and use up the oxygen', 'They make the water salty', 'They freeze the water'], answer: 1 },
        { type: 'tf', prompt: 'Heavy metals such as mercury can build up in fish that people eat.', answer: true },
        { type: 'fill', prompt: 'The poisonous gas formed by incomplete combustion is carbon ___.', answers: ['monoxide'] },
        { type: 'mcq', prompt: 'Which Lebanese river is known to be badly polluted by sewage and factory waste?', options: ['The Litani', 'The Nile', 'The Thames', 'The Danube'], answer: 0 },
      ],
    },
    {
      id: 'reducing-pollution',
      title: 'Reducing Pollution in Lebanon',
      rules: [
        {
          title: 'Cleaner energy and transport',
          points: [
            'Use *solar panels* and *solar water heaters*, and save electricity, so generators and power stations burn less fuel.',
            'Use *public transport*, share cars, walk; keep engines well maintained; cars with *catalytic converters* turn CO and nitrogen oxides into CO₂ and nitrogen.',
            'Fit *filters* to generator exhausts and factory chimneys.',
          ],
        },
        {
          title: 'Waste and water',
          points: [
            '*Reduce, reuse, recycle*: sort waste (paper, plastic, glass, metal) so it is recycled instead of dumped or burned.',
            '*Compost* food waste: it makes fertiliser and reduces methane from dumps.',
            '*Treat waste water* before it reaches rivers and the sea; use fertilisers and pesticides carefully.',
            '*Plant trees* (for example cedar and pine reforestation projects): they absorb CO₂ and protect the soil.',
          ],
          examples: ['After the 2015 waste crisis, many Lebanese towns and schools started sorting waste at the source.'],
          tip: 'Reducing waste comes first: the best rubbish is the rubbish you never make.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Does each action reduce or increase pollution?', groups: ['Reduces pollution', 'Increases pollution'], items: [['Installing a solar water heater', 0], ['Burning rubbish in the valley', 1], ['Sorting plastic for recycling', 0], ['Dumping sewage into the sea', 1], ['Composting food waste', 0], ['Leaving a car engine running', 1]] },
        { type: 'order', prompt: 'Put the “three Rs” in order of priority, from best to last.', items: ['Reduce', 'Reuse', 'Recycle'] },
        { type: 'mcq', prompt: 'What does a catalytic converter in a car do?', options: ['Makes the car faster', 'Changes harmful gases such as CO into less harmful ones', 'Produces more sulfur dioxide', 'Cools the engine'], answer: 1 },
        { type: 'match', prompt: 'Match each problem with a solution.', pairs: [['Too much smoke from generators', 'Solar panels and exhaust filters'], ['Rubbish piling up in streets', 'Sorting and recycling waste'], ['Polluted rivers', 'Treating waste water'], ['Extra CO₂ in the air', 'Planting trees']] },
        { type: 'tf', prompt: 'Burning rubbish is a good way to reduce pollution because the rubbish disappears.', answer: false, explain: 'Burning releases toxic smoke, soot and CO₂; the matter is not destroyed, it goes into the air.' },
        { type: 'mcq', prompt: 'Rana’s school in Byblos wants to reduce its waste. Which is the BEST first step?', options: ['Burn the waste behind the school', 'Use refillable water bottles instead of plastic ones', 'Buy more paper cups', 'Throw everything in one bin'], answer: 1, explain: 'Reducing waste at the source is the most effective step.' },
      ],
    },
  ],
};
