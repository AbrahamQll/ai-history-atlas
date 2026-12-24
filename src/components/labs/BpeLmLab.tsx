import { useMemo, useState } from 'react';
import MathFormula from '../atlas/MathFormula';

export interface BpeLmCopy {
  eyebrow: string;
  title: string;
  bpeHeading: string;
  corpusPresets: string[];
  mergesLabel: string;
  stepMerge: string;
  resetMerges: string;
  vocabSizeLabel: string;
  tokenCountLabel: string;
  compressionLabel: string;
  topPairLabel: string;
  noMorePairs: string;
  lmHeading: string;
  orderLabel: string;
  tempLabel: string;
  generateBtn: string;
  resetGen: string;
  nextProbsLabel: string;
  generatedLabel: string;
}

const CORPUS_TEXTS = [
  'learning machines learn patterns from language and reasoning patterns in neural learning machines',
  'attention is all you need because self attention connects tokens across sequences with learned attention weights',
  'function trainModel(data) { return model.learn(data.tokens).predict(data.next); }',
];

const TOKEN_COLORS = [
  'rgba(212, 162, 89, 0.25)',
  'rgba(88, 179, 166, 0.25)',
  'rgba(137, 180, 104, 0.25)',
  'rgba(124, 110, 230, 0.25)',
  'rgba(224, 122, 95, 0.25)',
];

function runBpe(text: string, numMerges: number) {
  let tokens = Array.from(text).map((ch) => (ch === ' ' ? '▁' : ch));
  const initialCount = tokens.length;
  const merges: Array<{ a: string; b: string; count: number; merged: string }> = [];

  for (let m = 0; m < numMerges; m++) {
    const pairCounts = new Map<string, { a: string; b: string; count: number }>();
    for (let i = 0; i < tokens.length - 1; i++) {
      const a = tokens[i];
      const b = tokens[i + 1];
      const key = `${a}\u0000${b}`;
      const existing = pairCounts.get(key);
      if (existing) existing.count++;
      else pairCounts.set(key, { a, b, count: 1 });
    }
    let best: { a: string; b: string; count: number } | null = null;
    for (const entry of pairCounts.values()) {
      if (entry.count >= 2 && (!best || entry.count > best.count)) {
        best = entry;
      }
    }
    if (!best) break;
    const merged = best.a + best.b;
    merges.push({ ...best, merged });
    const nextTokens: string[] = [];
    for (let i = 0; i < tokens.length; i++) {
      if (i < tokens.length - 1 && tokens[i] === best.a && tokens[i + 1] === best.b) {
        nextTokens.push(merged);
        i++;
      } else {
        nextTokens.push(tokens[i]);
      }
    }
    tokens = nextTokens;
  }

  const vocab = new Set(tokens);
  return { tokens, initialCount, merges, vocabSize: vocab.size };
}

function buildCharLm(text: string, order: number) {
  const counts = new Map<string, Map<string, number>>();
  for (let i = 0; i < text.length - order; i++) {
    const ctx = text.slice(i, i + order);
    const next = text[i + order];
    let map = counts.get(ctx);
    if (!map) {
      map = new Map();
      counts.set(ctx, map);
    }
    map.set(next, (map.get(next) || 0) + 1);
  }
  return counts;
}

function getNextDist(model: Map<string, Map<string, number>>, ctx: string, temp: number) {
  const map = model.get(ctx);
  if (!map || map.size === 0) return [];
  const entries = [...map.entries()];
  // Softmax over log-counts scaled by 1/T
  const logits = entries.map(([, c]) => Math.log(c) / Math.max(0.15, temp));
  const maxL = Math.max(...logits);
  const exps = logits.map((l) => Math.exp(l - maxL));
  const sum = exps.reduce((a, b) => a + b, 0) || 1;
  return entries
    .map(([ch, c], i) => ({ ch, count: c, prob: exps[i] / sum }))
    .sort((a, b) => b.prob - a.prob);
}

