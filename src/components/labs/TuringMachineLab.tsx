import { useEffect, useState } from 'react';
import MathFormula from '../atlas/MathFormula';

type MoveDir = 'L' | 'R';

interface Transition {
  write: string;
  dir: MoveDir;
  next: string;
}

interface MachineProgram {
  id: 'increment' | 'palindrome' | 'bb3';
  name: string;
  subtitle: string;
  blank: string;
  alphabet: string[];
  states: string[];
  startState: string;
  haltStates: Record<string, 'halt' | 'accept' | 'reject'>;
  presets: Array<{ label: string; tape: string; startHead?: number }>;
  rules: Record<string, Transition>; // key: `${state},${read}`
  explain: string;
}

const PROGRAMS: MachineProgram[] = [
  {
    id: 'increment',
    name: 'Binary Incrementer (n → n + 1)',
    subtitle: 'Scans right, propagates carry left, halts at the MSB.',
    blank: '_',
    alphabet: ['0', '1', '_'],
    states: ['SCAN', 'ADD', 'BACK'],
    startState: 'SCAN',
    haltStates: { HALT: 'halt' },
    presets: [
      { label: '1011 (11 → 12)', tape: '1011' },
      { label: '111 (7 → 8)', tape: '111' },
      { label: '10101 (21 → 22)', tape: '10101' },
      { label: '0 (0 → 1)', tape: '0' },
    ],
    rules: {
      'SCAN,0': { write: '0', dir: 'R', next: 'SCAN' },
      'SCAN,1': { write: '1', dir: 'R', next: 'SCAN' },
      'SCAN,_': { write: '_', dir: 'L', next: 'ADD' },
      'ADD,0': { write: '1', dir: 'L', next: 'BACK' },
      'ADD,1': { write: '0', dir: 'L', next: 'ADD' },
      'ADD,_': { write: '1', dir: 'R', next: 'HALT' },
      'BACK,0': { write: '0', dir: 'L', next: 'BACK' },
      'BACK,1': { write: '1', dir: 'L', next: 'BACK' },
      'BACK,_': { write: '_', dir: 'R', next: 'HALT' },
    },
    explain: 'Click any tape cell before running to edit 0/1 bits. Notice how a 3-state machine carries arbitrary-length binary overflow with no fixed word size.',
  },
  {
    id: 'palindrome',
    name: 'Binary Palindrome Recognizer',
    subtitle: 'Matches and erases outermost symbols until Accept or Reject.',
    blank: '_',
    alphabet: ['0', '1', '_'],
    states: ['START', 'FIND0', 'FIND1', 'CHK0', 'CHK1', 'REW'],
    startState: 'START',
    haltStates: { ACCEPT: 'accept', REJECT: 'reject' },
    presets: [
      { label: '1001 (Accept)', tape: '1001' },
      { label: '101 (Accept)', tape: '101' },
      { label: '0110 (Accept)', tape: '0110' },
      { label: '110 (Reject)', tape: '110' },
      { label: '10110 (Reject)', tape: '10110' },
    ],
    rules: {
      'START,0': { write: '_', dir: 'R', next: 'FIND0' },
      'START,1': { write: '_', dir: 'R', next: 'FIND1' },
      'START,_': { write: '_', dir: 'R', next: 'ACCEPT' },
      'FIND0,0': { write: '0', dir: 'R', next: 'FIND0' },
      'FIND0,1': { write: '1', dir: 'R', next: 'FIND0' },
      'FIND0,_': { write: '_', dir: 'L', next: 'CHK0' },
      'FIND1,0': { write: '0', dir: 'R', next: 'FIND1' },
      'FIND1,1': { write: '1', dir: 'R', next: 'FIND1' },
      'FIND1,_': { write: '_', dir: 'L', next: 'CHK1' },
      'CHK0,0': { write: '_', dir: 'L', next: 'REW' },
      'CHK0,1': { write: '1', dir: 'L', next: 'REJECT' },
      'CHK0,_': { write: '_', dir: 'R', next: 'ACCEPT' },
      'CHK1,1': { write: '_', dir: 'L', next: 'REW' },
      'CHK1,0': { write: '0', dir: 'L', next: 'REJECT' },
      'CHK1,_': { write: '_', dir: 'R', next: 'ACCEPT' },
      'REW,0': { write: '0', dir: 'L', next: 'REW' },
      'REW,1': { write: '1', dir: 'L', next: 'REW' },
      'REW,_': { write: '_', dir: 'R', next: 'START' },
    },
    explain: 'A textbook non-regular language: a finite automaton cannot decide arbitrary palindromes, while a Turing machine can by bouncing back and forth across its tape.',
  },
  {
    id: 'bb3',
    name: 'Busy Beaver BB(3) — Radó (1962)',
    subtitle: 'Canonical 3-state, 2-symbol machine: writes 6 ones & halts in 14 steps.',
    blank: '0',
    alphabet: ['0', '1'],
    states: ['A', 'B', 'C'],
    startState: 'A',
    haltStates: { H: 'halt' },
    presets: [{ label: 'All-zero blank tape', tape: '0000000', startHead: 3 }],
    rules: {
      'A,0': { write: '1', dir: 'R', next: 'B' },
      'A,1': { write: '1', dir: 'R', next: 'H' },
      'B,0': { write: '0', dir: 'R', next: 'C' },
      'B,1': { write: '1', dir: 'R', next: 'B' },
      'C,0': { write: '1', dir: 'L', next: 'C' },
      'C,1': { write: '1', dir: 'L', next: 'A' },
    },
    explain: 'Verified against Lin & Rado (1965): starting on a blank all-zero tape, no halting 3-state binary Turing machine writes more than 6 ones. BB(n) grows faster than any computable function!',
  },
];

