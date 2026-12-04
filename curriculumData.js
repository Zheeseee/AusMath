export const YEARS = [
  {
    id: 7,
    label: 'Year 7',
    subtitle: 'Foundations & Number Sense',
    color: '#10b981',
    description: 'Integers, fractions, ratios, algebraic expressions, linear equations, angles, area & volume, and data.',
  },
  {
    id: 8,
    label: 'Year 8',
    subtitle: 'Core Algebra & Geometry',
    color: '#3b82f6',
    description: 'Index laws, percentages & GST, linear graphs, Pythagoras’ theorem, congruence, circles, and probability.',
  },
  {
    id: 9,
    label: 'Year 9',
    subtitle: 'Trigonometry & Quadratics',
    color: '#8b5cf6',
    description: 'Scientific notation, expanding & factorising, gradient & midpoint, SOH CAH TOA, surface area, and bivariate data.',
  },
  {
    id: 10,
    label: 'Year 10',
    subtitle: 'Pre-Methods & Applications',
    color: '#f59e0b',
    description: 'Simultaneous equations, quadratic formula, parabolas, surds, compound interest, sine/cosine rules, and box plots.',
  },
  {
    id: 11,
    label: 'Year 11 ATAR',
    subtitle: 'Methods · Applications · Specialist',
    color: '#ec4899',
    description: 'Functions, radians & unit circle, arithmetic & geometric sequences, combinatorics, matrices, and intro calculus.',
  },
  {
    id: 12,
    label: 'Year 12 ATAR',
    subtitle: 'WACE / Senior ATAR Mastery',
    color: '#06b6d4',
    description: 'Differentiation & integration, logarithms & exponentials, normal distribution, complex numbers, and vectors.',
  },
];

export const STRANDS = [
  'Number & Algebra',
  'Measurement & Space',
  'Statistics & Probability',
  'Calculus & ATAR',
];

export const PHILOSOPHER_QUOTES = [
  {
    quote: 'Mathematics is the language with which God has written the universe.',
    author: 'Galileo Galilei',
    era: 'Philosopher & Astronomer',
  },
  {
    quote: 'Number rules the universe.',
    author: 'Pythagoras of Samos',
    era: 'Ancient Greek Philosopher',
  },
  {
    quote: 'Let no one ignorant of geometry enter here.',
    author: 'Plato',
    era: 'Inscription at the Academy',
  },
  {
    quote: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.',
    author: 'Aristotle',
    era: 'Ancient Greek Philosopher',
  },
  {
    quote: 'Reserve your right to think, for even to think wrongly is better than not to think at all.',
    author: 'Hypatia of Alexandria',
    era: 'Philosopher & Mathematician',
  },
  {
    quote: 'The impediment to action advances action. What stands in the way becomes the way.',
    author: 'Marcus Aurelius',
    era: 'Stoic Philosopher',
  },
  {
    quote: 'It is not enough to have a good mind; the main thing is to use it well.',
    author: 'René Descartes',
    era: 'Philosopher & Mathematician',
  },
  {
    quote: 'Pure mathematics is, in its way, the poetry of logical ideas.',
    author: 'Albert Einstein',
    era: 'Physicist & Thinker',
  },
  {
    quote: 'Luck is what happens when preparation meets opportunity.',
    author: 'Seneca',
    era: 'Stoic Philosopher',
  },
  {
    quote: 'Mathematics, rightly viewed, possesses not only truth, but supreme beauty.',
    author: 'Bertrand Russell',
    era: 'Philosopher & Logician',
  },
];

