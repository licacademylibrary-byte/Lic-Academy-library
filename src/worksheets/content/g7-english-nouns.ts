import type { Unit } from '../types';

export const g7EnglishNouns: Unit = {
  id: 'g7-english-nouns',
  grade: 7,
  subject: 'english',
  title: 'Nouns, Articles and Quantifiers',
  summary: 'Countable and uncountable nouns, a / an / the, and how to talk about quantity: some, any, much, many, a few, a little.',
  lessons: [
    {
      id: 'g7-countable-uncountable',
      title: 'Countable and Uncountable Nouns',
      rules: [
        {
          title: 'Countable nouns',
          points: [
            '*Countable* nouns are things we can count: one apple, two apples.',
            'They have a *singular* and a *plural* form.',
            'A singular countable noun needs a word before it: *a / an / the / my…*: a chair (not just “chair”).',
          ],
          examples: ['*a* book → three book*s*', '*an* egg → a dozen egg*s*', 'one child → two child*ren*'],
        },
        {
          title: 'Uncountable nouns',
          points: [
            '*Uncountable* nouns cannot be counted one by one: liquids, materials, food in general and ideas.',
            'Common ones: water, milk, rice, sugar, bread, money, time, music, *advice, information, furniture, homework, news, traffic*.',
            'They have *no plural* and we do not use *a / an* with them.',
            'They take a *singular verb*: The news *is* good. The furniture *is* new.',
          ],
          examples: ['I need some *information*. (not “informations”)', 'There *is* too much *traffic*.'],
          tip: 'advice, information, furniture, homework and news are uncountable in English: never “advices” or “a homework”.',
        },
        {
          title: 'Counting uncountable things',
          points: ['Use a *unit* or *container* + *of*: a glass *of* water, a piece *of* advice, a loaf *of* bread, a kilo *of* rice, a bottle *of* oil.', 'The unit can be plural: two cup*s* of tea, three piece*s* of paper.'],
          examples: ['Can I have *a glass of* water, please?', 'Mum bought *two kilos of* rice.'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Countable or uncountable?', groups: ['Countable', 'Uncountable'], items: [['chair', 0], ['rice', 1], ['information', 1], ['egg', 0], ['furniture', 1], ['coin', 0], ['milk', 1]], explain: 'information and furniture are uncountable in English, even if they are countable in other languages.' },
        { type: 'mcq', prompt: 'Choose the correct sentence.', options: ['She gave me some good advices.', 'She gave me an advice.', 'She gave me some good advice.', 'She gave me a good advices.'], answer: 2, explain: '“advice” is uncountable: no plural and no a / an.' },
        { type: 'fill', prompt: 'The news ___ (be) very good today.', answers: ['is'], explain: '“news” ends in -s but it is uncountable → singular verb: is.' },
        { type: 'match', prompt: 'Match each unit with the right noun.', pairs: [['a loaf of', 'bread'], ['a piece of', 'advice'], ['a bar of', 'soap'], ['a cup of', 'tea']] },
        { type: 'mcq', prompt: 'There ___ a lot of traffic in Beirut yesterday.', options: ['were', 'was', 'are'], answer: 1, explain: '“traffic” is uncountable → singular verb; “yesterday” → past: was.' },
        { type: 'fill', prompt: 'We need two ___ (bottle) of water for the trip.', answers: ['bottles'], explain: 'The unit (bottle) can be plural; water itself stays uncountable.' },
        { type: 'tf', prompt: '“Furniture” has a plural form: “furnitures”.', answer: false, explain: 'furniture is uncountable → no plural. Say “some furniture” or “pieces of furniture”.' },
      ],
    },
    {
      id: 'g7-articles',
      title: 'Articles: a, an, the or No Article',
      rules: [
        {
          title: 'a / an',
          points: [
            'Use *a / an* with a *singular countable* noun when we mention it for the *first time* or mean *one of many*.',
            'Use it with jobs: She is *an* engineer.',
            '*a* before a consonant *sound*: a book, *a u*niversity, *a E*uropean (“you-” sound).',
            '*an* before a vowel *sound*: an egg, an umbrella, *an h*our (silent h).',
          ],
          examples: ['I saw *a* cat in the garden.', 'He waited for *an* hour.'],
          tip: 'Listen to the first *sound*, not the first letter: *a* uniform but *an* uncle.',
        },
        {
          title: 'the',
          points: [
            'When the listener *knows which one*: something already mentioned or clear from the situation.',
            'For things that are *the only one*: the sun, the moon, the sky.',
            'With *superlatives*: the tallest building.',
            'With *seas, rivers* and *musical instruments*: the Mediterranean, play the piano.',
          ],
          examples: ['I saw *a* cat. *The* cat was black.', 'Close *the* door, please.'],
        },
        {
          title: 'No article',
          points: [
            'Plural and uncountable nouns used *in general*: *Cats* like fish. *Water* is important.',
            'Names of *people, cities and most countries*: Lina, Beirut, Lebanon (but *the* USA, *the* UK).',
            '*Meals, sports, languages, school subjects*: have lunch, play football, speak Arabic, study maths.',
            'Fixed phrases: *at home, at school, by bus, go to bed*.',
          ],
          examples: ['We have *breakfast* at seven.', 'Karim goes to school *by bus*.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'My aunt is ___ engineer.', options: ['a', 'an', 'the', '— (no article)'], answer: 1, explain: 'A job → a / an; “engineer” starts with a vowel sound → an.' },
        { type: 'sort', prompt: 'a or an?', groups: ['a', 'an'], items: [['university', 0], ['hour', 1], ['egg', 1], ['European country', 0], ['umbrella', 1], ['house', 0]], explain: 'Listen to the first sound: university and European start with a “you” sound → a; hour has a silent h → an.' },
        { type: 'mcq', prompt: '___ moon goes around the Earth.', options: ['A', 'An', 'The', '— (no article)'], answer: 2, explain: 'There is only one moon → the.' },
        { type: 'fill', prompt: 'Rami plays ___ guitar in a band.', answers: ['the'], explain: 'Musical instruments take “the”.' },
        { type: 'mcq', prompt: 'We usually have ___ lunch at one o’clock.', options: ['a', 'the', '— (no article)'], answer: 2, explain: 'Meals take no article: have lunch.' },
        { type: 'mcq', prompt: 'Choose the correct sentence.', options: ['The Byblos is an old city.', 'Byblos is an old city.', 'Byblos is a old city.', 'A Byblos is an old city.'], answer: 1, explain: 'Names of cities take no article; “old” starts with a vowel sound → an.' },
        { type: 'tf', prompt: '“I bought a pen and a notebook. The pen is blue.” uses the articles correctly.', answer: true, explain: 'First mention → a; mentioned again → the.' },
      ],
    },
    {
      id: 'g7-some-any',
      title: 'some and any',
      rules: [
        {
          title: 'some',
          points: ['Use *some* in *positive* sentences with *plural* countable nouns and *uncountable* nouns.', 'It means “a number of” or “an amount of” (we don’t say exactly how much).'],
          examples: ['I have *some* friends in Saida.', 'There is *some* milk in the fridge.'],
        },
        {
          title: 'any',
          points: ['Use *any* in *negative* sentences and in most *questions*.'],
          examples: ['I don’t have *any* money.', 'Are there *any* eggs?', 'She didn’t eat *any* rice.'],
          tip: 'Not “I don’t have some money” → I don’t have *any* money.',
        },
        {
          title: 'some in offers and requests',
          points: ['When we *offer* something or *ask for* something, we use *some* in the question, because we expect the answer “yes”.'],
          examples: ['Would you like *some* tea? (offer)', 'Can I have *some* water, please? (request)'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'There aren’t ___ biscuits left.', options: ['some', 'any', 'a'], answer: 1, explain: 'Negative sentence → any.' },
        { type: 'mcq', prompt: 'Would you like ___ orange juice?', options: ['some', 'any', 'an'], answer: 0, explain: 'An offer → some, even in a question.' },
        { type: 'fill', prompt: 'I bought ___ bread at the bakery this morning.', answers: ['some'], explain: 'Positive sentence + uncountable noun → some.' },
        { type: 'mcq', prompt: 'Are there ___ students in the classroom?', options: ['any', 'a', 'one'], answer: 0, explain: 'A question with a plural noun → any.' },
        { type: 'sort', prompt: 'some or any?', groups: ['some', 'any'], items: [['I have ___ friends in Tyre.', 0], ['She didn’t eat ___ rice.', 1], ['Can I have ___ water, please?', 0], ['Have you got ___ pets?', 1], ['There isn’t ___ sugar.', 1], ['We need ___ eggs for the cake.', 0]], explain: 'Positive sentences, offers and requests → some. Negatives and normal questions → any.' },
        { type: 'tf', prompt: '“I don’t have some homework today.” is correct.', answer: false, explain: 'Negative sentence → any: I don’t have any homework today.' },
        { type: 'order', prompt: 'Make an offer.', items: ['Would', 'you', 'like', 'some', 'cake', '?'] },
      ],
    },
    {
      id: 'g7-much-many',
      title: 'much, many and a lot of',
      rules: [
        {
          title: 'much and many',
          points: ['*many* + *plural countable* nouns: many books, many people.', '*much* + *uncountable* nouns: much time, much water.', 'We use them mostly in *negatives* and *questions*.'],
          examples: ['I don’t have *much* time.', 'There weren’t *many* people at the beach.'],
        },
        {
          title: 'a lot of / lots of',
          points: ['*a lot of* (or *lots of*) works with *both* countable and uncountable nouns.', 'It is the most natural choice in *positive* sentences.'],
          examples: ['She has *a lot of* friends.', 'We drank *lots of* water.'],
          tip: 'In positive sentences say “I have *a lot of* homework”, not usually “I have much homework”.',
        },
        {
          title: 'How much? How many?',
          points: ['*How many* + plural noun: to ask about a *number*.', '*How much* + uncountable noun: to ask about an *amount* or a *price*.'],
          examples: ['*How many* brothers do you have?', '*How much* sugar do you want?', '*How much* is this bag? — $20.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'How ___ sisters do you have?', options: ['much', 'many', 'lot'], answer: 1, explain: '“sisters” is plural countable → How many.' },
        { type: 'mcq', prompt: 'How ___ does this T-shirt cost?', options: ['much', 'many', 'lot of'], answer: 0, explain: 'Asking about a price → How much.' },
        { type: 'mcq', prompt: 'There isn’t ___ water in the bottle.', options: ['many', 'much', 'a few'], answer: 1, explain: '“water” is uncountable → much.' },
        { type: 'fill', prompt: 'We didn’t see ___ (much / many) tourists in Byblos today.', answers: ['many'], explain: '“tourists” is plural countable → many.' },
        { type: 'sort', prompt: 'much or many?', groups: ['much', 'many'], items: [['time', 0], ['cars', 1], ['money', 0], ['people', 1], ['information', 0], ['apples', 1]], explain: 'Uncountable → much. Plural countable (people is the plural of person) → many.' },
        { type: 'mcq', prompt: 'Choose the most natural sentence.', options: ['Karim has much friends.', 'Karim has a lot of friends.', 'Karim has much of friends.', 'Karim has a lot friends.'], answer: 1, explain: 'Positive sentence → a lot of (do not forget “of”).' },
        { type: 'tf', prompt: '“a lot of” can be used with both countable and uncountable nouns.', answer: true, explain: 'a lot of friends (countable), a lot of money (uncountable).' },
      ],
    },
    {
      id: 'g7-few-little',
      title: 'a few and a little',
      rules: [
        {
          title: 'a few and a little',
          points: ['*a few* + *plural countable* nouns = a small number.', '*a little* + *uncountable* nouns = a small amount.', 'Both have a *positive* meaning: some, enough.'],
          examples: ['I have *a few* friends in Zahle.', 'Add *a little* salt to the soup.'],
        },
        {
          title: 'few and little (without “a”)',
          points: ['*few* / *little* without “a” have a *negative* meaning: *not many / not much*, *not enough*.'],
          examples: ['*Few* people came to the concert. (disappointing)', 'There is *little* hope now. (almost none)'],
          tip: 'a few = some (good news). few = almost none (bad news).',
        },
        {
          title: 'Summary',
          points: ['Countable (plural): *many, a few, How many…?*', 'Uncountable: *much, a little, How much…?*', 'Both: *some, any, a lot of*.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I need ___ eggs to make this cake.', options: ['a few', 'a little', 'much'], answer: 0, explain: '“eggs” is plural countable → a few.' },
        { type: 'mcq', prompt: 'Add ___ olive oil to the salad.', options: ['a few', 'a little', 'many'], answer: 1, explain: '“olive oil” is uncountable → a little.' },
        { type: 'fill', prompt: 'There’s ___ milk left — enough for one cup of tea. (two words)', answers: ['a little'], explain: 'Uncountable, a small but useful amount → a little.' },
        { type: 'sort', prompt: 'a few or a little?', groups: ['a few', 'a little'], items: [['minutes', 0], ['money', 1], ['help', 1], ['questions', 0], ['cheese', 1], ['days', 0]] },
        { type: 'mcq', prompt: 'The film was very boring, so ___ people stayed until the end.', options: ['a little', 'few', 'little', 'much'], answer: 1, explain: '“people” is plural countable, and the meaning is negative (almost nobody) → few.' },
        { type: 'tf', prompt: '“a little” is used with plural nouns like “books”.', answer: false, explain: 'a little + uncountable nouns. With books → a few books.' },
        { type: 'match', prompt: 'Match each word with the nouns it goes with.', pairs: [['many', 'plural nouns, in negatives and questions'], ['much', 'uncountable nouns, in negatives and questions'], ['a few', 'plural nouns: a small number'], ['a little', 'uncountable nouns: a small amount']] },
      ],
    },
  ],
};
