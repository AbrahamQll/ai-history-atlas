import { useEffect, useState } from 'react';
import MathFormula from './MathFormula';
import TuringMachineLab from '../labs/TuringMachineLab';
import XorBackpropLab from '../labs/XorBackpropLab';
import ConvolutionLab from '../labs/ConvolutionLab';
import BayesSoftmaxLab from '../labs/BayesSoftmaxLab';

export type LabId =
  | 'llull'
  | 'neuron'
  | 'logic'
  | 'gradient'
  | 'entropy'
  | 'attention'
  | 'turing'
  | 'backprop'
  | 'cnn'
  | 'bayes';

const LAB_META: Array<{ id: LabId; plate: string; title: string; year: string }> = [
  { id: 'llull', plate: 'Plate I', title: 'Llull Volvelle', year: '1308' },
  { id: 'neuron', plate: 'Plate II', title: '1943 vs. 1958 Neuron', year: '1943 / 1958' },
  { id: 'logic', plate: 'Plate III', title: 'Syllogism & Relay Gates', year: '350 BCE / 1937' },
  { id: 'turing', plate: 'Plate IV', title: 'Turing Machine', year: '1936' },
  { id: 'gradient', plate: 'Plate V', title: 'Gradient Descent', year: '1986' },
  { id: 'backprop', plate: 'Plate VI', title: 'XOR Backprop MLP', year: '1986' },
  { id: 'cnn', plate: 'Plate VII', title: '2D Convolution CNN', year: '1989 / 2012' },
  { id: 'entropy', plate: 'Plate VIII', title: 'Shannon Entropy', year: '1948' },
  { id: 'bayes', plate: 'Plate IX', title: 'Bayes & Softmax', year: '1763 / 2020s' },
  { id: 'attention', plate: 'Plate X', title: 'Self-Attention', year: '2017' },
];

// Plate I — Llull
const LLULL_A = ['Goodness', 'Greatness', 'Duration', 'Power', 'Wisdom', 'Will'];
const LLULL_B = ['Difference', 'Concordance', 'Contrariety', 'Beginning', 'Middle', 'End'];
const LLULL_C = ['God', 'Human', 'Heaven', 'Nature', 'Reason', 'Machine'];

// Plate III — Syllogisms
const SYLLOGISMS = [
  {
    name: 'Barbara (AAA-1)',
    p1: 'All humans are mortal.',
    p2: 'Socrates is human.',
    c: 'Therefore, Socrates is mortal.',
    valid: true,
    note: 'Valid deductive form: the middle term (human) distributes cleanly across major and minor premises.',
  },
  {
    name: 'Celarent (EAE-1)',
    p1: 'No stone is conscious.',
    p2: 'All flint is stone.',
    c: 'Therefore, no flint is conscious.',
    valid: true,
    note: 'Valid universal negative deduction: structural exclusion holds regardless of subject matter.',
  },
  {
    name: 'Undistributed Middle (Fallacy)',
    p1: 'All neural nets use math.',
    p2: 'A pocket calculator uses math.',
    c: 'Therefore, a calculator is a neural net.',
    valid: false,
    note: 'Invalid! Both share a predicate (uses math), which fails to establish subset inclusion.',
  },
];

// Plate IV — Loss function
const lossFn = (x: number) => 0.28 * x * x + 0.45 * Math.sin(2.4 * x) + 0.6;
const gradFn = (x: number) => 0.56 * x + 0.45 * 2.4 * Math.cos(2.4 * x);

