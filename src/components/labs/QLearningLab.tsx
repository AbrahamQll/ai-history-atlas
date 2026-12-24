import { useState } from 'react';
import MathFormula from '../atlas/MathFormula';

export interface QLearningCopy {
  eyebrow: string;
  title: string;
  alphaLabel: string;
  gammaLabel: string;
  epsLabel: string;
  train1: string;
  train50: string;
  train250: string;
  rolloutGreedy: string;
  resetQ: string;
  episodesLabel: string;
  avgRewardLabel: string;
  bestStepsLabel: string;
  editHint: string;
  legendStart: string;
  legendGoal: string;
  legendTrap: string;
  legendWall: string;
  rewardChartLabel: string;
}

const ROWS = 6;
const COLS = 6;
const ACTIONS = [
  { dr: -1, dc: 0, arrow: '↑' },
  { dr: 0, dc: 1, arrow: '→' },
  { dr: 1, dc: 0, arrow: '↓' },
  { dr: 0, dc: -1, arrow: '←' },
];

type CellType = 'empty' | 'wall' | 'trap' | 'goal' | 'start';

function defaultGrid(): CellType[][] {
  const g: CellType[][] = Array.from({ length: ROWS }, () => Array<CellType>(COLS).fill('empty'));
  g[5][0] = 'start';
  g[0][5] = 'goal';
  // Classic corridor maze with trap shortcut
  g[1][1] = 'wall'; g[2][1] = 'wall'; g[3][1] = 'wall';
  g[3][3] = 'wall'; g[4][3] = 'wall'; g[1][4] = 'wall';
  g[2][3] = 'trap'; g[0][2] = 'trap';
  return g;
}

function emptyQ(): number[][][] {
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => [0, 0, 0, 0])
  );
}

