import { useMemo, useState } from 'react';
import MathFormula from '../atlas/MathFormula';

export interface SelfAttentionCopy {
  eyebrow: string;
  title: string;
  headLabel: string;
  heads: string[];
  causalMask: string;
  scaleSqrtDk: string;
  matrixHeading: string;
  tokenHeading: string;
  hint: string;
}

// Semantic feature vectors [entity_agent, entity_object, action_verb, pronoun_or_attr] in R^4
// Each sentence has real token embeddings so QK^T / sqrt(d_k) computes genuine self-attention!
interface SentenceSample {
  label: string;
  dir: 'ltr' | 'rtl';
  tokens: string[];
  embeddings: number[][]; // N x 4
  defaultFocus: number;
}

const SAMPLES: Record<'en' | 'fa' | 'ar' | 'de' | 'fr' | 'nl' | 'zh', SentenceSample> = {
  en: {
    label: 'English',
    dir: 'ltr',
    tokens: ['The', 'engineer', 'trained', 'the', 'model', 'because', 'it', 'learned', 'fast'],
    embeddings: [
      [0.1, 0.1, 0.0, 0.1],
      [1.9, 0.2, 0.4, 0.2],
      [0.8, 0.8, 1.9, 0.3],
      [0.1, 0.2, 0.0, 0.1],
      [0.2, 2.0, 0.5, 0.9],
      [0.1, 0.2, 0.4, 0.3],
      [0.3, 1.9, 0.3, 1.6],
      [0.5, 1.1, 1.8, 1.2],
      [0.1, 0.5, 1.2, 1.5],
    ],
    defaultFocus: 6,
  },
  fa: {
    label: 'فارسی',
    dir: 'rtl',
    tokens: ['مهندس', 'مدل', 'را', 'آموزش', 'داد', 'چون', 'آن', 'سریع', 'یاد', 'گرفت'],
    embeddings: [
      [1.9, 0.2, 0.4, 0.2],
      [0.2, 2.0, 0.5, 0.9],
      [0.1, 0.3, 0.1, 0.1],
      [0.8, 0.9, 1.9, 0.4],
      [0.7, 0.6, 1.5, 0.3],
      [0.1, 0.2, 0.4, 0.3],
      [0.3, 1.9, 0.3, 1.6],
      [0.1, 0.5, 1.1, 1.5],
      [0.4, 1.2, 1.8, 1.1],
      [0.4, 0.9, 1.6, 0.9],
    ],
    defaultFocus: 6,
  },
  ar: {
    label: 'العربية',
    dir: 'rtl',
    tokens: ['درّب', 'المهندس', 'النموذج', 'لأنه', 'تعلّم', 'بسرعة'],
    embeddings: [
      [0.9, 0.9, 1.9, 0.3],
      [1.9, 0.2, 0.4, 0.2],
      [0.2, 2.0, 0.5, 0.9],
      [0.3, 1.9, 0.3, 1.6],
      [0.5, 1.1, 1.8, 1.2],
      [0.1, 0.5, 1.2, 1.5],
    ],
    defaultFocus: 3,
  },
  de: {
    label: 'Deutsch',
    dir: 'ltr',
    tokens: ['Der', 'Forscher', 'trainierte', 'das', 'Modell', 'weil', 'es', 'schnell', 'lernte'],
    embeddings: [
      [0.1, 0.1, 0.0, 0.1],
      [1.9, 0.2, 0.4, 0.2],
      [0.8, 0.8, 1.9, 0.3],
      [0.1, 0.2, 0.0, 0.1],
      [0.2, 2.0, 0.5, 0.9],
      [0.1, 0.2, 0.4, 0.3],
      [0.3, 1.9, 0.3, 1.6],
      [0.1, 0.5, 1.2, 1.5],
      [0.5, 1.1, 1.8, 1.2],
    ],
    defaultFocus: 6,
  },
  fr: {
    label: 'Français',
    dir: 'ltr',
    tokens: ['Le', 'chercheur', 'a', 'entraîné', 'le', 'modèle', 'car', 'il', 'apprenait', 'vite'],
    embeddings: [
      [0.1, 0.1, 0.0, 0.1],
      [1.9, 0.2, 0.4, 0.2],
      [0.2, 0.2, 0.7, 0.1],
      [0.8, 0.8, 1.9, 0.3],
      [0.1, 0.2, 0.0, 0.1],
      [0.2, 2.0, 0.5, 0.9],
      [0.1, 0.2, 0.4, 0.3],
      [0.3, 1.9, 0.3, 1.6],
      [0.5, 1.1, 1.8, 1.2],
      [0.1, 0.5, 1.2, 1.5],
    ],
    defaultFocus: 7,
  },
  nl: {
    label: 'Nederlands',
    dir: 'ltr',
    tokens: ['De', 'ingenieur', 'trainde', 'het', 'model', 'omdat', 'het', 'snel', 'leerde'],
    embeddings: [
      [0.1, 0.1, 0.0, 0.1],
      [1.9, 0.2, 0.4, 0.2],
      [0.8, 0.8, 1.9, 0.3],
      [0.1, 0.2, 0.0, 0.1],
      [0.2, 2.0, 0.5, 0.9],
      [0.1, 0.2, 0.4, 0.3],
      [0.3, 1.9, 0.3, 1.6],
      [0.1, 0.5, 1.2, 1.5],
      [0.5, 1.1, 1.8, 1.2],
    ],
    defaultFocus: 6,
  },
  zh: {
    label: '简体中文',
    dir: 'ltr',
    tokens: ['工程师', '训练了', '这个', '模型', '因为', '它', '学得', '很快'],
    embeddings: [
      [1.9, 0.2, 0.4, 0.2],
      [0.8, 0.8, 1.9, 0.3],
      [0.1, 0.2, 0.0, 0.1],
      [0.2, 2.0, 0.5, 0.9],
      [0.1, 0.2, 0.4, 0.3],
      [0.3, 1.9, 0.3, 1.6],
      [0.5, 1.1, 1.8, 1.2],
      [0.1, 0.5, 1.2, 1.5],
    ],
    defaultFocus: 5,
  },
};

