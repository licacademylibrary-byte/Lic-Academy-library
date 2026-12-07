import type { Unit } from '../types';

export const g8Biology: Unit = {
  id: 'g8-bio-respiration-circulation',
  grade: 8,
  subject: 'biology',
  title: 'Respiration and Blood Circulation',
  summary: 'The respiratory system, breathing movements, gas exchange, the heart and blood vessels, and the composition of blood.',
  lessons: [
    {
      id: 'respiratory-system',
      title: 'The Respiratory System',
      rules: [
        {
          title: 'The path of air',
          points: ['Air enters through the *nose* (or mouth), passes the *pharynx* and *larynx*, then the *trachea*.', 'The trachea divides into two *bronchi*, one for each *lung*.', 'Bronchi divide into thinner *bronchioles* that end in tiny air sacs: the *alveoli*.'],
        },
        {
          title: 'Protection',
          points: ['The nose *warms, moistens and filters* the air (hairs and mucus).', 'The trachea is kept open by *rings of cartilage*.', 'The lungs are protected by the *rib cage*; below them is a muscle, the *diaphragm*.'],
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of the respiratory system.', figure: 'respiratory', labels: ['Trachea', 'Bronchus', 'Lung', 'Diaphragm'], extra: ['Oesophagus', 'Heart'] },
        { type: 'order', prompt: 'Put the parts in the order that air passes through them.', items: ['Nose', 'Pharynx', 'Trachea', 'Bronchus', 'Bronchiole', 'Alveolus'] },
        { type: 'mcq', prompt: 'What keeps the trachea open?', options: ['Muscles only', 'Rings of cartilage', 'The diaphragm', 'Bones of the skull'], answer: 1 },
        { type: 'tf', prompt: 'Breathing through the nose filters and warms the air.', answer: true },
        { type: 'mcq', prompt: 'The tiny air sacs at the end of the bronchioles are called…', options: ['villi', 'alveoli', 'capillaries', 'bronchi'], answer: 1 },
        { type: 'fill', prompt: 'The muscle under the lungs is the ___.', answers: ['diaphragm'] },
      ],
    },
    {
      id: 'breathing',
      title: 'Breathing Movements',
      rules: [
        {
          title: 'Inhalation (inspiration)',
          points: ['The *diaphragm contracts* and moves *down*; the rib muscles lift the ribs *up and out*.', 'The volume of the chest *increases* → air rushes *in*.'],
        },
        {
          title: 'Exhalation (expiration)',
          points: ['The *diaphragm relaxes* and moves *up*; the ribs move *down and in*.', 'The volume of the chest *decreases* → air is pushed *out*.'],
          tip: 'At rest an adult breathes about *16 times per minute*; during exercise the rate increases.',
        },
        {
          title: 'Inhaled vs exhaled air',
          points: ['Exhaled air contains *less oxygen* (about 16 % instead of 21 %), *more carbon dioxide* (about 4 % instead of 0.04 %) and more water vapour.', 'Limewater turns *milky* with carbon dioxide.'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Inhalation or exhalation?', groups: ['Inhalation', 'Exhalation'], items: [['Diaphragm moves down', 0], ['Ribs move down and in', 1], ['Chest volume increases', 0], ['Air goes out', 1], ['Diaphragm contracts', 0], ['Diaphragm relaxes', 1]] },
        { type: 'mcq', prompt: 'Which gas turns limewater milky?', options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Water vapour'], answer: 2 },
        { type: 'tf', prompt: 'Exhaled air contains no oxygen at all.', answer: false, explain: 'Exhaled air still contains about 16 % oxygen.' },
        { type: 'mcq', prompt: 'During exercise, the breathing rate…', options: ['decreases', 'stays the same', 'increases', 'stops'], answer: 2 },
        { type: 'num', prompt: 'About what percentage of inhaled air is oxygen?', answer: 21, unit: '%' },
        { type: 'mcq', prompt: 'When the chest volume increases, air…', options: ['goes out', 'comes in', 'does not move', 'turns into CO₂'], answer: 1 },
      ],
    },
    {
      id: 'gas-exchange',
      title: 'Gas Exchange in the Lungs and Cells',
      rules: [
        {
          title: 'In the alveoli',
          points: ['*Oxygen* passes from the air in the alveoli into the blood of the *capillaries*.', '*Carbon dioxide* passes from the blood into the alveoli, then is exhaled.'],
        },
        {
          title: 'Why the alveoli are efficient',
          points: ['A *huge surface* (millions of alveoli, about 100 m² in total).', 'A *very thin wall* (one layer of cells).', 'A *dense network of capillaries* and a moist surface.'],
        },
        {
          title: 'Cellular respiration',
          points: ['In the cells, nutrients (glucose) react with oxygen to release *energy*.', '*Glucose + oxygen → carbon dioxide + water + energy*.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which gas goes from the alveoli into the blood?', options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Water vapour'], answer: 1 },
        { type: 'sort', prompt: 'Is this a feature that makes the alveoli efficient?', groups: ['Yes', 'No'], items: [['Very thin walls', 0], ['Large total surface', 0], ['Many capillaries', 0], ['Thick, dry walls', 1], ['Few blood vessels', 1]] },
        { type: 'fill', prompt: 'Glucose + oxygen → carbon dioxide + water + ___.', answers: ['energy'] },
        { type: 'tf', prompt: 'Cellular respiration takes place in every living cell of the body.', answer: true },
        { type: 'mcq', prompt: 'Gas exchange in the lungs happens between the alveoli and the…', options: ['arteries of the arm', 'capillaries', 'bronchi', 'trachea'], answer: 1 },
      ],
    },
    {
      id: 'heart-vessels',
      title: 'The Heart and Blood Vessels',
      rules: [
        {
          title: 'The heart',
          points: ['A muscular pump with *4 chambers*: 2 *atria* (top) and 2 *ventricles* (bottom).', 'The *right* side pumps *deoxygenated* blood to the lungs; the *left* side pumps *oxygenated* blood to the body.', '*Valves* prevent the blood from flowing backwards.'],
        },
        {
          title: 'Blood vessels',
          points: ['*Arteries* carry blood *away* from the heart (thick, elastic walls, high pressure).', '*Veins* carry blood *back to* the heart (thinner walls, valves).', '*Capillaries* are tiny vessels where exchanges with the cells take place.'],
        },
        {
          title: 'Double circulation',
          points: ['*Pulmonary circulation*: heart → lungs → heart.', '*Systemic circulation*: heart → body organs → heart.'],
          tip: 'The pulse you feel at the wrist is the beating of an *artery*.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'How many chambers does the human heart have?', answer: 4 },
        { type: 'match', prompt: 'Match each vessel with its role.', pairs: [['Artery', 'Carries blood away from the heart'], ['Vein', 'Brings blood back to the heart'], ['Capillary', 'Exchanges with the cells']] },
        { type: 'mcq', prompt: 'Which side of the heart pumps oxygen-rich blood to the body?', options: ['Right side', 'Left side', 'Both sides equally', 'Neither'], answer: 1 },
        { type: 'mcq', prompt: 'What stops blood flowing backwards in the heart?', options: ['Valves', 'Alveoli', 'Capillaries', 'Platelets'], answer: 0 },
        { type: 'order', prompt: 'Pulmonary circulation: put the steps in order.', items: ['Right ventricle', 'Pulmonary artery', 'Lungs', 'Pulmonary vein', 'Left atrium'] },
        { type: 'tf', prompt: 'Veins have thicker walls than arteries.', answer: false, explain: 'Arteries have the thicker, more elastic walls because the pressure in them is higher.' },
      ],
    },
    {
      id: 'blood',
      title: 'Blood and Its Components',
      rules: [
        {
          title: 'Composition',
          points: ['*Plasma* (about 55 %): a yellowish liquid that carries nutrients, CO₂, waste and hormones.', '*Red blood cells*: contain *haemoglobin* and carry *oxygen*.', '*White blood cells*: *defend* the body against microbes.', '*Platelets*: help the blood to *clot* and stop bleeding.'],
        },
        {
          title: 'Healthy heart and blood',
          points: ['Regular *exercise*, a balanced diet with little fat and salt, and *not smoking* protect the heart and vessels.', 'Fat deposits can narrow arteries and lead to heart attacks.'],
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each component with its role.', pairs: [['Red blood cells', 'Carry oxygen'], ['White blood cells', 'Fight microbes'], ['Platelets', 'Help blood clot'], ['Plasma', 'Carries nutrients and waste']] },
        { type: 'mcq', prompt: 'Which substance in red blood cells carries oxygen?', options: ['Insulin', 'Haemoglobin', 'Plasma', 'Bile'], answer: 1 },
        { type: 'tf', prompt: 'Plasma is the liquid part of the blood.', answer: true },
        { type: 'sort', prompt: 'Good or bad for the heart?', groups: ['Good for the heart', 'Bad for the heart'], items: [['Regular exercise', 0], ['Smoking', 1], ['Too much salt', 1], ['Fruit and vegetables', 0], ['Fatty fast food every day', 1]] },
        { type: 'mcq', prompt: 'You cut your finger and the bleeding stops after a while. This is thanks to…', options: ['red blood cells', 'platelets', 'plasma', 'alveoli'], answer: 1 },
      ],
    },
  ],
};