export default function QLearningLab({ copy }: { copy: QLearningCopy }) {
  const [grid, setGrid] = useState<CellType[][]>(() => defaultGrid());
  const [Q, setQ] = useState<number[][][]>(() => emptyQ());
  const [alpha, setAlpha] = useState(0.25);
  const [gamma, setGamma] = useState(0.92);
  const [eps, setEps] = useState(0.2);
  const [episodes, setEpisodes] = useState(0);
  const [rewardHist, setRewardHist] = useState<number[]>([]);
  const [greedyPath, setGreedyPath] = useState<Array<[number, number]>>([]);

  const findStart = (g: CellType[][]): [number, number] => {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (g[r][c] === 'start') return [r, c];
      }
    }
    return [5, 0];
  };

  const runEpisodes = (count: number) => {
    const nextQ = Q.map((row) => row.map((cell) => [...cell]));
    const [sr, sc] = findStart(grid);
    const newRewards: number[] = [];

    for (let ep = 0; ep < count; ep++) {
      let r = sr;
      let c = sc;
      let totalR = 0;
      for (let step = 0; step < 80; step++) {
        // Epsilon-greedy action selection
        let a = 0;
        if (Math.random() < eps) {
          a = Math.floor(Math.random() * 4);
        } else {
          const qs = nextQ[r][c];
          let best = qs[0];
          const ties = [0];
          for (let i = 1; i < 4; i++) {
            if (qs[i] > best + 1e-9) {
              best = qs[i];
              ties.length = 0;
              ties.push(i);
            } else if (Math.abs(qs[i] - best) <= 1e-9) {
              ties.push(i);
            }
          }
          a = ties[Math.floor(Math.random() * ties.length)];
        }

        const nr = r + ACTIONS[a].dr;
        const nc = c + ACTIONS[a].dc;
        const blocked = nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS || grid[nr][nc] === 'wall';
        const rr = blocked ? r : nr;
        const cc = blocked ? c : nc;
        const cell = grid[rr][cc];

        let reward = -0.15;
        let done = false;
        if (cell === 'goal') {
          reward = 10;
          done = true;
        } else if (cell === 'trap') {
          reward = -10;
          done = true;
        }

        const maxNext = done ? 0 : Math.max(...nextQ[rr][cc]);
        nextQ[r][c][a] += alpha * (reward + gamma * maxNext - nextQ[r][c][a]);
        totalR += reward;
        r = rr;
        c = cc;
        if (done) break;
      }
      newRewards.push(totalR);
    }

    setQ(nextQ);
    setEpisodes((e) => e + count);
    setRewardHist((h) => [...h, ...newRewards].slice(-60));
    computeGreedyPath(nextQ, grid);
  };

  const computeGreedyPath = (qTable: number[][][], g: CellType[][]) => {
    const [sr, sc] = findStart(g);
    const path: Array<[number, number]> = [[sr, sc]];
    const visited = new Set<string>([`${sr},${sc}`]);
    let r = sr;
    let c = sc;
    for (let step = 0; step < 36; step++) {
      const qs = qTable[r][c];
      let bestA = 0;
      for (let i = 1; i < 4; i++) if (qs[i] > qs[bestA]) bestA = i;
      const nr = r + ACTIONS[bestA].dr;
      const nc = c + ACTIONS[bestA].dc;
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS || g[nr][nc] === 'wall') break;
      r = nr;
      c = nc;
      path.push([r, c]);
      if (g[r][c] === 'goal' || g[r][c] === 'trap') break;
      const key = `${r},${c}`;
      if (visited.has(key)) break;
      visited.add(key);
    }
    setGreedyPath(path);
  };

  const cycleCell = (r: number, c: number) => {
    if (grid[r][c] === 'start' || grid[r][c] === 'goal') return;
    const order: CellType[] = ['empty', 'wall', 'trap'];
    const nextType = order[(order.indexOf(grid[r][c]) + 1) % order.length];
    const nextGrid = grid.map((row, ri) => row.map((v, ci) => (ri === r && ci === c ? nextType : v)));
    setGrid(nextGrid);
    setGreedyPath([]);
  };

  const resetAll = () => {
    setQ(emptyQ());
    setEpisodes(0);
    setRewardHist([]);
    setGreedyPath([]);
  };

  const avgReward =
    rewardHist.length > 0
      ? rewardHist.slice(-15).reduce((a, b) => a + b, 0) / Math.min(15, rewardHist.length)
      : null;

  const reachedGoal =
    greedyPath.length > 0 &&
    grid[greedyPath[greedyPath.length - 1][0]][greedyPath[greedyPath.length - 1][1]] === 'goal';

  const pathSet = new Set(greedyPath.map(([r, c]) => `${r},${c}`));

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
        <div className="flex flex-wrap gap-2 text-[11px] font-mono-archival" style={{ color: 'var(--ink-muted)' }}>
          <span>S = {copy.legendStart}</span>
          <span>★ = {copy.legendGoal}</span>
          <span>✕ = {copy.legendTrap}</span>
          <span>■ = {copy.legendWall}</span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        {/* 6x6 Interactive Gridworld */}
        <div className="space-y-2">
          <div dir="ltr" className="grid grid-cols-6 gap-1.5 border p-3" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            {grid.map((row, r) =>
              row.map((cell, c) => {
                const qs = Q[r][c];
                const maxQ = Math.max(...qs);
                let bestA = 0;
                for (let i = 1; i < 4; i++) if (qs[i] > qs[bestA]) bestA = i;
                const hasLearned = qs.some((v) => Math.abs(v) > 1e-4);
                const onPath = pathSet.has(`${r},${c}`);

                let bg = 'var(--surface)';
                if (cell === 'wall') bg = 'var(--border-strong)';
                else if (cell === 'goal') bg = 'var(--accent-3-soft)';
                else if (cell === 'trap') bg = 'rgba(220,38,38,0.22)';
                else if (hasLearned) {
                  const pct = Math.min(72, Math.round((Math.abs(maxQ) / 10) * 72));
                  bg =
                    maxQ >= 0
                      ? `color-mix(in srgb, var(--accent-2) ${pct}%, var(--surface))`
                      : `color-mix(in srgb, var(--accent) ${pct}%, var(--surface))`;
                }

                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => cycleCell(r, c)}
                    className="relative flex aspect-square cursor-pointer flex-col items-center justify-center border font-mono-archival transition"
                    style={{
                      borderRadius: 'var(--radius-sm)',
                      borderColor: onPath ? 'var(--accent)' : cell === 'goal' ? 'var(--accent-3)' : 'var(--border)',
                      borderWidth: onPath ? 2 : 1,
                      backgroundColor: bg,
                      color: cell === 'wall' ? 'var(--bg)' : 'var(--ink)',
                    }}
                  >
                    {cell === 'goal' ? (
                      <span className="text-base font-bold" style={{ color: 'var(--accent-3)' }}>★ +10</span>
                    ) : cell === 'trap' ? (
                      <span className="text-xs font-bold" style={{ color: '#f87171' }}>✕ −10</span>
                    ) : cell === 'wall' ? (
                      <span className="text-xs opacity-60">■</span>
                    ) : (
                      <>
                        <span className="text-base font-bold leading-none">
                          {hasLearned ? ACTIONS[bestA].arrow : cell === 'start' ? 'S' : '·'}
                        </span>
                        {hasLearned && (
                          <span className="mt-0.5 text-[9px] opacity-80">{maxQ.toFixed(1)}</span>
                        )}
                        {cell === 'start' && hasLearned && (
                          <span className="absolute start-1 top-0.5 text-[8px] font-bold" style={{ color: 'var(--accent)' }}>S</span>
                        )}
                      </>
                    )}
                  </button>
                );
              })
            )}
          </div>
          <p className="text-[11px] italic" style={{ color: 'var(--ink-muted)' }}>
            {copy.editHint}
          </p>
        </div>

        {/* Hyperparameters, Controls & Reward Curve */}
        <div className="flex flex-col justify-between space-y-4">
          <div className="space-y-3.5">
            <label className="block text-xs" style={{ color: 'var(--ink-muted)' }}>
              {copy.alphaLabel} <strong>α = {alpha.toFixed(2)}</strong>
              <input type="range" min={0.05} max={0.8} step={0.05} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} className="atlas-range w-full" />
            </label>
            <label className="block text-xs" style={{ color: 'var(--ink-muted)' }}>
              {copy.gammaLabel} <strong>γ = {gamma.toFixed(2)}</strong>
              <input type="range" min={0.5} max={0.99} step={0.01} value={gamma} onChange={(e) => setGamma(Number(e.target.value))} className="atlas-range w-full" />
            </label>
            <label className="block text-xs" style={{ color: 'var(--ink-muted)' }}>
              {copy.epsLabel} <strong>ε = {eps.toFixed(2)}</strong>
              <input type="range" min={0.02} max={0.6} step={0.02} value={eps} onChange={(e) => setEps(Number(e.target.value))} className="atlas-range w-full" />
            </label>

            <div className="flex flex-wrap gap-2 pt-1">
              <button type="button" onClick={() => runEpisodes(1)} className="atlas-btn px-3 py-1.5 text-xs font-medium">{copy.train1}</button>
              <button type="button" onClick={() => runEpisodes(50)} className="atlas-btn-primary px-3.5 py-1.5 text-xs font-semibold">{copy.train50}</button>
              <button type="button" onClick={() => runEpisodes(250)} className="atlas-btn px-3 py-1.5 text-xs font-semibold">{copy.train250}</button>
              <button type="button" onClick={() => computeGreedyPath(Q, grid)} className="atlas-btn px-3 py-1.5 text-xs">{copy.rolloutGreedy}</button>
              <button type="button" onClick={resetAll} className="atlas-btn px-3 py-1.5 text-xs">{copy.resetQ}</button>
            </div>

            <div className="grid grid-cols-3 gap-2 font-mono-archival text-xs">
              <div className="atlas-card p-2.5">
                <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.episodesLabel}</span>
                <strong>{episodes}</strong>
              </div>
              <div className="atlas-card p-2.5">
                <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.avgRewardLabel}</span>
                <strong className="citation-ltr" style={{ color: avgReward !== null && avgReward > 5 ? 'var(--accent-3)' : 'var(--accent)' }}>
                  {avgReward !== null ? avgReward.toFixed(1) : '—'}
                </strong>
              </div>
              <div className="atlas-card p-2.5">
                <span className="block text-[9px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.bestStepsLabel}</span>
                <strong style={{ color: reachedGoal ? 'var(--accent-3)' : 'var(--ink-muted)' }}>
                  {reachedGoal ? `${greedyPath.length - 1}` : '—'}
                </strong>
              </div>
            </div>

            {/* Episode Return Curve */}
            <div className="border p-3" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
              <div className="mb-1 font-mono-archival text-[10px] uppercase tracking-[0.12em]" style={{ color: 'var(--ink-muted)' }}>
                {copy.rewardChartLabel}
              </div>
              <svg viewBox="0 0 240 68" className="block h-auto w-full">
                <line x1="8" y1="36" x2="232" y2="36" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
                {rewardHist.length > 1 && (
                  <path
                    d={rewardHist
                      .map((v, i) => {
                        const x = 8 + (i / Math.max(1, rewardHist.length - 1)) * 224;
                        const norm = (Math.max(-12, Math.min(10, v)) + 12) / 22;
                        const y = 60 - norm * 52;
                        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                      })
                      .join(' ')}
                    fill="none"
                    stroke="var(--accent-3)"
                    strokeWidth="2"
                  />
                )}
              </svg>
            </div>
          </div>

          <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <MathFormula display tex="Q(s,a) \leftarrow Q(s,a) + \alpha\Big[r + \gamma \max_{a'} Q(s',a') - Q(s,a)\Big]" />
          </div>
        </div>
      </div>
    </figure>
  );
}
