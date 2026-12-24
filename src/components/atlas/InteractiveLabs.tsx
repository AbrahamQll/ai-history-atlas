import { useEffect, useState } from 'react';
import MathFormula from './MathFormula';
import RichText from './RichText';
import TuringMachineLab from '../labs/TuringMachineLab';
import XorBackpropLab from '../labs/XorBackpropLab';
import ConvolutionLab from '../labs/ConvolutionLab';
import BayesSoftmaxLab from '../labs/BayesSoftmaxLab';
import OptimizerRaceLab from '../labs/OptimizerRaceLab';
import SelfAttentionLab from '../labs/SelfAttentionLab';
import KMeansLab from '../labs/KMeansLab';
import RegressionLab from '../labs/RegressionLab';
import SvmKernelLab from '../labs/SvmKernelLab';
import HopfieldLab from '../labs/HopfieldLab';
import QLearningLab from '../labs/QLearningLab';
import BpeLmLab from '../labs/BpeLmLab';
import type { AtlasSections } from './constants';

export type LabId =
  | 'llull'
  | 'neuron'
  | 'logic'
  | 'turing'
  | 'gradient'
  | 'backprop'
  | 'cnn'
  | 'entropy'
  | 'bayes'
  | 'attention'
  | 'kmeans'
  | 'regression'
  | 'svm'
  | 'hopfield'
  | 'qlearning'
  | 'bpe';

type LabCategory = 'all' | 'foundations' | 'ml' | 'neural' | 'rl-genai';

const LAB_ITEMS: Array<{ id: LabId; cat: Exclude<LabCategory, 'all'> }> = [
  { id: 'llull', cat: 'foundations' },
  { id: 'neuron', cat: 'neural' },
  { id: 'logic', cat: 'foundations' },
  { id: 'turing', cat: 'foundations' },
  { id: 'gradient', cat: 'neural' },
  { id: 'backprop', cat: 'neural' },
  { id: 'cnn', cat: 'neural' },
  { id: 'entropy', cat: 'ml' },
  { id: 'bayes', cat: 'ml' },
  { id: 'attention', cat: 'rl-genai' },
  { id: 'kmeans', cat: 'ml' },
  { id: 'regression', cat: 'ml' },
  { id: 'svm', cat: 'ml' },
  { id: 'hopfield', cat: 'neural' },
  { id: 'qlearning', cat: 'rl-genai' },
  { id: 'bpe', cat: 'rl-genai' },
];

const XOR_DATA = [
  { x1: 0, x2: 0, t: 0 },
  { x1: 0, x2: 1, t: 1 },
  { x1: 1, x2: 0, t: 1 },
  { x1: 1, x2: 1, t: 0 },
];

