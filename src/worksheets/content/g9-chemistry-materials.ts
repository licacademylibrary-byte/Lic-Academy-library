import type { Unit } from '../types';

export const g9ChemistryMaterials: Unit = {
  id: 'g9-chem-materials',
  grade: 9,
  subject: 'chemistry',
  title: 'Everyday Materials',
  summary: 'Plastics and polymers, plastic recycling codes, soaps and detergents, fertilisers, and the effect of these materials on the environment.',
  lessons: [
    {
      id: 'polymers',
      title: 'Plastics and Polymers',
      rules: [
        {
          title: 'Monomers and polymers',
          points: [
            'A *polymer* is a very long molecule made by joining thousands of small molecules called *monomers*.',
            'The reaction that joins them is *polymerisation*.',
            'Most plastics are made from chemicals obtained from *petroleum*.',
          ],
          examples: ['Many ethene molecules → *polyethene* (polythene): plastic bags, bottles', 'Vinyl chloride → *PVC*: water pipes, window frames', 'Styrene → *polystyrene*: foam cups, packaging'],
        },
        {
          title: 'Why we use plastics',
          points: ['Plastics are *light*, *cheap*, *waterproof*, *durable* (they do not rot or rust), easy to *mould*, and good *insulators* of heat and electricity.'],
          tip: 'Durability is useful while we use a plastic, but it is also why plastic waste lasts for hundreds of years.',
        },
      ],
      questions: [
        { type: 'fill', prompt: 'The small molecules that join together to form a polymer are called ___.', answers: ['monomers', 'monomer'] },
        { type: 'mcq', prompt: 'Which polymer is made from ethene?', options: ['Polyethene', 'PVC', 'Polystyrene', 'Nylon'], answer: 0 },
        { type: 'match', prompt: 'Match each plastic with a use.', pairs: [['Polyethene', 'Plastic bags'], ['PVC', 'Water pipes'], ['Polystyrene', 'Foam packaging']] },
        { type: 'tf', prompt: 'Plastics are used to cover electric wires because they are good electrical insulators.', answer: true },
        { type: 'mcq', prompt: 'Most plastics are made from…', options: ['petroleum', 'sea salt', 'iron ore', 'sand'], answer: 0 },
        { type: 'sort', prompt: 'Is it a property of most plastics?', groups: ['Yes', 'No'], items: [['Light', 0], ['Waterproof', 0], ['Conducts electricity well', 1], ['Rusts easily', 1], ['Easy to mould', 0]] },
      ],
    },
    {
      id: 'recycling-codes',
      title: 'Recycling Codes',
      rules: [
        {
          title: 'The numbers on plastic objects',
          points: ['A number from *1 to 7* inside a triangle of arrows tells which plastic an object is made of, so it can be *sorted* for recycling.'],
          examples: [
            '*1 PET*: water and soft-drink bottles',
            '*2 HDPE*: milk and detergent bottles',
            '*3 PVC*: pipes · *4 LDPE*: plastic bags and film',
            '*5 PP* (polypropylene): yoghurt pots, bottle caps · *6 PS* (polystyrene): foam cups',
            '*7 Other*: mixed or other plastics (hard to recycle)',
          ],
        },
        {
          title: 'Reduce, reuse, recycle',
          points: [
            '*Reduce*: use fewer plastic objects (carry a cloth bag).',
            '*Reuse*: use the same object many times.',
            '*Recycle*: sort plastics so they can be melted and made into new objects.',
          ],
          tip: 'Different plastics must be sorted before recycling: a mixture of plastics gives a poor new material.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each recycling code with its plastic.', pairs: [['1', 'PET'], ['2', 'HDPE'], ['3', 'PVC'], ['6', 'PS (polystyrene)']] },
        { type: 'num', prompt: 'A water bottle is made of PET. Which recycling code number is printed on it?', answer: 1 },
        { type: 'mcq', prompt: 'Why is a recycling code printed on plastic objects?', options: ['To show the price', 'To show which plastic it is, for sorting', 'To show the expiry date', 'To show how heavy it is'], answer: 1 },
        { type: 'sort', prompt: 'Reduce, reuse or recycle?', groups: ['Reduce', 'Reuse', 'Recycle'], items: [['Carrying a cloth bag instead of taking a plastic bag', 0], ['Refilling the same water bottle', 1], ['Putting PET bottles in the recycling bin', 2], ['Using a lunch box again every day', 1]] },
        { type: 'tf', prompt: 'Plastics with code 7 are the easiest to recycle.', answer: false, explain: 'Code 7 means "other" or mixed plastics, which are the hardest to recycle.' },
        { type: 'mcq', prompt: 'A plastic bag is usually made of LDPE. Its code is…', options: ['1', '2', '4', '6'], answer: 2 },
      ],
    },
    {
      id: 'soaps-detergents',
      title: 'Soaps and Detergents',
      rules: [
        {
          title: 'Making soap',
          points: [
            'Soap is made by heating a *fat or oil* with a strong base such as *sodium hydroxide*. This reaction is *saponification*.',
            '*Fat (or oil) + sodium hydroxide → soap + glycerol*',
            'Saida and Tripoli are famous for traditional *olive-oil soap*.',
          ],
        },
        {
          title: 'How soap cleans',
          points: [
            'A soap molecule has a *water-loving (hydrophilic) head* and a long *oil-loving (hydrophobic) tail*.',
            'The tails dissolve in the grease; the heads stay in the water. The grease is lifted off in tiny droplets and *rinsed away*.',
            'Soap solutions are slightly *basic* (pH about 9–10).',
          ],
        },
        {
          title: 'Detergents',
          points: [
            '*Detergents* (washing powder, washing-up liquid) are synthetic cleaners made mainly from *petroleum*.',
            'In *hard water* (water rich in calcium and magnesium ions) soap forms a grey *scum* and lathers badly; detergents still work well.',
          ],
          tip: 'Soap is made from natural fats and oils; detergents are made from petroleum.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Soap is made by heating olive oil with…', options: ['sodium hydroxide', 'hydrochloric acid', 'sugar', 'carbon dioxide'], answer: 0 },
        { type: 'fill', prompt: 'The reaction of a fat with sodium hydroxide to make soap is called ___.', answers: ['saponification', 'saponification reaction'] },
        { type: 'match', prompt: 'Match each part of a soap molecule with its property.', pairs: [['Head', 'Water-loving (hydrophilic)'], ['Tail', 'Oil-loving (hydrophobic)']] },
        { type: 'tf', prompt: 'Soap lathers badly in hard water and forms scum.', answer: true },
        { type: 'mcq', prompt: 'In a soap molecule, which part dissolves in the grease?', options: ['The head', 'The tail', 'Both parts equally', 'Neither part'], answer: 1, explain: 'The long tail is hydrophobic: it mixes with oil and grease, not with water.' },
        { type: 'sort', prompt: 'Soap or detergent?', groups: ['Soap', 'Detergent'], items: [['Made from olive oil', 0], ['Made mainly from petroleum', 1], ['Forms scum in hard water', 0], ['Works well in hard water', 1]] },
        { type: 'mcq', prompt: 'The pH of a soap solution is about…', options: ['2', '5', '7', '10'], answer: 3 },
      ],
    },
    {
      id: 'fertilisers',
      title: 'Fertilisers',
      rules: [
        {
          title: 'What plants need',
          points: ['Plants take mineral nutrients from the soil. The three main ones are *N, P and K*:'],
          examples: ['*Nitrogen (N)*: growth of leaves and stems', '*Phosphorus (P)*: root growth', '*Potassium (K)*: flowers, fruit and resistance to disease'],
        },
        {
          title: 'Kinds of fertiliser',
          points: [
            '*Natural (organic)* fertilisers: manure, compost.',
            '*Chemical (mineral)* fertilisers are ionic compounds that dissolve in water: ammonium nitrate NH₄NO₃, ammonium sulfate (NH₄)₂SO₄, potassium chloride KCl, phosphates.',
            'An *NPK* label gives the percentages: 20-10-10 means 20% N, 10% P (as P₂O₅) and 10% K (as K₂O).',
          ],
          examples: ['A 50 kg bag of 20-10-10: nitrogen part = 20% of 50 kg = *10 kg*'],
          tip: 'More is not better: extra fertiliser is wasted and washed away into rivers and groundwater.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each nutrient with its main role in the plant.', pairs: [['Nitrogen (N)', 'Leaf and stem growth'], ['Phosphorus (P)', 'Root growth'], ['Potassium (K)', 'Flowers, fruit and disease resistance']] },
        { type: 'num', prompt: 'A farmer in the Bekaa uses a 25 kg bag of NPK 20-10-10 fertiliser. What mass of the bag is the nitrogen part (20%)?', answer: 5, unit: 'kg' },
        { type: 'sort', prompt: 'Natural or chemical fertiliser?', groups: ['Natural', 'Chemical'], items: [['Manure', 0], ['Ammonium nitrate', 1], ['Compost', 0], ['Potassium chloride', 1]] },
        { type: 'mcq', prompt: 'Which element does ammonium nitrate, NH₄NO₃, mainly supply to plants?', options: ['Nitrogen', 'Potassium', 'Phosphorus', 'Calcium'], answer: 0 },
        { type: 'tf', prompt: 'Adding much more fertiliser than the plants need always gives a bigger harvest.', answer: false, explain: 'Extra fertiliser is wasted and pollutes rivers and groundwater.' },
        { type: 'fill', prompt: 'In an NPK label, the letter K stands for the element ___.', answers: ['potassium'] },
      ],
    },
    {
      id: 'environment',
      title: 'Materials and the Environment',
      rules: [
        {
          title: 'Plastic pollution',
          points: [
            'Most plastics are *non-biodegradable*: microbes cannot break them down, so they last for hundreds of years.',
            'Plastic waste in the Mediterranean is swallowed by *turtles, fish and sea birds*; it breaks into tiny *microplastics* that enter food chains.',
            'Burning plastics releases *toxic gases* (PVC gives hydrogen chloride and other poisons).',
          ],
          tip: '*Biodegradable* plastics (made from starch, for example) can be broken down by microbes.',
        },
        {
          title: 'Fertilisers, detergents and water',
          points: [
            '*Nitrates* from fertilisers and *phosphates* from some detergents are washed into rivers and lakes.',
            'They cause *eutrophication*: algae grow very fast and cover the water; when they die, bacteria decompose them and *use up the oxygen*, so fish die.',
            '*Nitrates* in drinking water are harmful, especially to babies.',
          ],
          examples: ['Solutions: use the right amount of fertiliser, phosphate-free detergents, and treat waste water.'],
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put the steps of eutrophication in order.', items: ['Fertiliser is washed into a lake', 'Algae grow very quickly', 'The algae die', 'Bacteria decompose them and use up the oxygen', 'Fish die from lack of oxygen'] },
        { type: 'mcq', prompt: 'What does "non-biodegradable" mean?', options: ['It cannot be broken down by microbes', 'It dissolves in water', 'It is made from plants', 'It burns easily'], answer: 0 },
        { type: 'tf', prompt: 'Burning plastic waste in the open air is a safe way to get rid of it.', answer: false, explain: 'It releases toxic gases.' },
        { type: 'sort', prompt: 'Which pollution problem does it cause?', groups: ['Plastic pollution', 'Eutrophication'], items: [['Turtles swallowing bags', 0], ['Fast growth of algae in a lake', 1], ['Microplastics in fish', 0], ['Phosphates from detergents in rivers', 1]] },
        { type: 'mcq', prompt: 'In eutrophication, why do the fish die?', options: ['The water becomes too salty', 'The oxygen in the water is used up', 'The algae eat them', 'The water becomes too cold'], answer: 1 },
        { type: 'mcq', prompt: 'Which action best reduces water pollution by fertilisers?', options: ['Using the right amount at the right time', 'Using twice as much', 'Spreading it just before heavy rain', 'Pouring it into rivers'], answer: 0 },
      ],
    },
  ],
};
