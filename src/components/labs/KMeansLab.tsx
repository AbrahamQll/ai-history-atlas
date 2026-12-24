import { useEffect, useMemo, useState } from 'react';
import MathFormula from '../atlas/MathFormula';

export interface KMeansCopy {
  eyebrow: string;
  title: string;
  presetsLabel: string;
  presets: string[];
  clustersLabel: string;
  initLabel: string;
  initKmeansPP: string;
  initRandom: string;
  stepAssign: string;
  stepUpdate: string;
  autoRun: string;
  pause: string;
  resetCentroids: string;
  clearPoints: string;
  iterLabel: string;
  wcssLabel: string;
  pointsLabel: string;
  converged: string;
  canvasHint: string;
  wcssChartLabel: string;
}

interface Pt {
  x: number;
  y: number;
  cluster: number;
}

interface Centroid {
  x: number;
  y: number;
}

const CLUSTER_COLORS = ['#d4a259', '#58b3a6', '#d9534f', '#89b468', '#7c6ee6', '#e07a5f'];

function makeSeededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeDataset(kind: number): Pt[] {
  const rand = makeSeededRandom(101 + kind * 37);
  const gauss = () => {
    const u = Math.max(1e-6, rand());
    const v = rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  const pts: Pt[] = [];
  if (kind === 0) {
    // 3 crisp blobs
    const centers = [
      [0.25, 0.28],
      [0.74, 0.30],
      [0.50, 0.76],
    ];
    for (const [cx, cy] of centers) {
      for (let i = 0; i < 22; i++) {
        pts.push({
          x: Math.max(0.05, Math.min(0.95, cx + gauss() * 0.085)),
          y: Math.max(0.05, Math.min(0.95, cy + gauss() * 0.085)),
          cluster: -1,
        });
      }
    }
  } else if (kind === 1) {
    // 4 quadrants
    const centers = [
      [0.24, 0.24],
      [0.76, 0.24],
      [0.24, 0.76],
      [0.76, 0.76],
    ];
    for (const [cx, cy] of centers) {
      for (let i = 0; i < 18; i++) {
        pts.push({
          x: Math.max(0.05, Math.min(0.95, cx + gauss() * 0.075)),
          y: Math.max(0.05, Math.min(0.95, cy + gauss() * 0.075)),
          cluster: -1,
        });
      }
    }
  } else if (kind === 2) {
    // Anisotropic elongated clusters
    const configs = [
      { cx: 0.30, cy: 0.35, a: 0.14, b: 0.03, ang: 0.7 },
      { cx: 0.65, cy: 0.45, a: 0.15, b: 0.03, ang: 0.7 },
      { cx: 0.50, cy: 0.78, a: 0.16, b: 0.035, ang: -0.35 },
    ];
    for (const c of configs) {
      for (let i = 0; i < 24; i++) {
        const lx = gauss() * c.a;
        const ly = gauss() * c.b;
        const x = c.cx + lx * Math.cos(c.ang) - ly * Math.sin(c.ang);
        const y = c.cy + lx * Math.sin(c.ang) + ly * Math.cos(c.ang);
        pts.push({
          x: Math.max(0.04, Math.min(0.96, x)),
          y: Math.max(0.04, Math.min(0.96, y)),
          cluster: -1,
        });
      }
    }
  } else {
    // Concentric rings (shows K-Means convex Voronoi limitation!)
    for (let i = 0; i < 28; i++) {
      const ang = (i / 28) * Math.PI * 2 + rand() * 0.15;
      const r = 0.12 + gauss() * 0.025;
      pts.push({ x: 0.5 + r * Math.cos(ang), y: 0.5 + r * Math.sin(ang), cluster: -1 });
    }
    for (let i = 0; i < 42; i++) {
      const ang = (i / 42) * Math.PI * 2 + rand() * 0.1;
      const r = 0.36 + gauss() * 0.03;
      pts.push({ x: 0.5 + r * Math.cos(ang), y: 0.5 + r * Math.sin(ang), cluster: -1 });
    }
  }
  return pts;
}

function initCentroids(pts: Pt[], k: number, kmeansPP: boolean): Centroid[] {
  if (pts.length === 0) {
    return Array.from({ length: k }, (_, i) => ({
      x: 0.2 + ((i * 0.6) / Math.max(1, k - 1)),
      y: 0.5,
    }));
  }
  const chosen: Centroid[] = [];
  if (!kmeansPP) {
    const used = new Set<number>();
    for (let i = 0; i < k; i++) {
      let idx = Math.floor(Math.random() * pts.length);
      let tries = 0;
      while (used.has(idx) && tries < 20) {
        idx = Math.floor(Math.random() * pts.length);
        tries++;
      }
      used.add(idx);
      chosen.push({ x: pts[idx].x, y: pts[idx].y });
    }
    return chosen;
  }
  // Exact K-Means++ probabilistic D^2 weighting
  const first = pts[Math.floor(Math.random() * pts.length)];
  chosen.push({ x: first.x, y: first.y });
  while (chosen.length < k) {
    const d2 = pts.map((p) => {
      let minD = Infinity;
      for (const c of chosen) {
        const d = (p.x - c.x) ** 2 + (p.y - c.y) ** 2;
        if (d < minD) minD = d;
      }
      return minD;
    });
    const sum = d2.reduce((a, b) => a + b, 0);
    if (sum <= 1e-12) {
      const pick = pts[Math.floor(Math.random() * pts.length)];
      chosen.push({ x: pick.x, y: pick.y });
      continue;
    }
    let r = Math.random() * sum;
    let pickIdx = 0;
    for (let i = 0; i < d2.length; i++) {
      r -= d2[i];
      if (r <= 0) {
        pickIdx = i;
        break;
      }
    }
    chosen.push({ x: pts[pickIdx].x, y: pts[pickIdx].y });
  }
  return chosen;
}

function assignPoints(pts: Pt[], centroids: Centroid[]): { nextPts: Pt[]; changed: number; wcss: number } {
  let changed = 0;
  let wcss = 0;
  const nextPts = pts.map((p) => {
    let best = 0;
    let bestD = Infinity;
    for (let i = 0; i < centroids.length; i++) {
      const d = (p.x - centroids[i].x) ** 2 + (p.y - centroids[i].y) ** 2;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    if (p.cluster !== best) changed++;
    wcss += bestD;
    return { ...p, cluster: best };
  });
  return { nextPts, changed, wcss };
}

function moveCentroids(pts: Pt[], centroids: Centroid[]): { nextCentroids: Centroid[]; moved: number } {
  let moved = 0;
  const nextCentroids = centroids.map((c, idx) => {
    const members = pts.filter((p) => p.cluster === idx);
    if (members.length === 0) return c;
    const mx = members.reduce((a, b) => a + b.x, 0) / members.length;
    const my = members.reduce((a, b) => a + b.y, 0) / members.length;
    moved += Math.hypot(mx - c.x, my - c.y);
    return { x: mx, y: my };
  });
  return { nextCentroids, moved };
}

export default function KMeansLab({ copy }: { copy: KMeansCopy }) {
  const [preset, setPreset] = useState(0);
  const [k, setK] = useState(3);
  const [usePP, setUsePP] = useState(true);
  const [points, setPoints] = useState<Pt[]>(() => makeDataset(0));
  const [centroids, setCentroids] = useState<Centroid[]>(() => initCentroids(makeDataset(0), 3, true));
  const [phase, setPhase] = useState<'assign' | 'update'>('assign');
  const [iter, setIter] = useState(0);
  const [wcssHistory, setWcssHistory] = useState<number[]>([]);
  const [converged, setConverged] = useState(false);
  const [running, setRunning] = useState(false);

  const reinit = (nextPts: Pt[], nextK: number, nextPP: boolean) => {
    setRunning(false);
    const cleanPts = nextPts.map((p) => ({ ...p, cluster: -1 }));
    setPoints(cleanPts);
    setCentroids(initCentroids(cleanPts, nextK, nextPP));
    setPhase('assign');
    setIter(0);
    setWcssHistory([]);
    setConverged(false);
  };

  const doAssign = () => {
    const { nextPts, changed, wcss } = assignPoints(points, centroids);
    setPoints(nextPts);
    setWcssHistory((h) => [...h, wcss].slice(-30));
    if (iter > 0 && changed === 0) {
      setConverged(true);
      setRunning(false);
    } else {
      setPhase('update');
    }
  };

  const doUpdate = () => {
    const { nextCentroids, moved } = moveCentroids(points, centroids);
    setCentroids(nextCentroids);
    setIter((i) => i + 1);
    setPhase('assign');
    if (moved < 1e-4) {
      setConverged(true);
      setRunning(false);
    }
  };

  useEffect(() => {
    if (!running || converged) return;
    const t = setTimeout(() => {
      if (phase === 'assign') doAssign();
      else doUpdate();
    }, 360);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, phase, points, centroids, converged]);

  const handleCanvasClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0.02, Math.min(0.98, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0.02, Math.min(0.98, (e.clientY - rect.top) / rect.height));
    setConverged(false);
    setPoints((prev) => [...prev, { x, y, cluster: -1 }]);
    setPhase('assign');
  };

  // Coarse 28x28 Voronoi decision field
  const voronoiCells = useMemo(() => {
    const N = 28;
    const cells: Array<{ r: number; c: number; color: string }> = [];
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const px = (c + 0.5) / N;
        const py = (r + 0.5) / N;
        let best = 0;
        let bestD = Infinity;
        for (let i = 0; i < centroids.length; i++) {
          const d = (px - centroids[i].x) ** 2 + (py - centroids[i].y) ** 2;
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        }
        cells.push({ r, c, color: CLUSTER_COLORS[best % CLUSTER_COLORS.length] });
      }
    }
    return { N, cells };
  }, [centroids]);

  const currWcss = wcssHistory.length > 0 ? wcssHistory[wcssHistory.length - 1] : null;
  const maxWcss = Math.max(0.01, ...wcssHistory);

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
                const nextK = i === 1 ? 4 : i === 3 ? 2 : 3;
                setK(nextK);
                reinit(makeDataset(i), nextK, usePP);
              }}
              className="atlas-btn px-2.5 py-1 text-xs"
              style={preset === i ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' } : undefined}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        {/* Interactive Voronoi + Points Canvas */}
        <div className="space-y-2">
          <div className="overflow-hidden border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            <svg
              viewBox="0 0 360 360"
              onClick={handleCanvasClick}
              className="block h-auto w-full cursor-crosshair select-none"
            >
              {/* Voronoi background */}
              {voronoiCells.cells.map((cell) => {
                const sz = 360 / voronoiCells.N;
                return (
                  <rect
                    key={`${cell.r}-${cell.c}`}
                    x={cell.c * sz}
                    y={cell.r * sz}
                    width={sz + 0.6}
                    height={sz + 0.6}
                    fill={cell.color}
                    opacity="0.14"
                  />
                );
              })}

              {/* Lines from points to assigned centroid */}
              {points.map((p, i) => {
                if (p.cluster < 0 || !centroids[p.cluster]) return null;
                const c = centroids[p.cluster];
                return (
                  <line
                    key={`l-${i}`}
                    x1={p.x * 360}
                    y1={p.y * 360}
                    x2={c.x * 360}
                    y2={c.y * 360}
                    stroke={CLUSTER_COLORS[p.cluster % CLUSTER_COLORS.length]}
                    strokeWidth="0.7"
                    opacity="0.32"
                  />
                );
              })}

              {/* Data points */}
              {points.map((p, i) => (
                <circle
                  key={i}
                  cx={p.x * 360}
                  cy={p.y * 360}
                  r="4.6"
                  fill={p.cluster >= 0 ? CLUSTER_COLORS[p.cluster % CLUSTER_COLORS.length] : 'var(--ink-muted)'}
                  stroke="var(--surface)"
                  strokeWidth="1.2"
                />
              ))}

              {/* Centroids */}
              {centroids.map((c, i) => (
                <g key={`c-${i}`} transform={`translate(${c.x * 360}, ${c.y * 360})`} style={{ transition: 'transform 0.3s ease' }}>
                  <circle r="10.5" fill={CLUSTER_COLORS[i % CLUSTER_COLORS.length]} stroke="var(--ink)" strokeWidth="2.2" />
                  <path d="M -4 0 L 4 0 M 0 -4 L 0 4" stroke="#fff" strokeWidth="2" />
                </g>
              ))}
            </svg>
          </div>
          <p className="text-[11px] italic" style={{ color: 'var(--ink-muted)' }}>
            {copy.canvasHint}
          </p>
        </div>

        {/* Controls & WCSS Convergence */}
        <div className="flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <label className="block text-xs" style={{ color: 'var(--ink-muted)' }}>
              {copy.clustersLabel} <strong>K = {k}</strong>
              <input
                type="range"
                min={2}
                max={6}
                step={1}
                value={k}
                onChange={(e) => {
                  const nextK = Number(e.target.value);
                  setK(nextK);
                  reinit(points, nextK, usePP);
                }}
                className="atlas-range mt-1 w-full"
              />
            </label>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono-archival text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.initLabel}</span>
              <button
                type="button"
                onClick={() => {
                  setUsePP(true);
                  reinit(points, k, true);
                }}
                className="atlas-btn px-2.5 py-1"
                style={usePP ? { borderColor: 'var(--accent-2)', backgroundColor: 'var(--accent-2-soft)', color: 'var(--accent-2)', fontWeight: 600 } : undefined}
              >
                {copy.initKmeansPP}
              </button>
              <button
                type="button"
                onClick={() => {
                  setUsePP(false);
                  reinit(points, k, false);
                }}
                className="atlas-btn px-2.5 py-1"
                style={!usePP ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)', color: 'var(--accent)', fontWeight: 600 } : undefined}
              >
                {copy.initRandom}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => (phase === 'assign' ? doAssign() : doUpdate())}
                disabled={converged}
                className="atlas-btn px-3 py-1.5 text-xs font-semibold disabled:opacity-40"
              >
                {phase === 'assign' ? copy.stepAssign : copy.stepUpdate}
              </button>
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                disabled={converged}
                className="atlas-btn-primary px-3.5 py-1.5 text-xs font-semibold disabled:opacity-40"
              >
                {running ? copy.pause : copy.autoRun}
              </button>
              <button type="button" onClick={() => reinit(points, k, usePP)} className="atlas-btn px-3 py-1.5 text-xs">
                {copy.resetCentroids}
              </button>
              <button type="button" onClick={() => reinit([], k, usePP)} className="atlas-btn px-3 py-1.5 text-xs">
                {copy.clearPoints}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 font-mono-archival text-xs">
              <div className="atlas-card p-2.5">
                <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.iterLabel}</span>
                <strong>{iter}</strong>
              </div>
              <div className="atlas-card p-2.5">
                <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.wcssLabel}</span>
                <strong>{currWcss !== null ? currWcss.toFixed(2) : '—'}</strong>
              </div>
              <div className="atlas-card p-2.5">
                <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.pointsLabel}</span>
                <strong>{points.length}</strong>
              </div>
            </div>

            {converged && (
              <div className="border-s-4 px-3 py-2 text-xs font-semibold" style={{ borderColor: 'var(--accent-3)', backgroundColor: 'var(--accent-3-soft)', color: 'var(--accent-3)' }}>
                ✓ {copy.converged}
              </div>
            )}

            {/* WCSS Inertia Plot */}
            <div className="border p-3" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
              <div className="mb-1 font-mono-archival text-[10px] uppercase tracking-[0.12em]" style={{ color: 'var(--ink-muted)' }}>
                {copy.wcssChartLabel}
              </div>
              <svg viewBox="0 0 240 68" className="block h-auto w-full">
                <line x1="8" y1="60" x2="232" y2="60" stroke="var(--border)" strokeWidth="1" />
                {wcssHistory.length > 1 && (
                  <path
                    d={wcssHistory
                      .map((v, i) => {
                        const x = 8 + (i / Math.max(1, wcssHistory.length - 1)) * 224;
                        const y = 58 - (v / maxWcss) * 48;
                        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                      })
                      .join(' ')}
                    fill="none"
                    stroke="var(--accent-2)"
                    strokeWidth="2.2"
                  />
                )}
              </svg>
            </div>
          </div>

          <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <MathFormula display tex="J = \sum_{k=1}^{K} \sum_{x_i \in C_k} \|x_i - \mu_k\|_2^2, \qquad \mu_k \leftarrow \frac{1}{|C_k|}\sum_{x_i \in C_k} x_i" />
          </div>
        </div>
      </div>
    </figure>
  );
}
