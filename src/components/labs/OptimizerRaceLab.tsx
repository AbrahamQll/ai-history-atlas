import { useEffect, useState } from 'react';
import MathFormula from '../atlas/MathFormula';

export interface OptimizerRaceCopy {
  eyebrow: string;
  title: string;
  landscapes: string[];
  lrLabel: string;
  betaLabel: string;
  stepPlus1: string;
  autoRace: string;
  pause: string;
  reset: string;
  clickHint: string;
  stepCol: string;
  thetaCol: string;
  lossCol: string;
}

interface Landscape {
  fn: (x: number) => number;
  grad: (x: number) => number;
  start: number;
}

const LANDSCAPES: Landscape[] = [
  {
    // Bumpy non-convex: SGD gets trapped in local minimum, Momentum/Adam escape!
    fn: (x) => 0.24 * x * x + 0.55 * Math.sin(2.5 * x) + 0.9,
    grad: (x) => 0.48 * x + 0.55 * 2.5 * Math.cos(2.5 * x),
    start: -2.8,
  },
  {
    // Flat saddle plateau: SGD crawls, Adam blasts through via adaptive scaling
    fn: (x) => 0.04 * Math.pow(x - 1.2, 4) + 0.12 * Math.pow(x + 1.4, 2) + 0.25 * Math.sin(1.4 * x) + 0.4,
    grad: (x) => 0.16 * Math.pow(x - 1.2, 3) + 0.24 * (x + 1.4) + 0.35 * Math.cos(1.4 * x),
    start: -2.9,
  },
  {
    // Double-well asymmetric basin
    fn: (x) => 0.08 * Math.pow(x, 4) - 0.55 * x * x + 0.22 * x + 1.45,
    grad: (x) => 0.32 * Math.pow(x, 3) - 1.1 * x + 0.22,
    start: 2.75,
  },
];

interface RaceState {
  t: number;
  sgd: number[];
  mom: number[];
  vMom: number;
  adam: number[];
  mAdam: number;
  vAdam: number;
}

function initRace(x0: number): RaceState {
  return {
    t: 0,
    sgd: [x0],
    mom: [x0],
    vMom: 0,
    adam: [x0],
    mAdam: 0,
    vAdam: 0,
  };
}

const clamp = (x: number) => Math.max(-3.4, Math.min(3.4, x));

