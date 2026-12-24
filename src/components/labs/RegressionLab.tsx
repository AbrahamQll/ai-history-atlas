import { useMemo, useState } from 'react';
import MathFormula from '../atlas/MathFormula';

export interface RegressionCopy {
  eyebrow: string;
  title: string;
  presetsLabel: string;
  presets: string[];
  degreeLabel: string;
  lambdaLabel: string;
  showValSplit: string;
  resetData: string;
  clearPoints: string;
  trainMseLabel: string;
  valMseLabel: string;
  normLabel: string;
  diagnosisUnderfit: string;
  diagnosisGood: string;
  diagnosisOverfit: string;
  canvasHint: string;
  trainLegend: string;
  valLegend: string;
}

interface DataPt {
  x: number; // in [-1, 1]
  y: number; // in [-1, 1]
  isVal: boolean;
}

function makePreset(idx: number): DataPt[] {
  const xs = [-0.92, -0.78, -0.64, -0.50, -0.36, -0.22, -0.08, 0.08, 0.22, 0.36, 0.50, 0.64, 0.78, 0.92];
  const noise = [0.08, -0.11, 0.09, -0.07, 0.12, -0.08, 0.05, -0.10, 0.11, -0.06, 0.09, -0.12, 0.07, -0.05];
  return xs.map((x, i) => {
    let trueY = 0;
    if (idx === 0) trueY = 0.65 * Math.sin(Math.PI * x);
    else if (idx === 1) trueY = 0.55 * x + 0.1;
    else if (idx === 2) trueY = 0.75 * x * x - 0.35;
    else trueY = 0.5 * x - 0.05 + (i === 10 ? 0.72 : 0); // outlier
    const y = Math.max(-0.95, Math.min(0.95, trueY + noise[i]));
    return { x, y, isVal: i % 4 === 2 };
  });
}

// Exact Gaussian elimination with partial pivoting for (X^T X + lambda * I) w = X^T y
function solveRidge(pts: DataPt[], degree: number, lambda: number): number[] {
  const m = degree + 1;
  if (pts.length === 0) return Array(m).fill(0);

  const A: number[][] = Array.from({ length: m }, () => Array(m).fill(0));
  const b: number[] = Array(m).fill(0);

  for (const p of pts) {
    const phi: number[] = [1];
    for (let d = 1; d <= degree; d++) phi.push(phi[d - 1] * p.x);
    for (let r = 0; r < m; r++) {
      b[r] += phi[r] * p.y;
      for (let c = 0; c < m; c++) {
        A[r][c] += phi[r] * phi[c];
      }
    }
  }
  // Do not penalize intercept w_0; add tiny jitter 1e-8 for numerical stability
  for (let d = 0; d < m; d++) {
    A[d][d] += d === 0 ? 1e-8 : lambda + 1e-8;
  }

  // Forward elimination
  for (let col = 0; col < m; col++) {
    let pivot = col;
    for (let r = col + 1; r < m; r++) {
      if (Math.abs(A[r][col]) > Math.abs(A[pivot][col])) pivot = r;
    }
    [A[col], A[pivot]] = [A[pivot], A[col]];
    [b[col], b[pivot]] = [b[pivot], b[col]];
    const diag = A[col][col];
    if (Math.abs(diag) < 1e-12) continue;
    for (let r = col + 1; r < m; r++) {
      const f = A[r][col] / diag;
      for (let c = col; c < m; c++) A[r][c] -= f * A[col][c];
      b[r] -= f * b[col];
    }
  }

  const w: number[] = Array(m).fill(0);
  for (let r = m - 1; r >= 0; r--) {
    let sum = b[r];
    for (let c = r + 1; c < m; c++) sum -= A[r][c] * w[c];
    w[r] = Math.abs(A[r][r]) < 1e-12 ? 0 : sum / A[r][r];
  }
  return w;
}

function evalPoly(w: number[], x: number): number {
  let y = 0;
  let xp = 1;
  for (let i = 0; i < w.length; i++) {
    y += w[i] * xp;
    xp *= x;
  }
  return y;
}

