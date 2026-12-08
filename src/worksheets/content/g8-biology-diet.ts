import type { Unit } from '../types';

export const g8BiologyDiet: Unit = {
  id: 'g8-bio-diet',
  grade: 8,
  subject: 'biology',
  title: 'Food and a Balanced Diet',
  summary: 'Nutrients and how to test for them, food groups, the energy in food and our daily needs, deficiency diseases, and food hygiene.',
  lessons: [
    {
      id: 'nutrients',
      title: 'Nutrients and Food Tests',
      rules: [
        {
          title: 'The nutrients',
          points: [
            'Foods contain *nutrients*: substances the body uses for energy, growth and good health.',
            '*Organic* nutrients: *carbohydrates* (sugars and starch), *lipids* (fats and oils), *proteins* and *vitamins*.',
            '*Mineral* nutrients: *water* and *mineral salts* (calcium, iron, iodine…).',
            '*Fibres* (from plants) are not digested but help food move through the intestine.',
          ],
        },
        {
          title: 'Roles of the nutrients',
          points: ['*Energy*: carbohydrates and lipids.', '*Building* (growth and repair): proteins, and calcium for bones and teeth.', '*Protection* and good functioning: vitamins and mineral salts.'],
        },
        {
          title: 'Food tests',
          points: [
            '*Starch*: iodine solution turns *blue-black*.',
            '*Glucose*: Fehling’s (or Benedict’s) solution gives a *brick-red* precipitate when heated.',
            '*Lipids*: leave a *translucent* (grease) spot on paper.',
            '*Proteins*: the biuret test gives a *violet* colour.',
          ],
          examples: ['A drop of iodine on bread → blue-black → bread contains starch.', 'Rubbing a walnut on paper → translucent spot → walnuts contain lipids.'],
          tip: 'Iodine detects *starch*, not glucose. Glucose needs Fehling’s or Benedict’s solution and heating.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each nutrient with the test that shows it.', pairs: [['Starch', 'Iodine turns blue-black'], ['Glucose', 'Brick-red precipitate with Fehling’s'], ['Lipids', 'Translucent spot on paper'], ['Proteins', 'Violet colour with biuret']] },
        { type: 'sort', prompt: 'Organic or mineral nutrient?', groups: ['Organic', 'Mineral'], items: [['Proteins', 0], ['Water', 1], ['Starch', 0], ['Calcium', 1], ['Vitamins', 0], ['Iron', 1]] },
        { type: 'mcq', prompt: 'Lina puts iodine solution on a slice of potato and it turns blue-black. The potato contains…', options: ['glucose', 'starch', 'proteins', 'lipids'], answer: 1 },
        { type: 'tf', prompt: 'Iodine solution is used to test for glucose.', answer: false, explain: 'Iodine tests for starch. Glucose is tested with Fehling’s or Benedict’s solution and heat.' },
        { type: 'mcq', prompt: 'Which nutrients are used mainly for growth and repair of the body?', options: ['Lipids', 'Proteins', 'Fibres', 'Sugars'], answer: 1 },
        { type: 'fill', prompt: 'Fats and oils leave a ___ spot on paper.', answers: ['translucent', 'grease', 'greasy'] },
      ],
    },
    {
      id: 'food-groups',
      title: 'Food Groups and a Balanced Meal',
      rules: [
        {
          title: 'The five food groups',
          points: [
            '*Cereals and starchy foods* (bread, rice, burghul, potatoes): energy.',
            '*Fruit and vegetables*: vitamins, mineral salts, fibres and water.',
            '*Milk and dairy* (milk, labneh, cheese, yoghurt): calcium and proteins.',
            '*Meat, fish, eggs and legumes* (lentils, chickpeas, beans): proteins and iron.',
            '*Fats and sugars* (oil, butter, sweets): energy; eat only a little.',
          ],
        },
        {
          title: 'A balanced meal',
          points: ['A *balanced meal* includes several food groups in the right amounts.', 'Eat *fruit and vegetables* at every meal, and drink *water* rather than soft drinks.', 'The traditional *Mediterranean diet* (olive oil, vegetables, legumes, fish, fruit) is considered very healthy.'],
          examples: ['Mujaddara (lentils + rice) with salad and yoghurt covers four food groups.', 'Chips with a soft drink: mostly fats and sugars → unbalanced.'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Put each food in its food group.', groups: ['Cereals and starchy foods', 'Milk and dairy', 'Meat, fish, eggs and legumes'], items: [['Burghul', 0], ['Labneh', 1], ['Chickpeas', 2], ['Pita bread', 0], ['Cheese', 1], ['Grilled fish', 2]] },
        { type: 'mcq', prompt: 'Which food group should we eat the LEAST of?', options: ['Fruit and vegetables', 'Fats and sugars', 'Cereals and starchy foods', 'Milk and dairy'], answer: 1 },
        { type: 'mcq', prompt: 'Which breakfast is the most balanced?', options: ['A croissant and a soft drink', 'Labneh sandwich, a cucumber, an apple and water', 'Two chocolate bars', 'Only a cup of coffee'], answer: 1 },
        { type: 'tf', prompt: 'Legumes such as lentils and beans are a good source of proteins.', answer: true },
        { type: 'match', prompt: 'Match each food group with what it mainly gives us.', pairs: [['Milk and dairy', 'Calcium'], ['Fruit and vegetables', 'Vitamins and fibres'], ['Cereals and starchy foods', 'Energy (starch)'], ['Meat and legumes', 'Proteins and iron']] },
        { type: 'fill', prompt: 'Milk, cheese and yoghurt are rich in ___, which builds strong bones.', answers: ['calcium'] },
      ],
    },
    {
      id: 'energy-needs',
      title: 'Energy in Food and Our Needs',
      rules: [
        {
          title: 'Energy content of nutrients',
          points: ['Energy is measured in *kilojoules (kJ)* (or kilocalories on some labels).', '1 g of *carbohydrate* gives about *17 kJ*; 1 g of *protein* about *17 kJ*; 1 g of *lipid* about *38 kJ*.', 'Lipids give more than *twice* as much energy as the same mass of carbohydrates.'],
          examples: ['20 g of sugar → 20 × 17 = *340 kJ*.', '10 g of oil → 10 × 38 = *380 kJ*.'],
        },
        {
          title: 'Daily energy needs',
          points: ['Energy needs depend on *age*, *sex*, *body size* and *physical activity*.', 'Teenagers need a lot of energy because they are *growing*; an athlete needs more than an office worker.', 'Even at rest the body uses energy (heartbeat, breathing, body temperature).'],
        },
        {
          title: 'Energy balance',
          points: ['Energy taken in > energy used → the extra is stored as *fat* → weight gain.', 'Energy taken in < energy used → the body uses its reserves → weight loss.'],
          tip: 'Water, vitamins and mineral salts give *no energy*, but they are still essential.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A snack contains 15 g of lipids. Using 38 kJ per gram, how much energy do these lipids give?', answer: 570, unit: 'kJ', explain: '15 × 38 = 570 kJ.' },
        { type: 'num', prompt: 'A glass of juice contains 25 g of sugar. Using 17 kJ per gram, how much energy is that?', answer: 425, unit: 'kJ', explain: '25 × 17 = 425 kJ.' },
        { type: 'mcq', prompt: 'Which nutrient gives the most energy per gram?', options: ['Carbohydrates', 'Proteins', 'Lipids', 'Vitamins'], answer: 2 },
        { type: 'mcq', prompt: 'Who needs the most energy per day?', options: ['A 70-year-old man resting at home', 'A 16-year-old football player', 'A 5-year-old child', 'A man who sleeps all day'], answer: 1 },
        { type: 'tf', prompt: 'Vitamins are an important source of energy.', answer: false, explain: 'Vitamins give no energy; they help the body work properly.' },
        { type: 'sort', prompt: 'What happens to body mass if this continues for weeks?', groups: ['Mass increases', 'Mass decreases'], items: [['Eating more energy than you use', 0], ['Using more energy than you eat', 1], ['Many sweets and no exercise', 0], ['Very long walks without eating more', 1]] },
      ],
    },
    {
      id: 'diet-diseases',
      title: 'Deficiency and Excess Diseases',
      rules: [
        {
          title: 'Deficiency diseases (too little)',
          points: ['*Vitamin C* → *scurvy* (bleeding gums, slow healing).', '*Vitamin D* or *calcium* → *rickets* (soft, bent bones in children).', '*Iron* → *anaemia* (tiredness, pale skin).', '*Iodine* → *goitre* (swollen thyroid gland in the neck).', '*Vitamin A* → poor vision in dim light (*night blindness*).', '*Proteins* → *kwashiorkor* in young children (swollen belly, poor growth).'],
        },
        {
          title: 'Excess diseases (too much)',
          points: ['Too much energy (fat, sugar) → *obesity*.', 'Too much *sugar* → tooth decay and a higher risk of *diabetes*.', 'Too much *salt* → high blood pressure; too much *animal fat* → blocked arteries and heart disease.'],
          tip: 'Iodised salt and fish help prevent goitre; sunlight on the skin helps the body make vitamin D.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each lack with the disease it causes.', pairs: [['Iodine', 'Goitre'], ['Iron', 'Anaemia'], ['Vitamin A', 'Night blindness'], ['Proteins', 'Kwashiorkor']] },
        { type: 'mcq', prompt: 'Karim’s gums bleed and his cuts heal slowly. He eats almost no fruit or vegetables. Which vitamin is he probably missing?', options: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'], answer: 1 },
        { type: 'sort', prompt: 'Deficiency (too little) or excess (too much)?', groups: ['Deficiency', 'Excess'], items: [['Rickets', 0], ['Obesity', 1], ['Anaemia', 0], ['High blood pressure from salt', 1], ['Goitre', 0], ['Tooth decay from sweets', 1]] },
        { type: 'tf', prompt: 'Rickets is caused by a lack of vitamin D or calcium.', answer: true },
        { type: 'fill', prompt: 'Eating far more energy than you use for a long time can lead to ___.', answers: ['obesity', 'being overweight'] },
        { type: 'mcq', prompt: 'Which food helps prevent goitre?', options: ['Iodised salt and fish', 'Sugar', 'White bread', 'Butter'], answer: 0 },
      ],
    },
    {
      id: 'food-hygiene',
      title: 'Food Hygiene and Preservation',
      rules: [
        {
          title: 'Why food goes bad',
          points: ['*Microorganisms* (bacteria, moulds) grow on food when it is *warm*, *moist* and left in the *air*.', 'Spoiled food can cause *food poisoning* (vomiting, diarrhoea, fever).'],
        },
        {
          title: 'Hygiene rules',
          points: ['*Wash your hands* with soap before cooking and eating.', '*Wash* fruit and vegetables with clean water.', '*Cook* meat, chicken and eggs well; keep raw meat away from ready-to-eat food.', 'Check the *expiry date* and keep food *covered*.'],
        },
        {
          title: 'Preserving food',
          points: ['*Cold* slows microbes: refrigerator (about 4 °C) and freezer (about −18 °C).', '*Heat* kills microbes: boiling, pasteurising milk, sterilising cans.', '*Removing water* (drying figs, apricots) or adding *salt*, *sugar* or *vinegar* (pickles, jam) stops microbes growing.'],
          examples: ['Makdous and pickles are preserved with oil, salt and vinegar.', 'Dried thyme for za’atar keeps for months.'],
          tip: 'A fridge *slows* microbes down; it does not kill them. Cooked food should still be eaten within a few days.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each method with how it preserves food.', pairs: [['Freezing', 'Very low temperature slows microbes'], ['Drying figs', 'Removes the water microbes need'], ['Pasteurising milk', 'Heat kills most microbes'], ['Making jam', 'A lot of sugar stops microbes growing']] },
        { type: 'mcq', prompt: 'Microbes grow fastest on food that is…', options: ['frozen and dry', 'warm and moist', 'very salty', 'boiled and sealed in a can'], answer: 1 },
        { type: 'tf', prompt: 'A refrigerator kills all the bacteria on food.', answer: false, explain: 'Cold only slows bacteria down; they become active again when the food warms up.' },
        { type: 'sort', prompt: 'Safe or risky habit?', groups: ['Safe', 'Risky'], items: [['Washing hands before eating', 0], ['Leaving cooked rice out all day in summer', 1], ['Cooking chicken well', 0], ['Cutting salad on the board used for raw chicken', 1], ['Checking the expiry date', 0]] },
        { type: 'order', prompt: 'Put the steps of preparing a safe salad in order.', items: ['Wash your hands with soap', 'Wash the vegetables in clean water', 'Cut them on a clean board', 'Cover and keep cold until eaten'] },
        { type: 'fill', prompt: 'Vomiting and diarrhoea after eating spoiled food are signs of food ___.', answers: ['poisoning'] },
      ],
    },
  ],
};
