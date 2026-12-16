// English, Grades 1–5: new skills-based lessons for the 2026–2027 CRDP curriculum.
import type { NewLessons } from './index';

export const ENGLISH_1_5: NewLessons = {
  // ───────────── Grade 1 ─────────────
  'g1-english-letters/sh-ch': {
    title: 'The sh and ch Sounds',
    rules: [
      { title: 'Two sounds', points: ['*sh* says /ʃ/ like a quiet “shhh”: ship, fish, shoe.', '*ch* says /tʃ/ like a train “ch-ch”: chair, lunch, cheese.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'sh or ch?', groups: ['sh', 'ch'], items: [['ship', 0], ['chair', 1], ['fish', 0], ['lunch', 1], ['shoe', 0], ['chick', 1]] },
      { type: 'fill', prompt: 'Complete: ___ell (a sea animal’s home)', answers: ['sh'] },
      { type: 'fill', prompt: 'Complete: ___eese (we eat it)', answers: ['ch'] },
      { type: 'mcq', prompt: 'Which word has the “ch” sound?', options: ['cherry', 'sheep', 'sun'], answer: 0 },
      { type: 'mcq', prompt: 'Which word ends with “sh”?', options: ['brush', 'bench', 'bus'], answer: 0 },
      { type: 'tf', prompt: '“Shop” begins with sh.', answer: true },
    ],
  },
  'g1-english-letters/blends': {
    title: 'Blends: bl, cl, fl, br, tr, st, sp …',
    rules: [
      { title: 'Blends', points: ['In a *blend*, two consonants are side by side and we hear *both* sounds.', 'l-blends: *bl*ue, *cl*ock, *fl*ag. r-blends: *br*ead, *tr*ee, *gr*een. s-blends: *st*ar, *sp*oon, *sn*ake.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Which kind of blend?', groups: ['l-blend', 'r-blend', 's-blend'], items: [['flag', 0], ['tree', 1], ['star', 2], ['clock', 0], ['bread', 1], ['spoon', 2]] },
      { type: 'fill', prompt: 'Complete: ___og (a green animal that jumps) – fr or fl?', answers: ['fr'] },
      { type: 'fill', prompt: 'Complete: ___ue (the colour of the sky) – bl or br?', answers: ['bl'] },
      { type: 'mcq', prompt: 'Which word begins with “st”?', options: ['stop', 'spot', 'snow'], answer: 0 },
      { type: 'mcq', prompt: 'Which word begins with a blend?', options: ['plate', 'pat', 'hat'], answer: 0 },
      { type: 'tf', prompt: '“Snail” begins with the blend sn.', answer: true },
    ],
  },
  'g1-english-letters/rhymes': {
    title: 'Rhyming Words',
    rules: [
      { title: 'Rhymes', points: ['Words *rhyme* when they *end with the same sound*: c*at* – h*at*, b*ee* – tr*ee*.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the rhyming words.', pairs: [['cat', 'hat'], ['sun', 'run'], ['bee', 'tree'], ['cake', 'lake']] },
      { type: 'mcq', prompt: 'Which word rhymes with “dog”?', options: ['frog', 'dig', 'dot'], answer: 0 },
      { type: 'mcq', prompt: 'Which word rhymes with “ball”?', options: ['tall', 'bell', 'bat'], answer: 0 },
      { type: 'tf', prompt: '“Pen” and “ten” rhyme.', answer: true },
      { type: 'tf', prompt: '“Car” and “cup” rhyme.', answer: false },
      { type: 'mcq', prompt: 'Which word does NOT rhyme with “king”?', options: ['ring', 'sing', 'kind'], answer: 2 },
    ],
  },
  'g1-english-words/ed-ing': {
    title: 'Adding -ed and -ing',
    rules: [
      { title: 'Endings', points: ['Add *-ing* for something happening now: jump → jump*ing*.', 'Add *-ed* for something that already happened: jump → jump*ed*.'] },
    ],
    questions: [
      { type: 'fill', prompt: 'I am play___ in the garden now.', answers: ['ing', 'playing'] },
      { type: 'fill', prompt: 'Yesterday I walk___ to school.', answers: ['ed', 'walked'] },
      { type: 'mcq', prompt: 'Look! The baby is ___.', options: ['jumping', 'jumped'], answer: 0 },
      { type: 'mcq', prompt: 'Last night we ___ a film.', options: ['watched', 'watching'], answer: 0 },
      { type: 'sort', prompt: 'Now or already happened?', groups: ['Now (-ing)', 'Before (-ed)'], items: [['helping', 0], ['helped', 1], ['cooking', 0], ['cooked', 1]] },
      { type: 'tf', prompt: '“Opened” tells about something that already happened.', answer: true },
    ],
  },
  'g1-english-words/opposites': {
    title: 'Synonyms and Opposites',
    rules: [
      { title: 'Same and opposite', points: ['*Synonyms* mean the same: big – large, happy – glad.', '*Opposites (antonyms)* mean the opposite: hot – cold, up – down.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the opposites.', pairs: [['hot', 'cold'], ['big', 'small'], ['up', 'down'], ['happy', 'sad']] },
      { type: 'mcq', prompt: 'A word that means the same as “big”:', options: ['large', 'tiny', 'short'], answer: 0 },
      { type: 'mcq', prompt: 'The opposite of “day” is…', options: ['night', 'sun', 'morning'], answer: 0 },
      { type: 'tf', prompt: '“Fast” and “quick” are synonyms.', answer: true },
      { type: 'tf', prompt: '“Open” and “close” mean the same.', answer: false },
      { type: 'mcq', prompt: 'The opposite of “old” is…', options: ['new', 'big'], answer: 0 },
    ],
  },
  'g1-english-sentences/wh-questions': {
    title: 'Wh- Questions About a Text',
    rules: [
      { title: 'Question words', points: ['*Who* → a person. *What* → a thing. *Where* → a place. *When* → a time.', 'Read: “Sami plays football in the park on Sunday.”'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the question word to its answer type.', pairs: [['Who?', 'a person'], ['Where?', 'a place'], ['When?', 'a time'], ['What?', 'a thing']] },
      { type: 'mcq', prompt: 'Sami plays football in the park on Sunday. Who plays football?', options: ['Sami', 'the park', 'Sunday'], answer: 0 },
      { type: 'mcq', prompt: 'Where does Sami play?', options: ['in the park', 'on Sunday', 'football'], answer: 0 },
      { type: 'mcq', prompt: 'When does Sami play?', options: ['on Sunday', 'in the park'], answer: 0 },
      { type: 'mcq', prompt: 'What does Sami play?', options: ['football', 'Sunday'], answer: 0 },
      { type: 'mcq', prompt: '___ is your teacher? – Miss Rana.', options: ['Who', 'Where', 'When'], answer: 0 },
    ],
  },
  'g1-english-sentences/story-parts': {
    title: 'Beginning, Middle and End',
    rules: [
      { title: 'A story has three parts', points: ['*Beginning*: who is in the story and where.', '*Middle*: what happens (a problem).', '*End*: how it finishes.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Put the story in order.', items: ['Lina planted a seed.', 'She watered it every day.', 'A big flower grew.'] },
      { type: 'order', prompt: 'Put the story in order.', items: ['Tom woke up.', 'He ate his breakfast.', 'He went to school.'] },
      { type: 'mcq', prompt: 'The part where the story finishes is the…', options: ['end', 'beginning', 'middle'], answer: 0 },
      { type: 'mcq', prompt: '“Once upon a time, a little cat lived in a house.” This is the…', options: ['beginning', 'end'], answer: 0 },
      { type: 'tf', prompt: 'The middle of a story tells what happens.', answer: true },
      { type: 'mcq', prompt: '“And they lived happily ever after.” This is the…', options: ['end', 'beginning'], answer: 0 },
    ],
  },
  // ───────────── Grade 2 ─────────────
  'g2-english-nouns/suffixes': {
    title: 'Suffixes: -er, -ing, -ful',
    rules: [
      { title: 'Suffixes', points: ['A *suffix* is added at the end of a word.', '*-er*: a person who does: teach → teach*er*. *-ing*: doing now: read → read*ing*. *-ful*: full of: help → help*ful*.', 'Short words with one vowel + one consonant double the consonant: run → ru*nn*ing, swim → swi*mm*er.'] },
    ],
    questions: [
      { type: 'fill', prompt: 'A person who plays = a play___', answers: ['er', 'player'] },
      { type: 'fill', prompt: 'Full of care = care___', answers: ['ful', 'careful'] },
      { type: 'mcq', prompt: 'run + ing =', options: ['running', 'runing', 'runeing'], answer: 0 },
      { type: 'mcq', prompt: 'A person who swims is a…', options: ['swimmer', 'swimer'], answer: 0 },
      { type: 'match', prompt: 'Match.', pairs: [['farm', 'farmer'], ['hope', 'hopeful'], ['sing', 'singing']] },
      { type: 'tf', prompt: '“Thankful” means full of thanks.', answer: true },
    ],
  },
  'g2-english-nouns/contractions': {
    title: 'Contractions',
    rules: [
      { title: 'Short forms', points: ['A *contraction* joins two words; an *apostrophe (’)* replaces the missing letters.', 'I am → *I’m*, it is → *it’s*, do not → *don’t*, can not → *can’t*, we are → *we’re*.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the contraction.', pairs: [['I am', 'I’m'], ['do not', 'don’t'], ['she is', 'she’s'], ['we are', 'we’re']] },
      { type: 'mcq', prompt: 'can not =', options: ['can’t', 'cant’', 'ca’nt'], answer: 0 },
      { type: 'mcq', prompt: 'It’s =', options: ['it is', 'it was', 'it not'], answer: 0 },
      { type: 'mcq', prompt: 'They’re =', options: ['they are', 'they were'], answer: 0 },
      { type: 'tf', prompt: '“Isn’t” means “is not”.', answer: true },
      { type: 'mcq', prompt: 'You are =', options: ['you’re', 'your', 'youre'], answer: 0 },
    ],
  },
  'g2-english-nouns/compound': {
    title: 'Compound Words and Homophones',
    rules: [
      { title: 'Compound words', points: ['Two words join to make a new word: sun + flower = *sunflower*, foot + ball = *football*.'] },
      { title: 'Homophones', points: ['*Homophones* sound the same but have different spellings and meanings: *sea* / *see*, *two* / *too*, *right* / *write*.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Make compound words.', pairs: [['rain', 'bow'], ['tooth', 'brush'], ['butter', 'fly'], ['class', 'room']] },
      { type: 'mcq', prompt: 'I ___ a bird in the tree.', options: ['see', 'sea'], answer: 0 },
      { type: 'mcq', prompt: 'I have ___ cats.', options: ['two', 'too', 'to'], answer: 0 },
      { type: 'mcq', prompt: 'Please ___ your name.', options: ['write', 'right'], answer: 0 },
      { type: 'tf', prompt: '“Bedroom” is a compound word.', answer: true },
      { type: 'mcq', prompt: 'Which pair are homophones?', options: ['flower / flour', 'cat / hat'], answer: 0 },
    ],
  },
  'g2-english-sounds/vowel-sounds': {
    title: 'Short and Long Vowels; oo and ea',
    rules: [
      { title: 'Short and long', points: ['Short vowels: c*a*t, b*e*d, p*i*g, h*o*t, s*u*n.', 'Long vowels say their name, often with a *silent e*: c*a*k*e*, b*i*k*e*, h*o*m*e*, c*u*t*e*.'] },
      { title: 'Vowel pairs', points: ['*oo*: moon, food (long) – book, look (short).', '*ea*: sea, eat (long e) – bread, head (short e).'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Short or long vowel?', groups: ['Short', 'Long'], items: [['cat', 0], ['cake', 1], ['pin', 0], ['pine', 1], ['hop', 0], ['hope', 1]] },
      { type: 'mcq', prompt: 'Adding silent e to “kit” makes…', options: ['kite', 'kitt'], answer: 0 },
      { type: 'mcq', prompt: 'Which word has the same “oo” sound as “moon”?', options: ['spoon', 'book'], answer: 0 },
      { type: 'mcq', prompt: 'Which word has the same “ea” sound as “eat”?', options: ['tea', 'bread'], answer: 0 },
      { type: 'tf', prompt: '“Bed” has a short vowel.', answer: true },
      { type: 'tf', prompt: '“Rope” has a short vowel.', answer: false },
    ],
  },
  'g2-english-sounds/digraphs': {
    title: 'wh, th and wr',
    rules: [
      { title: 'Two letters, one sound', points: ['*wh* sounds like w: *wh*ale, *wh*ite, *wh*en.', '*th*: *th*ree, *th*ank, mo*th*er.', '*wr*: the w is silent: *wr*ite, *wr*ong, *wr*ist.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Which beginning?', groups: ['wh', 'th', 'wr'], items: [['whale', 0], ['thumb', 1], ['write', 2], ['wheel', 0], ['three', 1], ['wrong', 2]] },
      { type: 'fill', prompt: 'Complete: ___ist (part of your arm near the hand)', answers: ['wr'] },
      { type: 'fill', prompt: 'Complete: ___ite (a colour)', answers: ['wh'] },
      { type: 'tf', prompt: 'In “wrap”, we do not hear the w.', answer: true },
      { type: 'mcq', prompt: 'Which word begins with “th”?', options: ['think', 'wink', 'pink'], answer: 0 },
      { type: 'mcq', prompt: '___ is your birthday? – In May.', options: ['When', 'Wren'], answer: 0 },
    ],
  },
  'g2-english-sounds/soft-c-g': {
    title: 'Soft c and Soft g',
    rules: [
      { title: 'Hard or soft', points: ['Before *e, i, y*, c usually sounds like *s* (*c*ity, ri*c*e) and g often sounds like *j* (*g*iant, pa*g*e).', 'Before a, o, u, c and g are *hard*: *c*at, *c*up, *g*ate, *g*o.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Hard or soft c?', groups: ['Hard c (k)', 'Soft c (s)'], items: [['cat', 0], ['city', 1], ['cup', 0], ['face', 1], ['cake', 0], ['pencil', 1]] },
      { type: 'sort', prompt: 'Hard or soft g?', groups: ['Hard g', 'Soft g (j)'], items: [['goat', 0], ['giant', 1], ['gum', 0], ['page', 1], ['orange', 1]] },
      { type: 'mcq', prompt: 'In “circle”, the first c sounds like…', options: ['s', 'k'], answer: 0 },
      { type: 'tf', prompt: 'In “gem”, the g sounds like j.', answer: true },
      { type: 'tf', prompt: 'In “car”, the c is soft.', answer: false },
      { type: 'mcq', prompt: 'Which word has a soft g?', options: ['cage', 'bag', 'gift'], answer: 0 },
    ],
  },
  'g2-english-describe/pronouns': {
    title: 'Pronouns for Proper Nouns',
    rules: [
      { title: 'Replacing names', points: ['A pronoun replaces a name: Rami → *he*, Maya → *she*, the ball → *it*, Rami and I → *we*, my friends → *they*.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Maya is tall. ___ is my sister.', options: ['She', 'He', 'It'], answer: 0 },
      { type: 'mcq', prompt: 'Omar likes milk. ___ drinks it every day.', options: ['He', 'She', 'They'], answer: 0 },
      { type: 'mcq', prompt: 'The dog is black. ___ is cute.', options: ['It', 'He', 'We'], answer: 0 },
      { type: 'mcq', prompt: 'Ali and Hadi are friends. ___ play together.', options: ['They', 'We', 'It'], answer: 0 },
      { type: 'mcq', prompt: 'Nour and I go to school. ___ walk.', options: ['We', 'They', 'She'], answer: 0 },
      { type: 'match', prompt: 'Match.', pairs: [['Rana', 'she'], ['Karim', 'he'], ['the book', 'it'], ['the boys', 'they']] },
    ],
  },
  'g2-english-describe/sequence': {
    title: 'Putting Sentences in Order',
    rules: [
      { title: 'Order words', points: ['Use clues: *first*, *then*, *next*, *after that*, *finally*.', 'The *main idea* tells what the whole text is about.'] },
    ],
    questions: [
      { type: 'order', prompt: 'How to make a sandwich.', items: ['First, take two pieces of bread.', 'Then, put cheese on one piece.', 'Next, add tomato.', 'Finally, put the other bread on top.'] },
      { type: 'order', prompt: 'Order the morning.', items: ['I wake up.', 'I brush my teeth.', 'I eat breakfast.', 'I go to school.'] },
      { type: 'mcq', prompt: 'Which word shows the last step?', options: ['finally', 'first', 'next'], answer: 0 },
      { type: 'mcq', prompt: '“Cats sleep a lot. They play with balls. They drink milk.” Main idea:', options: ['Cats', 'Balls', 'Milk'], answer: 0 },
      { type: 'tf', prompt: '“First” shows the beginning.', answer: true },
      { type: 'mcq', prompt: '“Bees make honey. Bees help flowers. Bees live in hives.” The main idea is about…', options: ['bees', 'flowers'], answer: 0 },
    ],
  },
  // ───────────── Grade 3 ─────────────
  'g3-english-past/suffixes': {
    title: 'Suffixes: -ly, -ful, -ness, -less',
    rules: [
      { title: 'Meanings', points: ['*-ly*: how something is done: quick → quick*ly*.', '*-ful*: full of: joy → joy*ful*. *-less*: without: care → care*less*.', '*-ness*: makes a noun: kind → kind*ness*.', 'y → i before a suffix: happy → happ*i*ness, happ*i*ly.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Without fear =', options: ['fearless', 'fearful', 'fearness'], answer: 0 },
      { type: 'mcq', prompt: 'happy + ness =', options: ['happiness', 'happyness'], answer: 0 },
      { type: 'fill', prompt: 'She sings ___ (beautiful + ly).', answers: ['beautifully'] },
      { type: 'match', prompt: 'Match the word to its meaning.', pairs: [['helpless', 'without help'], ['helpful', 'full of help'], ['kindness', 'being kind'], ['slowly', 'in a slow way']] },
      { type: 'tf', prompt: '“Careless” means full of care.', answer: false },
      { type: 'mcq', prompt: 'He ran ___ to catch the bus.', options: ['quickly', 'quickness'], answer: 0 },
    ],
  },
  'g3-english-past/prefixes': {
    title: 'Prefixes: re-, un-, dis-',
    rules: [
      { title: 'Meanings', points: ['*re-* = again: *re*read, *re*build.', '*un-* = not: *un*happy, *un*kind.', '*dis-* = not / opposite: *dis*like, *dis*agree.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match.', pairs: [['rewrite', 'write again'], ['unhappy', 'not happy'], ['dislike', 'not like'], ['refill', 'fill again']] },
      { type: 'mcq', prompt: 'The opposite of “lock” is…', options: ['unlock', 'dislock', 'relock'], answer: 0 },
      { type: 'mcq', prompt: 'To “agree” → opposite:', options: ['disagree', 'unagree'], answer: 0 },
      { type: 'mcq', prompt: 'Play the song again = ___ the song.', options: ['replay', 'unplay'], answer: 0 },
      { type: 'tf', prompt: '“Unsafe” means not safe.', answer: true },
      { type: 'mcq', prompt: 'Which prefix means “again”?', options: ['re-', 'un-', 'dis-'], answer: 0 },
    ],
  },
  'g3-english-past/compound': {
    title: 'Compound Words',
    rules: [
      { title: 'Two words, one meaning', points: ['A compound word joins two words: *home* + *work* = homework, *sun* + *glasses* = sunglasses.', 'The meaning often comes from both parts: a *toothbrush* is a brush for teeth.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Join the words.', pairs: [['play', 'ground'], ['water', 'melon'], ['snow', 'man'], ['bed', 'time']] },
      { type: 'mcq', prompt: 'A box for mail is a…', options: ['mailbox', 'boxmail'], answer: 0 },
      { type: 'mcq', prompt: 'Which is a compound word?', options: ['raincoat', 'rainy', 'raining'], answer: 0 },
      { type: 'fill', prompt: 'A ball you kick with your foot = ___', answers: ['football'] },
      { type: 'tf', prompt: '“Sunflower” is made of “sun” + “flower”.', answer: true },
      { type: 'mcq', prompt: 'A cake shaped like a cup =', options: ['cupcake', 'cakecup'], answer: 0 },
    ],
  },
  'g3-english-past/homophones': {
    title: 'Homophones and Homographs',
    rules: [
      { title: 'Homophones', points: ['Same *sound*, different spelling and meaning: *there / their*, *hear / here*, *blue / blew*.'] },
      { title: 'Homographs', points: ['Same *spelling*, different meaning: a *bat* (animal) / a *bat* (for baseball); *watch* (look) / a *watch* (clock).'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'I can ___ the music.', options: ['hear', 'here'], answer: 0 },
      { type: 'mcq', prompt: 'The wind ___ hard.', options: ['blew', 'blue'], answer: 0 },
      { type: 'mcq', prompt: 'The children took ___ bags.', options: ['their', 'there'], answer: 0 },
      { type: 'mcq', prompt: '“A bat flew in the cave” and “He hit the ball with a bat”. “Bat” is a…', options: ['homograph', 'homophone'], answer: 0 },
      { type: 'match', prompt: 'Match the homophones.', pairs: [['night', 'knight'], ['flower', 'flour'], ['week', 'weak'], ['meet', 'meat']] },
      { type: 'tf', prompt: 'Homophones always have the same spelling.', answer: false },
    ],
  },
  'g3-english-words/synonyms': {
    title: 'Synonyms, Antonyms and Definitions',
    rules: [
      { title: 'Word meanings', points: ['*Synonym*: same meaning (begin – start). *Antonym*: opposite (brave – afraid).', 'A *definition* tells what a word means: “A *library* is a place where you borrow books.”'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the synonyms.', pairs: [['begin', 'start'], ['shout', 'yell'], ['tiny', 'small'], ['smart', 'clever']] },
      { type: 'match', prompt: 'Match the antonyms.', pairs: [['brave', 'afraid'], ['rich', 'poor'], ['early', 'late'], ['empty', 'full']] },
      { type: 'mcq', prompt: '“A place where sick people are treated” is a…', options: ['hospital', 'library', 'bakery'], answer: 0 },
      { type: 'mcq', prompt: 'A synonym of “difficult” is…', options: ['hard', 'easy'], answer: 0 },
      { type: 'mcq', prompt: 'An antonym of “noisy” is…', options: ['quiet', 'loud'], answer: 0 },
      { type: 'tf', prompt: '“Glad” and “happy” are synonyms.', answer: true },
    ],
  },
  'g3-english-sentences/paragraph': {
    title: 'Topic and Concluding Sentences',
    rules: [
      { title: 'A paragraph', points: ['The *topic sentence* tells the main idea (usually first).', '*Supporting* sentences give details, often with *first, second, last*.', 'The *concluding* sentence ends the paragraph and repeats the idea in other words.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Best topic sentence for a paragraph about dogs as pets:', options: ['Dogs make great pets.', 'My dog’s name is Max.', 'I like pizza.'], answer: 0 },
      { type: 'mcq', prompt: 'Best concluding sentence: “Exercise is good for you. It makes your heart strong. It helps you sleep.”', options: ['That is why we should exercise every day.', 'My brother plays tennis.'], answer: 0 },
      { type: 'order', prompt: 'Order the paragraph.', items: ['I love autumn.', 'First, the leaves change colour.', 'Second, the weather is cool.', 'Last, school starts again.', 'Autumn is my favourite season.'] },
      { type: 'tf', prompt: 'The topic sentence tells the main idea.', answer: true },
      { type: 'mcq', prompt: 'Words like “first, second, last” introduce…', options: ['supporting details', 'the title'], answer: 0 },
      { type: 'tf', prompt: 'The concluding sentence comes at the beginning.', answer: false },
    ],
  },
  'g3-english-reading/vowel-teams': {
    title: 'Vowel Teams and Digraphs',
    rules: [
      { title: 'Vowel teams', points: ['*ai / ay*: rain, play. *ee / ea*: tree, read. *oa / ow*: boat, snow. *oo*: moon, book.'] },
      { title: 'Consonant digraphs', points: ['*ph* = f: *ph*one. *kn* = n (silent k): *kn*ee. *wr* = r: *wr*ite. *wh* = w: *wh*ale.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Which long vowel sound?', groups: ['long a', 'long e', 'long o'], items: [['rain', 0], ['tree', 1], ['boat', 2], ['play', 0], ['leaf', 1], ['snow', 2]] },
      { type: 'mcq', prompt: 'In “phone”, ph sounds like…', options: ['f', 'p'], answer: 0 },
      { type: 'mcq', prompt: 'Which word has a silent k?', options: ['knife', 'kite', 'kick'], answer: 0 },
      { type: 'fill', prompt: 'Complete: ele___ant (a big grey animal)', answers: ['ph'] },
      { type: 'tf', prompt: '“Road” and “rode” sound the same.', answer: true },
      { type: 'mcq', prompt: 'Which word has the vowel team “ai”?', options: ['train', 'tree', 'toy'], answer: 0 },
    ],
  },
  'g3-english-reading/story-elements': {
    title: 'Story Elements',
    rules: [
      { title: 'Parts of a story', points: ['*Characters*: who is in the story. *Setting*: where and when.', '*Problem*: what goes wrong. *Solution*: how it is fixed.'] },
      { title: 'Read', points: ['“Rami lost his kite in the park on a windy day. He was sad. His sister climbed the tree and brought it back.”'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Who are the characters?', options: ['Rami and his sister', 'the park and the tree'], answer: 0 },
      { type: 'mcq', prompt: 'What is the setting?', options: ['the park on a windy day', 'Rami’s sister'], answer: 0 },
      { type: 'mcq', prompt: 'What is the problem?', options: ['Rami lost his kite', 'the sister climbed'], answer: 0 },
      { type: 'mcq', prompt: 'What is the solution?', options: ['his sister brought the kite back', 'it was windy'], answer: 0 },
      { type: 'match', prompt: 'Match.', pairs: [['characters', 'who'], ['setting', 'where and when'], ['problem', 'what goes wrong'], ['solution', 'how it is fixed']] },
      { type: 'tf', prompt: 'The setting tells where and when the story happens.', answer: true },
    ],
  },
  'g3-english-reading/fact-opinion': {
    title: 'Fact, Opinion and Fiction',
    rules: [
      { title: 'Fact or opinion?', points: ['A *fact* can be *proved*: “Beirut is in Lebanon.”', 'An *opinion* is what someone *thinks or feels*: “Summer is the best season.” Clue words: best, I think, beautiful.'] },
      { title: 'Fact or fiction?', points: ['*Fiction* is made up (talking animals). *Non-fiction* gives real information.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Fact or opinion?', groups: ['Fact', 'Opinion'], items: [['A week has seven days.', 0], ['Cats are the cutest animals.', 1], ['Water boils at 100 °C.', 0], ['Maths is boring.', 1], ['Lebanon is in Asia.', 0], ['Pizza is the best food.', 1]] },
      { type: 'mcq', prompt: '“A rabbit talked to the moon.” This is…', options: ['fiction', 'a fact'], answer: 0 },
      { type: 'tf', prompt: 'An opinion can be proved true for everyone.', answer: false },
      { type: 'mcq', prompt: 'Which word often shows an opinion?', options: ['best', 'seven'], answer: 0 },
      { type: 'mcq', prompt: 'A book about how bees make honey is…', options: ['non-fiction', 'fiction'], answer: 0 },
      { type: 'tf', prompt: '“I think it will rain” is an opinion.', answer: true },
    ],
  },
  // ───────────── Grade 4 ─────────────
  'g4-english-grammar/parts-of-speech': {
    title: 'Naming the Parts of Speech',
    rules: [
      { title: 'Main parts', points: ['*Noun*: person, place, thing (teacher, city, pen). *Verb*: action or state (run, is).', '*Adjective*: describes a noun (tall, red). *Adverb*: describes a verb (slowly, well).', '*Pronoun* (he, they), *preposition* (in, on, under), *conjunction* (and, but, because).'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Noun, verb or adjective?', groups: ['Noun', 'Verb', 'Adjective'], items: [['garden', 0], ['jump', 1], ['beautiful', 2], ['doctor', 0], ['write', 1], ['cold', 2]] },
      { type: 'mcq', prompt: 'The cat slept *quietly*. “quietly” is an…', options: ['adverb', 'adjective', 'noun'], answer: 0 },
      { type: 'mcq', prompt: 'The book is *under* the table. “under” is a…', options: ['preposition', 'verb'], answer: 0 },
      { type: 'mcq', prompt: 'I like tea *but* not coffee. “but” is a…', options: ['conjunction', 'pronoun'], answer: 0 },
      { type: 'mcq', prompt: '*They* are playing. “They” is a…', options: ['pronoun', 'noun'], answer: 0 },
      { type: 'tf', prompt: '“Happy” is an adjective.', answer: true },
    ],
  },
  'g4-english-grammar/pronoun-referents': {
    title: 'Pronouns and Their Referents',
    rules: [
      { title: 'What does it refer to?', points: ['A pronoun refers back to a noun said before (its *referent*).', '“Sara found a puppy. *She* took *it* home.” She = Sara, it = the puppy.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Ali gave his mother a card. She loved it. “She” refers to…', options: ['his mother', 'Ali', 'the card'], answer: 0 },
      { type: 'mcq', prompt: 'In the same sentence, “it” refers to…', options: ['the card', 'Ali'], answer: 0 },
      { type: 'mcq', prompt: 'The students cleaned the class. They worked hard. “They” =', options: ['the students', 'the class'], answer: 0 },
      { type: 'mcq', prompt: 'Lebanon has many mountains. Its cedars are famous. “Its” =', options: ['Lebanon’s', 'the mountains’'], answer: 0 },
      { type: 'mcq', prompt: 'Maya and I visited the museum. We enjoyed it. “We” =', options: ['Maya and I', 'the museum'], answer: 0 },
      { type: 'tf', prompt: 'A referent comes after the pronoun most of the time.', answer: false },
    ],
  },
  'g4-english-grammar/word-families': {
    title: 'Word Families',
    rules: [
      { title: 'Same root', points: ['Words in a family share a *root*: *help*, *help*er, *help*ful, *help*less, un*help*ful.', 'Knowing the root helps you guess meanings.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which word is NOT in the family of “play”?', options: ['plate', 'player', 'playful'], answer: 0 },
      { type: 'mcq', prompt: 'Which word belongs to the family of “teach”?', options: ['teacher', 'tea', 'reach'], answer: 0 },
      { type: 'sort', prompt: 'Which family?', groups: ['care', 'kind'], items: [['careful', 0], ['kindness', 1], ['careless', 0], ['unkind', 1], ['caring', 0], ['kindly', 1]] },
      { type: 'fill', prompt: 'A person who paints is a ___.', answers: ['painter'] },
      { type: 'tf', prompt: '“Happiness” and “unhappy” are in the same family.', answer: true },
      { type: 'mcq', prompt: 'The root of “rebuilding” is…', options: ['build', 'ring', 're'], answer: 0 },
    ],
  },
  'g4-english-writing/context-clues': {
    title: 'Using Context Clues',
    rules: [
      { title: 'Guessing meanings', points: ['Use the words *around* a new word to guess its meaning.', '*Definition* clue: “A *nest*, a bird’s home, …”. *Example* clue: “*Citrus* fruits, such as oranges and lemons…”. *Opposite* clue: “He was not lazy but *energetic*.”'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'The desert was *arid*; it had not rained for years. “arid” means…', options: ['very dry', 'very cold', 'very green'], answer: 0 },
      { type: 'mcq', prompt: 'The *enormous* elephant could hardly fit through the gate. “enormous” means…', options: ['very big', 'very small'], answer: 0 },
      { type: 'mcq', prompt: 'She was *furious*, not calm at all. “furious” means…', options: ['very angry', 'very happy'], answer: 0 },
      { type: 'mcq', prompt: '*Reptiles*, such as snakes and lizards, have scales. “Reptiles” are…', options: ['a group of animals', 'a kind of plant'], answer: 0 },
      { type: 'mcq', prompt: 'He was *exhausted* after running ten kilometres. “exhausted” means…', options: ['very tired', 'very hungry'], answer: 0 },
      { type: 'tf', prompt: 'Context clues are words near the unknown word.', answer: true },
    ],
  },
  'g4-english-writing/cause-effect': {
    title: 'Cause and Effect',
    rules: [
      { title: 'Why and what happened', points: ['The *cause* is *why* something happens; the *effect* is *what* happens.', 'Clue words: *because*, *so*, *since*, *as a result*.', '“It rained (cause), *so* the match was cancelled (effect).”'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the cause to its effect.', pairs: [['It was very cold', 'the lake froze'], ['Ali didn’t study', 'he failed the test'], ['The plant had no water', 'it died'], ['I was hungry', 'I ate a sandwich']] },
      { type: 'mcq', prompt: 'The road was icy, so the car slid. The cause is…', options: ['the road was icy', 'the car slid'], answer: 0 },
      { type: 'mcq', prompt: 'Sara stayed home because she was sick. The effect is…', options: ['Sara stayed home', 'she was sick'], answer: 0 },
      { type: 'mcq', prompt: 'Choose the connector: I was tired, ___ I went to bed early.', options: ['so', 'because'], answer: 0 },
      { type: 'mcq', prompt: 'Choose the connector: We stayed inside ___ it was raining.', options: ['because', 'so'], answer: 0 },
      { type: 'tf', prompt: 'The cause tells why something happened.', answer: true },
    ],
  },
  'g4-english-writing/connectors': {
    title: 'Simple and Compound Sentences',
    rules: [
      { title: 'Sentences', points: ['A *simple* sentence has one idea: “I like apples.”', 'A *compound* sentence joins two ideas with *and*, *but*, *or*, *so*: “I like apples, *but* my brother likes pears.”'] },
      { title: 'Chronological order', points: ['Time connectors: *first*, *then*, *after that*, *later*, *finally*.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'I wanted to play, ___ it was raining.', options: ['but', 'and', 'so'], answer: 0 },
      { type: 'mcq', prompt: 'Do you want tea ___ juice?', options: ['or', 'but'], answer: 0 },
      { type: 'mcq', prompt: 'She studied hard, ___ she passed.', options: ['so', 'or'], answer: 0 },
      { type: 'sort', prompt: 'Simple or compound?', groups: ['Simple', 'Compound'], items: [['The dog barked.', 0], ['The dog barked, and the cat ran.', 1], ['We went to the beach.', 0], ['I called him, but he didn’t answer.', 1]] },
      { type: 'order', prompt: 'Order the steps.', items: ['First, I opened the box.', 'Then, I read the instructions.', 'After that, I built the toy.', 'Finally, I played with it.'] },
      { type: 'tf', prompt: '“And” adds a similar idea.', answer: true },
    ],
  },
  'g4-english-writing/titles': {
    title: 'Main Idea and Titles',
    rules: [
      { title: 'Main idea', points: ['The *main idea* is what the whole paragraph is about; details support it.', 'A good *title* is short and fits the main idea.'] },
    ],
    questions: [
      { type: 'mcq', prompt: '“Camels live in deserts. They can go days without water. Their humps store fat.” Best title:', options: ['Camels: Desert Animals', 'My Holiday', 'How to Bake Bread'], answer: 0 },
      { type: 'mcq', prompt: '“Brush your teeth twice a day. Eat less sugar. Visit the dentist.” Main idea:', options: ['How to keep teeth healthy', 'Sugar is sweet'], answer: 0 },
      { type: 'mcq', prompt: '“The cedar is Lebanon’s national tree. It appears on the flag. Some cedars are thousands of years old.” Best title:', options: ['The Lebanese Cedar', 'Flags of the World'], answer: 0 },
      { type: 'tf', prompt: 'A title should match the main idea.', answer: true },
      { type: 'tf', prompt: 'A detail is the same as the main idea.', answer: false },
      { type: 'mcq', prompt: '“Recycle paper. Turn off lights. Save water.” Main idea:', options: ['Ways to protect the environment', 'How paper is made'], answer: 0 },
    ],
  },
  'g4-english-writing/notes': {
    title: 'Notes, Invitations and Menus',
    rules: [
      { title: 'Short practical texts', points: ['A *note* says who it is to, the message, and who it is from.', 'An *invitation* tells *what* (event), *when* (date, time), *where*, and how to reply (RSVP).', 'A *menu* lists dishes and *prices*.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which information must an invitation include?', options: ['date, time and place', 'the weather forecast'], answer: 0 },
      { type: 'mcq', prompt: '“RSVP” on an invitation asks you to…', options: ['reply', 'bring a gift'], answer: 0 },
      { type: 'mcq', prompt: 'Menu: Pizza $8, Salad $4. Price of one pizza and one salad?', options: ['$12', '$8', '$4'], answer: 0 },
      { type: 'tf', prompt: 'A note should say who wrote it.', answer: true },
      { type: 'order', prompt: 'Order the parts of a note.', items: ['Dear Mum,', 'I went to Rami’s house to study. I’ll be back at 6.', 'Love, Karim'] },
      { type: 'mcq', prompt: 'Which is NOT needed in an invitation?', options: ['your favourite colour', 'the event', 'the place'], answer: 0 },
    ],
  },
  // ───────────── Grade 5 ─────────────
  'g5-english-skills/connectives': {
    title: 'Connectives in Texts',
    rules: [
      { title: 'Kinds of connectives', points: ['*Adding*: and, also, in addition. *Contrast*: but, however, although.', '*Cause/result*: because, so, therefore. *Time*: first, then, finally, meanwhile.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'What does the connective do?', groups: ['Adding', 'Contrast', 'Result'], items: [['also', 0], ['however', 1], ['therefore', 2], ['in addition', 0], ['although', 1], ['so', 2]] },
      { type: 'mcq', prompt: 'It was raining. ___, we went out.', options: ['However', 'Therefore'], answer: 0 },
      { type: 'mcq', prompt: 'She trained every day. ___, she won the race.', options: ['Therefore', 'However'], answer: 0 },
      { type: 'mcq', prompt: 'He speaks Arabic. He ___ speaks French.', options: ['also', 'but'], answer: 0 },
      { type: 'tf', prompt: '“Meanwhile” is a time connective.', answer: true },
      { type: 'mcq', prompt: '___ it was late, they kept playing.', options: ['Although', 'Because'], answer: 0 },
    ],
  },
  'g5-english-skills/joining': {
    title: 'Joining Words',
    rules: [
      { title: 'Join two sentences', points: ['*and* (add), *but* (contrast), *or* (choice), *so* (result), *because* (reason), *when* (time), *while*, *after*, *before*.', 'Example: I was late. I missed the bus. → I was late *because* I missed the bus.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'I missed the bus. I was late. → I was late ___ I missed the bus.', options: ['because', 'but', 'or'], answer: 0 },
      { type: 'mcq', prompt: 'Wash your hands ___ you eat.', options: ['before', 'because'], answer: 0 },
      { type: 'mcq', prompt: 'The phone rang ___ I was having a shower.', options: ['while', 'so'], answer: 0 },
      { type: 'mcq', prompt: 'He is rich, ___ he is not happy.', options: ['but', 'so'], answer: 0 },
      { type: 'mcq', prompt: 'You can go by bus ___ by taxi.', options: ['or', 'and'], answer: 0 },
      { type: 'mcq', prompt: '___ I finished my homework, I watched TV.', options: ['After', 'Or'], answer: 0 },
    ],
  },
  'g5-english-skills/descriptive': {
    title: 'Adding Descriptive Words',
    rules: [
      { title: 'Make writing vivid', points: ['Add *adjectives* (a *tall*, *old* tree), *adverbs* (she smiled *warmly*) and *senses* (the *sweet* smell, the *crunchy* leaves).', 'Choose precise words: “walked” → strolled, marched, tiptoed.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which sentence is more descriptive?', options: ['The tiny grey kitten slept peacefully.', 'The cat slept.'], answer: 0 },
      { type: 'mcq', prompt: 'A precise word for “walked quietly on toes”:', options: ['tiptoed', 'ran', 'went'], answer: 0 },
      { type: 'sort', prompt: 'Which sense?', groups: ['Sight', 'Sound', 'Taste / smell'], items: [['sparkling', 0], ['buzzing', 1], ['spicy', 2], ['golden', 0], ['crashing', 1], ['sweet-smelling', 2]] },
      { type: 'mcq', prompt: 'Add an adverb: She sang ___.', options: ['beautifully', 'beautiful'], answer: 0 },
      { type: 'tf', prompt: '“Crunchy” describes a sound or texture.', answer: true },
      { type: 'mcq', prompt: 'A better word than “very big”:', options: ['huge', 'nice'], answer: 0 },
    ],
  },
  'g5-english-skills/forms': {
    title: 'Forms and Announcements',
    rules: [
      { title: 'Filling a form', points: ['Write clearly in *capital letters* when asked. Common fields: first name, surname (family name), date of birth, address, phone, signature.'] },
      { title: 'Announcements', points: ['An announcement tells *what*, *when*, *where*, *who* it is for, and *contact* details. Keep it short and clear.'] },
    ],
    questions: [
      { type: 'mcq', prompt: '“Surname” means…', options: ['family name', 'first name', 'nickname'], answer: 0 },
      { type: 'mcq', prompt: '“D.O.B.” on a form means…', options: ['date of birth', 'day of booking'], answer: 0 },
      { type: 'mcq', prompt: 'Which belongs in a school announcement for a book fair?', options: ['date, time and place', 'a long story'], answer: 0 },
      { type: 'tf', prompt: 'A signature is written by hand.', answer: true },
      { type: 'tf', prompt: 'An announcement should be long and full of details.', answer: false },
      { type: 'mcq', prompt: '“BLOCK CAPITALS” means writing…', options: ['in capital letters', 'in small letters'], answer: 0 },
    ],
  },
  'g5-english-reading/cause-effect': {
    title: 'Cause and Effect',
    rules: [
      { title: 'Finding causes and effects', points: ['Ask: *Why did it happen?* (cause) and *What happened?* (effect).', 'Signal words: *because, since, due to* (cause); *so, therefore, as a result* (effect).', 'One cause can have several effects.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Due to the storm, the school closed. The cause is…', options: ['the storm', 'the school closed'], answer: 0 },
      { type: 'mcq', prompt: 'The river flooded; as a result, many houses were damaged. The effect is…', options: ['houses were damaged', 'the river flooded'], answer: 0 },
      { type: 'match', prompt: 'Match cause and effect.', pairs: [['Too much sugar', 'tooth decay'], ['No rain for months', 'drought'], ['Cutting forests', 'soil erosion'], ['Regular exercise', 'a healthy body']] },
      { type: 'mcq', prompt: 'Which word signals an effect?', options: ['therefore', 'because'], answer: 0 },
      { type: 'tf', prompt: 'One cause can lead to more than one effect.', answer: true },
      { type: 'mcq', prompt: 'Rami forgot his umbrella, so he got wet. Why did he get wet?', options: ['he forgot his umbrella', 'it was sunny'], answer: 0 },
    ],
  },
  'g5-english-reading/compare-contrast': {
    title: 'Compare and Contrast',
    rules: [
      { title: 'Alike and different', points: ['*Compare*: how things are *alike* (both, also, similarly, like).', '*Contrast*: how they are *different* (but, however, whereas, unlike).', 'A *Venn diagram* shows differences in each circle and similarities in the middle.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Comparing or contrasting word?', groups: ['Alike', 'Different'], items: [['both', 0], ['however', 1], ['similarly', 0], ['unlike', 1], ['also', 0], ['whereas', 1]] },
      { type: 'mcq', prompt: 'Cats and dogs are pets. In a Venn diagram, “pets” goes in…', options: ['the middle', 'the cats circle only'], answer: 0 },
      { type: 'mcq', prompt: 'Dogs bark, ___ cats meow.', options: ['whereas', 'similarly'], answer: 0 },
      { type: 'mcq', prompt: 'Both bees and butterflies…', options: ['visit flowers', 'make honey'], answer: 0 },
      { type: 'tf', prompt: '“Unlike” shows a difference.', answer: true },
      { type: 'mcq', prompt: 'Which sentence contrasts?', options: ['Summer is hot, but winter is cold.', 'Summer and spring are both warm.'], answer: 0 },
    ],
  },
  'g5-english-reading/predict-infer': {
    title: 'Predicting and Inferring',
    rules: [
      { title: 'Predict', points: ['Use the *title*, pictures and clues to guess *what will happen*.'] },
      { title: 'Infer', points: ['*Infer* = understand what the writer does *not say directly*, using clues + what you know.', '“Maya grabbed her umbrella and boots.” → It is probably raining.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Tom yawned and rubbed his eyes. We can infer that Tom is…', options: ['tired', 'hungry', 'angry'], answer: 0 },
      { type: 'mcq', prompt: 'Dark clouds filled the sky and thunder rumbled. What will probably happen?', options: ['It will rain.', 'It will snow sand.'], answer: 0 },
      { type: 'mcq', prompt: 'The children wore coats, scarves and gloves. The season is probably…', options: ['winter', 'summer'], answer: 0 },
      { type: 'mcq', prompt: 'Sara smiled and hugged her trophy. She probably…', options: ['won a competition', 'lost her bag'], answer: 0 },
      { type: 'tf', prompt: 'An inference is stated directly in the text.', answer: false },
      { type: 'mcq', prompt: 'A book titled “Lost in the Jungle” will probably be about…', options: ['an adventure', 'a cooking recipe'], answer: 0 },
    ],
  },
  'g5-english-reading/summary': {
    title: 'Main Ideas and Summaries',
    rules: [
      { title: 'Summarising', points: ['A *summary* gives the *main ideas* in a few sentences, in your own words.', 'Leave out small details, examples and repetitions.', 'Answer: *Who? What? Where? When? Why?*'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A summary should be…', options: ['short, with only the main ideas', 'longer than the text'], answer: 0 },
      { type: 'mcq', prompt: 'Text: “Dolphins are clever mammals. They live in groups, talk with clicks and help each other.” Best summary:', options: ['Dolphins are clever, social mammals.', 'Dolphins click.', 'The sea is blue.'], answer: 0 },
      { type: 'tf', prompt: 'A summary includes every example from the text.', answer: false },
      { type: 'tf', prompt: 'A summary uses your own words.', answer: true },
      { type: 'mcq', prompt: 'Which detail would you leave out of a summary?', options: ['the colour of the hero’s shoes', 'the main problem'], answer: 0 },
      { type: 'mcq', prompt: 'Questions that help summarise:', options: ['Who, what, where, when, why', 'How many letters?'], answer: 0 },
    ],
  },
};
