import type { Unit } from '../types';

export const g9BiologySenses: Unit = {
  id: 'g9-bio-senses',
  grade: 9,
  subject: 'biology',
  title: 'The Sense Organs',
  summary: 'The eye and how we see, eye defects and glasses, the ear and hearing, protecting our hearing, and the skin, tongue and nose.',
  lessons: [
    {
      id: 'eye',
      title: 'The Eye and Vision',
      rules: [
        {
          title: 'Parts of the eye',
          points: ['*Cornea*: the clear front window; it lets light in and starts to bend it.', '*Iris*: the coloured ring; it controls the size of the *pupil*, the black hole in its centre.', '*Lens*: clear and flexible; it *focuses* the light.', '*Retina*: the inner layer at the back, full of *light receptors* (rods and cones).', '*Optic nerve*: carries the nerve message from the retina to the *brain*.'],
          figure: 'g9-bio-eye',
        },
        {
          title: 'How we see',
          points: ['Light → cornea → pupil → lens → *retina*, where a small *upside-down* image forms.', 'The receptors send a message along the optic nerve; the *brain* turns the image the right way up.'],
          examples: ['Lina reads a sign in Byblos: light from the sign enters her eye and the image falls on her retina.'],
        },
        {
          title: 'The pupil reflex',
          points: ['In *bright* light the iris makes the pupil *smaller* to protect the retina.', 'In *dim* light the pupil becomes *larger* to let in more light.'],
          tip: 'We see with the *brain*: the eye only receives the light. Damage to the optic nerve causes blindness even if the eye is healthy.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of the eye.', figure: 'g9-bio-eye', labels: ['Cornea', 'Iris', 'Lens', 'Retina', 'Optic nerve'], extra: ['Eardrum', 'Cochlea'] },
        { type: 'order', prompt: 'Put the path of light through the eye in order.', items: ['Cornea', 'Pupil', 'Lens', 'Retina', 'Optic nerve'] },
        { type: 'mcq', prompt: 'Karim walks out of a dark room into bright sunlight. What happens to his pupils?', options: ['They get larger', 'They get smaller', 'They do not change', 'They turn red'], answer: 1 },
        { type: 'match', prompt: 'Match each part of the eye with its role.', pairs: [['Iris', 'Controls the size of the pupil'], ['Lens', 'Focuses the light'], ['Retina', 'Contains the light receptors'], ['Optic nerve', 'Carries the message to the brain']] },
        { type: 'tf', prompt: 'The image formed on the retina is upside down.', answer: true, explain: 'The image on the retina is inverted; the brain turns it the right way up.' },
        { type: 'fill', prompt: 'The coloured part of the eye is the ___.', answers: ['iris'] },
      ],
    },
    {
      id: 'eye-defects',
      title: 'Eye Defects and Glasses',
      rules: [
        {
          title: 'Short sight (myopia)',
          points: ['A short-sighted person sees *near* objects clearly but *far* objects are blurred.', 'The image of a far object forms *in front of* the retina.', 'Corrected with a *diverging (concave)* lens.'],
        },
        {
          title: 'Long sight (hypermetropia)',
          points: ['A long-sighted person sees *far* objects clearly but *near* objects are blurred.', 'The image of a near object would form *behind* the retina.', 'Corrected with a *converging (convex)* lens.', 'With age the lens becomes less flexible (*presbyopia*); many people over 45 need *reading glasses* (converging lenses).'],
          examples: ['Rami cannot read the board from the back of the class but reads his book easily → short sight.', 'Grandmother Salma holds the newspaper far away to read it → presbyopia.'],
          tip: 'Short sight → *concave* (diverging). Long sight → *convex* (converging). Do not mix them up.',
        },
        {
          title: 'Caring for your eyes',
          points: ['Never look directly at the *Sun*; wear sunglasses in strong light.', 'Take screen breaks: every *20 minutes*, look at something about *6 metres* away for *20 seconds*.', 'Read in good light, and eat foods rich in *vitamin A* (carrots, green vegetables).', 'Have regular eye tests.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A student sees far objects blurred but reads a book clearly. What is the defect?', options: ['Long sight', 'Short sight', 'Colour blindness', 'Presbyopia'], answer: 1 },
        { type: 'mcq', prompt: 'Which lens corrects short sight?', options: ['A converging (convex) lens', 'A diverging (concave) lens', 'A flat glass', 'No lens can correct it'], answer: 1 },
        { type: 'sort', prompt: 'Short sight or long sight?', groups: ['Short sight', 'Long sight'], items: [['Far objects are blurred', 0], ['Near objects are blurred', 1], ['Image forms in front of the retina', 0], ['Image forms behind the retina', 1], ['Corrected with a concave lens', 0], ['Corrected with a convex lens', 1]] },
        { type: 'tf', prompt: 'Presbyopia is caused by the lens becoming less flexible with age.', answer: true },
        { type: 'fill', prompt: 'The medical name for short sight is ___.', answers: ['myopia'] },
        { type: 'sort', prompt: 'Good or bad for your eyes?', groups: ['Good', 'Bad'], items: [['Taking a break from the screen every 20 minutes', 0], ['Looking straight at the Sun', 1], ['Eating carrots and green vegetables', 0], ['Reading in a dark room', 1], ['Regular eye tests', 0]] },
      ],
    },
    {
      id: 'ear',
      title: 'The Ear and Hearing',
      rules: [
        {
          title: 'Three parts of the ear',
          points: ['*Outer ear*: the *pinna* (ear flap) collects sound; the *ear canal* leads it inwards.', '*Middle ear*: the *eardrum* vibrates; three tiny bones, the *ossicles* (hammer, anvil, stirrup), pass on and amplify the vibrations.', '*Inner ear*: the *cochlea*, a fluid-filled spiral with hearing receptors; the *semicircular canals* help with *balance*.', 'The *auditory nerve* carries the message to the brain.'],
          figure: 'g9-bio-ear',
        },
        {
          title: 'How we hear',
          points: ['Sound waves → ear canal → eardrum vibrates → ossicles → cochlea → auditory nerve → *brain*.', 'The receptors in the cochlea change the vibrations into *nerve messages*.'],
          tip: 'The *semicircular canals* are in the ear but they are for *balance*, not hearing. This is why an ear infection can make you dizzy.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of the ear.', figure: 'g9-bio-ear', labels: ['Pinna', 'Ear canal', 'Eardrum', 'Ossicles', 'Cochlea'], extra: ['Retina', 'Lens'] },
        { type: 'order', prompt: 'Put the path of sound in order.', items: ['Pinna', 'Ear canal', 'Eardrum', 'Ossicles', 'Cochlea', 'Auditory nerve'] },
        { type: 'sort', prompt: 'Outer, middle or inner ear?', groups: ['Outer ear', 'Middle ear', 'Inner ear'], items: [['Pinna', 0], ['Ear canal', 0], ['Eardrum', 1], ['Ossicles', 1], ['Cochlea', 2], ['Semicircular canals', 2]] },
        { type: 'mcq', prompt: 'Which part of the ear helps us keep our balance?', options: ['The pinna', 'The eardrum', 'The semicircular canals', 'The ear canal'], answer: 2 },
        { type: 'tf', prompt: 'The ossicles are three tiny bones in the middle ear.', answer: true },
        { type: 'fill', prompt: 'The spiral part of the inner ear that contains the hearing receptors is the ___.', answers: ['cochlea'] },
      ],
    },
    {
      id: 'hearing-protection',
      title: 'Protecting Our Hearing',
      rules: [
        {
          title: 'Loudness and danger',
          points: ['The loudness of a sound is measured in *decibels (dB)*.', 'Long exposure to sounds above about *85 dB* can damage the receptors in the cochlea *for ever*.', 'Very loud sounds (fireworks, an explosion, about 140 dB) can damage the ear at once.'],
          examples: ['Whisper ≈ 30 dB · normal talk ≈ 60 dB · busy traffic in Beirut ≈ 85 dB · concert ≈ 110 dB.'],
        },
        {
          title: 'Signs and protection',
          points: ['Signs of damage: *ringing* in the ears (tinnitus), muffled hearing after a loud event.', 'Use the *60/60 rule* with earphones: at most *60 %* of the volume for at most *60 minutes* at a time.', 'Wear *ear plugs* or ear muffs at concerts and in noisy workshops; stay away from loudspeakers.', 'Do not push cotton buds or objects into the ear canal; they can push wax deeper or hurt the eardrum.'],
          tip: 'Hearing damaged by noise usually does *not* come back, so prevention is the only cure.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The loudness of a sound is measured in…', options: ['hertz', 'decibels', 'metres', 'newtons'], answer: 1 },
        { type: 'num', prompt: 'A concert is at 100 dB. By how many decibels is it above the 85 dB danger level?', answer: 15, unit: 'dB' },
        { type: 'order', prompt: 'Order these sounds from the quietest to the loudest.', items: ['A whisper', 'Normal conversation', 'Busy traffic', 'A rock concert', 'Fireworks close by'] },
        { type: 'sort', prompt: 'Safe or harmful for your hearing?', groups: ['Safe', 'Harmful'], items: [['Earphones at 50 % volume for 30 minutes', 0], ['Standing next to a loudspeaker at a wedding', 1], ['Wearing ear plugs in a noisy workshop', 0], ['Earphones at full volume for 3 hours', 1], ['Pushing a pen into the ear canal', 1]] },
        { type: 'tf', prompt: 'Hearing damaged by loud noise always heals by itself after a few days.', answer: false, explain: 'Damage to the receptors of the cochlea is usually permanent.' },
        { type: 'fill', prompt: 'A ringing sound in the ears after a loud event is called ___.', answers: ['tinnitus'] },
      ],
    },
    {
      id: 'skin-taste-smell',
      title: 'Skin, Taste and Smell',
      rules: [
        {
          title: 'The skin: the sense of touch',
          points: ['The skin contains receptors for *touch*, *pressure*, *pain*, *heat* and *cold*.', 'The *fingertips* and *lips* have the most receptors, so they are the most *sensitive*; the back has few.'],
          examples: ['Blind people read *Braille* with their fingertips.'],
        },
        {
          title: 'The tongue: taste',
          points: ['The tongue has *taste buds* that detect five basic tastes: *sweet, salty, sour, bitter* and *umami* (savoury).', 'Taste buds only detect substances *dissolved* in saliva.'],
          examples: ['Sugar → sweet · lemon → sour · coffee → bitter · crisps → salty.'],
          tip: 'Every part of the tongue can detect every taste. The old "tongue map" is a myth.',
        },
        {
          title: 'The nose: smell',
          points: ['Smell receptors are in the *roof of the nasal cavity*; they detect chemicals in the *air*.', 'The *olfactory nerve* carries the message to the brain.', 'The *flavour* of food = taste + smell. With a blocked nose (a cold), food seems tasteless.'],
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each sense organ with its sense.', pairs: [['Skin', 'Touch'], ['Tongue', 'Taste'], ['Nose', 'Smell'], ['Eye', 'Sight'], ['Ear', 'Hearing']] },
        { type: 'mcq', prompt: 'Which part of the body is the most sensitive to touch?', options: ['The back', 'The fingertips', 'The elbow', 'The heel'], answer: 1 },
        { type: 'sort', prompt: 'Which basic taste is it?', groups: ['Sweet', 'Sour', 'Bitter'], items: [['Honey', 0], ['Lemon juice', 1], ['Black coffee', 2], ['Ripe dates', 0], ['Vinegar', 1]] },
        { type: 'tf', prompt: 'Only the tip of the tongue can detect sweet tastes.', answer: false, explain: 'Every part of the tongue has taste buds for all the basic tastes.' },
        { type: 'mcq', prompt: 'Why does food seem tasteless when you have a cold?', options: ['The taste buds are destroyed', 'The blocked nose cannot smell the food', 'Saliva stops being made', 'The tongue becomes cold'], answer: 1, explain: 'Flavour is taste + smell. Without smell we only detect the basic tastes.' },
        { type: 'fill', prompt: 'The small structures on the tongue that detect tastes are called taste ___.', answers: ['buds'] },
      ],
    },
  ],
};
