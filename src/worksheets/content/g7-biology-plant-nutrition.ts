import type { Unit } from '../types';

export const g7BiologyPlantNutrition: Unit = {
  id: 'g7-bio-plant-nutrition',
  grade: 7,
  subject: 'biology',
  title: 'Plant Nutrition',
  summary: 'How green plants make their own food by photosynthesis, take in water and mineral salts, and transport materials.',
  lessons: [
    {
      id: 'photosynthesis',
      title: 'Photosynthesis',
      rules: [
        {
          title: 'Plants make their own food',
          points: [
            'Green plants are *producers*: they make their own food by *photosynthesis*.',
            'Photosynthesis happens mainly in the *leaves*, inside the *chloroplasts*.',
            '*Chlorophyll*, the green pigment in chloroplasts, *absorbs light energy*.',
          ],
        },
        {
          title: 'The word equation',
          points: [
            '*carbon dioxide + water → glucose + oxygen* (with *light* energy and *chlorophyll*).',
            '*Raw materials*: carbon dioxide (from the air, through the leaves) and water (from the soil, through the roots).',
            '*Products*: glucose (a sugar, used for energy and growth, stored as *starch*) and oxygen (released into the air).',
          ],
          tip: 'Light and chlorophyll are *needed* for photosynthesis, but they are not raw materials: write them above the arrow.',
        },
        {
          title: 'Evidence: the pondweed experiment',
          points: ['A water plant in the light gives off *bubbles of oxygen*.', 'The *brighter* the light, the *more bubbles* per minute. In the dark, no bubbles.'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Raw material or product of photosynthesis?', groups: ['Raw material', 'Product'], items: [['Carbon dioxide', 0], ['Glucose', 1], ['Water', 0], ['Oxygen', 1]] },
        { type: 'fill', prompt: 'The green pigment that absorbs light energy is called ___.', answers: ['chlorophyll'] },
        { type: 'mcq', prompt: 'Which gas do plants take in for photosynthesis?', options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], answer: 2 },
        { type: 'mcq', prompt: 'Where in the cell does photosynthesis take place?', options: ['Nucleus', 'Vacuole', 'Chloroplast', 'Cell wall'], answer: 2 },
        { type: 'tf', prompt: 'A pondweed in the dark gives off many bubbles of oxygen.', answer: false, explain: 'Without light there is no photosynthesis, so no oxygen bubbles.' },
        { type: 'mcq', prompt: 'Rami moves a lamp closer to a pondweed. What happens to the number of bubbles per minute?', options: ['It increases', 'It decreases', 'It stays the same', 'The bubbles stop'], answer: 0, explain: 'More light means faster photosynthesis, so more oxygen bubbles.' },
        { type: 'fill', prompt: 'Glucose made in photosynthesis is stored in the plant as ___.', answers: ['starch'] },
      ],
    },
    {
      id: 'leaf',
      title: 'The Leaf and Its Structure',
      rules: [
        {
          title: 'Outside the leaf',
          points: [
            '*Blade* (lamina): the broad, flat part; a *large surface* to catch light.',
            '*Petiole*: the stalk attaching the leaf to the stem.',
            '*Midrib and veins*: carry water to the leaf and food away from it; they also support the blade.',
          ],
        },
        {
          title: 'Inside the leaf (cross-section)',
          points: [
            '*Waxy cuticle* and *upper epidermis*: a thin, transparent layer that lets light through and reduces water loss.',
            '*Palisade layer*: tall cells packed with *chloroplasts*, near the top: *most photosynthesis* happens here.',
            '*Spongy layer*: rounded cells with *air spaces* that let gases move through the leaf.',
            '*Lower epidermis* with *stomata* (tiny pores, each between two *guard cells*): carbon dioxide enters and oxygen and water vapour leave.',
          ],
          tip: 'Most stomata are on the *lower* surface of the leaf, where it is shadier and cooler, so less water is lost.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of this leaf cross-section.', figure: 'g7-bio-leaf-section', labels: ['Upper epidermis', 'Palisade layer', 'Spongy layer', 'Stoma'], extra: ['Root hair', 'Petal'] },
        { type: 'match', prompt: 'Match each part of the leaf with its role.', pairs: [['Palisade layer', 'Where most photosynthesis happens'], ['Stomata', 'Let gases in and out'], ['Petiole', 'Attaches the leaf to the stem'], ['Veins', 'Carry water and food']] },
        { type: 'mcq', prompt: 'Why are leaves broad and flat?', options: ['To store water', 'To catch as much light as possible', 'To attract insects', 'To hold the plant in the soil'], answer: 1 },
        { type: 'fill', prompt: 'Each stoma is surrounded by two ___ cells.', answers: ['guard'] },
        { type: 'tf', prompt: 'Most stomata are found on the upper surface of the leaf.', answer: false, explain: 'Most are on the lower surface, where less water evaporates.' },
        { type: 'mcq', prompt: 'Which gas enters the leaf through the stomata for photosynthesis?', options: ['Oxygen', 'Carbon dioxide', 'Water vapour', 'Nitrogen'], answer: 1 },
      ],
    },
    {
      id: 'roots',
      title: 'Roots: Water and Mineral Salts',
      rules: [
        {
          title: 'The jobs of roots',
          points: [
            'Roots *anchor* (fix) the plant in the soil.',
            'Roots *absorb water and mineral salts* from the soil.',
            'Some roots *store food* (carrot, radish, beetroot).',
          ],
        },
        {
          title: 'Root hairs',
          points: [
            'Near the tip of each root are thousands of *root hairs*: long, thin extensions of root cells.',
            'They give a *huge surface area* for absorbing water and mineral salts.',
          ],
          tip: 'Pulling up a seedling roughly tears off the root hairs, so the plant wilts after it is replanted.',
        },
        {
          title: 'Mineral salts',
          points: [
            'Plants need mineral salts dissolved in soil water for healthy growth.',
            '*Nitrates*: for making proteins and *growth*. Lack → small plant, *yellow* older leaves.',
            '*Magnesium*: for making *chlorophyll*. Lack → yellow leaves.',
            'Farmers add *fertilisers* to replace the mineral salts taken by crops.',
          ],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which part of the root absorbs most of the water?', options: ['The root cap', 'Root hairs', 'The thick old root', 'The stem'], answer: 1 },
        { type: 'sort', prompt: 'Is it a job of the roots?', groups: ['Job of roots', 'Not a job of roots'], items: [['Anchor the plant', 0], ['Absorb water', 0], ['Absorb mineral salts', 0], ['Carry out most photosynthesis', 1], ['Attract insects', 1]] },
        { type: 'fill', prompt: 'Plants need the mineral ___ to make chlorophyll.', answers: ['magnesium'] },
        { type: 'tf', prompt: 'Root hairs increase the surface area for absorption.', answer: true },
        { type: 'match', prompt: 'Match each mineral salt with what it is used for.', pairs: [['Nitrates', 'Making proteins for growth'], ['Magnesium', 'Making chlorophyll'], ['Fertilisers', 'Replacing mineral salts in the soil']] },
        { type: 'mcq', prompt: 'A plant grows in soil with no nitrates. What will you probably see?', options: ['A tall plant with dark green leaves', 'A small plant with yellow older leaves', 'Many large flowers', 'Very long root hairs only'], answer: 1 },
      ],
    },
    {
      id: 'transport',
      title: 'Transport in the Plant',
      rules: [
        {
          title: 'Two transport tissues',
          points: [
            '*Xylem* carries *water and mineral salts* from the roots *up* to the stem and leaves (one direction).',
            '*Phloem* carries *sugars* (food made in the leaves) to all parts of the plant, *up and down*.',
            'Xylem and phloem run together in *vascular bundles* (the veins in leaves).',
          ],
          examples: ['A celery stalk placed in water with red food colouring: after a few hours, red dots appear in the stalk: these are the *xylem* vessels.'],
        },
        {
          title: 'Transpiration',
          points: [
            '*Transpiration* is the *loss of water vapour* from the leaves, mainly through the *stomata*.',
            'It *pulls water up* the xylem from the roots, like drinking through a straw.',
            'Transpiration is *faster* when it is *hot, dry, windy* or *bright*.',
          ],
          tip: 'A plastic bag tied around a leafy shoot becomes covered with water droplets: proof that leaves lose water.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each structure with its role in transport.', pairs: [['Xylem', 'Carries water and mineral salts'], ['Phloem', 'Carries sugars made in the leaves'], ['Stomata', 'Where water vapour leaves the leaf']] },
        { type: 'fill', prompt: 'The loss of water vapour from the leaves is called ___.', answers: ['transpiration'] },
        { type: 'order', prompt: 'Put the path of water through a plant in order.', items: ['Soil', 'Root hairs', 'Xylem in the root', 'Xylem in the stem', 'Leaf', 'Air (through stomata)'] },
        { type: 'mcq', prompt: 'On which day will a plant lose water fastest?', options: ['Cold, still and humid', 'Hot, dry and windy', 'Cold and rainy', 'Dark and humid'], answer: 1 },
        { type: 'tf', prompt: 'Phloem carries food both up and down the plant.', answer: true },
        { type: 'mcq', prompt: 'Karim puts celery in red-coloured water. Which tissue turns red?', options: ['Phloem', 'Xylem', 'Epidermis', 'Cuticle'], answer: 1, explain: 'The coloured water moves up through the xylem vessels.' },
      ],
    },
    {
      id: 'plants-and-humans',
      title: 'Plants and Humans',
      rules: [
        {
          title: 'Why we need plants',
          points: [
            'Plants release *oxygen* that humans and animals need for respiration.',
            'Plants take in *carbon dioxide*, helping to reduce it in the air.',
            'All our *food* comes directly or indirectly from plants (bread, rice, fruit… and meat from animals that ate plants).',
            'Plants also give us wood, cotton, medicines and shade.',
          ],
        },
        {
          title: 'Testing a leaf for starch',
          points: [
            '1. *Boil* the leaf in water for 1 minute: kills it and softens it.',
            '2. Put it in *warm ethanol* (in a water bath): removes the *chlorophyll*, the leaf turns white.',
            '3. *Rinse* it in warm water: softens the leaf.',
            '4. Spread it on a tile and add *iodine*: *blue-black* = starch present; *yellow-brown* = no starch.',
          ],
          tip: 'Ethanol catches fire easily: heat it in a hot-water bath, *never* directly over a flame.',
        },
        {
          title: 'What the test shows',
          points: [
            'A plant kept *in the dark* for 48 hours has *no starch* (it is "destarched").',
            'A *variegated* leaf (green and white): only the *green parts* turn blue-black, so *chlorophyll* is needed.',
          ],
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put the steps of the starch test on a leaf in order.', items: ['Boil the leaf in water', 'Place it in warm ethanol', 'Rinse it in warm water', 'Add iodine solution'] },
        { type: 'mcq', prompt: 'Why is the leaf placed in warm ethanol?', options: ['To kill it', 'To remove the chlorophyll', 'To add starch', 'To make it green'], answer: 1, explain: 'Removing the green colour lets us see the iodine colour change clearly.' },
        { type: 'mcq', prompt: 'Iodine is added to a leaf that contains starch. What colour appears?', options: ['Yellow-brown', 'Blue-black', 'Red', 'Green'], answer: 1 },
        { type: 'tf', prompt: 'Ethanol may be heated directly over a Bunsen flame.', answer: false, explain: 'Ethanol is flammable: it must be heated in a hot-water bath.' },
        { type: 'mcq', prompt: 'A variegated leaf is tested for starch. Which parts turn blue-black?', options: ['The white parts only', 'The green parts only', 'The whole leaf', 'No part'], answer: 1, explain: 'Only parts with chlorophyll carry out photosynthesis and make starch.' },
        { type: 'sort', prompt: 'Which are benefits that humans get from plants?', groups: ['Benefit from plants', 'Not from plants'], items: [['Oxygen to breathe', 0], ['Wheat for bread', 0], ['Cotton for clothes', 0], ['Salt from the sea', 1], ['Iron ore', 1]] },
      ],
    },
  ],
};
