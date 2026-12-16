// Sciences, Grade 6: new lessons for the 2026–2027 CRDP curriculum.
import type { NewLessons } from './index';

export const SCIENCES_6: NewLessons = {
  'g6-sci-living/reproduction': {
    title: 'Why Reproduction Matters: Types of Reproduction',
    rules: [
      { title: 'Why reproduce?', points: ['Reproduction keeps each *species* alive: without it, a species becomes extinct.'] },
      { title: 'Two types', points: ['*Sexual* reproduction needs two parents: a male *gamete* (sperm) joins a female gamete (egg) – this is *fertilisation* – forming an *egg cell (zygote)*.', '*Asexual* reproduction needs one parent; the young are identical to it.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Reproduction is important to…', options: ['keep the species alive', 'make the animal bigger'], answer: 0 },
      { type: 'mcq', prompt: 'The joining of a sperm and an egg is called…', options: ['fertilisation', 'germination', 'digestion'], answer: 0 },
      { type: 'tf', prompt: 'Asexual reproduction needs two parents.', answer: false },
      { type: 'mcq', prompt: 'Male and female sex cells are called…', options: ['gametes', 'organs', 'tissues'], answer: 0 },
      { type: 'tf', prompt: 'Young produced asexually are identical to the parent.', answer: true },
      { type: 'mcq', prompt: 'The cell formed after fertilisation is the…', options: ['zygote', 'sperm', 'pollen'], answer: 0 },
    ],
  },
  'g6-sci-living/animal-reproduction': {
    title: 'Reproduction in Birds, Insects and Mammals',
    rules: [
      { title: 'Birds', points: ['Birds lay eggs with a hard shell. The hen *incubates* the eggs (about 21 days for chickens) until they hatch.'] },
      { title: 'Insects', points: ['Butterfly: egg → larva (caterpillar) → pupa → adult: *complete metamorphosis*.'] },
      { title: 'Mammals', points: ['The young grows inside the mother’s *uterus* (pregnancy) and is fed by the *placenta*. After birth it drinks *milk*.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Order the life cycle of a butterfly.', items: ['egg', 'caterpillar (larva)', 'pupa', 'adult butterfly'] },
      { type: 'num', prompt: 'About how many days does a hen incubate her eggs?', answer: 21 },
      { type: 'mcq', prompt: 'In mammals, the young develops in the…', options: ['uterus', 'stomach', 'eggshell'], answer: 0 },
      { type: 'tf', prompt: 'Young mammals feed on milk after birth.', answer: true },
      { type: 'mcq', prompt: 'The change from caterpillar to butterfly is called…', options: ['metamorphosis', 'pollination'], answer: 0 },
      { type: 'tf', prompt: 'Birds give birth to live young.', answer: false },
    ],
  },
  'g6-sci-living/flower-reproduction': {
    title: 'Parts of a Flower and Reproduction in Flowering Plants',
    rules: [
      { title: 'Parts', points: ['*Sepals* protect the bud; *petals* attract insects.', '*Stamen* (male): anther + filament, makes *pollen*. *Pistil* (female): stigma, style, *ovary* with *ovules*.'] },
      { title: 'Steps', points: ['*Pollination*: pollen moves to the stigma (by insects or wind).', '*Fertilisation*: ovule becomes a *seed*, ovary becomes a *fruit*.', '*Germination*: the seed grows into a new plant.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Male or female part?', groups: ['Male (stamen)', 'Female (pistil)'], items: [['anther', 0], ['stigma', 1], ['filament', 0], ['ovary', 1], ['style', 1]] },
      { type: 'mcq', prompt: 'After fertilisation, the ovary becomes the…', options: ['fruit', 'seed', 'petal'], answer: 0 },
      { type: 'mcq', prompt: 'After fertilisation, the ovule becomes the…', options: ['seed', 'fruit', 'root'], answer: 0 },
      { type: 'order', prompt: 'Order the steps.', items: ['pollination', 'fertilisation', 'seed and fruit form', 'germination'] },
      { type: 'tf', prompt: 'Bees help pollination.', answer: true },
      { type: 'mcq', prompt: 'Pollen is made in the…', options: ['anther', 'ovary', 'sepal'], answer: 0 },
    ],
  },
  'g6-sci-living/asexual': {
    title: 'Asexual and Vegetative Reproduction',
    rules: [
      { title: 'In simple organisms', points: ['*Binary fission*: bacteria and amoeba split into two.', '*Budding*: yeast and hydra grow a bud that becomes a new organism.', '*Spores*: mushrooms and moulds.'] },
      { title: 'Vegetative reproduction in plants', points: ['New plants grow from parts of a plant: *tubers* (potato), *bulbs* (onion), *runners* (strawberry), *cuttings* (rose), *grafting*.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the plant to how it reproduces vegetatively.', pairs: [['potato', 'tuber'], ['onion', 'bulb'], ['strawberry', 'runner'], ['rose', 'cutting']] },
      { type: 'mcq', prompt: 'Yeast reproduces by…', options: ['budding', 'pollination'], answer: 0 },
      { type: 'mcq', prompt: 'Bacteria reproduce by…', options: ['binary fission', 'seeds'], answer: 0 },
      { type: 'tf', prompt: 'Mushrooms reproduce by spores.', answer: true },
      { type: 'tf', prompt: 'Vegetative reproduction needs flowers and seeds.', answer: false },
      { type: 'mcq', prompt: 'A new plant from vegetative reproduction is…', options: ['identical to the parent', 'very different from the parent'], answer: 0 },
    ],
  },
  'g6-sci-living/human-role': {
    title: 'Human Role in Animal and Plant Reproduction',
    rules: [
      { title: 'Helping reproduction', points: ['Farmers choose the best animals and plants to breed (*selection*), use *artificial incubators* for eggs, *grafting*, greenhouses and fertilisers.', 'Nature reserves and hunting laws protect wild species.'] },
      { title: 'Harming it', points: ['Overhunting, overfishing (especially in the breeding season), pesticides that kill bees, and destroying habitats reduce reproduction.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Helps or harms reproduction?', groups: ['Helps', 'Harms'], items: [['artificial incubator', 0], ['fishing in the breeding season', 1], ['grafting fruit trees', 0], ['pesticides that kill bees', 1], ['nature reserves', 0], ['cutting forests', 1]] },
      { type: 'mcq', prompt: 'Joining a branch of one tree onto another is…', options: ['grafting', 'pollination'], answer: 0 },
      { type: 'tf', prompt: 'Killing bees reduces fruit production.', answer: true },
      { type: 'mcq', prompt: 'Choosing the best animals to breed is called…', options: ['selection', 'erosion'], answer: 0 },
      { type: 'tf', prompt: 'Hunting laws help protect wild animals.', answer: true },
      { type: 'mcq', prompt: 'Greenhouses help plants grow by keeping them…', options: ['warm', 'in the dark'], answer: 0 },
    ],
  },
  'g6-sci-body/nervous': {
    title: 'The Nervous System',
    rules: [
      { title: 'Parts', points: ['*Central* nervous system: *brain* and *spinal cord*. *Nerves* connect them to all parts of the body.', 'The *neuron* (nerve cell) carries messages.'] },
      { title: 'Actions', points: ['*Voluntary* action: controlled by the brain (writing).', '*Reflex*: fast, automatic, controlled by the *spinal cord* (pulling your hand from a hot pan).', 'Path: sense organ → sensory nerve → centre → motor nerve → muscle.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'The central nervous system is made of…', options: ['the brain and spinal cord', 'the heart and lungs'], answer: 0 },
      { type: 'mcq', prompt: 'Pulling your hand from a hot object is a…', options: ['reflex', 'voluntary action'], answer: 0 },
      { type: 'order', prompt: 'Order the path of a nerve message.', items: ['sense organ', 'sensory nerve', 'nerve centre', 'motor nerve', 'muscle'] },
      { type: 'tf', prompt: 'The nerve cell is called a neuron.', answer: true },
      { type: 'tf', prompt: 'Writing a letter is a reflex.', answer: false },
      { type: 'mcq', prompt: 'The spinal cord is protected by the…', options: ['backbone', 'skull', 'ribs'], answer: 0 },
    ],
  },
  'g6-sci-body/endocrine': {
    title: 'The Endocrine System and Adolescence',
    rules: [
      { title: 'Glands and hormones', points: ['*Endocrine glands* release *hormones* into the *blood*. Hormones are chemical messengers.', 'Examples: *pituitary* (growth), *thyroid*, *pancreas* (insulin controls blood sugar), *adrenal* (adrenaline in fear).'] },
      { title: 'Puberty', points: ['At *puberty* the sex glands (testes, ovaries) start working: the body grows fast and changes. These changes are normal and differ from person to person.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Hormones travel in the…', options: ['blood', 'nerves', 'air'], answer: 0 },
      { type: 'match', prompt: 'Match the gland to its hormone or job.', pairs: [['pancreas', 'insulin'], ['adrenal gland', 'adrenaline'], ['pituitary gland', 'growth']] },
      { type: 'tf', prompt: 'Insulin controls the level of sugar in the blood.', answer: true },
      { type: 'mcq', prompt: 'The period when the body changes into an adult body is…', options: ['puberty', 'old age'], answer: 0 },
      { type: 'tf', prompt: 'Puberty happens at exactly the same age for everyone.', answer: false },
      { type: 'mcq', prompt: 'When you are scared, your heart beats faster because of…', options: ['adrenaline', 'insulin'], answer: 0 },
    ],
  },
  'g6-sci-body/urinary-skin': {
    title: 'The Urinary System and the Skin',
    rules: [
      { title: 'Urinary system', points: ['The two *kidneys* filter the blood and remove wastes as *urine*.', 'Path: kidneys → ureters → bladder → urethra.'] },
      { title: 'Skin', points: ['The skin *protects* the body, helps *control temperature* and removes wastes in *sweat*.', 'Drink enough water, keep clean and protect your skin from strong sun.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Order the path of urine.', items: ['kidneys', 'ureters', 'bladder', 'urethra'] },
      { type: 'mcq', prompt: 'The kidneys…', options: ['filter the blood', 'digest food', 'pump blood'], answer: 0 },
      { type: 'mcq', prompt: 'Sweating helps the body to…', options: ['cool down', 'grow taller'], answer: 0 },
      { type: 'tf', prompt: 'Urine is stored in the bladder.', answer: true },
      { type: 'tf', prompt: 'Drinking little water is good for the kidneys.', answer: false },
      { type: 'num', prompt: 'How many kidneys does a healthy person usually have?', answer: 2 },
    ],
  },
  'g6-sci-body/smoking-drugs': {
    title: 'Effects of Smoking, Alcohol and Drugs',
    rules: [
      { title: 'Harmful habits', points: ['*Smoking* (cigarettes, argileh) damages the lungs and heart and causes cancer; *passive smokers* are harmed too.', '*Alcohol* harms the liver and the brain and slows reactions.', '*Drugs* cause *addiction* and damage the nervous system.'] },
      { title: 'Saying no', points: ['Say *no* clearly, stay with good friends and ask a trusted adult for help.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Smoking mainly damages the…', options: ['lungs', 'hair', 'nails'], answer: 0 },
      { type: 'tf', prompt: 'Breathing other people’s smoke is harmful.', answer: true },
      { type: 'mcq', prompt: 'Alcohol mainly damages the…', options: ['liver', 'teeth'], answer: 0 },
      { type: 'mcq', prompt: 'Needing a drug and being unable to stop is called…', options: ['addiction', 'digestion'], answer: 0 },
      { type: 'tf', prompt: 'Argileh is safe because the smoke passes through water.', answer: false },
      { type: 'mcq', prompt: 'If a friend offers you a cigarette, you should…', options: ['say no clearly', 'try it once'], answer: 0 },
    ],
  },
  'g6-sci-environment/environment': {
    title: 'The Environment and Interdependence',
    rules: [
      { title: 'Ecosystem', points: ['An *ecosystem* has *living* factors (plants, animals, microbes) and *non-living* factors (water, air, soil, light, temperature).', 'Living things depend on each other: *food webs*, shelter, pollination.'] },
      { title: 'Balance', points: ['Removing one species can upset the whole *balance of nature*.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Living or non-living factor?', groups: ['Living', 'Non-living'], items: [['oak tree', 0], ['sunlight', 1], ['earthworm', 0], ['soil', 1], ['bacteria', 0], ['temperature', 1]] },
      { type: 'mcq', prompt: 'Many connected food chains make a…', options: ['food web', 'water cycle'], answer: 0 },
      { type: 'tf', prompt: 'Living things in an ecosystem depend on each other.', answer: true },
      { type: 'mcq', prompt: 'If snakes are removed, mice may…', options: ['increase', 'decrease'], answer: 0 },
      { type: 'tf', prompt: 'Water is a living factor.', answer: false },
      { type: 'mcq', prompt: 'Bees and flowers help each other because…', options: ['bees get nectar and flowers are pollinated', 'bees eat the leaves'], answer: 0 },
    ],
  },
  'g6-sci-environment/pollution': {
    title: 'Harmful Human Actions, Pollution and Pesticides',
    rules: [
      { title: 'Pollution', points: ['*Air* (smoke, exhaust), *water* (sewage, oil, chemicals), *soil* (waste, too many fertilisers) and *noise* pollution.'] },
      { title: 'Pesticides', points: ['Pesticides kill pests but also *useful* insects and birds; they pass along food chains and can reach people.', 'Alternatives: *biological control* (ladybirds eat aphids), using pesticides correctly.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the source to the pollution.', pairs: [['car exhaust', 'air'], ['sewage in the sea', 'water'], ['plastic waste in fields', 'soil'], ['loud generators', 'noise']] },
      { type: 'tf', prompt: 'Pesticides can also kill useful insects.', answer: true },
      { type: 'mcq', prompt: 'Using ladybirds to eat aphids is…', options: ['biological control', 'chemical pollution'], answer: 0 },
      { type: 'tf', prompt: 'Pesticides stay only in the plant and never reach people.', answer: false },
      { type: 'mcq', prompt: 'Cutting and burning forests…', options: ['destroys habitats', 'adds oxygen'], answer: 0 },
      { type: 'mcq', prompt: 'Oil spills mostly harm…', options: ['sea animals', 'desert plants'], answer: 0 },
    ],
  },
  'g6-sci-environment/resources': {
    title: 'Waste, Recycling and Natural Resources',
    rules: [
      { title: 'Resources', points: ['*Renewable*: Sun, wind, water, forests (if well managed). *Non-renewable*: oil, gas, coal, minerals – they run out.'] },
      { title: 'The 3 Rs', points: ['*Reduce* what you use, *reuse* things, *recycle* paper, glass, plastic and metal. Sort waste; organic waste can become *compost*.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Renewable or non-renewable?', groups: ['Renewable', 'Non-renewable'], items: [['solar energy', 0], ['oil', 1], ['wind', 0], ['coal', 1], ['natural gas', 1], ['flowing water', 0]] },
      { type: 'order', prompt: 'Order the 3 Rs (best first).', items: ['reduce', 'reuse', 'recycle'] },
      { type: 'mcq', prompt: 'Fruit peels can be turned into…', options: ['compost', 'glass'], answer: 0 },
      { type: 'tf', prompt: 'Oil will never run out.', answer: false },
      { type: 'tf', prompt: 'Glass bottles can be recycled.', answer: true },
      { type: 'mcq', prompt: 'Using a cloth bag instead of plastic bags is…', options: ['reducing waste', 'polluting'], answer: 0 },
    ],
  },
  'g6-sci-matter/chemical': {
    title: 'Chemical Compounds, Reactions and Conservation of Mass',
    rules: [
      { title: 'Physical or chemical change', points: ['*Physical* change: no new substance (melting ice, dissolving sugar).', '*Chemical* change (reaction): *new substances* form (burning, rusting, cooking an egg). Signs: gas, colour change, heat, light.'] },
      { title: 'Conservation of mass', points: ['In a reaction, *mass is conserved*: total mass of reactants = total mass of products.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Physical or chemical change?', groups: ['Physical', 'Chemical'], items: [['melting ice', 0], ['burning wood', 1], ['dissolving salt', 0], ['iron rusting', 1], ['cutting paper', 0], ['cooking an egg', 1]] },
      { type: 'num', prompt: '12 g of carbon reacts with 32 g of oxygen. Mass of carbon dioxide formed?', answer: 44, unit: 'g' },
      { type: 'tf', prompt: 'In a chemical reaction new substances are formed.', answer: true },
      { type: 'mcq', prompt: 'Which is a sign of a chemical reaction?', options: ['bubbles of a new gas', 'a change of shape only'], answer: 0 },
      { type: 'tf', prompt: 'Mass is lost in a chemical reaction.', answer: false },
      { type: 'num', prompt: '4 g of hydrogen reacts completely with oxygen to form 36 g of water. Mass of oxygen used?', answer: 32, unit: 'g' },
    ],
  },
  'g6-sci-matter/work-power': {
    title: 'Work and Power',
    rules: [
      { title: 'Work', points: ['Work is done when a *force* moves an object: *W = F × d* (joules, J = N × m).', 'No movement → no work.'] },
      { title: 'Power', points: ['Power is work done per second: *P = W ÷ t* (watts, W = J/s).'] },
    ],
    questions: [
      { type: 'num', prompt: 'A force of 20 N moves a box 5 m. Work = ?', answer: 100, unit: 'J' },
      { type: 'num', prompt: '600 J of work is done in 10 s. Power = ?', answer: 60, unit: 'W' },
      { type: 'tf', prompt: 'Pushing a wall that does not move does no work.', answer: true },
      { type: 'mcq', prompt: 'The unit of work is the…', options: ['joule', 'watt', 'newton'], answer: 0 },
      { type: 'mcq', prompt: 'The unit of power is the…', options: ['watt', 'joule', 'metre'], answer: 0 },
      { type: 'num', prompt: 'A 50 N force does 200 J of work. Distance moved?', answer: 4, unit: 'm' },
    ],
  },
  'g6-sci-matter/machines': {
    title: 'Simple and Compound Machines',
    rules: [
      { title: 'Simple machines', points: ['*Lever* (seesaw, scissors), *pulley* (flag pole), *inclined plane* (ramp), *wheel and axle*, *wedge* (knife), *screw*.', 'Machines make work *easier*: less force, or a change of direction.'] },
      { title: 'Lever and compound machines', points: ['A lever has a *fulcrum*, an *effort* and a *load*.', 'A *compound* machine combines simple machines (bicycle, wheelbarrow).'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the object to its simple machine.', pairs: [['ramp', 'inclined plane'], ['knife', 'wedge'], ['seesaw', 'lever'], ['flag pole rope', 'pulley']] },
      { type: 'mcq', prompt: 'The fixed point of a lever is the…', options: ['fulcrum', 'load', 'effort'], answer: 0 },
      { type: 'tf', prompt: 'A bicycle is a compound machine.', answer: true },
      { type: 'mcq', prompt: 'A ramp lets us lift a load with…', options: ['less force over a longer distance', 'no force at all'], answer: 0 },
      { type: 'tf', prompt: 'A fixed pulley changes the direction of the force.', answer: true },
      { type: 'mcq', prompt: 'A wheelbarrow combines a lever and a…', options: ['wheel and axle', 'screw'], answer: 0 },
    ],
  },
  'g6-sci-matter/energy': {
    title: 'Energy: Forms and Transformations',
    rules: [
      { title: 'Forms', points: ['Kinetic (movement), potential (position or stretch), thermal (heat), light, sound, electrical, chemical (food, fuel, batteries).'] },
      { title: 'Transformations', points: ['Energy is never created or destroyed; it *changes form*.', 'Lamp: electrical → light + heat. Battery: chemical → electrical. Solar panel: light → electrical.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the device to its main transformation.', pairs: [['lamp', 'electrical → light'], ['battery', 'chemical → electrical'], ['solar panel', 'light → electrical'], ['fan', 'electrical → kinetic']] },
      { type: 'mcq', prompt: 'Food contains…', options: ['chemical energy', 'sound energy'], answer: 0 },
      { type: 'mcq', prompt: 'A moving car has…', options: ['kinetic energy', 'only light energy'], answer: 0 },
      { type: 'tf', prompt: 'Energy can be destroyed.', answer: false },
      { type: 'mcq', prompt: 'A stretched bow stores…', options: ['potential energy', 'sound energy'], answer: 0 },
      { type: 'tf', prompt: 'A lamp also gives out some heat.', answer: true },
    ],
  },
};
