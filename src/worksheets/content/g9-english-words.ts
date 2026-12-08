import type { Unit } from '../types';

export const g9EnglishWords: Unit = {
  id: 'g9-english-words',
  grade: 9,
  subject: 'english',
  title: 'Word Formation and Collocations',
  summary: 'Making nouns, adjectives, verbs and adverbs with suffixes, negative and other prefixes, and common collocations.',
  lessons: [
    {
      id: 'g9-noun-suffixes',
      title: 'Making Nouns',
      rules: [
        {
          title: 'Nouns from verbs',
          points: ['*-tion / -sion*: inform → information, decide → decision', '*-ment*: develop → development, improve → improvement', '*-ance / -ence*: perform → performance, exist → existence', '*-al*: arrive → arrival'],
        },
        {
          title: 'Nouns from adjectives',
          points: ['*-ness*: kind → kindness, happy → happiness', '*-ity*: able → ability, possible → possibility', '*-dom*: free → freedom'],
          tip: 'A final *-y* after a consonant changes to *-i*: happy → happ*i*ness, lazy → laz*i*ness.',
        },
        {
          title: 'Nouns for people',
          points: ['*-er / -or*: teach → teacher, act → actor', '*-ist*: science → scientist, piano → pianist', '*-ian*: music → musician'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The noun from “decide” is…', options: ['decidement', 'decision', 'decidation', 'decideness'], answer: 1 },
        { type: 'fill', prompt: 'We need more ___ about the trip. (inform)', answers: ['information'] },
        { type: 'match', prompt: 'Match each word with its noun.', pairs: [['kind', 'kindness'], ['develop', 'development'], ['able', 'ability'], ['arrive', 'arrival'], ['free', 'freedom']] },
        { type: 'sort', prompt: 'A person or an idea / action?', groups: ['A person', 'An idea or action'], items: [['scientist', 0], ['science', 1], ['musician', 0], ['performance', 1], ['actor', 0], ['happiness', 1]] },
        { type: 'fill', prompt: 'There has been a big ___ in your writing this year. (improve)', answers: ['improvement'] },
        { type: 'mcq', prompt: 'Which word is spelled correctly?', options: ['happyness', 'happiness', 'happines', 'happieness'], answer: 1, explain: 'y → i before -ness: happiness.' },
        { type: 'tf', prompt: 'A person who plays the piano is a pianist.', answer: true },
      ],
    },
    {
      id: 'g9-adjective-suffixes',
      title: 'Making Adjectives',
      rules: [
        {
          title: 'Common suffixes',
          points: ['*-ful* (with): help → helpful, hope → hopeful', '*-less* (without): care → careless, harm → harmless', '*-ous*: danger → dangerous, fame → famous', '*-al*: nature → natural, music → musical'],
        },
        {
          title: 'More suffixes',
          points: ['*-able / -ible*: enjoy → enjoyable, sense → sensible', '*-ive*: create → creative, attract → attractive', '*-y*: rain → rainy, sun → sunny'],
        },
        {
          title: '-ed and -ing adjectives',
          points: ['*-ed*: how a person *feels*: I was *bored*.', '*-ing*: the thing that *causes* the feeling: The lesson was *boring*.'],
          examples: ['The film was *exciting*. · We were *excited*.'],
          tip: '*-ful* has only one *l*: “helpfull” ✗ → help*ful* ✓.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A careless driver is a driver who…', options: ['is very careful', 'doesn’t take care', 'owns a car', 'drives slowly'], answer: 1, explain: '-less means “without”: without care.' },
        { type: 'fill', prompt: 'The film was so ___ that I watched it twice. (enjoy)', answers: ['enjoyable'] },
        { type: 'mcq', prompt: 'Swimming in the sea during a storm is ___.', options: ['danger', 'dangerous', 'dangerful', 'dangerless'], answer: 1 },
        { type: 'match', prompt: 'Match each word with its adjective.', pairs: [['nature', 'natural'], ['fame', 'famous'], ['create', 'creative'], ['sun', 'sunny'], ['hope', 'hopeful']] },
        { type: 'mcq', prompt: 'The lesson was very long. All the students felt ___.', options: ['boring', 'bored', 'bore', 'boredom'], answer: 1, explain: 'How people feel → -ed adjective.' },
        { type: 'tf', prompt: 'A harmless animal can hurt you.', answer: false, explain: '-less means “without”: harmless = without harm.' },
        { type: 'fill', prompt: 'Thank you for your help. You were very ___. (help)', answers: ['helpful'] },
      ],
    },
    {
      id: 'g9-verbs-adverbs',
      title: 'Making Verbs and Adverbs',
      rules: [
        {
          title: 'Making verbs',
          points: ['*-en*: wide → widen, short → shorten, strength → strengthen', '*-ise*: modern → modernise, apology → apologise', '*-ify*: simple → simplify, class → classify'],
          tip: 'British spelling uses *-ise* (apologise, organise); American spelling uses -ize.',
        },
        {
          title: 'Making adverbs',
          points: ['Adjective + *-ly*: careful → carefully, quick → quickly', '*-y* → *-ily*: easy → easily · *-le* → *-ly*: gentle → gently', '*-ic* → *-ically*: basic → basically', 'Irregular: good → *well*'],
        },
        {
          title: 'Word families',
          points: ['One root can make words of different classes.'],
          examples: ['creation (noun) · create (verb) · creative (adjective) · creatively (adverb)', 'strength (noun) · strengthen (verb) · strong (adjective) · strongly (adverb)'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'They are going to ___ the road to make space for more cars. (wide)', options: ['widely', 'widen', 'width', 'wideness'], answer: 1 },
        { type: 'fill', prompt: 'Can you ___ this explanation? It is too difficult. (simple)', answers: ['simplify'] },
        { type: 'mcq', prompt: 'He drives very ___. (careful)', options: ['careful', 'carefully', 'carefulness', 'care'], answer: 1, explain: 'An adverb describes how he drives.' },
        { type: 'match', prompt: 'Match each word class with a word from the “create” family.', pairs: [['Noun', 'creation'], ['Verb', 'create'], ['Adjective', 'creative'], ['Adverb', 'creatively']] },
        { type: 'sort', prompt: 'Verb, adjective or adverb?', groups: ['Verb', 'Adjective', 'Adverb'], items: [['strengthen', 0], ['strong', 1], ['strongly', 2], ['apologise', 0], ['easily', 2], ['famous', 1]] },
        { type: 'fill', prompt: 'She answered the question ___. (easy)', answers: ['easily'] },
        { type: 'tf', prompt: 'The adverb from “gentle” is “gentlely”.', answer: false, explain: '-le → -ly: gently.' },
      ],
    },
    {
      id: 'g9-prefixes',
      title: 'Negative and Other Prefixes',
      rules: [
        {
          title: 'Negative prefixes',
          points: ['*un-*: happy → unhappy, kind → unkind', '*in-*: correct → incorrect, visible → invisible', '*im-* (often before m or p): possible → impossible, polite → impolite, patient → impatient', '*il-* (before l): legal → illegal, logical → illogical', '*ir-* (before r): regular → irregular, responsible → irresponsible', '*dis-*: agree → disagree, honest → dishonest'],
          tip: 'Keep both letters when the prefix meets the word: *ill*egal, *irr*egular, *unn*ecessary.',
        },
        {
          title: 'Other prefixes',
          points: ['*re-* (again): write → rewrite', '*mis-* (wrongly): understand → misunderstand', '*over-* (too much): sleep → oversleep', '*under-* (not enough): cooked → undercooked', '*pre-* (before): view → preview'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The opposite of “possible” is…', options: ['unpossible', 'impossible', 'inpossible', 'dispossible'], answer: 1 },
        { type: 'sort', prompt: 'Which negative prefix does each word take?', groups: ['im-', 'il-', 'ir-'], items: [['polite', 0], ['patient', 0], ['legal', 1], ['logical', 1], ['regular', 2], ['responsible', 2]] },
        { type: 'fill', prompt: 'It is ___ to drive without a licence. (legal)', answers: ['illegal'] },
        { type: 'mcq', prompt: 'I ___ what you said. I thought you meant Tuesday, not Thursday.', options: ['overunderstood', 'misunderstood', 'disunderstood', 'reunderstood'], answer: 1 },
        { type: 'match', prompt: 'Match each prefix with its meaning.', pairs: [['re-', 'again'], ['mis-', 'wrongly'], ['over-', 'too much'], ['pre-', 'before'], ['dis-', 'not / the opposite']] },
        { type: 'fill', prompt: 'My essay had many mistakes, so I had to ___ it. (write again)', answers: ['rewrite'] },
        { type: 'tf', prompt: '“Irregular” is spelled with two r’s.', answer: true },
      ],
    },
    {
      id: 'g9-collocations',
      title: 'Common Collocations',
      rules: [
        {
          title: 'make or do?',
          points: ['*make*: creating or producing something: make a *mistake*, a *decision*, a *noise*, *friends*, a *cake*.', '*do*: tasks, work and activities: do *homework*, the *shopping*, your *best*, *exercise*, someone a *favour*.'],
          tip: '“I did a mistake” ✗ → I *made* a mistake ✓.',
        },
        {
          title: 'have and take',
          points: ['*have*: breakfast, lunch, dinner, a party, fun, a good time', '*take*: a photo, an exam, a bus / taxi, medicine'],
        },
        {
          title: 'Adjective + noun, verb + noun',
          points: ['*heavy* rain, *heavy* traffic, *strong* coffee, a *high* temperature', '*pay* attention, *tell* the truth, *keep* a secret, *catch* a cold, *break* a promise'],
          examples: ['There was *heavy rain* in Beirut last night.', 'Please *pay attention*. This is important.'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'make or do?', groups: ['make', 'do'], items: [['a mistake', 0], ['homework', 1], ['a decision', 0], ['the shopping', 1], ['a noise', 0], ['your best', 1], ['friends', 0]] },
        { type: 'mcq', prompt: 'There was ___ rain in Beirut last night.', options: ['strong', 'heavy', 'big', 'fat'], answer: 1 },
        { type: 'fill', prompt: 'Please ___ attention. This is important.', answers: ['pay'] },
        { type: 'mcq', prompt: 'Can you ___ a photo of us in front of the castle?', options: ['make', 'take', 'do', 'have'], answer: 1 },
        { type: 'match', prompt: 'Match each verb with its noun.', pairs: [['tell', 'the truth'], ['catch', 'a cold'], ['keep', 'a secret'], ['break', 'a promise']] },
        { type: 'tf', prompt: '“I did a mistake in the test” is correct.', answer: false, explain: 'We make a mistake.' },
        { type: 'mcq', prompt: 'I’d like a ___ coffee, please. I’m very tired.', options: ['heavy', 'strong', 'high', 'hard'], answer: 1 },
      ],
    },
  ],
};
