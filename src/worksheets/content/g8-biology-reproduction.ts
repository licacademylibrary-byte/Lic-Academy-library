import type { Unit } from '../types';

export const g8BiologyReproduction: Unit = {
  id: 'g8-bio-reproduction',
  grade: 8,
  subject: 'biology',
  title: 'Human Reproduction',
  summary: 'Puberty, the male and female reproductive systems, the menstrual cycle, fertilisation and pregnancy, and hygiene and health.',
  lessons: [
    {
      id: 'puberty',
      title: 'Puberty',
      rules: [
        {
          title: 'What is puberty?',
          points: ['*Puberty* is the stage when the body changes from a child’s body to an adult’s body and the reproductive organs start to *work*.', 'It usually starts between about *10 and 14* years old; girls often start a little *earlier* than boys.', 'Every person has their own timing: starting earlier or later is *normal*.'],
        },
        {
          title: 'Hormones',
          points: ['Puberty is controlled by *hormones*: chemical messengers carried by the blood.', 'A gland under the brain, the *pituitary gland*, signals the reproductive organs to start working.', 'The *testes* then make *testosterone*; the *ovaries* make *oestrogen*.'],
        },
        {
          title: 'Changes during puberty',
          points: [
            '*Both*: growth spurt, hair under the arms and in the pubic area, more sweat, oily skin (spots), mood changes.',
            '*Boys*: voice deepens, facial hair, shoulders widen, muscles develop, *sperm production* begins.',
            '*Girls*: breasts develop, hips widen, *ovulation* and *menstruation* (periods) begin.',
          ],
          tip: 'These are called *secondary sexual characteristics*. The reproductive organs present from birth are the *primary* sexual characteristics.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'During puberty, which changes happen in boys only, girls only, or both?', groups: ['Boys only', 'Girls only', 'Both'], items: [['Voice deepens', 0], ['Periods begin', 1], ['Growth spurt', 2], ['Facial hair grows', 0], ['Hips widen', 1], ['Hair under the arms', 2]] },
        { type: 'match', prompt: 'Match each organ with the hormone it makes.', pairs: [['Testes', 'Testosterone'], ['Ovaries', 'Oestrogen'], ['Pituitary gland', 'Hormones that start puberty']] },
        { type: 'tf', prompt: 'All children start puberty at exactly the same age.', answer: false, explain: 'Puberty usually starts between about 10 and 14, and the timing is different for every person.' },
        { type: 'mcq', prompt: 'Hormones are carried around the body by…', options: ['the nerves', 'the blood', 'the bones', 'the air we breathe'], answer: 1 },
        { type: 'fill', prompt: 'The stage when the reproductive organs start to work is called ___.', answers: ['puberty'] },
        { type: 'mcq', prompt: 'Why do many teenagers get spots?', options: ['They eat too much fruit', 'Their skin becomes more oily', 'They grow taller', 'Their voice changes'], answer: 1 },
      ],
    },
    {
      id: 'male-system',
      title: 'The Male Reproductive System',
      rules: [
        {
          title: 'The organs',
          points: [
            'Two *testes* make the male gametes, *sperm cells*, and the hormone testosterone.',
            'The testes hang in a skin bag, the *scrotum*, which keeps them about 2–3 °C *cooler* than the body: good for sperm production.',
            'Two *sperm ducts* carry sperm from the testes to the *urethra*.',
            '*Glands* (seminal vesicles and prostate) add a liquid; sperm + liquid = *semen*.',
            'The *urethra*, inside the *penis*, carries either urine or semen out of the body (never both at the same time).',
          ],
        },
        {
          title: 'The sperm cell',
          points: ['A sperm cell is tiny, with a *head* (containing the *nucleus*) and a *tail* to swim.', 'From puberty, the testes make *millions* of sperm cells every day, throughout adult life.'],
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each organ with its role.', pairs: [['Testis', 'Makes sperm cells'], ['Scrotum', 'Keeps the testes cooler'], ['Sperm duct', 'Carries sperm to the urethra'], ['Prostate gland', 'Adds liquid to make semen']] },
        { type: 'order', prompt: 'Put the organs in the order sperm cells pass through them.', items: ['Testis', 'Sperm duct', 'Urethra', 'Outside the body'] },
        { type: 'mcq', prompt: 'Which part of the sperm cell contains the nucleus?', options: ['The tail', 'The head', 'Neither part', 'Both parts equally'], answer: 1 },
        { type: 'tf', prompt: 'In males, the urethra carries both urine and semen, but not at the same time.', answer: true },
        { type: 'fill', prompt: 'The male gametes are called ___ cells.', answers: ['sperm'] },
        { type: 'mcq', prompt: 'Why are the testes outside the body cavity?', options: ['To keep them warmer', 'To keep them cooler, which helps sperm production', 'To make urine', 'To make oestrogen'], answer: 1 },
      ],
    },
    {
      id: 'female-system',
      title: 'The Female Reproductive System',
      rules: [
        {
          title: 'The organs',
          points: [
            'Two *ovaries* contain the female gametes, *egg cells* (ova), and make oestrogen.',
            'Two *oviducts* (fallopian tubes) carry the egg cell from the ovary to the uterus; *fertilisation* happens here.',
            'The *uterus* (womb) is a muscular organ where a baby develops; its lining is rich in blood vessels.',
            'The *cervix* is the narrow opening of the uterus; it leads to the *vagina*, which opens to the outside.',
          ],
        },
        {
          title: 'The menstrual cycle',
          points: [
            'From puberty, about *every 28 days*, an ovary releases *one* egg cell: this is *ovulation* (around day 14).',
            'The lining of the uterus *thickens* to receive a possible embryo.',
            'If there is no fertilisation, the lining breaks down and leaves the body with some blood: *menstruation* (a period), which lasts about *3 to 7 days*.',
          ],
          examples: ['Day 1–5: menstruation → day 6–13: lining thickens → day 14: ovulation → day 15–28: lining stays thick, then the cycle restarts.'],
          tip: 'Cycles of 21 to 35 days are normal, and they are often irregular in the first years after puberty. Menstrual cycles stop at *menopause*, around age 50.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each organ with its role.', pairs: [['Ovary', 'Releases egg cells'], ['Oviduct', 'Where fertilisation happens'], ['Uterus', 'Where the baby develops'], ['Cervix', 'Narrow opening of the uterus']] },
        { type: 'mcq', prompt: 'What is ovulation?', options: ['The loss of the uterus lining', 'The release of an egg cell by an ovary', 'The joining of two gametes', 'The birth of a baby'], answer: 1 },
        { type: 'num', prompt: 'In a typical 28-day cycle, on about which day does ovulation happen?', answer: 14 },
        { type: 'order', prompt: 'Put the events of one menstrual cycle in order, starting on day 1.', items: ['Menstruation', 'The uterus lining thickens', 'Ovulation', 'No fertilisation: the lining starts to break down'] },
        { type: 'tf', prompt: 'Menstruation happens because the uterus lining breaks down when there is no fertilisation.', answer: true },
        { type: 'fill', prompt: 'The female gametes are called egg cells or ___.', answers: ['ova', 'ovum'] },
      ],
    },
    {
      id: 'fertilisation-pregnancy',
      title: 'Fertilisation and Pregnancy',
      rules: [
        {
          title: 'Fertilisation',
          points: ['*Fertilisation* is the joining of the *nucleus of a sperm cell* with the *nucleus of an egg cell*, in the *oviduct*.', 'Only *one* sperm cell enters the egg cell. The fertilised egg is called a *zygote*.', 'The zygote divides many times while it moves to the uterus, then it *implants* in the uterus lining (about a week later).'],
        },
        {
          title: 'Pregnancy',
          points: [
            'The *embryo* (first 8 weeks) then the *foetus* grows in the uterus for about *9 months* (about 40 weeks).',
            'The *placenta* allows exchanges with the mother’s blood: *oxygen and nutrients* go to the foetus; *carbon dioxide and wastes* go to the mother. The two bloods *do not mix*.',
            'The *umbilical cord* joins the foetus to the placenta.',
            'The *amniotic fluid* inside a bag (the amniotic sac) *protects* the foetus from shocks.',
          ],
        },
        {
          title: 'Birth',
          points: ['At birth the *muscles of the uterus contract*, the cervix widens and the baby is pushed out through the vagina.', 'After birth the umbilical cord is cut; the *navel* is what remains.'],
          tip: 'Twins form when two egg cells are fertilised (non-identical twins) or when one zygote splits in two (identical twins).',
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put these stages in order.', items: ['Ovulation', 'Fertilisation in the oviduct', 'Zygote divides', 'Implantation in the uterus', 'Embryo becomes a foetus', 'Birth'] },
        { type: 'mcq', prompt: 'Where does fertilisation normally take place?', options: ['In the ovary', 'In the oviduct', 'In the vagina', 'In the placenta'], answer: 1, explain: 'The sperm cell meets the egg cell in the oviduct; the zygote then moves down to the uterus.' },
        { type: 'match', prompt: 'Match each structure with its role.', pairs: [['Placenta', 'Exchanges with the mother’s blood'], ['Umbilical cord', 'Joins the foetus to the placenta'], ['Amniotic fluid', 'Protects the foetus from shocks'], ['Uterus muscles', 'Push the baby out at birth']] },
        { type: 'sort', prompt: 'Through the placenta, which way does each substance pass?', groups: ['Mother → foetus', 'Foetus → mother'], items: [['Oxygen', 0], ['Carbon dioxide', 1], ['Glucose', 0], ['Urea', 1]] },
        { type: 'tf', prompt: 'The blood of the mother and the blood of the foetus mix in the placenta.', answer: false, explain: 'The two bloods stay separate; substances pass across thin walls in the placenta.' },
        { type: 'fill', prompt: 'The cell formed by fertilisation is called a ___.', answers: ['zygote', 'fertilised egg'] },
        { type: 'num', prompt: 'About how many months does a human pregnancy last?', answer: 9, unit: 'months' },
      ],
    },
    {
      id: 'reproductive-health',
      title: 'Hygiene and Health',
      rules: [
        {
          title: 'Personal hygiene during puberty',
          points: ['*Shower daily* and wash the genital area with water and mild soap; more sweat means more body odour.', 'Change *underwear* every day; wear clean, cotton clothes.', 'During periods, change *sanitary pads* regularly (every 4–6 hours) and wash hands before and after.', 'Wash the face gently to help with spots; don’t squeeze them.'],
        },
        {
          title: 'A healthy lifestyle',
          points: ['Eat a *balanced diet*: teenage girls need enough *iron* to replace blood lost in periods; everyone needs *calcium* for growing bones.', 'Get enough *sleep* and *exercise*.', 'Mood changes are normal; talking to a parent, school nurse or doctor helps. Ask a doctor about pain or anything unusual.'],
        },
        {
          title: 'A healthy pregnancy',
          points: ['*Nicotine, alcohol* and some *medicines* and *viruses* (such as rubella) can cross the placenta and harm the foetus.', 'A pregnant woman needs a balanced diet, regular *medical check-ups*, and *no smoking* (including argileh).'],
          tip: 'Smoking during pregnancy can cause a *low birth weight*: the foetus gets less oxygen.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Good hygiene habit or not?', groups: ['Good habit', 'Poor habit'], items: [['Showering every day', 0], ['Wearing the same underwear for several days', 1], ['Changing sanitary pads regularly', 0], ['Squeezing spots', 1], ['Washing hands after using the toilet', 0]] },
        { type: 'mcq', prompt: 'Why do teenage girls need enough iron in their diet?', options: ['To grow taller', 'To replace blood lost during periods', 'To make their voice deeper', 'To stop sweating'], answer: 1 },
        { type: 'tf', prompt: 'Smoking during pregnancy can harm the foetus.', answer: true },
        { type: 'mcq', prompt: 'Which of these can cross the placenta and harm the foetus?', options: ['Nicotine', 'Fresh air', 'Clean water', 'Gentle exercise'], answer: 0 },
        { type: 'fill', prompt: 'During puberty we sweat more, so we should ___ every day.', answers: ['shower', 'wash', 'bathe'] },
        { type: 'match', prompt: 'Match each need with a healthy habit.', pairs: [['Growing bones', 'Milk and dairy for calcium'], ['More body odour', 'A daily shower'], ['Worries about body changes', 'Talk to a parent or doctor'], ['Pregnancy', 'Regular medical check-ups']] },
      ],
    },
  ],
};
