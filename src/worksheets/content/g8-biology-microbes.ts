import type { Unit } from '../types';

export const g8BiologyMicrobes: Unit = {
  id: 'g8-bio-microbes',
  grade: 8,
  subject: 'biology',
  title: 'Microorganisms and the Body’s Defences',
  summary: 'Bacteria, viruses and fungi, how infections spread, the body’s natural defences, vaccination and antibiotics.',
  lessons: [
    {
      id: 'microorganisms',
      title: 'The World of Microorganisms',
      rules: [
        {
          title: 'What are microorganisms?',
          points: ['*Microorganisms* (microbes) are living things too small to see without a *microscope*.', 'The main groups: *bacteria*, *viruses*, *fungi* (moulds and yeasts) and *protozoa* (single-celled animal-like organisms).', 'They live everywhere: in air, water, soil, on our skin and inside our intestine.'],
        },
        {
          title: 'Useful and harmful microbes',
          points: [
            '*Useful*: bacteria turn milk into *yoghurt* and labneh; *yeast* makes bread dough rise; *decomposers* recycle dead matter in the soil; some bacteria in the intestine help digestion; the mould *Penicillium* gives the antibiotic penicillin.',
            '*Harmful*: microbes that cause disease are called *pathogens*; others spoil food.',
          ],
          tip: 'Most microbes are *harmless* or even useful; only a small number cause disease.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Useful or harmful microbe activity?', groups: ['Useful', 'Harmful'], items: [['Making yoghurt', 0], ['Causing the flu', 1], ['Making bread rise', 0], ['Spoiling fruit', 1], ['Decomposing dead leaves', 0], ['Causing food poisoning', 1]] },
        { type: 'mcq', prompt: 'Which microorganism makes bread dough rise?', options: ['A virus', 'Yeast', 'A protozoan', 'Salmonella bacteria'], answer: 1 },
        { type: 'tf', prompt: 'All microorganisms cause disease.', answer: false, explain: 'Most microbes are harmless or useful; only pathogens cause disease.' },
        { type: 'fill', prompt: 'A microbe that causes disease is called a ___.', answers: ['pathogen'] },
        { type: 'mcq', prompt: 'What do we need to see bacteria?', options: ['A microscope', 'Nothing, they are easy to see', 'A telescope', 'A thermometer'], answer: 0 },
      ],
    },
    {
      id: 'bacteria-viruses-fungi',
      title: 'Bacteria, Viruses and Fungi',
      rules: [
        {
          title: 'Bacteria',
          points: ['*Single cells* with a wall, a membrane and cytoplasm but *no true nucleus*.', 'They *reproduce very quickly* by dividing in two (as often as every 20 minutes in good conditions).', 'Diseases: *tuberculosis*, *cholera*, *tetanus*, strep throat, some food poisoning (*Salmonella*).'],
        },
        {
          title: 'Viruses',
          points: ['*Much smaller* than bacteria; they are *not cells*: just genetic material in a protein coat.', 'They can only reproduce *inside a living cell*, which they damage.', 'Diseases: *flu*, the common *cold*, *measles*, *chickenpox*, *COVID-19*, *HIV/AIDS*.'],
        },
        {
          title: 'Fungi and protozoa',
          points: ['*Fungi* are made of threads or cells with a nucleus; some cause skin infections such as *athlete’s foot*.', '*Protozoa* are single cells with a nucleus; for example, the parasite that causes *malaria* is carried by mosquitoes.'],
          examples: ['Size: virus (about 0.0001 mm) < bacterium (about 0.001 mm) < animal cell (about 0.02 mm).'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Caused by a bacterium or a virus?', groups: ['Bacterium', 'Virus'], items: [['Tuberculosis', 0], ['Flu', 1], ['Cholera', 0], ['Measles', 1], ['Tetanus', 0], ['Chickenpox', 1]] },
        { type: 'mcq', prompt: 'Which statement about viruses is correct?', options: ['They are larger than bacteria', 'They can only reproduce inside living cells', 'They have a nucleus and cytoplasm', 'They make bread rise'], answer: 1 },
        { type: 'order', prompt: 'Order from smallest to largest.', items: ['Virus', 'Bacterium', 'Human cheek cell', 'Grain of sand'] },
        { type: 'tf', prompt: 'Bacteria have a true nucleus.', answer: false, explain: 'Bacteria have genetic material but no true nucleus surrounded by a membrane.' },
        { type: 'match', prompt: 'Match each disease with the type of microbe.', pairs: [['Athlete’s foot', 'Fungus'], ['Malaria', 'Protozoan'], ['COVID-19', 'Virus'], ['Strep throat', 'Bacterium']] },
        { type: 'num', prompt: 'A bacterium divides into two every 20 minutes. Starting with 1 bacterium, how many are there after 1 hour?', answer: 8, explain: '1 hour = 3 divisions: 1 → 2 → 4 → 8.' },
      ],
    },
    {
      id: 'transmission',
      title: 'How Infections Spread',
      rules: [
        {
          title: 'Ways of transmission',
          points: [
            '*Air (droplets)*: coughs and sneezes spread flu, colds, tuberculosis, COVID-19.',
            '*Contaminated water and food*: cholera, typhoid, food poisoning.',
            '*Direct contact* (touching people or objects): skin infections, colds by dirty hands.',
            '*Blood*: HIV and hepatitis B through shared needles or unsafe blood.',
            '*Animals (vectors)*: mosquitoes carry malaria; rabies through the bite of an infected dog.',
          ],
        },
        {
          title: 'Breaking the chain',
          points: ['*Wash hands* with soap; cough or sneeze into a tissue or your elbow.', 'Drink *clean* (boiled or treated) water; cook food well.', 'Never share needles, razors or toothbrushes.', 'Clean wounds and cover them; get rid of standing water where mosquitoes breed.'],
          tip: 'The *incubation period* is the time between infection and the first symptoms; a person can already spread the disease during it.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each disease with how it usually spreads.', pairs: [['Flu', 'Droplets in the air'], ['Cholera', 'Contaminated water'], ['Malaria', 'Mosquito bites'], ['HIV', 'Infected blood']] },
        { type: 'mcq', prompt: 'Lina has a cold. What is the best way to protect her classmates?', options: ['Share her water bottle', 'Sneeze into a tissue or her elbow and wash her hands', 'Shake hands with everyone', 'Cough into her hands and touch the door handle'], answer: 1 },
        { type: 'tf', prompt: 'A person can spread a disease before feeling sick.', answer: true, explain: 'During the incubation period the microbes are already multiplying and can be passed on.' },
        { type: 'sort', prompt: 'Which way of transmission does each action block?', groups: ['Air', 'Water and food', 'Blood'], items: [['Wearing a mask', 0], ['Boiling drinking water', 1], ['Never sharing needles', 2], ['Cooking meat well', 1], ['Sneezing into a tissue', 0]] },
        { type: 'fill', prompt: 'Animals such as mosquitoes that carry microbes from one person to another are called ___.', answers: ['vectors', 'vector', 'carriers'] },
        { type: 'mcq', prompt: 'Why should we empty buckets of standing water near the house?', options: ['Mosquitoes breed there', 'It makes the air dry', 'Water attracts viruses from the air', 'It causes food poisoning'], answer: 0 },
      ],
    },
    {
      id: 'body-defences',
      title: 'The Body’s Defences',
      rules: [
        {
          title: 'First line: barriers',
          points: ['*Skin*: a tough barrier; a cut lets microbes in.', '*Mucus* and tiny hairs (*cilia*) in the airways trap microbes and move them out.', '*Stomach acid* kills most microbes in food; *tears* and saliva contain substances that kill bacteria.', '*Blood clotting* quickly closes a wound.'],
        },
        {
          title: 'Second line: phagocytosis',
          points: ['If microbes get in, the area becomes red, warm, swollen and painful: *inflammation*.', 'Some white blood cells, the *phagocytes*, surround and *digest* the microbes: *phagocytosis*.', 'This response is *non-specific*: it acts against any microbe.'],
        },
        {
          title: 'Third line: antibodies',
          points: ['Other white blood cells, *lymphocytes*, make *antibodies*: proteins that stick to one *specific* microbe (its *antigen*) and neutralise it.', '*Memory cells* remember the microbe: if it returns, antibodies are made *faster* and in larger amounts, so we do not get ill. We are *immune*.'],
          tip: 'Antibodies against measles do *not* protect against flu: each antibody is *specific* to one antigen.',
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put the lines of defence in order, from the first one a microbe meets.', items: ['Skin and mucus', 'Inflammation and phagocytosis', 'Antibodies made by lymphocytes'] },
        { type: 'match', prompt: 'Match each defence with how it works.', pairs: [['Skin', 'Physical barrier'], ['Stomach acid', 'Kills microbes in food'], ['Phagocyte', 'Engulfs and digests microbes'], ['Lymphocyte', 'Makes antibodies']] },
        { type: 'mcq', prompt: 'Antibodies are made by…', options: ['red blood cells', 'lymphocytes', 'platelets', 'stomach cells'], answer: 1 },
        { type: 'tf', prompt: 'An antibody against the measles virus also destroys the flu virus.', answer: false, explain: 'Antibodies are specific: each one acts against one antigen only.' },
        { type: 'sort', prompt: 'Specific or non-specific defence?', groups: ['Non-specific', 'Specific'], items: [['Skin', 0], ['Phagocytosis', 0], ['Antibodies', 1], ['Stomach acid', 0], ['Memory cells', 1]] },
        { type: 'fill', prompt: 'The process in which a white blood cell engulfs and digests a microbe is called ___.', answers: ['phagocytosis'] },
        { type: 'mcq', prompt: 'Karim had chickenpox as a child. Why doesn’t he catch it again?', options: ['The virus no longer exists', 'His memory cells quickly make the right antibodies', 'His skin became thicker', 'He has more red blood cells'], answer: 1 },
      ],
    },
    {
      id: 'vaccines-antibiotics',
      title: 'Vaccination and Antibiotics',
      rules: [
        {
          title: 'Vaccination',
          points: ['A *vaccine* contains *dead* or *weakened* microbes, or harmless parts of them.', 'The body makes antibodies and *memory cells* *without* getting the disease: vaccination *prevents* disease.', 'Some vaccines need *booster* doses. When most people are vaccinated, the disease cannot spread easily; this also protects babies and sick people.'],
          examples: ['Edward Jenner made the first vaccine (against smallpox) in 1796. Smallpox has now disappeared from the world.', 'Louis Pasteur made a vaccine against *rabies* in 1885.', 'Children in Lebanon are vaccinated against measles, polio, tetanus, hepatitis B and others.'],
        },
        {
          title: 'Antibiotics',
          points: ['*Antibiotics* are medicines that *kill bacteria* or stop them multiplying. The first, *penicillin*, was discovered by Alexander *Fleming* in 1928 from a mould.', 'Antibiotics do *not* work against *viruses* (colds, flu).', 'Misusing antibiotics lets *resistant bacteria* survive and multiply.'],
          tip: 'Take antibiotics *only* when a doctor prescribes them, and *finish* the whole course even if you feel better.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A vaccine contains…', options: ['antibiotics', 'dead or weakened microbes, or parts of them', 'red blood cells', 'vitamins'], answer: 1 },
        { type: 'tf', prompt: 'Antibiotics cure the flu.', answer: false, explain: 'Flu is caused by a virus; antibiotics only act on bacteria.' },
        { type: 'sort', prompt: 'Vaccine or antibiotic?', groups: ['Vaccine', 'Antibiotic'], items: [['Given before the disease to prevent it', 0], ['Kills bacteria in a sick person', 1], ['Makes the body produce memory cells', 0], ['Penicillin', 1], ['Jenner and smallpox', 0]] },
        { type: 'mcq', prompt: 'Rami feels better after 3 days of a 7-day antibiotic course. What should he do?', options: ['Stop taking it', 'Finish the whole course', 'Give the rest to his sister', 'Take double the dose to finish faster'], answer: 1, explain: 'Stopping early can leave the strongest bacteria alive, and they may become resistant.' },
        { type: 'match', prompt: 'Match each scientist with the discovery.', pairs: [['Edward Jenner', 'First vaccine (smallpox)'], ['Alexander Fleming', 'Penicillin'], ['Louis Pasteur', 'Rabies vaccine']] },
        { type: 'fill', prompt: 'Bacteria that are no longer killed by an antibiotic are called ___ bacteria.', answers: ['resistant', 'antibiotic-resistant'] },
      ],
    },
  ],
};
