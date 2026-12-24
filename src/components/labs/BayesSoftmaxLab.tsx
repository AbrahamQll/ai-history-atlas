import { useState } from 'react';
import MathFormula from '../atlas/MathFormula';
import type { AtlasSections } from '../atlas/constants';

const LOGITS = [4.2, 3.1, 2.6, 1.1, -0.4];

export default function BayesSoftmaxLab({ copy }: { copy: AtlasSections['labs']['bayes'] }) {
  const [prior, setPrior] = useState(0.01);
  const [sens, setSens] = useState(0.99);
  const [fpr, setFpr] = useState(0.05);

  const [temp, setTemp] = useState(1.0);
  const [topK, setTopK] = useState(5);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0, 0]);
  const [lastSampleIdx, setLastSampleIdx] = useState<number | null>(null);

  const pDH = prior * sens;
  const pDnotH = (1 - prior) * fpr;
  const pD = pDH + pDnotH;
  const posterior = pD > 0 ? pDH / pD : 0;

  const tp = Math.round(pDH * 1000);
  const fp = Math.round(pDnotH * 1000);
  const fn = Math.round(prior * (1 - sens) * 1000);
  const tn = Math.max(0, 1000 - tp - fp - fn);

  const scaled = LOGITS.map((z) => z / temp);
  const maxLogit = Math.max(...scaled);
  const exps = scaled.map((z, i) => (i < topK ? Math.exp(z - maxLogit) : 0));
  const sumExp = exps.reduce((a, b) => a + b, 0) || 1;
  const probs = exps.map((e) => e / sumExp);
  const entropy = -probs.reduce((acc, p) => (p > 0 ? acc + p * Math.log2(p) : acc), 0);

  const sampleTokens = (n: number) => {
    const next = [...counts];
    let picked = 0;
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
      picked = idx;
    }
    setCounts(next);
    setLastSampleIdx(picked);
  };

  const totalSamples = counts.reduce((a, b) => a + b, 0);
  const casesText = copy.casesSummary
    .replace('{pos}', String(tp + fp))
    .replace('{tp}', String(tp));

  return (
    <figure className="atlas-card grid gap-6 p-6 lg:grid-cols-2">
      {/* LEFT: Exact Bayes' Theorem Belief Updater */}
      <div className="space-y-4">
        <div>
          <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
            {copy.bayesEyebrow}
          </span>
          <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            {copy.bayesTitle}
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5 text-[11px]">
          <button type="button" onClick={() => { setPrior(0.01); setSens(0.99); setFpr(0.05); }} className="atlas-btn px-2 py-1">{copy.presetRare}</button>
          <button type="button" onClick={() => { setPrior(0.30); setSens(0.90); setFpr(0.08); }} className="atlas-btn px-2 py-1">{copy.presetSpam}</button>
          <button type="button" onClick={() => { setPrior(0.50); setSens(0.95); setFpr(0.05); }} className="atlas-btn px-2 py-1">{copy.presetBalanced}</button>
        </div>

        <div className="space-y-2.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
          <label className="block">
            {copy.priorLabel} <strong>{(prior * 100).toFixed(1)}%</strong>
            <input type="range" min={0.005} max={0.95} step={0.005} value={prior} onChange={(e) => setPrior(Number(e.target.value))} className="atlas-range w-full" />
          </label>
          <label className="block">
            {copy.sensLabel} <strong>{(sens * 100).toFixed(1)}%</strong>
            <input type="range" min={0.5} max={0.999} step={0.005} value={sens} onChange={(e) => setSens(Number(e.target.value))} className="atlas-range w-full" />
          </label>
          <label className="block">
            {copy.fprLabel} <strong>{(fpr * 100).toFixed(1)}%</strong>
            <input type="range" min={0.005} max={0.4} step={0.005} value={fpr} onChange={(e) => setFpr(Number(e.target.value))} className="atlas-range w-full" />
          </label>
        </div>

        <div className="atlas-card p-4 text-center" style={{ backgroundColor: 'var(--surface-alt)' }}>
          <div className="font-mono-archival text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
            {copy.posteriorLabel}
          </div>
          <div className="font-editorial mt-1 text-4xl font-semibold" style={{ color: 'var(--accent)' }}>
            {(posterior * 100).toFixed(1)}%
          </div>
          <div className="citation-ltr mt-2 grid grid-cols-4 gap-1 font-mono-archival text-[10px]">
            <div className="border p-1" style={{ borderColor: 'var(--border)' }}>TP: <strong>{tp}</strong></div>
            <div className="border p-1" style={{ borderColor: 'var(--border)' }}>FP: <strong>{fp}</strong></div>
            <div className="border p-1" style={{ borderColor: 'var(--border)' }}>FN: <strong>{fn}</strong></div>
            <div className="border p-1" style={{ borderColor: 'var(--border)' }}>TN: <strong>{tn}</strong></div>
          </div>
          <p className="mt-2 text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
            {casesText}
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
            {copy.softmaxEyebrow}
          </span>
          <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            {copy.softmaxTitle}
          </h3>
        </div>

        <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
          {copy.promptPrefix} <em>{copy.promptText}</em> {copy.promptSuffix}
        </p>

        <div className="grid grid-cols-2 gap-3 text-xs" style={{ color: 'var(--ink-muted)' }}>
          <label className="block">
            {copy.tempLabel} <strong>{temp.toFixed(2)}</strong>
            <input type="range" min={0.1} max={2.5} step={0.1} value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="atlas-range w-full" />
          </label>
          <label className="block">
            {copy.topKLabel} <strong>{topK}</strong>
            <input type="range" min={1} max={5} step={1} value={topK} onChange={(e) => setTopK(Number(e.target.value))} className="atlas-range w-full" />
          </label>
        </div>

        <div className="space-y-2">
          {copy.vocab.map((token, i) => {
            const p = probs[i];
            const masked = i >= topK;
            const empPct = totalSamples > 0 ? (counts[i] / totalSamples) * 100 : 0;
            return (
              <div key={token + i} className="space-y-0.5" style={{ opacity: masked ? 0.4 : 1 }}>
                <div className="flex justify-between font-mono-archival text-xs">
                  <span style={{ color: 'var(--ink)' }}>
                    &ldquo;{token}&rdquo; <span className="citation-ltr text-[10px]" style={{ color: 'var(--ink-muted)' }}>(z={LOGITS[i]})</span>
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
          <button type="button" onClick={() => sampleTokens(1)} className="atlas-btn-primary px-3 py-1.5 text-xs font-semibold">{copy.sample1}</button>
          <button type="button" onClick={() => sampleTokens(50)} className="atlas-btn px-3 py-1.5 text-xs font-medium">{copy.sample50}</button>
          <button type="button" onClick={() => { setCounts([0, 0, 0, 0, 0]); setLastSampleIdx(null); }} className="atlas-btn px-3 py-1.5 text-xs">{copy.clear}</button>
          <span className="ms-auto font-mono-archival text-xs" style={{ color: 'var(--ink-muted)' }}>
            H = <strong style={{ color: 'var(--accent)' }}>{entropy.toFixed(2)} {copy.bits}</strong>
          </span>
        </div>

        {lastSampleIdx !== null && (
          <div className="atlas-card px-3 py-2 text-xs font-mono-archival" style={{ backgroundColor: 'var(--surface-alt)' }}>
            {copy.lastDrawPrefix} <strong style={{ color: 'var(--accent)' }}>{copy.vocab[lastSampleIdx]}</strong>&rdquo; ({totalSamples} {copy.totalSamplesSuffix})
          </div>
        )}

        <div className="atlas-card p-2.5" style={{ backgroundColor: 'var(--surface-alt)' }}>
          <MathFormula display tex="p_i = \frac{\exp(z_i / T)}{\sum_j \exp(z_j / T)}" />
        </div>
      </div>
    </figure>
  );
}
