import { useMemo, useState } from 'react';
import MathFormula from '../atlas/MathFormula';

export interface SvmCopy {
  eyebrow: string;
  title: string;
  presetsLabel: string;
  presets: string[];
  kernelLabel: string;
  kernelLinear: string;
  kernelRbf: string;
  cLabel: string;
  gammaLabel: string;
  placeClassLabel: string;
  classPos: string;
  classNeg: string;
  reset: string;
  accuracyLabel: string;
  svCountLabel: string;
  marginNote: string;
  canvasHint: string;
}

interface Sample {
  x: number; // [-1, 1]
  y: number; // [-1, 1]
  label: 1 | -1;
}

function makeSvmPreset(idx: number): Sample[] {
  if (idx === 0) {
    // Linearly separable
    return [
      { x: -0.7, y: 0.6, label: 1 }, { x: -0.5, y: 0.4, label: 1 }, { x: -0.35, y: 0.72, label: 1 },
      { x: -0.65, y: 0.15, label: 1 }, { x: -0.25, y: 0.3, label: 1 }, { x: -0.8, y: 0.35, label: 1 },
      { x: 0.65, y: -0.55, label: -1 }, { x: 0.45, y: -0.35, label: -1 }, { x: 0.3, y: -0.68, label: -1 },
      { x: 0.72, y: -0.15, label: -1 }, { x: 0.22, y: -0.25, label: -1 }, { x: 0.55, y: -0.75, label: -1 },
    ];
  }
  if (idx === 1) {
    // Concentric circles (requires RBF kernel!)
    const pts: Sample[] = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      pts.push({ x: 0.24 * Math.cos(a), y: 0.24 * Math.sin(a), label: 1 });
    }
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.15;
      pts.push({ x: 0.72 * Math.cos(a), y: 0.72 * Math.sin(a), label: -1 });
    }
    return pts;
  }
  // XOR 4-quadrant clusters
  return [
    { x: -0.55, y: 0.55, label: 1 }, { x: -0.38, y: 0.42, label: 1 }, { x: -0.68, y: 0.35, label: 1 },
    { x: 0.55, y: -0.55, label: 1 }, { x: 0.38, y: -0.42, label: 1 }, { x: 0.68, y: -0.35, label: 1 },
    { x: 0.55, y: 0.55, label: -1 }, { x: 0.38, y: 0.42, label: -1 }, { x: 0.68, y: 0.35, label: -1 },
    { x: -0.55, y: -0.55, label: -1 }, { x: -0.38, y: -0.42, label: -1 }, { x: -0.68, y: -0.35, label: -1 },
  ];
}

function kernelFn(a: { x: number; y: number }, b: { x: number; y: number }, type: 'linear' | 'rbf', gamma: number) {
  if (type === 'linear') return a.x * b.x + a.y * b.y;
  const d2 = (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
  return Math.exp(-gamma * d2);
}

// Simplified SMO solver for exact dual SVM
function trainSvm(data: Sample[], type: 'linear' | 'rbf', C: number, gamma: number) {
  const n = data.length;
  const alphas = Array(n).fill(0);
  let b = 0;
  if (n < 2) return { alphas, b };

  const K: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => kernelFn(data[i], data[j], type, gamma))
  );

  const predictRaw = (idx: number) => {
    let s = b;
    for (let j = 0; j < n; j++) s += alphas[j] * data[j].label * K[j][idx];
    return s;
  };

  let passes = 0;
  const maxPasses = 28;
  const tol = 1e-3;
  let totalIters = 0;

  while (passes < maxPasses && totalIters < 500) {
    let numChanged = 0;
    totalIters++;
    for (let i = 0; i < n; i++) {
      const yi = data[i].label;
      const Ei = predictRaw(i) - yi;
      if ((yi * Ei < -tol && alphas[i] < C) || (yi * Ei > tol && alphas[i] > 0)) {
        const j = (i + 1 + (totalIters % Math.max(1, n - 1))) % n;
        if (j === i) continue;
        const yj = data[j].label;
        const Ej = predictRaw(j) - yj;
        const aiOld = alphas[i];
        const ajOld = alphas[j];

        let L: number;
        let H: number;
        if (yi !== yj) {
          L = Math.max(0, ajOld - aiOld);
          H = Math.min(C, C + ajOld - aiOld);
        } else {
          L = Math.max(0, aiOld + ajOld - C);
          H = Math.min(C, aiOld + ajOld);
        }
        if (L === H) continue;

        const eta = 2 * K[i][j] - K[i][i] - K[j][j];
        if (eta >= 0) continue;

        let ajNew = ajOld - (yj * (Ei - Ej)) / eta;
        ajNew = Math.max(L, Math.min(H, ajNew));
        if (Math.abs(ajNew - ajOld) < 1e-4) continue;

        const aiNew = aiOld + yi * yj * (ajOld - ajNew);
        const b1 = b - Ei - yi * (aiNew - aiOld) * K[i][i] - yj * (ajNew - ajOld) * K[i][j];
        const b2 = b - Ej - yi * (aiNew - aiOld) * K[i][j] - yj * (ajNew - ajOld) * K[j][j];

        if (aiNew > 0 && aiNew < C) b = b1;
        else if (ajNew > 0 && ajNew < C) b = b2;
        else b = (b1 + b2) / 2;

        alphas[i] = aiNew;
        alphas[j] = ajNew;
        numChanged++;
      }
    }
    passes = numChanged === 0 ? passes + 1 : 0;
  }

  return { alphas, b };
}

