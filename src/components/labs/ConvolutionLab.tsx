import { useState } from 'react';
import MathFormula from '../atlas/MathFormula';
import type { AtlasSections } from '../atlas/constants';

const SIZE = 7;

const INPUT_PRESETS: number[][][] = [
  [
    [0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
  ],
  [
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
  ],
  [
    [0, 1, 0, 0, 0, 0, 0],
    [0, 1, 0, 0, 0, 0, 0],
    [0, 1, 0, 0, 0, 0, 0],
    [0, 1, 0, 0, 0, 0, 0],
    [0, 1, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0],
  ],
  [
    [0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
    [1, 1, 1, 1, 1, 1, 1],
    [0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
  ],
  [
    [0, 0, 0, 0, 0, 0, 1],
    [0, 0, 0, 0, 0, 1, 0],
    [0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
    [0, 0, 1, 0, 0, 0, 0],
    [0, 1, 0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 0],
  ],
];

const KERNEL_PRESETS: number[][][] = [
  [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]],
  [[-1, -2, -1], [0, 0, 0], [1, 2, 1]],
  [[0, -1, 0], [-1, 4, -1], [0, -1, 0]],
  [[0, -1, 0], [-1, 5, -1], [0, -1, 0]],
  [[1, 1, 1], [1, 1, 1], [1, 1, 1]],
];

export default function ConvolutionLab({ copy }: { copy: AtlasSections['labs']['cnn'] }) {
  const [grid, setGrid] = useState<number[][]>(() => INPUT_PRESETS[2].map((r) => [...r]));
  const [kernel, setKernel] = useState<number[][]>(() => KERNEL_PRESETS[0].map((r) => [...r]));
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
            {copy.eyebrow}
          </span>
          <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            {copy.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setUseRelu((v) => !v)}
          className="atlas-btn px-3 py-1.5 font-mono-archival text-xs font-semibold"
          style={useRelu ? { borderColor: 'var(--accent-3)', backgroundColor: 'var(--accent-3-soft)', color: 'var(--accent-3)' } : undefined}
        >
          {useRelu ? copy.reluOn : copy.reluOff}
        </button>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono-archival text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.imageLabel}</span>
          {INPUT_PRESETS.map((preset, i) => (
            <button key={i} type="button" onClick={() => setGrid(preset.map((r) => [...r]))} className="atlas-btn px-2 py-1 text-[11px]">
              {copy.inputPresets[i]}
            </button>
          ))}
          <button type="button" onClick={() => setGrid(Array.from({ length: SIZE }, () => Array(SIZE).fill(0)))} className="atlas-btn px-2 py-1 text-[11px]">
            {copy.clear}
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono-archival text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>{copy.kernelLabel}</span>
          {KERNEL_PRESETS.map((kPreset, i) => (
            <button key={i} type="button" onClick={() => setKernel(kPreset.map((r) => [...r]))} className="atlas-btn px-2 py-1 text-[11px]">
              {copy.kernelPresets[i]}
            </button>
          ))}
        </div>
      </div>

      {/* Grids */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr_0.65fr]">
        {/* Input 7x7 */}
        <div className="space-y-2">
          <div className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
            {copy.step1}
          </div>
          <div dir="ltr" className="inline-grid grid-cols-7 gap-1 border p-2" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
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
            {copy.step2}
          </div>
          <div dir="ltr" className="inline-grid grid-cols-3 gap-1 border p-2" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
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
            {copy.step3}
          </div>
          <div dir="ltr" className="inline-grid grid-cols-5 gap-1 border p-2" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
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
            {copy.step4}
          </div>
          <div dir="ltr" className="inline-grid grid-cols-2 gap-1.5 border p-2.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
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
        <div className="citation-ltr font-mono-archival" style={{ color: 'var(--ink)' }}>
          {copy.outputPrefix}[{hr}, {hc}] = {rawTerms.length ? rawTerms.join(' + ') : '0'} = <strong>{rawSum}</strong>
          {useRelu && (
            <> &rarr; ReLU({rawSum}) = <strong style={{ color: 'var(--accent-3)' }}>{activeVal}</strong></>
          )}
        </div>
        <MathFormula display tex="(I * K)(r,c) = \sum_{i=0}^{2} \sum_{j=0}^{2} I(r+i, c+j)\, K(i,j)" />
      </div>
    </figure>
  );
}
