import type { Unit } from '../types';

export const g7English: Unit = {
  id: 'g7-english-tenses',
  grade: 7,
  subject: 'english',
  title: 'Verb Tenses',
  summary: 'Present, past and future: how to form each tense and when to use it.',
  lessons: [
    {
      id: 'present-simple',
      title: 'The Present Simple',
      rules: [
        {
          title: 'When do we use it?',
          points: [
            'For *habits and routines*: things we do again and again.',
            'For *facts and general truths*: things that are always true.',
            'With timetables: The bus *leaves* at 7:30.',
          ],
          examples: ['I *walk* to school every day.', 'Water *boils* at 100 °C.', 'My brother *plays* football on Saturdays.'],
        },
        {
          title: 'How do we form it?',
          points: [
            'I / you / we / they + *base verb*: They *read*.',
            'He / she / it + *verb + s*: She *reads*.',
            'Verbs ending in -s, -sh, -ch, -x, -o add *-es*: watch → watch*es*, go → go*es*.',
            'Consonant + y → *-ies*: study → stud*ies*. (But vowel + y just adds -s: play → play*s*.)',
          ],
        },
        {
          title: 'Negatives and questions',
          points: ['Negative: *do not (don’t)* / *does not (doesn’t)* + base verb.', 'Question: *Do* / *Does* + subject + base verb?'],
          examples: ['He *doesn’t like* fish.', '*Does* she *speak* French? — Yes, she does.'],
          tip: 'After does / doesn’t, the verb loses its -s: She doesn’t play (not “doesn’t plays”).',
        },
        {
          title: 'Signal words',
          points: ['always, usually, often, sometimes, rarely, never, every day, on Mondays, once a week'],
          tip: 'Adverbs of frequency go *before* the main verb but *after* “be”: She *always* walks. She is *always* late.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'My sister ___ the piano every evening.', options: ['play', 'plays', 'is playing', 'playing'], answer: 1, explain: 'A routine with “she” → verb + s: plays.' },
        { type: 'fill', prompt: 'The sun ___ (rise) in the east.', answers: ['rises'], explain: 'A general truth, “the sun” = it → rises.' },
        { type: 'fill', prompt: 'Karim ___ (watch) the news every night.', answers: ['watches'], explain: 'watch ends in -ch → add -es.' },
        { type: 'fill', prompt: 'She ___ (study) English and French.', answers: ['studies'], explain: 'consonant + y → -ies.' },
        { type: 'mcq', prompt: 'Choose the correct negative: “Rami likes coffee.”', options: ['Rami don’t like coffee.', 'Rami doesn’t likes coffee.', 'Rami doesn’t like coffee.', 'Rami not like coffee.'], answer: 2, explain: 'doesn’t + base verb (no -s).' },
        { type: 'mcq', prompt: '___ your parents work in Beirut?', options: ['Do', 'Does', 'Are', 'Is'], answer: 0, explain: '“your parents” = they → Do.' },
        { type: 'order', prompt: 'Put the words in order to make a correct sentence.', items: ['We', 'never', 'eat', 'fast', 'food'], explain: 'Frequency adverb before the main verb: We never eat fast food.' },
        { type: 'tf', prompt: '“He go to school by bus” is correct.', answer: false, explain: 'With he → goes.' },
        { type: 'sort', prompt: 'Which form is correct with each subject?', groups: ['plays', 'play'], items: [['my friend', 0], ['the children', 1], ['I', 1], ['our cat', 0], ['you and Sara', 1]], explain: 'he / she / it (one person or thing) → plays.' },
      ],
    },
    {
      id: 'present-continuous',
      title: 'The Present Continuous',
      rules: [
        {
          title: 'When do we use it?',
          points: [
            'For actions happening *now*, at the moment of speaking.',
            'For *temporary* situations around now: I’m reading a great book this week.',
            'For *fixed future plans*: We’re visiting my grandmother on Sunday.',
          ],
          examples: ['Look! It *is raining*.', 'The students *are writing* a test right now.'],
        },
        {
          title: 'How do we form it?',
          points: ['*am / is / are + verb-ing*', 'Spelling: make → mak*ing* (drop -e); swim → swi*mming* (one vowel + one consonant → double); lie → l*ying*.'],
          examples: ['I *am* (I’m) work*ing*.', 'She *is not* (isn’t) sleep*ing*.', '*Are* they play*ing*?'],
        },
        {
          title: 'Present simple or present continuous?',
          points: ['Simple = habit / always true. Continuous = now / temporary.', 'Signal words for continuous: *now, right now, at the moment, today, Look!, Listen!*'],
          examples: ['He *plays* tennis every Friday, but today he *is playing* football.'],
          tip: '*Stative verbs* (like, love, hate, know, want, need, believe, understand) are not normally used in the continuous: I know the answer (not “I am knowing”).',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Listen! The baby ___.', options: ['cries', 'is crying', 'cry', 'are crying'], answer: 1, explain: '“Listen!” → happening now.' },
        { type: 'fill', prompt: 'We ___ (swim) in the sea at the moment.', answers: ['are swimming', "'re swimming"], explain: 'swim → swimming (double m).' },
        { type: 'fill', prompt: 'Maya ___ (write) an email right now.', answers: ['is writing', "'s writing"], explain: 'write → writing (drop the -e).' },
        { type: 'mcq', prompt: 'I ___ the answer to this question.', options: ['am knowing', 'know', 'knowing', 'am know'], answer: 1, explain: '“know” is a stative verb → present simple.' },
        { type: 'mcq', prompt: 'She usually ___ to school, but today she ___ the bus.', options: ['walks / takes', 'is walking / takes', 'walks / is taking', 'walk / is taking'], answer: 2, explain: 'usually → simple; today (temporary) → continuous.' },
        { type: 'sort', prompt: 'Simple or continuous? Sort the signal words.', groups: ['Present simple', 'Present continuous'], items: [['every day', 0], ['right now', 1], ['always', 0], ['at the moment', 1], ['on Sundays', 0], ['Look!', 1]] },
        { type: 'tf', prompt: '“They are playing football every Saturday.” is the best way to describe a habit.', answer: false, explain: 'A regular habit → They play football every Saturday.' },
        { type: 'order', prompt: 'Make a question.', items: ['Are', 'you', 'listening', 'to', 'me', '?'] },
      ],
    },
    {
      id: 'past-simple',
      title: 'The Past Simple',
      rules: [
        {
          title: 'When do we use it?',
          points: ['For *finished actions* at a definite time in the past.', 'For a *series of actions* in a story: He opened the door, looked around and went in.'],
          examples: ['We *visited* Byblos last summer.', 'Columbus *sailed* to America in 1492.'],
        },
        {
          title: 'Regular and irregular verbs',
          points: [
            'Regular verbs add *-ed*: play → play*ed*, live → live*d*, stop → sto*pped*, carry → carr*ied*.',
            'Irregular verbs have their own forms and must be learnt: go → *went*, see → *saw*, eat → *ate*, buy → *bought*, write → *wrote*, take → *took*.',
            'be → *was* (I / he / she / it), *were* (you / we / they).',
          ],
        },
        {
          title: 'Negatives and questions',
          points: ['Negative: *did not (didn’t)* + base verb.', 'Question: *Did* + subject + base verb?'],
          examples: ['I *didn’t see* the film.', '*Did* you *finish* your homework?'],
          tip: 'After did / didn’t use the base verb: Did he go? (not “Did he went?”).',
        },
        { title: 'Signal words', points: ['yesterday, last week / month / year, ago, in 2019, when I was young'] },
      ],
      questions: [
        { type: 'fill', prompt: 'Yesterday we ___ (go) to the museum.', answers: ['went'], explain: 'go → went (irregular).' },
        { type: 'fill', prompt: 'She ___ (stop) the car at the red light.', answers: ['stopped'], explain: 'stop → stopped (double p).' },
        { type: 'fill', prompt: 'The baby ___ (cry) all night.', answers: ['cried'], explain: 'consonant + y → -ied.' },
        { type: 'match', prompt: 'Match each verb with its past form.', pairs: [['buy', 'bought'], ['write', 'wrote'], ['see', 'saw'], ['take', 'took'], ['eat', 'ate']] },
        { type: 'mcq', prompt: 'Where ___ you last weekend?', options: ['was', 'were', 'did', 'are'], answer: 1, explain: 'be with “you” → were.' },
        { type: 'mcq', prompt: 'Choose the correct sentence.', options: ['Did they went home?', 'Did they go home?', 'Do they went home?', 'They did went home?'], answer: 1, explain: 'Did + base verb.' },
        { type: 'mcq', prompt: 'I ___ my keys two days ago.', options: ['lose', 'have lost', 'lost', 'am losing'], answer: 2, explain: '“two days ago” = finished time → past simple.' },
        { type: 'tf', prompt: '“He didn’t called me.” is correct.', answer: false, explain: 'didn’t + base verb → He didn’t call me.' },
      ],
    },
    {
      id: 'past-continuous',
      title: 'The Past Continuous',
      rules: [
        {
          title: 'When do we use it?',
          points: [
            'For an action *in progress* at a moment in the past: At 8 p.m. I was doing my homework.',
            'For a *longer background action* interrupted by a shorter one (past simple).',
            'For two actions happening *at the same time* (with while).',
          ],
          examples: ['I *was reading* when the phone *rang*.', '*While* Dad *was cooking*, Mum *was setting* the table.'],
        },
        { title: 'How do we form it?', points: ['*was / were + verb-ing*', 'I / he / she / it → was; you / we / they → were.'], examples: ['They *weren’t listening*.', '*Was* it *snowing*?'] },
        {
          title: 'When or while?',
          points: ['*when* + short action (past simple): …when the bell rang.', '*while* + long action (past continuous): While we were playing, …'],
          tip: 'The short action that interrupts is in the past simple, not the continuous.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I ___ TV when the lights went out.', options: ['watched', 'was watching', 'were watching', 'am watching'], answer: 1, explain: 'Long background action → past continuous.' },
        { type: 'mcq', prompt: 'While they were walking home, it ___ to rain.', options: ['started', 'was starting', 'starts', 'start'], answer: 0, explain: 'The short interrupting action → past simple.' },
        { type: 'fill', prompt: 'At 9 o’clock last night, we ___ (sleep).', answers: ['were sleeping'], explain: 'In progress at a past moment.' },
        { type: 'fill', prompt: 'What ___ you ___ (do) at 5 p.m. yesterday? (write both words: “were … doing”)', answers: ['were doing', 'were ... doing', 'were…doing'], explain: 'Question: were + subject + verb-ing.' },
        { type: 'mcq', prompt: '___ I was cooking, the doorbell rang.', options: ['When', 'While', 'During', 'Because'], answer: 1, explain: 'while + long action.' },
        { type: 'tf', prompt: '“She was opening the door when I was arriving.” is the best sentence.', answer: false, explain: 'The short action uses the past simple: …when I arrived.' },
        { type: 'sort', prompt: 'Which form goes with each subject?', groups: ['was', 'were'], items: [['the dog', 0], ['my friends', 1], ['I', 0], ['you', 1], ['Lina and I', 1]] },
      ],
    },
    {
      id: 'future',
      title: 'The Future: will and going to',
      rules: [
        {
          title: 'will + base verb',
          points: ['*Predictions* based on opinion: I think it *will* rain.', '*Decisions made now*, at the moment of speaking: I’m thirsty. I*’ll get* some water.', '*Promises and offers*: I *will help* you.'],
          examples: ['She *won’t* (will not) be late.', '*Will* you *come* to my party?'],
        },
        {
          title: 'be going to + base verb',
          points: ['*Plans and intentions* decided before: We*’re going to visit* Tyre next week.', '*Predictions with evidence* you can see now: Look at those clouds! It*’s going to rain*.'],
          examples: ['I *am not going to* buy it.', '*Are* you *going to* study tonight?'],
        },
        { title: 'Signal words', points: ['tomorrow, next week / year, soon, in two days, tonight, I think…, probably'], tip: 'Ask yourself: decided before (going to) or deciding now (will)?' },
      ],
      questions: [
        { type: 'mcq', prompt: '“The phone is ringing.” — “I ___ answer it.”', options: ['will', 'am going to', 'going to', 'am'], answer: 0, explain: 'A decision made now → will.' },
        { type: 'mcq', prompt: 'We have bought the tickets. We ___ travel to Paris in July.', options: ['will', 'are going to', 'going', 'shall to'], answer: 1, explain: 'A plan made before → going to.' },
        { type: 'mcq', prompt: 'Look at that glass on the edge! It ___ fall.', options: ['will', 'is going to', 'goes', 'is falling to'], answer: 1, explain: 'Evidence you can see → going to.' },
        { type: 'fill', prompt: 'I promise I ___ (not / tell) anyone. (use the short form)', answers: ["won't tell", 'won’t tell'], explain: 'Promise → will; negative short form = won’t.' },
        { type: 'fill', prompt: 'They ___ (be) famous one day, I think. (use will)', answers: ['will be', "'ll be"], explain: 'Opinion prediction → will.' },
        { type: 'sort', prompt: 'will or going to?', groups: ['will', 'going to'], items: [['A promise', 0], ['A plan made last week', 1], ['A decision made right now', 0], ['Dark clouds in the sky', 1], ['An offer to help', 0]] },
        { type: 'order', prompt: 'Make a question.', items: ['Are', 'you', 'going', 'to', 'join', 'the', 'club', '?'] },
      ],
    },
  ],
};