export default function RegressionLab({ copy }: { copy: RegressionCopy }) {
  const [preset, setPreset] = useState(0);
  const [points, setPoints] = useState<DataPt[]>(() => makePreset(0));
  const [degree, setDegree] = useState(3);
  const [logLambda, setLogLambda] = useState(-6); // lambda = 10^logLambda (or 0 when -6)
  const [splitVal, setSplitVal] = useState(true);

  const lambda = logLambda <= -5.9 ? 0 : Math.pow(10, logLambda);

  const trainPts = useMemo(() => (splitVal ? points.filter((p) => !p.isVal) : points), [points, splitVal]);
  const valPts = useMemo(() => (splitVal ? points.filter((p) => p.isVal) : []), [points, splitVal]);

  const weights = useMemo(() => solveRidge(trainPts, degree, lambda), [trainPts, degree, lambda]);

  const mse = (list: DataPt[]) =>
    list.length === 0
      ? 0
      : list.reduce((acc, p) => acc + (evalPoly(weights, p.x) - p.y) ** 2, 0) / list.length;

  const trainMse = mse(trainPts);
  const valMse = mse(valPts);
  const weightNorm = Math.sqrt(weights.slice(1).reduce((a, b) => a + b * b, 0));

  const diagnosis =
    degree <= 1 && trainMse > 0.08
      ? { text: copy.diagnosisUnderfit, color: 'var(--accent)' }
      : splitVal && valPts.length > 0 && valMse > trainMse * 2.6 && valMse > 0.04
      ? { text: copy.diagnosisOverfit, color: '#dc2626' }
      : { text: copy.diagnosisGood, color: 'var(--accent-3)' };

  const W = 440;
  const H = 290;
  const pad = 26;
  const toX = (x: number) => pad + ((x + 1) / 2) * (W - 2 * pad);
  const toY = (y: number) => pad + ((1 - y) / 2) * (H - 2 * pad);

  const curvePath = useMemo(() => {
    const segs: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const x = -1 + (i / 140) * 2;
      const y = Math.max(-1.4, Math.min(1.4, evalPoly(weights, x)));
      segs.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
    }
    return segs.join(' ');
  }, [weights]);

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * W;
    const sy = ((e.clientY - rect.top) / rect.height) * H;
    const x = Math.max(-0.98, Math.min(0.98, ((sx - pad) / (W - 2 * pad)) * 2 - 1));
    const y = Math.max(-0.98, Math.min(0.98, 1 - ((sy - pad) / (H - 2 * pad)) * 2));
    setPoints((prev) => [...prev, { x, y, isVal: e.shiftKey }]);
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
                setPoints(makePreset(i));
              }}
              className="atlas-btn px-2.5 py-1 text-xs"
              style={preset === i ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' } : undefined}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-2">
          <div className="overflow-hidden border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            <svg viewBox={`0 0 ${W} ${H}`} onClick={handleSvgClick} className="block h-auto w-full cursor-crosshair select-none">
              {/* Grid axes */}
              <line x1={pad} y1={toY(0)} x2={W - pad} y2={toY(0)} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
              <line x1={toX(0)} y1={pad} x2={toX(0)} y2={H - pad} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />

              {/* Residual lines */}
              {points.map((p, i) => {
                const pred = Math.max(-1.2, Math.min(1.2, evalPoly(weights, p.x)));
                return (
                  <line
                    key={`r-${i}`}
                    x1={toX(p.x)}
                    y1={toY(p.y)}
                    x2={toX(p.x)}
                    y2={toY(pred)}
                    stroke={p.isVal && splitVal ? 'var(--accent)' : 'var(--accent-2)'}
                    strokeWidth="1"
                    opacity="0.4"
                  />
                );
              })}

              {/* Fitted polynomial curve */}
              <path d={curvePath} fill="none" stroke="var(--accent-2)" strokeWidth="2.6" />

              {/* Data points */}
              {points.map((p, i) => (
                <circle
                  key={i}
                  cx={toX(p.x)}
                  cy={toY(p.y)}
                  r="5.2"
                  fill={p.isVal && splitVal ? 'var(--accent)' : 'var(--accent-2)'}
                  stroke="var(--surface)"
                  strokeWidth="1.5"
                />
              ))}
            </svg>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            <span className="italic">{copy.canvasHint}</span>
            <span className="flex items-center gap-3 font-mono-archival text-[10px]">
              <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--accent-2)' }} />{copy.trainLegend}</span>
              {splitVal && <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />{copy.valLegend}</span>}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <label className="block text-xs" style={{ color: 'var(--ink-muted)' }}>
              {copy.degreeLabel} <strong>d = {degree}</strong>
              <input type="range" min={1} max={9} step={1} value={degree} onChange={(e) => setDegree(Number(e.target.value))} className="atlas-range mt-1 w-full" />
            </label>

            <label className="block text-xs" style={{ color: 'var(--ink-muted)' }}>
              {copy.lambdaLabel} <strong className="citation-ltr">λ = {lambda === 0 ? '0' : lambda < 0.01 ? lambda.toExponential(1) : lambda.toFixed(3)}</strong>
              <input type="range" min={-6} max={1} step={0.25} value={logLambda} onChange={(e) => setLogLambda(Number(e.target.value))} className="atlas-range mt-1 w-full" />
            </label>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSplitVal((v) => !v)}
                className="atlas-btn px-3 py-1.5 text-xs font-medium"
                style={splitVal ? { borderColor: 'var(--accent-2)', backgroundColor: 'var(--accent-2-soft)', color: 'var(--accent-2)' } : undefined}
              >
                {copy.showValSplit}
              </button>
              <button type="button" onClick={() => setPoints(makePreset(preset))} className="atlas-btn px-3 py-1.5 text-xs">
                {copy.resetData}
              </button>
              <button type="button" onClick={() => setPoints([])} className="atlas-btn px-3 py-1.5 text-xs">
                {copy.clearPoints}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 font-mono-archival text-xs">
              <div className="atlas-card p-2.5">
                <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.trainMseLabel}</span>
                <strong>{trainMse.toFixed(4)}</strong>
              </div>
              <div className="atlas-card p-2.5">
                <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.valMseLabel}</span>
                <strong style={{ color: valMse > trainMse * 2.5 ? '#dc2626' : 'var(--ink)' }}>{splitVal ? valMse.toFixed(4) : '—'}</strong>
              </div>
              <div className="atlas-card p-2.5">
                <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.normLabel}</span>
                <strong>{weightNorm.toFixed(2)}</strong>
              </div>
            </div>

            <div className="border-s-4 px-3 py-2 text-xs font-semibold" style={{ borderColor: diagnosis.color, backgroundColor: 'var(--surface-alt)', color: diagnosis.color }}>
              {diagnosis.text}
            </div>
          </div>

          <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <MathFormula display tex="\hat{w} = (X^T X + \lambda I)^{-1} X^T y" />
          </div>
        </div>
      </div>
    </figure>
  );
}
