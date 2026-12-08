import type { Unit } from '../types';

export const g9BiologyHormones: Unit = {
  id: 'g9-bio-hormones',
  grade: 9,
  subject: 'biology',
  title: 'Hormones and the Endocrine System',
  summary: 'Endocrine glands and hormones, how insulin controls blood sugar, diabetes, adrenaline, and growth and thyroid hormones.',
  lessons: [
    {
      id: 'glands',
      title: 'Glands and Hormones',
      rules: [
        {
          title: 'What is a hormone?',
          points: ['A *hormone* is a chemical messenger made by an *endocrine gland*.', 'Endocrine glands release their hormones *directly into the blood*, which carries them all over the body.', 'Each hormone acts only on its *target organs*.'],
        },
        {
          title: 'The main endocrine glands',
          points: ['*Pituitary gland* (under the brain): the "master gland"; it controls other glands and makes *growth hormone*.', '*Thyroid* (in the neck): makes *thyroxine*.', '*Pancreas* (behind the stomach): makes *insulin* and *glucagon*.', '*Adrenal glands* (on top of the kidneys): make *adrenaline*.', '*Ovaries* and *testes*: make the sex hormones.'],
        },
        {
          title: 'Nerves and hormones compared',
          points: ['Nervous messages are *electrical*, very *fast* and *short-lived*.', 'Hormonal messages are *chemical*, *slower* and *longer-lasting*.'],
          tip: 'Hormones travel in the *blood*, not along nerves.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each gland with the hormone it makes.', pairs: [['Pancreas', 'Insulin'], ['Adrenal glands', 'Adrenaline'], ['Thyroid', 'Thyroxine'], ['Pituitary gland', 'Growth hormone']] },
        { type: 'mcq', prompt: 'Which gland is called the "master gland"?', options: ['The thyroid', 'The pituitary gland', 'The pancreas', 'The adrenal gland'], answer: 1 },
        { type: 'sort', prompt: 'Nervous message or hormonal message?', groups: ['Nervous', 'Hormonal'], items: [['Electrical signal', 0], ['Carried by the blood', 1], ['Very fast', 0], ['Effect lasts a long time', 1], ['Travels along neurones', 0]] },
        { type: 'mcq', prompt: 'Where are the adrenal glands?', options: ['In the neck', 'Under the brain', 'On top of the kidneys', 'Behind the eyes'], answer: 2 },
        { type: 'tf', prompt: 'Endocrine glands release their hormones directly into the blood.', answer: true },
        { type: 'fill', prompt: 'The organ on which a hormone acts is called its ___ organ.', answers: ['target'] },
      ],
    },
    {
      id: 'blood-sugar',
      title: 'Insulin and Blood Sugar',
      rules: [
        {
          title: 'A stable blood sugar level',
          points: ['Cells need *glucose* for energy, so the blood glucose level must stay about *1 g/L*.', 'After a meal the level *rises*; after exercise or a long time without food it *falls*.', 'The *pancreas* detects the level and corrects it with two hormones.'],
        },
        {
          title: 'Insulin and glucagon',
          points: ['Too much glucose → the pancreas releases *insulin* → cells take in glucose and the *liver* stores it as *glycogen* → the level *falls*.', 'Too little glucose → the pancreas releases *glucagon* → the liver changes glycogen back into glucose → the level *rises*.'],
          examples: ['Lina eats a plate of knafeh: her blood glucose rises to 1.5 g/L, insulin is released, and an hour later it is back near 1 g/L.'],
          tip: '*Insulin* lowers blood sugar. *Glucagon* raises it. Glycogen is the stored form, not a hormone.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which organ makes insulin?', options: ['The liver', 'The pancreas', 'The kidney', 'The stomach'], answer: 1 },
        { type: 'mcq', prompt: 'What is the effect of insulin?', options: ['It raises blood glucose', 'It lowers blood glucose', 'It makes the heart beat faster', 'It digests proteins'], answer: 1 },
        { type: 'order', prompt: 'Put the events after a sweet meal in order.', items: ['Blood glucose rises', 'The pancreas releases insulin', 'The liver stores glucose as glycogen', 'Blood glucose returns to about 1 g/L'] },
        { type: 'num', prompt: 'After lunch, Karim’s blood glucose is 1.6 g/L. How many g/L above the normal level of 1 g/L is it?', answer: 0.6, unit: 'g/L' },
        { type: 'tf', prompt: 'Glucagon is released when blood glucose is too low.', answer: true },
        { type: 'fill', prompt: 'The liver stores extra glucose in the form of ___.', answers: ['glycogen'] },
      ],
    },
    {
      id: 'diabetes',
      title: 'Diabetes',
      rules: [
        {
          title: 'What is diabetes?',
          points: ['*Diabetes* is a disease in which the blood glucose level stays *too high*.', 'A fasting level of *1.26 g/L or more* (on two tests) means diabetes.', 'Signs: great *thirst*, passing *a lot of urine*, *tiredness*, weight loss, and *glucose in the urine*.'],
        },
        {
          title: 'Two types',
          points: ['*Type 1*: the pancreas makes *no insulin*. It often starts in childhood. Treatment: *insulin injections* every day.', '*Type 2*: the body makes insulin but the cells *do not respond well* to it. Linked to *overweight*, lack of exercise and family history. Treatment: healthy diet, exercise, medicines, sometimes insulin.'],
          examples: ['Rami, 12, has type 1 diabetes: he checks his glucose and injects insulin before meals.'],
        },
        {
          title: 'Prevention and emergencies',
          points: ['Type 2 can often be *prevented*: balanced diet, less sugar and fast food, daily physical activity, a healthy weight.', 'If a diabetic person injects too much insulin, glucose falls too low (*hypoglycaemia*): shaking, sweating, confusion. Give them *sugar* (juice, a sweet) at once.'],
          tip: 'Insulin is given by *injection*, not as a tablet: it is a protein and would be digested in the stomach.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Type 1 or type 2 diabetes?', groups: ['Type 1', 'Type 2'], items: [['The pancreas makes no insulin', 0], ['Cells do not respond well to insulin', 1], ['Often starts in childhood', 0], ['Strongly linked to overweight', 1], ['Always needs insulin injections', 0]] },
        { type: 'mcq', prompt: 'Which is a sign of diabetes?', options: ['Glucose in the urine', 'Very low thirst', 'A slow heartbeat only', 'Short sight'], answer: 0 },
        { type: 'num', prompt: 'The diabetes limit is 1.26 g/L. Salma’s fasting glucose is 0.95 g/L. By how many g/L is she below the limit?', answer: 0.31, unit: 'g/L' },
        { type: 'mcq', prompt: 'A diabetic classmate is shaking and sweating after injecting insulin and skipping lunch. What should you give first?', options: ['More insulin', 'A glass of fruit juice', 'A glass of water only', 'Nothing; let him sleep'], answer: 1, explain: 'This is hypoglycaemia (blood glucose too low): sugar raises the level quickly. Then call an adult.' },
        { type: 'tf', prompt: 'Type 2 diabetes can often be prevented by a healthy diet and exercise.', answer: true },
        { type: 'tf', prompt: 'Insulin can be swallowed as a tablet.', answer: false, explain: 'Insulin is a protein; it would be digested in the stomach, so it is injected.' },
      ],
    },
    {
      id: 'adrenaline',
      title: 'Adrenaline',
      rules: [
        {
          title: 'The "fight or flight" hormone',
          points: ['In danger, fear or excitement, the *adrenal glands* release *adrenaline* within seconds.', 'It prepares the body to *fight or run away*.'],
        },
        {
          title: 'Effects of adrenaline',
          points: ['The *heart beats faster* and stronger.', '*Breathing* becomes faster and deeper.', 'The liver releases *glucose* into the blood.', 'More blood goes to the *muscles*, less to the gut.', 'The *pupils widen*.'],
          examples: ['A dog suddenly barks and runs at Karim: his heart races and he sprints away. More glucose and oxygen reach his muscles.'],
          tip: 'All these effects send more *glucose and oxygen* to the muscles so they can release more energy.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which glands make adrenaline?', options: ['The adrenal glands', 'The thyroid', 'The pancreas', 'The ovaries'], answer: 0 },
        { type: 'sort', prompt: 'What does adrenaline do?', groups: ['Increases', 'Decreases'], items: [['Heart rate', 0], ['Breathing rate', 0], ['Blood glucose', 0], ['Blood flow to the gut', 1], ['Size of the pupils', 0]] },
        { type: 'mcq', prompt: 'Why does adrenaline raise the blood glucose level?', options: ['To store fat', 'To give the muscles more energy', 'To make us sleepy', 'To cool the body'], answer: 1 },
        { type: 'tf', prompt: 'Lina feels her heart pounding before an important exam. This can be caused by adrenaline.', answer: true },
        { type: 'fill', prompt: 'Adrenaline is called the "fight or ___" hormone.', answers: ['flight'] },
      ],
    },
    {
      id: 'growth-thyroid',
      title: 'Growth and Thyroid Hormones',
      rules: [
        {
          title: 'Growth hormone',
          points: ['Made by the *pituitary gland*, mostly during *sleep*.', 'It makes the bones and muscles grow, especially in childhood and adolescence.', '*Too little* in childhood → very short height (*dwarfism*); it can be treated with injections. *Too much* → very tall height (*gigantism*).'],
          tip: 'Teenagers who sleep enough give growth hormone the time it needs.',
        },
        {
          title: 'The thyroid and thyroxine',
          points: ['The *thyroid* gland in the neck makes *thyroxine*, which controls how fast the cells use energy (the *metabolism*).', 'The thyroid needs *iodine* from food to make thyroxine.', 'Lack of iodine → the thyroid swells: a *goitre*. Prevention: *iodised salt*, fish and seafood.'],
        },
        {
          title: 'Too much or too little thyroxine',
          points: ['*Too much*: fast heartbeat, weight loss, nervousness, feeling hot.', '*Too little*: tiredness, weight gain, feeling cold, slow thinking. In babies it can slow growth and brain development, so newborns are tested.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'When is most growth hormone released?', options: ['During meals', 'During sleep', 'During exercise only', 'During exams'], answer: 1 },
        { type: 'mcq', prompt: 'Which mineral does the thyroid need to make thyroxine?', options: ['Iron', 'Calcium', 'Iodine', 'Sodium'], answer: 2 },
        { type: 'fill', prompt: 'A swollen thyroid gland caused by lack of iodine is called a ___.', answers: ['goitre', 'goiter'] },
        { type: 'sort', prompt: 'Too much or too little thyroxine?', groups: ['Too much', 'Too little'], items: [['Weight loss', 0], ['Always feeling cold', 1], ['Fast heartbeat', 0], ['Tiredness and slow thinking', 1], ['Nervousness', 0]] },
        { type: 'match', prompt: 'Match each problem with its cause.', pairs: [['Dwarfism', 'Too little growth hormone in childhood'], ['Gigantism', 'Too much growth hormone'], ['Goitre', 'Lack of iodine']] },
        { type: 'tf', prompt: 'Using iodised salt helps to prevent goitre.', answer: true },
      ],
    },
  ],
};
