import type { Unit } from '../types';

export const g9MathThales: Unit = {
  id: 'g9-math-thales',
  grade: 9,
  subject: 'math',
  title: "Thales' Theorem and Similar Triangles",
  summary: "Thales' theorem, calculating lengths in both configurations, the converse, similar triangles, and enlargement and reduction with a scale factor.",
  lessons: [
    {
      id: 'thales',
      title: "Thales' Theorem",
      rules: [
        {
          title: 'The configuration',
          points: [
            'In a triangle ABC, M is a point of [AB] and N is a point of [AC].',
            'If *(MN) ∥ (BC)*, the small triangle AMN is a "copy" of the big triangle ABC, with all its sides multiplied by the same number.',
          ],
          figure: 'g9-math-thales',
        },
        {
          title: "Thales' theorem",
          points: [
            'If M ∈ (AB), N ∈ (AC) and *(MN) ∥ (BC)*, then *AM/AB = AN/AC = MN/BC*.',
            'Each ratio compares a side of the small triangle with the *matching* side of the big triangle.',
          ],
          examples: ['AM = 4, AB = 10, AN = 6: 4/10 = 6/AC → AC = 6 × 10 ÷ 4 = *15*.'],
          tip: 'Keep the small triangle on top of every fraction and the big triangle underneath. Do not mix MB into these ratios.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'In the figure, (MN) ∥ (BC). Which equality is correct?', figure: 'g9-math-thales', options: ['AM/AB = AN/AC = MN/BC', 'AM/MB = AN/AC = MN/BC', 'AB/AM = AN/AC = BC/MN', 'AM/AB = AC/AN = MN/BC'], answer: 0 },
        { type: 'num', prompt: 'In the figure, (MN) ∥ (BC), AM = 4 cm, AB = 10 cm and AN = 6 cm. Find AC.', figure: 'g9-math-thales', answer: 15, unit: 'cm', explain: '4/10 = 6/AC, so AC = 6 × 10 ÷ 4 = 15 cm.' },
        { type: 'num', prompt: 'In the figure, (MN) ∥ (BC), AM = 4 cm, AB = 10 cm and MN = 8 cm. Find BC.', figure: 'g9-math-thales', answer: 20, unit: 'cm', explain: '4/10 = 8/BC, so BC = 8 × 10 ÷ 4 = 20 cm.' },
        { type: 'num', prompt: 'In the figure, (MN) ∥ (BC), AM = 2 cm, AB = 5 cm and BC = 12 cm. Find MN.', figure: 'g9-math-thales', answer: 4.8, unit: 'cm', explain: '2/5 = MN/12, so MN = 12 × 2 ÷ 5 = 4.8 cm.' },
        { type: 'fill', prompt: 'In the figure, (MN) ∥ (BC). Complete: AM/AB = AN/AC = ___', figure: 'g9-math-thales', answers: ['MN/BC', 'MN / BC'] },
        { type: 'tf', prompt: "To use Thales' theorem, the two lines (MN) and (BC) must be parallel.", answer: true },
      ],
    },
    {
      id: 'calculating-lengths',
      title: "Calculating Lengths with Thales' Theorem",
      rules: [
        {
          title: 'Two configurations',
          points: [
            '*Triangle* configuration: M and N are on the sides [AB] and [AC].',
            '*Butterfly* (crossed) configuration: the lines (BM) and (CN) cross at A, with M and N on the other side of A. If (MN) ∥ (BC), the same equality holds: *AM/AB = AN/AC = MN/BC*.',
          ],
        },
        {
          title: 'Method',
          points: [
            '1. Check that the lines are *parallel* and name the matching sides.',
            '2. Write the three ratios, replace the known lengths.',
            '3. Use the *cross product* (rule of three) on two ratios that contain only one unknown.',
          ],
          examples: ['AM = 6, MB = 3, so AB = 9. With AN = 4: 6/9 = 4/AC → AC = *6*, and NC = 6 − 4 = *2*.'],
          tip: 'If you are given MB, first add to get AB = AM + MB.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'M ∈ [AB], N ∈ [AC], (MN) ∥ (BC). AM = 6 cm, MB = 3 cm and AN = 4 cm. Find AC.', answer: 6, unit: 'cm', explain: 'AB = 6 + 3 = 9; 6/9 = 4/AC, so AC = 4 × 9 ÷ 6 = 6 cm.' },
        { type: 'num', prompt: 'Same triangle: AM = 6 cm, MB = 3 cm, AN = 4 cm. Find NC.', answer: 2, unit: 'cm', explain: 'AC = 6 cm, so NC = 6 − 4 = 2 cm.' },
        { type: 'num', prompt: 'The lines (BM) and (CN) cross at A, and (MN) ∥ (BC). AM = 3 cm, AB = 9 cm and BC = 12 cm. Find MN.', answer: 4, unit: 'cm', explain: 'Butterfly configuration: 3/9 = MN/12, so MN = 4 cm.' },
        { type: 'num', prompt: 'The lines (BM) and (CN) cross at A, and (MN) ∥ (BC). AM = 5 cm, AB = 7.5 cm and AN = 4 cm. Find AC.', answer: 6, unit: 'cm', explain: '5/7.5 = 4/AC, so AC = 4 × 7.5 ÷ 5 = 6 cm.' },
        { type: 'mcq', prompt: 'Karim writes AM/MB = MN/BC. What is wrong?', options: ['Nothing, it is correct', 'He must use AB, not MB, in the first ratio', 'He must use AC instead of BC', 'Thales only works with right triangles'], answer: 1 },
        { type: 'order', prompt: 'Put the steps for calculating a length with Thales in order.', items: ['Check that the two lines are parallel', 'Write the three equal ratios', 'Replace the known lengths', 'Use the cross product to find the unknown'] },
      ],
    },
    {
      id: 'converse',
      title: "The Converse of Thales' Theorem",
      rules: [
        {
          title: 'The converse',
          points: [
            'If A, M, B and A, N, C are aligned *in the same order*, and *AM/AB = AN/AC*, then *(MN) ∥ (BC)*.',
            'We use it to *prove* that two lines are parallel.',
          ],
          examples: ['AM = 3, AB = 7.5, AN = 4, AC = 10: 3/7.5 = 0.4 and 4/10 = 0.4. Equal → *(MN) ∥ (BC)*.'],
        },
        {
          title: 'Not parallel',
          points: ['If *AM/AB ≠ AN/AC*, then (MN) and (BC) are *not* parallel (this uses the theorem itself).'],
          examples: ['AM = 5, AB = 8, AN = 6, AC = 9: 5/8 = 0.625 but 6/9 ≈ 0.667 → *not parallel*.'],
          tip: 'Calculate the two ratios separately, or compare the cross products AM × AC and AN × AB.',
        },
      ],
      questions: [
        { type: 'mcq', prompt: 'M ∈ [AB], N ∈ [AC]. AM = 3, AB = 7.5, AN = 4, AC = 10. Are (MN) and (BC) parallel?', options: ['Yes', 'No'], answer: 0, explain: '3/7.5 = 0.4 and 4/10 = 0.4.' },
        { type: 'mcq', prompt: 'M ∈ [AB], N ∈ [AC]. AM = 5, AB = 8, AN = 6, AC = 9. Are (MN) and (BC) parallel?', options: ['Yes', 'No'], answer: 1, explain: '5/8 = 0.625 but 6/9 ≈ 0.667: the ratios are different.' },
        { type: 'sort', prompt: 'M ∈ [AB], N ∈ [AC]. Is (MN) parallel to (BC)?', groups: ['Parallel', 'Not parallel'], items: [['AM = 2, AB = 6, AN = 3, AC = 9', 0], ['AM = 4, AB = 5, AN = 8, AC = 10', 0], ['AM = 1.5, AB = 4.5, AN = 2, AC = 6', 0], ['AM = 3, AB = 5, AN = 4, AC = 6', 1], ['AM = 2, AB = 7, AN = 3, AC = 10', 1]] },
        { type: 'num', prompt: 'M ∈ [AB], N ∈ [AC], AM = 6, AB = 15 and AC = 10. What must AN be so that (MN) ∥ (BC)?', answer: 4, explain: '6/15 = AN/10, so AN = 4.' },
        { type: 'match', prompt: 'Match each situation with the tool to use.', pairs: [['Lines are parallel; find a length', "Thales' theorem"], ['Ratios are equal; prove lines are parallel', 'The converse'], ['Ratios are different', 'The lines are not parallel']] },
        { type: 'tf', prompt: 'For the converse, the points A, M, B and A, N, C must be in the same order.', answer: true },
      ],
    },
    {
      id: 'similar-triangles',
      title: 'Similar Triangles',
      rules: [
        {
          title: 'Definition',
          points: [
            'Two triangles are *similar* when their angles are equal two by two.',
            'Then their matching sides are *proportional*: each side of one triangle = *k* × the matching side of the other. k is the *ratio* of similarity.',
          ],
          examples: ['Triangle 3, 4, 5 and triangle 6, 8, 10: 6/3 = 8/4 = 10/5 = *2*. They are similar with k = 2.'],
        },
        {
          title: 'Proving two triangles are similar',
          points: [
            'It is enough to show that *two angles* of one triangle equal two angles of the other (the third angles are then equal too).',
            'Or show that the three pairs of sides have the *same ratio*.',
          ],
          examples: ['Angles 50° and 60° in one triangle; 60° and 70° in another. Third angles: 70° and 50° → *similar*.'],
          tip: 'Match the sides opposite equal angles: shortest with shortest, longest with longest.',
        },
      ],
      questions: [
        { type: 'num', prompt: 'Triangle ABC has sides 3 cm, 4 cm and 5 cm. Triangle DEF is similar to it and its longest side is 15 cm. Find the ratio k (DEF compared with ABC).', answer: 3, explain: '15 ÷ 5 = 3.' },
        { type: 'num', prompt: 'Same triangles (3, 4, 5 and DEF with longest side 15 cm). Find the shortest side of DEF.', answer: 9, unit: 'cm', explain: '3 × 3 = 9 cm.' },
        { type: 'mcq', prompt: 'Triangle 1 has angles 40° and 75°. Triangle 2 has angles 75° and 65°. These triangles are…', options: ['similar', 'not similar', 'impossible to compare'], answer: 0, explain: 'The third angle of triangle 1 is 180 − 40 − 75 = 65°, so both have 40°, 75° and 65°.' },
        { type: 'tf', prompt: 'All equilateral triangles are similar.', answer: true, explain: 'They all have three angles of 60°.' },
        { type: 'tf', prompt: 'All right triangles are similar.', answer: false, explain: 'Only one angle (90°) is sure to be equal; the other angles can be different.' },
        { type: 'mcq', prompt: 'Which triangle is similar to the triangle with sides 4, 6, 8?', options: ['6, 9, 12', '5, 7, 9', '8, 10, 12', '4, 6, 10'], answer: 0, explain: '6/4 = 9/6 = 12/8 = 1.5.' },
      ],
    },
    {
      id: 'enlargement',
      title: 'Enlargement, Reduction and Scale Factor',
      rules: [
        {
          title: 'Scale factor k',
          points: [
            'Multiplying all the lengths of a figure by the same number k gives a figure of the same shape.',
            '*k > 1*: an *enlargement*. *0 < k < 1*: a *reduction*. k = 1: same size.',
            'The *angles* do not change.',
          ],
          examples: ['A rectangle 3 cm × 5 cm enlarged with k = 2 becomes *6 cm × 10 cm*.'],
        },
        {
          title: 'Areas and volumes',
          points: ['Lengths are multiplied by *k*, areas by *k²* and volumes by *k³*.'],
          examples: ['k = 3 and area 10 cm² → new area 10 × 9 = *90 cm²*.', 'k = 2 for a cube → its volume is multiplied by *8*.'],
          tip: 'Doubling the sides does not double the area: it multiplies it by 4.',
        },
        {
          title: 'Scales on maps and models',
          points: ['A scale of *1 : 50 000* means 1 cm on the map is 50 000 cm = 500 m in reality. It is a reduction with k = 1/50 000.'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Enlargement or reduction?', groups: ['Enlargement', 'Reduction'], items: [['k = 2', 0], ['k = 0.5', 1], ['k = 3/2', 0], ['k = 1/3', 1], ['k = 1.2', 0], ['k = 0.9', 1]] },
        { type: 'num', prompt: 'A rectangle 3 cm × 5 cm is enlarged with scale factor 2. What is the area of the new rectangle?', answer: 60, unit: 'cm²', explain: 'New sides 6 cm and 10 cm: 6 × 10 = 60 cm² (= 15 × 4).' },
        { type: 'num', prompt: 'A figure of area 10 cm² is enlarged with k = 3. What is its new area?', answer: 90, unit: 'cm²' },
        { type: 'num', prompt: 'A model car is made at the scale 1 : 20. The model is 21 cm long. How long is the real car?', answer: 420, unit: 'cm' },
        { type: 'num', prompt: 'On a map of Lebanon at the scale 1 : 50 000, Lina measures 4 cm between two villages. What is the real distance?', answer: 2, unit: 'km', explain: '4 × 50 000 = 200 000 cm = 2 000 m = 2 km.' },
        { type: 'mcq', prompt: 'A cube is enlarged with scale factor 2. Its volume is multiplied by…', options: ['2', '4', '6', '8'], answer: 3, explain: 'Volumes are multiplied by k³ = 2³ = 8.' },
        { type: 'tf', prompt: 'In a reduction, the angles of the figure become smaller.', answer: false, explain: 'Angles never change in an enlargement or a reduction.' },
      ],
    },
  ],
};