export default function SvmKernelLab({ copy }: { copy: SvmCopy }) {
  const [preset, setPreset] = useState(1);
  const [data, setData] = useState<Sample[]>(() => makeSvmPreset(1));
  const [kernel, setKernel] = useState<'linear' | 'rbf'>('rbf');
  const [C, setC] = useState(4.0);
  const [gamma, setGamma] = useState(2.2);
  const [brush, setBrush] = useState<1 | -1>(1);

  const model = useMemo(() => trainSvm(data, kernel, C, gamma), [data, kernel, C, gamma]);

  const scorePoint = (x: number, y: number) => {
    let s = model.b;
    for (let i = 0; i < data.length; i++) {
      if (model.alphas[i] > 1e-4) {
        s += model.alphas[i] * data[i].label * kernelFn(data[i], { x, y }, kernel, gamma);
      }
    }
    return s;
  };

  const accuracy = useMemo(() => {
    if (data.length === 0) return 0;
    const ok = data.filter((d) => (scorePoint(d.x, d.y) >= 0 ? 1 : -1) === d.label).length;
    return Math.round((ok / data.length) * 100);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, model, kernel, gamma]);

  const svCount = model.alphas.filter((a) => a > 1e-3).length;

  const gridN = 28;
  const cells = useMemo(() => {
    const arr: Array<{ r: number; c: number; val: number }> = [];
    for (let r = 0; r < gridN; r++) {
      for (let c = 0; c < gridN; c++) {
        const x = -1 + ((c + 0.5) / gridN) * 2;
        const y = 1 - ((r + 0.5) / gridN) * 2;
        arr.push({ r, c, val: scorePoint(x, y) });
      }
    }
    return arr;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, model, kernel, gamma]);

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(-0.94, Math.min(0.94, ((e.clientX - rect.left) / rect.width) * 2 - 1));
    const y = Math.max(-0.94, Math.min(0.94, 1 - ((e.clientY - rect.top) / rect.height) * 2));
    setData((prev) => [...prev, { x, y, label: brush }]);
  };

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
          <span className="font-mono-archival text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.presetsLabel}</span>
          {copy.presets.map((label, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setPreset(i);
                setData(makeSvmPreset(i));
              }}
              className="atlas-btn px-2.5 py-1 text-xs"
              style={preset === i ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' } : undefined}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-2">
          <div className="overflow-hidden border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            <svg viewBox="0 0 360 360" onClick={handleSvgClick} className="block h-auto w-full cursor-crosshair select-none">
              {cells.map((cell) => {
                const sz = 360 / gridN;
                const inMargin = Math.abs(cell.val) <= 1.0;
                const isBoundary = Math.abs(cell.val) <= 0.16;
                const intensity = Math.min(0.55, Math.abs(cell.val) * 0.25 + 0.08);
                return (
                  <rect
                    key={`${cell.r}-${cell.c}`}
                    x={cell.c * sz}
                    y={cell.r * sz}
                    width={sz + 0.5}
                    height={sz + 0.5}
                    fill={
                      isBoundary
                        ? 'var(--ink)'
                        : cell.val >= 0
                        ? 'var(--accent-2)'
                        : 'var(--accent)'
                    }
                    opacity={isBoundary ? 0.55 : inMargin ? intensity * 0.45 : intensity}
                  />
                );
              })}

              {data.map((d, i) => {
                const cx = ((d.x + 1) / 2) * 360;
                const cy = ((1 - d.y) / 2) * 360;
                const isSV = model.alphas[i] > 1e-3;
                return (
                  <g key={i}>
                    {isSV && (
                      <circle cx={cx} cy={cy} r="10.5" fill="none" stroke="var(--ink)" strokeWidth="2" strokeDasharray="3 2" />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r="6"
                      fill={d.label === 1 ? 'var(--accent-2)' : 'var(--accent)'}
                      stroke="var(--surface)"
                      strokeWidth="1.6"
                    />
                  </g>
                );
              })}
            </svg>
          </div>
          <p className="text-[11px] italic" style={{ color: 'var(--ink-muted)' }}>
            {copy.canvasHint}
          </p>
        </div>

        <div className="flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono-archival text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.kernelLabel}</span>
              <button
                type="button"
                onClick={() => setKernel('linear')}
                className="atlas-btn px-3 py-1.5 font-medium"
                style={kernel === 'linear' ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' } : undefined}
              >
                {copy.kernelLinear}
              </button>
              <button
                type="button"
                onClick={() => setKernel('rbf')}
                className="atlas-btn px-3 py-1.5 font-medium"
                style={kernel === 'rbf' ? { borderColor: 'var(--accent-2)', backgroundColor: 'var(--accent-2-soft)', color: 'var(--accent-2)' } : undefined}
              >
                {copy.kernelRbf}
              </button>
            </div>

            <label className="block text-xs" style={{ color: 'var(--ink-muted)' }}>
              {copy.cLabel} <strong>C = {C.toFixed(1)}</strong>
              <input type="range" min={0.2} max={15} step={0.2} value={C} onChange={(e) => setC(Number(e.target.value))} className="atlas-range mt-1 w-full" />
            </label>

            {kernel === 'rbf' && (
              <label className="block text-xs" style={{ color: 'var(--ink-muted)' }}>
                {copy.gammaLabel} <strong>γ = {gamma.toFixed(1)}</strong>
                <input type="range" min={0.3} max={8} step={0.1} value={gamma} onChange={(e) => setGamma(Number(e.target.value))} className="atlas-range mt-1 w-full" />
              </label>
            )}

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono-archival text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.placeClassLabel}</span>
              <button
                type="button"
                onClick={() => setBrush(1)}
                className="atlas-btn px-2.5 py-1 font-mono-archival"
                style={brush === 1 ? { borderColor: 'var(--accent-2)', backgroundColor: 'var(--accent-2-soft)', color: 'var(--accent-2)', fontWeight: 700 } : undefined}
              >
                {copy.classPos}
              </button>
              <button
                type="button"
                onClick={() => setBrush(-1)}
                className="atlas-btn px-2.5 py-1 font-mono-archival"
                style={brush === -1 ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)', color: 'var(--accent)', fontWeight: 700 } : undefined}
              >
                {copy.classNeg}
              </button>
              <button type="button" onClick={() => setData(makeSvmPreset(preset))} className="atlas-btn ms-auto px-2.5 py-1">
                {copy.reset}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono-archival text-xs">
              <div className="atlas-card p-3">
                <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.accuracyLabel}</span>
                <strong style={{ color: accuracy >= 95 ? 'var(--accent-3)' : 'var(--accent)' }}>{accuracy}%</strong>
              </div>
              <div className="atlas-card p-3">
                <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.svCountLabel}</span>
                <strong>{svCount} / {data.length}</strong>
              </div>
            </div>

            <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {copy.marginNote}
            </p>
          </div>

          <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <MathFormula
              display
              tex={
                kernel === 'linear'
                  ? 'f(x) = \\sum_{i \\in SV} \\alpha_i y_i (x_i \\cdot x) + b'
                  : 'f(x) = \\sum_{i \\in SV} \\alpha_i y_i \\exp(-\\gamma \\|x_i - x\\|^2) + b'
              }
            />
          </div>
        </div>
      </div>
    </figure>
  );
}