// 3 real projection heads (W_Q, W_K: 4x4) + optional positional bias
const HEAD_MATRICES = [
  {
    // Head 1: Coreference & Object Binding (emphasizes dim 1 & 3)
    Wq: [
      [0.4, 0.0, 0.0, 0.0],
      [0.0, 1.5, 0.0, 0.6],
      [0.0, 0.0, 0.4, 0.0],
      [0.0, 1.2, 0.0, 0.5],
    ],
    Wk: [
      [0.4, 0.0, 0.0, 0.0],
      [0.0, 1.6, 0.0, 0.3],
      [0.0, 0.0, 0.4, 0.0],
      [0.0, 0.3, 0.0, 0.2],
    ],
    posDecay: 0.04,
  },
  {
    // Head 2: Subject–Verb Action Link (emphasizes dim 0 & 2)
    Wq: [
      [1.4, 0.0, 0.8, 0.0],
      [0.0, 0.3, 0.0, 0.0],
      [1.1, 0.0, 1.4, 0.0],
      [0.0, 0.0, 0.5, 0.3],
    ],
    Wk: [
      [1.5, 0.0, 0.5, 0.0],
      [0.0, 0.4, 0.0, 0.0],
      [0.5, 0.0, 1.3, 0.0],
      [0.0, 0.0, 0.3, 0.2],
    ],
    posDecay: 0.06,
  },
  {
    // Head 3: Local Syntactic Window (strong positional proximity)
    Wq: [
      [0.7, 0.0, 0.0, 0.0],
      [0.0, 0.7, 0.0, 0.0],
      [0.0, 0.0, 0.7, 0.0],
      [0.0, 0.0, 0.0, 0.7],
    ],
    Wk: [
      [0.7, 0.0, 0.0, 0.0],
      [0.0, 0.7, 0.0, 0.0],
      [0.0, 0.0, 0.7, 0.0],
      [0.0, 0.0, 0.0, 0.7],
    ],
    posDecay: 0.85,
  },
];

function matVec(M: number[][], v: number[]): number[] {
  return M.map((row) => row.reduce((acc, val, i) => acc + val * v[i], 0));
}

function dot(a: number[], b: number[]): number {
  return a.reduce((acc, v, i) => acc + v * b[i], 0);
}

