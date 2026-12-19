import { useEffect, useState } from 'react';
import MathFormula from '../atlas/MathFormula';

type Gate = 'XOR' | 'AND' | 'OR' | 'NAND';
type Act = 'tanh' | 'sigmoid';

interface Weights {
  w11: number; w12: number; b1: number; // hidden 1
  w21: number; w22: number; b2: number; // hidden 2
  v1: number; v2: number; bo: number;   // output
}

const DATA: Record<Gate, Array<{ x1: number; x2: number; t: number }>> = {
  XOR: [
    { x1: 0, x2: 0, t: 0 },
    { x1: 0, x2: 1, t: 1 },
    { x1: 1, x2: 0, t: 1 },
    { x1: 1, x2: 1, t: 0 },
  ],
  AND: [
    { x1: 0, x2: 0, t: 0 },
    { x1: 0, x2: 1, t: 0 },
    { x1: 1, x2: 0, t: 0 },
    { x1: 1, x2: 1, t: 1 },
  ],
  OR: [
    { x1: 0, x2: 0, t: 0 },
    { x1: 0, x2: 1, t: 1 },
    { x1: 1, x2: 0, t: 1 },
    { x1: 1, x2: 1, t: 1 },
  ],
  NAND: [
    { x1: 0, x2: 0, t: 1 },
    { x1: 0, x2: 1, t: 1 },
    { x1: 1, x2: 0, t: 1 },
    { x1: 1, x2: 1, t: 0 },
  ],
};

function sigmoid(z: number) {
  return 1 / (1 + Math.exp(-Math.max(-20, Math.min(20, z))));
}

function actFn(z: number, act: Act) {
  return act === 'tanh' ? Math.tanh(z) : sigmoid(z);
}

function actDeriv(a: number, act: Act) {
  return act === 'tanh' ? 1 - a * a : a * (1 - a);
}

function randomWeights(): Weights {
  const r = () => Number(((Math.random() * 2 - 1) * 1.4).toFixed(4));
  return { w11: r(), w12: r(), b1: r() * 0.4, w21: r(), w22: r(), b2: r() * 0.4, v1: r(), v2: r(), bo: 0 };
}

function forward(x1: number, x2: number, w: Weights, act: Act) {
  const z1 = w.w11 * x1 + w.w12 * x2 + w.b1;
  const h1 = actFn(z1, act);
  const z2 = w.w21 * x1 + w.w22 * x2 + w.b2;
  const h2 = actFn(z2, act);
  const zo = w.v1 * h1 + w.v2 * h2 + w.bo;
  const y = sigmoid(zo); // probability in (0, 1) for binary classification
  return { h1, h2, y };
}

// Exact reverse-mode backpropagation with Binary Cross-Entropy loss:
// dL/dzo = y - t (clean exact simplification!)
function trainEpochs(initial: Weights, gate: Gate, act: Act, lr: number, epochs: number): { w: Weights; loss: number } {
  const samples = DATA[gate];
  let w = { ...initial };
  let lastLoss = 0;

  for (let ep = 0; ep < epochs; ep++) {
    let dw11 = 0, dw12 = 0, db1 = 0;
    let dw21 = 0, dw22 = 0, db2 = 0;
    let dv1 = 0, dv2 = 0, dbo = 0;
    let lossSum = 0;

    for (const s of samples) {
      const { h1, h2, y } = forward(s.x1, s.x2, w, act);
      const eps = 1e-7;
      lossSum += -(s.t * Math.log(Math.max(eps, y)) + (1 - s.t) * Math.log(Math.max(eps, 1 - y)));

      const dzo = y - s.t; // ∂L/∂zo
      dv1 += dzo * h1;
      dv2 += dzo * h2;
      dbo += dzo;

      const dz1 = dzo * w.v1 * actDeriv(h1, act);
      const dz2 = dzo * w.v2 * actDeriv(h2, act);
      dw11 += dz1 * s.x1;
      dw12 += dz1 * s.x2;
      db1 += dz1;
      dw21 += dz2 * s.x1;
      dw22 += dz2 * s.x2;
      db2 += dz2;
    }

    const n = samples.length;
    w = {
      w11: w.w11 - lr * (dw11 / n),
      w12: w.w12 - lr * (dw12 / n),
      b1: w.b1 - lr * (db1 / n),
      w21: w.w21 - lr * (dw21 / n),
      w22: w.w22 - lr * (dw22 / n),
      b2: w.b2 - lr * (db2 / n),
      v1: w.v1 - lr * (dv1 / n),
      v2: w.v2 - lr * (dv2 / n),
      bo: w.bo - lr * (dbo / n),
    };
    lastLoss = lossSum / n;
  }
  return { w, loss: lastLoss };
}

