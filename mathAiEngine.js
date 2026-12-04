import { LIBRARY_TOPICS } from '../data/curriculumData';

function safeEvalArithmetic(expr) {
  const cleaned = expr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/\^/g, '**')
    .replace(/sqrt\(([^)]+)\)/gi, 'Math.sqrt($1)')
    .replace(/pi/gi, 'Math.PI');
  if (!/^[0-9+\-*/().\sMathsqrtPI,]+$/.test(cleaned)) return null;
  try {
    // eslint-disable-next-line no-new-func
    const val = Function(`"use strict"; return (${cleaned})`)();
    if (typeof val === 'number' && Number.isFinite(val)) {
      return Number(val.toFixed(6));
    }
  } catch {
    return null;
  }
  return null;
}

function solveLinear(input) {
  // Matches forms like: 3x + 5 = 20, -2x - 4 = 10, x + 7 = 12
  const m = input
    .replace(/\s+/g, '')
    .replace(/−/g, '-')
    .match(/([+-]?\d*\.?\d*)x([+-]\d+\.?\d*)?=([+-]?\d+\.?\d*)/i);
  if (!m) return null;
  let aStr = m[1];
  if (aStr === '' || aStr === '+') aStr = '1';
  if (aStr === '-') aStr = '-1';
  const a = parseFloat(aStr);
  const b = m[2] ? parseFloat(m[2]) : 0;
  const c = parseFloat(m[3]);
  if (Number.isNaN(a) || a === 0 || Number.isNaN(c)) return null;

  const rhs = c - b;
  const x = Number((rhs / a).toFixed(4));
  const steps = [
    `Start with the equation: ${a}x ${b >= 0 ? `+ ${b}` : `− ${Math.abs(b)}`} = ${c}`,
  ];
  if (b !== 0) {
    steps.push(
      `${b > 0 ? 'Subtract' : 'Add'} ${Math.abs(b)} ${b > 0 ? 'from' : 'to'} both sides: ${a}x = ${rhs}`
    );
  }
  if (a !== 1) {
    steps.push(`Divide both sides by ${a}: x = ${rhs} ÷ ${a} = ${x}`);
  }
  return {
    title: 'Linear Equation Solution',
    steps,
    answer: `x = ${x}`,
  };
}

function solveQuadratic(input) {
  const s = input.replace(/\s+/g, '').replace(/−/g, '-').replace(/²/g, '^2');
  const m = s.match(/([+-]?\d*\.?\d*)x\^2([+-]\d*\.?\d*x)?([+-]\d+\.?\d*)?=0/i);
  if (!m) return null;
  let aStr = m[1];
  if (aStr === '' || aStr === '+') aStr = '1';
  if (aStr === '-') aStr = '-1';
  const a = parseFloat(aStr);

  let b = 0;
  if (m[2]) {
    let bStr = m[2].replace(/x/i, '');
    if (bStr === '' || bStr === '+') bStr = '1';
    if (bStr === '-') bStr = '-1';
    b = parseFloat(bStr);
  }
  const c = m[3] ? parseFloat(m[3]) : 0;
  if (Number.isNaN(a) || a === 0) return null;

  const disc = b * b - 4 * a * c;
  const steps = [
    `Identify coefficients: a = ${a}, b = ${b}, c = ${c}`,
    `Calculate discriminant: Δ = b² − 4ac = (${b})² − 4(${a})(${c}) = ${disc}`,
  ];

  if (disc < 0) {
    steps.push('Since Δ < 0, there are no real solutions.');
    return { title: 'Quadratic Equation Solution', steps, answer: 'No real roots' };
  }
  const sqrtD = Math.sqrt(disc);
  const x1 = Number(((-b + sqrtD) / (2 * a)).toFixed(4));
  const x2 = Number(((-b - sqrtD) / (2 * a)).toFixed(4));
  steps.push(`Apply quadratic formula: x = (−(${b}) ± √${disc}) / (2 × ${a})`);
  if (disc === 0) {
    steps.push(`One repeated root: x = ${x1}`);
    return { title: 'Quadratic Equation Solution', steps, answer: `x = ${x1}` };
  }
  steps.push(`x₁ = ${x1}  and  x₂ = ${x2}`);
  return { title: 'Quadratic Equation Solution', steps, answer: `x = ${x1} or x = ${x2}` };
}

