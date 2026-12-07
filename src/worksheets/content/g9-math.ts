import type { Unit } from '../types';

export const g9Math: Unit = {
  id: 'g9-math-functions-systems',
  grade: 9,
  subject: 'math',
  title: 'Linear Functions and Systems of Equations',
  summary: 'Functions and images, linear and affine functions, slope from two points, and solving systems by substitution and by elimination.',
  lessons: [
    {
      id: 'functions',
      title: 'Functions, Images and Antecedents',
      rules: [
        {
          title: 'Vocabulary',
          points: ['A *function* f associates to each number x *one* number f(x).', 'f(x) is the *image* of x. If f(a) = b, then a is an *antecedent* (pre-image) of b.'],
          examples: ['f(x) = 2x − 1: the image of 3 is f(3) = *5*; an antecedent of 9 is *5* (since 2 × 5 − 1 = 9).'],
        },
        {
          title: 'Reading a graph',
          points: ['The point (a ; b) is on the graph of f exactly when *f(a) = b*.', 'Image: start on the x-axis, go to the curve, read on the y-axis. Antecedent: the opposite way.'],
          tip: 'A number has only one image, but it may have several antecedents (or none).',
        },
      ],
      questions: [
        { type: 'num', prompt: 'f(x) = 3x + 2. Find f(4).', answer: 14 },
        { type: 'num', prompt: 'f(x) = x² − 5. Find f(−3).', answer: 4 },
        { type: 'num', prompt: 'g(x) = 4x − 7. Find the antecedent of 13.', answer: 5 },
        { type: 'mcq', prompt: 'f(x) = 2x + 1. Is the point A(3 ; 7) on the graph of f?', options: ['Yes', 'No'], answer: 0, explain: 'f(3) = 2 × 3 + 1 = 7 ✔' },
        { type: 'mcq', prompt: 'f(x) = 5 − x. Is the point B(2 ; 4) on the graph of f?', options: ['Yes', 'No'], answer: 1, explain: 'f(2) = 3, not 4.' },
        { type: 'tf', prompt: 'A number can have two different images by the same function.', answer: false },
      ],
    },
    {
      id: 'linear-affine',
      title: 'Linear and Affine Functions',
      rules: [
        {
          title: 'Definitions',
          points: ['A *linear* function has the form *f(x) = ax*. Its graph is a straight line *through the origin*.', 'An *affine* function has the form *f(x) = ax + b*. Its graph is a straight line that cuts the y-axis at *b*.'],
        },
        {
          title: 'Slope and y-intercept',
          points: ['*a* is the *slope* (gradient, rate of change): when x increases by 1, f(x) changes by a.', '*b* is the *y-intercept*: f(0) = b.', 'a > 0: the line goes *up*; a < 0: it goes *down*; a = 0: it is *horizontal*.'],
          examples: ['f(x) = −2x + 5: slope *−2* (decreasing), y-intercept *5*.'],
        },
      ],
      questions: [
        { type: 'sort', prompt: 'Linear, affine (not linear), or neither?', groups: ['Linear', 'Affine, not linear', 'Neither'], items: [['f(x) = 4x', 0], ['f(x) = 3x − 2', 1], ['f(x) = x²', 2], ['f(x) = −x', 0], ['f(x) = 7', 1], ['f(x) = 1/x', 2]] },
        { type: 'num', prompt: 'f(x) = −3x + 8. What is the slope?', answer: -3 },
        { type: 'num', prompt: 'f(x) = 5x − 6. What is the y-intercept?', answer: -6 },
        { type: 'mcq', prompt: 'The line of f(x) = −x + 2…', options: ['goes up', 'goes down', 'is horizontal', 'is vertical'], answer: 1 },
        { type: 'tf', prompt: 'The graph of every linear function passes through the origin.', answer: true },
        { type: 'mcq', prompt: 'A taxi charges 50 000 LBP to start plus 20 000 LBP per km. The price for x km is…', options: ['f(x) = 70 000x', 'f(x) = 20 000x + 50 000', 'f(x) = 50 000x + 20 000', 'f(x) = 20 000x'], answer: 1 },
      ],
    },
    {
      id: 'slope-two-points',
      title: 'Finding the Equation of a Line',
      rules: [
        {
          title: 'Slope from two points',
          points: ['For two points A(x₁ ; y₁) and B(x₂ ; y₂) on the line: *a = (y₂ − y₁) / (x₂ − x₁)*.'],
          examples: ['A(1 ; 3), B(4 ; 9): a = (9 − 3)/(4 − 1) = *2*'],
        },
        {
          title: 'Finding b',
          points: ['Substitute one point into y = ax + b and solve for b.'],
          examples: ['With a = 2 and A(1 ; 3): 3 = 2 × 1 + b → *b = 1*. The line is *y = 2x + 1*.'],
          tip: 'Check your equation with the second point: 2 × 4 + 1 = 9 ✔',
        },
        {
          title: 'Parallel lines',
          points: ['Two lines are *parallel* when they have the *same slope*.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'Find the slope of the line through A(0 ; 1) and B(2 ; 7).', answer: 3 },
        { type: 'num', prompt: 'Find the slope of the line through A(1 ; 5) and B(3 ; 1).', answer: -2 },
        { type: 'num', prompt: 'A line has slope 4 and passes through (1 ; 6). Find b in y = 4x + b.', answer: 2 },
        { type: 'mcq', prompt: 'Which line is parallel to y = 3x − 1?', options: ['y = −3x + 1', 'y = 3x + 5', 'y = x/3', 'y = −x/3'], answer: 1 },
        { type: 'mcq', prompt: 'The line through (0 ; 2) and (1 ; 5) has the equation…', options: ['y = 3x + 2', 'y = 2x + 3', 'y = 5x', 'y = 3x − 2'], answer: 0 },
        { type: 'num', prompt: 'Find the slope of the line through (−1 ; 4) and (3 ; 4).', answer: 0 },
      ],
    },
    {
      id: 'substitution',
      title: 'Systems of Equations: Substitution',
      rules: [
        {
          title: 'What is a system?',
          points: ['A *system* of two equations with two unknowns x and y. A *solution* is a pair (x ; y) that satisfies *both* equations.', 'Graphically, it is the *intersection point* of the two lines.'],
        },
        {
          title: 'Substitution method',
          points: ['1. From one equation, express one unknown in terms of the other (y = … or x = …).', '2. *Substitute* it into the other equation and solve.', '3. Find the second unknown, then *check* in both equations.'],
          examples: ['{ y = 2x ; x + y = 9 } → x + 2x = 9 → x = 3, y = 6. Solution *(3 ; 6)*.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'Solve { y = x + 2 ; 2x + y = 11 }. What is x?', answer: 3 },
        { type: 'num', prompt: 'Same system { y = x + 2 ; 2x + y = 11 }. What is y?', answer: 5 },
        { type: 'num', prompt: 'Solve { x = 2y ; x + 3y = 15 }. What is y?', answer: 3 },
        { type: 'mcq', prompt: 'Is (2 ; 1) a solution of { x + y = 3 ; x − y = 1 }?', options: ['Yes', 'No'], answer: 0 },
        { type: 'mcq', prompt: 'Is (1 ; 4) a solution of { 2x + y = 6 ; x + y = 4 }?', options: ['Yes', 'No'], answer: 1, explain: '1 + 4 = 5, not 4.' },
        { type: 'tf', prompt: 'Graphically, the solution of a system is the intersection point of the two lines.', answer: true },
      ],
    },
    {
      id: 'elimination',
      title: 'Systems of Equations: Elimination and Problems',
      rules: [
        {
          title: 'Elimination (combination) method',
          points: ['Multiply the equations so that one unknown has *opposite* (or equal) coefficients.', '*Add* (or subtract) the equations to eliminate it, then solve.'],
          examples: ['{ x + y = 10 ; x − y = 4 }: add → 2x = 14 → x = 7, then y = 3.'],
        },
        {
          title: 'Word problems',
          points: ['Choose two unknowns, write *two* equations from the text, solve, then answer in a sentence.'],
          examples: ['2 pens and 3 notebooks cost 13 $; 1 pen and 1 notebook cost 5 $ → { 2x + 3y = 13 ; x + y = 5 } → x = 2, y = 3.'],
        },
      ],
      questions: [
        { type: 'num', prompt: 'Solve { x + y = 12 ; x − y = 2 }. What is x?', answer: 7 },
        { type: 'num', prompt: 'Solve { 3x + 2y = 16 ; x − 2y = 0 }. What is x?', answer: 4 },
        { type: 'num', prompt: 'Same system { 3x + 2y = 16 ; x − 2y = 0 }. What is y?', answer: 2 },
        { type: 'num', prompt: 'The sum of two numbers is 30 and their difference is 8. What is the larger number?', answer: 19 },
        { type: 'num', prompt: 'In a farm there are chickens and rabbits: 20 heads and 56 legs. How many rabbits?', answer: 8 },
        { type: 'order', prompt: 'Put the steps of the elimination method in order.', items: ['Make the coefficients of one unknown opposite', 'Add the equations', 'Solve for the remaining unknown', 'Substitute to find the other unknown', 'Check in both equations'] },
      ],
    },
  ],
};
