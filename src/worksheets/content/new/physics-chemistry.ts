// Physics and Chemistry, Grades 7–9: new lessons for the 2026–2027 CRDP curriculum.
import type { NewLessons } from './index';

export const PHYSICS: NewLessons = {
  // ───────────── Grade 7 ─────────────
  'g7-phys-matter/solids-liquids': {
    title: 'Solids and Liquids',
    rules: [
      { title: 'Solids', points: ['A solid has its *own shape* and its *own volume*. It can be held in the hand.', 'Compact solids (stone) and divided solids (sand, flour: take the shape of the container in heaps).'] },
      { title: 'Liquids', points: ['A liquid has its own *volume* but takes the *shape of its container*.', 'The free surface of a liquid at rest is *flat and horizontal*.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Solid or liquid?', groups: ['Solid', 'Liquid'], items: [['ice cube', 0], ['milk', 1], ['iron key', 0], ['olive oil', 1], ['salt grains', 0], ['water', 1]] },
      { type: 'mcq', prompt: 'A liquid has its own…', options: ['volume', 'shape'], answer: 0 },
      { type: 'tf', prompt: 'The surface of a liquid at rest is horizontal.', answer: true },
      { type: 'tf', prompt: 'Sand is a liquid because it can be poured.', answer: false, explain: 'It is a divided solid.' },
      { type: 'mcq', prompt: 'A solid…', options: ['keeps its shape', 'takes the shape of its container'], answer: 0 },
      { type: 'mcq', prompt: 'Tilt a glass of water: the water surface stays…', options: ['horizontal', 'parallel to the glass bottom'], answer: 0 },
    ],
  },
  'g7-phys-matter/gases': {
    title: 'The Gaseous State',
    rules: [
      { title: 'Properties', points: ['A gas has *no own shape* and *no own volume*: it fills all the space available.', 'Gases are *compressible* (can be squeezed) and *expandable*.', 'Air is matter: it has *mass* (about 1.2 g per litre).'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A gas occupies…', options: ['all the space available', 'only the bottom of a container'], answer: 0 },
      { type: 'tf', prompt: 'Gases can be compressed.', answer: true },
      { type: 'tf', prompt: 'Air has no mass.', answer: false },
      { type: 'mcq', prompt: 'Which can easily be compressed in a syringe?', options: ['air', 'water', 'stone'], answer: 0 },
      { type: 'num', prompt: 'One litre of air has a mass of about 1.2 g. Mass of 10 L of air?', answer: 12, unit: 'g' },
      { type: 'mcq', prompt: 'A gas has…', options: ['no shape and no volume of its own', 'a fixed shape'], answer: 0 },
    ],
  },
  'g7-phys-matter/constitution': {
    title: 'Constitution of Matter',
    rules: [
      { title: 'Molecular model', points: ['Matter is made of tiny particles called *molecules*.', '*Solid*: molecules close together, ordered, vibrating in place.', '*Liquid*: close together, disordered, sliding over each other.', '*Gas*: far apart, disordered, moving fast in all directions.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the state to its model.', pairs: [['solid', 'close and ordered'], ['liquid', 'close and disordered'], ['gas', 'far apart and disordered']] },
      { type: 'mcq', prompt: 'A gas is compressible because its molecules are…', options: ['far apart', 'touching each other'], answer: 0 },
      { type: 'tf', prompt: 'Molecules in a solid can vibrate.', answer: true },
      { type: 'tf', prompt: 'Molecules get bigger when a substance is heated.', answer: false, explain: 'They move faster and get further apart.' },
      { type: 'mcq', prompt: 'Why does a liquid flow?', options: ['its molecules slide over each other', 'its molecules are far apart'], answer: 0 },
      { type: 'mcq', prompt: 'Matter is made of tiny particles called…', options: ['molecules', 'cells'], answer: 0 },
    ],
  },
  'g7-phys-matter/change-of-state': {
    title: 'Change of State',
    rules: [
      { title: 'Names', points: ['Solid → liquid: *melting*. Liquid → solid: *solidification* (freezing).', 'Liquid → gas: *vaporisation* (evaporation or boiling). Gas → liquid: *liquefaction* (condensation).'] },
      { title: 'Pure water', points: ['Ice melts at *0 °C*; water boils at *100 °C* (at normal pressure).', 'During a change of state of a pure substance, the *temperature stays constant*.', 'Mass is conserved; volume changes (ice takes more volume than water).'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the change to its name.', pairs: [['solid → liquid', 'melting'], ['liquid → solid', 'solidification'], ['liquid → gas', 'vaporisation'], ['gas → liquid', 'liquefaction']] },
      { type: 'num', prompt: 'At what temperature does pure water boil at normal pressure?', answer: 100, unit: '°C' },
      { type: 'tf', prompt: 'While pure ice melts, its temperature stays at 0 °C.', answer: true },
      { type: 'num', prompt: '200 g of ice melts completely. Mass of water obtained?', answer: 200, unit: 'g' },
      { type: 'tf', prompt: 'Water takes less volume when it freezes.', answer: false, explain: 'Ice takes more volume, which is why bottles crack in the freezer.' },
      { type: 'mcq', prompt: 'Droplets on a cold glass form by…', options: ['liquefaction (condensation)', 'melting'], answer: 0 },
    ],
  },
  'g7-phys-electricity/ammeter': {
    title: 'Measuring Current: the Ammeter',
    rules: [
      { title: 'Current', points: ['Electric current intensity *I* is measured in *amperes (A)*; 1 A = 1000 mA.', 'The *ammeter* is connected *in series*; current enters by the *A (or mA)* terminal and leaves by *COM*.'] },
      { title: 'Laws', points: ['In a *series* circuit, the current is the *same* everywhere.', 'In a *parallel* circuit, the main current equals the *sum* of the branch currents: I = I₁ + I₂.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'An ammeter is connected…', options: ['in series', 'in parallel'], answer: 0 },
      { type: 'num', prompt: '0.25 A = ? mA', answer: 250, unit: 'mA' },
      { type: 'num', prompt: 'Parallel circuit: I₁ = 0.3 A, I₂ = 0.5 A. Main current I = ?', answer: 0.8, unit: 'A' },
      { type: 'tf', prompt: 'In a series circuit the current is the same at every point.', answer: true },
      { type: 'num', prompt: 'Parallel circuit: I = 1.2 A and I₁ = 0.7 A. I₂ = ?', answer: 0.5, unit: 'A' },
      { type: 'mcq', prompt: 'The unit of current intensity is the…', options: ['ampere', 'volt', 'ohm'], answer: 0 },
    ],
  },
  'g7-phys-electricity/voltmeter': {
    title: 'Measuring Voltage: the Voltmeter',
    rules: [
      { title: 'Voltage', points: ['Voltage *U* is measured in *volts (V)* with a *voltmeter* connected *in parallel* (across the component), V terminal on the + side.'] },
      { title: 'Laws', points: ['*Series*: the voltage across the generator equals the *sum* of the voltages across the components: U = U₁ + U₂.', '*Parallel*: the voltage is the *same* across each branch.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A voltmeter is connected…', options: ['in parallel', 'in series'], answer: 0 },
      { type: 'num', prompt: 'Series: battery 9 V, lamp 1 has 5 V. Voltage across lamp 2?', answer: 4, unit: 'V' },
      { type: 'num', prompt: 'Parallel branches across a 6 V battery: voltage across each lamp?', answer: 6, unit: 'V' },
      { type: 'tf', prompt: 'The unit of voltage is the volt.', answer: true },
      { type: 'tf', prompt: 'In series, each lamp has the full battery voltage.', answer: false },
      { type: 'num', prompt: 'Series: U₁ = 2.5 V, U₂ = 3.5 V. Generator voltage?', answer: 6, unit: 'V' },
    ],
  },
  // ───────────── Grade 8 ─────────────
  'g8-phys-mechanics/motion': {
    title: 'Motion and Frame of Reference',
    rules: [
      { title: 'Relative motion', points: ['An object is in *motion* if its position changes with respect to a *reference* object; otherwise it is at *rest*.', 'Motion is *relative*: a passenger is at rest relative to the bus but in motion relative to the road.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A passenger sitting in a moving bus is at rest relative to…', options: ['the bus seat', 'the road'], answer: 0 },
      { type: 'mcq', prompt: 'The same passenger is in motion relative to…', options: ['a tree on the road', 'the driver'], answer: 0 },
      { type: 'tf', prompt: 'We must choose a reference to describe motion.', answer: true },
      { type: 'tf', prompt: 'An object can be at rest and in motion at the same time relative to different references.', answer: true },
      { type: 'tf', prompt: 'A house is at rest relative to every reference.', answer: false, explain: 'Relative to the Sun, it moves with the Earth.' },
      { type: 'mcq', prompt: 'An object is in motion if its position…', options: ['changes relative to a reference', 'never changes'], answer: 0 },
    ],
  },
  'g8-phys-mechanics/trajectory': {
    title: 'Trajectory and Types of Motion',
    rules: [
      { title: 'Trajectory', points: ['The *trajectory* is the line formed by the successive positions of a point.', '*Rectilinear* (straight line), *curvilinear*, *circular*.'] },
      { title: 'Motion types', points: ['*Translation*: every segment of the body stays parallel to itself (lift, drawer).', '*Rotation*: points turn around a fixed axis (wheel, fan blades).', '*Uniform*: equal distances in equal times; *accelerated*: distances increase; *decelerated*: they decrease.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Translation or rotation?', groups: ['Translation', 'Rotation'], items: [['a lift going up', 0], ['fan blades', 1], ['a drawer opening', 0], ['a clock hand', 1], ['a car wheel about its axle', 1]] },
      { type: 'mcq', prompt: 'The trajectory of a point of a clock hand is…', options: ['circular', 'rectilinear'], answer: 0 },
      { type: 'mcq', prompt: 'A car covering 10 m, 15 m, 20 m in successive seconds is…', options: ['accelerated', 'uniform', 'decelerated'], answer: 0 },
      { type: 'tf', prompt: 'In uniform motion, equal distances are covered in equal times.', answer: true },
      { type: 'mcq', prompt: 'A ball falling straight down has a… trajectory.', options: ['rectilinear', 'circular'], answer: 0 },
      { type: 'tf', prompt: 'A braking car has accelerated motion.', answer: false },
    ],
  },
  'g8-phys-mechanics/velocity': {
    title: 'Velocity',
    rules: [
      { title: 'Average speed', points: ['*V = d ÷ t*. Units: m/s or km/h.', '1 m/s = 3.6 km/h, so km/h ÷ 3.6 = m/s.'] },
    ],
    questions: [
      { type: 'num', prompt: 'A runner covers 100 m in 20 s. Average speed?', answer: 5, unit: 'm/s' },
      { type: 'num', prompt: 'A car travels 180 km in 2 h. Average speed?', answer: 90, unit: 'km/h' },
      { type: 'num', prompt: 'Convert 72 km/h into m/s.', answer: 20, unit: 'm/s' },
      { type: 'num', prompt: 'Convert 15 m/s into km/h.', answer: 54, unit: 'km/h' },
      { type: 'num', prompt: 'A bus moves at 60 km/h for 3 h. Distance?', answer: 180, unit: 'km' },
      { type: 'num', prompt: 'A cyclist goes 30 km at 15 km/h. Time?', answer: 2, unit: 'h' },
    ],
  },
  'g8-phys-mechanics/actions': {
    title: 'Mechanical Actions',
    rules: [
      { title: 'Effects', points: ['A mechanical action can *set an object in motion*, *change its motion* (speed or direction) or *deform* it.'] },
      { title: 'Kinds', points: ['*Contact* actions: localised (hand pushing a door) or distributed (water on a dam).', '*At-a-distance* actions: weight (Earth), magnetic, electric.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Contact or at-a-distance action?', groups: ['Contact', 'At a distance'], items: [['a hand pushing a cart', 0], ['Earth attracting an apple', 1], ['a magnet attracting a nail', 1], ['wind on a sail', 0], ['a rubbed comb attracting paper', 1]] },
      { type: 'mcq', prompt: 'Squeezing a sponge shows that an action can…', options: ['deform an object', 'only move it'], answer: 0 },
      { type: 'mcq', prompt: 'Water pressing on a whole dam is a…', options: ['distributed contact action', 'localised action'], answer: 0 },
      { type: 'tf', prompt: 'A goalkeeper stopping a ball changes its motion.', answer: true },
      { type: 'tf', prompt: 'Weight is a contact action.', answer: false },
      { type: 'mcq', prompt: 'A racket hitting a ball is a…', options: ['localised contact action', 'distant action'], answer: 0 },
    ],
  },
  'g8-phys-mechanics/forces': {
    title: 'Forces and Their Representation',
    rules: [
      { title: 'Force', points: ['A mechanical action is modelled by a *force*, represented by an *arrow (vector)* with four elements: *point of application*, *line of action (direction)*, *sense*, *magnitude* (in newtons, N).', 'Measured with a *dynamometer* (spring balance).', 'Choose a *scale*, e.g. 1 cm ↔ 10 N.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'The unit of force is the…', options: ['newton', 'kilogram', 'joule'], answer: 0 },
      { type: 'mcq', prompt: 'A force is measured with a…', options: ['dynamometer', 'thermometer'], answer: 0 },
      { type: 'num', prompt: 'Scale 1 cm ↔ 10 N. Length of the arrow for 35 N?', answer: 3.5, unit: 'cm' },
      { type: 'num', prompt: 'Scale 1 cm ↔ 5 N. An arrow is 4 cm long. Magnitude?', answer: 20, unit: 'N' },
      { type: 'num', prompt: 'How many elements characterise a force?', answer: 4 },
      { type: 'tf', prompt: 'The arrow’s length shows the magnitude of the force.', answer: true },
    ],
  },
  'g8-phys-sound/mechanical-waves': {
    title: 'Mechanical Waves',
    rules: [
      { title: 'Waves', points: ['A *mechanical wave* is the propagation of a disturbance in a material *medium*, carrying *energy* without carrying matter.', '*Transverse*: the medium moves perpendicular to propagation (rope, water surface). *Longitudinal*: parallel (spring, sound).', 'Sound is a mechanical wave: it needs a medium and cannot travel in a vacuum. Speed in air ≈ 340 m/s.'] },
      { title: 'Period and frequency', points: ['f = 1 ÷ T (hertz, Hz). Wavelength λ = v × T.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A wave carries…', options: ['energy, not matter', 'matter, not energy'], answer: 0 },
      { type: 'mcq', prompt: 'Sound in air is a… wave.', options: ['longitudinal', 'transverse'], answer: 0 },
      { type: 'tf', prompt: 'Sound can travel in a vacuum.', answer: false },
      { type: 'num', prompt: 'Period T = 0.02 s. Frequency?', answer: 50, unit: 'Hz' },
      { type: 'num', prompt: 'Thunder is heard 3 s after the lightning (v = 340 m/s). Distance of the storm?', answer: 1020, unit: 'm' },
      { type: 'mcq', prompt: 'A wave on a shaken rope is…', options: ['transverse', 'longitudinal'], answer: 0 },
    ],
  },
  'g8-phys-sound/em-waves': {
    title: 'Electromagnetic Waves',
    rules: [
      { title: 'EM waves', points: ['*Electromagnetic waves* do *not need a medium*: they travel in a vacuum at *c = 300 000 km/s* (3 × 10⁸ m/s).', 'Spectrum (increasing frequency): radio, microwaves, infrared, *visible light*, ultraviolet, X-rays, gamma rays.', 'Uses: radio/TV, mobile phones, microwave ovens, remote controls (IR), X-ray imaging. UV and X-rays can be harmful.'] },
    ],
    questions: [
      { type: 'tf', prompt: 'Light can travel through a vacuum.', answer: true },
      { type: 'mcq', prompt: 'Speed of light in a vacuum…', options: ['300 000 km/s', '340 m/s'], answer: 0 },
      { type: 'match', prompt: 'Match the use to the wave.', pairs: [['TV remote control', 'infrared'], ['bone imaging', 'X-rays'], ['heating food', 'microwaves'], ['FM broadcasting', 'radio waves']] },
      { type: 'mcq', prompt: 'Which can cause sunburn?', options: ['ultraviolet', 'radio waves'], answer: 0 },
      { type: 'tf', prompt: 'Sound is an electromagnetic wave.', answer: false },
      { type: 'num', prompt: 'Light takes about how many seconds to travel 600 000 km?', answer: 2, unit: 's' },
    ],
  },
  'g8-phys-light/mirror-images': {
    title: 'Images in a Plane Mirror',
    rules: [
      { title: 'Laws of reflection', points: ['The incident ray, the reflected ray and the normal are in the same plane; *angle of reflection = angle of incidence*.'] },
      { title: 'The image', points: ['The image is *virtual*, *upright*, the *same size* as the object, and *symmetric* to it with respect to the mirror: as far *behind* the mirror as the object is in front.'] },
    ],
    questions: [
      { type: 'num', prompt: 'Angle of incidence 35°. Angle of reflection?', answer: 35, unit: '°' },
      { type: 'num', prompt: 'You stand 2 m in front of a mirror. Distance between you and your image?', answer: 4, unit: 'm' },
      { type: 'mcq', prompt: 'The image in a plane mirror is…', options: ['virtual and the same size', 'real and smaller'], answer: 0 },
      { type: 'tf', prompt: 'The image is symmetric to the object with respect to the mirror.', answer: true },
      { type: 'num', prompt: 'A ray hits the mirror at 30° to its surface. Angle of incidence (from the normal)?', answer: 60, unit: '°' },
      { type: 'tf', prompt: 'A plane-mirror image can be shown on a screen.', answer: false, explain: 'It is virtual.' },
    ],
  },
  // ───────────── Grade 9 ─────────────
  'g9-phys-electrical-quantities/resistors': {
    title: 'Resistors: Colour Code and Combinations',
    rules: [
      { title: 'Colour code', points: ['Black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9.', 'First two bands = digits, third = number of zeros (multiplier). Example: brown–black–red = 10 × 100 = 1000 Ω.'] },
      { title: 'Combinations', points: ['*Series*: R = R₁ + R₂ (larger).', '*Parallel* (two resistors): R = R₁R₂ ÷ (R₁ + R₂) (smaller than each).'] },
    ],
    questions: [
      { type: 'num', prompt: 'Colours: yellow–violet–brown. Resistance?', answer: 470, unit: 'Ω' },
      { type: 'num', prompt: 'Colours: red–red–red. Resistance?', answer: 2200, unit: 'Ω' },
      { type: 'num', prompt: 'Series: 100 Ω and 220 Ω. Equivalent resistance?', answer: 320, unit: 'Ω' },
      { type: 'num', prompt: 'Parallel: 30 Ω and 60 Ω. Equivalent resistance?', answer: 20, unit: 'Ω' },
      { type: 'num', prompt: 'Parallel: two equal 50 Ω resistors. Equivalent resistance?', answer: 25, unit: 'Ω' },
      { type: 'tf', prompt: 'Resistors in parallel give a smaller resistance than each one.', answer: true },
    ],
  },
  'g9-phys-generators/oscilloscope': {
    title: 'The Oscilloscope: Period, Frequency and Maximum Voltage',
    rules: [
      { title: 'Reading the screen', points: ['*Vertical sensitivity* Sv (V/div): U_max = (number of vertical divisions) × Sv.', '*Horizontal sensitivity* Sh (ms/div): T = (divisions for one period) × Sh.', 'f = 1 ÷ T. The mains in Lebanon: *50 Hz*, T = 20 ms.', 'Effective voltage of a sinusoidal voltage: U_eff = U_max ÷ √2.'] },
    ],
    questions: [
      { type: 'num', prompt: 'Peak at 3 div, Sv = 2 V/div. U_max?', answer: 6, unit: 'V' },
      { type: 'num', prompt: 'One period = 4 div, Sh = 5 ms/div. T in ms?', answer: 20, unit: 'ms' },
      { type: 'num', prompt: 'T = 20 ms. Frequency?', answer: 50, unit: 'Hz' },
      { type: 'num', prompt: 'T = 0.01 s. Frequency?', answer: 100, unit: 'Hz' },
      { type: 'mcq', prompt: 'U_max = 311 V. U_eff ≈ ?', options: ['220 V', '311 V', '440 V'], answer: 0 },
      { type: 'tf', prompt: 'An alternating voltage changes sign periodically.', answer: true },
    ],
  },
  'g9-phys-fluids/pressure-liquids': {
    title: 'Pressure in Liquids',
    rules: [
      { title: 'Pressure', points: ['*P = F ÷ S* (pascal, Pa = N/m²).', 'In a liquid at rest, pressure *increases with depth*: the difference between two points is *ΔP = ρ g h*.', 'Points at the *same depth* in the same liquid have the *same pressure* (communicating vessels).'] },
    ],
    questions: [
      { type: 'num', prompt: 'A force of 600 N acts on 2 m². Pressure?', answer: 300, unit: 'Pa' },
      { type: 'num', prompt: 'Water ρ = 1000 kg/m³, g = 10 N/kg. Pressure difference over 5 m of depth?', answer: 50000, unit: 'Pa' },
      { type: 'tf', prompt: 'Pressure in a liquid increases with depth.', answer: true },
      { type: 'mcq', prompt: 'A dam is thicker at its base because…', options: ['pressure is greater at depth', 'water is lighter at the bottom'], answer: 0 },
      { type: 'tf', prompt: 'Two points at the same depth in the same liquid at rest have different pressures.', answer: false },
      { type: 'num', prompt: 'ΔP = 20 000 Pa in water (ρ = 1000, g = 10). Depth difference?', answer: 2, unit: 'm' },
    ],
  },
  'g9-phys-fluids/archimedes': {
    title: "Archimedes' Up-Thrust",
    rules: [
      { title: 'Up-thrust', points: ['A body immersed in a fluid receives a vertical *upward* force: *Archimedes’ up-thrust* A = ρ_fluid × V_immersed × g.', 'Measured as: A = real weight − apparent weight.'] },
      { title: 'Floating', points: ['Weight > A: the body *sinks*. Weight = A: it *floats* (or stays suspended). A body floats if it is less dense than the liquid.'] },
    ],
    questions: [
      { type: 'num', prompt: 'Real weight 8 N, apparent weight in water 5 N. Up-thrust?', answer: 3, unit: 'N' },
      { type: 'num', prompt: 'V = 0.002 m³ fully in water (ρ = 1000, g = 10). Up-thrust?', answer: 20, unit: 'N' },
      { type: 'mcq', prompt: 'Archimedes’ up-thrust is directed…', options: ['vertically upward', 'downward'], answer: 0 },
      { type: 'tf', prompt: 'A floating body has weight equal to the up-thrust.', answer: true },
      { type: 'mcq', prompt: 'A piece of wood floats on water because it is…', options: ['less dense than water', 'heavier than water'], answer: 0 },
      { type: 'tf', prompt: 'The up-thrust depends on the colour of the body.', answer: false },
    ],
  },
  'g9-phys-optics/lenses': {
    title: 'Converging and Diverging Lenses',
    rules: [
      { title: 'Two kinds', points: ['*Converging* lens: thick at the centre, thin edges; parallel rays meet at the *focus F′*.', '*Diverging* lens: thin at the centre; parallel rays spread out.'] },
      { title: 'Focal length and vergence', points: ['Focal length f = OF′ (m). *Vergence* C = 1 ÷ f in *dioptres (δ)*; positive for converging.', 'Special rays: through the optical centre → undeviated; parallel to the axis → through F′; through F → emerges parallel.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A lens with thick centre and thin edges is…', options: ['converging', 'diverging'], answer: 0 },
      { type: 'num', prompt: 'f = 0.2 m. Vergence?', answer: 5, unit: 'δ' },
      { type: 'num', prompt: 'Vergence 4 δ. Focal length in cm?', answer: 25, unit: 'cm' },
      { type: 'tf', prompt: 'A ray through the optical centre is not deviated.', answer: true },
      { type: 'mcq', prompt: 'A ray parallel to the axis leaves a converging lens through…', options: ['the image focus F′', 'the optical centre'], answer: 0 },
      { type: 'tf', prompt: 'A diverging lens can burn paper with sunlight.', answer: false },
    ],
  },
  'g9-phys-optics/images': {
    title: 'Images Formed by a Converging Lens',
    rules: [
      { title: 'Position of the object', points: ['Object *beyond 2f*: real, inverted, *smaller* image (camera, eye).', 'Object *at 2f*: real, inverted, *same size*.', 'Object *between f and 2f*: real, inverted, *larger* (projector).', 'Object *between F and O*: *virtual*, upright, larger – *magnifying glass*.'] },
      { title: 'Magnification', points: ['γ = A′B′ ÷ AB = OA′ ÷ OA.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A magnifying glass: the object is placed…', options: ['between F and the lens', 'far beyond 2f'], answer: 0 },
      { type: 'mcq', prompt: 'A projector forms an image that is…', options: ['real, inverted and larger', 'virtual and smaller'], answer: 0 },
      { type: 'mcq', prompt: 'Object at 2f: the image is…', options: ['the same size', 'twice as big'], answer: 0 },
      { type: 'num', prompt: 'Object 2 cm, image 6 cm. Magnification?', answer: 3 },
      { type: 'tf', prompt: 'A real image can be formed on a screen.', answer: true },
      { type: 'tf', prompt: 'A camera forms a larger image of a distant object.', answer: false },
    ],
  },
};

export const CHEMISTRY: NewLessons = {
  // ───────────── Grade 7 ─────────────
  'g7-chem-safety/rules': {
    title: 'Safety Rules',
    rules: [
      { title: 'In the lab', points: ['Wear a *lab coat* and *safety goggles*; tie long hair.', 'Never eat, drink or taste chemicals; *waft* smells with your hand.', 'Point a heated test tube *away* from people. Report every accident to the teacher.'] },
      { title: 'Hazard pictograms', points: ['Flame: *flammable*. Skull: *toxic*. Corrosion (hand and metal): *corrosive*. Exclamation: *harmful/irritant*. Dead tree and fish: *dangerous for the environment*.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the pictogram to its meaning.', pairs: [['flame', 'flammable'], ['skull and crossbones', 'toxic'], ['liquid eating a hand', 'corrosive'], ['dead fish and tree', 'dangerous for the environment']] },
      { type: 'tf', prompt: 'We may taste a chemical to identify it.', answer: false },
      { type: 'mcq', prompt: 'To smell a gas safely you should…', options: ['waft it toward your nose', 'breathe deeply over the tube'], answer: 0 },
      { type: 'mcq', prompt: 'A heated test tube should point…', options: ['away from everyone', 'toward your face'], answer: 0 },
      { type: 'tf', prompt: 'Goggles protect your eyes from splashes.', answer: true },
      { type: 'mcq', prompt: 'If an acid splashes on your skin, first…', options: ['rinse with plenty of water and tell the teacher', 'ignore it'], answer: 0 },
    ],
  },
  'g7-chem-safety/glassware': {
    title: 'Laboratory Glassware and Apparatus',
    rules: [
      { title: 'Common apparatus', points: ['*Beaker*, *Erlenmeyer flask*, *test tube* (holding and mixing).', '*Graduated cylinder*, *pipette*, *burette*, *volumetric flask* (measuring volumes accurately).', '*Funnel* and filter paper, *Bunsen burner*, *tripod*, *wire gauze*, *test-tube holder*, *spatula*.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'To measure 25 mL of water accurately we use a…', options: ['graduated cylinder', 'beaker'], answer: 0 },
      { type: 'mcq', prompt: 'A solid is taken from a bottle with a…', options: ['spatula', 'funnel'], answer: 0 },
      { type: 'match', prompt: 'Match the apparatus to its use.', pairs: [['Bunsen burner', 'heating'], ['funnel and filter paper', 'filtration'], ['test-tube holder', 'holding a hot tube'], ['volumetric flask', 'preparing an exact volume']] },
      { type: 'tf', prompt: 'A beaker gives very precise volumes.', answer: false },
      { type: 'tf', prompt: 'A wire gauze spreads the flame’s heat under a beaker.', answer: true },
      { type: 'mcq', prompt: 'The burette is used for…', options: ['delivering measured volumes drop by drop', 'heating solids'], answer: 0 },
    ],
  },
  'g7-chem-safety/techniques': {
    title: 'Technique Sheets',
    rules: [
      { title: 'Good technique', points: ['*Reading a volume*: eyes level with the bottom of the *meniscus*.', '*Heating a liquid* in a test tube: fill at most one third, hold at an angle, shake gently.', '*Filtration*: fold the filter paper, wet it, pour along a glass rod.', '*Using a balance*: tare (zero) the container first.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'When reading a graduated cylinder, your eyes must be level with…', options: ['the bottom of the meniscus', 'the top of the cylinder'], answer: 0 },
      { type: 'mcq', prompt: 'A test tube being heated should be filled to at most…', options: ['one third', 'the top'], answer: 0 },
      { type: 'tf', prompt: 'We press “tare” to cancel the mass of the container.', answer: true },
      { type: 'order', prompt: 'Order the filtration steps.', items: ['fold the filter paper', 'place it in the funnel and wet it', 'pour the mixture along a glass rod', 'collect the filtrate'] },
      { type: 'tf', prompt: 'A test tube should be heated at the very bottom without shaking.', answer: false },
      { type: 'mcq', prompt: 'The liquid that passes through the filter paper is the…', options: ['filtrate', 'residue'], answer: 0 },
    ],
  },
  'g7-chem-mixtures/concentration': {
    title: 'Concentrated and Dilute Solutions',
    rules: [
      { title: 'Mass concentration', points: ['*C = m(solute) ÷ V(solution)*, in g/L.', 'A *concentrated* solution has much solute per litre; a *dilute* one has little.'] },
      { title: 'Dilution', points: ['Adding water *decreases* the concentration; the mass of solute stays the same: C₁V₁ = C₂V₂.'] },
    ],
    questions: [
      { type: 'num', prompt: '10 g of salt in 0.5 L of solution. Concentration?', answer: 20, unit: 'g/L' },
      { type: 'num', prompt: 'C = 40 g/L, V = 0.25 L. Mass of solute?', answer: 10, unit: 'g' },
      { type: 'num', prompt: '100 mL of a 50 g/L solution is diluted to 500 mL. New concentration?', answer: 10, unit: 'g/L' },
      { type: 'tf', prompt: 'Adding water to a solution makes it more dilute.', answer: true },
      { type: 'mcq', prompt: 'Which is more concentrated?', options: ['30 g/L', '5 g/L'], answer: 0 },
      { type: 'tf', prompt: 'Dilution changes the mass of dissolved solute.', answer: false },
    ],
  },
  'g7-chem-mixtures/solubility': {
    title: 'Solubility and Saturated Solutions',
    rules: [
      { title: 'Solubility', points: ['*Solubility* = the maximum mass of solute that can dissolve in 1 L of solvent at a given temperature (g/L).', 'When no more solute can dissolve, the solution is *saturated*; extra solute stays at the bottom.', 'For most solids, solubility *increases with temperature*. For gases it decreases (warm soda loses its gas).'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A solution that cannot dissolve any more solute is…', options: ['saturated', 'dilute'], answer: 0 },
      { type: 'tf', prompt: 'Sugar usually dissolves more in hot water than in cold water.', answer: true },
      { type: 'num', prompt: 'Solubility of salt ≈ 360 g/L. Max mass dissolved in 0.5 L of water?', answer: 180, unit: 'g' },
      { type: 'mcq', prompt: 'Warm soda goes flat faster because gas solubility…', options: ['decreases with temperature', 'increases with temperature'], answer: 0 },
      { type: 'tf', prompt: 'Solubility does not depend on temperature.', answer: false },
      { type: 'mcq', prompt: 'Undissolved solid at the bottom of a solution shows it is…', options: ['saturated', 'very dilute'], answer: 0 },
    ],
  },
  'g7-chem-changes/energy': {
    title: 'Energy and Chemical Reactions',
    rules: [
      { title: 'Exo and endo', points: ['*Exothermic* reaction: *releases* heat (combustion, iron + sulfur once started, hot packs).', '*Endothermic* reaction: *absorbs* heat (cold packs, photosynthesis, thermal decomposition).', 'Some reactions need energy to *start* (a flame, a spark).'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Exothermic or endothermic?', groups: ['Exothermic', 'Endothermic'], items: [['burning gas', 0], ['instant cold pack', 1], ['burning wood', 0], ['photosynthesis', 1], ['heating limestone to decompose it', 1]] },
      { type: 'mcq', prompt: 'A reaction that releases heat is…', options: ['exothermic', 'endothermic'], answer: 0 },
      { type: 'tf', prompt: 'The temperature rises during an exothermic reaction.', answer: true },
      { type: 'tf', prompt: 'An endothermic reaction warms its surroundings.', answer: false },
      { type: 'mcq', prompt: 'A match needs friction to…', options: ['start the reaction', 'stop the reaction'], answer: 0 },
      { type: 'mcq', prompt: 'A cold pack feels cold because the reaction…', options: ['absorbs heat', 'releases heat'], answer: 0 },
    ],
  },
  // ───────────── Grade 8 ─────────────
  'g8-chem-atoms/ions': {
    title: 'Ions: Cations and Anions',
    rules: [
      { title: 'Ions', points: ['An *ion* is an atom (or group) that has *lost or gained electrons*.', '*Cation* (positive): lost electrons, e.g. Na⁺, Mg²⁺, Al³⁺ (metals).', '*Anion* (negative): gained electrons, e.g. Cl⁻, O²⁻, S²⁻ (non-metals).', 'Polyatomic ions: SO₄²⁻, NO₃⁻, OH⁻, NH₄⁺, CO₃²⁻.'] },
      { title: 'Ionic compounds', points: ['They are electrically *neutral*: NaCl, MgCl₂, Al₂O₃.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Cation or anion?', groups: ['Cation', 'Anion'], items: [['Na⁺', 0], ['Cl⁻', 1], ['Mg²⁺', 0], ['O²⁻', 1], ['NH₄⁺', 0], ['SO₄²⁻', 1]] },
      { type: 'mcq', prompt: 'Mg loses 2 electrons. The ion formed is…', options: ['Mg²⁺', 'Mg²⁻'], answer: 0 },
      { type: 'mcq', prompt: 'The formula of magnesium chloride is…', options: ['MgCl₂', 'MgCl', 'Mg₂Cl'], answer: 0 },
      { type: 'tf', prompt: 'An anion has gained electrons.', answer: true },
      { type: 'num', prompt: 'A chlorine atom has 17 electrons. How many does Cl⁻ have?', answer: 18 },
      { type: 'mcq', prompt: 'The formula of aluminium oxide (Al³⁺, O²⁻) is…', options: ['Al₂O₃', 'AlO', 'Al₃O₂'], answer: 0 },
    ],
  },
  'g8-chem-equations/rates': {
    title: 'Rates of Chemical Reactions',
    rules: [
      { title: 'Fast and slow', points: ['Some reactions are *fast* (explosion, burning), others *slow* (rusting).'] },
      { title: 'Factors that increase the rate', points: ['Higher *temperature*.', 'Higher *concentration* of reactants.', 'Larger *surface area* (powder instead of lumps).', 'A *catalyst* (speeds up the reaction without being used up).'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Which reacts faster with acid?', options: ['marble powder', 'a marble lump'], answer: 0 },
      { type: 'mcq', prompt: 'Food is kept in the fridge to…', options: ['slow down reactions', 'speed up reactions'], answer: 0 },
      { type: 'tf', prompt: 'A catalyst is used up during the reaction.', answer: false },
      { type: 'tf', prompt: 'A more concentrated acid usually reacts faster.', answer: true },
      { type: 'sort', prompt: 'Fast or slow reaction?', groups: ['Fast', 'Slow'], items: [['fireworks exploding', 0], ['iron rusting', 1], ['burning paper', 0], ['fruit ripening', 1]] },
      { type: 'mcq', prompt: 'Raising the temperature makes reactions…', options: ['faster', 'slower'], answer: 0 },
    ],
  },
  'g8-chem-acids/everyday': {
    title: 'Acids and Bases in Everyday Life',
    rules: [
      { title: 'Around us', points: ['*Acids*: lemon juice (citric), vinegar (acetic), soft drinks, stomach acid (HCl), car batteries (sulfuric).', '*Bases*: soap, toothpaste, baking soda, ammonia cleaners, oven cleaner (sodium hydroxide), antacid tablets.', 'Strong acids and bases are *corrosive*: handle with care.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Acid or base?', groups: ['Acid', 'Base'], items: [['lemon juice', 0], ['soap', 1], ['vinegar', 0], ['baking soda', 1], ['stomach juice', 0], ['ammonia cleaner', 1]] },
      { type: 'mcq', prompt: 'Antacid tablets relieve heartburn because they are…', options: ['bases', 'acids'], answer: 0 },
      { type: 'tf', prompt: 'Vinegar contains acetic acid.', answer: true },
      { type: 'tf', prompt: 'Oven cleaner is safe to touch with bare hands.', answer: false },
      { type: 'mcq', prompt: 'The acid in our stomach is…', options: ['hydrochloric acid', 'citric acid'], answer: 0 },
      { type: 'mcq', prompt: 'A bee sting (acidic) can be soothed with…', options: ['baking soda', 'lemon juice'], answer: 0 },
    ],
  },
  'g8-chem-acids/properties': {
    title: 'Properties of Acids and Bases',
    rules: [
      { title: 'pH scale', points: ['pH < 7: *acidic*; pH = 7: *neutral*; pH > 7: *basic*.', 'Indicators: *litmus* turns *red* in acid and *blue* in base; BTB: yellow (acid), green (neutral), blue (base).'] },
      { title: 'Reactions', points: ['Acid + *base* → salt + water (*neutralisation*).', 'Acid + some metals (Zn, Fe) → *hydrogen* gas (pops with a flame).', 'Acid + carbonate → CO₂ (turns limewater milky).'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Acidic, neutral or basic?', groups: ['Acidic', 'Neutral', 'Basic'], items: [['pH 2', 0], ['pH 7', 1], ['pH 12', 2], ['pH 5', 0], ['pH 9', 2]] },
      { type: 'mcq', prompt: 'Litmus in an acid turns…', options: ['red', 'blue'], answer: 0 },
      { type: 'mcq', prompt: 'Acid + base → salt + …', options: ['water', 'hydrogen'], answer: 0 },
      { type: 'mcq', prompt: 'Zinc in hydrochloric acid releases…', options: ['hydrogen', 'oxygen'], answer: 0 },
      { type: 'tf', prompt: 'Adding a base to an acid raises the pH.', answer: true },
      { type: 'tf', prompt: 'A solution with pH 10 is acidic.', answer: false },
    ],
  },
  'g8-chem-acids/conductivity': {
    title: 'Acidic and Basic Solutions Conduct Electricity',
    rules: [
      { title: 'Electrolytes', points: ['Acidic, basic and salt solutions *conduct electricity* because they contain *ions* that move.', 'Pure (distilled) water and sugar solution conduct *very poorly*: no free ions.', 'Acids release *H⁺* ions in water; bases release *OH⁻* ions.'] },
    ],
    questions: [
      { type: 'sort', prompt: 'Conducts electricity well?', groups: ['Yes', 'No / very poorly'], items: [['salt water', 0], ['distilled water', 1], ['vinegar', 0], ['sugar solution', 1], ['sodium hydroxide solution', 0]] },
      { type: 'mcq', prompt: 'Solutions conduct electricity because they contain…', options: ['ions', 'molecules of sugar'], answer: 0 },
      { type: 'mcq', prompt: 'Acids in water release…', options: ['H⁺ ions', 'OH⁻ ions'], answer: 0 },
      { type: 'mcq', prompt: 'Bases in water release…', options: ['OH⁻ ions', 'H⁺ ions'], answer: 0 },
      { type: 'tf', prompt: 'Distilled water is a good conductor.', answer: false },
      { type: 'tf', prompt: 'A solution that conducts electricity is called an electrolyte.', answer: true },
    ],
  },
  // ───────────── Grade 9 ─────────────
  'g9-chem-atom/nucleus': {
    title: 'Structure of the Atom: Atomic and Mass Numbers',
    rules: [
      { title: 'The atom', points: ['*Nucleus*: *protons* (+) and *neutrons* (no charge). Around it: *electrons* (−).', 'An atom is neutral: number of electrons = number of protons.'] },
      { title: 'Numbers', points: ['*Atomic number Z* = number of protons. *Mass number A* = protons + neutrons.', 'Neutrons N = A − Z. Notation: ᴬ_Z X, e.g. ²³₁₁Na.'] },
    ],
    questions: [
      { type: 'num', prompt: '²³₁₁Na: number of neutrons?', answer: 12 },
      { type: 'num', prompt: '³⁵₁₇Cl: number of electrons in the atom?', answer: 17 },
      { type: 'num', prompt: 'An atom has 6 protons and 8 neutrons. Mass number A?', answer: 14 },
      { type: 'mcq', prompt: 'The atomic number Z is the number of…', options: ['protons', 'neutrons', 'protons + neutrons'], answer: 0 },
      { type: 'tf', prompt: 'Neutrons have a positive charge.', answer: false },
      { type: 'tf', prompt: 'An atom has as many electrons as protons.', answer: true },
    ],
  },
  'g9-chem-atom/isotopes': {
    title: 'Isotopes and Atomic Mass',
    rules: [
      { title: 'Isotopes', points: ['Isotopes have the *same Z* (same element) but *different A* (different number of neutrons): ¹²C, ¹³C, ¹⁴C.', 'They have the same chemical properties.'] },
      { title: 'Average atomic mass', points: ['Weighted average of the isotopes’ masses by their abundance. Chlorine: 75 % ³⁵Cl, 25 % ³⁷Cl → 35.5.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Isotopes of an element differ in their number of…', options: ['neutrons', 'protons', 'electrons'], answer: 0 },
      { type: 'num', prompt: '75 % ³⁵Cl and 25 % ³⁷Cl. Average atomic mass?', answer: 35.5 },
      { type: 'num', prompt: '¹⁴C has Z = 6. Number of neutrons?', answer: 8 },
      { type: 'tf', prompt: 'Isotopes have the same chemical properties.', answer: true },
      { type: 'tf', prompt: '¹⁴N and ¹⁴C are isotopes.', answer: false, explain: 'They have different Z.' },
      { type: 'num', prompt: '50 % ⁷⁹Br and 50 % ⁸¹Br. Average atomic mass?', answer: 80 },
    ],
  },
  'g9-chem-atom/electrons': {
    title: 'Energy Levels and Electron Configuration',
    rules: [
      { title: 'Shells', points: ['Electrons are arranged in *energy levels* (shells) K, L, M…', 'Maximum: K = 2, L = 8, M = 8 (for the first 20 elements). Fill the inner shell first.', 'Electrons in the outer shell are *valence electrons*. Example: Na (11): K2 L8 M1.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Electron configuration of Mg (Z = 12)?', options: ['K2 L8 M2', 'K2 L10', 'K8 L4'], answer: 0 },
      { type: 'mcq', prompt: 'Electron configuration of O (Z = 8)?', options: ['K2 L6', 'K2 L8', 'K8'], answer: 0 },
      { type: 'num', prompt: 'Valence electrons of chlorine (Z = 17)?', answer: 7 },
      { type: 'num', prompt: 'Maximum number of electrons in the K shell?', answer: 2 },
      { type: 'tf', prompt: 'Neon (Z = 10) has a full outer shell.', answer: true },
      { type: 'num', prompt: 'Number of occupied shells in Al (Z = 13)?', answer: 3 },
    ],
  },
  'g9-chem-atom/periodic': {
    title: 'The Periodic Table',
    rules: [
      { title: 'Organisation', points: ['Elements are arranged by increasing *Z*.', '*Period* (row) number = number of occupied shells. *Group* (column) number = number of valence electrons (main groups).', 'Group 1: alkali metals; group 17: halogens; group 18: noble gases (stable). Metals on the left, non-metals on the right.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Na (K2 L8 M1) is in period…', options: ['3', '1', '8'], answer: 0 },
      { type: 'mcq', prompt: 'Cl (K2 L8 M7) is in group…', options: ['17 (VII)', '3', '1'], answer: 0 },
      { type: 'match', prompt: 'Match the group to its family.', pairs: [['group 1', 'alkali metals'], ['group 17', 'halogens'], ['group 18', 'noble gases']] },
      { type: 'tf', prompt: 'Elements in the same group have similar chemical properties.', answer: true },
      { type: 'tf', prompt: 'Noble gases react very easily.', answer: false },
      { type: 'mcq', prompt: 'The elements are arranged in order of increasing…', options: ['atomic number', 'colour'], answer: 0 },
    ],
  },
  'g9-chem-electrolysis/redox': {
    title: 'Oxidation and Reduction',
    rules: [
      { title: 'Definitions', points: ['*Oxidation*: *loss* of electrons (Zn → Zn²⁺ + 2e⁻).', '*Reduction*: *gain* of electrons (Cu²⁺ + 2e⁻ → Cu).', 'They always happen together: a *redox* reaction. The *reducing agent* is oxidised; the *oxidising agent* is reduced.'] },
      { title: 'Example', points: ['Zinc in copper(II) sulfate: Zn + Cu²⁺ → Zn²⁺ + Cu (blue colour fades, red copper deposits).'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'Oxidation is…', options: ['loss of electrons', 'gain of electrons'], answer: 0 },
      { type: 'mcq', prompt: 'In Zn + Cu²⁺ → Zn²⁺ + Cu, which is oxidised?', options: ['Zn', 'Cu²⁺'], answer: 0 },
      { type: 'mcq', prompt: 'In the same reaction, the oxidising agent is…', options: ['Cu²⁺', 'Zn'], answer: 0 },
      { type: 'tf', prompt: 'Oxidation and reduction always happen together.', answer: true },
      { type: 'tf', prompt: 'Cu²⁺ + 2e⁻ → Cu is an oxidation.', answer: false },
      { type: 'mcq', prompt: 'Why does the blue copper sulfate solution fade?', options: ['Cu²⁺ ions are reduced to copper', 'zinc turns blue'], answer: 0 },
    ],
  },
  'g9-chem-electrolysis/cells': {
    title: 'Electric Energy from Chemical Reactions',
    rules: [
      { title: 'Electrochemical cell', points: ['A cell (battery) converts *chemical energy* into *electrical energy* using a redox reaction.', 'Daniell cell: zinc electrode in Zn²⁺, copper electrode in Cu²⁺, joined by a *salt bridge*.', 'The *anode* (−) is where *oxidation* occurs (Zn); the *cathode* (+) is where *reduction* occurs (Cu). Electrons flow in the wire from Zn to Cu.'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'A cell converts chemical energy into…', options: ['electrical energy', 'nuclear energy'], answer: 0 },
      { type: 'mcq', prompt: 'In the Daniell cell, oxidation takes place at the…', options: ['zinc anode', 'copper cathode'], answer: 0 },
      { type: 'mcq', prompt: 'Electrons flow in the external wire from…', options: ['Zn to Cu', 'Cu to Zn'], answer: 0 },
      { type: 'tf', prompt: 'The salt bridge closes the circuit inside the cell.', answer: true },
      { type: 'tf', prompt: 'Reduction takes place at the anode.', answer: false },
      { type: 'mcq', prompt: 'The zinc electrode’s mass during operation…', options: ['decreases', 'increases'], answer: 0 },
    ],
  },
  'g9-chem-hydrocarbons/alkenes-alkynes': {
    title: 'Alkenes and Alkynes',
    rules: [
      { title: 'Unsaturated hydrocarbons', points: ['*Alkenes* have one C=C *double bond*: CₙH₂ₙ (ethene C₂H₄, propene C₃H₆).', '*Alkynes* have one C≡C *triple bond*: CₙH₂ₙ₋₂ (ethyne C₂H₂).', 'Names end in *-ene* and *-yne*.', 'They undergo *addition* reactions; they decolourise *bromine water* (alkanes do not).'] },
    ],
    questions: [
      { type: 'mcq', prompt: 'General formula of alkenes?', options: ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₋₂'], answer: 0 },
      { type: 'mcq', prompt: 'C₂H₂ is…', options: ['ethyne', 'ethene', 'ethane'], answer: 0 },
      { type: 'num', prompt: 'An alkene has 4 carbon atoms. Number of H atoms?', answer: 8 },
      { type: 'num', prompt: 'An alkyne has 3 carbon atoms. Number of H atoms?', answer: 4 },
      { type: 'tf', prompt: 'Alkenes decolourise bromine water.', answer: true },
      { type: 'sort', prompt: 'Alkane, alkene or alkyne?', groups: ['Alkane', 'Alkene', 'Alkyne'], items: [['C₂H₆', 0], ['C₃H₆', 1], ['C₂H₂', 2], ['CH₄', 0], ['C₄H₈', 1]] },
    ],
  },
  'g9-chem-materials/air-pollution': {
    title: 'Air Pollution',
    rules: [
      { title: 'Pollutants', points: ['*CO* (incomplete combustion): toxic. *SO₂* and *NOₓ*: cause *acid rain*. *CO₂*: greenhouse gas → *global warming*. *CFCs*: destroy the *ozone layer*. Fine *particles*: lung disease.'] },
      { title: 'Solutions', points: ['Catalytic converters, filters on factory chimneys, renewable energy, public transport, planting trees.'] },
    ],
    questions: [
      { type: 'match', prompt: 'Match the pollutant to its main effect.', pairs: [['SO₂', 'acid rain'], ['CO₂', 'global warming'], ['CFCs', 'ozone layer damage'], ['CO', 'poisoning']] },
      { type: 'mcq', prompt: 'A catalytic converter in a car reduces…', options: ['toxic exhaust gases', 'the car’s speed'], answer: 0 },
      { type: 'tf', prompt: 'Acid rain damages forests and buildings.', answer: true },
      { type: 'tf', prompt: 'Burning more fossil fuels reduces global warming.', answer: false },
      { type: 'mcq', prompt: 'Carbon monoxide forms during…', options: ['incomplete combustion', 'photosynthesis'], answer: 0 },
      { type: 'mcq', prompt: 'Which reduces air pollution?', options: ['solar energy', 'burning tyres'], answer: 0 },
    ],
  },
  'g9-chem-materials/water-pollution': {
    title: 'Water and Soil Pollution',
    rules: [
      { title: 'Sources', points: ['Sewage, industrial waste (heavy metals: lead, mercury), excess *fertilisers* (nitrates, phosphates), *pesticides*, oil spills, plastic.', 'Excess nitrates/phosphates → *eutrophication*. Heavy metals *accumulate* along food chains.'] },
      { title: 'Treatment', points: ['Water treatment: screening, settling (*decantation*), *filtration*, *disinfection* (chlorine). Sort waste; use fertilisers rationally.'] },
    ],
    questions: [
      { type: 'order', prompt: 'Order the water treatment steps.', items: ['screening', 'settling (decantation)', 'filtration', 'disinfection'] },
      { type: 'mcq', prompt: 'Chlorine is added to water to…', options: ['kill microbes', 'add minerals'], answer: 0 },
      { type: 'mcq', prompt: 'Excess nitrates and phosphates in lakes cause…', options: ['eutrophication', 'acid rain'], answer: 0 },
      { type: 'tf', prompt: 'Heavy metals accumulate along food chains.', answer: true },
      { type: 'tf', prompt: 'Filtration removes dissolved salts from water.', answer: false },
      { type: 'mcq', prompt: 'Which is a heavy metal pollutant?', options: ['mercury', 'oxygen'], answer: 0 },
    ],
  },
};