export default function InteractiveLabs({
  initialLab = 'turing',
  onLabChange,
  copy,
}: {
  initialLab?: LabId;
  onLabChange?: (lab: LabId) => void;
  copy: AtlasSections['labs'];
}) {
  const [plate, setPlate] = useState<LabId>(initialLab);
  const [category, setCategory] = useState<LabCategory>('all');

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

  // Plate VIII state — Entropy
  const [logits, setLogits] = useState([60, 20, 12, 5, 3]);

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

  const correctCount = XOR_DATA.filter(
    (r) => (w1 * r.x1 + w2 * r.x2 + bias >= 0 ? 1 : 0) === targetVal(r.x1, r.x2)
  ).length;

  const visibleLabs = category === 'all' ? LAB_ITEMS : LAB_ITEMS.filter((item) => item.cat === category);
  const llull = copy.llull;
  const neuron = copy.neuron;
  const logic = copy.logic;
  const ent = copy.entropy;

  return (
    <div className="space-y-6">
      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(['all', 'foundations', 'ml', 'neural', 'rl-genai'] as LabCategory[]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className="atlas-btn px-3 py-1.5 text-xs font-semibold"
            style={
              category === cat
                ? { backgroundColor: 'var(--ink)', color: 'var(--bg)', borderColor: 'var(--ink)' }
                : undefined
            }
          >
            {copy.categories[cat]}
          </button>
        ))}
      </div>

      {/* Lab Picker Strip */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {visibleLabs.map(({ id }) => {
          const p = copy.plates[id];
          const active = plate === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => selectPlate(id)}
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
                {llull.ringA.map((word, i) => {
                  const a = (i * 60 - 90) * (Math.PI / 180);
                  return (
                    <text key={word} x={160 + 118 * Math.cos(a)} y={160 + 118 * Math.sin(a)} textAnchor="middle" dominantBaseline="middle" fill="var(--accent)" fontSize="11" fontFamily="var(--font-display)" fontWeight="600">
                      {word}
                    </text>
                  );
                })}
              </g>
              <g transform={`rotate(${-r2 * 60} 160 160)`} style={{ transition: 'transform 0.45s cubic-bezier(0.22,1,0.36,1)' }}>
                <circle cx="160" cy="160" r="96" fill="var(--bg)" stroke="var(--border-strong)" strokeWidth="1.2" />
                {llull.ringB.map((word, i) => {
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
                {llull.ringC.map((word, i) => {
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
              {llull.eyebrow}
            </span>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              {llull.titlePrefix} <em>{llull.titleEm}</em> {llull.titleSuffix}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {llull.desc}
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setR1((v) => (v + 1) % 6)} className="atlas-btn px-3 py-1.5 text-xs font-medium" style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}>{llull.turnOuter}</button>
              <button type="button" onClick={() => setR2((v) => (v + 1) % 6)} className="atlas-btn px-3 py-1.5 text-xs font-medium" style={{ borderColor: 'var(--accent-2)', color: 'var(--accent-2)' }}>{llull.turnMiddle}</button>
              <button type="button" onClick={() => setR3((v) => (v + 1) % 6)} className="atlas-btn px-3 py-1.5 text-xs font-medium">{llull.turnInner}</button>
              <button
                type="button"
                onClick={() => {
                  setR1(Math.floor(Math.random() * 6));
                  setR2(Math.floor(Math.random() * 6));
                  setR3(Math.floor(Math.random() * 6));
                }}
                className="atlas-btn-primary px-3 py-1.5 text-xs font-medium"
              >
                {llull.spinAll}
              </button>
            </div>
            <div className="atlas-card p-4 text-center" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <div className="font-mono-archival text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--ink-muted)' }}>
                {llull.alignedLabel}
              </div>
              <div className="font-editorial mt-2 text-2xl font-semibold">
                <span style={{ color: 'var(--accent)' }}>{llull.ringA[r1]}</span>
                <span style={{ color: 'var(--ink-muted)' }}> &middot; </span>
                <span style={{ color: 'var(--accent-2)' }}>{llull.ringB[r2]}</span>
                <span style={{ color: 'var(--ink-muted)' }}> &middot; </span>
                <span style={{ color: 'var(--ink)' }}>{llull.ringC[r3]}</span>
              </div>
              <div className="mt-1 font-mono-archival text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                {llull.totalCombos}
              </div>
            </div>
          </div>
        </figure>
      )}

      {/* PLATE II: 1943 vs 1958 Neuron */}
      {plate === 'neuron' && (
        <figure className="atlas-card space-y-6 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border)' }}>
            <div>
              <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                {neuron.eyebrow}
              </span>
              <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
                {neuron.title}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setMode('1943')}
                className="atlas-btn px-3 py-1.5 text-xs font-medium"
                style={mode === '1943' ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' } : undefined}
              >
                {neuron.mode1943}
              </button>
              <button
                type="button"
                onClick={() => setMode('1958')}
                className="atlas-btn px-3 py-1.5 text-xs font-medium"
                style={mode === '1958' ? { backgroundColor: 'var(--accent-2)', color: '#fff', borderColor: 'var(--accent-2)' } : undefined}
              >
                {neuron.mode1958}
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => setX1(x1 ? 0 : 1)} className="atlas-btn px-3 py-1.5 font-mono-archival text-xs font-semibold" style={x1 ? { borderColor: 'var(--accent-3)', backgroundColor: 'var(--accent-3-soft)', color: 'var(--accent-3)' } : undefined}>x₁ = {x1}</button>
                <button type="button" onClick={() => setX2(x2 ? 0 : 1)} className="atlas-btn px-3 py-1.5 font-mono-archival text-xs font-semibold" style={x2 ? { borderColor: 'var(--accent-3)', backgroundColor: 'var(--accent-3-soft)', color: 'var(--accent-3)' } : undefined}>x₂ = {x2}</button>
                {mode === '1943' && (
                  <button type="button" onClick={() => setInhib(inhib ? 0 : 1)} className="atlas-btn px-3 py-1.5 font-mono-archival text-xs font-semibold" style={inhib ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' } : undefined}>
                    {neuron.inhibitoryVeto} = {inhib}
                  </button>
                )}
              </div>

              {mode === '1943' ? (
                <div className="space-y-3 text-sm">
                  <label className="block text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {neuron.thresholdLabel} <strong>{theta}</strong> {neuron.thresholdNote}
                    <input type="range" min={1} max={2} step={1} value={theta} onChange={(e) => setTheta(Number(e.target.value))} className="atlas-range mt-1.5 w-full" />
                  </label>
                  <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
                    <MathFormula display tex="y = \mathbf{1}\!\left[(x_1 + x_2 \ge \theta) \land (\text{inhib} = 0)\right]" />
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    <RichText text={neuron.rule1943Hint} />
                  </p>
                </div>
              ) : (
                <div className="space-y-3 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  <label className="block">w₁ = <strong>{w1.toFixed(2)}</strong><input type="range" min={-2} max={2} step={0.05} value={w1} onChange={(e) => setW1(Number(e.target.value))} className="atlas-range w-full" /></label>
                  <label className="block">w₂ = <strong>{w2.toFixed(2)}</strong><input type="range" min={-2} max={2} step={0.05} value={w2} onChange={(e) => setW2(Number(e.target.value))} className="atlas-range w-full" /></label>
                  <label className="block">{neuron.biasLabel} <strong>{bias.toFixed(2)}</strong><input type="range" min={-2} max={2} step={0.05} value={bias} onChange={(e) => setBias(Number(e.target.value))} className="atlas-range w-full" /></label>
                  <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
                    <MathFormula display tex={`z = (${w1.toFixed(2)})(${x1}) + (${w2.toFixed(2)})(${x2}) + (${bias.toFixed(2)}) = ${pScore.toFixed(2)}`} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="font-mono-archival uppercase">{neuron.trainTarget}</span>
                    {(['AND', 'OR', 'XOR'] as const).map((g) => (
                      <button key={g} type="button" onClick={() => setTargetGate(g)} className="atlas-btn px-2 py-1 font-mono-archival" style={targetGate === g ? { borderColor: 'var(--accent-2)', color: 'var(--accent-2)', fontWeight: 700 } : undefined}>
                        {g}
                      </button>
                    ))}
                    <button type="button" onClick={trainOneEpoch} className="atlas-btn-primary ms-auto px-3 py-1 font-medium">
                      {neuron.trainOneEpoch}
                    </button>
                  </div>
                </div>
              )}
            </div>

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
                  <div className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>{neuron.outputLabel}</div>
                  <div className="font-editorial text-xl font-semibold" style={{ color: fires ? 'var(--accent-3)' : 'var(--ink-muted)' }}>
                    {fires ? neuron.fires : neuron.silent}
                  </div>
                </div>
              </div>

              {mode === '1958' && (
                <div className="overflow-x-auto border" style={{ borderColor: 'var(--border)', borderRadius: 'var(--radius-sm)' }}>
                  <table className="archival-table text-xs">
                    <thead>
                      <tr><th>x₁</th><th>x₂</th><th>{neuron.colTarget} ({targetGate})</th><th>{neuron.colPredicted}</th><th>{neuron.colStatus}</th></tr>
                    </thead>
                    <tbody>
                      {XOR_DATA.map((r) => {
                        const pred = w1 * r.x1 + w2 * r.x2 + bias >= 0 ? 1 : 0;
                        const tgt = targetVal(r.x1, r.x2);
                        const ok = pred === tgt;
                        return (
                          <tr key={`${r.x1}-${r.x2}`} className="font-mono-archival">
                            <td>{r.x1}</td><td>{r.x2}</td><td>{tgt}</td><td>{pred}</td>
                            <td style={{ color: ok ? 'var(--accent-3)' : 'var(--accent)', fontWeight: 600 }}>{ok ? neuron.match : neuron.error}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <div className="px-3 py-2 text-[11px]" style={{ backgroundColor: 'var(--surface-alt)', color: 'var(--ink-secondary)' }}>
                    {neuron.scoreLabel} <strong>{correctCount}/4</strong>.{' '}
                    {targetGate === 'XOR' ? neuron.xorNote : neuron.linearNote}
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
              {logic.sylEyebrow}
            </span>
            <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
              {logic.sylTitle}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {logic.syllogisms.map((s, i) => (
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
              <div><strong style={{ color: 'var(--ink-muted)' }}>{logic.premise1}</strong> {logic.syllogisms[sylIdx].p1}</div>
              <div><strong style={{ color: 'var(--ink-muted)' }}>{logic.premise2}</strong> {logic.syllogisms[sylIdx].p2}</div>
              <div className="border-t pt-2 font-editorial text-base font-semibold" style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}>
                {logic.syllogisms[sylIdx].c}
              </div>
              <div className="pt-1 font-mono-archival text-xs font-semibold" style={{ color: logic.syllogisms[sylIdx].valid ? 'var(--accent-3)' : 'var(--accent)' }}>
                {logic.syllogisms[sylIdx].valid ? logic.validLabel : logic.invalidLabel}
              </div>
              <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>{logic.syllogisms[sylIdx].note}</p>
            </div>
          </div>

          <div className="space-y-4">
            <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent-2)' }}>
              {logic.relayEyebrow}
            </span>
            <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
              {logic.relayTitle}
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
                {logic.switchA} {swA ? logic.closed : logic.open}
              </button>
              <button type="button" onClick={() => setSwB((v) => (v ? 0 : 1))} className="atlas-btn flex-1 py-2 font-mono-archival text-xs font-semibold" style={swB ? { borderColor: 'var(--accent-3)', backgroundColor: 'var(--accent-3-soft)', color: 'var(--accent-3)' } : undefined}>
                {logic.switchB} {swB ? logic.closed : logic.open}
              </button>
            </div>
            <div className="atlas-card flex items-center justify-between p-5" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <span className="citation-ltr font-mono-archival text-sm" style={{ color: 'var(--ink)' }}>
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
                {gateOut ? logic.onLabel : logic.offLabel}
              </span>
            </div>
          </div>
        </figure>
      )}

      {/* STANDALONE FUNCTIONAL LABS */}
      {plate === 'turing' && <TuringMachineLab copy={copy.turing} />}
      {plate === 'gradient' && <OptimizerRaceLab copy={copy.optimizerRace} />}
      {plate === 'backprop' && <XorBackpropLab copy={copy.backprop} />}
      {plate === 'cnn' && <ConvolutionLab copy={copy.cnn} />}
      {plate === 'bayes' && <BayesSoftmaxLab copy={copy.bayes} />}
      {plate === 'attention' && <SelfAttentionLab copy={copy.selfAttention} />}
      {plate === 'kmeans' && <KMeansLab copy={copy.kmeans} />}
      {plate === 'regression' && <RegressionLab copy={copy.regression} />}
      {plate === 'svm' && <SvmKernelLab copy={copy.svm} />}
      {plate === 'hopfield' && <HopfieldLab copy={copy.hopfield} />}
      {plate === 'qlearning' && <QLearningLab copy={copy.qlearning} />}
      {plate === 'bpe' && <BpeLmLab copy={copy.bpe} />}

      {/* PLATE VIII: Shannon Entropy */}
      {plate === 'entropy' && (
        <figure className="atlas-card grid gap-6 p-6 md:grid-cols-2">
          <div className="space-y-4">
            <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
              {ent.eyebrow}
            </span>
            <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
              {ent.title}
            </h3>
            <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
              {ent.descPrefix} <em>{ent.descPrompt}</em>:
            </p>
            <div className="space-y-2.5">
              {ent.tokens.map((tok, i) => (
                <div key={tok + i} className="space-y-1">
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
              <button type="button" onClick={() => setLogits([98, 1, 1, 0, 0])} className="atlas-btn px-2.5 py-1 text-xs">{ent.confident}</button>
              <button type="button" onClick={() => setLogits([20, 20, 20, 20, 20])} className="atlas-btn px-2.5 py-1 text-xs">{ent.uniformMax}</button>
              <button type="button" onClick={() => setLogits([60, 20, 12, 5, 3])} className="atlas-btn px-2.5 py-1 text-xs">{ent.reset}</button>
            </div>
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="H(X) = -\sum_{x} p(x)\log_2 p(x)" />
            </div>
            <div className="atlas-card p-6 text-center" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <div className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--ink-muted)' }}>
                {ent.currentLabel}
              </div>
              <div className="font-editorial mt-2 text-5xl font-semibold" style={{ color: 'var(--accent)' }}>
                {entropy.toFixed(2)} <span className="text-xl" style={{ color: 'var(--ink-muted)' }}>{ent.bits}</span>
              </div>
              <div className="mt-2 font-mono-archival text-xs" style={{ color: 'var(--ink-muted)' }}>
                {ent.maxPossible} {maxEntropy.toFixed(2)} {ent.bits} &middot; {ent.certainty} {((1 - entropy / maxEntropy) * 100).toFixed(0)}%
              </div>
              <div className="mt-4 h-3 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--border)' }}>
                <div className="h-full transition-all" style={{ width: `${(entropy / maxEntropy) * 100}%`, backgroundColor: 'var(--accent)' }} />
              </div>
            </div>
          </div>
        </figure>
      )}
    </div>
  );
}
