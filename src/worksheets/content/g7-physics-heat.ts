import type { Unit } from '../types';

export const g7PhysicsHeat: Unit = {
  id: 'g7-phys-heat',
  grade: 7,
  subject: 'physics',
  title: 'Heat and Temperature',
  summary: 'Heat and temperature, the thermometer and the Celsius scale, thermal expansion, conduction, convection and radiation, conductors and insulators.',
  lessons: [
    {
      id: 'heat-vs-temperature',
      title: 'Heat and Temperature',
      rules: [
        {
          title: 'Two different ideas',
          points: [
            '*Temperature* tells us how *hot or cold* an object is. It is measured with a *thermometer*, in *degrees Celsius (°C)*.',
            '*Heat* is *energy* that passes from a *hotter* object to a *colder* one. Its unit is the *joule (J)*.',
          ],
        },
        {
          title: 'Heat flows from hot to cold',
          points: [
            'Heat always moves from the object at the *higher temperature* to the one at the *lower temperature*.',
            'It stops when both reach the *same temperature* (thermal equilibrium).',
          ],
          examples: ['A hot cup of tea in a cool room gives heat to the air: the tea cools down.', 'A cold can of juice in the sun receives heat: it warms up.'],
          tip: 'Our hand is not a good thermometer: the same water can feel warm to a cold hand and cool to a hot hand.',
        },
        {
          title: 'Effects of heat',
          points: ['When an object receives heat, its temperature usually *rises*, or it *changes state* (ice melts, water boils).'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Heat or temperature?', groups: ['Heat', 'Temperature'], items: [['Measured in joules', 0], ['Measured in °C', 1], ['A form of energy that is transferred', 0], ['Read on a thermometer', 1], ['Tells how hot an object is', 1]] },
        { type: 'mcq', prompt: 'A hot spoon is put in a glass of cold water. Heat goes…', options: ['from the water to the spoon', 'from the spoon to the water', 'nowhere', 'in both directions equally'], answer: 1 },
        { type: 'mcq', prompt: 'When does heat stop passing between two objects in contact?', options: ['When they have the same mass', 'When they have the same temperature', 'After exactly one minute', 'Never'], answer: 1 },
        { type: 'tf', prompt: 'Heat and temperature are the same thing.', answer: false, explain: 'Heat is energy being transferred (J); temperature tells how hot something is (°C).' },
        { type: 'fill', prompt: 'The unit of heat (energy) is the ___.', answers: ['joule', 'J'] },
        { type: 'tf', prompt: 'Our sense of touch is a reliable way to measure temperature.', answer: false },
      ],
    },
    {
      id: 'thermometer',
      title: 'The Thermometer and the Celsius Scale',
      rules: [
        {
          title: 'The liquid thermometer',
          points: [
            'A glass *bulb* contains a liquid (coloured alcohol or mercury).',
            'The liquid rises in a very thin *capillary tube* when it is heated, because it *expands*.',
            'A *scale* graduated in °C lets us read the temperature at the top of the liquid column.',
          ],
        },
        {
          title: 'The Celsius scale',
          points: ['*0 °C*: temperature of *melting ice*.', '*100 °C*: temperature of *boiling water* (at normal atmospheric pressure).', 'Temperatures below zero are *negative*: −5 °C in a freezer or on a snowy night in the Cedars.'],
          examples: ['Healthy human body: about 37 °C.', 'A clinical (medical) thermometer measures from 35 °C to 42 °C.'],
        },
        {
          title: 'Using a thermometer',
          points: ['Put the *bulb* in the substance, *without touching* the walls of the container.', 'Wait until the liquid stops moving, then read with your eye *level* with the top of the column.'],
          examples: ['From −5 °C to 20 °C: the temperature rises by 20 − (−5) = 25 °C.'],
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of this thermometer.', figure: 'g7-phys-thermometer', labels: ['Bulb', 'Capillary tube', 'Scale in °C'], extra: ['Meniscus', 'Spring'] },
        { type: 'match', prompt: 'Match each temperature with what it describes.', pairs: [['0 °C', 'Melting ice'], ['100 °C', 'Boiling water'], ['37 °C', 'Healthy human body'], ['−18 °C', 'Inside a freezer']] },
        { type: 'num', prompt: 'In the morning the temperature is −5 °C; at noon it is 20 °C. By how many degrees did it rise?', answer: 25, unit: '°C', explain: '20 − (−5) = 25 °C.' },
        { type: 'num', prompt: 'Water at 85 °C cools down by 30 °C. What is its new temperature?', answer: 55, unit: '°C' },
        { type: 'mcq', prompt: 'Why does the liquid rise in the tube when the thermometer is heated?', options: ['The liquid expands', 'The glass melts', 'The liquid becomes heavier', 'Air pushes it up'], answer: 0 },
        { type: 'order', prompt: 'Put the steps for measuring the temperature of water in order.', items: ['Put the bulb in the water without touching the container', 'Wait until the liquid column stops moving', 'Place your eye level with the top of the column', 'Read the temperature on the scale'] },
      ],
    },
    {
      id: 'thermal-expansion',
      title: 'Thermal Expansion',
      rules: [
        {
          title: 'Expansion and contraction',
          points: [
            'When heated, solids, liquids and gases *expand* (their volume increases).',
            'When cooled, they *contract* (their volume decreases).',
            'The *mass does not change*, only the volume.',
            'For the same heating, *gases* expand the most and *solids* the least.',
          ],
        },
        {
          title: 'In daily life',
          points: [
            '*Rail gaps*: small spaces are left between rails so they can expand in summer without bending.',
            '*Expansion joints* on bridges do the same job.',
            'Electric power lines *sag* more in summer and are tighter in winter.',
            'A tight metal jar lid can be loosened under *hot water*: the metal lid expands more than the glass.',
            'A liquid *thermometer* works because the liquid expands.',
            'Hot air expands, becomes *less dense* and rises: this is how a *hot-air balloon* flies.',
          ],
          tip: 'Expansion does not mean the object gets heavier: the same matter just takes more space.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Why are small gaps left between railway rails?', options: ['To save metal', 'So the rails can expand in hot weather without bending', 'To let rain drain away', 'To make the train noisier'], answer: 1 },
        { type: 'mcq', prompt: 'A metal jar lid is stuck. What should you do?', options: ['Put the lid in ice', 'Run hot water over the lid', 'Put the jar in the freezer', 'Paint the lid'], answer: 1 },
        { type: 'tf', prompt: 'When an iron bar is heated, its mass increases.', answer: false, explain: 'Only the volume increases; the quantity of matter stays the same.' },
        { type: 'order', prompt: 'For the same heating, order from the state that expands least to the one that expands most.', items: ['Solids', 'Liquids', 'Gases'] },
        { type: 'sort', prompt: 'Expansion or contraction?', groups: ['Expansion', 'Contraction'], items: [['Power lines sagging in summer', 0], ['A balloon shrinking in a cold car', 1], ['Thermometer liquid rising', 0], ['Rails getting shorter in winter', 1], ['A hot-air balloon filling up', 0]] },
        { type: 'fill', prompt: 'When a substance is cooled, it ___.', answers: ['contracts', 'shrinks'] },
      ],
    },
    {
      id: 'heat-transfer',
      title: 'Conduction, Convection and Radiation',
      rules: [
        {
          title: 'Conduction',
          points: [
            'Heat passes *through a material* from the hot part to the cold part, from particle to particle.',
            'It happens mainly in *solids*, and needs *contact*.',
          ],
          examples: ['The handle of a metal spoon in hot tea gets hot.'],
        },
        {
          title: 'Convection',
          points: [
            'Heat is carried by the *movement* of a heated *liquid or gas*.',
            'Warm fluid is less dense and *rises*; cooler fluid *sinks* and takes its place: a *convection current*.',
          ],
          examples: ['Water heating in a saucepan.', 'A heater warms the whole room; sea breezes on the coast of Lebanon.'],
        },
        {
          title: 'Radiation',
          points: ['Heat travels as *rays* (infrared radiation), *without needing any matter*: it can cross *empty space*.'],
          examples: ['The heat of the Sun reaches the Earth through space.', 'You feel the heat of a campfire on your face.'],
          tip: 'Dark, dull surfaces absorb radiation best; light, shiny surfaces reflect it. That is why white clothes are cooler in summer.',
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each situation with the way heat is transferred.', pairs: [['The handle of a metal pan gets hot', 'Conduction'], ['Warm air from a heater rises and spreads in the room', 'Convection'], ['The Sun warms the Earth', 'Radiation']] },
        { type: 'mcq', prompt: 'Which transfer of heat can happen through empty space?', options: ['Conduction', 'Convection', 'Radiation', 'None of them'], answer: 2 },
        { type: 'mcq', prompt: 'Convection happens in…', options: ['solids only', 'liquids and gases', 'empty space', 'metals only'], answer: 1 },
        { type: 'sort', prompt: 'Conduction, convection or radiation?', groups: ['Conduction', 'Convection', 'Radiation'], items: [['A spoon in hot soup gets hot', 0], ['Water circulating in a heated saucepan', 1], ['Feeling the heat of a campfire', 2], ['Ironing a shirt', 0], ['Sea breeze', 1], ['Sunbathing on the beach', 2]] },
        { type: 'tf', prompt: 'In summer, a white T-shirt stays cooler in the sun than a black one.', answer: true, explain: 'Light colours reflect radiation; dark colours absorb it.' },
        { type: 'fill', prompt: 'The transfer of heat by the movement of a liquid or a gas is called ___.', answers: ['convection'] },
      ],
    },
    {
      id: 'conductors-insulators',
      title: 'Thermal Conductors and Insulators',
      rules: [
        {
          title: 'Definitions',
          points: [
            'A *thermal conductor* lets heat pass through it easily: *metals* (copper, aluminium, iron, silver).',
            'A *thermal insulator* lets heat pass only very slowly: *wood, plastic, wool, cork, polystyrene, air*. Glass is also a poor conductor.',
          ],
          tip: 'A metal object feels colder than a wooden one in the same room: they are at the same temperature, but the metal conducts heat away from your hand faster.',
        },
        {
          title: 'Uses in daily life',
          points: [
            'Saucepans are made of *metal* (to heat the food) with *plastic or wooden handles* (to protect the hand).',
            'Winter clothes of *wool* trap *air*, a good insulator, and keep us warm.',
            '*Double glazing* (air between two glass panes) and insulating walls keep houses warm in winter and cool in summer.',
            'A *vacuum flask* (thermos) keeps drinks hot or cold by reducing conduction, convection and radiation.',
          ],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Thermal conductor or insulator?', groups: ['Conductor', 'Insulator'], items: [['Copper', 0], ['Wool', 1], ['Aluminium', 0], ['Polystyrene', 1], ['Iron', 0], ['Wood', 1], ['Air', 1]] },
        { type: 'mcq', prompt: 'Why do saucepans have plastic or wooden handles?', options: ['They are good conductors', 'They are insulators and protect the hand', 'They make the food cook faster', 'They are cheaper than metal'], answer: 1 },
        { type: 'mcq', prompt: 'A metal door handle and a wooden door are in the same room. The handle feels colder because…', options: ['it is at a lower temperature', 'metal conducts heat away from the hand faster', 'wood produces heat', 'metal is heavier'], answer: 1, explain: 'Both are at room temperature; the metal takes heat from your hand more quickly.' },
        { type: 'tf', prompt: 'Air trapped in wool or double glazing is a good thermal insulator.', answer: true },
        { type: 'match', prompt: 'Match each object with why it is made that way.', pairs: [['Metal saucepan base', 'Conducts heat to the food'], ['Wool jumper', 'Traps air to keep us warm'], ['Polystyrene ice box', 'Keeps drinks cold'], ['Double-glazed window', 'Reduces heat loss through the window']] },
        { type: 'fill', prompt: 'Metals are good thermal ___.', answers: ['conductors', 'conductor'] },
      ],
    },
  ],
};
