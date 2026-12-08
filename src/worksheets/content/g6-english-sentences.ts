import type { Unit } from '../types';

export const g6EnglishSentences: Unit = {
  id: 'g6-english-sentences',
  grade: 6,
  subject: 'english',
  title: 'Sentences and Punctuation',
  summary: 'The four types of sentence, capital letters and full stops, joining ideas with and, but, because and so, question marks and commas in lists.',
  lessons: [
    {
      id: 'sentence-types',
      title: 'Types of Sentences',
      rules: [
        {
          title: 'What is a sentence?',
          points: ['A sentence is a group of words that makes *complete sense*.', 'It usually has a *subject* (who) and a *verb* (what they do).'],
          examples: ['*Maya* *reads*. (subject + verb)', '“In the park.” is not a sentence: there is no verb.'],
        },
        {
          title: 'Four types',
          points: [
            '*Statement*: gives information. It ends with a *full stop* (.).',
            '*Question*: asks something. It ends with a *question mark* (?).',
            '*Command*: tells someone to do something. It often starts with a verb.',
            '*Exclamation*: shows a strong feeling. It ends with an *exclamation mark* (!).',
          ],
          examples: ['Statement: Rami lives in Tripoli.', 'Question: Where do you live?', 'Command: Close the door, please.', 'Exclamation: What a great goal!'],
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each sentence with its type.', pairs: [['The shop opens at nine.', 'statement'], ['Do you like pizza?', 'question'], ['Sit down.', 'command'], ['What a lovely day!', 'exclamation']] },
        { type: 'mcq', prompt: 'Which one is a complete sentence?', options: ['After school.', 'My red bike.', 'Hiba plays the piano.', 'Very fast and happy.'], answer: 2, explain: 'It has a subject (Hiba) and a verb (plays).' },
        { type: 'mcq', prompt: 'What type of sentence is “Open your books.”?', options: ['a statement', 'a question', 'a command', 'an exclamation'], answer: 2, explain: 'It tells someone to do something and starts with a verb.' },
        { type: 'sort', prompt: 'Statement or question?', groups: ['Statement', 'Question'], items: [['It is cold today.', 0], ['Is it cold today?', 1], ['Karim has a cat.', 0], ['Where is my pen?', 1], ['We are late.', 0]] },
        { type: 'tf', prompt: '“How beautiful the sea is!” is an exclamation.', answer: true },
        { type: 'mcq', prompt: 'Which sentence is a command?', options: ['Lina is kind.', 'Please wash your hands.', 'Are you hungry?', 'What a big house!'], answer: 1 },
      ],
    },
    {
      id: 'capitals-full-stops',
      title: 'Capital Letters and Full Stops',
      rules: [
        {
          title: 'Capital letters',
          points: [
            'The *first word* of every sentence.',
            'The word *I*.',
            '*Names* of people, places, countries and languages: Lina, Byblos, Lebanon, Arabic.',
            '*Days* and *months*: Monday, April.',
          ],
          examples: ['On *Friday*, *Karim* and *I* went to *Jounieh*.'],
          tip: 'Seasons do not need a capital letter: summer, winter.',
        },
        {
          title: 'Full stops',
          points: ['A statement or a command ends with a *full stop*.', 'After a full stop, the next sentence starts with a *capital letter*.'],
          examples: ['I have a dog. *H*is name is Max.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which sentence uses capital letters correctly?', options: ['my cousin lives in paris.', 'My cousin lives in Paris.', 'My Cousin Lives In Paris.', 'my Cousin lives in Paris.'], answer: 1 },
        { type: 'sort', prompt: 'Does the word need a capital letter in the middle of a sentence?', groups: ['Capital letter', 'Small letter'], items: [['tuesday', 0], ['school', 1], ['french', 0], ['winter', 1], ['beirut', 0], ['teacher', 1]] },
        { type: 'mcq', prompt: 'Which word is written correctly?', options: ['june', 'June', 'jUne', 'JUNe'], answer: 1, explain: 'Months start with a capital letter, and the other letters are small.' },
        { type: 'tf', prompt: '“Rami and i are friends.” is written correctly.', answer: false, explain: 'The word “I” is always a capital letter.' },
        { type: 'mcq', prompt: 'How many sentences are there? “We went to the beach. The water was warm. We swam all day.”', options: ['one', 'two', 'three', 'four'], answer: 2, explain: 'Count the full stops: there are three.' },
        { type: 'mcq', prompt: 'Which is written correctly?', options: ['I like apples. my sister likes pears.', 'I like apples. My sister likes pears.', 'I like apples my sister likes pears.', 'i like apples. My sister likes pears.'], answer: 1 },
      ],
    },
    {
      id: 'and-but',
      title: 'Joining Ideas with and and but',
      rules: [
        {
          title: 'and',
          points: ['*and* adds a *similar* idea.'],
          examples: ['I like swimming *and* I like running.', 'Lina sings *and* dances.'],
        },
        {
          title: 'but',
          points: ['*but* shows a *different* or *opposite* idea.'],
          examples: ['The cake looks nice, *but* it tastes bad.', 'I wanted to play, *but* I was tired.'],
          tip: 'We usually put a comma before *but* when it joins two sentences.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Rami is tall, ___ his brother is short.', options: ['and', 'but', 'so', 'because'], answer: 1, explain: 'tall and short are opposites → but.' },
        { type: 'fill', prompt: 'I bought a pen ___ a ruler. (adding)', answers: ['and'] },
        { type: 'fill', prompt: 'The test was hard, ___ I passed it. (opposite)', answers: ['but'] },
        { type: 'sort', prompt: 'and or but?', groups: ['and', 'but'], items: [['I like tea ___ I like coffee.', 0], ['It is sunny ___ it is cold.', 1], ['She is clever ___ kind.', 0], ['He ran fast ___ he missed the bus.', 1]] },
        { type: 'tf', prompt: '“but” joins two ideas that are the same.', answer: false, explain: '“but” joins different or opposite ideas. “and” adds a similar idea.' },
        { type: 'order', prompt: 'Make a sentence.', items: ['It', 'is', 'raining', 'but', 'we', 'are', 'happy'] },
      ],
    },
    {
      id: 'because-so',
      title: 'Joining Ideas with because and so',
      rules: [
        {
          title: 'because = the reason',
          points: ['*because* tells us *why*. It answers the question “Why?”.'],
          examples: ['I stayed at home *because* I was ill.', 'Why are you happy? *Because* it is the weekend!'],
        },
        {
          title: 'so = the result',
          points: ['*so* tells us *what happened next*, the result.', 'We usually put a *comma* before *so*.'],
          examples: ['I was ill, *so* I stayed at home.', 'It was hot, *so* we went to the beach.'],
          tip: 'The same two ideas, two ways: reason + *because*, result + *so*.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I am wearing a coat ___ it is cold.', options: ['so', 'because', 'but', 'and'], answer: 1, explain: 'It is cold is the reason → because.' },
        { type: 'mcq', prompt: 'I was hungry, ___ I ate a sandwich.', options: ['because', 'so', 'but', 'or'], answer: 1, explain: 'Eating a sandwich is the result → so.' },
        { type: 'fill', prompt: 'Lina is smiling ___ she got a good mark. (reason)', answers: ['because'] },
        { type: 'fill', prompt: 'The road was closed, ___ we took another way. (result)', answers: ['so'] },
        { type: 'match', prompt: 'Match the beginnings with the endings.', pairs: [['I missed the bus', 'because I woke up late.'], ['It started to rain,', 'so we went inside.'], ['Karim drank some water', 'because he was thirsty.']] },
        { type: 'tf', prompt: 'In “It was late, so I went to bed”, “so” shows the result.', answer: true },
      ],
    },
    {
      id: 'question-marks-commas',
      title: 'Question Marks and Commas in Lists',
      rules: [
        {
          title: 'Question marks',
          points: ['Every question ends with a *question mark* (?), not a full stop.', 'Questions often start with *question words* (what, where, who, when, why, how) or with *do, does, is, are, can*.'],
          examples: ['*Where* is the library?', '*Can* you help me?'],
        },
        {
          title: 'Commas in lists',
          points: ['Put a *comma* between the things in a list.', 'Before the *last* thing, use *and* (or *or*), usually without a comma.'],
          examples: ['I bought eggs*,* milk*,* bread and cheese.', 'Do you want tea*,* coffee or juice?'],
          tip: 'Do not put a comma before the first thing: “I like red, blue and green.”',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which sentence needs a question mark at the end?', options: ['I live in Zahle', 'Where do you live', 'Please come here', 'My bag is blue'], answer: 1 },
        { type: 'mcq', prompt: 'Which list is punctuated correctly?', options: ['We need, pens pencils and paper.', 'We need pens, pencils, and, paper.', 'We need pens, pencils and paper.', 'We need pens pencils, and paper.'], answer: 2 },
        { type: 'sort', prompt: 'Full stop or question mark at the end?', groups: ['Full stop', 'Question mark'], items: [['Rami has two sisters', 0], ['Has Rami got a sister', 1], ['What time is it', 1], ['The film starts at six', 0], ['Can you swim', 1]] },
        { type: 'tf', prompt: 'In a list, we usually put “and” before the last thing.', answer: true },
        { type: 'mcq', prompt: 'How many commas does this sentence need? “In my bag I have a book a pen a ruler and an eraser.”', options: ['one', 'two', 'three', 'four'], answer: 1, explain: 'a book, a pen, a ruler and an eraser → two commas.' },
        { type: 'fill', prompt: 'Complete the list: “Lebanon, Syria ___ Jordan are countries.”', answers: ['and'] },
      ],
    },
  ],
};
