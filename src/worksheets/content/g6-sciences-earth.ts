import type { Unit } from '../types';

export const g6SciencesEarth: Unit = {
  id: 'g6-sci-earth',
  grade: 6,
  subject: 'sciences',
  title: 'The Earth and Space',
  summary: 'Day and night, the seasons, the Sun, Moon and planets, rocks and soil, and weather.',
  lessons: [
    {
      id: 'day-night',
      title: 'Day and Night',
      rules: [
        {
          title: 'The Earth spins',
          points: [
            'The Earth *spins* (rotates) around an imaginary line through the North and South Poles: its *axis*.',
            'It makes one full turn in about *24 hours* (one day).',
          ],
        },
        {
          title: 'Why we have day and night',
          points: [
            'The Sun lights only *half* of the Earth at a time.',
            'The half facing the Sun has *day*; the half facing away has *night*.',
            'As the Earth spins, places move from day into night and back again.',
          ],
        },
        {
          title: 'The Sun seems to move',
          points: ['The Sun *rises in the east* and *sets in the west*. The Sun does not really move across the sky: it is the Earth that spins.'],
          examples: ['In Beirut the Sun rises behind the mountains (east) and sets over the sea (west).'],
          tip: 'Day and night are caused by the Earth *spinning*, not by the Earth going around the Sun.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of this diagram.', figure: 'g6-sci-day-night', labels: ['Sun', 'Day side', 'Night side', 'Axis'], extra: ['Moon', 'Orbit'] },
        { type: 'num', prompt: 'How many hours does the Earth take to spin once on its axis (about)?', answer: 24, unit: 'h' },
        { type: 'mcq', prompt: 'What causes day and night?', options: ['The Earth spinning on its axis', 'The Sun going around the Earth', 'The Moon hiding the Sun', 'Clouds covering the sky'], answer: 0 },
        { type: 'mcq', prompt: 'In which direction does the Sun rise?', options: ['North', 'South', 'East', 'West'], answer: 2 },
        { type: 'tf', prompt: 'When it is day in Lebanon, it is night on the other side of the Earth.', answer: true },
        { type: 'fill', prompt: 'The imaginary line the Earth spins around is its ___.', answers: ['axis'] },
      ],
    },
    {
      id: 'seasons',
      title: 'The Year and the Seasons',
      rules: [
        {
          title: 'The Earth goes around the Sun',
          points: [
            'The Earth travels around the Sun on a path called its *orbit*.',
            'One full trip takes about *365 days*: this is *one year*.',
          ],
        },
        {
          title: 'Why we have seasons',
          points: [
            'The Earth’s axis is *tilted*. As the Earth moves around the Sun, our half of the Earth is sometimes tilted *towards* the Sun and sometimes *away* from it.',
            'Tilted towards the Sun → *summer*: the Sun is *high* in the sky, days are *long*, it is hot.',
            'Tilted away from the Sun → *winter*: the Sun is *low*, days are *short*, it is cold.',
            'Spring and autumn are in between.',
          ],
          examples: ['In Lebanon, summer is in June, July and August; winter is in December, January and February.'],
          tip: 'Seasons are *not* caused by the Earth being closer to or farther from the Sun. They are caused by the *tilt*.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'About how many days does the Earth take to go once around the Sun?', answer: 365, unit: 'days' },
        { type: 'mcq', prompt: 'What causes the seasons?', options: ['The tilt of the Earth’s axis', 'The Earth spinning', 'The Moon', 'The distance to the Moon'], answer: 0, explain: 'The tilt changes how high the Sun is and how long the days are during the year.' },
        { type: 'order', prompt: 'Put the seasons in order, starting with spring.', items: ['Spring', 'Summer', 'Autumn', 'Winter'] },
        { type: 'sort', prompt: 'Summer or winter (in Lebanon)?', groups: ['Summer', 'Winter'], items: [['Long days', 0], ['Short days', 1], ['Sun high in the sky', 0], ['Snow on the mountains', 1], ['July', 0], ['January', 1]] },
        { type: 'fill', prompt: 'The path of the Earth around the Sun is called its ___.', answers: ['orbit'] },
        { type: 'tf', prompt: 'We have summer because the Earth is closer to the Sun.', answer: false, explain: 'Summer happens when our half of the Earth is tilted towards the Sun.' },
      ],
    },
    {
      id: 'sun-moon-planets',
      title: 'The Sun, the Moon and the Planets',
      rules: [
        {
          title: 'The Sun and the Moon',
          points: [
            'The *Sun* is a *star*: a huge ball of very hot gas that gives out its own *light* and *heat*.',
            'The *Moon* goes around the Earth in about *one month*. It gives *no light of its own*: it *reflects* light from the Sun.',
            'The Moon seems to change shape (new moon, crescent, half moon, full moon). These shapes are its *phases*.',
          ],
        },
        {
          title: 'The Solar System',
          points: [
            'The Sun and everything that goes around it form the *Solar System*.',
            '*Eight planets* go around the Sun. In order from the Sun: *Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune*.',
            '*Jupiter* is the biggest planet. *Mercury* is the closest to the Sun. *Saturn* has large, bright rings.',
          ],
          tip: 'Planets do not make their own light: they shine because they *reflect* sunlight.',
        },
      ],
      questions: [
        { type: 'order', prompt: 'Put these planets in order, starting with the closest to the Sun.', items: ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter'] },
        { type: 'mcq', prompt: 'The Sun is…', options: ['a planet', 'a star', 'a moon', 'a cloud'], answer: 1 },
        { type: 'tf', prompt: 'The Moon makes its own light.', answer: false, explain: 'The Moon reflects light from the Sun.' },
        { type: 'num', prompt: 'How many planets go around the Sun?', answer: 8 },
        { type: 'match', prompt: 'Match each body with its description.', pairs: [['Jupiter', 'The biggest planet'], ['Mercury', 'The closest planet to the Sun'], ['Moon', 'Goes around the Earth'], ['Saturn', 'Has large, bright rings']] },
        { type: 'mcq', prompt: 'About how long does the Moon take to go around the Earth?', options: ['One day', 'One week', 'One month', 'One year'], answer: 2 },
      ],
    },
    {
      id: 'rocks-soil',
      title: 'Rocks and Soil',
      rules: [
        {
          title: 'Three kinds of rock',
          points: [
            '*Igneous* rocks form when hot melted rock (*magma* or *lava*) cools and becomes solid. Examples: *granite*, *basalt*.',
            '*Sedimentary* rocks form from *layers* of sand, mud and shells pressed together over a very long time. They can contain *fossils*. Examples: *limestone*, *sandstone*.',
            '*Metamorphic* rocks form when rocks are changed by great *heat and pressure* underground. Example: *marble* (from limestone).',
          ],
          examples: ['Most of Lebanon’s mountains are made of *limestone*; fossil fish are found in the rocks near Byblos.'],
        },
        {
          title: 'Soil',
          points: [
            'Soil forms very slowly when rocks are broken into small pieces by rain, wind, ice and plant roots.',
            'Soil contains: *rock particles*, *humus* (rotting remains of plants and animals), *water* and *air*. It also contains living things like earthworms.',
            '*Sandy* soil: big grains, water drains through *quickly*. *Clay* soil: tiny grains, holds a lot of water, sticky when wet.',
          ],
          tip: 'Humus makes soil dark and *fertile* (good for plants).',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Which kind of rock is it?', groups: ['Igneous', 'Sedimentary', 'Metamorphic'], items: [['Granite', 0], ['Limestone', 1], ['Marble', 2], ['Basalt', 0], ['Sandstone', 1]] },
        { type: 'mcq', prompt: 'Which kind of rock may contain fossils?', options: ['Igneous', 'Sedimentary', 'Metamorphic'], answer: 1 },
        { type: 'match', prompt: 'Match each part of soil with its description.', pairs: [['Humus', 'Rotting remains of plants and animals'], ['Rock particles', 'Small pieces of broken rock'], ['Air', 'Fills the spaces between grains when the soil is dry']] },
        { type: 'tf', prompt: 'Water drains more quickly through sandy soil than through clay soil.', answer: true },
        { type: 'fill', prompt: 'Rock that forms when lava cools is ___ rock.', answers: ['igneous'] },
        { type: 'mcq', prompt: 'Marble forms when limestone is changed by…', options: ['wind and rain', 'great heat and pressure', 'plant roots', 'cold water'], answer: 1 },
      ],
    },
    {
      id: 'weather',
      title: 'Weather',
      rules: [
        {
          title: 'What is weather?',
          points: [
            '*Weather* is the state of the air at a place and time: hot or cold, wet or dry, windy or calm, sunny or cloudy.',
            '*Climate* is the usual weather of a place over many years.',
          ],
          examples: ['Lebanon has a *Mediterranean climate*: hot, dry summers and mild, rainy winters, with snow on the high mountains.'],
        },
        {
          title: 'Measuring the weather',
          points: [
            '*Thermometer*: measures temperature (°C).',
            '*Rain gauge*: measures rainfall (mm).',
            '*Wind vane*: shows the wind *direction*.',
            '*Anemometer*: measures the wind *speed*.',
          ],
          tip: 'A wind vane points to the direction the wind comes *from*.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each instrument with what it measures.', pairs: [['Thermometer', 'Temperature'], ['Rain gauge', 'Rainfall'], ['Wind vane', 'Wind direction'], ['Anemometer', 'Wind speed']] },
        { type: 'mcq', prompt: 'Which sentence describes climate, not weather?', options: ['It is raining in Saida today', 'Lebanon has hot, dry summers every year', 'It is windy this morning', 'Tomorrow will be cloudy'], answer: 1 },
        { type: 'tf', prompt: 'In Lebanon, most rain falls in winter.', answer: true },
        { type: 'num', prompt: 'A thermometer shows 31 °C at noon and 19 °C at night. By how many degrees did the temperature drop?', answer: 12, unit: '°C' },
        { type: 'fill', prompt: 'Rainfall is measured with a rain ___.', answers: ['gauge'] },
        { type: 'mcq', prompt: 'Which instrument measures how fast the wind blows?', options: ['A wind vane', 'An anemometer', 'A rain gauge', 'A thermometer'], answer: 1 },
      ],
    },
  ],
};