// Plate VI — Multi-language Attention
const ATT_SAMPLES = {
  en: {
    label: 'English',
    dir: 'ltr' as const,
    tokens: ['The', 'programmer', 'deployed', 'the', 'app', 'because', 'it', 'was', 'ready'],
    weights: {
      6: [0.02, 0.14, 0.08, 0.04, 0.48, 0.05, 0.04, 0.05, 0.10],
      8: [0.02, 0.10, 0.07, 0.03, 0.34, 0.04, 0.25, 0.09, 0.06],
      2: [0.04, 0.42, 0.06, 0.04, 0.30, 0.03, 0.04, 0.02, 0.05],
    } as Record<number, number[]>,
    defaultFocus: 6,
  },
  fa: {
    label: 'فارسی (۱)',
    dir: 'rtl' as const,
    tokens: ['برنامه‌نویس', 'برنامه', 'را', 'منتشر', 'کرد', 'چون', 'آماده', 'بود'],
    weights: {
      6: [0.12, 0.50, 0.05, 0.08, 0.05, 0.04, 0.06, 0.10],
      3: [0.40, 0.38, 0.04, 0.06, 0.05, 0.02, 0.03, 0.02],
      1: [0.22, 0.08, 0.08, 0.30, 0.08, 0.04, 0.15, 0.05],
    } as Record<number, number[]>,
    defaultFocus: 6,
  },
  fa2: {
    label: 'فارسی (علی/رضا)',
    dir: 'rtl' as const,
    tokens: ['علی', 'کتاب', 'را', 'به', 'رضا', 'داد،', 'چون', 'او', 'به', 'آن', 'نیاز', 'داشت.'],
    weights: {
      7: [0.18, 0.05, 0.02, 0.03, 0.48, 0.06, 0.04, 0.05, 0.02, 0.03, 0.02, 0.02],
      9: [0.04, 0.56, 0.03, 0.02, 0.06, 0.05, 0.03, 0.06, 0.02, 0.04, 0.06, 0.03],
      5: [0.30, 0.28, 0.04, 0.05, 0.22, 0.03, 0.01, 0.02, 0.01, 0.02, 0.01, 0.01],
    } as Record<number, number[]>,
    defaultFocus: 9,
  },
  ar: {
    label: 'العربية',
    dir: 'rtl' as const,
    tokens: ['المبرمج', 'نشر', 'التطبيق', 'لأنه', 'كان', 'جاهزاً'],
    weights: {
      3: [0.12, 0.08, 0.56, 0.06, 0.06, 0.12],
      5: [0.08, 0.08, 0.42, 0.22, 0.12, 0.08],
      1: [0.44, 0.08, 0.36, 0.04, 0.04, 0.04],
    } as Record<number, number[]>,
    defaultFocus: 3,
  },
  zh: {
    label: '简体中文',
    dir: 'ltr' as const,
    tokens: ['程序员', '发布了', '这个', '应用', '因为', '它', '准备好了'],
    weights: {
      5: [0.10, 0.06, 0.04, 0.56, 0.06, 0.06, 0.12],
      6: [0.08, 0.08, 0.03, 0.38, 0.05, 0.28, 0.10],
      1: [0.42, 0.06, 0.04, 0.36, 0.04, 0.04, 0.04],
    } as Record<number, number[]>,
    defaultFocus: 5,
  },
};

const XOR_DATA = [
  { x1: 0, x2: 0, t: 0 },
  { x1: 0, x2: 1, t: 1 },
  { x1: 1, x2: 0, t: 1 },
  { x1: 1, x2: 1, t: 0 },
];

