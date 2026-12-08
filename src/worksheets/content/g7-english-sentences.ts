import type { Unit } from '../types';

export const g7EnglishSentences: Unit = {
  id: 'g7-english-sentences',
  grade: 7,
  subject: 'english',
  title: 'Sentences, Punctuation and Linking Words',
  summary: 'Simple and compound sentences, capital letters, commas and apostrophes, linking words and how to build a clear paragraph.',
  lessons: [
    {
      id: 'g7-simple-compound',
      title: 'Simple and Compound Sentences',
      rules: [
        {
          title: 'What is a sentence?',
          points: ['A sentence is a *complete idea*. It has a *subject* and a *verb*.', 'It starts with a *capital letter* and ends with *. ? or !*', 'A group of words without a complete idea is a *fragment*: “Because it was raining.” ✗'],
        },
        {
          title: 'Simple sentences',
          points: ['A *simple sentence* has *one* subject–verb group (one main clause).', 'The subject or the verb can have two parts and it is still simple: *Lina and Maya* sang. They *sang and danced*.'],
          examples: ['Rami plays the oud.', 'My cousins live in Zahle.'],
        },
        {
          title: 'Compound sentences',
          points: ['A *compound sentence* joins *two simple sentences* with *and, but, or, so*.', 'Put a *comma before* the joining word.'],
          examples: ['I was tired, *so* I went to bed.', 'I like tea, *but* my sister prefers coffee.'],
          tip: 'Don’t join two sentences with only a comma: “I was late, I missed the bus” ✗.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Simple or compound sentence?', groups: ['Simple', 'Compound'], items: [['Rami plays the oud.', 0], ['I like tea, but my sister prefers coffee.', 1], ['The bus was late, so we walked.', 1], ['My cousins live in Zahle.', 0], ['We can go to the beach, or we can stay at home.', 1], ['Lina and Maya sang a song.', 0]], explain: '“Lina and Maya sang a song” has two names but only one subject–verb group → simple.' },
        { type: 'mcq', prompt: 'Which is a complete sentence?', options: ['Because I was hungry.', 'After the long game.', 'The children played in the park.', 'Running down the street.'], answer: 2, explain: 'Only this one has a subject and a verb and a complete idea.' },
        { type: 'tf', prompt: '“Karim and his brother play basketball.” is a compound sentence.', answer: false, explain: 'It has only one subject–verb group (Karim and his brother / play) → simple.' },
        { type: 'fill', prompt: 'It was raining, ___ we stayed inside. (result)', answers: ['so'], explain: 'The second part is the result → so.' },
        { type: 'mcq', prompt: 'Which compound sentence is written correctly?', options: ['I missed the bus, I was late.', 'I missed the bus I was late.', 'I missed the bus, so I was late.', 'I missed the bus so, I was late.'], answer: 2, explain: 'Comma before the joining word: …bus, so I was late.' },
        { type: 'order', prompt: 'Build a compound sentence.', items: ['Maya', 'studied', 'hard,', 'so', 'she', 'passed', 'the', 'test.'] },
      ],
    },
    {
      id: 'g7-capitals-end-punctuation',
      title: 'Capital Letters and End Punctuation',
      rules: [
        {
          title: 'Use a capital letter for…',
          points: ['The *first word* of a sentence.', 'The pronoun *I* (always).', 'Names of *people and places*: Lina, Tripoli, Lebanon, the Mediterranean.', '*Nationalities and languages*: Lebanese, Arabic, French.', '*Days, months and holidays*: Monday, October, Eid, Christmas.'],
          examples: ['On *Friday*, *Karim* and *I* visited *Baalbek*.'],
          tip: 'The *seasons* do not take a capital letter: spring, summer, autumn, winter.',
        },
        {
          title: 'Ending a sentence',
          points: ['*Full stop (.)*: statements and commands.', '*Question mark (?)*: direct questions.', '*Exclamation mark (!)*: strong feeling or surprise.'],
          examples: ['We live in Saida*.*', 'Close the door, please*.*', 'Where do you live*?*', 'What a beautiful view*!*'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which sentence uses capital letters correctly?', options: ['my cousin lives in tripoli.', 'My cousin lives in Tripoli.', 'My Cousin Lives In Tripoli.', 'My cousin lives in tripoli.'], answer: 1, explain: 'Capital for the first word and for the name of the city only.' },
        { type: 'sort', prompt: 'In the middle of a sentence, does the word need a capital letter?', groups: ['Capital letter', 'No capital letter'], items: [['friday', 0], ['arabic (the language)', 0], ['lebanon', 0], ['winter', 1], ['school', 1], ['october', 0], ['football', 1]], explain: 'Days, months, languages and countries take capitals; seasons and ordinary nouns do not.' },
        { type: 'mcq', prompt: 'Which mark should end this sentence? “What a beautiful view”', options: ['full stop (.)', 'question mark (?)', 'exclamation mark (!)'], answer: 2, explain: 'It shows strong feeling → exclamation mark.' },
        { type: 'mcq', prompt: 'Which mark should end this sentence? “Where is the nearest bank”', options: ['full stop (.)', 'question mark (?)', 'exclamation mark (!)'], answer: 1, explain: 'It is a direct question.' },
        { type: 'tf', prompt: 'The names of the seasons (spring, summer…) always start with a capital letter.', answer: false, explain: 'Seasons are written in small letters, unlike days and months.' },
        { type: 'tf', prompt: 'The pronoun “I” is always a capital letter, even in the middle of a sentence.', answer: true },
        { type: 'match', prompt: 'Match each type of sentence with its end mark.', pairs: [['A statement', 'full stop (.)'], ['A direct question', 'question mark (?)'], ['A strong feeling', 'exclamation mark (!)']] },
      ],
    },
    {
      id: 'g7-commas-apostrophes',
      title: 'Commas and Apostrophes',
      rules: [
        {
          title: 'Commas',
          points: ['Between items in a *list* (usually no comma before the last “and”): I bought apples, bananas and grapes.', 'After *introductory words*: *First,* … *Yesterday,* … *However,* …', 'Before *and / but / so / or* in a compound sentence.', 'When you *speak to* someone by name: *Rami,* come here!'],
        },
        {
          title: 'Apostrophes for contractions',
          points: ['The apostrophe shows that *letters are missing*.'],
          examples: ['do not → don*’*t', 'it is → it*’*s', 'they are → they*’*re', 'I am → I*’*m', 'will not → *won’t* (irregular)'],
        },
        {
          title: 'Apostrophes for possession',
          points: ['Singular noun + *’s*: Rami*’s* bike, the cat*’s* tail.', 'Plural noun ending in -s + *’* only: the students*’* books, my parents*’* car.', 'Irregular plural + *’s*: the children*’s* toys, the women*’s* team.'],
          tip: '*its* = belonging to it; *it’s* = it is. And ordinary plurals have no apostrophe: “apples for sale” (not “apple’s”).',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each pair of words with its contraction.', pairs: [['do not', 'don’t'], ['it is', 'it’s'], ['they are', 'they’re'], ['will not', 'won’t'], ['have not', 'haven’t']] },
        { type: 'mcq', prompt: 'How do we write “the books of my brothers”?', options: ['my brother’s books', 'my brothers’ books', 'my brothers’s books', 'my brothers books'], answer: 1, explain: 'Plural ending in -s → apostrophe after the s: brothers’.' },
        { type: 'fill', prompt: 'The ___ toys were all over the floor. (the toys of the children)', answers: ["children's", 'children’s'], explain: 'Irregular plural (children) → add ’s.' },
        { type: 'mcq', prompt: 'Which sentence has the comma in the right place?', options: ['After the long trip, we were tired.', 'After, the long trip we were tired.', 'After the long trip we, were tired.'], answer: 0, explain: 'The comma comes after the introductory phrase.' },
        { type: 'mcq', prompt: 'Which list is punctuated correctly?', options: ['I need eggs, milk, and, bread.', 'I need eggs, milk and bread.', 'I need, eggs milk and bread.', 'I need eggs milk, and bread.'], answer: 1, explain: 'Commas separate the items in the list.' },
        { type: 'tf', prompt: '“The dog wagged it’s tail.” is correct.', answer: false, explain: 'Possession → its (no apostrophe). it’s = it is.' },
        { type: 'sort', prompt: 'What does the apostrophe show?', groups: ['Missing letters', 'Possession'], items: [['Lina’s bag', 1], ['she’s tired', 0], ['we’re late', 0], ['the teacher’s desk', 1], ['it’s raining', 0], ['my parents’ house', 1]] },
      ],
    },
    {
      id: 'g7-linking-words',
      title: 'Linking Words',
      rules: [
        {
          title: 'Joining ideas',
          points: ['*and* adds an idea: I play football *and* I swim.', '*but* shows a *contrast*: It was sunny *but* cold.', '*or* gives a *choice*: Tea *or* coffee?', '*so* shows a *result*: I was hungry, *so* I ate.', '*because* gives a *reason*: I ate *because* I was hungry.'],
          tip: 'so → result; because → reason. I was tired, *so* I slept. = I slept *because* I was tired.',
        },
        {
          title: 'although',
          points: ['*although* shows a *contrast*, like but; it can start the sentence or go in the middle.', 'When the although-part comes first, put a *comma* after it.'],
          examples: ['*Although* it was cold, we went swimming.', 'We went swimming *although* it was cold.'],
          tip: 'Never use although and but together: “Although it was cold, but we…” ✗',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'I wanted to go out, ___ it was raining.', options: ['and', 'but', 'so', 'or'], answer: 1, explain: 'A contrast between wanting to go out and the rain → but.' },
        { type: 'mcq', prompt: 'Rami was hungry, ___ he made a sandwich.', options: ['so', 'because', 'but', 'or'], answer: 0, explain: 'Making a sandwich is the result → so.' },
        { type: 'fill', prompt: 'We stayed at home ___ it was too hot outside. (reason)', answers: ['because', 'as', 'since'], explain: 'The heat is the reason → because.' },
        { type: 'mcq', prompt: '___ he studied hard, he failed the exam.', options: ['Because', 'So', 'Although', 'And'], answer: 2, explain: 'Studying hard and failing are a contrast → Although.' },
        { type: 'match', prompt: 'Match each linking word with its job.', pairs: [['and', 'adds an idea'], ['but', 'shows a contrast'], ['or', 'gives a choice'], ['so', 'shows a result'], ['because', 'gives a reason']] },
        { type: 'tf', prompt: '“Although it was late, but we kept working.” is correct.', answer: false, explain: 'Use although OR but, not both.' },
        { type: 'fill', prompt: 'Would you like orange juice ___ lemonade? (a choice)', answers: ['or'] },
      ],
    },
    {
      id: 'g7-sequencing-paragraphs',
      title: 'Sequencing Words and Topic Sentences',
      rules: [
        {
          title: 'Sequencing words',
          points: ['They show the *order* of steps or events.', 'Beginning: *First, First of all, To begin with*', 'Middle: *Then, Next, After that*', 'End: *Finally, In the end*', 'Put a *comma* after them when they start a sentence.'],
          examples: ['*First,* wash the vegetables. *Then,* cut them. *Finally,* add the dressing.'],
        },
        {
          title: 'The paragraph',
          points: ['A paragraph is a group of sentences about *one main idea*.', 'The *topic sentence* (usually the first) tells the reader the *main idea*.', '*Supporting sentences* give details, reasons and examples.', 'A *concluding sentence* can close the paragraph.'],
          examples: ['*Saida is a wonderful city to visit.* (topic) It has a famous Sea Castle. Its old souks are full of shops. Visitors can also enjoy fresh fish by the sea. (supporting)'],
          tip: 'A good topic sentence is general; the details come after it.',
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put the instructions for making tea in order.', items: ['First, boil some water.', 'Then, put a tea bag in a cup.', 'Next, pour the hot water into the cup.', 'After that, take out the tea bag.', 'Finally, add sugar and stir.'] },
        { type: 'mcq', prompt: 'Which is the best topic sentence for a paragraph about Byblos?', options: ['Byblos is one of the oldest cities in the world, and it has many things to see.', 'The castle has thick walls.', 'We ate fish for lunch.', 'It was hot.'], answer: 0, explain: 'A topic sentence gives the general main idea; the others are details.' },
        { type: 'mcq', prompt: 'Which word usually starts the LAST step of a set of instructions?', options: ['First', 'Next', 'Finally', 'Then'], answer: 2 },
        { type: 'tf', prompt: 'The topic sentence gives the main idea of the paragraph.', answer: true },
        { type: 'mcq', prompt: 'Read: (A) Sport is good for teenagers in many ways. (B) It keeps the body healthy. (C) It helps you make friends. (D) It also teaches teamwork. Which is the topic sentence?', options: ['Sentence A', 'Sentence B', 'Sentence C', 'Sentence D'], answer: 0, explain: 'A gives the main idea; B, C and D are supporting details.' },
        { type: 'sort', prompt: 'Beginning, middle or end?', groups: ['Beginning', 'Middle', 'End'], items: [['First of all', 0], ['To begin with', 0], ['Then', 1], ['After that', 1], ['Next', 1], ['Finally', 2], ['In the end', 2]] },
      ],
    },
  ],
};
