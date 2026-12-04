import React, { useState } from 'react';
import { Calculator, Triangle, TrendingUp, BarChart3, Superscript, Delete } from 'lucide-react';

export function ScientificCalcWidget({ compact = false }) {
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState('0');
  const [degMode, setDegMode] = useState(true);
  const [history, setHistory] = useState([]);

  const append = (val) => setExpr((prev) => prev + val);
  const clear = () => {
    setExpr('');
    setResult('0');
  };
  const backspace = () => setExpr((prev) => prev.slice(0, -1));

  const evaluate = () => {
    if (!expr.trim()) return;
    try {
      const toRad = degMode ? '(Math.PI/180)*' : '';
      let parsed = expr
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-')
        .replace(/π/g, 'Math.PI')
        .replace(/√\(/g, 'Math.sqrt(')
        .replace(/sin\(/g, `Math.sin(${toRad}`)
        .replace(/cos\(/g, `Math.cos(${toRad}`)
        .replace(/tan\(/g, `Math.tan(${toRad}`)
        .replace(/log\(/g, 'Math.log10(')
        .replace(/ln\(/g, 'Math.log(')
        .replace(/\^/g, '**');

      // eslint-disable-next-line no-new-func
      const val = Function(`"use strict"; return (${parsed})`)();
      if (typeof val === 'number' && Number.isFinite(val)) {
        const formatted = Number(val.toFixed(8)).toString();
        setResult(formatted);
        setHistory((h) => [{ expr, result: formatted }, ...h].slice(0, 8));
      } else {
        setResult('Error');
      }
    } catch {
      setResult('Syntax Error');
    }
  };

  const buttons = [
    ['sin(', 'cos(', 'tan(', '√('],
    ['log(', 'ln(', 'π', '^'],
    ['(', ')', '÷', '×'],
    ['7', '8', '9', '−'],
    ['4', '5', '6', '+'],
    ['1', '2', '3', '='],
    ['0', '.', 'C', 'DEL'],
  ];

  return (
    <div className={`calc-widget ${compact ? 'compact' : ''}`}>
      <div className="calc-header">
        <span className="badge">{degMode ? 'DEG' : 'RAD'}</span>
        <button className="btn-ghost btn-sm" onClick={() => setDegMode((d) => !d)}>
          Switch to {degMode ? 'RAD' : 'DEG'}
        </button>
      </div>
      <div className="calc-display">
        <div className="calc-expr">{expr || '0'}</div>
        <div className="calc-result">= {result}</div>
      </div>
      <div className="calc-grid">
        {buttons.flat().map((btn) => {
          const isOp = ['+', '−', '×', '÷', '^', '(', ')'].includes(btn);
          const isEq = btn === '=';
          const isAction = btn === 'C' || btn === 'DEL';
          return (
            <button
              key={btn}
              className={`calc-btn ${isOp ? 'op' : ''} ${isEq ? 'eq' : ''} ${isAction ? 'action' : ''}`}
              onClick={() => {
                if (btn === '=') evaluate();
                else if (btn === 'C') clear();
                else if (btn === 'DEL') backspace();
                else append(btn);
              }}
            >
              {btn === 'DEL' ? <Delete size={16} /> : btn}
            </button>
          );
        })}
      </div>
      {!compact && history.length > 0 && (
        <div className="calc-history">
          <h4>Recent Calculations</h4>
          {history.map((h, i) => (
            <div key={i} className="history-item" onClick={() => setExpr(h.expr)}>
              <span>{h.expr}</span>
              <strong>= {h.result}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function QuadraticSolver() {
  const [a, setA] = useState('1');
  const [b, setB] = useState('-5');
  const [c, setC] = useState('6');

  const na = parseFloat(a);
  const nb = parseFloat(b);
  const nc = parseFloat(c);
  const valid = !Number.isNaN(na) && na !== 0 && !Number.isNaN(nb) && !Number.isNaN(nc);

  let disc = 0;
  let rootsText = '';
  let vertex = '';
  if (valid) {
    disc = nb * nb - 4 * na * nc;
    const vx = Number((-nb / (2 * na)).toFixed(3));
    const vy = Number((na * vx * vx + nb * vx + nc).toFixed(3));
    vertex = `(${vx}, ${vy})`;
    if (disc > 0) {
      const r1 = Number(((-nb + Math.sqrt(disc)) / (2 * na)).toFixed(4));
      const r2 = Number(((-nb - Math.sqrt(disc)) / (2 * na)).toFixed(4));
      rootsText = `x₁ = ${r1},  x₂ = ${r2}`;
    } else if (disc === 0) {
      const r = Number((-nb / (2 * na)).toFixed(4));
      rootsText = `x = ${r} (repeated root)`;
    } else {
      rootsText = 'No real roots (Δ < 0)';
    }
  }

  return (
    <div className="tool-panel">
      <h3>Quadratic Equation Solver (ax² + bx + c = 0)</h3>
      <div className="input-row">
        <label>
          a
          <input type="number" value={a} onChange={(e) => setA(e.target.value)} />
        </label>
        <label>
          b
          <input type="number" value={b} onChange={(e) => setB(e.target.value)} />
        </label>
        <label>
          c
          <input type="number" value={c} onChange={(e) => setC(e.target.value)} />
        </label>
      </div>
      {valid ? (
        <div className="result-box">
          <p><strong>Equation:</strong> {na}x² {nb >= 0 ? `+ ${nb}x` : `− ${Math.abs(nb)}x`} {nc >= 0 ? `+ ${nc}` : `− ${Math.abs(nc)}`} = 0</p>
          <p><strong>Discriminant (Δ = b² − 4ac):</strong> {disc}</p>
          <p><strong>Roots:</strong> <span className="highlight">{rootsText}</span></p>
          <p><strong>Turning Point (Vertex):</strong> {vertex}</p>
        </div>
      ) : (
        <p className="muted">Enter valid numbers (a ≠ 0).</p>
      )}
    </div>
  );
}

function TrigPythagorasTool() {
  const [sideA, setSideA] = useState('6');
  const [sideB, setSideB] = useState('8');

  const a = parseFloat(sideA);
  const b = parseFloat(sideB);
  const valid = a > 0 && b > 0;
  const hyp = valid ? Math.sqrt(a * a + b * b) : 0;
  const angleA = valid ? (Math.atan(a / b) * 180) / Math.PI : 0;
  const angleB = valid ? 90 - angleA : 0;

  return (
    <div className="tool-panel">
      <h3>Right-Angled Triangle: Pythagoras & SOH CAH TOA</h3>
      <div className="input-row">
        <label>
          Opposite (a)
          <input type="number" min="0.1" value={sideA} onChange={(e) => setSideA(e.target.value)} />
        </label>
        <label>
          Adjacent (b)
          <input type="number" min="0.1" value={sideB} onChange={(e) => setSideB(e.target.value)} />
        </label>
      </div>
      {valid && (
        <div className="trig-layout">
          <svg viewBox="0 0 220 150" className="trig-svg">
            <polygon points="30,125 185,125 185,25" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="2.5" />
            <rect x="171" y="111" width="14" height="14" fill="none" stroke="#10b981" strokeWidth="1.5" />
            <text x="105" y="143" fill="#e2e8f0" fontSize="12" textAnchor="middle">b = {b}</text>
            <text x="195" y="80" fill="#e2e8f0" fontSize="12">a = {a}</text>
            <text x="95" y="65" fill="#fbbf24" fontSize="12" textAnchor="middle">c = {hyp.toFixed(2)}</text>
            <text x="55" y="118" fill="#93c5fd" fontSize="11">{angleA.toFixed(1)}°</text>
          </svg>
          <div className="result-box">
            <p><strong>Hypotenuse (c):</strong> <span className="highlight">{hyp.toFixed(4)}</span></p>
            <p><strong>Angle θ (opposite a):</strong> {angleA.toFixed(2)}°</p>
            <p><strong>Other acute angle:</strong> {angleB.toFixed(2)}°</p>
            <p><strong>sin(θ):</strong> {(a / hyp).toFixed(4)} · <strong>cos(θ):</strong> {(b / hyp).toFixed(4)} · <strong>tan(θ):</strong> {(a / b).toFixed(4)}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function GraphPlotter() {
  const [fnText, setFnText] = useState('x^2 - 4');
  const [range, setRange] = useState(10);

  const width = 420;
  const height = 280;
  const points = [];

  for (let px = 0; px <= width; px += 3) {
    const x = ((px - width / 2) / (width / 2)) * range;
    try {
      const expr = fnText
        .replace(/\^/g, '**')
        .replace(/sin/g, 'Math.sin')
        .replace(/cos/g, 'Math.cos')
        .replace(/tan/g, 'Math.tan')
        .replace(/sqrt/g, 'Math.sqrt')
        .replace(/abs/g, 'Math.abs');
      // eslint-disable-next-line no-new-func
      const y = Function('x', `"use strict"; return (${expr})`)(x);
      if (typeof y === 'number' && Number.isFinite(y) && Math.abs(y) < range * 2) {
        const py = height / 2 - (y / range) * (height / 2);
        points.push(`${px.toFixed(1)},${py.toFixed(1)}`);
      }
    } catch {
      // ignore invalid expression
    }
  }

  return (
    <div className="tool-panel">
      <h3>Interactive Function Grapher</h3>
      <div className="input-row">
        <label style={{ flex: 2 }}>
          y = f(x)
          <input value={fnText} onChange={(e) => setFnText(e.target.value)} placeholder="e.g. 2*x + 1 or x^2 - 4 or sin(x)*3" />
        </label>
        <label style={{ flex: 1 }}>
          Zoom (±{range})
          <input type="range" min="4" max="20" value={range} onChange={(e) => setRange(Number(e.target.value))} />
        </label>
      </div>
      <div className="quick-chips">
        {['2*x + 1', 'x^2 - 4', '-0.5*x^2 + 3', 'sin(x)*4'].map((preset) => (
          <button key={preset} className="chip" onClick={() => setFnText(preset)}>
            y = {preset}
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="graph-svg">
        <line x1="0" y1={height / 2} x2={width} y2={height / 2} stroke="#475569" strokeWidth="1.5" />
        <line x1={width / 2} y1="0" x2={width / 2} y2={height} stroke="#475569" strokeWidth="1.5" />
        {points.length > 1 && (
          <polyline fill="none" stroke="#10b981" strokeWidth="2.5" points={points.join(' ')} />
        )}
        <text x={width - 14} y={height / 2 - 6} fill="#94a3b8" fontSize="11">x</text>
        <text x={width / 2 + 6} y="14" fill="#94a3b8" fontSize="11">y</text>
      </svg>
    </div>
  );
}

function StatsCalculator() {
  const [raw, setRaw] = useState('12, 15, 18, 18, 21, 25, 30');
  const nums = raw
    .split(/[\s,]+/)
    .map(Number)
    .filter((n) => !Number.isNaN(n))
    .sort((a, b) => a - b);

  const n = nums.length;
  const sum = nums.reduce((acc, v) => acc + v, 0);
  const mean = n ? sum / n : 0;
  const median = (arr) => {
    if (!arr.length) return 0;
    const m = Math.floor(arr.length / 2);
    return arr.length % 2 === 0 ? (arr[m - 1] + arr[m]) / 2 : arr[m];
  };
  const med = median(nums);
  const lowerHalf = nums.slice(0, Math.floor(n / 2));
  const upperHalf = nums.slice(Math.ceil(n / 2));
  const q1 = median(lowerHalf);
  const q3 = median(upperHalf);
  const iqr = q3 - q1;
  const variance = n ? nums.reduce((acc, v) => acc + (v - mean) ** 2, 0) / n : 0;
  const sd = Math.sqrt(variance);

  return (
    <div className="tool-panel">
      <h3>Statistics & 5-Number Summary Calculator</h3>
      <label>
        Enter numbers separated by commas or spaces:
        <input value={raw} onChange={(e) => setRaw(e.target.value)} />
      </label>
      {n > 0 && (
        <div className="stats-grid">
          <div className="stat-pill"><span>Count (n)</span><strong>{n}</strong></div>
          <div className="stat-pill"><span>Mean</span><strong>{mean.toFixed(3)}</strong></div>
          <div className="stat-pill"><span>Median (Q2)</span><strong>{med}</strong></div>
          <div className="stat-pill"><span>Range</span><strong>{nums[n - 1] - nums[0]}</strong></div>
          <div className="stat-pill"><span>Q1 / Q3</span><strong>{q1} / {q3}</strong></div>
          <div className="stat-pill"><span>IQR</span><strong>{iqr}</strong></div>
          <div className="stat-pill"><span>Std Dev (σ)</span><strong>{sd.toFixed(3)}</strong></div>
          <div className="stat-pill"><span>Min / Max</span><strong>{nums[0]} / {nums[n - 1]}</strong></div>
        </div>
      )}
    </div>
  );
}

export default function Calculators() {
  const [tab, setTab] = useState('scientific');

  const tabs = [
    { id: 'scientific', label: 'Scientific', icon: Calculator },
    { id: 'quadratic', label: 'Quadratics', icon: Superscript },
    { id: 'trig', label: 'Pythagoras & Trig', icon: Triangle },
    { id: 'graph', label: 'Grapher', icon: TrendingUp },
    { id: 'stats', label: 'Statistics', icon: BarChart3 },
  ];

  return (
    <div className="section-container">
      <div className="section-header">
        <div>
          <h2>Math Calculators & Solvers</h2>
          <p className="muted">Built-in tools tailored for Australian High School Mathematics (Years 7–10).</p>
        </div>
      </div>

      <div className="subtabs">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              className={`subtab ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              <Icon size={16} />
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="calc-stage">
        {tab === 'scientific' && <ScientificCalcWidget />}
        {tab === 'quadratic' && <QuadraticSolver />}
        {tab === 'trig' && <TrigPythagorasTool />}
        {tab === 'graph' && <GraphPlotter />}
        {tab === 'stats' && <StatsCalculator />}
      </div>
    </div>
  );
}
