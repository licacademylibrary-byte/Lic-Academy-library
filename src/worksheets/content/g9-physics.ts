import type { Unit } from '../types';

export const g9Physics: Unit = {
  id: 'g9-phys-electrical-quantities',
  grade: 9,
  subject: 'physics',
  title: 'Electrical Quantities',
  summary: 'Current and the ammeter, voltage and the voltmeter, resistance and Ohm’s law, electric power, and electrical energy.',
  lessons: [
    {
      id: 'current',
      title: 'Electric Current and the Ammeter',
      rules: [
        {
          title: 'Current intensity',
          points: ['The *current intensity I* measures how much electricity flows. Unit: the *ampere (A)*; 1 A = 1000 mA.', 'It is measured with an *ammeter*, connected *in series* (in the loop).', 'Connect the current into the *A (or mA)* terminal and out through the *COM* terminal.'],
        },
        {
          title: 'Laws of current',
          points: ['*Series* circuit: the current is the *same* everywhere.', '*Parallel* circuit: the main current equals the *sum* of the branch currents: *I = I₁ + I₂*.'],
          examples: ['I₁ = 0.3 A and I₂ = 0.5 A → I = *0.8 A*'],
          tip: 'Start with the largest range, then go down for a more precise reading.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'An ammeter is connected…', options: ['in series', 'in parallel', 'anywhere outside the circuit', 'across the battery only'], answer: 0 },
        { type: 'num', prompt: 'Convert 250 mA into amperes.', answer: 0.25, unit: 'A' },
        { type: 'num', prompt: 'In a series circuit, the current through the first lamp is 0.4 A. What is the current through the second lamp?', answer: 0.4, unit: 'A' },
        { type: 'num', prompt: 'Two branches in parallel carry 0.2 A and 0.6 A. What is the main current?', answer: 0.8, unit: 'A' },
        { type: 'num', prompt: 'The main current is 1.5 A and one branch carries 0.9 A. What does the other branch carry?', answer: 0.6, unit: 'A' },
        { type: 'fill', prompt: 'The unit of current intensity is the ___.', answers: ['ampere', 'amp', 'amperes'] },
      ],
    },
    {
      id: 'voltage',
      title: 'Voltage and the Voltmeter',
      rules: [
        {
          title: 'Voltage',
          points: ['The *voltage U* (potential difference) between two points is measured in *volts (V)*.', 'It is measured with a *voltmeter*, connected *in parallel* (across the component).', 'Connect V to the side where the current enters, COM to the other side.'],
        },
        {
          title: 'Laws of voltage',
          points: ['*Series*: the voltage of the generator is *shared*: *U = U₁ + U₂*.', '*Parallel*: every branch has the *same* voltage.'],
          examples: ['A 12 V battery with two lamps in series: U₁ = 7 V → U₂ = *5 V*'],
          tip: 'In Lebanon the mains voltage is about 220 V: always dangerous.',
        },
      ],
      questions: [
        { type: 'label', prompt: 'Name the numbered components of this circuit.', figure: 'circuit-meters', labels: ['Battery', 'Ammeter', 'Resistor', 'Voltmeter'], extra: ['Lamp', 'Switch'] },
        { type: 'mcq', prompt: 'A voltmeter is connected…', options: ['in series', 'in parallel across the component', 'only after the switch', 'outside the circuit'], answer: 1 },
        { type: 'num', prompt: 'A 9 V battery feeds two lamps in series. The first lamp has 4 V. What is the voltage across the second?', answer: 5, unit: 'V' },
        { type: 'num', prompt: 'Two lamps are in parallel across a 6 V battery. What is the voltage across each lamp?', answer: 6, unit: 'V' },
        { type: 'tf', prompt: 'In a series circuit, the voltage is the same across every component.', answer: false, explain: 'That is true of the current. In series the voltage is shared.' },
        { type: 'sort', prompt: 'Which law goes with which kind of circuit?', groups: ['Series', 'Parallel'], items: [['Same current everywhere', 0], ['Same voltage in each branch', 1], ['U = U₁ + U₂', 0], ['I = I₁ + I₂', 1]] },
      ],
    },
    {
      id: 'ohms-law',
      title: 'Resistance and Ohm’s Law',
      rules: [
        {
          title: 'Resistance',
          points: ['A *resistor* opposes the current. Its *resistance R* is measured in *ohms (Ω)* with an ohmmeter.', 'The greater the resistance, the *smaller* the current (for the same voltage).'],
        },
        {
          title: 'Ohm’s law',
          points: ['For a resistor: *U = R × I* (U in V, R in Ω, I in A).', 'So *I = U / R* and *R = U / I*.', 'The graph of U against I is a *straight line through the origin*.'],
          examples: ['R = 100 Ω, I = 0.05 A → U = 100 × 0.05 = *5 V*', 'U = 12 V, R = 4 Ω → I = *3 A*'],
          tip: 'Convert mA to A before using the formula.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'R = 20 Ω and I = 0.5 A. Find U.', answer: 10, unit: 'V' },
        { type: 'num', prompt: 'U = 12 V and R = 60 Ω. Find I.', answer: 0.2, unit: 'A' },
        { type: 'num', prompt: 'U = 9 V and I = 0.3 A. Find R.', answer: 30, unit: 'Ω' },
        { type: 'num', prompt: 'R = 1000 Ω and I = 5 mA. Find U.', answer: 5, unit: 'V' },
        { type: 'mcq', prompt: 'If the resistance in a circuit increases (same voltage), the current…', options: ['increases', 'decreases', 'stays the same', 'becomes negative'], answer: 1 },
        { type: 'match', prompt: 'Match each quantity with its unit.', pairs: [['Voltage', 'Volt (V)'], ['Current', 'Ampere (A)'], ['Resistance', 'Ohm (Ω)']] },
      ],
    },
    {
      id: 'power',
      title: 'Electric Power',
      rules: [
        {
          title: 'Power',
          points: ['The *power P* of an appliance tells how fast it uses energy. Unit: the *watt (W)*; 1 kW = 1000 W.', 'It is written on the appliance with its *nominal voltage*: “220 V – 1500 W”.'],
        },
        {
          title: 'Formula',
          points: ['*P = U × I* (P in W, U in V, I in A).', 'So *I = P / U*: a powerful appliance draws a large current.'],
          examples: ['A 2200 W heater on 220 V: I = 2200 / 220 = *10 A*'],
          tip: 'A *fuse* or *circuit breaker* cuts the circuit when the current is too large (too many appliances on one socket).',
        },
      ],
      questions: [
        { type: 'num', prompt: 'A lamp works on 12 V with a current of 2 A. What is its power?', answer: 24, unit: 'W' },
        { type: 'num', prompt: 'A kettle is marked 220 V – 1100 W. What current does it draw?', answer: 5, unit: 'A' },
        { type: 'num', prompt: 'Convert 2.5 kW into watts.', answer: 2500, unit: 'W' },
        { type: 'mcq', prompt: 'On a lamp, “220 V – 60 W” means…', options: ['it uses 60 V', 'its power is 60 W when used on 220 V', 'its current is 60 A', 'it lasts 220 hours'], answer: 1 },
        { type: 'mcq', prompt: 'What protects a circuit when the current becomes too large?', options: ['A voltmeter', 'A fuse or circuit breaker', 'A longer wire', 'A bigger lamp'], answer: 1 },
        { type: 'tf', prompt: 'P = U × I.', answer: true },
      ],
    },
    {
      id: 'energy',
      title: 'Electrical Energy and the Electricity Bill',
      rules: [
        {
          title: 'Energy',
          points: ['*E = P × t*.', 'In joules (J): P in W and t in *seconds*.', 'In kilowatt-hours (kWh), used on the bill: P in *kW* and t in *hours*. 1 kWh = 3 600 000 J.'],
          examples: ['A 2 kW heater for 3 h: E = 2 × 3 = *6 kWh*', 'A 100 W lamp for 60 s: E = 100 × 60 = *6000 J*'],
        },
        {
          title: 'Cost and saving',
          points: ['*Cost = energy (kWh) × price of 1 kWh*.', 'Save energy: switch off unused lights, use *LED* lamps, and choose efficient appliances.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'A 1.5 kW air conditioner runs for 4 h. Energy used in kWh?', answer: 6, unit: 'kWh' },
        { type: 'num', prompt: 'A 500 W iron is used for 2 h. Energy in kWh?', answer: 1, unit: 'kWh' },
        { type: 'num', prompt: 'A 40 W lamp is on for 10 s. Energy in joules?', answer: 400, unit: 'J' },
        { type: 'num', prompt: 'A family uses 300 kWh. The price is 0.10 $ per kWh. What is the bill in dollars?', answer: 30, unit: '$' },
        { type: 'mcq', prompt: 'Which lamp saves the most energy for the same light?', options: ['Old filament lamp', 'LED lamp', 'Halogen heater', 'They are the same'], answer: 1 },
        { type: 'tf', prompt: 'The kilowatt-hour is a unit of power.', answer: false, explain: 'The kWh is a unit of energy; the kW is the unit of power.' },
      ],
    },
  ],
};
