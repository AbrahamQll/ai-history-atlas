import { useState } from 'react';

export default function NeuronLab() {
  const [mode, setMode] = useState<'1943' | '1958'>('1943');

  // 1943 McCulloch–Pitts state
  const [x1, setX1] = useState(1);
  const [x2, setX2] = useState(1);
  const [inhibitory, setInhibitory] = useState(0);
  const [theta, setTheta] = useState(2);

  // 1958 Rosenblatt Perceptron state
  const [w1, setW1] = useState(0.8);
  const [w2, setW2] = useState(0.4);
  const [bias, setBias] = useState(-0.7);

  const mpSum = x1 + x2;
  const mpFires = inhibitory === 0 && mpSum >= theta;

  const pScore = w1 * x1 + w2 * x2 + bias;
  const pFires = pScore >= 0;

  const fires = mode === '1943' ? mpFires : pFires;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setMode('1943')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
            mode === '1943'
              ? 'bg-amber-500 text-slate-950'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          1943 · McCulloch–Pitts
        </button>
        <button
          onClick={() => setMode('1958')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
            mode === '1958'
              ? 'bg-sky-500 text-slate-950'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          1958 · Rosenblatt Perceptron
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setX1(x1 ? 0 : 1)}
              className={`rounded-lg px-3 py-1.5 font-mono text-sm ${
                x1 ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
              }`}
            >
              x₁ = {x1}
            </button>
            <button
              onClick={() => setX2(x2 ? 0 : 1)}
              className={`rounded-lg px-3 py-1.5 font-mono text-sm ${
                x2 ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
              }`}
            >
              x₂ = {x2}
            </button>
            {mode === '1943' && (
              <button
                onClick={() => setInhibitory(inhibitory ? 0 : 1)}
                className={`rounded-lg px-3 py-1.5 font-mono text-sm ${
                  inhibitory ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                Inhibit = {inhibitory}
              </button>
            )}
          </div>

          {mode === '1943' ? (
            <div className="space-y-2 text-sm text-slate-300">
              <label className="block">
                Threshold θ = <span className="font-mono">{theta}</span>
                <input
                  type="range" min={1} max={2} step={1} value={theta}
                  onChange={(e) => setTheta(Number(e.target.value))}
                  className="mt-1 w-full accent-amber-500"
                />
              </label>
              <p className="citation-ltr rounded-lg bg-slate-950 p-3 font-mono text-xs text-amber-300">
                Rule: (x₁ + x₂ ≥ θ) AND (Inhibit == 0) → {mpSum} ≥ {theta} &amp; {inhibitory === 0 ? 'true' : 'VETO'}
              </p>
              <p className="text-xs text-slate-400">
                No learnable weights! Inhibition is an absolute veto.
              </p>
            </div>
          ) : (
            <div className="space-y-2 text-sm text-slate-300">
              <label className="block">
                Weight w₁ = <span className="font-mono">{w1.toFixed(1)}</span>
                <input
                  type="range" min={-2} max={2} step={0.1} value={w1}
                  onChange={(e) => setW1(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-500"
                />
              </label>
              <label className="block">
                Weight w₂ = <span className="font-mono">{w2.toFixed(1)}</span>
                <input
                  type="range" min={-2} max={2} step={0.1} value={w2}
                  onChange={(e) => setW2(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-500"
                />
              </label>
              <label className="block">
                Bias b = <span className="font-mono">{bias.toFixed(1)}</span>
                <input
                  type="range" min={-2} max={2} step={0.1} value={bias}
                  onChange={(e) => setBias(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-500"
                />
              </label>
              <p className="citation-ltr rounded-lg bg-slate-950 p-3 font-mono text-xs text-sky-300">
                z = ({w1.toFixed(1)}·{x1}) + ({w2.toFixed(1)}·{x2}) + ({bias.toFixed(1)}) = {pScore.toFixed(2)}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-slate-950 p-6">
          <div
            className={`flex h-28 w-28 items-center justify-center rounded-full border-4 font-mono text-3xl font-bold transition ${
              fires
                ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300 shadow-lg shadow-emerald-500/20'
                : 'border-slate-700 bg-slate-900 text-slate-500'
            }`}
          >
            {fires ? '1' : '0'}
          </div>
          <p className="mt-4 text-sm font-semibold text-slate-200">
            {fires ? 'FIRES (Output = 1)' : 'SILENT (Output = 0)'}
          </p>
        </div>
      </div>
    </div>
  );
}