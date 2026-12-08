import type { Unit } from '../types';

export const g6EnglishArticles: Unit = {
  id: 'g6-english-articles',
  grade: 6,
  subject: 'english',
  title: 'Articles and Quantity',
  summary: 'a, an, the or no article, countable and uncountable nouns, some and any, and much, many and a lot of.',
  lessons: [
    {
      id: 'a-an',
      title: 'a or an?',
      rules: [
        {
          title: 'One thing',
          points: ['We use *a* or *an* before *one* (singular) countable thing.', 'We use it when we talk about a thing for the *first time*, or about jobs.'],
          examples: ['I have *a* cat.', 'My uncle is *a* doctor.'],
        },
        {
          title: 'a or an? Listen to the sound!',
          points: ['*a* before a *consonant sound*: a book, a car, a university (“you-”).', '*an* before a *vowel sound* (a, e, i, o, u): an apple, an egg, an hour (h is silent).'],
          examples: ['*an* orange · *an* umbrella · *a* banana · *a* horse'],
          tip: 'It is the *sound*, not the letter: *an* hour, but *a* uniform.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I ate ___ apple at break.', options: ['a', 'an', 'the', 'some'], answer: 1 },
        { type: 'fill', prompt: 'Lina wants to be ___ teacher.', answers: ['a'] },
        { type: 'fill', prompt: 'We waited for ___ hour.', answers: ['an'], explain: 'The h in “hour” is silent, so it starts with a vowel sound.' },
        { type: 'sort', prompt: 'a or an?', groups: ['a', 'an'], items: [['dog', 0], ['egg', 1], ['ice cream', 1], ['table', 0], ['old man', 1], ['house', 0]] },
        { type: 'tf', prompt: 'We say “an university”.', answer: false, explain: '“university” starts with a “you” sound → a university.' },
        { type: 'mcq', prompt: 'Which is correct?', options: ['an elephant', 'a elephant', 'an pen', 'a umbrella'], answer: 0 },
      ],
    },
    {
      id: 'the-no-article',
      title: 'the or No Article',
      rules: [
        {
          title: 'the',
          points: [
            'We use *the* when we talk about something *again* (we know which one).',
            'We use *the* when there is only *one*: the sun, the moon, the sea.',
          ],
          examples: ['I saw *a* dog. *The* dog was black.', '*The* sun is very hot today.'],
        },
        {
          title: 'No article',
          points: ['We use *no article* for things *in general* (plurals and uncountable nouns).', 'No article before *names* of people, cities and most countries, and before *meals* and *sports*.'],
          examples: ['I like *cats*. (cats in general)', 'Karim lives in *Beirut*.', 'We play *football* after *lunch*.'],
          tip: 'Say “I like music” (not “I like the music”) when you mean music in general.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I bought a book and a pen. ___ book is about animals.', options: ['A', 'An', 'The', 'No article'], answer: 2, explain: 'We already know which book → the.' },
        { type: 'mcq', prompt: '___ moon is bright tonight.', options: ['A', 'The', 'An', 'Some'], answer: 1, explain: 'There is only one moon → the.' },
        { type: 'mcq', prompt: 'My brother loves ___ basketball.', options: ['a', 'an', 'the', 'no article'], answer: 3, explain: 'No article before sports.' },
        { type: 'tf', prompt: '“We live in the Saida” is correct.', answer: false, explain: 'No article before city names: We live in Saida.' },
        { type: 'sort', prompt: 'the or no article?', groups: ['the', 'No article'], items: [['___ sky', 0], ['___ breakfast', 1], ['___ Rami', 1], ['___ sea', 0], ['___ tennis', 1], ['___ sun', 0]] },
        { type: 'fill', prompt: 'There is a cat in our garden. ___ cat is white.', answers: ['The'] },
      ],
    },
    {
      id: 'countable-uncountable',
      title: 'Countable and Uncountable Nouns',
      rules: [
        {
          title: 'Countable nouns',
          points: ['We can *count* them: one apple, two apples.', 'They have a *singular* and a *plural*, and can take *a / an*.'],
          examples: ['a chair → three chairs · an egg → six eggs'],
        },
        {
          title: 'Uncountable nouns',
          points: ['We *cannot count* them. They have *no plural* and no a / an.', 'Many are liquids, foods or materials: *water, milk, rice, bread, sugar, money, homework, information*.', 'They take a *singular* verb: The water *is* cold.'],
          examples: ['some water · a glass of water (not “a water”, not “waters”)'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Countable or uncountable?', groups: ['Countable', 'Uncountable'], items: [['banana', 0], ['rice', 1], ['pencil', 0], ['milk', 1], ['friend', 0], ['sugar', 1], ['money', 1]] },
        { type: 'mcq', prompt: 'Which is correct?', options: ['two breads', 'a bread', 'some bread', 'an bread'], answer: 2, explain: 'bread is uncountable: no plural and no a / an.' },
        { type: 'fill', prompt: 'The milk ___ (be) in the fridge.', answers: ['is'], explain: 'Uncountable nouns take a singular verb.' },
        { type: 'tf', prompt: '“I have a lot of homeworks” is correct.', answer: false, explain: 'homework is uncountable: a lot of homework.' },
        { type: 'match', prompt: 'Match each container with a noun.', pairs: [['a bottle of', 'water'], ['a slice of', 'cake'], ['a bowl of', 'soup'], ['a cup of', 'tea']] },
      ],
    },
    {
      id: 'some-any',
      title: 'some and any',
      rules: [
        {
          title: 'some',
          points: ['Use *some* in *positive* sentences.', 'It goes with *plural* nouns and *uncountable* nouns.'],
          examples: ['There are *some* eggs in the box.', 'I need *some* sugar.'],
        },
        {
          title: 'any',
          points: ['Use *any* in *negative* sentences and *questions*.'],
          examples: ['There aren’t *any* eggs.', 'Is there *any* milk?'],
          tip: 'When we offer something, we use *some* in the question: Would you like *some* cake?',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'There are ___ apples on the table.', options: ['some', 'any', 'a', 'an'], answer: 0, explain: 'Positive sentence + plural → some.' },
        { type: 'mcq', prompt: 'Have you got ___ brothers?', options: ['some', 'any', 'a', 'much'], answer: 1, explain: 'A normal question → any.' },
        { type: 'fill', prompt: 'We don’t have ___ bread. Can you buy some?', answers: ['any'] },
        { type: 'fill', prompt: 'Would you like ___ tea, Grandma?', answers: ['some'], explain: 'An offer → some.' },
        { type: 'sort', prompt: 'some or any?', groups: ['some', 'any'], items: [['I bought ___ oranges.', 0], ['Are there ___ chairs?', 1], ['She hasn’t got ___ pets.', 1], ['There is ___ juice in the jug.', 0], ['Is there ___ cheese?', 1]] },
        { type: 'tf', prompt: '“There isn’t some water in the glass” is correct.', answer: false, explain: 'Negative sentence → any.' },
      ],
    },
    {
      id: 'much-many-a-lot',
      title: 'much, many and a lot of',
      rules: [
        {
          title: 'many and much',
          points: ['*many* + *plural countable* nouns: many books, many friends.', '*much* + *uncountable* nouns: much water, much time.', 'We use them mostly in *negatives* and *questions*.'],
          examples: ['I don’t have *many* toys.', 'Is there *much* traffic today?'],
        },
        {
          title: 'a lot of',
          points: ['*a lot of* goes with *both* kinds of nouns.', 'We use it mostly in *positive* sentences.'],
          examples: ['There are *a lot of* people in the park.', 'She drinks *a lot of* water.'],
        },
        {
          title: 'How much? How many?',
          points: ['*How many* + plural noun? *How much* + uncountable noun?', '*How much* is it? = What is the price?'],
          examples: ['*How many* cousins do you have?', '*How much* sugar do we need?'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'How ___ students are in your class?', options: ['much', 'many', 'lot', 'any'], answer: 1, explain: 'students is plural and countable → many.' },
        { type: 'mcq', prompt: 'We don’t have ___ time. Hurry up!', options: ['many', 'much', 'a', 'an'], answer: 1, explain: 'time is uncountable → much.' },
        { type: 'fill', prompt: 'Karim has a ___ of stickers.', answers: ['lot'] },
        { type: 'sort', prompt: 'much or many?', groups: ['much', 'many'], items: [['money', 0], ['cars', 1], ['milk', 0], ['days', 1], ['rice', 0], ['people', 1]] },
        { type: 'tf', prompt: 'We can say both “a lot of money” and “a lot of friends”.', answer: true },
        { type: 'fill', prompt: 'How ___ water do you drink every day?', answers: ['much'] },
      ],
    },
  ],
};