export const LIBRARY_TOPICS = [
  // YEAR 7
  {
    id: 'y7-integers',
    year: 7,
    strand: 'Number & Algebra',
    title: 'Integers & Order of Operations (BODMAS)',
    summary: 'Operate with positive and negative integers and apply BODMAS to evaluate multi-step expressions.',
    formulas: [
      'B – Brackets, O – Orders (powers/roots), D/M – Division & Multiplication (left to right), A/S – Addition & Subtraction',
      '(+) × (−) = (−)   |   (−) × (−) = (+)',
    ],
    example: {
      problem: 'Evaluate: 18 − 3 × (4 + 2) + (−5)',
      steps: [
        'Brackets first: 4 + 2 = 6',
        'Multiplication next: 3 × 6 = 18',
        'Left to right: 18 − 18 + (−5) = 0 − 5 = −5',
      ],
      answer: '−5',
    },
  },
  {
    id: 'y7-algebra-intro',
    year: 7,
    strand: 'Number & Algebra',
    title: 'Algebraic Expressions & Two-Step Equations',
    summary: 'Simplify like terms, substitute values into formulas, and solve linear equations using inverse operations.',
    formulas: [
      'Collect like terms: 3x + 5x = 8x',
      'Backtracking / Inverse operations: undo +/− before ×/÷',
    ],
    example: {
      problem: 'Solve 4x − 7 = 21',
      steps: [
        'Add 7 to both sides: 4x = 28',
        'Divide both sides by 4: x = 28 ÷ 4 = 7',
      ],
      answer: 'x = 7',
    },
  },
  {
    id: 'y7-angles-area',
    year: 7,
    strand: 'Measurement & Space',
    title: 'Angles, Triangles & Area of 2D Shapes',
    summary: 'Find unknown angles in triangles and calculate areas of rectangles, triangles, and parallelograms.',
    formulas: [
      'Angles on a straight line = 180°',
      'Angle sum of a triangle = 180°',
      'Area of triangle = ½ × base × height',
    ],
    example: {
      problem: 'Find the area of a triangle with base 12 cm and perpendicular height 7 cm.',
      steps: ['Use A = ½ × b × h', 'A = 0.5 × 12 × 7 = 42 cm²'],
      answer: '42 cm²',
    },
  },
  {
    id: 'y7-stats',
    year: 7,
    strand: 'Statistics & Probability',
    title: 'Mean, Median, Mode & Range',
    summary: 'Summarise numerical data sets using measures of centre and spread.',
    formulas: [
      'Mean = (Sum of all values) ÷ (Number of values)',
      'Median = Middle value when ordered',
      'Range = Maximum − Minimum',
    ],
    example: {
      problem: 'Find the mean and median of: 4, 7, 9, 10, 15',
      steps: [
        'Mean = (4 + 7 + 9 + 10 + 15) ÷ 5 = 45 ÷ 5 = 9',
        'Middle (3rd) value is 9',
      ],
      answer: 'Mean = 9, Median = 9',
    },
  },

  // YEAR 8
  {
    id: 'y8-index-laws',
    year: 8,
    strand: 'Number & Algebra',
    title: 'Index Laws',
    summary: 'Simplify products, quotients, and powers of terms with the same base.',
    formulas: ['aᵐ × aⁿ = aᵐ⁺ⁿ', 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ', '(aᵐ)ⁿ = aᵐⁿ', 'a⁰ = 1  (a ≠ 0)'],
    example: {
      problem: 'Simplify (2x³)² × x⁴',
      steps: ['(2x³)² = 4x⁶', '4x⁶ × x⁴ = 4x¹⁰'],
      answer: '4x¹⁰',
    },
  },
  {
    id: 'y8-percentages-gst',
    year: 8,
    strand: 'Number & Algebra',
    title: 'Percentages & Australian GST (10%)',
    summary: 'Calculate percentage increase/decrease, discounts, and 10% Australian GST.',
    formulas: [
      'Price including 10% GST = Pre-GST price × 1.1',
      'Pre-GST price = GST-inclusive price ÷ 1.1',
    ],
    example: {
      problem: 'A jacket costs $80 before GST. Find the final price including 10% GST.',
      steps: ['$80 × 1.1 = $88'],
      answer: '$88',
    },
  },
  {
    id: 'y8-pythagoras',
    year: 8,
    strand: 'Measurement & Space',
    title: 'Pythagoras’ Theorem & Circles',
    summary: 'Find unknown side lengths in right-angled triangles, and calculate circumference and area of circles.',
    formulas: ['a² + b² = c²', 'C = 2πr = πd', 'A = πr²'],
    example: {
      problem: 'Find the hypotenuse of a right triangle with legs 6 cm and 8 cm.',
      steps: ['c² = 6² + 8² = 100', 'c = √100 = 10 cm'],
      answer: '10 cm',
    },
  },

  // YEAR 9
  {
    id: 'y9-linear-coord',
    year: 9,
    strand: 'Number & Algebra',
    title: 'Linear Relations: Gradient, Midpoint & Distance',
    summary: 'Analyse straight lines on the Cartesian plane using y = mx + c.',
    formulas: [
      'Gradient: m = (y₂ − y₁) / (x₂ − x₁)',
      'Midpoint: M = ((x₁ + x₂)/2, (y₁ + y₂)/2)',
      'Distance: d = √((x₂ − x₁)² + (y₂ − y₁)²)',
    ],
    example: {
      problem: 'Find the gradient of the line joining A(1, 3) and B(5, 11).',
      steps: ['m = (11 − 3) / (5 − 1) = 8 / 4 = 2'],
      answer: 'm = 2',
    },
  },
  {
    id: 'y9-trig',
    year: 9,
    strand: 'Measurement & Space',
    title: 'Right-Angled Trigonometry (SOH CAH TOA)',
    summary: 'Use sine, cosine, and tangent ratios to find unknown sides and angles.',
    formulas: [
      'sin(θ) = Opposite / Hypotenuse',
      'cos(θ) = Adjacent / Hypotenuse',
      'tan(θ) = Opposite / Adjacent',
    ],
    example: {
      problem: 'In a right triangle, θ = 30° and hypotenuse = 14 cm. Find the opposite side.',
      steps: ['Opp = 14 × sin(30°) = 14 × 0.5 = 7 cm'],
      answer: '7 cm',
    },
  },

  // YEAR 10
  {
    id: 'y10-quadratics',
    year: 10,
    strand: 'Number & Algebra',
    title: 'Quadratic Equations & The Quadratic Formula',
    summary: 'Factorise quadratics and apply the quadratic formula and discriminant.',
    formulas: [
      'x = (−b ± √(b² − 4ac)) / (2a)',
      'Discriminant: Δ = b² − 4ac',
    ],
    example: {
      problem: 'Solve x² − 5x + 6 = 0',
      steps: ['Factorise: (x − 2)(x − 3) = 0', 'x = 2 or x = 3'],
      answer: 'x = 2, 3',
    },
  },
  {
    id: 'y10-non-right-trig',
    year: 10,
    strand: 'Measurement & Space',
    title: 'Sine Rule, Cosine Rule & Bearings',
    summary: 'Solve non-right-angled triangles and navigation problems.',
    formulas: [
      'Sine Rule: a / sin(A) = b / sin(B)',
      'Cosine Rule: c² = a² + b² − 2ab·cos(C)',
      'Area: A = ½ab·sin(C)',
    ],
    example: {
      problem: 'Find the area of a triangle with sides 8 cm, 10 cm, and included angle 30°.',
      steps: ['A = ½ × 8 × 10 × sin(30°) = 20 cm²'],
      answer: '20 cm²',
    },
  },

  // YEAR 11 ATAR
  {
    id: 'y11-atar-sequences',
    year: 11,
    strand: 'Calculus & ATAR',
    title: 'ATAR Year 11: Arithmetic & Geometric Sequences',
    summary: 'Model linear and exponential sequences (ATAR Methods & Applications).',
    formulas: [
      'Arithmetic nth term: Tₙ = a + (n − 1)d',
      'Geometric nth term: Tₙ = a · rⁿ⁻¹',
      'Sum to infinity (|r| < 1): S∞ = a / (1 − r)',
    ],
    example: {
      problem: 'Find the 10th term of the arithmetic sequence 3, 7, 11, 15, ...',
      steps: ['a = 3, d = 4, n = 10', 'T₁₀ = 3 + (10 − 1) × 4 = 3 + 36 = 39'],
      answer: '39',
    },
  },
  {
    id: 'y11-atar-radians',
    year: 11,
    strand: 'Calculus & ATAR',
    title: 'ATAR Year 11: Radians, Arc Length & Unit Circle',
    summary: 'Convert between degrees and radians and compute exact trigonometric values.',
    formulas: [
      'π radians = 180°',
      'Arc length: l = rθ  (θ in radians)',
      'Sector area: A = ½r²θ',
    ],
    example: {
      problem: 'Convert 120° into exact radians.',
      steps: ['120° × (π / 180°) = 2π / 3 radians'],
      answer: '2π/3 rad',
    },
  },

  // YEAR 12 ATAR
  {
    id: 'y12-atar-calculus',
    year: 12,
    strand: 'Calculus & ATAR',
    title: 'ATAR Year 12: Differentiation & Integration Rules',
    summary: 'Find derivatives, stationary points, and areas under curves (ATAR Methods & Specialist).',
    formulas: [
      'Power rule: d/dx (xⁿ) = n·xⁿ⁻¹',
      'Chain rule: dy/dx = (dy/du) · (du/dx)',
      'Integral: ∫ xⁿ dx = xⁿ⁺¹ / (n + 1) + C  (n ≠ −1)',
    ],
    example: {
      problem: 'Differentiate f(x) = 3x⁴ − 5x² + 7',
      steps: [
        'd/dx(3x⁴) = 12x³',
        'd/dx(−5x²) = −10x',
        'd/dx(7) = 0',
      ],
      answer: "f'(x) = 12x³ − 10x",
    },
  },
  {
    id: 'y12-atar-logs-normal',
    year: 12,
    strand: 'Calculus & ATAR',
    title: 'ATAR Year 12: Logarithms & Normal Distribution',
    summary: 'Solve exponential equations with logs and calculate z-scores for normal distributions.',
    formulas: [
      'logₐ(xy) = logₐ(x) + logₐ(y)',
      'logₐ(xⁿ) = n · logₐ(x)',
      'Standard z-score: z = (x − μ) / σ',
    ],
    example: {
      problem: 'A test has mean μ = 70 and σ = 8. Find the z-score for a mark of 86.',
      steps: ['z = (86 − 70) / 8 = 16 / 8 = 2.0'],
      answer: 'z = 2.0',
    },
  },
];

export const FLASHCARDS = [
  { id: 'fc1', year: 7, topic: 'BODMAS', front: 'What does BODMAS stand for?', back: 'Brackets, Orders (powers/roots), Division & Multiplication (left to right), Addition & Subtraction (left to right).' },
  { id: 'fc2', year: 7, topic: 'Geometry', front: 'What is the angle sum of any triangle?', back: '180°' },
  { id: 'fc3', year: 8, topic: 'Australian GST', front: 'How do you quickly add 10% Australian GST to a price?', back: 'Multiply the pre-GST price by 1.1 (or find 10% and add it).' },
  { id: 'fc4', year: 8, topic: 'Pythagoras', front: 'State Pythagoras’ Theorem for a right-angled triangle.', back: 'a² + b² = c², where c is the hypotenuse (longest side opposite the right angle).' },
  { id: 'fc5', year: 8, topic: 'Index Laws', front: 'What is a⁰ equal to (for any a ≠ 0)?', back: '1' },
  { id: 'fc6', year: 9, topic: 'Linear Graphs', front: 'What is the gradient formula between (x₁, y₁) and (x₂, y₂)?', back: 'm = (y₂ − y₁) / (x₂ − x₁)' },
  { id: 'fc7', year: 9, topic: 'Trigonometry', front: 'What does SOH CAH TOA stand for?', back: 'sin(θ) = Opp/Hyp,  cos(θ) = Adj/Hyp,  tan(θ) = Opp/Adj' },
  { id: 'fc8', year: 10, topic: 'Quadratics', front: 'Write the Quadratic Formula for ax² + bx + c = 0.', back: 'x = (−b ± √(b² − 4ac)) / (2a)' },
  { id: 'fc9', year: 10, topic: 'Statistics', front: 'How do you calculate the Interquartile Range (IQR)?', back: 'IQR = Q3 − Q1' },
  { id: 'fc10', year: 11, topic: 'ATAR Sequences', front: 'What is the nth term formula for an arithmetic sequence?', back: 'Tₙ = a + (n − 1)d' },
  { id: 'fc11', year: 11, topic: 'ATAR Radians', front: 'How many degrees is π/3 radians?', back: '60°  (since π rad = 180°)' },
  { id: 'fc12', year: 12, topic: 'ATAR Calculus', front: 'What is the derivative of f(x) = xⁿ?', back: "f'(x) = n·xⁿ⁻¹  (Power Rule)" },
  { id: 'fc13', year: 12, topic: 'ATAR Calculus', front: 'What is the derivative of eˣ and ln(x)?', back: 'd/dx(eˣ) = eˣ   and   d/dx(ln x) = 1/x' },
  { id: 'fc14', year: 12, topic: 'ATAR Statistics', front: 'Write the z-score formula for a Normal Distribution.', back: 'z = (x − μ) / σ' },
];
