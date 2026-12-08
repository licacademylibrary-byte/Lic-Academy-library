import type { Unit } from '../types';

export const g8MathStatistics: Unit = {
  id: 'g8-math-statistics',
  grade: 8,
  subject: 'math',
  title: 'Statistics',
  summary: 'Collecting data in frequency tables, relative frequencies and percentages, mean, median, mode and range, and bar and pie charts.',
  lessons: [
    {
      id: 'frequency-tables',
      title: 'Data and Frequency Tables',
      rules: [
        {
          title: 'Vocabulary',
          points: [
            'The *population* is the group studied; each member is an *individual*. The number of individuals is the *total* (or size).',
            'The *variable* (or character) is what we study. It is *qualitative* if it is a word (colour, sport) and *quantitative* if it is a number (mark, height).',
          ],
          examples: ['Favourite sport of the 30 students of a class: population = the 30 students; variable = favourite sport (qualitative).'],
        },
        {
          title: 'Frequency table',
          points: [
            'The *frequency* of a value is the number of times it appears.',
            'The sum of all the frequencies is the *total*.',
          ],
          examples: ['Marks: 12, 15, 12, 18, 15, 12, 10 → 10: 1 · 12: *3* · 15: 2 · 18: 1 (total 7)'],
        },
        {
          title: 'Grouping into classes',
          points: ['When there are many different values, group them into *classes* such as [150 ; 160[ (from 150 included to 160 excluded).'],
          examples: ['A height of 160 cm goes in the class [160 ; 170[, not in [150 ; 160[.'],
          tip: 'Count carefully: cross out each value as you count it, then check the total.',
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Is the variable qualitative or quantitative?', groups: ['Qualitative', 'Quantitative'], items: [['Eye colour', 0], ['Favourite fruit', 0], ['Mode of transport to school', 0], ['Number of brothers and sisters', 1], ['Height in cm', 1], ['Mark in a maths test', 1]] },
        { type: 'num', prompt: 'Shoe sizes in a group: 38, 40, 39, 40, 41, 40, 38, 39, 40. What is the frequency of size 40?', answer: 4 },
        { type: 'num', prompt: 'A table shows: walk 8, bus 10, car 7. How many students were surveyed?', answer: 25 },
        { type: 'mcq', prompt: 'Lina asks the 28 students of her class in Saida about their favourite season. What is the population?', options: ['The favourite season', 'The 28 students of the class', 'The four seasons', 'Lina'], answer: 1 },
        { type: 'mcq', prompt: 'In which class does a height of 150 cm go?', options: ['[140 ; 150[', '[150 ; 160[', 'Both', 'Neither'], answer: 1, explain: '[150 ; 160[ includes 150; [140 ; 150[ excludes 150.' },
        { type: 'num', prompt: 'A frequency table has a total of 30. The frequencies are 7, 12, x and 5. Find x.', answer: 6 },
      ],
    },
    {
      id: 'relative-frequency',
      title: 'Relative Frequency and Percentages',
      rules: [
        {
          title: 'Relative frequency',
          points: [
            '*Relative frequency = frequency ÷ total*. It is a number between 0 and 1.',
            'The sum of all the relative frequencies is *1*.',
          ],
          examples: ['14 of the 40 students play football: 14 ÷ 40 = *0.35*'],
        },
        {
          title: 'Percentage',
          points: ['*Percentage = relative frequency × 100*. The sum of all the percentages is *100%*.'],
          examples: ['0.35 × 100 = *35%* · 8 out of 25 → 8 ÷ 25 = 0.32 = *32%*'],
          tip: 'To go back from a percentage to a frequency: frequency = percentage × total ÷ 100 (20% of 30 = 6).',
        },
      ],
      questions: [
        { type: 'num', prompt: '9 out of 36 students prefer basketball. What is the relative frequency? (decimal)', answer: 0.25 },
        { type: 'num', prompt: '12 out of 48 families in a village own a car. What percentage is that?', answer: 25, unit: '%' },
        { type: 'num', prompt: '7 out of 20 students wear glasses. What percentage is that?', answer: 35, unit: '%' },
        { type: 'num', prompt: 'In a class of 30, 40% of the students walk to school. How many students is that?', answer: 12 },
        { type: 'tf', prompt: 'A relative frequency can be equal to 1.3.', answer: false, explain: 'A relative frequency is a part of the total, so it is between 0 and 1.' },
        { type: 'num', prompt: 'Three categories have percentages 45%, 30% and x%. Find x.', answer: 25, unit: '%' },
        { type: 'match', prompt: 'Match the fraction of the total with its percentage.', pairs: [['1/2', '50%'], ['1/4', '25%'], ['1/5', '20%'], ['3/4', '75%']] },
      ],
    },
    {
      id: 'mean',
      title: 'The Mean',
      rules: [
        {
          title: 'Mean of a list',
          points: ['*Mean = sum of the values ÷ number of values*.'],
          examples: ['Marks 12, 15, 9, 14: (12 + 15 + 9 + 14) ÷ 4 = 50 ÷ 4 = *12.5*'],
        },
        {
          title: 'Mean from a frequency table',
          points: ['Multiply each value by its frequency, add these products, then divide by the *total of the frequencies*.'],
          examples: ['Marks 10 (×2), 12 (×5), 15 (×3): (20 + 60 + 45) ÷ 10 = 125 ÷ 10 = *12.5*'],
          tip: 'Divide by the total of the frequencies, not by the number of different values.',
        },
        {
          title: 'Finding a missing value',
          points: ['*Sum of the values = mean × number of values*.'],
          examples: ['The mean of 4 marks must be 14 → their sum must be 56.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'Find the mean of 7, 8, 10, 11 and 14.', answer: 10 },
        { type: 'num', prompt: 'The temperatures in Byblos over 4 days were 18 °C, 21 °C, 20 °C and 17 °C. Find the mean temperature.', answer: 19, unit: '°C' },
        { type: 'num', prompt: 'Goals per match: 0 goals (3 matches), 1 goal (4 matches), 2 goals (2 matches), 3 goals (1 match). Find the mean number of goals per match.', answer: 1.1, explain: '(0×3 + 1×4 + 2×2 + 3×1) ÷ 10 = 11 ÷ 10 = 1.1.' },
        { type: 'num', prompt: 'Karim has 12, 15 and 13 on three tests. What mark does he need on the 4th test for a mean of 14?', answer: 16, explain: 'Sum needed: 14 × 4 = 56. 56 − (12 + 15 + 13) = 56 − 40 = 16.' },
        { type: 'mcq', prompt: 'Values 2 (frequency 4) and 5 (frequency 1). The mean is…', options: ['3.5', '2.6', '7', '1.4'], answer: 1, explain: '(2×4 + 5×1) ÷ 5 = 13 ÷ 5 = 2.6. Divide by the total frequency 5, not by 2.' },
        { type: 'order', prompt: 'Put the steps for the mean of a frequency table in order.', items: ['Multiply each value by its frequency', 'Add the products', 'Add the frequencies to get the total', 'Divide the sum of products by the total'] },
      ],
    },
    {
      id: 'median-mode-range',
      title: 'Median, Mode and Range',
      rules: [
        {
          title: 'Median',
          points: [
            'Put the values *in order*. The *median* is the *middle* value: half of the values are below it, half above.',
            'Odd number of values: the middle one. Even number: the *mean of the two middle values*.',
          ],
          examples: ['3, 5, 6, *8*, 8, 8, 9 → median *8*', '4, *7*, *10*, 12 → median (7 + 10) ÷ 2 = *8.5*'],
          tip: 'Always order the values first!',
        },
        {
          title: 'Mode and range',
          points: [
            'The *mode* is the value with the *highest frequency* (the most common).',
            'The *range* is *largest value − smallest value*; it shows how spread out the data are.',
          ],
          examples: ['3, 5, 6, 8, 8, 8, 9 → mode *8* · range 9 − 3 = *6*'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'Find the median of 5, 8, 3, 9, 8, 6, 8.', answer: 8, explain: 'Ordered: 3, 5, 6, 8, 8, 8, 9. The 4th value is 8.' },
        { type: 'num', prompt: 'Find the median of 11, 4, 9, 6.', answer: 7.5, explain: 'Ordered: 4, 6, 9, 11. Median = (6 + 9) ÷ 2 = 7.5.' },
        { type: 'num', prompt: 'Find the range of 15, 22, 9, 30, 18.', answer: 21 },
        { type: 'num', prompt: 'Find the mode of 2, 3, 3, 5, 7, 7, 7, 9.', answer: 7 },
        { type: 'match', prompt: 'For the data 1, 2, 4, 9, 9, match each measure with its value.', pairs: [['Mean', '5'], ['Median', '4'], ['Mode', '9'], ['Range', '8']], explain: 'Mean = 25 ÷ 5 = 5; median = middle value 4; mode = 9 (twice); range = 9 − 1 = 8.' },
        { type: 'tf', prompt: 'The median of 1, 2, 100 is 2.', answer: true, explain: 'The median is the middle value of the ordered list; one very large value does not change it.' },
      ],
    },
    {
      id: 'charts',
      title: 'Bar Charts and Pie Charts',
      rules: [
        {
          title: 'Bar chart',
          points: [
            'Each value (or category) gets a bar; the *height* of the bar is its *frequency*.',
            'Bars have the same width and are separated by gaps. Always label the axes and choose a regular scale.',
          ],
        },
        {
          title: 'Pie chart',
          points: [
            'A *pie chart* shows how a whole is shared. The whole circle (360°) is the total.',
            '*Angle of a sector = frequency ÷ total × 360°*, or *percentage × 3.6°*.',
          ],
          examples: ['30 out of 90 students → 30 ÷ 90 × 360° = *120°* · 25% → 25 × 3.6 = *90°*'],
          tip: 'Check that all the angles add up to 360°.',
        },
        {
          title: 'Which chart?',
          points: ['Use a *pie chart* to compare *parts of a whole*; use a *bar chart* to compare *sizes* of categories.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'In a survey of 90 people in Beirut, 30 prefer the sea to the mountains. What is the angle of this sector in a pie chart?', answer: 120, unit: '°' },
        { type: 'num', prompt: 'A category represents 40% of the total. What is its angle in a pie chart?', answer: 144, unit: '°' },
        { type: 'num', prompt: 'A sector of a pie chart has an angle of 72°. What percentage of the total does it represent?', answer: 20, unit: '%', explain: '72 ÷ 360 = 0.2 = 20%.' },
        { type: 'num', prompt: 'A pie chart has three sectors: 150°, 90° and x°. Find x.', answer: 120, unit: '°' },
        { type: 'num', prompt: 'A pie chart shows 60 students. The “bus” sector is 90°. How many students take the bus?', answer: 15, explain: '90° is a quarter of 360°, and a quarter of 60 is 15.' },
        { type: 'mcq', prompt: 'Which chart is best to show how a family shares its monthly budget (food, rent, transport, other)?', options: ['A pie chart', 'A bar chart of the months', 'A number line', 'A list of the values'], answer: 0 },
        { type: 'tf', prompt: 'In a bar chart, the height of each bar shows the frequency.', answer: true },
      ],
    },
  ],
};
