import { useState } from 'react';
import MathFormula from '../atlas/MathFormula';

const SIZE = 7;

const INPUT_PRESETS: Array<{ name: string; grid: number[][] }> = [
  {
    name: 'Vertical Line',
    grid: [
      [0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0],
    ],
  },
  {
    name: 'Horizontal Line',
    grid: [
      [0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0],
      [1, 1, 1, 1, 1, 1, 1],
      [0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0],
    ],
  },
  {
    name: 'Corner (L)',
    grid: [
      [0, 1, 0, 0, 0, 0, 0],
      [0, 1, 0, 0, 0, 0, 0],
      [0, 1, 0, 0, 0, 0, 0],
      [0, 1, 0, 0, 0, 0, 0],
      [0, 1, 0, 0, 0, 0, 0],
      [0, 1, 1, 1, 1, 1, 0],
      [0, 0, 0, 0, 0, 0, 0],
    ],
  },
  {
    name: 'Cross (+)',
    grid: [
      [0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0],
      [1, 1, 1, 1, 1, 1, 1],
      [0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0],
    ],
  },
  {
    name: 'Diagonal (/)',
    grid: [
      [0, 0, 0, 0, 0, 0, 1],
      [0, 0, 0, 0, 0, 1, 0],
      [0, 0, 0, 0, 1, 0, 0],
      [0, 0, 0, 1, 0, 0, 0],
      [0, 0, 1, 0, 0, 0, 0],
      [0, 1, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0],
    ],
  },
];

const KERNEL_PRESETS: Array<{ name: string; k: number[][] }> = [
  { name: 'Vertical Edge', k: [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]] },
  { name: 'Horizontal Edge', k: [[-1, -2, -1], [0, 0, 0], [1, 2, 1]] },
  { name: 'Laplacian', k: [[0, -1, 0], [-1, 4, -1], [0, -1, 0]] },
  { name: 'Sharpen', k: [[0, -1, 0], [-1, 5, -1], [0, -1, 0]] },
  { name: 'Box Sum', k: [[1, 1, 1], [1, 1, 1], [1, 1, 1]] },
];

