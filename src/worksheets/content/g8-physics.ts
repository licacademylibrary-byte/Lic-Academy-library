import type { Unit } from '../types';

export const g8Physics: Unit = {
  id: 'g8-phys-light',
  grade: 8,
  subject: 'physics',
  title: 'Light',
  summary: 'Light sources and propagation, shadows and eclipses, reflection on a plane mirror, refraction, and converging lenses.',
  lessons: [
    {
      id: 'sources-propagation',
      title: 'Light Sources and Propagation',
      rules: [
        {
          title: 'Sources and receivers',
          points: ['A *primary source* produces its own light (the Sun, a lamp, a flame).', 'A *secondary source* (lit object) only sends back the light it receives (the Moon, a book).', 'We see an object when light from it *enters our eye*.'],
        },
        {
          title: 'Straight-line propagation',
          points: ['In a *transparent and homogeneous* medium, light travels in *straight lines*.', 'A *light ray* is drawn as a straight line with an *arrow* showing the direction.', 'Speed of light in air or vacuum: about *300 000 km/s*.'],
        },
        {
          title: 'Materials',
          points: ['*Transparent*: lets light through clearly (clear glass, air, water).', '*Translucent*: lets light through but we cannot see clearly (frosted glass, tracing paper).', '*Opaque*: does not let light through (wood, metal, a wall).'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Primary source or lit object?', groups: ['Primary source', 'Lit object'], items: [['The Sun', 0], ['The Moon', 1], ['A candle flame', 0], ['A mirror', 1], ['A lit LED', 0], ['A white wall', 1]] },
        { type: 'sort', prompt: 'Transparent, translucent or opaque?', groups: ['Transparent', 'Translucent', 'Opaque'], items: [['Clear window glass', 0], ['Frosted glass', 1], ['Wooden door', 2], ['Pure water', 0], ['Tracing paper', 1], ['Aluminium foil', 2]] },
        { type: 'mcq', prompt: 'In air, light travels…', options: ['in curved lines', 'in straight lines', 'only downwards', 'in circles'], answer: 1 },
        { type: 'tf', prompt: 'We see a book because the book produces its own light.', answer: false, explain: 'The book is a lit object: it sends back light it receives.' },
        { type: 'num', prompt: 'The speed of light is about how many km per second?', answer: 300000, unit: 'km/s' },
      ],
    },
    {
      id: 'shadows-eclipses',
      title: 'Shadows and Eclipses',
      rules: [
        {
          title: 'Shadows',
          points: ['An *opaque* object in front of a source blocks the light: behind it is a dark zone, the *cast shadow*.', 'The *own shadow* is the unlit side of the object itself.', 'The closer the object is to the source, the *bigger* the shadow on the screen.'],
        },
        {
          title: 'Eclipses',
          points: ['*Solar eclipse*: the *Moon* passes between the Sun and the Earth; the Moon’s shadow falls on the Earth. Order: *Sun – Moon – Earth*.', '*Lunar eclipse*: the *Earth* passes between the Sun and the Moon; the Moon is in the Earth’s shadow. Order: *Sun – Earth – Moon*.'],
          tip: 'Never look straight at the Sun, even during an eclipse.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A shadow forms because light…', options: ['bends around objects', 'travels in straight lines and is blocked', 'is absorbed by air', 'is faster than sound'], answer: 1 },
        { type: 'mcq', prompt: 'During a solar eclipse, which body is in the middle?', options: ['The Sun', 'The Earth', 'The Moon'], answer: 2 },
        { type: 'order', prompt: 'Lunar eclipse: put the bodies in order.', items: ['Sun', 'Earth', 'Moon'] },
        { type: 'tf', prompt: 'Moving an object closer to the lamp makes its shadow on the wall bigger.', answer: true },
        { type: 'mcq', prompt: 'Which object can make a sharp shadow?', options: ['Clear glass', 'A wooden board', 'Air', 'Clean water'], answer: 1 },
        { type: 'match', prompt: 'Match the words with their meaning.', pairs: [['Cast shadow', 'Dark zone behind the object'], ['Own shadow', 'Unlit side of the object'], ['Opaque object', 'Blocks light completely']] },
      ],
    },
    {
      id: 'reflection',
      title: 'Reflection on a Plane Mirror',
      rules: [
        {
          title: 'Vocabulary',
          points: ['The *incident ray* arrives at the mirror; the *reflected ray* leaves it.', 'The *normal* is the line perpendicular to the mirror at the point of incidence.', 'Angles are measured *from the normal*: angle of incidence *i*, angle of reflection *r*.'],
        },
        {
          title: 'Laws of reflection',
          points: ['The incident ray, the reflected ray and the normal are in the *same plane*.', '*Angle of reflection = angle of incidence* (r = i).'],
          examples: ['A ray hits a mirror at 30° from the normal → it is reflected at *30°* from the normal.'],
        },
        {
          title: 'Image in a plane mirror',
          points: ['The image is *the same size* as the object, *upright*, *laterally inverted* (left–right swapped).', 'It is *as far behind* the mirror as the object is in front.'],
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of the diagram.', figure: 'reflection', labels: ['Incident ray', 'Reflected ray', 'Normal', 'Plane mirror'], extra: ['Refracted ray', 'Lens'] },
        { type: 'num', prompt: 'The angle of incidence is 40°. What is the angle of reflection?', answer: 40, unit: '°' },
        { type: 'num', prompt: 'A ray makes an angle of 25° with the mirror surface. What is the angle of incidence (from the normal)?', answer: 65, unit: '°' },
        { type: 'num', prompt: 'You stand 2 m in front of a plane mirror. How far are you from your image?', answer: 4, unit: 'm' },
        { type: 'tf', prompt: 'The image in a plane mirror is upside down.', answer: false, explain: 'It is upright but left and right are swapped.' },
        { type: 'mcq', prompt: 'The word AMBULANCE is written backwards on ambulances so that drivers can read it…', options: ['in a rear-view mirror', 'at night', 'through glass', 'from far away'], answer: 0 },
      ],
    },
    {
      id: 'refraction',
      title: 'Refraction of Light',
      rules: [
        {
          title: 'What is refraction?',
          points: ['When light passes from one transparent medium to another (air → water, air → glass), it *changes direction* at the surface. This is *refraction*.', 'A ray that arrives *along the normal* (perpendicular) is *not deviated*.'],
        },
        {
          title: 'Direction of bending',
          points: ['From air into water or glass (light slows down): the ray bends *towards the normal*.', 'From water or glass into air: the ray bends *away from the normal*.'],
          examples: ['A pencil in a glass of water looks *broken*.', 'A swimming pool looks *less deep* than it really is.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A straw in a glass of water looks broken because of…', options: ['reflection', 'refraction', 'an eclipse', 'a shadow'], answer: 1 },
        { type: 'mcq', prompt: 'Light goes from air into glass. The ray bends…', options: ['towards the normal', 'away from the normal', 'it does not bend', 'backwards'], answer: 0 },
        { type: 'tf', prompt: 'A ray that hits the water surface perpendicularly is not deviated.', answer: true },
        { type: 'mcq', prompt: 'Because of refraction, the bottom of a pool seems…', options: ['deeper than it is', 'less deep than it is', 'exactly as deep', 'invisible'], answer: 1 },
        { type: 'sort', prompt: 'Reflection or refraction?', groups: ['Reflection', 'Refraction'], items: [['Seeing yourself in a mirror', 0], ['A pencil looks broken in water', 1], ['Trees seen upside down in a calm lake', 0], ['A lens forms an image', 1]] },
      ],
    },
    {
      id: 'lenses',
      title: 'Converging Lenses',
      rules: [
        {
          title: 'Two kinds of lens',
          points: ['A *converging* lens is *thicker in the middle* than at the edges. It brings parallel rays together.', 'A *diverging* lens is *thinner in the middle*. It spreads rays apart.'],
        },
        {
          title: 'Focus and focal length',
          points: ['Rays parallel to the axis meet, after a converging lens, at the *image focal point F′*.', 'The distance from the optical centre O to F′ is the *focal length f*.', 'A ray through the *optical centre* is not deviated.'],
          tip: 'A converging lens can concentrate sunlight to a hot spot: never leave one in the sun near paper.',
        },
        {
          title: 'Uses',
          points: ['Magnifying glass, camera, projector, glasses for long-sightedness, and the *lens of the eye*.'],
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A converging lens is…', options: ['thinner in the middle', 'thicker in the middle', 'flat', 'opaque'], answer: 1 },
        { type: 'mcq', prompt: 'Parallel rays passing through a converging lens meet at the…', options: ['optical centre', 'focal point', 'mirror', 'normal'], answer: 1 },
        { type: 'tf', prompt: 'A ray through the optical centre of a lens continues in a straight line.', answer: true },
        { type: 'sort', prompt: 'Which kind of lens?', groups: ['Converging', 'Diverging'], items: [['Magnifying glass', 0], ['Thicker in the middle', 0], ['Thinner in the middle', 1], ['Spreads rays apart', 1], ['Lens of the eye', 0]] },
        { type: 'num', prompt: 'The focal point is 8 cm from the optical centre. What is the focal length?', answer: 8, unit: 'cm' },
      ],
    },
  ],
};
