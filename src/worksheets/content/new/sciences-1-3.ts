// Sciences, Grades 1–3: new lessons for the 2026–2027 CRDP curriculum (National Textbook, English track).
import type { NewLessons } from './index';

export const SCIENCES_1_3: NewLessons = {
  // ── Grade 1 ─────────────────────────────────────────────────────────────
  'g1-sciences-body/growing': {
    title: 'I Am Born, I Grow Up',
    rules: [
      { title: 'Growing up', points: ['A baby is born small. Every year a child grows *taller* and *heavier*.', 'To grow I need: *food*, *water*, *sleep*, *exercise* and *love* from my family.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Put in order, from youngest to oldest.', items: ['baby', 'child', 'teenager', 'adult'] },
      { type: 'tf', prompt: 'A child grows taller every year.', answer: true },
      { type: 'mcq', prompt: 'Which one helps me grow?', options: ['healthy food', 'staying up all night', 'sweets only'], answer: 0 },
      { type: 'sort', prompt: 'Good for growing or not?', groups: ['Helps me grow', 'Does not help'], items: [['milk', 0], ['sleep', 0], ['playing outside', 0], ['too much TV', 1], ['chips every day', 1], ['water', 0]] },
      { type: 'tf', prompt: 'A new-born baby can walk.', answer: false },
      { type: 'mcq', prompt: 'We measure how tall we are with a…', options: ['measuring tape', 'clock', 'cup'], answer: 0 },
    ],
  },
  'g1-sciences-body/daily-life': {
    title: 'Fady’s Day and Avoiding Dangers',
    rules: [
      { title: 'A healthy day', points: ['Wake up, wash, brush your teeth and eat breakfast.', 'At school: learn and play. At home: eat, do homework, sleep early.'] },
      { title: 'Avoiding dangers', points: ['Do not touch *fire*, *electric plugs*, *knives* or *medicines*.', 'Cross the road with an adult, at the zebra crossing.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Put Fady’s morning in order.', items: ['wake up', 'wash my face', 'eat breakfast', 'go to school'] },
      { type: 'sort', prompt: 'Safe or dangerous?', groups: ['Safe', 'Dangerous'], items: [['playing with matches', 1], ['reading a book', 0], ['touching a plug', 1], ['crossing with an adult', 0], ['taking medicine alone', 1], ['drawing', 0]] },
      { type: 'mcq', prompt: 'Where do we cross the road?', options: ['at the zebra crossing', 'between cars', 'anywhere'], answer: 0 },
      { type: 'tf', prompt: 'It is safe to play near a hot oven.', answer: false },
      { type: 'mcq', prompt: 'When should Fady go to sleep?', options: ['early', 'very late'], answer: 0 },
      { type: 'tf', prompt: 'We brush our teeth in the morning and at night.', answer: true },
    ],
  },
  'g1-sciences-living/domestic-wild': {
    title: 'Domestic and Wild Animals',
    rules: [
      { title: 'Two kinds of animals', points: ['*Domestic* animals live with people: cat, dog, cow, sheep, hen, horse.', '*Wild* animals live free in nature: lion, wolf, fox, eagle.'] },
      { title: 'Benefits', points: ['Some domestic animals give us food: *milk* (cow, goat), *eggs* (hen), *meat*, and *wool* (sheep).'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Domestic or wild?', groups: ['Domestic', 'Wild'], items: [['cow', 0], ['lion', 1], ['hen', 0], ['wolf', 1], ['sheep', 0], ['fox', 1]] },
      { type: 'match', prompt: 'What does it give us?', pairs: [['cow', 'milk'], ['hen', 'eggs'], ['sheep', 'wool'], ['bee', 'honey']] },
      { type: 'tf', prompt: 'A tiger is a domestic animal.', answer: false },
      { type: 'mcq', prompt: 'Which animal lives with people?', options: ['dog', 'bear', 'eagle'], answer: 0 },
      { type: 'tf', prompt: 'Wild animals live free in nature.', answer: true },
      { type: 'mcq', prompt: 'Which animal helps people carry things?', options: ['donkey', 'rabbit', 'cat'], answer: 0 },
    ],
  },
  'g1-sciences-living/baby-animals': {
    title: 'How Animals Grow',
    rules: [
      { title: 'Babies and parents', points: ['Some babies look like their parents: kitten → cat, puppy → dog.', 'Some change as they grow: egg → tadpole → frog.'] },
      { title: 'Needs', points: ['Little animals need *food*, *water*, *air*, *shelter* and *care*.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the baby to the parent.', pairs: [['kitten', 'cat'], ['puppy', 'dog'], ['chick', 'hen'], ['calf', 'cow']] },
      { type: 'order', prompt: 'How does a frog grow?', items: ['egg', 'tadpole', 'young frog', 'frog'] },
      { type: 'tf', prompt: 'A tadpole looks exactly like a frog.', answer: false },
      { type: 'mcq', prompt: 'What does a fish in an aquarium need?', options: ['clean water and food', 'sand only', 'sunglasses'], answer: 0 },
      { type: 'tf', prompt: 'A kitten drinks its mother’s milk.', answer: true },
      { type: 'mcq', prompt: 'A chick comes out of…', options: ['an egg', 'the ground', 'a flower'], answer: 0 },
    ],
  },
  'g1-sciences-living/seeds': {
    title: 'Seeds and How Plants Grow',
    rules: [
      { title: 'From seed to plant', points: ['A *seed* can grow into a new plant. This is *germination*.', 'A seed needs *water*, *air* and *warmth* to germinate.', 'A green plant needs *water*, *light*, *air* and *soil* to grow.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Put the stages of a bean plant in order.', items: ['seed', 'the root comes out', 'small shoot', 'young plant', 'plant with flowers'] },
      { type: 'mcq', prompt: 'What does a seed need to germinate?', options: ['water', 'darkness only', 'salt'], answer: 0 },
      { type: 'tf', prompt: 'A plant kept in the dark stays green and strong.', answer: false },
      { type: 'sort', prompt: 'What does a green plant need?', groups: ['Needs', 'Does not need'], items: [['water', 0], ['light', 0], ['sweets', 1], ['air', 0], ['television', 1], ['soil', 0]] },
      { type: 'mcq', prompt: 'Which comes out of the seed first?', options: ['the root', 'the flower', 'the fruit'], answer: 0 },
      { type: 'tf', prompt: 'Seeds of different plants can look different.', answer: true },
    ],
  },
  'g1-sciences-living/plant-care': {
    title: 'Caring for Plants',
    rules: [
      { title: 'I am a friend of plants', points: ['Water home plants and put them near the light.', 'Do not pick wild flowers or break branches.', 'Do not walk on young plants.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Good or bad for plants?', groups: ['Good', 'Bad'], items: [['watering', 0], ['breaking branches', 1], ['putting near light', 0], ['picking wild flowers', 1], ['walking on plants', 1], ['planting trees', 0]] },
      { type: 'tf', prompt: 'We should leave wild flowers in nature.', answer: true },
      { type: 'mcq', prompt: 'A home plant is drying. What should we do?', options: ['water it', 'cut it', 'put it in a box'], answer: 0 },
      { type: 'tf', prompt: 'Plants give us fresh air.', answer: true },
      { type: 'mcq', prompt: 'Where should a home plant be placed?', options: ['near a window', 'in a closed cupboard'], answer: 0 },
      { type: 'tf', prompt: 'It is good to throw rubbish on plants.', answer: false },
    ],
  },
  'g1-sciences-world/sun': {
    title: 'The Sun, Clouds and Living Things',
    rules: [
      { title: 'The importance of the sun', points: ['The sun gives us *light* and *warmth*.', 'Plants need sunlight to grow. People and animals need the sun too.', '*Clouds* can hide the sun and make the day darker and cooler.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'The sun gives us…', options: ['light and warmth', 'rain', 'snow'], answer: 0 },
      { type: 'tf', prompt: 'Plants need sunlight to grow.', answer: true },
      { type: 'mcq', prompt: 'When clouds cover the sun, it becomes…', options: ['darker and cooler', 'hotter'], answer: 0 },
      { type: 'tf', prompt: 'We should look straight at the sun.', answer: false },
      { type: 'mcq', prompt: 'Lizards lie in the sun to…', options: ['get warm', 'drink'], answer: 0 },
      { type: 'tf', prompt: 'The sun helps dry the washing.', answer: true },
    ],
  },
  'g1-sciences-world/air-water': {
    title: 'The Air Around Us and Running Water',
    rules: [
      { title: 'Air', points: ['Air is all around us. We cannot see it, but we can *feel* it (wind) and see what it moves.', 'We need air to breathe.'] },
      { title: 'Running water', points: ['Running water can *carry* light objects (leaves, paper boats).', 'Heavy stones stay in place.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'We can see air.', answer: false },
      { type: 'mcq', prompt: 'How do we know there is wind?', options: ['the leaves move', 'the sun shines'], answer: 0 },
      { type: 'tf', prompt: 'People and animals need air to breathe.', answer: true },
      { type: 'sort', prompt: 'Will running water carry it?', groups: ['Carried', 'Stays'], items: [['a leaf', 0], ['a big rock', 1], ['a paper boat', 0], ['a feather', 0], ['a heavy stone', 1], ['a small twig', 0]] },
      { type: 'mcq', prompt: 'What fills a balloon when we blow?', options: ['air', 'water', 'sand'], answer: 0 },
      { type: 'tf', prompt: 'A kite flies because of the wind.', answer: true },
    ],
  },

  // ── Grade 2 ─────────────────────────────────────────────────────────────
  'g2-sciences-animals/animal-benefits': {
    title: 'Benefits We Get from Animals',
    rules: [
      { title: 'Food from animals', points: ['*Milk* (cow, goat), *eggs* (hen), *meat* (sheep, chicken), *honey* (bees), *fish*.'] },
      { title: 'Other benefits', points: ['*Wool* (sheep), *leather* (cow), *carrying loads* (donkey, horse), *guarding* (dog), *company* (pets).'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match.', pairs: [['bee', 'honey'], ['sheep', 'wool'], ['hen', 'eggs'], ['cow', 'milk']] },
      { type: 'sort', prompt: 'Food or other benefit?', groups: ['Food', 'Other benefit'], items: [['milk', 0], ['wool', 1], ['eggs', 0], ['leather', 1], ['honey', 0], ['guarding the house', 1]] },
      { type: 'mcq', prompt: 'Cheese is made from…', options: ['milk', 'wool', 'eggs'], answer: 0 },
      { type: 'mcq', prompt: 'Which animal can carry loads?', options: ['donkey', 'bee', 'fish'], answer: 0 },
      { type: 'tf', prompt: 'Leather shoes come from animal skin.', answer: true },
      { type: 'tf', prompt: 'We get wool from hens.', answer: false },
    ],
  },
  'g2-sciences-health/body-movement': {
    title: 'Main Parts of the Body and How We Move',
    rules: [
      { title: 'Main parts', points: ['Our body has a *head*, a *trunk* and *limbs* (2 arms and 2 legs).'] },
      { title: 'Moving and keeping fit', points: ['We move thanks to our *bones*, *muscles* and *joints* (elbow, knee).', 'Exercise, good food and sleep keep us fit.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'The main parts of the body are the head, the trunk and…', options: ['the limbs', 'the hair', 'the nails'], answer: 0 },
      { type: 'num', prompt: 'How many limbs do we have?', answer: 4 },
      { type: 'mcq', prompt: 'Which joint lets the leg bend?', options: ['knee', 'elbow', 'neck'], answer: 0 },
      { type: 'sort', prompt: 'Arm or leg?', groups: ['Arm', 'Leg'], items: [['elbow', 0], ['knee', 1], ['wrist', 0], ['ankle', 1], ['hand', 0], ['foot', 1]] },
      { type: 'tf', prompt: 'Exercise keeps us fit.', answer: true },
      { type: 'tf', prompt: 'The trunk is part of the arm.', answer: false },
    ],
  },
  'g2-sciences-health/eyes-hands': {
    title: 'Caring for Our Eyes and Hands',
    rules: [
      { title: 'Eyes', points: ['*Eyelids*, *eyelashes* and *eyebrows* protect our eyes.', 'Do not rub your eyes; read in good light; do not sit too close to the screen.'] },
      { title: 'Hands', points: ['Wash your hands with *soap and water* before eating and after using the toilet. Keep nails short and clean.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which protects the eye from dust?', options: ['eyelashes', 'teeth', 'ears'], answer: 0 },
      { type: 'tf', prompt: 'We should wash our hands before eating.', answer: true },
      { type: 'tf', prompt: 'Reading in the dark is good for our eyes.', answer: false },
      { type: 'sort', prompt: 'Good or bad habit?', groups: ['Good', 'Bad'], items: [['washing hands with soap', 0], ['rubbing eyes with dirty hands', 1], ['cutting nails', 0], ['sitting very close to the TV', 1], ['reading in good light', 0], ['biting nails', 1]] },
      { type: 'mcq', prompt: 'We wash our hands with…', options: ['soap and water', 'sand', 'oil'], answer: 0 },
      { type: 'tf', prompt: 'Eyebrows stop sweat from running into the eyes.', answer: true },
    ],
  },
  'g2-sciences-matter/sand-clay': {
    title: 'Sand and Clay in Water',
    rules: [
      { title: 'Non-living things', points: ['Sand, clay, pebbles and water are *non-living* things.'] },
      { title: 'In water', points: ['*Sand* sinks quickly and the water clears fast. Water passes through sand easily.', '*Clay* makes the water cloudy for a long time. Water passes through clay slowly. Wet clay can be shaped.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'Sand and pebbles are non-living things.', answer: true },
      { type: 'mcq', prompt: 'Which makes water cloudy for a long time?', options: ['clay', 'sand', 'pebbles'], answer: 0 },
      { type: 'mcq', prompt: 'Water passes quickly through…', options: ['sand', 'clay'], answer: 0 },
      { type: 'mcq', prompt: 'Which can we shape to make pots?', options: ['wet clay', 'dry sand', 'pebbles'], answer: 0 },
      { type: 'tf', prompt: 'Sand sinks to the bottom of the water.', answer: true },
      { type: 'sort', prompt: 'Sand or clay?', groups: ['Sand', 'Clay'], items: [['used for pottery', 1], ['found on the beach', 0], ['sticky when wet', 1], ['grains fall apart', 0]] },
    ],
  },
  'g2-sciences-matter/push-pull': {
    title: 'Push and Pull',
    rules: [
      { title: 'Moving objects', points: ['To move an object we *push* it (away from us) or *pull* it (towards us).', 'A bigger push or pull makes it move faster or farther.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Push or pull?', groups: ['Push', 'Pull'], items: [['opening a drawer', 1], ['kicking a ball', 0], ['pulling a rope', 1], ['pushing a swing', 0], ['closing a door', 0], ['taking a cart with a handle', 1]] },
      { type: 'tf', prompt: 'A stronger push makes the ball go farther.', answer: true },
      { type: 'mcq', prompt: 'When we pull, the object moves…', options: ['towards us', 'away from us'], answer: 0 },
      { type: 'mcq', prompt: 'Which needs a bigger push?', options: ['an empty box', 'a box full of books'], answer: 1 },
      { type: 'tf', prompt: 'Objects can move all by themselves without a push or a pull.', answer: false },
      { type: 'mcq', prompt: 'A horse moving a cart…', options: ['pulls it', 'pushes it'], answer: 0 },
    ],
  },
  'g2-sciences-plants/gardens': {
    title: 'Gardens and Their Care',
    rules: [
      { title: 'What is a garden?', points: ['A *garden* is an organised place where people grow plants: flowers, trees, vegetables.', 'Gardens give us food, beauty, shade and fresh air.'] },
      { title: 'Taking care', points: ['Water the plants, remove weeds, add fertiliser and keep the garden clean.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A garden is a place where people…', options: ['grow plants', 'park cars'], answer: 0 },
      { type: 'sort', prompt: 'Taking care of a garden?', groups: ['Good care', 'Harmful'], items: [['watering', 0], ['removing weeds', 0], ['throwing rubbish', 1], ['adding fertiliser', 0], ['breaking flowers', 1], ['cleaning paths', 0]] },
      { type: 'tf', prompt: 'Gardens give us shade and fresh air.', answer: true },
      { type: 'mcq', prompt: 'Weeds are…', options: ['unwanted plants', 'garden tools'], answer: 0 },
      { type: 'tf', prompt: 'Our school garden is everyone’s responsibility.', answer: true },
      { type: 'mcq', prompt: 'Which tool digs the soil?', options: ['a shovel', 'a spoon', 'a pencil'], answer: 0 },
    ],
  },
  'g2-sciences-plants/seasonal': {
    title: 'Seasonal Plants and Greenhouses',
    rules: [
      { title: 'Seasonal plants', points: ['*Seasonal plants* grow in a certain season: watermelon in summer, cabbage in winter.'] },
      { title: 'Greenhouses', points: ['A *greenhouse* is made of glass or plastic. It keeps plants *warm*, so we can grow summer vegetables (cucumbers, tomatoes) in winter.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'In which season do watermelons naturally grow?', options: ['summer', 'winter'], answer: 0 },
      { type: 'tf', prompt: 'A greenhouse keeps plants warm.', answer: true },
      { type: 'mcq', prompt: 'How can we grow cucumbers in winter?', options: ['in a greenhouse', 'in the snow'], answer: 0 },
      { type: 'mcq', prompt: 'A greenhouse is covered with…', options: ['glass or plastic', 'stones'], answer: 0 },
      { type: 'tf', prompt: 'All plants grow in every season outside.', answer: false },
      { type: 'sort', prompt: 'Summer or winter vegetable (outside)?', groups: ['Summer', 'Winter'], items: [['tomato', 0], ['cabbage', 1], ['watermelon', 0], ['cauliflower', 1]] },
    ],
  },

  // ── Grade 3 ─────────────────────────────────────────────────────────────
  'g3-sciences-living/plant-parts': {
    title: 'Stems, Roots and Leaves',
    rules: [
      { title: 'Parts of a green plant', points: ['*Roots* hold the plant in the soil and take in water.', 'The *stem* holds the plant up and carries water to the leaves.', '*Leaves* make food using sunlight.', 'Stems, roots and leaves have different shapes in different plants.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the part to its job.', pairs: [['root', 'takes in water'], ['stem', 'holds the plant up'], ['leaf', 'makes food'], ['flower', 'makes seeds']] },
      { type: 'tf', prompt: 'The roots are usually under the ground.', answer: true },
      { type: 'mcq', prompt: 'A carrot is a…', options: ['root', 'leaf', 'flower'], answer: 0 },
      { type: 'mcq', prompt: 'A tree trunk is a…', options: ['stem', 'root'], answer: 0 },
      { type: 'tf', prompt: 'All leaves have the same shape.', answer: false },
      { type: 'mcq', prompt: 'Lettuce is a plant whose part we eat is the…', options: ['leaf', 'root', 'seed'], answer: 0 },
    ],
  },
  'g3-sciences-living/habitats': {
    title: 'Habitats: Forest, Desert and Sea',
    rules: [
      { title: 'A habitat', points: ['A *habitat* is a place where plants and animals live. It has water, air, soil, light and food.'] },
      { title: 'Three habitats', points: ['*Forest*: many tall trees; animals like squirrels, owls, wolves.', '*Desert*: very dry; cactus, palm trees, camels, snakes.', '*Sea*: salt water; seaweed, fish, octopus, dolphins.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Which habitat?', groups: ['desert', 'forest', 'sea'], items: [['camel', 0], ['squirrel', 1], ['dolphin', 2], ['cactus', 0], ['owl', 1], ['seaweed', 2]] },
      { type: 'mcq', prompt: 'Which plant lives in the sea?', options: ['seaweed', 'pine tree', 'cactus'], answer: 0 },
      { type: 'tf', prompt: 'The desert has a lot of rain.', answer: false },
      { type: 'mcq', prompt: 'A cactus stores…', options: ['water', 'sand', 'salt'], answer: 0 },
      { type: 'sort', prompt: 'Forest or sea?', groups: ['Forest', 'Sea'], items: [['owl', 0], ['octopus', 1], ['oak tree', 0], ['shark', 1], ['fox', 0], ['seaweed', 1]] },
      { type: 'tf', prompt: 'A habitat gives living things food and shelter.', answer: true },
    ],
  },
  'g3-sciences-living/sea-pollution': {
    title: 'Pollution and Protecting Our Environment',
    rules: [
      { title: 'What harms the sea', points: ['Rubbish (plastic bags, bottles), oil from ships and sewage *pollute* the sea.', 'Pollution kills fish and other sea animals, so we lose food.'] },
      { title: 'My duty', points: ['Do not throw rubbish. Use less plastic. Recycle. Join beach clean-ups.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Pollutes or protects?', groups: ['Pollutes', 'Protects'], items: [['throwing plastic on the beach', 0], ['recycling bottles', 1], ['oil spills', 0], ['beach clean-up', 1], ['sewage in the sea', 0], ['using a cloth bag', 1]] },
      { type: 'tf', prompt: 'Turtles can die from eating plastic bags.', answer: true },
      { type: 'mcq', prompt: 'If fish die from pollution, people…', options: ['lose food', 'get more fish'], answer: 0 },
      { type: 'tf', prompt: 'Only adults should protect the environment.', answer: false },
      { type: 'mcq', prompt: 'Which is better for the sea?', options: ['a reusable bottle', 'many plastic bottles'], answer: 0 },
      { type: 'tf', prompt: 'Sewage makes sea water dirty.', answer: true },
    ],
  },
  'g3-sciences-body/breathing-digestion': {
    title: 'Breathing, Digestion and Blood',
    rules: [
      { title: 'Systems of the body', points: ['*Respiratory system* (nose, lungs): we breathe in oxygen and breathe out carbon dioxide.', '*Digestive system* (mouth, stomach, intestines): changes food so the body can use it.', '*Circulatory system* (heart, blood vessels): the heart pumps blood around the body.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Which system does each organ belong to?', groups: ['respiratory', 'digestive'], items: [['lungs', 0], ['stomach', 1], ['windpipe', 0], ['intestine', 1], ['nose', 0], ['mouth', 1]] },
      { type: 'mcq', prompt: 'We breathe in…', options: ['oxygen', 'carbon dioxide only'], answer: 0 },
      { type: 'tf', prompt: 'The heart pumps blood around the body.', answer: true },
      { type: 'order', prompt: 'Order the path of food.', items: ['mouth', 'oesophagus', 'stomach', 'intestine'] },
      { type: 'tf', prompt: 'Our lungs are in our stomach.', answer: false },
      { type: 'mcq', prompt: 'Which carries blood?', options: ['blood vessels', 'bones', 'nerves'], answer: 0 },
    ],
  },
  'g3-sciences-body/nervous-health': {
    title: 'The Nervous System and Staying Healthy',
    rules: [
      { title: 'The nervous system', points: ['The *brain*, *spinal cord* and *nerves* control the body.', 'The sense organs send messages to the brain. All body systems work together.'] },
      { title: 'Healthy growth', points: ['Balanced food, clean water, exercise, sleep, hygiene and check-ups help us stay healthy.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which organ controls the body?', options: ['the brain', 'the stomach', 'the lungs'], answer: 0 },
      { type: 'tf', prompt: 'Nerves carry messages to and from the brain.', answer: true },
      { type: 'mcq', prompt: 'Which organ helps us sense heat and cold?', options: ['the skin', 'the heart'], answer: 0 },
      { type: 'sort', prompt: 'Healthy or unhealthy?', groups: ['Healthy', 'Unhealthy'], items: [['sleeping 9 hours', 0], ['eating fruit', 0], ['no exercise', 1], ['washing every day', 0], ['too many sweets', 1], ['drinking water', 0]] },
      { type: 'tf', prompt: 'The body systems work alone without each other.', answer: false },
      { type: 'mcq', prompt: 'The spinal cord is inside the…', options: ['backbone', 'skull', 'ribs'], answer: 0 },
    ],
  },
  'g3-sciences-physical/heat': {
    title: 'Heat and Its Effects',
    rules: [
      { title: 'Sources of heat', points: ['The *sun*, *fire*, *electric heaters*, *rubbing* hands together.'] },
      { title: 'Effects of heat', points: ['Heating can *change the state* of matter: ice melts into water, water boils into steam.', 'Some objects get *bigger* when heated and smaller when cooled.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'The biggest natural source of heat is…', options: ['the sun', 'the moon'], answer: 0 },
      { type: 'tf', prompt: 'Rubbing our hands makes them warm.', answer: true },
      { type: 'mcq', prompt: 'When ice is heated it…', options: ['melts', 'freezes'], answer: 0 },
      { type: 'mcq', prompt: 'When water boils it becomes…', options: ['steam', 'ice'], answer: 0 },
      { type: 'tf', prompt: 'Butter melts in a hot pan.', answer: true },
      { type: 'sort', prompt: 'Source of heat or not?', groups: ['Source of heat', 'Not'], items: [['fire', 0], ['ice cube', 1], ['electric heater', 0], ['the sun', 0], ['a glass of cold water', 1]] },
    ],
  },
  'g3-sciences-physical/states': {
    title: 'Properties of Solids, Liquids and Gases',
    rules: [
      { title: 'Three states', points: ['*Solid*: has its own shape and volume (stone, wood).', '*Liquid*: takes the shape of its container, flows (water, oil).', '*Gas*: fills all the space, can be squeezed (air).'] },
      { title: 'Capacity', points: ['The *capacity* of a container is how much liquid it holds. We measure it in *litres* (L).'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Solid, liquid or gas?', groups: ['Solid', 'Liquid', 'Gas'], items: [['stone', 0], ['milk', 1], ['air', 2], ['juice', 1], ['steam', 2], ['pencil', 0]] },
      { type: 'tf', prompt: 'A liquid takes the shape of its container.', answer: true },
      { type: 'mcq', prompt: 'Which can be squeezed (compressed) easily?', options: ['air', 'water', 'a stone'], answer: 0 },
      { type: 'mcq', prompt: 'We measure capacity in…', options: ['litres', 'metres', 'kilograms'], answer: 0 },
      { type: 'tf', prompt: 'A solid changes its shape in every container.', answer: false },
      { type: 'num', prompt: 'A bottle holds 1 L. How many litres do 3 such bottles hold?', answer: 3 },
    ],
  },
  'g3-sciences-physical/heat-transfer': {
    title: 'Heat Transfer and Temperature',
    rules: [
      { title: 'Heat moves', points: ['Heat goes from a *hot* object to a *cold* object when they touch.', '*Good conductors* (metals) let heat pass quickly. *Bad conductors* (wood, plastic, wool) slow it down.'] },
      { title: 'Temperature', points: ['We measure temperature with a *thermometer*, in degrees Celsius (°C).'] },
    ],
    questions: [
      { type: 'tf', prompt: 'Heat moves from hot to cold.', answer: true },
      { type: 'sort', prompt: 'Good or bad conductor of heat?', groups: ['Good', 'Bad'], items: [['iron', 0], ['wood', 1], ['copper', 0], ['plastic', 1], ['wool', 1], ['aluminium', 0]] },
      { type: 'mcq', prompt: 'Why do pans have plastic handles?', options: ['plastic is a bad conductor', 'plastic is heavy'], answer: 0 },
      { type: 'mcq', prompt: 'We measure temperature with a…', options: ['thermometer', 'ruler', 'balance'], answer: 0 },
      { type: 'mcq', prompt: 'Water freezes at…', options: ['0 °C', '100 °C', '37 °C'], answer: 0 },
      { type: 'tf', prompt: 'A woollen coat keeps body heat in.', answer: true },
    ],
  },
  'g3-sciences-earth/moon': {
    title: 'The Moon and Its Phases',
    rules: [
      { title: 'Moonlight', points: ['The sun makes its own light. The *moon does not*: it *reflects* the light of the sun.'] },
      { title: 'Phases', points: ['The moon seems to change shape: new moon → crescent → half moon → full moon → back again.', 'One full cycle takes about a month (the *lunar month*, about 29.5 days).'] },
    ],
    questions: [
      { type: 'tf', prompt: 'The moon makes its own light.', answer: false },
      { type: 'mcq', prompt: 'The moon shines because it…', options: ['reflects sunlight', 'is on fire'], answer: 0 },
      { type: 'order', prompt: 'Put the phases in order.', items: ['new moon', 'crescent', 'half moon', 'full moon'] },
      { type: 'mcq', prompt: 'A lunar month is about…', options: ['29 days', '7 days', '365 days'], answer: 0 },
      { type: 'sort', prompt: 'Makes its own light or reflects light?', groups: ['Makes light', 'Reflects light'], items: [['the sun', 0], ['the moon', 1], ['a candle flame', 0], ['a mirror', 1]] },
      { type: 'tf', prompt: 'During the new moon we cannot see the moon.', answer: true },
    ],
  },
  'g3-sciences-earth/weather': {
    title: 'Weather, Wind and Forecasts',
    rules: [
      { title: 'Weather', points: ['Weather can be sunny, cloudy, rainy, windy or snowy. It changes with the temperature.', '*Wind* is moving air.'] },
      { title: 'Weather instruments', points: ['*Thermometer*: temperature. *Rain gauge*: rain. *Wind vane*: wind direction. *Anemometer*: wind speed.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the instrument.', pairs: [['thermometer', 'temperature'], ['rain gauge', 'rain'], ['wind vane', 'wind direction'], ['anemometer', 'wind speed']] },
      { type: 'tf', prompt: 'Wind is moving air.', answer: true },
      { type: 'mcq', prompt: 'Snow falls when it is…', options: ['very cold', 'very hot'], answer: 0 },
      { type: 'tf', prompt: 'A weather forecast tells us about tomorrow’s weather.', answer: true },
      { type: 'mcq', prompt: 'Which tells the direction of the wind?', options: ['wind vane', 'rain gauge'], answer: 0 },
      { type: 'mcq', prompt: 'On a rainy day we take…', options: ['an umbrella', 'sunglasses only'], answer: 0 },
    ],
  },
  'g3-sciences-earth/rocks-water': {
    title: 'Running Water and Rocks',
    rules: [
      { title: 'Breaking down rocks', points: ['Running water (rivers, rain) *wears away* rocks slowly.', 'Pieces of rock are carried and become *pebbles*, then *sand*.', 'Sharp rocks become *smooth* and round.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'Running water can wear away rocks.', answer: true },
      { type: 'order', prompt: 'Order from biggest to smallest.', items: ['rock', 'pebble', 'sand'] },
      { type: 'mcq', prompt: 'River pebbles are usually…', options: ['smooth and round', 'sharp'], answer: 0 },
      { type: 'tf', prompt: 'Rocks are broken down in one day.', answer: false, explain: 'It takes a very long time.' },
      { type: 'mcq', prompt: 'Which makes rocks wear away?', options: ['running water', 'moonlight'], answer: 0 },
      { type: 'tf', prompt: 'Sand can come from broken rocks.', answer: true },
    ],
  },
};
