import { useState } from 'react';
import MathFormula from '../atlas/MathFormula';

const VOCAB = [
  { token: 'hypothesis', logit: 4.2 },
  { token: 'algorithm', logit: 3.1 },
  { token: 'model', logit: 2.6 },
  { token: 'rocket', logit: 1.1 },
  { token: 'banana', logit: -0.4 },
];

export default function BayesSoftmaxLab() {
  // Bayes state (default: classic rare-disease base-rate paradox)
  const [prior, setPrior] = useState(0.01);       // P(H)
  const [sens, setSens] = useState(0.99);         // P(D | H)
  const [fpr, setFpr] = useState(0.05);           // P(D | ¬H)

  // Softmax Temperature & Top-k state
  const [temp, setTemp] = useState(1.0);
  const [topK, setTopK] = useState(5);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0, 0]);
  const [lastSample, setLastSample] = useState<string | null>(null);

  // Exact Bayes calculation
  const pDH = prior * sens;                       // True Positive probability
  const pDnotH = (1 - prior) * fpr;               // False Positive probability
  const pD = pDH + pDnotH;
  const posterior = pD > 0 ? pDH / pD : 0;

  // Natural frequency out of 1,000 people
  const tp = Math.round(pDH * 1000);
  const fp = Math.round(pDnotH * 1000);
  const fn = Math.round(prior * (1 - sens) * 1000);
  const tn = Math.max(0, 1000 - tp - fp - fn);

  // Softmax with exact temperature scaling + Top-k masking
  const scaled = VOCAB.map((v) => v.logit / temp);
  const maxLogit = Math.max(...scaled);
  const exps = scaled.map((z, i) => (i < topK ? Math.exp(z - maxLogit) : 0));
  const sumExp = exps.reduce((a, b) => a + b, 0) || 1;
  const probs = exps.map((e) => e / sumExp);
  const entropy = -probs.reduce((acc, p) => (p > 0 ? acc + p * Math.log2(p) : acc), 0);

  const sampleTokens = (n: number) => {
    const next = [...counts];
    let picked = VOCAB[0].token;
    for (let s = 0; s < n; s++) {
      const r = Math.random();
      let cum = 0;
      let idx = 0;
      for (let i = 0; i < probs.length; i++) {
        cum += probs[i];
        if (r <= cum) {
          idx = i;
          break;
        }
      }
      next[idx] += 1;
      picked = VOCAB[idx].token;
    }
    setCounts(next);
    setLastSample(picked);
  };

  const totalSamples = counts.reduce((a, b) => a + b, 0);

  return (
    <figure className="atlas-card grid gap-6 p-6 lg:grid-cols-2">
      {/* LEFT: Exact Bayes' Theorem Belief Updater */}
      <div className="space-y-4">
        <div>
          <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
            Thomas Bayes (1763) &middot; Inverse Probability
          </span>
          <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            Bayes&rsquo; Theorem Belief Updater
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5 text-[11px]">
          <button type="button" onClick={() => { setPrior(0.01); setSens(0.99); setFpr(0.05); }} className="atlas-btn px-2 py-1">Rare Disease (1%)</button>
          <button type="button" onClick={() => { setPrior(0.30); setSens(0.90); setFpr(0.08); }} className="atlas-btn px-2 py-1">Spam Filter (30%)</button>
          <button type="button" onClick={() => { setPrior(0.50); setSens(0.95); setFpr(0.05); }} className="atlas-btn px-2 py-1">Balanced (50%)</button>
        </div>

        <div className="space-y-2.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
          <label className="block">
            Prior P(H) = <strong>{(prior * 100).toFixed(1)}%</strong>
            <input type="range" min={0.005} max={0.95} step={0.005} value={prior} onChange={(e) => setPrior(Number(e.target.value))} className="atlas-range w-full" />
          </label>
          <label className="block">
            Sensitivity P(D | H) = <strong>{(sens * 100).toFixed(1)}%</strong>
            <input type="range" min={0.5} max={0.999} step={0.005} value={sens} onChange={(e) => setSens(Number(e.target.value))} className="atlas-range w-full" />
          </label>
          <label className="block">
            False Positive Rate P(D | &not;H) = <strong>{(fpr * 100).toFixed(1)}%</strong>
            <input type="range" min={0.005} max={0.4} step={0.005} value={fpr} onChange={(e) => setFpr(Number(e.target.value))} className="atlas-range w-full" />
          </label>
        </div>

        <div className="atlas-card p-4 text-center" style={{ backgroundColor: 'var(--surface-alt)' }}>
          <div className="font-mono-archival text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
            Posterior P(H | D) After Positive Evidence
          </div>
          <div className="font-editorial mt-1 text-4xl font-semibold" style={{ color: 'var(--accent)' }}>
            {(posterior * 100).toFixed(1)}%
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1 font-mono-archival text-[10px]">
            <div className="border p-1" style={{ borderColor: 'var(--border)' }}>TP: <strong>{tp}</strong></div>
            <div className="border p-1" style={{ borderColor: 'var(--border)' }}>FP: <strong>{fp}</strong></div>
            <div className="border p-1" style={{ borderColor: 'var(--border)' }}>FN: <strong>{fn}</strong></div>
            <div className="border p-1" style={{ borderColor: 'var(--border)' }}>TN: <strong>{tn}</strong></div>
          </div>
          <p className="mt-2 text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
            Out of 1,000 cases: {tp + fp} test positive, but only {tp} are true positives.
          </p>
        </div>

        <div className="atlas-card p-2.5" style={{ backgroundColor: 'var(--surface-alt)' }}>
          <MathFormula display tex="P(H \mid D) = \frac{P(D \mid H)\,P(H)}{P(D \mid H)\,P(H) + P(D \mid \neg H)\,P(\neg H)}" />
        </div>
      </div>

      {/* RIGHT: Softmax Temperature & Top-k Next-Token Sampling */}
      <div className="space-y-4">
        <div>
          <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent-2)' }}>
            Modern LLM Decoding &middot; Softmax, Temperature &amp; Top-k
          </span>
          <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            Next-Token Sampler
          </h3>
        </div>

        <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
          Prompt: <em>&ldquo;The scientist tested the ___&rdquo;</em> — watch how temperature reshapes probability sharpness and entropy:
        </p>

        <div className="grid grid-cols-2 gap-3 text-xs" style={{ color: 'var(--ink-muted)' }}>
          <label className="block">
            Temperature T = <strong>{temp.toFixed(2)}</strong>
            <input type="range" min={0.1} max={2.5} step={0.1} value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="atlas-range w-full" />
          </label>
          <label className="block">
            Top-k = <strong>{topK}</strong>
            <input type="range" min={1} max={5} step={1} value={topK} onChange={(e) => setTopK(Number(e.target.value))} className="atlas-range w-full" />
          </label>
        </div>

        <div className="space-y-2">
          {VOCAB.map((v, i) => {
            const p = probs[i];
            const masked = i >= topK;
            const empPct = totalSamples > 0 ? (counts[i] / totalSamples) * 100 : 0;
            return (
              <div key={v.token} className="space-y-0.5" style={{ opacity: masked ? 0.4 : 1 }}>
                <div className="flex justify-between font-mono-archival text-xs">
                  <span style={{ color: 'var(--ink)' }}>
                    &ldquo;{v.token}&rdquo; <span className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>(z={v.logit})</span>
                  </span>
                  <span style={{ color: 'var(--accent-2)' }}>
                    {(p * 100).toFixed(1)}%{totalSamples > 0 ? ` · ${counts[i]} (${empPct.toFixed(0)}%)` : ''}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--border)' }}>
                  <div className="h-full transition-all" style={{ width: `${p * 100}%`, backgroundColor: 'var(--accent-2)' }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => sampleTokens(1)} className="atlas-btn-primary px-3 py-1.5 text-xs font-semibold">Sample &times;1</button>
          <button type="button" onClick={() => sampleTokens(50)} className="atlas-btn px-3 py-1.5 text-xs font-medium">Sample &times;50</button>
          <button type="button" onClick={() => { setCounts([0, 0, 0, 0, 0]); setLastSample(null); }} className="atlas-btn px-3 py-1.5 text-xs">Clear</button>
          <span className="ms-auto font-mono-archival text-xs" style={{ color: 'var(--ink-muted)' }}>
            H = <strong style={{ color: 'var(--accent)' }}>{entropy.toFixed(2)} bits</strong>
          </span>
        </div>

        {lastSample && (
          <div className="atlas-card px-3 py-2 text-xs font-mono-archival" style={{ backgroundColor: 'var(--surface-alt)' }}>
            Last draw: &ldquo;The scientist tested the <strong style={{ color: 'var(--accent)' }}>{lastSample}</strong>&rdquo; ({totalSamples} total samples)
          </div>
        )}

        <div className="atlas-card p-2.5" style={{ backgroundColor: 'var(--surface-alt)' }}>
          <MathFormula display tex="p_i = \frac{\exp(z_i / T)}{\sum_j \exp(z_j / T)}" />
        </div>
      </div>
    </figure>
  );
}
