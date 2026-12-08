import type { Unit } from '../types';

export const g7BiologyEcosystems: Unit = {
  id: 'g7-bio-ecosystems',
  grade: 7,
  subject: 'biology',
  title: 'Ecosystems and Food Chains',
  summary: 'Living and non-living parts of an ecosystem, feeding relationships in food chains and webs, and how humans affect nature in Lebanon.',
  lessons: [
    {
      id: 'ecosystem',
      title: 'What Is an Ecosystem?',
      rules: [
        {
          title: 'Living + non-living',
          points: [
            'An *ecosystem* is all the *living things* in an area together with their *non-living environment*, and how they interact.',
            '*Biotic* (living) factors: plants, animals, fungi, bacteria.',
            '*Abiotic* (non-living) factors: *light*, *temperature*, *water*, *soil*, *air*, wind.',
          ],
          examples: ['A cedar forest in the Qadisha valley, a pond, the rocky shore at Byblos: each is an ecosystem.'],
        },
        {
          title: 'Key words',
          points: [
            '*Habitat*: the place where an organism lives (e.g. a pond is the habitat of a frog).',
            '*Population*: all the organisms of *one species* living in an area (e.g. all the goats on a mountain).',
            '*Community*: all the populations of *different species* living in the same area.',
          ],
          tip: 'Population = one species; community = many species.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Biotic (living) or abiotic (non-living) factor?', groups: ['Biotic', 'Abiotic'], items: [['Oak tree', 0], ['Temperature', 1], ['Earthworm', 0], ['Sunlight', 1], ['Mushroom', 0], ['Rainfall', 1]] },
        { type: 'fill', prompt: 'The place where an organism lives is called its ___.', answers: ['habitat'] },
        { type: 'mcq', prompt: 'All the goldfish living in one pond form a…', options: ['community', 'population', 'ecosystem', 'habitat'], answer: 1, explain: 'A population is made of one species only.' },
        { type: 'match', prompt: 'Match each word with its meaning.', pairs: [['Ecosystem', 'Living things and their non-living environment'], ['Community', 'All the species living in an area'], ['Population', 'All the individuals of one species in an area'], ['Habitat', 'The place where an organism lives']] },
        { type: 'tf', prompt: 'Soil and water are abiotic factors.', answer: true },
        { type: 'mcq', prompt: 'What does an ecosystem include?', options: ['Only the plants', 'Only the animals', 'Only the light, water and soil', 'The living things and their non-living environment'], answer: 3, explain: 'An ecosystem includes both the living organisms and the non-living factors.' },
      ],
    },
    {
      id: 'feeding-roles',
      title: 'Producers, Consumers and Decomposers',
      rules: [
        {
          title: 'Producers',
          points: ['*Producers* make their own food by *photosynthesis*: green plants and algae.', 'Every food chain *starts with a producer*.'],
        },
        {
          title: 'Consumers',
          points: [
            '*Consumers* cannot make their own food; they eat other organisms.',
            '*Herbivores* eat only plants (goat, rabbit, grasshopper).',
            '*Carnivores* eat only other animals (fox, eagle, snake).',
            '*Omnivores* eat both plants and animals (human, bear, hedgehog).',
          ],
        },
        {
          title: 'Decomposers',
          points: [
            '*Decomposers* (bacteria and fungi) feed on *dead* plants and animals and on waste.',
            'They break them down and *return mineral salts to the soil*, which plants use again.',
          ],
          tip: 'Without decomposers, dead leaves and bodies would pile up and the soil would run out of mineral salts.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Sort each organism by its role.', groups: ['Producer', 'Consumer', 'Decomposer'], items: [['Olive tree', 0], ['Goat', 1], ['Mushroom', 2], ['Grass', 0], ['Eagle', 1], ['Soil bacteria', 2]] },
        { type: 'match', prompt: 'Match each type of consumer with its diet.', pairs: [['Herbivore', 'Plants only'], ['Carnivore', 'Animals only'], ['Omnivore', 'Plants and animals']] },
        { type: 'mcq', prompt: 'What do decomposers return to the soil?', options: ['Oxygen', 'Mineral salts', 'Sunlight', 'Seeds'], answer: 1 },
        { type: 'fill', prompt: 'Green plants are called ___ because they make their own food.', answers: ['producers', 'producer'] },
        { type: 'tf', prompt: 'A human is an omnivore.', answer: true },
        { type: 'mcq', prompt: 'A rabbit eats only grass and leaves. It is a…', options: ['producer', 'herbivore', 'carnivore', 'decomposer'], answer: 1 },
      ],
    },
    {
      id: 'food-chains',
      title: 'Food Chains',
      rules: [
        {
          title: 'Reading a food chain',
          points: [
            'A *food chain* shows *who eats whom*, and how *energy passes* from one organism to the next.',
            'The *arrow* means "*is eaten by*": it points *towards the eater*, in the direction energy flows.',
            'A food chain always *starts with a producer*.',
          ],
          examples: ['grass → grasshopper → lizard → snake → eagle'],
          tip: 'Do not draw the arrow from the eater to its food. "grass → rabbit" is right; "rabbit → grass" is wrong.',
        },
        {
          title: 'Levels in a food chain',
          points: [
            '*Producer* → *primary consumer* (herbivore) → *secondary consumer* → *tertiary consumer*…',
            'In the example: grass = producer; grasshopper = primary consumer; lizard = secondary; snake = tertiary; eagle = the *top predator*.',
            'Energy is *lost* at each step (movement, heat), so food chains are usually short (4 or 5 links).',
          ],
        },
      ],
      questions: [
        { type: 'order', prompt: 'Build the food chain in the right order.', items: ['Grass', 'Grasshopper', 'Lizard', 'Snake', 'Eagle'] },
        { type: 'mcq', prompt: 'In a food chain, what does the arrow mean?', options: ['"eats"', '"is eaten by"', '"lives with"', '"is bigger than"'], answer: 1 },
        { type: 'mcq', prompt: 'In "algae → small fish → tuna → shark", which is the secondary consumer?', options: ['Algae', 'Small fish', 'Tuna', 'Shark'], answer: 2, explain: 'Small fish is the primary consumer (eats the producer); tuna eats it, so tuna is the secondary consumer.' },
        { type: 'num', prompt: 'How many consumers are there in "grass → goat → wolf"?', answer: 2 },
        { type: 'tf', prompt: 'A food chain can start with a herbivore.', answer: false, explain: 'Every food chain starts with a producer (a green plant or algae).' },
        { type: 'fill', prompt: 'The animal at the end of a food chain that is not eaten by any other animal is the top ___.', answers: ['predator', 'consumer', 'carnivore'] },
      ],
    },
    {
      id: 'food-webs',
      title: 'Food Webs',
      rules: [
        {
          title: 'From chains to webs',
          points: [
            'Most animals eat more than one kind of food and are eaten by more than one predator.',
            'A *food web* is made of several *food chains linked together*.',
          ],
        },
        {
          title: 'Our example web',
          figure: 'g7-bio-food-web',
          points: [
            'Grass is eaten by *rabbits* and *grasshoppers*.',
            'Rabbits are eaten by *foxes* and *eagles*.',
            'Grasshoppers are eaten by *birds* and *lizards*.',
            'Lizards are eaten by *snakes*; snakes are eaten by *eagles*.',
          ],
          examples: ['One chain from this web: grass → grasshopper → lizard → snake → eagle.'],
        },
        {
          title: 'Removing a species',
          points: [
            'If a species disappears, the others in the web are affected.',
            'Its *prey* usually *increases* (fewer are eaten).',
            'Its *predators* usually *decrease*, unless they can eat something else.',
          ],
          examples: ['If all foxes disappear → rabbits increase → grass decreases (more is eaten).'],
          tip: 'An animal that has several foods is less affected when one food disappears.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'How many different food chains are there in the example web?', figure: 'g7-bio-food-web', answer: 4, explain: 'grass → rabbit → fox; grass → rabbit → eagle; grass → grasshopper → bird; grass → grasshopper → lizard → snake → eagle.' },
        { type: 'mcq', prompt: 'In the example web, all the grasshoppers die. What happens to the lizards?', figure: 'g7-bio-food-web', options: ['They increase', 'They decrease', 'Nothing happens', 'They start eating grass'], answer: 1, explain: 'Grasshoppers are the only food of the lizards in this web.' },
        { type: 'mcq', prompt: 'In the example web, all the foxes are hunted. What happens first to the rabbits?', figure: 'g7-bio-food-web', options: ['They increase', 'They decrease', 'They disappear', 'They become carnivores'], answer: 0 },
        { type: 'sort', prompt: 'In the example web, sort the organisms.', figure: 'g7-bio-food-web', groups: ['Producer', 'Herbivore', 'Carnivore'], items: [['Grass', 0], ['Rabbit', 1], ['Grasshopper', 1], ['Fox', 2], ['Snake', 2], ['Lizard', 2]] },
        { type: 'tf', prompt: 'A food web is made of several linked food chains.', answer: true },
        { type: 'mcq', prompt: 'In the example web, which animal eats both rabbits and snakes?', figure: 'g7-bio-food-web', options: ['Fox', 'Bird', 'Eagle', 'Lizard'], answer: 2 },
      ],
    },
    {
      id: 'human-impact',
      title: 'Human Impact and Protecting the Environment',
      rules: [
        {
          title: 'How humans harm ecosystems',
          points: [
            '*Deforestation*: cutting and burning forests destroys habitats. Lebanon\'s cedar forests once covered large areas of the mountains; only small groves remain today.',
            '*Forest fires*, often started by people, destroy pine and oak forests every summer.',
            '*Pollution*: sewage, rubbish and plastic thrown into rivers and the Mediterranean harm fish, *sea turtles* and other marine life.',
            '*Over-hunting*: shooting migratory birds that pass over Lebanon reduces their populations.',
            '*Pesticides* can kill useful insects such as bees and poison the animals that eat them.',
          ],
        },
        {
          title: 'How we protect nature',
          points: [
            '*Nature reserves* protect habitats: e.g. the *Shouf Biosphere Reserve* (cedars), *Horsh Ehden*, the *Palm Islands* near Tripoli and the *Tyre Coast* reserve (sea turtles).',
            'The *Qadisha Valley* and the *Forest of the Cedars of God* are a UNESCO *World Heritage Site*.',
            '*Reforestation*: planting new cedars and other native trees.',
            'Everyone can help: *reduce, reuse, recycle*, use less plastic, never leave rubbish on beaches or in forests, never light fires in the woods, and respect hunting laws.',
          ],
          tip: 'Protecting one species means protecting its whole *habitat* and food web.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Does this action harm or protect the environment?', groups: ['Harms', 'Protects'], items: [['Throwing plastic bags into the sea', 0], ['Planting cedar seedlings', 1], ['Lighting a barbecue fire in a dry forest', 0], ['Creating a nature reserve', 1], ['Shooting migratory birds', 0], ['Recycling bottles', 1]] },
        { type: 'mcq', prompt: 'Why is plastic in the Mediterranean dangerous for sea turtles?', options: ['It makes the water warmer', 'Turtles mistake it for food and can choke or starve', 'It gives turtles too much food', 'It helps turtles lay eggs'], answer: 1 },
        { type: 'fill', prompt: 'Cutting down forests on a large scale is called ___.', answers: ['deforestation'] },
        { type: 'tf', prompt: 'The Qadisha Valley and the Forest of the Cedars of God are a UNESCO World Heritage Site.', answer: true },
        { type: 'mcq', prompt: 'Which is the best long-term way to protect a rare species?', options: ['Keeping one animal in a cage', 'Protecting its whole habitat', 'Feeding it once a year', 'Moving it to a city'], answer: 1 },
        { type: 'mcq', prompt: 'A farmer sprays strong pesticides on his fields. What may happen to the birds that eat the insects?', options: ['They are not affected at all', 'They may be poisoned and decrease', 'They will become producers', 'They will grow bigger'], answer: 1 },
      ],
    },
  ],
};
