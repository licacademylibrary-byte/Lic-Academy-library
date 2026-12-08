import type { Unit } from '../types';

export const g8EnglishPhrasal: Unit = {
  id: 'g8-english-phrasal',
  grade: 8,
  subject: 'english',
  title: 'Prepositions and Phrasal Verbs',
  summary: 'Prepositions of time, place and movement, verbs followed by a preposition, and common phrasal verbs with their objects.',
  lessons: [
    {
      id: 'g8-prepositions-time',
      title: 'Prepositions of Time',
      rules: [
        {
          title: 'in, on, at (review)',
          points: ['*at* + clock times and short moments: at 7:30, at noon, at night, at the weekend.', '*on* + days and dates: on Monday, on 22 November, on my birthday, on Friday morning.', '*in* + months, years, seasons, centuries and parts of the day: in July, in 2025, in winter, in the morning.'],
          tip: 'No preposition before *this, next, last, every, today, tomorrow, yesterday*: I’ll see you *next* Friday ✓ (not “on next Friday”).',
        },
        {
          title: 'for, since, during',
          points: ['*for* + a length of time: for two hours, for three weeks.', '*since* + a starting point: since 2019, since Monday.', '*during* + a noun (when something happens): *during* the film, *during* the summer holidays.'],
          examples: ['I fell asleep *during* the lesson.', 'We have lived here *since* 2018.'],
        },
        {
          title: 'until and by',
          points: ['*until* = up to that time (the action continues): The shop is open *until* 9 p.m.', '*by* = not later than (the deadline): Hand in your project *by* Friday.'],
          examples: ['I waited *until* six. · Please be home *by* ten.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Lebanon’s Independence Day is ___ 22 November.', options: ['in', 'on', 'at', 'by'], answer: 1, explain: 'on + a date.' },
        { type: 'sort', prompt: 'in, on or at?', groups: ['in', 'on', 'at'], items: [['the 1990s', 0], ['Saturday afternoon', 1], ['midnight', 2], ['spring', 0], ['New Year’s Day', 1], ['half past four', 2]] },
        { type: 'mcq', prompt: 'Nobody spoke ___ the exam.', options: ['for', 'since', 'during', 'until'], answer: 2, explain: 'during + a noun (the exam).' },
        { type: 'mcq', prompt: 'You must send the form ___ Thursday at the latest.', options: ['until', 'by', 'since', 'during'], answer: 1, explain: 'A deadline → by.' },
        { type: 'fill', prompt: 'We stayed at the party ___ midnight, then we went home.', answers: ['until', 'till'], explain: 'The action continued up to that time → until.' },
        { type: 'tf', prompt: '“See you on next Monday!” is correct.', answer: false, explain: 'No preposition before next: See you next Monday!' },
      ],
    },
    {
      id: 'g8-prepositions-place',
      title: 'Prepositions of Place and Movement',
      rules: [
        {
          title: 'in, on, at for places',
          points: ['*at* + a point or a building where something happens: at the bus stop, at school, at home, at work, at the airport.', '*in* + inside an area or a closed space: in the kitchen, in Beirut, in a car, in the newspaper.', '*on* + a surface or a line: on the wall, on the second floor, on the bus, on a plane, on the coast.'],
          examples: ['She lives *in* Zahle *on* Main Street.', 'I’m *on* the bus. · She’s *in* a taxi.'],
          tip: 'We say *on* the bus / train / plane, but *in* a car / taxi.',
        },
        {
          title: 'Movement',
          points: ['*into / out of*: Walk *into* the room. Get *out of* the car.', '*across*: from one side to the other (a road, a river).', '*through*: from one end to the other of something closed (a tunnel, a forest).', '*along*: following a line (a street, the beach).', '*past*: going by something without stopping.', '*up / down*, *over / under*, *towards*.'],
          examples: ['We walked *along* the Corniche.', 'The train went *through* a long tunnel.', 'Drive *past* the school and turn left.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Sorry, I can’t talk now. I’m ___ the bus.', options: ['in', 'on', 'at', 'into'], answer: 1, explain: 'on the bus / train / plane.' },
        { type: 'mcq', prompt: 'Wait for me ___ the bus stop.', options: ['at', 'in', 'on', 'into'], answer: 0, explain: 'at + a point.' },
        { type: 'mcq', prompt: 'The cat jumped ___ the wall and ran away.', options: ['over', 'through', 'into', 'along'], answer: 0, explain: 'over = from one side to the other, above it.' },
        { type: 'match', prompt: 'Match each preposition with its meaning.', pairs: [['across', 'from one side to the other'], ['through', 'from one end to the other of something closed'], ['along', 'following a line'], ['past', 'going by without stopping']] },
        { type: 'fill', prompt: 'Take the keys ___ of your pocket and open the door. (one word)', answers: ['out'], explain: 'out of = movement from inside.' },
        { type: 'sort', prompt: 'in or on?', groups: ['in', 'on'], items: [['a taxi', 0], ['the plane', 1], ['the kitchen', 0], ['the third floor', 1], ['Lebanon', 0], ['the wall', 1]] },
      ],
    },
    {
      id: 'g8-verb-preposition',
      title: 'Verb + Preposition',
      rules: [
        {
          title: 'Verbs that need a preposition',
          points: ['Some verbs need a fixed preposition before their object. Learn them together.', '*listen to*, *wait for*, *look at*, *look for* (= search), *belong to*, *depend on*, *ask for*, *pay for*, *agree with* (a person), *laugh at*, *dream about / of*, *arrive at / in*.'],
          examples: ['I’m *listening to* music.', 'This bag *belongs to* Lina.', 'It *depends on* the weather.', 'Who’s going to *pay for* the tickets?'],
        },
        {
          title: 'Watch out!',
          points: ['*arrive in* + a city or country: We arrived *in* Paris. *arrive at* + a building or place: We arrived *at* the airport.', 'No preposition after *discuss, enter, marry, call, phone*: We discussed the problem ✓ (not “discussed about”).'],
          tip: '“I’m waiting you” ✗ → I’m waiting *for* you ✓.',
        },
        {
          title: 'In questions',
          points: ['The preposition usually goes at the *end* of the question.'],
          examples: ['Who are you *waiting for*?', 'What are you *looking at*?', 'Who does this phone *belong to*?'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'We’re waiting ___ the bus. It’s late again.', options: ['to', 'for', 'on', 'at'], answer: 1, explain: 'wait for.' },
        { type: 'fill', prompt: 'Does this pencil case belong ___ you?', answers: ['to'], explain: 'belong to.' },
        { type: 'mcq', prompt: 'We arrived ___ Beirut late at night.', options: ['at', 'in', 'to', 'on'], answer: 1, explain: 'arrive in + a city.' },
        { type: 'match', prompt: 'Match each verb with its preposition.', pairs: [['depend', 'on'], ['listen', 'to'], ['laugh', 'at'], ['ask', 'for']] },
        { type: 'tf', prompt: '“Let’s discuss about the trip.” is correct.', answer: false, explain: 'discuss takes no preposition: Let’s discuss the trip.' },
        { type: 'order', prompt: 'Make a question.', items: ['What', 'are', 'you', 'looking', 'for?'] },
        { type: 'mcq', prompt: 'I don’t agree ___ you. I think you’re wrong.', options: ['to', 'with', 'on', 'for'], answer: 1, explain: 'agree with + a person.' },
      ],
    },
    {
      id: 'g8-phrasal-verbs',
      title: 'Common Phrasal Verbs',
      rules: [
        {
          title: 'What is a phrasal verb?',
          points: ['A *phrasal verb* = verb + a small word (*up, down, on, off, out, after, away…*).', 'The meaning is often *different* from the verb alone: *give* ≠ *give up* (= stop doing).'],
          examples: ['I *gave up* chocolate for a month.'],
        },
        {
          title: 'Everyday phrasal verbs',
          points: ['*get up* = leave your bed · *wake up* = stop sleeping', '*put on* = dress in · *take off* = remove (clothes); also: a plane leaves the ground', '*turn on / off* = start / stop a machine or light', '*look after* = take care of · *look up* = find information in a dictionary or online', '*find out* = discover · *give up* = stop trying or doing', '*grow up* = become an adult · *run out of* = have no more', '*set off* = start a journey · *come back* = return'],
          examples: ['We *ran out of* petrol near Jbeil.', 'Who *looks after* your dog when you travel?', 'We *set off* at dawn.'],
          tip: 'A phrasal verb is one idea — learn it as a whole, like a new word.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each phrasal verb with its meaning.', pairs: [['give up', 'stop trying'], ['find out', 'discover'], ['look after', 'take care of'], ['grow up', 'become an adult'], ['come back', 'return']] },
        { type: 'mcq', prompt: 'It’s cold outside. ___ your jacket.', options: ['Put on', 'Take off', 'Turn on', 'Get up'], answer: 0, explain: 'put on = dress in.' },
        { type: 'mcq', prompt: 'If you don’t know a word, ___ in the dictionary.', options: ['look it after', 'look it up', 'find it up', 'give it up'], answer: 1, explain: 'look up = find information.' },
        { type: 'fill', prompt: 'We’ve run out ___ milk. Can you buy some?', answers: ['of'], explain: 'run out of = have no more.' },
        { type: 'mcq', prompt: 'The plane ___ at 6:10 and landed in Dubai four hours later.', options: ['took off', 'set up', 'got up', 'put off'], answer: 0, explain: 'take off = a plane leaves the ground.' },
        { type: 'tf', prompt: '“Don’t give up!” means “Don’t stop trying!”', answer: true },
      ],
    },
    {
      id: 'g8-phrasal-objects',
      title: 'Phrasal Verbs with Objects',
      rules: [
        {
          title: 'Separable phrasal verbs',
          points: ['With many phrasal verbs (*turn on/off, put on, take off, pick up, look up, throw away, wake up, fill in, give back*) a *noun* object can go *after* the phrasal verb or *between* its two parts.'],
          examples: ['Turn off *the TV*. = Turn *the TV* off.', 'Fill in *the form*. = Fill *the form* in.'],
        },
        {
          title: 'Pronoun objects go in the middle',
          points: ['With a *pronoun* (it, them, him, her…) the object *must* go *between* the verb and the small word.'],
          examples: ['Turn *it* off ✓ — Turn off it ✗', 'Pick *them* up ✓ — Pick up them ✗'],
          tip: 'Pronoun = in the middle, always.',
        },
        {
          title: 'Inseparable phrasal verbs',
          points: ['Some phrasal verbs *never* separate: *look after, look for, get on (a bus), get off, run out of, look forward to*.', 'The object always comes *after*: I look after *my sister*. I look after *her*.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The radio is too loud. Please turn ___.', options: ['down it', 'it down', 'it', 'down'], answer: 1, explain: 'A pronoun goes in the middle: turn it down.' },
        { type: 'mcq', prompt: 'Which sentence is correct?', options: ['Can you pick up them from school?', 'Can you pick them up from school?', 'Can you pick from school them up?', 'Can you up pick them from school?'], answer: 1, explain: 'Pronoun between the verb and “up”.' },
        { type: 'sort', prompt: 'Correct or incorrect?', groups: ['Correct', 'Incorrect'], items: [['Take your shoes off.', 0], ['Take off them.', 1], ['Throw it away.', 0], ['Throw away it.', 1], ['I look after my brother.', 0], ['I look my brother after.', 1]] },
        { type: 'fill', prompt: 'I borrowed your book. I’ll give it ___ tomorrow.', answers: ['back'], explain: 'give back = return; the pronoun “it” goes in the middle.' },
        { type: 'tf', prompt: '“Turn the lights off.” and “Turn off the lights.” are both correct.', answer: true, explain: 'With a noun object, both positions are possible.' },
        { type: 'order', prompt: 'Put the words in order.', items: ['Please', 'fill', 'it', 'in', 'carefully.'] },
      ],
    },
  ],
};