export default function SelfAttentionLab({ copy }: { copy: SelfAttentionCopy }) {
  const [lang, setLang] = useState<keyof typeof SAMPLES>('en');
  const [headIdx, setHeadIdx] = useState(0);
  const [causal, setCausal] = useState(false);
  const [useScale, setUseScale] = useState(true);
  const [focusIdx, setFocusIdx] = useState(SAMPLES.en.defaultFocus);

  const sample = SAMPLES[lang];
  const head = HEAD_MATRICES[headIdx];

  // Exact Scaled Dot-Product Self-Attention matrix (N x N)
  const matrix = useMemo(() => {
    const dk = 4;
    const scale = useScale ? Math.sqrt(dk) : 0.45; // unscaled exaggerates dot-product saturation!
    const Q = sample.embeddings.map((e) => matVec(head.Wq, e));
    const K = sample.embeddings.map((e) => matVec(head.Wk, e));

    return Q.map((qVec, i) => {
      const scores = K.map((kVec, j) => {
        if (causal && j > i) return -1e9;
        const raw = dot(qVec, kVec) / scale - head.posDecay * Math.abs(i - j);
        return raw;
      });
      const validMax = Math.max(...scores);
      const exps = scores.map((s) => (s < -1e8 ? 0 : Math.exp(s - validMax)));
      const sum = exps.reduce((a, b) => a + b, 0) || 1;
      return exps.map((e) => e / sum);
    });
  }, [sample, head, causal, useScale]);

  const safeFocus = Math.min(focusIdx, sample.tokens.length - 1);
  const activeWeights = matrix[safeFocus] || [];

  return (
    <figure className="atlas-card space-y-5 p-6">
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
          {(Object.keys(SAMPLES) as Array<keyof typeof SAMPLES>).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => {
                setLang(code);
                setFocusIdx(SAMPLES[code].defaultFocus);
              }}
              className="atlas-btn px-2.5 py-1 text-xs font-medium"
              style={lang === code ? { backgroundColor: 'var(--accent-2)', color: '#fff', borderColor: 'var(--accent-2)' } : undefined}
            >
              {SAMPLES[code].label}
            </button>
          ))}
        </div>
      </div>

      {/* Head & Architecture Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono-archival text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.headLabel}</span>
          {copy.heads.map((hLabel, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setHeadIdx(i)}
              className="atlas-btn px-2.5 py-1 text-xs"
              style={headIdx === i ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' } : undefined}
            >
              {hLabel}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCausal((c) => !c)}
            className="atlas-btn px-2.5 py-1 font-mono-archival text-[11px]"
            style={causal ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)', color: 'var(--accent)', fontWeight: 600 } : undefined}
          >
            {copy.causalMask}: {causal ? 'GPT' : 'BERT'}
          </button>
          <button
            type="button"
            onClick={() => setUseScale((s) => !s)}
            className="atlas-btn px-2.5 py-1 font-mono-archival text-[11px]"
            style={useScale ? { borderColor: 'var(--accent-3)', backgroundColor: 'var(--accent-3-soft)', color: 'var(--accent-3)', fontWeight: 600 } : undefined}
          >
            {copy.scaleSqrtDk}: {useScale ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* Clickable Token Strip */}
      <div className="space-y-2">
        <div className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
          {copy.tokenHeading}
        </div>
        <div
          dir={sample.dir}
          className="flex flex-wrap justify-center gap-2 border p-5"
          style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)', borderRadius: 'var(--radius-sm)' }}
        >
          {sample.tokens.map((tok, i) => {
            const w = activeWeights[i] ?? 0;
            const isFocus = i === safeFocus;
            const isMasked = causal && i > safeFocus;
            return (
              <button
                key={`${tok}-${i}`}
                type="button"
                onClick={() => setFocusIdx(i)}
                className="cursor-pointer border px-3 py-2 text-sm font-medium transition"
                style={{
                  borderRadius: 'var(--radius-sm)',
                  borderColor: isFocus ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: isFocus
                    ? 'var(--accent)'
                    : isMasked
                    ? 'var(--surface)'
                    : `color-mix(in srgb, var(--accent-2) ${Math.round(Math.min(0.85, w * 1.45) * 100)}%, var(--surface))`,
                  color: isFocus ? 'var(--accent-ink)' : 'var(--ink)',
                  opacity: isMasked ? 0.35 : 1,
                }}
              >
                <div>{tok}</div>
                <div className="citation-ltr font-mono-archival text-[10px] opacity-85">
                  {isMasked ? '−∞' : `${(w * 100).toFixed(0)}%`}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live N x N Attention Heatmap Matrix */}
      <div className="space-y-2">
        <div className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
          {copy.matrixHeading}
        </div>
        <div className="overflow-x-auto border p-3" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
          <table className="mx-auto border-collapse font-mono-archival text-[10px]" dir="ltr">
            <thead>
              <tr>
                <th className="p-1 text-end opacity-60">Q \ K</th>
                {sample.tokens.map((t, j) => (
                  <th key={j} className="max-w-[56px] truncate px-1.5 py-1 text-center font-medium" style={{ color: 'var(--ink-muted)' }}>
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.map((row, i) => (
                <tr key={i}>
                  <td
                    onClick={() => setFocusIdx(i)}
                    className="cursor-pointer pe-2 text-end font-semibold"
                    style={{ color: i === safeFocus ? 'var(--accent)' : 'var(--ink)' }}
                  >
                    {sample.tokens[i]}
                  </td>
                  {row.map((w, j) => {
                    const masked = causal && j > i;
                    return (
                      <td key={j} className="p-0.5">
                        <button
                          type="button"
                          onClick={() => setFocusIdx(i)}
                          className="flex h-7 w-10 cursor-pointer items-center justify-center border text-[9px]"
                          style={{
                            borderColor: i === safeFocus ? 'var(--accent)' : 'var(--border)',
                            backgroundColor: masked
                              ? 'var(--surface)'
                              : `color-mix(in srgb, var(--accent-2) ${Math.round(Math.min(0.9, w * 1.4) * 100)}%, var(--surface))`,
                            color: masked ? 'var(--ink-muted)' : 'var(--ink)',
                            opacity: masked ? 0.35 : 1,
                          }}
                        >
                          {masked ? '·' : (w * 100).toFixed(0)}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
        <MathFormula display tex="\mathrm{Attention}(Q,K,V) = \mathrm{softmax}\!\left(\frac{QK^T}{\sqrt{d_k}} + M\right)V" />
      </div>
      <p className="text-center text-xs italic" style={{ color: 'var(--ink-muted)' }}>
        {copy.hint}
      </p>
    </figure>
  );
}