export default function OptimizerRaceLab({ copy }: { copy: OptimizerRaceCopy }) {
  const [landIdx, setLandIdx] = useState(0);
  const land = LANDSCAPES[landIdx];
  const [lr, setLr] = useState(0.22);
  const [beta, setBeta] = useState(0.82);
  const [race, setRace] = useState<RaceState>(() => initRace(land.start));
  const [running, setRunning] = useState(false);

  const stepOnce = () => {
    setRace((prev) => {
      const nextT = prev.t + 1;
      // 1. Plain SGD
      const xSgd = prev.sgd[prev.sgd.length - 1];
      const nextSgd = clamp(xSgd - lr * land.grad(xSgd));

      // 2. SGD + Momentum
      const xMom = prev.mom[prev.mom.length - 1];
      const gMom = land.grad(xMom);
      const nextVMom = beta * prev.vMom + gMom;
      const nextMom = clamp(xMom - lr * nextVMom);

      // 3. Exact Adam (beta1 = 0.9, beta2 = 0.999, eps = 1e-8)
      const xAdam = prev.adam[prev.adam.length - 1];
      const gAdam = land.grad(xAdam);
      const b1 = 0.9;
      const b2 = 0.999;
      const m = b1 * prev.mAdam + (1 - b1) * gAdam;
      const v = b2 * prev.vAdam + (1 - b2) * gAdam * gAdam;
      const mHat = m / (1 - Math.pow(b1, nextT));
      const vHat = v / (1 - Math.pow(b2, nextT));
      const nextAdam = clamp(xAdam - lr * (mHat / (Math.sqrt(vHat) + 1e-8)));

      if (nextT >= 55) setRunning(false);
      return {
        t: nextT,
        sgd: [...prev.sgd, nextSgd],
        mom: [...prev.mom, nextMom],
        vMom: nextVMom,
        adam: [...prev.adam, nextAdam],
        mAdam: m,
        vAdam: v,
      };
    });
  };

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(stepOnce, 160);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, race, lr, beta, landIdx]);

  const selectLandscape = (idx: number) => {
    setRunning(false);
    setLandIdx(idx);
    setRace(initRace(LANDSCAPES[idx].start));
  };

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * 460;
    const x0 = clamp(((sx - 20) / 420) * 7 - 3.5);
    setRunning(false);
    setRace(initRace(Number(x0.toFixed(2))));
  };

  const toX = (v: number) => ((v + 3.5) / 7) * 420 + 20;
  const toY = (l: number) => 225 - Math.min(4.2, Math.max(0, l)) * 46;

  const curvePts = Array.from({ length: 140 }, (_, i) => {
    const x = -3.4 + (i / 139) * 6.8;
    return `${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(land.fn(x)).toFixed(1)}`;
  }).join(' ');

  const sgdX = race.sgd[race.sgd.length - 1];
  const momX = race.mom[race.mom.length - 1];
  const adamX = race.adam[race.adam.length - 1];

  const rows = [
    { name: 'SGD', color: '#d4a259', x: sgdX, l: land.fn(sgdX) },
    { name: 'Momentum', color: '#58b3a6', x: momX, l: land.fn(momX) },
    { name: 'Adam', color: '#89b468', x: adamX, l: land.fn(adamX) },
  ];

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
          {copy.landscapes.map((label, i) => (
            <button
              key={i}
              type="button"
              onClick={() => selectLandscape(i)}
              className="atlas-btn px-2.5 py-1 text-xs"
              style={landIdx === i ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' } : undefined}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-2">
          <div className="border p-3" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            <svg viewBox="0 0 460 250" onClick={handleSvgClick} className="block h-auto w-full cursor-crosshair">
              <line x1="20" y1="225" x2="440" y2="225" stroke="var(--border)" strokeWidth="1" />
              <path d={curvePts} fill="none" stroke="var(--ink-muted)" strokeWidth="2.2" opacity="0.65" />

              {/* Optimizer trails */}
              {[
                { pts: race.sgd, color: '#d4a259', dy: -4 },
                { pts: race.mom, color: '#58b3a6', dy: 0 },
                { pts: race.adam, color: '#89b468', dy: 4 },
              ].map((tr) => (
                <g key={tr.color}>
                  {tr.pts.slice(1).map((x, idx) => {
                    const prev = tr.pts[idx];
                    return (
                      <line
                        key={idx}
                        x1={toX(prev)}
                        y1={toY(land.fn(prev)) + tr.dy}
                        x2={toX(x)}
                        y2={toY(land.fn(x)) + tr.dy}
                        stroke={tr.color}
                        strokeWidth="1.8"
                        opacity="0.7"
                      />
                    );
                  })}
                  <circle
                    cx={toX(tr.pts[tr.pts.length - 1])}
                    cy={toY(land.fn(tr.pts[tr.pts.length - 1])) + tr.dy}
                    r="6.5"
                    fill={tr.color}
                    stroke="var(--surface)"
                    strokeWidth="2"
                  />
                </g>
              ))}
            </svg>
          </div>
          <p className="text-[11px] italic" style={{ color: 'var(--ink-muted)' }}>
            {copy.clickHint}
          </p>
        </div>

        <div className="flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <label className="block text-xs" style={{ color: 'var(--ink-muted)' }}>
              {copy.lrLabel} <strong>η = {lr.toFixed(2)}</strong>
              <input type="range" min={0.04} max={0.9} step={0.02} value={lr} onChange={(e) => setLr(Number(e.target.value))} className="atlas-range mt-1 w-full" />
            </label>
            <label className="block text-xs" style={{ color: 'var(--ink-muted)' }}>
              {copy.betaLabel} <strong>β = {beta.toFixed(2)}</strong>
              <input type="range" min={0.1} max={0.95} step={0.03} value={beta} onChange={(e) => setBeta(Number(e.target.value))} className="atlas-range mt-1 w-full" />
            </label>

            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={stepOnce} className="atlas-btn px-3 py-1.5 text-xs font-medium">{copy.stepPlus1}</button>
              <button type="button" onClick={() => setRunning((r) => !r)} className="atlas-btn-primary px-3.5 py-1.5 text-xs font-semibold">
                {running ? copy.pause : copy.autoRace}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setRace(initRace(land.start));
                }}
                className="atlas-btn px-3 py-1.5 text-xs"
              >
                {copy.reset}
              </button>
            </div>

            <div className="overflow-x-auto border" style={{ borderColor: 'var(--border)', borderRadius: 'var(--radius-sm)' }}>
              <table className="archival-table text-xs">
                <thead>
                  <tr>
                    <th>{copy.stepCol} {race.t}</th>
                    <th>{copy.thetaCol}</th>
                    <th>{copy.lossCol}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className="font-mono-archival">
                      <td className="flex items-center gap-2 font-semibold">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: r.color }} />
                        {r.name}
                      </td>
                      <td className="citation-ltr">{r.x.toFixed(2)}</td>
                      <td className="citation-ltr font-semibold" style={{ color: r.color }}>{r.l.toFixed(3)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <MathFormula display tex="m_t = \beta_1 m_{t-1} + (1-\beta_1)g_t, \quad \theta_{t+1} = \theta_t - \eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t}+\epsilon}" />
          </div>
        </div>
      </div>
    </figure>
  );
}
