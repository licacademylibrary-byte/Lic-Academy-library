import type { Unit } from '../types';

export const g8EnglishFuture: Unit = {
  id: 'g8-english-future',
  grade: 8,
  subject: 'english',
  title: 'Talking About the Future',
  summary: 'will and shall, be going to, the present continuous and present simple for the future, future time clauses and choosing the right future form.',
  lessons: [
    {
      id: 'g8-will-shall',
      title: 'will and shall',
      rules: [
        {
          title: 'Form',
          points: ['*will + base verb* for every subject: I / you / she / they *will go*.', 'Short form: I*’ll*, she*’ll*, they*’ll*. Negative: *will not = won’t*.', 'Question: *Will* + subject + base verb?'],
          examples: ['She*’ll* call you later. · They *won’t* be at home. · *Will* you help me?'],
          tip: 'No *to* after will: “I will to go” ✗ → I will go ✓.',
        },
        {
          title: 'Uses of will',
          points: ['*Predictions* based on opinion or belief: I think Lebanon *will win* the match.', '*Decisions made now*, at the moment of speaking: It’s cold. I*’ll close* the window.', '*Promises, offers and refusals*: I*’ll* pay you back tomorrow. · The car *won’t* start!', '*Future facts*: The sun *will set* at 6:45 tomorrow.'],
          examples: ['I *think* / I’m *sure* / *probably* / *perhaps* are often used with will.'],
        },
        {
          title: 'shall for offers and suggestions',
          points: ['With *I* and *we*, use *Shall* in questions to *offer* or *suggest*.'],
          examples: ['*Shall I* carry your bag? (offer)', '*Shall we* go to the beach? (suggestion)'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: '“I’ve forgotten my pen.” — “Don’t worry. I ___ you mine.”', options: ['lend', 'will lend', 'am lending', 'lent'], answer: 1, explain: 'A decision or offer made at the moment of speaking → will.' },
        { type: 'fill', prompt: 'I promise I ___ (not / be) late again. Use the short form.', answers: ['won’t be', "won't be"], explain: 'Promise → will; will not = won’t.' },
        { type: 'mcq', prompt: '___ we meet in front of the cinema at seven?', options: ['Will', 'Shall', 'Do', 'Are'], answer: 1, explain: 'A suggestion with “we” → Shall we…?' },
        { type: 'sort', prompt: 'What is will used for in each sentence?', groups: ['Prediction', 'Decision made now', 'Promise'], items: [['I think it will be hot tomorrow.', 0], ['The doorbell! I’ll open it.', 1], ['I’ll always remember you.', 2], ['Robots will do most jobs one day.', 0], ['I’m hungry. I’ll make a sandwich.', 1], ['I’ll give it back on Monday, I swear.', 2]] },
        { type: 'tf', prompt: '“She will to travel to Dubai next year.” is correct.', answer: false, explain: 'No “to” after will: She will travel…' },
        { type: 'order', prompt: 'Make a question.', items: ['Will', 'you', 'come', 'to', 'my', 'party?'] },
      ],
    },
    {
      id: 'g8-going-to',
      title: 'be going to or will?',
      rules: [
        {
          title: 'be going to + base verb',
          points: ['*am / is / are + going to + base verb*.', '*Plans and intentions* decided *before* speaking: I*’m going to study* medicine.', '*Predictions with evidence* you can see now: Look at the sky! It*’s going to rain*.'],
          examples: ['We *aren’t going to* stay long. · *Is* he *going to* sell his car?'],
        },
        {
          title: 'Choosing between them',
          points: ['Decided *before* → *going to*. Deciding *now* → *will*.', 'Prediction from *opinion* → *will*. Prediction from *evidence* → *going to*.'],
          examples: ['“We need bread.” — “I know. I*’m going to buy* some later.” (already planned)', '“We need bread.” — “Oh! I*’ll buy* some.” (decided now)'],
          tip: 'Don’t forget *be*: “I going to call him” ✗ → I*’m* going to call him ✓.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Rami has saved money for months. He ___ a new bike.', options: ['will buy', 'is going to buy', 'buys', 'going to buy'], answer: 1, explain: 'A plan made before → going to.' },
        { type: 'mcq', prompt: 'Be careful! That ladder isn’t safe. You ___ fall!', options: ['will', 'are going to', 'going to', 'shall'], answer: 1, explain: 'There is evidence now (the unsafe ladder) → going to.' },
        { type: 'mcq', prompt: '“There’s no milk.” — “Really? I ___ get some from the shop.”', options: ['’ll', '’m going to', 'go to', 'am'], answer: 0, explain: 'The speaker didn’t know before; the decision is made now → will.' },
        { type: 'fill', prompt: 'Lina and Maya ___ (visit) Byblos next weekend. They booked the hotel yesterday. Use going to.', answers: ['are going to visit', "'re going to visit", '’re going to visit'], explain: 'A plan → are going to + base verb.' },
        { type: 'sort', prompt: 'will or going to?', groups: ['will', 'going to'], items: [['I think you’ll like this book.', 0], ['Look at the clouds — it’s going to storm.', 1], ['I’ve decided: I’m going to learn the guitar.', 1], ['Wait, I’ll help you with that box.', 0], ['She’s going to have a baby in May.', 1]] },
        { type: 'tf', prompt: '“I going to call my grandmother tonight.” is correct.', answer: false, explain: 'The verb be is missing: I’m going to call…' },
      ],
    },
    {
      id: 'g8-present-for-future',
      title: 'Present Tenses with a Future Meaning',
      rules: [
        {
          title: 'Present continuous: fixed arrangements',
          points: ['Use the *present continuous* for *arrangements* with a time and place — often with other people, already in your diary.', 'A future time word is usually given: tonight, on Friday, next week.'],
          examples: ['I*’m meeting* Karim at the café *at six*.', 'We*’re flying* to Paris *on Saturday*. (the tickets are booked)'],
        },
        {
          title: 'Present simple: timetables',
          points: ['Use the *present simple* for *timetables and schedules*: trains, buses, flights, films, school terms.'],
          examples: ['The bus to Tripoli *leaves* at 7:30 tomorrow.', 'The film *starts* at 8 p.m.', 'School *opens* on 15 September.'],
          tip: 'Personal arrangement → present continuous. Official timetable → present simple.',
        },
        {
          title: 'Arrangement or plan?',
          points: ['*going to* = an intention (you have decided).', '*present continuous* = an arrangement (it is organised: booked, agreed).', 'Often both are possible, but the continuous sounds more fixed.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The train to Beirut ___ at 9:15 tomorrow morning.', options: ['leaves', 'is leaving to', 'will leaving', 'leave'], answer: 0, explain: 'A timetable → present simple.' },
        { type: 'mcq', prompt: 'I can’t come on Thursday. I ___ the dentist at four.', options: ['see', 'am seeing', 'will see', 'saw'], answer: 1, explain: 'A fixed arrangement with a time → present continuous.' },
        { type: 'fill', prompt: 'What ___ you doing this weekend? Have you made any plans?', answers: ['are'], explain: 'Asking about arrangements → present continuous: What are you doing…?' },
        { type: 'sort', prompt: 'Which tense is best?', groups: ['Present simple (timetable)', 'Present continuous (arrangement)'], items: [['The match begins at 3 p.m.', 0], ['We’re having a party on Friday.', 1], ['The plane lands at 22:40.', 0], ['My uncle is arriving tomorrow.', 1], ['The museum closes at 5 on Sundays.', 0], ['I’m playing tennis with Nour after school.', 1]] },
        { type: 'tf', prompt: '“The concert starts at nine tonight.” uses the present simple because it is a schedule.', answer: true },
        { type: 'match', prompt: 'Match each sentence with its meaning.', pairs: [['The shop opens at 8.', 'a timetable'], ['I’m meeting Lina at noon.', 'an arrangement'], ['I’m going to save money.', 'an intention'], ['I think it’ll be fine.', 'an opinion prediction']] },
      ],
    },
    {
      id: 'g8-future-time-clauses',
      title: 'Future Time Clauses',
      rules: [
        {
          title: 'Present tense after time words',
          points: ['After *when, as soon as, before, after, until (till)* talking about the future, use the *present simple*, not will.', 'The main clause uses *will*, *going to* or an imperative.'],
          examples: ['I*’ll call* you *when* I *arrive*.', '*As soon as* the rain *stops*, we*’ll go* out.', 'Wait here *until* I *come* back.'],
          tip: '“When I will arrive” ✗ → When I arrive ✓. It is the same rule as after *if*.',
        },
        {
          title: 'Meanings',
          points: ['*when* = at the time that.', '*as soon as* = immediately when.', '*until* = up to the time that.', '*before / after* = earlier / later than.'],
        },
        {
          title: 'Commas',
          points: ['Time clause *first* → put a *comma* after it.', 'Time clause *second* → *no comma*.'],
          examples: ['*Before* you leave*,* turn off the lights.', 'Turn off the lights *before* you leave.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I’ll send you a message as soon as I ___ home.', options: ['will get', 'get', 'got', 'am going to get'], answer: 1, explain: 'After “as soon as” → present simple for the future.' },
        { type: 'mcq', prompt: 'When you ___ older, you will understand.', options: ['are', 'will be', 'were', 'be'], answer: 0, explain: 'After “when” → present simple.' },
        { type: 'fill', prompt: 'We won’t start the meeting until everybody ___ (arrive).', answers: ['arrives'], explain: 'After “until” → present simple; everybody → arrives.' },
        { type: 'mcq', prompt: 'Which sentence is correct?', options: ['After I will finish school, I’ll study in Beirut.', 'After I finish school, I study in Beirut tomorrow.', 'After I finish school, I’ll study in Beirut.', 'After I finished school, I’ll study in Beirut.'], answer: 2, explain: 'Present simple in the time clause, will in the main clause.' },
        { type: 'match', prompt: 'Match the halves.', pairs: [['Before you cross the road,', 'look both ways.'], ['As soon as the film ends,', 'we’ll go for a pizza.'], ['I’ll lend you the book', 'when I finish it.'], ['Stay inside', 'until the storm passes.']] },
        { type: 'tf', prompt: '“I’ll wait here until you will come back.” is correct.', answer: false, explain: 'No will after until: …until you come back.' },
        { type: 'order', prompt: 'Put the words in order.', items: ['When', 'the', 'bell', 'rings,', 'we’ll', 'leave.'] },
      ],
    },
    {
      id: 'g8-choosing-future',
      title: 'Choosing the Right Future Form',
      rules: [
        {
          title: 'Summary',
          points: ['*will*: opinion predictions, decisions made now, promises, offers.', '*be going to*: plans decided before, predictions with evidence.', '*present continuous*: fixed arrangements (time, place, people).', '*present simple*: timetables, and after *when / as soon as / until / before / after / if*.'],
        },
        {
          title: 'Ask yourself',
          points: ['Is it *organised* with a time? → present continuous.', 'Is it a *timetable*? → present simple.', 'Did I *decide before*? → going to. *Now*? → will.', 'Can I *see* it coming? → going to.'],
          examples: ['My flight *leaves* at 6, so I*’m getting* a taxi at 4. I think I*’ll sleep* on the plane.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Hurry up! The film ___ in five minutes.', options: ['starts', 'will be start', 'is going start', 'start'], answer: 0, explain: 'A cinema timetable → present simple.' },
        { type: 'mcq', prompt: '“This bag is so heavy!” — “I ___ it for you.”', options: ['carry', '’ll carry', '’m carrying', '’m going to carry'], answer: 1, explain: 'An offer made now → will.' },
        { type: 'mcq', prompt: 'Karim’s team is losing 4–0 with two minutes left. They ___ the match.', options: ['will win', 'are going to lose', 'lose', 'are losing to'], answer: 1, explain: 'A prediction from clear evidence → going to.' },
        { type: 'fill', prompt: 'I ___ (have) lunch with my grandparents on Sunday — we arranged it last week. Use the present continuous.', answers: ['am having', "'m having", '’m having'], explain: 'A fixed arrangement → present continuous.' },
        { type: 'sort', prompt: 'Which future form fits best?', groups: ['will', 'going to', 'present continuous'], items: [['I’m sure you’ll pass.', 0], ['Watch out! The glass is going to fall.', 1], ['We’re getting married in June — the hall is booked.', 2], ['OK, I’ll have the chicken, please.', 0], ['This year I’m going to read more books.', 1], ['Sami is coming for dinner at eight.', 2]] },
        { type: 'tf', prompt: 'We use the present simple for the future after “as soon as”.', answer: true },
      ],
    },
  ],
};
