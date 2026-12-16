// Sciences, Grade 4: new lessons for the 2026–2027 CRDP curriculum (National Textbook, English track).
import type { NewLessons } from './index';

export const SCIENCES_4: NewLessons = {
  'g4-sciences-digestion/skeleton': {
    title: 'The Skeleton, Bones and Joints',
    rules: [
      { title: 'A useful skeleton', points: ['The skeleton *supports* the body, *protects* organs (the skull protects the brain, the ribs protect the heart and lungs) and helps us *move*.', 'Bones are long (femur), short (wrist bones) or flat (skull).'] },
      { title: 'Joints and growth', points: ['*Joints* connect bones: knee, elbow, shoulder.', 'Bones are living: they *grow* and can *repair* after a fracture.'] },
    ],
    questions: [
      { type: 'match', prompt: 'What does it protect?', pairs: [['skull', 'brain'], ['ribs', 'heart and lungs'], ['backbone', 'spinal cord']] },
      { type: 'sort', prompt: 'Kind of bone?', groups: ['Long', 'Flat'], items: [['femur', 0], ['skull bones', 1], ['humerus', 0], ['shoulder blade', 1]] },
      { type: 'mcq', prompt: 'A joint is where…', options: ['two bones meet', 'a muscle ends', 'blood is made'], answer: 0 },
      { type: 'tf', prompt: 'A broken bone can repair itself.', answer: true },
      { type: 'tf', prompt: 'Bones stop living when we are born.', answer: false },
      { type: 'mcq', prompt: 'Which joint is in the arm?', options: ['elbow', 'knee', 'ankle'], answer: 0 },
    ],
  },
  'g4-sciences-digestion/muscles': {
    title: 'Muscles and Keeping Fit',
    rules: [
      { title: 'How muscles work', points: ['Muscles are attached to bones by *tendons*.', 'A muscle *contracts* (gets short and thick) to pull a bone. Muscles work in *pairs*: the biceps bends the arm, the triceps straightens it.'] },
      { title: 'Care', points: ['Exercise, good posture, warming up, and food rich in calcium and protein keep bones and muscles healthy.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which muscle bends the arm?', options: ['biceps', 'triceps'], answer: 0 },
      { type: 'tf', prompt: 'A muscle can only pull, not push.', answer: true },
      { type: 'mcq', prompt: 'Muscles are attached to bones by…', options: ['tendons', 'nails', 'veins'], answer: 0 },
      { type: 'sort', prompt: 'Good or bad for bones and muscles?', groups: ['Good', 'Bad'], items: [['regular exercise', 0], ['carrying a very heavy bag on one shoulder', 1], ['drinking milk', 0], ['sitting badly for hours', 1], ['warming up before sport', 0]] },
      { type: 'tf', prompt: 'When a muscle contracts it becomes longer.', answer: false },
      { type: 'mcq', prompt: 'Which nutrient makes bones strong?', options: ['calcium', 'sugar', 'salt'], answer: 0 },
    ],
  },
  'g4-sciences-digestion/balanced-diet': {
    title: 'Balanced Diet and Malnutrition',
    rules: [
      { title: 'The food pyramid', points: ['Base: *grains* (bread, rice) – eat the most.', 'Then *vegetables and fruit*, then *milk*, *meat, fish, eggs, beans*.', 'Top: *fats and sweets* – eat the least.'] },
      { title: 'Malnutrition', points: ['*Overeating* can cause obesity. *Not eating enough* or eating only one kind of food causes weakness and disease.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'What should we eat the most of?', options: ['grains', 'sweets', 'fats'], answer: 0 },
      { type: 'mcq', prompt: 'What should we eat the least of?', options: ['sweets and fats', 'vegetables', 'fruit'], answer: 0 },
      { type: 'tf', prompt: 'A balanced meal has food from different groups.', answer: true },
      { type: 'mcq', prompt: 'Eating too much fast food may cause…', options: ['obesity', 'better eyesight'], answer: 0 },
      { type: 'sort', prompt: 'Which food group?', groups: ['Grains', 'Protein', 'Dairy'], items: [['bread', 0], ['fish', 1], ['yoghurt', 2], ['rice', 0], ['eggs', 1], ['cheese', 2]] },
      { type: 'tf', prompt: 'Eating only one kind of food is healthy.', answer: false },
    ],
  },
  'g4-sciences-animals/wild-animals': {
    title: 'Wild Animals in Lebanon',
    rules: [
      { title: 'Lebanese wildlife', points: ['Wild animals in Lebanon include the *wolf*, *striped hyena*, *jackal*, *fox*, *wild boar*, *squirrel*, *eagles* and *partridges*.'] },
      { title: 'Hunting', points: ['Too much hunting makes animals *rare* or *extinct* and breaks the balance of nature.', 'We protect them with hunting laws and nature reserves.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Wild animal of Lebanon or domestic animal?', groups: ['Wild', 'Domestic'], items: [['striped hyena', 0], ['goat', 1], ['wolf', 0], ['hen', 1], ['partridge', 0], ['cow', 1]] },
      { type: 'tf', prompt: 'Too much hunting can make an animal extinct.', answer: true },
      { type: 'mcq', prompt: 'Which helps protect wild animals?', options: ['nature reserves', 'more hunting'], answer: 0 },
      { type: 'mcq', prompt: '"Extinct" means…', options: ['no longer living anywhere', 'very big'], answer: 0 },
      { type: 'tf', prompt: 'Hunting in the breeding season is good for nature.', answer: false },
      { type: 'mcq', prompt: 'Which bird lives wild in Lebanon?', options: ['partridge', 'penguin', 'ostrich'], answer: 0 },
    ],
  },
  'g4-sciences-animals/vertebrates': {
    title: 'Vertebrates and Their Classes',
    rules: [
      { title: 'Vertebrates', points: ['Vertebrates have a *backbone*. There are five classes:', '*Mammals*: hair, feed young with milk. *Birds*: feathers, beak, lay eggs.', '*Reptiles*: dry scales, lay eggs on land. *Fish*: scales, fins, gills.', '*Amphibians*: moist skin, live in water then on land (frog).'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the class to its feature.', pairs: [['mammals', 'feed young with milk'], ['birds', 'feathers'], ['fish', 'gills and fins'], ['reptiles', 'dry scales']] },
      { type: 'sort', prompt: 'Which class?', groups: ['Mammal', 'Bird', 'Reptile'], items: [['bat', 0], ['eagle', 1], ['snake', 2], ['whale', 0], ['ostrich', 1], ['tortoise', 2]] },
      { type: 'mcq', prompt: 'A frog is an…', options: ['amphibian', 'reptile', 'insect'], answer: 0 },
      { type: 'tf', prompt: 'All vertebrates have a backbone.', answer: true },
      { type: 'tf', prompt: 'A dolphin is a fish.', answer: false, explain: 'It is a mammal: it breathes air and feeds its young with milk.' },
      { type: 'num', prompt: 'How many classes of vertebrates are there?', answer: 5 },
    ],
  },
  'g4-sciences-animals/invertebrates': {
    title: 'Invertebrates: Insects, Mollusks and Worms',
    rules: [
      { title: 'No backbone', points: ['*Insects*: 3 body parts, 6 legs, often wings (bee, ant, butterfly).', '*Mollusks*: soft body, often a shell (snail, octopus).', '*Worms*: long, soft body without legs (earthworm).'] },
    ],
    questions: [
      { type: 'num', prompt: 'How many legs does an insect have?', answer: 6 },
      { type: 'sort', prompt: 'Which group?', groups: ['Insect', 'Mollusk', 'Worm'], items: [['ant', 0], ['snail', 1], ['earthworm', 2], ['butterfly', 0], ['octopus', 1], ['bee', 0]] },
      { type: 'tf', prompt: 'A spider is an insect.', answer: false, explain: 'It has 8 legs.' },
      { type: 'mcq', prompt: 'An insect’s body has…', options: ['3 parts', '2 parts', '5 parts'], answer: 0 },
      { type: 'tf', prompt: 'Earthworms help make soil better.', answer: true },
      { type: 'mcq', prompt: 'Invertebrates have no…', options: ['backbone', 'mouth', 'body'], answer: 0 },
    ],
  },
  'g4-sciences-animals/classification': {
    title: 'Classifying Animals and Social Insects',
    rules: [
      { title: 'Why classify?', points: ['Scientists group animals by *common features* to study them easily.', 'First split: vertebrates / invertebrates, then into classes.'] },
      { title: 'Social insects', points: ['*Ants* and *bees* live in organised groups. Each has a job: the *queen* lays eggs, *workers* collect food and care for the young, *males* mate with the queen.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'We classify animals by…', options: ['their common features', 'their names', 'their colour only'], answer: 0 },
      { type: 'mcq', prompt: 'In a beehive, who lays the eggs?', options: ['the queen', 'the workers'], answer: 0 },
      { type: 'tf', prompt: 'Worker bees collect nectar and pollen.', answer: true },
      { type: 'tf', prompt: 'Ants live alone.', answer: false },
      { type: 'mcq', prompt: 'The first big split of animals is…', options: ['vertebrates / invertebrates', 'big / small'], answer: 0 },
      { type: 'mcq', prompt: 'Bees make…', options: ['honey', 'milk', 'silk'], answer: 0 },
    ],
  },
  'g4-sciences-animals/freshwater': {
    title: 'Freshwater Habitats',
    rules: [
      { title: 'Kinds', points: ['Rivers, lakes, ponds and springs have *fresh* (not salty) water.', 'Plants (reeds, water lilies, algae) and animals (fish, frogs, ducks, insects) *depend on each other*: plants give oxygen and shelter, animals give CO₂ and fertiliser.'] },
      { title: 'Pollution', points: ['Rubbish, sewage and chemicals pollute fresh water. Plants on river banks protect the topsoil.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Fresh water or salt water?', groups: ['Fresh', 'Salt'], items: [['river', 0], ['sea', 1], ['lake', 0], ['ocean', 1], ['spring', 0], ['pond', 0]] },
      { type: 'mcq', prompt: 'Water plants give fish…', options: ['oxygen and shelter', 'salt'], answer: 0 },
      { type: 'tf', prompt: 'Sewage pollutes rivers.', answer: true },
      { type: 'mcq', prompt: 'Which lives in a pond?', options: ['frog', 'camel', 'eagle'], answer: 0 },
      { type: 'tf', prompt: 'Plants on river banks help keep the soil in place.', answer: true },
      { type: 'mcq', prompt: 'Fish farms are useful because they…', options: ['produce food and jobs', 'make rivers salty'], answer: 0 },
    ],
  },
  'g4-sciences-plants/wild-cultivated': {
    title: 'Wild and Cultivated Plants',
    rules: [
      { title: 'Trees, shrubs and herbs', points: ['*Trees*: one tall woody trunk (cedar, oak). *Shrubs*: several woody stems, shorter (myrtle). *Herbs*: soft green stems (thyme, mint).'] },
      { title: 'Wild or cultivated', points: ['*Wild* plants grow by themselves in nature. *Cultivated* plants are grown by people (wheat, olive, apple).', 'Many cultivated plants come from wild ancestors.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Tree, shrub or herb?', groups: ['Tree', 'Shrub', 'Herb'], items: [['cedar', 0], ['myrtle', 1], ['thyme', 2], ['oak', 0], ['rose bush', 1], ['mint', 2]] },
      { type: 'mcq', prompt: 'Wheat in a field is a…', options: ['cultivated plant', 'wild plant'], answer: 0 },
      { type: 'tf', prompt: 'The cedar is a symbol of Lebanon.', answer: true },
      { type: 'mcq', prompt: 'A herb has…', options: ['a soft green stem', 'a thick trunk'], answer: 0 },
      { type: 'tf', prompt: 'Wild plants are planted by farmers.', answer: false },
      { type: 'mcq', prompt: 'Where do wild cyclamens grow?', options: ['in nature, between rocks', 'only in greenhouses'], answer: 0 },
    ],
  },
  'g4-sciences-plants/plant-groups': {
    title: 'Flowering Plants, Conifers and Mushrooms',
    rules: [
      { title: 'Groups', points: ['*Flowering plants* have flowers that make fruits with seeds (apple, bean).', '*Conifers* have needles and *cones*, no flowers, and are often evergreen (pine, cedar, cypress).', '*Mushrooms* are not green and have no flowers; they grow from *spores*. Some are edible, some are *poisonous*.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Which group?', groups: ['Flowering plant', 'Conifer', 'Mushroom'], items: [['apple tree', 0], ['pine', 1], ['button mushroom', 2], ['rose', 0], ['cypress', 1], ['bean', 0]] },
      { type: 'mcq', prompt: 'Conifers have…', options: ['cones and needles', 'big flowers'], answer: 0 },
      { type: 'tf', prompt: 'We can eat any mushroom we find.', answer: false },
      { type: 'mcq', prompt: 'Mushrooms reproduce by…', options: ['spores', 'seeds in fruits'], answer: 0 },
      { type: 'tf', prompt: 'Flowering plants make fruits with seeds.', answer: true },
      { type: 'mcq', prompt: 'Plants are classified by features like…', options: ['flowers, seeds and leaves', 'the colour of the pot'], answer: 0 },
    ],
  },
  'g4-sciences-matter/matter-mass': {
    title: 'Matter and Measuring Mass',
    rules: [
      { title: 'What is matter?', points: ['Everything around us is made of *matter*.', 'Matter *takes up space* (has volume) and *has mass*.'] },
      { title: 'Measuring mass', points: ['We measure mass with a *balance* in grams (g) and kilograms (kg). 1 kg = 1 000 g.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'Air is matter.', answer: true },
      { type: 'mcq', prompt: 'Matter takes up space and has…', options: ['mass', 'colour always', 'a smell always'], answer: 0 },
      { type: 'mcq', prompt: 'We measure mass with a…', options: ['balance', 'thermometer', 'ruler'], answer: 0 },
      { type: 'num', prompt: '2 kg = ? g', answer: 2000 },
      { type: 'tf', prompt: 'An inflated ball is heavier than the same ball empty.', answer: true },
      { type: 'mcq', prompt: 'Which has the bigger mass?', options: ['1 kg of feathers', '1 kg of iron', 'they are equal'], answer: 2 },
    ],
  },
  'g4-sciences-matter/mixtures': {
    title: 'Mixtures and Solutions',
    rules: [
      { title: 'Mixtures', points: ['A *mixture* contains two or more substances: sand and water, salad.', 'In some mixtures we can see the parts; in others we cannot.'] },
      { title: 'Solutions', points: ['A *solution* forms when a substance *dissolves*: salt or sugar in water.', '*Aqueous* solution: the solvent is water. *Non-aqueous*: another solvent (alcohol, oil).'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Dissolves in water or not?', groups: ['Dissolves', 'Does not dissolve'], items: [['salt', 0], ['sand', 1], ['sugar', 0], ['oil', 1], ['stones', 1], ['coffee powder', 0]] },
      { type: 'tf', prompt: 'Salt water is a solution.', answer: true },
      { type: 'mcq', prompt: 'In salt water, the solvent is…', options: ['water', 'salt'], answer: 0 },
      { type: 'mcq', prompt: 'Iodine dissolved in alcohol is a…', options: ['non-aqueous solution', 'aqueous solution'], answer: 0 },
      { type: 'tf', prompt: 'In a solution we can still see the dissolved sugar grains.', answer: false },
      { type: 'mcq', prompt: 'Sand and water is a…', options: ['mixture', 'solution'], answer: 0 },
    ],
  },
  'g4-sciences-matter/magnets-charges': {
    title: 'Magnets and Electric Charges',
    rules: [
      { title: 'Magnets', points: ['Magnets come in many shapes: bar, horseshoe, ring.', 'A magnet has two *poles*: north and south. *Like* poles repel, *unlike* poles attract.', 'Magnets attract iron, nickel and cobalt.'] },
      { title: 'Electric charges', points: ['Rubbing a balloon or a comb charges it with *static electricity*.', 'Like charges repel; unlike charges attract.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'North pole and south pole…', options: ['attract', 'repel'], answer: 0 },
      { type: 'mcq', prompt: 'North pole and north pole…', options: ['attract', 'repel'], answer: 1 },
      { type: 'sort', prompt: 'Attracted by a magnet?', groups: ['Yes', 'No'], items: [['iron nail', 0], ['plastic spoon', 1], ['paper clip', 0], ['wood', 1], ['glass', 1], ['steel pin', 0]] },
      { type: 'tf', prompt: 'A rubbed balloon can attract small pieces of paper.', answer: true },
      { type: 'mcq', prompt: 'Rubbing a comb produces…', options: ['electric charges', 'magnetism'], answer: 0 },
      { type: 'tf', prompt: 'Two charged objects with like charges attract.', answer: false },
    ],
  },
  'g4-sciences-matter/sound': {
    title: 'Sound and Hearing',
    rules: [
      { title: 'Making sound', points: ['Sound is made when objects *vibrate*.', 'Sound travels through *solids*, *liquids* and *gases*, but *not* through empty space (vacuum).'] },
      { title: 'Hearing', points: ['The *outer ear* collects sound, the *eardrum* vibrates, the *inner ear* sends a message to the brain.', 'Loud noise (*noise pollution*) can damage hearing.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Sound is made by…', options: ['vibrations', 'light', 'colours'], answer: 0 },
      { type: 'tf', prompt: 'Sound can travel through water.', answer: true },
      { type: 'tf', prompt: 'Sound can travel in empty space.', answer: false },
      { type: 'order', prompt: 'Order the path of sound in the ear.', items: ['outer ear', 'eardrum', 'inner ear', 'brain'] },
      { type: 'sort', prompt: 'Good or bad for hearing?', groups: ['Good', 'Bad'], items: [['very loud music in earphones', 1], ['ear protectors at work', 0], ['keeping the volume low', 0], ['shouting in someone’s ear', 1]] },
      { type: 'mcq', prompt: 'A guitar makes sound when its strings…', options: ['vibrate', 'stay still'], answer: 0 },
    ],
  },
  'g4-sciences-earth/soil-clay': {
    title: 'Soil, Clay and Erosion',
    rules: [
      { title: 'Soil', points: ['Soil is made of rock particles, *humus* (dead plants and animals), water and air.', 'Kinds: *sandy* (water drains fast), *clay* (holds water), *loamy* (best for plants).'] },
      { title: 'Clay and erosion', points: ['Clay can be shaped and baked to make *pottery*.', '*Erosion*: wind and rain carry soil away. Planting trees and building terraces conserve soil.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which soil holds water the most?', options: ['clay soil', 'sandy soil'], answer: 0 },
      { type: 'mcq', prompt: 'Humus comes from…', options: ['dead plants and animals', 'plastic'], answer: 0 },
      { type: 'tf', prompt: 'Pottery is made from baked clay.', answer: true },
      { type: 'sort', prompt: 'Causes erosion or protects soil?', groups: ['Causes erosion', 'Protects soil'], items: [['cutting forests', 0], ['planting trees', 1], ['heavy rain on bare land', 0], ['building terraces', 1]] },
      { type: 'tf', prompt: 'Loamy soil is good for growing plants.', answer: true },
      { type: 'mcq', prompt: 'Erosion means soil is…', options: ['carried away', 'made richer'], answer: 0 },
    ],
  },
  'g4-sciences-earth/rocks-water': {
    title: 'Rocks, Fossils and Underground Water',
    rules: [
      { title: 'Rocks of Lebanon', points: ['*Limestone* is common in Lebanon; it fizzes with vinegar. *Sandstone* is made of sand grains.', '*Fossils* are remains or prints of old living things found in rocks.', '*Weathering* breaks rocks into small pieces that form soil.'] },
      { title: 'Underground water', points: ['Rain sinks into *permeable* rocks and soil and collects as underground water. Springs and wells bring it up.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which rock fizzes with vinegar?', options: ['limestone', 'sandstone'], answer: 0 },
      { type: 'mcq', prompt: 'A fossil is…', options: ['the remains of an old living thing in rock', 'a kind of crystal'], answer: 0 },
      { type: 'tf', prompt: 'Weathering helps form soil.', answer: true },
      { type: 'mcq', prompt: 'Rain water that sinks into the ground becomes…', options: ['underground water', 'clouds'], answer: 0 },
      { type: 'tf', prompt: 'Water passes easily through a permeable rock.', answer: true },
      { type: 'mcq', prompt: 'We get underground water from…', options: ['wells and springs', 'the moon'], answer: 0 },
    ],
  },
};
