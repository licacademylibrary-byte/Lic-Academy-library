import type { Unit } from '../types';

export const g9BiologyChromosomes: Unit = {
  id: 'g9-bio-chromosomes',
  grade: 9,
  subject: 'biology',
  title: 'Chromosomes, DNA and Cell Division',
  summary: 'The nucleus and DNA, chromosomes and the human karyotype, genes, and how cells divide by mitosis and meiosis.',
  lessons: [
    {
      id: 'nucleus-dna',
      title: 'The Nucleus and DNA',
      rules: [
        {
          title: 'The nucleus: the control centre',
          points: ['The *nucleus* contains the *genetic information*: the instructions that control the cell and the traits of the organism.', 'A cell whose nucleus is removed cannot *divide* and soon dies.'],
          examples: ['Mature red blood cells have no nucleus: they cannot divide and live only about 120 days.'],
        },
        {
          title: 'DNA',
          points: ['The genetic information is carried by a long molecule called *DNA* (deoxyribonucleic acid).', 'DNA has the shape of a twisted ladder: a *double helix*.', 'It is built from four bases, written *A, T, C* and *G*; their *order* is the genetic code.', 'In a cell that is not dividing, DNA is spread out in the nucleus as thin threads (*chromatin*).'],
          tip: 'All the cells of one person (except gametes) carry the *same* DNA.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Where is the genetic information found in an animal cell?', options: ['In the cell membrane', 'In the nucleus', 'In the cytoplasm only', 'In the vacuole'], answer: 1 },
        { type: 'fill', prompt: 'The molecule that carries the genetic information is ___.', answers: ['DNA', 'deoxyribonucleic acid'] },
        { type: 'mcq', prompt: 'What is the shape of the DNA molecule?', options: ['A straight line', 'A double helix', 'A sphere', 'A cube'], answer: 1 },
        { type: 'tf', prompt: 'DNA is made of four different bases: A, T, C and G.', answer: true },
        { type: 'tf', prompt: 'A cell without a nucleus can still divide normally.', answer: false, explain: 'The nucleus controls cell division; without it the cell cannot divide.' },
        { type: 'mcq', prompt: 'What carries the genetic code in DNA?', options: ['The size of the cell', 'The order of the bases', 'The colour of the nucleus', 'The amount of water'], answer: 1 },
      ],
    },
    {
      id: 'chromosomes',
      title: 'Chromosomes and the Karyotype',
      rules: [
        {
          title: 'What is a chromosome?',
          points: ['When a cell is about to divide, the DNA coils up tightly into short, thick rods: *chromosomes*.', 'Before division each chromosome is *doubled*: it has two identical *chromatids* joined at a point, so it looks like an *X*.'],
        },
        {
          title: '46 chromosomes in humans',
          points: ['Each human body cell has *46 chromosomes*, in *23 pairs*.', 'In each pair, one chromosome comes from the *mother* and one from the *father*.', '22 pairs are the same in males and females; the 23rd pair are the *sex chromosomes*.', '*Gametes* (sperm and egg) have only *23 chromosomes*: one of each pair.'],
          examples: ['A *karyotype* is a photo of the chromosomes of a cell, arranged in pairs from the largest to the smallest.'],
        },
        {
          title: 'Other species',
          points: ['Every species has its own fixed number: fruit fly 8, potato 48, dog 78.', 'The number of chromosomes does *not* show how complex an organism is.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'How many chromosomes are there in a normal human body cell?', answer: 46 },
        { type: 'num', prompt: 'How many pairs of chromosomes does a human body cell have?', answer: 23 },
        { type: 'num', prompt: 'How many chromosomes are there in a human sperm cell?', answer: 23 },
        { type: 'mcq', prompt: 'In each pair of chromosomes, where does each chromosome come from?', options: ['Both come from the mother', 'Both come from the father', 'One from the mother and one from the father', 'They are made in the stomach'], answer: 2 },
        { type: 'fill', prompt: 'A photo of all the chromosomes of a cell, arranged in pairs, is called a ___.', answers: ['karyotype'] },
        { type: 'tf', prompt: 'A dog has 78 chromosomes, so it is more complex than a human.', answer: false, explain: 'The number of chromosomes has nothing to do with how complex an organism is.' },
      ],
    },
    {
      id: 'genes',
      title: 'Genes',
      rules: [
        {
          title: 'What is a gene?',
          points: ['A *gene* is a portion of DNA on a chromosome that controls one *trait* (characteristic), such as blood group or eye colour.', 'Each chromosome carries *many* genes; humans have about *20 000* genes.', 'Each gene has a fixed place on its chromosome.'],
        },
        {
          title: 'From cell to gene',
          points: ['*Cell* → *nucleus* → *chromosome* → *DNA* → *gene*.', 'A gene works by giving the cell the code to make a *protein*.'],
          tip: 'A chromosome is a long DNA molecule; a gene is only a *small part* of it.',
        },
        {
          title: 'Mutations',
          points: ['A *mutation* is a change in the DNA of a gene.', 'Mutations can happen by chance or be caused by *radiation* (X-rays, UV rays) and some chemicals (e.g. in tobacco smoke).', 'Some mutations are harmless; others can cause diseases such as some cancers.'],
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put these from the largest to the smallest.', items: ['Cell', 'Nucleus', 'Chromosome', 'Gene'] },
        { type: 'mcq', prompt: 'A gene is…', options: ['a whole cell', 'a portion of DNA that controls a trait', 'a type of hormone', 'a pair of chromosomes'], answer: 1 },
        { type: 'tf', prompt: 'Each chromosome carries only one gene.', answer: false, explain: 'Each chromosome carries hundreds or thousands of genes.' },
        { type: 'fill', prompt: 'A change in the DNA of a gene is called a ___.', answers: ['mutation'] },
        { type: 'sort', prompt: 'Can it cause mutations?', groups: ['Can cause mutations', 'Does not cause mutations'], items: [['Too much UV from the Sun', 0], ['Tobacco smoke', 0], ['Repeated X-rays without protection', 0], ['Drinking water', 1], ['Reading a book', 1]] },
      ],
    },
    {
      id: 'mitosis',
      title: 'Mitosis',
      rules: [
        {
          title: 'Why cells divide',
          points: ['*Mitosis* is the division of one cell into *two identical daughter cells*.', 'It is used for *growth*, for *repairing* wounds and for *replacing* old cells (skin, blood).'],
        },
        {
          title: 'The main steps',
          points: ['Before dividing, each chromosome *copies itself* (two chromatids).', '1 Chromosomes *appear* (coil up) in the nucleus.', '2 They *line up in the middle* of the cell.', '3 The two chromatids of each chromosome are *pulled apart* to opposite ends.', '4 Two new nuclei form and the *cytoplasm divides*.'],
          examples: ['1 cell with 46 chromosomes → 2 cells with *46* chromosomes each, identical to the mother cell.'],
          tip: 'Mitosis *keeps* the chromosome number the same: 46 → 46.',
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put the steps of mitosis in order.', items: ['Each chromosome copies itself', 'Chromosomes appear in the nucleus', 'Chromosomes line up in the middle', 'Chromatids are pulled to opposite ends', 'The cytoplasm divides into two cells'] },
        { type: 'num', prompt: 'A human skin cell divides by mitosis. How many chromosomes does each daughter cell have?', answer: 46 },
        { type: 'num', prompt: 'One cell divides by mitosis, then each new cell divides again, three times in total. How many cells are there at the end?', answer: 8, explain: '1 → 2 → 4 → 8.' },
        { type: 'mcq', prompt: 'Which of these is NOT a role of mitosis?', options: ['Growth of a child', 'Healing a cut', 'Making sperm cells', 'Replacing old skin cells'], answer: 2, explain: 'Gametes are made by meiosis, not mitosis.' },
        { type: 'tf', prompt: 'The two cells made by mitosis are genetically identical.', answer: true },
      ],
    },
    {
      id: 'meiosis',
      title: 'Meiosis',
      rules: [
        {
          title: 'Making gametes',
          points: ['*Meiosis* is the cell division that makes the *gametes*: sperm in the *testes*, eggs in the *ovaries*.', 'It has *two divisions*, so one cell gives *four* cells.', 'Each gamete receives *one chromosome of each pair*: 46 → *23*.'],
        },
        {
          title: 'Why meiosis matters',
          points: ['At *fertilisation*, sperm (23) + egg (23) → zygote with *46* chromosomes. The number stays the same from one generation to the next.', 'The gametes are *not identical*: each gets a different mix of chromosomes. This is why brothers and sisters are different (*variation*).'],
          examples: ['Lina and her brother Karim have the same parents but different eye colour and height.'],
          tip: 'Mitosis: 2 identical cells, 46 chromosomes. Meiosis: 4 different cells, 23 chromosomes.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Mitosis or meiosis?', groups: ['Mitosis', 'Meiosis'], items: [['Gives 2 cells', 0], ['Gives 4 cells', 1], ['Daughter cells have 46 chromosomes', 0], ['Daughter cells have 23 chromosomes', 1], ['Used to repair a wound', 0], ['Happens in the testes and ovaries', 1]] },
        { type: 'num', prompt: 'How many cells are made from one cell by meiosis?', answer: 4 },
        { type: 'num', prompt: 'A sperm with 23 chromosomes fertilises an egg with 23 chromosomes. How many chromosomes does the zygote have?', answer: 46 },
        { type: 'mcq', prompt: 'Why are children of the same parents different from each other?', options: ['Because meiosis makes gametes with different mixes of chromosomes', 'Because mitosis makes identical cells', 'Because they eat different foods only', 'Because they have different numbers of chromosomes'], answer: 0 },
        { type: 'tf', prompt: 'Meiosis halves the number of chromosomes.', answer: true },
      ],
    },
  ],
};
