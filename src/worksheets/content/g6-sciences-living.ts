import type { Unit } from '../types';

export const g6SciencesLiving: Unit = {
  id: 'g6-sci-living',
  grade: 6,
  subject: 'sciences',
  title: 'Living Things',
  summary: 'What makes something alive, the cell as a building block, animals and plants, vertebrates and invertebrates, and adaptation.',
  lessons: [
    {
      id: 'signs-of-life',
      title: 'What Makes Something Alive?',
      rules: [
        {
          title: 'Living things share the same signs',
          points: [
            'Every living thing *feeds* (takes in food or makes it), *breathes*, *grows*, *reproduces* (makes young) and *responds* to what happens around it.',
            'Living things also *get rid of waste* and most animals *move* from place to place. Plants move slowly, for example their leaves turn towards the light.',
            'A living thing is also called an *organism*. Every organism is born, grows, ages and finally *dies*: this is its *life cycle*.',
          ],
          examples: ['A cat eats, breathes, grows, has kittens and runs when it hears a dog → it is living.', 'A bean plant grows towards a window → it responds to light.'],
        },
        {
          title: 'Living or non-living?',
          points: [
            'A *non-living* thing (a stone, a car, water) does not show all the signs of life.',
            'Something can show *one* sign without being alive: a car moves and a fire "grows", but they do not reproduce or grow by feeding.',
          ],
          tip: 'Check *all* the signs, not just one. A dry seed looks dead, but it is alive: it can grow into a new plant.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Living or non-living?', groups: ['Living', 'Non-living'], items: [['Olive tree', 0], ['Stone', 1], ['Mushroom', 0], ['Bicycle', 1], ['Goldfish', 0], ['Plastic bottle', 1]] },
        { type: 'mcq', prompt: 'Which of these is a sign of life?', options: ['Being hard', 'Reproducing', 'Being shiny', 'Being heavy'], answer: 1 },
        { type: 'tf', prompt: 'A car moves, so it is a living thing.', answer: false, explain: 'A car moves, but it does not feed, grow or reproduce. One sign is not enough.' },
        { type: 'match', prompt: 'Match each example with the sign of life it shows.', pairs: [['A hen lays eggs', 'Reproduction'], ['A puppy becomes a big dog', 'Growth'], ['A goat eats grass', 'Feeding'], ['You pull your hand away from a hot pan', 'Response']] },
        { type: 'fill', prompt: 'Another word for a living thing is an ___.', answers: ['organism'] },
        { type: 'tf', prompt: 'A dry bean seed is alive, because it can grow into a new plant.', answer: true },
      ],
    },
    {
      id: 'cells',
      title: 'Cells: the Building Blocks of Life',
      rules: [
        {
          title: 'Living things are made of cells',
          points: [
            'All living things are made of tiny units called *cells*.',
            'Most cells are too small to see with the naked eye: we use a *microscope*.',
            'Some living things are made of *one cell* only (bacteria, yeast). Plants and animals are made of *many cells*.',
          ],
          examples: ['Your body is made of millions of millions of cells: skin cells, blood cells, nerve cells…'],
        },
        {
          title: 'The main parts of a cell',
          points: [
            '*Membrane*: the thin outer layer that holds the cell together.',
            '*Cytoplasm*: the jelly inside the cell.',
            '*Nucleus*: the control centre of the cell.',
            'Plant cells also have a strong *cell wall* around the membrane.',
          ],
          tip: 'A cell is not a "room" with empty space: it is filled with cytoplasm.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which instrument do we use to see most cells?', options: ['A telescope', 'A microscope', 'A thermometer', 'A balance'], answer: 1 },
        { type: 'match', prompt: 'Match each part of the cell with its description.', pairs: [['Nucleus', 'Control centre'], ['Membrane', 'Thin outer layer'], ['Cytoplasm', 'Jelly inside the cell'], ['Cell wall', 'Strong layer in plant cells only']] },
        { type: 'tf', prompt: 'All living things are made of cells.', answer: true },
        { type: 'tf', prompt: 'Animal cells have a cell wall.', answer: false, explain: 'Only plant cells have a cell wall. Animal cells have a membrane only.' },
        { type: 'fill', prompt: 'The control centre of a cell is the ___.', answers: ['nucleus'] },
        { type: 'mcq', prompt: 'A living thing made of only one cell is…', options: ['a cat', 'an oak tree', 'a bacterium', 'a human'], answer: 2 },
      ],
    },
    {
      id: 'animals-plants',
      title: 'Animals and Plants',
      rules: [
        {
          title: 'How they feed',
          points: [
            '*Plants* make their own food in their green leaves, using sunlight.',
            '*Animals* cannot make their own food: they must *eat* plants or other animals.',
          ],
          examples: ['A sheep eats grass; a fox eats rabbits; a fig tree makes its own food.'],
        },
        {
          title: 'Other differences',
          points: [
            'Most animals can *move from place to place*; plants stay fixed in the ground by their roots.',
            'Plants are usually *green*; animals are not.',
          ],
        },
        {
          title: 'What animals eat',
          points: [
            '*Herbivores* eat only plants (rabbit, cow, goat).',
            '*Carnivores* eat only other animals (lion, eagle, shark).',
            '*Omnivores* eat both plants and animals (human, bear, chicken).',
          ],
          tip: 'Do not mix up *herbi*vore (herbs = plants) and *carni*vore (carne = meat).',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Herbivore, carnivore or omnivore?', groups: ['Herbivore', 'Carnivore', 'Omnivore'], items: [['Cow', 0], ['Lion', 1], ['Human', 2], ['Rabbit', 0], ['Eagle', 1], ['Bear', 2]] },
        { type: 'mcq', prompt: 'Which can make its own food?', options: ['A goat', 'A lemon tree', 'A cat', 'A fish'], answer: 1 },
        { type: 'tf', prompt: 'Animals must eat plants or other animals to get food.', answer: true },
        { type: 'fill', prompt: 'An animal that eats only plants is a ___.', answers: ['herbivore'] },
        { type: 'mcq', prompt: 'Which statement is true for most plants?', options: ['They move from place to place', 'They eat insects', 'They stay fixed in the ground by their roots', 'They are never green'], answer: 2 },
        { type: 'tf', prompt: 'A bear eats fish and berries, so it is a carnivore.', answer: false, explain: 'It eats both animals and plants, so it is an omnivore.' },
      ],
    },
    {
      id: 'vertebrates-invertebrates',
      title: 'Vertebrates and Invertebrates',
      rules: [
        {
          title: 'With or without a backbone',
          points: [
            '*Vertebrates* have a *backbone* (spine) inside their body.',
            '*Invertebrates* have *no backbone*. Most animals on Earth are invertebrates.',
          ],
          examples: ['Vertebrates: fish, frog, lizard, pigeon, cat, human.', 'Invertebrates: snail, earthworm, bee, spider, octopus.'],
        },
        {
          title: 'Body coverings of vertebrates',
          points: [
            'Fish and reptiles: *scales*.',
            'Birds: *feathers*.',
            'Mammals: *hair or fur*.',
            'Amphibians (frogs): *smooth, moist skin*.',
          ],
          tip: 'An octopus and a snail have a soft body with *no bones at all*: they are invertebrates, even if they are big.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Vertebrate or invertebrate?', groups: ['Vertebrate', 'Invertebrate'], items: [['Pigeon', 0], ['Snail', 1], ['Frog', 0], ['Bee', 1], ['Shark', 0], ['Earthworm', 1], ['Octopus', 1]] },
        { type: 'mcq', prompt: 'What do all vertebrates have?', options: ['Feathers', 'A backbone', 'Six legs', 'A shell'], answer: 1 },
        { type: 'match', prompt: 'Match each animal with its body covering.', pairs: [['Sparrow', 'Feathers'], ['Goat', 'Hair'], ['Sardine', 'Scales'], ['Frog', 'Smooth, moist skin']] },
        { type: 'tf', prompt: 'Most animals on Earth are invertebrates.', answer: true },
        { type: 'fill', prompt: 'Another name for the backbone is the ___.', answers: ['spine', 'vertebral column', 'spinal column'] },
        { type: 'mcq', prompt: 'An octopus is a big animal with no bones. It is…', options: ['a vertebrate', 'an invertebrate', 'a fish', 'a mammal'], answer: 1 },
      ],
    },
    {
      id: 'adaptation',
      title: 'Adaptation',
      rules: [
        {
          title: 'What is adaptation?',
          points: [
            'The place where a living thing lives is its *habitat* (forest, desert, sea, pond).',
            'An *adaptation* is a feature that helps a living thing *survive* in its habitat.',
          ],
          examples: ['A fish has *gills* to breathe in water and *fins* to swim.', 'A duck has *webbed feet* to paddle.'],
        },
        {
          title: 'Examples of adaptations',
          points: [
            '*Camel* (desert): stores fat in its hump, wide feet that do not sink in sand, long eyelashes against sand.',
            '*Polar bear* (cold): thick fur and a thick layer of fat; white colour to hide in the snow.',
            '*Cactus* (desert): spines instead of wide leaves (it loses less water) and a thick stem that stores water.',
            '*Chameleon*: changes colour to hide (*camouflage*).',
          ],
          tip: 'An animal does not choose its adaptation. It is born with these features.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each living thing with one of its adaptations.', pairs: [['Camel', 'Wide feet that do not sink in sand'], ['Fish', 'Gills to breathe in water'], ['Polar bear', 'Thick fur and fat'], ['Duck', 'Webbed feet']] },
        { type: 'fill', prompt: 'The place where an animal or plant lives is its ___.', answers: ['habitat'] },
        { type: 'mcq', prompt: 'Why does a cactus have spines instead of wide leaves?', options: ['To lose less water', 'To catch insects', 'To grow faster', 'To make more flowers'], answer: 0 },
        { type: 'tf', prompt: 'A white polar bear is hard to see in the snow. This helps it to hunt.', answer: true },
        { type: 'mcq', prompt: 'Hiding by having the same colour as the surroundings is called…', options: ['migration', 'camouflage', 'reproduction', 'germination'], answer: 1 },
        { type: 'sort', prompt: 'Is this adaptation useful in a hot desert or in the cold Arctic?', groups: ['Hot desert', 'Cold Arctic'], items: [['Hump of stored fat to live without food', 0], ['Thick white fur', 1], ['Thick stem that stores water', 0], ['Thick layer of fat to keep warm', 1], ['Long eyelashes against blowing sand', 0]] },
      ],
    },
  ],
};
