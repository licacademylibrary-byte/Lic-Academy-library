import type { Unit } from '../types';

export const g7Biology: Unit = {
  id: 'g7-bio-digestion',
  grade: 7,
  subject: 'biology',
  title: 'Human Nutrition and Digestion',
  summary: 'How food is broken down, absorbed into the blood, and why a balanced diet matters.',
  lessons: [
    {
      id: 'digestive-system',
      title: 'The Digestive System',
      rules: [
        {
          title: 'The digestive tube',
          points: [
            'Food travels through one long tube: *mouth → pharynx → oesophagus → stomach → small intestine → large intestine → rectum → anus*.',
            'In an adult the whole tube is about *8–9 metres* long.',
          ],
        },
        {
          title: 'The digestive glands',
          points: [
            '*Salivary glands* make saliva (in the mouth).',
            'The *liver* makes bile, stored in the *gall bladder*.',
            'The *pancreas* makes pancreatic juice.',
            'Glands in the walls of the stomach and small intestine make gastric and intestinal juices.',
          ],
          tip: 'Food passes *through* the tube, never through the liver or pancreas: these glands pour their juices into the tube.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered organs of the digestive system.', figure: 'digestive', labels: ['Mouth', 'Oesophagus', 'Liver', 'Stomach', 'Pancreas', 'Small intestine', 'Large intestine'], extra: ['Heart', 'Lung'] },
        { type: 'order', prompt: 'Put the organs in the order food passes through them.', items: ['Mouth', 'Pharynx', 'Oesophagus', 'Stomach', 'Small intestine', 'Large intestine', 'Anus'] },
        { type: 'mcq', prompt: 'Which organ does food NOT pass through?', options: ['Stomach', 'Oesophagus', 'Liver', 'Small intestine'], answer: 2, explain: 'The liver is a gland; it sends bile into the small intestine.' },
        { type: 'match', prompt: 'Match each gland with its secretion.', pairs: [['Salivary glands', 'Saliva'], ['Liver', 'Bile'], ['Pancreas', 'Pancreatic juice'], ['Stomach wall', 'Gastric juice']] },
        { type: 'tf', prompt: 'The small intestine is shorter than the large intestine.', answer: false, explain: 'The small intestine (about 6–7 m) is much longer; it is “small” because it is narrower.' },
        { type: 'mcq', prompt: 'Where is bile stored?', options: ['In the pancreas', 'In the gall bladder', 'In the stomach', 'In the mouth'], answer: 1 },
      ],
    },
    {
      id: 'mechanical-chemical',
      title: 'Mechanical and Chemical Digestion',
      rules: [
        {
          title: 'Mechanical digestion',
          points: [
            'Food is *cut, crushed and mixed* into smaller pieces. Its chemical nature does not change.',
            'Teeth: *incisors* cut, *canines* tear, *premolars and molars* crush and grind.',
            'The tongue mixes food with saliva; the stomach *churns* food with its muscles.',
          ],
        },
        {
          title: 'Chemical digestion',
          points: [
            'Large food molecules are changed into *small, simple molecules* by *digestive juices* containing enzymes.',
            'Starch → *glucose*; proteins → *amino acids*; lipids (fats) → *fatty acids and glycerol*.',
          ],
          examples: ['Chewing bread for a long time makes it taste sweet: saliva changes starch into a sugar.'],
        },
        { title: 'Moving food along', points: ['Waves of muscle contraction called *peristalsis* push food along the tube.'] },
      ],
      questions: [
        { type: 'sort', prompt: 'Mechanical or chemical digestion?', groups: ['Mechanical', 'Chemical'], items: [['Molars grinding food', 0], ['Saliva changing starch into sugar', 1], ['The stomach churning food', 0], ['Proteins changed into amino acids', 1], ['Incisors cutting an apple', 0]] },
        { type: 'match', prompt: 'Match each type of tooth with its role.', pairs: [['Incisors', 'Cut'], ['Canines', 'Tear'], ['Molars', 'Crush and grind']] },
        { type: 'match', prompt: 'What does each food become after chemical digestion?', pairs: [['Starch', 'Glucose'], ['Proteins', 'Amino acids'], ['Lipids', 'Fatty acids and glycerol']] },
        { type: 'fill', prompt: 'The muscular waves that push food along the digestive tube are called ___.', answers: ['peristalsis'] },
        { type: 'mcq', prompt: 'Why does bread taste sweet after chewing it for a long time?', options: ['Teeth add sugar', 'Saliva changes starch into a sugar', 'Bread contains glucose only', 'The tongue makes sugar'], answer: 1 },
        { type: 'tf', prompt: 'Mechanical digestion changes the chemical nature of food.', answer: false, explain: 'It only breaks food into smaller pieces.' },
      ],
    },
    {
      id: 'enzymes',
      title: 'Digestive Juices and Enzymes',
      rules: [
        {
          title: 'What is an enzyme?',
          points: ['An enzyme is a *biological catalyst*: it speeds up the breakdown of food without being used up.', 'Each enzyme acts on *one type of food* (it is *specific*).', 'Enzymes work best at *body temperature (37 °C)*.'],
        },
        {
          title: 'Where each food is digested',
          points: [
            '*Mouth*: saliva (amylase) starts digesting *starch*.',
            '*Stomach*: gastric juice (pepsin, in acid) starts digesting *proteins*.',
            '*Small intestine*: pancreatic and intestinal juices finish digesting *starch, proteins and lipids*. Bile helps by breaking fats into tiny droplets.',
          ],
          tip: 'Bile is not an enzyme: it *emulsifies* fats so that enzymes can act faster.',
        },
        {
          title: 'A classic experiment',
          points: ['Tube A: starch + saliva at 37 °C. Tube B: starch + water at 37 °C.', 'After 15 minutes, add iodine: A stays *yellow-brown* (no starch left), B turns *blue-black* (starch still there).'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'At which temperature do human digestive enzymes work best?', options: ['0 °C', '20 °C', '37 °C', '100 °C'], answer: 2 },
        { type: 'mcq', prompt: 'Where does the digestion of proteins begin?', options: ['Mouth', 'Stomach', 'Large intestine', 'Oesophagus'], answer: 1 },
        { type: 'mcq', prompt: 'Where is the digestion of all foods completed?', options: ['Stomach', 'Small intestine', 'Large intestine', 'Mouth'], answer: 1 },
        { type: 'tf', prompt: 'Bile is an enzyme that digests lipids.', answer: false, explain: 'Bile has no enzyme; it breaks fats into droplets (emulsification).' },
        { type: 'mcq', prompt: 'Starch + saliva at 37 °C for 15 min, then iodine is added. The colour is…', options: ['Blue-black', 'Yellow-brown', 'Red', 'Green'], answer: 1, explain: 'No starch remains, so iodine keeps its yellow-brown colour.' },
        { type: 'fill', prompt: 'Iodine solution turns ___ in the presence of starch. (two words with a hyphen)', answers: ['blue-black', 'blue black'] },
        { type: 'match', prompt: 'Match each place with what starts or ends there.', pairs: [['Mouth', 'Starch digestion begins'], ['Stomach', 'Protein digestion begins'], ['Small intestine', 'All digestion ends']] },
      ],
    },
    {
      id: 'absorption',
      title: 'Absorption',
      rules: [
        {
          title: 'What is absorption?',
          points: ['*Absorption* is the passage of nutrients (glucose, amino acids, fatty acids, water, minerals, vitamins) from the small intestine *into the blood and lymph*.', 'It happens mainly in the *small intestine*.'],
        },
        {
          title: 'Why the small intestine is good at it',
          points: ['It is very *long* (about 6–7 m).', 'Its inner wall has folds covered with millions of *villi* (tiny finger-like projections): a huge surface area.', 'The wall of each villus is *very thin* and has many *blood capillaries*.'],
        },
        {
          title: 'The large intestine',
          points: ['Absorbs mostly *water* and some minerals.', 'What is not absorbed (fibres, waste) forms the *faeces*, eliminated through the anus (*egestion*).'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Where are most nutrients absorbed?', options: ['Stomach', 'Small intestine', 'Large intestine', 'Oesophagus'], answer: 1 },
        { type: 'fill', prompt: 'The tiny finger-like projections of the small intestine wall are called ___.', answers: ['villi', 'villus'] },
        { type: 'mcq', prompt: 'Which feature does NOT help absorption?', options: ['A thin wall', 'Many villi', 'Many blood capillaries', 'Strong teeth'], answer: 3 },
        { type: 'mcq', prompt: 'What does the large intestine mainly absorb?', options: ['Proteins', 'Water', 'Starch', 'Lipids'], answer: 1 },
        { type: 'sort', prompt: 'Can it be absorbed directly into the blood?', groups: ['Yes (small molecule)', 'No (must be digested first)'], items: [['Glucose', 0], ['Starch', 1], ['Amino acids', 0], ['Proteins', 1], ['Water', 0]] },
        { type: 'tf', prompt: 'Fibres from vegetables are absorbed into the blood.', answer: false, explain: 'Fibres are not digested; they help form the faeces.' },
      ],
    },
    {
      id: 'balanced-diet',
      title: 'A Balanced Diet',
      rules: [
        {
          title: 'The food groups',
          points: [
            '*Carbohydrates* (bread, rice, potatoes): main source of *energy*.',
            '*Lipids* (oil, butter, nuts): energy store; too much is harmful.',
            '*Proteins* (meat, fish, eggs, lentils): *growth* and repair of the body.',
            '*Vitamins and minerals* (fruit, vegetables, milk): protection and good functioning (e.g. calcium for bones, iron for blood).',
            '*Water* and *fibres*.',
          ],
        },
        {
          title: 'Balanced or unbalanced?',
          points: ['A *balanced diet* contains all food groups in the right amounts.', 'Too much sugar and fat → *obesity*, tooth decay, heart disease. Too little → *deficiency diseases*.'],
          examples: ['Lack of vitamin C → *scurvy*.', 'Lack of iron → *anaemia*.', 'Lack of calcium / vitamin D → weak bones (*rickets* in children).'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Which food group is each food richest in?', groups: ['Carbohydrates', 'Proteins', 'Lipids'], items: [['Rice', 0], ['Eggs', 1], ['Olive oil', 2], ['Bread', 0], ['Lentils', 1], ['Butter', 2]] },
        { type: 'match', prompt: 'Match each deficiency with its disease.', pairs: [['Vitamin C', 'Scurvy'], ['Iron', 'Anaemia'], ['Vitamin D / calcium', 'Rickets']] },
        { type: 'mcq', prompt: 'Which nutrient is mainly used for growth and repair?', options: ['Carbohydrates', 'Proteins', 'Lipids', 'Water'], answer: 1 },
        { type: 'mcq', prompt: 'Which meal is the most balanced?', options: ['Fries, soda and cake', 'Grilled chicken, rice, salad and an orange', 'Only fruit all day', 'Bread and butter'], answer: 1 },
        { type: 'tf', prompt: 'Eating too much sugar and fat can lead to obesity.', answer: true },
        { type: 'fill', prompt: 'The main source of energy for the body is ___. (food group)', answers: ['carbohydrates', 'carbohydrate', 'sugars'] },
      ],
    },
  ],
};