export default function InteractiveLabs({
  initialLab = 'turing',
  onLabChange,
}: {
  initialLab?: LabId;
  onLabChange?: (lab: LabId) => void;
}) {
  const [plate, setPlate] = useState<LabId>(initialLab);

  useEffect(() => {
    setPlate(initialLab);
  }, [initialLab]);

  const selectPlate = (id: LabId) => {
    setPlate(id);
    onLabChange?.(id);
  };

  // Plate I state
  const [r1, setR1] = useState(0);
  const [r2, setR2] = useState(1);
  const [r3, setR3] = useState(4);

  // Plate II state
  const [mode, setMode] = useState<'1943' | '1958'>('1943');
  const [x1, setX1] = useState(1);
  const [x2, setX2] = useState(1);
  const [inhib, setInhib] = useState(0);
  const [theta, setTheta] = useState(2);
  const [w1, setW1] = useState(0.8);
  const [w2, setW2] = useState(0.6);
  const [bias, setBias] = useState(-1.0);
  const [targetGate, setTargetGate] = useState<'AND' | 'OR' | 'XOR'>('AND');

  // Plate III state
  const [sylIdx, setSylIdx] = useState(0);
  const [swA, setSwA] = useState(1);
  const [swB, setSwB] = useState(1);
  const [gateType, setGateType] = useState<'AND' | 'OR' | 'XOR' | 'NAND'>('AND');

  // Plate IV state — Gradient Descent
  const [lr, setLr] = useState(0.28);
  const [trail, setTrail] = useState<number[]>([-2.6]);
  const [autoTrain, setAutoTrain] = useState(false);

  // Plate V state — Entropy
  const [logits, setLogits] = useState([60, 20, 12, 5, 3]);
  const entTokens = ['mat', 'chair', 'floor', 'roof', 'keyboard'];

  // Plate VI state — Attention
  const [attLang, setAttLang] = useState<keyof typeof ATT_SAMPLES>('en');
  const [focusIdx, setFocusIdx] = useState(6);

  // Auto-step gradient descent
  useEffect(() => {
    if (!autoTrain || plate !== 'gradient') return;
    const t = setInterval(() => {
      setTrail((prev) => {
        const curr = prev[prev.length - 1];
        const next = Math.max(-3.4, Math.min(3.4, curr - lr * gradFn(curr)));
        if (prev.length >= 28 || Math.abs(next - curr) < 0.008) {
          setAutoTrain(false);
          return prev;
        }
        return [...prev, next];
      });
    }, 260);
    return () => clearInterval(t);
  }, [autoTrain, lr, plate]);

  const mpFires = inhib === 0 && x1 + x2 >= theta;
  const pScore = w1 * x1 + w2 * x2 + bias;
  const pFires = pScore >= 0;
  const fires = mode === '1943' ? mpFires : pFires;

  const targetVal = (a: number, b: number) =>
    targetGate === 'AND' ? (a & b) : targetGate === 'OR' ? (a | b) : (a ^ b);

  const trainOneEpoch = () => {
    let nw1 = w1, nw2 = w2, nb = bias;
    const eta = 0.35;
    for (const row of XOR_DATA) {
      const y = nw1 * row.x1 + nw2 * row.x2 + nb >= 0 ? 1 : 0;
      const err = targetVal(row.x1, row.x2) - y;
      nw1 += eta * err * row.x1;
      nw2 += eta * err * row.x2;
      nb += eta * err;
    }
    setW1(Number(nw1.toFixed(2)));
    setW2(Number(nw2.toFixed(2)));
    setBias(Number(nb.toFixed(2)));
  };

  const gateOut =
    gateType === 'AND'
      ? swA && swB
      : gateType === 'OR'
      ? swA || swB
      : gateType === 'XOR'
      ? swA !== swB
      : !(swA && swB);

  const sumLogits = logits.reduce((a, b) => a + b, 0) || 1;
  const probs = logits.map((v) => v / sumLogits);
  const entropy = -probs.reduce((acc, p) => (p > 0 ? acc + p * Math.log2(p) : acc), 0);
  const maxEntropy = Math.log2(probs.length);

  const currX = trail[trail.length - 1];
  const currL = lossFn(currX);
  const currG = gradFn(currX);

  const sample = ATT_SAMPLES[attLang];
  const weights =
    sample.weights[focusIdx] ??
    sample.tokens.map((_, i) => (i === focusIdx ? 0.38 : 0.62 / Math.max(1, sample.tokens.length - 1)));

  const correctCount = XOR_DATA.filter(
    (r) => (w1 * r.x1 + w2 * r.x2 + bias >= 0 ? 1 : 0) === targetVal(r.x1, r.x2)
  ).length;

  return (
    <div className="space-y-6">
      {/* Lab Picker Strip */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {LAB_META.map((p) => {
          const active = plate === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => selectPlate(p.id)}
              className="atlas-btn flex flex-col items-start px-3 py-2.5 text-start"
              style={
                active
                  ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)' }
                  : undefined
              }
            >
              <span
                className="font-mono-archival text-[9px] uppercase tracking-[0.16em]"
                style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }}
              >
                {p.plate} &middot; {p.year}
              </span>
              <span className="mt-0.5 text-xs font-semibold leading-tight" style={{ color: 'var(--ink)' }}>
                {p.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* PLATE I: Llull Volvelle */}
      {plate === 'llull' && (
        <figure className="atlas-card grid gap-8 p-6 md:grid-cols-2">
          <div className="flex items-center justify-center">
            <svg viewBox="0 0 320 320" className="w-full max-w-sm">
              <g transform={`rotate(${-r1 * 60} 160 160)`} style={{ transition: 'transform 0.45s cubic-bezier(0.22,1,0.36,1)' }}>
                <circle cx="160" cy="160" r="146" fill="var(--surface-alt)" stroke="var(--border-strong)" strokeWidth="1.6" />
                {LLULL_A.map((word, i) => {
                  const a = (i * 60 - 90) * (Math.PI / 180);
                  return (
                    <text key={word} x={160 + 118 * Math.cos(a)} y={160 + 118 * Math.sin(a)} textAnchor="middle" dominantBaseline="middle" fill="var(--accent)" fontSize="11.5" fontFamily="var(--font-display)" fontWeight="600">
                      {word}
                    </text>
                  );
                })}
              </g>
              <g transform={`rotate(${-r2 * 60} 160 160)`} style={{ transition: 'transform 0.45s cubic-bezier(0.22,1,0.36,1)' }}>
                <circle cx="160" cy="160" r="96" fill="var(--bg)" stroke="var(--border-strong)" strokeWidth="1.2" />
                {LLULL_B.map((word, i) => {
                  const a = (i * 60 - 90) * (Math.PI / 180);
                  return (
                    <text key={word} x={160 + 73 * Math.cos(a)} y={160 + 73 * Math.sin(a)} textAnchor="middle" dominantBaseline="middle" fill="var(--accent-2)" fontSize="9.5" fontFamily="var(--font-display)" fontWeight="500">
                      {word}
                    </text>
                  );
                })}
              </g>
              <g transform={`rotate(${-r3 * 60} 160 160)`} style={{ transition: 'transform 0.45s cubic-bezier(0.22,1,0.36,1)' }}>
                <circle cx="160" cy="160" r="51" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
                {LLULL_C.map((word, i) => {
                  const a = (i * 60 - 90) * (Math.PI / 180);
                  return (
                    <text key={word} x={160 + 31 * Math.cos(a)} y={160 + 31 * Math.sin(a)} textAnchor="middle" dominantBaseline="middle" fill="var(--ink)" fontSize="7.5" fontFamily="var(--font-display)">
                      {word}
                    </text>
                  );
                })}
              </g>
              <polygon points="160,4 153,18 167,18" fill="var(--accent)" />
            </svg>
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
              Combinatorial Machine Reconstruction &middot; 1308
            </span>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              Ramon Llull’s <em>Ars Magna</em> Volvelle
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Rotate the concentric parchment rings to align primitive symbolic terms—recreating Europe’s earliest mechanical combinatorial logic wheel that directly inspired Leibniz.
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setR1((v) => (v + 1) % 6)} className="atlas-btn px-3 py-1.5 text-xs font-medium" style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}>Turn Outer</button>
              <button type="button" onClick={() => setR2((v) => (v + 1) % 6)} className="atlas-btn px-3 py-1.5 text-xs font-medium" style={{ borderColor: 'var(--accent-2)', color: 'var(--accent-2)' }}>Turn Middle</button>
              <button type="button" onClick={() => setR3((v) => (v + 1) % 6)} className="atlas-btn px-3 py-1.5 text-xs font-medium">Turn Inner</button>
              <button
                type="button"
                onClick={() => {
                  setR1(Math.floor(Math.random() * 6));
                  setR2(Math.floor(Math.random() * 6));
                  setR3(Math.floor(Math.random() * 6));
                }}
                className="atlas-btn-primary px-3 py-1.5 text-xs font-medium"
              >
                Spin All
              </button>
            </div>
            <div className="atlas-card p-4 text-center" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <div className="font-mono-archival text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--ink-muted)' }}>
                Aligned Proposition
              </div>
              <div className="font-editorial mt-2 text-2xl font-semibold">
                <span style={{ color: 'var(--accent)' }}>{LLULL_A[r1]}</span>
                <span style={{ color: 'var(--ink-muted)' }}> &middot; </span>
                <span style={{ color: 'var(--accent-2)' }}>{LLULL_B[r2]}</span>
                <span style={{ color: 'var(--ink-muted)' }}> &middot; </span>
                <span style={{ color: 'var(--ink)' }}>{LLULL_C[r3]}</span>
              </div>
              <div className="mt-1 font-mono-archival text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                6 &times; 6 &times; 6 = 216 formal combinations
              </div>
            </div>
          </div>
        </figure>
      )}

      {/* PLATE II: 1943 vs 1958 Neuron + XOR proof */}
      {plate === 'neuron' && (
        <figure className="atlas-card space-y-6 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border)' }}>
            <div>
              <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                Correcting a Classic Textbook Anachronism
              </span>
              <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
                1943 McCulloch–Pitts vs. 1958 Rosenblatt Perceptron
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setMode('1943')}
                className="atlas-btn px-3 py-1.5 text-xs font-medium"
                style={mode === '1943' ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' } : undefined}
              >
                1943 &middot; Unweighted + Veto
              </button>
              <button
                type="button"
                onClick={() => setMode('1958')}
                className="atlas-btn px-3 py-1.5 text-xs font-medium"
                style={mode === '1958' ? { backgroundColor: 'var(--accent-2)', color: '#fff', borderColor: 'var(--accent-2)' } : undefined}
              >
                1958 &middot; Learnable Weights
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Controls */}
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => setX1(x1 ? 0 : 1)} className="atlas-btn px-3 py-1.5 font-mono-archival text-xs font-semibold" style={x1 ? { borderColor: 'var(--accent-3)', backgroundColor: 'var(--accent-3-soft)', color: 'var(--accent-3)' } : undefined}>x₁ = {x1}</button>
                <button type="button" onClick={() => setX2(x2 ? 0 : 1)} className="atlas-btn px-3 py-1.5 font-mono-archival text-xs font-semibold" style={x2 ? { borderColor: 'var(--accent-3)', backgroundColor: 'var(--accent-3-soft)', color: 'var(--accent-3)' } : undefined}>x₂ = {x2}</button>
                {mode === '1943' && (
                  <button type="button" onClick={() => setInhib(inhib ? 0 : 1)} className="atlas-btn px-3 py-1.5 font-mono-archival text-xs font-semibold" style={inhib ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' } : undefined}>
                    Inhibitory Veto = {inhib}
                  </button>
                )}
              </div>

              {mode === '1943' ? (
                <div className="space-y-3 text-sm">
                  <label className="block text-xs" style={{ color: 'var(--ink-muted)' }}>
                    Threshold &theta; = <strong>{theta}</strong> (no weights, fixed firing rule!)
                    <input type="range" min={1} max={2} step={1} value={theta} onChange={(e) => setTheta(Number(e.target.value))} className="atlas-range mt-1.5 w-full" />
                  </label>
                  <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
                    <MathFormula display tex="y = \mathbf{1}\!\left[(x_1 + x_2 \ge \theta) \land (\text{inhib} = 0)\right]" />
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    Toggle <strong>Inhibitory Veto = 1</strong>: even with both excitatory inputs firing, a single inhibitory synapse unconditionally blocks output—there is no subtraction against weights.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  <label className="block">w₁ = <strong>{w1.toFixed(2)}</strong><input type="range" min={-2} max={2} step={0.05} value={w1} onChange={(e) => setW1(Number(e.target.value))} className="atlas-range w-full" /></label>
                  <label className="block">w₂ = <strong>{w2.toFixed(2)}</strong><input type="range" min={-2} max={2} step={0.05} value={w2} onChange={(e) => setW2(Number(e.target.value))} className="atlas-range w-full" /></label>
                  <label className="block">bias b = <strong>{bias.toFixed(2)}</strong><input type="range" min={-2} max={2} step={0.05} value={bias} onChange={(e) => setBias(Number(e.target.value))} className="atlas-range w-full" /></label>
                  <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
                    <MathFormula display tex={`z = (${w1.toFixed(2)})(${x1}) + (${w2.toFixed(2)})(${x2}) + (${bias.toFixed(2)}) = ${pScore.toFixed(2)}`} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="font-mono-archival uppercase">Train Target:</span>
                    {(['AND', 'OR', 'XOR'] as const).map((g) => (
                      <button key={g} type="button" onClick={() => setTargetGate(g)} className="atlas-btn px-2 py-1 font-mono-archival" style={targetGate === g ? { borderColor: 'var(--accent-2)', color: 'var(--accent-2)', fontWeight: 700 } : undefined}>
                        {g}
                      </button>
                    ))}
                    <button type="button" onClick={trainOneEpoch} className="atlas-btn-primary ms-auto px-3 py-1 font-medium">
                      Train 1 Epoch
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Visual Output & Truth Table */}
            <div className="space-y-4">
              <div className="atlas-card flex items-center justify-center gap-6 p-5" style={{ backgroundColor: 'var(--surface-alt)' }}>
                <svg viewBox="0 0 210 110" className="h-24 w-48 shrink-0">
                  <line x1="25" y1="25" x2="105" y2="55" stroke={x1 ? 'var(--accent-3)' : 'var(--border)'} strokeWidth={x1 ? 3 : 1.5} />
                  <line x1="25" y1="85" x2="105" y2="55" stroke={x2 ? 'var(--accent-3)' : 'var(--border)'} strokeWidth={x2 ? 3 : 1.5} />
                  {mode === '1943' && (
                    <line x1="105" y1="12" x2="105" y2="33" stroke={inhib ? 'var(--accent)' : 'var(--border)'} strokeWidth={inhib ? 3 : 1.5} />
                  )}
                  <line x1="127" y1="55" x2="185" y2="55" stroke={fires ? 'var(--accent-3)' : 'var(--border)'} strokeWidth={fires ? 3 : 1.5} />
                  <circle cx="25" cy="25" r="10" fill={x1 ? 'var(--accent-3)' : 'var(--surface)'} stroke="var(--border-strong)" />
                  <text x="25" y="29" textAnchor="middle" fontSize="10" fill={x1 ? '#fff' : 'var(--ink)'} fontFamily="var(--font-mono)">{x1}</text>
                  <circle cx="25" cy="85" r="10" fill={x2 ? 'var(--accent-3)' : 'var(--surface)'} stroke="var(--border-strong)" />
                  <text x="25" y="89" textAnchor="middle" fontSize="10" fill={x2 ? '#fff' : 'var(--ink)'} fontFamily="var(--font-mono)">{x2}</text>
                  {mode === '1943' && (
                    <circle cx="105" cy="12" r="7" fill={inhib ? 'var(--accent)' : 'var(--surface)'} stroke="var(--accent)" />
                  )}
                  <circle cx="105" cy="55" r="22" fill={fires ? 'var(--accent-3-soft)' : 'var(--surface)'} stroke={fires ? 'var(--accent-3)' : 'var(--border-strong)'} strokeWidth="2" />
                  <text x="105" y="60" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--ink)" fontFamily="var(--font-mono)">{fires ? '1' : '0'}</text>
                  <text x="188" y="59" fontSize="11" fill="var(--ink-muted)" fontFamily="var(--font-mono)">y</text>
                </svg>
                <div>
                  <div className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>Neuron Output</div>
                  <div className="font-editorial text-xl font-semibold" style={{ color: fires ? 'var(--accent-3)' : 'var(--ink-muted)' }}>
                    {fires ? 'Fires (1)' : 'Silent (0)'}
                  </div>
                </div>
              </div>

              {mode === '1958' && (
                <div className="overflow-x-auto border" style={{ borderColor: 'var(--border)', borderRadius: 'var(--radius-sm)' }}>
                  <table className="archival-table text-xs">
                    <thead>
                      <tr><th>x₁</th><th>x₂</th><th>Target ({targetGate})</th><th>Predicted</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                      {XOR_DATA.map((r) => {
                        const pred = w1 * r.x1 + w2 * r.x2 + bias >= 0 ? 1 : 0;
                        const tgt = targetVal(r.x1, r.x2);
                        const ok = pred === tgt;
                        return (
                          <tr key={`${r.x1}-${r.x2}`} className="font-mono-archival">
                            <td>{r.x1}</td><td>{r.x2}</td><td>{tgt}</td><td>{pred}</td>
                            <td style={{ color: ok ? 'var(--accent-3)' : 'var(--accent)', fontWeight: 600 }}>{ok ? 'Match' : 'Error'}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <div className="px-3 py-2 text-[11px]" style={{ backgroundColor: 'var(--surface-alt)', color: 'var(--ink-secondary)' }}>
                    Score: <strong>{correctCount}/4</strong>.{' '}
                    {targetGate === 'XOR'
                      ? 'Minsky & Papert (1969) proved a single-layer perceptron can never reach 4/4 on XOR!'
                      : 'Click "Train 1 Epoch" to watch the perceptron converge linearly.'}
                  </div>
                </div>
              )}
            </div>
          </div>
        </figure>
      )}

      {/* PLATE III: Syllogism & Shannon Relay Gates */}
      {plate === 'logic' && (
        <figure className="atlas-card grid gap-6 p-6 md:grid-cols-2">
          <div className="space-y-4">
            <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
              Aristotle (c. 350 BCE) &middot; Structural Validity
            </span>
            <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
              Syllogistic Inference Checker
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {SYLLOGISMS.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setSylIdx(i)}
                  className="atlas-btn px-2.5 py-1 text-xs"
                  style={sylIdx === i ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)', color: 'var(--accent)', fontWeight: 600 } : undefined}
                >
                  {s.name}
                </button>
              ))}
            </div>
            <div className="atlas-card space-y-2 p-4 text-sm" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <div><strong style={{ color: 'var(--ink-muted)' }}>Premise 1:</strong> {SYLLOGISMS[sylIdx].p1}</div>
              <div><strong style={{ color: 'var(--ink-muted)' }}>Premise 2:</strong> {SYLLOGISMS[sylIdx].p2}</div>
              <div className="border-t pt-2 font-editorial text-base font-semibold" style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}>
                {SYLLOGISMS[sylIdx].c}
              </div>
              <div className="pt-1 font-mono-archival text-xs font-semibold" style={{ color: SYLLOGISMS[sylIdx].valid ? 'var(--accent-3)' : 'var(--accent)' }}>
                {SYLLOGISMS[sylIdx].valid ? '✓ Structurally Valid' : '✕ Invalid Form'}
              </div>
              <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>{SYLLOGISMS[sylIdx].note}</p>
            </div>
          </div>

          <div className="space-y-4">
            <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent-2)' }}>
              Boole (1854) &rarr; Shannon (1937) &middot; Relays
            </span>
            <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
              Boolean Switching Circuit
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(['AND', 'OR', 'XOR', 'NAND'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGateType(g)}
                  className="atlas-btn px-2.5 py-1 font-mono-archival text-xs"
                  style={gateType === g ? { borderColor: 'var(--accent-2)', backgroundColor: 'var(--accent-2-soft)', color: 'var(--accent-2)', fontWeight: 700 } : undefined}
                >
                  {g}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setSwA((v) => (v ? 0 : 1))} className="atlas-btn flex-1 py-2 font-mono-archival text-xs font-semibold" style={swA ? { borderColor: 'var(--accent-3)', backgroundColor: 'var(--accent-3-soft)', color: 'var(--accent-3)' } : undefined}>
                Switch A: {swA ? 'CLOSED (1)' : 'OPEN (0)'}
              </button>
              <button type="button" onClick={() => setSwB((v) => (v ? 0 : 1))} className="atlas-btn flex-1 py-2 font-mono-archival text-xs font-semibold" style={swB ? { borderColor: 'var(--accent-3)', backgroundColor: 'var(--accent-3-soft)', color: 'var(--accent-3)' } : undefined}>
                Switch B: {swB ? 'CLOSED (1)' : 'OPEN (0)'}
              </button>
            </div>
            <div className="atlas-card flex items-center justify-between p-5" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <span className="font-mono-archival text-sm" style={{ color: 'var(--ink)' }}>
                {swA} {gateType} {swB} =
              </span>
              <span
                className="flex h-14 w-28 items-center justify-center border-2 font-mono-archival text-lg font-bold"
                style={{
                  borderRadius: 'var(--radius-sm)',
                  borderColor: gateOut ? 'var(--accent-3)' : 'var(--border)',
                  backgroundColor: gateOut ? 'var(--accent-3-soft)' : 'var(--surface)',
                  color: gateOut ? 'var(--accent-3)' : 'var(--ink-muted)',
                }}
              >
                {gateOut ? 'ON (1)' : 'OFF (0)'}
              </span>
            </div>
          </div>
        </figure>
      )}

      {/* PLATE IV: Interactive Turing Machine (1936) */}
      {plate === 'turing' && <TuringMachineLab />}

      {/* PLATE VI: Live XOR Backpropagation MLP (1986) */}
      {plate === 'backprop' && <XorBackpropLab />}

      {/* PLATE VII: 2D Convolution & Max-Pooling Lab (1989 / 2012) */}
      {plate === 'cnn' && <ConvolutionLab />}

      {/* PLATE IX: Bayes' Theorem & Softmax Temperature Sampler */}
      {plate === 'bayes' && <BayesSoftmaxLab />}

      {/* PLATE IV: Gradient Descent */}
      {plate === 'gradient' && (
        <figure className="atlas-card grid gap-6 p-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="border p-3" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            <svg viewBox="0 0 460 250" className="block h-auto w-full">
              {(() => {
                const toX = (v: number) => ((v + 3.5) / 7) * 420 + 20;
                const toY = (l: number) => 225 - Math.min(4.2, Math.max(0, l)) * 46;
                const pts = Array.from({ length: 120 }, (_, i) => {
                  const x = -3.4 + (i / 119) * 6.8;
                  return `${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(lossFn(x)).toFixed(1)}`;
                }).join(' ');
                return (
                  <>
                    <line x1="20" y1="225" x2="440" y2="225" stroke="var(--border)" strokeWidth="1" />
                    <path d={pts} fill="none" stroke="var(--accent-2)" strokeWidth="2.4" />
                    {trail.slice(1).map((x, idx) => {
                      const prev = trail[idx];
                      return (
                        <line
                          key={idx}
                          x1={toX(prev)}
                          y1={toY(lossFn(prev))}
                          x2={toX(x)}
                          y2={toY(lossFn(x))}
                          stroke="var(--accent)"
                          strokeWidth="1.5"
                          opacity="0.7"
                        />
                      );
                    })}
                    {trail.map((x, i) => (
                      <circle
                        key={i}
                        cx={toX(x)}
                        cy={toY(lossFn(x))}
                        r={i === trail.length - 1 ? 6 : 3}
                        fill={i === trail.length - 1 ? 'var(--accent)' : 'var(--surface)'}
                        stroke="var(--accent)"
                        strokeWidth="1.5"
                      />
                    ))}
                  </>
                );
              })()}
            </svg>
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
              Rumelhart, Hinton &amp; Williams (1986)
            </span>
            <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
              Gradient Descent Sandbox
            </h3>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="\theta_{t+1} = \theta_t - \eta\, \nabla_\theta L(\theta_t)" />
            </div>
            <label className="block text-xs" style={{ color: 'var(--ink-muted)' }}>
              Learning rate &eta; = <strong>{lr.toFixed(2)}</strong>
              <input type="range" min={0.05} max={1.35} step={0.05} value={lr} onChange={(e) => setLr(Number(e.target.value))} className="atlas-range mt-1.5 w-full" />
            </label>
            <div className="grid grid-cols-3 gap-2 font-mono-archival text-xs">
              <div className="atlas-card p-2.5"><span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>Step</span><strong>{trail.length - 1}</strong></div>
              <div className="atlas-card p-2.5"><span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>&theta;</span><strong>{currX.toFixed(2)}</strong></div>
              <div className="atlas-card p-2.5"><span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>Loss</span><strong>{currL.toFixed(2)}</strong></div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = Math.max(-3.4, Math.min(3.4, currX - lr * currG));
                  setTrail((p) => [...p, next]);
                }}
                className="atlas-btn px-3 py-1.5 text-xs font-medium"
              >
                Step +1
              </button>
              <button type="button" onClick={() => setAutoTrain((a) => !a)} className="atlas-btn-primary px-3 py-1.5 text-xs font-medium">
                {autoTrain ? 'Pause' : 'Auto-Train'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAutoTrain(false);
                  setTrail([-2.6]);
                }}
                className="atlas-btn px-3 py-1.5 text-xs"
              >
                Reset
              </button>
            </div>
            <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
              Try &eta; = 0.15 (smooth local minimum), &eta; = 0.45 (escapes bump), or &eta; = 1.15 (chaotic overshoot!).
            </p>
          </div>
        </figure>
      )}

      {/* PLATE V: Shannon Entropy */}
      {plate === 'entropy' && (
        <figure className="atlas-card grid gap-6 p-6 md:grid-cols-2">
          <div className="space-y-4">
            <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
              Claude Shannon (1948) &rarr; LLM Training Loss
            </span>
            <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
              Entropy &amp; Next-Token Uncertainty
            </h3>
            <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
              Adjust unnormalized weights for the next word completing <em>&ldquo;The cat sat on the ___&rdquo;</em>:
            </p>
            <div className="space-y-2.5">
              {entTokens.map((tok, i) => (
                <div key={tok} className="space-y-1">
                  <div className="flex justify-between font-mono-archival text-xs">
                    <span style={{ color: 'var(--ink)' }}>&ldquo;{tok}&rdquo;</span>
                    <span style={{ color: 'var(--accent-2)' }}>{(probs[i] * 100).toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={logits[i]}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setLogits((prev) => prev.map((x, idx) => (idx === i ? val : x)));
                    }}
                    className="atlas-range w-full"
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setLogits([98, 1, 1, 0, 0])} className="atlas-btn px-2.5 py-1 text-xs">Confident</button>
              <button type="button" onClick={() => setLogits([20, 20, 20, 20, 20])} className="atlas-btn px-2.5 py-1 text-xs">Uniform (Max)</button>
              <button type="button" onClick={() => setLogits([60, 20, 12, 5, 3])} className="atlas-btn px-2.5 py-1 text-xs">Reset</button>
            </div>
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="H(X) = -\sum_{x} p(x)\log_2 p(x)" />
            </div>
            <div className="atlas-card p-6 text-center" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <div className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--ink-muted)' }}>
                Current Shannon Entropy
              </div>
              <div className="font-editorial mt-2 text-5xl font-semibold" style={{ color: 'var(--accent)' }}>
                {entropy.toFixed(2)} <span className="text-xl" style={{ color: 'var(--ink-muted)' }}>bits</span>
              </div>
              <div className="mt-2 font-mono-archival text-xs" style={{ color: 'var(--ink-muted)' }}>
                Max possible: {maxEntropy.toFixed(2)} bits &middot; Certainty: {((1 - entropy / maxEntropy) * 100).toFixed(0)}%
              </div>
              <div className="mt-4 h-3 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--border)' }}>
                <div className="h-full transition-all" style={{ width: `${(entropy / maxEntropy) * 100}%`, backgroundColor: 'var(--accent)' }} />
              </div>
            </div>
          </div>
        </figure>
      )}

      {/* PLATE VI: Multi-language Self-Attention */}
      {plate === 'attention' && (
        <figure className="atlas-card space-y-5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border)' }}>
            <div>
              <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                Vaswani et al. (2017) &middot; Multilingual Tokens
              </span>
              <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
                Simulated Self-Attention Weights
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(ATT_SAMPLES) as Array<keyof typeof ATT_SAMPLES>).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setAttLang(code);
                    setFocusIdx(ATT_SAMPLES[code].defaultFocus);
                  }}
                  className="atlas-btn px-3 py-1 text-xs font-medium"
                  style={attLang === code ? { backgroundColor: 'var(--accent-2)', color: '#fff', borderColor: 'var(--accent-2)' } : undefined}
                >
                  {ATT_SAMPLES[code].label}
                </button>
              ))}
            </div>
          </div>

          <div
            dir={sample.dir}
            className="flex flex-wrap justify-center gap-2 border p-6"
            style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)', borderRadius: 'var(--radius-sm)' }}
          >
            {sample.tokens.map((tok, i) => {
              const w = weights[i] ?? 0;
              const isFocus = i === focusIdx;
              return (
                <button
                  key={`${tok}-${i}`}
                  type="button"
                  onClick={() => setFocusIdx(i)}
                  className="cursor-pointer border px-3.5 py-2.5 text-sm font-medium transition"
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    borderColor: isFocus ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: isFocus
                      ? 'var(--accent)'
                      : `color-mix(in srgb, var(--accent-2) ${Math.round(Math.min(0.65, w * 1.1) * 100)}%, var(--surface))`,
                    color: isFocus ? 'var(--accent-ink)' : 'var(--ink)',
                  }}
                >
                  <div>{tok}</div>
                  <div className="citation-ltr font-mono-archival text-[10px] opacity-85">{(w * 100).toFixed(0)}%</div>
                </button>
              );
            })}
          </div>

          <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <MathFormula display tex="\mathrm{Attention}(Q,K,V) = \mathrm{softmax}\!\left(\frac{QK^T}{\sqrt{d_k}}\right)V" />
          </div>
          <p className="text-center text-xs italic" style={{ color: 'var(--ink-muted)' }}>
            Click any token to inspect how self-attention distributes focus across words (illustrative weights across LTR &amp; RTL scripts).
          </p>
        </figure>
      )}
    </div>
  );
}
