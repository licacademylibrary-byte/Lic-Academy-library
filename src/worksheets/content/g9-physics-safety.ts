import type { Unit } from '../types';

export const g9PhysicsSafety: Unit = {
  id: 'g9-phys-safety',
  grade: 9,
  subject: 'physics',
  title: 'Electrical Safety at Home',
  summary: 'The 220 V mains supply and electric shock, live, neutral and earth wires, fuses and circuit breakers, short circuits and overloads, and safe habits.',
  lessons: [
    {
      id: 'mains-supply',
      title: 'The Mains Supply and Electric Shock',
      rules: [
        {
          title: 'The mains in Lebanon',
          points: [
            'Homes in Lebanon receive *alternating current* at about *220 V* and *50 Hz*, from the public network or from a neighbourhood *generator subscription*.',
            'A battery gives only 1.5 V to 12 V: the mains is *far more dangerous*.',
          ],
        },
        {
          title: 'Electric shock',
          points: [
            'A shock happens when a current passes *through the body*, for example between a *live* part and the *ground*.',
            'A current of only about *30 mA* through the body can be *dangerous*: it can stop the heart and cause burns.',
            '*Wet skin* and *bare feet* lower the body’s resistance, so the current is *larger*: water and electricity are a deadly mix.',
          ],
          examples: ['Touching a live wire with wet hands while standing barefoot on a bathroom floor is extremely dangerous.'],
          tip: 'It is the *current* through the body that harms; the high mains voltage is what drives a large current.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'What is the mains voltage used in Lebanese homes?', answer: 220, unit: 'V' },
        { type: 'mcq', prompt: 'Why is it more dangerous to touch a faulty appliance with wet hands?', options: ['Water makes the voltage higher', 'Wet skin has a lower resistance, so a bigger current flows', 'Water is an insulator', 'Wet hands are colder'], answer: 1 },
        { type: 'tf', prompt: 'A current of a few tens of milliamperes through the body can be dangerous.', answer: true },
        { type: 'num', prompt: 'How many milliamperes are 0.03 A?', answer: 30, unit: 'mA' },
        { type: 'sort', prompt: 'Safe or dangerous?', groups: ['Safe', 'Dangerous'], items: [['Changing a 9 V battery in a toy', 0], ['Using a hair dryer in the bath', 1], ['Touching a bare mains wire', 1], ['Using a 1.5 V torch in the rain', 0], ['Standing barefoot on a wet floor while plugging in a heater', 1]] },
        { type: 'fill', prompt: 'A dangerous current passing through the human body is called an electric ___.', answers: ['shock'] },
      ],
    },
    {
      id: 'live-neutral-earth',
      title: 'Live, Neutral and Earth Wires',
      rules: [
        {
          title: 'The three wires',
          points: [
            '*Live (phase)* wire — *brown*: at about 220 V; it carries the current *to* the appliance. It is the dangerous one.',
            '*Neutral* wire — *blue*: at about 0 V; it completes the circuit back.',
            '*Earth* wire — *green and yellow*: a *safety* wire connected to the *metal case* of the appliance and to the ground. Normally no current flows in it.',
          ],
          figure: 'g9-phys-plug',
        },
        {
          title: 'Why the earth wire protects you',
          points: [
            'If the live wire touches a *metal case*, the current flows through the *earth wire* to the ground instead of through a person.',
            'This large current then *blows the fuse* or *trips the breaker*, cutting the supply.',
            'The *switch* and the *fuse* must always be on the *live* wire, so that the appliance is *disconnected from 220 V* when they open.',
          ],
          tip: 'Appliances with a plastic case and the double-square symbol (*double insulation*) do not need an earth wire.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered parts of this three-pin plug.', figure: 'g9-phys-plug', labels: ['Earth wire', 'Neutral wire', 'Live wire', 'Fuse'], extra: ['Circuit breaker', 'Battery'] },
        { type: 'match', prompt: 'Match each wire with its usual colour.', pairs: [['Live', 'Brown'], ['Neutral', 'Blue'], ['Earth', 'Green and yellow']] },
        { type: 'mcq', prompt: 'The earth wire is connected to…', options: ['the plastic handle', 'the metal case of the appliance', 'the switch', 'the neutral pin only'], answer: 1 },
        { type: 'mcq', prompt: 'Why must the switch be placed on the live wire?', options: ['So the appliance is cut off from 220 V when the switch is off', 'To make the appliance more powerful', 'Because the neutral wire is too thin', 'To save energy'], answer: 0, explain: 'With the switch on the neutral wire, the appliance would still be connected to the live wire, and touching it could give a shock even when “off”.' },
        { type: 'tf', prompt: 'In normal use, a current flows through the earth wire all the time.', answer: false, explain: 'The earth wire carries a current only when there is a fault, for example when the live wire touches the metal case.' },
        { type: 'num', prompt: 'What is the voltage of the neutral wire, approximately?', answer: 0, unit: 'V' },
      ],
    },
    {
      id: 'fuses-breakers',
      title: 'Fuses and Circuit Breakers',
      rules: [
        {
          title: 'The fuse',
          points: [
            'A *fuse* is a thin wire that *melts* when the current is larger than its *rating*, which opens the circuit.',
            'Choose the fuse with the rating *just above* the normal current: *I = P ÷ U*. Common ratings: *3 A, 5 A, 13 A*.',
            'A blown fuse must be *replaced* (after the fault is repaired), never by a thicker wire or a bigger fuse.',
          ],
          examples: ['A 2200 W kettle on 220 V: I = 2200 ÷ 220 = 10 A → use a *13 A* fuse.', 'A 440 W TV: I = 440 ÷ 220 = 2 A → use a *3 A* fuse.'],
        },
        {
          title: 'Circuit breakers',
          points: [
            'A *circuit breaker* is an automatic switch in the *distribution board*: it *trips* (opens) when the current is too large. It can be *reset* once the fault is fixed.',
            'A *residual current device (RCD)*, or differential breaker, trips very fast when a small current *leaks* to earth, for example through a person. It *protects people* from shock.',
          ],
          tip: 'Fuses and breakers protect the *wiring* from overheating and fire; the RCD and the earth wire protect *people*.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A 1100 W iron works on 220 V. What current does it draw?', answer: 5, unit: 'A' },
        { type: 'mcq', prompt: 'A 660 W blender works on 220 V. Which fuse should be fitted?', options: ['1 A', '3 A', '5 A', '13 A'], answer: 2, explain: 'I = 660 ÷ 220 = 3 A. A 3 A fuse would blow in normal use; 5 A is the next rating above.' },
        { type: 'mcq', prompt: 'A 2420 W heater works on 220 V. Which fuse should be fitted?', options: ['3 A', '5 A', '10 A', '13 A'], answer: 3, explain: 'I = 2420 ÷ 220 = 11 A, so the 13 A fuse is needed.' },
        { type: 'tf', prompt: 'A blown fuse can safely be replaced by a piece of thick copper wire.', answer: false, explain: 'Thick wire would not melt, so the circuit would no longer be protected and could overheat and catch fire.' },
        { type: 'match', prompt: 'Match each safety device with what it does.', pairs: [['Fuse', 'A thin wire melts when the current is too large'], ['Circuit breaker', 'Trips and can be reset'], ['RCD (differential breaker)', 'Cuts off quickly if current leaks through a person'], ['Earth wire', 'Carries a fault current from the metal case to the ground']] },
        { type: 'fill', prompt: 'A circuit breaker that has opened can be ___ once the fault is repaired.', answers: ['reset', 'switched back on', 'turned back on'] },
      ],
    },
    {
      id: 'short-circuit-overload',
      title: 'Short Circuits and Overloads',
      rules: [
        {
          title: 'Short circuit',
          points: [
            'A *short circuit* happens when the live and neutral wires *touch directly* (damaged insulation, water in a socket).',
            'The resistance becomes *very small*, so the current becomes *very large*. The wires get *very hot* and can start a *fire*.',
          ],
        },
        {
          title: 'Overload',
          points: [
            'An *overload* happens when too many appliances are plugged into *one socket or multi-plug*: their currents *add up*.',
            'Total current = *sum* of the currents, or *total power ÷ 220 V*. If it goes above the rating of the socket or cable, the wires *overheat*.',
          ],
          examples: ['On a 16 A socket: heater 2200 W (10 A) + kettle 1320 W (6 A) + iron 1100 W (5 A) = 4620 W → I = *21 A > 16 A*: overload!'],
          tip: 'Never plug a multi-plug into another multi-plug, and keep high-power appliances (heaters, kettles, irons) on separate sockets.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'In a short circuit, the current becomes…', options: ['zero', 'very small', 'very large', 'the same as usual'], answer: 2 },
        { type: 'num', prompt: 'A heater (8 A), a kettle (6 A) and a toaster (4 A) are on one multi-plug. What is the total current?', answer: 18, unit: 'A' },
        { type: 'mcq', prompt: 'That multi-plug (18 A in total) is rated 16 A. What is the problem?', options: ['A short circuit', 'An overload', 'There is no problem', 'The voltage is too low'], answer: 1 },
        { type: 'num', prompt: 'Appliances of 1500 W, 1000 W and 800 W are switched on together on 220 V. What total current do they draw?', answer: 15, unit: 'A', explain: 'Total power = 3300 W; I = 3300 ÷ 220 = 15 A.' },
        { type: 'sort', prompt: 'Is it a short circuit or an overload?', groups: ['Short circuit', 'Overload'], items: [['Bare live and neutral wires touching', 0], ['Five appliances on one multi-plug', 1], ['Water getting into a socket', 0], ['A heater, a kettle and an iron all on the same socket', 1]] },
        { type: 'tf', prompt: 'Both a short circuit and an overload can heat the wires and start a fire.', answer: true },
      ],
    },
    {
      id: 'safe-habits',
      title: 'Safe Habits with Electricity',
      rules: [
        {
          title: 'At home',
          points: [
            'Never touch switches or appliances with *wet hands*, and keep electrical devices *away from water*.',
            'Pull out a plug by the *plug*, not by the cable. Replace *damaged cables* and cracked plugs.',
            'Never push *metal objects* into a socket or a toaster; use *socket covers* where there are small children.',
            'Switch off at the *main switch* before changing a lamp or repairing anything.',
          ],
        },
        {
          title: 'Outside and in an emergency',
          points: [
            'Keep away from *fallen cables* and never climb poles; do not fly kites near *power lines*.',
            'If someone gets a shock: *do not touch them*. First *cut the power* (main switch), or push them away with a *dry wooden* or plastic object, then call for help (*140* for the Lebanese Red Cross).',
          ],
          tip: 'Generator cables hanging between buildings are often old and overloaded: never touch or move them.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Safe or unsafe habit?', groups: ['Safe', 'Unsafe'], items: [['Pulling a plug out by its cable', 1], ['Switching off the main switch before changing a lamp', 0], ['Using a radio next to the bathtub', 1], ['Replacing a cracked plug', 0], ['Getting toast out of a toaster with a metal fork', 1], ['Fitting socket covers when a baby is at home', 0]] },
        { type: 'order', prompt: 'Rami sees his little brother stuck to a faulty heater. Put his actions in the right order.', items: ['Do not touch his brother', 'Switch off the power at the main switch', 'Check that his brother is no longer touching the heater', 'Call for help (140)'] },
        { type: 'mcq', prompt: 'A cable has fallen on the street after a storm. What should you do?', options: ['Move it with your foot', 'Keep away and tell an adult or the electricity company', 'Pick it up and hang it back', 'Touch it to see if it is live'], answer: 1 },
        { type: 'tf', prompt: 'You can push a person away from a live wire with a dry wooden broom.', answer: true, explain: 'Dry wood is an insulator, so the current does not pass through you. Cutting the power first is even better.' },
        { type: 'mcq', prompt: 'Why should you never touch a person who is receiving an electric shock?', options: ['The current could pass through you too', 'You might wake them up', 'It is not polite', 'Their clothes are hot'], answer: 0 },
        { type: 'fill', prompt: 'Before changing a lamp, switch off the ___ switch.', answers: ['main'] },
      ],
    },
  ],
};
