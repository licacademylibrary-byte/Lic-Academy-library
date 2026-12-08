import type { Unit } from '../types';

export const g6EnglishPast: Unit = {
  id: 'g6-english-past',
  grade: 6,
  subject: 'english',
  title: 'The Past Simple',
  summary: 'Talking about finished actions: regular and irregular verbs, was and were, negatives, questions and past time words.',
  lessons: [
    {
      id: 'regular-verbs',
      title: 'Regular Verbs: -ed and Spelling',
      rules: [
        {
          title: 'When do we use it?',
          points: ['The *past simple* is for actions that *finished* in the past.', 'The verb is the *same for every subject*: I played, she played, they played.'],
          examples: ['Yesterday I *cleaned* my room.', 'Lina *visited* her grandmother last Sunday.'],
        },
        {
          title: 'Adding -ed',
          points: [
            'Most verbs add *-ed*: walk → walked, open → opened.',
            'Verbs ending in *-e* add *-d*: like → liked, dance → danced.',
            'Consonant + *y* → *-ied*: study → studied. Vowel + y adds -ed: play → played.',
            'Short verbs with one vowel + one consonant *double* it: stop → stopped, plan → planned.',
          ],
        },
      ],
      questions: [
        { type: 'fill', prompt: 'We ___ (watch) a funny film last night.', answers: ['watched'] },
        { type: 'fill', prompt: 'Rami ___ (carry) the heavy box upstairs.', answers: ['carried'], explain: 'Consonant + y → -ied.' },
        { type: 'fill', prompt: 'The bus ___ (stop) near the school.', answers: ['stopped'], explain: 'stop: one vowel + one consonant → double the p.' },
        { type: 'mcq', prompt: 'What is the past of “enjoy”?', options: ['enjoied', 'enjoyed', 'enjoyd', 'enjoyied'], answer: 1, explain: 'Vowel + y → just add -ed.' },
        { type: 'match', prompt: 'Match each verb with its past form.', pairs: [['smile', 'smiled'], ['cry', 'cried'], ['jump', 'jumped'], ['drop', 'dropped']] },
        { type: 'tf', prompt: 'In the past simple, “she” and “they” use the same verb form.', answer: true },
      ],
    },
    {
      id: 'irregular-verbs',
      title: 'Common Irregular Verbs',
      rules: [
        {
          title: 'Irregular verbs',
          points: ['Many common verbs do *not* add -ed. We learn their past forms by heart.'],
          examples: ['go → *went* · come → *came* · see → *saw* · eat → *ate*', 'have → *had* · do → *did* · make → *made* · get → *got*', 'buy → *bought* · write → *wrote* · take → *took* · give → *gave*'],
        },
        {
          title: 'Some never change',
          points: ['A few verbs are the *same* in the present and the past: *put, cut, read, hit*.'],
          examples: ['I *put* my bag on the chair yesterday.'],
          tip: '*read* looks the same in the past, but we say it like “red”.',
        },
      ],
      questions: [
        { type: 'fill', prompt: 'Last summer we ___ (go) to Byblos.', answers: ['went'] },
        { type: 'fill', prompt: 'Maya ___ (write) a letter to her friend.', answers: ['wrote'] },
        { type: 'mcq', prompt: 'I ___ a lion at the zoo on Saturday.', options: ['seed', 'saw', 'seen', 'see'], answer: 1 },
        { type: 'match', prompt: 'Match each verb with its past form.', pairs: [['buy', 'bought'], ['eat', 'ate'], ['take', 'took'], ['make', 'made'], ['give', 'gave']] },
        { type: 'sort', prompt: 'Regular or irregular verb?', groups: ['Regular (-ed)', 'Irregular'], items: [['walk', 0], ['come', 1], ['play', 0], ['have', 1], ['open', 0], ['get', 1]] },
        { type: 'tf', prompt: 'The past of “cut” is “cutted”.', answer: false, explain: '“cut” does not change: cut → cut.' },
      ],
    },
    {
      id: 'was-were',
      title: 'was and were',
      rules: [
        {
          title: 'The past of “be”',
          points: ['I / he / she / it → *was*.', 'you / we / they → *were*.'],
          examples: ['I *was* tired yesterday.', 'The shops *were* closed on Sunday.'],
        },
        {
          title: 'Negatives and questions',
          points: ['Negative: *wasn’t / weren’t*.', 'Question: put *was / were* first.'],
          examples: ['It *wasn’t* cold.', '*Were* you at home? — Yes, I was.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'My friends ___ at the beach yesterday.', options: ['was', 'were', 'is', 'be'], answer: 1, explain: 'my friends = they → were.' },
        { type: 'fill', prompt: 'The weather ___ very hot last week.', answers: ['was'] },
        { type: 'fill', prompt: 'We ___ (not) late for the lesson. (short form)', answers: ['weren’t', 'weren\'t'] },
        { type: 'sort', prompt: 'was or were?', groups: ['was', 'were'], items: [['I', 0], ['you', 1], ['my sister', 0], ['Rami and Karim', 1], ['it', 0], ['we', 1]] },
        { type: 'mcq', prompt: '___ Lina at school on Monday?', options: ['Were', 'Was', 'Did', 'Is'], answer: 1, explain: 'Lina = she → Was.' },
        { type: 'tf', prompt: '“They was happy with the result” is correct.', answer: false, explain: 'they → were.' },
      ],
    },
    {
      id: 'negatives-questions',
      title: 'Negatives and Questions with did',
      rules: [
        {
          title: 'Negatives',
          points: ['Use *didn’t (did not) + base verb* for every subject.'],
          examples: ['I *didn’t watch* TV.', 'She *didn’t go* to the party.'],
          tip: 'After didn’t, use the *base verb*: “He didn’t go” (not “didn’t went”).',
        },
        {
          title: 'Questions',
          points: ['*Did + subject + base verb?*', 'Short answers: *Yes, I did. / No, I didn’t.*'],
          examples: ['*Did* you *finish* your homework? — Yes, I did.', 'Where *did* they *eat*?'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Choose the correct negative: “Karim bought a new bag.”', options: ['Karim didn’t bought a new bag.', 'Karim didn’t buy a new bag.', 'Karim not bought a new bag.', 'Karim doesn’t bought a new bag.'], answer: 1, explain: 'didn’t + base verb: buy.' },
        { type: 'fill', prompt: '___ you see the match last night?', answers: ['Did'] },
        { type: 'fill', prompt: 'Did Maya ___ (call) you yesterday?', answers: ['call'], explain: 'After did, use the base verb.' },
        { type: 'order', prompt: 'Make a question.', items: ['Did', 'they', 'visit', 'the', 'museum'] },
        { type: 'match', prompt: 'Match each question with its short answer.', pairs: [['Did you like the film?', 'Yes, I did.'], ['Did Rami come?', 'No, he didn’t.'], ['Were you tired?', 'Yes, I was.']] },
        { type: 'tf', prompt: '“We didn’t went to school on Sunday” is correct.', answer: false, explain: 'didn’t + base verb: We didn’t go.' },
      ],
    },
    {
      id: 'past-time-expressions',
      title: 'Past Time Expressions',
      rules: [
        {
          title: 'Words that show the past',
          points: ['*yesterday*, *yesterday morning*', '*last* night / week / month / year / Saturday', 'two days *ago*, an hour *ago*', '*in* 2020, *in* May, *when I was* small'],
          examples: ['I met Hiba *two days ago*.', 'We moved to Saida *in 2021*.'],
        },
        {
          title: 'Where does “ago” go?',
          points: ['*ago* comes *after* the time: three years ago, ten minutes ago.'],
          tip: 'Say “last night” but “yesterday morning” (not “last morning”).',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I phoned my aunt two hours ___.', options: ['last', 'ago', 'yesterday', 'next'], answer: 1 },
        { type: 'mcq', prompt: 'Which sentence is in the past simple?', options: ['I play tennis every week.', 'I am playing tennis now.', 'I played tennis last week.', 'I will play tennis tomorrow.'], answer: 2 },
        { type: 'fill', prompt: 'We went to the cinema ___ Friday.', answers: ['last'] },
        { type: 'sort', prompt: 'Past or present time word?', groups: ['Past', 'Present'], items: [['yesterday', 0], ['now', 1], ['last month', 0], ['every day', 1], ['a week ago', 0], ['at the moment', 1]] },
        { type: 'tf', prompt: '“Last morning I had eggs” is correct.', answer: false, explain: 'We say “yesterday morning”.' },
        { type: 'fill', prompt: 'Karim ___ (be) born in 2014.', answers: ['was'] },
      ],
    },
  ],
};
