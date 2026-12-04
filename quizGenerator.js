function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makeNumericOptions(correct, offsets = [-3, -1, 1, 2, 4, -2, 5]) {
  const set = new Set([String(correct)]);
  const shuffled = shuffle(offsets);
  for (const off of shuffled) {
    if (set.size >= 4) break;
    const val = Number((Number(correct) + off).toFixed(2));
    set.add(String(val));
  }
  let extra = 1;
  while (set.size < 4) {
    set.add(String(Number(correct) + extra * 3));
    extra++;
  }
  return shuffle(Array.from(set));
}

const GENERATORS = [
  // YEAR 7
  {
    year: 7,
    strand: 'Number & Algebra',
    topic: 'BODMAS & Integers',
    generate: () => {
      const a = randInt(10, 25);
      const b = randInt(2, 5);
      const c = randInt(2, 6);
      const d = randInt(1, 5);
      const ans = a - b * (c + d);
      return {
        question: `Evaluate using BODMAS: ${a} − ${b} × (${c} + ${d})`,
        correctAnswer: String(ans),
        options: makeNumericOptions(ans, [-4, 4, 8, -6, 2, -2]),
        hint: 'Remember BODMAS: calculate inside the brackets first, then multiply, then subtract.',
        steps: [
          `Brackets first: ${c} + ${d} = ${c + d}`,
          `Multiply next: ${b} × ${c + d} = ${b * (c + d)}`,
          `Subtract: ${a} − ${b * (c + d)} = ${ans}`,
        ],
      };
    },
  },
  {
    year: 7,
    strand: 'Number & Algebra',
    topic: 'Two-Step Linear Equations',
    generate: () => {
      const x = randInt(2, 12);
      const a = randInt(2, 7);
      const b = randInt(3, 15);
      const rhs = a * x + b;
      return {
        question: `Solve for x: ${a}x + ${b} = ${rhs}`,
        correctAnswer: String(x),
        options: makeNumericOptions(x, [-2, -1, 1, 2, 3]),
        hint: `Subtract ${b} from both sides first, then divide by ${a}.`,
        steps: [
          `Subtract ${b} from both sides: ${a}x = ${rhs - b}`,
          `Divide both sides by ${a}: x = ${rhs - b} ÷ ${a} = ${x}`,
        ],
      };
    },
  },
  {
    year: 7,
    strand: 'Measurement & Space',
    topic: 'Area of a Triangle',
    generate: () => {
      const base = randInt(4, 16) * 2;
      const height = randInt(3, 15);
      const area = (base * height) / 2;
      return {
        question: `A triangle has a base of ${base} cm and a perpendicular height of ${height} cm. What is its area (in cm²)?`,
        correctAnswer: String(area),
        options: makeNumericOptions(area, [base, -height, area, -10, 10]),
        hint: 'Use the formula A = ½ × base × height.',
        steps: [
          `A = ½ × ${base} × ${height}`,
          `A = ${base / 2} × ${height} = ${area} cm²`,
        ],
      };
    },
  },
  {
    year: 7,
    strand: 'Statistics & Probability',
    topic: 'Mean of a Data Set',
    generate: () => {
      const mean = randInt(6, 15);
      const n1 = mean - 4;
      const n2 = mean - 1;
      const n3 = mean;
      const n4 = mean + 2;
      const n5 = mean + 3;
      const nums = shuffle([n1, n2, n3, n4, n5]);
      return {
        question: `Find the mean (average) of the following data set: ${nums.join(', ')}`,
        correctAnswer: String(mean),
        options: makeNumericOptions(mean, [-2, -1, 1, 2, 3]),
        hint: 'Add all 5 numbers together, then divide by 5.',
        steps: [
          `Sum = ${nums.join(' + ')} = ${mean * 5}`,
          `Mean = ${mean * 5} ÷ 5 = ${mean}`,
        ],
      };
    },
  },

  // YEAR 8
  {
    year: 8,
    strand: 'Number & Algebra',
    topic: 'Australian GST (10%)',
    generate: () => {
      const preGst = randInt(2, 20) * 10;
      const total = Math.round(preGst * 1.1);
      return {
        question: `An item in Perth costs $${preGst} before tax. What is the final price including 10% Australian GST?`,
        correctAnswer: `$${total}`,
        options: shuffle([`$${total}`, `$${preGst + 10}`, `$${Math.round(preGst * 1.15)}`, `$${Math.round(preGst * 0.9)}`]),
        hint: 'To add 10% GST, find 10% of the price and add it (or multiply by 1.1).',
        steps: [
          `10% of $${preGst} = $${preGst * 0.1}`,
          `Final price = $${preGst} + $${preGst * 0.1} = $${total}`,
        ],
      };
    },
  },
  {
    year: 8,
    strand: 'Number & Algebra',
    topic: 'Index Laws',
    generate: () => {
      const p1 = randInt(2, 6);
      const p2 = randInt(2, 5);
      const ans = p1 + p2;
      return {
        question: `Simplify using index laws: x^${p1} × x^${p2}`,
        correctAnswer: `x^${ans}`,
        options: shuffle([`x^${ans}`, `x^${p1 * p2}`, `x^${Math.abs(p1 - p2) || 1}`, `2x^${ans}`]),
        hint: 'When multiplying terms with the same base, add the indices: aᵐ × aⁿ = aᵐ⁺ⁿ.',
        steps: [
          `Same base x, so add the powers: ${p1} + ${p2} = ${ans}`,
          `Result: x^${ans}`,
        ],
      };
    },
  },
  {
    year: 8,
    strand: 'Measurement & Space',
    topic: 'Pythagoras’ Theorem',
    generate: () => {
      const triples = [
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
        [8, 15, 17],
        [9, 12, 15],
      ];
      const [a, b, c] = triples[randInt(0, triples.length - 1)];
      return {
        question: `A right-angled triangle has two shorter sides of ${a} cm and ${b} cm. Find the length of the hypotenuse (in cm).`,
        correctAnswer: String(c),
        options: makeNumericOptions(c, [-2, -1, 1, 2, 3]),
        hint: 'Use Pythagoras’ theorem: c² = a² + b², then take the square root.',
        steps: [
          `c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}`,
          `c = √${c * c} = ${c} cm`,
        ],
      };
    },
  },
  {
    year: 8,
    strand: 'Statistics & Probability',
    topic: 'Simple Probability',
    generate: () => {
      const red = randInt(2, 6);
      const blue = randInt(2, 6);
      const total = red + blue;
      return {
        question: `A bag contains ${red} red marbles and ${blue} blue marbles. One marble is drawn at random. What is P(red)?`,
        correctAnswer: `${red}/${total}`,
        options: shuffle([`${red}/${total}`, `${blue}/${total}`, `${red}/${blue}`, `1/${total}`]),
        hint: 'Probability = (number of red marbles) ÷ (total number of marbles).',
        steps: [
          `Total marbles = ${red} + ${blue} = ${total}`,
          `P(red) = ${red}/${total}`,
        ],
      };
    },
  },

  // YEAR 9
  {
    year: 9,
    strand: 'Number & Algebra',
    topic: 'Gradient of a Line',
    generate: () => {
      const x1 = randInt(1, 5);
      const y1 = randInt(1, 6);
      const m = randInt(-3, 5) || 2;
      const dx = randInt(2, 5);
      const x2 = x1 + dx;
      const y2 = y1 + m * dx;
      return {
        question: `Find the gradient (m) of the straight line passing through A(${x1}, ${y1}) and B(${x2}, ${y2}).`,
        correctAnswer: String(m),
        options: makeNumericOptions(m, [-2, -1, 1, 2, 3]),
        hint: 'Use the gradient formula: m = (y₂ − y₁) / (x₂ − x₁).',
        steps: [
          `m = (${y2} − ${y1}) / (${x2} − ${x1})`,
          `m = ${y2 - y1} / ${x2 - x1} = ${m}`,
        ],
      };
    },
  },
  {
    year: 9,
    strand: 'Number & Algebra',
    topic: 'Simple Interest',
    generate: () => {
      const P = randInt(2, 10) * 500;
      const r = randInt(3, 8);
      const t = randInt(2, 5);
      const I = (P * r * t) / 100;
      return {
        question: `Calculate the simple interest earned on $${P} invested at ${r}% p.a. for ${t} years.`,
        correctAnswer: `$${I}`,
        options: shuffle([`$${I}`, `$${I + 100}`, `$${Math.round(I / t)}`, `$${P + I}`]),
        hint: 'Use I = P × r × t, where r is written as a decimal (e.g. 5% = 0.05).',
        steps: [
          `I = ${P} × ${r / 100} × ${t}`,
          `I = $${I}`,
        ],
      };
    },
  },
  {
    year: 9,
    strand: 'Measurement & Space',
    topic: 'Right-Angled Trigonometry (SOH CAH TOA)',
    generate: () => {
      const hyp = randInt(4, 20) * 2;
      const opp = hyp / 2;
      return {
        question: `In a right-angled triangle, the hypotenuse is ${hyp} m and angle θ is 30°. Find the length of the side opposite θ (in m).`,
        correctAnswer: String(opp),
        options: makeNumericOptions(opp, [-3, -2, 2, 4, 6]),
        hint: 'Use sin(θ) = Opposite / Hypotenuse. Recall sin(30°) = 0.5.',
        steps: [
          `sin(30°) = Opposite / ${hyp}`,
          `Opposite = ${hyp} × sin(30°) = ${hyp} × 0.5 = ${opp} m`,
        ],
      };
    },
  },

  // YEAR 10
  {
    year: 10,
    strand: 'Number & Algebra',
    topic: 'Factorising & Solving Quadratics',
    generate: () => {
      const r1 = randInt(1, 6);
      const r2 = randInt(r1 + 1, 9);
      const b = -(r1 + r2);
      const c = r1 * r2;
      const ans = `x = ${r1}, ${r2}`;
      return {
        question: `Solve the quadratic equation: x² − ${r1 + r2}x + ${c} = 0`,
        correctAnswer: ans,
        options: shuffle([
          ans,
          `x = -${r1}, -${r2}`,
          `x = ${r1}, -${r2}`,
          `x = ${r1 + 1}, ${r2 - 1}`,
        ]),
        hint: `Find two numbers that multiply to +${c} and add to ${b}.`,
        steps: [
          `Factorise: (x − ${r1})(x − ${r2}) = 0`,
          `By the Null Factor Law: x = ${r1} or x = ${r2}`,
        ],
      };
    },
  },
  {
    year: 10,
    strand: 'Number & Algebra',
    topic: 'Simultaneous Linear Equations',
    generate: () => {
      const x = randInt(2, 7);
      const y = randInt(2, 9);
      const sum = x + y;
      const diff = x - y;
      return {
        question: `Solve simultaneously: x + y = ${sum} and x − y = ${diff}. What is the value of x?`,
        correctAnswer: String(x),
        options: makeNumericOptions(x, [-2, -1, 1, 2, 3]),
        hint: 'Add the two equations together to eliminate y.',
        steps: [
          `Add equations: (x + y) + (x − y) = ${sum} + (${diff})`,
          `2x = ${sum + diff} → x = ${x}`,
        ],
      };
    },
  },
  {
    year: 10,
    strand: 'Statistics & Probability',
    topic: 'Interquartile Range (IQR)',
    generate: () => {
      const q1 = randInt(10, 25);
      const iqr = randInt(6, 18);
      const q3 = q1 + iqr;
      return {
        question: `A data set has a 5-number summary with Q1 = ${q1}, Median = ${q1 + Math.floor(iqr / 2)}, and Q3 = ${q3}. What is the Interquartile Range (IQR)?`,
        correctAnswer: String(iqr),
        options: makeNumericOptions(iqr, [-3, -1, 2, 4, 6]),
        hint: 'IQR = Q3 − Q1.',
        steps: [
          `IQR = Q3 − Q1 = ${q3} − ${q1} = ${iqr}`,
        ],
      };
    },
  },

  // YEAR 11 ATAR
  {
    year: 11,
    strand: 'Calculus & ATAR',
    topic: 'ATAR Arithmetic Sequences',
    generate: () => {
      const a = randInt(2, 10);
      const d = randInt(3, 7);
      const n = randInt(6, 12);
      const ans = a + (n - 1) * d;
      return {
        question: `Find the ${n}th term (T_${n}) of the arithmetic sequence: ${a}, ${a + d}, ${a + 2 * d}, ...`,
        correctAnswer: String(ans),
        options: makeNumericOptions(ans, [-d, d, -2, 2, d * 2]),
        hint: 'Use the arithmetic sequence formula: Tₙ = a + (n − 1)d.',
        steps: [
          `First term a = ${a}, common difference d = ${d}, n = ${n}`,
          `T_${n} = ${a} + (${n} − 1) × ${d} = ${a} + ${(n - 1) * d} = ${ans}`,
        ],
      };
    },
  },
  {
    year: 11,
    strand: 'Calculus & ATAR',
    topic: 'ATAR Radians & Degrees',
    generate: () => {
      const pairs = [
        ['π/6', '30°'],
        ['π/4', '45°'],
        ['π/3', '60°'],
        ['π/2', '90°'],
        ['2π/3', '120°'],
        ['3π/4', '135°'],
      ];
      const [rad, deg] = pairs[randInt(0, pairs.length - 1)];
      const wrong = pairs.filter((p) => p[1] !== deg).map((p) => p[1]);
      return {
        question: `Convert ${rad} radians into degrees.`,
        correctAnswer: deg,
        options: shuffle([deg, ...shuffle(wrong).slice(0, 3)]),
        hint: 'Multiply radians by 180° / π (remember π rad = 180°).',
        steps: [
          `Replace π with 180°: ${rad} × (180° / π) = ${deg}`,
        ],
      };
    },
  },

  // YEAR 12 ATAR
  {
    year: 12,
    strand: 'Calculus & ATAR',
    topic: 'ATAR Differentiation (Power Rule)',
    generate: () => {
      const coeff = randInt(2, 6);
      const power = randInt(3, 6);
      const newCoeff = coeff * power;
      const newPower = power - 1;
      const ans = `${newCoeff}x^${newPower}`;
      return {
        question: `Differentiate f(x) = ${coeff}x^${power} with respect to x.`,
        correctAnswer: ans,
        options: shuffle([
          ans,
          `${coeff}x^${newPower}`,
          `${newCoeff}x^${power}`,
          `${coeff + power}x^${newPower}`,
        ]),
        hint: 'Apply the power rule: d/dx (a·xⁿ) = a·n·xⁿ⁻¹.',
        steps: [
          `Multiply coefficient by power: ${coeff} × ${power} = ${newCoeff}`,
          `Reduce power by 1: ${power} − 1 = ${newPower}`,
          `f'(x) = ${ans}`,
        ],
      };
    },
  },
  {
    year: 12,
    strand: 'Statistics & Probability',
    topic: 'ATAR Normal Distribution (z-score)',
    generate: () => {
      const mu = randInt(50, 75);
      const sigma = randInt(4, 10);
      const z = randInt(-2, 3) || 2;
      const x = mu + z * sigma;
      return {
        question: `A WACE exam has mean μ = ${mu} and standard deviation σ = ${sigma}. Calculate the z-score for a mark of ${x}.`,
        correctAnswer: String(z),
        options: makeNumericOptions(z, [-1, 1, 2, -2, 0.5]),
        hint: 'Use z = (x − μ) / σ.',
        steps: [
          `z = (${x} − ${mu}) / ${sigma}`,
          `z = ${x - mu} / ${sigma} = ${z}`,
        ],
      };
    },
  },
];

export function generateQuizQuestions({ year = 'all', strand = 'all', count = 6 } = {}) {
  let pool = GENERATORS.filter((g) => {
    const yearOk = year === 'all' || g.year === Number(year);
    const strandOk = strand === 'all' || g.strand === strand;
    return yearOk && strandOk;
  });

  if (pool.length === 0) {
    pool = GENERATORS;
  }

  const questions = [];
  for (let i = 0; i < count; i++) {
    const gen = pool[i % pool.length];
    const q = gen.generate();
    questions.push({
      id: `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      year: gen.year,
      strand: gen.strand,
      topic: gen.topic,
      ...q,
    });
  }
  return shuffle(questions);
}
