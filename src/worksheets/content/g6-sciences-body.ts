import type { Unit } from '../types';

export const g6SciencesBody: Unit = {
  id: 'g6-sci-body',
  grade: 6,
  subject: 'sciences',
  title: 'The Human Body and Health',
  summary: 'The main organs and systems, the skeleton, teeth and dental care, healthy food, hygiene and exercise.',
  lessons: [
    {
      id: 'organs-systems',
      title: 'Organs and Systems',
      rules: [
        {
          title: 'Organs',
          points: [
            'An *organ* is a part of the body that does a special job.',
            '*Brain*: controls the body. *Heart*: pumps blood. *Lungs*: take in air (breathing). *Stomach*: digests food. *Kidneys*: clean the blood and make urine.',
          ],
        },
        {
          title: 'Systems',
          points: [
            'Organs work together in *systems*.',
            '*Digestive system* (mouth, stomach, intestines): breaks down food.',
            '*Respiratory system* (nose, windpipe, lungs): breathing.',
            '*Circulatory system* (heart, blood vessels): carries blood around the body.',
            '*Nervous system* (brain, spinal cord, nerves): controls and sends messages.',
          ],
          examples: ['When you run, your nervous system controls your legs, your lungs breathe faster and your heart beats faster: the systems work *together*.'],
          tip: 'The heart is in the chest, slightly to the *left* — not on the left side of the belly.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each organ with its job.', pairs: [['Heart', 'Pumps blood'], ['Lungs', 'Take in air'], ['Brain', 'Controls the body'], ['Stomach', 'Digests food'], ['Kidneys', 'Clean the blood']] },
        { type: 'mcq', prompt: 'The heart and blood vessels belong to the…', options: ['digestive system', 'circulatory system', 'nervous system', 'respiratory system'], answer: 1 },
        { type: 'sort', prompt: 'Which system does each organ belong to?', groups: ['Digestive', 'Respiratory', 'Nervous'], items: [['Stomach', 0], ['Lungs', 1], ['Brain', 2], ['Intestines', 0], ['Windpipe', 1], ['Nerves', 2]] },
        { type: 'fill', prompt: 'A group of organs working together is called a ___.', answers: ['system'] },
        { type: 'tf', prompt: 'When you run, your heart beats faster.', answer: true },
        { type: 'mcq', prompt: 'Which organ makes urine?', options: ['The lungs', 'The heart', 'The kidneys', 'The brain'], answer: 2 },
      ],
    },
    {
      id: 'skeleton',
      title: 'The Skeleton',
      rules: [
        {
          title: 'Bones and their jobs',
          points: [
            'All the bones of the body form the *skeleton*. An adult has *206* bones.',
            'The skeleton has three jobs: it *supports* the body (gives it shape), it *protects* soft organs, and it helps us *move*.',
          ],
        },
        {
          title: 'Important bones',
          points: [
            '*Skull*: protects the *brain*.',
            '*Ribs* (rib cage): protect the *heart* and *lungs*.',
            '*Backbone* (spine): holds the body upright and protects the *spinal cord*.',
            'The longest bone is the *thigh bone* (femur).',
          ],
        },
        {
          title: 'Joints and muscles',
          points: [
            'A *joint* is a place where two bones meet (knee, elbow, shoulder).',
            '*Muscles* are attached to bones. When a muscle *contracts* (gets shorter), it *pulls* the bone and the body moves.',
          ],
          tip: 'Muscles can only *pull*, they cannot push.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each bone with the organ(s) it protects.', pairs: [['Skull', 'Brain'], ['Ribs', 'Heart and lungs'], ['Backbone', 'Spinal cord']] },
        { type: 'num', prompt: 'How many bones are there in the skeleton of an adult?', answer: 206 },
        { type: 'mcq', prompt: 'Which of these is NOT a job of the skeleton?', options: ['Supporting the body', 'Protecting organs', 'Digesting food', 'Helping us move'], answer: 2 },
        { type: 'fill', prompt: 'A place where two bones meet is called a ___.', answers: ['joint'] },
        { type: 'tf', prompt: 'Muscles move bones by pulling them.', answer: true },
        { type: 'mcq', prompt: 'Which is the longest bone in the body?', options: ['The skull', 'A rib', 'The thigh bone (femur)', 'A finger bone'], answer: 2 },
      ],
    },
    {
      id: 'teeth',
      title: 'Teeth and Dental Care',
      rules: [
        {
          title: 'Types of teeth',
          points: [
            '*Incisors* (front): *cut* food. *Canines* (pointed): *tear* food. *Premolars* and *molars* (back, wide): *crush and grind* food.',
            'Children have *20 milk teeth*. They fall out and are replaced by *32 permanent teeth* in an adult.',
          ],
        },
        {
          title: 'Inside a tooth',
          points: [
            'The *crown* is above the gum; the *root* is fixed in the jaw bone.',
            '*Enamel*: the hard white outer layer (the hardest material in the body).',
            '*Dentine*: the layer under the enamel. *Pulp*: the soft centre with nerves and blood vessels.',
          ],
        },
        {
          title: 'Tooth decay and care',
          points: [
            'Bacteria in the mouth feed on *sugar* and make an *acid* that attacks the enamel: this makes a hole (*cavity*).',
            'Brush your teeth *twice a day* for 2 minutes with *fluoride toothpaste*, eat fewer sweets and fizzy drinks, and visit the *dentist* regularly.',
          ],
          tip: 'When the decay reaches the pulp, it hurts, because the pulp contains *nerves*.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of this tooth.', figure: 'g6-sci-tooth', labels: ['Enamel', 'Dentine', 'Pulp', 'Gum'], extra: ['Molar', 'Muscle'] },
        { type: 'match', prompt: 'Match each type of tooth with its job.', pairs: [['Incisors', 'Cut food'], ['Canines', 'Tear food'], ['Molars', 'Crush and grind food']] },
        { type: 'num', prompt: 'How many permanent teeth does an adult have?', answer: 32 },
        { type: 'mcq', prompt: 'What attacks the enamel and causes tooth decay?', options: ['Water', 'Acid made by bacteria from sugar', 'Milk', 'Fluoride'], answer: 1, explain: 'Bacteria feed on sugar and make acid. Fluoride makes enamel stronger.' },
        { type: 'tf', prompt: 'You should brush your teeth twice a day.', answer: true },
        { type: 'mcq', prompt: 'Which part of the tooth contains nerves and blood vessels?', options: ['The enamel', 'The pulp', 'The crown surface', 'The gum'], answer: 1 },
        { type: 'sort', prompt: 'Good or bad for your teeth?', groups: ['Good', 'Bad'], items: [['Brushing with fluoride toothpaste', 0], ['Sweets between meals', 1], ['Visiting the dentist', 0], ['Fizzy drinks every day', 1], ['Drinking water', 0]] },
      ],
    },
    {
      id: 'healthy-food',
      title: 'Healthy Food',
      rules: [
        {
          title: 'Food groups',
          points: [
            '*Carbohydrates* (bread, rice, potatoes, burghul): give *energy*.',
            '*Proteins* (meat, fish, eggs, lentils, chickpeas): help us *grow* and repair the body.',
            '*Fats* (oil, butter, nuts): give energy and keep us warm. Eat them in small amounts.',
            '*Vitamins and minerals* (fruit, vegetables, milk): keep us *healthy* and protect us from illness. Milk gives *calcium* for strong bones and teeth.',
          ],
        },
        {
          title: 'A balanced diet',
          points: [
            'A *balanced diet* contains all the food groups in the right amounts, plus *water* and *fibre* (from vegetables, fruit and whole grains).',
            'Too much sugar, fat or salt can cause tooth decay, overweight and illness.',
          ],
          examples: ['Tabbouleh, lentils with rice (mjaddara) and fresh fruit make a healthy Lebanese meal.'],
          tip: 'Eating only one kind of food, even a healthy one, is *not* a balanced diet.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Which food group is each food mainly rich in?', groups: ['Carbohydrates', 'Proteins', 'Vitamins'], items: [['Bread', 0], ['Eggs', 1], ['Oranges', 2], ['Rice', 0], ['Lentils', 1], ['Carrots', 2]] },
        { type: 'mcq', prompt: 'Which food group mainly helps us to grow?', options: ['Proteins', 'Fats', 'Carbohydrates', 'Sugars'], answer: 0 },
        { type: 'fill', prompt: 'A diet with all the food groups in the right amounts is a ___ diet.', answers: ['balanced'] },
        { type: 'tf', prompt: 'Eating only bread every day is a balanced diet.', answer: false, explain: 'Bread gives energy, but a balanced diet needs proteins, vitamins, minerals and water too.' },
        { type: 'mcq', prompt: 'Which mineral in milk helps make strong bones and teeth?', options: ['Iron', 'Calcium', 'Salt', 'Sugar'], answer: 1 },
        { type: 'match', prompt: 'Match each food with its main role.', pairs: [['Potatoes', 'Energy'], ['Fish', 'Growth and repair'], ['Fresh fruit', 'Protection from illness']] },
      ],
    },
    {
      id: 'hygiene-exercise',
      title: 'Hygiene, Exercise and Rest',
      rules: [
        {
          title: 'Hygiene',
          points: [
            '*Microbes* (germs) are tiny living things that can make us ill. They spread through dirty hands, coughs, sneezes and dirty food.',
            'Wash your hands with *soap and water* (at least 20 seconds) before eating and after using the toilet.',
            'Cough or sneeze into a tissue or your elbow, take a shower regularly, and wash fruit and vegetables before eating them.',
          ],
        },
        {
          title: 'Exercise and sleep',
          points: [
            'Children should be active (running, swimming, playing football…) for about *one hour every day*.',
            'Exercise makes the *heart*, *lungs*, *muscles* and *bones* stronger.',
            'Children need about *9 to 11 hours* of sleep each night so that the body can rest and grow.',
          ],
          tip: 'Water alone does not remove germs well: you need *soap*.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Healthy habit or unhealthy habit?', groups: ['Healthy', 'Unhealthy'], items: [['Washing hands before eating', 0], ['Sleeping 5 hours a night', 1], ['Playing outside every day', 0], ['Sneezing into your hands then touching food', 1], ['Washing fruit before eating', 0], ['Never doing any sport or active play', 1]] },
        { type: 'mcq', prompt: 'When should you wash your hands?', options: ['Only when they look dirty', 'Before eating and after using the toilet', 'Once a week', 'Only after sport'], answer: 1 },
        { type: 'tf', prompt: 'Microbes are tiny living things that can make us ill.', answer: true },
        { type: 'num', prompt: 'For about how many hours a day should children be active?', answer: 1, unit: 'h' },
        { type: 'mcq', prompt: 'Which is the best way to sneeze?', options: ['Into your hands', 'Into a tissue or your elbow', 'Towards a friend', 'Over the food'], answer: 1 },
        { type: 'fill', prompt: 'To remove germs, wash your hands with water and ___.', answers: ['soap'] },
      ],
    },
  ],
};
