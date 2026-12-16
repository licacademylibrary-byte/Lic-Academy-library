// Life Sciences (Biology), Grades 7–9: new lessons for the 2026–2027 CRDP curriculum.
import type { NewLessons } from './index';

export const BIOLOGY: NewLessons = {
  // ───────────── Grade 7 ─────────────
  'g7-bio-plant-nutrition/non-chlorophyllic': {
    title: 'Non-Chlorophyllic Plants',
    rules: [
      { title: 'No chlorophyll', points: ['Some plants and fungi have *no chlorophyll*, so they *cannot make their own food* by photosynthesis.', '*Saprophytes* (mushrooms, moulds) feed on dead organic matter.', '*Parasites* (dodder / cuscuta) take food from a living host plant.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A plant without chlorophyll cannot…', options: ['make its own food', 'grow at all', 'reproduce'], answer: 0 },
      { type: 'mcq', prompt: 'A mushroom growing on dead leaves is a…', options: ['saprophyte', 'parasite', 'producer'], answer: 0 },
      { type: 'mcq', prompt: 'Dodder wraps around a living plant and takes its sap. It is a…', options: ['parasite', 'saprophyte'], answer: 0 },
      { type: 'tf', prompt: 'Non-chlorophyllic plants depend on organic matter made by other living things.', answer: true },
      { type: 'tf', prompt: 'Moulds carry out photosynthesis.', answer: false },
      { type: 'mcq', prompt: 'Saprophytes are useful because they…', options: ['decompose dead matter', 'make oxygen in the dark'], answer: 0 },
    ],
  },
  'g7-bio-respiration/movements': {
    title: 'Respiratory Movements',
    rules: [
      { title: 'Breathing in and out', points: ['*Inspiration*: the *diaphragm* contracts and moves down, the ribs move up and out → chest volume increases → air enters.', '*Expiration*: the diaphragm relaxes and moves up, ribs move down → volume decreases → air leaves.'] },
      { title: 'Rate', points: ['The *respiratory rate* (breaths per minute) increases during exercise.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'During inspiration the diaphragm…', options: ['contracts and moves down', 'relaxes and moves up'], answer: 0 },
      { type: 'mcq', prompt: 'During expiration the chest volume…', options: ['decreases', 'increases'], answer: 0 },
      { type: 'tf', prompt: 'During inspiration the ribs move up and out.', answer: true },
      { type: 'tf', prompt: 'The respiratory rate decreases during running.', answer: false },
      { type: 'num', prompt: 'A pupil breathes 72 times in 4 minutes. Respiratory rate per minute?', answer: 18 },
      { type: 'mcq', prompt: 'Air enters the lungs because the chest volume…', options: ['increases', 'stays the same'], answer: 0 },
    ],
  },
  'g7-bio-respiration/gas-exchange': {
    title: 'Respiratory Gas Exchange',
    rules: [
      { title: 'Inhaled vs exhaled air', points: ['Exhaled air has *less oxygen* and *more carbon dioxide* and water vapour than inhaled air.', '*Limewater* turns *milky* with carbon dioxide.'] },
      { title: 'Where', points: ['Exchange happens in the *alveoli* of the lungs: O₂ passes into the blood, CO₂ passes out. Alveoli have thin walls, a huge surface and many capillaries.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Compared with inhaled air, exhaled air contains more…', options: ['carbon dioxide', 'oxygen'], answer: 0 },
      { type: 'mcq', prompt: 'Limewater turns milky in the presence of…', options: ['carbon dioxide', 'oxygen', 'nitrogen'], answer: 0 },
      { type: 'mcq', prompt: 'Gas exchange in the lungs happens in the…', options: ['alveoli', 'trachea', 'nose'], answer: 0 },
      { type: 'tf', prompt: 'Oxygen passes from the alveoli into the blood.', answer: true },
      { type: 'tf', prompt: 'Alveoli have thick walls.', answer: false },
      { type: 'mcq', prompt: 'Which feature helps exchange in the alveoli?', options: ['a large surface area', 'very few blood vessels'], answer: 0 },
    ],
  },
  'g7-bio-respiration/air-water': {
    title: 'Respiration in Air and in Water',
    rules: [
      { title: 'Respiratory organs', points: ['*Lungs*: mammals, birds, reptiles. *Gills*: fish, tadpoles. *Tracheae*: insects. *Skin*: earthworm, frog (partly).'] },
      { title: 'Water vs air', points: ['Water contains much *less dissolved oxygen* than air; warm or polluted water contains even less.', 'Fish pass water over their gills; blood in the gills takes up O₂.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the animal to its respiratory organ.', pairs: [['fish', 'gills'], ['grasshopper', 'tracheae'], ['earthworm', 'skin'], ['rabbit', 'lungs']] },
      { type: 'tf', prompt: 'Water contains more oxygen than the same volume of air.', answer: false },
      { type: 'mcq', prompt: 'Fish die in hot polluted water because it has…', options: ['less dissolved oxygen', 'more oxygen'], answer: 0 },
      { type: 'mcq', prompt: 'A tadpole breathes with…', options: ['gills', 'lungs'], answer: 0 },
      { type: 'tf', prompt: 'An adult frog can breathe through its skin.', answer: true },
      { type: 'mcq', prompt: 'Insects breathe through…', options: ['tracheae', 'gills'], answer: 0 },
    ],
  },
  'g7-bio-respiration/fermentation': {
    title: 'Life Without Oxygen: Fermentation',
    rules: [
      { title: 'Fermentation', points: ['Some microbes (yeast, bacteria) can live *without oxygen*: they break down sugar by *fermentation*.', '*Alcoholic* fermentation (yeast): sugar → alcohol + CO₂ (bread rises).', '*Lactic* fermentation (bacteria): makes yoghurt and cheese; also in tired muscles.'] },
      { title: 'Energy', points: ['Fermentation releases *less energy* than respiration with oxygen.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Bread dough rises because yeast produces…', options: ['carbon dioxide', 'oxygen'], answer: 0 },
      { type: 'mcq', prompt: 'Yoghurt is made by…', options: ['lactic fermentation', 'alcoholic fermentation'], answer: 0 },
      { type: 'tf', prompt: 'Fermentation happens without oxygen.', answer: true },
      { type: 'tf', prompt: 'Fermentation releases more energy than aerobic respiration.', answer: false },
      { type: 'mcq', prompt: 'Yeast is a…', options: ['microscopic fungus', 'plant with leaves'], answer: 0 },
      { type: 'mcq', prompt: 'Alcoholic fermentation turns sugar into…', options: ['alcohol and CO₂', 'starch and O₂'], answer: 0 },
    ],
  },
  'g7-bio-energy/temperature': {
    title: 'Temperature and the Activity of Animals',
    rules: [
      { title: 'Two groups', points: ['*Variable-temperature* (cold-blooded) animals: body temperature follows the environment (lizard, snake, frog, fish). Their activity *drops* in cold.', '*Constant-temperature* (warm-blooded) animals: mammals and birds keep about the same temperature (≈ 37 °C in humans) and stay active.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Constant or variable body temperature?', groups: ['Constant', 'Variable'], items: [['rabbit', 0], ['lizard', 1], ['sparrow', 0], ['frog', 1], ['snake', 1], ['dog', 0]] },
      { type: 'mcq', prompt: 'In winter, a lizard becomes…', options: ['less active', 'more active'], answer: 0 },
      { type: 'num', prompt: 'Normal human body temperature, about (°C)?', answer: 37, unit: '°C' },
      { type: 'tf', prompt: 'Birds keep a constant body temperature.', answer: true },
      { type: 'tf', prompt: 'A fish’s body temperature stays at 37 °C in cold water.', answer: false },
      { type: 'mcq', prompt: 'A snake basks in the sun in the morning to…', options: ['warm up and become active', 'cool down'], answer: 0 },
    ],
  },
  'g7-bio-energy/energy': {
    title: 'Activity, Energy and Nutrition',
    rules: [
      { title: 'Energy needs', points: ['Animals use energy to *move*, *grow* and keep *warm*. Energy comes from *food* broken down by respiration.', 'Warm-blooded animals need *more food* to keep their temperature constant, especially in cold weather.', 'Energy needs depend on *activity*, *age* and *size*.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Animals get their energy from…', options: ['food', 'water only', 'sunlight on their skin'], answer: 0 },
      { type: 'tf', prompt: 'A warm-blooded animal needs more food in cold weather.', answer: true },
      { type: 'mcq', prompt: 'Who needs more energy?', options: ['a footballer during a match', 'a person sleeping'], answer: 0 },
      { type: 'tf', prompt: 'A lizard needs more food than a mouse of the same mass.', answer: false, explain: 'The mouse uses energy to keep warm.' },
      { type: 'mcq', prompt: 'Energy is released from food by…', options: ['respiration', 'photosynthesis'], answer: 0 },
      { type: 'mcq', prompt: 'Which food gives a lot of energy?', options: ['bread and pasta', 'water'], answer: 0 },
    ],
  },
  'g7-bio-energy/hibernation': {
    title: 'Hibernation',
    rules: [
      { title: 'Winter survival', points: ['In cold seasons when food is scarce, some animals *hibernate* (hedgehog, dormouse, bat, bear) or become *dormant* (frog, snail, lizard).', 'During hibernation, heart rate, breathing and body temperature *fall*; the animal uses stored *fat*.', 'Others *migrate* to warmer places (swallows, storks).'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'During hibernation the heart rate…', options: ['decreases', 'increases'], answer: 0 },
      { type: 'mcq', prompt: 'A hibernating animal lives on…', options: ['stored fat', 'daily meals'], answer: 0 },
      { type: 'tf', prompt: 'Swallows hibernate in Lebanon in winter.', answer: false, explain: 'They migrate to warmer countries.' },
      { type: 'tf', prompt: 'Animals eat a lot before hibernation.', answer: true },
      { type: 'mcq', prompt: 'Which animal hibernates?', options: ['hedgehog', 'cow', 'sparrow'], answer: 0 },
      { type: 'mcq', prompt: 'Hibernation helps animals survive when…', options: ['it is cold and food is scarce', 'there is a lot of food'], answer: 0 },
    ],
  },
  'g7-bio-reproduction/courtship': {
    title: 'Sexual Dimorphism and Reproductive Behaviour',
    rules: [
      { title: 'Dimorphism', points: ['*Sexual dimorphism*: males and females of a species look different (peacock’s tail, lion’s mane, rooster’s comb).'] },
      { title: 'Behaviour', points: ['Before mating, animals show *courtship* behaviour: songs, dances, displays of colour, building nests, fighting rivals.', 'Courtship helps partners of the same species find each other.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A male peacock spreading its tail in front of a female is…', options: ['courtship display', 'hibernation'], answer: 0 },
      { type: 'tf', prompt: 'Sexual dimorphism means males and females look different.', answer: true },
      { type: 'mcq', prompt: 'Which shows sexual dimorphism?', options: ['lion with a mane / lioness without', 'two identical worms'], answer: 0 },
      { type: 'tf', prompt: 'Courtship helps animals find a partner of the same species.', answer: true },
      { type: 'mcq', prompt: 'Birds singing in spring are often…', options: ['attracting a mate', 'digesting food'], answer: 0 },
      { type: 'tf', prompt: 'Courtship happens after the young are born.', answer: false },
    ],
  },
  'g7-bio-reproduction/gametes': {
    title: 'Gametes and Fertilisation',
    rules: [
      { title: 'Gametes', points: ['Male gamete: *sperm* – small, moving (flagellum), made in the *testes*.', 'Female gamete: *ovum* (egg) – large, not moving, with reserves, made in the *ovaries*.'] },
      { title: 'Fertilisation', points: ['One sperm fuses with one ovum → *zygote* (egg cell).', '*External* fertilisation in water (fish, frogs); *internal* fertilisation inside the female (mammals, birds, reptiles).'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Sperm are produced in the…', options: ['testes', 'ovaries'], answer: 0 },
      { type: 'mcq', prompt: 'Which gamete is larger?', options: ['the ovum', 'the sperm'], answer: 0 },
      { type: 'sort', prompt: 'Internal or external fertilisation?', groups: ['Internal', 'External'], items: [['rabbit', 0], ['trout', 1], ['hen', 0], ['frog', 1], ['snake', 0]] },
      { type: 'tf', prompt: 'Sperm move using a flagellum (tail).', answer: true },
      { type: 'mcq', prompt: 'The cell formed by fertilisation is the…', options: ['zygote', 'gamete'], answer: 0 },
      { type: 'tf', prompt: 'Fish lay huge numbers of eggs because many are lost in water.', answer: true },
    ],
  },
  'g7-bio-reproduction/viviparous': {
    title: 'Viviparous and Oviparous Animals',
    rules: [
      { title: 'Two ways to develop', points: ['*Oviparous* animals lay eggs; the embryo develops *outside* the mother using egg reserves (birds, reptiles, most fish, insects).', '*Viviparous* animals give birth to live young; the embryo develops *inside* the uterus, fed through the *placenta* (most mammals).', 'Some are *ovoviviparous*: eggs hatch inside the mother (some sharks and snakes).'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Oviparous or viviparous?', groups: ['Oviparous', 'Viviparous'], items: [['hen', 0], ['cat', 1], ['tortoise', 0], ['whale', 1], ['butterfly', 0], ['horse', 1]] },
      { type: 'mcq', prompt: 'In viviparous animals the embryo is fed through the…', options: ['placenta', 'egg yolk'], answer: 0 },
      { type: 'mcq', prompt: 'The embryo of a bird gets food from…', options: ['the egg reserves (yolk)', 'the placenta'], answer: 0 },
      { type: 'tf', prompt: 'All mammals are viviparous.', answer: false, explain: 'The platypus lays eggs.' },
      { type: 'tf', prompt: 'Ovoviviparous eggs hatch inside the mother.', answer: true },
      { type: 'mcq', prompt: 'A crocodile is…', options: ['oviparous', 'viviparous'], answer: 0 },
    ],
  },
  'g7-bio-reproduction/parental-care': {
    title: 'Development and Parental Care',
    rules: [
      { title: 'Development', points: ['*Direct* development: the young looks like a small adult (mammals, birds).', '*Indirect* development with *metamorphosis*: frog (egg → tadpole → frog), butterfly (egg → larva → pupa → adult).'] },
      { title: 'Parental care', points: ['Parents protect, feed and teach the young (birds feed chicks, mammals nurse).', 'Animals with *much* parental care produce *few* young; those with *no* care produce *many*.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Order the development of a frog.', items: ['egg', 'tadpole', 'tadpole with legs', 'young frog'] },
      { type: 'mcq', prompt: 'A fish that gives no care lays…', options: ['many eggs', 'one egg'], answer: 0 },
      { type: 'tf', prompt: 'A kitten has direct development.', answer: true },
      { type: 'mcq', prompt: 'Change in body form during development is…', options: ['metamorphosis', 'fertilisation'], answer: 0 },
      { type: 'tf', prompt: 'Mammals give no parental care.', answer: false },
      { type: 'mcq', prompt: 'Why do elephants have few young?', options: ['they care for them a long time', 'they lay eggs in water'], answer: 0 },
    ],
  },
  'g7-bio-reproduction/diversity': {
    title: 'Diversity, Hybridisation and Biotechnology',
    rules: [
      { title: 'Variation', points: ['Individuals of the same species are *different* (colour, size): this is *diversity*.', '*Hybridisation*: crossing two different varieties or species (horse × donkey → mule, usually sterile).'] },
      { title: 'Biotechnology', points: ['People use *selection*, *artificial insemination*, *cloning* and *genetic engineering* to improve animals and plants (more milk, disease resistance).'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A mule comes from crossing a horse and a…', options: ['donkey', 'zebra only', 'cow'], answer: 0 },
      { type: 'tf', prompt: 'Mules are usually sterile.', answer: true },
      { type: 'mcq', prompt: 'Differences between individuals of one species are called…', options: ['diversity (variation)', 'hibernation'], answer: 0 },
      { type: 'mcq', prompt: 'Making a genetically identical copy of an animal is…', options: ['cloning', 'migration'], answer: 0 },
      { type: 'tf', prompt: 'Selection can produce cows that give more milk.', answer: true },
      { type: 'mcq', prompt: 'Crossing two varieties to combine their qualities is…', options: ['hybridisation', 'fermentation'], answer: 0 },
    ],
  },
  'g7-bio-ecosystems/biomass': {
    title: 'Pyramid of Biomass and Cycle of Matter',
    rules: [
      { title: 'Pyramid', points: ['*Biomass* = mass of living matter. It *decreases* from one level of a food chain to the next, because much matter and energy is used for living or lost.', 'So: producers > herbivores > carnivores – a *pyramid*.'] },
      { title: 'Cycle of matter', points: ['Producers make organic matter → consumers eat it → *decomposers* turn dead matter into *mineral matter* → used again by plants.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'The base of the pyramid of biomass is made of…', options: ['producers', 'carnivores'], answer: 0 },
      { type: 'tf', prompt: 'Biomass increases from producers to carnivores.', answer: false },
      { type: 'order', prompt: 'Order the cycle of matter.', items: ['plants make organic matter', 'animals eat it', 'dead remains', 'decomposers make mineral salts'] },
      { type: 'mcq', prompt: 'Decomposers change organic matter into…', options: ['mineral matter', 'plastic'], answer: 0 },
      { type: 'num', prompt: '1000 kg of grass feeds 100 kg of rabbits. What fraction passes on? Answer as a percentage.', answer: 10, unit: '%' },
      { type: 'tf', prompt: 'Without decomposers, the soil would lose its minerals.', answer: true },
    ],
  },
  'g7-bio-ecosystems/relations': {
    title: 'Relationships Between Living Things',
    rules: [
      { title: 'Types', points: ['*Predation*: one eats the other (owl – mouse).', '*Competition*: both need the same food or space.', '*Parasitism*: one benefits, the host is harmed (flea, tapeworm).', '*Mutualism (symbiosis)*: both benefit (bee – flower; lichen = alga + fungus).', '*Commensalism*: one benefits, the other is not affected.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the example to the relationship.', pairs: [['owl eats mouse', 'predation'], ['flea on a dog', 'parasitism'], ['bee and flower', 'mutualism'], ['two trees needing light', 'competition']] },
      { type: 'mcq', prompt: 'A lichen (alga + fungus) is an example of…', options: ['mutualism', 'predation'], answer: 0 },
      { type: 'tf', prompt: 'In parasitism the host is harmed.', answer: true },
      { type: 'tf', prompt: 'In mutualism only one partner benefits.', answer: false },
      { type: 'mcq', prompt: 'Two lions fighting for the same prey is…', options: ['competition', 'symbiosis'], answer: 0 },
      { type: 'mcq', prompt: 'A tapeworm in the intestine is a…', options: ['parasite', 'predator'], answer: 0 },
    ],
  },
  'g7-bio-ecosystems/water-management': {
    title: 'Overexploitation and Water Pollution',
    rules: [
      { title: 'Overexploitation', points: ['Overfishing, overhunting, overgrazing and cutting forests faster than they regrow break the balance of ecosystems.'] },
      { title: 'Water pollution', points: ['Sewage, industrial waste, fertilisers and pesticides pollute rivers and the sea.', 'Too many nutrients → algae grow, oxygen falls, fish die (*eutrophication*).', 'Solutions: treatment plants, rational use of fertilisers, saving water.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'Fishing small fish in the breeding season is overexploitation.', answer: true },
      { type: 'mcq', prompt: 'Too much fertiliser in a lake makes algae grow and…', options: ['oxygen falls and fish die', 'the water becomes cleaner'], answer: 0 },
      { type: 'sort', prompt: 'Protects or harms water?', groups: ['Protects', 'Harms'], items: [['sewage treatment plant', 0], ['dumping waste in rivers', 1], ['using fertilisers carefully', 0], ['washing cars in streams', 1]] },
      { type: 'mcq', prompt: 'Cutting more trees than grow back is…', options: ['overexploitation', 'conservation'], answer: 0 },
      { type: 'tf', prompt: 'Overgrazing can turn land into desert.', answer: true },
      { type: 'mcq', prompt: 'Which saves water at home?', options: ['closing the tap while brushing teeth', 'long showers'], answer: 0 },
    ],
  },
  // ───────────── Grade 8 ─────────────
  'g8-bio-microbes/self': {
    title: 'Self and Non-Self',
    rules: [
      { title: 'Recognition', points: ['Body cells carry *markers* on their membrane that identify them as *self*.', 'Anything with foreign markers is *non-self*: microbes, transplanted organs, incompatible blood. Non-self molecules that trigger a response are *antigens*.'] },
      { title: 'Blood groups', points: ['ABO groups depend on markers A and B on red blood cells. Group O has neither; AB has both.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A molecule that triggers an immune response is an…', options: ['antigen', 'enzyme', 'hormone'], answer: 0 },
      { type: 'tf', prompt: 'A transplanted organ from another person may be recognised as non-self.', answer: true },
      { type: 'mcq', prompt: 'Red blood cells of group AB carry…', options: ['markers A and B', 'no markers'], answer: 0 },
      { type: 'mcq', prompt: 'Red blood cells of group O carry…', options: ['neither A nor B', 'both A and B'], answer: 0 },
      { type: 'tf', prompt: 'The body attacks its own healthy cells normally.', answer: false },
      { type: 'mcq', prompt: 'Self markers are found on the cell…', options: ['membrane', 'nucleus only'], answer: 0 },
    ],
  },
  'g8-bio-microbes/immune-cells': {
    title: 'Cells and Organs of the Immune System',
    rules: [
      { title: 'Cells', points: ['*White blood cells* (leucocytes): *phagocytes* (engulf microbes) and *lymphocytes* (B make antibodies, T kill infected cells).'] },
      { title: 'Organs', points: ['*Bone marrow* makes immune cells; *thymus* (T cell maturation); *lymph nodes*, *spleen*, tonsils filter lymph and blood.', 'First barriers: *skin* and *mucous membranes*.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Cells that engulf and digest microbes are…', options: ['phagocytes', 'red blood cells'], answer: 0 },
      { type: 'mcq', prompt: 'Antibodies are produced by…', options: ['B lymphocytes', 'platelets'], answer: 0 },
      { type: 'mcq', prompt: 'Immune cells are made in the…', options: ['bone marrow', 'stomach'], answer: 0 },
      { type: 'tf', prompt: 'The skin is the first barrier against microbes.', answer: true },
      { type: 'tf', prompt: 'Lymph nodes swell during some infections.', answer: true },
      { type: 'mcq', prompt: 'T lymphocytes mature in the…', options: ['thymus', 'liver'], answer: 0 },
    ],
  },
  'g8-bio-microbes/specific': {
    title: 'The Specific Immune Response',
    rules: [
      { title: 'Non-specific vs specific', points: ['*Non-specific*: inflammation and phagocytosis act against any microbe, quickly.', '*Specific*: lymphocytes recognise *one* antigen. *Antibodies* bind it to neutralise it; T cells destroy infected cells.'] },
      { title: 'Memory', points: ['After a first contact, *memory cells* remain: a second response is *faster and stronger*. *Vaccines* use this; *serum* gives ready-made antibodies.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'An antibody acts against…', options: ['one specific antigen', 'all microbes'], answer: 0 },
      { type: 'mcq', prompt: 'The second response to the same antigen is…', options: ['faster and stronger', 'slower'], answer: 0 },
      { type: 'mcq', prompt: 'A vaccine works by producing…', options: ['memory cells', 'red blood cells'], answer: 0 },
      { type: 'tf', prompt: 'Serum gives immediate, short-term protection.', answer: true },
      { type: 'tf', prompt: 'Inflammation is a specific response.', answer: false },
      { type: 'mcq', prompt: 'To treat a snake bite quickly we use…', options: ['serum', 'a vaccine'], answer: 0 },
    ],
  },
  'g8-bio-microbes/asepsis': {
    title: 'Asepsis, Antisepsis and Chemotherapy',
    rules: [
      { title: 'Preventing infection', points: ['*Asepsis*: preventing microbes from entering (sterilised tools, gloves, masks).', '*Antisepsis*: killing microbes on skin or wounds (alcohol, iodine).'] },
      { title: 'Treating infection', points: ['*Antibiotics* kill or stop *bacteria*, not viruses. Misuse makes bacteria *resistant*.', '*Chemotherapy* uses chemical drugs against microbes (or cancer).'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Cleaning a wound with iodine is…', options: ['antisepsis', 'asepsis'], answer: 0 },
      { type: 'mcq', prompt: 'Using sterilised instruments in surgery is…', options: ['asepsis', 'vaccination'], answer: 0 },
      { type: 'tf', prompt: 'Antibiotics cure the flu virus.', answer: false },
      { type: 'tf', prompt: 'Misusing antibiotics can make bacteria resistant.', answer: true },
      { type: 'mcq', prompt: 'Antibiotics act against…', options: ['bacteria', 'viruses'], answer: 0 },
      { type: 'mcq', prompt: 'You should take antibiotics…', options: ['only when prescribed, for the full course', 'whenever you have a cold'], answer: 0 },
    ],
  },
  'g8-bio-microbes/aids': {
    title: 'Immune Deficiency: AIDS',
    rules: [
      { title: 'HIV and AIDS', points: ['*HIV* is a virus that destroys *T4 lymphocytes*, weakening the immune system.', 'At the *AIDS* stage, *opportunistic* diseases (that a healthy body resists) appear.', 'Transmission: blood (shared needles, unsafe transfusion), sexual contact, mother to child.', 'It is *not* transmitted by hugging, sharing food, or insects.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'HIV destroys mainly…', options: ['T4 lymphocytes', 'red blood cells'], answer: 0 },
      { type: 'sort', prompt: 'Can HIV be transmitted this way?', groups: ['Yes', 'No'], items: [['shared syringes', 0], ['shaking hands', 1], ['mother to baby', 0], ['mosquito bite', 1], ['unsafe blood transfusion', 0], ['sharing a cup', 1]] },
      { type: 'tf', prompt: 'Opportunistic diseases appear because immunity is weak.', answer: true },
      { type: 'mcq', prompt: 'HIV is a…', options: ['virus', 'bacterium', 'fungus'], answer: 0 },
      { type: 'tf', prompt: 'Antibiotics cure AIDS.', answer: false },
      { type: 'mcq', prompt: 'Blood for transfusion must be…', options: ['tested', 'heated'], answer: 0 },
    ],
  },
  'g8-bio-microbes/allergies': {
    title: 'Allergies',
    rules: [
      { title: 'What is an allergy?', points: ['An allergy is an *exaggerated* immune response to a usually harmless substance: an *allergen* (pollen, dust mites, peanuts, some medicines).', 'Mast cells release *histamine* → sneezing, itching, swelling, asthma.', 'Severe reaction: *anaphylactic shock* – an emergency.', 'Treatment: avoid the allergen, *antihistamines*.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A substance that causes an allergy is an…', options: ['allergen', 'antibiotic'], answer: 0 },
      { type: 'mcq', prompt: 'Allergic symptoms are caused mainly by the release of…', options: ['histamine', 'insulin'], answer: 0 },
      { type: 'tf', prompt: 'An allergy is a weak immune response.', answer: false, explain: 'It is an exaggerated response.' },
      { type: 'mcq', prompt: 'Allergies are treated with…', options: ['antihistamines', 'antibiotics'], answer: 0 },
      { type: 'tf', prompt: 'Anaphylactic shock needs urgent medical help.', answer: true },
      { type: 'mcq', prompt: 'Which is a common allergen?', options: ['pollen', 'oxygen'], answer: 0 },
    ],
  },
  'g8-bio-geology/rocks': {
    title: 'Rock Deposits and Uses of Rocks',
    rules: [
      { title: 'Sedimentary rocks', points: ['Rocks are eroded; particles are carried by water and *deposited* in *layers* (strata). They harden into *sedimentary* rocks: limestone, sandstone, clay.', 'Lower layers are usually *older* (principle of superposition). *Fossils* help date layers.'] },
      { title: 'Uses', points: ['Limestone → cement, lime; clay → bricks, pottery; sand → glass; basalt → roads.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'In undisturbed layers, the oldest is usually at the…', options: ['bottom', 'top'], answer: 0 },
      { type: 'match', prompt: 'Match the rock to its use.', pairs: [['limestone', 'cement'], ['clay', 'bricks'], ['sand', 'glass']] },
      { type: 'tf', prompt: 'Sedimentary rocks form in layers.', answer: true },
      { type: 'mcq', prompt: 'Fossils are mostly found in…', options: ['sedimentary rocks', 'volcanic lava'], answer: 0 },
      { type: 'tf', prompt: 'Sediments are carried mostly by water.', answer: true },
      { type: 'mcq', prompt: 'Limestone fizzes with acid because it contains…', options: ['calcium carbonate', 'iron'], answer: 0 },
    ],
  },
  'g8-bio-geology/deformations': {
    title: 'Faults, Folds and Deformations',
    rules: [
      { title: 'Deformations', points: ['Forces inside the Earth deform rock layers.', '*Folds*: layers *bend* without breaking (under *compression*, in plastic rocks). Upward fold = *anticline*, downward = *syncline*.', '*Faults*: rocks *break* and the blocks *move* along the fault plane. Sudden movement causes *earthquakes*.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Layers that bend without breaking form a…', options: ['fold', 'fault'], answer: 0 },
      { type: 'mcq', prompt: 'A break in rocks with movement of the blocks is a…', options: ['fault', 'fold'], answer: 0 },
      { type: 'mcq', prompt: 'An upward (arch-shaped) fold is an…', options: ['anticline', 'syncline'], answer: 0 },
      { type: 'tf', prompt: 'Sudden movement along a fault can cause an earthquake.', answer: true },
      { type: 'tf', prompt: 'Folds form when rocks are stretched apart.', answer: false, explain: 'They form under compression.' },
      { type: 'mcq', prompt: 'Lebanon’s Yammouneh line is a major…', options: ['fault', 'volcano'], answer: 0 },
    ],
  },
  'g8-bio-geology/plates': {
    title: 'Lithospheric Plates',
    rules: [
      { title: 'Plates', points: ['The *lithosphere* is divided into rigid *plates* that move slowly (a few cm per year) over the *asthenosphere*.', '*Divergent* boundaries: plates move apart (ocean ridges). *Convergent*: plates collide (mountains, *subduction*, volcanoes). *Transform*: plates slide past each other (earthquakes).', 'Most earthquakes and volcanoes are at plate boundaries.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Plates moving apart form a…', options: ['divergent boundary', 'convergent boundary'], answer: 0 },
      { type: 'mcq', prompt: 'When one plate sinks under another it is called…', options: ['subduction', 'erosion'], answer: 0 },
      { type: 'tf', prompt: 'Plates move a few centimetres per year.', answer: true },
      { type: 'tf', prompt: 'Earthquakes occur only in the middle of plates.', answer: false },
      { type: 'mcq', prompt: 'Collision of two continental plates forms…', options: ['mountain ranges', 'ocean ridges'], answer: 0 },
      { type: 'mcq', prompt: 'Plates sliding past each other form a…', options: ['transform boundary', 'divergent boundary'], answer: 0 },
    ],
  },
  'g8-bio-geology/resources': {
    title: 'Underground Water, Coal and Natural Hazards',
    rules: [
      { title: 'Underground water', points: ['Water infiltrates *permeable* rocks and is stored in an *aquifer* above an *impermeable* layer. It comes out at *springs* or is pumped from *wells*.', 'Over-pumping near the coast lets *sea water* enter aquifers.'] },
      { title: 'Coal and hazards', points: ['*Coal* forms from buried plant remains over millions of years: a *non-renewable* resource.', 'Natural hazards: earthquakes, landslides, floods, volcanoes. Prevention: earthquake-resistant buildings, no building in risk zones.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A layer of rock that stores underground water is an…', options: ['aquifer', 'anticline'], answer: 0 },
      { type: 'mcq', prompt: 'Underground water collects above a…', options: ['impermeable layer', 'permeable layer'], answer: 0 },
      { type: 'tf', prompt: 'Coal forms from buried plant remains.', answer: true },
      { type: 'tf', prompt: 'Coal is a renewable resource.', answer: false },
      { type: 'mcq', prompt: 'Over-pumping coastal wells can make the water…', options: ['salty', 'sweeter'], answer: 0 },
      { type: 'mcq', prompt: 'To reduce earthquake damage we…', options: ['build earthquake-resistant buildings', 'build on steep unstable slopes'], answer: 0 },
    ],
  },
  // ───────────── Grade 9 ─────────────
  'g9-bio-digestion/food': {
    title: 'Our Food and Its Chemical Transformation',
    rules: [
      { title: 'Food composition', points: ['Organic: *carbohydrates* (starch, sugars), *lipids*, *proteins*, vitamins. Mineral: water, mineral salts.', 'Tests: *iodine* → blue-black with starch; *Fehling* (heated) → brick-red with reducing sugars (glucose); *biuret* → violet with proteins; fats leave a *translucent* spot on paper.'] },
      { title: 'Digestion', points: ['Digestion is *mechanical* (chewing, churning) and *chemical* (large molecules → small *nutrients*).'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the test to the substance it detects.', pairs: [['iodine – blue-black', 'starch'], ['Fehling – brick-red', 'glucose'], ['biuret – violet', 'proteins'], ['translucent spot', 'lipids']] },
      { type: 'tf', prompt: 'Chemical digestion changes large molecules into small nutrients.', answer: true },
      { type: 'mcq', prompt: 'Chewing is an example of…', options: ['mechanical digestion', 'chemical digestion'], answer: 0 },
      { type: 'mcq', prompt: 'Starch is a…', options: ['carbohydrate', 'protein', 'lipid'], answer: 0 },
      { type: 'tf', prompt: 'Water needs to be digested before absorption.', answer: false },
      { type: 'mcq', prompt: 'The Fehling test needs…', options: ['heating', 'freezing'], answer: 0 },
    ],
  },
  'g9-bio-digestion/enzymes': {
    title: 'Enzymes, Agents of Digestion',
    rules: [
      { title: 'Enzymes', points: ['Digestive *enzymes* are proteins that speed up chemical digestion.', 'Each enzyme is *specific*: *amylase* (saliva, pancreas): starch → maltose; *pepsin* (stomach): proteins → peptides; *lipase* (pancreas): lipids → fatty acids + glycerol.', 'They work best at *body temperature (37 °C)* and at a suitable *pH*; boiling destroys them.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the enzyme to what it digests.', pairs: [['amylase', 'starch'], ['pepsin', 'proteins'], ['lipase', 'lipids']] },
      { type: 'num', prompt: 'Optimal temperature for human digestive enzymes (°C)?', answer: 37, unit: '°C' },
      { type: 'tf', prompt: 'Boiling saliva destroys its amylase.', answer: true },
      { type: 'mcq', prompt: 'Pepsin works best in the…', options: ['acidic stomach', 'mouth'], answer: 0 },
      { type: 'tf', prompt: 'One enzyme can digest all kinds of food.', answer: false, explain: 'Enzymes are specific.' },
      { type: 'mcq', prompt: 'Lipids are digested into fatty acids and…', options: ['glycerol', 'glucose'], answer: 0 },
    ],
  },
  'g9-bio-digestion/absorption': {
    title: 'From Food to Nutrients: Absorption and Distribution',
    rules: [
      { title: 'Absorption', points: ['Nutrients pass through the wall of the *small intestine* into the *blood* (glucose, amino acids) or *lymph* (fatty acids, glycerol).', 'The wall has *villi*: thin wall, huge surface area, rich in capillaries.'] },
      { title: 'Distribution', points: ['Blood carries nutrients via the *hepatic portal vein* to the *liver*, then to all cells.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Absorption mainly takes place in the…', options: ['small intestine', 'stomach', 'oesophagus'], answer: 0 },
      { type: 'mcq', prompt: 'Finger-like folds of the intestine wall are…', options: ['villi', 'alveoli'], answer: 0 },
      { type: 'sort', prompt: 'Absorbed mainly into blood or lymph?', groups: ['Blood', 'Lymph'], items: [['glucose', 0], ['fatty acids', 1], ['amino acids', 0], ['glycerol', 1]] },
      { type: 'tf', prompt: 'Villi increase the surface area for absorption.', answer: true },
      { type: 'mcq', prompt: 'Blood from the intestine first goes to the…', options: ['liver', 'brain'], answer: 0 },
      { type: 'tf', prompt: 'Starch is absorbed without being digested.', answer: false },
    ],
  },
  'g9-bio-respiration/respiratory': {
    title: 'The Respiratory System and Gas Exchange',
    rules: [
      { title: 'Path of air', points: ['Nose → pharynx → larynx → *trachea* → *bronchi* → *bronchioles* → *alveoli*.'] },
      { title: 'Exchange', points: ['In the alveoli, O₂ *diffuses* into the blood and CO₂ diffuses out, from high to low concentration.', 'Alveoli: very thin wall, moist, huge surface (~ 100 m²), dense capillary network.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Order the path of air.', items: ['nose', 'pharynx', 'larynx', 'trachea', 'bronchi', 'alveoli'] },
      { type: 'mcq', prompt: 'Gases cross the alveolar wall by…', options: ['diffusion', 'digestion'], answer: 0 },
      { type: 'tf', prompt: 'CO₂ passes from the blood into the alveoli.', answer: true },
      { type: 'mcq', prompt: 'Which is NOT a feature of alveoli?', options: ['thick wall', 'large surface', 'many capillaries'], answer: 0 },
      { type: 'tf', prompt: 'Diffusion moves gases from low to high concentration.', answer: false },
      { type: 'mcq', prompt: 'The trachea divides into two…', options: ['bronchi', 'alveoli'], answer: 0 },
    ],
  },
  'g9-bio-respiration/gas-transport': {
    title: 'Transport of Respiratory Gases',
    rules: [
      { title: 'Oxygen', points: ['Most O₂ is carried by *haemoglobin* in red blood cells (*oxyhaemoglobin*), which releases it near the cells.'] },
      { title: 'Carbon dioxide', points: ['CO₂ is carried mostly *dissolved in plasma* (as bicarbonate), a little bound to haemoglobin.', '*Carbon monoxide* (CO) binds haemoglobin very strongly and blocks O₂ transport – it is deadly.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Oxygen is carried mainly by…', options: ['haemoglobin', 'plasma water'], answer: 0 },
      { type: 'mcq', prompt: 'CO₂ is carried mainly…', options: ['in the plasma', 'on platelets'], answer: 0 },
      { type: 'tf', prompt: 'Carbon monoxide prevents haemoglobin from carrying oxygen.', answer: true },
      { type: 'mcq', prompt: 'Haemoglobin is found in…', options: ['red blood cells', 'white blood cells'], answer: 0 },
      { type: 'tf', prompt: 'Blood leaving the lungs is poor in oxygen.', answer: false },
      { type: 'mcq', prompt: 'A heater in a closed room is dangerous because of…', options: ['carbon monoxide', 'nitrogen'], answer: 0 },
    ],
  },
  'g9-bio-respiration/heart': {
    title: 'The Heart and Cardiac Activity',
    rules: [
      { title: 'Structure', points: ['4 chambers: 2 *atria* (top) receive blood, 2 *ventricles* (bottom) pump it. The left ventricle has the *thickest* wall.', '*Valves* prevent backflow.'] },
      { title: 'Double circulation', points: ['Right heart → lungs (*pulmonary*) → left heart → body (*systemic*) → right heart.', 'Cardiac cycle: atrial contraction → ventricular contraction (*systole*) → relaxation (*diastole*). Heart rate ≈ 70 beats/min at rest.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which chamber has the thickest wall?', options: ['left ventricle', 'right atrium'], answer: 0 },
      { type: 'mcq', prompt: 'Valves in the heart…', options: ['prevent blood flowing back', 'make blood'], answer: 0 },
      { type: 'order', prompt: 'Order the path of blood starting in the right ventricle.', items: ['right ventricle', 'lungs', 'left atrium', 'left ventricle', 'body', 'right atrium'] },
      { type: 'tf', prompt: 'The right side of the heart pumps blood to the lungs.', answer: true },
      { type: 'mcq', prompt: 'Contraction of the ventricles is called…', options: ['systole', 'diastole'], answer: 0 },
      { type: 'num', prompt: '18 beats in 15 seconds. Heart rate per minute?', answer: 72 },
    ],
  },
  'g9-bio-respiration/vessels': {
    title: 'Blood Vessels and Cardiovascular Accidents',
    rules: [
      { title: 'Vessels', points: ['*Arteries*: carry blood *away* from the heart, thick elastic walls, high pressure.', '*Veins*: bring blood *back*, thin walls, valves.', '*Capillaries*: very thin, where exchanges with cells happen.'] },
      { title: 'Accidents', points: ['Fat deposits (*atherosclerosis*) narrow arteries → *heart attack* (coronary artery blocked) or *stroke* (brain).', 'Risk factors: smoking, fatty diet, obesity, lack of exercise, high blood pressure.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Artery, vein or capillary?', groups: ['Artery', 'Vein', 'Capillary'], items: [['thick elastic wall', 0], ['has valves', 1], ['wall one cell thick', 2], ['carries blood away from the heart', 0], ['brings blood back to the heart', 1]] },
      { type: 'mcq', prompt: 'Blocking of a coronary artery causes a…', options: ['heart attack', 'cold'], answer: 0 },
      { type: 'tf', prompt: 'Smoking is a risk factor for cardiovascular disease.', answer: true },
      { type: 'mcq', prompt: 'Exchanges with cells happen in the…', options: ['capillaries', 'aorta'], answer: 0 },
      { type: 'tf', prompt: 'Regular exercise increases cardiovascular risk.', answer: false },
      { type: 'mcq', prompt: 'Fat deposits in the artery wall are called…', options: ['atherosclerosis', 'anaemia'], answer: 0 },
    ],
  },
  'g9-bio-respiration/cells-use': {
    title: 'Use of Nutrients and Oxygen by the Cells',
    rules: [
      { title: 'Cellular respiration', points: ['In the cells: *glucose + oxygen → carbon dioxide + water + energy*.', 'The energy is used for muscle contraction, growth, body heat.', 'During effort, muscles consume *more O₂ and glucose* and release more CO₂: heart and breathing rates increase.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Cellular respiration uses glucose and…', options: ['oxygen', 'nitrogen'], answer: 0 },
      { type: 'mcq', prompt: 'Products of cellular respiration are CO₂, water and…', options: ['energy', 'starch'], answer: 0 },
      { type: 'tf', prompt: 'During exercise, muscles use more oxygen.', answer: true },
      { type: 'tf', prompt: 'Respiration happens only in the lungs.', answer: false, explain: 'It happens in every living cell.' },
      { type: 'mcq', prompt: 'Why does heart rate rise during running?', options: ['to bring more O₂ and glucose to muscles', 'to cool the heart'], answer: 0 },
      { type: 'mcq', prompt: 'Blood leaving an active muscle is richer in…', options: ['carbon dioxide', 'oxygen'], answer: 0 },
    ],
  },
  'g9-bio-kidneys/kidneys': {
    title: 'The Kidneys, Site of Urine Formation',
    rules: [
      { title: 'Structure', points: ['Each kidney has a *cortex*, *medulla* and *pelvis*, and about a million *nephrons*.', 'Urine path: kidney → ureter → bladder → urethra.'] },
      { title: 'Urine formation', points: ['*Filtration*: blood plasma is filtered in the glomerulus (Bowman’s capsule).', '*Reabsorption*: useful substances (glucose, most water, salts) return to the blood.', '*Secretion*: some wastes are added. Urine contains water, *urea*, salts.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'The functional unit of the kidney is the…', options: ['nephron', 'neuron', 'alveolus'], answer: 0 },
      { type: 'order', prompt: 'Order the steps of urine formation.', items: ['filtration', 'reabsorption', 'secretion'] },
      { type: 'tf', prompt: 'Normal urine contains glucose.', answer: false, explain: 'Glucose is fully reabsorbed.' },
      { type: 'mcq', prompt: 'The main nitrogen waste in urine is…', options: ['urea', 'glucose', 'protein'], answer: 0 },
      { type: 'tf', prompt: 'Filtration takes place in the glomerulus.', answer: true },
      { type: 'mcq', prompt: 'Urine is stored in the…', options: ['bladder', 'ureter'], answer: 0 },
    ],
  },
  'g9-bio-kidneys/renal': {
    title: 'Renal Function: Purifying and Regulating',
    rules: [
      { title: 'Two roles', points: ['*Purifying*: removing wastes (urea, uric acid, excess salts, drugs) from the blood.', '*Regulating*: keeping the water and salt content of the blood constant. Drink a lot → more, dilute urine; sweat a lot → less, concentrated urine.'] },
      { title: 'Failure', points: ['If kidneys fail, wastes accumulate: treatment by *dialysis* (artificial kidney) or *transplant*.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'After drinking a lot of water, urine is…', options: ['abundant and dilute', 'scarce and concentrated'], answer: 0 },
      { type: 'mcq', prompt: 'On a hot day with much sweating, urine is…', options: ['scarce and concentrated', 'abundant and dilute'], answer: 0 },
      { type: 'tf', prompt: 'The kidneys regulate the water content of the blood.', answer: true },
      { type: 'mcq', prompt: 'A patient with kidney failure may be treated by…', options: ['dialysis', 'vaccination'], answer: 0 },
      { type: 'tf', prompt: 'Kidneys add wastes to the blood.', answer: false },
      { type: 'mcq', prompt: 'Which helps keep kidneys healthy?', options: ['drinking enough water', 'eating a lot of salt'], answer: 0 },
    ],
  },
  'g9-bio-chromosomes/fertilisation': {
    title: 'Fertilisation, a New Genetic Combination',
    rules: [
      { title: 'Chromosome number', points: ['Human body cells have *46 chromosomes* (23 pairs): they are *diploid* (2n).', 'Gametes have *23 chromosomes* (n): they are *haploid*, made by *meiosis*.'] },
      { title: 'Fertilisation', points: ['Sperm (n = 23) + ovum (n = 23) → zygote (2n = 46).', 'Each child receives *half* of its chromosomes from each parent: a *new*, unique combination.', 'Sex: ovum always X; sperm X or Y → XX girl, XY boy.'] },
    ],
    questions: [
      { type: 'num', prompt: 'How many chromosomes in a human sperm cell?', answer: 23 },
      { type: 'num', prompt: 'How many chromosomes in a human zygote?', answer: 46 },
      { type: 'mcq', prompt: 'Gametes are formed by…', options: ['meiosis', 'mitosis'], answer: 0 },
      { type: 'mcq', prompt: 'The sex of the baby is determined by the…', options: ['sperm', 'ovum'], answer: 0 },
      { type: 'tf', prompt: 'Brothers and sisters (not twins) have the same genetic combination.', answer: false },
      { type: 'mcq', prompt: 'A zygote with XY chromosomes develops into a…', options: ['boy', 'girl'], answer: 0 },
    ],
  },
};
