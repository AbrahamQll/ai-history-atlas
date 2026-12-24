import { useEffect, useMemo, useState } from 'react';
import MathFormula from '../atlas/MathFormula';

export interface HopfieldCopy {
  eyebrow: string;
  title: string;
  storedMemoriesLabel: string;
  patternNames: string[];
  corrupt20: string;
  corrupt40: string;
  eraseHalf: string;
  stepUpdate: string;
  relaxAll: string;
  energyLabel: string;
  matchLabel: string;
  stepCountLabel: string;
  energyChartLabel: string;
  hint: string;
}

const N = 7;
const TOTAL = N * N;

// 4 orthogonal-ish 7x7 binary (+1/-1) memories
const PATTERNS: number[][] = [
  // Letter A
  [
    -1, -1,  1,  1,  1, -1, -1,
    -1,  1, -1, -1, -1,  1, -1,
     1, -1, -1, -1, -1, -1,  1,
     1,  1,  1,  1,  1,  1,  1,
     1, -1, -1, -1, -1, -1,  1,
     1, -1, -1, -1, -1, -1,  1,
     1, -1, -1, -1, -1, -1,  1,
  ],
  // Letter T
  [
     1,  1,  1,  1,  1,  1,  1,
     1,  1,  1,  1,  1,  1,  1,
    -1, -1, -1,  1, -1, -1, -1,
    -1, -1, -1,  1, -1, -1, -1,
    -1, -1, -1,  1, -1, -1, -1,
    -1, -1, -1,  1, -1, -1, -1,
    -1, -1, -1,  1, -1, -1, -1,
  ],
  // Cross / Plus
  [
    -1, -1,  1,  1,  1, -1, -1,
    -1, -1,  1,  1,  1, -1, -1,
     1,  1,  1,  1,  1,  1,  1,
     1,  1,  1,  1,  1,  1,  1,
     1,  1,  1,  1,  1,  1,  1,
    -1, -1,  1,  1,  1, -1, -1,
    -1, -1,  1,  1,  1, -1, -1,
  ],
  // Frame / Square
  [
     1,  1,  1,  1,  1,  1,  1,
     1, -1, -1, -1, -1, -1,  1,
     1, -1, -1, -1, -1, -1,  1,
     1, -1, -1, -1, -1, -1,  1,
     1, -1, -1, -1, -1, -1,  1,
     1, -1, -1, -1, -1, -1,  1,
     1,  1,  1,  1,  1,  1,  1,
  ],
];

function computeWeights(patterns: number[][]): number[][] {
  const W: number[][] = Array.from({ length: TOTAL }, () => Array(TOTAL).fill(0));
  const P = patterns.length;
  for (let i = 0; i < TOTAL; i++) {
    for (let j = 0; j < TOTAL; j++) {
      if (i === j) continue;
      let sum = 0;
      for (const pat of patterns) sum += pat[i] * pat[j];
      W[i][j] = sum / P;
    }
  }
  return W;
}

function calcEnergy(state: number[], W: number[][]): number {
  let E = 0;
  for (let i = 0; i < TOTAL; i++) {
    for (let j = i + 1; j < TOTAL; j++) {
      E -= W[i][j] * state[i] * state[j];
    }
  }
  return E;
}

