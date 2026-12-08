import type { Unit } from '../types';

export const g8BiologyExcretion: Unit = {
  id: 'g8-bio-excretion',
  grade: 8,
  subject: 'biology',
  title: 'Excretion',
  summary: 'How the body removes its wastes: the urinary system, the kidney and the nephron, urine and sweat, and keeping the kidneys healthy.',
  lessons: [
    {
      id: 'what-is-excretion',
      title: 'What Is Excretion?',
      rules: [
        {
          title: 'Wastes of the cells',
          points: ['The activity of the cells produces *wastes* that are toxic if they build up.', '*Carbon dioxide* comes from cellular respiration.', '*Urea* is made in the *liver* from the breakdown of extra *proteins*.'],
        },
        {
          title: 'Excretory organs',
          points: ['*Excretion* is the removal of the wastes made by the body’s cells.', '*Lungs*: remove carbon dioxide (and some water vapour).', '*Kidneys*: remove urea, extra water and salts as *urine*.', '*Skin*: removes water, salts and a little urea as *sweat*.'],
        },
        {
          title: 'Excretion is not egestion',
          points: ['*Egestion* is getting rid of *undigested food* (faeces) through the anus.', 'Faeces never entered the cells, so their removal is *not* excretion.'],
          tip: 'Blood carries the wastes from the cells to the excretory organs.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each excretory organ with what it removes.', pairs: [['Lungs', 'Carbon dioxide'], ['Kidneys', 'Urine'], ['Skin', 'Sweat']] },
        { type: 'mcq', prompt: 'In which organ is urea made?', options: ['Kidney', 'Liver', 'Bladder', 'Lungs'], answer: 1 },
        { type: 'tf', prompt: 'Getting rid of faeces is an example of excretion.', answer: false, explain: 'Faeces are undigested food that never entered the cells. Their removal is called egestion.' },
        { type: 'fill', prompt: 'Urea is formed from the breakdown of extra ___.', answers: ['proteins', 'protein', 'amino acids'] },
        { type: 'sort', prompt: 'Excretion or egestion?', groups: ['Excretion', 'Egestion'], items: [['Breathing out carbon dioxide', 0], ['Passing urine', 0], ['Removing faeces', 1], ['Sweating', 0]] },
        { type: 'mcq', prompt: 'What carries the wastes from the cells to the excretory organs?', options: ['The nerves', 'The blood', 'The bones', 'The stomach'], answer: 1 },
      ],
    },
    {
      id: 'urinary-system',
      title: 'The Urinary System',
      rules: [
        {
          title: 'The organs',
          points: ['Two *kidneys*, at the back of the abdomen on each side of the spine, *make urine*.', 'Two *ureters* carry urine from the kidneys to the *bladder*.', 'The *bladder* is a muscular bag that *stores* urine.', 'The *urethra* carries urine out of the body.'],
          figure: 'g8-bio-urinary-system',
        },
        {
          title: 'Blood supply',
          points: ['The *renal artery* brings blood full of wastes to each kidney.', 'The *renal vein* takes cleaned blood away from the kidney.', 'About a quarter of the blood pumped by the heart passes through the kidneys each minute.'],
          tip: 'Don’t mix up *ureter* (kidney → bladder, two of them) and *urethra* (bladder → outside, only one).',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of the urinary system.', figure: 'g8-bio-urinary-system', labels: ['Kidney', 'Ureter', 'Bladder', 'Urethra'], extra: ['Liver', 'Renal vein'] },
        { type: 'order', prompt: 'Put the organs in the order urine passes through them.', items: ['Kidney', 'Ureter', 'Bladder', 'Urethra'] },
        { type: 'mcq', prompt: 'Which organ stores urine?', options: ['Kidney', 'Ureter', 'Bladder', 'Urethra'], answer: 2 },
        { type: 'mcq', prompt: 'In the figure, which number shows the tube that carries urine out of the body?', figure: 'g8-bio-urinary-system', options: ['1', '2', '3', '4'], answer: 3 },
        { type: 'tf', prompt: 'The renal vein carries blood that has been cleaned by the kidney.', answer: true },
        { type: 'num', prompt: 'How many ureters does a human body have?', answer: 2 },
      ],
    },
    {
      id: 'kidney-nephron',
      title: 'The Kidney and the Nephron',
      rules: [
        {
          title: 'Inside the kidney',
          points: ['A kidney cut lengthways shows an outer *cortex*, an inner *medulla* and a central *pelvis* that collects urine into the ureter.', 'Each kidney contains about *one million nephrons*: tiny tubes that make urine.'],
        },
        {
          title: 'How a nephron makes urine',
          points: [
            '*1. Filtration*: blood pressure pushes water, glucose, salts and urea out of the blood capillaries (the *glomerulus*) into the nephron. Blood cells and proteins are too big and *stay in the blood*.',
            '*2. Reabsorption*: useful substances (*all the glucose*, most of the *water* and some salts) go back into the blood.',
            '*3.* What is left (water, urea, extra salts) is *urine*; it flows to the pelvis and the ureter.',
          ],
          examples: ['The kidneys filter about 180 L of liquid a day but make only about 1.5 L of urine: about 99 % of the water is reabsorbed.'],
          tip: 'Glucose is filtered but normally *all* of it is reabsorbed, so healthy urine contains *no glucose*.',
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put the steps of urine formation in order.', items: ['Blood enters the kidney by the renal artery', 'Filtration in the glomerulus', 'Reabsorption of glucose and water', 'Urine collects in the pelvis', 'Urine leaves by the ureter'] },
        { type: 'mcq', prompt: 'Which of these normally stays in the blood and is NOT filtered?', options: ['Urea', 'Water', 'Red blood cells', 'Glucose'], answer: 2, explain: 'Blood cells and large proteins are too big to pass through the filter.' },
        { type: 'tf', prompt: 'The urine of a healthy person contains glucose.', answer: false, explain: 'Glucose is filtered, but all of it is normally reabsorbed into the blood.' },
        { type: 'fill', prompt: 'The tiny tubes that make urine in the kidney are called ___.', answers: ['nephrons', 'nephron'] },
        { type: 'sort', prompt: 'After filtration, is it reabsorbed into the blood or does it stay in the urine?', groups: ['Mostly reabsorbed', 'Stays in urine'], items: [['Glucose', 0], ['Most of the water', 0], ['Urea', 1], ['Extra salts', 1]] },
        { type: 'num', prompt: 'The kidneys filter 180 L a day and 1.5 L leaves as urine. How many litres are reabsorbed?', answer: 178.5, unit: 'L', explain: '180 − 1.5 = 178.5 L.' },
      ],
    },
    {
      id: 'urine-sweat',
      title: 'Urine and Sweat',
      rules: [
        {
          title: 'Urine',
          points: ['An adult makes about *1.5 L* of urine a day.', 'Urine is about *95 % water*, with *urea*, *mineral salts* and other wastes.', 'Pale yellow urine means you drink enough; *dark* urine often means you need more water.'],
          tip: 'Doctors test urine: *glucose* in the urine can be a sign of *diabetes*; *proteins* or *blood* can be a sign of kidney disease.',
        },
        {
          title: 'Sweat and the skin',
          points: ['*Sweat glands* in the skin make *sweat*: water, salts and a little urea.', 'When sweat *evaporates* it *cools* the body: sweating helps keep the body at about *37 °C*.', 'On hot days or during sport we sweat more and make *less urine*.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'About what percentage of urine is water?', answer: 95, unit: '%' },
        { type: 'mcq', prompt: 'On a very hot day in Saida, Rami sweats a lot. What happens to the amount of urine he makes?', options: ['It increases', 'It decreases', 'It stays exactly the same', 'He stops making urine'], answer: 1, explain: 'He loses a lot of water as sweat, so the kidneys reabsorb more water and make less urine.' },
        { type: 'tf', prompt: 'The evaporation of sweat cools the body.', answer: true },
        { type: 'sort', prompt: 'Kidneys or skin?', groups: ['Kidneys', 'Skin'], items: [['Make urine', 0], ['Make sweat', 1], ['Contain nephrons', 0], ['Contain sweat glands', 1], ['Help cool the body', 1], ['Remove most of the urea', 0]] },
        { type: 'mcq', prompt: 'A urine test shows glucose. This may be a sign of…', options: ['diabetes', 'a cold', 'a broken bone', 'drinking a lot of water'], answer: 0 },
        { type: 'fill', prompt: 'Sweat is made by the sweat ___ in the skin.', answers: ['glands', 'gland'] },
      ],
    },
    {
      id: 'kidney-health',
      title: 'Keeping the Kidneys Healthy',
      rules: [
        {
          title: 'Kidney problems',
          points: ['*Kidney stones*: hard crystals of salts that can block the ureter and cause strong pain.', '*Urinary infection*: microbes in the bladder or kidneys (burning when passing urine, fever).', '*Kidney failure*: the kidneys stop cleaning the blood; wastes and water build up.'],
        },
        {
          title: 'Treating kidney failure',
          points: ['*Dialysis*: a machine filters the patient’s blood, usually 3 times a week for several hours.', '*Kidney transplant*: a healthy kidney from a donor is placed in the patient. A person can live normally with *one* healthy kidney.'],
        },
        {
          title: 'Healthy habits',
          points: ['*Drink enough water* (about 1.5–2 L a day, more in summer).', 'Eat *less salt*; avoid too many soft drinks.', 'Don’t hold urine for a long time; keep good hygiene.', 'Control blood pressure and blood sugar; don’t take medicines without a doctor.'],
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each term with its meaning.', pairs: [['Kidney stone', 'Hard crystals of salts'], ['Dialysis', 'A machine filters the blood'], ['Transplant', 'A donor’s kidney is given to a patient'], ['Urinary infection', 'Microbes in the bladder or kidney']] },
        { type: 'sort', prompt: 'Good or bad for the kidneys?', groups: ['Good', 'Bad'], items: [['Drinking enough water', 0], ['Eating very salty food every day', 1], ['Holding urine for hours', 1], ['Checking blood pressure', 0], ['Taking medicines without advice', 1]] },
        { type: 'tf', prompt: 'A person can live a normal life with only one healthy kidney.', answer: true },
        { type: 'mcq', prompt: 'A patient whose kidneys have stopped working can be kept alive by…', options: ['a plaster cast', 'dialysis', 'vitamin C', 'a pacemaker'], answer: 1 },
        { type: 'mcq', prompt: 'Which habit best helps prevent kidney stones?', options: ['Drinking plenty of water', 'Eating more salt', 'Drinking less water', 'Sleeping more'], answer: 0 },
        { type: 'fill', prompt: 'In kidney failure, ___ such as urea build up in the blood.', answers: ['wastes', 'waste', 'waste products'] },
      ],
    },
  ],
};
