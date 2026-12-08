import type { Unit } from '../types';

export const g6SciencesPlants: Unit = {
  id: 'g6-sci-plants',
  grade: 6,
  subject: 'sciences',
  title: 'Plants',
  summary: 'The parts of a plant, what plants need to grow, seeds and germination, how plants make food, and plants of Lebanon.',
  lessons: [
    {
      id: 'plant-parts',
      title: 'The Parts of a Plant',
      rules: [
        {
          title: 'Four main parts',
          points: [
            '*Roots*: hold the plant firmly in the soil and take in *water* and *mineral salts*.',
            '*Stem*: holds the plant up and carries water from the roots to the leaves.',
            '*Leaves*: make the plant’s *food*, using sunlight.',
            '*Flower*: the part used for *reproduction*. It makes *seeds*.',
          ],
        },
        {
          title: 'Fruits and seeds',
          points: ['After flowering, part of the flower becomes a *fruit*. The fruit *protects the seeds* inside it.'],
          examples: ['An apple, a tomato and a cucumber are all fruits: they have seeds inside.'],
          tip: 'Water travels *up* the stem, from the roots to the leaves.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of this plant.', figure: 'g6-sci-plant-parts', labels: ['Flower', 'Leaf', 'Stem', 'Roots'], extra: ['Fruit', 'Seed'] },
        { type: 'match', prompt: 'Match each part with its main job.', pairs: [['Roots', 'Take in water from the soil'], ['Stem', 'Holds the plant up'], ['Leaves', 'Make food'], ['Flower', 'Makes seeds']] },
        { type: 'mcq', prompt: 'Which part of the plant protects the seeds?', options: ['The root', 'The fruit', 'The stem', 'The leaf'], answer: 1 },
        { type: 'tf', prompt: 'Water moves down the stem, from the leaves to the roots.', answer: false, explain: 'Roots take in water from the soil; the stem carries it up to the leaves.' },
        { type: 'fill', prompt: 'The part of the plant that holds it firmly in the soil is the ___.', answers: ['root', 'roots'] },
        { type: 'mcq', prompt: 'A tomato has seeds inside. So a tomato is…', options: ['a root', 'a leaf', 'a fruit', 'a stem'], answer: 2 },
      ],
    },
    {
      id: 'plant-needs',
      title: 'What Plants Need to Grow',
      rules: [
        {
          title: 'The needs of a green plant',
          points: [
            '*Light*: to make food.',
            '*Water*: taken in by the roots.',
            '*Air*: plants use a gas from the air (*carbon dioxide*).',
            '*Mineral salts* from the soil, and a suitable *temperature* (not too cold, not too hot).',
          ],
        },
        {
          title: 'A fair test',
          points: [
            'To find out if a plant needs light, use two *identical* plants. Change *only one thing*: one gets light, the other is kept in the dark. Everything else (water, soil, temperature) stays the same.',
          ],
          examples: ['After a week: the plant in the light is green and healthy; the plant in the dark is pale yellow and weak → plants need light.'],
          tip: 'If you change two things at once, you cannot know which one caused the result.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A plant kept in a dark cupboard for two weeks becomes…', options: ['greener and stronger', 'pale yellow and weak', 'covered with flowers', 'exactly the same'], answer: 1 },
        { type: 'sort', prompt: 'Does a green plant need it to grow well?', groups: ['Needed', 'Not needed'], items: [['Light', 0], ['Water', 0], ['Music', 1], ['Air', 0], ['Mineral salts', 0], ['Plastic', 1]] },
        { type: 'tf', prompt: 'In a fair test, we change only one thing at a time.', answer: true },
        { type: 'fill', prompt: 'Plants take in a gas from the air called carbon ___.', answers: ['dioxide'] },
        { type: 'mcq', prompt: 'Rami waters plant A but not plant B. Both are in the light. What is he testing?', options: ['If plants need light', 'If plants need water', 'If plants need soil', 'If plants need air'], answer: 1 },
        { type: 'mcq', prompt: 'Lina puts plant A in the light with water and plant B in the dark with no water. Why is this NOT a fair test?', options: ['She changed two things at once', 'She used two plants', 'She used water', 'The plants are green'], answer: 0, explain: 'If plant B dies, we cannot tell if it was because of the dark or the lack of water.' },
      ],
    },
    {
      id: 'seeds-germination',
      title: 'Seeds and Germination',
      rules: [
        {
          title: 'Inside a seed',
          points: [
            '*Seed coat*: the hard outer skin that protects the seed.',
            '*Embryo*: the baby plant, with a tiny root and a tiny shoot.',
            '*Food store*: food for the young plant until it has leaves to make its own.',
          ],
          examples: ['Soak a bean seed in water, open it in two: you can see the food store and the tiny embryo.'],
        },
        {
          title: 'Germination',
          points: [
            '*Germination* is when a seed starts to grow into a new plant.',
            'A seed needs *water*, *air* and *warmth* to germinate. It does *not* need light or soil to start.',
            'Order: the seed takes in water and swells → the seed coat splits → the *root* grows out first, downwards → the *shoot* grows upwards → the first green leaves appear.',
          ],
          tip: 'Seeds kept in a dry packet do not germinate: they have no water.',
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put the stages of germination of a bean in order.', items: ['The seed takes in water and swells', 'The seed coat splits', 'The root grows out', 'The shoot grows upwards', 'The first green leaves appear'] },
        { type: 'mcq', prompt: 'What comes out of the seed first during germination?', options: ['A leaf', 'A flower', 'The root', 'A fruit'], answer: 2 },
        { type: 'sort', prompt: 'Does a seed need it to germinate?', groups: ['Needed', 'Not needed'], items: [['Water', 0], ['Air', 0], ['Warmth', 0], ['Light', 1], ['Soil', 1]] },
        { type: 'tf', prompt: 'Bean seeds on wet cotton wool can germinate without soil.', answer: true },
        { type: 'match', prompt: 'Match each part of the seed with its job.', pairs: [['Seed coat', 'Protects the seed'], ['Embryo', 'Grows into the new plant'], ['Food store', 'Feeds the young plant']] },
        { type: 'fill', prompt: 'When a seed starts to grow into a new plant, we call it ___.', answers: ['germination'] },
      ],
    },
    {
      id: 'making-food',
      title: 'How Plants Make Their Food',
      rules: [
        {
          title: 'Food from light',
          points: [
            'Green plants make their own food in their *leaves*. This is called *photosynthesis*.',
            'The leaves need *light* (from the Sun), *water* (from the roots) and *carbon dioxide* (from the air).',
            'The plant makes *sugar* (its food) and gives out *oxygen* into the air.',
          ],
          examples: ['light + water + carbon dioxide → sugar + oxygen'],
        },
        {
          title: 'Why leaves are green',
          points: [
            'Leaves contain a green substance, *chlorophyll*, which traps the light energy.',
            'The oxygen made by plants is the oxygen that animals and people *breathe*.',
          ],
          tip: 'Plants do not get their food from the soil. The soil gives only *water and mineral salts*.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Where do plants make most of their food?', options: ['In the roots', 'In the leaves', 'In the soil', 'In the seeds'], answer: 1 },
        { type: 'sort', prompt: 'Is it used by the plant or made by the plant in photosynthesis?', groups: ['Used', 'Made'], items: [['Light', 0], ['Water', 0], ['Carbon dioxide', 0], ['Sugar', 1], ['Oxygen', 1]] },
        { type: 'fill', prompt: 'The green substance in leaves that traps light is ___.', answers: ['chlorophyll'] },
        { type: 'tf', prompt: 'Plants take their food ready-made from the soil.', answer: false, explain: 'Plants make their own food (sugar) in their leaves. The soil gives water and mineral salts only.' },
        { type: 'mcq', prompt: 'Which gas do plants give out that we breathe?', options: ['Carbon dioxide', 'Oxygen', 'Smoke', 'Water vapour'], answer: 1 },
        { type: 'mcq', prompt: 'Without light, a plant cannot…', options: ['take in water', 'make its food', 'have roots'], answer: 1 },
      ],
    },
    {
      id: 'plants-in-lebanon',
      title: 'Plants in Lebanon',
      rules: [
        {
          title: 'The cedar and the forests',
          points: [
            'The *cedar of Lebanon* is the national symbol: it is on the *flag*.',
            'Cedars are *evergreen* trees (they keep their leaves all year). They make *cones*, not flowers. They grow high in the mountains, for example in Bsharri and the *Al-Shouf Cedar Reserve*.',
            'Oak and pine forests also grow on the mountains. Forests give oxygen, shade and homes to animals, and they protect the soil.',
          ],
        },
        {
          title: 'Plants we grow and use',
          points: [
            '*Olive trees*: olives and olive oil (in the south and the north).',
            '*Wheat* and *potatoes*: in the *Bekaa* plain. *Apples*: in the mountains. *Oranges* and *bananas*: on the warm coast.',
            '*Thyme* (zaatar), mint and parsley are used in Lebanese food.',
          ],
          examples: ['Man’oushe uses wheat flour, zaatar and olive oil: three plants!'],
          tip: '*Deciduous* trees (fig, apple, walnut) lose their leaves in autumn; *evergreen* trees (cedar, pine, olive) keep them.',
        },
        {
          title: 'Protecting plants',
          points: ['Forest *fires*, cutting trees and building on green land destroy plants. We protect them by planting trees, not lighting fires in forests and not throwing waste.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which tree is on the Lebanese flag?', options: ['The olive tree', 'The cedar', 'The oak', 'The pine'], answer: 1 },
        { type: 'match', prompt: 'Match each crop with where it is mainly grown in Lebanon.', pairs: [['Wheat', 'Bekaa plain'], ['Bananas', 'Warm coast'], ['Apples', 'Mountains']] },
        { type: 'sort', prompt: 'Evergreen or deciduous?', groups: ['Evergreen', 'Deciduous'], items: [['Cedar', 0], ['Fig tree', 1], ['Pine', 0], ['Apple tree', 1], ['Olive tree', 0]] },
        { type: 'tf', prompt: 'Cedars make flowers to produce their seeds.', answer: false, explain: 'Cedars make cones, not flowers.' },
        { type: 'fill', prompt: 'Trees that keep their leaves all year are called ___.', answers: ['evergreen', 'evergreens'] },
        { type: 'mcq', prompt: 'Which action helps protect Lebanon’s forests?', options: ['Lighting barbecues among the trees', 'Planting young trees', 'Leaving rubbish on the ground', 'Cutting trees for firewood'], answer: 1 },
      ],
    },
  ],
};