function buildTape(str: string, blank: string): Record<number, string> {
  const tape: Record<number, string> = {};
  for (let i = 0; i < str.length; i++) tape[i] = str[i];
  // ensure blank is explicit conceptually via get()
  void blank;
  return tape;
}

export default function TuringMachineLab() {
  const [progId, setProgId] = useState<MachineProgram['id']>('increment');
  const prog = PROGRAMS.find((p) => p.id === progId) || PROGRAMS[0];

  const [presetIdx, setPresetIdx] = useState(0);
  const [tape, setTape] = useState<Record<number, string>>(() => buildTape(prog.presets[0].tape, prog.blank));
  const [head, setHead] = useState(prog.presets[0].startHead ?? 0);
  const [state, setState] = useState(prog.startState);
  const [steps, setSteps] = useState(0);
  const [running, setRunning] = useState(false);
  const [speedMs, setSpeedMs] = useState(320);
  const [lastRuleKey, setLastRuleKey] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);

  const haltKind = prog.haltStates[state] || null;
  const currentSymbol = tape[head] ?? prog.blank;
  const activeRuleKey = `${state},${currentSymbol}`;
  const activeRule = haltKind ? null : prog.rules[activeRuleKey] || null;

  const loadProgram = (id: MachineProgram['id'], pIdx = 0) => {
    const nextProg = PROGRAMS.find((p) => p.id === id) || PROGRAMS[0];
    const preset = nextProg.presets[pIdx] || nextProg.presets[0];
    setRunning(false);
    setProgId(id);
    setPresetIdx(pIdx);
    setTape(buildTape(preset.tape, nextProg.blank));
    setHead(preset.startHead ?? 0);
    setState(nextProg.startState);
    setSteps(0);
    setLastRuleKey(null);
    setHistory([]);
  };

  const stepOnce = () => {
    if (prog.haltStates[state]) {
      setRunning(false);
      return;
    }
    const sym = tape[head] ?? prog.blank;
    const key = `${state},${sym}`;
    const rule = prog.rules[key];
    if (!rule) {
      setRunning(false);
      return;
    }
    setTape((prev) => ({ ...prev, [head]: rule.write }));
    setHead((h) => h + (rule.dir === 'R' ? 1 : -1));
    setState(rule.next);
    setSteps((s) => s + 1);
    setLastRuleKey(key);
    setHistory((h) => [`#${steps + 1} (${state}, ${sym}) → (${rule.write}, ${rule.dir}, ${rule.next})`, ...h].slice(0, 6));
    if (prog.haltStates[rule.next]) setRunning(false);
  };

  useEffect(() => {
    if (!running || haltKind) return;
    const timer = setTimeout(stepOnce, speedMs);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, state, head, tape, speedMs, haltKind]);

  // Visible tape window around head
  const viewHalf = 7;
  const center = Math.max(-2, Math.min(12, head));
  const indices = Array.from({ length: viewHalf * 2 + 1 }, (_, i) => center - viewHalf + i);

  const cycleCell = (idx: number) => {
    if (running) return;
    const cur = tape[idx] ?? prog.blank;
    const nextIdx = (prog.alphabet.indexOf(cur) + 1) % prog.alphabet.length;
    setTape((prev) => ({ ...prev, [idx]: prog.alphabet[nextIdx] }));
  };

  const onesCount = Object.values(tape).filter((v) => v === '1').length;

  return (
    <figure className="atlas-card space-y-6 p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border)' }}>
        <div>
          <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
            Alan M. Turing (1936/1937) &middot; Universal Computation
          </span>
          <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            Interactive Single-Tape Turing Machine
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PROGRAMS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => loadProgram(p.id, 0)}
              className="atlas-btn px-3 py-1.5 text-xs font-medium"
              style={
                progId === p.id
                  ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' }
                  : undefined
              }
            >
              {p.id === 'increment' ? 'Binary +1' : p.id === 'palindrome' ? 'Palindrome' : 'Busy Beaver BB(3)'}
            </button>
          ))}
        </div>
      </div>

      {/* Presets & status */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
            Presets:
          </span>
          {prog.presets.map((pr, i) => (
            <button
              key={pr.label}
              type="button"
              onClick={() => loadProgram(prog.id, i)}
              className="atlas-btn px-2.5 py-1 font-mono-archival text-[11px]"
              style={
                presetIdx === i
                  ? { borderColor: 'var(--accent-2)', backgroundColor: 'var(--accent-2-soft)', color: 'var(--accent-2)', fontWeight: 600 }
                  : undefined
              }
            >
              {pr.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono-archival text-xs">
          <span className="border px-2.5 py-1" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            State: <strong style={{ color: haltKind === 'accept' ? 'var(--accent-3)' : haltKind === 'reject' ? '#dc2626' : 'var(--accent)' }}>{state}</strong>
          </span>
          <span className="border px-2.5 py-1" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            Steps: <strong>{steps}</strong>
          </span>
          <span className="border px-2.5 py-1" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            1s: <strong>{onesCount}</strong>
          </span>
          {haltKind && (
            <span
              className="px-2.5 py-1 font-bold uppercase tracking-[0.1em]"
              style={{
                borderRadius: 'var(--radius-sm)',
                backgroundColor: haltKind === 'reject' ? 'rgba(220,38,38,0.18)' : 'var(--accent-3-soft)',
                color: haltKind === 'reject' ? '#f87171' : 'var(--accent-3)',
                border: `1px solid ${haltKind === 'reject' ? '#dc2626' : 'var(--accent-3)'}`,
              }}
            >
              {haltKind === 'accept' ? 'ACCEPTED' : haltKind === 'reject' ? 'REJECTED' : 'HALTED'}
            </span>
          )}
        </div>
      </div>

      {/* Tape Viewport */}
      <div className="overflow-x-auto border p-4" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
        <div className="mx-auto flex min-w-max items-center justify-center gap-1.5">
          {indices.map((idx) => {
            const val = tape[idx] ?? prog.blank;
            const isHead = idx === head;
            return (
              <div key={idx} className="flex flex-col items-center gap-1">
                <span className="h-3 font-mono-archival text-[10px]" style={{ color: 'var(--accent)' }}>
                  {isHead ? '▼' : ''}
                </span>
                <button
                  type="button"
                  onClick={() => cycleCell(idx)}
                  title={`Cell ${idx} (click to cycle symbol)`}
                  className="flex h-12 w-10 cursor-pointer items-center justify-center border-2 font-mono-archival text-base font-bold transition"
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    borderColor: isHead ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: isHead ? 'var(--accent-soft)' : 'var(--surface)',
                    color: val === prog.blank ? 'var(--ink-muted)' : 'var(--ink)',
                    transform: isHead ? 'scale(1.06)' : undefined,
                  }}
                >
                  {val}
                </button>
                <span className="font-mono-archival text-[9px]" style={{ color: 'var(--ink-muted)' }}>
                  {idx}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={stepOnce}
          disabled={Boolean(haltKind)}
          className="atlas-btn px-3.5 py-2 text-xs font-semibold disabled:opacity-40"
        >
          Step +1
        </button>
        <button
          type="button"
          onClick={() => {
            if (haltKind) loadProgram(prog.id, presetIdx);
            else setRunning((r) => !r);
          }}
          className="atlas-btn-primary px-4 py-2 text-xs font-semibold"
        >
          {haltKind ? 'Restart' : running ? 'Pause' : 'Run Machine'}
        </button>
        <button
          type="button"
          onClick={() => loadProgram(prog.id, presetIdx)}
          className="atlas-btn px-3.5 py-2 text-xs font-medium"
        >
          Reset
        </button>

        <label className="ms-auto flex items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
          <span className="font-mono-archival uppercase text-[10px]">Step Delay: {speedMs}ms</span>
          <input
            type="range"
            min={80}
            max={800}
            step={40}
            value={speedMs}
            onChange={(e) => setSpeedMs(Number(e.target.value))}
            className="atlas-range w-28"
          />
        </label>
      </div>

      {/* Formal Tuple + Transition Table + Trace */}
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="overflow-x-auto border" style={{ borderColor: 'var(--border)', borderRadius: 'var(--radius-sm)' }}>
          <table className="archival-table text-xs">
            <thead>
              <tr>
                <th>State q</th>
                {prog.alphabet.map((sym) => (
                  <th key={sym} className="font-mono-archival">Read &lsquo;{sym}&rsquo;</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {prog.states.map((st) => (
                <tr key={st}>
                  <td className="font-mono-archival font-semibold" style={{ color: state === st ? 'var(--accent)' : 'var(--ink)' }}>
                    {st}
                  </td>
                  {prog.alphabet.map((sym) => {
                    const key = `${st},${sym}`;
                    const rule = prog.rules[key];
                    const isNext = !haltKind && key === activeRuleKey;
                    const wasLast = key === lastRuleKey;
                    return (
                      <td
                        key={sym}
                        className="font-mono-archival"
                        style={{
                          backgroundColor: isNext ? 'var(--accent-soft)' : wasLast ? 'var(--accent-2-soft)' : undefined,
                          color: isNext ? 'var(--accent)' : undefined,
                          fontWeight: isNext ? 700 : 400,
                        }}
                      >
                        {rule ? `${rule.write}, ${rule.dir}, ${rule.next}` : '—'}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col justify-between gap-3">
          <div className="atlas-card p-3.5 text-xs" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <div className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent)' }}>
              {prog.name}
            </div>
            <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>{prog.explain}</p>
            {activeRule && (
              <div className="mt-2 border-t pt-2 font-mono-archival text-[11px]" style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}>
                Next: &delta;({state}, {currentSymbol}) = ({activeRule.write}, {activeRule.dir}, {activeRule.next})
              </div>
            )}
          </div>

          <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <MathFormula display tex="\delta : Q \times \Gamma \rightarrow Q \times \Gamma \times \{L, R\}" />
            <div className="mt-2 space-y-0.5 font-mono-archival text-[10px]" style={{ color: 'var(--ink-muted)' }}>
              {history.length === 0 ? (
                <div>Press Step +1 or Run Machine to inspect execution trace.</div>
              ) : (
                history.map((line, i) => <div key={i}>{line}</div>)
              )}
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
