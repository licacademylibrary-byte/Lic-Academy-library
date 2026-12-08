import type { Unit } from '../types';

export const g6EnglishPresent: Unit = {
  id: 'g6-english-present',
  grade: 6,
  subject: 'english',
  title: 'Present Tenses',
  summary: 'The present simple and the present continuous: how to form them, when to use each one, stative verbs, negatives and questions.',
  lessons: [
    {
      id: 'present-simple',
      title: 'The Present Simple',
      rules: [
        {
          title: 'When do we use it?',
          points: ['For *habits*: things we do again and again.', 'For *facts*: things that are always true.'],
          examples: ['I *get up* at 6:30 every day.', 'Cats *drink* milk.', 'Lebanon *has* many mountains.'],
        },
        {
          title: 'Adding -s',
          points: [
            'With *I, you, we, they* use the *base verb*: I play, they play.',
            'With *he, she, it* add *-s*: she plays, it rains.',
            'Verbs ending in *-s, -sh, -ch, -x, -o* add *-es*: wash → washes, go → goes.',
            'Consonant + *y* → *-ies*: cry → cries. Vowel + y adds -s: say → says.',
          ],
        },
        {
          title: 'have and be',
          points: ['*have* → he / she / it *has*.', '*be* → I *am*, he / she / it *is*, you / we / they *are*.'],
          examples: ['Lina *has* a brother. He *is* ten.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Rami ___ his teeth every morning.', options: ['brush', 'brushs', 'brushes', 'brushing'], answer: 2, explain: 'brush ends in -sh → add -es.' },
        { type: 'fill', prompt: 'My mother ___ (go) to work by car.', answers: ['goes'], explain: 'go ends in -o → goes.' },
        { type: 'fill', prompt: 'The baby ___ (cry) when she is hungry.', answers: ['cries'], explain: 'Consonant + y → -ies.' },
        { type: 'fill', prompt: 'Karim ___ (have) a red bike.', answers: ['has'] },
        { type: 'sort', prompt: 'Which form goes with each subject?', groups: ['eat', 'eats'], items: [['we', 0], ['my dog', 1], ['Lina and Maya', 0], ['he', 1], ['you', 0], ['the teacher', 1]], explain: 'One person or thing (he / she / it) → eats.' },
        { type: 'match', prompt: 'Match each verb with its he / she / it form.', pairs: [['fix', 'fixes'], ['play', 'plays'], ['study', 'studies'], ['do', 'does']] },
        { type: 'tf', prompt: '“The sun rise in the east” is correct.', answer: false, explain: 'The sun = it → rises.' },
      ],
    },
    {
      id: 'present-continuous',
      title: 'The Present Continuous',
      rules: [
        {
          title: 'When do we use it?',
          points: ['For actions happening *now*, at the moment of speaking.', 'Signal words: *now, right now, at the moment, Look!, Listen!*'],
          examples: ['Look! The children *are playing* in the garden.', 'I *am reading* a book right now.'],
        },
        {
          title: 'How do we form it?',
          points: ['*am / is / are + verb-ing*.', 'I → *am*; he / she / it → *is*; you / we / they → *are*.'],
          examples: ['She *is talking* on the phone.', 'We *are waiting* for the bus.'],
        },
        {
          title: 'Spelling of -ing',
          points: [
            'Most verbs just add *-ing*: read → reading.',
            'Verbs ending in *-e*: drop the e → write → writing.',
            'Short verbs with one vowel + one consonant: *double* the consonant → sit → sitting, run → running.',
          ],
          tip: 'Do not forget am / is / are: “She is eating”, not “She eating”.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Listen! Maya ___ a song.', options: ['sing', 'sings', 'is singing', 'are singing'], answer: 2, explain: 'Listen! → happening now. Maya = she → is singing.' },
        { type: 'fill', prompt: 'We ___ (watch) a film right now.', answers: ['are watching'] },
        { type: 'fill', prompt: 'The boys are ___ (swim) in the pool.', answers: ['swimming'], explain: 'swim: one vowel + one consonant → double the m.' },
        { type: 'fill', prompt: 'Lina is ___ (make) a cake.', answers: ['making'], explain: 'make ends in -e → drop the e: making.' },
        { type: 'match', prompt: 'Match each verb with its -ing form.', pairs: [['run', 'running'], ['ride', 'riding'], ['play', 'playing'], ['get', 'getting']] },
        { type: 'tf', prompt: '“I am sitting next to the window” is correct.', answer: true },
        { type: 'order', prompt: 'Put the words in order to make a sentence.', items: ['My', 'father', 'is', 'cooking', 'dinner'] },
      ],
    },
    {
      id: 'simple-or-continuous',
      title: 'Present Simple or Present Continuous?',
      rules: [
        {
          title: 'Habit or now?',
          points: ['*Present simple*: something we do *usually*, again and again.', '*Present continuous*: something happening *now*.'],
          examples: ['Rami *plays* football every Saturday. (habit)', 'Rami *is playing* football now. (now)'],
        },
        {
          title: 'Signal words',
          points: ['Present simple: *always, usually, often, sometimes, never, every day, on Mondays*.', 'Present continuous: *now, right now, at the moment, today, Look!, Listen!*'],
          examples: ['I *usually walk* to school, but today I *am taking* the bus.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'My grandmother ___ tea every afternoon.', options: ['drinks', 'is drinking', 'drink', 'are drinking'], answer: 0, explain: '“every afternoon” is a habit → present simple.' },
        { type: 'mcq', prompt: 'Be quiet! The baby ___.', options: ['sleeps', 'sleep', 'is sleeping', 'are sleeping'], answer: 2, explain: 'Happening now → present continuous.' },
        { type: 'fill', prompt: 'Look! It ___ (snow) on the mountains.', answers: ['is snowing'] },
        { type: 'fill', prompt: 'We often ___ (visit) our cousins in Saida.', answers: ['visit'], explain: '“often” → present simple; we → base verb.' },
        { type: 'sort', prompt: 'Which tense goes with each signal word?', groups: ['Present simple', 'Present continuous'], items: [['every day', 0], ['at the moment', 1], ['usually', 0], ['right now', 1], ['on Fridays', 0], ['Look!', 1]] },
        { type: 'tf', prompt: '“Sami is going to school by bus every day” is the best way to talk about a habit.', answer: false, explain: 'A habit (every day) → present simple: Sami goes to school by bus every day.' },
      ],
    },
    {
      id: 'stative-verbs',
      title: 'Stative Verbs',
      rules: [
        {
          title: 'What are stative verbs?',
          points: ['Some verbs describe *feelings, thoughts or owning*, not actions.', 'We usually do *not* use them with -ing. We use the *present simple*, even for now.'],
          examples: ['I *like* this song. (not “I am liking”)', 'She *knows* the answer. (not “is knowing”)'],
        },
        {
          title: 'Common stative verbs',
          points: ['Feelings: *like, love, hate, want, need*.', 'Thinking: *know, understand, remember, believe*.', 'Owning: *have* (= own), *belong*.'],
          tip: '“I am having a sandwich” is fine, because here have means “eat”. But “I have a sister” never takes -ing.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I ___ what you mean.', options: ['understand', 'am understanding', 'understanding', 'are understand'], answer: 0, explain: 'understand is a stative verb → present simple.' },
        { type: 'mcq', prompt: 'Karim ___ a new phone right now.', options: ['is wanting', 'wants', 'want', 'wanting'], answer: 1, explain: 'want is stative → no -ing, even with “right now”.' },
        { type: 'fill', prompt: 'This bag ___ (belong) to Hiba.', answers: ['belongs'] },
        { type: 'sort', prompt: 'Stative verb or action verb?', groups: ['Stative', 'Action'], items: [['know', 0], ['jump', 1], ['love', 0], ['write', 1], ['remember', 0], ['run', 1]] },
        { type: 'tf', prompt: '“She is knowing the way to the museum” is correct.', answer: false, explain: 'know is stative → She knows the way.' },
        { type: 'fill', prompt: 'We ___ (need) more chairs for the party.', answers: ['need'] },
      ],
    },
    {
      id: 'questions-negatives',
      title: 'Questions and Negatives',
      rules: [
        {
          title: 'Present simple',
          points: ['Negative: *don’t / doesn’t + base verb*.', 'Question: *Do / Does + subject + base verb?*', 'Use *does / doesn’t* with he, she, it.'],
          examples: ['He *doesn’t like* fish.', '*Do* you *live* in Beirut? — Yes, I do.'],
          tip: 'After does / doesn’t, the verb has no -s: “Does she play?” not “Does she plays?”',
        },
        {
          title: 'Present continuous',
          points: ['Negative: *am not / isn’t / aren’t + verb-ing*.', 'Question: put *am / is / are* first.'],
          examples: ['They *aren’t sleeping*.', '*Is* Lina *reading*? — No, she isn’t.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: '___ your brother like basketball?', options: ['Do', 'Does', 'Is', 'Are'], answer: 1, explain: 'your brother = he → Does.' },
        { type: 'mcq', prompt: 'Choose the correct negative: “Maya speaks French.”', options: ['Maya don’t speak French.', 'Maya doesn’t speaks French.', 'Maya doesn’t speak French.', 'Maya isn’t speak French.'], answer: 2, explain: 'doesn’t + base verb (no -s).' },
        { type: 'fill', prompt: 'We ___ (not / play) now. We are doing homework. (short form)', answers: ['aren’t playing', 'aren\'t playing', 'are not playing'] },
        { type: 'fill', prompt: '___ the children watching TV?', answers: ['Are'] },
        { type: 'order', prompt: 'Make a question.', items: ['Do', 'you', 'walk', 'to', 'school'] },
        { type: 'match', prompt: 'Match each question with its short answer.', pairs: [['Does Rami swim?', 'Yes, he does.'], ['Are you cold?', 'No, I’m not.'], ['Is it raining?', 'Yes, it is.'], ['Do they live here?', 'No, they don’t.']] },
        { type: 'tf', prompt: '“Does she likes chocolate?” is correct.', answer: false, explain: 'After does, use the base verb: Does she like chocolate?' },
      ],
    },
  ],
};
