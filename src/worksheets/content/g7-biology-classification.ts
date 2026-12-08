import type { Unit } from '../types';

export const g7BiologyClassification: Unit = {
  id: 'g7-bio-classification',
  grade: 7,
  subject: 'biology',
  title: 'Classification of Living Things',
  summary: 'Sorting living things into kingdoms and groups: vertebrates, invertebrates and plants, and how to use a key.',
  lessons: [
    {
      id: 'kingdoms',
      title: 'Why We Classify: the Kingdoms',
      rules: [
        {
          title: 'Why classify?',
          points: [
            'There are millions of kinds (*species*) of living things. *Classification* means putting them into groups according to *shared features*.',
            'It helps us *identify*, *study* and *name* organisms, and see how they are related.',
            'Scientists give each species a two-part *scientific name* (genus + species), e.g. the Lebanese cedar is *Cedrus libani*.',
          ],
        },
        {
          title: 'The five kingdoms',
          points: [
            '*Animals*: multicellular, cannot make their own food, most can move from place to place.',
            '*Plants*: multicellular, green, make their own food by *photosynthesis*, cell walls of cellulose.',
            '*Fungi*: mushrooms, moulds, yeast. Cannot make their own food; feed on dead or living matter.',
            '*Protists* (protoctists): mostly unicellular with a nucleus, e.g. amoeba, paramecium.',
            '*Bacteria* (monera): tiny unicellular organisms with *no nucleus*.',
          ],
          tip: 'A mushroom is *not* a plant: it has no chlorophyll and cannot make its own food. It is a fungus.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'What does "classification" mean?', options: ['Counting living things', 'Putting living things into groups according to shared features', 'Drawing living things', 'Keeping animals in a zoo'], answer: 1 },
        { type: 'sort', prompt: 'Which kingdom does each organism belong to?', groups: ['Animals', 'Plants', 'Fungi'], items: [['Eagle', 0], ['Cedar tree', 1], ['Mushroom', 2], ['Goat', 0], ['Wheat', 1], ['Bread mould', 2]] },
        { type: 'tf', prompt: 'A mushroom is a plant because it grows in the soil.', answer: false, explain: 'Mushrooms have no chlorophyll and cannot make their own food: they belong to the fungi.' },
        { type: 'match', prompt: 'Match each kingdom with its feature.', pairs: [['Plants', 'Make their own food by photosynthesis'], ['Bacteria', 'Unicellular with no nucleus'], ['Fungi', 'Feed on dead or living matter; include yeast'], ['Animals', 'Multicellular and eat other organisms']] },
        { type: 'fill', prompt: 'The scientific name of the Lebanese cedar is Cedrus ___.', answers: ['libani'] },
        { type: 'mcq', prompt: 'Amoeba is a unicellular organism with a nucleus. Which kingdom is it in?', options: ['Bacteria', 'Protists', 'Plants', 'Fungi'], answer: 1 },
      ],
    },
    {
      id: 'vertebrates',
      title: 'Vertebrates and Their Five Classes',
      rules: [
        {
          title: 'What is a vertebrate?',
          points: ['*Vertebrates* are animals with a *backbone* (vertebral column) and an internal skeleton.'],
        },
        {
          title: 'The five classes',
          points: [
            '*Fish*: wet scales, *gills*, fins; lay eggs in water. e.g. sardine, shark.',
            '*Amphibians*: moist skin without scales; lay eggs in water; young (tadpoles) breathe with gills, adults with lungs. e.g. frog, toad.',
            '*Reptiles*: dry, scaly skin; lungs; lay eggs with a leathery shell on land. e.g. snake, lizard, sea turtle.',
            '*Birds*: *feathers*, beak, wings; lay eggs with a hard shell. e.g. eagle, penguin.',
            '*Mammals*: *hair or fur*; feed young on *milk*; most give birth to live young. e.g. human, goat, bat, dolphin.',
          ],
          tip: 'Whales and dolphins live in the sea but are *mammals*: they breathe air with lungs and feed their young on milk. A bat flies but is a mammal too.',
        },
        {
          title: 'Body temperature',
          points: ['Birds and mammals keep a *constant* body temperature (warm-blooded).', 'Fish, amphibians and reptiles have a body temperature that *changes with the surroundings* (cold-blooded).'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Sort each animal into its class.', groups: ['Fish', 'Reptiles', 'Mammals'], items: [['Shark', 0], ['Snake', 1], ['Dolphin', 2], ['Sardine', 0], ['Lizard', 1], ['Bat', 2]] },
        { type: 'match', prompt: 'Match each class with its body covering.', pairs: [['Birds', 'Feathers'], ['Mammals', 'Hair or fur'], ['Reptiles', 'Dry scales'], ['Amphibians', 'Moist skin without scales']] },
        { type: 'mcq', prompt: 'Which feature is found ONLY in mammals?', options: ['Laying eggs', 'Feeding young on milk', 'Breathing with lungs', 'Having a backbone'], answer: 1 },
        { type: 'tf', prompt: 'A whale is a fish because it lives in the sea.', answer: false, explain: 'A whale breathes with lungs and feeds its young on milk: it is a mammal.' },
        { type: 'mcq', prompt: 'A young animal lives in water and breathes with gills; the adult lives on land and breathes with lungs. Which class is it?', options: ['Fish', 'Amphibians', 'Reptiles', 'Birds'], answer: 1 },
        { type: 'fill', prompt: 'Animals with a backbone are called ___.', answers: ['vertebrates', 'vertebrate'] },
        { type: 'mcq', prompt: 'Which group is warm-blooded?', options: ['Fish and amphibians', 'Reptiles and birds', 'Birds and mammals', 'Amphibians and reptiles'], answer: 2 },
      ],
    },
    {
      id: 'invertebrates',
      title: 'Invertebrates',
      rules: [
        {
          title: 'Animals without a backbone',
          points: ['*Invertebrates* have *no backbone*. Most animal species on Earth are invertebrates.'],
        },
        {
          title: 'Arthropods',
          points: [
            'Arthropods have *jointed legs*, a *segmented* body and a hard outer skeleton (*exoskeleton*).',
            '*Insects*: *6 legs*, *3 body parts* (head, thorax, abdomen), 1 pair of antennae, usually wings. e.g. bee, ant, butterfly.',
            '*Arachnids*: *8 legs*, *2 body parts*, *no antennae*. e.g. spider, scorpion.',
            '*Crustaceans*: often *10 legs*, *2 pairs of antennae*, hard shell; most live in water. e.g. crab, shrimp, lobster.',
          ],
          tip: 'A spider is *not* an insect: count the legs. 8 legs → arachnid.',
        },
        {
          title: 'Molluscs and worms',
          points: [
            '*Molluscs*: *soft, unsegmented body*, often protected by a *shell*. e.g. snail, mussel, octopus.',
            '*Worms*: long, soft body with *no legs*. e.g. earthworm (segmented body).',
          ],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Sort these arthropods.', groups: ['Insects', 'Arachnids', 'Crustaceans'], items: [['Bee', 0], ['Spider', 1], ['Crab', 2], ['Butterfly', 0], ['Scorpion', 1], ['Shrimp', 2]] },
        { type: 'num', prompt: 'How many legs does an insect have?', answer: 6 },
        { type: 'num', prompt: 'How many legs does a spider have?', answer: 8 },
        { type: 'mcq', prompt: 'Which feature do ALL arthropods share?', options: ['Wings', 'Jointed legs', 'A shell made of calcium', 'Eight legs'], answer: 1 },
        { type: 'match', prompt: 'Match each animal with its group.', pairs: [['Snail', 'Mollusc'], ['Earthworm', 'Worm'], ['Ant', 'Insect'], ['Lobster', 'Crustacean']] },
        { type: 'tf', prompt: 'A spider is an insect.', answer: false, explain: 'A spider has 8 legs, 2 body parts and no antennae: it is an arachnid.' },
        { type: 'mcq', prompt: 'An animal has a soft body, no legs and a shell. It is probably a…', options: ['crustacean', 'mollusc', 'insect', 'reptile'], answer: 1 },
      ],
    },
    {
      id: 'plant-groups',
      title: 'Classifying Plants',
      rules: [
        {
          title: 'Flowering plants',
          points: [
            '*Flowering plants* produce *flowers*; their seeds are made inside a *fruit*.',
            'They have roots, stems and leaves with veins. e.g. olive tree, wheat, rose, orange tree.',
          ],
        },
        {
          title: 'Non-flowering plants',
          points: [
            '*Conifers*: no flowers; seeds are made in *cones*, not inside fruits; usually needle-like leaves. e.g. *cedar*, pine, cypress.',
            '*Ferns*: roots, stems and leaves (*fronds*); no seeds: they reproduce by *spores* (brown dots under the fronds).',
            '*Mosses*: small plants with *no true roots* (only thin threads); reproduce by *spores*; live in *damp, shady* places.',
          ],
          tip: 'Spores are not seeds. Ferns and mosses never make seeds; conifers make seeds but no flowers or fruits.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Flowering or non-flowering plant?', groups: ['Flowering', 'Non-flowering'], items: [['Olive tree', 0], ['Fern', 1], ['Rose', 0], ['Moss', 1], ['Wheat', 0], ['Cedar', 1]] },
        { type: 'mcq', prompt: 'Ferns and mosses reproduce using…', options: ['seeds', 'spores', 'fruits', 'cones'], answer: 1 },
        { type: 'mcq', prompt: 'Where are the seeds of a cedar tree made?', options: ['In fruits', 'In flowers', 'In cones', 'In spores'], answer: 2, explain: 'Cedars are conifers: they have no flowers or fruits; their seeds develop in cones.' },
        { type: 'match', prompt: 'Match each plant group with its feature.', pairs: [['Mosses', 'No true roots; damp places'], ['Ferns', 'Fronds with spores underneath'], ['Conifers', 'Seeds in cones'], ['Flowering plants', 'Seeds inside fruits']] },
        { type: 'tf', prompt: 'Mosses usually grow in dry, sunny places.', answer: false, explain: 'Mosses have no true roots and need water to reproduce, so they live in damp, shady places.' },
        { type: 'fill', prompt: 'The leaves of a fern are called ___.', answers: ['fronds', 'frond'] },
      ],
    },
    {
      id: 'dichotomous-key',
      title: 'Using a Dichotomous Key',
      rules: [
        {
          title: 'What is a dichotomous key?',
          points: [
            'A *dichotomous key* helps you *identify* an organism. "Dichotomous" means *dividing into two*.',
            'At each step you choose between *two statements*. Each choice leads to another step or to a *name*.',
            'Use features you can *observe* (number of legs, wings or not, shell or not), not size or colour, which can vary.',
          ],
        },
        {
          title: 'Example key',
          figure: 'g7-bio-example-key',
          points: [
            '1a. Has legs → go to 2. 1b. Has no legs → *earthworm*.',
            '2a. Has 6 legs → go to 3. 2b. Has 8 legs → *spider*.',
            '3a. Has wings → *bee*. 3b. Has no wings → *ant*.',
          ],
          examples: ['An animal with 6 legs and no wings: 1a → 2a → 3b → *ant*.'],
          tip: 'Always start at step 1 and read *both* statements before choosing.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Use the example key: an animal has 8 legs. What is it?', figure: 'g7-bio-example-key', options: ['Bee', 'Ant', 'Spider', 'Earthworm'], answer: 2 },
        { type: 'mcq', prompt: 'Use the example key: an animal has 6 legs and wings. What is it?', figure: 'g7-bio-example-key', options: ['Bee', 'Ant', 'Spider', 'Earthworm'], answer: 0 },
        { type: 'order', prompt: 'Using the example key, put the steps for identifying an ant in order.', figure: 'g7-bio-example-key', items: ['1a. Has legs', '2a. Has 6 legs', '3b. Has no wings', 'Name: ant'] },
        { type: 'fill', prompt: 'At each step of a dichotomous key you choose between ___ statements. (write a number word)', answers: ['two', '2'] },
        { type: 'tf', prompt: 'Colour is usually the best feature to use in a key.', answer: false, explain: 'Colour can vary between individuals; observable features such as the number of legs are more reliable.' },
        { type: 'mcq', prompt: 'Key: 1a. Has feathers → bird. 1b. Has no feathers → go to 2. 2a. Has fur → mammal. 2b. Has dry scales → reptile. A goat is…', options: ['bird', 'mammal', 'reptile', 'fish'], answer: 1 },
      ],
    },
  ],
};