export function localMathAiReply(userText) {
  const text = userText.trim();
  const lower = text.toLowerCase();

  // 1. Quadratic equation
  if (lower.includes('x^2') || lower.includes('x²')) {
    const q = solveQuadratic(text);
    if (q) {
      return `**${q.title}**\n\n${q.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n**Answer:** ${q.answer}`;
    }
  }

  // 2. Linear equation
  if (lower.includes('=') && /x/i.test(text)) {
    const lin = solveLinear(text);
    if (lin) {
      return `**${lin.title}**\n\n${lin.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n**Answer:** ${lin.answer}`;
    }
  }

  // 3. GST helper
  if (lower.includes('gst')) {
    const numMatch = text.match(/\$?(\d+(\.\d+)?)/);
    if (numMatch) {
      const price = parseFloat(numMatch[1]);
      if (lower.includes('before') || lower.includes('exclude') || lower.includes('pre')) {
        const pre = (price / 1.1).toFixed(2);
        const gst = (price - parseFloat(pre)).toFixed(2);
        return `**Australian GST (10%) Breakdown**\n\n1. Pre-GST price = $${price} ÷ 1.1 = **$${pre}**\n2. GST component = $${price} − $${pre} = **$${gst}**`;
      }
      const inc = (price * 1.1).toFixed(2);
      const gst = (price * 0.1).toFixed(2);
      return `**Adding 10% Australian GST to $${price}**\n\n1. GST (10%) = $${price} × 0.10 = **$${gst}**\n2. Total including GST = $${price} × 1.1 = **$${inc}**`;
    }
  }

  // 4. Pythagoras helper
  if (lower.includes('pythagoras') || lower.includes('hypotenuse')) {
    const nums = text.match(/\d+(\.\d+)?/g);
    if (nums && nums.length >= 2) {
      const a = parseFloat(nums[0]);
      const b = parseFloat(nums[1]);
      const c = Number(Math.sqrt(a * a + b * b).toFixed(4));
      return `**Pythagoras’ Theorem (a² + b² = c²)**\n\n1. c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b}\n2. c = √${a * a + b * b} ≈ **${c}**`;
    }
  }

  // 5. Mean / Median / Stats
  if (lower.includes('mean') || lower.includes('average') || lower.includes('median')) {
    const nums = (text.match(/-?\d+(\.\d+)?/g) || []).map(Number);
    if (nums.length >= 2) {
      const sorted = [...nums].sort((a, b) => a - b);
      const sum = nums.reduce((acc, n) => acc + n, 0);
      const mean = Number((sum / nums.length).toFixed(4));
      const mid = Math.floor(sorted.length / 2);
      const median =
        sorted.length % 2 === 0
          ? Number(((sorted[mid - 1] + sorted[mid]) / 2).toFixed(4))
          : sorted[mid];
      return `**Statistics Summary**\n\n- Ordered data: ${sorted.join(', ')}\n- **Mean** = ${sum} ÷ ${nums.length} = **${mean}**\n- **Median** = **${median}**\n- **Range** = ${sorted[sorted.length - 1]} − ${sorted[0]} = **${sorted[sorted.length - 1] - sorted[0]}**`;
    }
  }

  // 6. Direct arithmetic evaluation
  const exprCandidate = text.replace(/^(what is|calculate|evaluate|solve|compute)\s+/i, '').replace(/\?$/, '');
  if (/[0-9]/.test(exprCandidate) && /[+\-*/^×÷()]/.test(exprCandidate)) {
    const res = safeEvalArithmetic(exprCandidate);
    if (res !== null) {
      return `**Calculation Result**\n\nExpression: \`${exprCandidate}\`\n\n**Answer:** **${res}**\n\n*(Tip: Always follow BODMAS — Brackets, Orders, Division/Multiplication, Addition/Subtraction.)*`;
    }
  }

  // 7. Match curriculum library topics
  const matchedTopic = LIBRARY_TOPICS.find((t) => {
    const hay = `${t.title} ${t.summary} ${t.strand}`.toLowerCase();
    return lower
      .split(/\s+/)
      .filter((w) => w.length > 3)
      .some((w) => hay.includes(w));
  });

  if (matchedTopic) {
    return `**${matchedTopic.title}** *(Year ${matchedTopic.year} · ${matchedTopic.strand})*\n\n${matchedTopic.summary}\n\n**Key Formulas:**\n${matchedTopic.formulas.map((f) => `• ${f}`).join('\n')}\n\n**Worked Example:** ${matchedTopic.example.problem}\n${matchedTopic.example.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n**Answer:** ${matchedTopic.example.answer}`;
  }

  // 8. Helpful fallback
  return `I'm your **AusMath AI Tutor** (Years 7–10 Australian Curriculum)! Here are things you can ask me right now:\n\n• **Solve equations:** \`solve 3x + 7 = 22\` or \`solve x^2 - 5x + 6 = 0\`\n• **Calculate expressions:** \`18 - 3 * (4 + 2)\`\n• **Australian GST:** \`add GST to $120\`\n• **Pythagoras:** \`hypotenuse of 6 and 8\`\n• **Statistics:** \`find mean and median of 4, 8, 12, 15, 21\`\n• **Curriculum concepts:** Ask about *SOH CAH TOA*, *index laws*, *gradient*, *quadratic formula*, or *box plots*.`;
}

export async function askMathAi(userText, { apiKey, apiBase = 'https://api.openai.com/v1', model = 'gpt-4o-mini' } = {}) {
  if (apiKey && apiKey.trim()) {
    try {
      const res = await fetch(`${apiBase.replace(/\/$/, '')}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey.trim()}`,
        },
        body: JSON.stringify({
          model,
          messages: [
            {
              role: 'system',
              content:
                'You are an encouraging, clear Australian high school mathematics tutor (Years 7–10 Australian Curriculum v9.0). Give concise step-by-step explanations.',
            },
            { role: 'user', content: userText },
          ],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const content = data?.choices?.[0]?.message?.content;
        if (content) return content;
      }
    } catch {
      // Fall back smoothly to local AI engine
    }
  }
  return localMathAiReply(userText);
}