function calcLoss(w: Weights, gate: Gate, act: Act) {
  const eps = 1e-7;
  const s = DATA[gate];
  return (
    s.reduce((acc, row) => {
      const { y } = forward(row.x1, row.x2, w, act);
      return acc - (row.t * Math.log(Math.max(eps, y)) + (1 - row.t) * Math.log(Math.max(eps, 1 - y)));
    }, 0) / s.length
  );
}

const FIXED_START: Weights = {
  w11: 0.9, w12: -0.7, b1: 0.1,
  w21: -0.8, w22: 1.1, b2: -0.2,
  v1: 0.85, v2: -0.95, bo: 0.05,
};

export default function XorBackpropLab() {
  const [gate, setGate] = useState<Gate>('XOR');
  const [act, setAct] = useState<Act>('tanh');
  const [lr, setLr] = useState(0.8);
  const [weights, setWeights] = useState<Weights>(FIXED_START);
  const [epoch, setEpoch] = useState(0);
  const [lossHistory, setLossHistory] = useState<number[]>(() => [calcLoss(FIXED_START, 'XOR', 'tanh')]);
  const [running, setRunning] = useState(false);

  const stepTrain = (n: number) => {
    const res = trainEpochs(weights, gate, act, lr, n);
    setWeights(res.w);
    setEpoch((e) => e + n);
    setLossHistory((h) => [...h, res.loss].slice(-80));
    if (res.loss < 0.01) setRunning(false);
  };

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => stepTrain(15), 110);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, weights, gate, act, lr]);

  const reset = (randomize = false, nextGate: Gate = gate, nextAct: Act = act) => {
    setRunning(false);
    const w = randomize ? randomWeights() : { ...FIXED_START };
    setWeights(w);
    setEpoch(0);
    setLossHistory([calcLoss(w, nextGate, nextAct)]);
  };

  const currLoss = lossHistory[lossHistory.length - 1] ?? 0;
  const preds = DATA[gate].map((row) => ({ ...row, y: forward(row.x1, row.x2, weights, act).y }));
  const accuracy = preds.filter((p) => (p.y >= 0.5 ? 1 : 0) === p.t).length;

  // Heatmap 18x18 decision boundary
  const gridN = 18;
  const cellSize = 11;

  const weightColor = (val: number) => (val >= 0 ? 'var(--accent-2)' : 'var(--accent)');
  const weightWidth = (val: number) => Math.max(0.8, Math.min(5, Math.abs(val) * 1.1));

  return (
    <figure className="atlas-card space-y-6 p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border)' }}>
        <div>
          <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
            Rumelhart, Hinton &amp; Williams (1986) &middot; Solving Minsky &amp; Papert&rsquo;s 1969 XOR Limit
          </span>
          <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            Live Backpropagation Multi-Layer Network (2 → 2 → 1)
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['XOR', 'AND', 'OR', 'NAND'] as Gate[]).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                setGate(g);
                reset(false, g, act);
              }}
              className="atlas-btn px-2.5 py-1 font-mono-archival text-xs"
              style={gate === g ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' } : undefined}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* 1. Decision Boundary Heatmap */}
        <div className="space-y-2">
          <div className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
            2D Decision Boundary (Output Probability)
          </div>
          <div className="border p-2.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            <svg viewBox={`0 0 ${gridN * cellSize} ${gridN * cellSize}`} className="mx-auto block h-auto w-full max-w-[240px]">
              {Array.from({ length: gridN }, (_, r) =>
                Array.from({ length: gridN }, (_, c) => {
                  const x1 = -0.15 + (c / (gridN - 1)) * 1.3;
                  const x2 = 1.15 - (r / (gridN - 1)) * 1.3;
                  const { y } = forward(x1, x2, weights, act);
                  const fill = `color-mix(in srgb, var(--accent-2) ${Math.round(y * 100)}%, var(--surface))`;
                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={c * cellSize}
                      y={r * cellSize}
                      width={cellSize + 0.4}
                      height={cellSize + 0.4}
                      fill={fill}
                    />
                  );
                })
              )}
              {preds.map((p) => {
                const cx = ((p.x1 + 0.15) / 1.3) * gridN * cellSize;
                const cy = ((1.15 - p.x2) / 1.3) * gridN * cellSize;
                return (
                  <g key={`${p.x1}-${p.x2}`}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={9}
                      fill={p.t === 1 ? 'var(--accent-2)' : 'var(--accent)'}
                      stroke="var(--ink)"
                      strokeWidth="2"
                    />
                    <text x={cx} y={cy + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff" fontFamily="var(--font-mono)">
                      {p.t}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="flex justify-between font-mono-archival text-[10px]" style={{ color: 'var(--ink-muted)' }}>
            <span>x₁ → (0 to 1)</span>
            <span>Accuracy: <strong style={{ color: accuracy === 4 ? 'var(--accent-3)' : 'var(--accent)' }}>{accuracy}/4</strong></span>
          </div>
        </div>

        {/* 2. Live Network Weight Graph */}
        <div className="space-y-2">
          <div className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
            Live Weights (teal = +, brass = −)
          </div>
          <div className="border p-2.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            <svg viewBox="0 0 260 200" className="block h-auto w-full">
              {/* Input -> Hidden edges */}
              <line x1="38" y1="56" x2="130" y2="56" stroke={weightColor(weights.w11)} strokeWidth={weightWidth(weights.w11)} />
              <line x1="38" y1="56" x2="130" y2="144" stroke={weightColor(weights.w21)} strokeWidth={weightWidth(weights.w21)} />
              <line x1="38" y1="144" x2="130" y2="56" stroke={weightColor(weights.w12)} strokeWidth={weightWidth(weights.w12)} />
              <line x1="38" y1="144" x2="130" y2="144" stroke={weightColor(weights.w22)} strokeWidth={weightWidth(weights.w22)} />
              {/* Hidden -> Output edges */}
              <line x1="130" y1="56" x2="222" y2="100" stroke={weightColor(weights.v1)} strokeWidth={weightWidth(weights.v1)} />
              <line x1="130" y1="144" x2="222" y2="100" stroke={weightColor(weights.v2)} strokeWidth={weightWidth(weights.v2)} />

              {/* Weight labels */}
              <text x="84" y="47" fontSize="9" textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-mono)">{weights.w11.toFixed(1)}</text>
              <text x="84" y="160" fontSize="9" textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-mono)">{weights.w22.toFixed(1)}</text>
              <text x="178" y="68" fontSize="9" textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-mono)">{weights.v1.toFixed(1)}</text>
              <text x="178" y="138" fontSize="9" textAnchor="middle" fill="var(--ink-muted)" fontFamily="var(--font-mono)">{weights.v2.toFixed(1)}</text>

              {/* Nodes */}
              {[{ x: 38, y: 56, l: 'x₁' }, { x: 38, y: 144, l: 'x₂' }].map((n) => (
                <g key={n.l}>
                  <circle cx={n.x} cy={n.y} r="18" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.6" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)" fontFamily="var(--font-mono)">{n.l}</text>
                </g>
              ))}
              {[{ x: 130, y: 56, l: 'h₁' }, { x: 130, y: 144, l: 'h₂' }].map((n) => (
                <g key={n.l}>
                  <circle cx={n.x} cy={n.y} r="19" fill="var(--surface)" stroke="var(--accent-2)" strokeWidth="1.8" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)" fontFamily="var(--font-mono)">{n.l}</text>
                </g>
              ))}
              <circle cx="222" cy="100" r="20" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
              <text x="222" y="104" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)" fontFamily="var(--font-mono)">ŷ</text>
            </svg>
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono-archival" style={{ color: 'var(--ink-muted)' }}>
            <span>Hidden: {act} &rarr; Output: &sigma;</span>
            <span>b₁={weights.b1.toFixed(1)}, b₂={weights.b2.toFixed(1)}</span>
          </div>
        </div>

        {/* 3. Loss Curve & Truth Table */}
        <div className="space-y-2">
          <div className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
            Binary Cross-Entropy Loss &middot; Epoch {epoch}
          </div>
          <div className="border p-2.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            <svg viewBox="0 0 240 86" className="block h-auto w-full">
              <line x1="8" y1="78" x2="232" y2="78" stroke="var(--border)" strokeWidth="1" />
              {lossHistory.length > 1 && (
                <path
                  d={lossHistory
                    .map((l, i) => {
                      const x = 8 + (i / Math.max(1, lossHistory.length - 1)) * 224;
                      const y = 76 - Math.min(1, l / 1.1) * 66;
                      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                    })
                    .join(' ')}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.2"
                />
              )}
            </svg>
            <div className="mt-1 flex justify-between font-mono-archival text-[10px]">
              <span style={{ color: 'var(--ink-muted)' }}>Loss:</span>
              <strong style={{ color: currLoss < 0.1 ? 'var(--accent-3)' : 'var(--accent)' }}>{currLoss.toFixed(4)}</strong>
            </div>
          </div>

          <div className="overflow-x-auto border" style={{ borderColor: 'var(--border)', borderRadius: 'var(--radius-sm)' }}>
            <table className="archival-table text-[11px]">
              <thead><tr><th>x₁, x₂</th><th>Target</th><th>ŷ prob</th></tr></thead>
              <tbody>
                {preds.map((p) => {
                  const ok = (p.y >= 0.5 ? 1 : 0) === p.t;
                  return (
                    <tr key={`${p.x1}-${p.x2}`} className="font-mono-archival">
                      <td>({p.x1}, {p.x2})</td>
                      <td>{p.t}</td>
                      <td style={{ color: ok ? 'var(--accent-3)' : 'var(--accent)', fontWeight: 600 }}>
                        {p.y.toFixed(3)} {ok ? '✓' : '✕'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Controls & Chain-Rule Formula */}
      <div className="flex flex-wrap items-center gap-2 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
        <button type="button" onClick={() => setRunning((r) => !r)} className="atlas-btn-primary px-4 py-1.5 text-xs font-semibold">
          {running ? 'Pause Training' : 'Auto-Train'}
        </button>
        <button type="button" onClick={() => stepTrain(1)} className="atlas-btn px-3 py-1.5 text-xs">+1 Epoch</button>
        <button type="button" onClick={() => stepTrain(100)} className="atlas-btn px-3 py-1.5 text-xs">+100 Epochs</button>
        <button type="button" onClick={() => reset(true)} className="atlas-btn px-3 py-1.5 text-xs">Random Init</button>
        <button
          type="button"
          onClick={() => {
            const nextAct: Act = act === 'tanh' ? 'sigmoid' : 'tanh';
            setAct(nextAct);
            reset(false, gate, nextAct);
          }}
          className="atlas-btn px-3 py-1.5 font-mono-archival text-xs"
        >
          Act: {act}
        </button>
        <label className="ms-auto flex items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
          <span className="font-mono-archival">η = {lr.toFixed(2)}</span>
          <input type="range" min={0.1} max={2.5} step={0.1} value={lr} onChange={(e) => setLr(Number(e.target.value))} className="atlas-range w-24" />
        </label>
      </div>

      <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
        <MathFormula display tex="\frac{\partial L}{\partial z_o} = \hat{y} - t, \qquad \frac{\partial L}{\partial z_h} = (\hat{y} - t)\, v_h\, f'(z_h), \qquad w \leftarrow w - \eta \frac{\partial L}{\partial w}" />
      </div>
    </figure>
  );
}
