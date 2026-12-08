import type { Unit } from '../types';

export const g7EnglishQuestions: Unit = {
  id: 'g7-english-questions',
  grade: 7,
  subject: 'english',
  title: 'Questions and Question Tags',
  summary: 'Yes/no and wh- questions, subject and object questions, question tags and polite indirect questions.',
  lessons: [
    {
      id: 'g7-yes-no-questions',
      title: 'Yes/No Questions and Short Answers',
      rules: [
        {
          title: 'Making yes/no questions',
          points: ['Put the *auxiliary* (helping verb) *before the subject*.', 'be: *Is* she…? *Are* they…? *Was* it…?', 'Present / past simple: *Do / Does / Did* + subject + base verb?', 'Modals: *Can* you…? *Will* it…? *Should* I…?'],
          examples: ['She is tired. → *Is* she tired?', 'They live here. → *Do* they live here?', 'He went out. → *Did* he go out?'],
        },
        {
          title: 'Short answers',
          points: ['Answer with *Yes / No + pronoun + the same auxiliary*.', 'Do not repeat the main verb.'],
          examples: ['*Do* you like football? — Yes, I *do*. / No, I *don’t*.', '*Is* Rami at home? — No, he *isn’t*.', '*Can* they swim? — Yes, they *can*.'],
          tip: 'No short form in a positive short answer: “Yes, I am” (not “Yes, I’m”).',
        },
      ],
      questions: [
        { type: 'mcq', prompt: '“Do you like football?” — “Yes, I ___.”', options: ['like', 'do', 'am', 'does'], answer: 1, explain: 'The question uses “do”, so the short answer uses “do”.' },
        { type: 'mcq', prompt: '“Is your brother at home?” — “No, he ___.”', options: ['doesn’t', 'isn’t', 'not', 'hasn’t'], answer: 1, explain: 'Is…? → No, he isn’t.' },
        { type: 'fill', prompt: '“___ she speak Arabic?” — “Yes, she does.”', answers: ['Does'], explain: 'Present simple with she → Does.' },
        { type: 'fill', prompt: '“Can you drive?” — “No, I ___.”', answers: ["can't", 'can’t', 'cannot'] },
        { type: 'match', prompt: 'Match each question with its short answer.', pairs: [['Did you see the film?', 'Yes, I did.'], ['Are they Lebanese?', 'Yes, they are.'], ['Will it rain tomorrow?', 'No, it won’t.'], ['Can he play chess?', 'No, he can’t.'], ['Is it cold outside?', 'Yes, it is.']] },
        { type: 'tf', prompt: '“Yes, I’m.” is a correct short answer.', answer: false, explain: 'Positive short answers are never contracted: Yes, I am.' },
        { type: 'order', prompt: 'Make a question.', items: ['Did', 'you', 'visit', 'Byblos', 'last', 'summer', '?'] },
      ],
    },
    {
      id: 'g7-wh-questions',
      title: 'Wh- Questions',
      rules: [
        {
          title: 'Question words',
          points: ['*What* (thing), *Who* (person), *Where* (place), *When* (time), *Why* (reason), *Which* (a choice), *Whose* (owner), *How* (way / manner).', '*How many / How much* (quantity), *How old* (age), *How often* (frequency), *How long* (length or time).'],
          examples: ['*Where* do you live? — In Saida.', '*How often* do you swim? — Twice a week.'],
        },
        {
          title: 'Word order',
          points: ['*Question word + auxiliary + subject + verb*'],
          examples: ['*Where do you* live?', '*What is she* doing?', '*When did they* arrive?', '*Why can’t you* come?'],
          tip: 'Don’t forget the auxiliary: Where *do* you live? (not “Where you live?”)',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each question word with what it asks about.', pairs: [['Where', 'a place'], ['When', 'a time'], ['Why', 'a reason'], ['Who', 'a person'], ['How often', 'frequency']] },
        { type: 'mcq', prompt: '“___ do you go to the dentist?” — “Twice a year.”', options: ['How often', 'How long', 'When', 'How much'], answer: 0, explain: '“Twice a year” is a frequency → How often.' },
        { type: 'mcq', prompt: '“___ is your birthday?” — “On 3 May.”', options: ['What', 'Where', 'When', 'Who'], answer: 2, explain: 'A date / time → When.' },
        { type: 'fill', prompt: '“___ are you late?” — “Because I missed the bus.”', answers: ['Why'], explain: 'An answer with “because” gives a reason → Why.' },
        { type: 'fill', prompt: '“How ___ is your brother?” — “He’s fifteen.”', answers: ['old'] },
        { type: 'mcq', prompt: 'Choose the correct question.', options: ['Where you live?', 'Where do you live?', 'Where you do live?', 'Where does you live?'], answer: 1, explain: 'Question word + auxiliary + subject + verb.' },
        { type: 'order', prompt: 'Make a question.', items: ['What', 'time', 'does', 'the', 'film', 'start', '?'] },
      ],
    },
    {
      id: 'g7-subject-object-questions',
      title: 'Subject and Object Questions',
      rules: [
        {
          title: 'Object questions (with do / does / did)',
          points: ['We ask about the *object*: the person or thing that *receives* the action.', 'Use the normal question order with *do / does / did*.'],
          examples: ['Rami called *Lina*. → *Who did Rami call?* — Lina.', 'Maya ate *a sandwich*. → *What did Maya eat?*'],
        },
        {
          title: 'Subject questions (no do / does / did)',
          points: ['We ask about the *subject*: the person or thing that *does* the action.', '*Who / What* takes the place of the subject. *No auxiliary*, normal sentence order.', 'In the present simple the verb takes *-s*: Who *lives* here?'],
          examples: ['*Rami* called Lina. → *Who called Lina?* — Rami.', 'Something happened. → *What happened?*'],
          tip: 'Not “Who did call you?” → *Who called you?*',
        },
      ],
      questions: [
        { type: 'mcq', prompt: '“Karim broke the window.” Ask about the person who broke it.', options: ['Who did break the window?', 'Who broke the window?', 'Who did Karim break?', 'Who breaks the window?'], answer: 1, explain: 'Asking about the subject → no “did”: Who broke…?' },
        { type: 'mcq', prompt: '“Maya invited Sara.” Ask about the person Maya invited.', options: ['Who invited Sara?', 'Who did Maya invite?', 'Who Maya invited?', 'Who did Maya invited?'], answer: 1, explain: 'Asking about the object → did + base verb: Who did Maya invite?' },
        { type: 'sort', prompt: 'Subject question or object question?', groups: ['Subject question', 'Object question'], items: [['Who lives next door?', 0], ['What did you eat?', 1], ['Who wrote this poem?', 0], ['Who do you sit next to?', 1], ['What happened yesterday?', 0], ['What does she want?', 1]], explain: 'Object questions use do / does / did; subject questions do not.' },
        { type: 'fill', prompt: '“Who ___ (make) this cake?” — “My mum made it.”', answers: ['made'], explain: 'Subject question in the past → past form, no “did”.' },
        { type: 'tf', prompt: '“Who did tell you the news?” is correct.', answer: false, explain: 'Subject question → Who told you the news?' },
        { type: 'order', prompt: 'Make an object question.', items: ['What', 'did', 'Lina', 'buy', 'in', 'Saida', '?'] },
      ],
    },
    {
      id: 'g7-question-tags',
      title: 'Question Tags',
      rules: [
        {
          title: 'What is a question tag?',
          points: ['A short question at the *end* of a sentence, to *check* something or ask the listener to *agree*.', '*Positive* sentence → *negative* tag. *Negative* sentence → *positive* tag.'],
          examples: ['You’re Lebanese, *aren’t you*?', 'She doesn’t eat meat, *does she*?'],
        },
        {
          title: 'How to make the tag',
          points: ['Use the *same auxiliary* (be, can, will, should…) and a *pronoun*.', 'If there is no auxiliary (present / past simple), use *do / does / did*.'],
          examples: ['Rami can swim, *can’t he*?', 'They went home, *didn’t they*?', 'Lina likes chocolate, *doesn’t she*?'],
        },
        {
          title: 'Special cases',
          points: ['I am… → *aren’t I*?', 'Let’s… → *shall we*?'],
          examples: ['I’m right, *aren’t I*?', 'Let’s go, *shall we*?'],
          tip: 'Always use a pronoun in the tag: Karim is tall, isn’t *he*? (not “isn’t Karim?”)',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'She’s your sister, ___?', options: ['is she', 'isn’t she', 'doesn’t she', 'isn’t it'], answer: 1, explain: 'Positive sentence with “is” → negative tag: isn’t she?' },
        { type: 'mcq', prompt: 'They don’t live in Tripoli, ___?', options: ['don’t they', 'do they', 'are they', 'did they'], answer: 1, explain: 'Negative sentence → positive tag with the same auxiliary: do they?' },
        { type: 'fill', prompt: 'Karim played well, ___ he?', answers: ["didn't", 'didn’t'], explain: 'Past simple, no auxiliary → did; positive sentence → negative tag.' },
        { type: 'fill', prompt: 'You can help me, ___ you?', answers: ["can't", 'can’t'] },
        { type: 'mcq', prompt: 'Lina likes chocolate, ___?', options: ['isn’t she', 'doesn’t she', 'does she', 'don’t she'], answer: 1, explain: 'Present simple with she → does; positive sentence → doesn’t she?' },
        { type: 'match', prompt: 'Match each sentence with its tag.', pairs: [['It’s hot today,', 'isn’t it?'], ['You were at school,', 'weren’t you?'], ['He won’t be late,', 'will he?'], ['We should go,', 'shouldn’t we?'], ['I’m right,', 'aren’t I?']] },
        { type: 'tf', prompt: 'A positive sentence normally takes a negative question tag.', answer: true },
      ],
    },
    {
      id: 'g7-indirect-questions',
      title: 'Polite Indirect Questions',
      rules: [
        {
          title: 'Being more polite',
          points: ['To ask a stranger politely, start with: *Could you tell me…? Can you tell me…? Do you know…?*'],
          examples: ['Where is the station? → *Could you tell me* where the station is?'],
        },
        {
          title: 'Word order changes!',
          points: ['After the opening, use *statement order*: *subject + verb*.', 'Do not use *do / does / did* in the second part.'],
          examples: ['What time does the shop open? → Do you know what time *the shop opens*?', 'Where did Rami go? → Can you tell me where *Rami went*?'],
          tip: 'Not “Could you tell me where is the bank?” → …where *the bank is*?',
        },
        {
          title: 'Yes/no questions: use if',
          points: ['When the direct question has no question word, add *if* (or *whether*).'],
          examples: ['Is the museum open? → Do you know *if* the museum is open?'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Could you tell me where ___?', options: ['is the post office', 'the post office is', 'does the post office is'], answer: 1, explain: 'Indirect question → statement order: the post office is.' },
        { type: 'mcq', prompt: 'Do you know what time ___?', options: ['the bus leaves', 'does the bus leave', 'leaves the bus'], answer: 0, explain: 'No “does” in an indirect question; subject + verb.' },
        { type: 'fill', prompt: 'Do you know ___ the pharmacy is open on Sundays?', answers: ['if', 'whether'], explain: 'A yes/no question becomes indirect with if (or whether).' },
        { type: 'order', prompt: 'Make a polite question.', items: ['Could', 'you', 'tell', 'me', 'how', 'much', 'this', 'costs', '?'] },
        { type: 'tf', prompt: '“Can you tell me where does Rami live?” is correct.', answer: false, explain: 'No “does” in an indirect question: Can you tell me where Rami lives?' },
        { type: 'mcq', prompt: 'Which question is the most polite?', options: ['Where’s the toilet?', 'Tell me where the toilet is.', 'Could you tell me where the toilet is, please?'], answer: 2 },
      ],
    },
  ],
};