export default function HopfieldLab({ copy }: { copy: HopfieldCopy }) {
  const W = useMemo(() => computeWeights(PATTERNS), []);
  const [selectedPat, setSelectedPat] = useState(0);
  const [state, setState] = useState<number[]>(() => {
    const p = [...PATTERNS[0]];
    // Start slightly corrupted so user can immediately click Relax!
    for (const idx of [1, 5, 11, 18, 25, 32, 39, 44]) p[idx] *= -1;
    return p;
  });
  const [energyHist, setEnergyHist] = useState<number[]>(() => [calcEnergy(PATTERNS[0], computeWeights(PATTERNS))]);
  const [steps, setSteps] = useState(0);
  const [relaxing, setRelaxing] = useState(false);

  const loadPattern = (idx: number) => {
    setRelaxing(false);
    setSelectedPat(idx);
    const next = [...PATTERNS[idx]];
    setState(next);
    setSteps(0);
    setEnergyHist([calcEnergy(next, W)]);
  };

  const corrupt = (rate: number) => {
    setRelaxing(false);
    const next = state.map((v) => (Math.random() < rate ? -v : v));
    setState(next);
    setSteps(0);
    setEnergyHist([calcEnergy(next, W)]);
  };

  const eraseHalf = () => {
    setRelaxing(false);
    const next = state.map((v, i) => (i >= Math.floor(TOTAL / 2) ? -1 : v));
    setState(next);
    setSteps(0);
    setEnergyHist([calcEnergy(next, W)]);
  };

  const toggleCell = (idx: number) => {
    setRelaxing(false);
    const next = state.map((v, i) => (i === idx ? -v : v));
    setState(next);
    setEnergyHist((h) => [...h, calcEnergy(next, W)].slice(-40));
  };

  // Asynchronous Hopfield update sweep of 7 neurons (guaranteed Lyapunov descent!)
  const stepUpdate = () => {
    const next = [...state];
    let flipped = 0;
    const order = Array.from({ length: TOTAL }, (_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    for (const idx of order) {
      let field = 0;
      for (let j = 0; j < TOTAL; j++) field += W[idx][j] * next[j];
      const newVal = field >= 0 ? 1 : -1;
      if (newVal !== next[idx]) {
        next[idx] = newVal;
        flipped++;
        if (flipped >= 6) break;
      }
    }
    setState(next);
    setSteps((s) => s + 1);
    setEnergyHist((h) => [...h, calcEnergy(next, W)].slice(-40));
    if (flipped === 0) setRelaxing(false);
  };

  useEffect(() => {
    if (!relaxing) return;
    const t = setTimeout(stepUpdate, 180);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [relaxing, state]);

  const currEnergy = calcEnergy(state, W);
  const bestMatch = useMemo(() => {
    let bestIdx = 0;
    let bestSim = -1;
    PATTERNS.forEach((pat, idx) => {
      const overlap = pat.reduce((acc, v, i) => acc + (v === state[i] ? 1 : 0), 0) / TOTAL;
      const sim = Math.max(overlap, 1 - overlap); // Hopfield stores +/- symmetric attractors
      if (sim > bestSim) {
        bestSim = sim;
        bestIdx = idx;
      }
    });
    return { idx: bestIdx, pct: Math.round(bestSim * 100) };
  }, [state]);

  const minE = Math.min(...energyHist, currEnergy) - 1;
  const maxE = Math.max(...energyHist, currEnergy) + 1;

  return (
    <figure className="atlas-card space-y-6 p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border)' }}>
        <div>
          <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
            {copy.eyebrow}
          </span>
          <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            {copy.title}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono-archival text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.storedMemoriesLabel}</span>
          {PATTERNS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => loadPattern(i)}
              className="atlas-btn px-2.5 py-1 text-xs"
              style={selectedPat === i ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' } : undefined}
            >
              {copy.patternNames[i]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        {/* Interactive 7x7 Spin Grid */}
        <div className="flex flex-col items-center justify-center space-y-3">
          <div dir="ltr" className="inline-grid grid-cols-7 gap-1.5 border p-3" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            {state.map((spin, i) => (
              <button
                key={i}
                type="button"
                onClick={() => toggleCell(i)}
                className="h-9 w-9 cursor-pointer border font-mono-archival text-[10px] font-bold transition"
                style={{
                  borderRadius: 'var(--radius-sm)',
                  borderColor: spin === 1 ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: spin === 1 ? 'var(--accent)' : 'var(--surface)',
                  color: spin === 1 ? 'var(--accent-ink)' : 'var(--ink-muted)',
                }}
              >
                {spin === 1 ? '+1' : '−1'}
              </button>
            ))}
          </div>
          <p className="text-center text-[11px] italic" style={{ color: 'var(--ink-muted)' }}>
            {copy.hint}
          </p>
        </div>

        {/* Controls & Lyapunov Energy */}
        <div className="flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => corrupt(0.2)} className="atlas-btn px-3 py-1.5 text-xs">{copy.corrupt20}</button>
              <button type="button" onClick={() => corrupt(0.4)} className="atlas-btn px-3 py-1.5 text-xs">{copy.corrupt40}</button>
              <button type="button" onClick={eraseHalf} className="atlas-btn px-3 py-1.5 text-xs">{copy.eraseHalf}</button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={stepUpdate} className="atlas-btn px-3.5 py-2 text-xs font-semibold">
                {copy.stepUpdate}
              </button>
              <button type="button" onClick={() => setRelaxing(true)} className="atlas-btn-primary px-4 py-2 text-xs font-semibold">
                {copy.relaxAll}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 font-mono-archival text-xs">
              <div className="atlas-card p-2.5">
                <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.energyLabel}</span>
                <strong className="citation-ltr">{currEnergy.toFixed(1)}</strong>
              </div>
              <div className="atlas-card p-2.5">
                <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.matchLabel}</span>
                <strong style={{ color: bestMatch.pct === 100 ? 'var(--accent-3)' : 'var(--accent-2)' }}>
                  {copy.patternNames[bestMatch.idx]} ({bestMatch.pct}%)
                </strong>
              </div>
              <div className="atlas-card p-2.5">
                <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.stepCountLabel}</span>
                <strong>{steps}</strong>
              </div>
            </div>

            {/* Energy Landscape Descent Plot */}
            <div className="border p-3" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
              <div className="mb-1 font-mono-archival text-[10px] uppercase tracking-[0.12em]" style={{ color: 'var(--ink-muted)' }}>
                {copy.energyChartLabel}
              </div>
              <svg viewBox="0 0 240 68" className="block h-auto w-full">
                <line x1="8" y1="60" x2="232" y2="60" stroke="var(--border)" strokeWidth="1" />
                {energyHist.length > 1 && (
                  <path
                    d={energyHist
                      .map((e, i) => {
                        const x = 8 + (i / Math.max(1, energyHist.length - 1)) * 224;
                        const y = 58 - ((e - minE) / Math.max(1e-4, maxE - minE)) * 48;
                        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                      })
                      .join(' ')}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.2"
                  />
                )}
              </svg>
            </div>
          </div>

          <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <MathFormula display tex="E(s) = -\frac{1}{2}\sum_{i \neq j} W_{ij} s_i s_j, \qquad s_i \leftarrow \mathrm{sign}\!\left(\sum_j W_{ij} s_j\right)" />
          </div>
        </div>
      </div>
    </figure>
  );
}
