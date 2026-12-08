import type { Unit } from '../types';

export const g9BiologyHeredity: Unit = {
  id: 'g9-bio-heredity',
  grade: 9,
  subject: 'biology',
  title: 'Heredity',
  summary: 'Hereditary and acquired traits, alleles, dominant and recessive, simple crosses with a Punnett square, sex determination and genetic diseases.',
  lessons: [
    {
      id: 'traits',
      title: 'Hereditary and Acquired Traits',
      rules: [
        {
          title: 'Hereditary traits',
          points: ['*Heredity* is the passing of traits from parents to children through the *genes*.', 'A *hereditary trait* is controlled by genes: blood group, natural eye and hair colour, free or attached earlobes, tongue rolling.'],
        },
        {
          title: 'Acquired traits',
          points: ['An *acquired trait* is gained during life from the *environment* or by learning: speaking Arabic, a scar, big muscles from training, a suntan.', 'Acquired traits are *not* passed on to children.'],
          examples: ['Rami’s father is a strong builder. Rami will not inherit his muscles; he must train himself.'],
          tip: 'Some traits depend on *both*: height is set by genes but also by food and health during growth.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Hereditary or acquired?', groups: ['Hereditary', 'Acquired'], items: [['Blood group', 0], ['Natural eye colour', 0], ['A scar on the knee', 1], ['Speaking French', 1], ['Free or attached earlobes', 0], ['A suntan', 1]] },
        { type: 'mcq', prompt: 'Traits are passed from parents to children through…', options: ['the blood', 'the genes', 'the food', 'the language'], answer: 1 },
        { type: 'tf', prompt: 'A man who lost a finger in an accident will have children with a missing finger.', answer: false, explain: 'An injury is acquired; it does not change the genes in the gametes.' },
        { type: 'mcq', prompt: 'Which trait depends on both genes and the environment?', options: ['Blood group', 'Height', 'Tongue rolling', 'Natural hair colour'], answer: 1 },
        { type: 'fill', prompt: 'The passing of traits from parents to their children is called ___.', answers: ['heredity', 'inheritance'] },
      ],
    },
    {
      id: 'alleles',
      title: 'Alleles: Dominant and Recessive',
      rules: [
        {
          title: 'Alleles',
          points: ['Genes come in *pairs*: one copy on each chromosome of a pair, one from each parent.', 'A gene can have different versions called *alleles*.', 'The two alleles a person has form the *genotype*; the trait that we see is the *phenotype*.'],
          examples: ['Gene for pea plant height: allele *T* (tall) or allele *t* (short).'],
        },
        {
          title: 'Dominant and recessive',
          points: ['A *dominant* allele shows its effect even if there is only *one* copy. It is written with a *capital* letter (T).', 'A *recessive* allele shows its effect only when there are *two* copies. It is written with a *small* letter (t).', '*Homozygous*: two identical alleles (TT or tt). *Heterozygous*: two different alleles (Tt).'],
          examples: ['TT → tall · Tt → tall · tt → short.'],
          tip: 'A *Tt* plant looks tall but it *carries* the short allele and can pass it on.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'T = tall (dominant), t = short (recessive). Which genotype gives a short plant?', options: ['TT', 'Tt', 'tt'], answer: 2 },
        { type: 'sort', prompt: 'Homozygous or heterozygous?', groups: ['Homozygous', 'Heterozygous'], items: [['TT', 0], ['tt', 0], ['Tt', 1], ['AA', 0], ['Aa', 1]] },
        { type: 'match', prompt: 'Match each word with its meaning.', pairs: [['Allele', 'A version of a gene'], ['Genotype', 'The pair of alleles a person has'], ['Phenotype', 'The trait that we can see'], ['Recessive', 'Shows only with two copies']] },
        { type: 'mcq', prompt: 'A dominant allele is written with…', options: ['a small letter', 'a capital letter', 'a number', 'a star'], answer: 1 },
        { type: 'tf', prompt: 'A plant with genotype Tt is short.', answer: false, explain: 'T is dominant, so one copy is enough: Tt is tall.' },
        { type: 'fill', prompt: 'Two different alleles (like Tt) are called ___.', answers: ['heterozygous'] },
      ],
    },
    {
      id: 'punnett',
      title: 'Crosses and the Punnett Square',
      rules: [
        {
          title: 'Making a Punnett square',
          points: ['1 Write the genotypes of the parents.', '2 Each parent gives *one* allele to each gamete: Tt makes gametes *T* and *t*.', '3 Put the gametes of one parent along the top and of the other down the side.', '4 Fill each box with one allele from the top and one from the side.'],
          figure: 'g9-bio-punnett',
        },
        {
          title: 'Reading the results',
          points: ['Each box is *one chance in four* (25 %).', 'Tt × Tt → TT, Tt, Tt, tt: *3 tall : 1 short*, so 75 % tall and 25 % short.', 'Tt × tt → Tt, Tt, tt, tt: *50 % tall*, 50 % short.', 'TT × tt → all Tt: *100 % tall*.'],
          tip: 'A Punnett square gives *probabilities*, not exact numbers. A family with 4 children will not always have exactly 3 tall and 1 short.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Look at the Punnett square. How many of the 4 boxes give a short plant?', figure: 'g9-bio-punnett', options: ['0', '1', '2', '3'], answer: 1 },
        { type: 'num', prompt: 'Using the Punnett square, what percentage of the offspring are expected to be tall?', figure: 'g9-bio-punnett', answer: 75, unit: '%' },
        { type: 'mcq', prompt: 'Which gametes does a plant with genotype Tt make?', options: ['Only T', 'Only t', 'T and t', 'Tt and Tt'], answer: 2 },
        { type: 'num', prompt: 'A tall plant Tt is crossed with a short plant tt. What percentage of the offspring are expected to be short?', answer: 50, unit: '%' },
        { type: 'num', prompt: 'A farmer crosses Tt × Tt and gets 400 seedlings. About how many are expected to be short?', answer: 100, explain: '25 % of 400 = 100.' },
        { type: 'tf', prompt: 'Crossing TT with tt gives only tall plants.', answer: true, explain: 'Every offspring is Tt, and T is dominant.' },
      ],
    },
    {
      id: 'sex-determination',
      title: 'Boy or Girl? Sex Determination',
      rules: [
        {
          title: 'The sex chromosomes',
          points: ['The 23rd pair of chromosomes are the *sex chromosomes*.', 'A *female* has two X chromosomes: *XX*. A *male* has one X and one Y: *XY*.', 'The Y chromosome is much *smaller* than the X.'],
        },
        {
          title: 'Who decides the sex?',
          points: ['Every *egg* carries an *X* chromosome.', 'Half the *sperm* carry an *X*, half carry a *Y*.', 'Egg X + sperm X → *girl (XX)*. Egg X + sperm Y → *boy (XY)*.', 'So the *sperm* (the father) determines the sex of the baby; the chance is *50 %* each time.'],
          examples: ['XX × XY → XX, XX, XY, XY → 2 girls : 2 boys = 50 % each.'],
          tip: 'A family with three boys still has a *50 %* chance of a girl next time: each birth is independent.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each cell with its sex chromosomes.', pairs: [['Body cell of a woman', 'XX'], ['Body cell of a man', 'XY'], ['Egg cell', 'X only'], ['Sperm cell', 'X or Y']] },
        { type: 'mcq', prompt: 'Which gamete determines the sex of the baby?', options: ['The egg', 'The sperm', 'Both equally', 'Neither'], answer: 1 },
        { type: 'num', prompt: 'What is the percentage chance that a baby will be a girl?', answer: 50, unit: '%' },
        { type: 'tf', prompt: 'Nour and Hadi have three sons. Their next baby is certain to be a girl.', answer: false, explain: 'Each birth is independent: the chance is still 50 % girl, 50 % boy.' },
        { type: 'fill', prompt: 'A boy has the sex chromosomes X and ___.', answers: ['Y'] },
        { type: 'mcq', prompt: 'How many chromosomes in a human egg cell are sex chromosomes?', options: ['0', '1', '2', '23'], answer: 1, explain: 'The egg has 23 chromosomes: 22 others and 1 sex chromosome (X).' },
      ],
    },
    {
      id: 'genetic-diseases',
      title: 'Genetic Diseases',
      rules: [
        {
          title: 'Diseases caused by alleles',
          points: ['Some diseases are caused by a faulty *recessive allele*: only people with *two* copies are ill.', 'A person with *one* copy (e.g. Aa) is healthy but is a *carrier*.', 'Examples: *thalassaemia* and *sickle-cell anaemia* (blood diseases, frequent around the Mediterranean, including Lebanon), *albinism*, *cystic fibrosis*.', 'Two carrier parents (Aa × Aa) have a *25 %* chance of an ill child each time.'],
        },
        {
          title: 'Sex-linked and chromosome diseases',
          points: ['*Colour blindness* and *haemophilia* (blood does not clot) are carried on the *X chromosome*; they are much more common in *boys*, who have only one X.', '*Down syndrome* (trisomy 21): an *extra* chromosome 21, so the cells have *47* chromosomes.'],
        },
        {
          title: 'Prevention',
          points: ['*Marriage between close relatives* (cousins) raises the risk of recessive diseases, because relatives are more likely to carry the same faulty allele.', 'A *premarital blood test* (common in Lebanon for thalassaemia) and *genetic counselling* help couples know the risks.'],
          tip: 'Genetic diseases are *not contagious*: you cannot catch them from another person.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A person with genotype Aa for a recessive disease is…', options: ['ill', 'a healthy carrier', 'immune for ever', 'contagious'], answer: 1 },
        { type: 'num', prompt: 'Two parents are both carriers (Aa × Aa) of thalassaemia. What is the percentage chance that their child has the disease (aa)?', answer: 25, unit: '%' },
        { type: 'num', prompt: 'How many chromosomes are there in the body cells of a person with Down syndrome?', answer: 47 },
        { type: 'sort', prompt: 'What kind of genetic disease is it?', groups: ['Recessive allele', 'Carried on the X chromosome', 'Extra chromosome'], items: [['Thalassaemia', 0], ['Albinism', 0], ['Haemophilia', 1], ['Colour blindness', 1], ['Down syndrome', 2]] },
        { type: 'tf', prompt: 'You can catch thalassaemia from a classmate who has it.', answer: false, explain: 'Genetic diseases are inherited through genes, not passed on by contact.' },
        { type: 'mcq', prompt: 'Why is colour blindness more common in boys?', options: ['Boys have only one X chromosome', 'Boys have two X chromosomes', 'Boys eat less vitamin A', 'Boys read more'], answer: 0, explain: 'A boy with the faulty allele on his only X has no second X to hide it.' },
        { type: 'mcq', prompt: 'Which test helps a Lebanese couple find out whether they both carry thalassaemia?', options: ['An eye test', 'A premarital blood test', 'A hearing test', 'A urine test for sugar'], answer: 1 },
      ],
    },
  ],
};
