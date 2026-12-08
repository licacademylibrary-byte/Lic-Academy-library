import type { Unit } from '../types';

export const g7EnglishPronouns: Unit = {
  id: 'g7-english-pronouns',
  grade: 7,
  subject: 'english',
  title: 'Pronouns and Determiners',
  summary: 'Reflexive and indefinite pronouns, possessives with whose, this / that / these / those, and each, every, both and all.',
  lessons: [
    {
      id: 'g7-reflexive-pronouns',
      title: 'Reflexive Pronouns',
      rules: [
        {
          title: 'The forms',
          points: ['I → *myself*, you → *yourself*, he → *himself*, she → *herself*, it → *itself*', 'we → *ourselves*, you (plural) → *yourselves*, they → *themselves*', 'Singular ends in *-self*; plural ends in *-selves*.'],
        },
        {
          title: 'When do we use them?',
          points: ['When the *subject and the object are the same* person or thing.', 'To show that someone did something *without help*: *by myself* = alone, without help.'],
          examples: ['I cut *myself* with a knife.', 'Lina taught *herself* to play the oud.', 'Karim built the model *himself*. (no one helped him)', 'She lives *by herself*. (alone)'],
          tip: '“hisself” and “theirselves” do not exist → *himself*, *themselves*.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each pronoun with its reflexive pronoun.', pairs: [['I', 'myself'], ['he', 'himself'], ['we', 'ourselves'], ['they', 'themselves'], ['you (plural)', 'yourselves']] },
        { type: 'fill', prompt: 'Be careful with that knife, Rami! Don’t cut ___.', answers: ['yourself'], explain: 'Talking to one person (Rami) → yourself.' },
        { type: 'mcq', prompt: 'Nobody helped Karim. He fixed his bike ___.', options: ['him', 'himself', 'hisself', 'his'], answer: 1, explain: 'Without help → himself.' },
        { type: 'fill', prompt: 'The children enjoyed ___ at the party.', answers: ['themselves'], explain: 'The children = they → themselves.' },
        { type: 'mcq', prompt: 'The cat is washing ___.', options: ['itself', 'itsself', 'theirselves', 'it'], answer: 0 },
        { type: 'tf', prompt: '“He made it hisself.” is correct.', answer: false, explain: 'The correct form is himself.' },
      ],
    },
    {
      id: 'g7-indefinite-pronouns',
      title: 'Indefinite Pronouns: someone, anything, nobody…',
      rules: [
        {
          title: 'How they are built',
          points: ['*some- / any- / no- / every-* + *-one* or *-body* (people), *-thing* (things), *-where* (places).', 'Examples: someone, anybody, nothing, everywhere, no one (two words).'],
        },
        {
          title: 'When do we use each one?',
          points: ['*some-* in positive sentences (and offers): There’s *someone* at the door.', '*any-* in questions and negatives: Did you see *anything*? I didn’t go *anywhere*.', '*no-* = not any, with a *positive* verb: I saw *nobody*. = I didn’t see anybody.', '*every-* = all: *Everyone* is here.'],
        },
        {
          title: 'Singular verb',
          points: ['Indefinite pronouns take a *singular* verb.'],
          examples: ['*Everyone is* happy.', '*Nobody knows* the answer.', '*Something smells* good.'],
          tip: 'Only one negative: “I didn’t see nothing” ✗ → I didn’t see *anything* / I saw *nothing*.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'There’s ___ at the door. Can you open it?', options: ['someone', 'anyone', 'everyone'], answer: 0, explain: 'Positive sentence, one unknown person → someone.' },
        { type: 'mcq', prompt: 'I didn’t buy ___ at the market.', options: ['something', 'anything', 'nothing'], answer: 1, explain: 'Negative sentence (didn’t) → anything. “nothing” would make two negatives.' },
        { type: 'fill', prompt: 'The question was too hard. ___ in the class knew the answer.', answers: ['No one', 'Nobody', 'No-one'], explain: 'Not one person → No one / Nobody, with a positive verb (knew).' },
        { type: 'mcq', prompt: 'Everyone ___ excited about the trip to Baalbek.', options: ['are', 'is', 'were'], answer: 1, explain: 'Indefinite pronouns take a singular verb → is.' },
        { type: 'sort', prompt: 'People, things or places?', groups: ['People', 'Things', 'Places'], items: [['somebody', 0], ['nothing', 1], ['anywhere', 2], ['everyone', 0], ['something', 1], ['nowhere', 2], ['no one', 0]] },
        { type: 'tf', prompt: '“She didn’t say nothing.” is correct.', answer: false, explain: 'Two negatives. Say: She didn’t say anything / She said nothing.' },
        { type: 'fill', prompt: 'Is there ___ I can do to help? (any + thing)', answers: ['anything'] },
      ],
    },
    {
      id: 'g7-possessives-whose',
      title: 'Possessives and whose',
      rules: [
        {
          title: 'Possessive adjectives and pronouns (review)',
          points: ['Possessive *adjectives* go *before a noun*: my, your, his, her, its, our, their.', 'Possessive *pronouns* stand *alone* (no noun after them): mine, yours, his, hers, ours, theirs.'],
          examples: ['This is *my* bag. This bag is *mine*.', 'Is this *your* pen or *hers*?'],
          tip: 'No apostrophe in possessive pronouns: *yours, hers, ours, theirs* (not “your’s”).',
        },
        {
          title: 'Asking about the owner: whose',
          points: ['*Whose + noun…?* or *Whose is…?* asks who something belongs to.', 'Answer with a possessive pronoun or a name + *’s*.'],
          examples: ['*Whose* bag is this? — It’s *mine*.', '*Whose* is this coat? — It’s *Rami’s*.'],
        },
        {
          title: 'whose or who’s?',
          points: ['*whose* = possession.', '*who’s* = *who is* or *who has*: *Who’s* that boy?'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: '“___ phone is ringing?” — “It’s mine.”', options: ['Who', 'Who’s', 'Whose'], answer: 2, explain: 'Asking about the owner → Whose.' },
        { type: 'fill', prompt: 'That isn’t my pencil. ___ is blue. (possessive pronoun)', answers: ['Mine'], explain: 'Stands alone without a noun → mine.' },
        { type: 'mcq', prompt: 'These books belong to Lina and Maya. They are ___.', options: ['their', 'theirs', 'their’s', 'them'], answer: 1, explain: 'No noun after it → possessive pronoun theirs (no apostrophe).' },
        { type: 'fill', prompt: '“Whose coat is this?” — “It’s ___ (Karim).”', answers: ["Karim's", 'Karim’s'], explain: 'Name + ’s shows the owner.' },
        { type: 'sort', prompt: 'Possessive adjective or possessive pronoun?', groups: ['Adjective (+ noun)', 'Pronoun (alone)'], items: [['our', 0], ['hers', 1], ['your', 0], ['mine', 1], ['their', 0], ['ours', 1]] },
        { type: 'tf', prompt: '“Who’s” means “who is” or “who has”.', answer: true },
        { type: 'mcq', prompt: 'Is this pen ___ or mine?', options: ['your', 'yours', 'your’s'], answer: 1, explain: 'No noun after it → yours.' },
      ],
    },
    {
      id: 'g7-demonstratives',
      title: 'this, that, these and those',
      rules: [
        {
          title: 'Near or far, singular or plural',
          points: ['*this* = singular, *near*: this book (here).', '*these* = plural, *near*: these books (here).', '*that* = singular, *far*: that house (over there).', '*those* = plural, *far*: those houses (over there).'],
          examples: ['*This* bag in my hand is heavy.', 'Look at *those* birds in the sky!'],
        },
        {
          title: 'Other uses',
          points: ['They can be used *alone*: What’s *that*? I like *these*.', 'On the phone, introduce yourself with *this*: Hello, *this is* Rami.', 'Time: *this* week (now), *that* day (in the past).'],
          tip: 'Uncountable nouns are singular: *this* information, *this* water (not “these”).',
        },
      ],
      questions: [
        { type: 'mcq', prompt: '___ shoes I’m wearing are too small.', options: ['This', 'These', 'That'], answer: 1, explain: 'Plural and near (I’m wearing them) → These.' },
        { type: 'mcq', prompt: 'Look at ___ birds over there in the sky!', options: ['this', 'these', 'those', 'that'], answer: 2, explain: 'Plural and far → those.' },
        { type: 'sort', prompt: 'this or these?', groups: ['this', 'these'], items: [['apple', 0], ['children', 1], ['information', 0], ['people', 1], ['bus', 0], ['buses', 1]], explain: 'children and people are plural; information is uncountable → singular.' },
        { type: 'fill', prompt: 'Hello, ___ is Lina speaking. Can I talk to Maya?', answers: ['this'], explain: 'On the phone we introduce ourselves with “this is”.' },
        { type: 'match', prompt: 'Match each word with its meaning.', pairs: [['this', 'one thing, near'], ['these', 'more than one, near'], ['that', 'one thing, far'], ['those', 'more than one, far']] },
        { type: 'tf', prompt: '“Those book is mine.” is correct.', answer: false, explain: '“book” is singular → That book is mine.' },
      ],
    },
    {
      id: 'g7-each-every-both-all',
      title: 'each, every, both and all',
      rules: [
        {
          title: 'every and each',
          points: ['*every* + *singular noun* + *singular verb*: all the members of a group (three or more).', '*each* + *singular noun*: every one *separately*. *each* can also be used for *two*.', '*each of* + the / my… + plural noun: *each of* the students.'],
          examples: ['*Every* student *has* a book.', 'She wore a ring on *each* hand.'],
          tip: 'Not “every students” → every *student*. For two things use *each*: each hand (not “every hand”).',
        },
        {
          title: 'both',
          points: ['*both* = *two* people or things together, with a *plural* verb.', '*both* + plural noun, *both of* + them / us.'],
          examples: ['*Both* my brothers *play* football.', '*Both of* them live in Beirut.'],
        },
        {
          title: 'all',
          points: ['*all* = the whole group (*three or more*), with a plural noun, or a whole amount with an uncountable noun.'],
          examples: ['*All* the students *passed*.', 'He spent *all* his money.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: '___ student in our class has a laptop.', options: ['Every', 'All', 'Both'], answer: 0, explain: 'Singular noun + singular verb (has) → Every.' },
        { type: 'mcq', prompt: 'I have two sisters. ___ of them live in Beirut.', options: ['Both', 'All', 'Every'], answer: 0, explain: 'Exactly two people → Both.' },
        { type: 'fill', prompt: 'She wore a bracelet on ___ wrist. (one on the left, one on the right)', answers: ['each'], explain: 'Two things, separately → each.' },
        { type: 'mcq', prompt: '___ the students in our school wear a uniform.', options: ['Every', 'Each', 'All'], answer: 2, explain: '“the students” is plural and a whole school is more than two → All.' },
        { type: 'tf', prompt: '“Every students has a book.” is correct.', answer: false, explain: 'every + singular noun: Every student has a book.' },
        { type: 'fill', prompt: '___ my parents are teachers. (my mum and my dad)', answers: ['Both'], explain: 'Two people → Both.' },
        { type: 'match', prompt: 'Match each word with its use.', pairs: [['both', 'exactly two, together'], ['all', 'the whole group or amount'], ['every', 'singular noun, a group of three or more'], ['each', 'singular noun, one by one (can be two)']] },
      ],
    },
  ],
};
