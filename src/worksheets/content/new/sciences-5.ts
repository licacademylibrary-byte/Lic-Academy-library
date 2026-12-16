// Sciences, Grade 5: new lessons for the 2026–2027 CRDP curriculum.
import type { NewLessons } from './index';

export const SCIENCES_5: NewLessons = {
  'g5-sciences-plants/plant-respiration': {
    title: 'Plant Respiration and the Oxygen–Carbon Dioxide Cycle',
    rules: [
      { title: 'Respiration', points: ['Plants *breathe* day and night: they take in *oxygen* and give out *carbon dioxide*.', 'Gases pass through tiny holes in leaves called *stomata*.'] },
      { title: 'Photosynthesis and the cycle', points: ['In light, green plants take in *carbon dioxide* and give out *oxygen* (photosynthesis).', 'Animals and plants breathe out CO₂; plants use it and release O₂. This keeps the air balanced.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'During respiration a plant takes in…', options: ['oxygen', 'carbon dioxide'], answer: 0 },
      { type: 'mcq', prompt: 'During photosynthesis a plant gives out…', options: ['oxygen', 'carbon dioxide'], answer: 0 },
      { type: 'tf', prompt: 'Plants breathe only at night.', answer: false, explain: 'They breathe day and night.' },
      { type: 'mcq', prompt: 'Gases enter the leaf through the…', options: ['stomata', 'roots', 'petals'], answer: 0 },
      { type: 'tf', prompt: 'Photosynthesis needs light.', answer: true },
      { type: 'mcq', prompt: 'Cutting forests makes the air contain…', options: ['more carbon dioxide', 'more oxygen'], answer: 0 },
    ],
  },
  'g5-sciences-plants/plant-adaptation': {
    title: 'Plant Adaptations and Benefits of Plants',
    rules: [
      { title: 'Adaptations', points: ['Desert plants (cactus) have *thick stems* that store water, *spines* instead of leaves and *long roots*.', 'Water plants have *air spaces* to float. Plants in cold places may lose leaves in winter.'] },
      { title: 'Benefits', points: ['Plants give us *food*, *oxygen*, *wood*, *medicines*, *fibres* (cotton) and they protect the soil.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Why does a cactus have spines?', options: ['to lose less water', 'to catch insects', 'to make flowers'], answer: 0 },
      { type: 'tf', prompt: 'Desert plants often have long roots to reach water.', answer: true },
      { type: 'mcq', prompt: 'A water lily floats because it has…', options: ['air spaces', 'thick bark'], answer: 0 },
      { type: 'sort', prompt: 'What do we get from these plants?', groups: ['Food', 'Fibre / material'], items: [['wheat', 0], ['cotton', 1], ['olive', 0], ['pine wood', 1], ['apple', 0]] },
      { type: 'tf', prompt: 'Plant roots help stop soil erosion.', answer: true },
      { type: 'mcq', prompt: 'Some plants, like chamomile, are used as…', options: ['medicines', 'metals'], answer: 0 },
    ],
  },
  'g5-sciences-plants/animal-nutrition': {
    title: 'Nutrition in Animals',
    rules: [
      { title: 'Diets', points: ['*Herbivores* eat plants (cow, rabbit). *Carnivores* eat other animals (lion, eagle). *Omnivores* eat both (bear, hen).'] },
      { title: 'Adapted mouths', points: ['Herbivores have flat *grinding* teeth; carnivores have sharp *canines*.', 'Bird beaks fit their food: hooked beak for meat, strong short beak for seeds, long beak for nectar.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'What does it eat?', groups: ['Herbivore', 'Carnivore', 'Omnivore'], items: [['cow', 0], ['lion', 1], ['bear', 2], ['rabbit', 0], ['eagle', 1], ['hen', 2]] },
      { type: 'mcq', prompt: 'Sharp canine teeth are typical of…', options: ['carnivores', 'herbivores'], answer: 0 },
      { type: 'mcq', prompt: 'A hooked beak is used for…', options: ['tearing meat', 'drinking nectar'], answer: 0 },
      { type: 'tf', prompt: 'Herbivores have flat teeth for grinding plants.', answer: true },
      { type: 'tf', prompt: 'Humans are carnivores only.', answer: false },
      { type: 'mcq', prompt: 'A hummingbird’s long beak helps it…', options: ['drink nectar', 'crack nuts'], answer: 0 },
    ],
  },
  'g5-sciences-plants/food-chains': {
    title: 'Decomposers and Food Chains',
    rules: [
      { title: 'Food chains', points: ['A food chain starts with a *producer* (green plant), then *consumers*: herbivore → carnivore.', 'Arrows mean “is eaten by”: grass → rabbit → fox.'] },
      { title: 'Decomposers', points: ['*Decomposers* (bacteria, fungi, some worms) break down dead plants and animals and return minerals to the soil.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Order the food chain.', items: ['grass', 'grasshopper', 'frog', 'snake'] },
      { type: 'mcq', prompt: 'Every food chain starts with a…', options: ['green plant', 'carnivore', 'decomposer'], answer: 0 },
      { type: 'mcq', prompt: 'Which is a decomposer?', options: ['mushroom', 'eagle', 'cow'], answer: 0 },
      { type: 'tf', prompt: 'Decomposers return minerals to the soil.', answer: true },
      { type: 'mcq', prompt: 'In grass → rabbit → fox, the rabbit is a…', options: ['herbivore', 'producer', 'carnivore'], answer: 0 },
      { type: 'tf', prompt: 'If all foxes disappear, the number of rabbits may increase.', answer: true },
    ],
  },
  'g5-sciences-plants/animal-adaptation': {
    title: 'Animal Adaptations and Behaviour',
    rules: [
      { title: 'Body adaptations', points: ['Camels store fat in the hump and can go long without water. Polar bears have thick fur and fat.', 'Fish have gills and fins; ducks have webbed feet. *Camouflage* helps animals hide.'] },
      { title: 'Behaviour', points: ['Some animals *migrate* (storks) or *hibernate* in winter (bears, hedgehogs). Some live in groups for protection.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the animal to its adaptation.', pairs: [['camel', 'stores fat in its hump'], ['polar bear', 'thick fur'], ['duck', 'webbed feet'], ['chameleon', 'changes colour']] },
      { type: 'mcq', prompt: 'Sleeping through the winter is called…', options: ['hibernation', 'migration'], answer: 0 },
      { type: 'mcq', prompt: 'Storks flying to warm countries in autumn is…', options: ['migration', 'hibernation'], answer: 0 },
      { type: 'tf', prompt: 'Camouflage helps an animal hide from enemies.', answer: true },
      { type: 'tf', prompt: 'Fish breathe with lungs.', answer: false },
      { type: 'mcq', prompt: 'Why do zebras live in herds?', options: ['for protection', 'to make honey'], answer: 0 },
    ],
  },
  'g5-sciences-body/nutrients-water': {
    title: 'Nutrients and Water in the Body',
    rules: [
      { title: 'Nutrients', points: ['*Carbohydrates* and *fats* give energy (bread, oil). *Proteins* build the body (meat, eggs, beans).', '*Vitamins* and *minerals* protect health (fruit, vegetables, milk).'] },
      { title: 'Water', points: ['About *two thirds* of our body is water. We lose water in sweat and urine, so we must drink every day.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Main nutrient?', groups: ['Energy', 'Building', 'Protection'], items: [['bread', 0], ['meat', 1], ['oranges', 2], ['rice', 0], ['eggs', 1], ['carrots', 2]] },
      { type: 'mcq', prompt: 'Proteins help the body to…', options: ['grow and repair', 'only stay warm'], answer: 0 },
      { type: 'tf', prompt: 'Most of our body is water.', answer: true },
      { type: 'mcq', prompt: 'We lose water through…', options: ['sweat and urine', 'hair'], answer: 0 },
      { type: 'tf', prompt: 'Vitamins are found mainly in fruit and vegetables.', answer: true },
      { type: 'mcq', prompt: 'Oil and butter are rich in…', options: ['fats', 'vitamins'], answer: 0 },
    ],
  },
  'g5-sciences-body/digestion': {
    title: 'The Digestive System',
    rules: [
      { title: 'The path of food', points: ['Mouth → oesophagus → stomach → small intestine → large intestine → anus.', 'Teeth chew; *saliva* begins digestion. The stomach churns food with digestive juices.', 'In the *small intestine* nutrients pass into the *blood*. The large intestine absorbs water.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Order the path of food.', items: ['mouth', 'oesophagus', 'stomach', 'small intestine', 'large intestine'] },
      { type: 'mcq', prompt: 'Nutrients pass into the blood in the…', options: ['small intestine', 'mouth', 'oesophagus'], answer: 0 },
      { type: 'mcq', prompt: 'Digestion begins in the…', options: ['mouth', 'stomach'], answer: 0 },
      { type: 'tf', prompt: 'The large intestine absorbs water.', answer: true },
      { type: 'tf', prompt: 'Chewing food well helps digestion.', answer: true },
      { type: 'mcq', prompt: 'The tube from the mouth to the stomach is the…', options: ['oesophagus', 'windpipe'], answer: 0 },
    ],
  },
  'g5-sciences-body/food-safety': {
    title: 'Food Safety, Preservation and Labels',
    rules: [
      { title: 'Spoiled food', points: ['Microbes spoil food, especially in warmth and humidity. Spoiled food can cause *food poisoning*.'] },
      { title: 'Preservation', points: ['Ways to preserve food: *refrigerating*, *freezing*, *drying* (raisins), *salting*, *sugaring* (jam), *canning*, *pasteurising* (milk).'] },
      { title: 'Labels', points: ['Read the label: *ingredients*, *production* and *expiry dates*, storage conditions.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the food to how it is preserved.', pairs: [['jam', 'sugaring'], ['raisins', 'drying'], ['milk', 'pasteurising'], ['pickles', 'salting']] },
      { type: 'tf', prompt: 'We may eat food after its expiry date.', answer: false },
      { type: 'mcq', prompt: 'Food spoils fastest when it is…', options: ['warm and humid', 'frozen'], answer: 0 },
      { type: 'mcq', prompt: 'Spoiled food can cause…', options: ['food poisoning', 'stronger bones'], answer: 0 },
      { type: 'tf', prompt: 'A food label lists the ingredients.', answer: true },
      { type: 'mcq', prompt: 'Keeping meat at −18 °C is…', options: ['freezing', 'drying'], answer: 0 },
    ],
  },
  'g5-sciences-light/light': {
    title: 'Light: Sources, Colours and Passage',
    rules: [
      { title: 'Sources', points: ['*Natural* sources: Sun, stars, fire. *Artificial*: lamps, torches. The Moon only *reflects* sunlight.', 'Light travels in *straight lines*.'] },
      { title: 'Materials', points: ['*Transparent* (clear glass) lets light pass; *translucent* (frosted glass) lets some pass; *opaque* (wood) blocks it and makes a *shadow*.', 'White light is a mix of the colours of the rainbow.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'How does light pass?', groups: ['Transparent', 'Translucent', 'Opaque'], items: [['clear glass', 0], ['tracing paper', 1], ['wood', 2], ['clean water', 0], ['frosted glass', 1], ['metal', 2]] },
      { type: 'tf', prompt: 'The Moon is a source of light.', answer: false, explain: 'It reflects light from the Sun.' },
      { type: 'mcq', prompt: 'A shadow forms behind an…', options: ['opaque object', 'transparent object'], answer: 0 },
      { type: 'tf', prompt: 'Light travels in straight lines.', answer: true },
      { type: 'mcq', prompt: 'A rainbow shows that white light is…', options: ['a mixture of colours', 'only yellow'], answer: 0 },
      { type: 'mcq', prompt: 'Which is an artificial light source?', options: ['torch', 'Sun', 'star'], answer: 0 },
    ],
  },
  'g5-sciences-light/reflection-refraction': {
    title: 'Reflection, Mirrors, Refraction and Lenses',
    rules: [
      { title: 'Reflection', points: ['Light *bounces* off shiny surfaces. In a flat mirror the image is the same size but *left and right are swapped*.'] },
      { title: 'Refraction and lenses', points: ['Light *bends* when it passes from air to water: a pencil in water looks broken.', 'A *convex* lens (thick in the middle) collects light and can magnify; a *concave* lens spreads it.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A pencil looks broken in water because of…', options: ['refraction', 'reflection'], answer: 0 },
      { type: 'mcq', prompt: 'Seeing yourself in a mirror is due to…', options: ['reflection', 'refraction'], answer: 0 },
      { type: 'tf', prompt: 'In a flat mirror, your right hand looks like a left hand.', answer: true },
      { type: 'mcq', prompt: 'A magnifying glass uses a…', options: ['convex lens', 'concave lens'], answer: 0 },
      { type: 'tf', prompt: 'A concave lens is thicker in the middle.', answer: false },
      { type: 'mcq', prompt: 'Which surface reflects light best?', options: ['a smooth shiny mirror', 'rough black cloth'], answer: 0 },
    ],
  },
  'g5-sciences-light/eye': {
    title: 'The Eye and How We See',
    rules: [
      { title: 'Parts', points: ['*Cornea*: clear front. *Iris*: coloured part that controls the *pupil* (the hole). *Lens* focuses light on the *retina*.', 'The *optic nerve* carries the message to the *brain*.'] },
      { title: 'Care', points: ['Short-sightedness and long-sightedness are corrected with glasses. Do not look at the Sun; rest your eyes from screens.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Order the path of light in the eye.', items: ['cornea', 'pupil', 'lens', 'retina', 'optic nerve'] },
      { type: 'mcq', prompt: 'The coloured part of the eye is the…', options: ['iris', 'retina'], answer: 0 },
      { type: 'mcq', prompt: 'In bright light, the pupil becomes…', options: ['smaller', 'bigger'], answer: 0 },
      { type: 'tf', prompt: 'We see when light from an object enters our eyes.', answer: true },
      { type: 'tf', prompt: 'It is safe to look directly at the Sun.', answer: false },
      { type: 'mcq', prompt: 'The message goes to the brain through the…', options: ['optic nerve', 'cornea'], answer: 0 },
    ],
  },
  'g5-sciences-light/circuits': {
    title: 'Electric Circuits and Safety',
    rules: [
      { title: 'Circuits', points: ['A simple circuit needs a *battery*, *wires*, a *bulb* and a *switch*. The circuit must be *closed* for current to flow.', '*Series*: one path – if one bulb breaks, all go off. *Parallel*: separate paths – the others stay on.'] },
      { title: 'Conductors and safety', points: ['*Conductors* (copper, iron) let electricity pass; *insulators* (plastic, rubber, wood) do not.', 'Never touch sockets with wet hands or put metal objects in them.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Conductor or insulator?', groups: ['Conductor', 'Insulator'], items: [['copper', 0], ['plastic', 1], ['iron nail', 0], ['rubber', 1], ['wood', 1], ['aluminium foil', 0]] },
      { type: 'mcq', prompt: 'A bulb lights when the circuit is…', options: ['closed', 'open'], answer: 0 },
      { type: 'mcq', prompt: 'In which circuit do the other bulbs stay on if one breaks?', options: ['parallel', 'series'], answer: 0 },
      { type: 'tf', prompt: 'Wires are covered with plastic for safety.', answer: true },
      { type: 'tf', prompt: 'It is safe to touch a socket with wet hands.', answer: false },
      { type: 'mcq', prompt: 'A switch is used to…', options: ['open and close the circuit', 'make the battery'], answer: 0 },
    ],
  },
  'g5-sciences-earth/water-composition': {
    title: 'Composition of Water, Elements and Compounds',
    rules: [
      { title: 'Elements and compounds', points: ['An *element* is a pure substance of one kind of atom: oxygen (O), hydrogen (H), iron (Fe).', 'A *compound* is made of two or more elements joined together.'] },
      { title: 'Water', points: ['Water is a compound of *hydrogen* and *oxygen*: H₂O (2 hydrogen, 1 oxygen).', 'Passing electricity through water (*electrolysis*) splits it into hydrogen and oxygen gases.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Water is made of…', options: ['hydrogen and oxygen', 'carbon and oxygen', 'only oxygen'], answer: 0 },
      { type: 'num', prompt: 'How many hydrogen atoms are in one molecule of H₂O?', answer: 2 },
      { type: 'sort', prompt: 'Element or compound?', groups: ['Element', 'Compound'], items: [['oxygen', 0], ['water', 1], ['iron', 0], ['carbon dioxide', 1], ['hydrogen', 0], ['table salt', 1]] },
      { type: 'tf', prompt: 'Electrolysis splits water into hydrogen and oxygen.', answer: true },
      { type: 'tf', prompt: 'An element is made of several different substances.', answer: false },
      { type: 'mcq', prompt: 'The symbol for iron is…', options: ['Fe', 'I', 'Ir'], answer: 0 },
    ],
  },
  'g5-sciences-earth/air': {
    title: 'Composition of Air and Air Pollution',
    rules: [
      { title: 'Air', points: ['Air is a *mixture*: about *78 % nitrogen*, *21 % oxygen*, and small amounts of carbon dioxide, water vapour and other gases.', 'Oxygen is needed for *breathing* and *burning*.'] },
      { title: 'Pollution', points: ['Car exhaust, factory smoke, burning rubbish and forest fires pollute air and cause breathing diseases.', 'We reduce it by planting trees, using public transport and not burning waste.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'The most abundant gas in air is…', options: ['nitrogen', 'oxygen', 'carbon dioxide'], answer: 0 },
      { type: 'num', prompt: 'About what percentage of air is oxygen?', answer: 21, unit: '%' },
      { type: 'tf', prompt: 'A candle needs oxygen to burn.', answer: true },
      { type: 'sort', prompt: 'Pollutes or protects the air?', groups: ['Pollutes', 'Protects'], items: [['burning rubbish', 0], ['planting trees', 1], ['factory smoke', 0], ['riding a bicycle', 1]] },
      { type: 'tf', prompt: 'Air is a pure substance.', answer: false, explain: 'It is a mixture of gases.' },
      { type: 'mcq', prompt: 'Polluted air can cause…', options: ['breathing problems', 'stronger lungs'], answer: 0 },
    ],
  },
  'g5-sciences-earth/water-cycle': {
    title: 'The Water Cycle',
    rules: [
      { title: 'Steps', points: ['*Evaporation*: the Sun heats water; it becomes vapour.', '*Condensation*: vapour cools high up and forms clouds.', '*Precipitation*: water falls as rain, snow or hail.', '*Collection*: water runs into rivers, seas and underground, and the cycle repeats.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Order the water cycle.', items: ['evaporation', 'condensation', 'precipitation', 'collection'] },
      { type: 'mcq', prompt: 'Clouds form by…', options: ['condensation', 'evaporation'], answer: 0 },
      { type: 'mcq', prompt: 'What gives the energy for evaporation?', options: ['the Sun', 'the Moon'], answer: 0 },
      { type: 'tf', prompt: 'Snow and hail are forms of precipitation.', answer: true },
      { type: 'tf', prompt: 'The water cycle stops after it rains.', answer: false },
      { type: 'mcq', prompt: 'Water vapour is water in the…', options: ['gas state', 'solid state'], answer: 0 },
    ],
  },
};
