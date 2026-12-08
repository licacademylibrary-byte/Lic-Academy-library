import type { Unit } from '../types';

export const g7BiologyCell: Unit = {
  id: 'g7-bio-cell',
  grade: 7,
  subject: 'biology',
  title: 'The Cell',
  summary: 'What makes something alive, the parts of animal and plant cells, the microscope, and how cells build a whole organism.',
  lessons: [
    {
      id: 'living-things',
      title: 'Characteristics of Living Things',
      rules: [
        {
          title: 'Seven signs of life',
          points: [
            'All living things (organisms) carry out *seven life processes*. A handy way to remember them is *MRS GREN*.',
            '*Movement*: moving the body or a part of it (plants move slowly, e.g. leaves turn towards light).',
            '*Respiration*: releasing energy from food inside the cells.',
            '*Sensitivity*: detecting and responding to changes around them (light, heat, touch…).',
            '*Growth*: getting bigger and more complex over time.',
            '*Reproduction*: making new individuals of the same kind.',
            '*Excretion*: getting rid of waste made by the body (e.g. carbon dioxide, urine).',
            '*Nutrition*: taking in or making food. Animals eat food; green plants make their own food.',
          ],
        },
        {
          title: 'Living, dead or never alive?',
          points: [
            'Something is *living* only if it shows *all seven* processes during its life.',
            'A *dead* thing was alive once (a dry leaf, a piece of wood).',
            'A *non-living* thing was never alive (a stone, water, a car).',
          ],
          examples: ['A car moves and uses fuel, but it does not grow or reproduce → *not living*.', 'A cedar tree grows, makes its food, reproduces with seeds… → *living*.'],
          tip: 'One sign alone is not enough: fire "grows" and "moves", and crystals "grow", but they are not alive.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each life process with its meaning.', pairs: [['Nutrition', 'Taking in or making food'], ['Excretion', 'Getting rid of body waste'], ['Sensitivity', 'Responding to changes'], ['Reproduction', 'Making new individuals'], ['Respiration', 'Releasing energy from food']] },
        { type: 'sort', prompt: 'Living or non-living?', groups: ['Living', 'Non-living'], items: [['Mushroom', 0], ['Robot', 1], ['Cat', 0], ['Stone', 1], ['Olive tree', 0], ['Fire', 1]] },
        { type: 'mcq', prompt: 'A car moves and uses energy. Why is it NOT a living thing?', options: ['It is too big', 'It cannot grow or reproduce', 'It makes noise', 'It is made of metal'], answer: 1, explain: 'A living thing must carry out all seven life processes; a car does not grow or reproduce.' },
        { type: 'tf', prompt: 'Plants are living things even though they cannot walk.', answer: true, explain: 'Plants move slowly (leaves turn towards light, roots grow down) and show all the other life processes.' },
        { type: 'fill', prompt: 'The life process of releasing energy from food inside cells is called ___.', answers: ['respiration'] },
        { type: 'mcq', prompt: 'Lina pulls her hand away from a hot pan. Which life process is this?', options: ['Growth', 'Excretion', 'Sensitivity', 'Nutrition'], answer: 2 },
      ],
    },
    {
      id: 'animal-cell',
      title: 'The Animal Cell',
      rules: [
        {
          title: 'The cell: the unit of life',
          points: [
            'All living things are made of *cells*. A cell is the *smallest unit of life*.',
            'Most cells are too small to see with the naked eye; we use a *microscope*.',
          ],
        },
        {
          title: 'Three main parts',
          points: [
            '*Cell membrane*: a thin layer around the cell. It *controls what enters and leaves* the cell.',
            '*Cytoplasm*: a jelly-like substance where most *chemical reactions* of the cell take place.',
            '*Nucleus*: contains the genetic material; it *controls the activities* of the cell.',
          ],
          examples: ['Cheek cells (scraped gently from inside the mouth) are animal cells: each one shows a membrane, cytoplasm and a nucleus.'],
          tip: 'Animal cells have *no cell wall*: only a thin, flexible membrane, so their shape is often irregular.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each part of an animal cell with its role.', pairs: [['Cell membrane', 'Controls what enters and leaves'], ['Cytoplasm', 'Where chemical reactions happen'], ['Nucleus', 'Controls the activities of the cell']] },
        { type: 'mcq', prompt: 'Which part is NOT found in an animal cell?', options: ['Nucleus', 'Cell wall', 'Cytoplasm', 'Cell membrane'], answer: 1 },
        { type: 'fill', prompt: 'The smallest unit of life is the ___.', answers: ['cell'] },
        { type: 'tf', prompt: 'The nucleus controls the activities of the cell.', answer: true },
        { type: 'mcq', prompt: 'What is the jelly-like substance inside the cell called?', options: ['Cytoplasm', 'Nucleus', 'Membrane', 'Vacuole'], answer: 0 },
        { type: 'tf', prompt: 'Most cells can easily be seen with the naked eye.', answer: false, explain: 'Most cells are tiny (a few hundredths of a millimetre); we need a microscope to see them.' },
      ],
    },
    {
      id: 'plant-cell',
      title: 'The Plant Cell',
      rules: [
        {
          title: 'Parts shared with animal cells',
          points: ['A plant cell also has a *cell membrane*, *cytoplasm* and a *nucleus*, with the same roles.'],
        },
        {
          title: 'Parts found only in plant cells',
          points: [
            '*Cell wall*: a rigid layer made of *cellulose* outside the membrane. It gives the cell a *fixed shape* and support.',
            '*Large permanent vacuole*: a big space filled with *cell sap* (water, sugars, salts). It keeps the cell firm.',
            '*Chloroplasts*: green parts containing *chlorophyll*; they carry out *photosynthesis* (making food using light).',
          ],
          tip: 'Not every plant cell has chloroplasts: root cells are underground, get no light and have none.',
        },
        {
          title: 'Comparing the two',
          points: ['Animal cell: membrane, cytoplasm, nucleus; irregular shape; small vacuoles (if any).', 'Plant cell: all of these *plus* cell wall, large vacuole and (often) chloroplasts; regular, box-like shape.'],
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of this plant cell.', figure: 'g7-bio-plant-cell', labels: ['Cell wall', 'Cell membrane', 'Cytoplasm', 'Nucleus', 'Vacuole', 'Chloroplast'], extra: ['Cheek', 'Villus'] },
        { type: 'sort', prompt: 'Where is each part found?', groups: ['Plant cells only', 'Both plant and animal cells'], items: [['Cell wall', 0], ['Nucleus', 1], ['Chloroplasts', 0], ['Cytoplasm', 1], ['Large permanent vacuole', 0], ['Cell membrane', 1]] },
        { type: 'mcq', prompt: 'Which part of a plant cell carries out photosynthesis?', options: ['Vacuole', 'Chloroplast', 'Cell wall', 'Nucleus'], answer: 1 },
        { type: 'fill', prompt: 'The cell wall of a plant cell is made of ___.', answers: ['cellulose'] },
        { type: 'tf', prompt: 'All plant cells contain chloroplasts.', answer: false, explain: 'Cells that get no light, such as root cells, have no chloroplasts.' },
        { type: 'mcq', prompt: 'What gives a plant cell its fixed, box-like shape?', options: ['The cell membrane', 'The nucleus', 'The cell wall', 'The cytoplasm'], answer: 2 },
      ],
    },
    {
      id: 'microscope',
      title: 'Using a Microscope',
      rules: [
        {
          title: 'Parts of the light microscope',
          points: [
            '*Eyepiece*: the lens you look through.',
            '*Objective lenses*: lenses close to the slide (often ×4, ×10, ×40).',
            '*Stage*: where the slide is placed (held by clips).',
            '*Lamp or mirror*: sends light up through the specimen.',
            '*Coarse and fine focus knobs*: move the lenses or stage to make the image sharp.',
          ],
        },
        {
          title: 'Magnification',
          points: ['*Total magnification = eyepiece magnification × objective magnification*.'],
          examples: ['Eyepiece ×10, objective ×40 → 10 × 40 = *×400*.', 'Eyepiece ×10, objective ×4 → 10 × 4 = *×40*.'],
          tip: 'Multiply the two numbers; do not add them. ×10 and ×40 gives ×400, not ×50.',
        },
        {
          title: 'Preparing and viewing an onion slide',
          points: [
            'Peel a thin layer of onion skin and place it flat on a slide.',
            'Add a drop of *iodine* (a stain) so the nucleus shows clearly.',
            'Lower a *coverslip* gently to avoid air bubbles.',
            'Start with the *lowest-power* objective, focus, then change to a higher power.',
          ],
        },
      ],
      questions: [
        { type: 'num', prompt: 'Eyepiece ×10, objective ×40. What is the total magnification? (write the number only)', answer: 400, explain: '10 × 40 = 400.' },
        { type: 'num', prompt: 'Eyepiece ×5, objective ×10. What is the total magnification? (write the number only)', answer: 50 },
        { type: 'num', prompt: 'Total magnification is ×100 and the eyepiece is ×10. What is the objective magnification? (number only)', answer: 10, explain: '100 ÷ 10 = 10.' },
        { type: 'match', prompt: 'Match each microscope part with its job.', pairs: [['Eyepiece', 'The lens you look through'], ['Stage', 'Holds the slide'], ['Lamp', 'Sends light through the specimen'], ['Fine focus knob', 'Makes the image sharp']] },
        { type: 'order', prompt: 'Put the steps for viewing onion cells in order.', items: ['Place a thin layer of onion skin on a slide', 'Add a drop of iodine stain', 'Lower a coverslip gently', 'Focus with the lowest-power objective', 'Change to a higher-power objective'] },
        { type: 'mcq', prompt: 'Why is iodine added to the onion skin?', options: ['To kill germs', 'To stain the cell parts so they are easier to see', 'To make the cells grow', 'To stick the coverslip'], answer: 1 },
        { type: 'tf', prompt: 'You should start with the highest-power objective lens.', answer: false, explain: 'Start with the lowest power: it is easier to find and focus the specimen.' },
      ],
    },
    {
      id: 'organisation',
      title: 'From Cells to Organisms',
      rules: [
        {
          title: 'Unicellular and multicellular',
          points: [
            '*Unicellular* organisms are made of *one cell* only: e.g. *amoeba*, *paramecium*, *yeast*, bacteria.',
            '*Multicellular* organisms are made of *many cells*: e.g. humans, cats, oak trees, mushrooms.',
          ],
        },
        {
          title: 'Specialised cells',
          points: ['In multicellular organisms, cells are *specialised*: their shape suits their job.'],
          examples: ['*Red blood cell*: no nucleus, carries oxygen.', '*Nerve cell*: very long, carries messages.', '*Root hair cell*: long extension, absorbs water.', '*Muscle cell*: can contract to cause movement.'],
        },
        {
          title: 'Levels of organisation',
          points: [
            '*Cell* → *tissue* (a group of similar cells doing the same job) → *organ* (several tissues working together) → *system* (organs working together) → *organism*.',
          ],
          examples: ['Muscle cell → muscle tissue → heart → circulatory system → human.', 'Stomach is an *organ*; it belongs to the *digestive system*.'],
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put the levels of organisation in order, from smallest to largest.', items: ['Cell', 'Tissue', 'Organ', 'System', 'Organism'] },
        { type: 'sort', prompt: 'Unicellular or multicellular?', groups: ['Unicellular', 'Multicellular'], items: [['Amoeba', 0], ['Human', 1], ['Paramecium', 0], ['Oak tree', 1], ['Yeast', 0], ['Mushroom', 1]] },
        { type: 'match', prompt: 'Match each specialised cell with its job.', pairs: [['Red blood cell', 'Carries oxygen'], ['Nerve cell', 'Carries messages'], ['Root hair cell', 'Absorbs water'], ['Muscle cell', 'Contracts to cause movement']] },
        { type: 'mcq', prompt: 'The heart is an example of…', options: ['a cell', 'a tissue', 'an organ', 'a system'], answer: 2 },
        { type: 'fill', prompt: 'A group of similar cells doing the same job is called a ___.', answers: ['tissue'] },
        { type: 'tf', prompt: 'A unicellular organism carries out all the life processes with only one cell.', answer: true },
        { type: 'mcq', prompt: 'Which is a system?', options: ['Stomach', 'Digestive system', 'Muscle tissue', 'Red blood cell'], answer: 1 },
      ],
    },
  ],
};
