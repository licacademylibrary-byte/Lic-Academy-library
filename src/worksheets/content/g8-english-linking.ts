import type { Unit } from '../types';

export const g8EnglishLinking: Unit = {
  id: 'g8-english-linking',
  grade: 8,
  subject: 'english',
  title: 'Linking Words and Punctuation',
  summary: 'Adding and contrasting ideas, giving reasons and results, sequencing a paragraph, commas and full stops, and apostrophes and capital letters in school writing.',
  lessons: [
    {
      id: 'g8-adding-contrasting',
      title: 'Adding and Contrasting Ideas',
      rules: [
        {
          title: 'Adding ideas: and, also',
          points: ['*and* joins two words or two ideas of the same kind.', '*also* adds an extra idea. It usually goes *before the main verb* or *after am / is / are / was / were*.'],
          examples: ['Rami likes football *and* basketball.', 'Lina plays the piano. She *also* sings in the school choir.', 'The trip was fun. It was *also* very cheap.'],
          tip: 'Don’t put also at the very end of a school sentence: “She sings also.” ✗ → She *also* sings ✓.',
        },
        {
          title: 'Contrasting ideas: but, however',
          points: ['*but* joins two opposite ideas in *one* sentence. Put a comma before it in longer sentences.', '*However* starts a *new* sentence and is followed by a *comma*.'],
          examples: ['The museum was small, *but* it was interesting.', 'Byblos is a beautiful town. *However,* it is very crowded in summer.'],
          tip: '“It was raining, however we went out.” ✗ → It was raining. *However,* we went out ✓.',
        },
        {
          title: 'although',
          points: ['*although* + subject + verb shows a surprising contrast.', 'It can start the sentence (then put a *comma* after the first clause) or go in the middle.', 'Never use *although* and *but* together.'],
          examples: ['*Although* it was cold*,* we swam in the sea.', 'We swam in the sea *although* it was cold.'],
          tip: '“Although it was late, but we kept working.” ✗ → Although it was late, we kept working ✓.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Karim is very clever, ___ he is often late for class.', options: ['and', 'but', 'also', 'because'], answer: 1, explain: 'The two ideas are opposite (good point / bad point) → but.' },
        { type: 'mcq', prompt: 'Lina speaks Arabic and English. She ___ speaks a little French.', options: ['also', 'however', 'although', 'but'], answer: 0, explain: 'An extra, similar idea → also, before the main verb.' },
        { type: 'fill', prompt: 'The bus was late. ___, we arrived at school on time. (one word with a capital letter)', answers: ['However'], explain: 'A contrast that starts a new sentence → However, followed by a comma.' },
        { type: 'mcq', prompt: 'Which sentence is correct?', options: ['Although Rami was tired, but he finished his homework.', 'Although Rami was tired, he finished his homework.', 'Rami was tired, however he finished his homework.', 'Although Rami was tired. He finished his homework.'], answer: 1, explain: 'Although + clause, comma, main clause. No “but” with although.' },
        { type: 'sort', prompt: 'Does the linking word add or contrast an idea?', groups: ['Adding', 'Contrasting'], items: [['and', 0], ['also', 0], ['but', 1], ['however', 1], ['although', 1]] },
        { type: 'tf', prompt: '“The film was long. However, it was never boring.” is punctuated correctly.', answer: true, explain: 'However starts a new sentence and is followed by a comma.' },
        { type: 'match', prompt: 'Match the halves.', pairs: [['Although the test was hard,', 'most students passed.'], ['My brother likes maths', 'and science.'], ['The food was good,', 'but the service was slow.'], ['We missed the bus.', 'However, a neighbour drove us to school.']] },
      ],
    },
    {
      id: 'g8-reasons-results',
      title: 'Giving Reasons and Results',
      rules: [
        {
          title: 'Reasons: because, since',
          points: ['*because* and *since* give the *reason* (they answer “Why?”).', 'They can go in the middle of the sentence, or at the start with a *comma* after the first clause.', '*since* (= because) often starts the sentence when the reason is already known.'],
          examples: ['We stayed at home *because* it was raining.', '*Since* it was raining*,* we stayed at home.'],
          tip: '*because* + subject + verb: “because the rain” ✗ → because *it was raining* ✓.',
        },
        {
          title: 'Results: so, therefore',
          points: ['*so* gives the *result*. It joins two clauses in one sentence, usually with a comma before it.', '*therefore* (more formal) also gives the result. It usually starts a new sentence and is followed by a *comma*.'],
          examples: ['It was raining*, so* we stayed at home.', 'Rami studied every day. *Therefore,* he got excellent marks.'],
        },
        {
          title: 'Reason or result?',
          points: ['Cause → *so / therefore* → result.', 'Result → *because / since* → cause.'],
          examples: ['Lina missed the bus*, so* she was late. = Lina was late *because* she missed the bus.'],
          tip: 'Don’t mix them: “Because I was hungry, so I ate.” ✗ → Because I was hungry, I ate ✓.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Rami went to bed early ___ he had a test the next morning.', options: ['so', 'because', 'therefore', 'but'], answer: 1, explain: 'The second part is the reason → because.' },
        { type: 'mcq', prompt: 'The road to Byblos was closed, ___ we took the coast road.', options: ['because', 'since', 'so', 'although'], answer: 2, explain: 'The second part is the result → so.' },
        { type: 'fill', prompt: 'Lina forgot her umbrella. ___, she got wet on the way home. (formal word, capital letter)', answers: ['Therefore'], explain: 'A result in a new sentence, formal → Therefore, followed by a comma.' },
        { type: 'sort', prompt: 'Does the word introduce a reason or a result?', groups: ['Reason', 'Result'], items: [['because', 0], ['since', 0], ['so', 1], ['therefore', 1]] },
        { type: 'tf', prompt: '“Because the bus was full, so we walked.” is correct.', answer: false, explain: 'Use because OR so, not both: Because the bus was full, we walked.' },
        { type: 'match', prompt: 'Match the halves.', pairs: [['Since it was my birthday,', 'my mother made a cake.'], ['The shop was closed,', 'so we went home.'], ['Karim was absent', 'because he had a fever.'], ['The tickets were cheap.', 'Therefore, we bought four.']] },
        { type: 'mcq', prompt: 'Which sentence means the same as “It was very hot, so we opened the windows.”?', options: ['We opened the windows because it was very hot.', 'It was very hot because we opened the windows.', 'We opened the windows, so it was very hot.', 'Although it was very hot, we opened the windows.'], answer: 0, explain: 'The heat is the cause, opening the windows is the result.' },
      ],
    },
    {
      id: 'g8-sequencing',
      title: 'Sequencing a Paragraph',
      rules: [
        {
          title: 'Sequence words',
          points: ['Sequence words show the *order* of events or steps.', 'Beginning: *First, / First of all,*', 'Middle: *Then, / Next, / After that,*', 'End: *Finally, / In the end,*', 'Put a *comma* after the sequence word when it starts a sentence (it is optional after *Then*).'],
          examples: ['*First,* we packed our bags. *Then* we drove to Byblos. *After that,* we visited the castle. *Finally,* we ate fish by the harbour.'],
        },
        {
          title: 'Ordering sentences',
          points: ['A paragraph starts with a *topic sentence* that says what it is about.', 'Look for *clues*: sequence words, time words (*in the morning, at noon, in the evening*) and words like *he, she, it, there* that point back to something already named.', 'A closing sentence often gives a feeling or opinion about the whole event.'],
          examples: ['Topic sentence: Last Saturday, my family went on a trip to Byblos.', 'Closing sentence: It was one of the best days of the summer.'],
          tip: 'A sentence with *it* or *she* cannot come first if we don’t know yet who or what it is.',
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put the sentences in order to make a paragraph.', items: ['Last Saturday, my family went on a trip to Byblos.', 'First, we visited the old castle.', 'After that, we walked through the old souk.', 'Finally, we had lunch by the harbour.', 'It was a wonderful day.'] },
        { type: 'mcq', prompt: 'Which word best begins the LAST step? “___, pour the mixture into the tin and bake it.”', options: ['First', 'Finally', 'Then', 'After that'], answer: 1, explain: 'Finally shows the last step.' },
        { type: 'sort', prompt: 'Where do these words usually go in a sequence?', groups: ['Beginning', 'Middle', 'End'], items: [['First,', 0], ['First of all,', 0], ['Then', 1], ['After that,', 1], ['Next,', 1], ['Finally,', 2], ['In the end,', 2]] },
        { type: 'order', prompt: 'Put Lina’s morning routine in order.', items: ['First, Lina wakes up at 6:30.', 'Then she takes a shower.', 'After that, she has breakfast with her brother.', 'Finally, she walks to school.'] },
        { type: 'tf', prompt: 'The sentence “It was huge and very old.” is a good first sentence for a paragraph.', answer: false, explain: 'We don’t know what “it” is yet. A paragraph should begin with a clear topic sentence.' },
        { type: 'mcq', prompt: 'Which is the best topic sentence for a paragraph about a school sports day?', options: ['Then we ran the relay race.', 'Our school held its sports day last Friday.', 'Finally, the winners got medals.', 'It was very hot.'], answer: 1, explain: 'A topic sentence says clearly what the paragraph is about.' },
        { type: 'fill', prompt: 'First, we bought the tickets. ___ that, we found our seats. (one word)', answers: ['After'], explain: 'After that = next, in the middle of a sequence.' },
      ],
    },
    {
      id: 'g8-commas-full-stops',
      title: 'Commas and Full Stops',
      rules: [
        {
          title: 'Commas in lists',
          points: ['Use *commas* between items in a list of three or more.', 'Before the last item, use *and* (or *or*). In British English there is usually *no comma* before this *and*.'],
          examples: ['I need a pen*,* a ruler*,* a rubber *and* a notebook.', 'We can go to Saida*,* Tyre *or* Byblos.'],
        },
        {
          title: 'Commas after linking words',
          points: ['Put a comma *after* a linking word or phrase that starts a sentence: *However, Therefore, First, After that, Finally,*', 'Put a comma after a clause that starts with *Although, Because, Since, When, If*.'],
          examples: ['*However,* the shop was closed.', '*When* we got home*,* we were very tired.'],
        },
        {
          title: 'Full stops and run-on sentences',
          points: ['A *full stop* ends a complete sentence (a full idea with a subject and a verb).', 'A *run-on sentence* joins two sentences with *only a comma* or with *nothing*.', 'Fix it with a *full stop*, or with a joining word like *and, but, so, because*.'],
          examples: ['✗ Rami was hungry, he ate a sandwich.', '✓ Rami was hungry*.* He ate a sandwich.', '✓ Rami was hungry*, so* he ate a sandwich.'],
          tip: 'A comma alone cannot join two complete sentences.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which sentence is punctuated correctly?', options: ['We bought apples, oranges, and, bananas.', 'We bought apples oranges and bananas.', 'We bought apples, oranges and bananas.', 'We bought, apples, oranges and bananas.'], answer: 2, explain: 'Commas between the items, and before the last one, with no extra commas.' },
        { type: 'tf', prompt: '“Lina finished her homework, she went out to play.” is a run-on sentence.', answer: true, explain: 'Two complete sentences are joined with only a comma.' },
        { type: 'mcq', prompt: 'Which is the best way to fix “The film ended we went home.”?', options: ['The film ended, we went home.', 'The film ended. We went home.', 'The film, ended we went home.', 'The film ended we, went home.'], answer: 1, explain: 'Two complete sentences → separate them with a full stop.' },
        { type: 'sort', prompt: 'Is the punctuation correct?', groups: ['Correct', 'Run-on sentence'], items: [['It was late, so we took a taxi.', 0], ['It was late, we took a taxi.', 1], ['Karim plays football. His sister plays tennis.', 0], ['Karim plays football his sister plays tennis.', 1], ['Although it was late, we stayed up.', 0], ['The bell rang, everyone left the room.', 1]] },
        { type: 'mcq', prompt: 'Where should the comma go? “After that we visited our grandparents in Saida.”', options: ['After that, we visited our grandparents in Saida.', 'After, that we visited our grandparents in Saida.', 'After that we visited, our grandparents in Saida.', 'After that we visited our grandparents, in Saida.'], answer: 0, explain: 'Put a comma after a linking phrase at the start of a sentence.' },
        { type: 'mcq', prompt: 'Which mark is missing at the gap? “My bag is heavy ▢ It has six books in it.”', options: ['A full stop (.)', 'A comma (,)', 'An apostrophe (’)', 'No mark is needed'], answer: 0, explain: 'Two complete sentences → a full stop between them.' },
      ],
    },
    {
      id: 'g8-apostrophes-capitals',
      title: 'Apostrophes and Capital Letters',
      rules: [
        {
          title: 'Apostrophes for short forms',
          points: ['An apostrophe shows where *letters are missing* in a short form (contraction).'],
          examples: ['do not → *don’t* · I am → *I’m* · it is → *it’s* · they are → *they’re* · cannot → *can’t*'],
          tip: '*it’s* = it is / it has. *its* = belonging to it (no apostrophe): The cat licked *its* paw.',
        },
        {
          title: 'Apostrophes for possession',
          points: ['One owner: add *’s* → Rami*’s* bike, my sister*’s* room.', 'Plural owners ending in -s: add only *’* → my parents*’* car, the students*’* books.', 'Irregular plurals: add *’s* → the children*’s* toys.', 'Normal plurals need *no apostrophe*: two apples, many books.'],
          tip: '“I bought three banana’s.” ✗ → three bananas ✓.',
        },
        {
          title: 'Capital letters',
          points: ['Use a capital letter for: the *first word* of a sentence, the pronoun *I*, *names* of people and places, *days, months, languages, nationalities* and *festivals*.', 'Seasons and school subjects (except languages) usually have no capital: *summer, maths, science*.'],
          examples: ['On *Monday*, *Lina* and *I* visited *Byblos*.', 'My cousin speaks *French* and *Arabic*.', 'We go to the beach in *summer*.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which is correct?', options: ['Lina’s brother is twelve.', 'Linas brother is twelve.', 'Linas’ brother is twelve.', 'Lina’s’ brother is twelve.'], answer: 0, explain: 'One owner → add ’s.' },
        { type: 'mcq', prompt: 'The dog is wagging ___ tail.', options: ['it’s', 'its', 'its’', 'it is'], answer: 1, explain: 'Belonging to it → its, with no apostrophe.' },
        { type: 'fill', prompt: 'Write the short form of “they are”: ___', answers: ['they’re', "they're"], explain: 'The apostrophe replaces the missing letter a.' },
        { type: 'sort', prompt: 'Does the word need a capital letter?', groups: ['Capital letter', 'No capital letter'], items: [['monday', 0], ['beirut', 0], ['english', 0], ['august', 0], ['summer', 1], ['science', 1], ['school', 1]] },
        { type: 'tf', prompt: '“My parents’ car is red.” is correct when I have two parents who own one car.', answer: true, explain: 'Plural owners ending in -s → add only the apostrophe.' },
        { type: 'mcq', prompt: 'Which sentence uses capital letters correctly?', options: ['last july, rami and i went to tyre.', 'Last July, Rami and I went to Tyre.', 'Last july, Rami and I went to Tyre.', 'Last July, rami and I went to tyre.'], answer: 1, explain: 'Capitals for the first word, the month, names of people and places, and I.' },
        { type: 'match', prompt: 'Match each phrase with its meaning.', pairs: [['the boy’s books', 'books of one boy'], ['the boys’ books', 'books of several boys'], ['the children’s books', 'books of several children'], ['it’s', 'it is']] },
      ],
    },
  ],
};