export default function BpeLmLab({ copy }: { copy: BpeLmCopy }) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [text, setText] = useState(CORPUS_TEXTS[0]);
  const [merges, setMerges] = useState(8);

  // LM state
  const [order, setOrder] = useState(2);
  const [temp, setTemp] = useState(0.8);
  const [generated, setGenerated] = useState(() => CORPUS_TEXTS[0].slice(0, 12));

  const bpe = useMemo(() => runBpe(text, merges), [text, merges]);
  const lm = useMemo(() => buildCharLm(text, order), [text, order]);

  const currentCtx = generated.slice(-order);
  const nextDist = useMemo(() => getNextDist(lm, currentCtx, temp), [lm, currentCtx, temp]);

  const sampleNextChars = (n: number) => {
    let out = generated;
    for (let s = 0; s < n; s++) {
      const ctx = out.slice(-order);
      const dist = getNextDist(lm, ctx, temp);
      if (dist.length === 0) {
        // fallback restart from corpus seed
        const fallback = text.slice(0, order);
        out += ' ' + fallback;
        continue;
      }
      const r = Math.random();
      let cum = 0;
      let chosen = dist[0].ch;
      for (const item of dist) {
        cum += item.prob;
        if (r <= cum) {
          chosen = item.ch;
          break;
        }
      }
      out += chosen;
    }
    setGenerated(out.slice(-140));
  };

  const ratio = bpe.initialCount > 0 ? ((1 - bpe.tokens.length / bpe.initialCount) * 100).toFixed(0) : '0';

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
        <div className="flex flex-wrap gap-1.5">
          {copy.corpusPresets.map((label, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setPresetIdx(i);
                setText(CORPUS_TEXTS[i]);
                setGenerated(CORPUS_TEXTS[i].slice(0, 12));
              }}
              className="atlas-btn px-2.5 py-1 text-xs"
              style={presetIdx === i ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' } : undefined}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Editable Corpus */}
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (e.target.value.length >= order) setGenerated(e.target.value.slice(0, Math.min(12, e.target.value.length)));
        }}
        rows={2}
        className="atlas-input citation-ltr w-full p-3 font-mono-archival text-xs"
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* LEFT: Live BPE Subword Tokenizer */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>{copy.bpeHeading}</h4>
            <div className="flex gap-1.5">
              <button type="button" onClick={() => setMerges((m) => Math.min(25, m + 1))} className="atlas-btn-primary px-2.5 py-1 text-xs font-semibold">
                {copy.stepMerge}
              </button>
              <button type="button" onClick={() => setMerges(0)} className="atlas-btn px-2.5 py-1 text-xs">
                {copy.resetMerges}
              </button>
            </div>
          </div>

          <label className="block text-xs" style={{ color: 'var(--ink-muted)' }}>
            {copy.mergesLabel} <strong>{bpe.merges.length}</strong> / {merges}
            <input type="range" min={0} max={25} step={1} value={merges} onChange={(e) => setMerges(Number(e.target.value))} className="atlas-range mt-1 w-full" />
          </label>

          <div className="grid grid-cols-3 gap-2 font-mono-archival text-xs">
            <div className="atlas-card p-2">
              <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.tokenCountLabel}</span>
              <strong>{bpe.tokens.length}</strong> <span className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>/ {bpe.initialCount}</span>
            </div>
            <div className="atlas-card p-2">
              <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.vocabSizeLabel}</span>
              <strong>{bpe.vocabSize}</strong>
            </div>
            <div className="atlas-card p-2">
              <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.compressionLabel}</span>
              <strong style={{ color: 'var(--accent-3)' }}>−{ratio}%</strong>
            </div>
          </div>

          {/* Colored Token Stream */}
          <div dir="ltr" className="flex flex-wrap gap-1 border p-3 font-mono-archival text-xs" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            {bpe.tokens.map((tok, i) => (
              <span
                key={i}
                className="border px-1.5 py-0.5"
                style={{
                  borderRadius: 'var(--radius-sm)',
                  borderColor: 'var(--border)',
                  backgroundColor: tok.length > 1 ? TOKEN_COLORS[i % TOKEN_COLORS.length] : 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                {tok}
              </span>
            ))}
          </div>

          {/* Recent Merge Log */}
          <div className="atlas-card p-3 font-mono-archival text-[11px]" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <div className="mb-1 text-[9px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
              {copy.topPairLabel}
            </div>
            {bpe.merges.length === 0 ? (
              <div style={{ color: 'var(--ink-muted)' }}>{copy.noMorePairs}</div>
            ) : (
              <div className="citation-ltr flex flex-wrap gap-1.5">
                {bpe.merges.slice(-6).map((m, i) => (
                  <span key={i} className="border px-1.5 py-0.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
                    ({m.a}, {m.b}) → <strong style={{ color: 'var(--accent)' }}>{m.merged}</strong> ×{m.count}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Live Autoregressive N-Gram Softmax Language Model */}
        <div className="flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <h4 className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>{copy.lmHeading}</h4>

            <div className="grid grid-cols-2 gap-3 text-xs" style={{ color: 'var(--ink-muted)' }}>
              <label className="block">
                {copy.orderLabel} <strong>n = {order}</strong>
                <input type="range" min={1} max={4} step={1} value={order} onChange={(e) => setOrder(Number(e.target.value))} className="atlas-range w-full" />
              </label>
              <label className="block">
                {copy.tempLabel} <strong>T = {temp.toFixed(2)}</strong>
                <input type="range" min={0.2} max={2.0} step={0.1} value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="atlas-range w-full" />
              </label>
            </div>

            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => sampleNextChars(1)} className="atlas-btn px-3 py-1.5 text-xs font-medium">+1</button>
              <button type="button" onClick={() => sampleNextChars(20)} className="atlas-btn-primary px-3.5 py-1.5 text-xs font-semibold">{copy.generateBtn}</button>
              <button type="button" onClick={() => setGenerated(text.slice(0, Math.min(12, text.length)))} className="atlas-btn px-3 py-1.5 text-xs">{copy.resetGen}</button>
            </div>

            <div className="atlas-card space-y-1.5 p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <div className="font-mono-archival text-[9px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
                {copy.generatedLabel}
              </div>
              <div className="citation-ltr break-all font-mono-archival text-xs leading-relaxed" style={{ color: 'var(--ink)' }}>
                {generated.slice(0, Math.max(0, generated.length - order))}
                <span className="px-0.5 font-bold underline" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
                  {currentCtx}
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="font-mono-archival text-[10px] uppercase tracking-[0.12em]" style={{ color: 'var(--ink-muted)' }}>
                {copy.nextProbsLabel} <span className="citation-ltr">&ldquo;{currentCtx}&rdquo;</span>
              </div>
              {nextDist.slice(0, 5).map((item) => (
                <div key={item.ch} className="space-y-0.5">
                  <div className="flex justify-between font-mono-archival text-[11px]">
                    <span className="citation-ltr" style={{ color: 'var(--ink)' }}>{item.ch === ' ' ? '▁ (space)' : `'${item.ch}'`}</span>
                    <span style={{ color: 'var(--accent-2)' }}>{(item.prob * 100).toFixed(1)}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--border)' }}>
                    <div className="h-full transition-all" style={{ width: `${item.prob * 100}%`, backgroundColor: 'var(--accent-2)' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <MathFormula display tex="P(x_t \mid x_{t-n:t-1}) = \mathrm{softmax}\!\left(\frac{\log \mathrm{count}(x_{t-n:t})}{T}\right)" />
          </div>
        </div>
      </div>
    </figure>
  );
}
