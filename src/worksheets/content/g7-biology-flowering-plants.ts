import type { Unit } from '../types';

export const g7BiologyFloweringPlants: Unit = {
  id: 'g7-bio-flowering-plants',
  grade: 7,
  subject: 'biology',
  title: 'Reproduction in Flowering Plants',
  summary: 'The parts of a flower, pollination, fertilisation, how seeds and fruits form and spread, and how seeds germinate.',
  lessons: [
    {
      id: 'flower-parts',
      title: 'Parts of a Flower',
      rules: [
        {
          title: 'The outer parts',
          points: [
            '*Sepals*: small green leaf-like parts that *protect the flower bud*.',
            '*Petals*: often large and brightly coloured to *attract insects*.',
          ],
        },
        {
          title: 'The male part: the stamen',
          points: ['Each *stamen* = *anther* + *filament*.', 'The *anther* makes *pollen grains* (which carry the male sex cells).', 'The *filament* is the stalk that holds the anther up.'],
        },
        {
          title: 'The female part: the carpel (pistil)',
          points: [
            '*Stigma*: the sticky top that *receives pollen*.',
            '*Style*: the stalk joining the stigma to the ovary.',
            '*Ovary*: contains the *ovules* (each ovule holds a female sex cell, the egg).',
          ],
          tip: 'Most flowers have *both* male and female parts in the same flower.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of this flower.', figure: 'g7-bio-flower', labels: ['Petal', 'Sepal', 'Anther', 'Filament', 'Stigma', 'Ovary'], extra: ['Root', 'Leaf'] },
        { type: 'match', prompt: 'Match each part of the flower with its role.', pairs: [['Sepal', 'Protects the flower bud'], ['Petal', 'Attracts insects'], ['Anther', 'Makes pollen'], ['Stigma', 'Receives pollen'], ['Ovary', 'Contains the ovules']] },
        { type: 'sort', prompt: 'Male or female part of the flower?', groups: ['Male (stamen)', 'Female (carpel)'], items: [['Anther', 0], ['Stigma', 1], ['Filament', 0], ['Style', 1], ['Ovary', 1]] },
        { type: 'fill', prompt: 'The anther and the filament together form the ___.', answers: ['stamen'] },
        { type: 'mcq', prompt: 'Where are the ovules found?', options: ['In the anther', 'In the ovary', 'In the petals', 'In the sepals'], answer: 1 },
        { type: 'tf', prompt: 'The stigma makes pollen grains.', answer: false, explain: 'Pollen is made in the anther; the stigma receives pollen.' },
      ],
    },
    {
      id: 'pollination',
      title: 'Pollination',
      rules: [
        {
          title: 'What is pollination?',
          points: [
            '*Pollination* is the transfer of *pollen* from an *anther* to a *stigma*.',
            '*Self-pollination*: pollen goes to a stigma of the *same* flower or the same plant.',
            '*Cross-pollination*: pollen goes to a stigma of *another plant* of the same species.',
          ],
        },
        {
          title: 'Insect-pollinated flowers',
          points: ['*Large, brightly coloured* petals, *scent* and *nectar* to attract insects such as bees.', 'Anthers and stigma are *inside* the flower, so insects brush against them.', 'Pollen is *sticky or spiky* and made in small amounts. e.g. rose, orange blossom, sunflower.'],
        },
        {
          title: 'Wind-pollinated flowers',
          points: ['Small, *dull green* petals (or none), *no scent*, *no nectar*.', 'Anthers and *feathery stigmas hang outside* the flower to release and catch pollen.', 'Pollen is *light, smooth* and made in *huge amounts*. e.g. grasses, wheat, maize.'],
          tip: 'Wind is wasteful: most pollen never reaches a stigma, so wind-pollinated flowers make a lot of it.',
        },
      ],
      questions: [
        { type: 'fill', prompt: 'The transfer of pollen from an anther to a stigma is called ___.', answers: ['pollination'] },
        { type: 'sort', prompt: 'Is this feature typical of insect-pollinated or wind-pollinated flowers?', groups: ['Insect-pollinated', 'Wind-pollinated'], items: [['Brightly coloured petals', 0], ['Feathery stigma hanging outside', 1], ['Nectar and scent', 0], ['Light, smooth pollen in huge amounts', 1], ['Sticky pollen', 0], ['Small dull green petals', 1]] },
        { type: 'mcq', prompt: 'Why do some flowers produce nectar?', options: ['To make seeds', 'To attract insects', 'To protect the bud', 'To catch pollen from the wind'], answer: 1 },
        { type: 'mcq', prompt: 'Wheat flowers have no scent, no nectar and feathery stigmas. How are they pollinated?', options: ['By insects', 'By wind', 'By water', 'By birds'], answer: 1 },
        { type: 'tf', prompt: 'In cross-pollination, pollen moves to a flower on a different plant of the same species.', answer: true },
        { type: 'mcq', prompt: 'Why do wind-pollinated flowers make huge amounts of pollen?', options: ['Because insects eat most of it', 'Because most pollen carried by wind never reaches a stigma', 'Because their pollen is heavy', 'Because they have no anthers'], answer: 1 },
      ],
    },
    {
      id: 'fertilisation',
      title: 'Fertilisation, Seeds and Fruits',
      rules: [
        {
          title: 'From pollen to fertilisation',
          points: [
            'A pollen grain lands on the *stigma* and grows a *pollen tube* down through the *style*.',
            'The tube reaches the *ovary* and enters an *ovule*.',
            '*Fertilisation*: the *male nucleus* from the pollen *fuses* with the *female nucleus* (egg) in the ovule. This forms a *zygote*.',
          ],
          tip: 'Pollination and fertilisation are different: pollination moves pollen; fertilisation is the fusing of the male and female nuclei.',
        },
        {
          title: 'After fertilisation',
          points: [
            'The *ovule* becomes a *seed* (the zygote becomes the embryo).',
            'The *ovary* becomes the *fruit*, which protects the seeds.',
            'Petals, sepals and stamens dry up and fall off.',
          ],
          examples: ['A tomato, a cucumber and a pepper are fruits in biology: they develop from an ovary and contain seeds.', 'An apricot has *one* seed (one ovule fertilised); a watermelon has many.'],
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put these events in order.', items: ['Pollen lands on the stigma', 'A pollen tube grows down the style', 'The tube enters an ovule', 'Male and female nuclei fuse', 'The ovule becomes a seed'] },
        { type: 'match', prompt: 'What does each part become after fertilisation?', pairs: [['Ovule', 'Seed'], ['Ovary', 'Fruit'], ['Petals', 'Dry up and fall off']] },
        { type: 'mcq', prompt: 'What is fertilisation?', options: ['Pollen moving from anther to stigma', 'The fusion of the male and female nuclei', 'A seed starting to grow', 'Seeds spreading away from the plant'], answer: 1 },
        { type: 'tf', prompt: 'Biologically, a tomato is a fruit.', answer: true, explain: 'It develops from the ovary of a flower and contains seeds.' },
        { type: 'fill', prompt: 'The pollen ___ grows down through the style to reach the ovule.', answers: ['tube'] },
        { type: 'num', prompt: 'A pea pod contains 7 seeds. How many ovules were fertilised?', answer: 7, explain: 'Each seed develops from one fertilised ovule.' },
      ],
    },
    {
      id: 'dispersal',
      title: 'Seed and Fruit Dispersal',
      rules: [
        {
          title: 'Why spread seeds?',
          points: [
            '*Dispersal* means carrying seeds *away from the parent plant*.',
            'It *reduces competition* for light, water and mineral salts, and lets the plant *colonise new places*.',
          ],
        },
        {
          title: 'Four ways',
          points: [
            '*Wind*: light fruits with *wings* or *hairy parachutes*. e.g. sycamore, dandelion.',
            '*Animals*: *juicy fruits* are eaten and seeds pass out in droppings (fig, cherry); fruits with *hooks* stick to fur (burdock).',
            '*Water*: fruits that *float*, with air spaces. e.g. coconut.',
            '*Self (explosion)*: the pod dries and *bursts*, throwing seeds out. e.g. pea, bean, squirting cucumber.',
          ],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'How is each fruit or seed dispersed?', groups: ['Wind', 'Animals', 'Water or explosion'], items: [['Dandelion', 0], ['Fig', 1], ['Coconut', 2], ['Sycamore', 0], ['Burdock with hooks', 1], ['Pea pod', 2]] },
        { type: 'mcq', prompt: 'Why is it useful for seeds to be carried away from the parent plant?', options: ['To get more light, water and minerals with less competition', 'To make the parent plant grow taller', 'To make more pollen', 'To protect the flower'], answer: 0 },
        { type: 'match', prompt: 'Match each feature with its dispersal method.', pairs: [['Hairy parachute', 'Wind'], ['Hooks', 'Sticking to animal fur'], ['Juicy, sweet flesh', 'Eaten by animals'], ['Fibrous fruit that floats', 'Water']] },
        { type: 'tf', prompt: 'Seeds of juicy fruits can pass through an animal\'s gut and grow far away.', answer: true },
        { type: 'fill', prompt: 'Carrying seeds away from the parent plant is called seed ___.', answers: ['dispersal'] },
        { type: 'mcq', prompt: 'A dry bean pod splits suddenly and throws its seeds. This is dispersal by…', options: ['wind', 'water', 'self (explosion)', 'animals'], answer: 2 },
      ],
    },
    {
      id: 'germination',
      title: 'Germination',
      rules: [
        {
          title: 'Inside a seed',
          points: [
            '*Seed coat* (testa): protects the seed.',
            '*Embryo*: the young plant, with a *radicle* (becomes the root) and a *plumule* (becomes the shoot).',
            '*Cotyledons*: the *food store* used by the embryo until it has green leaves.',
          ],
        },
        {
          title: 'Germination and its conditions',
          points: [
            '*Germination* is when a seed starts to grow into a young plant (seedling).',
            'A seed needs three conditions: *water*, *oxygen (air)* and a *suitable temperature* (warmth).',
            '*Light is not needed* for germination: seeds germinate underground. (The seedling needs light later for photosynthesis.)',
            'The *radicle* comes out first and grows *down*; then the plumule grows *up*.',
          ],
        },
        {
          title: 'The classic experiment',
          points: ['Tube A: moist cotton, warm, air → *germinates*.', 'Tube B: dry cotton → no (no water).', 'Tube C: boiled water covered with oil → no (no oxygen).', 'Tube D: moist cotton in a fridge → no or very slow (too cold).'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Is it needed for a seed to germinate?', groups: ['Needed', 'Not needed'], items: [['Water', 0], ['Oxygen', 0], ['Warmth', 0], ['Light', 1], ['Fertiliser', 1]] },
        { type: 'match', prompt: 'Match each part of the seed with its role.', pairs: [['Seed coat', 'Protects the seed'], ['Radicle', 'Becomes the root'], ['Plumule', 'Becomes the shoot'], ['Cotyledon', 'Stores food']] },
        { type: 'mcq', prompt: 'Seeds are placed on dry cotton in a warm room. Why do they not germinate?', options: ['No light', 'No water', 'No oxygen', 'Too cold'], answer: 1 },
        { type: 'mcq', prompt: 'Seeds are placed in boiled (cooled) water with a layer of oil on top. Which condition is missing?', options: ['Water', 'Warmth', 'Oxygen', 'Light'], answer: 2, explain: 'Boiling removes the dissolved air and the oil stops new air dissolving.' },
        { type: 'tf', prompt: 'Seeds need light to germinate.', answer: false, explain: 'Seeds germinate underground in the dark; the seedling only needs light later.' },
        { type: 'fill', prompt: 'The first part of the embryo to come out of a germinating seed is the ___.', answers: ['radicle'] },
      ],
    },
  ],
};
