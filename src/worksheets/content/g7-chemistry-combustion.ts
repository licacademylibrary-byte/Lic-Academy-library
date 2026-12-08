import type { Unit } from '../types';

export const g7ChemistryCombustion: Unit = {
  id: 'g7-chem-combustion',
  grade: 7,
  subject: 'chemistry',
  title: 'Combustion',
  summary: 'The fire triangle, burning carbon, methane and butane, testing the products, the danger of carbon monoxide, and fire safety.',
  lessons: [
    {
      id: 'fire-triangle',
      title: 'The Fire Triangle',
      rules: [
        {
          title: 'What a fire needs',
          points: [
            '*Combustion* (burning) is a chemical change in which a *fuel* reacts with *oxygen*, giving off *heat* and usually *light*.',
            'A fire needs three things, shown as the *fire triangle*: *fuel*, *oxygen* (from the air) and *heat* (to reach the ignition temperature).',
            'If *one side* of the triangle is missing, there is no fire.',
          ],
        },
        {
          title: 'Fuels and oxidiser',
          points: [
            'The *fuel* is the substance that burns: wood, paper, coal, charcoal, candle wax, petrol, diesel, natural gas, butane.',
            'The *oxygen* is the *oxidiser* (it lets the fuel burn).',
          ],
          examples: ['A match: fuel = wood; oxygen = air; heat = friction when it is struck.'],
          tip: 'Air is not the fuel! The fuel is what is used up; air supplies the oxygen.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'Which is NOT one of the three sides of the fire triangle?', options: ['Fuel', 'Oxygen', 'Heat', 'Water'], answer: 3 },
        { type: 'sort', prompt: 'Sort each item into its side of the fire triangle.', groups: ['Fuel', 'Oxygen supply', 'Heat source'], items: [['Wood', 0], ['Butane gas', 0], ['The air around us', 1], ['A burning match', 2], ['Candle wax', 0], ['A spark', 2]] },
        { type: 'tf', prompt: 'If one side of the fire triangle is removed, the fire goes out.', answer: true },
        { type: 'mcq', prompt: 'A candle is covered with a glass jar. After a while it goes out. Which side of the fire triangle is missing?', options: ['Fuel', 'Oxygen', 'Heat', 'None'], answer: 1, explain: 'The candle uses up the oxygen in the jar and no fresh air can enter.' },
        { type: 'fill', prompt: 'In combustion, the substance that burns is called the ___.', answers: ['fuel'] },
        { type: 'mcq', prompt: 'During combustion, energy is given off as…', options: ['heat and light', 'cold', 'sound only', 'electricity only'], answer: 0 },
      ],
    },
    {
      id: 'combustion-of-carbon',
      title: 'Combustion of Carbon',
      rules: [
        {
          title: 'Burning charcoal',
          points: [
            'Charcoal is mostly *carbon*. It burns *without a flame*: it glows *red* (it *incandesces*).',
            'In *pure oxygen*, carbon burns much more brightly than in air.',
            'Word equation: *carbon + oxygen → carbon dioxide*.',
          ],
        },
        {
          title: 'Identifying the product',
          points: [
            'Carbon is the fuel and oxygen is the *reactant* that helps it burn. The *product* is *carbon dioxide*.',
            'Test: pour *limewater* into the jar after the combustion and shake: it turns *milky*.',
          ],
          examples: ['Charcoal for a barbecue or an argileh burns slowly, giving heat and carbon dioxide.'],
          tip: 'The charcoal gets *smaller* as it burns: carbon is used up and turns into an invisible gas.',
        },
      ],
      questions: [
        { type: 'fill', prompt: 'Carbon + oxygen → carbon ___', answers: ['dioxide'] },
        { type: 'mcq', prompt: 'After burning charcoal in a jar of oxygen, Karim adds limewater and shakes. The limewater…', options: ['stays clear', 'turns milky', 'turns blue', 'catches fire'], answer: 1 },
        { type: 'tf', prompt: 'Charcoal burns more brightly in pure oxygen than in air.', answer: true },
        { type: 'match', prompt: 'In the combustion of charcoal, name the role of each substance.', pairs: [['Carbon', 'Fuel'], ['Oxygen', 'Oxidiser'], ['Carbon dioxide', 'Product']] },
        { type: 'mcq', prompt: 'Why does a piece of charcoal get smaller as it burns?', options: ['It melts', 'It turns into carbon dioxide gas that goes into the air', 'It dissolves in the air', 'It turns into oxygen'], answer: 1 },
        { type: 'order', prompt: 'Put the steps of the experiment in order.', items: ['Heat a small piece of charcoal until it glows red', 'Lower it into a jar of oxygen', 'Watch it glow brightly until it stops', 'Remove the spoon, add limewater and shake'] },
      ],
    },
    {
      id: 'combustion-of-gases',
      title: 'Combustion of Methane and Butane',
      rules: [
        {
          title: 'Gas fuels',
          points: [
            '*Methane* is the main part of *natural gas*. *Butane* is the gas in *lighters* and *cooking gas cylinders*.',
            'When they burn completely (with enough air) they give a *blue flame*.',
            'Word equations: *methane + oxygen → carbon dioxide + water* and *butane + oxygen → carbon dioxide + water*.',
          ],
        },
        {
          title: 'Testing the two products',
          points: [
            '*Water*: hold a *cold, dry* beaker upside down above the flame: it becomes *misty* with droplets. The droplets turn *white copper(II) sulfate blue*.',
            '*Carbon dioxide*: pour *limewater* into the beaker and shake: it turns *milky*.',
          ],
          tip: 'The fuels contain carbon and hydrogen: the carbon gives carbon dioxide; the hydrogen gives water.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'What are the products of the complete combustion of butane?', options: ['Carbon dioxide and water', 'Oxygen and water', 'Carbon monoxide only', 'Hydrogen and carbon'], answer: 0 },
        { type: 'match', prompt: 'Match each product with its test.', pairs: [['Water', 'Turns white copper(II) sulfate blue'], ['Carbon dioxide', 'Turns limewater milky']] },
        { type: 'tf', prompt: 'A cold beaker held above a gas flame becomes misty because water is produced.', answer: true },
        { type: 'fill', prompt: 'Methane + oxygen → carbon dioxide + ___', answers: ['water', 'water vapour'] },
        { type: 'mcq', prompt: 'With enough air, the flame of a gas cooker is…', options: ['yellow and smoky', 'blue', 'green', 'black'], answer: 1 },
        { type: 'mcq', prompt: 'Which gas is in a camping gas cylinder or a lighter?', options: ['Oxygen', 'Butane', 'Nitrogen', 'Carbon dioxide'], answer: 1 },
      ],
    },
    {
      id: 'incomplete-combustion',
      title: 'Incomplete Combustion and Carbon Monoxide',
      rules: [
        {
          title: 'Not enough oxygen',
          points: [
            'When there is *not enough oxygen*, combustion is *incomplete*.',
            'The flame is *yellow* and *smoky*, and it leaves black *soot* (carbon).',
            'A very dangerous gas forms: *carbon monoxide*.',
          ],
          examples: ['Bunsen burner: air hole *open* → blue flame (complete); air hole *closed* → yellow flame (incomplete).'],
        },
        {
          title: 'Carbon monoxide: a silent killer',
          points: [
            'Carbon monoxide is *colourless* and *odourless*: you cannot see or smell it.',
            'It is *poisonous*: it stops the blood from carrying oxygen. Signs: headache, dizziness, sleepiness, then death.',
            'Sources: charcoal braziers or heaters in closed rooms, *generators* or car engines in closed spaces, badly working gas water heaters.',
          ],
          tip: 'Always *ventilate* rooms with heaters, never bring a burning brazier into a bedroom, and keep generators outside.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'A Bunsen burner gives a yellow, smoky flame. The combustion is…', options: ['complete', 'incomplete', 'not a combustion', 'a physical change'], answer: 1 },
        { type: 'tf', prompt: 'You can smell carbon monoxide, so it is easy to notice.', answer: false, explain: 'Carbon monoxide is colourless and odourless; that is why it is so dangerous.' },
        { type: 'sort', prompt: 'Complete or incomplete combustion?', groups: ['Complete', 'Incomplete'], items: [['Blue flame', 0], ['Yellow smoky flame', 1], ['Black soot forms', 1], ['Produces carbon monoxide', 1], ['Only carbon dioxide and water', 0]] },
        { type: 'mcq', prompt: 'Why is a charcoal brazier dangerous in a closed bedroom?', options: ['It makes too much light', 'It produces carbon monoxide when oxygen runs low', 'It cools the room', 'It produces nitrogen'], answer: 1 },
        { type: 'fill', prompt: 'The black powder left by a smoky flame is called ___.', answers: ['soot', 'carbon'] },
        { type: 'mcq', prompt: 'What should you do to make a Bunsen flame blue?', options: ['Close the air hole', 'Open the air hole', 'Turn off the gas', 'Add water'], answer: 1 },
      ],
    },
    {
      id: 'fire-safety',
      title: 'Putting Out Fires and Fire Safety',
      rules: [
        {
          title: 'Break the fire triangle',
          points: [
            'Remove the *fuel*: close the gas valve; cut a firebreak in a forest.',
            'Remove the *oxygen*: cover with a *fire blanket*, a lid or sand; use a *carbon dioxide* extinguisher.',
            'Remove the *heat*: cool with *water*.',
          ],
          tip: 'Never throw water on burning *oil* (it spreads the fire) or on an *electrical* fire (danger of electric shock). Cover a pan fire with a lid or a damp cloth.',
        },
        {
          title: 'Safety at home',
          points: [
            'Close the *gas cylinder valve* after cooking; check the hose for leaks with *soapy water*, never with a flame.',
            'Never leave cooking or candles *unattended*; keep matches away from small children.',
            'Install a *smoke detector*; know how to get out and how to call the civil defence.',
          ],
        },
        {
          title: 'Safety in the lab',
          points: ['Tie back long hair, wear *safety goggles*, keep flammable liquids (like alcohol) away from flames, and turn off the Bunsen burner when not in use.'],
        },
      ],
      questions: [
        { type: 'match', prompt: 'Match each action with the side of the fire triangle it removes.', pairs: [['Closing the gas valve', 'Fuel'], ['Covering with a fire blanket', 'Oxygen'], ['Spraying water on burning wood', 'Heat']] },
        { type: 'mcq', prompt: 'Oil in a frying pan catches fire. What should you do?', options: ['Throw water on it', 'Cover the pan with a lid and turn off the heat', 'Blow on it', 'Carry the pan outside quickly'], answer: 1, explain: 'A lid cuts off the oxygen. Water would make the burning oil splash and spread the fire.' },
        { type: 'tf', prompt: 'A gas leak should be checked by holding a lit match near the hose.', answer: false, explain: 'This can cause an explosion. Use soapy water: bubbles show the leak.' },
        { type: 'mcq', prompt: 'Why should water NOT be used on an electrical fire?', options: ['Water is a fuel', 'There is a danger of electric shock', 'Water adds oxygen', 'Water is too cold'], answer: 1 },
        { type: 'sort', prompt: 'Safe or unsafe?', groups: ['Safe', 'Unsafe'], items: [['Tying back long hair in the lab', 0], ['Leaving a candle burning in an empty room', 1], ['Closing the gas cylinder after cooking', 0], ['Storing alcohol next to a Bunsen burner', 1], ['Installing a smoke detector', 0]] },
        { type: 'fill', prompt: 'Cutting a ___ in a forest removes the fuel so a fire cannot spread.', answers: ['firebreak', 'fire break', 'fire-break'] },
      ],
    },
  ],
};
