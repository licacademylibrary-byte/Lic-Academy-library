import type { Unit } from '../types';

export const g8PhysicsMagnetism: Unit = {
  id: 'g8-phys-magnetism',
  grade: 8,
  subject: 'physics',
  title: 'Magnets and Magnetism',
  summary: 'Magnets and their poles, attraction and repulsion, magnetic materials, the magnetic field and the compass, the Earth’s magnetism and the electromagnet.',
  lessons: [
    {
      id: 'magnets-poles',
      title: 'Magnets and Their Poles',
      rules: [
        {
          title: 'Magnets',
          points: ['A *magnet* attracts objects made of *iron* and some other metals.', '*Natural magnets*: a rock called *magnetite* (lodestone). *Artificial magnets*: made of steel or special alloys, in many shapes: *bar*, *horseshoe* (U-shaped), *ring*, disc.'],
        },
        {
          title: 'The two poles',
          points: ['The magnetic effect is *strongest* at the two ends of a magnet, called its *poles*; it is weakest in the middle.', 'A freely hanging bar magnet turns until one end points *north*: this is its *north pole (N)*. The other end is the *south pole (S)*.', 'If you *cut* a magnet in two, you get *two smaller magnets*, each with an N and an S pole. You can never get a single pole alone.'],
          examples: ['Dip a bar magnet in iron filings: the filings gather in thick tufts at the *two ends*, very few in the middle.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Where is the magnetic effect of a bar magnet strongest?', options: ['In the middle', 'At the two ends (poles)', 'Equally everywhere', 'Only on its top face'], answer: 1 },
        { type: 'tf', prompt: 'If you break a bar magnet in half, you get one piece with only a north pole and one piece with only a south pole.', answer: false, explain: 'Each piece becomes a complete magnet with its own N and S poles.' },
        { type: 'fill', prompt: 'A natural magnetic rock is called ___.', answers: ['magnetite', 'lodestone'] },
        { type: 'mcq', prompt: 'A bar magnet is hung freely by a thread. The end that points north is its…', options: ['south pole', 'north pole', 'middle', 'neutral end'], answer: 1 },
        { type: 'sort', prompt: 'Natural or artificial magnet?', groups: ['Natural', 'Artificial'], items: [['A piece of magnetite', 0], ['A fridge magnet', 1], ['A horseshoe magnet in the lab', 1], ['A lodestone found in a mine', 0]] },
      ],
    },
    {
      id: 'attraction-repulsion',
      title: 'Attraction and Repulsion',
      rules: [
        {
          title: 'The law of poles',
          points: ['*Like poles repel*: N and N push each other away; S and S push each other away.', '*Unlike poles attract*: N and S pull each other together.'],
          examples: ['Two ring magnets on a pencil, with like poles facing, “float” above each other.'],
        },
        {
          title: 'A force at a distance',
          points: ['Magnets act *without touching*: the magnetic force is a force *at a distance*.', 'It gets *weaker* as the distance *increases*.', 'It acts *through* paper, cardboard, glass, plastic, wood and water.'],
        },
        {
          title: 'Testing for a magnet',
          points: ['A magnet *attracts* both an iron nail and the other magnet’s poles, so attraction does not prove that an object is a magnet.', '*Repulsion* is the only sure test: only a *magnet* can repel a magnet.'],
          tip: 'If an unknown bar is attracted by both poles of a magnet, it is simply *iron*, not a magnet.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each idea with what it means.', pairs: [['Like poles', 'Repel each other'], ['Unlike poles', 'Attract each other'], ['Moving the magnets apart', 'Weakens the force'], ['Repulsion', 'Proves that an object is a magnet']] },
        { type: 'mcq', prompt: 'A bar is repelled by the north pole of a magnet. The bar is…', options: ['made of copper', 'a magnet', 'made of plastic', 'made of iron but not magnetised'], answer: 1, explain: 'Only a magnet can repel a magnet.' },
        { type: 'mcq', prompt: 'An unknown bar is attracted by both the N and the S pole of a magnet. It is…', options: ['a magnet', 'made of iron but not a magnet', 'made of aluminium', 'made of wood'], answer: 1 },
        { type: 'tf', prompt: 'A magnet can attract a paper clip through a sheet of cardboard.', answer: true },
        { type: 'tf', prompt: 'The magnetic force gets stronger when the magnets are moved further apart.', answer: false },
        { type: 'mcq', prompt: 'Karim brings the S pole of a magnet near the S pole of another one. They…', options: ['attract', 'repel', 'do nothing', 'stick at their middles'], answer: 1 },
      ],
    },
    {
      id: 'magnetic-materials',
      title: 'Magnetic Materials',
      rules: [
        {
          title: 'Which materials are magnetic?',
          points: ['*Magnetic materials* are attracted by a magnet: *iron*, *steel* (mostly iron), *nickel* and *cobalt*.', '*Most metals are not magnetic*: aluminium, copper, brass, gold, silver, lead, zinc.', '*Non-metals* are not magnetic: wood, plastic, glass, rubber, paper.'],
          tip: 'Not every metal is magnetic: a magnet will not pick up an aluminium can or a copper wire.',
        },
        {
          title: 'Magnetising and uses',
          points: ['A steel needle *stroked* many times in the *same direction* with one pole of a magnet becomes a *magnet* itself.', '*Steel* keeps its magnetism (permanent magnets); soft *iron* loses it quickly (temporary magnets).', 'Heating or hammering a magnet can make it *lose* its magnetism.'],
          examples: ['At a recycling centre, a big magnet separates *iron and steel cans* from *aluminium cans*.'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Is it attracted by a magnet?', groups: ['Attracted', 'Not attracted'], items: [['Iron nail', 0], ['Aluminium can', 1], ['Steel paper clip', 0], ['Copper wire', 1], ['Nickel', 0], ['Gold ring', 1], ['Plastic ruler', 1]] },
        { type: 'tf', prompt: 'All metals are attracted by magnets.', answer: false, explain: 'Only a few metals, mainly iron, steel, nickel and cobalt, are magnetic.' },
        { type: 'mcq', prompt: 'How can a recycling centre separate steel cans from aluminium cans?', options: ['With a magnet: it picks up the steel cans', 'With a magnet: it picks up the aluminium cans', 'With water', 'With a thermometer'], answer: 0 },
        { type: 'order', prompt: 'Put the steps for magnetising a steel needle in order.', items: ['Place the needle on the table', 'Put one pole of a magnet at one end of the needle', 'Slide the pole along to the other end', 'Lift the magnet away and bring it back to the start', 'Repeat about 30 times in the same direction'] },
        { type: 'mcq', prompt: 'Which material keeps its magnetism and is used for permanent magnets?', options: ['Soft iron', 'Steel', 'Copper', 'Glass'], answer: 1 },
        { type: 'fill', prompt: 'The main magnetic materials are iron, steel, cobalt and ___.', answers: ['nickel'] },
      ],
    },
    {
      id: 'field-compass',
      title: 'The Magnetic Field and the Compass',
      rules: [
        {
          title: 'Magnetic field',
          points: ['The region around a magnet where it acts on magnetic objects is its *magnetic field*.', 'Iron filings sprinkled on paper over a magnet line up along curved *field lines*.', 'Outside the magnet, field lines go *from the N pole to the S pole*. They are *closest together* near the poles, where the field is *strongest*.', 'Field lines *never cross*.'],
          figure: 'g8-phys-bar-magnet',
        },
        {
          title: 'The compass',
          points: ['A *compass* is a small, light magnetic *needle* that can turn freely.', 'Placed in a magnetic field, the needle lines up with the field: its *north end* points in the *direction of the field line*.', 'So a compass can show the direction of a field and *find the poles* of a magnet: its north end points *away from N* and *towards S*.'],
          tip: 'Keep a compass away from magnets and iron objects when you use it to find north: they pull the needle.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'The arrows show the direction of the magnetic field. Name the numbered parts.', figure: 'g8-phys-bar-magnet', labels: ['North pole', 'South pole', 'Field line', 'Compass'], extra: ['Iron nail', 'Electromagnet'] },
        { type: 'mcq', prompt: 'Outside a magnet, field lines go…', options: ['from the S pole to the N pole', 'from the N pole to the S pole', 'in straight lines away from the middle', 'nowhere: there are no field lines outside'], answer: 1 },
        { type: 'mcq', prompt: 'In the diagram, which way does the red (north) end of the compass needle point?', figure: 'g8-phys-bar-magnet', options: ['Towards the left (north pole) of the magnet', 'Towards the right (south pole) of the magnet', 'Straight up', 'Straight down'], answer: 1, explain: 'The needle’s north end follows the field line, which goes from N to S.' },
        { type: 'tf', prompt: 'The magnetic field of a bar magnet is strongest near its poles.', answer: true },
        { type: 'tf', prompt: 'Two field lines can cross each other.', answer: false },
        { type: 'fill', prompt: 'The region around a magnet where it can attract iron is its magnetic ___.', answers: ['field'] },
      ],
    },
    {
      id: 'earth-electromagnet',
      title: 'Earth’s Magnetism and the Electromagnet',
      rules: [
        {
          title: 'The Earth is a giant magnet',
          points: ['The Earth has a magnetic field, as if a huge bar magnet were inside it.', 'A compass needle lines up with it: its north end points to the *geographic North*. Travellers and sailors use it to find their way.', 'Since unlike poles attract, there is a *magnetic south pole* near the *geographic North Pole*.'],
          tip: 'The Earth’s magnetic poles are *not* exactly at the geographic poles, and they slowly move.',
        },
        {
          title: 'The electromagnet',
          points: ['An *electric current* produces a magnetic field (discovered by *Oersted* in 1820).', 'An *electromagnet* is a *coil* of insulated wire wound around a *soft iron core*, connected to a battery.', 'It is a magnet *only while the current flows*: switch off and the magnetism disappears.', 'It is *stronger* with *more turns* of wire and with a *bigger current*.'],
        },
        {
          title: 'Uses of electromagnets',
          points: ['*Cranes* in scrapyards and ports lift and drop heavy iron.', 'Electric *bells*, electric *door locks*, *loudspeakers*, *electric motors* and MRI scanners in hospitals.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'The north end of a compass needle points towards…', options: ['the geographic South', 'the geographic North', 'the Sun', 'the nearest sea'], answer: 1 },
        { type: 'tf', prompt: 'An electromagnet stays magnetic after the current is switched off.', answer: false, explain: 'Its soft iron core loses its magnetism as soon as the current stops.' },
        { type: 'sort', prompt: 'Does it make an electromagnet stronger or weaker?', groups: ['Stronger', 'Weaker'], items: [['More turns of wire', 0], ['Fewer turns of wire', 1], ['A bigger current', 0], ['Removing the iron core', 1], ['A smaller current', 1]] },
        { type: 'mcq', prompt: 'Why does a scrapyard crane use an electromagnet rather than a permanent magnet?', options: ['It is lighter', 'It can be switched off to drop the load', 'It attracts aluminium', 'It works without electricity'], answer: 1 },
        { type: 'match', prompt: 'Match each part of an electromagnet with its role.', pairs: [['Coil of wire', 'Carries the current'], ['Soft iron core', 'Makes the magnet stronger'], ['Battery', 'Supplies the current'], ['Switch', 'Turns the magnet on and off']] },
        { type: 'mcq', prompt: 'Near the Earth’s geographic North Pole, there is a magnetic…', options: ['north pole', 'south pole', 'no pole at all'], answer: 1, explain: 'The north end of a compass is attracted there, and unlike poles attract.' },
      ],
    },
  ],
};
