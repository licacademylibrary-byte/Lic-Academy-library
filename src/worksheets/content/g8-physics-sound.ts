import type { Unit } from '../types';

export const g8PhysicsSound: Unit = {
  id: 'g8-phys-sound',
  grade: 8,
  subject: 'physics',
  title: 'Sound',
  summary: 'How sound is produced by vibrations, why it needs a medium, the speed of sound, echoes, pitch and loudness, and protecting our hearing from noise.',
  lessons: [
    {
      id: 'vibrations',
      title: 'Sound Is Produced by Vibrations',
      rules: [
        {
          title: 'Sound sources',
          points: ['Every sound is produced by an object that *vibrates*: it moves quickly *back and forth*.', 'This vibrating object is the *sound source*. When it stops vibrating, the sound *stops*.'],
          examples: ['Guitar or oud: the *strings* vibrate.', 'Drum (tabla, darbuka): the *skin* vibrates.', 'Voice: the *vocal cords* in the throat vibrate.', 'Loudspeaker: the *cone* (membrane) vibrates.'],
        },
        {
          title: 'Seeing the vibrations',
          points: ['A struck *tuning fork* dipped in water makes *splashes*.', 'Grains of rice on a drum *jump* when the drum is hit.', 'Touching your throat while speaking, you *feel* the vibrations.'],
          tip: 'To stop the sound of a cymbal, a drummer *grabs* it: this stops the vibrations.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'All sounds are produced by…', options: ['light', 'vibrating objects', 'electricity only', 'hot objects'], answer: 1 },
        { type: 'match', prompt: 'Match each instrument with the part that vibrates.', pairs: [['Oud', 'Strings'], ['Darbuka', 'Skin'], ['Human voice', 'Vocal cords'], ['Loudspeaker', 'Cone']] },
        { type: 'tf', prompt: 'When a guitar string stops vibrating, the sound stops.', answer: true },
        { type: 'mcq', prompt: 'A struck tuning fork is dipped in water and makes splashes. This shows that the tuning fork…', options: ['is hot', 'is vibrating', 'is magnetic', 'is very heavy'], answer: 1 },
        { type: 'fill', prompt: 'An object that produces a sound is called a sound ___.', answers: ['source'] },
        { type: 'mcq', prompt: 'Why does a drummer grab a cymbal with his hand?', options: ['To make it louder', 'To stop its vibrations and the sound', 'To make it vibrate faster', 'To warm it'], answer: 1 },
      ],
    },
    {
      id: 'propagation',
      title: 'Sound Needs a Medium',
      rules: [
        {
          title: 'How sound travels',
          points: ['The vibrating source makes the *particles* of the medium next to it vibrate; they pass the vibration on to their neighbours, and so on, up to our *ear*.', 'The particles only vibrate *around their place*: they do not travel with the sound.', 'Sound travels through *solids*, *liquids* and *gases*.'],
          examples: ['Putting your ear on a table, you hear a tap on the other end clearly (solid).', 'Dolphins and whales communicate under water (liquid).'],
        },
        {
          title: 'No sound in a vacuum',
          points: ['A *vacuum* contains no particles, so sound *cannot* travel through it.', 'Bell-jar experiment: a ringing bell is placed in a glass jar; as the air is pumped out, the sound becomes *weaker* until it can *hardly be heard*, though the hammer still moves.', 'In *space* astronauts talk by *radio*: radio waves, like light, can cross a vacuum.'],
          tip: 'Light crosses a vacuum (we see the Sun) but sound does not (we never hear explosions on the Sun).',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Can sound travel through it?', groups: ['Yes', 'No'], items: [['Air', 0], ['Water', 0], ['A wooden door', 0], ['A vacuum', 1], ['A steel rail', 0], ['Empty space between the stars', 1]] },
        { type: 'mcq', prompt: 'Air is pumped out of a jar containing a ringing bell. The sound…', options: ['gets louder', 'gets weaker until it can hardly be heard', 'does not change', 'gets higher'], answer: 1 },
        { type: 'tf', prompt: 'When sound travels from a radio to your ear, the air particles travel with the sound all the way to your ear.', answer: false, explain: 'Each particle only vibrates around its place and passes the vibration on.' },
        { type: 'mcq', prompt: 'Why do astronauts on the Moon use radios to talk to each other?', options: ['The Moon is too noisy', 'There is no air to carry sound', 'Sound is too fast there', 'Their helmets are magnetic'], answer: 1 },
        { type: 'order', prompt: 'Put the steps of hearing a drum in order.', items: ['The drum skin vibrates', 'Nearby air particles vibrate', 'The vibration passes from particle to particle', 'The eardrum vibrates', 'The brain recognises the sound'] },
        { type: 'fill', prompt: 'A space with no particles at all is called a ___.', answers: ['vacuum'] },
      ],
    },
    {
      id: 'speed-of-sound',
      title: 'The Speed of Sound',
      rules: [
        {
          title: 'Speed in different media',
          points: ['In air, sound travels at about *340 m/s*.', 'It is *faster in liquids* (about *1500 m/s* in water) and *even faster in solids* (about *5000 m/s* in steel).', 'Light is much faster: about *300 000 km/s*. So we see a flash *before* we hear its sound.'],
        },
        {
          title: 'Calculations',
          points: ['*d = v × t*  — d: distance in m; v: speed in m/s; t: time in s.', 'Also *t = d ÷ v* and *v = d ÷ t*.'],
          examples: ['Thunderstorm: the thunder is heard *3 s* after the lightning. Distance of the storm: d = 340 × 3 = *1020 m* (about 1 km).', 'Sound crosses 1500 m of sea water in t = 1500 ÷ 1500 = *1 s*.'],
          tip: 'In a thunderstorm, the light reaches you almost instantly, so the delay you measure is the time taken by the *sound*.',
        },
      ],
      questions: [
        { type: 'order', prompt: 'Order the media from the slowest to the fastest speed of sound.', items: ['Air', 'Water', 'Steel'] },
        { type: 'num', prompt: 'Karim hears thunder 5 s after seeing the lightning. How far away is the storm? (sound: 340 m/s)', answer: 1700, unit: 'm' },
        { type: 'num', prompt: 'How long does sound take to travel 680 m in air (340 m/s)?', answer: 2, unit: 's' },
        { type: 'num', prompt: 'A sound travels 4500 m in 3 s through sea water. What is its speed?', answer: 1500, unit: 'm/s' },
        { type: 'mcq', prompt: 'During a storm, we see the lightning before we hear the thunder because…', options: ['the lightning happens first', 'light travels much faster than sound', 'sound travels faster than light', 'our eyes are closer than our ears'], answer: 1, explain: 'Both are produced at the same moment, but light arrives almost instantly while sound needs about 3 s per kilometre.' },
        { type: 'tf', prompt: 'Sound travels faster in a steel rail than in air.', answer: true },
      ],
    },
    {
      id: 'echo',
      title: 'Echo',
      rules: [
        {
          title: 'What is an echo?',
          points: ['Sound can be *reflected* when it hits a large hard surface (a cliff, a wall, a mountain).', 'The reflected sound we hear after the original sound is an *echo*.', 'Our ear separates the two sounds only if the echo arrives at least *0.1 s* later, so the obstacle must be at least about *17 m* away.'],
        },
        {
          title: 'Measuring distances with echoes',
          points: ['The sound goes *to* the obstacle and *back*: it travels *twice* the distance.', '*Distance to obstacle = (v × t) ÷ 2*, where t is the time between the sound and its echo.'],
          examples: ['Lina shouts in front of a cliff in the Qadisha valley; the echo returns after 2 s: d = (340 × 2) ÷ 2 = *340 m*.'],
          tip: 'Do not forget to divide by *2*: the time measured is for the *return trip*.',
        },
        {
          title: 'Uses',
          points: ['*Sonar* on ships sends sound into the water and times the echo from the sea floor or a shoal of fish.', '*Bats* and dolphins find their way using echoes (*echolocation*).', 'Soft materials (curtains, carpets, foam) *absorb* sound and reduce echoes in a hall.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'An echo is…', options: ['a sound that is absorbed', 'a sound that is reflected back to us', 'a sound in a vacuum', 'a very high sound'], answer: 1 },
        { type: 'num', prompt: 'Rami claps in front of a cliff and hears the echo 1 s later. How far away is the cliff? (sound: 340 m/s)', answer: 170, unit: 'm', explain: 'The sound travels 340 × 1 = 340 m there and back, so the cliff is 340 ÷ 2 = 170 m away.' },
        { type: 'num', prompt: 'A ship’s sonar receives the echo from the sea floor 2 s after sending the sound. How deep is the sea? (sound in water: 1500 m/s)', answer: 1500, unit: 'm', explain: '(1500 × 2) ÷ 2 = 1500 m.' },
        { type: 'tf', prompt: 'In a small bedroom, we usually hear a clear separate echo of our voice.', answer: false, explain: 'The walls are much closer than 17 m, so the reflected sound arrives too soon to be heard separately.' },
        { type: 'sort', prompt: 'Does the surface mostly reflect or absorb sound?', groups: ['Reflects sound', 'Absorbs sound'], items: [['A bare concrete wall', 0], ['Thick curtains', 1], ['A rocky cliff', 0], ['A carpet', 1], ['Foam panels', 1]] },
        { type: 'mcq', prompt: 'Bats find insects in the dark by using…', options: ['their eyes', 'echoes of the sounds they make', 'light', 'magnetism'], answer: 1 },
      ],
    },
    {
      id: 'pitch-loudness-noise',
      title: 'Pitch, Loudness and Noise',
      rules: [
        {
          title: 'Pitch and frequency',
          points: ['The *frequency* is the number of vibrations per second, in *hertz (Hz)*.', 'High frequency → *high-pitched* (sharp) sound; low frequency → *low-pitched* (deep) sound.', 'Humans hear from about *20 Hz to 20 000 Hz*. Below: *infrasound*; above: *ultrasound* (heard by dogs and bats, used for medical scans).'],
          examples: ['A short, tight, thin string gives a *higher* note than a long, loose, thick one.'],
        },
        {
          title: 'Loudness',
          points: ['The *bigger the vibration* (its *amplitude*), the *louder* the sound.', 'Sound level is measured in *decibels (dB)* with a *sound level meter*.', 'Whisper: about 30 dB. Conversation: about 60 dB. Busy traffic: about 80 dB. Concert or generator up close: 100 dB or more.'],
          tip: 'Pitch and loudness are different: a soft whistle is high but quiet; a big drum hit is low but loud.',
        },
        {
          title: 'Noise and hearing protection',
          points: ['*Noise* is unwanted or unpleasant sound. Long exposure above about *85 dB* can *damage hearing* for good; sounds above *120 dB* are *painful*.', 'Protect yourself: *ear plugs* or *ear defenders*, keep *away* from loud sources (generators, speakers), keep headphone volume low, take breaks.', 'Reduce noise: *insulate* walls and windows (double glazing), put generators in soundproof boxes, plant trees along roads.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The unit of frequency is the…', options: ['decibel', 'hertz', 'newton', 'metre per second'], answer: 1 },
        { type: 'mcq', prompt: 'Which string of an oud gives the highest note?', options: ['Long and loose', 'Short and tight', 'Long and thick', 'Loose and thick'], answer: 1 },
        { type: 'sort', prompt: 'Can a human hear it?', groups: ['Audible', 'Ultrasound', 'Infrasound'], items: [['1000 Hz', 0], ['30 000 Hz', 1], ['10 Hz', 2], ['15 000 Hz', 0], ['50 000 Hz', 1]] },
        { type: 'tf', prompt: 'Hitting a drum harder makes the vibrations bigger and the sound louder.', answer: true },
        { type: 'tf', prompt: 'A loud sound is always a high-pitched sound.', answer: false, explain: 'Loudness depends on the amplitude of the vibration, pitch on its frequency: a big drum is loud but low.' },
        { type: 'order', prompt: 'Order these sounds from the quietest to the loudest.', items: ['A whisper', 'A normal conversation', 'Busy traffic in Beirut', 'A rock concert close to the speakers'] },
        { type: 'sort', prompt: 'Protects your hearing or harms it?', groups: ['Protects hearing', 'Harms hearing'], items: [['Wearing ear plugs near a generator', 0], ['Headphones at full volume for hours', 1], ['Standing next to concert speakers', 1], ['Double-glazed windows on a noisy road', 0]] },
      ],
    },
  ],
};
