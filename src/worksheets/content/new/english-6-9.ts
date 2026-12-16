// English, Grades 6–9: new skills-based lessons for the 2026–2027 CRDP curriculum.
import type { NewLessons } from './index';

export const ENGLISH_6_9: NewLessons = {
  // ───────────── Grade 6 ─────────────
  'g6-eng-parts-of-speech/derivatives': {
    title: 'Word Families and Derivatives',
    rules: [
      { title: 'From one base', points: ['Many words are *derived* from one base: *act* → action (noun), active (adjective), actively (adverb), actor (person).', 'Common endings: nouns *-tion, -ment, -ness, -er*; adjectives *-ful, -ous, -ive, -able*; adverbs *-ly*.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'The noun of “decide” is…', options: ['decision', 'decisive', 'decided'], answer: 0 },
      { type: 'mcq', prompt: 'The adjective of “danger” is…', options: ['dangerous', 'dangerously', 'endanger'], answer: 0 },
      { type: 'mcq', prompt: 'The adverb of “careful” is…', options: ['carefully', 'carefulness', 'careless'], answer: 0 },
      { type: 'fill', prompt: 'The ___ (develop) of the town took ten years.', answers: ['development'] },
      { type: 'sort', prompt: 'Noun or adjective?', groups: ['Noun', 'Adjective'], items: [['happiness', 0], ['creative', 1], ['agreement', 0], ['comfortable', 1], ['invention', 0], ['famous', 1]] },
      { type: 'fill', prompt: 'She is very ___ (create); she paints and writes.', answers: ['creative'] },
    ],
  },
  'g6-eng-parts-of-speech/word-parts': {
    title: 'Prefixes, Suffixes and Roots',
    rules: [
      { title: 'Analyse the word', points: ['Prefix + root + suffix: *un*-*break*-*able* = cannot be broken.', 'Prefixes: *pre-* (before), *mis-* (wrongly), *over-* (too much), *inter-* (between), *im-/in-* (not).', 'Roots: *port* (carry), *graph* (write), *tele* (far), *bio* (life), *aqua* (water).'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the root to its meaning.', pairs: [['port', 'carry'], ['graph', 'write'], ['bio', 'life'], ['tele', 'far']] },
      { type: 'mcq', prompt: '“Misunderstand” means…', options: ['understand wrongly', 'understand again'], answer: 0 },
      { type: 'mcq', prompt: '“Preview” means to view…', options: ['before', 'after', 'wrongly'], answer: 0 },
      { type: 'mcq', prompt: '“Impossible” means…', options: ['not possible', 'very possible'], answer: 0 },
      { type: 'mcq', prompt: 'A “biography” is…', options: ['the written story of a life', 'a kind of plant'], answer: 0 },
      { type: 'mcq', prompt: '“Overcooked” means cooked…', options: ['too much', 'not enough'], answer: 0 },
    ],
  },
  'g6-eng-parts-of-speech/synonyms': {
    title: 'Synonyms, Antonyms and Connotation',
    rules: [
      { title: 'Shades of meaning', points: ['Synonyms can have different *connotations* (feelings): *slim* (positive) / *skinny* (negative); *curious* / *nosy*; *confident* / *arrogant*.', 'Choose the word that fits the writer’s feeling.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Positive or negative connotation?', groups: ['Positive', 'Negative'], items: [['slim', 0], ['skinny', 1], ['curious', 0], ['nosy', 1], ['thrifty', 0], ['stingy', 1]] },
      { type: 'mcq', prompt: 'A synonym of “enormous”:', options: ['gigantic', 'tiny', 'narrow'], answer: 0 },
      { type: 'mcq', prompt: 'An antonym of “generous”:', options: ['selfish', 'kind', 'giving'], answer: 0 },
      { type: 'mcq', prompt: 'To praise someone’s house, call it…', options: ['cosy', 'cramped'], answer: 0 },
      { type: 'tf', prompt: '“Stubborn” has a more negative feeling than “determined”.', answer: true },
      { type: 'mcq', prompt: 'An antonym of “ancient”:', options: ['modern', 'old', 'historic'], answer: 0 },
    ],
  },
  'g6-english-sentences/discourse-markers': {
    title: 'Discourse Markers',
    rules: [
      { title: 'Signposts in a text', points: ['*Sequence*: firstly, secondly, finally. *Addition*: moreover, furthermore, in addition.', '*Contrast*: however, on the other hand, nevertheless. *Result*: therefore, consequently, as a result.', '*Example*: for example, for instance. *Conclusion*: in conclusion, to sum up.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Function of the marker?', groups: ['Addition', 'Contrast', 'Result'], items: [['moreover', 0], ['nevertheless', 1], ['consequently', 2], ['furthermore', 0], ['on the other hand', 1], ['therefore', 2]] },
      { type: 'mcq', prompt: 'Walking is healthy. ___, it doesn’t cost anything.', options: ['Moreover', 'However'], answer: 0 },
      { type: 'mcq', prompt: 'The plan was good. ___, it failed.', options: ['However', 'Furthermore'], answer: 0 },
      { type: 'mcq', prompt: 'Many fruits, ___ oranges, are rich in vitamin C.', options: ['for example', 'in conclusion'], answer: 0 },
      { type: 'mcq', prompt: 'Which marker starts the last paragraph?', options: ['To sum up', 'Firstly'], answer: 0 },
      { type: 'tf', prompt: '“As a result” introduces an effect.', answer: true },
    ],
  },
  'g6-english-sentences/topic-sentences': {
    title: 'Topic Sentences',
    rules: [
      { title: 'A strong topic sentence', points: ['States the *main idea* of the paragraph; it is general enough to cover all details.', 'It is not a single detail and not a question about something else.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Details: “helps you relax; builds muscles; improves sleep.” Best topic sentence:', options: ['Exercise has many benefits.', 'I go to the gym on Mondays.', 'Muscles are made of cells.'], answer: 0 },
      { type: 'mcq', prompt: 'Details: “Sidon’s Sea Castle; Baalbek’s temples; Byblos’s port.” Best topic sentence:', options: ['Lebanon has many historic sites.', 'Baalbek is in the Bekaa.'], answer: 0 },
      { type: 'mcq', prompt: 'Details: “wastes time; hurts eyes; reduces sleep.” Best topic sentence:', options: ['Too much screen time can be harmful.', 'Phones are expensive.'], answer: 0 },
      { type: 'tf', prompt: 'A topic sentence should be one small detail.', answer: false },
      { type: 'tf', prompt: 'A topic sentence usually comes at the beginning of a paragraph.', answer: true },
      { type: 'mcq', prompt: 'Which is the topic sentence? (A) Olives are pressed for oil. (B) Olive trees are important in Lebanon. (C) Olives are picked in autumn.', options: ['B', 'A', 'C'], answer: 0 },
    ],
  },
  'g6-english-sentences/scrambled': {
    title: 'Ordering Sentences and Paragraphs',
    rules: [
      { title: 'Clues for order', points: ['Start with the *topic sentence*.', 'Follow *time words* (first, then, later) and *pronouns* (a pronoun comes after its noun).', 'End with a *concluding* sentence.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Order the paragraph.', items: ['Making tea is easy.', 'First, boil some water.', 'Then, pour it over a tea bag.', 'After three minutes, remove the bag.', 'Now your tea is ready to enjoy.'] },
      { type: 'order', prompt: 'Order the story.', items: ['Hadi found a wallet in the street.', 'It contained money and an ID card.', 'He took it to the police station.', 'The owner thanked him warmly.'] },
      { type: 'mcq', prompt: '“She thanked them.” must come after a sentence that mentions…', options: ['the people she thanked', 'nothing'], answer: 0 },
      { type: 'tf', prompt: 'A concluding sentence usually comes last.', answer: true },
      { type: 'mcq', prompt: 'Which word shows a later step?', options: ['afterwards', 'firstly'], answer: 0 },
      { type: 'mcq', prompt: 'The first sentence of a paragraph is usually the…', options: ['topic sentence', 'example'], answer: 0 },
    ],
  },
  'g6-english-reading/cause-effect': {
    title: 'Cause and Effect',
    rules: [
      { title: 'Explaining causes', points: ['Signal words: *because of, due to, since, as* (cause); *so, therefore, consequently, thus* (effect).', 'Use them to explain: “Due to heavy rain, the roads flooded.”'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Due to pollution, many fish died. The cause is…', options: ['pollution', 'fish died'], answer: 0 },
      { type: 'mcq', prompt: 'He trained hard; consequently, he won. The effect is…', options: ['he won', 'he trained hard'], answer: 0 },
      { type: 'mcq', prompt: 'The flight was delayed ___ the fog.', options: ['because of', 'so'], answer: 0 },
      { type: 'mcq', prompt: 'She forgot her keys; ___, she couldn’t enter.', options: ['therefore', 'because'], answer: 0 },
      { type: 'match', prompt: 'Match cause and effect.', pairs: [['deforestation', 'loss of habitats'], ['a balanced diet', 'good health'], ['heavy traffic', 'air pollution'], ['lack of sleep', 'poor concentration']] },
      { type: 'tf', prompt: '“Since” can introduce a cause.', answer: true },
    ],
  },
  'g6-english-reading/fact-opinion': {
    title: 'Facts and Opinions',
    rules: [
      { title: 'Telling them apart', points: ['*Fact*: can be checked (numbers, dates, events).', '*Opinion*: a belief or judgement. Signal words: *I believe, I think, should, best, worst, beautiful, terrible*.', 'Some sentences mix a fact and an opinion.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Fact or opinion?', groups: ['Fact', 'Opinion'], items: [['The Earth goes around the Sun.', 0], ['Football is the most exciting sport.', 1], ['Beirut is the capital of Lebanon.', 0], ['Homework should be banned.', 1], ['Water freezes at 0 °C.', 0], ['Winter is a terrible season.', 1]] },
      { type: 'mcq', prompt: 'Which word signals an opinion?', options: ['should', 'in 1943'], answer: 0 },
      { type: 'mcq', prompt: '“Lebanon became independent in 1943.” This is…', options: ['a fact', 'an opinion'], answer: 0 },
      { type: 'tf', prompt: 'Opinions can be proved true or false.', answer: false },
      { type: 'mcq', prompt: 'Which is an opinion?', options: ['The museum is the best place to visit.', 'The museum opens at 9 a.m.'], answer: 0 },
      { type: 'tf', prompt: 'Advertisements often mix facts and opinions.', answer: true },
    ],
  },
  'g6-english-reading/fiction': {
    title: 'Fiction and Non-Fiction',
    rules: [
      { title: 'Two kinds of texts', points: ['*Fiction*: imaginary stories – characters, plot, dialogue (novels, fables, fairy tales).', '*Non-fiction*: real information – facts, headings, diagrams (encyclopaedia, news report, biography, recipe).'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Fiction or non-fiction?', groups: ['Fiction', 'Non-fiction'], items: [['a fairy tale', 0], ['a news report', 1], ['a fable with talking animals', 0], ['a biography', 1], ['a science-fiction novel', 0], ['a recipe', 1]] },
      { type: 'mcq', prompt: 'A text with headings, a diagram and real data is probably…', options: ['non-fiction', 'fiction'], answer: 0 },
      { type: 'mcq', prompt: 'The main purpose of fiction is usually to…', options: ['entertain', 'give instructions'], answer: 0 },
      { type: 'tf', prompt: 'A biography tells about a real person’s life.', answer: true },
      { type: 'tf', prompt: 'Non-fiction texts are invented by the author.', answer: false },
      { type: 'mcq', prompt: 'An encyclopaedia article about volcanoes is…', options: ['non-fiction', 'fiction'], answer: 0 },
    ],
  },
  'g6-english-reading/charts': {
    title: 'Reading Charts and Diagrams',
    rules: [
      { title: 'Reading visuals', points: ['Read the *title*, *labels* on the axes, the *key* and the *units* first.', '*Bar chart*: compare amounts. *Line graph*: change over time. *Pie chart*: parts of a whole (%). *Diagram*: parts of something with labels.'] },
      { title: 'Data', points: ['Favourite sports of 40 students: football 18, basketball 10, swimming 8, tennis 4.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which sport is most popular?', options: ['football', 'basketball', 'tennis'], answer: 0 },
      { type: 'num', prompt: 'How many more students prefer football than swimming?', answer: 10 },
      { type: 'num', prompt: 'What percentage of the students chose tennis?', answer: 10, unit: '%' },
      { type: 'mcq', prompt: 'To show temperature over a week, use a…', options: ['line graph', 'pie chart'], answer: 0 },
      { type: 'mcq', prompt: 'To show parts of a whole, use a…', options: ['pie chart', 'line graph'], answer: 0 },
      { type: 'tf', prompt: 'The key explains what colours or symbols mean.', answer: true },
    ],
  },
  'g6-english-reading/characters': {
    title: 'Describing Characters',
    rules: [
      { title: 'How we know a character', points: ['Through what they *say*, *do*, *think*, and how *others react* to them.', 'Use precise traits: brave, honest, selfish, generous, shy, curious – and give *evidence* from the text.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Nadia returned the extra change to the shopkeeper. She is…', options: ['honest', 'greedy', 'lazy'], answer: 0 },
      { type: 'mcq', prompt: 'Karim jumped into the river to save the boy. He is…', options: ['brave', 'shy'], answer: 0 },
      { type: 'mcq', prompt: 'Tala never shares her toys. She is…', options: ['selfish', 'generous'], answer: 0 },
      { type: 'mcq', prompt: 'Omar hid behind his mother when guests arrived. He is…', options: ['shy', 'rude'], answer: 0 },
      { type: 'tf', prompt: 'A character’s actions help us know their personality.', answer: true },
      { type: 'mcq', prompt: 'Sami asked questions about everything he saw. He is…', options: ['curious', 'bored'], answer: 0 },
    ],
  },
  // ───────────── Grade 7 ─────────────
  'g7-english-sentences/g7-relevant': {
    title: 'Relevant and Irrelevant Details',
    rules: [
      { title: 'Stay on topic', points: ['Every sentence in a paragraph must *support the topic sentence*.', 'A sentence that is off-topic is *irrelevant* and should be removed.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Topic: benefits of reading. Which detail is irrelevant?', options: ['My cousin has a red bicycle.', 'Reading improves vocabulary.', 'It develops imagination.'], answer: 0 },
      { type: 'mcq', prompt: 'Topic: how to save water. Which detail is irrelevant?', options: ['Pizza is popular in Italy.', 'Turn off the tap while brushing.', 'Fix leaking pipes.'], answer: 0 },
      { type: 'mcq', prompt: 'Topic: Tyre’s beaches. Which detail is relevant?', options: ['The sand is soft and clean.', 'My teacher lives in Zahle.'], answer: 0 },
      { type: 'tf', prompt: 'An irrelevant detail weakens a paragraph.', answer: true },
      { type: 'tf', prompt: 'Every interesting fact belongs in any paragraph.', answer: false },
      { type: 'mcq', prompt: 'Topic: dangers of smoking. Irrelevant detail:', options: ['Cigarettes come in many brands with colourful boxes.', 'Smoking damages the lungs.'], answer: 0 },
    ],
  },
  'g7-english-sentences/g7-process': {
    title: 'Describing a Process',
    rules: [
      { title: 'Process writing', points: ['Explain steps *in order* with sequencing words: *first, next, then, after that, finally*.', 'Use the *imperative* for instructions (Mix the flour…) or the *passive* for how something is made (The olives *are picked*…).', 'Mention materials first.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Order: how olive oil is made.', items: ['The olives are picked.', 'They are washed.', 'They are crushed into a paste.', 'The oil is separated from the paste.', 'Finally, the oil is bottled.'] },
      { type: 'mcq', prompt: 'Which verb form suits instructions?', options: ['Pour the water.', 'He poured the water.'], answer: 0 },
      { type: 'mcq', prompt: 'Passive form: “They harvest the wheat.” →', options: ['The wheat is harvested.', 'The wheat harvests.'], answer: 0 },
      { type: 'tf', prompt: 'Sequencing words help the reader follow the steps.', answer: true },
      { type: 'order', prompt: 'Order: planting a seed.', items: ['Fill a pot with soil.', 'Make a small hole.', 'Put the seed in and cover it.', 'Water it regularly.'] },
      { type: 'mcq', prompt: 'Which word introduces the last step?', options: ['Finally', 'First'], answer: 0 },
    ],
  },
  'g7-english-vocabulary/g7-context-clues': {
    title: 'Context Clues',
    rules: [
      { title: 'Types of clues', points: ['*Definition/restatement*: “a *nomad*, that is, a person with no fixed home”.', '*Synonym*: “The task was *arduous*, really hard.” *Antonym*: “Unlike his *timid* brother, Ali was bold.”', '*Example*: “*Precipitation*, such as rain and snow…”. *General sense* of the sentence.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Unlike her *frugal* sister, Mira spends all her money. “frugal” means…', options: ['careful with money', 'wasteful'], answer: 0 },
      { type: 'mcq', prompt: 'The *arid* region, which gets almost no rain, is hard to farm. “arid” means…', options: ['very dry', 'very wet'], answer: 0 },
      { type: 'mcq', prompt: '*Legumes*, such as lentils and chickpeas, are rich in protein. “Legumes” are…', options: ['beans and peas', 'fruits'], answer: 0 },
      { type: 'mcq', prompt: 'The *jubilant* fans cheered and danced after the win. “jubilant” means…', options: ['very happy', 'very sad'], answer: 0 },
      { type: 'mcq', prompt: 'He was *reluctant*, unwilling, to leave. Clue type:', options: ['synonym/restatement', 'antonym'], answer: 0 },
      { type: 'tf', prompt: '“Unlike” signals an antonym clue.', answer: true },
    ],
  },
  'g7-english-vocabulary/g7-synonyms': {
    title: 'Synonyms, Antonyms and Phrasal Verbs',
    rules: [
      { title: 'Phrasal verbs', points: ['Verb + particle with a new meaning: *give up* (stop), *look after* (take care of), *find out* (discover), *put off* (postpone), *turn down* (refuse), *get on with* (have a good relationship).'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the phrasal verb to its meaning.', pairs: [['give up', 'stop trying'], ['look after', 'take care of'], ['put off', 'postpone'], ['find out', 'discover']] },
      { type: 'mcq', prompt: 'They ___ the match because of the rain.', options: ['put off', 'looked after'], answer: 0 },
      { type: 'mcq', prompt: 'She ___ the job offer because the salary was low.', options: ['turned down', 'found out'], answer: 0 },
      { type: 'mcq', prompt: 'A synonym of “purchase”:', options: ['buy', 'sell', 'lose'], answer: 0 },
      { type: 'mcq', prompt: 'An antonym of “accept”:', options: ['refuse', 'receive', 'agree'], answer: 0 },
      { type: 'mcq', prompt: 'I ___ well with my classmates.', options: ['get on', 'give up'], answer: 0 },
    ],
  },
  'g7-english-vocabulary/g7-affixes': {
    title: 'Prefixes and Suffixes',
    rules: [
      { title: 'Meanings', points: ['Prefixes: *un-, in-, im-, il-, ir-* (not), *re-* (again), *pre-* (before), *post-* (after), *sub-* (under), *multi-* (many).', 'Suffixes: *-less* (without), *-able* (can be), *-ist / -or / -er* (person), *-ment / -tion* (noun).', 'im- before m/p (impolite), il- before l (illegal), ir- before r (irregular).'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'The opposite of “legal” is…', options: ['illegal', 'unlegal', 'inlegal'], answer: 0 },
      { type: 'mcq', prompt: 'The opposite of “responsible” is…', options: ['irresponsible', 'inresponsible'], answer: 0 },
      { type: 'mcq', prompt: 'The opposite of “patient” is…', options: ['impatient', 'unpatient'], answer: 0 },
      { type: 'mcq', prompt: '“Postwar” means…', options: ['after the war', 'before the war'], answer: 0 },
      { type: 'mcq', prompt: '“Washable” means…', options: ['can be washed', 'without washing'], answer: 0 },
      { type: 'mcq', prompt: 'A “submarine” travels…', options: ['under the sea', 'over the clouds'], answer: 0 },
    ],
  },
  'g7-english-reading/g7-fact-opinion': {
    title: 'Fact and Opinion',
    rules: [
      { title: 'Evaluate statements', points: ['A *fact* is verifiable; an *opinion* expresses a judgement.', 'Opinion signals: *adjectives of judgement* (amazing, awful), *modals* (should, must), *I believe, in my view*.', '*Informed opinions* are supported by facts.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Fact or opinion?', groups: ['Fact', 'Opinion'], items: [['The Qadisha Valley is a UNESCO World Heritage Site.', 0], ['The Qadisha Valley is the most magical place on Earth.', 1], ['Students should wear uniforms.', 1], ['The school has 600 students.', 0], ['Online learning is boring.', 1], ['The test lasted two hours.', 0]] },
      { type: 'mcq', prompt: 'Which phrase introduces an opinion?', options: ['In my view', 'According to the 2020 census'], answer: 0 },
      { type: 'tf', prompt: '“Smoking causes lung cancer” is a fact supported by research.', answer: true },
      { type: 'tf', prompt: 'Using “must” always makes a statement a fact.', answer: false },
      { type: 'mcq', prompt: 'Which is an informed opinion?', options: ['We should recycle because landfills are full.', 'Recycling is cool.'], answer: 0 },
      { type: 'mcq', prompt: '“The film was awful.” This is…', options: ['an opinion', 'a fact'], answer: 0 },
    ],
  },
  'g7-english-reading/g7-cause-effect': {
    title: 'Cause and Effect',
    rules: [
      { title: 'Chains', points: ['One effect can become the cause of another: *a cause-effect chain*.', 'Example: no rain → crops fail → food prices rise → families struggle.', 'Signals: *leads to, results in, causes, because of, owing to, hence*.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Order the chain.', items: ['Forests are cut down.', 'Soil is no longer held by roots.', 'Rain washes the soil away.', 'The land becomes infertile.'] },
      { type: 'order', prompt: 'Order the chain.', items: ['He stayed up late playing games.', 'He woke up late.', 'He missed the bus.', 'He was late for his exam.'] },
      { type: 'mcq', prompt: 'Smoking ___ heart disease.', options: ['leads to', 'owing to'], answer: 0 },
      { type: 'mcq', prompt: 'The match was cancelled ___ the storm.', options: ['owing to', 'resulting in'], answer: 0 },
      { type: 'tf', prompt: 'An effect can become the cause of another event.', answer: true },
      { type: 'mcq', prompt: 'In a chain, the first event is…', options: ['the original cause', 'the final effect'], answer: 0 },
    ],
  },
  'g7-english-reading/g7-purpose-title': {
    title: "Author's Purpose and the Best Title",
    rules: [
      { title: 'Why did the author write?', points: ['*To inform* (facts, news), *to persuade* (opinions, ads, should), *to entertain* (stories, jokes), *to instruct* (recipes, manuals), *to describe*.'] },
      { title: 'The best title', points: ['Covers the *whole* text, not one detail; is short and catchy.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the text to its main purpose.', pairs: [['an advertisement', 'to persuade'], ['a news article', 'to inform'], ['a comic story', 'to entertain'], ['a recipe', 'to instruct']] },
      { type: 'mcq', prompt: '“Buy EcoBottle today and save the planet!” Purpose:', options: ['to persuade', 'to entertain'], answer: 0 },
      { type: 'mcq', prompt: 'A text about the causes, effects and solutions of air pollution. Best title:', options: ['Air Pollution: Causes and Cures', 'Car Engines', 'A Sunny Day'], answer: 0 },
      { type: 'tf', prompt: 'A good title covers only the first paragraph.', answer: false },
      { type: 'mcq', prompt: 'An encyclopaedia entry about whales mainly aims to…', options: ['inform', 'persuade'], answer: 0 },
      { type: 'mcq', prompt: 'A speech asking students to join a clean-up campaign aims to…', options: ['persuade', 'entertain'], answer: 0 },
    ],
  },
  'g7-english-reading/g7-story': {
    title: 'Characters, Setting and Theme',
    rules: [
      { title: 'Literary elements', points: ['*Main character* (protagonist), *setting* (time and place), *plot* (exposition → rising action → climax → falling action → resolution).', '*Theme*: the lesson or message (e.g. honesty is rewarded; friendship overcomes difficulty).'] },
    ],
    questions: [
      { type: 'order', prompt: 'Order the plot stages.', items: ['exposition', 'rising action', 'climax', 'falling action', 'resolution'] },
      { type: 'mcq', prompt: 'The turning point of the story is the…', options: ['climax', 'exposition'], answer: 0 },
      { type: 'mcq', prompt: 'A fable where a slow tortoise beats a fast hare. Theme:', options: ['Slow and steady wins the race.', 'Rabbits are fast.'], answer: 0 },
      { type: 'mcq', prompt: '“On a cold winter night in an old village…” This gives the…', options: ['setting', 'theme'], answer: 0 },
      { type: 'tf', prompt: 'The theme is the message of the story.', answer: true },
      { type: 'mcq', prompt: 'The main character is also called the…', options: ['protagonist', 'narrator always'], answer: 0 },
    ],
  },
  'g7-english-reading/g7-charts': {
    title: 'Reading Charts, Graphs and Tables',
    rules: [
      { title: 'Data', points: ['Daily screen time (hours) of a class: Monday 3, Tuesday 2, Wednesday 4, Thursday 2, Friday 5.', 'Read *title*, *axes*, *units*; look for the *highest*, *lowest*, *trend* and *differences*.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'On which day was screen time highest?', options: ['Friday', 'Wednesday', 'Monday'], answer: 0 },
      { type: 'num', prompt: 'Total screen time Monday to Friday?', answer: 16, unit: 'h' },
      { type: 'num', prompt: 'Average daily screen time?', answer: 3.2, unit: 'h' },
      { type: 'num', prompt: 'Difference between the highest and lowest days?', answer: 3, unit: 'h' },
      { type: 'mcq', prompt: 'Best graph to show this change across days:', options: ['line or bar graph', 'pie chart only'], answer: 0 },
      { type: 'tf', prompt: 'The units of a graph are usually shown on the axes.', answer: true },
    ],
  },
  // ───────────── Grade 8 ─────────────
  'g8-english-linking/g8-notices': {
    title: 'Notices, Reminders and Forms',
    rules: [
      { title: 'Transactional writing', points: ['A *notice*: heading (NOTICE), title, *what / when / where / who*, contact, name of the issuer and date. Short and formal.', 'A *reminder*: who it is to, what to remember, deadline.', '*Forms*: follow instructions exactly (BLOCK CAPITALS, tick ✓, N/A for not applicable).'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which belongs in a school notice about a science fair?', options: ['date, venue and how to register', 'your personal feelings about science'], answer: 0 },
      { type: 'mcq', prompt: '“N/A” on a form means…', options: ['not applicable', 'no answer allowed'], answer: 0 },
      { type: 'mcq', prompt: 'The tone of a notice should be…', options: ['clear and formal', 'chatty and long'], answer: 0 },
      { type: 'tf', prompt: 'A notice should include who issued it.', answer: true },
      { type: 'order', prompt: 'Order the parts of a notice.', items: ['NOTICE', 'Title: Book Donation Drive', 'Details: what, when, where', 'Contact and issuer’s name'] },
      { type: 'tf', prompt: 'A reminder doesn’t need a deadline.', answer: false },
    ],
  },
  'g8-english-phrasal/g8-synonyms-idioms': {
    title: 'Synonyms, Antonyms and Idioms',
    rules: [
      { title: 'Idioms', points: ['An *idiom* means something different from its words: *a piece of cake* (very easy), *break the ice* (start a conversation), *under the weather* (ill), *once in a blue moon* (very rarely), *hit the books* (study hard), *cost an arm and a leg* (very expensive).'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the idiom to its meaning.', pairs: [['a piece of cake', 'very easy'], ['under the weather', 'ill'], ['once in a blue moon', 'very rarely'], ['cost an arm and a leg', 'very expensive']] },
      { type: 'mcq', prompt: 'Before the exam I need to ___.', options: ['hit the books', 'break the ice'], answer: 0 },
      { type: 'mcq', prompt: 'He told a joke to ___ at the meeting.', options: ['break the ice', 'hit the books'], answer: 0 },
      { type: 'mcq', prompt: 'A synonym of “tranquil”:', options: ['calm', 'noisy', 'busy'], answer: 0 },
      { type: 'mcq', prompt: 'An antonym of “scarce”:', options: ['plentiful', 'rare', 'little'], answer: 0 },
      { type: 'tf', prompt: '“Let the cat out of the bag” means to reveal a secret.', answer: true },
    ],
  },
  'g8-english-phrasal/g8-affixes': {
    title: 'Forming New Words',
    rules: [
      { title: 'Word formation', points: ['Verb → noun: *-tion, -ment, -ance, -al* (inform → information, arrive → arrival).', 'Noun → adjective: *-al, -ous, -ic, -y* (nature → natural, hero → heroic).', 'Adjective → verb: *-en, -ize, -ify* (wide → widen, simple → simplify).', 'Opposites: *un-, in-, dis-, mis-*.'] },
    ],
    questions: [
      { type: 'fill', prompt: 'They announced the ___ (arrive) of the train.', answers: ['arrival'] },
      { type: 'fill', prompt: 'The government will ___ (wide) the road.', answers: ['widen'] },
      { type: 'fill', prompt: 'It was a ___ (hero) act.', answers: ['heroic'] },
      { type: 'mcq', prompt: 'Verb form of “simple”:', options: ['simplify', 'simplicity', 'simply'], answer: 0 },
      { type: 'mcq', prompt: 'Noun form of “perform”:', options: ['performance', 'performative', 'performer only'], answer: 0 },
      { type: 'mcq', prompt: 'Opposite of “honest”:', options: ['dishonest', 'unhonest', 'inhonest'], answer: 0 },
    ],
  },
  'g8-english-phrasal/g8-collocations': {
    title: 'Collocations',
    rules: [
      { title: 'Words that go together', points: ['*make*: a mistake, a decision, progress, an effort, a noise.', '*do*: homework, research, the dishes, your best, a favour.', '*take*: a photo, a break, a risk, notes. *heavy* rain / traffic; *strong* coffee; *fast* food.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'make or do?', groups: ['make', 'do'], items: [['a mistake', 0], ['homework', 1], ['a decision', 0], ['research', 1], ['progress', 0], ['your best', 1]] },
      { type: 'mcq', prompt: 'There was ___ rain last night.', options: ['heavy', 'strong', 'big'], answer: 0 },
      { type: 'mcq', prompt: 'Can I ___ a photo of you?', options: ['take', 'make', 'do'], answer: 0 },
      { type: 'mcq', prompt: 'I always drink ___ coffee in the morning.', options: ['strong', 'heavy'], answer: 0 },
      { type: 'mcq', prompt: 'Let’s ___ a break for ten minutes.', options: ['take', 'do'], answer: 0 },
      { type: 'mcq', prompt: 'Could you ___ me a favour?', options: ['do', 'make'], answer: 0 },
    ],
  },
  'g8-english-comparison/g8-figures': {
    title: 'Figures of Speech',
    rules: [
      { title: 'Common figures', points: ['*Simile*: compares using *like/as* – “as brave as a lion”.', '*Metaphor*: says one thing *is* another – “Time is money.”', '*Personification*: human qualities to things – “The wind whispered.”', '*Hyperbole*: exaggeration – “I’ve told you a million times.”', '*Alliteration*: same first sounds – “Sally sells seashells.”'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the example to the figure of speech.', pairs: [['as busy as a bee', 'simile'], ['The classroom was a zoo.', 'metaphor'], ['The sun smiled on us.', 'personification'], ['I’m so hungry I could eat a horse.', 'hyperbole']] },
      { type: 'mcq', prompt: '“Peter Piper picked peppers.” This is…', options: ['alliteration', 'simile'], answer: 0 },
      { type: 'mcq', prompt: '“Her voice was music to his ears.” This is a…', options: ['metaphor', 'simile'], answer: 0 },
      { type: 'mcq', prompt: '“The leaves danced in the wind.” This is…', options: ['personification', 'hyperbole'], answer: 0 },
      { type: 'tf', prompt: 'A simile uses “like” or “as”.', answer: true },
      { type: 'mcq', prompt: 'Writers use figures of speech mainly to…', options: ['create vivid images', 'give exact statistics'], answer: 0 },
    ],
  },
  'g8-english-reading/g8-purpose-attitude': {
    title: "Author's Purpose and Attitude",
    rules: [
      { title: 'Attitude (tone)', points: ['The *attitude* is how the writer feels about the topic: *supportive, critical, neutral, enthusiastic, worried, sarcastic, sympathetic*.', 'Look at *word choice*: “a *brilliant* initiative” (positive) vs “a *disastrous* plan” (negative).'] },
    ],
    questions: [
      { type: 'mcq', prompt: '“This reckless decision will ruin our parks.” The writer’s attitude is…', options: ['critical', 'enthusiastic', 'neutral'], answer: 0 },
      { type: 'mcq', prompt: '“The new library is a wonderful gift to our town!” Attitude:', options: ['enthusiastic', 'worried'], answer: 0 },
      { type: 'mcq', prompt: '“The meeting will take place at 5 p.m. in Hall B.” Attitude:', options: ['neutral', 'sarcastic'], answer: 0 },
      { type: 'mcq', prompt: '“Rising sea levels may threaten coastal cities within decades.” Attitude:', options: ['concerned', 'joyful'], answer: 0 },
      { type: 'tf', prompt: 'Word choice reveals the writer’s attitude.', answer: true },
      { type: 'mcq', prompt: 'An editorial urging readers to vote has the purpose to…', options: ['persuade', 'entertain'], answer: 0 },
    ],
  },
  'g8-english-reading/g8-fact-opinion': {
    title: 'Facts and Opinions',
    rules: [
      { title: 'Critical reading', points: ['Writers mix facts and opinions to *persuade*. Check whether opinions are *supported* by facts.', 'Statistics and dates are facts; evaluative words (*essential, pointless, outstanding*) show opinion.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Fact or opinion?', groups: ['Fact', 'Opinion'], items: [['80% of the students passed the exam.', 0], ['The exam was unfair.', 1], ['Lebanon has 8 governorates.', 0], ['Every student must learn to code.', 1], ['The bridge is 300 m long.', 0], ['The bridge is an eyesore.', 1]] },
      { type: 'mcq', prompt: '“With 25 % less traffic, the new metro is clearly the city’s best investment.” The fact is…', options: ['25 % less traffic', 'the best investment'], answer: 0 },
      { type: 'tf', prompt: 'Statistics are usually facts.', answer: true },
      { type: 'tf', prompt: 'An opinion becomes a fact if many people believe it.', answer: false },
      { type: 'mcq', prompt: 'Which word shows an opinion?', options: ['outstanding', 'measured'], answer: 0 },
      { type: 'mcq', prompt: 'A strong argument supports opinions with…', options: ['facts and evidence', 'more opinions only'], answer: 0 },
    ],
  },
  'g8-english-reading/g8-compare': {
    title: 'Comparing Two Articles',
    rules: [
      { title: 'How to compare', points: ['Compare *topic*, *purpose*, *audience*, *point of view*, *evidence* and *tone*.', 'Article A: “Homework helps students practise and builds discipline.” Article B: “Too much homework causes stress and leaves no time for play.”'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Both articles are about…', options: ['homework', 'sports'], answer: 0 },
      { type: 'mcq', prompt: 'Article A’s view of homework is…', options: ['positive', 'negative'], answer: 0 },
      { type: 'mcq', prompt: 'Article B mainly focuses on…', options: ['stress and lack of free time', 'discipline'], answer: 0 },
      { type: 'tf', prompt: 'The two articles share the same point of view.', answer: false },
      { type: 'mcq', prompt: 'A good comparison uses words like…', options: ['similarly, whereas, on the other hand', 'once upon a time'], answer: 0 },
      { type: 'mcq', prompt: 'To decide which article is more convincing, check its…', options: ['evidence', 'font size'], answer: 0 },
    ],
  },
  'g8-english-reading/g8-inference': {
    title: 'Inferences and Restatements',
    rules: [
      { title: 'Two kinds of answers', points: ['A *restatement* says the same thing as the text in *other words* (stated directly).', 'An *inference* is a logical conclusion from *clues*, not directly stated.', 'Text: “Rami’s hands were shaking as he opened the exam results.” Restatement: Rami opened his results with shaking hands. Inference: Rami was nervous.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Text: “The streets were wet and people were closing umbrellas.” Inference:', options: ['It had just rained.', 'People were closing umbrellas.'], answer: 0 },
      { type: 'mcq', prompt: 'Same text. Restatement:', options: ['People folded their umbrellas on the wet streets.', 'It will snow tomorrow.'], answer: 0 },
      { type: 'mcq', prompt: '“Lina checked the oven every two minutes and smiled at the smell.” Inference:', options: ['She is baking something she is excited about.', 'The oven is broken.'], answer: 0 },
      { type: 'sort', prompt: 'Text: “The museum was silent; only the guard was there.” Restatement or inference?', groups: ['Restatement', 'Inference'], items: [['Only a guard was in the quiet museum.', 0], ['The museum was probably closed to visitors.', 1]] },
      { type: 'tf', prompt: 'An inference is directly written in the text.', answer: false },
      { type: 'tf', prompt: 'A restatement changes the words but keeps the meaning.', answer: true },
    ],
  },
  // ───────────── Grade 9 ─────────────
  'g9-english-words/g9-idioms': {
    title: 'Transitional and Idiomatic Expressions',
    rules: [
      { title: 'Transitions', points: ['*In addition, furthermore* (adding); *nevertheless, on the contrary, despite* (contrast); *consequently, hence* (result); *in other words* (restating); *in conclusion* (ending).'] },
      { title: 'Idioms', points: ['*In the long run* (eventually), *on the other hand*, *by and large* (generally), *keep an eye on* (watch), *in hot water* (in trouble), *at the drop of a hat* (immediately).'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Saving money is hard now, but ___ it pays off.', options: ['in the long run', 'on the contrary'], answer: 0 },
      { type: 'mcq', prompt: 'He was late again and is now ___ with his boss.', options: ['in hot water', 'by and large'], answer: 0 },
      { type: 'mcq', prompt: 'The trip was expensive. ___, it was worth it.', options: ['Nevertheless', 'Consequently'], answer: 0 },
      { type: 'mcq', prompt: 'The factory closed; ___, many lost their jobs.', options: ['consequently', 'in other words'], answer: 0 },
      { type: 'mcq', prompt: '“By and large” means…', options: ['generally', 'very big'], answer: 0 },
      { type: 'mcq', prompt: 'Please ___ my bag while I buy a ticket.', options: ['keep an eye on', 'drop a hat on'], answer: 0 },
    ],
  },
  'g9-english-narrative/g9-topic-sentences': {
    title: 'Effective Topic and Concluding Sentences',
    rules: [
      { title: 'Avoid weak sentences', points: ['A good topic sentence states a *clear, specific controlling idea*.', 'Avoid *banal* (too obvious: “Water is wet.”), *irrelevant* (off-topic) and *repetitious* (says the same thing twice) sentences.', 'A concluding sentence *restates* the idea in new words or gives a final thought.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Best topic sentence for a paragraph on volunteering:', options: ['Volunteering builds skills, friendships and a sense of purpose.', 'Volunteering is volunteering.', 'People exist.'], answer: 0 },
      { type: 'mcq', prompt: '“Sports are physical activities that involve physical activity.” This sentence is…', options: ['repetitious', 'effective'], answer: 0 },
      { type: 'mcq', prompt: '“The sky is above us.” As a topic sentence it is…', options: ['banal', 'specific'], answer: 0 },
      { type: 'mcq', prompt: 'Best concluding sentence for a paragraph on recycling benefits:', options: ['Clearly, recycling protects resources and our health.', 'My neighbour has a dog.'], answer: 0 },
      { type: 'tf', prompt: 'A controlling idea limits what the paragraph will discuss.', answer: true },
      { type: 'tf', prompt: 'A concluding sentence should introduce a brand-new topic.', answer: false },
    ],
  },
  'g9-english-narrative/g9-essay': {
    title: 'Planning a Four-Paragraph Essay',
    rules: [
      { title: 'Structure', points: ['*Introduction*: hook + background + *thesis statement* (main argument).', '*Two body paragraphs*: each with a topic sentence, supporting details and examples.', '*Conclusion*: restate the thesis, summarise the main points, final thought.', 'Make an *outline* first.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Order the essay parts.', items: ['introduction with thesis', 'body paragraph 1', 'body paragraph 2', 'conclusion'] },
      { type: 'mcq', prompt: 'The thesis statement is in the…', options: ['introduction', 'second body paragraph'], answer: 0 },
      { type: 'mcq', prompt: 'A “hook” is used to…', options: ['grab the reader’s attention', 'end the essay'], answer: 0 },
      { type: 'mcq', prompt: 'The conclusion should…', options: ['restate the thesis and summarise', 'add a new argument'], answer: 0 },
      { type: 'tf', prompt: 'Each body paragraph develops one main point.', answer: true },
      { type: 'num', prompt: 'How many body paragraphs in a four-paragraph essay?', answer: 2 },
    ],
  },
  'g9-english-narrative/g9-letters': {
    title: 'Formal and Informal Letters',
    rules: [
      { title: 'Formal', points: ['To an official/stranger: *Dear Sir/Madam* → *Yours faithfully*; *Dear Mr Haddad* → *Yours sincerely*.', 'No contractions or slang; clear purpose in the first paragraph.'] },
      { title: 'Informal', points: ['To friends/family: *Dear Rami*, *Hi Maya* → *Love*, *Best wishes*, *See you soon*.', 'Contractions and a friendly tone are fine.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A letter beginning “Dear Sir or Madam” ends with…', options: ['Yours faithfully', 'Love', 'See you!'], answer: 0 },
      { type: 'mcq', prompt: 'A letter beginning “Dear Ms Khoury” ends with…', options: ['Yours sincerely', 'Yours faithfully'], answer: 0 },
      { type: 'sort', prompt: 'Formal or informal?', groups: ['Formal', 'Informal'], items: [['I am writing to apply for…', 0], ['Guess what happened!', 1], ['I look forward to hearing from you.', 0], ['Can’t wait to see you!', 1], ['I would be grateful if…', 0], ['Thanks a lot, mate.', 1]] },
      { type: 'tf', prompt: 'Contractions are acceptable in an informal letter.', answer: true },
      { type: 'tf', prompt: 'A complaint letter to a company should use slang.', answer: false },
      { type: 'mcq', prompt: 'In a formal letter, the purpose should appear…', options: ['in the first paragraph', 'at the very end'], answer: 0 },
    ],
  },
  'g9-english-narrative/g9-revising': {
    title: 'Revising: Delete, Add and Rewrite',
    rules: [
      { title: 'Revision strategies', points: ['*Delete* irrelevant or repeated ideas.', '*Add* supporting details, examples, statistics.', '*Rewrite* vague sentences to be specific: “It was nice.” → “The sunset over Raouché glowed orange and pink.”', 'Check unity (one idea) and coherence (logical order, transitions).'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which is the best revision of “The food was good.”?', options: ['The grilled halloumi was crispy and perfectly salted.', 'The food was very good.', 'Food is good.'], answer: 0 },
      { type: 'mcq', prompt: 'A sentence that repeats an earlier idea should be…', options: ['deleted', 'moved to the title'], answer: 0 },
      { type: 'mcq', prompt: 'To strengthen “Exercise is healthy,” add…', options: ['a specific example or fact', 'an unrelated story'], answer: 0 },
      { type: 'tf', prompt: '“Things were bad” is a vague sentence.', answer: true },
      { type: 'tf', prompt: 'Coherence means the ideas are in a logical order.', answer: true },
      { type: 'mcq', prompt: 'Unity in a paragraph means…', options: ['all sentences support one main idea', 'all sentences are the same length'], answer: 0 },
    ],
  },
  'g9-english-reading/g9-cause-effect': {
    title: 'Paraphrasing Cause and Effect',
    rules: [
      { title: 'Paraphrase', points: ['Say the same cause-effect relation in *different words and structures*.', '“Because the bridge collapsed, traffic stopped.” = “The collapse of the bridge *resulted in* a traffic stop.” = “Traffic stopped *due to* the bridge’s collapse.” = “The bridge collapsed; *as a result*, traffic stopped.”', '*due to / because of* + noun; *because / since* + clause.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Paraphrase: “Since it was snowing, school closed.”', options: ['School closed due to the snow.', 'It snowed due to school closing.'], answer: 0 },
      { type: 'mcq', prompt: 'Complete: The flight was cancelled ___ the storm.', options: ['because of', 'because'], answer: 0 },
      { type: 'mcq', prompt: 'Complete: The flight was cancelled ___ there was a storm.', options: ['because', 'due to'], answer: 0 },
      { type: 'mcq', prompt: '“Overfishing has led to a decline in fish stocks.” Paraphrase:', options: ['Fish stocks declined as a result of overfishing.', 'Fish stocks caused overfishing.'], answer: 0 },
      { type: 'tf', prompt: '“Due to” is followed by a noun or noun phrase.', answer: true },
      { type: 'mcq', prompt: '“The heavy rain caused floods.” = “Floods were ___ the heavy rain.”', options: ['caused by', 'the reason for'], answer: 0 },
    ],
  },
  'g9-english-reading/g9-attitude': {
    title: 'Attitude and Context',
    rules: [
      { title: 'Analysing an extract', points: ['*Attitude*: the speaker’s or writer’s feeling (bitter, nostalgic, ironic, admiring, indignant).', '*Context*: who is speaking, to whom, where and when, and what happened before. Context explains *why* a character says something.'] },
    ],
    questions: [
      { type: 'mcq', prompt: '“Ah, the old village… the smell of bread at dawn, my grandmother’s songs.” Attitude:', options: ['nostalgic', 'indignant'], answer: 0 },
      { type: 'mcq', prompt: '“Oh great, another three-hour traffic jam. Just what I needed.” Attitude:', options: ['sarcastic', 'admiring'], answer: 0 },
      { type: 'mcq', prompt: '“How dare they cut down the last forest in our town!” Attitude:', options: ['indignant', 'neutral'], answer: 0 },
      { type: 'mcq', prompt: '“She raised five children alone and still found time to help her neighbours.” Attitude:', options: ['admiring', 'bitter'], answer: 0 },
      { type: 'tf', prompt: 'Context includes who is speaking and to whom.', answer: true },
      { type: 'mcq', prompt: 'To explain why a character is angry, we look at the…', options: ['context', 'page number'], answer: 0 },
    ],
  },
  'g9-english-reading/g9-figures': {
    title: 'Figures of Speech',
    rules: [
      { title: 'Identify and explain', points: ['*Simile, metaphor, personification, hyperbole, alliteration*, plus *onomatopoeia* (buzz, crash), *oxymoron* (deafening silence), *irony* (opposite of what is expected).', 'Always explain the *effect*: what image or feeling does it create?'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the example to the figure.', pairs: [['deafening silence', 'oxymoron'], ['The bees buzzed.', 'onomatopoeia'], ['Her eyes were stars.', 'metaphor'], ['as cold as ice', 'simile']] },
      { type: 'mcq', prompt: 'A fire station burns down. This is an example of…', options: ['irony', 'alliteration'], answer: 0 },
      { type: 'mcq', prompt: '“The old house groaned in the storm.” Effect of the personification:', options: ['makes the house seem alive and the storm frightening', 'gives exact facts about the house'], answer: 0 },
      { type: 'mcq', prompt: '“I have a ton of homework.” This is…', options: ['hyperbole', 'oxymoron'], answer: 0 },
      { type: 'tf', prompt: '“Bittersweet” is an oxymoron.', answer: true },
      { type: 'mcq', prompt: '“Crack! The branch snapped.” “Crack” is…', options: ['onomatopoeia', 'simile'], answer: 0 },
    ],
  },
  'g9-english-reading/g9-literature': {
    title: 'Theme, Character, Plot and Setting',
    rules: [
      { title: 'Literary analysis', points: ['*Theme*: universal message (e.g. sacrifice, identity, greed). Stated as a sentence, not one word.', '*Characterisation*: direct (the narrator says “she was kind”) or indirect (actions, speech, thoughts).', '*Conflict*: internal (person vs self) or external (person vs person, nature, society).', '*Setting* affects mood.'] },
    ],
    questions: [
      { type: 'mcq', prompt: '“Karim was generous.” This is…', options: ['direct characterisation', 'indirect characterisation'], answer: 0 },
      { type: 'mcq', prompt: '“Karim gave his only coat to the shivering boy.” This is…', options: ['indirect characterisation', 'direct characterisation'], answer: 0 },
      { type: 'mcq', prompt: 'A girl struggling to decide whether to tell the truth faces…', options: ['internal conflict', 'person vs nature'], answer: 0 },
      { type: 'mcq', prompt: 'Sailors fighting a storm is a conflict of…', options: ['person vs nature', 'person vs self'], answer: 0 },
      { type: 'mcq', prompt: 'Which is a well-stated theme?', options: ['Greed can destroy friendships.', 'Greed.'], answer: 0 },
      { type: 'tf', prompt: 'The setting can create the mood of a story.', answer: true },
    ],
  },
  'g9-english-reading/g9-charts': {
    title: 'Graphs, Charts and Questionnaires',
    rules: [
      { title: 'Interpreting data', points: ['Survey of 200 students – main way to school: bus 90, car 60, walking 40, bicycle 10.', 'Describe with: *the majority, a quarter, twice as many, the least popular*.'] },
      { title: 'Questionnaires', points: ['Use *clear, neutral, short* questions; mix closed (yes/no, multiple choice) and open questions; avoid *leading* questions.'] },
    ],
    questions: [
      { type: 'num', prompt: 'What percentage of students go by bus?', answer: 45, unit: '%' },
      { type: 'mcq', prompt: 'Which statement is true?', options: ['Six times as many students take the car as cycle.', 'Most students walk.'], answer: 0 },
      { type: 'num', prompt: 'What fraction walk? Give a percentage.', answer: 20, unit: '%' },
      { type: 'mcq', prompt: 'The least popular way is…', options: ['bicycle', 'car'], answer: 0 },
      { type: 'mcq', prompt: 'Which is a leading question (to avoid)?', options: ['Don’t you agree that school starts too early?', 'What time does school start for you?'], answer: 0 },
      { type: 'mcq', prompt: '“Do you have a pet? Yes / No” is a…', options: ['closed question', 'open question'], answer: 0 },
    ],
  },
};
