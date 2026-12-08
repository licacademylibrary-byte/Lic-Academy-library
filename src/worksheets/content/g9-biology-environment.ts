import type { Unit } from '../types';

export const g9BiologyEnvironment: Unit = {
  id: 'g9-bio-environment',
  grade: 9,
  subject: 'biology',
  title: 'Humans and the Environment',
  summary: 'Biodiversity and why it matters, deforestation, the effects of pollution on living things, endangered species in Lebanon, nature reserves and sustainable choices.',
  lessons: [
    {
      id: 'biodiversity',
      title: 'Biodiversity',
      rules: [
        {
          title: 'What is biodiversity?',
          points: ['*Biodiversity* is the *variety of life* in an area.', 'It has three levels: the variety of *ecosystems* (forest, sea, river), of *species*, and of *genes* inside one species.'],
          examples: ['Lebanon is small but rich: snowy mountains, cedar and oak forests, rivers, wetlands and a long Mediterranean coast, with thousands of plant and animal species.'],
        },
        {
          title: 'Endemic species',
          points: ['An *endemic* species lives naturally in *one region only* and nowhere else in the world.', 'Lebanon has many endemic plants, for example some species of *iris* and *orchids*.', 'The *Lebanon cedar* (Cedrus libani), the national symbol, grows naturally only in a few countries of the region.'],
        },
        {
          title: 'Why biodiversity matters',
          points: ['It gives us *food*, *medicines*, wood and clean water.', 'Plants make *oxygen*; insects such as bees *pollinate* crops.', 'A rich ecosystem is more *stable*: if one species disappears, others can take its place in the food web.', 'Nature attracts *tourism* (the Cedars, Jeita, Qadisha Valley).'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Biodiversity means…', options: ['the number of people in a country', 'the variety of living things in an area', 'the amount of rain', 'the height of mountains'], answer: 1 },
        { type: 'fill', prompt: 'A species found naturally in one region only is called ___.', answers: ['endemic'] },
        { type: 'sort', prompt: 'Which level of biodiversity is it?', groups: ['Ecosystems', 'Species', 'Genes'], items: [['A forest, a river and a beach in one area', 0], ['Eagles, foxes, oaks and bees living together', 1], ['Many varieties of grapes in the Bekaa', 2], ['Wetlands and mountains', 0]] },
        { type: 'mcq', prompt: 'Why are bees important for biodiversity and farming?', options: ['They eat crops', 'They pollinate flowers', 'They make oxygen', 'They clean the water'], answer: 1 },
        { type: 'tf', prompt: 'An ecosystem with many species is usually more stable than one with few species.', answer: true },
        { type: 'match', prompt: 'Match each benefit of biodiversity with an example.', pairs: [['Food', 'Fish from the Mediterranean'], ['Medicine', 'Thyme and chamomile used as remedies'], ['Tourism', 'Visitors to the Cedars forest'], ['Oxygen', 'Photosynthesis by forests']] },
      ],
    },
    {
      id: 'deforestation',
      title: 'Deforestation',
      rules: [
        {
          title: 'Causes',
          points: ['*Deforestation* is the destruction of forests by humans.', 'Causes in Lebanon: *forest fires* (many started by people), *urban expansion* (new buildings and roads), *quarries*, cutting trees for *wood and charcoal*, and *overgrazing* by goats.'],
          examples: ['In October 2019, huge fires burned large areas of pine forest in the Chouf and around Damour.'],
        },
        {
          title: 'Consequences',
          points: ['*Loss of habitats*: animals lose their homes and food, so biodiversity falls.', '*Soil erosion*: without roots, rain washes the soil away; *landslides* and *floods* become more common.', 'Less *CO₂* is absorbed, which adds to *global warming*.', 'The land can slowly become dry and poor (*desertification*).'],
        },
        {
          title: 'Solutions',
          points: ['*Reforestation*: planting native trees (cedar, oak, pine).', 'Preventing fires: no barbecues or burning rubbish in forests; clearing dry grass in summer.', 'Laws against illegal cutting and quarries; using wood from managed forests.'],
          tip: 'Planting the *right* native species is better than planting any tree: native trees are adapted to the local climate and wildlife.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Cause or consequence of deforestation?', groups: ['Cause', 'Consequence'], items: [['Forest fires', 0], ['Soil erosion', 1], ['Building new roads', 0], ['Loss of habitats', 1], ['Cutting trees for charcoal', 0], ['More floods', 1]] },
        { type: 'mcq', prompt: 'Why does deforestation cause soil erosion?', options: ['Tree roots no longer hold the soil', 'Trees make the soil heavier', 'Animals eat the soil', 'The soil becomes too cold'], answer: 0 },
        { type: 'order', prompt: 'Put the chain of events in order.', items: ['Trees on a slope are cut down', 'Rain falls on bare soil', 'The soil is washed away', 'A landslide blocks the road'] },
        { type: 'tf', prompt: 'Cutting forests helps to reduce global warming.', answer: false, explain: 'Forests absorb CO₂. Cutting them leaves more CO₂ in the air.' },
        { type: 'fill', prompt: 'Planting trees to replace a lost forest is called ___.', answers: ['reforestation', 'reafforestation'] },
        { type: 'mcq', prompt: 'Which action best helps to prevent forest fires?', options: ['Burning rubbish in the forest', 'Leaving glass bottles on the ground', 'Not making fires or barbecues in forests in summer', 'Planting dry grass'], answer: 2 },
      ],
    },
    {
      id: 'pollution',
      title: 'Pollution and Living Things',
      rules: [
        {
          title: 'Water and soil pollution',
          points: ['*Sewage* and *fertilisers* in rivers make algae grow very fast; when the algae die, bacteria use up the *oxygen* and fish *suffocate*.', '*Plastic* in the sea: turtles mistake bags for jellyfish and die; plastic breaks into *microplastics* that enter food chains.', '*Pesticides* and badly managed *landfills* pollute the soil and groundwater.'],
          examples: ['The Litani River and Lake Qaraoun have been badly polluted by sewage and factory waste; fish deaths have been reported there.'],
        },
        {
          title: 'Air and noise pollution',
          points: ['Smoke from cars, generators and burning waste causes *asthma* and lung diseases.', 'Loud traffic noise causes stress and hearing problems.'],
        },
        {
          title: 'Poisons build up in food chains',
          points: ['Some pesticides are *not broken down*; they are stored in the bodies of animals.', 'Each consumer eats many prey, so the poison becomes *more concentrated* at each level. The *top predators* are the most affected.'],
          examples: ['Water → plankton → small fish → big fish → eagle: the eagle has the highest dose.'],
          tip: 'The top predator is hurt most, even if it never touched the pesticide itself.',
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put the effects of fertiliser in a lake in order.', items: ['Fertiliser runs into the lake', 'Algae grow very fast', 'The algae die and bacteria decompose them', 'Oxygen in the water falls', 'Fish die'] },
        { type: 'mcq', prompt: 'In the food chain plankton → small fish → big fish → eagle, which animal has the most pesticide in its body?', options: ['Plankton', 'Small fish', 'Big fish', 'Eagle'], answer: 3 },
        { type: 'sort', prompt: 'Which type of pollution is it?', groups: ['Water', 'Air', 'Soil'], items: [['Sewage flowing into a river', 0], ['Smoke from a diesel generator', 1], ['Pesticides soaking into a field', 2], ['Plastic bags in the sea', 0], ['Burning rubbish in the open', 1], ['Old batteries buried in a garden', 2]] },
        { type: 'tf', prompt: 'Sea turtles can die after eating plastic bags that look like jellyfish.', answer: true },
        { type: 'mcq', prompt: 'Which health problem is most linked to air pollution?', options: ['Asthma', 'Short sight', 'Broken bones', 'Tooth decay'], answer: 0 },
        { type: 'fill', prompt: 'Tiny pieces of plastic that enter food chains are called ___.', answers: ['microplastics', 'micro-plastics'] },
      ],
    },
    {
      id: 'endangered',
      title: 'Endangered Species in Lebanon',
      rules: [
        {
          title: 'Endangered and extinct',
          points: ['An *endangered* species has so few individuals left that it may disappear.', 'An *extinct* species has disappeared completely; it can *never* come back.', 'A species can also be *locally extinct*: gone from one country but still alive elsewhere.'],
          examples: ['The *Syrian brown bear* and the *leopard* once lived in Lebanon’s mountains but disappeared from the country long ago.'],
        },
        {
          title: 'Threatened species in Lebanon',
          points: ['*Loggerhead* and *green sea turtles*: they lay their eggs on sandy beaches such as Tyre; threatened by beach building, lights and plastic.', '*Mediterranean monk seal*: one of the rarest seals in the world.', '*Striped hyena*: often killed by people out of fear.', '*Cedar forests*: threatened by *climate change* (warmer, drier winters) and *insect pests*.', '*Migrating birds* (storks, eagles, pelicans): Lebanon is on a major migration route, and *illegal hunting* kills huge numbers.'],
        },
        {
          title: 'Main threats',
          points: ['*Habitat destruction* (building, fires, quarries) · *hunting* and *poaching* · *pollution* · *climate change* · *invasive species* brought from elsewhere.'],
          tip: 'Habitat destruction is the number one threat to wildlife worldwide.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each species with its main threat in Lebanon.', pairs: [['Sea turtles', 'Buildings and lights on nesting beaches'], ['Migrating storks', 'Illegal hunting'], ['Striped hyena', 'Being killed out of fear'], ['Cedar forests', 'Climate change and insect pests']] },
        { type: 'mcq', prompt: 'A species that has completely disappeared from the Earth is…', options: ['endangered', 'endemic', 'extinct', 'invasive'], answer: 2 },
        { type: 'tf', prompt: 'An extinct species can come back if we protect its habitat.', answer: false, explain: 'Extinction is for ever. This is why we must protect endangered species before it is too late.' },
        { type: 'sort', prompt: 'Threat or protection?', groups: ['Threat', 'Protection'], items: [['Hunting migrating birds', 0], ['Turning off beach lights during nesting season', 1], ['Building a resort on a nesting beach', 0], ['Banning hunting in a reserve', 1], ['Throwing plastic into the sea', 0]] },
        { type: 'mcq', prompt: 'Which animal once lived in Lebanon but is now locally extinct?', options: ['The Syrian brown bear', 'The house sparrow', 'The cat', 'The honey bee'], answer: 0 },
        { type: 'fill', prompt: 'Hunting animals illegally is called ___.', answers: ['poaching'] },
      ],
    },
    {
      id: 'reserves-sustainable',
      title: 'Nature Reserves and Sustainable Choices',
      rules: [
        {
          title: 'Nature reserves in Lebanon',
          points: ['A *nature reserve* is a protected area where wildlife and habitats are protected by law.', '*Shouf Biosphere Reserve*: the largest, with ancient cedar forests.', '*Horsh Ehden* (north): rare trees and plants.', '*Palm Islands* (off Tripoli): sea birds and turtles.', '*Tyre Coast*: turtle nesting beaches and wetlands.', '*Jabal Moussa* (Keserwan): forests and wildlife.'],
          tip: 'In a reserve: stay on the paths, no hunting, no fires, no picking plants, take your rubbish home.',
        },
        {
          title: 'Sustainable choices',
          points: ['*Sustainable* means meeting our needs today without harming the needs of future generations.', 'The *3 Rs*: *Reduce* (buy less, avoid single-use plastic), *Reuse* (refill bottles, use cloth bags), *Recycle* (sort paper, plastic, glass, metal).', 'Save *water* and *electricity*; use *solar* energy, public transport or walk.', 'Buy *local* and seasonal food; compost food waste; plant native trees.'],
          examples: ['Lina takes a cloth bag to the market in Saida instead of taking ten plastic bags.'],
          tip: '*Reduce* comes first: the best waste is the waste you never make.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each reserve with what it is known for.', pairs: [['Shouf Biosphere Reserve', 'Ancient cedar forests'], ['Palm Islands', 'Sea birds off Tripoli'], ['Tyre Coast', 'Turtle nesting beaches'], ['Horsh Ehden', 'Rare trees in the north']] },
        { type: 'sort', prompt: 'Reduce, reuse or recycle?', groups: ['Reduce', 'Reuse', 'Recycle'], items: [['Refusing a plastic straw', 0], ['Refilling a water bottle', 1], ['Putting cans in the metal bin', 2], ['Buying fewer packaged snacks', 0], ['Using an old jar to store spices', 1], ['Sorting paper for the recycling centre', 2]] },
        { type: 'mcq', prompt: 'Which is NOT allowed in a nature reserve?', options: ['Walking on the paths', 'Watching birds', 'Making a barbecue fire', 'Taking photos'], answer: 2 },
        { type: 'tf', prompt: 'Sustainable development means using all resources as fast as possible.', answer: false, explain: 'It means meeting our needs without harming the needs of future generations.' },
        { type: 'mcq', prompt: 'Which choice saves the most energy for a short trip to school 800 m away?', options: ['Going by car', 'Walking', 'Going by taxi', 'Going by motorbike'], answer: 1 },
        { type: 'fill', prompt: 'The first and most important of the 3 Rs is ___.', answers: ['reduce'] },
      ],
    },
  ],
};