export default function ConvolutionLab() {
  const [grid, setGrid] = useState<number[][]>(() => INPUT_PRESETS[2].grid.map((r) => [...r]));
  const [kernel, setKernel] = useState<number[][]>(() => KERNEL_PRESETS[0].k.map((r) => [...r]));
  const [useRelu, setUseRelu] = useState(true);
  const [hoverOut, setHoverOut] = useState<[number, number]>([2, 1]);

  const togglePixel = (r: number, c: number) => {
    setGrid((prev) => prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? (v ? 0 : 1) : v)) : row)));
  };

  const bumpKernel = (r: number, c: number) => {
    setKernel((prev) =>
      prev.map((row, ri) =>
        ri === r ? row.map((v, ci) => (ci === c ? (v >= 2 ? -2 : v + 1) : v)) : row
      )
    );
  };

  // Valid 3x3 cross-correlation/convolution output: (7-3+1) x (7-3+1) = 5x5
  const outSize = SIZE - 2;
  const featureMap: number[][] = Array.from({ length: outSize }, (_, r) =>
    Array.from({ length: outSize }, (_, c) => {
      let sum = 0;
      for (let dr = 0; dr < 3; dr++) {
        for (let dc = 0; dc < 3; dc++) {
          sum += grid[r + dr][c + dc] * kernel[dr][dc];
        }
      }
      return useRelu ? Math.max(0, sum) : sum;
    })
  );

  // 2x2 Max Pooling (stride 2) on 5x5 -> 2x2
  const pooled: number[][] = [0, 2].map((r) =>
    [0, 2].map((c) => Math.max(featureMap[r][c], featureMap[r][c + 1], featureMap[r + 1][c], featureMap[r + 1][c + 1]))
  );

  const maxAbs = Math.max(1, ...featureMap.flat().map((v) => Math.abs(v)));
  const [hr, hc] = hoverOut;
  const rawTerms: string[] = [];
  let rawSum = 0;
  for (let dr = 0; dr < 3; dr++) {
    for (let dc = 0; dc < 3; dc++) {
      const iv = grid[hr + dr][hc + dc];
      const kv = kernel[dr][dc];
      rawSum += iv * kv;
      if (iv !== 0 && kv !== 0) rawTerms.push(`(${iv}×${kv})`);
    }
  }
  const activeVal = useRelu ? Math.max(0, rawSum) : rawSum;

  return (
    <figure className="atlas-card space-y-6 p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border)' }}>
        <div>
          <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
            LeCun CNN (1989) &rarr; AlexNet (2012) &middot; Feature Extraction Without Hand-Coded Rules
          </span>
          <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            2D Convolution, ReLU &amp; Max-Pooling Lab
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setUseRelu((v) => !v)}
          className="atlas-btn px-3 py-1.5 font-mono-archival text-xs font-semibold"
          style={useRelu ? { borderColor: 'var(--accent-3)', backgroundColor: 'var(--accent-3-soft)', color: 'var(--accent-3)' } : undefined}
        >
          ReLU: {useRelu ? 'ON (max(0,z))' : 'OFF (raw)'}
        </button>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono-archival text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>Image:</span>
          {INPUT_PRESETS.map((p) => (
            <button key={p.name} type="button" onClick={() => setGrid(p.grid.map((r) => [...r]))} className="atlas-btn px-2 py-1 text-[11px]">
              {p.name}
            </button>
          ))}
          <button type="button" onClick={() => setGrid(Array.from({ length: SIZE }, () => Array(SIZE).fill(0)))} className="atlas-btn px-2 py-1 text-[11px]">
            Clear
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono-archival text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>Kernel:</span>
          {KERNEL_PRESETS.map((p) => (
            <button key={p.name} type="button" onClick={() => setKernel(p.k.map((r) => [...r]))} className="atlas-btn px-2 py-1 text-[11px]">
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grids */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr_0.65fr]">
        {/* Input 7x7 */}
        <div className="space-y-2">
          <div className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
            1. Input (7&times;7, click to draw)
          </div>
          <div className="inline-grid grid-cols-7 gap-1 border p-2" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            {grid.map((row, r) =>
              row.map((val, c) => {
                const inWindow = r >= hr && r < hr + 3 && c >= hc && c < hc + 3;
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => togglePixel(r, c)}
                    className="h-7 w-7 cursor-pointer border text-[10px] font-mono-archival transition"
                    style={{
                      borderColor: inWindow ? 'var(--accent)' : 'var(--border)',
                      borderWidth: inWindow ? 2 : 1,
                      backgroundColor: val ? 'var(--ink)' : 'var(--surface)',
                      color: val ? 'var(--bg)' : 'var(--ink-muted)',
                    }}
                  >
                    {val}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Kernel 3x3 */}
        <div className="space-y-2">
          <div className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
            2. Kernel (3&times;3, click to edit)
          </div>
          <div className="inline-grid grid-cols-3 gap-1 border p-2" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            {kernel.map((row, r) =>
              row.map((val, c) => (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => bumpKernel(r, c)}
                  className="h-10 w-10 cursor-pointer border font-mono-archival text-xs font-bold"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: val > 0 ? 'var(--accent-2-soft)' : val < 0 ? 'var(--accent-soft)' : 'var(--surface)',
                    color: val > 0 ? 'var(--accent-2)' : val < 0 ? 'var(--accent)' : 'var(--ink-muted)',
                  }}
                >
                  {val > 0 ? `+${val}` : val}
                </button>
              ))
            )}
          </div>
        </div>

        {/* Feature Map 5x5 */}
        <div className="space-y-2">
          <div className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
            3. Feature Map (5&times;5, hover/click)
          </div>
          <div className="inline-grid grid-cols-5 gap-1 border p-2" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            {featureMap.map((row, r) =>
              row.map((val, c) => {
                const isSel = r === hr && c === hc;
                const intensity = Math.round((Math.abs(val) / maxAbs) * 75);
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onMouseEnter={() => setHoverOut([r, c])}
                    onClick={() => setHoverOut([r, c])}
                    className="h-9 w-9 cursor-pointer border font-mono-archival text-[11px] font-semibold"
                    style={{
                      borderColor: isSel ? 'var(--accent)' : 'var(--border)',
                      borderWidth: isSel ? 2 : 1,
                      backgroundColor:
                        val > 0
                          ? `color-mix(in srgb, var(--accent-2) ${intensity}%, var(--surface))`
                          : val < 0
                          ? `color-mix(in srgb, var(--accent) ${intensity}%, var(--surface))`
                          : 'var(--surface)',
                      color: 'var(--ink)',
                    }}
                  >
                    {val}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* 2x2 Max Pool */}
        <div className="space-y-2">
          <div className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
            4. MaxPool (2&times;2)
          </div>
          <div className="inline-grid grid-cols-2 gap-1.5 border p-2.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            {pooled.map((row, r) =>
              row.map((val, c) => (
                <div
                  key={`${r}-${c}`}
                  className="flex h-12 w-12 items-center justify-center border font-mono-archival text-sm font-bold"
                  style={{ borderColor: 'var(--accent-3)', backgroundColor: 'var(--accent-3-soft)', color: 'var(--ink)' }}
                >
                  {val}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Exact readout */}
      <div className="atlas-card space-y-2 p-3.5 text-xs" style={{ backgroundColor: 'var(--surface-alt)' }}>
        <div className="font-mono-archival" style={{ color: 'var(--ink)' }}>
          Output[{hr}, {hc}] = {rawTerms.length ? rawTerms.join(' + ') : '0'} = <strong>{rawSum}</strong>
          {useRelu && (
            <> &rarr; ReLU({rawSum}) = <strong style={{ color: 'var(--accent-3)' }}>{activeVal}</strong></>
          )}
        </div>
        <MathFormula display tex="(I * K)(r,c) = \sum_{i=0}^{2} \sum_{j=0}^{2} I(r+i, c+j)\, K(i,j)" />
      </div>
    </figure>
  );
}
